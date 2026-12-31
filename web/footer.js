// This footer lives for the duration of the gallery document.
function mountFooter() {
  const footer = $('.af-foot'),
    canvas = $('.af-mark canvas'),
    knob = $('.af-tg')
  const ctx = canvas.getContext('2d')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const glyphs = ' .:-=+*#%@'
  const levels = 24
  let dark = document.documentElement.dataset.theme === 'dark'
  let visible = false,
    ready = false,
    width = 0,
    height = 0,
    ratio = 1,
    cell = 0,
    gw = 0,
    gh = 0
  let cells = [],
    atlas,
    raf = 0,
    prev = 0,
    wave = null,
    pointer = null
  let fadeFrom = +dark,
    mix = +dark
  const rand = (i) => {
    const v = Math.sin(i * 127.1 + 311.7) * 43758.5453
    return v - Math.floor(v)
  }
  const request = () => {
    if (!raf && ready && visible && width) raf = requestAnimationFrame(paint)
  }
  knob.firstChild.innerHTML = icons.Sun + icons.Moon
  knob.querySelectorAll('svg').forEach((node, i) => {
    node.classList.add(i ? 'af-moon' : 'af-sun')
    node.setAttribute('aria-hidden', 'true')
  })
  knob.onclick = () => $('#color').click()
  const setLabel = () => {
    knob.setAttribute('aria-pressed', String(dark))
    knob.setAttribute('aria-label', t(dark ? '切换至浅色模式' : '切换至深色模式'))
  }
  setLabel()
  window.addEventListener('mose:language', setLabel)
  syncFooter = (value) => {
    dark = value === 'dark'
    setLabel()
    if (!ready || !visible || reduced.matches) {
      mix = +dark
      wave = null
      request()
      return
    }
    fadeFrom = mix
    requestAnimationFrame(() => {
      const cr = canvas.getBoundingClientRect(),
        tr = knob.getBoundingClientRect()
      const x = tr.left + tr.width / 2 - cr.left,
        y = tr.top + tr.height / 2 - cr.top
      wave = { x, y, max: Math.hypot(Math.max(x, width - x), height - y) + 140, start: performance.now() }
      request()
    })
  }
  $('#afTop').onclick = (e) => {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: reduced.matches ? 'instant' : 'smooth' })
  }
  $('#afGallery').onclick = (e) => {
    e.preventDefault()
    if (savedOnly) $('#browse').click()
    else resetFilters()
    requestAnimationFrame(() =>
      requestAnimationFrame(() =>
        $('#groups').scrollIntoView({ block: 'center', behavior: reduced.matches ? 'instant' : 'smooth' }),
      ),
    )
  }
  for (const link of footer.querySelectorAll('[data-section]')) {
    link.onclick = (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
      const slug = (list.includes(current) ? current : list[0])?.slug || 'type-stretch'
      e.preventDefault()
      openViewer(data.find(d=>d.slug===slug),link.dataset.section)
    }
  }
  if (location.protocol === 'file:') {
    $('#afBoards').href = apiOrigin + '/Motion-Kit-Boards.html'
    $('#afPrivacy').href = apiOrigin + '/privacy'
  }
  if (!ctx) return
  function buildAtlas() {
    atlas = document.createElement('canvas')
    atlas.width = glyphs.length * gw * ratio
    atlas.height = (levels + 1) * gh * ratio
    const g = atlas.getContext('2d')
    g.scale(ratio, ratio)
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.font = '500 ' + Math.round(cell * 1.35) + 'px "Mose Mono",monospace'
    for (let y = 0; y <= levels; y++) {
      const l = Math.round(18 + (214 * y) / (levels - 1))
      g.fillStyle = y === levels ? '#3d50e8' : 'rgb(' + l + ',' + l + ',' + (l + 6) + ')'
      for (let x = 1; x < glyphs.length; x++) g.fillText(glyphs[x], (x + 0.5) * gw, (y + 0.5) * gh)
    }
  }
  function rebuild() {
    if (!visible || !ready) return
    const w = canvas.clientWidth,
      scale = Math.min(2, Math.ceil(window.devicePixelRatio || 1))
    if (!w || (w === width && scale === ratio)) {
      request()
      return
    }
    width = w
    height = Math.round(w * 0.32)
    ratio = scale
    canvas.width = width * ratio
    canvas.height = height * ratio
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    cell = Math.max(4, width / 210)
    const line = cell * 1.5
    gw = Math.ceil(cell * 1.4)
    gh = Math.ceil(line * 1.15)
    buildAtlas()
    const mask = document.createElement('canvas')
    mask.width = width
    mask.height = height
    const m = mask.getContext('2d', { willReadFrequently: true })
    const word = 'Mose'
    m.font = '800 150px "Mose Inter",sans-serif'
    const mt = m.measureText(word)
    const sx = (width * 0.958) / (mt.actualBoundingBoxLeft + mt.actualBoundingBoxRight)
    const sy = Math.min(sx * 1.38, height / mt.actualBoundingBoxAscent)
    m.scale(sx, sy)
    m.fillText(word, (width * 0.021) / sx + mt.actualBoundingBoxLeft, (height * 1.024) / sy)
    const pixels = m.getImageData(0, 0, width, height).data
    cells = []
    for (let y = 0; y < height; y += line)
      for (let x = 0; x < width; x += cell) {
        let sum = 0,
          count = 0
        for (let yy = Math.floor(y); yy < Math.min(height, y + line); yy += 2)
          for (let xx = Math.floor(x); xx < Math.min(width, x + cell); xx += 2) {
            sum += pixels[(yy * width + xx) * 4 + 3]
            count++
          }
        const a = sum / (count * 255)
        if (a < 0.05) continue
        const i = cells.length
        cells.push({
          x: x + cell / 2,
          y: y + line / 2,
          a,
          g: Math.max(1, Math.round(a * (glyphs.length - 1))),
          seed: rand(i + 7),
          delay: rand(i) * 0.35,
          heat: 0,
          wait: 0,
        })
      }
    request()
  }
  function paint(now) {
    raf = 0
    if (!visible || !width) return
    const dt = Math.max(0, Math.min(0.05, (now - prev) / 1000))
    prev = now
    if (wave) {
      const age = now - wave.start
      mix = fadeFrom + (+dark - fadeFrom) * Math.max(0, Math.min(1, age / 1000))
      if (age >= 1600 || reduced.matches) {
        wave = null
        mix = +dark
      }
    }
    const radius = wave ? wave.max * (0.5 - 0.5 * Math.cos((Math.PI * (now - wave.start)) / 1600)) : 0
    const range = Math.max(68, width * 0.13),
      size = glyphs.length - 1,
      base = 158 - 104 * mix
    const sw = gw * ratio,
      sh = gh * ratio
    let active = !!wave
    ctx.clearRect(0, 0, width, height)
    for (const c of cells) {
      let g = c.g,
        light = base,
        alpha = 0.35 + 0.2 * mix + c.a * (0.5 - 0.1 * mix),
        angle = 0
      const dx = pointer ? pointer.x - c.x : Infinity,
        dy = pointer ? pointer.y - c.y : Infinity
      if (dx * dx + dy * dy < range * range) {
        active = true
        const k = 1 - Math.sqrt(dx * dx + dy * dy) / range
        c.wait += dt
        if (c.wait > c.delay * (1 - k)) c.heat = Math.min(1, c.heat + dt * 6 * k)
      } else {
        c.wait = 0
        c.heat = Math.max(0, c.heat - dt * (1.4 + c.seed * 1.6))
      }
      if (c.heat > 0) {
        active = true
        if (c.heat < 0.98 || Math.floor(now * 0.009 + c.seed * 10) % 7 === 0)
          g = 1 + (Math.floor(now * 0.014 + c.seed * 40) % size)
        const sparkle = Math.max(0, Math.sin((c.x + c.y * 0.6) / 46 - now * 0.006)) ** 6 * 0.45 * c.heat
        light += ((mix > 0.5 ? 205 : 18) - base) * c.heat * (1 - sparkle)
        alpha += (1 - alpha) * c.heat
      }
      if (wave) {
        const delta = Math.abs(Math.sqrt((c.x - wave.x) ** 2 + (c.y - wave.y) ** 2) - radius)
        const w = Math.max(0, 1 - delta / Math.min(140, width * 0.2)),
          e = w * w * (3 - 2 * w)
        if (e > 0.02) {
          angle = (c.seed - 0.5) * Math.PI * 1.4 * e
          g = Math.max(1, Math.min(size, Math.round((c.a * 0.6 + 0.4 * e) * size)))
          alpha += (1 - alpha) * e
        }
      }
      const row = angle
        ? levels
        : Math.min(levels - 1, Math.max(0, Math.round(((light - 18) * (levels - 1)) / 214)))
      ctx.globalAlpha = Math.min(1, alpha)
      if (angle) {
        const cos = Math.cos(angle) * ratio,
          sin = Math.sin(angle) * ratio
        ctx.setTransform(cos, sin, -sin, cos, c.x * ratio, c.y * ratio)
        ctx.drawImage(atlas, g * sw, row * sh, sw, sh, -gw / 2, -gh / 2, gw, gh)
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      } else ctx.drawImage(atlas, g * sw, row * sh, sw, sh, c.x - gw / 2, c.y - gh / 2, gw, gh)
    }
    ctx.globalAlpha = 1
    if (active) request()
  }
  canvas.onpointerdown = canvas.onpointermove = (e) => {
    if (reduced.matches) return
    const r = canvas.getBoundingClientRect()
    pointer = { x: e.clientX - r.left, y: e.clientY - r.top }
    request()
  }
  canvas.onpointerleave = canvas.onpointercancel = () => {
    pointer = null
    request()
  }
  canvas.onpointerup = (e) => {
    if (e.pointerType !== 'mouse') canvas.onpointerleave()
  }
  const fonts = [
    ['Mose Inter', 'inter.woff2', '100 900'],
    ['Mose Mono', 'jetbrains-mono.woff2', '500'],
  ]
  let pending
  const io = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting
      if (!visible) {
        cancelAnimationFrame(raf)
        raf = 0
        wave = null
        pointer = null
        mix = +dark
        return
      }
      if (!pending)
        pending = Promise.allSettled(
          fonts.map(([name, file, weight]) => {
            const font = new FontFace(name, 'url("' + assets['media/' + file] + '")', { weight })
            document.fonts.add(font)
            return font.load()
          }),
        ).then(() => {
          ready = true
          rebuild()
        })
      if (ready) rebuild()
    },
    { rootMargin: '180px 0px' },
  )
  io.observe(footer)
  new ResizeObserver(rebuild).observe(canvas)
}

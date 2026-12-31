;(() => {
  const tag = 'motion-sound-island'
  if (customElements.get(tag)) return
  const defaultTrack = 'media/in-bloom.mp3'
  const defaultCover = 'media/flower.webp'
  const play =
      '<svg aria-hidden="true" class="lucide lucide-play" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" /> </svg>',
    pause =
      '<svg aria-hidden="true" class="lucide lucide-pause" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect x="14" y="3" width="5" height="18" rx="1" /> <rect x="5" y="3" width="5" height="18" rx="1" /> </svg>'
  const seek = (forward) =>
    forward
      ? '<svg aria-hidden="true" class="lucide lucide-rotate-cw" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" /> <path d="M21 3v5h-5" /> </svg>'
      : '<svg aria-hidden="true" class="lucide lucide-rotate-ccw" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /> <path d="M3 3v5h5" /> </svg>'
  const clock = (n) => Math.floor(n / 60) + ':' + String(Math.floor(n) % 60).padStart(2, '0')

  class SoundIsland extends HTMLElement {
    static get observedAttributes() {
      return ['track', 'artist', 'cover', 'src', 'compact']
    }
    constructor() {
      super()
      const root = this.attachShadow({ mode: 'open' })
      // Focus stays on the control during drag. Only keyboard navigation needs a ring.
      const keyboard = () => this.removeAttribute('data-mk-pointer')
      this.addEventListener(
        'pointerdown',
        () => {
          this.setAttribute('data-mk-pointer', '')
        },
        true,
      )
      this.addEventListener(
        'keydown',
        (event) => {
          if (/^(Tab|Arrow|Home|End|Page)/.test(event.key)) keyboard()
        },
        true,
      )
      this.addEventListener('blur', keyboard)
      const $ = (this.$ = (selector) => root.querySelector(selector))
      root.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
        :host{display:block;max-width:100%;container-type:inline-size;color-scheme:dark;color:#fff;font:400 15px/1.35 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",sans-serif;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums;letter-spacing:0;text-align:left;--ease:cubic-bezier(.21,.8,.23,1)}
        :host([hidden]),[hidden]{display:none!important}
        *,*::before,*::after{box-sizing:border-box}
        button,input{font:inherit;letter-spacing:inherit;color:inherit;appearance:none;-webkit-appearance:none;border:none;margin:0;padding:0;background:transparent;cursor:pointer;-webkit-tap-highlight-color:transparent}
        button{touch-action:manipulation;transition:transform .22s var(--ease),background-color .18s,color .18s}
        button:disabled{cursor:default}
        button:focus-visible{outline:2px solid #fff;outline-offset:2px}
        :host{width:min(100%,396px);color:#fff}
        .player{width:100%;max-width:100%;margin:auto;padding:24px;border-radius:28px;background:#333333;overflow:hidden;transition:width .46s var(--ease),padding .42s var(--ease),border-radius .47s var(--ease)}
        button{display:grid;place-items:center;border-radius:50%}
        button:active{transform:scale(.92)}
        svg{display:block;width:22px;height:22px;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
        header{display:flex;align-items:center;gap:16px;transition:gap .42s var(--ease)}
        .cover{width:64px;aspect-ratio:1;flex:none;border-radius:14px;overflow:hidden;background:#555;transition:width .45s var(--ease),border-radius .46s var(--ease),transform .32s var(--ease)}
        img{width:100%;height:100%;display:block;object-fit:cover;transition:transform .45s var(--ease)}
        .cover:hover img{transform:scale(1.08)}
        section{flex:1;min-width:0;animation:swap .28s .09s both var(--ease)}
        strong,span{display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
        strong{color:#fff;font-size:20px;font-weight:600;letter-spacing:0;line-height:1.2}
        span{color:#dedede;margin-top:4px;font-size:15px;font-weight:460}
        .lower{max-height:200px;overflow:visible;transition:max-height .43s var(--ease),opacity .2s .08s,transform .4s var(--ease)}
        .wave{display:block;width:100%;height:44px;margin-bottom:-10px;pointer-events:none}
        .seek{position:relative;height:24px;display:flex;align-items:center;--position:0%}
        .rail{position:relative;width:100%;height:4px;background:#ffffff42;border-radius:100px;pointer-events:none;transition:height .21s var(--ease)}
        .rail i{position:absolute;inset:0 auto 0 0;width:var(--position);background:#fff;border-radius:inherit}
        .rail::after{content:"";position:absolute;left:var(--position);top:50%;width:10px;height:10px;border-radius:50%;background:#fff;transform:translate(-50%,-50%);transition:width .2s var(--ease),height .2s var(--ease)}
        .seek:is(:hover,:focus-within) .rail{height:6px}
        .seek:is(:hover,:focus-within) .rail::after{width:14px;height:14px}
        .seek:active .rail::after{width:16px;height:16px}
        input{position:absolute;inset:-10px -8px;width:calc(100% + 16px);height:44px;cursor:ew-resize;touch-action:pan-y;border-radius:8px}
        input:focus-visible{outline:0}
        :host(:not([data-mk-pointer])) .seek:has(input:focus-visible) .rail::after{box-shadow:0 0 0 2px #333,0 0 0 4px #fff}
        input::-webkit-slider-thumb{appearance:none;-webkit-appearance:none;width:16px;height:16px;opacity:0}
        input::-moz-range-thumb{width:16px;height:16px;border:0;opacity:0}
        input::-moz-range-track{background:transparent}
        .time,footer{display:flex;align-items:center;justify-content:space-between}
        .time{font-variant-numeric:tabular-nums;font-weight:520;font-size:13px;color:#e3e3e3;pointer-events:none}
        time{overflow:hidden;line-height:1.4}time em{display:inline-block;font-style:normal}
        footer{margin:8px -8px -4px}
        footer button{width:44px;height:44px;position:relative}
        .small{color:#fff}
        .small svg{width:20px;height:20px}
        .small[aria-pressed=true]{color:#333;background:#fff}
        .play,.mini{width:52px;height:52px;background:white;color:#333}
        .play svg,.mini svg{stroke:none;animation:swap .21s var(--ease)}
        .mini{display:none;flex:none}
        @container(max-width:348px){
          .player{padding:18px;border-radius:24px}
          header{gap:12px}.cover{width:56px}
          strong{font-size:18px}span{font-size:14px}
          .wave{height:40px}
        }
        @container(max-width:272px){
          .player{padding:14px;border-radius:20px}
          header{gap:8px}.cover{width:48px}

          strong{font-size:16px}span{font-size:13px}
          footer button{width:19%;height:40px}
          .play{width:min(22%,44px);height:auto;aspect-ratio:1}
        }
        .compact{width:232px;padding:8px 12px;border-radius:42px}
        .compact .cover{width:44px;border-radius:50%}
        .compact .lower{opacity:0;max-height:0;transform:translateY(-10px);pointer-events:none;transition:max-height .4s var(--ease),opacity .14s,transform .32s var(--ease)}
        .compact .mini{display:grid;height:36px;width:36px;animation:swap .35s .05s both var(--ease)}
        .compact .mini svg{width:17px}
        .compact header{justify-content:space-between;gap:10px}
        .compact strong{font-size:14px}
        .compact span{font-size:12px;margin-top:2px}
        @media(hover:hover){footer button:not(.play,[aria-pressed=true]):hover{background:#ffffff1f}.play:hover,.mini:hover{background:#eee}}
        @keyframes swap{from{transform:scale(.82);opacity:.4}}

        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
      .player{background:linear-gradient(155deg,#262627,#19191b);position:relative}
        .wave{opacity:0;visibility:hidden;transition:opacity .28s,visibility 0s .28s;height:76px;width:calc(100% + 48px);margin:5px -24px -24px;pointer-events:auto;touch-action:pan-y}
        .playing .wave{opacity:1;visibility:visible;transition-delay:0s}
        .player:not(.playing) .wave{pointer-events:none}
        .wave{max-height:76px;transition:opacity .26s,visibility 0s .26s,max-height .42s var(--ease),margin-top .42s var(--ease)}
        .player:not(.playing) .wave{max-height:0;margin-top:24px}
        @container(max-width:348px){.player:not(.playing) .wave{margin-top:18px}}
        @container(max-width:272px){.player:not(.playing) .wave{margin-top:14px}}
        .lower{max-height:265px}
        footer{margin:12px 0 0}
        footer button,.mini,footer .small{background:#ffffff14;color:#f4f4f6;box-shadow:inset 0 1px 1px #ffffff1a}
        footer button svg{width:18px;height:18px}
        footer button.play{color:#fff;background:#ffffff24}
        footer button.play:hover,.mini:hover{color:white;background:#ffffff38}
        .seek{margin-top:14px}.rail{height:3px}
        @container(max-width:348px){.wave{margin:3px -18px -18px;width:calc(100% + 36px)}}
        @container(max-width:272px){.wave{margin:3px -14px -14px;width:calc(100% + 28px)}}
      </style>
      <div class="player" role="group" aria-label="音乐播放器">
        <header>
          <button class="cover" type="button"><img alt="" draggable="false"></button>
          <section><strong></strong><span></span></section>

          <button class="mini" type="button"></button>
        </header>
        <div class="lower">
          
          <div class="seek"><div class="rail" aria-hidden="true"><i></i></div><input type="range" aria-label="播放进度" min="0" max="1000" value="0"></div>
          <div class="time"><time>0:00</time><time>0:00</time></div>
          <footer>
            <button type="button" class="small mute" aria-label="静音" aria-pressed="false"></button>
            <button type="button" class="back" aria-label="后退 5 秒">${seek(false)}</button>
            <button type="button" class="play"></button>
            <button type="button" class="next" aria-label="前进 5 秒">${seek(true)}</button>
            <button type="button" class="small loop" aria-label="单曲循环" aria-pressed="false"><svg aria-hidden="true" class="lucide lucide-repeat" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m17 2 4 4-4 4" /> <path d="M3 11v-1a4 4 0 0 1 4-4h14" /> <path d="m7 22-4-4 4-4" /> <path d="M21 13v1a4 4 0 0 1-4 4H3" /> </svg></button>
          </footer><canvas class="wave" aria-hidden="true"></canvas>
        </div>
        <audio preload="metadata"></audio>
      </div>`
      this.bindAudio($('audio'))
      this.wave = $('.wave')
      this.wave.classList.add('surface')
      this.wave.onpointermove = (e) => {
        if (this.audio.paused) return
        const r = this.wave.getBoundingClientRect()
        this.target = [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]
      }
      this.wave.onpointerleave =
        this.wave.onpointercancel =
        this.wave.onpointerup =
          () => {
            this.target = null
          }
      this.pen = this.wave.getContext('2d')
      this.levels = new Float32Array(128)
      this.slider = $('input')
      this.seekBar = $('.seek')
      this.elapsed = $('time')
      this.duration = $('time:last-child')
      this.reduced = matchMedia('(prefers-reduced-motion: reduce)')
      this.sizeObserver = new ResizeObserver(() => this.resize())
      this.tick = (now) => {
        this.refresh()
        const animate = this.isConnected && !this.reduced.matches && !document.hidden
        const playing = animate && !this.audio.paused
        if (!animate || !playing) return
        if (!this.$('.lower').inert) this.draw()
        this.frame = requestAnimationFrame(this.tick)
      }
      this.update = () => {
        cancelAnimationFrame(this.frame)

        if (this.audio.paused) {
          this.target = null
          this.pull = 0
          this.levels.fill(0)
          this.refresh()
          return
        }
        if (this.reduced.matches || !this.tap) {
          this.levels.fill(0)
          this.draw()
        }
        this.tick(performance.now())
      }
      $('.cover').onclick = () => {
        const compact = !$('.player').classList.contains('compact')
        this.layout(compact)
        this.emit('island-toggle', { compact })
      }
      $('.play').onclick = $('.mini').onclick = async () => {
        const a = this.audio
        if (!a.paused) return a.pause()
        this.listen()
        try {
          await a.play()
        } catch (error) {
          if (this.isConnected && error.name !== 'AbortError') this.error()
        }
      }
      $('.back').onclick = () => this.seek(this.audio.currentTime - 5)
      $('.next').onclick = () => this.seek(this.audio.currentTime + 5)
      $('input').oninput = (e) => this.seek((this.audio.duration * e.target.value) / 1000)
      this.slider.onkeydown = (e) => {
        if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
          e.preventDefault()
          this.seek(this.audio.currentTime + (['ArrowLeft', 'ArrowDown'].includes(e.key) ? -1 : 1))
        }
      }
      $('.mute').onclick = () => {
        this.audio.muted = !this.audio.muted
        this.sound()
        this.update()
      }
      $('.loop').onclick = () => {
        const a = this.audio
        a.loop = !a.loop
        $('.loop').setAttribute('aria-pressed', a.loop)
      }
      this.sound()
      this.buttons()
    }
    bindAudio(a) {
      this.audio = a
      a.onloadedmetadata = a.ontimeupdate = a.ondurationchange = () => this.refresh()
      a.onplay =
        a.onpause =
        a.onended =
          () => {
            this.buttons()
            this.update()
            if (this.isConnected)
              this.emit('playback-change', { playing: !a.paused, time: a.currentTime })
          }
      a.onerror = () => {
        if (this.isConnected) this.error()
      }
    }
    connectedCallback() {
      for (const name of SoundIsland.observedAttributes) this.attributeChangedCallback(name)
      this.sizeObserver.observe(this.wave)
      this.reduced.addEventListener('change', this.update)
      document.addEventListener('visibilitychange', this.update)
    }
    disconnectedCallback() {
      this.reduced.removeEventListener('change', this.update)
      document.removeEventListener('visibilitychange', this.update)
      this.sizeObserver.disconnect()
      cancelAnimationFrame(this.frame)
      this.audio.pause()
      this.releaseAudio()
    }
    listen() {
      // Keep remote, non-CORS media on the normal HTML audio path.
      const Context = window.AudioContext || window.webkitAudioContext
      if (!Context || !this.audio.src) return
      let url
      try {
        url = new URL(this.audio.src)
      } catch {
        return
      }
      if (url.protocol !== 'data:' && (url.origin !== location.origin || url.protocol === 'file:'))
        return
      try {
        if (!this.context) {
          const ctx = (this.context = new Context())
          const tap = (this.tap = ctx.createAnalyser())
          tap.fftSize = 2048
          tap.smoothingTimeConstant = 0.68
          tap.minDecibels = -82
          tap.maxDecibels = -22
          this.bins = new Uint8Array(tap.frequencyBinCount)
          const source = (this.source = ctx.createMediaElementSource(this.audio))
          source.connect(ctx.destination)
          source.connect(tap)
        }
        if (this.context.state !== 'running') this.context.resume().catch(() => {})
      } catch {
        if (!this.source) {
          this.context?.close().catch(() => {})
          this.context = this.tap = null
        }
      }
    }
    releaseAudio() {
      if (!this.context) return
      this.source?.disconnect()
      this.context.close().catch(() => {})
      this.source = this.context = this.tap = null
      this.levels.fill(0)
      // A media element can only be bound to one source node during its lifetime.
      const old = this.audio,
        next = document.createElement('audio')
      next.preload = 'metadata'
      next.muted = old.muted
      next.loop = old.loop
      old.onloadedmetadata =
        old.ontimeupdate =
        old.ondurationchange =
        old.onplay =
        old.onended =
        old.onpause =
        old.onerror =
          null
      old.removeAttribute('src')
      old.load()
      old.replaceWith(next)
      this.bindAudio(next)
    }
    resize() {
      const { clientWidth: w, clientHeight: h } = this.wave
      if (!w || !h) return
      const ratio = Math.min(3, devicePixelRatio || 1)
      this.wave.width = Math.round(w * ratio)
      this.wave.height = Math.round(h * ratio)
      this.pen.setTransform(ratio, 0, 0, ratio, 0, 0)
      this.widthPx = w
      this.heightPx = h
      this.draw()
    }
    draw() {
      const width = this.widthPx,
        height = this.heightPx,
        ctx = this.pen
      if (!width || !height || this.audio.paused) return
      const active = this.tap && !this.audio.paused && !this.audio.muted && !this.reduced.matches
      if (active) this.tap.getByteFrequencyData(this.bins)
      const n = Math.max(14, Math.min(120, Math.floor(width / 5)))
      const pitch = (width - 4) / (n - 1),
        rows = Math.floor((height - 6) / 5)
      const time = this.audio.currentTime
      const compact = this.$('.lower').inert
      ctx.clearRect(0, 0, width, height)
      for (let i = 0; i < n; i++) {
        const x = i / (n - 1)
        let desired = 0
        if (active) {
          // Logarithmic frequency bands, biased toward bass in the middle.
          const f = Math.abs(x - 0.46) * 1.84
          const hz = 48 * Math.pow(210, f)
          const index = Math.min(
            this.bins.length - 1,
            Math.round((hz * this.tap.fftSize) / this.context.sampleRate),
          )
          const radius = Math.max(1, Math.ceil(index * 0.06))
          let peak = 0
          for (
            let j = Math.max(1, index - radius);
            j <= Math.min(index + radius, this.bins.length - 1);
            j++
          )
            peak = Math.max(peak, this.bins[j])
          desired = Math.min(1, Math.pow(peak / 255, 1.7) * (1 + f * 0.52))
        }
        const previous = this.levels[i]
        this.levels[i] = previous + (desired - previous) * (desired > previous ? 0.68 : 0.22)
      }
      if (compact) return
      const t = this.reduced.matches ? 0 : performance.now() / 1000
      const pointer = this.target
      this.pull = (this.pull || 0) + ((pointer ? 1 : 0) - (this.pull || 0)) * 0.2
      if (pointer) {
        this.mx = pointer[0] * width
        this.my = pointer[1] * height
      }
      const cx = this.mx ?? width / 2,
        cy = this.my ?? height / 2
      ctx.globalCompositeOperation = 'lighter'
      for (let i = 0; i < n; i++) {
        const x = i / (n - 1),
          px = 2 + i * pitch,
          a = this.levels[i],
          edge = Math.pow(Math.sin(Math.PI * x), 0.42)
        const level =
          edge * (0.15 + 0.1 * Math.cos(14 * x - 1.6 * t) + 0.06 * Math.sin(25 * x + t) + 0.63 * a)
        const pull = Math.exp(-Math.pow((px - cx) / 65, 2)) * this.pull
        const total = Math.min(rows, 1 + rows * level + pull * 6)
        ctx.fillStyle = 'hsl(' + (20 + 308 * x + 28 * Math.sin(t + x * 6)) + ' 98% 65%)'
        for (let j = 0; j < Math.ceil(total); j++) {
          const f = j / total,
            k = pull * (0.15 + 0.69 * f)
          const ax = px + (cx - px) * k + Math.sin(i + j * 9 + t * 4) * k * 4
          const ay = height - 2 - j * 5,
            py = ay + (cy - ay) * k
          const lum = 0.54 + 0.24 * Math.cos(14 * x + j + t * 2) + 0.18 * a
          ctx.globalAlpha = Math.min(1, total - j) * lum

          ctx.beginPath()
          ctx.arc(ax, py, 1.55 + 0.6 * k, 0, Math.PI * 2)
          ctx.fill()
          if (j < 4 || k > 0.32) {
            ctx.globalAlpha *= 0.12
            ctx.beginPath()
            ctx.arc(ax, py, 4.6, 0, Math.PI * 2)
            ctx.fill()
          }
        }
      }
      ctx.globalCompositeOperation = 'source-over'
      ctx.globalAlpha = 1
    }
    attributeChangedCallback(name) {
      if (!this.isConnected) return
      const $ = this.$,
        value = this.getAttribute(name)
      if (name === 'src') {
        const src = value || defaultTrack
        if (this.audio.getAttribute('src') !== src) {
          this.audio.pause()
          this.releaseAudio()
          this.buttons()
          this.update()
          $('span').textContent = this.getAttribute('artist') || 'Motion Studies'
          this.audio.src = src
          this.refresh()
        }
      } else if (name === 'cover') $('img').src = value || defaultCover
      else if (name === 'track' || name === 'artist') {
        const title = name === 'track',
          el = $(title ? 'strong' : 'span'),
          text = value || (title ? 'In Bloom' : 'Motion Studies')
        if (text === el.textContent) return
        const animate = el.textContent && !this.reduced.matches
        el.textContent = text
        if (animate)
          el.animate(
            [
              { opacity: 0.15, transform: 'translateY(4px)' },
              { opacity: 1, transform: 'none' },
            ],
            {
              duration: 240,
              delay: title ? 0 : 45,
              fill: 'backwards',
              easing: 'cubic-bezier(.22,.8,.26,1)',
            },
          )
      } else if (name === 'compact') this.layout(value === 'true')
    }
    layout(compact) {
      const $ = this.$
      $('.player').classList.toggle('compact', compact)
      $('.lower').inert = compact
      this.update()
      {
        const el = $('.cover')
        el.setAttribute('aria-label', compact ? '展开播放器' : '收起播放器')
        el.setAttribute('aria-expanded', !compact)
      }
    }
    buttons() {
      const paused = this.audio.paused
      this.$('.player').classList.toggle('playing', !paused)
      for (const button of [this.$('.play'), this.$('.mini')]) {
        button.innerHTML = paused ? play : pause
        button.setAttribute('aria-label', paused ? '播放' : '暂停')
      }
    }
    sound() {
      const muted = this.audio.muted
      this.$('.mute').setAttribute('aria-pressed', muted)
      this.$('.mute').innerHTML = muted
        ? '<svg aria-hidden="true" class="lucide lucide-volume-x" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z" /> <path d="m16.5 14.5 5-5" /> <path d="m16.5 9.5 5 5" /> </svg>'
        : '<svg aria-hidden="true" class="lucide lucide-volume-2" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" /> <path d="M16 9a5 5 0 0 1 0 6" /> <path d="M19.364 18.364a9 9 0 0 0 0-12.728" /> </svg>'
    }
    refresh() {
      const a = this.audio,
        t = a.currentTime,
        end = Number.isFinite(a.duration) ? a.duration : 0
      const ratio = end ? Math.min(1, t / end) : 0
      this.seekBar.style.setProperty('--position', ratio * 100 + '%')
      this.slider.value = ratio * 1000
      this.slider.disabled = !end
      const current = clock(t),
        duration = clock(end)
      if (
        this.elapsed.textContent !== current ||
        this.duration.textContent !== duration ||
        !this.slider.hasAttribute('aria-valuetext')
      ) {
        // Only move the changed digits. Scrubbing and reduced motion use immediate text.
        if (current !== this.elapsed.textContent) {
          const before = this.elapsed.textContent
          if (this.reduced.matches || this.slider.matches(':active') || this.$('.lower').inert) {
            this.elapsed.textContent = current
          } else {
            const direction = t < (this.previousTime || 0) ? -1 : 1
            this.elapsed.replaceChildren(
              ...Array.from(current, (char, i) => {
                const digit = document.createElement('em')
                digit.textContent = char
                if (before[i] !== char)
                  digit.animate(
                    [
                      { opacity: 0.35, transform: 'translateY(' + direction * 35 + '%)' },
                      { opacity: 1, transform: 'none' },
                    ],
                    { duration: 400, easing: 'cubic-bezier(.2,.7,.2,1)' },
                  )
                return digit
              }),
            )
          }
          this.previousTime = t
        }
        this.duration.textContent = duration
        this.slider.setAttribute('aria-valuetext', current + ' / ' + duration)
      }
    }
    seek(t) {
      if (!Number.isFinite(this.audio.duration)) return
      this.audio.currentTime = Math.min(this.audio.duration, Math.max(0, t))
      this.refresh()
      this.emit('island-seek', { time: this.audio.currentTime })
    }
    error() {
      this.$('span').textContent = 'Audio unavailable'
      this.layout(false)
      this.emit('island-error', { code: this.audio.error?.code || 0 })
    }
    emit(name, detail) {
      this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }))
    }
  }
  customElements.define(tag, SoundIsland)
})()

// Mose · Mineral Vein · Lucide (ISC), Simple Icons (CC0), Lobe Icons (MIT) where used
;(() => {
  const tag = 'motion-mineral-vein'
  if (customElements.get(tag)) return
  customElements.define(
    tag,
    class extends HTMLElement {
      disconnectedCallback() {
        this.dispose?.()
      }
      connectedCallback() {
        this.dispose?.()
        const root = this.shadowRoot || this.attachShadow({ mode: 'open' })
        root.innerHTML =
          '<style>:host{width:min(100%,620px)}:host{display:block;container-type:inline-size;color:#191a1e;color-scheme:light;font:500 15px/1.32 \'Inter Tight\',system-ui,sans-serif;letter-spacing:-.01em;--ease:cubic-bezier(.18,.78,.21,1);--pop:cubic-bezier(.18,1.37,.31,1);-webkit-tap-highlight-color:transparent}\n*,:before,:after{box-sizing:border-box}\n[hidden]{display:none!important}\nbutton,a,input{cursor:pointer;font:inherit;color:inherit;touch-action:manipulation}\nbutton,a{border:0;padding:0;background:none;transition:scale .28s var(--pop),background .24s;text-decoration:none}\nbutton:active{scale:.94}button:focus-visible,a:focus-visible{outline:2px solid #77b0ff;outline-offset:3px}\nbutton>*{pointer-events:none}img,svg{display:block;pointer-events:none;user-select:none}img{width:100%;height:100%;object-fit:cover}svg{width:1.3em;height:1.3em}\nmain{position:relative;display:grid;place-items:center;user-select:none;isolation:isolate}\n.row,.key,nav{display:flex;align-items:center;justify-content:center;gap:2.2cqw}\n.key,nav button{display:inline-flex;align-items:center;justify-content:center;gap:.45em;padding:.72em 1.1em;background:linear-gradient(#fff,#efefef);color:#24252a;border-radius:99px;box-shadow:0 2px 3px #12132321,0 0 0 1px #0a103011,inset 0 1px 1px white,inset 0 -2px 2px #0001}\n.card{border-radius:5cqw;box-shadow:0 14px 24px -14px #1e253535,0 2px 5px #1617290a,inset 0 0 0 1px #69718424;background:white;overflow:hidden}\nsmall{font-size:.8em;opacity:.62}\nh2,p{margin:0}h2{font-weight:550;line-height:1.1;letter-spacing:-.04em}\n@keyframes reveal{from{opacity:0;filter:blur(6px);transform:translateY(9px) scale(.95)}}\n@keyframes spin{to{rotate:360deg}}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important}}main{height:65cqw;border-radius:4.6cqw;overflow:hidden;isolation:isolate;background:#161718;color:#fff}\ncanvas{width:100%;height:100%;display:block;position:absolute;inset:0;touch-action:none}\ncanvas:focus-visible{outline:2px solid #5ba8ff;outline-offset:-3px}main{height:74cqw;border-radius:4cqw;--bg:#080808;--fg:#fff;background:var(--bg);color:var(--fg)}\nmain.light{--bg:#ededea;--fg:#161616}\ncanvas{cursor:grab}canvas:active{cursor:grabbing}nav{position:absolute;bottom:4cqw;opacity:0;transition:opacity .3s;z-index:2;gap:.5cqw;padding:.65cqw;border-radius:30px;background:#30313599;backdrop-filter:blur(15px)}main:is(:hover,:focus-within) nav{opacity:1}nav button,section button.close{display:grid;place-items:center;width:clamp(32px,6.5cqw,44px);height:clamp(32px,6.5cqw,44px);padding:0;border-radius:50%;background:none;color:white;box-shadow:none;font-size:15px}nav button:hover,section button.close{background:#ffffff23}section button.close{background:#3339}button svg{width:53%;height:53%}section{position:absolute;inset:0;background:var(--bg);color:var(--fg);display:flex;align-items:center;justify-content:center;z-index:3}section img{width:78%;height:75%;object-fit:contain}section button{position:absolute;top:2.8cqw;right:3cqw;font-size:3cqw}</style><main class="surface"><canvas tabindex="0" role="application" aria-label="项目空间，拖动或滚动浏览，点击图片查看项目" width="900" height="666"></canvas><nav><button aria-label="暂停" class="pause"></button><button aria-label="切换明暗背景" class="theme"><svg aria-hidden="true" class="lucide lucide-contrast" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="12" r="10" /> <path d="M12 18a6 6 0 0 0 0-12z" /> </svg></button></nav><section hidden><img alt=""><button class="close" aria-label="关闭"><svg aria-hidden="true" class="lucide lucide-x" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M18 6 6 18" /> <path d="m6 6 12 12" /> </svg></button></section></main>'
        const $ = (s) => root.querySelector(s),
          all = (s) => Array.from(root.querySelectorAll(s)),
          main = $('main')
        const defaults = {}
        const attr = (k) => this.getAttribute(k) ?? defaults[k],
          clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)),
          wrap = (x, n) => ((x % n) + n) % n
        const emit = (value) =>
          this.dispatchEvent(
            new CustomEvent('change', { detail: { value }, bubbles: true, composed: true }),
          )
        const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches,
          clean = [],
          timers = new Set()
        this.dispose = () => {
          clean.forEach((fn) => fn())
          timers.forEach(clearTimeout)
        }
        const later = (fn, t) => {
          const key = setTimeout(() => {
            timers.delete(key)
            fn()
          }, t)
          timers.add(key)
          return key
        }
        const anim = (el, frames, ms = 480, easing = 'cubic-bezier(.18,.84,.22,1)') =>
          el.animate(frames, { duration: reduced ? 1 : ms, easing })
        const pos = (e, el = main) => {
          const r = el.getBoundingClientRect()
          return [clamp((e.clientX - r.left) / r.width), clamp((e.clientY - r.top) / r.height)]
        }
        function loop(fn) {
          let raf = 0,
            active = false,
            prev = 0
          const tick = (t) => {
            if (!active) return
            const dt = Math.min(34, t - prev)
            prev = t
            fn(reduced ? 0 : t / 1000, dt / 16.67)
            raf = requestAnimationFrame(tick)
          }
          const watcher = new IntersectionObserver(([v]) => {
            active = v.isIntersecting
            cancelAnimationFrame(raf)
            if (active) raf = requestAnimationFrame(tick)
          })
          watcher.observe(main)
          clean.push(() => {
            active = false
            watcher.disconnect()
            cancelAnimationFrame(raf)
          })
        }
        function drag(el, start, move, end) {
          let p
          el.style.touchAction = 'none'
          el.onpointerdown = (e) => {
            if (!e.isPrimary || e.button !== 0) return
            p = e
            el.setPointerCapture(e.pointerId)
            start?.(e)
          }
          el.onpointermove = (e) => {
            if (p?.pointerId === e.pointerId) move(e.clientX - p.clientX, e.clientY - p.clientY, e)
          }
          el.onpointerup =
            el.onpointercancel =
            el.onlostpointercapture =
              (e) => {
                if (p?.pointerId !== e.pointerId) return
                let old = p
                p = null
                end(e.clientX - old.clientX, e.clientY - old.clientY, e)
              }
        }
        function cover(ctx, im, x, y, w, h) {
          let r = Math.max(w / im.width, h / im.height)
          ctx.drawImage(im, (im.width - w / r) / 2, (im.height - h / r) / 2, w / r, h / r, x, y, w, h)
        }
        const canvas = $('canvas'),
          W = canvas.width,
          H = canvas.height,
          ctx = canvas.getContext('2d', { alpha: false, willReadFrequently: true })
        let sources = [
          'media/series-9.jpg',
          'media/series-46.jpg',
          'media/series-137.jpg',
          'media/series-101.jpg',
          'media/series-138.jpg',
          'media/series-8.jpg',
          'media/series-54.jpg',
          'media/series-136.jpg',
        ].map((src, i) => ({
          src,
          title: [
            'Alloy',
            'Solstice',
            'Air Study',
            'Tideline',
            'Rosewater',
            'Radius',
            'Chicory',
            'Balance',
          ][i],
        }))
        try {
          const custom = JSON.parse(attr('projects'))
          if (
            Array.isArray(custom) &&
            custom.length &&
            custom.every((o) => o && typeof o.src === 'string')
          )
            sources = custom.slice(0, 30)
        } catch {}
        const views = sources.map(({ src }) => {
          const im = new Image()
          im.crossOrigin = 'anonymous'
          im.src = src
          im.onload = () => (dirty = true)
          return im
        })
        const detail = $('section')
        let light = false,
          paused = reduced,
          dirty = true,
          held = false,
          offset = 0,
          target = 0,
          speed = 0,
          dragX = 0,
          dragY = 0,
          panX = 0,
          panY = 0,
          mx = 0,
          my = 0,
          clock = 0,
          lastX = 0
        let depth = 0,
          depthAim = 0,
          items = [],
          hits = []
        const layout = [
          [0.07, 0.3, 0],
          [0.21, 0.71, 2],
          [0.38, 0.36, 3],
          [0.62, 0.65, 4],
          [0.77, 0.28, 1],
          [0.94, 0.66, 0],
          [0.49, 0.75, 1],
          [0.87, 0.49, 6],
          [0.12, 0.6, 4],
          [0.31, 0.22, 5],
          [0.56, 0.29, 2],
          [0.68, 0.8, 7],
          [0.8, 0.54, 5],
          [0.42, 0.55, 6],
          [0.95, 0.34, 3],
          [0.18, 0.42, 1],
          [0.26, 0.67, 3],
          [0.49, 0.17, 4],
          [0.53, 0.48, 0],
          [0.66, 0.36, 7],
          [0.76, 0.56, 2],
          [0.28, 0.49, 7],
          [0.36, 0.78, 4],
          [0.88, 0.72, 6],
        ]
        layout.forEach(([u, v, idx], i) => {
          const z = 0.56 + Math.floor(i / 8) * 0.55 + (i % 4) * 0.052
          items.push({
            x: (u - 0.5) * z * W,
            y: (v - 0.5) * z * H,
            z,
            idx: (views.length === 8 ? idx : i) % views.length,
            seed: i,
          })
        })
        const band = Math.floor(W * 0.225),
          half = H / 2
        const edgeImage = ctx.createImageData(band, H),
          pixels = edgeImage.data
        const shifts = new Float32Array(band),
          offsets = new Int32Array(band * 3)
        const factors = Float32Array.from({ length: band }, (_, i) => ((band - i) / band) ** 3)
        function warp() {
          const amount = 14 + Math.min(24, Math.abs(speed) * 2)
          for (let x = 0; x < band; x++) {
            const shift = factors[x] * amount
            shifts[x] = shift * 0.45
            for (let c = 0; c < 3; c++)
              offsets[x * 3 + c] = Math.min(band - 1, Math.round(x + shift * (c + 2)))
          }
          for (let side = 0; side < 2; side++) {
            const left = side ? W - band : 0,
              src = ctx.getImageData(left, 0, band, H).data
            const end = side ? band - 1 : 0,
              step = side ? -1 : 1
            for (let y = 0; y < H; y++) {
              const lift = (half - y) * 0.46 + 17 * Math.sin(y * 0.015 + clock)
              for (let x = 0, j = 4 * (y * band + end); x < band; x++, j += 4 * step) {
                const yy = y + lift * factors[x] + 0.5,
                  dy = shifts[x] * step,
                  k = x * 3
                pixels[j] = src[4 * (((yy - dy) | 0) * band + end + step * offsets[k])]
                pixels[j + 1] = src[4 * ((yy | 0) * band + end + step * offsets[k + 1]) + 1]
                pixels[j + 2] = src[4 * (((yy + dy) | 0) * band + end + step * offsets[k + 2]) + 2]
                pixels[j + 3] = 255
              }
            }
            ctx.putImageData(edgeImage, left, 0)
          }
        }
        function paint() {
          ctx.fillStyle = light ? '#ededea' : '#080808'
          ctx.fillRect(0, 0, W, H)
          hits = []
          const rows = items
            .map((o) => ({ ...o, d: 0.47 + wrap(o.z - 0.47 - depth, 1.72) }))
            .sort((a, b) => b.d - a.d)
          for (const o of rows) {
            const im = views[o.idx]
            if (!im.naturalWidth) continue
            const focal = 1 / o.d,
              scale = (o.seed % 5 === 0 ? 99 : 83) * focal
            const length = W * (1 + 0.25 * focal)
            const x = W / 2 + wrap((o.x + offset + panX * 65) * focal + length / 2, length) - length / 2
            const y = H / 2 + (o.y + panY * 40 + Math.sin(clock * 0.56 + o.seed) * 10) * focal
            const w = scale * (o.idx % 3 === 1 ? 1.19 : 0.96),
              h = scale * (o.idx % 3 === 1 ? 0.97 : 1.28)
            if (x + w / 2 < 0 || x - w / 2 > W || y + h / 2 < 0 || y - h / 2 > H) continue
            const alpha = clamp(Math.min((o.d - 0.47) * 17, (2.19 - o.d) * 13, 1))
            ctx.save()
            ctx.globalAlpha = alpha
            ctx.translate(x, y)
            ctx.transform(1, (x / W - 0.5) * 0.08 * panY, (y / H - 0.5) * 0.1 * panX, 1, 0, 0)
            cover(ctx, im, -w / 2, -h / 2, w, h)
            ctx.restore()
            if (alpha > 0.5) hits.push({ x, y, w, h, idx: o.idx })
          }
          warp()
        }
        function open(i) {
          const s = sources[i],
            img = $('section img')
          img.src = s.src
          img.alt = s.title || 'Project'
          $('nav').inert = true
          detail.hidden = false
          anim(detail, [{ opacity: 0 }, { opacity: 1 }], 390)
          anim(
            img,
            [
              { transform: 'translateZ(0) scale(.45)', filter: 'blur(6px)' },
              { transform: 'scale(1)', filter: 'none' },
            ],
            560,
          )
          $('.close').focus({ preventScroll: true })
          emit(i)
        }
        function close() {
          detail.hidden = true
          $('nav').inert = false
          canvas.focus({ preventScroll: true })
          dirty = true
        }
        $('.close').onclick = close
        detail.onclick = (e) => {
          if (e.target === detail) close()
        }
        function hit(e) {
          let [u, v] = pos(e)
          if (u < 0.225 || u > 0.775) {
            const f = (u < 0.5 ? 1 - u / 0.225 : (u - 0.775) / 0.225) ** 3
            u += (Math.sign(0.5 - u) * f * 42) / W
            v = 0.5 + (v - 0.5) * (1 - f * 0.46)
          }
          return hits.findLast(
            (o) => Math.abs(u * W - o.x) < o.w / 2 && Math.abs(v * H - o.y) < o.h / 2,
          )
        }
        canvas.addEventListener('pointermove', (e) => {
          let [u, v] = pos(e)
          mx = (0.5 - u) * 1.6
          my = (0.5 - v) * 1.5
          const obj = hit(e)

          canvas.style.cursor = held ? 'grabbing' : obj ? 'pointer' : 'grab'
          dirty = true
        })
        canvas.onpointerleave = () => {
          mx = my = 0

          dirty = true
        }
        drag(
          canvas,
          (e) => {
            held = true
            dragX = target
            dragY = depthAim
            speed = 0
            lastX = e.clientX
          },
          (dx, dy, e) => {
            const ratio = W / main.getBoundingClientRect().width
            target = dragX + dx * ratio * 0.85
            depthAim = dragY + dy * ratio * 0.0014
            speed = clamp((e.clientX - lastX) * ratio, -25, 25)
            lastX = e.clientX
            dirty = true
          },
          (dx, dy, e) => {
            held = false
            if (Math.hypot(dx, dy) < 6) {
              const obj = hit(e)
              if (obj) open(obj.idx)
            }
            dirty = true
          },
        )
        canvas.onwheel = (e) => {
          e.preventDefault()
          depthAim += clamp(e.deltaY * 0.0008, -0.21, 0.21)
          target -= e.deltaX * 0.55
          dirty = true
        }
        const toggle = () => {
          $('.pause').setAttribute('aria-label', paused ? '播放' : '暂停')
          $('.pause').innerHTML = paused
            ? '<svg aria-hidden="true" class="lucide lucide-play" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" /> </svg>'
            : '<svg aria-hidden="true" class="lucide lucide-pause" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect x="14" y="3" width="5" height="18" rx="1" /> <rect x="5" y="3" width="5" height="18" rx="1" /> </svg>'
        }
        toggle()
        $('.pause').onclick = () => {
          paused = !paused
          toggle()
          dirty = true
        }
        $('.theme').onclick = (e) => {
          light = !light
          main.classList.toggle('light', light)
          e.currentTarget.setAttribute('aria-pressed', light)
          dirty = true
        }
        main.onkeydown = (e) => {
          if (!detail.hidden && e.key === 'Escape') {
            e.stopPropagation()
            close()
          } else if (e.target === canvas) {
            if (e.key.startsWith('Arrow')) {
              e.preventDefault()
              target += { ArrowRight: -86, ArrowLeft: 86 }[e.key] || 0
              depthAim += { ArrowUp: 0.1, ArrowDown: -0.1 }[e.key] || 0
              dirty = true
            } else if (e.key === 'Enter') {
              e.preventDefault()
              open(hits.at(-1)?.idx || 0)
            }
          }
        }
        loop((t, dt) => {
          if (!detail.hidden) return
          if (!paused && !held) {
            clock += dt * 0.016
            target -= dt * 0.31
            dirty = true
          }
          if (!held) {
            target += speed * dt
            speed *= Math.pow(0.91, dt)
          }
          offset += (target - offset) * 0.16
          depth += (depthAim - depth) * 0.14
          panX += (mx - panX) * 0.12
          panY += (my - panY) * 0.12
          if (
            !dirty &&
            Math.abs(target - offset) +
              Math.abs(depth - depthAim) +
              Math.abs(mx - panX) +
              Math.abs(my - panY) <
              0.003
          )
            return

          dirty = false
          paint()
        })
      }
    },
  )
})()

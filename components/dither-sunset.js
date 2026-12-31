// Mose · Dither Sunset · Lucide (ISC), Simple Icons (CC0), Lobe Icons (MIT) where used
;(() => {
  const tag = 'motion-dither-sunset'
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
          '<style>:host{width:min(100%,540px)}:host{display:block;container-type:inline-size;color:#191a1e;color-scheme:light;font:500 15px/1.32 \'Inter Tight\',system-ui,sans-serif;letter-spacing:-.01em;--ease:cubic-bezier(.18,.78,.21,1);--pop:cubic-bezier(.18,1.37,.31,1);-webkit-tap-highlight-color:transparent}\n*,:before,:after{box-sizing:border-box}\n[hidden]{display:none!important}\nbutton,a,input{cursor:pointer;font:inherit;color:inherit;touch-action:manipulation}\nbutton,a{border:0;padding:0;background:none;transition:scale .28s var(--pop),background .24s;text-decoration:none}\nbutton:active{scale:.94}button:focus-visible,a:focus-visible{outline:2px solid #77b0ff;outline-offset:3px}\nbutton>*{pointer-events:none}img,svg{display:block;pointer-events:none;user-select:none}img{width:100%;height:100%;object-fit:cover}svg{width:1.3em;height:1.3em}\nmain{position:relative;display:grid;place-items:center;user-select:none;isolation:isolate}\n.row,.key,nav{display:flex;align-items:center;justify-content:center;gap:2.2cqw}\n.key,nav button{display:inline-flex;align-items:center;justify-content:center;gap:.45em;padding:.72em 1.1em;background:linear-gradient(#fff,#efefef);color:#24252a;border-radius:99px;box-shadow:0 2px 3px #12132321,0 0 0 1px #0a103011,inset 0 1px 1px white,inset 0 -2px 2px #0001}\n.card{border-radius:5cqw;box-shadow:0 14px 24px -14px #1e253535,0 2px 5px #1617290a,inset 0 0 0 1px #69718424;background:white;overflow:hidden}\nsmall{font-size:.8em;opacity:.62}\nh2,p{margin:0}h2{font-weight:550;line-height:1.1;letter-spacing:-.04em}\n@keyframes reveal{from{opacity:0;filter:blur(6px);transform:translateY(9px) scale(.95)}}\n@keyframes spin{to{rotate:360deg}}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important}}main{height:65cqw;border-radius:4.6cqw;overflow:hidden;isolation:isolate;background:#161718;color:#fff}\ncanvas{width:100%;height:100%;display:block;position:absolute;inset:0;touch-action:none}\ncanvas:focus-visible{outline:2px solid #5ba8ff;outline-offset:-3px}canvas{cursor:crosshair}canvas:active{cursor:grabbing}</style><main class="surface"><canvas tabindex="0" role="application" aria-label="按压或拖动风景，产生玻璃旋涡，松开复原" width="880" height="572"></canvas></main>'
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
          c = canvas.getContext('2d', { willReadFrequently: true }),
          W = canvas.width,
          H = canvas.height
        const img = new Image()
        let base,
          rgba,
          data,
          engaged = false,
          tx = 0.5,
          ty = 0.5,
          x = 0.5,
          y = 0.5,
          strength = 0,
          phase = 0,
          burst = 0,
          drawn = false,
          release = 0
        img.onload = () => {
          cover(c, img, 0, 0, W, H)
          base = c.getImageData(0, 0, W, H)
          rgba = c.createImageData(W, H)
          data = base.data
          drawn = false
        }
        img.src = 'media/pocket-lake.webp'
        function press(e) {
          if (e) [tx, ty] = pos(e)
          if (strength < 0.03) {
            x = tx
            y = ty
          }
          engaged = true
          burst = performance.now() + 210
          release = 0
          emit('start')
        }
        function lift() {
          if (!engaged) return
          engaged = false
          release = performance.now()
          emit('end')
        }
        drag(
          canvas,
          press,
          (dx, dy, e) => {
            ;[tx, ty] = pos(e)
          },
          lift,
        )
        canvas.onkeydown = (e) => {
          if ([' ', 'Enter'].includes(e.key)) {
            e.preventDefault()
            if (!e.repeat) {
              tx = ty = 0.5
              press()
            }
          }
        }
        canvas.onkeyup = canvas.onblur = lift
        loop((t, dt) => {
          if (!data) return
          const now = performance.now(),
            goal = engaged || now < burst ? 1 : 0
          if (!goal && strength < 0.003) {
            if (!drawn) {
              c.putImageData(base, 0, 0)
              drawn = true
            }
            return
          }
          drawn = false
          strength += (goal - strength) * (1 - Math.exp(-dt * (goal ? 0.155 : 0.107)))
          x += (tx - x) * 0.26
          y += (ty - y) * 0.26
          phase += dt * 0.036 * strength
          const power = strength * (reduced ? 0.14 : 1),
            cx = x * W,
            cy = y * H,
            rad = H * (0.28 + 0.24 * power),
            pix = rgba.data
          pix.set(data)
          const x0 = Math.max(0, Math.floor(cx - rad)),
            x1 = Math.min(W, cx + rad),
            y0 = Math.max(0, Math.floor(cy - rad)),
            y1 = Math.min(H, cy + rad)
          for (let j = y0; j < y1; j++)
            for (let i = x0; i < x1; i++) {
              const u = i - cx,
                v = j - cy,
                r = Math.sqrt(u * u + v * v) / rad
              if (r >= 1) continue
              const fall = 1 - r,
                glass = power * fall ** 2 * (3 - 2 * fall),
                theta = glass * (3.25 + Math.sin(phase + r * 7) * 0.6 + 1.25 * fall),
                sn = Math.sin(theta),
                cs = Math.cos(theta)
              const ax = u * cs - v * sn,
                ay = u * sn + v * cs,
                lens = 1 + glass * (0.26 * Math.cos(9 * r - phase) - 0.24)
              const dispersion = power * Math.sin(Math.PI * r) ** 1.4 * 0.064,
                brilliance =
                  Math.pow(Math.max(0, Math.cos(r * 14 - 2 * phase + (ax / rad) * 2.5)), 13) * glass * 84
              const k = 4 * (j * W + i),
                sx = cx + ax * lens,
                sy = cy + ay * lens
              for (let ch = 0; ch < 3; ch++) {
                const dx = clamp(sx + (ch - 1) * dispersion * (ax + ay * 0.8), 0, W - 1.01),
                  dy = clamp(sy + (ch - 1) * dispersion * (ay - ax * 0.8), 0, H - 1.01)
                const l = 4 * ((dy | 0) * W + (dx | 0)) + ch,
                  fx = dx % 1,
                  fy = dy % 1
                const val =
                  (data[l] * (1 - fx) + data[l + 4] * fx) * (1 - fy) +
                  (data[l + W * 4] * (1 - fx) + data[l + W * 4 + 4] * fx) * fy
                pix[k + ch] = val + brilliance
              }
            }
          c.putImageData(rgba, 0, 0)
        })
      }
    },
  )
})()

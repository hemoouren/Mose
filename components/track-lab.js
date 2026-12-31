// Mose · track-lab
;(() => {
  const tag = 'motion-track-lab'
  if (customElements.get(tag)) return
  customElements.define(
    tag,
    class extends HTMLElement {
      disconnectedCallback() {
        this.cleanup?.()
      }
      connectedCallback() {
        this.cleanup?.()
        const root = this.shadowRoot || this.attachShadow({ mode: 'open' })
        const $ = (s) => root.querySelector(s),
          list = (s) => Array.from(root.querySelectorAll(s))
        const attr = (k, fallback) => this.getAttribute(k) || fallback
        const emit = (value) =>
          this.dispatchEvent(new CustomEvent('change', { detail: { value }, bubbles: true, composed: true }))
        const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v))
        const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches
        const cleanup = []
        this.cleanup = () => cleanup.splice(0).forEach((fn) => fn())
        function loop(fn) {
          let raf = 0,
            last = 0
          function frame(now) {
            const dt = clamp((now - last) / 1000, 0, 0.04)
            last = now
            fn(dt, now)
            raf = requestAnimationFrame(frame)
          }
          const io = new IntersectionObserver(([entry]) => {
            cancelAnimationFrame(raf)
            if (entry.isIntersecting) {
              last = performance.now()
              raf = requestAnimationFrame(frame)
            }
          })
          io.observe(root.host)
          cleanup.push(() => {
            io.disconnect()
            cancelAnimationFrame(raf)
          })
        }
        function mount(css, html) {
          root.innerHTML =
            '<style>:host{display:block;max-width:100%;color:#18191e;font:500 14px/1.35 Inter,system-ui,sans-serif;container-type:inline-size;-webkit-tap-highlight-color:transparent}*{box-sizing:border-box}button,input{font:inherit;color:inherit;min-width:0}button{display:grid;place-items:center;cursor:pointer;border:0;background:none;padding:0;user-select:none}button:focus-visible{outline:2px solid #5883ff;outline-offset:3px}svg{width:20px;height:20px;display:block;pointer-events:none}button[hidden],[hidden]{display:none!important}img{user-select:none;-webkit-user-drag:none}' +
            css +
            '@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}</style>' +
            html
        }
        const photos = [
          'media/series-46.jpg',
          'media/series-138.jpg',
          'media/series-8.jpg',
          'media/series-137.jpg',
          'media/series-9.jpg',
          'media/series-54.jpg',
          'media/series-136.jpg',
          'media/series-101.jpg',
          'media/mono.webp',
          'media/amber.webp',
        ]
        mount(
          `
:host{width:680px}
main{height:clamp(225px,51cqw,345px);display:grid;place-items:center;overflow:hidden;touch-action:pan-y;cursor:grab;position:relative;user-select:none}
main:active{cursor:grabbing}
button{grid-area:1/1;width:26cqw;aspect-ratio:3/4;overflow:hidden;border-radius:1.65cqw;will-change:transform;cursor:inherit;transform-origin:50% 80%;box-shadow:0 3px 7px #12152610}
img{display:block;width:100%;height:100%;object-fit:cover}
`,
          `<main tabindex="0" aria-label="摄影转盘，拖动或用左右方向键浏览">${photos.map((src, i) => `<button aria-label="照片 ${i + 1}" tabindex="-1"><img src="${src}" alt="" draggable="false"></button>`).join('')}</main>`,
        )
        const main = $('main'),
          items = list('button'),
          n = items.length
        let pos = clamp(+attr('index', 0) || 0, 0, n - 1),
          goal = pos,
          v = 0,
          start,
          moved = 0,
          dirty = true,
          previous = pos
        function draw() {
          const lean = reduce ? 0 : clamp(v * 0.071, -1, 1)
          items.forEach((el, i) => {
            const a = ((i - pos) * 2 * Math.PI) / n,
              z = Math.cos(a),
              x = Math.sin(a)
            el.style.zIndex = Math.round(z * 90 + 91)
            el.style.transform =
              'translateX(' +
              x * 42 +
              'cqw) perspective(170cqw) rotateY(' +
              (-x * 70 + lean * 55) +
              'deg) rotateZ(' +
              lean * 6 +
              'deg) scale(' +
              (z * 0.16 + 0.84) +
              ')'
            el.style.filter = 'blur(' + Math.round((Math.max(0, -z) * 5 + Math.abs(lean) * 2) * 4) / 4 + 'px)'
            el.style.opacity = z < 0 ? 0.78 : 1
          })
          dirty = false
        }
        const snap = () => {
          goal = Math.round(pos + clamp(v * 0.18, -4, 4))
          dirty = true
        }
        main.onpointerdown = (e) => {
          start = { x: e.clientX, t: e.timeStamp, w: main.getBoundingClientRect().width }
          moved = 0
          v = 0
          main.setPointerCapture(e.pointerId)
        }
        main.onpointermove = (e) => {
          if (!start) return
          const dx = e.clientX - start.x,
            dt = Math.max(8, e.timeStamp - start.t),
            by = -dx / (start.w * 0.26)
          moved += Math.abs(dx)
          v = v * 0.42 + (by * 580) / dt
          pos += by
          start.x = e.clientX
          start.t = e.timeStamp
          dirty = true
        }
        main.onlostpointercapture = (e) => {
          if (!start) return
          if (moved < 4) {
            const r = main.getBoundingClientRect()
            goal = Math.round(pos) + ((e.clientX - r.left) / r.width < 0.46 ? -1 : 1)
          } else {
            if (e.timeStamp - start.t > 95) v = 0
            snap()
          }
          start = null
          dirty = true
        }
        main.onkeydown = (e) => {
          if (['ArrowRight', 'ArrowLeft'].includes(e.key)) {
            e.preventDefault()
            goal += e.key === 'ArrowRight' ? 1 : -1
            dirty = true
          }
        }
        main.onwheel = (e) => {
          if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
            e.preventDefault()
            pos += e.deltaX / 185
            v = clamp(e.deltaX / 12, -6, 6)
            snap()
          }
        }
        draw()
        loop((dt) => {
          if (!start && (dirty || Math.abs(v) > 0.001 || goal !== pos)) {
            const delta = goal - pos
            const before = pos
            pos += delta * (1 - Math.exp(-dt * 8))
            v = (pos - before) / Math.max(0.008, dt)
            if (Math.abs(delta) < 0.002 || reduce) {
              pos = goal
              v = 0
              if (previous !== goal) {
                previous = goal
                emit(((pos % n) + n) % n)
              }
            }
            dirty = true
          }
          if (dirty) draw()
        })
      }
    },
  )
})()

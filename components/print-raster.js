// Mose · Print Raster · Lucide (ISC), Simple Icons (CC0), Lobe Icons (MIT) where used
;(() => {
  const tag = 'motion-print-raster'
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
          '<style>:host{width:min(100%,535px)}:host{display:block;container-type:inline-size;color:#191a1e;color-scheme:light;font:500 15px/1.32 \'Inter Tight\',system-ui,sans-serif;letter-spacing:-.01em;--ease:cubic-bezier(.18,.78,.21,1);--pop:cubic-bezier(.18,1.37,.31,1);-webkit-tap-highlight-color:transparent}\n*,:before,:after{box-sizing:border-box}\n[hidden]{display:none!important}\nbutton,a,input{cursor:pointer;font:inherit;color:inherit;touch-action:manipulation}\nbutton,a{border:0;padding:0;background:none;transition:scale .28s var(--pop),background .24s;text-decoration:none}\nbutton:active{scale:.94}button:focus-visible,a:focus-visible{outline:2px solid #77b0ff;outline-offset:3px}\nbutton>*{pointer-events:none}img,svg{display:block;pointer-events:none;user-select:none}img{width:100%;height:100%;object-fit:cover}svg{width:1.3em;height:1.3em}\nmain{position:relative;display:grid;place-items:center;user-select:none;isolation:isolate}\n.row,.key,nav{display:flex;align-items:center;justify-content:center;gap:2.2cqw}\n.key,nav button{display:inline-flex;align-items:center;justify-content:center;gap:.45em;padding:.72em 1.1em;background:linear-gradient(#fff,#efefef);color:#24252a;border-radius:99px;box-shadow:0 2px 3px #12132321,0 0 0 1px #0a103011,inset 0 1px 1px white,inset 0 -2px 2px #0001}\n.card{border-radius:5cqw;box-shadow:0 14px 24px -14px #1e253535,0 2px 5px #1617290a,inset 0 0 0 1px #69718424;background:white;overflow:hidden}\nsmall{font-size:.8em;opacity:.62}\nh2,p{margin:0}h2{font-weight:550;line-height:1.1;letter-spacing:-.04em}\n@keyframes reveal{from{opacity:0;filter:blur(6px);transform:translateY(9px) scale(.95)}}\n@keyframes spin{to{rotate:360deg}}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important}}main{height:65cqw;border-radius:5cqw;overflow:hidden;background:#141418;color:white}canvas,.fill{position:absolute;inset:0;width:100%;height:100%}main>nav{position:absolute;bottom:5cqw}nav button{font-size:3.3cqw;font-weight:550}main{--r:5cqw;--in:1.35cqw;display:flex;gap:1.05cqw;padding:var(--in);border-radius:var(--r);background:#dedfe2}\narticle{height:100%;flex:1 1 0;display:flex;flex-direction:column;min-width:0;align-items:stretch;background:#fff;color:#191a1b;padding:1.55cqw;border-radius:1.9cqw;transition:scale .3s,box-shadow .3s;cursor:grab;overflow:hidden}\narticle.first{border-top-left-radius:calc(var(--r) - var(--in));border-bottom-left-radius:calc(var(--r) - var(--in))}\narticle.last{border-top-right-radius:calc(var(--r) - var(--in));border-bottom-right-radius:calc(var(--r) - var(--in))}\narticle img{flex:1;min-height:0;height:0;border-radius:1.25cqw}\n.first img{border-top-left-radius:calc(var(--r) - var(--in) - 1.55cqw)}\n.last img{border-top-right-radius:calc(var(--r) - var(--in) - 1.55cqw)}\nb{font-size:min(3.34cqw, var(--size,3.34cqw));font-weight:480;letter-spacing:0;line-height:1.3;padding-block:3.2cqw 1.8cqw;text-align:center;white-space:nowrap}\narticle.active{z-index:3;scale:1.04;box-shadow:0 14px 24px #1414274d;rotate:3deg;border-radius:3.65cqw}\n.grip{order:3;position:relative;height:100%;width:1.2cqw;display:grid;place-items:center;flex:none;cursor:ew-resize;z-index:2}\n.grip::before{content:"";position:absolute;inset:24% -13px}\n.grip::after{content:"";width:clamp(3px,.84cqw,5px);height:20%;border-radius:99px;background:#fff;box-shadow:0 1px 3px #16192230,0 0 0 .5px #16192212;transition:height .26s,background .26s}\n.grip:hover::after,.grip:active::after,.grip:focus-visible::after{height:26%;background:#fafbff}\n.grip:focus-visible{outline-offset:1px}\n</style><main class="surface"><article role="button" tabindex="0"><img alt="" draggable="false" src="media/coast.webp"><b>Coast</b></article><article role="button" tabindex="0"><img alt="" draggable="false" src="media/mono.webp"><b>Mono</b></article><article role="button" tabindex="0"><img alt="" draggable="false" src="media/flower.webp"><b>Bloom</b></article><article role="button" tabindex="0"><img alt="" draggable="false" src="media/alpine.webp"><b>Alpine</b></article><button class="grip" aria-label="调整左右分栏宽度" role="slider" aria-orientation="horizontal" aria-valuemin="36" aria-valuemax="64" aria-valuenow="50"></button></main>'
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

        const cols = all('article')
        let order = cols.slice(),
          ratio = 0.5
        const grip = $('.grip')
        function resize(v) {
          ratio = clamp(v, 0.36, 0.64)
          order.forEach((el, i) => {
            const fraction = i < 2 ? ratio : 1 - ratio
            el.style.flexGrow = fraction * 2
            el.style.setProperty('--size', Math.min(ratio, 1 - ratio) * 7.8 + 'cqw')
          })
          grip.setAttribute('aria-valuenow', Math.round(ratio * 100))
        }
        const arrange = () => {
          order.forEach((v, j) => {
            v.style.order = j * 2
            v.classList.toggle('first', j === 0)
            v.classList.toggle('last', j === order.length - 1)
          })
          resize(ratio)
          emit(order.map((b) => b.querySelector('b').textContent))
        }
        arrange()
        cols.forEach((el, i) => {
          let origin
          function swap(j) {
            if (order.indexOf(el) === j) return
            const before = cols.map((v) => v.offsetLeft)
            order.splice(order.indexOf(el), 1)
            order.splice(j, 0, el)
            arrange()
            cols.forEach((v, k) => {
              if (el !== v)
                anim(v, [{ translate: before[k] - v.offsetLeft + 'px 0' }, { translate: '0 0' }], 350)
            })
          }
          drag(
            el,
            (e) => {
              origin = el.offsetLeft
              el.classList.add('active')
            },
            (x, y, e) => {
              const xFraction = pos(e)[0]
              const half = xFraction < ratio ? xFraction / ratio : 1 + (xFraction - ratio) / (1 - ratio)
              swap(Math.min(3, Math.floor(half * 2)))
              el.style.translate = x + origin - el.offsetLeft + 'px ' + y + 'px'
            },
            () => {
              anim(el, [{ translate: el.style.translate || '0 0' }, { translate: '0 0' }])
              el.style.translate = ''
              el.classList.remove('active')
            },
          )
          el.onkeydown = (e) => {
            if (e.key === 'ArrowLeft' || e.key === 'ArrowRight')
              swap(wrap(order.indexOf(el) + (e.key === 'ArrowLeft' ? -1 : 1), 4))
          }
        })
        let initial
        drag(
          grip,
          () => {
            initial = ratio
          },
          (dx) => resize(initial + dx / (main.getBoundingClientRect().width * 0.919)),
          () => {},
        )
        grip.ondblclick = () => resize(0.5)
        grip.onkeydown = (e) => {
          const steps = {
            ArrowLeft: ratio - 0.02,
            ArrowRight: ratio + 0.02,
            Home: 0.36,
            End: 0.64,
            Enter: 0.5,
            ' ': 0.5,
          }
          if (!Object.hasOwn(steps, e.key)) return
          e.preventDefault()
          resize(steps[e.key])
        }
      }
    },
  )
})()

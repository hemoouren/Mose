// Mose · Aureole · Lucide (ISC), Simple Icons (CC0), Lobe Icons (MIT) where used
;(() => {
  const tag = 'motion-aureole'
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
          '<style>:host{width:min(100%,430px)}:host{display:block;container-type:inline-size;color:#191a1e;color-scheme:light;font:500 15px/1.32 \'Inter Tight\',system-ui,sans-serif;letter-spacing:-.01em;--ease:cubic-bezier(.18,.78,.21,1);--pop:cubic-bezier(.18,1.37,.31,1);-webkit-tap-highlight-color:transparent}\n*,:before,:after{box-sizing:border-box}\n[hidden]{display:none!important}\nbutton,a,input{cursor:pointer;font:inherit;color:inherit;touch-action:manipulation}\nbutton,a{border:0;padding:0;background:none;transition:scale .28s var(--pop),background .24s;text-decoration:none}\nbutton:active{scale:.94}button:focus-visible,a:focus-visible{outline:2px solid #77b0ff;outline-offset:3px}\nbutton>*{pointer-events:none}img,svg{display:block;pointer-events:none;user-select:none}img{width:100%;height:100%;object-fit:cover}svg{width:1.3em;height:1.3em}\nmain{position:relative;display:grid;place-items:center;user-select:none;isolation:isolate}\n.row,.key,nav{display:flex;align-items:center;justify-content:center;gap:2.2cqw}\n.key,nav button{display:inline-flex;align-items:center;justify-content:center;gap:.45em;padding:.72em 1.1em;background:linear-gradient(#fff,#efefef);color:#24252a;border-radius:99px;box-shadow:0 2px 3px #12132321,0 0 0 1px #0a103011,inset 0 1px 1px white,inset 0 -2px 2px #0001}\n.card{border-radius:5cqw;box-shadow:0 14px 24px -14px #1e253535,0 2px 5px #1617290a,inset 0 0 0 1px #69718424;background:white;overflow:hidden}\nsmall{font-size:.8em;opacity:.62}\nh2,p{margin:0}h2{font-weight:550;line-height:1.1;letter-spacing:-.04em}\n@keyframes reveal{from{opacity:0;filter:blur(6px);transform:translateY(9px) scale(.95)}}\n@keyframes spin{to{rotate:360deg}}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important}}main{height:65cqw;border-radius:5cqw;overflow:hidden;background:#141418;color:white}canvas,.fill{position:absolute;inset:0;width:100%;height:100%}main>nav{position:absolute;bottom:5cqw}nav button{font-size:3.3cqw;font-weight:550}main{background:#eeeef0}button{position:absolute;bottom:7cqw;width:59%;height:33cqw;background:linear-gradient(135deg,#25252a,#101013);border-radius:4cqw;box-shadow:0 13px 25px #0003,inset 0 2px 3px #fff4;padding:5cqw;display:grid;text-align:left;font:3cqw monospace}article{position:absolute;top:5cqw;width:49%;height:30cqw;background:linear-gradient(135deg,#50a9ff,#2442e7);border-radius:3.5cqw;padding:3.2cqw;display:flex;gap:3cqw;transition:transform .65s var(--pop)}img{width:12cqw;height:15cqw;border-radius:2cqw}b{font-size:4cqw}span{opacity:.38;transition:opacity .36s}.read span{opacity:1;transition-delay:calc(.36s + .2s * var(--i))}.read article{transform:translateY(17cqw)}i{position:absolute;bottom:4cqw;right:4cqw;width:2cqw;height:2cqw;border-radius:50%;background:white}.read i{background:#73fcb5;box-shadow:0 0 8px #5bff8d}article{padding:3.45cqw;gap:2.6cqw;align-items:flex-start}article img{height:13.1cqw;width:10.6cqw;border-radius:1.6cqw}article div{display:grid;gap:.8cqw;padding-top:.7cqw;text-align:left}article b{font:570 3.55cqw/1.15 \'Inter Tight\',system-ui;letter-spacing:-.025em}article small{font:540 1.93cqw/1.2 \'Inter Tight\',system-ui;letter-spacing:.16em;text-transform:uppercase;opacity:.74}article em{font:400 2.27cqw/1.2 ui-monospace,monospace;letter-spacing:.02em;opacity:.76}</style><main class="surface"><article><img alt="" draggable="false" src="media/mono.webp"><div><small>Studio ID</small><b>Alex Chen</b><em>№ 0103</em></div></article><button aria-label="Scan card"><span style="--i:0">ACCESS / 01</span><span style="--i:1">Alex Chen</span><span style="--i:2">Studio member</span><span style="--i:3">Verified</span><i></i></button></main>'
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
        main.onclick = () => emit(main.classList.toggle('read'))
      }
    },
  )
})()

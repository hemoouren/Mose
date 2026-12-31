// Mose · Page Rail · Lucide (ISC), Simple Icons (CC0), Lobe Icons (MIT) where used
;(() => {
  const tag = 'motion-page-rail'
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
          '<style>:host{width:min(100%,420px)}:host{display:block;container-type:inline-size;color:#191a1e;color-scheme:light;font:500 15px/1.32 \'Inter Tight\',system-ui,sans-serif;letter-spacing:-.01em;--ease:cubic-bezier(.18,.78,.21,1);--pop:cubic-bezier(.18,1.37,.31,1);-webkit-tap-highlight-color:transparent}\n*,:before,:after{box-sizing:border-box}\n[hidden]{display:none!important}\nbutton,a,input{cursor:pointer;font:inherit;color:inherit;touch-action:manipulation}\nbutton,a{border:0;padding:0;background:none;transition:scale .28s var(--pop),background .24s;text-decoration:none}\nbutton:active{scale:.94}button:focus-visible,a:focus-visible{outline:2px solid #77b0ff;outline-offset:3px}\nbutton>*{pointer-events:none}img,svg{display:block;pointer-events:none;user-select:none}img{width:100%;height:100%;object-fit:cover}svg{width:1.3em;height:1.3em}\nmain{position:relative;display:grid;place-items:center;user-select:none;isolation:isolate}\n.row,.key,nav{display:flex;align-items:center;justify-content:center;gap:2.2cqw}\n.key,nav button{display:inline-flex;align-items:center;justify-content:center;gap:.45em;padding:.72em 1.1em;background:linear-gradient(#fff,#efefef);color:#24252a;border-radius:99px;box-shadow:0 2px 3px #12132321,0 0 0 1px #0a103011,inset 0 1px 1px white,inset 0 -2px 2px #0001}\n.card{border-radius:5cqw;box-shadow:0 14px 24px -14px #1e253535,0 2px 5px #1617290a,inset 0 0 0 1px #69718424;background:white;overflow:hidden}\nsmall{font-size:.8em;opacity:.62}\nh2,p{margin:0}h2{font-weight:550;line-height:1.1;letter-spacing:-.04em}\n@keyframes reveal{from{opacity:0;filter:blur(6px);transform:translateY(9px) scale(.95)}}\n@keyframes spin{to{rotate:360deg}}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important}}main{height:70cqw;align-content:start;padding-top:9cqw;gap:1.9cqw;border-radius:5cqw;background:linear-gradient(#1a27342b,#09132255),url(media/alpine.webp) center/cover;overflow:hidden}\nsection.card,aside.card{width:83%;background:#fffffff2;border-radius:4.2cqw;padding:4cqw;font-variant-numeric:tabular-nums}\nh2{display:flex;align-items:baseline;justify-content:space-between;font-size:clamp(13px,3.8cqw,16px);font-weight:560;line-height:1.25;letter-spacing:-.012em;margin-bottom:3.4cqw}\nh2 small{font-size:clamp(10px,2.85cqw,12px);letter-spacing:0;font-weight:440;color:#71747b;opacity:1}\nnav{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:.45cqw;position:relative;isolation:isolate}\nnav button{display:flex;flex-direction:column;justify-content:space-between;align-items:center;background:transparent;box-shadow:none;font-size:3.48cqw;font-weight:530;gap:1.4cqw;padding:2.05cqw 0;line-height:1.15;font-variant-numeric:tabular-nums;transition:color .3s}\nnav button.on{color:#fff}nav small{font-size:2.68cqw;font-weight:460}\ni{position:absolute;left:0;width:calc((100% - 2.7cqw)/7);height:100%;z-index:-1;border-radius:99px;background:#202124;transform:translateX(calc(var(--n) * (100% + .45cqw)));transition:transform .42s var(--ease)}\n.dots{display:flex;align-items:center;justify-content:center;width:100%;height:1.32cqw;gap:.64cqw}\n.dots b,.bill b{flex:none;width:1.25cqw;height:1.25cqw;border-radius:50%}\naside.card{padding:2.25cqw 4.6cqw;transition:height .4s var(--ease);font-size:clamp(11px,3.2cqw,14px);line-height:1.2}\n.bill{height:6.55cqw;display:flex;align-items:center;gap:2cqw;font-weight:440}\n.bill strong{margin-left:auto;font-weight:540}\n.bill.empty{justify-content:center;color:#6d7178}\n</style><main class="surface"><section class="card"><h2>Upcoming bills<small>Oct 12 – 18</small></h2><nav aria-label="Weekly bills"><i></i></nav></section><aside class="card" aria-live="polite" data-stable></aside></main>'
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

        const cloud = ['Cloud storage', '$9.90', '#498aff'],
          studio = ['Studio rent', '$850', '#fd9231'],
          music = ['Music', '$10', '#ef5991'],
          internet = ['Internet', '$24', '#9961ff'],
          gym = ['Gym', '$36', '#18b48f'],
          video = ['Streaming', '$12', '#ef5965']
        const bills = [[cloud], [], [studio, cloud], [internet], [], [gym, video, internet], [music]]
        const nav = $('nav'),
          summary = $('aside')
        const dot = ([, , color]) => '<b style="background:' + color + '"></b>'
        const days = bills.map((list, j) => {
          const day = document.createElement('button')
          day.innerHTML =
            '<small>' +
            'MTWTFSS'[j] +
            '</small>' +
            (j + 12) +
            '<span class="dots">' +
            list.map(dot).join('') +
            '</span>'
          day.setAttribute(
            'aria-label',
            'Oct ' + (12 + j) + ', ' + list.length + (list.length === 1 ? ' bill' : ' bills'),
          )
          nav.append(day)
          return day
        })
        let active = -1
        function select(i) {
          if (active === i) return
          active = i
          $('i').style.setProperty('--n', i)
          days.forEach((day, j) => {
            day.classList.toggle('on', i === j)
            day.setAttribute('aria-pressed', i === j)
          })
          const list = bills[i]
          summary.style.height = 4.5 + 6.55 * Math.max(1, list.length) + 'cqw'
          summary.innerHTML = list.length
            ? list
                .map(
                  (entry) =>
                    '<div class="bill">' +
                    dot(entry) +
                    '<span>' +
                    entry[0] +
                    '</span><strong>' +
                    entry[1] +
                    '</strong></div>',
                )
                .join('')
            : '<div class="bill empty">No bills due</div>'
          all('.bill').forEach((el, j) =>
            anim(
              el,
              [
                { opacity: 0, translate: '0 5px', filter: 'blur(3px)' },
                { opacity: 1, translate: '0 0', filter: 'none' },
              ],
              400 + j * 35,
            ),
          )
          emit(i + 12)
        }
        days.forEach((b, i) => {
          b.onclick = b.onpointerenter = b.onfocus = () => select(i)
          b.onkeydown = (e) => {
            if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return
            e.preventDefault()
            days[wrap(i + (e.key === 'ArrowLeft' ? -1 : 1), 7)].focus()
          }
        })
        select(2)
      }
    },
  )
})()

// Mose · Pattern Press · Lucide (ISC), Simple Icons (CC0), Lobe Icons (MIT) where used
;(() => {
  const tag = 'motion-pattern-press'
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
          '<style>:host{width:min(100%,480px)}:host{display:block;container-type:inline-size;color:#191a1e;color-scheme:light;font:500 15px/1.32 \'Inter Tight\',system-ui,sans-serif;letter-spacing:-.01em;--ease:cubic-bezier(.18,.78,.21,1);--pop:cubic-bezier(.18,1.37,.31,1);-webkit-tap-highlight-color:transparent}\n*,:before,:after{box-sizing:border-box}\n[hidden]{display:none!important}\nbutton,a,input{cursor:pointer;font:inherit;color:inherit;touch-action:manipulation}\nbutton,a{border:0;padding:0;background:none;transition:scale .28s var(--pop),background .24s;text-decoration:none}\nbutton:active{scale:.94}button:focus-visible,a:focus-visible{outline:2px solid #77b0ff;outline-offset:3px}\nbutton>*{pointer-events:none}img,svg{display:block;pointer-events:none;user-select:none}img{width:100%;height:100%;object-fit:cover}svg{width:1.3em;height:1.3em}\nmain{position:relative;display:grid;place-items:center;user-select:none;isolation:isolate}\n.row,.key,nav{display:flex;align-items:center;justify-content:center;gap:2.2cqw}\n.key,nav button{display:inline-flex;align-items:center;justify-content:center;gap:.45em;padding:.72em 1.1em;background:linear-gradient(#fff,#efefef);color:#24252a;border-radius:99px;box-shadow:0 2px 3px #12132321,0 0 0 1px #0a103011,inset 0 1px 1px white,inset 0 -2px 2px #0001}\n.card{border-radius:5cqw;box-shadow:0 14px 24px -14px #1e253535,0 2px 5px #1617290a,inset 0 0 0 1px #69718424;background:white;overflow:hidden}\nsmall{font-size:.8em;opacity:.62}\nh2,p{margin:0}h2{font-weight:550;line-height:1.1;letter-spacing:-.04em}\n@keyframes reveal{from{opacity:0;filter:blur(6px);transform:translateY(9px) scale(.95)}}\n@keyframes spin{to{rotate:360deg}}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important}}main{height:65cqw;border-radius:5cqw;overflow:hidden;background:radial-gradient(ellipse 52% 53% at 44% 55%,white 18%,transparent 90%),linear-gradient(135deg,#e5e5e6,#ededee 55%,#e4e4e6);color:#1b1c1e;--accent:#abbcd2}\n.deck{position:absolute;left:6.8%;width:66%;height:49cqw;isolation:isolate}\n.deck:before,.deck:after,article.card{content:"";position:absolute;inset:0;border-radius:3.9cqw;background:#ffffffdf;box-shadow:0 .9cqw 2.7cqw -1cqw #32333b25,0 1px 2px #1b223509;transform-origin:52% 50%}\n.deck:before{transform:rotate(8deg) translateY(1cqw);opacity:.82}\n.deck:after{transform:rotate(-5deg) translateY(.7cqw);opacity:.92;z-index:0}\narticle.card{z-index:1;display:flex;flex-direction:column;padding:2.55cqw;gap:2.5cqw;background:radial-gradient(ellipse 40% 60% at 93% 8%,color-mix(in srgb,var(--accent),transparent 65%),transparent),linear-gradient(114deg,#f6f6f6d9,#ffffffeb 58%,#f8f7f7d9);backdrop-filter:blur(16px);box-shadow:inset 0 1px 1px #fffe,0 1px 1px #21232a06,0 2.2cqw 4cqw -2cqw #35394630;outline:1px solid #00000005}\narticle img{border-radius:1.65cqw;height:0;min-height:0;flex:1;object-fit:cover}\nh2{font:560 4.55cqw/1.18 "Inter Tight",system-ui,sans-serif;letter-spacing:-.035em;margin:1cqw 0 0 1cqw}\nbutton{position:absolute;right:5%;top:calc(50% - 3.5cqw);min-width:15cqw;--key-radius:2.3cqw;border-radius:var(--key-radius);padding:0 2cqw;height:7cqw;background:linear-gradient(105deg,#fbfbfb,#fffc);font-size:2.65cqw;font-weight:510;box-shadow:0 2px 8px #1919210d,inset 0 1px 1px white;transition:transform .64s var(--pop),color .3s,background .3s;white-space:nowrap}\nbutton.on{background:#1a1a1b;color:white;--key-radius:2.25cqw;border-radius:var(--key-radius);z-index:2}\n</style><main class="surface"><div class="deck"><article class="card"><h2>The Alps</h2><img alt="" draggable="false" src="media/alpine.webp"></article></div><button>Field notes</button><button>Studio</button><button>Ocean</button><button>Places</button></main>'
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

        let active = -1,
          turn
        const sheet = $('article')
        function select(j) {
          if (j === active) return
          turn?.cancel()
          $('.leaving')?.remove()
          if (active >= 0 && !reduced) {
            const outgoing = sheet.cloneNode(true)
            outgoing.classList.add('leaving')
            outgoing.setAttribute('aria-hidden', 'true')
            outgoing.style.setProperty('--accent', main.style.getPropertyValue('--accent'))
            outgoing.style.pointerEvents = 'none'
            sheet.after(outgoing)
            const away = anim(
              outgoing,
              [
                { transform: 'none', opacity: 1 },
                {
                  transform: 'translate(-45%,4%) rotate(-11deg) scale(.86)',
                  opacity: 0.94,
                  offset: 0.56,
                },
                { transform: 'translate(-94%,12%) rotate(-17deg) scale(.67)', opacity: 0 },
              ],
              490,
              'cubic-bezier(.4,0,.22,1)',
            )
            away.onfinish = () => outgoing.remove()
            turn = anim(sheet, [{ transform: 'rotate(7deg) scale(.975)' }, { transform: 'none' }], 560)
          }
          active = j
          main.style.setProperty('--accent', ['#98a9bd', '#b3b0ad', '#8cbabe', '#f7c891'][j])
          all('button').forEach((b, i) => {
            let k = wrap(i - j, 4)
            b.style.transform = k
              ? 'translate(' +
                [0, -2, 1, -2][k] +
                'cqw,' +
                (k - 2) * 18.6 +
                'cqw) rotate(' +
                (90 + (k - 2) * 17) +
                'deg)'
              : 'translate(-27.5cqw,-17.5cqw)'
            b.classList.toggle('on', !k)
            b.setAttribute('aria-pressed', !k)
            b.onclick = () => select(i)
          })
          $('img').src = [
            'media/mono.webp',
            'media/sage.webp',
            'media/amber.webp',
            'media/alpine.webp',
            'media/coast.webp',
            'media/cover.webp',
          ][[3, 0, 4, 2][j]]
          $('h2').textContent = ['The Alps', 'Portraits', 'Riviera', 'Outdoors'][j]
          emit(j)
        }
        select(0)
      }
    },
  )
})()

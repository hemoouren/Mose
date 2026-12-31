// Mose · Arc Letter · Lucide (ISC), Simple Icons (CC0), Lobe Icons (MIT) where used
;(() => {
  const tag = 'motion-arc-letter'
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
          '<style>:host{width:min(100%,490px)}:host{display:block;container-type:inline-size;color:#191a1e;color-scheme:light;font:500 15px/1.32 \'Inter Tight\',system-ui,sans-serif;letter-spacing:-.01em;--ease:cubic-bezier(.18,.78,.21,1);--pop:cubic-bezier(.18,1.37,.31,1);-webkit-tap-highlight-color:transparent}\n*,:before,:after{box-sizing:border-box}\n[hidden]{display:none!important}\nbutton,a,input{cursor:pointer;font:inherit;color:inherit;touch-action:manipulation}\nbutton,a{border:0;padding:0;background:none;transition:scale .28s var(--pop),background .24s;text-decoration:none}\nbutton:active{scale:.94}button:focus-visible,a:focus-visible{outline:2px solid #77b0ff;outline-offset:3px}\nbutton>*{pointer-events:none}img,svg{display:block;pointer-events:none;user-select:none}img{width:100%;height:100%;object-fit:cover}svg{width:1.3em;height:1.3em}\nmain{position:relative;display:grid;place-items:center;user-select:none;isolation:isolate}\n.row,.key,nav{display:flex;align-items:center;justify-content:center;gap:2.2cqw}\n.key,nav button{display:inline-flex;align-items:center;justify-content:center;gap:.45em;padding:.72em 1.1em;background:linear-gradient(#fff,#efefef);color:#24252a;border-radius:99px;box-shadow:0 2px 3px #12132321,0 0 0 1px #0a103011,inset 0 1px 1px white,inset 0 -2px 2px #0001}\n.card{border-radius:5cqw;box-shadow:0 14px 24px -14px #1e253535,0 2px 5px #1617290a,inset 0 0 0 1px #69718424;background:white;overflow:hidden}\nsmall{font-size:.8em;opacity:.62}\nh2,p{margin:0}h2{font-weight:550;line-height:1.1;letter-spacing:-.04em}\n@keyframes reveal{from{opacity:0;filter:blur(6px);transform:translateY(9px) scale(.95)}}\n@keyframes spin{to{rotate:360deg}}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important}}main{aspect-ratio:1.45;overflow:hidden;border-radius:6cqw;background:linear-gradient(150deg,#0872f4,#55abff 50%,#bfdcff);box-shadow:inset 0 1px 2px white}section{display:grid;place-items:center;border-radius:99px;background:#d2eaff32;box-shadow:inset 0 -3px 5px #13468738,inset 0 3px 5px #fffd,0 8px 11px #094b9338;width:44%;height:27cqw}\nbutton.avatar{width:23cqw;aspect-ratio:1;border-radius:50%;overflow:hidden;box-shadow:0 0 0 3px white,0 5px 14px #1f487c66}\n.ball{position:absolute;top:0;left:0;display:grid;place-items:center;background:white;width:12%;aspect-ratio:1;border-radius:50%;box-shadow:inset 0 -3px 5px #4f669e25,0 5px 8px #21457633}.ball:nth-of-type(2){color:#ff284f}.ball svg{width:58%;height:58%}\naside{position:absolute;display:grid;gap:4cqw;place-items:center;padding:6cqw;background:#181a21f2;color:white;border-radius:5cqw;box-shadow:0 14px 30px #15254149;backdrop-filter:blur(16px);width:56%;font-size:4cqw}aside svg{width:10cqw;height:10cqw}aside button{position:absolute;top:2cqw;right:3cqw;font-size:6cqw}.avatar{position:relative;z-index:1}.ball{z-index:2;touch-action:manipulation}.ball svg{transition:rotate .46s var(--pop)}.ball:hover svg{rotate:var(--upright,0deg)}\naside{width:73%;height:46cqw;top:6.3cqw;left:13.5%;padding:1.1cqw;border-radius:4.8cqw;border:1px solid #ffffff52;display:grid;grid-template-rows:8cqw 1fr;gap:0;place-items:stretch;z-index:4;background:linear-gradient(145deg,#ffffffed,#fafaffd9);color:#15161a;backdrop-filter:blur(20px);box-shadow:0 3cqw 7cqw #16345d50,inset 0 1px 1px white;transform-origin:50% 80%;overflow:hidden}\naside header{display:flex;align-items:center;padding:0 1.7cqw 1cqw;justify-content:space-between}\naside header small{font-size:2.65cqw;font-weight:500;letter-spacing:0;opacity:.72}\naside header button{position:static;display:grid;place-items:center;color:#333;width:6cqw;height:6cqw;font-size:2.8cqw;pointer-events:auto}\naside header button svg{width:3.85cqw;height:3.85cqw}\naside article{border-radius:3.5cqw;background:white;display:flex;flex-direction:column;gap:1.7cqw;align-items:center;justify-content:center;overflow:hidden;min-height:0}\naside article svg{height:12cqw;width:12cqw;display:block}aside article b{font-weight:590;font-size:4cqw;letter-spacing:-.02em}\naside article p{font:450 2.65cqw/1.38 \'Inter Tight\',system-ui;max-width:90%;max-height:7.4cqw;overflow:auto;white-space:pre-wrap;overflow-wrap:anywhere}\naside article iframe{height:100%;width:100%;border:0}aside article[data-brand="1"]{color:#ff2342}aside article[data-brand="2"]{background:#111;color:white}aside p:empty{display:none}\nmain.released section{z-index:3}main:has(aside:not([hidden])) section{pointer-events:none}\n</style><main class="surface"><section><button aria-label="Show social links" class="avatar"><img alt="" draggable="false" src="media/mono.webp"></button></section><button hidden class="ball" aria-label="GitHub"><svg fill="currentColor" role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>GitHub</title><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg></button><button hidden class="ball" aria-label="小红书"><svg fill="currentColor" role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>Xiaohongshu</title><path d="M22.405 9.879c.002.016.01.02.07.019h.725a.797.797 0 0 0 .78-.972.794.794 0 0 0-.884-.618.795.795 0 0 0-.692.794c0 .101-.002.666.001.777zm-11.509 4.808c-.203.001-1.353.004-1.685.003a2.528 2.528 0 0 1-.766-.126.025.025 0 0 0-.03.014L7.7 16.127a.025.025 0 0 0 .01.032c.111.06.336.124.495.124.66.01 1.32.002 1.981 0 .01 0 .02-.006.023-.015l.712-1.545a.025.025 0 0 0-.024-.036zM.477 9.91c-.071 0-.076.002-.076.01a.834.834 0 0 0-.01.08c-.027.397-.038.495-.234 3.06-.012.24-.034.389-.135.607-.026.057-.033.042.003.112.046.092.681 1.523.787 1.74.008.015.011.02.017.02.008 0 .033-.026.047-.044.147-.187.268-.391.371-.606.306-.635.44-1.325.486-1.706.014-.11.021-.22.03-.33l.204-2.616.022-.293c.003-.029 0-.033-.03-.034zm7.203 3.757a1.427 1.427 0 0 1-.135-.607c-.004-.084-.031-.39-.235-3.06a.443.443 0 0 0-.01-.082c-.004-.011-.052-.008-.076-.008h-1.48c-.03.001-.034.005-.03.034l.021.293c.076.982.153 1.964.233 2.946.05.4.186 1.085.487 1.706.103.215.223.419.37.606.015.018.037.051.048.049.02-.003.742-1.642.804-1.765.036-.07.03-.055.003-.112zm3.861-.913h-.872a.126.126 0 0 1-.116-.178l1.178-2.625a.025.025 0 0 0-.023-.035l-1.318-.003a.148.148 0 0 1-.135-.21l.876-1.954a.025.025 0 0 0-.023-.035h-1.56c-.01 0-.02.006-.024.015l-.926 2.068c-.085.169-.314.634-.399.938a.534.534 0 0 0-.02.191.46.46 0 0 0 .23.378.981.981 0 0 0 .46.119h.59c.041 0-.688 1.482-.834 1.972a.53.53 0 0 0-.023.172.465.465 0 0 0 .23.398c.15.092.342.12.475.12l1.66-.001c.01 0 .02-.006.023-.015l.575-1.28a.025.025 0 0 0-.024-.035zm-6.93-4.937H3.1a.032.032 0 0 0-.034.033c0 1.048-.01 2.795-.01 6.829 0 .288-.269.262-.28.262h-.74c-.04.001-.044.004-.04.047.001.037.465 1.064.555 1.263.01.02.03.033.051.033.157.003.767.009.938-.014.153-.02.3-.06.438-.132.3-.156.49-.419.595-.765.052-.172.075-.353.075-.533.002-2.33 0-4.66-.007-6.991a.032.032 0 0 0-.032-.032zm11.784 6.896c0-.014-.01-.021-.024-.022h-1.465c-.048-.001-.049-.002-.05-.049v-4.66c0-.072-.005-.07.07-.07h.863c.08 0 .075.004.075-.074V8.393c0-.082.006-.076-.08-.076h-3.5c-.064 0-.075-.006-.075.073v1.445c0 .083-.006.077.08.077h.854c.075 0 .07-.004.07.07v4.624c0 .095.008.084-.085.084-.37 0-1.11-.002-1.304 0-.048.001-.06.03-.06.03l-.697 1.519s-.014.025-.008.036c.006.01.013.008.058.008 1.748.003 3.495.002 5.243.002.03-.001.034-.006.035-.033v-1.539zm4.177-3.43c0 .013-.007.023-.02.024-.346.006-.692.004-1.037.004-.014-.002-.022-.01-.022-.024-.005-.434-.007-.869-.01-1.303 0-.072-.006-.071.07-.07l.733-.003c.041 0 .081.002.12.015.093.025.16.107.165.204.006.431.002 1.153.001 1.153zm2.67.244a1.953 1.953 0 0 0-.883-.222h-.18c-.04-.001-.04-.003-.042-.04V10.21c0-.132-.007-.263-.025-.394a1.823 1.823 0 0 0-.153-.53 1.533 1.533 0 0 0-.677-.71 2.167 2.167 0 0 0-1-.258c-.153-.003-.567 0-.72 0-.07 0-.068.004-.068-.065V7.76c0-.031-.01-.041-.046-.039H17.93s-.016 0-.023.007c-.006.006-.008.012-.008.023v.546c-.008.036-.057.015-.082.022h-.95c-.022.002-.028.008-.03.032v1.481c0 .09-.004.082.082.082h.913c.082 0 .072.128.072.128V11.19s.003.117-.06.117h-1.482c-.068 0-.06.082-.06.082v1.445s-.01.068.064.068h1.457c.082 0 .076-.006.076.079v3.225c0 .088-.007.081.082.081h1.43c.09 0 .082.007.082-.08v-3.27c0-.029.006-.035.033-.035l2.323-.003c.098 0 .191.02.28.061a.46.46 0 0 1 .274.407c.008.395.003.79.003 1.185 0 .259-.107.367-.33.367h-1.218c-.023.002-.029.008-.028.033.184.437.374.871.57 1.303a.045.045 0 0 0 .04.026c.17.005.34.002.51.003.15-.002.517.004.666-.01a2.03 2.03 0 0 0 .408-.075c.59-.18.975-.698.976-1.313v-1.981c0-.128-.01-.254-.034-.38 0 .078-.029-.641-.724-.998z"/></svg></button><button hidden class="ball" aria-label="X"><svg fill="currentColor" role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>X</title><path d="M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z"/></svg></button><aside hidden role="dialog" aria-label="Social preview"><header><button class="close" aria-label="Close"><svg aria-hidden="true" class="lucide lucide-x" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M18 6 6 18" /> <path d="m6 6 12 12" /> </svg></button><small></small><button class="next" aria-label="Next platform"><svg aria-hidden="true" class="lucide lucide-chevron-right" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m9 18 6-6-6-6" /> </svg></button></header><article></article></aside></main>'
        const $ = (s) => root.querySelector(s),
          all = (s) => Array.from(root.querySelectorAll(s)),
          main = $('main')
        const defaults = { avatar: 'media/mono.webp' }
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

        $('.avatar img').src = attr('avatar')

        const balls = all('.ball'),
          pane = $('aside'),
          content = $('aside article'),
          avatar = $('.avatar')
        const names = ['GitHub', '小红书', 'X'],
          domains = ['github.com', 'xiaohongshu.com', 'x.com']
        let profiles = [],
          bodies = [],
          active = 0,
          burst = 0,
          resting = false
        try {
          const list = JSON.parse(attr('profiles'))
          if (Array.isArray(list)) profiles = list.slice(0, 3)
        } catch {}
        let closing
        function show(i) {
          closing?.cancel()
          closing = null
          pane.inert = false
          active = wrap(i, 3)
          const wasHidden = pane.hidden
          $('header small').textContent = domains[active]
          pane.hidden = false
          content.dataset.brand = active
          content.replaceChildren()
          const profile = profiles[active] || {}
          if (typeof profile.embed === 'string' && /^https:\/\//i.test(profile.embed)) {
            const frame = document.createElement('iframe')
            frame.title = names[active]
            frame.setAttribute('sandbox', '')
            frame.referrerPolicy = 'no-referrer'
            frame.src = profile.embed
            content.append(frame)
          } else {
            const b = document.createElement('b'),
              p = document.createElement('p')
            b.textContent = profile.title || names[active]
            p.textContent = profile.bio || ''
            const mark = balls[active].querySelector('svg').cloneNode(true)
            mark.style.rotate = '0deg'
            content.append(mark, b, p)
          }
          if (wasHidden)
            anim(
              pane,
              [
                { opacity: 0, filter: 'blur(7px)', transform: 'translateY(22%) scale(.36)' },
                { opacity: 1, transform: 'scale(1.035)', offset: 0.68 },
                { filter: 'none', transform: 'none' },
              ],
              480,
            )
          else
            anim(
              content,
              [
                { opacity: 0.1, filter: 'blur(4px)', translate: '5px 0' },
                { opacity: 1, filter: 'none', translate: '0 0' },
              ],
              400,
            )
          $('.close').focus({ preventScroll: true })
          emit(domains[active])
        }
        function close() {
          if (pane.hidden || closing) return
          balls[active].focus({ preventScroll: true })
          pane.inert = true
          const css = getComputedStyle(pane)
          const from = { opacity: css.opacity, transform: css.transform, filter: css.filter }
          pane.getAnimations().forEach((a) => a.cancel())
          const exit = (closing = anim(
            pane,
            [from, { opacity: 0, transform: 'translateY(18%) scale(.64)', filter: 'blur(6px)' }],
            320,
            'cubic-bezier(.4,0,.2,1)',
          ))
          exit.onfinish = () => {
            if (closing !== exit) return
            closing = null
            pane.hidden = true
            content.replaceChildren()
          }
        }
        balls.forEach(
          (el, i) =>
            (el.onclick = () => {
              if (!pane.hidden && !closing && active === i) close()
              else show(i)
            }),
        )
        $('.close').onclick = close
        $('.next').onclick = () => show(active + 1)
        main.onkeydown = (e) => {
          if (pane.hidden) return
          if (e.key === 'Escape') {
            e.stopPropagation()
            close()
          }
          if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            e.preventDefault()
            show(active + (e.key === 'ArrowRight' ? 1 : -1))
          }
        }
        main.onclick = (e) => {
          if (!pane.hidden && e.target === main) close()
        }
        avatar.onclick = () => {
          close()
          burst++
          resting = false
          main.classList.add('released')
          anim(
            avatar,
            [{ scale: 1 }, { scale: 0.78, offset: 0.23 }, { scale: 1.09, offset: 0.62 }, { scale: 1 }],
            460,
          )
          anim(
            $('section'),
            [
              { transform: 'scale(1)' },
              { transform: 'scale(1.12,.84)' },
              { transform: 'scale(.98,1.1)' },
              { transform: 'none' },
            ],
            550,
          )
          const old = bodies
          bodies = balls.map((el, i) => {
            const wasHidden = el.hidden
            el.hidden = false
            const prior = old[i]
            let a = ((i + burst) % 3) * 2.094 - 1.57 + Math.random() * 0.27
            return {
              el,
              startX: prior?.x ?? 44,
              startY: prior?.y ?? 28,
              x: 44,
              y: 28,
              v: Math.cos(a) * 1.18 + (Math.random() - 0.5) * 0.75,
              w: -0.65 - Math.random() * 0.42,
              a: 0,
              angle: a,
              age: wasHidden ? 10 : 0,
            }
          })
          if (reduced) {
            bodies.forEach((b, i) => {
              b.x = 21 + 23 * ((burst + i) % 3)
              b.y = 55
              b.el.style.transform = 'translate(' + b.x + 'cqw,55cqw)'
            })
            resting = true
          }
        }
        loop((t, dt) => {
          if (resting || !bodies.length) return
          const N = Math.ceil(dt / 0.55),
            h = dt / N
          for (let n = 0; n < N; n++) {
            for (const b of bodies) {
              b.age += h
              if (b.age < 10) {
                let f = (1 - b.age / 10) ** 2
                b.x = 44 + (b.startX - 44) * f
                b.y = 28 + (b.startY - 28) * f
              } else if (b.age < 34) {
                const q = (b.age - 10) / 24,
                  f = 1 - (1 - q) ** 3,
                  a = b.angle - (1 - q) * 0.89
                b.x = 44 + 26 * f * Math.cos(a)
                b.y = 28 + 19 * f * Math.sin(a)
              } else {
                b.w += 0.094 * h
                b.y += b.w * h
                b.x += b.v * h
                b.a += b.v * h * 9.55
                if (b.x < 0.4 || b.x > 87.6) {
                  b.x = clamp(b.x, 0.4, 87.6)
                  b.v *= -0.71
                }
                if (b.y >= 56.3) {
                  b.y = 56.3
                  b.w = Math.abs(b.w) < 0.22 ? 0 : -b.w * 0.52
                  b.v *= Math.pow(0.96, h)
                }
              }
            }
            for (let j = 0; j < bodies.length; j++)
              for (let k = 0; k < j; k++) {
                const a = bodies[j],
                  b = bodies[k]
                if (a.age < 34 || b.age < 34) continue
                const x = a.x - b.x,
                  y = a.y - b.y,
                  d = Math.hypot(x, y) || 0.001
                if (d >= 12.3) continue
                const nx = x / d,
                  ny = y / d,
                  q = (12.3 - d) / 2
                a.x += q * nx
                b.x -= q * nx
                a.y += q * ny
                b.y -= q * ny
                const impulse = ((a.v - b.v) * nx + (a.w - b.w) * ny) * 0.82
                if (impulse < 0) {
                  a.v -= impulse * nx
                  a.w -= impulse * ny
                  b.v += impulse * nx
                  b.w += impulse * ny
                }
              }
          }
          for (const b of bodies) {
            const scale =
              b.age < 10
                ? 1 - 0.065 * b.age
                : b.age < 30
                  ? 0.35 + 0.65 * (1 - (1 - (b.age - 10) / 20) ** 3)
                  : 1
            b.el.style.transform =
              'translate(' + b.x + 'cqw,' + b.y + 'cqw) rotate(' + b.a + 'deg) scale(' + scale + ')'
            b.el.style.setProperty('--upright', 180 - wrap(b.a + 180, 360) + 'deg')
          }
          if (
            bodies.every((b) => b.age > 105 && Math.abs(b.v) < 0.035 && b.y > 56) ||
            bodies[0].age > 260
          ) {
            resting = true
            bodies.forEach((b) => {
              b.el.querySelector('svg').style.rotate = 180 - wrap(b.a + 180, 360) + 'deg'
            })
          } else for (const b of bodies) b.el.querySelector('svg').style.rotate = ''
        })
      }
    },
  )
})()

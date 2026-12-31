// Mose · drift-voice
;(() => {
  const tag = 'motion-drift-voice'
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
        mount(
          `
:host{width:336px}
section{border-radius:36px;background:linear-gradient(#fff,#fdfdff);box-shadow:0 20px 55px -25px #1e275141,0 2px 4px #28385810,inset 0 0 0 1px #272d4110;text-align:center;padding:36px 0 25px;overflow:hidden}
.pool{position:relative;display:grid;place-items:center;height:164px;isolation:isolate}
.orb{width:148px;height:148px;border-radius:50%;position:relative;isolation:isolate;box-shadow:0 9px 24px #7a76f72d,0 0 28px #7ddfff4d;transition:transform .7s cubic-bezier(.16,.82,.2,1)}
.core{overflow:hidden;position:absolute;inset:0;border-radius:inherit;background:#3745dd;isolation:isolate;transform:translateZ(0)}
.core:before,.core:after,.core i{content:"";position:absolute;border-radius:50%;inset:-28%;background:radial-gradient(ellipse 31% 20% at 38% 40%,#fcffff 6%,#b5faff 25%,#72d8ffb8 50%,transparent 91%),radial-gradient(ellipse 42% 36% at 69% 61%,#ffaaed,#be8eff 40%,transparent 76%),conic-gradient(#2844ff,#24b4ff,#00ceff,#5243ff,#2429cb,#592aea,#2844ff);animation:turn 14s linear infinite}
.core i{background:radial-gradient(closest-side,transparent 60%,#ddd9ff59 66%,transparent 73%);inset:-12% -30% 8% -9%;animation:turn 8s linear infinite reverse;mix-blend-mode:screen}
.core:after{background:radial-gradient(ellipse 64% 26% at 58% 42%,transparent 50%,#e7f9ffcc 56%,#61a5ff77 65%,transparent 74%),radial-gradient(ellipse at 31% 49%,#47d4fecc,transparent 27%);mix-blend-mode:screen;animation-duration:10s}
.glaze{position:absolute;inset:0;border-radius:inherit;box-shadow:inset 1px 1px 2px 1px #fffd,inset -2px -2px 5px #fff9,inset 0 -9px 19px #4140db, inset 0 0 8px #ffdfff;background:radial-gradient(ellipse at 32% 15%,#fffd,transparent 22%),radial-gradient(ellipse 69% 51% at 55% 69%,transparent 76%,#fff7 90%,transparent 94%)}
.pool::before{content:"";position:absolute;border-radius:50%;width:144px;height:144px;background:#94bbff42;filter:blur(24px);z-index:-1}
.playing :is(.core,.glaze){animation:breathe 2.9s ease-in-out infinite}
@keyframes turn{to{transform:rotate(360deg)}}
@keyframes breathe{50%{scale:1.075}}
.status{height:32px;display:flex;gap:3px;justify-content:center;align-items:center;font-size:16px;letter-spacing:-.025em;margin:6px 0 22px}
.status i{border-radius:100%;background:currentColor;width:3px;height:3px;animation:dot 1.35s ease infinite}.status i:nth-of-type(2){animation-delay:.18s}.status i:nth-of-type(3){animation-delay:.36s}
@keyframes dot{50%{translate:0 -3px;opacity:.25}}
footer{display:flex;align-items:center;justify-content:center;gap:15px}
footer button{width:45px;height:45px;border-radius:50%;background:#f3f4f8;color:#474957}
footer .start{width:58px;height:58px;color:white;background:linear-gradient(#373741,#131318)}
.start svg{fill:currentColor;width:22px;height:22px}
.burst{position:absolute;left:50%;top:50%;width:9px;height:12px;border-radius:5px;pointer-events:none;z-index:2}
.ring{position:absolute;width:137px;height:137px;border:2px solid #88e99e;border-radius:50%;pointer-events:none}

section{position:relative;isolation:isolate}
section:after{position:absolute;z-index:-1;content:"";inset:0;opacity:0;background:linear-gradient(transparent 10%,#b5f6fa77,#b3eece,#c7c1ff88,transparent 87%)}
section.wash:after{animation:flow 1.05s cubic-bezier(.22,.63,.31,1)}
@keyframes flow{0%{opacity:0;transform:translateY(-95%)}42%{opacity:.95}100%{opacity:0;transform:translateY(90%)}}
.pool::before{background:#c9fbd855;filter:blur(15px)}
.core{background:#0d522d}
.core::before{background:radial-gradient(ellipse at 35% 36%,#061e16 5%,#073c26 18%,transparent 39%),radial-gradient(ellipse at 60% 67%,#103828 4%,transparent 31%),conic-gradient(#a3ffba,#2b9856,#80ef9b,#35bf6e,#174832,#a3ffba)}
.core i{background:radial-gradient(ellipse 30% 38% at 25% 56%,#8bffa9,transparent),radial-gradient(ellipse 20% 30% at 68% 30%,#99ffbe,transparent);mix-blend-mode:normal}
.core:after{background:radial-gradient(ellipse 41% 20% at 48% 66%,#83ffac,transparent);mix-blend-mode:screen}
.orb{box-shadow:0 5px 18px -10px #37d687}
.glaze{box-shadow:inset 0 0 9px 2px #ceffca99;background:radial-gradient(ellipse at 25% 12%,#deffde99,transparent 39%),radial-gradient(ellipse at 70% 99%,#afffccaa,transparent 32%)}
.dots{position:absolute;inset:42%;border-radius:50%;animation:turn 4s linear infinite;display:grid;place-items:center}
.dots i{position:absolute;background:white;width:3px;height:3px;border-radius:2px;transform:rotate(calc(var(--i)*45deg)) translateY(-10px)}
.playing .dots{animation:none;display:flex;gap:2px;justify-content:center}
.playing .dots i{position:relative;transform:none;flex:none;height:12px;animation:talk .56s ease-in-out alternate infinite;animation-delay:calc(var(--i)*-.19s)}
@keyframes talk{from{scale:1 .3}to{scale:1 1.7}}
.paused .dots{animation-play-state:paused}
`,
          `<section><div class="pool"><button class="orb" aria-label="播放"><span class="core"><i></i></span><span class="glaze"></span><span class="dots">${Array.from({ length: 8 }, (_, i) => `<i style="--i:${i}"></i>`).join('')}</span></button></div><div class="status" aria-live="polite"><span>Thinking</span><i></i><i></i><i></i></div><footer><button class="mic" aria-label="切换静音" aria-pressed="false"><svg aria-hidden="true" class="lucide lucide-mic" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 19v3" /> <path d="M19 10v2a7 7 0 0 1-14 0v-2" /> <rect x="9" y="2" width="6" height="13" rx="3" /> </svg></button><button class="start" aria-label="播放"><svg aria-hidden="true" class="lucide lucide-play" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" /> </svg></button><button class="reset end" aria-label="重置"><svg aria-hidden="true" class="lucide lucide-rotate-ccw" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /> <path d="M3 3v5h5" /> </svg></button></footer></section>`,
        )
        let state = 'Thinking',
          muted = false
        function paint() {
          const playing = state === 'Speaking'
          $('section').classList.toggle('playing', playing)
          $('section').classList.toggle('paused', state === 'Paused')
          $('.status span').textContent = muted ? 'Muted' : state
          $('.start').innerHTML = playing
            ? '<svg aria-hidden="true" class="lucide lucide-pause" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect x="14" y="3" width="5" height="18" rx="1" /> <rect x="5" y="3" width="5" height="18" rx="1" /> </svg>'
            : '<svg aria-hidden="true" class="lucide lucide-play" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" /> </svg>'
          $('.mic').innerHTML = muted
            ? '<svg aria-hidden="true" class="lucide lucide-mic-off" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 19v3" /> <path d="M15 9.34V5a3 3 0 0 0-5.68-1.33" /> <path d="M16.95 16.95A7 7 0 0 1 5 12v-2" /> <path d="M18.89 13.23A7 7 0 0 0 19 12v-2" /> <path d="m2 2 20 20" /> <path d="M9 9v3a3 3 0 0 0 5.12 2.12" /> </svg>'
            : '<svg aria-hidden="true" class="lucide lucide-mic" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 19v3" /> <path d="M19 10v2a7 7 0 0 1-14 0v-2" /> <rect x="9" y="2" width="6" height="13" rx="3" /> </svg>'
          $('.mic').setAttribute('aria-pressed', muted)
          for (const b of list('.orb,.start')) b.setAttribute('aria-label', playing ? '暂停' : '播放')
          for (const a of $('.core').getAnimations({ subtree: true }))
            a.playbackRate = state === 'Paused' ? 0 : playing ? 2.8 : 1
          emit({ state, muted })
        }
        $('.orb').onclick = $('.start').onclick = () => {
          state = state === 'Speaking' ? 'Paused' : 'Speaking'
          paint()
          if (reduce) return
          const on = state === 'Speaking'
          $('section').classList.remove('wash')
          void $('section').offsetHeight
          $('section').classList.add('wash')
          $('.core').animate(
            [
              { transform: 'scale(1)' },
              { transform: 'scale(.76)', offset: 0.17 },
              { transform: 'scale(1.13)', offset: 0.44 },
              { transform: 'scale(.97)', offset: 0.75 },
              { transform: 'none' },
            ],
            { duration: 690, easing: 'ease-out' },
          )
          for (let i = 0; i < 1; i++) {
            const p = document.createElement('b'),
              angle = (Math.PI * 2 * i) / 18,
              d = 94 + 32 * Math.random()
            p.className = i === 0 ? 'ring' : 'burst'
            $('.pool').append(p)
            if (i < 18) p.style.background = ['#5476ff', '#84e8ff', '#bd8eff', '#ffc86a'][i % 4]
            const move = (r, s) =>
              'translate(-50%,-50%) translate(' +
              Math.cos(angle) * r +
              'px,' +
              Math.sin(angle) * r +
              'px) rotate(' +
              (angle * 57 + 90) +
              'deg) scale(' +
              s +
              ')'
            p.animate(
              i === 0
                ? [
                    { scale: '.7', opacity: 1 },
                    { scale: '1.95', opacity: 0 },
                  ]
                : [
                    { transform: move(on ? 55 : d, 0.3), opacity: 0 },
                    { transform: move(on ? 88 : d * 0.8, 1), opacity: 1, offset: 0.32 },
                    { transform: move(on ? d : 50, 0.1), opacity: 0 },
                  ],
              { duration: 650, delay: (i % 4) * 23, easing: 'cubic-bezier(.2,.7,.38,1)', fill: 'both' },
            ).onfinish = () => p.remove()
          }
        }
        $('.reset').onclick = () => {
          muted = false
          state = 'Thinking'
          paint()
        }
        $('.mic').onclick = () => {
          muted = !muted
          paint()
        }
        $('.orb').onpointermove = (e) => {
          if (!reduce) {
            const b = e.currentTarget.getBoundingClientRect()
            $('.glaze').style.transform = 'rotate(' + ((e.clientX - b.left) / b.width - 0.5) * 32 + 'deg)'
          }
        }
        $('.orb').onpointerleave = () => ($('.glaze').style.transform = '')
      }
    },
  )
})()

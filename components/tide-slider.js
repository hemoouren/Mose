// Mose · tide-slider
;(() => {
  const tag = 'motion-tide-slider'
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
        const home = this.hasAttribute('site')
        mount(
          `
:host{width:100%;height:100%;min-height:230px;aspect-ratio:1.6;container-type:size}
:host([site]){height:auto;aspect-ratio:1.9}
main{position:relative;overflow:hidden;isolation:isolate;background:#5269ef;color:white;height:100%;min-height:230px;--unit:min(1cqw,1.65cqh)}
.paper,footer{position:absolute;inset:0}
footer{display:grid;grid-template-rows:minmax(0,1fr) auto;gap:min(2cqh,1.6cqw);padding:3cqh 5cqw 5.5cqh}
.word{display:flex;justify-content:center;align-items:center;user-select:none;font:400 min(30cqw,41cqh)/1 Pacifico,"Snell Roundhand","Brush Script MT",cursive;letter-spacing:-.075em;text-shadow:0 .6cqw .6cqw #273aaa2e;transform:rotate(-6deg) translate(-2cqw,-1.4cqh) scale(var(--fit,1))}
.word span{display:inline-block;transition:transform .6s cubic-bezier(.15,1.7,.42,1);transform:translateY(13%) scale(.72)}
.revealed .word span{transform:none;transition-delay:calc(var(--i)*75ms)}
.word span:hover{scale:1.08;rotate:-3deg}
.candy{position:absolute;inset:0 2% 0;grid-row:1 / 2;pointer-events:none}
.candy button{position:absolute;left:var(--x);top:var(--y);width:calc(var(--unit)*var(--w));aspect-ratio:1;rotate:var(--r);background-image:url("media/collection.png");background-size:400% 400%;background-position:var(--p);filter:drop-shadow(0 .9cqw .75cqw #14237b55);transition:scale .35s cubic-bezier(.2,1.5,.4,1);touch-action:none;cursor:grab;pointer-events:auto}
.candy button:hover{scale:1.16}.candy button:active{cursor:grabbing}
nav{display:flex;justify-content:space-around;align-items:start;text-align:center}
nav div{display:grid;justify-items:center;gap:min(1.3cqh,1.5cqw)}
nav b{border:1px solid #ffffff80;border-radius:30px;line-height:1.2;padding:.45em 1.1em;font-weight:550;font-size:clamp(10px,min(2cqw,2.5cqh),15px);margin-bottom:0}
a,nav button{color:white;font-size:clamp(11px,min(2.2cqw,2.7cqh),17px);text-decoration:none;display:inline-block;line-height:1.4}
a:hover,nav button:hover{text-decoration:underline;text-underline-offset:.25em}
.paper{z-index:3;background:#fff;border-radius:0 0 min(2.6cqw,22px) min(2.6cqw,22px);box-shadow:0 3px 18px #192e9b36;display:flex;align-items:end;justify-content:center;padding:0 0 8px;color:#666;font-size:13px;cursor:grab;touch-action:pan-y}
.paper button{margin-bottom:2px;width:clamp(38px,8cqw,64px);height:5px;border-radius:30px;background:#e1e1e3}
:host([site]) .paper{background:var(--bg,white);pointer-events:none}
:host([site]) .paper button{display:none}
@container (max-aspect-ratio: 1/1){.word{font-size:32cqw}.candy{inset:14% 0 4%}.candy button{width:calc(var(--w)*1.18cqw)}nav{padding-bottom:1.3cqh}nav div{gap:2.4cqw}nav b{font-size:clamp(10px,3cqw,15px)}nav a,nav button{font-size:clamp(11px,3.4cqw,16px)}}
`,
          `<main><footer><div class="word"></div><div class="candy"></div><nav><div><b>Explore</b><a href="#explore">组件库</a><a href="#saved">收藏夹</a></div><div><b>Community</b><a href="https://github.com/hemoouren/Mose" rel="noopener" target="_blank">GitHub ↗</a><a href="#request">请求组件</a></div><div><b>About</b><a href="/privacy" target="_blank" rel="noopener">隐私政策</a><button class="back">回到顶部 ↑</button></div></nav></footer><div class="paper"><button aria-label="展开页脚"></button></div></main>`,
        )
        const word = attr('word', 'Mose').slice(0, 6)
        $('.word').style.setProperty('--fit', Math.min(1, 4 / word.length))
        ;[...word].forEach((k, i) => {
          const s = document.createElement('span')
          s.style.setProperty('--i', i)
          s.textContent = k
          $('.word').append(s)
        })
        if (
          !document.fonts.check('16px Pacifico') ||
          ![...document.fonts].some((face) => face.family === 'Pacifico')
        ) {
          const face = new FontFace('Pacifico', 'url("media/pacific.woff2")')
          document.fonts.add(face)
          face.load().catch(() => {})
        }
        const conf = [
          [2, 18, 14, -22],
          [78, 10, 11, 30],
          [67, 63, 11, 22],
          [6, 63, 12, -19],
          [55, 0, 9, 15],
          [22, 1, 8, 15],
          [82, 46, 14, -16],
          [31, 76, 8, 7],
        ]
        $('.candy').innerHTML = conf
          .map(
            ([x, y, w, r], i) =>
              `<button aria-label="弹动软糖 ${i + 1}" style="--x:${x}%;--y:${y}%;--w:${w};--r:${r}deg;--p:${((i % 4) * 100) / 3}% ${(Math.floor(i / 4) * 100) / 3}%"></button>`,
          )
          .join('')
        list('.candy button').forEach((b, i) => {
          let start, offset
          b.onpointerdown = (e) => {
            start = e
            b.setPointerCapture(e.pointerId)
            offset = [0, 0]
            b.getAnimations()
              .filter((a) => !a.transitionProperty)
              .forEach((a) => a.cancel())
            b.style.zIndex = 4
          }
          b.onpointermove = (e) => {
            if (!start) return
            offset = [e.clientX - start.clientX, e.clientY - start.clientY]
            b.style.translate = offset.map((k) => k + 'px').join(' ')
          }
          const spring = () => {
            const [x, y] = offset && Math.hypot(...offset) > 6 ? offset : [0, -30]
            b.style.translate = ''
            b.style.zIndex = ''
            start = offset = null
            if (!reduce)
              b.animate(
                [1, -0.22, 0.08, -0.025, 0].map((f, k) => ({
                  translate: x * f + 'px ' + y * f + 'px',
                  transform: 'rotate(' + f * 28 + 'deg) scale(' + (1 + f * 0.1) + ',' + (1 - f * 0.12) + ')',
                  offset: [0, 0.45, 0.69, 0.86, 1][k],
                })),
                { duration: 680, easing: 'ease-out' },
              )
            emit(i)
          }
          b.onlostpointercapture = spring
          b.onclick = (e) => {
            if (!e.detail) spring()
          }
        })
        const main = $('main'),
          paper = $('.paper')
        let progress = home ? 0 : 1
        function reveal(p) {
          progress = clamp(p)
          main.classList.toggle('revealed', progress > 0.46)
          paper.style.transform = 'translateY(' + -100 * progress + '%)'
          paper.style.visibility = progress === 1 && !paper.style.transition ? 'hidden' : 'visible'
        }
        paper.ontransitionend = () => {
          if (progress === 1) paper.style.visibility = 'hidden'
        }
        reveal(progress)
        if (home) {
          let raf = 0
          const update = () => {
            raf = 0
            const b = main.getBoundingClientRect()
            if (b.height)
              reveal(reduce ? 1 : clamp(((innerHeight - b.top) / Math.min(innerHeight, b.height)) * 1.18))
          }
          const schedule = () => {
            if (!raf) raf = requestAnimationFrame(update)
          }
          addEventListener('scroll', schedule, { passive: true })
          addEventListener('resize', schedule)
          const io = new ResizeObserver(schedule)
          io.observe(main)
          schedule()
          cleanup.push(() => {
            io.disconnect()
            removeEventListener('scroll', schedule)
            removeEventListener('resize', schedule)
            cancelAnimationFrame(raf)
          })
        } else {
          let drag
          const glide = (p) => {
            paper.style.visibility = 'visible'
            paper.style.transition = reduce ? 'none' : 'transform .64s cubic-bezier(.25,.85,.2,1)'
            reveal(p)
          }
          main.onpointerdown = (e) => {
            if (
              progress !== 1 ||
              e.target.closest('button,a') ||
              e.clientY - main.getBoundingClientRect().top > 58
            )
              return
            paper.style.visibility = 'visible'
            paper.style.transition = ''
            drag = [e.clientY, progress]
            paper.setPointerCapture(e.pointerId)
          }
          paper.onpointerdown = (e) => {
            drag = [e.clientY, progress]
            paper.style.transition = ''
            paper.setPointerCapture(e.pointerId)
          }
          paper.style.touchAction = 'none'
          paper.onpointermove = (e) => {
            if (drag)
              reveal(clamp(drag[1] + (drag[0] - e.clientY) / main.getBoundingClientRect().height, 0.08, 1))
          }
          paper.onlostpointercapture = (e) => {
            if (drag) glide(Math.abs(e.clientY - drag[0]) < 4 || progress > 0.45 ? 1 : 0.12)
            drag = null
          }
          $('.paper button').onclick = (e) => {
            if (!e.detail) glide(1)
          }
          main.onwheel = (e) => {
            if ((e.deltaY > 0 && progress < 0.92) || (e.deltaY < 0 && progress > 0.13)) {
              e.preventDefault()
              glide(e.deltaY > 0 ? 1 : 0.12)
            }
          }
        }
        $('.back').onclick = () => {
          if (home) return window.scrollTo({ top: 0, behavior: reduce ? 'instant' : 'smooth' })
          paper.style.visibility = 'visible'
          paper.style.transition = reduce ? 'none' : 'transform .65s ease'
          reveal(0.12)
        }
      }
    },
  )
})()

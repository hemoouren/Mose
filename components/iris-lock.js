// Mose · iris-lock
;(() => {
  const tag = 'motion-iris-lock'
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
:host{width:368px}
section{background:#fff;padding:32px 8% 26px;border-radius:28px;box-shadow:0 18px 40px -20px #46545f42,0 2px 6px #00000008,inset 0 0 0 1px #2622210d}
.yard{height:90px;display:flex;align-items:flex-end;justify-content:center;padding-bottom:1px}
canvas{image-rendering:pixelated;width:100%;height:auto;display:block}
.foot{display:flex;justify-content:space-between;align-items:center}

.field{border:1px solid #dadbdd;display:flex;align-items:center;gap:7px;border-radius:14px;height:50px;padding:0 8px 0 14px;box-shadow:0 2px 3px #21242708;transition:.25s}
.field:focus-within{border-color:#222;box-shadow:0 0 0 4px #0001}input{flex:1;border:0;outline:none;letter-spacing:.07em;background:none;font-size:16px}
input::placeholder{color:#bababe;font-size:14px;letter-spacing:0}
button{width:32px;height:32px;color:#707075}.field svg{width:18px}button:hover{color:#18191e}
.foot{margin-top:14px;color:#828288;font-size:12px}
.track{display:flex;width:34%;gap:3px}.track b{flex:1;height:5px;border-radius:6px;background:#eeeeef;transition:background .4s}.track .lit{background:#fb9c4f}.ok .lit{background:#36b982}.ok small{color:#1e9563}small{font-size:12px}

section{background:linear-gradient(147deg,#fefefc,#d6d6d8);border-radius:26px;padding:13px 13px 20px;box-shadow:inset 0 1px 0 white,inset 0 -3px 3px #6664,0 12px 28px -14px #15152566}



.yard{border-radius:13px;background:#18181a;box-shadow:inset 1px 3px 8px #000b,0 1px 1px white;position:relative;padding:0 15px 21px;height:162px;overflow:hidden}
.yard:before{content:attr(data-label);position:absolute;top:16px;left:16px;color:#efefed;font:600 clamp(16px,6cqw,22px)/1 monospace;letter-spacing:.03em}
.yard:after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(0deg,transparent 0 2px,#10101455 2px 3px),repeating-linear-gradient(90deg,transparent 0 2px,#10101466 2px 3px)}
canvas{border-bottom:2px dotted #9999}
.field{height:41px;background:#f9f9f9;margin:15px 2px 0;border-radius:10px;box-shadow:0 3px 5px #0002}
.foot{color:#4e4e53;margin:14px 5px 0}
`,
          `<section><div class="yard"><canvas width="100" height="25" aria-hidden="true"></canvas></div><div class="field"><input type="password" id="pass" autocomplete="off" spellcheck="false" placeholder="Enter a password"><button aria-label="显示密码"><svg aria-hidden="true" class="lucide lucide-eye" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" /> <circle cx="12" cy="12" r="3" /> </svg></button></div><div class="foot"><small id="lengthHint" aria-live="polite"></small><div class="track"><b></b><b></b><b></b><b></b><b></b></div></div></section>`,
        )
        const input = $('input'),
          ctx = $('canvas').getContext('2d'),
          target = clamp(Math.floor(Number(attr('target', 12))) || 12, 1, 64)
        input.setAttribute('aria-label', attr('label', 'Password'))
        input.setAttribute('aria-describedby', 'lengthHint')
        const fur = {
          k: '#313135',
          b: '#bcbcbf',
          c: '#eeece8',
          g: '#ffffff',
          w: '#2b2b2d',
          r: '#ff6338',
          p: '#ff99ad',
        }
        const head = [
          '...kkkkkkkk',
          '..kcccccccck',
          '.kcccccccccck',
          'kbbbbkccggcck',
          'kbbbbkcccccck',
          'kbbbbkcckwkck',
          'kbbbbkcckkkckkkkk',
          'kbbbbkcckkkcgggkkk',
          'kbbbbkccccgggggkkk',
          '.kbbkccccgggggggk',
          '..kkcccccckkkkkk',
          '..krrrrrrrk',
          '..krrrrrrrk',
        ]
        function pixels(a, x, y) {
          a.forEach((row, i) => {
            for (let j = 0; j < row.length; j++)
              if (fur[row[j]]) {
                ctx.fillStyle = fur[row[j]]
                ctx.fillRect(x + j, y + i, 1, 1)
              }
          })
        }
        let goal = 0,
          t = 0,
          raf = 0,
          last = 0,
          wagUntil = 0
        function draw(now) {
          const step = clamp(now - last, 0, 60)
          last = now
          t = reduce ? goal : t + (goal - t) * (1 - Math.exp(-step / 92))
          const width = 12 + Math.round(t * 54),
            x = 6 + Math.round(t * 5),
            y = t > 0.96 ? 11 : t > 0.05 ? 12 : 14
          const j = x + width
          ctx.clearRect(0, 0, 100, 25)
          function fill(c, a, b, w, h) {
            ctx.fillStyle = fur[c]
            ctx.fillRect(a, b, w, h)
          }
          pixels(
            t > 0.92
              ? ['.kk', 'kck', 'kck', '.kck', '..kkk']
              : t > 0.1
                ? ['kk', 'kck', '.kkk', '..kck', '...kk']
                : ['.....', '.....', '.....', 'kkkkk', 'kccck', '..kkk'],
            x - 4,
            y - 2 + (t > 0.93 && now < wagUntil ? Math.round(Math.sin(now / 65)) : 0),
          )
          for (const p of [x + 1, j - 4]) {
            fill('k', p, 19, 4, 6)
            fill('c', p + 1, 20, 2, 4)
            fill('k', p + 2, 22, 4, 3)
            fill('g', p + 3, 23, 2, 1)
          }
          fill('k', x, y, width + 3, 22 - y)
          fill('c', x + 1, y + 1, width + 1, 20 - y)
          fill('b', x + 1, 19, width, 2)
          fill('g', x + 3, y + 1, width - 7, 1)
          pixels(head, j - 5, y - 10)
          if (t > 0.93) pixels(['kppk', 'kppk', '.kk.'], j + 6, y + 1)
          if (t < 0.04) {
            fill('c', j + 3, y - 5, 3, 4)
            fill('k', j + 3, y - 3, 3, 1)
          }
          if (Math.abs(goal - t) > 0.001 || (!reduce && goal === 1 && now < wagUntil))
            raf = requestAnimationFrame(draw)
        }
        function update() {
          const n = [...input.value].length
          goal = clamp(n / target)
          if (goal === 1) wagUntil = performance.now() + 1200
          $('.yard').dataset.label =
            n === 0 ? 'SNOOZE' : goal < 0.45 ? 'AWAKE' : goal < 1 ? 'STRETCH' : 'BIG STRETCH!'
          $('.foot').classList.toggle('ok', n >= target)
          $('small').textContent = n >= target ? 'Length reached' : 'At least ' + target + ' characters'
          list('b').forEach((b, i) => b.classList.toggle('lit', i < Math.ceil(goal * 5)))
          cancelAnimationFrame(raf)
          last = performance.now()
          draw(last)
        }
        input.oninput = () => {
          update()
          emit({ length: [...input.value].length, complete: goal === 1 })
        }
        $('button').onclick = () => {
          const show = input.type === 'password'
          input.type = show ? 'text' : 'password'
          $('button').innerHTML = show
            ? '<svg aria-hidden="true" class="lucide lucide-eye-off" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49" /> <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" /> <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" /> <path d="m2 2 20 20" /> </svg>'
            : '<svg aria-hidden="true" class="lucide lucide-eye" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" /> <circle cx="12" cy="12" r="3" /> </svg>'
          $('button').setAttribute('aria-label', show ? '隐藏密码' : '显示密码')
          input.focus()
        }
        update()
        cleanup.push(() => cancelAnimationFrame(raf))
      }
    },
  )
})()

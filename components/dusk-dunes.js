// Mose · dusk-dunes
;(() => {
  const tag = 'motion-dusk-dunes'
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
:host{width:456px}
.surface{height:306px;border-radius:30px;position:relative;background:radial-gradient(ellipse 85% 76% at 90% 98%,#fdc896,transparent),radial-gradient(ellipse 80% 84% at 0 80%,#e69eff,transparent),linear-gradient(125deg,#4867d5,#b6e6ff);overflow:hidden;display:flex;justify-content:center;align-items:end;padding:32px 0}
nav{background:linear-gradient(150deg,#fffffff0,#ffffffb9);box-shadow:inset 0 1px 1px white,0 12px 36px -10px #29153145,0 1px 4px #20114312;backdrop-filter:blur(25px);border-radius:32px;position:relative;width:min(266px,95%);height:62px;transition:height .48s cubic-bezier(.2,.8,.15,1.1),width .45s,border-radius .45s}
.row{display:flex;padding:6px;position:absolute;inset:0;visibility:visible;transition:opacity .2s,scale .35s,visibility .25s}
.row button{flex:1;position:relative;border-radius:50%}
.row svg{width:23px;height:23px;transition:transform .33s cubic-bezier(.2,.8,.3,1.4)}
.row button:hover,.row button[aria-pressed=true]{background:#fff9}
.row button:after{content:attr(aria-label);position:absolute;bottom:calc(100% + 17px);padding:7px 10px;font-size:12px;border-radius:11px;color:white;background:#191821ed;opacity:0;transform:translateY(6px) scale(.9);transition:.23s;white-space:nowrap}
.row button:is(:hover,:focus-visible):after{opacity:1;transform:none}
.menu{position:absolute;inset:0;opacity:0;visibility:hidden;transition:opacity .19s,visibility .19s;padding:12px}
.menu button{display:flex;gap:12px;width:100%;height:43px;padding:0 11px;text-align:left;border-radius:12px}
.menu button:hover{background:white}
.menu button svg{width:18px}
.menu button svg+span{flex:1}
nav.open{height:196px;width:min(242px,90%);border-radius:24px}
.open .row{opacity:0;scale:.88;visibility:hidden;pointer-events:none}
.open .menu{opacity:1;visibility:visible;transition-delay:.15s}
.preview{color:white;position:absolute;top:39%;font-size:23px;letter-spacing:-.04em;font-weight:600;text-shadow:0 3px 20px #3a517378}

.surface{background:transparent}
nav{background:#111;color:#fff;box-shadow:0 7px 19px #1112,0 1px 2px #1111}
.row button:hover,.row button[aria-pressed=true],.menu button:hover{background:#ffffff13}
.row svg{width:20px;height:20px}
.preview{color:#414247;text-shadow:none}
`,
          `<div class="surface"><div class="preview" aria-live="polite"></div><nav><div class="row"></div><div class="menu" inert></div></nav></div>`,
        )
        const actions = {
          Home: '<svg aria-hidden="true" class="lucide lucide-house" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /> <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /> </svg>',
          Search:
            '<svg aria-hidden="true" class="lucide lucide-search" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m21 21-4.34-4.34" /> <circle cx="11" cy="11" r="8" /> </svg>',
          Favorites:
            '<svg aria-hidden="true" class="lucide lucide-heart" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" /> </svg>',
          Inbox:
            '<svg aria-hidden="true" class="lucide lucide-inbox" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" /> <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11" /> </svg>',
          More: '<svg aria-hidden="true" class="lucide lucide-chevrons-up-down" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m7 15 5 5 5-5" /> <path d="m7 9 5-5 5 5" /> </svg>',
          Notebooks:
            '<svg aria-hidden="true" class="lucide lucide-notebook" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M2 6h4" /> <path d="M2 10h4" /> <path d="M2 14h4" /> <path d="M2 18h4" /> <rect width="16" height="20" x="4" y="2" rx="2" /> <path d="M16 2v20" /> </svg>',
          Settings:
            '<svg aria-hidden="true" class="lucide lucide-settings" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" /> <circle cx="12" cy="12" r="3" /> </svg>',
          Archive:
            '<svg aria-hidden="true" class="lucide lucide-archive" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="20" height="5" x="2" y="3" rx="1" /> <path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" /> <path d="M10 12h4" /> </svg>',
          Close:
            '<svg aria-hidden="true" class="lucide lucide-x" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M18 6 6 18" /> <path d="m6 6 12 12" /> </svg>',
          Back: '<svg aria-hidden="true" class="lucide lucide-arrow-left" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m12 19-7-7 7-7" /> <path d="M19 12H5" /> </svg>',
        }
        const pages = {
          More: ['Notebooks', 'Archive', 'Settings', 'Close'],
          Notebooks: ['Back', 'Journal', 'Studio', 'Travel'],
          Settings: ['Back', 'Profile', 'Appearance', 'Shortcuts'],
        }
        $('.row').innerHTML = Object.entries(actions)
          .slice(0, 5)
          .map(([k, svg]) => '<button aria-label="' + k + '">' + svg + '</button>')
          .join('')
        const buttons = list('.row button')
        let current = ''
        function show(page) {
          const opening = !!page
          $('.preview').textContent = ''
          $('.row').inert = opening
          $('.menu').inert = !opening
          $('nav').classList.toggle('open', opening)
          current = page
          if (opening) {
            $('.menu').innerHTML = pages[page]
              .map(
                (k) =>
                  '<button data-name="' +
                  k +
                  '">' +
                  (actions[k] ||
                    '<svg aria-hidden="true" class="lucide lucide-circle-small" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="12" r="6" /> </svg>') +
                  '<span>' +
                  k +
                  '</span>' +
                  (pages[k]
                    ? '<svg aria-hidden="true" class="lucide lucide-chevron-right" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m9 18 6-6-6-6" /> </svg>'
                    : '') +
                  '</button>',
              )
              .join('')
            if (!reduce)
              list('.menu button').forEach((b, i) =>
                b.animate([{ transform: 'translateX(16px)', opacity: 0 }, {}], {
                  duration: 320,
                  delay: i * 28,
                  fill: 'backwards',
                  easing: 'ease-out',
                }),
              )
            $('.menu button').focus({ preventScroll: true })
          } else buttons.at(-1).focus({ preventScroll: true })
        }
        $('nav').onclick = (e) => {
          const b = e.target.closest('button')
          if (!b) return
          const k = b.dataset.name || b.ariaLabel
          if (pages[k] || k === 'Close' || k === 'Back')
            return show(k === 'Back' ? 'More' : pages[k] ? k : '')
          if (current) show('')
          buttons.forEach((x) => x.setAttribute('aria-pressed', x === b))
          $('.preview').textContent = k
          emit(k)
        }
        $('.surface').onclick = (e) => {
          if (current && !e.composedPath().includes($('nav'))) show('')
        }
        $('nav').onkeydown = (e) => {
          if (current && e.key === 'Escape') {
            e.preventDefault()
            show(current === 'More' ? '' : 'More')
          }
        }
        $('.surface').onpointermove = (e) => {
          if (current || reduce) return
          for (const b of buttons) {
            const r = b.getBoundingClientRect(),
              x = e.clientX - r.left - r.width / 2,
              y = e.clientY - r.top - r.height / 2,
              f = Math.exp(-Math.hypot(x, y) / 61)
            b.firstChild.style.transform =
              'translate(' +
              x * f * 0.38 +
              'px,' +
              y * f * 0.38 +
              'px) rotate(' +
              x * f * 0.6 +
              'deg) scale(' +
              (1 + f * 0.18) +
              ')'
          }
        }
        $('.surface').onpointerleave = () => buttons.forEach((b) => (b.firstChild.style.transform = ''))
      }
    },
  )
})()

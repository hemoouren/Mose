// Mose · mail-lanes · Lucide (ISC)
;(() => {
  const tag = 'motion-mail-lanes'
  if (customElements.get(tag)) return
  customElements.define(
    tag,
    class extends HTMLElement {
      static observedAttributes = ['folder']
      attributeChangedCallback() {
        if (this.isConnected) this.connectedCallback()
      }
      connectedCallback() {
        const root = this.shadowRoot || this.attachShadow({ mode: 'open' })
        const mail = [
          {
            name: 'Mira',
            subject: 'Print samples',
            img: 'media/pink.webp',
            time: '1m',
            body: 'The paper proofs arrived this morning. I saved two copies of the blue cover for you.',
          },
          {
            name: 'Luca',
            subject: 'Launch photos',
            img: 'media/den.webp',
            time: '12m',
            body: 'The final photos are in. I think we should open with the wide shot.',
          },
          {
            name: 'Tess',
            subject: 'Notes on type',
            img: 'media/cap.webp',
            time: '2h',
            body: 'The new type scale looks great. Can we try a little more room under the heading?',
            read: true,
          },
        ]
        root.innerHTML = `<style>
 :host{display:block;width:min(100%,570px);container-type:inline-size;color:#232427;font:450 14px/1.36 "Inter Tight",system-ui,sans-serif}
 *{box-sizing:border-box}button,input{font:inherit;border:0;background:none;color:inherit;padding:0}
 [hidden]{display:none!important}
 button{display:flex;gap:1.2cqw;align-items:center;justify-content:center;cursor:pointer;border-radius:1.3cqw}
 button:focus-visible,input:focus-visible{outline:2px solid #3884ff;outline-offset:-2px}
 button:hover{background:#17191e0b}
 svg{width:3.15cqw;height:3.15cqw;stroke-width:1.7;pointer-events:none;flex:none}
 main{position:relative;overflow:hidden;background:#f8f8f8;border:1px solid #ddd;border-radius:3.5cqw;height:70cqw;--ease:cubic-bezier(.23,.89,.25,1);font-size:clamp(10px,2.48cqw,14px);isolation:isolate;box-shadow:0 2cqw 6cqw -4cqw #14182132}
 nav{display:flex;align-items:center;gap:1.3cqw;height:8.4cqw;background:#ededee;padding:1.2cqw 2cqw;position:relative;z-index:2}
 nav button{gap:1.2cqw;padding:1cqw 2cqw;min-width:21cqw;background:#00000006;color:#67676a;font-size:2.36cqw;--key-radius:1.5cqw}
 nav button[aria-pressed=true]{background:white;color:#15161a;box-shadow:0 1px 3px #0001}
 nav button svg,.all svg{color:#2169fd}
 nav .stars svg{color:#ecac2e}
 nav .show{margin-left:auto;min-width:6cqw;height:6cqw;padding:0;position:relative}
 .show:after{content:"";position:absolute;right:.2cqw;top:.25cqw;border-radius:50%;width:1.1cqw;height:1.1cqw;background:#196bff;border:.3cqw solid white}
 .letter{padding:6cqw 5cqw;width:48%;transition:opacity .5s;overflow:hidden}
 .letter img{width:6.8cqw;height:6.8cqw}
 .letter strong{font-size:3.65cqw;line-height:1.17;display:block;margin-top:4cqw;font-weight:570;letter-spacing:-.025em}
 .letter p{margin:2cqw 0;color:#6a6b70;font-size:2.65cqw;line-height:1.52;max-width:48cqw}
 .letter header{display:flex;align-items:center;gap:1.8cqw}
 .letter time,.sub,small{color:#73757b;font-size:2.26cqw}
 .docked .letter{width:48%}
 .closed .letter{width:90%}
 aside{position:absolute;top:12cqw;right:3.8cqw;width:49.5%;height:54cqw;padding:1.8cqw 2.1cqw;background:white;border-radius:2.8cqw;box-shadow:0 1.5cqw 5cqw #14141916,0 .35cqw 1cqw #13141a08,0 0 0 .15cqw #18191e0d;will-change:transform;transition:transform .5s var(--ease),border-radius .45s,height .45s,box-shadow .4s,opacity .25s;transform-origin:100% 0}
 .docked aside{height:62cqw;transform:translate(3.8cqw,-3.7cqw);border-radius:0;box-shadow:-1px 0 #ddd;background:#fff}
 .closed aside{transform:translate(1cqw,-2cqw) scale(.8);opacity:0;pointer-events:none}
 aside header,.summary{display:flex;align-items:center;gap:1.1cqw;height:6.2cqw}
 aside header strong{margin-right:auto;font-size:2.65cqw;font-weight:560;text-overflow:ellipsis;white-space:nowrap;overflow:hidden;max-width:24cqw}
 aside header>svg{color:#256bff}
 aside header button{width:5.5cqw;height:5.5cqw}
 .handle{cursor:grab;touch-action:none}
 .handle:active{cursor:grabbing}
 .summary{border-bottom:1px solid #f0f0f0;height:7.8cqw;color:#616369;justify-content:space-between}
 output{display:flex;align-items:center;gap:1cqw;font-size:2.27cqw}
 output::before,i{content:"";width:1.28cqw;height:1.28cqw;border-radius:50%;background:#146aff}
 .summary input{width:100%;font-size:2.6cqw;min-width:0;padding:.5cqw;border-radius:1cqw}
 article{overflow:hidden;position:relative;border-radius:1.7cqw;margin-block:1cqw}
 .main{position:relative;z-index:1;display:flex;text-align:left;width:100%;background:#fff;gap:1.55cqw;justify-content:flex-start;height:10.4cqw;padding:0 .65cqw;touch-action:pan-y;transition:transform .4s var(--ease);user-select:none}
 .main[aria-current=true],.main:hover{background:#f4f6fa}
 .main[aria-expanded=true]{transform:translateX(-17cqw)}.main[aria-expanded=true] img,.main[aria-expanded=true] time{opacity:0}.main span{transition:transform .36s var(--ease)}.main[aria-expanded=true] span{transform:translateX(11cqw)}
 img{border-radius:50%;width:5.35cqw;height:5.35cqw;object-fit:cover;pointer-events:none}
 .main span{min-width:0;font-weight:510;font-size:2.55cqw}
 small{display:block;text-overflow:ellipsis;white-space:nowrap;overflow:hidden;font-weight:430}
 time{margin-left:auto;color:#7b7c81;font-size:2.16cqw}
 em{color:#e7a51a;font-style:normal}
 article section{position:absolute;right:0;top:0;height:100%;display:flex;gap:.6cqw;align-items:center}
 section button{background:#edf3ff;color:#1c65e9;width:7.6cqw;height:8cqw}
 section button+button{background:#fff4dd;color:#c2810d}
 section button[aria-pressed=true] svg{fill:currentColor}
 .empty{text-align:center;color:#828288;padding-top:8cqw}
 @container(max-width:380px){
   nav button,.row,aside header strong{font-size:3.15cqw}
   .main span{font-size:3.08cqw}small,.letter p,.letter time{font-size:2.9cqw}
   .main time{display:none}.main i{margin-left:auto}
   .summary output{font-size:2.8cqw}.summary{font-size:2.84cqw}
   .main[aria-expanded=true] span{transform:translateX(10.35cqw)}
 }
 @media(prefers-reduced-motion:reduce){*{transition:none!important}}
 </style>
 <main><nav><button class="all" aria-pressed="true"><svg aria-hidden="true" class="lucide lucide-inbox" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" /> <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11" /> </svg><span></span></button><button class="stars" aria-pressed="false"><svg aria-hidden="true" class="lucide lucide-star" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" /> </svg> Starred</button><button class="show" aria-label="Toggle mailbox" aria-expanded="true"><svg aria-hidden="true" class="lucide lucide-panels-top-left" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="18" height="18" x="3" y="3" rx="2" /> <path d="M3 9h18" /> <path d="M9 21V9" /> </svg></button></nav>
 <div class="letter"><header><img alt=""><div></div></header><strong></strong><p></p></div>
 <aside><header><button class="handle" aria-label="Drag or click to dock"><svg aria-hidden="true" class="lucide lucide-grip-vertical" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="9" cy="12" r="1" /> <circle cx="9" cy="5" r="1" /> <circle cx="9" cy="19" r="1" /> <circle cx="15" cy="12" r="1" /> <circle cx="15" cy="5" r="1" /> <circle cx="15" cy="19" r="1" /> </svg></button><strong></strong><button class="find" aria-label="Search"><svg aria-hidden="true" class="lucide lucide-search" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m21 21-4.34-4.34" /> <circle cx="11" cy="11" r="8" /> </svg></button><button class="dock" aria-label="Dock mailbox" aria-pressed="false"><svg aria-hidden="true" class="lucide lucide-panel-right" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="18" height="18" x="3" y="3" rx="2" /> <path d="M15 3v18" /> </svg></button></header>
 <div class="summary"><span>Needs you</span><output></output><input hidden aria-label="Search mail" placeholder="Search mail"></div>
 ${mail.map((m) => '<article><button class="main"><img alt="" src="' + m.img + '"><span>' + m.name + ' <em hidden>★</em><small>' + m.subject + '</small></span><time>' + m.time + '</time><i></i></button><section><button aria-label="Mark read"><svg aria-hidden="true" class="lucide lucide-mail-open" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0z" /> <path d="m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10" /> </svg></button><button aria-label="Star"><svg aria-hidden="true" class="lucide lucide-star" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" /> </svg></button></section></article>').join('')}
 <div class="empty" hidden>No messages</div></aside></main>`
        const $ = (s) => root.querySelector(s),
          all = (s) => Array.from(root.querySelectorAll(s))
        const main = $('main'),
          panel = $('aside'),
          rows = all('article'),
          field = $('input')
        const folder = this.getAttribute('folder')?.trim() || 'Inbox'
        let starred = false,
          selected = 0,
          docked = false,
          drag,
          ignore = false
        $('.all span').textContent = folder
        function open(i) {
          rows.forEach((r, j) => {
            r.firstChild.setAttribute('aria-expanded', i === j)
            r.lastChild.inert = i !== j
          })
        }
        function refresh() {
          $('aside strong').textContent = starred ? 'Starred' : folder
          $('.all').setAttribute('aria-pressed', !starred)
          $('.stars').setAttribute('aria-pressed', starred)
          let count = 0
          rows.forEach((r, i) => {
            const m = mail[i],
              btn = r.firstChild
            r.hidden =
              (starred && !m.starred) ||
              !(m.name + ' ' + m.subject).toLowerCase().includes(field.value.trim().toLowerCase())
            if (!r.hidden) count++
            btn.setAttribute('aria-current', i === selected)
            r.querySelector('em').hidden = !m.starred
            r.querySelector('i').hidden = m.read
            r.lastChild.firstChild.setAttribute('aria-label', m.read ? 'Mark unread' : 'Mark read')
            r.lastChild.firstChild.innerHTML = m.read
              ? '<svg aria-hidden="true" class="lucide lucide-mail" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" /> <rect x="2" y="4" width="20" height="16" rx="2" /> </svg>'
              : '<svg aria-hidden="true" class="lucide lucide-mail-open" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0z" /> <path d="m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10" /> </svg>'
            r.lastChild.lastChild.setAttribute('aria-pressed', !!m.starred)
          })
          $('.empty').hidden = !!count
          $('output').textContent = mail.filter((m) => !m.read).length + ' unread'
          const current = mail[selected]
          $('.letter img').src = rows[selected].querySelector('img').src
          $('.letter header div').textContent = current.name
          $('.letter strong').textContent = current.subject
          $('.letter p').textContent = current.body
        }
        function show(yes) {
          main.classList.toggle('closed', !yes)
          panel.inert = !yes
          $('.show').setAttribute('aria-expanded', yes)
        }
        function dock(yes) {
          docked = yes
          main.classList.toggle('docked', yes)
          $('.dock').setAttribute('aria-pressed', yes)
          $('.dock').setAttribute('aria-label', yes ? 'Undock mailbox' : 'Dock mailbox')
        }
        $('.show').onclick = () => show(panel.inert)
        $('.dock').onclick = () => dock(!docked)
        const handle = $('.handle')
        handle.onpointerdown = (e) => {
          if (!e.isPrimary) return
          drag = { id: e.pointerId, x: e.clientX, width: main.getBoundingClientRect().width }
          handle.setPointerCapture(e.pointerId)
          ignore = false
        }
        handle.onpointermove = (e) => {
          if (drag?.id !== e.pointerId) return
          const dx = ((e.clientX - drag.x) * 100) / drag.width
          if (Math.abs(dx) < 0.8 && !ignore) return
          ignore = true
          panel.style.transition = 'none'
          panel.style.transform =
            'translate(' + Math.max(-32, Math.min(3.8, (docked ? 3.8 : 0) + dx)) + 'cqw,0)'
        }
        handle.onpointerup =
          handle.onpointercancel =
          handle.onlostpointercapture =
            (e) => {
              if (drag?.id !== e.pointerId) return
              panel.removeAttribute('style')
              if (ignore && e.type === 'pointerup') dock(e.clientX > drag.x)
              drag = null
            }
        handle.onclick = (e) => {
          if (!e.detail || !ignore) dock(!docked)
        }
        $('.find').onclick = () => {
          field.hidden = !field.hidden
          $('.summary span').hidden = $('output').hidden = !field.hidden
          if (!field.hidden) field.focus()
          else {
            field.value = ''
            refresh()
          }
        }
        field.oninput = refresh
        field.onkeydown = (e) => {
          if (e.key === 'Escape') {
            e.stopPropagation()
            $('.find').click()
            $('.find').focus()
          }
        }
        for (const btn of [$('.all'), $('.stars')])
          btn.onclick = () => {
            starred = btn === $('.stars')
            show(true)
            open(-1)
            refresh()
          }
        rows.forEach((r, i) => {
          const [b, read, star] = r.querySelectorAll('button'),
            m = mail[i]
          let start,
            dx = 0
          const expanded = () => b.getAttribute('aria-expanded') === 'true'
          b.onpointerdown = (e) => {
            if (!e.isPrimary) return
            start = e.clientX
            dx = 0
            b.setPointerCapture(e.pointerId)
          }
          b.onpointermove = (e) => {
            if (!b.hasPointerCapture(e.pointerId)) return
            dx = e.clientX - start
            b.style.transition = 'none'
            b.style.transform =
              'translateX(' +
              Math.max(
                -17,
                Math.min(0, (dx / main.getBoundingClientRect().width) * 100 - (expanded() ? 17 : 0)),
              ) +
              'cqw)'
          }
          b.onpointerup = b.onpointercancel = () => {
            b.removeAttribute('style')
            if (Math.abs(dx) > 6) open(dx < -18 ? i : -1)
          }
          b.onclick = (e) => {
            if (!e.detail || Math.abs(dx) < 6) {
              selected = i
              open(expanded() ? -1 : i)
              refresh()
            }
          }
          ;[read, star].forEach(
            (el, j) =>
              (el.onclick = () => {
                if (j) m.starred = !m.starred
                else m.read = !m.read
                open(-1)
                refresh()
                ;(r.hidden ? $('.all') : b).focus({ preventScroll: true })
                this.dispatchEvent(
                  new CustomEvent('mail-update', {
                    detail: { index: i, read: !!m.read, starred: !!m.starred },
                    bubbles: true,
                    composed: true,
                  }),
                )
              }),
          )
        })
        open(-1)
        refresh()
      }
    },
  )
})()

// Mose · toast-stack · Lucide (ISC)
;(() => {
  const tag = 'motion-toast-stack'
  if (customElements.get(tag)) return
  customElements.define(
    tag,
    class extends HTMLElement {
      static observedAttributes = ['count', 'messages']
      attributeChangedCallback() {
        if (this.isConnected) this.connectedCallback()
      }
      disconnectedCallback() {
        this.stop?.()
      }
      connectedCallback() {
        this.stop?.()
        const root = this.shadowRoot || this.attachShadow({ mode: 'open' })
        root.innerHTML = `<style>
  :host{display:block;width:min(100%,395px);container-type:inline-size;font:450 14px/1.28 "Inter Tight",system-ui,sans-serif;color:#18181a}
  *{box-sizing:border-box}
  [hidden]{display:none!important}
  main{height:91cqw;display:grid;place-items:center;position:relative;user-select:none;isolation:isolate}
  button{padding:0;background:none;cursor:pointer;color:inherit;font:inherit;border:0}
  .stack{width:94%;position:relative;height:16.7cqw}
  article{position:absolute;width:100%;height:100%;left:0;top:0;transition:transform .49s cubic-bezier(.21,.86,.18,1),opacity .32s;will-change:transform}
  .item{display:flex;align-items:center;height:100%;gap:3.25cqw;background:#fff;border-radius:4.2cqw;padding:2.85cqw 2.7cqw 2.85cqw 4cqw;box-shadow:0 1.25cqw 4.3cqw #23233109,0 0 0 1px #2a2c4004;touch-action:pan-y;cursor:grab;transition:transform .37s cubic-bezier(.22,.82,.21,1),opacity .26s}
  .item:active{cursor:grabbing}
  .body{min-width:0;flex:1}
  strong,small{display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
  strong{font-size:3.93cqw;font-weight:550;line-height:1.3;letter-spacing:-.005em}
  small{font-size:3.42cqw;color:#6d6e76;font-weight:435;letter-spacing:.01em;margin-top:.25cqw;font-variant-numeric:tabular-nums}
  em{font-style:normal;color:#0d9f3a}em+em{color:#d92a58}
  button.close,.reset{display:grid;place-items:center;width:6.9cqw;height:6.9cqw;border-radius:50%;color:#89898f}
  .close:hover,.reset:hover{color:#222;background:#17181b0e}
  svg{width:3.8cqw;height:3.8cqw;stroke-width:1.8}
  .action{font-size:3.05cqw;font-weight:500;padding:1.16cqw 2.7cqw;background:#edf2ff;color:#2951d2;border-radius:99px}
  .action:hover{background:#e0e8ff}
  .signal{flex:none;width:19.5cqw;display:grid;grid-template-columns:repeat(9,1fr);gap:.5cqw}
  i{background:#e3e3e5;aspect-ratio:1;border-radius:.46cqw}
  i.ok{background:#35e766}
  i.minus{background:#d8275a}
  .bars{display:flex;align-items:end;height:6.8cqw;gap:.9cqw}
  .bars i{flex:1;background:#c7c7ca;aspect-ratio:auto}
  .bars i:last-child{background:#5093ff}
  .line{display:flex;align-items:center;gap:0}
  .line i{position:relative;width:2.1cqw;border-radius:50%;margin-right:2.2cqw}
  .line i:not(:last-child)::after{content:"";position:absolute;left:100%;top:44%;height:14%;background:inherit;width:2.23cqw}
  .line i:last-child{margin:0}
  button.reset{position:absolute;bottom:0;left:calc(50% - 3.45cqw);color:#666}
  .reset svg{width:4.6cqw;height:4.6cqw}
  .toggle{position:absolute;inset:0;z-index:10;width:100%;border-radius:4cqw}
  main:not(.open) article button{visibility:hidden}
  main.open .toggle{display:none}
  @media(prefers-reduced-motion:reduce){*{transition:none!important}}
  </style><main><div class="stack"><button class="toggle" aria-label="Expand notifications"></button></div><button class="reset" aria-label="Replay notifications"><svg aria-hidden="true" class="lucide lucide-rotate-ccw" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /> <path d="M3 3v5h5" /> </svg></button></main>`
        const $ = (q) => root.querySelector(q),
          main = $('main'),
          stack = $('.stack'),
          reset = $('.reset'),
          trigger = $('.toggle')
        const defaults = [
          ['Session finished', 'Auth refactor'],
          ['Build 40% faster', '52s, usually 1m 26s'],
          ['Deploy failed', 'Migrate timed out'],
          ['Tests passed', '52 in 1m 12s'],
        ]
        let custom = []
        try {
          const list = JSON.parse(this.getAttribute('messages'))
          if (Array.isArray(list)) custom = list
        } catch {}
        const count = Math.max(
          1,
          Math.min(4, custom.length || 4, parseInt(this.getAttribute('count')) || 4),
        )
        let expanded = false,
          items = [],
          timers = new Set(),
          leave,
          held = false
        const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches
        function later(fn, ms) {
          const id = setTimeout(() => {
            timers.delete(id)
            fn()
          }, ms)
          timers.add(id)
          return id
        }
        const emit = (type, detail) =>
          this.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }))
        function layout(open) {
          expanded = open
          main.classList.toggle('open', open)
          trigger.hidden = !items.length
          items.forEach(({ el }, i) => {
            el.inert = !open
            el.style.zIndex = 5 - i
            const dy = open ? (i - (items.length - 1) / 2) * 18.7 : 1.8 - i * 2.65
            el.style.transform = 'translateY(' + dy + 'cqw) scale(' + (open ? 1 : 1 - i * 0.056) + ')'
            el.style.opacity = !open && i > 2 ? 0 : 1
          })
        }
        function fill(signal, index) {
          const n = [27, 8, 5, 36][index]
          signal.className = 'signal ' + ['', 'bars', 'line', ''][index]
          for (let k = 0; k < n; k++) {
            const i = document.createElement('i')
            i.className =
              index === 0
                ? k % 9 < 5
                  ? 'ok'
                  : k % 9 === 5
                    ? 'minus'
                    : ''
                : index === 2
                  ? k < 2
                    ? 'ok'
                    : k === 2
                      ? 'minus'
                      : ''
                  : index === 3
                    ? 'ok'
                    : ''
            if (index === 1) i.style.height = [82, 94, 80, 88, 97, 86, 76, 36][k] + '%'
            signal.append(i)
          }
        }
        function show() {
          timers.forEach(clearTimeout)
          timers.clear()
          held = false
          stack.querySelectorAll('article').forEach((el) => el.remove())
          items = []
          defaults.slice(0, count).forEach(([t, b], index) => {
            const title = typeof custom[index]?.title === 'string' ? custom[index].title : t,
              body = typeof custom[index]?.body === 'string' ? custom[index].body : b
            const el = document.createElement('article')
            el.innerHTML =
              '<div class="item"><div class="signal" aria-hidden="true"></div><div class="body"><strong></strong><small></small></div><button class="action" hidden>Retry</button><button class="close"><svg aria-hidden="true" class="lucide lucide-x" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M18 6 6 18" /> <path d="m6 6 12 12" /> </svg></button></div>'
            const card = el.firstChild,
              query = (q) => el.querySelector(q),
              close = query('.close'),
              action = query('.action')
            query('strong').textContent = title
            query('small').textContent = body
            if (index === 0 && !custom.length)
              query('small').insertAdjacentHTML('beforeend', ' <em>+142</em> <em>−38</em>')
            fill(query('.signal'), index)
            close.setAttribute('aria-label', 'Dismiss ' + title)
            if (index === 2 && !custom.length) {
              action.hidden = false
              action.onclick = () => {
                action.hidden = true
                query('strong').textContent = 'Deploying…'
                query('small').textContent = 'Applying migration'
                const dots = Array.from(el.querySelectorAll('i'))
                for (let j = 2; j < 5; j++) later(() => (dots[j].className = 'ok'), (j - 1) * 310)
                later(() => {
                  query('strong').textContent = 'Deploy live'
                  query('small').textContent = 'web app · just now'
                }, 1010)
              }
            }
            let drag
            function dismiss(sign) {
              if (el.inert) return
              el.inert = true
              const i = items.findIndex((item) => item.el === el)
              items.splice(i, 1)
              card.style.transform = 'translateX(' + sign * 74 + '%) scale(.89)'
              card.style.opacity = 0
              if (!reduced) card.animate([{ filter: 'none' }, { filter: 'blur(5px)' }], 280)
              if (root.activeElement === close)
                (items[Math.min(i, items.length - 1)]?.close || reset).focus({ preventScroll: true })
              later(() => el.remove(), reduced ? 0 : 380)
              layout(true)
              emit('toast-dismiss', { index, title })
            }
            close.onclick = () => dismiss(1)
            card.onpointerdown = (e) => {
              if (e.target.closest('button') || !e.isPrimary || e.button !== 0 || !expanded) return
              held = true
              drag = { id: e.pointerId, x: e.clientX, w: card.getBoundingClientRect().width }
              card.setPointerCapture(e.pointerId)
              card.style.transition = 'none'
            }
            card.onpointermove = (e) => {
              if (e.pointerId !== drag?.id) return
              const dx = (e.clientX - drag.x) / drag.w
              card.style.transform = 'translateX(' + dx * 100 + '%) rotate(' + dx * 6 + 'deg)'
              card.style.opacity = 1 - Math.min(0.65, Math.abs(dx))
            }
            card.onpointerup =
              card.onpointercancel =
              card.onlostpointercapture =
                (e) => {
                  if (e.pointerId !== drag?.id) return
                  const dx = (e.clientX - drag.x) / drag.w
                  held = false
                  drag = null
                  card.removeAttribute('style')
                  if (e.type === 'pointerup' && Math.abs(dx) > 0.24) dismiss(Math.sign(dx))
                }
            stack.append(el)
            items.push({ el, close })
          })
          layout(false)
          if (!reduced)
            stack.animate(
              [
                { opacity: 0, transform: 'translateY(9px) scale(.9)' },
                { opacity: 1, transform: 'none' },
              ],
              { duration: 400, easing: 'cubic-bezier(.16,.84,.22,1)' },
            )
        }
        trigger.onpointerenter = (e) => {
          if (e.pointerType === 'mouse') layout(true)
        }
        trigger.onclick = (e) => {
          layout(true)
          if (!e.detail) items[0]?.close.focus({ preventScroll: true })
        }
        main.onpointerenter = () => {
          clearTimeout(leave)
          timers.delete(leave)
        }
        main.onpointerleave = (e) => {
          if (!held && e.pointerType === 'mouse') leave = later(() => layout(false), 230)
        }
        main.onclick = (e) => {
          if (e.target === main || e.target === stack) layout(false)
        }
        main.onkeydown = (e) => {
          if (e.key === 'Escape') {
            e.stopPropagation()
            layout(false)
            trigger.focus({ preventScroll: true })
          }
        }
        reset.onclick = () => {
          show()
          emit('toast-replay', { count })
        }
        this.stop = () => timers.forEach(clearTimeout)
        show()
      }
    },
  )
})()

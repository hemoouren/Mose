;(() => {
  const tag = 'motion-task-card'
  if (customElements.get(tag)) return
  customElements.define(
    tag,
    class extends HTMLElement {
      connectedCallback() {
        const r = this.shadowRoot || this.attachShadow({ mode: 'open' })
        r.innerHTML = `<style>
  :host{display:block;width:min(100%,460px);container-type:inline-size;font:450 16px/1.32 'Inter Tight',system-ui,sans-serif;color:#f8fcff}
  *{box-sizing:border-box}
  main{isolation:isolate;display:grid;place-items:center;position:relative;overflow:hidden;aspect-ratio:1.12;border-radius:6cqw;background:radial-gradient(ellipse 120% 50% at 97% 106%,#ffb647 18%,#f07514 57%,transparent 58%),radial-gradient(ellipse 100% 30% at 25% 97%,#d65511,#ff9321 61%,transparent 62%),linear-gradient(177deg,#103340,#1e5263 36%,#40899b 59%,#ffd391 78%,#e86e0b);perspective:185cqw}
  main:before{content:'';position:absolute;inset:0;background:linear-gradient(#ffffff0a 1px,transparent 1px),linear-gradient(90deg,#ffffff0a 1px,transparent 1px);background-size:11cqw 11cqw;z-index:-1}
  article{background:linear-gradient(158deg,#041114ef,#041117d6 63%,#1c120bd9);border-radius:5cqw;width:80%;max-height:77cqw;overflow:auto;scrollbar-width:none;box-shadow:0 6cqw 9cqw -2cqw #13110c66,0 1px 2px #001e2526,inset 0 1px #ffffff29;padding:0 4cqw;backdrop-filter:blur(14px);will-change:transform}
  header,button{display:flex;align-items:center;gap:2.3cqw;font-size:3.35cqw}
  header{height:13cqw;justify-content:space-between;font-weight:580}
  button{cursor:pointer;color:inherit;font:inherit;font-size:3.45cqw;background:none;border:none;width:100%;padding:0;height:10.9cqw;white-space:nowrap;text-align:left}
  header button{background:#ffffff12;border-radius:50%;width:5.7cqw;height:5.7cqw;justify-content:center;font-size:3.2cqw}
  section button+button{border-top:1px solid #ffffff0c}
  i{display:grid;place-items:center;width:4.3cqw;height:4.3cqw;flex:none;border:1.4px solid #f1fcff6e;border-radius:1.45cqw;transition:background .2s}
  i svg{display:block;width:78%;height:78%;opacity:0;visibility:hidden;stroke-dasharray:28;stroke-dashoffset:28;transition:stroke-dashoffset .32s ease}
  button[aria-pressed=true] i svg{opacity:1;visibility:visible;stroke-dashoffset:0}
  button[aria-pressed=true] i{background:#0097ff;border-color:#0097ff;animation:pop .4s}

  @keyframes pop{40%{scale:1.26}}
  span{position:relative;overflow:hidden;text-overflow:ellipsis;transition:color .36s}
  span:after{content:'';position:absolute;top:51%;left:0;right:0;height:1.6px;background:#139bfd;transform:scaleX(0);transform-origin:left;transition:transform .45s cubic-bezier(.3,.75,.2,1)}
  [aria-pressed=true] span{color:#ffffff65}
  [aria-pressed=true] span:after{transform:scaleX(1)}
  small{display:inline-flex;align-items:center;justify-content:center;flex:none;white-space:nowrap;gap:.8cqw;height:5.2cqw;margin-left:auto;font:520 2.58cqw/1 "Inter Tight",system-ui;padding:0 1.4cqw;border-radius:1cqw;background:#ffffff0c;color:#ffbe40;transition:opacity .35s}
  [aria-pressed=true] small{opacity:.24}small svg{width:2.95cqw;height:2.95cqw;display:block;flex:none}small:empty{display:none}
  section button:nth-child(3) small{color:#53b5ff;background:#007aff22}
  section button:nth-child(5) small{color:#ff9564}
  button:focus-visible{outline:2px solid #35a6ff;outline-offset:-1px}
  @media(prefers-reduced-motion:reduce){*,:after{transition:none!important;animation:none!important}}
  </style><main><article><header><b></b><button aria-label="依次完成所有任务" title="依次完成所有任务">✓</button></header><section></section></article></main>`
        const $ = (s) => r.querySelector(s),
          card = $('article'),
          all = $('header button'),
          reduce = matchMedia('(prefers-reduced-motion:reduce)')
        $('b').textContent = this.getAttribute('heading') || 'This week'
        let list = [
          'Go for a run 🏃',
          'Book a dentist appointment',
          'Call mom',
          'Buy groceries',
          'Renew passport',
        ]
        try {
          const arr = JSON.parse(this.getAttribute('tasks'))
          if (Array.isArray(arr) && arr.length) list = arr.slice(0, 20)
        } catch {}
        const completed = new Set(),
          rows = [],
          timers = (this.timers = [])
        const set = (j, value, notify = true) => {
          const row = rows[j]
          if (value) completed.add(j)
          else completed.delete(j)
          row.setAttribute('aria-pressed', value)
          const full = completed.size === rows.length
          all.textContent = full ? '↺' : '✓'
          all.title = full ? '重置任务' : '依次完成所有任务'
          all.setAttribute('aria-label', all.title)
          if (!notify) return
          this.dispatchEvent(
            new CustomEvent('task-change', {
              bubbles: true,
              composed: true,
              detail: { index: j, checked: value, completed: [...completed] },
            }),
          )
          if (reduce.matches) return
          const y = (row.offsetTop + row.offsetHeight * 0.5 - card.scrollTop) / card.offsetHeight
          const offset = Math.max(-16, Math.min(16, (0.5 - y) * 44))
          card.style.transition = 'transform .58s cubic-bezier(.21,.83,.26,1.05)'
          card.style.transform =
            'translateY(' + offset + '%) rotateY(-7deg) rotateX(' + (y - 0.5) * 9 + 'deg) scale(1.29)'
          clearTimeout(this.rest)
          this.rest = setTimeout(() => {
            card.style.transform = 'none'
          }, 780)
        }
        const cancel = () => {
          timers.splice(0).forEach(clearTimeout)
        }
        list.forEach((item, j) => {
          const row = document.createElement('button')
          row.innerHTML =
            '<i><svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"> <path d="M20 6 9 17l-5-5" /> </svg></i><span></span><small></small>'
          row.querySelector('span').textContent = item
          row.querySelector('small').innerHTML =
            [
              '<svg aria-hidden="true" class="lucide lucide-flag" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528" /> </svg>',
              '',
              '<svg aria-hidden="true" class="lucide lucide-clock-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="12" r="10" /> <path d="M12 6v6h4" /> </svg>Today',
              '',
              '<svg aria-hidden="true" class="lucide lucide-flag" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528" /> </svg>Tomorrow',
            ][j] || ''
          row.onclick = () => {
            cancel()
            set(j, !completed.has(j))
          }
          $('section').append(row)
          rows.push(row)
        })
        rows.forEach((_, j) => set(j, j < Number(this.getAttribute('checked')), false))
        all.onclick = () => {
          cancel()
          const value = completed.size !== rows.length
          rows.forEach((row, j) => {
            if (completed.has(j) !== value)
              timers.push(
                setTimeout(
                  () => {
                    if (card.scrollHeight > card.clientHeight)
                      card.scrollTop = row.offsetTop - card.clientHeight * 0.45
                    set(j, value)
                  },
                  reduce.matches ? 0 : j * (value ? 390 : 85),
                ),
              )
          })
        }
      }
      disconnectedCallback() {
        this.timers.forEach(clearTimeout)
        clearTimeout(this.rest)
      }
    },
  )
})()

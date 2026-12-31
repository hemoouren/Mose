// Mose · Search Field · Lucide (ISC), Simple Icons (CC0), Lobe Icons (MIT) where used
;(() => {
  const tag = 'motion-search-field'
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
          '<style>:host{width:min(100%,535px)}:host{display:block;container-type:inline-size;color:#191a1e;color-scheme:light;font:500 15px/1.32 \'Inter Tight\',system-ui,sans-serif;letter-spacing:-.01em;--ease:cubic-bezier(.18,.78,.21,1);--pop:cubic-bezier(.18,1.37,.31,1);-webkit-tap-highlight-color:transparent}\n*,:before,:after{box-sizing:border-box}\n[hidden]{display:none!important}\nbutton,a,input{cursor:pointer;font:inherit;color:inherit;touch-action:manipulation}\nbutton,a{border:0;padding:0;background:none;transition:scale .28s var(--pop),background .24s;text-decoration:none}\nbutton:active{scale:.94}button:focus-visible,a:focus-visible{outline:2px solid #77b0ff;outline-offset:3px}\nbutton>*{pointer-events:none}img,svg{display:block;pointer-events:none;user-select:none}img{width:100%;height:100%;object-fit:cover}svg{width:1.3em;height:1.3em}\nmain{position:relative;display:grid;place-items:center;user-select:none;isolation:isolate}\n.row,.key,nav{display:flex;align-items:center;justify-content:center;gap:2.2cqw}\n.key,nav button{display:inline-flex;align-items:center;justify-content:center;gap:.45em;padding:.72em 1.1em;background:linear-gradient(#fff,#efefef);color:#24252a;border-radius:99px;box-shadow:0 2px 3px #12132321,0 0 0 1px #0a103011,inset 0 1px 1px white,inset 0 -2px 2px #0001}\n.card{border-radius:5cqw;box-shadow:0 14px 24px -14px #1e253535,0 2px 5px #1617290a,inset 0 0 0 1px #69718424;background:white;overflow:hidden}\nsmall{font-size:.8em;opacity:.62}\nh2,p{margin:0}h2{font-weight:550;line-height:1.1;letter-spacing:-.04em}\n@keyframes reveal{from{opacity:0;filter:blur(6px);transform:translateY(9px) scale(.95)}}\n@keyframes spin{to{rotate:360deg}}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important}}main{background:#0b0b0c;color:#ebecef;aspect-ratio:1.75;border-radius:5cqw;overflow:hidden;display:block}\nh2{position:absolute;top:20%;width:100%;text-align:center;font-weight:460;font-size:4.3cqw;color:#b7b7bc;letter-spacing:-.02em}\nform{position:absolute;inset:36% 6% 0}canvas{width:100%;height:100%;display:block;position:absolute;inset:0;pointer-events:none}\ninput{font:420 4cqw/1.2 \'Inter Tight\',system-ui;position:absolute;top:0;left:0;width:100%;height:84%;border:0;outline:0;background:transparent;color:transparent;caret-color:transparent;cursor:text;padding:0 23% 0 4%;user-select:text;appearance:none}\ninput::selection{background:transparent;color:transparent}\nbutton{position:absolute;right:1.9%;top:4.3%;border-radius:2.2cqw;color:white;background:#146aed;height:23.5%;width:16.3%;font-size:2.7cqw;font-weight:560;transform-origin:50% 50%;box-shadow:inset 0 1px #ffffff3a;--key-radius:2.2cqw}\nbutton.clear{position:absolute;width:6%;right:19%;height:20%;top:6%;background:none;color:#aaa;display:grid;place-items:center;box-shadow:none}\nbutton.clear svg{width:100%;height:100%}\n@container(max-width:245px){main{aspect-ratio:2.5;border-radius:10cqw}h2{display:none}form{inset:10% 4% 0}button{font-size:5.3cqw;height:40%;width:19%;right:2.4%;border-radius:4cqw;--key-radius:4cqw}button.clear{display:none}input{font-size:16px}}</style><main class="surface"><h2>What’s on your mind?</h2><form role="search"><canvas width="960" height="400"></canvas><input type="text" aria-label="Search" role="searchbox" autocomplete="off" enterkeyhint="search"><button type="button" class="clear" aria-label="Clear search" hidden><svg aria-hidden="true" class="lucide lucide-x" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M18 6 6 18" /> <path d="m6 6 12 12" /> </svg></button><button class="go" type="submit">Search</button></form></main>'
        const $ = (s) => root.querySelector(s),
          all = (s) => Array.from(root.querySelectorAll(s)),
          main = $('main')
        const defaults = { value: '', placeholder: 'Search' }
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

        const field = $('input'),
          form = $('form'),
          go = $('.go'),
          clear = $('.clear'),
          canvas = $('canvas'),
          c = canvas.getContext('2d')
        field.value = attr('value') || ''
        field.ariaLabel = attr('placeholder') || 'Search'
        const signal = (name, query) =>
          this.dispatchEvent(
            new CustomEvent('query-' + name, { detail: { query }, bubbles: true, composed: true }),
          )
        let letters = [],
          bend = 0,
          target = 0,
          velocity = 0,
          fall = -1,
          shake = 0,
          time = 0,
          last = -1,
          dirty = true,
          small = false,
          occupied = 0,
          finish
        const segment =
          typeof Intl.Segmenter === 'function'
            ? new Intl.Segmenter(undefined, { granularity: 'grapheme' })
            : null
        function measure() {
          small = main.clientWidth < 246
          c.font = (small ? '500 74px' : '440 41px') + ' "Inter Tight",system-ui,sans-serif'
          let line = field.value,
            parts = segment ? [...segment.segment(line)].map((v) => v.segment) : [...line]
          letters = []
          occupied = 0
          for (const ch of parts) {
            let w = c.measureText(ch).width
            letters.push({ ch, w, x: occupied, start: letters.length ? letters.at(-1).end : 0, end: 0 })
            letters.at(-1).end = letters.at(-1).start + ch.length
            occupied += w
          }
          target = Math.min(small ? 123 : 196, Math.sqrt(occupied) * 5.85)
          clear.hidden = !line
          dirty = true
        }
        const at = (x) => {
          let u = clamp((x - 5) / 950)
          return (
            (small ? 96 : 64) +
            bend * Math.sin(Math.PI * u) ** 1.66 * (1 + shake * 0.51 * Math.sin(6.28 * u - time * 4.4)) +
            shake * 13 * Math.sin(12 * u + time * 6) * Math.sin(Math.PI * u)
          )
        }
        const slope = (x) => Math.atan((at(x + 1) - at(x - 1)) * 0.5)
        function draw(t, dt) {
          time = t
          const phase = fall < 0 ? 0 : clamp((t - fall) / 1.28)
          shake = phase ? Math.sin(Math.PI * phase) : 0
          const goal = target * (1 - shake * 0.38)
          velocity = (velocity + (goal - bend) * 0.076 * dt) * Math.pow(0.68, dt)
          bend += velocity * dt
          if (reduced) {
            bend = target
            velocity = 0
          }
          const active = root.activeElement === field,
            blink = active && t % 1.1 < 0.62 ? 1 : 0
          if (!dirty && !shake && Math.abs(velocity) + Math.abs(goal - bend) < 0.09 && last === blink)
            return
          dirty = false
          last = blink
          c.clearRect(0, 0, 960, 400)
          const h = small ? 83 : 55,
            corner = small ? 45 : 27
          c.beginPath()
          c.moveTo(6 + corner, at(6 + corner) - h)
          for (let x = 6 + corner; x < 954 - corner; x += 3) c.lineTo(x, at(x) - h)
          c.quadraticCurveTo(954, at(954) - h, 954, at(954) - h + corner)
          c.lineTo(954, at(954) + h - corner)
          c.quadraticCurveTo(954, at(954) + h, 954 - corner, at(954 - corner) + h)
          for (let x = 954 - corner; x >= 6 + corner; x -= 3) c.lineTo(x, at(x) + h)
          c.quadraticCurveTo(6, at(6) + h, 6, at(6) + h - corner)
          c.lineTo(6, at(6) - h + corner)
          c.quadraticCurveTo(6, at(6) - h, 6 + corner, at(6 + corner) - h)
          c.closePath()
          c.strokeStyle = active ? '#9296a4' : '#5c5c62'
          c.lineWidth = small ? 6 : 3
          c.stroke()
          const end = small ? 727 : 702
          const left = field.selectionStart ?? field.value.length,
            right = field.selectionEnd ?? left
          const caret = letters.find((a) => a.start >= left)?.x ?? occupied
          const offset = Math.max(0, caret - (end - 60))
          function glyph(ch, u, w, focus, index) {
            let q = phase ? clamp(phase * 1.7 - 0.54 * (1 - index / Math.max(1, letters.length))) : 0
            const x = u + q * q * (end + 56 - u) + Math.sin(q * Math.PI) * 12,
              drop = Math.max(0, (q - 0.67) * 3)
            if (u < 26 || u > end + 9) return
            c.save()
            c.translate(x, at(x) + drop * drop * 340)
            c.rotate(slope(x) + drop * 0.9)
            c.globalAlpha = 1 - drop
            if (focus) {
              c.fillStyle = '#235ba1'
              c.fillRect(-w / 2, -26, w, 52)
            }
            c.fillStyle = '#fafaff'
            c.fillText(ch, 0, 0)
            c.restore()
          }
          c.textAlign = 'center'
          c.textBaseline = 'middle'
          if (!letters.length) {
            c.fillStyle = '#919196'
            c.textAlign = 'left'
            c.fillText(field.ariaLabel, 44, at(44), 620)
          } else
            for (const [i, a] of letters.entries()) {
              const u = 40 + a.x + a.w / 2 - offset
              glyph(a.ch, u, a.w, a.start < right && a.end > left, i)
            }
          if (blink && left === right && !phase) {
            const u = 40 + caret - offset
            c.save()
            c.translate(u, at(u))
            c.rotate(slope(u))
            c.fillStyle = 'white'
            c.fillRect(-1, -24, 3, 48)
            c.restore()
          }
          for (const el of [go, clear]) {
            const x = el === go ? 863 : 744,
              dy = at(x) - (small ? 96 : 64)
            el.style.transform =
              'translateY(' + (dy / 400) * form.clientHeight + 'px) rotate(' + slope(x) * 0.84 + 'rad)'
          }
        }
        function changed() {
          fall = -1
          clearTimeout(finish)
          go.textContent = 'Search'
          measure()
          velocity += 1.4
          signal('change', field.value)
        }
        field.oninput = changed
        field.onselect = field.onfocus = field.onblur = field.onkeyup = () => (dirty = true)
        clear.onclick = () => {
          field.value = ''
          changed()
          field.focus()
        }
        field.onkeydown = (e) => {
          if (e.key === 'Escape' && !e.isComposing && field.value) {
            e.preventDefault()
            e.stopPropagation()
            clear.click()
          }
        }
        form.onsubmit = (e) => {
          e.preventDefault()
          const q = field.value.trim()
          field.focus()
          if (!q) return
          signal('submit', q)
          fall = reduced ? -1 : time
          clearTimeout(finish)
          go.textContent = '✓'
          finish = later(
            () => {
              fall = -1
              go.textContent = 'Search'
              dirty = true
            },
            reduced ? 450 : 1270,
          )
        }
        const ro = new ResizeObserver(measure)
        ro.observe(main)
        clean.push(() => ro.disconnect())
        measure()
        loop(draw)
      }
    },
  )
})()

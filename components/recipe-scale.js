// Mose · recipe-scale
;(() => {
  const tag = 'motion-recipe-scale'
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
        const icons = Array.from(
          '😍🥑😎😇😋🥨🤓🥰😂🌈🤗🤠🛸😜🙈🤩🍊🤭🤤😄🐱🥳🌻🥞👽🫠🤖🐯😮🥵😏🐥🍓🫢😼🥐🥺🤫🙃😊🍩😆🦄🐣🤯🤔🐷😅😝😘😶🍒🦋🍭🥲🤪🍋🐰😈😱🍕🐞🌸😁',
        )
        mount(
          `
:host{width:424px}
main{position:relative;isolation:isolate;display:grid;place-items:center;background:linear-gradient(171deg,#f5c3cf,#ffdb9d 29%,#65577b 57%,#281820 85%);border-radius:29px;padding:12cqw 5cqw;user-select:none}
.surface{border-radius:22px;display:grid;place-items:center;overflow:hidden;width:100%;padding:9cqw 0;background:linear-gradient(145deg,#ffffffe0,#ffffff87);box-shadow:0 12px 32px #1e1b4644,0 0 0 1px #43343130,inset 0 1px #fff9;cursor:grab;touch-action:pan-y;position:relative;backdrop-filter:blur(20px)}
.surface:active{cursor:grabbing}
.row{display:grid;place-items:center;height:14cqw;width:100%;overflow:visible}
button{grid-area:1/1;width:12.8cqw;height:13cqw;font:8.5cqw/1 "Apple Color Emoji","Segoe UI Emoji",sans-serif;cursor:inherit;will-change:transform}
span{display:block;transition:transform .46s cubic-bezier(.2,1.55,.29,1)}
button:is(:hover,:focus-visible) span{transform:scale(1.46) translateY(-.45cqw)}
button:is(:hover,:focus-visible){z-index:5}
`,
          '<main><div class="surface" tabindex="0" aria-label="表情滚筒">' +
            Array.from(
              { length: 4 },
              (_, row) =>
                '<div class="row">' +
                icons
                  .slice(16 * row, 16 * row + 16)
                  .map((k) => '<button tabindex="-1"><span>' + k + '</span></button>')
                  .join('') +
                '</div>',
            ).join('') +
            '</div></main>',
        )
        const s = $('.surface'),
          all = list('button')
        let pos = 0,
          v = 0,
          hold = false,
          mouse = false,
          moved = 0,
          active = null,
          selected = 0
        const spin = clamp(+attr('speed', 1) || 0, 0, 3)
        function draw() {
          const cache = Array.from({ length: 16 }, (_, j) => {
            const a = ((j - pos) * Math.PI) / 8,
              x = Math.sin(a),
              z = Math.cos(a)
            return {
              hide: z < 0.03,
              transform:
                'translateX(' +
                x * 40 +
                'cqw) scale(' +
                (z * 0.35 + 0.65) +
                ') scaleX(' +
                (z * 0.5 + 0.5) +
                ')',
              opacity: clamp(z * 1.65),
            }
          })
          all.forEach((b, i) => {
            const r = cache[i % 16]
            if (r.hide !== b.hidden) b.hidden = r.hide
            if (!r.hide) {
              b.style.transform = r.transform
              b.style.opacity = r.opacity
            }
          })
        }
        s.onpointerenter = () => (mouse = true)
        s.onpointerleave = () => (mouse = false)
        s.onpointerdown = (e) => {
          hold = [e.clientX, e.timeStamp, s.getBoundingClientRect().width]
          moved = 0
          v = 0
          e.target.setPointerCapture(e.pointerId)
        }
        s.onpointermove = (e) => {
          if (!hold) return
          const diff = e.clientX - hold[0],
            d = (diff * 6) / hold[2]
          pos -= d
          moved += Math.abs(diff)
          v = (-d * 1000) / Math.max(12, e.timeStamp - hold[1])
          hold[0] = e.clientX
          hold[1] = e.timeStamp
          draw()
        }
        s.onlostpointercapture = (e) => {
          if (hold && e.timeStamp - hold[1] > 85) v = 0
          hold = false
        }
        // Keep the flying emoji in the topmost dialog, clear of the roller and stage clips.
        const sparks = new Set()
        let raf = 0, lastTime = 0
        function rain(now) {
          const dt = clamp((now-lastTime)/1000, 0, .04)
          lastTime = now
          for (const f of sparks) {
            f.vy += 1740 * dt
            f.x += f.vx * dt
            f.y += f.vy * dt
            const floor = innerHeight - f.size - 6
            if (f.y >= floor) {
              f.y = floor
              f.vy *= -.48
              f.vx *= .73
              if (Math.abs(f.vy) < 42) f.vy = 0
            }
            if (f.x < 0 || f.x > innerWidth-f.size) {
              f.x = clamp(f.x, 0, innerWidth-f.size)
              f.vx *= -.7
            }
            const age = (now-f.start)/1000
            f.angle += f.vx * .54 * dt
            f.el.style.transform = `translate3d(${f.x}px, ${f.y}px, 0) rotate(${f.angle}deg) scale(${1+.18*Math.sin(Math.min(1,age*3)*Math.PI)})`
            if (age > 2.7) f.el.style.opacity = clamp((3.2-age)*2)
            if (age > 3.2) { sparks.delete(f); f.el.remove() }
          }
          raf = sparks.size ? requestAnimationFrame(rain) : 0
        }
        function launch(button) {
          if (reduce) return
          const span = button.firstElementChild
          const r = span.getBoundingClientRect()
          const size = clamp(Math.max(r.height,r.width),38,78)
          const el = document.createElement('div')
          el.className = 'mose-flying-emoji'
          el.setAttribute('aria-hidden','true')
          el.textContent = span.textContent
          el.style.cssText = `position:fixed;left:0;top:0;pointer-events:none;user-select:none;display:grid;place-items:center;width:${size}px;height:${size}px;font:${size*.91}px/1 "Apple Color Emoji","Segoe UI Emoji",sans-serif;z-index:2147483600;filter:drop-shadow(0 5px 4px #33333320);will-change:transform`
          const x = r.left+(r.width-size)/2, y = r.top+(r.height-size)/2
          el.style.transform = `translate3d(${x}px,${y}px,0)`
          ;(this.closest('dialog[open]') || document.body).append(el)
          const start = performance.now()
          if (sparks.size >= 32) {
            const first = sparks.values().next().value
            first.el.remove()
            sparks.delete(first)
          }
          sparks.add({el, x, y, size, start, angle:0, vx:(Math.random()>.5?1:-1)*(240+Math.random()*245), vy:-Math.min(895,Math.sqrt(3400*Math.max(0,y-8)))})
          span.animate([{scale:1},{scale:.35,opacity:.22,offset:.22},{scale:1.13,offset:.78},{scale:1}],{duration:500,easing:'ease-out'})
          if (!raf) { lastTime=start; raf=requestAnimationFrame(rain) }
        }
        const toss = launch.bind(this)
        cleanup.push(()=>{cancelAnimationFrame(raf); for(const f of sparks) f.el.remove(); sparks.clear()})
        function pick(b) {
          toss(b)
          active?.removeAttribute('aria-pressed')
          b.setAttribute('aria-pressed', 'true')
          active = b
          selected = all.indexOf(b)
          emit(b.textContent)
        }
        s.onclick = (e) => {
          const b = e.target.closest('button')
          if (b && moved < 6) pick(b)
        }
        s.onkeydown = (e) => {
          if (!['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown', 'Enter', ' '].includes(e.key)) return
          e.preventDefault()
          v = 0
          selected =
            (selected + ({ ArrowRight: 1, ArrowLeft: -1, ArrowUp: -16, ArrowDown: 16 }[e.key] || 0) + 64) % 64
          pos = selected % 16
          draw()
          all[selected].focus()
          if (!e.key.startsWith('Arrow')) pick(all[selected])
        }
        draw()
        loop((dt) => {
          if (hold) return
          const d = reduce ? 0 : v + (!mouse && !root.activeElement ? spin * 0.4 : 0)
          if (!d) return
          pos += dt * d
          v *= Math.exp(-dt * 5)
          if (Math.abs(v) < 0.02) v = 0
          draw()
        })
      }
    },
  )
})()

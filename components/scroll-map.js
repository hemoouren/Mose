// Mose · scroll-map · Lucide (ISC)
;(() => {
  const tag = 'motion-scroll-map'
  if (customElements.get(tag)) return
  customElements.define(
    tag,
    class extends HTMLElement {
      disconnectedCallback() {
        this.stop?.()
      }
      connectedCallback() {
        this.stop?.()
        const root = this.shadowRoot || this.attachShadow({ mode: 'open' })
        root.innerHTML = `<style>
  :host{display:block;width:min(100%,442px);container-type:inline-size;font:500 14px/1.2 "Inter Tight",system-ui,sans-serif;color:#fff}
  *{box-sizing:border-box}
  main{height:74cqw;display:grid;place-items:center;isolation:isolate;user-select:none}
  article{position:relative;background:radial-gradient(ellipse at 9% 29%,#81334a 0%,transparent 38%),linear-gradient(137deg,#281f2a,#101014 75%);width:89%;height:51cqw;box-shadow:0 14px 38px -18px #1c102672,inset 0 1px 1px #ffffff30;border-radius:7cqw;transition:width .48s var(--ease),height .48s var(--ease),border-radius .48s var(--ease);--ease:cubic-bezier(.22,.82,.21,1)}
  button{background:none;color:inherit;font:inherit;display:flex;align-items:center;gap:2.75cqw;border:none;cursor:pointer;position:absolute;inset:0 0 auto;padding:0 5cqw;height:24cqw;transition:height .45s var(--ease);border-radius:15cqw}
  button:enabled:active{scale:1}
  .heart{position:relative;width:14cqw;height:14cqw;flex:none;isolation:isolate;animation:beat 1.22s infinite;transition:width .4s,height .4s}
  .heart::before{content:"";position:absolute;inset:0;mask:url(media/heart.png) center/contain no-repeat;background:radial-gradient(ellipse at 36% 25%,#ffbaba,#f61e58 43%,#770019 70%,#ff8fae);z-index:-1}
  img{display:block;width:100%;height:100%;object-fit:contain;mix-blend-mode:hard-light;filter:contrast(1.25) saturate(1.3)}
  .heart:after{content:"";position:absolute;inset:0;mask:url(media/heart.png) center/contain no-repeat;background:linear-gradient(124deg,transparent 31%,#ffffff88 46%,transparent 51%) 100% 0/310% 100%;transition:background-position .86s}
  button:hover .heart:after{background-position:0 0}
  output{font-size:7.3cqw;font-weight:530;font-variant-numeric:tabular-nums;white-space:nowrap;letter-spacing:-.03em}
  output span{font-size:3.9cqw;color:#ddd8dc;letter-spacing:0;font-weight:440}
  section{position:absolute;inset:23cqw 7cqw auto;height:16cqw;cursor:grab;touch-action:none;transition:opacity .32s;outline-offset:5px}
  section:active{cursor:grabbing}
  section canvas{width:120%;height:340%;position:absolute;left:-10%;top:-120%;pointer-events:none}
  .ends{position:absolute;top:100%;width:100%;display:flex;justify-content:space-between;color:#c0bbbf;font:450 3.05cqw/1.2 system-ui}
  .compact,.wide{height:19cqw;border-radius:12cqw}
  .compact{width:49%}
  :is(.compact,.wide) button{height:19cqw}
  :is(.compact,.wide) section{opacity:0;pointer-events:none}
  :is(.compact,.wide) .heart{width:10cqw;height:10cqw}
  .zone{margin-left:auto;color:#ffc1cb;background:#e9476824;padding:1.5cqw 2.5cqw;border-radius:6cqw;font-size:3.2cqw;transition:opacity .18s}
  .compact .zone{display:none}
  @keyframes beat{22%{transform:scale(1.11)}36%{transform:scale(.98)}48%{transform:scale(1.06)}72%{transform:none}}
  @media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
  </style><main><article><button aria-label="切换心率卡片大小"><span class="heart"><img src="media/heart.png" alt="" draggable="false"></span><output data-stable><b></b> <span>bpm</span></output><span class="zone">Resting</span></button><section role="slider" tabindex="0" aria-label="Heart rate" aria-valuemin="54" aria-valuemax="154"><canvas width="828" height="500"></canvas><div class="ends"><span>54</span><span>154</span></div></section></article></main>`
        const $ = (s) => root.querySelector(s),
          rail = $('section'),
          c = $('canvas'),
          g = c.getContext('2d')
        const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches
        let mode = 0,
          n,
          x = 0,
          y = 0,
          vy = 0,
          target = 0,
          aim = 0,
          raf = 0,
          drag,
          last = 0
        const emit = (value) =>
          this.dispatchEvent(
            new CustomEvent('change', { detail: { value }, bubbles: true, composed: true }),
          )
        function draw() {
          g.clearRect(0, 0, 828, 500)
          const a = 69,
            b = 759,
            cy = 250,
            ghost = a + (n - 54) * 6.9,
            cx = a + x * 690,
            h = cy + y
          function segment(x1, y1, x2, y2, w, color) {
            g.lineWidth = w
            g.strokeStyle = color
            g.lineCap = 'round'
            g.beginPath()
            g.moveTo(x1, y1)
            g.lineTo(x2, y2)
            g.stroke()
          }
          function circle(u, v, r, color) {
            g.beginPath()
            g.arc(u, v, r, 0, Math.PI * 2)
            g.fillStyle = color
            g.fill()
          }
          segment(a, cy, cx, h, 8, '#ff456a')
          segment(cx, h, b, cy, 4, '#ffffff52')
          circle(a, cy, 6, '#ff8299')
          circle(b, cy, 6, '#867780')
          if (Math.abs(y) > 6) {
            g.globalAlpha = Math.min(1, Math.abs(y) / 65)
            g.beginPath()
            g.moveTo(cx, h)
            g.quadraticCurveTo(ghost + (ghost > 414 ? -1 : 1) * y * 0.22, cy + y * 0.4, ghost, cy)
            g.setLineDash([3, 10])
            g.lineWidth = 2
            g.strokeStyle = '#ff96ad'
            g.stroke()
            g.setLineDash([])
            circle(ghost, cy, 13, '#ffe2e739')
            g.stroke()
            g.globalAlpha = 1
          }
          const glass = g.createRadialGradient(cx - 4, h - 5, 1, cx, h, 17)
          glass.addColorStop(0, '#ff96a7')
          glass.addColorStop(0.74, '#ff3362')
          glass.addColorStop(1, '#ffb7cf')
          circle(cx, h, 17, glass)
        }
        function tick(t) {
          raf = 0
          const dt = Math.min(0.033, (t - last) / 1000 || 0.016)
          last = t
          const k = drag ? 520 : 340,
            d = drag ? 39 : 18
          for (let i = 0; i < 4; i++) {
            vy += (((target - y) * k - vy * d) * dt) / 4
            y += (vy * dt) / 4
          }
          x += (aim - x) * (1 - Math.exp(-dt * 31))
          if (Math.abs(target - y) + Math.abs(vy) < 0.04 || reduced) {
            y = target
            vy = 0
          }
          if (Math.abs(aim - x) < 0.0002 || reduced) x = aim
          draw()
          if (y !== target || aim !== x) raf = requestAnimationFrame(tick)
        }
        function wake() {
          if (!raf) raf = requestAnimationFrame(tick)
        }
        function set(v, notify = true) {
          const value = Math.round(Math.max(54, Math.min(154, v)))
          aim = (value - 54) / 100
          if (value !== n) {
            n = value
            rail.setAttribute('aria-valuenow', n)
            $('b').textContent = n
            const str = n < 82 ? 'Resting' : n < 110 ? 'Active' : 'Peak'
            if ($('.zone').textContent !== str) $('.zone').textContent = str
            if (notify) emit(n)
          }
          wake()
        }
        set(parseFloat(this.getAttribute('bpm')) || 78, false)
        x = aim
        draw()
        $('button').onclick = () => {
          mode = (mode + 1) % 3
          $('article').className = ['', 'compact', 'wide'][mode]
          rail.inert = !!mode
          emit(mode)
        }
        function move(e) {
          if (drag?.id !== e.pointerId) return
          const { left, width } = drag.rect
          set(54 + (100 * (e.clientX - left)) / width)
          target = 185 * Math.tanh(((e.clientY - drag.y) * 690) / width / 205)
        }
        rail.onpointerdown = (e) => {
          if (!e.isPrimary || e.button !== 0) return
          rail.setPointerCapture(e.pointerId)
          drag = { id: e.pointerId, y: e.clientY, rect: rail.getBoundingClientRect() }
          move(e)
        }
        rail.onpointermove = move
        rail.onpointerup =
          rail.onpointercancel =
          rail.onlostpointercapture =
            (e) => {
              if (e.pointerId !== drag?.id) return
              drag = null
              target = 0
              wake()
            }
        rail.onkeydown = (e) => {
          const v = {
            ArrowRight: n + 1,
            ArrowLeft: n - 1,
            ArrowUp: n + 1,
            ArrowDown: n - 1,
            Home: 54,
            End: 154,
          }[e.key]
          if (v) {
            e.preventDefault()
            set(v)
          }
        }
        this.stop = () => cancelAnimationFrame(raf)
      }
    },
  )
})()

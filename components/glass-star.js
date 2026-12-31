// Mose · glass-star
;(() => {
  const tag = 'motion-glass-star'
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
:host{width:632px}
button{position:relative;width:100%;touch-action:none;cursor:grab;scale:1!important}
button:active{cursor:grabbing}
canvas{width:100%;height:auto;display:block}
.tab{border-radius:3px;display:grid;place-items:center;position:absolute;background:#f3532d;color:white;width:7%;height:6%;transform:translate(-50%,-50%) rotate(29deg);box-shadow:0 2px 3px #4112;animation:tug 2s ease-in-out infinite}
.tab{pointer-events:none;background:repeating-linear-gradient(90deg,#fc6839 0 7px,#ed5c30 7px 8px)}
@keyframes tug{50%{translate:-4px -3px}}
`,
          '<button aria-label="向左上拖动撕开纸箱，也可点击逐条打开"><canvas width="1120" height="824"></canvas><span class="tab"></span></button>',
        )
        const c = $('canvas').getContext('2d'),
          btn = $('button'),
          tab = $('.tab')
        c.scale(2, 2)
        const paper = document.createElement('canvas')
        paper.width = paper.height = 220
        const pc = paper.getContext('2d'),
          image = pc.createImageData(220, 220)
        for (let i = 0; i < image.data.length; i += 4) {
          const l = Math.random() * 40 - 20 + Math.cos(i / 140) * 3
          image.data.set([188 + l, 148 + l, 102 + l, 255], i)
        }
        pc.putImageData(image, 0, 0)
        const kraft = c.createPattern(paper, 'repeat')
        const proj = (x, y, z = 0) => [252 + x * 186 - y * 132, 54 + x * 100 + y * 78 + z * 85]
        function poly(points, tint, edge = '#72492533') {
          c.beginPath()
          points.forEach((p) => c.lineTo(...p))
          c.closePath()
          c.fillStyle = kraft
          c.fill()
          c.fillStyle = tint
          c.fill()
          c.strokeStyle = edge
          c.lineWidth = 1
          c.stroke()
        }
        const pieces = [
          '#ff664e',
          '#5383fa',
          '#ffb12b',
          '#6654ec',
          '#25ae72',
          '#ff79b1',
          '#22262a',
          '#f8433e',
        ]
        function critter(x, y, i, angle, s = 1) {
          c.save()
          c.translate(x, y)
          c.rotate(angle)
          c.scale(s, s)
          c.fillStyle = pieces[i % 8]
          c.beginPath()
          c.roundRect(-14, -13, 28, 26, [14, 7, 13, 5][i % 4])
          c.fill()
          c.fillStyle = 'white'
          for (const px of [-3, 3]) {
            c.beginPath()
            c.ellipse(px, -1, 1.37, 3.6, 0, 0, Math.PI * 2)
            c.fill()
          }
          c.restore()
        }
        let step=0, tear=0, target=0, drag, dirty=true, clock=0, closing=false
        const outside = new Map()
        const slot = i => proj(.085+(i%6)*.166,(2.5-Math.floor(i/6))/3,.05)
        const coordinate = event => {
          const r = btn.getBoundingClientRect()
          return [(event.clientX-r.left)*560/r.width,(event.clientY-r.top)*412/r.height]
        }
        function sync() {
          if (step===3 && !outside.size) closing=true
          if (!step) closing=false
          btn.dataset.step=step
          btn.dataset.remaining=outside.size
          btn.dataset.mode=closing?'seal':step===3?'collect':'open'
          btn.ariaLabel = closing ? '向右下拖动封回纸箱' : step===3 ? '逐个拖回箱内，还剩 '+outside.size+' 个。按回车可收回一个' : '向左上拖动，撕开第 '+(step+1)+' 条封口'
          dirty=true
        }
        function draw() {
          c.clearRect(0, 0, 560, 412)
          c.save()
          c.translate(282, 233)
          c.scale(1, 0.42)
          const sh = c.createRadialGradient(0, 0, 28, 0, 0, 210)
          sh.addColorStop(0, '#27170766')
          sh.addColorStop(1, '#26180800')
          c.fillStyle = sh
          c.fillRect(-220, -220, 440, 440)
          c.restore()
          const p = proj
          poly([p(0, 0, 1), p(1, 0, 1), p(1, 1, 1), p(0, 1, 1)], '#331b0f80')
          poly([p(0, 0), p(1, 0), p(1, 0, 1), p(0, 0, 1)], '#321b098f')
          poly([p(0, 0), p(0, 1), p(0, 1, 1), p(0, 0, 1)], '#44250660')
          c.save()
          c.beginPath()
          ;[p(0, 0), p(1, 0), p(1, 1), p(0, 1)].forEach((a) => c.lineTo(...a))
          c.closePath()
          c.clip()
          for (let i=0;i<18;i++) {
            if (outside.has(i)) continue
            const [x,y]=slot(i)
            critter(x,y,i,((i%5)-2)*.24,.93)
          }
          c.restore()
          poly([p(0, 1), p(1, 1), p(1, 1, 1), p(0, 1, 1)], '#ffeccd22')
          poly([p(1, 0), p(1, 1), p(1, 1, 1), p(1, 0, 1)], '#31190458')
          c.strokeStyle = '#e7c798'
          c.lineWidth = 3
          c.beginPath()
          c.moveTo(...p(0, 1))
          c.lineTo(...p(1, 1))
          c.lineTo(...p(1, 0))
          c.stroke()
          const first=closing ? step-1 : step
          for (let i = 2; i >= first; i--) {
            const y = (2 - i) / 3,
              part = i === first ? (closing ? 1-tear : tear) : 0,
              u = 1 - part
            if (u < .001) continue
            const edge = Array.from({ length: 50 }, (_, k) =>
              p((u * (49 - k)) / 49, y + 1 / 3 + 0.008 * Math.sin(k * 17)),
            )
            poly([p(0, y), p(u, y), ...edge], '#ffe9c149', '#64371140')
            if (i === first && part > 0.005) {
              const curve = Math.min(0.19, part * 0.52)
              poly(
                [
                  p(u, y),
                  p(u, y + 1 / 3),
                  p(u - curve, y + 1 / 3, -1.6 * curve),
                  p(u - curve, y, -1.6 * curve),
                ],
                '#71391e33',
              )
              poly(
                [
                  p(u - curve, y, -1.6 * curve),
                  p(u - curve, y + 1 / 3, -1.6 * curve),
                  p(u - 0.38 * part, y + 1 / 3, -0.4),
                  p(u - 0.38 * part, y, -0.4),
                ],
                '#fff6da61',
              )
            }
          }
          tab.hidden = first===3
          if (!tab.hidden) {
            const [x,y]=p(closing?tear:1-tear,(2.5-first)/3,-Math.min(.36,tear*1.4))
            tab.style.left=x/5.6+'%'
            tab.style.top=y/4.12+'%'
          }
          for(const f of outside.values()) {
            if(f===drag?.toy) continue
            c.fillStyle='#43322125'
            c.beginPath()
            c.ellipse(f.x, f.ground+16, 15, 4, 0, 0, 7)
            c.fill()
            critter(f.x, f.y, f.i, f.angle, 1.17)
          }
          if (drag?.toy) {
            const f = drag.toy
            c.save()
            c.shadowColor='#33333340'
            c.shadowBlur=18
            c.shadowOffsetY=15
            critter(f.x,f.y,f.i,0,1.42)
            c.restore()
          }
        }
        function fly(f, home, delay=0, release=false) {
          const [tx,ty]=home?slot(f.i):f.landing
          f.flight={home,tx,ty,fromX:f.x,fromY:f.y,start:clock+delay,duration:reduce?0:release?.86:.36,release}
          dirty=true
        }
        function advance() {
          if (!closing) {
            for(let j=0;j<6;j++){
              const i=step*6+j
              const [x,y]=slot(i)
              // A different resting place for each piece, leaving a generous pick radius.
              const a=(i*7%18+.29)*Math.PI/9
              const f={i,x,y,angle:0,ground:y,landing:[280+238*Math.cos(a),206+171*Math.sin(a)]}
              outside.set(i,f)
              fly(f,false,reduce?0:j*.027,true)
            }
            step++
          } else step--
          target=tear=0
          sync()
          emit(step)
        }
        function animate(f){
          const m=f.flight
          if(!m || f===drag?.toy) return
          const t = m.duration?clamp((clock-m.start)/m.duration):1
          const bounce = m.release && t>.8 ? .115*Math.sin((t-.8)*5*Math.PI) : Math.sin(Math.PI*Math.min(1,t/(m.release?.8:1)))
          f.x=m.fromX+(m.tx-m.fromX)*(1-(1-t)**2)
          f.ground=m.fromY+(m.ty-m.fromY)*t
          f.y=Math.max(20,f.ground-bounce*(m.release?93:24))
          f.angle=Math.sin(f.i+1)*((m.release?(1-t)*6:0)+.45)
          if(t>=1) {
            delete f.flight
            if(m.home){ outside.delete(f.i); sync() }
          }
          dirty=true
        }
        function nearest(x,y) {
          let found, dist=31
          for(const f of outside.values()){
            const d=Math.hypot(x-f.x,y-f.y)
            if(!f.flight?.home && d<dist){found=f;dist=d}
          }
          return found
        }
        function inBox(x,y) {
          const dx=x-252, dy=y-54
          const u=(dx*78+dy*132)/27708, v=(dy*186-dx*100)/27708
          return u>-.09 && v>-.09 && u<1.28 && v<1.28
        }
        btn.onpointerdown = e=>{
          if (target===1 || drag || e.button!==0) return
          const [x,y]=coordinate(e), toy=nearest(x,y)
          if(!toy && step===3 && !closing) return
          btn.setPointerCapture(e.pointerId)
          if (toy) delete toy.flight
          drag={id:e.pointerId,x,y,toy,max:0}
          dirty=true
        }
        btn.onpointermove = e=>{
          if (drag?.id!==e.pointerId) return
          const [x,y]=coordinate(e)
          const dx=x-drag.x, dy=y-drag.y
          drag.max=Math.max(drag.max,Math.hypot(dx,dy))
          if (drag.toy){
            drag.toy.x=clamp(x,20,540)
            drag.toy.y=clamp(y,20,392)
            dirty=true
          } else target=clamp((closing?1:-1)*(dx+.54*dy)/223,0,.99)
        }
        function finish(e,cancelled) {
          if (drag?.id!==e.pointerId) return
          const {toy,max}=drag
          drag=null
          if(toy) fly(toy,!cancelled && inBox(...coordinate(e)))
          else target=!cancelled && (max<5 || target>.42)?1:0
          dirty=true
        }
        btn.onpointerup=e=>finish(e,false)
        btn.onlostpointercapture=btn.onpointercancel=e=>finish(e,true)
        btn.onclick=e=>{
          if(e.detail || drag || target===1) return
          if(step<3 || closing) target=1
          else {
            const f=Array.from(outside.values()).find(t=>!t.flight?.home)
            if(f) fly(f,true)
          }
        }
        sync()
        draw()
        loop(dt=>{
          clock+=dt
          if (target!==tear) {
            tear+=(target-tear)*(reduce?1:1-Math.exp(-dt*(drag?33:16)))
            if (Math.abs(tear-target)<.007) tear=target
            if (tear===1) advance()
            dirty=true
          }
          for (const toy of outside.values()) animate(toy)
          if(dirty){draw();dirty=false}
        })
      }
    },
  )
})()

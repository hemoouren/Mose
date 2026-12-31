// Mose · Ion Trails · Lucide (ISC), Simple Icons (CC0), Lobe Icons (MIT) where used
;(() => {
  const tag = 'motion-ion-trails'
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
          '<style>:host{width:min(100%,580px)}:host{display:block;container-type:inline-size;color:#191a1e;color-scheme:light;font:500 15px/1.32 \'Inter Tight\',system-ui,sans-serif;letter-spacing:-.01em;--ease:cubic-bezier(.18,.78,.21,1);--pop:cubic-bezier(.18,1.37,.31,1);-webkit-tap-highlight-color:transparent}\n*,:before,:after{box-sizing:border-box}\n[hidden]{display:none!important}\nbutton,a,input{cursor:pointer;font:inherit;color:inherit;touch-action:manipulation}\nbutton,a{border:0;padding:0;background:none;transition:scale .28s var(--pop),background .24s;text-decoration:none}\nbutton:active{scale:.94}button:focus-visible,a:focus-visible{outline:2px solid #77b0ff;outline-offset:3px}\nbutton>*{pointer-events:none}img,svg{display:block;pointer-events:none;user-select:none}img{width:100%;height:100%;object-fit:cover}svg{width:1.3em;height:1.3em}\nmain{position:relative;display:grid;place-items:center;user-select:none;isolation:isolate}\n.row,.key,nav{display:flex;align-items:center;justify-content:center;gap:2.2cqw}\n.key,nav button{display:inline-flex;align-items:center;justify-content:center;gap:.45em;padding:.72em 1.1em;background:linear-gradient(#fff,#efefef);color:#24252a;border-radius:99px;box-shadow:0 2px 3px #12132321,0 0 0 1px #0a103011,inset 0 1px 1px white,inset 0 -2px 2px #0001}\n.card{border-radius:5cqw;box-shadow:0 14px 24px -14px #1e253535,0 2px 5px #1617290a,inset 0 0 0 1px #69718424;background:white;overflow:hidden}\nsmall{font-size:.8em;opacity:.62}\nh2,p{margin:0}h2{font-weight:550;line-height:1.1;letter-spacing:-.04em}\n@keyframes reveal{from{opacity:0;filter:blur(6px);transform:translateY(9px) scale(.95)}}\n@keyframes spin{to{rotate:360deg}}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important}}main{height:65cqw;border-radius:4.6cqw;overflow:hidden;isolation:isolate;background:#161718;color:#fff}\ncanvas{width:100%;height:100%;display:block;position:absolute;inset:0;touch-action:none}\ncanvas:focus-visible{outline:2px solid #5ba8ff;outline-offset:-3px}main{height:69cqw;background:#14151f}canvas{cursor:grab}canvas:active{cursor:grabbing}\nnav{position:absolute;bottom:7cqw;gap:.9cqw;padding:.7cqw;background:#14131850;backdrop-filter:blur(12px);border-radius:2.35cqw;border:1px solid #fff2}\nnav button{--key-radius:1.6cqw;font-size:2.28cqw;color:white;padding:1.6cqw 2.7cqw;border-radius:1.6cqw;background:none;box-shadow:none;transition:background .35s}\nnav button[aria-pressed=true]{background:linear-gradient(#ffffff32,#ffffff14);box-shadow:inset 0 1px #fff4,0 3px 7px #0002}\noutput{pointer-events:none;position:absolute;bottom:2.65cqw;left:3cqw;font:1.65cqw ui-monospace,monospace;opacity:.78;text-transform:uppercase;letter-spacing:.06em}</style><main class="surface"><canvas tabindex="0" role="application" aria-label="冷暖玻璃球，拖动合并或分离" width="840" height="580"></canvas><nav><button>Joint</button><button>Separated</button><button>Rotating</button></nav><output data-stable hidden></output></main>'
        const $ = (s) => root.querySelector(s),
          all = (s) => Array.from(root.querySelectorAll(s)),
          main = $('main')
        const defaults = {}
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
        function cover(ctx, im, x, y, w, h) {
          let r = Math.max(w / im.width, h / im.height)
          ctx.drawImage(im, (im.width - w / r) / 2, (im.height - h / r) / 2, w / r, h / r, x, y, w, h)
        }
        const canvas = $('canvas'),
          W = canvas.width,
          H = canvas.height,
          ratio = W / H
        const bg = document.createElement('canvas')
        bg.width = W
        bg.height = H
        const c = bg.getContext('2d'),
          im = new Image()
        let loaded = false
        function backdrop() {
          c.fillStyle = '#171823'
          c.fillRect(0, 0, W, H)
          if (im.naturalWidth) {
            c.filter = 'saturate(.29) brightness(.51)'
            cover(c, im, 0, -H * 0.43, W, H * 1.43)
            c.filter = 'none'
          }
          const sky = c.createLinearGradient(0, 0, 0, H)
          sky.addColorStop(0, '#0e1f31')
          sky.addColorStop(0.27, '#40445bc9')
          sky.addColorStop(0.5, '#4f37492d')
          sky.addColorStop(0.72, '#15151ca8')
          sky.addColorStop(1, '#17151d')
          c.fillStyle = sky
          c.fillRect(0, 0, W, H)
          for (let i = 0; i < 210; i++) {
            c.fillStyle = 'rgba(233,245,255,' + (0.08 + Math.random() * 0.48) + ')'
            c.fillRect(Math.random() * W, Math.random() ** 1.3 * H * 0.33, 1.2, 1.2)
          }
        }
        backdrop()
        const gl = canvas.getContext('webgl', {
          alpha: false,
          antialias: false,
          preserveDrawingBuffer: true,
        })
        let render,
          upload,
          ready = true
        if (gl) {
          const program = gl.createProgram()
          const compile = (type, source) => {
            const s = gl.createShader(type)
            gl.shaderSource(s, source)
            gl.compileShader(s)
            if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s))
            gl.attachShader(program, s)
            gl.deleteShader(s)
          }
          compile(
            gl.VERTEX_SHADER,
            'attribute vec2 xy;varying vec2 uv;void main(){uv=vec2(xy.x,-xy.y)*.5+.5;gl_Position=vec4(xy,0.,1.);}',
          )
          compile(
            gl.FRAGMENT_SHADER,
            '\nprecision highp float;\nvarying vec2 uv;\nuniform vec2 cool,hot;\nuniform float clock,aspect;\nuniform sampler2D photo;\nvec3 landscape(vec2 p){return texture2D(photo,clamp(p,vec2(.002),vec2(.998))).rgb;}\nmat2 turn(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}\nfloat flux(vec3 p,float a){\n  p.xz=turn(a*.72)*p.xz;\n  p.xy=turn(a*.5+.48*sin(p.z*3.+a))*p.xy;\n  float n=p.x*1.7+cos(p.y*4.1-a*.6)*.73+.5*sin(p.z*5.+a);\n  float v=abs(sin(1.57*n+sin(p.y*5.-a)*.72));\n  return exp(-v*v*12.)*.88+.18*exp(-v*1.8);\n}\nvoid main(){\n  vec3 base=landscape(uv);\n  vec2 space=vec2(aspect,1.);\n  vec2 v1=(uv-cool)*space,v2=(uv-hot)*space;\n  float separation=length((cool-hot)*space);\n  float joined=1.-smoothstep(.03,.31,separation);\n  float r=.115+.018*joined;\n  float k=.018+.012*joined;\n  float a=dot(v1,v1),b=dot(v2,v2);\n  float m=clamp(.5+.5*(b-a)/k,0.,1.);\n  float field=mix(b,a,m)-k*m*(1.-m);\n  float inside=r*r-field;\n  if(inside<-.0004){gl_FragColor=vec4(base,1.);return;}\n  vec2 off=mix(v2,v1,m);\n  float z=sqrt(max(.00001,inside));\n  vec3 normal=normalize(vec3(off,z));\n  vec3 incident=vec3(0,0,-1);\n  vec3 ray=refract(incident,normal,.71);\n  vec2 bend=ray.xy*(.12+z*.95)/space;\n  vec3 glass=vec3(landscape(uv+bend*1.06).r,landscape(uv+bend).g,landscape(uv+bend*.94).b);\n  vec3 env=landscape(.5+reflect(incident,normal).xy*vec2(.46,-.46));\n  float facing=clamp(normal.z,0.,1.);\n  float rim=pow(1.-facing,2.4);\n  float side=mix(m,1.-smoothstep(-.048,.048,off.x),joined);\n  vec3 blue=vec3(.008,.18,1.0),gold=vec3(1.,.044,.007);\n  vec3 tint=mix(gold,blue,side);\n  vec3 light=mix(vec3(1.,.78,.26),vec3(.07,1.,1.),side);\n  vec3 color=mix(glass*.73,env,.24)+tint*.026;\n  float key=pow(max(0.,dot(normal,normalize(vec3(-.56,-.67,.42)))),27.);\n  color+=key*(light+vec3(.7))*.38+pow(max(0.,dot(normal,normalize(vec3(.68,.66,.31)))),16.)*light*.19;\n  vec3 q=vec3(off/r,z/r);\n  float vel=clock*(.83+side*.36);\n  float f=flux(q,vel);\n  float f2=flux(q.zyx+vec3(.3,0.,.2),-vel*.85);\n  float caustic=(f*.98+f2*.44)*smoothstep(.02,.36,facing);\n  float vortex=abs(length(q.xy)-.39-.11*cos(atan(q.y,q.x)*5.+clock*1.2)-.045*sin(q.x*14.+clock*2.));\n  caustic=mix(caustic,(.33+f*1.08)*exp(-vortex*10.)+.08*f2,joined);\n  color+=tint*caustic*.84+light*pow(caustic,2.)*1.12+vec3(pow(caustic,4.)*.50);\n  color+=rim*(light*.6+vec3(.36))+.15*pow(1.-facing,6.);\n  gl_FragColor=vec4(mix(base,color,smoothstep(-.00036,.0003,inside)),1.);\n}',
          )
          gl.linkProgram(program)
          if (!gl.getProgramParameter(program, gl.LINK_STATUS))
            throw Error(gl.getProgramInfoLog(program))
          gl.useProgram(program)
          const buf = gl.createBuffer()
          gl.bindBuffer(gl.ARRAY_BUFFER, buf)
          gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
          const a = gl.getAttribLocation(program, 'xy')
          gl.enableVertexAttribArray(a)
          gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0)
          const key = (n) => gl.getUniformLocation(program, n),
            tex = gl.createTexture()
          gl.bindTexture(gl.TEXTURE_2D, tex)
          for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
            gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE)
          for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER])
            gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR)
          upload = () => gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bg)
          gl.uniform1f(key('aspect'), ratio)
          const cool = key('cool'),
            hot = key('hot'),
            clock = key('clock')
          render = (a, b, t) => {
            gl.uniform2fv(cool, a)
            gl.uniform2fv(hot, b)
            gl.uniform1f(clock, t)
            gl.drawArrays(gl.TRIANGLES, 0, 3)
          }
          clean.push(() => {
            ready = false
            gl.deleteTexture(tex)
            gl.deleteBuffer(buf)
            gl.deleteProgram(program)
          })
        } else {
          const out = canvas.getContext('2d')
          let backdropData, map
          upload = () => {
            map = c.getImageData(0, 0, W, H)
            backdropData = map.data.slice()
          }
          render = (a, b, t) => {
            const p = map.data
            p.set(backdropData)
            const join = 1 - clamp((Math.hypot((a[0] - b[0]) * ratio, a[1] - b[1]) - 0.03) / 0.28),
              r = 0.115 + 0.018 * join,
              k = 0.018 + 0.012 * join
            for (
              let y = Math.max(0, Math.floor(H * (Math.min(a[1], b[1]) - 0.17)));
              y < Math.min(H, H * (Math.max(a[1], b[1]) + 0.17));
              y++
            )
              for (
                let x = Math.max(0, Math.floor(W * Math.min(a[0], b[0]) - H * 0.17));
                x < Math.min(W, W * Math.max(a[0], b[0]) + H * 0.17);
                x++
              ) {
                const u = (x - a[0] * W) / H,
                  v = y / H - a[1],
                  w = (x - b[0] * W) / H,
                  z = y / H - b[1],
                  A = u * u + v * v,
                  B = w * w + z * z,
                  m = clamp(0.5 + (0.5 * (B - A)) / k),
                  f = (m * A + (1 - m) * B - k * m * (1 - m)) / (r * r)
                if (f > 1) continue
                const dx = m * u + (1 - m) * w,
                  dy = m * v + (1 - m) * z,
                  rx = clamp(Math.round(x - H * dx * 0.55), 0, W - 1),
                  ry = clamp(Math.round(y - H * dy * 0.55), 0, H - 1)
                const energy =
                  Math.exp(-6 * Math.abs(Math.sin(25 * dx + Math.sin(42 * dy + t) * 1.3 + t))) +
                  Math.pow(Math.max(0, f), 16)
                const j = 4 * (y * W + x),
                  l = 4 * (ry * W + rx),
                  blue = m * (1 - join) + join * clamp(0.5 - 14 * dx)
                p[j] = backdropData[l] + (1 - blue) * energy * 358
                p[j + 1] = backdropData[l + 1] + energy * 170
                p[j + 2] = backdropData[l + 2] + blue * energy * 380
              }
            out.putImageData(map, 0, 0)
          }
        }
        upload()
        im.onload = () => {
          if (ready) {
            backdrop()
            upload()
            loaded = true
          }
        }
        im.src = 'media/pocket-peak.webp'
        const balls = [
            [0.335, 0.44],
            [0.665, 0.44],
          ],
          targets = balls.map((p) => p.slice()),
          v = [
            [0, 0],
            [0, 0],
          ],
          buttons = all('button')
        let mode = 1,
          held = -1,
          elapsed = 0,
          phase = 0,
          previous = 0,
          anchor = [0, 0],
          moving = false
        function state(i) {
          mode = i
          buttons.forEach((b, j) => b.setAttribute('aria-pressed', j === i))
          emit(['Joint', 'Separated', 'Rotating', 'Manual'][i])
          if (i === 2) phase = 0
        }
        buttons.forEach((b, i) => (b.onclick = () => state(i)))
        state(1)
        const dist = (a, b) => Math.hypot(ratio * (a[0] - b[0]), a[1] - b[1])
        drag(
          canvas,
          (e) => {
            const p = pos(e)
            held = dist(p, balls[0]) < dist(p, balls[1]) ? 0 : 1
            moving = false
            anchor =
              dist(p, balls[held]) < 0.16 ? [balls[held][0] - p[0], balls[held][1] - p[1]] : [0, 0]
            balls.forEach((point, i) => (targets[i] = point.slice()))
            state(3)
          },
          (dx, dy, e) => {
            const [u, w] = pos(e)
            moving = Math.hypot(dx, dy) > 4
            targets[held] = [clamp(u + anchor[0], 0.12, 0.88), clamp(w + anchor[1], 0.18, 0.65)]
          },
          () => {
            held = -1
            if (!moving) {
              state(dist(...balls) < 0.21 ? 1 : 0)
            } else if (dist(...targets) < 0.269) {
              const center = targets[0].map((s, i) => (targets[1][i] + s) / 2)
              targets[0] = center
              targets[1] = center.slice()
            }
          },
        )
        canvas.onkeydown = (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            state((mode + 1) % 3)
          }
        }
        loop((t, dt) => {
          if (mode === 2) phase += dt * 0.018
          const d = mode === 2 ? 0.11 + 0.1 * Math.cos(phase * 0.82) : mode === 1 ? 0.168 : 0
          for (let i = 0; i < 2; i++) {
            let sign = i ? 1 : -1
            if (mode !== 3)
              targets[i] = [
                0.5 + sign * d * Math.cos(mode === 2 ? phase : 0),
                0.445 +
                  sign *
                    (mode === 2
                      ? d * 0.87 * Math.sin(phase)
                      : mode === 1
                        ? 0.03 * Math.sin(t * 0.8)
                        : 0),
              ]
            for (let j = 0; j < 2; j++) {
              const delta = targets[i][j] - balls[i][j]
              v[i][j] =
                (v[i][j] + delta * (held === i ? 0.23 : 0.058) * dt) *
                Math.pow(held === i ? 0.54 : 0.71, dt)
              balls[i][j] += reduced ? delta : v[i][j] * dt
            }
          }
          if (!reduced && t - previous < 0.024) return
          previous = t
          render(...balls, t)
          const sep = dist(...balls)
          const str =
            (sep * 10).toFixed(2) +
            ' apart　 ·　 Reaction ' +
            Math.round(100 * clamp(1 - sep / 0.32)) +
            '%'
          if ($('output').textContent !== str) $('output').textContent = str
        })
      }
    },
  )
})()

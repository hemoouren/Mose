// Mose · photo-light · Lucide (ISC)
;(() => {
  const tag = 'motion-photo-light'
  if (customElements.get(tag)) return
  const symbols = [
    '<svg aria-hidden="true" class="lucide lucide-heart" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" /> </svg>',
    '<svg aria-hidden="true" class="lucide lucide-send" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z" /> <path d="M20.7 3.3 9.34 14.66" /> </svg>',
    '<svg aria-hidden="true" class="lucide lucide-sparkles" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" /> <path d="M20 2v4" /> <path d="M22 4h-4" /> <circle cx="4" cy="20" r="2" /> </svg>',
    '<svg aria-hidden="true" class="lucide lucide-thumbs-down" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88" /> <path d="M17 14V2" /> </svg>',
    '<svg aria-hidden="true" class="lucide lucide-moon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" /> </svg>',
    '<svg aria-hidden="true" class="lucide lucide-message-circle-question-mark" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" /> <path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" /> <path d="M12 17h.01" /> </svg>',
  ]
  const labels = ['Love it', 'Send it', 'Striking', 'Not quite', 'Dreamy', 'Unclear']
  function liquid(surface, photo) {
    const gl = surface.getContext('webgl', {
      alpha: true,
      premultipliedAlpha: false,
      antialias: false,
      depth: false,
    })
    if (!gl) return null
    const program = gl.createProgram()
    function shader(type, src) {
      const s = gl.createShader(type)
      gl.shaderSource(s, src)
      gl.compileShader(s)
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s))
      gl.attachShader(program, s)
      gl.deleteShader(s)
    }
    shader(
      gl.VERTEX_SHADER,
      `attribute vec2 v;varying vec2 point;
  void main(){point=vec2((v.x+1.)*50.,(1.-v.y)*39.);gl_Position=vec4(v,0.,1.);}`,
    )
    shader(
      gl.FRAGMENT_SHADER,
      `precision highp float;
    varying vec2 point;
    uniform vec3 balls[6],drop;
    uniform float clock,focus;
    uniform sampler2D photo;
    vec3 spectrum(float h){
      return .55+.46*cos(6.2831853*(h+vec3(0.,.6667,.3333)));
    }
    void main(){
      float dist=200.,hue=0.;
      vec3 b=balls[0];
      for(int i=0;i<6;i++){
        vec3 cur=balls[i];float d=length(point-cur.xy)-cur.z;
        if(d<dist){dist=d;b=cur;float k=float(i);
          hue=k<.5?.925:k<1.5?.55:k<2.5?.732:k<3.5?.405:k<4.5?.635:.061;
        }
      }
      vec2 q=point-b.xy;
      vec2 normal=q/max(.001,length(q));
      if(focus>-.5 && drop.z>0.01){
        vec2 diff=point-drop.xy;
        float d=length(diff)-drop.z;
        float bridge=3.7*min(1.,drop.z);
        float t=clamp(.5+.5*(dist-d)/bridge,0.,1.);
        dist=mix(dist,d,t)-bridge*t*(1.-t);
        normal=mix(normal,diff/max(.001,length(diff)),t);
      }
      if(dist>.17||b.z<.02)discard;
      float R=max(b.z,.1);
      float edge=clamp(1.+dist/R,0.,1.);
      float z=sqrt(max(0.,1.-edge*edge));
      vec2 uv=q/R;
      vec2 p=uv/(.48+z)+hue*4.;
      float t=clock*.66+hue*12.;
      for(int i=0;i<3;i++)p+=.35*sin(3.1*p.yx+vec2(t,-t*.75)+float(i)*.83);
      float l=.5+.5*sin(p.y*4.+sin(p.x*3.+t)*1.5+t);
      float w=.5+.5*sin(p.x*4.2-t*.86+cos(p.y*3.6));
      vec3 ribbon=spectrum(hue+.09*sin(p.x*2.+t)+.42*smoothstep(.64,.99,l)*w);
      vec3 color=mix(spectrum(hue),ribbon,.88)*(.43+.52*l+.19*w);
      vec2 coord=(b.xy+normal*edge*R*(1.85-z*3.5))/vec2(100.,78.);
      coord.y=(coord.y-.5)*.59+.5;
      vec3 bg=texture2D(photo,coord).rgb;
      color=mix(color,bg,.16+.21*edge);
      float spec=pow(max(0.,dot(vec3(normal*edge,z),normalize(vec3(-.45,-.69,.52)))),38.);
      float rim=exp(-abs(dist+.18)*4.5);
      color+=spec*.57+rim*vec3(.72,.79,1.)+pow(edge,6.)*.13;
      color+=.25*pow(max(0.,dot(normal,vec2(.49,.87))),6.)*smoothstep(.57,.96,edge);
      gl_FragColor=vec4(color,1.-smoothstep(-.11,.12,dist));
    }`,
    )
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program))
    gl.useProgram(program)
    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(program, 'v')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    const u = (k) => gl.getUniformLocation(program, k),
      clock = u('clock'),
      balls = u('balls[0]'),
      drop = u('drop'),
      focus = u('focus')
    const tex = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
      gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE)
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      1,
      1,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      new Uint8Array([85, 95, 125, 255]),
    )
    const upload = () => {
      if (photo.naturalWidth) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, photo)
    }
    if (photo.complete) upload()
    else photo.onload = upload
    return {
      draw(t, data, i, x, y, r) {
        gl.uniform1f(clock, t)
        gl.uniform3fv(balls, data)
        gl.uniform1f(focus, i)
        gl.uniform3f(drop, x, y, r)
        gl.drawArrays(gl.TRIANGLES, 0, 3)
      },
      destroy() {
        photo.onload = null
        gl.deleteTexture(tex)
        gl.deleteProgram(program)
        gl.deleteBuffer(buffer)
      },
    }
  }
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
  :host{display:block;width:min(100%,500px);container-type:inline-size;font:500 14px/1.1 "Inter Tight",system-ui,sans-serif}
  main{position:relative;aspect-ratio:100/78;isolation:isolate;border-radius:5cqw;overflow:hidden;user-select:none;touch-action:manipulation;background:#28252e}
  img,canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;object-fit:cover}
  img{filter:brightness(.84) saturate(1.25)}
  main::before{content:"";position:absolute;inset:0;background:linear-gradient(145deg,#110e3112,#3f16451c);z-index:0}
  button{padding:0;border:0;position:absolute;left:0;top:0;display:grid;place-items:center;cursor:pointer;border-radius:50%;background:transparent;color:#fff;-webkit-tap-highlight-color:transparent;will-change:transform}
  button:enabled:active{scale:1}
  .ball{width:14cqw;height:14cqw;transform-origin:center}
  svg{width:48%;height:48%;pointer-events:none;stroke-width:1.5;filter:drop-shadow(0 .45cqw .65cqw #10052d60);fill:#fff9;stroke:#fffe}
  .hub{width:22cqw;height:22cqw;background:linear-gradient(150deg,#2020353d,#10112787);backdrop-filter:blur(11px);box-shadow:inset 0 1px 1px #fff9,inset 0 -1px 2px #ffffff73,0 1cqw 2cqw #12153324;font:inherit;font-size:3cqw;white-space:nowrap}
  .hub svg{width:55%;height:55%;fill:#fffe}
  .fallback .ball{background:radial-gradient(ellipse at 25% 12%,#ffffffd9,transparent 25%),conic-gradient(from 30deg,var(--t),#ffd2ad,var(--t),#7892ff,var(--t));box-shadow:inset 0 0 1cqw #fffa,0 1cqw 2cqw #0002}
  .hub.marked{background:none;box-shadow:none;backdrop-filter:none}
  .hub:focus-visible,.ball:focus-visible{outline:2px solid white}
  </style><main class="surface"><img alt="" draggable="false" src="media/petal.jpg"><canvas width="650" height="507"></canvas><button class="hub" aria-expanded="true" aria-label="收起回应"></button>${symbols.map((svg, i) => '<button class="ball" style="--t:hsl(' + [336, 202, 266, 151, 229, 18][i] + ' 94% 61%)" aria-label="' + labels[i] + '">' + svg + '</button>').join('')}</main>`
        const box = root.querySelector('main'),
          canvas = root.querySelector('canvas'),
          hub = root.querySelector('.hub'),
          balls = Array.from(root.querySelectorAll('.ball'))
        let renderer
        try {
          renderer = liquid(canvas, root.querySelector('img'))
        } catch (e) {
          console.warn(e.message)
        }
        box.classList.toggle('fallback', !renderer)
        const quiet = matchMedia('(prefers-reduced-motion:reduce)').matches
        const data = new Float32Array(18),
          hover = new Float32Array(6)
        let selected = 0,
          open = true,
          hot = -1,
          progress = quiet ? 1 : 0,
          pointer = null,
          visible = false,
          raf,
          last = 0,
          ready = false
        let extra = 0,
          lx = 50,
          ly = 39,
          link = -1
        function label(i) {
          if (hot === i && ready) return
          hot = i
          ready = true
          if (i >= 0) {
            link = i
            hub.textContent = labels[i]
          } else
            hub.innerHTML = open
              ? '<svg aria-hidden="true" class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M5 12h14" /> <path d="M12 5v14" /> </svg>'
              : symbols[selected]
          if (open && i < 0) hub.firstChild.style.rotate = '45deg'
          hub.setAttribute('aria-label', open ? '收起回应' : '选择回应 · ' + labels[selected])
          hub.setAttribute('aria-expanded', open)
        }
        const clamp = (v) => Math.max(0, Math.min(1, v))
        function render(now) {
          raf = 0
          if (!visible) return
          const dt = Math.min(0.035, (now - last || 16) / 1000)
          last = now
          progress = quiet ? Number(open) : clamp(progress + ((open ? 1 : -1) * dt) / 0.48)
          const s = progress * progress * (3 - 2 * progress),
            cx = 91 - 41 * s,
            cy = 69 - 30 * s
          hub.style.transform =
            'translate(' + (cx - 11) + 'cqw,' + (cy - 11) + 'cqw) scale(' + (s * 0.5 + 0.5) + ')'
          hub.classList.toggle('marked', !!renderer && progress === 0)
          let moving = false
          for (let i = 0; i < 6; i++) {
            const a = -Math.PI / 2 + (i * Math.PI) / 3
            const goal = i === hot && open ? 1 : 0
            hover[i] += (goal - hover[i]) * (quiet ? 1 : 1 - Math.exp(-dt * 19))
            if (Math.abs(hover[i] - goal) > 0.002) moving = true
            const spread = s * (26 + 2 * hover[i]),
              x = cx + Math.cos(a) * spread,
              y = cy + Math.sin(a) * spread
            const r = (6.95 + 1.58 * hover[i]) * s + (i === selected ? 5.55 * (1 - s) : 0)
            data[i * 3] = x
            data[i * 3 + 1] = y
            data[i * 3 + 2] = r
            const b = balls[i]
            b.style.transform = 'translate(' + (x - 7) + 'cqw,' + (y - 7) + 'cqw) scale(' + r / 7 + ')'
            b.style.opacity = i === selected ? clamp(s * 3) : clamp((s - 0.25) * 2)
          }
          const show = pointer && hot >= 0 && progress > 0.95 && !quiet
          extra += ((show ? 3 : 0) - extra) * (1 - Math.exp(-dt * 23))
          if (show) {
            const x = data[3 * hot],
              y = data[3 * hot + 1],
              dx = pointer[0] - x,
              dy = pointer[1] - y
            const factor = Math.min(1.22, 11.1 / Math.max(1, Math.hypot(dx, dy)))
            lx = x + dx * factor
            ly = y + dy * factor
          }
          renderer?.draw(quiet ? 0 : now * 0.001, data, link, lx, ly, extra)
          if (!quiet && ((open && renderer) || progress !== Number(open) || moving || extra > 0.01))
            raf = requestAnimationFrame(render)
        }
        function wake() {
          if (visible && !raf) raf = requestAnimationFrame(render)
        }
        function toggle(value) {
          open = value
          ready = false
          pointer = null
          label(-1)
          for (const b of balls) b.inert = !open
          if (!open) hub.focus({ preventScroll: true })
          wake()
        }
        hub.onclick = () => toggle(!open)
        balls.forEach((b, i) => {
          b.onfocus = () => {
            if (open) {
              label(i)
              wake()
            }
          }
          b.onblur = () => {
            if (!pointer) {
              label(-1)
              wake()
            }
          }
          b.onclick = () => {
            selected = i
            toggle(false)
            this.dispatchEvent(
              new CustomEvent('change', {
                detail: { value: labels[i] },
                bubbles: true,
                composed: true,
              }),
            )
          }
        })
        box.onpointermove = (e) => {
          if (!open || progress < 0.95) return
          const r = box.getBoundingClientRect()
          pointer = [((e.clientX - r.left) * 100) / r.width, ((e.clientY - r.top) * 78) / r.height]
          let near = -1,
            best = 12.2
          for (let i = 0; i < 6; i++) {
            const d = Math.hypot(data[i * 3] - pointer[0], data[i * 3 + 1] - pointer[1])
            if (d < best) {
              best = d
              near = i
            }
          }
          label(near)
          wake()
        }
        box.onclick = (e) => {
          if ((e.target === canvas || e.target === box) && open && hot >= 0 && pointer)
            balls[hot].click()
        }
        box.onpointerleave = () => {
          pointer = null
          label(-1)
          wake()
        }
        box.onkeydown = (e) => {
          if (e.key === 'Escape' && open) {
            e.stopPropagation()
            toggle(false)
          }
        }
        canvas.onwebglcontextlost = (e) => {
          e.preventDefault()
          renderer = null
          box.classList.add('fallback')
          wake()
        }
        canvas.onwebglcontextrestored = () => {
          renderer = liquid(canvas, root.querySelector('img'))
          box.classList.toggle('fallback', !renderer)
          wake()
        }
        const obs = new IntersectionObserver(([v]) => {
          visible = v.isIntersecting
          if (visible) wake()
        })
        label(-1)
        obs.observe(box)
        this.stop = () => {
          canvas.onwebglcontextlost = canvas.onwebglcontextrestored = null
          obs.disconnect()
          cancelAnimationFrame(raf)
          renderer?.destroy()
        }
      }
    },
  )
})()

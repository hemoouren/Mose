(() => {
  const tag = 'motion-venue-map'
  if (customElements.get(tag)) return
  const template = document.createElement('template')
  template.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
  :host{display:block;max-width:100%;width:min(100%,var(--card-width,370px));min-width:0;container-type:inline-size;color-scheme:light;text-align:left;vertical-align:middle;font:400 clamp(12px,4cqw,16px)/1.35 "Inter Tight",-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC",sans-serif;-webkit-font-smoothing:antialiased;color:#333;letter-spacing:0;font-feature-settings:"ss01","cv11";--ease:cubic-bezier(.22,.85,.21,1);--spring:cubic-bezier(.24,.93,.23,1.09)}
  :host([hidden]),[hidden]{display:none!important}
  *,*:before,*:after{box-sizing:border-box}
  article{position:relative;isolation:isolate;background:white;overflow:hidden;border-radius:7cqw;border:1px solid rgba(102,108,120,.2);user-select:none;-webkit-user-select:none}
  svg{display:block;flex:none}
  button{cursor:pointer;color:inherit;border:0;background:transparent;display:flex;align-items:center;justify-content:center;gap:1.6cqw;padding:0;margin:0;font:inherit;letter-spacing:inherit;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:color .21s,background .26s,scale .24s var(--ease)}
  button:focus-visible{outline:2px solid #3869b8;outline-offset:-3px}
  .row{display:flex;align-items:center;justify-content:space-between;gap:2cqw}
  .name{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;min-width:0}
  b,strong{font-weight:500}
  small{font-size:.85em;color:#72747a;letter-spacing:0}
  output{font-variant-numeric:tabular-nums}
  @media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}

  article{padding:2.4cqw}
  header{margin:2.8cqw 3.6cqw 4.7cqw}
  header b{font-size:5.3cqw;letter-spacing:0}
  header small{white-space:nowrap;display:flex;align-items:center;gap:1.6cqw}
  header svg{width:4.6cqw}
  main{isolation:isolate;position:relative;touch-action:none;border-radius:4.9cqw;background:radial-gradient(#dcdfe2 .65px,transparent .8px) center/3.5cqw 3.5cqw,#f2f3f5}
  main svg{width:100%;overflow:visible}
  .building{transition:translate .39s var(--spring)}
  .building rect{transition:fill .36s var(--ease)}
  .east{fill:#bec5cd}
  .south{fill:#d7dce1}
  .roof{fill:white}
  .selected .building{translate:0 -12px}
  main g[data-room]{cursor:pointer}
  g[data-room]:hover .roof{fill:#e9ebef}
  main g.selected .roof{fill:#37393d}
  .selected .east{fill:#202125}
  .selected .south{fill:#53555a}
  main button{position:absolute;translate:-50% -50%;border-radius:50%;color:#757980;width:8cqw;height:8cqw;touch-action:none;font-size:3.7cqw;font-weight:500;letter-spacing:0;transition:transform .39s var(--spring),background .3s,color .2s}
  main button[aria-pressed=true]{transform:translateY(-3.26cqw);color:white;background:#ffffff17;border:1px solid #fff3}
  main button:active{scale:.92}
  footer{margin:4.5cqw 3.6cqw 2.8cqw;display:flex;align-items:center;gap:3cqw}
  footer img{width:12cqw;height:12cqw;border-radius:3cqw;object-fit:cover}
  footer b{font-size:4.65cqw;letter-spacing:0}
  footer output{display:flex;align-items:center;gap:1.2cqw;margin-left:auto;font-size:3.6cqw;color:#71737a}
  footer svg{width:4.2cqw}
</style>
  <article>
    <header class="row"><b class="name"></b><small><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"> <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" /> <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" /> <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" /> </svg>Level 01</small></header>
    <main>
      <svg viewBox="0 0 348 205" aria-hidden="true">
        <defs><pattern id="light" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="5" height="6" fill="#363e5417"/></pattern></defs>
        <g transform="matrix(.95 .39 -.73 .47 128 18)">
          <rect x="-7" y="-7" width="216" height="156" rx="5" fill="#e5e8ec"/>
          <path d="M-6 63H207M118 -7V149" stroke="white" stroke-width="5" fill="none"/>
        </g>
        <g data-room="0" transform="translate(128 18)">
        <g transform="matrix(.95 .39 -.73 .47 0 0)">
          <rect width="111" height="56" fill="#a3a9b0" opacity=".14" rx="3" transform="translate(4 5)"/>
        </g>
        <g class="building">
          <g transform="matrix(.95 .39 0 1 -40.879999999999995 26.32)">
            <rect width="111" height="23" class="south"/>
            <path d="M5 1V23M106 1V23" stroke="#fff5"/>
            <rect x="44.400000000000006" width="22.200000000000003" y="9" height="14" fill="#1b243959"/>
            <path d="M55.5 9V23" stroke="#fff7"/>
          </g>
          <g transform="matrix(-.73 .47 0 1 105.44999999999999 43.29)">
            <rect width="56" height="23" class="east"/>
            <rect x="6" y="6" width="4" height="11" fill="#171d342c"/><rect x="14" y="6" width="4" height="11" fill="#171d342c"/><rect x="22" y="6" width="4" height="11" fill="#171d342c"/><rect x="30" y="6" width="4" height="11" fill="#171d342c"/><rect x="38" y="6" width="4" height="11" fill="#171d342c"/><rect x="46" y="6" width="4" height="11" fill="#171d342c"/>
          </g>
          <g transform="matrix(.95 .39 -.73 .47 0 0)">
            <rect width="111" height="56" class="roof" stroke="#c8ced31f" stroke-width="1.5"/>
            <rect x="3" y="3" width="105" height="50" fill="none" stroke="#35425716" stroke-width="1.2"/>
            <rect x="7" y="6" width="97" height="6" fill="url(#light)"/><rect x="7" y="44" width="97" height="6" fill="url(#light)"/>
          </g>
        </g></g>
<g data-room="1" transform="translate(245.8 66.36)">
        <g transform="matrix(.95 .39 -.73 .47 0 0)">
          <rect width="78" height="56" fill="#a3a9b0" opacity=".14" rx="3" transform="translate(4 5)"/>
        </g>
        <g class="building">
          <g transform="matrix(.95 .39 0 1 -40.879999999999995 26.32)">
            <rect width="78" height="23" class="south"/>
            <path d="M5 1V23M73 1V23" stroke="#fff5"/>
            <rect x="31.200000000000003" width="15.600000000000001" y="9" height="14" fill="#1b243959"/>
            <path d="M39 9V23" stroke="#fff7"/>
          </g>
          <g transform="matrix(-.73 .47 0 1 74.1 30.42)">
            <rect width="56" height="23" class="east"/>
            <rect x="6" y="6" width="4" height="11" fill="#171d342c"/><rect x="14" y="6" width="4" height="11" fill="#171d342c"/><rect x="22" y="6" width="4" height="11" fill="#171d342c"/><rect x="30" y="6" width="4" height="11" fill="#171d342c"/><rect x="38" y="6" width="4" height="11" fill="#171d342c"/><rect x="46" y="6" width="4" height="11" fill="#171d342c"/>
          </g>
          <g transform="matrix(.95 .39 -.73 .47 0 0)">
            <rect width="78" height="56" class="roof" stroke="#c8ced31f" stroke-width="1.5"/>
            <rect x="3" y="3" width="72" height="50" fill="none" stroke="#35425716" stroke-width="1.2"/>
            <rect x="7" y="6" width="64" height="6" fill="url(#light)"/><rect x="7" y="44" width="64" height="6" fill="url(#light)"/>
          </g>
        </g></g>
<g data-room="3" transform="translate(76.9 50.9)">
        <g transform="matrix(.95 .39 -.73 .47 0 0)">
          <rect width="111" height="72" fill="#a3a9b0" opacity=".14" rx="3" transform="translate(4 5)"/>
        </g>
        <g class="building">
          <g transform="matrix(.95 .39 0 1 -52.56 33.839999999999996)">
            <rect width="111" height="23" class="south"/>
            <path d="M5 1V23M106 1V23" stroke="#fff5"/>
            <rect x="44.400000000000006" width="22.200000000000003" y="9" height="14" fill="#1b243959"/>
            <path d="M55.5 9V23" stroke="#fff7"/>
          </g>
          <g transform="matrix(-.73 .47 0 1 105.44999999999999 43.29)">
            <rect width="72" height="23" class="east"/>
            <rect x="6" y="6" width="4" height="11" fill="#171d342c"/><rect x="14" y="6" width="4" height="11" fill="#171d342c"/><rect x="22" y="6" width="4" height="11" fill="#171d342c"/><rect x="30" y="6" width="4" height="11" fill="#171d342c"/><rect x="38" y="6" width="4" height="11" fill="#171d342c"/><rect x="46" y="6" width="4" height="11" fill="#171d342c"/><rect x="54" y="6" width="4" height="11" fill="#171d342c"/><rect x="62" y="6" width="4" height="11" fill="#171d342c"/>
          </g>
          <g transform="matrix(.95 .39 -.73 .47 0 0)">
            <rect width="111" height="72" class="roof" stroke="#c8ced31f" stroke-width="1.5"/>
            <rect x="3" y="3" width="105" height="66" fill="none" stroke="#35425716" stroke-width="1.2"/>
            <rect x="7" y="6" width="97" height="6" fill="url(#light)"/><rect x="7" y="60" width="97" height="6" fill="url(#light)"/>
          </g>
        </g></g>
<g data-room="2" transform="translate(194.70000000000002 99.25999999999999)">
        <g transform="matrix(.95 .39 -.73 .47 0 0)">
          <rect width="78" height="72" fill="#a3a9b0" opacity=".14" rx="3" transform="translate(4 5)"/>
        </g>
        <g class="building">
          <g transform="matrix(.95 .39 0 1 -52.56 33.839999999999996)">
            <rect width="78" height="23" class="south"/>
            <path d="M5 1V23M73 1V23" stroke="#fff5"/>
            <rect x="31.200000000000003" width="15.600000000000001" y="9" height="14" fill="#1b243959"/>
            <path d="M39 9V23" stroke="#fff7"/>
          </g>
          <g transform="matrix(-.73 .47 0 1 74.1 30.42)">
            <rect width="72" height="23" class="east"/>
            <rect x="6" y="6" width="4" height="11" fill="#171d342c"/><rect x="14" y="6" width="4" height="11" fill="#171d342c"/><rect x="22" y="6" width="4" height="11" fill="#171d342c"/><rect x="30" y="6" width="4" height="11" fill="#171d342c"/><rect x="38" y="6" width="4" height="11" fill="#171d342c"/><rect x="46" y="6" width="4" height="11" fill="#171d342c"/><rect x="54" y="6" width="4" height="11" fill="#171d342c"/><rect x="62" y="6" width="4" height="11" fill="#171d342c"/>
          </g>
          <g transform="matrix(.95 .39 -.73 .47 0 0)">
            <rect width="78" height="72" class="roof" stroke="#c8ced31f" stroke-width="1.5"/>
            <rect x="3" y="3" width="72" height="66" fill="none" stroke="#35425716" stroke-width="1.2"/>
            <rect x="7" y="6" width="64" height="6" fill="url(#light)"/><rect x="7" y="60" width="64" height="6" fill="url(#light)"/>
          </g>
        </g></g>
      </svg>
      <button type="button" data-room="0" style="left:46.05890804597701%;top:25.758536585365853%" aria-label="Living Matter">01</button>
<button type="button" data-room="1" style="left:75.40517241379311%;top:46.20975609756098%" aria-label="After Rain">02</button>
<button type="button" data-room="2" style="left:59.04310344827587%;top:64.09268292682927%" aria-label="Blue Hour">03</button>
<button type="button" data-room="3" style="left:29.69683908045977%;top:43.64146341463415%" aria-label="Arc Studies">04</button>
    </main>
    <footer aria-live="polite">
      <img alt="" draggable="false"><b></b>
      <output><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.7"> <circle cx="12" cy="12" r="10" /> <path d="M12 6v6l4 2" /> </svg><span></span></output>
    </footer>
  </article>`

  customElements.define(tag, class extends HTMLElement {
    static observedAttributes = ["venue"]
    constructor() {
      super()
      const root = this.attachShadow({mode:'open'})
      // Focus stays on the control during drag. Only keyboard navigation needs a ring.
      const keyboard = () => this.removeAttribute('data-mk-pointer');
      this.addEventListener('pointerdown', () => {
        this.setAttribute('data-mk-pointer', '');
      }, true);
      this.addEventListener('keydown', event => {
        if (/^(Tab|Arrow|Home|End|Page)/.test(event.key)) keyboard();
      }, true);
      this.addEventListener('blur', keyboard);
      root.append(template.content.cloneNode(true))
      const $ = selector => root.querySelector(selector)
      const all = selector => Array.from(root.querySelectorAll(selector))
      const attr = (name,fallback) => this.getAttribute(name)?.trim() || fallback
      const reduced = matchMedia('(prefers-reduced-motion: reduce)')
      const emit = detail => this.dispatchEvent(new CustomEvent('room-select',{detail,bubbles:true,composed:true}))
      const appear = (node,distance=5,delay=0) => {
        if (reduced.matches) return
        node.getAnimations().filter(a=>a.id==='mk-reveal').forEach(a=>a.cancel())
        node.animate([{opacity:.16,transform:'translateY('+distance+'px)'},{opacity:1,transform:'none'}],
          {id:'mk-reveal',duration:315,delay,fill:'backwards',easing:'cubic-bezier(.2,.8,.2,1)'})
      }
      // A pointer previews values while dragging, then commits once on release.
      const scrub = (items,control,choose,initial=0,locate) => {
        let selected=initial,shown=initial,drag
        const pick=(index,commit=false)=>{
          if(index<0||index>=items.length)return
          if(commit)selected=index
          if(shown!==index||commit)choose(index,commit,shown!==index)
          shown=index
        }
        const at=e=>{
          if(locate)return locate(e.clientX,e.clientY)
          const r=control.getBoundingClientRect()
          return Math.max(0,Math.min(items.length-1,Math.floor((e.clientX-r.left)*items.length/r.width)))
        }
        items.forEach((btn,i)=>{
          btn.onclick=e=>{if(!e.detail||!control.contains(btn))pick(i,true)}
          btn.onkeydown=e=>{
            const offset={ArrowLeft:-1,ArrowRight:1,ArrowUp:-1,ArrowDown:1}[e.key]
            if(!offset)return
            e.preventDefault()
            const next=(i+offset+items.length)%items.length
            items[next].focus({preventScroll:true})
            pick(next,true)
          }
        })
        control.onpointerdown=e=>{
          if(!e.isPrimary||e.button!==0)return
          drag=e.pointerId
          control.setPointerCapture(drag)
          pick(at(e))
        }
        control.onpointermove=e=>{if(drag===e.pointerId)pick(at(e))}
        control.onpointerup=e=>{
          if(drag!==e.pointerId)return
          drag=undefined
          const atRelease=at(e)
          pick(atRelease<0?shown:atRelease,true)
        }
        control.onpointercancel=control.onlostpointercapture=e=>{
          if(drag!==e.pointerId)return
          drag=undefined
          pick(selected)
        }
        choose(initial,false,false)
      }
      this.sync=()=>{$('.name').textContent=attr('venue','Gallery East')}
      const photos=['media/cover.webp','media/alpine.webp','media/coast.webp','media/mono.webp']
      // Paint 03 in front of 04 while keeping keyboard and exhibit order numerical.
      const buttons=all('button')
      const rooms=buttons.map(button=>$('main g[data-room="'+button.dataset.room+'"]'))
      const image=$('img'),name=$('footer b'),duration=$('output span')
      scrub(buttons,$('main'),(i,commit,changed)=>{
        const exhibit=buttons[i].getAttribute('aria-label'),minutes=[24,8,12,10][i]
        if(changed||!image.hasAttribute('src')){
          rooms.forEach((el,j)=>el.classList.toggle('selected',i===j))
          buttons.forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)))
          image.src=photos[i]
          name.textContent=exhibit
          duration.textContent=minutes+' min'
          if(changed){appear(image,3);appear(name,6,24);appear(duration,3,52)}
        }
        if(commit)emit({venue:$('.name').textContent,room:i+1,exhibit,minutes})
      },0,(x,y)=>{
        const node=root.elementFromPoint?.(x,y)?.closest('[data-room]')
        if(node)return Number(node.dataset.room)
        let best=Infinity,id=0
        buttons.forEach((button,i)=>{
          const r=button.getBoundingClientRect()
          const distance=Math.hypot(r.x+r.width/2-x,r.y+r.height/2-y)
          if(distance<best){best=distance;id=i}
        })
        return id
      })
    }
    connectedCallback(){this.sync()}
    attributeChangedCallback(){this.sync()}
  })
})()

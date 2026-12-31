(() => {
  const tag = 'motion-gate-pass'
  if (customElements.get(tag)) return
  const template = document.createElement('template')
  template.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
  :host{display:block;max-width:100%;width:min(100%,var(--card-width,370px));min-width:0;container-type:inline-size;color-scheme:light;text-align:left;vertical-align:middle;font:400 clamp(12px,4cqw,16px)/1.35 "Inter Tight",-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC",sans-serif;-webkit-font-smoothing:antialiased;color:#16171a;letter-spacing:0;font-feature-settings:"ss01","cv11";--ease:cubic-bezier(.22,.85,.21,1);--spring:cubic-bezier(.24,.93,.23,1.09)}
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

  article{--p:0;--joint:55cqw;mask:radial-gradient(circle at 0 var(--joint),transparent 2.6cqw,black calc(2.6cqw + 1px)) intersect,radial-gradient(circle at 100% var(--joint),transparent 2.6cqw,black calc(2.6cqw + 1px));border:0;border-radius:5.8cqw}
  header{display:flex;align-items:center;gap:1.8cqw;font-size:4.3cqw}
  header svg{width:6cqw;height:6cqw}
  header span{margin-left:auto;color:#505962}
  main{position:relative;height:var(--joint);padding:5.5cqw 6cqw 4.6cqw;display:flex;flex-direction:column;justify-content:space-between;background:linear-gradient(153deg,#e8f0fa,#f0f5fb 55%,#dfeaf4)}
  .route{display:flex;align-items:center;gap:4cqw}
  .route b{display:block;font-size:10.8cqw;line-height:1.05;font-weight:500;letter-spacing:0}
  .route div:last-child{text-align:right}
  .route span{font-size:3.45cqw;color:#56616e}
  .route svg{flex:1;min-width:0;margin-bottom:4cqw;overflow:visible}
  .info{margin-top:.4cqw}
  .info small{display:block;font-size:3.3cqw;color:#626c75}
  .info b{font-size:4.4cqw;letter-spacing:0;line-height:1.5}
  .info div:last-child{text-align:right}
  .fold{position:relative;height:calc(32cqw * var(--p));overflow:hidden}
  .stub{position:absolute;bottom:0;left:6cqw;right:6cqw;transform-origin:50% 100%;transform:perspective(450px) rotateX(calc(68deg * (1 - var(--p))));opacity:var(--p)}
  .stub span{display:block;margin:0 0 4cqw;font-size:4.5cqw}
  .stub svg{height:13cqw;width:100%}
  button{display:flex;width:100%;justify-content:space-between;padding:0 6cqw;height:max(17cqw,44px);touch-action:pan-x;font-size:3.9cqw;font-weight:400;border-radius:4cqw}
  button svg{width:5cqw;rotate:calc(180deg * var(--p));color:#75787d}
  .seam{z-index:1;translate:0 -1px}
  .nub{position:absolute;left:50%;bottom:2.2cqw;translate:-50% 0;width:9cqw;height:3px;border-radius:4px;background:#14172022}
  button:hover .nub{background:#14172044}

  .seam{position:relative;height:2px;margin:0 5cqw;background:repeating-linear-gradient(to right,rgba(0,0,0,.19) 0 5px,transparent 5px 10px) center/100% 1px no-repeat}
  .serial{font-size:3.3cqw;font-weight:400;font-variant-numeric:tabular-nums;letter-spacing:0}
</style>
  <article>
    <main>
      <header>
        <svg viewBox="0 0 25 21" fill="none" stroke="#ff6039" stroke-width="2" aria-hidden="true"> <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2" /> </svg>
        <b>Nova Air</b><span class="serial">NV 046</span>
      </header>
      <div class="route">
        <div><b>HND</b><span>Tokyo</span></div>
        <svg viewBox="0 0 130 35" aria-hidden="true">
          <path class="arc" d="M5 27Q65 -10 125 27" fill="none" stroke="#8693a1" stroke-dasharray="3 3" stroke-width="1.2"/>
          <path class="path" d="M5 27Q65 -10 125 27" fill="none" stroke="#34465a" stroke-width="1.4" pathLength="1" stroke-dasharray="1"/>
          <circle cx="5" cy="27" r="2.5" fill="#29333f"/><circle cx="125" cy="27" r="2.5" fill="#8393a4"/>
          <g class="plane" transform="translate(65 8.5)"><g transform="rotate(45) scale(.82) translate(-12,-12)" fill="#1d2832" stroke="#fff" stroke-width="1"> <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2" /> </g></g>
        </svg>
        <div><b>ICN</b><span>Seoul</span></div>
      </div>
      <div class="row info">
        <div><small>Date</small><b>16 Nov</b></div>
        <div><small>Boarding</small><b>10:35</b></div>
        <div><small>Gate</small><b>41</b></div>
        <div><small>Seat</small><b>2A</b></div>
      </div>
    </main>
    <div class="seam"></div>
    <footer id="details" class="fold" inert><div class="stub">
      <span class="name"></span><svg viewBox="0 0 294 42" preserveAspectRatio="none" aria-hidden="true"><path class="barcode" fill="currentColor"/></svg>
    </div></footer>
    <button type="button" aria-controls="details" aria-expanded="false">Boarding pass<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"> <path d="m6 9 6 6 6-6" /> </svg><i class="nub"></i></button>
  </article>`

  customElements.define(tag, class extends HTMLElement {
    static observedAttributes = ["passenger"]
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
      const emit = detail => this.dispatchEvent(new CustomEvent('pass-toggle',{detail,bubbles:true,composed:true}))
      const appear = (node,distance=5,delay=0) => {
        if (reduced.matches) return
        node.getAnimations().filter(a=>a.id==='mk-reveal').forEach(a=>a.cancel())
        node.animate([{opacity:.16,transform:'translateY('+distance+'px)'},{opacity:1,transform:'none'}],
          {id:'mk-reveal',duration:315,delay,fill:'backwards',easing:'cubic-bezier(.2,.8,.2,1)'})
      }
      const barcode=$('.barcode')
      const bars=[]
      let cursor=0,seed=97294
      while(cursor<290){
        seed=(seed*16807)%2147483647
        const w=1+(seed%4)
        bars.push('M'+cursor+' 0h'+w+'v42h-'+w+'z')
        cursor+=w+1+(seed%3)
      }
      barcode.setAttribute('d',bars.join(''))
      const panel=$('article'),btn=$('button'),plane=$('.plane')
      let drag,progress=0,open=false,frame,skip=false
      this.sync=()=>{$('.name').textContent=attr('passenger','Casey Lin')}
      const paint=p=>{
        progress=p
        panel.style.setProperty('--p',p)
        const t=.4+.45*p
        $('.path').style.strokeDashoffset=1-t
        plane.setAttribute('transform','translate('+(5+t*120)+' '+(27-74*t*(1-t))+') rotate('+(Math.atan((148*t-74)/120)*180/Math.PI)+')')
      }
      const settle=next=>{
        cancelAnimationFrame(frame)
        const from=progress,target=Number(next),start=performance.now()
        const tick=now=>{
          const f=reduced.matches||!this.isConnected?1:Math.min(1,Math.max(0,(now-start)/435))
          paint(target+(from-target)*Math.pow(1-f,4))
          if(f<1)frame=requestAnimationFrame(tick)
        }
        tick(start)
        if(next===open)return
        open=next
        btn.setAttribute('aria-expanded',open)
        $('footer').inert=!open
        if(open)appear($('.name'),-4,105)
        emit({expanded:open,passenger:$('.name').textContent})
      }
      btn.onpointerdown=e=>{
        if(!e.isPrimary||e.button!==0)return
        cancelAnimationFrame(frame)
        skip=false
        drag={id:e.pointerId,y:e.clientY,t:e.timeStamp,p:progress}
        btn.setPointerCapture(e.pointerId)
      }
      btn.onpointermove=e=>{
        if(drag?.id!==e.pointerId)return
        const dy=e.clientY-drag.y
        if(!skip&&Math.abs(dy)<4)return
        skip=true
        paint(Math.max(0,Math.min(1,drag.p+dy/(panel.clientWidth*.24))))
      }
      btn.onpointerup=e=>{
        if(drag?.id!==e.pointerId)return
        const v=(e.clientY-drag.y)/Math.max(1,e.timeStamp-drag.t)
        drag=null
        if(skip)settle(Math.abs(v)>.38?v>0:progress>=.5)
      }
      btn.onpointercancel=btn.onlostpointercapture=e=>{if(drag?.id===e.pointerId){drag=null;settle(open)}}
      btn.onclick=e=>{if(!e.detail||!skip)settle(!open);skip=false}
      paint(0)
    }
    connectedCallback(){this.sync()}
    attributeChangedCallback(){this.sync()}
  })
})()

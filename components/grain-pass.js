(() => {
  const tag = 'motion-grain-pass'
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

  :host{--card-width:294px}
  article{--joint:98cqw;mask:radial-gradient(circle at 0 var(--joint),transparent 3.2cqw,black calc(3.2cqw + 1px)) intersect,radial-gradient(circle at 100% var(--joint),transparent 3.2cqw,black calc(3.2cqw + 1px));background:#ffda61;border:0;border-radius:5.8cqw}
  section{position:relative;isolation:isolate;height:78cqw;color:white;overflow:hidden;background:#302e2e}
  img{width:100%;height:100%;object-fit:cover;position:absolute;inset:0;z-index:-2;object-position:50% 41%;transition:scale .7s var(--ease)}
  section:before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(transparent 28%,#0002 45%,#000b)}
  article:after{content:"";position:absolute;pointer-events:none;inset:0;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.84' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Cpath filter='url(%23n)' opacity='.22' d='M0 0H128V128H0z'/%3E%3C/svg%3E");mix-blend-mode:multiply}
  article:hover img{scale:1.045}
  h2{font-size:17cqw;letter-spacing:0;line-height:1;font-weight:500;margin:0;position:absolute;bottom:5cqw;left:5cqw;right:5cqw;max-height:64cqw;overflow:hidden;overflow-wrap:anywhere;text-wrap:balance}
  header{height:20cqw;padding:0 6cqw;font-size:4.6cqw}
  output{min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
  header b{white-space:nowrap}
  button{position:relative;width:100%;height:25cqw;touch-action:pan-y;overflow:hidden;perspective:550px;border-radius:0 0 5.8cqw 5.8cqw}
  button b{display:flex;align-items:center;gap:1.4cqw;font-size:5cqw;letter-spacing:0;rotate:-4deg;color:#422908;border:1.5px solid #422b2233;padding:1.3cqw 3cqw;border-radius:2cqw;opacity:0;scale:1.26;transition:opacity .23s,scale .34s var(--spring)}
  button b svg{width:5.3cqw}
  button[aria-pressed=true] b{opacity:.9;scale:1;transition-delay:.09s}
  aside{position:absolute;inset:0;transform-origin:100% 0;will-change:transform;transition:transform .52s cubic-bezier(.17,.88,.24,1.05);background:white;padding:0 6cqw;cursor:grab}
  aside:after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(96deg,#1113,#fff0 24%,#1111 35%,#fff0 62%);opacity:var(--curl,0)}
  aside svg:first-child{height:12cqw;width:62%}
  aside svg:last-child{height:11cqw;width:11cqw;background:#f4f4f3;padding:2cqw;border-radius:50%;transition:translate .23s var(--ease)}
  button:hover aside svg:last-child{translate:2px 0}
  aside:active{cursor:grabbing}
  [aria-pressed=true] aside{transform:translateX(122%) rotate(-12deg);transition:transform .39s cubic-bezier(.32,.12,.24,1)}
  .seam{position:absolute!important;left:0;right:0;top:calc(var(--joint) - 1px);pointer-events:none}

  .seam{position:relative;height:2px;margin:0 5cqw;background:repeating-linear-gradient(to right,rgba(0,0,0,.19) 0 5px,transparent 5px 10px) center/100% 1px no-repeat}
  .serial{font-size:3.3cqw;font-weight:400;font-variant-numeric:tabular-nums;letter-spacing:0}
:host{position:relative;overflow:visible}
  canvas{position:absolute;left:-30%;top:-48%;width:160%;height:153%;pointer-events:none;z-index:3}
</style>
  <article>
    <section><img alt="" draggable="false"><h2></h2></section>
    <header class="row"><b>Admit one</b><output></output></header>
    <button type="button" aria-label="Check ticket" aria-pressed="false">
      <b><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"> <path d="M20 6 9 17l-5-5" /> </svg>CHECKED IN</b>
      <aside class="row"><svg viewBox="0 0 294 42" preserveAspectRatio="none" aria-hidden="true"><path class="barcode" fill="currentColor"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"> <path d="M5 12h14" /> <path d="m12 5 7 7-7 7" /> </svg></aside>
    </button>
    <div class="seam"></div>
  </article><canvas aria-hidden="true"></canvas>`

  customElements.define(tag, class extends HTMLElement {
    static observedAttributes = ["title","seat"]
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
      const emit = detail => this.dispatchEvent(new CustomEvent('admit-change',{detail,bubbles:true,composed:true}))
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
      $('img').src='media/mono.webp'
      const btn=$('button'),strip=$('aside')
      let drag,used=false,skip=false
      this.sync=()=>{
        const title=attr('title','ORBIT 26')
        $('h2').textContent=title
        $('h2').style.fontSize=Math.max(6,Math.min(17,157/[...title].length))+'cqw'
        $('output').textContent=attr('seat','A · 08')
      }
      const ticket=$('article'),canvas=$('canvas')
      const restore=()=>{
        used=false;btn.setAttribute('aria-pressed','false');btn.setAttribute('aria-label','Check ticket')
        ticket.style.cssText='';canvas.width=1;drag=null;skip=false
        if(!reduced.matches)ticket.animate([{opacity:0,transform:'translateY(12px) scale(.91)',filter:'blur(5px)'},{opacity:1,transform:'none',filter:'blur(0px)'}],{duration:500,easing:'cubic-bezier(.2,.84,.25,1)'})
        emit({used:false,seat:$('output').textContent})
      }
      const scatter=()=>{
        if(reduced.matches){restore();return}
        const w=ticket.offsetWidth,h=ticket.offsetHeight
        canvas.width=Math.round(w*1.6)*2;canvas.height=Math.round(h*1.53)*2
        const c=canvas.getContext('2d'),sample=document.createElement('canvas')
        sample.width=w;sample.height=h
        const g=sample.getContext('2d'),img=$('img'),mh=w*.78
        g.fillStyle='#ffda61';g.fillRect(0,0,w,h)
        if(img.naturalWidth){
          const scale=Math.max(w/img.naturalWidth,mh/img.naturalHeight),iw=img.naturalWidth*scale,ih=img.naturalHeight*scale
          g.save();g.beginPath();g.rect(0,0,w,mh);g.clip();g.drawImage(img,(w-iw)/2,(mh-ih)*.41,iw,ih);g.restore()
        }
        g.fillStyle='white';g.font='500 '+w*.17+'px sans-serif';g.fillText($('h2').textContent,w*.05,mh-w*.06,w*.9)
        g.fillStyle='#31291d';g.font='500 '+w*.05+'px sans-serif';g.fillText('Admit one',w*.06,w*.9);g.fillText($('output').textContent,w*.78,w*.9);g.fillText('✓ CHECKED IN',w*.32,w*1.12)
        const pix=g.getImageData(0,0,w,h).data, dust=[]
        for(let y=1;y<h;y+=3)for(let x=1;x<w;x+=3){
          const k=(y*w+x)*4,r=Math.random
          dust.push({x:x+r()*3,y:y+r()*3,color:'rgb('+pix[k]+','+pix[k+1]+','+pix[k+2]+')',phase:r()*6.28,
            start:y/h*.52+.035*r(),size:1+r()*2.3,lift:h*(.16+r()*.42),sway:w*(r()-.5)*.62})
        }
        c.setTransform(2,0,0,2,2*w*.3,2*h*.48)
        const begin=performance.now()
        const paint=now=>{
          const t=(now-begin)/1260
          const edge=(t-.02)/.52*100
          ticket.style.maskImage='linear-gradient(transparent '+(edge-5)+'%,black '+(edge+5)+'%)'
          c.clearRect(-w*.3,-h*.48,w*1.6,h*1.54)
          for(const d of dust){
            const u=(t-d.start)/.85
            if(u<0||u>=1)continue
            const size=d.size*(1-u*.82)
            c.fillStyle=d.color;c.globalAlpha=(1-u)**1.35
            c.fillRect(d.x+d.sway*u*u+Math.sin(10*u+d.phase)*u*19,d.y-d.lift*(u**1.42),size,size)
          }
          if(t<1.43)this.frame=requestAnimationFrame(paint)
          else this.timer=setTimeout(restore,160)
        }
        this.frame=requestAnimationFrame(paint)
      }
      this.stop=()=>{clearTimeout(this.timer);cancelAnimationFrame(this.frame);if(used)restore()}
      const toggle=()=>{
        if(used)return
        this.timer=setTimeout(scatter,reduced.matches?1050:630)
        used=!used
        btn.setAttribute('aria-pressed',String(used))
        btn.setAttribute('aria-label',used?'Checked in':'Check ticket')
        emit({used,seat:$('output').textContent})
      }
      btn.onpointerdown=e=>{
        if(e.button!==0||!e.isPrimary)return
        skip=false
        if(used)return
        drag={id:e.pointerId,x:e.clientX,t:e.timeStamp}
        btn.setPointerCapture(e.pointerId)
      }
      btn.onpointermove=e=>{
        if(e.pointerId!==drag?.id)return
        const dx=e.clientX-drag.x
        if(!skip&&Math.abs(dx)<5)return
        skip=true
        const u=Math.min(1,Math.max(-.04,dx/btn.getBoundingClientRect().width))
        strip.style.transition='none'
        strip.style.transform='translateX('+u*100+'%) rotate('+(-u*11)+'deg) rotateY('+u*31+'deg)'
        strip.style.setProperty('--curl',Math.min(1,u*2))
      }
      const reset=()=>{drag=null;strip.removeAttribute('style')}
      btn.onpointercancel=btn.onlostpointercapture=e=>{if(e.pointerId===drag?.id)reset()}
      btn.onpointerup=e=>{
        if(e.pointerId!==drag?.id)return
        const dx=e.clientX-drag.x,v=dx/Math.max(1,e.timeStamp-drag.t)
        if(skip&&(dx>btn.getBoundingClientRect().width*.35||dx>20&&v>.48))toggle()
        reset()
      }
      btn.onclick=e=>{if(!e.detail||!skip)toggle();skip=false}
    }
    connectedCallback(){this.sync()}
    disconnectedCallback(){this.stop()}
    attributeChangedCallback(){this.sync()}
  })
})()

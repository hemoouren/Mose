(() => {
  const tag='motion-pixel-lens';
  if(customElements.get(tag))return;
  const photo='media/cover.webp';
  class PixelLens extends HTMLElement {
    static observedAttributes=['radius'];
    constructor(){
      super();
      const root=this.attachShadow({mode:'open'});
      // Focus stays on the control during drag. Only keyboard navigation needs a ring.
      const keyboard = () => this.removeAttribute('data-mk-pointer');
      this.addEventListener('pointerdown', () => {
        this.setAttribute('data-mk-pointer', '');
      }, true);
      this.addEventListener('keydown', event => {
        if (/^(Tab|Arrow|Home|End|Page)/.test(event.key)) keyboard();
      }, true);
      this.addEventListener('blur', keyboard);
      root.innerHTML=`<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
        :host{letter-spacing:0;display:block;width:min(100%,342px);font:430 14px 'Inter Tight',-apple-system,sans-serif;color:#fff;container-type:inline-size}
        :host([hidden]){display:none}
        button{padding:0;border:0;position:relative;background:#e3e4e7;color:inherit;display:block;width:100%;aspect-ratio:4/5;overflow:hidden;border-radius:7cqw;cursor:crosshair;isolation:isolate;touch-action:none;user-select:none;-webkit-tap-highlight-color:transparent}
        button:focus-visible{outline:2px solid #3869b8;outline-offset:3px}
        img,canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
        canvas{image-rendering:pixelated}
        img{clip-path:circle(var(--r) at var(--x) var(--y))}
        .glass{position:absolute;left:var(--x);top:var(--y);width:calc(var(--r)*2);aspect-ratio:1;translate:-50% -50%;border-radius:50%;box-shadow:inset 0 1.6px 2.5px #ffffffe6,inset 0 -1.2px 1px #ffffffab,inset 0 0 10px #ffffff52,0 1px 5px #201b1833;pointer-events:none}
        .glass:before{content:"";position:absolute;inset:-4px;border-radius:inherit;border:1px solid #ffffff33;transition:inset .26s,border-color .21s}
        .lock{position:absolute;top:4cqw;right:4cqw;border:1px solid #fff3;display:grid;place-items:center;background:#1b1e2142;backdrop-filter:blur(13px);border-radius:50%;width:10cqw;height:10cqw}
        svg{width:50%;fill:none;stroke:currentColor;stroke-width:1.85;stroke-linecap:round;stroke-linejoin:round}
        .shackle{transition:translate .26s cubic-bezier(.22,.86,.2,1),rotate .26s;transform-origin:8px 10px}
        [aria-pressed=false] .shackle{translate:0 -1px;rotate:-24deg}
        [aria-pressed=true]{cursor:pointer}
        [aria-pressed=true] .glass:before{inset:-2px;border-color:#ffdb7933}
        [aria-pressed=true] .lock{color:#fff1c4;background:#12121296}
        @media(prefers-reduced-motion:reduce){*{transition:none!important}}
      </style><button type="button" aria-pressed="false" aria-label="锁定透镜">
        <canvas width="36" height="45"></canvas><img alt="" draggable="false"><span class="glass"></span>
        <span class="lock" aria-hidden="true"><svg viewBox="0 0 24 24"> <circle cx="12" cy="16" r="1" /> <rect x="3" y="10" width="18" height="12" rx="2" /> <path class="shackle" d="M7 10V7a5 5 0 0 1 10 0v3" /> </svg></span>
      </button>`;
      const btn=root.querySelector('button'),img=root.querySelector('img'),low=root.querySelector('canvas');
      const rm=matchMedia('(prefers-reduced-motion: reduce)');
      let locked=false,drag,moved,x=.524,y=.397,tx=x,ty=y,r=0,targetR=0,last=0;
      const clamp=v=>Math.max(0,Math.min(1,v));
      img.onload=()=>{
        const ctx=low.getContext('2d'),s=Math.max(low.width/img.naturalWidth,low.height/img.naturalHeight);
        const w=img.naturalWidth*s,h=img.naturalHeight*s;
        ctx.imageSmoothingQuality='high';
        ctx.drawImage(img,(low.width-w)/2,(low.height-h)/2,w,h);
      };
      img.src=photo;
      const draw=()=>{
        btn.style.setProperty('--x',x*100+'%');btn.style.setProperty('--y',y*100+'%');
        btn.style.setProperty('--r',r+'px');
      };
      const tick=now=>{
        this.raf=0;
        const dt=last?Math.min(66,now-last):16;
        const f=rm.matches?1:1-Math.exp(-dt/(drag?16:51));
        x+=(tx-x)*f;y+=(ty-y)*f;r+=(targetR-r)*(rm.matches?1:1-Math.exp(-dt/68));
        if(Math.abs(tx-x)+Math.abs(ty-y)+Math.abs(r-targetR)*.002>.0002){
          last=now;this.raf=requestAnimationFrame(tick);
        }else{x=tx;y=ty;r=targetR;last=0}
        draw();
      };
      this.refresh=()=>{
        const base=Math.max(18,Math.min(120,Number(this.getAttribute('radius')??74)||74));
        targetR=base*(drag&&!locked&&!rm.matches?1.18:1);
        if(!r){r=targetR;draw()}
        if(!this.raf)this.raf=requestAnimationFrame(tick);
      };
      const follow=e=>{
        if(locked)return;
        const bounds=btn.getBoundingClientRect();
        tx=clamp((e.clientX-bounds.left)/bounds.width);
        ty=clamp((e.clientY-bounds.top)/bounds.height);
        this.refresh();
      };
      btn.onpointerdown=e=>{
        if(!e.isPrimary||e.button!==0)return;
        moved=false;drag={id:e.pointerId,x:e.clientX,y:e.clientY};
        btn.setPointerCapture(e.pointerId);
        if(!e.target.closest('.lock'))follow(e);
      };
      btn.onpointermove=e=>{
        if(drag?.id===e.pointerId){if(Math.hypot(drag.x-e.clientX,drag.y-e.clientY)>5)moved=true}
        else if(e.pointerType!=='mouse'||e.target.closest('.lock'))return;
        follow(e);
      };
      btn.onlostpointercapture=()=>{drag=null;this.refresh()};
      btn.onclick=e=>{
        if(e.detail&&moved)return;
        locked=!locked;
        btn.setAttribute('aria-pressed',locked);
        btn.setAttribute('aria-label',locked?'解锁透镜':'锁定透镜');
        if(!rm.matches)root.querySelector('.lock').animate([{scale:.85},{scale:1.08},{scale:1}],{duration:290});
        this.dispatchEvent(new CustomEvent('lens-lock',{detail:{locked,x:tx,y:ty},bubbles:true,composed:true}));
      };
      btn.onkeydown=e=>{
        const step={ArrowUp:[0,-.04],ArrowDown:[0,.04],ArrowLeft:[-.05,0],ArrowRight:[.05,0]}[e.key];
        if(step){e.preventDefault();if(!locked){tx=clamp(tx+step[0]);ty=clamp(ty+step[1]);this.refresh()}}
      };
    }
    connectedCallback(){this.refresh()}
    attributeChangedCallback(){if(this.isConnected)this.refresh()}
    disconnectedCallback(){cancelAnimationFrame(this.raf);this.raf=0}
  }
  customElements.define(tag,PixelLens);
})();

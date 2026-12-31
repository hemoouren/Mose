(() => {
  const tag='motion-magnetic-point';
  if(customElements.get(tag)) return;
  class MagneticPoint extends HTMLElement {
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
        :host{letter-spacing:0;display:block;width:min(100%,414px);container-type:inline-size;color:#1d2022;font:430 14px 'Inter Tight',-apple-system,sans-serif}
        :host([hidden]){display:none}
        button{position:relative;display:grid;place-items:center;width:100%;aspect-ratio:1.39;padding:0;border:1px solid #777f8c33;border-radius:7cqw;overflow:hidden;background:#fcfcfd;cursor:grab;touch-action:none;-webkit-tap-highlight-color:transparent;user-select:none;color:inherit}
        button:focus-visible{outline:2px solid #3869b8;outline-offset:3px}
        button:active{cursor:grabbing}
        svg{display:block;pointer-events:none}
        .field{position:absolute;inset:0;width:100%;height:100%;mask-image:radial-gradient(ellipse at center,#000 37%,transparent 88%);stroke-linecap:round;stroke-width:1.65;fill:none}
        .plate{position:relative;width:24cqw;aspect-ratio:1;pointer-events:none;filter:drop-shadow(0 1cqw .87cqw #342a1c18);will-change:transform}
        .disc,.disc:before,.disc:after,.knob{position:absolute;inset:0;border-radius:50%}
        .disc{background:transparent;border:.25cqw solid #9b9c9a33;box-shadow:inset 0 .5cqw .4cqw #fffc,inset 0 -.5cqw .4cqw #493d3425,0 .43cqw .35cqw #25190932;transition:transform .4s cubic-bezier(.2,1.7,.36,1)}
        .disc:before{content:"";background:repeating-radial-gradient(closest-side,#34373711 0 .15cqw,#fff2 .22cqw .4cqw);inset:.65cqw}
        .disc:after{content:"";inset:2cqw;background:linear-gradient(#605a55,#f6f6f6);box-shadow:0 .15cqw .36cqw #fff}
        .knob{inset:2.42cqw;display:grid;place-items:center;z-index:1;background:radial-gradient(95% 95% at 42% 17%,#ffca9d,#ff8651 69%,#fa6224);box-shadow:inset 0 .55cqw .45cqw #fff9,inset 0 -.75cqw .75cqw #96200344,0 .4cqw .55cqw #47290054;transition:scale .28s,filter .28s;color:#672b13}
        .knob svg{grid-area:1/1;width:8cqw;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linejoin:round;stroke-linecap:round;transition:opacity .19s,scale .35s cubic-bezier(.2,1.5,.35,1)}
        [aria-pressed=true] .knob{filter:saturate(1.35);scale:.965}
        [aria-pressed=true] .knob svg:first-child,[aria-pressed=false] .knob svg:last-child{opacity:0;scale:.45}
        button:active .disc{transform:scale(.94);transition-duration:.11s}
        @media(prefers-reduced-motion:reduce){*{transition:none!important}}
      </style><button type="button" aria-pressed="false" aria-label="固定磁吸点">
        <svg class="field" viewBox="0 0 414 298" aria-hidden="true"><path stroke="#d5d6d4"/><path stroke="#b9b9b5"/><path stroke="#a4a19c"/><path stroke="#c4815e"/><path stroke="#f78448"/></svg>
        <div class="plate"><div class="disc"><div class="knob">
          <svg viewBox="0 0 24 24" aria-hidden="true"> <path d="m12 15 4 4" /> <path d="M2.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.029-6.029a1 1 0 1 1 3 3l-6.029 6.029a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.365-6.367A1 1 0 0 0 8.716 4.282z" /> <path d="m5 8 4 4" /> </svg>
          <svg viewBox="0 0 24 24" aria-hidden="true"> <path d="M20 6 9 17l-5-5" /> </svg>
        </div></div></div>
      </button>`;
      const btn=root.querySelector('button'),plate=root.querySelector('.plate'),layers=root.querySelectorAll('.field path');
      const dots=[];
      for(let y=-144;y<=144;y+=12)for(let x=-204;x<=204;x+=12)dots.push([x,y]);
      this.rm=matchMedia('(prefers-reduced-motion: reduce)');
      let x=0,y=0,vx=0,vy=0,tx=0,ty=0,last=0,fixed=false,drag=null,moved=false;
      const draw=()=>{
        const scale=414/(btn.clientWidth||414),u=x*scale,v=y*scale,lines=['','','','',''];
        plate.style.transform='translate3d('+x+'px,'+y+'px,0)';
        for(const [a,b] of dots){
          const dx=u-a,dy=v-b,r=Math.max(1,Math.hypot(dx,dy));
          const amp=Math.exp(-Math.max(r-44,0)/56);
          const k=(.52+3.7*amp)/r,l=dx*k,m=dy*k;
          lines[Math.min(4,Math.floor(amp*5))]+='M'+(207+a-l).toFixed(1)+' '+(149+b-m).toFixed(1)+'l'+(2*l).toFixed(1)+' '+(2*m).toFixed(1);
        }
        layers.forEach((layer,i)=>layer.setAttribute('d',lines[i]));
      };
      // Substeps keep the same damped spring on slow and high refresh displays.
      const frame=now=>{
        this.raf=0;
        const dt=last?Math.min(.05,(now-last)/1000):1/60;
        const steps=Math.ceil(dt*120),h=dt/steps;
        const k=drag?39:26,c=drag?1.78:1.39;
        for(let i=0;i<steps;i++){
          vx+=((tx-x)*k*k-c*k*vx)*h;vy+=((ty-y)*k*k-c*k*vy)*h;
          x+=vx*h;y+=vy*h;
        }
        if(this.rm.matches||Math.hypot(tx-x,ty-y,vx*.04,vy*.04)<.055){
          x=tx;y=ty;vx=vy=last=0;
        }else{last=now;this.raf=requestAnimationFrame(frame)}
        draw();
      };
      const move=(a,b)=>{
        const r=Math.min(Math.min(65,Math.max(10,Number(this.getAttribute('radius')??60)||60)),(btn.clientWidth||414)*.215);
        const f=Math.max(1,Math.hypot(a,b)/r);
        tx=a/f;ty=b/f;
        if(!this.raf)this.raf=requestAnimationFrame(frame);
      };
      this.resize=new ResizeObserver(()=>move(tx,ty));
      this.refresh=()=>move(tx,ty);
      const track=e=>{
        if(fixed)return;
        const r=btn.getBoundingClientRect();
        move(((e.clientX-r.x)/r.width-.5)*btn.clientWidth,((e.clientY-r.y)/r.height-.5)*btn.clientHeight);
      };
      const pin=value=>{
        fixed=value;
        btn.setAttribute('aria-pressed',value);
        btn.setAttribute('aria-label',value?'释放磁吸点':'固定磁吸点');
        if(!value)move(0,0);
        if(!this.rm.matches)plate.animate([{scale:.93},{scale:1.044},{scale:1}],{duration:280,easing:'ease-out'});
        this.dispatchEvent(new CustomEvent('point-pin',{detail:{pinned:value,x:Math.round(tx),y:Math.round(ty)},bubbles:true,composed:true}));
      };
      btn.onpointerdown=e=>{
        if(e.button!==0||!e.isPrimary)return;
        moved=false;drag={id:e.pointerId,x:e.clientX,y:e.clientY};
        btn.setPointerCapture(e.pointerId);track(e);
      };
      btn.onpointermove=e=>{
        if(drag&&drag.id===e.pointerId){
          if(Math.hypot(drag.x-e.clientX,drag.y-e.clientY)>5)moved=true;
          track(e);
        }else if(e.pointerType==='mouse')track(e);
      };
      btn.onpointerleave=()=>{if(!fixed&&!drag)move(0,0)};
      btn.onpointerup=e=>{if(drag?.id===e.pointerId){drag=null;if(moved&&!fixed)pin(true)}};
      btn.onlostpointercapture=()=>{if(drag){drag=null;if(!fixed)move(0,0)}};
      btn.onclick=e=>{if(!e.detail||!moved)pin(!fixed)};
      btn.onkeydown=e=>{
        const d={ArrowLeft:[-8,0],ArrowRight:[8,0],ArrowUp:[0,-8],ArrowDown:[0,8]}[e.key];
        if(d){e.preventDefault();if(!fixed)move(tx+d[0],ty+d[1])}
      };
    }
    connectedCallback(){this.resize.observe(this);this.refresh()}
    attributeChangedCallback(){if(this.isConnected)this.refresh()}
    disconnectedCallback(){this.resize.disconnect();cancelAnimationFrame(this.raf);this.raf=0}
  }
  customElements.define(tag,MagneticPoint);
})();

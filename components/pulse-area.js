(() => {
  const tag = 'motion-pulse-area';
  if (customElements.get(tag)) return;

  class PulseAreaControl extends HTMLElement {
    static observedAttributes = ["label","values"];
    constructor() {
      super();
      this.attachShadow({mode:'open'});
      // Focus stays on the control during drag. Only keyboard navigation needs a ring.
      const keyboard = () => this.removeAttribute('data-mk-pointer');
      this.addEventListener('pointerdown', () => {
        this.setAttribute('data-mk-pointer', '');
      }, true);
      this.addEventListener('keydown', event => {
        if (/^(Tab|Arrow|Home|End|Page)/.test(event.key)) keyboard();
      }, true);
      this.addEventListener('blur', keyboard);
    }
    connectedCallback() { this.mount(); }
    disconnectedCallback() { this.release?.(); }
    attributeChangedCallback(_,previous,next) {
      if (this.isConnected && previous!==next) this.mount();
    }
    mount() {
      this.release?.();
      const root=this.shadowRoot;
      root.innerHTML=`<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
        :host{display:block;width:min(400px,100%);container-type:inline-size;font:400 15px/1.38 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",system-ui,sans-serif;letter-spacing:0;font-optical-sizing:auto;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums;color:#20211f;color-scheme:light;text-align:left}
        *{box-sizing:border-box}
        button,input{font:inherit;letter-spacing:inherit;color:inherit}
        button{border:0;background:none;cursor:pointer;padding:0;display:inline-flex;align-items:center;justify-content:center;gap:8px;transition:scale .24s cubic-bezier(.17,.84,.32,1.15),transform .28s cubic-bezier(.2,1.14,.4,1),color .17s,background-color .2s,box-shadow .2s;touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none}
        button:active:not(:disabled){scale:.965;transition-duration:.085s}button:disabled{opacity:.45;cursor:default}
        :focus-visible{outline:2px solid #3869b8;outline-offset:3px}
        svg{display:block;flex:none}
        b{font-weight:500}
        strong{font-weight:500;letter-spacing:0}
        [hidden]{display:none!important}
        .wrap{display:grid;place-items:center}
        .row{display:flex;align-items:center;gap:10px}
        .between{display:flex;align-items:center;justify-content:space-between;gap:10px}
        .paper{background:#fff;border:1px solid #777f8c33;box-shadow:0 2px 3px #191d1604;border-radius:21px;padding:22px}
        .sub{font-size:12px;letter-spacing:0;font-weight:400;color:#72746f}
        @keyframes lift{from{opacity:.12;transform:translateY(4px) scale(.985)}to{opacity:1;transform:none}}

        .paper{background:#fff;color:#1a201d;border:1px solid #777f8c33}
        .sub{color:#737970}
        .between:first-child .sub{font-size:14px;font-weight:500;color:#343a35}
        strong{font-size:38px;line-height:1.1;font-weight:500;letter-spacing:0;display:block;margin-top:6px}
        article{position:relative;margin-top:12px;border-top:1px solid #777f8c33}
        input{position:absolute;inset:0;opacity:0;width:100%;margin:0;cursor:ew-resize}
        :host(:not([data-mk-pointer])) article:has(input:focus-visible){outline:2px solid #3869b8;outline-offset:5px}
        output{background:#f2f4f7;color:#424b40;border-radius:14px;padding:4px 10px;font-size:12px}
        .chart{width:100%;overflow:visible}
        #curve{stroke-dasharray:1;animation:paint .78s cubic-bezier(.28,.65,.35,1) both}
        @keyframes paint{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
        #area{animation:reveal .52s .16s both}@keyframes reveal{from{opacity:0}}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
      </style>
      <div class="paper">
<div class="between"><span class="sub"></span><output></output></div>
<strong></strong>
<article><svg class="chart" viewBox="0 0 330 128"><defs><linearGradient id="mist" x2="0" y2="1"><stop stop-color="#00d77b" stop-opacity=".17"/><stop offset="1" stop-color="#00d77b" stop-opacity=".01"/></linearGradient><linearGradient id="marker" x1="0" x2="0" y1="0" y2="128" gradientUnits="userSpaceOnUse"><stop stop-color="#51c996"/><stop offset="1" stop-color="#51c996" stop-opacity="0"/></linearGradient></defs><path id="area" fill="url(#mist)"/><path id="curve" pathLength="1" stroke="#00d66a" stroke-width="2.3" stroke-linecap="round" fill="none"/><path id="line" stroke="url(#marker)"/><g id="cursor"><circle r="10" fill="#00d77b" fill-opacity=".14"/><circle r="5.2" fill="#00d66a" stroke="white" stroke-width="2.3"/></g></svg><input aria-label="Hour" type="range"></article>
<div class="between sub"><span>00:00</span><span>12:00</span><span>24:00</span></div></div>`;
      const $=selector=>root.querySelector(selector);
      const $$=selector=>Array.from(root.querySelectorAll(selector));
      const attr=(key,fallback)=>this.getAttribute(key)??fallback;
      const num=(key,fallback,min,max)=>{
        const n=Number(attr(key,fallback));
        return Number.isFinite(n)?Math.min(max,Math.max(min,n)):fallback;
      };
      const emit=detail=>this.dispatchEvent(new CustomEvent('sample-change',{detail,bubbles:true,composed:true}));
      const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
      // Replace interrupted labels in place so rapid input never queues text animations.
      const fadeLabel=(element,next,direction=1)=>{
        const text=String(next);
        if(element.textContent===text)return;
        const prior=element.textContent;
        element.textContent=text;
        if(!prior||reduced)return;
        element.getAnimations().filter(a=>a.id==='label-step').forEach(a=>a.cancel());
        element.animate([{opacity:.55,translate:'0 '+(direction*3)+'px'},{opacity:1,translate:'0 0'}],{
          id:'label-step',duration:185,easing:'cubic-bezier(.2,.78,.23,1)'
        });
      };
      const cleanup=[];
      this.release=()=>cleanup.splice(0).forEach(fn=>fn());
      const data=attr('values','24,18,31,25,43,39,56,50,73,60,64,45,58').split(',').slice(0,300).map(Number).filter(x=>Number.isFinite(x)&&x>=0);
      if(data.length<2)data.push(0,1);
      $('.sub').textContent=attr('label','Hourly visits');
      const n=data.length-1,max=Math.max(1,...data),points=data.map((v,i)=>[330*i/n,118-108*(v/max)]);
      const path=points.reduce((d,[x,y],i)=>{
       if(!i)return 'M0 '+y;
       const [a,b]=points[i-1],mid=(x+a)/2;
       return d+`C${mid} ${b} ${mid} ${y} ${x} ${y}`;
      },'');
      $('#curve').setAttribute('d',path);
      $('#area').setAttribute('d',path+'L330 128H0Z');
      const input=$('input');
      let prev=0;
      input.max=n;input.value=Math.round(n*.67);
      function show(e){
       const index=+input.value,[x,y]=points[index],value=data[index];
       $('#cursor').setAttribute('transform',`translate(${x} ${y})`);
       $('#line').setAttribute('d',`M${x} 0V128`);
       fadeLabel($('strong'),value.toLocaleString(),value<data[prev]?-1:1);prev=index;
       const t=Math.round(1440*index/n);
       fadeLabel($('output'),[Math.floor(t/60),t%60].map(v=>String(v).padStart(2,'0')).join(':'));
       input.setAttribute('aria-valuetext',$('output').textContent+' · '+value);
       if(e)emit({index,value});
      }
      input.oninput=show;show();
    }
  }
  customElements.define(tag,PulseAreaControl);
})();

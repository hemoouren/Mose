(() => {
  const tag = 'motion-gel-switch';
  if (customElements.get(tag)) return;

  class GelSwitchControl extends HTMLElement {
    static observedAttributes = ["night"];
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
        :host{display:block;width:min(180px,100%);container-type:inline-size;font:430 15px/1.38 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",system-ui,sans-serif;letter-spacing:0;font-optical-sizing:auto;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums;color:#20211f;color-scheme:light;text-align:left}
        *{box-sizing:border-box}
        button,input{font:inherit;letter-spacing:inherit;color:inherit}
        button{border:0;background:none;cursor:pointer;padding:0;display:inline-flex;align-items:center;justify-content:center;gap:8px;transition:scale .24s cubic-bezier(.17,.84,.32,1.15),transform .28s cubic-bezier(.2,1.14,.4,1),color .17s,background-color .2s,box-shadow .2s;touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none}
        button:active:not(:disabled){scale:.965;transition-duration:.085s}button:disabled{opacity:.45;cursor:default}
        :focus-visible{outline:2px solid #3869b8;outline-offset:3px}
        svg{display:block;flex:none}
        .wrap{display:grid;place-items:center}
        button{position:relative;isolation:isolate;width:100%;aspect-ratio:2;overflow:hidden;background:#333;border-radius:100px}
        button:before,button:after{content:"";position:absolute;inset:0;background-size:cover;background-position:center;transition:opacity .56s ease,transform .78s cubic-bezier(.2,.72,.24,1)}
        button:before{background-image:url("media/pocket-lake.webp")}
        button:after{background-image:linear-gradient(#0b152876,#0a142b97),url("media/pocket-peak.webp");opacity:0;transform:scale(1.16) translateX(6%)}
        [aria-checked=true]:before{transform:scale(1.16) translateX(-6%)}
        [aria-checked=true]:after{opacity:1;transform:none}
        span{position:absolute;z-index:1;left:5%;width:42%;aspect-ratio:1;border-radius:50%;color:#333;backdrop-filter:blur(6px);background-color:#ffffffa6;background-image:radial-gradient(ellipse at 36% 15%,#fff9,transparent 40%),radial-gradient(circle,transparent 38%,#2254652b 64%,#eaffff94 69%);box-shadow:0 4px 8px #00254527,inset 1px 2px 3px #ffffffe0,inset -1px -2px 2px #fff9;transition:left .5s cubic-bezier(.22,1.1,.35,1),transform .55s cubic-bezier(.27,.85,.35,1),color .3s,background-color .42s}
        [aria-checked=true] span{left:53%;transform:rotate(180deg);color:#fff;background-color:#10131859}
        svg{width:17cqw;height:17cqw}svg+svg{rotate:180deg}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
      </style>
      <button role="switch" aria-label="Night mode"><span class="wrap"><svg data-icon="Sun" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 12a5 5 0 1 0 10 0a5 5 0 1 0-10 0M12 1v2M12 21v2M1 12h2M21 12h2M4 4l1.5 1.5M20 20l-1.5-1.5M4 20l1.5-1.5M20 4l-1.5 1.5"/></svg><svg data-icon="Moon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 13a9 9 0 1 1-10-10A8 8 0 0 0 21 13Z"/></svg></span></button>`;
      const $=selector=>root.querySelector(selector);
      const $$=selector=>Array.from(root.querySelectorAll(selector));
      const attr=(key,fallback)=>this.getAttribute(key)??fallback;
      const num=(key,fallback,min,max)=>{
        const n=Number(attr(key,fallback));
        return Number.isFinite(n)?Math.min(max,Math.max(min,n)):fallback;
      };
      const emit=detail=>this.dispatchEvent(new CustomEvent('sky-change',{detail,bubbles:true,composed:true}));
      const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
      const cleanup=[];
      this.release=()=>cleanup.splice(0).forEach(fn=>fn());
      let night=attr('night','false')==='true';
      const b=$('button');
      function draw(){
       b.setAttribute('aria-checked',night);
       $$('svg').forEach((s,i)=>s.style.display=i===+night?'block':'none');
      }
      draw();
      b.onpointerdown=()=>{if(!reduced)$('span').style.scale='1.08'};
      b.onpointerleave=b.onpointerup=b.onpointercancel=()=>$('span').style.scale='';
      b.onclick=()=>{
       night=!night;draw();
       if(!reduced)$('span').animate([{scale:'1'},{scale:'1.24 .82'},{scale:'.92 1.08'},{scale:'1.04 .97'},{scale:'1'}],{duration:540,easing:'ease-out'});
       emit({night});
      };
    }
  }
  customElements.define(tag,GelSwitchControl);
})();

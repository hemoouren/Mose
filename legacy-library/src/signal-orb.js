(() => {
  const tag = 'motion-signal-orb';
  if (customElements.get(tag)) return;

  class SignalOrbControl extends HTMLElement {
    static observedAttributes = ["level"];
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
        :host{display:block;width:min(254px,100%);container-type:inline-size;font:430 15px/1.38 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",system-ui,sans-serif;letter-spacing:0;font-optical-sizing:auto;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums;color:#20211f;color-scheme:light;text-align:left}
        *{box-sizing:border-box}
        button,input{font:inherit;letter-spacing:inherit;color:inherit}
        button{border:0;background:none;cursor:pointer;padding:0;display:inline-flex;align-items:center;justify-content:center;gap:8px;transition:scale .24s cubic-bezier(.17,.84,.32,1.15),transform .28s cubic-bezier(.2,1.14,.4,1),color .17s,background-color .2s,box-shadow .2s;touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none}
        button:active:not(:disabled){scale:.965;transition-duration:.085s}button:disabled{opacity:.45;cursor:default}
        :focus-visible{outline:2px solid #3869b8;outline-offset:3px}
        svg{display:block;flex:none}
        b{font-weight:480}
        strong{font-weight:480;letter-spacing:0}
        [hidden]{display:none!important}
        .wrap{display:grid;place-items:center}
        .row{display:flex;align-items:center;gap:10px}
        .between{display:flex;align-items:center;justify-content:space-between;gap:10px}
        .paper{background:#fff;border:1px solid #777f8c33;box-shadow:0 2px 3px #191d1604;border-radius:21px;padding:22px}
        .sub{font-size:12px;letter-spacing:0;font-weight:430;color:#72746f}
        @keyframes lift{from{opacity:.12;transform:translateY(4px) scale(.985)}to{opacity:1;transform:none}}

        button{width:100%;padding:36px 0;flex-direction:column;gap:36px}
        article{position:relative;width:165px;aspect-ratio:1;border-radius:50%;background:radial-gradient(ellipse at 38% 25%,#fff7,transparent 30%),radial-gradient(circle at 50% 76%,#99e9c4,transparent 34%),linear-gradient(150deg,#438479,#15433e 48%,#b9d6a0);box-shadow:inset 3px 4px 7px #def9ffad,inset -5px -10px 20px #17423d75,0 0 17px #53917519;animation:breathe var(--t) ease-in-out infinite alternate;transition:filter .5s}
        i{position:absolute;inset:-4%;border:1px solid #fcfdff33;box-shadow:0 0 10px #b0ffcf54,inset 0 0 12px #e7f8ff80;border-radius:50%;animation:spin calc(var(--t)*3) linear infinite}
        i:nth-child(2){inset:6% -8%;animation-direction:reverse}
        i:nth-child(3){inset:-9% 7%;animation-delay:-1s}
        article:before{content:"";opacity:.16;position:absolute;inset:8%;border-radius:59% 41% 61% 39%;background:conic-gradient(from 120deg,#3b987c,#f0f8abad,#0a342e,#6ee5cb,#3b987c);filter:blur(9px);animation:spin calc(var(--t)*2) linear infinite}
        span{display:flex;gap:4px;background:#222622;padding:10px 16px;border-radius:25px;height:35px;align-items:center}
        b{width:3px;height:18px;border-radius:4px;background:#a3ecc1;animation:eq calc(.35*var(--t)) alternate infinite}
        output{color:#ecf3ff;margin-left:8px;font-size:12px}
        .off article{filter:grayscale(.7)}
        .off b,.off article,.off i,.off article:before{animation:none}
        .off b{height:3px}
        @keyframes eq{from{scale:1 .2}to{scale:1 1.1}}
        @keyframes breathe{to{scale:var(--peak)}}
        @keyframes spin{to{rotate:360deg}}
        output{color:#f1f6ec;min-width:34px;text-align:left}span{height:35px}button:active:not(:disabled){scale:.98}i{opacity:.85}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
      </style>
      <button aria-label="Switch intensity"><article><i></i><i></i><i></i></article><span><b style="animation-delay:-0.14s"></b><b style="animation-delay:-0.21000000000000002s"></b><b style="animation-delay:-0.42000000000000004s"></b><b style="animation-delay:-0.77s"></b><b style="animation-delay:-1.2600000000000002s"></b><b style="animation-delay:-1.8900000000000001s"></b><b style="animation-delay:-2.66s"></b><output></output></span></button>`;
      const $=selector=>root.querySelector(selector);
      const $$=selector=>Array.from(root.querySelectorAll(selector));
      const attr=(key,fallback)=>this.getAttribute(key)??fallback;
      const num=(key,fallback,min,max)=>{
        const n=Number(attr(key,fallback));
        return Number.isFinite(n)?Math.min(max,Math.max(min,n)):fallback;
      };
      const emit=detail=>this.dispatchEvent(new CustomEvent('signal-change',{detail,bubbles:true,composed:true}));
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
      let level=Math.round(num('level',2,0,3));
      const b=$('button');
      function show(){
       b.classList.toggle('off',!level);
       b.style.setProperty('--t',[2,2.2,1.25,.74][level]+'s');
       b.style.setProperty('--peak',1+.035*level);
       fadeLabel($('output'),['Muted','Soft','Pulse','Rush'][level]);
      }
      b.onclick=()=>{level=(level+1)%4;show();emit({level})};
      show();
    }
  }
  customElements.define(tag,SignalOrbControl);
})();

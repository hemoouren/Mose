(() => {
  const tag = 'motion-tide-slider';
  if (customElements.get(tag)) return;

  class TideSliderControl extends HTMLElement {
    static observedAttributes = ["value"];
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
        :host{display:block;width:min(166px,100%);container-type:inline-size;font:430 15px/1.38 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",system-ui,sans-serif;letter-spacing:0;font-optical-sizing:auto;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums;color:#20211f;color-scheme:light;text-align:left}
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

        article{position:relative;background:#dcdcdc;height:238px;border-radius:40px;overflow:hidden;color:white;box-shadow:inset 0 1px 3px #121b2012}
        article:after{content:"";pointer-events:none;position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 18px 8px white}
        :host(:not([data-mk-pointer])) article:has(input:focus-visible){outline:2px solid #3869b8;outline-offset:4px}
        output{position:absolute;bottom:28px;font-size:41px;font-weight:500;letter-spacing:0}
        section{position:absolute;width:100%;height:106.3%;background:linear-gradient(#37f45d,#087d00);transition:top .15s cubic-bezier(.16,.7,.34,1)}
        section svg{position:absolute;bottom:calc(100% - 1px);width:200%;height:24px;animation:swell 3.6s linear infinite}
        section svg:first-child{opacity:.18;animation-duration:2.4s;animation-direction:reverse}
        input{position:absolute;inset:0;margin:0;opacity:0;width:100%;height:100%;writing-mode:vertical-lr;direction:rtl;cursor:ns-resize}
        @keyframes swell{to{translate:-50% 0}}
        output{transition:scale .22s,color .16s}article:active output{scale:1.04}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
      </style>
      <article class="wrap"><section><svg viewBox="0 0 200 25" preserveAspectRatio="none"><path fill="#37f45d" d="M0 12Q25 -10 50 12T100 12T150 12T200 12V25H0Z"/></svg><svg viewBox="0 0 200 25" preserveAspectRatio="none"><path fill="#37f45d" d="M0 12Q25 -10 50 12T100 12T150 12T200 12V25H0Z"/></svg></section><output></output><input type="range" aria-label="Level"></article>`;
      const $=selector=>root.querySelector(selector);
      const $$=selector=>Array.from(root.querySelectorAll(selector));
      const attr=(key,fallback)=>this.getAttribute(key)??fallback;
      const num=(key,fallback,min,max)=>{
        const n=Number(attr(key,fallback));
        return Number.isFinite(n)?Math.min(max,Math.max(min,n)):fallback;
      };
      const emit=detail=>this.dispatchEvent(new CustomEvent('tide-change',{detail,bubbles:true,composed:true}));
      const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
      const cleanup=[];
      this.release=()=>cleanup.splice(0).forEach(fn=>fn());
      const input=$('input');
      input.value=num('value',62,0,100);
      function set(e){
       const value=+input.value;
       $('section').style.top=(100-value)*1.09+5+'%';
       $('output').textContent=value+'%';
       $('output').style.color=value<34?'#19391f':'white';
       input.setAttribute('aria-valuetext',value+'%');
       if(e)emit({value});
      }
      input.oninput=set;set();
    }
  }
  customElements.define(tag,TideSliderControl);
})();

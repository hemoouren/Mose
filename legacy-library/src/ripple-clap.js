(() => {
  const tag = 'motion-ripple-clap';
  if (customElements.get(tag)) return;

  class RippleClapControl extends HTMLElement {
    static observedAttributes = ["count"];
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
        :host{display:block;width:min(250px,100%);container-type:inline-size;font:430 15px/1.38 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",system-ui,sans-serif;letter-spacing:0;font-optical-sizing:auto;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums;color:#20211f;color-scheme:light;text-align:left}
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

        .wrap{height:190px}
        button{position:relative;background:#ffe671;color:#37260b;border-radius:60px;padding:16px 26px;font-size:20px;gap:12px;border:1px solid #777f8c33}
        button:hover{transform:translateY(-1px)}
        i{opacity:0;pointer-events:none;position:absolute;width:5px;height:12px;border-radius:9px;background:#ff7657;left:27%}
        i:nth-child(odd){height:6px;background:#ffd66c}
        svg{rotate:-16deg}
        svg{width:30px;height:30px}output{font-weight:430;letter-spacing:0}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
      </style>
      <div class="wrap"><button aria-label="Clap"><svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 13V5a1.5 1.5 0 0 1 3 0v5-7a1.5 1.5 0 0 1 3 0v7-6a1.5 1.5 0 0 1 3 0v6-4a1.5 1.5 0 0 1 3 0v8l1-2a1.8 1.8 0 0 1 3 2l-3 5Q17 22 12 22T5 18L2 13a1.7 1.7 0 0 1 3-2l3 4"/></svg><output></output><i hidden></i><i hidden></i><i hidden></i><i hidden></i><i hidden></i><i hidden></i><i hidden></i><i hidden></i><i hidden></i><i hidden></i><i hidden></i><i hidden></i><i hidden></i><i hidden></i></button></div>`;
      const $=selector=>root.querySelector(selector);
      const $$=selector=>Array.from(root.querySelectorAll(selector));
      const attr=(key,fallback)=>this.getAttribute(key)??fallback;
      const num=(key,fallback,min,max)=>{
        const n=Number(attr(key,fallback));
        return Number.isFinite(n)?Math.min(max,Math.max(min,n)):fallback;
      };
      const emit=detail=>this.dispatchEvent(new CustomEvent('clap',{detail,bubbles:true,composed:true}));
      const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
      const cleanup=[];
      this.release=()=>cleanup.splice(0).forEach(fn=>fn());
      let count=Math.round(num('count',128,0,999999));
      $('output').textContent=count;
      $('button').onclick=()=>{
       $('output').textContent=++count;
       if(!reduced){
        $('svg').animate([{rotate:'-40deg',scale:'.8'},{rotate:'5deg',scale:'1.1'},{rotate:'-16deg',scale:'1'}],300);
        $('output').animate([{translate:'0 4px',opacity:.2},{translate:'0 0',opacity:1}],200);
        $$('i').forEach((p,i)=>{
         p.hidden=false;
         p.getAnimations().forEach(a=>a.cancel());
         p.animate([{transform:`rotate(${i*360/14}deg) translateY(-30px)`,opacity:1},{transform:`rotate(${i*360/14}deg) translateY(-${60+i%3*10}px)`,opacity:0}],{duration:470,easing:'ease-out'});
        });
       }
       emit({count});
      };
    }
  }
  customElements.define(tag,RippleClapControl);
})();

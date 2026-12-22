(() => {
  const tag = 'motion-cookie-dial';
  if (customElements.get(tag)) return;

  class CookieDialControl extends HTMLElement {
    static observedAttributes = ["analytics","preferences"];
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
        :host{display:block;width:min(319px,100%);container-type:inline-size;font:400 15px/1.38 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",system-ui,sans-serif;letter-spacing:0;font-optical-sizing:auto;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums;color:#20211f;color-scheme:light;text-align:left}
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

        .paper{background:#f8f9fa;color:#482f1e}
        header{font-size:19px}
        section{width:114px;aspect-ratio:1;position:relative;margin:24px auto;filter:drop-shadow(0 3px 0 #a65b29)}
        i{position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 65% 25%,#69331d 0 6px,transparent 7px),radial-gradient(circle at 87% 44%,#542e17 0 4px,transparent 5px),radial-gradient(circle at 69% 53%,#80441e 0 5px,transparent 6px),radial-gradient(circle at 56% 12%,#a0582d 0 2px,transparent 3px),radial-gradient(#d78739 1px,transparent 2px) 0 0/12px 13px,radial-gradient(circle,#e99440,#ffca73 81%);clip-path:polygon(52% 0,100% 0,100% 76%,52% 48%);transition:.41s cubic-bezier(.2,1.24,.4,1)}
        i:nth-child(2){rotate:120deg}
        i:nth-child(3){rotate:240deg}
        i.off{opacity:.2;transform:translate(9px,-5px) scale(.84)}
        button.between{width:100%;height:42px;font-size:14px}
        b{width:42px;height:25px;border-radius:17px;background:#d7dbe0;padding:4px;transition:.3s}
        b:before{content:"";display:block;border-radius:50%;background:white;width:19px;height:19px;transition:.35s cubic-bezier(.21,1.35,.42,1);box-shadow:0 1px 2px #0001}
        [aria-checked=true] b{background:#88572f}
        [aria-checked=true] b:before{transform:translateX(17px)}
        footer button{width:100%;background:#282622;color:white;padding:12px;border-radius:14px;margin-top:14px}
        small{font-size:12px}
        header strong{font-size:18px}header small{color:#796f62}footer button{font-weight:500;font-size:14px}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
      </style>
      <div class="paper"><header class="between"><strong>Cookie settings</strong><small></small></header><section><i></i><i></i><i></i></section><button class="between" role="switch">Analytics<b></b></button><button class="between" role="switch">Personalization<b></b></button><footer><button><span>Save choices</span></button></footer></div>`;
      const $=selector=>root.querySelector(selector);
      const $$=selector=>Array.from(root.querySelectorAll(selector));
      const attr=(key,fallback)=>this.getAttribute(key)??fallback;
      const num=(key,fallback,min,max)=>{
        const n=Number(attr(key,fallback));
        return Number.isFinite(n)?Math.min(max,Math.max(min,n)):fallback;
      };
      const emit=detail=>this.dispatchEvent(new CustomEvent('preferences-save',{detail,bubbles:true,composed:true}));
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
      const options=['analytics','preferences'].map((k,i)=>attr(k,i?'true':'false')==='true');
      const submit=$('footer button');
      function draw(){
       $$('[role=switch]').forEach((b,i)=>{
        b.setAttribute('aria-checked',options[i]);
        $$('i')[i+1].classList.toggle('off',!options[i]);
       });
       fadeLabel($('small'),(options.filter(Boolean).length+1)+' / 3');
       fadeLabel(submit.querySelector('span'),'Save choices');
      }
      $$('[role=switch]').forEach((b,i)=>b.onclick=()=>{options[i]=!options[i];draw()});
      submit.onclick=()=>{
       fadeLabel(submit.querySelector('span'),'Saved');
       if(!reduced)$('section').animate([{scale:.91},{scale:1.1},{scale:1}],350);
       emit({analytics:options[0],preferences:options[1]});
      };
      draw();
    }
  }
  customElements.define(tag,CookieDialControl);
})();

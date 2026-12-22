(() => {
  const tag = 'motion-page-rail';
  if (customElements.get(tag)) return;

  class PageRailControl extends HTMLElement {
    static observedAttributes = ["pages","current"];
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
        :host{display:block;width:min(345px,100%);container-type:inline-size;font:430 15px/1.38 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",system-ui,sans-serif;letter-spacing:0;font-optical-sizing:auto;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums;color:#20211f;color-scheme:light;text-align:left}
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

        nav{background:#fff;color:#292a26;padding:6px;border-radius:60px;display:flex;border:1px solid #777f8c33}
        section{flex:1;position:relative;display:flex}
        i{position:absolute;height:100%;width:var(--w);border-radius:60px;background:#f75c24;box-shadow:inset 0 0 9.2px white;transition:transform .35s cubic-bezier(.22,1.14,.34,1)}
        button{position:relative;height:43px;width:12%;border-radius:40px}
        section button{flex:1}
        button[aria-current=page]{color:white}
        button:not([aria-current=page]):not(:disabled):hover{background:#e67a301a}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
      </style>
      <nav aria-label="Pagination"><button aria-label="Previous"><svg data-icon="Back" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m14.8 6.3-5.7 5.7 5.7 5.7"/></svg></button><section><i></i><button></button><button></button><button></button><button></button><button></button></section><button aria-label="Next"><svg data-icon="Next" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9.2 6.3 5.7 5.7-5.7 5.7"/></svg></button></nav>`;
      const $=selector=>root.querySelector(selector);
      const $$=selector=>Array.from(root.querySelectorAll(selector));
      const attr=(key,fallback)=>this.getAttribute(key)??fallback;
      const num=(key,fallback,min,max)=>{
        const n=Number(attr(key,fallback));
        return Number.isFinite(n)?Math.min(max,Math.max(min,n)):fallback;
      };
      const emit=detail=>this.dispatchEvent(new CustomEvent('page-change',{detail,bubbles:true,composed:true}));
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
      const n=Math.round(num('pages',12,1,999)),count=Math.min(5,n);
      const prev=$('nav>button'),next=$('nav>button:last-child'),items=$$('section button');
      $('i').style.setProperty('--w',100/count+'%');
      let page=Math.round(num('current',2,1,n));
      function render(p,focus=false){
       const direction=p<page?-1:1;page=p;
       const start=Math.min(n-count+1,Math.max(1,page-2));
       items.forEach((b,i)=>{
        b.hidden=i>=count;
        const label=b.firstChild||b.appendChild(document.createElement('span'));
        fadeLabel(label,start+i,direction);
        b.setAttribute('aria-current',start+i===p?'page':'false');
        if(focus&&start+i===p)b.focus();
       });
       $('i').style.transform='translateX('+(p-start)*100+'%)';
       prev.disabled=p===1;next.disabled=p===n;
      }
      function go(p){
       if(p<1||p>n||page===p)return;
       render(p,true);emit({page});
      }
      prev.onclick=()=>go(page-1);
      next.onclick=()=>go(page+1);
      items.forEach(b=>b.onclick=()=>go(+b.textContent));
      $('nav').onkeydown=e=>{
       if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
        e.preventDefault();go(page+(e.key==='ArrowLeft'?-1:1));
       }
      };
      render(page);
    }
  }
  customElements.define(tag,PageRailControl);
})();

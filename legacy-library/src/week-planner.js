(() => {
  const tag = 'motion-week-planner';
  if (customElements.get(tag)) return;

  class WeekPlannerControl extends HTMLElement {
    static observedAttributes = ["date"];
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
        :host{display:block;width:min(380px,100%);container-type:inline-size;font:400 15px/1.38 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",system-ui,sans-serif;letter-spacing:0;font-optical-sizing:auto;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums;color:#20211f;color-scheme:light;text-align:left}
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

        header{margin-bottom:20px}
        button{border-radius:12px;background:#f4f4f2;width:32px;height:32px}
        nav{display:flex;gap:4px}
        nav button{flex:1;flex-direction:column;border-radius:15px;background:white;height:66px}
        button:hover{background:#f4f5f7}
        small{font-size:11.5px;opacity:.72;letter-spacing:0}
        [aria-pressed=true]{background:#232421!important;color:white}
        strong{font-size:16px}
        @container(max-width:320px){.paper{padding:14px}}
        header button{border-radius:50%}header .row{gap:6px}header svg{width:16px}nav b{font-weight:500}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
      </style>
      <div class="paper"><header class="between"><strong></strong><div class="row"><button aria-label="Previous week"><svg data-icon="Back" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m14.8 6.3-5.7 5.7 5.7 5.7"/></svg></button><button aria-label="Next week"><svg data-icon="Next" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9.2 6.3 5.7 5.7-5.7 5.7"/></svg></button></div></header><nav><button><small></small><b></b></button><button><small></small><b></b></button><button><small></small><b></b></button><button><small></small><b></b></button><button><small></small><b></b></button><button><small></small><b></b></button><button><small></small><b></b></button></nav></div>`;
      const $=selector=>root.querySelector(selector);
      const $$=selector=>Array.from(root.querySelectorAll(selector));
      const attr=(key,fallback)=>this.getAttribute(key)??fallback;
      const num=(key,fallback,min,max)=>{
        const n=Number(attr(key,fallback));
        return Number.isFinite(n)?Math.min(max,Math.max(min,n)):fallback;
      };
      const emit=detail=>this.dispatchEvent(new CustomEvent('date-change',{detail,bubbles:true,composed:true}));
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
      const day=86400000,today=new Date();
      let value=Date.parse(attr('date','')+'T00:00:00Z');
      if(!Number.isFinite(value))value=Date.UTC(today.getFullYear(),today.getMonth(),today.getDate());
      function move(days=0,key=false){
       value+=days*day;
       const selected=new Date(value),weekday=(selected.getUTCDay()+6)%7;
       fadeLabel($('strong'),selected.toLocaleString('en',{month:'long',year:'numeric',timeZone:'UTC'}),Math.sign(days));
       $$('nav button').forEach((b,i)=>{
        const d=new Date(value+(i-weekday)*day);
        b.firstChild.textContent=d.toLocaleString('en',{weekday:'short',timeZone:'UTC'});
        const date=d.getUTCDate(),cell=b.lastChild;
        if(days&&!reduced&&cell.textContent!==String(date)){
          cell.getAnimations().forEach(a=>a.cancel());
          cell.animate([{translate:(days>0?6:-6)+'px',opacity:.2},{translate:'none',opacity:1}],{duration:210,delay:(days>0?i:6-i)*14,easing:'ease-out',fill:'backwards'});
        }
        cell.textContent=date;
        b.setAttribute('aria-pressed',i===weekday);
        b.onclick=()=>move(i-weekday);
        if(key&&i===weekday)b.focus();
       });

       if(days)emit({date:selected.toISOString().slice(0,10)});
      }
      move();
      $$('header button').forEach((b,i)=>b.onclick=()=>move(i?7:-7));
      $('nav').onkeydown=e=>{
       if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(e.key==='ArrowLeft'?-1:1,true)}
      };
    }
  }
  customElements.define(tag,WeekPlannerControl);
})();

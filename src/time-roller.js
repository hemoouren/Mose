(() => {
  const tag = 'motion-time-roller';
  if (customElements.get(tag)) return;

  class TimeRollerControl extends HTMLElement {
    static observedAttributes = ["hour","minute"];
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
        :host{display:block;width:min(273px,100%);container-type:inline-size;font:400 15px/1.38 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",system-ui,sans-serif;letter-spacing:0;font-optical-sizing:auto;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums;color:#20211f;color-scheme:light;text-align:left}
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

        .paper{position:relative;display:flex;justify-content:center;align-items:center;padding:14px}
        .paper:before{content:"";position:absolute;inset:calc(50% - 23px) 10px;height:46px;background:#f2f3f5;border-radius:14px}
        b,button{position:relative;color:#252622;font-size:27px}
        button{display:grid;width:44%;touch-action:none;cursor:ns-resize}
        section{display:grid;gap:0}
        span{height:36px;line-height:36px;color:#6d716c;font-size:18px;opacity:.65}
        span:first-child,span:last-child{opacity:.3}
        span:nth-child(3){height:54px;line-height:54px;font-size:30px;color:#252622;opacity:1;font-weight:500}
        b{font-weight:400}.paper{overflow:hidden}button:active:not(:disabled){scale:1}button{border-radius:10px}span{font-weight:400}button:focus-visible{outline-offset:0}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
      </style>
      <div class="paper"><button role="spinbutton" aria-label="Hours"><section></section></button><b>:</b><button role="spinbutton" aria-label="Minutes"><section></section></button></div>`;
      const $=selector=>root.querySelector(selector);
      const $$=selector=>Array.from(root.querySelectorAll(selector));
      const attr=(key,fallback)=>this.getAttribute(key)??fallback;
      const num=(key,fallback,min,max)=>{
        const n=Number(attr(key,fallback));
        return Number.isFinite(n)?Math.min(max,Math.max(min,n)):fallback;
      };
      const emit=detail=>this.dispatchEvent(new CustomEvent('time-change',{detail,bubbles:true,composed:true}));
      const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
      const cleanup=[];
      this.release=()=>cleanup.splice(0).forEach(fn=>fn());
      const values=[Math.round(num('hour',9,0,23)),Math.floor(num('minute',30,0,59)/5)];
      const pad=n=>String(n).padStart(2,'0');
      $$('button').forEach((b,i)=>{
       const count=i?12:24,step=i?5:1,col=b.firstChild;
       b.setAttribute('aria-valuemin',0);b.setAttribute('aria-valuemax',(count-1)*step);
       function roll(by){
        values[i]=(values[i]+by+count)%count;
        b.setAttribute('aria-valuenow',values[i]*step);
        col.innerHTML=Array.from({length:5},(_,j)=>'<span>'+pad((values[i]+j-2+count)%count*step)+'</span>').join('');
        if(!by)return;
        if(!reduced){
         col.getAnimations().forEach(a=>a.cancel());
         col.animate([{translate:'0 '+Math.sign(by)*19+'px',opacity:.42},{translate:'0 0',opacity:1}],{duration:218,easing:'cubic-bezier(.17,.82,.21,1)'});
        }
        emit({time:pad(values[0])+':'+pad(values[1]*5)});
       }
       let start,moved=false;
       b.onpointerdown=e=>{start=e.clientY;moved=false;b.setPointerCapture(e.pointerId)};
       b.onpointermove=e=>{
        if(!b.hasPointerCapture(e.pointerId))return;
        const delta=start-e.clientY;
        if(Math.abs(delta)>=24){roll(Math.sign(delta));start=e.clientY;moved=true}
       };
       b.onclick=e=>{
        if(e.detail&&moved)return;
        const y=e.clientY-b.getBoundingClientRect().top-b.clientHeight/2;
        roll(e.detail?Math.sign(y)*(Math.abs(y)>62?2:1):1);
       };
       let wheel=0,lastWheel=-Infinity;
       b.onwheel=e=>{
        e.preventDefault();
        if(e.timeStamp-lastWheel>130||Math.sign(e.deltaY)!==Math.sign(wheel))wheel=0;
        lastWheel=e.timeStamp;
        wheel+=e.deltaY*(e.deltaMode===1?18:e.deltaMode===2?150:1);
        if(Math.abs(wheel)>=22){roll(Math.sign(wheel));wheel=0}
       };
       b.onkeydown=e=>{
        if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();roll(e.key==='ArrowDown'?-1:1)}
       };
       roll(0);
      });
    }
  }
  customElements.define(tag,TimeRollerControl);
})();

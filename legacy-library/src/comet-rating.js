(() => {
  const tag = 'motion-comet-rating';
  if (customElements.get(tag)) return;

  class CometRatingControl extends HTMLElement {
    static observedAttributes = ["rating"];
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
        :host{display:block;width:min(312px,100%);container-type:inline-size;font:430 15px/1.38 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",system-ui,sans-serif;letter-spacing:0;font-optical-sizing:auto;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums;color:#20211f;color-scheme:light;text-align:left}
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

        .paper{color:#20211f;background:#fff;border:1px solid #777f8c33}
        output{color:#74776f;font-size:13px}
        nav{display:flex;margin:18px -6px 0}
        button{flex:1;height:46px;color:#e9e9e5}
        svg{width:75%;height:auto;stroke-width:1.4;fill:currentColor;transition:.2s}
        .on{color:#ffe81c}
        .on svg{stroke:#ffe81c}
        button:hover svg{transform:rotate(7deg) scale(1.07)}
        svg{width:68%;stroke-width:1.25}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
      </style>
      <div class="paper"><div class="between"><strong>Rate this track</strong><output></output></div><nav><button><svg data-icon="Star" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l3.1 6.6 7.2 1-5.2 5 1.3 7.1L12 18.3l-6.4 3.4 1.3-7.1-5.2-5 7.2-1Z"/></svg></button><button><svg data-icon="Star" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l3.1 6.6 7.2 1-5.2 5 1.3 7.1L12 18.3l-6.4 3.4 1.3-7.1-5.2-5 7.2-1Z"/></svg></button><button><svg data-icon="Star" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l3.1 6.6 7.2 1-5.2 5 1.3 7.1L12 18.3l-6.4 3.4 1.3-7.1-5.2-5 7.2-1Z"/></svg></button><button><svg data-icon="Star" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l3.1 6.6 7.2 1-5.2 5 1.3 7.1L12 18.3l-6.4 3.4 1.3-7.1-5.2-5 7.2-1Z"/></svg></button><button><svg data-icon="Star" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l3.1 6.6 7.2 1-5.2 5 1.3 7.1L12 18.3l-6.4 3.4 1.3-7.1-5.2-5 7.2-1Z"/></svg></button></nav></div>`;
      const $=selector=>root.querySelector(selector);
      const $$=selector=>Array.from(root.querySelectorAll(selector));
      const attr=(key,fallback)=>this.getAttribute(key)??fallback;
      const num=(key,fallback,min,max)=>{
        const n=Number(attr(key,fallback));
        return Number.isFinite(n)?Math.min(max,Math.max(min,n)):fallback;
      };
      const emit=detail=>this.dispatchEvent(new CustomEvent('rating-change',{detail,bubbles:true,composed:true}));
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
      let rating=Math.round(num('rating',4,0,5));
      const items=$$('button');
      function paint(n){
       fadeLabel($('output'),['Unrated','Poor','Fair','Good','Great','Loved it'][n]);
       items.forEach((b,i)=>{
        b.classList.toggle('on',i<n);
        b.setAttribute('aria-pressed',rating===i+1);
       });
      }
      items.forEach((b,i)=>{
       b.setAttribute('aria-label',(i+1)+' / 5');
       b.onpointerenter=()=>paint(i+1);
       b.onclick=()=>{
        rating=i+1;paint(rating);
        if(!reduced)items.slice(0,rating).forEach((a,j)=>a.animate([{transform:'none'},{transform:'translateY(-7px) rotate(-9deg)'},{transform:'none'}],{duration:330,delay:j*48}));
        emit({rating});
       };
       b.onkeydown=e=>{
        const dir={ArrowLeft:-1,ArrowRight:1}[e.key];
        if(dir){e.preventDefault();const item=items[Math.max(0,Math.min(4,i+dir))];item.focus();item.click()}
       };
      });
      $('nav').onpointerleave=()=>paint(rating);
      paint(rating);
    }
  }
  customElements.define(tag,CometRatingControl);
})();

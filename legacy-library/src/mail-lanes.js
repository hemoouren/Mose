(() => {
  const tag = 'motion-mail-lanes';
  if (customElements.get(tag)) return;

  class MailLanesControl extends HTMLElement {
    static observedAttributes = ["folder"];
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
        :host{display:block;width:min(364px,100%);container-type:inline-size;font:400 15px/1.38 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",system-ui,sans-serif;letter-spacing:0;font-optical-sizing:auto;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums;color:#20211f;color-scheme:light;text-align:left}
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

        .paper{padding:18px}
        header{padding:4px 4px 14px}
        strong{font-size:19px}
        output{padding:4px 8px;background:#f2f3f6;color:#63655e;border-radius:12px;font-size:12px}
        article{position:relative;overflow:hidden;border-radius:15px;margin-top:6px}
        section{position:absolute;right:0;top:0;height:100%;display:flex}
        section button{width:50px;background:#e3ece5;color:#396449}
        section button+button{background:#ffedce;color:#b7710d}
        .main{position:relative;z-index:1;background:#f6f6f4;width:100%;justify-content:flex-start;gap:10px;text-align:left;padding:12px;transition:transform .34s cubic-bezier(.25,1.15,.22,1);touch-action:pan-y}
        .main[aria-expanded=true]{transform:translateX(-100px)}
        b{display:grid;place-items:center;border-radius:50%;width:36px;height:36px;color:#32332f}
        small{display:block;margin-top:2px}
        i{margin-left:auto;width:7px;height:7px;background:#2f7e52;border-radius:50%}
        .star{font-size:13px;color:#ac6300}
        [aria-pressed=true] svg{fill:#ffc658}
        section{visibility:visible;transition:visibility 0s}section[aria-hidden=true]{visibility:hidden;transition-delay:.32s}.main:active:not(:disabled){scale:1}.main[aria-expanded=true]{border-radius:15px 0 0 15px}.main:not(:has(i[hidden])) span{font-weight:500}span .star{font-style:normal}.main b{font-size:14px;overflow:hidden;flex:none}.main b img{width:100%;height:100%;object-fit:cover;pointer-events:none}section svg{width:18px}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
      </style>
      <div class="paper"><header class="between"><strong></strong><output></output></header><article><button class="main"><b><img alt="" src="media/pink.webp"></b><span>Mira <em class="star" hidden>★</em><small class="sub">Print samples</small></span><i></i></button><section><button aria-label="Mark read"><svg data-icon="Letter" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.7 5.1h14.6a2.3 2.3 0 0 1 2.3 2.3v9.2a2.3 2.3 0 0 1-2.3 2.3H4.7a2.3 2.3 0 0 1-2.3-2.3V7.4a2.3 2.3 0 0 1 2.3-2.3ZM3.2 6.3l7.5 6a2 2 0 0 0 2.6 0l7.5-6"/></svg></button><button aria-label="Star"><svg data-icon="Star" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l3.1 6.6 7.2 1-5.2 5 1.3 7.1L12 18.3l-6.4 3.4 1.3-7.1-5.2-5 7.2-1Z"/></svg></button></section></article><article><button class="main"><b><img alt="" src="media/den.webp"></b><span>Luca <em class="star" hidden>★</em><small class="sub">Launch photos</small></span><i></i></button><section><button aria-label="Mark read"><svg data-icon="Letter" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.7 5.1h14.6a2.3 2.3 0 0 1 2.3 2.3v9.2a2.3 2.3 0 0 1-2.3 2.3H4.7a2.3 2.3 0 0 1-2.3-2.3V7.4a2.3 2.3 0 0 1 2.3-2.3ZM3.2 6.3l7.5 6a2 2 0 0 0 2.6 0l7.5-6"/></svg></button><button aria-label="Star"><svg data-icon="Star" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l3.1 6.6 7.2 1-5.2 5 1.3 7.1L12 18.3l-6.4 3.4 1.3-7.1-5.2-5 7.2-1Z"/></svg></button></section></article><article><button class="main"><b><img alt="" src="media/cap.webp"></b><span>Tess <em class="star" hidden>★</em><small class="sub">Notes on type</small></span><i></i></button><section><button aria-label="Mark read"><svg data-icon="Letter" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.7 5.1h14.6a2.3 2.3 0 0 1 2.3 2.3v9.2a2.3 2.3 0 0 1-2.3 2.3H4.7a2.3 2.3 0 0 1-2.3-2.3V7.4a2.3 2.3 0 0 1 2.3-2.3ZM3.2 6.3l7.5 6a2 2 0 0 0 2.6 0l7.5-6"/></svg></button><button aria-label="Star"><svg data-icon="Star" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l3.1 6.6 7.2 1-5.2 5 1.3 7.1L12 18.3l-6.4 3.4 1.3-7.1-5.2-5 7.2-1Z"/></svg></button></section></article></div>`;
      const $=selector=>root.querySelector(selector);
      const $$=selector=>Array.from(root.querySelectorAll(selector));
      const attr=(key,fallback)=>this.getAttribute(key)??fallback;
      const num=(key,fallback,min,max)=>{
        const n=Number(attr(key,fallback));
        return Number.isFinite(n)?Math.min(max,Math.max(min,n)):fallback;
      };
      const emit=detail=>this.dispatchEvent(new CustomEvent('mail-update',{detail,bubbles:true,composed:true}));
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
      $('strong').textContent=attr('folder','Inbox');
      const rows=$$('article');
      function open(index){
       rows.forEach((row,i)=>{
        row.firstChild.setAttribute('aria-expanded',i===index);
        row.lastChild.inert=i!==index;
        row.lastChild.style.visibility='';
         row.lastChild.setAttribute('aria-hidden',i!==index);
       });
      }
      rows.forEach((row,index)=>{
       const [b,readButton,starButton]=row.querySelectorAll('button');
       let read=index===2,starred=false,start=0,dx=0;
       const expanded=()=>b.getAttribute('aria-expanded')==='true';
       const paint=()=>{
        row.querySelector('i').hidden=read;
        row.querySelector('.star').hidden=!starred;
        readButton.setAttribute('aria-label',read?'Mark unread':'Mark read');
        starButton.setAttribute('aria-pressed',starred);
        fadeLabel($('output'),$$('i:not([hidden])').length+' unread');
       };
       paint();
       b.onpointerdown=e=>{start=e.clientX;dx=0;b.setPointerCapture(e.pointerId)};
       b.onpointermove=e=>{
        if(!b.hasPointerCapture(e.pointerId))return;
        dx=e.clientX-start;
        row.lastChild.style.visibility='visible';
        b.style.transition='none';
        b.style.transform='translateX('+Math.min(0,Math.max(-100,dx-(expanded()?100:0)))+'px)';
       };
       b.onpointerup=b.onpointercancel=()=>{
        b.style.transition='';b.style.transform='';
        open((Math.abs(dx)>32?dx<0:expanded())?index:-1);
       };
       b.onclick=e=>{if(!e.detail||Math.abs(dx)<6)open(expanded()?-1:index)};
       [readButton,starButton].forEach((button,i)=>button.onclick=()=>{
        if(i)starred=!starred;else read=!read;
        paint();open(-1);b.focus();emit({index,read,starred});
       });
      });
      open(-1);
    }
  }
  customElements.define(tag,MailLanesControl);
})();

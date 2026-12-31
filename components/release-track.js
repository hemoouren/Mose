(() => {
  const tag = 'motion-release-track';
  if (customElements.get(tag)) return;

  class ReleaseTrackControl extends HTMLElement {
    static observedAttributes = ["selected"];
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
        :host{display:block;width:min(350px,100%);container-type:inline-size;font:400 15px/1.38 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",system-ui,sans-serif;letter-spacing:0;font-optical-sizing:auto;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums;color:#20211f;color-scheme:light;text-align:left}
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

        .paper{background:#2f2f2f;color:#f7fff7;border:1px solid #26272533}
        nav{margin:18px 0;position:relative}
        nav:before,nav:after{content:"";position:absolute;left:9px;top:22px;bottom:22px;width:2px;background:#474945}
        nav:after{background:#36ff78;transform-origin:top;transform:scaleY(var(--s));transition:.4s}
        button{position:relative;z-index:1;height:44px;gap:16px;width:100%;font:13px ui-monospace,monospace;color:#c7c8c3}
        i{width:20px;height:20px;border:4px solid #2f2f2f;background:#424242;border-radius:50%;transition:.2s}
        [aria-pressed=true]{color:#36ff78}
        [aria-pressed=true] i{box-shadow:0 0 0 1px #a6ddb833;background:#36ff78}
        small{margin-left:auto;color:#d7d7d7}
        section{padding:16px;border-radius:14px;background:#262626;min-height:99px}
        p{font-size:13px;font-weight:400;color:#919191;margin:6px 0 0;line-height:1.5}
        svg{color:#36ff78}
        button[data-past] i{background:#36ff78}
        button[data-future]{color:#c7c8c366}
        button[data-future]:is(:hover,:focus-visible){color:#c7c8c3}
        section b{display:block;font-weight:500}button small{font-size:11.5px}button:active:not(:disabled){scale:1}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
      </style>
      <div class="paper"><header class="between"><strong>Release history</strong><svg data-icon="Radio" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"> <path d="M16.247 7.761a6 6 0 0 1 0 8.478" /> <path d="M19.075 4.933a10 10 0 0 1 0 14.134" /> <path d="M4.925 19.067a10 10 0 0 1 0-14.134" /> <path d="M7.753 16.239a6 6 0 0 1 0-8.478" /> <circle cx="12" cy="12" r="2" /> </svg></header><nav></nav><section aria-live="polite"><b></b><p></p></section></div>`;
      const $=selector=>root.querySelector(selector);
      const $$=selector=>Array.from(root.querySelectorAll(selector));
      const attr=(key,fallback)=>this.getAttribute(key)??fallback;
      const num=(key,fallback,min,max)=>{
        const n=Number(attr(key,fallback));
        return Number.isFinite(n)?Math.min(max,Math.max(min,n)):fallback;
      };
      const emit=detail=>this.dispatchEvent(new CustomEvent('version-select',{detail,bubbles:true,composed:true}));
      const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
      const cleanup=[];
      this.release=()=>cleanup.splice(0).forEach(fn=>fn());
      const versions=[['1.0','Apr 04','First edition','A unified workspace for notes, ideas and references.'],['1.1','Apr 16','Personal tags','Create custom tags and filter notes by color.'],['1.2','May 02','Offline mode','Keep reading without a connection. Changes sync on your return.'],['1.3','May 12','Shared collections','Invite collaborators with a single link.']];
      function select(index,fire=true){
       const [version,,title,body]=versions[index];
       $$('button').forEach((b,i)=>{
         b.setAttribute('aria-pressed',i===index);
         b.toggleAttribute('data-past',i<index);
         b.toggleAttribute('data-future',i>index);
       });
       $('nav').style.setProperty('--s',index/(versions.length-1));
       $('b').textContent=title;$('p').textContent=body;
       if(fire&&!reduced){
        [$('b'),$('p')].forEach((el,i)=>{
         el.getAnimations().forEach(a=>a.cancel());
         el.animate([{translate:'0 4px',opacity:.25},{translate:'0 0',opacity:1}],{duration:240,delay:i*38,easing:'ease-out',fill:'backwards'});
        });
       }
       if(fire)emit({version,index});
      }
      versions.forEach(([version,date],i)=>{
       const el=document.createElement('button');
       el.innerHTML=`<i></i>v${version}<small>${date}</small>`;
       el.onclick=()=>select(i);
       el.onkeydown=e=>{
        const step={ArrowUp:-1,ArrowDown:1}[e.key];
        if(step){e.preventDefault();const k=(i+step+4)%4;$$('button')[k].focus();select(k)}
       };
       $('nav').append(el);
      });
      select(Math.round(num('selected',2,0,3)),false);
    }
  }
  customElements.define(tag,ReleaseTrackControl);
})();

(() => {
  const tag = 'motion-radial-tools';
  if (customElements.get(tag)) return;

  class RadialToolsControl extends HTMLElement {
    static observedAttributes = ["expanded"];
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
        :host{display:block;width:min(303px,100%);container-type:inline-size;font:430 15px/1.38 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",system-ui,sans-serif;letter-spacing:0;font-optical-sizing:auto;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums;color:#333;color-scheme:light;text-align:left}
        *{box-sizing:border-box}
        button,input{font:inherit;letter-spacing:inherit;color:inherit}
        button{border:0;background:none;cursor:pointer;padding:0;display:inline-flex;align-items:center;justify-content:center;gap:8px;transition:scale .24s cubic-bezier(.17,.84,.32,1.15),transform .28s cubic-bezier(.2,1.14,.4,1),color .17s,background-color .2s,box-shadow .2s;touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none}
        button:active:not(:disabled){scale:.965;transition-duration:.085s}button:disabled{opacity:.45;cursor:default}
        :focus-visible{outline:2px solid #3869b8;outline-offset:3px}
        svg{display:block;flex:none}
        div{position:relative;height:176px}
        button{position:absolute;bottom:4px;left:50%;translate:-50%;background:white;width:clamp(36px,17cqw,48px);aspect-ratio:1;border-radius:50%;box-shadow:0 1px 4px #1617090c,inset 0 0 0 1px #777f8c33}
        button:hover{background:#f3f3f3}
        button:first-child{z-index:2;background:#333;color:white;width:56px;height:56px}
        button:first-child svg{transition:.4s;width:23px;height:23px}
        [aria-expanded=true] svg{transform:rotate(135deg)}
        button+button{transition:.38s cubic-bezier(.21,1.17,.32,1);transform:translate(var(--x),var(--y))}
        [aria-expanded=false]~button{transform:scale(.3);opacity:0;pointer-events:none}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
      </style>
      <div><button type="button" aria-label="Toggle tools"><svg data-icon="Plus" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"> <path d="M5 12h14" /> <path d="M12 5v14" /> </svg></button><button type="button" title="Letter" aria-label="Letter"><svg data-icon="Letter" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"> <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" /> <rect x="2" y="4" width="20" height="16" rx="2" /> </svg></button><button type="button" title="Camera" aria-label="Camera"><svg data-icon="Camera" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"> <path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z" /> <circle cx="12" cy="13" r="3" /> </svg></button><button type="button" title="Note" aria-label="Note"><svg data-icon="Note" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"> <path d="M21 9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z" /> <path d="M15 3v5a1 1 0 0 0 1 1h5" /> </svg></button><button type="button" title="Audio" aria-label="Audio"><svg data-icon="Audio" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"> <path d="M2 10v3" /> <path d="M6 6v11" /> <path d="M10 3v18" /> <path d="M14 8v7" /> <path d="M18 5v13" /> <path d="M22 10v3" /> </svg></button><button type="button" title="Link" aria-label="Link"><svg data-icon="Link" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"> <path d="m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13" /> <path d="m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11" /> <path d="m9 15 6-6" /> </svg></button></div>`;
      const $=selector=>root.querySelector(selector);
      const $$=selector=>Array.from(root.querySelectorAll(selector));
      const attr=(key,fallback)=>this.getAttribute(key)??fallback;
      const emit=detail=>this.dispatchEvent(new CustomEvent('tool-select',{detail,bubbles:true,composed:true}));
      const reduced=matchMedia('(prefers-reduced-motion: reduce)');
      let restore;
      this.release=()=>clearTimeout(restore);
      const [toggle,...items]=$$('button');
      const plus=toggle.firstElementChild;
      function open(state){
       clearTimeout(restore);
       if (!toggle.contains(plus)) toggle.replaceChildren(plus);
       toggle.setAttribute('aria-expanded',state);
       items.forEach((b,i)=>{
        b.inert=!state;
        b.style.transitionDelay=(state?i:4-i)*26+'ms';
       });
      }
      items.forEach((b,i)=>{
       const t=Math.PI*(.06+i*.22);
       b.style.setProperty('--x',-36*Math.cos(t)+'cqw');
       b.style.setProperty('--y',-108*Math.sin(t)-8+'px');
       b.onclick=()=>{
        const tool=b.title;
        open(false);
        toggle.focus({preventScroll:true});
        // Confirm the selection with its glyph, keeping the menu free of captions.
        const icon=b.firstElementChild.cloneNode(true);
        toggle.replaceChildren(icon);
        if (!reduced.matches) icon.animate([{opacity:.3,scale:.65},{opacity:1,scale:1}],{duration:230,easing:'ease-out'});
        restore=setTimeout(()=>toggle.replaceChildren(plus),740);
        emit({tool});
       };
      });
      open(attr('expanded','true')==='true');
      toggle.onclick=()=>open(toggle.getAttribute('aria-expanded')!=='true');
      $('div').onkeydown=e=>{if(e.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){e.stopPropagation();open(false);toggle.focus({preventScroll:true})}};
    }
  }
  customElements.define(tag,RadialToolsControl);
})();

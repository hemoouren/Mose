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
      <div><button type="button" aria-label="Toggle tools"><svg data-icon="Plus" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M12 5v14"/></svg></button><button type="button" title="Letter" aria-label="Letter"><svg data-icon="Letter" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.7 5.1h14.6a2.3 2.3 0 0 1 2.3 2.3v9.2a2.3 2.3 0 0 1-2.3 2.3H4.7a2.3 2.3 0 0 1-2.3-2.3V7.4a2.3 2.3 0 0 1 2.3-2.3ZM3.2 6.3l7.5 6a2 2 0 0 0 2.6 0l7.5-6"/></svg></button><button type="button" title="Camera" aria-label="Camera"><svg data-icon="Camera" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.4 6.7h2.8l1.5-2.3a.8.8 0 0 1 .7-.4h5.2a.8.8 0 0 1 .7.4l1.5 2.3h2.8a2 2 0 0 1 2 2v9.2a2 2 0 0 1-2 2H4.4a2 2 0 0 1-2-2V8.7a2 2 0 0 1 2-2ZM8.3 13a3.7 3.7 0 1 0 7.4 0 3.7 3.7 0 1 0-7.4 0"/></svg></button><button type="button" title="Note" aria-label="Note"><svg data-icon="Note" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.6 3.7h10.8a2.8 2.8 0 0 1 2.8 2.8V14L14 20.2H6.6a2.8 2.8 0 0 1-2.8-2.8V6.5a2.8 2.8 0 0 1 2.8-2.8ZM14 20v-4a2 2 0 0 1 2-2h4M8 8h8M8 12h3.8"/></svg></button><button type="button" title="Audio" aria-label="Audio"><svg data-icon="Audio" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6M8 5v14M12 2v20M16 7v10M20 9v6"/></svg></button><button type="button" title="Link" aria-label="Link"><svg data-icon="Link" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 15l6-6M8 10l-3 3a4.3 4.3 0 0 0 6 6l3-3M10 8l3-3a4.3 4.3 0 0 1 6 6l-3 3"/></svg></button></div>`;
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

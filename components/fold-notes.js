(() => {
  const tag = 'motion-fold-notes';
  if (customElements.get(tag)) return;

  class FoldNotesControl extends HTMLElement {
    static observedAttributes = ["open"];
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
        :host{display:block;width:min(344px,100%);container-type:inline-size;font:400 15px/1.38 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",system-ui,sans-serif;letter-spacing:0;font-optical-sizing:auto;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums;color:#20211f;color-scheme:light;text-align:left}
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

        article{position:relative;border-radius:17px 17px 0 0;background:#f7fff1;padding:4px 18px 22px;border:1px solid #c9ffa533}
        article+article{margin-top:-16px;background:#f2f1ff;border-color:#d2dff933;--number:#6890d2;--ink:#3367b0}
        article:last-child{background:#fafbfe;--number:#d2ce68;--ink:#948718}
        button{width:100%;height:52px;justify-content:flex-start}
        small{font:800 12px "Arial Narrow","Inter Tight",sans-serif;margin-right:6px;color:var(--number,#a7d268)}
        button strong{font-weight:400;color:var(--ink,#73b033)}
        svg{margin-left:auto;transition:.32s}
        [aria-expanded=true] svg{transform:rotate(135deg);background:transparent;color:#ababab}
        section{display:grid;grid-template-rows:0fr;transition:grid-template-rows .36s cubic-bezier(.2,.74,.25,1)}
        [aria-expanded=true]+section{grid-template-rows:1fr}
        p{min-height:0;overflow:hidden;margin:0;font-size:12px;font-weight:400;line-height:1.8}
        span{display:block;padding-bottom:16px;transition:.35s;transform-origin:top}
        [aria-expanded=false]+section span{transform:perspective(260px) rotateX(-42deg) translateY(-5px);opacity:0}
        button svg{width:22px;height:22px;padding:2px;box-sizing:border-box;border-radius:50%;background:#403f40;color:white}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
      </style>
      <article><button aria-controls="n0"><small>01</small><strong>Brief</strong><svg data-icon="Plus" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"> <path d="M5 12h14" /> <path d="M12 5v14" /> </svg></button><section id="n0"><p><span><slot name="note-1">Build a field guide to the hidden gardens of Lisbon.</slot></span></p></section></article><article><button aria-controls="n1"><small>02</small><strong>Palette</strong><svg data-icon="Plus" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"> <path d="M5 12h14" /> <path d="M12 5v14" /> </svg></button><section id="n1"><p><span><slot name="note-2">Pair apricot and sage with warm ivory paper.</slot></span></p></section></article><article><button aria-controls="n2"><small>03</small><strong>Format</strong><svg data-icon="Plus" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"> <path d="M5 12h14" /> <path d="M12 5v14" /> </svg></button><section id="n2"><p><span><slot name="note-3">Square format, exposed binding, 120 pages.</slot></span></p></section></article>`;
      const $=selector=>root.querySelector(selector);
      const $$=selector=>Array.from(root.querySelectorAll(selector));
      const attr=(key,fallback)=>this.getAttribute(key)??fallback;
      const num=(key,fallback,min,max)=>{
        const n=Number(attr(key,fallback));
        return Number.isFinite(n)?Math.min(max,Math.max(min,n)):fallback;
      };
      const emit=detail=>this.dispatchEvent(new CustomEvent('note-toggle',{detail,bubbles:true,composed:true}));
      const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
      const cleanup=[];
      this.release=()=>cleanup.splice(0).forEach(fn=>fn());
      let open=Math.round(num('open',1,0,3));
      function update(){
       $$('button').forEach((b,i)=>{
        b.setAttribute('aria-expanded',open===i+1);
        b.nextElementSibling.inert=open!==i+1;
       });
      }
      $$('button').forEach((b,i)=>b.onclick=()=>{
       open=open===i+1?0:i+1;update();emit({open});
      });
      update();
    }
  }
  customElements.define(tag,FoldNotesControl);
})();

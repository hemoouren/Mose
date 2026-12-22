(() => {
  const tag = 'motion-live-status';
  if (customElements.get(tag)) return;
  const template = document.createElement('template');
  template.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
    :host { display:inline-block; max-width:100%; vertical-align:middle; color:#1d1e1c; color-scheme:light; font:430 17px/1.32 "Inter Tight",-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif; letter-spacing:0; text-align:left; }
    :host([hidden]), [hidden] {display:none!important}
    *, *::before, *::after {box-sizing:border-box}
    button,input {margin:0; font:inherit; letter-spacing:inherit; color:inherit}
    button {border:0; padding:0; background:none; cursor:pointer; touch-action:manipulation; -webkit-tap-highlight-color:transparent; transition:transform .24s cubic-bezier(.22,1.15,.34,1)}
    button:active {transform:scale(.965)}
    button:disabled {cursor:default}
    button:focus-visible {outline:2px solid #3869b8; outline-offset:2px}
    svg {display:block;flex:none}
    button {height:56px;background:var(--bg);color:var(--ink);padding:0 22px;display:flex;gap:12px;justify-content:center;align-items:center;font-size:17px;border-radius:36px;min-width:126px;transition:background .25s,color .25s,transform .2s}
    i {position:relative;width:9px;height:9px;background:var(--dot);border-radius:50%}
    .breathe i::after {content:"";position:absolute;inset:0;background:var(--dot);border-radius:50%;animation:pulse 1.8s ease-out infinite}
    span span {display:inline-block;animation:in .32s cubic-bezier(.19,1.22,.33,1) backwards}
    @keyframes pulse {from {transform:scale(.9);opacity:.6} 75%,100% {transform:scale(2.3);opacity:0}}
    @keyframes in {from {opacity:0;transform:translateY(4px)}}
    @media (prefers-reduced-motion:reduce) {
      *,*::before,*::after {animation:none!important; transition:none!important}
    }

        :host{font-family:"Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;font-optical-sizing:auto;font-kerning:normal;font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent;text-rendering:optimizeLegibility}
        :where(button,input,select,textarea){font-family:inherit;font-variant-numeric:inherit}
        :where(button,[role=button],input):focus-visible{outline:2px solid #3869b8;outline-offset:3px}

        @media(hover:hover) and (prefers-reduced-motion:no-preference){
          button:not(:disabled):hover{filter:brightness(1.045)}
          button:not(:disabled):active{filter:brightness(.94)}
        }
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition-duration:0s!important;animation-duration:.001ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}
      </style>
  <button type="button"><i></i><span aria-live="polite"></span></button>`;

  class LiveStatus extends HTMLElement {
    static get observedAttributes() { return ["value","pulse"]; }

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
    disconnectedCallback() { this.dispose?.(); }
    attributeChangedCallback(name, before, after) {
      if (this.isConnected && before !== after && this.ready) this.mount();
    }

    mount() {
      this.dispose?.();
      this.ready = true;
      const host = this;
      const root = this.shadowRoot;
      root.replaceChildren(template.content.cloneNode(true));
      const $ = selector => root.querySelector(selector);
      const attr = (key, fallback) => host.getAttribute(key) ?? fallback;
      const emit = (type, detail) => host.dispatchEvent(new CustomEvent(type, { bubbles:true, composed:true, detail }));

      const states = [
        ['online','Online','#e3f4e8','#226444','#2c9962'],
        ['away','Away','#fff2d7','#914c06','#eb9d1a'],
        ['busy','Busy','#ffebed','#b1294d','#ef4568'],
        ['offline','Offline','#eeeFEB','#575960','#8b8d97']
      ];
      const button = $('button');
      const pulse = attr('pulse','true') !== 'false';
      let index = Math.max(0,states.findIndex(([id]) => id === attr('value','online')));
      function render() {
        const [value,label,bg,ink,dot] = states[index];
        button.style.cssText = '--bg:'+bg+';--ink:'+ink+';--dot:'+dot;
        button.classList.toggle('breathe',pulse && value !== 'offline');
        const text = document.createElement('span');
        text.textContent = label;
        button.setAttribute('aria-label',label + '. Switch status');
        $('span').replaceChildren(text);
        return {value,label};
      }
      button.onclick = () => {
        index = (index + 1) % states.length;
        emit('presence-change',render());
      };
      render();
    }
  }
  customElements.define(tag, LiveStatus);
})();

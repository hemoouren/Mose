(() => {
  const tag = 'motion-status-badges';
  if (customElements.get(tag)) return;
  const template = document.createElement('template');
  template.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
    :host { display:inline-block; max-width:100%; vertical-align:middle; color:#1d1e1c; color-scheme:light; font:430 16px/1.3 "Inter Tight",-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif; letter-spacing:0; text-align:left; }
    :host([hidden]), [hidden] {display:none!important}
    *, *::before, *::after {box-sizing:border-box}
    button,input {margin:0; font:inherit; letter-spacing:inherit; color:inherit}
    button {border:0; padding:0; background:none; cursor:pointer; touch-action:manipulation; -webkit-tap-highlight-color:transparent}
    button:disabled {cursor:default}
    button:focus-visible {outline:2px solid #3869b8; outline-offset:2px}
    svg {display:block;flex:none}
    :host {width:485px;container-type:inline-size}
    .set,.group {display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap}
    button {background:var(--bg); color:var(--fg);display:flex;gap:8px;align-items:center;padding:12px 16px; border-radius:40px; font-size:16px;font-weight:430; white-space:nowrap;transition:transform .25s cubic-bezier(.2,1.12,.3,1),box-shadow .2s;animation:arrive .37s cubic-bezier(.25,1.13,.3,1) backwards;animation-delay:var(--delay)}
    button:hover {transform:translateY(-1px)}
    .changed[aria-pressed="true"] {filter:saturate(1.25);transform:translateY(-2px)}
    button:active {transform:scale(.97)}
    button[data-key="progress"] svg {stroke-dasharray:2.9 4.17;animation:turn 2s linear infinite}
    button[data-key="success"][aria-pressed="true"] svg {animation:bounce .35s}
    @keyframes turn {to {transform:rotate(360deg)}}
    @keyframes bounce {50% {transform:scale(1.18)}}
    @keyframes arrive {from {opacity:0;scale:.91;translate:0 5px}}
    @container(max-width:458px){button{font-size:14px;gap:6px; padding:12px 14px;border-radius:40px}svg{width:18px}.set,.group{gap:8px}}
    @container(max-width:357px){.group{display:contents}}
    @media (prefers-reduced-motion:reduce) {
      *,*::before,*::after {animation:none!important; transition:none!important}
    }

        :host{font-family:"Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;font-optical-sizing:auto;font-kerning:normal;font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent;text-rendering:optimizeLegibility}
        :where(button,input,select,textarea){font-family:inherit;font-variant-numeric:inherit}
        :where(button,[role=button],input):focus-visible{outline:2px solid #3869b8;outline-offset:3px}
        .group{row-gap:10px}
        @media(hover:hover) and (prefers-reduced-motion:no-preference){
          button:not(:disabled):hover{filter:brightness(1.045)}
          button:not(:disabled):active{filter:brightness(.94)}
        }
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition-duration:0s!important;animation-duration:.001ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}
    .changed[aria-pressed=true]{font-weight:480}
      </style>
  <div class="set" role="group" aria-label="Status"><div class="group"></div><div class="group"></div><div class="group"></div></div>`;

  class StatusBadges extends HTMLElement {
    static get observedAttributes() { return ["value"]; }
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
      if (this.isConnected && before !== after) this.mount();
    }
    mount() {
      this.dispose?.();
      const host = this;
      const root = host.shadowRoot;
      root.replaceChildren(template.content.cloneNode(true));
      const $ = selector => root.querySelector(selector);
      const attr = (key, fallback) => host.getAttribute(key) ?? fallback;
      const emit = (type, detail) => host.dispatchEvent(new CustomEvent(type, { bubbles:true, composed:true, detail }));

      const items = [
        ['pending','Pending','#95521a','#fff0e3'," <path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\" /> <path d=\"M12 9v4\" /> <path d=\"M12 17h.01\" /> "],
        ['submitted','Submitted','#3e5c58','#e7efec'," <path d=\"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z\" /> <path d=\"M20.7 3.3 9.34 14.66\" /> "],
        ['review','In review','#835d12','#f9f1d8'," <path d=\"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719\" /> "],
        ['progress','In progress','#325b73','#e8f1f6'," <path d=\"M21 12a9 9 0 1 1-6.219-8.56\" /> "],
        ['success','Success','#286647','#e5f4e9'," <circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"m16 9-5.5 5.5L8 12\" /> "],
        ['failed','Failed','#ac443a','#fbeae6'," <circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"m15 9-6 6\" /> <path d=\"m9 9 6 6\" /> "],
        ['expired','Expired','#61635c','#eeeeeb'," <circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 6v6l4 2\" /> "]
      ];
      const groups = root.querySelectorAll('.group');
      let active = Math.max(0,items.findIndex(([key]) => key === attr('value','progress')));
      const buttons = items.map(([key,label,fg,bg,path],i) => {
        const button = document.createElement('button');
        button.innerHTML = '<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + path + '</svg>'+label;
        button.style.cssText = '--fg:'+fg+';--bg:'+bg+';--delay:'+(36*[1,2,3,0,4,5,6][i])+'ms';
        button.dataset.key = key;
        button.setAttribute('aria-pressed',String(i===active));
        button.onclick = () => {
          button.classList.add("changed");
          if (i===active) return;
          buttons[active].setAttribute('aria-pressed','false');
          active = i;
          button.setAttribute('aria-pressed','true');
          emit('status-change',{value:key,label});
        };
        button.onkeydown = event => {
          if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
          event.preventDefault();
          const next = buttons[(i + (event.key==='ArrowRight' ? 1 : -1) + items.length) % items.length];
          next.focus();
          next.click();
        };
        groups[i<2 ? 0 : i<5 ? 1 : 2].append(button);
        return button;
      });
    }
  }
  customElements.define(tag, StatusBadges);
})();

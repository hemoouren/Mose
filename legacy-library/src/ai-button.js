/*
MIT License

Copyright (c) 2026 Kubai087 and the Kubai Icons contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
(() => {
  const tag = 'motion-ai-button';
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
    :host {min-width:min(152px,100%)}
    button {display:flex;align-items:center;justify-content:center;position:relative;gap:10px;overflow:hidden;max-width:100%;min-width:100%;height:56px;padding:0 22px;border-radius:99px;color:#fff;font-size:17px;font-weight:430;background:#1e1f1d;letter-spacing:0;transition:transform .23s cubic-bezier(.2,1.14,.3,1),background .2s}
    button:hover {background:#2a2c2a}
    .stars {width:23px;height:23px;flex:none;transition:transform .44s cubic-bezier(.16,.78,.2,1.2)}
    button:not(.busy):hover .stars {transform:rotate(12deg) scale(1.07)}
    .stars path {transform-origin:center;animation:twinkle 3.5s ease-in-out infinite}
    .label {animation:rise .24s cubic-bezier(.21,.68,.2,1) both}
    .done .label {animation-delay:70ms}
    @keyframes rise {from{translate:0 4px;opacity:0}to{translate:none;opacity:1}}
    .check,.dots {display:none}
    .label {white-space:nowrap;text-overflow:ellipsis;overflow:hidden}
    .busy .stars {animation:spin .95s linear infinite}
    .busy .dots {display:flex;gap:6px}
    .busy .label,.done .stars {display:none}
    .dots i {width:4.5px;height:4.5px;border-radius:50%;background:#fff;animation:bob .8s infinite alternate}
    .dots i:nth-child(2){animation-delay:.145s}
    .dots i:nth-child(3){animation-delay:.29s}
    .done .check {display:block;animation:pop .32s cubic-bezier(.2,1.16,.28,1)}
    @keyframes twinkle {50% {transform:scale(.94);opacity:.86}}
    @keyframes spin {to {transform:rotate(360deg)}}
    @keyframes pop {from {transform:scale(.68) rotate(-18deg)}}
    @keyframes bob {60%,100% {transform:translateY(-3px);opacity:.5}}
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
  <button type="button">
    <svg class="stars" viewBox="0 0 32 32" aria-hidden="true" fill="currentColor"><path d="M20 6Q22 16 30 17Q33 18 30 19Q22 20 20 29Q19 32 18 29Q17 20 8 19Q5 18 8 17Q17 16 18 6Q19 3 20 6M7 1Q8 6 13 7Q14 7.5 13 8Q8 9 7 14Q6.5 15 6 14Q5 9 0 8Q-1 7.5 0 7Q5 6 6 1Q6.5 0 7 1"/></svg>
    <svg class="check" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M3.75 11.788L9.543 17.58L20.25 5.82"/></svg>
    <span class="label"></span><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>
  </button>`;

  class AiButton extends HTMLElement {
    static get observedAttributes() { return ["label","done","duration"]; }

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

      const button = $('button');
      const label = attr('label', 'Ask AI') || 'Ask AI';
      const done = attr('done', 'Done') || 'Done';
      const duration = Math.max(200, Math.min(30000, Number(attr('duration',1400)) || 1400));
      let timer;
      function show(state, text) {
        if (button.className === 'done' && !state) $('.label').replaceWith($('.label').cloneNode(false));
        button.className = state;
        button.setAttribute('aria-busy', String(state === 'busy'));
        button.setAttribute('aria-disabled', String(!!state));
        button.setAttribute('aria-label', text);
        $('.label').textContent = text;
      }
      show('', label);
      button.onclick = () => {
        if (button.className) return;
        button.style.width = button.offsetWidth + 'px';
        show('busy', 'Working…');
        timer = setTimeout(() => {
          show('done', done);
          timer = setTimeout(() => {
            show('', label);
            button.style.width = '';
          }, 1050);
          emit('ai-complete', { duration });
        }, duration);
        emit('ai-request', { label });
      };
      host.dispose = () => clearTimeout(timer);
    }
  }
  customElements.define(tag, AiButton);
})();

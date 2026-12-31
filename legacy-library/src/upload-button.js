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
  const tag = 'motion-upload-button';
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
    .box {display:flex;align-items:center;background:var(--control-surface,#fafbf8);max-width:100%;height:56px;border-radius:40px;border:1.5px dashed color-mix(in srgb, var(--control-edge,#a7aaa2) 20%, transparent);color:#4a4b50;transition:color .2s,background .2s,border-color .2s}
    button {display:flex;align-items:center;border-radius:15px}
    .main {height:100%;gap:12px;padding:0 22px;font-size:17px;min-width:0}
    .clear {width:42px;height:100%;justify-content:center;flex:none}
    .label {white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:182px}
    .arrow {transition:transform .27s cubic-bezier(.2,1.15,.35,1)}
    .box:hover .arrow {transform:translateY(-3px)}
    .box:hover{background:white;color:#242721;border-color:#595d5333}
    .selected,.selected:hover{background:#ebf5ed;color:#226040;border-color:#c3e3cb33}
    .selected {border-style:solid;border-width:1px}
    .selected .main {padding-right:0}
    .selected .cloud,.tick {display:none}
    .selected .tick {display:block;animation:pop .34s cubic-bezier(.16,1.22,.3,1)}
    @keyframes pop {from {opacity:0;transform:scale(.5) rotate(-25deg)}}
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
  <div class="box">
    <input type="file" hidden>
    <button type="button" class="main">
      <svg class="cloud" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M3.75 14.25V17.25A3 3 0 0 0 6.75 20.25H17.25A3 3 0 0 0 20.25 17.25V14.25"/><path class="arrow" d="M12 15.6L12 3.75"/><path class="arrow" d="M7 8.75L12 3.75L17 8.75"/></svg>
      <svg class="tick" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M7.5 12L11 15.5L17 9" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <span class="label"></span>
    </button>
    <button type="button" class="clear" aria-label="Clear files" hidden><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6L18 18M18 6L6 18" stroke="currentColor" stroke-linecap="round" stroke-width="2"/></svg></button>
  </div>`;

  class UploadButton extends HTMLElement {
    static get observedAttributes() { return ["label","accept","multiple"]; }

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

      const input = $('input');
      const main = $('.main');
      const clear = $('.clear');
      input.accept = attr('accept','');
      input.multiple = attr('multiple','true') !== 'false';
      function render(files) {
        const label = files.length > 1 ? files.length + ' files' : files[0]?.name;
        const field=$('.label');
        const previous=field.textContent;
        field.textContent = label || attr('label','Upload');
        if(previous && previous!==field.textContent && !matchMedia('(prefers-reduced-motion:reduce)').matches){
          field.getAnimations().forEach(a=>a.cancel());
          field.animate([{opacity:.25,translate:'0 4px'},{opacity:1,translate:'none'}],{duration:230,easing:'ease-out'});
        }
        $('.box').classList.toggle('selected',!!label);
        clear.hidden = !label;
        main.title = files.map(file => file.name).join(', ') || attr('label','Upload');
      }
      main.onclick = () => input.click();
      input.onchange = () => {
        const files = Array.from(input.files);
        if (!files.length) return;
        render(files);
        input.value = '';
        emit('file-select',{files});
      };
      clear.onclick = () => {
        render([]);
        main.focus();
        emit('file-clear',{files:[]});
      };
      render([]);
    }
  }
  customElements.define(tag, UploadButton);
})();

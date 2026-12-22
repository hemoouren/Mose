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
  const tag = 'motion-filter-chip';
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
    :host {position:relative}
    .chip {display:flex;align-items:center;max-width:100%;height:56px;border-radius:99px;background:white;border:1px solid #777f8c33}
    button {display:flex;align-items:center;border-radius:13px}
    .main {padding:0 16px 0 18px;gap:10px;min-width:0;height:100%;font-size:17px}
    .main svg {color:#787883}
    .main span, .panel span {text-overflow:ellipsis;white-space:nowrap;overflow:hidden}
    b {display:grid;place-items:center;min-width:22px;height:22px;padding:0 4px;background:#eeefec;color:#383934;border-radius:20px;font-size:13px;font-weight:480}
    .reset {width:42px;flex:none;color:#747771;height:100%;position:relative;justify-content:center}
    .reset::before {content:"";position:absolute;left:0;width:1px;height:21px;background:#e6e6e8}
    .reset:hover {color:#222426}
    .panel {position:absolute;background:white;padding:6px;width:204px;max-width:80vw;max-height:166px;overflow:auto;top:calc(100% + 9px);left:50%;translate:-50% 0;z-index:2;border-radius:16px;box-shadow:0 4px 12px #1e201b0f;border:1px solid #777f8c33;transform-origin:50% 0;animation:open .25s cubic-bezier(.2,1.2,.35,1)}
    .panel button {width:100%;gap:12px;justify-content:space-between;padding:10px 12px;font-size:15px;font-weight:430;border-radius:10px}
    .panel button:hover {background:#f4f5f2}
    .panel button:focus-visible {outline-offset:-3px}
    .panel i {flex:none;border:1.5px solid #69738233;width:17px;height:17px;border-radius:6px}
    [aria-pressed=true] i {background:#2b2c28;border-color:#2b2c2833}
    [aria-pressed=true] i::after {content:"";display:block;width:6px;height:10px;border:solid #fff;border-width:0 2px 2px 0;transform:translate(4px,1px) rotate(43deg)}
    @keyframes open {from {transform:scale(.93) translateY(-6px);opacity:0}}
    @media (prefers-reduced-motion:reduce) {
      *,*::before,*::after {animation:none!important; transition:none!important}
    }

        :host{font-family:"Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;font-optical-sizing:auto;font-kerning:normal;font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent;text-rendering:optimizeLegibility}
        :where(button,input,select,textarea){font-family:inherit;font-variant-numeric:inherit}
        :where(button,[role=button],input):focus-visible{outline:2px solid #3869b8;outline-offset:3px}
        .panel{transform-origin:top center}
        @media(hover:hover) and (prefers-reduced-motion:no-preference){
          button:not(:disabled):hover{filter:brightness(1.045)}
          button:not(:disabled):active{filter:brightness(.94)}
        }
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition-duration:0s!important;animation-duration:.001ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}
    .panel i{transition:background-color .17s,border-color .17s}.main svg{transition:color .18s}.main[aria-expanded=true] svg{color:#181b17}
      </style>
  <div class="chip">
    <button class="main" type="button" aria-expanded="false" aria-controls="panel"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M3.75 6L20.25 6"/><path d="M7.25 13L16.75 13"/><path d="M10.75 20L13.25 20"/></svg><span></span><b></b></button>
    <button class="reset" type="button" aria-label="Clear filters"><svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6L18 18M18 6L6 18" stroke="currentColor" stroke-linecap="round" stroke-width="2"/></svg></button>
  </div>
  <div class="panel" id="panel" hidden></div>`;

  class FilterChip extends HTMLElement {
    static get observedAttributes() { return ["label","options","selected"]; }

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

      const split = text => [...new Set(text.split(',').map(x => x.trim()).filter(Boolean))];
      const options = split(attr('options','Photos,Audio,Video,Documents'));
      const selected = new Set(split(attr('selected','Photos,Audio')).filter(item => options.includes(item)));
      const main = $('.main');
      const panel = $('.panel');
      const count = $('b');
      const reset = $('.reset');
      $('.main span').textContent = attr('label','Filter');
      const buttons = options.map(name => {
        const button = document.createElement('button');
        const text = document.createElement('span');
        text.textContent = name;
        button.append(text, document.createElement('i'));
        button.onclick = () => {
          if (selected.has(name)) selected.delete(name);
          else selected.add(name);
          render(true);
        };
        panel.append(button);
        return button;
      });
      function render(notify=false) {
        count.textContent = String(selected.size);
        count.hidden = reset.hidden = selected.size === 0;
        buttons.forEach((button,i) => button.setAttribute('aria-pressed',String(selected.has(options[i]))));
        if (!notify) return;
        if (!matchMedia('(prefers-reduced-motion:reduce)').matches) {
          count.animate([{transform:'scale(.8)'},{transform:'scale(1.14)'},{transform:'scale(1)'}],240);
        }
        emit('filter-change',{selected:[...selected],count:selected.size});
      }
      function open(expanded) {
        panel.hidden = !expanded;
        main.setAttribute('aria-expanded',String(expanded));
      }
      main.disabled = !options.length;
      main.onclick = () => open(panel.hidden);
      reset.onclick = () => {
        selected.clear();
        main.focus({preventScroll:true});
        open(false);
        render(true);
      };
      root.onkeydown = e => {
        if (e.key === 'Escape' && !panel.hidden) {
          e.stopPropagation();
          open(false);
          main.focus();
        }
      };
      const outside = e => { if (!e.composedPath().includes(host)) open(false); };
      document.addEventListener('pointerdown', outside, true);
      document.addEventListener('focusin', outside, true);
      host.dispose = () => {
        root.onkeydown = null;
        document.removeEventListener('pointerdown', outside, true);
        document.removeEventListener('focusin', outside, true);
      };
      render();
    }
  }
  customElements.define(tag, FilterChip);
})();

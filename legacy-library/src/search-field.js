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
  const tag = 'motion-search-field';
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
    :host {width:340px}
    form {box-sizing:border-box;width:158px;max-width:100%;height:56px;margin:0 auto;display:flex;align-items:center;gap:4px;border-radius:40px;padding:8px 10px 8px 18px;background:var(--control-surface,#eaebe8);transition:width .42s cubic-bezier(.17,1.2,.32,1),background .3s,box-shadow .3s}
    form:focus-within,form.filled {width:100%;background:#f5f5f3;box-shadow:inset 0 0 0 1px #777f8c33}
    :host(:not([data-mk-pointer])) form:focus-within {box-shadow:inset 0 0 0 1px #83a09133,0 0 0 3px #738d7f33}
    input {min-width:0;flex:1;outline:0;border:0;padding:0;background:transparent;line-height:40px;color:#25252a;font-weight:450;appearance:none}
    input::-webkit-search-cancel-button {display:none}
    input::placeholder {color:#777780}
    button {flex:none;display:grid;place-items:center;width:42px;height:42px;border-radius:50%;color:#4e5056}
    .go {background:#fff;box-shadow:0 1px 2px #1e211a0a}
    .clear {height:34px;width:32px;color:#787882}
    .tick,.sent .glass {display:none}
    .sent .tick {display:block;animation:pop .3s cubic-bezier(.19,1.21,.35,1);color:#149e60}
    @keyframes pop {from {transform:scale(.4);opacity:0}}
    @media (prefers-reduced-motion:reduce) {
      *,*::before,*::after {animation:none!important; transition:none!important}
    }

        :host{font-family:"Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;font-optical-sizing:auto;font-kerning:normal;font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent;text-rendering:optimizeLegibility}
        :where(button,input,select,textarea){font-family:inherit;font-variant-numeric:inherit}
        :where(button,[role=button],input):focus-visible{outline:2px solid #3869b8;outline-offset:3px}
        input::placeholder{color:var(--control-muted,#62655f)}
        @media(hover:hover) and (prefers-reduced-motion:no-preference){
          button:not(:disabled):hover{filter:brightness(1.045)}
          button:not(:disabled):active{filter:brightness(.94)}
        }
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition-duration:0s!important;animation-duration:.001ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}
      </style>
  <form role="search">
    <input type="search" autocomplete="off" enterkeyhint="search">
    <button type="button" class="clear" aria-label="Clear search" hidden><svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6L18 18M18 6L6 18" stroke="currentColor" stroke-linecap="round" stroke-width="2.4"/></svg></button>
    <button class="go" type="submit" aria-label="Search">
      <svg class="glass" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M3.75 10A6.25 6.25 0 1 1 16.25 10A6.25 6.25 0 1 1 3.75 10Z"/><path d="M14.419 14.419L20.25 20.25"/></svg>
      <svg class="tick" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M3.75 11.788L9.543 17.58L20.25 5.82"/></svg>
    </button>
  </form>`;

  class SearchField extends HTMLElement {
    static get observedAttributes() { return ["placeholder","value"]; }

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
      const form = $('form');
      input.placeholder = attr('placeholder','Search');
      input.setAttribute('aria-label',input.placeholder || 'Search');
      input.value = attr('value','');
      let timer;
      function update() {
        form.classList.toggle('filled',!!input.value);
        $('.clear').hidden = !input.value;
        form.classList.remove('sent');
      }
      function changed() {
        update();
        emit('query-change',{query:input.value});
      }
      function clear() {
        input.value = '';
        input.focus();
        changed();
      }
      input.oninput = changed;
      $('.clear').onclick = clear;
      form.onkeydown = e => {
        if (e.key !== 'Escape' || e.isComposing) return;
        e.preventDefault();
        e.stopPropagation();
        if (input.value) clear();
        else root.activeElement?.blur();
      };
      form.onsubmit = e => {
        e.preventDefault();
        input.focus();
        const query = input.value.trim();
        if (!query) return;
        clearTimeout(timer);
        form.classList.add('sent');
        timer = setTimeout(() => form.classList.remove('sent'),850);
        emit('query-submit',{query});
      };
      host.dispose = () => clearTimeout(timer);
      update();
    }
  }
  customElements.define(tag, SearchField);
})();

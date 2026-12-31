(() => {
  const tag = 'motion-align-switch';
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
    :host {width:210px}
    div {position:relative;display:flex;padding:6px;gap:0;background:var(--control-surface,#e9ebe7);border-radius:18px;isolation:isolate;touch-action:pan-y;user-select:none}
    button {display:grid;place-items:center;flex:1;height:44px;border-radius:13px;touch-action:pan-y}
    button[aria-checked="true"] {cursor:grab}
    button svg {pointer-events:none}
    i {position:absolute;background:white;border-radius:13px;border:1px solid #777f8c33;box-shadow:0 1px 2px #17201709;top:6px;bottom:6px;width:calc((100% - 12px) / 3);left:6px;z-index:-1;transition:transform .36s cubic-bezier(.21,1.23,.32,1)}
    .drag i {transition:none}
    .drag button {cursor:grabbing}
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
    button{color:var(--control-muted,#74776f);transition:color .22s,transform .19s}button:hover,button[aria-checked=true]{color:#1f211d}button[aria-checked=true] svg{animation:focus .23s ease-out}@keyframes focus{from{opacity:.48;translate:0 2px}}
      </style>
  <div role="radiogroup" aria-label="Text alignment"><i></i></div>`;

  class AlignSwitch extends HTMLElement {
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

      const group = $('div');
      const values = ['left','center','right'];
      let active = Math.max(0, values.indexOf(attr('value','left')));
      const buttons = values.map((value,index) => {
        const b = document.createElement('button');
        b.setAttribute('role', 'radio');
        b.setAttribute('aria-label', 'Align ' + value);
        const x = 3 + index * 3;
        b.innerHTML = '<svg width="23" height="23" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18M'+ x +' 12h12M3 19h18" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>';
        b.onclick = e => { if (!e.detail || !moved) select(index) };
        b.onkeydown = e => {
          const targets = {ArrowLeft:(index + 2)%3, ArrowRight:(index + 1)%3, Home:0, End:2};
          if (!Object.hasOwn(targets,e.key)) return;
          e.preventDefault();
          select(targets[e.key]);
        };
        group.append(b);
        return b;
      });
      function position(value) {
        $('i').style.transform = 'translateX(' + (100*value) + '%)';
      }
      function select(index, initial=false) {
        const changed = index !== active;
        active = index;
        position(index);
        buttons.forEach((b,i) => {
          b.setAttribute('aria-checked',String(i === index));
          b.tabIndex = i === index ? 0 : -1;
        });
        if (!initial) buttons[index].focus({preventScroll:true});
        if (changed) emit('align-change',{ value:values[index] });
      }
      select(active,true);
      let start, moved, pointer;
      const location = x => Math.min(2, Math.max(0,(x - group.getBoundingClientRect().left - 6) / $('i').getBoundingClientRect().width - .5));
      group.onpointerdown = e => {
        if (!e.isPrimary || e.button !== 0) return;
        moved = false;
        start = e.clientX;
        pointer = e.pointerId;
        e.target.setPointerCapture(pointer);
      };
      group.onpointermove = e => {
        if (e.pointerId !== pointer || Math.abs(start-e.clientX) < 4 && !moved) return;
        moved = true;
        group.classList.add('drag');
        position(location(e.clientX));
      };
      group.onpointerup = group.onpointercancel = e => {
        if (e.pointerId !== pointer) return;
        pointer = null;
        group.classList.remove('drag');
        if (moved) select(e.type === 'pointerup' ? Math.round(location(e.clientX)) : active);
      };
    }
  }
  customElements.define(tag, AlignSwitch);
})();

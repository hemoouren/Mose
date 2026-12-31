(() => {
  const tag = 'motion-avatar-chip';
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
    button {max-width:100%;height:56px;border-radius:40px;background:#fff;display:flex;align-items:center;gap:0;border:1px solid #777f8c33;padding:0 16px;font-size:17px;font-weight:430}
    .body {display:grid;grid-template-columns:1fr;transition:grid-template-columns .34s cubic-bezier(.25,1,.2,1),opacity .2s,transform .31s;transform-origin:left}
    .inner {display:flex;align-items:center;overflow:hidden;min-width:0;gap:10px}
    .avatar {overflow:hidden;position:relative;border-radius:50%;width:36px;height:36px;flex:none}
    img {position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
    .name {padding-right:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:175px}
    .icon {color:#777a74;transition:transform .35s cubic-bezier(.18,1.35,.4,1),color .2s}
    button:hover .icon {color:#e94d60}
    button.add .body {grid-template-columns:0fr;opacity:0;transform:translateX(-7px) scale(.89)}
    .add .icon, .add:hover .icon {transform:rotate(135deg);color:#252722}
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
    .avatar{transition:scale .25s ease-out}button.add .avatar{scale:.8}.name{transition:translate .32s,opacity .19s}.add .name{translate:-6px 0;opacity:0}
      </style>
  <button type="button">
    <span class="body"><span class="inner">
      <span class="avatar">
        <img alt="" draggable="false" src="media/pearl.webp">
      </span><span class="name"></span>
    </span></span>
    <svg class="icon" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6L18 18M18 6L6 18" stroke="currentColor" stroke-linecap="round" stroke-width="2"/></svg>
  </button>`;

  class AvatarChip extends HTMLElement {
    static get observedAttributes() { return ["name","src","removed"]; }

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

      const name = attr('name','Ella M.');
      const src = attr('src','');
      const button = $('button');
      let removed = attr('removed','false') !== 'false';
      $('.name').textContent = name;
      if (src) {
        const img = new Image();
        img.alt = '';
        img.onerror = () => img.remove();
        img.src = src;
        $('.avatar').append(img);
      }
      function update() {
        button.classList.toggle('add',removed);
        button.title = (removed ? 'Add ' : 'Remove ') + name;
        button.setAttribute('aria-label',button.title);
      }
      button.onclick = () => {
        removed = !removed;
        update();
        emit('member-change',{name, removed});
      };
      update();
    }
  }
  customElements.define(tag, AvatarChip);
})();

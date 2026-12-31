(() => {
  const tag = 'motion-toast-stack';
  if (customElements.get(tag)) return;
  const template = document.createElement('template');
  template.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
        :host{display:block;max-width:100%;container-type:inline-size;color-scheme:light;color:#202120;font:400 15px/1.35 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",sans-serif;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums;letter-spacing:0;text-align:left;--ease:cubic-bezier(.21,.8,.23,1)}
        :host([hidden]),[hidden]{display:none!important}
        *,*::before,*::after{box-sizing:border-box}
        button,input{font:inherit;letter-spacing:inherit;color:inherit;appearance:none;-webkit-appearance:none;border:none;margin:0;padding:0;background:transparent;cursor:pointer;-webkit-tap-highlight-color:transparent}
        button{touch-action:manipulation;transition:transform .22s var(--ease),background-color .18s,color .18s}
        button:disabled{cursor:default}
        button:focus-visible,input:focus-visible{outline:2px solid #3869b8;outline-offset:2px}
        svg{display:block;flex:none}
        :host{width:min(100%,374px)}
        .item{display:grid;grid-template-rows:1fr;padding-bottom:8px;transition:grid-template-rows .3s var(--ease) .11s,padding .3s var(--ease) .11s}
        .item.out{grid-template-rows:0fr;padding-bottom:0}
        .msg{min-height:0;overflow:hidden;animation:show .37s var(--ease) both;animation-delay:var(--delay)}
        .card{position:relative;display:flex;align-items:center;padding:14px 10px 14px 16px;gap:12px;min-height:73px;cursor:grab;user-select:none;touch-action:pan-y;background:white;border-radius:17px;border:1px solid #777f8c33;transition:transform .31s var(--ease),opacity .24s}
        .card:active{cursor:grabbing}
        .card>svg{color:var(--accent);width:35px;height:35px;background:var(--tint);padding:8px;border-radius:12px;stroke-width:1.8}
        .body{min-width:0;flex:1}
        strong,span{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
        strong{font-weight:500;font-size:15px;letter-spacing:0}
        span{font-weight:400;font-size:13px;letter-spacing:0;color:#737571;margin-top:2px}
        button{display:grid;place-items:center;width:36px;height:36px;border-radius:50%;flex:none;color:#7a7b75}
        button:focus-visible{outline-offset:-2px}
        button:hover{background:#f4f5f7;color:#222421}
        button:active{transform:scale(.91)}
        .reset{margin:6px auto 0;background:#fff;border:1px solid #777f8c33;width:40px;height:40px;color:#484944}
        .reset svg{transition:transform .32s var(--ease)}
        .reset:hover svg{transform:rotate(-65deg)}
        @keyframes show{from{opacity:0;transform:scale(.98) translateY(15px)}}
        @container(max-width:315px){.card{padding-left:10px;gap:8px}strong{font-size:14px}span{font-size:12px}}

        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
      </style>
  <div class="stack" aria-live="polite"></div>
  <button class="reset" aria-label="Replay notifications" title="Replay"><svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4v6h6M4 10a8.5 8.5 0 1 1 0 5"/></svg></button>`;

  class ToastStack extends HTMLElement {
    static get observedAttributes() { return ["count","messages"]; }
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

      const circle = 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0';
      const presets = [
        ['Upload complete','3 photos added to your library','#eaf6ef','#24764c',circle+'M7.5 12l3 3 6-6'],
        ['New comment','Ella left a note on your album','#f2f3f5','#41443e','M3 11.5A8.9 8.9 0 1 1 8 19.6L3 21l1.4-5A8.9 8.9 0 0 1 3 11.5ZM8 10h8M8 14h5'],
        ['Link expires soon','Your shared link expires in 1 day','#fdf2df','#a3641e',circle+'M12 6v6l3 1'],
        ['Added to favorites','Your photo is saved','#ffedea','#c34c3c','M12 21C1 13 1 9 3 6q4-5 9 0 5-5 9 0c2 3 2 7-9 15z']
      ];
      let count = Math.max(1,Math.min(4,parseInt(attr('count','4'),10)||4));
      try {
        const messages = JSON.parse(attr('messages','[]'));
        if (Array.isArray(messages) && messages.length) {
          count = Math.min(count,messages.length);
          messages.slice(0,count).forEach((m,i) => {
            if (typeof m?.title === 'string') presets[i][0] = m.title;
            if (typeof m?.body === 'string') presets[i][1] = m.body;
          });
        }
      } catch { /* Fall back to the built-in samples. */ }
      function show() {
        const stack = $('.stack');
        stack.replaceChildren();
        presets.slice(0,count).forEach(([title,body,tint,accent,path],index) => {
          const item = document.createElement('div');
          item.className = 'item';
          item.style.cssText = `--tint:${tint};--accent:${accent};--delay:${index*65}ms`;
          item.innerHTML = `<div class="msg"><div class="card">
            <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>
            <div class="body"><strong></strong><span></span></div>
            <button><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M6 18L18 6"/></svg></button>
          </div></div>`;
          const card = item.querySelector('.card');
          card.querySelector('strong').textContent = title;
          card.querySelector('span').textContent = body;
          const close = card.querySelector('button');
          close.setAttribute('aria-label','Dismiss '+title);
          let start = 0, id;
          function dismiss(sign) {
            if (item.inert) return;
            if (root.activeElement === close) $('.reset').focus({preventScroll:true});
            item.inert = true;
            item.classList.add('out');
            card.style.transition = '';
            card.style.transform = `translateX(${sign*100}%) rotate(${sign*7}deg)`;
            card.style.opacity = '0';
            emit('toast-dismiss',{index,title});
          }
          close.onclick = () => dismiss(1);
          card.onpointerdown = e => {
            if (e.button !== 0 || !e.isPrimary || close.contains(e.target)) return;
            id = e.pointerId;
            card.setPointerCapture(id);
            start = e.clientX;
            card.style.transition = 'none';
          };
          card.onpointermove = e => {
            if (e.pointerId !== id) return;
            const x = e.clientX-start;
            card.style.transform = `translateX(${x}px) rotate(${x/40}deg)`;
            card.style.opacity = 1-Math.min(.6,Math.abs(x/card.clientWidth));
          };
          card.onpointerup = card.onlostpointercapture = card.onpointercancel = e => {
            if (id !== e.pointerId) return;
            id = undefined;
            const x = e.clientX-start;
            card.removeAttribute('style');
            if (e.type==='pointerup' && Math.abs(x)>card.clientWidth*.24) dismiss(Math.sign(x));
          };
          stack.append(item);
        });
      }
      $('.reset').onclick = () => {
        if(!matchMedia('(prefers-reduced-motion: reduce)').matches) $('.reset svg').animate([{rotate:'0deg'},{rotate:'-360deg'}],{duration:440,easing:'ease-out'});
        show();
        emit('toast-replay',{count});
      };
      show();
    }
  }
  customElements.define(tag, ToastStack);
})();

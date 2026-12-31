(() => {
  const tag = 'motion-iris-lock';
  if (customElements.get(tag)) return;

  class IrisLockControl extends HTMLElement {
    static observedAttributes = ["label","target"];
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
    attributeChangedCallback(_,previous,next) {
      if (this.isConnected && previous!==next) this.mount();
    }
    mount() {
      const root=this.shadowRoot;
      root.innerHTML=`<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
        :host{display:block;width:min(346px,100%);container-type:inline-size;font:430 15px/1.38 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",system-ui,sans-serif;letter-spacing:0;font-optical-sizing:auto;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums;color:#20211f;color-scheme:light;text-align:left}
        *{box-sizing:border-box}
        button,input{font:inherit;letter-spacing:inherit;color:inherit}
        button{border:0;background:none;cursor:pointer;padding:0;display:inline-flex;align-items:center;justify-content:center;gap:8px;transition:scale .24s cubic-bezier(.17,.84,.32,1.15),transform .28s cubic-bezier(.2,1.14,.4,1),color .17s,background-color .2s,box-shadow .2s;touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none}
        button:active:not(:disabled){scale:.965;transition-duration:.085s}button:disabled{opacity:.45;cursor:default}
        :focus-visible{outline:2px solid #3338;outline-offset:3px}
        svg{display:block;flex:none}
        b{font-weight:480}
        strong{font-weight:480;letter-spacing:0}
        [hidden]{display:none!important}

        .paper{position:relative;background:#fff;color:#333;border-radius:18px;--ease:cubic-bezier(.23,.84,.23,1)}
        section{height:64px;position:relative;display:flex;align-items:center;gap:8px;padding:0 10px 0 18px;border-radius:inherit}
        fieldset{position:absolute;inset:-1px 0 0;pointer-events:none;min-width:0;margin:0;padding:0 12px;border:1px solid #3333;border-radius:inherit}
        legend{height:2px;overflow:hidden;max-width:0;white-space:nowrap;padding:0;visibility:hidden;font:inherit;font-size:12.8px;transition:max-width .18s var(--ease)}
        legend::before{content:attr(data-label);padding:0 5px}
        section:focus-within legend,input:not(:placeholder-shown)~fieldset legend{max-width:calc(80cqw - 54px);transition-delay:50ms}
        :host(:not([data-mk-pointer])) section:focus-within fieldset{border-width:2px}
        input{height:44px;flex:1;min-width:0;width:0;background:transparent;border:0;outline:0;color:#333;font-size:16px;padding:0}
        input:focus-visible{outline:none}
        label{position:absolute;top:50%;left:18px;line-height:20px;max-width:calc(100% - 68px);overflow:hidden;white-space:nowrap;text-overflow:ellipsis;cursor:text;font-size:16px;color:#737373;background:transparent;transform:translateY(-50%);transform-origin:left center;transition:transform .3s var(--ease),top .3s var(--ease),color .25s}
        section:focus-within label,input:not(:placeholder-shown)+label{top:0;transform:translateY(-50%) scale(.8);color:#333}
        button{width:40px;height:40px;color:#777;border-radius:12px;flex:none}
        button:hover{background:#f4f4f4;color:#333}
        button:active{transform:scale(.92)}
        .sub{position:absolute;right:14px;top:calc(100% + 10px);font-size:12px;line-height:16px;color:#666;font-variant-numeric:tabular-nums;transition:opacity .18s,transform .28s var(--ease)}
        .row{display:flex;position:absolute;gap:4px;top:calc(100% + 16px);left:14px;right:80px;transition:opacity .2s,transform .32s var(--ease)}
        .paper:not(.typing) :is(.row,.sub){opacity:0;transform:translateY(-6px)}
        i{height:4px;flex:1;background:#e2e2e2;border-radius:8px;overflow:hidden}
        i:before{content:'';display:block;height:100%;background:#777;border-radius:inherit;transform:translateX(-100%);transition:transform .22s var(--ease),background .2s}
        i.active:before{transform:none}.complete i:before{background:#333}
        button span{display:flex}
        :host{padding:28px 6px 40px;box-sizing:border-box}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
      </style>
      <div class="paper"><section><input type="password" id="pass" autocomplete="new-password" placeholder=" " spellcheck="false" autocapitalize="off"><label for="pass"></label><button aria-label="Reveal password" aria-pressed="false"><svg data-icon="Eye" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.3 12C4.8 7.3 8 5.4 12 5.4S19.2 7.3 21.7 12C19.2 16.7 16 18.6 12 18.6S4.8 16.7 2.3 12ZM8.9 12a3.1 3.1 0 1 0 6.2 0 3.1 3.1 0 1 0-6.2 0"/></svg><span hidden><svg data-icon="Hide" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18M6.05 7.4Q3.5 9.35 2.3 12C6 18.7 11.5 19.8 16.2 17.8M9.8 5.6C14 4.7 18.3 6.3 21.7 12q-.9 1.65-2.4 3.15M9.84 9.84a3.05 3.05 0 0 0 4.32 4.32"/></svg></span></button><fieldset aria-hidden="true"><legend></legend></fieldset></section><small class="sub"></small><div class="row" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div>`;
      const $=selector=>root.querySelector(selector);
      const $$=selector=>Array.from(root.querySelectorAll(selector));
      const attr=(key,fallback)=>this.getAttribute(key)??fallback;
      const num=(key,fallback,min,max)=>{
        const n=Number(attr(key,fallback));
        return Number.isFinite(n)?Math.min(max,Math.max(min,n)):fallback;
      };
      const emit=detail=>this.dispatchEvent(new CustomEvent('visibility-change',{detail,bubbles:true,composed:true}));
      const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
      const target=Math.round(num('target',12,1,256)),field=$('input'),button=$('button');
      const label=attr('label','Password').trim()||'Password';
      $('label').textContent=label;
      $('legend').dataset.label=label;
      field.oninput=()=>{
       const count=Array.from(field.value).length;
       $('.paper').classList.toggle('typing',count>0);
       $('.paper').classList.toggle('complete',count>=target);
       $('.sub').textContent=count+' / '+target;
       $$('i').forEach((el,i)=>el.classList.toggle('active',i<Math.min(count>=target?8:7,Math.ceil(count/target*8))));
      };
      field.oninput();
      button.onpointerdown=e=>{if(root.activeElement===field)e.preventDefault()};
      button.onclick=()=>{
       const visible=field.type==='password';
       const {selectionStart,selectionEnd}=field;
       field.type=visible?'text':'password';
       field.setSelectionRange(selectionStart,selectionEnd);
       button.setAttribute('aria-pressed',visible);button.setAttribute('aria-label',visible?'Hide password':'Reveal password');
       $('[data-icon=Eye]').style.display=visible?'none':'block';
       $('span').hidden=!visible;
       if(!reduced)button.querySelector(visible?"span":"[data-icon=Eye]").animate([{transform:'scaleY(1)'},{transform:'scaleY(.12)'},{transform:'scaleY(1)'}],230);
       emit({visible});
      };
    }
  }
  customElements.define(tag,IrisLockControl);
})();

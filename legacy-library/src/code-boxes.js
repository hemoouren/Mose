(() => {
  const tag = 'motion-code-boxes';
  if (customElements.get(tag)) return;

  class CodeBoxesControl extends HTMLElement {
    static observedAttributes = ["length"];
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
    disconnectedCallback() { this.release?.(); }
    attributeChangedCallback(_,previous,next) {
      if (this.isConnected && previous!==next) this.mount();
    }
    mount() {
      this.release?.();
      const root=this.shadowRoot;
      root.innerHTML=`<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
        :host{display:block;width:min(356px,100%);container-type:inline-size;font:430 15px/1.38 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",system-ui,sans-serif;letter-spacing:0;font-optical-sizing:auto;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums;color:#20211f;color-scheme:light;text-align:left}
        *{box-sizing:border-box}
        button,input{font:inherit;letter-spacing:inherit;color:inherit}
        button{border:0;background:none;cursor:pointer;padding:0;display:inline-flex;align-items:center;justify-content:center;gap:8px;transition:scale .24s cubic-bezier(.17,.84,.32,1.15),transform .28s cubic-bezier(.2,1.14,.4,1),color .17s,background-color .2s,box-shadow .2s;touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none}
        button:active:not(:disabled){scale:.965;transition-duration:.085s}button:disabled{opacity:.45;cursor:default}
        :focus-visible{outline:2px solid #3869b8;outline-offset:3px}
        svg{display:block;flex:none}
        b{font-weight:480}
        strong{font-weight:480;letter-spacing:0}
        [hidden]{display:none!important}
        .wrap{display:grid;place-items:center}
        .row{display:flex;align-items:center;gap:10px}
        .between{display:flex;align-items:center;justify-content:space-between;gap:10px}
        .paper{background:#fff;border:1px solid #777f8c33;box-shadow:0 2px 3px #191d1604;border-radius:21px;padding:22px}
        .sub{font-size:12px;letter-spacing:0;font-weight:430;color:#72746f}
        @keyframes lift{from{opacity:.12;transform:translateY(4px) scale(.985)}to{opacity:1;transform:none}}

        section{position:relative;display:flex;gap:6px;margin-top:18px}
        i{flex:1;height:52px;border-radius:11px;background:#f5f5f3;font-style:normal;font-size:21px;transition:.2s}
        section:focus-within .current{background:#e6ebf2}
        .full{background:#e9f1ec;color:#24563b;animation:lift .22s cubic-bezier(.22,.73,.28,1)}
        input{position:absolute;width:100%;height:100%;opacity:0;cursor:text;font-size:18px}
        output{font-size:12px;color:#737670}
        i{font-weight:430}:host(:not([data-mk-pointer])) section:focus-within .current{box-shadow:inset 0 0 0 1.5px #42464033}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
      </style>
      <div class="paper"><div class="between"><strong>Verification code</strong><output></output></div><section><input type="text" inputmode="numeric" autocomplete="one-time-code" aria-label="Verification code"></section></div>`;
      const $=selector=>root.querySelector(selector);
      const $$=selector=>Array.from(root.querySelectorAll(selector));
      const attr=(key,fallback)=>this.getAttribute(key)??fallback;
      const num=(key,fallback,min,max)=>{
        const n=Number(attr(key,fallback));
        return Number.isFinite(n)?Math.min(max,Math.max(min,n)):fallback;
      };
      const emit=detail=>this.dispatchEvent(new CustomEvent('code-complete',{detail,bubbles:true,composed:true}));
      const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
      // Replace interrupted labels in place so rapid input never queues text animations.
      const fadeLabel=(element,next,direction=1)=>{
        const text=String(next);
        if(element.textContent===text)return;
        const prior=element.textContent;
        element.textContent=text;
        if(!prior||reduced)return;
        element.getAnimations().filter(a=>a.id==='label-step').forEach(a=>a.cancel());
        element.animate([{opacity:.55,translate:'0 '+(direction*3)+'px'},{opacity:1,translate:'0 0'}],{
          id:'label-step',duration:185,easing:'cubic-bezier(.2,.78,.23,1)'
        });
      };
      const cleanup=[];
      this.release=()=>cleanup.splice(0).forEach(fn=>fn());
      const n=Math.round(num('length',6,4,8)),f=$('input');
      for(let i=0;i<n;i++){
       const el=document.createElement('i');el.className='wrap';$('section').append(el);
      }
      let last='';
      function update(){
       const code=f.value.replace(/\D/g,'').slice(0,n);
       if(f.value!==code)f.value=code;
       $$('i').forEach((el,i)=>{
        el.textContent=code[i]||'';
        el.classList.toggle('current',i===Math.min(f.selectionStart,n-1));
        el.classList.toggle('full',!!code[i]);
       });
       fadeLabel($('output'),code.length+' / '+n,code.length<last.length?-1:1);
       const done=code.length===n&&last!==code;last=code;
       if(done)emit({code});
      }
      f.oninput=f.onkeyup=f.onselect=update;
      f.onclick=e=>{
       const pos=Math.max(0,Math.floor(e.offsetX*n/f.clientWidth));
       f.setSelectionRange(pos,pos);update();
      };
      update();
    }
  }
  customElements.define(tag,CodeBoxesControl);
})();

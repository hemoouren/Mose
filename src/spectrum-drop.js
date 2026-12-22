(() => {
  const tag = 'motion-spectrum-drop';
  if (customElements.get(tag)) return;

  class SpectrumDropControl extends HTMLElement {
    static observedAttributes = ["hue"];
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
        :host{display:block;width:min(330px,100%);container-type:inline-size;font:430 15px/1.38 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",system-ui,sans-serif;letter-spacing:0;font-optical-sizing:auto;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums;color:#20211f;color-scheme:light;text-align:left}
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

        output{font:430 15px ui-monospace,monospace}
        article{margin:60px 0 26px;position:relative;height:14px;border-radius:12px;background:linear-gradient(90deg,#f44,#edee38,#26ed55,#2fdfec,#4b4bed,#f340ff,#f44)}
        input{position:absolute;width:100%;height:32px;top:-10px;opacity:0;margin:0;cursor:ew-resize}
        :host(:not([data-mk-pointer])) article:has(input:focus-visible){outline:2px solid #3869b8;outline-offset:4px}
        i{position:absolute;width:12px;height:20px;top:-3px;left:var(--h);translate:-50%;border-radius:12px;border:3px solid #fff3;box-shadow:0 1px 3px #0003;pointer-events:none}
        i:before{content:"";position:absolute;bottom:30px;left:50%;translate:-50%;rotate:45deg;width:30px;height:30px;border-radius:50% 50% 20% 50%;background:var(--color);box-shadow:inset 0 0 9.2px white,0 0 0 3px #fff3}
        button{height:36px;flex:1;border-radius:11px;box-shadow:inset 0 0 9.2px white}
        button:hover{transform:translateY(-2px)}
        button[aria-pressed=true]{box-shadow:inset 0 0 0 2px #fff3,inset 0 0 9.2px white,0 0 0 1px #eeeeee33}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
      </style>
      <div class="paper"><div class="between">Hue<output></output></div><article><input type="range" max="360" aria-label="Hue"><i></i></article><div class="row"><button></button><button></button><button></button><button></button><button></button></div></div>`;
      const $=selector=>root.querySelector(selector);
      const $$=selector=>Array.from(root.querySelectorAll(selector));
      const attr=(key,fallback)=>this.getAttribute(key)??fallback;
      const num=(key,fallback,min,max)=>{
        const n=Number(attr(key,fallback));
        return Number.isFinite(n)?Math.min(max,Math.max(min,n)):fallback;
      };
      const emit=detail=>this.dispatchEvent(new CustomEvent('hue-change',{detail,bubbles:true,composed:true}));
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
      const range=$('input');
      range.value=num('hue',264,0,360);
      function hex(h){
       return '#'+[0,8,4].map(n=>{
        const k=(n+h/30)%12;
        const v=.565-.38*Math.max(-1,Math.min(k-3,9-k,1));
        return Math.round(v*255).toString(16).padStart(2,'0');
       }).join('').toUpperCase();
      }
      function draw(e){
       const hue=+range.value,value=hex(hue);
       $('i').style.setProperty('--h',hue/3.6+'%');
       $('i').style.setProperty('--color',value);
       if(e===true)fadeLabel($('output'),value);else $('output').textContent=value;
       $$('button').forEach(button=>button.setAttribute('aria-pressed',button.getAttribute('aria-label')===value));
       if(e)emit({hue,hex:value});
      }
      range.oninput=draw;
      $$('button').forEach((b,i)=>{
       const h=[332,25,164,212,264][i];b.style.background=hex(h);
       b.setAttribute('aria-label',hex(h));
       b.onclick=()=>{
        range.value=h;draw(true);

        if(!reduced)$('i').animate([{transform:'translateY(-9px)'},{transform:'translateY(0)'}],300);
       };
      });
      draw();
    }
  }
  customElements.define(tag,SpectrumDropControl);
})();

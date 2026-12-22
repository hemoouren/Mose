(() => {
  const tag = 'motion-scroll-map';
  if (customElements.get(tag)) return;

  class ScrollMapControl extends HTMLElement {
    static observedAttributes = ["title"];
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
        :host{display:block;width:min(386px,100%);container-type:inline-size;font:400 15px/1.38 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",system-ui,sans-serif;letter-spacing:0;font-optical-sizing:auto;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums;color:#20211f;color-scheme:light;text-align:left}
        *{box-sizing:border-box}
        button,input{font:inherit;letter-spacing:inherit;color:inherit}
        button{border:0;background:none;cursor:pointer;padding:0;display:inline-flex;align-items:center;justify-content:center;gap:8px;transition:scale .24s cubic-bezier(.17,.84,.32,1.15),transform .28s cubic-bezier(.2,1.14,.4,1),color .17s,background-color .2s,box-shadow .2s;touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none}
        button:active:not(:disabled){scale:.965;transition-duration:.085s}button:disabled{opacity:.45;cursor:default}
        :focus-visible{outline:2px solid #3869b8;outline-offset:3px}
        svg{display:block;flex:none}
        b{font-weight:500}
        strong{font-weight:500;letter-spacing:0}
        [hidden]{display:none!important}
        .wrap{display:grid;place-items:center}
        .row{display:flex;align-items:center;gap:10px}
        .between{display:flex;align-items:center;justify-content:space-between;gap:10px}
        .paper{background:#fff;border:1px solid #777f8c33;box-shadow:0 2px 3px #191d1604;border-radius:21px;padding:22px}
        .sub{font-size:12px;letter-spacing:0;font-weight:400;color:#72746f}
        @keyframes lift{from{opacity:.12;transform:translateY(4px) scale(.985)}to{opacity:1;transform:none}}

        header{margin-bottom:18px}
        output{font:12px ui-monospace,monospace;color:#5c664d}
        section{height:232px;gap:20px!important}
        main{height:100%;overflow:auto;scrollbar-width:none;font-family:Georgia,"Songti SC",serif;font-size:17px;letter-spacing:0;line-height:1.55;font-weight:400;color:#42453e}
        p{margin:4px 0 16px}
        b{font:500 11px system-ui,sans-serif;letter-spacing:0;color:#757a69}
        aside{position:relative;width:45px;height:100%;flex-shrink:0;overflow:hidden;border-radius:6px;background:#f6f6f8}
        article{background:repeating-linear-gradient(transparent 0 3px,#cecec5 3px 5px);margin:0 4px;clip-path:polygon(0 0,90% 0,90% 20%,100% 20%,100% 50%,85% 50%,85% 72%,100% 72%,100% 86%,56% 86%,56% 96%,0 96%)}
        i{position:absolute;left:0;width:100%;background:#7c96542b;border:1px solid #7b905e33;border-radius:5px}
        input{position:absolute;inset:0;width:100%;height:100%;margin:0;writing-mode:vertical-lr;opacity:0;cursor:ns-resize}
        aside:focus-within{outline:2px solid #3869b8;outline-offset:2px}
        output{padding:4px 10px;background:#f5f6f8;border-radius:15px}aside input{z-index:2;touch-action:none}i{z-index:1;pointer-events:none}header strong{font-size:17px}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
      </style>
      <div class="paper"><header class="between"><strong></strong><output>0%</output></header><section class="row"><main tabindex="0"></main><aside><i></i><input type="range" value="0" aria-label="Reading position"></aside></section></div>`;
      const $=selector=>root.querySelector(selector);
      const $$=selector=>Array.from(root.querySelectorAll(selector));
      const attr=(key,fallback)=>this.getAttribute(key)??fallback;
      const num=(key,fallback,min,max)=>{
        const n=Number(attr(key,fallback));
        return Number.isFinite(n)?Math.min(max,Math.max(min,n)):fallback;
      };
      const emit=detail=>this.dispatchEvent(new CustomEvent('reading-progress',{detail,bubbles:true,composed:true}));
      const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
      const cleanup=[];
      this.release=()=>cleanup.splice(0).forEach(fn=>fn());
      const body=$('main'),map=$('aside'),f=$('input');
      $('strong').textContent=attr('title','Notes on space');
      const sections=[
       ['ROOM','Leave space around a small object and it begins to hold the room. Its edges gather light and its shadows seem to lengthen.'],
       ['SCALE','A single line can separate two pages. A larger gap can connect distant thoughts across a spread.'],
       ['RHYTHM','Watch a reader turn the page. Their hands pause at the edges. A gentle rhythm begins to take shape.'],
       ['BALANCE','Place a heavy letter on the left and a small, bright point far to the right. Observe how they hold each other in place.'],
       ['SILENCE','The last page holds a little white space. It invites the reader to stay a moment longer.']
      ];
      sections.forEach(([h,t])=>{
       body.insertAdjacentHTML('beforeend',`<div><b>${h}</b><p>${t}</p></div>`);
       map.append(document.createElement('article'));
      });
      function sync(e){
       const progress=Math.round(100*body.scrollTop/Math.max(1,body.scrollHeight-body.clientHeight));
       f.value=progress;$('output').textContent=progress+'%';
       $('i').style.top=100*body.scrollTop/Math.max(1,body.scrollHeight)+'%';
       if(e)emit({progress});
      }
      function resize(){
       const h=Math.max(1,body.scrollHeight);
       $('i').style.height=100*body.clientHeight/h+'%';
       const blocks=$$('main div');
       $$('article').forEach((a,i)=>a.style.height=100*((blocks[i+1]?.offsetTop??(blocks[0].offsetTop+h))-blocks[i].offsetTop)/h+'%');
       sync();
      }
      body.onscroll=sync;
      f.oninput=()=>{body.scrollTop=+f.value/100*(body.scrollHeight-body.clientHeight)};
      const observer=new ResizeObserver(resize);observer.observe(body);cleanup.push(()=>observer.disconnect());resize();
    }
  }
  customElements.define(tag,ScrollMapControl);
})();

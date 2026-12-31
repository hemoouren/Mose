(() => {
  const tag='motion-edition-picker';
  if (customElements.get(tag)) return;
  const template=document.createElement('template');
  template.innerHTML=`<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
    :host{display:block;width:min(100%,366px);container-type:inline-size;color-scheme:light;
      color:#17181a;font:400 15px/1.25 'Inter Tight',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;
      -webkit-font-smoothing:antialiased;font-feature-settings:"ss01","cv11";letter-spacing:0;
      --ease:cubic-bezier(.22,.85,.25,1);--spring:cubic-bezier(.2,1.19,.28,1);--line:#777f8c33}
    :host([hidden]),[hidden]{display:none!important}
    *,*::before,*::after{box-sizing:border-box}
    button,input{font:inherit;letter-spacing:inherit;border:0;margin:0;padding:0;background:none;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
    button{touch-action:manipulation}
    button:focus-visible{outline:2px solid #3869b8;outline-offset:3px}
    img,svg{display:block;pointer-events:none;user-select:none}
    .row{display:flex;align-items:center;justify-content:space-between}
    .panel{background:#fff;border-radius:6cqw;border:1px solid var(--line)}
    .panel{padding:2.25cqw}
    main{position:relative;isolation:isolate;display:grid;place-items:center;height:76cqw;overflow:hidden;
      border-radius:4.2cqw;background:linear-gradient(145deg,#d8d7d2,#e5e2dc 62%,#c6c3bd)}
    main:before,main:after{position:absolute;inset:-10%;content:'';pointer-events:none}
    main:before{background:linear-gradient(133deg,transparent 8%,#fffcf25e 38%,transparent 42%,#fff8e861 46%,#fff6da26 67%,transparent 70%);filter:blur(6px)}
    main:after{background:linear-gradient(125deg,transparent 48%,#fff9e727 50%,#fff9e70a 70%,transparent 73%);filter:blur(3px)}
    figure{margin:0;position:relative;isolation:isolate;height:auto;width:41cqw;aspect-ratio:210/297;
      padding:5.95cqw 4.4cqw;background:#f4f5f7;border:1.2cqw solid var(--frame,#242321);
      box-shadow:0 1px 1px #17161325,.7cqw 1.25cqw 1.25cqw #17131625,2cqw 3.1cqw 4cqw -1cqw #23190f3b,inset .35cqw .48cqw .55cqw #29241f50;
      transition:transform .55s var(--spring),border-color .26s}
    figure:after{content:'';position:absolute;inset:-1.2cqw;box-shadow:inset 0 .23cqw .13cqw #fff7,inset -.35cqw -.33cqw .18cqw #16151432}
    img{width:100%;height:100%;object-fit:cover;object-position:49% 50%}
    footer{padding:4.6cqw 3cqw 3cqw}
    aside{gap:2cqw;margin-bottom:4.15cqw}
    strong{font-size:5.4cqw;font-weight:500;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;letter-spacing:0}
    aside button{position:relative;display:grid;place-items:center;width:9.8cqw;aspect-ratio:1;border-radius:50%}
    aside button:before,aside button:after{content:'';border-radius:50%}
    aside button:before{width:6.4cqw;aspect-ratio:1;background:var(--tone);box-shadow:inset 0 0 0 1px var(--line),inset 0 1px 2px #0001;transition:scale .3s var(--spring)}
    aside button:after{position:absolute;inset:.75cqw;border:1px solid #22222233;opacity:0;scale:.7;transition:.28s var(--spring)}
    aside [aria-pressed=true]:after{opacity:1;scale:1}
    aside [aria-pressed=false]:hover:before{scale:1.13}
    aside button:active:before{scale:.84}
    aside button:nth-child(2):before{background:repeating-linear-gradient(81deg,#f4c99f56 0 1px,transparent 1px 3px),var(--tone)}
    nav{position:relative;display:grid;grid-template-columns:repeat(3,1fr);background:#f2f3f5;padding:1cqw;border-radius:3.5cqw;isolation:isolate;touch-action:pan-y}
    nav:before{content:'';position:absolute;inset:1cqw auto 1cqw 1cqw;width:calc((100% - 2cqw)/3);transform:translateX(var(--shift,200%));
      background:white;border-radius:2.65cqw;box-shadow:0 0 0 1px #777f8c33,0 2px 4px #191b1b0b;z-index:-1;transition:transform .42s var(--spring)}
    nav[data-drag]:before{transition:none}
    nav button{height:10.3cqw;min-height:33px;color:#79797b;font-weight:500;font-size:clamp(13px,4cqw,16px);transition:color .23s;touch-action:pan-y}
    nav button[aria-pressed=true]{color:#171818}
    @media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important}}
  </style>
  <section class="panel">
    <main><figure><img src="media/coast.webp" alt=""></figure></main>
    <footer>
      <aside class="row"><strong></strong><div class="row">
        <button type="button" aria-label="Ebony" style="--tone:#242321"></button>
        <button type="button" aria-label="Oak" style="--tone:#b28355"></button>
        <button type="button" aria-label="White" style="--tone:#fafbfc"></button>
      </div></aside>
      <nav><button type="button">A4</button><button type="button">A3</button><button type="button">A2</button></nav>
    </footer>
  </section>`;
  customElements.define(tag,class extends HTMLElement {
    static observedAttributes=['name'];
    constructor(){
      super();
      const root=this.attachShadow({mode:'open'});
      // Focus stays on the control during drag. Only keyboard navigation needs a ring.
      const keyboard = () => this.removeAttribute('data-mk-pointer');
      this.addEventListener('pointerdown', () => {
        this.setAttribute('data-mk-pointer', '');
      }, true);
      this.addEventListener('keydown', event => {
        if (/^(Tab|Arrow|Home|End|Page)/.test(event.key)) keyboard();
      }, true);
      this.addEventListener('blur', keyboard);
      root.append(template.content.cloneNode(true));
      const $=s=>root.querySelector(s),all=s=>Array.from(root.querySelectorAll(s));
      const reduced=matchMedia('(prefers-reduced-motion: reduce)');
      const emit=detail=>this.dispatchEvent(new CustomEvent('edition-change',{bubbles:true,composed:true,detail}));
      // Scroll vertically as usual. Horizontal swipes take over once the axis is clear.
      const swipe=(node,move,end)=>{
        let start=null,block=false;
        node.onpointerdown=e=>{
          if(!e.isPrimary||e.button!==0)return;
          block=false;
          (e.target.closest('button')||node).setPointerCapture(e.pointerId);
          start={id:e.pointerId,x:e.clientX,y:e.clientY,at:e.timeStamp,pos:e.clientX,speed:0};
        };
        node.onpointermove=e=>{
          if(!start||start.id!==e.pointerId)return;
          if(!e.buttons&&e.pointerType==='mouse'){start=null;return}
          const dx=e.clientX-start.x;
          if(!start.active){
            if(Math.abs(dx)<5)return;
            if(Math.abs(e.clientY-start.y)>Math.abs(dx)){start=null;return}

            start.active=true;
            block=true;
            node.dataset.drag='';
          }
          const dt=e.timeStamp-start.at;
          if(dt>0){
            start.speed=.28*start.speed+.72*(e.clientX-start.pos)/dt;
            start.pos=e.clientX;start.at=e.timeStamp;
          }
          move(dx/node.clientWidth);
        };
        node.onpointerup=node.onpointercancel=node.onlostpointercapture=e=>{
          if(!start||start.id!==e.pointerId)return;
          const s=start;
          start=null;
          if(!s.active)return;
          delete node.dataset.drag;
          const velocity=e.timeStamp-s.at<80?s.speed:0;
          const dx=e.type==='pointerup'?e.clientX-s.x+velocity*60:0;
          end(dx/node.clientWidth);
        };
        node.addEventListener('click',e=>{
          if(block&&e.detail!==0){e.preventDefault();e.stopImmediatePropagation()}
        },true);
      };
      const frames=all('aside button'),sizes=all('nav button'),tab=$('nav'),art=$('figure');
      let material=0,size=2;
      const scale=n=>{
        tab.style.setProperty('--shift',n*100+'%');
        art.style.transform='scale('+2**((n-2)/2)+')';
      };
      const show=(send=true)=>{
        frames.forEach((b,i)=>b.setAttribute('aria-pressed',i===material));
        sizes.forEach((b,i)=>b.setAttribute('aria-pressed',i===size));
        const selected=frames[material];
        art.style.setProperty('--frame',selected.style.getPropertyValue('--tone'));
        scale(size);
        if(send)emit({name:$('strong').textContent,frame:selected.getAttribute('aria-label'),size:sizes[size].textContent});
      };
      [frames,sizes].forEach((group,type)=>group.forEach((button,i)=>{
        button.onclick=()=>{if(type)size=i;else material=i;show()};
        button.onkeydown=e=>{
          const dir={ArrowLeft:-1,ArrowRight:1}[e.key];
          if(!dir)return;
          e.preventDefault();
          const next=group[(i+dir+3)%3];
          next.focus();next.click();
        };
      }));
      const clamp=x=>Math.max(0,Math.min(2,x));
      swipe(tab,x=>scale(clamp(size+x*3)),dx=>{size=clamp(size+Math.round(dx*3));show()});
      this.update=name=>{$('strong').textContent=name;$('img').alt=name};
      show(false);
    }
    connectedCallback(){this.read()}
    attributeChangedCallback(){if(this.isConnected)this.read()}
    read(){
      const raw=this.getAttribute('name')?.trim();
      this.update(raw || "Amalfi");
    }
  });
})();

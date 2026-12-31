(() => {
  const tag='motion-spine-shelf';
  if (customElements.get(tag)) return;
  const template=document.createElement('template');
  template.innerHTML=`<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
    :host{display:block;width:min(100%,452px);container-type:inline-size;color-scheme:light;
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
    nav{display:flex;align-items:end;justify-content:center;gap:1.25cqw;position:relative;padding:4cqw 0;touch-action:pan-y;user-select:none}
    button{height:var(--h);color:var(--ink);background:var(--paper);position:relative;flex:0 0 10cqw;overflow:hidden;
      border-radius:1.05cqw .75cqw .75cqw 1.05cqw;box-shadow:0 .6cqw 1cqw -.4cqw #0002,0 1.3cqw 3cqw -.9cqw #28181022;
      transition:flex-grow .58s var(--ease),transform .48s var(--spring);touch-action:pan-y}
    button[aria-pressed=true]{flex-grow:1;transform:translateY(-1.3cqw)}
    button[aria-pressed=false]:hover{transform:translateY(-2.2cqw)}
    nav[data-drag] button{transition:flex-grow .23s var(--ease)}
    .spine{position:absolute;inset:0;display:flex;align-items:center;justify-content:space-between;flex-direction:column;
      background:linear-gradient(90deg,#0c060725,#fff2 10%,#fff0 25%,#17110905 79%,#17110925 98%);
      box-shadow:inset 0 1px 1px #ffffff70,inset 0 -2px 2px #0001;padding:4cqw 0;
      opacity:1;transition:opacity .23s}
    b{writing-mode:vertical-rl;font-size:4.3cqw;font-weight:500;letter-spacing:0}
    em{font-size:2.65cqw;font-style:normal;font-variant-numeric:tabular-nums;font-weight:500}
    [aria-pressed=true] .spine{opacity:0}
    .jacket{position:absolute;inset:0;width:55cqw;overflow:hidden;background:var(--paper);transform:perspective(720px) rotateY(80deg);
      transform-origin:0 50%;transition:transform .64s var(--ease),opacity .32s;opacity:0}
    .jacket:after{content:"";position:absolute;inset:0;
      background:linear-gradient(90deg,#1714102e,#ffffff25 1.4%,#00000010 2.1%,#18141046 3.1%,#fff2 4.1%,transparent 6%,transparent 98.5%,#0000000f 100%);
      box-shadow:inset 0 1px 1px #fff6,inset 0 -2px 2px #0002}
    [aria-pressed=true] .jacket{transform:perspective(720px) rotateY(0);opacity:1}
    img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
    .jacket strong{display:block;position:absolute;left:4cqw;right:2.8cqw;top:3cqw;text-align:left;color:white;
      font-size:11.65cqw;font-weight:500;letter-spacing:0;line-height:.92;text-shadow:0 1px 12px #16161b44}
    button:nth-child(odd) strong{top:auto;bottom:4cqw}
    button:nth-child(2) img,button:nth-child(4) img{top:26%;height:74%}
    button:nth-child(2) strong,button:nth-child(4) strong{color:var(--ink);text-shadow:none}
    button:nth-child(odd) .jacket:before{content:"";position:absolute;inset:50% 0 0;z-index:1;background:linear-gradient(transparent,#17171954)}
    strong,.jacket:after{z-index:2}
    @media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important}}
  </style>
  <nav aria-label="书架"><button type="button" aria-label="Vessels" style="--h:57cqw;--paper:#cbdadf;--ink:#1e272c"><span class="spine"><b>Vessels</b><em>01</em></span><span class="jacket"><img src="media/coast.webp" alt="" draggable="false"><strong>Vessels</strong></span></button>
    <button type="button" aria-label="Shapes" style="--h:61cqw;--paper:#2b2a29;--ink:#faf8f3"><span class="spine"><b>Shapes</b><em>02</em></span><span class="jacket"><img src="media/cover.webp" alt="" draggable="false"><strong>Shapes</strong></span></button>
    <button type="button" aria-label="Terrain" style="--h:66cqw;--paper:#e9e3d5;--ink:#191817"><span class="spine"><b>Terrain</b><em>03</em></span><span class="jacket"><img src="media/alpine.webp" alt="" draggable="false"><strong>Terrain</strong></span></button>
    <button type="button" aria-label="Bodies" style="--h:60cqw;--paper:#f58754;--ink:#2c211f"><span class="spine"><b>Bodies</b><em>04</em></span><span class="jacket"><img src="media/mono.webp" alt="" draggable="false"><strong>Bodies</strong></span></button>
    <button type="button" aria-label="Aura" style="--h:63cqw;--paper:#f0ced4;--ink:#472a32"><span class="spine"><b>Aura</b><em>05</em></span><span class="jacket"><img src="media/amber.webp" alt="" draggable="false"><strong>Aura</strong></span></button></nav>`;
  customElements.define(tag,class extends HTMLElement {
    static observedAttributes=['index'];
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
      const emit=detail=>this.dispatchEvent(new CustomEvent('book-change',{bubbles:true,composed:true,detail}));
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
      const books=all('button');
      let current=2,start=null;
      const pick=(n,fire=true)=>{
        current=Math.max(0,Math.min(4,Math.round(n)));
        books.forEach((b,i)=>b.setAttribute('aria-pressed',i===current));
        if(fire)emit({index:current,title:books[current].getAttribute('aria-label')});
      };
      books.forEach((b,i)=>{
        b.onclick=()=>pick(i);
        b.onkeydown=e=>{
          const k={ArrowLeft:-1,ArrowRight:1}[e.key];
          if(k){e.preventDefault();pick((i+k+5)%5);books[current].focus()}
        };
      });
      swipe($('nav'),dx=>{
        start??=current;
        const n=Math.round(start-dx*4);
        if(n!==current)pick(n,false);
      },dx=>{pick(start-Math.round(dx*4));start=null});
      this.update=i=>pick(i,false);
    }
    connectedCallback(){this.read()}
    attributeChangedCallback(){if(this.isConnected)this.read()}
    read(){
      const raw=this.getAttribute('index')?.trim();
      this.update(raw && Number.isFinite(+raw) ? +raw : 2);
    }
  });
})();

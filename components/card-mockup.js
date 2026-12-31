(() => {
  const tag='motion-card-mockup';
  if(customElements.get(tag))return;
  const portrait='media/sage.webp';
  const sheets=[['Apricot','#ff9362'],['Mist','#bed1d7'],['Blush','#ffb9d1'],['Chalk','#eee9dc']];
  class CardMockup extends HTMLElement {
    static observedAttributes=['brand'];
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
      root.innerHTML=`<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
        :host{display:block;width:min(100%,412px);container-type:inline-size;color:#161719;font:450 14px/1.25 'Inter Tight',-apple-system,sans-serif;letter-spacing:0;color-scheme:light}
        :host([hidden]){display:none}
        *{box-sizing:border-box}
        button{background:none;border:0;color:inherit;font:inherit;padding:0;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
        button:focus-visible{outline:2px solid #3869b8;outline-offset:4px}
        .panel{padding:7cqw 6cqw 4cqw;background:#fff;border-radius:6cqw;border:1px solid #777f8c33;user-select:none}
        main{perspective:1000px}
        main button{position:relative;display:block;width:100%;aspect-ratio:1.73;touch-action:pan-y;cursor:grab}
        .sheet{position:absolute;inset:0;transform-style:preserve-3d;pointer-events:none;transition:transform .62s cubic-bezier(.22,.76,.14,1);will-change:transform}
        .drag .sheet{transition:none}
        .surface{position:absolute;inset:0;overflow:hidden;border-radius:.75cqw;backface-visibility:hidden;transform:translateZ(.6px);border:1px solid #777f8c33;box-shadow:0 .8cqw 1.6cqw -.5cqw #19110820,0 .18cqw .2cqw #17120e2e;display:grid;text-align:left;padding:3.8cqw 4cqw;transition:background-color .36s ease;isolation:isolate;background:var(--paper)}
        .surface:before,.surface:after{content:"";position:absolute;inset:0}
        .surface:after{background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 96 96' xmlns='http://www.w3.org/2000/svg' width='96' height='96'%3E%3Cfilter id='p'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.7' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Cpath d='M0 0h96v96H0z' filter='url(%23p)' opacity='.5'/%3E%3C/svg%3E");mix-blend-mode:multiply;opacity:.57}
        .surface:before{background:linear-gradient(115deg,transparent,#fff3 45%,transparent 61%);background-size:320% 100%;background-position:var(--gleam,35%) center;opacity:.85;z-index:1}
        .front{grid-template-columns:1fr 44%;align-content:space-between}
        img{display:block;width:100%;height:100%;position:absolute;object-fit:cover;object-position:50% 36%;inset:0;z-index:-1}
        .front img{left:auto;right:0;width:45%;filter:grayscale(.87) contrast(.97);mix-blend-mode:multiply}
        .mark{width:7cqw;height:7cqw}
        .name{margin:0;grid-column:1;align-self:end;font:400 10.167cqw/.9 'Inter Tight',-apple-system,sans-serif;max-width:38cqw;letter-spacing:0;overflow:hidden;overflow-wrap:anywhere;text-wrap:balance}
        .back{transform:rotateY(180deg) translateZ(.6px);color:#171819;grid-template-columns:minmax(0,1fr);align-content:space-between}
        .back span,.back strong{font-size:3.6cqw;font-weight:430}
        .back span:last-of-type{justify-self:end}
        .back strong{font-size:8cqw;letter-spacing:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        footer{display:flex;align-items:center;justify-content:space-between;margin-top:5cqw;gap:6px}
        nav{display:flex;align-items:center;gap:1cqw}
        nav button{width:8cqw;aspect-ratio:1;display:grid;place-items:center;border-radius:50%;transition:scale .2s}
        nav button:before{content:"";width:5.7cqw;height:5.7cqw;background:var(--tint);border-radius:50%;box-shadow:inset 0 0 0 1px #777f8c33}
        nav [aria-pressed=true]{scale:1.04}
        nav button:hover{scale:1.09}
        nav button:active{scale:.9}
        .flip{display:flex;align-items:center;gap:1.4cqw;color:#565759;font-weight:430;font-size:3.65cqw;padding:1.7cqw 2.8cqw;background:#f4f4f4;border-radius:99px}
        .flip svg{width:4.3cqw;transition:transform .48s cubic-bezier(.24,.75,.18,1)}
        .flip[aria-pressed=true] svg{transform:rotate(180deg)}
        @media(prefers-reduced-motion:reduce){*{transition:none!important}}
      </style><section class="panel">
        <main><button type="button" aria-label="翻转名片">
          <div class="sheet">
            <div class="surface front">
              <img alt="" draggable="false">
              <svg class="mark" fill="currentColor" role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>Visa</title><path d="M9.112 8.262L5.97 15.758H3.92L2.374 9.775c-.094-.368-.175-.503-.461-.658C1.447 8.864.677 8.627 0 8.479l.046-.217h3.3a.904.904 0 01.894.764l.817 4.338 2.018-5.102zm8.033 5.049c.008-1.979-2.736-2.088-2.717-2.972.006-.269.262-.555.822-.628a3.66 3.66 0 011.913.336l.34-1.59a5.207 5.207 0 00-1.814-.333c-1.917 0-3.266 1.02-3.278 2.479-.012 1.079.963 1.68 1.698 2.04.756.367 1.01.603 1.006.931-.005.504-.602.725-1.16.734-.975.015-1.54-.263-1.992-.473l-.351 1.642c.453.208 1.289.39 2.156.398 2.037 0 3.37-1.006 3.377-2.564m5.061 2.447H24l-1.565-7.496h-1.656a.883.883 0 00-.826.55l-2.909 6.946h2.036l.405-1.12h2.488zm-2.163-2.656l1.02-2.815.588 2.815zm-8.16-4.84l-1.603 7.496H8.34l1.605-7.496z"/></svg>
              <h2 class="name"></h2>
            </div>
            <div class="surface back"><span></span><strong>Image &amp; Direction</strong><span>Paris, FR</span></div>
          </div>
        </button></main>
        <footer><nav aria-label="纸张色样">${sheets.map(([name,color])=>'<button type="button" aria-label="'+name+'" style="--tint:'+color+'"></button>').join('')}</nav>
        <button type="button" class="flip"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"> <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" /> <path d="M21 3v5h-5" /> <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" /> <path d="M8 16H3v5" /> </svg> Flip</button></footer>
      </section>`;
      const $=selector=>root.querySelector(selector);
      $('img').src=portrait;
      const stage=$('main button'),sheet=$('.sheet'),swatches=Array.from(root.querySelectorAll('nav button'));
      const rm=matchMedia('(prefers-reduced-motion:reduce)');
      let back=false,paper=sheets[0][1],angle=0,drag=null,moved=false;
      this.render=notify=>{
        const brand=this.getAttribute('brand')?.trim()||'Caro Studio';
        $('.name').textContent=$('.back span').textContent=brand;
        $('.name').style.fontSize=Math.min(10.7,61/Math.max(...brand.split(/\s+/).map(s=>Array.from(s).length)),148/brand.length)+'cqw';
        sheet.style.setProperty('--paper',paper);
        for(const b of [stage,$('.flip')])b.setAttribute('aria-pressed',back);
        $('.front').setAttribute('aria-hidden',back);
        $('.back').setAttribute('aria-hidden',!back);
        swatches.forEach((b,i)=>b.setAttribute('aria-pressed',sheets[i][1]===paper));
        if(notify)this.dispatchEvent(new CustomEvent('card-change',{detail:{brand,back,paper},bubbles:true,composed:true}));
      };
      const tilt=(dx=0,dy=0,spin=0)=>{
        if(rm.matches){dx=dy=spin=0}
        sheet.style.transform='rotateX('+(-dy*13)+'deg) rotateY('+(angle+dx*19+spin)+'deg)';
        sheet.style.setProperty('--gleam',40+dx*80+'%');
      };
      const flip=direction=>{angle+=180*direction;back=!back;tilt();this.render(true)};
      stage.onpointerdown=e=>{
        if(e.button!==0||!e.isPrimary)return;
        drag={start:e.clientX,id:e.pointerId,span:stage.getBoundingClientRect().width};moved=false;stage.setPointerCapture(e.pointerId);
      };
      stage.onpointermove=e=>{
        const rect=stage.getBoundingClientRect(),dy=(e.clientY-rect.top)/rect.height-.5;
        if(drag){
          const dx=e.clientX-drag.start;
          if(Math.abs(dx)>4)moved=true;
          if(moved){stage.classList.add('drag');tilt(0,dy,Math.max(-178,Math.min(178,dx/drag.span*224)))}
        }else if(e.pointerType==='mouse')tilt((e.clientX-rect.left)/rect.width-.5,dy);
      };
      stage.onpointerup=e=>{
        if(drag?.id!==e.pointerId)return;
        const fraction=(e.clientX-drag.start)/drag.span;
        drag=null;stage.classList.remove('drag');
        if(moved&&Math.abs(fraction)>.24)flip(Math.sign(fraction));else tilt();
      };
      stage.onlostpointercapture=()=>{if(drag){drag=null;stage.classList.remove('drag');tilt()}};
      stage.onpointerleave=()=>{if(!drag)tilt()};
      stage.onclick=e=>{if(!e.detail||!moved)flip(1)};
      $('.flip').onclick=()=>flip(1);
      swatches.forEach((b,i)=>b.onclick=()=>{paper=sheets[i][1];this.render(true)});
    }
    connectedCallback(){this.render(false)}
    attributeChangedCallback(){if(this.isConnected)this.render(false)}
  }
  customElements.define(tag,CardMockup);
})();

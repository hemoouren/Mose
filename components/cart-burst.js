(() => {
  const tag='motion-cart-burst';
  if(customElements.get(tag))return;
  const photo='media/bag.webp';
  const options=[
    ['Tangerine','#d5631a','none'],
    ['Olive','#697043','hue-rotate(51deg) saturate(.33) contrast(1.24) brightness(.92)'],
    ['Noir','#302c2a','grayscale(1) contrast(1.58) brightness(.86)']
  ];
  class CartBurst extends HTMLElement {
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
      root.innerHTML=`<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
        :host{display:block;width:min(100%,316px);container-type:inline-size;font:450 15px/1.3 'Inter Tight',-apple-system,sans-serif;color:#171718;color-scheme:light;letter-spacing:0;font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased}
        :host([hidden]){display:none}
        *{box-sizing:border-box}
        article{position:relative;padding:2.8cqw;border:1px solid #777f8c33;background:white;border-radius:8.5cqw;user-select:none}
        button{font:inherit;color:inherit;cursor:pointer;display:grid;place-items:center;letter-spacing:inherit;padding:0;border:none;background:none;touch-action:manipulation;border-radius:99px;transition:scale .23s,background .22s;-webkit-tap-highlight-color:transparent}
        button:active:not(:disabled){scale:.95}
        button:focus-visible{outline:2px solid #3869b8;outline-offset:2px}
        section{position:relative;aspect-ratio:1.12;border-radius:6cqw;background:#f5f6f8;overflow:hidden;touch-action:pan-y;cursor:ew-resize}
        img{width:100%;height:100%;object-fit:cover;object-position:center 61%;pointer-events:none;display:block}
        header{position:absolute;z-index:1;top:6cqw;right:6cqw;display:flex;align-items:center;background:#ffffffe8;backdrop-filter:blur(9px);border-radius:99px;padding:0 3.4cqw;gap:1.8cqw;height:10.8cqw;font-size:4.2cqw;font-weight:480}
        header button{margin-left:-1.7cqw;width:8cqw;height:100%}
        header button:disabled{display:none}
        svg{display:block;width:5.7cqw;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
        .info{display:flex;align-items:center;justify-content:space-between;gap:1cqw;margin:4.4cqw 3.4cqw}
        .copy{overflow:hidden}
        strong{display:block;font-size:5.9cqw;font-weight:480;letter-spacing:0;white-space:nowrap;text-overflow:ellipsis;overflow:hidden}
        small{display:block;font-weight:400;color:#737375;font-size:4.15cqw;margin-top:.65cqw}
        nav{display:flex;gap:1cqw;flex:none}
        nav button{width:8.7cqw;aspect-ratio:1}
        nav button:before{content:"";width:6.2cqw;height:6.2cqw;border-radius:50%;background:var(--c);box-shadow:inset 0 1px 1px #fff4,inset 0 -1px 1px #0001}
        nav [aria-pressed=true]{scale:1.06}
        nav button:hover{scale:1.08}
        footer button{display:flex;justify-content:space-between;border-radius:99px;padding:4cqw 6cqw;width:100%;background:#1c1c1e;color:#fff;font-size:4.75cqw;font-weight:430}
        footer button:hover{background:#303031}
        footer b{font-weight:450;color:#fffd}
        .flight{position:absolute;pointer-events:none;z-index:2;width:29cqw;height:29cqw;border-radius:50%;border:1cqw solid #fff3;box-shadow:0 .9cqw 2cqw #27171026}
        @media(prefers-reduced-motion:reduce){*{transition:none!important}}
      </style><article>
        <section><img alt="" draggable="false"></section>
        <header><button type="button" disabled aria-label="移除最后一件"><svg viewBox="0 0 24 24"> <path d="M5 12h14" /> </svg></button><svg viewBox="0 0 24 24" aria-hidden="true"> <path d="M16 10a4 4 0 0 1-8 0" /> <path d="M3.103 6.034h17.794" /> <path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z" /> </svg><output aria-label="购物袋数量">0</output></header>
        <div class="info"><div class="copy"><strong></strong><small></small></div>
          <nav aria-label="商品颜色">${options.map(([label,color])=>'<button type="button" style="--c:'+color+'" aria-label="'+label+'"></button>').join('')}</nav>
        </div>
        <footer><button type="button"><span>Add to bag</span><b>$168</b></button></footer>
      </article>`;
      const $=q=>root.querySelector(q),rm=matchMedia('(prefers-reduced-motion:reduce)');
      const tile=$('article'),stage=$('section'),product=$('img'),cart=$('header'),remove=$('header button'),count=$('output'),tone=$('small');
      const variants=Array.from(root.querySelectorAll('nav button')),colors=[];
      product.src=photo;
      let current=0,drag=null;
      const choose=(i,dir)=>{
        const prior=current;
        current=(i+options.length)%options.length;
        variants.forEach((b,j)=>b.setAttribute('aria-pressed',current===j));
        const [name,,filter]=options[current];
        tone.textContent=name;
        product.style.filter=filter;
        product.style.transform='';
        if(!rm.matches&&prior!==current){
          const sign=dir||Math.sign(current-prior);
          product.getAnimations().forEach(a=>a.cancel());
          product.animate([{filter:options[prior][2],transform:'translateX('+(-4*sign)+'%) scale(1.09)'},{filter,transform:'none'}],{duration:390,easing:'cubic-bezier(.22,.84,.26,1)'});
          tone.animate([{opacity:.2,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:220,easing:'ease-out'});
        }
      };
      choose(0);
      variants.forEach((b,i)=>b.onclick=()=>choose(i));
      stage.onpointerdown=e=>{
        if(!e.isPrimary||e.button!==0)return;
        drag=e.clientX;stage.setPointerCapture(e.pointerId);
      };
      stage.onpointermove=e=>{
        if(drag===null||rm.matches)return;
        const d=Math.max(-.065,Math.min(.065,(e.clientX-drag)/stage.clientWidth*.3));
        product.style.transform='translateX('+100*d+'%) scale('+(1+Math.abs(d)*2.1)+')';
      };
      stage.onpointerup=e=>{
        if(drag===null)return;
        const delta=e.clientX-drag;
        if(Math.abs(delta)>stage.clientWidth*.14)choose(current-Math.sign(delta),-Math.sign(delta));
      };
      stage.onlostpointercapture=()=>{
        drag=null;
        if(product.style.transform&&!rm.matches)product.animate([{transform:product.style.transform},{transform:'none'}],{duration:240,easing:'ease-out'});
        product.style.transform='';
      };
      const change=add=>{
        if(add)colors.push(options[current][0]);else colors.pop();
        count.value=colors.length;remove.disabled=!colors.length;
        if(!rm.matches){
          const delay=add?360:0;
          count.getAnimations().forEach(a=>a.cancel());
          count.animate([{opacity:.42,transform:'translateY(3px)'},{opacity:1,transform:'none'}],{duration:180});
          cart.animate([{scale:1},{scale:1.13},{scale:.98},{scale:1}],{duration:310,delay});
          if(add){
            const item=product.cloneNode();
            item.className='flight';item.style.transform='';
            tile.append(item);
            const px=stage.offsetLeft+stage.offsetWidth*.5,py=stage.offsetTop+stage.offsetHeight*.5;
            const dx=cart.offsetLeft+cart.offsetWidth/2-px,dy=cart.offsetTop+cart.offsetHeight/2-py;
            item.style.left=px-item.offsetWidth/2+'px';item.style.top=py-item.offsetHeight/2+'px';
            const frames=Array.from({length:26},(_,i)=>{
              const u=i/25;
              return {opacity:Math.min(1,7*(1-u)),transform:'translate('+u*dx+'px,'+(dy*u+2.3*dy*u*(1-u))+'px) scale('+(1-.87*u*u)+') rotate('+(u*24)+'deg)'};
            });
            const flight=item.animate(frames,{duration:468,easing:'cubic-bezier(.41,.06,.49,1)'});
            flight.onfinish=flight.oncancel=()=>item.remove();
          }
        }
        this.dispatchEvent(new CustomEvent('cart-change',{bubbles:true,composed:true,detail:{count:colors.length,colors:colors.slice()}}));
      };
      remove.onclick=()=>change(false);
      $('footer button').onclick=()=>change(true);
    }
    connectedCallback(){this.attributeChangedCallback()}
    attributeChangedCallback(){this.shadowRoot.querySelector('strong').textContent=this.getAttribute('name')?.trim()||'Lina Mini'}
    disconnectedCallback(){this.shadowRoot.querySelectorAll('.flight').forEach(item=>item.remove())}
  }
  customElements.define(tag,CartBurst);
})();

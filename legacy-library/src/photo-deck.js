(() => {
  const tag = 'motion-photo-deck';
  if (customElements.get(tag)) return;
  const defaults = [
    ['Off duty','media/sage.webp'],
    ['Vermilion','media/amber.webp'],
    ['Still life','media/mono.webp']
  ];
  const arrow = '<svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg>';
  const heart = '<svg viewBox="0 0 24 24"><path d="M12 21C9 18 2 14 2 8a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 6-7 10-10 13Z"/></svg>';

  class PhotoDeck extends HTMLElement {
    static get observedAttributes() { return ['index','album','images']; }
    constructor() {
      super();
      const root = this.attachShadow({mode:'open'});
      // Focus stays on the control during drag. Only keyboard navigation needs a ring.
      const keyboard = () => this.removeAttribute('data-mk-pointer');
      this.addEventListener('pointerdown', () => {
        this.setAttribute('data-mk-pointer', '');
      }, true);
      this.addEventListener('keydown', event => {
        if (/^(Tab|Arrow|Home|End|Page)/.test(event.key)) keyboard();
      }, true);
      this.addEventListener('blur', keyboard);
      root.innerHTML = `<style>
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
        :host{width:min(100%,540px);font-size:14px}
        *{box-sizing:border-box}
        button{border:none;cursor:pointer;background:none;color:inherit;padding:0;font:inherit;display:grid;place-items:center;transition:transform .16s}
        button:active{transform:scale(.89)}
        :focus-visible{outline:2px solid #3869b8;outline-offset:2px}
        svg{display:block;width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}
        .stage{container-type:inline-size}
        .rail{height:min(353px,77cqw);position:relative;overflow:hidden;touch-action:pan-y;cursor:grab;user-select:none}
        .rail:active{cursor:grabbing}
        figure{margin:0;position:absolute;width:min(390px,79%);aspect-ratio:4/3;left:50%;top:7%;border-radius:min(5cqw,28px);padding:0;background:#fff;transition:transform .51s cubic-bezier(.22,.87,.21,1.035)}
        .drag figure,.initial figure{transition:none}
        img{height:100%;width:100%;object-fit:cover;border-radius:min(4.6cqw,24px);display:block;pointer-events:none}
        figcaption{display:flex;align-items:center;justify-content:space-between;position:absolute;bottom:7%;left:6%;right:6%;padding:8px 10px 8px 18px;background:#ffffff8a;backdrop-filter:blur(17px);-webkit-backdrop-filter:blur(17px);border-radius:18px;transition:opacity .23s .09s,translate .37s var(--ease) .07s}
        b{display:block;color:#333;font-size:16px;font-weight:500;letter-spacing:0}
        small{display:block;font-size:12px;color:#6d6e69;margin-top:2px}
        .copy{min-width:0;overflow:hidden}
        b,small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .like{color:#6d6e69;min-width:44px;height:42px}
        .like svg{width:22px;height:22px}
        .like[aria-pressed=true] svg,.pop svg{fill:#e44d40;stroke:#e44d40}
        .page{position:absolute;top:9%;left:7%;font-size:12px;color:white;padding:6px 12px;background:#1617135e;border-radius:30px;transition:opacity .25s}
        [inert] .page,[inert] figcaption{opacity:0;translate:0 5px;transition-delay:0s}
        nav{display:flex;width:fit-content;margin:0 auto 8px;background:white;border-radius:40px;align-items:center;padding:8px;border:1px solid #777f8c33}
        .step{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;color:#25272a;background:#f1f3f5;transition:background-color .18s,transform .16s,color .18s}
        .step:first-child svg{transform:rotate(180deg)}
        @media(hover:hover){.step:enabled:hover{background:#e3e6e9}}
        .step:enabled:active{background:#dce0e4;transform:scale(.9)}
        .step:disabled{background:#f6f7f8;color:#b9bec5;cursor:default;transform:none}
        .pips{display:flex;margin:0 12px}
        .pip{width:22px;height:34px}
        .pip:before{content:'';width:8px;height:8px;border-radius:10px;background:#d7d8d4;transition:width .32s var(--ease),background .22s}
        .pip[aria-current=true]:before{background:#242522;width:18px}
        .pop{z-index:1;pointer-events:none;position:absolute;top:38%;left:50%;color:white;animation:burst .69s both}
        .pop svg{width:73px;height:73px;transform:translate(-50%,-50%);stroke:white;stroke-width:1;}
        .pop i{position:absolute;left:0;top:0;background:var(--c);width:6px;height:12px;border-radius:4px;transform:rotate(var(--a)) translateY(-68px)}
        @keyframes burst {0%{transform:scale(.01) rotate(-25deg)}40%{transform:scale(1.1) rotate(6deg)}63%{transform:scale(1)}100%{opacity:0;transform:translateY(-30px) scale(1.15)}}
        @container(max-width:410px){figcaption{padding:4px 4px 4px 12px;border-radius:13px}b{font-size:15px}small{font-size:11px}}

        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
      </style>
      <div class="stage" role="group" aria-label="相册">
        <div class="rail"></div>
        <nav><button type="button" class="step" aria-label="上一张">${arrow}</button><div class="pips"></div><button type="button" class="step" aria-label="下一张">${arrow}</button></nav>
      </div>`;
      this.rail = root.querySelector('.rail');
      this.steps = root.querySelectorAll('.step');
      this.steps.forEach((b,i) => b.onclick = () => this.select(this.index + (i ? 1 : -1)));
      this.rail.onpointerdown = e => {
        if (!e.isPrimary || e.button !== 0 || e.target.closest('button')) return;
        this.drag = {x:e.clientX,id:e.pointerId,last:e.clientX,at:e.timeStamp,speed:0};
        this.rail.setPointerCapture(e.pointerId);
        this.rail.classList.add('drag');
      };
      this.rail.onpointermove = e => {
        if (this.drag?.id !== e.pointerId) return;
        const d=this.drag,dt=Math.max(1,e.timeStamp-d.at);
        d.speed=dt>75?0:d.speed*.44+.56*(e.clientX-d.last)/dt;
        d.last=e.clientX;d.at=e.timeStamp;
        this.render((e.clientX-d.x)/this.stride());
      };
      this.rail.onpointerup = e => {
        if (this.drag?.id !== e.pointerId) return;
        const start=this.drag.x, velocity=e.timeStamp-this.drag.at>75?0:this.drag.speed;
        this.drag = null;
        this.rail.classList.remove('drag');
        const x = e.clientX-this.rail.getBoundingClientRect().left-this.rail.clientWidth/2;
        const distance = e.clientX - start;
        const projected=distance+Math.min(1.35,Math.max(-1.35,velocity))*95;
        this.select(this.index+(Math.abs(distance)>6&&Math.abs(projected)>this.stride()*.14 ? -Math.sign(projected) :
          Math.abs(x) > this.cards[0].offsetWidth*.51 ? Math.sign(x) : 0));
      };
      this.rail.onlostpointercapture = () => {
        if (!this.drag) return;
        this.drag = null;
        this.rail.classList.remove('drag');
        this.render();
      };
      root.addEventListener("keydown", e => {
        if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
        e.preventDefault();
        this.select(this.index+(e.key==='ArrowRight'?1:-1));
        this.pips[this.index].focus();
      });
    }
    connectedCallback(){ this.build(); }
    attributeChangedCallback(attr) {
      if (!this.isConnected) return;
      if (attr==='index') this.select(Number(this.getAttribute('index')),false);
      else if (attr==='album' && this.cards) {
        this.cards.forEach(c=>c.querySelector('small').textContent=this.getAttribute('album')||'Portraits');
      } else this.build();
    }
    build() {
      let list;
      try { list = JSON.parse(this.getAttribute('images')); } catch {}
      if (!Array.isArray(list) || list.length<2 || list.some(item=>!item || typeof item.src !== 'string')) {
        list = defaults.map(([title,src]) => ({title,src}));
      }
      this.items = list.slice(0,6);
      const pips = this.shadowRoot.querySelector('.pips');
      pips.replaceChildren();
      this.rail.replaceChildren();
      this.rail.classList.add('initial');
      this.cards = [];
      this.pips = [];
      this.items.forEach(({src,title},i) => {
        const card = document.createElement('figure');
        card.innerHTML = `<img draggable="false"><span class="page">${i+1} / ${this.items.length}</span>
          <figcaption><span class="copy"><b></b><small></small></span><button type="button" class="like" aria-label="收藏" aria-pressed="false">${heart}</button></figcaption>`;
        card.querySelector('img').src = src;
        card.querySelector('img').alt = title || '';
        card.querySelector('b').textContent = title || 'Photo '+(i+1);
        card.querySelector('small').textContent = this.getAttribute('album') || 'Portraits';
        const like = card.querySelector('.like');
        like.onclick = () => {
          const liked = like.getAttribute('aria-pressed') !== 'true';
          like.setAttribute('aria-pressed',liked);
          if (liked) {
            const pop = document.createElement('span');
            pop.className='pop';
            pop.innerHTML = heart+Array.from({length:13},(_,j) =>
              `<i style="--a:${j*360/13}deg;--c:${['#efb451','#df6754','#ffeacc','#ec8052'][j%4]}"></i>`).join('');
            card.append(pop);
            setTimeout(()=>pop.remove(),700);
          }
          this.emit('like-change',{index:i,liked});
        };
        this.rail.append(card);
        this.cards.push(card);
        const pip = document.createElement('button');
        pip.className='pip';
        pip.type='button';
        pip.setAttribute('aria-label','第 '+(i+1)+' 张');
        pip.onclick=()=>this.select(i);
        pips.append(pip);
        this.pips.push(pip);
      });
      this.select(Number(this.getAttribute('index')),false);
      void this.rail.offsetWidth;
      this.rail.classList.remove('initial');
    }
    stride(){return Math.max(1,this.cards[0].offsetWidth*1.04)}
    render(delta=0) {
      this.cards.forEach((card,i) => {
        const edge=(this.index===0&&delta>0)||(this.index===this.cards.length-1&&delta<0);
        const shift=edge ? delta/(1+Math.abs(delta)*6) : Math.min(1,Math.max(-1,delta));
        const d=i-this.index-shift;
        const scale=1-Math.min(1,Math.abs(d))*.12;
        card.style.transform=`translate(${-50+d*104}%,${Math.abs(d)*12}%) rotate(${d*8}deg) scale(${scale})`;
        card.inert=i!==this.index;
        this.pips[i].setAttribute('aria-current',i===this.index);
      });
      this.steps[0].disabled=this.index===0;
      this.steps[1].disabled=this.index===this.cards.length-1;
    }
    select(index,notify=true) {
      const old=this.index;
      this.index=Math.max(0,Math.min(this.cards.length-1,Math.round(index)||0));
      this.render();
      if (notify && old!==this.index) this.emit('photo-change',{index:this.index});
    }
    emit(type,detail){ this.dispatchEvent(new CustomEvent(type,{detail,bubbles:true,composed:true})); }
  }
  customElements.define(tag,PhotoDeck);
})();

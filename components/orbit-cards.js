(() => {
  const tag = 'motion-orbit-cards';
  if (customElements.get(tag)) return;
  const photos = ['media/cover.webp','media/amber.webp','media/mono.webp'];
  const star = 'media/prism-still.webp';
  const tau = 2*Math.PI;
  const template = [
    '<img><strong>In Bloom <b>♥</b></strong>',
    '<header>Today <em>☷</em></header><small>Choose photos</small><small>Review the edit</small><small>Share album</small>',
    '<img><i>▎▎▌▍▌▏</i><strong>In Bloom</strong><div>Motion Studies</div><footer>◀ ◆ ▶</footer>',
    '<u>◷ Pending</u><u>◌ In progress</u><u>✓ Success</u>'
  ];
  class OrbitCards extends HTMLElement {
    static get observedAttributes(){return ['heading','accent','speed'];}
    constructor(){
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
      root.innerHTML=`<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
        :host{display:block;width:min(576px,100%);container-type:inline-size;font-family:"Inter Tight",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
        *{box-sizing:border-box}
        button{width:100%;aspect-ratio:4/3;display:grid;place-items:center;position:relative;overflow:hidden;isolation:isolate;border:0;padding:0;border-radius:5.4cqw;background:radial-gradient(circle closest-side at center,#2b6fdd,#4572ed 50%,#6075fd);color:white;cursor:grab;touch-action:none;font:inherit;user-select:none;box-shadow:inset 0 1px #fff4,0 12px 32px #181d781c}
        button:active{cursor:grabbing}
        button:focus-visible{outline:2px solid #3869b8;outline-offset:4px}
        h2{position:absolute;inset:auto 16%;font-size:10.8cqw;line-height:.96;font-weight:400;letter-spacing:0;margin:0;transition:.46s cubic-bezier(.12,.87,.16,1.18);overflow-wrap:anywhere;pointer-events:auto;cursor:pointer}
        h2 span{display:block;color:#eaff6d}
        .orbit{position:absolute;inset:0;pointer-events:none;transition:transform .53s cubic-bezier(.24,.87,.26,1)}
        .planet{position:absolute;width:18.2%;aspect-ratio:1/1.11;left:50%;top:50%;will-change:transform}
        article{height:100%;border-radius:2.1cqw;background:white;color:#181823;text-align:left;font-weight:590;letter-spacing:0;overflow:hidden;padding:1.55cqw;box-shadow:0 1.25cqw 1.8cqw #14224946;animation:entrance .58s cubic-bezier(.24,.91,.22,1.22) both}
        .c0{padding:.5cqw}
        .c0 img{display:block;width:100%;height:82%;object-fit:cover;border-radius:1.7cqw}
        strong{display:block;font-size:1.87cqw;padding:.65cqw}
        b,em{float:right}
        b{color:#ff3463}
        header{background:#ffd438;font-size:2.13cqw;letter-spacing:0;padding:1.4cqw;margin:-1.55cqw -1.55cqw 1.2cqw}
        small{display:block;font-size:1.35cqw;line-height:4.15cqw}
        small:before{content:'✓';display:inline-grid;place-items:center;width:2.1cqw;height:2.1cqw;line-height:1;margin-right:.6cqw;border-radius:.5cqw;background:#2e48ff;color:#fff}
        .c2{color:white;background:#252423;font-size:1.45cqw}
        .c2 img{width:5.4cqw;height:5.4cqw;object-fit:cover;border-radius:1cqw}
        .c2 i{float:right;color:#87bcff;line-height:5.4cqw}
        .c2 strong{padding:.9cqw 0 .3cqw;font-size:1.95cqw}
        .c2 div{color:#c4c7d5;font-weight:430}
        footer{text-align:center;font-size:1.6cqw;margin-top:1.55cqw;word-spacing:1.7cqw}
        .c3{display:grid;place-items:center}
        u{padding:1cqw 1.25cqw;border-radius:1cqw;background:#ffefd1;color:#cc8500;text-decoration:none;font-size:1.58cqw}
        u+u{background:#e2efff;color:#046af4}
        u:last-child{background:#d5f8e6;color:#159256}
        .reveal{position:absolute;inset:0;display:grid;place-items:center;background:#f7f7f5;clip-path:circle(0% at 50% 50%);transition:clip-path .57s cubic-bezier(.52,.01,.24,1);pointer-events:none}
        .reveal:before{content:'';position:absolute;inset:12% auto;height:76%;aspect-ratio:1;border-radius:50%;background:repeating-conic-gradient(#bbc7e2 0 .65deg,transparent .65deg 6deg);mask:radial-gradient(transparent 66%,black 66.5%)}
        .reveal img{width:48%;transform:translateY(-4%) scale(.12) rotate(90deg);transition:transform .61s cubic-bezier(.18,.89,.28,1.25);filter:drop-shadow(0 2cqw 1.3cqw #446ade27)}
        [aria-pressed=true] .orbit{transform:rotate(-26deg) scale(1.85)}
        [aria-pressed=true] .reveal{clip-path:circle(80% at 50% 50%)}
        [aria-pressed=true] .reveal img{transform:translateY(-4%)}
        [aria-pressed=true] h2{transform:scale(.75)}
        [aria-pressed=true]{cursor:pointer}
        @keyframes entrance{from{opacity:0;transform:scale(.4) translateY(-44%) rotate(19deg)}}
        @media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}

        :host{font-family:"Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;font-optical-sizing:auto;font-kerning:normal;font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent;text-rendering:optimizeLegibility}
        :where(button,input,select,textarea){font-family:inherit;font-variant-numeric:inherit}
        :where(button,[role=button],input):focus-visible{outline:2px solid #3869b8;outline-offset:3px}
        .planet{cursor:grab}.planet:active{cursor:grabbing}
        @media(hover:hover) and (prefers-reduced-motion:no-preference){
          button:not(:disabled):hover{filter:brightness(1.045)}
          button:not(:disabled):active{filter:brightness(.94)}
        }
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition-duration:0s!important;animation-duration:.001ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}
      </style>
      <button type="button" aria-label="切换星形插画，可拖动或用左右键旋转卡片" aria-pressed="false">
        <div aria-hidden="true" class="orbit"></div>
        <h2>UI in<span></span></h2>
        <div class="reveal"><img alt=""></div>
      </button>`;
      this.button = root.querySelector('button');
      root.querySelector('.reveal img').src = star;
      this.reduced = matchMedia('(prefers-reduced-motion:reduce)');
      this.planets = Array.from({length:14},(_,i)=>{
        const p = document.createElement('div');
        p.className='planet';
        const k=i%4;
        p.innerHTML=`<article class="c${k}" style="animation-delay:${i*24}ms">${template[k]}</article>`;
        if (p.querySelector('img')) p.querySelector('img').src = photos[i%3];
        root.querySelector('.orbit').append(p);
        return p;
      });
      this.angle=0;
      this.speed=0;
      this.inertia=0;
      this.visible=true;
      this.observer=new IntersectionObserver(entries=>{
        this.visible=entries[0].isIntersecting;
        this.start();
      });
      const theta=e=>{
        const rect=this.button.getBoundingClientRect();
        return Math.atan2((e.clientY-rect.top)/rect.height-.5,(e.clientX-rect.left)/rect.width-.5);
      };
      this.button.onpointerdown=e=>{
        if (!e.isPrimary || e.button!==0) return;
        this.moved=false;
        if (this.revealed) return;
        this.drag={id:e.pointerId,t:e.timeStamp,x:e.clientX,y:e.clientY,angle:theta(e)};
        this.inertia=0;
        this.button.setPointerCapture(e.pointerId);
      };
      this.button.onpointermove=e=>{
        const drag=this.drag;
        if (!drag || e.pointerId!==drag.id) return;
        if (!this.moved && Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<4) return;
        this.moved=true;
        const a=theta(e), delta=a-drag.angle;
        const difference=Math.atan2(Math.sin(delta),Math.cos(delta));
        this.angle+=difference;
        this.inertia=Math.min(5,Math.max(-5,difference*1000/Math.max(7,e.timeStamp-drag.t)));
        drag.angle=a;
        drag.t=e.timeStamp;
        this.draw();
      };
      this.button.onlostpointercapture=e=>{
        if (this.drag?.id!==e.pointerId) return;
        if (e.timeStamp-this.drag.t>115 || this.reduced.matches) this.inertia=0;
        this.drag=null;
        if (this.moved) this.report();
        this.start();
      };
      this.button.onkeydown=e=>{
        if (!['ArrowLeft','ArrowRight'].includes(e.key) || this.revealed) return;
        e.preventDefault();
        this.angle+=(e.key==='ArrowRight'?1:-1)*tau/14;
        this.draw();
        this.report();
      };
      this.button.onclick=e=>{
        if (this.moved && e.detail) return;
        this.revealed=!this.revealed;
        this.button.setAttribute('aria-pressed',this.revealed);
        this.start();
        this.emit('reveal-change',{revealed:this.revealed});
      };
    }
    connectedCallback(){
      this.attributeChangedCallback();
      this.observer.observe(this);
      this.reduced.onchange=()=>this.start();
    }
    disconnectedCallback(){
      cancelAnimationFrame(this.frame);
      this.observer.disconnect();
      this.reduced.onchange=null;
      this.drag=null;
    }
    attributeChangedCallback(){
      const title=this.shadowRoot.querySelector('h2');
      title.firstChild.nodeValue=this.getAttribute('heading')||'UI in';
      title.lastChild.textContent=this.getAttribute('accent')||'motion.';
      const speed=Number(this.getAttribute('speed')??-12);
      this.speed=Math.max(-60,Math.min(60,speed||0))*tau/360;
      this.start();
    }
    emit(name,detail){this.dispatchEvent(new CustomEvent(name,{detail,bubbles:true,composed:true}));}
    report(){this.emit('orbit-turn',{angle:(this.angle*360/tau%360+360)%360});}
    draw(){
      this.planets.forEach((p,i)=>{
        const a=this.angle+tau*i/14+.04;
        const x=(47+1.2*Math.sin(i*4))*Math.cos(a);
        const y=(34.6+1.4*Math.cos(i*2))*Math.sin(a);
        const r=a+Math.PI/2+(i>0 && i<8?Math.PI:0)+Math.sin(i*4)*.08;
        p.style.transform=`translate(-50%,-50%) translate(${x}cqw,${y}cqw) rotate(${r}rad) scale(${.92+.08*Math.cos(i*6.92)})`;
      });
    }
    start(){
      cancelAnimationFrame(this.frame);
      this.draw();
      if (!this.isConnected||this.revealed||this.reduced.matches||!this.visible) return;
      let last=performance.now();
      const tick=t=>{
        const dt=Math.min(.06,(t-last)/1000);
        last=t;
        if(this.drag) return;
        this.angle=(this.angle+(this.speed+this.inertia)*dt)%tau;
        this.inertia*=Math.exp(-3*dt);
        this.draw();
        if (this.speed || Math.abs(this.inertia)>.01) this.frame=requestAnimationFrame(tick);
      };
      this.frame=requestAnimationFrame(tick);
    }
  }
  customElements.define(tag,OrbitCards);
})();

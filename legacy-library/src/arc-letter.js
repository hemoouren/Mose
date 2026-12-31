(() => {
  const tag = 'motion-arc-letter';
  if (customElements.get(tag)) return;
  const { sin, PI, floor, max, min, hypot } = Math;
  const TAU = 2 * PI, clamp = n => max(0,min(1,n));

  class ArcLetter extends HTMLElement {
    static observedAttributes = ['playing','speed','label'];
    constructor() {
      super();
      const tree = this.attachShadow({mode:'open'});
      // Focus stays on the control during drag. Only keyboard navigation needs a ring.
      const keyboard = () => this.removeAttribute('data-mk-pointer');
      this.addEventListener('pointerdown', () => {
        this.setAttribute('data-mk-pointer', '');
      }, true);
      this.addEventListener('keydown', event => {
        if (/^(Tab|Arrow|Home|End|Page)/.test(event.key)) keyboard();
      }, true);
      this.addEventListener('blur', keyboard);
      tree.innerHTML = `
        <style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
          :host{display:block;width:var(--motion-width,min(620px,100%));max-width:100%}
          :host([hidden]){display:none}
          .surface{
            box-sizing:border-box;display:block;position:relative;overflow:hidden;isolation:isolate;cursor:crosshair;
            touch-action:none;user-select:none;background:transparent;color:inherit;border:0;padding:0;
            border-radius:var(--motion-radius,22px);margin:0;width:100%;aspect-ratio:8/5;
            outline-offset:4px;-webkit-tap-highlight-color:transparent
          }
          canvas{display:block;width:100%;height:100%}
          .surface:focus-visible{outline:2px solid #3869b8}
          .surface:active{cursor:grabbing}
        </style>
        <div class="surface" tabindex="0" role="group" aria-label="Arc Letter，移动指针调整文字弯曲幅度和倾斜">
          <canvas aria-hidden="true"></canvas>
        </div>
      `;
      const btn = this.btn = tree.querySelector('.surface');
      this.canvas = tree.querySelector('canvas');
      this.g = this.canvas.getContext('2d',{alpha:false});
      this.memo = {};
      document.fonts?.load('700 24px "Inter Tight"').then(()=>{
        if(this.isConnected){this.memo={};this.request()}
      }).catch(()=>{});
      this.x = this.tx = 0.46;
      this.y = this.ty = 0.28;
      this.time = 0;
      this.motion = matchMedia('(prefers-reduced-motion: reduce)');
      this.frame = now => this.update(now);
      this.visibility = () => this.request();
      this.access = () => {
        this.playing = !this.motion.matches && this.getAttribute('playing')!=='false';
        this.request();
      };
      const point = e => {
        const r = btn.getBoundingClientRect();
        this.aim((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height);
      };
      btn.onpointerdown = e => {
        if (!e.isPrimary || e.button !== 0) return;
        this.drag = {x:e.clientX,y:e.clientY};
        this.moved = false;
        btn.setPointerCapture(e.pointerId);
        point(e);
      };
      btn.onpointermove = e => {
        if (!e.isPrimary || (!this.drag && e.pointerType!=='mouse')) return;
        if (this.drag && hypot(this.drag.x-e.clientX,this.drag.y-e.clientY)>5) this.moved=true;
        point(e);
      };
      btn.onlostpointercapture = () => {this.drag=null};
      btn.onkeydown = e => {
        const direction = {ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
        if (!direction) return;
        e.preventDefault();
        this.aim(this.tx+.055*direction[0],this.ty+.055*direction[1]);
      };
    }
    connectedCallback() {
      this.observer = new IntersectionObserver(entries=>{
        this.visible = entries[entries.length-1].isIntersecting;
        this.request();
      });
      this.observer.observe(this);
      this.resize = new ResizeObserver(()=>this.request());
      this.resize.observe(this);
      this.motion.addEventListener('change',this.access);
      document.addEventListener('visibilitychange',this.visibility);
      this.visible = true;
      this.access();
    }
    disconnectedCallback() {
      this.observer?.disconnect();
      this.resize?.disconnect();
      this.motion.removeEventListener('change',this.access);
      document.removeEventListener('visibilitychange',this.visibility);
      cancelAnimationFrame(this.raf);
      this.raf = this.last = 0;
      this.drag = null;
    }
    attributeChangedCallback(name) {
      if (name==='playing') {this.access();if(this.isConnected)this.emit('play-change',{playing:this.playing})}
      else this.request();
    }
    emit(type,detail) {this.dispatchEvent(new CustomEvent(type,{detail,bubbles:true,composed:true}))}
    aim(x,y) {
      this.tx = clamp(x); this.ty = clamp(y);
      this.request();
      this.emit('focus-change',{x:this.tx,y:this.ty});
    }
    request() {
      if (!this.isConnected || !this.visible || document.hidden) {
        cancelAnimationFrame(this.raf);
        this.last=this.raf=0;
        return;
      }
      if (!this.raf) this.raf=requestAnimationFrame(this.frame);
    }
    // The only active clock. Static scenes request a frame only when the input changes.
    update(now) {
      this.raf = 0;
      const delta = min(.09,max(0,(now-this.last)*.001));
      if (this.last && delta < .022) {
        this.raf=requestAnimationFrame(this.frame);
        return;
      }
      const speed = min(3,max(.1,Number(this.getAttribute('speed'))||1));
      if(this.playing && this.last) this.time += speed*delta;
      const follow = this.motion.matches ? 1 : clamp(delta*12 + .12);
      this.x += follow*(this.tx-this.x);
      this.y += follow*(this.ty-this.y);
      const canvas=this.canvas;
      const width = max(200,min(2240,Math.round(canvas.clientWidth*(window.devicePixelRatio||1))));
      if (canvas.width!==width) {
        canvas.width=width;
        canvas.height=Math.round(width*5/8);
      }
      this.g.save();
      this.g.setTransform(canvas.width/720,0,0,canvas.height/450,0,0);
      this.paint(this.g,this.time,this.x,this.y,this.memo);
      this.g.restore();
      this.last = now;
      if (this.playing || hypot(this.x-this.tx,this.y-this.ty)>.001) this.raf=requestAnimationFrame(this.frame);
      else this.last = 0;
    }
    // Design space is 720 × 450. Time is in seconds, pointer coordinates range from 0 to 1.
    paint(g,t,x,y,memo) {
      const label = Array.from(this.getAttribute('label')||"AURORA").slice(0,24).join('');
      if (memo.word!==label) {memo.word=label;memo.start=t}
      const rise=(index,total)=>{
        if(!this.playing||this.motion.matches)return 0;
        const delay=.16*index/Math.max(1,total-1);
        return (1-clamp((t-memo.start-delay)/.27))**3;
      };
      const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
      const bg=c=>rect(0,0,720,450,c);
      const stroke=(c,w=1)=>{g.lineWidth=w;g.strokeStyle=c;g.stroke()};
      const fill=c=>{g.fillStyle=c;g.fill()};
      const group=(x,y,r,f)=>{g.save();g.translate(x,y);g.rotate(r);f();g.restore()};
      const text=(s,x,y,px,c,align="center",face="700",family="Inter Tight, Arial, sans-serif",max=718)=>{g.font=face+" "+px+"px "+family;g.fillStyle=c;g.textAlign=align;g.textBaseline="middle";g.fillText(s,x,y,max)};
      const path=(d,c,w=0)=>{const p=new Path2D(d);if(w){g.strokeStyle=c;g.lineWidth=w;g.stroke(p)}else{g.fillStyle=c;g.fill(p)}};
      const buffer=(w,h)=>{const el=document.createElement("canvas");el.width=w;el.height=h;return el.getContext("2d")};
      const hash=k=>{const f=sin(k*171.391+12.8)*43876.348;return f-Math.floor(f)};
      // Cache film grain so the texture stays stable as the scene moves.
      const noise = alpha => {
        if (!memo.noise) {
          const q = buffer(480,300);
          const pixels = q.createImageData(480,300);
          const d = pixels.data;
          for (let i=0; i<d.length; i+=4) {
            d[i] = d[i+1] = d[i+2] = hash(i)*255;
            d[i+3] = 255;
          }
          q.putImageData(pixels,0,0);
          memo.noise = q.canvas;
        }
        g.save();
        g.imageSmoothingEnabled = false;
        g.globalAlpha = alpha;
        g.drawImage(memo.noise,0,0,720,450);
        g.restore();
      };
      const sea='#0d40d1',milk='#fff6dd'
      bg(sea)
      const h=36+156*(.5-y)+9*sin(t*.93),slope=(x-.5)*.36
      const baseline=u=>209+h*((u-360)**2/39200-1)+(u-360)*slope
      for(let i=0;i<5;i++){
        g.beginPath()
        for(let u=-10;u<=730;u+=4)g.lineTo(u,baseline(u)+66+i*20)
        stroke(['#ff5430','#ff9a48','#ffcf66','#ffcdea','#ba95fa'][i],20.6)
      }
      const chars=Array.from(label),w=526/chars.length
      for(let i=0;i<chars.length;i++){
        const u=97+w*(i+.5),a=Math.atan((u-360)*h/19600+slope)
        group(u,baseline(u)+18*rise(i,chars.length),a,()=>text(chars[i],0,3,min(w*1.38,123),milk,'center','900','Inter Tight, Arial, sans-serif',w*1.15))
      }
      for(const u of [66,654])group(u,64,.3*sin(t),()=>{
        path('M0 -28 Q3 -3 27 0 Q3 3 0 28 Q-3 3 -27 0 Q-3 -3 0 -28',milk)
      })
      noise(.01)
    }
  }
  customElements.define(tag,ArcLetter);
})();

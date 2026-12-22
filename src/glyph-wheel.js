(() => {
  const tag = 'motion-glyph-wheel';
  if (customElements.get(tag)) return;
  const { sin, PI, floor, max, min, hypot } = Math;
  const TAU = 2 * PI, clamp = n => max(0,min(1,n));

  class GlyphWheel extends HTMLElement {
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
        <div class="surface" tabindex="0" role="group" aria-label="Glyph Wheel，左右移动选择字形，上下移动调整字盘直径">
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
      this.x = this.tx = 0.21;
      this.y = this.ty = 0.47;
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
      const label = Array.from(this.getAttribute('label')||"ABCDEFGHIJKLMNOPQRSTUVWX").slice(0,24).join('');
      const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
      const bg=c=>rect(0,0,720,450,c);
      const stroke=(c,w=1)=>{g.lineWidth=w;g.strokeStyle=c;g.stroke()};
      const line=(x1,y1,x2,y2,c,w=1)=>{g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);stroke(c,w)};
      const fill=c=>{g.fillStyle=c;g.fill()};
      const circle=(x,y,r,c,w=0)=>{g.beginPath();g.arc(x,y,Math.max(0,r),0,TAU);w?stroke(c,w):fill(c)};
      const group=(x,y,r,f)=>{g.save();g.translate(x,y);g.rotate(r);f();g.restore()};
      const text=(s,x,y,px,c,align="center",face="700",family="Inter Tight, Arial, sans-serif",max=718)=>{g.font=face+" "+px+"px "+family;g.fillStyle=c;g.textAlign=align;g.textBaseline="middle";g.fillText(s,x,y,max)};
      const micro=(s,x,y,c,align="left")=>text(s,x,y,14,c,align,"600","monospace");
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
      const chars=Array.from(label),n=chars.length,pink='#5dffe1',lime='#ffffff'
      bg('#0d0c1e')
      const a=x*TAU+t*.25,r=148+y*31
      const selected=(n-Math.round(a*n/TAU)%n)%n
      group(360,225,0,()=>{
        circle(0,0,r-29,'#5dffe17a',1)
        circle(0,0,r+23,'#5dffe17a',1)
        for(let i=0;i<n;i++){
          const turn=a+i*TAU/n
          group(0,0,turn,()=>{
            const on=i===selected
            if(on)circle(0,-r,18,lime)
            text(chars[i],0,-r+1,22,on?'#381331':pink,'center','500','Georgia')
            for(let j=0;j<4;j++)group(0,0,TAU*j/(4*n),()=>line(0,-r-25,0,-r-30-(j?0:7),pink,1))
          })
        }
        // Transfer the dial's direction to the central type, without queuing transitions.
        if (selected!==memo.index) {
          const step=(selected-memo.index+n)%n;
          memo.direction=step>n/2?-1:1;
          memo.switched=t;
          memo.index=selected;
        }
        const settle=this.motion.matches||!this.playing?0:(1-clamp((t-memo.switched)/.17))**3;
        group(0,10+memo.direction*settle*12,0,()=>{
          g.globalAlpha=1-.27*settle;
          text(chars[selected],0,0,216,pink,'center','400','Georgia',221);
        })
        group(0,-r-42,0,()=>path('M-9 -4 H9 L0 9 Z',lime))
      })
      noise(.007)
    }
  }
  customElements.define(tag,GlyphWheel);
})();

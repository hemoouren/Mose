(() => {
  const tag = 'motion-prism-curtain';
  if (customElements.get(tag)) return;
  const { sin, cos, PI, floor, max, min, hypot } = Math;
  const TAU = 2 * PI, clamp = n => max(0,min(1,n));

  class PrismCurtain extends HTMLElement {
    static observedAttributes = ['playing','speed'];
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
        <div class="surface" tabindex="0" role="group" aria-label="Prism Curtain，拖动光源改变棱镜折射方向">
          <canvas aria-hidden="true"></canvas>
        </div>
      `;
      const btn = this.btn = tree.querySelector('.surface');
      this.canvas = tree.querySelector('canvas');
      this.g = this.canvas.getContext('2d',{alpha:false});
      this.memo = {};
      this.x = this.tx = 0.31;
      this.y = this.ty = 0.66;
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

      const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
      const bg=c=>rect(0,0,720,450,c);
      const stroke=(c,w=1)=>{g.lineWidth=w;g.strokeStyle=c;g.stroke()};
      const line=(x1,y1,x2,y2,c,w=1)=>{g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);stroke(c,w)};
      const fill=c=>{g.fillStyle=c;g.fill()};
      const circle=(x,y,r,c,w=0)=>{g.beginPath();g.arc(x,y,Math.max(0,r),0,TAU);w?stroke(c,w):fill(c)};
      const group=(x,y,r,f)=>{g.save();g.translate(x,y);g.rotate(r);f();g.restore()};
      const ramp=(gradient,stops)=>{stops.forEach((c,k)=>gradient.addColorStop(k/(stops.length-1),c));return gradient};
      const linear=(x,y,u,v,...colors)=>ramp(g.createLinearGradient(x,y,u,v),colors);
      const glow=(x,y,r,...colors)=>ramp(g.createRadialGradient(x,y,0,x,y,r),colors);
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
      const cx=x*690+15,cy=20+y*410;
      bg(linear(0,0,240,450,'#55598d','#99c7ef','#b3ecff','#46aee5'));
      circle(690-cx,464-cy,354,glow(690-cx,464-cy,354,'#fffaff','#8ef9ffa6','#6153d700'));
      // Blur the light on its own half-resolution layer. The fluted ribs stay sharp.
      const lamp=memo.lamp||(memo.lamp=buffer(448,314));
      lamp.save();
      lamp.clearRect(0,0,448,314);
      lamp.translate(44+cx/2,44+cy/2);
      lamp.rotate(-.86+.34*cos(t*.56));
      lamp.scale(1,.28);
      const streak=lamp.createRadialGradient(0,0,0,0,0,182);
      ['#fff','#fffffffa','#fff2fbcd','#fffdfa60','#ffffff00'].forEach((color,i)=>streak.addColorStop(i/4,color));
      lamp.fillStyle=streak;
      lamp.fillRect(-182,-182,364,364);
      lamp.restore();
      const diffusion=memo.diffusion||(memo.diffusion=buffer(448,314));
      diffusion.clearRect(0,0,448,314);
      diffusion.filter='blur(13px)';
      diffusion.drawImage(lamp.canvas,0,0);
      circle(cx,cy,354,glow(cx,cy,354,'#fffaff','#f4edffdc','#ad8bf388','#cec8fe00'));
      g.drawImage(diffusion.canvas,-88,-88,896,628);
      const tmp=memo.base||(memo.base=buffer(720,450));
      tmp.drawImage(g.canvas,0,0,720,450);
      for(let i=0;i<30;i++){
        const u=i*24,shift=14*sin(i*.42+t*.7)+29*(x-.5);
        g.drawImage(tmp.canvas,min(709,max(0,u+8+shift)),0,11,450,u,0,24,450);
        rect(u,0,24,450,linear(u,0,u+24,0,'#34356554','#21129106','#ffffff19','#ffffff62','#64328a18'));
        line(u+1,0,u+1,450,'#3d055026');
      }
      g.globalAlpha=.4;
      g.drawImage(diffusion.canvas,-88,-88,896,628);
      g.globalAlpha=1;
      circle(cx,cy,164,glow(cx,cy,164,'#ffffffa0','#fffafa46','#ffffff00'));
      noise(.018);

    }
  }
  customElements.define(tag,PrismCurtain);
})();

(() => {
  const tag = 'motion-halo-vinyl';
  if (customElements.get(tag)) return;
  const { sin, cos, PI, floor, max, min, hypot } = Math;
  const TAU = 2 * PI, clamp = n => max(0,min(1,n));

  class HaloVinyl extends HTMLElement {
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
          :host{letter-spacing:0;display:block;width:var(--motion-width,min(620px,100%));max-width:100%}
          :host([hidden]){display:none}
          .surface{
            box-sizing:border-box;display:block;position:relative;overflow:hidden;isolation:isolate;cursor:crosshair;
            touch-action:none;user-select:none;background:transparent;color:inherit;border:0;padding:0;
            border-radius:var(--motion-radius,22px);margin:0;width:100%;aspect-ratio:8/5;
            outline-offset:4px;-webkit-tap-highlight-color:transparent
          }
          canvas{display:block;width:100%;height:100%}
          .surface:after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;box-shadow:inset 0 0 4px 6px #fefefec7}
          .surface:focus-visible{outline:2px solid #3869b8}
          .surface:active{cursor:grabbing}
        </style>
        <div class="surface" tabindex="0" role="group" aria-label="Halo Vinyl，滑动光源观察唱片刻纹">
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
      this.x = this.tx = 0.41;
      this.y = this.ty = 0.71;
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
      const label = Array.from(this.getAttribute('label')||"ORBIT").slice(0,24).join('');
      const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
      const bg=c=>rect(0,0,720,450,c);
      const stroke=(c,w=1)=>{g.lineWidth=w;g.strokeStyle=c;g.stroke()};
      const fill=c=>{g.fillStyle=c;g.fill()};
      const circle=(x,y,r,c,w=0)=>{g.beginPath();g.arc(x,y,Math.max(0,r),0,TAU);w?stroke(c,w):fill(c)};
      const group=(x,y,r,f)=>{g.save();g.translate(x,y);g.rotate(r);f();g.restore()};
      const ramp=(gradient,stops)=>{stops.forEach((c,k)=>gradient.addColorStop(k/(stops.length-1),c));return gradient};
      const linear=(x,y,u,v,...colors)=>ramp(g.createLinearGradient(x,y,u,v),colors);
      const glow=(x,y,r,...colors)=>ramp(g.createRadialGradient(x,y,0,x,y,r),colors);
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
      // Macro view of the pressed surface. Bake the tiny groove ridges at 2x.
      if(!memo.record){
        const q=buffer(1920,1920),pixels=q.createImageData(1920,1920);
        const data=pixels.data;
        let seed=41;
        for(let j=0,p=0;j<1920;j++)for(let i=0;i<1920;i++,p+=4){
          const a=(i-960)*.5,b=(j-960)*.5,r=Math.sqrt(a*a+b*b);
          if(r>480)continue;
          seed=(Math.imul(seed,1664525)+1013904223)>>>0;
          const grain=(seed/4294967296-.5);
          const gap=Math.abs(r-197)<3||Math.abs(r-282)<3||Math.abs(r-374)<3||Math.abs(r-436)<3||Math.abs(r-466)<3;
          const line=sin(r*4.23+sin(r*.135)*.46+grain*.42);
          const height=gap?7:19+6*sin(r*.42)+3*cos(r*.094)+9*line+8*grain;
          const value=r<183?11+grain*8:height;
          data[p]=value;data[p+1]=value+1;data[p+2]=value+4;data[p+3]=255;
        }
        q.putImageData(pixels,0,0);
        memo.record=q.canvas;
      }
      const cx=320+20*(x-.5),cy=238+14*(y-.5),turn=t*.36;
      bg('#101114');
      group(cx,cy,0,()=>{
        g.transform(1.036,-.13,.055,.908,0,0);
        g.drawImage(memo.record,-480,-480,960,960);
        const sweep=-1.07+(x-.5)*1.58+.025*cos(t*.94);
        const flash=g.createConicGradient(sweep,0,0);
        for(let i=0;i<2;i++)for(const [f,c] of [
          [0,'#a7baff00'],[.041,'#85acf217'],[.06,'#f4f4fa50'],[.066,'#c9ddff5d'],[.072,'#fff8f935'],[.081,'#ffefe312'],[.125,'#dfeaff00'],[.172,'#00000792'],[.236,'#03030533'],[.372,'#a9beeb1a'],[.393,'#e0eeff0e'],[.428,'#02030886'],[.49,'#00000000']
        ])flash.addColorStop(i*.5+f,c);
        const discLight=glow(0,0,452,'#000','#0000','#00000030','#3d516721');
        circle(0,0,480,discLight);
        circle(0,0,480,flash);
        for(const r of [166,170,181,197,282,374,436]){
          circle(0,0,r,'#ffffff30',.8);circle(0,0,r-1.4,'#0000009e',1.1);
        }
        group(0,0,turn,()=>{
          circle(0,0,159,'#08080a');
          circle(0,0,157,'#fb5430');
          circle(0,0,156,linear(-110,-135,125,145,'#ff784b','#fb5f2f','#f74423','#fa582b'));
          const ink='#261712';
          circle(0,0,145,ink,1);
          circle(0,0,53,'#90111638',1.6);
          circle(0,0,51,'#ffb39469',1.2);
          group(0,0,-.29,()=>{
            text(label.toUpperCase(),0,-80,52,ink,'center','760','Inter Tight, Arial, sans-serif',204);
            text('STEREO',-94,-5,12,ink,'center','600');
            text('33 ⅓ RPM',-94,10,9,ink,'center','600');
            text('A',96,-1,36,ink,'center','640');
            for(let i=0;i<9;i++)circle((i-4)*8,78,17,ink,1.7);
            text('MK–037   /   SIDE A',0,113,11,ink,'center','600');
          });
        });
        circle(0,0,157,linear(-140,-80,150,100,'#fff2','#efe2da06','#1f08041a'));
        circle(0,0,157,'#ffffff40',1.2);
        circle(0,0,15,glow(0,4,17,'#260d09','#120904ba','#3a130500'));
        circle(0,0,11,'#100903');
        circle(0,-2,9.8,linear(-10,0,10,0,'#19191b','#919096','#fafafa','#606165','#19191b'));
        circle(0,-6,9.8,glow(-4,-12,19,'#fff','#ededf1','#767984','#393b40'));
        circle(0,-6,9.4,'#fff9',.6);
      });
      noise(.031);
    }
  }
  customElements.define(tag,HaloVinyl);
})();

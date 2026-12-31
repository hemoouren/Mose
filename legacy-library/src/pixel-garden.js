(() => {
  const tag = 'motion-pixel-garden';
  if (customElements.get(tag)) return;
  const { sin, cos, PI, sqrt, abs, floor, max, min, hypot, exp } = Math;
  const TAU = 2 * PI, clamp = n => max(0,min(1,n));

  class PixelGarden extends HTMLElement {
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
        <div class="surface" tabindex="0" role="group" aria-label="Pixel Garden，拖动太阳吸引花朵生长">
          <canvas aria-hidden="true"></canvas>
        </div>
      `;
      const btn = this.btn = tree.querySelector('.surface');
      this.canvas = tree.querySelector('canvas');
      this.g = this.canvas.getContext('2d',{alpha:false});
      this.memo = {};
      this.x = this.tx = .73;
      this.y = this.ty = .24;
      this.time = this.last = 0;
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
        if ( (!this.drag && e.pointerType!=='mouse')) return;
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
      if (this.last && delta < .013) {
        this.raf=requestAnimationFrame(this.frame);
        return;
      }
      const speed = min(3,max(.1,Number(this.getAttribute('speed'))||1));
      if(this.playing && this.last) this.time += speed*delta;
      const follow = this.motion.matches ? 1 : clamp(1-exp(-delta*19));
      this.x += follow*(this.tx-this.x);
      this.y += follow*(this.ty-this.y);
      const canvas=this.canvas;
      const width = max(200,min(1080,Math.round(canvas.clientWidth*(window.devicePixelRatio||1))));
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

      // Two curved layers of petal surfaces, sampled once into a small point cloud.
      const width=720,height=450;
      const sunX=40+640*x,sunY=34+368*y;
      if(!memo.flowers){
        let seed=2141;
        const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
        const make=(px,py,size,phase,lean,palette)=>{
          const points=[];
          const add=(a,b,c,color,n)=>{
            const d=clamp(n),f=d*2,k=min(1,floor(f)),s=f-k;
            for(let j=0;j<2;j++){
              const scatter=rand()>.935?size*rand()*.23:2;
              const tint=rand()*.12-.065;
              const col=color[k].map((z,i)=>max(0,min(255,z*(1-s)+color[k+1][i]*s+255*tint)));
              points.push(a+(rand()-.5)*scatter,b+(rand()-.5)*scatter,c, ...col);
            }
          };
          for(let petal=0;petal<14;petal++){
            const row=petal<7?0:1;
            const angle=phase+petal*TAU/7+row*.44+rand()*.19;
            const ca=cos(angle),sa=sin(angle);
            const length=size*(.86+rand()*.19-row*.22);
            const curl=rand()*.32;
            for(let j=0;j<length*length*.125;j++){
              const u=sqrt(rand()),v=rand()*2-1;
              const fold=.041*cos(v*8+phase)+.029*sin(v*16+petal)+.015*sin(v*34);
              const rad=length*(.11+u*(.93-.28*v*v+fold));
              const side=length*(.48+.13*row)*v*sin(u*2.1);
              const z=length*(.047*row+(.48+row*.34)*sin(u*1.46)-curl*u*u*u+.22*v*v*u+fold*.87);
              const light=.19+.66*u+.12*ca-.094*sa+fold*2.35+.07*v*v-.12*row;
              add(rad*ca-side*sa,rad*sa+side*ca,z,palette,light);
            }
          }
          for(let i=0;i<1400;i++){
            const u=rand()*TAU,r=sqrt(rand()),q=size*r*.24;
            const z=size*(.36+.08*rand()-.11*r*r);
            add(q*cos(u),q*sin(u),z,[[39,32,18],[104,55,19],[255,189,46]],r>.73?rand()*.6+.37:rand()*.34);
          }
          return {px,py,size,phase,lean,points:new Float32Array(points)};
        };
        memo.flowers=[
          make(124,266,77,2.7,-.73,[[154,52,45],[249,138,76],[255,231,187]]),
          make(560,299,96,1.3,.66,[[163,24,54],[242,98,131],[255,203,211]]),
          make(329,190,123,4.9,-.24,[[112,14,33],[242,63,37],[255,176,124]])
        ];
        const surface=document.createElement('canvas');
        surface.width=width;surface.height=height;
        memo.context=surface.getContext('2d');
        memo.pixels=memo.context.createImageData(width,height);
        memo.depth=new Float32Array(width*height);
      }
      const bg=g.createLinearGradient(0,0,720,450);
      bg.addColorStop(0,'#dce5dc');bg.addColorStop(.55,'#f4f2e8');bg.addColorStop(1,'#e4eadb');
      g.fillStyle=bg;g.fillRect(0,0,720,450);
      const wash=g.createRadialGradient(sunX,sunY,8,sunX,sunY,246);
      wash.addColorStop(0,'#fff9cc');wash.addColorStop(1,'#fffce500');
      g.fillStyle=wash;g.fillRect(0,0,720,450);
      // The light attracts the flowers. Distance controls curvature and tilt independently.
      const pixels=memo.pixels.data,depth=memo.depth;
      pixels.fill(0);depth.fill(-1000);
      for(const flower of memo.flowers){
        const {px,py,phase,size,lean,points}=flower;
        const near=exp(-hypot(px-sunX,py-sunY)/205);
        const wind=sin(t*1.31+phase);
        const cx=px+(x-.5)*58+wind*7,cy=py+(y-.5)*29-18*near+3*cos(phase+t);
        const yaw=lean+(x-.5)*.91+.08*wind,pitch=-.29+(y-.5)*.87+.055*cos(t*.93);
        const ry=sin(yaw),uy=cos(yaw),rx=sin(pitch),ux=cos(pitch);
        const Z=near*.22+1;
        const base=px-lean*66;
        for(let step=-3;step<=3;step++){
          g.lineWidth=1.28;
          g.strokeStyle=['#415120','#627538','#829442','#929d54','#bcc263','#abb769','#7a8737','#74843d','#526933'][step+4];
          g.beginPath();g.moveTo(base+step,460);
          g.bezierCurveTo(base+step+lean*35,cy+127,cx-lean*58+step,cy+103,cx+step,cy);g.stroke();
        }
        for(let j=0;j<points.length;j+=6){
          const a=points[j],b=points[j+1],c=points[j+2];
          const v=b*ux+c*rx,h=c*ux-b*rx,u=a*uy+h*ry;
          const d=h*uy-a*ry,scale=Z*(1+d/1140);
          const ix=floor(cx+u*scale),iy=floor(cy+v*scale);
          if(ix<0||ix>=width-1||iy<0||iy>=height-1)continue;
          const gain=1+.065*((x-.5)*u+(y-.5)*v)/size+.065*near+.001*d;
          const baseIndex=ix+width*iy;
          for(let k=0;k<4;k++){
            const p=baseIndex+(k&1)+(k>>1)*width;
            if(depth[p]>d)continue;
            depth[p]=d;
            const i=p*4;
            pixels[i]=points[j+3]*gain;pixels[i+1]=points[j+4]*gain;
            pixels[i+2]=points[j+5]*gain;pixels[i+3]=246;
          }
        }
      }
      memo.context.putImageData(memo.pixels,0,0);
      // A translucent underprint fills gaps between the brightest pixels.
      g.imageSmoothingEnabled=true;
      g.globalAlpha=.79;
      g.drawImage(memo.context.canvas,-1.2,-1.3,722.4,452.6);
      g.globalAlpha=1;
      g.imageSmoothingEnabled=false;
      g.drawImage(memo.context.canvas,0,0);
      for(let i=0;i<48;i++){
        const u=((i*267+t*(7+i%19))%760)-20;
        const v=(sin(i*27)*216+205)+sin(i+t*.69)*19;
        g.fillStyle=i%3?'#ffffffa8':'#ea95415c';
        g.fillRect(u,v,1+i%3,1+i%3);
      }
      const halo=g.createRadialGradient(sunX,sunY,2,sunX,sunY,34);
      halo.addColorStop(0,'#fffdee');halo.addColorStop(.38,'#ffdeb2');halo.addColorStop(1,'#fca94500');
      g.fillStyle=halo;g.beginPath();g.arc(sunX,sunY,34,0,TAU);g.fill();
      g.strokeStyle='#fff';g.lineWidth=1;g.beginPath();g.arc(sunX,sunY,17,0,TAU);g.stroke();
    }
  }
  customElements.define(tag,PixelGarden);
})();

(() => {
  const tag = 'motion-print-folio';
  if (customElements.get(tag)) return;
  const { sin, cos, PI, sqrt, max, min, hypot } = Math;
  const TAU = 2 * PI, clamp = n => max(0,min(1,n));

  // A small orthographic renderer. One reused depth buffer handles overlaps as
  // the head turns. Only the portion of the page occupied by the plant is drawn.
  function createRenderer(scale) {
    const layer = document.createElement('canvas');
    const w = layer.width = Math.round(352 * scale);
    const h = layer.height = Math.round(432 * scale);
    const ctx = layer.getContext('2d');
    const image = ctx.createImageData(w, h), pixels = image.data;
    const depth = new Float32Array(w * h);
    const mesh = new Float32Array(40 * 40 * 6);
    const originX = 364, originY = 10;

    function triangle(a,b,c) {
      const ax=mesh[a], ay=mesh[a+1], az=mesh[a+2];
      const bx=mesh[b], by=mesh[b+1], cx=mesh[c], cy=mesh[c+1];
      const det=(bx-ax)*(cy-ay)-(cx-ax)*(by-ay);
      if(Math.abs(det)<1e-5) return;
      const x0=max(0,Math.ceil(min(ax,bx,cx))), x1=min(w-1,Math.floor(max(ax,bx,cx)));
      const y0=max(0,Math.ceil(min(ay,by,cy))), y1=min(h-1,Math.floor(max(ay,by,cy)));
      const ux=(cy-ay)/det, uy=(ax-cx)/det, vx=(ay-by)/det, vy=(bx-ax)/det;
      for (let y=y0; y<=y1; y++) {
        let u=(x0-ax)*ux+(y-ay)*uy, v=(x0-ax)*vx+(y-ay)*vy;
        for(let x=x0; x<=x1; x++,u+=ux,v+=vx) {
          if(u<-.0001 || v<-.0001 || u+v>1.0001) continue;
          const i=y*w+x, t=1-u-v, z=t*az+u*mesh[b+2]+v*mesh[c+2];
          if(depth[i]>=z) continue;
          depth[i]=z;
          pixels[i*4]   = t*mesh[a+3]+u*mesh[b+3]+v*mesh[c+3];
          pixels[i*4+1] = t*mesh[a+4]+u*mesh[b+4]+v*mesh[c+4];
          pixels[i*4+2] = t*mesh[a+5]+u*mesh[b+5]+v*mesh[c+5];
          pixels[i*4+3] = 255;
        }
      }
    }

    // The cross section of each petal, leaf and stalk is a closed ring.
    // Finite differences give a normal for the warm key and cool rim lights.
    function surface(rows,cols,shape,material) {
      const stride=6*cols;
      for(let i=0;i<=rows;i++) {
        for(let j=0;j<cols;j++) {
          const p=i*stride+j*6;
          const [x,y,z,tint]=shape(i/rows,cos(j*TAU/cols),sin(j*TAU/cols));
          mesh[p]=(x-originX)*scale;
          mesh[p+1]=(y-originY)*scale;
          mesh[p+2]=z*scale;
          mesh[p+3]=tint;
        }
      }
      const [red,green,blue,gloss]=material;
      for(let i=0;i<=rows;i++) {
        for(let j=0;j<cols;j++) {
          const p=i*stride+j*6;
          const a=p+(i? -stride:0), b=p+(i<rows? stride:0);
          const c=p+(j? -6:stride-6), d=p+(j<cols-1?6:6-stride);
          const ux=mesh[b]-mesh[a], uy=mesh[b+1]-mesh[a+1], uz=mesh[b+2]-mesh[a+2];
          const vx=mesh[d]-mesh[c], vy=mesh[d+1]-mesh[c+1], vz=mesh[d+2]-mesh[c+2];
          let nx=uy*vz-uz*vy, ny=uz*vx-ux*vz, nz=ux*vy-uy*vx;
          const norm=(nz<0?-1:1)/max(.0001,sqrt(nx*nx+ny*ny+nz*nz));
          nx*=norm; ny*=norm; nz*=norm;
          const light=clamp(.28+(.62*nz-.49*nx-.61*ny)*.72);
          const spec=clamp(.9*nz-.27*nx-.34*ny);
          const rim=clamp(.8*nx-.46*ny+.23*nz);
          const lobe=spec**8;
          const shine=gloss*(.34*lobe+.66*lobe**4+.55*rim**4);
          const tint=mesh[p+3], strength=(.56+light*.57)*tint;
          mesh[p+3]=red*strength+shine;
          mesh[p+4]=green*strength*strength+shine;
          mesh[p+5]=blue*(.64+strength*.36)+shine*.91;
        }
      }
      for(let i=1;i<=rows;i++) {
        for(let j=0;j<cols;j++) {
          const p=i*stride+j*6, d=p+(j<cols-1?6:6-stride);
          triangle(p-stride,p,d);
          triangle(p-stride,d,d-stride);
        }
      }
    }

    const taps=Array.from({length:10},(_,i)=>{
      const angle=i*2.4, radius=scale*(1.35+i*1.16);
      return [Math.round(cos(angle)*radius)+w*Math.round(sin(angle)*radius),radius];
    });
    function finish(g) {
      // Contact shadows from nearby surfaces, keeping the edges translucent red.
      for(let i=0;i<depth.length;i++) {
        if(depth[i]<-500) continue;
        let shade=0;
        for(let j=0;j<taps.length;j++) {
          const z=depth[i+taps[j][0]]-depth[i];
          if(z>0) shade+=clamp(z/taps[j][1]-.35)*clamp(1-z/(scale*52));
        }
        const s=1-shade*.096;
        pixels[i*4]*=s;
        pixels[i*4+1]*=s*s;
        pixels[i*4+2]*=s;
      }
      ctx.putImageData(image,0,0);
      g.save();
      g.imageSmoothingQuality='high';
      g.drawImage(layer,originX,originY,w/scale,h/scale);
      g.restore();
    }
    return {scale,surface,finish,begin(){depth.fill(-1000);pixels.fill(0)}};
  }

  class PrintFolio extends HTMLElement {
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
        <div class="surface" tabindex="0" role="group" aria-label="Print Folio，移动指针改变花朵姿态和开合度">
          <canvas aria-hidden="true"></canvas>
        </div>
      `;
      const btn = this.btn = tree.querySelector('.surface');
      this.canvas = tree.querySelector('canvas');
      this.g = this.canvas.getContext('2d',{alpha:false});
      this.memo = {};
      this.x = this.tx = 0.7;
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
        this.drag = true;
        btn.setPointerCapture(e.pointerId);
        point(e);
      };
      btn.onpointermove = e => {
        if (!e.isPrimary || (!this.drag && e.pointerType!=='mouse')) return;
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
      this.memo = {};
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
      if (canvas.width!==width || canvas.height!==Math.round(width*5/8)) {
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
      const label = Array.from(this.getAttribute('label')||"Flora").slice(0,24).join('');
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
      g.fillStyle='#f8f9fb'
      g.fillRect(0,0,720,450)
      const scale = max(.85,min(1.75,Math.round(g.canvas.width/145)*.25));
      if(memo.renderer?.scale!==scale) memo.renderer=createRenderer(scale);
      const frame=memo.renderer, {surface}=frame;
      frame.begin();

      const dx=538+38*(x-.5)+4*sin(t*.74), dy=162+20*(y-.5);
      const sway=(dx-520)*.26;
      const stemDepth = u => -44 - 100*clamp(4*(u-.325));
      surface(36,16,(step,c,s)=>{
        const u=max(0,(step-.12)/.88);
        const cap=min(1,step/.12)*PI/2;
        const width=(6+u*1.5)*sin(cap);
        return [511+u*(dx-511)+15*sin(u*TAU)+width*c,
          404+5.5*cos(cap)+(dy-404)*u,stemDepth(u)+width*s,.96];
      },[76,123,58,52]);

      // Twisted leaf blades with a folded midrib and a gently tapered tip.
      for(const side of [-1,1]) {
        const left=side<0;
        const base=left ? .26 : .14;
        const start=511+base*(dx-511)+15*sin(base*TAU);
        const height=404+(dy-404)*base;
        surface(24,24,(u,c,s)=>{
          const f=.5-.49999*cos(PI*u);
          const weight=.001+sin(PI*u)**1.44, w=weight*(left?27:30);
          const arc=sin(f*PI);
          const twist=.34*side+.65*(f-.5)+.2*sin(t*.8+side)+.36*(y-.5);
          const ridge=Math.exp(-c*c*100);
          const wing=c*w, fold=w*(.21*s+.51*c*c+.09*ridge);
          const offset=wing*cos(twist)-fold*sin(twist);
          return [start+side*(f*(left?121:142)+arc*9+.53*offset)+f*sway,
            height-f*(left?78:73)-arc*(left?18:13)+.83*offset,
            -44+arc*16+fold*cos(twist)+wing*sin(twist),.84+.24*f+.068*ridge];
        },left?[73,132,54,54]:[99,154,48,55]);
      }

      // Rotate the flower as one object. The core projects forward of both
      // petal whorls, so tilting the head visibly moves it against the petals.
      const yaw=(x-.5)*1.15+.09*cos(t*.73), pitch=(.5-y)*.9+.1*sin(t*.52);
      const cy=cos(yaw), sy=sin(yaw), cp=cos(pitch), sp=sin(pitch);
      const pose=(u,v,w,tint)=>{
        const z=w*cp+v*sp;
        return [dx+u*cy+z*sy,dy+v*cp-w*sp,z*cy-u*sy,tint];
      };
      const spin=.48*x+.12*sin(t*.56);
      const bloom=.62*y+.19+.09*sin(t*1.3);
      for(let row=0;row<2;row++) {
        const count=row?9:12;
        for(let k=0;k<count;k++) {
          const a=TAU*k/count+spin+row*.245+.03*sin(k*34);
          const length=(row?89:113)+5*sin(k*4.94+row)+8*(bloom-.5);
          const lift=(row ? .51 : .24)-.56*bloom+.055*sin(3*k+t*.83);
          const turn=.26*sin(4*k+row)+.09*cos(t*1.5+k);
          const curve=6*sin(k*6.2+t*.85)+5*cos(k*3);
          surface(22,20,(u,c,s)=>{
            const f=.5-.49999*cos(u*PI);
            const weight=.001+sin(u*PI);
            const w=weight*(row?22:27)*(.44+1.03*f);
            const wing=w*c, twist=turn*f;
            const ridge=weight*(9*s+6.8*c*c+1.4*cos(c*PI*2)*s);
            const side=curve*f*f+wing*cos(twist)-ridge*sin(twist);
            const arc=11*sin(PI*f)+4*sin(PI*f*2);
            const height=arc+ridge*cos(twist)+wing*sin(twist);
            const r=length*f*cos(lift)-height*sin(lift)+8;
            const z=length*f*sin(lift)+height*cos(lift)+(row?2:-13);
            return pose(r*cos(a)-side*sin(a),r*sin(a)+side*cos(a),z,.72+.37*f+.024*cos(k*5));
          },row ? [246,91,35,78] : [247,64,24,76]);
        }
      }

      surface(24,32,(u,c,s)=>{
        const angle=.0001+(PI-.0002)*u;
        const r=36*sin(angle);
        return pose(r*c,r*s,24+24*cos(angle),.96);
      },[248,166,32,52]);

      // A golden-angle spiral places individual rounded florets on the dome.
      for(let i=0;i<96;i++) {
        const r=33*sqrt((i+.5)/96), a=spin+i*2.399963;
        const px=r*cos(a), py=r*sin(a), pz=24+24*sqrt(1-(r/36)**2);
        const radius=2.72+.31*sin(i*4);
        surface(5,8,(u,c,s)=>{
          const angle=.0001+(PI-.0002)*u;
          return pose(px+c*radius*sin(angle),py+s*radius*sin(angle),
            pz+radius*cos(angle),.97+.11*sin(i*3));
        },[247,202,49,46]);
      }
      frame.finish(g);
      noise(.018);
      g.fillStyle='#333'
      g.textAlign='center'
      g.font='400 156px Georgia, serif'
      const size=156*min(1,324/max(1,g.measureText(label).width))
      g.font='400 '+size+'px Georgia, serif'
      const {actualBoundingBoxAscent:top,actualBoundingBoxDescent:bottom}=g.measureText(label)
      g.fillText(label,202,225+(top-bottom)/2)
    }
  }
  customElements.define(tag,PrintFolio);
})();

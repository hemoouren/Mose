(() => {
  const tag='motion-scene-lens';
  if(customElements.get(tag))return;
  const template=document.createElement('template');
  template.innerHTML=`<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
    :host{display:block;width:var(--motion-width,min(100%,580px));max-width:100%;letter-spacing:0}
    button{position:relative;display:block;width:100%;aspect-ratio:8/5;overflow:hidden;isolation:isolate;background:#d5deea;border-radius:var(--motion-radius,20px);border:0;padding:0;cursor:grab;touch-action:none;-webkit-tap-highlight-color:transparent}
    button:active{cursor:grabbing}
    button:focus-visible{outline:2px solid #3869b8;outline-offset:4px}
    img{display:block;width:100%;height:100%;object-fit:cover;user-select:none;pointer-events:none}
    .lens{position:absolute;left:0;top:0;width:36%;aspect-ratio:1;pointer-events:none;will-change:transform}
    .glass{position:absolute;inset:0;border-radius:50%;box-shadow:0 8px 16px -6px #05232b5c,0 2px 4px #0010252e;overflow:hidden}
    canvas{width:100%;height:100%;display:block}
    .glass:after,.glass:before{content:"";position:absolute;inset:0;border-radius:inherit}
    .glass:before{background:radial-gradient(ellipse 60% 39% at 33% 9%,#ffffff5c,transparent 70%),radial-gradient(circle at 64% 86%,#fffbdb40,transparent 19%),radial-gradient(circle at 50% 50%,transparent 54%,#14261d13 62%,#071a3544 67%,#ffffff42 70%,#ffffff9e 72%);box-shadow:inset 0 1px 1px #ffffffe0,inset 0 -1px 1px #ffffff90}
    .glass:after{background:conic-gradient(from -65deg,transparent 0deg,white 18deg,#fff8 50deg,transparent 75deg,#fff1 140deg,#fffff4 182deg,transparent 213deg,#fffa 291deg,transparent 338deg);mask:radial-gradient(closest-side,transparent 93%,black 97%,transparent 100%)}
    @media(forced-colors:active){.glass{border:1px solid CanvasText}}
  </style><button type="button" aria-label="拖动玻璃球，或用方向键移动，回车居中">
    <img src="media/coast.webp" alt="" draggable="false"><div class="lens"><div class="glass"><canvas></canvas></div></div>
  </button>`;
  const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
  customElements.define(tag,class extends HTMLElement {
    static observedAttributes=['zoom'];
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
      root.append(template.content.cloneNode(true));
      const $=s=>root.querySelector(s),stage=$('button'),photo=$('img'),ball=$('.lens'),glass=$('canvas');
      const output=glass.getContext('2d'),source=document.createElement('canvas');
      const context=source.getContext('2d',{willReadFrequently:true});
      let x=.738,y=.55,tx=x,ty=y,frame=0,drag=null,scale=1,dx=0,dy=0;
      let w,h,r,pixels,buffer,offsets,zoom=2,span;
      const motion=matchMedia('(prefers-reduced-motion: reduce)');
      // Precompute the radial source coordinates and RGB offsets once per size.
      const prepare=()=>{
        if(!photo.naturalWidth||!stage.clientWidth)return;
        w=stage.clientWidth;h=stage.clientHeight;r=ball.offsetWidth/2;
        const pixelRatio=Math.min(2,window.devicePixelRatio||1,1440/w);
        source.width=Math.round(w*pixelRatio);source.height=Math.round(h*pixelRatio);
        const factor=Math.max(source.width/photo.naturalWidth,source.height/photo.naturalHeight);
        const pw=photo.naturalWidth*factor,ph=photo.naturalHeight*factor;
        context.drawImage(photo,(source.width-pw)/2,(source.height-ph)/2,pw,ph);
        pixels=context.getImageData(0,0,source.width,source.height).data;
        zoom=clamp(+this.getAttribute('zoom')||2,1.2,4);
        span=glass.width=glass.height=clamp(Math.round(r*2*pixelRatio),96,460);
        buffer=output.createImageData(span,span);
        offsets=new Float32Array(span*span*4);
        const radius=r*pixelRatio;
        for(let j=0,k=0;j<span;j++)for(let i=0;i<span;i++,k+=4){
          const u=2*(i+.5)/span-1,v=2*(j+.5)/span-1,a=u*u+v*v;
          if(a>1)continue;
          const bend=1/zoom+.22*a+.32*a**4-.52*a**14;
          const dispersion=radius*(.002+.025*a**5);
          offsets[k]=u*radius*bend;offsets[k+1]=v*radius*bend;
          offsets[k+2]=u*dispersion;offsets[k+3]=v*dispersion;
          buffer.data[k+3]=255;
        }
        draw();
      };
      const draw=()=>{
        if(!pixels)return;
        const left=x*w-r,top=y*h-r,sw=source.width,sh=source.height,cx=x*sw,cy=y*sh;
        ball.style.transform='translate3d('+left+'px,'+top+'px,0) scale('+scale+')';
        const result=buffer.data;
        for(let k=0;k<result.length;k+=4){
          if(!result[k+3])continue;
          const a=cx+offsets[k],b=cy+offsets[k+1];
          for(let c=0;c<3;c++){
            const px=clamp(a+(c-1)*offsets[k+2],0,sw-1.001),py=clamp(b+(c-1)*offsets[k+3],0,sh-1.001);
            const i=px|0,j=py|0,u=px-i,v=py-j,m=(j*sw+i)*4+c,n=m+sw*4;
            result[k+c]=(pixels[m]*(1-u)+pixels[m+4]*u)*(1-v)+(pixels[n]*(1-u)+pixels[n+4]*u)*v;
          }
        }
        output.putImageData(buffer,0,0);
      };
      const tick=()=>{
        frame=0;
        const target=drag&&!motion.matches?1.052:1;
        dx=(dx+(tx-x)*.22)*.64;dy=(dy+(ty-y)*.22)*.64;
        x+=dx;y+=dy;scale+=(target-scale)*.29;
        if(motion.matches||Math.abs(dx)+Math.abs(dy)+Math.abs(tx-x)+Math.abs(ty-y)+Math.abs(target-scale)<.0007){
          x=tx;y=ty;scale=target;dx=dy=0;
        }else frame=requestAnimationFrame(tick);
        draw();
      };
      const move=(a,b)=>{
        tx=clamp(a);ty=clamp(b);
        if(!frame)frame=requestAnimationFrame(tick);
        this.dispatchEvent(new CustomEvent('lens-change',{bubbles:true,composed:true,detail:{x:tx,y:ty,zoom}}));
      };
      const point=e=>{
        const rect=stage.getBoundingClientRect();
        return [(e.clientX-rect.left)/rect.width,(e.clientY-rect.top)/rect.height];
      };
      stage.onpointerdown=e=>{
        if(!e.isPrimary||e.button!==0)return;
        const [a,b]=point(e),inside=Math.hypot((a-x)*w,(b-y)*h)<=r;
        drag={id:e.pointerId,u:inside?a-x:0,v:inside?b-y:0};
        stage.setPointerCapture(e.pointerId);
        move(a-drag.u,b-drag.v);
      };
      stage.onpointermove=e=>{
        if(!e.isPrimary||(!drag&&e.pointerType!=='mouse'))return;
        const [a,b]=point(e);move(a-(drag?.u||0),b-(drag?.v||0));
      };
      stage.onlostpointercapture=stage.onpointercancel=stage.onpointerup=()=>{
        if(drag){drag=null;if(!frame)frame=requestAnimationFrame(tick)}
      };
      stage.onkeydown=e=>{
        const delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
        if(delta){e.preventDefault();move(tx+delta[0]*.04,ty+delta[1]*.04)}
      };
      stage.onclick=e=>{if(!e.detail)move(.5,.5)};
      photo.onload=()=>{if(this.isConnected)prepare()};
      const resize=new ResizeObserver(prepare);
      this.refresh=prepare;
      this.observe=()=>resize.observe(stage);
      this.release=()=>{resize.disconnect();cancelAnimationFrame(frame);frame=0;drag=null;pixels=null};
    }
    connectedCallback(){this.observe()}
    disconnectedCallback(){this.release()}
    attributeChangedCallback(){if(this.isConnected)this.refresh()}
  })
})();

(()=>{
const tag='motion-file-fan'
if(customElements.get(tag))return
customElements.define(tag,class extends HTMLElement {
 constructor(){
  super()
  const root=this.attachShadow({mode:'open'})
  root.innerHTML=`<style>
  :host{display:block;width:min(100%,324px);aspect-ratio:1}
  button{border:none;background:transparent;display:block;position:relative;width:100%;height:100%;cursor:grab;touch-action:pan-y;padding:0}
  button:active{cursor:grabbing}canvas{width:100%;height:100%;display:block;border-radius:50%;transition:transform .7s cubic-bezier(.15,1.5,.23,1)}
  button:active .shell,button:active canvas{transform:scale(.94,.91)}
  .shell{position:absolute;inset:0;border-radius:50%;pointer-events:none;box-shadow:inset 0 0 0 1px #72ab9b40,inset 2px 4px 5px #fff9,inset -3px -5px 6px #b5d7b344,inset 0 0 14px #70c9a548;
  background:radial-gradient(ellipse 18% 8% at 35% 9%,#ffffffe0,transparent),radial-gradient(ellipse 50% 30% at 24% 100%,#fafffdb3,transparent),radial-gradient(circle,transparent 62%,#fff2 66%,#f5fff28c 69%,#a1d13122 70%,#fff 71%)}
  @media(prefers-reduced-motion:reduce){canvas{transition:none}}
  </style><button type="button" aria-label="切换流体色彩"><canvas class="surface" width="400" height="400"></canvas><div class="shell"></div></button>`
  const c=root.querySelector('canvas'),ctx=c.getContext('2d')
  const layer=document.createElement('canvas')
  layer.width=layer.height=206
  const g=layer.getContext('2d'),image=g.createImageData(206,206),buf=image.data
  const palette=[[[2,188,130],[139,244,0],[255,201,0]],[[90,63,243],[46,209,252],[255,118,213]],[[246,69,32],[255,186,24],[243,74,141]]]
  let ptr=null,time=0,prev=0,visible=false,idx=0,flow=0
  const reduced=matchMedia('(prefers-reduced-motion:reduce)')
  const draw=now=>{
    if(!visible||!this.isConnected)return
    if(now-prev>=31||!prev||reduced.matches){
      const dt=Math.min(55,now-prev);prev=now
      time+=dt*.00058*(+this.getAttribute('speed')||1)
      flow+=((ptr?1:0)-flow)*.08
      const blobs=Array.from({length:10},(_,j)=>{
        const t=time*(.46+(j%4)*.23)+j*2.4
        const x=.56*Math.sin(t*1.16+j*7),y=.59*Math.cos(t*.92+j*.65)
        const r=.15+.115*Math.cos(t*.83+j)+.17*(j<3)
        return [x+(this.x||0)*flow*.24,y+(this.y||0)*flow*.24,.02+r*r,palette[idx][j%3]]
      })
      for(let p=0;p<206*206;p++){
        let u=(p%206-102.5)/102.5,v=((p/206|0)-102.5)/102.5,ds=u*u+v*v,k=p*4
        if(ds>=1){buf[k+3]=0;continue}
        let z=Math.sqrt(1-ds),x=u*(.94-.14*z+.13*Math.sin(z*8)),y=v*(.94-.14*z+.13*Math.sin(z*8))
        let sum=0,r=0,b=0,a=0,s=0,nx=0,ny=0
        for(let j=0;j<blobs.length;j++){
          const o=blobs[j],cx=o[0],cy=o[1],m=o[2],col=o[3]
          const dx=x-cx,dy=y-cy,l=m/(.011+dx*dx+dy*dy),w=l*l*l*l*l
          s+=w;sum+=l;r+=w*col[0];a+=w*col[1];b+=w*col[2]
          nx+=dx*w;ny+=dy*w
        }
        const light=Math.min(1,Math.max(0,(sum-1.14)*.74))
        const edge=Math.exp(-((sum-4.05)**2)*6)*.72,shine=Math.max(0,-(nx+ny)/s*1.9)
        const white=Math.min(1,(1-light)*.91+edge*shine+Math.pow(1-z,5)+.035*z*z+.12*Math.exp(-((z-.38)**2)*340))
        const m=(1-white)/s
        buf[k]=white*255+r*m;buf[k+1]=white*255+a*m;buf[k+2]=white*255+b*m;buf[k+3]=255
      }
      g.putImageData(image,0,0);ctx.clearRect(0,0,400,400);ctx.drawImage(layer,0,0,400,400)
    }
    if(!reduced.matches)this.frame=requestAnimationFrame(draw)
  }
  c.onpointermove=e=>{const r=c.getBoundingClientRect();ptr=true;this.x=(e.clientX-r.left)/r.width*2-1;this.y=(e.clientY-r.top)/r.height*2-1}
  c.onpointerleave=()=>ptr=false
  root.querySelector('button').onclick=()=>{idx=(idx+1)%3;time+=.27;this.dispatchEvent(new CustomEvent('palette-change',{detail:{index:idx},bubbles:true,composed:true}));if(reduced.matches)draw(performance.now())}
  this.io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;cancelAnimationFrame(this.frame);if(visible){prev=0;draw(performance.now())}})
 }
 connectedCallback(){this.io.observe(this)}
 disconnectedCallback(){this.io.disconnect();cancelAnimationFrame(this.frame)}
})
})()

(() => {
  const tag='motion-split-bill'
  if(customElements.get(tag))return
  const faces=['media/pearl.webp','media/sage.webp','media/pink.webp','media/mono.webp','media/amber.webp','media/cap.webp']
  const money=cents=>'$'+(cents/100).toFixed(2)
  const clamp=v=>Math.min(6,Math.max(2,v))
  const easing='cubic-bezier(.25,1,.5,1)'
  class Bill extends HTMLElement {
    static observedAttributes=['amount']
    constructor(){
      super()
      const root=this.attachShadow({mode:'open'})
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
        :host{display:block;letter-spacing:0;width:min(100%,338px);container-type:inline-size;color-scheme:light;font:450 15px/1.35 "Inter Tight",system-ui,sans-serif;color:#131318;-webkit-font-smoothing:antialiased}
        *{box-sizing:border-box}
        section{overflow:hidden;border-radius:7.2cqw;background:#fff;padding:6.7cqw;box-shadow:inset 0 0 0 1px #777f8c33}
        header,footer,button,.group{display:flex;align-items:center;justify-content:space-between}
        header{font-size:4.4cqw;letter-spacing:0;font-weight:430}
        header output{font-weight:430;color:#70727a;font-variant-numeric:tabular-nums}
        .group{height:28cqw;justify-content:center;position:relative;align-items:end;margin:2.5cqw 0 3cqw;user-select:none;touch-action:pan-y;cursor:ew-resize;border-radius:16cqw;outline-offset:0}
        img{position:absolute;bottom:1.5cqw;object-fit:cover;border-radius:50%;width:20.8cqw;height:20.8cqw;border:.95cqw solid #fff3;pointer-events:none;opacity:0;transform:scale(.6);transition:opacity .16s,transform .44s cubic-bezier(.2,1.16,.32,1)}
        .group:active img{transition-duration:.15s,.24s}
        h1{margin:0;font-weight:430;font-size:13cqw;text-align:center;line-height:1.16;letter-spacing:0;overflow:hidden}
        h1 span{display:inline-block}
        p{font-size:4.05cqw;line-height:1.3;text-align:center;margin:1.1cqw 0 7cqw;color:#777880;font-weight:415}
        footer{border-radius:24cqw;background:#f5f5f6;padding:1.45cqw}
        button{width:12.6cqw;aspect-ratio:1;border:none;justify-content:center;cursor:pointer;background:#fff;border-radius:50%;color:inherit;box-shadow:0 1px 2px #1616150c,0 0 0 1px #777f8c33;transition:transform .24s,opacity .16s;touch-action:manipulation}
        button:active{transform:scale(.91)}
        button:disabled{opacity:.4;cursor:default}
        :focus-visible{outline:2px solid #3869b8;outline-offset:2px}
        button:last-child{color:#fff;background:#19191e}
        svg{width:5.8cqw;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round}
        b{font-size:4.65cqw;font-weight:430;letter-spacing:0;font-variant-numeric:tabular-nums}
        @media(prefers-reduced-motion:reduce){*{transition:none!important}}
      </style>
      <section>
        <header>Dinner split<output></output></header>
        <div class="group" tabindex="0" role="slider" aria-label="People" aria-valuemin="2" aria-valuemax="6"></div>
        <h1></h1><p></p>
        <footer>
          <button type="button" aria-label="Decrease"><svg viewBox="0 0 24 24"> <path d="M5 12h14" /> </svg></button>
          <b></b>
          <button type="button" aria-label="Increase"><svg viewBox="0 0 24 24"> <path d="M5 12h14" /> <path d="M12 5v14" /> </svg></button>
        </footer>
      </section>`
      this.n=3
      this.rm=matchMedia('(prefers-reduced-motion:reduce)')
      const $=s=>root.querySelector(s)
      const group=this.group=$('.group')
      this.total=$('output');this.label=$('b');this.per=$('h1');this.note=$('p')
      this.faces=faces.map(src=>{
        const img=document.createElement('img');img.alt='';img.draggable=false;img.src=src
        group.append(img);return img
      })
      const [minus,plus]=this.actions=root.querySelectorAll('button')
      const set=n=>{
        n=clamp(n)
        if(n===this.n)return
        const prev=this.n;this.n=n
        this.update(prev)
      }
      minus.onclick=()=>set(this.n-1)
      plus.onclick=()=>set(this.n+1)
      group.onkeydown=e=>{
        const value={Home:2,End:6,ArrowLeft:this.n-1,ArrowDown:this.n-1,ArrowRight:this.n+1,ArrowUp:this.n+1}[e.key]
        if(value!==undefined){e.preventDefault();set(value)}
      }
      let drag
      group.onpointerdown=e=>{
        if(!e.isPrimary||e.button!==0)return
        group.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,n:this.n}
      }
      group.onpointermove=e=>{
        if(drag?.id===e.pointerId)set(drag.n+Math.round((e.clientX-drag.x)/(group.clientWidth*.165)))
      }
      group.onpointercancel=group.onlostpointercapture=group.onpointerup=()=>{drag=null}
    }
    connectedCallback(){this.update()}
    attributeChangedCallback(){if(this.isConnected)this.update()}
    update(prev=0){
      const raw=this.getAttribute('amount')?.trim()
      const cents=Math.max(0,Math.min(999900,Math.round((raw&&Number.isFinite(+raw)?+raw:128.4)*100)))
      const n=this.n,each=Math.floor(cents/n),rem=cents%n
      this.total.textContent=money(cents)
      this.note.textContent=rem?'Each · '+rem+' pay 1¢ more':'Per person'
      this.group.setAttribute('aria-valuenow',n)
      this.group.setAttribute('aria-valuetext',n+' people')
      this.faces.forEach((img,i)=>{
        const offset=Math.min(i,n-1)-(n-1)/2
        const x=offset*Math.min(15.6,63/(n-1))
        img.style.opacity=i<n?1:0
        img.style.transform='translate('+x+'cqw,'+(.48*Math.abs(offset)**2)+'cqw) scale('+(i<n?1:.54)+')'
      })
      const before=this.per.textContent,next=money(each)
      const animate=prev&&!this.rm.matches
      this.per.replaceChildren(...Array.from(next,(c,i)=>{
        const digit=document.createElement('span');digit.textContent=c
        if(animate&&before[before.length-next.length+i]!==c)digit.animate([{opacity:.22,transform:'translateY('+(n>prev?-.39:.39)+'em)'},{opacity:1,transform:'none'}],{duration:285,delay:9*i,easing,fill:'backwards'})
        return digit
      }))
      this.label.textContent=n+' people'
      if(animate)this.label.animate([{opacity:.5,translate:'0 2px'},{opacity:1,translate:'0 0'}],{duration:210,easing})
      this.actions[0].disabled=n===2
      this.actions[1].disabled=n===6
      if(prev)this.dispatchEvent(new CustomEvent('split-change',{detail:{people:n,share:each/100,remainderCents:rem},bubbles:true,composed:true}))
    }
  }
  customElements.define(tag,Bill)
})()

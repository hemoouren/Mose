(() => {
  const tag='motion-vinyl-shelf'
  if(customElements.get(tag))return
  const albums=[
    ['01 · Blue Hour','media/mono.webp','#fff'],
    ['02 · Daylight','media/sage.webp','#b2c598'],
    ['03 · Afterglow','media/amber.webp','#f16439']
  ]
  const template=document.createElement('template')
  template.innerHTML=`<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
    :host{display:inline-block;vertical-align:middle;max-width:100%;width:360px;container-type:inline-size;text-align:left;color-scheme:light}
    :host([hidden]){display:none!important}
    *,*::before,*::after{box-sizing:border-box}
    section{padding:5.5cqw 6cqw 5cqw;background:white;border-radius:7cqw;color:#141516;box-shadow:inset 0 0 0 1px #777f8c33;
      font:450 clamp(12px,4cqw,16px)/1.24 "Inter Tight",-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;
      font-feature-settings:"ss01","cv11";font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent}
    button{position:relative;border:0;background:none;margin:0;padding:0;cursor:pointer;color:inherit;user-select:none;-webkit-user-select:none;touch-action:manipulation}
    button:focus-visible{outline:2px solid #3869b8;outline-offset:4px}
    main button{width:100%;height:54cqw;display:grid;align-items:center;touch-action:pan-y pinch-zoom;cursor:grab;
      border-radius:2cqw;--pull:1;--snap:480ms;--ease:cubic-bezier(.22,.89,.19,1)}
    main button:active{cursor:grabbing}
    main button>*{position:absolute;display:block;pointer-events:none}
    i,.sleeve,i span{transition:transform var(--snap) var(--ease)}
    .dragging i,.dragging .sleeve,.dragging i span{transition:none}
    i{left:19cqw;width:50cqw;aspect-ratio:1;border-radius:50%;background:
      repeating-radial-gradient(circle,transparent 0 .26cqw,#fff2 .3cqw,#010203bb .46cqw),
      conic-gradient(from 90deg, rgb(21, 21, 24) 0%, rgb(36, 36, 39) 2.5%, rgb(51, 51, 54) 5%, rgb(80, 80, 84) 10%, rgb(52, 52, 55) 14.5%, rgb(37, 37, 40) 16.75%, rgb(23, 23, 25) 19%, rgb(12, 12, 14) 38%, rgb(23, 23, 25) 42.25%, rgb(34, 34, 37) 46.5%, rgb(55, 55, 59) 55%, rgb(38, 38, 42) 69.5%, rgb(21, 21, 25) 84%, rgb(35, 35, 40) 92%, rgb(48, 48, 55) 100%);
      transform:translateX(calc(38% * var(--pull)));box-shadow:inset 0 0 0 1px #08090b33,0 .8cqw 1.6cqw #12141b2b,0 .2cqw .3cqw #0a0a154d}
    i:before{content:'';position:absolute;inset:0;border-radius:50%;background:repeating-radial-gradient(circle,transparent 0 4cqw,#08090b8a 4.2cqw,#ffffff24 4.4cqw,transparent 4.6cqw),conic-gradient(from 0deg,transparent 0 7%,#d5e9ff24 10%,#d7ddf951 12%,#dadcff0a 14%,transparent 25% 58%,#c4e0ff40 62%,transparent 66%);transform:rotate(var(--glint,0deg));transition:transform .22s ease-out}
    i span:after{content:'33⅓';position:absolute;top:60%;left:28%;font:560 3.2cqw/1 "Inter Tight",sans-serif;color:#13141b}
    i span:before{content:'SIDE A';position:absolute;top:21%;left:28%;font:530 1.5cqw/1 "Inter Tight",sans-serif;color:#13141b}
    i span{position:absolute;inset:31.5%;border-radius:50%;background:radial-gradient(white 0 4%,#101012 4.4% 5%,transparent 5.5%),var(--label);
      transform:rotate(calc((var(--pull) - 1)*168deg));box-shadow:0 0 0 1px #05050833;transition-property:transform,background-color}
    .sleeve{left:0;width:52cqw;aspect-ratio:1;border-radius:1cqw;overflow:hidden;transform:translateX(calc(18cqw * (1 - var(--pull))));background:#ebebeb;
      box-shadow:0 .4cqw .8cqw #0002,.6cqw 1cqw 2.6cqw #0002}
    .sleeve:after{content:"";position:absolute;inset:0;border-radius:inherit;background:linear-gradient(var(--angle,117deg),#ffffff36,#f4f7ff0a 40%,#eff4ff00 60%,#ffffff3d),linear-gradient(90deg,#15131a19,#ffffff26 .5%,transparent 1.6%,#0002 2.1%,transparent 2.7%);border:1px solid #777f8c33}
    img{display:block;width:100%;height:100%;object-fit:cover;pointer-events:none}
    footer,nav{display:flex;align-items:center;gap:1.5cqw}
    footer{margin-top:5cqw;justify-content:space-between}
    footer div{min-width:0}
    b,small{display:block;white-space:nowrap;text-overflow:ellipsis;overflow:hidden}
    b{font-weight:400;font-size:clamp(12px,3.89cqw,14px);letter-spacing:0}
    small{color:#696a70;letter-spacing:0;font-size:clamp(10px,3.06cqw,11px);margin-top:1cqw}
    nav button{padding:.9cqw;flex:none;width:11cqw;aspect-ratio:1;border-radius:50%;transition:box-shadow .23s,transform .24s}
    nav img{border-radius:50%}
    nav [aria-pressed=true]{transform:translateY(-.8cqw) scale(1.08)}nav [aria-pressed=true]:after{content:'';position:absolute;bottom:-1.2cqw;left:45%;height:1cqw;width:1cqw;background:#757980;border-radius:50%}
    @media(hover:hover){nav button:hover{transform:translateY(-.5cqw)}}
    nav button:active{transform:scale(.93)}
    @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important}}
  </style>
  <section>
    <main><button type="button" aria-label="Slide record" aria-expanded="true">
      <i aria-hidden="true"><span></span></i>
      <span class="sleeve"><img draggable="false" alt=""></span>
    </button></main>
    <footer>
      <div><b class="title"></b><small aria-live="polite"></small></div>
      <nav aria-label="Sleeves">${albums.map(([title,src],i)=>`<button type="button" aria-label="Sleeve ${i+1}" title="${title}"><img draggable="false" alt="" src="${src}"></button>`).join('')}</nav>
    </footer>
  </section>`
  const clamp=n=>Math.min(1,Math.max(0,n))
  customElements.define(tag,class extends HTMLElement {
    static observedAttributes=['artist']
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
      root.append(template.content.cloneNode(true))
      const $=selector=>root.querySelector(selector)
      const deck=$('main button'),disc=$('i'),cover=$('.sleeve img'),name=$('small')
      const thumbs=[...root.querySelectorAll('nav button')]
      let sleeve=1,open=true,drag=null,suppress=false
      const notify=()=>this.dispatchEvent(new CustomEvent('record-change',{
        bubbles:true,composed:true,detail:{artist:$('.title').textContent,sleeve,open}
      }))
      const show=(n,animate=true)=>{
        sleeve=n
        const [title,src,label]=albums[n-1]
        cover.src=src
        name.textContent=title

        disc.style.setProperty('--label',label)
        thumbs.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n-1)))
        if(!animate)return
        if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
          for(const el of [name,cover]){
            el.getAnimations().forEach(a=>a.cancel())
            el.animate(el===name?[{opacity:.25,transform:'translateY(3px)'},{opacity:1,transform:'none'}]:
              [{opacity:.72,transform:'scale(1.06)'},{opacity:1,transform:'none'}],{duration:315,easing:'cubic-bezier(.2,.8,.22,1)'})
          }
        }
        notify()
      }
      show(1,false)
      thumbs.forEach((b,i)=>b.onclick=()=>{if(i+1!==sleeve)show(i+1)})
      const pull=x=>deck.style.setProperty('--pull',x)
      const settle=(next,duration=480)=>{
        const changed=open!==next
        open=next
        deck.classList.remove('dragging')
        deck.style.setProperty('--snap',duration+'ms')
        pull(open?1:0)
        deck.setAttribute('aria-expanded',String(open))
        if(changed)notify()
      }
      deck.onpointerdown=e=>{
        if(!e.isPrimary||e.button!==0||drag)return
        suppress=false
        const w=deck.getBoundingClientRect().width/88
        const x=clamp((disc.getBoundingClientRect().left-deck.getBoundingClientRect().left-19*w)/(19*w))
        drag={id:e.pointerId,start:e.clientX,last:e.clientX,t:e.timeStamp,v:0,x,from:x,span:19*w,moved:false}
        deck.setPointerCapture(e.pointerId)
      }
      deck.onpointermove=e=>{
        if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
          const bounds=deck.getBoundingClientRect(),amount=(e.clientX-bounds.left)/bounds.width-.5
          deck.style.setProperty('--glint',64*amount+'deg')
          deck.style.setProperty('--angle',117+amount*62+'deg')
        }
        if(drag?.id!==e.pointerId)return
        const dx=e.clientX-drag.start
        if(!drag.moved&&Math.abs(dx)<4)return
        drag.moved=true
        deck.classList.add('dragging')
        const dt=e.timeStamp-drag.t
        if(dt>0)drag.v=dt>95?0:drag.v*.3+.7*(e.clientX-drag.last)/dt
        drag.t=e.timeStamp
        drag.last=e.clientX
        drag.x=clamp(drag.from+dx/drag.span)
        pull(drag.x)
      }
      deck.onpointerup=deck.onpointercancel=deck.onlostpointercapture=e=>{
        if(drag?.id!==e.pointerId)return
        const d=drag
        drag=null
        if(!d.moved)return
        suppress=true
        const v=e.timeStamp-d.t<80?Math.max(-.42,Math.min(.42,d.v*64/d.span)):0
        const next=e.type==='pointerup'?d.x+v>=.5:open
        settle(next,210+220*Math.abs(+next-d.x))
      }
      deck.onclick=e=>{
        if(!suppress||!e.detail)settle(!open)
        suppress=false
      }
      deck.onkeydown=e=>{
        if(!drag&&['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){
          e.preventDefault()
          settle(e.key==='ArrowRight'||e.key==='End')
        }
      }
    }
    connectedCallback(){this.attributeChangedCallback()}
    attributeChangedCallback(){this.shadowRoot.querySelector('.title').textContent=this.getAttribute('artist')?.trim()||'Loose Forms'}
  })
})()

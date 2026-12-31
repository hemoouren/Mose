/* File Pocket · CC0 1.0
Moraine Lake — Justine Milton
https://commons.wikimedia.org/wiki/File:Moraine_Lake_(Unsplash_xr5whzQaers).jpg
Sunset over Matterhorn — Sam Ferrara
https://commons.wikimedia.org/wiki/File:Sunset_over_Matterhorn_(Unsplash).jpg
Cliff view of an ocean bay — Caleb Jones
https://commons.wikimedia.org/wiki/File:Cliff_view_of_an_ocean_bay_(Unsplash).jpg
https://creativecommons.org/publicdomain/zero/1.0/ */
(() => {
  const tag = 'motion-file-pocket'
  if (customElements.get(tag)) return
  const template = document.createElement('template')
  const marks="<i class=\"stamp s0\" style=\"color:#337c9d\"><svg aria-hidden=\"true\" class=\"lucide lucide-mountain-snow\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"m4.557 12.585 3.161 3.1a1 1 0 0 0 1.475-.082l1.835-2.248a1 1 0 0 1 1.49-.068l1.407 1.438a1 1 0 0 0 1.347.076l3.821-3.114\" /> <path d=\"M9.895 2.553a1 1 0 0 0-1.777-.021l-.06.135-6 17A1 1 0 0 0 3.001 21h18a1 1 0 0 0 .941-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z\" /> </svg></i><i class=\"stamp s1\" style=\"color:#337c9d\"><svg aria-hidden=\"true\" class=\"lucide lucide-waves\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M2 12q2.5 2 5 0t5 0 5 0 5 0\" /> <path d=\"M2 19q2.5 2 5 0t5 0 5 0 5 0\" /> <path d=\"M2 5q2.5 2 5 0t5 0 5 0 5 0\" /> </svg></i><i class=\"stamp s2\" style=\"color:#337c9d\"><svg aria-hidden=\"true\" class=\"lucide lucide-plane\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2\" /> </svg></i>"
  const files = [
    ['Lake.jpg','media/pocket-lake.webp'],
    ['Peak.jpg','media/pocket-peak.webp'],
    ['Shore.jpg','media/pocket-shore.webp']
  ].map(([name,src],i)=>`<button type="button" aria-pressed="false" style="--i:${i-1}"><img src="${src}" alt="" draggable="false">${name}</button>`).join('')
  template.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
    :host{display:block;width:min(320px,100%);container-type:inline-size;max-width:100%;color-scheme:light}
    :host([hidden]){display:none}
    *,*:before,*:after{box-sizing:border-box;letter-spacing:0}
    .panel{--ease:cubic-bezier(.22,.84,.16,1);--spring:cubic-bezier(.22,1.28,.32,1);--hide:.32s;--texture:url("media/pocket-grain.webp");width:100%;padding:8cqw 0 2cqw;height:102cqw;position:relative;isolation:isolate;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;text-align:center;font:500 5cqw/1.26 "Inter Tight",system-ui,sans-serif;color:#383737}
    button{cursor:pointer;appearance:none;color:inherit;touch-action:manipulation;font:inherit;padding:0;border:0;background:none}
    button:focus-visible{outline:2px solid #3869b8;outline-offset:4px}
    .case{position:relative;margin:auto;width:66cqw;height:64cqw;transform-origin:50% 82%;transition:transform .56s var(--ease) .14s}
    .case:before{content:"";position:absolute;inset:80% 4% 0;box-shadow:0 2cqw 3cqw #4b2d2026,0 1cqw 1.4cqw #42230438;border-radius:50%}
    .base,.rim,.lid,.lining,.toggle{position:absolute;inset:0;border-radius:11cqw}
    .base{background:linear-gradient(90deg,#37130094,#ffb27f22 10%,#3d110035 42%,#40120045 90%,#310c0080),var(--texture) center/cover;box-shadow:inset 0 -.6cqw .6cqw #3a1500b3,inset 0 -1cqw 2cqw #42140894}
    .base:after,.lid:before,.lining:after{content:"";position:absolute;inset:1.8cqw;border-radius:9.4cqw;border:.34cqw dashed #ffd2a533;pointer-events:none}
    .base:after{inset:2cqw 1cqw;border-color:#eab79033}
    .rim{inset:0 0 12cqw;background:linear-gradient(#431705,#8f421a);box-shadow:0 .6cqw .8cqw #37140595,inset 0 -.5cqw .35cqw #380d00,inset 0 1cqw 2cqw #f5cc9c88}
    .lining{inset:1.6cqw;background:linear-gradient(#0007,#10000012),var(--texture) center/cover;background-blend-mode:multiply;filter:brightness(.6) saturate(.4);border-radius:10cqw;box-shadow:inset 0 6cqw 6cqw #200c09de,inset 0 1cqw 1cqw #120b03}
    .hinge{position:absolute;inset:0 0 12cqw;perspective:204cqw;pointer-events:none}
    .lid{transform-origin:50% 0;transition:transform .5s var(--ease) .19s;transform-style:preserve-3d;transform:rotateX(0deg)}
    .front,.back{position:absolute;inset:0;backface-visibility:hidden;border-radius:11cqw}
    .front{background:linear-gradient(106deg,#ffebd64a,transparent 42%,#5e230820 96%),var(--texture) center/cover;box-shadow:0 2cqw 0 -.3cqw #803813,0 2.4cqw 0 -.35cqw #431505,0 3cqw 1.2cqw -.1cqw #2b0d0388,inset 0 -.8cqw 1cqw #512008bb,inset .4cqw .5cqw .6cqw #f7d5b798,inset -.5cqw -.2cqw .3cqw #5318004a}
    .front:after{content:"";position:absolute;inset:.6cqw 1cqw 3cqw;border-radius:10cqw;background:radial-gradient(ellipse 6% 80% at 3% 44%,#fff8,transparent),linear-gradient(162deg,#fff4,transparent 45%);box-shadow:inset .2cqw .3cqw .4cqw #fff5,inset -.6cqw -.6cqw .8cqw #41180038;pointer-events:none}
    .lid:before{z-index:3;transform:translateZ(.04px)}
    .back{transform:rotateY(180deg) translateZ(.1cqw);background:linear-gradient(#82401c,#aa6442),var(--texture) center/cover;background-blend-mode:multiply;border:1.6cqw solid #934c26;box-shadow:inset 0 1cqw 4cqw #220c00a3}
    .back:after{content:"";position:absolute;inset:7cqw 4cqw 5cqw;background:linear-gradient(#723d2877,#813f26),var(--texture) center/cover;border-radius:4cqw;border:.28cqw dashed #f4c39f33;box-shadow:0 -.8cqw 1cqw #0004}
    .stamp,.round{position:absolute;background:linear-gradient(147deg,#fff 35%,#eceae6);border-radius:50%;display:grid;place-items:center;box-shadow:0 .5cqw .9cqw #2109003f,0 .2cqw .2cqw #fff9 inset;z-index:1}
    .stamp svg{width:66%;filter:drop-shadow(0 .3cqw .2cqw #46312035)}
    .s0{width:22cqw;height:22cqw;top:4cqw;left:5cqw;transform:rotate(-12deg)}
    .s1{width:18cqw;height:18cqw;right:6cqw;top:25cqw;transform:rotate(10deg)}
    .s2{width:16cqw;height:16cqw;top:6cqw;right:14cqw;transform:rotate(-24deg)}
    .s0:after,.s1:after{content:"";position:absolute;background:linear-gradient(45deg,#d0cfca,#fff 34%,#f0f0ef 62%,#cecdca);box-shadow:1cqw .4cqw 1cqw #35241f30;inset:-.1cqw 52% 52% -.1cqw;border-radius:100% 0 100% 0;transform:rotate(-4deg);transition:transform .36s var(--ease)}
    .s1:after{transform:rotate(180deg);inset:66% -.1cqw -.1cqw 60%}
    .round{width:10cqw;height:10cqw;left:14cqw;top:31cqw;transform:rotate(12deg);background:linear-gradient(#1c4283 33%,#fff 33% 66%,#dc492c 66%);border:.6cqw solid #fff3}
    .r2{top:23cqw;left:28cqw;width:9cqw;height:9cqw;background:linear-gradient(#fff 50%,#c30031 50%);transform:rotate(-6deg)}
    .r3{top:36cqw;left:32cqw;width:8cqw;height:8cqw;background:linear-gradient(#b52010 28%,#ffce45 28% 72%,#b52010 72%);transform:rotate(-14deg)}
    .toggle{width:100%;height:100%;z-index:2}
    .handle,.hasp{position:absolute;pointer-events:none;box-shadow:0 .3cqw .5cqw #2a0e00ad,0 1cqw 1cqw #2a0e0050}
    .handle{width:26cqw;height:8cqw;bottom:2cqw;left:20cqw;border:1.7cqw solid #cdcdcc;border-top:none;border-radius:0 0 2cqw 2cqw;box-shadow:0 .5cqw .6cqw #280f0090,inset 0 -.4cqw .4cqw #360f00b5;transition:transform .4s var(--spring)}
    .handle:before,.handle:after,.hasp:before{content:"";position:absolute;background:linear-gradient(#858687,#f7f7f6 20%,#9a9b9e 53%,#6c6b68 61%,#eceae9 94%);border-radius:.6cqw;box-shadow:0 .5cqw .5cqw #2c100077}
    .handle:before,.handle:after{width:6cqw;height:4cqw;top:0}
    .handle:before{left:-4cqw}.handle:after{right:-4cqw}
    .handle i{position:absolute;bottom:-1.4cqw;left:2cqw;right:2cqw;height:3.4cqw;border-radius:.8cqw;background:linear-gradient(#464442,#202021 30%,#1d1c1b 60%,#504c49),repeating-linear-gradient(90deg,#fff7 0 .2cqw,transparent .2cqw 2cqw);background-blend-mode:screen;box-shadow:0 .4cqw .6cqw #2c0e006b}
    .hasp{height:12cqw;width:6cqw;top:48cqw;left:11cqw;border-radius:.6cqw;background:linear-gradient(90deg,#b5b0ad,#f5f1ed 14%,#b3aaa7 26%,#e4e2df 83%,#7e7975);transition:transform .19s var(--ease) .52s}
    .hasp.right{left:auto;right:11cqw;transition-delay:.56s}
    .hasp:before{inset:0 0 58%}
    .hasp:after{content:"";position:absolute;inset:36% .8cqw 8%;border-radius:.2cqw;background:linear-gradient(100deg,#fff4,transparent),linear-gradient(#696a6b,#989898 24%,#e7e7e7 94%,#75746f);box-shadow:inset .4cqw 0 .4cqw #302d2c7a,.2cqw .2cqw .4cqw #fff8}
    .title{display:block;max-width:90%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin:6cqw auto 0;font-weight:580;font-size:5.4cqw}
    small{display:block;color:#777778;font-size:4.2cqw;line-height:1.4;margin-top:1.4cqw;font-weight:440}
    main{position:absolute;inset:0 0 14cqw;z-index:4;pointer-events:none}
    main button{position:absolute;left:16cqw;top:10cqw;width:34cqw;height:44cqw;border-radius:2.6cqw;background:white;color:#24272a;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:2cqw 2cqw 4cqw;font-weight:540;font-size:4.6cqw;box-shadow:0 .4cqw .6cqw #14090024,0 2cqw 4cqw -1cqw #20080042;transform:translateY(6cqw) scale(.7);opacity:0;transition:transform .34s var(--ease),opacity .16s ease .12s}
    main img{display:block;width:100%;height:28cqw;object-fit:cover;border-radius:1.4cqw;pointer-events:none}
    @media(hover:hover){
      .panel:not(.open) .toggle:hover .handle{transform:translateY(.6cqw)}
      .panel:not(.open) .case:hover .lid{transform:rotateX(5deg);transition-delay:0s}
      .case:hover .s0:after{transform:rotate(6deg) scale(1.08)}
    }
    .open .case{transform:translateY(8cqw) scale(.82);transition-delay:0s}
    .open .hasp{transform:translateY(5cqw) scaleY(.6);transition-delay:0s}
    .open .hasp.right{transition-delay:.04s}
    .open .lid{transform:rotateX(106deg);transition:transform .62s var(--ease) .12s}
    .open .toggle{cursor:zoom-out}
    .open main button{pointer-events:auto;transform:translate(calc(var(--i)*33cqw),calc(-16cqw + max(var(--i),-1 * var(--i))*5cqw)) rotate(calc(var(--i)*12deg));opacity:1;transition:transform .52s var(--spring) calc(.24s + (var(--i) + 1)*40ms),opacity .2s ease .22s}
    .open main button:hover,.open main button:focus-visible{filter:brightness(1.05)}
    .open main button[aria-pressed=true]{transform:translate(calc(var(--i)*31cqw),-23cqw) rotate(calc(var(--i)*6deg)) scale(1.06);transition-delay:0s;z-index:1}
    .panel.open .title{transform:translateY(6cqw)}
    .panel.open small{transform:translateY(6cqw)}
    .title,small{transition:transform .46s var(--ease)}
    @media(prefers-reduced-motion:reduce){
      *,*:before,*:after{transition:none!important;animation:none!important}
    }
  </style>
  <section class="panel">
    <div class="case">
      <div class="base"><div class="rim"><div class="lining"></div></div></div>
      <div class="hinge" aria-hidden="true"><div class="lid"><div class="front">${marks}<i class="round"></i><i class="round r2"></i><i class="round r3"></i></div><div class="back"></div></div></div>
      <footer><button type="button" class="toggle" aria-expanded="false" aria-controls="stash">
        <span class="handle"><i></i></span><span class="hasp"></span><span class="hasp right"></span>
      </button></footer>
      <main id="stash" inert>${files}</main>
    </div>
    <div aria-live="polite"><b class="title"></b><small>3 files</small></div>
  </section>`

  customElements.define(tag,class extends HTMLElement {
    static observedAttributes=['folder']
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
      this.toggle=root.querySelector('.toggle')
      this.panel=root.querySelector('.panel')
      this.label=root.querySelector('.title')
      this.list=root.querySelector('main')
      this.items=[...root.querySelectorAll('main button')]
      this.toggle.onclick=()=>this.setOpen(this.list.inert)
      this.items.forEach(item=>item.onclick=()=>this.choose(item))
      root.addEventListener('keydown',e=>{
        if(e.key==='Escape'&&!this.list.inert){
          e.preventDefault()
          e.stopPropagation()
          this.setOpen(false)
          this.toggle.focus({preventScroll:true})
        }
      })
      this.update()
    }
    attributeChangedCallback(){this.update()}
    get folder(){return this.getAttribute('folder')?.trim()||'Studio files'}
    update(){
      this.label.textContent=this.active?.textContent||this.folder
      this.toggle.setAttribute('aria-label',(this.list.inert?'打开 ':'关闭 ')+this.folder)
    }
    setOpen(open){
      this.panel.classList.toggle('open',open)
      this.toggle.setAttribute('aria-expanded',String(open))
      this.list.inert=!open
      this.choose(null)
    }
    choose(active){
      this.active=active
      this.items.forEach(el=>el.setAttribute('aria-pressed',String(el===active)))
      this.update()
      this.dispatchEvent(new CustomEvent('pocket-change',{bubbles:true,composed:true,
        detail:{open:!this.list.inert,file:active?.textContent||null}}))
    }
  })
})()

/* Kubai Icons • https://github.com/kubai087/kubai-icons
MIT License

Copyright (c) 2026 Kubai087 and the Kubai Icons contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

*/
(() => {
  const tag='motion-season-split';
  if (customElements.get(tag)) return;
  const template=document.createElement('template');
  template.innerHTML=`<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
    :host{display:block;width:min(100%,540px);container-type:inline-size;color-scheme:light;
      color:#17181a;font:400 15px/1.25 'Inter Tight',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;
      -webkit-font-smoothing:antialiased;font-feature-settings:"ss01","cv11";letter-spacing:0;
      --ease:cubic-bezier(.22,.85,.25,1);--spring:cubic-bezier(.2,1.19,.28,1);--line:#777f8c33}
    :host([hidden]),[hidden]{display:none!important}
    *,*::before,*::after{box-sizing:border-box}
    button,input{font:inherit;letter-spacing:inherit;border:0;margin:0;padding:0;background:none;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
    button{touch-action:manipulation}
    button:focus-visible{outline:2px solid #3869b8;outline-offset:3px}
    img,svg{display:block;pointer-events:none;user-select:none}
    .row{display:flex;align-items:center;justify-content:space-between}
    .panel{background:#fff;border-radius:6cqw;border:1px solid var(--line)}
    article{border-radius:4.4cqw;overflow:hidden;isolation:isolate;position:relative;aspect-ratio:1.52;
      background:#35495b;--split:46%;user-select:none;touch-action:pan-y}
    article:has(:focus-visible){outline:2px solid #3869b8;outline-offset:4px}
    .side,img,.side:after{position:absolute;inset:0;width:100%;height:100%}
    img{object-fit:cover;object-position:center;width:100%}
    .side:after{content:''}
    .warm:after{background:#ef98414a}
    .cold{clip-path:inset(0 calc(100% - var(--split)) 0 0)}
    .cold:after{background:#244b812e}
    section{height:100%;width:2px;background:white;left:var(--split);translate:-50%;position:absolute;display:grid;place-items:center;box-shadow:0 0 4px #11263b20}
    i{position:absolute;top:50%;translate:var(--pad,0) -50%;background:#fffffff7;color:#19222c;box-shadow:0 0 0 1px #777f8c33,0 3px 8px #18293d29;
      display:flex;align-items:center;justify-content:center;width:clamp(34px,8.6cqw,49px);aspect-ratio:1;border-radius:50%;
      transition:scale .32s var(--spring),border-radius .32s var(--spring)}
    svg{width:39%;height:auto;flex:none;transition:transform .26s var(--spring)}
    svg+svg{margin-left:-9%}
    article:hover i{scale:1.065}
    article:active i{border-radius:40%;scale:.93}
    article:active svg:first-child{transform:translateX(-10%)}
    article:active svg+svg{transform:translateX(10%)}
    small{position:absolute;bottom:4cqw;font-weight:500;color:#fff;font-size:clamp(12px,2.8cqw,16px);
      letter-spacing:0;line-height:1;padding:.44em .9em;border-radius:99px;
      background:#14162065;backdrop-filter:blur(12px);border:1px solid #ffffff33}
    small:first-of-type{left:4cqw}
    small:last-of-type{right:4cqw}
    input{appearance:none;position:absolute;inset:0;width:100%;height:100%;cursor:ew-resize;opacity:0;touch-action:pan-y}
    input::-webkit-slider-thumb{appearance:none;width:0;height:0}
    input::-moz-range-thumb{width:0;height:0;border:0}
    @media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important}}
  section{background:none;box-shadow:none;pointer-events:none}
    section>svg.curve{position:absolute;overflow:visible;inset:0;width:2px;height:100%;filter:drop-shadow(0 1px 1px #0003)}
    i{border:0;background:#fff;width:clamp(26px,6cqw,32px);color:#353942;transition:transform .38s var(--spring),background .2s,border-radius .35s var(--spring),scale .3s}
    i output{position:absolute;font:600 10px system-ui;opacity:0;transition:opacity .16s;color:#14211c}
    .grab i,.grab:active i{transform:translateY(-23px) rotate(-45deg);background:var(--speed,#fff);border-radius:50% 50% 50% 14%;scale:1.14}
    .grab output{opacity:1;transform:rotate(45deg)}
    .grab i svg{opacity:0}
  </style>
  <article>
    <div class="side warm"><img alt="" draggable="false" src="media/alpine.webp"></div>
    <div class="side cold"><img alt="" draggable="false"></div>
    <small>Dusk</small><small>Dawn</small>
    <section><svg class="curve" aria-hidden="true"><path fill="none" stroke="#fff" stroke-width="2.4"/></svg><i><output></output><svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"> <path d="m15 18-6-6 6-6" /> </svg><svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"> <path d="m9 18 6-6-6-6" /> </svg></i></section>
    <input type="range" min="0" max="100" step=".1" aria-label="蓝调区域">
  </article>`;
  customElements.define(tag,class extends HTMLElement {
    static observedAttributes=['split'];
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
      const $=s=>root.querySelector(s),all=s=>Array.from(root.querySelectorAll(s));
      const reduced=matchMedia('(prefers-reduced-motion: reduce)');
      const emit=detail=>this.dispatchEvent(new CustomEvent('split-change',{bubbles:true,composed:true,detail}));
      const range=$('input'),stage=$('article'),labels=all('small');
      $('.cold img').src=$('.warm img').src;
      let shown=46,bend=0,velocity=0,aim=0,lastX=46;
      const curve=()=>{
        const w=stage.clientWidth,h=stage.clientHeight,pts=['0 0'];
        let path='';
        for(let i=0;i<=48;i++){
          const y=h*i/48,dx=bend*Math.exp(-(((y-h/2)/42)**2));
          path+=(i?' L':'M')+(1+dx)+' '+y;
          pts.push((w*shown/100+dx)+'px '+y+'px');
        }
        $('.curve path').setAttribute('d',path);
        $('.cold').style.clipPath='polygon('+pts.join(',')+',0 100%)';
        $('i').style.left=(1+bend)+'px';
        $('i').style.marginLeft='-0.5px';
        $('i').style.translate='calc(-50% + var(--pad,0px)) -50%';
        $('output').textContent=Math.round(shown)+'%';
      };
      const spring=()=>{
        velocity=(velocity+(aim-bend)*.24)*.66;bend+=velocity;aim*=.84;
        curve();
        if(Math.abs(bend)+Math.abs(velocity)>.07)this.bow=requestAnimationFrame(spring);
        else{bend=0;curve();this.bow=null}
      };
      this.observer=new ResizeObserver(()=>{cancelAnimationFrame(this.resizeFrame);this.resizeFrame=requestAnimationFrame(curve)});

      const paint=(x)=>{
        shown=x;
        if(pointer&&!reduced.matches){
          aim=Math.max(-19,Math.min(19,(x-lastX)*6));
          if(!this.bow)this.bow=requestAnimationFrame(spring);
        }
        lastX=x;curve();
        stage.style.setProperty('--split',x+'%');
        stage.style.setProperty('--pad','clamp('+(50)+'% - '+x+'cqw,0px,'+(100-x)+'cqw - 50%)');
        labels[0].style.opacity=Math.min(1,Math.max(0,(x-16)/8));
        labels[1].style.opacity=Math.min(1,Math.max(0,(84-x)/8));
      };
      const change=(x,smooth,fire)=>{
        cancelAnimationFrame(this.frame);
        range.value=x;
        const split=+range.value;
        range.setAttribute('aria-valuetext',Math.round(split)+'%');
        if(!smooth||reduced.matches)paint(split);
        else{
          const start=performance.now(),from=shown;
          const tick=now=>{
            const t=Math.max(0,Math.min(1,(now-start)/330));
            paint(from+(split-from)*(1-(1-t)**4));
            if(t<1)this.frame=requestAnimationFrame(tick);
          };
          this.frame=requestAnimationFrame(tick);
        }
        if(fire)emit({split});
      };
      range.oninput=()=>change(+range.value,false,true);
      range.onkeydown=e=>{
        const dir={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1}[e.key];
        if(!dir)return;
        e.preventDefault();
        change(+range.value+dir*(e.shiftKey?10:1),false,true);
      };
      let pointer;
      const position=e=>{
        const box=range.getBoundingClientRect();
        return 100*(e.clientX-box.left)/box.width;
      };
      range.onpointerdown=e=>{
        if(!e.isPrimary||e.button!==0)return;
        e.preventDefault();
        range.focus({preventScroll:true});
        stage.style.setProperty('--speed','#fff'); stage.classList.add('grab');range.setPointerCapture(e.pointerId);
        const pos=position(e),offset=pos-shown;
        pointer={x:e.clientX,t:e.timeStamp,id:e.pointerId,offset:Math.abs(offset)<4.6?offset:0};
        if(!pointer.offset)change(pos,true,true);
      };
      range.onpointermove=e=>{
        if(e.pointerId!==pointer?.id)return;
        const speed=Math.abs(e.clientX-pointer.x)/Math.max(4,e.timeStamp-pointer.t);
        pointer.x=e.clientX;pointer.t=e.timeStamp;
        stage.style.setProperty('--speed',speed<.35?'#5bea97':speed<1?'#ffe34a':'#ff565e');
        clearTimeout(this.cool);this.cool=setTimeout(()=>stage.style.setProperty('--speed','#fff'),175);
        change(position(e)-pointer.offset,false,true);
      };
      range.onlostpointercapture=range.onpointercancel=range.onpointerup=()=>{pointer=null;stage.classList.remove('grab');aim=0};
      range.ondblclick=()=>change(50,true,true);
      this.update=x=>change(x,false,false);
    }
    disconnectedCallback(){clearTimeout(this.cool);this.observer.disconnect();cancelAnimationFrame(this.resizeFrame);cancelAnimationFrame(this.bow);this.bow=null;
      cancelAnimationFrame(this.frame);
    }
    connectedCallback(){this.read();this.observer.observe(this.shadowRoot.querySelector("article"))}
    attributeChangedCallback(){if(this.isConnected)this.read()}
    read(){
      const raw=this.getAttribute('split')?.trim();
      this.update(raw && Number.isFinite(+raw) ? +raw : 46);
    }
  });
})();

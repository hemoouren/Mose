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
  const tag='motion-studio-index';
  if (customElements.get(tag)) return;
  const template=document.createElement('template');
  template.innerHTML=`<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
    :host{display:block;width:min(100%,466px);container-type:inline-size;color-scheme:light;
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
    .panel{padding:5.4cqw 5.4cqw 5.8cqw;border-radius:5cqw}
    header{gap:1em;margin-bottom:6.2cqw}
    strong{font-weight:400;letter-spacing:0;font-size:4.65cqw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    output{color:#939397;font-size:3cqw;white-space:nowrap;font-variant-numeric:tabular-nums}
    output b{font-weight:500;color:#191a1b;display:inline-block}
    nav{width:44.5cqw;border-bottom:1px solid var(--line)}
    nav button{display:flex;align-items:center;gap:2.2cqw;width:100%;height:15.2cqw;border-top:1px solid var(--line);
      text-align:left;font-size:6.3cqw;line-height:1;letter-spacing:0;color:#83848a;transition:color .22s}
    small{width:4cqw;font-size:2.72cqw;letter-spacing:0;font-variant-numeric:tabular-nums}
    nav button[aria-pressed=true]{color:#121315}
    nav button[aria-pressed=true] small{color:#121315}
    nav svg{width:4.4cqw;margin-left:auto;margin-right:1cqw;opacity:0;transform:translate(-4px,4px);transition:.33s var(--ease)}
    nav button[aria-pressed=true] svg{opacity:1;transform:none}
    .view{width:38.5cqw;aspect-ratio:4/5;position:relative;overflow:hidden;isolation:isolate;border-radius:2.7cqw;touch-action:pan-y;cursor:grab;background:#eeeff1}
    .view[data-drag]{cursor:grabbing}
    img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;will-change:transform}
    img:not([hidden]){transition:transform .5s var(--ease)}
    .view[data-drag] img{transition:none}
    @media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important}}
  </style>
  <section class="panel">
    <header class="row"><strong></strong><output><b>01</b> / 03</output></header>
    <main class="row"><nav><button type="button"><small>01</small>Rally<svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M5.333 18.667L17 7M9.929 7L17 7L17 14.071"/></svg></button><button type="button"><small>02</small>Dahlia<svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M5.333 18.667L17 7M9.929 7L17 7L17 14.071"/></svg></button><button type="button"><small>03</small>Soleil<svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M5.333 18.667L17 7M9.929 7L17 7L17 14.071"/></svg></button></nav>
      <button class="view" type="button" aria-label="下一件作品"><img src="media/cover.webp" alt="Rally" draggable="false"><img src="media/mono.webp" alt="Dahlia" draggable="false"><img src="media/amber.webp" alt="Soleil" draggable="false"></button></main>
  </section>`;
  customElements.define(tag,class extends HTMLElement {
    static observedAttributes=['studio'];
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
      const emit=detail=>this.dispatchEvent(new CustomEvent('project-select',{bubbles:true,composed:true,detail}));
      // Scroll vertically as usual. Horizontal swipes take over once the axis is clear.
      const swipe=(node,move,end)=>{
        let start=null,block=false;
        node.onpointerdown=e=>{
          if(!e.isPrimary||e.button!==0)return;
          block=false;
          (e.target.closest('button')||node).setPointerCapture(e.pointerId);
          start={id:e.pointerId,x:e.clientX,y:e.clientY,at:e.timeStamp,pos:e.clientX,speed:0};
        };
        node.onpointermove=e=>{
          if(!start||start.id!==e.pointerId)return;
          if(!e.buttons&&e.pointerType==='mouse'){start=null;return}
          const dx=e.clientX-start.x;
          if(!start.active){
            if(Math.abs(dx)<5)return;
            if(Math.abs(e.clientY-start.y)>Math.abs(dx)){start=null;return}

            start.active=true;
            block=true;
            node.dataset.drag='';
          }
          const dt=e.timeStamp-start.at;
          if(dt>0){
            start.speed=.28*start.speed+.72*(e.clientX-start.pos)/dt;
            start.pos=e.clientX;start.at=e.timeStamp;
          }
          move(dx/node.clientWidth);
        };
        node.onpointerup=node.onpointercancel=node.onlostpointercapture=e=>{
          if(!start||start.id!==e.pointerId)return;
          const s=start;
          start=null;
          if(!s.active)return;
          delete node.dataset.drag;
          const velocity=e.timeStamp-s.at<80?s.speed:0;
          const dx=e.type==='pointerup'?e.clientX-s.x+velocity*60:0;
          end(dx/node.clientWidth);
        };
        node.addEventListener('click',e=>{
          if(block&&e.detail!==0){e.preventDefault();e.stopImmediatePropagation()}
        },true);
      };
      let current=0;
      const images=all('img'),buttons=all('nav button'),view=$('.view');
      const position=(index,delta=0,prev=index)=>{
        images.forEach((img,i)=>{
          const offset=(i-index+4)%3-1;
          img.style.transform='translateX('+((offset+delta)*100)+'%) scale('+(1+Math.min(.13,Math.abs(offset+delta)*.13))+')';
          img.style.zIndex=i===index?3:i===prev?2:1;
        });
      };
      const choose=(i,send=true)=>{
        const prev=current;
        current=(i+3)%3;
        buttons.forEach((b,n)=>b.setAttribute('aria-pressed',n===current));
        position(current,0,prev);
        $('output b').textContent='0'+(current+1);
        if(send && current!==prev){
          if(!reduced.matches)$('output b').animate([{opacity:.2,translate:'0 4px'},{opacity:1,translate:'none'}],{duration:210});
          emit({index:current,title:images[current].alt});
        }
      };
      buttons.forEach((button,i)=>{
        button.onfocus=button.onclick=()=>choose(i);
        button.onpointerenter=e=>{if(e.pointerType==='mouse')choose(i)};
        button.onkeydown=e=>{
          const dir={ArrowUp:-1,ArrowDown:1}[e.key];
          if(dir){e.preventDefault();buttons[(3+current+dir)%3].focus()}
        };
      });
      view.onclick=()=>choose(current+1);
      swipe(view,x=>position(current,Math.min(.95,Math.max(-.95,x))),dx=>choose(current+(Math.abs(dx)>.19?-Math.sign(dx):0)));
      choose(0,false);
      this.update=title=>{$('strong').textContent=title};
    }
    connectedCallback(){this.read()}
    attributeChangedCallback(){if(this.isConnected)this.read()}
    read(){
      const raw=this.getAttribute('studio')?.trim();
      this.update(raw || "Forma Office");
    }
  });
})();

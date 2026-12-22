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
  const tag='motion-file-fan';
  if (customElements.get(tag)) return;
  const template=document.createElement('template');
  template.innerHTML=`<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
    :host{display:block;width:min(100%,378px);container-type:inline-size;color-scheme:light;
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
    .panel{overflow:hidden;isolation:isolate}
    nav{height:71cqw;position:relative;display:grid;place-items:center;perspective:950px;touch-action:pan-y;user-select:none}
    nav button{width:32cqw;aspect-ratio: .752;background:white;position:absolute;padding:1.1cqw;border-radius:2.3cqw;
      box-shadow:0 0 0 1px #777f8c33,0 1cqw 2cqw -1cqw #2224,0 3cqw 6cqw -2cqw #201e1825;
      transform-origin:50% 85%;transition:transform .56s var(--spring),filter .3s;cursor:grab;touch-action:pan-y}
    nav[data-drag] button{transition:none;cursor:grabbing}
    nav button:first-child img{object-position:88% center}
    nav button img{width:100%;height:100%;object-fit:cover;border-radius:1.3cqw}
    nav button[aria-pressed=true]{z-index:3}
    nav button:not([aria-pressed=true]){filter:brightness(.955)}
    nav button:focus-visible,nav button:hover{filter:none}
    nav button:focus-visible{z-index:5}
    footer{margin:0 5cqw;padding:4.6cqw 0 4.9cqw;border-top:1px solid var(--line);gap:3cqw}
    footer>.doc{display:grid;place-items:center;width:11.6cqw;height:11.6cqw;color:#bd512b;background:#ffede4;border-radius:3cqw}
    .doc svg{width:6cqw;height:6cqw}
    span{display:block;line-height:1.35;flex:1;font-size:4.7cqw;font-weight:500;letter-spacing:0}footer strong{font-weight:inherit}
    small{display:block;font-size:3.5cqw;font-weight:400;color:#747578;letter-spacing:0;font-variant-numeric:tabular-nums}
    footer button{display:grid;place-items:center;width:clamp(34px,10cqw,42px);aspect-ratio:1;background:#f3f4f6;border-radius:50%;transition:.2s var(--ease)}
    footer button:hover{background:#eceef0}
    footer button:active{scale:.92}
    footer svg{transition:rotate .38s var(--spring)}
    [aria-expanded=false] svg{rotate:180deg}
    @media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important}}
  </style>
  <section class="panel">
    <nav><button type="button" aria-label="Orbit.pdf"><img alt="" draggable="false" src="media/mono.webp"></button><button type="button" aria-label="Index.pdf"><img alt="" draggable="false" src="media/amber.webp"></button><button type="button" aria-label="Tide.pdf"><img alt="" draggable="false" src="media/coast.webp"></button></nav>
    <footer class="row"><div class="doc"><svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2.75h8l5.75 5.7V19A2.25 2.25 0 0 1 17.5 21.25h-11A2.25 2.25 0 0 1 4.25 19V5A2.25 2.25 0 0 1 6.5 2.75ZM14 3v4.2a1.2 1.2 0 0 0 1.2 1.2H19M8.5 12.5h7M8.5 16h4"/></svg></div>
      <span aria-live="polite"><strong></strong><small></small></span>
      <button type="button" aria-expanded="true" aria-label="收拢文件"><svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></button>
    </footer>
  </section>`;
  customElements.define(tag,class extends HTMLElement {
    static observedAttributes=['selected'];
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
      const emit=detail=>this.dispatchEvent(new CustomEvent('file-select',{bubbles:true,composed:true,detail}));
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
      const stack=$('nav'),cards=all('nav button'),toggle=$('footer button');
      const sizes=['1.2 MB','2.6 MB','4.1 MB'];
      let current=1,opened=true;
      const render=(tilt=0,hover=-1)=>{
        cards.forEach((b,i)=>{
          const k=i-1,selected=i===current;
          const dx=opened?k*60+tilt*(selected?63:20):k*4;
          const dy=opened?(selected?-12:4)+(hover===i?-5:0):4;
          const rotation=opened?15*k+tilt*13:3.5*k;
          b.style.transform='translate('+dx+'%,'+dy+'%) rotate('+rotation+'deg) scale('+(selected?1.045:1)+')';
          b.setAttribute('aria-pressed',selected);
          b.inert=!opened&&!selected;
        });
      };
      const choose=(i,fire=true)=>{
        const prev=current;
        current=Math.min(2,Math.max(0,Math.round(i)));
        const name=cards[current].getAttribute('aria-label');
        render();
        $('strong').textContent=name;
        $('small').textContent='PDF · '+sizes[current];
        if(!reduced.matches&&prev!==current){
          $('span').getAnimations().forEach(a=>a.cancel());
          $('span').animate([{opacity:.24,translate:'0 4px'},{opacity:1,translate:'none'}],{duration:220,easing:'ease-out'});
        }
        if(fire)emit({index:current,name});
      };
      toggle.onclick=()=>{
        opened=!opened;
        toggle.setAttribute('aria-expanded',opened);
        toggle.setAttribute('aria-label',opened?'收拢文件':'展开文件');
        render();
      };
      cards.forEach((b,i)=>{
        b.onclick=()=>{if(!opened)toggle.click();choose(i)};
        b.onpointerenter=e=>{if(e.pointerType==='mouse'&&!stack.hasAttribute('data-drag')&&!reduced.matches)render(0,i)};
        b.onpointerleave=()=>{if(!stack.hasAttribute('data-drag'))render()};
        b.onkeydown=e=>{
          const step={ArrowLeft:-1,ArrowRight:1}[e.key];
          if(step){e.preventDefault();if(!opened)toggle.click();choose((current+step+3)%3);cards[current].focus()}
        };
      });
      swipe(stack,x=>{
        if(!opened)toggle.click();
        render(Math.tanh(x*1.8));
      },dx=>{
        if(Math.abs(dx)<.13)return render();
        choose((current+Math.sign(dx)+3)%3);
      });
      this.update=i=>choose(i,false);
    }
    connectedCallback(){this.read()}
    attributeChangedCallback(){if(this.isConnected)this.read()}
    read(){
      const raw=this.getAttribute('selected')?.trim();
      this.update(raw && Number.isFinite(+raw) ? +raw : 1);
    }
  });
})();

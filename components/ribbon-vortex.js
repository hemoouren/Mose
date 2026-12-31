// Mose · Ribbon Vortex · Lucide (ISC), Simple Icons (CC0), Lobe Icons (MIT) where used
(()=>{
 const tag='motion-ribbon-vortex';
 if(customElements.get(tag))return;
 customElements.define(tag,class extends HTMLElement {
 disconnectedCallback(){this.dispose?.()}
 connectedCallback(){
 this.dispose?.();
 const root=this.shadowRoot||this.attachShadow({mode:'open'});
 root.innerHTML="<style>:host{width:min(100%,372px)}:host{display:block;container-type:inline-size;color:#191a1e;color-scheme:light;font:500 15px/1.32 'Inter Tight',system-ui,sans-serif;letter-spacing:-.01em;--ease:cubic-bezier(.18,.78,.21,1);--pop:cubic-bezier(.18,1.37,.31,1);-webkit-tap-highlight-color:transparent}\n*,:before,:after{box-sizing:border-box}\n[hidden]{display:none!important}\nbutton,a,input{cursor:pointer;font:inherit;color:inherit;touch-action:manipulation}\nbutton,a{border:0;padding:0;background:none;transition:scale .28s var(--pop),background .24s;text-decoration:none}\nbutton:active{scale:.94}button:focus-visible,a:focus-visible{outline:2px solid #77b0ff;outline-offset:3px}\nbutton>*{pointer-events:none}img,svg{display:block;pointer-events:none;user-select:none}img{width:100%;height:100%;object-fit:cover}svg{width:1.3em;height:1.3em}\nmain{position:relative;display:grid;place-items:center;user-select:none;isolation:isolate}\n.row,.key,nav{display:flex;align-items:center;justify-content:center;gap:2.2cqw}\n.key,nav button{display:inline-flex;align-items:center;justify-content:center;gap:.45em;padding:.72em 1.1em;background:linear-gradient(#fff,#efefef);color:#24252a;border-radius:99px;box-shadow:0 2px 3px #12132321,0 0 0 1px #0a103011,inset 0 1px 1px white,inset 0 -2px 2px #0001}\n.card{border-radius:5cqw;box-shadow:0 14px 24px -14px #1e253535,0 2px 5px #1617290a,inset 0 0 0 1px #69718424;background:white;overflow:hidden}\nsmall{font-size:.8em;opacity:.62}\nh2,p{margin:0}h2{font-weight:550;line-height:1.1;letter-spacing:-.04em}\n@keyframes reveal{from{opacity:0;filter:blur(6px);transform:translateY(9px) scale(.95)}}\n@keyframes spin{to{rotate:360deg}}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important}}main{height:69cqw;perspective:1100px}article{position:relative;width:90%;height:56cqw}article img{border-radius:inherit}main{height:76cqw}article{height:67cqw;width:86%;background:#333;transform:rotate(-2deg)}article img{object-position:50% 38%}button{position:absolute;inset:0;overflow:hidden;text-align:left;background:linear-gradient(125deg,#fff,#fbfaf6 75%,#ebe9e4);padding:7cqw;border-radius:4cqw;box-shadow:0 10px 22px #1d1e281f,0 0 0 1px #76766529;transform:rotate(2.1deg);transform-origin:10% 0;display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;will-change:clip-path}\nbutton:before{content:\"\";position:absolute;left:3%;right:3%;bottom:22%;border-top:2px dashed #c7c3bd}b{font:600 6.8cqw/1.1 'Inter Tight',system-ui;letter-spacing:-.045em}p{font-size:4cqw;max-width:95%;overflow:hidden;max-height:3.98em;overflow-wrap:anywhere}small{font:500 2.5cqw monospace;letter-spacing:.11em}i{position:absolute;right:0;bottom:0;width:18%;aspect-ratio:1;background:linear-gradient(135deg,#d5d3cc,#fff 50%,transparent 51%);filter:drop-shadow(-2px -2px 3px #0002);transform-origin:bottom right}.open button{opacity:0;pointer-events:none}</style><main class=\"surface\"><article tabindex=\"0\" role=\"button\" aria-label=\"Restore cover\" class=\"card\"><img alt=\"\" draggable=\"false\" src=\"media/mono.webp\"><button><small>PROFILE　/　01</small><b></b><p></p><small>PEEL TO REVEAL　↗</small><i></i></button></article></main>";
 const $=s=>root.querySelector(s),all=s=>Array.from(root.querySelectorAll(s)),main=$('main');
 const defaults={"name":"Alex Chen","bio":"I design interfaces and make photographs. Currently based in Taipei.","photo":"media/mono.webp"};
 const attr=k=>this.getAttribute(k)??defaults[k],clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),wrap=(x,n)=>(x%n+n)%n;
 const emit=value=>this.dispatchEvent(new CustomEvent('change',{detail:{value},bubbles:true,composed:true}));
 const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches,clean=[],timers=new Set();
 this.dispose=()=>{clean.forEach(fn=>fn());timers.forEach(clearTimeout)};
 const later=(fn,t)=>{const key=setTimeout(()=>{timers.delete(key);fn()},t);timers.add(key);return key};
 const anim=(el,frames,ms=480,easing='cubic-bezier(.18,.84,.22,1)')=>el.animate(frames,{duration:reduced?1:ms,easing});
 const pos=(e,el=main)=>{const r=el.getBoundingClientRect();return [clamp((e.clientX-r.left)/r.width),clamp((e.clientY-r.top)/r.height)]};
 function loop(fn){let raf=0,active=false,prev=0;const tick=t=>{if(!active)return;const dt=Math.min(34,t-prev);prev=t;fn(reduced?0:t/1000,dt/16.67);raf=requestAnimationFrame(tick)};
 const watcher=new IntersectionObserver(([v])=>{active=v.isIntersecting;cancelAnimationFrame(raf);if(active)raf=requestAnimationFrame(tick)});watcher.observe(main);
 clean.push(()=>{active=false;watcher.disconnect();cancelAnimationFrame(raf)})}
 function drag(el,start,move,end){let p;
 el.style.touchAction='none';
 el.onpointerdown=e=>{if(!e.isPrimary||e.button!==0)return;p=e;el.setPointerCapture(e.pointerId);start?.(e)};
 el.onpointermove=e=>{if(p?.pointerId===e.pointerId)move(e.clientX-p.clientX,e.clientY-p.clientY,e)};
 el.onpointerup=el.onpointercancel=el.onlostpointercapture=e=>{if(p?.pointerId!==e.pointerId)return;let old=p;p=null;end(e.clientX-old.clientX,e.clientY-old.clientY,e)}}

 $('b').textContent=attr('name');$('p').textContent=attr('bio');$('img').src=attr('photo')
 const paper=$('button');let v=0;
 const peel=x=>{v=x;paper.style.clipPath='polygon(0 0,100% 0,100% '+(100-x*190)+'%,'+(100-x*190)+'% 100%,0 100%)';paper.style.transform='rotate('+(2-18*x)+'deg) translateY('+(-18*x)+'%) rotateX('+x*40+'deg)';$('i').style.scale=1+5*x}
 const toggle=open=>{paper.style.transition='all .68s var(--ease)';main.classList.toggle('open',open);peel(open?1:0);emit(open)}
 drag(paper,()=>paper.style.transition='none',(x,y)=>peel(clamp(-(x+y)/main.offsetWidth)),(x,y)=>toggle(v>.22||Math.hypot(x,y)<7))
 paper.onclick=e=>{e.stopPropagation();if(!e.detail)toggle(true)}
 $('article').onclick=()=>toggle(false);$('article').onkeydown=e=>{if(e.target===$('article')&&e.key==='Enter')toggle(false)}

 }
 });
})();
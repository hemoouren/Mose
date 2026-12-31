// Mose · Ink Register · Lucide (ISC), Simple Icons (CC0), Lobe Icons (MIT) where used
(()=>{
 const tag='motion-ink-register';
 if(customElements.get(tag))return;
 customElements.define(tag,class extends HTMLElement {
 disconnectedCallback(){this.dispose?.()}
 connectedCallback(){
 this.dispose?.();
 const root=this.shadowRoot||this.attachShadow({mode:'open'});
 root.innerHTML="<style>:host{width:min(100%,380px)}:host{display:block;container-type:inline-size;color:#191a1e;color-scheme:light;font:500 15px/1.32 'Inter Tight',system-ui,sans-serif;letter-spacing:-.01em;--ease:cubic-bezier(.18,.78,.21,1);--pop:cubic-bezier(.18,1.37,.31,1);-webkit-tap-highlight-color:transparent}\n*,:before,:after{box-sizing:border-box}\n[hidden]{display:none!important}\nbutton,a,input{cursor:pointer;font:inherit;color:inherit;touch-action:manipulation}\nbutton,a{border:0;padding:0;background:none;transition:scale .28s var(--pop),background .24s;text-decoration:none}\nbutton:active{scale:.94}button:focus-visible,a:focus-visible{outline:2px solid #77b0ff;outline-offset:3px}\nbutton>*{pointer-events:none}img,svg{display:block;pointer-events:none;user-select:none}img{width:100%;height:100%;object-fit:cover}svg{width:1.3em;height:1.3em}\nmain{position:relative;display:grid;place-items:center;user-select:none;isolation:isolate}\n.row,.key,nav{display:flex;align-items:center;justify-content:center;gap:2.2cqw}\n.key,nav button{display:inline-flex;align-items:center;justify-content:center;gap:.45em;padding:.72em 1.1em;background:linear-gradient(#fff,#efefef);color:#24252a;border-radius:99px;box-shadow:0 2px 3px #12132321,0 0 0 1px #0a103011,inset 0 1px 1px white,inset 0 -2px 2px #0001}\n.card{border-radius:5cqw;box-shadow:0 14px 24px -14px #1e253535,0 2px 5px #1617290a,inset 0 0 0 1px #69718424;background:white;overflow:hidden}\nsmall{font-size:.8em;opacity:.62}\nh2,p{margin:0}h2{font-weight:550;line-height:1.1;letter-spacing:-.04em}\n@keyframes reveal{from{opacity:0;filter:blur(6px);transform:translateY(9px) scale(.95)}}\n@keyframes spin{to{rotate:360deg}}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important}}main{height:92cqw;perspective:820px;mask-image:linear-gradient(transparent,#333 21% 79%,transparent)}button{position:absolute;width:58%;height:36cqw;padding:0;border-radius:1.8cqw;box-shadow:0 2px 5px #3333330d;will-change:transform}img{object-fit:cover;border-radius:inherit}</style><main class=\"surface\"><button aria-label=\"Photo 1\"><img alt=\"\" draggable=\"false\" src=\"media/amber.webp\"></button><button aria-label=\"Photo 2\"><img alt=\"\" draggable=\"false\" src=\"media/alpine.webp\"></button><button aria-label=\"Photo 3\"><img alt=\"\" draggable=\"false\" src=\"media/coast.webp\"></button><button aria-label=\"Photo 4\"><img alt=\"\" draggable=\"false\" src=\"media/cover.webp\"></button><button aria-label=\"Photo 5\"><img alt=\"\" draggable=\"false\" src=\"media/flower.webp\"></button><button aria-label=\"Photo 6\"><img alt=\"\" draggable=\"false\" src=\"media/pocket-grain.webp\"></button><button aria-label=\"Photo 7\"><img alt=\"\" draggable=\"false\" src=\"media/pocket-shore.webp\"></button><button aria-label=\"Photo 8\"><img alt=\"\" draggable=\"false\" src=\"media/pocket-peak.webp\"></button><button aria-label=\"Photo 9\"><img alt=\"\" draggable=\"false\" src=\"media/pocket-lake.webp\"></button></main>";
 const $=s=>root.querySelector(s),all=s=>Array.from(root.querySelectorAll(s)),main=$('main');
 const defaults={};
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

 let target=0,current=0,start=0;const list=all('button');
 function set(n){target=Math.round(n);emit(wrap(target,9))}
 let painted=false;set(0);loop(()=>{if(painted&&current===target)return;painted=true;current+=reduced?target-current:(target-current)*.17;if(Math.abs(current-target)<.0005)current=target;list.forEach((el,i)=>{let k=wrap(i-current+4.5,9)-4.5,a=k*.77;el.style.transform='translateY('+Math.sin(a)*44+'cqw) translateZ('+((Math.cos(a)-1)*40)+'cqw) rotateX('+(-a)+'rad)';el.style.opacity=clamp(1-Math.abs(k)*.4);el.style.zIndex=Math.round(10-Math.abs(k)*3);el.tabIndex=Math.abs(k)<.5?0:-1})})
 drag(main,()=>start=target,(x,y)=>target=start-y/main.clientWidth*4,(x,y,e)=>set(Math.abs(y)<5?start+Math.sign(pos(e)[1]-.5):target));let t=0;main.onwheel=e=>{e.preventDefault();if(e.timeStamp-t>165){set(target+Math.sign(e.deltaY));t=e.timeStamp}};main.onkeydown=e=>{if(['ArrowUp','ArrowDown','Enter'].includes(e.key)){e.preventDefault();set(target+(e.key==='ArrowUp'?-1:1))}}

 }
 });
})();
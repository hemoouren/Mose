// Mose · Issue Reader · Lucide (ISC), Simple Icons (CC0), Lobe Icons (MIT) where used
(()=>{
 const tag='motion-issue-reader';
 if(customElements.get(tag))return;
 customElements.define(tag,class extends HTMLElement {
 disconnectedCallback(){this.dispose?.()}
 connectedCallback(){
 this.dispose?.();
 const root=this.shadowRoot||this.attachShadow({mode:'open'});
 root.innerHTML="<style>:host{width:min(100%,420px)}:host{display:block;container-type:inline-size;color:#191a1e;color-scheme:light;font:500 15px/1.32 'Inter Tight',system-ui,sans-serif;letter-spacing:-.01em;--ease:cubic-bezier(.18,.78,.21,1);--pop:cubic-bezier(.18,1.37,.31,1);-webkit-tap-highlight-color:transparent}\n*,:before,:after{box-sizing:border-box}\n[hidden]{display:none!important}\nbutton,a,input{cursor:pointer;font:inherit;color:inherit;touch-action:manipulation}\nbutton,a{border:0;padding:0;background:none;transition:scale .28s var(--pop),background .24s;text-decoration:none}\nbutton:active{scale:.94}button:focus-visible,a:focus-visible{outline:2px solid #77b0ff;outline-offset:3px}\nbutton>*{pointer-events:none}img,svg{display:block;pointer-events:none;user-select:none}img{width:100%;height:100%;object-fit:cover}svg{width:1.3em;height:1.3em}\nmain{position:relative;display:grid;place-items:center;user-select:none;isolation:isolate}\n.row,.key,nav{display:flex;align-items:center;justify-content:center;gap:2.2cqw}\n.key,nav button{display:inline-flex;align-items:center;justify-content:center;gap:.45em;padding:.72em 1.1em;background:linear-gradient(#fff,#efefef);color:#24252a;border-radius:99px;box-shadow:0 2px 3px #12132321,0 0 0 1px #0a103011,inset 0 1px 1px white,inset 0 -2px 2px #0001}\n.card{border-radius:5cqw;box-shadow:0 14px 24px -14px #1e253535,0 2px 5px #1617290a,inset 0 0 0 1px #69718424;background:white;overflow:hidden}\nsmall{font-size:.8em;opacity:.62}\nh2,p{margin:0}h2{font-weight:550;line-height:1.1;letter-spacing:-.04em}\n@keyframes reveal{from{opacity:0;filter:blur(6px);transform:translateY(9px) scale(.95)}}\n@keyframes spin{to{rotate:360deg}}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important}}main{height:69cqw;perspective:1100px}article{position:relative;width:90%;height:56cqw}article img{border-radius:inherit}button.card{display:block;width:94%;height:59cqw;position:relative;perspective:950px}i{position:absolute;top:0;bottom:0;width:50%;background-size:200% 100%;left:0;transform-origin:0 50%;backface-visibility:hidden;pointer-events:none}i+i{left:50%;background-position:right;transform-origin:100% 50%}span{position:absolute;bottom:4cqw;left:5cqw;color:white;text-shadow:0 1px 3px #0009;font:4cqw monospace}</style><main class=\"surface\"><button class=\"card\" aria-label=\"Turn page\"><img alt=\"\" draggable=\"false\" src=\"media/alpine.webp\"><i hidden></i><i hidden></i><span hidden>01 / 06</span></button></main>";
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

 const photos=["media/mono.webp","media/sage.webp","media/amber.webp","media/alpine.webp","media/coast.webp","media/cover.webp"];let i=3,busy=false;
 const flip=dir=>{if(busy)return;busy=true;const old=$('img').src;i=wrap(i+dir,6);$('img').src=photos[i];$('span').textContent='0'+(wrap(i-3,6)+1)+' / 06';emit(i)
 all('i').forEach((el,j)=>{el.hidden=false;el.style.backgroundImage='url("'+old+'")';anim(el,[{transform:'rotateY(0)',filter:'brightness(1)'},{transform:'rotateY('+(j?1:-1)*97+'deg)',filter:'brightness(.48)'}],710).finished.then(()=>{el.hidden=true;busy=false})});anim($('img'),[{scale:1.18,filter:'brightness(.65)'},{scale:1,filter:'none'}],720)}
 drag($('button'),null,()=>{},x=>flip(x>16?-1:1));$('button').onclick=e=>{if(!e.detail)flip(1)}

 }
 });
})();
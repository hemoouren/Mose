// Mose · Time Roller · Lucide (ISC), Simple Icons (CC0), Lobe Icons (MIT) where used
(()=>{
 const tag='motion-time-roller';
 if(customElements.get(tag))return;
 customElements.define(tag,class extends HTMLElement {
 disconnectedCallback(){this.dispose?.()}
 connectedCallback(){
 this.dispose?.();
 const root=this.shadowRoot||this.attachShadow({mode:'open'});
 root.innerHTML="<style>:host{width:min(100%,342px)}:host{display:block;container-type:inline-size;color:#191a1e;color-scheme:light;font:500 15px/1.32 'Inter Tight',system-ui,sans-serif;letter-spacing:-.01em;--ease:cubic-bezier(.18,.78,.21,1);--pop:cubic-bezier(.18,1.37,.31,1);-webkit-tap-highlight-color:transparent}\n*,:before,:after{box-sizing:border-box}\n[hidden]{display:none!important}\nbutton,a,input{cursor:pointer;font:inherit;color:inherit;touch-action:manipulation}\nbutton,a{border:0;padding:0;background:none;transition:scale .28s var(--pop),background .24s;text-decoration:none}\nbutton:active{scale:.94}button:focus-visible,a:focus-visible{outline:2px solid #77b0ff;outline-offset:3px}\nbutton>*{pointer-events:none}img,svg{display:block;pointer-events:none;user-select:none}img{width:100%;height:100%;object-fit:cover}svg{width:1.3em;height:1.3em}\nmain{position:relative;display:grid;place-items:center;user-select:none;isolation:isolate}\n.row,.key,nav{display:flex;align-items:center;justify-content:center;gap:2.2cqw}\n.key,nav button{display:inline-flex;align-items:center;justify-content:center;gap:.45em;padding:.72em 1.1em;background:linear-gradient(#fff,#efefef);color:#24252a;border-radius:99px;box-shadow:0 2px 3px #12132321,0 0 0 1px #0a103011,inset 0 1px 1px white,inset 0 -2px 2px #0001}\n.card{border-radius:5cqw;box-shadow:0 14px 24px -14px #1e253535,0 2px 5px #1617290a,inset 0 0 0 1px #69718424;background:white;overflow:hidden}\nsmall{font-size:.8em;opacity:.62}\nh2,p{margin:0}h2{font-weight:550;line-height:1.1;letter-spacing:-.04em}\n@keyframes reveal{from{opacity:0;filter:blur(6px);transform:translateY(9px) scale(.95)}}\n@keyframes spin{to{rotate:360deg}}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important}}section{position:relative;display:flex;align-items:center;justify-content:space-between;width:86%;border-radius:99px;background:linear-gradient(#28282c,#17171a);padding:2.4cqw;box-shadow:inset 0 1px 1px #fff5,0 4px 14px #1112;color:white;transition:transform .42s var(--pop)}button{display:grid;place-items:center;aspect-ratio:1;width:18cqw;border-radius:50%;background:linear-gradient(#38383e,#242427);box-shadow:inset 0 1px 2px #fff3,0 2px 4px #0006;font-size:5cqw;touch-action:none}output{font-size:10cqw;letter-spacing:-.04em;font-variant-numeric:tabular-nums;transition:translate .43s var(--pop)}</style><main class=\"surface\"><section><button aria-label=\"Minus five minutes\"><svg aria-hidden=\"true\" class=\"lucide lucide-minus\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M5 12h14\" /> </svg></button><output></output><button aria-label=\"Plus five minutes\"><svg aria-hidden=\"true\" class=\"lucide lucide-plus\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M5 12h14\" /> <path d=\"M12 5v14\" /> </svg></button></section></main>";
 const $=s=>root.querySelector(s),all=s=>Array.from(root.querySelectorAll(s)),main=$('main');
 const defaults={"hour":"9","minute":"30"};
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

 let time=+attr('hour')*60+Number(attr('minute')),timer;function update(step){time=wrap(time+step*5,1440);$('output').textContent=[Math.floor(time/60),time%60].map(n=>String(n).padStart(2,'0')).join(':');if(step)emit({hour:Math.floor(time/60),minute:time%60})}update(0)
 main.oncontextmenu=e=>e.preventDefault();function stop(){clearTimeout(timer);$('section').style.transform='';$('output').style.translate=''}
 all('button').forEach((b,i)=>{const s=i?1:-1;b.onpointerdown=e=>{if(!e.isPrimary||e.button!==0)return;b.setPointerCapture(e.pointerId);$('section').style.transform='translateX('+s*3+'cqw) scaleX(1.07)';$('output').style.translate=s*6+'cqw 0';update(s);const tick=()=>{update(s);timer=later(tick,112)};timer=later(tick,380)};b.onpointercancel=b.onlostpointercapture=b.onpointerup=stop;b.onclick=e=>{if(!e.detail)update(s)}})

 }
 });
})();
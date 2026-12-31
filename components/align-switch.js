// Mose · Align Switch · Lucide (ISC), Simple Icons (CC0), Lobe Icons (MIT) where used
(()=>{
 const tag='motion-align-switch';
 if(customElements.get(tag))return;
 customElements.define(tag,class extends HTMLElement {
 disconnectedCallback(){this.dispose?.()}
 connectedCallback(){
 this.dispose?.();
 const root=this.shadowRoot||this.attachShadow({mode:'open'});
 root.innerHTML="<style>:host{width:min(100%,255px)}:host{display:block;container-type:inline-size;color:#191a1e;color-scheme:light;font:500 15px/1.32 'Inter Tight',system-ui,sans-serif;letter-spacing:-.01em;--ease:cubic-bezier(.18,.78,.21,1);--pop:cubic-bezier(.18,1.37,.31,1);-webkit-tap-highlight-color:transparent}\n*,:before,:after{box-sizing:border-box}\n[hidden]{display:none!important}\nbutton,a,input{cursor:pointer;font:inherit;color:inherit;touch-action:manipulation}\nbutton,a{border:0;padding:0;background:none;transition:scale .28s var(--pop),background .24s;text-decoration:none}\nbutton:active{scale:.94}button:focus-visible,a:focus-visible{outline:2px solid #77b0ff;outline-offset:3px}\nbutton>*{pointer-events:none}img,svg{display:block;pointer-events:none;user-select:none}img{width:100%;height:100%;object-fit:cover}svg{width:1.3em;height:1.3em}\nmain{position:relative;display:grid;place-items:center;user-select:none;isolation:isolate}\n.row,.key,nav{display:flex;align-items:center;justify-content:center;gap:2.2cqw}\n.key,nav button{display:inline-flex;align-items:center;justify-content:center;gap:.45em;padding:.72em 1.1em;background:linear-gradient(#fff,#efefef);color:#24252a;border-radius:99px;box-shadow:0 2px 3px #12132321,0 0 0 1px #0a103011,inset 0 1px 1px white,inset 0 -2px 2px #0001}\n.card{border-radius:5cqw;box-shadow:0 14px 24px -14px #1e253535,0 2px 5px #1617290a,inset 0 0 0 1px #69718424;background:white;overflow:hidden}\nsmall{font-size:.8em;opacity:.62}\nh2,p{margin:0}h2{font-weight:550;line-height:1.1;letter-spacing:-.04em}\n@keyframes reveal{from{opacity:0;filter:blur(6px);transform:translateY(9px) scale(.95)}}\n@keyframes spin{to{rotate:360deg}}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important}}main{background:radial-gradient(ellipse at 51% 55%,#9e267d,#e669aa 47%,#ffb6b1 75%,#fff5d6);box-shadow:inset 0 2px 9px #fff9,0 16px 26px -19px #b92a80;overflow:hidden;border-radius:25px}\nmain:before{content:\"\";position:absolute;inset:-55%;background:conic-gradient(#ffbd8144,#fe6683,#8027ae,#ffe7aa,#cb3087,#ffbd8144);filter:blur(24px);animation:spin 8s linear infinite;z-index:-1}main{display:flex;padding:7px;height:min(76px,30cqw);border-radius:26px}button{flex:1;display:grid;place-items:center;color:white;height:100%;font-size:min(19px,8cqw)}i{position:absolute;left:7px;top:7px;height:calc(100% - 14px);width:calc((100% - 14px)/3);background:#ffffff30;box-shadow:inset 0 1px 2px #fffc,inset 0 -1px 2px #fff6,0 4px 11px #61143945;border-radius:20px;pointer-events:none;transition:transform .42s var(--pop)}</style><main class=\"surface\"><i></i><button aria-label=\"text-align-start\"><svg aria-hidden=\"true\" class=\"lucide lucide-text-align-start\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M21 5H3\" /> <path d=\"M15 12H3\" /> <path d=\"M17 19H3\" /> </svg></button><button aria-label=\"text-align-center\"><svg aria-hidden=\"true\" class=\"lucide lucide-text-align-center\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M21 5H3\" /> <path d=\"M17 12H7\" /> <path d=\"M19 19H5\" /> </svg></button><button aria-label=\"text-align-end\"><svg aria-hidden=\"true\" class=\"lucide lucide-text-align-end\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M21 5H3\" /> <path d=\"M21 12H9\" /> <path d=\"M21 19H7\" /> </svg></button></main>";
 const $=s=>root.querySelector(s),all=s=>Array.from(root.querySelectorAll(s)),main=$('main');
 const defaults={"value":"left"};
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

 const names=['left','center','right'];let index;
 function set(i){index=wrap(i,3);$('i').style.transform='translateX('+100*index+'%)';all('button').forEach((el,j)=>el.setAttribute('aria-pressed',index===j))}
 set(Math.max(0,names.indexOf(attr('value'))))
 all('button').forEach((b,i)=>b.onclick=e=>{if(!e.detail){set(i);emit(names[i])}})
 const select=e=>set(Math.min(2,Math.floor(pos(e)[0]*3)))
 drag(main,select,(x,y,e)=>select(e),()=>emit(names[index]))
 main.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();set(index+(e.key==='ArrowLeft'?-1:1));emit(names[index])}}

 }
 });
})();
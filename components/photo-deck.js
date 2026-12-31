// Mose · Photo Deck · Lucide (ISC), Simple Icons (CC0), Lobe Icons (MIT) where used
(()=>{
 const tag='motion-photo-deck';
 if(customElements.get(tag))return;
 customElements.define(tag,class extends HTMLElement {
 disconnectedCallback(){this.dispose?.()}
 connectedCallback(){
 this.dispose?.();
 const root=this.shadowRoot||this.attachShadow({mode:'open'});
 root.innerHTML="<style>:host{width:min(100%,410px)}:host{display:block;container-type:inline-size;color:#191a1e;color-scheme:light;font:500 15px/1.32 'Inter Tight',system-ui,sans-serif;letter-spacing:-.01em;--ease:cubic-bezier(.18,.78,.21,1);--pop:cubic-bezier(.18,1.37,.31,1);-webkit-tap-highlight-color:transparent}\n*,:before,:after{box-sizing:border-box}\n[hidden]{display:none!important}\nbutton,a,input{cursor:pointer;font:inherit;color:inherit;touch-action:manipulation}\nbutton,a{border:0;padding:0;background:none;transition:scale .28s var(--pop),background .24s;text-decoration:none}\nbutton:active{scale:.94}button:focus-visible,a:focus-visible{outline:2px solid #77b0ff;outline-offset:3px}\nbutton>*{pointer-events:none}img,svg{display:block;pointer-events:none;user-select:none}img{width:100%;height:100%;object-fit:cover}svg{width:1.3em;height:1.3em}\nmain{position:relative;display:grid;place-items:center;user-select:none;isolation:isolate}\n.row,.key,nav{display:flex;align-items:center;justify-content:center;gap:2.2cqw}\n.key,nav button{display:inline-flex;align-items:center;justify-content:center;gap:.45em;padding:.72em 1.1em;background:linear-gradient(#fff,#efefef);color:#24252a;border-radius:99px;box-shadow:0 2px 3px #12132321,0 0 0 1px #0a103011,inset 0 1px 1px white,inset 0 -2px 2px #0001}\n.card{border-radius:5cqw;box-shadow:0 14px 24px -14px #1e253535,0 2px 5px #1617290a,inset 0 0 0 1px #69718424;background:white;overflow:hidden}\nsmall{font-size:.8em;opacity:.62}\nh2,p{margin:0}h2{font-weight:550;line-height:1.1;letter-spacing:-.04em}\n@keyframes reveal{from{opacity:0;filter:blur(6px);transform:translateY(9px) scale(.95)}}\n@keyframes spin{to{rotate:360deg}}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important}}main{gap:3cqw;padding:4cqw;background:#faf9f6;border-radius:5cqw;box-shadow:0 5px 20px #24262512}article{width:100%;height:52cqw;overflow:hidden;border-radius:3cqw;cursor:grab}aside{width:100%;display:flex;align-items:center;justify-content:space-between;font-size:4cqw}aside,nav{transition:opacity .32s,filter .35s}.moving :is(nav,aside){opacity:.06;filter:blur(5px)}nav button{width:10cqw;aspect-ratio:1;padding:0;border-radius:2cqw;overflow:hidden;opacity:.53;transition:opacity .3s,transform .44s var(--pop)}button.on{opacity:1;transform:scale(1.12);outline:2px solid white}</style><main class=\"surface\"><article tabindex=\"0\"><img alt=\"\" draggable=\"false\" src=\"media/sage.webp\"></article><aside><b></b><small></small></aside><nav></nav></main>";
 const $=s=>root.querySelector(s),all=s=>Array.from(root.querySelectorAll(s)),main=$('main');
 const defaults={"album":"Portraits","index":"1","images":""};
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

 let items;try{items=JSON.parse(attr('images'))}catch{}
 if(!Array.isArray(items)||items.length<2)items=["media/mono.webp","media/sage.webp","media/amber.webp","media/alpine.webp","media/coast.webp","media/cover.webp"].map((src,i)=>({src,title:['Monochrome','Sage','Amber','First light','Sardinia','Sunshine'][i],date:'Oct '+(14+i)+', 2026'}))
 let i=clamp(+attr('index'),0,items.length-1),timer;const im=$('article img')
 items.forEach((item,j)=>{const b=document.createElement('button');b.ariaLabel='Photo '+(j+1);b.append(new Image());b.firstChild.src=item.src;b.onclick=()=>set(j);$('nav').append(b)})
 function set(n){let dir=Math.sign(n-i);i=wrap(n,items.length);im.src=items[i].src;im.style.transform='';$('b').textContent=items[i].title||attr('album');$('small').textContent=items[i].date||(i+1)+' / '+items.length;all('button').forEach((b,j)=>b.classList.toggle('on',i===j));if(dir){main.classList.add('moving');anim(im,[{transform:'translateX('+dir*65+'%) scale(.92)',filter:'blur(7px)'},{transform:'none',filter:'none'}],550);clearTimeout(timer);timer=later(()=>main.classList.remove('moving'),250)}else main.classList.remove('moving');emit(i)}
 set(i);drag($('article'),()=>main.classList.add('moving'),x=>im.style.transform='translateX('+x+'px) rotate('+x*.035+'deg)',x=>set(i+(Math.abs(x)>20?-Math.sign(x):0)));$('article img').style.objectPosition='50% 33%';main.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft')set(i+(e.key==='ArrowRight'?1:-1))}

 }
 });
})();
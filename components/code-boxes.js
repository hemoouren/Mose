// Mose · Code Boxes · Lucide (ISC), Simple Icons (CC0), Lobe Icons (MIT) where used
(()=>{
 const tag='motion-code-boxes';
 if(customElements.get(tag))return;
 customElements.define(tag,class extends HTMLElement {
 disconnectedCallback(){this.dispose?.()}
 connectedCallback(){
 this.dispose?.();
 const root=this.shadowRoot||this.attachShadow({mode:'open'});
 root.innerHTML="<style>:host{width:min(100%,370px)}:host{display:block;container-type:inline-size;color:#191a1e;color-scheme:light;font:500 15px/1.32 'Inter Tight',system-ui,sans-serif;letter-spacing:-.01em;--ease:cubic-bezier(.18,.78,.21,1);--pop:cubic-bezier(.18,1.37,.31,1);-webkit-tap-highlight-color:transparent}\n*,:before,:after{box-sizing:border-box}\n[hidden]{display:none!important}\nbutton,a,input{cursor:pointer;font:inherit;color:inherit;touch-action:manipulation}\nbutton,a{border:0;padding:0;background:none;transition:scale .28s var(--pop),background .24s;text-decoration:none}\nbutton:active{scale:.94}button:focus-visible,a:focus-visible{outline:2px solid #77b0ff;outline-offset:3px}\nbutton>*{pointer-events:none}img,svg{display:block;pointer-events:none;user-select:none}img{width:100%;height:100%;object-fit:cover}svg{width:1.3em;height:1.3em}\nmain{position:relative;display:grid;place-items:center;user-select:none;isolation:isolate}\n.row,.key,nav{display:flex;align-items:center;justify-content:center;gap:2.2cqw}\n.key,nav button{display:inline-flex;align-items:center;justify-content:center;gap:.45em;padding:.72em 1.1em;background:linear-gradient(#fff,#efefef);color:#24252a;border-radius:99px;box-shadow:0 2px 3px #12132321,0 0 0 1px #0a103011,inset 0 1px 1px white,inset 0 -2px 2px #0001}\n.card{border-radius:5cqw;box-shadow:0 14px 24px -14px #1e253535,0 2px 5px #1617290a,inset 0 0 0 1px #69718424;background:white;overflow:hidden}\nsmall{font-size:.8em;opacity:.62}\nh2,p{margin:0}h2{font-weight:550;line-height:1.1;letter-spacing:-.04em}\n@keyframes reveal{from{opacity:0;filter:blur(6px);transform:translateY(9px) scale(.95)}}\n@keyframes spin{to{rotate:360deg}}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important}}output,.digit{font:650 10cqw/1 ui-monospace,monospace;letter-spacing:.025em;font-variant-numeric:tabular-nums;background:linear-gradient(110deg,#85898f 38%,#fafcff 48%,#8a8f95 58%) 110% 0/300% 100%;background-clip:text;color:transparent;animation:glint 3s ease infinite;mask:radial-gradient(circle,#000 56%,transparent 70%) 0 0/3px 3px}\n@keyframes glint{to{background-position:-40% 0}}main{gap:6cqw}section{position:relative;width:100%;display:flex;justify-content:center;align-items:center;height:16cqw;gap:1.6cqw}label{border-radius:3cqw;height:100%;flex:1;display:grid;place-items:center;background:#f4f4f3;box-shadow:inset 0 2px 4px #0001,0 1px white;transition:transform .38s var(--ease),opacity .27s}.digit{font-size:8cqw}input{position:absolute;inset:0;width:100%;opacity:0}section:focus-within .next{outline:2px solid #82878e}.busy label{transform:translateX(var(--move)) scale(.6);opacity:0}.busy .key{opacity:1;transform:none}.key{position:absolute;pointer-events:none;opacity:0;transform:scale(.5);transition:all .36s var(--pop);font-size:4cqw}.key svg{animation:spin .7s linear infinite}.wrong label{background:#ffe1e4;outline:1px solid #ee455f}.good .key{color:#07854c;background:#d5f9e9}small{font-size:3.35cqw}</style><main class=\"surface\"><section><input inputmode=\"numeric\" autocomplete=\"one-time-code\" aria-label=\"Verification code\"><span class=\"key\"></span></section><small></small></main>";
 const $=s=>root.querySelector(s),all=s=>Array.from(root.querySelectorAll(s)),main=$('main');
 const defaults={"length":"6"};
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

 const field=$('input'),n=clamp(Math.floor(+attr('length')),4,8),valid='12345678'.slice(0,n);let busy=false;
 for(let i=0;i<n;i++)field.insertAdjacentHTML('beforebegin','<label style="--move:'+((n-1)/2-i)*100+'%"><b class="digit"></b></label>')
 $('small').textContent='Demo code  ·  '+valid
 function paint(){all('label').forEach((l,j)=>{l.classList.toggle('next',j===field.value.length);const b=l.firstChild,c=field.value[j]||'0';b.style.opacity=j<field.value.length?1:.49;if(b.textContent!==c||b.dataset.filled!==String(j<field.value.length)){b.dataset.filled=String(j<field.value.length);b.textContent=c;anim(b,[{translate:'0 -50%',opacity:0},{translate:'0 0',opacity:1}],320)}})}
 paint();field.oninput=()=>{field.value=field.value.replace(/D/g,'').slice(0,n);paint();if(field.value.length!==n||busy)return;busy=true;field.readOnly=true;const ok=field.value===valid;$('.key').innerHTML="<svg aria-hidden=\"true\" class=\"lucide lucide-loader-circle\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M21 12a9 9 0 1 1-6.219-8.56\" /> </svg>"+' Checking';later(()=>main.className='surface busy',150);later(()=>{main.className=ok?'surface busy good':'surface wrong';$('.key').textContent='Verified';$('small').textContent=ok?'Complete':'Incorrect code';anim($('section'),ok?[{scale:.85},{scale:1.13},{scale:1}]:[{translate:'-6px'},{translate:'6px'},{translate:'-3px'},{translate:'0'}]);emit(ok);later(()=>{busy=false;field.readOnly=false;field.value='';main.className='surface';paint();$('small').textContent='Demo code  ·  '+valid},1200)},980)}

 }
 });
})();
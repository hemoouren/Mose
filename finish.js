// Shared control finish, also bundled with each standalone MCP response.
function moseSurface(root) {
  const sheet=new CSSStyleSheet();
  sheet.replaceSync(`
    :host,*,*::before,*::after{letter-spacing:0!important}
    :where(.panel,.card,article.ticket,.player,.sheet,.ticket,.paper-card,.album,.widget):not(button):not(svg) {
      border-radius:clamp(14px,5cqw,26px);
      outline:1px solid #7073851c;outline-offset:-1px;
      box-shadow:0 12px 26px -16px #19223940,0 2px 5px #1f263609,inset 0 1px 1px #ffffff33
    }
    button{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
    button:focus-visible{outline:2px solid #639bfa;outline-offset:3px}
    button[data-keycap] {
      border-radius:var(--key-radius,999px);
      box-shadow:inset 0 1px 1px #fff6,inset 0 -2px 3px #11132212,0 0 0 1px #1417260d,0 2px 4px #1318231c
    }
    button[data-keycap]:active{box-shadow:inset 0 2px 5px #14152429}
    @media(prefers-reduced-motion:no-preference){
      button:enabled:active{scale:.955}
      button[data-keycap]:hover{filter:brightness(1.035)}
    }
  `);
  root.adoptedStyleSheets=[...root.adoptedStyleSheets,sheet];
  const quiet=matchMedia('(prefers-reduced-motion:reduce)');
  const recent=new WeakMap();
  const continuous=!!root.host.matches('motion-color-pour,motion-season-split,motion-glass-star,motion-scroll-map,motion-tide-slider,motion-ion-trails,motion-project-estimate,motion-mineral-vein,motion-prism-curtain');
  let down=false;
  root.addEventListener('pointerdown',()=>down=true,true);
  for(const name of ['pointerup','pointercancel','lostpointercapture','pointerleave'])root.addEventListener(name,()=>down=false,true);
  const refresh=()=>{
    // These surfaces draw their own controls or need flush, unshadowed rows.
    if(root.host.matches('motion-drift-voice,motion-iris-lock,motion-flare-mesh,motion-glass-star,motion-tide-slider,motion-type-stretch,motion-track-lab,motion-dusk-dunes,motion-recipe-scale,motion-photo-light,motion-mail-lanes,motion-toast-stack,motion-prompt-console,motion-pattern-press,motion-comet-rating,motion-issue-reader,motion-poster-fold,motion-ink-register'))return;
    for(const el of root.querySelectorAll('button:not([data-keycap])')){
      if(!el.isConnected||el.closest('[hidden]')||el.matches('button[class~="card"],.spot,.unfold,.avatar,.ball,.orb,.folder,.agent,.metal,.stage,.surface,.on,button[role="tab"]'))continue;
      const s=getComputedStyle(el);
      if(s.backgroundColor==='rgba(0, 0, 0, 0)'&&s.backgroundImage==='none')continue;
      const height=el.offsetHeight;
      if(height>=24&&height<=66&&el.offsetWidth>=24&&s.position!=='absolute'&&parseFloat(s.borderRadius)>5)el.dataset.keycap='';
    }
  };
  queueMicrotask(refresh);
  const observer=new MutationObserver(records=>{
    if(quiet.matches||!root.host.isConnected)return;
    const now=performance.now();
    for(const rec of records){
      const el=rec.target.nodeType===3?rec.target.parentElement:rec.target;
      if(!el?.matches?.('b,small,em,span,p,strong,output,button,h1,h2,h3,label,figcaption,time')||el.childElementCount||el.textContent.length>76||!el.textContent.trim())continue;
      if(el.closest('[data-stable]'))continue;
      const prev=recent.get(el);
      if(prev?.text===el.textContent)continue;
      const numeric=/\d/.test(el.textContent);
      const item={text:el.textContent,at:now};
      recent.set(el,item);
      if(numeric&&(continuous||down||now-(prev?.at??-Infinity)<140)){
        prev?.effect?.cancel();
        continue;
      }
      if(prev?.effect?.playState==='running'){item.effect=prev.effect;continue}
      if(getComputedStyle(el).animationName!=='none'&&el.tagName!=='OUTPUT')continue;
      item.effect=el.animate([{opacity:.48,filter:'blur(3px)',translate:'0 .18em'},{opacity:1,filter:'blur(0px)',translate:'0 0'}],{duration:400,easing:'cubic-bezier(.2,.78,.26,1)'});
    }
  });
  observer.observe(root,{subtree:true,characterData:true,childList:true});
  return root;
}

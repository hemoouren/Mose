(() => {
  const tag = 'motion-issue-stack';
  if (customElements.get(tag)) return;

  class IssueStackControl extends HTMLElement {
    static observedAttributes = ["project"];
    constructor() {
      super();
      this.attachShadow({mode:'open'});
      // Focus stays on the control during drag. Only keyboard navigation needs a ring.
      const keyboard = () => this.removeAttribute('data-mk-pointer');
      this.addEventListener('pointerdown', () => {
        this.setAttribute('data-mk-pointer', '');
      }, true);
      this.addEventListener('keydown', event => {
        if (/^(Tab|Arrow|Home|End|Page)/.test(event.key)) keyboard();
      }, true);
      this.addEventListener('blur', keyboard);
    }
    connectedCallback() { this.mount(); }
    disconnectedCallback() { this.release?.(); }
    attributeChangedCallback(_,previous,next) {
      if (this.isConnected && previous!==next) this.mount();
    }
    mount() {
      this.release?.();
      const root=this.shadowRoot;
      root.innerHTML=`<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
        :host{display:block;width:min(348px,100%);container-type:inline-size;font:400 15px/1.38 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",system-ui,sans-serif;letter-spacing:0;font-optical-sizing:auto;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums;color:#20211f;color-scheme:light;text-align:left}
        *{box-sizing:border-box}
        button,input{font:inherit;letter-spacing:inherit;color:inherit}
        button{border:0;background:none;cursor:pointer;padding:0;display:inline-flex;align-items:center;justify-content:center;gap:8px;transition:scale .24s cubic-bezier(.17,.84,.32,1.15),transform .28s cubic-bezier(.2,1.14,.4,1),color .17s,background-color .2s,box-shadow .2s;touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none}
        button:active:not(:disabled){scale:.965;transition-duration:.085s}button:disabled{opacity:.45;cursor:default}
        :focus-visible{outline:2px solid #3869b8;outline-offset:3px}
        svg{display:block;flex:none}
        b{font-weight:500}
        strong{font-weight:500;letter-spacing:0}
        [hidden]{display:none!important}
        .wrap{display:grid;place-items:center}
        .row{display:flex;align-items:center;gap:10px}
        .between{display:flex;align-items:center;justify-content:space-between;gap:10px}
        .paper{background:#fff;border:1px solid #777f8c33;box-shadow:0 2px 3px #191d1604;border-radius:21px;padding:22px}
        .sub{font-size:12px;letter-spacing:0;font-weight:400;color:#72746f}
        @keyframes lift{from{opacity:.12;transform:translateY(4px) scale(.985)}to{opacity:1;transform:none}}

        main{padding:18px 10px}
        section{position:relative;height:182px}
        article{position:absolute;inset:0;background:#fff;border-radius:21px;box-shadow:0 1px 3px #211d1208;border:1px solid #69738233;padding:22px;transform:translateY(calc(var(--d)*-9px)) rotate(calc(var(--d)*-3deg)) scale(calc(1 - var(--d)*.05));transition:transform .36s cubic-bezier(.2,.77,.22,1)}
        small{font:12px ui-monospace,monospace}
        b{padding:6px 10px;border-radius:15px;background:#ffeecc;color:#a04311;font-size:12px}
        h3{font-size:21px;font-weight:500;letter-spacing:0;line-height:1.18;margin:16px 0 14px}
        footer{margin-top:20px}
        button{background:#f9f9f7;color:#362d24;padding:12px 16px;border-radius:15px;flex:1;font-size:14px}
        button:first-child{background:#242520;color:#fff}
        button:last-child{flex:0;padding:12px}
        .end{height:100%;border-radius:20px;background:#eeeeec}
        small{color:#777974}button{border:1px solid #777f8c33}button:last-child{background:#fff}button svg{width:18px}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
      </style>
      <main><section><div class="end wrap">All clear <svg data-icon="Tick" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"> <path d="M20 6 9 17l-5-5" /> </svg></div></section><footer class="row"><button>Keep</button><button>Archive</button><button aria-label="Undo"><svg data-icon="Refresh" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"> <path d="M9 14 4 9l5-5" /> <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11" /> </svg></button></footer></main>`;
      const $=selector=>root.querySelector(selector);
      const $$=selector=>Array.from(root.querySelectorAll(selector));
      const attr=(key,fallback)=>this.getAttribute(key)??fallback;
      const num=(key,fallback,min,max)=>{
        const n=Number(attr(key,fallback));
        return Number.isFinite(n)?Math.min(max,Math.max(min,n)):fallback;
      };
      const emit=detail=>this.dispatchEvent(new CustomEvent('issue-action',{detail,bubbles:true,composed:true}));
      const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
      const cleanup=[];
      this.release=()=>cleanup.splice(0).forEach(fn=>fn());
      const data=[['Fix search on smaller screens','Urgent','Search'],['Reduce checkout friction','High','Payments'],['Rename draft filters','Low','Editor']];
      const queue=data.map(([title,priority,tag],i)=>{
       const el=document.createElement('article'),id=attr('project','MK')+'-'+(342-i);
       el.innerHTML=`<header class="between"><small></small><b>${priority}</b></header><h3>${title}</h3><div class="sub">${tag} · Design</div>`;
       el.querySelector('small').textContent=id;
       $('section').append(el);return {el,id};
      });
      let pos=0;
      const controls=$$('button');
      function draw(){
       queue.forEach(({el},i)=>{
        el.hidden=i<pos;el.inert=i!==pos;el.style.zIndex=3-i;el.style.setProperty('--d',i-pos);
       });
       controls[2].disabled=!pos;controls[0].disabled=controls[1].disabled=pos===queue.length;
      }
      controls.forEach((b,i)=>b.onclick=()=>{
       const undo=i===2,{el,id}=queue[undo?--pos:pos++];
       if(!undo&&!reduced){
        const ghost=el.cloneNode(true);ghost.inert=true;ghost.style.pointerEvents='none';$('section').append(ghost);
        ghost.animate([{transform:'none',opacity:1},{transform:`translateX(${i?1:-1}5%) rotate(${i?1:-1}0deg)`,opacity:0}],{duration:290,easing:'ease-out'}).onfinish=()=>ghost.remove();
       }
       draw();
       if(undo&&!reduced)el.animate([{opacity:.3,translate:'0 -9px',rotate:'-4deg'},{opacity:1,translate:'0 0',rotate:'0deg'}],{duration:270,easing:'cubic-bezier(.24,.8,.4,1)'});
       emit({id,action:['keep','archive','undo'][i]});
      });
      draw();
    }
  }
  customElements.define(tag,IssueStackControl);
})();

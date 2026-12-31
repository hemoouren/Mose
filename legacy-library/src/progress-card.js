(() => {
  const tag='motion-progress-card';
  if(customElements.get(tag))return;
  const images=['media/cover.webp','media/coast.webp','media/alpine.webp'];
  class ProgressCard extends HTMLElement {
    static observedAttributes=['value','label'];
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
      root.innerHTML=`<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
        :host{display:block;max-width:100%;container-type:inline-size;color-scheme:light;color:#202120;font:400 15px/1.35 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",sans-serif;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums;letter-spacing:0;text-align:left;--ease:cubic-bezier(.21,.8,.23,1)}
        :host([hidden]),[hidden]{display:none!important}
        *,*::before,*::after{box-sizing:border-box}
        button,input{font:inherit;letter-spacing:inherit;color:inherit;appearance:none;-webkit-appearance:none;border:none;margin:0;padding:0;background:transparent;cursor:pointer;-webkit-tap-highlight-color:transparent}
        button{touch-action:manipulation;transition:transform .22s var(--ease),background-color .18s,color .18s}
        button:disabled{cursor:default}
        button:focus-visible,input:focus-visible{outline:2px solid #3869b8;outline-offset:2px}
        svg{display:block;flex:none}
        :host{width:min(100%,400px)}
        section{padding:5.5cqw;border-radius:5.8cqw;background:white;border:1px solid #777f8c33}
        header{display:flex;align-items:center;gap:2.2cqw;letter-spacing:0;font-size:clamp(14px,4.2cqw,17px)}
        img{width:9cqw;height:10cqw;object-fit:cover;border-radius:2.4cqw;border:1.6px solid #fff3;transition:rotate .28s var(--ease)}
        img:first-child{rotate:-8deg}img:nth-child(2){z-index:1}img:last-of-type{z-index:2}img+img{margin-left:-6.6cqw}img:last-of-type{rotate:8deg}
        section:hover img:first-child{rotate:-13deg}section:hover img:last-of-type{rotate:13deg}
        span{font-weight:500;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
        output{font-variant-numeric:tabular-nums;min-width:4.6ch;text-align:right;color:#71726e;font-size:clamp(12px,3.6cqw,15px);letter-spacing:0}
        button{width:clamp(30px,8.5cqw,36px);aspect-ratio:1;background:#f4f4f2;color:#3b3c39;border-radius:50%;display:grid;place-items:center}
        button:hover{background:#eaebef}
        button:active{transform:scale(.91)}
        svg{width:48%;stroke:currentColor;stroke-width:2;fill:none;stroke-linecap:round;stroke-linejoin:round}
        .rail{margin-top:4.6cqw;height:5px;background:#ebedf0;border-radius:30px;overflow:hidden}
        i{height:100%;border-radius:inherit;display:block;background:#272825;transition:background .22s}
        [data-state=complete] i{background:#278559}[data-state=complete] output{color:#237351}
        [data-state=cancel] i,[data-state=pause] i{background:#9b9d95}

        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
      </style>
      <section><header><img alt=""><img alt=""><img alt=""><span></span><output aria-live="off"></output>
        <button></button><button aria-label="取消" title="取消"><svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
      </header><div class="rail" role="progressbar" aria-label="进度"><i></i></div></section>`;
      this.ui=root.querySelector('section');
      root.querySelectorAll('img').forEach((img,i)=>img.src=images[i]);
      [this.toggle,this.stop]=root.querySelectorAll('button');
      this.toggle.onclick=()=>{
        if(['complete','cancel'].includes(this.mode))this.value=0;
        this.change(this.mode==='run'?'pause':'run');
      };
      this.stop.onclick=()=>this.change('cancel');
      this.value=0;
    }
    connectedCallback(){this.init()}
    attributeChangedCallback(){if(this.isConnected)this.init()}
    init(){
      this.value=Math.max(0,Math.min(100,Number(this.getAttribute('value')??32)||0));
      this.change(this.value===100?'complete':this.hasAttribute('value')?'pause':'run',false);
    }
    change(mode,emit=true){
      cancelAnimationFrame(this.frame);
      this.mode=this.ui.dataset.state=mode;
      const action={run:'暂停',pause:'继续',complete:'重新开始',cancel:'重新开始'}[mode];
      this.toggle.title=action;
      this.toggle.setAttribute('aria-label',action);
      const path=mode==='run'?'M8 5V19M16 5V19':mode==='pause'?'M6 4L19 12 6 20Z':'M4 10a8 8 0 1 1 2 8M4 4v6h6';
      this.toggle.innerHTML=`<svg viewBox="0 0 24 24"><path d="${path}"/></svg>`;
      this.stop.disabled=['cancel','complete'].includes(mode);
      this.stop.style.display=this.stop.disabled?'none':'';
      this.ui.querySelector('span').textContent={run:this.getAttribute('label')||'Uploading',pause:'Paused',complete:'Complete',cancel:'Cancelled'}[mode];
      if(emit&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
        this.ui.querySelector('span').animate([{opacity:.2,translate:'0 4px'},{opacity:1,translate:'0 0'}],{duration:230,easing:'ease-out'});
        this.toggle.firstChild.animate([{opacity:.3,scale:.7},{opacity:1,scale:1}],{duration:200,easing:'ease-out'});
      }
      this.render();
      if(mode==='run'){
        const start=performance.now(), from=this.value;
        const duration=Math.max(500,Number(this.getAttribute('duration'))||8400);
        const advance=now=>{
          this.value=Math.min(100,from+Math.max(0,now-start)*100/duration);
          this.render();
          if(this.value<100)this.frame=requestAnimationFrame(advance);
          else this.change('complete');
        };
        this.frame=requestAnimationFrame(advance);
      }
      if(emit)this.dispatchEvent(new CustomEvent('progress-state',{detail:{state:mode,value:this.value},bubbles:true,composed:true}));
    }
    render(){
      const whole=Math.floor(this.value),out=this.ui.querySelector('output');
      if(this.lastWhole!==whole){
        const enteredDecade=this.lastWhole!=null&&Math.floor(this.lastWhole/10)!==Math.floor(whole/10);
        out.textContent=whole+'%';
        this.ui.querySelector('.rail').setAttribute('aria-valuenow',whole);
        if(enteredDecade&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
          out.animate([{opacity:.67,translate:'0 2px'},{opacity:1,translate:'0 0'}],{duration:185,easing:'ease-out'});
        }
        this.lastWhole=whole;
      }
      this.ui.querySelector('i').style.width=this.value+'%';
    }
    disconnectedCallback(){cancelAnimationFrame(this.frame)}
  }
  customElements.define(tag,ProgressCard);
})();

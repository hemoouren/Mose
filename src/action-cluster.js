(() => {
  const tag='motion-action-cluster';
  if(customElements.get(tag))return;
  class ActionCluster extends HTMLElement {
    static observedAttributes=['label'];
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
        :host{display:block;width:min(580px,100%);container-type:inline-size}
        .grid{margin:auto;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:10px;--control-surface:#fbfbfb;--control-edge:transparent;--control-muted:#969696;font:430 17px/1.32 "Inter Tight",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;letter-spacing:0}
        .grid>*,.row>*{animation:pop .39s cubic-bezier(.2,1.12,.37,1) backwards;animation-delay:calc(.037s * var(--order))}
        .row{display:flex;align-items:center;justify-content:center;gap:10px;width:100%}
        motion-search-field{width:180px}motion-filter-chip{position:relative;z-index:8}
        motion-live-status{max-width:30%}motion-upload-button{max-width:31%}
        button{display:flex;align-items:center;justify-content:center;border:1px solid #777f8c33;border-radius:99px;gap:10px;transition:background .21s,color .21s;
          font:inherit;height:56px;padding:0 20px;background:white;color:#333;cursor:pointer;white-space:nowrap}
        button i{box-sizing:border-box;width:18px;aspect-ratio:1;border-radius:50%;border:2px dashed;animation:spin 4s linear infinite}
        button[aria-pressed=true]{color:white;background:#333}
        button[aria-pressed=true] i{animation:none;border:none}
        button[aria-pressed=true] i:after{content:'';display:block;margin:2px auto 0;width:7px;height:12px;border:solid currentColor;border-width:0 2px 2px 0;rotate:45deg}
        @keyframes pop{from{scale:.92;opacity:0;translate:0 8px}}
        @keyframes spin{to{rotate:360deg}}
        @container(max-width:565px){.row{display:contents}.grid{gap:10px}.grid *{max-width:100%}}
        @container(max-width:510px){.grid{zoom:.84}}
        @container(max-width:392px){.grid{zoom:.76;gap:8px}}
        @container(max-width:284px){.grid{zoom:.70}}
        @media(prefers-reduced-motion:reduce){*{animation:none!important}}

        :host{font-family:"Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;font-optical-sizing:auto;font-kerning:normal;font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent;text-rendering:optimizeLegibility}
        :where(button,input,select,textarea){font-family:inherit;font-variant-numeric:inherit}
        :where(button,[role=button],input):focus-visible{outline:2px solid #3869b8;outline-offset:3px}

        @media(hover:hover) and (prefers-reduced-motion:no-preference){
          button:not(:disabled):hover{filter:brightness(1.045)}
          button:not(:disabled):active{filter:brightness(.94)}
        }
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition-duration:0s!important;animation-duration:.001ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}
    button{font-variant-numeric:tabular-nums;min-width:155px}motion-ai-button{max-width:175px}motion-avatar-chip{max-width:35%}@container(max-width:565px){motion-avatar-chip{max-width:100%}}
      </style><div class="grid">
       <div class="row"><motion-filter-chip></motion-filter-chip><motion-avatar-chip></motion-avatar-chip><motion-upload-button></motion-upload-button></div>
       <div class="row"><motion-live-status></motion-live-status><motion-ai-button></motion-ai-button><motion-align-switch></motion-align-switch></div>
       <div class="row"><motion-like-counter></motion-like-counter><button aria-pressed="false"><i></i><span>In progress</span></button><motion-search-field></motion-search-field></div>
      </div>`;
      root.querySelectorAll('.row>*').forEach((el,i)=>el.style.setProperty('--order',[2,5,4,3,0,1,7,6,8][i]));
      const btn=root.querySelector('button');
      btn.onclick=()=>{
        const done=btn.getAttribute('aria-pressed')==='false';
        btn.setAttribute('aria-pressed',String(done));
        btn.lastChild.textContent=done?'Success':'In progress';
        if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
          btn.lastChild.getAnimations().forEach(a=>a.cancel());
          btn.lastChild.animate([{opacity:.3,translate:'0 3px'},{opacity:1,translate:'0 0'}],{duration:220,easing:'ease-out'});
        }
        this.dispatchEvent(new CustomEvent('state-toggle',{detail:{done},bubbles:true,composed:true}));
      };
    }
    attributeChangedCallback(){
      this.shadowRoot.querySelector('motion-ai-button').setAttribute('label',this.getAttribute('label')||'Ask AI');
    }
  }
  customElements.define(tag,ActionCluster);
})();

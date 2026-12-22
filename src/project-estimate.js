(() => {
  const tag = 'motion-project-estimate'
  if (customElements.get(tag)) return
  const template = document.createElement('template')
  template.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
    :host {display:inline-block;vertical-align:middle;max-width:100%;width:370px;container-type:inline-size;text-align:left;color-scheme:light}
    :host([hidden]),[hidden] {display:none!important}
    *,*::before,*::after {box-sizing:border-box}
    .panel {display:block;position:relative;isolation:isolate;overflow:hidden;background:#fff;color:#1c1c1d;padding:6cqw;border-radius:7cqw;box-shadow:inset 0 0 0 1px #777f8c33;font:400 clamp(12px,4cqw,16px)/1.4 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",sans-serif;font-variant-numeric:tabular-nums;font-kerning:normal;-webkit-font-smoothing:antialiased;letter-spacing:0;-webkit-tap-highlight-color:transparent}
    button,input,select {font:inherit;font-variant-numeric:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0;cursor:pointer;touch-action:manipulation}
    button {border:0;background:none;display:inline-flex;justify-content:center;align-items:center;gap:1.5cqw;border-radius:100px;transition:scale .18s ease-out,transform .28s cubic-bezier(.2,.8,.2,1),background-color .22s,color .22s,filter .18s}
    @media(hover:hover) {button:hover:not(:disabled) {filter:brightness(.966)}}
    button:active:not(:disabled) {scale:.965;transition-duration:90ms}
    button:disabled {opacity:.42;cursor:default}
    button:focus-visible,input:focus-visible,select:focus-visible {outline:2px solid #3869b8;outline-offset:2px}
    svg {display:block;flex-shrink:0}
    b,strong {font-weight:500}
    .row {display:flex;align-items:center;justify-content:space-between;gap:2cqw}
    .mono {font:400 clamp(10px,3.1cqw,13px)/1.3 ui-monospace,Menlo,monospace;letter-spacing:0;text-transform:uppercase}
    .title {overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    small {font-size:.86em;opacity:.68;letter-spacing:0}
    .panel{background:#212220;color:white}
    main{margin:6cqw 0}
    figure{width:29cqw;aspect-ratio:1;display:grid;place-items:center;margin:0;border-radius:50%}
    figure b{background:#212220;border-radius:50%;display:grid;place-content:center;width:82%;height:82%}
    output{font-size:8cqw;letter-spacing:0}
    button{border-radius:0;border-top:1px solid #fff3;padding:3.6cqw 0;width:100%}
    i{width:17px;height:17px;border:1px solid color-mix(in srgb, var(--c) 20%, transparent);border-radius:5px}
    [aria-pressed=true] i{background:var(--c)}
    span{margin-right:auto}
    i{transition:background-color .23s,scale .25s}[aria-pressed=true] i{scale:.93}button{gap:3cqw;color:#fff9}button span{color:#fff}figure b{font-weight:400}output{font-weight:400;letter-spacing:0}
    @media (prefers-reduced-motion:reduce) {*,*::before,*::after {animation:none!important;transition:none!important}}
  </style>
  <section class="panel">
    <header class="mono">Project estimate</header><main class="row"><figure><b></b></figure><output></output></main><button type="button" class="row" aria-pressed="true"><i style="--c:#f77949"></i><span>Research</span>3 days</button><button type="button" class="row" aria-pressed="true"><i style="--c:#f8d789"></i><span>Visual identity</span>8 days</button><button type="button" class="row" aria-pressed="false"><i style="--c:#afd9bc"></i><span>Web design</span>12 days</button>
  </section>`

  customElements.define(tag, class extends HTMLElement {
    static observedAttributes = ['daily']

    constructor() {
      super()
      this.attachShadow({ mode: 'open' })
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

    connectedCallback() { this.render() }
    disconnectedCallback() { this.cleanup?.() }
    attributeChangedCallback() { if (this.isConnected) this.render() }

    render() {
      this.cleanup?.()
      const root = this.shadowRoot
      root.replaceChildren(template.content.cloneNode(true))
      const $ = selector => root.querySelector(selector)
      const $$ = selector => Array.from(root.querySelectorAll(selector))
      const raw = this.getAttribute('daily')?.trim()
      const initial = raw && Number.isFinite(+raw) ? +raw : 450

      // Keep the value readable during rapid changes. Only animate changed digits.
      const setDigits=(node,text)=>{
        if (node.textContent===text) return
        const old=node.textContent
        if (!old || matchMedia('(prefers-reduced-motion: reduce)').matches) {
          node.textContent=text
          return
        }
        const chars=Array.from(text,(ch,i)=>{
          const cell=document.createElement('span')
          cell.style.display='inline-block'
          cell.textContent=ch
          return cell
        })
        node.replaceChildren(...chars)
        const dy=parseFloat(text.replace(/[^0-9.-]/g,''))<parseFloat(old.replace(/[^0-9.-]/g,''))?-1:1
        chars.forEach((cell,i)=>{
          if (old[old.length-text.length+i]===text[i]) return
          cell.animate([{opacity:.2,translate:'0 '+dy*.28+'em'},{opacity:1,translate:'0 0'}],{
            duration:250,delay:i*9,easing:'cubic-bezier(.2,.78,.22,1)',fill:'backwards'
          })
        })
      }
      const emit = detail => this.dispatchEvent(new CustomEvent('estimate-change', {
        bubbles: true, composed: true, detail
      }))
      const flash = (node, y=5, delay=0) => {
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
        node.getAnimations().filter(a=>a.id==='reveal').forEach(a=>a.cancel())
        node.animate([{opacity:.24,translate:'0 '+y+'px'}, {opacity:1,translate:'0 0'}],
          {id:'reveal',duration:310,delay,fill:'backwards',easing:'cubic-bezier(.2,.78,.22,1)'})
      }

      const list=$$('button')
      function draw(notify){
        const services=[]
        const durations=list.map((el,i)=>{
          if(el.getAttribute('aria-pressed')==='false')return 0
          services.push(el.querySelector('span').textContent)
          return [3,8,12][i]
        })
        const days=durations.reduce((a,b)=>a+b),a=100*durations[0]/(days||1),b=a+100*durations[1]/(days||1)
        const budget=+(days*Math.min(9999,Math.max(1,initial))).toFixed(2)
        $('figure').style.background=days?'conic-gradient(#f77949 0 '+a+'%,#f8d789 0 '+b+'%,#afd9bc 0)':'#444'
        $('figure b').textContent=days+' d'
        setDigits($('output'),'$'+budget.toLocaleString('en-US'))
        if(notify)flash($('figure b'),4)
        if(notify)emit({services,days,budget})
      }
      list.forEach(el=>el.onclick=()=>{el.setAttribute('aria-pressed',el.getAttribute('aria-pressed')!=='true');draw(true)})
      draw(false)
    }
  })
})()

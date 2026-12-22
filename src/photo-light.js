(() => {
  const tag = 'motion-photo-light'
  if (customElements.get(tag)) return
  const template = document.createElement('template')
  template.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
    :host {display:inline-block;vertical-align:middle;max-width:100%;width:410px;container-type:inline-size;text-align:left;color-scheme:light}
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
    input[type=range] {width:100%;accent-color:var(--accent,#18181a);min-height:30px;display:block}
    .panel{background:#252421;color:#fff;padding:3cqw;--accent:#b6c8ff}
    button{position:relative;border-radius:4cqw;width:100%;height:56cqw;background:50% 32%/cover url("media/cap.webp");touch-action:none;cursor:crosshair}
    button:before{content:"";position:absolute;inset:0;background:radial-gradient(circle at var(--x) var(--y),#fff0bf77,transparent 24%,#1e1020d9 72%);border-radius:inherit;opacity:var(--alpha);transition:opacity .1s}
    button svg{position:absolute;left:var(--x);top:var(--y);translate:-50% -50%;filter:drop-shadow(0 1px 1px #0008);transition:top .07s,left .07s,scale .3s}
    footer{margin:4cqw 2cqw 0}
    input[type=range]{--rail:#53524d;--ink:var(--accent,currentColor);appearance:none;background:none;touch-action:pan-y}
    input[type=range]::-webkit-slider-runnable-track{height:4px;background:linear-gradient(to right,var(--ink) 0 var(--pos),var(--rail) var(--pos));border-radius:8px}
    input[type=range]::-moz-range-track{height:4px;background:linear-gradient(to right,var(--ink) 0 var(--pos),var(--rail) var(--pos));border-radius:8px}
    input[type=range]::-webkit-slider-thumb{appearance:none;width:14px;height:14px;border-radius:50%;background:var(--ink);margin-top:-5px;transition:scale .18s}
    input[type=range]::-moz-range-thumb{border:0;width:14px;height:14px;border-radius:50%;background:var(--ink);transition:scale .18s}
    input[type=range]:is(:hover,:active)::-webkit-slider-thumb{scale:1.16}
    input[type=range]:is(:hover,:active)::-moz-range-thumb{scale:1.16}
    button:active svg{scale:1.16}footer{font-size:.92em}output{opacity:.78}
    @media (prefers-reduced-motion:reduce) {*,*::before,*::after {animation:none!important;transition:none!important}}
  </style>
  <section class="panel">
    <button type="button" aria-label="Move light with arrow keys"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="22" x2="18" y1="12" y2="12"/><line x1="6" x2="2" y1="12" y2="12"/><line x1="12" x2="12" y1="6" y2="2"/><line x1="12" x2="12" y1="22" y2="18"/></svg></button>
    <footer><header class="row">Light intensity <output></output></header><input type="range" aria-label="Light intensity" min="0" max="100" value="50"></footer>
  </section>`

  customElements.define(tag, class extends HTMLElement {
    static observedAttributes = ['power']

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
      const raw = this.getAttribute('power')?.trim()
      const initial = raw && Number.isFinite(+raw) ? +raw : 78

      const emit = detail => this.dispatchEvent(new CustomEvent('light-change', {
        bubbles: true, composed: true, detail
      }))

      const el=$('button'),range=$('input')
      let x=42,y=40
      range.value=initial
      function draw(notify=true){
        x=Math.max(0,Math.min(100,Math.round(x)))
        y=Math.max(0,Math.min(100,Math.round(y)))
        const power=+range.value
        el.style.setProperty('--x',x+'%');el.style.setProperty('--y',y+'%')
        el.style.setProperty('--alpha',power/100)
        $('output').textContent=power+'%'
        if(notify)emit({x,y,power})
      }
      el.onpointerdown=el.onpointermove=e=>{
        if(e.type==='pointermove'&&!e.buttons)return
        const r=el.getBoundingClientRect()
        x=100*(e.clientX-r.left)/r.width;y=100*(e.clientY-r.top)/r.height
        draw()
      }
      el.onkeydown=e=>{
        const step={ArrowLeft:[-3,0],ArrowRight:[3,0],ArrowDown:[0,3],ArrowUp:[0,-3]}[e.key]
        if(step){e.preventDefault();x+=step[0];y+=step[1];draw()}
      }
      el.onclick=e=>{if(!e.detail){x=50;y=50;draw()}}
      range.oninput=()=>draw()
      draw(false)
      for (const slider of root.querySelectorAll('input[type=range]')) {
        const paintTrack=()=>{
          const low=Number(slider.min||0),high=Number(slider.max||100)
          slider.style.setProperty('--pos',(Number(slider.value)-low)/(high-low)*100+'%')
        }
        paintTrack()
        slider.addEventListener('input',paintTrack)
      }
    }
  })
})()

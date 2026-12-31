(() => {
  const tag = 'motion-print-raster'
  if (customElements.get(tag)) return
  const template = document.createElement('template')
  template.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
    :host {display:inline-block;vertical-align:middle;max-width:100%;width:382px;container-type:inline-size;text-align:left;color-scheme:light}
    :host([hidden]),[hidden] {display:none!important}
    *,*::before,*::after {box-sizing:border-box}
    .panel {display:block;position:relative;isolation:isolate;overflow:hidden;background:#fff;color:#1c1c1d;padding:6cqw;border-radius:7cqw;box-shadow:inset 0 0 0 1px #777f8c33;font:450 clamp(12px,4cqw,16px)/1.4 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",sans-serif;font-variant-numeric:tabular-nums;font-kerning:normal;-webkit-font-smoothing:antialiased;letter-spacing:0;-webkit-tap-highlight-color:transparent}
    button,input,select {font:inherit;font-variant-numeric:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0;cursor:pointer;touch-action:manipulation}
    button {border:0;background:none;display:inline-flex;justify-content:center;align-items:center;gap:1.5cqw;border-radius:100px;transition:scale .18s ease-out,transform .28s cubic-bezier(.2,.8,.2,1),background-color .22s,color .22s,filter .18s}
    @media(hover:hover) {button:hover:not(:disabled) {filter:brightness(.966)}}
    button:active:not(:disabled) {scale:.965;transition-duration:90ms}
    button:disabled {opacity:.42;cursor:default}
    button:focus-visible,input:focus-visible,select:focus-visible {outline:2px solid #3869b8;outline-offset:2px}
    svg {display:block;flex-shrink:0}
    b,strong {font-weight:570}
    .row {display:flex;align-items:center;justify-content:space-between;gap:2cqw}
    .mono {font:480 clamp(10px,3.1cqw,13px)/1.3 ui-monospace,Menlo,monospace;letter-spacing:0;text-transform:uppercase}
    .title {overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    small {font-size:.86em;opacity:.68;letter-spacing:0}
    input[type=range] {width:100%;accent-color:var(--accent,#18181a);min-height:30px;display:block}
    .panel{background:#f6f6f6;border-radius:2cqw;padding:4cqw}
    canvas{width:100%;display:block;margin:3cqw 0}
    nav button{height:28px;width:28px;background:var(--ink);transition:scale .26s,outline-offset .26s}
    [aria-pressed=true]{scale:.88}
    input[type=range]{--rail:color-mix(in srgb,currentColor 15%,transparent);--ink:var(--accent,currentColor);appearance:none;background:none;touch-action:pan-y}
    input[type=range]::-webkit-slider-runnable-track{height:4px;background:linear-gradient(to right,var(--ink) 0 var(--pos),var(--rail) var(--pos));border-radius:8px}
    input[type=range]::-moz-range-track{height:4px;background:linear-gradient(to right,var(--ink) 0 var(--pos),var(--rail) var(--pos));border-radius:8px}
    input[type=range]::-webkit-slider-thumb{appearance:none;width:14px;height:14px;border-radius:50%;background:var(--ink);transition:scale .26s,outline-offset .26s;margin-top:-5px;transition:scale .18s}
    input[type=range]::-moz-range-thumb{border:0;width:14px;height:14px;border-radius:50%;background:var(--ink);transition:scale .26s,outline-offset .26s;transition:scale .18s}
    input[type=range]:is(:hover,:active)::-webkit-slider-thumb{scale:1.16}
    input[type=range]:is(:hover,:active)::-moz-range-thumb{scale:1.16}
    @media (prefers-reduced-motion:reduce) {*,*::before,*::after {animation:none!important;transition:none!important}}
  </style>
  <section class="panel">
    <header class="row"><b class="mono">Screen print</b><nav class="row"><button type="button" aria-label="#2040d8" style="--ink:#2040d8"></button><button type="button" aria-label="#e43b13" style="--ink:#e43b13"></button><button type="button" aria-label="#1d1c19" style="--ink:#1d1c19"></button></nav></header><canvas width="720" height="426"></canvas>
    <div class="row">Point spacing <output></output></div><input type="range" aria-label="Point spacing" min="5" max="28" value="50">
  </section>`

  customElements.define(tag, class extends HTMLElement {
    static observedAttributes = ['pitch']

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
      const raw = this.getAttribute('pitch')?.trim()
      const initial = raw && Number.isFinite(+raw) ? +raw : 13

      const emit = detail => this.dispatchEvent(new CustomEvent('raster-change', {
        bubbles: true, composed: true, detail
      }))
      const flash = (node, y=5, delay=0) => {
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
        node.getAnimations().filter(a=>a.id==='reveal').forEach(a=>a.cancel())
        node.animate([{opacity:.24,translate:'0 '+y+'px'}, {opacity:1,translate:'0 0'}],
          {id:'reveal',duration:310,delay,fill:'backwards',easing:'cubic-bezier(.2,.78,.22,1)'})
      }
      const select = (items, index) => items.forEach((item, i) =>
        item.setAttribute('aria-pressed', String(i === index)))

      const canvas=$('canvas'),ctx=canvas.getContext('2d'),list=$$('button')
      let ink=list[0].ariaLabel
      $('input').value=initial
      select(list,0)
      function draw(notify){
        const pitch=+$('input').value
        $('output').textContent=pitch
        ctx.clearRect(0,0,720,426);ctx.fillStyle=ink
        for(let x=pitch/2;x<720;x+=pitch){
          for(let y=pitch/2;y<426;y+=pitch){
            const r=pitch*(.35+.22*Math.sin(x/81+Math.sin(y/68)*1.9)+.12*Math.cos(y/30+x/69))
            ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()
          }
        }
        if(notify)emit({pitch,ink})
      }
      list.forEach((b,i)=>b.onclick=()=>{ink=b.ariaLabel;select(list,i);draw(true);flash(canvas)})
      $('input').oninput=()=>draw(true)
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

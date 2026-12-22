(() => {
  const tag = 'motion-font-lab'
  if (customElements.get(tag)) return
  const template = document.createElement('template')
  template.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
    :host {display:inline-block;vertical-align:middle;max-width:100%;width:380px;container-type:inline-size;text-align:left;color-scheme:light}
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
    .tabs {display:flex;gap:1cqw;padding:1cqw;border-radius:20cqw;background:#80808024}
    .tabs button,.adjust button {flex:1;min-height:34px;font-size:.92em}
    .tabs [aria-pressed=true] {background:#fff;color:#111;box-shadow:0 0 0 1px #777f8c33,0 1px 2px #0000000a}
    input[type=range] {width:100%;accent-color:var(--accent,#18181a);min-height:30px;display:block}
    .panel{background:#fff;border-radius:7cqw}
    input.title{border:0;background:none;width:100%;padding:5cqw 0;line-height:1.25;cursor:text;text-align:center;transition:letter-spacing .14s,font-size .16s,font-weight .23s ease-out}
    label{display:block;margin-top:3cqw;font-size:.87em}
    input[type=range]{--rail:color-mix(in srgb,currentColor 15%,transparent);--ink:var(--accent,currentColor);appearance:none;background:none;touch-action:pan-y}
    input[type=range]::-webkit-slider-runnable-track{height:4px;background:linear-gradient(to right,var(--ink) 0 var(--pos),var(--rail) var(--pos));border-radius:8px}
    input[type=range]::-moz-range-track{height:4px;background:linear-gradient(to right,var(--ink) 0 var(--pos),var(--rail) var(--pos));border-radius:8px}
    input[type=range]::-webkit-slider-thumb{appearance:none;width:14px;height:14px;border-radius:50%;background:var(--ink);margin-top:-5px;transition:scale .18s}
    input[type=range]::-moz-range-thumb{border:0;width:14px;height:14px;border-radius:50%;background:var(--ink);transition:scale .18s}
    input[type=range]:is(:hover,:active)::-webkit-slider-thumb{scale:1.16}
    input[type=range]:is(:hover,:active)::-moz-range-thumb{scale:1.16}
    .tabs{background:#2022000b}label{font-size:.91em}output{opacity:.74}
    @media (prefers-reduced-motion:reduce) {*,*::before,*::after {animation:none!important;transition:none!important}}
  </style>
  <section class="panel">
    <header class="row mono">Typeface test <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16"/><path d="M22 9v7"/><path d="M3.304 13h6.392"/><circle cx="18.5" cy="12.5" r="3.5"/></svg></header><input class="title" aria-label="Display text" maxlength="12">
    <nav class="tabs"><button type="button" aria-pressed="true">Sans</button><button type="button" aria-pressed="false">Serif</button><button type="button" aria-pressed="false">Mono</button></nav>
    <label><span class="row">Weight <output></output></span><input type="range" aria-label="Weight" min="200" max="900" value="500"></label>
    <label><span class="row">Tracking <output></output></span><input type="range" aria-label="Tracking" min="-10" max="12" value="0"></label>
  </section>`

  customElements.define(tag, class extends HTMLElement {
    static observedAttributes = ['text']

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
      const raw = this.getAttribute('text')?.trim()
      const initial = raw || "Forma"
      $('.title').textContent = initial
      const emit = detail => this.dispatchEvent(new CustomEvent('font-change', {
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

      const field=$('.title'),ranges=$$('input[type=range]'),labels=$$('output')
      let family='system-ui'
      field.value=initial.slice(0,12)
      ranges[0].step=100
      const measure=document.createElement('canvas').getContext('2d')
      function draw(notify){
        const text=field.value,weight=+ranges[0].value,tracking=+ranges[1].value/100
        const ctx=measure
        ctx.font=weight+' 100px '+family
        const size=Math.min(27,8350/Math.max(10,ctx.measureText(text).width+text.length*tracking*100))
        Object.assign(field.style,{fontFamily:family,fontWeight:weight,letterSpacing:tracking+'em',fontSize:size+'cqw',height:'42cqw'})
        labels[0].textContent=weight;labels[1].textContent=tracking+' em'
        if(notify)emit({text,family,weight,tracking})
      }
      $$('button').forEach((b,i)=>b.onclick=()=>{family=['system-ui','Georgia','monospace'][i];select($$('button'),i);draw(true);flash(field)})
      $$('input').forEach(el=>el.oninput=()=>draw(true))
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

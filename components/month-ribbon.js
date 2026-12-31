(() => {
  const tag = 'motion-month-ribbon'
  if (customElements.get(tag)) return
  const template = document.createElement('template')
  template.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
    :host {display:inline-block;vertical-align:middle;max-width:100%;width:345px;container-type:inline-size;text-align:left;color-scheme:light}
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
    b,strong {font-weight:480}
    .row {display:flex;align-items:center;justify-content:space-between;gap:2cqw}
    .mono {font:430 clamp(10px,3.1cqw,13px)/1.3 ui-monospace,Menlo,monospace;letter-spacing:0;text-transform:uppercase}
    .title {overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    small {font-size:.86em;opacity:.68;letter-spacing:0}
    h2{margin:0;letter-spacing:0;font-size:1.5em;font-weight:480}
    nav button{background:#fff;box-shadow:0 0 4px #0000001a;width:36px;height:36px}
    main,footer{display:grid;grid-template-columns:repeat(7,1fr);text-align:center;row-gap:4px}
    main button{color:#4c4c4c;height:10cqw;width:10cqw;margin:auto;font-variant-numeric:tabular-nums}
    footer{margin:6cqw 0 3cqw;color:#b3b3b3}
    main button:hover{background:#edeef0}
    main [aria-pressed=true]{background:#7cff79!important;color:black;box-shadow:inset 0 1px 5.1px #00000040}
    footer{font-weight:480;font-size:.9em}
    main button[aria-pressed="true"]{animation:datein .25s cubic-bezier(.3,.8,.12,1.1)}
    @keyframes datein{from{scale:.91}}
    @media (prefers-reduced-motion:reduce) {*,*::before,*::after {animation:none!important;transition:none!important}}
  </style>
  <section class="panel">
    <div class="row"><h2 class="title"></h2><nav class="row"><button type="button" aria-label="Previous month"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"> <path d="m15 18-6-6 6-6" /> </svg></button><button type="button" aria-label="Next month"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"> <path d="m9 18 6-6-6-6" /> </svg></button></nav></div>
    <footer class="mono"><span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span></footer><main></main>
  </section>`

  customElements.define(tag, class extends HTMLElement {
    static observedAttributes = ['date']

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
      const raw = this.getAttribute('date')?.trim()
      const initial = raw || "2026-04-16"
      $('.title').textContent = initial
      const emit = detail => this.dispatchEvent(new CustomEvent('date-change', {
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

      let d=new Date(initial+'T12:00:00')
      if(!Number.isFinite(+d))d=new Date()
      function update(){
        const y=d.getFullYear(),m=d.getMonth(),day=d.getDate()
        const value=[y,String(m+1).padStart(2,'0'),String(day).padStart(2,'0')].join('-')
        emit({date:value})
      }
      function draw(){
        const y=d.getFullYear(),m=d.getMonth()
        $('.title').textContent=d.toLocaleString('en-US',{month:'long',year:'numeric'})
        const days=new Date(y,m+1,0).getDate()
        $('main').replaceChildren()
        for(let i=1;i<=days;i++){
          const el=document.createElement('button')
          el.textContent=i
          if(i===1)el.style.gridColumnStart=new Date(y,m,1).getDay()+1
          el.onclick=()=>{d.setDate(i);select($$('main button'),i-1);flash(el);update()}
          $('main').append(el)
        }
        select($$('main button'),d.getDate()-1)
        flash($('main'),4,20);flash($('.title'),-3)
      }
      $$('nav button').forEach((el,i)=>el.onclick=()=>{
        const day=d.getDate()
        d.setMonth(d.getMonth()+(i?1:-1),1)
        d.setDate(Math.min(day,new Date(d.getFullYear(),d.getMonth()+1,0).getDate()))
        draw();update()
      })
      draw()
    }
  })
})()

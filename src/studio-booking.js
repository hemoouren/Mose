(() => {
  const tag = 'motion-studio-booking'
  if (customElements.get(tag)) return
  const template = document.createElement('template')
  template.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
    :host {display:inline-block;vertical-align:middle;max-width:100%;width:370px;container-type:inline-size;text-align:left;color-scheme:light}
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
    .pill {padding:2.5cqw 4cqw;background:#19191a;color:white;min-height:37px;font-weight:480}
    .panel{background:#fff}
    header{font-size:1.43em;font-weight:430;letter-spacing:0}
    header .title{font-weight:430}
    nav,main{margin:5cqw 0}
    nav button{background:#f9f9f9;flex:1;flex-direction:column;padding:3cqw 0}
    main{display:grid;grid-template-columns:repeat(3,1fr);gap:2cqw}
    main button{height:38px;border:1px solid #777f8c33;border-radius:3cqw}
    [aria-pressed=true]{background:#242321;color:white}
    nav [aria-pressed=true]{background:#3b3a39}
    .pill{width:100%;background:#dfff75;color:#101116}
    nav button{border-radius:4cqw}.pill{font-weight:430;border-radius:3.7cqw}.pill:disabled{background:#2c614c;color:white;opacity:1}
    @media (prefers-reduced-motion:reduce) {*,*::before,*::after {animation:none!important;transition:none!important}}
  </style>
  <section class="panel">
    <header class="row"><b class="title"></b></header><nav class="row"><button type="button"><small></small><b></b></button><button type="button"><small></small><b></b></button><button type="button"><small></small><b></b></button><button type="button"><small></small><b></b></button><button type="button"><small></small><b></b></button></nav><small>Available times · Local</small><main><button type="button" aria-pressed="true">09:00</button><button type="button" aria-pressed="false">10:30</button><button type="button" aria-pressed="false">12:00</button><button type="button" aria-pressed="false">14:00</button><button type="button" aria-pressed="false">15:30</button><button type="button" aria-pressed="false">17:00</button></main><button type="button" class="pill"></button>
  </section>`

  customElements.define(tag, class extends HTMLElement {
    static observedAttributes = ['session']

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
      const raw = this.getAttribute('session')?.trim()
      const initial = raw || "Studio tour"
      $('.title').textContent = initial
      const emit = detail => this.dispatchEvent(new CustomEvent('slot-confirm', {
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

      const days=$$('nav button'),slots=$$('main button'),submit=$('.pill')
      const dates=days.map((b,i)=>{
        const d=new Date()
        d.setDate(d.getDate()+1+i)
        b.firstChild.textContent=d.toLocaleString('en-US',{weekday:'short'})
        b.lastChild.textContent=d.getDate()
        return d.toLocaleDateString('sv-SE')
      })
      let day=0,time=0
      function draw(){
        select(days,day);select(slots,time)
        slots.forEach((b,i)=>b.disabled=i===(day+2)%6)
        submit.textContent='Select '+dates[day].slice(5)+' · '+slots[time].textContent
        submit.disabled=false
        flash(submit,3)
        slots.forEach((b,i)=>{if(!b.disabled)flash(b,4,i*17)})
      }
      days.forEach((b,i)=>b.onclick=()=>{day=i;time=(i+2)%6===0?1:0;draw()})
      slots.forEach((b,i)=>b.onclick=()=>{time=i;draw()})
      submit.onclick=()=>{
        submit.disabled=true;submit.textContent='✓ Selected'
        emit({session:initial,date:dates[day],time:slots[time].textContent})
      }
      draw()
    }
  })
})()

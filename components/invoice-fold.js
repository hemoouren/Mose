(() => {
  const tag = 'motion-invoice-fold'
  if (customElements.get(tag)) return
  const template = document.createElement('template')
  template.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
    :host {display:inline-block;vertical-align:middle;max-width:100%;width:335px;container-type:inline-size;text-align:left;color-scheme:light}
    :host([hidden]),[hidden] {display:none!important}
    *,*::before,*::after {box-sizing:border-box}
    .panel {display:block;position:relative;isolation:isolate;overflow:hidden;background:#fff;color:#333;padding:20px;border-radius:7cqw;box-shadow:inset 0 0 0 1px #777f8c33;font:400 clamp(12px,4cqw,16px)/1.4 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",sans-serif;font-variant-numeric:tabular-nums;font-kerning:normal;-webkit-font-smoothing:antialiased;letter-spacing:0;-webkit-tap-highlight-color:transparent}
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
    small {display:block;font-size:12px;line-height:16px;margin:0 0 10px;letter-spacing:0}
    .tabs {display:flex;gap:4px;padding:4px;border-radius:20cqw;background:#80808024}
    .tabs button,.adjust button {flex:1;min-height:34px;font-size:.92em}
    .tabs [aria-pressed=true] {background:#fff;color:#333;box-shadow:0 0 0 1px #777f8c33,0 1px 2px #0000000a}
    .panel{background:#fff;color:#333;font-family:ui-monospace,Menlo,monospace;border-radius:3cqw 3cqw 0 0;padding-bottom:28px;mask:radial-gradient(6px at 50% 100%,transparent 5px,#000 6px) 0 0/12px 100%}
    header button{width:100%;justify-content:space-between;font-size:1.18em}
    section>div{margin:16px 0;padding:12px 0;border-block:1px dashed #76798333}
    main{display:grid;grid-template-rows:0fr;transition:grid-template-rows .45s}
    main.show{grid-template-rows:1fr}
    article{overflow:hidden;line-height:2}
    article::after{content:"";display:block;height:8px}
    footer{margin-top:16px;font-size:1.5em}
    header button{font-size:1.07em}
    main article{opacity:0;translate:0 -6px;transition:opacity .24s,translate .34s}
    main.show article{opacity:1;translate:0}
    main{transition:grid-template-rows .4s cubic-bezier(.23,.78,.12,1)}
    header svg:last-child{transition:rotate .37s}
    header button[aria-expanded=true] svg:last-child{rotate:180deg}
    @media (prefers-reduced-motion:reduce) {*,*::before,*::after {animation:none!important;transition:none!important}}
  </style>
  <section class="panel">
    <header><button type="button" aria-expanded="false"><svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"> <path d="M12 17V7" /> <path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8" /> <path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z" /> </svg><b class="title"></b><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"> <path d="m7 15 5 5 5-5" /> <path d="m7 9 5-5 5 5" /> </svg></button></header>
    <div><main><article><div class="row">2 × Flat white <span>$10.00</span></div><div class="row">1 × Croissant <span>$4.00</span></div></article></main><div class="row">Subtotal<b>$14.00</b></div></div>
    <small id="tip-label">Add a tip</small><nav class="tabs" aria-labelledby="tip-label"><button type="button" aria-pressed="false">0%</button><button type="button" aria-pressed="false">10%</button><button type="button" aria-pressed="true">15%</button><button type="button" aria-pressed="false">20%</button></nav>
    <footer class="row">Total<b></b></footer>
  </section>`

  customElements.define(tag, class extends HTMLElement {
    static observedAttributes = ['shop']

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
      const raw = this.getAttribute('shop')?.trim()
      const initial = raw || "Daybreak Coffee"
      $('.title').textContent = initial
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
      const emit = detail => this.dispatchEvent(new CustomEvent('invoice-change', {
        bubbles: true, composed: true, detail
      }))

      const select = (items, index) => items.forEach((item, i) =>
        item.setAttribute('aria-pressed', String(i === index)))

      const choices=$$('nav button')
      let tipPercent=15,expanded=false
      function draw(notify){
        const total=Math.round(14*(100+tipPercent))/100
        setDigits($('footer b'),'$'+total.toFixed(2))

        if(notify)emit({expanded,tipPercent,total})
      }
      $('header button').onclick=()=>{
        expanded=!expanded
        $('header button').setAttribute('aria-expanded',expanded)
        $('main').classList.toggle('show',expanded)
        draw(true)
      }
      choices.forEach((el,i)=>el.onclick=()=>{tipPercent=parseInt(el.textContent);select(choices,i);draw(true)})
      draw()
    }
  })
})()

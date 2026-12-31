(() => {
  const tag = 'motion-pattern-press'
  if (customElements.get(tag)) return
  const template = document.createElement('template')
  template.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
    :host {display:inline-block;vertical-align:middle;max-width:100%;width:395px;container-type:inline-size;text-align:left;color-scheme:light}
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
    .pill {padding:2.5cqw 4cqw;background:#19191a;color:white;min-height:37px;font-weight:535}
    .panel{background:#fafbfc;padding:4cqw;border-radius:3cqw}
    main{display:grid;grid-template-columns:repeat(6,1fr);overflow:hidden;background:#184a40;margin-bottom:4cqw}
    main button{position:relative;aspect-ratio:1;border-radius:0;background:radial-gradient(circle at 0 0,transparent 30%,#f8edbb 31% 43%,transparent 44%),radial-gradient(circle at 100% 100%,transparent 30%,#f8edbb 31% 43%,transparent 44%),#184a40;transition:rotate .48s cubic-bezier(.2,.85,.3,1.07)}
    main button:focus-visible{outline-offset:-4px;outline-color:#fff}
    main button:nth-child(2n){transition-delay:35ms}main button:nth-child(3n){transition-delay:65ms}
    @media (prefers-reduced-motion:reduce) {*,*::before,*::after {animation:none!important;transition:none!important}}
  </style>
  <section class="panel">
    <main><button type="button" aria-label="Rotate tile 1"></button><button type="button" aria-label="Rotate tile 2"></button><button type="button" aria-label="Rotate tile 3"></button><button type="button" aria-label="Rotate tile 4"></button><button type="button" aria-label="Rotate tile 5"></button><button type="button" aria-label="Rotate tile 6"></button><button type="button" aria-label="Rotate tile 7"></button><button type="button" aria-label="Rotate tile 8"></button><button type="button" aria-label="Rotate tile 9"></button><button type="button" aria-label="Rotate tile 10"></button><button type="button" aria-label="Rotate tile 11"></button><button type="button" aria-label="Rotate tile 12"></button><button type="button" aria-label="Rotate tile 13"></button><button type="button" aria-label="Rotate tile 14"></button><button type="button" aria-label="Rotate tile 15"></button><button type="button" aria-label="Rotate tile 16"></button><button type="button" aria-label="Rotate tile 17"></button><button type="button" aria-label="Rotate tile 18"></button><button type="button" aria-label="Rotate tile 19"></button><button type="button" aria-label="Rotate tile 20"></button><button type="button" aria-label="Rotate tile 21"></button><button type="button" aria-label="Rotate tile 22"></button><button type="button" aria-label="Rotate tile 23"></button><button type="button" aria-label="Rotate tile 24"></button></main><footer class="row"><b class="mono">Pattern 6 × 4</b><button type="button" class="pill"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 14 4 4-4 4"/><path d="m18 2 4 4-4 4"/><path d="M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"/><path d="M2 6h1.972a4 4 0 0 1 3.6 2.2"/><path d="M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"/></svg> Shuffle</button></footer>
  </section>`

  customElements.define(tag, class extends HTMLElement {
    static observedAttributes = ['seed']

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
      const raw = this.getAttribute('seed')?.trim()
      const initial = raw && Number.isFinite(+raw) ? +raw : 17

      const emit = detail => this.dispatchEvent(new CustomEvent('pattern-change', {
        bubbles: true, composed: true, detail
      }))

      const tiles=$$('main button')
      let seed=initial&65535
      const next=()=>{seed=(seed*25173+13849)&65535;return seed>>>14}
      const turns=tiles.map(next)
      const draw=notify=>{
        tiles.forEach((el,i)=>el.style.rotate=turns[i]*90+'deg')
        if(notify)emit({angles:turns.map(t=>t%4*90)})
      }
      tiles.forEach((el,i)=>el.onclick=()=>{turns[i]++;draw(true)})
      $('.pill').onclick=()=>{tiles.forEach((_,i)=>turns[i]+=1+next());draw(true)}
      draw(false)
    }
  })
})()

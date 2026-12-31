(() => {
  const tag = 'motion-film-tickets'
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
    .panel{background:#232323;color:white}
    aside{height:12cqw;margin-top:7cqw;text-align:center;border-radius:24px;border-top:2px solid #eadac833;box-shadow:0 -4px 9px -4px #e6d4ba88;position:relative}
    main{display:grid;grid-template-columns:repeat(8,1fr);gap:2cqw}
    main button{height:8cqw;background:#474746;border-radius:2cqw;box-shadow:inset 0 -3px #0003;font-size:.73em}
    button:disabled{background:#30302f}
    [aria-pressed=true]{background:#ff6351;transform:translateY(-2px)}
    footer{padding-top:5cqw;margin-top:6cqw;border-top:1px solid #ffffff33}
    output{font-size:1.6em}
    button[aria-pressed=true]{color:#21110f;animation:seat .28s cubic-bezier(.25,.84,.28,1)}
    @keyframes seat{0%{scale:.92}60%{scale:1.05}100%{scale:1}}
    footer b{font-weight:400}
    output{font-size:1.55em;letter-spacing:0}
    @media (prefers-reduced-motion:reduce) {*,*::before,*::after {animation:none!important;transition:none!important}}
  </style>
  <section class="panel">
    <header class="row"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"> <rect width="18" height="18" x="3" y="3" rx="2" /> <path d="M7 3v18" /> <path d="M3 7.5h4" /> <path d="M3 12h18" /> <path d="M3 16.5h4" /> <path d="M17 3v18" /> <path d="M17 7.5h4" /> <path d="M17 16.5h4" /> </svg><b>Screen 04</b><small>20:45</small></header><aside></aside><main><button type="button" disabled>A1</button><button type="button" disabled>A2</button><button type="button" aria-pressed="false">A3</button><button type="button" aria-pressed="false">A4</button><button type="button" aria-pressed="false">A5</button><button type="button" aria-pressed="false">A6</button><button type="button" aria-pressed="false">A7</button><button type="button" aria-pressed="false">A8</button><button type="button" aria-pressed="false">B1</button><button type="button" aria-pressed="false">B2</button><button type="button" aria-pressed="false">B3</button><button type="button" aria-pressed="false">B4</button><button type="button" aria-pressed="false">B5</button><button type="button" disabled>B6</button><button type="button" disabled>B7</button><button type="button" aria-pressed="false">B8</button><button type="button" aria-pressed="false">C1</button><button type="button" aria-pressed="false">C2</button><button type="button" aria-pressed="false">C3</button><button type="button" aria-pressed="false">C4</button><button type="button" aria-pressed="false">C5</button><button type="button" aria-pressed="false">C6</button><button type="button" aria-pressed="false">C7</button><button type="button" disabled>C8</button><button type="button" aria-pressed="false">D1</button><button type="button" aria-pressed="false">D2</button><button type="button" aria-pressed="false">D3</button><button type="button" aria-pressed="false">D4</button><button type="button" aria-pressed="false">D5</button><button type="button" disabled>D6</button><button type="button" disabled>D7</button><button type="button" aria-pressed="false">D8</button><button type="button" aria-pressed="false">E1</button><button type="button" aria-pressed="false">E2</button><button type="button" disabled>E3</button><button type="button" disabled>E4</button><button type="button" aria-pressed="false">E5</button><button type="button" aria-pressed="false">E6</button><button type="button" aria-pressed="false">E7</button><button type="button" aria-pressed="false">E8</button></main><footer class="row"><b></b><output></output></footer>
  </section>`

  customElements.define(tag, class extends HTMLElement {
    static observedAttributes = ['price']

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
      const raw = this.getAttribute('price')?.trim()
      const initial = raw && Number.isFinite(+raw) ? +raw : 12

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
      const emit = detail => this.dispatchEvent(new CustomEvent('seats-change', {
        bubbles: true, composed: true, detail
      }))
      const flash = (node, y=5, delay=0) => {
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
        node.getAnimations().filter(a=>a.id==='reveal').forEach(a=>a.cancel())
        node.animate([{opacity:.24,translate:'0 '+y+'px'}, {opacity:1,translate:'0 0'}],
          {id:'reveal',duration:310,delay,fill:'backwards',easing:'cubic-bezier(.2,.78,.22,1)'})
      }

      const price=Math.max(1,Math.min(999,initial))
      const refresh=notify=>{
        const seats=$$('button[aria-pressed=true]').map(el=>el.textContent)
        const total=Math.round(seats.length*price*100)/100
        $('footer b').textContent=seats.length+(seats.length===1?' ticket':' tickets')
        setDigits($('output'),'$'+total.toFixed(2))
        if(notify)flash($('footer b'),3)
        if(notify)emit({seats,total})
      }
      $$('button').forEach((el,i)=>{
        if(i===19||i===20)el.setAttribute('aria-pressed','true')
        el.onclick=()=>{el.setAttribute('aria-pressed',el.getAttribute('aria-pressed')!=='true');refresh(true)}
      })
      refresh(false)
    }
  })
})()

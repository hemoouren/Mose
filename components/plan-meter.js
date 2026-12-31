;(() => {
  const tag = 'motion-plan-meter'
  if (customElements.get(tag)) return
  const template = document.createElement('template')
  template.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
    :host {display:inline-block;vertical-align:middle;max-width:100%;width:333px;container-type:inline-size;text-align:left;color-scheme:light}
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
    .tabs {display:flex;gap:1cqw;padding:1cqw;border-radius:20cqw;background:#80808024}
    .tabs button,.adjust button {flex:1;min-height:34px;font-size:.92em}
    .tabs [aria-pressed=true] {background:#fff;color:#111;box-shadow:0 0 0 1px #777f8c33,0 1px 2px #0000000a}
    input[type=range] {width:100%;accent-color:var(--accent,#18181a);min-height:30px;display:block}
    .panel{background:#333;color:#fff;--accent:#fff}
    nav{margin-top:5cqw}
    h1{margin:6cqw 0 0;color:#fff;font-size:13cqw;letter-spacing:0;font-weight:430}
    footer{margin:6cqw 0 2cqw}
    input[type=range]{--rail:color-mix(in srgb,currentColor 15%,transparent);--ink:var(--accent,currentColor);appearance:none;background:none;touch-action:pan-y}
    input[type=range]::-webkit-slider-runnable-track{height:4px;background:linear-gradient(to right,var(--ink) 0 var(--pos),var(--rail) var(--pos));border-radius:8px}
    input[type=range]::-moz-range-track{height:4px;background:linear-gradient(to right,var(--ink) 0 var(--pos),var(--rail) var(--pos));border-radius:8px}
    input[type=range]::-webkit-slider-thumb{appearance:none;width:14px;height:14px;border-radius:50%;background:var(--ink);margin-top:-5px;transition:scale .18s}
    input[type=range]::-moz-range-thumb{border:0;width:14px;height:14px;border-radius:50%;background:var(--ink);transition:scale .18s}
    input[type=range]:is(:hover,:active)::-webkit-slider-thumb{scale:1.16}
    input[type=range]:is(:hover,:active)::-moz-range-thumb{scale:1.16}
    .panel small{display:block;color:#bebebe;opacity:1;font-variant-numeric:tabular-nums;-webkit-text-fill-color:currentColor}footer{margin-top:7cqw}header b,footer span{opacity:.72;font-weight:400}.tabs{background:#ffffff0d}
    @media (prefers-reduced-motion:reduce) {*,*::before,*::after {animation:none!important;transition:none!important}}
  </style>
  <section class="panel">
    <header class="row"><b>Team plan</b><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"> <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" /> <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" /> <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" /> </svg></header><nav class="tabs"><button type="button" aria-pressed="false">Monthly</button><button type="button" aria-pressed="true">Yearly −20%</button></nav><h1 data-stable></h1><small data-stable></small>
    <footer class="row"><span>Seats</span><b></b></footer><input type="range" aria-label="Seats" min="1" max="30" value="8">
  </section>`

  customElements.define(
    tag,
    class extends HTMLElement {
      static observedAttributes = ['rate']

      constructor() {
        super()
        this.attachShadow({ mode: 'open' })
        // Focus stays on the control during drag. Only keyboard navigation needs a ring.
        const keyboard = () => this.removeAttribute('data-mk-pointer')
        this.addEventListener(
          'pointerdown',
          () => {
            this.setAttribute('data-mk-pointer', '')
          },
          true,
        )
        this.addEventListener(
          'keydown',
          (event) => {
            if (/^(Tab|Arrow|Home|End|Page)/.test(event.key)) keyboard()
          },
          true,
        )
        this.addEventListener('blur', keyboard)
      }

      connectedCallback() {
        this.render()
      }
      disconnectedCallback() {
        this.cleanup?.()
      }
      attributeChangedCallback() {
        if (this.isConnected) this.render()
      }

      render() {
        this.cleanup?.()
        const root = this.shadowRoot
        root.replaceChildren(template.content.cloneNode(true))
        const $ = (selector) => root.querySelector(selector)
        const $$ = (selector) => Array.from(root.querySelectorAll(selector))
        const raw = this.getAttribute('rate')?.trim()
        const initial = raw && Number.isFinite(+raw) ? +raw : 15

        const emit = (detail) =>
          this.dispatchEvent(
            new CustomEvent('quote-change', {
              bubbles: true,
              composed: true,
              detail,
            }),
          )
        const flash = (node, y = 5, delay = 0) => {
          if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
          node
            .getAnimations()
            .filter((a) => a.id === 'reveal')
            .forEach((a) => a.cancel())
          node.animate(
            [
              { opacity: 0.24, translate: '0 ' + y + 'px' },
              { opacity: 1, translate: '0 0' },
            ],
            {
              id: 'reveal',
              duration: 400,
              delay,
              fill: 'backwards',
              easing: 'cubic-bezier(.2,.78,.22,1)',
            },
          )
        }
        const select = (items, index) =>
          items.forEach((item, i) => item.setAttribute('aria-pressed', String(i === index)))

        let annual = true
        const rate = Math.round(Math.max(1, Math.min(99, initial)) * 100) / 100
        function refresh(notify) {
          const seats = +$('input').value
          const monthly = +((annual ? 0.8 : 1) * rate * seats).toFixed(2)
          const total = +(monthly * (annual ? 12 : 1)).toFixed(2)
          $('footer b').textContent = seats + (seats === 1 ? ' seat' : ' seats')
          $('h1').textContent = '$' + monthly
          $('small').textContent =
            'Per month · $' + total + (annual ? ' billed yearly' : ' billed monthly')
          if (notify) emit({ annual, seats, monthly, total })
        }
        $$('button').forEach(
          (b, i) =>
            (b.onclick = () => {
              annual = !!i
              select($$('button'), i)
              refresh(true)
              flash($('h1'))
            }),
        )
        $('input').oninput = () => refresh(true)
        refresh(false)
        for (const slider of root.querySelectorAll('input[type=range]')) {
          const paintTrack = () => {
            const low = Number(slider.min || 0),
              high = Number(slider.max || 100)
            slider.style.setProperty('--pos', ((Number(slider.value) - low) / (high - low)) * 100 + '%')
          }
          paintTrack()
          slider.addEventListener('input', paintTrack)
        }
      }
    },
  )
})()

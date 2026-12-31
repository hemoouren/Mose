;(() => {
  const tag = 'motion-origin-picker'
  if (customElements.get(tag)) return

  class OriginPickerControl extends HTMLElement {
    static observedAttributes = ['origin']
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
      this.mount()
    }
    disconnectedCallback() {
      this.release?.()
    }
    attributeChangedCallback(_, previous, next) {
      if (this.isConnected && previous !== next) this.mount()
    }
    mount() {
      this.release?.()
      const root = this.shadowRoot
      root.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
        :host{display:block;width:min(335px,100%);container-type:inline-size;font:430 15px/1.38 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",system-ui,sans-serif;letter-spacing:0;font-optical-sizing:auto;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums;color:#20211f;color-scheme:light;text-align:left}
        *{box-sizing:border-box}
        button,input{font:inherit;letter-spacing:inherit;color:inherit}
        button{border:0;background:none;cursor:pointer;padding:0;display:inline-flex;align-items:center;justify-content:center;gap:8px;transition:scale .24s cubic-bezier(.17,.84,.32,1.15),transform .28s cubic-bezier(.2,1.14,.4,1),color .17s,background-color .2s,box-shadow .2s;touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none}
        button:active:not(:disabled){scale:.965;transition-duration:.085s}button:disabled{opacity:.45;cursor:default}
        :focus-visible{outline:2px solid #3869b8;outline-offset:3px}
        svg{display:block;flex:none}
        b{font-weight:480}
        strong{font-weight:480;letter-spacing:0}
        [hidden]{display:none!important}
        .wrap{display:grid;place-items:center}
        .row{display:flex;align-items:center;gap:10px}
        .between{display:flex;align-items:center;justify-content:space-between;gap:10px}
        .paper{background:#fff;border:1px solid #777f8c33;box-shadow:0 2px 3px #191d1604;border-radius:21px;padding:22px}
        .sub{font-size:12px;letter-spacing:0;font-weight:430;color:#72746f}
        @keyframes lift{from{opacity:.12;transform:translateY(4px) scale(.985)}to{opacity:1;transform:none}}

        nav{display:grid;grid-template-columns:repeat(3,34px);background:#f5f5f3;border-radius:15px;padding:6px}
        button{height:34px}
        button:after{content:"";background:#c2c4bf;width:9px;height:9px;border-radius:50%;transition:.28s}
        button:hover:after{scale:1.3}
        button[aria-pressed=true]:after{background:#1b221e;scale:1.45;box-shadow:0 0 0 3px #777f8c33}
        article{position:relative;flex:1;border:1px dashed #69738233;height:110px;border-radius:15px}
        section{border-radius:15px;height:100%;background:repeating-radial-gradient(circle at 70% 80%,#990be5 0 12px,#a0a4ff 13px 22px);color:white;overflow:hidden}
        section svg{width:65px;height:65px;fill:#fff;stroke-width:.7}
        .row{margin-top:16px;gap:20px}
        output{font:12px ui-monospace,monospace;color:#6d7067}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
      </style>
      <div class="paper"><div class="between"><strong>Origin</strong><output></output></div><div class="row"><nav><button></button><button></button><button></button><button></button><button></button><button></button><button></button><button></button><button></button></nav><article><section class="wrap"><svg data-icon="Spark" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"> <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" /> </svg></section></article></div></div>`
      const $ = (selector) => root.querySelector(selector)
      const $$ = (selector) => Array.from(root.querySelectorAll(selector))
      const attr = (key, fallback) => this.getAttribute(key) ?? fallback
      const num = (key, fallback, min, max) => {
        const n = Number(attr(key, fallback))
        return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback
      }
      const emit = (detail) =>
        this.dispatchEvent(new CustomEvent('origin-change', { detail, bubbles: true, composed: true }))
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
      // Replace interrupted labels in place so rapid input never queues text animations.
      const fadeLabel = (element, next, direction = 1) => {
        const text = String(next)
        if (element.textContent === text) return
        const prior = element.textContent
        element.textContent = text
        if (!prior || reduced) return
        element
          .getAnimations()
          .filter((a) => a.id === 'label-step')
          .forEach((a) => a.cancel())
        element.animate(
          [
            { opacity: 0.55, translate: '0 ' + direction * 3 + 'px' },
            { opacity: 1, translate: '0 0' },
          ],
          {
            id: 'label-step',
            duration: 400,
            easing: 'cubic-bezier(.2,.78,.23,1)',
          },
        )
      }
      const cleanup = []
      this.release = () => cleanup.splice(0).forEach((fn) => fn())
      const buttons = $$('button')
      function set(index, fire = true) {
        const origin = (index % 3) * 50 + '% ' + Math.floor(index / 3) * 50 + '%'
        buttons.forEach((b, i) => b.setAttribute('aria-pressed', i === index))
        fadeLabel($('output'), origin)
        const el = $('section')
        el.style.transformOrigin = origin
        el.getAnimations().forEach((a) => a.cancel())
        if (!reduced)
          el.animate(
            [
              { transform: 'scale(.12)' },
              { transform: 'scale(1.04)', offset: 0.76 },
              { transform: 'scale(1)' },
            ],
            { duration: 760, easing: 'cubic-bezier(.34,.06,.22,1)' },
          )
        if (fire) emit({ index, origin })
      }
      buttons.forEach((b, i) => {
        b.setAttribute('aria-label', (i % 3) * 50 + '% ' + Math.floor(i / 3) * 50 + '%')
        b.onclick = () => set(i)
        b.onkeydown = (e) => {
          const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -3, ArrowDown: 3 }[e.key]
          if (step) {
            e.preventDefault()
            const j = (i + step + 9) % 9
            buttons[j].focus()
            set(j)
          }
        }
      })
      set(Math.round(num('origin', 4, 0, 8)), false)
    }
  }
  customElements.define(tag, OriginPickerControl)
})()

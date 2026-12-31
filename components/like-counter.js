/*
MIT License

Copyright (c) 2026 Kubai087 and the Kubai Icons contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
;(() => {
  const tag = 'motion-like-counter'
  if (customElements.get(tag)) return
  const template = document.createElement('template')
  template.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
    :host { display:inline-block; max-width:100%; vertical-align:middle; color:#1d1e1c; color-scheme:light; font:430 17px/1.32 "Inter Tight",-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif; letter-spacing:0; text-align:left; }
    :host([hidden]), [hidden] {display:none!important}
    *, *::before, *::after {box-sizing:border-box}
    button,input {margin:0; font:inherit; letter-spacing:inherit; color:inherit}
    button {border:0; padding:0; background:none; cursor:pointer; touch-action:manipulation; -webkit-tap-highlight-color:transparent; transition:transform .24s cubic-bezier(.22,1.15,.34,1),color .21s,background-color .21s,border-color .21s}
    button:active {transform:scale(.965)}
    button:disabled {cursor:default}
    button:focus-visible {outline:2px solid #3869b8; outline-offset:2px}
    svg {display:block;flex:none}
    button {height:56px;display:flex;align-items:center;gap:12px;background:#fff;border-radius:48px;border:1px solid #777f8c33;padding:0 20px;font-size:18px;font-weight:430;font-variant-numeric:tabular-nums}
    .heart {position:relative}
    svg {fill:transparent;transition:color .16s,fill .16s}
    button:hover svg {color:#fa3766}
    button[aria-pressed=true] {background:#ffe6ef;color:#d81051;border-color:#fecee133}
    button[aria-pressed=true] svg {color:#fa3766;fill:#fa3766}
    i {position:absolute;left:45%;top:45%;height:8px;width:5px;border-radius:2px;opacity:0;pointer-events:none;animation:burst .63s ease-out}
    .count {display:grid;align-items:center;overflow:hidden;line-height:1.25}
    .count span {grid-area:1/1}
    .new {animation:slide .31s cubic-bezier(.15,1,.28,1)}
    .old {animation:fade .22s ease-in forwards}
    @keyframes burst {0% {opacity:0;transform:scale(.15)} 22% {opacity:1} to {opacity:0;transform:translate(var(--x),var(--y)) rotate(245deg) scale(.62)}}
    @keyframes slide {from {opacity:0;transform:translateY(var(--dy))}}
    @keyframes fade {to {opacity:0;transform:translateY(calc(-1 * var(--dy)))}}
    @media(prefers-reduced-motion:reduce){.old{display:none}}
    @media (prefers-reduced-motion:reduce) {
      *,*::before,*::after {animation:none!important; transition:none!important}
    }

        :host{font-family:"Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;font-optical-sizing:auto;font-kerning:normal;font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent;text-rendering:optimizeLegibility}
        :where(button,input,select,textarea){font-family:inherit;font-variant-numeric:inherit}
        :where(button,[role=button],input):focus-visible{outline:2px solid #3869b8;outline-offset:3px}
        .count{letter-spacing:0}
        @media(hover:hover) and (prefers-reduced-motion:no-preference){
          button:not(:disabled):hover{filter:brightness(1.045)}
          button:not(:disabled):active{filter:brightness(.94)}
        }
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition-duration:0s!important;animation-duration:.001ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}
    .old,.new{animation-duration:.4s}button:active .heart{scale:.93}.heart{transition:scale .21s}
      </style>
  <button type="button" aria-label="Like">
    <span class="heart"><svg viewBox="0 0 24 24" width="23" height="23" fill="transparent" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M12 20.8L4.206 13.165A4.85 4.85 0 1 1 12 7.66A4.85 4.85 0 1 1 19.794 13.165Z"/></svg></span>
    <span class="count" aria-live="polite"></span>
  </button>`

  class LikeCounter extends HTMLElement {
    static get observedAttributes() {
      return ['count', 'liked']
    }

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
      this.dispose?.()
    }
    attributeChangedCallback(name, before, after) {
      if (this.isConnected && before !== after && this.ready) this.mount()
    }

    mount() {
      this.dispose?.()
      this.ready = true
      const host = this
      const root = this.shadowRoot
      root.replaceChildren(template.content.cloneNode(true))
      const $ = (selector) => root.querySelector(selector)
      const attr = (key, fallback) => host.getAttribute(key) ?? fallback
      const emit = (type, detail) =>
        host.dispatchEvent(new CustomEvent(type, { bubbles: true, composed: true, detail }))

      const button = $('button')
      const icon = $('svg')
      const counter = $('.count')
      let liked = attr('liked', 'false') !== 'false'
      let count = Math.max(+liked, parseInt(attr('count', '23'), 10) || 0)
      button.setAttribute('aria-pressed', String(liked))
      counter.textContent = String(count)
      button.onclick = () => {
        liked = !liked
        button.setAttribute('aria-pressed', String(liked))
        const old = document.createElement('span')
        old.textContent = String(count)
        old.className = 'old'
        old.setAttribute('aria-hidden', 'true')
        old.onanimationend = () => old.remove()
        const next = document.createElement('span')
        count += liked ? 1 : -1
        next.textContent = String(count)
        next.className = 'new'
        counter.style.setProperty('--dy', liked ? '100%' : '-100%')
        counter.replaceChildren(next)
        if (!matchMedia('(prefers-reduced-motion:reduce)').matches) {
          counter.prepend(old)
          icon
            .getAnimations()
            .filter((animation) => animation.id === 'heart-pop')
            .forEach((animation) => animation.cancel())
          icon.animate(
            [
              { transform: 'scale(.8)' },
              { transform: 'scale(1.18)' },
              { transform: 'scale(.94)' },
              { transform: 'scale(1)' },
            ],
            { id: 'heart-pop', duration: 340, easing: 'ease-out' },
          )
          if (liked) {
            for (let n = 0; n < 10; n++) {
              const dot = document.createElement('i')
              const angle = (Math.PI * 2 * n) / 10
              dot.style.setProperty('--x', Math.cos(angle) * 47 + 'px')
              dot.style.setProperty('--y', Math.sin(angle) * 46 - 6 + 'px')
              dot.style.background = ['#ff3258', '#f9ac4c', '#f5bd47', '#ff94bb'][n % 4]
              dot.onanimationend = () => dot.remove()
              $('.heart').append(dot)
            }
          }
        }
        emit('like-change', { liked, count })
      }
    }
  }
  customElements.define(tag, LikeCounter)
})()

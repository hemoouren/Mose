(() => {
  const tag = 'motion-color-pour'
  if (customElements.get(tag)) return
  const template = document.createElement('template')
  template.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
    :host{display:inline-block;vertical-align:middle;max-width:100%;width:342px;container-type:inline-size;color-scheme:light}
    :host([hidden]){display:none!important}
    *{box-sizing:border-box}
    section{background:white;color:#14161b;padding:3.2cqw;border-radius:7.4cqw;border:1px solid #777f8c33;
      font:430 clamp(12px,4cqw,16px)/1.3 "Inter Tight",system-ui,sans-serif;font-feature-settings:"ss01","cv11","tnum";letter-spacing:0;
      -webkit-tap-highlight-color:transparent;-webkit-font-smoothing:antialiased}
    main{position:relative;height:53cqw;display:flex;gap:.87cqw;cursor:ew-resize;touch-action:pan-y;user-select:none;-webkit-user-select:none}
    main div{border-radius:2.6cqw;display:grid;place-items:center;min-width:10cqw;flex-basis:0;background:var(--bg);box-shadow:inset 0 0 9.2px white;transition:flex-grow .24s cubic-bezier(.2,.83,.24,1)}
    main div:first-child{border-top-left-radius:4.4cqw;border-bottom-left-radius:4.4cqw}
    main div:last-child{border-top-right-radius:4.4cqw;border-bottom-right-radius:4.4cqw}
    main div:nth-child(2){flex:4 0 0;min-width:45cqw;display:flex;align-items:center;justify-content:center;font-weight:400;font-size:clamp(10px,3.51cqw,12px);letter-spacing:0}
    main span{font-size:10px;opacity:.65}
    output{opacity:.78}
    main.drag div,main:active div,section:has(input:active) main div{transition:none}
    button,input{appearance:none;-webkit-appearance:none;border:0;cursor:pointer;color:inherit;margin:0;padding:0;touch-action:manipulation}
    button{position:relative;opacity:.35;background:transparent;display:grid;place-items:center;width:24px;aspect-ratio:1;border-radius:50%;transition:background .19s,scale .18s,opacity .16s}
    button:after{content:"";position:absolute;inset:-8px}
    button:hover,button:focus-visible,button.copied{opacity:1;background:#ffffff47}
    button:active{scale:.89}
    button:focus-visible,input:focus-visible{outline:2px solid #3869b8;outline-offset:2px}
    svg{width:12px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
    svg>*{transition:opacity .18s,transform .22s;transform-origin:center}
    path{opacity:0;transform:scale(.4)}
    .copied g{opacity:0;transform:scale(.5)}
    .copied path{opacity:1;transform:scale(1)}
    footer{display:flex;align-items:center;gap:4cqw;padding:4.2cqw 1cqw 1cqw}
    input[type=color]{width:10.5cqw;height:10.5cqw;flex:none;border:1px solid #777f8c33;padding:2px;background:white;border-radius:50%}
    input[type=color]::-webkit-color-swatch-wrapper{padding:0}
    input[type=color]::-webkit-color-swatch{border:none;border-radius:50%;box-shadow:inset 0 0 9.2px white}
    input[type=color]::-moz-color-swatch{border:none;border-radius:50%;box-shadow:inset 0 0 9.2px white}
    input[type=range]{min-width:0;flex:1;width:100%;height:12cqw;background:none;touch-action:pan-y;cursor:ew-resize}
    input::-webkit-slider-runnable-track{height:3.6cqw;border-radius:8cqw;background:var(--track);box-shadow:inset 0 0 0 1px #777f8c33}
    input::-moz-range-track{height:3.6cqw;border-radius:8cqw;background:var(--track);box-shadow:inset 0 0 0 1px #777f8c33}
    input::-webkit-slider-thumb{appearance:none;width:7cqw;height:7cqw;border-radius:50%;background:var(--mix);margin-top:-1.7cqw;border:3px solid #fff3;box-shadow:0 0 0 1px #777f8c33,0 1px 3px #10101024;transition:scale .2s}
    input::-moz-range-thumb{box-sizing:border-box;width:7cqw;height:7cqw;border-radius:50%;background:var(--mix);border:3px solid #fff3;box-shadow:0 0 0 1px #777f8c33,0 1px 3px #10101024;transition:scale .2s}
    input:active::-webkit-slider-thumb{scale:1.14}
    input:active::-moz-range-thumb{scale:1.14}
    @media(prefers-reduced-motion:reduce){*{transition:none!important}}
  </style>
  <section>
    <main>
      <div><span></span></div>
      <div><output></output><button type="button" aria-label="Copy hex" title="Copy hex">
        <svg viewBox="0 0 24 24" aria-hidden="true"><g><rect x="3.8" y="8.6" width="11.6" height="11.6" rx="3"/><polyline points="9,5 10,3.8 17.3,3.8 19,4.4 20.2,6.4 20.2,14 19,15"/></g><path d="m5.5 12 4.5 4.5 9-9"/></svg>
      </button></div>
      <div><span></span></div>
    </main>
    <footer><input type="color" aria-label="Color 1" value="#ff6250"><input type="range" aria-label="Mix" min="0" max="100"><input type="color" aria-label="Color 2" value="#ffe377"></footer>
  </section>`

  function contrast(hex) {
    const [r,g,b] = [1,3,5].map(start => {
      const s = parseInt(hex.slice(start, start+2), 16)/255
      return s <= .04045 ? s/12.92 : ((s+.055)/1.055)**2.4
    })
    return .2126*r+.7152*g+.0722*b > .18 ? '#101010' : '#fff'
  }
  customElements.define(tag, class extends HTMLElement {
    static observedAttributes = ['ratio']
    connectedCallback() {
      if (this.shadowRoot) return
      const root = this.attachShadow({mode:'open'})
      // Focus stays on the control during drag. Only keyboard navigation needs a ring.
      const keyboard = () => this.removeAttribute('data-mk-pointer');
      this.addEventListener('pointerdown', () => {
        this.setAttribute('data-mk-pointer', '');
      }, true);
      this.addEventListener('keydown', event => {
        if (/^(Tab|Arrow|Home|End|Page)/.test(event.key)) keyboard();
      }, true);
      this.addEventListener('blur', keyboard);
      root.append(template.content.cloneNode(true))
      const main = root.querySelector('main')
      const [left,mix,right] = main.querySelectorAll('div')
      const [first,range,last] = root.querySelectorAll('input')
      const output = root.querySelector('output')
      const copy = root.querySelector('button')
      let drag
      const reset = () => {
        clearTimeout(this.delay)
        copy.classList.remove('copied')
        copy.setAttribute('aria-label','Copy hex')
      }
      const draw = notify => {
        const colors = [first.value,last.value]
        const ratio = +range.value
        const channels = [1,3,5].map(i => Math.round(colors.reduce((sum,s,j) =>
          sum+parseInt(s.slice(i,i+2),16)*(j ? ratio : 100-ratio),0)/100))
        const hex = '#'+channels.map(x=>x.toString(16).padStart(2,'0')).join('').toUpperCase()
        reset()
        output.textContent = hex
        ;[left,mix,right].forEach((box,i) => {
          const color = [colors[0],hex,colors[1]][i]
          box.style.backgroundColor = color
          box.style.color = contrast(color)
          if (i===1) return
          const part = i ? ratio : 100-ratio
          box.style.flexGrow = .87+part/66
          box.firstChild.textContent = part+'%'
        })
        range.style.setProperty('--track','linear-gradient(90deg,'+colors.join(',')+')')
        range.style.setProperty('--mix',hex)
        if (notify) this.dispatchEvent(new CustomEvent('mix-change',{
          bubbles:true,composed:true,detail:{colors,ratio,hex}
        }))
      }
      this.readRatio = () => {
        const raw = this.getAttribute('ratio')?.trim()
        range.value = raw && Number.isFinite(+raw) ? +raw : 38
        draw(false)
      }
      this.readRatio()
      root.addEventListener('input', e => { if (e.target.matches('input')) draw(true) })
      main.onpointerdown = e => {
        if (!e.isPrimary || e.button !== 0 || e.target.closest('button')) return
        main.setPointerCapture(e.pointerId)
        drag = {id:e.pointerId,x:e.clientX,n:+range.value,width:main.getBoundingClientRect().width}
        main.classList.add('drag')
      }
      main.onpointermove = e => {
        if (drag?.id !== e.pointerId) return
        const prev = range.value
        range.value = drag.n+(e.clientX-drag.x)*135/drag.width
        if (range.value !== prev) draw(true)
      }
      main.onlostpointercapture = main.onpointerup = main.onpointercancel = () => {
        drag = null
        main.classList.remove('drag')
      }
      copy.onclick = async () => {
        const code = output.textContent
        let done = false
        try { await navigator.clipboard.writeText(code); done = true }
        catch {
          const text = document.createElement('textarea')
          text.style = 'position:fixed;left:0;top:0;opacity:0'
          text.value = code
          root.append(text)
          text.select()
          try { done = document.execCommand('copy') } catch {}
          text.remove()
          copy.focus({preventScroll:true})
        }
        if (code !== output.textContent || !this.isConnected) return
        if (!done) { window.prompt('Copy hex',code); return }
        reset()
        copy.classList.add('copied')
        copy.setAttribute('aria-label','Copied '+code)
        this.delay = setTimeout(reset,1250)
      }
    }
    disconnectedCallback() { clearTimeout(this.delay); this.shadowRoot?.querySelector('button').classList.remove('copied') }
    attributeChangedCallback() { this.readRatio?.() }
  })
})()

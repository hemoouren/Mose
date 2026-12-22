(() => {
  const tag = 'motion-prompt-console'
  if (customElements.get(tag)) return
  const template = document.createElement('template')
  template.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
    :host {display:inline-block;vertical-align:middle;max-width:100%;width:410px;container-type:inline-size;text-align:left;color-scheme:light}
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
    .pill {padding:2.5cqw 4cqw;background:#19191a;color:white;min-height:37px;font-weight:500}
    .tabs {display:flex;gap:1cqw;padding:1cqw;border-radius:20cqw;background:#80808024}
    .tabs button,.adjust button {flex:1;min-height:34px;font-size:.92em}
    .tabs [aria-pressed=true] {background:#fff;color:#111;box-shadow:0 0 0 1px #777f8c33,0 1px 2px #0000000a}
    .panel{background:#212221;color:white}
    input{display:block;background:#191a19;padding:4cqw;width:100%;border:1px solid #ffffff33;border-radius:3cqw;margin:5cqw 0;cursor:text}
    nav{margin:4cqw 0}
    .pill{background:#f7f8fa;color:#191a19;width:100%}
    output{display:block;color:#eeeae0;font-size:.9em;margin-top:4cqw;overflow-wrap:anywhere;user-select:all}
    header b{font-size:1.06em;font-weight:500}.tabs{background:#ffffff0c;color:#fffc}.pill{font-weight:500}.pill svg{transition:translate .27s cubic-bezier(.25,.7,.25,1)}.pill:hover svg{translate:2px -2px}output{line-height:1.54}
    @media (prefers-reduced-motion:reduce) {*,*::before,*::after {animation:none!important;transition:none!important}}
  </style>
  <section class="panel">
    <header class="row"><b class="title"></b><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"/><path d="m14 7 3 3"/><path d="M5 6v4"/><path d="M19 14v4"/><path d="M10 2v2"/><path d="M7 8H3"/><path d="M21 16h-4"/><path d="M11 3H9"/></svg></header><input aria-label="Image subject" maxlength="80">
    <nav class="tabs"><button type="button" aria-pressed="true">Studio</button><button type="button" aria-pressed="false">Analog</button><button type="button" aria-pressed="false">Dreamy</button></nav>
    <nav class="tabs"><button type="button" aria-pressed="true">1:1</button><button type="button" aria-pressed="false">3:2</button><button type="button" aria-pressed="false">9:16</button></nav><button type="button" class="pill">Build prompt <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg></button>
    <output hidden></output>
  </section>`

  customElements.define(tag, class extends HTMLElement {
    static observedAttributes = ['subject']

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
      const raw = this.getAttribute('subject')?.trim()
      const initial = raw || "A silver chair"
      $('.title').textContent = initial
      const emit = detail => this.dispatchEvent(new CustomEvent('prompt-build', {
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

      const field=$('input'),result=$('output')
      field.value=initial
      $('.title').textContent='Image prompt'
      const reset=()=>{result.hidden=true;$('.pill').disabled=!field.value.trim()}
      field.oninput=reset
      $$('nav').forEach(nav=>{
        const list=Array.from(nav.children)
        list.forEach((el,i)=>el.onclick=()=>{select(list,i);reset()})
      })
      $('.pill').onclick=()=>{
        const subject=field.value.trim()
        const [style,ratio]=$$('[aria-pressed=true]').map(el=>el.textContent)
        const lighting={Studio:'softbox light, seamless backdrop, crisp edges',Analog:'35mm film, silver grain, golden hour',Dreamy:'diffused bloom, pearlescent haze, pastel light'}
        const prompt=subject+', '+lighting[style]+', aspect ratio '+ratio
        result.hidden=false;result.textContent=prompt;flash(result)
        emit({subject,style,ratio,prompt})
      }
    }
  })
})()

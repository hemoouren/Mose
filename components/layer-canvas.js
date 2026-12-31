(() => {
  const tag = 'motion-layer-canvas'
  if (customElements.get(tag)) return
  const template = document.createElement('template')
  template.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
    :host {display:inline-block;vertical-align:middle;max-width:100%;width:390px;container-type:inline-size;text-align:left;color-scheme:light}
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
    .tabs {display:flex;gap:1cqw;padding:1cqw;border-radius:20cqw;background:#80808024}
    .tabs button,.adjust button {flex:1;min-height:34px;font-size:.92em}
    .tabs [aria-pressed=true] {background:#fff;color:#111;box-shadow:0 0 0 1px #777f8c33,0 1px 2px #0000000a}
    .panel{background:white;padding:4.6cqw;border-radius:6cqw}.panel .mono{font:500 4.35cqw/1.25 "Inter Tight",system-ui,sans-serif;text-transform:none;letter-spacing:0}
    main{position:relative;height:60cqw;border-radius:3.5cqw;background:radial-gradient(#d5d6d8 .8px,transparent .9px) 0 0/13px 13px,#f7f7f8;margin:4cqw 0;overflow:hidden}
    main button{position:absolute;width:33%;aspect-ratio:1;background:#f4c2c0 url("media/pink.webp") 50% 43%/cover;cursor:grab;touch-action:none;box-shadow:inset 0 0 0 1px #777f8c33;transition:scale .24s cubic-bezier(.25,.8,.22,1)}
    main button:active{cursor:grabbing}
    main button:nth-child(2){background:#b7c7c4 url("media/coast.webp") center/cover;border-radius:1.5cqw;rotate:12deg}
    main button:last-child{background:#b8cdb7 url("media/sage.webp") 50% 42%/cover;border-radius:50% 50% 1.5cqw 1.5cqw}
    nav [aria-pressed=false]{text-decoration:line-through;opacity:.6}
    main button:active:not(:disabled){scale:1.055}.tabs{background:#25252509}
    @media (prefers-reduced-motion:reduce) {*,*::before,*::after {animation:none!important;transition:none!important}}
  </style>
  <section class="panel">
    <header class="row mono"><b class="title"></b><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"> <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" /> <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" /> <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" /> </svg></header><main><button type="button" aria-label="Circle"></button><button type="button" aria-label="Square"></button><button type="button" aria-label="Arch"></button></main><nav class="tabs"><button type="button" aria-pressed="true">Circle</button><button type="button" aria-pressed="true">Square</button><button type="button" aria-pressed="true">Arch</button></nav>
  </section>`

  customElements.define(tag, class extends HTMLElement {
    static observedAttributes = ['label']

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
      const raw = this.getAttribute('label')?.trim()
      const initial = raw || "Composition 01"
      $('.title').textContent = initial
      const emit = detail => this.dispatchEvent(new CustomEvent('layer-change', {
        bubbles: true, composed: true, detail
      }))
      const flash = (node, y=5, delay=0) => {
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
        node.getAnimations().filter(a=>a.id==='reveal').forEach(a=>a.cancel())
        node.animate([{opacity:.24,translate:'0 '+y+'px'}, {opacity:1,translate:'0 0'}],
          {id:'reveal',duration:310,delay,fill:'backwards',easing:'cubic-bezier(.2,.78,.22,1)'})
      }

      const nodes=$$('main button'),controls=$$('nav button')
      const layers=nodes.map((el,i)=>({name:el.ariaLabel,x:[11,52,31][i],y:[10,15,40][i],z:i+1,visible:true}))
      let top=3
      function draw(notify=true){
        layers.forEach(({x,y,z,visible},i)=>{
          Object.assign(nodes[i].style,{left:x+'%',top:y+'%',zIndex:z})
          nodes[i].hidden=!visible
          controls[i].setAttribute('aria-pressed',visible)
        })
        if(notify)emit({layers:layers.map(o=>({...o}))})
      }
      layers.forEach((layer,i)=>{
        const el=nodes[i]
        let origin
        const move=(x,y)=>{
          layer.x=Math.min(63,Math.max(4,x))
          layer.y=Math.min(43,Math.max(6,y))
          draw()
        }
        el.onpointerdown=e=>{
          if(!e.isPrimary || e.button!==0)return
          el.setPointerCapture(e.pointerId)
          origin={x:layer.x,y:layer.y,left:e.clientX,top:e.clientY}
          layer.z=++top;draw()
        }
        el.onpointermove=e=>{
          if(!el.hasPointerCapture(e.pointerId))return
          const r=$('main').getBoundingClientRect()
          move(origin.x+100*(e.clientX-origin.left)/r.width,origin.y+100*(e.clientY-origin.top)/r.height)
        }
        el.onkeydown=e=>{
          const step={ArrowLeft:[-2,0],ArrowRight:[2,0],ArrowDown:[0,2],ArrowUp:[0,-2]}[e.key]
          if(step){e.preventDefault();layer.z=++top;move(layer.x+step[0],layer.y+step[1])}
        }
        el.onclick=e=>{if(!e.detail){layer.z=++top;draw()}}
        controls[i].onclick=()=>{layer.visible=!layer.visible;draw();if(layer.visible)flash(el)}
      })
      draw(false)
    }
  })
})()

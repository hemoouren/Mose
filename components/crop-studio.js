(() => {
  const tag = 'motion-crop-studio'
  if (customElements.get(tag)) return
  const template = document.createElement('template')
  template.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
    :host {display:inline-block;vertical-align:middle;max-width:100%;width:405px;container-type:inline-size;text-align:left;color-scheme:light}
    :host([hidden]),[hidden] {display:none!important}
    *,*::before,*::after {box-sizing:border-box}
    .panel {display:block;position:relative;isolation:isolate;overflow:hidden;background:#fff;color:#1c1c1d;padding:6cqw;border-radius:7cqw;box-shadow:inset 0 0 0 1px #14141233;font:400 clamp(12px,4cqw,16px)/1.4 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",sans-serif;font-variant-numeric:tabular-nums;font-kerning:normal;-webkit-font-smoothing:antialiased;letter-spacing:0;-webkit-tap-highlight-color:transparent}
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
    .tabs [aria-pressed=true] {background:#fff;color:#111;box-shadow:0 0 0 1px #0003,0 1px 2px #0000000a}
    input[type=range] {width:100%;accent-color:var(--accent,#18181a);min-height:30px;display:block}
    .panel{background:#20211f;color:white;--accent:#f5f5ee;padding:4cqw}
    main{position:relative;isolation:isolate;overflow:hidden;background:#121214;border-radius:3cqw}
    main button{display:flex;width:100%;aspect-ratio:1.6;touch-action:none;cursor:move;position:relative;border-radius:0}
    main button:focus-visible{outline-offset:-3px}
    img{position:absolute;width:100%;left:50%;top:50%;transform-origin:0 0;pointer-events:none}
    i{position:absolute;border:1px solid #fff3;box-shadow:0 0 0 80cqw #05050a96;pointer-events:none}
    i::before,i::after{content:"";position:absolute;border:0 solid #fff3}
    i::before{inset:0 calc(100% / 3);border-inline-width:1px}
    i::after{inset:calc(100% / 3) 0;border-block-width:1px}
    nav{margin-top:3cqw}
    footer{margin-top:3cqw}
    output{min-width:11cqw}
    input[type=range]{--rail:color-mix(in srgb,currentColor 15%,transparent);--ink:var(--accent,currentColor);appearance:none;background:none;touch-action:pan-y}
    input[type=range]::-webkit-slider-runnable-track{height:4px;background:linear-gradient(to right,var(--ink) 0 var(--pos),var(--rail) var(--pos));border-radius:8px}
    input[type=range]::-moz-range-track{height:4px;background:linear-gradient(to right,var(--ink) 0 var(--pos),var(--rail) var(--pos));border-radius:8px}
    input[type=range]::-webkit-slider-thumb{appearance:none;width:14px;height:14px;border-radius:50%;background:var(--ink);margin-top:-5px;transition:scale .18s}
    input[type=range]::-moz-range-thumb{border:0;width:14px;height:14px;border-radius:50%;background:var(--ink);transition:scale .18s}
    input[type=range]:is(:hover,:active)::-webkit-slider-thumb{scale:1.16}
    input[type=range]:is(:hover,:active)::-moz-range-thumb{scale:1.16}
    main button:active:not(:disabled){scale:1}.tabs{background:#ffffff0d}output{font-size:.94em}
    @media (prefers-reduced-motion:reduce) {*,*::before,*::after {animation:none!important;transition:none!important}}
  </style>
  <section class="panel">
    <main><button type="button" aria-label="Drag or use arrow keys to reposition"><img src="media/amber.webp" alt=""><i></i></button></main><footer class="row"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"> <circle cx="11" cy="11" r="8" /> <line x1="21" x2="16.65" y1="21" y2="16.65" /> <line x1="11" x2="11" y1="8" y2="14" /> <line x1="8" x2="14" y1="11" y2="11" /> </svg><input type="range" aria-label="Zoom" min="100" max="220" value="120"><output></output></footer>
    <nav class="tabs"><button type="button" aria-pressed="true">1:1</button><button type="button" aria-pressed="false">4:5</button><button type="button" aria-pressed="false">16:9</button></nav>
  </section>`

  customElements.define(tag, class extends HTMLElement {
    static observedAttributes = ['zoom']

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
      const raw = this.getAttribute('zoom')?.trim()
      const initial = raw && Number.isFinite(+raw) ? +raw : 120

      const emit = detail => this.dispatchEvent(new CustomEvent('crop-change', {
        bubbles: true, composed: true, detail
      }))
      const select = (items, index) => items.forEach((item, i) =>
        item.setAttribute('aria-pressed', String(i === index)))

      const stage=$('main button'),modes=$$('nav button'),slider=$('input')
      const photo=$('img'),frame=$('i'),output=$('output')
      const reduced=matchMedia('(prefers-reduced-motion:reduce)')
      const ratios=[1,.8,16/9]
      let index=0,cx=.5,cy=.5,origin,scaleX,scaleY,animation=0
      slider.value=initial
      const source=()=>photo.naturalWidth/photo.naturalHeight||1
      function geometry(ratio){
        const h=Math.min(.84,1.36/ratio),w=h*ratio/1.6
        return {w,h,fit:Math.max(w,h*source()/1.6)}
      }
      let view=geometry(ratios[index]),target=view
      function crop(bounds){
        const sx=bounds.fit*slider.value/100,sy=sx*1.6/source()
        const width=Math.min(1,bounds.w/sx),height=Math.min(1,bounds.h/sy)
        const x=Math.max(0,Math.min(1-width,cx-width/2))
        const y=Math.max(0,Math.min(1-height,cy-height/2))
        return {sx,sy,x,y,width,height}
      }
      function draw(notify=true){
        const current=crop(view)
        scaleX=current.sx
        scaleY=current.sy
        cx=current.x+current.width/2
        cy=current.y+current.height/2
        frame.style.width=view.w*100+'%'
        frame.style.height=view.h*100+'%'
        photo.style.transform='scale('+scaleX+') translate('+(-cx*100)+'%,'+(-cy*100)+'%)'
        if(notify){
          const {x,y,width,height}=crop(target)
          emit({x,y,width,height,ratio:ratios[index],zoom:+slider.value})
        }
      }
      function changeMode(i){
        if(i===index)return
        cancelAnimationFrame(animation)
        select(modes,i)
        index=i
        target=geometry(ratios[i])
        const from=view,start=performance.now()
        // Interpolate the two fitted sizes together so the image covers the frame at every step.
        function tick(now,notify=false){
          const t=reduced.matches?1:Math.max(0,Math.min(1,(now-start)/310))
          const mix=key=>target[key]+(from[key]-target[key])*(1-t)**3
          view=t===1?target:{w:mix('w'),h:mix('h'),fit:mix('fit')}
          if(t<1)animation=requestAnimationFrame(tick)
          draw(notify)
        }
        tick(start,true)
      }
      stage.onpointerdown=e=>{
        if(!e.isPrimary)return
        stage.setPointerCapture(e.pointerId)
        origin={x:e.clientX,y:e.clientY}
      }
      stage.onpointermove=e=>{
        if(!stage.hasPointerCapture(e.pointerId))return
        const r=stage.getBoundingClientRect()
        cx-=(e.clientX-origin.x)/(r.width*scaleX)
        cy-=(e.clientY-origin.y)/(r.height*scaleY)
        origin={x:e.clientX,y:e.clientY}
        draw()
      }
      stage.onkeydown=e=>{
        const step={ArrowLeft:[1,0],ArrowRight:[-1,0],ArrowDown:[0,-1],ArrowUp:[0,1]}[e.key]
        if(step){e.preventDefault();cx+=step[0]*.025;cy+=step[1]*.025;draw()}
      }
      stage.onclick=e=>{if(!e.detail){cx=.5;cy=.5;draw()}}
      output.textContent=slider.value+'%'
      slider.oninput=()=>{output.textContent=slider.value+'%';draw()}
      modes.forEach((b,i)=>b.onclick=()=>changeMode(i))
      photo.onload=()=>{
        if(geometry(ratios[index]).fit===target.fit)return
        cancelAnimationFrame(animation)
        view=target=geometry(ratios[index])
        draw(false)
      }
      this.cleanup=()=>{cancelAnimationFrame(animation);photo.onload=null}
      draw(false)
      for (const slider of root.querySelectorAll('input[type=range]')) {
        const paintTrack=()=>{
          const low=Number(slider.min||0),high=Number(slider.max||100)
          slider.style.setProperty('--pos',(Number(slider.value)-low)/(high-low)*100+'%')
        }
        paintTrack()
        slider.addEventListener('input',paintTrack)
      }
    }
  })
})()

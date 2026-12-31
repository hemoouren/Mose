(() => {
  const tag = 'motion-issue-reader'
  if (customElements.get(tag)) return
  const template = document.createElement('template')
  template.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
    :host {display:inline-block;vertical-align:middle;max-width:100%;width:430px;container-type:inline-size;text-align:left;color-scheme:light}
    :host([hidden]),[hidden] {display:none!important}
    *,*::before,*::after {box-sizing:border-box}
    .panel {position:relative;isolation:isolate;overflow:hidden;background:#fff;color:#333;padding:5cqw;border-radius:2cqw;box-shadow:inset 0 0 0 1px #777f8c33;font:450 16px/1.4 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",sans-serif;font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased;letter-spacing:0}
    main{display:grid;grid-template-columns:49% 1fr;gap:5cqw;perspective:800px;align-items:center;touch-action:pan-y;user-select:none;cursor:grab}
    main:active{cursor:grabbing}
    figure{margin:0;aspect-ratio:4/5;transform-origin:var(--edge,left);animation:page .46s cubic-bezier(.2,.78,.22,1);transition:transform .38s cubic-bezier(.22,.85,.3,1)}
    img{display:block;width:100%;height:100%;object-fit:cover;-webkit-user-drag:none}
    @keyframes page{from{transform:rotateY(var(--tilt,-25deg));opacity:.15}}
    h2{font-size:6cqw;font-weight:500;line-height:1.08;letter-spacing:0;margin:0 0 2cqw}
    article span{display:block;font-size:max(11px,3cqw);opacity:.72}
    footer{display:flex;align-items:center;justify-content:space-between;gap:4cqw;margin-top:5cqw}
    button{border:0;background:#3333330a;color:inherit;display:grid;place-items:center;border-radius:50%;height:36px;width:36px;padding:0;cursor:pointer;touch-action:manipulation;transition:scale .18s ease-out,opacity .2s,background-color .22s}
    @media(hover:hover){button:hover:not(:disabled){background:#33333314}}
    button:active:not(:disabled){scale:.94;transition-duration:90ms}
    button:disabled{opacity:.42;cursor:default}
    :focus-visible{outline:2px solid #3338;outline-offset:2px}
    aside{background:#33333314;flex:1;height:2px;border-radius:2px}
    i{display:block;background:#333;height:100%;border-radius:inherit;transition:width .45s cubic-bezier(.22,.85,.3,1)}
    @media (prefers-reduced-motion:reduce) {*,*::before,*::after {animation:none!important;transition:none!important}}
  </style>
  <section class="panel">
    <main tabindex="0"><figure hidden><img src="media/pearl.webp" alt=""></figure><figure hidden><img src="media/mono.webp" alt=""></figure><figure hidden><img src="media/amber.webp" alt=""></figure><article aria-live="polite" aria-atomic="true"><h2></h2><span></span></article></main><footer><button type="button" aria-label="Previous page"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg></button><aside aria-hidden="true"><i></i></aside><button type="button" aria-label="Next page"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></button></footer>
  </section>`

  customElements.define(tag, class extends HTMLElement {
    static observedAttributes = ['issue']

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
    attributeChangedCallback() { if (this.isConnected) this.render() }

    render() {
      const root = this.shadowRoot
      root.replaceChildren(template.content.cloneNode(true))
      const $ = selector => root.querySelector(selector)
      const $$ = selector => Array.from(root.querySelectorAll(selector))
      const raw = this.getAttribute('issue')?.trim()
      const initial = raw || "Portrait Studies"
      $('.panel').setAttribute('aria-label',initial)
      const emit = detail => this.dispatchEvent(new CustomEvent('page-change', {
        bubbles: true, composed: true, detail
      }))
      const flash = (node, y=5, delay=0) => {
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
        node.getAnimations().filter(a=>a.id==='reveal').forEach(a=>a.cancel())
        node.animate([{opacity:.24,translate:'0 '+y+'px'}, {opacity:1,translate:'0 0'}],
          {id:'reveal',duration:310,delay,fill:'backwards',easing:'cubic-bezier(.2,.78,.22,1)'})
      }

      let page=1
      function draw(){
        $$('figure').forEach((el,i)=>el.hidden=i!==page-1)
        book.setAttribute('aria-label',initial+', page '+page+' of 3')
        $('h2').textContent=['Soft light','Silver grain','Afterglow'][page-1]
        $('span').textContent=['Milan, 08:12','London, 14:30','Paris, 18:05'][page-1]
        flash($('h2'),5,30);flash($('span'),6,68)
        $('i').style.width=100*page/3+'%'
        $$('button').forEach((b,i)=>b.disabled=page===(i?3:1))
      }
      const book=$('main')
      function turn(delta) {
        if (page+delta < 1 || page+delta > 3) return
        book.style.setProperty('--edge',delta>0?'left':'right')
        book.style.setProperty('--tilt',delta>0?'-25deg':'25deg')
        page+=delta
        draw()
        emit({issue:initial,page})
      }
      $$('button').forEach((button,i)=>button.onclick=()=>turn(i?1:-1))
      $('.panel').onkeydown=e=>{
        if (e.key!=='ArrowRight' && e.key!=='ArrowLeft') return
        e.preventDefault()
        e.stopPropagation()
        turn(e.key==='ArrowRight'?1:-1)
      }
      let drag
      book.onpointerdown=e=>{
        if(!e.isPrimary||e.button!==0)return
        drag={id:e.pointerId,x:e.clientX,t:e.timeStamp}
        book.setPointerCapture(e.pointerId)
      }
      book.onpointermove=e=>{
        if(drag?.id!==e.pointerId||matchMedia('(prefers-reduced-motion: reduce)').matches)return
        const d=e.clientX-drag.x,el=$('figure:not([hidden])')
        el.style.transition='none';el.style.transformOrigin=d<0?'left':'right';
        el.style.transform='perspective(600px) rotateY('+Math.max(-55,Math.min(55,85*d/book.offsetWidth))+'deg)'
      }
      const finish=e=>{
        if(drag?.id!==e.pointerId)return
        const d=e.clientX-drag.x,t=e.timeStamp-drag.t,el=$('figure:not([hidden])')
        drag=null;el.style.transition='';el.style.transform='';el.style.transformOrigin=''
        if(e.type==='pointerup'&&Math.abs(d)>(t<210?13:book.offsetWidth*.14))turn(d<0?1:-1)
      }
      book.onpointerup=book.onlostpointercapture=book.onpointercancel=finish
      draw()
    }
  })
})()

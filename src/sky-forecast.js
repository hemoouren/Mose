(() => {
  const tag = 'motion-sky-forecast'
  if (customElements.get(tag)) return
  const template = document.createElement('template')
  template.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
  :host{display:block;max-width:100%;width:min(100%,var(--card-width,370px));min-width:0;container-type:inline-size;color-scheme:light;text-align:left;vertical-align:middle;font:400 clamp(12px,4cqw,16px)/1.35 "Inter Tight",-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC",sans-serif;-webkit-font-smoothing:antialiased;color:#16171a;letter-spacing:0;font-feature-settings:"ss01","cv11";--ease:cubic-bezier(.22,.85,.21,1);--spring:cubic-bezier(.24,.93,.23,1.09)}
  :host([hidden]),[hidden]{display:none!important}
  *,*:before,*:after{box-sizing:border-box}
  article{position:relative;isolation:isolate;background:white;overflow:hidden;border-radius:7cqw;border:1px solid rgba(102,108,120,.2);user-select:none;-webkit-user-select:none}
  svg{display:block;flex:none}
  button{cursor:pointer;color:inherit;border:0;background:transparent;display:flex;align-items:center;justify-content:center;gap:1.6cqw;padding:0;margin:0;font:inherit;letter-spacing:inherit;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:color .21s,background .26s,scale .24s var(--ease)}
  button:focus-visible{outline:2px solid #3869b8;outline-offset:-3px}
  .row{display:flex;align-items:center;justify-content:space-between;gap:2cqw}
  .name{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;min-width:0}
  b,strong{font-weight:500}
  small{font-size:.85em;color:#72747a;letter-spacing:0}
  output{font-variant-numeric:tabular-nums}
  @media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}

  :host{--card-width:354px}
  article{padding:2cqw;touch-action:pan-y}
  section{position:relative;isolation:isolate;overflow:hidden;border-radius:5.35cqw;display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;color:white;background:#384d65;aspect-ratio:1.5;padding:5.4cqw;cursor:ew-resize}
  section img,.light,.shade{position:absolute;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none}
  section img{object-fit:cover;object-position:50% 43%;transform:scale(1.13) translateX(1.2%);transition:transform 1.05s var(--ease),filter .72s;filter:brightness(.99) saturate(.94)}
  .light{background:radial-gradient(ellipse at 94% 12%,#ffe3a0 0%,#ffa55266 28%,#d0361200 78%);opacity:.12;transition:opacity .84s}
  .shade{background:linear-gradient(105deg,#111b28a8 2%,#111b2833 52%,#111b2800 79%),linear-gradient(0deg,#09121970 0%,#08111c00 53%)}
  [data-at="0"] img{filter:brightness(1.04) saturate(.61) contrast(.84);transform:scale(1.14) translateX(5%)}
  [data-at="2"] img{filter:saturate(1.2) sepia(.15) brightness(.74);transform:scale(1.12) translateX(-2.4%)}
  [data-at="2"] .light{opacity:.84}
  [data-at="3"] img{filter:brightness(.53) contrast(1.05) saturate(.33);transform:scale(1.14) translateX(-5%)}
  [data-at="3"] .light{opacity:0}
  section:before{content:'';position:absolute;inset:0;background:#173a6b;mix-blend-mode:hard-light;opacity:0;transition:opacity .75s}
  [data-at="3"] section:before{opacity:.89}
  header{position:relative;max-width:95%;font-size:4.4cqw;font-weight:400;letter-spacing:0}
  header svg{width:4.8cqw}
  .weather{position:relative;display:flex;align-items:flex-start;flex-direction:column;gap:1.5cqw}
  output{font-size:20cqw;font-weight:400;line-height:.95;letter-spacing:0;font-variant-numeric:normal}
  .weather span{font-size:4.2cqw;font-weight:400}
  nav{background:white;position:relative;display:grid;grid-template-columns:repeat(4,1fr);isolation:isolate;margin:2.2cqw .5cqw .6cqw}
  nav:before{content:"";position:absolute;z-index:-1;top:.5cqw;bottom:.5cqw;left:0;width:25%;background:#f1f4f8;border-radius:4.5cqw;transform:translateX(calc(100% * var(--at,1)));transition:transform .38s var(--spring)}
  nav button{flex-direction:column;gap:2cqw;padding:3.5cqw 0;border-radius:4.5cqw;font-size:3.7cqw;font-weight:400;color:#777c83;touch-action:pan-y}
  nav [aria-pressed=true],nav button:hover{color:#16181e}
  nav svg{width:6.5cqw;height:6.5cqw;transition:transform .42s var(--spring),color .24s;stroke-width:1.7;color:#595d64}
  nav [aria-pressed=true] svg{transform:scale(1.12)}
  nav :is(:nth-child(1),:nth-child(2),:nth-child(3))[aria-pressed=true] svg{color:#ef9415}
  nav :nth-child(4)[aria-pressed=true] svg{color:#4c6393}
  nav svg circle{fill:currentColor}
  nav button:active{scale:.91}
</style>
  <article>
    <section>
      <img alt="" draggable="false"/>
      <div class="light"></div><div class="shade"></div>
      <header class="row"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 10.2 20.1 3q1.5-.5.9 1l-7.3 17Q13 22.4 12 21l-2.2-7L3 12q-1.5-1 0-1.8Z"/></svg><span class="name"></span></header>
      <div class="weather" aria-live="polite"><output></output><span></span></div>
    </section>
    <nav aria-label="Hour"><button type="button">9 AM<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="M20 12h2"/><path d="m19.07 4.93-1.41 1.41"/><path d="M15.947 12.65a4 4 0 0 0-5.925-4.128"/><path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"/></svg></button><button type="button">Noon<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg></button><button type="button">6 PM<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 10V2"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m16 6-4 4-4-4"/><path d="M16 18a4 4 0 0 0-8 0"/></svg></button><button type="button">9 PM<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/></svg></button></nav>
  </article>`

  customElements.define(tag, class extends HTMLElement {
    static observedAttributes = ["city"]
    constructor() {
      super()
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
      const $ = selector => root.querySelector(selector)
      const all = selector => Array.from(root.querySelectorAll(selector))
      const attr = (name,fallback) => this.getAttribute(name)?.trim() || fallback
      const reduced = matchMedia('(prefers-reduced-motion: reduce)')
      const emit = detail => this.dispatchEvent(new CustomEvent('hour-select',{detail,bubbles:true,composed:true}))
      const appear = (node,distance=5,delay=0) => {
        if (reduced.matches) return
        node.getAnimations().filter(a=>a.id==='mk-reveal').forEach(a=>a.cancel())
        node.animate([{opacity:.16,transform:'translateY('+distance+'px)'},{opacity:1,transform:'none'}],
          {id:'mk-reveal',duration:315,delay,fill:'backwards',easing:'cubic-bezier(.2,.8,.2,1)'})
      }
      // A pointer previews values while dragging, then commits once on release.
      const scrub = (items,control,choose,initial=0,locate) => {
        let selected=initial,shown=initial,drag
        const pick=(index,commit=false)=>{
          if(index<0||index>=items.length)return
          if(commit)selected=index
          if(shown!==index||commit)choose(index,commit,shown!==index)
          shown=index
        }
        const at=e=>{
          if(locate)return locate(e.clientX,e.clientY)
          const r=control.getBoundingClientRect()
          return Math.max(0,Math.min(items.length-1,Math.floor((e.clientX-r.left)*items.length/r.width)))
        }
        items.forEach((btn,i)=>{
          btn.onclick=e=>{if(!e.detail||!control.contains(btn))pick(i,true)}
          btn.onkeydown=e=>{
            const offset={ArrowLeft:-1,ArrowRight:1,ArrowUp:-1,ArrowDown:1}[e.key]
            if(!offset)return
            e.preventDefault()
            const next=(i+offset+items.length)%items.length
            items[next].focus({preventScroll:true})
            pick(next,true)
          }
        })
        control.onpointerdown=e=>{
          if(!e.isPrimary||e.button!==0)return
          drag=e.pointerId
          control.setPointerCapture(drag)
          pick(at(e))
        }
        control.onpointermove=e=>{if(drag===e.pointerId)pick(at(e))}
        control.onpointerup=e=>{
          if(drag!==e.pointerId)return
          drag=undefined
          const atRelease=at(e)
          pick(atRelease<0?shown:atRelease,true)
        }
        control.onpointercancel=control.onlostpointercapture=e=>{
          if(drag!==e.pointerId)return
          drag=undefined
          pick(selected)
        }
        choose(initial,false,false)
      }
      $('img').src='media/coast.webp'
      this.sync=()=>{$('.name').textContent=attr('city','San Francisco')}
      const article=$('article'),buttons=all('button')
      let current=1
      scrub(buttons,article,(i,commit,changed)=>{
        const celsius=[18,23,20,16][i],hour=[9,12,18,21][i]
        if(changed||!article.hasAttribute('data-at')){
          article.dataset.at=i
          article.style.setProperty('--at',i)
          buttons.forEach((button,j)=>button.setAttribute('aria-pressed',String(j===i)))
          $('output').textContent=celsius+'°'
          $('.weather span').textContent=['Partly cloudy','Mostly sunny','Sunset','Clear night'][i]
          if(changed){
            const sign=current<i?1:-1
            appear($('output'),sign*8)
            appear($('.weather span'),sign*4,48)
          }
          current=i
        }
        if(commit)emit({city:$('.name').textContent,hour,celsius})
      },1,(x)=>{
        const r=$('nav').getBoundingClientRect()
        return Math.max(0,Math.min(3,Math.floor(4*(x-r.left)/r.width)))
      })
    }
    connectedCallback(){this.sync()}
    attributeChangedCallback(){this.sync()}
  })
})()

(() => {
  const tag = 'motion-market-candles';
  if(customElements.get(tag))return;
  const template=document.createElement('template');
  template.innerHTML=`<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
    :host{display:block;width:min(100%,420px);color-scheme:dark;font:400 14px/1.4 "Inter Tight",system-ui,sans-serif;color:#fafafa;letter-spacing:0;container-type:inline-size;font-variant-numeric:tabular-nums}
    *{box-sizing:border-box}
    article{padding:20px 20px 16px;background:#191a1d;border-radius:24px;user-select:none;-webkit-user-select:none}
    header,nav,.summary{display:flex;align-items:center}
    header{justify-content:space-between;gap:8px}
    header div{display:flex;align-items:center;gap:6px;min-width:0;color:#999da6}
    b{color:#f1f2f5;font-weight:520;white-space:nowrap;text-overflow:ellipsis;overflow:hidden}
    button{appearance:none;color:inherit;display:grid;place-items:center;padding:0;border:none;background:transparent;font:inherit;letter-spacing:0;cursor:pointer;position:relative;-webkit-tap-highlight-color:transparent}
    button:focus-visible{outline:2px solid #3869b8;outline-offset:2px}
    nav{flex:none;padding:4px;position:relative;border-radius:32px;background:#25262b}
    nav:before{content:"";width:40px;height:26px;border-radius:20px;background:#414349;position:absolute;transform:translateX(var(--pos,0));transition:transform .34s cubic-bezier(.21,1.1,.3,1)}
    nav button{font-size:12px;height:26px;width:40px;color:#bfc1c7;transition:color .2s}
    nav [aria-pressed=true]{color:white}
    .summary{gap:10px;margin-top:2px}
    strong{display:flex;align-items:center;font-size:clamp(28px,9cqw,38px);line-height:1.24;font-weight:500}
    .slot{display:inline-grid;overflow:hidden;height:1.24em;position:relative;mask-image:linear-gradient(transparent,black 14%,black 86%,transparent)}
    .slot span{display:block;grid-area:1/1;min-width:.62em;text-align:center}
    .gain{font-size:12px;color:#82e2b0;background:#76deb113;padding:4px 8px;border-radius:8px}
    .gain.down{background:#ff796916;color:#ffa28f}
    .plot{margin-top:8px;position:relative;padding-top:32px}
    section{display:flex;height:clamp(116px,34cqw,150px);position:relative;touch-action:pan-y;isolation:isolate}
    section:before{content:"";position:absolute;inset:0;z-index:-1;background:repeating-linear-gradient(0deg,transparent 0 calc(25% - 1px),#ffffff0a calc(25% - 1px) 25%)}
    section button{height:100%;flex:1;cursor:crosshair;border-radius:6px;transition:opacity .16s}
    section button:focus-visible{outline:none}
    section:has([aria-current=true]) button:not([aria-current=true]){opacity:.54}
    i,em{position:absolute;display:block;width:47%;background:currentColor;border-radius:2px;transition:top .46s cubic-bezier(.2,.87,.23,1),height .46s cubic-bezier(.2,.87,.23,1),background-color .32s}
    em{width:1.5px}
    .rail,time{position:absolute;pointer-events:none;transition:transform .24s cubic-bezier(.19,.89,.27,1)}
    .rail{opacity:0;top:32px;bottom:0;width:calc(100% / 19);background:#ffffff0e;border:1px solid #ffffff33;border-radius:8px}
    .plot.on .rail{opacity:1}
    time{top:0;left:0;font-size:11px;border-radius:8px;padding:4px 8px;background:#36383e;color:#f5f5f7;opacity:0;transition:transform .24s cubic-bezier(.19,.89,.27,1),opacity .16s}
    .plot.on time{opacity:1}
    @container(max-width:340px){article{padding:16px}header{font-size:12px}.summary{gap:6px}}
    @media(prefers-reduced-motion:reduce){*,*:before{transition:none!important}}
  </style>
  <article>
    <header><div><b></b> / USD</div><nav aria-label="Period"><button>1D</button><button>1W</button></nav></header>
    <div class="summary"><strong role="img"></strong><span class="gain"></span></div>
    <div class="plot"><div class="rail"></div><time></time><section aria-label="Candlestick chart"></section></div>
  </article>`;
  customElements.define(tag,class extends HTMLElement{
    static observedAttributes=['symbol'];
    constructor(){
      super();
      const root=this.attachShadow({mode:'open'});
      // Focus stays on the control during drag. Only keyboard navigation needs a ring.
      const keyboard = () => this.removeAttribute('data-mk-pointer');
      this.addEventListener('pointerdown', () => {
        this.setAttribute('data-mk-pointer', '');
      }, true);
      this.addEventListener('keydown', event => {
        if (/^(Tab|Arrow|Home|End|Page)/.test(event.key)) keyboard();
      }, true);
      this.addEventListener('blur', keyboard);
      root.append(template.content.cloneNode(true));
      const $=s=>root.querySelector(s),plot=$('.plot'),chart=$('section'),price=$('strong'),tip=$('time');
      const reduced=matchMedia('(prefers-reduced-motion: reduce)');
      const quotes=[[77.52,81.05,80.17,82.29,86.04,81.27,79.18,81.53,84.74,85.36,82.27,80.57,82.36,78.48,82.17,85.91,84.22,88.37,91.13,86.43],
                    [67.20,71.74,74.12,70.67,66.24,62.45,65.37,69.33,73.24,69.08,67.24,64.81,71.20,76.20,73.27,76.68,78.45,74.16,72.12,75.36]];
      const buttons=Array.from({length:19},()=>{
        const el=document.createElement('button');
        el.innerHTML='<em></em><i></i>';
        chart.append(el);
        return el;
      });
      let values=[],period=0,previous=0,selected=-1;
      // Each digit rolls independently. A new pointer sample interrupts the previous roll.
      const slots=Array.from('$00.00',char=>{
        if(char!=='0'){price.append(char);return null}
        const cell=document.createElement('div');
        cell.className='slot';price.append(cell);return cell;
      });
      const readout=value=>{
        const text='$'+value.toFixed(2);
        price.setAttribute('aria-label',text);
        const direction=value>previous?1:-1;
        slots.forEach((cell,j)=>{
          if(!cell||cell.lastChild?.textContent===text[j])return;
          const old=cell.lastChild,next=document.createElement('span');
          next.textContent=text[j];
          cell.replaceChildren(next);
          if(!old||reduced.matches)return;
          old.getAnimations().forEach(a=>a.cancel());
          cell.prepend(old);
          const timing={duration:240+8*j,easing:'cubic-bezier(.21,.84,.29,1)'};
          old.animate([{translate:'0 0',opacity:1},{translate:'0 '+(-direction*102)+'%',opacity:0}],timing).onfinish=()=>old.remove();
          next.animate([{translate:'0 '+(direction*102)+'%',opacity:.3},{translate:'0 0',opacity:1}],timing);
        });
        previous=value;
        const gain=100*(value/quotes[period][0]-1);
        $('.gain').classList.toggle('down',gain<0);
        $('.gain').textContent=(gain>=0?'+':'')+gain.toFixed(2)+'%';
      };
      const position=()=>{
        if(selected<0)return;
        const width=chart.offsetWidth,center=(selected+.5)*width/buttons.length;
        tip.style.transform='translateX('+Math.min(width-tip.offsetWidth,Math.max(0,center-tip.offsetWidth*.5))+'px)';
        $('.rail').style.transform='translateX('+(selected*100)+'%)';
      };
      const select=(i,notify=true)=>{
        if(i===selected)return;
        if(selected>=0)buttons[selected].removeAttribute('aria-current');
        selected=i;plot.classList.toggle('on',i>=0);
        const index=i<0?18:i,ohlc=values[index];
        if(i>=0){
          buttons[i].setAttribute('aria-current','true');
          tip.textContent=period?'Jun '+(i+1):String(5+i).padStart(2,'0')+':00';
          position();
        }
        readout(ohlc[3]);
        if(notify)this.dispatchEvent(new CustomEvent('candle-select',{bubbles:true,composed:true,detail:{period:period?'1W':'1D',index,ohlc:ohlc.slice()}}));
      };
      const render=(n,notify)=>{
        period=n;
        const data=quotes[period],top=Math.max(...data)+3,bottom=Math.min(...data)-3,unit=100/(top-bottom);
        $('nav').style.setProperty('--pos',period?'100%':'0%');
        root.querySelectorAll('nav button').forEach((b,i)=>b.setAttribute('aria-pressed',i===period));
        values=buttons.map((b,i)=>{
          const o=data[i],c=data[i+1],hi=Math.max(o,c),lo=Math.min(o,c);
          const h=+(hi+1.1+(i%4)*.5).toFixed(2),l=+(lo-1.2-(i%5)*.4).toFixed(2);
          b.style.color=c>=o?'#72dcac':'#fa877b';
          b.setAttribute('aria-label','Open '+o+', high '+h+', low '+l+', close '+c);
          b.removeAttribute('aria-current');b.tabIndex=i===18?0:-1;
          for(const [el,a,z] of [[b.firstChild,h,l],[b.lastChild,hi,lo]]){
            el.style.top=(top-a)*unit+'%';el.style.height=(a-z)*unit+'%';
          }
          if(!reduced.matches){
            b.getAnimations().forEach(a=>a.cancel());
            b.animate([{scale:'1 .16',opacity:.25},{scale:'1 1',opacity:1}],{duration:390,delay:10*i,easing:'cubic-bezier(.22,.85,.32,1)',fill:'backwards'});
          }
          return [o,h,l,c];
        });
        selected=-2;select(-1,notify);
      };
      buttons.forEach((b,i)=>{
        b.onclick=b.onfocus=()=>select(i);
        b.onkeydown=e=>{
          const k={ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:18}[e.key];
          if(k==null)return;
          e.preventDefault();b.tabIndex=-1;
          const target=buttons[Math.max(0,Math.min(18,k))];
          target.tabIndex=0;target.focus({preventScroll:true});
        };
      });
      chart.onpointerdown=chart.onpointermove=e=>{
        if(e.pointerType!=='mouse'&&!e.buttons&&e.type==='pointermove')return;
        const r=chart.getBoundingClientRect();
        select(Math.max(0,Math.min(18,Math.floor((e.clientX-r.left)*19/r.width))));
      };
      chart.onpointerleave=e=>{if(e.pointerType==='mouse')select(-1,false)};
      chart.onfocusout=e=>{if(!chart.contains(e.relatedTarget))select(-1,false)};
      root.querySelectorAll('nav button').forEach((b,i)=>b.onclick=()=>{if(i!==period)render(i,true)});
      this.resize=new ResizeObserver(position);
      render(0,false);
    }
    connectedCallback(){this.attributeChangedCallback();this.resize.observe(this)}
    disconnectedCallback(){this.resize.disconnect()}
    attributeChangedCallback(){this.shadowRoot.querySelector('b').textContent=this.getAttribute('symbol')||'FLUX'}
  });
})();

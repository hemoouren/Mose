/* Kubai Icons • https://github.com/kubai087/kubai-icons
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
(() => {
  const tag='motion-recipe-scale';
  if (customElements.get(tag)) return;
  const template=document.createElement('template');
  template.innerHTML=`<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
    :host{display:block;width:min(100%,360px);container-type:inline-size;color-scheme:light;
      color:#17181a;font:400 15px/1.25 'Inter Tight',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;
      -webkit-font-smoothing:antialiased;font-feature-settings:"ss01","cv11";letter-spacing:0;
      --ease:cubic-bezier(.22,.85,.25,1);--spring:cubic-bezier(.2,1.19,.28,1);--line:#777f8c33}
    :host([hidden]),[hidden]{display:none!important}
    *,*::before,*::after{box-sizing:border-box}
    button,input{font:inherit;letter-spacing:inherit;border:0;margin:0;padding:0;background:none;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
    button{touch-action:manipulation}
    button:focus-visible{outline:2px solid #3869b8;outline-offset:3px}
    img,svg{display:block;pointer-events:none;user-select:none}
    .row{display:flex;align-items:center;justify-content:space-between}
    .panel{background:#fff;border-radius:6cqw;border:1px solid var(--line)}
    .panel{padding:2.25cqw}
    figure{height:42cqw;background:#eff0f2;overflow:hidden;margin:0;border-radius:4.6cqw;position:relative}
    img{width:100%;height:100%;object-fit:cover;object-position:center 53%;transition:transform .68s var(--ease)}
    article:hover img{transform:scale(1.035)}
    header{margin:4.6cqw 3.3cqw 3.2cqw;gap:1.5cqw}
    h2{font-size:6.4cqw;letter-spacing:0;font-weight:500;margin:0;line-height:1.18}
    nav{background:#f4f5f5;border-radius:99px;padding:.75cqw;gap:.4cqw}
    nav button{width:9cqw;min-width:26px;aspect-ratio:1;border-radius:50%;display:grid;place-items:center;transition:background-color .22s,scale .19s var(--spring)}
    nav svg{width:4.8cqw;height:4.8cqw}
    nav button:enabled:hover{background:white}
    nav button:active{scale:.86}
    button:disabled{cursor:default;opacity:.35}
    nav output{display:flex;align-items:center;gap:1cqw;min-width:8.5cqw;justify-content:center;font-size:4.3cqw;font-weight:500;font-variant-numeric:tabular-nums}
    output svg{width:3.9cqw;height:3.9cqw}
    main{padding:0 3.3cqw 1.3cqw}
    main button{gap:2.9cqw;width:100%;height:11.25cqw;min-height:33px;font-size:clamp(13px,4.2cqw,16px);font-weight:400;
      border-top:1px solid var(--line);transition:color .28s var(--ease)}
    main i{width:5.1cqw;min-width:15px;aspect-ratio:1;border-radius:50%;box-shadow:inset 0 0 0 1.3px #c4c5c733;display:grid;place-items:center;transition:.28s var(--ease)}
    main svg{width:69%;height:auto;opacity:0;scale:.55;stroke-width:2.6;transition:.27s var(--spring)}
    main span{position:relative}
    main span:after{content:'';position:absolute;inset:54% 0 auto;height:1px;background:currentColor;transform:scaleX(0);transform-origin:left;transition:.3s var(--ease)}
    main b{margin-left:auto;color:#757678;font-size:.95em;font-weight:400;font-variant-numeric:tabular-nums}
    [aria-pressed=true]{color:#8d8d8d}
    [aria-pressed=true] i{background:#ffda4b;box-shadow:none;color:#28251b}
    [aria-pressed=true] span:after{transform:scaleX(1)}
    [aria-pressed=true] i svg{opacity:1;scale:1}
    button:hover i{scale:1.08}
    button:active i{scale:.9}
    @media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important}}
  </style>
  <article class="panel">
    <figure><img src="media/pasta.webp" alt=""></figure>
    <header class="row"><h2>Lemon pasta</h2>
      <nav class="row" aria-label="食用人数"><button type="button" aria-label="减少一份"><svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 12h13"/></svg></button>
        <output aria-label="份数"><svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-8 9a8 6 0 0 1 16 0Z"/></svg><span></span></output>
        <button type="button" aria-label="增加一份"><svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.75L12 20.25M3.75 12L20.25 12"/></svg></button></nav>
    </header>
    <main><button class="row" type="button" aria-pressed="false"><i><svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3.75 11.788L9.543 17.58L20.25 5.82"/></svg></i><span>Spaghetti</span><b></b></button>
    <button class="row" type="button" aria-pressed="false"><i><svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3.75 11.788L9.543 17.58L20.25 5.82"/></svg></i><span>Lemon</span><b></b></button>
    <button class="row" type="button" aria-pressed="false"><i><svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3.75 11.788L9.543 17.58L20.25 5.82"/></svg></i><span>Butter</span><b></b></button>
    <button class="row" type="button" aria-pressed="false"><i><svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3.75 11.788L9.543 17.58L20.25 5.82"/></svg></i><span>Parmesan</span><b></b></button></main>
  </article>`;
  customElements.define(tag,class extends HTMLElement {
    static observedAttributes=['servings'];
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
      const $=s=>root.querySelector(s),all=s=>Array.from(root.querySelectorAll(s));
      const reduced=matchMedia('(prefers-reduced-motion: reduce)');
      const emit=detail=>this.dispatchEvent(new CustomEvent('recipe-change',{bubbles:true,composed:true,detail}));
      let servings=3;
      const ingredients=all('main button'),controls=all('nav button');
      const updateNumber=(el,next,dir,delay=0)=>{
        if(el.textContent===next)return;
        const animate=el.textContent&&!reduced.matches;
        el.textContent=next;
        if(!animate)return;
        el.getAnimations().forEach(a=>a.cancel());
        el.animate([{opacity:.14,translate:'0 '+dir*5+'px'},{opacity:1,translate:'none'}],
          {duration:240,delay,fill:'backwards',easing:'cubic-bezier(.22,.85,.25,1)'});
      };
      const draw=(n,send=true)=>{
        const dir=n>servings?1:-1;
        servings=Math.min(6,Math.max(1,Math.round(n)));
        const grams=[90,25,12,18].map(g=>g*servings),ready=[];
        updateNumber($('output span'),String(servings),dir);
        controls[0].disabled=servings===1;controls[1].disabled=servings===6;
        ingredients.forEach((b,i)=>{
          updateNumber(b.querySelector('b'),grams[i]+' g',dir,i*23);
          if(b.getAttribute('aria-pressed')==='true')ready.push(b.querySelector('span').textContent);
        });
        if(send)emit({servings,grams,ready});
      };
      controls.forEach((b,i)=>b.onclick=()=>draw(servings+(i?1:-1)));
      ingredients.forEach(b=>b.onclick=()=>{
        b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');
        draw(servings);
      });
      this.update=n=>draw(n,false);
    }
    connectedCallback(){this.read()}
    attributeChangedCallback(){if(this.isConnected)this.read()}
    read(){
      const raw=this.getAttribute('servings')?.trim();
      this.update(raw && Number.isFinite(+raw) ? +raw : 3);
    }
  });
})();

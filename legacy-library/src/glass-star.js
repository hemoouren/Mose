(() => {
  const tag = 'motion-glass-star';
  if (customElements.get(tag)) return;
  // One turn is a 12 × 10 atlas. Only the selected frame is composited.
  const atlas = new Image();
  atlas.src = 'media/prism.webp';
  const wrap = n => (n % 120 + 120) % 120;

  class GlassStar extends HTMLElement {
    static get observedAttributes() { return ['angle', 'size']; }
    constructor() {
      super();
      const root = this.attachShadow({mode:'open'});
      // Focus stays on the control during drag. Only keyboard navigation needs a ring.
      const keyboard = () => this.removeAttribute('data-mk-pointer');
      this.addEventListener('pointerdown', () => {
        this.setAttribute('data-mk-pointer', '');
      }, true);
      this.addEventListener('keydown', event => {
        if (/^(Tab|Arrow|Home|End|Page)/.test(event.key)) keyboard();
      }, true);
      this.addEventListener('blur', keyboard);
      root.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
        :host {display:block; width:var(--prism-size,320px); max-width:100%; aspect-ratio:1}
        button {position:relative; display:block; width:100%; height:100%; border:0; background:none;
          padding:0; border-radius:50%; overflow:clip; user-select:none; touch-action:none; cursor:grab; -webkit-tap-highlight-color:transparent}
        button:active {cursor:grabbing}
        button:focus-visible {outline:2px solid #3869b8; outline-offset:5px}
        .ring {position:absolute; inset:1.8%; border-radius:50%; background:
          repeating-conic-gradient(from -.38deg, #87898d78 0 .76deg, transparent .76deg 30deg);
          mask:radial-gradient(circle at center, transparent 65%, black 65.3%,black 70.5%,transparent 70.8%)}
        .fine {background:repeating-conic-gradient(from -.2deg,#94999f71 0 .4deg,transparent .4deg 6deg);
          mask:radial-gradient(circle at center, transparent 67.8%, black 68%,black 70.5%,transparent 70.8%)}
        .pointer {position:absolute; inset:2%}
        .pointer::after {content:''; display:block; width:3.2%; aspect-ratio:1; background:#3460ff;
          border-radius:50%; margin:.2% auto; box-shadow:0 0 0 3px #5089ff33}
        .base {position:absolute; left:22%; bottom:7%; width:56%; height:7%;
          background:radial-gradient(ellipse, #131c3036,transparent 69%); filter:blur(3px)}
        canvas {position:absolute; top:5%; left:8%; width:84%; height:84%; transition:scale .25s;
          filter:drop-shadow(0 4px 9px #1118200a)}
        button:hover canvas {scale:1.04}
        button:active canvas {scale:.94}
        @media(prefers-reduced-motion:reduce) {canvas {transition:none}}

        :host{font-family:"Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;font-optical-sizing:auto;font-kerning:normal;font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent;text-rendering:optimizeLegibility}
        :where(button,input,select,textarea){font-family:inherit;font-variant-numeric:inherit}
        :where(button,[role=button],input):focus-visible{outline:2px solid #3869b8;outline-offset:3px}
        .ring{cursor:grab}.ring:active{cursor:grabbing}
        @media(hover:hover) and (prefers-reduced-motion:no-preference){
          button:not(:disabled):hover{filter:brightness(1.045)}
          button:not(:disabled):active{filter:brightness(.94)}
        }
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition-duration:0s!important;animation-duration:.001ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}
      </style>
      <button type="button" aria-label="旋转玻璃星，可拖动或按左右方向键">
        <span class="ring"></span><span class="ring fine"></span><span class="pointer"></span>
        <span class="base"></span><canvas width="320" height="320"></canvas>
      </button>`;
      this.button = root.querySelector('button');
      this.pointer = root.querySelector('.pointer');
      this.ctx = root.querySelector('canvas').getContext('2d');
      this.reduced = matchMedia('(prefers-reduced-motion: reduce)');
      this.frame = 0;
      this.button.onpointerdown = e => {
        if (!e.isPrimary || e.button !== 0) return;
        this.button.setPointerCapture(e.pointerId);
        cancelAnimationFrame(this.raf);
        this.drag = {id:e.pointerId, x:e.clientX, start:e.clientX, t:e.timeStamp, speed:0};
        this.moved = false;
      };
      this.button.onpointermove = e => {
        const d = this.drag;
        if (!d || e.pointerId !== d.id) return;
        const delta = (e.clientX - d.x) * 120 / Math.max(this.clientWidth,1);
        d.speed = Math.max(-.55, Math.min(.55, delta / Math.max(5, e.timeStamp - d.t)));
        d.t = e.timeStamp;
        d.x = e.clientX;
        if (Math.abs(d.start - d.x) > 3) this.moved = true;
        this.draw(this.frame + delta);
      };
      this.button.onlostpointercapture = e => {
        const d = this.drag;
        if (!d || d.id !== e.pointerId) return;
        this.drag = null;
        if (this.moved) this.animate(e.timeStamp - d.t > 110 ? 0 : d.speed * 210);
      };
      this.button.onclick = e => {
        if (!e.detail || !this.moved) this.animate(60);
      };
      this.button.onkeydown = e => {
        if (!['ArrowRight','ArrowLeft','Home'].includes(e.key)) return;
        e.preventDefault();
        this.animate(e.key === 'Home' ? -this.frame : e.key === 'ArrowRight' ? 5 : -5);
      };
    }
    connectedCallback() {
      this.attributeChangedCallback('size');
      this.attributeChangedCallback('angle');
      this.loaded = () => {
        this.draw(this.frame);
        if (!this.reduced.matches && !this.drag && !this.hasAttribute('angle')) this.animate(60, false);
      };
      if (atlas.naturalWidth) this.loaded();
      else atlas.addEventListener('load', this.loaded, {once:true});
    }
    disconnectedCallback() {
      atlas.removeEventListener('load', this.loaded);
      cancelAnimationFrame(this.raf);
      this.drag = null;
    }
    attributeChangedCallback(name) {
      if (name === 'size') {
        this.style.setProperty('--prism-size', Math.min(410, Math.max(80, Number(this.getAttribute('size')) || 320))+'px');
      } else {
        cancelAnimationFrame(this.raf);
        const angle = Number(this.getAttribute('angle'));
        this.draw(Number.isFinite(angle) ? angle/3 : 0);
      }
    }
    draw(frame) {
      this.frame = wrap(frame);
      const i = wrap(Math.round(frame));
      this.pointer.style.transform = 'rotate('+frame*3+'deg)';
      if (!atlas.naturalWidth) return;
      this.ctx.clearRect(0,0,320,320);
      this.ctx.drawImage(atlas, i%12*320, Math.floor(i/12)*320, 320,320, 0,0,320,320);
    }
    animate(delta, notify=true) {
      cancelAnimationFrame(this.raf);
      const from = this.frame, start = performance.now();
      const step = now => {
        const p = this.reduced.matches || !delta ? 1 : Math.min(1,(now-start)/Math.min(950,160+Math.abs(delta)*10));
        this.draw(from + delta*(1-(1-p)**3));
        if (p < 1) this.raf = requestAnimationFrame(step);
        else if (notify) this.dispatchEvent(new CustomEvent('spin-end', {
          detail:{angle:wrap(Math.round(this.frame))*3}, bubbles:true, composed:true
        }));
      };
      step(start);
    }
  }
  customElements.define(tag, GlassStar);
})();

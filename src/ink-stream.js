(() => {
  const tag = 'motion-ink-stream';
  if (customElements.get(tag)) return;

  class InkStreamControl extends HTMLElement {
    static observedAttributes = ['text', 'pace'];
    constructor() {
      super();
      this.attachShadow({mode:'open'}).innerHTML = `<style>
        :host{display:block;width:min(378px,100%);container-type:inline-size;color:var(--ink-stream-color,#333)}
        :host([hidden]){display:none}
        p{box-sizing:border-box;position:relative;max-height:220px;overflow:auto;scrollbar-width:none;margin:0;
          padding:6px 8px;white-space:pre-wrap;overflow-wrap:anywhere;text-wrap:balance;text-align:center;
          letter-spacing:0;font:italic clamp(22px,8cqw,30px)/1.34 Georgia,"Songti SC",serif;-webkit-font-smoothing:antialiased}
        p::-webkit-scrollbar{display:none}
        span{opacity:0;position:relative}
        .shown{opacity:1;animation:ink-in var(--ink-duration) cubic-bezier(.2,.75,.25,1)}
        @keyframes ink-in{from{opacity:0;filter:blur(3px);top:5px}to{opacity:1;filter:blur(0);top:0}}
        @media (prefers-reduced-motion:reduce){span,.shown{animation:none;opacity:1}}
      </style><p dir="auto"></p>`;
    }
    connectedCallback() { this.mount(); }
    disconnectedCallback() { this.release?.(); }
    attributeChangedCallback(_, previous, next) {
      if (this.isConnected && previous !== next) this.mount();
    }
    mount() {
      this.release?.();
      const paragraph = this.shadowRoot.querySelector('p');
      const text = (this.getAttribute('text') ?? 'Under a silver sky, the quiet city slowly comes to life.').slice(0,2000);
      const pace = Number(this.getAttribute('pace') ?? 155);
      const delay = Number.isFinite(pace) ? Math.min(1000, Math.max(35,pace)) : 155;
      const duration = 380;
      paragraph.style.setProperty('--ink-duration', duration + 'ms');
      const motion = matchMedia('(prefers-reduced-motion: reduce)');
      const parts = Intl.Segmenter
        ? Array.from(new Intl.Segmenter(undefined,{granularity:'word'}).segment(text), item=>item.segment)
        : Array.from(text);
      const chunks = [];
      paragraph.replaceChildren();
      for (const part of parts) {
        if (!part.trim()) {
          paragraph.append(part);
          continue;
        }
        const span = document.createElement('span');
        span.textContent = part;
        paragraph.append(span);
        chunks.push(span);
      }
      if (!chunks.length) return;
      const emit = (state,progress) => this.dispatchEvent(new CustomEvent('stream-change', {
        detail:{state,progress}, bubbles:true, composed:true
      }));
      let timer, index;
      function finish() {
        // Hold the fully resolved text for two seconds after the last word fades in.
        timer = setTimeout(replay, 2000);
        emit('finished',1);
      }
      function step() {
        const word = chunks[index++];
        word.classList.add('shown');
        const bottom = word.offsetTop + word.offsetHeight;
        if (bottom > paragraph.clientHeight + paragraph.scrollTop) {
          paragraph.scrollTop = bottom - paragraph.clientHeight + 6;
        }
        timer = index < chunks.length ? setTimeout(step,delay) : setTimeout(finish,duration);
      }
      function replay() {
        clearTimeout(timer);
        paragraph.scrollTop = 0;
        index = 0;
        for (const span of chunks) span.classList.toggle('shown', motion.matches);
        if (motion.matches) return;
        // Restart even the first word, whose class would otherwise stay applied.
        void paragraph.offsetHeight;
        step();
        emit('playing',index/chunks.length);
      }
      motion.addEventListener('change',replay);
      this.release = () => {
        clearTimeout(timer);
        motion.removeEventListener('change',replay);
      };
      replay();
    }
  }
  customElements.define(tag,InkStreamControl);
})();

(() => {
  const tag = 'motion-drop-zone';
  if (customElements.get(tag)) return;
  const samples = ['media/cover.webp','media/mono.webp','media/amber.webp'];
  const cloud = '<svg aria-hidden="true" viewBox="0 0 24 24"> <path d="M12 13v8" /> <path d="M5 16.75A7 7 0 1 1 15.71 9h1.79a4.5 4.5 0 0 1 1.5 8.742" /> <path d="m9 16 3-3 3 3" /> </svg>';

  class DropZone extends HTMLElement {
    static get observedAttributes(){ return ['label','limit']; }
    constructor(){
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
        :host{display:block;max-width:100%;container-type:inline-size;color-scheme:light;color:#202120;font:400 15px/1.35 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",sans-serif;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums;letter-spacing:0;text-align:left;--ease:cubic-bezier(.21,.8,.23,1)}
        :host([hidden]),[hidden]{display:none!important}
        *,*::before,*::after{box-sizing:border-box}
        button,input{font:inherit;letter-spacing:inherit;color:inherit;appearance:none;-webkit-appearance:none;border:none;margin:0;padding:0;background:transparent;cursor:pointer;-webkit-tap-highlight-color:transparent}
        button{touch-action:manipulation;transition:transform .22s var(--ease),background-color .18s,color .18s}
        button:disabled{cursor:default}
        button:focus-visible,input:focus-visible{outline:2px solid #3869b8;outline-offset:2px}
        svg{display:block;flex:none}
        :host{width:min(100%,396px)}
        button:active{transform:scale(.96)}
        svg{width:24px;height:24px;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:1.7;fill:none}
        .area{position:relative;width:100%;aspect-ratio:1.2;user-select:none}
        .fan{position:absolute;top:3%;left:4%;width:92%;height:56%;display:grid;place-items:center;z-index:1;touch-action:none;cursor:grab;border-radius:20px;transition:transform .47s cubic-bezier(.18,.84,.2,1.15)}
        .fan img{width:33%;aspect-ratio:.8;object-fit:cover;position:absolute;pointer-events:none;background:#fff;border:clamp(2px,.83cqw,4px) solid #fff3;border-radius:4.1cqw;box-shadow:0 1px 3px #16151117,0 0 0 1px #777f8c33;transition:transform .47s cubic-bezier(.22,.83,.24,1.13);transform:translateX(calc(var(--s) * 78%)) translateY(6%) rotate(calc(var(--s) * 13deg))}
        .fan img:nth-child(2){z-index:1;transform:translateY(-4%) rotate(-3deg)}
        .fan:is(:hover,:focus-visible) img:not(:nth-child(2)){transform:translateX(calc(var(--s) * 88%)) translateY(4%) rotate(calc(var(--s) * 17deg))}
        .fan:is(:hover,:focus-visible) img:nth-child(2){transform:translateY(-10%) rotate(1deg)}
        .fan.drag{cursor:grabbing;transition:none}
        .fan.drag img:not(:nth-child(2)){transform:translateX(calc(var(--s) * 20%)) rotate(calc(var(--s) * 9deg))}
        .fan.drag img:nth-child(2){transform:none}
        .drop,.box{display:flex;position:absolute;align-items:center;justify-content:center;border-radius:5cqw;background:#fff}
        .drop{color:#333;width:82%;left:9%;top:68%;height:27%;gap:12px;font-size:clamp(14px,4.5cqw,18px);font-weight:500;letter-spacing:0;transition:background .22s,transform .27s var(--ease),color .22s}
        .drop svg{color:#ccc;transition:transform .25s var(--ease)}
        .drop span{white-space:nowrap;text-overflow:ellipsis;overflow:hidden;max-width:70%}
        .drop:before{content:'';position:absolute;inset:5px;border-radius:calc(5cqw - 4px);border:1.4px dashed #69738233;transition:border-color .2s}
        .drop:hover:before,.drop:focus-visible:before{border-color:#777a7333}
        .drop:hover svg,.active .drop svg{transform:translateY(-2px)}
        .active .drop{background:#242624;transform:scale(1.04);color:white}
        .active .drop:before{border-color:#ffffff33}
        .box{left:1%;width:98%;top:50%;transform:translateY(-50%);padding:5.4cqw;gap:3cqw;justify-content:flex-start;animation:pop .35s var(--ease);border:1px solid #777f8c33}
        .thumbs{display:flex;margin-right:2px}
        .thumbs img{width:10cqw;aspect-ratio:.88;border:2px solid #fff3;border-radius:2.6cqw;object-fit:cover}
        .thumbs img+img{margin-left:-6cqw}
        strong{font-weight:500;font-size:clamp(14px,4.4cqw,17px);letter-spacing:0}
        small{display:block;font-size:clamp(11px,3.4cqw,13px);margin-top:2px;color:#6d6e69;letter-spacing:0}
        output{margin-left:auto;font-size:clamp(12px,3.7cqw,15px);font-weight:400;color:#73736c}
        .action{margin-left:auto;background:#f4f5f7;color:#565853;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;flex:none}
        .action:hover{background:#e8eaec}
        .action svg{width:16px;height:16px;stroke-width:1.8}
        .action:focus-visible{outline-offset:1px}
        .progress .box{padding-bottom:11cqw}
        .progress .action{margin:0}
        .track{position:absolute;left:6%;width:88%;bottom:20%;height:5px;overflow:hidden;background:#ebedf0;border-radius:20px}
        .track i{display:block;height:100%;transform-origin:left;border-radius:20px;background:#252622}
        .ready .box{animation:settle .32s var(--ease)}
        .ready strong:before{content:"";display:inline-block;width:.57em;height:.57em;vertical-align:.05em;border-radius:50%;margin-right:.5em;background:#309b63}
        .ready [role=status]{animation:enter .35s var(--ease)}
        .error .box{background:#f7f8fa;color:#a33e24}
        .error .thumbs,.progress small,.ready output,.error output,.error .track,.ready .track{display:none}
        @keyframes settle{from{transform:translateY(-50%) scale(.98)}}
        @keyframes pop{from{opacity:0}}
        @keyframes enter{from{opacity:0;translate:0 5px}}

        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
      </style>
      <div class="area">
        <button type="button" class="fan" aria-label="拖到下方或点击导入示例照片"></button>
        <button type="button" class="drop">${cloud}<span></span></button>
        <input hidden type="file" multiple accept="image/png,image/jpeg,image/webp,image/gif,image/avif">
        <div class="box" hidden>
          <div class="thumbs"></div>
          <div role="status"><strong></strong><small></small></div>
          <output aria-live="off"></output>
          <button type="button" class="action"><svg viewBox="0 0 24 24"> <path d="M18 6 6 18" /> <path d="m6 6 12 12" /> </svg></button>
          <div class="track" role="progressbar" aria-label="导入进度"><i></i></div>
        </div>
      </div>`;
      const $ = s => root.querySelector(s);
      this.$ = $;
      const area = $('.area'), fan = $('.fan'), drop = $('.drop'), picker = $('input');
      samples.forEach((src,i) => {
        const image = new Image();
        image.alt = '';
        image.style.setProperty('--s',i-1);
        image.src = src;
        fan.append(image);
      });
      drop.onclick = () => picker.click();
      picker.onchange = () => {
        if (picker.files.length) this.prepare([...picker.files]);
        picker.value = '';
      };
      area.ondragover = e => {
        e.preventDefault();
        if (!fan.hidden) area.classList.add('active');
      };
      area.ondragleave = e => {
        if (!area.contains(e.relatedTarget)) area.classList.remove('active');
      };
      area.ondrop = e => {
        e.preventDefault();
        area.classList.remove('active');
        if (!fan.hidden && e.dataTransfer.files.length) this.prepare([...e.dataTransfer.files]);
      };

      const over = e => {
        const r = drop.getBoundingClientRect();
        return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      };
      fan.onpointerdown = e => {
        if (!e.isPrimary || e.button !== 0) return;
        this.drag = {id:e.pointerId, x:e.clientX, y:e.clientY};
        fan.setPointerCapture(e.pointerId);
        fan.classList.add('drag');
      };
      fan.onpointermove = e => {
        if (this.drag?.id !== e.pointerId) return;
        const hit = over(e);
        const x = e.clientX-this.drag.x, y = e.clientY-this.drag.y;
        fan.style.transform = `translate(${x}px,${y}px) scale(${hit?.51:.76})`;
        area.classList.toggle('active',hit);
      };
      fan.onpointerup = e => {
        if (this.drag?.id !== e.pointerId) return;
        const use = over(e) || Math.hypot(e.clientX-this.drag.x,e.clientY-this.drag.y)<5;
        if (use) this.prepare([]);
        else this.endDrag();
      };
      fan.onpointercancel = fan.onlostpointercapture = () => this.endDrag();
      fan.onclick = e => { if (!e.detail) this.prepare([]); };
      $('.action').onclick = () => {
        const cancel = area.classList.contains('progress');
        this.reset();
        drop.focus({preventScroll:true});
        if (cancel) this.emit('import-cancel',{});
      };
    }
    connectedCallback(){ this.attributeChangedCallback(); }
    attributeChangedCallback(){
      this.$('.drop span').textContent = this.getAttribute('label') || 'Drop to import';
    }
    disconnectedCallback(){ this.reset(); }
    emit(name,detail){ this.dispatchEvent(new CustomEvent(name,{bubbles:true,composed:true,detail})); }
    endDrag(){
      this.drag = null;
      this.$('.fan').style.transform = '';
      this.$('.fan').classList.remove('drag');
      this.$('.area').classList.remove('active');
    }
    reset(){
      this.endDrag();
      this.run = null;
      cancelAnimationFrame(this.frame);
      this.urls?.forEach(url => URL.revokeObjectURL(url));
      this.urls = [];
      this.$('.thumbs').replaceChildren();
      this.$('.area').className = 'area';
      this.$('.box').hidden = true;
      this.$('.drop').hidden = this.$('.fan').hidden = false;
    }
    display(state,heading,caption=''){
      const $ = this.$;
      $('.area').className = 'area '+state;
      $('.box').hidden = false;
      $('.drop').hidden = $('.fan').hidden = true;
      $('strong').textContent = heading;
      $('small').textContent = caption;
      $('.action').setAttribute('aria-label',state==='progress'?'取消导入':'重新选择');
    }
    async prepare(files){
      if(this.run)return;
      const fanRects = Array.from(this.$('.fan').children, img => img.getBoundingClientRect());
      this.reset();
      const demo = !files.length;
      const limit = Math.max(1,Math.min(12,parseInt(this.getAttribute('limit'),10)||6));
      const error = reason => {
        this.display('error','Try again',reason);
        this.$('.action').focus({preventScroll:true});
        this.emit('import-error',{reason});
      };
      if (files.length>limit) return error('Choose up to '+limit+' photos.');
      if (files.some(f=>f.size>16*1024*1024 || !/^image\/(jpeg|png|webp|gif|avif)$/.test(f.type)))
        return error('JPG, PNG, WebP, GIF or AVIF · 16 MB max');
      const token = this.run = {};
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const sources = demo ? samples : (this.urls = files.map(f=>URL.createObjectURL(f)));
      const start = performance.now();
      let decoded = false;
      this.display('progress','Preparing');
      this.$('.action').focus({preventScroll:true});
      const update = () => {
        if (token !== this.run) return;
        const elapsed = performance.now()-start;
        const value = Math.min(decoded?100:90,Math.round(elapsed/(reduced?1:16)));
        this.$('output').textContent = value+'%';
        this.$('.track').setAttribute('aria-valuenow',value);
        this.$('.track i').style.transform = 'scaleX('+value/100+')';
        if(value<100) this.frame = requestAnimationFrame(update);
        else {
          const count = sources.length;
          this.display('ready',count===1?'Photo ready':'Photos ready',count+' '+(demo?'sample images':count===1?'local image':'local images'));
          this.emit('photos-ready',{files,count,demo});
        }
      };
      update();
      try {
        for (const [i,src] of sources.entries()){
          const img = new Image();
          img.alt = '';
          img.src = src;
          await img.decode();
          if (token !== this.run) return;
          if (i<3) {
            this.$('.thumbs').append(img);
            if (demo && !reduced) {
              const from = fanRects[i], to = img.getBoundingClientRect();
              const dx = from.left + from.width/2 - to.left - to.width/2;
              const dy = from.top + from.height/2 - to.top - to.height/2;
              const scale = Math.min(5, from.width / Math.max(to.width,1));
              img.animate([
                {transform:'translate('+dx+'px,'+dy+'px) rotate('+(i-1)*18+'deg) scale('+scale+')'},
                {transform:'translate(0,0) rotate(0deg) scale(1)'}
              ], {duration:420,delay:i*25,fill:'backwards',easing:'cubic-bezier(.27,.79,.19,1.07)'});
            }
          }
        }
        decoded = true;
      } catch {
        if (token !== this.run) return;
        this.reset();
        error('Could not read this image.');
      }
    }
  }
  customElements.define(tag,DropZone);
})();

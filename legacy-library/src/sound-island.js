(() => {

  const tag = 'motion-sound-island';
  if (customElements.get(tag)) return;
  const defaultTrack = 'media/in-bloom.mp3';
  const defaultCover = 'media/flower.webp';
  const svg = (path,fill='none') => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="${fill}"><path d="${path}"/></svg>`;
  const play = svg('M6.6 5.2Q6.6 2.6 9 4L20 10.5Q22.5 12 20 13.5L9 20Q6.6 21.4 6.6 18.8Z','currentColor');
  const pause = svg('M5.5 5q0-1.4 1.4-1.4h1.8q1.4 0 1.4 1.4v14q0 1.4-1.4 1.4H6.9q-1.4 0-1.4-1.4ZM13.9 5q0-1.4 1.4-1.4h1.8q1.4 0 1.4 1.4v14q0 1.4-1.4 1.4h-1.8q-1.4 0-1.4-1.4Z','currentColor');
  const seek = forward => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><g transform="${forward?'translate(24,0) scale(-1,1)':''}"><path d="M3.5 3.8v5h5M3.6 8.7A9.2 9.2 0 1 1 3 14"/></g><path stroke-width="1.65" d="M14.1 8.4h-4l-.4 3.4c2.8-1.4 5.2.1 4.8 2.2-.4 2.3-3.6 2.6-5.1 1"/></svg>`;
  const clock = n => Math.floor(n/60)+':'+String(Math.floor(n)%60).padStart(2,'0');

  class SoundIsland extends HTMLElement {
    static get observedAttributes(){return ['track','artist','cover','src','compact'];}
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
      const $ = this.$ = selector => root.querySelector(selector);
      root.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
        :host{display:block;max-width:100%;container-type:inline-size;color-scheme:dark;color:#fff;font:400 15px/1.35 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",sans-serif;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums;letter-spacing:0;text-align:left;--ease:cubic-bezier(.21,.8,.23,1)}
        :host([hidden]),[hidden]{display:none!important}
        *,*::before,*::after{box-sizing:border-box}
        button,input{font:inherit;letter-spacing:inherit;color:inherit;appearance:none;-webkit-appearance:none;border:none;margin:0;padding:0;background:transparent;cursor:pointer;-webkit-tap-highlight-color:transparent}
        button{touch-action:manipulation;transition:transform .22s var(--ease),background-color .18s,color .18s}
        button:disabled{cursor:default}
        button:focus-visible{outline:2px solid #fff;outline-offset:2px}
        :host{width:min(100%,396px);color:#fff}
        .player{width:100%;max-width:100%;margin:auto;padding:24px;border-radius:28px;background:#333333;overflow:hidden;transition:width .46s var(--ease),padding .42s var(--ease),border-radius .47s var(--ease)}
        button{display:grid;place-items:center;border-radius:50%}
        button:active{transform:scale(.92)}
        svg{display:block;width:22px;height:22px;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
        header{display:flex;align-items:center;gap:16px;transition:gap .42s var(--ease)}
        .cover{width:64px;aspect-ratio:1;flex:none;border-radius:14px;overflow:hidden;background:#555;transition:width .45s var(--ease),border-radius .46s var(--ease),transform .32s var(--ease)}
        img{width:100%;height:100%;display:block;object-fit:cover;transition:transform .45s var(--ease)}
        .cover:hover img{transform:scale(1.08)}
        section{flex:1;min-width:0;animation:swap .28s .09s both var(--ease)}
        strong,span{display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
        strong{color:#fff;font-size:20px;font-weight:600;letter-spacing:0;line-height:1.2}
        span{color:#dedede;margin-top:4px;font-size:15px;font-weight:460}
        .lower{max-height:200px;overflow:visible;transition:max-height .43s var(--ease),opacity .2s .08s,transform .4s var(--ease)}
        .wave{display:block;width:100%;height:44px;margin-bottom:-10px;pointer-events:none}
        .seek{position:relative;height:24px;display:flex;align-items:center;--position:0%}
        .rail{position:relative;width:100%;height:4px;background:#ffffff42;border-radius:100px;pointer-events:none;transition:height .21s var(--ease)}
        .rail i{position:absolute;inset:0 auto 0 0;width:var(--position);background:#fff;border-radius:inherit}
        .rail::after{content:"";position:absolute;left:var(--position);top:50%;width:10px;height:10px;border-radius:50%;background:#fff;transform:translate(-50%,-50%);transition:width .2s var(--ease),height .2s var(--ease)}
        .seek:is(:hover,:focus-within) .rail{height:6px}
        .seek:is(:hover,:focus-within) .rail::after{width:14px;height:14px}
        .seek:active .rail::after{width:16px;height:16px}
        input{position:absolute;inset:-10px -8px;width:calc(100% + 16px);height:44px;cursor:ew-resize;touch-action:pan-y;border-radius:8px}
        input:focus-visible{outline:0}
        :host(:not([data-mk-pointer])) .seek:has(input:focus-visible) .rail::after{box-shadow:0 0 0 2px #333,0 0 0 4px #fff}
        input::-webkit-slider-thumb{appearance:none;-webkit-appearance:none;width:16px;height:16px;opacity:0}
        input::-moz-range-thumb{width:16px;height:16px;border:0;opacity:0}
        input::-moz-range-track{background:transparent}
        .time,footer{display:flex;align-items:center;justify-content:space-between}
        .time{font-variant-numeric:tabular-nums;font-weight:520;font-size:13px;color:#e3e3e3;pointer-events:none}
        time{overflow:hidden;line-height:1.4}time em{display:inline-block;font-style:normal}
        footer{margin:8px -8px -4px}
        footer button{width:44px;height:44px;position:relative}
        .small{color:#fff}
        .small svg{width:20px;height:20px}
        .small[aria-pressed=true]{color:#333;background:#fff}
        .play,.mini{width:52px;height:52px;background:white;color:#333}
        .play svg,.mini svg{stroke:none;animation:swap .21s var(--ease)}
        .mini{display:none;flex:none}
        @container(max-width:348px){
          .player{padding:18px;border-radius:24px}
          header{gap:12px}.cover{width:56px}
          strong{font-size:18px}span{font-size:14px}
          .wave{height:40px}
        }
        @container(max-width:272px){
          .player{padding:14px;border-radius:20px}
          header{gap:8px}.cover{width:48px}

          strong{font-size:16px}span{font-size:13px}
          footer button{width:19%;height:40px}
          .play{width:min(22%,44px);height:auto;aspect-ratio:1}
        }
        .compact{width:232px;padding:8px 12px;border-radius:42px}
        .compact .cover{width:44px;border-radius:50%}
        .compact .lower{opacity:0;max-height:0;transform:translateY(-10px);pointer-events:none;transition:max-height .4s var(--ease),opacity .14s,transform .32s var(--ease)}
        .compact .mini{display:grid;height:36px;width:36px;animation:swap .35s .05s both var(--ease)}
        .compact .mini svg{width:17px}
        .compact header{justify-content:space-between;gap:10px}
        .compact strong{font-size:14px}
        .compact span{font-size:12px;margin-top:2px}
        @media(hover:hover){footer button:not(.play,[aria-pressed=true]):hover{background:#ffffff1f}.play:hover,.mini:hover{background:#eee}}
        @keyframes swap{from{transform:scale(.82);opacity:.4}}

        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
      </style>
      <div class="player" role="group" aria-label="音乐播放器">
        <header>
          <button class="cover" type="button"><img alt="" draggable="false"></button>
          <section><strong></strong><span></span></section>

          <button class="mini" type="button"></button>
        </header>
        <div class="lower">
          <canvas class="wave" aria-hidden="true"></canvas>
          <div class="seek"><div class="rail" aria-hidden="true"><i></i></div><input type="range" aria-label="播放进度" min="0" max="1000" value="0"></div>
          <div class="time"><time>0:00</time><time>0:00</time></div>
          <footer>
            <button type="button" class="small mute" aria-label="静音" aria-pressed="false"></button>
            <button type="button" class="back" aria-label="后退 5 秒">${seek(false)}</button>
            <button type="button" class="play"></button>
            <button type="button" class="next" aria-label="前进 5 秒">${seek(true)}</button>
            <button type="button" class="small loop" aria-label="单曲循环" aria-pressed="false">${svg('M3 10V8a3 3 0 0 1 3-3h14m-3-3 3 3-3 3m4 6v2a3 3 0 0 1-3 3H4m3-3-3 3 3 3')}</button>
          </footer>
        </div>
        <audio preload="metadata"></audio>
      </div>`;
      this.bindAudio($('audio'));
      this.wave = $('.wave');
      this.pen = this.wave.getContext('2d');
      this.levels = new Float32Array(128);
      this.slider = $('input');
      this.seekBar = $('.seek');
      this.elapsed = $('time');
      this.duration = $('time:last-child');
      this.reduced = matchMedia('(prefers-reduced-motion: reduce)');
      this.sizeObserver = new ResizeObserver(() => this.resize());
      this.tick = now => {
        this.refresh();
        const animate = this.isConnected && !this.reduced.matches && !document.hidden;
        const playing = animate && !this.audio.paused;
        if (!animate) return;
        if ((playing || now<this.settleUntil) && (now-this.lastPaint >= 22 || !this.lastPaint)) {
          this.draw();
          this.lastPaint=now;
        }
        if (playing || now<this.settleUntil) this.frame=requestAnimationFrame(this.tick);
      };
      this.update = () => {
        cancelAnimationFrame(this.frame);
        this.lastPaint=0;
        this.settleUntil=this.audio.paused && this.tap ? performance.now()+450 : 0;
        if(this.reduced.matches || !this.tap) {this.levels.fill(0);this.draw();}
        this.tick(performance.now());
      };
      $('.cover').onclick = () => {
        const compact = !$('.player').classList.contains('compact');
        this.layout(compact);
        this.emit('island-toggle',{compact});
      };
      $('.play').onclick = $('.mini').onclick = async () => {
        const a=this.audio;
        if (!a.paused) return a.pause();
        this.listen();
        try {await a.play();}
        catch (error) { if (this.isConnected && error.name!=='AbortError') this.error(); }
      };
      $('.back').onclick = () => this.seek(this.audio.currentTime-5);
      $('.next').onclick = () => this.seek(this.audio.currentTime+5);
      $('input').oninput = e => this.seek(this.audio.duration*e.target.value/1000);
      this.slider.onkeydown = e => {
        if (['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)) {
          e.preventDefault();
          this.seek(this.audio.currentTime+(['ArrowLeft','ArrowDown'].includes(e.key)?-1:1));
        }
      };
      $('.mute').onclick = () => {this.audio.muted=!this.audio.muted;this.sound();this.update();};
      $('.loop').onclick = () => {
        const a=this.audio;
        a.loop = !a.loop;
        $('.loop').setAttribute('aria-pressed',a.loop);
      };
      this.sound();
      this.buttons();
    }
    bindAudio(a){
      this.audio=a;
      a.onloadedmetadata = a.ontimeupdate = a.ondurationchange = () => this.refresh();
      a.onplay = a.onpause = () => {
        this.buttons();
        this.update();
        if (this.isConnected) this.emit('playback-change',{playing:!a.paused,time:a.currentTime});
      };
      a.onerror = () => { if (this.isConnected) this.error(); };
    }
    connectedCallback(){
      for (const name of SoundIsland.observedAttributes) this.attributeChangedCallback(name);
      this.sizeObserver.observe(this.wave);
      this.reduced.addEventListener('change',this.update);
      document.addEventListener('visibilitychange',this.update);
    }
    disconnectedCallback(){
      this.reduced.removeEventListener('change',this.update);
      document.removeEventListener('visibilitychange',this.update);
      this.sizeObserver.disconnect();
      cancelAnimationFrame(this.frame);
      this.audio.pause();
      this.releaseAudio();
    }
    listen(){
      // Keep remote, non-CORS media on the normal HTML audio path.
      const Context=window.AudioContext||window.webkitAudioContext;
      if (!Context || !this.audio.src) return;
      let url;
      try {url=new URL(this.audio.src);}catch{return}
      if (url.protocol!=='data:' && (url.origin!==location.origin || url.protocol==='file:')) return;
      try{
        if (!this.context) {
          const ctx=this.context=new Context();
          const tap=this.tap=ctx.createAnalyser();
          tap.fftSize=2048;
          tap.smoothingTimeConstant=.68;
          tap.minDecibels=-82; tap.maxDecibels=-22;
          this.bins=new Uint8Array(tap.frequencyBinCount);
          const source=this.source=ctx.createMediaElementSource(this.audio);
          source.connect(ctx.destination);
          source.connect(tap);
        }
        if(this.context.state!=='running')this.context.resume().catch(()=>{});
      }catch{
        if (!this.source) {
          this.context?.close().catch(()=>{});
          this.context=this.tap=null;
        }
      }
    }
    releaseAudio(){
      if(!this.context)return;
      this.source?.disconnect();
      this.context.close().catch(()=>{});
      this.source=this.context=this.tap=null;
      this.levels.fill(0);
      // A media element can only be bound to one source node during its lifetime.
      const old=this.audio, next=document.createElement('audio');
      next.preload='metadata';next.muted=old.muted;next.loop=old.loop;
      old.onloadedmetadata=old.ontimeupdate=old.ondurationchange=old.onplay=old.onpause=old.onerror=null;
      old.removeAttribute('src');old.load();
      old.replaceWith(next);
      this.bindAudio(next);
    }
    resize(){
      const {clientWidth:w,clientHeight:h}=this.wave;
      if(!w||!h)return;
      const ratio=Math.min(3,devicePixelRatio||1);
      this.wave.width=Math.round(w*ratio); this.wave.height=Math.round(h*ratio);
      this.pen.setTransform(ratio,0,0,ratio,0,0);
      this.widthPx=w;this.heightPx=h;
      this.draw();
    }
    draw(){
      const width=this.widthPx, height=this.heightPx, ctx=this.pen;
      if (!width || !height) return;
      const active=this.tap && !this.audio.paused && !this.audio.muted && !this.reduced.matches;
      if(active)this.tap.getByteFrequencyData(this.bins);
      const n=Math.max(14,Math.min(120,Math.floor(width/5)));
      const pitch=(width-4)/(n-1),rows=Math.floor((height-6)/5);
      const time=this.audio.currentTime;
      const compact=this.$('.lower').inert;
      ctx.clearRect(0,0,width,height);
      for(let i=0;i<n;i++){
        const x=i/(n-1);
        let desired=0;
        if(active){
          // Logarithmic frequency bands, biased toward bass in the middle.
          const f=Math.abs(x-.46)*1.84;
          const hz=48*Math.pow(210,f);
          const index=Math.min(this.bins.length-1, Math.round(hz*this.tap.fftSize/this.context.sampleRate));
          const radius=Math.max(1,Math.ceil(index*.06));
          let peak=0;
          for(let j=Math.max(1,index-radius);j<=Math.min(index+radius,this.bins.length-1);j++)
            peak=Math.max(peak,this.bins[j]);
          desired=Math.min(1,Math.pow(peak/255,1.7)*(1+f*.52));
        }
        const previous=this.levels[i];
        this.levels[i]=previous+(desired-previous)*(desired > previous ? .68 : .22);
      }
      if(!compact)for(let i=0;i<n;i++){
        const x=i/(n-1),px=2+i*pitch;
        const value=(2*this.levels[i]+this.levels[Math.max(i-1,0)]+this.levels[Math.min(i+1,n-1)])/4;
        const edge=Math.pow(Math.sin(Math.PI*x),.42);
        const phase=.1*time;
        const idle=Math.max(0,.88+.78*Math.sin(18*x)+.42*Math.cos(37*x));
        const total=1+edge*(idle+value*(rows-idle)*(.76+.24*Math.cos(15*x-time*5)));
        for(let j=0;j<Math.ceil(total);j++){
          const brightness=Math.min(1,total-j);
          ctx.globalAlpha=brightness*(.62+.31*value+.07*value*Math.cos(x*12-phase));
          ctx.fillStyle="#fff";
          ctx.beginPath();
          ctx.arc(px,height-2-j*5,1.6,0,Math.PI*2);ctx.fill();
        }
      }
      ctx.globalAlpha=1;

    }
    attributeChangedCallback(name){
      if (!this.isConnected) return;
      const $ = this.$, value = this.getAttribute(name);
      if (name==='src'){
        const src=value||defaultTrack;
        if (this.audio.getAttribute('src')!==src){
          this.audio.pause();
          this.releaseAudio();
          this.buttons();
          this.update();
          $('span').textContent=this.getAttribute('artist')||'Motion Studies';
          this.audio.src=src;
          this.refresh();
        }
      } else if (name==='cover') $('img').src=value||defaultCover;
      else if (name==='track'||name==='artist') {
        const title=name==='track',el=$(title?'strong':'span'),text=value||(title?'In Bloom':'Motion Studies');
        if (text===el.textContent) return;
        const animate=el.textContent&&!this.reduced.matches;
        el.textContent=text;
        if (animate) el.animate([{opacity:.15,transform:'translateY(4px)'},{opacity:1,transform:'none'}],
          {duration:240,delay:title?0:45,fill:'backwards',easing:'cubic-bezier(.22,.8,.26,1)'});
      }
      else if (name==='compact') this.layout(value==='true');
    }
    layout(compact){
      const $ = this.$;
      $('.player').classList.toggle('compact',compact);
      $('.lower').inert=compact;
      this.update();
      {
        const el=$('.cover');
        el.setAttribute('aria-label',compact?'展开播放器':'收起播放器');
        el.setAttribute('aria-expanded',!compact);
      }
    }
    buttons(){
      const paused = this.audio.paused;
      this.$('.player').classList.toggle('playing',!paused);
      for (const button of [this.$('.play'),this.$('.mini')]){
        button.innerHTML=paused?play:pause;
        button.setAttribute('aria-label',paused?'播放':'暂停');
      }
    }
    sound(){
      const muted=this.audio.muted;
      this.$('.mute').setAttribute('aria-pressed',muted);
      this.$('.mute').innerHTML=svg('M3 9H7L12 5V19L7 15H3Z '+(muted?'M16 9l6 6M22 9l-6 6':'M16 8q4 4 0 8M19 5q7 7 0 14'));
    }
    refresh(){
      const a=this.audio, t=a.currentTime, end=Number.isFinite(a.duration)?a.duration:0;
      const ratio=end?Math.min(1,t/end):0;
      this.seekBar.style.setProperty('--position',ratio*100+'%');
      this.slider.value=ratio*1000;
      this.slider.disabled=!end;
      const current=clock(t),duration=clock(end);
      if(this.elapsed.textContent!==current||this.duration.textContent!==duration||!this.slider.hasAttribute('aria-valuetext')){
        // Only move the changed digits. Scrubbing and reduced motion use immediate text.
        if (current!==this.elapsed.textContent) {
          const before=this.elapsed.textContent;
          if (this.reduced.matches || this.slider.matches(':active') || this.$('.lower').inert) {
            this.elapsed.textContent=current;
          } else {
            const direction=t<(this.previousTime||0)?-1:1;
            this.elapsed.replaceChildren(...Array.from(current,(char,i)=>{
              const digit=document.createElement('em');
              digit.textContent=char;
              if (before[i]!==char) digit.animate([
                {opacity:.35,transform:'translateY('+direction*35+'%)'},
                {opacity:1,transform:'none'}
              ],{duration:180,easing:'cubic-bezier(.2,.7,.2,1)'});
              return digit;
            }));
          }
          this.previousTime=t;
        }
        this.duration.textContent=duration;
        this.slider.setAttribute('aria-valuetext',current+' / '+duration);
      }
    }
    seek(t){
      if (!Number.isFinite(this.audio.duration)) return;
      this.audio.currentTime=Math.min(this.audio.duration,Math.max(0,t));
      this.refresh();
      this.emit('island-seek',{time:this.audio.currentTime});
    }
    error(){
      this.$('span').textContent='Audio unavailable';
      this.layout(false);
      this.emit('island-error',{code:this.audio.error?.code||0});
    }
    emit(name,detail){this.dispatchEvent(new CustomEvent(name,{detail,bubbles:true,composed:true}));}
  }
  customElements.define(tag,SoundIsland);
})();

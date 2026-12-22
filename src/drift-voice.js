/* Kubai Icons line geometry · https://github.com/kubai087/kubai-icons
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
  const tag='motion-drift-voice';
  if(customElements.get(tag)) return;
  const paths={"mic":["M8.75 6C8.75 4.205 10.205 2.75 12 2.75L12 2.75C13.795 2.75 15.25 4.205 15.25 6L15.25 11C15.25 12.795 13.795 14.25 12 14.25L12 14.25C10.205 14.25 8.75 12.795 8.75 11Z","M19 10.6A7 7 0 0 1 5 10.6","M12 17.6L12 21.25M8.75 21.25L15.25 21.25","M10.7 6L13.3 6","M10.7 10L13.3 10"],"mic-off":["M8.75 6C8.75 4.205 10.205 2.75 12 2.75L12 2.75C13.795 2.75 15.25 4.205 15.25 6L15.25 11C15.25 12.795 13.795 14.25 12 14.25L12 14.25C10.205 14.25 8.75 12.795 8.75 11Z","M19 10.6A7 7 0 0 1 5 10.6","M12 17.6L12 21.25M8.75 21.25L15.25 21.25","M10.7 6L13.3 6","M10.7 10L13.3 10","M5.03 5.03L18.97 18.97"],"stop":["M4.75 9.7C4.75 7.657 4.75 6.361 5.555 5.555C6.361 4.75 7.657 4.75 9.7 4.75L14.3 4.75C16.343 4.75 17.639 4.75 18.445 5.555C19.25 6.361 19.25 7.657 19.25 9.7L19.25 14.3C19.25 16.343 19.25 17.639 18.445 18.445C17.639 19.25 16.343 19.25 14.3 19.25L9.7 19.25C7.657 19.25 6.361 19.25 5.555 18.445C4.75 17.639 4.75 16.343 4.75 14.3Z"],"pause":["M4.75 6C4.75 5.6 4.75 4.775 5.263 4.263C5.775 3.75 6.6 3.75 7 3.75L7 3.75C7.4 3.75 8.225 3.75 8.737 4.263C9.25 4.775 9.25 5.6 9.25 6L9.25 18C9.25 18.4 9.25 19.225 8.737 19.737C8.225 20.25 7.4 20.25 7 20.25L7 20.25C6.6 20.25 5.775 20.25 5.263 19.737C4.75 19.225 4.75 18.4 4.75 18Z","M14.75 6C14.75 5.6 14.75 4.775 15.263 4.263C15.775 3.75 16.6 3.75 17 3.75L17 3.75C17.4 3.75 18.225 3.75 18.737 4.263C19.25 4.775 19.25 5.6 19.25 6L19.25 18C19.25 18.4 19.25 19.225 18.737 19.737C18.225 20.25 17.4 20.25 17 20.25L17 20.25C16.6 20.25 15.775 20.25 15.263 19.737C14.75 19.225 14.75 18.4 14.75 18Z"],"play":["M5.75 10.178C5.75 6.865 5.75 5.146 7.028 4.429C8.305 3.713 9.772 4.61 12.598 6.34L15.576 8.161C18.166 9.746 19.56 10.599 19.56 12C19.56 13.401 18.166 14.254 15.576 15.839L12.598 17.66C9.772 19.39 8.305 20.287 7.028 19.571C5.75 18.854 5.75 17.135 5.75 13.822Z"]};
  const icon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" fill="'+(k.startsWith('mic')?'none':'currentColor')+'">'+paths[k].map(d=>'<path d="'+d+'"/>').join('')+'</svg>';
  const states={idle:'Tap to begin',listening:'Listening',thinking:'Thinking',speaking:'Speaking',paused:'Paused'};
  const clamp=n=>Math.max(0,Math.min(1,n));
  const smooth=t=>t*t*(3-2*t);
  // Tileable gradient field, shared between instances.
  let field;
  function makeField(){
    const data=new Float32Array(65536);
    let x=77713;
    for(const f of [4,8,16,32,64,128]){
      const map=Float32Array.from({length:f*f},()=>{x=Math.imul(x,1664525)+1013904223|0;return (x>>>0)/4294967296-.5});
      for(let j=0;j<256;j++){
        const v=j*f/256,t=smooth(v%1),a=(v|0)*f,b=((v+1|0)%f)*f;
        for(let i=0;i<256;i++){
          const u=i*f/256,s=smooth(u%1),c=u|0,d=(c+1)%f;
          data[i+j*256]+=((map[a+c]*(1-s)+map[a+d]*s)*(1-t)+(map[b+c]*(1-s)+map[b+d]*s)*t)*Math.pow(4/f,.84);
        }
      }
    }
    return data;
  }
  function noise(x,y){
    x+=2048;y+=2048;
    const i=x|0,j=y|0,a=x-i,b=y-j,k=i&255,n=(i+1)&255,r=(j&255)<<8,s=((j+1)&255)<<8;
    return ((1-a)*field[r+k]+a*field[r+n])*(1-b)+((1-a)*field[s+k]+a*field[s+n])*b;
  }
  function paintSurface(canvas){
    field??=makeField();
    const ctx=canvas.getContext('2d'),size=216;
    canvas.width=canvas.height=size;
    const frame=ctx.createImageData(size,size),rgba=frame.data,geom=new Float32Array(size*size*6);
    for(let j=0,k=0;j<size;j++)for(let i=0;i<size;i++){
      const x=(i+.5-size/2)/(size/2-1),y=(j+.5-size/2)/(size/2-1),r=Math.hypot(x,y);
      const z=Math.sqrt(Math.max(0,1-r*r)),edge=Math.pow(r,7);
      geom[k++]=x*(1.13-.4*z);geom[k++]=y*(1.13-.4*z);
      geom[k++]=z;geom[k++]=edge;
      geom[k++]=-x*.085-y*.28+z*.15+Math.exp(-5*(x+.39)**2-8*(y+.53)**2)*.32;
      geom[k++]=Math.max(0,Math.min(255,(1-r)*size*124));
    }
    return (p,tint,turn)=>{
      const c=Math.cos(turn)*123,s=Math.sin(turn)*123;
      for(let k=0,q=0;k<geom.length;k+=6,q+=4){
        if(!geom[k+5])continue;
        const x=geom[k],y=geom[k+1],z=geom[k+2],edge=geom[k+3],u=x*c+y*s,v=y*c-x*s;
        const wind=noise(u+p*11,v+p*5+z*39);
        const curl=noise(u*.92+wind*59-p*18,v*.9+wind*42+p*8);
        const f=noise(u*1.13+53*curl+wind*27+p*4,v*1.35+49*curl+wind*34-p*14);
        const mist=clamp(.18+geom[k+4]+curl*.46+f*.82+wind*.35);
        const silk=Math.pow(mist,1.68);
        const glint=(Math.max(0,edge-.82)*2.4+Math.max(0,.76-z)*.29)*(.34+mist);
        rgba[q]=7+silk*203+tint*47+glint*207;
        rgba[q+1]=103+mist*141+silk*13-tint*24+glint*121;
        rgba[q+2]=100+mist*129+silk*17+tint*20+glint*141;
        rgba[q+3]=geom[k+5];
      }
      ctx.putImageData(frame,0,0);
    };
  }
  class DriftVoice extends HTMLElement{
    static get observedAttributes(){return ['label','state','level']}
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
      root.innerHTML=`<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
        :host{display:block;width:min(100%,336px);container-type:inline-size;font:400 15px/1.4 "Inter Tight",-apple-system,BlinkMacSystemFont,Inter,"Segoe UI","PingFang SC",sans-serif;color:#1a1a1b;-webkit-font-smoothing:antialiased}
        *{box-sizing:border-box}
        section{background:white;border:1px solid #777f8c33;position:relative;border-radius:7.6cqw;padding:7cqw 7.4cqw;aspect-ratio:336/402;overflow:hidden;display:flex;flex-direction:column}
        header{display:flex;align-items:baseline;justify-content:space-between;gap:12px}
        strong{font-weight:500;letter-spacing:0;font-size:6.45cqw;line-height:1.25;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
        time{font-variant-numeric:tabular-nums;font-size:4.05cqw;color:#757979;letter-spacing:0}
        p{margin:1.45cqw 0 0;font-size:3.93cqw;color:#727777;letter-spacing:0}
        canvas{width:48cqw;aspect-ratio:1;display:block;will-change:transform}
        .pool{flex:1;display:grid;place-items:center;padding-top:2cqw}
        .pool button{background:none;width:auto;height:auto;border-radius:50%;touch-action:none}
        .status{display:grid;place-items:center;text-align:center;height:8cqw;font-size:4.1cqw;color:#626866;letter-spacing:0;margin-bottom:7.4cqw}
        .status span{grid-area:1/1}
        footer{position:relative;display:flex;align-items:center;justify-content:center;height:14.5cqw}
        button{display:flex;justify-content:center;align-items:center;width:14.5cqw;height:14.5cqw;padding:0;border-radius:100px;cursor:pointer;border:none;background:#f1f2f1;color:#191c1a;font:inherit;transition:opacity .23s,transform .42s cubic-bezier(.22,.86,.24,1),background .22s,scale .2s; -webkit-tap-highlight-color:transparent}
        button:hover{background:#e7e9e8}button:active{scale:.93}
        button:focus-visible{outline:2px solid #3869b8;outline-offset:3px}
        svg{width:6cqw;height:6cqw;flex-shrink:0}
        footer button{position:absolute}
        .start{background:#1c1d1e;color:white;width:43cqw;gap:2cqw;letter-spacing:0;font-weight:500;font-size:4.35cqw}
        .start:hover{background:#343638}
        .end{background:#dd513c;color:white}
        .end:hover{background:#c13d2a}
        .end svg,.pause svg{width:5.1cqw}
        .mute[aria-pressed=true]{background:#202120;color:white}
        section.active .end{transform:translateX(18cqw)}
        section.active .mute{transform:translateX(-18cqw)}
        section.active .start,section:not(.active) footer button:not(.start){opacity:0;transform:scale(.67);pointer-events:none}
        @media(prefers-reduced-motion:reduce){button,canvas{transition:none!important;transform-origin:center}}
      </style>
      <section>
        <header><strong></strong><time>0:00</time></header>
        <p>Voice session</p>
        <div class="pool"><button type="button" aria-label="开始语音演示"><canvas></canvas></button></div>
        <div class="status" role="status"><span>Tap to begin</span></div>
        <footer>
          <button type="button" class="mute" aria-label="静音" aria-pressed="false">${icon('mic')}</button>
          <button type="button" class="pause" aria-label="暂停">${icon('pause')}</button>
          <button type="button" class="end" aria-label="结束">${icon('stop')}</button>
          <button type="button" class="start">${icon('mic')}Start</button>
        </footer>
      </section>`;
      const $=q=>root.querySelector(q);
      Object.assign(this,{panel:$('section'),titleEl:$('strong'),clock:$('time'),canvas:$('canvas'),status:$('.status'),orb:$('.pool button'),startBtn:$('.start'),mute:$('.mute'),pause:$('.pause'),end:$('.end')});
      this.rm=matchMedia('(prefers-reduced-motion:reduce)');
      this.draw=paintSurface(this.canvas);
      this.phase='idle';this.progress=0;this.muted=false;
      this.tint=this.rot=this.t=this.power=this.x=this.y=0;
      this.startBtn.onclick=()=>this.change('listening',true);
      this.orb.onclick=()=>this.change(this.phase==='idle'?'listening':this.phase==='paused'?this.resumeAt:({listening:'thinking',thinking:'speaking',speaking:'listening'})[this.phase],true);
      this.pause.onclick=()=>this.change(this.phase==='paused'?this.resumeAt:'paused',true);
      this.mute.onclick=()=>{
        this.muted=!this.muted;
        this.update();
        this.emit('mute-change');
      };
      this.end.onclick=()=>this.change('idle',true);
      this.orb.onpointermove=e=>{
        const r=this.orb.getBoundingClientRect();
        this.x=(e.clientX-r.left)/r.width-.5;this.y=(e.clientY-r.top)/r.height-.5;
      };
      this.orb.onpointerleave=()=>{this.x=this.y=0};
      this.loop=this.loop.bind(this);
      this.wake=()=>{
        cancelAnimationFrame(this.raf);this.last=0;
        if(this.visible&&this.isConnected&&!document.hidden)this.raf=requestAnimationFrame(this.loop);
      };
    }
    connectedCallback(){
      this.observer=new IntersectionObserver(([entry])=>{this.visible=entry.isIntersecting;this.wake()});
      this.observer.observe(this);
      document.addEventListener('visibilitychange',this.wake);
      this.rm.addEventListener('change',this.wake);
      this.attributeChangedCallback('label');
      this.attributeChangedCallback('state');
      this.draw(1,0,.2);
    }
    disconnectedCallback(){
      this.visible=false;this.observer?.disconnect();cancelAnimationFrame(this.raf);
      this.rm.removeEventListener('change',this.wake);document.removeEventListener('visibilitychange',this.wake);
    }
    attributeChangedCallback(key){
      if(key==='label')this.titleEl.textContent=this.getAttribute('label')||'Talk to Drift';
      if(key==='state'){
        const value=this.getAttribute('state');
        this.manual=Object.hasOwn(states,value);
        this.change(this.manual?value:'idle',false);
      }
    }
    emit(type){
      this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:{state:this.phase,muted:this.muted,seconds:Math.floor(this.progress)}}));
    }
    change(value,notify){
      if(value==='paused'&&this.phase!=='paused')this.resumeAt=this.phase==='idle'?'listening':this.phase;
      this.phase=value;this.inPhase=0;
      if(value==='idle'){this.muted=false;this.progress=0}
      this.update();this.wake();
      if(notify)this.emit('voice-change');
    }
    update(){
      const live=this.phase!=='idle',paused=this.phase==='paused';
      const focus=this.shadowRoot.activeElement;
      this.panel.classList.toggle('active',live);
      this.startBtn.inert=live;
      for(const el of [this.mute,this.pause,this.end])el.inert=!live;
      this.pause.innerHTML=icon(paused?'play':'pause');
      this.pause.setAttribute('aria-label',paused?'继续':'暂停');
      this.orb.setAttribute('aria-label',live?paused?'继续':'切换语音状态':'开始语音演示');
      this.mute.innerHTML=icon(this.muted?'mic-off':'mic');
      this.mute.setAttribute('aria-pressed',String(this.muted));
      this.mute.setAttribute('aria-label',this.muted?'取消静音':'静音');
      if(focus===this.startBtn&&live)this.pause.focus({preventScroll:true});
      if(!live&&[this.mute,this.pause,this.end].includes(focus))this.startBtn.focus({preventScroll:true});
      const label=this.phase==='listening'&&this.muted?'Muted':states[this.phase];
      const old=this.status.firstElementChild;
      if(old.textContent!==label){
        const next=document.createElement('span');next.textContent=label;
        this.status.replaceChildren(next);
        if(!this.rm.matches)next.animate([{opacity:0,transform:'translateY(4px)',filter:'blur(2px)'},{opacity:1,transform:'none',filter:'none'}],{duration:290,easing:'cubic-bezier(.19,.8,.2,1)'});
      }
      this.tick();
    }
    tick(){
      const s=Math.floor(this.progress),time=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
      if(this.clock.textContent!==time)this.clock.textContent=time;
    }
    loop(ts){
      if(!this.visible||!this.isConnected)return;
      const dt=this.last?Math.min(.15,(ts-this.last)/1000):0;
      if(!this.last||dt>=(this.rm.matches?.1:1/32)){
        this.last=ts;
        const current=this.phase;
        if(current!=='paused'&&current!=='idle'){
          this.progress+=dt;this.inPhase+=dt;this.tick();
          if(!this.manual&&!(this.muted&&current==='listening')&&this.inPhase>({listening:3.2,thinking:1.55,speaking:3.6})[current]){
            this.change(({listening:'thinking',thinking:'speaking',speaking:'listening'})[current],true);
            return;
          }
        }
        const demo=.48+.22*Math.sin(this.progress*8)+.26*Math.sin(this.progress*14.8);
        const level=this.getAttribute('level');
        const input=level==null||level===''||!Number.isFinite(+level)?demo:clamp(+level);
        const energy=current==='paused'||current==='idle'||this.muted&&current==='listening'?0:current==='thinking'?.28:input;
        this.power+=(energy-this.power)*Math.min(1,dt*9);
        this.tint+=((current==='speaking'?1:0)-this.tint)*Math.min(1,dt*5);
        if(!this.rm.matches&&current!=='paused'){
          this.rot+=dt*(current==='thinking'?1.5:.105+this.power*.28);
          this.t+=dt*(.65+this.power*1.6);
          this.canvas.style.transform='scale('+(1+.019*Math.sin(ts*.0024)+this.power*.145)+')';
          this.draw(this.t+this.x*.45+1,this.tint,.2+this.rot+this.y*.25);
        }else{
          if(this.canvas.style.transform)this.canvas.style.transform='';
          if(this.rm.matches&&this.painted!==current)this.draw(1,current==='speaking'?1:0,.2);
        }
        this.painted=current;
      }
      if(!(this.rm.matches&&this.phase==='idle')&&this.phase!=='paused')this.raf=requestAnimationFrame(this.loop);
    }
  }
  customElements.define(tag,DriftVoice);
})();

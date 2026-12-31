(() => {
  const tag = 'motion-task-card';
  if (customElements.get(tag)) return;
  const template = document.createElement('template');
  template.innerHTML = `<style>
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
    :host{width:min(100%,364px)}
    .stack {position:relative; isolation:isolate; display:grid; gap:10px; min-width:0; --accent:#333}
    section {border-radius:21px; min-width:0; background:#fff; border:1px solid #777f8c33}
    .today{background:#fff}
    .completed{background:white}
    .header {display:flex; align-items:center; padding:0 18px; height:58px; width:100%; font-size:16px; font-weight:500; gap:12px; text-align:left}
    .header:active {transform:scale(.99)}
    .header>span {margin-right:auto; overflow:hidden; white-space:nowrap; text-overflow:ellipsis}
    .header i {display:grid; place-items:center; height:34px; width:34px; background:#f3f4f6; color:#595a56; border-radius:12px}
    .completed .header i {color:#237c51;background:#edf6ef}
    .header b {font-size:14px;color:#757771; font-weight:400}
    .header em {color:#85868e;transition:transform .38s var(--ease)}
    .header[aria-expanded="true"] em {transform:rotate(180deg)}
    .today .header{height:61px;font-size:20px;font-weight:500;letter-spacing:0;padding:0 20px}
    .today .header>svg{color:#dc550b;width:21px;stroke-width:1.8}
    .today .header b{font-size:13px;letter-spacing:0;background:#f4f5f7;color:#62645d;padding:4px 10px;border-radius:16px;white-space:nowrap;transition:color .2s,background .2s}
    .all .today .header b{background:#e8f5ed;color:#24774d}
    .today .header em{color:#888984}
    .body {display:grid;grid-template-rows:0fr;opacity:0;visibility:hidden;transition:grid-template-rows .36s cubic-bezier(.23,.84,.24,1), opacity .26s, visibility 0s .36s}
    .header[aria-expanded="true"]+.body {grid-template-rows:1fr;opacity:1;visibility:visible;transition-delay:0s}
    .clip {overflow:hidden;min-height:0;border-radius:20px}
    .content {background:#fff; padding:0 20px 10px}
    .intro {display:flex;align-items:center;justify-content:space-between; gap:8px; height:37px;font-size:13px; font-weight:400;letter-spacing:0;color:#73766f}
    .bar {width:38%; height:4px;border-radius:8px; background:#ebedf0; overflow:hidden}
    .bar i {display:block; background:var(--accent); height:100%; border-radius:inherit; transition:width .4s cubic-bezier(.27,.9,.38,1),background .3s}
    .all {--accent:#2a8859}
    .all .bar i {background:var(--accent)}
    .rows,.other {max-height:164px;overflow:auto;scrollbar-width:thin}
    .row {display:flex;align-items:center;gap:12px;min-height:54px;width:100%;padding:4px 2px; text-align:left; font-size:15px;letter-spacing:0;font-weight:400}
    .row+.row {border-top:1px solid #69738233}
    .row:focus-visible {outline-offset:-3px;border-radius:10px}
    .row cite {border-radius:7px; border:1.5px solid #69738233;color:#fff;height:22px;width:22px;flex:none;display:grid;place-items:center;transition:background .2s,border-color .2s,transform .23s cubic-bezier(.19,1.2,.32,1)}
    .row[aria-pressed=false]:hover cite {border-color:#9299a633}
    .row:active cite {transform:scale(.8)}
    .row[aria-pressed="true"] cite {border-color:transparent;background:var(--accent);animation:pop .34s ease-out}
    .row cite svg {stroke-width:3;stroke-dasharray:24;stroke-dashoffset:24;transition:stroke-dashoffset .27s .06s}
    .row[aria-pressed="true"] cite svg {stroke-dashoffset:0}
    .row span {position:relative;transition:color .25s;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .row span::after {content:"";position:absolute; left:0;right:0;height:1px;background:currentColor;top:51%; transform:scaleX(0);transform-origin:left;transition:transform .27s .05s}
    .row[aria-pressed="true"] span {color:#81837c}
    .row[aria-pressed="true"] span::after {transform:scaleX(1)}
    .avatar {margin-left:auto;flex:none;object-fit:cover;width:26px;border-radius:50%}
    .other {padding:0 20px 10px}
    .other p {font-size:15px;line-height:1.4; margin:0;padding:8px 0;overflow-wrap:anywhere}
    .other p+p {border-top:1px solid #777f8c33}
    @keyframes pop {40%{transform:scale(1.11)}}
    @container(max-width:325px){.row {font-size:15px;gap:8px}.today .header {font-size:18px;gap:8px}.content {padding-inline:12px}}

        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
      </style>
  <div class="stack">
    <section class="today">
      <button class="header" aria-expanded="true" aria-controls="today"><svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6l2 2 4-5M2 16l2 2 4-5M12 6h10M12 16h10"/></svg><span></span><b aria-live="polite"></b><em><svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></em></button>
      <div class="body" id="today"><div class="clip"><div class="content">
        <div class="intro">Launch checklist<div class="bar"><i></i></div></div>
        <div class="rows"></div>
      </div></div></div>
    </section>
    <section class="upcoming">
      <button class="header" aria-expanded="false" aria-controls="upcoming"><i><svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M8 3v4m8-4v4M4 10h16M8 14h.1m3.9 0h.1m3.9 0h.1M8 17h.1m3.9 0h.1"/></svg></i><span>Upcoming</span><b>5</b><em><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></em></button>
      <div class="body" id="upcoming"><div class="clip"><div class="other"><p>Schedule the release</p><p>Send invitations</p><p>Export cover art</p><p>Publish the gallery</p><p>Collect feedback</p></div></div></div>
    </section>
    <section class="completed">
      <button class="header" aria-expanded="false" aria-controls="completed"><i><svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10v2a9 9 0 1 1-5-8M8 11l4 4 9-10"/></svg></i><span>Completed</span><b></b><em><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></em></button>
      <div class="body" id="completed"><div class="clip"><div class="other"></div></div></div>
    </section>
  </div>`;

  const portraits = ['media/amber.webp','media/mono.webp','media/cover.webp','media/sage.webp'];
  function avatar(i) {
    return '<img class="avatar" alt="" width="26" height="26" draggable="false" src="'+portraits[i % portraits.length]+'">';
  }
  function burst(box, x, y) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !box.animate) return;
    for (let i = 0; i < 14; i++) {
      const p = document.createElement('i');
      const a = i * 2.4;
      const r = 30 + Math.random() * 55;
      const dx = r * Math.cos(a), dy = r * Math.sin(a) - 30;
      const color = ['#dc6c46', '#3c9264', '#353833', '#e9b65f', '#87ac8e'][i % 5];
      p.style.cssText = 'pointer-events:none;position:absolute;z-index:3;width:5px;height:8px;border-radius:2px;';
      Object.assign(p.style, {left:x+'px',top:y+'px',background:color});
      box.append(p);
      p.animate([
        { transform:'scale(0)', opacity:0 },
        { transform:'translate('+dx*.8+'px,'+dy*.8+'px) rotate(180deg)', opacity:1, offset:.42 },
        { transform:'translate('+dx+'px,'+(dy+45)+'px) rotate(395deg) scale(.4)', opacity:0 }
      ], { duration: 480 + Math.random()*220, easing:'ease-out' }).onfinish = () => p.remove();
    }
  }

  class TaskCard extends HTMLElement {
    static get observedAttributes() { return ["heading","tasks","checked"]; }
    constructor() {
      super();
      this.attachShadow({mode:'open'});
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
    connectedCallback() { this.mount(); }
    disconnectedCallback() { this.dispose?.(); }
    attributeChangedCallback(name, before, after) {
      if (this.isConnected && before !== after) this.mount();
    }
    mount() {
      this.dispose?.();
      const host = this;
      const root = host.shadowRoot;
      root.replaceChildren(template.content.cloneNode(true));
      const $ = selector => root.querySelector(selector);
      const attr = (key, fallback) => host.getAttribute(key) ?? fallback;
      const emit = (type, detail) => host.dispatchEvent(new CustomEvent(type, { bubbles:true, composed:true, detail }));

      let tasks = ['Choose photos', 'Review the edit', 'Prepare the album'];
      try {
        const names = JSON.parse(attr('tasks', '[]'));
        if (Array.isArray(names) && names.length && names.every(v => typeof v === 'string' && v.trim()))
          tasks = names.slice(0,20);
      } catch { /* Keep the example tasks for invalid JSON. */ }
      const done = tasks.map((_,i) => i < Math.trunc(Number(attr('checked','1'))));
      const total = tasks.length;
      const stack = $('.stack');
      $('.today .header span').textContent = attr('heading','Today');
      const headers = root.querySelectorAll('.header');
      headers.forEach(button => {
        button.onclick = () => {
          const opening = button.getAttribute('aria-expanded') !== 'true';
          headers.forEach(el => {
            const active = el === button && opening;
            el.setAttribute('aria-expanded',String(active));
            el.nextElementSibling.inert = !active;
          });
          emit('group-change',{group: opening ? button.getAttribute('aria-controls') : null});
        };
      });
      function updateSummary() {
        const completed = done.filter(Boolean).length;
        $('.bar i').style.width = (completed / total * 100) + '%';
        $('.today b').textContent = completed === total ? 'All done' : completed+' of '+total;
        stack.classList.toggle('all', completed === total);
        const counter = $('.completed b');
        if(counter.textContent && !matchMedia('(prefers-reduced-motion:reduce)').matches)
          for(const el of [counter,$('.today b')])el.animate([{translate:'0 3px',opacity:.25},{translate:'0 0',opacity:1}],{duration:220,easing:'ease-out'});
        counter.textContent = completed;
        const history = $('#completed .other');
        history.replaceChildren();
        const entries = tasks.filter((_,i) => done[i]);
        if (!entries.length) entries.push('No completed tasks yet');
        for (const task of entries) {
          const item = document.createElement('p');
          item.textContent = task;
          history.append(item);
        }
        return completed;
      }
      tasks.forEach((label,index) => {
        const row = document.createElement('button');
        row.className = 'row';row.dataset.index=index;
        row.setAttribute('aria-pressed',String(done[index]));
        row.innerHTML = '<cite><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12l5 5L20 6" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/></svg></cite><span></span>'+avatar(index);
        row.querySelector('span').textContent = label;
        row.title = label;
        row.onclick = () => {
          const rows=$('.rows'), reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
          const positions=new Map([...rows.children].map(el=>[el,el.getBoundingClientRect().top]));
          done[index] = !done[index];
          row.setAttribute('aria-pressed',String(done[index]));
          const completed = updateSummary();
          const focused=root.activeElement===row, scroll=rows.scrollTop;
          const ordered=[...rows.children].sort((a,b)=>Number(done[a.dataset.index])-Number(done[b.dataset.index])||a.dataset.index-b.dataset.index);
          for(const item of ordered){
            item.getAnimations().filter(a=>a.id==='arrange-task').forEach(a=>a.cancel());
            rows.append(item);
          }
          if(focused)row.focus({preventScroll:true});
          rows.scrollTop=scroll;
          if(!reduced)for(const item of ordered){
            const dy=positions.get(item)-item.getBoundingClientRect().top;
            if(Math.abs(dy)>.5)item.animate([{translate:'0 '+dy+'px'},{translate:'0 0'}],{
              id:'arrange-task',duration:390,delay:144,fill:'backwards',easing:'cubic-bezier(.22,.88,.26,1)'
            });
          }
          if (completed === total) {
            const origin = stack.getBoundingClientRect();
            const target = row.getBoundingClientRect();
            burst(stack,42,target.top-origin.top+target.height/2);
            burst(stack,origin.width-107,48);
          }
          emit('task-change',{ index,label,checked:done[index],completed,total });
        };
        $('.rows').append(row);
      });
      updateSummary();
    }
  }
  customElements.define(tag, TaskCard);
})();

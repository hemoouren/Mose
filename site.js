// Allow visible keyboard navigation without leaving a ring after a pointer click.
document.addEventListener('pointerdown', () => document.documentElement.setAttribute('data-mk-pointer',''), true);
document.addEventListener('keydown', e => {
  if (/^(Tab|Arrow|Home|End|Page)/.test(e.key) || e.metaKey || e.ctrlKey)
    document.documentElement.removeAttribute('data-mk-pointer');
}, true);
// Identical framing for contact sheets, the browsing grid and generated WebP previews.
function frame(container,d,live=false) {
 const colors={
   'drift-voice':'#f3f4f6','sound-island':'#f3f4f6','photo-deck':'#fff','glass-star':'#fff','drop-zone':'#f3f4f6',
   'orbit-cards':'#202124','progress-card':'#f3f4f6','studio-index':'#f3f4f6','issue-reader':'#f3f4f6',
   'sky-forecast':'#eff0f2','status-badges':'#fff',
   'pulse-area':'#f0f1f3','gate-pass':'#eef0f3','ink-stream':'#fff','action-cluster':'#f3f4f6'
 };
 const palette=['#f4f5f7','#f2f3f5','#f4f4f5','#f3f4f6','#eff0f2'];
 const full=d.slug==='scene-lens'||['Grainient','Horizon X','Unslop'].includes(d.origin);
 const bg=colors[d.slug]||(full?'#1a1a1d':palette[Array.from(d.slug).reduce((s,k)=>s+k.charCodeAt(0),0)%palette.length]);
 container.style.background=bg;
 container.innerHTML='<div class="centerpiece"><div class="piece">'+d.example+'</div></div>';
 const inner=container.firstChild, widget=inner.firstChild, leaf=widget.firstElementChild;
 if(!leaf)return;
 const resize=()=>{
   const {offsetWidth:w,offsetHeight:h}=leaf;
   if(!w||!h)return;
   const small=['ai-button','align-switch','like-counter','filter-chip','avatar-chip','live-status','search-field','upload-button','neon-launch'].includes(d.slug);
   const focus={'search-field':.82,'neon-launch':.56,'sky-forecast':.81,'split-bill':.764,'cart-burst':.82,'magnetic-point':.85,'drift-voice':.795,'photo-deck':.81,'sound-island':.8,'file-pocket':.86,'market-candles':.82,'city-ride':.83,'season-split':.93,'scene-lens':.88,'like-counter':.34,'venue-map':.84,'toast-stack':.69,'action-cluster':.76,'orbit-cards':.83};
   const ratio=focus[d.slug]||(small?.425:.795);
   const zoom=full?Math.max(802/w,502/h):Math.min(800*ratio/w,500*ratio/h,small?2.6:1.38);
   widget.style.transform='scale('+zoom+')';
   inner.style.transform='translate(-50%,-50%) scale('+container.clientWidth/800+')';
 };
 resize();
 const observer=new ResizeObserver(resize);
 observer.observe(container);observer.observe(leaf);
 return ()=>{observer.disconnect();container.replaceChildren()};
}
function register(d) {
 if(!d.src||customElements.get('motion-'+d.slug))return;
 const s=document.createElement('script');s.textContent=sourceFor(d,assets);
 document.head.append(s);s.remove();
}
(() => {
  const $=selector=>document.querySelector(selector), all=selector=>Array.from(document.querySelectorAll(selector));
  const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const body=document.body, nav=$('#nav'), search=$('#search'), host=$('#play'), stage=$('#stage');
  const params=new URLSearchParams(location.search);
  const embedded=params.has('embed');
  const mobile=()=>matchMedia('(max-width:950px)').matches;
  let current, tab='usage', mode='html', content='', toastTimer;
  let previewTheme=false;
  const message=s=>{
    $('#toast').textContent=s;$('#toast').classList.add('show');
    clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),1960);
  };
  function theme(value){
    document.documentElement.dataset.theme=value;
    $('#color').innerHTML=$('#theme').innerHTML=icons[value==='dark'?'Sun':'Moon'];
    try{localStorage.setItem('studio:themeV3',value)}catch{}
  }
  let initial='light';
  try{if(localStorage.getItem('studio:themeV3')==='dark')initial='dark'}catch{}
  theme(initial);
  $('#theme').onclick=()=>theme(document.documentElement.dataset.theme==='light'?'dark':'light');
  $('#backdrop').onclick=()=>{previewTheme=!previewTheme;stage.classList.toggle('swap',previewTheme)};
  function toggleNav(show){
    body.classList.toggle('collapsed',!show&&!mobile());
    body.classList.toggle('open',show&&mobile());
    if(show)$('#search').focus();
  }
  $('#menu').onclick=()=>toggleNav(true);
  $('#collapse').onclick=$('#scrim').onclick=()=>{toggleNav(false);$('#menu').focus()};
  const categoryOrder=['卡片与媒体','动效与交互','按钮与控件','视觉背景','文字与排版','工具与面板'];
  const prefix=g=>String.fromCharCode(65+categoryOrder.indexOf(g));
  function side(){
    const q=search.value.trim().toLowerCase();
    const hits=data.filter(d=>[d.group,d.slug,d.zh,d.title,d.desc].join(' ').toLowerCase().includes(q));
    let out='';
    for(const group of categoryOrder){
      const items=hits.filter(d=>d.group===group);
      if(!items.length)continue;
      out+='<h2><b>'+prefix(group)+'</b>'+group+'<span>'+items.length+'</span></h2>';
      out+=items.map(d=>`<a href="#${d.slug}" ${d===current?'aria-current="page"':''} title="${esc(d.zh)}">${icons[d.icon]}${esc(d.title)}</a>`).join('');
    }
    nav.innerHTML=out||'<div class="empty">未找到匹配的组件<button id="clear">清除搜索</button></div>';
    if(!out)$('#clear').onclick=()=>{search.value='';side();search.focus()};
  }
  $('#total').textContent=data.length;
  search.oninput=()=>{side();nav.scrollTop=0};
  search.onkeydown=e=>{
    if(e.key==='Enter'||e.key==='ArrowDown'){
      e.preventDefault();const first=nav.querySelector('a');
      if(e.key==='Enter')first?.click();else first?.focus();
    }
  };
  nav.onclick=e=>{
    const link=e.target.closest('a');
    if(!link)return;
    if(mobile())body.classList.remove('open');
    if(link.hash===location.hash)window.scrollTo(0,0);
  };
  $('.brand').onclick=()=>{search.value='';side();body.classList.remove('open')};
  function full(value){
    stage.classList.toggle('full',value);
    const btn=$('#expand');
    btn.innerHTML=icons[value?'Minimize':'Maximize'];
    btn.title=value?'退出放大 (Esc)':'放大预览';
    btn.setAttribute('aria-label',btn.title);
    if(!value)document.body.append($('#toast'));
    else stage.append($('#toast'));
    for(const n of ['#side','#bar','#reference','#intro']) $(n).inert=value;
  }
  $('#expand').onclick=()=>full(!stage.classList.contains('full'));
  document.addEventListener('keydown',e=>{
    if(accountDialog.open||peek.open||e.defaultPrevented)return;
    if(e.key==='Escape'&&e.composedPath().includes(host)&&!stage.classList.contains('full'))return;
    if(body.classList.contains('home')){
      if(e.key==='Escape'){if(!popup.hidden){closeMenu();filterBtn.focus()}else{query.value='';grid()}}
      if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();query.focus();query.select()}
      return;
    }
    if(e.key==='Escape'){
      if($('#manual').open||$('#settings').open)return;
      if(stage.classList.contains('full'))full(false);
      else if(document.activeElement===search&&search.value){search.value='';side()}
      else if(body.classList.contains('open'))body.classList.remove('open');else if(!embedded)location.hash=savedOnly?'saved':'explore';
    }
  });
  function mount(){
    host.replaceChildren();sizing(host,current);
    register(current);
    const temp=document.createElement('template');
    temp.innerHTML=current.example;
    host.append(temp.content.cloneNode(true));
    stage.dataset.widget=current.slug;
    if(!embedded&&!matchMedia('(prefers-reduced-motion:reduce)').matches)
      host.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:210,easing:'ease-out'});
  }
  $('#reset').onclick=()=>{
    if(!matchMedia('(prefers-reduced-motion:reduce)').matches)$('#reset svg').animate([{rotate:'0deg'},{rotate:'-360deg'}],{duration:360});
    mount();message('已复位');
  };
  const regex=/("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`[^`]*`)|(\/\/.*)|(\b(?:const|type|function|return|new|let|var|static|import|export|default|from|class|extends|this|await|async|if|else|for|of|true|false|null|interface|super|typeof|void|as)\b)|(\b\d+(?:\.\d+)?\b)|(<\/?[\w-]+|[\w.-]+(?=\())|([{}[\]()<>=;,.])/g;
  function highlight(line){
    let s='',last=0;
    for(const m of line.matchAll(regex)){
      s+=esc(line.slice(last,m.index));
      last=m.index+m[0].length;
      const css=['st','cm','kw','num','tg','pun'][m.slice(1).findIndex(x=>x!==undefined)];
      s+='<span class="'+css+'">'+esc(m[0])+'</span>';
    }
    return s+esc(line.slice(last));
  }
  function table(labels,rows){
    return '<table><thead><tr>'+labels.map(l=>'<th>'+l+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
  }
  function render(){
    const d=current,react=mode==='react',panel=$('#panel'), note=$('#note');
    all('[data-tab]').forEach(el=>{const yes=el.dataset.tab===tab;el.setAttribute('aria-selected',String(yes));el.tabIndex=yes?0:-1});
    all('[data-mode]').forEach(el=>{el.classList.toggle('on',el.dataset.mode===mode);el.setAttribute('aria-pressed',el.dataset.mode===mode)});
    $('.editor').hidden=tab==='api';$('#langs').hidden=tab==='prompt';
    $('#copy').title=tab==='prompt'?'复制 AI 提示词':'复制完整代码';
    $('#copy').setAttribute('aria-label',$('#copy').title);
    if(tab==='api'){
      panel.innerHTML='<div class="api"><h3>属性</h3>'+table(['名称','类型','默认值','说明'],d.props)+
        '<h3>事件</h3>'+table(['事件名','回调数据'],d.events)+
        (d.slots?'<h3>插槽</h3>'+esc(d.slots.join(' · '))+' 可替换三页的默认内容。':'')+'</div>';
      note.textContent='使用 addEventListener 监听事件，通过 event.detail 读取数据。';
    } else if(tab==='prompt'){
      content=d.prompt;
      panel.innerHTML='<div class="prompt">'+esc(content).split('\n').map(s=>'<p>'+s+'</p>').join('')+'</div>';
      note.textContent='提示词已收录在组件包的 prompt.txt 中。';
    } else {
      const isSrc=tab==='source';
      $('[data-mode=html]').textContent=isSrc?'JS':'HTML';
      content=isSrc?(react?jsx(d):sourceFor(d,assets)):sample(d,react);
      const shown=isSrc&&!react?sourceFor(d,{}):content;
      panel.innerHTML='<pre><code>'+shown.split('\n').map((line,i)=>'<div><span class="ln">'+(i+1)+'</span><span>'+highlight(line)+'</span></div>').join('')+'</code></pre>';
      if(!isSrc)note.textContent=react?'下载组件后，将 '+widget(d)+'.tsx 和 '+d.slug+'.js 放在示例同一目录。':'下载组件后，把 '+d.slug+'.js 放在 HTML 旁边。双击包内的 demo.html 可独立试用。';
      else if(react)note.textContent='此文件是 React + TypeScript 适配器，需与下载包中的 '+d.slug+'.js 同目录。';
      else note.textContent=d.src.includes('media/')?'预览以素材路径缩写。复制的 JS 和下载文件均已内嵌素材，可直接保存为 '+d.slug+'.js。':'复制后保存为 '+d.slug+'.js。使用原生 JavaScript 和 Shadow DOM，无需安装依赖。';
    }
    panel.scrollTop=panel.scrollLeft=0;
    if(!matchMedia('(prefers-reduced-motion:reduce)').matches)panel.animate([{opacity:.3,translate:'0 3px'},{opacity:1,translate:'0 0'}],{duration:215,easing:'ease-out'});
  }
  all('[data-tab]').forEach((el,i,list)=>{
    el.onclick=()=>{tab=el.dataset.tab;render()};
    el.onkeydown=e=>{
      if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
      const target=list[(i+(e.key==='ArrowLeft'?-1:1)+list.length)%list.length];target.focus();target.click();
    };
  });
  all('[data-mode]').forEach(el=>el.onclick=()=>{mode=el.dataset.mode;render()});
  $('#copy').onclick=async()=>{
    let value=content;
    if(tab==='source'&&mode==='html'){
      const d=current;
      try{await embedFiles([d]);value=sourceFor(d,assets)}catch{message('素材暂时不可用，请稍后重试');return}
    }
    try{await navigator.clipboard.writeText(value)}
    catch{
      const tmp=document.createElement('textarea');tmp.style.cssText='position:fixed;top:0;opacity:0';tmp.value=value;
      body.append(tmp);tmp.focus();tmp.select();let copied=false;
      try{copied=document.execCommand('copy')}catch{}finally{tmp.remove()}
      if(!copied){
        $('#manual textarea').value=value;$('#manual').showModal();$('#manual textarea').select();return;
      }
    }
    message(tab==='prompt'?'已复制 AI 提示词':'已复制完整代码');
  };
  const resources=d=>[...new Set(d.src.match(/media\/[\w.-]+\.(?:webp|mp3|jpg|wav|png)/g)||[])];
  const filesLoading=new Map();
  async function embedFiles(rows){
    if(offline)return;
    const refs=new Set(rows.flatMap(resources));
    await Promise.all([...refs].map(async key=>{
      if(assets[key]?.startsWith('data:'))return;
      if(!filesLoading.has(key))filesLoading.set(key,(async()=>{
        const res=await fetch(assets[key]);
        if(!res.ok)throw new Error('素材读取失败');
        const blob=await res.blob();
        assets[key]=await new Promise((ok,fail)=>{
          const reader=new FileReader();reader.onload=()=>ok(reader.result);reader.onerror=fail;reader.readAsDataURL(blob);
        });
      })().finally(()=>filesLoading.delete(key)));
      await filesLoading.get(key);
    }));
  }
  async function download(complete){
    const d=current, button=complete?$('#download-all'):$('#download');
    try{
      button.disabled=true;
      const rows=complete?data:[d];
      await embedFiles(rows);
      const files=complete?contents(rows,assets):filesFor(d,assets);
      const zip=new JSZip();
      zip.file('LICENSE',projectLicense);
      zip.file('NOTICES.txt',notices);
      zip.file('fonts/InterTight.ttf',$('#kit-font').textContent.split('base64,')[1].split("'")[0],{base64:true});
      zip.file('fonts/OFL.txt',$('#font-license').textContent);
      for(const [name,value] of Object.entries(files))zip.file(name,value);
      if(!complete) {
        for(const key of new Set(d.src.match(/media\/[\w.-]+\.(?:webp|mp3|jpg|wav|png)/g)||[])){
          zip.file(key,assets[key].split(',')[1],{base64:true});
        }
        if(d.src.includes('media/'))zip.file('editable.js',sourceFor(d,{}));
      }else{
        for(const key of new Set(rows.flatMap(resources)))zip.file(key,assets[key].split(',')[1],{base64:true});
      }
      const blob=await zip.generateAsync({type:'blob',compression:'STORE'});
      const url=URL.createObjectURL(blob),a=document.createElement('a');
      a.href=url;a.download=(complete?'Motion-Kit-Components':d.slug)+'.zip';
      body.append(a);a.click();a.remove();
      setTimeout(()=>URL.revokeObjectURL(url),30000);
      message('已生成 '+a.download);
    }catch(err){message('打包失败，请重新下载');console.error(err)}
    finally{button.disabled=false}
  }
  $('#download').onclick=()=>download(false);
  $('#download-all').onclick=()=>download(true);
  // Local parameters update the preview and the generated examples together.
  const defaults=new Map(data.map(d=>[d.slug,{example:d.example,prompt:d.prompt}]));
  const settings=$('#settings');
  const choices={'align-switch':['left','center','right'],'live-status':['online','away','busy','offline'],
    'status-badges':['pending','submitted','review','progress','success','failed','expired']};
  const bounds={
    'glass-star.size':[80,410,1], 'glass-star.angle':[0,360,3],

    'drop-zone.limit':[1,12,1],
    'toast-stack.count':[1,4,1], 'progress-card.value':[0,100,1],
    'progress-card.duration':[500,600000,1], 'like-counter.count':[0,999999,1], 'photo-deck.index':[0,5,1],
    'ai-button.duration':[200,30000,1], 'task-card.checked':[0,20,1]
  };
  Object.assign(bounds,{
    'orbit-cards.speed':[-60,60,1],'drift-voice.level':[0,1,.01],'file-fan.selected':[0,2,1],'recipe-scale.servings':[1,6,1],'season-split.split':[0,100,1],
    'spine-shelf.index':[0,4,1],'magnetic-point.radius':[10,65,1],'pixel-lens.radius':[18,120,1],
    'ripple-clap.count':[0,999999,1],'scene-lens.zoom':[1.2,4,.1],'signal-orb.level':[0,3,1],
    'ink-stream.pace':[35,1000,1],'crop-studio.zoom':[100,220,1],
    'film-tickets.price':[1,999,1],'fold-notes.open':[0,3,1],
    'photo-light.power':[0,100,1],'project-estimate.daily':[1,9999,1],'release-track.selected':[0,3,1],
    'time-roller.hour':[0,23,1],'time-roller.minute':[0,55,5],'pattern-press.seed':[0,65535,1],
    'print-raster.pitch':[5,28,1],'code-boxes.length':[4,8,1],'color-pour.ratio':[0,100,1],
    'comet-rating.rating':[0,5,1],'iris-lock.target':[1,256,1],'origin-picker.origin':[0,8,1],
    'page-rail.pages':[1,999,1],'page-rail.current':[1,999,1],'plan-meter.rate':[1,99,1],
    'spectrum-drop.hue':[0,360,1],'split-bill.amount':[0,9999,.01],'tide-slider.value':[0,100,1]
  });
  const parseHTML=html=>{
    const temp=document.createElement('template');temp.innerHTML=html;
    return Object.fromEntries(Array.from(temp.content.firstElementChild.attributes,a=>[a.name,a.value]));
  };
  function edit(){
    const attrs=parseHTML(current.example);
    $('#fields').replaceChildren();
    for(const [key,type,initial,help] of current.props){
      const label=document.createElement('label');
      const list=current.slug==='drift-voice'&&key==='state'?['auto','idle','listening','thinking','speaking','paused']:type==='boolean'||['true','false'].includes(initial)?['true','false']:key==='value'?choices[current.slug]:null;
      const input=document.createElement(list?'select':type==='JSON'?'textarea':'input');
      const value=attrs[key]??(type==='JSON'||String(initial).startsWith('内置')||current.slug==='progress-card'&&key==='value'?'':initial);
      const keyName=current.slug+'.'+key;
      label.innerHTML='<strong>'+esc(key)+'</strong><small>'+esc(help)+'</small>';
      if(list)list.forEach(v=>input.add(new Option(v,v)));
      else if(type==='number'){
        input.type='number';
        const [min,max,step]=bounds[keyName]||(key==='speed'?[.1,3,.1]:[-99999,99999,'any']);
        Object.assign(input,{min,max,step});
      }else if(type==='JSON')input.rows=3;else if(key==='date')input.type='date';
      input.name=key;
      input.value=value;
      input.dataset.start=value;
      input.placeholder=String(initial)||(type==='JSON'?'JSON':'选填');
      input.maxLength=type==='JSON'?20000:1024;
      input.oninput=()=>input.setCustomValidity('');
      label.append(input);$('#fields').append(label);
    }
    $('#form-title').textContent=current.title+' 参数';
    settings.showModal();
    $('#fields').scrollTop=0;
  }
  $('#tune').onclick=edit;
  $('#dismiss').onclick=()=>settings.close();
  function sync(){
    settings.close();mount();render();
    $('#tune').classList.toggle('custom',defaults.get(current.slug).example!==current.example);
  }
  $('#restore').onclick=()=>{Object.assign(current,defaults.get(current.slug));sync();message('已恢复示例参数')};
  $('#fields-form').onsubmit=e=>{
    e.preventDefault();
    const attrs=parseHTML(current.example);
    for(const field of all('#fields [name]')){
      const key=field.name;
      if(field.value===field.dataset.start)continue;
      let value=field.value.trim();
      const error=text=>{field.setCustomValidity(text);field.reportValidity()};
      if(value&&field.tagName==='TEXTAREA'){
        try{
          const rows=JSON.parse(value);
          if(!Array.isArray(rows)||!rows.length)throw Error();
          if(key==='images'&&(rows.length<2||rows.length>6||rows.some(v=>typeof v?.src!=='string'||!v.src)))return error('请提供 2 至 6 张图片，每项应有 src 地址。');
          if(key==='tasks'&&(rows.length>20||rows.some(v=>typeof v!=='string'||!v.trim())))return error('请提供 1 至 20 个非空任务名称。');
          if(key==='messages'&&(rows.length>4||rows.some(v=>typeof v?.title!=='string'||typeof v?.body!=='string')))return error('请提供 1 到 4 条带 title 和 body 的消息。');
          value=JSON.stringify(rows);
        }catch{return error('请输入有效的非空 JSON 数组。')}
      }
      if(value||key==='selected')attrs[key]=value;else delete attrs[key];
    }
    if(current.slug==='page-rail')attrs.current=String(Math.min(+attrs.pages||12,+attrs.current||2));
    if(current.slug==='photo-deck'){
      const count=attrs.images?JSON.parse(attrs.images).length:3;
      attrs.index=String(Math.min(Number(attrs.index)||0,count-1));
    }
    const tag='motion-'+current.slug;
    current.example='<'+tag+Object.entries(attrs).map(([key,v])=>' '+key+'="'+esc(v)+'"').join('')+'></'+tag+'>';
    const start=defaults.get(current.slug);
    current.prompt=start.prompt+(current.example===start.example?'':'\n\n请按这个实例的配置输出可运行示例。\n'+current.example);
    sync();message('已更新预览和用法');
  };
  // Gallery
  const query=$('#query'),gallery=$('#gallery'),accountDialog=$('#accountDialog');
  const store=(key,value)=>{try{key='studio:'+key;if(value===undefined)return JSON.parse(localStorage.getItem(key));localStorage.setItem(key,JSON.stringify(value))}catch{}};
  const catalogKeys=new Set(data.map(item=>item.slug));
  const activeMarks=items=>Array.isArray(items)?items.filter(slug=>catalogKeys.has(slug)):[];
  const favorites=new Set(activeMarks(store('saved')));
  const picks='file-pocket sound-island scene-lens market-candles city-ride iris-lock task-card prism-curtain photo-deck halo-vinyl venue-map drift-voice studio-index sky-forecast split-bill drop-zone grain-pass cart-burst pixel-lens venue-map season-split recipe-scale card-mockup spine-shelf pixel-garden file-fan edition-picker invoice-fold magnetic-point gate-pass pulse-area issue-reader poster-fold toast-stack photo-deck file-pocket ink-register action-cluster vinyl-shelf tide-slider halo-vinyl market-candles radial-tools aureole gel-switch task-card film-tickets orbit-cards spectrum-drop tide-silk prism-curtain glass-star month-ribbon'.split(' ');
  const selected=[...new Set(picks)].map(key=>data.find(d=>d.slug===key)).filter(Boolean);
  const order=[...selected,...data.filter(d=>!selected.includes(d))];
  const sections={'全部':'LayoutGrid','卡片与媒体':'Images','动效与交互':'MousePointerClick','按钮与控件':'SlidersHorizontal','视觉背景':'Palette','文字与排版':'Type','工具与面板':'PanelsTopLeft'};
  for(const name of new Set(data.filter(d=>d.origin).map(d=>d.origin).sort()))$('#origin').add(new Option(name,name));
  for(const d of data)if(!sections[d.group])sections[d.group]='Shapes';
  $('#groups').innerHTML=Object.keys(sections).filter(g=>g==='全部'||data.some(d=>d.group===g)).map(g=>`<button data-group="${g}">${g}</button>`).join('');
  let group='全部',savedOnly=false,list=[],scrollYBefore=0,restores=[],selectedSlug;
  if(!/Mac/.test(navigator.platform))$('.globalSearch kbd').textContent='Ctrl K';
  const likes=new Set(activeMarks(store('likes')));
  const peek=$('#peek'),sampleBox=$('#sampleBox');
  let peekAt=-1;
  const kitButton=$('#openKit'),kitLinks=$('#kitLinks');
  // Resolve the project from its Pages URL. Local files have no repository link.
  const pages=location.hostname.match(/^([a-z0-9-]+)\.github\.io$/i);
  if(pages){
    const project=location.pathname.split('/')[1];
    if(/^[a-z0-9._-]+$/i.test(project)&&!project.endsWith('.html')){
      const repo=document.createElement('a');
      repo.href='https://github.com/'+pages[1]+'/'+project;
      repo.target='_blank';repo.rel='noopener noreferrer';
      repo.innerHTML=icons.ArrowUpRight+'GitHub';
      kitLinks.insertBefore(repo,$('#loginMenu'));
    }
  }
  const noMotion=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
  $('#libraryTotal').textContent=data.length;
  $('#mast .login').classList.toggle('online',!offline);
  function showLinks(open){
    kitLinks.hidden=!open;
    kitButton.setAttribute('aria-expanded',String(open));
  }
  kitButton.onclick=()=>showLinks(kitLinks.hidden);
  document.addEventListener('click',e=>{if(e.target.closest('#openKit')!==kitButton)showLinks(false)});
  document.addEventListener('focusin',e=>{if(!e.target.closest('.navFly'))showLinks(false)});
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&!kitLinks.hidden){e.stopImmediatePropagation();showLinks(false);kitButton.focus()}
  },true);
  $('#homeMenu').onclick=()=>$('#browse').click();
  $('#savedMenu').onclick=()=>$('#mine').click();
  $('#downloadMenu').onclick=()=>$('#bundle').click();
  $('#heartMenu').onclick=()=>{
    if(savedOnly){savedOnly=false;history.pushState(null,'','#explore');document.title='组件库 · Mose'}
    resetFilters();$('#likesOnly').checked=true;grid();
    $('#catalogHead').scrollIntoView({block:'start'});
  };
  let lastPick='';
  $('#chooseMenu').onclick=$('#surprise').onclick=()=>{
    if(!list.length){resetFilters();if(!list.length){message('收藏夹里还没有组件');return}}
    const live=list.filter(item=>item.slug!==lastPick);
    const choices=live.length?live:list;
    const item=choices[Math.floor(Math.random()*choices.length)];
    lastPick=item.slug;quick(list.indexOf(item));
  };
  const pet=$('.sprite'),eyes=pet.querySelector('.pupils');
  $('#welcome').onpointermove=e=>{
    if(noMotion())return;
    const bounds=pet.getBoundingClientRect(),x=e.clientX-bounds.left-bounds.width/2,y=e.clientY-bounds.top-bounds.height/2;
    const dist=Math.max(65,Math.hypot(x,y));
    eyes.style.transform='translate('+(x*2.4/dist)+'px,'+(y*2.6/dist)+'px)';
  };
  $('#welcome').onpointerleave=()=>eyes.style.transform='';
  $('#order').onchange=grid;
  function sizing(box,item){
    box.dataset.widget=item.slug;
    const visual=item.slug==='scene-lens'||['Grainient','Horizon X','Unslop'].includes(item.origin);
    box.classList.toggle('artwork',visual);
    box.classList.toggle('scalable',!visual&&!['卡片与媒体','工具与面板'].includes(item.group)&&!['card-mockup','cart-burst','split-bill','studio-booking','plan-meter','origin-picker','tide-slider','month-ribbon','spectrum-drop','color-pour'].includes(item.slug));

  }
  function quick(index){
    if(!list.length)return;
    peekAt=(index+list.length)%list.length;
    const item=list[peekAt];
    $('#previewTitle').textContent=item.title;
    $('#previewGroup').textContent=prefix(item.group)+'   '+item.group;
    $('#peekHelp').textContent=item.hint;
    $('#docLink').href='#'+item.slug;
    $('#docLink span').textContent='查看代码';
    if(!peek.open)peek.showModal();
    sampleBox.replaceChildren();sizing(sampleBox,item);
    register(item);sampleBox.innerHTML=item.example;
    if(!matchMedia('(prefers-reduced-motion:reduce)').matches)sampleBox.animate([{opacity:.12,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:260,easing:'ease-out'});
    $('#peekPrev').hidden=$('#peekNext').hidden=list.length<2;
  }
  $('#peekPrev').onclick=()=>quick(peekAt-1);
  $('#peekNext').onclick=()=>quick(peekAt+1);
  $('#docLink').onclick=e=>{selectedSlug=e.currentTarget.hash.slice(1);scrollYBefore=scrollY;peek.close()};
  $('#peekClose').onclick=()=>peek.close();
  peek.onclick=e=>{if(e.target===peek)peek.close()};
  peek.onclose=()=>{if(!peek.open)sampleBox.replaceChildren()};
  function changeLike(btn){
    const key=btn.dataset.like;
    if(likes.has(key))likes.delete(key);else likes.add(key);
    btn.setAttribute('aria-pressed',String(likes.has(key)));
    btn.title=likes.has(key)?'取消喜欢':'喜欢';
    if(member.authenticated)syncMark('likes',key,likes.has(key));else store('likes',[...likes]);
    if($('#likesOnly').checked)grid();
  }
  $('#likesOnly').onchange=()=>{grid();closeMenu()};
  function updateSaved(){
    $('#mine small').textContent=favorites.size||'';
    for(const btn of all('[data-save],#save')){
      const d=data.find(d=>d.slug===btn.dataset.save)||current;
      if(!d)continue;
      const saved=favorites.has(d.slug);
      btn.setAttribute('aria-pressed',String(saved));
      btn.title=(saved?'取消收藏 ':'收藏 ')+d.title;
      btn.setAttribute('aria-label',btn.title);
    }
  }
  function toggleSaved(slug){
    if(favorites.has(slug))favorites.delete(slug);
    else favorites.add(slug);
    if(member.authenticated)syncMark('saved',slug,favorites.has(slug));else store('saved',[...favorites]);
    message(favorites.has(slug)?'已加入收藏夹':'已取消收藏');
    if(savedOnly&&body.classList.contains('home'))grid();
    else updateSaved();
  }
  $('#save').onclick=()=>toggleSaved(current.slug);
  gallery.onclick=e=>{
    const expand=e.target.closest('[data-peek]'),heart=e.target.closest('[data-like]');
    if(expand)return quick(list.findIndex(d=>d.slug===expand.dataset.peek));
    if(heart)return changeLike(heart);
    const btn=e.target.closest('[data-save]');
    if(btn)toggleSaved(btn.dataset.save);
    if(e.target.closest('a')){scrollYBefore=scrollY;selectedSlug=e.target.closest('a').hash.slice(1)}
  };
  function clean(){for(const f of restores.splice(0))f();gallery.replaceChildren()}
  function grid(){
    clean();
    const liked=$('#likesOnly').checked;
    const words=query.value.trim().toLowerCase().split(/\s+/);
    const source=$('#origin').value,sort=$('#order').value;
    list=(sort==='new'?[...data].reverse():order).filter(d=>{
      if(liked&&!likes.has(d.slug)||savedOnly&&!favorites.has(d.slug)||group!=='全部'&&group!==d.group||source&&source!==(d.origin||'Mose'))return false;
      const summary=[d.slug,d.title,d.zh,d.group,d.origin,d.hint,d.desc].join(' ').toLowerCase();
      return words.every(w=>summary.includes(w));
    });
    if(sort==='az')list.sort((a,b)=>a.title.localeCompare(b.title));
    $('#headline').textContent=savedOnly?'收藏夹':liked?'我的喜欢':'浏览组件';
    $('#quantity').textContent=list.length;
    $('#welcome').hidden=savedOnly||liked||!!query.value.trim();
    $('#foot-count').textContent=list.length+' 个组件';
    $('#filters').classList.toggle('liveFilter',!!(liked||source ));
    $('#browse').classList.toggle('chosen',!savedOnly);$('#mine').classList.toggle('chosen',savedOnly);
    all('[data-group]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.group===group)));
    gallery.innerHTML=list.map(d=>`<article class="tile">
      <a href="#${d.slug}" aria-label="${esc(d.title+' · '+d.zh)}">
        <div class="cover">
          ${thumbs[d.slug]?'<img alt="" loading="lazy" decoding="async" src="'+thumbs[d.slug]+'">':''}
          ${d.slug==='drift-voice'?'<span class="fresh chip">新</span>':''}
        </div>
        <div class="tile-meta"><span class="tile-name">${esc(d.title)}</span><small>${esc(d.group)}</small></div>
      </a>
      <div class="previewButtons">
       <button class="floatBtn enlarge" data-peek="${d.slug}" title="放大体验" aria-label="放大体验 ${esc(d.title)}">${icons.Expand}</button>
      </div>
      <div class="tileActions">
        <button class="ico like" data-like="${d.slug}" aria-pressed="${likes.has(d.slug)}" aria-label="喜欢 ${esc(d.title)}" title="喜欢">${icons.Heart}</button>
        <button class="ico bookmark" data-save="${d.slug}">${icons.Bookmark}</button>
      </div>
    </article>`).join('');
    if(!list.length){
      const empty=savedOnly&&!favorites.size;
      gallery.innerHTML=`<div class="noresult">${icons[empty?'Bookmark':'LayoutGrid']}${empty?'收藏组件后，就能在这里快速找到它们。':'没有符合条件的组件。'}<button class="clear">${empty?'浏览组件库':'清空筛选'}</button></div>`;
      $('.noresult button').onclick=()=>{resetFilters();if(empty)location.hash='explore'};
    }
    const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
    const io=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>target.setVisible?.(isIntersecting)),{threshold:.12});
    restores.push(()=>io.disconnect());
    all('.cover').forEach((box,i)=>{
      const d=list[i],tile=box.closest('.tile'),img=box.querySelector('img');
      const auto=['Grainient','Horizon X','Unslop'].includes(d.origin)||['drift-voice','orbit-cards','progress-card','ink-stream'].includes(d.slug);
      let stop,visible=false,hovered=false;
      const draw=()=>{
        const on=visible&&!reduce&&(auto||hovered);
        if(!on&&thumbs[d.slug]){stop?.();stop=null;return}
        if(stop)return;
        register(d);
        const mini=document.createElement('div');mini.className='mini';mini.inert=true;
        // The preview lives inside a link. Never let events synthesized by a widget activate that link.
        mini.addEventListener('click',e=>{e.preventDefault();e.stopPropagation()});
        box.prepend(mini);
        const dispose=frame(mini,d);
        // Thumbnail anchors still navigate. Forward only passive motion to a preview's own surface.
        const root=mini.querySelector('.piece').firstElementChild.shadowRoot;
        const surface=root?.querySelector('.surface')||root?.querySelector(({
          'scene-lens':'button','market-candles':'section','vinyl-shelf':'main button'
        })[d.slug]||'.__no_surface');
        if(surface)box.onpointermove=e=>{
          if(e.pointerType!=='mouse')return;
          const bounds=surface.getBoundingClientRect();
          surface.dispatchEvent(new PointerEvent('pointermove',{pointerType:e.pointerType,isPrimary:true,
            clientX:Math.max(bounds.left,Math.min(bounds.right,e.clientX)),clientY:Math.max(bounds.top,Math.min(bounds.bottom,e.clientY))}));
        };
        const timer=setTimeout(()=>{
          if(!hovered)return;
          if(d.slug==='file-pocket')root.host.setOpen(true);
          if(d.slug==='city-ride')root.querySelector('.spot')?.dispatchEvent(new PointerEvent('pointerenter',{pointerType:'mouse'}));
          if(d.slug==='iris-lock'){
            const field=root.querySelector('input');
            field.value='sample';field.dispatchEvent(new Event('input'));
          }
        },240);
        stop=()=>{box.onpointermove=null;clearTimeout(timer);dispose?.();mini.remove()};
      };
      box.setVisible=value=>{visible=value;draw()};
      io.observe(box);
      tile.onpointerenter=e=>{if(e.pointerType==='mouse'&&!hovered){hovered=true;draw()}};
      tile.onpointerleave=()=>{if(hovered){hovered=false;draw()}};
      restores.push(()=>{box.setVisible=null;stop?.()});
    });
    updateSaved();
  }
  function resetFilters(){
    group='全部';query.value='';$('#likesOnly').checked=false;$('#order').value='hand';$('#origin').value='';
    $('#groups').scrollLeft=0;grid();closeMenu();
  }
  $('#groups').onclick=e=>{
    const btn=e.target.closest('button');if(!btn)return;
    group=btn.dataset.group;btn.scrollIntoView({inline:'nearest',block:'nearest',behavior:'smooth'});grid();
  };
  const filterBtn=$('#filters'),popup=$('.popover');
  function closeMenu(){popup.hidden=true;filterBtn.setAttribute('aria-expanded','false')}
  filterBtn.onclick=()=>{popup.hidden=!popup.hidden;filterBtn.setAttribute('aria-expanded',String(!popup.hidden))};
  document.addEventListener('click',e=>{if(!popup.hidden&&!e.target.closest('.dropper'))closeMenu()});
  $('.popover .clear').onclick=resetFilters;
  all('.popover select').forEach(s=>s.onchange=grid);
  $('#up').onclick=()=>window.scrollTo({top:0,behavior:'smooth'});
  $('#bundle').onclick=()=>download(true);
  query.oninput=()=>{grid();window.scrollTo(0,0)};
  query.onkeydown=e=>{if(e.key==='Enter')gallery.querySelector('a')?.click()};
  $('#color').onclick=()=>$('#theme').click();
  $('#mast .brand').onclick=()=>{resetFilters();window.scrollTo(0,0)};
  $('#mine').onclick=$('#browse').onclick=()=>{scrollYBefore=0;resetFilters();window.scrollTo(0,0)};
  function browse(){
    const wasHome=body.classList.contains('home'), next=location.hash==='#saved';
    if(next!==savedOnly){scrollYBefore=0;savedOnly=next;resetFilters()}
    body.classList.add('home');body.classList.remove('open');
    $('#library').hidden=false;
    document.title=(savedOnly?'收藏夹':'组件库')+' · Mose';
    host.replaceChildren();grid();
    const target=wasHome?0:scrollYBefore;
    if(selectedSlug)gallery.querySelector('a[href="#'+selectedSlug+'"]')?.focus({preventScroll:true});
    requestAnimationFrame(()=>scrollTo(0,target));
  }
  let member={authenticated:false};
  const offer=$('#offer');
  const btn=(id,label,sub=false)=>`<button id="${id}" class="${sub?'subBtn':'mainBtn'}">${label}</button>`;
  function account(){
    for(const item of all('.login,#loginMenu')){
      item.hidden=false;
      (item.querySelector('span')||item).textContent=member.authenticated?'我的账户':'登录';
    }
    $('#bundle').title='下载全部 '+data.length+' 个组件';
    $('#total').textContent=data.length;
    $('#color').innerHTML=$('#theme').innerHTML;
  }
  async function api(path,body){
    let res;
    try{
      res=await fetch('/api/'+path,{method:body?'POST':'GET',headers:body?{'Content-Type':'application/json'}:{},
        body:body?JSON.stringify(body):undefined,cache:'no-store',credentials:'same-origin',signal:AbortSignal.timeout(24000)});
    }catch{throw Error('暂时无法连接服务，请检查网络后重试。')}
    const payload=await res.json().catch(()=>null);
    if(!res.ok||!payload)throw Object.assign(Error(payload?.error||'服务暂时不可用，请稍后再试。'),{status:res.status});
    return payload;
  }
  // Apply server snapshots only when no newer local change is pending.
  let markQueue=Promise.resolve(),markRevision=0,refreshRevision=0;
  function paintMarks(){
    if(body.classList.contains('home')&&(savedOnly||$('#likesOnly')?.checked)&&!peek.open)grid();
    else{
      updateSaved();
      for(const b of all('[data-like]')){
        const liked=likes.has(b.dataset.like);
        b.setAttribute('aria-pressed',String(liked));
        b.title=liked?'取消喜欢':'喜欢';
      }
    }
  }
  function acceptMarks(state){
    let changed=false;
    for(const [set,items] of [[likes,state.likes],[favorites,state.saved]]){
      if(!Array.isArray(items)||items.length===set.size&&items.every(s=>set.has(s)))continue;
      set.clear();
      for(const slug of activeMarks(items))set.add(slug);
      changed=true;
    }
    if(changed&&(list.length||gallery.childElementCount||current))paintMarks();
  }
  function syncMark(kind,slug,active){
    if(offline||!member.authenticated)return Promise.resolve();
    const rev=++markRevision;
    markQueue=markQueue.then(async()=>{
      try{
        const result=await api('library',{kind,slug,active});
        if(rev===markRevision)acceptMarks(result);
      }catch(err){
        if(err.status===401){
          message('登录已过期，请重新登录。');
          await refresh(false).catch(()=>{});
          return;
        }
        if(rev!==markRevision)return;
        const saved=await api('library').catch(()=>null);
        if(rev!==markRevision)return;
        if(saved)acceptMarks(saved);
        else{
          const set=kind==='likes'?likes:favorites;
          if(active)set.delete(slug);else set.add(slug);
          paintMarks();
        }
        message('标记未能同步，请稍后重试。');
      }
    }).catch(()=>message('标记未能同步，请稍后重试。'));
    return markQueue;
  }
  async function refresh(waitForMarks=true){
    if(!offline){
      const request=++refreshRevision;
      if(waitForMarks)await markQueue;
      const version=markRevision,state=await api('me');
      if(request!==refreshRevision)return;
      const wasLoggedIn=member.authenticated;
      member=state;
      if(version===markRevision){
        if(state.authenticated)acceptMarks(state);
        else if(wasLoggedIn)acceptMarks({likes:store('likes')||[],saved:store('saved')||[]});
      }
      if(params.has('auth')){
        const good=params.get('auth')==='ok'&&member.authenticated;
        params.delete('auth');
        let target='';
        try{target=sessionStorage.getItem('studio:loginTarget')||'';sessionStorage.removeItem('studio:loginTarget')}catch{}
        const hash=['#saved','#explore'].includes(target)||data.some(d=>'#'+d.slug===target)?target:location.hash;
        history.replaceState(null,'',location.pathname+(params.size?'?'+params:'')+hash);
        if(good)message('已通过 Google 登录');
        else{
          showOffer('login');
          $('#error').textContent='未能完成 Google 登录，请重试或使用邮箱。';
        }
      }
    }
    account();
  }
  let resendTimer,resendAfter=0,phoneDraft='';
  const normalizePhone=s=>s.trim().replace(/[()\s-]/g,'');
  async function signedIn(){
    await refresh();
    if(!member.authenticated)throw Error('浏览器未保留登录状态，请允许本站使用 Cookie。');
    route();showOffer('account');
  }
  function authView(page){
    const signup=page==='register',sms=page==='phone',providers=member.providers||{};
    const phone=sms&&providers.phone;
    const hint=phone?'首次使用该号码时会自动创建账户。':signup?'免费保存喜欢的组件，登录后可跨设备同步。':'登录后可在其他设备查看喜欢和收藏的组件。';
    const methods=providers.google||providers.phone;
    offer.innerHTML=`<h2 id="offerTitle">${phone?'手机号登录':signup?'创建免费账户':'登录 Mose'}</h2>
      <p class="authIntro">${hint}</p>
      <form id="auth">
       ${phone?`<label>手机号<input type="tel" name="phone" autocomplete="tel" maxlength="24" placeholder="+86 138 0000 0000" required></label>
        <label>短信验证码<div class="codeRow"><input name="code" type="text" autocomplete="one-time-code" inputmode="numeric" pattern="[0-9]{4,10}" maxlength="10" placeholder="输入验证码" required>
        <button id="send-code" type="button">获取验证码</button></div></label><p id="sentNotice" role="status"></p>`:
        `<label>邮箱<input name="email" type="email" autocomplete="username" autocapitalize="none" maxlength="200" placeholder="you@example.com" required></label>
        <label>密码<input name="password" type="password" minlength="10" maxlength="128" placeholder="至少 10 个字符" autocomplete="${signup?'new':'current'}-password" required></label>`}
       ${btn('submit-auth',signup?'注册并登录':'登录')}
      </form>
      ${btn('switch-auth',phone?'使用邮箱登录':signup?'已有账户，去登录':'没有账户，免费注册',true)}
      ${methods?`<div class="authWays">
        ${providers.google?'<button id="google-auth" type="button">使用 Google 登录</button>':''}
        ${providers.phone&&!phone?'<button id="phone-auth" type="button">使用手机号登录</button>':''}
      </div><p class="notice">不同登录方式对应独立账户。</p>`:''}`;
    const form=$('#auth'),submit=$('#submit-auth');
    $('#switch-auth').onclick=()=>showOffer(phone||signup?'login':'register');
    if($('#google-auth'))$('#google-auth').onclick=e=>run(e.currentTarget,async()=>{
      const {url}=await api('google/start',{});
      if(!form.isConnected||!accountDialog.open)return;
      try{sessionStorage.setItem('studio:loginTarget',location.hash)}catch{}
      location.assign(url);
    });
    if($('#phone-auth'))$('#phone-auth').onclick=()=>showOffer('phone');
    if(phone){
      const input=form.elements.phone,otp=form.elements.code,send=$('#send-code');
      input.value=phoneDraft;
      const countdown=()=>{
        const n=Math.ceil((resendAfter-Date.now())/1000);
        send.disabled=n>0;
        send.textContent=n>0?`${n} 秒后重发`:resendAfter?'重新发送':'获取验证码';
        if(n<=0)clearInterval(resendTimer);
      };
      if(Date.now()<resendAfter){countdown();resendTimer=setInterval(countdown,1000)}
      input.oninput=()=>{phoneDraft=input.value;input.setCustomValidity('');$('#sentNotice').textContent=''};
      send.onclick=async()=>{
        const number=normalizePhone(input.value);
        if(!/^\+[1-9]\d{7,14}$/.test(number)){
          input.setCustomValidity('请输入包含国家或地区代码的号码，例如 +86 138 0000 0000。');input.reportValidity();return;
        }
        input.readOnly=true;
        await run(send,async()=>{
          await api('phone/start',{phone:number});
          resendAfter=Date.now()+60000;
          if(form.isConnected&&accountDialog.open){
            $('#sentNotice').textContent='验证码已发送，请在 10 分钟内填写。';
            otp.focus();
          }
        });
        input.readOnly=false;
        if(form.isConnected&&accountDialog.open&&resendAfter>Date.now()){countdown();resendTimer=setInterval(countdown,1000)}
      };
    }
    form.onsubmit=e=>{
      e.preventDefault();
      if(submit.disabled)return;
      const data=Object.fromEntries(new FormData(form));
      if(phone)data.phone=normalizePhone(data.phone);
      run(submit,async()=>{
        await api(phone?'phone/verify':page,data);
        phoneDraft='';await signedIn();
      });
    };
  }
  function showOffer(page='login'){
    if(offline&&/^https?:$/.test(location.protocol)&&window.moseHosted){
      if(!window.moseIdentity?.authenticated){location.assign('/signin-with-chatgpt?return_to='+encodeURIComponent(location.pathname+location.hash));return}
      offer.innerHTML='<h2 id="offerTitle">我的账户</h2><p class="authIntro"></p><a class="mainBtn" href="/signout-with-chatgpt?return_to=%2F" target="_top">退出登录</a>';
      offer.querySelector('p').textContent=window.moseIdentity.email||'已登录';accountDialog.showModal();return;
    }
    if(offline){
      offer.innerHTML='<h2 id="offerTitle">登录 Mose</h2><p class="authIntro">当前为本地预览。在线账户入口将在站点部署后启用。</p>';
      accountDialog.showModal();return;
    }
    clearInterval(resendTimer);
    offer.classList.add('authView');
    if(!member.authenticated)authView(page);
    else {
      offer.innerHTML=`<h2 id="offerTitle">我的账户</h2>
        <p class="authIntro">${esc(member.email||member.phone||'')} · 喜欢与收藏已开启同步</p>
        ${btn('out','退出登录',true)}`;
      $('#out').onclick=e=>run(e.currentTarget,async()=>{
        await markQueue;await api('logout',{});location.reload();
      });
    }
    offer.insertAdjacentHTML('beforeend','<p id="error" role="alert"></p>');
    if(!accountDialog.open)accountDialog.showModal();
    accountDialog.scrollTop=0;
    offer.querySelector('input,button:not([disabled])')?.focus({preventScroll:true});
  }
  async function run(button,task){
    if(button.disabled)return;
    const error=$('#error');
    button.disabled=true;button.setAttribute('aria-busy','true');
    if(error)error.textContent='';
    try{await task()}catch(err){if(error?.isConnected)error.textContent=err.message;else message(err.message)}
    finally{button.disabled=false;button.removeAttribute('aria-busy')}
  }
  for(const item of all('.login,#loginMenu'))item.onclick=()=>showOffer();
  $('#browseComponents').onclick=()=>$('#catalogHead').scrollIntoView({behavior:noMotion()?'instant':'smooth',block:'start'});
  $('#close-offer').onclick=()=>accountDialog.close();
  accountDialog.onclick=e=>{if(e.target===accountDialog)accountDialog.close()};
  accountDialog.addEventListener('close',()=>{clearInterval(resendTimer);if(!accountDialog.open)offer.replaceChildren()});
  function route(){
    peek.close();closeMenu();showLinks(false);
    if(stage.classList.contains('full'))full(false);
    if(!embedded&&!data.some(d=>d.slug===location.hash.slice(1))){browse();return}
    clean();body.classList.remove('home');$('#library').hidden=true;
    $('#backhome').href=savedOnly?'#saved':'#explore';
    settings.close();
    const slug=embedded?params.get('embed'):location.hash.slice(1);
    current=data.find(d=>d.slug===slug)||data[0];
    updateSaved();
    if(!embedded){
      $('#tune').classList.toggle('custom',defaults.get(current.slug).example!==current.example);
      if(![current.title,current.zh,current.desc,current.group,current.slug].join(' ').toLowerCase().includes(search.value.trim().toLowerCase()))search.value='';
      side();
      const active=nav.querySelector('[aria-current]');
      if(active&&(active.offsetTop-nav.scrollTop<nav.offsetTop||active.offsetTop-nav.scrollTop+42>nav.offsetTop+nav.clientHeight))
        nav.scrollTop=active.offsetTop-nav.offsetTop-nav.clientHeight/2;
      $('#title').textContent=current.title;
      if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
        [$('#title'),$('#desc')].forEach((node,i)=>node.animate([{opacity:.18,translate:'0 6px',filter:'blur(2px)'},{opacity:1,translate:'0 0',filter:'none'}],{duration:300,delay:45*i,fill:'backwards',easing:'cubic-bezier(.2,.8,.2,1)'}));
      }
      $('#desc').textContent=current.desc;
      host.setAttribute('aria-describedby','hint');
      $('#hint').textContent=current.hint.replace(/。$/,'');
      const seq=list.includes(current)&&list.length>1?list:order;const at=seq.indexOf(current);
      for(const [id,inc] of [['prev',-1],['next',1]]){
        const target=seq[(at+inc+seq.length)%seq.length];
        $('#'+id).title=target.title;
        $('#'+id).onclick=()=>{location.hash=target.slug};
      }
      document.title=current.title+' · Mose';
      render();
    }
    mount();
    window.scrollTo(0,0);
    requestAnimationFrame(()=>window.scrollTo(0,0));
  }
  if(embedded)body.classList.add('embed');
  history.scrollRestoration='manual';
  async function init(){
    try{await refresh()}catch{account();message('收藏同步暂时不可用，组件可正常使用')}
    window.addEventListener('hashchange',route);
    route();
    if(!offline){
      window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
      window.addEventListener('focus',()=>refresh().catch(()=>{}));
    }
  }
  init();
})();

// Fluorescent green glass pixels, drawn locally without external sprite assets.
(() => {
  const canvas=document.getElementById('mose-grid');
  if(!canvas)return;
  const ctx=canvas.getContext('2d'),section=canvas.parentElement;
  const reduce=matchMedia('(prefers-reduced-motion:reduce)');
  let width=0,height=0,cells=[],visible=true,raf=0,last=0,ambient=0,hoverTick=0,pointer=null,reveal=0;
  const noise=n=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v)};
  function resize(){
    width=section.clientWidth;height=section.clientHeight;
    const dpr=Math.min(devicePixelRatio||1,2);
    canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
    const size=width<620?22:32,pitch=size+1,columns=width<620?7:12;
    cells=[];
    for(let side=0;side<2;side++)for(let row=0;row<16;row++)for(let col=0;col<columns;col++){
      const id=cells.length,x=side?width-(columns-col)*pitch:col*pitch,y=height*.5-16*pitch*.4+row*pitch;
      cells.push({id,x,y,size,on:noise(id+12)<.35,variant:noise(id+50),hover:false,rank:noise(id+99)});
    }
    reveal=reduce.matches?1:0;last=0;start();
  }
  function paint(now){
    raf=0;if(!visible||document.hidden)return;
    const dt=last?Math.min(100,now-last):16;last=now;reveal=Math.min(1,reveal+dt/380);
    const flicker=!reduce.matches;
    if(flicker&&now>ambient){ambient=now+120+Math.random()*180;for(let i=0;i<6;i++){const cell=cells[Math.floor(Math.random()*cells.length)];if(!cell.hover)cell.on=Math.random()<.35}}
    const reshuffle=flicker&&now>hoverTick;if(reshuffle)hoverTick=now+70+Math.random()*90;
    ctx.clearRect(0,0,width,height);
    for(const cell of cells){
      const {x,y,size}=cell;
      let hovered=false;
      if(pointer&&!reduce.matches){
        const dx=(x+size/2-pointer.x)/(size+1),dy=(y+size/2-pointer.y)/(size+1),angle=Math.atan2(dy,dx);
        const radius=4+Math.sin(angle*3+now*.0011)*.55+Math.sin(angle*5-now*.0017+1.3)*.3+Math.sin(angle*2+now*.0007+2.1)*.2;
        hovered=Math.hypot(dx,dy)<radius;
      }
      if(hovered!==cell.hover||hovered&&reshuffle&&Math.random()<.18)cell.lit=hovered&&Math.random()<.7;
      cell.hover=hovered;
      const distance=Math.min(x,width-x-size),edge=Math.pow(Math.max(0,1-distance/(width<620?180:405)),1.65);
      const vertical=Math.max(0,1-Math.abs(y-height*.52)/(height*.75));
      const lit=(cell.on||cell.lit)&&cell.rank<reveal;
      ctx.globalAlpha=edge*vertical*(lit?.70:.16);
      ctx.beginPath();ctx.roundRect(x+1,y+1,size-2,size-2,4);
      if(lit){
        const gradient=ctx.createLinearGradient(x,y,x+size,y+size);
        gradient.addColorStop(0,'#e9ffc6');gradient.addColorStop(.18,'#b5ff4d');gradient.addColorStop(.65,cell.variant>.5?'#89f720':'#a6ff00');gradient.addColorStop(1,'#4dbb16');
        ctx.fillStyle=gradient;ctx.fill();ctx.strokeStyle='#7cda2077';ctx.lineWidth=.7;ctx.stroke();
        ctx.beginPath();ctx.roundRect(x+3,y+3,size-6,size*.28,2);ctx.fillStyle='#ffffff66';ctx.fill();
      }else{ctx.fillStyle=document.documentElement.dataset.theme==='dark'?'#9dff2720':'#a6ff0010';ctx.fill();ctx.strokeStyle='#77bd2338';ctx.lineWidth=.6;ctx.stroke()}
    }
    ctx.globalAlpha=1;
    if(flicker)raf=requestAnimationFrame(paint);
  }
  function start(){if(visible&&!raf)raf=requestAnimationFrame(paint)}
  window.addEventListener('pointermove',e=>{const b=canvas.getBoundingClientRect();pointer={x:e.clientX-b.left,y:e.clientY-b.top};if(pointer.y<0||pointer.y>height)pointer=null;start()},{passive:true});
  document.documentElement.addEventListener('pointerleave',()=>{pointer=null});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)start()});
  reduce.addEventListener('change',resize);
  new ResizeObserver(resize).observe(section);
  new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)start();else{cancelAnimationFrame(raf);raf=0}}).observe(section);
  new MutationObserver(start).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
})();

if(/^https?:$/.test(location.protocol))fetch('/api/mose-identity',{credentials:'same-origin'}).then(r=>r.ok?r.json():null).then(state=>{if(!state||state.site!=='mose')return;window.moseHosted=true;window.moseIdentity=state;document.querySelectorAll('.login').forEach(b=>b.textContent=state.authenticated?'我的账户':'登录')}).catch(()=>{});

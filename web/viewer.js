// One interactive instance stays mounted while the reader switches sidebar tabs.
const viewer=$('#viewer'),rail=$('#inspector'),panel=$('#panel')
let exitTimer, focusBefore, liveSlug
const quiet=matchMedia('(prefers-reduced-motion: reduce)')
function full(value){
  stage.classList.toggle('full',value)
  rail.inert=value
  const btn=$('#expand')
  btn.innerHTML=icons[value?'Minimize':'Maximize']
  btn.title=t(value?'退出放大 (Esc)':'放大预览')
  btn.setAttribute('aria-label',btn.title)
  btn.setAttribute('aria-pressed',String(value))
}
$('#expand').onclick=()=>full(!stage.classList.contains('full'))
function promptEdge(){
  panel.classList.toggle('more',panel.scrollHeight-panel.clientHeight-panel.scrollTop>6)
  panel.classList.toggle('past',panel.scrollTop>6)
}
panel.addEventListener('scroll',promptEdge,{passive:true})
new ResizeObserver(promptEdge).observe(panel)
// Keep the complete, copyable Markdown while typesetting the visible instructions.
function promptPreview(raw){
  const parts=raw.split(/^## /m)
  if(parts.length<2)return '<pre class="brief">'+esc(raw)+'</pre>'
  return '<div class="brief">'+parts.slice(1).map(part=>{
    const [heading,...lines]=part.trim().split('\n')
    const title=esc(heading).replace(/^(\d+) /,'<span class="spec">$1</span>')
    const prose=lines.join('\n').split('---END PROMPT---')[0].trim().split('```').map((chunk,i)=>{
      if(i%2)return '<code>'+esc(chunk.replace(/^\w*\n/,'').trim())+'</code>'
      return chunk.trim().split(/\n\n+/).filter(Boolean).map(line=>'<p>'+esc(line)
        .replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/`([^`]+)`/g,'<kbd>$1</kbd>').replace(/^- /gm,'· ')+'</p>').join('')
    }).join('')
    return '<section><h3>'+title+'</h3>'+prose+'</section>'
  }).join('')+'</div>'
}
function render(){
  const d=current,isPrompt=tab==='prompt',isMcp=tab==='mcp'
  all('[data-tab]').forEach(el=>{
    const yes=el.dataset.tab===tab
    el.setAttribute('aria-selected',String(yes))
    el.tabIndex=yes?0:-1
    if(yes)panel.setAttribute('aria-labelledby',el.id)
  })
  const url=apiOrigin+'/api/mcp/'+d.slug
  const copy=localized(d)
  const instructions=isEnglish()
    ? `Call get_component with no arguments via the ${d.title} MCP server at ${url}. Integrate the component into the current project using its existing tech stack. Preserve the assets, animations and keyboard interactions.\n\nUse this configuration\n`
    : `请通过 ${d.title} 的 MCP 服务 ${url} 无参数调用 get_component，按当前项目的技术栈集成该组件，保留素材、动效和键盘交互。\n\n使用以下配置\n`
  // Always start with the original translation. A custom example may contain $ or Markdown.
  content=isPrompt?copy.prompt.replace(defaults.get(d.slug),()=>d.example).replaceAll('https://mose.lol/',apiOrigin+'/')
    :isMcp?instructions+d.example:''
  $('#copyLong').hidden=!isPrompt&&!isMcp
  $('#copyLong').innerHTML=icons.Copy+'<span>'+t(isPrompt?'复制 AI 提示词':'复制 MCP 指令')+'</span>'
  panel.innerHTML=isPrompt?promptPreview(content):isMcp?
    `<article><h3>${t('连接')} ${esc(d.title)}</h3><p>${t('通过 Streamable HTTP 访问这个组件的实现、素材和提示词。')}</p><code>${esc(url)}</code><button class="inside mcpEntry" data-connect>${t('连接 MCP')}</button><h3>${t('在 AI 编程工具里使用')}</h3><p>${esc(content).replaceAll('\n','<br>')}</p></article>`:
    `<article><h3>${esc(copy.use)}</h3><p>${esc(copy.desc)}</p><h3>${t('交互方式')}</h3><p>${esc(copy.hint)}</p></article>`
  panel.scrollTop=panel.scrollLeft=0
  promptEdge()
  if(!quiet.matches)panel.animate([{opacity:.25,translate:'0 6px'},{opacity:1,translate:'0 0'}],{duration:300,easing:'ease-out'})
}

let sourceCover=null, sourceSlug=null, stageMotion=null
function visibleCoverRect(el){
  if(!el?.isConnected)return null
  const r=el.getBoundingClientRect()
  return r.width>0&&r.height>0&&r.right>0&&r.bottom>0&&r.left<innerWidth&&r.top<innerHeight?r:null
}
function stageTransform(rect,base){
  return `translate(${rect.left-base.left}px,${rect.top-base.top}px) scale(${rect.width/base.width},${rect.height/base.height})`
}
function morphStage(from,to,base,leaving=false){
  const frames=leaving
    ? [{transform:stageTransform(from,base),opacity:1},{opacity:1,offset:.82},{transform:stageTransform(to,base),opacity:0}]
    : [{transform:stageTransform(from,base),opacity:1},{transform:stageTransform(to,base),opacity:1}]
  stageMotion=stage.animate(frames,{duration:380,easing:'cubic-bezier(.22,.85,.21,1)',fill:'both'})
}
function openViewer(item,section='prompt',source=null){
  if(!item)return
  const wasLeaving=viewer.classList.contains('leaving')
  clearTimeout(exitTimer)
  if(wasLeaving){stageMotion?.cancel();stageMotion=null}
  viewer.classList.remove('leaving')
  const opening=!viewer.open
  const origin=opening&&!quiet.matches?visibleCoverRect(source):null
  if(opening){
    sourceCover=origin?source:null
    sourceSlug=item.slug
    viewer.classList.toggle('shared',!!origin)
  }else if(item.slug!==sourceSlug){
    sourceCover=Array.from(gallery.querySelectorAll('a[href]')).find(a=>a.hash.slice(1)===item.slug)?.querySelector('.cover')||null
    sourceSlug=item.slug
  }
  if(opening){
    if(!quiet.matches)viewer.classList.add('entering')
    viewer.classList.remove('entered')
    focusBefore=document.activeElement
    viewer.append($('#toast'))
    viewer.showModal()
    $('#viewerClose').focus({preventScroll:true})
    window.dispatchEvent(new Event('mose:overlay'))
  }
  liveSlug=item.slug
  current=item
  tab=section
  const seq=list.includes(item)&&list.length>1?list:order, at=seq.indexOf(item)
  for(const [id,n] of [['prev',-1],['next',1]]){
    const dest=seq[(at+n+seq.length)%seq.length]
    const el=$('#'+id)
    el.title=dest.title
    el.onclick=()=>openViewer(dest,tab)
  }
  $('#title').textContent=item.title
  $('#widgetGroup').textContent=t(item.group)
  $('#hint').textContent=localized(item).hint
  $('#tune').hidden=!item.props.length
  $('#tune').classList.toggle('custom',defaults.get(item.slug)!==item.example)
  host.setAttribute('aria-describedby','hint')
  updateSaved()
  mount()
  render()
  if(opening&&origin){const base=stage.getBoundingClientRect();if(base.width&&base.height)morphStage(origin,base,base);else viewer.classList.remove('shared')}
  if((opening||viewer.classList.contains("entering"))&&!quiet.matches)requestAnimationFrame(()=>requestAnimationFrame(()=>{if(viewer.open&&!viewer.classList.contains('leaving')){viewer.classList.remove('entering');viewer.classList.add('entered')}}))
  if(!quiet.matches)$('#title').animate([{opacity:.25,translate:'0 5px',filter:'blur(3px)'},{}],{duration:400})
}
function closeViewer(immediate=false){
  clearTimeout(exitTimer)
  const finish=()=>{
    viewer.classList.remove('leaving','entering','entered')
    if(!viewer.open)return
    full(false)
    viewer.close()
    stageMotion?.cancel();stageMotion=null
    viewer.classList.remove('shared');sourceCover=null;sourceSlug=null
    body.append($('#toast'))
    host.replaceChildren()
    panel.replaceChildren()
    if(location.hash==='#'+liveSlug)history.replaceState(null,'',savedOnly?'#saved':'#explore')
    liveSlug=null
    if(focusBefore?.isConnected)focusBefore.focus({preventScroll:true})
    window.dispatchEvent(new Event('mose:overlay'))
  }
  if(immediate||quiet.matches)return finish()
  viewer.classList.add('leaving')
  const target=sourceSlug===current?.slug?visibleCoverRect(sourceCover):null
  if(viewer.classList.contains('shared')&&target&&!stage.classList.contains('full')){
    const from=stage.getBoundingClientRect()
    stageMotion?.cancel();stageMotion=null
    const base=stage.getBoundingClientRect()
    morphStage(from,target,base,true)
    exitTimer=setTimeout(finish,380)
  }else{
    stageMotion?.cancel();stageMotion=null
    viewer.classList.remove('shared')
    exitTimer=setTimeout(finish,300)
  }
}
$('#viewerClose').onclick=()=>closeViewer()
viewer.oncancel=e=>{
  e.preventDefault()
  if(stage.classList.contains('full'))full(false)
  else closeViewer()
}
let outside=false
viewer.addEventListener('pointerdown',e=>outside=e.target===viewer)
viewer.onclick=e=>{if(outside&&e.target===viewer)closeViewer();outside=false}
document.addEventListener('keydown',e=>{
  if(e.defaultPrevented||document.querySelector('dialog[open]')||body.classList.contains('requesting')||embedded)return
  if(e.key==='Escape'){
    if(!popup.hidden){closeMenu();filterBtn.focus()}
    else if(query.value){query.value='';grid()}
  }
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();query.focus();query.select()}
})
function route(){
  if(connect.open)connect.close()
  if(settings.open)settings.close()
  closeMenu()
  showLinks(false)
  const slug=embedded?params.get('embed'):location.hash.slice(1)
  const item=data.find(d=>d.slug===slug)
  if(embedded){
    $('#library').hidden=true
    current=item||data[0]
    viewer.setAttribute('open','')
    mount()
    return
  }
  if(!item&&viewer.open)closeViewer(true)
  if(slug==='request'){requestView();return}
  req.hidden=true
  body.classList.remove('requesting')
  if(item){
    if($('#library').hidden||!gallery.childElementCount)browse()
    openViewer(item)
    return
  }
  returnTo=slug==='saved'?'#saved':'#explore'
  if(slug==='login'){history.replaceState(null,'','#explore');browse();showOffer();return}
  browse()
}

from pathlib import Path
p=Path('web/index.html')
s=p.read_text()
def rep(old,new):
    global s
    assert s.count(old)==1, (old[:80],s.count(old))
    s=s.replace(old,new,1)
rep("const favorites=new Set(activeMarks(store('saved')));","const favorites=new Set();")
rep("const likes=new Set(activeMarks(store('likes')));","const likes=new Set(); let counts=null,reactionRevision=0,reactionPending=false;")
a=s.index('function changeLike(btn){')
b=s.index("$('#likesOnly').onchange",a)
helpers="""function updateReactionButtons(){
for(const btn of all('[data-like],[data-save],#save')){
const kind=btn.dataset.like?'like':'save', slug=btn.dataset.like||btn.dataset.save||current?.slug;
if(!slug)continue;
const set=kind==='like'?likes:favorites;
btn.setAttribute('aria-pressed',String(set.has(slug)));
let span=btn.querySelector('.reactionCount');
if(!span){span=document.createElement('span');span.className='reactionCount';btn.appendChild(span)}
span.textContent=counts===null?'—':String(counts[slug]?.[kind]||0);
}
}
function applyReactions(data){
counts=data.counts; likes.clear(); favorites.clear();
for(const slug of data.mine.like)likes.add(slug);
for(const slug of data.mine.save)favorites.add(slug);
if((savedOnly||$('#likesOnly').checked)&&body.classList.contains('home'))grid();else updateSaved();
}
async function syncReactions(){
if(reactionPending)return;
const revision=++reactionRevision;
try{const data=await api('reactions');if(revision===reactionRevision)applyReactions(data)}
catch{if(revision===reactionRevision){counts=null;updateSaved()}}
}
async function toggleReaction(slug,kind){
if(!member.authenticated){showOffer();return}
if(counts===null){message('数据暂不可用，请稍后重试');return}
if(reactionPending)return;
const set=kind==='like'?likes:favorites, value=!set.has(slug), revision=++reactionRevision;
reactionPending=true;
try{const data=await api('reactions',{slug,kind,value});if(revision===reactionRevision)applyReactions(data)}
catch(err){if(err.status===401){member={authenticated:false};identityReady=true;account();likes.clear();favorites.clear();updateSaved();showOffer()}else message('操作失败，请稍后重试')}
finally{reactionPending=false}
}
function changeLike(btn){toggleReaction(btn.dataset.like,'like')}
"""
s=s[:a]+helpers+s[b:]
a=s.index('function updateSaved(){')
b=s.index('function toggleSaved(slug){',a)
block=s[a:b]; i=block.rfind('}')
s=s[:a]+block[:i]+'updateReactionButtons();\n'+block[i:]+s[b:]
a=s.index('function toggleSaved(slug){')
b=s.index("$('#save').onclick",a)
s=s[:a]+"function toggleSaved(slug){toggleReaction(slug,'save')}\n"+s[b:]
a=s.index('gallery.innerHTML=list.map')
b=s.index('if(!list.length){',a)
s=s[:b]+'updateSaved();\n    '+s[b:]
rep("let member={authenticated:false};","let member={authenticated:false},identityReady=false;")
rep('function account(){',"function account(){body.classList.toggle('signed-in',member.authenticated);")
rep('member=state;account();',"member=state;identityReady=true;account();if(!member.authenticated){likes.clear();favorites.clear()} await syncReactions();if(location.hash==='#saved')browse();")
rep("const wasHome=body.classList.contains('home'), next=location.hash==='#saved';","if(identityReady&&!member.authenticated&&location.hash==='#saved')history.replaceState(null,'','#explore');\n    const wasHome=body.classList.contains('home'), next=location.hash==='#saved'&&member.authenticated;")
rep("const refresh=()=>refreshIdentity().catch(()=>{});","const refresh=()=>refreshIdentity().catch(()=>{identityReady=true;syncReactions()});")
css="""<style>
body:not(.signed-in) a[href="#saved"],body:not(.signed-in) #savedMenu,body:not(.signed-in) #heartMenu,body:not(.signed-in) label.liked{display:none!important}
.tileActions button,#save{width:auto;min-width:37px;padding:0 8px;gap:4px;display:inline-flex;align-items:center;justify-content:center}
.reactionCount{font-size:11px;line-height:1;font-variant-numeric:tabular-nums}
</style>
"""
rep('</head>',css+'</head>')
p.write_text(s)

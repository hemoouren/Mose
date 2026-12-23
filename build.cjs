'use strict';
const fs=require('node:fs'),path=require('node:path'),JSZip=require('./vendor/jszip.min.js'),lucide=require('./vendor/lucide.json');
process.chdir(__dirname);
for(const asset of require('./vendor/asset-parts.json')) {
 const bytes=Buffer.concat(asset.parts.map(part=>fs.readFileSync(part)));
 fs.mkdirSync(path.dirname(asset.output),{recursive:true});fs.writeFileSync(asset.output,bytes);
}
const read=p=>fs.readFileSync(p,'utf8');
const {contents,widget,docs}=new Function(read('core.js')+'\nreturn {contents,widget,docs}')();
const sections={
  '卡片与媒体':{'drift-voice':'Mic','photo-deck':'Images','task-card':'ListChecks','sound-island':'AudioLines','drop-zone':'CloudUpload','progress-card':'ChartNoAxesGantt','toast-stack':'Layers'},
  '动效与交互':{'action-cluster':'LayoutGrid','status-badges':'BadgeCheck','glass-star':'Sparkle','orbit-cards':'Orbit'},
  '基础控件':{'ai-button':'Sparkles','align-switch':'AlignCenter','like-counter':'Heart','filter-chip':'ListFilter','avatar-chip':'UserRound','live-status':'Radio','search-field':'Search','upload-button':'Upload'}
};
const sets=Object.keys(sections['基础控件']);
for(const f of fs.readdirSync('meta').sort().filter(x=>x.endsWith('.json'))){
 const d=JSON.parse(read('meta/'+f));
 if(d.origin) (sections[d.group]??={})[f.slice(0,-5)]=lucide[d.icon]?d.icon:'Component';
}
const data=[],icons={},assets={};
const kubai=JSON.parse(read('kubai.json'));
function icon(name){
  if(kubai[name]){
    const solid=['Play','Pause'].includes(name);
    return icons[name]??='<svg data-kubai="'+name+'" aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" fill="'+(solid?'currentColor':'none')+'">'+kubai[name].map(([d,key])=>'<path d="'+d+'" data-part="'+key+'"/>').join('')+'</svg>';
  }
  if(!lucide[name])throw Error(name);
  return icons[name]??=`<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${lucide[name].map(([tag,attrs])=>'<'+tag+' '+Object.entries(attrs).map(([key,value])=>key+'="'+value+'"').join(' ')+'/>').join('')}</svg>`;
}
['Heart','Expand','Play','Pause','Mic','Eye','Moon','Sun','Check','CircleUserRound','BadgeCheck','Star','ArrowRight','ArrowUpRight','LayoutGrid','MousePointerClick','PanelsTopLeft','SwatchBook','Type','Shapes','Palette','BookmarkCheck','Bookmark','Package','Images','Rabbit','SlidersHorizontal','ArrowLeft','Minimize','Maximize'].forEach(icon);
const js=slug=>read('src/'+slug+'.js');
for(const [group,items] of Object.entries(sections)){
  for(const [slug,symbol] of Object.entries(items)){
    let d=JSON.parse(read('meta/'+slug+'.json'));
    icon(symbol);
    const src=js(slug).trim();
    if(!src.includes('motion-'+slug)||!d.example.includes('motion-'+slug))throw Error(slug);
    new Function(src);
    for(const m of src.matchAll(/media\/[\w.-]+\.(?:webp|png|mp3|jpg|wav)/g)){
      let ext=path.extname(m[0]).slice(1);
      assets[m[0]]='data:'+(ext==='mp3'?'audio/mpeg':'image/'+ext)+';base64,'+fs.readFileSync(m[0]).toString('base64');
    }
    const support=slug==='action-cluster'?sets.map(s=>js(s).trim()).join('\n')+'\n':'';
    d.prompt=d.prompt.trim().replaceAll('；','，').replace('。 用','。用');
    if(!d.prompt.includes('motion-'+slug))d.prompt='编写可独立引入的 <motion-'+slug+'> 组件。\n\n'+d.prompt;
    if(!d.prompt.includes('可配置属性')&&!d.prompt.includes('支持动态属性'))d.prompt+='\n\n组件接口需要支持 '+d.props.map(([k,t,v])=>k+'（'+t+'，默认 '+v+'）').join('、')+'。使用可冒泡且允许穿过 Shadow DOM 的 CustomEvent。'+d.events.map(([k,txt])=>k+' 回调中，'+txt.replace(/。$/,'')).join('。')+'。';
    d.prompt+='\n\n鼠标点击或触控操作时不出现额外焦点框，保留键盘导航的焦点提示。界面描边使用 20% 不透明度，内容与图标不受影响。';
    if(src.includes('media/'))d.prompt+='\n\n优先复用随附的素材，开发时用 '+[...new Set(src.match(/media\/[\w.-]+\.(?:webp|png|mp3|jpg|wav)/g))].join('、')+'。发布时把素材转成 data URL 嵌入单份 JS。';
    data.push({...d,slug,group:group==="基础控件"?"按钮与控件":group,icon:symbol,src:src+'\n'+support});
  }
}
let gallery=read('index.tpl').replace(/~(\w+)~/g,(_,name)=>icon(name));
const credits=read('NOTICES.txt'),license=read('LICENSE');
const thumbs={};
for(const item of data){
  const file='thumbs/'+item.slug+'.webp';
  if(fs.existsSync(file))thumbs[item.slug]='data:image/webp;base64,'+fs.readFileSync(file).toString('base64');
}
if(!data.length||new Set(data.map(d=>d.slug)).size!==data.length)throw Error('Invalid catalog');
function page(offline){
  const urls=Object.fromEntries(Object.keys(assets).map(k=>[k,'./'+k]));
  const previews=Object.fromEntries(Object.keys(thumbs).map(k=>[k,'./thumbs/'+k+'.webp']));
  const declarations={data,assets:offline?assets:urls,icons,offline,thumbs:offline?thumbs:previews,projectLicense:license,notices:credits};
  const block={TYPE:fs.readFileSync('InterTight.ttf').toString('base64'),OFL:read('INTER-OFL.txt'),CSS:read('site.css'),JSZIP:read('vendor/jszip.min.js'),
    DATA:'const '+Object.entries(declarations).map(([name,value])=>name+'='+JSON.stringify(value)).join(', ')+';',
    ELEMENTS:'',CORE:read('core.js'),APP:read('site.js'),CREDIT:credits.replaceAll('--','—')};
  return gallery.replace(/%%(\w+)%%/g,(_,key)=>block[key].replace(/<\/script/ig,'<\\/script'));
}
function write(filename,bytes){
  fs.mkdirSync(path.dirname(filename),{recursive:true});
  fs.writeFileSync(filename,bytes);
}
const publicFiles=[...Object.keys(assets),...Object.keys(thumbs).map(k=>'thumbs/'+k+'.webp')];
for(const file of publicFiles)write('dist/public/'+file,fs.readFileSync(file));
const boardFile='Motion-Kit-Boards.html',board=require('./boards/build-boards.cjs')();
const webBoards=board.replaceAll('Motion-Kit-Studio.html','index.html');
const standalone=page(true),web=page(false);
for(const dir of ['docs','dist','dist/public']){
  write(dir+'/'+boardFile,webBoards);
  write(dir+'/index.html',dir==='dist/public'?web:standalone);
}
write('docs/.nojekyll','');
write('dist/registry.json',JSON.stringify(data.map(({src,...m})=>m),null,2));
console.log(data.length+' components, '+Object.keys(thumbs).length+' previews. Gallery size',(Buffer.byteLength(standalone)/1048576).toFixed(2),'MiB');
if(process.argv.includes('--site-only'))process.exit();
const files=contents(data,assets);
const zip=new JSZip();
for(const [p,s] of Object.entries(files))zip.file(p,s);
zip.file('index.html',standalone);
zip.file(boardFile,webBoards);
zip.file('fonts/InterTight.ttf',fs.readFileSync('InterTight.ttf'));
zip.file('fonts/OFL.txt',read('INTER-OFL.txt'));
for(const file of ['README.md','LICENSE','NOTICES.txt'])zip.file(file,read(file));
zip.file('deploy/public/index.html',web);
zip.file('deploy/public/'+boardFile,webBoards);
for(const file of publicFiles)zip.file('deploy/public/'+file,fs.readFileSync(file));
for(const file of ['server.cjs','server-test.cjs','DEPLOY.md'])zip.file('deploy/'+file,read(file));
zip.file('启动 Motion Kit.command',read('local.command'),{unixPermissions:0o100755});
const sourceFiles=[...(require('./vendor/asset-parts.json').flatMap(asset=>asset.parts)),'vendor/asset-parts.json','README.md','LICENSE','NOTICES.txt','Logo.svg','.gitignore','package.json','local.command','kubai.json','KUBAI-LICENSE.txt','index.tpl','site.css','site.js','core.js','build.cjs','InterTight.ttf','INTER-OFL.txt','vendor/jszip.min.js','vendor/lucide.json','boards/manifest.json','boards/build-boards.cjs','boards/boards.tpl','server.cjs','server-test.cjs','DEPLOY.md','thumbnails.cjs','test-gallery.cjs',...publicFiles];
for(const {slug} of data)sourceFiles.push('src/'+slug+'.js','meta/'+slug+'.json');
for(const file of sourceFiles)zip.file('source/'+file,fs.readFileSync(file),file==='local.command'?{unixPermissions:0o100755}:{});
const out=process.env.KIT_DEST||'dist';
write(path.join(out,boardFile),board);
write(path.join(out,'Motion-Kit-Studio.html'),standalone);
write(path.join(out,'Motion-Kit-Studio-Prompts.md'),files['AI-Prompts.md']);
zip.generateAsync({platform:'UNIX',type:'nodebuffer',compression:'DEFLATE',compressionOptions:{level:6}}).then(buffer=>{
  write(path.join(out,'Motion-Kit-Studio.zip'),buffer);
  console.log('Saved kit',out,buffer.length);
}).catch(error=>{console.error(error);process.exitCode=1;});

import fs from 'node:fs';
import {build,transform} from 'esbuild';
const read=p=>fs.readFileSync(p,'utf8');
const data=JSON.parse(read('web/catalog.json')),thumbs=JSON.parse(read('web/thumbs.json'));
const english=JSON.parse(read('web/catalog.en.json'));
for(const {slug} of data){
  if(!english[slug]?.prompt)throw Error('Missing English catalog entry: '+slug);
}
const sources={},compiled={};
for(const {slug} of data){
  const component=read('components/'+slug+'.js').replace(/this\.attachShadow\(\{[^}]*\}\)/g,m=>'moseSurface('+m+')');
  const src=sources[slug]='(()=>{\n'+read('finish.js')+'\n'+component+'\n})();';
  const {code}=await transform(src,{minify:true,target:'es2022',charset:'utf8',legalComments:'inline'});
  compiled[slug]=code;
}
const safe=x=>JSON.stringify(x).replaceAll('<','\\u003c');
const board=data.filter(d=>!thumbs[d.slug]);
function script(rows,isBoard){
 const ids=rows.map(d=>d.slug);
 return 'const data='+safe(rows)+',compiled='+safe(Object.fromEntries(ids.map(id=>[id,compiled[id]])))+
 (isBoard?'':',catalogEn='+safe(english)+',icons='+safe(JSON.parse(read('web/icons.json')))+',thumbs='+safe(thumbs))+';\n'+
 'const factories=Object.fromEntries(data.map(({slug})=>[slug,()=>{if(customElements.get("motion-"+slug))return;const node=document.createElement("script");node.textContent=compiled[slug].replace(/media\\/[\\w.-]+\\.(?:webp|mp3|jpg|png|wav|woff2|mp4)/g,k=>assets[k]||k);document.head.append(node);node.remove()}]));';
}
const pages={
 'index.html':read('web/index.html')
    .replace('/*MOSE_FOOTER_CSS*/',()=>read('web/footer.css'))
    .replace('/*MOSE_FOOTER_JS*/',()=>read('web/footer.js'))
    .replace('/*MOSE_CATALOG*/',()=>script(data,false)),
 'Motion-Kit-Boards.html':read('web/Motion-Kit-Boards.html').replace('/*MOSE_BOARD*/',()=>script(board,true))
};
// Apply the same shell to the gallery, board, offline export and privacy page.
pages['privacy.html']=read('web/privacy.html')
const logo=JSON.parse(read('web/assets.json'))['media/mose.png']
for(const name in pages){
  pages[name]=pages[name]
    .replaceAll('/*MOSE_LOGO*/',logo)
    .replace('</head>',()=>'<style>'+read('web/i18n.css')+'</style><script>'+read('web/i18n.js')+'</script></head>')
    .replace('/*MOSE_BOARD_TITLES*/',()=>safe(Object.fromEntries(data.map(d=>[d.slug,d.title]))))
    .replace('</head>',()=>'<style>'+read('web/winter.css')+'</style></head>')
    .replace('</body>',()=>'<script>'+read('web/winter.js')+'</script></body>')
    .replace('/*MOSE_VIEWER_CSS*/',()=>read('web/viewer.css'))
    .replace('/*MOSE_VIEWER_JS*/',()=>read('web/viewer.js'))
}
const plugin={name:'mose',setup(b){
 b.onLoad({filter:/\.html$/},({path})=>({contents:pages[path.split('/').at(-1)]||read(path),loader:'text'}));
 b.onResolve({filter:/^mose:registry$/},()=>({path:'registry',namespace:'mose'}));
 b.onLoad({filter:/.*/,namespace:'mose'},()=>({contents:JSON.stringify({sources,license:read('LICENSE')+'\n'+read('NOTICES.txt')}),loader:'json'}));
}};
await build({entryPoints:['worker.mjs'],bundle:true,platform:'browser',format:'esm',plugins:[plugin],
  target:'es2022',charset:'utf8',outfile:'dist/server/index.js'});
if(fs.existsSync('.openai/hosting.json')){
 fs.mkdirSync('dist/.openai',{recursive:true});
 fs.copyFileSync('.openai/hosting.json','dist/.openai/hosting.json');
}

// Keep media and HTML outside the Worker bundle on Cloudflare.
const out='dist/cloudflare'
fs.mkdirSync(out+'/public/media',{recursive:true})
const files=JSON.parse(read('web/assets.json')),urls={}
for(const [file,src] of Object.entries(files)){
 if(!/^media\/[\w.-]+$/.test(file))throw Error('Invalid media path')
 urls[file]='/'+file
 fs.writeFileSync(out+'/public/'+file,Buffer.from(src.split(',')[1],'base64'))
}
for(const [name,doc] of Object.entries(pages)){
 const html=doc.replace('<script>const data=',()=>'<script>const assets='+safe(urls)+';const data=')
 fs.writeFileSync(out+'/public/'+name,html)
}

await build({entryPoints:['cloudflare.mjs'],bundle:true,minify:true,platform:'browser',format:'esm',plugins:[plugin],
  target:'es2022',charset:'utf8',outfile:out+'/worker.mjs'})

await import('./optimize-cloudflare.mjs');

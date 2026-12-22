// Run after npm run build and playwright install chromium. Optionally specify slugs.
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url'),sharp=require('sharp'),{chromium}=require('playwright')
;(async()=>{
const b=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN,args:['--single-process','--no-zygote','--disable-gpu']}:{})})
try{
 const p=await b.newPage({viewport:{width:800,height:500}})
 let slug='',bad=[];
 p.on('pageerror',err=>{console.error(slug,err.message);bad.push(slug)})
 await p.goto(pathToFileURL(path.resolve('dist/index.html')).href+'#photo-deck')
 await p.evaluate(()=>{document.body.innerHTML='<div id="shot" class="mini" style="position:fixed;inset:0;height:500px;width:800px"></div>'})
 fs.mkdirSync('thumbs',{recursive:true})
 const restrict=process.argv.slice(2)
 for(slug of await p.evaluate(()=>data.map(d=>d.slug))){
  if(restrict.length&&!restrict.includes(slug)||process.env.SKIP_EXISTING&&fs.existsSync('thumbs/'+slug+'.webp'))continue;
  const info=await p.evaluate(async slug=>{
   if(window.release)window.release();
   const d=data.find(d=>d.slug===slug);
   register(d);
   window.release=frame(document.querySelector('#shot'),d)
   const leaf=document.querySelector('.piece')?.firstElementChild
   if(!leaf?.shadowRoot)return null;
   await new Promise(resolve=>setTimeout(resolve,slug==='ink-stream'?2450:510))
   const {height,width}=leaf.getBoundingClientRect()
   return [Math.round(width),Math.round(height)]
  },slug)
  console.log(slug,info)
  if(!info||!info.every(Boolean))bad.push(slug)
  else await sharp(await p.screenshot()).webp({quality:89}).toFile('thumbs/'+slug+'.webp')
 }
 if(bad.length)throw Error(bad.join(', '))
}finally{await b.close()}
})()

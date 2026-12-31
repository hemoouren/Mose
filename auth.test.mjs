import {test} from 'node:test';
import assert from 'node:assert/strict';
import {generateKeyPair,SignJWT} from 'jose';
import {handleAuth} from './auth.mjs';
import worker from './dist/server/index.js';
import {Script} from 'node:vm';
const base='https://mose.lol';
const {publicKey,privateKey}=await generateKeyPair('RS256');
const call=(path,body,cookie='',origin=base)=>handleAuth(new Request(base+'/api/'+path,{
  method:body?'POST':'GET',headers:{'Content-Type':'application/json',Cookie:cookie,Origin:origin},body:JSON.stringify(body)
}),publicKey);
const res=await call('google/start',{});
const {clientId,nonce}=await res.json();
const challenge=res.headers.get('Set-Cookie').split(';')[0];
const claims={sub:'123',email:'test@example.org',email_verified:true,nonce,aud:clientId,iss:'https://accounts.google.com',exp:Math.floor(Date.now()/1000)+300};
const sign=(extra={})=>new SignJWT({...claims,...extra}).setProtectedHeader({alg:'RS256'}).setIssuedAt().sign(privateKey);
test('Google identity and logout',async()=>{
  const login=await call('google/login',{credential:await sign()},challenge);
  assert.equal(login.status,200);
  const cookie=login.headers.getSetCookie().find(v=>v.startsWith('__Host-mose-google='));
  assert.match(cookie,/Secure; HttpOnly; SameSite=Lax/);
  const me=await call('mose-identity',undefined,cookie.split(';')[0]);
  assert.equal((await me.json()).email,claims.email);
  const logout=await call('logout',{},cookie);
  assert.match(logout.headers.get('set-cookie'),/__Host-mose-google=; Path=\/; Max-Age=0/);
});
test('Reject untrusted identity, expired, cross-origin and unbound responses',async()=>{
  for(const extra of [{aud:'other'},{iss:'https://example.org'},{nonce:'another'},{exp:99},{email_verified:false}]){
    assert.equal((await call('google/login',{credential:await sign(extra)},challenge)).status,401);
  }
  assert.equal((await call('google/login',{credential:'not-a-token'},challenge)).status,401);
  assert.equal((await call('google/login',{credential:await sign()})).status,403);
  assert.equal((await call('google/start',{},'','https://example.org')).status,403);
  assert.equal((await (await call('mose-identity')).json()).authenticated,false);
});
test('Worker pages and browser script syntax',async()=>{
  const html=await (await worker.fetch(new Request(base))).text();
  assert.match(html,/google\.com\/gsi\/client/);
  assert.doesNotMatch(html,/signin-with-chatgpt|signout-with-chatgpt|phone\/verify|type="password"|seasonHat|snowButton|snowfall/);
  assert.match(html,/使用 X 继续/);
  assert.match(html,/email\/start|emailAddress/);
  for(const match of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new Script(match[1]);
  assert.equal((await worker.fetch(new Request(base+'/privacy'))).status,200);
  assert.equal((await worker.fetch(new Request(base+'/Motion-Kit-Boards.html'))).status,200);
});
const rpc=async (method,params={},path='/api/mcp/city-ride')=>{
  const r=await worker.fetch(new Request(base+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method,params})}))
  assert.equal(r.status,200)
  const value=await r.json()
  assert.equal(value.id,1)
  assert.ok(!value.error)
  return value.result
}
test('MCP is scoped to a single component per endpoint',async()=>{
 for(const path of ['/api/mcp','/mcp','/api/mcp/edition-picker','/api/mcp/__proto__','/api/mcp/cookie-dial','/api/mcp/contour-globe','/api/mcp/laser-grid','/api/mcp/matrix-wave','/api/mcp/pearl-shell'])assert.equal((await worker.fetch(new Request(base+path,{method:'POST'}))).status,404);
 assert.equal((await rpc('initialize')).serverInfo.name,'mose-city-ride')
 assert.deepEqual((await rpc('tools/list')).tools.map(t=>t.name),['get_component'])
 assert.ok((await rpc('tools/call',{name:'get_component',arguments:{slug:'task-card'}})).isError)
 assert.ok((await rpc('tools/call',{name:'search_components'})).isError)
 const catalog=JSON.parse((await import('node:fs')).readFileSync('web/catalog.json'))
 assert.equal(catalog.length,95)
 for(const {slug} of catalog){
  const result=await rpc('tools/call',{name:'get_component'},'/api/mcp/'+slug)
  const obj=JSON.parse(result.content[0].text)
  assert.equal(obj.slug,slug)
  if(slug==='progress-card')assert.doesNotMatch(obj.source,/clipboard|Copy|copy-success/)
  if(slug==='arc-letter')assert.doesNotMatch(obj.source,/window.open|target="_blank"/)
  if(slug==='color-pour')assert.match(obj.source,/data-stable/)
  if(slug==='ion-trails')assert.match(obj.source,/refract\(/)
  const media=Object.keys(obj.assets)
  if(slug==='mail-lanes')assert.deepEqual(media.sort(),['media/cap.webp','media/den.webp','media/pink.webp'])
  if(slug==='photo-light')assert.ok(media.includes('media/petal.jpg'))
  if(slug==='mineral-vein'){
    assert.equal(media.length,8)
    assert.ok(media.every(x=>x.startsWith('media/series-')))
    assert.doesNotMatch(obj.source,/Selected works|Drag to explore/)
  }
  if(slug==='print-raster')assert.doesNotMatch(obj.source,/<small>|3:24/)
  assert.ok(obj.source&&obj.prompt&&obj.example)
  for(const url of Object.values(obj.assets))assert.equal((await worker.fetch(new Request(url,{method:'HEAD'}))).status,200)
 }
})
test('No component download, code-copy or retired item in the web UI',async()=>{
 for(const path of ['/','/Motion-Kit-Boards.html']){
   const html=await (await worker.fetch(new Request(base+path))).text()
   assert.doesNotMatch(html,/data-tab="(?:source|usage|api)"|下载全部组件|下载组件|复制完整代码|new JSZip|action-cluster|edition-picker|Edition Picker|cookie-dial|contour-globe|laser-grid|matrix-wave|pearl-shell/)
   if(path==='/')assert.match(html,/data-tab="mcp"/)
   else assert.equal((html.match(/<a class="tile"/g)||[]).length,95)
 }
})

import {componentRequest} from './requests.mjs'
test('Component requests use a bounded, fixed-address relay and require confirmation',async()=>{
 const sent=[],payload={email:'a@example.org',idea:'test',context:'kit',to:'other@example.org'}
 const send=async (url,init)=>{sent.push([url,JSON.parse(init.body)]);return Response.json({success:'true'})}
 async function run(data,origin=base,relay=send,env={FORM_RECIPIENT:'author@example.org'}){
   return componentRequest(new Request(base+'/api/component-requests',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:JSON.stringify(data)}),env,relay)
 }
 assert.equal((await run(payload,'https://example.org')).status,403)
 for(const bad of [{email:'bad'},{email:'x@example.org\nbcc:hi'},{website:'filled'},{idea:' '},{idea:'x'.repeat(281)},{context:'z'.repeat(601)}])assert.equal((await run({...payload,...bad})).status,400)
 assert.equal((await run({...payload,idea:'x'.repeat(9999)})).status,413)
 assert.equal((await run(payload,base,send,{})).status,503)
 assert.equal((await run(payload,base,send,{FORM_RECIPIENT:'author@example.org',REQUEST_LIMIT:{limit:async()=>({success:false})}})).status,429)
 assert.equal(sent.length,0)
 assert.equal((await run(payload)).status,200)
 assert.equal(sent[0][0],'https://formsubmit.co/ajax/author@example.org')
 assert.equal(sent[0][1].to,undefined)
 assert.equal((await run(payload,base,async()=>Response.json({success:'false',message:'activate'}))).status,503)
 assert.equal((await run(payload,base,async()=>new Response('oops',{status:500}))).status,502)
})

import previewWorker from './dist/cloudflare/worker.mjs'
import {readFileSync, existsSync} from 'node:fs'
const previewConfig=JSON.parse(readFileSync('wrangler.jsonc','utf8'))
const previewOrigin=previewConfig.vars.PUBLIC_ORIGIN
test('The production build keeps the mose.lol route and serves pages and media',async()=>{
  assert.equal(previewConfig.workers_dev,true)
  assert.deepEqual(previewConfig.routes,[{pattern:'mose.lol/*',zone_name:'mose.lol'}])
  assert.match(new URL(previewOrigin).hostname,/\.workers\.dev$/)
  const env={...previewConfig.vars,ASSETS:{
    fetch(request) {
      const path=previewConfig.assets.directory+new URL(request.url).pathname
      return existsSync(path)?new Response(readFileSync(path)):new Response(null,{status:404})
    }
  }}
  for(const [url,file] of [['/','index.html'],['/privacy','privacy.html'],['/Motion-Kit-Boards.html','Motion-Kit-Boards.html']]){
    const res=await previewWorker.fetch(new Request(previewOrigin+url),env)
    assert.equal(res.status,200)
    assert.equal(res.headers.get('cache-control'),'no-store')
    assert.ok(Buffer.from(await res.arrayBuffer()).equals(readFileSync(previewConfig.assets.directory+'/'+file)))
  }
  const media=JSON.parse(readFileSync('web/assets.json','utf8'))
  for(const [file,asset] of Object.entries(media)){
    const res=await previewWorker.fetch(new Request(previewOrigin+'/'+file),env)
    assert.equal(res.status,200,file)
    assert.equal(res.headers.get('access-control-allow-origin'),'*')
    assert.ok(Buffer.from(await res.arrayBuffer()).equals(Buffer.from(asset.split(',')[1],'base64')),file)
  }
  const invalid=await previewWorker.fetch(new Request(previewOrigin+'/api/google/start',{
    method:'POST',headers:{Origin:previewOrigin,'Content-Type':'application/json'},body:'{}'
  }),env)
  assert.equal(invalid.status,403)
})
test('Each preview MCP endpoint returns the matching prompt and preview asset URLs',async()=>{
  const catalog=JSON.parse(readFileSync('web/catalog.json','utf8'))
  const run=slug=>previewWorker.fetch(new Request(previewOrigin+'/api/mcp/'+slug,{
    method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({jsonrpc:'2.0',id:1,method:'tools/call',params:{name:'get_component'}})
  }),previewConfig.vars)
  assert.equal((await run('action-cluster')).status,404)
  for(const {slug,prompt} of catalog){
    const res=await run(slug)
    assert.equal(res.status,200,slug)
    const item=JSON.parse((await res.json()).result.content[0].text)
    assert.equal(item.preview,previewOrigin+'/#'+slug)
    assert.equal(item.prompt,prompt.replaceAll(base+'/',previewOrigin+'/'))
    for(const [file,url] of Object.entries(item.assets)){
      assert.equal(url,previewOrigin+'/'+file)
      assert.ok(existsSync(previewConfig.assets.directory+'/'+file),file)
    }
  }
})
test('Preview relay only accepts the preview origin and handles activation with a stub',async()=>{
  let sent=0
  const run=origin=>componentRequest(new Request(previewOrigin+'/api/component-requests',{
    method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},
    body:JSON.stringify({email:'visitor@example.org',idea:'More controls'})
  }),{...previewConfig.vars,FORM_RECIPIENT:'owner@example.org'},async(url,init)=>{
    assert.equal(url,'https://formsubmit.co/ajax/owner@example.org')
    assert.equal(init.headers.Origin,previewOrigin)
    assert.equal(JSON.parse(init.body)._url,previewOrigin+'/#request')
    sent++
    return Response.json({success:false,message:'Activate form'})
  })
  assert.equal((await run(base)).status,403)
  assert.equal((await run(previewOrigin)).status,503)
  assert.equal(sent,1)
})

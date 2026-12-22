// Isolated tests with local provider doubles. No external requests or credentials.
const assert=require('node:assert/strict'),{createStudio}=require('./server.cjs');
const now=()=>Math.floor(Date.now()/1000);
const env={SITE_URL:'https://test.invalid'};
const {Readable}=require('stream'),path=require('path'),fs=require('fs');
function fixture(options={}){
 const root=fs.existsSync(path.join(__dirname,'public/index.html'))?__dirname:path.join(__dirname,'dist');
 const localEnv=options.env||env;
 const studio=createStudio({file:options.file||':memory:',env:localEnv,root,providerFetch:options.providerFetch});
 async function request(url,body,cookie='',headers={},peer='127.0.0.1'){
    const raw=body?(typeof body==='string'?body:JSON.stringify(body)):'';
    const req=Object.assign(Readable.from([Buffer.from(raw)]),{url,method:body?'POST':'GET',headers:{host:new URL(localEnv.SITE_URL).host,origin:localEnv.SITE_URL,'content-type':'application/json',cookie,...headers},socket:{remoteAddress:peer}});
    const output={headers:{}};
    await studio.handler(req,{
      writeHead(code,headers){output.code=code;Object.assign(output.headers,headers)},
      setHeader(k,v){output.headers[k]=v;if(k==='Set-Cookie')output.cookie=[v].flat()[0].split(';')[0]},
      end(s=Buffer.alloc(0)){output.buffer=s;output.text=s.toString();if(output.headers['Content-Type']?.startsWith('application/json'))output.json=JSON.parse(s)}
    });
    return output;
 }
 return {...studio,request,root};
}
module.exports=fixture;
async function testDeployment(){
 for(const SITE_URL of ['https://test.invalid/app','https://example.invalid/?x=123','http://test.invalid','ftp://localhost'])
   assert.throws(()=>fixture({env:{SITE_URL}}),/SITE_URL/);
 const studio=fixture(),{request,root}=studio;
 const boardFile=path.join(root,'public/Motion-Kit-Boards.html');
 const sheet=await request('/Motion-Kit-Boards.html');
 if(fs.existsSync(boardFile)){
   assert.equal(sheet.code,200);
   assert.match(sheet.headers['Content-Type'],/^text\/html/);
   assert.ok(sheet.buffer.equals(fs.readFileSync(boardFile)));
 }else assert.equal(sheet.code,404);
 assert.equal((await request('/Motion-Kit-Boards.html',{})).code,404);
 assert.equal((await request('/public/Motion-Kit-Boards.html')).code,404);
 assert.equal((await request('/api/me',null,'',{host:'elsewhere.invalid'})).code,403);
 const home=await request('/');
 assert.equal(home.code,200);
 assert.ok(home.buffer.equals(fs.readFileSync(path.join(root,'public/index.html'))));
 const start=home.text.indexOf('const data=[');
 assert.ok(start>=0);
 const components=JSON.parse(home.text.slice(start+'const data='.length,home.text.indexOf('], assets=',start)+1));
 assert.ok(components.length>0);
 for(const component of components){
   assert.ok(component.src?.trim()&&component.prompt?.trim(),component.slug);
 }
 assert.deepEqual((await request('/api/me')).json,{providers:{email:true,google:false,phone:false},authenticated:false,likes:[],saved:[]});
 assert.equal((await request('/thumbs/sound-island.webp')).code,200);
 assert.equal((await request('/media/in-bloom.mp3')).headers['Content-Type'],'audio/mpeg');
 for(const url of ['/private/members.sqlite','/server.cjs','/api/unknown'])assert.equal((await request(url)).code,404);
 console.log('PASS · '+components.length+' public components with source and prompts, guest profile, media, private file isolation');
 studio.db.close();
 // Use empty bodies to exercise address buckets without any account or provider operation.
 for(const [trust,peer,expected] of [['0','127.0.0.1',429],['1','127.0.0.1',400],['1','192.0.2.11',429]]){
    const service=fixture({env:{...env,TRUST_LOCAL_PROXY:trust}});
    const probe=ip=>service.request('/api/login',{},'',{'x-real-ip':ip},peer).then(res=>res.code);
    for(let i=0;i<15;i++)assert.equal(await probe('192.0.2.1'),400);
    assert.equal(await probe('192.0.2.1'),429);
    assert.equal(await probe('192.0.2.2'),expected);
    service.db.close();
 }
 console.log('PASS · domain, host, local proxy, rate limits, boards '+(sheet.code===200?'served':'not built'));
}
async function testIdentity(){
 const local=fixture({env:{SITE_URL:'http://127.0.0.1:3181'}});
 const auth={email:'example@example.invalid',password:'example-only-password'};
 const saved={kind:'saved',slug:'sound-island',active:true};
 const login=await local.request('/api/register',auth);
 assert.equal(login.code,200);
 assert.ok(!login.headers['Set-Cookie'].includes('Secure'));
 assert.deepEqual((await local.request('/api/me')).json.providers,{email:true,google:false,phone:false});
 for(const endpoint of ['google/start','phone/start','phone/verify'])assert.equal((await local.request('/api/'+endpoint,{})).code,503);
 assert.equal((await local.request('/api/library',saved)).code,401);
 assert.equal((await local.request('/api/library',saved,login.cookie,{origin:'https://bad.invalid'})).code,403);
 assert.equal((await local.request('/api/library',{...saved,slug:'../private'},login.cookie)).code,400);
 for(let i=0;i<2;i++)assert.deepEqual((await local.request('/api/library',saved,login.cookie)).json,{likes:[],saved:['sound-island']});
 const likes={...saved,kind:'likes',slug:'drop-zone'};
 await local.request('/api/library',likes,login.cookie);
 await local.request('/api/logout',{},login.cookie);
 assert.equal((await local.request('/api/library',null,login.cookie)).code,401);
 const again=await local.request('/api/login',auth);
 assert.notEqual(again.cookie,login.cookie);
 assert.deepEqual((await local.request('/api/library',null,again.cookie)).json,{likes:['drop-zone'],saved:['sound-island']});
 assert.deepEqual((await local.request('/api/library',{...likes,active:false},again.cookie)).json,{likes:[],saved:['sound-island']});
 const other=await local.request('/api/register',{...auth,email:'second@example.invalid'});
 assert.deepEqual((await local.request('/api/library',null,other.cookie)).json,{likes:[],saved:[]});
 local.db.close();

 const {generateKeyPairSync,sign,createHash}=require('node:crypto');
 const {privateKey,publicKey}=generateKeyPairSync('rsa',{modulusLength:2048});
 const key={...publicKey.export({format:'jwk'}),use:'sig',alg:'RS256',kid:'temporary-test-key'};
 const settings={...env,GOOGLE_CLIENT_ID:'example.apps.googleusercontent.com',GOOGLE_CLIENT_SECRET:'fake',
    TWILIO_ACCOUNT_SID:'AC'+'b'.repeat(32),TWILIO_AUTH_TOKEN:'fake',TWILIO_VERIFY_SERVICE_SID:'VA'+'a'.repeat(32)};
 const phone='+12025550101',sid='VE'+'a'.repeat(32);
 let nonce,challenge,rejected,customer;
 const encode=obj=>Buffer.from(JSON.stringify(obj)).toString('base64url');
 const mock=async(url,init)=>{
   if(url==='https://www.googleapis.com/oauth2/v3/certs')return Response.json({keys:[key]});
   if(url==='https://oauth2.googleapis.com/token'){
     assert.equal(createHash('sha256').update(init.body.get('code_verifier')).digest('base64url'),challenge);
     const claims={iss:'https://accounts.google.com',sub:'test-user-1',aud:settings.GOOGLE_CLIENT_ID,
       exp:now()+1200,iat:now(),nonce,email:auth.email,email_verified:true,...rejected};
     const msg=encode({alg:'RS256',kid:key.kid})+'.'+encode(claims);
     const signature=sign('RSA-SHA256',Buffer.from(msg),privateKey).toString('base64url');
     return Response.json({id_token:msg+'.'+(rejected?.invalid?'abcd':signature)});
   }
   assert.ok(url.startsWith('https://verify.twilio.com/v2/Services/'+settings.TWILIO_VERIFY_SERVICE_SID+'/'));
   const params=Object.fromEntries(init.body);
   if(url.endsWith('/Verifications')){
     customer=params.To;assert.equal(params.Channel,'sms');
     return Response.json({status:'pending',channel:'sms',to:customer,sid});
   }
   assert.ok(url.endsWith('/VerificationCheck'));assert.equal(params.VerificationSid,sid);
   return Response.json({status:params.Code==='123456'?'approved':'pending',channel:'sms',to:customer,sid});
 };
 const service=fixture({env:settings,providerFetch:mock}),request=service.request;
 const byMail=await request('/api/register',auth);
 await request('/api/library',saved,byMail.cookie);
 const flow=async bad=>{
    const start=await request('/api/google/start',{});
    const u=new URL(start.json.url);
    assert.equal(u.origin,'https://accounts.google.com');
    assert.equal(u.searchParams.get('redirect_uri'),settings.SITE_URL+'/api/google/callback');
    const path='/api/google/callback?code=example&state='+u.searchParams.get('state');
    nonce=u.searchParams.get('nonce');challenge=u.searchParams.get('code_challenge');rejected=bad;
    assert.equal((await request(path)).headers.Location,'/?auth=failed');
    const result=await request(path,null,start.cookie);
    assert.equal((await request(path,null,start.cookie)).headers.Location,'/?auth=failed');
    return result;
 };
 for(const invalid of [{aud:'wrong'},{nonce:'different'},{invalid:true},{exp:now()-10},{email_verified:false}]){
    assert.equal((await flow(invalid)).headers.Location,'/?auth=failed');
 }
 const oauth=await flow();
 assert.equal(oauth.headers.Location,'/?auth=ok');
 const me=(await request('/api/me',null,oauth.cookie)).json;
 assert.equal(me.email,auth.email);assert.equal(me.provider,'google');assert.equal(me.authenticated,true);
 assert.deepEqual(me.saved,[]);
 await request('/api/library',likes,oauth.cookie);
 assert.deepEqual((await request('/api/me',null,(await flow()).cookie)).json.likes,['drop-zone']);
 assert.deepEqual((await request('/api/me',null,byMail.cookie)).json.likes,[]);
 const sms='/api/phone/start',verify='/api/phone/verify',code={phone,code:'123456'};
 assert.equal((await request(sms,{phone:'invalid'})).code,400);
 const smsFlow=await request(sms,{phone});
 assert.equal(smsFlow.code,200);assert.ok(!smsFlow.text.includes('123456'));
 assert.equal((await request(sms,{phone})).code,429);
 assert.equal((await request(verify,code)).code,401);
 assert.equal((await request(verify,{...code,phone:'+12025550102'},smsFlow.cookie)).code,401);
 assert.equal((await request(verify,{phone,code:'111111'},smsFlow.cookie)).code,401);
 const byPhone=await request(verify,code,smsFlow.cookie);
 assert.equal((await request(verify,code,smsFlow.cookie)).code,401);
 const smsUser=(await request('/api/me',null,byPhone.cookie)).json;
 assert.equal(smsUser.phone,phone);assert.equal(smsUser.provider,'phone');assert.equal(smsUser.email,undefined);
 const exp=await request(sms,{phone:'+12025550103'});
 service.db.prepare('UPDATE challenge SET expires=0').run();
 assert.equal((await request(verify,{phone:'+12025550103',code:'123456'},exp.cookie)).code,401);
 service.db.close();
 console.log('PASS · localhost email, logout, cross-session library isolation, disabled providers, OIDC signature/state/nonce/PKCE, SMS expiry and replay');
}
async function testPersistence(){
 const tmp=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'motion-kit-test-'));
 const file=path.join(tmp,'private','members.sqlite');
 const auth={email:'auditor@example.invalid',password:'a-fake-test-password'};
 let service;
 try{
   service=fixture({file});
   const signup=await service.request('/api/register',auth);
   assert.equal(signup.code,200);
   assert.match(signup.headers['Set-Cookie'],/HttpOnly; Path=\/; SameSite=Lax; Secure/);
   assert.equal((await service.request('/api/register',auth)).code,409);
   const mark={kind:'saved',slug:'sound-island',active:true};
   assert.equal((await service.request('/api/library',mark,signup.cookie)).code,200);
   service.db.close();
   service=fixture({file});
   const me=await service.request('/api/me',null,signup.cookie);
   assert.equal(me.json.authenticated,true);
   assert.deepEqual(me.json.saved,[mark.slug]);
   service.db.exec('UPDATE login SET expires=0');
   assert.equal((await service.request('/api/library',null,signup.cookie)).code,401);
   await service.sweep();
   assert.equal(service.db.prepare('SELECT count(*) AS n FROM login').get().n,0);
   assert.equal((await service.request('/api/login',{...auth,password:'wronglongpassword'})).code,401);
   const login=await service.request('/api/login',auth);
   assert.equal(login.code,200);
   assert.deepEqual((await service.request('/api/library',null,login.cookie)).json.saved,[mark.slug]);
   console.log('PASS · persistent sessions and saved items, duplicate registration, expiry and login');
 }finally{
   if(service?.db.isOpen)service.db.close();
   fs.rmSync(tmp,{recursive:true,force:true});
 }
}
if(require.main===module)(async()=>{
 await testDeployment();
 await testIdentity();
 await testPersistence();
})().catch(error=>{console.error(error);process.exitCode=1});

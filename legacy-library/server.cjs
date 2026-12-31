'use strict';
// Motion Kit Studio · single shared SQLite database, Node 24
const {DatabaseSync}=require('node:sqlite');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const {isIP}=require('node:net');
const {randomBytes,createHash,timingSafeEqual,scrypt,createPublicKey,verify:verifySignature}=require('node:crypto');
const hashPassword=require('node:util').promisify(scrypt);
const seconds=()=>Math.floor(Date.now()/1000);
const token=()=>randomBytes(32).toString('hex');
const sha=value=>createHash('sha256').update(value).digest('hex');
const error=(status,message)=>{throw Object.assign(new Error(message),{status})};
const compare=(a,b)=>a.length===b.length&&timingSafeEqual(a,b);
function createStudio(opts={}){
 const env=opts.env||process.env;
 const root=opts.root||(fs.existsSync(path.join(__dirname,'public/index.html'))?__dirname:path.join(__dirname,'dist'));
 const port=Number(env.PORT||8080);
 const site=new URL(env.SITE_URL||'http://127.0.0.1:'+port);
 if(!['http:','https:'].includes(site.protocol)||site.pathname!=='/'||site.search||site.hash||site.username||site.password)
   throw Error('SITE_URL must be an HTTP(S) origin without a path, user, query or fragment');
 const origin=site.origin;
 const secure=origin.startsWith('https://');
 if(!secure&&!['localhost','127.0.0.1','[::1]'].includes(new URL(origin).hostname))throw Error('SITE_URL requires HTTPS');
 const providers={email:true,google:!!(env.GOOGLE_CLIENT_ID&&env.GOOGLE_CLIENT_SECRET),
    phone:!!(env.TWILIO_ACCOUNT_SID&&env.TWILIO_AUTH_TOKEN&&/^VA[0-9a-f]{32}$/i.test(env.TWILIO_VERIFY_SERVICE_SID||''))};
 const providerFetch=opts.providerFetch||fetch;
 const callback=origin+'/api/google/callback';
 const index=fs.readFileSync(path.join(root,'public/index.html'));
 const boardsPath=path.join(root,'public/Motion-Kit-Boards.html');
 const boards=fs.existsSync(boardsPath)?fs.readFileSync(boardsPath):null;
 // Keep application state outside the public files, including on a fresh install.
 const file=opts.file||env.DB_PATH||path.join(root,'private','members.sqlite');
 if(file!==':memory:')fs.mkdirSync(path.dirname(file),{recursive:true,mode:0o700});
 const db=new DatabaseSync(file);
 db.exec(`PRAGMA busy_timeout=5000; PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON;
 CREATE TABLE IF NOT EXISTS account(id TEXT PRIMARY KEY,email TEXT NOT NULL UNIQUE,salt TEXT NOT NULL,digest TEXT NOT NULL);
 CREATE TABLE IF NOT EXISTS login(hash TEXT PRIMARY KEY,uid TEXT NOT NULL REFERENCES account(id),expires INTEGER NOT NULL);
 CREATE TABLE IF NOT EXISTS identity(uid TEXT PRIMARY KEY REFERENCES account(id),provider TEXT NOT NULL,subject TEXT NOT NULL,
   contact TEXT NOT NULL, UNIQUE(provider,subject));
 CREATE TABLE IF NOT EXISTS challenge(hash TEXT PRIMARY KEY,provider TEXT NOT NULL,subject TEXT NOT NULL,
   data TEXT NOT NULL,expires INTEGER NOT NULL,attempts INTEGER NOT NULL DEFAULT 0);
 CREATE INDEX IF NOT EXISTS challenge_ttl ON challenge(expires);
 CREATE TABLE IF NOT EXISTS library(uid TEXT NOT NULL REFERENCES account(id),kind TEXT NOT NULL,slug TEXT NOT NULL,
   PRIMARY KEY(uid,kind,slug));
 CREATE INDEX IF NOT EXISTS login_expiration ON login(expires);`);
 const one=(sql,...p)=>db.prepare(sql).get(...p),exec=(sql,...p)=>db.prepare(sql).run(...p);
 async function sweep(){
   exec('DELETE FROM login WHERE expires<=?',seconds());
   exec('DELETE FROM challenge WHERE expires<=?',seconds());
   for(const [key,v] of rates)if(v.until<Date.now())rates.delete(key);
 }
 // Opt-in only. The local TLS proxy must replace X-Real-IP with its peer address.
 function clientIP(req){
   const peer=req.socket.remoteAddress;
   if(env.TRUST_LOCAL_PROXY!=='1'||!['127.0.0.1','::1','::ffff:127.0.0.1'].includes(peer))return peer;
   const ip=req.headers['x-real-ip'];
   return typeof ip==='string'&&isIP(ip)?ip:peer;
 }
 const rates=new Map();
 function rateLimit(addr,budget,windowMs=60000){
    const now=Date.now();
    const key=addr+':'+budget;
    let state=rates.get(key);
    if(!state||state.until<=now){state={n:0,until:now+windowMs};rates.set(key,state)}
    if(rates.size>10000)for(const [key,v] of rates)if(v.until<now)rates.delete(key);
    if(++state.n>budget)error(429,'请求过于频繁，请稍后重试。');
 }
 const cookie=(value,age)=>'mk_session='+value+'; Max-Age='+age+'; HttpOnly; Path=/; SameSite=Lax'+(secure?'; Secure':'');
 const lifetime=60*60*24*14;
 const challengeCookie=(provider,value,age=600)=>'mk_'+provider+'='+value+'; Max-Age='+age+'; HttpOnly; Path=/api/'+provider+'; SameSite=Lax'+(secure?'; Secure':'');
 const challengeHash=(req,provider)=>sha(req.headers.cookie?.match(new RegExp('(?:^|;\\s*)mk_'+provider+'=([a-f0-9]{64})\\b'))?.[1]||'');
 function challenge(res,provider,subject,data){
   const secret=token();
   exec('INSERT INTO challenge(hash,provider,subject,data,expires) VALUES(?,?,?,?,?)',sha(secret),provider,subject,JSON.stringify(data),seconds()+600);
   res.setHeader('Set-Cookie',challengeCookie(provider,secret));
 }
 // Password, Google sub and SMS phone number each have a separate namespace.
 // An unverified email registration must never control an external identity.
 function externalAccount(provider,subject,contact){
   db.exec('BEGIN IMMEDIATE');
   try{
     let uid=one('SELECT uid FROM identity WHERE provider=? AND subject=?',provider,subject)?.uid;
     if(!uid){
       uid=token();
       // Reserve a non-email placeholder for identities without a password.
       exec('INSERT INTO account(id,email,salt,digest) VALUES(?,?,?,?)',uid,provider+':'+uid,'','');
       exec('INSERT INTO identity(uid,provider,subject,contact) VALUES(?,?,?,?)',uid,provider,subject,contact);
     }else exec('UPDATE identity SET contact=? WHERE uid=?',contact,uid);
     db.exec('COMMIT');return uid;
   }catch(e){db.exec('ROLLBACK');throw e}
 }
 const picks=uid=>{
   const result={likes:[],saved:[]};
   if(uid)for(const item of db.prepare('SELECT kind,slug FROM library WHERE uid=? ORDER BY rowid').all(uid))if(fs.existsSync(path.join(root,'public/thumbs',item.slug+'.webp')))result[item.kind].push(item.slug);
   return result;
 };
 function googleStart(res){
   if(!providers.google)error(503,'尚未配置 Google 登录。');
   const state=token(),nonce=token(),verifier=token();
   challenge(res,'google',state,{nonce,verifier});
   const params=new URLSearchParams({client_id:env.GOOGLE_CLIENT_ID,redirect_uri:callback,response_type:'code',
     scope:'openid email',state,nonce,code_challenge_method:'S256',code_challenge:createHash('sha256').update(verifier).digest('base64url')});
   return {url:'https://accounts.google.com/o/oauth2/v2/auth?'+params};
 }
 // Trust only keys fetched from Google's fixed JWKS endpoint, never URLs supplied in the token.
 let jwks=[],expires=0,refreshKeys;
 async function googleKey(kid){
   if(seconds()>=expires||!jwks.some(k=>k.kid===kid)){
     refreshKeys??=(async()=>{
       const r=await providerFetch('https://www.googleapis.com/oauth2/v3/certs',{signal:AbortSignal.timeout(8000),redirect:'error'});
       if(!r.ok)error(502,'Google 登录暂不可用。');
       const {keys}=await r.json();
       if(!Array.isArray(keys))error(502,'Google 登录暂不可用。');
       jwks=keys.filter(k=>k.kty==='RSA'&&k.use==='sig'&&k.alg==='RS256');
       const ttl=Number(r.headers.get('cache-control')?.match(/max-age=(\d+)/i)?.[1]??300);
       expires=seconds()+Math.min(86400,ttl);
     })().finally(()=>{refreshKeys=null});
     await refreshKeys;
   }
   const jwk=jwks.find(k=>k.kid===kid);
   if(!jwk)error(401,'登录验证失败。');
   return createPublicKey({key:jwk,format:'jwk'});
 }
 async function googleCallback(req,url){
   const state=url.searchParams.get('state'),code=url.searchParams.get('code');
   if(!providers.google||!code||!state||code.length>4096)error(400,'登录验证失败。');
   const flow=one("DELETE FROM challenge WHERE hash=? AND provider='google' AND subject=? AND expires>? RETURNING data",challengeHash(req,'google'),state,seconds());
   if(!flow)error(400,'请重新登录。');
   const {nonce,verifier}=JSON.parse(flow.data);
   const res=await providerFetch('https://oauth2.googleapis.com/token',{method:'POST',redirect:'error',signal:AbortSignal.timeout(8000),
     body:new URLSearchParams({code,client_id:env.GOOGLE_CLIENT_ID,client_secret:env.GOOGLE_CLIENT_SECRET,redirect_uri:callback,
       grant_type:'authorization_code',code_verifier:verifier})});
   if(!res.ok)error(401,'登录验证失败。');
   const {id_token}=await res.json();
   const parts=String(id_token).split('.');
   if(parts.length!==3||!parts.every(s=>/^[a-zA-Z0-9_-]+$/.test(s)))error(401,'登录验证失败。');
   const [header,payload,sig]=parts;
   const {alg,kid}=JSON.parse(Buffer.from(header,'base64url'));
   if(alg!=='RS256'||typeof kid!=='string'||!verifySignature('RSA-SHA256',Buffer.from(header+'.'+payload),await googleKey(kid),Buffer.from(sig,'base64url')))error(401,'登录验证失败。');
   const p=JSON.parse(Buffer.from(payload,'base64url'));
   if(!['accounts.google.com','https://accounts.google.com'].includes(p.iss)||p.aud!==env.GOOGLE_CLIENT_ID||
      (p.azp&&p.azp!==env.GOOGLE_CLIENT_ID)||!Number.isSafeInteger(p.exp)||p.exp<=seconds()||
      !Number.isSafeInteger(p.iat)||p.iat>seconds()+60||p.iat<seconds()-660||p.nonce!==nonce||
      typeof p.sub!=='string'||!p.sub||p.sub.length>255||p.email_verified!==true||
      typeof p.email!=='string'||!p.email.includes('@')||p.email.length>254)error(401,'登录验证失败。');
   return externalAccount('google',p.sub,p.email.trim().toLowerCase());
 }
 async function verifySMS(fields,check=false){
   const base='https://verify.twilio.com/v2/Services/'+env.TWILIO_VERIFY_SERVICE_SID+'/';
   const secret=Buffer.from(env.TWILIO_ACCOUNT_SID+':'+env.TWILIO_AUTH_TOKEN).toString('base64');
   const res=await providerFetch(base+(check?'VerificationCheck':'Verifications'),{
     method:'POST',headers:{Authorization:'Basic '+secret},body:new URLSearchParams(fields),redirect:'error',signal:AbortSignal.timeout(10000)});
   if(res.status===429)error(429,'短信请求过于频繁，请稍后重试。');
   if(check&&[400,404].includes(res.status))error(401,'验证码错误或已失效。');
   if(!res.ok)error(502,'短信服务暂不可用。');
   return res.json();
 }
 async function phoneLogin(req,res,start,body,ip){
   if(!providers.phone)error(503,'尚未配置短信服务。');
   const phone=String(body.phone||'').trim(),code=String(body.code||'').trim();
   if(!/^\+[1-9]\d{7,14}$/.test(phone))error(400,'请填写含国家或地区代码的手机号。');
   if(start){
     rateLimit('sms-ip:'+ip,5);
     rateLimit('sms-send:'+sha(phone),1);
     rateLimit('sms-phone:'+sha(phone),5,3600000);
     rateLimit('sms-service',100,3600000);
     const v=await verifySMS({To:phone,Channel:'sms'});
     if(v.status!=='pending'||v.to!==phone||v.channel!=='sms'||!/^VE[0-9a-f]{32}$/i.test(v.sid))error(502,'无法发送验证码。');
     challenge(res,'phone',phone,{sid:v.sid});
     return;
   }
   rateLimit('sms-code:'+ip,15);
   if(!/^\d{4,10}$/.test(code))error(400,'请填写短信验证码。');
   const hash=challengeHash(req,'phone');
   const flow=one("UPDATE challenge SET attempts=attempts+1 WHERE hash=? AND provider='phone' AND subject=? AND expires>? AND attempts<5 RETURNING data",hash,phone,seconds());
   if(!flow)error(401,'请重新请求验证码。');
   const {sid}=JSON.parse(flow.data);
   const v=await verifySMS({VerificationSid:sid,Code:code},true);
   if(v.status!=='approved'||v.sid!==sid||v.to!==phone||v.channel!=='sms')error(401,'验证码错误或已失效。');
   if(!exec('DELETE FROM challenge WHERE hash=? AND expires>?',hash,seconds()).changes)error(401,'请重新请求验证码。');
   return externalAccount('phone',phone,phone);
 }
 let hashing=0;
 async function authenticate(pathname,params){
    const email=String(params.email||'').trim().toLowerCase(),password=String(params.password||'');
    if(email.length>200||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||password.length<10||password.length>128)error(400,'请填写邮箱与 10 至 128 位密码。');
    const old=one('SELECT * FROM account WHERE email=?',email);
    const salt=old?.salt||token();
    if(hashing>=4)error(429,'稍后重试。');
    hashing++;
    let digest;
    try{digest=await hashPassword(password,salt,64,{N:32768,r:8,p:3,maxmem:64*1024*1024})}finally{hashing--}
    if(pathname==='/api/register'){
      const uid=token();
      const add=exec('INSERT OR IGNORE INTO account VALUES(?,?,?,?)',uid,email,salt,digest.toString('hex'));
      if(!add.changes)error(409,'无法创建账户，请尝试登录。');
      return uid;
    }
    if(!old||!compare(digest,Buffer.from(old.digest,'hex')))error(401,'邮箱或密码不正确。');
    return old.id;
 }
 async function handler(req,res){
  const send=(body,status=200,type='application/json; charset=utf-8')=>{
    res.writeHead(status,{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'same-origin','X-Frame-Options':'SAMEORIGIN','Cross-Origin-Resource-Policy':'same-origin'});
    res.end(Buffer.isBuffer(body)?body:JSON.stringify(body));
  };
  try{
    const url=new URL(req.url,origin),route=url.pathname;
    const post=req.method==='POST';
    if(req.headers.host&&req.headers.host.toLowerCase()!==new URL(origin).host)error(403,'请通过网站配置的地址访问。');
    if(!post&&req.method!=='GET')error(405,'方法无效');
    if(!post&&(route==='/'||route==='/index.html'))return send(index,200,'text/html; charset=utf-8');
    if(!post&&boards&&route==='/Motion-Kit-Boards.html')return send(boards,200,'text/html; charset=utf-8');
    if(!post&&/^\/(?:thumbs|media)\/[a-zA-Z0-9_-]+[.](webp|png|jpg|mp3|wav)$/.test(route)){
      const file=path.join(root,'public',route);
      if(!fs.existsSync(file))error(404,'未找到');
      const kind={webp:'image/webp',jpg:'image/jpeg',png:'image/png',mp3:'audio/mpeg',wav:'audio/wav'}[route.split('.').pop()];
      const data=await fs.promises.readFile(file);
      res.writeHead(200,{'Content-Type':kind,'Content-Length':data.length,'Cache-Control':'public, max-age=3600','X-Content-Type-Options':'nosniff','Cross-Origin-Resource-Policy':'same-origin'});
      return res.end(data);
    }
    if(!route.startsWith('/api/'))error(404,'未找到');
    if(post&&(req.headers.origin!==origin||req.headers['content-type']?.split(';')[0]!=='application/json'))error(403,'来源不符');
    const chunks=[];let size=0;
    if(post)for await(const chunk of req){size+=chunk.length;if(size>8192)error(413,'请求过大');chunks.push(chunk)}
    const raw=Buffer.concat(chunks);
    const session=sha(req.headers.cookie?.match(/(?:^|;\s*)mk_session=([a-f0-9]{64})\b/)?.[1]||'');
    const user=one(`SELECT a.id,coalesce(i.contact,a.email) AS contact,coalesce(i.provider,'email') AS provider
      FROM account a JOIN login l ON l.uid=a.id LEFT JOIN identity i ON i.uid=a.id WHERE l.hash=? AND l.expires>?`,session,seconds());
    const ip=clientIP(req);
    const establish=(uid,provider)=>{
      const value=token();
      exec('DELETE FROM login WHERE hash=?',session);
      exec('INSERT INTO login VALUES(?,?,?)',sha(value),uid,seconds()+lifetime);
      const fresh=cookie(value,lifetime);
      res.setHeader('Set-Cookie',provider?[fresh,challengeCookie(provider,'',0)]:fresh);
    };
    let params={};
    if(post){
      try{params=JSON.parse(raw)||{}}catch{error(400,'格式错误')}
    }
    if(post&&(route==='/api/register'||route==='/api/login')){
      rateLimit(ip,15);
      establish(await authenticate(route,params));return send({ok:true});
    }
    if(post&&route==='/api/google/start'){
      rateLimit('google:'+ip,15);
      return send(googleStart(res));
    }
    if(!post&&route==='/api/google/callback'){
      let status='failed';
      try{
        rateLimit('callback:'+ip,30);
        establish(await googleCallback(req,url),'google');status='ok';
      }catch{ /* Keep provider responses, credentials and error details out of the URL. */ }
      res.writeHead(303,{Location:'/?auth='+status,'Cache-Control':'no-store','Referrer-Policy':'no-referrer'});
      return res.end();
    }
    if(post&&(route==='/api/phone/start'||route==='/api/phone/verify')){
      const uid=await phoneLogin(req,res,route.endsWith('/start'),params,ip);
      if(uid)establish(uid,'phone');
      return send({ok:true});
    }
    if(post&&route==='/api/logout'){
      exec('DELETE FROM login WHERE hash=?',session);res.setHeader('Set-Cookie',cookie('',0));return send({ok:true});
    }
    if(!post&&route==='/api/me'){
      if(user)rateLimit(user.id,90);
      return send({providers,authenticated:!!user,provider:user?.provider,...picks(user?.id),
        ...(user?user.provider==='phone'?{phone:user.contact}:{email:user.contact}:{})});
    }
    if(route==='/api/library'){
      if(!user)error(401,'请先登录');
      rateLimit('library:'+user.id,180);
      if(post){
        const {slug,kind,active}=params;
        if(typeof slug!=='string'||!/^[a-z0-9][a-z0-9-]{0,70}$/.test(slug)||
          !fs.existsSync(path.join(root,'public/thumbs',slug+'.webp'))||
          !['likes','saved'].includes(kind)||typeof active!=='boolean')error(400,'请选择有效组件和操作。');
        if(active)exec('INSERT OR IGNORE INTO library(uid,kind,slug) VALUES(?,?,?)',user.id,kind,slug);
        else exec('DELETE FROM library WHERE uid=? AND kind=? AND slug=?',user.id,kind,slug);
      }
      return send(picks(user.id));
    }
    error(404,'未找到');
  }catch(e){
    if(!e.status)console.error('Studio error',e.code||e.name);
    send({error:e.status?e.message:'暂时无法处理，请稍后再试。'},e.status||500);
  }
 }
 return {handler,db,sweep,origin,port};
}
module.exports={createStudio};
if(require.main===module){
 process.umask(0o077);
 const service=createStudio();
 setInterval(()=>service.sweep().catch(console.error),60000).unref();
 const bind=process.env.BIND||'127.0.0.1';
 if(!service.origin.startsWith('https:')&&!['127.0.0.1','localhost','::1'].includes(bind))throw Error('Public binding requires an HTTPS SITE_URL');
 http.createServer(service.handler).listen(service.port,bind,()=>console.log('Motion Kit · '+service.origin));
}

import { createRemoteJWKSet, jwtVerify } from 'jose';

const jwks = createRemoteJWKSet(new URL('https://www.googleapis.com/oauth2/v3/certs'));
const audience = '230529862808-0n3s3m4jiikkk5vtd3ku72eon8evj38n.apps.googleusercontent.com';
const origin = 'https://mose.lol';
const session = '__Host-mose-google';
const localSession = '__Host-mose-session';
const challenge = '__Host-mose-challenge';
const emailChallenge = '__Host-mose-email';
const xChallenge = '__Host-mose-x';
const guest = {site:'mose', authenticated:false};
const json = (body, status=200, cookies=[]) => {
  const headers = new Headers({'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'});
  for (const cookie of cookies) headers.append('Set-Cookie',cookie);
  return Response.json(body,{status,headers});
};
function cookie(key, value='', ttl=0) {
  return key+'='+value+'; Path=/; Max-Age='+ttl+'; Secure; HttpOnly; SameSite=Lax';
}
function read(req,key) {
  return req.headers.get('Cookie')?.split(';').map(v=>v.trim()).find(v=>v.startsWith(key+'='))?.slice(key.length+1);
}
async function verify(token, keys) {
  const {payload} = await jwtVerify(token, keys, {
    issuer:['https://accounts.google.com','accounts.google.com'], audience, algorithms:['RS256'],
    requiredClaims:['sub','exp','iat','nonce','email'], maxTokenAge:'1h'
  });
  if (typeof payload.sub!=='string' || !payload.sub || !payload.email || typeof payload.email!=='string' ||
      payload.email_verified!==true || (payload.azp && payload.azp!==audience)) throw Error('Invalid identity');
  return payload;
}
const encoder = new TextEncoder();
function b64url(bytes) {
  let text = '';
  for (const byte of bytes) text += String.fromCharCode(byte);
  return btoa(text).replaceAll('+','-').replaceAll('/','_').replaceAll('=','');
}
function fromB64url(text) {
  const padded = text.replaceAll('-','+').replaceAll('_','/') + '==='.slice((text.length + 3) % 4);
  return Uint8Array.from(atob(padded), c => c.charCodeAt(0));
}
async function hmac(secret, value) {
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), {name:'HMAC', hash:'SHA-256'}, false, ['sign']);
  return b64url(new Uint8Array(await crypto.subtle.sign('HMAC', key, encoder.encode(value))));
}
async function signLocal(secret, payload) {
  const body = b64url(encoder.encode(JSON.stringify(payload)));
  return body + '.' + await hmac(secret, body);
}
async function readLocal(secret, token) {
  if (!secret || !token || !token.includes('.')) return null;
  const [body, sig] = token.split('.');
  if (await hmac(secret, body) !== sig) return null;
  const payload = JSON.parse(new TextDecoder().decode(fromB64url(body)));
  if (!payload?.sub || !payload?.email || payload.exp < Date.now()/1000) return null;
  return payload;
}
function sameOrigin(req) {
  const {origin:requestedOrigin} = new URL(req.url);
  return requestedOrigin===origin && req.headers.get('Origin')===origin &&
    req.headers.get('Content-Type')?.split(';')[0]==='application/json';
}

export async function handleAuth(req, keys=jwks, env={}) {
  keys = keys || jwks;
  const {pathname}=new URL(req.url);
  if(pathname==='/api/mose-identity' && req.method==='GET'){
    const google=read(req,session);
    if(google){
      try{
        const {email}=await verify(google,keys);
        return json({...guest, authenticated:true,email,provider:'google'});
      }catch{}
    }
    const local=await readLocal(env.SESSION_SECRET, read(req,localSession));
    if(local) return json({...guest, authenticated:true,email:local.email,provider:local.provider});
    return json(guest);
  }
  if(pathname==='/api/x/callback' && req.method==='GET'){
    if(!env.SESSION_SECRET || !env.X_CLIENT_ID || !env.X_CLIENT_SECRET)
      return Response.redirect(origin+'/?login=x-unavailable', 302);
    const url=new URL(req.url);
    const code=url.searchParams.get('code');
    const state=url.searchParams.get('state');
    const saved=read(req,xChallenge);
    if(!code || !state || !saved || saved!==state)
      return Response.redirect(origin+'/?login=x-failed', 302);
    try{
      const basic=btoa(env.X_CLIENT_ID+':'+env.X_CLIENT_SECRET);
      const tokenRes=await fetch('https://api.twitter.com/2/oauth2/token',{
        method:'POST',
        headers:{Authorization:'Basic '+basic,'Content-Type':'application/x-www-form-urlencoded'},
        body:new URLSearchParams({
          code, grant_type:'authorization_code', client_id:env.X_CLIENT_ID,
          redirect_uri:origin+'/api/x/callback', code_verifier:saved
        })
      });
      const token=await tokenRes.json();
      if(!token.access_token) throw Error('token');
      const meRes=await fetch('https://api.twitter.com/2/users/me?user.fields=confirmed_email,username',{
        headers:{Authorization:'Bearer '+token.access_token}
      });
      const me=await meRes.json();
      const username=me?.data?.username;
      const email=me?.data?.confirmed_email || (username ? username+'@x.mose.lol' : '');
      if(!me?.data?.id || !email) throw Error('profile');
      const value=await signLocal(env.SESSION_SECRET,{
        sub:'x:'+me.data.id, email, provider:'x', exp:Math.floor(Date.now()/1000)+60*60*24*14
      });
      return new Response(null,{status:302,headers:{
        Location:origin+'/',
        'Set-Cookie':cookie(localSession,value,60*60*24*14),
        'Cache-Control':'private, no-store'
      }});
    }catch{
      return Response.redirect(origin+'/?login=x-failed', 302);
    }
  }
  if(req.method!=='POST') return json({error:'Method not allowed'},405);
  if(!sameOrigin(req)) return json({error:'请在 mose.lol 登录。'},403);
  if(pathname==='/api/logout') return json(guest,200,[cookie(session),cookie(challenge),cookie(localSession),cookie(emailChallenge),cookie(xChallenge)]);
  if(pathname==='/api/google/start'){
    const nonce=crypto.randomUUID();
    return json({clientId:audience,nonce},200,[cookie(challenge,nonce,600)]);
  }
  if(pathname==='/api/x/start'){
    if(!env.SESSION_SECRET || !env.X_CLIENT_ID || !env.X_CLIENT_SECRET)
      return json({error:'X 登录尚未开通。'},503);
    const state=crypto.randomUUID().replaceAll('-','');
    const params=new URLSearchParams({
      response_type:'code', client_id:env.X_CLIENT_ID, redirect_uri:origin+'/api/x/callback',
      scope:'users.read tweet.read users.email offline.access', state, code_challenge:state, code_challenge_method:'plain'
    });
    return json({url:'https://twitter.com/i/oauth2/authorize?'+params},200,[cookie(xChallenge,state,600)]);
  }
  if(pathname==='/api/email/start'){
    if(!env.SESSION_SECRET || !env.RESEND_API_KEY || !env.AUTH_FROM)
      return json({error:'邮箱登录尚未开通。'},503);
    let email='';
    try{ email=String((await req.json()).email||'').trim().toLowerCase(); }catch{ return json({error:'请检查邮箱。'},400); }
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length>120) return json({error:'请检查邮箱。'},400);
    const code=String(crypto.getRandomValues(new Uint32Array(1))[0] % 1000000).padStart(6,'0');
    const exp=Math.floor(Date.now()/1000)+600;
    const stamp=await hmac(env.SESSION_SECRET, email+'|'+code+'|'+exp);
    const sent=await fetch('https://api.resend.com/emails',{
      method:'POST',
      headers:{Authorization:'Bearer '+env.RESEND_API_KEY,'Content-Type':'application/json'},
      body:JSON.stringify({
        from:env.AUTH_FROM, to:[email], subject:'Mose 登录验证码',
        text:'你的 Mose 验证码是 '+code+'，10 分钟内有效。'
      })
    });
    if(!sent.ok) return json({error:'验证码发送失败，请稍后重试。'},502);
    return json({ok:true},200,[cookie(emailChallenge, email+'|'+exp+'|'+stamp, 600)]);
  }
  if(pathname==='/api/email/verify'){
    if(!env.SESSION_SECRET) return json({error:'邮箱登录尚未开通。'},503);
    let email='', code='';
    try{
      const body=await req.json();
      email=String(body.email||'').trim().toLowerCase();
      code=String(body.code||'').trim();
    }catch{ return json({error:'请检查验证码。'},400); }
    const saved=read(req,emailChallenge)||'';
    const [savedEmail, exp, stamp]=saved.split('|');
    if(!savedEmail || savedEmail!==email || Number(exp)<Date.now()/1000)
      return json({error:'验证码已过期，请重新获取。'},403);
    if(await hmac(env.SESSION_SECRET, email+'|'+code+'|'+exp)!==stamp)
      return json({error:'验证码不正确。'},401);
    const value=await signLocal(env.SESSION_SECRET,{
      sub:'email:'+email, email, provider:'email', exp:Math.floor(Date.now()/1000)+60*60*24*14
    });
    return json({ok:true},200,[cookie(emailChallenge),cookie(localSession,value,60*60*24*14)]);
  }
  if(pathname!=='/api/google/login')return json({error:'Not found'},404);
  const nonce=read(req,challenge);
  if(!nonce || Number(req.headers.get('Content-Length'))>8192)
    return json({error:'登录请求已过期，请重试并允许本站使用 Cookie。'},403);
  try{
    const {credential}=await req.json();
    if(typeof credential!=='string'||credential.length>3800)throw Error();
    const claims=await verify(credential,keys);
    if (claims.nonce!==nonce)throw Error();
    const ttl=Math.min(3600,claims.exp-Math.floor(Date.now()/1000));
    return json({ok:true},200,[cookie(challenge),cookie(session,credential,ttl)]);
  }catch{return json({error:'Google 身份验证失败，请重新登录。'},401)}
}

export async function getSession(req,keys=jwks,env={}){
  keys = keys || jwks;
  try{
    const token=read(req,session);
    if(token) return await verify(token,keys);
  }catch{}
  return readLocal(env.SESSION_SECRET, read(req,localSession));
}

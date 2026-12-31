import {componentRequest} from './requests.mjs';
import {handleAuth} from './auth.mjs';
import index from './web/index.html';
import boards from './web/Motion-Kit-Boards.html';
import privacy from './web/privacy.html';
import {mcp} from './mcp.mjs';
import assets from './web/assets.json';
const media='const assets='+JSON.stringify(assets)+';'
const catalog=index.replace('<script>const data=',()=>'<script>'+media+'const data=')
const boardAssets=Object.fromEntries(Object.entries(assets).filter(([key])=>boards.includes(key)))
const sheets=boards.replace('<script>const data=',()=>'<script>const assets='+JSON.stringify(boardAssets)+';const data=')
const pages=new Map([['/',catalog],['/index.html',catalog],['/Motion-Kit-Boards.html',sheets],['/privacy',privacy]]);
export default {
  async fetch(request,env) {
    const {pathname}=new URL(request.url);
    if(pathname==='/api/component-requests')return componentRequest(request,env);
    if(pathname.startsWith('/api/mcp/'))return mcp(request,pathname.slice(9),env?.PUBLIC_ORIGIN);
    if(pathname.startsWith('/media/')&&Object.hasOwn(assets,pathname.slice(1))){
      const [prefix,payload]=assets[pathname.slice(1)].split(',');
      const body=Uint8Array.from(atob(payload),v=>v.charCodeAt(0));
      return new Response(request.method==='HEAD'?null:body,{headers:{'Content-Type':prefix.slice(5).split(';')[0],'Access-Control-Allow-Origin':'*','Cache-Control':'public,max-age=86400'}});
    }
    if(pathname==='/api/mcp')return new Response(null,{status:404});
    if(pathname.startsWith('/api/'))return handleAuth(request, undefined, env);
    if(!pages.has(pathname))return new Response('Not found',{status:404});
    if(!['GET','HEAD'].includes(request.method))return new Response('Method not allowed',{status:405});
    return new Response(request.method==='HEAD'?null:pages.get(pathname),{headers:{
      'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store',
      'X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin',
      'Cross-Origin-Opener-Policy':'same-origin-allow-popups'
    }});
  }
};

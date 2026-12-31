import catalog from './web/catalog.json';
import {sources,license} from 'mose:registry';
const version='2026-07-28',versions=[version,'2025-11-25','2025-06-18','2025-03-26','2024-11-05'];
const text=(value,isError=false)=>({content:[{type:'text',text:typeof value==='string'?value:JSON.stringify(value)}],isError});
function call(d,origin,{name,arguments:args={}}){
 if(name!=='get_component'||!args||typeof args!=='object'||Array.isArray(args)||Object.keys(args).length)return text('Only get_component with no arguments is available.',true);
 const source=sources[d.slug];
  const files=[...new Set(source.match(/media\/[\w.-]+\.(?:webp|mp3|jpg|png|wav|woff2|mp4)/g)||[])];
  return text({...d,prompt:d.prompt.replaceAll('https://mose.lol/',origin+'/'),preview:origin+'/#'+d.slug,source,assets:Object.fromEntries(files.map(f=>[f,origin+'/'+f])),integration:'Place referenced media under the host page’s media directory, or substitute same-origin asset paths. Register the element once, then render example.',license});
}
export async function mcp(req,slug,origin='https://mose.lol'){
 const d=catalog.find(entry=>entry.slug===slug);
 if(!d)return new Response(null,{status:404});
 const serverInfo={name:'mose-'+slug,version:'1.1.0'},capabilities={tools:{}};
 const tools=[{name:'get_component',description:'Read only '+d.title+' ('+d.slug+'). Includes implementation, example, assets and prompt.',inputSchema:{type:'object',properties:{},additionalProperties:false},annotations:{readOnlyHint:true,destructiveHint:false,idempotentHint:true,openWorldHint:false}}];
 const headers={'Cache-Control':'no-store','Access-Control-Allow-Origin':'*','Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type,Accept,MCP-Protocol-Version,MCP-Session-Id,Mcp-Method,Mcp-Name','Allow':'POST, OPTIONS'};
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers});
 if(req.method!=='POST')return new Response(null,{status:405,headers});
 let id=null;
 const reply=data=>Response.json({jsonrpc:'2.0',id,...data},{headers});
 const error=(code,message)=>reply({error:{code,message}});
 if(!req.headers.get('Content-Type')?.includes('application/json'))return new Response(null,{status:415,headers});
 if(Number(req.headers.get('content-length'))>16384)return new Response(null,{status:413,headers});
 let msg;
 try{msg=await req.json()}catch{return error(-32700,'Parse error')}
 if(msg?.jsonrpc!=='2.0'||typeof msg.method!=='string')return error(-32600,'Invalid Request');
 if(msg.id===undefined)return new Response(null,{status:202,headers});
 id=msg.id;
 const {method,params={}}=msg;
 if(method==='initialize')return reply({result:{protocolVersion:versions.includes(params?.protocolVersion)?params.protocolVersion:'2025-11-25',capabilities,serverInfo}});
 if(method==='server/discover')return reply({result:{supportedVersions:[version],capabilities,serverInfo}});
 if(method==='ping')return reply({result:{}});
 if(method==='tools/list')return reply({result:{tools}});
 if(method==='tools/call')return reply({result:call(d,origin,params||{})});
 return error(-32601,'Method not found');
}

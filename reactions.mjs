import catalog from './web/catalog.json';
import { getSession } from './auth.mjs';
const allowed = new Set(catalog.map(item => item.slug));
const reply = (data, status=200) => Response.json(data, {status, headers:{'Cache-Control':'private, no-store', 'X-Content-Type-Options':'nosniff'}});
export async function handleReactions(req, env) {
const url = new URL(req.url);
if (!env.REACTIONS) return reply({error:'Storage unavailable'},503);
if (!['GET','POST'].includes(req.method)) return reply({error:'Method not allowed'},405);
if (req.method === 'POST' && (req.headers.get('Origin') !== url.origin || req.headers.get('Content-Type')?.split(';')[0] !== 'application/json')) return reply({error:'Invalid origin'},403);
const session = await getSession(req, undefined, env);
let input = {};
if (req.method === 'POST') {
if (!session) return reply({error:'Login required'},401);
try { input = await req.json(); } catch { return reply({error:'Invalid JSON'},400); }
if (!allowed.has(input.slug) || !['like','save'].includes(input.kind) || typeof input.value !== 'boolean') return reply({error:'Invalid reaction'},400);
}
try {
const stub = env.REACTIONS.get(env.REACTIONS.idFromName('global'));
return await stub.fetch('https://reactions.internal/', {method:'POST', body:JSON.stringify({...input, user:session?.sub || null})});
} catch { return reply({error:'Storage unavailable'},503); }
}
export class Reactions {
constructor(ctx) {
this.sql = ctx.storage.sql;
this.sql.exec('CREATE TABLE IF NOT EXISTS reactions (user TEXT NOT NULL, slug TEXT NOT NULL, kind TEXT NOT NULL, PRIMARY KEY (user,slug,kind))');
}
async fetch(req) {
const {user, slug, kind, value} = await req.json();
if (user && slug && kind) {
if (value) this.sql.exec('INSERT OR IGNORE INTO reactions (user,slug,kind) VALUES (?,?,?)',user,slug,kind);
else this.sql.exec('DELETE FROM reactions WHERE user=? AND slug=? AND kind=?',user,slug,kind);
}
const counts = {};
for (const row of this.sql.exec('SELECT slug,kind,COUNT(*) AS n FROM reactions GROUP BY slug,kind')) (counts[row.slug] ||= {})[row.kind] = row.n;
const mine = {like:[],save:[]};
if (user) for (const row of this.sql.exec('SELECT slug,kind FROM reactions WHERE user=?',user)) mine[row.kind].push(row.slug);
return reply({counts,mine});
}
}

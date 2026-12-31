import { handleReactions, Reactions } from './reactions.mjs'
export { Reactions }
import { handleAuth } from './auth.mjs'
import { componentRequest } from './requests.mjs'
import { mcp } from './mcp.mjs'
export default {
  async fetch(req, env) {
    const { pathname } = new URL(req.url)
    if (pathname === '/api/component-requests') return componentRequest(req, env)
    if (pathname.startsWith('/api/mcp/')) return mcp(req, pathname.slice(9), env.PUBLIC_ORIGIN)
    if (pathname === '/api/mcp') return new Response(null, { status: 404 })
    if (pathname === '/api/reactions') return handleReactions(req, env)
    if (pathname.startsWith('/api/')) return handleAuth(req, undefined, env)
    if (!['GET', 'HEAD'].includes(req.method)) return new Response('Method not allowed', { status: 405 })
    const resource = new URL(req.url)
    if (pathname === '/') resource.pathname = '/index.html'
    if (pathname === '/privacy') resource.pathname = '/privacy.html'
    const res = await env.ASSETS.fetch(new Request(resource, req))
    const headers = new Headers(res.headers)
    headers.set('X-Content-Type-Options', 'nosniff')
    headers.set('Cross-Origin-Opener-Policy', 'same-origin-allow-popups')
    headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')
    if (pathname.startsWith('/media/')) {
      headers.set('Access-Control-Allow-Origin', '*')
      headers.set('Cache-Control', pathname.startsWith('/media/optimized/') ? 'public,max-age=31536000,immutable' : 'public,max-age=86400')
    } else headers.set('Cache-Control', 'no-store')
    return new Response(res.body, { status: res.status, headers })
  },
}

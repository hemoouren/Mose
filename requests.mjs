// The address is supplied only to the Worker, never by the browser.
const result = (body, status = 200) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } })
const failure = (message, status) => result({ error: message }, status)
export async function componentRequest(req, env, send = fetch) {
  const site = env?.PUBLIC_ORIGIN || 'https://mose.lol'
  if (req.method !== 'POST') return failure('仅接受 POST。', 405)
  if (
    new URL(req.url).origin !== site ||
    req.headers.get('Origin') !== site ||
    req.headers.get('Content-Type')?.split(';')[0] !== 'application/json'
  )
    return failure('请通过 Mose 请求页提交。', 403)
  const max = 5200
  if (+req.headers.get('Content-Length') > max) return failure('内容太长。', 413)
  let data
  try {
    const reader = req.body.getReader()
    const bytes = new Uint8Array(max)
    let size = 0
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      if (size + value.length > max) {
        await reader.cancel()
        return failure('内容太长。', 413)
      }
      bytes.set(value, size)
      size += value.length
    }
    data = JSON.parse(new TextDecoder().decode(bytes.subarray(0, size)))
  } catch {
    return failure('请检查输入内容。', 400)
  }
  const { idea, context = '', email, website } = data || {}
  if (
    website ||
    typeof idea !== 'string' ||
    !idea.trim() ||
    idea.length > 280 ||
    typeof context !== 'string' ||
    context.length > 600 ||
    typeof email !== 'string' ||
    email.length > 254 ||
    !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)
  )
    return failure('请检查描述和联系邮箱。', 400)
  const to = env?.FORM_RECIPIENT
  if (!to || !/^([a-zA-Z0-9_.+-]+@[a-zA-Z0-9.-]+|[a-zA-Z0-9]{24,80})$/.test(to))
    return failure('请求服务暂不可用。', 503)
  if (env.REQUEST_LIMIT) {
    const { success } = await env.REQUEST_LIMIT.limit({
      key: req.headers.get('CF-Connecting-IP') || 'unknown',
    })
    if (!success) return failure('提交过于频繁，请稍后再试。', 429)
  }
  try {
    const response = await send('https://formsubmit.co/ajax/' + to, {
      method: 'POST',
      redirect: 'error',
      signal: AbortSignal.timeout(18000),
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Referer: site + '/',
        Origin: site,
      },
      body: JSON.stringify({
        email,
        message: idea.trim(),
        context: context.trim() || '未填写',
        _subject: 'Mose · 新组件请求',
        _url: site + '/#request',
        _template: 'table',
      }),
    })
    const body = await response.json()
    if (response.ok && (body.success === true || body.success === 'true')) return result({ ok: true })
    if (/activat|confirm/i.test(String(body.message)))
      return failure('收件邮箱正在等待激活，请稍后再试。', 503)
  } catch {}
  return failure('邮件服务暂时无法确认提交，请稍后再试。', 502)
}

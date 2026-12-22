'use strict'
const path = require('node:path')
const fs = require('node:fs')
const { pathToFileURL } = require('node:url')
const assert = require('node:assert/strict')
process.chdir(__dirname)
const registry = require('./dist/registry.json')
const board = require('./boards/manifest.json').flatMap(g=>g.items)
const ids = new Set(registry.map(d=>d.slug))
assert.equal(ids.size,registry.length)
assert.equal(ids.size,fs.readdirSync('src').filter(f=>f.endsWith('.js')).length)
assert.equal(new Set(board.map(d=>d.slug)).size,board.length)
for (const item of board) assert(ids.has(item.slug),item.slug)
for (const item of registry) {
  assert(item.example.includes('<motion-'+item.slug))
  assert(item.prompt.includes('motion-'+item.slug))
  assert(fs.existsSync('thumbs/'+item.slug+'.webp'))
}
const html=fs.readFileSync('docs/index.html','utf8')
assert(html.includes('offline=true'))
assert.equal(html,fs.readFileSync('dist/index.html','utf8'))
assert(!html.includes('%%DATA%%'))
console.log(ids.size,'components,',board.length,'designs')
if (process.argv.includes('--browser')) browserTest().catch(error=>{console.error(error);process.exitCode=1})

async function browserTest() {
  const {chromium}=require('playwright')
  const JSZip=require('./vendor/jszip.min.js')
  const url=pathToFileURL(path.resolve('docs/index.html')).href
  const browser=await chromium.launch({...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN,args:['--single-process','--no-zygote','--disable-gpu']}:{})})
  try {
    const p=await browser.newPage({viewport:{width:1440,height:960},acceptDownloads:true})
    p.setDefaultTimeout(8000)
    const errors=[]
    p.on('pageerror',e=>errors.push(e.message))
    p.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())})
    await p.goto(url)
    assert.equal(await p.locator('#gallery article').count(),ids.size)
    assert.equal(await p.locator('#mast .login:visible,#githubLink:visible').count(),2)
    assert.equal(await p.locator('#browse:visible,kbd:visible,#openKit:visible,#filters:visible,#order:visible,.announcement:visible').count(),0)
    const card=p.locator('#gallery a[href="#city-ride"] .cover')
    for (let i=0;i<2;i++) {
      await card.hover()
      await card.locator('.note.visible').waitFor({state:'attached'})
      await p.waitForTimeout(400)
      assert.equal(p.url(),url)
      await p.mouse.move(2,2)
      await card.locator('.mini').waitFor({state:'detached'})
    }
    await card.click()
    await p.locator('#play motion-city-ride').waitFor()
    assert.equal(p.url(),url+'#city-ride')
    const go=async slug=>{
      await p.goto(url+'#'+slug)
      await p.locator('#play motion-'+slug).waitFor()
    }
    await go('sound-island')
    const player=p.locator('#play motion-sound-island')
    assert.equal(await player.locator('header button:visible').count(),1)
    assert.equal(await player.locator('.player').evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(51, 51, 51)')
    const gap=await player.evaluate(e=>{
      const rect=s=>e.shadowRoot.querySelector(s).getBoundingClientRect()
      return rect('.rail').top-rect('.wave').bottom
    })
    assert(Math.abs(gap)<1,'wave gap '+gap)
    await player.locator('.play').click()
    await p.waitForFunction(()=>document.querySelector('#play motion-sound-island').shadowRoot.querySelector('audio').currentTime>.2)
    await player.locator('.cover').click()
    await player.locator('.compact .mini').click()
    await player.locator('.cover').click()
    await player.locator('input').press('ArrowRight')
    await go('invoice-fold')
    const invoice=p.locator('#play motion-invoice-fold')
    const tipGap=await invoice.evaluate(e=>{const rect=s=>e.shadowRoot.querySelector(s).getBoundingClientRect();return rect('nav').top-rect('small').bottom})
    assert.equal(tipGap,10)
    await invoice.locator('nav button').first().click()
    await p.waitForTimeout(400)
    assert.equal(await invoice.locator('footer b').innerText(),'$14.00')
    for(const node of await invoice.locator('header b,small,nav button,footer b').all()){
      assert.equal(await node.evaluate(e=>getComputedStyle(e).color),'rgb(51, 51, 51)')
    }
    await go('venue-map')
    const venue=p.locator('#play motion-venue-map')
    assert.deepEqual(await venue.locator('g[data-room]').evaluateAll(els=>els.map(e=>e.dataset.room)),['0','1','3','2'])
    for (const id of [2,3,2]) {
      await venue.locator('button').nth(id).click()
      assert.equal(await venue.locator('g.selected').getAttribute('data-room'),String(id))
    }
    await go('gel-switch')
    const toggle=p.locator('#play [role=switch]')
    for(const ps of ['::before','::after'])assert(await toggle.evaluate((e,ps)=>getComputedStyle(e,ps).backgroundImage.includes('data:image/webp'),ps))
    await toggle.click()
    assert.equal(await toggle.getAttribute('aria-checked'),'true')
    await go('radial-tools')
    assert.equal(await p.locator('#play motion-radial-tools').innerText(),'')
    await p.locator('#play button').last().click()
    assert.equal(await p.locator('#play button').first().getAttribute('aria-expanded'),'false')
    await go('iris-lock')
    await p.locator('#play input').click()
    await p.waitForTimeout(380)
    const field=p.locator('#play motion-iris-lock')
    assert.equal(await field.locator('label').evaluate(e=>getComputedStyle(e).backgroundColor),'rgba(0, 0, 0, 0)')
    assert(await field.evaluate(e=>{
      const rect=s=>e.shadowRoot.querySelector(s).getBoundingClientRect()
      return rect('legend').width>rect('label').width
    }))
    await go('issue-reader')
    const issue=p.locator('#play motion-issue-reader')
    assert.equal(await issue.locator('header').count(),0)
    assert.equal(await issue.locator('footer').innerText(),'')
    await issue.locator('button').last().click()
    assert.equal(await issue.locator('h2').innerText(),'Silver grain')
    await issue.locator('main').press('ArrowLeft')
    assert.equal(await issue.locator('h2').innerText(),'Soft light')
    await go('ink-stream')
    assert.equal(await p.locator('#play motion-ink-stream button').count(),0)
    const replay=await p.locator('#play motion-ink-stream').evaluate(el=>new Promise(resolve=>{
      let finished
      function onState(e) {
        if(e.detail.state==='finished')finished=performance.now()
        if(e.detail.state==='playing'&&finished){
          el.removeEventListener('stream-change',onState)
          resolve(performance.now()-finished)
        }
      }
      el.addEventListener('stream-change',onState)
      el.setAttribute('text','ink')
      setTimeout(()=>resolve(-1),4500)
    }))
    assert(replay>=1950 && replay<2450, 'replay interval '+replay)
    console.log('Ink Stream replay interval',Math.round(replay),'ms')
    assert.equal(await p.locator('#hint').isVisible(),false)
    await go('print-folio')
    await p.locator('#play canvas').waitFor()
    await p.locator('[data-tab="source"]').click()
    assert((await p.locator('#panel').innerText()).includes('motion-print-folio'))
    await p.locator('[data-tab="prompt"]').click()
    assert((await p.locator('#panel').innerText()).includes('motion-print-folio'))
    const download=async selector=>{
      const [item]=await Promise.all([p.waitForEvent('download',{timeout:30000}),p.locator(selector).click()])
      const zip=await JSZip.loadAsync(fs.readFileSync(await item.path()),{checkCRC32:true})
      for (const file of ['LICENSE','NOTICES.txt','fonts/InterTight.ttf'])assert(zip.file(file))
      return zip
    }
    const one=await download('#download')
    assert(one.file('print-folio.js')&&one.file('prompt.txt')&&one.file('demo.html'))
    const bundle=await download('#download-all')
    const items=JSON.parse(await bundle.file('registry.json').async('string'))
    assert.equal(items.length,ids.size)
    for(const d of items){
      for(const file of [d.entry,d.demo,d.adapter,'components/'+d.slug+'/prompt.txt'])assert(bundle.file(file),file)
      const source=await bundle.file(d.entry).async('string')
      assert(!/media\/[\w.-]+\.(?:webp|mp3|wav|png|jpg)/.test(source),d.slug)
      new Function(source)
    }
    await p.goto(url+'#explore')
    await p.setViewportSize({width:375,height:780})
    await p.locator('#query').fill('gel switch')
    assert.equal(await p.locator('#gallery .tile').count(),1)
    await p.locator('[data-peek=gel-switch]').click()
    await p.locator('#sampleBox [role=switch]').click()
    await p.locator('#peekClose').click()
    await p.locator('[data-save=gel-switch]').click()
    await p.reload()
    assert.equal(await p.locator('[data-save=gel-switch]').getAttribute('aria-pressed'),'true')
    assert.deepEqual(errors,[])
    console.log('PASS desktop, mobile, pointer previews, media, receipt, map, preferences and downloads')
  } finally {await browser.close()}
}

'use strict'
const fs = require('node:fs')
const path = require('node:path')
const read = (file, encoding='utf8') => fs.readFileSync(path.join(__dirname, file), encoding)
const escape = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')

function build() {
  const groups = JSON.parse(read('manifest.json'))
  const nav = [], sheets = [], seen = new Set()
  for (const {letter, title, node, items} of groups) {
    if (!/^[A-Z]$/.test(letter) || !items.length) throw Error('Invalid section '+letter)
    const label = escape(title)
    nav.push(`<a href="#${letter}" aria-label="${letter} · ${label}"><b>${letter}</b><span>${label}</span></a>`)
    const tiles = items.map(({slug, title, zh, node}, i) => {
      if (!/^[a-z0-9-]+$/.test(slug) || seen.has(slug)) throw Error('Invalid or repeated item '+slug)
      seen.add(slug)
      const image = read('../thumbs/'+slug+'.webp', null)
      if (image.toString('ascii',0,4)!=='RIFF' || image.toString('ascii',8,12)!=='WEBP' || image.readUInt32LE(4)+8!==image.length) throw Error('Invalid image '+slug)
      const code = letter + String(i+1).padStart(2,'0')
      return `<a class="tile" id="${code}" href="./Motion-Kit-Studio.html#${slug}" data-node="${escape(node)}" aria-label="${code} ${escape(title)} · ${escape(zh)}，打开互动组件">
        <div class="art"><img width="800" height="500" alt="" draggable="false" src="data:image/webp;base64,${image.toString('base64')}"></div>
        <div data-label><p>${code}</p><p lang="en">${escape(title)}</p><p>${escape(zh)}</p></div>
      </a>`
    })
    sheets.push(`<section class="sheet" id="${letter}" aria-labelledby="title-${letter}" data-node="${escape(node)}">
      <h2 class="group" id="title-${letter}"><b>${letter}</b><span>${label}</span><small>${items.length}</small></h2>
      <div class="cards">${tiles.join('\n')}</div>
    </section>`)
  }
  const parts = {license:read('../NOTICES.txt'),
    font:read('../InterTight.ttf','base64'), content:sheets.join('\n'), nav:nav.join('')}
  const html = read('boards.tpl').replace(/\{\{(\w+)\}\}/g, (_,key)=>parts[key])

  console.log(groups.map(g=>g.letter+' '+g.items.length).join(' · '), '—', seen.size,'components,', Buffer.byteLength(html),'bytes')
  return html
}
if (require.main === module) fs.writeFileSync('Motion-Kit-Boards.html',build())
module.exports = build

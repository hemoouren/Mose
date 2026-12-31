;(() => {
  const tag = 'motion-city-ride'
  if (customElements.get(tag)) return
  const template = document.createElement('template')
  const lines = [
    'M54 148H94V102H160V126H228V80H292V58H330',
    'M54 148V102H126V80H194V102H260V80H292V58H330',
    'M54 148H126V170H194V126H260V102H292V58H330',
    'M54 148H94V126H160V102H228V58H330',
  ]
  const initialMarks = [
    { x: 54, y: 148, name: 'Aquatic Park', note: 'Start by the cable car.' },
    { x: 160, y: 126, name: 'North Beach', note: 'Coffee on the corner.' },
    { x: 292, y: 80, name: 'The waterfront', note: 'Look for the sea lions.' },
    { x: 330, y: 58, name: 'Pier 37', note: 'Walk out for the bay view.' },
  ]
  const stops = [
    [
      [160, 126, 'North Beach', 'Turn at the café.'],
      [292, 80, 'Waterfront', 'Stay on Bay Street.'],
    ],
    [
      [126, 80, 'Beach Station', 'Take the F line.'],
      [260, 102, 'Bay Station', 'Walk to the pier.'],
    ],
    [
      [126, 170, 'Chestnut Park', 'Follow the south trail.'],
      [260, 126, 'Bay Gardens', 'Cross the courtyard.'],
    ],
    [
      [94, 126, 'Bike share', 'Join the protected lane.'],
      [228, 58, 'Fisherman’s Wharf', 'Dock beside the bay.'],
    ],
  ]
  const streets =
    Array.from({ length: 14 }, (_, n) => 'M' + (28 + n * 33) + ' -8v260').join('') +
    Array.from({ length: 11 }, (_, n) => 'M-10 ' + (12 + n * 22) + 'h460').join('')
  // One continuous atlas, cropped in three local viewports so the folds share a seam.
  const atlas = `<svg class="atlas" aria-hidden="true" width="0" height="0">
  <defs>
    <pattern id="dots" width="3.25" height="3.25" patternUnits="userSpaceOnUse"><circle r=".92" cx="1.62" cy="1.62" fill="#5084b4"/></pattern>
    <pattern id="land" width="3.25" height="3.25" patternUnits="userSpaceOnUse"><circle r="1.12" cx="1.62" cy="1.62" fill="#adb6ba"/></pattern>
    <pattern id="trees" width="4" height="4" patternUnits="userSpaceOnUse"><circle r="1.48" cx="2" cy="2" fill="#6c9f78"/></pattern>
    <pattern id="twill" width="4" height="4" patternUnits="userSpaceOnUse">
      <path d="M0 0H2M2 2H4" stroke="#fff" opacity=".32" stroke-width="1.4"/>
      <path d="M1 0V2M3 2V4" stroke="#1d3840" opacity=".12" stroke-width="1"/>
    </pattern>
    <g id="city">
      <rect width="396" height="232" fill="#f9faf9"/>
      <rect width="396" height="232" fill="url(#land)"/>
      <path d="${streets}" stroke="white" stroke-width="4"/>
      <path d="M-6 148H396M-6 80H396M126 0V232M260 0V232M-16 192L202 80M224 232L345 12M327 102L403 168" stroke="#fdfefc" fill="none" stroke-width="7"/>
      <path d="M-6 148H396M-6 80H396M126 0V232M260 0V232M-16 192L202 80M224 232L345 12M327 102L403 168" stroke="#ced2d2" fill="none" stroke-width=".8"/>
      <g fill="url(#trees)" stroke="#fefefa" stroke-width="3">
        <path d="M-6 104H57V146H-6ZM95 172H157V215H95ZM160 149H191V167H160ZM296 172H326V215H296ZM354 126H396V148H376Z"/>
        <path d="M100 57H125V80H95V63Z"/>
        <path d="M229 104H258V125H229Z"/>
      </g>
      <g stroke="white" stroke-width="1.8" fill="none"><path d="M96 172L157 214M157 172L96 214M126 170V216M0 132L56 107M307 171Q293 197 326 213"/></g>
      <path d="M-10 -10H417V74H381L356 64L334 44L309 40H195L164 54H84L67 72H42L32 94L-8 100Z" fill="#dbeefa" stroke="white" stroke-width="6"/>
      <path d="M-10 -10H417V74H381L356 64L334 44L309 40H195L164 54H84L67 72H42L32 94L-8 100Z" fill="url(#dots)"/>
      <path d="M18 98V55M55 76V35M87 55V24M103 55V19M129 54V21M171 52V30M203 39V17M220 39V7M238 39V14M255 39V20M281 42V9M305 42L315 17M327 46L342 10M343 55L358 29M362 68L378 40M386 78L401 54" fill="none" stroke="white" stroke-width="10"/>
      <path d="M18 98V55M55 76V35M87 55V24M103 55V19M129 54V21M171 52V30M203 39V17M220 39V7M238 39V14M255 39V20M281 42V9M305 42L315 17M327 46L342 10M343 55L358 29M362 68L378 40M386 78L401 54" fill="none" stroke="url(#land)" stroke-width="6"/>
      <g font-size="9" font-weight="520" fill="#6a777d" stroke="white" stroke-width="2.6" paint-order="stroke">
        <text x="64" y="83">Beach St</text><text x="292" y="153">Bay St</text>
        <text x="34" y="195">Chestnut St</text><text x="177" y="198" transform="rotate(-90 177 198)">Taylor St</text>
        <text x="140" y="66">Fisherman’s Wharf</text>
        <text x="232" y="209" font-size="11">North Beach</text>
      </g>
      <g transform="translate(368 202)" fill="#172932"><g transform="translate(-9 -14) scale(.76)" stroke="currentColor"> <path d="M5.43 20.9a1 1 0 0 1-1.36-1.28l7-17a1 1 0 0 1 1.85 0l7 17a1 1 0 0 1-1.35 1.28l-5.28-2.5a3 3 0 0 0-2.58 0z" /> </g><text text-anchor="middle" y="16" font-size="10" font-weight="650">N</text></g>
      <rect width="396" height="232" fill="url(#twill)"/>
    </g>
    <path id="route" stroke-linejoin="round" stroke-linecap="round" fill="none" pathLength="1" d="${lines[0]}"/>
    <g id="itinerary">
      <use href="#city"/>
      <use href="#route" stroke="#fff" stroke-width="8"/>
      <use href="#route" stroke="#ff572b" stroke-width="4.5" class="ink"/>
      <circle class="traveler" fill="#ff572b" stroke="#fff" stroke-width="2" r="5" opacity="0"/>
    </g>
  </defs></svg>`
  const icon =
    '<svg aria-hidden="true" class="lucide lucide-map" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" /> <path d="M15 5.764v15" /> <path d="M9 3.236v15" /> </svg>'
  template.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
    :host{display:block;max-width:100%;width:min(100%,var(--card-width,396px));min-width:0;container-type:inline-size;color-scheme:light;color:#1e2427;font:450 16px/1.35 "Inter Tight",-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC",sans-serif;letter-spacing:0;-webkit-font-smoothing:antialiased;--ease:cubic-bezier(.22,.8,.24,1)}
    :host([hidden]),[hidden]{display:none!important}
    *,*:before,*:after{box-sizing:border-box}
    article{position:relative;isolation:isolate;user-select:none;-webkit-user-select:none;padding:0 0 2cqw}
    svg{display:block;flex:none}
    button{cursor:pointer;color:inherit;border:0;background:transparent;display:flex;align-items:center;justify-content:center;gap:2cqw;padding:0;margin:0;font:inherit;letter-spacing:0;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
    button:focus-visible{outline:2px solid #3869b8;outline-offset:2px}
    .atlas{position:absolute;overflow:hidden}
    .map{width:100%;aspect-ratio:396/232;position:relative;perspective:200cqw;perspective-origin:50% 70%;isolation:isolate}
    .paper{width:100%;height:100%;position:relative;transform-style:preserve-3d;transition:transform .66s var(--ease);transform-origin:50% 50%}
    .leaf{position:absolute;top:0;width:33.34%;height:100%;transform-style:preserve-3d}
    .face,.back{position:absolute;inset:0;border-radius:inherit;overflow:hidden;backface-visibility:hidden;background:#fff}
    .face svg{width:100%;height:100%}
    .leaf:before{content:"";position:absolute;inset:2% 2% 0;border-radius:6%;box-shadow:0 1.6cqw 2.4cqw #32445022,0 .4cqw .6cqw #23344712;transform:translateZ(-1px)}
    .face:after,.back:after{content:"";position:absolute;inset:0;pointer-events:none;border-radius:inherit;box-shadow:inset 0 0 0 .26cqw #777f8c33;background:var(--shade)}
    .l0{transform-origin:right center;left:0;border-radius:4cqw 0 0 4cqw;--shade:linear-gradient(90deg,#fff1 0%,#28334409 72%,#33485630 99.5%,#fff4);transition:transform .6s .24s var(--ease)}
    .l1{left:33.33%;--shade:linear-gradient(90deg,#fff9,#fff0 30%,#abc0c215 85%,#253e5020)}
    .l2{transform-origin:left center;left:66.66%;border-radius:0 4cqw 4cqw 0;--shade:linear-gradient(90deg,#fff9,#fff0 38%,#45585b04 89%,#fff2);transition:transform .6s var(--ease)}
    .back{transform:rotateY(180deg) translateZ(.3px);background:#eff2f0}
    .back:after{background:repeating-linear-gradient(90deg,#fff2 0 1px,transparent 1px 2px),repeating-linear-gradient(0deg,#2c303008 0 1px,transparent 1px 2px)}
    .back svg{width:100%;height:100%}
    .key{position:absolute;inset:0;color:#243034;padding:4cqw;display:flex;flex-direction:column;gap:1cqw;align-items:start;background:linear-gradient(#fdfdfc 40%,#ecf0ec);border-radius:inherit}
    .key b{font-size:6cqw;font-weight:600;line-height:1}
    .key span{font-size:3cqw;line-height:1.25}
    .key svg{margin-top:auto;height:25cqw;border-radius:2cqw}
    .closed .paper{transform:rotateZ(-5deg) scale(.95)}
    .closed .l0{transform:translateZ(1px) rotateY(180deg);transition-delay:0s}
    .closed .l2{transform:translateZ(3px) rotateY(-180deg);transition-delay:.24s}
    .pins{position:absolute;inset:0;opacity:1;transition:opacity .18s .57s}
    .closed .pins{opacity:0;pointer-events:none;transition-delay:0s}
    .spot{width:max(24px,9cqw);height:max(24px,9cqw);position:absolute;transform:translate(-50%,-50%);border-radius:100%;z-index:1}
    .spot i{height:5cqw;width:5cqw;display:grid;place-items:center;border:.68cqw solid #ffffff33;color:#fff;font-size:2.8cqw;font-weight:650;font-style:normal;border-radius:50%;background:#ff572b;box-shadow:0 .5cqw 1cqw #3c1e1233;transition:scale .32s var(--ease)}
    .spot:first-child i{background:#202628}
    .spot:nth-child(4) i{width:8cqw;height:8cqw;border-radius:50% 50% 50% .8cqw;transform:translateY(-5cqw) rotate(-45deg);transform-origin:center center}
    .spot:nth-child(4) i:before{content:"";width:2.6cqw;height:2.6cqw;background:white;border-radius:50%}
    .spot:is(:hover,:focus-visible,[aria-pressed=true]) i{scale:1.14}
    .spot[aria-pressed=true]{z-index:2}
    .note{position:absolute;z-index:5;padding:2.5cqw 3cqw;min-width:32cqw;max-width:50cqw;white-space:nowrap;border-radius:3cqw;box-shadow:0 1cqw 3cqw #2636411f,0 0 0 .3cqw #777f8c33;background:white;pointer-events:none;opacity:0;transition:opacity .18s,translate .25s var(--ease);translate:0 1cqw}
    .note.visible{opacity:1;translate:0 0}
    .note b,.note span{display:block;overflow:hidden;text-overflow:ellipsis}
    .note b{font-weight:560;font-size:3.6cqw}
    .note span{font-size:3.2cqw;color:#646c70}
    .unfold{position:absolute;inset:-2% 29%;z-index:6;cursor:zoom-in}
    footer{width:100%;margin-top:4cqw;padding:4cqw;background:white;border-radius:5cqw}
    header{display:flex;align-items:center;gap:2cqw;margin-bottom:3cqw}
    .name{font-weight:550;font-size:5cqw;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;min-width:0}
    output{margin-left:auto;display:flex;align-items:center;gap:1.5cqw;color:#535c62;white-space:nowrap;font-size:3.8cqw;font-variant-numeric:tabular-nums}
    output svg{width:4cqw;height:4cqw}
    .fold{padding:1.6cqw;border-radius:50%;background:#f0f2f3;width:9cqw;height:9cqw}
    .fold svg{width:5cqw;height:5cqw}
    .fold:hover{background:#e5e9eb}
    .closed .fold{background:#fdece6;color:#cb451b}
    nav{background:#f1f3f4;display:grid;grid-template-columns:repeat(3,1fr);border-radius:20cqw;position:relative;isolation:isolate;touch-action:pan-y;padding:1cqw}
    nav:before{content:'';position:absolute;left:1cqw;top:1cqw;bottom:1cqw;background:#202427;width:calc((100% - 2cqw)/3);border-radius:inherit;z-index:-1;transform:translateX(calc(100% * var(--mode,0)));transition:transform .42s cubic-bezier(.2,.86,.26,1.1)}
    nav button{min-height:max(36px,10cqw);border-radius:inherit;font-size:4cqw;color:#515b60;touch-action:pan-y;transition:color .2s,scale .25s}
    nav button svg{width:5cqw;height:5cqw;stroke-width:1.7}
    nav button[aria-pressed=true]{color:white}
    nav button:active,.fold:active{scale:.94}
    .spot{transition:left .48s var(--ease),top .48s var(--ease)}
    .spot i,.spot:nth-child(4) i{background:var(--tint,#236afa)}
    .spot:first-child i{background:#19202b}
    .fold{width:auto;height:auto;margin:3.6cqw auto 0;padding:2cqw 3.6cqw;border-radius:99px;font-size:3.4cqw;background:#ffffffed;color:#31353b;box-shadow:0 1px 4px #14192717}
    .fold svg{width:4cqw;height:4cqw}.fold:after{content:'Fold map'}.closed .fold:after{content:'Unfold map'}
    nav{grid-template-columns:repeat(4,1fr);border-radius:3cqw;background:#f2f2f3}
    nav:before{width:calc((100% - 2cqw)/4);background:white;box-shadow:0 1px 5px #1c203022;border-radius:2.2cqw}
    nav button{font-size:3.35cqw;gap:1.25cqw;color:#707378;min-height:10cqw}
    nav button svg{width:4.3cqw;height:4.3cqw}
    nav button[aria-pressed=true]{color:#141619;font-weight:600}
    nav button[aria-pressed=true] svg{animation:drive .6s both}
    nav button:nth-child(2)[aria-pressed=true] svg{animation-name:train}
    nav button:nth-child(3)[aria-pressed=true] path{animation:step .47s 2 alternate}
    nav button:nth-child(3)[aria-pressed=true] path:nth-child(even){animation-delay:.18s}
    nav button:nth-child(4)[aria-pressed=true] svg{animation-name:ride}
    @keyframes drive{0%{transform:translateX(-9px)}55%{transform:translateX(3px) rotate(-9deg)}}
    @keyframes train{0%{transform:scale(.5) translateY(-7px)}65%{transform:scale(1.1) translateY(1px)}}
    @keyframes step{50%{transform:translateY(-4px)}}
    @keyframes ride{40%{transform:rotate(-27deg) translateY(-2px)}}
    output{color:#17191c;overflow:hidden;font-size:4.35cqw;font-weight:540}
    @media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important}}
  </style>
  <article>
    ${atlas}
    <div class="map">
      <div class="paper">
      ${[0, 1, 2]
        .map(
          (i) => `<div class="leaf l${i}">
        <div class="face"><svg viewBox="${132 * i} 0 132 232" preserveAspectRatio="none" aria-hidden="true"><use href="#itinerary"/></svg></div>
        ${i === 1 ? '' : `<div class="back" aria-hidden="true"><div class="key"><b>San<br>Francisco</b><span>Bay route</span><svg viewBox="120 0 160 162"><use href="#itinerary"/></svg></div></div>`}
      </div>`,
        )
        .join('')}
      </div>
      <div class="pins">
        ${initialMarks.map((m, i) => `<button class="spot" type="button" aria-pressed="false" style="left:${(100 * m.x) / 396}%;top:${(100 * m.y) / 232}%"><i>${i === 3 ? '' : i + 1}</i></button>`).join('')}
        <div class="note" role="status"><b></b><span></span></div>
      </div>
      <button class="unfold" type="button" aria-label="Open map cover" hidden></button>
    </div>
    <footer>
      <header><b class="name"></b>
      <output><span></span></output>
      </header>
      <nav aria-label="Travel mode"><button type="button"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"> <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" /> <circle cx="7" cy="17" r="2" /> <path d="M9 17h6" /> <circle cx="17" cy="17" r="2" /> </svg>Drive</button><button type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round"> <path d="M8 3.1V7a4 4 0 0 0 8 0V3.1" /> <path d="m9 15-1-1" /> <path d="m15 15 1-1" /> <path d="M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z" /> <path d="m8 19-2 3" /> <path d="m16 19 2 3" /> </svg>Transit</button><button type="button"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"> <path d="M12 8v6" /> <path d="m16 21-.59-1.27A32.6 32.6 0 0 0 12 14a32.6 32.6 0 0 0-3.41 5.73L8 21" /> <path d="M5 6s3.5 2 7 2 7-2 7-2" /> <circle cx="12" cy="4" r="1" fill="currentColor" /> </svg>Walk</button><button type="button"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"> <path d="M12 17.5v-2.672a2 2 0 0 0-.586-1.414l-2.006-2.006a.5.5 0 0 1 .053-.754l3.116-2.337a.5.5 0 0 1 .716.123l1.113 1.67a2 2 0 0 0 1.664.89H17" /> <circle cx="16" cy="5" r="1" fill="currentColor" /> <circle cx="18.5" cy="17.5" r="3.5" /> <circle cx="5.5" cy="17.5" r="3.5" /> </svg>Bike</button></nav>
    </footer>
    <button class="fold" type="button" aria-label="Fold map" aria-expanded="true" title="Fold map">${icon}</button>
  </article>`

  customElements.define(
    tag,
    class extends HTMLElement {
      static observedAttributes = ['destination']
      constructor() {
        super()
        const root = this.attachShadow({ mode: 'open' })
        // Focus stays on the control during drag. Only keyboard navigation needs a ring.
        const keyboard = () => this.removeAttribute('data-mk-pointer')
        this.addEventListener(
          'pointerdown',
          () => {
            this.setAttribute('data-mk-pointer', '')
          },
          true,
        )
        this.addEventListener(
          'keydown',
          (event) => {
            if (/^(Tab|Arrow|Home|End|Page)/.test(event.key)) keyboard()
          },
          true,
        )
        this.addEventListener('blur', keyboard)
        root.append(template.content.cloneNode(true))
        const $ = (s) => root.querySelector(s)
        const reduced = matchMedia('(prefers-reduced-motion:reduce)')
        const emit = (name, detail) =>
          this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }))
        const marks = initialMarks.map((m) => ({ ...m }))
        const pins = Array.from(root.querySelectorAll('.spot')),
          note = $('.note')
        const nav = $('nav'),
          modes = Array.from(root.querySelectorAll('nav button'))
        const road = $('#route'),
          dot = $('.traveler'),
          ink = $('.ink')
        const fold = $('.fold'),
          unfold = $('.unfold')
        let selected = 0,
          shown = 0,
          drag,
          closed = false,
          latched = -1
        const minutes = [7, 16, 34, 12]
        const show = (i) => {
          pins.forEach((p, j) => p.setAttribute('aria-pressed', String(i === j)))
          note.classList.toggle('visible', i >= 0)
          if (i < 0) return
          const m = marks[i]
          $('.note b').textContent = i === 3 ? $('.name').textContent : m.name
          $('.note span').textContent = m.note
          note.style.top = (100 * m.y) / 232 + '%'
          note.style.left = i === 0 ? '3%' : i === 1 ? '22%' : 'auto'
          note.style.right = i > 1 ? '3%' : 'auto'
          note.style.transform = i > 1 ? 'translateY(5cqw)' : 'translateY(calc(-100% - 5cqw))'
        }
        this.sync = () => {
          const name = ($('.name').textContent = this.getAttribute('destination')?.trim() || 'Pier 37')
          pins.forEach((p, i) =>
            p.setAttribute('aria-label', (i === 3 ? name : marks[i].name) + '. ' + marks[i].note),
          )
          if (latched === 3) show(3)
        }
        pins.forEach((p, i) => {
          p.onpointerenter = (e) => {
            if (e.pointerType === 'mouse') show(i)
          }
          p.onpointerleave = () => show(latched)
          p.onfocus = () => {
            if (p.matches(':focus-visible')) show(i)
          }
          p.onblur = () => {
            latched = -1
            show(-1)
          }
          p.onclick = () => {
            latched = latched === i ? -1 : i
            show(latched)
          }
        })
        $('.pins').onclick = (e) => {
          if (e.target === $('.pins')) {
            latched = -1
            show(-1)
          }
        }
        $('article').onkeydown = (e) => {
          if (e.key === 'Escape' && !closed) {
            latched = -1
            show(-1)
          }
        }
        const setClosed = (value) => {
          if (closed === value) return
          closed = value
          latched = -1
          show(-1)
          $('.pins').inert = closed
          $('article').classList.toggle('closed', closed)
          fold.setAttribute('aria-expanded', String(!closed))
          fold.setAttribute('aria-label', (fold.title = closed ? 'Unfold map' : 'Fold map'))
          unfold.hidden = !closed
          emit('map-fold', { folded: closed })
        }
        fold.onclick = () => setClosed(!closed)
        unfold.onclick = () => {
          setClosed(false)
          fold.focus({ preventScroll: true })
        }
        const draw = (i) => {
          cancelAnimationFrame(this.frame)
          road.setAttribute('d', lines[i])
          dot.style.opacity = '0'
          const dash = ['1', '.145 .018', '.001 .023', '1'][i]
          const tint = ['#226aff', '#8258e7', '#ef662d', '#079c77'][i]
          ink.style.stroke = dot.style.fill = tint
          $('article').style.setProperty('--tint', tint)
          ink.style.strokeDasharray = dash
          for (const j of [1, 2]) {
            const [x, y, name, note] = stops[i][j - 1]
            Object.assign(marks[j], { x, y, name, note })
            pins[j].style.left = x / 3.96 + '%'
            pins[j].style.top = y / 2.32 + '%'
          }
          latched = -1
          show(-1)
          this.sync()
          ink.style.strokeDashoffset = '0'
          if (reduced.matches || !this.isConnected) return
          const length = road.getTotalLength(),
            start = performance.now()
          const paint = (t) => {
            const p = Math.max(0, Math.min(1, (t - start) / 680))
            const u = p * p * (3 - 2 * p)
            const pt = road.getPointAtLength(length * u)
            ink.style.strokeDasharray =
              u >= 1
                ? dash
                : ([0, 3].includes(i)
                    ? u + ' 1'
                    : Array(Math.floor(u / (i === 1 ? 0.163 : 0.024)))
                        .fill(dash)
                        .join(' ') + ' 0 1'
                  ).trim()
            dot.setAttribute('cx', pt.x)
            dot.setAttribute('cy', pt.y)
            dot.style.opacity = String(Math.min(1, u * 16, (1 - u) * 12))
            if (p < 1 && this.isConnected && !reduced.matches) this.frame = requestAnimationFrame(paint)
            else {
              ink.style.strokeDashoffset = '0'
              dot.style.opacity = '0'
            }
          }
          paint(start)
          pins[3].getAnimations().forEach((a) => a.cancel())
          pins[3].animate([{ translate: '0 0' }, { translate: '0 -6px' }, { translate: '0 0' }], {
            delay: 510,
            duration: 320,
          })
          $('output span').animate(
            [
              { opacity: 0.25, translate: '0 95%', filter: 'blur(3px)' },
              { opacity: 1, translate: '0 0' },
            ],
            { duration: 400 },
          )
        }
        const pick = (i, commit = false, initial = false) => {
          if (shown !== i || initial) {
            shown = i
            modes.forEach((b, j) => b.setAttribute('aria-pressed', String(j === i)))
            nav.style.setProperty('--mode', i)
            $('output span').textContent = minutes[i] + ' min'
            draw(i)
          }
          if (commit) {
            selected = i
            setClosed(false)
            emit('route-change', {
              destination: $('.name').textContent,
              mode: modes[i].textContent.trim(),
              minutes: minutes[i],
            })
          }
        }
        const at = (e) => {
          const box = nav.getBoundingClientRect()
          return Math.max(0, Math.min(3, Math.floor(((e.clientX - box.left) * 4) / box.width)))
        }
        nav.onpointerdown = (e) => {
          if (!e.isPrimary || e.button !== 0) return
          drag = e.pointerId
          nav.setPointerCapture(drag)
          pick(at(e))
        }
        nav.onpointermove = (e) => {
          if (drag === e.pointerId) pick(at(e))
        }
        nav.onpointerup = (e) => {
          if (drag === e.pointerId) {
            drag = undefined
            pick(at(e), true)
          }
        }
        nav.onlostpointercapture = nav.onpointercancel = (e) => {
          if (drag === e.pointerId) {
            drag = undefined
            pick(selected)
          }
        }
        modes.forEach((b, i) => {
          b.onclick = (e) => {
            if (!e.detail) pick(i, true)
          }
          b.onkeydown = (e) => {
            const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -1, ArrowDown: 1 }[e.key]
            if (!step) return
            e.preventDefault()
            const next = (i + step + 4) % 4
            modes[next].focus({ preventScroll: true })
            pick(next, true)
          }
        })
        this.finish = () => {
          cancelAnimationFrame(this.frame)
          ink.style.strokeDashoffset = '0'
          dot.style.opacity = '0'
          drag = undefined
          pick(selected)
        }
        pick(0, false, true)
      }
      connectedCallback() {
        this.sync()
      }
      disconnectedCallback() {
        this.finish()
      }
      attributeChangedCallback() {
        this.sync()
      }
    },
  )
})()

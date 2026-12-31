// Mose · prompt-console · Lucide (ISC)
;(() => {
  const tag = 'motion-prompt-console'
  if (customElements.get(tag)) return
  const styles = [
    ['Studio', 'softbox light, seamless backdrop, crisp edges'],
    ['Analog', '35mm film, silver grain, golden hour'],
    ['Dreamy', 'diffused bloom, pearlescent haze, pastel light'],
    ['Editorial', 'high fashion editorial, clean art direction'],
    ['Cinematic', 'cinematic still, deep contrast, rim lighting'],
    ['Macro', 'macro lens, fine textures, shallow depth of field'],
    ['Noir', 'black and white film, low-key lighting'],
    ['Natural', 'soft window light, understated colours'],
    ['Minimal', 'minimal composition, quiet negative space'],
    ['Surreal', 'surreal juxtaposition, impossible scale'],
    ['Silk', 'silky highlights, soft iridescent reflections'],
    ['Vintage', 'faded pigment, printed halftone grain'],
  ]
  customElements.define(
    tag,
    class extends HTMLElement {
      static observedAttributes = ['subject']
      attributeChangedCallback() {
        if (this.isConnected) this.connectedCallback()
      }
      disconnectedCallback() {
        this.stop?.()
      }
      connectedCallback() {
        this.stop?.()
        const root = this.shadowRoot || this.attachShadow({ mode: 'open' })
        root.innerHTML = `<style>
  :host{width:min(100%,372px);display:block;container-type:inline-size;font:440 14px/1.32 "Inter Tight",system-ui,sans-serif;color-scheme:dark}
  *{box-sizing:border-box}button,input{border:none;padding:0;font:inherit;background:none;color:inherit;min-width:0}
  button{cursor:pointer}button:focus-visible,input:focus-visible,.wheel:focus-visible{outline:2px solid #377efe;outline-offset:-2px}
  main{background:#101010;color:#fafafa;border-radius:7cqw;display:grid;gap:1.75cqw;padding:5.4cqw 4.1cqw 4cqw;box-shadow:inset 0 1px 1px #fff3,0 3cqw 7cqw -5cqw #0005}
  header{text-align:center;font-size:4.22cqw;font-weight:550;line-height:1.3;padding-bottom:2.8cqw}
  section,label{border-radius:3.4cqw;overflow:hidden;background:#212122}
  .row{display:flex;align-items:center;width:100%;height:12.6cqw;padding-inline:3.5cqw;gap:2cqw;color:#a8a8ac;font-size:3.55cqw;white-space:nowrap}
  .row input,.row span{color:white;flex:1;text-align:right;overflow:hidden;text-overflow:ellipsis}
  .row svg{width:4cqw;height:4cqw;stroke-width:1.7}
  .row:hover{background:#ffffff04}
  .wrap{display:grid;grid-template-rows:0fr;transition:grid-template-rows .46s cubic-bezier(.22,.8,.18,1)}
  .wrap.on{grid-template-rows:1fr}
  .clip{overflow:hidden;min-height:0}
  .wheel{background:#181819;border-radius:2.6cqw;margin:0 1.15cqw 1.15cqw;height:56cqw;position:relative;mask-image:linear-gradient(transparent,#000 23% 77%,transparent);user-select:none;touch-action:none;cursor:grab}
  .wheel:active{cursor:grabbing}
  .wheel button{position:absolute;top:calc(50% - 4.25cqw);left:60%;height:8.5cqw;display:flex;align-items:center;gap:1.45cqw;font-size:3.6cqw;transform-origin:-36cqw 50%;color:#f3f3f3;will-change:transform}
  i{width:3.25cqw;aspect-ratio:1;border:1.2px solid #327bfa;border-radius:50%;display:grid;place-items:center;font-style:normal;color:white;line-height:1;font-size:2.4cqw}
  button[aria-pressed=true] i{background:#1464ff}
  .wheel .chosen{left:auto;right:60%;transform-origin:calc(100% + 36cqw) 50%;justify-content:end;color:white}
  .wheel button:hover{color:#7cacff}
  nav{display:flex;justify-content:center;gap:1cqw;padding:0 1cqw 1.6cqw}
  nav button{padding:2cqw 3.7cqw;background:#151515;border-radius:2cqw;font-size:3.35cqw}
  nav [aria-pressed=true]{background:#2263fd}
  footer{display:flex;align-items:center;justify-content:space-between;margin-top:3.3cqw}
  footer button{font-size:3.6cqw;padding:2.85cqw 2.8cqw;color:#a3a3a7}
  .build{background:#125df8;border-radius:99px;padding-inline:5.4cqw;color:#fff;font-weight:480}
  .build:disabled{opacity:.42;cursor:default}
  output{margin-top:2cqw;padding:3cqw 4cqw;background:#1c1c1c;border-radius:3cqw;color:#d8d8dc;line-height:1.5;overflow-wrap:anywhere;user-select:all}
  @media(prefers-reduced-motion:reduce){*{transition:none!important}}
  </style><main>
  <header>Image prompt</header>
  <label class="row"><svg aria-hidden="true" class="lucide lucide-scan" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M3 7V5a2 2 0 0 1 2-2h2" /> <path d="M17 3h2a2 2 0 0 1 2 2v2" /> <path d="M21 17v2a2 2 0 0 1-2 2h-2" /> <path d="M7 21H5a2 2 0 0 1-2-2v-2" /> </svg> Subject<input aria-label="Subject" placeholder="Subject" maxlength="180"></label>
  <section><button class="row style" aria-expanded="true"><svg aria-hidden="true" class="lucide lucide-audio-lines" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M2 10v3" /> <path d="M6 6v11" /> <path d="M10 3v18" /> <path d="M14 8v7" /> <path d="M18 5v13" /> <path d="M22 10v3" /> </svg> Styles<span></span></button><div class="wrap on"><div class="clip"><div class="wheel" tabindex="0" role="group" aria-label="Choose up to three styles. Scroll or drag to browse."></div></div></div></section>
  <section><button class="row ratio" aria-expanded="false"><svg aria-hidden="true" class="lucide lucide-proportions" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="20" height="16" x="2" y="4" rx="2" /> <path d="M12 9v11" /> <path d="M2 9h13a2 2 0 0 1 2 2v9" /> </svg> Aspect ratio<span>1:1</span></button><div class="wrap" inert><div class="clip"><nav>${['1:1', '3:2', '9:16', '16:9'].map((v, i) => '<button aria-pressed="' + (i === 0) + '">' + v + '</button>').join('')}</nav></div></div></section>
  <footer><button class="reset">Reset all</button><button class="build">Build prompt</button></footer><output hidden></output></main>`
        const $ = (s) => root.querySelector(s),
          all = (s) => [...root.querySelectorAll(s)],
          el = $('.wheel'),
          input = $('input'),
          out = $('output')
        const initial = this.getAttribute('subject')?.trim() || 'A silver chair'
        const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches
        let selected = [0],
          ratio = '1:1',
          value = 2,
          target = 2,
          raf,
          start,
          suppress = false,
          previous = 0
        input.value = initial
        function reset() {
          out.hidden = true
          $('.build').disabled = !input.value.trim() || !selected.length
        }
        input.oninput = reset
        function expand(b, yes) {
          b.setAttribute('aria-expanded', yes)
          b.nextElementSibling.classList.toggle('on', yes)
          b.nextElementSibling.inert = !yes
        }
        all('button.row').forEach(
          (b) => (b.onclick = () => expand(b, b.getAttribute('aria-expanded') !== 'true')),
        )
        const buttons = styles.map(([text], i) => {
          const b = document.createElement('button')
          b.innerHTML = '<i aria-hidden="true"></i>' + text
          b.onclick = (e) => {
            if (!suppress || !e.detail) choose(i)
          }
          b.onfocus = (e) => {
            if (b.matches(':focus-visible')) aim(i + 12 * Math.round((value - i) / 12))
          }
          el.append(b)
          return b
        })
        function choose(i) {
          selected = selected.includes(i) ? selected.filter((k) => k !== i) : [...selected.slice(-2), i]
          update()
        }
        function update() {
          $('.style span').textContent = selected.length
            ? selected.map((i) => styles[i][0]).join(', ')
            : 'Select styles'
          buttons.forEach((b, i) => {
            const yes = selected.includes(i)
            b.setAttribute('aria-pressed', yes)
            b.firstChild.textContent = yes ? '✓' : ''
          })
          all('.chosen').forEach((e) => e.remove())
          selected.forEach((id, j) => {
            const b = document.createElement('button')
            b.textContent = styles[id][0]
            b.className = 'chosen'
            b.setAttribute('aria-label', 'Remove ' + b.textContent)
            b.style.transform = 'rotate(' + (selected.length - 1 - 2 * j) * 7 + 'deg)'
            b.onclick = () => choose(id)
            el.append(b)
            if (!reduced)
              b.animate(
                [
                  { opacity: 0, translate: '8px 0', filter: 'blur(3px)' },
                  { opacity: 1, translate: '0', filter: 'blur(0)' },
                ],
                { duration: 400, easing: 'ease-out' },
              )
          })
          reset()
        }
        function paint() {
          buttons.forEach((b, i) => {
            const d = ((((i - value + 6) % 12) + 12) % 12) - 6
            b.style.transform = 'rotate(' + d * 13.75 + 'deg)'
            b.style.visibility = Math.abs(d) < 3.9 ? 'visible' : 'hidden'
          })
        }
        function tick(t) {
          raf = 0
          value +=
            (target - value) * (reduced ? 1 : 1 - Math.exp(-Math.min(36, t - previous || 16) * 0.018))
          previous = t
          if (Math.abs(target - value) > 0.002) raf = requestAnimationFrame(tick)
          else value = target
          paint()
        }
        function aim(v) {
          target = v
          if (!raf) raf = requestAnimationFrame(tick)
        }
        el.onwheel = (e) => {
          e.preventDefault()
          aim(target + Math.max(-2, Math.min(2, e.deltaY * (e.deltaMode ? 0.75 : 0.02))))
        }
        el.onkeydown = (e) => {
          const d = { ArrowUp: -1, ArrowDown: 1 }[e.key]
          if (d) {
            e.preventDefault()
            aim(Math.round(target) + d)
            buttons[((Math.round(target) % 12) + 12) % 12].focus({ preventScroll: true })
          }
          if (e.target === el && [' ', 'Enter'].includes(e.key)) {
            e.preventDefault()
            choose(((Math.round(target) % 12) + 12) % 12)
          }
        }
        el.onpointerdown = (e) => {
          if (!e.isPrimary) return
          suppress = false
          start = { id: e.pointerId, y: e.clientY, v: value, size: el.getBoundingClientRect().height }
        }
        el.onpointermove = (e) => {
          if (start?.id !== e.pointerId) return
          const d = start.y - e.clientY
          if (Math.abs(d) > 4) {
            suppress = true
            el.setPointerCapture(e.pointerId)
          }
          if (suppress) aim(start.v + (6.5 * d) / start.size)
        }
        el.onlostpointercapture =
          el.onpointerup =
          el.onpointercancel =
            (e) => {
              if (start?.id === e.pointerId) {
                start = null
                if (suppress) aim(Math.round(target))
              }
            }
        el.onpointerleave = () => {
          if (!suppress) start = null
        }
        function aspect(v) {
          ratio = v
          $('.ratio span').textContent = v
          all('nav button').forEach((b) => b.setAttribute('aria-pressed', b.textContent === v))
          reset()
        }
        all('nav button').forEach(
          (b) =>
            (b.onclick = () => {
              aspect(b.textContent)
              expand($('.ratio'), false)
              $('.ratio').focus({ preventScroll: true })
            }),
        )
        $('.reset').onclick = () => {
          input.value = initial
          selected = [0]
          aspect('1:1')
          aim(2)
          update()
          expand($('.style'), true)
          expand($('.ratio'), false)
        }
        $('.build').onclick = () => {
          const subject = input.value.trim(),
            style = selected.map((i) => styles[i][0]).join(', ')
          const prompt = [subject, ...selected.map((i) => styles[i][1]), 'aspect ratio ' + ratio].join(
            ', ',
          )
          out.hidden = false
          out.textContent = prompt
          expand($('.style'), false)
          expand($('.ratio'), false)
          this.dispatchEvent(
            new CustomEvent('prompt-build', {
              bubbles: true,
              composed: true,
              detail: { subject, style, ratio, prompt },
            }),
          )
        }
        this.stop = () => cancelAnimationFrame(raf)
        update()
        paint()
      }
    },
  )
})()

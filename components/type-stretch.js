// Mose · type-stretch
;(() => {
  const tag = 'motion-type-stretch'
  if (customElements.get(tag)) return
  customElements.define(
    tag,
    class extends HTMLElement {
      disconnectedCallback() {
        this.cleanup?.()
      }
      connectedCallback() {
        this.cleanup?.()
        const root = this.shadowRoot || this.attachShadow({ mode: 'open' })
        const $ = (s) => root.querySelector(s)
        const emit = (value) =>
          this.dispatchEvent(new CustomEvent('change', { detail: { value }, bubbles: true, composed: true }))
        const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v))
        const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches
        const cleanup = []
        this.cleanup = () => cleanup.splice(0).forEach((fn) => fn())
        function mount(css, html) {
          root.innerHTML =
            '<style>:host{display:block;max-width:100%;color:#18191e;font:500 14px/1.35 Inter,system-ui,sans-serif;container-type:inline-size;-webkit-tap-highlight-color:transparent}*{box-sizing:border-box}button,input{font:inherit;color:inherit;min-width:0}button{display:grid;place-items:center;cursor:pointer;border:0;background:none;padding:0;user-select:none}button:focus-visible{outline:2px solid #5883ff;outline-offset:3px}svg{width:20px;height:20px;display:block;pointer-events:none}button[hidden],[hidden]{display:none!important}img{user-select:none;-webkit-user-drag:none}' +
            css +
            '@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}</style>' +
            html
        }
        mount(
          `

:host{width:346px;perspective:1050px}
main{--outer:20.7cqw;--rim:2.9cqw;--inside:calc(var(--outer) - var(--rim));position:relative;padding:var(--rim);border-radius:var(--outer);color:#333333;background:linear-gradient(127deg,#fbfbfb,#f2f2f2 65%,#e5e5e5);box-shadow:0 3.6cqw 6cqw -3cqw #33333338,0 1cqw 1.5cqw #33333317,inset 0 .35cqw .3cqw white,inset .23cqw 0 .4cqw #fff,inset -.17cqw -.34cqw .44cqw #c3c4c5;transition:transform .4s cubic-bezier(.23,.81,.26,1)}
.display{position:relative;isolation:isolate;overflow:hidden;aspect-ratio:1.692;border-radius:var(--inside) var(--inside) 4.5cqw 4.5cqw;background:#e5e5e7;box-shadow:0 1px 1px #fff,0 -1px 1px #b1b1b1}
.display:after{content:"";pointer-events:none;position:absolute;inset:0;border-radius:inherit;background:linear-gradient(140deg,#fff1,transparent 38%);box-shadow:inset 0 0 0 1px #08080955,inset 0 .5cqw .9cqw #0003}
.load{width:100%;height:100%;overflow:hidden;display:block;color:white}
.load:focus-visible{outline-offset:-3px;border-radius:inherit}
img,video{width:100%;height:100%;display:block;object-fit:cover}
video:not([hidden]){object-fit:contain;background:#333333}
.caption{position:absolute;bottom:0;left:0;width:100%;padding:10cqw 6cqw 2cqw;background:linear-gradient(transparent,#090909b3);opacity:0;transition:opacity .32s;pointer-events:none}
.display:hover .caption,.display:focus-within .caption,.trouble .caption{opacity:1}
strong{display:block;white-space:nowrap;text-overflow:ellipsis;overflow:hidden;font-size:clamp(10px,3.4cqw,14px);font-weight:500;text-align:left;text-shadow:0 1px 2px #0005}
input[type=range]{appearance:none;cursor:pointer;height:18px;width:100%;margin:0;display:block;pointer-events:auto;background:linear-gradient(90deg,white var(--pos,0%),#ffffff45 0) center/100% 2px no-repeat}
input::-webkit-slider-thumb{appearance:none;width:8px;height:8px;border-radius:50%;background:white}
input::-moz-range-thumb{border:0;width:8px;height:8px;border-radius:50%;background:white}
.grille{height:6.8cqw;margin:2.7cqw auto;width:87cqw;background:radial-gradient(circle,#969898 .38cqw,transparent .48cqw) center/1.36cqw 1.36cqw;filter:drop-shadow(0 .28cqw 0 #fff)}
footer{display:flex;gap:.66cqw;padding:.74cqw;border-radius:2.5cqw 2.5cqw var(--inside) var(--inside);height:23.6cqw;background:#c7c8cb;box-shadow:0 1px 1px white,inset 0 2px 3px #33333345}
footer button{flex:1;min-width:0;background:linear-gradient(160deg,#fff,#ebeced);border-radius:2.05cqw;box-shadow:inset .32cqw .48cqw .68cqw #ffffffcd,inset -.2cqw -.35cqw .4cqw #33333314,0 .23cqw .65cqw #3333332a;transition:transform .23s cubic-bezier(.14,.75,.22,1.4),box-shadow .18s,background .15s}
footer button:first-child{border-bottom-left-radius:calc(var(--inside) - .74cqw)}
footer button:last-child{border-bottom-right-radius:calc(var(--inside) - .74cqw)}
footer button:hover{background:#fff}
footer button:active{transform:scale(.97) translateY(.5cqw);background:#e2e2e2;box-shadow:inset 0 .65cqw 1cqw #3333332c}
footer svg{width:7.4cqw;height:7.4cqw;fill:currentColor;color:#333333;filter:drop-shadow(0 .2cqw .18cqw #fff)}
footer button:first-child svg{translate:.6cqw 0}
footer button:last-child svg{translate:-.6cqw 0}
@media(hover:none){.display:focus-within .caption,.display:hover .caption{opacity:1}}
`,
          `<main><div class="display"><button class="load" aria-label="选择本地音频或视频" title="选择本地音频或视频"><img alt=""><video playsinline preload="auto" hidden></video></button><div class="caption"><strong></strong><input type="range" max="1000" value="0" aria-label="播放进度"></div><input hidden type="file" multiple accept="audio/*,video/*"></div><div class="grille"></div><footer><button aria-label="上一首"><svg aria-hidden="true" class="lucide lucide-skip-back" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z" /> <path d="M3 20V4" /> </svg></button><button class="play" aria-label="播放"><svg aria-hidden="true" class="lucide lucide-play" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" /> </svg></button><button aria-label="下一首"><svg aria-hidden="true" class="lucide lucide-skip-forward" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M21 4v16" /> <path d="M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z" /> </svg></button></footer></main>`,
        )
        const covers = ['media/coast.webp', 'media/flower.webp', 'media/mono.webp', 'media/alpine.webp']
        const reels=['media/dusk-0.mp4','media/dusk-1.mp4','media/dusk-2.mp4']
        let tracks = ['Daybreak', 'Violet Hour', 'Last Light'].map((name,i) => ({ name,url:reels[i],video:true,builtin:true })),
          index = 0
        const media = $('video'),
          progress = $('input[type=range]'),
          files = $('input[type=file]')

        const main = $('main')
        const photo = $('img')
        const caption = $('strong')
        let playing=false
        function state() {
          $('.play').innerHTML = !playing
            ? '<svg aria-hidden="true" class="lucide lucide-play" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" /> </svg>'
            : '<svg aria-hidden="true" class="lucide lucide-pause" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect x="14" y="3" width="5" height="18" rx="1" /> <rect x="5" y="3" width="5" height="18" rx="1" /> </svg>'
          $('.play').ariaLabel = !playing ? '播放' : '暂停'
          main.classList.toggle('running', playing)
          emit({ index, playing })
        }
        function position(fraction) {
          progress.value = clamp(fraction) * 1000
          progress.style.setProperty('--pos', progress.value / 10 + '%')
        }
        function load() {
          const t = tracks[index]
          main.classList.remove('trouble')
          media.hidden = !t.video
          photo.hidden = !!t.video
          photo.src = covers[index % 4]
          caption.textContent = t.name
          media.src = t.url
          media.style.objectFit=t.builtin?'cover':'contain'
          position(0)
        }
        const play=()=>{
          media.play().catch(err=>{
            if(err.name==='AbortError'||!this.isConnected)return
            caption.textContent='文件无法播放，点击屏幕重新选择'
            main.classList.add('trouble')
            pause()
          })
        }
        function pause() {
          playing = false
          if (!media.paused) media.pause()
          state()
        }
        function skip(dir, auto = false) {
          const resume = auto || playing
          media.pause()
          index = (index + dir + tracks.length) % tracks.length
          load()
          if (resume) play()
          else state()
        }
        $('.load').onclick = () => files.click()
        const release = () =>
          tracks.forEach((t) => {
            if (!t.builtin) URL.revokeObjectURL(t.url)
          })
        files.onchange = () => {
          if (!files.files.length) return
          pause()
          release()
          tracks = Array.from(files.files, (f) => ({
            name: f.name.replace(/\.[^.]+$/, ''),
            url: URL.createObjectURL(f),
            video: f.type.startsWith('video/'),
          }))
          files.value = ''
          index = 0
          load()
          play()
        }
        $('footer button:first-child').onclick = () => skip(-1)
        $('footer button:last-child').onclick = () => skip(1)
        $('.play').onclick = () => (playing ? pause() : play())
        progress.oninput = () => {
          const ratio = progress.value / 1000
          if (Number.isFinite(media.duration)) media.currentTime=media.duration*ratio
          position(ratio)
        }
        media.onplay = media.onpause = () => {
          if (playing === !media.paused) return
          playing = !media.paused
          state()
        }
        media.onended = () => skip(1, true)
        media.ontimeupdate = () => position(media.currentTime / media.duration || 0)
        if (!reduce) {
          main.onpointermove = (e) => {
            if (e.pointerType !== 'mouse') return
            const r = this.getBoundingClientRect()
            main.style.transform =
              'rotateX(' +
              (0.5 - (e.clientY - r.top) / r.height) * 6 +
              'deg) rotateY(' +
              ((e.clientX - r.left) / r.width - 0.5) * 8 +
              'deg)'
          }
          main.onpointerleave = () => (main.style.transform = '')
        }
        const io = new IntersectionObserver(([e]) => {
          if (!e.isIntersecting && playing) pause()
        })
        io.observe(this)
        load()
        cleanup.push(() => {
          io.disconnect()
          media.onplay = media.onpause = media.onended = media.ontimeupdate = null
          media.pause()
          media.removeAttribute('src')
          media.load()
          release()
        })
      }
    },
  )
})()

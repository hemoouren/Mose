// Mose · Tide Silk · Lucide (ISC), Simple Icons (CC0), Lobe Icons (MIT) where used
;(() => {
  const tag = 'motion-tide-silk'
  if (customElements.get(tag)) return
  customElements.define(
    tag,
    class extends HTMLElement {
      disconnectedCallback() {
        this.dispose?.()
      }
      connectedCallback() {
        this.dispose?.()
        const root = this.shadowRoot || this.attachShadow({ mode: 'open' })
        root.innerHTML =
          '<style>:host{width:min(100%,500px)}:host{display:block;container-type:inline-size;color:#191a1e;color-scheme:light;font:500 15px/1.32 \'Inter Tight\',system-ui,sans-serif;letter-spacing:-.01em;--ease:cubic-bezier(.18,.78,.21,1);--pop:cubic-bezier(.18,1.37,.31,1);-webkit-tap-highlight-color:transparent}\n*,:before,:after{box-sizing:border-box}\n[hidden]{display:none!important}\nbutton,a,input{cursor:pointer;font:inherit;color:inherit;touch-action:manipulation}\nbutton,a{border:0;padding:0;background:none;transition:scale .28s var(--pop),background .24s;text-decoration:none}\nbutton:active{scale:.94}button:focus-visible,a:focus-visible{outline:2px solid #77b0ff;outline-offset:3px}\nbutton>*{pointer-events:none}img,svg{display:block;pointer-events:none;user-select:none}img{width:100%;height:100%;object-fit:cover}svg{width:1.3em;height:1.3em}\nmain{position:relative;display:grid;place-items:center;user-select:none;isolation:isolate}\n.row,.key,nav{display:flex;align-items:center;justify-content:center;gap:2.2cqw}\n.key,nav button{display:inline-flex;align-items:center;justify-content:center;gap:.45em;padding:.72em 1.1em;background:linear-gradient(#fff,#efefef);color:#24252a;border-radius:99px;box-shadow:0 2px 3px #12132321,0 0 0 1px #0a103011,inset 0 1px 1px white,inset 0 -2px 2px #0001}\n.card{border-radius:5cqw;box-shadow:0 14px 24px -14px #1e253535,0 2px 5px #1617290a,inset 0 0 0 1px #69718424;background:white;overflow:hidden}\nsmall{font-size:.8em;opacity:.62}\nh2,p{margin:0}h2{font-weight:550;line-height:1.1;letter-spacing:-.04em}\n@keyframes reveal{from{opacity:0;filter:blur(6px);transform:translateY(9px) scale(.95)}}\n@keyframes spin{to{rotate:360deg}}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important}}main{height:65cqw;border-radius:5cqw;overflow:hidden;background:#141418;color:white}canvas,.fill{position:absolute;inset:0;width:100%;height:100%}main>nav{position:absolute;bottom:5cqw}nav button{font-size:3.3cqw;font-weight:550}main{background:#f7f6f1;color:#191924}section{display:flex;gap:5cqw;align-items:center;justify-content:center;position:absolute;top:14cqw;width:100%}.folder{position:relative;width:21cqw;display:grid;place-items:center;font-size:3cqw;transition:scale .4s var(--pop);color:#3d414e}.folder>svg{width:21cqw;height:21cqw;fill:var(--tone);color:var(--tone);filter:drop-shadow(0 4px 4px #19246f22);stroke-width:.6}.folder div{position:absolute;display:flex;top:2cqw;gap:.4cqw;transition:transform .45s var(--pop)}.folder div svg{width:6cqw;height:6cqw;padding:.8cqw;background:white;border-radius:1cqw;box-shadow:0 2px 4px #0001}.folder:is(:hover,:focus-visible) div{transform:translateY(-7cqw)}.folder div :first-child{rotate:-18deg}.folder div :last-child{rotate:18deg}.bin{position:absolute;bottom:4cqw;font-size:3.3cqw}.bin.hot{background:#ff7257;color:white;scale:1.2}canvas{pointer-events:none}.folder div{top:0}.folder div svg{color:#171822;background:white;padding:1cqw;box-shadow:0 2px 5px #10143a21}.folder span{transition:opacity .2s ease,translate .26s var(--ease)}.folder.grabbing span{opacity:0;translate:0 -1.3cqw}.folder.grabbing div{transform:translateY(-5.2cqw)}.folder.grabbing{scale:1.08;cursor:grabbing}main{background:transparent!important;border-radius:0!important;overflow:visible!important}.folder{height:21cqw;isolation:isolate}.folder>svg{visibility:hidden}.folder::before,.folder::after{content:"";position:absolute;left:0;background:var(--tone);pointer-events:none}.folder::before{top:2.4cqw;width:9cqw;height:4cqw;border-radius:1.2cqw 1.2cqw 0 0;z-index:1;filter:brightness(.9)}.folder::after{top:4cqw;width:21cqw;height:15cqw;border-radius:1.3cqw;background:linear-gradient(155deg,color-mix(in srgb,var(--tone),white 14%),var(--tone));box-shadow:0 4px 8px #191e3030,0 1px 2px #191e3020;z-index:3}.folder span{position:absolute;z-index:4;left:2cqw;top:8cqw;color:white;font-size:1.6cqw;text-align:left}.folder div{left:50%;top:2.3cqw;z-index:2;gap:.25cqw;transform:translateX(-50%);transition:transform .48s cubic-bezier(.2,.8,.2,1)}.folder div svg{flex:none;width:4.5cqw;height:4.5cqw;padding:.7cqw;overflow:visible;object-fit:contain;border-radius:.8cqw;transition:transform .52s cubic-bezier(.2,.8,.2,1)}.folder:is(:hover,:focus-visible) div{transform:translate(-50%,-3.6cqw)}.folder:is(:hover,:focus-visible) div{transform:translate(-50%,-10cqw)}.folder:is(:hover,:focus-visible) div svg:nth-child(1){transform:translate(-1.8cqw,1.3cqw) rotate(-18deg)}.folder:is(:hover,:focus-visible) div svg:nth-child(2){transform:translate(-.6cqw,-.3cqw) rotate(-6deg)}.folder:is(:hover,:focus-visible) div svg:nth-child(3){transform:translate(.6cqw,-.3cqw) rotate(6deg)}.folder:is(:hover,:focus-visible) div svg:nth-child(4){transform:translate(1.8cqw,1.3cqw) rotate(18deg)}section:has(.folder:is(:hover,:focus-visible)) .folder:not(:hover,:focus-visible){opacity:.38;filter:blur(1px)}.folder{transition:opacity .4s ease,filter .4s ease,scale .28s var(--pop)}.folder.grabbing div{transform:translate(-50%,-4cqw)}.bin{font-size:2.4cqw!important;padding:.48em .8em!important;gap:.35em!important}.bin svg{width:1em;height:1em}.folder div{top:4cqw}.folder div svg{rotate:0deg!important;overflow:hidden}.folder:is(:hover,:focus-visible) div svg:nth-child(1){transform:translate(-1.8cqw,-.3cqw)}.folder:is(:hover,:focus-visible) div svg:nth-child(2){transform:translate(-.6cqw,-.3cqw)}.folder:is(:hover,:focus-visible) div svg:nth-child(3){transform:translate(.6cqw,-.3cqw)}.folder:is(:hover,:focus-visible) div svg:nth-child(4){transform:translate(1.8cqw,-.3cqw)}</style><main class="surface"><canvas width="720" height="468"></canvas><section><button class="folder" style="--tone:#5865ff"><div><svg height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Figma</title><path d="M4 20a4 4 0 014-4h4v4a4 4 0 01-8 0z" fill="#24CB71"></path><path d="M12 0v8h4a4 4 0 000-8h-4z" fill="#FF7237"></path><path d="M15.967 16a4 4 0 100-8 4 4 0 000 8z" fill="#00B6FF"></path><path d="M4 4a4 4 0 004 4h4V0H8a4 4 0 00-4 4z" fill="#FF3737"></path><path d="M4 12a4 4 0 004 4h4V8H8a4 4 0 00-4 4z" fill="#874FFF"></path></svg><svg height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Adobe</title><path d="M14.86 3H23v19zM9.14 3H1v19zM11.992 9.998L17.182 22h-3.394l-1.549-3.813h-3.79z" fill="#EB1000"></path></svg><svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Notion</title><path clip-rule="evenodd" d="M15.257.055l-13.31.98C.874 1.128.5 1.83.5 2.667v14.559c0 .654.233 1.213.794 1.96l3.129 4.06c.513.653.98.794 1.962.745l15.457-.932c1.307-.093 1.681-.7 1.681-1.727V4.954c0-.53-.21-.684-.829-1.135l-.106-.078L18.34.755c-1.027-.746-1.45-.84-3.083-.7zm-8.521 4.63c-1.263.086-1.549.105-2.266-.477L2.647 2.76c-.186-.187-.092-.42.375-.466l12.796-.933c1.074-.094 1.634.28 2.054.606l2.195 1.587c.093.047.326.326.047.326l-13.216.794-.162.01zM5.263 21.193V7.287c0-.606.187-.886.748-.933l15.176-.886c.515-.047.748.28.748.886v13.81c0 .609-.093 1.122-.934 1.168l-14.523.84c-.842.047-1.215-.232-1.215-.98zm14.338-13.16c.093.422 0 .842-.422.89l-.699.139v10.264c-.608.327-1.168.513-1.635.513-.747 0-.934-.232-1.495-.932l-4.576-7.185v6.952l1.448.327s0 .84-1.169.84l-3.221.186c-.094-.187 0-.654.327-.747l.84-.232V9.853L7.832 9.76c-.093-.42.14-1.026.794-1.073l3.456-.232 4.763 7.279v-6.44l-1.214-.14c-.094-.513.28-.887.747-.933l3.223-.187z"></path></svg></div><svg aria-hidden="true" class="lucide lucide-folder-closed" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" /> <path d="M2 10h20" /> </svg><span>Design</span></button><button class="folder" style="--tone:#8751fa"><div><svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Github</title><path d="M12 0c6.63 0 12 5.276 12 11.79-.001 5.067-3.29 9.567-8.175 11.187-.6.118-.825-.25-.825-.56 0-.398.015-1.665.015-3.242 0-1.105-.375-1.813-.81-2.181 2.67-.295 5.475-1.297 5.475-5.822 0-1.297-.465-2.344-1.23-3.169.12-.295.54-1.503-.12-3.125 0 0-1.005-.324-3.3 1.209a11.32 11.32 0 00-3-.398c-1.02 0-2.04.133-3 .398-2.295-1.518-3.3-1.209-3.3-1.209-.66 1.622-.24 2.83-.12 3.125-.765.825-1.23 1.887-1.23 3.169 0 4.51 2.79 5.527 5.46 5.822-.345.294-.66.81-.765 1.577-.69.31-2.415.81-3.495-.973-.225-.354-.9-1.223-1.845-1.209-1.005.015-.405.56.015.781.51.28 1.095 1.327 1.23 1.666.24.663 1.02 1.93 4.035 1.385 0 .988.015 1.916.015 2.196 0 .31-.225.664-.825.56C3.303 21.374-.003 16.867 0 11.791 0 5.276 5.37 0 12 0z"></path></svg><svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Cursor</title><path d="M22.106 5.68L12.5.135a.998.998 0 00-.998 0L1.893 5.68a.84.84 0 00-.419.726v11.186c0 .3.16.577.42.727l9.607 5.547a.999.999 0 00.998 0l9.608-5.547a.84.84 0 00.42-.727V6.407a.84.84 0 00-.42-.726zm-.603 1.176L12.228 22.92c-.063.108-.228.064-.228-.061V12.34a.59.59 0 00-.295-.51l-9.11-5.26c-.107-.062-.063-.228.062-.228h18.55c.264 0 .428.286.296.514z"></path></svg><svg height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Claude</title><path d="M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z" fill="#D97757" fill-rule="nonzero"></path></svg></div><svg aria-hidden="true" class="lucide lucide-folder-closed" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" /> <path d="M2 10h20" /> </svg><span>Code</span></button><button class="folder" style="--tone:#3294f4"><div><svg height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Gemini</title><path d="M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z" fill="#3186FF"></path><path d="M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z" fill="url(#lobe-icons-gemini-0-_R_0_)"></path><path d="M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z" fill="url(#lobe-icons-gemini-1-_R_0_)"></path><path d="M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z" fill="url(#lobe-icons-gemini-2-_R_0_)"></path><defs><linearGradient gradientUnits="userSpaceOnUse" id="lobe-icons-gemini-0-_R_0_" x1="7" x2="11" y1="15.5" y2="12"><stop stop-color="#08B962"></stop><stop offset="1" stop-color="#08B962" stop-opacity="0"></stop></linearGradient><linearGradient gradientUnits="userSpaceOnUse" id="lobe-icons-gemini-1-_R_0_" x1="8" x2="11.5" y1="5.5" y2="11"><stop stop-color="#F94543"></stop><stop offset="1" stop-color="#F94543" stop-opacity="0"></stop></linearGradient><linearGradient gradientUnits="userSpaceOnUse" id="lobe-icons-gemini-2-_R_0_" x1="3.5" x2="17.5" y1="13.5" y2="12"><stop stop-color="#FABC12"></stop><stop offset=".46" stop-color="#FABC12" stop-opacity="0"></stop></linearGradient></defs></svg><svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>OpenAI</title><path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z"></path></svg><svg height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Perplexity</title><path d="M19.785 0v7.272H22.5V17.62h-2.935V24l-7.037-6.194v6.145h-1.091v-6.152L4.392 24v-6.465H1.5V7.188h2.884V0l7.053 6.494V.19h1.09v6.49L19.786 0zm-7.257 9.044v7.319l5.946 5.234V14.44l-5.946-5.397zm-1.099-.08l-5.946 5.398v7.235l5.946-5.234V8.965zm8.136 7.58h1.844V8.349H13.46l6.105 5.54v2.655zm-8.982-8.28H2.59v8.195h1.8v-2.576l6.192-5.62zM5.475 2.476v4.71h5.115l-5.115-4.71zm13.219 0l-5.115 4.71h5.115v-4.71z" fill="#22B8CD" fill-rule="nonzero"></path></svg></div><svg aria-hidden="true" class="lucide lucide-folder-closed" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" /> <path d="M2 10h20" /> </svg><span>AI</span></button></section><button class="key bin"><svg aria-hidden="true" class="lucide lucide-trash-2" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M10 11v6" /> <path d="M14 11v6" /> <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /> <path d="M3 6h18" /> <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /> </svg><span>Trash</span></button></main>'
        const $ = (s) => root.querySelector(s),
          all = (s) => Array.from(root.querySelectorAll(s)),
          main = $('main')
        const defaults = {}
        const attr = (k) => this.getAttribute(k) ?? defaults[k],
          clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)),
          wrap = (x, n) => ((x % n) + n) % n
        const emit = (value) =>
          this.dispatchEvent(
            new CustomEvent('change', { detail: { value }, bubbles: true, composed: true }),
          )
        const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches,
          clean = [],
          timers = new Set()
        this.dispose = () => {
          clean.forEach((fn) => fn())
          timers.forEach(clearTimeout)
        }
        const later = (fn, t) => {
          const key = setTimeout(() => {
            timers.delete(key)
            fn()
          }, t)
          timers.add(key)
          return key
        }
        const anim = (el, frames, ms = 480, easing = 'cubic-bezier(.18,.84,.22,1)') =>
          el.animate(frames, { duration: reduced ? 1 : ms, easing })
        const pos = (e, el = main) => {
          const r = el.getBoundingClientRect()
          return [clamp((e.clientX - r.left) / r.width), clamp((e.clientY - r.top) / r.height)]
        }
        function loop(fn) {
          let raf = 0,
            active = false,
            prev = 0
          const tick = (t) => {
            if (!active) return
            const dt = Math.min(34, t - prev)
            prev = t
            fn(reduced ? 0 : t / 1000, dt / 16.67)
            raf = requestAnimationFrame(tick)
          }
          const watcher = new IntersectionObserver(([v]) => {
            active = v.isIntersecting
            cancelAnimationFrame(raf)
            if (active) raf = requestAnimationFrame(tick)
          })
          watcher.observe(main)
          clean.push(() => {
            active = false
            watcher.disconnect()
            cancelAnimationFrame(raf)
          })
        }
        function drag(el, start, move, end) {
          let p
          el.style.touchAction = 'none'
          el.onpointerdown = (e) => {
            if (!e.isPrimary || e.button !== 0) return
            p = e
            el.setPointerCapture(e.pointerId)
            start?.(e)
          }
          el.onpointermove = (e) => {
            if (p?.pointerId === e.pointerId) move(e.clientX - p.clientX, e.clientY - p.clientY, e)
          }
          el.onpointerup =
            el.onpointercancel =
            el.onlostpointercapture =
              (e) => {
                if (p?.pointerId !== e.pointerId) return
                let old = p
                p = null
                end(e.clientX - old.clientX, e.clientY - old.clientY, e)
              }
        }
        const canvas = $('canvas'),
          c = canvas.getContext('2d'),
          tau = Math.PI * 2
        let mx = 0.5,
          my = 0.5
        main.onpointermove = (e) => {
          ;[mx, my] = pos(e)
        }
        main.onpointerleave = () => (mx = my = 0.5)
        const bin = $('.bin'),
          stack = []
        let burst = -10,
          now = 0
        loop((t) => {
          now = t
          let age = t - burst
          if (age > 1.2) {
            if (burst >= 0) {
              c.clearRect(0, 0, 720, 468)
              burst = -10
            }
            return
          }
          c.clearRect(0, 0, 720, 468)
          for (let i = 0; i < 36 * 23; i++) {
            let x = (i % 36) * 20 + 10,
              y = Math.floor(i / 36) * 20 + 10,
              d = Math.hypot(x - 360, y - 396),
              f = Math.max(0, 1 - Math.abs(d - 500 * age) / 120)
            c.fillStyle = 'hsla(' + i * 71 + ',84%,53%,' + f + ')'
            c.beginPath()
            c.arc(x + Math.sin(i) * f * 26, y + Math.cos(i) * f * 26, 1 + f * 4, 0, tau)
            c.fill()
          }
        })
        const shifts=new Map();function reflowFolders(change){const live=all(".folder").filter(el=>!el.hidden),before=new Map(live.map(el=>[el,el.getBoundingClientRect().left]));shifts.forEach(a=>a.cancel());shifts.clear();change();live.filter(el=>!el.hidden).forEach(el=>{const dx=before.get(el)-el.getBoundingClientRect().left;if(Math.abs(dx)<.5)return;const a=anim(el,[{transform:"translateX("+dx+"px)"},{transform:"translateX(0)"}],440);shifts.set(el,a);a.finished.then(()=>{if(shifts.get(el)===a)shifts.delete(el)},()=>{if(shifts.get(el)===a)shifts.delete(el)})})} function closeDragGap(el) { const live=all('.folder').filter(item=>!item.hidden); const before=new Map(live.map(item=>[item,item.getBoundingClientRect().left])); shifts.forEach(a=>a.cancel()); shifts.clear(); const rest=live.filter(item=>item!==el); const base=new Map(rest.map(item=>[item,item.getBoundingClientRect().left])); const oldPosition=el.style.position; el.style.position='absolute'; const targets=new Map(rest.map(item=>[item,item.getBoundingClientRect().left])); el.style.position=oldPosition; rest.forEach(item=>{const from=before.get(item)-base.get(item), to=targets.get(item)-base.get(item); if(Math.abs(from-to)<.5)return; const a=item.animate([{transform:'translateX('+from+'px)'},{transform:'translateX('+to+'px)'}],{duration:reduced ? 1 : 440,easing:'cubic-bezier(.18,.84,.22,1)',fill:'forwards'}); shifts.set(item,a); a.finished.catch(()=>{});}); } function remove(el) {
      if (el.disabled) return
      el.disabled = true
      const initial = el.style.translate || '0 0'
      const [sx, sy] = initial.split(' ').map(v => parseFloat(v) || 0)
      const r = el.getBoundingClientRect(), target = bin.getBoundingClientRect()
      const dx = target.left + target.width / 2 - (r.left + r.width / 2)
      const dy = target.top + target.height / 2 - (r.top + r.height / 2)
      const scale = el.style.scale || (el.classList.contains('grabbing') ? 1.08 : 1); el.style.scale = ''
      el.style.translate = ''
      anim(el, [
        { translate: initial, scale, filter: 'blur(0px)', opacity: 1 },
        { translate: (sx + dx * .55) + 'px ' + (sy + dy * .55) + 'px', scale: .8, filter: 'blur(2px)', opacity: .75 },
        { translate: (sx + dx) + 'px ' + (sy + dy) + 'px', scale: .35, filter: 'blur(10px)', opacity: 0 }
      ], 600).finished.then(() => {
        reflowFolders(() => { el.hidden = true })
        stack.push(el)
        burst = -10
        $('.bin span').textContent = 'Deleted · Undo'
        emit(el.textContent)
      })
    }
    all('.folder').forEach((el) => { const fitIcons=()=>el.querySelectorAll("div svg").forEach(icon=>{if(icon.dataset.fitted)return;try{const b=icon.getBBox();if(!(b.width>0&&b.height>0))return;const z=Math.max(b.width,b.height)*1.18;icon.setAttribute("viewBox",(b.x-(z-b.width)/2)+" "+(b.y-(z-b.height)/2)+" "+z+" "+z);icon.setAttribute("preserveAspectRatio","xMidYMid meet");icon.dataset.fitted="1"}catch{}});el.addEventListener("pointerenter",fitIcons);el.addEventListener("focus",fitIcons); 
          let hot = false, gapOpen = false
let sx=0, sy=0, vx=0, vy=0, tx=0, ty=0, raf=0, prev=0
function step(p,v,target,dt) {
  const z=.78, w=32, wd=w*Math.sqrt(1-z*z), d=p-target, decay=Math.exp(-z*w*dt), c=Math.cos(wd*dt), sn=Math.sin(wd*dt);
  return [target+decay*(d*c+(v+z*w*d)/wd*sn), decay*(v*c-(z*w*v+w*w*d)/wd*sn)]
}
function render() {
  el.style.translate=sx+'px '+sy+'px';
  const dx=tx-sx, dy=ty-sy, dist=Math.hypot(dx,dy), a=Math.min(.07,dist/300), h=dist ? dx*dx/(dist*dist) : .5;
  el.style.scale=(1.08*(1+a*(1.5*h-.5))).toFixed(4)+' '+(1.08*(1+a*(1-1.5*h))).toFixed(4)
}
function tick(time) {
  raf=0; if(!el.classList.contains('grabbing')) return;
  const dt=prev ? Math.min((time-prev)/1000,.04) : 1/60; prev=time;
  [sx,vx]=step(sx,vx,tx,dt); [sy,vy]=step(sy,vy,ty,dt); render();
  if(Math.abs(tx-sx)+Math.abs(ty-sy)+Math.abs(vx)+Math.abs(vy)>.2) raf=requestAnimationFrame(tick);
  else {sx=tx; sy=ty; vx=vy=prev=0; render()}
}
function aim(x,y) {
  tx=x; ty=y;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){sx=x;sy=y;vx=vy=0;render();return}
  if(!raf){prev=0;raf=requestAnimationFrame(tick)}
}
          drag(
            el,
            () => {
              el.style.zIndex = 3
              el.getAnimations().forEach(a=>a.cancel()); cancelAnimationFrame(raf); raf=prev=sx=sy=vx=vy=tx=ty=0; el.style.transition='none'; el.style.scale='1.08'; el.classList.add('grabbing'); gapOpen = false
            },
            (x, y, e) => {
              if (!gapOpen && Math.hypot(x,y)>8) { gapOpen=true; closeDragGap(el) }; aim(x,y)
              const r = bin.getBoundingClientRect()
              hot =
                Math.abs(e.clientX - r.left - r.width / 2) < r.width / 2 + 24 && e.clientY > r.top - 30
              bin.classList.toggle('hot', hot)
            },
            () => {
              el.style.zIndex = ''
              bin.classList.remove('hot'); cancelAnimationFrame(raf); raf=prev=0; el.style.transition=''
              if (hot) remove(el)
              else {
                el.classList.remove('grabbing')
                if (gapOpen) reflowFolders(() => {}); const stretch=el.style.scale || '1.08'; el.style.scale=''; anim(el, [{ translate: el.style.translate || '0 0', scale: stretch }, { translate: '0 0', scale: 1 }])
                el.style.translate = ''
              }
              hot = false
            },
          )
          el.onkeydown = (e) => {
            if (e.key === 'Delete' || e.key === 'Backspace') remove(el)
          }
        })
        bin.onclick = () => {
          const el = stack.pop()
          if (!el) {
            anim(bin, [{ rotate: '-9deg' }, { rotate: '9deg' }, { rotate: '0deg' }])
            return
          }
          el.classList.remove('grabbing')
          reflowFolders(() => { el.hidden = el.disabled = false })
          anim(el, [
            { scale: 0, translate: '0 90px' },
            { scale: 1, translate: '0 0' },
          ])
          if (!stack.length) $('.bin span').textContent = 'Trash'
          emit('restored')
        }
      }
    },
  )
})()

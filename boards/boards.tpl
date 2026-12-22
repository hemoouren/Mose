<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>组件设计图板 · Mose</title>
<style>
/* {{license}} */
@font-face{font-family:Kit;src:url(data:font/ttf;base64,{{font}}) format("truetype");font-weight:100 900;font-display:swap}
:root{
 --zh:"Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif;
 --sans:Kit,Arial,var(--zh);--mono:"Roboto Mono",Menlo,Consolas,monospace;
 --pad:clamp(18px,2.03vw,52px);--gap:clamp(12px,.78vw,20px);--cols:4;--nav:66px;
 --accent:#ffd418;--tile:#f3f4f7;--fg:#101116;--ink:#656a73;
 color:var(--fg);background:#fff;font-family:var(--sans);-webkit-font-smoothing:antialiased;
 scroll-padding-top:var(--nav)
}
*{box-sizing:border-box;margin:0;padding:0;letter-spacing:0}
a{color:inherit;text-decoration:none;-webkit-tap-highlight-color:transparent}
a:focus-visible{outline:2px solid #b98500;outline-offset:2px}
main,.bar-inner{max-width:2564px;margin:auto}
.bar{position:sticky;top:0;background:#fffffff5;backdrop-filter:blur(18px);z-index:2;border-bottom:1px solid #10111612}
.bar-inner{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:0 var(--pad);height:var(--nav)}
.return,.bar nav,.bar nav a{display:flex;align-items:center;white-space:nowrap}
.return{gap:8px;font-size:15px;font-weight:550}
.return svg{width:17px;height:17px}
.bar nav{gap:4px;overflow:auto;scrollbar-width:none;padding:5px}
.bar nav a{padding:9px 13px;border-radius:24px;color:var(--ink);font-size:13px;gap:7px;transition:color .16s,background .16s}
.bar nav b{font-weight:600}
.bar nav a:hover{background:var(--tile);color:var(--fg)}
.bar nav a[aria-current]{background:var(--accent);color:var(--fg)}
.sheet{padding:clamp(24px,1.56vw,40px) var(--pad) var(--pad)}
.group{display:flex;align-items:center;gap:clamp(12px,.78vw,20px);min-height:clamp(38px,2.57vw,66px);margin-bottom:clamp(20px,1.56vw,40px);font:500 clamp(20px,1.33vw,34px)/1.3 var(--zh)}
.group b{display:grid;place-items:center;aspect-ratio:1;height:clamp(35px,2.26vw,58px);font:600 clamp(25px,1.64vw,42px)/1 var(--sans);background:var(--accent);border-radius:29%}
.group small{font:400 clamp(12px,.585vw,15px)/1 var(--mono);color:var(--ink)}
.cards{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:var(--gap)}
.tile{display:block;container-type:inline-size;border-radius:clamp(15px,.94vw,24px);background:var(--tile);transition:background .2s;user-select:none}
.art{margin:3.33cqw 3.33cqw 0;aspect-ratio:8/5;overflow:hidden;border-radius:2.66cqw}
.art img{display:block;width:100%;height:100%;object-fit:contain;pointer-events:none;transition:scale .32s cubic-bezier(.2,.7,.2,1)}
[data-label]{display:flex;align-items:center;gap:clamp(8px,3.33cqw,20px);height:max(44px,12.33cqw);padding:0 4.5cqw;color:var(--ink);font:400 clamp(11px,2.5cqw,15px)/1.35 var(--zh);white-space:nowrap}
[data-label] p:first-child{font-family:var(--mono)}
[data-label] p:nth-child(2){margin-right:auto;color:var(--fg);font:500 clamp(14px,3.33cqw,20px)/1.35 var(--sans)}
@media(hover:hover){.tile:hover{background:#eceef3}.tile:hover img{scale:1.018}}
@media(max-width:1150px){.bar nav span{display:none}.bar nav a{min-width:36px;justify-content:center}}
@media(max-width:1030px){:root{--cols:3}}
@media(max-width:824px){:root{--cols:2;--nav:56px}}
@media(max-width:560px){:root{--cols:1;--pad:14px}.bar-inner{gap:6px}.bar nav{gap:2px;padding-inline:0}.bar nav a{min-width:29px;padding:8px 5px}.return{font-size:14px;gap:5px}}
@media(prefers-reduced-motion:reduce){*{transition:none!important}.tile:hover img{scale:1}}
</style>
</head>
<body>
<header class="bar"><div class="bar-inner">
<a href="./Motion-Kit-Studio.html" class="return" aria-label="返回 Mose 组件库"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12H4m7-7-7 7 7 7"/></svg>组件库</a>
<nav aria-label="图板分类">{{nav}}</nav>
</div></header>
<main aria-label="Mose 组件设计图板">{{content}}</main>
<script>
(()=>{
 const groups=Array.from(document.querySelectorAll('.sheet'))
 const links=Array.from(document.querySelectorAll('nav a'))
 const bar=document.querySelector('.bar')
 let prev=-1
 function active(){
   const edge=bar.offsetHeight+Math.min(innerHeight*.2,120)
   const current=Math.max(0,groups.filter(group=>group.getBoundingClientRect().top<edge).length-1)
   if(current!==prev){
     if(prev>=0)links[prev].removeAttribute('aria-current')
     links[current].setAttribute('aria-current','location')
     prev=current
   }
 }
 active()
 addEventListener('scroll',active,{passive:true})
 addEventListener('resize',active,{passive:true})
})()
</script>
</body>
</html>

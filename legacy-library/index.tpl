<!DOCTYPE html>
<html lang="zh-CN" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="color-scheme" content="light dark">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Mose · 开源交互组件库</title>
<meta name="description" content="Mose — 可直接体验和下载的开源交互组件，包含源码与 AI 提示词。">
<link rel="icon" href="data:image/svg+xml,%3Csvg%20width%3D%2236%22%20height%3D%2231%22%20viewBox%3D%220%200%20341%20287%22%20fill%3D%22none%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%0A%3Cpath%20d%3D%22M83.5223%2029.2333C89.2194%2013.0882%20106.926%204.61845%20123.071%2010.3156V10.3156C139.216%2016.0127%20147.686%2033.7194%20141.989%2049.8645L68.7816%20257.327C63.0845%20273.472%2045.3778%20281.942%2029.2327%20276.245V276.245C13.0875%20270.548%204.61777%20252.841%2010.3149%20236.696L83.5223%2029.2333Z%22%20fill%3D%22%23191919%22/%3E%0A%3Crect%20x%3D%22188%22%20width%3D%2262%22%20height%3D%22282%22%20rx%3D%2231%22%20transform%3D%22rotate%2819.4364%20188%200%29%22%20fill%3D%22%23191919%22/%3E%0A%3Cpath%20d%3D%22M271.989%2029.2334C277.686%2013.0882%20295.393%204.61845%20311.538%2010.3156V10.3156C327.683%2016.0127%20336.153%2033.7194%20330.456%2049.8645L280.226%20192.21C274.529%20208.355%20256.823%20216.824%20240.677%20211.127V211.127C224.532%20205.43%20216.063%20187.723%20221.76%20171.578L271.989%2029.2334Z%22%20fill%3D%22%23191919%22/%3E%0A%3Ccircle%20cx%3D%22223%22%20cy%3D%22252%22%20r%3D%2231%22%20fill%3D%22%23191919%22/%3E%0A%3C/svg%3E">
<style id="kit-font">@font-face{font-family:'Inter Tight';src:url('data:font/ttf;base64,%%TYPE%%') format('truetype');font-weight:100 900;font-style:normal;font-display:swap}</style>
<style>%%CSS%%</style>
<script type="text/plain" id="font-license">%%OFL%%</script>
</head>
<body>
<section id="library" hidden>
 <header id="mast">
  <div class="wrap between">
   <a href="#explore" class="brand" aria-label="Mose 首页"><svg width="36" height="31" viewBox="0 0 341 287" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M83.5223 29.2333C89.2194 13.0882 106.926 4.61845 123.071 10.3156V10.3156C139.216 16.0127 147.686 33.7194 141.989 49.8645L68.7816 257.327C63.0845 273.472 45.3778 281.942 29.2327 276.245V276.245C13.0875 270.548 4.61777 252.841 10.3149 236.696L83.5223 29.2333Z" fill="currentColor"/>
<rect x="188" width="62" height="282" rx="31" transform="rotate(19.4364 188 0)" fill="currentColor"/>
<path d="M271.989 29.2334C277.686 13.0882 295.393 4.61845 311.538 10.3156V10.3156C327.683 16.0127 336.153 33.7194 330.456 49.8645L280.226 192.21C274.529 208.355 256.823 216.824 240.677 211.127V211.127C224.532 205.43 216.063 187.723 221.76 171.578L271.989 29.2334Z" fill="currentColor"/>
<circle cx="223" cy="252" r="31" fill="currentColor"/>
</svg> Mose</a>
   <div class="shortcuts">
    <a hidden id="browse" href="#explore"><i></i><span id="libraryTotal"></span> 个组件</a>
    <a href="#saved" id="mine">~Bookmark~收藏夹<small></small></a>
   </div>
   <label class="globalSearch">~Search~<input type="search" id="query" placeholder="搜索组件" aria-label="搜索全部组件" autocomplete="off" spellcheck="false"><kbd hidden>⌘ K</kbd></label>
   <div class="account">
    <button class="ico" id="bundle" aria-label="下载全部组件" title="下载全部组件">~Download~</button>
    <button class="ico" id="color" aria-label="切换主题" title="切换主题">~Sun~</button>
    <div class="navFly" hidden inert>
     <button id="openKit" aria-expanded="false" aria-controls="kitLinks">菜单 ~ChevronDown~</button>
     <div hidden id="kitLinks">
      <a href="#explore" id="homeMenu">~LayoutGrid~浏览组件</a>
      <a href="./Motion-Kit-Boards.html">~PanelsTopLeft~设计总览<small>6 组</small></a>
      <a href="#saved" id="savedMenu">~Bookmark~收藏夹</a>
      <button id="heartMenu">~Heart~我的喜欢</button>
      <button id="chooseMenu">~Shuffle~随机体验</button>
      <button id="downloadMenu">~ArrowDownToLine~下载组件</button>
      <button id="loginMenu" hidden>~CircleUserRound~<span>登录</span></button>
     </div>
    </div>
    <a class="github-entry" id="githubLink" href="https://github.com/hemoouren/Mose" target="_blank" rel="noopener noreferrer" aria-label="GitHub">~Github~<span>GitHub</span></a><button class="login">登录</button>
   </div>
  </div>
 </header>
 <div class="wrap shelf">
  <section id="welcome" aria-label="Mose"><canvas id="mose-grid" aria-hidden="true"></canvas><div class="hero-content">
   <h1>开源交互组件库</h1>
   <p>从按钮反馈到整屏动效，所有组件都可以直接试用。<br>复制源码或 AI 提示词，也可以下载完整组件库。</p>
   <div class="heroActions">
    <button id="browseComponents"><span>浏览组件</span></button>
    <button id="surprise">随机体验
     <svg class="sprite" viewBox="0 0 52 58" aria-hidden="true" fill="none" stroke="#141414" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
      <g class="legs"><path d="M22 36q3 9-2 13m11-13q-1 9 5 12"/><path d="M20 47c-10-1-12 6-5 6h6zM35 47l-1 6h8c4-1 2-7-7-6Z" fill="#ffdc45"/></g>
      <path d="M10 28Q6 31 3 23M40 28q8 0 9-9"/>
      <path d="M13 18C6 9 17 5 21 12c1-14 14-12 12 2 12-7 16 5 7 9 11 4 5 14-2 13-3 9-11 8-13 4-7 6-14 0-13-5-8-1-10-13 1-17Z" fill="#171718"/>
      <g fill="white" stroke="none"><ellipse cx="21" cy="25" rx="6" ry="7.7"/><ellipse cx="32" cy="24" rx="5.8" ry="7.7"/></g>
      <g class="pupils" fill="#131314" stroke="none"><ellipse cx="20" cy="26" rx="2.5" ry="3.6"/><ellipse cx="31" cy="25" rx="2.5" ry="3.6"/></g>
      <path d="M24 35q3 2 6-1" stroke="white" stroke-width="1.6"/>
     </svg>
    </button>
   </div>
  </div></section>
  <section id="catalogHead" aria-label="组件筛选">
   <div class="browseHead">
    <h2><span id="headline">浏览组件</span> <span id="quantity"></span></h2>
   </div>
   <div class="barFilters">
    <div id="groups" role="group" aria-label="组件分类"></div>
    <div class="query" hidden inert>
     <div class="dropper">
      <button id="filters" aria-label="筛选组件" aria-expanded="false">~SlidersHorizontal~<span>筛选</span>~ChevronDown~</button>
      <div class="popover" hidden>
       <label>灵感来源<select id="origin"><option value="">全部系列</option><option value="Mose">Mose</option></select></label>
       <label class="liked"><input type="checkbox" id="likesOnly"> 只看我喜欢的</label>
       <button class="clear">恢复默认</button>
      </div>
     </div>
     <label class="sortBy"><select id="order" aria-label="浏览顺序"><option value="hand">精选</option><option value="new">最新</option><option value="az">A–Z</option></select>~ChevronDown~</label>
    </div>
   </div>
  </section>

<div id="gallery"></div>
  <footer class="endline between"><span>Mose <b>·</b> <span id="foot-count"></span></span><button id="up">回到顶部 ~ArrowUp~</button></footer>
 </div>
</section>
<dialog id="peek" aria-labelledby="previewTitle">
 <section>
  <header class="between">
   <div><small id="previewGroup"></small><h2 id="previewTitle"></h2></div>
   <div class="actions">
    <button type="button" class="ico" id="peekPrev" title="上一项" aria-label="上一项">~ChevronLeft~</button>
    <button type="button" class="ico" id="peekNext" title="下一项" aria-label="下一项">~ChevronRight~</button>
    <button type="button" class="ico" id="peekClose" title="关闭" aria-label="关闭放大预览">~X~</button>
   </div>
  </header>
  <div id="sampleBox"></div>
  <footer class="between"><p id="peekHelp"></p><a id="docLink" href="#explore"><span>查看详情</span>~ArrowUpRight~</a></footer>
 </section>
</dialog>
<dialog id="accountDialog" aria-labelledby="offerTitle">
 <button class="ico" id="close-offer" aria-label="关闭">~X~</button>
 <div id="offer"></div>
</dialog>
<a class="skip" href="#stage">跳至交互预览</a>
<button id="scrim" aria-label="关闭导航" tabindex="-1"></button>
<aside id="side">
 <div class="identity">
  <a class="brand" href="#explore" aria-label="Mose 首页"><svg width="36" height="31" viewBox="0 0 341 287" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M83.5223 29.2333C89.2194 13.0882 106.926 4.61845 123.071 10.3156V10.3156C139.216 16.0127 147.686 33.7194 141.989 49.8645L68.7816 257.327C63.0845 273.472 45.3778 281.942 29.2327 276.245V276.245C13.0875 270.548 4.61777 252.841 10.3149 236.696L83.5223 29.2333Z" fill="currentColor"/>
<rect x="188" width="62" height="282" rx="31" transform="rotate(19.4364 188 0)" fill="currentColor"/>
<path d="M271.989 29.2334C277.686 13.0882 295.393 4.61845 311.538 10.3156V10.3156C327.683 16.0127 336.153 33.7194 330.456 49.8645L280.226 192.21C274.529 208.355 256.823 216.824 240.677 211.127V211.127C224.532 205.43 216.063 187.723 221.76 171.578L271.989 29.2334Z" fill="currentColor"/>
<circle cx="223" cy="252" r="31" fill="currentColor"/>
</svg> Mose
  </a>
  <button class="ico" id="collapse" title="折叠目录" aria-label="折叠目录">~PanelLeft~</button>
 </div>
 <div id="find">~Search~<input type="search" id="search" placeholder="搜索组件" aria-label="搜索组件" autocomplete="off" spellcheck="false"></div>
 <nav id="nav" aria-label="组件目录"></nav>
 <div id="foot"><button id="download-all">~PackageOpen~<span>下载全部组件</span><small id="total"></small>~ArrowDownToLine~</button></div>
</aside>
<main>
 <header id="bar">
  <div class="returnNav">
   <button id="menu" class="ico" title="组件目录" aria-label="组件目录">~PanelLeft~</button>
   <a href="#explore" id="backhome" title="返回组件库" aria-label="返回组件库">~ArrowLeft~</a>
  </div>
  <div class="actions">
   <button class="ico" id="theme" title="切换主题" aria-label="切换主题">~Sun~</button>
   <i></i>
   <button id="download">~Download~<span>下载组件</span></button>
  </div>
 </header>
 <div class="content">
  <div id="intro">
    <div class="summary"><div class="titleRow"><h1 id="title"></h1><button class="ico" id="save" aria-label="收藏" aria-pressed="false">~Bookmark~</button></div><p id="desc"></p></div>
    <div id="pages"><button class="ico" id="prev" title="上一个组件" aria-label="上一个组件">~ChevronLeft~</button><button class="ico" id="next" title="下一个组件" aria-label="下一个组件">~ChevronRight~</button></div>
  </div>
  <section id="stage" tabindex="-1" aria-label="交互预览">
   <div class="st-head">
    <div class="tools">
     <button id="tune" class="ico" title="调整参数" aria-label="调整参数">~SlidersHorizontal~</button>
     <button id="reset" class="ico" title="复位组件" aria-label="复位组件">~RotateCcw~</button>
     <button id="backdrop" class="ico" title="切换预览背景" aria-label="切换预览背景">~Contrast~</button>
     <button id="expand" class="ico" title="放大预览" aria-label="放大预览">~Maximize~</button>
    </div>
   </div>
   <div id="play"></div>
   <div class="hint">~MousePointer2~<span id="hint"></span></div>
  </section>
  <section id="reference" aria-label="组件文档">
   <div class="tabs">
    <div id="tabs" role="tablist" aria-label="文档类型">
     <button data-tab="usage" role="tab">~BookOpen~用法</button>
     <button data-tab="source" role="tab">~CodeXml~源码</button>
     <button data-tab="prompt" role="tab">~Sparkles~AI 提示词</button>
     <button data-tab="api" role="tab">~Braces~API</button>
    </div>
    <div class="editor">
     <div id="langs"><button data-mode="html">HTML</button><button data-mode="react">React</button></div>
     <button id="copy" title="复制代码" aria-label="复制代码">~Copy~<span>复制</span></button>
    </div>
   </div>
   <div id="panel" role="tabpanel" tabindex="0"></div>
   <div id="note"></div>
  </section>
 </div>
</main>
<div id="toast" role="status" aria-live="polite"></div>
<dialog id="settings" aria-labelledby="form-title">
  <form id="fields-form">
   <header><h2 id="form-title">组件参数</h2><button type="button" id="dismiss" class="ico" aria-label="关闭参数设置">~X~</button></header>
   <div id="fields"></div>
   <footer><button type="button" id="restore">~RotateCcw~恢复示例值</button><button type="submit" id="apply">应用参数</button></footer>
  </form>
 </dialog>
 <dialog id="manual"><h3>选择后复制</h3><textarea readonly aria-label="待复制的内容"></textarea><form method="dialog"><button>关闭</button></form></dialog>
<script>%%JSZIP%%</script>
<script>%%DATA%%</script>

<script>%%CORE%%</script>
<script>%%APP%%</script>

</body>
</html>

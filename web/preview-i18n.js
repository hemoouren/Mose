// Localize the built-in preview controls without changing the standalone component
// sources, remounting an active widget or rewriting its inputs and sample data.
const bindPreviewLanguage = (() => {
  const labels = {
    '小红书': 'Xiaohongshu',
    '翻转名片': 'Flip business card',
    '纸张色样': 'Paper swatches',
    '移除最后一件': 'Remove last item',
    '购物袋数量': 'Items in bag',
    '商品颜色': 'Product color',
    '按压或拖动风景，产生玻璃旋涡，松开复原': 'Press or drag the landscape to create a glass vortex. Release to restore.',
    '播放': 'Play',
    '暂停': 'Pause',
    '切换静音': 'Toggle mute',
    '重置': 'Reset',
    '拖到下方或点击导入示例照片': 'Drag down or click to import sample photos',
    '导入进度': 'Import progress',
    '取消导入': 'Cancel import',
    '重新选择': 'Choose again',
    '切换流体色彩': 'Switch fluid colors',
    '拖动或按方向键旋转视图': 'Drag or use the arrow keys to rotate the view',
    '向左上拖动撕开纸箱，也可点击逐条打开': 'Drag up and left to tear open the box, or click to open one strip at a time',
    '向右下拖动封回纸箱': 'Drag down and right to reseal the box',
    'Halo Vinyl，滑动光源观察唱片刻纹': 'Halo Vinyl, move the light to see the grooves',
    '冷暖玻璃球，拖动合并或分离': 'Warm and cool glass spheres. Drag to merge or separate.',
    '显示密码': 'Show password',
    '隐藏密码': 'Hide password',
    'Lens Mosaic，移动指针照亮棱面并扭动镜片': 'Lens Mosaic, move the pointer to light the facets and twist the lenses',
    '固定磁吸点': 'Pin magnetic point',
    '释放磁吸点': 'Release magnetic point',
    '项目空间，拖动或滚动浏览，点击图片查看项目': 'Project gallery. Drag or scroll to browse and click an image to view the project.',
    '切换明暗背景': 'Toggle light and dark backgrounds',
    '切换星形插画，可拖动或用左右键旋转卡片': 'Toggle the star illustration. Drag or use the left and right arrow keys to rotate the cards.',
    '收起回应': 'Collapse reactions',
    'Pixel Garden，靠近花苞使花瓣展开，移开收拢': 'Pixel Garden, approach the buds to open the petals and move away to close them',
    '锁定透镜': 'Lock lens',
    '解锁透镜': 'Unlock lens',
    'Print Folio，移动指针改变花朵姿态和开合度': 'Print Folio, move the pointer to turn, open and close the flower',
    '调整左右分栏宽度': 'Resize the left and right columns',
    '表情滚筒': 'Emoji reel',
    '拖动玻璃球，或用方向键移动，回车居中': 'Drag the glass sphere or move it with the arrow keys. Press Enter to center.',
    '切换心率卡片大小': 'Change heart rate card size',
    '蓝调区域': 'Cool blue region',
    '音乐播放器': 'Music player',
    '播放进度': 'Playback progress',
    '静音': 'Mute',
    '后退 5 秒': 'Back 5 seconds',
    '前进 5 秒': 'Forward 5 seconds',
    '单曲循环': 'Repeat track',
    '展开播放器': 'Expand player',
    '收起播放器': 'Collapse player',
    '书架': 'Bookshelf',
    '下一件作品': 'Next project',
    '依次完成所有任务': 'Complete all tasks in sequence',
    '重置任务': 'Reset tasks',
    '展开页脚': 'Reveal footer',
    '摄影转盘，拖动或用左右方向键浏览': 'Photo carousel. Drag or use the left and right arrow keys to browse.',
    '选择本地音频或视频': 'Choose local audio or video',
    '上一首': 'Previous track',
    '下一首': 'Next track',
    '文件无法播放，点击屏幕重新选择': 'Cannot play this file. Click the screen to choose another.'
  }
  function translate(value) {
    if (Object.hasOwn(labels, value)) return labels[value]
    return moseI18n.en(value)
      .replace(/^打开 /, 'Open ').replace(/^关闭 /, 'Close ')
      .replace(/^选择回应 · /, 'Choose reaction · ')
      .replace(/^弹动软糖 (\d+)$/, 'Bounce candy $1').replace(/^照片 (\d+)$/, 'Photo $1')
      .replace(/^逐个拖回箱内，还剩 (\d+) 个。按回车可收回一个$/, 'Drag back into the box one by one. $1 left. Press Enter to return one.')
      .replace(/^向左上拖动，撕开第 (\d+) 条封口$/, 'Drag up and left to tear strip $1')
  }
  const originals = new WeakMap()
  function update(node, attr) {
    const value = attr ? node.getAttribute(attr) : node.data
    if (!value) return
    const key = attr || 'text'
    const saved = originals.get(node) || {}
    const zh = saved[key]?.en === value ? saved[key].zh : value
    if (!/\p{Script=Han}/u.test(zh)) return
    const en = translate(zh)
    if (en === zh) return
    saved[key] = { zh, en }
    originals.set(node, saved)
    const next = moseI18n.isEnglish() ? en : zh
    if (next === value) return
    if (attr) node.setAttribute(attr, next)
    else node.data = next
  }
  const textSelectors = {
    'motion-tide-slider': 'nav a, nav .back',
    'motion-type-stretch': '.caption strong',
    'motion-arc-letter': 'b'
  }
  function refresh(host) {
    const root = host.shadowRoot
    if (!root) return
    for (const node of root.querySelectorAll('[aria-label],[title]')) {
      update(node, 'aria-label')
      update(node, 'title')
    }
    const selector = textSelectors[host.localName]
    if (selector) for (const el of root.querySelectorAll(selector)) {
      for (const child of el.childNodes) if (child.nodeType === Node.TEXT_NODE) update(child)
    }
  }
  addEventListener('mose:language', () => {
    document.querySelectorAll('#play > *, .piece > *, .live > *').forEach(refresh)
  })
  return host => {
    if (!host?.shadowRoot) return
    refresh(host)
    // Some controls change their accessible name on interaction.
    new MutationObserver(records => {
      for (const {target, attributeName} of records) update(target, attributeName)
    }).observe(host.shadowRoot, {subtree:true, attributeFilter:['aria-label', 'title']})
    const selector = textSelectors[host.localName]
    if (selector) for (const el of host.shadowRoot.querySelectorAll(selector)) {
      new MutationObserver(() => refresh(host)).observe(el, {childList:true})
    }
  }
})()

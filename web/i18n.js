// The Chinese shell is also the fallback if storage is unavailable.
const moseI18n = (() => {
  const root = document.documentElement
  const storageKey = 'mose:language'
  try {
    if (localStorage.getItem(storageKey) === 'en') root.lang = 'en'
  } catch {}

  const english = {
    'Mose · 交互组件库': 'Mose · Interactive Component Library',
    'Mose — 可直接体验的交互组件，通过 MCP 或 AI 提示词接入项目。': 'Explore interactive components and add them to your project with MCP or AI prompts.',
    'Mose 首页': 'Mose home',
    '组件库': 'Component library',
    '个组件': 'components',
    '收藏夹': 'Saved',
    '社交链接': 'Social links',
    'Product Hunt（待设置链接）': 'Product Hunt (link coming soon)',
    '搜索组件': 'Search components',
    '搜索全部组件': 'Search all components',
    '切换主题': 'Switch theme',
    '切换深色模式': 'Toggle dark mode',
    '切换至深色模式': 'Switch to dark mode',
    '切换至浅色模式': 'Switch to light mode',
    '菜单': 'Menu',
    '浏览组件': 'Browse components',
    '设计总览': 'Design overview',
    '6 组': '6 groups',
    '我的喜欢': 'Liked',
    '随机体验': 'Surprise me',
    '登录': 'Sign in',
    '我的账户': 'Account',
    '请求组件': 'Request a component',
    '请求': 'Request',
    '交互组件库': 'Interactive Component Library',
    '免费体验': 'Try for free',
    '免费加入': 'Join for free',
    '欢迎回来': 'Welcome back',
    '登录你的账户，继续浏览和收藏组件。': 'Sign in to keep browsing and saving components.',
    '使用 X 继续': 'Continue with X',
    '或': 'or',
    '邮箱': 'Email',
    '验证码': 'Verification code',
    '继续': 'Continue',
    '在 mose.lol 登录 ↗': 'Sign in on mose.lol ↗',
    '预览版可直接体验。登录仅在正式站生效。': 'You can try the preview now. Sign-in works on the live site.',
    '从按钮反馈到整屏动效，所有组件都可以直接试用。': 'From button feedback to full-screen motion, every component is ready to try.',
    '通过 MCP 接入项目，或复制 AI 提示词。': 'Connect with MCP, or copy an AI prompt.',
    '组件筛选': 'Component filters',
    '组件分类': 'Component categories',
    '全部': 'All',
    '卡片与媒体': 'Cards & media',
    '动效与交互': 'Motion & interaction',
    '按钮与控件': 'Buttons & controls',
    '视觉背景': 'Backgrounds',
    '文字与排版': 'Typography',
    '工具与面板': 'Tools & panels',
    '筛选组件': 'Filter components',
    '筛选': 'Filters',
    '灵感来源': 'Inspiration',
    '全部系列': 'All collections',
    '只看我喜欢的': 'Only show my likes',
    '恢复默认': 'Reset filters',
    '浏览顺序': 'Sort order',
    '精选': 'Featured',
    '最新': 'Newest',
    '新': 'New',
    '放大体验': 'Open preview',
    '喜欢': 'Like',
    '取消喜欢': 'Unlike',
    '收藏': 'Save',
    '取消收藏': 'Unsave',
    '收藏组件后，就能在这里快速找到它们。': 'Save components to find them here later.',
    '没有符合条件的组件。': 'No matching components.',
    '浏览组件库': 'Browse library',
    '清空筛选': 'Clear filters',
    '收藏夹里还没有组件': 'No saved components yet',
    '数据暂不可用，请稍后重试': 'Data is unavailable. Try again later.',
    '操作失败，请稍后重试': 'Action failed. Try again later.',

    'Mose 页脚': 'Mose footer',
    '为设计师和开发者打造。': 'Built for designers and developers.',
    '在线体验交互，再用 AI 接入项目。': 'Try interactions here, then use AI to add them to your project.',
    '产品': 'Product',
    '关于': 'About',
    '关于 Mose': 'About Mose',
    '作者': 'Creator',
    '问题反馈': 'Report an issue',
    '资源': 'Resources',
    '单组件 MCP': 'Per-component MCP',
    '组件总览': 'Component overview',
    '法律': 'Legal',
    '隐私政策': 'Privacy policy',
    '开源许可': 'Open-source license',
    '回到顶部 ↑': 'Back to top ↑',
    '组件设计图板 · Mose': 'Component boards · Mose',
    '返回 Mose 组件库': 'Back to the Mose library',
    '图板分类': 'Board categories',
    'Mose 组件设计图板': 'Mose component boards',
    '隐私政策 · Mose': 'Privacy policy · Mose',

    '关闭': 'Close',
    '交互预览': 'Interactive preview',
    '调整参数': 'Edit settings',
    '复位组件': 'Reset component',
    '已复位': 'Component reset',
    '切换预览背景': 'Switch preview background',
    '放大预览': 'Expand preview',
    '退出放大 (Esc)': 'Exit expanded view (Esc)',
    '上一个组件': 'Previous component',
    '下一个组件': 'Next component',
    '关闭预览': 'Close preview',
    '关闭预览 (Esc)': 'Close preview (Esc)',
    '组件信息': 'Component information',
    'AI 提示词': 'AI prompt',
    '使用场景': 'Use cases',
    '交互方式': 'How to interact',
    '组件文档': 'Component documentation',
    '复制 AI 提示词': 'Copy AI prompt',
    '复制 MCP 指令': 'Copy MCP instructions',
    '已复制 AI 提示词': 'AI prompt copied',
    '已复制 MCP 指令': 'MCP instructions copied',
    '连接': 'Connect to',
    '连接 MCP': 'Connect to MCP',
    '通过 Streamable HTTP 访问这个组件的实现、素材和提示词。': 'Access the implementation, assets and prompt for this component over Streamable HTTP.',
    '在 AI 编程工具里使用': 'Use in an AI coding tool',
    '关闭连接说明': 'Close connection instructions',
    '连接 Mose MCP': 'Connect to Mose MCP',
    '在 AI 工具的 MCP 设置中添加远程服务器，选择 Streamable HTTP，填入下方地址。': 'In your AI tool’s MCP settings, add a remote server. Select Streamable HTTP and enter the URL below.',
    '复制地址': 'Copy URL',
    '已复制': 'Copied',
    '已复制 MCP 地址': 'MCP URL copied',
    '连接后就可以这样问': 'Try this after connecting',
    '此地址仅可读取当前组件，无需登录。': 'This URL gives read-only access to this component. No sign-in required.',
    '选择后复制': 'Select and copy',
    '待复制的内容': 'Content to copy',
    '组件参数': 'Component settings',
    '参数': 'settings',
    '关闭参数设置': 'Close settings',
    '恢复示例值': 'Restore defaults',
    '应用参数': 'Apply settings',
    '选填': 'Optional',
    '已恢复示例参数': 'Default settings restored',
    '已更新预览和提示词': 'Preview and prompt updated',
    '请提供 2 至 6 张图片，每项应有 src 地址。': 'Provide 2 to 6 images, each with a src URL.',
    '请提供 1 至 20 个非空任务名称。': 'Provide 1 to 20 nonempty task names.',
    '请提供 1 到 4 条带 title 和 body 的消息。': 'Provide 1 to 4 messages with title and body fields.',
    '请输入有效的非空 JSON 数组。': 'Enter a valid, nonempty JSON array.',

    '加入 Mose': 'Join Mose',
    '正在连接…': 'Connecting…',
    '用 Google 账号继续': 'Continue with Google',
    '在 mose.lol 使用 Google 登录 ↗': 'Sign in with Google at mose.lol ↗',
    '预览版可直接体验。Google 登录仅在正式站生效。': 'Explore the preview without signing in. Google sign-in is available on the live site.',
    '重新尝试': 'Try again',
    '退出登录': 'Sign out',
    '未能退出，请重试。': 'Could not sign out. Please try again.',
    '已退出登录': 'Signed out',
    '正在验证 Google 账号…': 'Verifying your Google account…',
    '未能保留登录状态，请允许本站使用 Cookie。': 'Could not keep you signed in. Allow cookies for this site.',
    '已通过 Google 登录': 'Signed in with Google',
    '暂时无法连接服务，请检查网络后重试。': 'Could not connect. Check your connection and try again.',
    '服务暂时不可用，请稍后再试。': 'Service unavailable. Try again later.',
    '无法连接 Google，请检查网络后重试。': 'Could not reach Google. Check your connection and try again.',
    '请在 mose.lol 登录。': 'Please sign in at mose.lol.',
    '登录请求已过期，请重试并允许本站使用 Cookie。': 'Sign-in expired. Allow cookies for this site and try again.',
    'Google 身份验证失败，请重新登录。': 'Google verification failed. Please sign in again.',

    '← 返回组件库': '← Back to library',
    '← 上一步': '← Back',
    '你想要什么组件？': 'What component would you like?',
    '它会用在哪里？': 'Where will you use it?',
    '如何联系你？': 'How can we reach you?',
    '写下你希望在 Mose 看到的组件。': 'Describe the component you’d like to see on Mose.',
    '说说使用场景和你期待的交互，也可以附上参考链接。': 'Tell us how you’d use it and how it should behave. Feel free to include reference links.',
    '留下邮箱，方便我们确认细节或通知你组件上线。': 'Leave your email so we can check details or let you know when the component is live.',
    '描述你的想法': 'Describe your idea',
    '例如，能用鼠标拖动翻页的照片书': 'For example, a photo book with pages you can drag to turn',
    '带历史记录的命令菜单': 'Command menu with history',
    '图片对比滑块': 'Image comparison slider',
    '新手引导清单': 'Onboarding checklist',
    '使用场景与参考链接（选填）': 'Use case and links (optional)',
    '联系邮箱': 'Contact email',
    '提交后，FormSubmit 会将以上内容和联系邮箱转发给 Mose。请勿提供密码等敏感信息。': 'FormSubmit will forward your request and email to Mose. Please leave out passwords and other sensitive information. ',
    '继续': 'Continue',
    '提交请求': 'Submit request',
    '跳过': 'Skip',
    '请填写你想要的组件': 'Describe the component you’d like.',
    '正在提交…': 'Submitting…',
    '离线文件无法提交，请打开在线预览版的请求页。': 'The offline file cannot submit requests. Open the request page in the online preview.',
    '提交失败，请稍后重试。': 'Submission failed. Try again later.',
    '请求已提交': 'Request submitted',
    '谢谢你的建议。需要更多细节时，我们会通过邮箱联系你。': 'Thank you for the suggestion. We’ll email you if we need more details.',
    '仅接受 POST。': 'Only POST requests are accepted.',
    '请通过 Mose 请求页提交。': 'Submit through the Mose request page.',
    '内容太长。': 'The content is too long.',
    '请检查输入内容。': 'Please check your input.',
    '请检查描述和联系邮箱。': 'Check the description and contact email.',
    '请求服务暂不可用。': 'The request service is temporarily unavailable.',
    '提交过于频繁，请稍后再试。': 'Too many submissions. Try again later.',
    '收件邮箱正在等待激活，请稍后再试。': 'The recipient inbox is awaiting activation. Try again later.',
    '邮件服务暂时无法确认提交，请稍后再试。': 'The email service could not confirm your submission. Try again later.'
  }
  const isEnglish = () => root.lang === 'en'
  const en = key => Object.hasOwn(english, key) ? english[key] : key
  const t = key => isEnglish() ? en(key) : key

  // Capture only the initial shell, before the app renders widgets or user input.
  // Update individual text nodes to preserve inline icons, links and event handlers.
  function bind() {
    const updates = []
    const nodes = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    while (nodes.nextNode()) {
      const node = nodes.currentNode
      if (node.parentElement.matches('script, style')) continue
      const original = node.data, key = original.trim()
      if (Object.hasOwn(english, key)) updates.push(() => { node.data = original.replace(key, t(key)) })
    }
    for (const element of document.querySelectorAll('[aria-label],[title],[placeholder],meta[name="description"]')) {
      for (const attr of ['aria-label', 'title', 'placeholder', 'content']) {
        const key = element.getAttribute(attr)
        if (key && Object.hasOwn(english, key)) updates.push(() => element.setAttribute(attr, t(key)))
      }
    }
    const title = document.title
    for (const group of document.querySelectorAll('.language')) {
      group.setAttribute('role', 'group')
      group.innerHTML = '<button type="button" lang="zh-CN" aria-label="中文" title="中文">中</button>' +
        '<button type="button" lang="en" aria-label="English" title="English">EN</button>'
      updates.push(() => group.setAttribute('aria-label', isEnglish() ? 'Language' : '语言'))
      for (const button of group.children) {
        updates.push(() => button.setAttribute('aria-pressed', String(root.lang === button.lang)))
        button.onclick = () => {
          if (root.lang === button.lang) return
          root.lang = button.lang
          try { localStorage.setItem(storageKey, root.lang) } catch {}
          refresh()
          window.dispatchEvent(new Event('mose:language'))
        }
      }
    }
    function refresh() {
      document.title = t(title)
      for (const update of updates) update()
    }
    refresh()
  }
  return { bind, isEnglish, t, en }
})()

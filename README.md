# Mose

102 个可以直接试用、修改和下载的 Web Components。每个组件都提供原生 JavaScript、React / TypeScript 适配器、独立示例、接口文档和中文 AI 提示词。

GitHub 源码检出后先运行 `node build.cjs --site-only`，即可生成 `docs/index.html`。GitHub Actions 也会构建可下载的静态站点。

**离线预览**　打开仓库里的 `docs/index.html`。如果下载的是完整交付包，打开顶层 `index.html`。静态版保留所有组件和下载功能，收藏与喜欢保存在当前浏览器。

线上托管版本使用平台账户登录。独立部署的 Node 服务继续提供邮箱及已配置的 Google、短信登录。

**快速查找**　按 ⌘ K 或 Ctrl K 搜索。悬浮预览，点击打开详情。右上角的放大按钮可以直接试用并切换相邻组件。设计总览保存在 docs/Motion-Kit-Boards.html，包含 94 项设计图板，图库另有 8 个基础控件。

**个性化**　在详情右上方调整参数，预览、用法、提示词与下载示例会同步更新。参数改动只保留到刷新页面。用「复位」重播动画，用「恢复示例值」清除自定义参数。组件支持系统的减少动态效果偏好。

## 运行和构建

在仓库根目录或完整交付包的 `source/` 下使用 Node.js 24。静态构建和打包依赖已随项目提供。

```sh
node build.cjs --site-only
node test-gallery.cjs
node build.cjs
```

- 第一条命令生成 `docs/` 静态网站和 `dist/public/` 自托管网站。第二条校验目录和素材。
- 第三条额外生成 `dist/Motion-Kit-Studio.zip`，内含 `components/`、`registry.json`、`AI-Prompts.md`、`fonts/`、`source/` 与可选的 `deploy/` 服务。
- 如需跨设备同步喜欢和收藏，构建后运行 `node server.cjs`。配置方式见源码目录的 `DEPLOY.md`。静态预览可以独立使用。
- 可选测试工具只用于生成封面和浏览器测试。先运行 `npm install` 和 `npx playwright install chromium`，再运行 `npm run test:browser`。用 `node thumbnails.cjs gel-switch` 重新生成单项封面，随后重新构建网站。`npm run previews` 会更新所有封面。

## GitHub Pages

把仓库推送到 GitHub 后，在仓库 Settings → Pages 中选择 Deploy from a branch，分支选择 `main`，目录选择 `/docs`。保持 `index.html`、`Motion-Kit-Boards.html` 和 `.nojekyll` 在同一目录。更新源码后重新执行构建并提交 `docs/` 的改动。[GitHub Pages 配置说明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 修改组件

| 路径 | 用途 |
| --- | --- |
| `src/`、`meta/` | 自定义元素、默认属性、事件、示例和提示词 |
| `media/`、`thumbs/` | 原始媒体及 800 × 500 的 WebP 封面 |
| `index.tpl`、`site.css`、`site.js` | 画廊、搜索、预览、设置和下载 |
| `core.js`、`build.cjs` | 生成独立组件、适配器、文档和静态文件 |
| `boards/` | 设计图板模板、清单和生成器 |
| `vendor/` | JSZip 与选用的 Lucide 图标数据 |

从网页点击「下载组件」即可得到单项 ZIP。包内的 `demo.html` 可离线试用。复制的 JS 和下载的 JS 都已内嵌用到的音频和图片。要替换素材，可以改动 `editable.js` 并让 `media/` 与宿主 HTML 同级。

## 素材与许可

项目代码采用 [MIT](LICENSE)。字体、第三方图标、JSZip、pako 与外部照片按各自许可分发，详情见 [NOTICES.txt](NOTICES.txt)。Inter Tight 使用 SIL OFL，中文沿用设备字体。File Pocket 与 Gel Switch 使用 CC0 风景摄影。演示中还包含 AI 生成的虚构人物与物品素材。灵感来源筛选用于标明参考方向，条目为本项目的独立实现。

## 接入现有网站

### 方式一 · 直接放置组件

只取需要的目录。以任务卡片为例，将 components/task-card/task-card.js 放到网站的 /ui/ 目录，在展示位置写入下列代码。

```html
<script src="/ui/task-card.js"></script>
<motion-task-card heading="Today" checked="1"></motion-task-card>
<script>
  document.querySelector('motion-task-card')
    .addEventListener('task-change', e => console.log(e.detail.checked))
</script>
```

每个 JS 文件都自行注册自定义元素，使用 Shadow DOM 隔离内部样式，无需外部图标库、样式表或 CDN。自定义元素可以在同一页重复使用。Action Cluster 包含八个子控件的注册代码，可以单独复制。所有元素都检查重复注册。同名元素已存在时，浏览器沿用第一个注册的实现。

### 方式二 · React / TypeScript

把配套的 JS 和 TSX 放在一起，参考组件文件夹内的 README.md。适配器使用 React Hooks，由项目提供 React 和类型声明。属性通过 setAttribute 设置，事件通过 addEventListener 绑定和清理。JSON 参数请使用 JSON.stringify 传入字符串。

```tsx
"use client";

import MotionTaskCard from "./components/task-card/MotionTaskCard";

export default function Example() {
  return (
    <MotionTaskCard
      heading="Today"
      checked={1}
      tasks={JSON.stringify(["草图", "原型", "交付"])}
      onTaskChange={event => console.log(event.detail)}
    />
  );
}
```

### 方式三 · 嵌入演示或组件目录

打开静态站或自托管站后，在入口地址末尾添加 #task-card 可直接打开指定条目的文档。添加 ?embed=task-card 可只显示交互预览。

```html
<iframe
  src="/?embed=task-card"
  title="任务卡片"
  loading="lazy"
  style="display:block;width:100%;height:470px;border:0"
></iframe>
```

嵌入整页会加载全套资源。大量卡片同屏时，优先采用方式一并按需加载 JS。事件默认只在当前文档内冒泡。父页面需要直接处理回调时，请在父页面中注册组件。

### 用自己的组件库外壳

完整交付包根目录的 registry.json 是一个数组，包含 slug、分类 group、名称 title 和 zh、说明 desc、操作提示 hint、用法 example、提示词 prompt、属性 props、事件 events、组件入口 entry、适配器 adapter 和独立示例路径 demo。所有路径相对于包根目录。字段 origin 表示参考方向，icon 表示图标名。

```js
const catalog = await fetch("/motion/registry.json").then(r => r.json());
const item = catalog.find(x => x.slug === "task-card");
await import("/motion/" + item.entry);
const widget = document.createElement(item.tag);
widget.setAttribute("checked", "1");
widget.addEventListener("task-change", e => console.log(e.detail.index));
document.querySelector("#preview").replaceChildren(widget);
```

## 在线体验

- 已发布站点 https://mose-lol.hemouren666.chatgpt.site
- 项目域名 https://mose.lol （正在完成 DNS 解析验收）
- GitHub Actions 会构建并验证全部 102 个组件，生成静态站点下载包。

## 添加组件

1. 在 `src/` 新增独立的自定义元素实现。
2. 在 `meta/` 添加名称、示例、属性、事件和 AI 提示词。
3. 在 `thumbs/` 添加预览图，运行构建和校验。
4. 如需加入设计图板，更新 `boards/manifest.json`。

页面、接口文档和下载包由同一份组件元数据生成。每个组件提供原生 JS、React 适配器、独立示例与 AI 提示词。

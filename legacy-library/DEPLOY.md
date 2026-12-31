# Mose · 部署与账户同步

## 选择部署方式

**静态版**适合 GitHub Pages 和本地浏览。直接打开离线包中的 `index.html`，或从源码目录运行 `node build.cjs --site-only` 后发布 `docs/`。首页、组件详情、源码、AI 提示词和下载对所有人开放。喜欢和收藏保存在当前浏览器，不需要账户服务。

**自托管版**增加可选的账户同步。使用 Node.js 24 和内置 SQLite。部署包中的 `server.cjs` 和 `public/` 即可启动，保留 `server-test.cjs` 可随时运行测试。主页和媒体由同一服务提供。未登录的用户也能使用全部组件和下载功能。

## 本机验证

在含有 `server.cjs` 的目录运行下列命令。从源码仓库启动时，先执行 `node build.cjs --site-only`，服务会读取 `dist/public/`。

```sh
node server-test.cjs
node server.cjs
```

默认访问 [本地预览](http://127.0.0.1:8080)。首次运行会在 `public/` 的同级目录创建 `private/members.sqlite`。默认只监听本机。改端口可运行 `PORT=3181 node server.cjs`，再打开 `http://127.0.0.1:3181`。浏览器地址的主机与端口应与 `SITE_URL` 一致。

Mac 完整交付包可双击「启动 Mose.command」。启动器使用本机端口 3181 和独立的 `private/preview.sqlite`，只启用邮箱和密码。按 Control + C 停止。仅运行测试可执行 `zsh "启动 Mose.command" --check`。

`server-test.cjs` 使用内存库、临时目录和模拟的第三方响应。它检查访客能否获取每项组件的源码与提示词、账户与收藏隔离、重新启动后的数据、会话过期、Google 登录回调和短信验证码。运行时不会读取正式数据库或触发外部登录及验证码发送。

## 从早期版本升级

1. 先备份私有数据库和配置，停止旧服务。替换服务文件与完整的 `public/` 目录，保留原有 `private/` 目录或沿用原 `DB_PATH`。
2. 服务只读写账户、会话、登录验证和个人收藏数据。旧版本额外建立的表会原样保留。新版本不会更改第三方服务里的设置。
3. 运行测试并重启，检查原有账户能否登录、原收藏能否显示。上传源码前请排除私有数据库、临时测试账户、环境变量文件、日志和备份。

## 域名接入

1. 选定唯一的正式地址。下面用 `https://studio.example.com` 演示，替换成实际域名。依托管平台要求设置 DNS 和 HTTPS，将其他别名重定向到此地址。SITE_URL 只接受站点根地址，不带路径、参数或片段。
2. 在服务器上建立可写、持久化的私有文件夹，例如 `/data/motion-kit`。升级服务时沿用原来的 DB_PATH，保留数据库与备份。请勿将本地测试账户迁入正式站点。

```sh
SITE_URL=https://studio.example.com PORT=8080 DB_PATH=/data/motion-kit/members.sqlite node server.cjs
```

3. 反向代理将所有请求转发给同一个 Node 进程，保留 Host、Origin、Cookie、Set-Cookie 和请求体。以下为同机 Nginx 的 location 示例，放在已配置 HTTPS 的站点内。此示例让代理覆盖客户端自带的 X-Real-IP。只有同机代理**已覆盖该头**时才给 Node 增加 `TRUST_LOCAL_PROXY=1`，让同一代理后的登录、短信限流按用户来源分别计算。默认忽略来源请求头。若前面还有 CDN，代理看到的地址可能是 CDN 节点地址。

```nginx
location / {
    proxy_pass http://127.0.0.1:8080;
    proxy_set_header Host $http_host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_cache off;
    access_log off;
}
```

4. 访问首页、`/Motion-Kit-Boards.html` 和 `/api/me`。确认访客能直接下载组件，登录后可收藏、退出并在重新登录后查看收藏。确认 `/private/members.sqlite` 返回 404。更换主域后，旧域名下的浏览器 Cookie 不会自动迁移，用户需重新登录。

## 登录方式与配置

生产环境通过服务端环境变量或主机的密钥管理工具提供配置。修改后重启 Node 进程。下列示例中的尖括号仅表示占位符。未使用的登录方式应省略整组变量。不要将私钥、OAuth 密钥、短信令牌、SQLite 数据库或其 WAL 文件打包进前端或代码仓库。

### 邮箱

默认启用。密码经随机盐与 scrypt 处理。会话只在服务端保存摘要，浏览器使用 HttpOnly Cookie，最长 14 天。用户退出时撤销对应会话。邮箱是账户名，当前未发送邮箱验证或密码重置邮件。需要验证邮箱所有权时，先接入自己的邮件投递和恢复流程。

### Google

1. 按 [Google OpenID Connect 文档](https://developers.google.com/identity/openid-connect/openid-connect) 创建 Web 应用 OAuth 客户端并配置授权页面。测试阶段把测试账户加入许可列表。授权重定向 URI 必须与 `SITE_URL/api/google/callback` 完全一致，例如 `https://studio.example.com/api/google/callback`。本机测试使用实际协议、地址和端口，如 `http://127.0.0.1:3181/api/google/callback`。
2. 配置两项服务端变量。服务端只请求 openid 和 email。通过授权码、PKCE、绑定当前浏览器的一次性 state 和 nonce 发起登录，并按 [Google ID Token 验证说明](https://developers.google.com/identity/sign-in/web/backend-auth) 使用 Google 公钥验证签名、签发者、客户端 ID 和有效期。身份按 sub 关联，邮箱仅作联系信息。反向代理日志请排除回调链接的查询参数。

```text
GOOGLE_CLIENT_ID=<Web 客户端 ID>
GOOGLE_CLIENT_SECRET=<Web 客户端密钥>
```

### 手机短信

1. 在 [Twilio Verify](https://www.twilio.com/docs/verify/api/verification) 建立 Verify Service，启用短信和所需地区，先核对发信限制、允许地区与费用。服务端调用 [Verification Check](https://www.twilio.com/docs/verify/api/verification-check) 校验短信挑战。凭证齐全后，请只使用自己控制的测试号码做联调。
2. 提供下列三项变量。使用 E.164 格式的国际号码。同一个浏览器和手机号须在 10 分钟内完成校验，服务商若设更短期限则取其限制。每次最多 5 次尝试，每个号码限每分钟一次、每小时 5 次，全服务每小时最多 100 次发送请求。发送验证码可能产生费用。开启服务商地区白名单、防滥用限制和费用通知，详见 [Verify 使用建议](https://www.twilio.com/docs/verify/developer-best-practices)。

```text
TWILIO_ACCOUNT_SID=<AC 开头的账户 SID>
TWILIO_AUTH_TOKEN=<服务端令牌>
TWILIO_VERIFY_SERVICE_SID=<VA 开头的 Verify Service SID>
```

三种方式对应独立账户。即使 Google 返回相同邮箱，也不会与自行注册的邮箱账户合并。请使用原登录方式访问已有收藏。

### 对接接口

同源 GET `/api/me` 返回 authenticated、providers、provider、email 或 phone、likes 和 saved。POST 请求使用 `application/json`，并携带同源 Cookie。Google 和手机功能没有配置时 providers 对应字段为 false。

| 接口 | 请求体与结果 |
| --- | --- |
| POST /api/register、/api/login | 传入 email 与 password，成功时设置会话 |
| POST /api/google/start | 传入空对象，跳转到返回的 url，回调成功后重新查询 /api/me |
| POST /api/phone/start、/api/phone/verify | 先传入 phone，再传入相同 phone 和字符串 code |
| GET /api/library | 返回当前账号的 likes 和 saved 数组 |
| POST /api/library | 传入 kind（likes 或 saved）、slug 和布尔值 active。幂等更新单项并返回两个列表 |
| POST /api/logout | 传入空对象，撤销会话 |

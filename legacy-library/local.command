#!/bin/zsh
# Open the local, email-only preview. Keep test accounts separate from any deployment.
set -eu
cd "$(dirname "$0")"
if [[ -f "Motion-Kit-Server/server.cjs" ]]; then
  cd Motion-Kit-Server
elif [[ -f "deploy/server.cjs" ]]; then
  cd deploy
fi
if [[ ! -f "server.cjs" || ( ! -f "public/index.html" && ! -f "dist/public/index.html" ) ]]; then
  echo "请先运行 node build.cjs --site-only，或把启动文件放在 Motion-Kit-Server 或 deploy 目录旁。"
  exit 1
fi
node_bin=""
for candidate in "$(command -v node || true)" "/opt/homebrew/bin/node" "/usr/local/bin/node" "$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node" "/Applications/ChatGPT.app/Contents/Resources/node"; do
  if [[ -x "$candidate" ]] && "$candidate" -e 'process.exit(Number(process.versions.node.split(".")[0]) >= 24 ? 0 : 1)' >/dev/null 2>&1; then
    node_bin="$candidate"
    break
  fi
done
if [[ -z "$node_bin" ]]; then
  echo "未找到可用的 Node.js 24，请安装 Node.js 24 后重新打开。"
  exit 1
fi
if [[ "${1:-}" == "--check" ]]; then
  exec "$node_bin" server-test.cjs
fi
exec "$node_bin" - <<'NODE'
const {createStudio} = require('./server.cjs');
const http = require('node:http');
const {execFile}=require('node:child_process');
process.umask(0o077);
const port=3181,url='http://127.0.0.1:'+port;
require("node:fs").mkdirSync("private",{recursive:true});
const app=createStudio({env:{SITE_URL:url,PORT:port},file:require('node:path').resolve('private','preview.sqlite')});
const server=http.createServer(app.handler);
server.once('error',error=>{
  console.error(error.code==='EADDRINUSE'?'本机 3181 端口已被占用。如果已打开 Motion Kit，请使用原有的窗口。':error.message);
  app.db.close();
  process.exitCode=1;
});
server.listen(port,'127.0.0.1',()=>{
  console.log('Motion Kit 3.5 已启动   '+url+'\n本机预览可注册邮箱账户，喜欢与收藏可按账户保存。\n请保持本窗口开启，按 Control + C 停止。');
  execFile('/usr/bin/open',[url],error=>{if(error)console.log('请在浏览器打开 '+url)});
});
for(const sig of ['SIGTERM','SIGINT'])process.once(sig,()=>server.close(()=>app.db.close()));
NODE

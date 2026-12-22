function titleCase(s) {
  return s.split('-').map(v=>v[0].toUpperCase()+v.slice(1)).join('');
}
function widget(d) { return 'Motion'+titleCase(d.slug); }
function sourceFor(d,assets) {
  return "if (typeof window !== 'undefined' && window.customElements) {\n"+
    d.src.replace(/media\/[\w.-]+\.(?:webp|mp3|wav|png|jpg)/g,key=>assets[key]||key) + "\n}\n";
}
function jsx(d){
  const component=widget(d);
  const props=d.props.map(([p,t])=>`  "${p}"?: ${t==='number'?'number | string':t==='boolean'?'boolean | string':'string'};`);
  const handlers=d.events.map(([key])=>'on'+titleCase(key));
  const lines=d.events.map(([key],i)=>`    if (${handlers[i]}) el.addEventListener("${key}", ${handlers[i]} as EventListener);`);
  const cleanup=lines.map(v=>'  '+v.replace('addEventListener','removeEventListener'));
  return `"use client";

import { createElement, useRef, useEffect, type ReactNode, type CSSProperties } from "react";
import "./${d.slug}.js";

export interface ${component}Props {
  className?: string;
  style?: CSSProperties;
  id?: string;
  children?: ReactNode;
${props.join('\n')}
${handlers.map(handler=>'  '+handler+'?: (event: CustomEvent) => void;').join('\n')}
}

export default function ${component}(props: ${component}Props) {
  const ref = useRef<HTMLElement | null>(null);
  const { ${handlers.concat(['children','className','id','style','...attributes']).join(', ')} } = props;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
${lines.join('\n')}
    return () => {
${cleanup.join('\n')}
    };
  }, [${handlers.join(', ')}]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    for (const key of ${JSON.stringify(d.props.map(([key])=>key))} as const) {
      const val = attributes[key];
      if (val == null) el.removeAttribute(key);
      else if (el.getAttribute(key) !== String(val)) el.setAttribute(key, String(val));
    }
  }, [attributes]);

  return createElement("motion-${d.slug}", {
    id, style, ref, class: className
  }, children);
}
`;
}
function sample(d,react=false){
  const event=d.events[0]?.[0], tag='motion-'+d.slug;
  if(react) {
    const name=widget(d);
    const attrs=(d.example.match(/ [\w-]+="[^"]*"/g)||[]).map(v=>'     '+v).join('\n');
    return `"use client";

import ${name} from "./${name}";

export default function Demo() {
  return (
    <${name}
${attrs?attrs+'\n':''}${event?'      on'+titleCase(event)+'={(event) => console.log(event.detail)}\n':''}    />
  );
}`;
  }
  return `<script src="./${d.slug}.js"></script>
${d.example}` + (event ? `

<script>
  document.querySelector("${tag}")
    .addEventListener("${event}", (event) => {
      console.log(event.detail);
    });
</script>`:'');
}
function demoPage(d,base=''){
  return `<!doctype html>
<html lang="zh-CN">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${d.title} · Mose</title>
<style>
@font-face{font-family:"Inter Tight";font-weight:100 900;font-display:swap;src:url("${base}fonts/InterTight.ttf") format("truetype")}
body{margin:0;min-height:100svh;box-sizing:border-box;display:flex;align-items:center;justify-content:center;flex-direction:column;padding:22px 12px;gap:26px;background:oklch(0.97 0.005 260);color:#646566;font:14px/1.6 "Inter Tight",system-ui;font-feature-settings:"ss01","cv11"}
p{margin:0;text-align:center}
</style>
<body>
${sample(d)}
${['print-folio','track-lab','type-stretch','ink-stream'].includes(d.slug)?'':'<p>'+d.hint+'</p>'}
</body>
</html>`;
}
function docs(d){
  return `# ${d.title} · ${d.zh}

${d.desc} ${d.hint}

双击 demo.html 试用。复制 ${d.slug}.js 到站点，无需额外安装依赖。图片和音频已内嵌。示例页从交付包的 fonts 目录加载 Inter Tight，接入时在主页面引入相同字体即可，缺少字体时自动回退到系统字体。使用自定义资源时请换成你自己的地址。

## HTML

`+'```html\n'+sample(d)+'\n```\n'+`
## React + TypeScript

把 ${widget(d)}.tsx 和 ${d.slug}.js 放在示例文件同一目录。React 由宿主项目提供。JSON 属性传入 JSON.stringify 的字符串。

`+'```tsx\n'+sample(d,true)+'\n```\n'+`
## 属性

| 属性 | 类型 | 默认值 | 用途 |
|---|---|---|---|
${d.props.map(row=>'| '+row.map(v=>String(v).replaceAll('|','\\|')).join(' | ')+' |').join('\n')}

## 事件

${d.events.map(([e,s])=>'- **'+e+'**  '+s).join('\n')}
${d.slots?'\n## 插槽\n\n'+d.slots.join('、')+' 可放入自定义页面内容。\n':''}
业务数据由宿主处理。监听上面的 CustomEvent 即可取得 detail。演示状态仅保存在当前页面。

## AI 提示词

${d.prompt}
`;
}
function filesFor(d,assets,base=''){
  return {
    [''+d.slug+'.js']:sourceFor(d,assets),
    [widget(d)+'.tsx']:jsx(d),
    'demo.html':demoPage(d,base),
    'prompt.txt':d.prompt,
    'README.md':docs(d)
  };
}
function catalog(data){
  return JSON.stringify(data.map(({src,...d})=>({...d,tag:'motion-'+d.slug,entry:'components/'+d.slug+'/'+d.slug+'.js',adapter:'components/'+d.slug+'/'+widget(d)+'.tsx',demo:'components/'+d.slug+'/demo.html'})),null,2)
}
function promptBook(data){return '# Mose · 组件提示词\n\n每一段都可以单独复制给代码生成工具。需要图片或音乐时，请同时提供压缩包中 media 或 source/media 目录下的对应文件。\n\n'+data.map(d=>'## '+d.title+' · '+d.zh+'\n\n'+d.prompt.replace(/<motion-[^>]+>/g,t=>String.fromCharCode(96)+t+String.fromCharCode(96))).join('\n\n')+'\n'}
function contents(data,assets){
  const files={'registry.json':catalog(data),'AI-Prompts.md':promptBook(data)};
  for(const d of data)for(const [key,value] of Object.entries(filesFor(d,assets,'../../')))files['components/'+d.slug+'/'+key]=value;
  return files;
}

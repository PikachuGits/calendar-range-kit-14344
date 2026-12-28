# 帧间组件库与示例

在本目录使用 Node.js 22.22.3 和 npm 10.9.8。首次补齐 npm 包与 Chromium 时需要对应下载源可达或已有缓存。运行依赖仅为浏览器和 127.0.0.1 本地端口。无需框架、设计软件或业务账号。下列命令在 macOS 或 Linux 的 shell 运行。

```sh
npm ci
npx playwright install chromium
npm run build
npm test
npm run replay
npm run audit:files
PORT=0 npm run preview
```

打开终端打印的地址，Ctrl+C 关闭。开发时用 `PORT=0 npm run dev` 监视源码和输入，看到更新提示后刷新页面。预览默认端口 4173，开发默认 5173。可把 dist 整个目录挂到任意 HTTP 路径，如 /studio/calendar/，保留末尾斜线。ES 模块和 JSON 读取需要 HTTP。构建读取 ../inputs 内的 case.json、tokens.json、assets，复制 src 原生模块并生成 palette.css，完全不读设计稿。测试使用 ../rubric，保留同级目录关系。

## 入口与接入

- `./` 是排期工作台。拖动从周五 1 日至周一 11 日，松手后按方向键验证焦点。输入天数并点应用，点击重置恢复最近一次合法初值。
- `./?view=pair` 是双棚对照。A 棚从 1 日起，B 棚从 14 日起，重置、播报、编辑错误和剪贴板分别作用于所属棚。
- `./?view=lab` 是隔离示例。组件使用容器宽度，只有一个实例，用于检验较窄的嵌入位置。
- 页头指南含键盘路径。复制排期由用户点击触发，剪贴板不可写时显示可全选的本地文本。刷新恢复输入文件，未连接存储或同步服务。

复用时在已加载本地字体、palette.css、style.css 的页面提供空的 section.slot。导入 `createPicker`，确保每个 id 为不同的可信短标识。外部数据应先用 `validate` 对整份输入校验，返回空串即有效。下例在 dist 同级页面的 module 脚本内运行。

```js
import { createPicker, validate } from './picker.js'
const config = await (await fetch('./case.json')).json()
const issue = validate(config)
if (issue) throw new Error(issue)
const widget = createPicker(document.querySelector('.slot'), 'A', config, 'lab')
console.log(widget.read())
// 卸载时调用 widget.destroy()
```

已挂载页面在控制台执行 `window.planner.read()`，每项包含 start、end、x、rows、preview 和 committed，返回的是副本。预览值和上次提交值可同时观测。用 `window.planner.load(data)` 重新载入完整对象。成功返回 true 并更新重置基点，失败返回 false，显示具体字段并保留上次有效视图。页面限定五月，不提供翻月。输入字段见 [交互规范](../inputs/guide.md)。

## 测试输出

`npm test` 生成 .checks/test，`npm run replay` 生成 .checks/replay。各含 report.json 和 index.md，保留可直接打开的完整 PNG。测试每次先核对封存证据，修改作品可在副本操作。若要复现故障，单独执行 `npm run fault`，或 `node ../rubric/tests/run.mjs paint-fault`，两者应在第 2 步退出 1。故障只在当次上下文内生效。根目录 `node verify.mjs` 自动在空目录安装、测试、检查预览与开发、注入并验证两种反例和一次缺证，成功退出 0。归档指纹针对本次交付版本，改写后的版本会有意触发文件审计差异。

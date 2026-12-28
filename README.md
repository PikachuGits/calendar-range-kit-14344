# 日历连选器 · 帧间棚拍排期

### 1. 一道完整的「UI 组件库复刻·Visual Coding 参考设计复刻·困难」题：原始需求、输入素材、参考成品、rubric 四部分齐全，放一个目录/仓库。

[原始委托](brief/commission.md) 分两轮列出 R01–R09。[原始输入](inputs/case.json) 含两棚初值，配套 [字段字典与标注](inputs/guide.md)、[分层状态稿](inputs/design/states.svg)、[参考源码](reference/src/picker.js) 和 [是非判据](rubric/README.md)。在 reference 执行 `npm run audit:files`，四部分须全部存在且来源、证据与相对路径可核。实交 4/4，双尺寸各三态各有 SVG 和 PNG，另有组件状态总览。**发题时只发 brief/ 和 inputs/**，其余目录与根文件留给评测方。

### 2. 参考成品能在干净环境启动运行，与原始需求逐条对应，达可交付水准。

根目录执行 `node verify.mjs`。在无依赖、无 dist 的副本中重装、重建并验证。通过条件是正常命令退出 0，两种本地服务双屏 HTTP 均为 200，R01–R09 全部满足。Node 22.22.3、Chromium 160.0.8195.19 实测四次 HTTP 200，资源错误 0，输入 3→11→3 天，显示和画面均 1→3→1 行。[安装与服务日志](rubric/evidence/clean/session.log) · [桌面预览](rubric/evidence/clean/preview-wide.png) · [手机预览](rubric/evidence/clean/preview-compact.png) · [R 项逐条核验](ACCEPTANCE.md)

### 3. rubric 对视觉、功能、定量结果各有可判定（是/否）的达标条件。

在 reference 执行 `npm test` 和 `npm run replay`。1280×900、390×844 各默认、焦点、完成三态，锚点 ≤1 CSS px、指定纯色每通道差 ≤2，原始误差 <0.000001。实测 462 组锚点最大偏差 0，纯色最大通道差 0，连续和三次独立构建误差 0。2079 项正向断言均通过。单独执行 `npm run fault` 应退出 1，首错为第 2 步期望 3 实测 1。[独立期望](rubric/expected.json) · [逐项日志与截图](rubric/evidence/test/index.md) · [差异热图](rubric/evidence/test/heat/compact-done.png) · [反例](rubric/evidence/fault/index.md)

### 4. 附素材来源与授权说明（覆盖训练并允许改写）。

核对 [逐文件来源、许可与指纹](SOURCES.md)，在 reference 执行 `npm run audit:files`。要求所有文件登记、直接和间接包版本与锁一致、上游许可通知无缺失，原创材料允许 AI 训练、评测及改写加工。实交 [19 个本地字体分片及 OFL](inputs/assets/OFL.txt)、[3 个锁定 npm 包](reference/package-lock.json)、[13 份上游原文](rubric/licenses/) 和原创授权。审计逐字节核对上游通知，并验证全部封存截图还原后的像素。

### 5. 属指定场景与题型，不与其他单重复。

按 [独立性对照](rubric/uniqueness.md) 复核输入、关键动作和答案能否同时替代。运行 `npm test`，周五起选 3/4、10/11 天的周行数须分别为 1/2、2/3，反拖至 1 日焦点归 1，两棚重置互不影响。实测全符，表内 10 个其他题材均无法同时替代。参看 [双棚页](rubric/evidence/test/shots/wide-pair-key.png) 和 [高亮失真实例](rubric/evidence/paint-fault/shots/wide-done.png)。

## 本地打开

```sh
cd reference
npm ci
npx playwright install chromium
npm run build
npm test
PORT=0 npm run preview
```

打开终端打印的回环地址。开发预览用 `PORT=0 npm run dev`，停止用 Ctrl+C。首次安装要有 npm 及浏览器下载访问能力或既有缓存。应用运行只读本地文件。详列 [接入说明](reference/README.md)。默认展示五月固定月历，单击选一天，拖动跨周，或 Tab 进入网格并用 Shift 加方向键。页头可切换双棚、隔离实例和键盘指南。复制排期只处理当前棚已提交的模拟数据。

## 三组可独立复算的对照

|操作|选区天数 x|占用的日历行|高亮覆盖周行数|
|---|---:|---|---:|
|首次打开|3|第一行|1|
|应用修改|11|第一、二、三行|3|
|重置|3|第一行|1|

2026 年 5 月 1 日是周五，周一起列，首行已有四个上月补位。固定从 1 日出发时，可在浏览器控制台单独复算下列代码，结果为 true。不同起点按实际日期格核算，测试采用独立周表。

```js
const samples = [3, 11, 3]
const expected = [1, 3, 1]
const measure = x => Math.ceil((4 + x) / 7)
const actual = samples.map(measure)
actual.every((v, i) => Number.isFinite(v) && Math.abs(v - expected[i]) < 1e-6)
```

![桌面完成态](rubric/evidence/test/shots/wide-done.png)

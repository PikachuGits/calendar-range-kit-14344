# 日历连选器验收记录

本次按全项通过制执行，正常项 2079 条均通过。故障与缺证检查以拒绝为成功条件，单独列出。所有测试使用虚构排期和本机浏览器，未进行真人试用或实体设备测试。

## 1. 一道完整的「UI 组件库复刻·Visual Coding 参考设计复刻·困难」题：原始需求、输入素材、参考成品、rubric 四部分齐全，放一个目录/仓库。

**是。** 四部分逐目录核查为 4/4。[委托](brief/commission.md) 定义棚拍统筹的首次需求和后续改期，[case.json](inputs/case.json) 是运行时初始数据。[设计说明](inputs/guide.md) 包含可编辑图层、坐标、变量、字段、手势和取消语义。[可运行源码](reference/src/) 及 [构建物](reference/dist/) 与 [评测材料](rubric/README.md) 分离。把前两个目录单独取出，只依靠其中的稿件、素材、字典和委托即可作答。两棚分别从 1 日和 14 日起，默认 3 天与 7 天。

## 2. 参考成品能在干净环境启动运行，与原始需求逐条对应，达可交付水准。

**是。** 复查入口为根目录 `node verify.mjs`，从头创建临时副本，排除 node_modules、dist 和 .checks。单步操作在 reference 下运行。下表源自一次独立的 [空目录实测日志](rubric/evidence/clean/session.log)。本机 macOS arm64，Node 22.22.3，npm 10.9.8，Playwright 1.66.0，Chromium 1259 版本 160.0.8195.19，浏览器上下文 zh-CN，DPR 1，缩放 100%。npm 与浏览器工件可用本机缓存。首次无缓存需要下载，未承诺断网安装。

|检查项|操作与通过线|实测与证据|
|---|---|---|
|空目录安装|无依赖、无构建物、无旧测试输出，执行 `npm ci` 与 `npx playwright install chromium`，均须退出 0|安装 3 包，两个命令均 0，浏览器成功启动|
|静态构建|执行 `npm run build`，dist 资源为相对路径，无远程素材|退出 0，组件测试挂在 /local/frame/ 子目录，页面可完整渲染|
|启动预览|执行 `PORT=0 npm run preview`，输出本地地址，入口与资源正常|当次端口 59009。[1280×900](rubric/evidence/clean/preview-wide.png)、[390×844](rubric/evidence/clean/preview-compact.png) HTTP 均 200，各资源错误 0|
|启动开发|执行 `PORT=0 npm run dev`，独立起服|当次端口 59070。[1280×900](rubric/evidence/clean/dev-wide.png)、[390×844](rubric/evidence/clean/dev-compact.png) HTTP 均 200，各资源错误 0|
|实际操作|两服务各在两屏应用 11 并重置，初始、变更、复原均须一致|四次均 1→3→1 行，服务均由探针自行停止|
|自动验收|执行 `npm test` 和 `npm run replay`，正常项全部通过，非零即否|2079 与 158 项分别通过，均退出 0。[主测报告](rubric/evidence/test/report.json)|
|复验与归档|执行 `npm run audit:files`，指纹、许可证、热图、报告及还原像素均需吻合|[逐文件表](SOURCES.md) 覆盖整包，正向 141 张图和两类反例各 2 张逐像素核验，90 张使用透明差分|

### R01–R09 原始需求追踪

阅读 [原始委托](brief/commission.md) 后，可在 [逐次验收日志](rubric/evidence/test/index.md) 搜索下表中的英文短编号。每项提供独立期望、实际操作后的数值、是非以及对应截图。R01–R08 的跨周、日期、行数和焦点检查均在真实 Chromium 完成。

|需求|实现位置|动作和通过条件|实测 / 证据|
|---|---|---|---|
|R01 组件与三态|[结构](reference/src/index.html)、[样式](reference/src/style.css)、[组件](reference/src/picker.js)|对齐两种画板，默认、Tab 首入、应用 11。关键框误差 ≤1 px，指定纯色通道差 ≤2，无重叠|是，六次 77 组，最大偏差 0，纯色最大差 0。[图与读数](rubric/README.md)|
|R02 月历起点|[构建输入](reference/scripts/build.mjs)、picker.js 的 calendar 与 range|核对五月、周一首列、前四格不可选、周五起选、首尾计入|是，grid 读得四个禁用格，1–3 日均选中，周行 1。[初装](rubric/evidence/test/shots/wide-default.png)|
|R03 连续手势|picker.js 的 begin、hit、release、cancel 和指针事件|1→11 跨周松手，反拖、再按、出界、失捕获、触摸与取消。捕获中应有临时态，松手落点获焦，取消回滚|是，捕获 1 次且预览未改提交，拖完焦点 11，反向焦点 1；22→8 焦点 8。二指测试焦点 7。[预览](rubric/evidence/test/shots/compact-preview.png) / [触摸](rubric/evidence/test/shots/compact-touch-multi.png)|
|R04 键盘与辅助反馈|picker.js 的 point、keydown、paint，[入口与指南](reference/src/app.js)|单 Tab 入口，方向与首尾、Shift 跨锚、空格确认与 Esc 取消。切换两屏，焦点和草稿不丢，复制正确|是，聚焦 11，保留草稿 19，错误关联字段、日期可访问名称和状态区均通过。[键盘](rubric/evidence/test/shots/wide-key-done.png) / [指南](rubric/evidence/test/shots/compact-guide.png) / [手动复制](rubric/evidence/test/shots/compact-fallback.png)|
|R05 多实例|app.js 的 load 与 picker.js 的 createPicker|打开组件示例和双棚。B 输入空，A 应用 11；B 重置后 Shift 下移，再重置 A，B 保留选区|是，错误只在 B，A 为 11 天，B 后续 14–21 仍保留。再重置 B 回 14–20。[隔离](rubric/evidence/test/shots/wide-lab.png) / [双棚](rubric/evidence/test/shots/wide-pair-a.png)|
|R06 改期与边界|picker.js 的 apply、commit、maximum|输入 11，重置两次，回车及步进检查 3/4、10/11、单日与整月。行数严格对应实际周|是，3/4→1/2，10/11→2/3，1/31→1/5。连续重置回 3 天 1 行。[4 日](rubric/evidence/test/shots/wide-limit-4.png) / [10 日](rubric/evidence/test/shots/wide-limit-10.png)|
|R07 同步与时序|picker.js 的 read、paint、commit、cancel|按住拖动时重置或提交 11，再释放旧事件。原始数、逐日线、日期、摘要、填色同步|是，stale 回 1–3，race 保留 1–11，后者三行，误差 0。[完成图](rubric/evidence/test/shots/compact-done.png) / [原始记录](rubric/evidence/test/report.json)|
|R08 失败语义|picker.js 的 validate、validation，app.js 的 error|拒绝非法文本、月末越界和损坏的 JSON 字段，保留有效画面。首次缺 x 则不挂载|是，双屏各 10 组文本、14 组载入及步进越界均拒绝。空串保持 11 天；初装缺 x 时实例数 0。[空串](rubric/evidence/test/shots/compact-invalid-0.png) / [缺字段](rubric/evidence/test/shots/wide-missing.png)|
|R09 交付和启动|[锁文件](reference/package-lock.json)、[本地服务](reference/scripts/server.mjs)、[根复验](verify.mjs)|Node 22 干净构建，无外部运行依赖，双模式双尺寸均正常，负例须被拒绝|是，四次 HTTP 200，正常命令退出 0，两个反例和一次缺证均退出 1。[操作日志](rubric/evidence/clean/session.log)|

## 3. rubric 对视觉、功能、定量结果各有可判定（是/否）的达标条件。

**是。** [判据与像素表](rubric/README.md) 分 V1–V4、F1–F11、Q1–Q6。独立期望源自 [五行公历表](rubric/expected.json)。x 为 3、11、3 时两端在连续上下文和重建上下文均读到 1、3、1，数值误差均为 0。6 张基准合计 4443480 像素，各画板超差占比最高 1.5172%，文字边缘独立列示且纳入总差异。缺任一要求或证据即否。

- `npm run fault` 拦截第二次读数前的提交，输入为 11，保留 1 行。第 2 步以原始读数期望 3、实测 1 首次判否并退出 1。[故障日志](rubric/evidence/fault/index.md)
- `node ../rubric/tests/run.mjs paint-fault` 只破坏后两行填色，原值和文字仍为 3。第 2 步画面期望 3、实测 1，退出 1。[画面拒绝](rubric/evidence/paint-fault/index.md)
- 根复验在临时副本移走一张热图，`npm test` 明确报告缺失的 heat/compact-done.png 并退出 1，随后恢复。三个负例均为有意拒绝，正式页面不带注入代码。

## 4. 附素材来源与授权说明（覆盖训练并允许改写）。

**是。** 逐文件核对 [SOURCES.md](SOURCES.md)，原创内容许可覆盖训练、评测、修改与再加工。所有字体随附 [完整 OFL](inputs/assets/OFL.txt)。测试依赖为两个直接包和一个间接包，连同内嵌依赖的上游原文存于 [许可证目录](rubric/licenses/)。`npm run audit:files` 核验锁定版本、通知原文、指纹、分发文件及证据。无业务凭证、真实排期或外部运行请求。

## 5. 属指定场景与题型，不与其他单重复。

**是。** 依据 [逐类对照](rubric/uniqueness.md)，输入是按周一排布的日期闭区间，关键动作是跨周连选、双向拖动和焦点恢复，输出须同时满足独立日期、填色周行数和实例隔离。实测周五起选 11 天，选区落到第三行的周一，焦点为 11。表内其他题材不能复用同一输入、操作和答案。适用范围为 UI 组件库复刻的困难级参考设计题。

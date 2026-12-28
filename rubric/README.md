# 逐项验收表

按 [独立数据](expected.json) 和 [输入规范](../inputs/guide.md) 评阅。以下每行均为独立门槛。实测列为本次参考实现的结论，其他实现必须独立执行这些动作。任一处不符、超时或缺证即判否。编号前缀 wide 与 compact 代表动作起始宽度。跳转到 [逐次日志](evidence/test/index.md) 搜索编号即可查看触发动作、期望、实测、是或否、对应截图。相同图片字节只保留一份，所以不同操作可以指向同一张图。

## 执行

在 reference 内完成依赖安装及构建后运行 `npm test`。测试采用固定 Chromium 1259 和本地字体，不读取成品的排版变量来生成期望。独立表写出五行真实日期，按每一行是否与日期集合有交集求期望；脚本不导入 picker.js。运行器只导入独立构建和 HTTP 服务函数。控制器使用浏览器鼠标、触摸协议、Tab 和按键驱动，读取公开接口、可见文本、ARIA、实际焦点与 PNG。其他实现可依据相同表手工复验，或在 inspect.mjs 和 scenario.mjs 中适配元素定位和公开读取接口。视觉测量需保留输入画板和比例。直接把设计 PNG、SVG 作为界面背景判否。

## 视觉

|编号|触发和达标条件|本次实测|
|---|---|---|
|V1|两种视口各在默认、Tab 首入月历、应用 11 后，外框、关键控件、日期和排期线共 77 组 x/y/w/h 各偏差 ≤1 CSS px|是，462 组最大 0|
|V2|相同画板原点，纯色取样的每通道差 ≤2，深色焦点环仅在焦点稿指定位置出现|是，桌面每态 9346 像素，窄屏 3093 像素，最大 0，6 次环判定均通过|
|V3|逐像素最大通道差大于 2 的比例 ≤3.5%，非文字差异 ≤1%，全图平均最大通道差 ≤2。SVG 复导同样检查|是，全图差异占比最高 1.5172%，均值最高 0.54594，复导超差 0 像素|
|V4|标题、图例、时长、输入、行数互不遮挡，无水平溢出。选区有文字、粗体、端点白点，焦点实线、预览虚线并标明预览中|是，[320 宽](evidence/test/shots/compact-minimum.png)、[按住预览](evidence/test/shots/compact-preview.png)、[焦点](evidence/test/shots/wide-focus.png)|

### 六次像素测量

差异热图用浅灰表示未超容差，灰色描出容差内差异。SVG 文字包围框各外扩 1 px，框内与任一四邻像素通道相差超过 8 的边缘差异记为蓝色抗锯齿候选，框内其余超差记橙色，框外超差记红色。这个边缘分类是估计，可能含字形位置细差，所有类别仍计入全图门槛。纯色另在日期、每条排期线内部、背景、纸面、摘要、按钮及指标条取矩形比较。锚点 JSON 含每个框的期望、真实坐标、最大偏差及超差统计。

|画板与原始截图|超差像素|文字边缘|文字其他|非文字|均值|热图 / 坐标|
|---|---:|---:|---:|---:|---:|---|
|[宽默认](evidence/test/shots/wide-default.png)|3985|3590|0|395|0.14643|[图](evidence/test/heat/wide-default.png) / [数](evidence/test/visual/wide-default.json)|
|[宽焦点](evidence/test/shots/wide-focus.png)|3985|3590|0|395|0.14643|[图](evidence/test/heat/wide-focus.png) / [数](evidence/test/visual/wide-focus.json)|
|[宽完成](evidence/test/shots/wide-done.png)|3830|3435|0|395|0.14405|[图](evidence/test/heat/wide-done.png) / [数](evidence/test/visual/wide-done.json)|
|[窄默认](evidence/test/shots/compact-default.png)|4994|4183|0|811|0.53817|[图](evidence/test/heat/compact-default.png) / [数](evidence/test/visual/compact-default.json)|
|[窄焦点](evidence/test/shots/compact-focus.png)|4994|4183|0|811|0.53817|[图](evidence/test/heat/compact-focus.png) / [数](evidence/test/visual/compact-focus.json)|
|[窄完成](evidence/test/shots/compact-done.png)|4894|4083|0|811|0.54594|[图](evidence/test/heat/compact-done.png) / [数](evidence/test/visual/compact-done.json)|

## 功能

|编号与日志键|操作 → 通过条件|参考实现|
|---|---|---|
|F1 grid / default|检查七列表头、补位、初值与可访问名称 → 周一在首列，前四格禁用，五月一日周五，焦点入口一个|是，A 为 1–3 日|
|F2 preview / capture / drag / reverse / next|按住 1 拖到 11 → 捕获生效，原提交仍是 3 天。释放到 11 → 焦点 11。反拖和立即再次按下 → 焦点各为落点|是，反向落 1，22→8 落 8|
|F3 back / outside / cancel / lost / blur / right / disabled|出界返回提交，网格外松开、Esc、丢捕获、模拟窗口失焦、副键及补位不能误提交|是，保留 3–5 日|
|F4 touch-preview / touch-end / touch-cancel / touch-multi|触摸跨周，系统取消回滚，二指不能抢占|是，1–11 取消后仍保留，反拖 16 至 7 焦点在 7|
|F5 lower / move / extend / reanchor / upper|方向、Home、End、Ctrl、Page 和 Shift 连选，夹取、换锚、越过起点|是，越锚 5–11，换锚 4–10，首末焦点 1、31|
|F6 key-preview / key-escape / key-done / leave / resize / resize-draft|回车、空格、Tab、Escape 和切换视口 → 预览可取消，提交焦点与输入草稿保留|是，焦点 11，返回输入框草稿 19|
|F7 plus / minus / trim / invalid-0 至 9 / overflow / underflow-step|加减和回车立即生效，非法输入必须明确 x 且不改变原画面|是，3⇄4、前置零归一，10 组非法文本和月末/单日限制被拒绝|
|F8 json-0 至 13 / missing / reload|非法整份载入命名具体字段，保留旧视图。初装缺 x 不挂载。新合法数据更新基点|是，14 组拒绝，初装 0 实例，有效重载 9–17|
|F9 stale / race / reset-1 / reset-2|捕获中重置或更新，再收旧事件 → 仍取新状态。重置两次始终恢复本棚|是，重置后 3 天，新提交 11 天|
|F10 lab / pair / pair-a / pair-b / pair-key / pair-reset|隔离实例可独立编辑；B 的错误、按键和选择不能污染 A，反之亦然|是，A 变 11 时 B 保持错误，A 重置时 B 保留 14–21|
|F11 guide / copy / fallback|指南实际显示键盘指令并归还焦点；复制正文带棚号、两端和行数，禁用剪贴板后可手动复制|是，[指南](evidence/test/shots/compact-guide.png) 和 [降级](evidence/test/shots/compact-fallback.png) 分别核对内容|

## 定量与否决

|编号|输入、期望与阈值|实测|
|---|---|---|
|Q1 default / done / reset|连续输入 3→11→3，原始行数绝对误差 <0.000001，日期填色、可见行数和逐日线完全一致|是，双屏均 1→3→1，误差 0|
|Q2 cold-1 至 3|将同一组输入分别写入 [副本一](evidence/test/cold/1/case.json)、[副本二](evidence/test/cold/2/case.json)、[副本三](evidence/test/cold/3/case.json)，独立构建，双端各开新上下文|是，3 个构建、6 次冷启动均与 Q1 一致|
|Q3 limit-*|x 依次为 1、3、4、10、11、17、18、24、25、31 → 应对应 1、1、2、2、3、3、4、4、5、5 行|是，双端实测与整列逐项相等|
|Q4 fault|拦下第 2 步提交，让旧结果滞留 → 首错为原始高亮覆盖周行数，期望 3 实测 1，退出 1|是，[实测拒绝](evidence/fault/index.md)|
|Q5 paint-fault|第 2 步仅清除后两行填色 → 原始读数仍正确，首次失败必须定位画面行数，退出 1|是，[实测拒绝](evidence/paint-fault/index.md)|
|Q6 缺证|在临时副本移走 compact-done 热图 → 测试不得通过，恢复后审计成功|是，[实测退出 1](evidence/clean/session.log)|

截图按每个当月日期面内的非文字点读取蓝色或区间色，再以实测纵坐标去重。逐条排期线独立取中心色。日期集合逐个精确相等；仅原始数值采用上述误差阈值。每个浏览器操作默认超时 5 秒，单次主测试总计时上限 180 秒。已归档 [机器日志](evidence/test/report.json) 包含 2079 条正向断言。关键图与少数独立状态保留 PNG，其他图片可从索引直接打开本地 HTML，原尺寸叠加底图和透明差分。无外站、脚本或缩放。运行 audit:files 会逐张解码并比对原始 RGBA 摘要。自行重跑的 .checks 中全部使用原图。

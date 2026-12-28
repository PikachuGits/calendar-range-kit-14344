# 浏览器实测 · paint-fault

运行环境 Node 22.22.3 · Chromium 160.0.8195.19 · DPR 1 · 100% · zh-CN · darwin arm64

|编号|操作 / 检查|预期|实测|通过|截图|
|---|---|---|---|---|---|
|wide-default|连续第 1 步 首次打开 · 原始高亮覆盖周行数|1|1|是|[PNG](shots/wide-default.png)|
|wide-default|连续第 1 步 首次打开 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[PNG](shots/wide-default.png)|
|wide-default|连续第 1 步 首次打开 · 画面高亮行数|1|1|是|[PNG](shots/wide-default.png)|
|wide-default|连续第 1 步 首次打开 · 逐日填色|[1,2,3]|[1,2,3]|是|[PNG](shots/wide-default.png)|
|wide-default|连续第 1 步 首次打开 · 逐条排期线|[1,2,3]|[1,2,3]|是|[PNG](shots/wide-default.png)|
|wide-default|连续第 1 步 首次打开 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[PNG](shots/wide-default.png)|
|wide-default|连续第 1 步 首次打开 · 可见行数|1|1|是|[PNG](shots/wide-default.png)|
|wide-default|连续第 1 步 首次打开 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[PNG](shots/wide-default.png)|
|wide-default|连续第 1 步 首次打开 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[PNG](shots/wide-default.png)|
|wide-default|连续第 1 步 首次打开 · 错误状态与字段|false|false|是|[PNG](shots/wide-default.png)|
|wide-default|连续第 1 步 首次打开 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/wide-default.png)|
|wide-done|连续第 2 步 应用 11 天 · 原始高亮覆盖周行数|3|3|是|[PNG](shots/wide-done.png)|
|wide-done|连续第 2 步 应用 11 天 · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[PNG](shots/wide-done.png)|
|wide-done|连续第 2 步 应用 11 天 · 画面高亮行数|3|1|否|[PNG](shots/wide-done.png)|

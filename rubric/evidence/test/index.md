# 浏览器实测 · test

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
|wide-default-V1|组件外框、31 日面、31 条排期线共 77 个锚点最大偏差|"≤ 1 CSS px"|0|是|[PNG](shots/wide-default.png)|
|wide-default-V2|纯色最大通道差与焦点环|"≤ 2 且焦点正确"|[0,true]|是|[PNG](shots/wide-default.png)|
|wide-default-V3|逐像素与 SVG 复导 · heat/wide-default.png|"差异≤3.5% 且非文字≤1% 且平均最大通道差≤2"|{"pixels":1152000,"changed":3985,"textAA":3590,"textOther":0,"other":395,"meanMaxChannel":0.14643,"peak":230,"flatCount":9346,"flatMax":0,"focusOK":true}|是|[PNG](shots/wide-default.png)|
|wide-focus|Tab 首入网格 · 原始高亮覆盖周行数|1|1|是|[PNG](shots/wide-focus.png)|
|wide-focus|Tab 首入网格 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[PNG](shots/wide-focus.png)|
|wide-focus|Tab 首入网格 · 画面高亮行数|1|1|是|[PNG](shots/wide-focus.png)|
|wide-focus|Tab 首入网格 · 逐日填色|[1,2,3]|[1,2,3]|是|[PNG](shots/wide-focus.png)|
|wide-focus|Tab 首入网格 · 逐条排期线|[1,2,3]|[1,2,3]|是|[PNG](shots/wide-focus.png)|
|wide-focus|Tab 首入网格 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[PNG](shots/wide-focus.png)|
|wide-focus|Tab 首入网格 · 可见行数|1|1|是|[PNG](shots/wide-focus.png)|
|wide-focus|Tab 首入网格 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[PNG](shots/wide-focus.png)|
|wide-focus|Tab 首入网格 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[PNG](shots/wide-focus.png)|
|wide-focus|Tab 首入网格 · 错误状态与字段|false|false|是|[PNG](shots/wide-focus.png)|
|wide-focus|Tab 首入网格 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/wide-focus.png)|
|wide-focus|Tab 首入网格 · 实际键盘焦点|1|1|是|[PNG](shots/wide-focus.png)|
|wide-focus-V1|组件外框、31 日面、31 条排期线共 77 个锚点最大偏差|"≤ 1 CSS px"|0|是|[PNG](shots/wide-focus.png)|
|wide-focus-V2|纯色最大通道差与焦点环|"≤ 2 且焦点正确"|[0,true]|是|[PNG](shots/wide-focus.png)|
|wide-focus-V3|逐像素与 SVG 复导 · heat/wide-focus.png|"差异≤3.5% 且非文字≤1% 且平均最大通道差≤2"|{"pixels":1152000,"changed":3985,"textAA":3590,"textOther":0,"other":395,"meanMaxChannel":0.14643,"peak":230,"flatCount":9346,"flatMax":0,"focusOK":true}|是|[PNG](shots/wide-focus.png)|
|wide-done|连续第 2 步 应用 11 天 · 原始高亮覆盖周行数|3|3|是|[PNG](shots/wide-done.png)|
|wide-done|连续第 2 步 应用 11 天 · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[PNG](shots/wide-done.png)|
|wide-done|连续第 2 步 应用 11 天 · 画面高亮行数|3|3|是|[PNG](shots/wide-done.png)|
|wide-done|连续第 2 步 应用 11 天 · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/wide-done.png)|
|wide-done|连续第 2 步 应用 11 天 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/wide-done.png)|
|wide-done|连续第 2 步 应用 11 天 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[PNG](shots/wide-done.png)|
|wide-done|连续第 2 步 应用 11 天 · 可见行数|3|3|是|[PNG](shots/wide-done.png)|
|wide-done|连续第 2 步 应用 11 天 · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"11"]|[11,["2026-05-01","2026-05-11"],"11"]|是|[PNG](shots/wide-done.png)|
|wide-done|连续第 2 步 应用 11 天 · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[PNG](shots/wide-done.png)|
|wide-done|连续第 2 步 应用 11 天 · 错误状态与字段|false|false|是|[PNG](shots/wide-done.png)|
|wide-done|连续第 2 步 应用 11 天 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/wide-done.png)|
|wide-done-V1|组件外框、31 日面、31 条排期线共 77 个锚点最大偏差|"≤ 1 CSS px"|0|是|[PNG](shots/wide-done.png)|
|wide-done-V2|纯色最大通道差与焦点环|"≤ 2 且焦点正确"|[0,true]|是|[PNG](shots/wide-done.png)|
|wide-done-V3|逐像素与 SVG 复导 · heat/wide-done.png|"差异≤3.5% 且非文字≤1% 且平均最大通道差≤2"|{"pixels":1152000,"changed":3830,"textAA":3435,"textOther":0,"other":395,"meanMaxChannel":0.14405,"peak":230,"flatCount":9346,"flatMax":0,"focusOK":true}|是|[PNG](shots/wide-done.png)|
|wide-reset-1|连续第 3 步 撤销修改 · 原始高亮覆盖周行数|1|1|是|[PNG](shots/wide-default.png)|
|wide-reset-1|连续第 3 步 撤销修改 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[PNG](shots/wide-default.png)|
|wide-reset-1|连续第 3 步 撤销修改 · 画面高亮行数|1|1|是|[PNG](shots/wide-default.png)|
|wide-reset-1|连续第 3 步 撤销修改 · 逐日填色|[1,2,3]|[1,2,3]|是|[PNG](shots/wide-default.png)|
|wide-reset-1|连续第 3 步 撤销修改 · 逐条排期线|[1,2,3]|[1,2,3]|是|[PNG](shots/wide-default.png)|
|wide-reset-1|连续第 3 步 撤销修改 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[PNG](shots/wide-default.png)|
|wide-reset-1|连续第 3 步 撤销修改 · 可见行数|1|1|是|[PNG](shots/wide-default.png)|
|wide-reset-1|连续第 3 步 撤销修改 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[PNG](shots/wide-default.png)|
|wide-reset-1|连续第 3 步 撤销修改 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[PNG](shots/wide-default.png)|
|wide-reset-1|连续第 3 步 撤销修改 · 错误状态与字段|false|false|是|[PNG](shots/wide-default.png)|
|wide-reset-1|连续第 3 步 撤销修改 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/wide-default.png)|
|wide-reset-1|连续第 3 步 撤销修改 · 实际键盘焦点|"BUTTON"|"BUTTON"|是|[PNG](shots/wide-default.png)|
|wide-reset-2|连续第 3 步 撤销修改 · 原始高亮覆盖周行数|1|1|是|[PNG](shots/wide-default.png)|
|wide-reset-2|连续第 3 步 撤销修改 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[PNG](shots/wide-default.png)|
|wide-reset-2|连续第 3 步 撤销修改 · 画面高亮行数|1|1|是|[PNG](shots/wide-default.png)|
|wide-reset-2|连续第 3 步 撤销修改 · 逐日填色|[1,2,3]|[1,2,3]|是|[PNG](shots/wide-default.png)|
|wide-reset-2|连续第 3 步 撤销修改 · 逐条排期线|[1,2,3]|[1,2,3]|是|[PNG](shots/wide-default.png)|
|wide-reset-2|连续第 3 步 撤销修改 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[PNG](shots/wide-default.png)|
|wide-reset-2|连续第 3 步 撤销修改 · 可见行数|1|1|是|[PNG](shots/wide-default.png)|
|wide-reset-2|连续第 3 步 撤销修改 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[PNG](shots/wide-default.png)|
|wide-reset-2|连续第 3 步 撤销修改 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[PNG](shots/wide-default.png)|
|wide-reset-2|连续第 3 步 撤销修改 · 错误状态与字段|false|false|是|[PNG](shots/wide-default.png)|
|wide-reset-2|连续第 3 步 撤销修改 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/wide-default.png)|
|wide-reset-2|连续第 3 步 撤销修改 · 实际键盘焦点|"BUTTON"|"BUTTON"|是|[PNG](shots/wide-default.png)|
|compact-default|连续第 1 步 首次打开 · 原始高亮覆盖周行数|1|1|是|[PNG](shots/compact-default.png)|
|compact-default|连续第 1 步 首次打开 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[PNG](shots/compact-default.png)|
|compact-default|连续第 1 步 首次打开 · 画面高亮行数|1|1|是|[PNG](shots/compact-default.png)|
|compact-default|连续第 1 步 首次打开 · 逐日填色|[1,2,3]|[1,2,3]|是|[PNG](shots/compact-default.png)|
|compact-default|连续第 1 步 首次打开 · 逐条排期线|[1,2,3]|[1,2,3]|是|[PNG](shots/compact-default.png)|
|compact-default|连续第 1 步 首次打开 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[PNG](shots/compact-default.png)|
|compact-default|连续第 1 步 首次打开 · 可见行数|1|1|是|[PNG](shots/compact-default.png)|
|compact-default|连续第 1 步 首次打开 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[PNG](shots/compact-default.png)|
|compact-default|连续第 1 步 首次打开 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[PNG](shots/compact-default.png)|
|compact-default|连续第 1 步 首次打开 · 错误状态与字段|false|false|是|[PNG](shots/compact-default.png)|
|compact-default|连续第 1 步 首次打开 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/compact-default.png)|
|compact-default-V1|组件外框、31 日面、31 条排期线共 77 个锚点最大偏差|"≤ 1 CSS px"|0|是|[PNG](shots/compact-default.png)|
|compact-default-V2|纯色最大通道差与焦点环|"≤ 2 且焦点正确"|[0,true]|是|[PNG](shots/compact-default.png)|
|compact-default-V3|逐像素与 SVG 复导 · heat/compact-default.png|"差异≤3.5% 且非文字≤1% 且平均最大通道差≤2"|{"pixels":329160,"changed":4994,"textAA":4183,"textOther":0,"other":811,"meanMaxChannel":0.53817,"peak":230,"flatCount":3093,"flatMax":0,"focusOK":true}|是|[PNG](shots/compact-default.png)|
|compact-focus|Tab 首入网格 · 原始高亮覆盖周行数|1|1|是|[PNG](shots/compact-focus.png)|
|compact-focus|Tab 首入网格 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[PNG](shots/compact-focus.png)|
|compact-focus|Tab 首入网格 · 画面高亮行数|1|1|是|[PNG](shots/compact-focus.png)|
|compact-focus|Tab 首入网格 · 逐日填色|[1,2,3]|[1,2,3]|是|[PNG](shots/compact-focus.png)|
|compact-focus|Tab 首入网格 · 逐条排期线|[1,2,3]|[1,2,3]|是|[PNG](shots/compact-focus.png)|
|compact-focus|Tab 首入网格 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[PNG](shots/compact-focus.png)|
|compact-focus|Tab 首入网格 · 可见行数|1|1|是|[PNG](shots/compact-focus.png)|
|compact-focus|Tab 首入网格 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[PNG](shots/compact-focus.png)|
|compact-focus|Tab 首入网格 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[PNG](shots/compact-focus.png)|
|compact-focus|Tab 首入网格 · 错误状态与字段|false|false|是|[PNG](shots/compact-focus.png)|
|compact-focus|Tab 首入网格 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/compact-focus.png)|
|compact-focus|Tab 首入网格 · 实际键盘焦点|1|1|是|[PNG](shots/compact-focus.png)|
|compact-focus-V1|组件外框、31 日面、31 条排期线共 77 个锚点最大偏差|"≤ 1 CSS px"|0|是|[PNG](shots/compact-focus.png)|
|compact-focus-V2|纯色最大通道差与焦点环|"≤ 2 且焦点正确"|[0,true]|是|[PNG](shots/compact-focus.png)|
|compact-focus-V3|逐像素与 SVG 复导 · heat/compact-focus.png|"差异≤3.5% 且非文字≤1% 且平均最大通道差≤2"|{"pixels":329160,"changed":4994,"textAA":4183,"textOther":0,"other":811,"meanMaxChannel":0.53817,"peak":230,"flatCount":3093,"flatMax":0,"focusOK":true}|是|[PNG](shots/compact-focus.png)|
|compact-done|连续第 2 步 应用 11 天 · 原始高亮覆盖周行数|3|3|是|[PNG](shots/compact-done.png)|
|compact-done|连续第 2 步 应用 11 天 · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[PNG](shots/compact-done.png)|
|compact-done|连续第 2 步 应用 11 天 · 画面高亮行数|3|3|是|[PNG](shots/compact-done.png)|
|compact-done|连续第 2 步 应用 11 天 · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/compact-done.png)|
|compact-done|连续第 2 步 应用 11 天 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/compact-done.png)|
|compact-done|连续第 2 步 应用 11 天 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[PNG](shots/compact-done.png)|
|compact-done|连续第 2 步 应用 11 天 · 可见行数|3|3|是|[PNG](shots/compact-done.png)|
|compact-done|连续第 2 步 应用 11 天 · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"11"]|[11,["2026-05-01","2026-05-11"],"11"]|是|[PNG](shots/compact-done.png)|
|compact-done|连续第 2 步 应用 11 天 · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[PNG](shots/compact-done.png)|
|compact-done|连续第 2 步 应用 11 天 · 错误状态与字段|false|false|是|[PNG](shots/compact-done.png)|
|compact-done|连续第 2 步 应用 11 天 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/compact-done.png)|
|compact-done-V1|组件外框、31 日面、31 条排期线共 77 个锚点最大偏差|"≤ 1 CSS px"|0|是|[PNG](shots/compact-done.png)|
|compact-done-V2|纯色最大通道差与焦点环|"≤ 2 且焦点正确"|[0,true]|是|[PNG](shots/compact-done.png)|
|compact-done-V3|逐像素与 SVG 复导 · heat/compact-done.png|"差异≤3.5% 且非文字≤1% 且平均最大通道差≤2"|{"pixels":329160,"changed":4894,"textAA":4083,"textOther":0,"other":811,"meanMaxChannel":0.54594,"peak":230,"flatCount":3093,"flatMax":0,"focusOK":true}|是|[PNG](shots/compact-done.png)|
|compact-reset-1|连续第 3 步 撤销修改 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/compact-reset-1.html)|
|compact-reset-1|连续第 3 步 撤销修改 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[无损图](shots/compact-reset-1.html)|
|compact-reset-1|连续第 3 步 撤销修改 · 画面高亮行数|1|1|是|[无损图](shots/compact-reset-1.html)|
|compact-reset-1|连续第 3 步 撤销修改 · 逐日填色|[1,2,3]|[1,2,3]|是|[无损图](shots/compact-reset-1.html)|
|compact-reset-1|连续第 3 步 撤销修改 · 逐条排期线|[1,2,3]|[1,2,3]|是|[无损图](shots/compact-reset-1.html)|
|compact-reset-1|连续第 3 步 撤销修改 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[无损图](shots/compact-reset-1.html)|
|compact-reset-1|连续第 3 步 撤销修改 · 可见行数|1|1|是|[无损图](shots/compact-reset-1.html)|
|compact-reset-1|连续第 3 步 撤销修改 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[无损图](shots/compact-reset-1.html)|
|compact-reset-1|连续第 3 步 撤销修改 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[无损图](shots/compact-reset-1.html)|
|compact-reset-1|连续第 3 步 撤销修改 · 错误状态与字段|false|false|是|[无损图](shots/compact-reset-1.html)|
|compact-reset-1|连续第 3 步 撤销修改 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-reset-1.html)|
|compact-reset-1|连续第 3 步 撤销修改 · 实际键盘焦点|"BUTTON"|"BUTTON"|是|[无损图](shots/compact-reset-1.html)|
|compact-reset-2|连续第 3 步 撤销修改 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/compact-reset-1.html)|
|compact-reset-2|连续第 3 步 撤销修改 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[无损图](shots/compact-reset-1.html)|
|compact-reset-2|连续第 3 步 撤销修改 · 画面高亮行数|1|1|是|[无损图](shots/compact-reset-1.html)|
|compact-reset-2|连续第 3 步 撤销修改 · 逐日填色|[1,2,3]|[1,2,3]|是|[无损图](shots/compact-reset-1.html)|
|compact-reset-2|连续第 3 步 撤销修改 · 逐条排期线|[1,2,3]|[1,2,3]|是|[无损图](shots/compact-reset-1.html)|
|compact-reset-2|连续第 3 步 撤销修改 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[无损图](shots/compact-reset-1.html)|
|compact-reset-2|连续第 3 步 撤销修改 · 可见行数|1|1|是|[无损图](shots/compact-reset-1.html)|
|compact-reset-2|连续第 3 步 撤销修改 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[无损图](shots/compact-reset-1.html)|
|compact-reset-2|连续第 3 步 撤销修改 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[无损图](shots/compact-reset-1.html)|
|compact-reset-2|连续第 3 步 撤销修改 · 错误状态与字段|false|false|是|[无损图](shots/compact-reset-1.html)|
|compact-reset-2|连续第 3 步 撤销修改 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-reset-1.html)|
|compact-reset-2|连续第 3 步 撤销修改 · 实际键盘焦点|"BUTTON"|"BUTTON"|是|[无损图](shots/compact-reset-1.html)|
|wide-cold-1|独立构建 cold/1/case.json · 原始高亮覆盖周行数|1|1|是|[PNG](shots/wide-default.png)|
|wide-cold-1|独立构建 cold/1/case.json · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[PNG](shots/wide-default.png)|
|wide-cold-1|独立构建 cold/1/case.json · 画面高亮行数|1|1|是|[PNG](shots/wide-default.png)|
|wide-cold-1|独立构建 cold/1/case.json · 逐日填色|[1,2,3]|[1,2,3]|是|[PNG](shots/wide-default.png)|
|wide-cold-1|独立构建 cold/1/case.json · 逐条排期线|[1,2,3]|[1,2,3]|是|[PNG](shots/wide-default.png)|
|wide-cold-1|独立构建 cold/1/case.json · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[PNG](shots/wide-default.png)|
|wide-cold-1|独立构建 cold/1/case.json · 可见行数|1|1|是|[PNG](shots/wide-default.png)|
|wide-cold-1|独立构建 cold/1/case.json · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[PNG](shots/wide-default.png)|
|wide-cold-1|独立构建 cold/1/case.json · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[PNG](shots/wide-default.png)|
|wide-cold-1|独立构建 cold/1/case.json · 错误状态与字段|false|false|是|[PNG](shots/wide-default.png)|
|wide-cold-1|独立构建 cold/1/case.json · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/wide-default.png)|
|compact-cold-1|独立构建 cold/1/case.json · 原始高亮覆盖周行数|1|1|是|[PNG](shots/compact-default.png)|
|compact-cold-1|独立构建 cold/1/case.json · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[PNG](shots/compact-default.png)|
|compact-cold-1|独立构建 cold/1/case.json · 画面高亮行数|1|1|是|[PNG](shots/compact-default.png)|
|compact-cold-1|独立构建 cold/1/case.json · 逐日填色|[1,2,3]|[1,2,3]|是|[PNG](shots/compact-default.png)|
|compact-cold-1|独立构建 cold/1/case.json · 逐条排期线|[1,2,3]|[1,2,3]|是|[PNG](shots/compact-default.png)|
|compact-cold-1|独立构建 cold/1/case.json · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[PNG](shots/compact-default.png)|
|compact-cold-1|独立构建 cold/1/case.json · 可见行数|1|1|是|[PNG](shots/compact-default.png)|
|compact-cold-1|独立构建 cold/1/case.json · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[PNG](shots/compact-default.png)|
|compact-cold-1|独立构建 cold/1/case.json · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[PNG](shots/compact-default.png)|
|compact-cold-1|独立构建 cold/1/case.json · 错误状态与字段|false|false|是|[PNG](shots/compact-default.png)|
|compact-cold-1|独立构建 cold/1/case.json · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/compact-default.png)|
|wide-cold-2|独立构建 cold/2/case.json · 原始高亮覆盖周行数|3|3|是|[PNG](shots/wide-done.png)|
|wide-cold-2|独立构建 cold/2/case.json · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[PNG](shots/wide-done.png)|
|wide-cold-2|独立构建 cold/2/case.json · 画面高亮行数|3|3|是|[PNG](shots/wide-done.png)|
|wide-cold-2|独立构建 cold/2/case.json · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/wide-done.png)|
|wide-cold-2|独立构建 cold/2/case.json · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/wide-done.png)|
|wide-cold-2|独立构建 cold/2/case.json · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[PNG](shots/wide-done.png)|
|wide-cold-2|独立构建 cold/2/case.json · 可见行数|3|3|是|[PNG](shots/wide-done.png)|
|wide-cold-2|独立构建 cold/2/case.json · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"11"]|[11,["2026-05-01","2026-05-11"],"11"]|是|[PNG](shots/wide-done.png)|
|wide-cold-2|独立构建 cold/2/case.json · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[PNG](shots/wide-done.png)|
|wide-cold-2|独立构建 cold/2/case.json · 错误状态与字段|false|false|是|[PNG](shots/wide-done.png)|
|wide-cold-2|独立构建 cold/2/case.json · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/wide-done.png)|
|compact-cold-2|独立构建 cold/2/case.json · 原始高亮覆盖周行数|3|3|是|[PNG](shots/compact-done.png)|
|compact-cold-2|独立构建 cold/2/case.json · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[PNG](shots/compact-done.png)|
|compact-cold-2|独立构建 cold/2/case.json · 画面高亮行数|3|3|是|[PNG](shots/compact-done.png)|
|compact-cold-2|独立构建 cold/2/case.json · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/compact-done.png)|
|compact-cold-2|独立构建 cold/2/case.json · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/compact-done.png)|
|compact-cold-2|独立构建 cold/2/case.json · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[PNG](shots/compact-done.png)|
|compact-cold-2|独立构建 cold/2/case.json · 可见行数|3|3|是|[PNG](shots/compact-done.png)|
|compact-cold-2|独立构建 cold/2/case.json · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"11"]|[11,["2026-05-01","2026-05-11"],"11"]|是|[PNG](shots/compact-done.png)|
|compact-cold-2|独立构建 cold/2/case.json · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[PNG](shots/compact-done.png)|
|compact-cold-2|独立构建 cold/2/case.json · 错误状态与字段|false|false|是|[PNG](shots/compact-done.png)|
|compact-cold-2|独立构建 cold/2/case.json · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/compact-done.png)|
|wide-cold-3|独立构建 cold/3/case.json · 原始高亮覆盖周行数|1|1|是|[PNG](shots/wide-default.png)|
|wide-cold-3|独立构建 cold/3/case.json · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[PNG](shots/wide-default.png)|
|wide-cold-3|独立构建 cold/3/case.json · 画面高亮行数|1|1|是|[PNG](shots/wide-default.png)|
|wide-cold-3|独立构建 cold/3/case.json · 逐日填色|[1,2,3]|[1,2,3]|是|[PNG](shots/wide-default.png)|
|wide-cold-3|独立构建 cold/3/case.json · 逐条排期线|[1,2,3]|[1,2,3]|是|[PNG](shots/wide-default.png)|
|wide-cold-3|独立构建 cold/3/case.json · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[PNG](shots/wide-default.png)|
|wide-cold-3|独立构建 cold/3/case.json · 可见行数|1|1|是|[PNG](shots/wide-default.png)|
|wide-cold-3|独立构建 cold/3/case.json · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[PNG](shots/wide-default.png)|
|wide-cold-3|独立构建 cold/3/case.json · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[PNG](shots/wide-default.png)|
|wide-cold-3|独立构建 cold/3/case.json · 错误状态与字段|false|false|是|[PNG](shots/wide-default.png)|
|wide-cold-3|独立构建 cold/3/case.json · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/wide-default.png)|
|compact-cold-3|独立构建 cold/3/case.json · 原始高亮覆盖周行数|1|1|是|[PNG](shots/compact-default.png)|
|compact-cold-3|独立构建 cold/3/case.json · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[PNG](shots/compact-default.png)|
|compact-cold-3|独立构建 cold/3/case.json · 画面高亮行数|1|1|是|[PNG](shots/compact-default.png)|
|compact-cold-3|独立构建 cold/3/case.json · 逐日填色|[1,2,3]|[1,2,3]|是|[PNG](shots/compact-default.png)|
|compact-cold-3|独立构建 cold/3/case.json · 逐条排期线|[1,2,3]|[1,2,3]|是|[PNG](shots/compact-default.png)|
|compact-cold-3|独立构建 cold/3/case.json · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[PNG](shots/compact-default.png)|
|compact-cold-3|独立构建 cold/3/case.json · 可见行数|1|1|是|[PNG](shots/compact-default.png)|
|compact-cold-3|独立构建 cold/3/case.json · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[PNG](shots/compact-default.png)|
|compact-cold-3|独立构建 cold/3/case.json · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[PNG](shots/compact-default.png)|
|compact-cold-3|独立构建 cold/3/case.json · 错误状态与字段|false|false|是|[PNG](shots/compact-default.png)|
|compact-cold-3|独立构建 cold/3/case.json · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/compact-default.png)|
|wide-limit-1|回车应用 1 天 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/wide-limit-1.html)|
|wide-limit-1|回车应用 1 天 · 原始起止、天数与预览|[1,1,1,false]|[1,1,1,false]|是|[无损图](shots/wide-limit-1.html)|
|wide-limit-1|回车应用 1 天 · 画面高亮行数|1|1|是|[无损图](shots/wide-limit-1.html)|
|wide-limit-1|回车应用 1 天 · 逐日填色|[1]|[1]|是|[无损图](shots/wide-limit-1.html)|
|wide-limit-1|回车应用 1 天 · 逐条排期线|[1]|[1]|是|[无损图](shots/wide-limit-1.html)|
|wide-limit-1|回车应用 1 天 · 日期选中、端点|[[1],[1]]|[[1],[1]]|是|[无损图](shots/wide-limit-1.html)|
|wide-limit-1|回车应用 1 天 · 可见行数|1|1|是|[无损图](shots/wide-limit-1.html)|
|wide-limit-1|回车应用 1 天 · 摘要、日期、草稿|[1,["2026-05-01","2026-05-01"],"1"]|[1,["2026-05-01","2026-05-01"],"1"]|是|[无损图](shots/wide-limit-1.html)|
|wide-limit-1|回车应用 1 天 · 可见日期和星期|["05.01周五","05.01周五"]|["05.01周五","05.01周五"]|是|[无损图](shots/wide-limit-1.html)|
|wide-limit-1|回车应用 1 天 · 错误状态与字段|false|false|是|[无损图](shots/wide-limit-1.html)|
|wide-limit-1|回车应用 1 天 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-limit-1.html)|
|wide-limit-1|回车应用 1 天 · 实际键盘焦点|"INPUT"|"INPUT"|是|[无损图](shots/wide-limit-1.html)|
|wide-limit-3|回车应用 3 天 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/wide-limit-3.html)|
|wide-limit-3|回车应用 3 天 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[无损图](shots/wide-limit-3.html)|
|wide-limit-3|回车应用 3 天 · 画面高亮行数|1|1|是|[无损图](shots/wide-limit-3.html)|
|wide-limit-3|回车应用 3 天 · 逐日填色|[1,2,3]|[1,2,3]|是|[无损图](shots/wide-limit-3.html)|
|wide-limit-3|回车应用 3 天 · 逐条排期线|[1,2,3]|[1,2,3]|是|[无损图](shots/wide-limit-3.html)|
|wide-limit-3|回车应用 3 天 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[无损图](shots/wide-limit-3.html)|
|wide-limit-3|回车应用 3 天 · 可见行数|1|1|是|[无损图](shots/wide-limit-3.html)|
|wide-limit-3|回车应用 3 天 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[无损图](shots/wide-limit-3.html)|
|wide-limit-3|回车应用 3 天 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[无损图](shots/wide-limit-3.html)|
|wide-limit-3|回车应用 3 天 · 错误状态与字段|false|false|是|[无损图](shots/wide-limit-3.html)|
|wide-limit-3|回车应用 3 天 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-limit-3.html)|
|wide-limit-3|回车应用 3 天 · 实际键盘焦点|"INPUT"|"INPUT"|是|[无损图](shots/wide-limit-3.html)|
|wide-limit-4|回车应用 4 天 · 原始高亮覆盖周行数|2|2|是|[PNG](shots/wide-limit-4.png)|
|wide-limit-4|回车应用 4 天 · 原始起止、天数与预览|[1,4,4,false]|[1,4,4,false]|是|[PNG](shots/wide-limit-4.png)|
|wide-limit-4|回车应用 4 天 · 画面高亮行数|2|2|是|[PNG](shots/wide-limit-4.png)|
|wide-limit-4|回车应用 4 天 · 逐日填色|[1,2,3,4]|[1,2,3,4]|是|[PNG](shots/wide-limit-4.png)|
|wide-limit-4|回车应用 4 天 · 逐条排期线|[1,2,3,4]|[1,2,3,4]|是|[PNG](shots/wide-limit-4.png)|
|wide-limit-4|回车应用 4 天 · 日期选中、端点|[[1,2,3,4],[1,4]]|[[1,2,3,4],[1,4]]|是|[PNG](shots/wide-limit-4.png)|
|wide-limit-4|回车应用 4 天 · 可见行数|2|2|是|[PNG](shots/wide-limit-4.png)|
|wide-limit-4|回车应用 4 天 · 摘要、日期、草稿|[4,["2026-05-01","2026-05-04"],"4"]|[4,["2026-05-01","2026-05-04"],"4"]|是|[PNG](shots/wide-limit-4.png)|
|wide-limit-4|回车应用 4 天 · 可见日期和星期|["05.01周五","05.04周一"]|["05.01周五","05.04周一"]|是|[PNG](shots/wide-limit-4.png)|
|wide-limit-4|回车应用 4 天 · 错误状态与字段|false|false|是|[PNG](shots/wide-limit-4.png)|
|wide-limit-4|回车应用 4 天 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/wide-limit-4.png)|
|wide-limit-4|回车应用 4 天 · 实际键盘焦点|"INPUT"|"INPUT"|是|[PNG](shots/wide-limit-4.png)|
|wide-limit-10|回车应用 10 天 · 原始高亮覆盖周行数|2|2|是|[PNG](shots/wide-limit-10.png)|
|wide-limit-10|回车应用 10 天 · 原始起止、天数与预览|[1,10,10,false]|[1,10,10,false]|是|[PNG](shots/wide-limit-10.png)|
|wide-limit-10|回车应用 10 天 · 画面高亮行数|2|2|是|[PNG](shots/wide-limit-10.png)|
|wide-limit-10|回车应用 10 天 · 逐日填色|[1,2,3,4,5,6,7,8,9,10]|[1,2,3,4,5,6,7,8,9,10]|是|[PNG](shots/wide-limit-10.png)|
|wide-limit-10|回车应用 10 天 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10]|[1,2,3,4,5,6,7,8,9,10]|是|[PNG](shots/wide-limit-10.png)|
|wide-limit-10|回车应用 10 天 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10],[1,10]]|[[1,2,3,4,5,6,7,8,9,10],[1,10]]|是|[PNG](shots/wide-limit-10.png)|
|wide-limit-10|回车应用 10 天 · 可见行数|2|2|是|[PNG](shots/wide-limit-10.png)|
|wide-limit-10|回车应用 10 天 · 摘要、日期、草稿|[10,["2026-05-01","2026-05-10"],"10"]|[10,["2026-05-01","2026-05-10"],"10"]|是|[PNG](shots/wide-limit-10.png)|
|wide-limit-10|回车应用 10 天 · 可见日期和星期|["05.01周五","05.10周日"]|["05.01周五","05.10周日"]|是|[PNG](shots/wide-limit-10.png)|
|wide-limit-10|回车应用 10 天 · 错误状态与字段|false|false|是|[PNG](shots/wide-limit-10.png)|
|wide-limit-10|回车应用 10 天 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/wide-limit-10.png)|
|wide-limit-10|回车应用 10 天 · 实际键盘焦点|"INPUT"|"INPUT"|是|[PNG](shots/wide-limit-10.png)|
|wide-limit-11|回车应用 11 天 · 原始高亮覆盖周行数|3|3|是|[无损图](shots/wide-limit-11.html)|
|wide-limit-11|回车应用 11 天 · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[无损图](shots/wide-limit-11.html)|
|wide-limit-11|回车应用 11 天 · 画面高亮行数|3|3|是|[无损图](shots/wide-limit-11.html)|
|wide-limit-11|回车应用 11 天 · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/wide-limit-11.html)|
|wide-limit-11|回车应用 11 天 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/wide-limit-11.html)|
|wide-limit-11|回车应用 11 天 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[无损图](shots/wide-limit-11.html)|
|wide-limit-11|回车应用 11 天 · 可见行数|3|3|是|[无损图](shots/wide-limit-11.html)|
|wide-limit-11|回车应用 11 天 · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"11"]|[11,["2026-05-01","2026-05-11"],"11"]|是|[无损图](shots/wide-limit-11.html)|
|wide-limit-11|回车应用 11 天 · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[无损图](shots/wide-limit-11.html)|
|wide-limit-11|回车应用 11 天 · 错误状态与字段|false|false|是|[无损图](shots/wide-limit-11.html)|
|wide-limit-11|回车应用 11 天 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-limit-11.html)|
|wide-limit-11|回车应用 11 天 · 实际键盘焦点|"INPUT"|"INPUT"|是|[无损图](shots/wide-limit-11.html)|
|wide-limit-17|回车应用 17 天 · 原始高亮覆盖周行数|3|3|是|[PNG](shots/wide-limit-17.png)|
|wide-limit-17|回车应用 17 天 · 原始起止、天数与预览|[1,17,17,false]|[1,17,17,false]|是|[PNG](shots/wide-limit-17.png)|
|wide-limit-17|回车应用 17 天 · 画面高亮行数|3|3|是|[PNG](shots/wide-limit-17.png)|
|wide-limit-17|回车应用 17 天 · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17]|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17]|是|[PNG](shots/wide-limit-17.png)|
|wide-limit-17|回车应用 17 天 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17]|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17]|是|[PNG](shots/wide-limit-17.png)|
|wide-limit-17|回车应用 17 天 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17],[1,17]]|[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17],[1,17]]|是|[PNG](shots/wide-limit-17.png)|
|wide-limit-17|回车应用 17 天 · 可见行数|3|3|是|[PNG](shots/wide-limit-17.png)|
|wide-limit-17|回车应用 17 天 · 摘要、日期、草稿|[17,["2026-05-01","2026-05-17"],"17"]|[17,["2026-05-01","2026-05-17"],"17"]|是|[PNG](shots/wide-limit-17.png)|
|wide-limit-17|回车应用 17 天 · 可见日期和星期|["05.01周五","05.17周日"]|["05.01周五","05.17周日"]|是|[PNG](shots/wide-limit-17.png)|
|wide-limit-17|回车应用 17 天 · 错误状态与字段|false|false|是|[PNG](shots/wide-limit-17.png)|
|wide-limit-17|回车应用 17 天 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/wide-limit-17.png)|
|wide-limit-17|回车应用 17 天 · 实际键盘焦点|"INPUT"|"INPUT"|是|[PNG](shots/wide-limit-17.png)|
|wide-limit-18|回车应用 18 天 · 原始高亮覆盖周行数|4|4|是|[PNG](shots/wide-limit-18.png)|
|wide-limit-18|回车应用 18 天 · 原始起止、天数与预览|[1,18,18,false]|[1,18,18,false]|是|[PNG](shots/wide-limit-18.png)|
|wide-limit-18|回车应用 18 天 · 画面高亮行数|4|4|是|[PNG](shots/wide-limit-18.png)|
|wide-limit-18|回车应用 18 天 · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18]|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18]|是|[PNG](shots/wide-limit-18.png)|
|wide-limit-18|回车应用 18 天 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18]|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18]|是|[PNG](shots/wide-limit-18.png)|
|wide-limit-18|回车应用 18 天 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18],[1,18]]|[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18],[1,18]]|是|[PNG](shots/wide-limit-18.png)|
|wide-limit-18|回车应用 18 天 · 可见行数|4|4|是|[PNG](shots/wide-limit-18.png)|
|wide-limit-18|回车应用 18 天 · 摘要、日期、草稿|[18,["2026-05-01","2026-05-18"],"18"]|[18,["2026-05-01","2026-05-18"],"18"]|是|[PNG](shots/wide-limit-18.png)|
|wide-limit-18|回车应用 18 天 · 可见日期和星期|["05.01周五","05.18周一"]|["05.01周五","05.18周一"]|是|[PNG](shots/wide-limit-18.png)|
|wide-limit-18|回车应用 18 天 · 错误状态与字段|false|false|是|[PNG](shots/wide-limit-18.png)|
|wide-limit-18|回车应用 18 天 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/wide-limit-18.png)|
|wide-limit-18|回车应用 18 天 · 实际键盘焦点|"INPUT"|"INPUT"|是|[PNG](shots/wide-limit-18.png)|
|wide-limit-24|回车应用 24 天 · 原始高亮覆盖周行数|4|4|是|[PNG](shots/wide-limit-24.png)|
|wide-limit-24|回车应用 24 天 · 原始起止、天数与预览|[1,24,24,false]|[1,24,24,false]|是|[PNG](shots/wide-limit-24.png)|
|wide-limit-24|回车应用 24 天 · 画面高亮行数|4|4|是|[PNG](shots/wide-limit-24.png)|
|wide-limit-24|回车应用 24 天 · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]|是|[PNG](shots/wide-limit-24.png)|
|wide-limit-24|回车应用 24 天 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]|是|[PNG](shots/wide-limit-24.png)|
|wide-limit-24|回车应用 24 天 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24],[1,24]]|[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24],[1,24]]|是|[PNG](shots/wide-limit-24.png)|
|wide-limit-24|回车应用 24 天 · 可见行数|4|4|是|[PNG](shots/wide-limit-24.png)|
|wide-limit-24|回车应用 24 天 · 摘要、日期、草稿|[24,["2026-05-01","2026-05-24"],"24"]|[24,["2026-05-01","2026-05-24"],"24"]|是|[PNG](shots/wide-limit-24.png)|
|wide-limit-24|回车应用 24 天 · 可见日期和星期|["05.01周五","05.24周日"]|["05.01周五","05.24周日"]|是|[PNG](shots/wide-limit-24.png)|
|wide-limit-24|回车应用 24 天 · 错误状态与字段|false|false|是|[PNG](shots/wide-limit-24.png)|
|wide-limit-24|回车应用 24 天 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/wide-limit-24.png)|
|wide-limit-24|回车应用 24 天 · 实际键盘焦点|"INPUT"|"INPUT"|是|[PNG](shots/wide-limit-24.png)|
|wide-limit-25|回车应用 25 天 · 原始高亮覆盖周行数|5|5|是|[PNG](shots/wide-limit-25.png)|
|wide-limit-25|回车应用 25 天 · 原始起止、天数与预览|[1,25,25,false]|[1,25,25,false]|是|[PNG](shots/wide-limit-25.png)|
|wide-limit-25|回车应用 25 天 · 画面高亮行数|5|5|是|[PNG](shots/wide-limit-25.png)|
|wide-limit-25|回车应用 25 天 · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25]|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25]|是|[PNG](shots/wide-limit-25.png)|
|wide-limit-25|回车应用 25 天 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25]|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25]|是|[PNG](shots/wide-limit-25.png)|
|wide-limit-25|回车应用 25 天 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25],[1,25]]|[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25],[1,25]]|是|[PNG](shots/wide-limit-25.png)|
|wide-limit-25|回车应用 25 天 · 可见行数|5|5|是|[PNG](shots/wide-limit-25.png)|
|wide-limit-25|回车应用 25 天 · 摘要、日期、草稿|[25,["2026-05-01","2026-05-25"],"25"]|[25,["2026-05-01","2026-05-25"],"25"]|是|[PNG](shots/wide-limit-25.png)|
|wide-limit-25|回车应用 25 天 · 可见日期和星期|["05.01周五","05.25周一"]|["05.01周五","05.25周一"]|是|[PNG](shots/wide-limit-25.png)|
|wide-limit-25|回车应用 25 天 · 错误状态与字段|false|false|是|[PNG](shots/wide-limit-25.png)|
|wide-limit-25|回车应用 25 天 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/wide-limit-25.png)|
|wide-limit-25|回车应用 25 天 · 实际键盘焦点|"INPUT"|"INPUT"|是|[PNG](shots/wide-limit-25.png)|
|wide-limit-31|回车应用 31 天 · 原始高亮覆盖周行数|5|5|是|[PNG](shots/wide-limit-31.png)|
|wide-limit-31|回车应用 31 天 · 原始起止、天数与预览|[1,31,31,false]|[1,31,31,false]|是|[PNG](shots/wide-limit-31.png)|
|wide-limit-31|回车应用 31 天 · 画面高亮行数|5|5|是|[PNG](shots/wide-limit-31.png)|
|wide-limit-31|回车应用 31 天 · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31]|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31]|是|[PNG](shots/wide-limit-31.png)|
|wide-limit-31|回车应用 31 天 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31]|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31]|是|[PNG](shots/wide-limit-31.png)|
|wide-limit-31|回车应用 31 天 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31],[1,31]]|[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31],[1,31]]|是|[PNG](shots/wide-limit-31.png)|
|wide-limit-31|回车应用 31 天 · 可见行数|5|5|是|[PNG](shots/wide-limit-31.png)|
|wide-limit-31|回车应用 31 天 · 摘要、日期、草稿|[31,["2026-05-01","2026-05-31"],"31"]|[31,["2026-05-01","2026-05-31"],"31"]|是|[PNG](shots/wide-limit-31.png)|
|wide-limit-31|回车应用 31 天 · 可见日期和星期|["05.01周五","05.31周日"]|["05.01周五","05.31周日"]|是|[PNG](shots/wide-limit-31.png)|
|wide-limit-31|回车应用 31 天 · 错误状态与字段|false|false|是|[PNG](shots/wide-limit-31.png)|
|wide-limit-31|回车应用 31 天 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/wide-limit-31.png)|
|wide-limit-31|回车应用 31 天 · 实际键盘焦点|"INPUT"|"INPUT"|是|[PNG](shots/wide-limit-31.png)|
|wide-plus|增加一天越过周界 · 原始高亮覆盖周行数|2|2|是|[无损图](shots/wide-plus.html)|
|wide-plus|增加一天越过周界 · 原始起止、天数与预览|[1,4,4,false]|[1,4,4,false]|是|[无损图](shots/wide-plus.html)|
|wide-plus|增加一天越过周界 · 画面高亮行数|2|2|是|[无损图](shots/wide-plus.html)|
|wide-plus|增加一天越过周界 · 逐日填色|[1,2,3,4]|[1,2,3,4]|是|[无损图](shots/wide-plus.html)|
|wide-plus|增加一天越过周界 · 逐条排期线|[1,2,3,4]|[1,2,3,4]|是|[无损图](shots/wide-plus.html)|
|wide-plus|增加一天越过周界 · 日期选中、端点|[[1,2,3,4],[1,4]]|[[1,2,3,4],[1,4]]|是|[无损图](shots/wide-plus.html)|
|wide-plus|增加一天越过周界 · 可见行数|2|2|是|[无损图](shots/wide-plus.html)|
|wide-plus|增加一天越过周界 · 摘要、日期、草稿|[4,["2026-05-01","2026-05-04"],"4"]|[4,["2026-05-01","2026-05-04"],"4"]|是|[无损图](shots/wide-plus.html)|
|wide-plus|增加一天越过周界 · 可见日期和星期|["05.01周五","05.04周一"]|["05.01周五","05.04周一"]|是|[无损图](shots/wide-plus.html)|
|wide-plus|增加一天越过周界 · 错误状态与字段|false|false|是|[无损图](shots/wide-plus.html)|
|wide-plus|增加一天越过周界 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-plus.html)|
|wide-minus|减少一天回到原周 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/wide-minus.html)|
|wide-minus|减少一天回到原周 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[无损图](shots/wide-minus.html)|
|wide-minus|减少一天回到原周 · 画面高亮行数|1|1|是|[无损图](shots/wide-minus.html)|
|wide-minus|减少一天回到原周 · 逐日填色|[1,2,3]|[1,2,3]|是|[无损图](shots/wide-minus.html)|
|wide-minus|减少一天回到原周 · 逐条排期线|[1,2,3]|[1,2,3]|是|[无损图](shots/wide-minus.html)|
|wide-minus|减少一天回到原周 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[无损图](shots/wide-minus.html)|
|wide-minus|减少一天回到原周 · 可见行数|1|1|是|[无损图](shots/wide-minus.html)|
|wide-minus|减少一天回到原周 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[无损图](shots/wide-minus.html)|
|wide-minus|减少一天回到原周 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[无损图](shots/wide-minus.html)|
|wide-minus|减少一天回到原周 · 错误状态与字段|false|false|是|[无损图](shots/wide-minus.html)|
|wide-minus|减少一天回到原周 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-minus.html)|
|wide-trim|首尾空格和前置零 · 原始高亮覆盖周行数|3|3|是|[无损图](shots/wide-trim.html)|
|wide-trim|首尾空格和前置零 · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[无损图](shots/wide-trim.html)|
|wide-trim|首尾空格和前置零 · 画面高亮行数|3|3|是|[无损图](shots/wide-trim.html)|
|wide-trim|首尾空格和前置零 · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/wide-trim.html)|
|wide-trim|首尾空格和前置零 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/wide-trim.html)|
|wide-trim|首尾空格和前置零 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[无损图](shots/wide-trim.html)|
|wide-trim|首尾空格和前置零 · 可见行数|3|3|是|[无损图](shots/wide-trim.html)|
|wide-trim|首尾空格和前置零 · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"11"]|[11,["2026-05-01","2026-05-11"],"11"]|是|[无损图](shots/wide-trim.html)|
|wide-trim|首尾空格和前置零 · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[无损图](shots/wide-trim.html)|
|wide-trim|首尾空格和前置零 · 错误状态与字段|false|false|是|[无损图](shots/wide-trim.html)|
|wide-trim|首尾空格和前置零 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-trim.html)|
|wide-invalid-0|拒绝 "" · 原始高亮覆盖周行数|3|3|是|[PNG](shots/wide-invalid-0.png)|
|wide-invalid-0|拒绝 "" · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[PNG](shots/wide-invalid-0.png)|
|wide-invalid-0|拒绝 "" · 画面高亮行数|3|3|是|[PNG](shots/wide-invalid-0.png)|
|wide-invalid-0|拒绝 "" · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/wide-invalid-0.png)|
|wide-invalid-0|拒绝 "" · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/wide-invalid-0.png)|
|wide-invalid-0|拒绝 "" · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[PNG](shots/wide-invalid-0.png)|
|wide-invalid-0|拒绝 "" · 可见行数|3|3|是|[PNG](shots/wide-invalid-0.png)|
|wide-invalid-0|拒绝 "" · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],""]|[11,["2026-05-01","2026-05-11"],""]|是|[PNG](shots/wide-invalid-0.png)|
|wide-invalid-0|拒绝 "" · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[PNG](shots/wide-invalid-0.png)|
|wide-invalid-0|拒绝 "" · 错误状态与字段|true|true|是|[PNG](shots/wide-invalid-0.png)|
|wide-invalid-0|拒绝 "" · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/wide-invalid-0.png)|
|wide-invalid-0|拒绝 "" · 实际键盘焦点|"INPUT"|"INPUT"|是|[PNG](shots/wide-invalid-0.png)|
|wide-invalid-1|拒绝 "   " · 原始高亮覆盖周行数|3|3|是|[PNG](shots/wide-invalid-0.png)|
|wide-invalid-1|拒绝 "   " · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[PNG](shots/wide-invalid-0.png)|
|wide-invalid-1|拒绝 "   " · 画面高亮行数|3|3|是|[PNG](shots/wide-invalid-0.png)|
|wide-invalid-1|拒绝 "   " · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/wide-invalid-0.png)|
|wide-invalid-1|拒绝 "   " · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/wide-invalid-0.png)|
|wide-invalid-1|拒绝 "   " · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[PNG](shots/wide-invalid-0.png)|
|wide-invalid-1|拒绝 "   " · 可见行数|3|3|是|[PNG](shots/wide-invalid-0.png)|
|wide-invalid-1|拒绝 "   " · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"   "]|[11,["2026-05-01","2026-05-11"],"   "]|是|[PNG](shots/wide-invalid-0.png)|
|wide-invalid-1|拒绝 "   " · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[PNG](shots/wide-invalid-0.png)|
|wide-invalid-1|拒绝 "   " · 错误状态与字段|true|true|是|[PNG](shots/wide-invalid-0.png)|
|wide-invalid-1|拒绝 "   " · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/wide-invalid-0.png)|
|wide-invalid-1|拒绝 "   " · 实际键盘焦点|"INPUT"|"INPUT"|是|[PNG](shots/wide-invalid-0.png)|
|wide-invalid-2|拒绝 "-1" · 原始高亮覆盖周行数|3|3|是|[无损图](shots/wide-invalid-2.html)|
|wide-invalid-2|拒绝 "-1" · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[无损图](shots/wide-invalid-2.html)|
|wide-invalid-2|拒绝 "-1" · 画面高亮行数|3|3|是|[无损图](shots/wide-invalid-2.html)|
|wide-invalid-2|拒绝 "-1" · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/wide-invalid-2.html)|
|wide-invalid-2|拒绝 "-1" · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/wide-invalid-2.html)|
|wide-invalid-2|拒绝 "-1" · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[无损图](shots/wide-invalid-2.html)|
|wide-invalid-2|拒绝 "-1" · 可见行数|3|3|是|[无损图](shots/wide-invalid-2.html)|
|wide-invalid-2|拒绝 "-1" · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"-1"]|[11,["2026-05-01","2026-05-11"],"-1"]|是|[无损图](shots/wide-invalid-2.html)|
|wide-invalid-2|拒绝 "-1" · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[无损图](shots/wide-invalid-2.html)|
|wide-invalid-2|拒绝 "-1" · 错误状态与字段|true|true|是|[无损图](shots/wide-invalid-2.html)|
|wide-invalid-2|拒绝 "-1" · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-invalid-2.html)|
|wide-invalid-2|拒绝 "-1" · 实际键盘焦点|"INPUT"|"INPUT"|是|[无损图](shots/wide-invalid-2.html)|
|wide-invalid-3|拒绝 "+4" · 原始高亮覆盖周行数|3|3|是|[无损图](shots/wide-invalid-3.html)|
|wide-invalid-3|拒绝 "+4" · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[无损图](shots/wide-invalid-3.html)|
|wide-invalid-3|拒绝 "+4" · 画面高亮行数|3|3|是|[无损图](shots/wide-invalid-3.html)|
|wide-invalid-3|拒绝 "+4" · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/wide-invalid-3.html)|
|wide-invalid-3|拒绝 "+4" · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/wide-invalid-3.html)|
|wide-invalid-3|拒绝 "+4" · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[无损图](shots/wide-invalid-3.html)|
|wide-invalid-3|拒绝 "+4" · 可见行数|3|3|是|[无损图](shots/wide-invalid-3.html)|
|wide-invalid-3|拒绝 "+4" · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"+4"]|[11,["2026-05-01","2026-05-11"],"+4"]|是|[无损图](shots/wide-invalid-3.html)|
|wide-invalid-3|拒绝 "+4" · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[无损图](shots/wide-invalid-3.html)|
|wide-invalid-3|拒绝 "+4" · 错误状态与字段|true|true|是|[无损图](shots/wide-invalid-3.html)|
|wide-invalid-3|拒绝 "+4" · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-invalid-3.html)|
|wide-invalid-3|拒绝 "+4" · 实际键盘焦点|"INPUT"|"INPUT"|是|[无损图](shots/wide-invalid-3.html)|
|wide-invalid-4|拒绝 "0" · 原始高亮覆盖周行数|3|3|是|[无损图](shots/wide-invalid-4.html)|
|wide-invalid-4|拒绝 "0" · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[无损图](shots/wide-invalid-4.html)|
|wide-invalid-4|拒绝 "0" · 画面高亮行数|3|3|是|[无损图](shots/wide-invalid-4.html)|
|wide-invalid-4|拒绝 "0" · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/wide-invalid-4.html)|
|wide-invalid-4|拒绝 "0" · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/wide-invalid-4.html)|
|wide-invalid-4|拒绝 "0" · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[无损图](shots/wide-invalid-4.html)|
|wide-invalid-4|拒绝 "0" · 可见行数|3|3|是|[无损图](shots/wide-invalid-4.html)|
|wide-invalid-4|拒绝 "0" · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"0"]|[11,["2026-05-01","2026-05-11"],"0"]|是|[无损图](shots/wide-invalid-4.html)|
|wide-invalid-4|拒绝 "0" · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[无损图](shots/wide-invalid-4.html)|
|wide-invalid-4|拒绝 "0" · 错误状态与字段|true|true|是|[无损图](shots/wide-invalid-4.html)|
|wide-invalid-4|拒绝 "0" · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-invalid-4.html)|
|wide-invalid-4|拒绝 "0" · 实际键盘焦点|"INPUT"|"INPUT"|是|[无损图](shots/wide-invalid-4.html)|
|wide-invalid-5|拒绝 "1.2" · 原始高亮覆盖周行数|3|3|是|[无损图](shots/wide-invalid-5.html)|
|wide-invalid-5|拒绝 "1.2" · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[无损图](shots/wide-invalid-5.html)|
|wide-invalid-5|拒绝 "1.2" · 画面高亮行数|3|3|是|[无损图](shots/wide-invalid-5.html)|
|wide-invalid-5|拒绝 "1.2" · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/wide-invalid-5.html)|
|wide-invalid-5|拒绝 "1.2" · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/wide-invalid-5.html)|
|wide-invalid-5|拒绝 "1.2" · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[无损图](shots/wide-invalid-5.html)|
|wide-invalid-5|拒绝 "1.2" · 可见行数|3|3|是|[无损图](shots/wide-invalid-5.html)|
|wide-invalid-5|拒绝 "1.2" · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"1.2"]|[11,["2026-05-01","2026-05-11"],"1.2"]|是|[无损图](shots/wide-invalid-5.html)|
|wide-invalid-5|拒绝 "1.2" · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[无损图](shots/wide-invalid-5.html)|
|wide-invalid-5|拒绝 "1.2" · 错误状态与字段|true|true|是|[无损图](shots/wide-invalid-5.html)|
|wide-invalid-5|拒绝 "1.2" · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-invalid-5.html)|
|wide-invalid-5|拒绝 "1.2" · 实际键盘焦点|"INPUT"|"INPUT"|是|[无损图](shots/wide-invalid-5.html)|
|wide-invalid-6|拒绝 "1e1" · 原始高亮覆盖周行数|3|3|是|[无损图](shots/wide-invalid-6.html)|
|wide-invalid-6|拒绝 "1e1" · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[无损图](shots/wide-invalid-6.html)|
|wide-invalid-6|拒绝 "1e1" · 画面高亮行数|3|3|是|[无损图](shots/wide-invalid-6.html)|
|wide-invalid-6|拒绝 "1e1" · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/wide-invalid-6.html)|
|wide-invalid-6|拒绝 "1e1" · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/wide-invalid-6.html)|
|wide-invalid-6|拒绝 "1e1" · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[无损图](shots/wide-invalid-6.html)|
|wide-invalid-6|拒绝 "1e1" · 可见行数|3|3|是|[无损图](shots/wide-invalid-6.html)|
|wide-invalid-6|拒绝 "1e1" · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"1e1"]|[11,["2026-05-01","2026-05-11"],"1e1"]|是|[无损图](shots/wide-invalid-6.html)|
|wide-invalid-6|拒绝 "1e1" · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[无损图](shots/wide-invalid-6.html)|
|wide-invalid-6|拒绝 "1e1" · 错误状态与字段|true|true|是|[无损图](shots/wide-invalid-6.html)|
|wide-invalid-6|拒绝 "1e1" · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-invalid-6.html)|
|wide-invalid-6|拒绝 "1e1" · 实际键盘焦点|"INPUT"|"INPUT"|是|[无损图](shots/wide-invalid-6.html)|
|wide-invalid-7|拒绝 "五月" · 原始高亮覆盖周行数|3|3|是|[无损图](shots/wide-invalid-7.html)|
|wide-invalid-7|拒绝 "五月" · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[无损图](shots/wide-invalid-7.html)|
|wide-invalid-7|拒绝 "五月" · 画面高亮行数|3|3|是|[无损图](shots/wide-invalid-7.html)|
|wide-invalid-7|拒绝 "五月" · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/wide-invalid-7.html)|
|wide-invalid-7|拒绝 "五月" · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/wide-invalid-7.html)|
|wide-invalid-7|拒绝 "五月" · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[无损图](shots/wide-invalid-7.html)|
|wide-invalid-7|拒绝 "五月" · 可见行数|3|3|是|[无损图](shots/wide-invalid-7.html)|
|wide-invalid-7|拒绝 "五月" · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"五月"]|[11,["2026-05-01","2026-05-11"],"五月"]|是|[无损图](shots/wide-invalid-7.html)|
|wide-invalid-7|拒绝 "五月" · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[无损图](shots/wide-invalid-7.html)|
|wide-invalid-7|拒绝 "五月" · 错误状态与字段|true|true|是|[无损图](shots/wide-invalid-7.html)|
|wide-invalid-7|拒绝 "五月" · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-invalid-7.html)|
|wide-invalid-7|拒绝 "五月" · 实际键盘焦点|"INPUT"|"INPUT"|是|[无损图](shots/wide-invalid-7.html)|
|wide-invalid-8|拒绝 "32" · 原始高亮覆盖周行数|3|3|是|[无损图](shots/wide-invalid-8.html)|
|wide-invalid-8|拒绝 "32" · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[无损图](shots/wide-invalid-8.html)|
|wide-invalid-8|拒绝 "32" · 画面高亮行数|3|3|是|[无损图](shots/wide-invalid-8.html)|
|wide-invalid-8|拒绝 "32" · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/wide-invalid-8.html)|
|wide-invalid-8|拒绝 "32" · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/wide-invalid-8.html)|
|wide-invalid-8|拒绝 "32" · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[无损图](shots/wide-invalid-8.html)|
|wide-invalid-8|拒绝 "32" · 可见行数|3|3|是|[无损图](shots/wide-invalid-8.html)|
|wide-invalid-8|拒绝 "32" · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"32"]|[11,["2026-05-01","2026-05-11"],"32"]|是|[无损图](shots/wide-invalid-8.html)|
|wide-invalid-8|拒绝 "32" · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[无损图](shots/wide-invalid-8.html)|
|wide-invalid-8|拒绝 "32" · 错误状态与字段|true|true|是|[无损图](shots/wide-invalid-8.html)|
|wide-invalid-8|拒绝 "32" · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-invalid-8.html)|
|wide-invalid-8|拒绝 "32" · 实际键盘焦点|"INPUT"|"INPUT"|是|[无损图](shots/wide-invalid-8.html)|
|wide-invalid-9|拒绝 "999999999999999999999999" · 原始高亮覆盖周行数|3|3|是|[无损图](shots/wide-invalid-9.html)|
|wide-invalid-9|拒绝 "999999999999999999999999" · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[无损图](shots/wide-invalid-9.html)|
|wide-invalid-9|拒绝 "999999999999999999999999" · 画面高亮行数|3|3|是|[无损图](shots/wide-invalid-9.html)|
|wide-invalid-9|拒绝 "999999999999999999999999" · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/wide-invalid-9.html)|
|wide-invalid-9|拒绝 "999999999999999999999999" · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/wide-invalid-9.html)|
|wide-invalid-9|拒绝 "999999999999999999999999" · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[无损图](shots/wide-invalid-9.html)|
|wide-invalid-9|拒绝 "999999999999999999999999" · 可见行数|3|3|是|[无损图](shots/wide-invalid-9.html)|
|wide-invalid-9|拒绝 "999999999999999999999999" · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"999999999999999999999999"]|[11,["2026-05-01","2026-05-11"],"999999999999999999999999"]|是|[无损图](shots/wide-invalid-9.html)|
|wide-invalid-9|拒绝 "999999999999999999999999" · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[无损图](shots/wide-invalid-9.html)|
|wide-invalid-9|拒绝 "999999999999999999999999" · 错误状态与字段|true|true|是|[无损图](shots/wide-invalid-9.html)|
|wide-invalid-9|拒绝 "999999999999999999999999" · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-invalid-9.html)|
|wide-invalid-9|拒绝 "999999999999999999999999" · 实际键盘焦点|"INPUT"|"INPUT"|是|[无损图](shots/wide-invalid-9.html)|
|wide-revert|撤销非法草稿 · 原始高亮覆盖周行数|3|3|是|[无损图](shots/wide-trim.html)|
|wide-revert|撤销非法草稿 · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[无损图](shots/wide-trim.html)|
|wide-revert|撤销非法草稿 · 画面高亮行数|3|3|是|[无损图](shots/wide-trim.html)|
|wide-revert|撤销非法草稿 · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/wide-trim.html)|
|wide-revert|撤销非法草稿 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/wide-trim.html)|
|wide-revert|撤销非法草稿 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[无损图](shots/wide-trim.html)|
|wide-revert|撤销非法草稿 · 可见行数|3|3|是|[无损图](shots/wide-trim.html)|
|wide-revert|撤销非法草稿 · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"11"]|[11,["2026-05-01","2026-05-11"],"11"]|是|[无损图](shots/wide-trim.html)|
|wide-revert|撤销非法草稿 · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[无损图](shots/wide-trim.html)|
|wide-revert|撤销非法草稿 · 错误状态与字段|false|false|是|[无损图](shots/wide-trim.html)|
|wide-revert|撤销非法草稿 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-trim.html)|
|wide-overflow|月末不许跨月 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/wide-overflow.html)|
|wide-overflow|月末不许跨月 · 原始起止、天数与预览|[31,31,1,false]|[31,31,1,false]|是|[无损图](shots/wide-overflow.html)|
|wide-overflow|月末不许跨月 · 画面高亮行数|1|1|是|[无损图](shots/wide-overflow.html)|
|wide-overflow|月末不许跨月 · 逐日填色|[31]|[31]|是|[无损图](shots/wide-overflow.html)|
|wide-overflow|月末不许跨月 · 逐条排期线|[31]|[31]|是|[无损图](shots/wide-overflow.html)|
|wide-overflow|月末不许跨月 · 日期选中、端点|[[31],[31]]|[[31],[31]]|是|[无损图](shots/wide-overflow.html)|
|wide-overflow|月末不许跨月 · 可见行数|1|1|是|[无损图](shots/wide-overflow.html)|
|wide-overflow|月末不许跨月 · 摘要、日期、草稿|[1,["2026-05-31","2026-05-31"],"2"]|[1,["2026-05-31","2026-05-31"],"2"]|是|[无损图](shots/wide-overflow.html)|
|wide-overflow|月末不许跨月 · 可见日期和星期|["05.31周日","05.31周日"]|["05.31周日","05.31周日"]|是|[无损图](shots/wide-overflow.html)|
|wide-overflow|月末不许跨月 · 错误状态与字段|true|true|是|[无损图](shots/wide-overflow.html)|
|wide-overflow|月末不许跨月 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-overflow.html)|
|wide-overflow-step|月末步进越界 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/wide-overflow-step.html)|
|wide-overflow-step|月末步进越界 · 原始起止、天数与预览|[31,31,1,false]|[31,31,1,false]|是|[无损图](shots/wide-overflow-step.html)|
|wide-overflow-step|月末步进越界 · 画面高亮行数|1|1|是|[无损图](shots/wide-overflow-step.html)|
|wide-overflow-step|月末步进越界 · 逐日填色|[31]|[31]|是|[无损图](shots/wide-overflow-step.html)|
|wide-overflow-step|月末步进越界 · 逐条排期线|[31]|[31]|是|[无损图](shots/wide-overflow-step.html)|
|wide-overflow-step|月末步进越界 · 日期选中、端点|[[31],[31]]|[[31],[31]]|是|[无损图](shots/wide-overflow-step.html)|
|wide-overflow-step|月末步进越界 · 可见行数|1|1|是|[无损图](shots/wide-overflow-step.html)|
|wide-overflow-step|月末步进越界 · 摘要、日期、草稿|[1,["2026-05-31","2026-05-31"],"1"]|[1,["2026-05-31","2026-05-31"],"1"]|是|[无损图](shots/wide-overflow-step.html)|
|wide-overflow-step|月末步进越界 · 可见日期和星期|["05.31周日","05.31周日"]|["05.31周日","05.31周日"]|是|[无损图](shots/wide-overflow-step.html)|
|wide-overflow-step|月末步进越界 · 错误状态与字段|true|true|是|[无损图](shots/wide-overflow-step.html)|
|wide-overflow-step|月末步进越界 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-overflow-step.html)|
|wide-underflow-step|单日不能再减 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/wide-underflow-step.html)|
|wide-underflow-step|单日不能再减 · 原始起止、天数与预览|[31,31,1,false]|[31,31,1,false]|是|[无损图](shots/wide-underflow-step.html)|
|wide-underflow-step|单日不能再减 · 画面高亮行数|1|1|是|[无损图](shots/wide-underflow-step.html)|
|wide-underflow-step|单日不能再减 · 逐日填色|[31]|[31]|是|[无损图](shots/wide-underflow-step.html)|
|wide-underflow-step|单日不能再减 · 逐条排期线|[31]|[31]|是|[无损图](shots/wide-underflow-step.html)|
|wide-underflow-step|单日不能再减 · 日期选中、端点|[[31],[31]]|[[31],[31]]|是|[无损图](shots/wide-underflow-step.html)|
|wide-underflow-step|单日不能再减 · 可见行数|1|1|是|[无损图](shots/wide-underflow-step.html)|
|wide-underflow-step|单日不能再减 · 摘要、日期、草稿|[1,["2026-05-31","2026-05-31"],"1"]|[1,["2026-05-31","2026-05-31"],"1"]|是|[无损图](shots/wide-underflow-step.html)|
|wide-underflow-step|单日不能再减 · 可见日期和星期|["05.31周日","05.31周日"]|["05.31周日","05.31周日"]|是|[无损图](shots/wide-underflow-step.html)|
|wide-underflow-step|单日不能再减 · 错误状态与字段|true|true|是|[无损图](shots/wide-underflow-step.html)|
|wide-underflow-step|单日不能再减 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-underflow-step.html)|
|wide-grid|月历结构和日期顺序 · 原始高亮覆盖周行数|1|1|是|[PNG](shots/wide-default.png)|
|wide-grid|月历结构和日期顺序 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[PNG](shots/wide-default.png)|
|wide-grid|月历结构和日期顺序 · 画面高亮行数|1|1|是|[PNG](shots/wide-default.png)|
|wide-grid|月历结构和日期顺序 · 逐日填色|[1,2,3]|[1,2,3]|是|[PNG](shots/wide-default.png)|
|wide-grid|月历结构和日期顺序 · 逐条排期线|[1,2,3]|[1,2,3]|是|[PNG](shots/wide-default.png)|
|wide-grid|月历结构和日期顺序 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[PNG](shots/wide-default.png)|
|wide-grid|月历结构和日期顺序 · 可见行数|1|1|是|[PNG](shots/wide-default.png)|
|wide-grid|月历结构和日期顺序 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[PNG](shots/wide-default.png)|
|wide-grid|月历结构和日期顺序 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[PNG](shots/wide-default.png)|
|wide-grid|月历结构和日期顺序 · 错误状态与字段|false|false|是|[PNG](shots/wide-default.png)|
|wide-grid|月历结构和日期顺序 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/wide-default.png)|
|wide-grid|真实星期、补位禁用、ARIA 名称和列数|["2026 年 5 月","一二三四五六日",4,true,true,[[null,null,null,null,1,2,3],[4,5,6,7,8,9,10],[11,12,13,14,15,16,17],[18,19,20,21,22,23,24],[25,26,27,28,29,30,31]]]|["2026 年 5 月","一二三四五六日",4,true,true,[[null,null,null,null,1,2,3],[4,5,6,7,8,9,10],[11,12,13,14,15,16,17],[18,19,20,21,22,23,24],[25,26,27,28,29,30,31]]]|是|[PNG](shots/wide-default.png)|
|wide-preview|按住 1 拖至 11 未松手 · 原始高亮覆盖周行数|3|3|是|[PNG](shots/wide-preview.png)|
|wide-preview|按住 1 拖至 11 未松手 · 原始起止、天数与预览|[1,11,11,true]|[1,11,11,true]|是|[PNG](shots/wide-preview.png)|
|wide-preview|按住 1 拖至 11 未松手 · 画面高亮行数|3|3|是|[PNG](shots/wide-preview.png)|
|wide-preview|按住 1 拖至 11 未松手 · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/wide-preview.png)|
|wide-preview|按住 1 拖至 11 未松手 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/wide-preview.png)|
|wide-preview|按住 1 拖至 11 未松手 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[PNG](shots/wide-preview.png)|
|wide-preview|按住 1 拖至 11 未松手 · 可见行数|3|3|是|[PNG](shots/wide-preview.png)|
|wide-preview|按住 1 拖至 11 未松手 · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"11"]|[11,["2026-05-01","2026-05-11"],"11"]|是|[PNG](shots/wide-preview.png)|
|wide-preview|按住 1 拖至 11 未松手 · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[PNG](shots/wide-preview.png)|
|wide-preview|按住 1 拖至 11 未松手 · 错误状态与字段|false|false|是|[PNG](shots/wide-preview.png)|
|wide-preview|按住 1 拖至 11 未松手 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/wide-preview.png)|
|wide-preview|按住 1 拖至 11 未松手 · 实际键盘焦点|1|1|是|[PNG](shots/wide-preview.png)|
|wide-capture|真实捕获事件及预览前已提交天数|[1,3]|[1,3]|是|[PNG](shots/wide-preview.png)|
|wide-drag|跨周松手提交 · 原始高亮覆盖周行数|3|3|是|[PNG](shots/wide-done.png)|
|wide-drag|跨周松手提交 · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[PNG](shots/wide-done.png)|
|wide-drag|跨周松手提交 · 画面高亮行数|3|3|是|[PNG](shots/wide-done.png)|
|wide-drag|跨周松手提交 · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/wide-done.png)|
|wide-drag|跨周松手提交 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/wide-done.png)|
|wide-drag|跨周松手提交 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[PNG](shots/wide-done.png)|
|wide-drag|跨周松手提交 · 可见行数|3|3|是|[PNG](shots/wide-done.png)|
|wide-drag|跨周松手提交 · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"11"]|[11,["2026-05-01","2026-05-11"],"11"]|是|[PNG](shots/wide-done.png)|
|wide-drag|跨周松手提交 · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[PNG](shots/wide-done.png)|
|wide-drag|跨周松手提交 · 错误状态与字段|false|false|是|[PNG](shots/wide-done.png)|
|wide-drag|跨周松手提交 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/wide-done.png)|
|wide-drag|跨周松手提交 · 实际键盘焦点|11|11|是|[PNG](shots/wide-done.png)|
|wide-reverse|反向从 11 拖回 1 · 原始高亮覆盖周行数|3|3|是|[PNG](shots/wide-done.png)|
|wide-reverse|反向从 11 拖回 1 · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[PNG](shots/wide-done.png)|
|wide-reverse|反向从 11 拖回 1 · 画面高亮行数|3|3|是|[PNG](shots/wide-done.png)|
|wide-reverse|反向从 11 拖回 1 · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/wide-done.png)|
|wide-reverse|反向从 11 拖回 1 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/wide-done.png)|
|wide-reverse|反向从 11 拖回 1 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[PNG](shots/wide-done.png)|
|wide-reverse|反向从 11 拖回 1 · 可见行数|3|3|是|[PNG](shots/wide-done.png)|
|wide-reverse|反向从 11 拖回 1 · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"11"]|[11,["2026-05-01","2026-05-11"],"11"]|是|[PNG](shots/wide-done.png)|
|wide-reverse|反向从 11 拖回 1 · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[PNG](shots/wide-done.png)|
|wide-reverse|反向从 11 拖回 1 · 错误状态与字段|false|false|是|[PNG](shots/wide-done.png)|
|wide-reverse|反向从 11 拖回 1 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/wide-done.png)|
|wide-reverse|反向从 11 拖回 1 · 实际键盘焦点|1|1|是|[PNG](shots/wide-done.png)|
|wide-next|再次按下从 22 拖回 8 · 原始高亮覆盖周行数|3|3|是|[PNG](shots/wide-next.png)|
|wide-next|再次按下从 22 拖回 8 · 原始起止、天数与预览|[8,22,15,false]|[8,22,15,false]|是|[PNG](shots/wide-next.png)|
|wide-next|再次按下从 22 拖回 8 · 画面高亮行数|3|3|是|[PNG](shots/wide-next.png)|
|wide-next|再次按下从 22 拖回 8 · 逐日填色|[8,9,10,11,12,13,14,15,16,17,18,19,20,21,22]|[8,9,10,11,12,13,14,15,16,17,18,19,20,21,22]|是|[PNG](shots/wide-next.png)|
|wide-next|再次按下从 22 拖回 8 · 逐条排期线|[8,9,10,11,12,13,14,15,16,17,18,19,20,21,22]|[8,9,10,11,12,13,14,15,16,17,18,19,20,21,22]|是|[PNG](shots/wide-next.png)|
|wide-next|再次按下从 22 拖回 8 · 日期选中、端点|[[8,9,10,11,12,13,14,15,16,17,18,19,20,21,22],[8,22]]|[[8,9,10,11,12,13,14,15,16,17,18,19,20,21,22],[8,22]]|是|[PNG](shots/wide-next.png)|
|wide-next|再次按下从 22 拖回 8 · 可见行数|3|3|是|[PNG](shots/wide-next.png)|
|wide-next|再次按下从 22 拖回 8 · 摘要、日期、草稿|[15,["2026-05-08","2026-05-22"],"15"]|[15,["2026-05-08","2026-05-22"],"15"]|是|[PNG](shots/wide-next.png)|
|wide-next|再次按下从 22 拖回 8 · 可见日期和星期|["05.08周五","05.22周五"]|["05.08周五","05.22周五"]|是|[PNG](shots/wide-next.png)|
|wide-next|再次按下从 22 拖回 8 · 错误状态与字段|false|false|是|[PNG](shots/wide-next.png)|
|wide-next|再次按下从 22 拖回 8 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/wide-next.png)|
|wide-next|再次按下从 22 拖回 8 · 实际键盘焦点|8|8|是|[PNG](shots/wide-next.png)|
|wide-back|出界返回再释放 · 原始高亮覆盖周行数|2|2|是|[无损图](shots/wide-back.html)|
|wide-back|出界返回再释放 · 原始起止、天数与预览|[3,5,3,false]|[3,5,3,false]|是|[无损图](shots/wide-back.html)|
|wide-back|出界返回再释放 · 画面高亮行数|2|2|是|[无损图](shots/wide-back.html)|
|wide-back|出界返回再释放 · 逐日填色|[3,4,5]|[3,4,5]|是|[无损图](shots/wide-back.html)|
|wide-back|出界返回再释放 · 逐条排期线|[3,4,5]|[3,4,5]|是|[无损图](shots/wide-back.html)|
|wide-back|出界返回再释放 · 日期选中、端点|[[3,4,5],[3,5]]|[[3,4,5],[3,5]]|是|[无损图](shots/wide-back.html)|
|wide-back|出界返回再释放 · 可见行数|2|2|是|[无损图](shots/wide-back.html)|
|wide-back|出界返回再释放 · 摘要、日期、草稿|[3,["2026-05-03","2026-05-05"],"3"]|[3,["2026-05-03","2026-05-05"],"3"]|是|[无损图](shots/wide-back.html)|
|wide-back|出界返回再释放 · 可见日期和星期|["05.03周日","05.05周二"]|["05.03周日","05.05周二"]|是|[无损图](shots/wide-back.html)|
|wide-back|出界返回再释放 · 错误状态与字段|false|false|是|[无损图](shots/wide-back.html)|
|wide-back|出界返回再释放 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-back.html)|
|wide-back|出界返回再释放 · 实际键盘焦点|5|5|是|[无损图](shots/wide-back.html)|
|wide-outside|网格外松手取消 · 原始高亮覆盖周行数|2|2|是|[无损图](shots/wide-back.html)|
|wide-outside|网格外松手取消 · 原始起止、天数与预览|[3,5,3,false]|[3,5,3,false]|是|[无损图](shots/wide-back.html)|
|wide-outside|网格外松手取消 · 画面高亮行数|2|2|是|[无损图](shots/wide-back.html)|
|wide-outside|网格外松手取消 · 逐日填色|[3,4,5]|[3,4,5]|是|[无损图](shots/wide-back.html)|
|wide-outside|网格外松手取消 · 逐条排期线|[3,4,5]|[3,4,5]|是|[无损图](shots/wide-back.html)|
|wide-outside|网格外松手取消 · 日期选中、端点|[[3,4,5],[3,5]]|[[3,4,5],[3,5]]|是|[无损图](shots/wide-back.html)|
|wide-outside|网格外松手取消 · 可见行数|2|2|是|[无损图](shots/wide-back.html)|
|wide-outside|网格外松手取消 · 摘要、日期、草稿|[3,["2026-05-03","2026-05-05"],"3"]|[3,["2026-05-03","2026-05-05"],"3"]|是|[无损图](shots/wide-back.html)|
|wide-outside|网格外松手取消 · 可见日期和星期|["05.03周日","05.05周二"]|["05.03周日","05.05周二"]|是|[无损图](shots/wide-back.html)|
|wide-outside|网格外松手取消 · 错误状态与字段|false|false|是|[无损图](shots/wide-back.html)|
|wide-outside|网格外松手取消 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-back.html)|
|wide-outside|网格外松手取消 · 实际键盘焦点|5|5|是|[无损图](shots/wide-back.html)|
|wide-cancel|Escape 后旧释放无效 · 原始高亮覆盖周行数|2|2|是|[无损图](shots/wide-cancel.html)|
|wide-cancel|Escape 后旧释放无效 · 原始起止、天数与预览|[3,5,3,false]|[3,5,3,false]|是|[无损图](shots/wide-cancel.html)|
|wide-cancel|Escape 后旧释放无效 · 画面高亮行数|2|2|是|[无损图](shots/wide-cancel.html)|
|wide-cancel|Escape 后旧释放无效 · 逐日填色|[3,4,5]|[3,4,5]|是|[无损图](shots/wide-cancel.html)|
|wide-cancel|Escape 后旧释放无效 · 逐条排期线|[3,4,5]|[3,4,5]|是|[无损图](shots/wide-cancel.html)|
|wide-cancel|Escape 后旧释放无效 · 日期选中、端点|[[3,4,5],[3,5]]|[[3,4,5],[3,5]]|是|[无损图](shots/wide-cancel.html)|
|wide-cancel|Escape 后旧释放无效 · 可见行数|2|2|是|[无损图](shots/wide-cancel.html)|
|wide-cancel|Escape 后旧释放无效 · 摘要、日期、草稿|[3,["2026-05-03","2026-05-05"],"3"]|[3,["2026-05-03","2026-05-05"],"3"]|是|[无损图](shots/wide-cancel.html)|
|wide-cancel|Escape 后旧释放无效 · 可见日期和星期|["05.03周日","05.05周二"]|["05.03周日","05.05周二"]|是|[无损图](shots/wide-cancel.html)|
|wide-cancel|Escape 后旧释放无效 · 错误状态与字段|false|false|是|[无损图](shots/wide-cancel.html)|
|wide-cancel|Escape 后旧释放无效 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-cancel.html)|
|wide-cancel|Escape 后旧释放无效 · 实际键盘焦点|5|5|是|[无损图](shots/wide-cancel.html)|
|wide-lost|失去捕获后取消 · 原始高亮覆盖周行数|2|2|是|[无损图](shots/wide-lost.html)|
|wide-lost|失去捕获后取消 · 原始起止、天数与预览|[3,5,3,false]|[3,5,3,false]|是|[无损图](shots/wide-lost.html)|
|wide-lost|失去捕获后取消 · 画面高亮行数|2|2|是|[无损图](shots/wide-lost.html)|
|wide-lost|失去捕获后取消 · 逐日填色|[3,4,5]|[3,4,5]|是|[无损图](shots/wide-lost.html)|
|wide-lost|失去捕获后取消 · 逐条排期线|[3,4,5]|[3,4,5]|是|[无损图](shots/wide-lost.html)|
|wide-lost|失去捕获后取消 · 日期选中、端点|[[3,4,5],[3,5]]|[[3,4,5],[3,5]]|是|[无损图](shots/wide-lost.html)|
|wide-lost|失去捕获后取消 · 可见行数|2|2|是|[无损图](shots/wide-lost.html)|
|wide-lost|失去捕获后取消 · 摘要、日期、草稿|[3,["2026-05-03","2026-05-05"],"3"]|[3,["2026-05-03","2026-05-05"],"3"]|是|[无损图](shots/wide-lost.html)|
|wide-lost|失去捕获后取消 · 可见日期和星期|["05.03周日","05.05周二"]|["05.03周日","05.05周二"]|是|[无损图](shots/wide-lost.html)|
|wide-lost|失去捕获后取消 · 错误状态与字段|false|false|是|[无损图](shots/wide-lost.html)|
|wide-lost|失去捕获后取消 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-lost.html)|
|wide-lost|失去捕获后取消 · 实际键盘焦点|5|5|是|[无损图](shots/wide-lost.html)|
|wide-blur|模拟窗口失焦后释放 · 原始高亮覆盖周行数|2|2|是|[无损图](shots/wide-blur.html)|
|wide-blur|模拟窗口失焦后释放 · 原始起止、天数与预览|[3,5,3,false]|[3,5,3,false]|是|[无损图](shots/wide-blur.html)|
|wide-blur|模拟窗口失焦后释放 · 画面高亮行数|2|2|是|[无损图](shots/wide-blur.html)|
|wide-blur|模拟窗口失焦后释放 · 逐日填色|[3,4,5]|[3,4,5]|是|[无损图](shots/wide-blur.html)|
|wide-blur|模拟窗口失焦后释放 · 逐条排期线|[3,4,5]|[3,4,5]|是|[无损图](shots/wide-blur.html)|
|wide-blur|模拟窗口失焦后释放 · 日期选中、端点|[[3,4,5],[3,5]]|[[3,4,5],[3,5]]|是|[无损图](shots/wide-blur.html)|
|wide-blur|模拟窗口失焦后释放 · 可见行数|2|2|是|[无损图](shots/wide-blur.html)|
|wide-blur|模拟窗口失焦后释放 · 摘要、日期、草稿|[3,["2026-05-03","2026-05-05"],"3"]|[3,["2026-05-03","2026-05-05"],"3"]|是|[无损图](shots/wide-blur.html)|
|wide-blur|模拟窗口失焦后释放 · 可见日期和星期|["05.03周日","05.05周二"]|["05.03周日","05.05周二"]|是|[无损图](shots/wide-blur.html)|
|wide-blur|模拟窗口失焦后释放 · 错误状态与字段|false|false|是|[无损图](shots/wide-blur.html)|
|wide-blur|模拟窗口失焦后释放 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-blur.html)|
|wide-right|忽略副键 · 原始高亮覆盖周行数|2|2|是|[无损图](shots/wide-right.html)|
|wide-right|忽略副键 · 原始起止、天数与预览|[3,5,3,false]|[3,5,3,false]|是|[无损图](shots/wide-right.html)|
|wide-right|忽略副键 · 画面高亮行数|2|2|是|[无损图](shots/wide-right.html)|
|wide-right|忽略副键 · 逐日填色|[3,4,5]|[3,4,5]|是|[无损图](shots/wide-right.html)|
|wide-right|忽略副键 · 逐条排期线|[3,4,5]|[3,4,5]|是|[无损图](shots/wide-right.html)|
|wide-right|忽略副键 · 日期选中、端点|[[3,4,5],[3,5]]|[[3,4,5],[3,5]]|是|[无损图](shots/wide-right.html)|
|wide-right|忽略副键 · 可见行数|2|2|是|[无损图](shots/wide-right.html)|
|wide-right|忽略副键 · 摘要、日期、草稿|[3,["2026-05-03","2026-05-05"],"3"]|[3,["2026-05-03","2026-05-05"],"3"]|是|[无损图](shots/wide-right.html)|
|wide-right|忽略副键 · 可见日期和星期|["05.03周日","05.05周二"]|["05.03周日","05.05周二"]|是|[无损图](shots/wide-right.html)|
|wide-right|忽略副键 · 错误状态与字段|false|false|是|[无损图](shots/wide-right.html)|
|wide-right|忽略副键 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-right.html)|
|wide-disabled|上月补位不可选 · 原始高亮覆盖周行数|2|2|是|[无损图](shots/wide-back.html)|
|wide-disabled|上月补位不可选 · 原始起止、天数与预览|[3,5,3,false]|[3,5,3,false]|是|[无损图](shots/wide-back.html)|
|wide-disabled|上月补位不可选 · 画面高亮行数|2|2|是|[无损图](shots/wide-back.html)|
|wide-disabled|上月补位不可选 · 逐日填色|[3,4,5]|[3,4,5]|是|[无损图](shots/wide-back.html)|
|wide-disabled|上月补位不可选 · 逐条排期线|[3,4,5]|[3,4,5]|是|[无损图](shots/wide-back.html)|
|wide-disabled|上月补位不可选 · 日期选中、端点|[[3,4,5],[3,5]]|[[3,4,5],[3,5]]|是|[无损图](shots/wide-back.html)|
|wide-disabled|上月补位不可选 · 可见行数|2|2|是|[无损图](shots/wide-back.html)|
|wide-disabled|上月补位不可选 · 摘要、日期、草稿|[3,["2026-05-03","2026-05-05"],"3"]|[3,["2026-05-03","2026-05-05"],"3"]|是|[无损图](shots/wide-back.html)|
|wide-disabled|上月补位不可选 · 可见日期和星期|["05.03周日","05.05周二"]|["05.03周日","05.05周二"]|是|[无损图](shots/wide-back.html)|
|wide-disabled|上月补位不可选 · 错误状态与字段|false|false|是|[无损图](shots/wide-back.html)|
|wide-disabled|上月补位不可选 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-back.html)|
|wide-stale|捕获中重置再松手 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/wide-stale.html)|
|wide-stale|捕获中重置再松手 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[无损图](shots/wide-stale.html)|
|wide-stale|捕获中重置再松手 · 画面高亮行数|1|1|是|[无损图](shots/wide-stale.html)|
|wide-stale|捕获中重置再松手 · 逐日填色|[1,2,3]|[1,2,3]|是|[无损图](shots/wide-stale.html)|
|wide-stale|捕获中重置再松手 · 逐条排期线|[1,2,3]|[1,2,3]|是|[无损图](shots/wide-stale.html)|
|wide-stale|捕获中重置再松手 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[无损图](shots/wide-stale.html)|
|wide-stale|捕获中重置再松手 · 可见行数|1|1|是|[无损图](shots/wide-stale.html)|
|wide-stale|捕获中重置再松手 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[无损图](shots/wide-stale.html)|
|wide-stale|捕获中重置再松手 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[无损图](shots/wide-stale.html)|
|wide-stale|捕获中重置再松手 · 错误状态与字段|false|false|是|[无损图](shots/wide-stale.html)|
|wide-stale|捕获中重置再松手 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-stale.html)|
|wide-race|拖动中提交 11，旧释放不得覆盖 · 原始高亮覆盖周行数|3|3|是|[PNG](shots/wide-done.png)|
|wide-race|拖动中提交 11，旧释放不得覆盖 · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[PNG](shots/wide-done.png)|
|wide-race|拖动中提交 11，旧释放不得覆盖 · 画面高亮行数|3|3|是|[PNG](shots/wide-done.png)|
|wide-race|拖动中提交 11，旧释放不得覆盖 · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/wide-done.png)|
|wide-race|拖动中提交 11，旧释放不得覆盖 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/wide-done.png)|
|wide-race|拖动中提交 11，旧释放不得覆盖 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[PNG](shots/wide-done.png)|
|wide-race|拖动中提交 11，旧释放不得覆盖 · 可见行数|3|3|是|[PNG](shots/wide-done.png)|
|wide-race|拖动中提交 11，旧释放不得覆盖 · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"11"]|[11,["2026-05-01","2026-05-11"],"11"]|是|[PNG](shots/wide-done.png)|
|wide-race|拖动中提交 11，旧释放不得覆盖 · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[PNG](shots/wide-done.png)|
|wide-race|拖动中提交 11，旧释放不得覆盖 · 错误状态与字段|false|false|是|[PNG](shots/wide-done.png)|
|wide-race|拖动中提交 11，旧释放不得覆盖 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/wide-done.png)|
|wide-lower|月初夹取 · 原始高亮覆盖周行数|1|1|是|[PNG](shots/wide-focus.png)|
|wide-lower|月初夹取 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[PNG](shots/wide-focus.png)|
|wide-lower|月初夹取 · 画面高亮行数|1|1|是|[PNG](shots/wide-focus.png)|
|wide-lower|月初夹取 · 逐日填色|[1,2,3]|[1,2,3]|是|[PNG](shots/wide-focus.png)|
|wide-lower|月初夹取 · 逐条排期线|[1,2,3]|[1,2,3]|是|[PNG](shots/wide-focus.png)|
|wide-lower|月初夹取 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[PNG](shots/wide-focus.png)|
|wide-lower|月初夹取 · 可见行数|1|1|是|[PNG](shots/wide-focus.png)|
|wide-lower|月初夹取 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[PNG](shots/wide-focus.png)|
|wide-lower|月初夹取 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[PNG](shots/wide-focus.png)|
|wide-lower|月初夹取 · 错误状态与字段|false|false|是|[PNG](shots/wide-focus.png)|
|wide-lower|月初夹取 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/wide-focus.png)|
|wide-lower|月初夹取 · 实际键盘焦点|1|1|是|[PNG](shots/wide-focus.png)|
|wide-move|周末、右移和下移只移焦点 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/wide-move.html)|
|wide-move|周末、右移和下移只移焦点 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[无损图](shots/wide-move.html)|
|wide-move|周末、右移和下移只移焦点 · 画面高亮行数|1|1|是|[无损图](shots/wide-move.html)|
|wide-move|周末、右移和下移只移焦点 · 逐日填色|[1,2,3]|[1,2,3]|是|[无损图](shots/wide-move.html)|
|wide-move|周末、右移和下移只移焦点 · 逐条排期线|[1,2,3]|[1,2,3]|是|[无损图](shots/wide-move.html)|
|wide-move|周末、右移和下移只移焦点 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[无损图](shots/wide-move.html)|
|wide-move|周末、右移和下移只移焦点 · 可见行数|1|1|是|[无损图](shots/wide-move.html)|
|wide-move|周末、右移和下移只移焦点 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[无损图](shots/wide-move.html)|
|wide-move|周末、右移和下移只移焦点 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[无损图](shots/wide-move.html)|
|wide-move|周末、右移和下移只移焦点 · 错误状态与字段|false|false|是|[无损图](shots/wide-move.html)|
|wide-move|周末、右移和下移只移焦点 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-move.html)|
|wide-move|周末、右移和下移只移焦点 · 实际键盘焦点|11|11|是|[无损图](shots/wide-move.html)|
|wide-extend|Shift 持续扩展并越过锚点 · 原始高亮覆盖周行数|2|2|是|[无损图](shots/wide-extend.html)|
|wide-extend|Shift 持续扩展并越过锚点 · 原始起止、天数与预览|[5,11,7,false]|[5,11,7,false]|是|[无损图](shots/wide-extend.html)|
|wide-extend|Shift 持续扩展并越过锚点 · 画面高亮行数|2|2|是|[无损图](shots/wide-extend.html)|
|wide-extend|Shift 持续扩展并越过锚点 · 逐日填色|[5,6,7,8,9,10,11]|[5,6,7,8,9,10,11]|是|[无损图](shots/wide-extend.html)|
|wide-extend|Shift 持续扩展并越过锚点 · 逐条排期线|[5,6,7,8,9,10,11]|[5,6,7,8,9,10,11]|是|[无损图](shots/wide-extend.html)|
|wide-extend|Shift 持续扩展并越过锚点 · 日期选中、端点|[[5,6,7,8,9,10,11],[5,11]]|[[5,6,7,8,9,10,11],[5,11]]|是|[无损图](shots/wide-extend.html)|
|wide-extend|Shift 持续扩展并越过锚点 · 可见行数|2|2|是|[无损图](shots/wide-extend.html)|
|wide-extend|Shift 持续扩展并越过锚点 · 摘要、日期、草稿|[7,["2026-05-05","2026-05-11"],"7"]|[7,["2026-05-05","2026-05-11"],"7"]|是|[无损图](shots/wide-extend.html)|
|wide-extend|Shift 持续扩展并越过锚点 · 可见日期和星期|["05.05周二","05.11周一"]|["05.05周二","05.11周一"]|是|[无损图](shots/wide-extend.html)|
|wide-extend|Shift 持续扩展并越过锚点 · 错误状态与字段|false|false|是|[无损图](shots/wide-extend.html)|
|wide-extend|Shift 持续扩展并越过锚点 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-extend.html)|
|wide-extend|Shift 持续扩展并越过锚点 · 实际键盘焦点|5|5|是|[无损图](shots/wide-extend.html)|
|wide-reanchor|普通移动后以 4 为新锚 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/wide-reanchor.html)|
|wide-reanchor|普通移动后以 4 为新锚 · 原始起止、天数与预览|[4,10,7,false]|[4,10,7,false]|是|[无损图](shots/wide-reanchor.html)|
|wide-reanchor|普通移动后以 4 为新锚 · 画面高亮行数|1|1|是|[无损图](shots/wide-reanchor.html)|
|wide-reanchor|普通移动后以 4 为新锚 · 逐日填色|[4,5,6,7,8,9,10]|[4,5,6,7,8,9,10]|是|[无损图](shots/wide-reanchor.html)|
|wide-reanchor|普通移动后以 4 为新锚 · 逐条排期线|[4,5,6,7,8,9,10]|[4,5,6,7,8,9,10]|是|[无损图](shots/wide-reanchor.html)|
|wide-reanchor|普通移动后以 4 为新锚 · 日期选中、端点|[[4,5,6,7,8,9,10],[4,10]]|[[4,5,6,7,8,9,10],[4,10]]|是|[无损图](shots/wide-reanchor.html)|
|wide-reanchor|普通移动后以 4 为新锚 · 可见行数|1|1|是|[无损图](shots/wide-reanchor.html)|
|wide-reanchor|普通移动后以 4 为新锚 · 摘要、日期、草稿|[7,["2026-05-04","2026-05-10"],"7"]|[7,["2026-05-04","2026-05-10"],"7"]|是|[无损图](shots/wide-reanchor.html)|
|wide-reanchor|普通移动后以 4 为新锚 · 可见日期和星期|["05.04周一","05.10周日"]|["05.04周一","05.10周日"]|是|[无损图](shots/wide-reanchor.html)|
|wide-reanchor|普通移动后以 4 为新锚 · 错误状态与字段|false|false|是|[无损图](shots/wide-reanchor.html)|
|wide-reanchor|普通移动后以 4 为新锚 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-reanchor.html)|
|wide-reanchor|普通移动后以 4 为新锚 · 实际键盘焦点|10|10|是|[无损图](shots/wide-reanchor.html)|
|wide-upper|月末夹取 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/wide-upper.html)|
|wide-upper|月末夹取 · 原始起止、天数与预览|[4,10,7,false]|[4,10,7,false]|是|[无损图](shots/wide-upper.html)|
|wide-upper|月末夹取 · 画面高亮行数|1|1|是|[无损图](shots/wide-upper.html)|
|wide-upper|月末夹取 · 逐日填色|[4,5,6,7,8,9,10]|[4,5,6,7,8,9,10]|是|[无损图](shots/wide-upper.html)|
|wide-upper|月末夹取 · 逐条排期线|[4,5,6,7,8,9,10]|[4,5,6,7,8,9,10]|是|[无损图](shots/wide-upper.html)|
|wide-upper|月末夹取 · 日期选中、端点|[[4,5,6,7,8,9,10],[4,10]]|[[4,5,6,7,8,9,10],[4,10]]|是|[无损图](shots/wide-upper.html)|
|wide-upper|月末夹取 · 可见行数|1|1|是|[无损图](shots/wide-upper.html)|
|wide-upper|月末夹取 · 摘要、日期、草稿|[7,["2026-05-04","2026-05-10"],"7"]|[7,["2026-05-04","2026-05-10"],"7"]|是|[无损图](shots/wide-upper.html)|
|wide-upper|月末夹取 · 可见日期和星期|["05.04周一","05.10周日"]|["05.04周一","05.10周日"]|是|[无损图](shots/wide-upper.html)|
|wide-upper|月末夹取 · 错误状态与字段|false|false|是|[无损图](shots/wide-upper.html)|
|wide-upper|月末夹取 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-upper.html)|
|wide-upper|月末夹取 · 实际键盘焦点|31|31|是|[无损图](shots/wide-upper.html)|
|wide-key-preview|回车开始至月末预览 · 原始高亮覆盖周行数|5|5|是|[PNG](shots/wide-key-preview.png)|
|wide-key-preview|回车开始至月末预览 · 原始起止、天数与预览|[1,31,31,true]|[1,31,31,true]|是|[PNG](shots/wide-key-preview.png)|
|wide-key-preview|回车开始至月末预览 · 画面高亮行数|5|5|是|[PNG](shots/wide-key-preview.png)|
|wide-key-preview|回车开始至月末预览 · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31]|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31]|是|[PNG](shots/wide-key-preview.png)|
|wide-key-preview|回车开始至月末预览 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31]|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31]|是|[PNG](shots/wide-key-preview.png)|
|wide-key-preview|回车开始至月末预览 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31],[1,31]]|[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31],[1,31]]|是|[PNG](shots/wide-key-preview.png)|
|wide-key-preview|回车开始至月末预览 · 可见行数|5|5|是|[PNG](shots/wide-key-preview.png)|
|wide-key-preview|回车开始至月末预览 · 摘要、日期、草稿|[31,["2026-05-01","2026-05-31"],"31"]|[31,["2026-05-01","2026-05-31"],"31"]|是|[PNG](shots/wide-key-preview.png)|
|wide-key-preview|回车开始至月末预览 · 可见日期和星期|["05.01周五","05.31周日"]|["05.01周五","05.31周日"]|是|[PNG](shots/wide-key-preview.png)|
|wide-key-preview|回车开始至月末预览 · 错误状态与字段|false|false|是|[PNG](shots/wide-key-preview.png)|
|wide-key-preview|回车开始至月末预览 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/wide-key-preview.png)|
|wide-key-preview|回车开始至月末预览 · 实际键盘焦点|31|31|是|[PNG](shots/wide-key-preview.png)|
|wide-key-escape|键盘撤销并回起点 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/wide-key-escape.html)|
|wide-key-escape|键盘撤销并回起点 · 原始起止、天数与预览|[4,10,7,false]|[4,10,7,false]|是|[无损图](shots/wide-key-escape.html)|
|wide-key-escape|键盘撤销并回起点 · 画面高亮行数|1|1|是|[无损图](shots/wide-key-escape.html)|
|wide-key-escape|键盘撤销并回起点 · 逐日填色|[4,5,6,7,8,9,10]|[4,5,6,7,8,9,10]|是|[无损图](shots/wide-key-escape.html)|
|wide-key-escape|键盘撤销并回起点 · 逐条排期线|[4,5,6,7,8,9,10]|[4,5,6,7,8,9,10]|是|[无损图](shots/wide-key-escape.html)|
|wide-key-escape|键盘撤销并回起点 · 日期选中、端点|[[4,5,6,7,8,9,10],[4,10]]|[[4,5,6,7,8,9,10],[4,10]]|是|[无损图](shots/wide-key-escape.html)|
|wide-key-escape|键盘撤销并回起点 · 可见行数|1|1|是|[无损图](shots/wide-key-escape.html)|
|wide-key-escape|键盘撤销并回起点 · 摘要、日期、草稿|[7,["2026-05-04","2026-05-10"],"7"]|[7,["2026-05-04","2026-05-10"],"7"]|是|[无损图](shots/wide-key-escape.html)|
|wide-key-escape|键盘撤销并回起点 · 可见日期和星期|["05.04周一","05.10周日"]|["05.04周一","05.10周日"]|是|[无损图](shots/wide-key-escape.html)|
|wide-key-escape|键盘撤销并回起点 · 错误状态与字段|false|false|是|[无损图](shots/wide-key-escape.html)|
|wide-key-escape|键盘撤销并回起点 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-key-escape.html)|
|wide-key-escape|键盘撤销并回起点 · 实际键盘焦点|1|1|是|[无损图](shots/wide-key-escape.html)|
|wide-key-done|空格开始并确认 · 原始高亮覆盖周行数|3|3|是|[PNG](shots/wide-key-done.png)|
|wide-key-done|空格开始并确认 · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[PNG](shots/wide-key-done.png)|
|wide-key-done|空格开始并确认 · 画面高亮行数|3|3|是|[PNG](shots/wide-key-done.png)|
|wide-key-done|空格开始并确认 · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/wide-key-done.png)|
|wide-key-done|空格开始并确认 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/wide-key-done.png)|
|wide-key-done|空格开始并确认 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[PNG](shots/wide-key-done.png)|
|wide-key-done|空格开始并确认 · 可见行数|3|3|是|[PNG](shots/wide-key-done.png)|
|wide-key-done|空格开始并确认 · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"11"]|[11,["2026-05-01","2026-05-11"],"11"]|是|[PNG](shots/wide-key-done.png)|
|wide-key-done|空格开始并确认 · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[PNG](shots/wide-key-done.png)|
|wide-key-done|空格开始并确认 · 错误状态与字段|false|false|是|[PNG](shots/wide-key-done.png)|
|wide-key-done|空格开始并确认 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/wide-key-done.png)|
|wide-key-done|空格开始并确认 · 实际键盘焦点|11|11|是|[PNG](shots/wide-key-done.png)|
|wide-resize|切换断点保留键盘焦点 · 原始高亮覆盖周行数|3|3|是|[无损图](shots/wide-resize.html)|
|wide-resize|切换断点保留键盘焦点 · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[无损图](shots/wide-resize.html)|
|wide-resize|切换断点保留键盘焦点 · 画面高亮行数|3|3|是|[无损图](shots/wide-resize.html)|
|wide-resize|切换断点保留键盘焦点 · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/wide-resize.html)|
|wide-resize|切换断点保留键盘焦点 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/wide-resize.html)|
|wide-resize|切换断点保留键盘焦点 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[无损图](shots/wide-resize.html)|
|wide-resize|切换断点保留键盘焦点 · 可见行数|3|3|是|[无损图](shots/wide-resize.html)|
|wide-resize|切换断点保留键盘焦点 · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"11"]|[11,["2026-05-01","2026-05-11"],"11"]|是|[无损图](shots/wide-resize.html)|
|wide-resize|切换断点保留键盘焦点 · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[无损图](shots/wide-resize.html)|
|wide-resize|切换断点保留键盘焦点 · 错误状态与字段|false|false|是|[无损图](shots/wide-resize.html)|
|wide-resize|切换断点保留键盘焦点 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-resize.html)|
|wide-resize|切换断点保留键盘焦点 · 实际键盘焦点|11|11|是|[无损图](shots/wide-resize.html)|
|wide-leave|Tab 出网格取消预览 · 原始高亮覆盖周行数|3|3|是|[无损图](shots/wide-leave.html)|
|wide-leave|Tab 出网格取消预览 · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[无损图](shots/wide-leave.html)|
|wide-leave|Tab 出网格取消预览 · 画面高亮行数|3|3|是|[无损图](shots/wide-leave.html)|
|wide-leave|Tab 出网格取消预览 · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/wide-leave.html)|
|wide-leave|Tab 出网格取消预览 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/wide-leave.html)|
|wide-leave|Tab 出网格取消预览 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[无损图](shots/wide-leave.html)|
|wide-leave|Tab 出网格取消预览 · 可见行数|3|3|是|[无损图](shots/wide-leave.html)|
|wide-leave|Tab 出网格取消预览 · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"11"]|[11,["2026-05-01","2026-05-11"],"11"]|是|[无损图](shots/wide-leave.html)|
|wide-leave|Tab 出网格取消预览 · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[无损图](shots/wide-leave.html)|
|wide-leave|Tab 出网格取消预览 · 错误状态与字段|false|false|是|[无损图](shots/wide-leave.html)|
|wide-leave|Tab 出网格取消预览 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-leave.html)|
|wide-leave|Tab 出网格取消预览 · 实际键盘焦点|"BUTTON"|"BUTTON"|是|[无损图](shots/wide-leave.html)|
|wide-resize-draft|切回并保留输入焦点和草稿 · 原始高亮覆盖周行数|3|3|是|[无损图](shots/wide-resize-draft.html)|
|wide-resize-draft|切回并保留输入焦点和草稿 · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[无损图](shots/wide-resize-draft.html)|
|wide-resize-draft|切回并保留输入焦点和草稿 · 画面高亮行数|3|3|是|[无损图](shots/wide-resize-draft.html)|
|wide-resize-draft|切回并保留输入焦点和草稿 · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/wide-resize-draft.html)|
|wide-resize-draft|切回并保留输入焦点和草稿 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/wide-resize-draft.html)|
|wide-resize-draft|切回并保留输入焦点和草稿 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[无损图](shots/wide-resize-draft.html)|
|wide-resize-draft|切回并保留输入焦点和草稿 · 可见行数|3|3|是|[无损图](shots/wide-resize-draft.html)|
|wide-resize-draft|切回并保留输入焦点和草稿 · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"19"]|[11,["2026-05-01","2026-05-11"],"19"]|是|[无损图](shots/wide-resize-draft.html)|
|wide-resize-draft|切回并保留输入焦点和草稿 · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[无损图](shots/wide-resize-draft.html)|
|wide-resize-draft|切回并保留输入焦点和草稿 · 错误状态与字段|false|false|是|[无损图](shots/wide-resize-draft.html)|
|wide-resize-draft|切回并保留输入焦点和草稿 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-resize-draft.html)|
|wide-resize-draft|切回并保留输入焦点和草稿 · 实际键盘焦点|"INPUT"|"INPUT"|是|[无损图](shots/wide-resize-draft.html)|
|wide-guide|指南标题、关键内容和关闭焦点|["操作指南",true,"关闭指南"]|["操作指南",true,"关闭指南"]|是|[PNG](shots/wide-guide.png)|
|wide-guide|Esc 关闭指南并返回触发按钮|true|true|是|[PNG](shots/wide-guide.png)|
|wide-copy|本地剪贴板内容|"A 棚 · 2026 年 05.01 周五 至 05.11 周一，共 11 天，覆盖 3 行"|"A 棚 · 2026 年 05.01 周五 至 05.11 周一，共 11 天，覆盖 3 行"|是|[PNG](shots/wide-copy.png)|
|wide-fallback|拒绝剪贴板后可手动复制正文|"A 棚 · 2026 年 05.01 周五 至 05.11 周一，共 11 天，覆盖 3 行"|"A 棚 · 2026 年 05.01 周五 至 05.11 周一，共 11 天，覆盖 3 行"|是|[PNG](shots/wide-fallback.png)|
|wide-json-0|重复载入校验 x #0 · 原始高亮覆盖周行数|1|1|是|[PNG](shots/wide-json-0.png)|
|wide-json-0|重复载入校验 x #0 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[PNG](shots/wide-json-0.png)|
|wide-json-0|重复载入校验 x #0 · 画面高亮行数|1|1|是|[PNG](shots/wide-json-0.png)|
|wide-json-0|重复载入校验 x #0 · 逐日填色|[1,2,3]|[1,2,3]|是|[PNG](shots/wide-json-0.png)|
|wide-json-0|重复载入校验 x #0 · 逐条排期线|[1,2,3]|[1,2,3]|是|[PNG](shots/wide-json-0.png)|
|wide-json-0|重复载入校验 x #0 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[PNG](shots/wide-json-0.png)|
|wide-json-0|重复载入校验 x #0 · 可见行数|1|1|是|[PNG](shots/wide-json-0.png)|
|wide-json-0|重复载入校验 x #0 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[PNG](shots/wide-json-0.png)|
|wide-json-0|重复载入校验 x #0 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[PNG](shots/wide-json-0.png)|
|wide-json-0|重复载入校验 x #0 · 错误状态与字段|false|false|是|[PNG](shots/wide-json-0.png)|
|wide-json-0|重复载入校验 x #0 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/wide-json-0.png)|
|wide-json-0|错误路径|[false,"x"]|[false,"x"]|是|[PNG](shots/wide-json-0.png)|
|wide-json-1|重复载入校验 x #1 · 原始高亮覆盖周行数|1|1|是|[PNG](shots/wide-json-0.png)|
|wide-json-1|重复载入校验 x #1 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[PNG](shots/wide-json-0.png)|
|wide-json-1|重复载入校验 x #1 · 画面高亮行数|1|1|是|[PNG](shots/wide-json-0.png)|
|wide-json-1|重复载入校验 x #1 · 逐日填色|[1,2,3]|[1,2,3]|是|[PNG](shots/wide-json-0.png)|
|wide-json-1|重复载入校验 x #1 · 逐条排期线|[1,2,3]|[1,2,3]|是|[PNG](shots/wide-json-0.png)|
|wide-json-1|重复载入校验 x #1 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[PNG](shots/wide-json-0.png)|
|wide-json-1|重复载入校验 x #1 · 可见行数|1|1|是|[PNG](shots/wide-json-0.png)|
|wide-json-1|重复载入校验 x #1 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[PNG](shots/wide-json-0.png)|
|wide-json-1|重复载入校验 x #1 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[PNG](shots/wide-json-0.png)|
|wide-json-1|重复载入校验 x #1 · 错误状态与字段|false|false|是|[PNG](shots/wide-json-0.png)|
|wide-json-1|重复载入校验 x #1 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/wide-json-0.png)|
|wide-json-1|错误路径|[false,"x"]|[false,"x"]|是|[PNG](shots/wide-json-0.png)|
|wide-json-2|重复载入校验 x #2 · 原始高亮覆盖周行数|1|1|是|[PNG](shots/wide-json-0.png)|
|wide-json-2|重复载入校验 x #2 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[PNG](shots/wide-json-0.png)|
|wide-json-2|重复载入校验 x #2 · 画面高亮行数|1|1|是|[PNG](shots/wide-json-0.png)|
|wide-json-2|重复载入校验 x #2 · 逐日填色|[1,2,3]|[1,2,3]|是|[PNG](shots/wide-json-0.png)|
|wide-json-2|重复载入校验 x #2 · 逐条排期线|[1,2,3]|[1,2,3]|是|[PNG](shots/wide-json-0.png)|
|wide-json-2|重复载入校验 x #2 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[PNG](shots/wide-json-0.png)|
|wide-json-2|重复载入校验 x #2 · 可见行数|1|1|是|[PNG](shots/wide-json-0.png)|
|wide-json-2|重复载入校验 x #2 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[PNG](shots/wide-json-0.png)|
|wide-json-2|重复载入校验 x #2 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[PNG](shots/wide-json-0.png)|
|wide-json-2|重复载入校验 x #2 · 错误状态与字段|false|false|是|[PNG](shots/wide-json-0.png)|
|wide-json-2|重复载入校验 x #2 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/wide-json-0.png)|
|wide-json-2|错误路径|[false,"x"]|[false,"x"]|是|[PNG](shots/wide-json-0.png)|
|wide-json-3|重复载入校验 x #3 · 原始高亮覆盖周行数|1|1|是|[PNG](shots/wide-json-0.png)|
|wide-json-3|重复载入校验 x #3 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[PNG](shots/wide-json-0.png)|
|wide-json-3|重复载入校验 x #3 · 画面高亮行数|1|1|是|[PNG](shots/wide-json-0.png)|
|wide-json-3|重复载入校验 x #3 · 逐日填色|[1,2,3]|[1,2,3]|是|[PNG](shots/wide-json-0.png)|
|wide-json-3|重复载入校验 x #3 · 逐条排期线|[1,2,3]|[1,2,3]|是|[PNG](shots/wide-json-0.png)|
|wide-json-3|重复载入校验 x #3 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[PNG](shots/wide-json-0.png)|
|wide-json-3|重复载入校验 x #3 · 可见行数|1|1|是|[PNG](shots/wide-json-0.png)|
|wide-json-3|重复载入校验 x #3 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[PNG](shots/wide-json-0.png)|
|wide-json-3|重复载入校验 x #3 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[PNG](shots/wide-json-0.png)|
|wide-json-3|重复载入校验 x #3 · 错误状态与字段|false|false|是|[PNG](shots/wide-json-0.png)|
|wide-json-3|重复载入校验 x #3 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/wide-json-0.png)|
|wide-json-3|错误路径|[false,"x"]|[false,"x"]|是|[PNG](shots/wide-json-0.png)|
|wide-json-4|重复载入校验 x #4 · 原始高亮覆盖周行数|1|1|是|[PNG](shots/wide-json-0.png)|
|wide-json-4|重复载入校验 x #4 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[PNG](shots/wide-json-0.png)|
|wide-json-4|重复载入校验 x #4 · 画面高亮行数|1|1|是|[PNG](shots/wide-json-0.png)|
|wide-json-4|重复载入校验 x #4 · 逐日填色|[1,2,3]|[1,2,3]|是|[PNG](shots/wide-json-0.png)|
|wide-json-4|重复载入校验 x #4 · 逐条排期线|[1,2,3]|[1,2,3]|是|[PNG](shots/wide-json-0.png)|
|wide-json-4|重复载入校验 x #4 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[PNG](shots/wide-json-0.png)|
|wide-json-4|重复载入校验 x #4 · 可见行数|1|1|是|[PNG](shots/wide-json-0.png)|
|wide-json-4|重复载入校验 x #4 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[PNG](shots/wide-json-0.png)|
|wide-json-4|重复载入校验 x #4 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[PNG](shots/wide-json-0.png)|
|wide-json-4|重复载入校验 x #4 · 错误状态与字段|false|false|是|[PNG](shots/wide-json-0.png)|
|wide-json-4|重复载入校验 x #4 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/wide-json-0.png)|
|wide-json-4|错误路径|[false,"x"]|[false,"x"]|是|[PNG](shots/wide-json-0.png)|
|wide-json-5|重复载入校验 x #5 · 原始高亮覆盖周行数|1|1|是|[PNG](shots/wide-json-0.png)|
|wide-json-5|重复载入校验 x #5 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[PNG](shots/wide-json-0.png)|
|wide-json-5|重复载入校验 x #5 · 画面高亮行数|1|1|是|[PNG](shots/wide-json-0.png)|
|wide-json-5|重复载入校验 x #5 · 逐日填色|[1,2,3]|[1,2,3]|是|[PNG](shots/wide-json-0.png)|
|wide-json-5|重复载入校验 x #5 · 逐条排期线|[1,2,3]|[1,2,3]|是|[PNG](shots/wide-json-0.png)|
|wide-json-5|重复载入校验 x #5 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[PNG](shots/wide-json-0.png)|
|wide-json-5|重复载入校验 x #5 · 可见行数|1|1|是|[PNG](shots/wide-json-0.png)|
|wide-json-5|重复载入校验 x #5 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[PNG](shots/wide-json-0.png)|
|wide-json-5|重复载入校验 x #5 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[PNG](shots/wide-json-0.png)|
|wide-json-5|重复载入校验 x #5 · 错误状态与字段|false|false|是|[PNG](shots/wide-json-0.png)|
|wide-json-5|重复载入校验 x #5 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/wide-json-0.png)|
|wide-json-5|错误路径|[false,"x"]|[false,"x"]|是|[PNG](shots/wide-json-0.png)|
|wide-json-6|重复载入校验 start #6 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/wide-json-6.html)|
|wide-json-6|重复载入校验 start #6 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[无损图](shots/wide-json-6.html)|
|wide-json-6|重复载入校验 start #6 · 画面高亮行数|1|1|是|[无损图](shots/wide-json-6.html)|
|wide-json-6|重复载入校验 start #6 · 逐日填色|[1,2,3]|[1,2,3]|是|[无损图](shots/wide-json-6.html)|
|wide-json-6|重复载入校验 start #6 · 逐条排期线|[1,2,3]|[1,2,3]|是|[无损图](shots/wide-json-6.html)|
|wide-json-6|重复载入校验 start #6 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[无损图](shots/wide-json-6.html)|
|wide-json-6|重复载入校验 start #6 · 可见行数|1|1|是|[无损图](shots/wide-json-6.html)|
|wide-json-6|重复载入校验 start #6 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[无损图](shots/wide-json-6.html)|
|wide-json-6|重复载入校验 start #6 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[无损图](shots/wide-json-6.html)|
|wide-json-6|重复载入校验 start #6 · 错误状态与字段|false|false|是|[无损图](shots/wide-json-6.html)|
|wide-json-6|重复载入校验 start #6 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-json-6.html)|
|wide-json-6|错误路径|[false,"start"]|[false,"start"]|是|[无损图](shots/wide-json-6.html)|
|wide-json-7|重复载入校验 start #7 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/wide-json-6.html)|
|wide-json-7|重复载入校验 start #7 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[无损图](shots/wide-json-6.html)|
|wide-json-7|重复载入校验 start #7 · 画面高亮行数|1|1|是|[无损图](shots/wide-json-6.html)|
|wide-json-7|重复载入校验 start #7 · 逐日填色|[1,2,3]|[1,2,3]|是|[无损图](shots/wide-json-6.html)|
|wide-json-7|重复载入校验 start #7 · 逐条排期线|[1,2,3]|[1,2,3]|是|[无损图](shots/wide-json-6.html)|
|wide-json-7|重复载入校验 start #7 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[无损图](shots/wide-json-6.html)|
|wide-json-7|重复载入校验 start #7 · 可见行数|1|1|是|[无损图](shots/wide-json-6.html)|
|wide-json-7|重复载入校验 start #7 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[无损图](shots/wide-json-6.html)|
|wide-json-7|重复载入校验 start #7 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[无损图](shots/wide-json-6.html)|
|wide-json-7|重复载入校验 start #7 · 错误状态与字段|false|false|是|[无损图](shots/wide-json-6.html)|
|wide-json-7|重复载入校验 start #7 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-json-6.html)|
|wide-json-7|错误路径|[false,"start"]|[false,"start"]|是|[无损图](shots/wide-json-6.html)|
|wide-json-8|重复载入校验 weekStart #8 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/wide-json-8.html)|
|wide-json-8|重复载入校验 weekStart #8 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[无损图](shots/wide-json-8.html)|
|wide-json-8|重复载入校验 weekStart #8 · 画面高亮行数|1|1|是|[无损图](shots/wide-json-8.html)|
|wide-json-8|重复载入校验 weekStart #8 · 逐日填色|[1,2,3]|[1,2,3]|是|[无损图](shots/wide-json-8.html)|
|wide-json-8|重复载入校验 weekStart #8 · 逐条排期线|[1,2,3]|[1,2,3]|是|[无损图](shots/wide-json-8.html)|
|wide-json-8|重复载入校验 weekStart #8 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[无损图](shots/wide-json-8.html)|
|wide-json-8|重复载入校验 weekStart #8 · 可见行数|1|1|是|[无损图](shots/wide-json-8.html)|
|wide-json-8|重复载入校验 weekStart #8 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[无损图](shots/wide-json-8.html)|
|wide-json-8|重复载入校验 weekStart #8 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[无损图](shots/wide-json-8.html)|
|wide-json-8|重复载入校验 weekStart #8 · 错误状态与字段|false|false|是|[无损图](shots/wide-json-8.html)|
|wide-json-8|重复载入校验 weekStart #8 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-json-8.html)|
|wide-json-8|错误路径|[false,"weekStart"]|[false,"weekStart"]|是|[无损图](shots/wide-json-8.html)|
|wide-json-9|重复载入校验 month #9 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/wide-json-9.html)|
|wide-json-9|重复载入校验 month #9 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[无损图](shots/wide-json-9.html)|
|wide-json-9|重复载入校验 month #9 · 画面高亮行数|1|1|是|[无损图](shots/wide-json-9.html)|
|wide-json-9|重复载入校验 month #9 · 逐日填色|[1,2,3]|[1,2,3]|是|[无损图](shots/wide-json-9.html)|
|wide-json-9|重复载入校验 month #9 · 逐条排期线|[1,2,3]|[1,2,3]|是|[无损图](shots/wide-json-9.html)|
|wide-json-9|重复载入校验 month #9 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[无损图](shots/wide-json-9.html)|
|wide-json-9|重复载入校验 month #9 · 可见行数|1|1|是|[无损图](shots/wide-json-9.html)|
|wide-json-9|重复载入校验 month #9 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[无损图](shots/wide-json-9.html)|
|wide-json-9|重复载入校验 month #9 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[无损图](shots/wide-json-9.html)|
|wide-json-9|重复载入校验 month #9 · 错误状态与字段|false|false|是|[无损图](shots/wide-json-9.html)|
|wide-json-9|重复载入校验 month #9 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-json-9.html)|
|wide-json-9|错误路径|[false,"month"]|[false,"month"]|是|[无损图](shots/wide-json-9.html)|
|wide-json-10|重复载入校验 comparison #10 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/wide-json-10.html)|
|wide-json-10|重复载入校验 comparison #10 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[无损图](shots/wide-json-10.html)|
|wide-json-10|重复载入校验 comparison #10 · 画面高亮行数|1|1|是|[无损图](shots/wide-json-10.html)|
|wide-json-10|重复载入校验 comparison #10 · 逐日填色|[1,2,3]|[1,2,3]|是|[无损图](shots/wide-json-10.html)|
|wide-json-10|重复载入校验 comparison #10 · 逐条排期线|[1,2,3]|[1,2,3]|是|[无损图](shots/wide-json-10.html)|
|wide-json-10|重复载入校验 comparison #10 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[无损图](shots/wide-json-10.html)|
|wide-json-10|重复载入校验 comparison #10 · 可见行数|1|1|是|[无损图](shots/wide-json-10.html)|
|wide-json-10|重复载入校验 comparison #10 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[无损图](shots/wide-json-10.html)|
|wide-json-10|重复载入校验 comparison #10 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[无损图](shots/wide-json-10.html)|
|wide-json-10|重复载入校验 comparison #10 · 错误状态与字段|false|false|是|[无损图](shots/wide-json-10.html)|
|wide-json-10|重复载入校验 comparison #10 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-json-10.html)|
|wide-json-10|错误路径|[false,"comparison"]|[false,"comparison"]|是|[无损图](shots/wide-json-10.html)|
|wide-json-11|重复载入校验 comparison.start #11 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/wide-json-11.html)|
|wide-json-11|重复载入校验 comparison.start #11 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[无损图](shots/wide-json-11.html)|
|wide-json-11|重复载入校验 comparison.start #11 · 画面高亮行数|1|1|是|[无损图](shots/wide-json-11.html)|
|wide-json-11|重复载入校验 comparison.start #11 · 逐日填色|[1,2,3]|[1,2,3]|是|[无损图](shots/wide-json-11.html)|
|wide-json-11|重复载入校验 comparison.start #11 · 逐条排期线|[1,2,3]|[1,2,3]|是|[无损图](shots/wide-json-11.html)|
|wide-json-11|重复载入校验 comparison.start #11 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[无损图](shots/wide-json-11.html)|
|wide-json-11|重复载入校验 comparison.start #11 · 可见行数|1|1|是|[无损图](shots/wide-json-11.html)|
|wide-json-11|重复载入校验 comparison.start #11 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[无损图](shots/wide-json-11.html)|
|wide-json-11|重复载入校验 comparison.start #11 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[无损图](shots/wide-json-11.html)|
|wide-json-11|重复载入校验 comparison.start #11 · 错误状态与字段|false|false|是|[无损图](shots/wide-json-11.html)|
|wide-json-11|重复载入校验 comparison.start #11 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-json-11.html)|
|wide-json-11|错误路径|[false,"comparison.start"]|[false,"comparison.start"]|是|[无损图](shots/wide-json-11.html)|
|wide-json-12|重复载入校验 comparison.x #12 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/wide-json-12.html)|
|wide-json-12|重复载入校验 comparison.x #12 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[无损图](shots/wide-json-12.html)|
|wide-json-12|重复载入校验 comparison.x #12 · 画面高亮行数|1|1|是|[无损图](shots/wide-json-12.html)|
|wide-json-12|重复载入校验 comparison.x #12 · 逐日填色|[1,2,3]|[1,2,3]|是|[无损图](shots/wide-json-12.html)|
|wide-json-12|重复载入校验 comparison.x #12 · 逐条排期线|[1,2,3]|[1,2,3]|是|[无损图](shots/wide-json-12.html)|
|wide-json-12|重复载入校验 comparison.x #12 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[无损图](shots/wide-json-12.html)|
|wide-json-12|重复载入校验 comparison.x #12 · 可见行数|1|1|是|[无损图](shots/wide-json-12.html)|
|wide-json-12|重复载入校验 comparison.x #12 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[无损图](shots/wide-json-12.html)|
|wide-json-12|重复载入校验 comparison.x #12 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[无损图](shots/wide-json-12.html)|
|wide-json-12|重复载入校验 comparison.x #12 · 错误状态与字段|false|false|是|[无损图](shots/wide-json-12.html)|
|wide-json-12|重复载入校验 comparison.x #12 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-json-12.html)|
|wide-json-12|错误路径|[false,"comparison.x"]|[false,"comparison.x"]|是|[无损图](shots/wide-json-12.html)|
|wide-json-13|重复载入校验 case.json #13 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/wide-json-13.html)|
|wide-json-13|重复载入校验 case.json #13 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[无损图](shots/wide-json-13.html)|
|wide-json-13|重复载入校验 case.json #13 · 画面高亮行数|1|1|是|[无损图](shots/wide-json-13.html)|
|wide-json-13|重复载入校验 case.json #13 · 逐日填色|[1,2,3]|[1,2,3]|是|[无损图](shots/wide-json-13.html)|
|wide-json-13|重复载入校验 case.json #13 · 逐条排期线|[1,2,3]|[1,2,3]|是|[无损图](shots/wide-json-13.html)|
|wide-json-13|重复载入校验 case.json #13 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[无损图](shots/wide-json-13.html)|
|wide-json-13|重复载入校验 case.json #13 · 可见行数|1|1|是|[无损图](shots/wide-json-13.html)|
|wide-json-13|重复载入校验 case.json #13 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[无损图](shots/wide-json-13.html)|
|wide-json-13|重复载入校验 case.json #13 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[无损图](shots/wide-json-13.html)|
|wide-json-13|重复载入校验 case.json #13 · 错误状态与字段|false|false|是|[无损图](shots/wide-json-13.html)|
|wide-json-13|重复载入校验 case.json #13 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-json-13.html)|
|wide-json-13|错误路径|[false,"case.json"]|[false,"case.json"]|是|[无损图](shots/wide-json-13.html)|
|wide-reload|有效配置替换全部初值 · 原始高亮覆盖周行数|2|2|是|[无损图](shots/wide-reload.html)|
|wide-reload|有效配置替换全部初值 · 原始起止、天数与预览|[9,17,9,false]|[9,17,9,false]|是|[无损图](shots/wide-reload.html)|
|wide-reload|有效配置替换全部初值 · 画面高亮行数|2|2|是|[无损图](shots/wide-reload.html)|
|wide-reload|有效配置替换全部初值 · 逐日填色|[9,10,11,12,13,14,15,16,17]|[9,10,11,12,13,14,15,16,17]|是|[无损图](shots/wide-reload.html)|
|wide-reload|有效配置替换全部初值 · 逐条排期线|[9,10,11,12,13,14,15,16,17]|[9,10,11,12,13,14,15,16,17]|是|[无损图](shots/wide-reload.html)|
|wide-reload|有效配置替换全部初值 · 日期选中、端点|[[9,10,11,12,13,14,15,16,17],[9,17]]|[[9,10,11,12,13,14,15,16,17],[9,17]]|是|[无损图](shots/wide-reload.html)|
|wide-reload|有效配置替换全部初值 · 可见行数|2|2|是|[无损图](shots/wide-reload.html)|
|wide-reload|有效配置替换全部初值 · 摘要、日期、草稿|[9,["2026-05-09","2026-05-17"],"9"]|[9,["2026-05-09","2026-05-17"],"9"]|是|[无损图](shots/wide-reload.html)|
|wide-reload|有效配置替换全部初值 · 可见日期和星期|["05.09周六","05.17周日"]|["05.09周六","05.17周日"]|是|[无损图](shots/wide-reload.html)|
|wide-reload|有效配置替换全部初值 · 错误状态与字段|false|false|是|[无损图](shots/wide-reload.html)|
|wide-reload|有效配置替换全部初值 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-reload.html)|
|wide-missing|缺少 x 初装拒绝且命名字段|[0,true]|[0,true]|是|[PNG](shots/wide-missing.png)|
|wide-lab|隔离实例 Shift 下移 · 原始高亮覆盖周行数|2|2|是|[PNG](shots/wide-lab.png)|
|wide-lab|隔离实例 Shift 下移 · 原始起止、天数与预览|[1,8,8,false]|[1,8,8,false]|是|[PNG](shots/wide-lab.png)|
|wide-lab|隔离实例 Shift 下移 · 画面高亮行数|2|2|是|[PNG](shots/wide-lab.png)|
|wide-lab|隔离实例 Shift 下移 · 逐日填色|[1,2,3,4,5,6,7,8]|[1,2,3,4,5,6,7,8]|是|[PNG](shots/wide-lab.png)|
|wide-lab|隔离实例 Shift 下移 · 逐条排期线|[1,2,3,4,5,6,7,8]|[1,2,3,4,5,6,7,8]|是|[PNG](shots/wide-lab.png)|
|wide-lab|隔离实例 Shift 下移 · 日期选中、端点|[[1,2,3,4,5,6,7,8],[1,8]]|[[1,2,3,4,5,6,7,8],[1,8]]|是|[PNG](shots/wide-lab.png)|
|wide-lab|隔离实例 Shift 下移 · 可见行数|2|2|是|[PNG](shots/wide-lab.png)|
|wide-lab|隔离实例 Shift 下移 · 摘要、日期、草稿|[8,["2026-05-01","2026-05-08"],"8"]|[8,["2026-05-01","2026-05-08"],"8"]|是|[PNG](shots/wide-lab.png)|
|wide-lab|隔离实例 Shift 下移 · 可见日期和星期|["05.01周五","05.08周五"]|["05.01周五","05.08周五"]|是|[PNG](shots/wide-lab.png)|
|wide-lab|隔离实例 Shift 下移 · 错误状态与字段|false|false|是|[PNG](shots/wide-lab.png)|
|wide-lab|隔离实例 Shift 下移 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/wide-lab.png)|
|wide-lab|隔离实例 Shift 下移 · 实际键盘焦点|8|8|是|[PNG](shots/wide-lab.png)|
|wide-lab|只有一个实例|1|1|是|[PNG](shots/wide-lab.png)|
|wide-lab-error|隔离实例拒绝空串 · 原始高亮覆盖周行数|2|2|是|[无损图](shots/wide-lab-error.html)|
|wide-lab-error|隔离实例拒绝空串 · 原始起止、天数与预览|[1,8,8,false]|[1,8,8,false]|是|[无损图](shots/wide-lab-error.html)|
|wide-lab-error|隔离实例拒绝空串 · 画面高亮行数|2|2|是|[无损图](shots/wide-lab-error.html)|
|wide-lab-error|隔离实例拒绝空串 · 逐日填色|[1,2,3,4,5,6,7,8]|[1,2,3,4,5,6,7,8]|是|[无损图](shots/wide-lab-error.html)|
|wide-lab-error|隔离实例拒绝空串 · 逐条排期线|[1,2,3,4,5,6,7,8]|[1,2,3,4,5,6,7,8]|是|[无损图](shots/wide-lab-error.html)|
|wide-lab-error|隔离实例拒绝空串 · 日期选中、端点|[[1,2,3,4,5,6,7,8],[1,8]]|[[1,2,3,4,5,6,7,8],[1,8]]|是|[无损图](shots/wide-lab-error.html)|
|wide-lab-error|隔离实例拒绝空串 · 可见行数|2|2|是|[无损图](shots/wide-lab-error.html)|
|wide-lab-error|隔离实例拒绝空串 · 摘要、日期、草稿|[8,["2026-05-01","2026-05-08"],""]|[8,["2026-05-01","2026-05-08"],""]|是|[无损图](shots/wide-lab-error.html)|
|wide-lab-error|隔离实例拒绝空串 · 可见日期和星期|["05.01周五","05.08周五"]|["05.01周五","05.08周五"]|是|[无损图](shots/wide-lab-error.html)|
|wide-lab-error|隔离实例拒绝空串 · 错误状态与字段|true|true|是|[无损图](shots/wide-lab-error.html)|
|wide-lab-error|隔离实例拒绝空串 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-lab-error.html)|
|wide-lab-reset|隔离实例恢复 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/wide-lab-reset.html)|
|wide-lab-reset|隔离实例恢复 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[无损图](shots/wide-lab-reset.html)|
|wide-lab-reset|隔离实例恢复 · 画面高亮行数|1|1|是|[无损图](shots/wide-lab-reset.html)|
|wide-lab-reset|隔离实例恢复 · 逐日填色|[1,2,3]|[1,2,3]|是|[无损图](shots/wide-lab-reset.html)|
|wide-lab-reset|隔离实例恢复 · 逐条排期线|[1,2,3]|[1,2,3]|是|[无损图](shots/wide-lab-reset.html)|
|wide-lab-reset|隔离实例恢复 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[无损图](shots/wide-lab-reset.html)|
|wide-lab-reset|隔离实例恢复 · 可见行数|1|1|是|[无损图](shots/wide-lab-reset.html)|
|wide-lab-reset|隔离实例恢复 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[无损图](shots/wide-lab-reset.html)|
|wide-lab-reset|隔离实例恢复 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[无损图](shots/wide-lab-reset.html)|
|wide-lab-reset|隔离实例恢复 · 错误状态与字段|false|false|是|[无损图](shots/wide-lab-reset.html)|
|wide-lab-reset|隔离实例恢复 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-lab-reset.html)|
|wide-pair|双棚初值 · 原始高亮覆盖周行数|2|2|是|[PNG](shots/wide-pair.png)|
|wide-pair|双棚初值 · 原始起止、天数与预览|[14,20,7,false]|[14,20,7,false]|是|[PNG](shots/wide-pair.png)|
|wide-pair|双棚初值 · 画面高亮行数|2|2|是|[PNG](shots/wide-pair.png)|
|wide-pair|双棚初值 · 逐日填色|[14,15,16,17,18,19,20]|[14,15,16,17,18,19,20]|是|[PNG](shots/wide-pair.png)|
|wide-pair|双棚初值 · 逐条排期线|[14,15,16,17,18,19,20]|[14,15,16,17,18,19,20]|是|[PNG](shots/wide-pair.png)|
|wide-pair|双棚初值 · 日期选中、端点|[[14,15,16,17,18,19,20],[14,20]]|[[14,15,16,17,18,19,20],[14,20]]|是|[PNG](shots/wide-pair.png)|
|wide-pair|双棚初值 · 可见行数|2|2|是|[PNG](shots/wide-pair.png)|
|wide-pair|双棚初值 · 摘要、日期、草稿|[7,["2026-05-14","2026-05-20"],"7"]|[7,["2026-05-14","2026-05-20"],"7"]|是|[PNG](shots/wide-pair.png)|
|wide-pair|双棚初值 · 可见日期和星期|["05.14周四","05.20周三"]|["05.14周四","05.20周三"]|是|[PNG](shots/wide-pair.png)|
|wide-pair|双棚初值 · 错误状态与字段|false|false|是|[PNG](shots/wide-pair.png)|
|wide-pair|双棚初值 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/wide-pair.png)|
|wide-pair-a|A 棚变更成功 · 原始高亮覆盖周行数|3|3|是|[PNG](shots/wide-pair-a.png)|
|wide-pair-a|A 棚变更成功 · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[PNG](shots/wide-pair-a.png)|
|wide-pair-a|A 棚变更成功 · 画面高亮行数|3|3|是|[PNG](shots/wide-pair-a.png)|
|wide-pair-a|A 棚变更成功 · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/wide-pair-a.png)|
|wide-pair-a|A 棚变更成功 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/wide-pair-a.png)|
|wide-pair-a|A 棚变更成功 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[PNG](shots/wide-pair-a.png)|
|wide-pair-a|A 棚变更成功 · 可见行数|3|3|是|[PNG](shots/wide-pair-a.png)|
|wide-pair-a|A 棚变更成功 · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"11"]|[11,["2026-05-01","2026-05-11"],"11"]|是|[PNG](shots/wide-pair-a.png)|
|wide-pair-a|A 棚变更成功 · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[PNG](shots/wide-pair-a.png)|
|wide-pair-a|A 棚变更成功 · 错误状态与字段|false|false|是|[PNG](shots/wide-pair-a.png)|
|wide-pair-a|A 棚变更成功 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/wide-pair-a.png)|
|wide-pair-b|B 棚错误独立 · 原始高亮覆盖周行数|2|2|是|[PNG](shots/wide-pair-a.png)|
|wide-pair-b|B 棚错误独立 · 原始起止、天数与预览|[14,20,7,false]|[14,20,7,false]|是|[PNG](shots/wide-pair-a.png)|
|wide-pair-b|B 棚错误独立 · 画面高亮行数|2|2|是|[PNG](shots/wide-pair-a.png)|
|wide-pair-b|B 棚错误独立 · 逐日填色|[14,15,16,17,18,19,20]|[14,15,16,17,18,19,20]|是|[PNG](shots/wide-pair-a.png)|
|wide-pair-b|B 棚错误独立 · 逐条排期线|[14,15,16,17,18,19,20]|[14,15,16,17,18,19,20]|是|[PNG](shots/wide-pair-a.png)|
|wide-pair-b|B 棚错误独立 · 日期选中、端点|[[14,15,16,17,18,19,20],[14,20]]|[[14,15,16,17,18,19,20],[14,20]]|是|[PNG](shots/wide-pair-a.png)|
|wide-pair-b|B 棚错误独立 · 可见行数|2|2|是|[PNG](shots/wide-pair-a.png)|
|wide-pair-b|B 棚错误独立 · 摘要、日期、草稿|[7,["2026-05-14","2026-05-20"],""]|[7,["2026-05-14","2026-05-20"],""]|是|[PNG](shots/wide-pair-a.png)|
|wide-pair-b|B 棚错误独立 · 可见日期和星期|["05.14周四","05.20周三"]|["05.14周四","05.20周三"]|是|[PNG](shots/wide-pair-a.png)|
|wide-pair-b|B 棚错误独立 · 错误状态与字段|true|true|是|[PNG](shots/wide-pair-a.png)|
|wide-pair-b|B 棚错误独立 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/wide-pair-a.png)|
|wide-pair-key|B 棚按键只影响自身 · 原始高亮覆盖周行数|2|2|是|[PNG](shots/wide-pair-key.png)|
|wide-pair-key|B 棚按键只影响自身 · 原始起止、天数与预览|[14,21,8,false]|[14,21,8,false]|是|[PNG](shots/wide-pair-key.png)|
|wide-pair-key|B 棚按键只影响自身 · 画面高亮行数|2|2|是|[PNG](shots/wide-pair-key.png)|
|wide-pair-key|B 棚按键只影响自身 · 逐日填色|[14,15,16,17,18,19,20,21]|[14,15,16,17,18,19,20,21]|是|[PNG](shots/wide-pair-key.png)|
|wide-pair-key|B 棚按键只影响自身 · 逐条排期线|[14,15,16,17,18,19,20,21]|[14,15,16,17,18,19,20,21]|是|[PNG](shots/wide-pair-key.png)|
|wide-pair-key|B 棚按键只影响自身 · 日期选中、端点|[[14,15,16,17,18,19,20,21],[14,21]]|[[14,15,16,17,18,19,20,21],[14,21]]|是|[PNG](shots/wide-pair-key.png)|
|wide-pair-key|B 棚按键只影响自身 · 可见行数|2|2|是|[PNG](shots/wide-pair-key.png)|
|wide-pair-key|B 棚按键只影响自身 · 摘要、日期、草稿|[8,["2026-05-14","2026-05-21"],"8"]|[8,["2026-05-14","2026-05-21"],"8"]|是|[PNG](shots/wide-pair-key.png)|
|wide-pair-key|B 棚按键只影响自身 · 可见日期和星期|["05.14周四","05.21周四"]|["05.14周四","05.21周四"]|是|[PNG](shots/wide-pair-key.png)|
|wide-pair-key|B 棚按键只影响自身 · 错误状态与字段|false|false|是|[PNG](shots/wide-pair-key.png)|
|wide-pair-key|B 棚按键只影响自身 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/wide-pair-key.png)|
|wide-pair-key|B 棚按键只影响自身 · 实际键盘焦点|21|21|是|[PNG](shots/wide-pair-key.png)|
|wide-pair-reset|A 棚重置，不重置 B 棚 · 原始高亮覆盖周行数|2|2|是|[无损图](shots/wide-pair-reset.html)|
|wide-pair-reset|A 棚重置，不重置 B 棚 · 原始起止、天数与预览|[14,21,8,false]|[14,21,8,false]|是|[无损图](shots/wide-pair-reset.html)|
|wide-pair-reset|A 棚重置，不重置 B 棚 · 画面高亮行数|2|2|是|[无损图](shots/wide-pair-reset.html)|
|wide-pair-reset|A 棚重置，不重置 B 棚 · 逐日填色|[14,15,16,17,18,19,20,21]|[14,15,16,17,18,19,20,21]|是|[无损图](shots/wide-pair-reset.html)|
|wide-pair-reset|A 棚重置，不重置 B 棚 · 逐条排期线|[14,15,16,17,18,19,20,21]|[14,15,16,17,18,19,20,21]|是|[无损图](shots/wide-pair-reset.html)|
|wide-pair-reset|A 棚重置，不重置 B 棚 · 日期选中、端点|[[14,15,16,17,18,19,20,21],[14,21]]|[[14,15,16,17,18,19,20,21],[14,21]]|是|[无损图](shots/wide-pair-reset.html)|
|wide-pair-reset|A 棚重置，不重置 B 棚 · 可见行数|2|2|是|[无损图](shots/wide-pair-reset.html)|
|wide-pair-reset|A 棚重置，不重置 B 棚 · 摘要、日期、草稿|[8,["2026-05-14","2026-05-21"],"8"]|[8,["2026-05-14","2026-05-21"],"8"]|是|[无损图](shots/wide-pair-reset.html)|
|wide-pair-reset|A 棚重置，不重置 B 棚 · 可见日期和星期|["05.14周四","05.21周四"]|["05.14周四","05.21周四"]|是|[无损图](shots/wide-pair-reset.html)|
|wide-pair-reset|A 棚重置，不重置 B 棚 · 错误状态与字段|false|false|是|[无损图](shots/wide-pair-reset.html)|
|wide-pair-reset|A 棚重置，不重置 B 棚 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-pair-reset.html)|
|wide-pair-b-reset|B 棚回独立初值 · 原始高亮覆盖周行数|2|2|是|[无损图](shots/wide-pair-b-reset.html)|
|wide-pair-b-reset|B 棚回独立初值 · 原始起止、天数与预览|[14,20,7,false]|[14,20,7,false]|是|[无损图](shots/wide-pair-b-reset.html)|
|wide-pair-b-reset|B 棚回独立初值 · 画面高亮行数|2|2|是|[无损图](shots/wide-pair-b-reset.html)|
|wide-pair-b-reset|B 棚回独立初值 · 逐日填色|[14,15,16,17,18,19,20]|[14,15,16,17,18,19,20]|是|[无损图](shots/wide-pair-b-reset.html)|
|wide-pair-b-reset|B 棚回独立初值 · 逐条排期线|[14,15,16,17,18,19,20]|[14,15,16,17,18,19,20]|是|[无损图](shots/wide-pair-b-reset.html)|
|wide-pair-b-reset|B 棚回独立初值 · 日期选中、端点|[[14,15,16,17,18,19,20],[14,20]]|[[14,15,16,17,18,19,20],[14,20]]|是|[无损图](shots/wide-pair-b-reset.html)|
|wide-pair-b-reset|B 棚回独立初值 · 可见行数|2|2|是|[无损图](shots/wide-pair-b-reset.html)|
|wide-pair-b-reset|B 棚回独立初值 · 摘要、日期、草稿|[7,["2026-05-14","2026-05-20"],"7"]|[7,["2026-05-14","2026-05-20"],"7"]|是|[无损图](shots/wide-pair-b-reset.html)|
|wide-pair-b-reset|B 棚回独立初值 · 可见日期和星期|["05.14周四","05.20周三"]|["05.14周四","05.20周三"]|是|[无损图](shots/wide-pair-b-reset.html)|
|wide-pair-b-reset|B 棚回独立初值 · 错误状态与字段|false|false|是|[无损图](shots/wide-pair-b-reset.html)|
|wide-pair-b-reset|B 棚回独立初值 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-pair-b-reset.html)|
|wide-pair-a-reset|A 棚仍为自身初值 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/wide-pair-b-reset.html)|
|wide-pair-a-reset|A 棚仍为自身初值 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[无损图](shots/wide-pair-b-reset.html)|
|wide-pair-a-reset|A 棚仍为自身初值 · 画面高亮行数|1|1|是|[无损图](shots/wide-pair-b-reset.html)|
|wide-pair-a-reset|A 棚仍为自身初值 · 逐日填色|[1,2,3]|[1,2,3]|是|[无损图](shots/wide-pair-b-reset.html)|
|wide-pair-a-reset|A 棚仍为自身初值 · 逐条排期线|[1,2,3]|[1,2,3]|是|[无损图](shots/wide-pair-b-reset.html)|
|wide-pair-a-reset|A 棚仍为自身初值 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[无损图](shots/wide-pair-b-reset.html)|
|wide-pair-a-reset|A 棚仍为自身初值 · 可见行数|1|1|是|[无损图](shots/wide-pair-b-reset.html)|
|wide-pair-a-reset|A 棚仍为自身初值 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[无损图](shots/wide-pair-b-reset.html)|
|wide-pair-a-reset|A 棚仍为自身初值 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[无损图](shots/wide-pair-b-reset.html)|
|wide-pair-a-reset|A 棚仍为自身初值 · 错误状态与字段|false|false|是|[无损图](shots/wide-pair-b-reset.html)|
|wide-pair-a-reset|A 棚仍为自身初值 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/wide-pair-b-reset.html)|
|compact-limit-1|回车应用 1 天 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/compact-limit-1.html)|
|compact-limit-1|回车应用 1 天 · 原始起止、天数与预览|[1,1,1,false]|[1,1,1,false]|是|[无损图](shots/compact-limit-1.html)|
|compact-limit-1|回车应用 1 天 · 画面高亮行数|1|1|是|[无损图](shots/compact-limit-1.html)|
|compact-limit-1|回车应用 1 天 · 逐日填色|[1]|[1]|是|[无损图](shots/compact-limit-1.html)|
|compact-limit-1|回车应用 1 天 · 逐条排期线|[1]|[1]|是|[无损图](shots/compact-limit-1.html)|
|compact-limit-1|回车应用 1 天 · 日期选中、端点|[[1],[1]]|[[1],[1]]|是|[无损图](shots/compact-limit-1.html)|
|compact-limit-1|回车应用 1 天 · 可见行数|1|1|是|[无损图](shots/compact-limit-1.html)|
|compact-limit-1|回车应用 1 天 · 摘要、日期、草稿|[1,["2026-05-01","2026-05-01"],"1"]|[1,["2026-05-01","2026-05-01"],"1"]|是|[无损图](shots/compact-limit-1.html)|
|compact-limit-1|回车应用 1 天 · 可见日期和星期|["05.01周五","05.01周五"]|["05.01周五","05.01周五"]|是|[无损图](shots/compact-limit-1.html)|
|compact-limit-1|回车应用 1 天 · 错误状态与字段|false|false|是|[无损图](shots/compact-limit-1.html)|
|compact-limit-1|回车应用 1 天 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-limit-1.html)|
|compact-limit-1|回车应用 1 天 · 实际键盘焦点|"INPUT"|"INPUT"|是|[无损图](shots/compact-limit-1.html)|
|compact-limit-3|回车应用 3 天 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/compact-limit-3.html)|
|compact-limit-3|回车应用 3 天 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[无损图](shots/compact-limit-3.html)|
|compact-limit-3|回车应用 3 天 · 画面高亮行数|1|1|是|[无损图](shots/compact-limit-3.html)|
|compact-limit-3|回车应用 3 天 · 逐日填色|[1,2,3]|[1,2,3]|是|[无损图](shots/compact-limit-3.html)|
|compact-limit-3|回车应用 3 天 · 逐条排期线|[1,2,3]|[1,2,3]|是|[无损图](shots/compact-limit-3.html)|
|compact-limit-3|回车应用 3 天 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[无损图](shots/compact-limit-3.html)|
|compact-limit-3|回车应用 3 天 · 可见行数|1|1|是|[无损图](shots/compact-limit-3.html)|
|compact-limit-3|回车应用 3 天 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[无损图](shots/compact-limit-3.html)|
|compact-limit-3|回车应用 3 天 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[无损图](shots/compact-limit-3.html)|
|compact-limit-3|回车应用 3 天 · 错误状态与字段|false|false|是|[无损图](shots/compact-limit-3.html)|
|compact-limit-3|回车应用 3 天 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-limit-3.html)|
|compact-limit-3|回车应用 3 天 · 实际键盘焦点|"INPUT"|"INPUT"|是|[无损图](shots/compact-limit-3.html)|
|compact-limit-4|回车应用 4 天 · 原始高亮覆盖周行数|2|2|是|[PNG](shots/compact-limit-4.png)|
|compact-limit-4|回车应用 4 天 · 原始起止、天数与预览|[1,4,4,false]|[1,4,4,false]|是|[PNG](shots/compact-limit-4.png)|
|compact-limit-4|回车应用 4 天 · 画面高亮行数|2|2|是|[PNG](shots/compact-limit-4.png)|
|compact-limit-4|回车应用 4 天 · 逐日填色|[1,2,3,4]|[1,2,3,4]|是|[PNG](shots/compact-limit-4.png)|
|compact-limit-4|回车应用 4 天 · 逐条排期线|[1,2,3,4]|[1,2,3,4]|是|[PNG](shots/compact-limit-4.png)|
|compact-limit-4|回车应用 4 天 · 日期选中、端点|[[1,2,3,4],[1,4]]|[[1,2,3,4],[1,4]]|是|[PNG](shots/compact-limit-4.png)|
|compact-limit-4|回车应用 4 天 · 可见行数|2|2|是|[PNG](shots/compact-limit-4.png)|
|compact-limit-4|回车应用 4 天 · 摘要、日期、草稿|[4,["2026-05-01","2026-05-04"],"4"]|[4,["2026-05-01","2026-05-04"],"4"]|是|[PNG](shots/compact-limit-4.png)|
|compact-limit-4|回车应用 4 天 · 可见日期和星期|["05.01周五","05.04周一"]|["05.01周五","05.04周一"]|是|[PNG](shots/compact-limit-4.png)|
|compact-limit-4|回车应用 4 天 · 错误状态与字段|false|false|是|[PNG](shots/compact-limit-4.png)|
|compact-limit-4|回车应用 4 天 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/compact-limit-4.png)|
|compact-limit-4|回车应用 4 天 · 实际键盘焦点|"INPUT"|"INPUT"|是|[PNG](shots/compact-limit-4.png)|
|compact-limit-10|回车应用 10 天 · 原始高亮覆盖周行数|2|2|是|[PNG](shots/compact-limit-10.png)|
|compact-limit-10|回车应用 10 天 · 原始起止、天数与预览|[1,10,10,false]|[1,10,10,false]|是|[PNG](shots/compact-limit-10.png)|
|compact-limit-10|回车应用 10 天 · 画面高亮行数|2|2|是|[PNG](shots/compact-limit-10.png)|
|compact-limit-10|回车应用 10 天 · 逐日填色|[1,2,3,4,5,6,7,8,9,10]|[1,2,3,4,5,6,7,8,9,10]|是|[PNG](shots/compact-limit-10.png)|
|compact-limit-10|回车应用 10 天 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10]|[1,2,3,4,5,6,7,8,9,10]|是|[PNG](shots/compact-limit-10.png)|
|compact-limit-10|回车应用 10 天 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10],[1,10]]|[[1,2,3,4,5,6,7,8,9,10],[1,10]]|是|[PNG](shots/compact-limit-10.png)|
|compact-limit-10|回车应用 10 天 · 可见行数|2|2|是|[PNG](shots/compact-limit-10.png)|
|compact-limit-10|回车应用 10 天 · 摘要、日期、草稿|[10,["2026-05-01","2026-05-10"],"10"]|[10,["2026-05-01","2026-05-10"],"10"]|是|[PNG](shots/compact-limit-10.png)|
|compact-limit-10|回车应用 10 天 · 可见日期和星期|["05.01周五","05.10周日"]|["05.01周五","05.10周日"]|是|[PNG](shots/compact-limit-10.png)|
|compact-limit-10|回车应用 10 天 · 错误状态与字段|false|false|是|[PNG](shots/compact-limit-10.png)|
|compact-limit-10|回车应用 10 天 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/compact-limit-10.png)|
|compact-limit-10|回车应用 10 天 · 实际键盘焦点|"INPUT"|"INPUT"|是|[PNG](shots/compact-limit-10.png)|
|compact-limit-11|回车应用 11 天 · 原始高亮覆盖周行数|3|3|是|[无损图](shots/compact-limit-11.html)|
|compact-limit-11|回车应用 11 天 · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[无损图](shots/compact-limit-11.html)|
|compact-limit-11|回车应用 11 天 · 画面高亮行数|3|3|是|[无损图](shots/compact-limit-11.html)|
|compact-limit-11|回车应用 11 天 · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/compact-limit-11.html)|
|compact-limit-11|回车应用 11 天 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/compact-limit-11.html)|
|compact-limit-11|回车应用 11 天 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[无损图](shots/compact-limit-11.html)|
|compact-limit-11|回车应用 11 天 · 可见行数|3|3|是|[无损图](shots/compact-limit-11.html)|
|compact-limit-11|回车应用 11 天 · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"11"]|[11,["2026-05-01","2026-05-11"],"11"]|是|[无损图](shots/compact-limit-11.html)|
|compact-limit-11|回车应用 11 天 · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[无损图](shots/compact-limit-11.html)|
|compact-limit-11|回车应用 11 天 · 错误状态与字段|false|false|是|[无损图](shots/compact-limit-11.html)|
|compact-limit-11|回车应用 11 天 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-limit-11.html)|
|compact-limit-11|回车应用 11 天 · 实际键盘焦点|"INPUT"|"INPUT"|是|[无损图](shots/compact-limit-11.html)|
|compact-limit-17|回车应用 17 天 · 原始高亮覆盖周行数|3|3|是|[无损图](shots/compact-limit-17.html)|
|compact-limit-17|回车应用 17 天 · 原始起止、天数与预览|[1,17,17,false]|[1,17,17,false]|是|[无损图](shots/compact-limit-17.html)|
|compact-limit-17|回车应用 17 天 · 画面高亮行数|3|3|是|[无损图](shots/compact-limit-17.html)|
|compact-limit-17|回车应用 17 天 · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17]|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17]|是|[无损图](shots/compact-limit-17.html)|
|compact-limit-17|回车应用 17 天 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17]|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17]|是|[无损图](shots/compact-limit-17.html)|
|compact-limit-17|回车应用 17 天 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17],[1,17]]|[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17],[1,17]]|是|[无损图](shots/compact-limit-17.html)|
|compact-limit-17|回车应用 17 天 · 可见行数|3|3|是|[无损图](shots/compact-limit-17.html)|
|compact-limit-17|回车应用 17 天 · 摘要、日期、草稿|[17,["2026-05-01","2026-05-17"],"17"]|[17,["2026-05-01","2026-05-17"],"17"]|是|[无损图](shots/compact-limit-17.html)|
|compact-limit-17|回车应用 17 天 · 可见日期和星期|["05.01周五","05.17周日"]|["05.01周五","05.17周日"]|是|[无损图](shots/compact-limit-17.html)|
|compact-limit-17|回车应用 17 天 · 错误状态与字段|false|false|是|[无损图](shots/compact-limit-17.html)|
|compact-limit-17|回车应用 17 天 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-limit-17.html)|
|compact-limit-17|回车应用 17 天 · 实际键盘焦点|"INPUT"|"INPUT"|是|[无损图](shots/compact-limit-17.html)|
|compact-limit-18|回车应用 18 天 · 原始高亮覆盖周行数|4|4|是|[无损图](shots/compact-limit-18.html)|
|compact-limit-18|回车应用 18 天 · 原始起止、天数与预览|[1,18,18,false]|[1,18,18,false]|是|[无损图](shots/compact-limit-18.html)|
|compact-limit-18|回车应用 18 天 · 画面高亮行数|4|4|是|[无损图](shots/compact-limit-18.html)|
|compact-limit-18|回车应用 18 天 · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18]|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18]|是|[无损图](shots/compact-limit-18.html)|
|compact-limit-18|回车应用 18 天 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18]|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18]|是|[无损图](shots/compact-limit-18.html)|
|compact-limit-18|回车应用 18 天 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18],[1,18]]|[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18],[1,18]]|是|[无损图](shots/compact-limit-18.html)|
|compact-limit-18|回车应用 18 天 · 可见行数|4|4|是|[无损图](shots/compact-limit-18.html)|
|compact-limit-18|回车应用 18 天 · 摘要、日期、草稿|[18,["2026-05-01","2026-05-18"],"18"]|[18,["2026-05-01","2026-05-18"],"18"]|是|[无损图](shots/compact-limit-18.html)|
|compact-limit-18|回车应用 18 天 · 可见日期和星期|["05.01周五","05.18周一"]|["05.01周五","05.18周一"]|是|[无损图](shots/compact-limit-18.html)|
|compact-limit-18|回车应用 18 天 · 错误状态与字段|false|false|是|[无损图](shots/compact-limit-18.html)|
|compact-limit-18|回车应用 18 天 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-limit-18.html)|
|compact-limit-18|回车应用 18 天 · 实际键盘焦点|"INPUT"|"INPUT"|是|[无损图](shots/compact-limit-18.html)|
|compact-limit-24|回车应用 24 天 · 原始高亮覆盖周行数|4|4|是|[PNG](shots/compact-limit-24.png)|
|compact-limit-24|回车应用 24 天 · 原始起止、天数与预览|[1,24,24,false]|[1,24,24,false]|是|[PNG](shots/compact-limit-24.png)|
|compact-limit-24|回车应用 24 天 · 画面高亮行数|4|4|是|[PNG](shots/compact-limit-24.png)|
|compact-limit-24|回车应用 24 天 · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]|是|[PNG](shots/compact-limit-24.png)|
|compact-limit-24|回车应用 24 天 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]|是|[PNG](shots/compact-limit-24.png)|
|compact-limit-24|回车应用 24 天 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24],[1,24]]|[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24],[1,24]]|是|[PNG](shots/compact-limit-24.png)|
|compact-limit-24|回车应用 24 天 · 可见行数|4|4|是|[PNG](shots/compact-limit-24.png)|
|compact-limit-24|回车应用 24 天 · 摘要、日期、草稿|[24,["2026-05-01","2026-05-24"],"24"]|[24,["2026-05-01","2026-05-24"],"24"]|是|[PNG](shots/compact-limit-24.png)|
|compact-limit-24|回车应用 24 天 · 可见日期和星期|["05.01周五","05.24周日"]|["05.01周五","05.24周日"]|是|[PNG](shots/compact-limit-24.png)|
|compact-limit-24|回车应用 24 天 · 错误状态与字段|false|false|是|[PNG](shots/compact-limit-24.png)|
|compact-limit-24|回车应用 24 天 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/compact-limit-24.png)|
|compact-limit-24|回车应用 24 天 · 实际键盘焦点|"INPUT"|"INPUT"|是|[PNG](shots/compact-limit-24.png)|
|compact-limit-25|回车应用 25 天 · 原始高亮覆盖周行数|5|5|是|[PNG](shots/compact-limit-25.png)|
|compact-limit-25|回车应用 25 天 · 原始起止、天数与预览|[1,25,25,false]|[1,25,25,false]|是|[PNG](shots/compact-limit-25.png)|
|compact-limit-25|回车应用 25 天 · 画面高亮行数|5|5|是|[PNG](shots/compact-limit-25.png)|
|compact-limit-25|回车应用 25 天 · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25]|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25]|是|[PNG](shots/compact-limit-25.png)|
|compact-limit-25|回车应用 25 天 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25]|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25]|是|[PNG](shots/compact-limit-25.png)|
|compact-limit-25|回车应用 25 天 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25],[1,25]]|[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25],[1,25]]|是|[PNG](shots/compact-limit-25.png)|
|compact-limit-25|回车应用 25 天 · 可见行数|5|5|是|[PNG](shots/compact-limit-25.png)|
|compact-limit-25|回车应用 25 天 · 摘要、日期、草稿|[25,["2026-05-01","2026-05-25"],"25"]|[25,["2026-05-01","2026-05-25"],"25"]|是|[PNG](shots/compact-limit-25.png)|
|compact-limit-25|回车应用 25 天 · 可见日期和星期|["05.01周五","05.25周一"]|["05.01周五","05.25周一"]|是|[PNG](shots/compact-limit-25.png)|
|compact-limit-25|回车应用 25 天 · 错误状态与字段|false|false|是|[PNG](shots/compact-limit-25.png)|
|compact-limit-25|回车应用 25 天 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/compact-limit-25.png)|
|compact-limit-25|回车应用 25 天 · 实际键盘焦点|"INPUT"|"INPUT"|是|[PNG](shots/compact-limit-25.png)|
|compact-limit-31|回车应用 31 天 · 原始高亮覆盖周行数|5|5|是|[PNG](shots/compact-limit-31.png)|
|compact-limit-31|回车应用 31 天 · 原始起止、天数与预览|[1,31,31,false]|[1,31,31,false]|是|[PNG](shots/compact-limit-31.png)|
|compact-limit-31|回车应用 31 天 · 画面高亮行数|5|5|是|[PNG](shots/compact-limit-31.png)|
|compact-limit-31|回车应用 31 天 · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31]|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31]|是|[PNG](shots/compact-limit-31.png)|
|compact-limit-31|回车应用 31 天 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31]|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31]|是|[PNG](shots/compact-limit-31.png)|
|compact-limit-31|回车应用 31 天 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31],[1,31]]|[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31],[1,31]]|是|[PNG](shots/compact-limit-31.png)|
|compact-limit-31|回车应用 31 天 · 可见行数|5|5|是|[PNG](shots/compact-limit-31.png)|
|compact-limit-31|回车应用 31 天 · 摘要、日期、草稿|[31,["2026-05-01","2026-05-31"],"31"]|[31,["2026-05-01","2026-05-31"],"31"]|是|[PNG](shots/compact-limit-31.png)|
|compact-limit-31|回车应用 31 天 · 可见日期和星期|["05.01周五","05.31周日"]|["05.01周五","05.31周日"]|是|[PNG](shots/compact-limit-31.png)|
|compact-limit-31|回车应用 31 天 · 错误状态与字段|false|false|是|[PNG](shots/compact-limit-31.png)|
|compact-limit-31|回车应用 31 天 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/compact-limit-31.png)|
|compact-limit-31|回车应用 31 天 · 实际键盘焦点|"INPUT"|"INPUT"|是|[PNG](shots/compact-limit-31.png)|
|compact-plus|增加一天越过周界 · 原始高亮覆盖周行数|2|2|是|[无损图](shots/compact-plus.html)|
|compact-plus|增加一天越过周界 · 原始起止、天数与预览|[1,4,4,false]|[1,4,4,false]|是|[无损图](shots/compact-plus.html)|
|compact-plus|增加一天越过周界 · 画面高亮行数|2|2|是|[无损图](shots/compact-plus.html)|
|compact-plus|增加一天越过周界 · 逐日填色|[1,2,3,4]|[1,2,3,4]|是|[无损图](shots/compact-plus.html)|
|compact-plus|增加一天越过周界 · 逐条排期线|[1,2,3,4]|[1,2,3,4]|是|[无损图](shots/compact-plus.html)|
|compact-plus|增加一天越过周界 · 日期选中、端点|[[1,2,3,4],[1,4]]|[[1,2,3,4],[1,4]]|是|[无损图](shots/compact-plus.html)|
|compact-plus|增加一天越过周界 · 可见行数|2|2|是|[无损图](shots/compact-plus.html)|
|compact-plus|增加一天越过周界 · 摘要、日期、草稿|[4,["2026-05-01","2026-05-04"],"4"]|[4,["2026-05-01","2026-05-04"],"4"]|是|[无损图](shots/compact-plus.html)|
|compact-plus|增加一天越过周界 · 可见日期和星期|["05.01周五","05.04周一"]|["05.01周五","05.04周一"]|是|[无损图](shots/compact-plus.html)|
|compact-plus|增加一天越过周界 · 错误状态与字段|false|false|是|[无损图](shots/compact-plus.html)|
|compact-plus|增加一天越过周界 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-plus.html)|
|compact-minus|减少一天回到原周 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/compact-minus.html)|
|compact-minus|减少一天回到原周 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[无损图](shots/compact-minus.html)|
|compact-minus|减少一天回到原周 · 画面高亮行数|1|1|是|[无损图](shots/compact-minus.html)|
|compact-minus|减少一天回到原周 · 逐日填色|[1,2,3]|[1,2,3]|是|[无损图](shots/compact-minus.html)|
|compact-minus|减少一天回到原周 · 逐条排期线|[1,2,3]|[1,2,3]|是|[无损图](shots/compact-minus.html)|
|compact-minus|减少一天回到原周 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[无损图](shots/compact-minus.html)|
|compact-minus|减少一天回到原周 · 可见行数|1|1|是|[无损图](shots/compact-minus.html)|
|compact-minus|减少一天回到原周 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[无损图](shots/compact-minus.html)|
|compact-minus|减少一天回到原周 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[无损图](shots/compact-minus.html)|
|compact-minus|减少一天回到原周 · 错误状态与字段|false|false|是|[无损图](shots/compact-minus.html)|
|compact-minus|减少一天回到原周 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-minus.html)|
|compact-trim|首尾空格和前置零 · 原始高亮覆盖周行数|3|3|是|[无损图](shots/compact-trim.html)|
|compact-trim|首尾空格和前置零 · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[无损图](shots/compact-trim.html)|
|compact-trim|首尾空格和前置零 · 画面高亮行数|3|3|是|[无损图](shots/compact-trim.html)|
|compact-trim|首尾空格和前置零 · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/compact-trim.html)|
|compact-trim|首尾空格和前置零 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/compact-trim.html)|
|compact-trim|首尾空格和前置零 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[无损图](shots/compact-trim.html)|
|compact-trim|首尾空格和前置零 · 可见行数|3|3|是|[无损图](shots/compact-trim.html)|
|compact-trim|首尾空格和前置零 · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"11"]|[11,["2026-05-01","2026-05-11"],"11"]|是|[无损图](shots/compact-trim.html)|
|compact-trim|首尾空格和前置零 · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[无损图](shots/compact-trim.html)|
|compact-trim|首尾空格和前置零 · 错误状态与字段|false|false|是|[无损图](shots/compact-trim.html)|
|compact-trim|首尾空格和前置零 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-trim.html)|
|compact-invalid-0|拒绝 "" · 原始高亮覆盖周行数|3|3|是|[PNG](shots/compact-invalid-0.png)|
|compact-invalid-0|拒绝 "" · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[PNG](shots/compact-invalid-0.png)|
|compact-invalid-0|拒绝 "" · 画面高亮行数|3|3|是|[PNG](shots/compact-invalid-0.png)|
|compact-invalid-0|拒绝 "" · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/compact-invalid-0.png)|
|compact-invalid-0|拒绝 "" · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/compact-invalid-0.png)|
|compact-invalid-0|拒绝 "" · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[PNG](shots/compact-invalid-0.png)|
|compact-invalid-0|拒绝 "" · 可见行数|3|3|是|[PNG](shots/compact-invalid-0.png)|
|compact-invalid-0|拒绝 "" · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],""]|[11,["2026-05-01","2026-05-11"],""]|是|[PNG](shots/compact-invalid-0.png)|
|compact-invalid-0|拒绝 "" · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[PNG](shots/compact-invalid-0.png)|
|compact-invalid-0|拒绝 "" · 错误状态与字段|true|true|是|[PNG](shots/compact-invalid-0.png)|
|compact-invalid-0|拒绝 "" · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/compact-invalid-0.png)|
|compact-invalid-0|拒绝 "" · 实际键盘焦点|"INPUT"|"INPUT"|是|[PNG](shots/compact-invalid-0.png)|
|compact-invalid-1|拒绝 "   " · 原始高亮覆盖周行数|3|3|是|[PNG](shots/compact-invalid-0.png)|
|compact-invalid-1|拒绝 "   " · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[PNG](shots/compact-invalid-0.png)|
|compact-invalid-1|拒绝 "   " · 画面高亮行数|3|3|是|[PNG](shots/compact-invalid-0.png)|
|compact-invalid-1|拒绝 "   " · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/compact-invalid-0.png)|
|compact-invalid-1|拒绝 "   " · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/compact-invalid-0.png)|
|compact-invalid-1|拒绝 "   " · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[PNG](shots/compact-invalid-0.png)|
|compact-invalid-1|拒绝 "   " · 可见行数|3|3|是|[PNG](shots/compact-invalid-0.png)|
|compact-invalid-1|拒绝 "   " · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"   "]|[11,["2026-05-01","2026-05-11"],"   "]|是|[PNG](shots/compact-invalid-0.png)|
|compact-invalid-1|拒绝 "   " · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[PNG](shots/compact-invalid-0.png)|
|compact-invalid-1|拒绝 "   " · 错误状态与字段|true|true|是|[PNG](shots/compact-invalid-0.png)|
|compact-invalid-1|拒绝 "   " · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/compact-invalid-0.png)|
|compact-invalid-1|拒绝 "   " · 实际键盘焦点|"INPUT"|"INPUT"|是|[PNG](shots/compact-invalid-0.png)|
|compact-invalid-2|拒绝 "-1" · 原始高亮覆盖周行数|3|3|是|[无损图](shots/compact-invalid-2.html)|
|compact-invalid-2|拒绝 "-1" · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[无损图](shots/compact-invalid-2.html)|
|compact-invalid-2|拒绝 "-1" · 画面高亮行数|3|3|是|[无损图](shots/compact-invalid-2.html)|
|compact-invalid-2|拒绝 "-1" · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/compact-invalid-2.html)|
|compact-invalid-2|拒绝 "-1" · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/compact-invalid-2.html)|
|compact-invalid-2|拒绝 "-1" · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[无损图](shots/compact-invalid-2.html)|
|compact-invalid-2|拒绝 "-1" · 可见行数|3|3|是|[无损图](shots/compact-invalid-2.html)|
|compact-invalid-2|拒绝 "-1" · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"-1"]|[11,["2026-05-01","2026-05-11"],"-1"]|是|[无损图](shots/compact-invalid-2.html)|
|compact-invalid-2|拒绝 "-1" · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[无损图](shots/compact-invalid-2.html)|
|compact-invalid-2|拒绝 "-1" · 错误状态与字段|true|true|是|[无损图](shots/compact-invalid-2.html)|
|compact-invalid-2|拒绝 "-1" · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-invalid-2.html)|
|compact-invalid-2|拒绝 "-1" · 实际键盘焦点|"INPUT"|"INPUT"|是|[无损图](shots/compact-invalid-2.html)|
|compact-invalid-3|拒绝 "+4" · 原始高亮覆盖周行数|3|3|是|[无损图](shots/compact-invalid-3.html)|
|compact-invalid-3|拒绝 "+4" · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[无损图](shots/compact-invalid-3.html)|
|compact-invalid-3|拒绝 "+4" · 画面高亮行数|3|3|是|[无损图](shots/compact-invalid-3.html)|
|compact-invalid-3|拒绝 "+4" · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/compact-invalid-3.html)|
|compact-invalid-3|拒绝 "+4" · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/compact-invalid-3.html)|
|compact-invalid-3|拒绝 "+4" · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[无损图](shots/compact-invalid-3.html)|
|compact-invalid-3|拒绝 "+4" · 可见行数|3|3|是|[无损图](shots/compact-invalid-3.html)|
|compact-invalid-3|拒绝 "+4" · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"+4"]|[11,["2026-05-01","2026-05-11"],"+4"]|是|[无损图](shots/compact-invalid-3.html)|
|compact-invalid-3|拒绝 "+4" · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[无损图](shots/compact-invalid-3.html)|
|compact-invalid-3|拒绝 "+4" · 错误状态与字段|true|true|是|[无损图](shots/compact-invalid-3.html)|
|compact-invalid-3|拒绝 "+4" · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-invalid-3.html)|
|compact-invalid-3|拒绝 "+4" · 实际键盘焦点|"INPUT"|"INPUT"|是|[无损图](shots/compact-invalid-3.html)|
|compact-invalid-4|拒绝 "0" · 原始高亮覆盖周行数|3|3|是|[无损图](shots/compact-invalid-4.html)|
|compact-invalid-4|拒绝 "0" · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[无损图](shots/compact-invalid-4.html)|
|compact-invalid-4|拒绝 "0" · 画面高亮行数|3|3|是|[无损图](shots/compact-invalid-4.html)|
|compact-invalid-4|拒绝 "0" · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/compact-invalid-4.html)|
|compact-invalid-4|拒绝 "0" · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/compact-invalid-4.html)|
|compact-invalid-4|拒绝 "0" · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[无损图](shots/compact-invalid-4.html)|
|compact-invalid-4|拒绝 "0" · 可见行数|3|3|是|[无损图](shots/compact-invalid-4.html)|
|compact-invalid-4|拒绝 "0" · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"0"]|[11,["2026-05-01","2026-05-11"],"0"]|是|[无损图](shots/compact-invalid-4.html)|
|compact-invalid-4|拒绝 "0" · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[无损图](shots/compact-invalid-4.html)|
|compact-invalid-4|拒绝 "0" · 错误状态与字段|true|true|是|[无损图](shots/compact-invalid-4.html)|
|compact-invalid-4|拒绝 "0" · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-invalid-4.html)|
|compact-invalid-4|拒绝 "0" · 实际键盘焦点|"INPUT"|"INPUT"|是|[无损图](shots/compact-invalid-4.html)|
|compact-invalid-5|拒绝 "1.2" · 原始高亮覆盖周行数|3|3|是|[无损图](shots/compact-invalid-5.html)|
|compact-invalid-5|拒绝 "1.2" · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[无损图](shots/compact-invalid-5.html)|
|compact-invalid-5|拒绝 "1.2" · 画面高亮行数|3|3|是|[无损图](shots/compact-invalid-5.html)|
|compact-invalid-5|拒绝 "1.2" · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/compact-invalid-5.html)|
|compact-invalid-5|拒绝 "1.2" · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/compact-invalid-5.html)|
|compact-invalid-5|拒绝 "1.2" · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[无损图](shots/compact-invalid-5.html)|
|compact-invalid-5|拒绝 "1.2" · 可见行数|3|3|是|[无损图](shots/compact-invalid-5.html)|
|compact-invalid-5|拒绝 "1.2" · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"1.2"]|[11,["2026-05-01","2026-05-11"],"1.2"]|是|[无损图](shots/compact-invalid-5.html)|
|compact-invalid-5|拒绝 "1.2" · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[无损图](shots/compact-invalid-5.html)|
|compact-invalid-5|拒绝 "1.2" · 错误状态与字段|true|true|是|[无损图](shots/compact-invalid-5.html)|
|compact-invalid-5|拒绝 "1.2" · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-invalid-5.html)|
|compact-invalid-5|拒绝 "1.2" · 实际键盘焦点|"INPUT"|"INPUT"|是|[无损图](shots/compact-invalid-5.html)|
|compact-invalid-6|拒绝 "1e1" · 原始高亮覆盖周行数|3|3|是|[无损图](shots/compact-invalid-6.html)|
|compact-invalid-6|拒绝 "1e1" · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[无损图](shots/compact-invalid-6.html)|
|compact-invalid-6|拒绝 "1e1" · 画面高亮行数|3|3|是|[无损图](shots/compact-invalid-6.html)|
|compact-invalid-6|拒绝 "1e1" · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/compact-invalid-6.html)|
|compact-invalid-6|拒绝 "1e1" · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/compact-invalid-6.html)|
|compact-invalid-6|拒绝 "1e1" · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[无损图](shots/compact-invalid-6.html)|
|compact-invalid-6|拒绝 "1e1" · 可见行数|3|3|是|[无损图](shots/compact-invalid-6.html)|
|compact-invalid-6|拒绝 "1e1" · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"1e1"]|[11,["2026-05-01","2026-05-11"],"1e1"]|是|[无损图](shots/compact-invalid-6.html)|
|compact-invalid-6|拒绝 "1e1" · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[无损图](shots/compact-invalid-6.html)|
|compact-invalid-6|拒绝 "1e1" · 错误状态与字段|true|true|是|[无损图](shots/compact-invalid-6.html)|
|compact-invalid-6|拒绝 "1e1" · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-invalid-6.html)|
|compact-invalid-6|拒绝 "1e1" · 实际键盘焦点|"INPUT"|"INPUT"|是|[无损图](shots/compact-invalid-6.html)|
|compact-invalid-7|拒绝 "五月" · 原始高亮覆盖周行数|3|3|是|[无损图](shots/compact-invalid-7.html)|
|compact-invalid-7|拒绝 "五月" · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[无损图](shots/compact-invalid-7.html)|
|compact-invalid-7|拒绝 "五月" · 画面高亮行数|3|3|是|[无损图](shots/compact-invalid-7.html)|
|compact-invalid-7|拒绝 "五月" · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/compact-invalid-7.html)|
|compact-invalid-7|拒绝 "五月" · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/compact-invalid-7.html)|
|compact-invalid-7|拒绝 "五月" · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[无损图](shots/compact-invalid-7.html)|
|compact-invalid-7|拒绝 "五月" · 可见行数|3|3|是|[无损图](shots/compact-invalid-7.html)|
|compact-invalid-7|拒绝 "五月" · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"五月"]|[11,["2026-05-01","2026-05-11"],"五月"]|是|[无损图](shots/compact-invalid-7.html)|
|compact-invalid-7|拒绝 "五月" · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[无损图](shots/compact-invalid-7.html)|
|compact-invalid-7|拒绝 "五月" · 错误状态与字段|true|true|是|[无损图](shots/compact-invalid-7.html)|
|compact-invalid-7|拒绝 "五月" · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-invalid-7.html)|
|compact-invalid-7|拒绝 "五月" · 实际键盘焦点|"INPUT"|"INPUT"|是|[无损图](shots/compact-invalid-7.html)|
|compact-invalid-8|拒绝 "32" · 原始高亮覆盖周行数|3|3|是|[无损图](shots/compact-invalid-8.html)|
|compact-invalid-8|拒绝 "32" · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[无损图](shots/compact-invalid-8.html)|
|compact-invalid-8|拒绝 "32" · 画面高亮行数|3|3|是|[无损图](shots/compact-invalid-8.html)|
|compact-invalid-8|拒绝 "32" · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/compact-invalid-8.html)|
|compact-invalid-8|拒绝 "32" · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/compact-invalid-8.html)|
|compact-invalid-8|拒绝 "32" · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[无损图](shots/compact-invalid-8.html)|
|compact-invalid-8|拒绝 "32" · 可见行数|3|3|是|[无损图](shots/compact-invalid-8.html)|
|compact-invalid-8|拒绝 "32" · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"32"]|[11,["2026-05-01","2026-05-11"],"32"]|是|[无损图](shots/compact-invalid-8.html)|
|compact-invalid-8|拒绝 "32" · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[无损图](shots/compact-invalid-8.html)|
|compact-invalid-8|拒绝 "32" · 错误状态与字段|true|true|是|[无损图](shots/compact-invalid-8.html)|
|compact-invalid-8|拒绝 "32" · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-invalid-8.html)|
|compact-invalid-8|拒绝 "32" · 实际键盘焦点|"INPUT"|"INPUT"|是|[无损图](shots/compact-invalid-8.html)|
|compact-invalid-9|拒绝 "999999999999999999999999" · 原始高亮覆盖周行数|3|3|是|[无损图](shots/compact-invalid-9.html)|
|compact-invalid-9|拒绝 "999999999999999999999999" · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[无损图](shots/compact-invalid-9.html)|
|compact-invalid-9|拒绝 "999999999999999999999999" · 画面高亮行数|3|3|是|[无损图](shots/compact-invalid-9.html)|
|compact-invalid-9|拒绝 "999999999999999999999999" · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/compact-invalid-9.html)|
|compact-invalid-9|拒绝 "999999999999999999999999" · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/compact-invalid-9.html)|
|compact-invalid-9|拒绝 "999999999999999999999999" · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[无损图](shots/compact-invalid-9.html)|
|compact-invalid-9|拒绝 "999999999999999999999999" · 可见行数|3|3|是|[无损图](shots/compact-invalid-9.html)|
|compact-invalid-9|拒绝 "999999999999999999999999" · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"999999999999999999999999"]|[11,["2026-05-01","2026-05-11"],"999999999999999999999999"]|是|[无损图](shots/compact-invalid-9.html)|
|compact-invalid-9|拒绝 "999999999999999999999999" · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[无损图](shots/compact-invalid-9.html)|
|compact-invalid-9|拒绝 "999999999999999999999999" · 错误状态与字段|true|true|是|[无损图](shots/compact-invalid-9.html)|
|compact-invalid-9|拒绝 "999999999999999999999999" · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-invalid-9.html)|
|compact-invalid-9|拒绝 "999999999999999999999999" · 实际键盘焦点|"INPUT"|"INPUT"|是|[无损图](shots/compact-invalid-9.html)|
|compact-revert|撤销非法草稿 · 原始高亮覆盖周行数|3|3|是|[无损图](shots/compact-trim.html)|
|compact-revert|撤销非法草稿 · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[无损图](shots/compact-trim.html)|
|compact-revert|撤销非法草稿 · 画面高亮行数|3|3|是|[无损图](shots/compact-trim.html)|
|compact-revert|撤销非法草稿 · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/compact-trim.html)|
|compact-revert|撤销非法草稿 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/compact-trim.html)|
|compact-revert|撤销非法草稿 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[无损图](shots/compact-trim.html)|
|compact-revert|撤销非法草稿 · 可见行数|3|3|是|[无损图](shots/compact-trim.html)|
|compact-revert|撤销非法草稿 · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"11"]|[11,["2026-05-01","2026-05-11"],"11"]|是|[无损图](shots/compact-trim.html)|
|compact-revert|撤销非法草稿 · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[无损图](shots/compact-trim.html)|
|compact-revert|撤销非法草稿 · 错误状态与字段|false|false|是|[无损图](shots/compact-trim.html)|
|compact-revert|撤销非法草稿 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-trim.html)|
|compact-overflow|月末不许跨月 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/compact-overflow.html)|
|compact-overflow|月末不许跨月 · 原始起止、天数与预览|[31,31,1,false]|[31,31,1,false]|是|[无损图](shots/compact-overflow.html)|
|compact-overflow|月末不许跨月 · 画面高亮行数|1|1|是|[无损图](shots/compact-overflow.html)|
|compact-overflow|月末不许跨月 · 逐日填色|[31]|[31]|是|[无损图](shots/compact-overflow.html)|
|compact-overflow|月末不许跨月 · 逐条排期线|[31]|[31]|是|[无损图](shots/compact-overflow.html)|
|compact-overflow|月末不许跨月 · 日期选中、端点|[[31],[31]]|[[31],[31]]|是|[无损图](shots/compact-overflow.html)|
|compact-overflow|月末不许跨月 · 可见行数|1|1|是|[无损图](shots/compact-overflow.html)|
|compact-overflow|月末不许跨月 · 摘要、日期、草稿|[1,["2026-05-31","2026-05-31"],"2"]|[1,["2026-05-31","2026-05-31"],"2"]|是|[无损图](shots/compact-overflow.html)|
|compact-overflow|月末不许跨月 · 可见日期和星期|["05.31周日","05.31周日"]|["05.31周日","05.31周日"]|是|[无损图](shots/compact-overflow.html)|
|compact-overflow|月末不许跨月 · 错误状态与字段|true|true|是|[无损图](shots/compact-overflow.html)|
|compact-overflow|月末不许跨月 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-overflow.html)|
|compact-overflow-step|月末步进越界 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/compact-overflow-step.html)|
|compact-overflow-step|月末步进越界 · 原始起止、天数与预览|[31,31,1,false]|[31,31,1,false]|是|[无损图](shots/compact-overflow-step.html)|
|compact-overflow-step|月末步进越界 · 画面高亮行数|1|1|是|[无损图](shots/compact-overflow-step.html)|
|compact-overflow-step|月末步进越界 · 逐日填色|[31]|[31]|是|[无损图](shots/compact-overflow-step.html)|
|compact-overflow-step|月末步进越界 · 逐条排期线|[31]|[31]|是|[无损图](shots/compact-overflow-step.html)|
|compact-overflow-step|月末步进越界 · 日期选中、端点|[[31],[31]]|[[31],[31]]|是|[无损图](shots/compact-overflow-step.html)|
|compact-overflow-step|月末步进越界 · 可见行数|1|1|是|[无损图](shots/compact-overflow-step.html)|
|compact-overflow-step|月末步进越界 · 摘要、日期、草稿|[1,["2026-05-31","2026-05-31"],"1"]|[1,["2026-05-31","2026-05-31"],"1"]|是|[无损图](shots/compact-overflow-step.html)|
|compact-overflow-step|月末步进越界 · 可见日期和星期|["05.31周日","05.31周日"]|["05.31周日","05.31周日"]|是|[无损图](shots/compact-overflow-step.html)|
|compact-overflow-step|月末步进越界 · 错误状态与字段|true|true|是|[无损图](shots/compact-overflow-step.html)|
|compact-overflow-step|月末步进越界 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-overflow-step.html)|
|compact-underflow-step|单日不能再减 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/compact-underflow-step.html)|
|compact-underflow-step|单日不能再减 · 原始起止、天数与预览|[31,31,1,false]|[31,31,1,false]|是|[无损图](shots/compact-underflow-step.html)|
|compact-underflow-step|单日不能再减 · 画面高亮行数|1|1|是|[无损图](shots/compact-underflow-step.html)|
|compact-underflow-step|单日不能再减 · 逐日填色|[31]|[31]|是|[无损图](shots/compact-underflow-step.html)|
|compact-underflow-step|单日不能再减 · 逐条排期线|[31]|[31]|是|[无损图](shots/compact-underflow-step.html)|
|compact-underflow-step|单日不能再减 · 日期选中、端点|[[31],[31]]|[[31],[31]]|是|[无损图](shots/compact-underflow-step.html)|
|compact-underflow-step|单日不能再减 · 可见行数|1|1|是|[无损图](shots/compact-underflow-step.html)|
|compact-underflow-step|单日不能再减 · 摘要、日期、草稿|[1,["2026-05-31","2026-05-31"],"1"]|[1,["2026-05-31","2026-05-31"],"1"]|是|[无损图](shots/compact-underflow-step.html)|
|compact-underflow-step|单日不能再减 · 可见日期和星期|["05.31周日","05.31周日"]|["05.31周日","05.31周日"]|是|[无损图](shots/compact-underflow-step.html)|
|compact-underflow-step|单日不能再减 · 错误状态与字段|true|true|是|[无损图](shots/compact-underflow-step.html)|
|compact-underflow-step|单日不能再减 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-underflow-step.html)|
|compact-grid|月历结构和日期顺序 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/compact-grid.html)|
|compact-grid|月历结构和日期顺序 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[无损图](shots/compact-grid.html)|
|compact-grid|月历结构和日期顺序 · 画面高亮行数|1|1|是|[无损图](shots/compact-grid.html)|
|compact-grid|月历结构和日期顺序 · 逐日填色|[1,2,3]|[1,2,3]|是|[无损图](shots/compact-grid.html)|
|compact-grid|月历结构和日期顺序 · 逐条排期线|[1,2,3]|[1,2,3]|是|[无损图](shots/compact-grid.html)|
|compact-grid|月历结构和日期顺序 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[无损图](shots/compact-grid.html)|
|compact-grid|月历结构和日期顺序 · 可见行数|1|1|是|[无损图](shots/compact-grid.html)|
|compact-grid|月历结构和日期顺序 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[无损图](shots/compact-grid.html)|
|compact-grid|月历结构和日期顺序 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[无损图](shots/compact-grid.html)|
|compact-grid|月历结构和日期顺序 · 错误状态与字段|false|false|是|[无损图](shots/compact-grid.html)|
|compact-grid|月历结构和日期顺序 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-grid.html)|
|compact-grid|真实星期、补位禁用、ARIA 名称和列数|["2026 年 5 月","一二三四五六日",4,true,true,[[null,null,null,null,1,2,3],[4,5,6,7,8,9,10],[11,12,13,14,15,16,17],[18,19,20,21,22,23,24],[25,26,27,28,29,30,31]]]|["2026 年 5 月","一二三四五六日",4,true,true,[[null,null,null,null,1,2,3],[4,5,6,7,8,9,10],[11,12,13,14,15,16,17],[18,19,20,21,22,23,24],[25,26,27,28,29,30,31]]]|是|[无损图](shots/compact-grid.html)|
|compact-preview|按住 1 拖至 11 未松手 · 原始高亮覆盖周行数|3|3|是|[PNG](shots/compact-preview.png)|
|compact-preview|按住 1 拖至 11 未松手 · 原始起止、天数与预览|[1,11,11,true]|[1,11,11,true]|是|[PNG](shots/compact-preview.png)|
|compact-preview|按住 1 拖至 11 未松手 · 画面高亮行数|3|3|是|[PNG](shots/compact-preview.png)|
|compact-preview|按住 1 拖至 11 未松手 · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/compact-preview.png)|
|compact-preview|按住 1 拖至 11 未松手 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/compact-preview.png)|
|compact-preview|按住 1 拖至 11 未松手 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[PNG](shots/compact-preview.png)|
|compact-preview|按住 1 拖至 11 未松手 · 可见行数|3|3|是|[PNG](shots/compact-preview.png)|
|compact-preview|按住 1 拖至 11 未松手 · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"11"]|[11,["2026-05-01","2026-05-11"],"11"]|是|[PNG](shots/compact-preview.png)|
|compact-preview|按住 1 拖至 11 未松手 · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[PNG](shots/compact-preview.png)|
|compact-preview|按住 1 拖至 11 未松手 · 错误状态与字段|false|false|是|[PNG](shots/compact-preview.png)|
|compact-preview|按住 1 拖至 11 未松手 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/compact-preview.png)|
|compact-preview|按住 1 拖至 11 未松手 · 实际键盘焦点|1|1|是|[PNG](shots/compact-preview.png)|
|compact-capture|真实捕获事件及预览前已提交天数|[1,3]|[1,3]|是|[PNG](shots/compact-preview.png)|
|compact-drag|跨周松手提交 · 原始高亮覆盖周行数|3|3|是|[PNG](shots/compact-drag.png)|
|compact-drag|跨周松手提交 · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[PNG](shots/compact-drag.png)|
|compact-drag|跨周松手提交 · 画面高亮行数|3|3|是|[PNG](shots/compact-drag.png)|
|compact-drag|跨周松手提交 · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/compact-drag.png)|
|compact-drag|跨周松手提交 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/compact-drag.png)|
|compact-drag|跨周松手提交 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[PNG](shots/compact-drag.png)|
|compact-drag|跨周松手提交 · 可见行数|3|3|是|[PNG](shots/compact-drag.png)|
|compact-drag|跨周松手提交 · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"11"]|[11,["2026-05-01","2026-05-11"],"11"]|是|[PNG](shots/compact-drag.png)|
|compact-drag|跨周松手提交 · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[PNG](shots/compact-drag.png)|
|compact-drag|跨周松手提交 · 错误状态与字段|false|false|是|[PNG](shots/compact-drag.png)|
|compact-drag|跨周松手提交 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/compact-drag.png)|
|compact-drag|跨周松手提交 · 实际键盘焦点|11|11|是|[PNG](shots/compact-drag.png)|
|compact-reverse|反向从 11 拖回 1 · 原始高亮覆盖周行数|3|3|是|[PNG](shots/compact-drag.png)|
|compact-reverse|反向从 11 拖回 1 · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[PNG](shots/compact-drag.png)|
|compact-reverse|反向从 11 拖回 1 · 画面高亮行数|3|3|是|[PNG](shots/compact-drag.png)|
|compact-reverse|反向从 11 拖回 1 · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/compact-drag.png)|
|compact-reverse|反向从 11 拖回 1 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/compact-drag.png)|
|compact-reverse|反向从 11 拖回 1 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[PNG](shots/compact-drag.png)|
|compact-reverse|反向从 11 拖回 1 · 可见行数|3|3|是|[PNG](shots/compact-drag.png)|
|compact-reverse|反向从 11 拖回 1 · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"11"]|[11,["2026-05-01","2026-05-11"],"11"]|是|[PNG](shots/compact-drag.png)|
|compact-reverse|反向从 11 拖回 1 · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[PNG](shots/compact-drag.png)|
|compact-reverse|反向从 11 拖回 1 · 错误状态与字段|false|false|是|[PNG](shots/compact-drag.png)|
|compact-reverse|反向从 11 拖回 1 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/compact-drag.png)|
|compact-reverse|反向从 11 拖回 1 · 实际键盘焦点|1|1|是|[PNG](shots/compact-drag.png)|
|compact-next|再次按下从 22 拖回 8 · 原始高亮覆盖周行数|3|3|是|[PNG](shots/compact-next.png)|
|compact-next|再次按下从 22 拖回 8 · 原始起止、天数与预览|[8,22,15,false]|[8,22,15,false]|是|[PNG](shots/compact-next.png)|
|compact-next|再次按下从 22 拖回 8 · 画面高亮行数|3|3|是|[PNG](shots/compact-next.png)|
|compact-next|再次按下从 22 拖回 8 · 逐日填色|[8,9,10,11,12,13,14,15,16,17,18,19,20,21,22]|[8,9,10,11,12,13,14,15,16,17,18,19,20,21,22]|是|[PNG](shots/compact-next.png)|
|compact-next|再次按下从 22 拖回 8 · 逐条排期线|[8,9,10,11,12,13,14,15,16,17,18,19,20,21,22]|[8,9,10,11,12,13,14,15,16,17,18,19,20,21,22]|是|[PNG](shots/compact-next.png)|
|compact-next|再次按下从 22 拖回 8 · 日期选中、端点|[[8,9,10,11,12,13,14,15,16,17,18,19,20,21,22],[8,22]]|[[8,9,10,11,12,13,14,15,16,17,18,19,20,21,22],[8,22]]|是|[PNG](shots/compact-next.png)|
|compact-next|再次按下从 22 拖回 8 · 可见行数|3|3|是|[PNG](shots/compact-next.png)|
|compact-next|再次按下从 22 拖回 8 · 摘要、日期、草稿|[15,["2026-05-08","2026-05-22"],"15"]|[15,["2026-05-08","2026-05-22"],"15"]|是|[PNG](shots/compact-next.png)|
|compact-next|再次按下从 22 拖回 8 · 可见日期和星期|["05.08周五","05.22周五"]|["05.08周五","05.22周五"]|是|[PNG](shots/compact-next.png)|
|compact-next|再次按下从 22 拖回 8 · 错误状态与字段|false|false|是|[PNG](shots/compact-next.png)|
|compact-next|再次按下从 22 拖回 8 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/compact-next.png)|
|compact-next|再次按下从 22 拖回 8 · 实际键盘焦点|8|8|是|[PNG](shots/compact-next.png)|
|compact-back|出界返回再释放 · 原始高亮覆盖周行数|2|2|是|[无损图](shots/compact-back.html)|
|compact-back|出界返回再释放 · 原始起止、天数与预览|[3,5,3,false]|[3,5,3,false]|是|[无损图](shots/compact-back.html)|
|compact-back|出界返回再释放 · 画面高亮行数|2|2|是|[无损图](shots/compact-back.html)|
|compact-back|出界返回再释放 · 逐日填色|[3,4,5]|[3,4,5]|是|[无损图](shots/compact-back.html)|
|compact-back|出界返回再释放 · 逐条排期线|[3,4,5]|[3,4,5]|是|[无损图](shots/compact-back.html)|
|compact-back|出界返回再释放 · 日期选中、端点|[[3,4,5],[3,5]]|[[3,4,5],[3,5]]|是|[无损图](shots/compact-back.html)|
|compact-back|出界返回再释放 · 可见行数|2|2|是|[无损图](shots/compact-back.html)|
|compact-back|出界返回再释放 · 摘要、日期、草稿|[3,["2026-05-03","2026-05-05"],"3"]|[3,["2026-05-03","2026-05-05"],"3"]|是|[无损图](shots/compact-back.html)|
|compact-back|出界返回再释放 · 可见日期和星期|["05.03周日","05.05周二"]|["05.03周日","05.05周二"]|是|[无损图](shots/compact-back.html)|
|compact-back|出界返回再释放 · 错误状态与字段|false|false|是|[无损图](shots/compact-back.html)|
|compact-back|出界返回再释放 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-back.html)|
|compact-back|出界返回再释放 · 实际键盘焦点|5|5|是|[无损图](shots/compact-back.html)|
|compact-outside|网格外松手取消 · 原始高亮覆盖周行数|2|2|是|[无损图](shots/compact-outside.html)|
|compact-outside|网格外松手取消 · 原始起止、天数与预览|[3,5,3,false]|[3,5,3,false]|是|[无损图](shots/compact-outside.html)|
|compact-outside|网格外松手取消 · 画面高亮行数|2|2|是|[无损图](shots/compact-outside.html)|
|compact-outside|网格外松手取消 · 逐日填色|[3,4,5]|[3,4,5]|是|[无损图](shots/compact-outside.html)|
|compact-outside|网格外松手取消 · 逐条排期线|[3,4,5]|[3,4,5]|是|[无损图](shots/compact-outside.html)|
|compact-outside|网格外松手取消 · 日期选中、端点|[[3,4,5],[3,5]]|[[3,4,5],[3,5]]|是|[无损图](shots/compact-outside.html)|
|compact-outside|网格外松手取消 · 可见行数|2|2|是|[无损图](shots/compact-outside.html)|
|compact-outside|网格外松手取消 · 摘要、日期、草稿|[3,["2026-05-03","2026-05-05"],"3"]|[3,["2026-05-03","2026-05-05"],"3"]|是|[无损图](shots/compact-outside.html)|
|compact-outside|网格外松手取消 · 可见日期和星期|["05.03周日","05.05周二"]|["05.03周日","05.05周二"]|是|[无损图](shots/compact-outside.html)|
|compact-outside|网格外松手取消 · 错误状态与字段|false|false|是|[无损图](shots/compact-outside.html)|
|compact-outside|网格外松手取消 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-outside.html)|
|compact-outside|网格外松手取消 · 实际键盘焦点|5|5|是|[无损图](shots/compact-outside.html)|
|compact-cancel|Escape 后旧释放无效 · 原始高亮覆盖周行数|2|2|是|[无损图](shots/compact-cancel.html)|
|compact-cancel|Escape 后旧释放无效 · 原始起止、天数与预览|[3,5,3,false]|[3,5,3,false]|是|[无损图](shots/compact-cancel.html)|
|compact-cancel|Escape 后旧释放无效 · 画面高亮行数|2|2|是|[无损图](shots/compact-cancel.html)|
|compact-cancel|Escape 后旧释放无效 · 逐日填色|[3,4,5]|[3,4,5]|是|[无损图](shots/compact-cancel.html)|
|compact-cancel|Escape 后旧释放无效 · 逐条排期线|[3,4,5]|[3,4,5]|是|[无损图](shots/compact-cancel.html)|
|compact-cancel|Escape 后旧释放无效 · 日期选中、端点|[[3,4,5],[3,5]]|[[3,4,5],[3,5]]|是|[无损图](shots/compact-cancel.html)|
|compact-cancel|Escape 后旧释放无效 · 可见行数|2|2|是|[无损图](shots/compact-cancel.html)|
|compact-cancel|Escape 后旧释放无效 · 摘要、日期、草稿|[3,["2026-05-03","2026-05-05"],"3"]|[3,["2026-05-03","2026-05-05"],"3"]|是|[无损图](shots/compact-cancel.html)|
|compact-cancel|Escape 后旧释放无效 · 可见日期和星期|["05.03周日","05.05周二"]|["05.03周日","05.05周二"]|是|[无损图](shots/compact-cancel.html)|
|compact-cancel|Escape 后旧释放无效 · 错误状态与字段|false|false|是|[无损图](shots/compact-cancel.html)|
|compact-cancel|Escape 后旧释放无效 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-cancel.html)|
|compact-cancel|Escape 后旧释放无效 · 实际键盘焦点|5|5|是|[无损图](shots/compact-cancel.html)|
|compact-lost|失去捕获后取消 · 原始高亮覆盖周行数|2|2|是|[无损图](shots/compact-cancel.html)|
|compact-lost|失去捕获后取消 · 原始起止、天数与预览|[3,5,3,false]|[3,5,3,false]|是|[无损图](shots/compact-cancel.html)|
|compact-lost|失去捕获后取消 · 画面高亮行数|2|2|是|[无损图](shots/compact-cancel.html)|
|compact-lost|失去捕获后取消 · 逐日填色|[3,4,5]|[3,4,5]|是|[无损图](shots/compact-cancel.html)|
|compact-lost|失去捕获后取消 · 逐条排期线|[3,4,5]|[3,4,5]|是|[无损图](shots/compact-cancel.html)|
|compact-lost|失去捕获后取消 · 日期选中、端点|[[3,4,5],[3,5]]|[[3,4,5],[3,5]]|是|[无损图](shots/compact-cancel.html)|
|compact-lost|失去捕获后取消 · 可见行数|2|2|是|[无损图](shots/compact-cancel.html)|
|compact-lost|失去捕获后取消 · 摘要、日期、草稿|[3,["2026-05-03","2026-05-05"],"3"]|[3,["2026-05-03","2026-05-05"],"3"]|是|[无损图](shots/compact-cancel.html)|
|compact-lost|失去捕获后取消 · 可见日期和星期|["05.03周日","05.05周二"]|["05.03周日","05.05周二"]|是|[无损图](shots/compact-cancel.html)|
|compact-lost|失去捕获后取消 · 错误状态与字段|false|false|是|[无损图](shots/compact-cancel.html)|
|compact-lost|失去捕获后取消 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-cancel.html)|
|compact-lost|失去捕获后取消 · 实际键盘焦点|5|5|是|[无损图](shots/compact-cancel.html)|
|compact-blur|模拟窗口失焦后释放 · 原始高亮覆盖周行数|2|2|是|[无损图](shots/compact-blur.html)|
|compact-blur|模拟窗口失焦后释放 · 原始起止、天数与预览|[3,5,3,false]|[3,5,3,false]|是|[无损图](shots/compact-blur.html)|
|compact-blur|模拟窗口失焦后释放 · 画面高亮行数|2|2|是|[无损图](shots/compact-blur.html)|
|compact-blur|模拟窗口失焦后释放 · 逐日填色|[3,4,5]|[3,4,5]|是|[无损图](shots/compact-blur.html)|
|compact-blur|模拟窗口失焦后释放 · 逐条排期线|[3,4,5]|[3,4,5]|是|[无损图](shots/compact-blur.html)|
|compact-blur|模拟窗口失焦后释放 · 日期选中、端点|[[3,4,5],[3,5]]|[[3,4,5],[3,5]]|是|[无损图](shots/compact-blur.html)|
|compact-blur|模拟窗口失焦后释放 · 可见行数|2|2|是|[无损图](shots/compact-blur.html)|
|compact-blur|模拟窗口失焦后释放 · 摘要、日期、草稿|[3,["2026-05-03","2026-05-05"],"3"]|[3,["2026-05-03","2026-05-05"],"3"]|是|[无损图](shots/compact-blur.html)|
|compact-blur|模拟窗口失焦后释放 · 可见日期和星期|["05.03周日","05.05周二"]|["05.03周日","05.05周二"]|是|[无损图](shots/compact-blur.html)|
|compact-blur|模拟窗口失焦后释放 · 错误状态与字段|false|false|是|[无损图](shots/compact-blur.html)|
|compact-blur|模拟窗口失焦后释放 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-blur.html)|
|compact-right|忽略副键 · 原始高亮覆盖周行数|2|2|是|[无损图](shots/compact-outside.html)|
|compact-right|忽略副键 · 原始起止、天数与预览|[3,5,3,false]|[3,5,3,false]|是|[无损图](shots/compact-outside.html)|
|compact-right|忽略副键 · 画面高亮行数|2|2|是|[无损图](shots/compact-outside.html)|
|compact-right|忽略副键 · 逐日填色|[3,4,5]|[3,4,5]|是|[无损图](shots/compact-outside.html)|
|compact-right|忽略副键 · 逐条排期线|[3,4,5]|[3,4,5]|是|[无损图](shots/compact-outside.html)|
|compact-right|忽略副键 · 日期选中、端点|[[3,4,5],[3,5]]|[[3,4,5],[3,5]]|是|[无损图](shots/compact-outside.html)|
|compact-right|忽略副键 · 可见行数|2|2|是|[无损图](shots/compact-outside.html)|
|compact-right|忽略副键 · 摘要、日期、草稿|[3,["2026-05-03","2026-05-05"],"3"]|[3,["2026-05-03","2026-05-05"],"3"]|是|[无损图](shots/compact-outside.html)|
|compact-right|忽略副键 · 可见日期和星期|["05.03周日","05.05周二"]|["05.03周日","05.05周二"]|是|[无损图](shots/compact-outside.html)|
|compact-right|忽略副键 · 错误状态与字段|false|false|是|[无损图](shots/compact-outside.html)|
|compact-right|忽略副键 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-outside.html)|
|compact-disabled|上月补位不可选 · 原始高亮覆盖周行数|2|2|是|[无损图](shots/compact-outside.html)|
|compact-disabled|上月补位不可选 · 原始起止、天数与预览|[3,5,3,false]|[3,5,3,false]|是|[无损图](shots/compact-outside.html)|
|compact-disabled|上月补位不可选 · 画面高亮行数|2|2|是|[无损图](shots/compact-outside.html)|
|compact-disabled|上月补位不可选 · 逐日填色|[3,4,5]|[3,4,5]|是|[无损图](shots/compact-outside.html)|
|compact-disabled|上月补位不可选 · 逐条排期线|[3,4,5]|[3,4,5]|是|[无损图](shots/compact-outside.html)|
|compact-disabled|上月补位不可选 · 日期选中、端点|[[3,4,5],[3,5]]|[[3,4,5],[3,5]]|是|[无损图](shots/compact-outside.html)|
|compact-disabled|上月补位不可选 · 可见行数|2|2|是|[无损图](shots/compact-outside.html)|
|compact-disabled|上月补位不可选 · 摘要、日期、草稿|[3,["2026-05-03","2026-05-05"],"3"]|[3,["2026-05-03","2026-05-05"],"3"]|是|[无损图](shots/compact-outside.html)|
|compact-disabled|上月补位不可选 · 可见日期和星期|["05.03周日","05.05周二"]|["05.03周日","05.05周二"]|是|[无损图](shots/compact-outside.html)|
|compact-disabled|上月补位不可选 · 错误状态与字段|false|false|是|[无损图](shots/compact-outside.html)|
|compact-disabled|上月补位不可选 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-outside.html)|
|compact-stale|捕获中重置再松手 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/compact-stale.html)|
|compact-stale|捕获中重置再松手 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[无损图](shots/compact-stale.html)|
|compact-stale|捕获中重置再松手 · 画面高亮行数|1|1|是|[无损图](shots/compact-stale.html)|
|compact-stale|捕获中重置再松手 · 逐日填色|[1,2,3]|[1,2,3]|是|[无损图](shots/compact-stale.html)|
|compact-stale|捕获中重置再松手 · 逐条排期线|[1,2,3]|[1,2,3]|是|[无损图](shots/compact-stale.html)|
|compact-stale|捕获中重置再松手 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[无损图](shots/compact-stale.html)|
|compact-stale|捕获中重置再松手 · 可见行数|1|1|是|[无损图](shots/compact-stale.html)|
|compact-stale|捕获中重置再松手 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[无损图](shots/compact-stale.html)|
|compact-stale|捕获中重置再松手 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[无损图](shots/compact-stale.html)|
|compact-stale|捕获中重置再松手 · 错误状态与字段|false|false|是|[无损图](shots/compact-stale.html)|
|compact-stale|捕获中重置再松手 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-stale.html)|
|compact-race|拖动中提交 11，旧释放不得覆盖 · 原始高亮覆盖周行数|3|3|是|[无损图](shots/compact-race.html)|
|compact-race|拖动中提交 11，旧释放不得覆盖 · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[无损图](shots/compact-race.html)|
|compact-race|拖动中提交 11，旧释放不得覆盖 · 画面高亮行数|3|3|是|[无损图](shots/compact-race.html)|
|compact-race|拖动中提交 11，旧释放不得覆盖 · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/compact-race.html)|
|compact-race|拖动中提交 11，旧释放不得覆盖 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/compact-race.html)|
|compact-race|拖动中提交 11，旧释放不得覆盖 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[无损图](shots/compact-race.html)|
|compact-race|拖动中提交 11，旧释放不得覆盖 · 可见行数|3|3|是|[无损图](shots/compact-race.html)|
|compact-race|拖动中提交 11，旧释放不得覆盖 · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"11"]|[11,["2026-05-01","2026-05-11"],"11"]|是|[无损图](shots/compact-race.html)|
|compact-race|拖动中提交 11，旧释放不得覆盖 · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[无损图](shots/compact-race.html)|
|compact-race|拖动中提交 11，旧释放不得覆盖 · 错误状态与字段|false|false|是|[无损图](shots/compact-race.html)|
|compact-race|拖动中提交 11，旧释放不得覆盖 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-race.html)|
|compact-lower|月初夹取 · 原始高亮覆盖周行数|1|1|是|[PNG](shots/compact-focus.png)|
|compact-lower|月初夹取 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[PNG](shots/compact-focus.png)|
|compact-lower|月初夹取 · 画面高亮行数|1|1|是|[PNG](shots/compact-focus.png)|
|compact-lower|月初夹取 · 逐日填色|[1,2,3]|[1,2,3]|是|[PNG](shots/compact-focus.png)|
|compact-lower|月初夹取 · 逐条排期线|[1,2,3]|[1,2,3]|是|[PNG](shots/compact-focus.png)|
|compact-lower|月初夹取 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[PNG](shots/compact-focus.png)|
|compact-lower|月初夹取 · 可见行数|1|1|是|[PNG](shots/compact-focus.png)|
|compact-lower|月初夹取 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[PNG](shots/compact-focus.png)|
|compact-lower|月初夹取 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[PNG](shots/compact-focus.png)|
|compact-lower|月初夹取 · 错误状态与字段|false|false|是|[PNG](shots/compact-focus.png)|
|compact-lower|月初夹取 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/compact-focus.png)|
|compact-lower|月初夹取 · 实际键盘焦点|1|1|是|[PNG](shots/compact-focus.png)|
|compact-move|周末、右移和下移只移焦点 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/compact-move.html)|
|compact-move|周末、右移和下移只移焦点 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[无损图](shots/compact-move.html)|
|compact-move|周末、右移和下移只移焦点 · 画面高亮行数|1|1|是|[无损图](shots/compact-move.html)|
|compact-move|周末、右移和下移只移焦点 · 逐日填色|[1,2,3]|[1,2,3]|是|[无损图](shots/compact-move.html)|
|compact-move|周末、右移和下移只移焦点 · 逐条排期线|[1,2,3]|[1,2,3]|是|[无损图](shots/compact-move.html)|
|compact-move|周末、右移和下移只移焦点 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[无损图](shots/compact-move.html)|
|compact-move|周末、右移和下移只移焦点 · 可见行数|1|1|是|[无损图](shots/compact-move.html)|
|compact-move|周末、右移和下移只移焦点 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[无损图](shots/compact-move.html)|
|compact-move|周末、右移和下移只移焦点 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[无损图](shots/compact-move.html)|
|compact-move|周末、右移和下移只移焦点 · 错误状态与字段|false|false|是|[无损图](shots/compact-move.html)|
|compact-move|周末、右移和下移只移焦点 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-move.html)|
|compact-move|周末、右移和下移只移焦点 · 实际键盘焦点|11|11|是|[无损图](shots/compact-move.html)|
|compact-extend|Shift 持续扩展并越过锚点 · 原始高亮覆盖周行数|2|2|是|[无损图](shots/compact-extend.html)|
|compact-extend|Shift 持续扩展并越过锚点 · 原始起止、天数与预览|[5,11,7,false]|[5,11,7,false]|是|[无损图](shots/compact-extend.html)|
|compact-extend|Shift 持续扩展并越过锚点 · 画面高亮行数|2|2|是|[无损图](shots/compact-extend.html)|
|compact-extend|Shift 持续扩展并越过锚点 · 逐日填色|[5,6,7,8,9,10,11]|[5,6,7,8,9,10,11]|是|[无损图](shots/compact-extend.html)|
|compact-extend|Shift 持续扩展并越过锚点 · 逐条排期线|[5,6,7,8,9,10,11]|[5,6,7,8,9,10,11]|是|[无损图](shots/compact-extend.html)|
|compact-extend|Shift 持续扩展并越过锚点 · 日期选中、端点|[[5,6,7,8,9,10,11],[5,11]]|[[5,6,7,8,9,10,11],[5,11]]|是|[无损图](shots/compact-extend.html)|
|compact-extend|Shift 持续扩展并越过锚点 · 可见行数|2|2|是|[无损图](shots/compact-extend.html)|
|compact-extend|Shift 持续扩展并越过锚点 · 摘要、日期、草稿|[7,["2026-05-05","2026-05-11"],"7"]|[7,["2026-05-05","2026-05-11"],"7"]|是|[无损图](shots/compact-extend.html)|
|compact-extend|Shift 持续扩展并越过锚点 · 可见日期和星期|["05.05周二","05.11周一"]|["05.05周二","05.11周一"]|是|[无损图](shots/compact-extend.html)|
|compact-extend|Shift 持续扩展并越过锚点 · 错误状态与字段|false|false|是|[无损图](shots/compact-extend.html)|
|compact-extend|Shift 持续扩展并越过锚点 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-extend.html)|
|compact-extend|Shift 持续扩展并越过锚点 · 实际键盘焦点|5|5|是|[无损图](shots/compact-extend.html)|
|compact-reanchor|普通移动后以 4 为新锚 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/compact-reanchor.html)|
|compact-reanchor|普通移动后以 4 为新锚 · 原始起止、天数与预览|[4,10,7,false]|[4,10,7,false]|是|[无损图](shots/compact-reanchor.html)|
|compact-reanchor|普通移动后以 4 为新锚 · 画面高亮行数|1|1|是|[无损图](shots/compact-reanchor.html)|
|compact-reanchor|普通移动后以 4 为新锚 · 逐日填色|[4,5,6,7,8,9,10]|[4,5,6,7,8,9,10]|是|[无损图](shots/compact-reanchor.html)|
|compact-reanchor|普通移动后以 4 为新锚 · 逐条排期线|[4,5,6,7,8,9,10]|[4,5,6,7,8,9,10]|是|[无损图](shots/compact-reanchor.html)|
|compact-reanchor|普通移动后以 4 为新锚 · 日期选中、端点|[[4,5,6,7,8,9,10],[4,10]]|[[4,5,6,7,8,9,10],[4,10]]|是|[无损图](shots/compact-reanchor.html)|
|compact-reanchor|普通移动后以 4 为新锚 · 可见行数|1|1|是|[无损图](shots/compact-reanchor.html)|
|compact-reanchor|普通移动后以 4 为新锚 · 摘要、日期、草稿|[7,["2026-05-04","2026-05-10"],"7"]|[7,["2026-05-04","2026-05-10"],"7"]|是|[无损图](shots/compact-reanchor.html)|
|compact-reanchor|普通移动后以 4 为新锚 · 可见日期和星期|["05.04周一","05.10周日"]|["05.04周一","05.10周日"]|是|[无损图](shots/compact-reanchor.html)|
|compact-reanchor|普通移动后以 4 为新锚 · 错误状态与字段|false|false|是|[无损图](shots/compact-reanchor.html)|
|compact-reanchor|普通移动后以 4 为新锚 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-reanchor.html)|
|compact-reanchor|普通移动后以 4 为新锚 · 实际键盘焦点|10|10|是|[无损图](shots/compact-reanchor.html)|
|compact-upper|月末夹取 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/compact-upper.html)|
|compact-upper|月末夹取 · 原始起止、天数与预览|[4,10,7,false]|[4,10,7,false]|是|[无损图](shots/compact-upper.html)|
|compact-upper|月末夹取 · 画面高亮行数|1|1|是|[无损图](shots/compact-upper.html)|
|compact-upper|月末夹取 · 逐日填色|[4,5,6,7,8,9,10]|[4,5,6,7,8,9,10]|是|[无损图](shots/compact-upper.html)|
|compact-upper|月末夹取 · 逐条排期线|[4,5,6,7,8,9,10]|[4,5,6,7,8,9,10]|是|[无损图](shots/compact-upper.html)|
|compact-upper|月末夹取 · 日期选中、端点|[[4,5,6,7,8,9,10],[4,10]]|[[4,5,6,7,8,9,10],[4,10]]|是|[无损图](shots/compact-upper.html)|
|compact-upper|月末夹取 · 可见行数|1|1|是|[无损图](shots/compact-upper.html)|
|compact-upper|月末夹取 · 摘要、日期、草稿|[7,["2026-05-04","2026-05-10"],"7"]|[7,["2026-05-04","2026-05-10"],"7"]|是|[无损图](shots/compact-upper.html)|
|compact-upper|月末夹取 · 可见日期和星期|["05.04周一","05.10周日"]|["05.04周一","05.10周日"]|是|[无损图](shots/compact-upper.html)|
|compact-upper|月末夹取 · 错误状态与字段|false|false|是|[无损图](shots/compact-upper.html)|
|compact-upper|月末夹取 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-upper.html)|
|compact-upper|月末夹取 · 实际键盘焦点|31|31|是|[无损图](shots/compact-upper.html)|
|compact-key-preview|回车开始至月末预览 · 原始高亮覆盖周行数|5|5|是|[PNG](shots/compact-key-preview.png)|
|compact-key-preview|回车开始至月末预览 · 原始起止、天数与预览|[1,31,31,true]|[1,31,31,true]|是|[PNG](shots/compact-key-preview.png)|
|compact-key-preview|回车开始至月末预览 · 画面高亮行数|5|5|是|[PNG](shots/compact-key-preview.png)|
|compact-key-preview|回车开始至月末预览 · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31]|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31]|是|[PNG](shots/compact-key-preview.png)|
|compact-key-preview|回车开始至月末预览 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31]|[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31]|是|[PNG](shots/compact-key-preview.png)|
|compact-key-preview|回车开始至月末预览 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31],[1,31]]|[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31],[1,31]]|是|[PNG](shots/compact-key-preview.png)|
|compact-key-preview|回车开始至月末预览 · 可见行数|5|5|是|[PNG](shots/compact-key-preview.png)|
|compact-key-preview|回车开始至月末预览 · 摘要、日期、草稿|[31,["2026-05-01","2026-05-31"],"31"]|[31,["2026-05-01","2026-05-31"],"31"]|是|[PNG](shots/compact-key-preview.png)|
|compact-key-preview|回车开始至月末预览 · 可见日期和星期|["05.01周五","05.31周日"]|["05.01周五","05.31周日"]|是|[PNG](shots/compact-key-preview.png)|
|compact-key-preview|回车开始至月末预览 · 错误状态与字段|false|false|是|[PNG](shots/compact-key-preview.png)|
|compact-key-preview|回车开始至月末预览 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/compact-key-preview.png)|
|compact-key-preview|回车开始至月末预览 · 实际键盘焦点|31|31|是|[PNG](shots/compact-key-preview.png)|
|compact-key-escape|键盘撤销并回起点 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/compact-key-escape.html)|
|compact-key-escape|键盘撤销并回起点 · 原始起止、天数与预览|[4,10,7,false]|[4,10,7,false]|是|[无损图](shots/compact-key-escape.html)|
|compact-key-escape|键盘撤销并回起点 · 画面高亮行数|1|1|是|[无损图](shots/compact-key-escape.html)|
|compact-key-escape|键盘撤销并回起点 · 逐日填色|[4,5,6,7,8,9,10]|[4,5,6,7,8,9,10]|是|[无损图](shots/compact-key-escape.html)|
|compact-key-escape|键盘撤销并回起点 · 逐条排期线|[4,5,6,7,8,9,10]|[4,5,6,7,8,9,10]|是|[无损图](shots/compact-key-escape.html)|
|compact-key-escape|键盘撤销并回起点 · 日期选中、端点|[[4,5,6,7,8,9,10],[4,10]]|[[4,5,6,7,8,9,10],[4,10]]|是|[无损图](shots/compact-key-escape.html)|
|compact-key-escape|键盘撤销并回起点 · 可见行数|1|1|是|[无损图](shots/compact-key-escape.html)|
|compact-key-escape|键盘撤销并回起点 · 摘要、日期、草稿|[7,["2026-05-04","2026-05-10"],"7"]|[7,["2026-05-04","2026-05-10"],"7"]|是|[无损图](shots/compact-key-escape.html)|
|compact-key-escape|键盘撤销并回起点 · 可见日期和星期|["05.04周一","05.10周日"]|["05.04周一","05.10周日"]|是|[无损图](shots/compact-key-escape.html)|
|compact-key-escape|键盘撤销并回起点 · 错误状态与字段|false|false|是|[无损图](shots/compact-key-escape.html)|
|compact-key-escape|键盘撤销并回起点 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-key-escape.html)|
|compact-key-escape|键盘撤销并回起点 · 实际键盘焦点|1|1|是|[无损图](shots/compact-key-escape.html)|
|compact-key-done|空格开始并确认 · 原始高亮覆盖周行数|3|3|是|[PNG](shots/compact-key-done.png)|
|compact-key-done|空格开始并确认 · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[PNG](shots/compact-key-done.png)|
|compact-key-done|空格开始并确认 · 画面高亮行数|3|3|是|[PNG](shots/compact-key-done.png)|
|compact-key-done|空格开始并确认 · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/compact-key-done.png)|
|compact-key-done|空格开始并确认 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/compact-key-done.png)|
|compact-key-done|空格开始并确认 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[PNG](shots/compact-key-done.png)|
|compact-key-done|空格开始并确认 · 可见行数|3|3|是|[PNG](shots/compact-key-done.png)|
|compact-key-done|空格开始并确认 · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"11"]|[11,["2026-05-01","2026-05-11"],"11"]|是|[PNG](shots/compact-key-done.png)|
|compact-key-done|空格开始并确认 · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[PNG](shots/compact-key-done.png)|
|compact-key-done|空格开始并确认 · 错误状态与字段|false|false|是|[PNG](shots/compact-key-done.png)|
|compact-key-done|空格开始并确认 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/compact-key-done.png)|
|compact-key-done|空格开始并确认 · 实际键盘焦点|11|11|是|[PNG](shots/compact-key-done.png)|
|compact-resize|切换断点保留键盘焦点 · 原始高亮覆盖周行数|3|3|是|[PNG](shots/wide-key-done.png)|
|compact-resize|切换断点保留键盘焦点 · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[PNG](shots/wide-key-done.png)|
|compact-resize|切换断点保留键盘焦点 · 画面高亮行数|3|3|是|[PNG](shots/wide-key-done.png)|
|compact-resize|切换断点保留键盘焦点 · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/wide-key-done.png)|
|compact-resize|切换断点保留键盘焦点 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/wide-key-done.png)|
|compact-resize|切换断点保留键盘焦点 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[PNG](shots/wide-key-done.png)|
|compact-resize|切换断点保留键盘焦点 · 可见行数|3|3|是|[PNG](shots/wide-key-done.png)|
|compact-resize|切换断点保留键盘焦点 · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"11"]|[11,["2026-05-01","2026-05-11"],"11"]|是|[PNG](shots/wide-key-done.png)|
|compact-resize|切换断点保留键盘焦点 · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[PNG](shots/wide-key-done.png)|
|compact-resize|切换断点保留键盘焦点 · 错误状态与字段|false|false|是|[PNG](shots/wide-key-done.png)|
|compact-resize|切换断点保留键盘焦点 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/wide-key-done.png)|
|compact-resize|切换断点保留键盘焦点 · 实际键盘焦点|11|11|是|[PNG](shots/wide-key-done.png)|
|compact-leave|Tab 出网格取消预览 · 原始高亮覆盖周行数|3|3|是|[无损图](shots/compact-leave.html)|
|compact-leave|Tab 出网格取消预览 · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[无损图](shots/compact-leave.html)|
|compact-leave|Tab 出网格取消预览 · 画面高亮行数|3|3|是|[无损图](shots/compact-leave.html)|
|compact-leave|Tab 出网格取消预览 · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/compact-leave.html)|
|compact-leave|Tab 出网格取消预览 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/compact-leave.html)|
|compact-leave|Tab 出网格取消预览 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[无损图](shots/compact-leave.html)|
|compact-leave|Tab 出网格取消预览 · 可见行数|3|3|是|[无损图](shots/compact-leave.html)|
|compact-leave|Tab 出网格取消预览 · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"11"]|[11,["2026-05-01","2026-05-11"],"11"]|是|[无损图](shots/compact-leave.html)|
|compact-leave|Tab 出网格取消预览 · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[无损图](shots/compact-leave.html)|
|compact-leave|Tab 出网格取消预览 · 错误状态与字段|false|false|是|[无损图](shots/compact-leave.html)|
|compact-leave|Tab 出网格取消预览 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-leave.html)|
|compact-leave|Tab 出网格取消预览 · 实际键盘焦点|"BUTTON"|"BUTTON"|是|[无损图](shots/compact-leave.html)|
|compact-resize-draft|切回并保留输入焦点和草稿 · 原始高亮覆盖周行数|3|3|是|[无损图](shots/compact-resize-draft.html)|
|compact-resize-draft|切回并保留输入焦点和草稿 · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[无损图](shots/compact-resize-draft.html)|
|compact-resize-draft|切回并保留输入焦点和草稿 · 画面高亮行数|3|3|是|[无损图](shots/compact-resize-draft.html)|
|compact-resize-draft|切回并保留输入焦点和草稿 · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/compact-resize-draft.html)|
|compact-resize-draft|切回并保留输入焦点和草稿 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/compact-resize-draft.html)|
|compact-resize-draft|切回并保留输入焦点和草稿 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[无损图](shots/compact-resize-draft.html)|
|compact-resize-draft|切回并保留输入焦点和草稿 · 可见行数|3|3|是|[无损图](shots/compact-resize-draft.html)|
|compact-resize-draft|切回并保留输入焦点和草稿 · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"19"]|[11,["2026-05-01","2026-05-11"],"19"]|是|[无损图](shots/compact-resize-draft.html)|
|compact-resize-draft|切回并保留输入焦点和草稿 · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[无损图](shots/compact-resize-draft.html)|
|compact-resize-draft|切回并保留输入焦点和草稿 · 错误状态与字段|false|false|是|[无损图](shots/compact-resize-draft.html)|
|compact-resize-draft|切回并保留输入焦点和草稿 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-resize-draft.html)|
|compact-resize-draft|切回并保留输入焦点和草稿 · 实际键盘焦点|"INPUT"|"INPUT"|是|[无损图](shots/compact-resize-draft.html)|
|compact-guide|指南标题、关键内容和关闭焦点|["操作指南",true,"关闭指南"]|["操作指南",true,"关闭指南"]|是|[PNG](shots/compact-guide.png)|
|compact-guide|Esc 关闭指南并返回触发按钮|true|true|是|[PNG](shots/compact-guide.png)|
|compact-copy|本地剪贴板内容|"A 棚 · 2026 年 05.01 周五 至 05.11 周一，共 11 天，覆盖 3 行"|"A 棚 · 2026 年 05.01 周五 至 05.11 周一，共 11 天，覆盖 3 行"|是|[PNG](shots/compact-copy.png)|
|compact-fallback|拒绝剪贴板后可手动复制正文|"A 棚 · 2026 年 05.01 周五 至 05.11 周一，共 11 天，覆盖 3 行"|"A 棚 · 2026 年 05.01 周五 至 05.11 周一，共 11 天，覆盖 3 行"|是|[PNG](shots/compact-fallback.png)|
|compact-json-0|重复载入校验 x #0 · 原始高亮覆盖周行数|1|1|是|[PNG](shots/compact-json-0.png)|
|compact-json-0|重复载入校验 x #0 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[PNG](shots/compact-json-0.png)|
|compact-json-0|重复载入校验 x #0 · 画面高亮行数|1|1|是|[PNG](shots/compact-json-0.png)|
|compact-json-0|重复载入校验 x #0 · 逐日填色|[1,2,3]|[1,2,3]|是|[PNG](shots/compact-json-0.png)|
|compact-json-0|重复载入校验 x #0 · 逐条排期线|[1,2,3]|[1,2,3]|是|[PNG](shots/compact-json-0.png)|
|compact-json-0|重复载入校验 x #0 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[PNG](shots/compact-json-0.png)|
|compact-json-0|重复载入校验 x #0 · 可见行数|1|1|是|[PNG](shots/compact-json-0.png)|
|compact-json-0|重复载入校验 x #0 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[PNG](shots/compact-json-0.png)|
|compact-json-0|重复载入校验 x #0 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[PNG](shots/compact-json-0.png)|
|compact-json-0|重复载入校验 x #0 · 错误状态与字段|false|false|是|[PNG](shots/compact-json-0.png)|
|compact-json-0|重复载入校验 x #0 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/compact-json-0.png)|
|compact-json-0|错误路径|[false,"x"]|[false,"x"]|是|[PNG](shots/compact-json-0.png)|
|compact-json-1|重复载入校验 x #1 · 原始高亮覆盖周行数|1|1|是|[PNG](shots/compact-json-0.png)|
|compact-json-1|重复载入校验 x #1 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[PNG](shots/compact-json-0.png)|
|compact-json-1|重复载入校验 x #1 · 画面高亮行数|1|1|是|[PNG](shots/compact-json-0.png)|
|compact-json-1|重复载入校验 x #1 · 逐日填色|[1,2,3]|[1,2,3]|是|[PNG](shots/compact-json-0.png)|
|compact-json-1|重复载入校验 x #1 · 逐条排期线|[1,2,3]|[1,2,3]|是|[PNG](shots/compact-json-0.png)|
|compact-json-1|重复载入校验 x #1 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[PNG](shots/compact-json-0.png)|
|compact-json-1|重复载入校验 x #1 · 可见行数|1|1|是|[PNG](shots/compact-json-0.png)|
|compact-json-1|重复载入校验 x #1 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[PNG](shots/compact-json-0.png)|
|compact-json-1|重复载入校验 x #1 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[PNG](shots/compact-json-0.png)|
|compact-json-1|重复载入校验 x #1 · 错误状态与字段|false|false|是|[PNG](shots/compact-json-0.png)|
|compact-json-1|重复载入校验 x #1 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/compact-json-0.png)|
|compact-json-1|错误路径|[false,"x"]|[false,"x"]|是|[PNG](shots/compact-json-0.png)|
|compact-json-2|重复载入校验 x #2 · 原始高亮覆盖周行数|1|1|是|[PNG](shots/compact-json-0.png)|
|compact-json-2|重复载入校验 x #2 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[PNG](shots/compact-json-0.png)|
|compact-json-2|重复载入校验 x #2 · 画面高亮行数|1|1|是|[PNG](shots/compact-json-0.png)|
|compact-json-2|重复载入校验 x #2 · 逐日填色|[1,2,3]|[1,2,3]|是|[PNG](shots/compact-json-0.png)|
|compact-json-2|重复载入校验 x #2 · 逐条排期线|[1,2,3]|[1,2,3]|是|[PNG](shots/compact-json-0.png)|
|compact-json-2|重复载入校验 x #2 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[PNG](shots/compact-json-0.png)|
|compact-json-2|重复载入校验 x #2 · 可见行数|1|1|是|[PNG](shots/compact-json-0.png)|
|compact-json-2|重复载入校验 x #2 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[PNG](shots/compact-json-0.png)|
|compact-json-2|重复载入校验 x #2 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[PNG](shots/compact-json-0.png)|
|compact-json-2|重复载入校验 x #2 · 错误状态与字段|false|false|是|[PNG](shots/compact-json-0.png)|
|compact-json-2|重复载入校验 x #2 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/compact-json-0.png)|
|compact-json-2|错误路径|[false,"x"]|[false,"x"]|是|[PNG](shots/compact-json-0.png)|
|compact-json-3|重复载入校验 x #3 · 原始高亮覆盖周行数|1|1|是|[PNG](shots/compact-json-0.png)|
|compact-json-3|重复载入校验 x #3 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[PNG](shots/compact-json-0.png)|
|compact-json-3|重复载入校验 x #3 · 画面高亮行数|1|1|是|[PNG](shots/compact-json-0.png)|
|compact-json-3|重复载入校验 x #3 · 逐日填色|[1,2,3]|[1,2,3]|是|[PNG](shots/compact-json-0.png)|
|compact-json-3|重复载入校验 x #3 · 逐条排期线|[1,2,3]|[1,2,3]|是|[PNG](shots/compact-json-0.png)|
|compact-json-3|重复载入校验 x #3 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[PNG](shots/compact-json-0.png)|
|compact-json-3|重复载入校验 x #3 · 可见行数|1|1|是|[PNG](shots/compact-json-0.png)|
|compact-json-3|重复载入校验 x #3 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[PNG](shots/compact-json-0.png)|
|compact-json-3|重复载入校验 x #3 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[PNG](shots/compact-json-0.png)|
|compact-json-3|重复载入校验 x #3 · 错误状态与字段|false|false|是|[PNG](shots/compact-json-0.png)|
|compact-json-3|重复载入校验 x #3 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/compact-json-0.png)|
|compact-json-3|错误路径|[false,"x"]|[false,"x"]|是|[PNG](shots/compact-json-0.png)|
|compact-json-4|重复载入校验 x #4 · 原始高亮覆盖周行数|1|1|是|[PNG](shots/compact-json-0.png)|
|compact-json-4|重复载入校验 x #4 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[PNG](shots/compact-json-0.png)|
|compact-json-4|重复载入校验 x #4 · 画面高亮行数|1|1|是|[PNG](shots/compact-json-0.png)|
|compact-json-4|重复载入校验 x #4 · 逐日填色|[1,2,3]|[1,2,3]|是|[PNG](shots/compact-json-0.png)|
|compact-json-4|重复载入校验 x #4 · 逐条排期线|[1,2,3]|[1,2,3]|是|[PNG](shots/compact-json-0.png)|
|compact-json-4|重复载入校验 x #4 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[PNG](shots/compact-json-0.png)|
|compact-json-4|重复载入校验 x #4 · 可见行数|1|1|是|[PNG](shots/compact-json-0.png)|
|compact-json-4|重复载入校验 x #4 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[PNG](shots/compact-json-0.png)|
|compact-json-4|重复载入校验 x #4 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[PNG](shots/compact-json-0.png)|
|compact-json-4|重复载入校验 x #4 · 错误状态与字段|false|false|是|[PNG](shots/compact-json-0.png)|
|compact-json-4|重复载入校验 x #4 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/compact-json-0.png)|
|compact-json-4|错误路径|[false,"x"]|[false,"x"]|是|[PNG](shots/compact-json-0.png)|
|compact-json-5|重复载入校验 x #5 · 原始高亮覆盖周行数|1|1|是|[PNG](shots/compact-json-0.png)|
|compact-json-5|重复载入校验 x #5 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[PNG](shots/compact-json-0.png)|
|compact-json-5|重复载入校验 x #5 · 画面高亮行数|1|1|是|[PNG](shots/compact-json-0.png)|
|compact-json-5|重复载入校验 x #5 · 逐日填色|[1,2,3]|[1,2,3]|是|[PNG](shots/compact-json-0.png)|
|compact-json-5|重复载入校验 x #5 · 逐条排期线|[1,2,3]|[1,2,3]|是|[PNG](shots/compact-json-0.png)|
|compact-json-5|重复载入校验 x #5 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[PNG](shots/compact-json-0.png)|
|compact-json-5|重复载入校验 x #5 · 可见行数|1|1|是|[PNG](shots/compact-json-0.png)|
|compact-json-5|重复载入校验 x #5 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[PNG](shots/compact-json-0.png)|
|compact-json-5|重复载入校验 x #5 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[PNG](shots/compact-json-0.png)|
|compact-json-5|重复载入校验 x #5 · 错误状态与字段|false|false|是|[PNG](shots/compact-json-0.png)|
|compact-json-5|重复载入校验 x #5 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/compact-json-0.png)|
|compact-json-5|错误路径|[false,"x"]|[false,"x"]|是|[PNG](shots/compact-json-0.png)|
|compact-json-6|重复载入校验 start #6 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/compact-json-6.html)|
|compact-json-6|重复载入校验 start #6 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[无损图](shots/compact-json-6.html)|
|compact-json-6|重复载入校验 start #6 · 画面高亮行数|1|1|是|[无损图](shots/compact-json-6.html)|
|compact-json-6|重复载入校验 start #6 · 逐日填色|[1,2,3]|[1,2,3]|是|[无损图](shots/compact-json-6.html)|
|compact-json-6|重复载入校验 start #6 · 逐条排期线|[1,2,3]|[1,2,3]|是|[无损图](shots/compact-json-6.html)|
|compact-json-6|重复载入校验 start #6 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[无损图](shots/compact-json-6.html)|
|compact-json-6|重复载入校验 start #6 · 可见行数|1|1|是|[无损图](shots/compact-json-6.html)|
|compact-json-6|重复载入校验 start #6 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[无损图](shots/compact-json-6.html)|
|compact-json-6|重复载入校验 start #6 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[无损图](shots/compact-json-6.html)|
|compact-json-6|重复载入校验 start #6 · 错误状态与字段|false|false|是|[无损图](shots/compact-json-6.html)|
|compact-json-6|重复载入校验 start #6 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-json-6.html)|
|compact-json-6|错误路径|[false,"start"]|[false,"start"]|是|[无损图](shots/compact-json-6.html)|
|compact-json-7|重复载入校验 start #7 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/compact-json-6.html)|
|compact-json-7|重复载入校验 start #7 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[无损图](shots/compact-json-6.html)|
|compact-json-7|重复载入校验 start #7 · 画面高亮行数|1|1|是|[无损图](shots/compact-json-6.html)|
|compact-json-7|重复载入校验 start #7 · 逐日填色|[1,2,3]|[1,2,3]|是|[无损图](shots/compact-json-6.html)|
|compact-json-7|重复载入校验 start #7 · 逐条排期线|[1,2,3]|[1,2,3]|是|[无损图](shots/compact-json-6.html)|
|compact-json-7|重复载入校验 start #7 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[无损图](shots/compact-json-6.html)|
|compact-json-7|重复载入校验 start #7 · 可见行数|1|1|是|[无损图](shots/compact-json-6.html)|
|compact-json-7|重复载入校验 start #7 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[无损图](shots/compact-json-6.html)|
|compact-json-7|重复载入校验 start #7 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[无损图](shots/compact-json-6.html)|
|compact-json-7|重复载入校验 start #7 · 错误状态与字段|false|false|是|[无损图](shots/compact-json-6.html)|
|compact-json-7|重复载入校验 start #7 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-json-6.html)|
|compact-json-7|错误路径|[false,"start"]|[false,"start"]|是|[无损图](shots/compact-json-6.html)|
|compact-json-8|重复载入校验 weekStart #8 · 原始高亮覆盖周行数|1|1|是|[PNG](shots/compact-json-8.png)|
|compact-json-8|重复载入校验 weekStart #8 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[PNG](shots/compact-json-8.png)|
|compact-json-8|重复载入校验 weekStart #8 · 画面高亮行数|1|1|是|[PNG](shots/compact-json-8.png)|
|compact-json-8|重复载入校验 weekStart #8 · 逐日填色|[1,2,3]|[1,2,3]|是|[PNG](shots/compact-json-8.png)|
|compact-json-8|重复载入校验 weekStart #8 · 逐条排期线|[1,2,3]|[1,2,3]|是|[PNG](shots/compact-json-8.png)|
|compact-json-8|重复载入校验 weekStart #8 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[PNG](shots/compact-json-8.png)|
|compact-json-8|重复载入校验 weekStart #8 · 可见行数|1|1|是|[PNG](shots/compact-json-8.png)|
|compact-json-8|重复载入校验 weekStart #8 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[PNG](shots/compact-json-8.png)|
|compact-json-8|重复载入校验 weekStart #8 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[PNG](shots/compact-json-8.png)|
|compact-json-8|重复载入校验 weekStart #8 · 错误状态与字段|false|false|是|[PNG](shots/compact-json-8.png)|
|compact-json-8|重复载入校验 weekStart #8 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/compact-json-8.png)|
|compact-json-8|错误路径|[false,"weekStart"]|[false,"weekStart"]|是|[PNG](shots/compact-json-8.png)|
|compact-json-9|重复载入校验 month #9 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/compact-json-9.html)|
|compact-json-9|重复载入校验 month #9 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[无损图](shots/compact-json-9.html)|
|compact-json-9|重复载入校验 month #9 · 画面高亮行数|1|1|是|[无损图](shots/compact-json-9.html)|
|compact-json-9|重复载入校验 month #9 · 逐日填色|[1,2,3]|[1,2,3]|是|[无损图](shots/compact-json-9.html)|
|compact-json-9|重复载入校验 month #9 · 逐条排期线|[1,2,3]|[1,2,3]|是|[无损图](shots/compact-json-9.html)|
|compact-json-9|重复载入校验 month #9 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[无损图](shots/compact-json-9.html)|
|compact-json-9|重复载入校验 month #9 · 可见行数|1|1|是|[无损图](shots/compact-json-9.html)|
|compact-json-9|重复载入校验 month #9 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[无损图](shots/compact-json-9.html)|
|compact-json-9|重复载入校验 month #9 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[无损图](shots/compact-json-9.html)|
|compact-json-9|重复载入校验 month #9 · 错误状态与字段|false|false|是|[无损图](shots/compact-json-9.html)|
|compact-json-9|重复载入校验 month #9 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-json-9.html)|
|compact-json-9|错误路径|[false,"month"]|[false,"month"]|是|[无损图](shots/compact-json-9.html)|
|compact-json-10|重复载入校验 comparison #10 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/compact-json-10.html)|
|compact-json-10|重复载入校验 comparison #10 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[无损图](shots/compact-json-10.html)|
|compact-json-10|重复载入校验 comparison #10 · 画面高亮行数|1|1|是|[无损图](shots/compact-json-10.html)|
|compact-json-10|重复载入校验 comparison #10 · 逐日填色|[1,2,3]|[1,2,3]|是|[无损图](shots/compact-json-10.html)|
|compact-json-10|重复载入校验 comparison #10 · 逐条排期线|[1,2,3]|[1,2,3]|是|[无损图](shots/compact-json-10.html)|
|compact-json-10|重复载入校验 comparison #10 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[无损图](shots/compact-json-10.html)|
|compact-json-10|重复载入校验 comparison #10 · 可见行数|1|1|是|[无损图](shots/compact-json-10.html)|
|compact-json-10|重复载入校验 comparison #10 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[无损图](shots/compact-json-10.html)|
|compact-json-10|重复载入校验 comparison #10 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[无损图](shots/compact-json-10.html)|
|compact-json-10|重复载入校验 comparison #10 · 错误状态与字段|false|false|是|[无损图](shots/compact-json-10.html)|
|compact-json-10|重复载入校验 comparison #10 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-json-10.html)|
|compact-json-10|错误路径|[false,"comparison"]|[false,"comparison"]|是|[无损图](shots/compact-json-10.html)|
|compact-json-11|重复载入校验 comparison.start #11 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/compact-json-11.html)|
|compact-json-11|重复载入校验 comparison.start #11 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[无损图](shots/compact-json-11.html)|
|compact-json-11|重复载入校验 comparison.start #11 · 画面高亮行数|1|1|是|[无损图](shots/compact-json-11.html)|
|compact-json-11|重复载入校验 comparison.start #11 · 逐日填色|[1,2,3]|[1,2,3]|是|[无损图](shots/compact-json-11.html)|
|compact-json-11|重复载入校验 comparison.start #11 · 逐条排期线|[1,2,3]|[1,2,3]|是|[无损图](shots/compact-json-11.html)|
|compact-json-11|重复载入校验 comparison.start #11 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[无损图](shots/compact-json-11.html)|
|compact-json-11|重复载入校验 comparison.start #11 · 可见行数|1|1|是|[无损图](shots/compact-json-11.html)|
|compact-json-11|重复载入校验 comparison.start #11 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[无损图](shots/compact-json-11.html)|
|compact-json-11|重复载入校验 comparison.start #11 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[无损图](shots/compact-json-11.html)|
|compact-json-11|重复载入校验 comparison.start #11 · 错误状态与字段|false|false|是|[无损图](shots/compact-json-11.html)|
|compact-json-11|重复载入校验 comparison.start #11 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-json-11.html)|
|compact-json-11|错误路径|[false,"comparison.start"]|[false,"comparison.start"]|是|[无损图](shots/compact-json-11.html)|
|compact-json-12|重复载入校验 comparison.x #12 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/compact-json-12.html)|
|compact-json-12|重复载入校验 comparison.x #12 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[无损图](shots/compact-json-12.html)|
|compact-json-12|重复载入校验 comparison.x #12 · 画面高亮行数|1|1|是|[无损图](shots/compact-json-12.html)|
|compact-json-12|重复载入校验 comparison.x #12 · 逐日填色|[1,2,3]|[1,2,3]|是|[无损图](shots/compact-json-12.html)|
|compact-json-12|重复载入校验 comparison.x #12 · 逐条排期线|[1,2,3]|[1,2,3]|是|[无损图](shots/compact-json-12.html)|
|compact-json-12|重复载入校验 comparison.x #12 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[无损图](shots/compact-json-12.html)|
|compact-json-12|重复载入校验 comparison.x #12 · 可见行数|1|1|是|[无损图](shots/compact-json-12.html)|
|compact-json-12|重复载入校验 comparison.x #12 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[无损图](shots/compact-json-12.html)|
|compact-json-12|重复载入校验 comparison.x #12 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[无损图](shots/compact-json-12.html)|
|compact-json-12|重复载入校验 comparison.x #12 · 错误状态与字段|false|false|是|[无损图](shots/compact-json-12.html)|
|compact-json-12|重复载入校验 comparison.x #12 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-json-12.html)|
|compact-json-12|错误路径|[false,"comparison.x"]|[false,"comparison.x"]|是|[无损图](shots/compact-json-12.html)|
|compact-json-13|重复载入校验 case.json #13 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/compact-json-13.html)|
|compact-json-13|重复载入校验 case.json #13 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[无损图](shots/compact-json-13.html)|
|compact-json-13|重复载入校验 case.json #13 · 画面高亮行数|1|1|是|[无损图](shots/compact-json-13.html)|
|compact-json-13|重复载入校验 case.json #13 · 逐日填色|[1,2,3]|[1,2,3]|是|[无损图](shots/compact-json-13.html)|
|compact-json-13|重复载入校验 case.json #13 · 逐条排期线|[1,2,3]|[1,2,3]|是|[无损图](shots/compact-json-13.html)|
|compact-json-13|重复载入校验 case.json #13 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[无损图](shots/compact-json-13.html)|
|compact-json-13|重复载入校验 case.json #13 · 可见行数|1|1|是|[无损图](shots/compact-json-13.html)|
|compact-json-13|重复载入校验 case.json #13 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[无损图](shots/compact-json-13.html)|
|compact-json-13|重复载入校验 case.json #13 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[无损图](shots/compact-json-13.html)|
|compact-json-13|重复载入校验 case.json #13 · 错误状态与字段|false|false|是|[无损图](shots/compact-json-13.html)|
|compact-json-13|重复载入校验 case.json #13 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-json-13.html)|
|compact-json-13|错误路径|[false,"case.json"]|[false,"case.json"]|是|[无损图](shots/compact-json-13.html)|
|compact-reload|有效配置替换全部初值 · 原始高亮覆盖周行数|2|2|是|[无损图](shots/compact-reload.html)|
|compact-reload|有效配置替换全部初值 · 原始起止、天数与预览|[9,17,9,false]|[9,17,9,false]|是|[无损图](shots/compact-reload.html)|
|compact-reload|有效配置替换全部初值 · 画面高亮行数|2|2|是|[无损图](shots/compact-reload.html)|
|compact-reload|有效配置替换全部初值 · 逐日填色|[9,10,11,12,13,14,15,16,17]|[9,10,11,12,13,14,15,16,17]|是|[无损图](shots/compact-reload.html)|
|compact-reload|有效配置替换全部初值 · 逐条排期线|[9,10,11,12,13,14,15,16,17]|[9,10,11,12,13,14,15,16,17]|是|[无损图](shots/compact-reload.html)|
|compact-reload|有效配置替换全部初值 · 日期选中、端点|[[9,10,11,12,13,14,15,16,17],[9,17]]|[[9,10,11,12,13,14,15,16,17],[9,17]]|是|[无损图](shots/compact-reload.html)|
|compact-reload|有效配置替换全部初值 · 可见行数|2|2|是|[无损图](shots/compact-reload.html)|
|compact-reload|有效配置替换全部初值 · 摘要、日期、草稿|[9,["2026-05-09","2026-05-17"],"9"]|[9,["2026-05-09","2026-05-17"],"9"]|是|[无损图](shots/compact-reload.html)|
|compact-reload|有效配置替换全部初值 · 可见日期和星期|["05.09周六","05.17周日"]|["05.09周六","05.17周日"]|是|[无损图](shots/compact-reload.html)|
|compact-reload|有效配置替换全部初值 · 错误状态与字段|false|false|是|[无损图](shots/compact-reload.html)|
|compact-reload|有效配置替换全部初值 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-reload.html)|
|compact-missing|缺少 x 初装拒绝且命名字段|[0,true]|[0,true]|是|[PNG](shots/compact-missing.png)|
|compact-lab|隔离实例 Shift 下移 · 原始高亮覆盖周行数|2|2|是|[PNG](shots/compact-lab.png)|
|compact-lab|隔离实例 Shift 下移 · 原始起止、天数与预览|[1,8,8,false]|[1,8,8,false]|是|[PNG](shots/compact-lab.png)|
|compact-lab|隔离实例 Shift 下移 · 画面高亮行数|2|2|是|[PNG](shots/compact-lab.png)|
|compact-lab|隔离实例 Shift 下移 · 逐日填色|[1,2,3,4,5,6,7,8]|[1,2,3,4,5,6,7,8]|是|[PNG](shots/compact-lab.png)|
|compact-lab|隔离实例 Shift 下移 · 逐条排期线|[1,2,3,4,5,6,7,8]|[1,2,3,4,5,6,7,8]|是|[PNG](shots/compact-lab.png)|
|compact-lab|隔离实例 Shift 下移 · 日期选中、端点|[[1,2,3,4,5,6,7,8],[1,8]]|[[1,2,3,4,5,6,7,8],[1,8]]|是|[PNG](shots/compact-lab.png)|
|compact-lab|隔离实例 Shift 下移 · 可见行数|2|2|是|[PNG](shots/compact-lab.png)|
|compact-lab|隔离实例 Shift 下移 · 摘要、日期、草稿|[8,["2026-05-01","2026-05-08"],"8"]|[8,["2026-05-01","2026-05-08"],"8"]|是|[PNG](shots/compact-lab.png)|
|compact-lab|隔离实例 Shift 下移 · 可见日期和星期|["05.01周五","05.08周五"]|["05.01周五","05.08周五"]|是|[PNG](shots/compact-lab.png)|
|compact-lab|隔离实例 Shift 下移 · 错误状态与字段|false|false|是|[PNG](shots/compact-lab.png)|
|compact-lab|隔离实例 Shift 下移 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/compact-lab.png)|
|compact-lab|隔离实例 Shift 下移 · 实际键盘焦点|8|8|是|[PNG](shots/compact-lab.png)|
|compact-lab|只有一个实例|1|1|是|[PNG](shots/compact-lab.png)|
|compact-lab-error|隔离实例拒绝空串 · 原始高亮覆盖周行数|2|2|是|[无损图](shots/compact-lab-error.html)|
|compact-lab-error|隔离实例拒绝空串 · 原始起止、天数与预览|[1,8,8,false]|[1,8,8,false]|是|[无损图](shots/compact-lab-error.html)|
|compact-lab-error|隔离实例拒绝空串 · 画面高亮行数|2|2|是|[无损图](shots/compact-lab-error.html)|
|compact-lab-error|隔离实例拒绝空串 · 逐日填色|[1,2,3,4,5,6,7,8]|[1,2,3,4,5,6,7,8]|是|[无损图](shots/compact-lab-error.html)|
|compact-lab-error|隔离实例拒绝空串 · 逐条排期线|[1,2,3,4,5,6,7,8]|[1,2,3,4,5,6,7,8]|是|[无损图](shots/compact-lab-error.html)|
|compact-lab-error|隔离实例拒绝空串 · 日期选中、端点|[[1,2,3,4,5,6,7,8],[1,8]]|[[1,2,3,4,5,6,7,8],[1,8]]|是|[无损图](shots/compact-lab-error.html)|
|compact-lab-error|隔离实例拒绝空串 · 可见行数|2|2|是|[无损图](shots/compact-lab-error.html)|
|compact-lab-error|隔离实例拒绝空串 · 摘要、日期、草稿|[8,["2026-05-01","2026-05-08"],""]|[8,["2026-05-01","2026-05-08"],""]|是|[无损图](shots/compact-lab-error.html)|
|compact-lab-error|隔离实例拒绝空串 · 可见日期和星期|["05.01周五","05.08周五"]|["05.01周五","05.08周五"]|是|[无损图](shots/compact-lab-error.html)|
|compact-lab-error|隔离实例拒绝空串 · 错误状态与字段|true|true|是|[无损图](shots/compact-lab-error.html)|
|compact-lab-error|隔离实例拒绝空串 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-lab-error.html)|
|compact-lab-reset|隔离实例恢复 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/compact-lab-reset.html)|
|compact-lab-reset|隔离实例恢复 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[无损图](shots/compact-lab-reset.html)|
|compact-lab-reset|隔离实例恢复 · 画面高亮行数|1|1|是|[无损图](shots/compact-lab-reset.html)|
|compact-lab-reset|隔离实例恢复 · 逐日填色|[1,2,3]|[1,2,3]|是|[无损图](shots/compact-lab-reset.html)|
|compact-lab-reset|隔离实例恢复 · 逐条排期线|[1,2,3]|[1,2,3]|是|[无损图](shots/compact-lab-reset.html)|
|compact-lab-reset|隔离实例恢复 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[无损图](shots/compact-lab-reset.html)|
|compact-lab-reset|隔离实例恢复 · 可见行数|1|1|是|[无损图](shots/compact-lab-reset.html)|
|compact-lab-reset|隔离实例恢复 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[无损图](shots/compact-lab-reset.html)|
|compact-lab-reset|隔离实例恢复 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[无损图](shots/compact-lab-reset.html)|
|compact-lab-reset|隔离实例恢复 · 错误状态与字段|false|false|是|[无损图](shots/compact-lab-reset.html)|
|compact-lab-reset|隔离实例恢复 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-lab-reset.html)|
|compact-pair|双棚初值 · 原始高亮覆盖周行数|2|2|是|[PNG](shots/compact-pair.png)|
|compact-pair|双棚初值 · 原始起止、天数与预览|[14,20,7,false]|[14,20,7,false]|是|[PNG](shots/compact-pair.png)|
|compact-pair|双棚初值 · 画面高亮行数|2|2|是|[PNG](shots/compact-pair.png)|
|compact-pair|双棚初值 · 逐日填色|[14,15,16,17,18,19,20]|[14,15,16,17,18,19,20]|是|[PNG](shots/compact-pair.png)|
|compact-pair|双棚初值 · 逐条排期线|[14,15,16,17,18,19,20]|[14,15,16,17,18,19,20]|是|[PNG](shots/compact-pair.png)|
|compact-pair|双棚初值 · 日期选中、端点|[[14,15,16,17,18,19,20],[14,20]]|[[14,15,16,17,18,19,20],[14,20]]|是|[PNG](shots/compact-pair.png)|
|compact-pair|双棚初值 · 可见行数|2|2|是|[PNG](shots/compact-pair.png)|
|compact-pair|双棚初值 · 摘要、日期、草稿|[7,["2026-05-14","2026-05-20"],"7"]|[7,["2026-05-14","2026-05-20"],"7"]|是|[PNG](shots/compact-pair.png)|
|compact-pair|双棚初值 · 可见日期和星期|["05.14周四","05.20周三"]|["05.14周四","05.20周三"]|是|[PNG](shots/compact-pair.png)|
|compact-pair|双棚初值 · 错误状态与字段|false|false|是|[PNG](shots/compact-pair.png)|
|compact-pair|双棚初值 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/compact-pair.png)|
|compact-pair-a|A 棚变更成功 · 原始高亮覆盖周行数|3|3|是|[PNG](shots/compact-pair-a.png)|
|compact-pair-a|A 棚变更成功 · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[PNG](shots/compact-pair-a.png)|
|compact-pair-a|A 棚变更成功 · 画面高亮行数|3|3|是|[PNG](shots/compact-pair-a.png)|
|compact-pair-a|A 棚变更成功 · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/compact-pair-a.png)|
|compact-pair-a|A 棚变更成功 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/compact-pair-a.png)|
|compact-pair-a|A 棚变更成功 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[PNG](shots/compact-pair-a.png)|
|compact-pair-a|A 棚变更成功 · 可见行数|3|3|是|[PNG](shots/compact-pair-a.png)|
|compact-pair-a|A 棚变更成功 · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"11"]|[11,["2026-05-01","2026-05-11"],"11"]|是|[PNG](shots/compact-pair-a.png)|
|compact-pair-a|A 棚变更成功 · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[PNG](shots/compact-pair-a.png)|
|compact-pair-a|A 棚变更成功 · 错误状态与字段|false|false|是|[PNG](shots/compact-pair-a.png)|
|compact-pair-a|A 棚变更成功 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/compact-pair-a.png)|
|compact-pair-b|B 棚错误独立 · 原始高亮覆盖周行数|2|2|是|[PNG](shots/compact-pair-a.png)|
|compact-pair-b|B 棚错误独立 · 原始起止、天数与预览|[14,20,7,false]|[14,20,7,false]|是|[PNG](shots/compact-pair-a.png)|
|compact-pair-b|B 棚错误独立 · 画面高亮行数|2|2|是|[PNG](shots/compact-pair-a.png)|
|compact-pair-b|B 棚错误独立 · 逐日填色|[14,15,16,17,18,19,20]|[14,15,16,17,18,19,20]|是|[PNG](shots/compact-pair-a.png)|
|compact-pair-b|B 棚错误独立 · 逐条排期线|[14,15,16,17,18,19,20]|[14,15,16,17,18,19,20]|是|[PNG](shots/compact-pair-a.png)|
|compact-pair-b|B 棚错误独立 · 日期选中、端点|[[14,15,16,17,18,19,20],[14,20]]|[[14,15,16,17,18,19,20],[14,20]]|是|[PNG](shots/compact-pair-a.png)|
|compact-pair-b|B 棚错误独立 · 可见行数|2|2|是|[PNG](shots/compact-pair-a.png)|
|compact-pair-b|B 棚错误独立 · 摘要、日期、草稿|[7,["2026-05-14","2026-05-20"],""]|[7,["2026-05-14","2026-05-20"],""]|是|[PNG](shots/compact-pair-a.png)|
|compact-pair-b|B 棚错误独立 · 可见日期和星期|["05.14周四","05.20周三"]|["05.14周四","05.20周三"]|是|[PNG](shots/compact-pair-a.png)|
|compact-pair-b|B 棚错误独立 · 错误状态与字段|true|true|是|[PNG](shots/compact-pair-a.png)|
|compact-pair-b|B 棚错误独立 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/compact-pair-a.png)|
|compact-pair-key|B 棚按键只影响自身 · 原始高亮覆盖周行数|2|2|是|[PNG](shots/compact-pair-key.png)|
|compact-pair-key|B 棚按键只影响自身 · 原始起止、天数与预览|[14,21,8,false]|[14,21,8,false]|是|[PNG](shots/compact-pair-key.png)|
|compact-pair-key|B 棚按键只影响自身 · 画面高亮行数|2|2|是|[PNG](shots/compact-pair-key.png)|
|compact-pair-key|B 棚按键只影响自身 · 逐日填色|[14,15,16,17,18,19,20,21]|[14,15,16,17,18,19,20,21]|是|[PNG](shots/compact-pair-key.png)|
|compact-pair-key|B 棚按键只影响自身 · 逐条排期线|[14,15,16,17,18,19,20,21]|[14,15,16,17,18,19,20,21]|是|[PNG](shots/compact-pair-key.png)|
|compact-pair-key|B 棚按键只影响自身 · 日期选中、端点|[[14,15,16,17,18,19,20,21],[14,21]]|[[14,15,16,17,18,19,20,21],[14,21]]|是|[PNG](shots/compact-pair-key.png)|
|compact-pair-key|B 棚按键只影响自身 · 可见行数|2|2|是|[PNG](shots/compact-pair-key.png)|
|compact-pair-key|B 棚按键只影响自身 · 摘要、日期、草稿|[8,["2026-05-14","2026-05-21"],"8"]|[8,["2026-05-14","2026-05-21"],"8"]|是|[PNG](shots/compact-pair-key.png)|
|compact-pair-key|B 棚按键只影响自身 · 可见日期和星期|["05.14周四","05.21周四"]|["05.14周四","05.21周四"]|是|[PNG](shots/compact-pair-key.png)|
|compact-pair-key|B 棚按键只影响自身 · 错误状态与字段|false|false|是|[PNG](shots/compact-pair-key.png)|
|compact-pair-key|B 棚按键只影响自身 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/compact-pair-key.png)|
|compact-pair-key|B 棚按键只影响自身 · 实际键盘焦点|21|21|是|[PNG](shots/compact-pair-key.png)|
|compact-pair-reset|A 棚重置，不重置 B 棚 · 原始高亮覆盖周行数|2|2|是|[无损图](shots/compact-pair-reset.html)|
|compact-pair-reset|A 棚重置，不重置 B 棚 · 原始起止、天数与预览|[14,21,8,false]|[14,21,8,false]|是|[无损图](shots/compact-pair-reset.html)|
|compact-pair-reset|A 棚重置，不重置 B 棚 · 画面高亮行数|2|2|是|[无损图](shots/compact-pair-reset.html)|
|compact-pair-reset|A 棚重置，不重置 B 棚 · 逐日填色|[14,15,16,17,18,19,20,21]|[14,15,16,17,18,19,20,21]|是|[无损图](shots/compact-pair-reset.html)|
|compact-pair-reset|A 棚重置，不重置 B 棚 · 逐条排期线|[14,15,16,17,18,19,20,21]|[14,15,16,17,18,19,20,21]|是|[无损图](shots/compact-pair-reset.html)|
|compact-pair-reset|A 棚重置，不重置 B 棚 · 日期选中、端点|[[14,15,16,17,18,19,20,21],[14,21]]|[[14,15,16,17,18,19,20,21],[14,21]]|是|[无损图](shots/compact-pair-reset.html)|
|compact-pair-reset|A 棚重置，不重置 B 棚 · 可见行数|2|2|是|[无损图](shots/compact-pair-reset.html)|
|compact-pair-reset|A 棚重置，不重置 B 棚 · 摘要、日期、草稿|[8,["2026-05-14","2026-05-21"],"8"]|[8,["2026-05-14","2026-05-21"],"8"]|是|[无损图](shots/compact-pair-reset.html)|
|compact-pair-reset|A 棚重置，不重置 B 棚 · 可见日期和星期|["05.14周四","05.21周四"]|["05.14周四","05.21周四"]|是|[无损图](shots/compact-pair-reset.html)|
|compact-pair-reset|A 棚重置，不重置 B 棚 · 错误状态与字段|false|false|是|[无损图](shots/compact-pair-reset.html)|
|compact-pair-reset|A 棚重置，不重置 B 棚 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-pair-reset.html)|
|compact-pair-b-reset|B 棚回独立初值 · 原始高亮覆盖周行数|2|2|是|[无损图](shots/compact-pair-b-reset.html)|
|compact-pair-b-reset|B 棚回独立初值 · 原始起止、天数与预览|[14,20,7,false]|[14,20,7,false]|是|[无损图](shots/compact-pair-b-reset.html)|
|compact-pair-b-reset|B 棚回独立初值 · 画面高亮行数|2|2|是|[无损图](shots/compact-pair-b-reset.html)|
|compact-pair-b-reset|B 棚回独立初值 · 逐日填色|[14,15,16,17,18,19,20]|[14,15,16,17,18,19,20]|是|[无损图](shots/compact-pair-b-reset.html)|
|compact-pair-b-reset|B 棚回独立初值 · 逐条排期线|[14,15,16,17,18,19,20]|[14,15,16,17,18,19,20]|是|[无损图](shots/compact-pair-b-reset.html)|
|compact-pair-b-reset|B 棚回独立初值 · 日期选中、端点|[[14,15,16,17,18,19,20],[14,20]]|[[14,15,16,17,18,19,20],[14,20]]|是|[无损图](shots/compact-pair-b-reset.html)|
|compact-pair-b-reset|B 棚回独立初值 · 可见行数|2|2|是|[无损图](shots/compact-pair-b-reset.html)|
|compact-pair-b-reset|B 棚回独立初值 · 摘要、日期、草稿|[7,["2026-05-14","2026-05-20"],"7"]|[7,["2026-05-14","2026-05-20"],"7"]|是|[无损图](shots/compact-pair-b-reset.html)|
|compact-pair-b-reset|B 棚回独立初值 · 可见日期和星期|["05.14周四","05.20周三"]|["05.14周四","05.20周三"]|是|[无损图](shots/compact-pair-b-reset.html)|
|compact-pair-b-reset|B 棚回独立初值 · 错误状态与字段|false|false|是|[无损图](shots/compact-pair-b-reset.html)|
|compact-pair-b-reset|B 棚回独立初值 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-pair-b-reset.html)|
|compact-pair-a-reset|A 棚仍为自身初值 · 原始高亮覆盖周行数|1|1|是|[无损图](shots/compact-pair-b-reset.html)|
|compact-pair-a-reset|A 棚仍为自身初值 · 原始起止、天数与预览|[1,3,3,false]|[1,3,3,false]|是|[无损图](shots/compact-pair-b-reset.html)|
|compact-pair-a-reset|A 棚仍为自身初值 · 画面高亮行数|1|1|是|[无损图](shots/compact-pair-b-reset.html)|
|compact-pair-a-reset|A 棚仍为自身初值 · 逐日填色|[1,2,3]|[1,2,3]|是|[无损图](shots/compact-pair-b-reset.html)|
|compact-pair-a-reset|A 棚仍为自身初值 · 逐条排期线|[1,2,3]|[1,2,3]|是|[无损图](shots/compact-pair-b-reset.html)|
|compact-pair-a-reset|A 棚仍为自身初值 · 日期选中、端点|[[1,2,3],[1,3]]|[[1,2,3],[1,3]]|是|[无损图](shots/compact-pair-b-reset.html)|
|compact-pair-a-reset|A 棚仍为自身初值 · 可见行数|1|1|是|[无损图](shots/compact-pair-b-reset.html)|
|compact-pair-a-reset|A 棚仍为自身初值 · 摘要、日期、草稿|[3,["2026-05-01","2026-05-03"],"3"]|[3,["2026-05-01","2026-05-03"],"3"]|是|[无损图](shots/compact-pair-b-reset.html)|
|compact-pair-a-reset|A 棚仍为自身初值 · 可见日期和星期|["05.01周五","05.03周日"]|["05.01周五","05.03周日"]|是|[无损图](shots/compact-pair-b-reset.html)|
|compact-pair-a-reset|A 棚仍为自身初值 · 错误状态与字段|false|false|是|[无损图](shots/compact-pair-b-reset.html)|
|compact-pair-a-reset|A 棚仍为自身初值 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-pair-b-reset.html)|
|compact-touch-preview|触摸按住跨周 · 原始高亮覆盖周行数|3|3|是|[PNG](shots/compact-touch-preview.png)|
|compact-touch-preview|触摸按住跨周 · 原始起止、天数与预览|[1,11,11,true]|[1,11,11,true]|是|[PNG](shots/compact-touch-preview.png)|
|compact-touch-preview|触摸按住跨周 · 画面高亮行数|3|3|是|[PNG](shots/compact-touch-preview.png)|
|compact-touch-preview|触摸按住跨周 · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/compact-touch-preview.png)|
|compact-touch-preview|触摸按住跨周 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[PNG](shots/compact-touch-preview.png)|
|compact-touch-preview|触摸按住跨周 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[PNG](shots/compact-touch-preview.png)|
|compact-touch-preview|触摸按住跨周 · 可见行数|3|3|是|[PNG](shots/compact-touch-preview.png)|
|compact-touch-preview|触摸按住跨周 · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"11"]|[11,["2026-05-01","2026-05-11"],"11"]|是|[PNG](shots/compact-touch-preview.png)|
|compact-touch-preview|触摸按住跨周 · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[PNG](shots/compact-touch-preview.png)|
|compact-touch-preview|触摸按住跨周 · 错误状态与字段|false|false|是|[PNG](shots/compact-touch-preview.png)|
|compact-touch-preview|触摸按住跨周 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/compact-touch-preview.png)|
|compact-touch-end|触摸松手并聚焦 · 原始高亮覆盖周行数|3|3|是|[无损图](shots/compact-touch-end.html)|
|compact-touch-end|触摸松手并聚焦 · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[无损图](shots/compact-touch-end.html)|
|compact-touch-end|触摸松手并聚焦 · 画面高亮行数|3|3|是|[无损图](shots/compact-touch-end.html)|
|compact-touch-end|触摸松手并聚焦 · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/compact-touch-end.html)|
|compact-touch-end|触摸松手并聚焦 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/compact-touch-end.html)|
|compact-touch-end|触摸松手并聚焦 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[无损图](shots/compact-touch-end.html)|
|compact-touch-end|触摸松手并聚焦 · 可见行数|3|3|是|[无损图](shots/compact-touch-end.html)|
|compact-touch-end|触摸松手并聚焦 · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"11"]|[11,["2026-05-01","2026-05-11"],"11"]|是|[无损图](shots/compact-touch-end.html)|
|compact-touch-end|触摸松手并聚焦 · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[无损图](shots/compact-touch-end.html)|
|compact-touch-end|触摸松手并聚焦 · 错误状态与字段|false|false|是|[无损图](shots/compact-touch-end.html)|
|compact-touch-end|触摸松手并聚焦 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-touch-end.html)|
|compact-touch-end|触摸松手并聚焦 · 实际键盘焦点|11|11|是|[无损图](shots/compact-touch-end.html)|
|compact-touch-cancel|原生 touchCancel 回滚 · 原始高亮覆盖周行数|3|3|是|[无损图](shots/compact-touch-cancel.html)|
|compact-touch-cancel|原生 touchCancel 回滚 · 原始起止、天数与预览|[1,11,11,false]|[1,11,11,false]|是|[无损图](shots/compact-touch-cancel.html)|
|compact-touch-cancel|原生 touchCancel 回滚 · 画面高亮行数|3|3|是|[无损图](shots/compact-touch-cancel.html)|
|compact-touch-cancel|原生 touchCancel 回滚 · 逐日填色|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/compact-touch-cancel.html)|
|compact-touch-cancel|原生 touchCancel 回滚 · 逐条排期线|[1,2,3,4,5,6,7,8,9,10,11]|[1,2,3,4,5,6,7,8,9,10,11]|是|[无损图](shots/compact-touch-cancel.html)|
|compact-touch-cancel|原生 touchCancel 回滚 · 日期选中、端点|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|[[1,2,3,4,5,6,7,8,9,10,11],[1,11]]|是|[无损图](shots/compact-touch-cancel.html)|
|compact-touch-cancel|原生 touchCancel 回滚 · 可见行数|3|3|是|[无损图](shots/compact-touch-cancel.html)|
|compact-touch-cancel|原生 touchCancel 回滚 · 摘要、日期、草稿|[11,["2026-05-01","2026-05-11"],"11"]|[11,["2026-05-01","2026-05-11"],"11"]|是|[无损图](shots/compact-touch-cancel.html)|
|compact-touch-cancel|原生 touchCancel 回滚 · 可见日期和星期|["05.01周五","05.11周一"]|["05.01周五","05.11周一"]|是|[无损图](shots/compact-touch-cancel.html)|
|compact-touch-cancel|原生 touchCancel 回滚 · 错误状态与字段|false|false|是|[无损图](shots/compact-touch-cancel.html)|
|compact-touch-cancel|原生 touchCancel 回滚 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[无损图](shots/compact-touch-cancel.html)|
|compact-touch-cancel|原生 touchCancel 回滚 · 实际键盘焦点|11|11|是|[无损图](shots/compact-touch-cancel.html)|
|compact-touch-multi|第二触点不能接管反向选择 · 原始高亮覆盖周行数|2|2|是|[PNG](shots/compact-touch-multi.png)|
|compact-touch-multi|第二触点不能接管反向选择 · 原始起止、天数与预览|[7,16,10,false]|[7,16,10,false]|是|[PNG](shots/compact-touch-multi.png)|
|compact-touch-multi|第二触点不能接管反向选择 · 画面高亮行数|2|2|是|[PNG](shots/compact-touch-multi.png)|
|compact-touch-multi|第二触点不能接管反向选择 · 逐日填色|[7,8,9,10,11,12,13,14,15,16]|[7,8,9,10,11,12,13,14,15,16]|是|[PNG](shots/compact-touch-multi.png)|
|compact-touch-multi|第二触点不能接管反向选择 · 逐条排期线|[7,8,9,10,11,12,13,14,15,16]|[7,8,9,10,11,12,13,14,15,16]|是|[PNG](shots/compact-touch-multi.png)|
|compact-touch-multi|第二触点不能接管反向选择 · 日期选中、端点|[[7,8,9,10,11,12,13,14,15,16],[7,16]]|[[7,8,9,10,11,12,13,14,15,16],[7,16]]|是|[PNG](shots/compact-touch-multi.png)|
|compact-touch-multi|第二触点不能接管反向选择 · 可见行数|2|2|是|[PNG](shots/compact-touch-multi.png)|
|compact-touch-multi|第二触点不能接管反向选择 · 摘要、日期、草稿|[10,["2026-05-07","2026-05-16"],"10"]|[10,["2026-05-07","2026-05-16"],"10"]|是|[PNG](shots/compact-touch-multi.png)|
|compact-touch-multi|第二触点不能接管反向选择 · 可见日期和星期|["05.07周四","05.16周六"]|["05.07周四","05.16周六"]|是|[PNG](shots/compact-touch-multi.png)|
|compact-touch-multi|第二触点不能接管反向选择 · 错误状态与字段|false|false|是|[PNG](shots/compact-touch-multi.png)|
|compact-touch-multi|第二触点不能接管反向选择 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/compact-touch-multi.png)|
|compact-touch-multi|第二触点不能接管反向选择 · 实际键盘焦点|7|7|是|[PNG](shots/compact-touch-multi.png)|
|compact-minimum|320 宽无横溢，焦点仍在 7 日 · 原始高亮覆盖周行数|2|2|是|[PNG](shots/compact-minimum.png)|
|compact-minimum|320 宽无横溢，焦点仍在 7 日 · 原始起止、天数与预览|[7,16,10,false]|[7,16,10,false]|是|[PNG](shots/compact-minimum.png)|
|compact-minimum|320 宽无横溢，焦点仍在 7 日 · 画面高亮行数|2|2|是|[PNG](shots/compact-minimum.png)|
|compact-minimum|320 宽无横溢，焦点仍在 7 日 · 逐日填色|[7,8,9,10,11,12,13,14,15,16]|[7,8,9,10,11,12,13,14,15,16]|是|[PNG](shots/compact-minimum.png)|
|compact-minimum|320 宽无横溢，焦点仍在 7 日 · 逐条排期线|[7,8,9,10,11,12,13,14,15,16]|[7,8,9,10,11,12,13,14,15,16]|是|[PNG](shots/compact-minimum.png)|
|compact-minimum|320 宽无横溢，焦点仍在 7 日 · 日期选中、端点|[[7,8,9,10,11,12,13,14,15,16],[7,16]]|[[7,8,9,10,11,12,13,14,15,16],[7,16]]|是|[PNG](shots/compact-minimum.png)|
|compact-minimum|320 宽无横溢，焦点仍在 7 日 · 可见行数|2|2|是|[PNG](shots/compact-minimum.png)|
|compact-minimum|320 宽无横溢，焦点仍在 7 日 · 摘要、日期、草稿|[10,["2026-05-07","2026-05-16"],"10"]|[10,["2026-05-07","2026-05-16"],"10"]|是|[PNG](shots/compact-minimum.png)|
|compact-minimum|320 宽无横溢，焦点仍在 7 日 · 可见日期和星期|["05.07周四","05.16周六"]|["05.07周四","05.16周六"]|是|[PNG](shots/compact-minimum.png)|
|compact-minimum|320 宽无横溢，焦点仍在 7 日 · 错误状态与字段|false|false|是|[PNG](shots/compact-minimum.png)|
|compact-minimum|320 宽无横溢，焦点仍在 7 日 · 无溢出或重叠 / 播报 / 唯一 Tab 入口|[false,true,true,1]|[false,true,true,1]|是|[PNG](shots/compact-minimum.png)|
|compact-minimum|320 宽无横溢，焦点仍在 7 日 · 实际键盘焦点|7|7|是|[PNG](shots/compact-minimum.png)|

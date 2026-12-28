# 来源、许可与可追溯清单

## 原创授权

本题为按真实前端制作流程独立拟制的模拟委托，使用 AI 辅助设计、开发、测试和编写文档。品牌、场记板插画、图标、棚号和安排均专为本题制作。无客户生产数据、实际订单、个人档案、账号凭证或线上服务接入。未使用第三方设计模板、业务截图或素材库图片。证据来自所附示例程序与设计稿的本地渲染。未声称真人测试或特定职业履历。

对提交方依法享有且可许可的全部原创内容，自交付起授予接收人及其再授权对象全球、永久、非独占、免版税、可再许可的使用权。可复制、公开、传播、商业使用、分发、展示、修改、改写、加工、翻译、汇编和制作衍生作品，可纳入数据集，用于 AI 模型训练、微调、评测、对比、标注与结果发布。允许单独拆分前两部分发题。原创授权不限制第三方权利人自身的授权范围。随附字体、工具依赖及其版权与通知保留各自条款，下游分发相应内容时请保留适用的许可和通知。

## 制作顺序与数据

先以独立图层绘制源 SVG，命名组含 navigation、toolbar、calendar、week、summary、timeline、editor 与 measure。以本地 Chromium 导出 PNG，再用原生 DOM 和 CSS 实现。输入文件为人工构造的公历日历参数，采用 2026 年 5 月（周五开始），同一份 JSON 直接进入构建。测试独立逐行枚举日期交集，日期填色和焦点从实际浏览器读取。无第三方截图、远程字体或在线 API。分发的 WOFF2 原始分片未经修改。

## 直接和间接依赖

|依赖 / 作者|层级与用途|来源和版本|适用许可与原文|
|---|---|---|---|
|Noto Sans SC / Google Inc.|运行字体，随素材交付的 19 个原始字库分片，非 npm 运行时安装项|[Google Fonts](https://github.com/google/fonts) v39，经 [Fontsource 5.2.9](https://registry.npmjs.org/@fontsource-variable/noto-sans-sc/-/noto-sans-sc-5.2.9.tgz) 取得。仅选择需要的 CSS 字段并把本地 family 设为 Frame，二进制未改|[SIL OFL 1.1](inputs/assets/OFL.txt)，构建物也带相同全文，字体不得单独售卖|
|Playwright / Microsoft|直接开发依赖，浏览器驱动|[1.66.0](https://registry.npmjs.org/playwright/-/playwright-1.66.0.tgz)|[Apache-2.0](rubric/licenses/playwright/LICENSE)、[NOTICE](rubric/licenses/playwright/NOTICE)、[第三方通知](rubric/licenses/playwright/ThirdPartyNotices.txt)|
|playwright-core / Microsoft|经 Playwright 间接引入，浏览器协议和下载管理|[1.66.0](https://registry.npmjs.org/playwright-core/-/playwright-core-1.66.0.tgz)|[Apache-2.0](rubric/licenses/playwright-core/LICENSE)、[NOTICE](rubric/licenses/playwright-core/NOTICE)、[第三方通知](rubric/licenses/playwright-core/ThirdPartyNotices.txt)|
|pngjs / Luke Page 与原贡献者等|直接开发依赖，PNG 解码、热图和差分|[7.0.0](https://registry.npmjs.org/pngjs/-/pngjs-7.0.0.tgz)|[MIT](rubric/licenses/pngjs/LICENSE)|

npm 完整解析集合由 [锁文件](reference/package-lock.json) 列出，含 registry.npmjs.org 下载地址与 SHA-512 integrity，安装的包不随交付目录分发。上游工具在包内集成的代码不另安装。下列原版 sidecar 列出内嵌项目名、版本、来源、版权和全文，数量按每份原文清单计，同一包可能多次出现。

- Playwright 的 [expect](rubric/licenses/playwright/lib/matchers/expect.js.LICENSE)、[babelBundle](rubric/licenses/playwright/lib/transform/babelBundle.js.LICENSE) 与 [esmLoader](rubric/licenses/playwright/lib/transform/esmLoader.js.LICENSE)。
- playwright-core 的 [serverRegistry](rubric/licenses/playwright-core/lib/serverRegistry.js.LICENSE)、[utilsBundle](rubric/licenses/playwright-core/lib/utilsBundle.js.LICENSE) 和 [WebP 编解码器及 Emscripten](rubric/licenses/playwright-core/lib/webp_codec.LICENSE)。最后一份通知未列具体编解码器版本，以 1.66.0 包内原文为准，本题不使用该编码格式。

本地工具链不嵌入页面，不分发执行程序。附 [Node 22.22.3 许可原文](rubric/runtime/LICENSE.node)、[npm 10.9.8 许可原文](rubric/runtime/LICENSE.npm)，来源为 [Node 发行版](https://nodejs.org/dist/v22.22.3/) 和 [npm CLI](https://github.com/npm/cli)。Playwright CLI 安装 Chromium 修订 1259，测试使用 Chrome Headless Shell 160.0.8195.19。来源为 [Chrome for Testing](https://googlechromelabs.github.io/chrome-for-testing/)，随附本次运行环境的 [ABOUT](rubric/runtime/ABOUT) 与 [完整组件许可](rubric/runtime/LICENSE.headless_shell)。第三方许可中存在的上游署名及联系方式仅为原始归属声明。

## 逐文件表

来源代码如下。各行的第二列继承本表对应的作者、版本、生成方式和许可。第三列为具体用途，末列为原始字节 SHA-256。SELF 表示清单本身，避免递归求值。

|代码|作者 / 版本 / 生成方式 / 许可|
|---|---|
|O|本题制作方 1.0.0，独立撰写或编码，适用上文原创授权|
|D|本题制作方 1.0.0，自绘向量或自制输入，适用原创授权|
|R|本题制作方 1.0.0，自绘稿导出或本机程序渲染、实测、无损封装，适用原创授权，字体保留 OFL|
|B|本题制作方 1.0.0，以 build.mjs 从 src 和输入复制或生成，沿用原创授权|
|F|Google Inc. / Noto Sans SC v39，原版 WOFF2、OFL 或选取的本地 CSS，适用 SIL OFL 1.1|
|P|Microsoft / Playwright 及 core 1.66.0 原样提取，Apache-2.0 和各内嵌许可原文|
|G|pngjs 原作者 7.0.0 原样提取，MIT|
|T|上述本机工具链发布方和版本，随发行版的许可、归属或第三方声明原文|

|相对路径|来源|用途|SHA-256|
|---|---|---|---|
| `ACCEPTANCE.md` | O | 复验与逐项追踪 | 08c188ba75cf2a2945a654b7d976c58bce50d3ad59755aee98cb1853505c1747 |
| `README.md` | O | 交付说明 | b10a4bb2440e8b3fe01dd2ba2ca6939becd1f53a7ec2cf6bc0f23ba2849ff1ad |
| `SOURCES.md` | O | 来源许可与逐文件表 | SELF |
| `brief/commission.md` | O | 两轮模拟委托 | 952c4ad2c7cdef534486a2d201ee741525212c09785c4b24747637a23a6be80f |
| `inputs/assets/OFL.txt` | F | 随字体分发的许可证全文 | 18aabf190848725e2576eefb5c29ba06aac1029d02132252a7f312eac2e50cf3 |
| `inputs/assets/files/noto-sans-sc-101-wght-normal.woff2` | F | 页面与画板本地字体分片 | 65e91c26989a0e1d0c33f5a5cdd2445fb7c1da0250e40e4b46d8d79db7237253 |
| `inputs/assets/files/noto-sans-sc-103-wght-normal.woff2` | F | 页面与画板本地字体分片 | ddafd0ad3a95b592a1cdb9ffa807e3a9eeaadedb9e8bbc2f7d6809d6c2b2bffa |
| `inputs/assets/files/noto-sans-sc-104-wght-normal.woff2` | F | 页面与画板本地字体分片 | a0f3183a7cbbcf8e749c5a3b62475e3c72edada3fa89245b0caf26c65ca501f5 |
| `inputs/assets/files/noto-sans-sc-105-wght-normal.woff2` | F | 页面与画板本地字体分片 | 7c7a97cb93b1f52022e24fdf459105ff71c5831eafd8638cb6b6540f31595ac2 |
| `inputs/assets/files/noto-sans-sc-106-wght-normal.woff2` | F | 页面与画板本地字体分片 | 66b72b5a93ab1ca5003b967a7e408761494372d40b58f39498a8ae54656cce8e |
| `inputs/assets/files/noto-sans-sc-107-wght-normal.woff2` | F | 页面与画板本地字体分片 | d95a0da1264b89bb95313542530622e2536cc101c7774a6b168c70f30b1b4fc8 |
| `inputs/assets/files/noto-sans-sc-109-wght-normal.woff2` | F | 页面与画板本地字体分片 | 13bc0311e329b3c89d934ae4031483f6dab8cec8c89bcdc1841b51016b660a80 |
| `inputs/assets/files/noto-sans-sc-110-wght-normal.woff2` | F | 页面与画板本地字体分片 | e0d0ef862035d2c5e57dc02c750d1ca0d0fc5e9a8494f25788ad7ace739e73cd |
| `inputs/assets/files/noto-sans-sc-111-wght-normal.woff2` | F | 页面与画板本地字体分片 | a8cee21f0371a49e0d46b93415239f0983f4efc773d53387a5641c489cb2df70 |
| `inputs/assets/files/noto-sans-sc-112-wght-normal.woff2` | F | 页面与画板本地字体分片 | b200eb96b8fcd50179c4a62e92f6a56d2b724d644dcc227d8c8a1cd3e1ea95fe |
| `inputs/assets/files/noto-sans-sc-113-wght-normal.woff2` | F | 页面与画板本地字体分片 | 5a69588c0ae5aed1c8818c912276bef432a5d461b4eaf82e8bbd4eeaab1436d6 |
| `inputs/assets/files/noto-sans-sc-114-wght-normal.woff2` | F | 页面与画板本地字体分片 | 95de188a9b438de2a29e50d5a0bf258f53ee4ea7cb3374296c0b4f08f3920a90 |
| `inputs/assets/files/noto-sans-sc-115-wght-normal.woff2` | F | 页面与画板本地字体分片 | 0792ee8b56a23756d3d2c42acd93785b272b423367f5cfc9428420e33c9f8233 |
| `inputs/assets/files/noto-sans-sc-116-wght-normal.woff2` | F | 页面与画板本地字体分片 | c495db12a00d49637158deb259d60d3a841fb5ddab4ca6d7c2597cd80e89d09a |
| `inputs/assets/files/noto-sans-sc-117-wght-normal.woff2` | F | 页面与画板本地字体分片 | 598998b003b41ec6764ec5306b2daedd5eda85a94d2bfc0c800c93c1766b6947 |
| `inputs/assets/files/noto-sans-sc-118-wght-normal.woff2` | F | 页面与画板本地字体分片 | d0ebf5bc339b7636d822f123ba52c401aaa21790269b0a8adb9d1c93060b7a2b |
| `inputs/assets/files/noto-sans-sc-119-wght-normal.woff2` | F | 页面与画板本地字体分片 | 02692806818342378815c247a8f241faece2a62d725849c7bb4479364aaddf7a |
| `inputs/assets/files/noto-sans-sc-35-wght-normal.woff2` | F | 页面与画板本地字体分片 | 2fe04418f85b4a316ca14fc17790133e836506c24ea03071811123f39a486dd7 |
| `inputs/assets/files/noto-sans-sc-latin-wght-normal.woff2` | F | 页面与画板本地字体分片 | 0c3749e0b01e72bf01094be89a80910cd374820638ba9a830f00aa237461f5b3 |
| `inputs/assets/fonts.css` | F | 按码位载入本地字体 | 0d663d7765ddb2c664ece91aefed53191ba3d565b5f8beb10bd5d1f57a4c8c32 |
| `inputs/assets/icons.svg` | D | 图标、品牌或场记板插画源件 | 0f7b0027a456e999f206156ddc7a8c5e0c30e58a0dc4e4e2e5ec7f675dd0a53c |
| `inputs/assets/mark.svg` | D | 图标、品牌或场记板插画源件 | 3fec807864c457c2efed97c96c14b0f983b46ea918803820584d4ad3b1d7a10e |
| `inputs/assets/slate.svg` | D | 图标、品牌或场记板插画源件 | d317c6c4186408240570f1b3e78aa7d6c23046b22ed819c487975f720f6e5bf8 |
| `inputs/case.json` | D | 初始排期或设计变量 | 8165984bf899b172a242f9fc5bd57e9626204287db8b82bd96c5f54197116bf8 |
| `inputs/design/compact-default.png` | R | 独立 SVG 导出的基准或状态图 | 86c702a3a412327d8e80ac358ecdc9500f8bb902f2ed8f4cc7461d85aba5ca56 |
| `inputs/design/compact-default.svg` | D | 分层设计源稿 | ece1cb9ce0dc72494356d7b8cfc35eb25eb2872b010fc1f81361f66646a1d7ee |
| `inputs/design/compact-done.png` | R | 独立 SVG 导出的基准或状态图 | 1e750c43a8249099a84c3917359fc41c5ca15c09c9701c5484431fba349d5f5d |
| `inputs/design/compact-done.svg` | D | 分层设计源稿 | 1bf07a4be1e60e5c464d9d8118d0ffd19509f91c4e4c8830babd6d7a39924df9 |
| `inputs/design/compact-focus.png` | R | 独立 SVG 导出的基准或状态图 | f9f5134c9540f5e0f53562b6bfd5ee873ad9224a763aa18c6bc44bfd2fc55fbf |
| `inputs/design/compact-focus.svg` | D | 分层设计源稿 | 6d4d7df790c6fd233eb1d214aa3e5c8ce731b8182a891e41b567848b5aa583d7 |
| `inputs/design/states.png` | R | 独立 SVG 导出的基准或状态图 | 9c1f78f73e67c9cb8881397c93c4047fcd97f09cbaf666f5f091594b295881de |
| `inputs/design/states.svg` | D | 分层设计源稿 | fd9f4bc3da0cf1d446118ddfca19064fc08da4b1428025a001c50118a0f062b9 |
| `inputs/design/wide-default.png` | R | 独立 SVG 导出的基准或状态图 | c21a19f79669b1737aa00b55c9693dd5054d022d51b9d3fe1974eacec0914d62 |
| `inputs/design/wide-default.svg` | D | 分层设计源稿 | 6cbe75ee4a77d0f72d577861ab81d8321417c1f71fd5592d877602f07d731231 |
| `inputs/design/wide-done.png` | R | 独立 SVG 导出的基准或状态图 | 5924c1723959901313f5e9ef914bb9bf812d19f1d53f7ebdd0106f3b236ea6bf |
| `inputs/design/wide-done.svg` | D | 分层设计源稿 | e8bd87c95696fef1185cffd570dc74148c759d2a86a5556956184c4c3bd5a3f2 |
| `inputs/design/wide-focus.png` | R | 独立 SVG 导出的基准或状态图 | 6ef742dd8e2cd2ecb96ce8c95e5b4386d56816dafde7b46e2dfcced2a9d2f35f |
| `inputs/design/wide-focus.svg` | D | 分层设计源稿 | bb6e5f4d9641aae3e8f9dddc1a5afd6a310328c7300a95b85e32587e2ed6d554 |
| `inputs/guide.md` | O | 字段字典、标注与交互规范 | 4284523f95742d2de60e3304f50d9b8e9fb505dfe0ebf66e6ea8692a556fba94 |
| `inputs/tokens.json` | D | 初始排期或设计变量 | 109fabe6b0e7c3d5a55ed22f308e9191f418f7286e75d45ec4a2ca4d033d5280 |
| `reference/.npmrc` | O | npm 项目配置 | 6e8f19e3132187bc0bf9fb6b8113db2dbb7a72d7a0156aeb103e97ae3cddf53a |
| `reference/README.md` | O | 运行指南与复用接口 | bde18e955c04a9376e3b45e2d2c4fe744171dc7540268fe58838851ebb7bb0b5 |
| `reference/dist/app.js` | B | 静态交付页面、原生模块或本地素材 | 8856e7267aaa5bea1e38a599177eaf7b5d68a12c7fd3804b1d899a8a83e658a1 |
| `reference/dist/assets/OFL.txt` | F | 随字体分发的许可证全文 | 18aabf190848725e2576eefb5c29ba06aac1029d02132252a7f312eac2e50cf3 |
| `reference/dist/assets/files/noto-sans-sc-101-wght-normal.woff2` | F | 页面与画板本地字体分片 | 65e91c26989a0e1d0c33f5a5cdd2445fb7c1da0250e40e4b46d8d79db7237253 |
| `reference/dist/assets/files/noto-sans-sc-103-wght-normal.woff2` | F | 页面与画板本地字体分片 | ddafd0ad3a95b592a1cdb9ffa807e3a9eeaadedb9e8bbc2f7d6809d6c2b2bffa |
| `reference/dist/assets/files/noto-sans-sc-104-wght-normal.woff2` | F | 页面与画板本地字体分片 | a0f3183a7cbbcf8e749c5a3b62475e3c72edada3fa89245b0caf26c65ca501f5 |
| `reference/dist/assets/files/noto-sans-sc-105-wght-normal.woff2` | F | 页面与画板本地字体分片 | 7c7a97cb93b1f52022e24fdf459105ff71c5831eafd8638cb6b6540f31595ac2 |
| `reference/dist/assets/files/noto-sans-sc-106-wght-normal.woff2` | F | 页面与画板本地字体分片 | 66b72b5a93ab1ca5003b967a7e408761494372d40b58f39498a8ae54656cce8e |
| `reference/dist/assets/files/noto-sans-sc-107-wght-normal.woff2` | F | 页面与画板本地字体分片 | d95a0da1264b89bb95313542530622e2536cc101c7774a6b168c70f30b1b4fc8 |
| `reference/dist/assets/files/noto-sans-sc-109-wght-normal.woff2` | F | 页面与画板本地字体分片 | 13bc0311e329b3c89d934ae4031483f6dab8cec8c89bcdc1841b51016b660a80 |
| `reference/dist/assets/files/noto-sans-sc-110-wght-normal.woff2` | F | 页面与画板本地字体分片 | e0d0ef862035d2c5e57dc02c750d1ca0d0fc5e9a8494f25788ad7ace739e73cd |
| `reference/dist/assets/files/noto-sans-sc-111-wght-normal.woff2` | F | 页面与画板本地字体分片 | a8cee21f0371a49e0d46b93415239f0983f4efc773d53387a5641c489cb2df70 |
| `reference/dist/assets/files/noto-sans-sc-112-wght-normal.woff2` | F | 页面与画板本地字体分片 | b200eb96b8fcd50179c4a62e92f6a56d2b724d644dcc227d8c8a1cd3e1ea95fe |
| `reference/dist/assets/files/noto-sans-sc-113-wght-normal.woff2` | F | 页面与画板本地字体分片 | 5a69588c0ae5aed1c8818c912276bef432a5d461b4eaf82e8bbd4eeaab1436d6 |
| `reference/dist/assets/files/noto-sans-sc-114-wght-normal.woff2` | F | 页面与画板本地字体分片 | 95de188a9b438de2a29e50d5a0bf258f53ee4ea7cb3374296c0b4f08f3920a90 |
| `reference/dist/assets/files/noto-sans-sc-115-wght-normal.woff2` | F | 页面与画板本地字体分片 | 0792ee8b56a23756d3d2c42acd93785b272b423367f5cfc9428420e33c9f8233 |
| `reference/dist/assets/files/noto-sans-sc-116-wght-normal.woff2` | F | 页面与画板本地字体分片 | c495db12a00d49637158deb259d60d3a841fb5ddab4ca6d7c2597cd80e89d09a |
| `reference/dist/assets/files/noto-sans-sc-117-wght-normal.woff2` | F | 页面与画板本地字体分片 | 598998b003b41ec6764ec5306b2daedd5eda85a94d2bfc0c800c93c1766b6947 |
| `reference/dist/assets/files/noto-sans-sc-118-wght-normal.woff2` | F | 页面与画板本地字体分片 | d0ebf5bc339b7636d822f123ba52c401aaa21790269b0a8adb9d1c93060b7a2b |
| `reference/dist/assets/files/noto-sans-sc-119-wght-normal.woff2` | F | 页面与画板本地字体分片 | 02692806818342378815c247a8f241faece2a62d725849c7bb4479364aaddf7a |
| `reference/dist/assets/files/noto-sans-sc-35-wght-normal.woff2` | F | 页面与画板本地字体分片 | 2fe04418f85b4a316ca14fc17790133e836506c24ea03071811123f39a486dd7 |
| `reference/dist/assets/files/noto-sans-sc-latin-wght-normal.woff2` | F | 页面与画板本地字体分片 | 0c3749e0b01e72bf01094be89a80910cd374820638ba9a830f00aa237461f5b3 |
| `reference/dist/assets/fonts.css` | F | 按码位载入本地字体 | 0d663d7765ddb2c664ece91aefed53191ba3d565b5f8beb10bd5d1f57a4c8c32 |
| `reference/dist/assets/icons.svg` | B | 静态交付页面、原生模块或本地素材 | 0f7b0027a456e999f206156ddc7a8c5e0c30e58a0dc4e4e2e5ec7f675dd0a53c |
| `reference/dist/assets/mark.svg` | B | 静态交付页面、原生模块或本地素材 | 3fec807864c457c2efed97c96c14b0f983b46ea918803820584d4ad3b1d7a10e |
| `reference/dist/assets/slate.svg` | B | 静态交付页面、原生模块或本地素材 | d317c6c4186408240570f1b3e78aa7d6c23046b22ed819c487975f720f6e5bf8 |
| `reference/dist/case.json` | B | 静态交付页面、原生模块或本地素材 | 8165984bf899b172a242f9fc5bd57e9626204287db8b82bd96c5f54197116bf8 |
| `reference/dist/index.html` | B | 静态交付页面、原生模块或本地素材 | 7e03fe7cb56829b3b7150df6052dba5bf0883d3479144beb44ae99a5ecc8700c |
| `reference/dist/palette.css` | B | 静态交付页面、原生模块或本地素材 | e0ccea6583e95e747ecb31bb2054bb7d42b73d396c7fe93bedb03632e8e58417 |
| `reference/dist/picker.js` | B | 静态交付页面、原生模块或本地素材 | 687a77e8641fcc79ca9bf415f5649cfaeda126bc45888e06a02cc757c5d8c8c7 |
| `reference/dist/style.css` | B | 静态交付页面、原生模块或本地素材 | ca8b888518116d6b2b969447bd6d7f80e1890c4eeefc3304d1b934bbf4e9e367 |
| `reference/package-lock.json` | O | npm 10.9.8 生成的依赖锁 | a04ad72f3ce357b2db155da6151bded3934f9fa0f35f7806b5d0cce2f9397082 |
| `reference/package.json` | O | npm 项目配置 | 045f935bc26b343b5824a11de7547a7e1c51dabb3d4e62222bffd60ec9907b03 |
| `reference/scripts/build.mjs` | O | 本机构建或 HTTP 服务 | b61d8f6d27b1678d20e12a27aeedd3e33e813dbdeacfde6ff69b26eece75426d |
| `reference/scripts/server.mjs` | O | 本机构建或 HTTP 服务 | b8088a227c10978eb27761e0f43f2672dddcad2c8817e2afa8c78a28f0dff397 |
| `reference/src/app.js` | O | 原生组件库及应用源文件 | 8856e7267aaa5bea1e38a599177eaf7b5d68a12c7fd3804b1d899a8a83e658a1 |
| `reference/src/index.html` | O | 原生组件库及应用源文件 | 7e03fe7cb56829b3b7150df6052dba5bf0883d3479144beb44ae99a5ecc8700c |
| `reference/src/picker.js` | O | 原生组件库及应用源文件 | 687a77e8641fcc79ca9bf415f5649cfaeda126bc45888e06a02cc757c5d8c8c7 |
| `reference/src/style.css` | O | 原生组件库及应用源文件 | ca8b888518116d6b2b969447bd6d7f80e1890c4eeefc3304d1b934bbf4e9e367 |
| `rubric/README.md` | O | 逐项是非标准及实测 | 047207672e147243cc7e5ff33c6591d0bebcf117907a9fd08bde09e660691912 |
| `rubric/evidence/clean/dev-compact.png` | R | 空目录服务实测截图 | 88be96b24d18273f8033d09b364ec7735f8852a8316b6c371e58723b3cd82515 |
| `rubric/evidence/clean/dev-wide.png` | R | 空目录服务实测截图 | 50d8d295e67e6656f138b247f98b75a3058bd2063145928368c1f9c331735803 |
| `rubric/evidence/clean/preview-compact.png` | R | 空目录服务实测截图 | 88be96b24d18273f8033d09b364ec7735f8852a8316b6c371e58723b3cd82515 |
| `rubric/evidence/clean/preview-wide.png` | R | 空目录服务实测截图 | 50d8d295e67e6656f138b247f98b75a3058bd2063145928368c1f9c331735803 |
| `rubric/evidence/clean/session.log` | R | 空目录操作日志 | abe6109d4570c3cd72393d864248fda2c66818d8c620def4470edcc242a937bc |
| `rubric/evidence/fault/index.md` | R | 逐项实测与证据索引 | 5fe8fff4194168e5678e96c211f7a69058e037f80c0068107df9257c4dc8ccbc |
| `rubric/evidence/fault/pixels.json` | R | 原始 RGBA 指纹 | a7d61815f5dd2da8710b88f013551f64834d2d0348a8079facdf22bdbc650693 |
| `rubric/evidence/fault/report.json` | R | 逐项实测与证据索引 | ef05fa2a60cd9af36f58d5ae31d9a9243986a4607a4f3d4969b407faa8712e7c |
| `rubric/evidence/fault/shots/wide-default.png` | R | 原始浏览器截图 | 67701868f63eff6365da42cb6f22b511cc50b239efbc4184f56b9b225c0dacb4 |
| `rubric/evidence/fault/shots/wide-done.png` | R | 原始浏览器截图 | 3ff375346114c90f6d31851813f220ac0dbb66cede8198c7027c64f55766a763 |
| `rubric/evidence/paint-fault/index.md` | R | 逐项实测与证据索引 | 5b45db8dee4dc4a84da81ae351de9a5ccc152c0a8470a0dc95598f27059df8e9 |
| `rubric/evidence/paint-fault/pixels.json` | R | 原始 RGBA 指纹 | ce41591796e7fb769bc1e3c90d348d4077d059141eaf227809b6d1e9e4da4375 |
| `rubric/evidence/paint-fault/report.json` | R | 逐项实测与证据索引 | f2a6aa3f1bae5739d6649d05a40f31b034678ba89e772d203ee5a643b498323e |
| `rubric/evidence/paint-fault/shots/wide-default.png` | R | 原始浏览器截图 | 67701868f63eff6365da42cb6f22b511cc50b239efbc4184f56b9b225c0dacb4 |
| `rubric/evidence/paint-fault/shots/wide-done.png` | R | 原始浏览器截图 | 074921fc2b2e0cc9f78d4cccb58195562a341282e0f8dbe2571e5db460fea414 |
| `rubric/evidence/test/cold/1/case.json` | R | 独立重建输入副本 | 41ee8aa8328fa65c170476e193b73f80d8335f245483498a95bf25f8c533b9a9 |
| `rubric/evidence/test/cold/2/case.json` | R | 独立重建输入副本 | 7193610fa4ab0555365325405c8c25735445c116982bb847e602a27a3c73d1d8 |
| `rubric/evidence/test/cold/3/case.json` | R | 独立重建输入副本 | 41ee8aa8328fa65c170476e193b73f80d8335f245483498a95bf25f8c533b9a9 |
| `rubric/evidence/test/heat/compact-default.png` | R | 逐像素差异热图 | be7989bf3f833c5ba5ce4eb3d36eb55a10aa48162f7b0e09e51d3b4a5e53a94e |
| `rubric/evidence/test/heat/compact-done.png` | R | 逐像素差异热图 | af904cdcb556a93a7738cee5aa9ebdba91c50eae168e79e4ba95b395e21b52b1 |
| `rubric/evidence/test/heat/compact-focus.png` | R | 逐像素差异热图 | be7989bf3f833c5ba5ce4eb3d36eb55a10aa48162f7b0e09e51d3b4a5e53a94e |
| `rubric/evidence/test/heat/wide-default.png` | R | 逐像素差异热图 | 01e374ed8464b60e4c328bfe98d4b9d598f5ca49874f0088494d3bf70ac2ae76 |
| `rubric/evidence/test/heat/wide-done.png` | R | 逐像素差异热图 | 7bd7a183ece957a5857277914a1511bec6f972931edaf8ec7c151d31c75c7b3a |
| `rubric/evidence/test/heat/wide-focus.png` | R | 逐像素差异热图 | 01e374ed8464b60e4c328bfe98d4b9d598f5ca49874f0088494d3bf70ac2ae76 |
| `rubric/evidence/test/index.md` | R | 逐项实测与证据索引 | 41344bf04338a20811b4ed6d8bee44275b20e3558588939a8cad3a409d461965 |
| `rubric/evidence/test/pixels.json` | R | 原始 RGBA 指纹 | 69a6ed0c88a166805bc2840bb5e52d8f2e510d795b2c02ad753b8c90d08edbba |
| `rubric/evidence/test/report.json` | R | 逐项实测与证据索引 | ccad97f43961def595d6b1831b134bbbecc221bd82e526f1a749d761c4f92b3f |
| `rubric/evidence/test/shots/compact-back.html` | R | 无损逐像素差分图 | 347aa5d3756c399468f6ed0e6818f960c34aecbcfc37b20a454446893017e02b |
| `rubric/evidence/test/shots/compact-blur.html` | R | 无损逐像素差分图 | 42a5755e505bf0970046c06014eab98635dcbf67faa8958a26db445f961f80c3 |
| `rubric/evidence/test/shots/compact-cancel.html` | R | 无损逐像素差分图 | 9874dd0174560cc86185954144ef05e76551f9b6683d31e561f24fa5333890bc |
| `rubric/evidence/test/shots/compact-copy.png` | R | 原始浏览器截图 | 428cf9798f2f9c2babed529721c6a1da244d4830e9538a669aeb10ba1a9d936b |
| `rubric/evidence/test/shots/compact-default.png` | R | 原始浏览器截图 | 6ea1361596e746be464ec91116afe9d836e5e8e93111b967dae7712c8a4c9146 |
| `rubric/evidence/test/shots/compact-done.png` | R | 原始浏览器截图 | 88be96b24d18273f8033d09b364ec7735f8852a8316b6c371e58723b3cd82515 |
| `rubric/evidence/test/shots/compact-drag.png` | R | 原始浏览器截图 | c7829f2406f6b02dcdf0fcaf4f5d177740a4f2d0274db137f4ce03abb1e0a9e5 |
| `rubric/evidence/test/shots/compact-extend.html` | R | 无损逐像素差分图 | edb9b1b8d7f24ff12a28141e6372fa597d4ce8f6a0a0acc788faaa8a7920cd1a |
| `rubric/evidence/test/shots/compact-fallback.png` | R | 原始浏览器截图 | d75289e6d369ddc7fce236cd185cace7819009a40dc6be02fab9105472087408 |
| `rubric/evidence/test/shots/compact-focus.png` | R | 原始浏览器截图 | 81b57f571913e2207f8b9ca97ed2187f099c153c243a1485a27d90955232f1b0 |
| `rubric/evidence/test/shots/compact-grid.html` | R | 无损逐像素差分图 | c2c33f36bd6f54c58ae9df47e6d73884696634443a889ef9d7cfbf8a2ab91cdf |
| `rubric/evidence/test/shots/compact-guide.png` | R | 原始浏览器截图 | 1bdaf6ba72e6906363a20dd6ba27535ee076cf79555eef39acd0bfcfd4985315 |
| `rubric/evidence/test/shots/compact-invalid-0.png` | R | 原始浏览器截图 | 8eea9bcbf5ee7ef5537c7b5db599f95a187a51bacb554516814f19893f5c0e60 |
| `rubric/evidence/test/shots/compact-invalid-2.html` | R | 无损逐像素差分图 | 8bde13a9aeda8f099403aea86a0f495064b91caffa77214739760dd533c4cddf |
| `rubric/evidence/test/shots/compact-invalid-3.html` | R | 无损逐像素差分图 | 9dbbb1fd5a36b5501b88fb45042402674469cac38c2e5e477942f1af8acbd6ca |
| `rubric/evidence/test/shots/compact-invalid-4.html` | R | 无损逐像素差分图 | 86a8ca13df87b7e290cf1a9f0604e02a5ca5fe44f2de0e67401eec458f740601 |
| `rubric/evidence/test/shots/compact-invalid-5.html` | R | 无损逐像素差分图 | a2a9b582174c118dafe1ebd32301024f8244dd5ea9518e607ea964e5ecf4159d |
| `rubric/evidence/test/shots/compact-invalid-6.html` | R | 无损逐像素差分图 | 58f71b1fef199e225178455998384bc786b455b8524514144d3c7bcd81fa0570 |
| `rubric/evidence/test/shots/compact-invalid-7.html` | R | 无损逐像素差分图 | eb0b9e2e1d3c5b2435838553cf4ed24f48ee12e8ee1b5ccdaac6676352e5eb3b |
| `rubric/evidence/test/shots/compact-invalid-8.html` | R | 无损逐像素差分图 | 128c264a42c0e7118a8da1be182c049a497490d458d83be6ca59b0033bfcdeb0 |
| `rubric/evidence/test/shots/compact-invalid-9.html` | R | 无损逐像素差分图 | 148c572d5ba2877404e9eb4ca1f2a78a540acfdab947adf7c262f788881b2a7a |
| `rubric/evidence/test/shots/compact-json-0.png` | R | 原始浏览器截图 | e8791f2690dbf6916c05c622d56286329feaca8f32cfd5232d144d4f22b9c1da |
| `rubric/evidence/test/shots/compact-json-10.html` | R | 无损逐像素差分图 | ff7a858800680aa776194285ab839213b6e9b4f2f8b71b73efd8dc4a640c4f37 |
| `rubric/evidence/test/shots/compact-json-11.html` | R | 无损逐像素差分图 | 8914adcee6b5f0a5433a4e277eff6c0dcf5d975af8df93a97a6e3e52d9519374 |
| `rubric/evidence/test/shots/compact-json-12.html` | R | 无损逐像素差分图 | 87236fd139fffb3940031b38fbe7f2de98155dc9f3fa664bc9e437b7ee34f097 |
| `rubric/evidence/test/shots/compact-json-13.html` | R | 无损逐像素差分图 | a3d08da4269cc8fd7502e6d67c8ba16e1c0c31cf1918ca6bc21fc0f6de8e309b |
| `rubric/evidence/test/shots/compact-json-6.html` | R | 无损逐像素差分图 | 933626b8c8f4cb48687ebe3133daa4904db72d7d767fc0eb99b160efebd9e1ae |
| `rubric/evidence/test/shots/compact-json-8.png` | R | 原始浏览器截图 | 605e3c33206f3c5e833d92b9ffa5703b50909d89b50015c18bf66a3d0adc1245 |
| `rubric/evidence/test/shots/compact-json-9.html` | R | 无损逐像素差分图 | 038aade4479799c1b23c78497bd6270d080c38b896b34e83d72f94aa38c155ba |
| `rubric/evidence/test/shots/compact-key-done.png` | R | 原始浏览器截图 | 6c1d5559f78e7050c3d706e94bbdf083b31245bb1bb8568b12ffde6bb6f4c867 |
| `rubric/evidence/test/shots/compact-key-escape.html` | R | 无损逐像素差分图 | 64933fc9c859507c9d3cbde46b7eb4a6454eecfd12bf33d377f428d460d9619a |
| `rubric/evidence/test/shots/compact-key-preview.png` | R | 原始浏览器截图 | 74c74aab5392755c47e019d3e317eacbfe773021871255c5fdec9b58d51acd08 |
| `rubric/evidence/test/shots/compact-lab-error.html` | R | 无损逐像素差分图 | e24ecfdf6a80cc4ebd7eda3caa4a4a7511df38ef34db4440dfe4cf965d5fddfe |
| `rubric/evidence/test/shots/compact-lab-reset.html` | R | 无损逐像素差分图 | efdb65ef81498fff8144d2785a489548bc43898079adf20e47d8ee9842c026fd |
| `rubric/evidence/test/shots/compact-lab.png` | R | 原始浏览器截图 | 03bdd5774f14ba0ea33bc0b72d9ec223f6cd9075f890ad9886dcfa9dfa5143eb |
| `rubric/evidence/test/shots/compact-leave.html` | R | 无损逐像素差分图 | d64fb06899298b20bf9de7d9ed7de9bbd67306dbcdca209b3d31ba14159ef868 |
| `rubric/evidence/test/shots/compact-limit-1.html` | R | 无损逐像素差分图 | ee73a5a65447417d2f6e3f09dcfca5aca65f939114b11d6583e3de7cc0e90972 |
| `rubric/evidence/test/shots/compact-limit-10.png` | R | 原始浏览器截图 | 99b6b71a803e566838aee76792fd45002a323118993ad1dda4575966ce477096 |
| `rubric/evidence/test/shots/compact-limit-11.html` | R | 无损逐像素差分图 | f7f20ea5d2f28fd431e036a76c18e2354387de125058ddb326b02b71609f5975 |
| `rubric/evidence/test/shots/compact-limit-17.html` | R | 无损逐像素差分图 | efef10a344bc59d5c3c51c6af511c16d67666f8e0c78a7c8e929f3b13553cd50 |
| `rubric/evidence/test/shots/compact-limit-18.html` | R | 无损逐像素差分图 | 0351cd9a12fcfb08e1e87153faf45723356fc31ea139101572c8d666a80c1fc2 |
| `rubric/evidence/test/shots/compact-limit-24.png` | R | 原始浏览器截图 | ba09809705a6653bbf00e7a2fcc328cb7d988dd96930e0e5edc40a2c1d444626 |
| `rubric/evidence/test/shots/compact-limit-25.png` | R | 原始浏览器截图 | f8b23a9d6350d6c7dd126463a426131aa03a2d7b091d2ed7e3347b8508ef9cc0 |
| `rubric/evidence/test/shots/compact-limit-3.html` | R | 无损逐像素差分图 | cf08b4de97a6271170ba7b22365f4c0c599c0a28d3d4c2511264ad195ad56a36 |
| `rubric/evidence/test/shots/compact-limit-31.png` | R | 原始浏览器截图 | 9c65b0eb6ea99e5c5f7c76a654f43d118bcb9ed028913131c1e7809806ff8d4d |
| `rubric/evidence/test/shots/compact-limit-4.png` | R | 原始浏览器截图 | 60b44cc3ea48050789ded73caa27630d4d813f1bed5e70e3d9d028743db80e47 |
| `rubric/evidence/test/shots/compact-minimum.png` | R | 原始浏览器截图 | d3ccf5a9bb3266248f6af1c56f262708f759d3d2345cf5ac693b8af116ad49c5 |
| `rubric/evidence/test/shots/compact-minus.html` | R | 无损逐像素差分图 | 6e53f0bc9ace6e840015842c60cc4a3cc781f9812bfcafe011fdff9d99f7cd7b |
| `rubric/evidence/test/shots/compact-missing.png` | R | 原始浏览器截图 | 0abe60b45b4cfce57f52b0b7108f5e15f59296e62de1530f9d80d6e3ee6aa336 |
| `rubric/evidence/test/shots/compact-move.html` | R | 无损逐像素差分图 | decd2c84d398a3f5c3ecedaab052f9d1ecc1e41d37e9334ae593485aa82c0eb5 |
| `rubric/evidence/test/shots/compact-next.png` | R | 原始浏览器截图 | ba645ce31e48bfe3cf04b3113fa006a69e5d5bf53e37de52ee841c623404ece1 |
| `rubric/evidence/test/shots/compact-outside.html` | R | 无损逐像素差分图 | b56554729780ba4c4426c164d9acc0733967291fc6b985bb04255b2d344e8d0e |
| `rubric/evidence/test/shots/compact-overflow-step.html` | R | 无损逐像素差分图 | a2d9ed9c411714afab71c15de494389cc81325930d81574278039fb9e0721333 |
| `rubric/evidence/test/shots/compact-overflow.html` | R | 无损逐像素差分图 | a51281a61422ce58305bc6f77ca812cfcea7819ab0a9cee01c40e3e74c0e2d3f |
| `rubric/evidence/test/shots/compact-pair-a.png` | R | 原始浏览器截图 | 6797e0347fca8d8dcaaddb56e82c34dcf037edc1fd97cfa21d1c4087e33c6a5f |
| `rubric/evidence/test/shots/compact-pair-b-reset.html` | R | 无损逐像素差分图 | be4ddebe307f3b8a174a3858ec432a2b39a51982b95bccea2d820e67187993e8 |
| `rubric/evidence/test/shots/compact-pair-key.png` | R | 原始浏览器截图 | d657372e3a1d95332c08d264a437a009b4abed39e46d443f070eeea3b8225c50 |
| `rubric/evidence/test/shots/compact-pair-reset.html` | R | 无损逐像素差分图 | bb8646cc2ffe0e44babceeb8d987aa650b1e1e5661ce5d787a4fda862977a5e3 |
| `rubric/evidence/test/shots/compact-pair.png` | R | 原始浏览器截图 | 831df41da207dc43e610b531965368ce9b5e78e083d0174b23248fb30cc8bbec |
| `rubric/evidence/test/shots/compact-plus.html` | R | 无损逐像素差分图 | cd3a556121211cc6ff7ecb2556b13b87e1f841c19281f834fd7a1e09fba57d11 |
| `rubric/evidence/test/shots/compact-preview.png` | R | 原始浏览器截图 | 2812bd2a7cbc45f70e39f9af9375ca4ad49c4600f15e8906d9fa678de8dc756f |
| `rubric/evidence/test/shots/compact-race.html` | R | 无损逐像素差分图 | b8091f47021e048d6340f1a051f6e246c2a6cc58542c40d3a483804ad95ba290 |
| `rubric/evidence/test/shots/compact-reanchor.html` | R | 无损逐像素差分图 | efaa3ea4624bc17ab3779dc07fd57da60f68b7de7a0833dd8e222c98b5f4ba86 |
| `rubric/evidence/test/shots/compact-reload.html` | R | 无损逐像素差分图 | 6eb024c674edf394abe60e980893397d517af5f985082081a1f26cc4c74bb5eb |
| `rubric/evidence/test/shots/compact-reset-1.html` | R | 无损逐像素差分图 | c8585207cbb488149571d2fb817e656d61920139e87b628f1ad60834c5581a01 |
| `rubric/evidence/test/shots/compact-resize-draft.html` | R | 无损逐像素差分图 | 502331c61c38f1c1ba9b1cb017d175ad9e73534fd6cc11a27854e0333534a5c3 |
| `rubric/evidence/test/shots/compact-stale.html` | R | 无损逐像素差分图 | 175cfc3950e149b5bbc717d0026c3250e8088fef8ad40cf1256b748b17832bfb |
| `rubric/evidence/test/shots/compact-touch-cancel.html` | R | 无损逐像素差分图 | 872c39dcc287675f620ea537e30177a2c1488c8df416d1641bf11c0a1a7e473f |
| `rubric/evidence/test/shots/compact-touch-end.html` | R | 无损逐像素差分图 | f71f3367254c7a5f33a897681fbf63558470e9d91937f3be255cb8bdce79034d |
| `rubric/evidence/test/shots/compact-touch-multi.png` | R | 原始浏览器截图 | e2c476d4fc0ef9cb7eb60be3e1643da375046dbe03769e956ae4c87474e09504 |
| `rubric/evidence/test/shots/compact-touch-preview.png` | R | 原始浏览器截图 | 1ff841b0a5695a8211407ff6fb1ca61dc07679c772e2e6895679db5844c4bf7b |
| `rubric/evidence/test/shots/compact-trim.html` | R | 无损逐像素差分图 | 40ceae278ddb95bc9cd0397b8358c2b807d85f9b1e58ce986018d078470cdf55 |
| `rubric/evidence/test/shots/compact-underflow-step.html` | R | 无损逐像素差分图 | 1eca165ced7f4d18ee537a9dc7119b9329d10d05226606e658433747b618a991 |
| `rubric/evidence/test/shots/compact-upper.html` | R | 无损逐像素差分图 | f3e983e617fc5c0f2e3e3f0bc1594c3d22babbae906bd26a6f39c4c40c9c1d59 |
| `rubric/evidence/test/shots/wide-back.html` | R | 无损逐像素差分图 | 93f0b890f7c42e73686500cc0163b71bff609f10e40aaaf366f2b1b55976e939 |
| `rubric/evidence/test/shots/wide-blur.html` | R | 无损逐像素差分图 | 284f26e227b5adba2e775946ca4021e85a540d3b28d57fb98c98376e565263c8 |
| `rubric/evidence/test/shots/wide-cancel.html` | R | 无损逐像素差分图 | 95d35f044cc72d886fdd15b4e021fd2ccbd95a36b15a15291e4909f4a26af941 |
| `rubric/evidence/test/shots/wide-copy.png` | R | 原始浏览器截图 | 86a2c54157eee47eab2b56463850dc985a5f850ba85c1bcff6bcffccf4710896 |
| `rubric/evidence/test/shots/wide-default.png` | R | 原始浏览器截图 | 67701868f63eff6365da42cb6f22b511cc50b239efbc4184f56b9b225c0dacb4 |
| `rubric/evidence/test/shots/wide-done.png` | R | 原始浏览器截图 | 50d8d295e67e6656f138b247f98b75a3058bd2063145928368c1f9c331735803 |
| `rubric/evidence/test/shots/wide-extend.html` | R | 无损逐像素差分图 | 8afb92ac998b52887f8c7d686656e322b5998242885b7fbdc6d53258d9de9700 |
| `rubric/evidence/test/shots/wide-fallback.png` | R | 原始浏览器截图 | abf54872345fc77ba9d823c0230e259a09e617869e8e28c3a3f191121f7bf4ca |
| `rubric/evidence/test/shots/wide-focus.png` | R | 原始浏览器截图 | e909b6b3fc5ff4652831f12cfd266777137bd136fa3bd02be7c270e40d76f96e |
| `rubric/evidence/test/shots/wide-guide.png` | R | 原始浏览器截图 | dd493fe5b4096d76c8e6f2cffe8770b6b963a7bc8934c2f4cbd43041d4f7ef93 |
| `rubric/evidence/test/shots/wide-invalid-0.png` | R | 原始浏览器截图 | 84269d8cb36f62fd8004a56fb5425a0a38056c46fe63a4478598d17eebf1cf90 |
| `rubric/evidence/test/shots/wide-invalid-2.html` | R | 无损逐像素差分图 | 8af996bdb9a00cef6c6e0517c8fe055d67952614ff11bc8d530e75a6c3ecb8a0 |
| `rubric/evidence/test/shots/wide-invalid-3.html` | R | 无损逐像素差分图 | d974802182012da2aa8d939ef96cae840e1e6a5c1ae14ba1ee1827b7c7b3049c |
| `rubric/evidence/test/shots/wide-invalid-4.html` | R | 无损逐像素差分图 | 83785fe637ffa53b14bc9ce2993c07752f97aade1b8510face500426d770af24 |
| `rubric/evidence/test/shots/wide-invalid-5.html` | R | 无损逐像素差分图 | 623f8c26f5f3e1d24d4a3f0f29443754a239fa226a16c49ae577c1f8beeb052b |
| `rubric/evidence/test/shots/wide-invalid-6.html` | R | 无损逐像素差分图 | 133fc068fcc8aa14163a1ebfd37f18e9b3cab85090e6ae9044c8dcaefc697b5b |
| `rubric/evidence/test/shots/wide-invalid-7.html` | R | 无损逐像素差分图 | 141a675f287f9c3e50f7b2bdfa7f96c168f1bac3dbc1dfb1c072a3338e8312f8 |
| `rubric/evidence/test/shots/wide-invalid-8.html` | R | 无损逐像素差分图 | e253968227dd07cf8a210467cbf61cb1d8e84f7e2ae24c9a06ac0bb52fe1e61a |
| `rubric/evidence/test/shots/wide-invalid-9.html` | R | 无损逐像素差分图 | b8332e1b4a1931a0b49601b0de3a77939db9dce717d4bfdb49ecffc02b2f9ec3 |
| `rubric/evidence/test/shots/wide-json-0.png` | R | 原始浏览器截图 | 275cf08256ee4313a34207ed02df01ef611b2d188aaec3da95ef9f1225e77971 |
| `rubric/evidence/test/shots/wide-json-10.html` | R | 无损逐像素差分图 | 7dad5c7212bb5d63931b2fb780145ea30f3c8ac7728a66aeb31dbc0b7ddc4e9f |
| `rubric/evidence/test/shots/wide-json-11.html` | R | 无损逐像素差分图 | 0630af1194bf74992aaeafc9ff72fd5867d7e86646dc523a68d6d5c3f64dd00b |
| `rubric/evidence/test/shots/wide-json-12.html` | R | 无损逐像素差分图 | 07d17dda7858596a1dc5278c9d6e5e57b6da72f04dc67d48c02c0e7e1088678c |
| `rubric/evidence/test/shots/wide-json-13.html` | R | 无损逐像素差分图 | eb625b38e7314828decb4313853b56954f561f5cb25f69f717512175e1d173ed |
| `rubric/evidence/test/shots/wide-json-6.html` | R | 无损逐像素差分图 | 74b5fbb2229780aea6a9bcac81bc76b937f62edf1627c7716f251661195a69f5 |
| `rubric/evidence/test/shots/wide-json-8.html` | R | 无损逐像素差分图 | 4b5873c9fcfccc84f5bccbd5ec64b1f7c2b66c34dd756b8ee1a88e29b31f5bf7 |
| `rubric/evidence/test/shots/wide-json-9.html` | R | 无损逐像素差分图 | 785c836a7ebcb25dcad08c097f77c920cba72374f19fdff9d37fe0a52d426a95 |
| `rubric/evidence/test/shots/wide-key-done.png` | R | 原始浏览器截图 | 52be61b08ffdd003ed9f06c198cc2b9801e21706324fe0dedd354ffd1cb8fab3 |
| `rubric/evidence/test/shots/wide-key-escape.html` | R | 无损逐像素差分图 | 26d6c62f1c9f9643cb721ea824c8fa6742ec464fcdb9cec699fdde6e819a012f |
| `rubric/evidence/test/shots/wide-key-preview.png` | R | 原始浏览器截图 | 39d99359d20094d22f7741f516978871d6a07eb8422f5b487d1aa62fe5e5bf1f |
| `rubric/evidence/test/shots/wide-lab-error.html` | R | 无损逐像素差分图 | fd405c3b60a3811a7831f9c84431024c270b762cc3a7a392a5713b618c9d3102 |
| `rubric/evidence/test/shots/wide-lab-reset.html` | R | 无损逐像素差分图 | 4be46fcb12c3b33ced72cbbe27ec43a770cf06c8ad796362dbf6f867be13e700 |
| `rubric/evidence/test/shots/wide-lab.png` | R | 原始浏览器截图 | 0f8ba596e127f8ef7f164e788a38abc18911d82c2c8c5b9ab5230345ab437292 |
| `rubric/evidence/test/shots/wide-leave.html` | R | 无损逐像素差分图 | fd070b45895e5d05f97ec75c87e7bcaea9fa7900b46f682a23b1b5438a1c9634 |
| `rubric/evidence/test/shots/wide-limit-1.html` | R | 无损逐像素差分图 | 40fa6d27fca0482ad31c2b4bb43e4e66546faa3926df2dd837c7d5e22f585d72 |
| `rubric/evidence/test/shots/wide-limit-10.png` | R | 原始浏览器截图 | 9490c602adfb54a1ed463d8193b44f99e02c936192418223ad831b2f4dddd81b |
| `rubric/evidence/test/shots/wide-limit-11.html` | R | 无损逐像素差分图 | 25146c65fd91d7608ac8778b883505cb70103afc1e4910017afbb27cc7961a60 |
| `rubric/evidence/test/shots/wide-limit-17.png` | R | 原始浏览器截图 | c52c77453bbc0805af705bf0994addf00359200b66835998602c418ae21342f7 |
| `rubric/evidence/test/shots/wide-limit-18.png` | R | 原始浏览器截图 | e9887bf78c14e38a6f208d20c4fceaf01d97f9b3c8614ff8b2b5e6b262a53470 |
| `rubric/evidence/test/shots/wide-limit-24.png` | R | 原始浏览器截图 | cfb5bc36179f2837cd42efca2bd66d18c5eb84e852df645ab82e0734adfee2d2 |
| `rubric/evidence/test/shots/wide-limit-25.png` | R | 原始浏览器截图 | bcb53e96b0ec412e2ce3d5783bc3ad04d2fc4e5f673b93ed2d5738724a39dffe |
| `rubric/evidence/test/shots/wide-limit-3.html` | R | 无损逐像素差分图 | 06b7fc913cd2f2b87bb5517f11e3472eb2aba882195605f3b717328b14b34d74 |
| `rubric/evidence/test/shots/wide-limit-31.png` | R | 原始浏览器截图 | 3bd1cd3291b5c0d472bfea0183c53d18d8cdb14029601f931d8fef9985b3c21f |
| `rubric/evidence/test/shots/wide-limit-4.png` | R | 原始浏览器截图 | b51acaa9f5d05c9abb152bcf1e09d054bd53a1c1c82f186bf2fa5354030b7253 |
| `rubric/evidence/test/shots/wide-lost.html` | R | 无损逐像素差分图 | 7fed0abc490168834a665c25081eaf1d99001e3ef2c6b5cfced552ec2f78ea3a |
| `rubric/evidence/test/shots/wide-minus.html` | R | 无损逐像素差分图 | 4cbb809758507dc1459d112c2f28a73c6c2c93431dc20cf314f54bba57fcb0c9 |
| `rubric/evidence/test/shots/wide-missing.png` | R | 原始浏览器截图 | be1c8202d70aefe339e32e6dd2f93019b4b8d66e2d6a8e43efaf0d1bb6d1788e |
| `rubric/evidence/test/shots/wide-move.html` | R | 无损逐像素差分图 | 0ac2ab14cea9034fb6696f55ca4a6b7b9f31511ac2d4ba9631a7ed31b0251cc2 |
| `rubric/evidence/test/shots/wide-next.png` | R | 原始浏览器截图 | 3072d185357cdee2430f49fcb5fcefbaf29284995fd1e7b03c697326d82f5c61 |
| `rubric/evidence/test/shots/wide-overflow-step.html` | R | 无损逐像素差分图 | aca3c44ae0ad03d170f9499119dcf2f0ca95acd3f3731b917b3775ca169649b7 |
| `rubric/evidence/test/shots/wide-overflow.html` | R | 无损逐像素差分图 | 9bae4dda51256a0c15e3d3c34ab86dc9d21adc7c04d1b880e57862c96a859a51 |
| `rubric/evidence/test/shots/wide-pair-a.png` | R | 原始浏览器截图 | 1e437226f20bd7c43d43d5517c29c1438d0a77c361d8723bab80c78629ad3f67 |
| `rubric/evidence/test/shots/wide-pair-b-reset.html` | R | 无损逐像素差分图 | 9c8f9916b3e4469cc206cbf5f655c8df6163b869e4f638aba18b72587ab3cb46 |
| `rubric/evidence/test/shots/wide-pair-key.png` | R | 原始浏览器截图 | f6dace680b85617e89e0ac37a5e60b1584bf718bb1a82a5596beaf6ebff37a8e |
| `rubric/evidence/test/shots/wide-pair-reset.html` | R | 无损逐像素差分图 | 96ccc229e837db0163ff856c06e2b8449048c2283dd8bd3d76d72e7f909a309a |
| `rubric/evidence/test/shots/wide-pair.png` | R | 原始浏览器截图 | 8e9fe05c13852d8a65830e90c6429d95b1c3ccda96a20af49c0ce16d3d964ae2 |
| `rubric/evidence/test/shots/wide-plus.html` | R | 无损逐像素差分图 | 31866274c902789db64c4b8ea3f41c30b0e3002f04a68f97e0dbb403d4ef2a68 |
| `rubric/evidence/test/shots/wide-preview.png` | R | 原始浏览器截图 | bb609bccf9575bb766b6dca1179478cfd5781c0e61ee3b59949bba8a41926fe9 |
| `rubric/evidence/test/shots/wide-reanchor.html` | R | 无损逐像素差分图 | bcfece18f4c67ba2b2799f8135ce4150e98b0571c62e4ce524d4bd76a56fdafa |
| `rubric/evidence/test/shots/wide-reload.html` | R | 无损逐像素差分图 | 59e8b887bf91157761c76e4b64a3ba0b87dcf4b771ccab4f1a198c63c99799f7 |
| `rubric/evidence/test/shots/wide-resize-draft.html` | R | 无损逐像素差分图 | c032e4b9203c06b27a26a11f89eb4dc534eabb617ac81c5ddf92369e8dcc013c |
| `rubric/evidence/test/shots/wide-resize.html` | R | 无损逐像素差分图 | fa8ccb4bd7edf8ab67de6bdf1af1248106bb6e32bf64cff2b685175d61735255 |
| `rubric/evidence/test/shots/wide-right.html` | R | 无损逐像素差分图 | 29a86330b3c99ae3357663080af8654baeeda7aa776bd8e50f8865a0f13d66d9 |
| `rubric/evidence/test/shots/wide-stale.html` | R | 无损逐像素差分图 | 3b23502a4e290aeed825dd194b2bf306cbbe9ca6d8c3655d129b2fb72236b65a |
| `rubric/evidence/test/shots/wide-trim.html` | R | 无损逐像素差分图 | 3b5a9823cf02d29f42a0defa4fbde21899cd3c63aa982033ecd3899ab682275b |
| `rubric/evidence/test/shots/wide-underflow-step.html` | R | 无损逐像素差分图 | a91f2561feb2cdbdaa7498938c511489ada8fdfa6028be6c76cc69b01ba0ba31 |
| `rubric/evidence/test/shots/wide-upper.html` | R | 无损逐像素差分图 | 18b0580ae095a80d8724996a1075555ebcc6dd8d66a43ee12fc5f15ed060d6c7 |
| `rubric/evidence/test/visual/compact-default.json` | R | 锚点与图像差异记录 | b9316e7030890670f6b0655007a4547f6d6aeeabc285fe5d0ea31298eab83692 |
| `rubric/evidence/test/visual/compact-done.json` | R | 锚点与图像差异记录 | 3cde0b725368433c8164d1094a073239a2a7d3c2d302c02386b2e29d1ef36364 |
| `rubric/evidence/test/visual/compact-focus.json` | R | 锚点与图像差异记录 | 034e4f26efb15b5fb818e85de9ebdd20d86ebaa315a36908257d055db1ade79b |
| `rubric/evidence/test/visual/wide-default.json` | R | 锚点与图像差异记录 | 45f0b35375995d3ab3940fb286f41c271be78107e920ac11a04528d60fe7d35f |
| `rubric/evidence/test/visual/wide-done.json` | R | 锚点与图像差异记录 | db5b70181d33628d1583c8677b49dcfca64b8a95a34519519b27dc13e0fae780 |
| `rubric/evidence/test/visual/wide-focus.json` | R | 锚点与图像差异记录 | 60b1710b9ab321063e3ad18f19b6e27a63b043daafdd480336661bbeed768142 |
| `rubric/expected.json` | D | 独立周表和坐标期望 | fff6cf8c8829b204e8922d71cd35592e06c84753aae616d4346a9266f97c5e0e |
| `rubric/licenses/playwright/LICENSE` | P | 上游许可与通知原件 | 45873d00a0dd243596deb4aa23b2493b3d1f0671921bf2538ea431d7380220eb |
| `rubric/licenses/playwright/NOTICE` | P | 上游许可与通知原件 | 6d602191187b35b9b01d2cffa01c8469c2c8d9de8a96f1bf868e0f264f51c81d |
| `rubric/licenses/playwright/ThirdPartyNotices.txt` | P | 上游许可与通知原件 | b17ac0bd6f4b8207e440639cc8e0ba1bf1d9eaf9b12236764ab93b346c7abd8e |
| `rubric/licenses/playwright/lib/matchers/expect.js.LICENSE` | P | 上游许可与通知原件 | 1430642774a958cc1734cf56f0b05d3d4c03a17205e83b0f14bf172a1d9767ad |
| `rubric/licenses/playwright/lib/transform/babelBundle.js.LICENSE` | P | 上游许可与通知原件 | 2018f402988d0cff56531005b77bce7c2816a34d0c157ecb510043abd41b1ad3 |
| `rubric/licenses/playwright/lib/transform/esmLoader.js.LICENSE` | P | 上游许可与通知原件 | 474a8373ea4d980c07874bffb7c47b057eb2aa4fe5917cf67e3d3035e7322c38 |
| `rubric/licenses/playwright-core/LICENSE` | P | 上游许可与通知原件 | 45873d00a0dd243596deb4aa23b2493b3d1f0671921bf2538ea431d7380220eb |
| `rubric/licenses/playwright-core/NOTICE` | P | 上游许可与通知原件 | 6d602191187b35b9b01d2cffa01c8469c2c8d9de8a96f1bf868e0f264f51c81d |
| `rubric/licenses/playwright-core/ThirdPartyNotices.txt` | P | 上游许可与通知原件 | a549d329bad8806fe279f0ecae0fc0270dec7e7c2dc8ec10f90e394f7c32b144 |
| `rubric/licenses/playwright-core/lib/serverRegistry.js.LICENSE` | P | 上游许可与通知原件 | 3098a6efcbc11752cbdf6075fa65480f5470f78c8d981fab9c0796dc9a41cefe |
| `rubric/licenses/playwright-core/lib/utilsBundle.js.LICENSE` | P | 上游许可与通知原件 | 028005f9a80aa21866d959a6feca478bdf4d3563e773641196dcfc84917aef4f |
| `rubric/licenses/playwright-core/lib/webp_codec.LICENSE` | P | 上游许可与通知原件 | 995c7ee35aceb7666829b7a501ca89c0864e12b493c1174b155774ab1e03d831 |
| `rubric/licenses/pngjs/LICENSE` | G | 上游许可与通知原件 | be75ef59c5cf59715588a17a82dff7dd3e83c4dba3c458676bb9311e05fbedc5 |
| `rubric/runtime/ABOUT` | T | 本地工具链声明原件 | 34d078ce3003087a8374e7c6156fda374769b8047d6ddaf419d66414aa48edfb |
| `rubric/runtime/LICENSE.headless_shell` | T | 本地工具链声明原件 | f5d3cd442a4545cc294c98126ffc4718f4c931ce2b34648321e066cc99b23ec7 |
| `rubric/runtime/LICENSE.node` | T | 本地工具链声明原件 | c738ae413cf561f174e34f6961f8ca458aae2369a73640dda6234c629b98bcc4 |
| `rubric/runtime/LICENSE.npm` | T | 本地工具链声明原件 | 7610d223851f421d315df5e77974f1c68a04b97e02060e5bbbcf13d95e3ca257 |
| `rubric/tests/archive.mjs` | O | 浏览器测试、证据封装或审计逻辑 | 95e933378730a97e6d72a5f43219be8eb6a2cd02cc1345bdc28aaffe4f2a0ca4 |
| `rubric/tests/audit.mjs` | O | 浏览器测试、证据封装或审计逻辑 | 77766ae7878145a15935999de9cebee167a3894241752a1a990ae0c61a6e6ceb |
| `rubric/tests/inspect.mjs` | O | 浏览器测试、证据封装或审计逻辑 | f79472c92bd4cb867c9b4a28ff3ae1acf67066b71230a7a66f1669e0412f2267 |
| `rubric/tests/pixels.mjs` | O | 浏览器测试、证据封装或审计逻辑 | 7e83730767f2e368e99c632260fdb70facb2a00d942a7ccc7a3d1abf4feee4df |
| `rubric/tests/run.mjs` | O | 浏览器测试、证据封装或审计逻辑 | fc8ad37f1e27c4da7978b2cab15187484b2ab772da458aa841c6eb44f55fa66a |
| `rubric/tests/scenario.mjs` | O | 浏览器测试、证据封装或审计逻辑 | 4e0485f3bc7107c36776a4bf69c11e479c6c4130b5f669021b51a071b2c0d706 |
| `rubric/tests/smoke.mjs` | O | 浏览器测试、证据封装或审计逻辑 | 3c114883218b2a31d7779e5d65850a374798b22aa1c5242621823dc800a746b3 |
| `rubric/tests/support.mjs` | O | 浏览器测试、证据封装或审计逻辑 | d8c99201bd75bd19d9a9f0a4b20e33329c6fb9c396488db2f44031caac0d30fe |
| `rubric/uniqueness.md` | O | 题材独立性对照 | 6e33046ed87e605d791a0e9b409938ae75c8cecd99e7a5befd799b928e5dd3ce |
| `verify.mjs` | O | 根目录空环境复验入口 | af1792fee9f32a9d66898536e1c320217640c2362932b683a84c9e8a173eb652 |

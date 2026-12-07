# tooling

所有方案共用的脚本，每个都能单独跑，也能 `npm run` 一次跑完。命令清单看根 `package.json` 的 `scripts`；哪些工具只处理带某个文件的方案见 `docs/architecture.md`「新方案怎么起」。通用参数：`--scheme <名字>` 只处理一个方案，`--out <目录>` 改输出位置，`--verbose` 列出检查的每一项。依赖写 `^x.y.z`，Node 以 `.nvmrc` 为准，第一次用见根 `README.md`。

## 生成源文件（写进 `schemes/`）

| 脚本 | 做什么 |
| --- | --- |
| `graphic/` | 生成 Vermilion 图形语言的 SVG、内容图标清单、动效片段，更新 `marks/manifest.json` |
| `marks/derive.mjs` | 由已批准资产派生新资产（规格 `marks/derived.json`）：文字转曲线（只用 `type/fonts.json` 登记的 OFL 字体，fontkit 排字）、默认分享图、文章分享图与水印模板 |
| `handmade/marks.mjs` | 带 `marks/art.mjs` 的方案（Pomelo）的手作资产 |
| `pith/` | Pith 的图形：`glyphs.mjs` 是几何的唯一一份（Pith Explore 的生成器也从它取），`build.mjs` 写出 `schemes/pith/marks/` |

四个都带 `--check`：只比较、不写，对不上退出码 1（同步时在 tag 里跑）。`graphic/`、`marks/derive.mjs`、`handmade/marks.mjs` 拒绝覆盖已批准的文件（`handmade/marks.mjs` 只改了换色挂钩的除外）。

## 构建（写进 `dist/`）

| 脚本 | 做什么 |
| --- | --- |
| `tokens/build.mjs` | token JSON → 网站方言（`--color-*`）、TS 常量；方案在 `targets.json` 声明 `pomelo` 才另出 Pomelo 方言。多套配色时用 `data-palette` 切换 |
| `handmade/texture.mjs` | 纸纹小块，存成可平铺的 PNG，`build:ds` 内联进 `bundle.css`；页面上不放实时滤镜（WebKit 里是 CPU 逐像素算） |
| `handmade/build.mjs` | 手作零件样张，逐配色、逐明暗；算法在 `line`、`sticker`、`frame`、`paint` 四个模块 |
| `render/marks.mjs` | 复制资产，按清单 `renders` 导出 PNG，`colorMode: roles` 的出上好色的 `themed/`，出分享图和水印示例 |
| `render/motion.mjs` | 动效零件逐帧定格，合成 GIF 与逐帧总览图；参数写在零件的 `capture`、`requires`、`files.site`；bench 的 Motion Deck 调同一个 `renderPart` |
| `catalog/build.mjs` | 目录页 `dist/catalog/index.html`，要在检查之后跑才带检查结果 |
| `design-system/build.mjs` | 方案 `tokens/` 与 `design-system/` → Claude Design System 的文件；`bundle.css` 里的 `/* @generate motion */`、`/* @generate palettes */` 由它填；`system.json` 写了 `bundle` 的用 `bundle.mjs` 打包并在 vm 里逐字比对 |
| `design-system/check.mjs` | 按 Design System 页的方式渲染每个组件预览，明暗各一张，报脚本错误、横向溢出、没画上的手画零件（要联网取字体） |
| `atlas/build.mjs` | 把 Atlas 设计打成一个文件（排在 `build:ds` 后面）；`--freeze <设计>` 冻结成 `atlas/releases/`（冻结过源又改了会拒绝：升版本）；`--check` 核对快照校验和 |

## 检查

| 脚本 | 做什么 |
| --- | --- |
| `qa/check.mjs` | 质量检查：资产校验和、颜色写死、生成器一致、分享图示例、APCA、体积预算、动效规则、渲染合理性；`--origin <消费方目录>` 只读对照消费方现用的文件。结果写进 `dist/<方案>/qa-report.json` |
| `qa/watermark.mjs` | 作品水印检查，只用假图 |
| `qa/all.mjs` | `npm run all`：一步步跑构建和检查（前一步没过就停，同一时间只跑一遍），结果写进 `dist/qa/run.json`；发版前跑 |
| `qa/determinism.mjs` | 同一份源导出两次，逐字节比 |
| `qa/canvases.mjs` | 把工作区复制到临时目录，按 `GENERATORS` 重跑各画布的生成器，和真的 `canvases/` 逐文件比（`canvas.json` 只比内容）；新画布有生成器就登记，冻结的不登记；`--canvas <名>`、`--keep` |
| `qa/canvas-lint.mjs` | 画板根是 `.bd` 的样稿的版面检查，给页的 `lint.mjs` 调（`dw check` 会跑各页的 `lint.mjs`） |
| `qa/motion-parity.mjs` | 网站现用的动效是否与零件逐像素一致（只读），比较什么写在零件的 `parity` |

## 同步与运行时模块

| 路径 | 做什么 |
| --- | --- |
| `sync/sync.mjs` | 单向同步（`docs/adoption.md`）：tag 经 `git archive` 导出，先跑生成器 `--check`，再构建，把 `sync.json` 登记的文件复制到消费方，写 `VERSION`、`README.md`、`SHA256SUMS`。只同步 approved 的资产和零件；tag 名必须是 `<方案>-v<version>`；构建要浏览器时加 `VA_BROWSER_CHANNEL=chrome`；只在 Mac 上跑；目标与上次校验和对不上就停（`--force` 跳过）；`--check` 只核对，加 `--tag` 再与该 tag 的构建逐字节比；`--dry-run` 只列文件 |
| `og-card/` | 文章分享图生成模块（同步到消费方运行）：resvg（wasm）出 PNG，不依赖浏览器，两次逐字节一致 |
| `watermark/` | 作品水印生成模块（同步到消费方运行），只依赖 sharp；`fake-images.mjs` 是假图，只在本仓库用 |
| `lib/` | 共用函数：路径与哈希、`common.mjs`，浏览器启动、GIF 编码、逐帧采集 |
| `fonts/subset.mjs` | TrueType 子集：`node tooling/fonts/subset.mjs <原字体.ttf> --text <放着要留的字的文件> --out <输出.ttf>`；生成器经 `canvases/_lib/root.mjs` 的 `rootImport` 引。保留字名的字体（得意黑这类）别做子集 |

## 确定性

`lib/browser.mjs` 启动浏览器时固定加 `--disable-gpu`，所有截图走软件栅格。不要去掉。

- **为什么**：Mac 上的 Chrome 默认 GPU 栅格（Skia Graphite + Metal），同一份源渲染两次结果可能不同，多等也解决不了。
- **截图前先等两帧**：`setContent` 之后先调 `lib/browser.mjs` 的 `nextFrames`（等两次 `requestAnimationFrame`）再截图；新开浏览器的第一个页面，视口最下面 87 像素有时还留着没画完的一帧。动效逐帧导出本来就先等两帧（`settle`）。以后新写截图的代码也照做。
- **动效逐帧导出**（`render/motion.mjs`）：`setContent` 之前先 `freezeTimeline`（文档时间停住，一打开就循环的动画不会先跑一段），`captureFrames` 传 `fresh: true`（每帧把 `#stage` 换成新副本、步骤从头重放：定格中的合成层栅格比例跟着前几帧走，新副本没有前几帧）。两样都不要去掉；实时播放（bench 的 Motion Deck、`qa:parity`）不走这条。
- **和已发版本的关系**：已发版本里经浏览器渲染的 PNG 都是软件栅格的结果，用 GPU 栅格时 `sync --check --tag` 和 Design System 的上传记录都对不上。
- **旧 tag**：`vermilion-v1.5.0` 及更早的 tag 里没有这个开关，`--check --tag` 可能报 `og-default.png` 和 `SHA256SUMS` 不同，不代表网站副本被改过。核对旧 tag 时用带开关的启动脚本：

```bash
mkdir -p scratch && printf '#!/bin/bash\nexec "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --disable-gpu "$@"\n' > scratch/chrome-nogpu.sh && chmod +x scratch/chrome-nogpu.sh
```

```bash
VA_CHROMIUM="$PWD/scratch/chrome-nogpu.sh" npm run sync -- --scheme vermilion --to personal-website --check --tag vermilion-v1.5.0
```

- **没解决的**：浏览器版本没固定（`VA_BROWSER_CHANNEL=chrome` 跟系统 Chrome），Chrome 更新后字节可能变。`sync --check --tag` 报图片不同时，先用 `lib/gif.mjs` 的 `diffPng` 量差多少，再判断是版本差异还是副本被改。

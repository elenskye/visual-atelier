# tooling

所有方案共用的脚本，每个都能单独跑。有哪些命令看根 `package.json` 的 `scripts`，每个脚本做什么、有哪些参数看它开头的注释；哪些只处理带某个文件的方案见 `docs/architecture.md`「新方案怎么起」。通用参数：`--scheme <名字>` 只处理一个方案，`--out <目录>` 改输出位置，`--verbose` 列出检查的每一项。

这里只写要知道的先后和约束。

## 生成源文件（写进 `schemes/`）

`graphic/`（Vermilion 图形语言、内容图标、动效片段）、`marks/derive.mjs`（由已批准资产派生：文字转曲线、分享图、文章分享图与水印模板）、`handmade/marks.mjs`（Pomelo 的手作资产）、`pith/`（Pith 的图形，`glyphs.mjs` 是几何的唯一一份，Pith Explore 也从它取）。

- 四个都带 `--check`：只比较、不写，对不上退出码 1（同步时在 tag 里跑）。
- 前三个拒绝覆盖已批准的文件（`handmade/marks.mjs` 只改了换色挂钩的除外）。只有画面完全不变的修正（几何、参数都没动，比如只差 `aria-label`）可以临时改 `proposed` 生成、再改回 `approved`，原来的批准记录留着，另写这次是谁、为什么；别的变化都要站主重新批。
- 要改已批准的图标，开新名字（`hard-drive-v2` 这种），旧的留着，清单里记被谁取代；`handmade/` 的用 `seed` 字段让线的种子照旧名字算，没动的线逐字节一样。

画图形踩过的坑：

- `handmade/` 的实心小点（`dots`）半径 ≤ 0.9 画不出来：`handFill` 每三个取样点留一个，只剩两个点、没有面积。新画的取 1.1 以上。
- SVG 元素上的 CSS `transform` 会盖掉它自己的 `rotate` 属性：要同时有静态旋转和动画，旋转放在外面一层 `<g>`。
- 页面上不放实时的 SVG 滤镜（WebKit 里是 CPU 逐像素算），纸纹用 `handmade/texture.mjs` 算好的平铺小块。

## 构建和检查（写进 `dist/`）

- 先后：`build:ds` 要用 `build:marks` 的产物；`build:atlas` 排在 `build:ds` 后面；`build:catalog` 在 `qa` 之后跑才带检查结果。`npm run all` 已经排好，前一步没过就停。
- `check:ds` 要联网取字体。
- `qa/canvases.mjs`（`check:canvases`）：把工作区复制到临时目录重跑各画布的生成器，和真的 `canvases/` 比。新画布有生成器就登记进它的 `GENERATORS`，冻结的不登记。
- `qa/check.mjs`、`qa/motion-parity.mjs` 加 `--origin <消费方目录>`：只读对照消费方现用的文件和动效，发现被手改或没跟上。不带 `--origin` 会跳过这项、照样算通过。
- `atlas/build.mjs --freeze <设计>` 冻结成快照，冻结过、源又改了会拒绝：升版本。
- `fonts/subset.mjs` 做 TrueType 子集；保留字名的字体（得意黑这类）别做。

## 同步与运行时模块

- `sync/sync.mjs`（`docs/adoption.md`）：只同步 tag 里的版本，只在 Mac 上跑；单个登记的资产和动效零件必须是 approved，但整份 `bundle.css` 不逐个查（`@generate motion` 会把待批的零件也带进去，Pith 就是这样同步的），构建要浏览器时加 `VA_BROWSER_CHANNEL=chrome`；目标与上次校验和对不上就停（`--force` 跳过）。
- `og-card/`、`watermark/`：同步到消费方、在消费方构建时运行的模块，不依赖浏览器；`watermark/fake-images.mjs` 只在本仓库用（站主的作品不进仓库）。

## 确定性

`lib/browser.mjs` 启动浏览器时固定加 `--disable-gpu`，所有截图走软件栅格。不要去掉。

- **为什么**：Mac 上的 Chrome 默认 GPU 栅格（Skia Graphite + Metal），同一份源渲染两次结果可能不同，多等也解决不了。已发版本里经浏览器渲染的 PNG 都是软件栅格的结果，用 GPU 栅格时 `sync --check --tag` 和 Design System 的上传记录都对不上。
- **截图前先等两帧**：`setContent` 之后先调 `lib/browser.mjs` 的 `nextFrames` 再截图；新开浏览器的第一个页面，视口最下面 87 像素有时还留着没画完的一帧。以后新写截图的代码也照做。
- **动效逐帧导出**（`render/motion.mjs`）：`setContent` 之前先 `freezeTimeline`（文档时间停住，一打开就循环的动画不会先跑一段），`captureFrames` 传 `fresh: true`（每帧把 `#stage` 换成新副本、步骤从头重放：定格中的合成层栅格比例跟着前几帧走，新副本没有前几帧）。两样都不要去掉；实时播放（bench 的 Motion Deck、`qa:parity`）不走这条。
- **没解决的**：浏览器版本没固定，Chrome 更新后字节可能变。`sync --check --tag` 报图片不同时，先用 `lib/gif.mjs` 的 `diffPng` 量差多少，再判断是版本差异还是副本被改。

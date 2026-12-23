# motion

每个零件一个目录，规格、触发和减弱动效的回退见它的 `motion.json`；用在哪、准入和时长例外见 `DESIGN.md` §5。

- 图形语言的几个零件（分类图形悬停、分区装饰、加载圆相、描边绘制、404 入场、文末落款），HTML 片段由 `npm run build:graphic` 生成，不手改；CSS 与 `motion.json` 是手写的，依赖 `marks/graphic/graphic.css`。
- `category-glyph-hover/single/` 是单个类别的片段，卡片里一次只放一个时取它。
- `visit-once.js` 是共用的「同一次访问」标记（同一个标签页），放在页面 `<head>` 里；同一次访问的后续页面根元素带 `data-va-visited`，`count-up` 据此直接显示终态。`section-deco-intro/section-deco-intro.once.js` 做的是同一件事，二者取一。404 插图不受它限制，每次打开都写。
- `motion.json` 的 `files.site` 是给网站用的片段，`files.html` 给目录页与导出用：`end-mark` 前者三版放在一起由脚本挑一版，后者三版并排。
- `logo-route`、`link-underline` 提取自网站，`npm run qa:parity -- --origin <网站目录>` 只读核对网站现用的实现是否仍与零件逐像素一致。
- 同页放多个内联 SVG 时，遮罩的 id 要各自唯一。

# history

更早的逐条记录（计划、验收、每一轮的检查数字、三家 Agent 的评估）都在 git 历史里：`git log -- history/`，用 `git show <提交>:history/<文件>` 读。这里只留删了会影响开发的线索。方案自己的历史在各 `schemes/<方案>/history/`。

## Git 和版本

- 站主 2026-11-24 重建了 Git（`git init` 后重新提交）。之前的提交、方案 0.x 的 tag 只在站主留的旧 `.git` 备份里，文档里写过的旧提交号（`546725d`、`aa08c37` 这类）和 `0.14.0`、`atelier-v1.0.0` 都不用查了。
- 现在的 tag 只有 `v1.0.1` 起的仓库版本，加方案的 `pomelo-v1.0.0`～、`pith-v1.0.0`～、`peck-v1.0.0`、`vermilion-v1.5.0`；这几个 1.0.0 级的是重建 Git 时按当时的版本补打的。要查 Pomelo 0.x、Vermilion 1.0–1.4 的老版本，只能翻 `CHANGELOG.md` 的表，tag 没有。

## 同步给消费方

- `sync.json` 一个文件一行。新加了资产、图标、说明文件，**要在 `sync.json` 加行，不加就不会同步**：`pomelo-v1.0.3`（5 张动作图）、`pith-v1.5.0`（图片图标）都漏过，补行后重打了 tag（tag 没推过才能重打）。打 tag 前跑 `sync --check`。
- 方案发版的 tag 由做这套方案的会话在提交后打；站主推送。

## 图标和资产

- 手画的实心小点（`dots`）半径 ≤ 0.9 画不出来：`handFill` 每三个取样点留一个，只剩两个点、没有面积，小图标里看不见。新画的小点半径取 1.1 以上；已批的图标要改，照「已批不改几何」开新名字（`hard-drive-v2` 这种），用 `seed` 字段让线的种子照旧名字算、线逐字节一样，旧的留着并在清单里记被谁取代（Pomelo 1.0.4 就是这样处理磁盘、日历、是什么、问我四个）。
- 已批的资产生成结果一变，`tooling/handmade/marks.mjs` 就报错、不覆盖。真要改（比如只差 `aria-label`）：核对几何不变，临时改 `proposed` 生成再改回 `approved`，批准记录里写这次是谁、为什么。
- Pith 的一笔画细线：描边的虚线每段重新起算，所以 `pathLength` 要以「最长那段记作 1」算（`stLength()`），否则几段的细线悬停时 0.1 秒就写完了。
- SVG 元素上的 CSS `transform` 会盖掉它自己的 `rotate` 属性：要同时有静态旋转和动画，旋转放在外面一层 `<g>`（Pith 生长阶段的八片瓣叠成一片就是这个）。

## 渲染和运行

- WebKit（Pomelo、Pith 的 WKWebView）里整页的 SVG 滤镜、很多元素同时 `transition` 颜色变量都会掉帧（见 `schemes/pith/DESIGN.md` 第 7 节、`tooling/README.md` 纸纹那一行）；动效的流畅度要在 WKWebView 里量，不能只看 Chrome。
- 无头 Chrome 在 Linux 容器里窗口小于约 500px 时没有能截的画面，截图超时：`bench/src/server/headless.js` 的窗口至少 800 × 600，视口照旧按板的大小。容器里没有 Pomelo 用的 Mac 字体，`dw check` 会报「字被裁掉一截」，不是板的问题。
- Antigravity 不读工作区根上的 `.agents/mcp_config.json`，只认工作区插件 `.agents/plugins/dw/`（`bench/README.md`「MCP」）；Codex 不问就只用标了 `readOnlyHint` 的工具。
- 预览面板藏着时动画不走：动效的手感只能由站主在 bench 里点 PLAY 看，Agent 用 `dw frames` 看时间线，没目视的写进交付说明。

## 画布和探索

- Phase 5 的教训（三家 Agent 做 Pith 方案，站主一个都没挑）：简报里全是形容词、没有反例，三家都收敛到旧纸底、苔绿、衬线标题、三栏骨架；第一轮就上生成器、字体子集、APCA 门槛，工程量压过设计量。办法已落在 `skills/design-craft/`、`canvases/README.md` 的两档门槛、`dw frames`；评估几家的版本先遮掉颜色和字体看骨架。
- 给几家各做一版的任务，说明里要拿来比的东西放在对方不用读的文件里，别写「别看某某」（Argon 读到了 Claude 的图标几何）；要原样搬进方案的东西，字段名写死、给一个例子（Argon 把 `for` 改成了 `lucide`，搬进方案要改名）。已写进 `docs/sessions.md`「第二条线」。
- 问卷页的云端存储：`window.claude` 比页面脚本晚出现，模板用 `connectDb()` 轮询；源码要照字面留着 `window.claude.use(`，本地 `dw serve` 只认这几个字才注入（`skills/questionnaire/SKILL.md`）。
- `dw check` 遇到 Chrome 的报错页要报错、不能当通过（沙箱拦了本机端口时 Chrome 会给一张报错页）：`headless.js` 看 `errorText`、`chrome-error://` 和 HTTP 状态，改这里要保住这三条。

## 授权和分工里别处没有的

- Pith 在 Atelier 里的 `pith-wonder-<名字>`：用别的项目的设计系统就复制一份新方案，原方案不动；App 的 `pith` 和 WonderLab 的 `pith-wonder-*` 不共用。

# ROADMAP

visual-atelier 自己的状态和计划（Pomelo、Pith 的计划在各自的仓库）。结果的摘要在 `CHANGELOG.md`，历史归档见 `history/README.md`。方案的版本号各记各的，和仓库的版本号分开。

## 现在

- **仓库 `1.0.7`**：版本记录见 `CHANGELOG.md`。
- **方案**（每个方案一行，各会话只改自己那一行）：
  - **Vermilion** `1.5.0`：网站线上在用，没有新工作。
  - **Pomelo** `1.0.4`：已同步进 Pomelo；方案和设计由 Pomelo 的会话做（`schemes/pomelo/DESIGN.md`、`canvases/pomelo-explore/README.md`）。
  - **Peck** `1.0.1`：留档。Peck 的仓库已经停止开发并删除（2026-12-17 站主定），方案、Design System、画布留作别的仓库和以后开发的参考（`schemes/peck/CLAUDE.md`）。
  - **Pith** `1.13.2`：跟着 Pith 3.4.1（每一版在 `CHANGELOG.md`「方案版本」），视觉基线和开发说明在 `schemes/pith/DESIGN.md`。待批：`stage-grow`、palette-lake 1.2.0、1.1.0 起的新组件、两层选框 `Pick`、Design System 的 Tile、Effect、GlyphPick、Flow 四个组件。WonderLab 的 `pith-wonder-*` 等 Pith 做到 WonderLab 再起。
- **几个会话一起做**：本仓库、Pomelo、Pith 各一个（`CLAUDE.md`「几个会话怎么分」、`docs/sessions.md`）。

## 接下来

- **本仓库**：没有排期的本体开发；Pomelo、Pith 用的时候发现工具、Skill 不顺，回这里改。
- **以后**（没排期）：Vermilion 的新工作（网站、PPT、动图）；MCP 接 Pomelo 的柚子。

## 知道的限制

- **第一次要联网**：画布运行时的 React、Google Fonts 联网取过一次才存进 `bench/.cache/cdn/`；新机器先联网跑一次 `node bench/bin/dw.js offline`。
- **浏览器版本没固定**：渲染跟着系统的 Chrome 走，Chrome 更新后 PNG 的字节可能会变（`tooling/README.md`「确定性」）。云端容器里没有 Chrome，用预装的 Chromium（`docs/sessions.md`），也没有 Mac 系统字体：pomelo-explore 有 3 张板在那里报「字被裁掉一截」，在 Mac 上不会。
- **`page-stack` 的 GIF 偶尔两次导出不一样**（Pomelo 的动效零件）：机器忙的时候，Chrome 给定格中的合成层栅格化的结果有两种，右上角翻转的小图标边缘差几十个色阶；`npm run qa:determinism` 偶尔会报它。别的动效导出时间停住、每帧用新副本（`tooling/lib/motion-harness.mjs` 的 `freezeTimeline`、`fresh`），逐字节一样。
- **导入**：Claude 导出的单文件 HTML 没有画布的排布、页和便签，`dw import` 按每行 4 张排开。
- **只在本机的**：界面里的「版本」只有 `.versions/` 存过的；Tweaks 只记在这台电脑的浏览器里；本地的页面存储只有站主一个人（`user` 永远是 `local`）。
- **`dw frames` 只为看**：按真实时间截，误差一两百毫秒，两次不保证一样。
- 画板模板里 `<img src="{{src}}">` 这类占位符会让浏览器先请求一次字面地址；本地服务回空响应，自检不算它。
- **几份 bench 各用各的端口**：主工作区 4321；第二条线的 worktree 见 `docs/sessions.md`。

## 已拍板的决定

只记跨方案、别处没写的；方案自己的在它的 `DESIGN.md`。

- **范围**：Vermilion 只用于个人网站和站主同一身份对外的 PPT、动图；Pomelo 另建方案。
- **产出**以静态图和 GIF 为主，暂不做视频；**素材**以几何和代码生成为主，没有手绘素材。
- **探索**：样稿放在 Claude 画布格式的画布上本地看，不用独立版 Claude Design；Claude 会话打不开共享画布时由 Claude Code 写进画布。
- **和 Pith 联动**：本仓库给 Pith 出视觉、Design System 和资产，Pith 用的时候发现的问题反过来改本仓库；两边计划各自独立，v1.0 以后本仓库主要当别的项目的工具。
- **Design System**：只从本仓库生成和发布，不在页面上直接改；组件是静态预览（HTML 加和消费方同名同值的样式），不做 React；字体用 Google Fonts 托管的同款，不上传。Pomelo 的例外（Mac 系统字体、`bundle.js` 带手画零件、主题只放默认配色）见 `schemes/pomelo/design-system/`（`README.md`「怎么用」、`tokens.config.json`）。
- **工具**：GIF 用 gifenc，不依赖 ffmpeg；浏览器用 playwright-core。
- **迁入范围**：只迁消费方自定义的视觉资产，不含私人页面、第三方图标与品牌标识、字体文件、内容图片。
- **写在别处的**（别再问）：版本与 Git、谁能改什么、规则文档怎么写 → `CLAUDE.md`；画布、Explore Deck 的页名、探索和优化两档门槛 → `canvases/README.md`；bench 的五类、Checks、断网也能看、MCP → `bench/README.md`；问卷 → `skills/questionnaire`；视觉探索的做法 → `skills/design-craft`；会话分工、第二条线 → `docs/sessions.md`；同步、tag → `docs/adoption.md`、`tooling/README.md`。

## 授权记录

- **网站**：默认只读，要改照 `CLAUDE.md`「权限边界」按文件问站主。
- **用 Atelier 的项目**：Pomelo、Pith 的会话对本仓库有全部权限，照 `CLAUDE.md`「几个会话怎么分」。
- **Pomelo 仓库**：由 Pomelo 的会话开发；本仓库的会话只读，要改先问站主。例外：能写 Pomelo 的 `docs/atelier-sync.md`（用时再建，Pomelo 做完删）。
- **Pith 仓库**（`~/Documents/Forge/pith`）：由 Pith 的会话开发，照它自己的 `CLAUDE.md`；本仓库别的会话对它只读。同步进 Pith 照 `docs/adoption.md`，每次要站主说一声。
- **Codex、Antigravity 的配置**：项目级配置在仓库里；用户目录里的没改。
- **第二条线**：做版的 Agent 能在自己的分支 `agent/<名字>/<任务>` 上提交（`docs/sessions.md`「第二条线」）；现在没有进行中的。
- **四套方案的整理**（2026-12-17）：站主授权 Atelier 1.0.7 动 Vermilion、Pomelo、Peck、Pith 四套的 Design System 源、画布的页名和板名、文档，只在本地，不碰云端、不同步。
- **GitHub**：`github.com/elenskye/visual-atelier`（公开）；push（连 tag）由站主做。

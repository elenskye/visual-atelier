# ROADMAP

visual-atelier 自己的状态和计划（Pomelo、Pith 的计划在各自的仓库）。做过什么看 `CHANGELOG.md`。

## 现在

- **仓库** `1.0.8`。
- **方案**（每个方案一行，各会话只改自己那一行）：
  - **Vermilion** `1.5.0`：网站线上在用，没有新工作。
  - **Pomelo** `1.0.5`：已同步进 Pomelo；方案和设计由 Pomelo 的会话做（`schemes/pomelo/DESIGN.md`、`canvases/pomelo-explore/README.md`）。
  - **Peck** `1.0.1`：留档。Peck 的仓库已经停止开发并删除（2026-12-17 站主定），方案、Design System、画布留作别的仓库和以后开发的参考（`schemes/peck/CLAUDE.md`）。
  - **Pith** `1.17.0`：新增脉的实验点用色 `chart-7`（每一版在 `CHANGELOG.md`「方案版本」），视觉基线和开发说明在 `schemes/pith/DESIGN.md`。待批：`stage-grow`、palette-lake 1.2.0、1.1.0 起的新组件、两层选框 `Pick`。WonderLab 用 `pith` 这一套，不另起方案（站主 12-23）。

## 接下来

- **本仓库**：没有排期的本体开发；Pomelo、Pith 用的时候发现工具、Skill 不顺，回这里改。
- **以后**（没排期）：Vermilion 的新工作（网站、PPT、动图）；MCP 接 Pomelo 的柚子。

## 知道的限制

- **第一次要联网**：画布运行时的 React、Google Fonts 联网取过一次才能断网看；新机器先跑一次 `node bench/bin/dw.js offline`。
- **浏览器版本没固定**：渲染跟着系统的 Chrome 走，Chrome 更新后 PNG 的字节可能会变（`tooling/README.md`「确定性」）。
- **云端容器**：没有 Chrome，用预装的 Chromium（`docs/sessions.md`「新会话接手」）；没有 Mac 系统字体，pomelo-explore 有 3 张板在那里会报「字被裁掉一截」，在 Mac 上不会。
- **`page-stack` 的 GIF 偶尔两次导出不一样**（Pomelo 的动效零件）：机器忙的时候，Chrome 给定格中的合成层栅格化的结果有两种，右上角翻转的小图标边缘差几十个色阶；`npm run qa:determinism` 偶尔会报它，别的动效逐字节一样。
- **只在本机的**：界面里的「版本」只有 `.versions/` 存过的；Tweaks 只记在这台电脑的浏览器里；本地的页面存储只有站主一个人（`user` 永远是 `local`）。

## 已拍板的决定

只记跨方案、别处没写的；方案自己的在它的 `DESIGN.md`。

- **范围**：Vermilion 只用于个人网站和站主同一身份对外的 PPT、动图；Pomelo 另建方案。
- **产出**以静态图和 GIF 为主，暂不做视频；**素材**以几何和代码生成为主，没有手绘素材。
- **探索**：样稿放在 Claude 画布格式的画布上本地看，不用独立版 Claude Design；Claude 会话打不开共享画布时由 Claude Code 写进画布。
- **和 Pith 联动**：本仓库给 Pith 出视觉、Design System 和资产，Pith 用的时候发现的问题反过来改本仓库；两边计划各自独立，v1.0 以后本仓库主要当别的项目的工具。
- **GIF 导出不引入 ffmpeg**。
- **Design System**：只从本仓库生成和发布，不在页面上直接改；组件是静态预览（HTML 加和消费方同名同值的样式），不做 React；字体用 Google Fonts 托管的同款，不上传。Pomelo 的例外（Mac 系统字体、`bundle.js` 带手画零件、主题只放默认配色）见 `schemes/pomelo/design-system/README.md`「怎么用」和同目录的 `tokens.config.json`。
- **迁入范围**：只迁消费方自定义的视觉资产，不含私人页面、第三方图标与品牌标识、字体文件、内容图片。

## 授权记录

谁能改什么照 `CLAUDE.md`「权限边界」「几个会话怎么分」，这里只记那里没有的。

- **网站**：逐文件授权记在这里，现在没有。
- **Pomelo 仓库**：本仓库的会话只读，例外是能写 Pomelo 的 `docs/atelier-sync.md`（用时再建，Pomelo 做完删）。
- **Pith 仓库**（`~/Documents/Forge/pith`）：由 Pith 的会话开发，照它自己的 `CLAUDE.md`；本仓库别的会话对它只读。
- **Codex、Antigravity 的配置**：项目级配置在仓库里；用户目录里的没改。
- **第二条线**（`docs/sessions.md`「第二条线」）：现在没有进行中的。

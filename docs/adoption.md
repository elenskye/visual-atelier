# 采用（同步到消费方）

## 原则

- **单向**：只能从本仓库复制到消费方，消费方不手改；要改，回本仓库改、再发版。用复制而不用 `file:`、`npm link`：Vercel 构建时没有本机的兄弟目录。
- **按版本**：只同步已发版本（Git tag），不同步工作区。
- **逐项授权**：每个消费方的每次同步，都要站主明确授权。只有 Pomelo 例外：站主批了资产，就等于授权同步进 Pomelo（2026-12-23 站主定）。
- **只写约定位置**：同步位置登记在下表，不与消费方自己的内容读写逻辑冲突；消费方在自己的规则里注明这些文件是复制来的已发版本、不手改。站主私人页面（`love-shuyu`）的素材与方案不混进来。

## 消费方

| 消费方 | 位置 | 要注意 |
| --- | --- | --- |
| 个人网站（elenskye-website） | `~/Documents/Forge/personal-website` 的 `src/vendor/vermilion/`（清单见 `schemes/vermilion/sync.json`） | 内容与资源由 Pomelo 读写 `src/content/`、`src/data/`、`public/`，同步目录要避开它们，默认分享图也从 `src/` 打包、走带哈希的网址；新位置在改动前先问站主 |
| Pomelo | `~/Documents/Forge/pomelo` 的 `src/vendor/pomelo/`（清单见 `schemes/pomelo/sync.json`；资产批了，由 Pomelo 的会话提交、打 tag、同步，不再另问） | 只取用 Pomelo 方案。唯一的例外：「呦呦漫游」编辑器的内容图标选择器用 Vermilion 的图标清单与 SVG，随 Pomelo 方案一起同步过去，Pomelo 自己的界面不用。本仓库只同步文件；接线、换外框、换 App 图标、选择器这些代码都在 Pomelo 那边改。App 图标由 `tauri icon` 从一张 1024px 源图生成；前端 token 用它的 shadcn 命名变量 |
| Pith | `~/Documents/Forge/pith` 的 `src/vendor/pith/`（清单见 `schemes/pith/sync.json`；tag `pith-v<版本>`；由 Pith 的会话做） | 只取用 `pith` 方案（WonderLab 的外壳和画布也用这一套，2026-12-23）。前端用 shadcn 命名的变量，和 `--color-*` 的对照在 `schemes/pith/DESIGN.md` 第 8 节；字体不同步，由 Pith 自己装 `@fontsource` 的包；接线、换 App 图标都在 Pith 那边改 |

## 怎么同步

`npm run sync -- --scheme <方案> --to <消费方> --tag <方案>-v<版本>`（`--check`、`--dry-run` 这些见 `tooling/sync/sync.mjs` 开头），前后步骤见 `docs/workflow.md`「资产从做到用」。

- 同步的文件列在方案的 `sync.json`，一个文件一行；写了 `from` 的一项取自另一个方案。**新加的资产、图标、说明文件要自己加行，不加就不会同步**（漏过两次），打 tag 前核一遍清单。tag 只有没推过才能重打，推过的另发新版本。
- 目标目录整个归同步管，里面的 `VERSION`、`SHA256SUMS` 记版本与校验和，用来核对有没有被手改。
- 消费方那边怎么引用这些文件（组件、样式）属于消费方的改动，同样要逐个文件授权。

资产可以同步成品，也可以同步生成模块（`sync.json` 的 `tool`），让消费方构建时运行。Vermilion 有两个：

- **文章分享图** `og-card/`：网站每次构建按标题生成 PNG，新文章不用同步。网站自己装 `fontkit`、`@resvg/resvg-wasm` 与模板登记的字体包。
- **作品水印** `watermark/`：网站构建后把作品图换成带水印的版本，原图不动；哪些图算作品由网站决定。网站自己装 `sharp`。

---
name: design-loop
description: 在 visual-atelier 里新建、修改、检查一块画布或一张画板。用于写或改 canvases/<画布名>/ 下的画板、挂 Design System、跑 dw check 自检、导出 PNG 或单文件 HTML。
---

# design-loop

## 用途

在 `canvases/<画布名>/` 里做画板：写、看、检查。**画什么、怎么判断好不好看见 `skills/design-craft/SKILL.md`**，开始一轮探索、写简报（`brief-template.md`）、评估几家的版本之前先读。规矩在根 `CLAUDE.md`。画布只在本地；站主明确要求发云端时照 `docs/cloud.md`。

**在「第二条线」的任务里**（同一份说明几家各做一版）：只在站主建好的 worktree 和自己的分支上做，bench 用自己的端口，规矩在 `docs/sessions.md`「第二条线」。新方案用 `dw scheme new`（MCP `scheme_new`）起。

**有 `dw` 的 MCP 服务就用它**（配置和工具见 `bench/README.md`「MCP」）：下面每一步都有对应的工具（`write_board` 顺带登记 `canvas.json`、新建页；`check` 的 `image: true` 把截图给回来），别的用 `dw` 工具照命令行跑。没有 MCP 时照命令行做，结果一样。

## 输入

- 画布名（小写字母、数字、连字符）。探索和审看都加进这个方案的 Explore Deck（`<方案>-explore`）当一页，页名、留哪些板照 `canvases/README.md`「Explore Deck 的规矩」（探索全留，优化每项只留最新的一份）；方案还没有 Explore Deck 才新建：`node bench/bin/dw.js new <画布名> --title <标题>`，它一次建好 `README.md`、`cloud.json`、`project/canvas.json`、`project/Main.dc.html`。命令在仓库根目录、Node 22 下跑（非交互 shell 见 `docs/sessions.md`「新会话接手」）。
- 要用的视觉方案：读 `schemes/<方案>/DESIGN.md`，数值从它的 `tokens/` 取。有生成器的画布，取用仓库里的东西一律走 `canvases/_lib/root.mjs`。
- 方案有 Design System 的（`node bench/bin/dw.js ds` 列出来），可以挂到画布上直接用它的 token 和组件样式，见步骤 2。

## 步骤

1. **读**：`canvases/<画布名>/README.md`、`project/canvas.json`。
2. **写**：画板是 `project/<文件>.dc.html`，格式照 Claude 的 Design 类型（`<script src="./support.js">`、`<x-dc>`、`data-props` 里的 Tweaks）。新画板同时在 `canvas.json` 的 `boards` 和 `order` 里登记，`w`、`h` 和 `$preview` 一致。有生成器的画布改生成器，不手改 `project/`。
   - **探索页（EX）和优化页（R）门槛不一样**：见 `canvases/README.md`「Explore Deck 的规矩」两档门槛。
   - 挂 Design System：`node bench/bin/dw.js ds install <画布名> <方案>`。它复制 token 和组件样式进 `project/ds/<名字>/`、在 `canvas.json` 记一条，并打印画板要加的几行（`<head>` 里 `support.js` 后面的样式 `<link>`，Google Fonts 的 `<link>` 放进 `<helmet>`，带 `components/bundle.js` 的还有引它的那行）。之后画板里用 `var(--color-page)` 这类变量和 Design System 的类名，不抄数值。类名和写法读 `schemes/<方案>/design-system/README.md`「使用这套系统」和 `components/<组件>/preview.html`（预览就是标准写法，照抄类名）；`dw serve` 开着时 `/#/ds/<方案>` 是同样的内容。
3. **检查**：

   ```bash
   node bench/bin/dw.js check <画布名>
   ```

   要全部通过（只查一张加 `--board <文件>`）；故意出框或藏起来的字给元素加 `data-nolint`。页面打不开（沙箱拦了 Chrome 或端口）时先放行再跑。然后看截图 `canvases/<画布名>/.shots/check/<画板名>.png`：排版、对比、留白。

   `dw check` 截的是终态：有动效的板再跑 `dw frames <画布名> --board <文件>`（MCP `frames`），看 `.shots/frames/<画板名>.png`，要先点才动的加 `--click <按钮上的字>`。
4. **给站主看**：开 `dw serve`，给地址 `http://127.0.0.1:4321/#/<画布名>?page=<页>&board=<文件>`。缩得很小、在视野外的板会定格，看动效要放大或指着它。站主在 Tweaks 里挑好的参数会复制给你，照着改源。
5. **存版本**：`node bench/bin/dw.js snapshot <画布名> --label <说明>`。
   - 改名、删除用 `dw rename`、`dw delete`（进回收处，`dw trash` 放回），和界面里同一套；名字以 `canvas.json` 为准，站主改过板名、删过板的页，重跑生成器之前先把改动写进生成器（`canvases/README.md`）。
6. **导出**（要交 PNG 或单文件 HTML 时）：`node bench/bin/dw.js export <画布名> [--board <文件>] --png --html`，默认放 `.shots/export/`。单文件 HTML 断网能开，要先联网取过一次（`dw offline` 一次取齐）；导出时说「没取到，打开时要联网」的就是还缺的。

## 输出

- `canvases/<画布名>/` 下改过的文件；本地版本在 `.versions/`。
- 交付时说明：改了哪些画板、截图看过哪些、哪些没目视（动效、交互）。

## 验证

- `dw check` 全部通过，截图看过。

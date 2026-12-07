# bench

看画布的引擎：`canvases/` 里每块画布的本地版本历史、本地服务、无头截图自检。只给 Claude 和其他 Agent 用，不做编辑器。

命令都在仓库根目录跑，依赖在根 `node_modules/`，Design System 页读根 `dist/`。第一次用见根目录 `README.md`「第一次用」，非交互 shell 见 `docs/sessions.md`「新会话接手」。全部命令和参数：`node bench/bin/dw.js help`，单条 `dw <命令> --help`。

## 命令什么时候用

| 要做的事 | 命令 |
| --- | --- |
| 看画布 | `dw serve` 打开 http://127.0.0.1:4321/ ；`dw open` 只给地址 |
| 自检 | `dw check <画布名>`：减弱动效下截终态，查报错、版面、画布自带 `lint.mjs`；截图在 `canvases/<画布名>/.shots/check/` |
| 看动效 | `dw frames`：不减弱动效按时间线截几帧拼总览，先点按钮加 `--click`；时间有一两百毫秒误差，只为看。要确定的导出用 `dw export`、`npm run build:motion` |
| 导出 | `dw export`：PNG 或单文件 HTML（断网能开：React 打进文件，Google Fonts 只留这张板用到的字） |
| 改名、删除 | `dw rename`、`dw delete`；删掉的进 `canvases/.trash/`（不进 Git），`dw trash` 看、`restore` 放回。改页之前自动存本地版本 |
| 批准状态 | `dw review`；Agent 只能 `--propose` 标待批，批准、退回只由站主在界面里做 |
| 版本 | `dw snapshot`、`versions`、`restore`；删板、改名、并画布之前先 `snapshot` |
| Design System、方案 | `dw ds install <画布名> <方案>` 挂到画布；`dw scheme new` 起新方案（`docs/architecture.md`） |
| 动效零件 | `dw motion list/export`，和 `npm run build:motion` 同一个函数 |
| 页面存储 | `dw db <名字> survey/answers`（问卷答案） |
| 断网缓存 | `dw offline`：联网时一次取齐 React 和字体分块，存进 `bench/.cache/cdn/`（不进 Git）；服务把外网请求改走 `/_cdn/`，React 按运行时写的 sha384 核对 |
| 云端往返 | `dw target/pull/verify/publish`：只在站主要求时用，做法见 `docs/cloud.md` |

## 界面

菜单五类，次序固定（`src/server/catalog.js`）：Design System（`/#/ds/<方案>`）、Motion Deck（`/#/motion/<方案>`）、Explore Deck（`/#/<画布名>?page=<页>&board=<文件>`）、Questionnaire（`/#/<名字>`，单独打开 `/c/<名字>/`）、Checks（`/#/qa/all`）。

- **不卡**：画布上的板按离视野中心的远近排队载入，载完 1.5 秒后看不见的、缩得很小的板定格（`src/board/embed.js`）；单张铺满、导出、自检都是画板原样。为的是 Pomelo「有板有眼」（WKWebView，共用主线程）不被拖慢。
- **单张铺满**：双击画板或标题条上的 ⤢；`←`、`→` 换板，`Esc` 回画布。「对比」并排看另一张或本地某个旧版本，地址带 `&vs=<文件>` 或 `&vs=@<版本>`。
- **Tweaks**：改了马上看到，不写回文件；站主说「就这个」，Agent 再改源。改过的值记在浏览器 `localStorage` 的 `dw.tweaks.<画布>`。
- **改名、删除**：菜单里画布、页、画板后面的「⋯」。Design System、Motion Deck 只能改 bench 里显示的名字，记在 `bench/names.json`。板的改名、删板、删页记在画布目录的 `edits.json`，重跑页的生成器照它保留（`canvases/README.md`）。
- **深色、减弱动效**：顶栏开关管所有画板；带 `dark` 参数的板直接改参数，其余由 `src/board/emulate.js` 模拟。
- **批准状态**：板名后的小牌子（待批、已批准、退回；标完又改过多「· 改过」），记在这块画布 `db.json` 的 `review/<画板>`。
- **Design System 页**：Colors 里 `color-` 后面那个词有别的 token 接着往下写的（`color-surface-cool` → surface，`color-surface` 也进去）自成一组，其余是 Palette；读构建好的那份（`npm run build:ds` 之后刷新）；构建没写出 index 时照 `system.json` 补，没上传过的资产也用本机构建的文件列出来。
- **Motion Deck**：演示页就是逐帧导出那一页（`tooling/render/motion.mjs` 的 `partPage`）；拖时间轴是定格，和导出同一个算法（`tooling/lib/motion-harness.mjs`），预览面板藏起来时也准；「导出 GIF」调 `renderPart`，和 `npm run build:motion` 逐字节一样。
- **Checks**：`npm run all` 上次的结果；「跑一遍」在后台启动 `tooling/qa/all.mjs`。数据在 `dist/qa/run.json`、`dist/<方案>/qa-report.json`、`dist/qa/watermark.json`。

## 约定

- 服务只听 127.0.0.1，不加遥测。
- 会改东西的请求（GET、HEAD 以外）都用 JSON 发，`Host` 和 `Origin`（带的话）要是 `127.0.0.1:<端口>` 或 `localhost:<端口>`：别处的网页改不了画布。不肯时回 `{ code, message }`，`message` 是中文。
- 运行时 `vendor/claude-design/` 是 Claude 画布运行时的副本，不手改。换了运行时（`dw pull`、`verify`、`publish` 读到清单会提示），对照 sha256 整份换掉、更新 `runtime.json`、跑 `npm test`。
- 测试：`npm test` 只在临时目录里跑，不碰真的 `canvases/`、`dist/`；`test/tools/` 要开着 `dw serve` 手动跑（`compare-cloud.mjs`、`check-tweaks.mjs`）。
- 画布目录可用环境变量 `DW_CANVASES=<目录>` 改（测试、试跑）。

## 给别的程序用

Pomelo「有板有眼」靠这一套在自己的窗口里启动、停止、看画布。都只在本机。接口当前 `api` 是 `5`，有变动加一（`BENCH_API`，`src/server/server.js`）；`api` 1 的服务没有 `/api/index`，照 `/api/canvases` 把画布当 Explore Deck、页面当 Questionnaire 退回。旧的 `dw serve`（没有 `/api/status`）要先停掉。

| 要做的事 | 命令行 | 服务接口 |
| --- | --- | --- |
| 启动 | `dw serve [--port] --json`：启动好打一行 `{"ready":true,"url":…,"pid":…,"api":5}` 后一直开着；端口上已有一个时打 `{"ready":false,"running":true,…}` 并退出 | |
| 在不在跑 | `dw status [--json]` | `GET /api/status`，认 `app` 是 `visual-atelier-bench`，不是就当没在跑 |
| 停止 | `dw stop` | `POST /api/stop`，内容 `{}`；只有 `dw serve` 启动的能停 |
| 列全部 | `dw list --json` | `GET /api/index` → `sections[{id,title,items[{name,title,sub,route,…}]}]`，`id` 依次 `ds`、`motion`、`explore`、`questionnaire`、`checks`；`route` 是 `#` 后面那段，问卷另有 `page`（`/c/<名字>/`） |
| 画布详情 | `dw list --json` | `GET /api/canvases`、`GET /api/canvases/<画布名>`（`canvas.json`） |
| Checks | `npm run all` | `GET /api/checks`；`POST /api/checks/run`（已在跑回 409，跑时 `/api/events` 发 `checks`）；`/_dist/<路径>` 给 `dist/` 里的图 |
| 批准状态 | `dw review` | `GET /api/review/<画布名>`；批准、退回只由站主在界面里点 |
| 改名 | `dw rename` | `POST /api/canvases/<画布名>/rename` `{title}`、`…/page-rename` `{page,name}`、`…/board-rename` `{file,title}`；`POST /api/names/<ds\|motion>/<方案>` `{title}`（空的回原名） |
| 删除、撤销 | `dw delete`、`dw trash` | `POST …/delete`、`…/page-delete` `{page}`、`…/board-delete` `{file}` 回 `{id,…}`；`POST /api/trash/restore` `{id}`；`GET /api/trash` |
| 打开某一张 | `dw open … [--json]` | 地址就是界面的地址（上面「界面」） |

- 把界面放进自己的页面（frame）：换地址只改 `#` 后面那一段，不重新载入。
- 界面给外面那页发 `window.parent.postMessage`：`{source:"dw",type:"route",name,page,board,ds,motion,checks}`（看 Design System、Motion Deck、Checks 时 `name` 是 `null`）；`{type:"reviews",name,reviews}`（批准状态变了或打开画布时读到的）；`{type:"changed"}`（界面里改名删除，或文件被别处改了，收到就重新读清单）。

## MCP

`dw mcp` 是 stdio 的 MCP 服务，只在本机、不加遥测、协议手写（`src/mcp/server.js`），工具清单直接 `tools/list` 看。启动写 `bench/bin/dw-mcp.sh`：切到自己所在仓库（或 worktree）根目录，有 nvm 就换成 `.nvmrc` 的 Node 再跑 `dw mcp`。

- 只读工具标了 `readOnlyHint`，会删、会覆盖的标了 `destructiveHint`。
- `check`、`frames` 的 `image: true` 把截图一起给回来，Agent 能看见。
- `dw` 工具照命令行跑其余命令（拉回、发回、版本、动效导出、断网缓存……）。
- `serve_*`：几份同时开（主工作区和 worktree）各用各的 `port`；端口上开着的是别的仓库或 worktree 的 bench 时说换个端口，不当成自己的、也不停它。

配置都在仓库里、进 Git，不写绝对路径，所以在新 worktree 里连的就是它自己的 `dw`（要先在那里 `npm ci`）。**每家第一次在一个文件夹里用都要站主点一次信任或批准**，记在各家用户目录里，不进仓库：

| Agent | 文件 | 要点 |
| --- | --- | --- |
| Claude Code | `.mcp.json` | 没批过时 `claude mcp get dw` 写「Pending approval」，非交互（`claude -p`）不问、直接不连：开一次 Claude Code 点同意，或在不进 Git 的 `.claude/settings.local.json` 写 `{"enabledMcpjsonServers": ["dw"]}`。新 worktree 要再批 |
| Grok、Muse | 读 `.mcp.json` | 文件夹要被信任（Grok 第一次点信任或 `/hooks-trust`；Muse 选「Trust and continue」），Muse 每个 worktree 各点一次。Grok 工具名 `dw__<工具>`，看连上没有用 `grok mcp doctor` |
| Codex | `.codex/config.toml` | 只在目录被信任时读：第一次问时同意，或 `~/.codex/config.toml` 给路径写 `trust_level = "trusted"`。项目里的优先。`codex mcp add` 只写用户配置 |
| Antigravity（Argon） | `.agents/plugins/dw/`（`plugin.json` 加 `mcp_config.json`） | 它不读工作区根的 `.agents/mcp_config.json`，工作区里的 MCP 只能放进插件；全局配置在 `~/.gemini/config/mcp_config.json`，这里不用。命令行 `agy` 同样读这个插件，服务器名 `dw_dw`，用 `call_mcp_tool` 调，说明里点名 `dw_dw` 它才找得到 |

Codex、Antigravity 的命令是 `/bin/sh -c 'exec "$(git rev-parse --show-toplevel)/bench/bin/dw-mcp.sh"'`，从仓库哪一层启动都找得到根。Peck 自己的循环不读 `.mcp.json`，要在 Peck 的「设置 → MCP」加一台：名字 `dw`，命令写本仓库（或 worktree）`bench/bin/dw-mcp.sh` 的完整路径。

自己试（仓库根目录）：

```bash
printf '%s\n' '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"me","version":"1"}}}' '{"jsonrpc":"2.0","id":2,"method":"tools/list"}' | bench/bin/dw-mcp.sh
```

调工具把第二行换成 `tools/call`，结果在 `result.content[0].text`（JSON 字符串）。

## 目录

代码目录看 `bench/src/` 自己的名字；要知道的几处：

| 路径 | 内容 |
| --- | --- |
| `config.json` | 画布目录、运行时位置、端口、Chrome 位置 |
| `names.json` | 站主在 bench 里给 Design System、Motion Deck 起的名字（没改过就没有） |
| `bridges/claude/` | Claude「导出单文件 HTML」的外壳模板：`dw import` 解包、`dw export --html` 打包用 |
| `.cache/` | 不进 Git：`cdn/` 断网缓存，`serve.log` MCP 启动的服务的输出 |

别处：规矩 `CLAUDE.md`；画布的约定 `canvases/README.md`；云端 `docs/cloud.md`。

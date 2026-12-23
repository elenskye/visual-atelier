# visual-atelier

公开的个人视觉仓库。多套视觉方案（`schemes/`），每套独立定义自己的色彩、图形、字标与动效，共用同一套构建与导出工具（`tooling/`）；画布的源（`canvases/`）和看画布的引擎（`bench/`）也在这里。

| 方案 | 给谁用 | 状态 |
| --- | --- | --- |
| `schemes/vermilion/`（朱红） | 个人网站，以及站主的 PPT 与动图 | `1.5.0`，已上线 |
| `schemes/pomelo/`（柚儿园） | Pomelo | `1.0.5`；由 Pomelo 的会话做，计划在 Pomelo 的 `docs/roadmap.md` |
| `schemes/peck/` | Peck（站主的本地 Coding Agent） | `1.0.1`，留档：Peck 的仓库已停止开发并删除，方案和 Design System 留作参考 |
| `schemes/pith/` | Pith（站主的 macOS 研究工作台）的 App 界面：花园笔记 × 铅字 × 数字花园；WonderLab 的外壳和画布也用这一套 | `1.17.0`；由 Pith 的会话做 |

## 开始

- 做到哪了、下一步做什么：`ROADMAP.md`。
- 规则，每份文档管什么：`CLAUDE.md`。
- 整体设计、新建一套方案：`docs/architecture.md`。
- 看画布：`bench/README.md`。

## 第一次用

在仓库根目录（或 worktree 目录）里跑。依赖只装在这个目录的 `node_modules/`，Node 版本读 `.nvmrc`（22）。

```bash
nvm use && npm ci
```

完整构建一次（五、六分钟，动效 GIF 占大头；Agent 跑要把超时设够或放到后台。Design System 页和挂到画布上都用构建产物）。浏览器用系统的 Chrome：

```bash
VA_BROWSER_CHANNEL=chrome npm run build
```

```bash
npm test
```

联网时把画布要的 React 和字体存一份在本机，之后断网也能看：

```bash
node bench/bin/dw.js offline
```

浏览器有两条启动路径，`VA_CHROMIUM`（可执行文件路径）在两边都最优先：

- **构建和导出**（`npm run …`）：再看 `VA_BROWSER_CHANNEL`（`chrome` 或 `msedge`）；都没设就用 playwright-core 自己的 Chromium，要先 `npx playwright-core install chromium`。bench 的 Motion Deck、Checks 也走这条，没设时改用系统的 Chrome。
- **bench 截图**（`dw check`、`dw frames`、`dw export`）：再看 `CHROME_PATH`，然后是 `bench/config.json` 里写的位置，默认是系统的 Chrome；不看 `VA_BROWSER_CHANNEL`。

所以 `npm test` 和 `dw` 平时都不用带变量。Agent 在非交互的 shell、沙箱里跑要注意的，见 `docs/sessions.md`「新会话接手」。

## 常用命令

```
npm run all          构建、检查、生成目录页（发版前跑；结果在 bench 菜单的 Checks 里看）
npm test             bench 的测试
npm run serve        本地看画布：http://127.0.0.1:4321/
open dist/catalog/index.html   用浏览器浏览所有资产与动效
```

脚本见 `tooling/README.md`，`dw` 的全部命令见 `node bench/bin/dw.js help`，Agent 用的 MCP 服务见 `bench/README.md`「MCP」。

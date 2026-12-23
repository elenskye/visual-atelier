# Pith Explore

Pith 的 Explore Deck（`canvases/README.md`「Explore Deck 的规矩」）。本地只留最终一轮，现在只有一页 **R1：Pith 定稿**，打开画布落在这页。EX1–EX11 的板和生成器已删（重建 Git 以前的，查不到了）。

画板挂着 Design System「Pith」（`project/ds/pith/`，`node bench/bin/dw.js ds install pith-explore pith` 换成新的）；R1 的板把方案的样式原样放在自己里面，不靠这份副本。

## R1

| 板 | 尺寸 | 看什么 |
| --- | --- | --- |
| `Pith-Notes` | 2720 × 620 | 说明：定下来的、每张板看什么、方案在哪 |
| `Pith-App` | 1280 × 800，能点 | App：对话（打开时叶子长出来、发问看状态行和「在想」、点编号看页边注、存卡看种子落到知识库图标）、知识库、文献库（右侧面板、编辑元信息）、设置（角色、外观换配色看湖面波纹）；⌘\ 或两指横滑叫出对话历史的枝桠；⌘K。Tweaks：明暗、配色、开在哪一屏、对话从哪开始 |
| `Pith-Logo` | 1600 × 860，能点 | 蕨芽怎么长：大图一直演、五段时间、亮暗字标（放上鼠标再长）、App 图标和小尺寸、按时间截的分解 |
| `Pith-Topbar` | 1280 × 1184，能点 | 一条真的顶栏能悬停；知识库、实验、文献库、设置各一行：大图一直演、按时间截的分解 |
| `Pith-Agents` | 1280 × 1390 | 十四个 Agent 图标、「一次回答里」状态行怎么换、「存进知识库」的分解 |
| `Pith-Icons` | 1280 × 1480 | 整套图标：顶栏、界面、十一种记录、生长阶段、插件十一个、脉和导图（脉、思维导图、格式侧栏、导图 AI、八种结构、导图类型和两种标记）、通用图标十六个（能悬停）、头像十八个（内置角色、子代理、自建角色挑的），亮暗两条用起来的样子 |

悬停、舒展、生长、湖面波纹这些动效零件一个个看、导出 GIF，在 bench 的 Motion Deck（`/#/motion/pith`）；组件在 Design System（`/#/ds/pith`）。

在 bench 里看：`node bench/bin/dw.js serve`，打开 `http://127.0.0.1:4321/#/pith-explore`；单张铺满才能直接点，缩略视图里先点 PLAY。

## 生成

仓库根目录、Node 22：`node canvases/pith-explore/src/build.mjs`，只写 `r1` 这一页（`page.mjs`），两次逐字节一样。生成时打出两套配色、明暗的 APCA（门槛是方案的 `tokens/contrast.json`，四版全过）。

- **全从方案来**：`src/scheme.mjs` 用 Design System 的运行时（`tooling/design-system/build.mjs` 的 `dsRuntime`）拿 `tokens.css` 和 `bundle.css`（组件、第二套配色、全部动效零件），每张板原样放进去；App 板从 EX 一路沿用的变量名（`--bg`、`--ink`、`--sea`……）由 `ALIAS_CSS` 指到 `--color-*`。`src/marks.mjs` 的图形来自 `tooling/pith/glyphs.mjs`（`schemes/pith/marks/` 也从它生成）。
- **自己的**：`app.mjs`、`shell.mjs`（屏幕和状态：叶子首页、枝桠、对话的播放、种子的真实落点 `saveCard`、换配色 `toPal`）、`garden.mjs`（叶子和枝桠）、`a-cards.mjs`（知识库的十种卡片）、`base.mjs`（版面）、`content.mjs`（假数据：《国富论》、Stigler 1951、《全球通史》）、`boards.mjs`（Logo、顶栏、Agent、图标四张）、`guide.mjs`（说明板）。
- 字体：Newsreader、Noto Serif SC、Lato、Noto Sans SC，都是 OFL，从 Google Fonts 取（`docs/licensing.md`），不打包、不做子集。

改了方案（颜色、动效零件、图形）就重跑这一页的生成器，再 `dw check pith-explore`。

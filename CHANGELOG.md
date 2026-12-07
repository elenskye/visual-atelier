# CHANGELOG

只记做完且验证过的结果，不写待办。这里只留最近一轮和摘要表；逐条记录在 `history/changelog-2026-11.md`（2026-11-02～11-26），VL1 每一步在 `schemes/vermilion/history/vl1-changelog.md`。

## 2026-12-07 · Pith 1.7.0：字号阶补两档、插件和通用图标（Pith 的会话；非本体，仓库还是 1.0.5）

- **字号阶补两档**（`tokens/scale.json`）：`item` 15（行高 `leading-item` 1.6）、`head` 19（`leading-head` 1.3）。Pith 的 `src/` 里写死的字号（约 200 处）大多落在 13.5–17、17–24 之间，补这两档、其余并进最近的一档（对照写在 `DESIGN.md` 第 3 节）。Design System 的字样 `t-card` 18 → 19、`t-quote` 14.5 → 15，加 `t-head`、`t-item`。
- **图标 27 枚**（Pith 2.0.0 设置 › 插件）：`plugins/` 自带插件十个、`symbols/` 通用图标十六个（原单子上的「地球」和联网、网页快照撞了，换成指南针）、`icons/inbox` 暂存箱。照现有笔法：48 格、实心一粗一细、一处珊瑚；没有新动效，悬停走 `hover` 的上墨。几何在 `tooling/pith/glyphs.mjs`（`PLUGIN`、`SKILL`、`ICON.inbox`），记成 approved（站主 12-07 说了直接同步）。
- **跟着改**：`DESIGN.md` 第 3、6 节、`marks/README.md`；Design System 加 Plugins、Symbols 两组、Interface 加 inbox、Icons 预览加两行、`tokens.config.json` 加四条用途；`sync.json` 加 27 行。云端没发（默认只在本地）。
- **验证**：`node tooling/pith/build.mjs --check` 一致（83 个资产）；`npm run qa -- --scheme pith` 308 项全过；`npm run build:ds -- --scheme pith`；`VA_BROWSER_CHANNEL=chrome npm run check:ds -- --scheme pith` 20 个预览明暗都没问题；`npm run build:motion -- --scheme pith`。27 枚在 48、20、88px、纸与海明暗下截图看过（联网的轨道、调查、指南针改过一轮），和界面、记录的图标并排看过。tag `pith-v1.7.0`，同步进 Pith（站主说了）。

## 2026-12-06 · Pomelo 1.0.4：四个界面小图标的小点看得见了（Pomelo 的会话；非本体，仓库还是 1.0.5）

- **第 5 批界面小图标**（`schemes/pomelo/marks/icons.mjs`，一共 186 个）：磁盘、日历、是什么、问我四个批过的图标，小点半径 0.9，`handFill` 只剩两个取样点、没有面积，在 Pomelo 里一直看不见。按「批过的不改几何，要改开新名字」画了新版本 `hard-drive-v2`、`calendar-days-v2`、`circle-question-mark-v2`、`message-circle-question-v2`：线和圆照旧（新的 `seed` 字段让种子照旧名字算，线逐字节一样），磁盘的两盏灯和日历的五个点放到 1.1，两个问号的点放到 1.35、往下挪 0.3 / 0.5 给弯留空。旧的四个留着不改，清单的说明里记了被谁取代。站主 2026-12-06 说不用等批，`manifest.json` 直接记成 approved。
- **跟着改**：`art.mjs` 的图标说明带上 `note`；`DESIGN.md` 界面小图标那段、`marks/README.md`；Design System 的 `system.json`（Icons 加 4 个）和说明；`sync.json` 加 4 行。云端没发（默认只在本地）。
- **验证**：`node tooling/handmade/marks.mjs --check` 一致；新旧在 13、14、16、24 号、明暗下并排截图看过（旧的点完全没有，新的都看得见，问号的点和弯不粘）；`VA_BROWSER_CHANNEL=chrome npm run all` 里 qa 1835 项全过（Pomelo 资产 543/543），`check:canvases` 只剩 pith-explore 那 5 张板对不上（之前就有，没动）；`npm run qa:determinism -- --scheme pomelo` 727 个文件里 4 个动效（dizzy、idle、wink、worried）的 GIF 和总览两次导出不一样（系统 Chrome 渲染的，这一轮没碰动效），图标都一致。tag `pomelo-v1.0.4`，同步进 Pomelo（App 2.0.0），`icons.tsx` 和图标库改用新的由这一轮一起改，提交由 Pomelo 那边的会话做。

## 2026-12-05 · Pith 1.6.3：图表的颜色（Pith 的会话；非本体，仓库还是 1.0.5）

- **七个新角色**（Pith 2.0.0，研究报告里程序画的折线、柱、点和对照表）：`chart-1`…`chart-5` 系列、`chart-grid` 网格、`chart-axis` 坐标轴和刻度字，网页方言 `--color-chart-*`，两套配色明暗各一组。系列从各套自己的颜色压深或提亮：纸与海是海蓝、锈红、墨蓝、赭、酒红，雾与赭是赭石、靛蓝、海绿、玫红、紫；`chart-1` 是强调色那一族。网格和 `line` 同值，坐标轴和 `text-3` 同值。
- **跟着改**：`DESIGN.md` 第 2 节一条、`tokens/README.md`、`contrast.json` 加 24 对、Design System 的 `tokens.config.json` 和 README。`bundle.css` 只多了第二套配色里的七个变量。云端没发（默认只在本地）。
- **验证**：`npm run qa -- --scheme pith` 254 项全过（新加的系列和坐标轴四版在 page、surface 上最低 Lc 61.0）；三种色弱模拟（Machado 2009）下前三条系列两两 OKLab 距离 ≥ 10.7，五条里最近的一对 6.0（雾与赭暗色的第三、五条）；四版画了折线和柱看过。`node tooling/pith/build.mjs --check` 一致；`npm run build:ds -- --scheme pith`；`VA_BROWSER_CHANNEL=chrome npm run check:ds -- --scheme pith` 20 个预览明暗都没问题；`npm run build:motion -- --scheme pith`；`npm run qa:determinism -- --scheme pith` 115 个文件逐字节一致。tag `pith-v1.6.3`，同步进 Pith（站主说了）。

## 2026-12-05 · Pith 1.6.2：头像改成一笔画（Pith 的会话；非本体，仓库还是 1.0.5）

- **十八枚头像全部重画**（站主 12-05 看了 1.6.x 的意见）：留原来的粗环；印里改成一笔画（一条 `.st` 线，粗 2.8，`pathLength=1` 悬停能重写；叶、刺、花瓣是从主笔上长出来的分支，起点落在主笔上，叶是闭合的小环）加恰好一颗珊瑚点。主体在环里居中（包围盒中心偏差 ≤ 0.3）、离环内沿至少 2 格；编辑的茎和树冠接上了；读、审、莲的叶和瓣不再叠在一起。id、title 不变，`plant` 按新画法改。几何在 `tooling/pith/glyphs.mjs`（`av()`、`sprig()`），`build.mjs` 写出 SVG，记成 approved（站主说不用等他批）。没有新类名，`bundle.css` 没动。tag `pith-v1.6.2`，同步进 Pith。

## 2026-12-05 · Pith 1.6.1：头像记成已批（Pith 的会话；非本体，仓库还是 1.0.5）

- 站主在 Pith 2.0.0 第 12 期定了画法、说不用等他批：十八枚头像从 proposed 改成 approved（`tooling/pith/build.mjs`），同步工具只收已批的。几何没动。tag `pith-v1.6.1`，同步进 Pith。

## 2026-12-05 · Pith 1.6.0：植物印章头像（Pith 的会话；非本体，仓库还是 1.0.5）

- **`avatars/` 十八枚头像**（Pith 2.0.0 第 12 期，待批）：一枚实心的圆印，印里一株植物代表它做什么，植物从印的下沿长起来，一处珊瑚色，用第二色。内置角色 `picky` 蕨芽、`companion` 子叶、`reviewer` 悬钩子和蔷薇果、`editor` 造型树、`coding` 根系；子代理 `look` 罂粟蒴果、`seek` 蒲公英、`read` 蕨叶、`check` 蓟、`work` 整枝的果树；自建角色挑的 `acorn` `ginkgo` `lotus` `bamboo` `pinecone` `clover` `moss` `sunflower`。几何在 `tooling/pith/glyphs.mjs`（`AVATARS`、`avatar()`），`build.mjs` 写出 SVG，清单里是 proposed。站主定了画法、说不用等过目就发。
- **跟着改**：`DESIGN.md` 第 6 节、`marks/README.md`；Design System 加 Avatars 一组、Icons 预览加一行、`bundle.css` 加 `.pith-avatar`（32px、第二色）；`sync.json` 加十八行。云端没发（默认只在本地）。
- **验证**：`node tooling/pith/build.mjs --check` 一致（56 个资产），连跑两次逐字节一样；`npm run qa -- --scheme pith` 206 项全过；`npm run build:ds -- --scheme pith`；`VA_BROWSER_CHANNEL=chrome npm run check:ds -- --scheme pith` 20 个预览明暗都没问题。十八枚在 20、32、48px、两套配色明暗下截图看过（clover、moss、picky 改过一轮），单独打开的 SVG 也看过。tag `pith-v1.6.0`，同步进 Pith 由 Pith 的会话做。

## 2026-12-04 · 1.0.5：校正仓库公开状态

- GitHub 仓库公开。根规则和画布说明已按公开范围写明作品、文章的收录条件，第三方运行时的说明改为记录实际来源。云端画布仍按各自的共享设置访问。
- 验证：文档和版本号已核对，`npm test` 44 项通过。`npm run all` 的资产检查 1743 项、水印检查 50 项和 Atlas 快照均通过；`check:canvases` 仍有上一轮记录的 5 张 Pith Explore 画板与生成器不一致，最后一次目录页生成未运行。

## 2026-12-04 · Pomelo 1.0.3：大柚子的 5 个动作（Pomelo 的会话；非本体，仓库还是 1.0.4）

- **大柚子的动作**（Pomelo 2.0 P3，柚子页主对话旁边那只，跟着柚子在做的事换）：写（铅笔、笔尖一下下划）、查数据（放大镜左看右看）、等你点卡片（身前举着一张小卡片晃）、记下了（小便签拍下来贴住）、委派出去了（纸飞机沿着身子右边的航迹飞上去）。几何在 `marks/art.mjs` 的 `FACE_PARTS`（`ACTIONS`），动画在 `motion/pomelo-<动作>`；三个循环的登记成新的表面 `pomelo-busy`（2.4 秒一圈），两个放一次的用 `pomelo-face`。站主 12-04 在 bench（`pomelo-explore` 的 `Motion-Actions`）看了批的：委派的航迹原来压在身子上、飞得不顺，等你点卡片原来是箭头，各改了一轮。
- **跟着改**：`DESIGN.md` 柚子那节、`marks/README.md`、`motion/README.md`、Design System 的 `system.json`（Pomelo 一组加 5 张）和说明。云端没发（默认只在本地）。
- **验证**：`node tooling/handmade/marks.mjs --check` 一致；`dw check` 那张板通过，按时间截的帧看过（委派、等你点卡片又单独逐帧看过）；`npm run all` 里 qa 1743 项全过，`check:canvases` 只剩 pith-explore 的 5 张板对不上（Pith 那边的，这一轮之前就有，没动）。tag `pomelo-v1.0.3`，同步进 Pomelo（2.0.0 P3）。同步清单 `sync.json` 一张张列文件，5 张新图要加行，第一次漏了、补上以后重打的 tag（没推过）。

## 2026-12-02 · 1.0.4：`~/Documents/GitHub` 改成 `~/Documents/Forge`（Pith 的会话；本体）

- 站主把 `~/Documents/GitHub/` 改名成 `~/Documents/Forge/`（工程级的项目都在这里）。跟着改：`CLAUDE.md`、`ROADMAP.md`、`docs/adoption.md`、`docs/sessions.md`、`tooling/README.md` 和 `tooling/qa/` 两个脚本开头的用法、四套方案 `sync.json` 的 `root`、`schemes/peck/CLAUDE.md`、`schemes/pith/CLAUDE.md`。`history/` 下的旧记录不改。
- `.claude/launch.json` 里网站和 Pomelo 的路径改成相对的（`../personal-website`、`../pomelo`），再改名不用跟着改。
- **验证**：`npm test`。

## 2026-11-30 · Pith 1.5.0：第十一种记录「图片」的类型图标（Pith 的会话；非本体，仓库还是 1.0.3）

- **`types/image`**（站主 11-30 看了图批的）：Pith 1.3.0 知识库收图片以后一直借扫描件的图标。照「铅字 × 数字花园」画：实心的粗框，框里一大一小两片叶从底边长起来（大的带叶脉），左上一颗珊瑚色的太阳。几何在 `tooling/pith/glyphs.mjs`，`build.mjs` 写出 SVG；画了四种（叶、山、两片叶、太阳在右），15px 下叶加铅笔的那种像「编辑」、山太像所有 App，挑了这个，框加粗到和别的类型图标一样重。
- **跟着改**：`DESIGN.md` 第 5、6 节「十一种记录」；Design System 的 Records、Icons 预览、KnowledgeCard 的说明，`system.json` 的 Records 加一项。
- **验证**：`node tooling/pith/build.mjs --check` 一致（38 个资产）；`npm run qa -- --scheme pith` 170 项全过；`npm run build:ds -- --scheme pith`；`VA_BROWSER_CHANNEL=chrome npm run check:ds -- --scheme pith` 20 个预览明暗都没问题，Icons 那张看过、和别的十种并排 15px 和 96px 明暗都看过。云端没发（默认只在本地）。tag `pith-v1.5.0`，同步进 Pith 1.3.0（站主在对话里说了）。同步清单 `sync.json` 一个个列文件，新图标要加一行，第一次漏了、补上以后重打的 tag（没推过）。

## 2026-11-29 · Pith 1.4.0：两层选框 Pick（Pith 的会话；非本体，仓库还是 1.0.3）

- **两层选框 `Pick`**（待批）：先一家、再这一家的模型，从 Pith 1.1.0 验收时的「选模型」来（Pith `decisions/0041`），样式从 Pith 的 `app.css` 搬进 `bundle.css`（`pith-pick-*`），组件页 `components/Pick/`。顺手改了一处：没密钥时那一行提示原来是珊瑚色的字，改成绯红（珊瑚不写字）。
- **`pith-link` 不能点时变淡**（以前没有样子）；`Select` 的 README 写了定位：列表按内容定宽、放不下翻过去，量宽要量排版的宽（出场动画缩着 0.985，`getBoundingClientRect` 量出来短几个像素、最后一个字被省略）。Pith 里所有弹出层用同一套定位（`useAnchoredPop`）。
- **DESIGN.md**：第 5 节控件写进 `Pick` 和一套定位；第 7 节写洇开的圈里跟着整页轻轻漾（Pith 那边的做法）；第 9 节写设置页的块是 Pith 自己的版面。
- **验证**：`npm run qa -- --scheme pith` 168 项全过；`npm run build:ds -- --scheme pith`；`VA_BROWSER_CHANNEL=chrome npm run check:ds -- --scheme pith` 20 个预览明暗都没问题，`Pick` 的截图看过。云端没发（默认只在本地）。tag `pith-v1.4.0`，站主同意后同步进 Pith 1.2.0。

## 2026-11-27 · Pomelo 1.0.2：DevJanitor 的 14 个界面小图标（Pomelo 的会话；非本体，仓库还是 1.0.3）

- **第 4 批界面小图标**（`schemes/pomelo/marks/icons.mjs`，一共 182 个）：DevJanitor「清理」「环境」两页的类别徽章：依赖包 `package`、锤子 `hammer`、下载 `download`、App 窗口 `app-window`、簸箕 `dustpan`（三粒碎屑，和 DevJanitor 的扫帚一对）、秤砣 `weight`、光盘 `disc`、小幽灵 `ghost`、信封 `mail`、集装箱 `container`、花括号 `braces`、手机 `smartphone`、小机器人 `bot`、数据库 `database`（和「备份」同一个顶）。`for` 是 Pomelo 取用的 Lucide 名字，簸箕的 `Dustpan` 是 Pomelo 起的。站主 2026-11-27 在对话里授权 Pomelo 的会话照方案直接定、直接发，没在 bench 过目，`manifest.json` 记成 approved。
- **发现**：实心小点 `dots` 半径 0.9 及以下画不出来（`handFill` 每三个取样点留一个，只剩两个点、没有面积）；批过的磁盘、日历、是什么、问我四个图标里 0.9 的小点因此一直看不见。批过的几何不改，写进 `icons.mjs` 开头和 `DESIGN.md` §6。
- **Design System**：源跟着改（`system.json` 的 Icons 加 14 个，三处说明改成 182 个）；云端没发（默认只在本地），所以本地构建没写 index，bench 按记录补、新图标不列。
- **验证**：`node tooling/handmade/marks.mjs --check` 一致；14 个在 16、20、24、72 号、明暗下截图，和现有的并排看过；`npm run all` 全过（Pomelo 资产 525/525）。tag `pomelo-v1.0.2`，核对过 tag 以后同步进 Pomelo（只写了 14 个 SVG 和 `VERSION`、`README.md`、`SHA256SUMS`，`--check` 一致），Pomelo 那边接 `icons.tsx` 由它的会话做。

## 1.0.3 · 2026-11-27 · 用 Atelier 的项目有全部权限，四个仓库的规则对齐（在 pith 环境里做）

- **权限**（站主 2026-11-27，取代 11-26「各管自己那块」）：Pomelo、Peck、Pith 这些用 Atelier 的项目，对本仓库有全部权限：本体（`bench/`、共用的 `tooling/`、`skills/`、`docs/`、根目录、`package.json`）和自己负责的那块都能直接改、照本仓库的规矩提交、打 tag，不用问；只有改别家的方案、给 Atelier 加新功能先问站主，修小毛病按 1.0.x 直接做。用到本仓库之前先读 `CLAUDE.md`。写在 `CLAUDE.md`「几个会话怎么分」，`docs/sessions.md`、`ROADMAP.md`「授权记录」、`schemes/peck/CLAUDE.md` 跟着改。
- **三家 App 的规则跟着改**（站主授权直接改、直接提交）：Pith 规则 2、9，Pomelo「开工前」和「visual-atelier」，Peck「开工前」和「边界」，写法一致：用到 Atelier 先读它的 `CLAUDE.md`；在 Atelier 里的版本、Git、提交信息、tag 照 Atelier 的规矩；全部权限和两件先问；别人没提交的改动别动。各自的 HANDOFF 记了一行。
- **顺手对齐的**：Pomelo 让它在 Atelier 里写 `pomelo 1.0.0: …` 的提交信息，改成照 Atelier 的 `v<版本>: …`；Pomelo「新设计先在云端画布上出样子」（11-21）、本仓库 `canvases/README.md` 的「Claude 可以在云端探索」（11-05）、`docs/workflow.md` 的探索一步，改成默认在本地（11-25、11-26 定的）；Pith 补了 `AGENTS.md`（Codex 这类 Agent 读它）；Pomelo 的 `docs/atelier-sync.md` 是「用时再建、做完删」，1.0.2 写成「没有了」是错的，改回来。
- **验证**：只改了文档；`npm test` 过。三家提交前照各自的规矩跑了 `pnpm check`。

## 2026-11-24～11-26 摘要

逐条的结果和检查数字在 `history/changelog-2026-11.md`。

| 日期 | 结果 | 版本 |
| --- | --- | --- |
| 11-24 | 精简文档和代码（bench 删约 900 行）；Pith 定为 1.0.0、发到云端；Pomelo 的 `fold` 进方案；方案的 tag 补齐；新的 `check:canvases` 防板和生成器漂移；Phase 6 冷启动验收 | 仓库 `1.0.1`，Pith `1.0.0`，Pomelo `1.0.1`，Peck `1.0.0` |
| 11-25 | 两条规矩：云端不主动碰、只有本体才升仓库的版本号（站主） | — |
| 11-25 | Pith 的会话：七个新组件、换配色改成洇开不卡、Strip 的小枝桠和收起、衬线字光学居中、整页水面回来、生长阶段的悬停各演各的 | Pith `1.0.1`～`1.3.0` |
| 11-26 | 修 `dw` 的帮助和二十多处小毛病、源码少约 300 行、文档精简；用 Atelier 的项目各管自己那块、画布默认只在本地（站主） | 仓库 `1.0.2` |

## 1.0.0 之前 · 2026-11-13～11-24 摘要

| 日期 | 结果 | 版本 |
| --- | --- | --- |
| 11-13～11-16 | Pomelo v1.0（Pomelo 的会话）：见字如面、联动和玩物有志、格式条换 8 个图标、Atlas 新的几幕（Tabloid 1.1.0、1.1.1），收口时 Design System 按 1.0.0 发了 | Pomelo `0.7.0`～`1.0.0` |
| 11-16 | Phase 4 收尾，Phase 5、6 的准备；和 Pith 联动（`pith-wonder-*` 的规矩） | 仓库 `0.13.0` |
| 11-17～11-22 | Phase 5 第二条线：Claude、Codex、Argon 各做一版 Pith 的方案，合进 `main`；站主没挑三家的（评估在 `history/pith-phase5.md`） | — |
| 11-22 | 照 Phase 5 的教训改 Atelier：`skills/design-craft`、探索和定稿两档门槛、`dw frames`、画布运行时换新、共用零件 `canvases/_lib/`、规则文档改成短版；Pith 的新架构 | — |
| 11-22～11-24 | Pith Explore EX4–EX11（照新架构再做八轮），站主验收 EX11；建 `schemes/pith/`、优化页 R1，Pith 的旧轮次清掉 | Pith `0.1.0` |
| 11-24 | 合并 Pith 的设计；整个仓库一个版本号、从 1.0.0 起，每轮由 Agent 提交、站主推送；站主重建了 Git（之前的提交只在旧 `.git` 备份里） | 仓库 `1.0.0` |

## 到 v1.0 计划 · Phase 0–4 摘要（2026-11-12～11-16）

逐条的结果和检查数字在 `history/changelog-2026-11.md`，当时的计划在 `history/v1-plan.md`、`history/v1-phase4.md`。

| 日期 | 阶段 | 结果 | 仓库版本 |
| --- | --- | --- | --- |
| 11-12 | 计划分开 | Dawn Plan 归档进 `schemes/pomelo/history/`；仓库有了自己的版本号；`CLAUDE.md`「几个会话怎么分」 | `0.9.0` |
| 11-12 | Phase 0 文档整理 | 新建 `history/`；同一件事只写一处；改掉过期的说法 | — |
| 11-12～11-14 | Phase 1 清理（含补充、Refine） | 画布从 16 块剩 4 块，每个方案一块 Explore Deck，页名 EX/R；通用问卷模板（Vermilion 朱红）；三个 Design System 在现用账号都是最新的；bench 菜单分类、排队载入和定格；画布、页、画板改名删除和回收处；单张铺满放大缩小 | `0.10.0` |
| 11-15 | Phase 2 可信、顺手 | Vermilion 的 PNG 连导 10 次一致；`npm run all` 全绿、一步一步跑；bench 的 Checks；Tweaks 记住上次的值；断网能看、导出的单文件 HTML 断网能开；框在有板有眼里批准退回 | `0.11.0` |
| 11-15 | Phase 3 MCP | `dw mcp`：23 个工具，只在本机、不加遥测、没加依赖；只用 MCP 的 Agent 做完一块画布，Codex 连上 | `0.12.0` |
| 11-15 | Phase 2、3 验收和 Phase 3 Refine | 三家的 MCP 配置进仓库；worktree 各开各的 bench；第二条线的规矩和说明；Phase 1 留下的清理；文档精简 | `0.12.0` |
| 11-15～11-16 | Phase 4 第二条线 | Codex、Argon 各在自己的分支上画格式条的 19 个图标，Git 规矩都守住；三版并排评估；站主挑了换 8 个；Antigravity 的配置改成工作区插件 | `0.13.0` |

## 2026-11-02～11-11 摘要

逐条的结果和检查数字在 `history/changelog-2026-11.md`。

| 日期 | 阶段 | 结果 | 方案版本 |
| --- | --- | --- | --- |
| 11-02 | VL1 收官 | 10 个 Phase 全部验收；VL1 的过程移进 `schemes/vermilion/history/` | Vermilion `1.5.0` |
| 11-03 | VL2 · Phase 0、1 | Pomelo 视觉问卷第 1 轮、VL2 计划；图形语言定为 S3 线描贴纸、5 套配色 | — |
| 11-05 | VL2 · Phase 2、3 | 外框 B3 桌面拼贴；建 `schemes/pomelo/`（5 套配色明暗 520 对过 APCA）；截图固定走软件栅格 | Pomelo `0.1.0` |
| 11-06 | VL2 · Phase 4、5 | `canvases/` 成为画布的本地真身，`dw` 能拉回、发回、核对；画布界面（无限画布、单张铺满、Tweaks、旧版本） | — |
| 11-06 | 仓库合并 | visual-assets 和 visual-workbench 合成 visual-atelier，引擎在 `bench/` | — |
| 11-07 | VL2 · Phase 6、7 | 三个 Agent 只照文档冷启动通过；Design System「Pomelo 柚儿园」，手画零件打包进 `bundle.js`；发布 `tokens.css`；旧账号的云端逐份核对有本地源 | — |
| 11-07 | Dawn · Phase 1–3 | 柚儿园在现用账号重发；Pomelo 方言补齐、第一次同步进 Pomelo；柚子、模块贴纸、App 图标等 34 个资产；bench 有了批准状态、并排对比、全局深色和减弱动效 | Pomelo `0.2.0`、`0.3.0` |
| 11-08 | Dawn · Phase 4–6 | 通用贴纸 32 个、空状态插图 8 张、动效零件 37 个、外框原型；给消费方的 `consumer.css`；首页、日历、典型页的原型 | Pomelo `0.4.0`、`0.4.1` |
| 11-09 | Dawn · Phase 6 优化、7、8 | 纸纹换成平铺的小块（最长一帧从 989 毫秒降到 150 毫秒以内）；界面小图标 148 个；bench 给别的程序的接口（`serve --json`、`status`、`stop`、`open`、`/api/status`） | Pomelo `0.4.2`、`0.5.0` |
| 11-10 | Dawn · Phase 9 | 动效零件 `chat-pop`；Atlas 探索上云端，定稿 Tabloid 1.0.0，快照冻结和核对（`tooling/atlas/`） | Pomelo `0.5.1`、`0.6.0` |
| 11-10 | Peck 导入 | `schemes/peck/`（12 个资产）；`build:ds` 认 `themes`、`fonts`、`scaleGroups`；`sync` 认方案自己的文件 | Peck `0.1.0` |
| 11-11 | Dawn · Phase 10、11 | Tabloid 1.0.1～1.0.3、图标「时间穿梭」；同步收掉空文件夹；问卷模板用 `connectDb()` 等云端存储 | Pomelo `0.6.1`～`0.6.3` |

## VL1 结果（Vermilion）

| Phase | 结果 | 验收 | 版本 | tag 提交 |
| --- | --- | --- | --- | --- |
| 1 Set Up | 工具链；网站资产入库；Logo A 动作做成零件 | 10-23 | — | — |
| 2 Design System | 「Vermilion 朱红」发布到第 16 版，21 个组件 | 11-02 | — | — |
| 3 图形语言探索 | 定下「笔势与纸片」，大图墨感「提按」 | 10-30 | — | — |
| 4 图形语言成文与资产 | 规则，19 个资产，3 个动效零件 | 10-31 | — | — |
| 5 首批上线 | 同步工具、字标转曲线、默认分享图、分类图形、矢量空状态、搜索加载圆相、修灰影 | 11-01 | 1.0.0 | `aa08c37` |
| 6 动效小零件 | 链接下划线、话题栏滑移、数字计数、描边绘制；页头只放标志，网站不放分区装饰 | 11-01 | 1.1.0 | `ba3e583` |
| 7 404 与文末落款 | 「折页」，三版落款随机，描边绘制改为 640ms | 11-02 | 1.2.0 | `234c251` |
| 8 内容图标集 | 24 个，写法 `:名字:`，职业页的 ❗ 换成提示图标 | 11-02 | 1.3.0 | `5053e77` |
| 9 文章分享图 | 「低山」，网站构建时按标题生成，18 张，最大 48 KB | 11-02 | 1.4.0 | `55838d7` |
| 10 作品水印 | 「字标」，12 张作品图，网站构建时自动加，原图不动 | 11-02 | 1.5.0 | `309aebe` |

最终盘点：

- 65 个资产全部已批准，其中 3 张旧图留档。
- 11 个动效零件，其中 1 个旧版本留档。
- 网站里的副本 29 个文件，与 `vermilion-v1.5.0` 的构建逐字节一致。

最后一次完整检查（2026-11-02，Mac）：

- 质量检查 210 项通过、0 失败，水印检查 50 项通过，加对照网站 220 项通过。
- 两次导出 359 个文件逐字节一致。
- 网站完整 `npm run qa` 通过；站主确认线上文章分享图与画廊水印没有问题。

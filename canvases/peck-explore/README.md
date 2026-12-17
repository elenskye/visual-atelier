# Peck Explore

Peck（站主的本地 Coding Agent）的视觉探索画布。简报和日志在 `project/peck-explore-brief.md`（站主的话、每轮定了什么、淘汰了什么）；外框规则在 `project/peck-rules.md`（第三版，66 条，方案里 `schemes/peck/peck-rules.md` 是同一份）。

页的名字和留什么照 `canvases/README.md`「Explore Deck 的规矩」：探索全留；外框小样四轮是优化，每项只留最新的一份。页的 id 还是原来的（`v0`、`s1r1`…），生成器靠它只写自己那一页。

| 页 | 哪一轮 | 生成器 | 画板 |
| --- | --- | --- | --- |
| EX1：初版（11/08，整版退回） | 初版 | `gen-v0.mjs`（跑不了，留作记录） | 7 张 `X1-*`：`Main`、`Main-Light`、`Done`、`Home`、`Cards`、`Settings`、`Tokens` |
| EX2：配色、动效、图标 | 第 1 步图形语言第一轮 | `project/src/s1/` | 6 张 `X2-*` |
| EX3：主样板、四个细节、ASK 卡片、图标 | 第 1 步第二轮 | `project/src/s1b/` | 6 张 `X3-*` |
| EX4：界面字体、浅色的青、像素角、图标 | 第 1 步第三轮 | `project/src/s1c/` | 6 张 `X4-*` |
| R1：右栏模块、ONE SHOT、外框规则 | 第 2 步外框小样第四轮 | `project/src/s2d/` | 5 张 `Frame-*`（`Report`、`Rules`、`Side`、`SideFlow`、`Wide`），`peck-rules.md` 第三版 |
| R2：外框小样 | 第 2 步前两轮（只在那里画过的） | 冻结（`s2/`、`s2b/`） | 6 张 `Frame-*`：`Flow`（流程一览）、`Anatomy`（外框解剖）、`Settings`、`Api`、`States`、`StatesFlow`（迁移测试） |
| R3：色板、对比度、控件、字和尺寸、图标、动效 | 第 3 步方案 | `project/src/s3/` | 7 张 `Scheme-*`；定值源 `tokens.mjs` |
| R4：Design System | 第 4 步 | `project/src/s4/` | 4 张 `DS-*`；写方案 `project/scheme/`、构建 Design System、挂到 `project/ds/peck/` |

`s2/`、`s2b/`、`s2c/` 的生成器一跑就停（`FROZEN_OK=1 PECK_OUT=<别的目录>` 才跑），别写回 `project/`。

## 这些文件是什么

- `project/`：画板、`canvas.json`、简报、规则、生成器 `src/`、方案 `scheme/`、挂上的 Design System `ds/peck/`。生成器在 `project/src/`。
- `project/scheme/` 就是 `schemes/peck/` 的生成部分（1.0.1，approved）。`schemes/peck/` 另有不是生成的：`CLAUDE.md`、`AGENTS.md`、`sync.json`、各目录 `README.md`、`type/fonts/`。
- `blobs/`：画板用的六个文件（两个字体，第 1 步的四张位图：现在的图标原图 `b44f0f…`、A1 `75a536…`、A2 `2e8a78…`、A3 `b2b77d…`）。
- `gen-v0.mjs`：初版 7 张的生成器，读的是第一版方案（已经整份换掉），现在跑不了，留作记录。
- `.ds/`（不进 Git）：第 4 步生成器构建出的 Design System。

## 生成

都在 Node 22 下（`source ~/.nvm/nvm.sh && nvm use 22`）。每一步的 `gen.mjs` 只写自己那一页的画板和 `canvas.json` 里自己那一页，页名、页的先后、打开时落在哪页以 `canvas.json` 为准，这一页还没有时才加上；同一份源两次生成逐字节一致。这里的生成器没用 `writePage`，不读 `edits.json`：站主在界面里改过板名、删过板，重跑之前先把改动写进生成器。

- 第 1–3 步：在 `project/src/<步>/` 里 `node gen.mjs`（第 3 步要 `VA_ROOT=<仓库根目录>` 取 `apca-w3`）。要写到别处看结果加 `PECK_OUT=<目录>`（目录里先放一份 `canvas.json`）。
- 第 4 步：它先写 `project/scheme/`，再按这份方案构建 Design System，所以 `VA_ROOT` 要指向一份 tooling 的临时副本，里面的 `schemes/peck` 是指到 `project/scheme/` 的软链接（tooling 要复制，不能软链接，不然它认的还是仓库里的 `schemes/peck/`）：

  ```bash
  T=$(mktemp -d) && cp -R tooling package.json "$T"/ && ln -s "$PWD/node_modules" "$T/node_modules" && mkdir -p "$T/schemes" && ln -sfn "$PWD/canvases/peck-explore/project/scheme" "$T/schemes/peck"
  ```

  ```bash
  cd canvases/peck-explore/project/src/s4 && VA_ROOT=$T node gen.mjs
  ```

  然后把 `project/scheme/` 复制到 `schemes/peck/`（`rsync -a`，不带 `--delete`，留住不是生成的文件），再在仓库根目录 `npm run build:ds -- --scheme peck`，和 `.ds/project/` 应该一样。
- 检查：`VA_BROWSER_CHANNEL=chrome node bench/bin/dw.js check peck-explore --board <文件>`。

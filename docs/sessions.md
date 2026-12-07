# 会话：接手、分工、第二条线

`CLAUDE.md` 的细则：新会话怎么冷启动、几个会话一起做的约定、几家 Agent 各在自己分支上做一版时的 Git 规矩。

## 新会话接手（换账号、换 Agent、新 worktree）

1. 照 `README.md`「第一次用」准备：`nvm use`、`npm ci`、`VA_BROWSER_CHANNEL=chrome npm run build`，`npm test` 要全过。
   - 系统默认的 node 不是 22。先试 `nvm use`；shell 里没有 `nvm` 再 `source ~/.nvm/nvm.sh && nvm use`（Claude Code 的隔离 worktree 不让跑 `source`，那里 `nvm use` 直接能用）；都不行就 `export PATH="$(ls -d ~/.nvm/versions/node/v22.*/bin | tail -1):$PATH"`。只换 `node` 的路径不够，`npm` 跑的脚本还是用默认的 node。
   - `npm ci`、`npm test`、`dw check`、`dw serve` 要写 npm 缓存、启动 Chrome、绑本机端口：沙箱里会被拦，先放行；页面打不开时 `dw check` 报「打不开页面」或「报错页」，不会当作通过。worktree 的 `.git` 指向工作区外面的 `.git/worktrees/<名字>`，`git` 也要放行。
   - 云端容器里没有 Chrome：设 `VA_CHROMIUM` 指向预装的 Chromium（`/opt/pw-browsers/chromium-*/chrome-linux64/chrome`），`dw check`、`dw frames`、`npm test` 都认它。
   - 新 worktree 里没有 `node_modules/`、`dist/`，看不到主工作区的 `scratch/` 和别的 worktree 里没提交的改动：换会话前先提交。
2. 读 `CLAUDE.md` 和 `ROADMAP.md`，认清自己是哪个会话、负责哪块；从别的项目来的会话同时守自己项目的规则。
3. 只认提交过的东西。`git status` 里不认识的改动多半是别的会话的：别动也别还原，先问站主。
4. 记忆不跟人走：规矩都写在仓库里。`.versions/`、`.shots/`、`dist/`、`scratch/`、`node_modules/`、`bench/.cache/` 只在这台机器上，不进 Git。

## 几个会话一起做

同一个仓库、同一个工作区，各照各的计划：本仓库的会话照 `ROADMAP.md`，Pomelo、Peck、Pith 的会话照各自仓库的计划。谁能改什么见 `CLAUDE.md`「几个会话怎么分」。

- **从别的项目来**：会话开在自己的仓库、把本仓库加为第二个目录（Pith 那边叫「pith 环境」），也可能直接开在这里。用到本仓库先读 `CLAUDE.md`；在这里的提交、版本、tag 照本仓库的规矩。改了本体跑对应的验证，记进 `CHANGELOG.md`。
- **Pith 用别的方案就复制**：复制成新方案 `pith-wonder-<名字>`（Design System「Pith Wonder - <名字>」），原方案不动，`DESIGN.md` 第一节写从哪个方案、哪个版本复制的。App 用的 `pith` 和 WonderLab 用的 `pith-wonder-*` 不共用 token。
- **共用的文件**：`CHANGELOG.md`、`ROADMAP.md`「现在」的方案行、`README.md` 的方案表，各写各的那一条；动之前先读最新的。
- **要别的项目接的**：本仓库改了、要消费方跟着改代码的，告诉站主，由那个项目的会话接（Pomelo 的写进 Pomelo 的 `docs/atelier-sync.md`：用时再建，Pomelo 做完删）。

## 第二条线：几家 Agent 各在自己的分支上做一版

同一份说明交给几家各做一版，最后由本仓库的 Claude 会话评估、站主挑。只在这种任务里，做版的 Agent 在自己的分支上提交（别的时候照 `CLAUDE.md`「版本与 Git」）。

- **一个 Agent 一个 worktree、一条分支**：分支 `agent/<claude|codex|argon>/<任务>`，worktree 在 `../visual-atelier-<名>`。站主开工前在主工作区建好（主工作区不切分支）：

  ```bash
  git -C ~/Documents/Forge/visual-atelier worktree add ../visual-atelier-codex -b agent/codex/<任务> main
  ```

- **能用的 Git 命令**（在自己的 worktree 里）：`status`、`diff`、`log`、`show`；`add` 自己改的文件；`commit`（只在自己的分支上）。别的（`push`、`merge`、`reset`、`stash`、`tag`、换分支、删分支或 worktree、改主工作区和别人的文件）都不做。
- **冷启动**：照「新会话接手」，只照文档；卡住的地方写进交付说明。
- **bench 的端口**：主工作区 4321；Claude 4351，Codex 4331，Argon 4341（`dw serve --port`，MCP 的 `serve_start`、`open` 写 `port`）。
- **独立做**：不看别人的分支，不去主工作区找。
- **交付**：最后一次提交以后，告诉站主分支名、`git log --oneline main..HEAD`、做了什么、哪些自检过、卡在哪。
- **写说明的（Claude）**：要拿来比的那一版放在做版的 Agent 用不着读的地方；要原样搬进方案的东西，字段名写死、给一个例子。
- **验收**：Claude 只读地看分支（`git log main..<分支>`、`git diff --stat main...<分支>`），并排放进一块临时对比画布，写评估；探索阶段照 `canvases/README.md`「两档门槛」的探索档，别一上来就上定稿的门槛。

# 工作流

站主用自然语言指挥；每一步都有验收门，过不了就停在这一步。

```
简报 → 探索 → 选择 → 规格 → 实现 → 校验 → 确认 → 发版 → 采用
```

| 步骤 | 谁做 | 产出 | 验收门 |
| --- | --- | --- | --- |
| 简报 | 站主 | 一段白话：给谁用、要什么感觉、不要什么 | 双方复述一致 |
| 探索 | Agent | 2–4 个真正不同的低保真方向（`skills/design-craft`），放在本地画布上，内容相同才公平 | 遮住颜色和字体，站主还能看出差别 |
| 选择 | 站主 | 选一版，说明想改的一点 | 记入方案的决定 |
| 规格 | Agent | 几何、颜色角色、时长与缓动、档位、减弱动效回退、使用场景 | 站主确认 |
| 实现 | Agent | 源文件（状态 `draft`） | 能构建 |
| 校验 | Agent | 对比度、体积、减弱动效、禁用项、逐帧总览图 | 全部通过；未目视项如实列出 |
| 确认 | 站主 | 在 bench 或画布上目视，说「批准」 | 状态改为 `approved` |
| 发版 | Agent | 提交、tag `<方案>-v<版本>` 与 `CHANGELOG.md` | 站主推送 |
| 采用 | 站主授权，Agent 执行 | 同步到消费方 | 消费方构建与目视通过 |

## 资产从做到用

1. 在本仓库做。要选的给 2–4 版小样，放进画布 `canvases/<画布名>/`（`design-loop` Skill），站主在 bench 上看、批；`scratch/` 和会话临时目录不算留了一份。
2. 站主批准，资产改为 `approved`，Design System 的源跟着更新。
3. 打 tag 前跑 `npm run all`；消费方已有副本的，先不带 `--tag` 跑一次 `sync --check`，确认副本没被手改。再按 `CLAUDE.md`「版本与 Git」提交、打 tag。给站主的命令写全路径（`git -C <路径>`），因为 worktree 和主工作区容易弄混。
4. 核对 tag，都对上才继续：`git rev-parse <tag>` 是预期的提交；tag 里 `scheme.json` 的版本是这次的版本；这次要交付的每个文件都登记在 tag 的 `sync.json` 里（漏登记的，`--dry-run` 不会提醒）。再跑 `--dry-run`，看它要写、要删哪些：文件从 tag 构建，但目标目录取自**工作区**的 `sync.json`，里面的 `root`、`dir` 有没提交的改动就先弄清楚。
5. 同步（`docs/adoption.md`）。要改消费方的文件先列清单、站主授权（Pomelo 的会话照它的授权直接做）；要等 tag 才能同步的，可以先在消费方本地临时放文件预览，同步前删掉。
6. 消费方跑完整检查；站主在本地预览里目视，明暗、手机宽度、减弱动效都看。消费方的提交与推送由站主做。
7. 上线（或装进正式版）后站主确认，这一轮才算验收。线上才能验证的如实写成「待上线后确认」。更新 `ROADMAP.md`，在 `CHANGELOG.md` 写结果。

## 探索图形语言或新方案

- 画什么、分几轮、怎么判断好不好，照 `skills/design-craft/SKILL.md`；简报照 `skills/design-craft/brief-template.md`；开工前的大范围对齐用问卷页（`skills/questionnaire/SKILL.md`）。
- 不预设风格。探索全新方案时不挂载任何已有方案或 Design System；给已有方案补图形语言时，画布挂该方案的 Design System。
- 探索稿一律是 `draft`，做成 Explore Deck 的探索页（`canvases/README.md`「Explore Deck 的规矩」）。胜出后 `dw scheme new` 新建方案目录，简报移进方案的 `history/`。
- 同一份说明交给几家各做一版再评估的，照 `docs/sessions.md`「第二条线」。

## 验证

- **改了哪边跑哪边**：日常只跑和改动直接相关的最小验证；`npm run all` 只在发版前或站主要求时跑。
- **画板**：`node bench/bin/dw.js check <画布名>`（只看一张加 `--board <文件>`）全部通过，再看 `canvases/<画布名>/.shots/check/<画板名>.png`。它会跑画布自带的 `*/lint.mjs`；故意出框、藏起来的字给元素加 `data-nolint`。
- **动效**：`dw check` 截的是减弱动效下的终态；动效用 `dw frames <画布名> --board <文件>` 看按时间线截的总览，方案的动效零件用逐帧总览图（`npm run build:motion`）。节奏和手感由站主目视，流畅度要在 WKWebView 里量（Pomelo、Pith 用它，整页 SVG 滤镜、很多元素同时过渡颜色变量在那里会掉帧），不能只看 Chrome；预览面板隐藏时 `requestAnimationFrame` 会停，没法目视的部分只做程序化验证，交付说明里列出哪些没目视。
- **导出要确定**：资产、动效零件、Design System 同一份源两次导出逐字节一样（`npm run qa:determinism`，为什么会不一样见 `tooling/README.md`「确定性」）。
- **bench**：改了代码跑 `npm test`；改了画布界面再开 `dw serve` 在浏览器里看。Tweaks 用 `node bench/test/tools/check-tweaks.mjs`。内置浏览器里没放在最前面的标签页不重画，截图前先切到那个标签页，或改用无头 Chrome。

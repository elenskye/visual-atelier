# CLAUDE.md（方案）

继承仓库根目录的 `CLAUDE.md`。本方案的气质、禁用项、色板与动效数值以同目录 `DESIGN.md` 为准；与根规则冲突时，以根规则为准并告知站主。

`AGENTS.md` 是指向本文件的软链接。

- **留档**：这是 Peck（站主的本地 Coding Agent）的方案，0.1.0 站主 2026-11-10 批了，2026-11-24 内容不变定为 1.0.0。Peck 的仓库已经停止开发并删除（2026-12-17 站主定）：方案、Design System 和画布 `canvases/peck-explore/` 留着不删，给别的仓库和以后的开发当参考；不再同步到哪里，不再有 Peck 的会话，这一块归本仓库的会话。
- 改任何视觉基线前，先完整阅读 `DESIGN.md`；外框怎么放（三栏、右栏四个页签、卡片、权限三档）在同目录 `peck-rules.md`。
- `approved` 的资产不改几何与参数，要改开新版本。
- 本方案的 token 与规则不得借用其他方案（Vermilion、Pomelo）；不写 `tokens/graphic.json`、`tokens/handmade.json`。
- **源从哪来**：0.1.0 的全部文件由画布 `canvases/peck-explore/` 的第 4 步生成器（`project/src/s4/`）生成，画布里 `project/scheme/` 是同一份。改方案先改生成器、在画布上给站主看，批了再复制过来；不直接手改这里的生成文件。不是生成的：`CLAUDE.md`、`AGENTS.md`、`sync.json`、各目录的 `README.md`、`type/fonts/`（两个 OFL 字体和许可原文）。
- **Design System**：只从本目录生成（`npm run build:ds`，`tokens.config.json` 的 themes、fonts、scaleGroups 都要认）。不直接改生成的页面。
- 演示只用假数据：项目名、任务、文件路径都编，不出现站主真实项目的路径。
- `sync.json` 是当时同步到 Peck 的清单，留档、没有去处；tag 叫 `peck-v<版本>`。别的项目要取用这套方案：先问站主，再照 `docs/adoption.md` 给它登记一个消费方。

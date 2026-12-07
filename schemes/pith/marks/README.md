# marks

Pith 的图形，全部由 `node tooling/pith/build.mjs` 从 `tooling/pith/glyphs.mjs` 生成（清单 `manifest.json`，`--check` 核对），别手改：

- `logo/`：`pith.svg` 蕨芽 Logo；`pith-grow.svg` 会长的那一版（只在 `motion/logo-grow/` 用）；`app-icon.svg` App 图标（颜色写死，纸与海）。
- `icons/`：顶栏三个（kb、lib、set）、界面四个（new、search、send，1.7.0 加的 inbox 暂存箱）。
- `plugins/`：设置 › 插件里自带的十个（1.7.0）。`symbols/`：十六枚通用图标，给自写的技能挑（1.7.0）。
- `types/`：知识库的十一种记录（`image` 图片 1.5.0 加的）。`stages/`：生长阶段（seed、sprout、evergreen）。
- `agents/`：十四个 Agent 图标的静止样子（会动的在 `motion/agents/`）。
- `avatars/`：十八枚头像（植物印章，1.6.0 加的，1.6.1 记成已批，1.6.2 改成一笔画 + 一颗珊瑚点）：五个内置角色、五个子代理、八枚给自建的角色挑。
- `garden/`：`leaf.svg` 首页的那片叶子（主脉、十对侧脉、叶缘、五颗芽，1280×800 窗口里的坐标，裁到叶子那一块）；放在 `color-accent` 里用，淡度写在文件里。Design System 的封面也用它。

单独打开靠属性上色（实心 `currentColor`、细线描边、珊瑚色 `var(--color-coral)`）；内联进页面时保留 `.t .so .st .co` 和部件的类名（`.stem`、`.l1`、`.b3`、`.w0`……），动效照类名动。

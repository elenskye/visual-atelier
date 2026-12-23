# Icons

铅字 × 数字花园：实心、一粗一细，每个图标一处珊瑚色（芽、种子、注码）。48 格画，24px 起用；颜色跟 `currentColor`，珊瑚色走 `--color-coral`。文件在 `marks/`（`icons/`、`structures/`、`markers/`、`types/`、`stages/`、`agents/`、`avatars/`、`plugins/`、`symbols/`），由 `tooling/pith/` 生成。插件和通用图标（1.7.0）20px 起用，放进 `.pith-ink` 的按钮或 `.pith-row`、`.pith-lift` 里悬停就上墨；插件「知识库」悬停是茎先长、叶脉再拉开（1.8.0）。

脉、思维导图、格式侧栏和 `marks/structures/` 的八枚结构图标用 `glyph-grow`，通用的上墨给它们让开；导图 AI（`icons/ai`，1.13.0）照通用的上墨。顶栏的实验（`icons/lab`，1.16.0）和文献库、设置一样用 `topbar-grow`。`marks/types/map.svg` 是 16px 的导图类型标签，取第二色。`marks/markers/` 是问号和星，16 格，内联时保留 `mk-q`、`mk-star`。问号默认墨底纸字，需要反色时在主题上对调 `--marker-ink`、`--marker-paper`。

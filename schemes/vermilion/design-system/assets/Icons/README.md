# Icons

本系统自有的图标。通用图标用 Lucide，不收录在这里。`-light` 放在浅色页面上，`-dark` 放在暗色页面上，都已经上好色。

- `glyph-<类别>-*.svg`：分类图形三笔版，显示 ≥ 48px（无封面卡片 44px 也用它）；`glyph-<类别>-simple-*.svg` 是简笔版，显示 ≤ 32px。类别：`write` 写作、`project` 项目、`gallery` 画廊、`create` 创作、`travel` 游记、`other` 其他。要悬停写出的动效时，用 CategoryGlyph 的内联写法。
- `icon-<名字>-*.svg`：内容图标，写进内容、替代 Emoji，显示约 1.2em（见 ContentIcon）。
- `end-mark-<版>-*.svg`：文末落款，显示 40px：`arrive` 抵达、`hills` 远山、`dots` 三点（见 Prose）。
- `route-glyph.svg`：漫游路径小图标，只放在小标题前（见 SectionHeading）。用 `currentColor`，要内联并用 `color-accent` 上色；用 `<img>` 显示时会是黑色。

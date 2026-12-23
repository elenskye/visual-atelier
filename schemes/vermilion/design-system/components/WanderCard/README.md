# WanderCard

「呦呦漫游」卡片，整张卡是一个链接，内容依次是标题、摘要、元信息（类别 · 语言 · 月份，见 ContentLabel）。

- **图片卡** `.wander-card--image`：带表面色和阴影，封面裁成 16:10。
- **无图卡** `.wander-card--plain.va-glyph-trigger`：常态透明、无描边，标题左侧放 44px 的分类图形；卡片窄时图形移到标题上方。标记取 `motion/category-glyph-hover/single/<类别>.fragment.html`，每张卡的遮罩 id 换成唯一前缀；没有对应图形的类别退回 Lucide `route`（`.wander-card-icon`）。
- **悬停与聚焦**：整卡上浮，标题变朱红；无图卡此时才出现表面色、描边和阴影，分类图形一笔笔写出（`expressive`）。
- **封面加载失败**：给卡片加 `.has-missing-image`，会退回分类图形（图片卡里预先放一个 `.wander-card-glyph--fallback`）。
- **卡片墙** `.wander-wall`：网站用脚本计算行数做瀑布流；没有脚本时设 `grid-auto-rows: auto`。

**使用方提供**：标题、摘要、类别、语言、月份、封面图（可选）、链接。

**不要**：给卡片加彩色边、标签胶囊或按钮；在一张卡里放两个链接；把封面裁成别的比例。

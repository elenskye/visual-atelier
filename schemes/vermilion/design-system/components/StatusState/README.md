# StatusState

没有内容和找不到页面时的两种状态：一个带插图的空状态框，和一整页双语 404。插图都是图形语言的矢量图，外背景透明。

**空状态** `section.wander-empty`：内联的 `marks/graphic/empty-graphic.svg` 加一句文案。筛选结果为空、搜索无结果、集合为空时都用它，加 `role="status"`。

**404 页**：PageHeading 的写法（小标题「404」、大标题、导语）→ 插图「折页」（标记取 `motion/not-found-intro/not-found-intro.fragment.html`，打开页面时写一次，减弱动效时静态）→ 英文段落 `.not-found-en`（加 `lang="en"`）→ 两个 ButtonLink。

要用 `<img>` 时取 `assets/Illustrations/` 里上好色的版本。

**文案**：先说现状，再给出路，语气平静。404 用「走到了地图之外」/「Beyond the edge of the map」，延续「漫游」的说法。

**使用方提供**：状态文案、返回链接。

**不要**：手改插图的几何或颜色；在空状态里放朱红或警告色；用「出错了！」这类语气。

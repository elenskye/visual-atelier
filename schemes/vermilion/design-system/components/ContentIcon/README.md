# ContentIcon

内容图标：写进网站内容里、替代 Emoji 的小图形，画法是「笔势与纸片」的简笔加纸片。

**写法**：Markdown 正文与 frontmatter 的文字字段里写 `:名字:`，例如 `:tip: 中文页面简历仍在完善中`，网站构建时换成内联图标。只认清单里的名字，其他冒号写法原样保留；代码里不替换。名字看 `assets/Icons/` 的 `icon-<名字>`，全部标签在本方案的 `marks/icons.json`。

**结构**：`span.va-icon`（`role="img"`，`aria-label` 是页面语言的标签）里放内联 SVG（自身 `aria-hidden`）。跟着字号走，不用另设尺寸。

**颜色**：放在链接里（含 `<a>` 做的 ButtonLink），悬停时笔势跟着文字变色（正文链接变朱红，ButtonLink 变 `color-accent-strong`）；`<button>` 没有这条样式。静态，不做动效。

**和 Lucide 分工**：Lucide 管网站界面自己的通用图标（导航、按钮图标、搜索、社交入口、卡片控件）；内容图标只出现在内容里，由写内容的人选用。两套不混用。

**不要**：在界面控件上用内容图标；在内容里用 Emoji 或 Lucide；放大成插图或放进标题；一句话里连排一串；手改 SVG。

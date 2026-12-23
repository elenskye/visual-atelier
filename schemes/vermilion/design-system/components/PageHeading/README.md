# PageHeading

每页开头的标题区：大写的页面小标题（英文页面名）、衬线大标题（可带一个朱红徽标），下面一段灰色导语。

- 徽标 `.page-count` 的数字补零到两位（`08`），要带 `aria-label`（「08 篇」）；文字版 `.page-count--text` 放一个短状态词。
- 计数（`calm`，零件 `count-up`）：数量徽标从 `00` 数到实际篇数，每次打开网站只数一次。徽标加 `va-count is-playing` 和 `style="--va-count-to: <数值>"`，真实数字包在 `span.va-count-value` 里；页面 `<head>` 里放 `motion/visit-once.js`。
- 页面宽度 `.page-shell`：标准版不加后缀，另有 `--wide`、`--narrow`、`--split`。

标题区留白，不放分区装饰。

**使用方提供**：小标题、标题、导语文案；数量或状态词。

**不要**：一页出现两个 `h1`；给大标题加粗或上色；导语写成多段。

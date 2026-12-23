# marks

静态矢量，资产和状态见 `manifest.json`。

- 从网站迁入、手工维护的：Logo A 系列、favicon、应用图标、`route-glyph.svg`。
- `graphic/` 的 SVG、`icons.json`：图形语言「笔势与纸片」和内容图标，由 `npm run build:graphic` 生成；`graphic/graphic.css` 是手写的。
- 转曲线的字标、`illustrations/og/default-v3.svg`、`og-card/template.json`、`watermark/template.json`：由 `npm run build:derived` 生成（参数在 `derived.json`）。两个模板的颜色已经上好，因为它们要交给网站构建时的生成模块。
- `illustrations/` 里的三张位图是被取代的旧插图，只留档。

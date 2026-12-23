# Logos

Logo A：点状虚线路径加终点圆圈。不改几何、线宽和虚线节奏，不加阴影、渐变或外框。

- `logo-mark.svg`：标志，单色线稿，用 `currentColor`。放进页面时内联并用 `color-accent-strong` 上色；用 `<img>` 显示时会是黑色。要悬停动效也必须内联（见 SiteHeader）。`logo-mark-light.png` / `-dark.png` 是上好色的位图，适合直接贴进画布或幻灯片。
- `logo-lockup-paths.svg`：标志加名字「Elen Skye」，文字已转成曲线，各处显示一致，优先用它；整个用 `color-text`，`-light.png` / `-dark.png` 是上好色的位图。`logo-lockup.svg` 是同一个字标，但名字还是文字，不同设备上字形会略有不同。
- `wordmark.svg`：只有名字（转曲线），和标志同高并排就是 `logo-lockup` 的排法。网站页头不放名字。
- `logo-mono-black.svg` / `logo-mono-white.svg`：纯黑、纯白版，用于单色场合或照片上。
- `app-icon-180.svg`：应用图标；`apple-touch-icon.png`：iOS 主屏图标。
- `favicon-light.png` / `favicon-dark.png`：浏览器标签页图标。网站用的是一个按系统明暗自动切换的 SVG；资产库会去掉 SVG 里的样式，所以这里给位图。

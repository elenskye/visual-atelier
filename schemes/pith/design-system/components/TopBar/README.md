# TopBar

左边 Logo 回对话。五格居中，依次是脉、思维导图、实验、文献库、设置。悬停 0.35 秒后出名字。⌘K 搜索，⌘\ 或两指往右滑打开对话历史。

`pith-topbar` 内放 `pith-brand` 和 `pith-topbar-nav`。每格用 `pith-iconbtn pith-ink`，放内联 SVG、`pith-tip` 和 `<i class="pith-topbar-dot" aria-hidden="true"></i>`。按钮带页名的 `aria-label`；当前格加 `is-current` 和 `aria-current="page"`，图标加深，底边下方 7px 显示 4px 珊瑚点。

脉、思维导图用 `glyph-grow`，实验、文献库、设置用 `topbar-grow`。打开 App 或悬停 Logo 时用 `logo-grow` 和 `marks/logo/pith-grow.svg`。

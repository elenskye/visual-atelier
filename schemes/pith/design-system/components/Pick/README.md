# Pick

两层选框（1.4.0，**待批**）：先选一家、再选这一家的模型。从 Pith 1.1.0 验收时的「选模型」来（Pith `decisions/0041`）。

**写法**：按钮 `<button class="pith-pick pith-pick--line">`（输入框下面一行字：模型名 + `<em>想 · 中</em>`；模拟的 `<em class="is-mock">模拟</em>`）或 `pith-pick pith-pick--field`（设置里有框的：`<span class="pith-pick-p">Anthropic</span><span class="pith-pick-m">Claude Opus 5.5</span>`），打开时加 `is-open`。弹出层 `<div class="pith-pick-pop">`：`<div class="pith-pick-cols">` 里左边 `<div class="pith-pick-side">` 一家一个 `<button class="pith-pick-group">`（`<i class="is-ready">` 有密钥、`is-side` 正在看的那家、`is-on` 选中的那家），右边 `<div class="pith-pick-stack">` 里每家一份 `<div class="pith-pick-list">`（正在看的那份加 `is-side`，别的叠在同一格、看不见），一项 `<button class="pith-pick-item"><b>模型名</b><span><em>想 · 中</em><em>价</em></span></button>`（`is-on` 选中、`is-active` 键盘或鼠标停在上面）；这一家没密钥时清单上面一行 `pith-pick-need`；底下 `pith-pick-foot` 放一个去设置的 `pith-link`。只有一家时弹出层加 `is-one`，没有左栏。往上开加 `is-up`，收起加 `is-out`。

定位、键盘、退场和 `Select` 是同一套（Pith 的 `src/shared/controls.tsx` 的 `useAnchoredPop`）：贴着按钮，放不下翻过去，高出来的在清单里滚；只在打开时量一次，换一家不跳。

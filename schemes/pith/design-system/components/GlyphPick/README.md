# GlyphPick

挑图标（1.8.0，**待批**）：给站主自己写的技能挑一枚通用图标（Pith 2.0.0 的 `.pl-pick` 回补进来），一排放下十六枚。

**写法**：`<div class="pith-glyphpick" role="radiogroup">` 里一格 `<button class="pith-ink" role="radio" aria-checked="false" title="lens">` 放一枚 `marks/symbols/` 的图标（24px）。没选的半淡，悬停变实、图标上墨；选中的加 `is-on`（一圈墨色的细框）；再点一次选中的是不挑（回到默认的清单）。圆的印章（角色的头像）那一种在 Pith 里（`.seal-pick`）。

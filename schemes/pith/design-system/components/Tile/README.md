# Tile

卡片墙（1.8.0，**待批**）：设置 › 插件、技能（Pith 2.0.0 的 `.pl-card`、`.pl-chip` 回补进来）。

**写法**：`<div class="pith-tiles">` 里一张卡 `<button class="pith-tile pith-lift pith-ink" style="--i:0">`：图标（`marks/plugins/` 或 `marks/symbols/`，40px）、`<b>名字</b>`（技能名是代码时加 `is-code`）、`<code>/命令</code>`；右上角的来源小胶囊 `<span class="pith-tile-src">`；关着的加 `is-off`（整张变淡，来源不变）；最后一张新建的 `pith-tile is-new pith-ink`，里面只放一个「＋」。`--i` 是第几张，进场一张接一张往上浮（0.03 秒）。

小卡 `<span class="pith-chips">` 里一枚 `<button class="pith-chip pith-ink">`：24px 的图标加名字，小窗里「带的技能」「来自的插件」用。

悬停照 `hover`：`pith-lift` 上浮 3px、`pith-ink` 淡底滑进来、图标上墨。墙的列宽、小窗怎么摆是 Pith 的版面。

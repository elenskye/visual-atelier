# Flow

流程图（1.8.0，**待批**）：插件小窗里一个技能怎么走（Pith 2.0.0 的 `.pl-flow` 回补进来；摆法在 Pith 的 `src/settings/flowLayout.ts`，组件在 `PluginFlow.tsx`）。

**写法**：`<div class="pith-flow">` 里一张 `<svg>`：线 `<path class="pith-flow-seg" pathLength="1" style="--d:.07s">`（回头的那道加 `is-back`：强调色、长得慢一点）；线上的小字 `<text class="pith-flow-tag">`；一步 `<g class="pith-flow-node is-step" role="button" tabindex="0">` 里一个胶囊 `<rect rx="高的一半">` 和 `<text>`（点了加 `is-on`：填强调色、字是 on-accent；悬停描边变珊瑚）；分岔 `<g class="pith-flow-node is-branch">` 里一个菱形 `<path>` 和 `<text>`。点了一步，图下面 `<div class="pith-flow-section">` 展开那一节的原文，再点收起。

**长法**：`--d` 是每一段开始长的时刻，一段接一段隔 0.07 秒；线 0.45 秒画出来，节点从 0.6 倍弹到原大，回头的那道 0.8 秒。减弱动态效果时直接画好。坐标和 `--d` 由调用方算。

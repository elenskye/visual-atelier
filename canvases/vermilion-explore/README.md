# Vermilion Explore

Vermilion 图形语言的探索画布，探索已经结束，四页全部保留，一张都不删。定稿的规则和资产在 `schemes/vermilion/`。

- 板没有生成器（16 个 `*.dc.html` 和 `canvas.json`）：要改就直接改 `project/` 里的文件。板和页名见 `project/canvas.json`。
- 图片在 `blobs/`，每张从哪来记在 `blobs.json`：`file` 是脚本生成的路径，`source_sha256` 是脚本输出的校验和，`sha256` 是存下来的版本。标了 `saved` 的 12 张（第一轮 B 方向的分类图形）当时的脚本没留下，做不出来，以存着的文件为准。
- `X1-A-one-line`、`X1-B-flow`、`X1-C-ripple`、`X1-D-paper`、`X1-E-brush`、`X2-Site-light`、`X2-Site-dark` 里有站主两篇已发表文章的标题和摘要，站主同意原样收。

## 重新生成图片

`blobs/` 已经进 Git，平时不用重做。要从脚本重做并逐张核对：

```bash
node canvases/vermilion-explore/rebuild-blobs.mjs
```

它跑两遍 `graphic-language-r3/` 的脚本（默认墨感一遍，`X3-PPT` 的两张章节页用的三缕飞白 `split` 一遍），再在 Chrome 里把 SVG 重新序列化（`<path/>` 变成 `<path></path>`），和 `blobs.json` 的 `sha256` 对上才写。只想看脚本的原始输出，在 `graphic-language-r3/` 里跑 `render.js`、`render2.js`、`render3.js`、`render4.js`，输出在 `out*/`，不进 Git。

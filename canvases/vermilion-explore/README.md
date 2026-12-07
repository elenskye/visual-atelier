# Vermilion Explore

Vermilion 图形语言的探索画布，探索已经结束。四轮都是探索（挑方向、挑处理），一张都不删，照 `canvases/README.md`「Explore Deck 的规矩」分成四页，画板叫 `X<轮>-…`，标题不带轮次。

| 页 | 画板（`project/<名字>.dc.html`） | 图片来自 |
| --- | --- | --- |
| EX1：五个方向（A 一笔、B 流线、C 涟漪、D 剪纸、E 笔势） | `X1-Overview-light`、`X1-Overview-dark`；放进网站里看：`X1-A-one-line`、`X1-B-flow`、`X1-C-ripple`、`X1-D-paper`、`X1-E-brush` | `render.js`；B 方向的 6 个分类图形（明暗共 12 张）在 `blobs/`；放进网站的图形内联在页面里 |
| EX2：深挖笔势，融合剪纸 | `X2-Dimensions`、`X2-Fusion`、`X2-Site-light`、`X2-Site-dark` | `render.js`、`render2.js` |
| EX3：规则成文、迁移测试 | `X3-Icons`、`X3-PPT`、`X3-Pomelo`、`X3-Loading` | `render2.js`、`render3.js`、`render4.js`；加载动画全部内联 |
| EX4：飞白、大图的墨感 | `X4-Ink` | `render3.js`、`render4.js` |

## 目录

- `project/`：`canvas.json`、16 个画板和 `ds/vermilion/tokens.json`。
- `graphic-language-r3/`：生成图片的脚本，说明见其中的 `README.md`。
- `blobs/`：页面里 `/_blob/<id>` 的 233 张图，`<id>.svg`。
- `blobs.json`：每张图从哪来。`file` 是脚本生成的路径（相对 `graphic-language-r3/`），`source_sha256` 是脚本输出的校验和，`sha256` 和 `size` 是存下来的版本；`saved` 的 12 张脚本做不出来，是原样存着的。
- `rebuild-blobs.mjs`：从脚本重新做出 `blobs/`，见下。

## 重新生成图片

`blobs/` 已经进 Git，平时不用重做。要从脚本重做并逐张核对：

```bash
cd canvases/vermilion-explore
```

```bash
node rebuild-blobs.mjs
```

它跑两遍脚本（默认墨感一遍，「split」一遍），再在 Chrome 里把 SVG 重新序列化（`<path/>` 变成 `<path></path>`），和 `blobs.json` 的 `sha256` 对上才写。

只想看脚本的原始输出：

```bash
cd canvases/vermilion-explore/graphic-language-r3
```

```bash
node render.js && node render2.js && node render3.js && node render4.js
```

输出在 `out*/`，不进 Git，和 `blobs/` 的差在序列化。

`X3-PPT` 的两张章节页标着 `"ink": "split"`，用的是三缕飞白，不是现在的默认墨感。要生成它们，单独跑下面这条，它会覆盖 `out3/`：

```bash
node -e "require('./e3').setInk('split'); require('./render3')"
```

## 找不到的源

- **画板页面的生成器。** 16 个 `*.dc.html` 和 `canvas.json` 没有生成器：要改就直接改 `project/` 里的文件。
- **第一轮 B 方向分类图形的脚本。** 现在的 `dirs.js` 生成的和总览页上的不一样，当时那版没留下。这 12 张直接存在 `blobs/`。

## 公开内容

`X1-A-one-line`、`X1-B-flow`、`X1-C-ripple`、`X1-D-paper`、`X1-E-brush`、`X2-Site-light`、`X2-Site-dark` 里有站主两篇已发表文章的标题和摘要，站主同意原样收。

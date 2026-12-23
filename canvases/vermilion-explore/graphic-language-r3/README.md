# graphic-language-r3

画 `blobs/` 里那些图的脚本，只为重做 Vermilion Explore 的图；怎么跑、怎么核对见上一层 `README.md`「重新生成图片」。不要改几何和默认值，改了就对不上 `blobs.json`。

- `dirs.js`、`render.js` 是第一轮；`e2.js`、`render2.js` 第二轮；`e3.js`、`render3.js` 第三轮；`render4.js` 是墨感五选一。`lib.js` 是几何工具。
- `e3.js` 的墨感默认是 `bristle`（鬃丝飞白），只为还原当时的画布；站主最后批准的是提按（`press`）。
- `package.json` 只写 `"type": "commonjs"`：仓库根是 ESM，没有它脚本跑不起来。

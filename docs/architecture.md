# 架构

一份源（文件），多种输出（网页、App、静态图、GIF），多套方案并存。

## 分层

每套方案内部分四层，工具在 `tooling/` 里对所有方案通用：

| 层 | 位置 | 内容 | 输出 |
| --- | --- | --- | --- |
| Token | `schemes/<n>/tokens/` | 语义角色、字号、间距、圆角、动效时长与缓动 | 网站方言（`--color-*`）、TS 常量；方案声明了才出 Pomelo 方言（shadcn 命名） |
| 静态矢量 | `schemes/<n>/marks/` | Logo、图标、图形构件；SVG，颜色用 `currentColor` 或角色变量 | SVG、上好色的 themed SVG、PNG；React 组件、App 图标集由消费方自己做 |
| 动效 | `schemes/<n>/motion/` | 每个动效一份规格 + 一份实现，档位 `calm` 或 `expressive` | 实时播放（CSS/WAAPI/SVG）、逐帧定格后的 GIF |
| 字标与字体 | `schemes/<n>/type/` | 字体清单与许可；字标用可分发字体转曲线 | 字标 SVG |

另有一个可选的汇总层 `schemes/<n>/design-system/`：Claude Design System 的说明、组件预览与组件样式，和上面四层合成一套 Design System，供画布取用。

## 数据流

```
 tooling/graphic ──► 方案源文件（marks/graphic、动效片段；改了参数才跑）
 方案源文件 ──► tooling/tokens  ──► dist/<n>/tokens
            ├─► tooling/render  ──► dist/<n>/marks（svg、themed svg、png）
            ├─► tooling/render  ──► 逐帧 ──► dist/<n>/motion（gif）
            ├─► tooling/design-system ──► dist/<n>/design-system ──► bench 的 Design System 页、dw ds install
            ├─► tooling/qa      ──► dist/<n>/qa-report.json
            └─► tooling/catalog ──► dist/catalog（目录页）
 Git tag ──► tooling/sync ──► 消费方的约定位置（docs/adoption.md）
 schemes/、tooling/ ──► canvases/<画布名>/ 的生成器（都经过 canvases/_lib/root.mjs）──► project/ ──► bench
```

## 为什么这样

- **网页和 GIF 同一份动效**：每个动效写成时间的函数，给定进度状态就确定。网页里用 CSS/WAAPI 驱动；导出时暂停全部动画，逐帧设 `currentTime` 截图，再合成 GIF。
- **一个仓库、多套方案**：管线对所有方案相同，分仓库会让同一个 bug 要改很多处；方案各自的规则放在各自目录，Agent 在哪个目录工作就读哪份。

## 新方案怎么起

```bash
node bench/bin/dw.js scheme new <方案名> --title <显示名>
```

（MCP 是 `scheme_new`。）它把 `schemes/_template/` 复制过去、填上名字，再跑一遍 token 构建、质量检查、Design System 构建；没过就停在那一步。模板的数都是占位，换成这套方案自己的；`DESIGN.md` 第 1 节先写方向（给谁用、多什么少什么、参考）。加了颜色角色，`contrast.json`、`targets.json`、`design-system/tokens.config.json` 要跟着加；漏了多半不报错，只是没有变量、没查对比度，自己核一遍。不要 Design System 就删掉那个目录。

有些工具只在方案有对应的文件时才跑：

| 方案有了什么 | 才会跑 |
| --- | --- |
| `tokens/graphic.json` | `tooling/graphic/`。里面的形状是 Vermilion 的「笔势与纸片」，别的方案不写这个文件，也不借用这些形状 |
| `tokens/handmade.json` | `tooling/handmade/`：手绘线条、贴纸、错版的生成器，算法通用，数值在这个文件 |
| `marks/art.mjs`（还要有 `tokens/handmade.json`） | `tooling/handmade/marks.mjs`：照它的几何把手作资产写进 `marks/` 和清单 |
| `marks/derived.json` | `tooling/marks/derive.mjs` |
| `design-system/` | `tooling/design-system/` |
| `sync.json` | `tooling/sync/` |
| 清单里带 `fakeImages` 的资产 | `tooling/qa/watermark.mjs` |

## 目录与清单约定

字段照现有方案和模板写；下面是看例子看不出来的。

- **`tokens/color.json`**：只有一套配色写 `roles`；多套写 `palettes`（每套明暗各一份），`roleDefs` 列出每套都要给的角色，`shared` 各套共用，`derive` 由别的角色混出来，`defaultPalette`、`pageRole` 指默认配色和当底色的角色。`contrast.json` 逐套、逐明暗查；`targets.json` 里多套配色的选择器写 `%s` 占配色 id。
- **`marks/manifest.json`**：每个资产一条。`colorMode` 是 `currentColor`（使用处决定颜色）、`fixed`（写死在文件里）或 `roles`（角色变量给多色图形上色）；`colorRole` 是 `currentColor` 的资产预览时用的角色，没写按正文色。迁入的资产写 `origin`（仓库、路径、何时迁入），本仓库生成的写 `source`；从页面内联 SVG 提取、没有独立源文件的，`origin` 加 `inline: true` 与 `contains`（来源里必须仍然存在的几何片段），检查改为核对这些片段。`sha256` 用来发现被手改。
- **`type/`**：字体文件一般不进仓库；要打包的 OFL 字体（现在只有 Peck 的两个）放在 `type/fonts/`，带许可原文，登记在 `docs/licensing.md`。
- **`motion/<id>/`**：`motion.json`、一份 CSS、一份 HTML 片段；`capture` 的导出参数见 `tooling/render/motion.mjs` 开头。
- **`design-system/`**：
  - `README.md` 写给使用它的 Agent，点名 token；`bundle.css` 的类名与数值和消费方一致，新方案的类名以 `<方案名>-` 开头，已有的沿用自己的前缀（Vermilion 用网站的类名，基础元素样式收在 `.vm-page` 里）。组件是 `components/<组件>/` 的 `README.md` 加静态的 `preview.html`，`Cover/` 是封面。
  - 预览里可写 `<!-- @include 路径 -->` 与 `@asset-data:路径`，构建时展开成方案里的文件内容或 data URI，不复制第二份。`bundle.css` 里的 `/* @generate motion */`、`/* @generate palettes */` 由构建填动效零件、非默认配色的变量块。
  - 没有 `components/bundle.js`，Design System 页不跑预览，所以构建总会写一个只声明命名空间的；`system.json` 写了 `bundle` 的方案改由 `tooling/design-system/bundle.mjs` 打包那几个 `tooling/` 模块（Pomelo 的手画零件）。
  - `published.json` 只有发布过云端的才有，是上传记录，不手改历史条目。

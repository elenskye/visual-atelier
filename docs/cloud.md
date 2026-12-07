# 发到 Claude 云端

只在站主明确要求时做；平时画布和 Design System 只在本地。问卷页发出去给站主填，照 `skills/questionnaire`。

`dw` 自己不联网：Agent 用 artifact 工具（claude-artifacts 的 `list_files`、`read_file`、`publish_files`、`upload_asset`、`create_from_type`，或 Claude Code 自带的 Artifact 工具）碰云端，把清单存成 JSON，交给 `dw` 列单子、核对。全部命令和参数见 `node bench/bin/dw.js help`（`target`、`pull`、`publish`、`verify`、`db`）。

## 账号

云端的东西只有建它的 Claude 账号能拉回、发回，别的账号只能看。动之前先 `dw target <画布名>` 看这份云端是哪个账号建的（Design System 看 `published.json` 的 `account`）；不是现用账号的别发，要上云端就在现用账号里新建。

## 发

1. 新画布：`create_from_type` 选 Design，`dw target <画布名> <slug> --url <链接> --account <账号> --home` 登记。已有的先 `list_files` 存成清单；发 `canvas.json` 之前读回云端那份，云端改过就先拉回。
2. `dw publish <画布名> --listing <清单.json>` 列出要发的文件；有图片先 `upload_asset`（每次最多 10 张），结果存成 JSON，`--blob-map` 交回。
3. `publish_files`：`mode` 用 `patch`，`base_version` 用清单的 `version`，`files` 照 `dw` 给的抄，`canvas.json` 排最后。
4. 再 `list_files`，`dw publish <画布名> --record --listing <新清单.json>` 逐个文件核对 sha256，对不上就停下。

## 发 Design System

源在 `schemes/<方案>/design-system/`，云端地址和上传过的资产记在它的 `published.json`（`account` 是建它的账号）。不在云端页面上改，改源再发：

1. `npm run build:ds -- --scheme <方案>`、`npm run check:ds -- --scheme <方案>`。
2. 新增或改过的图片：把 `dist/<方案>/design-system/upload/` 里的文件上传成资产，id、字节数、源文件的 sha256 写进 `published.json`（资产库会改写 SVG、去掉 `<style>`，带样式的改传 PNG），再 `build:ds` 一次生成 index。
3. 一次发完 `project/` 里改过的文件，`project/design-system.json` 排最后；发完 `list_files` 逐个核对 sha256。

## 拉回

`dw pull <画布名> --listing <清单.json>` 列单子，下载后 `--from <目录>` 写进本地并逐个核对 sha256；图片加 `--assets`。几百 KB 的画板用 Artifact 工具的 `read` 存成文件，别用会把内容带回对话里的 `read_file`。导出的单文件 HTML 用 `dw import`。

## 页面数据

问卷页用 `claude.use('db')`，本地存 `canvases/<名字>/db.json`。站主在云端填完：`db_list` / `db_get` 的 `data` 存成 JSON，`dw db <名字> set survey/answers <文件.json>` 写回。页面发布时用 `declare_capabilities` 声明 `db`。

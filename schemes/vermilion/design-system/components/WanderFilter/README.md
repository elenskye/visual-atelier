# WanderFilter

卡片墙上方的筛选栏：左边一行可横向滚动的话题（单选），右边一个带数量的类别下拉（多选），两者同时生效。

- **话题** `button.topic-chip`：纯文字；选中用 `aria-pressed="true"`，同一时间只选一个。
- **选中指示**（`calm`，零件 `selection-slide`）：`.topic-scroll` 加 `va-slide`，末尾放 `span.va-slide-indicator`（`aria-hidden`）；换选时滑到新话题，取消时淡出。位置由 `selection-slide.js` 的 `moveSlideIndicator` 量出来。
- **类别下拉**：开关的文字是「全部类别」或「N 类已选」；面板第一行「全部类别」清除选择，之后每行一个复选框、类别名和数量。展开时设 `.is-open` 和 `aria-expanded="true"`，收起时给面板加 `hidden`。

**使用方提供**：话题与类别列表、每类数量、选中状态，以及滚动、展开、筛选的脚本（预览只是静态示意）。

**不要**：把话题做成胶囊或标签底色；把下拉做成原生 `<select>`；让面板盖住开关。

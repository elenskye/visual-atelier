# LoadingEnso

加载圆相：一张纸圆淡入，一笔圆相顺着写出，朱红点抵达，停一下再淡出，循环。图形语言里唯一会循环的图形（`expressive`，登记表面）。

**写法**：`div.va-loading-enso`（`role="status"`、`aria-label="加载中"`），标记取 `motion/loading-enso/loading-enso.fragment.html`。需要文字时放在圆相下方。

**用在**：页面或面板在等待数据时。等待结束就移除，不留在页面上。减弱动效时循环停止，只显示静止的纸圆与圆相，没有朱红点。

**不要**：放在正文旁边；在一屏里放两个；把它当装饰常驻；改成转圈的旋转动画。

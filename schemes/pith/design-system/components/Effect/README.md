# Effect

影响的小记号（1.8.0，**待批**）：工具清单里一个工具会做什么（Pith 2.0.0 的 `.tl-fx` 回补进来）。一枚 20px 的圆，里面一个 12px 的小图标，不写字，名字放 `title` 和 `aria-label`。

**写法**：`<i class="pith-fx is-read" role="img" title="只读" aria-label="只读"><svg …/></i>`；三种：`is-read` 只读（最淡的字色、没有底）、`is-write` 会改（强调色、淡强调色的底）、`is-paid` 花钱（第二色、淡第二色的底）。里面的小图标用 Lucide（眼睛、笔、硬币），颜色跟 `currentColor`。

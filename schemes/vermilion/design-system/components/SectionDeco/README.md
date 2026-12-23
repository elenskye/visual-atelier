# SectionDeco

分区装饰：页面大标题旁的一幅小景——两层纸山叠在右下，一笔提按长笔从左横过，右上一个圆相。图形语言「笔势与纸片」的大图版。

**用在**：网站不用，页头留白；留给 PPT、动图等别处，大标题旁一处，每屏只此一处。要用 `<img>` 或贴进别处时，用 `assets/Illustrations/section-deco-light.svg` / `-dark.svg`。

**写法**：`div.va-section-deco`，标记取 `motion/section-deco-intro/section-deco-intro.fragment.html`。和标题怎么并排由使用方排，本系统没有现成的布局类。

**入场**（`expressive`，登记表面）：片段外层已带 `is-playing`，去掉就直接显示静态图。每次打开网站只写一次：页面 `<head>` 里先运行 `motion/section-deco-intro/section-deco-intro.once.js`。减弱动效时显示静态终态。

**不要**：放在正文段落之间或当分隔线；循环播放；同屏放两处；给它加边框、底色块或阴影；用朱红画笔势。

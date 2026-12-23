// Pith 的资产：从 tooling/pith/glyphs.mjs 写出 schemes/pith/marks/ 的 SVG 和 manifest.json。
// 每个 SVG 两用：单独打开时靠属性上色（实心 currentColor、细线描边、珊瑚色 var(--color-coral)）；
// 内联进页面时保留 .t .so .st .co 这些类名，动效零件（schemes/pith/motion/）和 Design System 照类名动它。
// 用法（仓库根目录）：node tooling/pith/build.mjs            写文件
//                     node tooling/pith/build.mjs --check    只比对，不一样就报出来（退出码 1）
// 同时按 glyph-grow.mjs 的表生成图标动效 CSS，并照它写 hover.css 里上墨的排除名单。
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LOGO, logoGrow, ICON, STRUCTURE, TYPE, MARKER, STAGE, AGENTS, AVATARS, PLUGIN, SKILL, appIcon, leafMark } from './glyphs.mjs';
import { glyphGrowCss, GROWN } from './glyph-grow.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const SCHEME = path.join(ROOT, 'schemes/pith');
const check = process.argv.includes('--check');
const sha = (s) => createHash('sha256').update(s).digest('hex');
// App 图标的颜色：纸与海的 app-ink、app-paper、app-coral（唯一的一份在 color.json）
const APP = JSON.parse(readFileSync(path.join(ROOT, 'schemes/pith/tokens/color.json'), 'utf8')).palettes['paper-sea'].light;

/** 内联标记 → 单独能看的 SVG：按类名补上属性。特殊的几个（读原文的高亮、引用编号里的字、后台任务的轨道……）照动效 CSS 的静止样子给。 */
const PAINT = [
  [/\bhi\b/, 'style="fill:var(--color-coral, currentColor);opacity:.4"'],
  [/\bpp\b/, 'style="fill:none;stroke:var(--color-page, white);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round"'],
  [/\bmer\b/, 'fill="none" stroke="currentColor"'],
  [/\bco\b/, 'style="fill:var(--color-coral, currentColor)"'],
  [/\bst\b/, 'fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"'],
  [/\bso\b/, 'fill="currentColor"'],
];
const OPACITY = [[/\btrk\b/, '.22'], [/\bedge\b/, '.45']];
function standalone(inner) {
  return inner.replace(/<(path|circle|rect|ellipse) class="([^"]*)"(?: style="([^"]*)")?/g, (m, tag, cls, own) => {
    const paint = PAINT.find(([re]) => re.test(cls))?.[1] ?? '';
    const op = OPACITY.find(([re]) => re.test(cls));
    // 元素自己带 style（叶柄那一点 --o）时并进上色的 style：一个元素只能有一个 style 属性，两个的话单独打开就解析不了
    const attrs = !own ? paint : paint.startsWith('style="') ? paint.replace(/"$/, `;${own}"`) : `${paint} style="${own}"`.trim();
    return `<${tag} class="${cls}"${attrs ? ' ' + attrs : ''}${op ? ` opacity="${op[1]}"` : ''}`;
  });
}
/** 首页的叶子单独成一张：按 1280×800 窗口的粗细和淡度上色（和画布 R1 首页停住时一样），放在 color-accent 里用。 */
const LEAF_PAINT = {
  bl: 'fill="currentColor" opacity=".05"',
  mr: 'fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" opacity=".8"',
  vn: 'fill="none" stroke="currentColor" stroke-width="1.05" stroke-linecap="round" opacity=".42"',
  bv: 'fill="none" stroke="currentColor" stroke-width="1.05" stroke-linecap="round" opacity=".7"',
  ct: 'fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" opacity=".3"',
  bd: 'style="fill:var(--color-page, white)" stroke="currentColor" stroke-width="1.6"',
};
const leafFile = (inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="100 286 1032 324" class="pith-leaf">${inner.replace(/<(path|circle) class="([^"]*)"/g, (m, tag, cls) => {
  const k = cls.split(' ');
  return `<${tag} class="${cls}" ${LEAF_PAINT[k.includes('bv') ? 'bv' : k[0]]}`;
})}</svg>\n`;
/** 一个标签里同名的属性出现两次，浏览器单独打开 SVG 就报错、整张不显示（1.0.0 的文献库图标就是这样）。 */
function duplicateAttrs(body) {
  const bad = [];
  for (const [tag] of body.matchAll(/<[a-zA-Z][^>]*>/g)) {
    const names = [...tag.matchAll(/\s([a-zA-Z_:][-a-zA-Z0-9_:.]*)=/g)].map((x) => x[1]);
    const dup = names.find((n, i) => names.indexOf(n) !== i);
    if (dup) bad.push(`${dup}（${tag.slice(0, 60)}…）`);
  }
  return bad;
}
// var() 写不进属性，用到变量的都写成 style（引用编号里的「1」用 page 色画在珊瑚方块上）
const svgFile = (inner, cls, { decorative = false } = {}) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" class="pith-glyph ${cls}"${decorative ? ' aria-hidden="true"' : ''}>${standalone(inner)}</svg>\n`;

const approved = '站主 2026-11-24 验收 Pith Explore EX11（「验收完毕，开始做优化页、建 schemes/pith/」）';
const APPROVED_1100 = '站主 2026-12-14 批准 Pith 3.2.0「脉和导图」交互页定稿';
const src = { generator: 'tooling/pith/build.mjs', geometry: 'tooling/pith/glyphs.mjs', rules: 'schemes/pith/DESIGN.md §4' };
const TYPES = [['full', '全文'], ['excerpt', '摘抄'], ['note', '笔记'], ['web', '网页快照'], ['file', '本机文件'], ['scan', '扫描件'], ['concept', '概念卡'], ['report', '调查报告'], ['wonder', 'WonderLab 作品'], ['answer', '存下的回答'], ['image', '图片']];
const STAGES = [['seed', '发芽'], ['sprout', '生长'], ['evergreen', '常青']];
const ICONS = [['kb', '知识库', '叶序：一根茎上三片互生的叶，顶上一颗珊瑚色的芽'], ['lib', '文献库', '三本书，中间那本夹着一片叶当书签'], ['set', '设置', '轮生：一圈六片叶围着一个环，环心是珊瑚色的髓'], ['new', '新对话', '一颗芽从横线上长起来'], ['search', '搜索 ⌘K', '放大镜，镜里一颗种子'], ['send', '发送', '一根细线推着实心的箭头'], ['inbox', '暂存箱', '输入框上的暂存箱（1.7.0）：一只浅盘，盘心凹下去，一颗珊瑚色的种子正落进来']];

const assets = [];
const files = new Map();
const add = (id, title, file, body, extra = {}) => { files.set(`marks/${file}`, body); assets.push({ id, title, file, kind: 'svg', status: 'approved', approved, colorMode: 'currentColor', ...extra, source: src, sha256: sha(body) }); };

add('logo', 'Logo · 蕨芽', 'logo/pith.svg', svgFile(LOGO, 'pith-logo'), { use: '顶栏左边（30px）、关于页；配 Newsreader 500 的「Pith」字标。最小 16px。' });
add('logo-grow', 'Logo · 蕨芽（会长的那一版）', 'logo/pith-grow.svg', svgFile(logoGrow('m'), 'pith-logo'), {
  approved: '站主 2026-11-24 批准（茎到碗不停顿、接口不留缝的那一版）',
  use: '只在动效里用（schemes/pith/motion/logo-grow/）：茎和碗一笔长出来，再卷进去，最后结果。不动的时候和 logo 一样。页面上有几个时，遮罩的 id（lgm-m-1/2/3）要换成不重的。',
  notes: '茎伸进碗里 1，碗的后段用窄一点的遮罩，所以一笔长出来、接口不留缝。',
});
add('app-icon', 'App 图标', 'logo/app-icon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${appIcon(LOGO).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '').replace('class="ap-bg"', `fill="${APP['app-ink']}"`).replace(/class="so"/g, `fill="${APP['app-paper']}"`).replace(/class="co"/g, `fill="${APP['app-coral']}"`)}</svg>\n`, {
  colorMode: 'fixed', use: '纸与海的 App 图标：墨色圆角方、纸色的蕨芽、珊瑚色的果。颜色是 color.json 里纸与海的 app-ink、app-paper、app-coral。',
  renders: [1024, 512, 256, 128, 64, 32, 16].map((size) => ({ size })),
});
add('home-leaf', '首页 · 叶子', 'garden/leaf.svg', leafFile(leafMark()), {
  approved: '站主 2026-11-24 验收 Pith Explore EX11（首页的叶子，R1 原样；11-25 几何挪进 glyphs.mjs，单独成一张）',
  use: '首页的背景（V1「生长」）：放在 color-accent 里（color: var(--color-accent)），叶面、叶脉、叶缘的淡度写在文件里，芽的底是 color-page。坐标是 1280×800 窗口里的（主脉 y = 448，和对话框的中线对齐）。打开时的生长动画还没做成零件，照画布 R1 的首页（canvases/pith-explore/src/garden.mjs）。Design System 的封面也用它。',
});
for (const [id, t, use] of ICONS) add(`icon-${id}`, `图标 · ${t}`, `icons/${id}.svg`, svgFile(ICON[id], `pith-icon pith-icon--${id}`), { use });
for (const [id, title, use] of [
  ['mai', '脉', '顶栏第一格：中心点伸出三根线，连着两颗墨点和一颗珊瑚点'],
  ['tmap', '思维导图', '顶栏第二格：圆心分两枝，枝头一框一点'],
  ['side', '格式侧栏', '开合侧栏：竖线分出窄栏，栏里一点珊瑚'],
]) add(`icon-${id}`, `图标 · ${title}`, `icons/${id}.svg`, svgFile(ICON[id], `pith-icon pith-icon--${id}`, { decorative: true }), {
  approved: APPROVED_1100, use: `${use}。动画在 motion/glyph-grow/。`,
});
add('icon-ai', '图标 · 导图 AI', 'icons/ai.svg', svgFile(ICON.ai, 'pith-icon pith-icon--ai', { decorative: true }), {
  approved: '站主 2026-12-16 从三个候选图里挑的（B 叶语）',
  use: '导图页呼出 AI 小窗的备用按钮（格式栏顶上）：实心的对话框镂出一片叶，细线叶脉，叶柄一颗珊瑚色的芽；20px 起用，悬停照上墨（.pith-ink）',
});
add('icon-lab', '图标 · 实验', 'icons/lab.svg', svgFile(ICON.lab, 'pith-icon pith-icon--lab', { decorative: true }), {
  approved: '站主 2026-12-23 在对话里批准（不可能三角：两根实心棱、一根细线、正中一颗珊瑚点；动效「边转边长」）',
  use: '顶栏第三格「实验」。动画在 motion/topbar-grow/。',
});
for (const [id, cls, title] of [
  ['right', 'sRight', '逻辑图向右'],
  ['left', 'sLeft', '逻辑图向左'],
  ['org', 'sOrg', '组织结构图'],
  ['time', 'sTime', '竖向时间线'],
  ['brace', 'sBrace', '括号图'],
]) add(`structure-${id}`, `导图结构 · ${title}`, `structures/${id}.svg`, svgFile(STRUCTURE[id], `pith-icon pith-icon--${cls}`, { decorative: true }), {
  approved: APPROVED_1100, use: '导图格式侧栏的结构选项。动画在 motion/glyph-grow/。',
});
// 1.11.0（Pith 3.2.0 第 7 期）：站主的 XMind 里还用了这三种结构
for (const [id, cls, title] of [
  ['map', 'sMap', '思维导图'],
  ['fish', 'sFish', '鱼骨图'],
  ['timeline', 'sTimeline', '横向时间线'],
]) add(`structure-${id}`, `导图结构 · ${title}`, `structures/${id}.svg`, svgFile(STRUCTURE[id], `pith-icon pith-icon--${cls}`, { decorative: true }), {
  approved: '站主 2026-12-14 在 Pith 3.2.0 第 7 期的对话里看了图批的', use: '导图格式侧栏的结构选项。动画在 motion/glyph-grow/。',
});
// 图片（1.5.0，Pith 1.3.0 第 6 期）：站主 11-30 看过图批的
const PENDING = { image: { approved: '站主 2026-11-30 在 Pith 1.3.0 第 6 期的对话里看了图批的', notes: '1.5.0 加的：粗框里一大一小两片叶，左上一颗珊瑚色的太阳（Pith 1.3.0 知识库收图片）' } };
TYPES.forEach(([id, t]) => add(`type-${id}`, `记录 · ${t}`, `types/${id}.svg`, svgFile(TYPE[id], `pith-type pith-type--${id}`), { use: `知识库卡片的类型标签（16px，第二色）：${t}`, ...PENDING[id] }));
add('type-map', '记录 · 导图', 'types/map.svg', svgFile(TYPE.map, 'pith-type pith-type--map', { decorative: true }), {
  approved: APPROVED_1100, use: '列表和卡片的类型标签（16px，第二色）：中心圆分两枝，枝头一框一点。',
});
for (const [id, cls, title, xmind] of [
  ['question', 'mk-q', '问号', 'symbol-question'],
  ['star', 'mk-star', '星', 'star-purple'],
]) {
  const inner = id === 'question'
    ? MARKER[id]
      .replace('<circle ', '<circle style="fill:var(--marker-ink, var(--color-text, currentColor))" ')
      .replace('<text ', '<text text-anchor="middle" dominant-baseline="central" style="fill:var(--marker-paper, var(--color-page, Canvas));font:700 var(--text-tiny, 11px)/1 var(--font-sans, sans-serif)" ')
    : MARKER[id].replace('<path ', '<path style="fill:var(--color-chart-5, currentColor)" ');
  add(`marker-${id}`, `导图标记 · ${title}`, `markers/${id}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" class="mk-svg ${cls}" aria-hidden="true">${inner}</svg>\n`, {
    approved: APPROVED_1100, use: `导图主题标记（16px），XMind 名称 ${xmind}。`,
  });
}
STAGES.forEach(([id, t], k) => add(`stage-${id}`, `生长阶段 · ${t}`, `stages/${id}.svg`, svgFile(STAGE[k], `pith-stage pith-stage--${id}`), { use: '交付卡、知识库卡片上的生长阶段（强调色）；界面不写阶段的名字' }));
for (const a of AGENTS) add(`agent-${a.id}`, `Agent · ${a.name}`, `agents/${a.id}.svg`, svgFile(a.g, `pith-agent pith-agent--${a.id}`), { use: `${a.when}。状态行：「${a.line}」。动画在 motion/agents/（${a.dur}）` });

// 头像（1.6.0 起，Pith 2.0.0 第 12 期）：植物印章。1.6.2 改成一笔画 + 一颗珊瑚点（留粗环），站主说不用等他批就同步
const AVATAR_USE = { picky: '内置角色 Picky（默认）', companion: '内置角色「伴读」', reviewer: '内置角色「审稿人」', editor: '内置角色「编辑」', coding: '内置角色「编码」', look: '子代理「查」：查知识库、文献库', seek: '子代理「搜」：联网搜索', read: '子代理「读」：读全文', check: '子代理「审」：审工作', work: '子代理「工」：在文件里干活' };
for (const a of AVATARS) add(`avatar-${a.id}`, `头像 · ${a.title}`, `avatars/${a.id}.svg`, svgFile(a.g, `pith-avatar pith-avatar--${a.id}`), {
  approved: '站主 2026-12-05 定了新画法（一笔画 + 一颗强调色圆点，留粗环），说不用等他批就同步',
  use: `${AVATAR_USE[a.id] ?? '自建的角色挑的头像'}；对话里消息旁边 20px、侧栏 32px，第二色（.pith-avatar）`,
  notes: `植物印章（1.6.2 一笔画）：${a.plant}`,
});

// 插件和通用图标（1.7.0，Pith 设置 › 插件）：站主 2026-12-07 说了画完直接同步，不用等他批
const APPROVED_170 = '站主 2026-12-07 说了字号阶和这批图标画完直接同步，不用等他批';
const ICON_170 = { inbox: { approved: APPROVED_170 } };
for (const a of assets) if (a.id === 'icon-inbox') Object.assign(a, ICON_170.inbox);
const PLUGINS = [['basic', '基础', '计算、问你、交付卡、任务清单、派子代理', '一盘四块铅字，第四块是一颗珊瑚色的种子'], ['kb', '知识库', '知识库', '一片带叶脉的大叶，叶柄上一颗珊瑚色的芽'], ['library', '文献库', '文献库', '两本平放、错开的书，上面那本夹着一片珊瑚色的叶书签'], ['web', '联网', '搜索、抓网页', '实心的球，一道经线、一道赤道是细缝，右上一颗珊瑚色的点'], ['project', '项目', '读写文件、跑命令、交接', '实心的文件夹，镂出一个 >，后面一道珊瑚色的光标'], ['pdf', 'PDF', 'PDF', '叠着的两页，后面那页是细线，前面那页三行字是细缝，页脚一颗珊瑚色的页码'], ['files', '文件', 'txt、Markdown、EPUB、字幕', '一卷书轴：上下两根实心的轴，纸和字是细线，轴头一颗珊瑚色'], ['word', 'Word', 'Word', '铅字的 W，往下的两笔粗、往上的两笔细，后面一颗珊瑚色的句点'], ['excel', '表格', 'Excel、CSV', '粗框、实心的表头，格线是细线，选中的一格是珊瑚色'], ['format', '排版', '照学校规范排版', '一页方的实心纸，标题居中、正文首行缩进是细缝，四角印刷的裁切线，右上一颗珊瑚色'], ['research', '调查', '深度调研', '左边一颗珊瑚色的问，分三路细线出去，都落进右边一页实心的报告（页上三道字缝）']];
// 调查、联网 1.9.0 重画：站主 2026-12-07 从各三个方向的候选图里挑的（调查 A「分头」、联网 A「一个球」），有自己的悬停
const APPROVED_190 = '站主 2026-12-07 从三个方向的候选图里挑的（1.9.0 重画，替掉 1.7.0 的那枚）';
const APPROVED_1120 = '站主 2026-12-15 从三个候选图里挑的（A 裁切线）';
const REDRAWN = { web: '球被拨得转正，珊瑚点最后抵达、漾开一圈', research: '问先跳一下，三路细线一前一后写出去，报告页最后压上纸' };
for (const [id, t, what, g] of PLUGINS) add(`plugin-${id}`, `插件 · ${t}`, `plugins/${id}.svg`, svgFile(PLUGIN[id], `pith-plugin pith-plugin--${id}`), { approved: id === 'format' ? APPROVED_1120 : REDRAWN[id] ? APPROVED_190 : APPROVED_170, use: `设置 › 插件：自带的「${t}」（${what}）；20px 起用，悬停${REDRAWN[id] ? `有自己的编排（${REDRAWN[id]}）` : '照上墨（.pith-ink）'}`, notes: g });
const SYMBOLS = [['lens', '放大镜', '镜里一片细线的叶，柄尾一颗珊瑚色'], ['scale', '天平', '实心的立柱和秤盘，横梁是细线，支点珊瑚色'], ['pen', '笔', '斜放的铅笔，削开的木头是细线，橡皮珊瑚色'], ['chart', '图表', '实心的 L 形坐标轴，细线折线往上，到头一颗珊瑚色'], ['bookmark', '书签', '燕尾的缎带，上面一颗珊瑚色的孔'], ['bulb', '灯泡', '镂空的玻璃壳、两道螺口，细线的灯丝，顶上一颗珊瑚色'], ['talk', '对话', '实心的气泡压着细线的气泡，细线那个里一颗珊瑚色'], ['list', '清单', '三行，方块实心、字是细线，第一块珊瑚色（做完了）'], ['clock', '时钟', '实心的圈、四块刻度，细线的针，钟心珊瑚色'], ['map', '地图', '三折，两边实心、中间细线，中间一颗珊瑚色的图钉'], ['ruler', '尺', '斜放的尺，镂出长短相间的刻度，挂孔珊瑚色'], ['scissors', '剪刀', '两只环当把手，两片叶当刃，轴钉珊瑚色'], ['mail', '信封', '实心的信封，封口的 V 是细缝，火漆珊瑚色'], ['compass', '指南针', '实心的圈、细线的方位，菱形针指北的一半珊瑚色（原单子上的「地球」和联网、网页快照撞了，换成它）'], ['tube', '试管', '实心的管口和液体，管壁是细线，一颗珊瑚色的泡'], ['flag', '旗', '细线的旗杆，实心的旗面一道波，杆头珊瑚色']];
for (const [id, t, g] of SYMBOLS) add(`symbol-${id}`, `通用 · ${t}`, `symbols/${id}.svg`, svgFile(SKILL[id], `pith-symbol pith-symbol--${id}`), { approved: APPROVED_170, use: `通用图标「${t}」：给站主自己写的技能挑；20px 起用，悬停照上墨（.pith-ink）`, notes: g });

const unused = new Set(['icon-kb', 'icon-inbox', 'plugin-research', 'type-excerpt', 'type-web', 'type-scan', 'type-concept', 'type-wonder', 'type-image']);
for (const asset of assets) if (asset.file.startsWith('avatars/') || unused.has(asset.id)) {
  asset.notes = ['暂不用（3.2.0 起 Pith 不用）', asset.notes].filter(Boolean).join('。');
}
const manifest = { scheme: 'pith', $note: 'Pith 的资产，全部由 node tooling/pith/build.mjs 从 tooling/pith/glyphs.mjs 生成，别手改（改几何改 glyphs.mjs 再跑）。SVG 单独打开靠属性上色，内联时保留 .t .so .st .co 类名给动效用。status 见 docs/workflow.md；approved 的不改几何，要改开新的。', assets: assets.map((a) => JSON.parse(JSON.stringify(a))) };
files.set('marks/manifest.json', JSON.stringify(manifest, null, 2) + '\n');
files.set('motion/glyph-grow/glyph-grow.css', glyphGrowCss());
// 通用的悬停上墨给有自己生长动效的图标让开：排除名单照 GROWN 写，不手抄。
// （1.11.0 加思维导图、鱼骨图、横向时间线时漏了这一步：两套动效叠在一起，悬停第 0 秒整个图案就在。）
const HOVER = 'motion/hover/hover.css';
const hoverCss = readFileSync(path.join(SCHEME, HOVER), 'utf8');
let hoverLists = 0;
files.set(HOVER, hoverCss.replace(/\.pith-glyph:not\(([^)]*)\)/g, (_, list) => {
  hoverLists += 1;
  const rest = list.split(',').map((x) => x.trim()).filter((x) => x && !GROWN.includes(x));
  const at = rest.findIndex((x) => !x.startsWith('.pith-icon--'));
  rest.splice(at < 0 ? rest.length : at, 0, ...GROWN);
  return `.pith-glyph:not(${rest.join(', ')})`;
}));
if (hoverLists !== 3) { console.log(`${HOVER}：上墨的排除名单应有 3 处，找到 ${hoverLists} 处`); process.exit(1); }

const broken = [...files].filter(([rel]) => rel.endsWith('.svg')).flatMap(([rel, body]) => duplicateAttrs(body).map((x) => `${rel}：重复的属性 ${x}`));
if (broken.length) { console.log(broken.join('\n')); process.exit(1); }

const changed = [];
for (const [rel, body] of files) {
  const f = path.join(SCHEME, rel);
  const old = existsSync(f) ? readFileSync(f, 'utf8') : null;
  if (old === body) continue;
  changed.push(rel);
  if (!check) { mkdirSync(path.dirname(f), { recursive: true }); writeFileSync(f, body); }
}
if (check) {
  if (changed.length) { console.log(`schemes/pith/ 和生成器不一致：${changed.join('、')}`); process.exitCode = 1; } else console.log(`Pith 的图形和 glyph-grow CSS 都是最新的（${assets.length} 个资产）`);
} else console.log(`Pith 图形和动效：${assets.length} 个资产，${changed.length ? `写了 ${changed.length} 个文件` : '都没变'}`);

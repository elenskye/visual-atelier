// Pith 的资产：从 tooling/pith/glyphs.mjs 写出 schemes/pith/marks/ 的 SVG 和 manifest.json。
// 每个 SVG 两用：单独打开时靠属性上色（实心 currentColor、细线描边、珊瑚色 var(--color-coral)）；
// 内联进页面时保留 .t .so .st .co 这些类名，动效零件（schemes/pith/motion/）和 Design System 照类名动它。
// 用法（仓库根目录）：node tooling/pith/build.mjs            写文件
//                     node tooling/pith/build.mjs --check    只比对，不一样就报出来（退出码 1）
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LOGO, logoGrow, ICON, TYPE, STAGE, AGENTS, AVATARS, appIcon, leafMark } from './glyphs.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const MARKS = path.join(ROOT, 'schemes/pith/marks');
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
const svgFile = (inner, cls) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" class="pith-glyph ${cls}">${standalone(inner)}</svg>\n`;

const approved = '站主 2026-11-24 验收 Pith Explore EX11（「验收完毕，开始做优化页、建 schemes/pith/」）';
const src = { generator: 'tooling/pith/build.mjs', geometry: 'tooling/pith/glyphs.mjs', rules: 'schemes/pith/DESIGN.md §4' };
const TYPES = [['full', '全文'], ['excerpt', '摘抄'], ['note', '笔记'], ['web', '网页快照'], ['file', '本机文件'], ['scan', '扫描件'], ['concept', '概念卡'], ['report', '调查报告'], ['wonder', 'WonderLab 作品'], ['answer', '存下的回答'], ['image', '图片']];
const STAGES = [['seed', '发芽'], ['sprout', '生长'], ['evergreen', '常青']];
const ICONS = [['kb', '知识库', '叶序：一根茎上三片互生的叶，顶上一颗珊瑚色的芽'], ['lib', '文献库', '三本书，中间那本夹着一片叶当书签'], ['set', '设置', '轮生：一圈六片叶围着一个环，环心是珊瑚色的髓'], ['new', '新对话', '一颗芽从横线上长起来'], ['search', '搜索 ⌘K', '放大镜，镜里一颗种子'], ['send', '发送', '一根细线推着实心的箭头']];

const assets = [];
const files = new Map();
const add = (id, title, file, body, extra = {}) => { files.set(file, body); assets.push({ id, title, file, kind: 'svg', status: 'approved', approved, colorMode: 'currentColor', ...extra, source: src, sha256: sha(body) }); };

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
// 图片（1.5.0，Pith 1.3.0 第 6 期）：站主 11-30 看过图批的
const PENDING = { image: { approved: '站主 2026-11-30 在 Pith 1.3.0 第 6 期的对话里看了图批的', notes: '1.5.0 加的：粗框里一大一小两片叶，左上一颗珊瑚色的太阳（Pith 1.3.0 知识库收图片）' } };
TYPES.forEach(([id, t]) => add(`type-${id}`, `记录 · ${t}`, `types/${id}.svg`, svgFile(TYPE[id], `pith-type pith-type--${id}`), { use: `知识库卡片的类型标签（16px，第二色）：${t}`, ...PENDING[id] }));
STAGES.forEach(([id, t], k) => add(`stage-${id}`, `生长阶段 · ${t}`, `stages/${id}.svg`, svgFile(STAGE[k], `pith-stage pith-stage--${id}`), { use: '交付卡、知识库卡片上的生长阶段（强调色）；界面不写阶段的名字' }));
for (const a of AGENTS) add(`agent-${a.id}`, `Agent · ${a.name}`, `agents/${a.id}.svg`, svgFile(a.g, `pith-agent pith-agent--${a.id}`), { use: `${a.when}。状态行：「${a.line}」。动画在 motion/agents/（${a.dur}）` });

// 头像（1.6.0，Pith 2.0.0 第 12 期）：植物印章。站主定了画法，说不用等他批（12-05），1.6.1 记成 approved 才同步得进 Pith
const AVATAR_USE = { picky: '内置角色 Picky（默认）', companion: '内置角色「伴读」', reviewer: '内置角色「审稿人」', editor: '内置角色「编辑」', coding: '内置角色「编码」', look: '子代理「查」：查知识库、文献库', seek: '子代理「搜」：联网搜索', read: '子代理「读」：读全文', check: '子代理「审」：审工作', work: '子代理「工」：在文件里干活' };
for (const a of AVATARS) add(`avatar-${a.id}`, `头像 · ${a.title}`, `avatars/${a.id}.svg`, svgFile(a.g, `pith-avatar pith-avatar--${a.id}`), {
  approved: '站主 2026-12-05 在 Pith 2.0.0 第 12 期定了画法（植物印章），说不用等他批就同步',
  use: `${AVATAR_USE[a.id] ?? '自建的角色挑的头像'}；对话里消息旁边 20px、侧栏 32px，第二色（.pith-avatar）`,
  notes: `植物印章：${a.plant}`,
});

const manifest = { scheme: 'pith', $note: 'Pith 的资产，全部由 node tooling/pith/build.mjs 从 tooling/pith/glyphs.mjs 生成，别手改（改几何改 glyphs.mjs 再跑）。SVG 单独打开靠属性上色，内联时保留 .t .so .st .co 类名给动效用。status 见 docs/workflow.md；approved 的不改几何，要改开新的。', assets: assets.map((a) => JSON.parse(JSON.stringify(a))) };
files.set('manifest.json', JSON.stringify(manifest, null, 2) + '\n');

const broken = [...files].filter(([rel]) => rel.endsWith('.svg')).flatMap(([rel, body]) => duplicateAttrs(body).map((x) => `${rel}：重复的属性 ${x}`));
if (broken.length) { console.log(broken.join('\n')); process.exit(1); }

const changed = [];
for (const [rel, body] of files) {
  const f = path.join(MARKS, rel);
  const old = existsSync(f) ? readFileSync(f, 'utf8') : null;
  if (old === body) continue;
  changed.push(rel);
  if (!check) { mkdirSync(path.dirname(f), { recursive: true }); writeFileSync(f, body); }
}
if (check) {
  if (changed.length) { console.log(`schemes/pith/marks/ 和生成器不一致：${changed.join('、')}`); process.exitCode = 1; } else console.log(`schemes/pith/marks/ 是最新的（${assets.length} 个资产）`);
} else console.log(`pith marks：${assets.length} 个资产，${changed.length ? `写了 ${changed.length} 个文件` : '都没变'}`);

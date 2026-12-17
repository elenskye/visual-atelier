// 站主 12-14 定稿。每行是零件、变换原点，以及关键帧名、时长（毫秒）、延迟（毫秒）、缓动。
const EASE = {
  draw: 'cubic-bezier(.3,.6,.3,1)',
  soft: 'cubic-bezier(.5,0,.2,1)',
  back: 'cubic-bezier(.34,1.56,.64,1)',
  decelerate: 'cubic-bezier(.33,.67,.5,1)',
  out: 'ease-out',
  linear: 'linear',
};

const PARTS = {
  mai: [
    ['wh', [22, 26], [['mai-sweep', 600, 0, 'decelerate']]],
    ['s1', [24, 24], [['gen-write', 126, 38, 'draw']]],
    ['s3', [24, 24], [['gen-write', 126, 152, 'draw']]],
    ['s2', [24, 24], [['gen-write', 114, 278, 'draw']]],
    ['hub', [22, 26], [['gen-in', 139, 0, 'back']]],
    ['n1', [8, 13], [['mai-out1', 164, 38, 'draw']]],
    ['n3', [39, 38], [['mai-out3', 164, 152, 'draw']]],
    ['co', [37, 9], [['mai-run', 227, 316, 'soft']]],
  ],
  tmap: [
    ['c', [13, 24], [['gen-in', 136, 0, 'back']]],
    ['b2', [24, 24], [['gen-write', 113, 91, 'draw']]],
    ['b1', [24, 24], [['gen-write', 113, 238, 'draw']]],
    ['p2', [30, 36], [['gen-type-x', 113, 170, 'back']]],
    ['rp', [36.6, 12], [['gen-ripple', 170, 430, 'out']]],
    ['co', [36.6, 12], [['gen-bloom', 226, 294, 'draw']]],
  ],
  side: [
    ['fr', [24, 24], [['gen-in', 240, 0, 'draw']]],
    ['dv', [28.7, 24], [['gen-slide', 300, 200, 'back']]],
    ['co', [34.5, 17], [['gen-slide', 300, 300, 'back']]],
  ],
  sRight: [
    ['r', [10.5, 24], [['gen-in', 200, 0, 'back']]],
    ['l1', [24, 24], [['gen-write', 160, 120, 'draw']]],
    ['l2', [24, 24], [['gen-write', 140, 200, 'draw']]],
    ['l3', [24, 24], [['gen-write', 160, 280, 'draw']]],
    ['p1', [29, 11], [['gen-type-x', 160, 220, 'back'], ['gen-lit', 180, 440, 'out']]],
    ['p2', [29, 24], [['gen-type-x', 160, 300, 'back']]],
    ['p3', [29, 37], [['gen-type-x', 160, 380, 'back']]],
  ],
  sLeft: [
    ['r', [37.5, 24], [['gen-in', 200, 0, 'back']]],
    ['l1', [24, 24], [['gen-write', 160, 120, 'draw']]],
    ['l2', [24, 24], [['gen-write', 140, 200, 'draw']]],
    ['l3', [24, 24], [['gen-write', 160, 280, 'draw']]],
    ['p1', [19, 11], [['gen-type-x', 160, 220, 'back'], ['gen-lit', 180, 440, 'out']]],
    ['p2', [19, 24], [['gen-type-x', 160, 300, 'back']]],
    ['p3', [19, 37], [['gen-type-x', 160, 380, 'back']]],
  ],
  sOrg: [
    ['r', [24, 10.5], [['gen-in', 200, 0, 'back']]],
    ['l0', [24, 24], [['gen-write', 100, 120, 'draw']]],
    ['l1', [24, 24], [['gen-write', 160, 200, 'draw']]],
    ['l2', [24, 24], [['gen-write', 80, 250, 'draw']]],
    ['l3', [24, 24], [['gen-write', 160, 280, 'draw']]],
    ['p1', [9, 31], [['gen-type-y', 140, 300, 'back'], ['gen-lit', 180, 440, 'out']]],
    ['p2', [24, 31], [['gen-type-y', 140, 320, 'back']]],
    ['p3', [39, 31], [['gen-type-y', 140, 380, 'back']]],
    ['p4', [24, 40], [['gen-type-y', 140, 440, 'back']]],
  ],
  sTime: [
    ['r', [12, 9], [['gen-in', 200, 0, 'back']]],
    ['l0', [24, 24], [['gen-write', 300, 100, 'linear']]],
    ['l1', [24, 24], [['gen-write', 80, 190, 'draw']]],
    ['l2', [24, 24], [['gen-write', 80, 290, 'draw']]],
    ['l3', [24, 24], [['gen-write', 80, 390, 'draw']]],
    ['p1', [20, 22], [['gen-type-x', 150, 250, 'back'], ['gen-lit', 160, 460, 'out']]],
    ['p2', [20, 31], [['gen-type-x', 150, 350, 'back']]],
    ['p3', [20, 40], [['gen-type-x', 150, 450, 'back']]],
  ],
  sBrace: [
    ['r', [10.5, 24], [['gen-in', 200, 0, 'back']]],
    ['l1', [24, 24], [['gen-write', 200, 120, 'draw']]],
    ['l2', [24, 24], [['gen-write', 200, 120, 'draw']]],
    ['p1', [30, 11], [['gen-type-x', 160, 260, 'back'], ['gen-lit', 180, 440, 'out']]],
    ['p2', [30, 24], [['gen-type-x', 160, 320, 'back']]],
    ['p3', [30, 37], [['gen-type-x', 160, 380, 'back']]],
  ],
  sMap: [
    ['r', [24, 24], [['gen-in', 200, 0, 'back']]],
    ['l1', [24, 24], [['gen-write', 160, 120, 'draw']]],
    ['l2', [24, 24], [['gen-write', 160, 180, 'draw']]],
    ['l3', [24, 24], [['gen-write', 160, 240, 'draw']]],
    ['l4', [24, 24], [['gen-write', 160, 300, 'draw']]],
    ['p1', [37, 13], [['gen-type-x', 150, 240, 'back'], ['gen-lit', 180, 440, 'out']]],
    ['p2', [37, 35], [['gen-type-x', 150, 300, 'back']]],
    ['p3', [11, 13], [['gen-type-x', 150, 360, 'back']]],
    ['p4', [11, 35], [['gen-type-x', 150, 420, 'back']]],
  ],
  sFish: [
    ['r', [9, 24], [['gen-in', 200, 0, 'back']]],
    ['l0', [24, 24], [['gen-write', 260, 100, 'linear']]],
    ['l1', [24, 24], [['gen-write', 100, 200, 'draw']]],
    ['l2', [24, 24], [['gen-write', 100, 280, 'draw']]],
    ['l3', [24, 24], [['gen-write', 100, 240, 'draw']]],
    ['l4', [24, 24], [['gen-write', 100, 320, 'draw']]],
    ['p1', [26, 14], [['gen-type-y', 140, 280, 'back'], ['gen-lit', 180, 460, 'out']]],
    ['p2', [39, 14], [['gen-type-y', 140, 360, 'back']]],
    ['p3', [26, 34], [['gen-type-y', 140, 320, 'back']]],
    ['p4', [39, 34], [['gen-type-y', 140, 400, 'back']]],
  ],
  sTimeline: [
    ['r', [9, 24], [['gen-in', 200, 0, 'back']]],
    ['l0', [24, 24], [['gen-write', 300, 100, 'linear']]],
    ['l1', [24, 24], [['gen-write', 80, 190, 'draw']]],
    ['l2', [24, 24], [['gen-write', 80, 290, 'draw']]],
    ['l3', [24, 24], [['gen-write', 80, 390, 'draw']]],
    ['p1', [23, 15], [['gen-type-y', 150, 250, 'back'], ['gen-lit', 160, 460, 'out']]],
    ['p2', [32, 33], [['gen-type-y', 150, 350, 'back']]],
    ['p3', [40, 15], [['gen-type-y', 150, 450, 'back']]],
  ],
};

const KEYFRAMES = `
@keyframes pith-gen-write{0%{opacity:0;stroke-dashoffset:1}6%{opacity:1}100%{opacity:1;stroke-dashoffset:0}}
@keyframes pith-gen-in{0%{transform:scale(0)}100%{transform:scale(1)}}
@keyframes pith-gen-type-x{0%{transform:scale(0,1);opacity:0}8%{opacity:1}100%{transform:scale(1);opacity:1}}
@keyframes pith-gen-type-y{0%{transform:scale(1,0);opacity:0}8%{opacity:1}100%{transform:scale(1);opacity:1}}
@keyframes pith-gen-slide{0%{transform:translate(9px,0px);opacity:0}30%{opacity:1}100%{transform:translate(0px,0px);opacity:1}}
@keyframes pith-gen-lit{0%{fill:currentColor}100%{fill:var(--color-coral)}}
@keyframes pith-gen-ripple{0%{transform:scale(1);opacity:0}12%{opacity:.7}100%{transform:scale(2.1);opacity:0}}
@keyframes pith-gen-bloom{0%{transform:scale(0);fill:currentColor}45%{transform:scale(1);fill:currentColor}72%{transform:scale(1.2);fill:var(--color-coral)}100%{transform:scale(1);fill:var(--color-coral)}}
@keyframes pith-mai-sweep{0%{transform:rotate(-96deg)}100%{transform:rotate(0deg)}}
@keyframes pith-mai-out1{0%{transform:translate(14px,13px) scale(.4);opacity:0}10%{opacity:1}100%{transform:translate(0px,0px) scale(1);opacity:1}}
@keyframes pith-mai-out3{0%{transform:translate(-17px,-12px) scale(.4);opacity:0}10%{opacity:1}100%{transform:translate(0px,0px) scale(1);opacity:1}}
@keyframes pith-mai-run{0%{transform:translate(-15px,17px) scale(.3);opacity:0}14%{opacity:1}78%{transform:translate(0px,0px) scale(1.15)}100%{transform:translate(0px,0px) scale(1);opacity:1}}
`.trim();

const hosts = ':is(.pith-ink, .pith-lift, .pith-row)';
/** 有自己的生长动效的图标（类名）。通用的悬停上墨（motion/hover/hover.css）要给它们让开，build.mjs 照这份名单写排除项。 */
export const GROWN = Object.keys(PARTS).map((name) => `.pith-icon--${name}`);
const glyphs = GROWN.join(', ');
const seconds = (ms) => `${Number((ms / 1000).toFixed(6))}s`;

export function glyphGrowCss() {
  const rules = [];
  for (const [icon, parts] of Object.entries(PARTS)) {
    // 结构图标（s 开头的）每段时长和延迟同乘 0.6 / 0.62。
    const pace = /^s[A-Z]/.test(icon) ? 600 / 620 : 1;
    for (const [part, [x, y], animations] of parts) {
      const selector = `${hosts}:is(:hover, :focus-visible, .is-hover, .is-frame) .pith-glyph.pith-icon--${icon} > .t .${part}`;
      const dash = animations[0][0] === 'gen-write' ? ' stroke-dasharray: 1 2;' : '';
      const animation = animations.map(([name, duration, delay, ease]) =>
        `pith-${name} ${seconds(duration * pace)} ${EASE[ease]} calc(${seconds(delay * pace)} - var(--at, 0s)) both`).join(', ');
      rules.push(`${selector} { transform-box: view-box; transform-origin: ${x}px ${y}px;${dash} animation: ${animation}; animation-play-state: var(--pith-glyph-play, running); }`);
    }
  }
  return [
    '/* 由 glyph-grow.mjs 生成，改表后运行 node tooling/pith/build.mjs。 */',
    ...rules,
    KEYFRAMES,
    `${hosts}.is-frame { --pith-glyph-play: paused; }`,
    `@media (prefers-reduced-motion: reduce) {
  ${hosts}:not(.is-frame) .pith-glyph:is(${glyphs}) > .t * { animation: none !important; }
}`,
    '',
  ].join('\n');
}

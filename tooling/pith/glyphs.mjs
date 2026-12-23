// Pith 的图形：Logo、图标、十种记录、生长阶段、Agent 图标的几何（图形语言「铅字 × 数字花园」，站主 2026-11-23 定画法、11-24 验收）。
// 唯一的一份：schemes/pith/marks/ 的 SVG、动效零件的片段、Pith Explore 的画板都从这里出（node tooling/pith/build.mjs）。
// 内联用的标记带类名：.t 一组、.so 实心（currentColor）、.st 细线（pathLength=1，动画重写）、.co 珊瑚色；样式在 Design System 的 bundle.css（.pith-glyph）。
// 规矩：48 格；实心的「铅字」部分（.so）粗细对比（粗笔约 5、细笔 2.2）；细线（.st，带 pathLength，悬停时重写一遍）；
// 每个图标一处珊瑚色（.co）：芽、种子、注码，是它「活」的那一点。植物的特征：叶序（互生的叶）、叶脉（实心叶里一道细缝）、
// 卷须和蕨芽（细线卷起来，末端一颗球，像铅字的球形收笔）、轮生（一圈叶子）、髓（茎的芯）。
const n1 = (v) => Math.round(v * 100) / 100;
const P = (x, y) => `${n1(x)} ${n1(y)}`;
const rot = ([x, y], [cx, cy], a) => { const r = (a * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r); return [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c]; };

/** 实心的叶：从 base 长到 tip，最宽 w；rib 为真时中间留一道细缝（叶脉，evenodd）。 */
export function leaf(base, tip, w, { rib = true, cls = 'so', bulge = 0.42 } = {}) {
  const dx = tip[0] - base[0], dy = tip[1] - base[1], L = Math.hypot(dx, dy);
  const u = [dx / L, dy / L], nn = [-u[1], u[0]];
  const at = (t, o) => [base[0] + dx * t + nn[0] * o, base[1] + dy * t + nn[1] * o];
  const k = w * 1.33;
  let d = `M${P(...base)}C${P(...at(bulge * 0.55, k))} ${P(...at(0.78, k * 0.92))} ${P(...tip)}C${P(...at(0.78, -k * 0.92))} ${P(...at(bulge * 0.55, -k))} ${P(...base)}Z`;
  if (rib && L > 8) {
    const h = Math.max(0.5, w * 0.13);
    const a = at(0.2, 0), b = at(0.74, 0);
    d += `M${P(a[0] + nn[0] * h, a[1] + nn[1] * h)}L${P(b[0] + nn[0] * h * 0.4, b[1] + nn[1] * h * 0.4)}L${P(b[0] - nn[0] * h * 0.4, b[1] - nn[1] * h * 0.4)}L${P(a[0] - nn[0] * h, a[1] - nn[1] * h)}Z`;
  }
  return `<path class="${cls}" fill-rule="evenodd" d="${d}"/>`;
}
/** 盖住 leaf() 那道叶脉的「塞子」：同一条轴、每边多出 0.5（盖住缝边的抗锯齿），画在以缝的叶尖端为原点、x 轴朝叶尖的局部坐标里，
 *  CSS 用 transform-box: fill-box、transform-origin: 100% 50% 让它朝叶尖缩没，缝就从叶柄往叶尖拉开。平时 opacity 0：静止的样子和单独打开都和原来一样。 */
export function veinPlug(base, tip, w) {
  const dx = tip[0] - base[0], dy = tip[1] - base[1], L = Math.hypot(dx, dy), u = [dx / L, dy / L];
  const h = Math.max(0.5, w * 0.13), len = L * 0.54, e = 0.5, b = [base[0] + dx * 0.74, base[1] + dy * 0.74];
  const deg = (Math.atan2(u[1], u[0]) * 180) / Math.PI;
  return `<g transform="translate(${P(...b)}) rotate(${n1(deg)})"><path class="vp" fill="currentColor" opacity="0" d="M${P(-len - e, -(h + e))}L${P(e, -(h * 0.4 + e))}L${P(e, h * 0.4 + e)}L${P(-len - e, h + e)}Z"/></g>`;
}
const ball = (cx, cy, r, cls = 'co') => `<circle class="${cls}" cx="${n1(cx)}" cy="${n1(cy)}" r="${r}"/>`;
/** 一条 d（只有绝对的 M L C Q A Z）里每一段（每个 M 起的子路径）的长度。 */
export function segLengths(d) {
  const tok = d.match(/[MLCQAZ]|-?\d*\.?\d+(?:e-?\d+)?/gi), out = [];
  let i = 0, cmd = '', x = 0, y = 0, sx = 0, sy = 0, cur = -1;
  const num = () => +tok[i++];
  const add = (len) => { out[cur] += len; };
  const curve = (f) => { let l = 0, [px, py] = f(0); for (let k = 1; k <= 96; k++) { const [qx, qy] = f(k / 96); l += Math.hypot(qx - px, qy - py); px = qx; py = qy; } return l; };
  while (i < tok.length) {
    if (/[A-Z]/i.test(tok[i])) cmd = tok[i++].toUpperCase();
    if (cmd === 'M') { x = sx = num(); y = sy = num(); out.push(0); cur = out.length - 1; cmd = 'L'; }
    else if (cmd === 'L') { const nx = num(), ny = num(); add(Math.hypot(nx - x, ny - y)); x = nx; y = ny; }
    else if (cmd === 'Z') { add(Math.hypot(sx - x, sy - y)); x = sx; y = sy; }
    else if (cmd === 'C') { const p = [x, y, num(), num(), num(), num(), num(), num()];
      add(curve((t) => { const u = 1 - t; return [0, 1].map((o) => u * u * u * p[o] + 3 * u * u * t * p[2 + o] + 3 * u * t * t * p[4 + o] + t * t * t * p[6 + o]); })); x = p[6]; y = p[7]; }
    else if (cmd === 'Q') { const p = [x, y, num(), num(), num(), num()];
      add(curve((t) => { const u = 1 - t; return [0, 1].map((o) => u * u * p[o] + 2 * u * t * p[2 + o] + t * t * p[4 + o]); })); x = p[4]; y = p[5]; }
    else if (cmd === 'A') { // 端点式 → 圆心式（SVG 附录 B.2.4），再取样
      let rx = Math.abs(num()), ry = Math.abs(num()); const phi = (num() * Math.PI) / 180, fa = num(), fs = num(), nx = num(), ny = num();
      const c = Math.cos(phi), s = Math.sin(phi), dx = (x - nx) / 2, dy = (y - ny) / 2, x1 = c * dx + s * dy, y1 = -s * dx + c * dy;
      const lam = (x1 * x1) / (rx * rx) + (y1 * y1) / (ry * ry); if (lam > 1) { rx *= Math.sqrt(lam); ry *= Math.sqrt(lam); }
      const q = Math.max(0, (rx * rx * ry * ry - rx * rx * y1 * y1 - ry * ry * x1 * x1) / (rx * rx * y1 * y1 + ry * ry * x1 * x1));
      const k = (fa === fs ? -1 : 1) * Math.sqrt(q), cx1 = (k * rx * y1) / ry, cy1 = (-k * ry * x1) / rx;
      const ang = (ux, uy, vx, vy) => Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy);
      const t1 = ang(1, 0, (x1 - cx1) / rx, (y1 - cy1) / ry); let dt = ang((x1 - cx1) / rx, (y1 - cy1) / ry, (-x1 - cx1) / rx, (-y1 - cy1) / ry);
      if (!fs && dt > 0) dt -= 2 * Math.PI; else if (fs && dt < 0) dt += 2 * Math.PI;
      const cx = c * cx1 - s * cy1 + (x + nx) / 2, cy = s * cx1 + c * cy1 + (y + ny) / 2;
      add(curve((t) => { const a = t1 + dt * t; return [cx + rx * Math.cos(a) * c - ry * Math.sin(a) * s, cy + rx * Math.cos(a) * s + ry * Math.sin(a) * c]; })); x = nx; y = ny; }
    else throw new Error(`segLengths: 不认得 ${cmd}`);
  }
  return out;
}
/** 细线的 pathLength（1.8.0）：最长的那一段记作 1，别的段照比例。悬停的上墨用 dasharray「1 2」、dashoffset 1 → 0 重写，
 *  而描边的虚线在每个子路径开头重新起算：以前整条记作 1，几段一起从各自的头上长、长到「这段占全长的比例」就停，段越多写得越快（文件五段约 0.1 秒就写完）。
 *  现在最长的那段正好用满整段时长，各段同一个速度一起长；只有一段的还是 1。往下取两位，免得最长那段差一丝没写完。 */
export function stLength(d) {
  const L = segLengths(d); if (L.length < 2) return '1';
  const r = L.reduce((a, b) => a + b, 0) / Math.max(...L);
  return String(Math.floor((r - 0.004) * 100) / 100);
}
const st = (d, w = 2.2) => `<path class="st" pathLength="${stLength(d)}" d="${d}" stroke-width="${w}"/>`;
const rect = (x, y, w, h, r = 0.6, cls = 'so') => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
const ring = (cx, cy, R, r, cls = 'so', dx = 0, dy = 0) => `<path class="${cls}" fill-rule="evenodd" d="M${P(cx, cy - R)}A${R} ${R} 0 1 1 ${P(cx, cy + R)}A${R} ${R} 0 1 1 ${P(cx, cy - R)}ZM${P(cx + dx, cy + dy - r)}A${r} ${r} 0 1 0 ${P(cx + dx, cy + dy + r)}A${r} ${r} 0 1 0 ${P(cx + dx, cy + dy - r)}Z"/>`;

/** 一条由粗渐细的蕨芽卷（对数螺线），从角度 a0 转到 a1，半径从 r0 收到 r1，粗细从 w0 收到 w1。
 * 返回整条的实心多边形 d、末端 end，以及拆成两段（外面那一圈 loop、卷进去的 curl）各自的多边形和中心线，生长动画沿中心线一段段露出来。 */
function crozier(c, a0, a1, r0, r1, w0, w1, N = 90, { hold = 0, rh = r0 } = {}) {
  // 前 hold 弧度半径从 r0 慢慢收到 rh（这一圈回到茎上，合成 P 的碗），之后按对数螺线收到 r1（卷进碗里）
  const k = Math.log(rh / r1) / (a1 - a0 - hold);
  const rad = (a) => (a - a0 <= hold ? r0 + (rh - r0) * ((a - a0) / (hold || 1)) : rh * Math.exp(-k * (a - a0 - hold)));
  const pts = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N, a = a0 + (a1 - a0) * t, r = rad(a), w = w0 + (w1 - w0) * Math.pow(t, 1.1);
    const p = [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)];
    const e = 1e-3, r2 = rad(a + e), q = [c[0] + r2 * Math.cos(a + e), c[1] + r2 * Math.sin(a + e)];
    const tx = q[0] - p[0], ty = q[1] - p[1], tl = Math.hypot(tx, ty);
    const nx = -ty / tl, ny = tx / tl;
    pts.push({ p, nx, ny, w, a, tx: tx / tl, ty: ty / tl });
  }
  const poly = (ps) => {
    const L = ps.map(({ p, nx, ny, w }) => [p[0] + nx * w / 2, p[1] + ny * w / 2]);
    const R = ps.map(({ p, nx, ny, w }) => [p[0] - nx * w / 2, p[1] - ny * w / 2]).reverse();
    return 'M' + [...L, ...R].map((q) => P(...q)).join('L') + 'Z';
  };
  // 中心线：末端顺着切线多伸出 ext，免得遮罩的平头切掉一点
  const line = (ps, ext) => { const z = ps[ps.length - 1]; return 'M' + [...ps.map((q) => q.p), [z.p[0] + z.tx * ext, z.p[1] + z.ty * ext]].map((q) => P(...q)).join('L'); };
  const iH = pts.findIndex((q) => q.a - a0 >= hold);
  const loop = pts.slice(0, iH + 2), curl = pts.slice(iH - 1);
  // 碗再拆两段：前段（茎顶到碗底，粗）和后段（碗底回到茎上，细，挨着茎）。后段用窄一点的遮罩，茎长上去时不会把它提前露出来。
  const iS = pts.findIndex((q) => q.a - a0 >= Math.PI * 1.5);
  return { d: poly(pts), end: pts[N].p, loop: { line: line(loop, 0.6), a: poly(pts.slice(0, iS + 2)), b: poly(pts.slice(iS - 1, iH + 2)) }, curl: { d: poly(curl), line: line(curl, 1.6) } };
}

// ---------- Logo：B 蕨芽（站主 11-24 截图用的这一个） ----------
// 茎往上长，顶上卷成一个蕨芽，卷起来的那一圈就是 P 的碗；卷心一颗珊瑚色的果
const CZ = crozier([26.6, 18.4], Math.PI, Math.PI * 4.25, 11.4, 2.6, 7.2, 2.2, 160, { hold: Math.PI * 2, rh: 9.4 });
// 生长版的茎：比原来的茎往上多伸 1，伸进碗的起头里，和碗叠一点，两块放在同一个遮罩下面一起露出来，接口不留缝。
// （不能把茎和碗合成一条轮廓：碗绕回来压在茎上的那一截方向相反，叠的地方会抵消成一个洞。）
const STEM_X = [11.6, 18.8], STEM_Y = 42;
const STEM_UP = `M${STEM_X[0]} ${STEM_Y}L${STEM_X[1]} ${STEM_Y}L${STEM_X[1]} 17.4L${STEM_X[0]} 17.4Z`;
// 茎和碗的中心线：从茎底直着上来，接着碗那一圈；生长时一笔画出来，中间不停
const STEM_LOOP_LINE = `M${P((STEM_X[0] + STEM_X[1]) / 2, STEM_Y)}L` + CZ.loop.line.slice(1);
export const LOGO = `<g class="t">${rect(11.6, 18.2, 7.2, 23.8, 0.6)}${rect(8, 38.8, 14.4, 3.2, 0.5)}<path class="so" d="${CZ.d}"/>${ball(CZ.end[0], CZ.end[1], 2.9)}</g>`;
/** 会长的 Logo：脚（地面）→ 茎从底下长上去、一口气绕一圈成 P 的碗 → 卷进去 → 卷心结出珊瑚色的果。
 * 茎和碗（.cz1 茎和碗的前段叠在一个遮罩下，.cz1b 碗的后段用窄一点的遮罩，两个遮罩画的是同一条中心线、同一个时间）一笔长出来，卷进去的那段是另一块（.cz2），各用一个遮罩，遮罩里是它的中心线，动画时中心线一点点画出来；
 * 不动的时候中心线是整条，看起来和 LOGO 一样。uid 让同一页上几个 Logo 的遮罩不撞名。 */
export const logoGrow = (uid) => `<g class="t lgw"><mask id="lgm-${uid}-1" maskUnits="userSpaceOnUse" x="0" y="0" width="48" height="48"><path class="m1" pathLength="1" d="${STEM_LOOP_LINE}" fill="none" stroke="white" stroke-width="7.6" stroke-linejoin="round"/></mask><mask id="lgm-${uid}-3" maskUnits="userSpaceOnUse" x="0" y="0" width="48" height="48"><path class="m1" pathLength="1" d="${STEM_LOOP_LINE}" fill="none" stroke="white" stroke-width="5.4" stroke-linejoin="round"/></mask><mask id="lgm-${uid}-2" maskUnits="userSpaceOnUse" x="0" y="0" width="48" height="48"><path class="m2" pathLength="1" d="${CZ.curl.line}" fill="none" stroke="white" stroke-width="5.6" stroke-linejoin="round"/></mask><g class="cz1" mask="url(#lgm-${uid}-1)"><path class="so" d="${STEM_UP}"/><path class="so" d="${CZ.loop.a}"/></g><path class="so cz1b" d="${CZ.loop.b}" mask="url(#lgm-${uid}-3)"/><path class="so cz2" d="${CZ.curl.d}" mask="url(#lgm-${uid}-2)"/>${rect(8, 38.8, 14.4, 3.2, 0.5, 'so ft')}${ball(CZ.end[0], CZ.end[1], 2.9, 'co fr')}</g>`;

// ---------- 顶栏三个 ----------
// 每个部件有自己的名字，悬停时按顺序出来：知识库从底下长（茎 .stem、三片叶 .l1–.l3、芽）；文献库书一本本摆出来（.b1–.b3），叶书签最后冒出来；
// 设置一圈叶边转边一片片出来（.wh 转、.w0–.w5），停住，环心的珊瑚色最后出现。叶的 --o 是叶柄那一点（view-box 坐标），从那里长出来。
const org = ([x, y]) => `style="--o:${n1(x)}px ${n1(y)}px"`;
const leafAt = (base, tip, w, cls, opt = {}) => leaf(base, tip, w, opt).replace('<path class="so"', `<path class="so ${cls}" ${org(base)}`);
// 知识库：叶序。一根细茎，三片互生的叶一片比一片小，顶上一颗珊瑚色的芽
const KB = `<g class="t">${st('M24 44C23.4 36 23.6 24 24.4 12', 2.4).replace('class="st"', 'class="st stem"')}${leafAt([23.8, 36.5], [10.5, 26.5], 5.4, 'l1')}${leafAt([24, 28], [36.6, 18.6], 5, 'l2')}${leafAt([24.2, 20.4], [13.6, 11.6], 4.2, 'l3')}${ball(24.6, 8.6, 3.3)}</g>`;
// 文献库：三本立着的书（铅字的实心书脊），中间那本里夹着一片叶当书签，叶尖露在外面（书签画在书后面，书挡住夹进去的那截）
const BOOK = (x, y, w, cls, extra = '') => `<path class="so ${cls}" fill-rule="evenodd" d="M${x} ${y}L${n1(x + w)} ${y}L${n1(x + w)} 41.5L${x} 41.5ZM${n1(x + 1.6)} 34.6L${n1(x + w - 1.6)} 34.6L${n1(x + w - 1.6)} 35.8L${n1(x + 1.6)} 35.8Z"${extra}/>`;
const LIB = `<g class="t">${leaf([22.4, 11], [27.6, 1.8], 2.6, { rib: false, cls: 'co' }).replace('<path class="co"', `<path class="co bm" ${org([22.4, 11])}`)}${BOOK(8, 11.5, 7.4, 'b1')}${BOOK(18.2, 8, 8, 'b2')}<g class="b3"><g transform="rotate(13 36.4 41.5)">${BOOK(29, 13.5, 7.4, '')}</g></g></g>`;
// 设置：轮生。一圈六片叶围着一个环，像齿轮也像一朵轮生的叶；环心一颗珊瑚色的髓
const whorl = Array.from({ length: 6 }, (_, k) => { const a = k * 60 - 90; return leafAt(rot([24, 15.2], [24, 24], a), rot([24, 4.6], [24, 24], a), 3.6, `w${k}`, { bulge: 0.5 }); }).join('');
const SET = `<g class="t"><g class="wh">${whorl}${ring(24, 24, 9.2, 5.4, 'so rg')}</g>${ball(24, 24, 2.9)}</g>`;

// ---------- 界面里的 ----------
const NEW = `<g class="t">${rect(21.4, 11, 5.2, 28, 2.6)}${st('M9.5 25L38.5 25')}${ball(9, 25, 2.2, 'so')}${ball(39, 25, 2.2, 'so')}${ball(24, 11.4, 3.8)}</g>`;
const SEARCH = `<g class="t"><path class="so" fill-rule="evenodd" d="M20 6A14 14 0 1 1 20 34A14 14 0 1 1 20 6ZM21.6 9.8A9.4 10.8 0 1 0 21.6 31.4A9.4 10.8 0 1 0 21.6 9.8Z"/><path class="so" d="M28.6 31.4L31.4 28.6L42.6 39.8C43.4 40.6 43.4 41.8 42.6 42.6C41.8 43.4 40.6 43.4 39.8 42.6Z"/>${ball(19, 17.4, 2.8)}</g>`;
const SEND = `<g class="t">${st('M6 24L32 24')}<path class="so" d="M27.5 12L44 24L27.5 36L31.6 24Z"/></g>`;
// 暂存箱（1.7.0）：一只浅盘，盘心凹下去一块，一颗珊瑚色的种子正落进来（和「存进知识库」的种子是同一颗）
const INBOX = `<g class="t"><path class="so" d="M5.5 25.5L16.2 25.5C17 29.6 20.2 32.4 24 32.4C27.8 32.4 31 29.6 31.8 25.5L42.5 25.5L42.5 36.6C42.5 39.2 40.4 41.2 37.9 41.2L10.1 41.2C7.6 41.2 5.5 39.2 5.5 36.6Z"/>${st('M8.4 21.4L12.4 9.4L35.6 9.4L39.6 21.4')}${ball(24, 19.4, 3.6)}</g>`;
// 实验（1.16.0，站主 12-23 批的不可能三角）：同一个形状转 0、-120、-240 度，两块是实心棱（长边带一段短臂，合成 L 形），第三块是一根细线，正中一颗珊瑚点。
// 重心在 (24, 28.7)，三块和动效（motion/topbar-grow 的「边转边长」）都绕着它转。外层 g 只管摆位置，动效加在里层的 .k0–.k2 上（免得 CSS 的 transform 盖掉这里的）。
const LAB_BAR = '<path class="so" d="M8.93 40.09L38.67 40.09L26.52 19.05L24.4 22.72L32.31 36.41L6.8 36.41Z"/>';
const labPiece = (k, g) => `<g transform="rotate(${-120 * k} 24 28.7)"><g class="k${k}">${g}</g></g>`;
const LAB = `<g class="t"><g class="wh">${labPiece(0, LAB_BAR)}${labPiece(1, LAB_BAR)}${labPiece(2, st('M9.35 38.25L35.49 38.25L26.06 21.93', 2.4))}</g>${ball(24, 28.7, 2.5)}</g>`;
// 脉、思维导图、格式侧栏（站主 12-14 批准）。
const MAI = `<g class="t"><g class="wh"><path class="st s1" pathLength="1" d="M17.6 21.9L10.9 15.7" stroke-width="2.6"/><path class="st s3" pathLength="1" d="M27 29.5L36.4 36.2" stroke-width="2.6"/><path class="st s2" pathLength="1" d="M25.9 21.6L34.2 12.2" stroke-width="2.6"/><circle class="so hub" cx="22" cy="26" r="6.4"/><circle class="so n1" cx="8" cy="13" r="4.4"/><circle class="so n3" cx="39" cy="38" r="3.8"/><circle class="co co" cx="37" cy="9" r="4.8"/></g></g>`;
const TMAP = `<g class="t"><circle class="so c" cx="13" cy="24" r="8.4"/><path class="st b2" pathLength="1" d="M21 24C27 24 26 36 31 36" stroke-width="3.2"/><path class="st b1" pathLength="1" d="M21 24C27 24 26 12 32 12" stroke-width="3.2"/><rect class="so p2" x="30" y="31.6" width="13" height="8.8" rx="4.4"/><circle class="rp" cx="36.6" cy="12" r="5.2" fill="none" stroke-width="1.8" style="stroke:var(--color-coral);opacity:0"/><circle class="co co" cx="36.6" cy="12" r="5.2"/></g>`;
const SIDE = `<g class="t"><path class="so fr" fill-rule="evenodd" d="M10 8H38A4 4 0 0 1 42 12V36A4 4 0 0 1 38 40H10A4 4 0 0 1 6 36V12A4 4 0 0 1 10 8ZM10.6 11.4A1.2 1.2 0 0 0 9.4 12.6V35.4A1.2 1.2 0 0 0 10.6 36.6H37.4A1.2 1.2 0 0 0 38.6 35.4V12.6A1.2 1.2 0 0 0 37.4 11.4Z"/><path class="so dv" d="M27 11.2H30.4V36.8H27Z"/><circle class="co co" cx="34.5" cy="17" r="2.6"/></g>`;
// 导图 AI 小窗（1.13.0，站主 12-16 从三个候选图里挑的 B「叶语」）：实心的对话框、左下一条尾巴，框里镂出一片叶，细线的叶脉，叶柄一颗珊瑚色的芽
const AI = `<g class="t"><path class="so" fill-rule="evenodd" d="M12 6H36A6 6 0 0 1 42 12V28A6 6 0 0 1 36 34H21L11.5 42.5L13.4 34H12A6 6 0 0 1 6 28V12A6 6 0 0 1 12 6ZM15.4 27.8C15.8 18.4 23.4 12 34 12.2C33.8 22 26 28.4 15.4 27.8Z"/>${st('M16.4 27L28.4 17.6', 1.6)}${ball(15.4, 27.8, 3)}</g>`;
export const ICON = { kb: KB, lib: LIB, set: SET, new: NEW, search: SEARCH, send: SEND, inbox: INBOX, mai: MAI, tmap: TMAP, side: SIDE, ai: AI, lab: LAB };

// 导图的八种结构（48 格）和两种主题标记（16 格）。
export const STRUCTURE = {
  right: `<g class="t"><rect class="so r" x="4" y="18" width="13" height="12" rx="4"/><path class="st l1" pathLength="1" d="M17 24C23 24 22 11 28 11" stroke-width="2.2"/><path class="st l2" pathLength="1" d="M17 24H28" stroke-width="2.2"/><path class="st l3" pathLength="1" d="M17 24C23 24 22 37 28 37" stroke-width="2.2"/><rect class="co p1" x="29" y="8" width="14" height="6" rx="3"/><rect class="so p2" x="29" y="21" width="11" height="6" rx="3"/><rect class="so p3" x="29" y="34" width="14" height="6" rx="3"/></g>`,
  left: `<g class="t"><rect class="so r" x="31" y="18" width="13" height="12" rx="4"/><path class="st l1" pathLength="1" d="M31 24C25 24 26 11 20 11" stroke-width="2.2"/><path class="st l2" pathLength="1" d="M31 24H20" stroke-width="2.2"/><path class="st l3" pathLength="1" d="M31 24C25 24 26 37 20 37" stroke-width="2.2"/><rect class="co p1" x="5" y="8" width="14" height="6" rx="3"/><rect class="so p2" x="8" y="21" width="11" height="6" rx="3"/><rect class="so p3" x="5" y="34" width="14" height="6" rx="3"/></g>`,
  org: `<g class="t"><rect class="so r" x="16" y="5" width="16" height="11" rx="4"/><path class="st l0" pathLength="1" d="M24 16V23" stroke-width="2.2"/><path class="st l1" pathLength="1" d="M24 23H11A2 2 0 0 0 9 25V29" stroke-width="2.2"/><path class="st l2" pathLength="1" d="M24 23V29" stroke-width="2.2"/><path class="st l3" pathLength="1" d="M24 23H37A2 2 0 0 1 39 25V29" stroke-width="2.2"/><rect class="co p1" x="3" y="31" width="12" height="6" rx="3"/><rect class="so p2" x="18" y="31" width="12" height="6" rx="3"/><rect class="so p3" x="33" y="31" width="12" height="6" rx="3"/><rect class="so p4" x="18" y="40" width="12" height="6" rx="3"/></g>`,
  time: `<g class="t"><rect class="so r" x="4" y="4" width="16" height="10" rx="4"/><path class="st l0" pathLength="1" d="M11 14V41" stroke-width="2.2"/><path class="st l1" pathLength="1" d="M11 22H18" stroke-width="2.2"/><path class="st l2" pathLength="1" d="M11 31H18" stroke-width="2.2"/><path class="st l3" pathLength="1" d="M11 40H18" stroke-width="2.2"/><rect class="co p1" x="20" y="19" width="20" height="6" rx="3"/><rect class="so p2" x="20" y="28" width="14" height="6" rx="3"/><rect class="so p3" x="20" y="37" width="18" height="6" rx="3"/></g>`,
  brace: `<g class="t"><rect class="so r" x="4" y="18" width="13" height="12" rx="4"/><path class="st l1" pathLength="1" d="M20.5 24C23 24 24.5 22.5 24.5 20V14C24.5 11 24.5 9 28 9" stroke-width="2.2"/><path class="st l2" pathLength="1" d="M20.5 24C23 24 24.5 25.5 24.5 28V34C24.5 37 24.5 39 28 39" stroke-width="2.2"/><rect class="co p1" x="30" y="8" width="14" height="6" rx="3"/><rect class="so p2" x="30" y="21" width="11" height="6" rx="3"/><rect class="so p3" x="30" y="34" width="14" height="6" rx="3"/></g>`,
  // 1.11.0（Pith 3.2.0 第 7 期，站主的 XMind 里用到的另三种）：左右两边长的思维导图、鱼骨图（头在左）、横向时间线
  map: `<g class="t"><rect class="so r" x="17.5" y="18" width="13" height="12" rx="4"/><path class="st l1" pathLength="1" d="M30.5 24C35 24 34 13 38 13" stroke-width="2.2"/><path class="st l2" pathLength="1" d="M30.5 24C35 24 34 35 38 35" stroke-width="2.2"/><path class="st l3" pathLength="1" d="M17.5 24C13 24 14 13 10 13" stroke-width="2.2"/><path class="st l4" pathLength="1" d="M17.5 24C13 24 14 35 10 35" stroke-width="2.2"/><rect class="co p1" x="37" y="10" width="9" height="6" rx="3"/><rect class="so p2" x="37" y="32" width="9" height="6" rx="3"/><rect class="so p3" x="2" y="10" width="9" height="6" rx="3"/><rect class="so p4" x="2" y="32" width="9" height="6" rx="3"/></g>`,
  fish: `<g class="t"><rect class="so r" x="3" y="18" width="12" height="12" rx="4"/><path class="st l0" pathLength="1" d="M15 24H45" stroke-width="2.2"/><path class="st l1" pathLength="1" d="M21 24L26 14" stroke-width="2.2"/><path class="st l2" pathLength="1" d="M33 24L38 14" stroke-width="2.2"/><path class="st l3" pathLength="1" d="M21 24L26 34" stroke-width="2.2"/><path class="st l4" pathLength="1" d="M33 24L38 34" stroke-width="2.2"/><rect class="co p1" x="21" y="8" width="11" height="6" rx="3"/><rect class="so p2" x="34" y="8" width="11" height="6" rx="3"/><rect class="so p3" x="21" y="34" width="11" height="6" rx="3"/><rect class="so p4" x="34" y="34" width="11" height="6" rx="3"/></g>`,
  timeline: `<g class="t"><rect class="so r" x="3" y="18" width="12" height="12" rx="4"/><path class="st l0" pathLength="1" d="M15 24H45" stroke-width="2.2"/><path class="st l1" pathLength="1" d="M23 24V15" stroke-width="2.2"/><path class="st l2" pathLength="1" d="M32 24V33" stroke-width="2.2"/><path class="st l3" pathLength="1" d="M40 24V15" stroke-width="2.2"/><rect class="co p1" x="17" y="9" width="12" height="6" rx="3"/><rect class="so p2" x="26" y="33" width="12" height="6" rx="3"/><rect class="so p3" x="34" y="9" width="12" height="6" rx="3"/></g>`,
};
export const MARKER = {
  question: `<circle cx="8" cy="8" r="7.5"/><text x="8" y="8.4">?</text>`,
  star: `<path d="M8 0.9L10 5.9L15.4 6.3L11.2 9.8L12.6 15L8 12.1L3.4 15L4.8 9.8L0.6 6.3L6 5.9Z"/>`,
};


// ---------- 知识库里的十一种记录（图片 1.5.0 加的） ----------
export const TYPE = {
  map: `<g class="t"><circle class="so" cx="13" cy="24" r="8.4"/><path class="st" pathLength="1" d="M21 24C27 24 26 12 32 12" stroke-width="3.2"/><path class="st" pathLength="1" d="M21 24C27 24 26 36 31 36" stroke-width="3.2"/><rect class="so" x="30" y="31.6" width="13" height="8.8" rx="4.4"/><circle class="co" cx="36.6" cy="12" r="5.2"/></g>`,
  full: `<g class="t"><path class="co" d="M25.6 7L20.6 7C14 7 9.6 11.4 9.6 17C9.6 22.6 14 27 20.6 27L25.6 27Z"/>${rect(23, 7, 4.6, 34)}${rect(31.6, 7, 2.4, 34, 0.4)}${rect(23, 7, 11, 2.6, 0.3)}</g>`,
  excerpt: `<g class="t">${[[0, 'so'], [15, 'co']].map(([dx, c]) => `<g transform="translate(${dx} 0)"><circle class="${c}" cx="16.5" cy="28" r="6"/><path class="${c}" d="M10.6 27.4C10 18.6 13.4 13.2 20.4 9.6L21.8 11.6C17.2 14.4 15.4 18 15.8 22Z"/></g>`).join('')}</g>`,
  note: `<g class="t"><path class="so" fill-rule="evenodd" d="M24 4L33 15.5L28 33L20 33L15 15.5ZM23.2 15L24.8 15L24.8 27L23.2 27ZM24 11.6A2 2 0 1 0 24 15.6A2 2 0 1 0 24 11.6Z"/>${rect(19, 33, 10, 3.6, 0.4)}${ball(24, 42, 2.8)}</g>`,
  web: `<g class="t"><path class="so" fill-rule="evenodd" d="M24 7A17 17 0 1 1 24 41A17 17 0 1 1 24 7ZM24 10.4A13.6 13.6 0 1 0 24 37.6A13.6 13.6 0 1 0 24 10.4Z"/>${st('M24 9C17 15 17 33 24 39M24 9C31 15 31 33 24 39M9 24L39 24')}${ball(31.5, 16.5, 3)}</g>`,
  file: `<g class="t"><path class="so" fill-rule="evenodd" d="M11 6L29 6L37 14L37 42L11 42ZM16 20L32 20L32 22.2L16 22.2ZM16 26.4L32 26.4L32 28.6L16 28.6ZM16 32.8L26 32.8L26 35L16 35Z"/><path class="co" d="M29 6L37 14L29 14Z"/></g>`,
  scan: `<g class="t"><path class="so" fill-rule="evenodd" d="M12 6L36 6L36 42L12 42ZM16.4 11L31.6 11L31.6 13.2L16.4 13.2ZM16.4 16.4L28 16.4L28 18.6L16.4 18.6ZM16.4 31L31.6 31L31.6 33.2L16.4 33.2Z"/>${rect(5, 22, 38, 4.4, 0.4, 'co')}</g>`,
  concept: `<g class="t"><path class="so" d="M15.4 12.6L24 21.2L32.6 12.6L35.4 15.4L26.8 24L35.4 32.6L32.6 35.4L24 26.8L15.4 35.4L12.6 32.6L21.2 24L12.6 15.4Z"/>${ball(24, 8.2, 3.2)}${ball(24, 39.8, 3.2)}${ball(8.2, 24, 3.2)}${ball(39.8, 24, 3.2)}</g>`,
  report: `<g class="t"><path class="so" fill-rule="evenodd" d="M24 6A18 18 0 1 1 24 42A18 18 0 1 1 24 6ZM24 9.4A14.6 14.6 0 1 0 24 38.6A14.6 14.6 0 1 0 24 9.4Z"/><path class="co" d="M14.2 24.6L17.6 21.2L21.6 25.2L30.6 15.4L34 18.8L21.6 32.2Z"/></g>`,
  wonder: `<g class="t">${rect(9.4, 27, 5, 14, 0.4)}${ball(11.9, 23.4, 3.4, 'so')}${rect(21.5, 19, 5, 22, 0.4)}${ball(24, 15.4, 3.4, 'so')}${rect(33.6, 12, 5, 29, 0.4)}${ball(36.1, 8.4, 3.4)}${st('M5 43L43 43')}</g>`,
  answer: `<g class="t"><path class="so" d="M10 9L38 9C40.2 9 42 10.8 42 13L42 30C42 32.2 40.2 34 38 34L22 34L13 42L14 34L10 34C7.8 34 6 32.2 6 30L6 13C6 10.8 7.8 9 10 9Z"/>${leaf([33, 12], [37.6, 2.4], 3.4, { rib: false, cls: 'co' })}</g>`,
  // 图片（1.5.0，Pith 1.3.0 第 6 期，站主 11-30 批）：粗框（实心的铅字框），框里一大一小两片叶从底边长起来，左上一颗珊瑚色的太阳
  image: `<g class="t"><path class="so" fill-rule="evenodd" d="M5.5 8.5L42.5 8.5L42.5 39.5L5.5 39.5ZM10 13L10 35L38 35L38 13Z"/>${leaf([16.6, 35], [12.2, 21.4], 3.8, { rib: false })}${leaf([21, 35], [33, 19.6], 5.6)}${ball(19.6, 18.4, 3)}</g>`,
};

/** 生长阶段：一颗珊瑚色的种子 → 四瓣 → 八瓣，芯一直是珊瑚色。
 *  每片瓣的旋转写在外面一层 <g> 上（1.3.0）：动效给瓣本身加 CSS transform 时，会盖掉写在瓣上的 transform 属性，八片就叠成一片。 */
const petals = (n, d, rx, ry) => Array.from({ length: n }, (_, k) => `<g transform="rotate(${(360 / n) * k} 24 24)"><ellipse class="so" cx="24" cy="${24 - d}" rx="${rx}" ry="${ry}"/></g>`).join('');
export const STAGE = [
  `<g class="t">${ball(24, 24, 6)}</g>`,
  `<g class="t">${petals(4, 11, 3.4, 6.2)}${ball(24, 24, 4.2)}</g>`,
  `<g class="t">${petals(8, 13, 3.2, 7.4)}${ball(24, 24, 4.6)}</g>`,
];

// ---------- 首页的叶子（V1「生长」，站主 11-23 定、11-24 验收 EX11） ----------
// 坐标是 1280×800 的窗口：主脉在对话框的中线上（y = 448），叶柄在左、叶尖在右；十对侧脉，叶缘上五颗芽是最近照料的材料。
// 画布 R1 的首页（canvases/pith-explore/src/garden.mjs）和 marks/garden/leaf.svg 都从这里取。
const r1 = (v) => Math.round(v * 10) / 10;
const LY = 448, LX0 = 176, LX1 = 1124, LH = 154;
const lfa = 0.78, lfb = 1.15, LTSTAR = lfa / (lfa + lfb);
const lf = (t) => Math.pow(t, lfa) * Math.pow(1 - t, lfb);
const lhalf = (t) => (t <= 0 || t >= 1 ? 0 : (LH * lf(t)) / lf(LTSTAR));
const LX = (t) => LX0 + t * (LX1 - LX0);
const LVEINS = Array.from({ length: 10 }, (_, i) => 0.085 + i * 0.076);
const lvEnd = (t) => Math.min(t + 0.13 + 0.05 * (1 - t), 0.93);
/** 叶缘上的五颗芽：长在哪根侧脉（下标）的末端，上 -1、下 1。 */
const LBUDS = [{ i: 0, s: -1 }, { i: 2, s: 1 }, { i: 5, s: 1 }, { i: 7, s: 1 }, { i: 9, s: -1 }];
/** 首页叶子的几何：叶面 blade、主脉 rib、侧脉 veins（i 侧脉、s 上下、bud 通到第几颗芽，没有是 -1）、叶缘 contours（上、下）、芽 buds（x、y 没取整）。 */
export function homeLeaf() {
  const pts = (s) => Array.from({ length: 121 }, (_, k) => { const t = (k / 120) ** 1.35; return [LX(t), LY + s * lhalf(t)]; });
  const poly = (p) => 'M' + p.map(([x, y]) => `${r1(x)} ${r1(y)}`).join('L');
  const up = pts(-1), dn = pts(1);
  const blade = poly(up) + 'L' + dn.slice().reverse().map(([x, y]) => `${r1(x)} ${r1(y)}`).join('L') + 'Z';
  const veins = [];
  LVEINS.forEach((t, i) => {
    const te = lvEnd(t);
    [-1, 1].forEach((s) => {
      const bud = LBUDS.findIndex((b) => b.i === i && b.s === s);
      const k = bud >= 0 ? 1 : 0.86;
      const P0 = LX(t), E = [LX(te), LY + s * lhalf(te) * k];
      const C = [P0 + (E[0] - P0) * 0.26, LY + s * lhalf(te) * k * 0.8];
      veins.push({ i, s, bud, d: `M${r1(P0)} ${LY}Q${r1(C[0])} ${r1(C[1])} ${r1(E[0])} ${r1(E[1])}` });
    });
  });
  const buds = LBUDS.map(({ i, s }) => { const te = lvEnd(LVEINS[i]); return { i, s, x: LX(te), y: LY + s * lhalf(te) }; });
  return { blade, rib: `M108 465Q146 452 ${LX0} ${LY}L${LX1 - 14} ${LY}`, veins, contours: [poly(up), poly(dn)], buds };
}
/** 叶子单独的一张：类名和首页一样（.bl 叶面、.mr 主脉、.vn 侧脉、.bv 通到芽的侧脉、.ct 叶缘、.bd 芽），裁到叶子那一块（viewBox 100 286 1032 324）。 */
export function leafMark() {
  const L = homeLeaf();
  const veins = L.veins.map((v) => `<path class="vn${v.bud >= 0 ? ` bv bv${v.bud}` : ''}" pathLength="1" d="${v.d}"/>`).join('');
  const buds = L.buds.map((b, n) => `<circle class="bd bd${n}" cx="${r1(b.x)}" cy="${r1(b.y)}" r="4"/>`).join('');
  return `<g class="t lf"><path class="bl" d="${L.blade}"/><path class="mr" pathLength="1" d="${L.rib}"/>${veins}${L.contours.map((d) => `<path class="ct" pathLength="1" d="${d}"/>`).join('')}${buds}</g>`;
}

/** App 图标：墨色的圆角方，Logo 用纸色，芽是珊瑚色。 */
export const appIcon = (g) => `<svg class="pith-appicon" viewBox="0 0 100 100" aria-hidden="true"><rect x="5" y="5" width="90" height="90" rx="21" class="ap-bg"/><g transform="translate(20 21) scale(1.25)" class="ap">${g}</g></svg>`;

/** 一个图标的 <svg>（48 格）。cls 是额外的类，前面总有 pith-glyph。 */
export const svg48 = (g, cls = '') => `<svg class="pith-glyph${cls ? ' ' + cls : ''}" viewBox="0 0 48 48" aria-hidden="true">${g}</svg>`;

// ---------- Agent 行为的动态图标（Pith 在想）：十四个，动画在 schemes/pith/motion/agents/ ----------
const aBall = (cx, cy, r, cls = 'co') => `<circle class="${cls}" cx="${cx}" cy="${cy}" r="${r}"/>`;
const aSt = (d, w = 2.2, cls = 'st') => `<path class="${cls}" pathLength="1" d="${d}" stroke-width="${w}"/>`;
const aRect = (x, y, w, h, r = 0.6, cls = 'so') => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
const aPetals = (n, d, rx, ry) => Array.from({ length: n }, (_, k) => `<ellipse class="so" cx="24" cy="${24 - d}" rx="${rx}" ry="${ry}" transform="rotate(${(360 / n) * k} 24 24)"/>`).join('');
const lens = (x0, y0, x1, y1, w, cls = 'so') => {
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, L = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / L * w * 1.3, ny = (x1 - x0) / L * w * 1.3;
  return `<path class="${cls}" d="M${x0} ${y0}Q${(mx + nx).toFixed(2)} ${(my + ny).toFixed(2)} ${x1} ${y1}Q${(mx - nx).toFixed(2)} ${(my - ny).toFixed(2)} ${x0} ${y0}Z"/>`;
};

export const AGENTS = [
  { id: 'think', name: '在想', when: '刚收到问题、在拆步骤', line: '在想怎么回答……', dur: '1.8 秒一轮',
    g: `<g class="f0">${aBall(24, 24, 5.4)}</g><g class="f1">${aPetals(4, 10.5, 3.2, 5.8)}${aBall(24, 24, 3.8)}</g><g class="f2">${aPetals(8, 12.5, 3, 7)}${aBall(24, 24, 4.2)}</g>` },
  { id: 'search', name: '检索知识库', when: '在勾的知识库里找段落', line: '在「读《国富论》」里找……', dur: '1.6 秒',
    g: `<g class="seeds">${aBall(12, 32, 3.2, 'so s1')}${aBall(24, 32, 3.2, 'so s2')}${aBall(36, 32, 3.2, 'so s3')}</g><g class="lp"><path class="so" fill-rule="evenodd" d="M12 6A9 9 0 1 1 12 24A9 9 0 1 1 12 6ZM12.8 8.6A6 7 0 1 0 12.8 22.4A6 7 0 1 0 12.8 8.6Z"/><path class="so" d="M17.6 21.4L19.8 19.2L24.6 24L22.4 26.2Z"/></g>` },
  { id: 'read', name: '读原文', when: '读一段的上下文、整章', line: '读第一篇第三章……', dur: '2 秒',
    g: `<path class="so" d="M13.6 9L10 9C6.4 9 4 11.4 4 14.6C4 17.8 6.4 20.2 10 20.2L13.6 20.2Z"/>${aRect(11.4, 9, 3, 30)}${aRect(16.2, 9, 1.6, 30, 0.3)}${[13, 20, 27, 34].map((y, i) => `<g class="ln l${i}">${aSt(`M22 ${y}L${[44, 40, 44, 34][i]} ${y}`)}<rect class="hi" x="21" y="${y - 2.6}" width="${[23, 19, 23, 13][i]}" height="5.2" rx="1.2"/></g>`).join('')}` },
  { id: 'cite', name: '引用', when: '给段落编号 [n]', line: '把 I.iii.1 编成 [1]……', dur: '1.6 秒',
    g: `${aSt('M4 30L30 30M4 38L24 38')}${aSt('M42 6L42 42', 1.6, 'st edge')}<g class="nb"><rect class="co" x="30" y="16" width="10" height="10" rx="2"/><path class="pp" d="M33.6 19.2L35.6 18L35.6 24" /></g>${aSt('M35 26C35 32 38 36 42 36', 1.6, 'st cl')}` },
  { id: 'lib', name: '查文献库', when: '查条目、作者、年份、附件', line: '查 Young 1928……', dur: '1.8 秒',
    g: `${aRect(8, 12, 7.4, 30)}<g class="pull">${aRect(18, 9, 8, 33)}${lens(22.2, 10, 27.4, 1.4, 2.6, 'co')}</g><g class="tilt">${aRect(29, 13, 7.4, 29)}</g>` },
  { id: 'web', name: '联网', when: '搜索、抓网页、存快照', line: '联网查 Young 1928……', dur: '2 秒',
    g: `<path class="so" fill-rule="evenodd" d="M24 7A17 17 0 1 1 24 41A17 17 0 1 1 24 7ZM24 10.4A13.6 13.6 0 1 0 24 37.6A13.6 13.6 0 1 0 24 10.4Z"/>${aSt('M9 24L39 24')}<ellipse class="mer" cx="24" cy="24" rx="7" ry="15" stroke-width="2.2"/><g class="orb">${aBall(37.6, 24, 2.8)}</g>` },
  { id: 'compute', name: '计算', when: '跑算式、小段代码，不口算', line: '算一下增长了多少……', dur: '1.6 秒',
    g: `${aSt('M6 14L42 14M6 24L42 24M6 34L42 34')}<g class="b1">${lens(9, 14, 19, 14, 3.6)}</g><g class="b2">${lens(22, 24, 32, 24, 3.6, 'co')}</g><g class="b3">${lens(12, 34, 22, 34, 3.6)}</g>` },
  { id: 'skill', name: '加载技能', when: '读某个技能的全文', line: '翻开「事实调查」……', dur: '1.8 秒',
    g: `${aRect(7, 8, 4.8, 32, 0.6)}<path class="st uf" pathLength="1" stroke-width="3" d="M14 40C26 40 38 34 38 22C38 13 32 8 25 8C19 8 15 13 15 18C15 23 19 26 23 26C27 26 29 23 29 20"/>${aBall(29, 18.4, 2.8, 'co tip')}` },
  { id: 'write', name: '写回答', when: '一段段写出来', line: '在写……', dur: '1.8 秒',
    g: `<path class="st wv" pathLength="1" stroke-width="2.2" d="M4 36C8 32 11 32 14 36C17 40 20 40 23 36C26 32 29 32 32 36"/><g class="nib"><path class="so" d="M30 4L40 14L30 30L26 26Z"/><path class="so" d="M26 26L30 30L25 33Z"/>${aBall(24.6, 34.6, 2.4)}</g>` },
  { id: 'ask', name: '问你', when: '要你拍板：问题卡', line: '想问你一件事……', dur: '1.2 秒',
    g: `<path class="so" d="M15 16C15 10.4 19 6.6 24.4 6.6C29.8 6.6 33.6 10.2 33.6 15C33.6 19 31.2 21 28.6 22.8C26.6 24.2 26 25.4 26 27.6L26 29L21.6 29L21.6 27.2C21.6 24 22.8 22.2 25.6 20.2C28 18.6 29 17.2 29 15.2C29 12.6 27 10.8 24.4 10.8C21.6 10.8 19.6 12.8 19.6 16Z"/><g class="bob">${aBall(23.8, 37, 3.6)}</g>` },
  { id: 'save', name: '存进知识库', when: '把回答、卡片存成材料', line: '存进「读《国富论》」……', dur: '2.6 秒',
    // 画的顺序：种子、小枝丫在土后面（土挡住埋进去的种子和茎根），土最后
    g: `<g class="sd">${aBall(24, 10, 3.2)}</g><g class="spr">${aSt('M24 38C24 32 23.6 26.4 24.3 18.6', 2.4, 'st ss')}${aSt('M24 32C21.8 31 19.8 29.4 18.6 27', 2, 'st sb1')}${aSt('M24.1 26.2C26.2 25.2 28 23.4 29.2 21', 2, 'st sb2')}${leaf([18.6, 27], [12.2, 22.2], 3.4, { rib: false, cls: 'so lf1' })}${leaf([29.2, 21], [35.8, 16.6], 3.4, { rib: false, cls: 'so lf2' })}${aBall(24.3, 15.6, 2.6, 'co bd')}</g><path class="so soil" d="M4 42.6C9 38.3 16 36.3 24 36.3C32 36.3 39 38.3 44 42.6L44 44.6L4 44.6Z"/>` },
  { id: 'bg', name: '后台任务', when: '长的活放到后台', line: '整本书的概念研究，在后台……', dur: '2.4 秒',
    g: `<circle class="st trk" cx="24" cy="24" r="17" stroke-width="2" pathLength="1"/><circle class="st arc" cx="24" cy="24" r="17" stroke-width="3" pathLength="1"/>${aSt('M24 32L24 22', 2.4)}${lens(24, 25, 17.6, 19.6, 3)}${lens(24, 22.6, 30.4, 17.6, 3)}<g class="head">${aBall(24, 7, 2.8)}</g>` },
  { id: 'word', name: '改 Word', when: '出修订预览，等你点头', line: '修订预览好了，等你看……', dur: '1.6 秒',
    g: `<path class="so" fill-rule="evenodd" d="M10 5L30 5L38 13L38 43L10 43ZM14.6 15L33.4 15L33.4 17.2L14.6 17.2ZM14.6 21.4L33.4 21.4L33.4 23.6L14.6 23.6ZM14.6 34.2L26 34.2L26 36.4L14.6 36.4Z"/>${aSt('M13 28.6L35 28.6', 2.4, 'st strike')}<rect class="co caret" x="27.4" y="31.6" width="2.2" height="7.6" rx="0.6"/>` },
  { id: 'done', name: '完成', when: '交付卡交出来了', line: '好了：概念卡在下面', dur: '2.4 秒',
    g: `<g class="bloom">${aPetals(8, 12.5, 3, 7)}</g>${aBall(24, 24, 4.4, 'co core')}` },
];

/** 一个 Agent 图标的 <svg>。cls 加在 pith-glyph pith-agent pith-agent--<id> 后面（例如 once、is-frame）。 */
export const agentIcon = (id, cls = '') => svg48(AGENTS.find((a) => a.id === id).g, `pith-agent pith-agent--${id}${cls ? ' ' + cls : ''}`);

// ---------- 头像：植物印章（1.6.2：一笔画 + 一颗珊瑚点，留粗环） ----------
// 一枚圆印（实心的粗环，1.6.0 起没变），印里一株植物，代表这个角色或子代理做什么。角色用第二色（.pith-avatar），珊瑚色恰好一颗。
// 画法（站主 2026-12-05 定）：印里的植物是「一笔画」：一条 .st 线（pathLength=1，悬停时重写一遍），所有部分都在同一个 <path> 里；
// 叶、刺、花瓣是从主笔上长出来的分支（M 跳回主笔上的一点再画，接头是圆头叠在线上，看不出断），叶是一个闭合的小环。
// 主体在环里视觉居中（av() 的 dx、dy 只管挪位置）；20px 也要分得开，先看剪影；叶与叶之间留空，不叠。
const SEAL = ring(24, 24, 22.6, 19.2);
const AW = 2.8; // 印里那一笔的粗细（48 格）
let O = [0, 0], S = 1; // 当前这一枚的平移和缩放（绕印心），av() 设；缩放只给没有圆弧（A）的用
const pt = (p) => P(24 + (p[0] - 24) * S + O[0], 24 + (p[1] - 24) * S + O[1]);
const pol = (deg, r, c = [0, 0]) => { const a = (deg * Math.PI) / 180; return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]; };
const mv = (p) => `M${pt(p)}`;
const to = (...ps) => ps.map((p) => `L${pt(p)}`).join('');
const cu = (c1, c2, p) => `C${pt(c1)} ${pt(c2)} ${pt(p)}`;
const qu = (c, p) => `Q${pt(c)} ${pt(p)}`;
const poly = (ps) => mv(ps[0]) + to(...ps.slice(1));
/** 叶：从 base 朝 deg 方向长 len、最宽约 w 的闭合小环，一笔画回 base。 */
const sprig = (base, deg, len, w, bulge = 0.36) => {
  const u = pol(deg, 1), n = [-u[1], u[0]], k = w * 0.8;
  const at = (t, o) => [base[0] + u[0] * len * t + n[0] * o, base[1] + u[1] * len * t + n[1] * o];
  return `${mv(base)}${cu(at(bulge, k), at(0.86, k * 0.62), at(1, 0))}${cu(at(0.86, -k * 0.62), at(bulge, -k), base)}`;
};
/** 二次曲线上第 t 处的点和单位切线。 */
const qat = (a, c, b, t) => { const u = 1 - t, p = [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]];
  const d = [2 * u * (c[0] - a[0]) + 2 * t * (b[0] - c[0]), 2 * u * (c[1] - a[1]) + 2 * t * (b[1] - c[1])], l = Math.hypot(...d); return [p, [d[0] / l, d[1] / l]]; };
/** 对数螺线上的点：从角度 a0（度）转 sweep 度，半径从 r0 收到 r1。 */
const spiral = (c, a0, sweep, r0, r1, n = 64) => { const k = Math.log(r0 / r1) / sweep;
  return Array.from({ length: n + 1 }, (_, i) => { const s = (sweep * i) / n; return pol(a0 + s, r0 * Math.exp(-k * s), c); }); };
const dot = (p, r) => `<circle class="co" cx="${n1(24 + (p[0] - 24) * S + O[0])}" cy="${n1(24 + (p[1] - 24) * S + O[1])}" r="${r}"/>`;
/** 一枚头像：粗环 + 一笔（d）+ 一颗珊瑚点（co = [点, 半径]）。dx、dy 把印里的植物整个挪到视觉中心，s 绕印心缩放（笔粗和点不变）。 */
const av = (dx, dy, f, s = 1) => { O = [dx, dy]; S = s; const [d, co] = f(); const g = `<g class="t">${SEAL}${st(d, AW)}${dot(...co)}</g>`; O = [0, 0]; S = 1; return g; };

// Picky：Logo 的蕨芽，茎往上长、顶上卷一圈半，卷尾一颗果
const PICKY = av(-0.6, -1.2, () => { const c = [26.6, 19.4], r0 = 8.6, s = spiral(c, 180, 330, r0, 2.9);
  return [poly([[c[0] - r0, 37.4], ...s]), [s[s.length - 1], 2.5]]; });

// 伴读：两片子叶摊开像一本翻开的书，中间一颗芽
const COMPANION = av(0, -2.6, () => [`${mv([24, 36])}${to([24, 27.6])}${sprig([24, 27.6], -160, 13.4, 8.6, 0.4)}${sprig([24, 27.6], -20, 13.4, 8.6, 0.4)}`, [[24, 18.6], 2.8]]);

// 审稿人：带刺的悬钩子枝（唱反调），枝头一颗蔷薇果
const REVIEWER = av(0.7, -0.5, () => { const A = [16.4, 37.6], C = [17.6, 22], B = [29.2, 14.2];
  const thorn = (t, s) => { const [p, u] = qat(A, C, B, t), n = [-u[1] * s, u[0] * s]; return mv(p) + to([p[0] + n[0] * 3.9 - u[0] * 2.2, p[1] + n[1] * 3.9 - u[1] * 2.2]); };
  return [`${mv(A)}${qu(C, B)}${thorn(0.2, 1)}${thorn(0.4, -1)}${thorn(0.6, 1)}${thorn(0.8, -1)}`, [[30.9, 13.1], 3]]; });

// 编辑：剪平的造型树（守着文风），树干穿上两层剪平的树冠，顶上一颗芽
const box = (bc, w, h, r) => { const [x, y] = bc, L = x - w / 2, R = x + w / 2, T = y - h;
  return `${mv(bc)}L${pt([R - r, y])}Q${pt([R, y])} ${pt([R, y - r])}L${pt([R, T + r])}Q${pt([R, T])} ${pt([R - r, T])}L${pt([L + r, T])}Q${pt([L, T])} ${pt([L, T + r])}L${pt([L, y - r])}Q${pt([L, y])} ${pt([L + r, y])}Z`; };
const EDITOR = av(0, 1.2, () => [`${mv([24, 36.4])}${to([24, 30])}${box([24, 30], 17.6, 6.8, 2.4)}${mv([24, 23.2])}${to([24, 21.2])}${box([24, 21.2], 10.8, 6.2, 2.2)}${mv([24, 15])}${to([24, 12.6])}`, [[24, 10.2], 2.5]]);

// 编码：一株苗下面的根系（在项目里搭东西）：地面一道线，下面的根分叉
const CODING = av(0, 0, () => [`${mv([24, 14.8])}${to([24, 37])}${mv([24, 22])}${to([12.4, 22])}${mv([24, 22])}${to([35.6, 22])}${mv([24, 26.6])}${qu([18, 27.6], [15, 33.6])}${mv([24, 30])}${qu([29.6, 30.8], [32.4, 35.8])}${sprig([24, 18], -28, 8.2, 5.4)}`, [[24, 11.8], 2.6]]);

// 查：罂粟的蒴果，像一面放大镜（查知识库、文献库），顶上一圈柱头，果里一颗种子
const LOOK = av(-0.9, 2.1, () => { const c = [26.2, 21], r = 8, h = pol(135, r, c), o = pol(-45, r, c), top = [c[0], c[1] - r];
  return [`${mv([15.6, 34.8])}${to(h)}A${r} ${r} 0 1 1 ${pt(o)}A${r} ${r} 0 1 1 ${pt(h)}${mv(top)}${to(pol(-90, 4, top))}${mv(top)}${to(pol(-140, 4, top))}${mv(top)}${to(pol(-40, 4, top))}`, [c, 2.9]]; });

// 搜：蒲公英，一颗种子从缺口飞出去（联网搜索）
const SEEK = av(1.1, -0.5, () => { const c = [22, 20.4];
  return [`${mv([25.2, 38])}${qu([25, 27.6], c)}${[180, -135, -90, 0, 45, 135].map((a) => mv(c) + to(pol(a, 8.4, c))).join('')}`, [[31, 12.2], 2.6]]; });

// 读：完全展开的蕨叶（读全文），羽片一对对往上收短，顶上一颗芽
const READ = av(0, 0, () => { const A = [24, 38.4], C = [23.2, 26], B = [24.2, 13.4];
  const pin = (t, s, len) => { const [p] = qat(A, C, B, t), q = [p[0] + s * len * 0.84, p[1] - len * 0.54], m = [p[0] + s * len * 0.5, p[1] - len * 0.12]; return mv(p) + qu(m, q); };
  return [`${mv(A)}${qu(C, B)}${[[0.24, 9.4], [0.46, 8], [0.66, 6.4], [0.84, 4.4]].map(([t, l]) => pin(t, -1, l) + pin(t, 1, l)).join('')}`, [[24.3, 10.6], 2.6]]; });

// 审：蓟（审工作），茎上一对叶、鼓起来的总苞，顶上一簇刺毛，花心一颗
const CHECK = av(0, -0.9, () => [`${mv([24, 38.2])}${to([24, 27.4])}C${pt([19.4, 27.4])} ${pt([17.6, 22.6])} ${pt([19.4, 19])}L${pt([28.6, 19])}C${pt([30.4, 22.6])} ${pt([28.6, 27.4])} ${pt([24, 27.4])}${mv([19.4, 19])}${to([14.8, 14.2])}${mv([21, 19])}${to([18.6, 11.6])}${mv([28.6, 19])}${to([33.2, 14.2])}${mv([27, 19])}${to([29.4, 11.6])}${sprig([24, 33.6], -152, 9, 4.6)}${sprig([24, 33.6], -28, 9, 4.6)}`, [[24, 12.6], 2.5]]);

// 工：靠墙整枝的果树（在文件里干活）：主干两层横枝，枝头往上，顶上一颗芽
const arm = (y, x, top, r = 2.4) => { const s = Math.sign(x - 24); return `${mv([24, y])}${to([x - s * r, y])}${qu([x, y], [x, y - r])}${to([x, top])}`; };
const WORK = av(0, -0.4, () => [`${mv([24, 38.4])}${to([24, 14.4])}${arm(32, 12.2, 23.6)}${arm(32, 35.8, 23.6)}${arm(22.4, 18.4, 15)}${arm(22.4, 29.6, 15)}`, [[24, 11.6], 2.7]]);

// ---- 给自建的角色挑的八枚 ----
const ACORN = av(0, 1, () => [`${mv([14.4, 22.4])}${cu([14.4, 16.6], [18.8, 14], [24, 14])}${cu([29.2, 14], [33.6, 16.6], [33.6, 22.4])}${to([14.4, 22.4])}${mv([16.6, 22.4])}${cu([16.6, 30], [20, 35.2], [24, 37.4])}${cu([28, 35.2], [31.4, 30], [31.4, 22.4])}${mv([24, 14])}${qu([24.2, 11.6], [25.8, 10.4])}`, [[27, 9.6], 2.4]], 0.94);

const GINKGO = av(0, -1, () => { const b = [24, 27.4], g = (a, r) => pol(a, r, b), A = [24.4, 38.6], C = [23, 33], [k] = qat(A, C, b, 0.34);
  return [`${mv(A)}${qu(C, b)}${to(g(-155, 14))}${cu(g(-140, 17.6), g(-106, 18), g(-95, 15.8))}${to(g(-90, 10.6))}${to(g(-85, 15.8))}${cu(g(-74, 18), g(-40, 17.6), g(-25, 14))}${to(b)}${mv(k)}${qu([28.4, 34.4], [30.6, 31.8])}`, [[31.8, 30.4], 2.6]]; });

const LOTUS = av(0, 0.8, () => { const b = [24, 32.4];
  return [`${mv(b)}${to([12.2, 32.4])}${mv(b)}${to([35.8, 32.4])}${mv(b)}${cu([17.6, 32.4], [13.2, 27.6], [13, 19.6])}${cu([16.4, 20.2], [18.6, 21.4], [19.8, 23.2])}${cu([20.2, 19.6], [21.8, 16.6], [24, 14])}${cu([26.2, 16.6], [27.8, 19.6], [28.2, 23.2])}${cu([29.4, 21.4], [31.6, 20.2], [35, 19.6])}${cu([34.8, 27.6], [30.4, 32.4], b)}`, [[24, 26.4], 2.5]]; });

const BAMBOO = av(-5.2, 0.6, () => { const A = [22, 21], C = [26.4, 19.6], B = [29.4, 15.4], [k] = qat(A, C, B, 0.5); return [`${mv([22, 38])}${to([22, 13])}${mv([22, 30])}${to([19, 30])}${mv([22, 30])}${to([25, 30])}${mv([22, 21])}${to([19, 21])}${mv([22, 21])}${qu(C, B)}${sprig(B, 14, 10.4, 4.6)}${sprig(k, 66, 10, 4.6)}`, [[22, 10.4], 2.6]]; }, 0.94);

const PINECONE = av(0, 0, () => { const y0 = 15.6, y1 = 37.6, half = (y) => { const t = (y - y0) / (y1 - y0); return 7.2 * Math.sin(Math.PI * Math.pow(t, 0.72)) + 0.2; };
  const ys = Array.from({ length: 25 }, (_, i) => y0 + ((y1 - y0) * i) / 24), L = ys.map((y) => [24 - half(y), y]), R = ys.map((y) => [24 + half(y), y]).reverse();
  const chev = (y) => `${mv([24 - half(y), y])}${to([24, y + 3.2], [24 + half(y), y])}`;
  return [`${mv([15.6, 12.6])}${qu([19.8, 10.6], [24, 12.4])}${qu([27.4, 11], [30, 11.4])}${mv([24, 12.4])}${to([24, y0])}${poly([...L, ...R])}${chev(21.6)}${chev(27.8)}`, [[31.6, 12], 2.5]]; });

const heart = (c, a, len) => { const u = pol(a, 1), n = [-u[1], u[0]], at = (x, y) => [c[0] + u[0] * x + n[0] * y, c[1] + u[1] * x + n[1] * y];
  return `${mv(c)}${cu(at(1.6, 6), at(9.8, 7.4), at(len * 0.76, 0))}${cu(at(9.8, -7.4), at(1.6, -6), c)}`; };
const CLOVER = av(0, -2, () => { const c = [24, 21.6];
  return [`${mv([26.6, 38.6])}${qu([22.6, 31], c)}${heart(c, -90, 10.4)}${heart(c, 30, 10.4)}${heart(c, 150, 10.4)}`, [c, 2.8]]; });

const MOSS = av(0, 1.1, () => [`${mv([11, 36])}${cu([11, 31.8], [14, 29.8], [16.8, 31.2])}${cu([18, 28.2], [22, 27.6], [24, 29.6])}${cu([26, 27.6], [30, 28.2], [31.2, 31.2])}${cu([34, 29.8], [37, 31.8], [37, 36])}Z${mv([24, 29.6])}${qu([23.4, 21], [24.2, 13.6])}${mv([16.8, 31.2])}${qu([14.4, 24], [16.8, 19.4])}${qu([18.4, 17.6], [19.6, 19.6])}${mv([31.2, 31.2])}${qu([33.4, 25.4], [31.4, 21.6])}${qu([30, 19.6], [28.6, 21.4])}`, [[24.2, 11], 2.6]], 0.84);

const SUNFLOWER = av(0, 0.4, () => { const c = [24, 18.6], r = 5.4, b = [c[0], c[1] + r], A = [24.4, 38.6], C = [26.2, 30.6], [k] = qat(A, C, b, 0.32);
  return [`${mv(A)}${qu(C, b)}A${r} ${r} 0 1 1 ${pt([c[0], c[1] - r])}A${r} ${r} 0 1 1 ${pt(b)}${[-90, -50, -10, 30, 150, 190, 230].map((a) => mv(pol(a, r, c)) + to(pol(a, 10, c))).join('')}${sprig(k, -34, 9.4, 5.4)}`, [c, 2.6]]; });

/** 头像：十八枚植物印章。前五个是内置角色，接着五个是子代理，最后八个给自建的角色挑。title 是短名，plant 说印里是什么。 */
export const AVATARS = [
  { id: 'picky', title: 'Picky', plant: '蕨芽：茎往上长、顶上卷一圈半（Logo 那一卷），卷尾一颗果：挑剔、追出处', g: PICKY },
  { id: 'companion', title: '伴读', plant: '两片子叶从茎顶摊开，像翻开的书，中间一颗芽', g: COMPANION },
  { id: 'reviewer', title: '审稿人', plant: '一根悬钩子枝，两边交替长刺，枝头一颗蔷薇果：唱反调', g: REVIEWER },
  { id: 'editor', title: '编辑', plant: '造型树：树干穿上两层剪平的树冠，顶上一颗芽：守着文风', g: EDITOR },
  { id: 'coding', title: '编码', plant: '地面一道线，上面一株苗，下面的根分叉：在项目里搭东西', g: CODING },
  { id: 'look', title: '查', plant: '罂粟的蒴果像一面放大镜，顶上一圈柱头，果里一颗种子：查知识库和文献库', g: LOOK },
  { id: 'seek', title: '搜', plant: '蒲公英的绒球，一颗种子从缺口飞出去：联网搜索', g: SEEK },
  { id: 'read', title: '读', plant: '完全展开的蕨叶，羽片一对对往上收短，顶上一颗芽：读全文', g: READ },
  { id: 'check', title: '审', plant: '蓟：茎上一对叶、鼓起来的总苞，顶上一簇刺毛，花心一颗：审工作', g: CHECK },
  { id: 'work', title: '工', plant: '靠墙整枝的果树：主干两层横枝，枝头往上，顶上一颗芽：在文件里干活', g: WORK },
  { id: 'acorn', title: '橡果', plant: '橡果：壳斗、果和一截果柄，柄头一颗芽', g: ACORN },
  { id: 'ginkgo', title: '银杏', plant: '一片带缺口的银杏叶，叶柄上挂一颗白果', g: GINKGO },
  { id: 'lotus', title: '莲', plant: '水面上的莲：一笔勾出三瓣的花形，花里一颗莲蓬', g: LOTUS },
  { id: 'bamboo', title: '竹', plant: '一竿竹，两个竹节，一根小枝两片竹叶，竿头一颗笋芽', g: BAMBOO },
  { id: 'pinecone', title: '松果', plant: '挂在枝上的松果，两道鳞片，枝头一颗芽', g: PINECONE },
  { id: 'clover', title: '三叶草', plant: '三片心形的小叶，叶心一颗', g: CLOVER },
  { id: 'moss', title: '苔', plant: '一垫苔藓，三根孢蒴柄，中间那根顶上一颗', g: MOSS },
  { id: 'sunflower', title: '向日葵', plant: '向日葵：花盘一圈舌瓣，茎上一片叶，花心一颗', g: SUNFLOWER },
];
/** 一枚头像的 <svg>。cls 加在 pith-glyph pith-avatar pith-avatar--<id> 后面。 */
export const avatar = (id, cls = '') => svg48(AVATARS.find((a) => a.id === id).g, `pith-avatar pith-avatar--${id}${cls ? ' ' + cls : ''}`);

// ---------- 插件（1.7.0，设置 › 插件）：Pith 自带的十个，一个插件一枚 ----------
// 画法和界面图标一样：48 格，实心的铅字（.so，粗笔约 5）和细线（.st，2.2）一粗一细，每枚一处珊瑚色（.co）；悬停照 hover 的上墨（细线重写、实心压一下、珊瑚最后抵达）。
// 每枚押一个特征，20px 先靠剪影分开：基础是四块铅字、知识库是一片带脉的大叶、文献库是两本平放的书夹着叶书签、联网是一个球加右上一颗点、
// 项目是文件夹上的命令提示、PDF 是叠着的两页、文件是一卷书轴、Word 是粗细相间的 W 加句点、表格是带表头的格子、调查是一颗问分三路汇进一页报告、排版是一页方纸带四角裁切线。
// 联网、调查 1.9.0 重画（站主 2026-12-07 从各三个方向里挑的），有自己的悬停（motion/hover/hover.css）。
/** 一串点 → 闭合的多边形 d（先绕 c 转 deg 度）。 */
const shape = (pts, deg = 0, c = [24, 24]) => 'M' + pts.map((p) => P(...rot(p, c, deg))).join('L') + 'Z';
const W_THICK = (x0, x1) => `M${x0} 9L${n1(x0 + 5.4)} 9L${n1(x1 + 2.4)} 38.6L${n1(x1 - 2.2)} 38.6Z`;
export const PLUGIN = {
  // 基础（计算、问你、交付卡、任务清单、派子代理）：一盘四块铅字，第四块是一颗珊瑚色的种子
  basic: `<g class="t">${rect(7.5, 7.5, 14.2, 14.2, 2)}${rect(26.3, 7.5, 14.2, 14.2, 2)}${rect(7.5, 26.3, 14.2, 14.2, 2)}${ball(33.4, 33.4, 6.4)}</g>`,
  // 知识库：一片带叶脉的大叶，叶柄一根细线，叶柄上一颗珊瑚色的芽
  // 1.8.0：悬停时茎先长到叶柄，叶脉（那道白缝）再从叶柄往叶尖拉开：缝上先盖一块同色的「塞子」（.vp，平时 opacity 0，单独打开看不见），动画里它往叶尖缩没
  kb: `<g class="t">${st('M7 43C9.6 40.6 11.6 38.8 13.6 36.4', 2.4).replace('class="st"', 'class="st stem"')}<g class="lf" ${org([13.2, 36.8])}>${leaf([13.2, 36.8], [40.6, 7.4], 8.2)}${veinPlug([13.2, 36.8], [40.6, 7.4], 8.2)}</g>${ball(9.2, 32, 3.2)}</g>`,
  // 文献库：两本平放、错开的书（书口一道细缝），上面那本夹着一片珊瑚色的叶书签
  library: `<g class="t">${leaf([30.4, 22], [35.6, 7.6], 2.8, { rib: false, cls: 'co' })}<path class="so" fill-rule="evenodd" d="M11 21.4L39 21.4L39 30.2L11 30.2ZM34.6 24.8L36.8 24.8L36.8 26.8L34.6 26.8Z"/><path class="so" fill-rule="evenodd" d="M6.5 32L37.5 32L37.5 41L6.5 41ZM9 35.4L11.2 35.4L11.2 37.6L9 37.6Z"/>${st('M4.5 43.6L43.5 43.6')}</g>`,
  // 联网（1.9.0 重画）：实心的球，一道经线、一道赤道是细缝，右上一颗珊瑚色的点（连上了）；.rp 是悬停时漾开的那一圈，平时看不见
  web: `<g class="t"><path class="so gb" fill-rule="evenodd" d="M22 9.6A15.4 15.4 0 1 1 22 40.4A15.4 15.4 0 1 1 22 9.6ZM6.9 23.9L37.1 23.9L37.1 26.1L6.9 26.1ZM20.9 9.9L23.1 9.9C27.4 14.6 27.4 35.4 23.1 40.1L20.9 40.1C16.6 35.4 16.6 14.6 20.9 9.9Z"/>${ball(39.2, 9.4, 3.6)}<circle class="rp" cx="39.2" cy="9.4" r="3.6" fill="none" stroke="currentColor" stroke-width="1.4" opacity="0"/></g>`,
  // 项目（读写文件、跑命令、交接）：实心的文件夹，夹面上镂出一个 >，后面一道珊瑚色的光标
  project: `<g class="t"><path class="so" fill-rule="evenodd" d="M5.5 11.6C5.5 10.2 6.6 9 8 9L17.6 9L21.6 13.4L40 13.4C41.4 13.4 42.5 14.6 42.5 16L42.5 37.4C42.5 38.8 41.4 40 40 40L8 40C6.6 40 5.5 38.8 5.5 37.4ZM12.2 22.4L14.8 20.2L22.4 26.6L14.8 33L12.2 30.8L17.2 26.6Z"/>${rect(24.6, 31.2, 10.4, 3.4, 0.6, 'co')}</g>`,
  // PDF：叠着的两页，后面那页只露出上沿和右沿（一道细线），前面那页三行字是细缝，页脚一颗珊瑚色的页码
  pdf: `<g class="t">${st('M16 6.4L37.2 6.4C38.8 6.4 40 7.6 40 9.2L40 34')}<path class="so" fill-rule="evenodd" d="M8 13.6C8 12.4 9 11.4 10.2 11.4L31.8 11.4C33 11.4 34 12.4 34 13.6L34 40.4C34 41.6 33 42.6 31.8 42.6L10.2 42.6C9 42.6 8 41.6 8 40.4ZM12.6 17.4L29.4 17.4L29.4 19.6L12.6 19.6ZM12.6 23L29.4 23L29.4 25.2L12.6 25.2ZM12.6 28.6L24.4 28.6L24.4 30.8L12.6 30.8Z"/>${ball(21, 36.4, 2.6)}</g>`,
  // 文件（txt、Markdown、EPUB、字幕）：一卷书轴，上下两根实心的轴，中间的纸是细线（两边和三行字），上轴一头一颗珊瑚色的轴头
  files: `<g class="t">${rect(9.5, 6.5, 29, 6, 3)}${rect(9.5, 35.5, 29, 6, 3)}${st('M12.6 12.5L12.6 35.5M35.4 12.5L35.4 35.5M17.4 19.4L30.6 19.4M17.4 24L30.6 24M17.4 28.6L26 28.6')}${ball(41.4, 9.5, 2.9)}</g>`,
  // Word：铅字的 W，往下的两笔粗、往上的两笔细，后面一颗珊瑚色的句点
  word: `<g class="t"><path class="so" d="${W_THICK(4.2, 12.6)}"/><path class="so" d="${W_THICK(19.4, 27.8)}"/>${st('M13 38L20.4 10.4M28.2 38L35.6 10.4', 2.4)}${ball(41.2, 36.2, 3)}</g>`,
  // 表格：粗框、实心的表头，里面的格线是细线，一格是珊瑚色（选中的那格）
  excel: `<g class="t"><path class="so" fill-rule="evenodd" d="M6.5 9.5L41.5 9.5L41.5 39.5L6.5 39.5ZM9.9 17.4L9.9 36.1L38.1 36.1L38.1 17.4Z"/>${st('M19 17.4L19 36.1M29 17.4L29 36.1M9.9 26.6L38.1 26.6')}${rect(20.6, 28.2, 6.8, 6.4, 0.6, 'co')}</g>`,
  // 排版（3.3.0 加，照学校规范排版）：一页方的实心纸，标题一道短缝居中、正文首行缩进，四角印刷的裁切线是细线，右上那一角换成一颗珊瑚色
  format: `<g class="t"><path class="so" fill-rule="evenodd" d="M11.4 8.6L36.6 8.6C38 8.6 39 9.6 39 11L39 37C39 38.4 38 39.4 36.6 39.4L11.4 39.4C10 39.4 9 38.4 9 37L9 11C9 9.6 10 8.6 11.4 8.6ZM18.6 14.6L29.4 14.6L29.4 16.8L18.6 16.8ZM17.6 21.4L33.6 21.4L33.6 23.6L17.6 23.6ZM14.4 26.8L33.6 26.8L33.6 29L14.4 29ZM14.4 32.2L27.4 32.2L27.4 34.4L14.4 34.4Z"/>${st('M3.4 8.6L6 8.6M9 3.2L9 5.6M3.4 39.4L6 39.4M9 44.8L9 42.4M44.6 39.4L42 39.4M39 44.8L39 42.4')}${ball(41.4, 6.2, 3)}</g>`,
  // 调查（深度调研，1.9.0 重画）：左边一颗珊瑚色的问，分三路细线出去（.f1 .f2 .f3），都落进右边一页实心的报告（.pg，页上三道字缝）
  research: `<g class="t">${st('M12.6 24C19 24 20.6 13.2 29 13.2').replace('class="st"', 'class="st f1"')}${st('M12.6 24L29 24').replace('class="st"', 'class="st f2"')}${st('M12.6 24C19 24 20.6 34.8 29 34.8').replace('class="st"', 'class="st f3"')}<path class="so pg" fill-rule="evenodd" d="M29 8.6L39.6 8.6C40.9 8.6 42 9.7 42 11L42 37C42 38.3 40.9 39.4 39.6 39.4L29 39.4ZM32.2 16.4L38.8 16.4L38.8 18.4L32.2 18.4ZM32.2 23L38.8 23L38.8 25L32.2 25ZM32.2 29.6L36.4 29.6L36.4 31.6L32.2 31.6Z"/>${ball(9.2, 24, 3.8)}</g>`,
};

// ---------- 通用图标（1.7.0）：给站主自己写的技能挑的十六枚 ----------
// 同一套画法；和界面、记录里已有的分开（搜索已经是放大镜里一颗种子，这里的放大镜镜里是一片叶；地球和联网、网页快照撞了，换成指南针）。
const pencil = (() => { const a = -45; return `<path class="so" d="${shape([[15.6, 20.8], [35.4, 20.8], [35.4, 27.2], [15.6, 27.2]], a)}"/><path class="co" d="${shape([[37, 20.8], [40.6, 20.8], [41.6, 21.8], [41.6, 26.2], [40.6, 27.2], [37, 27.2]], a)}"/><path class="st" pathLength="1" stroke-width="2.2" d="M${P(...rot([15.6, 20.8], [24, 24], a))}L${P(...rot([7.4, 24], [24, 24], a))}L${P(...rot([15.6, 27.2], [24, 24], a))}"/><path class="so" d="${shape([[7, 24], [10.4, 22.5], [10.4, 25.5]], a)}"/>`; })();
const rulerG = (() => { const a = -38, ticks = [10.5, 15, 19.5, 24, 28.5, 33]; const cut = ticks.map((x, i) => { const h = i % 2 ? 3.2 : 5.4; return shape([[x - 0.75, 18.6], [x + 0.75, 18.6], [x + 0.75, 18.6 + h], [x - 0.75, 18.6 + h]], a).replace(/Z$/, 'Z'); }).join('');
  return `<path class="so" fill-rule="evenodd" d="${shape([[5, 18.6], [43, 18.6], [43, 29.4], [5, 29.4]], a)}${cut}"/>${ball(...rot([38.6, 25], [24, 24], a).map(n1), 2.2)}`; })();
export const SKILL = {
  // 放大镜：镜在右上、柄朝左下，镜里一片细线的叶（看清一片叶的脉），柄尾一颗珊瑚色
  lens: `<g class="t">${ring(28.6, 19.4, 13, 9.4)}<path class="so" d="M18.6 27.4L21.4 30.2L11.2 40.4C10.4 41.2 9.2 41.2 8.4 40.4L8.2 40.2C7.4 39.4 7.4 38.2 8.2 37.4Z"/>${st('M23.4 24.6C23.6 18.6 27.6 14.8 33.6 14.6C33.4 20.4 29.4 24.4 23.4 24.6ZM23.4 24.6L29.6 18.4')}${ball(7.4, 41.2, 2.6)}</g>`,
  // 天平：实心的立柱和底座，横梁和两根吊绳是细线，两只实心的秤盘，顶上一颗珊瑚色的支点
  scale: `<g class="t">${rect(21.6, 12, 4.8, 25.4, 0.6)}${rect(13, 37.4, 22, 4.4, 1.2)}${st('M6.5 13.6L41.5 13.6M8.4 13.6L4.6 26.4M8.4 13.6L12.2 26.4M39.6 13.6L35.8 26.4M39.6 13.6L43.4 26.4')}<path class="so" d="M3 26.4L13.8 26.4C13.8 29.8 11.4 31.8 8.4 31.8C5.4 31.8 3 29.8 3 26.4Z"/><path class="so" d="M34.2 26.4L45 26.4C45 29.8 42.6 31.8 39.6 31.8C36.6 31.8 34.2 29.8 34.2 26.4Z"/>${ball(24, 9.6, 3.2)}</g>`,
  // 笔：一支斜放的铅笔，笔杆实心，削开的木头是细线，笔尖一点实心，尾巴的橡皮是珊瑚色
  pen: `<g class="t">${pencil}</g>`,
  // 图表：实心的 L 形坐标轴，一条细线折线往上走，到头一颗珊瑚色
  chart: `<g class="t"><path class="so" d="M7 7.6C7 6.6 7.8 5.8 8.8 5.8L9.6 5.8C10.6 5.8 11.4 6.6 11.4 7.6L11.4 36.6L40.4 36.6C41.4 36.6 42.2 37.4 42.2 38.4L42.2 39.2C42.2 40.2 41.4 41 40.4 41L8.8 41C7.8 41 7 40.2 7 39.2Z"/>${st('M15.4 30.6L21.6 22.8L27.4 27L35.2 15.4', 2.4)}${ball(37, 12.8, 3.4)}</g>`,
  // 书签：一条实心的缎带，下面剪成燕尾，上面一颗珊瑚色的孔
  bookmark: `<g class="t"><path class="so" d="M13 7.6C13 6.2 14.2 5 15.6 5L32.4 5C33.8 5 35 6.2 35 7.6L35 43L24 34.4L13 43Z"/>${ball(24, 14.4, 3.4)}</g>`,
  // 灯泡：实心的玻璃壳（镂空），两道螺口，壳里一根细线的灯丝，灯丝顶上一颗珊瑚色
  bulb: `<g class="t"><path class="so" fill-rule="evenodd" d="M17.4 32.4C17.4 28.6 10.6 25.8 10.6 18.6A13.4 13.4 0 1 1 37.4 18.6C37.4 25.8 30.6 28.6 30.6 32.4ZM20.8 29.2L27.2 29.2C27.8 26.4 33.8 23.8 33.8 18.6A9.8 9.8 0 1 0 14.2 18.6C14.2 23.8 20.2 26.4 20.8 29.2Z"/>${rect(17.6, 34.2, 12.8, 3, 1.2)}${rect(19.2, 38.8, 9.6, 3, 1.2)}${st('M21.2 28.4L21.2 22.6L24 19.4L26.8 22.6L26.8 28.4')}${ball(24, 16.2, 2.6)}</g>`,
  // 对话：后面一个细线的气泡，前面一个实心的气泡压着它，细线的那个里一颗珊瑚色
  talk: `<g class="t">${st('M21 7L38.6 7C40.8 7 42.6 8.8 42.6 11L42.6 21C42.6 23.2 40.8 25 38.6 25L38 25L39.4 30.6L33 25L31.6 25')}<path class="so" d="M9.4 16.2L27.2 16.2C29.4 16.2 31.2 18 31.2 20.2L31.2 32C31.2 34.2 29.4 36 27.2 36L16.6 36L9 42L10 36L9.4 36C7.2 36 5.4 34.2 5.4 32L5.4 20.2C5.4 18 7.2 16.2 9.4 16.2Z"/>${ball(35.4, 13.6, 2.6)}</g>`,
  // 清单：三行，每行前面一块实心的方，第一块是珊瑚色（做完了），字是细线、一行比一行短
  list: `<g class="t">${rect(6.5, 8.6, 7.2, 7.2, 1.4, 'co')}${rect(6.5, 20.4, 7.2, 7.2, 1.4)}${rect(6.5, 32.2, 7.2, 7.2, 1.4)}${st('M19.4 12.2L41.4 12.2M19.4 24L37.4 24M19.4 35.8L32.4 35.8')}</g>`,
  // 时钟：实心的圈，十二、三、六、九点各一块小刻度，两根细线的针，钟心一颗珊瑚色
  clock: `<g class="t">${ring(24, 24, 18.4, 14.6)}${rect(22.9, 11.2, 2.2, 3.6, 0.4)}${rect(22.9, 33.2, 2.2, 3.6, 0.4)}${rect(11.2, 22.9, 3.6, 2.2, 0.4)}${rect(33.2, 22.9, 3.6, 2.2, 0.4)}${st('M24 24L24 15.4M24 24L30.4 28.2', 2.4)}${ball(24, 24, 2.8)}</g>`,
  // 地图：折成三折，两边两折实心、中间那折是细线，中间一颗珊瑚色的图钉
  map: `<g class="t"><path class="so" d="M5.5 11.6L17 7.4L17 37L5.5 41.2Z"/>${st('M18.8 7.4L29.2 11.6L29.2 41.2L18.8 37')}<path class="so" d="M31 11.6L42.5 7.4L42.5 37L31 41.2Z"/>${ball(24, 22, 3.4)}</g>`,
  // 尺：斜放的一把实心的尺，上沿镂出长短相间的刻度，一头一颗珊瑚色的挂孔
  ruler: `<g class="t">${rulerG}</g>`,
  // 剪刀：两只实心的环当把手，两片刃是两片叶（交叉成 X），交叉处一颗珊瑚色的轴钉
  scissors: `<g class="t">${ring(14.2, 35.4, 7, 3.8)}${ring(33.8, 35.4, 7, 3.8)}${leaf([18.4, 30], [33.4, 5], 3.2, { rib: false })}${leaf([29.6, 30], [14.6, 5], 3.2, { rib: false })}${ball(24, 20.6, 2.6)}</g>`,
  // 信封：实心的信封，封口的 V 是一道细缝，V 尖上一颗珊瑚色的火漆
  mail: `<g class="t"><path class="so" fill-rule="evenodd" d="M8 10.6L40 10.6C41.4 10.6 42.6 11.8 42.6 13.2L42.6 35.4C42.6 36.8 41.4 38 40 38L8 38C6.6 38 5.4 36.8 5.4 35.4L5.4 13.2C5.4 11.8 6.6 10.6 8 10.6ZM8.2 14.2L9.6 12.4L24 23.4L38.4 12.4L39.8 14.2L24 26.2Z"/>${ball(24, 26, 3.6)}</g>`,
  // 指南针：实心的圈，四个方位一道细刻度，一根斜指的菱形针，指北的那一半是珊瑚色
  compass: `<g class="t">${ring(24, 24, 18.4, 14.6)}<path class="so" d="${shape([[24, 37.4], [20.2, 24], [27.8, 24]], 35)}"/><path class="co" d="${shape([[24, 10.6], [27.8, 24], [20.2, 24]], 35)}"/>${st('M24 9.6L24 12.4M38.4 24L35.6 24M24 38.4L24 35.6M9.6 24L12.4 24')}</g>`,
  // 试管：实心的管口，管壁是细线，下半截装着实心的液体，液面上冒一颗珊瑚色的泡
  tube: `<g class="t">${rect(13.4, 5.4, 21.2, 4, 1.4)}${st('M16.6 9.4L16.6 33.4A7.4 7.4 0 0 0 31.4 33.4L31.4 9.4')}<path class="so" d="M16.6 24.6L31.4 24.6L31.4 33.4A7.4 7.4 0 0 1 16.6 33.4Z"/>${ball(25.6, 18.4, 2.8)}</g>`,
  // 旗：旗杆是细线，旗面实心、迎风一道波，杆头一颗珊瑚色
  flag: `<g class="t">${st('M11.6 10.4L11.6 43', 2.6)}<path class="so" d="M13 10.6C19.4 7.6 25.4 14 32 11C35 9.6 37.6 9 41.4 9.6L41.4 26.4C37.6 25.8 35 26.4 32 27.8C25.4 30.8 19.4 24.4 13 27.4Z"/>${ball(11.6, 7, 3)}</g>`,
};

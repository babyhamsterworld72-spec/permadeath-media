// مَفرَق — shared drawing engine (1080x1920 vertical)
const W = 1080, H = 1920;
const C = {
  bg: '#060608', white: '#F3F3F1', gold: '#F2B544', goldD: '#B9812A', red: '#E2574C',
  gray: '#8A8F98', dim: '#4A4E57', blue: '#6FA8FF'
};
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const E = {
  io: x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2,
  out: x => 1 - Math.pow(1 - x, 3),
  in: x => x * x * x,
  back: x => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); }
};
function rnd(i) { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
const fmt = n => Math.round(n).toLocaleString('en-US');

function poly(ctx, pts, fill) { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (const p of pts.slice(1)) ctx.lineTo(p[0], p[1]); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); }
function lg(ctx, x0, y0, x1, y1, stops) { const g = ctx.createLinearGradient(x0, y0, x1, y1); stops.forEach((c, i) => g.addColorStop(i / (stops.length - 1), c)); return g; }
function rg(ctx, x, y, r0, r1, stops) { const g = ctx.createRadialGradient(x, y, r0, x, y, r1); stops.forEach((c, i) => g.addColorStop(i / (stops.length - 1), c)); return g; }

function txt(ctx, s, x, y, o = {}) {
  const { size = 40, font = 'Tajawal', weight = 700, color = C.white, align = 'center', alpha = 1, base = 'middle', glow = 0 } = o;
  if (alpha <= 0) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  ctx.font = `${weight} ${size}px "${font}"`; ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = base; ctx.direction = /^[-+0-9z]/.test(s) ? 'ltr' : 'rtl';
  if (glow) { ctx.shadowColor = color; ctx.shadowBlur = glow; }
  ctx.fillText(s, x, y); ctx.restore();
}

// ---------- stick figure ----------
const L = { to: .30, ne: .05, hr: .075, ua: .16, fa: .15, th: .21, sh: .21 };
const STAND = { t: 0, h: 0, aL1: .12, aL2: .06, aR1: -.12, aR2: -.06, lL1: .07, lL2: .07, lR1: -.07, lR2: -.07 };
function pose(p) { return Object.assign({}, STAND, p); }
function mixPose(a, b, k) { const o = {}; for (const key in STAND) o[key] = lerp(a[key] ?? STAND[key], b[key] ?? STAND[key], k); return o; }
function walk(ph, d = 1, e = 1) {
  const s = Math.sin(ph), s2 = Math.sin(ph + Math.PI);
  return pose({
    t: .05 * d * e,
    lL1: d * .42 * s * e, lL2: d * (.42 * s - .55 * Math.max(0, Math.cos(ph))) * e,
    lR1: d * .42 * s2 * e, lR2: d * (.42 * s2 - .55 * Math.max(0, Math.cos(ph + Math.PI))) * e,
    aL1: -d * .38 * s * e, aL2: -d * .38 * s * e + d * .35,
    aR1: -d * .38 * s2 * e, aR2: -d * .38 * s2 * e + d * .35,
  });
}
function slump(p, d = 1, k = 1) { return Object.assign({}, p, { t: (p.t || 0) + d * .22 * k, h: (p.h || 0) + d * .45 * k }); }

function fig(ctx, x, y, s, P, o = {}) {
  P = pose(P);
  const v = (a, len) => [Math.sin(a) * len * s, Math.cos(a) * len * s];
  let hip;
  if (o.hip) hip = o.hip;
  else {
    const e1 = L.th * Math.cos(P.lL1) + L.sh * Math.cos(P.lL2), e2 = L.th * Math.cos(P.lR1) + L.sh * Math.cos(P.lR2);
    hip = [x, y - Math.max(e1, e2) * s];
  }
  const sh = [hip[0] + Math.sin(P.t) * L.to * s, hip[1] - Math.cos(P.t) * L.to * s];
  const ha = P.t + P.h;
  const nk = [sh[0] + Math.sin(ha) * L.ne * s, sh[1] - Math.cos(ha) * L.ne * s];
  const hc = [nk[0] + Math.sin(ha) * L.hr * s * 1.05, nk[1] - Math.cos(ha) * L.hr * s * 1.05];
  const limb = (from, a1, a2, l1, l2) => { const d1 = v(a1, l1), j = [from[0] + d1[0], from[1] + d1[1]], d2 = v(a2, l2); return [from, j, [j[0] + d2[0], j[1] + d2[1]]]; };
  const armL = limb(sh, P.aL1, P.aL2, L.ua, L.fa), armR = limb(sh, P.aR1, P.aR2, L.ua, L.fa);
  const legL = limb(hip, P.lL1, P.lL2, L.th, L.sh), legR = limb(hip, P.lR1, P.lR2, L.th, L.sh);
  const col = o.color || C.white, back = o.back || shade(col, .72);
  ctx.save(); ctx.globalAlpha *= (o.alpha ?? 1);
  if (!o.noShadow) {
    const gy = o.ground ?? y;
    ctx.fillStyle = rg(ctx, x, gy, 0, s * .25, ['rgba(0,0,0,.55)', 'rgba(0,0,0,0)']);
    ctx.save(); ctx.translate(x, gy); ctx.scale(1, .22); ctx.beginPath(); ctx.arc(0, 0, s * .25, 0, 7); ctx.fill(); ctx.restore();
  }
  if (o.glow) { ctx.shadowColor = o.glow; ctx.shadowBlur = s * .12; }
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const lw = s * (o.lw || .052);
  const line = (pts, c, w = lw) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(...pts[0]); for (const p of pts.slice(1)) ctx.lineTo(...p); ctx.stroke(); };
  line(armL, back); line(legL, back);
  line([hip, sh, nk], col, lw * 1.25);
  line(legR, col); line(armR, col);
  const hr = L.hr * s;
  ctx.fillStyle = rg(ctx, hc[0] - hr * .35, hc[1] - hr * .4, hr * .1, hr * 1.2, [shade(col, 1.05), col, shade(col, .78)]);
  ctx.beginPath(); ctx.arc(hc[0], hc[1], hr, 0, 7); ctx.fill();
  ctx.restore();
  return { hip, sh, hc, hr, handL: armL[2], handR: armR[2], footL: legL[2], footR: legR[2] };
}
function shade(hex, k) {
  const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  r = clamp(Math.round(r * k), 0, 255); g = clamp(Math.round(g * k), 0, 255); b = clamp(Math.round(b * k), 0, 255);
  return '#' + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
}

// ---------- room / panel ----------
const PANEL = { x: 40, w: 1000, h: 590, top: 455, bot: 1135 };
function panel(ctx, py, alpha, fn) {
  if (alpha <= 0) return;
  const { x, w, h } = PANEL;
  ctx.save(); ctx.globalAlpha = alpha;
  ctx.beginPath(); ctx.roundRect(x, py, w, h, 26); ctx.clip();
  fn(x, py, w, h);
  // vignette
  ctx.fillStyle = rg(ctx, x + w / 2, py + h * .45, h * .35, w * .75, ['rgba(0,0,0,0)', 'rgba(0,0,0,.6)']);
  ctx.fillRect(x, py, w, h);
  ctx.restore();
  ctx.save(); ctx.globalAlpha = alpha * .9; ctx.strokeStyle = 'rgba(255,255,255,.07)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(x, py, w, h, 26); ctx.stroke(); ctx.restore();
}
// mood: {wall, side, floor, ceil, lamp:[x frac], lampCol, lampInt}
function room(ctx, px, py, pw, ph, m) {
  const bx1 = px + pw * .17, bx2 = px + pw * .83, by1 = py + ph * .08, by2 = py + ph * .66;
  poly(ctx, [[px, py], [px + pw, py], [bx2, by1], [bx1, by1]], m.ceil);
  poly(ctx, [[px, py], [bx1, by1], [bx1, by2], [px, py + ph]], lg(ctx, px, 0, bx1, 0, [shade(m.side, .6), m.side]));
  poly(ctx, [[px + pw, py], [bx2, by1], [bx2, by2], [px + pw, py + ph]], lg(ctx, px + pw, 0, bx2, 0, [shade(m.side, .6), m.side]));
  ctx.fillStyle = lg(ctx, 0, by1, 0, by2, [shade(m.wall, .8), m.wall]); ctx.fillRect(bx1, by1, bx2 - bx1, by2 - by1);
  poly(ctx, [[bx1, by2], [bx2, by2], [px + pw, py + ph], [px, py + ph]], lg(ctx, 0, by2, 0, py + ph, [shade(m.floor, .75), m.floor]));
  // baseboard line
  ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(bx1, by2); ctx.lineTo(bx2, by2); ctx.stroke();
  const R = { px, py, pw, ph, bx1, bx2, by1, by2, gy: f => lerp(by2, py + ph, f) };
  if (m.window) windowOn(ctx, R, m.window);
  return R;
}
function lamp(ctx, R, fx, col, int) {
  const x = lerp(R.bx1, R.bx2, fx), y = R.by1 + 6;
  ctx.fillStyle = '#111'; ctx.fillRect(x - 2, R.py, 4, y - R.py);
  ctx.fillStyle = shade(col, 1); ctx.beginPath(); ctx.ellipse(x, y + 6, 22, 7, 0, 0, 7); ctx.fill();
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = int;
  ctx.fillStyle = rg(ctx, x, y + 20, 10, R.ph * .95, [col, 'rgba(0,0,0,0)']);
  ctx.beginPath(); ctx.moveTo(x - 18, y + 8); ctx.lineTo(x + 18, y + 8); ctx.lineTo(x + R.pw * .42, R.py + R.ph); ctx.lineTo(x - R.pw * .42, R.py + R.ph); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rg(ctx, x, y + 8, 0, 60, [col, 'rgba(0,0,0,0)']); ctx.fillRect(x - 60, y - 52, 120, 120);
  ctx.restore();
}
// window {fx, sky:'night'|'dawn'|'day'|'dusk', k}
function windowOn(ctx, R, wd) {
  const cx = lerp(R.bx1, R.bx2, wd.fx), ww = 150, wh = 120, wy = R.by1 + (R.by2 - R.by1) * .2;
  const skies = { night: ['#060a1c', '#142047'], dawn: ['#3b4a8a', '#f2a65a'], day: ['#6fa3d8', '#cfe3f2'], dusk: ['#2a1f4d', '#d9774a'] };
  const sk = skies[wd.sky] || skies.night;
  ctx.fillStyle = lg(ctx, 0, wy, 0, wy + wh, sk); ctx.fillRect(cx - ww / 2, wy, ww, wh);
  if (wd.sky === 'night') for (let i = 0; i < 9; i++) { ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fillRect(cx - ww / 2 + rnd(i) * ww, wy + rnd(i + 9) * wh * .7, 2, 2); }
  if (wd.sky === 'dawn' || wd.sky === 'day') { ctx.fillStyle = rg(ctx, cx + 30, wy + wh, 0, 90, ['rgba(255,220,150,.9)', 'rgba(255,200,120,0)']); ctx.fillRect(cx - ww / 2, wy, ww, wh); }
  ctx.strokeStyle = '#1a1a1d'; ctx.lineWidth = 7; ctx.strokeRect(cx - ww / 2, wy, ww, wh);
  ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(cx, wy); ctx.lineTo(cx, wy + wh); ctx.moveTo(cx - ww / 2, wy + wh / 2); ctx.lineTo(cx + ww / 2, wy + wh / 2); ctx.stroke();
  if (wd.sky !== 'night') { // light spill on floor
    ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = .35;
    ctx.fillStyle = lg(ctx, 0, R.by2, 0, R.py + R.ph, [sk[1], 'rgba(0,0,0,0)']);
    ctx.beginPath(); ctx.moveTo(cx - ww / 2, R.by2); ctx.lineTo(cx + ww / 2, R.by2); ctx.lineTo(cx + ww * 1.3, R.py + R.ph); ctx.lineTo(cx - ww * .3, R.py + R.ph); ctx.closePath(); ctx.fill(); ctx.restore();
  }
}
function panelLabel(ctx, R, title, sub, col = C.white, a = 1) {
  txt(ctx, title, R.px + R.pw - 34, R.py + 46, { size: 40, weight: 900, align: 'right', color: col, alpha: a });
  if (sub) txt(ctx, sub, R.px + R.pw - 34, R.py + 90, { size: 25, weight: 400, align: 'right', color: 'rgba(255,255,255,.6)', alpha: a });
}
function counter(ctx, R, label, value, col, a = 1) {
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.beginPath(); ctx.roundRect(R.px + 26, R.py + R.ph - 112, 300, 86, 16); ctx.fill();
  ctx.restore();
  txt(ctx, label, R.px + 46, R.py + R.ph - 88, { size: 22, weight: 400, align: 'left', color: 'rgba(255,255,255,.6)', alpha: a });
  txt(ctx, value, R.px + 46, R.py + R.ph - 50, { size: 42, weight: 900, align: 'left', color: col, alpha: a, font: 'Tajawal' });
}

// ---------- center timer ----------
function timer(ctx, label, big, prog, a = 1, pop = 0) {
  const x = 540, y = (PANEL.top + PANEL.h + PANEL.bot) / 2, r = 62 * (1 + .12 * pop);
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(x, y, r + 10, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.15)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
  ctx.strokeStyle = C.white; ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * clamp(prog)); ctx.stroke();
  ctx.restore();
  txt(ctx, label, x, y - 17, { size: 22, weight: 400, color: 'rgba(255,255,255,.7)', alpha: a });
  txt(ctx, big, x, y + 16, { size: 38, weight: 900, alpha: a });
}

// ---------- props ----------
function jar(ctx, x, y, s, fill, a = 1) {
  ctx.save(); ctx.globalAlpha *= a;
  const w = 70 * s, h = 95 * s;
  ctx.fillStyle = 'rgba(200,230,255,.12)'; ctx.beginPath(); ctx.roundRect(x - w / 2, y - h, w, h, 14 * s); ctx.fill();
  const fh = h * .92 * clamp(fill);
  ctx.save(); ctx.beginPath(); ctx.roundRect(x - w / 2, y - h, w, h, 14 * s); ctx.clip();
  ctx.fillStyle = lg(ctx, 0, y - fh, 0, y, [C.gold, C.goldD]); ctx.fillRect(x - w / 2, y - fh, w, fh);
  for (let i = 0; i < fh / (9 * s); i++) { ctx.strokeStyle = 'rgba(120,70,10,.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - w / 2, y - i * 9 * s); ctx.lineTo(x + w / 2, y - i * 9 * s - 3); ctx.stroke(); }
  ctx.restore();
  ctx.strokeStyle = 'rgba(220,240,255,.55)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(x - w / 2, y - h, w, h, 14 * s); ctx.stroke();
  ctx.fillStyle = '#9aa0a8'; ctx.fillRect(x - w * .42, y - h - 10 * s, w * .84, 12 * s);
  ctx.restore();
}
function coin(ctx, x, y, r, a = 1, spin = 0) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(Math.max(.15, Math.abs(Math.cos(spin))), 1);
  ctx.fillStyle = rg(ctx, -r * .3, -r * .3, 0, r * 1.2, ['#FFE7A8', C.gold, C.goldD]); ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(120,70,10,.6)'; ctx.lineWidth = r * .14; ctx.beginPath(); ctx.arc(0, 0, r * .66, 0, 7); ctx.stroke();
  ctx.restore();
}
function envelope(ctx, x, y, s, a = 1, rot = 0) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot);
  const w = 74 * s, h = 48 * s;
  ctx.fillStyle = '#EDE7D8'; ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.strokeStyle = '#b5ab92'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.lineTo(0, 4 * s); ctx.lineTo(w / 2, -h / 2); ctx.stroke();
  ctx.fillStyle = C.goldD; ctx.beginPath(); ctx.arc(0, 4 * s, 5 * s, 0, 7); ctx.fill();
  ctx.restore();
}
function box(ctx, x, y, w, h, col, a = 1, label) { // 3/4 view box sitting on y
  ctx.save(); ctx.globalAlpha *= a;
  const d = w * .28;
  poly(ctx, [[x - w / 2, y - h], [x - w / 2 + d, y - h - d * .6], [x + w / 2 + d, y - h - d * .6], [x + w / 2, y - h]], shade(col, 1.15));
  poly(ctx, [[x + w / 2, y], [x + w / 2, y - h], [x + w / 2 + d, y - h - d * .6], [x + w / 2 + d, y - d * .6]], shade(col, .65));
  ctx.fillStyle = col; ctx.fillRect(x - w / 2, y - h, w, h);
  if (label) { ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fillRect(x - w * .3, y - h * .62, w * .6, h * .14); }
  ctx.restore();
}
function bag(ctx, x, y, w, h, col, a = 1) {
  ctx.save(); ctx.globalAlpha *= a;
  ctx.strokeStyle = shade(col, .6); ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y - h, w * .22, Math.PI, 0); ctx.stroke();
  poly(ctx, [[x - w / 2, y], [x - w * .42, y - h], [x + w * .42, y - h], [x + w / 2, y]], lg(ctx, x - w / 2, 0, x + w / 2, 0, [col, shade(col, .7)]));
  ctx.restore();
}
function tree(ctx, x, y, g, a = 1, t = 0, golden = true) {
  if (g <= 0) return;
  ctx.save(); ctx.globalAlpha *= a;
  const h = 330 * g, tw = 8 + 26 * g;
  ctx.fillStyle = lg(ctx, x - tw, 0, x + tw, 0, ['#5a3d22', '#2a1a0d']);
  ctx.beginPath(); ctx.moveTo(x - tw * .7, y); ctx.quadraticCurveTo(x - tw * .25, y - h * .5, x - tw * .2, y - h * .78);
  ctx.lineTo(x + tw * .2, y - h * .78); ctx.quadraticCurveTo(x + tw * .25, y - h * .5, x + tw * .7, y); ctx.closePath(); ctx.fill();
  // branches
  ctx.strokeStyle = '#3a2614'; ctx.lineCap = 'round'; ctx.lineWidth = tw * .35;
  ctx.beginPath(); ctx.moveTo(x, y - h * .55); ctx.quadraticCurveTo(x - h * .15, y - h * .7, x - h * .28, y - h * .78);
  ctx.moveTo(x, y - h * .6); ctx.quadraticCurveTo(x + h * .15, y - h * .72, x + h * .27, y - h * .82); ctx.stroke();
  const blobs = [[0, -.92, .34], [-.27, -.8, .25], [.28, -.84, .26], [-.13, -1.08, .24], [.16, -1.1, .23], [0, -.72, .22]];
  if (golden) { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = rg(ctx, x, y - h * .9, 0, h * .9, ['rgba(242,181,68,.35)', 'rgba(242,181,68,0)']); ctx.fillRect(x - h, y - h * 1.9, h * 2, h * 2); ctx.restore(); }
  blobs.forEach(([bx, by, br], i) => {
    const cx = x + bx * h, cy = y + by * h, r = br * h * (1 + .03 * Math.sin(t * 2 + i));
    ctx.fillStyle = golden ? rg(ctx, cx - r * .3, cy - r * .4, r * .1, r * 1.1, ['#FFD98A', C.gold, '#8a5a17']) : rg(ctx, cx - r * .3, cy - r * .4, r * .1, r * 1.1, ['#7d8a7a', '#4d5a4b', '#232a22']);
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill();
  });
  if (golden) for (let i = 0; i < 14 * g; i++) { const ang = rnd(i) * 6.28, rr2 = rnd(i + 40) * h * .38; coin(ctx, x + Math.cos(ang) * rr2, y - h * .92 + Math.sin(ang) * rr2 * .8, 6 + 4 * g, .95, t * 3 + i); }
  ctx.restore();
}
function sprout(ctx, x, y, g, a = 1) {
  if (g <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.strokeStyle = '#7bbf5a'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  const h = 70 * g; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - h); ctx.stroke();
  ctx.fillStyle = '#8fd46a';
  ctx.beginPath(); ctx.ellipse(x - 16 * g, y - h, 18 * g, 8 * g, -.5, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x + 16 * g, y - h - 6 * g, 18 * g, 8 * g, .5, 0, 7); ctx.fill();
  ctx.restore();
}
function bricks(ctx, x, y, n, a = 1, cols = 3, bw = 54, bh = 26, tint = '#C9B79A') {
  ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < n; i++) {
    const row = Math.floor(i / cols), c = i % cols, off = (row % 2) * bw * .5;
    const bx = x - (cols * bw) / 2 + c * bw + off, by = y - (row + 1) * bh;
    ctx.fillStyle = lg(ctx, 0, by, 0, by + bh, [shade(tint, 1.12), shade(tint, .82)]);
    ctx.fillRect(bx + 1.5, by + 1.5, bw - 3, bh - 3);
  }
  ctx.restore();
}
function phone(ctx, x, y, s, glow = 1, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  if (glow > 0) { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = glow; ctx.fillStyle = rg(ctx, 0, 0, 0, 180 * s, ['rgba(110,170,255,.55)', 'rgba(110,170,255,0)']); ctx.fillRect(-200 * s, -200 * s, 400 * s, 400 * s); ctx.restore(); }
  ctx.fillStyle = '#111'; ctx.beginPath(); ctx.roundRect(-12 * s, -20 * s, 24 * s, 40 * s, 4 * s); ctx.fill();
  ctx.fillStyle = `rgba(150,200,255,${.4 + .6 * glow})`; ctx.fillRect(-10 * s, -17 * s, 20 * s, 34 * s);
  ctx.restore();
}
function bed(ctx, x, y, w, s = 1, blanket = '#2c3e66') {
  ctx.fillStyle = '#2a2622'; ctx.fillRect(x, y - 60 * s, 14 * s, 60 * s); // headboard
  ctx.fillStyle = '#3a342d'; ctx.fillRect(x, y - 30 * s, w, 30 * s);
  ctx.fillStyle = '#d9d6cf'; ctx.fillRect(x + 6 * s, y - 46 * s, w - 10 * s, 18 * s);
  ctx.fillStyle = '#ecebe6'; ctx.beginPath(); ctx.roundRect(x + 16 * s, y - 62 * s, 70 * s, 24 * s, 10 * s); ctx.fill();
  return { pillow: [x + 50 * s, y - 64 * s], blanketX: x + 90 * s, blanketW: w - 96 * s, top: y - 46 * s, col: blanket };
}
function blanket(ctx, b, s = 1, bump = 1) {
  ctx.fillStyle = lg(ctx, 0, b.top - 30 * s, 0, b.top + 20 * s, [shade(b.col, 1.2), b.col]);
  ctx.beginPath(); ctx.moveTo(b.blanketX - 20 * s, b.top + 18 * s);
  ctx.quadraticCurveTo(b.blanketX, b.top - 26 * s * bump, b.blanketX + b.blanketW * .5, b.top - 14 * s * bump);
  ctx.quadraticCurveTo(b.blanketX + b.blanketW, b.top - 8 * s * bump, b.blanketX + b.blanketW + 4 * s, b.top + 18 * s);
  ctx.closePath(); ctx.fill();
}
function table(ctx, x, y, w, h = 70) {
  ctx.fillStyle = '#4a3a2c'; ctx.fillRect(x - w / 2, y - h, w, 10); ctx.fillStyle = '#2b2119';
  ctx.fillRect(x - w / 2 + 8, y - h + 10, 8, h - 10); ctx.fillRect(x + w / 2 - 16, y - h + 10, 8, h - 10);
  return y - h;
}
function zzz(ctx, x, y, t, a = 1) { for (let i = 0; i < 3; i++) { const k = ((t * .7 + i / 3) % 1); txt(ctx, 'z', x + k * 30 + i * 6, y - k * 60, { size: 20 + i * 6, font: 'Tajawal', weight: 700, color: '#cfd8ff', alpha: a * (1 - k) }); } }
function rain(ctx, x, y, w, h, t, a = .4) { ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = '#9fb3d1'; ctx.lineWidth = 2; for (let i = 0; i < 60; i++) { const rx = x + rnd(i) * w, ry = y + ((rnd(i + 99) * h + t * 900) % h); ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 6, ry + 22); ctx.stroke(); } ctx.restore(); }
function floatText(ctx, s, x, y, k, col, size = 40) { if (k <= 0 || k >= 1) return; txt(ctx, s, x, y - 70 * E.out(k), { size, weight: 900, color: col, alpha: k < .7 ? 1 : 1 - (k - .7) / .3, glow: 12 }); }

// ---------- brand ----------
function logo(ctx, x, y, r, a = 1, prog = 1) {
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.lineWidth = r * .03; ctx.stroke();
  ctx.lineCap = 'round'; ctx.lineWidth = r * .11;
  const p1 = clamp(prog * 2), p2 = clamp(prog * 2 - 1);
  const sy = y + r * .55, my = y + r * .05;
  ctx.strokeStyle = C.white; ctx.beginPath(); ctx.moveTo(x, sy); ctx.lineTo(x, lerp(sy, my, p1)); ctx.stroke();
  if (p2 > 0) {
    const bez = (x0, y0, cx1, cy1, x1, y1, k, col) => {
      ctx.strokeStyle = col; ctx.beginPath(); ctx.moveTo(x0, y0); const N = 20;
      for (let i = 1; i <= N * k; i++) { const u = i / N; ctx.lineTo((1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * cx1 + u * u * x1, (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * cy1 + u * u * y1); }
      ctx.stroke();
    };
    bez(x, my, x, y - r * .25, x - r * .42, y - r * .5, p2, '#6b6f78');
    ctx.save(); ctx.shadowColor = C.gold; ctx.shadowBlur = r * .25;
    bez(x, my, x, y - r * .25, x + r * .42, y - r * .5, p2, C.gold); ctx.restore();
    ctx.fillStyle = C.gold; ctx.beginPath(); ctx.arc(x + r * .42, y - r * .5, r * .085 * p2, 0, 7); ctx.fill();
  }
  ctx.restore();
}
function watermark(ctx, a = 1) { txt(ctx, 'مَفرَق', 540, 1835, { size: 30, weight: 700, color: 'rgba(255,255,255,.28)', alpha: a, font: 'Noto Naskh Arabic' }); }

// ---------- ending: the crossroads ----------
// opts: {left:{draw(ctx,x,y,t)}, right:{...}, k (reveal 0..1)}
function crossroads(ctx, t, k, drawL, drawR) {
  const y0 = 455, y1 = 1730, x0 = 40, x1 = 1040;
  ctx.save(); ctx.globalAlpha = clamp(k * 1.5);
  ctx.beginPath(); ctx.roundRect(x0, y0, x1 - x0, y1 - y0, 26); ctx.clip();
  const hy = 1000;
  ctx.fillStyle = lg(ctx, 0, y0, 0, hy, ['#05060f', '#141a3a', '#3a2a4a']); ctx.fillRect(x0, y0, 1000, hy - y0);
  for (let i = 0; i < 50; i++) { ctx.fillStyle = `rgba(255,255,255,${.2 + .5 * rnd(i + 3)})`; ctx.fillRect(x0 + rnd(i) * 1000, y0 + rnd(i + 50) * 400, 2, 2); }
  // golden horizon glow right, cold left
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  ctx.fillStyle = rg(ctx, 790, hy, 0, 520, ['rgba(242,181,68,.55)', 'rgba(242,181,68,0)']); ctx.fillRect(x0, y0, 1000, 1300);
  ctx.fillStyle = rg(ctx, 260, hy, 0, 420, ['rgba(90,110,150,.25)', 'rgba(0,0,0,0)']); ctx.fillRect(x0, y0, 1000, 1300);
  ctx.restore();
  // ground
  ctx.fillStyle = lg(ctx, 0, hy, 0, y1, ['#15151a', '#0a0a0c']); ctx.fillRect(x0, hy, 1000, y1 - hy);
  // roads: stem from bottom center, split to two
  const reveal = E.io(clamp(k));
  const road = (pts, col) => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(...pts[0]); for (const p of pts.slice(1)) ctx.lineTo(...p); ctx.closePath(); ctx.fill(); };
  road([[400, y1], [680, y1], [570, 1380], [510, 1380]], '#2a2a30');
  road([[510, 1380], [545, 1380], [300, hy + 40], [265, hy + 40]], lg(ctx, 0, 1380, 0, hy, ['#2a2a30', '#1b1c22']));
  road([[535, 1380], [570, 1380], [820, hy + 40], [785, hy + 40]], lg(ctx, 0, 1380, 0, hy, ['#2a2a30', 'rgba(242,181,68,.6)']));
  // center dashes
  ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 4; ctx.setLineDash([22, 26]);
  ctx.beginPath(); ctx.moveTo(540, y1); ctx.lineTo(540, 1390); ctx.stroke(); ctx.setLineDash([]);
  if (drawL) drawL(ctx, 270, hy + 40, t, reveal);
  if (drawR) drawR(ctx, 800, hy + 40, t, reveal);
  ctx.fillStyle = rg(ctx, 540, 1100, 300, 900, ['rgba(0,0,0,0)', 'rgba(0,0,0,.7)']); ctx.fillRect(x0, y0, 1000, y1 - y0);
  ctx.restore();
}

// ---------- shared frame scaffold ----------
function frameBase(ctx) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H); }
function title(ctx, lines, a = 1, y = 300) {
  // lines: [{s, col, k}]
  lines.forEach((l, i) => txt(ctx, l.s, 540, y + i * 82 - (lines.length - 1) * 41, { size: l.size || 64, font: 'Noto Naskh Arabic', weight: 700, color: l.col || C.white, alpha: a * E.out(clamp(l.k ?? 1)), glow: l.glow || 0 }));
}

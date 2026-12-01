// V1 — نفس الراتب… مستقبل مختلف
var DUR = 21, MOOD = 'a', END = 15.4;
const PH = [[.8, 4.6, 'الشهر', '1'], [4.6, 8.4, 'السنة', '1'], [8.4, 12, 'السنة', '5'], [12, 15.4, 'السنة', '10']];
var SFX = [{ t: .1, k: 'swell' }, { t: .9, k: 'whoosh' }, { t: 1.45, k: 'paper' }, { t: 1.5, k: 'ding' }, { t: 1.55, k: 'paper' },
{ t: 2.0, k: 'pop' }, { t: 2.6, k: 'pop' }, { t: 3.2, k: 'pop' }, { t: 3.8, k: 'pop' }, { t: 2.85, k: 'coin' },
{ t: 4.6, k: 'tick' }, { t: 8.4, k: 'tick' }, { t: 12, k: 'tick' }, { t: 9.0, k: 'thud' }, { t: 12.5, k: 'thud' },
{ t: 15.4, k: 'whoosh' }, { t: 16.4, k: 'hit' }, { t: 18.9, k: 'chime' }];
for (let i = 0; i < 7; i++) SFX.push({ t: 5.1 + i * .45, k: 'coin' });
for (let i = 0; i < 4; i++) SFX.push({ t: 5.2 + i * .7, k: 'pop' });

const TOPM = { wall: '#3a3f4a', side: '#2b2f38', floor: '#25272c', ceil: '#1b1d22' };
const BOTM = { wall: '#4d4238', side: '#3a3029', floor: '#2e2722', ceil: '#211c18' };
const ITEMS = [[-150, 'bag', '#e46aa8', 70, 80], [150, 'box', '#3fb7c9', 80, 60], [-235, 'box', '#8f6ae0', 70, 90], [235, 'bag', '#f0a04b', 64, 72],
[-80, 'box', '#d95b5b', 60, 46], [300, 'box', '#6ac17a', 70, 54], [-300, 'bag', '#58a6ff', 66, 76], [90, 'box', '#c9a35a', 58, 40]];
const ITEMT = [2.0, 2.6, 3.2, 3.8, 5.2, 5.9, 6.6, 7.3];

function phase(t) { for (let i = PH.length - 1; i >= 0; i--) if (t >= PH[i][0]) return i; return 0; }

function draw(ctx, t) {
  frameBase(ctx);
  const fin = seg(t, 0, .7), endK = seg(t, 15.2, 16.2), pa = fin * (1 - endK);
  const pi = phase(t), p = PH[pi];
  // title
  const l2 = seg(t, 16.4, 17.0);
  title(ctx, l2 > 0 ? [{ s: 'نفس الراتب.', k: 1 }, { s: 'مستقبل مختلف.', col: C.gold, k: l2, glow: 18 }] : [{ s: 'نفس الراتب.', k: seg(t, .15, .9) }], 1 - seg(t, 20.3, 20.9));

  // ---------------- TOP: spender ----------------
  panel(ctx, PANEL.top, pa, (x, y, w, h) => {
    const dark = seg(t, 8.4, 12) * .5 + seg(t, 12, 13) * .3;
    const R = room(ctx, x, y, w, h, Object.assign({}, TOPM, { window: { fx: .2, sky: t < 8.4 ? 'dusk' : 'night' } }));
    lamp(ctx, R, .55, '#cfd9ff', .55 * (1 - dark * .7) * (t > 12 ? (.75 + .25 * Math.sin(t * 37) * Math.sin(t * 13)) : 1));
    const fx = x + w * .5, gy = R.gy(.5), s = 250;
    // items
    const gray = seg(t, 8.6, 10);
    ITEMS.forEach((it, i) => {
      const k = seg(t, ITEMT[i], ITEMT[i] + .35); if (k <= 0) return;
      const sc = E.back(k), ix = fx + it[0], iy = gy + 26 + (i % 3) * 8;
      const col = mixHex(it[2], '#4b4d52', gray);
      ctx.save(); ctx.translate(ix, iy); ctx.scale(sc, sc); ctx.translate(-ix, -iy);
      if (it[1] === 'bag') bag(ctx, ix, iy, it[3], it[4], col); else box(ctx, ix, iy, it[3], it[4], col, 1, true);
      ctx.restore();
    });
    // figure
    let P = STAND, o = {};
    if (t < 1.5) P = pose({ aR1: -.1 - .9 * seg(t, .9, 1.4), aR2: -.6 * seg(t, .9, 1.4) });
    else if (t < 4.6) { const sw = Math.sin((t - 1.5) * 4); P = pose({ t: .05 * sw, aR1: -1.0 + .5 * sw, aR2: -1.6 + .4 * sw, aL1: .6 + .3 * sw, aL2: 1.2 }); }
    else if (t < 8.4) P = pose({ h: .35, aR1: -.5, aR2: -2.2, aL1: .35, aL2: .2 });
    else if (t < 12) P = slump(pose({ aR1: -.05, aR2: -.4, aL1: .05, aL2: .3 }), 1, seg(t, 8.4, 9.2));
    let H = null;
    if (t >= 12) {
      const k = E.io(seg(t, 12, 12.7));
      const sit = { t: .22, h: .6, lL1: 2.3, lL2: .12, lR1: 2.15, lR2: .02, aL1: .75, aL2: 2.3, aR1: .65, aR2: 2.2 };
      if (k < 1) { P = mixPose(slump(STAND, 1, 1), sit, k); }
      else P = sit;
      H = fig(ctx, fx, gy, s, P, k >= 1 ? { hip: [fx, gy - s * .05], ground: gy } : {});
    } else H = fig(ctx, fx, gy, s, P);
    if (t >= 4.6 && t < 8.4) phone(ctx, H.handR[0] + 2, H.handR[1] - 10, 1.3, .9);
    // envelope fall
    if (t > .9 && t < 2.2) {
      const k = E.in(seg(t, .9, 1.5)); const ex = H.handR[0], ey = lerp(y - 40, H.handR[1], k);
      envelope(ctx, ex, ey, 1.1, 1 - seg(t, 1.9, 2.2), (1 - k) * .6);
    }
    floatText(ctx, '+10,000', fx, y + 175, seg(t, 1.5, 2.6), C.white);
    // bills falling in year 5
    if (t > 8.8 && t < 12.2) for (let i = 0; i < 6; i++) { const k = seg(t, 8.8 + i * .45, 9.6 + i * .45); if (k <= 0) continue; const bx = fx - 260 + i * 100, by = lerp(y - 30, gy - 10 + (i % 2) * 12, E.out(k)); ctx.save(); ctx.translate(bx, by); ctx.rotate((rnd(i) - .5) * 1.2 * (1 - k) + (rnd(i + 5) - .5) * .4); ctx.fillStyle = '#e8e4da'; ctx.fillRect(-26, -16, 52, 32); ctx.fillStyle = C.red; ctx.fillRect(-18, -8, 22, 5); ctx.fillStyle = '#999'; ctx.fillRect(-18, 2, 34, 3); ctx.restore(); }
    // labels / counter
    panelLabel(ctx, R, 'يصرف كل شيء', 'أول ما ينزل الراتب');
    if (t < 8.4) counter(ctx, R, 'المدخرات', '0', C.gray);
    else counter(ctx, R, 'الدَّين', '-' + fmt(t < 12 ? lerp(0, 24000, E.out(seg(t, 8.6, 10))) : lerp(24000, 58000, E.out(seg(t, 12.2, 13.6)))), C.red);
  });

  // ---------------- BOTTOM: saver ----------------
  panel(ctx, PANEL.bot, pa, (x, y, w, h) => {
    const R = room(ctx, x, y, w, h, Object.assign({}, BOTM, { window: { fx: .8, sky: t < 8.4 ? 'dusk' : (t < 12 ? 'dawn' : 'day') } }));
    lamp(ctx, R, .45, '#ffd59a', .55);
    const fx = x + w * .36, gy = R.gy(.5), s = 250, jx = x + w * .62;
    // table + jar (fades out when tree arrives)
    const ja = 1 - seg(t, 8.4, 9.0);
    let ty = gy;
    if (ja > 0) {
      ctx.save(); ctx.globalAlpha *= ja; ty = table(ctx, jx, gy - 6, 150, 95);
      const fill = t < 4.6 ? .12 * seg(t, 2.85, 3.1) : lerp(.12, .88, seg(t, 5.1, 8.0));
      jar(ctx, jx, ty, 1, fill); ctx.restore();
    }
    tree(ctx, jx + 40, gy - 4, t < 12 ? .5 * E.out(seg(t, 8.8, 11)) : lerp(.5, .98, E.out(seg(t, 12, 14))), 1, t);
    let P = STAND, H;
    if (t < 1.5) P = pose({ aR1: -.1 - .9 * seg(t, .9, 1.4), aR2: -.6 * seg(t, .9, 1.4) });
    else if (t < 4.6) { const k = E.io(seg(t, 2.1, 2.7)) * (1 - E.io(seg(t, 3.2, 3.8))); P = pose({ aR1: lerp(-.12, -1.35, k), aR2: lerp(-.06, -1.55, k) }); }
    else if (t < 8.4) { const k = .5 + .5 * Math.sin((t - 4.6) * 13.9 - 1.5); P = pose({ aR1: lerp(-.9, -1.4, k), aR2: lerp(-1.2, -1.6, k) }); }
    else if (t < 12) P = pose({ t: -.05, h: -.1, aR1: -.4, aR2: -.3, aL1: .3, aL2: .2 });
    if (t >= 12) {
      const k = E.io(seg(t, 12, 12.8));
      const sit = { t: .3, h: .05, lL1: -1.5, lL2: -1.6, lR1: -2.0, lR2: -.5, aL1: .6, aL2: .5, aR1: -1.0, aR2: -2.0 };
      const hx = lerp(fx, jx - 10, k);
      H = fig(ctx, hx, gy, s, k < 1 ? mixPose(STAND, sit, k) : sit, k >= 1 ? { hip: [hx, gy - s * .05], ground: gy } : {});
    } else H = fig(ctx, fx, gy, s, P);
    if (t > .9 && t < 2.2) { const k = E.in(seg(t, .9, 1.5)); envelope(ctx, H.handR[0], lerp(y - 40, H.handR[1], k), 1.1, 1 - seg(t, 1.9, 2.2), (1 - k) * .6); }
    floatText(ctx, '+10,000', fx, y + 175, seg(t, 1.5, 2.6), C.white);
    // coin flights
    const flights = [2.45]; for (let i = 0; i < 7; i++) flights.push(4.75 + i * .45);
    flights.forEach((ft, i) => { const k = seg(t, ft, ft + .4); if (k <= 0 || k >= 1) return; const sx = fx + 120, sy = gy - s * .55, ex = jx, ey = ty - 70; coin(ctx, lerp(sx, ex, k), lerp(sy, ey, k) - Math.sin(k * Math.PI) * 70, 11, 1, k * 9); });
    floatText(ctx, '+1,000', jx, ty - 120, seg(t, 2.85, 3.8), C.gold, 36);
    panelLabel(ctx, R, 'يدّخر 10٪', 'قبل أي مصروف', C.gold);
    let val = 0;
    if (t >= 2.85) val = 1000; if (t >= 4.6) val = lerp(1000, 12400, seg(t, 5.0, 8.0));
    if (t >= 8.4) val = lerp(12400, 71000, E.out(seg(t, 8.6, 10.5))); if (t >= 12) val = lerp(71000, 173000, E.out(seg(t, 12.2, 13.8)));
    counter(ctx, R, 'المدخرات', fmt(val), C.gold);
  });

  // timer
  if (pa > 0) {
    const k = seg(t, p[0], p[1]), pop = 1 - seg(t, p[0], p[0] + .25);
    timer(ctx, p[2], p[3], k, pa, pi > 0 ? pop : 0);
  }

  // ---------------- ENDING ----------------
  if (t > 15.2) {
    crossroads(ctx, t, endK, (ctx, x, y, t, r) => {
      rain(ctx, x - 200, 455, 400, 700, t, .35 * r);
      fig(ctx, x, y + 30, 150, { t: .22, h: .6, lL1: 2.3, lL2: .12, lR1: 2.15, lR2: .02, aL1: .75, aL2: 2.3, aR1: .65, aR2: 2.2 }, { hip: [x, y + 30 - 7], ground: y + 30, color: '#9aa0aa', alpha: r });
      txt(ctx, '-58,000', x, y - 140, { size: 40, weight: 900, color: C.red, alpha: seg(t, 17, 17.5) });
    }, (ctx, x, y, t, r) => {
      tree(ctx, x + 50, y + 30, .62 * r, r, t);
      fig(ctx, x - 50, y + 30, 150, pose({ aL1: .5, aL2: .7, aR1: -.5, aR2: -.7, h: -.12 }), { alpha: r, glow: 'rgba(242,181,68,.6)' });
      txt(ctx, '173,000', x, y - 300, { size: 40, weight: 900, color: C.gold, alpha: seg(t, 17, 17.5), glow: 14 });
    });
    // brand outro
    const bk = seg(t, 18.6, 19.2);
    if (bk > 0) {
      ctx.fillStyle = `rgba(0,0,0,${.55 * bk})`; ctx.fillRect(40, 455, 1000, 1275);
      logo(ctx, 540, 1060, 95, bk, seg(t, 18.7, 19.6));
      txt(ctx, 'مَفرَق', 540, 1225, { size: 64, font: 'Noto Naskh Arabic', alpha: bk });
      txt(ctx, 'كل قرار… طريق.', 540, 1300, { size: 34, weight: 400, color: 'rgba(255,255,255,.75)', alpha: seg(t, 19.2, 19.7) });
    }
  }
  watermark(ctx, fin);
  const fo = seg(t, 20.5, 21);
  if (fo > 0) { ctx.fillStyle = `rgba(6,6,8,${fo})`; ctx.fillRect(0, 0, W, H); }
}
function mixHex(a, b, k) { const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16); const ch = s => Math.round(lerp((pa >> s) & 255, (pb >> s) & 255, k)); return '#' + ((1 << 24) | (ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).slice(1); }

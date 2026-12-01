// V3 — الحماس يبني يوم… والعادة تبني عمر
var DUR = 21, MOOD = 'c', END = 15.4;
const PH = [[.8, 4.4, 'اليوم', '1'], [4.4, 8.2, 'اليوم', '30'], [8.2, 12, 'اليوم', '100'], [12, 15.4, 'اليوم', '365']];
var SFX = [{ t: .1, k: 'swell' }, { t: 4.4, k: 'tick' }, { t: 8.2, k: 'tick' }, { t: 12, k: 'tick' }, { t: 2.5, k: 'thunk', p: .3 },
{ t: 14.3, k: 'whoosh' }, { t: 15.4, k: 'whoosh' }, { t: 16.4, k: 'hit' }, { t: 18.9, k: 'chime' }];
const TB = []; for (let i = 0; i < 12; i++) TB.push(1.2 + i * .233); for (let i = 0; i < 6; i++) TB.push(9.0 + i * .23);
TB.forEach(t => SFX.push({ t, k: 'thunk', g: .7, p: -.3 }));
for (let i = 0; i < 7; i++) SFX.push({ t: 4.8 + i * .5, k: 'thunk', g: .35, p: .3 });
for (let i = 0; i < 12; i++) SFX.push({ t: 8.5 + i * .26, k: 'tick', g: .5, p: .3 });

const TOPM = { wall: '#3a3d45', side: '#2a2c33', floor: '#24252a', ceil: '#1a1b1f' };
const BOTM = { wall: '#4b4036', side: '#382f28', floor: '#2d2620', ceil: '#201b17' };
function phase(t) { for (let i = PH.length - 1; i >= 0; i--) if (t >= PH[i][0]) return i; return 0; }
function nTop(t) { let n = 0; TB.forEach(b => { if (t >= b) n++; }); return n; }
function nBot(t) {
  if (t < 2.5) return 0; if (t < 4.6) return 1;
  if (t < 8.4) return Math.floor(lerp(1, 30, seg(t, 4.6, 8.0)));
  if (t < 12) return Math.floor(lerp(30, 100, seg(t, 8.4, 11.6)));
  return Math.floor(lerp(100, 365, E.io(seg(t, 12.1, 14.0))));
}
function tower(ctx, x, y, n, tint, a = 1, maxH = 380) {
  const cols = 6, bw = 40, rows = Math.ceil(n / cols), bh = Math.min(24, maxH / Math.max(1, rows));
  bricks(ctx, x, y, n, a, cols, bw, bh, tint);
  return y - rows * bh;
}
const CROUCH = pose({ t: .75, h: .2, lL1: .55, lL2: -.35, lR1: .3, lR2: -.5, aL1: .8, aL2: .5, aR1: 1.0, aR2: .7 });

function draw(ctx, t) {
  frameBase(ctx);
  const fin = seg(t, 0, .7), endK = seg(t, 15.2, 16.2), pa = fin * (1 - endK);
  const pi = phase(t), p = PH[pi];
  const l2 = seg(t, 16.4, 17.0);
  title(ctx, l2 > 0 ? [{ s: 'الحماس يبني يوم.' }, { s: 'العادة تبني عمر.', col: C.gold, k: l2, glow: 18 }] : [{ s: 'نفس الحلم.', k: seg(t, .15, .9) }], 1 - seg(t, 20.3, 20.9));

  // -------- TOP: motivation --------
  panel(ctx, PANEL.top, pa, (x, y, w, h) => {
    const R = room(ctx, x, y, w, h, Object.assign({}, TOPM, { window: { fx: .2, sky: t < 8.2 ? 'dusk' : 'night' } }));
    lamp(ctx, R, .55, '#cfd9ff', t < 4.4 ? .6 : .3);
    const gy = R.gy(.5), fx = x + w * .38, px = x + w * .64;
    const n = nTop(t), dust = seg(t, 4.6, 6) * (t < 8.4 || t > 10.6 ? 1 : 0);
    const tint = mixHex('#C9B79A', '#6b6862', t > 12 ? 1 : dust);
    ctx.save();
    const lastB = TB.filter(b => b <= t).pop() || 0, popk = E.back(seg(t, lastB, lastB + .15));
    tower(ctx, px, gy, n - 1, tint); if (n > 0) { const cols = 6, i = n - 1, row = Math.floor(i / cols), c = i % cols; ctx.globalAlpha = popk; bricks(ctx, px, gy, n, 1, cols, 40, 24, tint); }
    ctx.restore();
    // a few fallen bricks at day 365
    if (t > 12) for (let i = 0; i < 3; i++) { ctx.save(); ctx.translate(px + 110 + i * 38, gy + 10 + i * 6); ctx.rotate(.3 + i * .5); ctx.fillStyle = '#6b6862'; ctx.fillRect(-18, -10, 36, 20); ctx.restore(); }
    let P, o = {};
    if (t < 4.4) { const ph = t > 1.1 && t < 4.1 ? Math.abs(Math.sin((t - 1.1) * Math.PI / .233)) : 0; P = mixPose(STAND, CROUCH, ph); }
    else if (t < 8.4 || (t > 10.5 && t < 12)) P = 'sit';
    else if (t < 10.5) { const ph = t > 8.9 && t < 10.4 ? Math.abs(Math.sin((t - 8.9) * Math.PI / .23)) : 0; P = mixPose(STAND, CROUCH, ph); }
    else P = 'sad';
    if (P === 'sit') {
      fig(ctx, fx, gy, 250, { t: -.2, h: .35, lL1: 1.4, lL2: 1.55, lR1: 1.9, lR2: .4, aL1: -.5, aL2: -.3, aR1: .3, aR2: -2.4 }, { hip: [fx, gy - 12], ground: gy });
      // phone in hand
      phone(ctx, fx + 52, gy - 170, 1.1, .8, .3);
      txt(ctx, 'بكرة أكمل…', fx, y + 175, { size: 32, weight: 700, color: 'rgba(255,255,255,.75)', alpha: seg(t, 5, 5.4) * (t < 8.4 ? 1 : seg(t, 10.8, 11.2)) });
    } else if (P === 'sad') {
      fig(ctx, fx, gy, 250, { t: .22, h: .6, lL1: 2.3, lL2: .12, lR1: 2.15, lR2: .02, aL1: .75, aL2: 2.3, aR1: .65, aR2: 2.2 }, { hip: [fx, gy - 12], ground: gy, color: '#b9bec6' });
    } else fig(ctx, fx, gy, 250, P);
    if (t > 1.2 && t < 4.4) floatText(ctx, 'كله اليوم!', fx, y + 175, seg(t, 1.2, 3.2), '#ff8a5c', 36);
    panelLabel(ctx, R, 'الحماس', 'كل شيء في يوم… ثم يختفي');
    counter(ctx, R, 'الطوب', String(n), t > 4.6 ? C.red : C.white);
  });

  // -------- BOTTOM: consistency --------
  panel(ctx, PANEL.bot, pa, (x, y, w, h) => {
    const R = room(ctx, x, y, w, h, Object.assign({}, BOTM, { window: { fx: .2, sky: t < 12 ? 'dusk' : 'dawn' } }));
    lamp(ctx, R, .55, '#ffd59a', .5);
    const gy = R.gy(.5), fx = x + w * .38, px = x + w * .64;
    const n = nBot(t);
    if (t > 12) { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = rg(ctx, px, gy - 200, 0, 380, [`rgba(242,181,68,${.35 * seg(t, 12, 14)})`, 'rgba(0,0,0,0)']); ctx.fillRect(x, y, w, h); ctx.restore(); }
    const top = tower(ctx, px, gy, n, t > 12 ? mixHex('#C9B79A', '#F2C56A', seg(t, 12, 14)) : '#C9B79A', 1, 290);
    if (t < 14.2) {
      let P;
      if (t < 4.4) { const k = Math.sin(Math.PI * seg(t, 2.0, 3.0)); P = mixPose(STAND, CROUCH, k); }
      else { const k = Math.abs(Math.sin((t - 4.4) * Math.PI * (t < 8.4 ? 2 : t < 12 ? 3.8 : 5))); P = mixPose(pose({ aR1: -.2 }), CROUCH, k * .8); }
      fig(ctx, fx, gy, 250, P, { alpha: 1 - seg(t, 13.9, 14.2) });
    } else {
      const k = E.back(seg(t, 14.2, 14.6));
      fig(ctx, px, top, 130 * k + 1, pose({ aL1: 2.6, aL2: 2.9, aR1: -2.6, aR2: -2.9, h: -.15 }), { alpha: seg(t, 14.2, 14.4), glow: 'rgba(242,181,68,.8)', noShadow: true });
    }
    panelLabel(ctx, R, 'الاستمرارية', 'طوبة واحدة كل يوم', C.gold);
    counter(ctx, R, 'الطوب', String(n), C.gold);
  });

  if (pa > 0) { const k = seg(t, p[0], p[1]); timer(ctx, p[2], p[3], k, pa, pi > 0 ? 1 - seg(t, p[0], p[0] + .25) : 0); }

  if (t > 15.2) {
    crossroads(ctx, t, endK, (ctx, x, y, t, r) => {
      bricks(ctx, x + 50, y + 30, 18, r, 6, 16, 10, '#6b6862');
      fig(ctx, x - 40, y + 30, 120, { t: .22, h: .6, lL1: 2.3, lL2: .12, lR1: 2.15, lR2: .02, aL1: .75, aL2: 2.3, aR1: .65, aR2: 2.2 }, { hip: [x - 40, y + 24], ground: y + 30, color: '#9aa0aa', alpha: r });
      txt(ctx, '18', x, y - 150, { size: 48, weight: 900, color: C.red, alpha: seg(t, 17, 17.5) });
    }, (ctx, x, y, t, r) => {
      const n = Math.floor(365 * E.out(r));
      const top = tower(ctx, x, y + 30, n, '#F2C56A', r, 330);
      fig(ctx, x, top, 80, pose({ aL1: 2.6, aL2: 2.9, aR1: -2.6, aR2: -2.9 }), { alpha: seg(t, 16, 16.4), glow: 'rgba(242,181,68,.9)', noShadow: true });
      txt(ctx, '365', x + 195, y - 150, { size: 48, weight: 900, color: C.gold, alpha: seg(t, 17, 17.5), glow: 14 });
    });
    const bk = seg(t, 18.6, 19.2);
    if (bk > 0) {
      ctx.fillStyle = `rgba(0,0,0,${.55 * bk})`; ctx.fillRect(40, 455, 1000, 1275);
      logo(ctx, 540, 1060, 95, bk, seg(t, 18.7, 19.6));
      txt(ctx, 'مَفرَق', 540, 1225, { size: 64, font: 'Noto Naskh Arabic', alpha: bk });
      txt(ctx, 'طوبة اليوم… أهم من حماس بكرة.', 540, 1300, { size: 34, weight: 400, color: 'rgba(255,255,255,.75)', alpha: seg(t, 19.2, 19.7) });
    }
  }
  watermark(ctx, fin);
  const fo = seg(t, 20.5, 21); if (fo > 0) { ctx.fillStyle = `rgba(6,6,8,${fo})`; ctx.fillRect(0, 0, W, H); }
}
function mixHex(a, b, k) { const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16); const ch = s => Math.round(lerp((pa >> s) & 255, (pb >> s) & 255, k)); return '#' + ((1 << 24) | (ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).slice(1); }

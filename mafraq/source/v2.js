// V2 — نفس الليلة… صباح مختلف
var DUR = 21, MOOD = 'b', END = 15.4;
const PH = [[.8, 4.4, 'مساءً', '11:00'], [4.4, 8.2, 'فجراً', '2:30'], [8.2, 12, 'صباحاً', '7:00'], [12, 15.4, 'صباحاً', '8:30']];
var SFX = [{ t: .1, k: 'swell' }, { t: 4.4, k: 'tick' }, { t: 8.2, k: 'tick' }, { t: 12, k: 'tick' },
{ t: 8.25, k: 'alarm', g: 1, p: -.4 }, { t: 9.6, k: 'thunk', p: -.4 }, { t: 9.9, k: 'alarm', g: .8, p: -.4 }, { t: 11.0, k: 'thunk', p: -.4 }, { t: 11.2, k: 'alarm', g: .7, p: -.4 },
{ t: 8.3, k: 'alarm', g: .5, p: .4 }, { t: 8.75, k: 'thunk', p: .4 }, { t: 8.9, k: 'whoosh' }, { t: 12.2, k: 'thud' },
{ t: 2.2, k: 'paper', p: .4 }, { t: 3.4, k: 'paper', p: .4 },
{ t: 15.4, k: 'whoosh' }, { t: 16.4, k: 'hit' }, { t: 18.9, k: 'chime' }];
for (let i = 0; i < 8; i++) SFX.push({ t: 1.2 + i * .85, k: 'pop', g: .45, p: -.4 });

const TOPM = { wall: '#2d3242', side: '#222634', floor: '#1d1f27', ceil: '#15171e' };
const BOTM = { wall: '#4a3f36', side: '#382f28', floor: '#2b2520', ceil: '#1f1a16' };
const ICONS = ['♥', '▶', '★', '♥', '▶', '♥', '★', '▶'];
function phase(t) { for (let i = PH.length - 1; i >= 0; i--) if (t >= PH[i][0]) return i; return 0; }

function lying(ctx, b, s, t, o = {}) { // head on pillow + optional phone arm
  const hx = b.pillow[0], hy = b.pillow[1] - 6;
  ctx.fillStyle = o.color || C.white;
  if (o.phone) {
    const sh = [hx + 48, hy + 22], el = [sh[0] + 26, sh[1] - 52], ha = [el[0] - 26, el[1] - 26];
    ctx.strokeStyle = o.color || C.white; ctx.lineWidth = 13; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(...sh); ctx.lineTo(...el); ctx.lineTo(...ha); ctx.stroke();
    phone(ctx, ha[0] - 6, ha[1] - 8, 1.25, .9 + .1 * Math.sin(t * 9), -.5);
    // screen light on face
    ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = rg(ctx, hx, hy, 0, 60, ['rgba(120,170,255,.55)', 'rgba(0,0,0,0)']); ctx.fillRect(hx - 60, hy - 60, 120, 120); ctx.restore();
  }
  ctx.fillStyle = rg(ctx, hx - 6, hy - 7, 2, 22, ['#fff', o.color || C.white, '#bfc3c9']);
  ctx.beginPath(); ctx.arc(hx, hy, 19, 0, 7); ctx.fill();
}
function clock(ctx, x, y, s, ring, t, txtc = '#ff5a4f') {
  const sh = ring ? Math.sin(t * 60) * 4 : 0;
  ctx.save(); ctx.translate(x + sh, y);
  ctx.fillStyle = '#16171b'; ctx.beginPath(); ctx.roundRect(-38 * s, -40 * s, 76 * s, 40 * s, 8 * s); ctx.fill();
  txt(ctx, '7:00', 0, -20 * s, { size: 24 * s, weight: 700, color: txtc, glow: ring ? 14 : 6 });
  if (ring) { ctx.strokeStyle = 'rgba(255,90,79,.7)'; ctx.lineWidth = 3; for (const d of [-1, 1]) { ctx.beginPath(); ctx.arc(d * 46 * s, -22 * s, 10 * s, d > 0 ? -1 : 2.1, d > 0 ? 1 : 4.2); ctx.stroke(); } }
  ctx.restore();
}

function draw(ctx, t) {
  frameBase(ctx);
  const fin = seg(t, 0, .7), endK = seg(t, 15.2, 16.2), pa = fin * (1 - endK);
  const pi = phase(t), p = PH[pi];
  const l2 = seg(t, 16.4, 17.0);
  title(ctx, l2 > 0 ? [{ s: 'نفس الليلة.' }, { s: 'صباح مختلف.', col: C.gold, k: l2, glow: 18 }] : [{ s: 'نفس الليلة.', k: seg(t, .15, .9) }], 1 - seg(t, 20.3, 20.9));

  // -------- TOP: scroller --------
  panel(ctx, PANEL.top, pa, (x, y, w, h) => {
    const sky = t < 8.2 ? 'night' : 'day';
    const R = room(ctx, x, y, w, h, Object.assign({}, TOPM, { window: { fx: .72, sky } }));
    if (t >= 12) lamp(ctx, R, .5, '#cfd9ff', .25);
    const gy = R.gy(.55), bx = x + 140;
    const b = bed(ctx, bx, gy, 360, 1.35, '#2b3a63');
    ctx.fillStyle = '#2a2622'; ctx.fillRect(bx + 380, gy - 70, 70, 70); // nightstand
    clock(ctx, bx + 415, gy - 70, 1, t > 8.2 && t < 12 && (t < 9.6 || (t > 9.9 && t < 11) || t > 11.2), t);
    if (t < 12) {
      const ph = t < 8.2;
      lying(ctx, b, 1, t, { phone: ph });
      blanket(ctx, b, 1.35, 1);
      // snooze arm
      if (!ph) { for (const st of [9.3, 10.7]) { const k = Math.sin(Math.PI * seg(t, st, st + .6)); if (k > 0) { ctx.strokeStyle = C.white; ctx.lineWidth = 13; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(b.pillow[0] + 60, b.pillow[1] + 20); ctx.lineTo(lerp(b.pillow[0] + 90, bx + 405, k), lerp(b.pillow[1] + 20, gy - 82, k)); ctx.stroke(); } }
        zzz(ctx, b.pillow[0] + 20, b.pillow[1] - 30, t, .8); }
      // floating like icons from phone
      if (ph) for (let i = 0; i < 8; i++) { const k = seg(t, 1.2 + i * .85, 2.4 + i * .85); if (k > 0 && k < 1) txt(ctx, ICONS[i], b.pillow[0] + 40 + (rnd(i) - .5) * 60, b.pillow[1] - 120 - 90 * k, { size: 34, font: 'DejaVu Sans', color: i % 3 === 0 ? '#ff5f7e' : '#8fb8ff', alpha: 1 - k }); }
      const sn = t < 9.6 ? 0 : t < 11 ? 1 : 2;
      if (!ph && sn > 0) txt(ctx, sn == 1 ? 'غفوة' : 'غفوة ثانية', bx + 415, gy - 140, { size: 30, weight: 900, color: C.red, alpha: .9 });
    } else {
      const fx = x + w * .62, g2 = R.gy(.6), k = E.out(seg(t, 12, 12.4));
      blanket(ctx, b, 1.35, .3);
      fig(ctx, fx, g2, 250, slump(pose({ aR1: -.6, aR2: -2.6, aL1: .1, aL2: .2 }), 1, 1), { alpha: k });
      floatText(ctx, 'متأخر 40 دقيقة', x + w * .36, y + 300, seg(t, 12.5, 15.2), C.red, 34);
    }
    panelLabel(ctx, R, '"خمس دقايق بس"', 'الجوال في السرير');
    counter(ctx, R, 'ساعات النوم', t < 8.2 ? '—' : '4.5', t < 8.2 ? C.gray : C.red);
  });

  // -------- BOTTOM: reader --------
  panel(ctx, PANEL.bot, pa, (x, y, w, h) => {
    const sky = t < 8.2 ? 'night' : 'dawn';
    const R = room(ctx, x, y, w, h, Object.assign({}, BOTM, { window: { fx: .72, sky } }));
    const gy = R.gy(.55), bx = x + 140;
    if (t < 4.4) lamp(ctx, R, .2, '#ffd59a', .55); else if (t >= 8.2) lamp(ctx, R, .5, '#ffe1b0', .35 * seg(t, 8.8, 9.4));
    // phone charging far away
    table(ctx, x + w * .8, gy - 10, 110, 80); phone(ctx, x + w * .8, gy - 98, 1, 0, 1.57);
    const b = bed(ctx, bx, gy, 360, 1.35, '#7a4f2f');
    ctx.fillStyle = '#2a2622'; ctx.fillRect(bx + 380, gy - 70, 70, 70);
    clock(ctx, bx + 415, gy - 70, 1, t > 8.2 && t < 8.75, t);
    if (t < 4.4) {
      // sitting up reading
      const hip = [b.pillow[0] + 30, b.top + 4];
      const H = fig(ctx, 0, 0, 230, { t: -.12, h: .25, lL1: 1.57, lL2: 1.57, lR1: 1.57, lR2: 1.57, aL1: .5, aL2: -.9, aR1: .7, aR2: -.6 }, { hip, noShadow: true });
      blanket(ctx, b, 1.35, .9);
      const bk = [(H.handL[0] + H.handR[0]) / 2 + 8, (H.handL[1] + H.handR[1]) / 2 - 6];
      ctx.save(); ctx.translate(...bk); ctx.rotate(-.25);
      ctx.fillStyle = '#7a2e2e'; ctx.fillRect(-26, -18, 52, 36); ctx.fillStyle = '#f1ead8'; ctx.fillRect(-23, -15, 22, 30); ctx.fillRect(1, -15, 22, 30); ctx.restore();
      if (t > 2.2) { const pg = seg(t, 2.2, 2.5) + seg(t, 3.4, 3.7); }
    } else if (t < 8.75) {
      lying(ctx, b, 1, t, {}); blanket(ctx, b, 1.35, 1);
      if (t < 8.2) zzz(ctx, b.pillow[0] + 20, b.pillow[1] - 30, t, .9);
    } else {
      blanket(ctx, b, 1.35, .3);
      const fx = t < 12 ? x + w * .6 : lerp(x + w * .6, x + w * 1.1, E.in(seg(t, 13.2, 15.2))), g2 = R.gy(.6);
      const k = E.out(seg(t, 8.75, 9.1));
      let P;
      if (t < 12) { const st = Math.sin(Math.PI * seg(t, 9.2, 10.6)); P = pose({ aL1: lerp(.12, 2.9, st), aL2: lerp(.06, 3.0, st), aR1: lerp(-.12, -2.9, st), aR2: lerp(-.06, -3.0, st), h: -.2 * st }); }
      else P = t < 13.2 ? pose({ h: -.1, aR1: -.3, aR2: -.2 }) : walk((t - 13.2) * 9, 1, 1);
      fig(ctx, fx, g2, 250, P, { alpha: k, glow: t > 12 ? 'rgba(242,181,68,.35)' : null });
      if (t > 12) floatText(ctx, 'جاهز قبل الكل', x + w * .36, y + 300, seg(t, 12.3, 15.2), C.gold, 34);
    }
    panelLabel(ctx, R, 'كتاب ثم نوم', 'الجوال خارج السرير', C.gold);
    counter(ctx, R, 'ساعات النوم', t < 8.2 ? '—' : '7.5', t < 8.2 ? C.gray : C.gold);
  });

  if (pa > 0) { const k = seg(t, p[0], p[1]); timer(ctx, p[2], p[3], k, pa, pi > 0 ? 1 - seg(t, p[0], p[0] + .25) : 0); }

  if (t > 15.2) {
    crossroads(ctx, t, endK, (ctx, x, y, t, r) => {
      ctx.save(); ctx.globalAlpha = .6 * r; ctx.fillStyle = 'rgba(120,130,150,.25)'; ctx.beginPath(); ctx.arc(x, y - 210, 70, 0, 7); ctx.arc(x + 60, y - 190, 50, 0, 7); ctx.arc(x - 60, y - 190, 50, 0, 7); ctx.fill(); ctx.restore();
      fig(ctx, x + Math.sin(t) * 6, y + 30, 150, slump(walk(t * 4, -1, .45), -1, 1), { color: '#9aa0aa', alpha: r });
      txt(ctx, '4.5', x, y - 220, { size: 44, weight: 900, color: C.red, alpha: seg(t, 17, 17.5) });
    }, (ctx, x, y, t, r) => {
      fig(ctx, x, y + 30, 150, walk(t * 7, 1, 1), { alpha: r, glow: 'rgba(242,181,68,.7)' });
      txt(ctx, '7.5', x, y - 220, { size: 44, weight: 900, color: C.gold, alpha: seg(t, 17, 17.5), glow: 14 });
    });
    const bk = seg(t, 18.6, 19.2);
    if (bk > 0) {
      ctx.fillStyle = `rgba(0,0,0,${.55 * bk})`; ctx.fillRect(40, 455, 1000, 1275);
      logo(ctx, 540, 1060, 95, bk, seg(t, 18.7, 19.6));
      txt(ctx, 'مَفرَق', 540, 1225, { size: 64, font: 'Noto Naskh Arabic', alpha: bk });
      txt(ctx, 'آخر ساعة في يومك… تقرر أول ساعة في بكرة.', 540, 1300, { size: 32, weight: 400, color: 'rgba(255,255,255,.75)', alpha: seg(t, 19.2, 19.7) });
    }
  }
  watermark(ctx, fin);
  const fo = seg(t, 20.5, 21); if (fo > 0) { ctx.fillStyle = `rgba(6,6,8,${fo})`; ctx.fillRect(0, 0, W, H); }
}

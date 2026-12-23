'use strict';
/* =====================  SÉQUENCES 4 (réalisations) et 5 (confiance)  ===================== */

/* socle commun des 4 plans « réalisations » : légende fixe, fenêtre, pastille de mention, numéro fantôme */
function siteBase(cam, S, animateCaption) {
  const at = animateCaption ? { a: .1, b: .22, c: .34, d: .46 } : { a: -9, b: -9, c: -9, d: -9 };
  const cap = new KineticText(cam, { top: 228, size: 58, lh: 1.04, words: animateCaption ? [
    { t: 'DÉCOUVREZ', at: at.a, mode: 'mask', dur: .32, br: 1 }, { t: 'NOS', at: at.b, mode: 'slideL', dur: .3 }, { t: 'PROJETS.', at: at.c, mode: 'punch', dur: .3, color: CORAL }] : [
    { t: 'DES SOLUTIONS WEB', at: at.a, mode: 'mask', dur: .32, br: 1 }, { t: 'POUR', at: at.b, mode: 'slideL', dur: .3 }, { t: 'DIFFÉRENTS', at: at.c, mode: 'snap', dur: .3 }, { t: 'BESOINS.', at: at.d, mode: 'punch', dur: .3, color: CORAL }] });
  const ghost = ghostNumber(cam, S.num, 1210); cam.appendChild(ghost);
  const lay1 = el('div', 'abs', `left:120px;top:430px;width:880px;height:660px;border-radius:30px;background:${S.c1};opacity:0`);
  const lay2 = el('div', 'abs', `left:60px;top:470px;width:880px;height:660px;border-radius:30px;background:${S.c2};opacity:0`);
  cam.append(lay1, lay2);
  const mw = new BrowserMockup(cam, { x: 90, y: 400, w: SITE_W, h: 700, url: S.url, img: S.img });
  const pill = el('div', 'pill', `left:0;top:1150px;width:1080px;text-align:center;background:none;border:none`, `<span style="display:inline-block;padding:15px 34px;border-radius:46px;font-size:${S.pillSize || 34}px;font-weight:800;color:#fff;background:rgba(255,255,255,.13);border:2px solid rgba(255,255,255,.32);white-space:nowrap"><b style="color:${S.accent || CORAL}">${S.name}</b> — ${S.tag}</span>`);
  cam.appendChild(pill);
  return { cap, ghost, mw, pill, lay1, lay2 };
}
const pillAnim = (p, u, t0, out) => { const q = E.out3(clamp((u - t0) / .35)); p.style.clipPath = `inset(0 ${(1 - q) * 100}% 0 0)`; p.style.opacity = q > 0 ? (out === undefined ? 1 : 1 - out) : 0; };

/* ---------- 04A — CAMEROUN 360 (11–13 s) ---------- */
defScene('siteA', T0('siteA'), T1('siteA'), { ts: 2 / sl('siteA'), pal: 'green', trans: 'zoom', tr: .4, build(cam) {
  const S = { num: '01', c1: 'rgba(240,180,41,.55)', c2: 'rgba(106,72,208,.55)', url: 'cameroun360.vercel.app', img: 'assets/cameroun360.jpg', name: 'CAMEROUN 360', tag: 'SITE VITRINE', accent: '#f0b429' };
  const B = siteBase(cam, S, true), mw = B.mw;
  const sp = spotlight(mw.pg, sx(70), sx(950), sx(800), sx(416));
  const KF = [{ t: 0, v: { cx: sx(330), cy: sx(250), z: 1.4 } }, { t: .45, v: { cx: sx(330), cy: sx(250), z: 1.4 }, e: E.lin }, { t: .95, v: { cx: sx(470), cy: sx(1160), z: 1.06 }, e: E.io3 }, { t: 1.5, v: { cx: sx(470), cy: sx(1160), z: 1.22 }, e: E.io2 }];
  return { update(t, u) {
    B.cap.update(u);
    const en = P(u, 0, .4, E.out5), ex = P(u, 1.55, .45, E.io3);
    mw.win.style.opacity = (1 - P(u, 1.85, .15, E.lin));
    tf(mw.win, { persp: 1800, x: (1 - en) * -1200, ry: lerp(62, -8, en) + 5 * ex, rx: 4 * ex, op: Math.min(1, u * 12) * (1 - P(u, 1.85, .15, E.lin)) });
    const k = keys(u, KF); mw.focus(k.cx, k.cy, k.z);
    const sv = P(u, 1.0, .35, E.out5); sp.style.opacity = sv * (1 - ex); sp.style.transform = `scale(${lerp(1.18, 1, sv)})`;
    tf(mw.chrome, { x: -110 * ex, y: -150 * ex, r: -5 * ex });  tf(mw.view, { x: 90 * ex, y: 110 * ex, r: 3 * ex });
    B.lay1.style.opacity = ex * .9; B.lay2.style.opacity = ex * .9; tf(B.lay1, { x: 120 * ex, y: 90 * ex, r: 4 * ex }); tf(B.lay2, { x: -130 * ex, y: 130 * ex, r: -4 * ex });
    pillAnim(B.pill, u, .3, ex); tf(B.ghost, { x: lerp(160, -60, P(u, 0, 2, E.lin)), op: .9 * (1 - ex) });
    tf(cam, { s: 1 + .03 * P(u, 0, 2, E.lin) });
  } };
} });

/* ---------- 04B — FORMATION CLAUDE (13–15 s) ---------- */
defScene('siteB', T0('siteB'), T1('siteB'), { ts: 2 / sl('siteB'), pal: 'mint', trans: 'slideDiag', tr: .45, build(cam) {
  const S = { num: '03', c1: 'rgba(76,195,138,.5)', c2: 'rgba(106,72,208,.55)', url: 'formation-claude.vercel.app', img: 'assets/formation.jpg', name: 'FORMATION CLAUDE', tag: 'PLATEFORME DE FORMATION', accent: '#4cc38a', pillSize: 32 };
  const B = siteBase(cam, S, false), mw = B.mw;
  const bd = bands(mw.pg, 'assets/formation.jpg', SITE_W, sx(70), sx(3085), sx(800), sx(390), 4, '#fff6e5'); bd.wrap.style.opacity = 0;
  const cells = []; for (let i = 0; i < 30; i++) { const c = el('div', 'abs', `left:${(i % 6) * 150}px;top:${Math.floor(i / 6) * 131}px;width:151px;height:132px;background:linear-gradient(135deg,#0d1445,#1b2a8f)`); mw.view.appendChild(c); cells.push(c); }
  const KF = [{ t: 0, v: { cx: sx(470), cy: sx(330), z: 1.0 } }, { t: .4, v: { cx: sx(470), cy: sx(330), z: 1.0 }, e: E.lin }, { t: .95, v: { cx: sx(470), cy: sx(3290), z: 1.14 }, e: E.io3 }, { t: 1.55, v: { cx: sx(470), cy: sx(3290), z: 1.0 }, e: E.io2 }];
  return { update(t, u) {
    const en = P(u, 0, .35, E.out5), ex = P(u, 1.55, .45, E.io3);
    tf(mw.win, { persp: 1800, s: lerp(.9, 1, en) * lerp(1, .84, ex), y: -30 * ex, ry: -6 * ex, rx: 3 * ex, op: 1 - P(u, 1.9, .1, E.lin) });
    cells.forEach((c, i) => { const d = rnd(i * 3.1) * .28, p = P(u, d, .22, E.in2); tf(c, { s: 1 - p, op: 1 - p * .2 }); c.style.display = u > .55 ? 'none' : 'block'; });
    const k = keys(u, KF); mw.focus(k.cx, k.cy, k.z);
    bd.wrap.style.opacity = u > .9 ? 1 : 0;
    bd.arr.forEach((b, i) => { const p = P(u, .95 + i * .1, .4, E.out5); tf(b, { x: (i % 2 ? -1 : 1) * (1 - p) * 640, op: Math.min(1, p * 4) }); });
    B.lay1.style.opacity = ex * .9; B.lay2.style.opacity = ex * .9; tf(B.lay1, { x: 140 * ex, y: 70 * ex, r: 5 * ex }); tf(B.lay2, { x: -120 * ex, y: 110 * ex, r: -5 * ex });
    pillAnim(B.pill, u, .15, ex); tf(B.ghost, { x: lerp(160, -60, P(u, 0, 2, E.lin)), op: .9 * (1 - ex) });
    tf(cam, { s: 1 + .02 * P(u, 0, 2, E.lin) });
  } };
} });

/* ---------- 04C — TIMAINI COURSES (15–17 s) ---------- */
defScene('siteC', T0('siteC'), T1('siteC'), { ts: 2 / sl('siteC'), pal: 'blue', trans: 'wipeUp', tr: .4, build(cam) {
  const S = { num: '04', c1: 'rgba(255,138,31,.55)', c2: 'rgba(106,72,208,.55)', url: 'timaini-courses.vercel.app', img: 'assets/daryl.jpg', name: 'TIMAINI COURSES', tag: 'PROJET DE DÉMONSTRATION', accent: '#ffb06b', pillSize: 30 };
  const B = siteBase(cam, S, false), mw = B.mw;
  const strip = el('div', 'abs', `left:${sx(80)}px;top:${sx(966)}px;width:${sx(780)}px;height:${sx(256)}px;overflow:hidden;background:#ede1d5`); mw.pg.appendChild(strip);
  const track = el('div', 'abs', `left:0;top:0;width:${sx(780) * 3}px;height:${sx(256)}px`); strip.appendChild(track);
  for (let i = 0; i < 3; i++) track.appendChild(el('div', 'abs', `left:${i * sx(780)}px;top:0;width:${sx(780)}px;height:${sx(256)}px;background:url(assets/daryl.jpg) ${-sx(80)}px ${-sx(966)}px / ${SITE_W}px auto no-repeat`));
  const badge = el('div', 'abs', 'left:390px;top:610px;width:300px;height:300px;border-radius:50%;background:#ede1d5;box-shadow:0 40px 90px rgba(0,0,0,.5),0 0 0 10px rgba(255,255,255,.25),0 0 110px rgba(255,138,31,.7);overflow:hidden;display:flex;align-items:center;justify-content:center', '<img src="assets/product.png" style="height:300px;margin-top:20px">');
  cam.appendChild(badge);
  const cart = el('div', 'abs', 'left:812px;top:440px;width:120px;height:120px;border-radius:50%;background:#fff;box-shadow:0 20px 50px rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center', IC.cart('#1a2fb8'));
  const cnt = el('div', 'abs', 'right:-8px;top:-8px;width:50px;height:50px;border-radius:50%;background:#ff3b5c;color:#fff;font-weight:900;font-size:30px;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 20px rgba(0,0,0,.4)', '1'); cart.appendChild(cnt); cam.appendChild(cart);
  const KF = [{ t: 0, v: { cx: sx(470), cy: sx(300), z: 1.0 } }, { t: .95, v: { cx: sx(470), cy: sx(300), z: 1.0 }, e: E.lin }, { t: 1.45, v: { cx: sx(470), cy: sx(1090), z: 1.12 }, e: E.io3 }];
  return { update(t, u) {
    const wp = P(u, .35, .5, E.out5), ex = P(u, 1.6, .4, E.io3);
    tf(mw.win, { persp: 1800, s: lerp(.5, 1, wp) * lerp(1, .93, ex), y: (1 - wp) * 40, op: clamp((u - .35) / .1) * (1 - P(u, 1.9, .1, E.lin)) });
    const bp = P(u, 0, .35, E.snap), bm = P(u, .4, .5, E.io3);
    tf(badge, { x: lerp(0, -370, bm), y: lerp(0, -230, bm), r: (1 - bp) * -40 + bm * 0, s: lerp(.3, 1, bp) * lerp(1, .42, bm), op: clamp(u * 8) });
    const k = keys(u, KF); mw.focus(k.cx, k.cy, k.z);
    tf(track, { x: -sx(780) * P(u, 1.0, .65, E.io3) });
    const cp = P(u, 1.5, .4, E.snap), bump = u > 1.75 ? 1 + .14 * Math.exp(-(u - 1.75) * 12) * Math.cos((u - 1.75) * 40) : 1;
    tf(cart, { s: cp * bump, r: (1 - cp) * -30, op: clamp((u - 1.5) / .08) * (1 - P(u, 1.85, .15, E.lin)) });
    cnt.style.transform = `scale(${P(u, 1.7, .25, E.snap)})`;
    pillAnim(B.pill, u, .15, ex); tf(B.ghost, { x: lerp(160, -60, P(u, 0, 2, E.lin)), op: .9 * (1 - ex) });
    B.lay1.style.opacity = ex * .8; B.lay2.style.opacity = ex * .8; tf(B.lay1, { x: 100 * ex, y: 80 * ex, r: 5 * ex }); tf(B.lay2, { x: -100 * ex, y: 100 * ex, r: -5 * ex });
    tf(cam, { s: 1 + .03 * P(u, 0, 2, E.lin), r: -1.2 * ex });
  } };
} });

/* ---------- 04D — PORTFOLIO RYAN (17–19 s) ---------- */
defScene('siteD', T0('siteD'), T1('siteD'), { ts: 2 / sl('siteD'), pal: 'lime', trans: 'rotate', tr: .45, build(cam) {
  const S = { num: '02', c1: 'rgba(200,244,50,.5)', c2: 'rgba(106,72,208,.55)', url: 'ryantchuisseu.vercel.app', img: 'assets/portfolio.jpg', name: 'PORTFOLIO RYAN', tag: 'PROJET PERSONNEL', accent: '#c8f432' };
  const B = siteBase(cam, S, false), mw = B.mw;
  const bd = bands(mw.pg, 'assets/portfolio.jpg', SITE_W, sx(60), sx(1375), sx(820), sx(520), 5, '#eeefe9'); bd.wrap.style.opacity = 0;
  const chips = ['POWER BI', 'EXPLAINABLE AI', 'WEBSITES'].map((tx, i) => { const c = el('div', 'abs', `left:0;top:${520 + i * 190}px;padding:14px 30px;border-radius:40px;background:#c8f432;color:#101820;font-weight:900;font-size:36px;white-space:nowrap;box-shadow:0 20px 40px rgba(0,0,0,.4)`, tx); cam.appendChild(c); return c; });
  const KF = [{ t: 0, v: { cx: sx(470), cy: sx(330), z: 1.0 } }, { t: .4, v: { cx: sx(470), cy: sx(330), z: 1.0 }, e: E.lin }, { t: 1.0, v: { cx: sx(470), cy: sx(1620), z: 1.22 }, e: E.io3 }, { t: 1.55, v: { cx: sx(470), cy: sx(1620), z: 1.12 }, e: E.io2 }];
  return { update(t, u) {
    const en = P(u, 0, .4, E.out5), ex = P(u, 1.55, .45, E.io3);
    tf(mw.win, { persp: 1800, x: (1 - en) * 1200 + ex * 0, y: lerp(0, 150, ex), ry: lerp(-60, 8, en) * (1 - ex) , s: lerp(1, .42, ex), op: Math.min(1, u * 12) });
    const k = keys(u, KF); mw.focus(k.cx, k.cy, k.z);
    bd.wrap.style.opacity = u > 1.0 ? 1 : 0;
    bd.arr.forEach((b, i) => { const p = P(u, 1.0 + i * .07, .4, E.out5); tf(b, { x: (i % 2 ? 1 : -1) * (1 - p) * 700, op: Math.min(1, p * 4) }); });
    chips.forEach((c, i) => { const sp = [1.0, 1.6, 2.3][i], p = clamp((u - 1.0) / .75); tf(c, { x: lerp(1200, -700, p) * sp - (sp - 1) * 400, op: p > 0 && p < 1 ? 1 : 0 }); });
    pillAnim(B.pill, u, .2, ex); tf(B.ghost, { x: lerp(160, -60, P(u, 0, 2, E.lin)), op: .9 * (1 - ex) });
    B.lay1.style.opacity = ex * .7; tf(B.lay1, { x: 60 * ex, y: 60 * ex });
    tf(cam, { s: 1 + .02 * P(u, 0, 2, E.lin) });
  } };
} });

/* ---------- SÉQUENCE 05 — CONFIANCE (19–22 s) ---------- */
defScene('confiance', T0('confiance'), T1('confiance'), { warp: WRP([[0, 0], [1.4, 1.3], [sl('confiance'), 2.1]]), pal: 'violet', trans: 'circle', tx: 540, ty: 900, tr: .5, build(cam) {
  const wrap = el('div', 'abs', 'inset:0;perspective:1800px'); cam.appendChild(wrap);
  const cd = el('div', 'abs', 'inset:0;transform-style:preserve-3d'); wrap.appendChild(cd);
  const card = el('div', 'glass', 'left:70px;top:500px;width:940px;height:690px;border-radius:44px;background:rgba(255,255,255,.1)'); cd.appendChild(card);
  const POS = [[100, 530], [550, 530], [100, 860], [550, 860]], FROM = [[-900, -1000, -30], [900, -1000, 30], [-900, 1000, 28], [900, 1000, -28]];
  const SRC = [['cameroun360.vercel.app', 'cameroun360_top'], ['formation-claude.vercel.app', 'formation_top'], ['timaini-courses.vercel.app', 'daryl_top'], ['ryantchuisseu.vercel.app', 'portfolio_top']];
  const minis = SRC.map(([url, img], i) => { const m = new BrowserMockup(cd, { x: POS[i][0], y: POS[i][1], w: 400, h: 300, url, img: `assets/${img}.jpg` }); m.win.style.borderRadius = '18px'; return m; });
  const num = el('div', 'abs', 'left:0;width:1080px;top:232px;text-align:center;font-weight:900;letter-spacing:-.04em;line-height:1;color:#fff;white-space:nowrap', '<span class="n" style="font-size:180px;color:#ff6f7d">0</span><span style="font-size:56px;margin-left:18px">RÉALISATIONS</span>'); cam.appendChild(num);
  const nn = num.querySelector('.n');
  const txt = new KineticText(cam, { top: 1240, size: 70, lh: 1.02, words: [
    { t: 'LEUR', at: .7, mode: 'mask', dur: .35, out: { at: 2.6, mode: 'left' } }, { t: 'CONFIANCE', at: .85, mode: 'slideL', dur: .3, br: 1, color: CORAL, out: { at: 2.6, mode: 'left' } },
    { t: 'COMPTE', at: 1.0, mode: 'snap', dur: .3, out: { at: 2.6, mode: 'left' } }, { t: 'POUR', at: 1.12, mode: 'mask', dur: .3, out: { at: 2.6, mode: 'left' } },
    { t: 'NOUS.', at: 1.24, mode: 'punch', dur: .3, color: CORAL, out: { at: 2.6, mode: 'left' } }] });
  const us = document.createElementNS(svgNS, 'svg'); us.setAttribute('viewBox', '0 0 1080 1920'); us.style.cssText = 'position:absolute;left:0;top:0;width:1080px;height:1920px';
  const up = document.createElementNS(svgNS, 'path'); up.setAttribute('d', 'M300 1440 C460 1424,640 1456,800 1436'); up.setAttribute('pathLength', '1'); up.setAttribute('fill', 'none'); up.setAttribute('stroke', CORAL); up.setAttribute('stroke-width', '9'); up.setAttribute('stroke-linecap', 'round'); us.appendChild(up); cam.appendChild(us);
  return { update(t, u) {
    minis.forEach((m, i) => { const p = P(u, i * .06, .5, E.out5); tf(m.win, { x: FROM[i][0] * (1 - p), y: FROM[i][1] * (1 - p), r: FROM[i][2] * (1 - p), s: lerp(.5, 1, p), op: Math.min(1, p * 4) }); });
    const tp = P(u, .5, .5, E.io3), out = P(u, 2.5, .5, E.io3);
    card.style.opacity = P(u, .2, .3, E.out2) * (1 - out);
    cd.style.transform = `rotateX(${8 * tp * (1 - out)}deg) rotateY(${-14 * tp + out * 90}deg) scale(${lerp(1, 1.02, tp)}) translateY(${-20 * tp}px)`; cd.style.opacity = 1 - out * out;
    nn.textContent = String(Math.round(4 * P(u, .9, .6, E.out3))); tf(num, { s: 1 + .06 * Math.exp(-(u - 1.7) * 9) * (u > 1.7 ? 1 : 0), op: P(u, .5, .3, E.out2) * (1 - out) });
    txt.update(u); drawPath(up, P(u, 1.6, .4, E.io2)); us.style.opacity = 1 - P(u, 2.6, .2, E.lin);
    tf(cam, { s: 1 + .03 * P(u, 0, 3, E.lin) });
  } };
} });

'use strict';
/* =====================  SÉQUENCES 1 à 3  ===================== */

/* ---------- SÉQUENCE 01 — HOOK : « Votre projet mérite un site professionnel. » ---------- */
defScene('hook', T0('hook'), T1('hook'), { pal: 'night', build(cam, root) {
  const stk = new StockLayer(root, { name: 'hook', t0: T0('hook'), len: sl('hook'), op: .85, y: 330, s: 1, fade: 800, shade: [.55, .25, .35] });
  const bar1 = el('div', 'abs', 'left:0;top:700px;width:2600px;height:320px;background:linear-gradient(90deg,#ff5b73,#ffa869)');
  const bar2 = el('div', 'abs', 'left:0;top:1040px;width:2600px;height:110px;background:linear-gradient(90deg,#6a48d0,#9b7bff)');
  cam.append(bar1, bar2);
  const t = new KineticText(cam, { top: 400, size: 84, lh: .95, words: [
    { t: 'VOTRE PROJET', at: .12, mode: 'mask', dur: .34, size: 84, br: 1, color: '#cfd6ff' },
    { t: 'MÉRITE', at: .72, mode: 'slice', dur: .42, size: 210, br: 1 },
    { t: 'UN SITE', at: 1.1, mode: 'punch', dur: .32, size: 190, color: CORAL, br: 1 },
    { t: 'PROFESSIONNEL.', at: 1.5, mode: 'split', dur: .5, size: 104 }] });
  const ul = el('div', 'abs', `left:140px;top:1010px;width:800px;height:12px;border-radius:6px;background:linear-gradient(90deg,${CORAL},${ORANGE});transform-origin:0 50%`); cam.appendChild(ul);
  return { update(t_, u) {
    stk.update(t_);
    const a = P(u, 0, .32, E.io2), b = P(u, .07, .32, E.io2);
    tf(bar1, { x: lerp(-2100, 1500, a), r: -16 }); tf(bar2, { x: lerp(2000, -2800, b), r: -16 });
    t.update(u);
    const gl = u >= 1.9 ? Math.exp(-(u - 1.9) * 3.2) : 0; t.words[3].chars.forEach(c => c.style.filter = `drop-shadow(0 0 ${30 * gl}px rgba(255,120,120,.95))`);
    ul.style.transform = `scaleX(${P(u, 2.0, .45, E.out5)})`;
    tf(cam, { s: 1 + .1 * P(u, 0, sl('hook'), E.lin) });
  } };
} });

/* ---------- SÉQUENCE 02 — LE PROBLÈME (3–7 s) ---------- */
const WP = WRP([[0, 0], [lr('probleme', 2), .1], [lr('probleme', 2) + 1.7, 1.2], [lr('probleme', 2) + 1.95, 1.5], [lr('probleme', 3) - .1, 2.0], [lr('probleme', 3) + .65, 2.6], [sl('probleme') - .9, 3.4], [sl('probleme'), 4.0]]);
defScene('probleme', T0('probleme'), T1('probleme'), { warp: WP, pal: 'violet', trans: 'circle', tx: 540, ty: 1330, tr: .5, build(cam, root) {
  const stk = new StockLayer(root, { name: 'probleme', t0: T0('probleme'), len: sl('probleme'), op: .55, shade: [.78, .62, .72] });
  const cap = new KineticText(cam, { top: 232, size: 76, lh: 1, words: [
    { t: 'VOS CLIENTS VOUS', at: .1, mode: 'mask', dur: .3, br: 1, out: { at: 1.2, mode: 'up' } },
    { t: 'CHERCHENT', at: .35, mode: 'snap', dur: .3, out: { at: 1.2, mode: 'up' } }, { t: 'EN LIGNE.', at: .62, mode: 'punch', dur: .3, color: CORAL, out: { at: 1.2, mode: 'up' } }] });
  const cap2 = new KineticText(cam, { top: 232, size: 76, lh: 1, words: [
    { t: 'QUE TROUVENT-ILS', at: 1.3, mode: 'mask', dur: .3, br: 1, out: { at: 3.5, mode: 'up' } }, { t: 'SUR VOUS ?', at: 1.45, mode: 'split', dur: .45, color: CORAL, out: { at: 3.5, mode: 'up' } }] });
  const ps = el('div', 'abs', 'left:0;top:470px;width:1080px;height:1000px;perspective:1600px'); cam.appendChild(ps);
  const phone = el('div', 'abs', 'left:340px;top:100px;width:400px;height:780px;border-radius:62px;background:#0a0f26;border:10px solid #2b3466;box-shadow:0 60px 120px rgba(0,0,0,.55),0 0 90px rgba(106,72,208,.5);transform-style:preserve-3d');
  const scr = el('div', 'abs', 'inset:0;border-radius:52px;background:#f3f5ff;overflow:hidden');
  const notch = el('div', 'abs', 'left:50%;top:14px;width:120px;height:30px;margin-left:-60px;background:#000;border-radius:16px;z-index:3');
  const sbar = el('div', 'abs', 'left:26px;right:26px;top:80px;height:78px;border-radius:39px;background:#fff;box-shadow:0 12px 30px rgba(40,50,120,.2);display:flex;align-items:center;padding:0 24px;gap:14px;transform-origin:0 50%', IC.search('#666') + '<div class="ty" style="font-size:27px;font-weight:600;color:#1b1f3b;white-space:nowrap"></div>');
  const ty = sbar.querySelector('.ty');
  scr.appendChild(sbar); phone.append(scr, notch); ps.appendChild(phone);
  const CARDS = [['Services', IC.grid(CORAL), CORAL], ['Offres', IC.tag(VIOLET), VIOLET], ['Coordonnées', IC.pin('#2a9df4'), '#2a9df4']];
  const cards = CARDS.map(([lab, ic, col], i) => { const c = el('div', 'abs', `left:340px;top:${230 + i * 170}px;width:400px;height:150px;border-radius:32px;background:#fff;box-shadow:0 30px 60px rgba(0,0,0,.45);display:flex;align-items:center;gap:22px;padding:0 30px;border-left:14px solid ${col}`, `${ic}<div style="font-size:42px;font-weight:800;color:${NAVY};letter-spacing:-.02em">${lab}</div>`); ps.appendChild(c); return c; });
  const lines = document.createElementNS(svgNS, 'svg'); lines.setAttribute('viewBox', '0 0 1080 1920'); lines.style.cssText = 'position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:visible';
  const lp = document.createElementNS(svgNS, 'path'); lp.setAttribute('d', 'M250 760 C520 760,560 960,830 960 S520 1200,260 1200'); lp.setAttribute('pathLength', '1'); lp.setAttribute('fill', 'none'); lp.setAttribute('stroke', CORAL); lp.setAttribute('stroke-width', '7'); lp.setAttribute('stroke-linecap', 'round'); lp.style.filter = `drop-shadow(0 0 12px ${CORAL})`;
  lines.appendChild(lp); cam.insertBefore(lines, ps);
  const lab1 = new KineticText(cam, { left: 0, width: 500, top: 858, size: 46, words: [{ t: 'VOS SERVICES', at: WP(lr('probleme', 3) - .1), mode: 'mask', dur: .28, out: { at: WP(sl('probleme') - .7), mode: 'fade', dur: .2 } }] });
  const lab2 = new KineticText(cam, { left: 580, width: 500, top: 1058, size: 46, words: [{ t: 'VOS OFFRES', at: WP(lr('probleme', 3) + .95), mode: 'split', dur: .4, out: { at: WP(sl('probleme') - .7), mode: 'fade', dur: .2 } }] });
  const lab3 = new KineticText(cam, { left: 10, width: 500, top: 1298, size: 46, words: [{ t: 'VOS COORDONNÉES', at: WP(lr('probleme', 3) + 1.6), mode: 'track', dur: .3, out: { at: WP(sl('probleme') - .7), mode: 'fade', dur: .2 } }] });
  const mw = new BrowserMockup(cam, { x: 100, y: 620, w: 880, h: 640, url: 'www.votre-entreprise.com' }); mw.win.style.opacity = 0;
  const ZS = [40, 110, 180], TG = [[-290, -15], [290, 15], [-280, 85]], q = 'entreprise à Yaoundé';
  return { update(t, u) {
    stk.update(t);
    cap.update(u); cap2.update(u); lab1.update(u); lab2.update(u); lab3.update(u);
    const pe = P(u, 0, .5, E.out5), pf = 1 - P(u, 3.0, .3, E.in2);
    tf(phone, { y: (1 - pe) * 380, ry: lerp(-70, -14, pe) + 6 * Math.sin(u * 1.6) * (u > .6 ? 1 : 0), rx: lerp(14, 5, pe), s: lerp(.6, 1, pe), op: Math.min(1, u * 8) * pf });
    sbar.style.transform = `scaleX(${P(u, .5, .35, E.out5)})`; ty.textContent = q.slice(0, Math.floor(clamp((u - .8) / .55) * q.length)) + (u < 1.5 && ((u * 5 | 0) % 2 === 0) ? '|' : '');
    cards.forEach((c, i) => {
      const em = P(u, 1.0 + i * .08, .45, E.out5), pv = P(u, 1.5, .5, E.io2), ds = P(u, 2.0 + i * .06, .5, E.out5), cv = P(u, 3.4 + i * .04, .35, E.io3);
      const x = lerp(0, TG[i][0], ds) * (1 - cv) + (1 - cv) * 0, y = lerp((330 - (230 + i * 170)) * (1 - em), TG[i][1], ds) * (1 - cv) + cv * (i * 36 - 36 + 0);
      const ry = (i % 2 ? -1 : 1) * 24 * pv * (1 - ds) * (1 - cv);
      tf(c, { x: x, y: y + (1 - ds) * 0, z: ZS[i] * em * (1 - ds), ry, s: lerp(1.04, .78, cv) * lerp(1, 1.06, ds), op: clamp(em * 3) * (1 - P(u, 3.7, .25, E.in2)) });
      if (cv > 0 && cv < 1) { c.style.transform += ''; }
    });
    drawPath(lp, P(u, 2.1, .6, E.io2)); lines.style.opacity = 1 - P(u, 3.35, .2, E.in2);
    const mp = P(u, 3.6, .4, E.out5); mw.win.style.opacity = clamp((u - 3.6) / .12); tf(mw.win, { s: lerp(.48, 1, mp), op: clamp((u - 3.6) / .12) });
    tf(cam, { s: 1 + .05 * P(u, 0, 3.5, E.lin) + .02 * barPulse(t), x: -14 * Math.sin(u * .9) });
  } };
} });

/* ---------- SÉQUENCE 03 — LA SOLUTION AD DESIGN (7–11 s) ---------- */
const WS = WRP([[0, .3], [lr('solution', 4) + .05, .85], [lr('solution', 4) + 1.05, 1.95], [lr('solution', 4) + 1.85, 2.5], [lr('solution', 4) + 2.4, 3.0], [sl('solution'), 4.1]]);
defScene('solution', T0('solution'), T1('solution'), { warp: WS, pal: 'night', build(cam, root) {
  const stk = new StockLayer(root, { name: 'solution', t0: T0('solution'), len: sl('solution'), op: .5, shade: [.8, .6, .75] });
  const cap = new KineticText(cam, { top: 236, size: 54, weight: 800, lh: 1.05, color: '#dfe5ff', words: [
    { t: 'CRÉATION DE', at: .3, mode: 'mask', dur: .35, br: 1, out: { at: 3.2, mode: 'up' } }, { t: 'SITES WEB', at: .42, mode: 'slideL', dur: .3, color: CORAL, out: { at: 3.2, mode: 'up' } },
    { t: 'PROFESSIONNELS', at: .55, mode: 'snap', dur: .35, out: { at: 3.2, mode: 'up' } }] });
  const mw = new BrowserMockup(cam, { x: 100, y: 620, w: 880, h: 640, url: 'www.votre-entreprise.com' });
  const blocks = wireframe(mw.pg, 880, 594);
  const DIR = [[0, -500], [-400, 0], [-700, 0], [-700, 0], [-600, 100], [-600, 0], [-500, 300], [800, 0], [0, 600], [0, 700], [0, 800]];
  const title = new KineticText(cam, { top: 760, size: 200, words: [{ t: 'AD DESIGN', at: .85, mode: 'vmask', dur: .55, out: { at: 1.95, mode: 'up', dur: .15 } }] });
  const logo = logoTile(420, 'left:330px;top:720px'); cam.appendChild(logo);
  const dev = el('div', 'abs', 'left:0;top:420px;width:1080px;height:900px;perspective:1500px'); cam.appendChild(dev);
  const mkDev = (l, tp, w, h, r, url) => { const d = el('div', 'abs', `left:${l}px;top:${tp}px;width:${w}px;height:${h}px;border-radius:${r}px;background:#fff;overflow:hidden;box-shadow:0 40px 90px rgba(0,0,0,.55),0 0 0 6px #1b2050`); dev.appendChild(d); wireframe(d, w, h); return d; };
  const dDesk = mkDev(220, 170, 560, 350, 22), dTab = mkDev(700, 330, 250, 340, 26), dPho = mkDev(70, 400, 150, 300, 30);
  const final = new KineticText(cam, { top: 1290, size: 78, lh: 1, words: [{ t: 'UNE VITRINE POUR', at: 3.0, mode: 'mask', dur: .32, br: 1 }, { t: 'VOTRE', at: 3.15, mode: 'slideR', dur: .28, color: CORAL, size: 108 }, { t: 'ACTIVITÉ', at: 3.25, mode: 'snap', dur: .3, color: CORAL, size: 108 }] });
  return { update(t, u) {
    stk.update(t);
    cap.update(u); title.update(u); final.update(u);
    const mo = 1 - P(u, 1.0, .3, E.in2);                                   // la fenêtre s'efface quand le titre arrive
    tf(mw.win, { s: 1 + .0, op: u < 1.0 ? 1 : .0 + (1 - P(u, 1.0, .35, E.in2)) * 1 });
    blocks.forEach((b, i) => { const d = DIR[i % DIR.length], p = P(u, .45 + i * .04, .4, E.out5); tf(b, { x: d[0] * (1 - p), y: d[1] * (1 - p), r: (i % 2 ? 1 : -1) * 28 * (1 - p), s: lerp(.5, 1, p), op: Math.min(1, p * 3) }); });
    const lp = P(u, 1.95, .4, E.back), lp2 = P(u, 2.5, .4, E.io3);
    tf(logo, { x: lerp(0, 0, lp2), y: lerp(0, -445, lp2) , s: u < 2.5 ? lerp(.2, 1, lp) : lerp(1, .3, lp2), r: (1 - lp) * -25, op: clamp((u - 1.95) / .1) });
    const dp = i => P(u, 2.45 + i * .12, .45, E.out5), sway = P(u, 2.9, .4, E.io2) * (1 - P(u, 3.3, .4, E.io2));
    tf(dDesk, { y: (1 - dp(0)) * -500, rx: (1 - dp(0)) * 40 + sway * 6, ry: sway * -12, z: sway * 120, s: lerp(.8, 1, dp(0)), op: clamp((u - 2.45) / .1) });
    tf(dTab, { x: (1 - dp(1)) * 700, ry: lerp(-60, -10, dp(1)) + sway * -16, z: sway * 180, s: lerp(.8, 1, dp(1)), op: clamp((u - 2.57) / .1) });
    tf(dPho, { x: (1 - dp(2)) * -700, ry: lerp(60, 12, dp(2)) + sway * 18, z: sway * 220, s: lerp(.8, 1, dp(2)), op: clamp((u - 2.69) / .1) });
    const dc = P(u, 3.2, .45, E.io3);
    dev.style.transform = `translateY(${dc * -40 + 90}px) scale(1.1)`; dev.style.transformOrigin = '540px 450px';
    const dv = 1 - P(u, 3.35, .25, E.in2) * .0;
    const camS = 1 + .22 * P(u, 0, .5, E.io3) - .22 * P(u, .5, .1, E.lin) * 0 + .5 * sway;
    tf(cam, { s: 1 + .22 * P(u, 0, .5, E.io3) - .22 * P(u, 1.0, .5, E.io3) + .2 * sway, x: -40 * sway, y: -20 * sway });
  } };
} });

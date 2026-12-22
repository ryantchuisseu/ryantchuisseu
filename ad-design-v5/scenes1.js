'use strict';
/* =====================  SÉQUENCES 1 à 3  ===================== */

/* ---------- SÉQUENCE 01 — HOOK (0–3 s) ---------- */
defScene('hook', 0, 3, { pal: 'night', build(cam) {
  const bar1 = el('div', 'abs', 'left:0;top:700px;width:2600px;height:320px;background:linear-gradient(90deg,#ff5b73,#ffa869)');
  const bar2 = el('div', 'abs', 'left:0;top:1040px;width:2600px;height:110px;background:linear-gradient(90deg,#6a48d0,#9b7bff)');
  cam.append(bar1, bar2);
  const phase1 = final => {                                           // « QUAND ON CHERCHE / VOTRE ENTREPRISE / EN LIGNE »
    const g = el('div', 'abs', 'inset:0');
    const k = new KineticText(g, { top: 405, size: 50, weight: 800, track: .12, color: '#cfd6ff', words: [{ t: 'QUAND', at: .05, mode: 'track', dur: .3 }, { t: 'ON', at: .1, mode: 'track', dur: .3 }, { t: 'CHERCHE', at: .15, mode: 'track', dur: .3 }] });
    const b = new KineticText(g, { top: 485, size: 200, lh: .92, words: [{ t: 'VOTRE', at: 0, dur: .28, br: 1 }, { t: 'ENTREPRISE', at: .12, mode: 'slice', dur: .42, size: 134, br: 1 }, { t: 'EN', at: .42, dur: .26, color: CORAL, size: 150 }, { t: 'LIGNE', at: .52, dur: .28, color: CORAL, size: 150 }] });
    if (final) { k.update(99); b.update(99); }
    return { g, k, b };
  };
  const p1 = phase1(false); cam.appendChild(p1.g);
  const frags = []; const NB = 7;                                     // fragmentation en bandes horizontales (coupure graphique sèche)
  for (let i = 0; i < NB; i++) {
    const c = phase1(true); c.g.style.clipPath = `inset(${(400 + i * 88) / 19.2}% 0 ${100 - (400 + (i + 1) * 88) / 19.2}% 0)`; c.g.style.display = 'none'; cam.appendChild(c.g); frags.push(c);
  }
  const p2 = el('div', 'abs', 'inset:0'); cam.appendChild(p2);
  const q1 = new KineticText(p2, { top: 470, size: 150, words: [{ t: 'QUE', at: 1.9, mode: 'mask', dur: .28 }] });
  const q2 = new KineticText(p2, { top: 630, size: 112, words: [{ t: 'TROUVE-T-ON', at: 2.0, mode: 'split', dur: .45 }] });
  const qs = document.createElementNS(svgNS, 'svg'); qs.setAttribute('viewBox', '0 0 200 330'); qs.style.cssText = 'position:absolute;left:400px;top:800px;width:280px;height:462px;overflow:visible';
  const qp = document.createElementNS(svgNS, 'path'); qp.setAttribute('d', 'M 38 96 C 38 20, 162 20, 162 96 C 162 150, 100 156, 100 214'); qp.setAttribute('pathLength', '1'); qp.setAttribute('fill', 'none'); qp.setAttribute('stroke', CORAL); qp.setAttribute('stroke-width', '34'); qp.setAttribute('stroke-linecap', 'round');
  const qd = document.createElementNS(svgNS, 'circle'); qd.setAttribute('cx', '100'); qd.setAttribute('cy', '286'); qd.setAttribute('r', '19'); qd.setAttribute('fill', CORAL);
  qs.append(qp, qd); p2.appendChild(qs);
  return { update(t, u) {
    const a = P(u, 0, .32, E.io2), b = P(u, .07, .32, E.io2);
    tf(bar1, { x: lerp(-2100, 1500, a), r: -16 }); tf(bar2, { x: lerp(2000, -2800, b), r: -16 });
    p1.g.style.display = u < 1.6 ? 'block' : 'none';
    p1.k.update(u); p1.b.update(u);
    const lig = p1.b.words[3], gl = u >= .85 ? Math.exp(-(u - .85) * 3.5) : 0; lig.a.style.filter = `drop-shadow(0 0 ${36 * gl}px rgba(255,120,120,.95))`;
    const fq = clamp((u - 1.6) / .4);
    frags.forEach((f, i) => { f.g.style.display = (u >= 1.6 && u < 2.0) ? 'block' : 'none'; f.g.style.transform = `translateX(${(i % 2 ? 1 : -1) * E.in3(fq) * 1500}px)`; f.g.style.opacity = 1 - fq * fq; });
    p2.style.display = u >= 1.85 ? 'block' : 'none'; q1.update(u); q2.update(u);
    drawPath(qp, P(u, 1.9, .45, E.io2)); const dd = P(u, 2.4, .2, E.snap); qd.setAttribute('r', String(19 * dd)); qd.style.opacity = u > 2.35 ? 1 : 0;
    const z = 1 + .09 * P(u, 0, 2.5, E.lin) + .22 * P(u, 2.5, .5, E.in2); tf(cam, { s: z });
  } };
} });

/* ---------- SÉQUENCE 02 — LE PROBLÈME (3–7 s) ---------- */
defScene('probleme', 3, 7, { pal: 'violet', trans: 'circle', tx: 540, ty: 1330, tr: .5, build(cam) {
  const cap = new KineticText(cam, { top: 232, size: 80, lh: 1, words: [
    { t: 'VOS', at: .1, dur: .28 }, { t: 'CLIENTS', at: .2, mode: 'mask', dur: .3 }, { t: 'VEULENT', at: .32, mode: 'slideL', dur: .3, br: 1 },
    { t: 'EN', at: .55, mode: 'snap', dur: .3 }, { t: 'SAVOIR', at: .62, mode: 'split', dur: .5 }, { t: 'PLUS.', at: .92, dur: .3, color: CORAL }] });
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
  const lab1 = new KineticText(cam, { left: 0, width: 500, top: 858, size: 46, words: [{ t: 'VOS SERVICES', at: 2.2, mode: 'mask', dur: .28, out: { at: 3.5, mode: 'fade', dur: .2 } }] });
  const lab2 = new KineticText(cam, { left: 580, width: 500, top: 1058, size: 46, words: [{ t: 'VOS OFFRES', at: 2.3, mode: 'split', dur: .4, out: { at: 3.5, mode: 'fade', dur: .2 } }] });
  const lab3 = new KineticText(cam, { left: 10, width: 500, top: 1298, size: 46, words: [{ t: 'VOS COORDONNÉES', at: 2.4, mode: 'track', dur: .3, out: { at: 3.5, mode: 'fade', dur: .2 } }] });
  const mw = new BrowserMockup(cam, { x: 100, y: 620, w: 880, h: 640, url: 'www.votre-entreprise.com' }); mw.win.style.opacity = 0;
  const ZS = [40, 110, 180], TG = [[-290, -15], [290, 15], [-280, 85]], q = 'entreprise à Yaoundé';
  return { update(t, u) {
    cap.update(u); lab1.update(u); lab2.update(u); lab3.update(u);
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
defScene('solution', 7, 11, { pal: 'night', build(cam) {
  const cap = new KineticText(cam, { top: 236, size: 54, weight: 800, lh: 1.05, color: '#dfe5ff', words: [
    { t: 'DONNEZ UNE VÉRITABLE', at: .15, mode: 'mask', dur: .35, br: 1, out: { at: 3.2, mode: 'up' } }, { t: 'VITRINE', at: .4, mode: 'slideL', dur: .3, color: CORAL, out: { at: 3.2, mode: 'up' } },
    { t: 'À VOTRE ACTIVITÉ.', at: .55, mode: 'snap', dur: .35, out: { at: 3.2, mode: 'up' } }] });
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

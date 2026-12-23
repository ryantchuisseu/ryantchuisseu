'use strict';
/* =====================  SÉQUENCES 6 (3 formules) et 7 (CTA)  ===================== */

/* ---------- FORMULE 1 — ESSENTIEL (22–27 s) · fond clair ---------- */
defScene('essentiel', T0('essentiel'), T1('essentiel'), { pal: 'light', trans: 'diag', tr: .5, warp: WRP([[0, 0], [.2, .05], [1.0, .7], [lr('essentiel', 9) - .1, 1.0], [lr('essentiel', 9) + .9, 1.375], [lr('essentiel', 9) + 2.5, 1.75], [lr('essentiel', 9) + 2.9, 2.125], [lr('essentiel', 9) + 3.1, 2.7], [sl('essentiel') - .62, 4.3], [sl('essentiel') - .5, 4.5], [sl('essentiel'), 5.0]]), build(cam) {
  const chip = el('div', 'abs', `left:0;width:1080px;top:236px;text-align:center`, `<span style="display:inline-block;padding:10px 28px;border-radius:30px;background:${NAVY};color:#fff;font-weight:800;font-size:28px;letter-spacing:.18em">FORMULE 1 / 3</span>`); cam.appendChild(chip);
  const sweep = el('div', 'abs', 'left:-500px;top:520px;width:900px;height:900px;border-radius:50%;background:linear-gradient(135deg,#ff6f7d,#ffb06b);opacity:.55'); cam.appendChild(sweep);
  const name = new KineticText(cam, { top: 300, size: 150, color: NAVY, words: [{ t: 'ESSENTIEL', at: 0.0, mode: 'vmask', dur: .7 }] });
  const price = new KineticText(cam, { top: 500, size: 78, color: CORAL, words: [{ t: 'DÈS', at: .3, dur: .25 }, { t: '150 000', at: .38, dur: .25 }, { t: 'FCFA', at: .46, dur: .25 }] });
  const fs = document.createElementNS(svgNS, 'svg'); fs.setAttribute('viewBox', '0 0 1080 1920'); fs.style.cssText = 'position:absolute;left:0;top:0;width:1080px;height:1920px';
  const fr = document.createElementNS(svgNS, 'rect'); fr.setAttribute('x', 80); fr.setAttribute('y', 484); fr.setAttribute('width', 920); fr.setAttribute('height', 122); fr.setAttribute('rx', 30); fr.setAttribute('pathLength', '1'); fr.setAttribute('fill', 'none'); fr.setAttribute('stroke', CORAL); fr.setAttribute('stroke-width', '7'); fs.appendChild(fr); cam.appendChild(fs);
  const ITEMS = ['Site professionnel en ligne', 'Design adapté à votre activité', 'Compatible mobile', 'Accompagnement'];
  const rows = ITEMS.map((tx, i) => { const r = el('div', 'abs', `left:90px;top:${720 + i * 175}px;width:900px;height:150px;border-radius:32px;background:#fff;box-shadow:0 24px 60px rgba(30,40,120,.2);display:flex;align-items:center;gap:26px;padding:0 36px;border-left:14px solid ${CORAL}`,
    `<div style="flex:none;width:66px;height:66px;border-radius:50%;background:linear-gradient(135deg,${CORAL},${ORANGE});display:flex;align-items:center;justify-content:center">${IC.check('#fff')}</div><div style="font-size:50px;font-weight:800;color:${NAVY};letter-spacing:-.02em;position:relative">${tx}<div class="ul" style="position:absolute;left:0;bottom:-8px;height:7px;width:100%;border-radius:4px;background:${CORAL};transform-origin:0 50%;transform:scaleX(0)"></div></div>`); cam.appendChild(r); return r; });
  const shapes = []; for (let i = 0; i < 30; i++) { const a = rnd(i * 3.3) * 6.283, d = 500 + rnd(i * 1.7) * 900, col = ['#ff6f7d', '#6a48d0', '#0d1a5c', '#ffb06b', '#2f1b86'][i % 5]; const s = el('div', 'abs', `left:${540 - 40}px;top:${960 - 40}px;width:80px;height:80px;background:${col};border-radius:${i % 3 === 0 ? '50%' : i % 3 === 1 ? '14px' : '0'}`); cam.appendChild(s); shapes.push({ s, a, d }); }
  const ov = el('div', 'abs', 'inset:0;background:#2f1b86;opacity:0'); cam.appendChild(ov);
  const START = [1.0, 1.375, 1.75, 2.125];
  return { update(t, u) {
    name.update(u); price.update(u);
    tf(chip, { y: (1 - P(u, 0, .3, E.out5)) * -80, op: P(u, 0, .2, E.out2) });
    drawPath(fr, P(u, .5, .45, E.io2));
    rows.forEach((r, i) => {
      const p = P(u, START[i], .34, i === 3 ? E.snap : E.out5), ul = r.querySelector('.ul'), g = P(u, 2.7, .4, E.io3), gc = P(u, 4.0, .5, E.io3);
      const ty = lerp(720 + i * 175, 700 + i * 160, g);
      let o = { op: clamp((u - START[i]) / .08) };
      if (i === 0) { o.x = (1 - p) * -900; }
      if (i === 1) { o.s = lerp(.96, 1, p); ul.style.transform = `scaleX(${P(u, START[i] + .1, .35, E.io3)})`; }
      if (i === 2) { o.r = (1 - p) * -9; o.y = (1 - p) * 70; }
      if (i === 3) { o.s = lerp(.5, 1, p); }
      o.y = (o.y || 0) + (ty - (720 + i * 175)) + gc * (1000 - (700 + i * 160) - 70 + (i - 1.5) * -6) * .8; o.s = (o.s ?? 1) * lerp(1, .84, gc);
      o.y += (u > 2.55 && u < 4.2) ? 6 * Math.sin(u * 3.2 + i * 1.3) * (1 - gc) : 0; o.s = (o.s ?? 1) * (1 + (u > 2.55 ? .012 * beatPulse(t) : 0));
      tf(r, o);
    });
    const sw = P(u, 3.0, .6, E.io2); tf(sweep, { x: lerp(0, 2000, sw), op: sw > 0 && sw < 1 ? .55 : 0 });
    const ex = P(u, 4.5, .5, E.io3);
    shapes.forEach((q, i) => { const p = P(u, 4.5 + i * .004, .45, E.in2); tf(q.s, { x: Math.cos(q.a) * q.d * p, y: Math.sin(q.a) * q.d * p, r: p * 200 * (i % 2 ? 1 : -1), s: lerp(.1, 9 + rnd(i) * 4, p), op: u >= 4.5 ? 1 : 0 }); });
    ov.style.opacity = P(u, 4.72, .22, E.lin);
    tf(cam, { s: lerp(1, .93, P(u, 3.5, .5, E.io3)) });
  } };
} });

/* ---------- FORMULE 2 — PRO (27–32 s) · grille bento ---------- */
defScene('pro', T0('pro'), T1('pro'), { pal: 'violet', trans: 'cut', warp: WRP([[0, 0], [.3, .45], [1.6, 1.0], [lr('pro', 11), 1.5], [lr('pro', 11) + 1.43, 1.875], [lr('pro', 11) + 1.9, 2.25], [lr('pro', 11) + 2.77, 2.625], [lr('pro', 11) + 3.17, 3.0], [lr('pro', 11) + 3.52, 3.375], [sl('pro') - .55, 4.4], [sl('pro'), 5.0]]), build(cam) {
  const chip = el('div', 'abs', `left:0;width:1080px;top:236px;text-align:center`, `<span style="display:inline-block;padding:10px 28px;border-radius:30px;background:rgba(255,255,255,.14);border:2px solid rgba(255,255,255,.35);color:#fff;font-weight:800;font-size:28px;letter-spacing:.18em">FORMULE 2 / 3</span>`); cam.appendChild(chip);
  const name = new KineticText(cam, { top: 280, size: 290, words: [{ t: 'PRO', at: 0, mode: 'slice', dur: .5 }] });
  const price = new KineticText(cam, { top: 585, size: 100, color: CORAL, words: [{ t: '200', at: .4, dur: .25 }, { t: '000', at: .47, dur: .25 }, { t: 'FCFA', at: .55, dur: .25 }] });
  const ring = el('div', 'abs', `left:240px;top:560px;width:600px;height:170px;border-radius:90px;border:6px solid ${CORAL}`); cam.appendChild(ring);
  const T = [["Jusqu'à 12 pages sur mesure", IC.page], ['Logo et charte graphique', IC.brush], ['Domaine et hébergement pendant 1 an', IC.globe], ['SEO avancé', IC.rank], ['5 e-mails professionnels', IC.mail]];
  const tiles = []; for (let i = 0; i < 6; i++) {
    const col = i % 2, row = Math.floor(i / 2), x = 80 + col * 480, y = 790 + row * 215;
    const tl = el('div', 'glass', `left:${x}px;top:${y}px;width:440px;height:190px;border-radius:30px`);
    const inner = el('div', 'abs', 'inset:0;display:flex;align-items:center;gap:16px;padding:0 24px'); tl.appendChild(inner);
    if (i < 5) { inner.innerHTML = `<div style="flex:none">${T[i][1](CORAL)}</div><div style="font-size:34px;font-weight:800;color:#fff;line-height:1.06;letter-spacing:-.025em">${T[i][0]}</div>`; }
    else { inner.style.justifyContent = 'center'; inner.innerHTML = `<img src="assets/logo.png" style="width:150px;height:150px;border-radius:36px;box-shadow:0 20px 50px rgba(0,0,0,.45)">`; }
    const bs = document.createElementNS(svgNS, 'svg'); bs.setAttribute('viewBox', '0 0 440 190'); bs.style.cssText = 'position:absolute;inset:0;width:440px;height:190px;overflow:visible';
    const bp = document.createElementNS(svgNS, 'rect'); bp.setAttribute('x', 2); bp.setAttribute('y', 2); bp.setAttribute('width', 436); bp.setAttribute('height', 186); bp.setAttribute('rx', 30); bp.setAttribute('pathLength', '1'); bp.setAttribute('fill', 'none'); bp.setAttribute('stroke', CORAL); bp.setAttribute('stroke-width', '5'); bs.appendChild(bp); tl.appendChild(bs);
    const sq = []; if (i === 1) for (let j = 0; j < 4; j++) { const q = el('div', 'abs', `left:70px;top:75px;width:36px;height:36px;border-radius:8px;background:${[CORAL, ORANGE, '#9b7bff', '#fff'][j]}`); tl.appendChild(q); sq.push(q); }
    cam.appendChild(tl); tiles.push({ tl, inner, bp, sq, x, y });
  }
  return { update(t, u) {
    name.update(u); price.update(u);
    tf(chip, { y: (1 - P(u, 0, .3, E.out5)) * -80, op: P(u, 0, .2, E.out2) });
    const rp = P(u, .4, .5, E.out3); tf(ring, { s: lerp(.8, 1.7, rp), op: (1 - rp) * (u > .4 ? 1 : 0) });
    const pg = 1 - P(u, 4.0, 0.01, E.lin) * 0; const gl = u > .45 ? Math.exp(-(u - .45) * 5) : 0; price.words.forEach(w => w.a.style.filter = `drop-shadow(0 0 ${34 * gl}px rgba(255,120,120,.95))`);
    const fold = P(u, 4.5, .5, E.io3);
    tiles.forEach((o, i) => {
      const b = P(u, 1.0 + i * .06, .4, E.out5), rv = 1.5 + i * .375, c = P(u, rv, .35, E.out5), pulse = u > 3.4 ? beatPulse(t) : 0;
      tf(o.tl, { x: -fold * (o.x + 220 - 540), y: -fold * (o.y + 95 - 1000) + (u > 3.0 && u < 4.4 ? 5 * Math.sin(u * 3 + i) : 0), r: fold * (i % 2 ? 200 : -200), s: lerp(0, 1, b) * lerp(1, .12, fold) * (1 + .03 * pulse), op: (1 - P(u, 4.8, .2, E.lin)) });
      const inn = o.inner; inn.style.opacity = i === 5 ? P(u, 3.4, .3, E.out2) : clamp((u - rv) / .08);
      inn.style.transform = ''; inn.style.clipPath = 'none'; o.tl.style.boxShadow = '';
      if (i === 0) inn.style.transform = `translateY(${(1 - c) * 130}px)`;
      if (i === 1) { inn.style.transform = `scale(${lerp(.4, 1, c)}) rotate(${(1 - c) * -25}deg)`; o.sq.forEach((q, j) => { const a = [[-140, -80], [140, -80], [-140, 80], [140, 80]][j]; tf(q, { x: a[0] * (1 - c), y: a[1] * (1 - c), r: (1 - c) * 180, s: 1 - c * .9, op: u > rv - .05 && c < .95 ? 1 : 0 }); }); }
      if (i === 2) { drawPath(o.bp, P(u, rv - .1, .45, E.io2)); inn.style.transform = `translateX(${(1 - c) * 40}px)`; }
      else drawPath(o.bp, i === 5 ? 0 : (u > rv - .05 && u < rv + .5 ? 1 - P(u, rv + .1, .35, E.lin) : 0) * 0);
      if (i === 3) { const f = u > rv ? Math.exp(-(u - rv) * 6) : 0; o.tl.style.boxShadow = `0 0 ${60 * f}px ${12 * f}px rgba(255,111,125,${.9 * f})`; o.tl.style.background = `rgba(255,255,255,${.1 + .5 * f})`; }
      else o.tl.style.background = 'rgba(255,255,255,.1)';
      if (i === 4) inn.style.clipPath = `inset(0 ${(1 - P(u, rv, .4, E.out3)) * 100}% 0 0)`;
    });
    const nm = 1 - fold; name.root.style.opacity = nm; price.root.style.opacity = nm; chip.style.opacity = Math.min(parseFloat(chip.style.opacity || 1), nm);
    const tr = P(u, 4.0, .5, E.io3); tf(cam, { x: -50 * tr, y: -70 * tr, s: 1 + .06 * tr, r: -1.5 * tr });
  } };
} });

/* ---------- FORMULE 3 — SUR MESURE (32–37 s) · modules autour d'un noyau ---------- */
defScene('surmesure', T0('surmesure'), T1('surmesure'), { pal: 'night', trans: 'circle', tr: .55, warp: WRP([[0, 0], [.25, .1], [1.1, .5], [1.5, .9], [1.9, 1.3], [lr('surmesure', 13) + .3, 1.4], [lr('surmesure', 13) + .8, 1.775], [lr('surmesure', 13) + 2.2, 2.15], [lr('surmesure', 13) + 2.8, 2.525], [lr('surmesure', 13) + 3.0, 2.9], [sl('surmesure') - .4, 4.0], [sl('surmesure') - .15, 4.6], [sl('surmesure'), 5.0]]), build(cam, root) {
  const stk = new StockLayer(root, { name: 'surmesure', t0: T0('surmesure'), len: sl('surmesure'), op: .5, shade: [.82, .7, .78] });
  const chip = el('div', 'abs', `left:0;width:1080px;top:236px;text-align:center`, `<span style="display:inline-block;padding:10px 28px;border-radius:30px;background:rgba(255,255,255,.14);border:2px solid rgba(255,255,255,.35);color:#fff;font-weight:800;font-size:28px;letter-spacing:.18em">FORMULE 3 / 3</span>`); cam.appendChild(chip);
  const name = new KineticText(cam, { top: 295, size: 148, words: [{ t: 'SUR MESURE', at: 0, mode: 'expand', dur: .55 }] });
  const pill = el('div', 'abs', `left:0;width:1080px;top:475px;text-align:center`, `<span style="display:inline-block;padding:12px 46px;border-radius:50px;background:linear-gradient(90deg,${CORAL},${ORANGE});color:${NAVY};font-weight:900;font-size:62px;letter-spacing:-.02em">SUR DEVIS</span>`); cam.appendChild(pill);
  const wrap = el('div', 'abs', 'inset:0;perspective:1700px'); cam.appendChild(wrap);
  const grp = el('div', 'abs', 'inset:0;transform-style:preserve-3d'); wrap.appendChild(grp);
  const cs = document.createElementNS(svgNS, 'svg'); cs.setAttribute('viewBox', '0 0 1080 1920'); cs.style.cssText = 'position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:visible'; grp.appendChild(cs);
  const MOD = [[205, 980, 'BOUTIQUE EN LIGNE', IC.store, -800, 0], [540, 770, 'PLATEFORME DE FORMATION', IC.cap, 0, -700], [875, 980, 'ESPACE MEMBRES ET DONS', IC.users, 800, 0], [540, 1230, 'FONCTIONNALITÉS À LA DEMANDE', IC.plug, 0, 700]];
  const lns = MOD.map((m, i) => { const p = document.createElementNS(svgNS, 'path'); const ex = i === 0 ? 395 : i === 2 ? 685 : 540, ey = i === 1 ? 845 : i === 3 ? 1155 : 980; p.setAttribute('d', `M540 980 L${ex} ${ey}`); p.setAttribute('pathLength', '1'); p.setAttribute('fill', 'none'); p.setAttribute('stroke', i % 2 ? CORAL : '#9b7bff'); p.setAttribute('stroke-width', '6'); p.setAttribute('stroke-linecap', 'round'); p.style.filter = 'drop-shadow(0 0 10px rgba(255,140,150,.8))'; cs.appendChild(p); return { p, ex, ey }; });
  const dots = MOD.map(() => { const d = document.createElementNS(svgNS, 'circle'); d.setAttribute('r', '9'); d.setAttribute('fill', '#fff'); cs.appendChild(d); return d; });
  const coreRing = document.createElementNS(svgNS, 'circle'); coreRing.setAttribute('cx', 540); coreRing.setAttribute('cy', 980); coreRing.setAttribute('r', 125); coreRing.setAttribute('transform', 'rotate(-90 540 980)'); coreRing.setAttribute('pathLength', '1'); coreRing.setAttribute('fill', 'rgba(255,255,255,.08)'); coreRing.setAttribute('stroke', CORAL); coreRing.setAttribute('stroke-width', '8'); cs.appendChild(coreRing);
  const wave = el('div', 'abs', `left:415px;top:855px;width:250px;height:250px;border-radius:50%;border:8px solid ${CORAL}`); grp.appendChild(wave);
  const core = el('div', 'abs', 'left:455px;top:895px;width:170px;height:170px;border-radius:42px;overflow:hidden;box-shadow:0 20px 70px rgba(0,0,0,.5),0 0 80px rgba(255,111,125,.6);background:#f2f1ff', '<img src="assets/logo.png" style="width:170px;height:170px;display:block">'); grp.appendChild(core);
  const mods = MOD.map((m, i) => { const mwid = i === 3 ? 470 : 380, fsz = i === 3 ? 28 : 31; const d = el('div', 'abs', `left:${m[0] - mwid / 2}px;top:${m[1] - 75}px;width:${mwid}px;height:150px;border-radius:30px;background:#fff;box-shadow:0 30px 70px rgba(0,0,0,.5);display:flex;align-items:center;gap:18px;padding:0 24px`, `<div style="flex:none">${m[3](CORAL)}</div><div style="font-size:${fsz}px;font-weight:900;color:${NAVY};line-height:1.08;letter-spacing:-.02em">${m[2]}</div>`); grp.appendChild(d); return d; });
  return { update(t, u) {
    stk.update(t);
    name.update(u); const ng = 1 - P(u, 4.3, .4, E.io3);
    tf(chip, { y: (1 - P(u, 0, .3, E.out5)) * -80, op: P(u, 0, .2, E.out2) * ng });
    const pp = P(u, .5, .4, E.snap); tf(pill, { s: pp, op: clamp((u - .5) / .08) * ng });
    drawPath(coreRing, P(u, .9, .5, E.io2)); const cp = P(u, 1.3, .45, E.snap), gather = P(u, 4.0, .6, E.io3);
    tf(core, { s: cp * lerp(1, 1.5, gather) * (1 + .03 * beatPulse(t)), r: (1 - cp) * -40 });
    MOD.forEach((m, i) => { const st = 1.4 + i * .375, p = P(u, st, .5, E.out5), gx = (540 - m[0]) * gather, gy = (980 - m[1]) * gather;
      tf(mods[i], { x: m[4] * (1 - p) + gx, y: m[5] * (1 - p) + gy, s: lerp(.85, 1, p) * lerp(1, .15, gather), op: clamp((u - st) / .08) * (1 - P(u, 4.7, .3, E.lin)) });
      const lp = P(u, 2.9 + i * .08, .4, E.io2), L = lns[i]; drawPath(L.p, lp * (1 - gather)); L.p.style.opacity = 1 - gather;
      const k = (u * .9 + i * .25) % 1, dx = lerp(540, L.ex, k), dy = lerp(980, L.ey, k); dots[i].setAttribute('cx', dx); dots[i].setAttribute('cy', dy); dots[i].style.opacity = lp > .95 ? (1 - gather) : 0; });
    const wv = P(u, 4.45, .55, E.out3); tf(wave, { s: lerp(.6, 4.2, wv), op: u > 4.45 ? (1 - wv) * .9 : 0 });
    const rot = P(u, 3.2, .8, E.io3); grp.style.transform = `rotateY(${Math.sin(rot * 3.14) * -24}deg) rotateZ(${Math.sin(rot * 3.14) * 5}deg)`;
    tf(cam, { s: lerp(1, .92, P(u, 3.6, .6, E.io3)) });
  } };
} });

/* ---------- SÉQUENCE 07 — CTA FINAL (37–45 s) ---------- */
defScene('cta', T0('cta'), TL.end, { pal: 'cta', trans: 'flash', build(cam, root) {
  const stk = new StockLayer(root, { name: 'cta', t0: T0('cta'), len: TL.end - T0('cta'), op: .5, shade: [.7, .62, .82] });
  const burst = el('div', 'abs', 'left:140px;top:560px;width:800px;height:800px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.95),rgba(255,160,150,.55) 40%,rgba(150,100,255,0) 70%)'); cam.appendChild(burst);
  const dotsC = []; for (let i = 0; i < 14; i++) { const d = el('div', 'abs', `left:530px;top:950px;width:${14 + rnd(i) * 22}px;height:${14 + rnd(i) * 22}px;border-radius:${i % 2 ? '50%' : '6px'};background:${[CORAL, ORANGE, '#9b7bff', '#fff'][i % 4]}`); cam.appendChild(d); dotsC.push({ d, a: rnd(i * 2.3) * 6.283, r: 700 + rnd(i * 4.1) * 500 }); }
  const logo = logoTile(430, 'left:325px;top:230px'); cam.appendChild(logo);
  const adt = new KineticText(cam, { top: 668, size: 46, track: .16, words: [{ t: 'AD DESIGN', at: .85, mode: 'track', dur: .4 }] });
  const slog = new KineticText(cam, { top: 772, size: 104, lh: .95, words: [
    { t: 'VOTRE', at: 1.0, mode: 'slideL', dur: .3 }, { t: 'PROJET', at: 1.1, mode: 'mask', dur: .3, br: 1 }, { t: 'COMMENCE', at: 1.25, mode: 'split', dur: .45 }, { t: 'ICI.', at: 1.5, mode: 'punch', dur: .3, color: CORAL }] });
  const crea = new KineticText(cam, { top: 1000, size: 42, weight: 700, track: -.01, upper: false, color: '#dfe5ff', words: [{ t: 'Création et gestion de sites web.', at: 1.6, mode: 'mask', dur: .35 }] });
  const off = new KineticText(cam, { top: 1075, size: 40, weight: 800, track: .04, color: '#fff', words: [{ t: 'À PARTIR DE', at: .6, mode: 'track', dur: .35, br: 1 }, { t: '150 000 FCFA', at: .95, mode: 'punch', dur: .32, color: CORAL, size: 88 }] });
  const btn = el('div', 'abs', 'left:120px;top:1260px;width:840px;height:140px;border-radius:70px;background:linear-gradient(90deg,#1fc45e,#13a34c);box-shadow:0 30px 70px rgba(31,196,94,.5);display:flex;align-items:center;justify-content:center;gap:24px;overflow:hidden;color:#fff;font-weight:900;font-size:46px;letter-spacing:-.01em');
  const bic = el('div', '', 'flex:none;width:64px;height:64px;position:relative', '');
  const bsv = document.createElementNS(svgNS, 'svg'); bsv.setAttribute('viewBox', '0 0 24 24'); bsv.style.cssText = 'width:64px;height:64px';
  const bpath = document.createElementNS(svgNS, 'path'); bpath.setAttribute('d', 'M20 11.5a8 8 0 0 1-11.9 7L4 20l1.5-4.1A8 8 0 1 1 20 11.5z'); bpath.setAttribute('pathLength', '1'); bpath.setAttribute('fill', 'none'); bpath.setAttribute('stroke', '#fff'); bpath.setAttribute('stroke-width', '2'); bpath.setAttribute('stroke-linecap', 'round'); bpath.setAttribute('stroke-linejoin', 'round'); bsv.appendChild(bpath); bic.appendChild(bsv);
  const btx = el('div', '', 'white-space:nowrap', 'PRENEZ RENDEZ-VOUS'); const sheen = el('div', 'abs', 'top:-20px;left:-200px;width:140px;height:200px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent);transform:skewX(-20deg)');
  btn.append(bic, btx, sheen); cam.appendChild(btn);
  const waTxt = CFG.wa ? `WHATSAPP : ${CFG.wa}` : 'ÉCRIVEZ-NOUS SUR WHATSAPP';
  const wa = el('div', 'abs', `left:0;width:1080px;top:1425px;text-align:center;font-weight:900;font-size:${CFG.wa ? 46 : 40}px;letter-spacing:-.01em;color:#fff`, waTxt); cam.appendChild(wa);
  return { update(t, u) {
    stk.update(t);
    const bp = P(u, 0, .5, E.out5); tf(burst, { s: lerp(.1, 2.6, bp), op: (1 - bp) * .95 });
    dotsC.forEach((o, i) => { const p = P(u, 0, .42, E.in2); const q = 1 - p; tf(o.d, { x: Math.cos(o.a) * o.r * q, y: Math.sin(o.a) * o.r * q, r: q * 220, s: lerp(1, .3, p), op: u < .45 ? 1 : 0 }); });
    const lp = P(u, .5, .5, E.out5); logo.style.clipPath = `inset(0 ${(1 - lp) * 50}% 0 ${(1 - lp) * 50}%)`; tf(logo, { s: lerp(.85, 1, lp), y: Math.sin(u * 1.6) * 6, op: u > .5 ? 1 : 0 });
    adt.update(u); slog.update(u); crea.update(u); off.update(u);
    const g = u >= 6.5 ? Math.exp(-(u - 6.5) * 4) : 0; slog.words[3].a.style.filter = `drop-shadow(0 0 ${34 * g}px rgba(255,120,120,.95))`;
    const bt = P(u, 3.0, .45, E.snap), pu = u > 4.5 ? 1 + .025 * beatPulse(t) : 1;
    tf(btn, { y: (1 - bt) * 420, s: lerp(.6, 1, bt) * pu, op: clamp((u - 3.0) / .08) });
    drawPath(bpath, P(u, 3.5, .45, E.io2)); btx.style.clipPath = `inset(0 ${(1 - P(u, 4.0, .4, E.out3)) * 100}% 0 0)`; btx.style.opacity = u > 4.0 ? 1 : 0;
    tf(sheen, { x: lerp(0, 1200, P(u, 6.0, .7, E.io2)) });
    wa.style.opacity = P(u, 5.0, .4, E.out2); wa.style.transform = `translateY(${(1 - P(u, 5.0, .4, E.out3)) * 30}px)`;
    tf(cam, { s: 1 + .012 * barPulse(t) });
  } };
} });

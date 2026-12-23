'use strict';
/* =====================================================================
   AD DESIGN — V5 · moteur d'animation déterministe
   Tout l'état visuel est une fonction pure du temps : render(t).
   ===================================================================== */
const W = 1080, H = 1920, FPS = 30, DURATION = Math.ceil(TL.end * 30) / 30;
const BPM = 120, BEAT = 60 / BPM, BAR = BEAT * 4;           // 0,5 s / 2 s : le temps 1 tombe à t = 0
const Q = new URLSearchParams(location.search);
const CFG = { wa: Q.get('wa') || '', stock: Q.get('stock') === '1' };                         // numéro WhatsApp réel (jamais inventé)

/* ---------- maths & easings ---------- */
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const E = {
  lin: x => x,
  out2: x => 1 - (1 - x) * (1 - x), out3: x => 1 - Math.pow(1 - x, 3), out5: x => 1 - Math.pow(1 - x, 5),
  in2: x => x * x, in3: x => x * x * x,
  io2: x => x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2,
  io3: x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2,
  expo: x => x >= 1 ? 1 : 1 - Math.pow(2, -10 * x),
  back: (x, s = 1.2) => { const c3 = s + 1; return 1 + c3 * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2); },
  snap: x => x < .55 ? 1.1 * E.out3(x / .55) : 1.1 - .1 * E.io2((x - .55) / .45)
};
const P = (t, t0, d, e = E.out3) => e(clamp((t - t0) / d));          // progression 0→1 entre t0 et t0+d
const beatPulse = t => Math.exp(-((t / BEAT) % 1) * 6);              // pic sur chaque temps
const barPulse = t => Math.exp(-((t / BAR) % 1) * 3);                // pic sur chaque mesure
function keys(t, k) {                                                // interpolation par images-clés [{t,v:{..},e}]
  if (t <= k[0].t) return k[0].v;
  for (let i = 1; i < k.length; i++) if (t <= k[i].t) {
    const a = k[i - 1], b = k[i], p = (k[i].e || E.io3)(clamp((t - a.t) / (b.t - a.t))), o = {};
    for (const n in b.v) o[n] = lerp(a.v[n] ?? b.v[n], b.v[n], p); return o;
  }
  return k[k.length - 1].v;
}

/* ---------- DOM ---------- */
const stage = document.getElementById('stage');
function el(tag, cls, css, html) { const d = document.createElement(tag); if (cls) d.className = cls; if (css) d.style.cssText = css; if (html != null) d.innerHTML = html; return d; }
function tf(e, o) {                                                   // transform + opacité depuis un objet d'état
  const p = [];
  if (o.persp) p.push(`perspective(${o.persp}px)`);
  p.push(`translate3d(${o.x || 0}px,${o.y || 0}px,${o.z || 0}px)`);
  if (o.rx) p.push(`rotateX(${o.rx}deg)`); if (o.ry) p.push(`rotateY(${o.ry}deg)`); if (o.r) p.push(`rotate(${o.r}deg)`);
  const sx = o.sx ?? o.s ?? 1, sy = o.sy ?? o.s ?? 1; if (sx !== 1 || sy !== 1) p.push(`scale(${sx},${sy})`);
  e.style.transform = p.join(' ');
  if (o.op !== undefined) e.style.opacity = o.op;
}
const svgNS = 'http://www.w3.org/2000/svg';
function drawPath(p, k) { p.style.strokeDasharray = '1'; p.style.strokeDashoffset = String(1 - clamp(k)); }   // tracé animé (pathLength=1)

/* ---------- palettes ---------- */
const PAL = {
  night:  { a: '#0d1a5c', b: '#060b24', g1: [255, 110, 120, .42], g2: [106, 72, 208, .5],  line: '255,255,255' },
  violet: { a: '#2f1b86', b: '#0a0f30', g1: [255, 122, 138, .34], g2: [140, 96, 255, .55], line: '255,255,255' },
  green:  { a: '#0f4d35', b: '#06161f', g1: [240, 180, 41, .36],  g2: [60, 190, 130, .4],  line: '255,255,255' },
  mint:   { a: '#176650', b: '#07192a', g1: [76, 195, 138, .38],  g2: [106, 72, 208, .38], line: '255,255,255' },
  blue:   { a: '#2038d0', b: '#0a1450', g1: [255, 138, 31, .38],  g2: [120, 150, 255, .42], line: '255,255,255' },
  lime:   { a: '#2a4512', b: '#070f20', g1: [200, 244, 50, .3],   g2: [106, 72, 208, .38], line: '255,255,255' },
  light:  { a: '#f7f9ff', b: '#d6e2ff', g1: [255, 122, 138, .32], g2: [106, 72, 208, .24], line: '20,30,90', light: true },
  cta:    { a: '#1b2a8f', b: '#070c2a', g1: [255, 122, 138, .5],  g2: [150, 100, 255, .55], line: '255,255,255' }
};

/* ---------- BackgroundAnimator : fond vivant (dégradé, lumières, grille parallaxe, particules, pulsation) ---------- */
class BackgroundAnimator {
  constructor(parent, pal) {
    this.pal = pal; this.c = el('canvas', '', 'position:absolute;left:0;top:0;width:1080px;height:1920px');
    this.c.width = 540; this.c.height = 960; parent.appendChild(this.c); this.x = this.c.getContext('2d');
    this.parts = Array.from({ length: 26 }, (_, i) => ({ x: rnd(i * 7.1), y: rnd(i * 3.7 + 9), r: 1.5 + rnd(i * 5.3) * 3.5, sp: .25 + rnd(i * 1.9) * .8, ph: rnd(i * 2.7) * 6.28 }));
  }
  draw(t) {
    const c = this.x, p = this.pal, w = 540, h = 960, bp = beatPulse(t), br = barPulse(t);
    const g = c.createLinearGradient(0, 0, w * .4, h); g.addColorStop(0, p.a); g.addColorStop(1, p.b); c.fillStyle = g; c.fillRect(0, 0, w, h);
    const glow = (cx, cy, r, col) => { const q = c.createRadialGradient(cx, cy, 0, cx, cy, r); q.addColorStop(0, `rgba(${col[0]},${col[1]},${col[2]},${col[3]})`); q.addColorStop(1, `rgba(${col[0]},${col[1]},${col[2]},0)`); c.fillStyle = q; c.fillRect(0, 0, w, h); };
    glow(w * (.2 + .15 * Math.sin(t * .7)), h * (.78 + .05 * Math.cos(t * .6)), 300 + 22 * bp, p.g1);
    glow(w * (.85 + .1 * Math.cos(t * .5)), h * (.14 + .05 * Math.sin(t * .8)), 270 + 14 * br, p.g2);
    c.strokeStyle = `rgba(${p.line},${(p.light ? .07 : .055) + .03 * bp})`; c.lineWidth = 1;
    const sp = 45, ox = (t * 9) % sp, oy = (t * 14) % sp; c.beginPath();
    for (let x = -sp + ox; x < w + sp; x += sp) { c.moveTo(x, 0); c.lineTo(x, h); }
    for (let y = -sp + oy; y < h + sp; y += sp) { c.moveTo(0, y); c.lineTo(w, y); } c.stroke();
    for (const q of this.parts) {                                      // particules discrètes
      const y = ((q.y - t * .012 * q.sp) % 1 + 1) % 1, x = q.x + .02 * Math.sin(t * q.sp + q.ph);
      c.fillStyle = `rgba(${p.light ? '106,72,208' : '255,255,255'},${.1 + .16 * (.5 + .5 * Math.sin(t * 1.5 + q.ph))})`;
      c.beginPath(); c.arc(x * w, y * h, q.r, 0, 6.283); c.fill();
    }
    const sx = (((t * .22) % 1.6) - .3) * (w + h);                      // balayage de lumière diagonal
    const lg = c.createLinearGradient(sx - 90, 0, sx + 90, h * .6); lg.addColorStop(0, 'rgba(255,255,255,0)'); lg.addColorStop(.5, `rgba(255,255,255,${p.light ? .18 : .05})`); lg.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = lg; c.fillRect(0, 0, w, h);
  }
}

/* ---------- KineticText : typographie cinétique, mot par mot ---------- */
class KineticText {
  /* o.words = [{t, at, dur, mode, color, size, br, out:{at,mode,dur}}]  — modes : punch mask slice split track slideL slideR snap flip drop fade */
  constructor(parent, o) {
    this.o = Object.assign({ size: 90, color: '#fff', top: 0, left: 0, width: W, align: 'center', lh: .96, weight: 900, track: -.04, upper: true }, o);
    const s = this.o;
    this.root = el('div', 'kt', `left:${s.left}px;top:${s.top}px;width:${s.width}px;text-align:${s.align};font-size:${s.size}px;line-height:${s.lh};font-weight:${s.weight};letter-spacing:${s.track}em;color:${s.color};text-transform:${s.upper ? 'uppercase' : 'none'}`);
    this.words = [];
    for (const w of s.words) {
      const sp = el('span', 'kw'); if (w.size) sp.style.fontSize = w.size + 'px'; if (w.color) sp.style.color = w.color;
      const txt = w.t, mode = w.mode || 'punch'; let main;
      if (mode === 'split' || mode === 'vmask') { main = sp; sp.innerHTML = [...txt].map(ch => `<span class="ch">${ch === ' ' ? '&nbsp;' : ch}</span>`).join(''); w.chars = [...sp.children]; }
      else if (mode === 'slice') { sp.innerHTML = `<span class="ka">${txt}</span><span class="ka kb">${txt}</span>`; w.a = sp.children[0]; w.b = sp.children[1]; }
      else { sp.innerHTML = `<span class="ka">${txt}</span>`; w.a = sp.children[0]; }
      w.sp = sp; w.dur = w.dur || .35; w.mode = mode; this.words.push(w); this.root.appendChild(sp);
      if (w.br) this.root.appendChild(el('br'));
    }
    parent.appendChild(this.root);
  }
  static reset(k) { k.style.transform = ''; k.style.opacity = '1'; k.style.clipPath = 'none'; k.style.letterSpacing = ''; k.style.filter = ''; }
  update(t) {
    for (const w of this.words) {
      const u = (t - w.at) / w.dur;
      if (u <= 0) { w.sp.style.visibility = 'hidden'; continue; }
      w.sp.style.visibility = 'visible'; const p = clamp(u);
      if (w.mode === 'vmask') {
        w.chars.forEach((c, i) => { const q = E.out3(clamp(u * 1.6 - i * .11)); c.style.clipPath = `inset(0 ${(1 - q) * 100}% 0 0)`; c.style.transform = `translateX(${-(1 - q) * 40}px)`; c.style.opacity = q > 0 ? 1 : 0; });
      } else if (w.mode === 'split') {
        w.chars.forEach((c, i) => { const q = E.out3(clamp(u * 1.5 - i * .09)); c.style.transform = `translateY(${(1 - q) * 80}px) rotate(${(1 - q) * (i % 2 ? 14 : -14)}deg)`; c.style.opacity = q; });
      } else if (w.mode === 'slice') {
        const q = E.out5(p); w.a.style.clipPath = 'inset(0 0 50% 0)'; w.b.style.clipPath = 'inset(50% 0 0 0)';
        w.a.style.transform = `translateX(${-(1 - q) * 520}px)`; w.b.style.transform = `translateX(${(1 - q) * 520}px)`; w.a.style.opacity = w.b.style.opacity = Math.min(1, u * 5);
      } else {
        const k = w.a; KineticText.reset(k);
        switch (w.mode) {
          case 'punch': { const q = E.out5(p); k.style.transform = `scale(${lerp(2.1, 1, q)})`; k.style.opacity = Math.min(1, u * 6); break; }
          case 'mask': { const q = E.out3(p); k.style.clipPath = `inset(0 0 ${(1 - q) * 105}% 0)`; k.style.transform = `translateY(${(1 - q) * 46}px)`; break; }
          case 'track': { const q = E.out3(p); k.style.letterSpacing = `${lerp(.5, -.04, q)}em`; k.style.opacity = Math.min(1, u * 3); break; }
          case 'slideL': { const q = E.out5(p); k.style.transform = `translateX(${-(1 - q) * 700}px)`; k.style.opacity = Math.min(1, u * 5); break; }
          case 'slideR': { const q = E.out5(p); k.style.transform = `translateX(${(1 - q) * 700}px)`; k.style.opacity = Math.min(1, u * 5); break; }
          case 'drop': { const q = E.out5(p); k.style.transform = `translateY(${-(1 - q) * 300}px)`; k.style.opacity = Math.min(1, u * 5); break; }
          case 'snap': { const q = E.snap(p); k.style.transform = `scale(${lerp(.4, 1, q)})`; k.style.opacity = Math.min(1, u * 6); break; }
          case 'expand': { const q = E.out5(p); k.style.transform = `scale(${lerp(.25, 1, q)},${lerp(1.7, 1, q)})`; k.style.letterSpacing = `${lerp(-.14, -.04, q)}em`; k.style.opacity = Math.min(1, u * 5); break; }
          case 'flip': { const q = E.out3(p); k.style.transform = `perspective(600px) rotateX(${(1 - q) * 90}deg)`; k.style.opacity = Math.min(1, u * 4); break; }
          default: k.style.opacity = E.out2(p);
        }
      }
      if (w.out && t >= w.out.at) {
        const o = clamp((t - w.out.at) / (w.out.dur || .25)), q = E.in2(o), tgt = (w.mode === 'split' || w.mode === 'vmask') ? w.sp : w.a;
        switch (w.out.mode) {
          case 'up': tgt.style.transform = `translateY(${-q * 90}px)`; tgt.style.opacity = 1 - q; break;
          case 'left': tgt.style.transform = `translateX(${-q * 900}px)`; tgt.style.opacity = 1 - q; break;
          case 'right': tgt.style.transform = `translateX(${q * 900}px)`; tgt.style.opacity = 1 - q; break;
          case 'scale': tgt.style.transform = `scale(${1 + q * .6})`; tgt.style.opacity = 1 - q; break;
          default: tgt.style.opacity = 1 - q;
        }
      }
    }
  }
}

/* ---------- BrowserMockup : fenêtre de navigateur avec vraie capture ---------- */
class BrowserMockup {
  constructor(parent, o) {                                              // o: x,y,w,h,url,img
    this.o = o; this.vw = o.w; this.vh = o.h - 46;
    this.win = el('div', 'win', `left:${o.x}px;top:${o.y}px;width:${o.w}px;height:${o.h}px`);
    this.chrome = el('div', 'chrome', '', `<i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i><div class="url">🔒 ${o.url}</div>`);
    this.view = el('div', 'view', `width:${o.w}px;height:${this.vh}px`);
    this.pg = el('div', 'abs', `left:0;top:0;width:${o.w}px;transform-origin:0 0`);       // « page » : image + surcouches en coordonnées page
    if (o.img) { this.img = el('img', '', `position:absolute;left:0;top:0;width:${o.w}px;display:block`); this.img.src = o.img; this.pg.appendChild(this.img); }
    this.view.appendChild(this.pg); this.view.appendChild(el('div', 'gloss'));
    this.win.appendChild(this.chrome); this.win.appendChild(this.view); parent.appendChild(this.win);
  }
  focus(cx, cy, z, vx = this.vw / 2, vy = this.vh / 2) {                // amène le point (cx,cy) de la page en (vx,vy) avec un zoom z
    this.pg.style.transform = `translate(${vx - cx * z}px,${vy - cy * z}px) scale(${z})`;
  }
}

/* ---------- chronologie calée sur la voix (timeline.js) ---------- */
const WRP = pts => u => {                                           // temps local → temps d'animation d'origine (interpolation linéaire par morceaux)
  if (u <= pts[0][0]) return pts[0][1] + (u - pts[0][0]);
  for (let i = 1; i < pts.length; i++) if (u <= pts[i][0]) { const [a, b] = pts[i - 1], [c, d] = pts[i]; return b + (d - b) * (u - a) / (c - a); }
  const [a, b] = pts[pts.length - 1]; return b + (u - a);
};
const SCN = ['hook', 'probleme', 'solution', 'siteA', 'siteD', 'siteB', 'siteC', 'confiance', 'essentiel', 'pro', 'surmesure', 'cta'];
const sl = id => (SCN[SCN.indexOf(id) + 1] ? TL.t[SCN[SCN.indexOf(id) + 1]] : TL.end) - TL.t[id];        // durée d'une scène
const lr = (id, n) => TL.L[n] - TL.t[id];                                                                    // début de la phrase n, relatif à la scène
const le = (id, n) => TL.LE[n] - TL.t[id];                                                                   // fin de la phrase n, relative à la scène
const T0 = id => TL.t[id], T1 = id => TL.t[SCN[SCN.indexOf(id) + 1]] ?? TL.end;
/* ---------- moteur de scènes et transitions ---------- */
const scenes = [];
function defScene(id, t0, t1, o) {
  const root = el('div', 'scene'), bg = new BackgroundAnimator(root, PAL[o.pal || 'night']), cam = el('div', 'cam');
  root.appendChild(cam); stage.appendChild(root);
  const api = o.build(cam, root) || {};
  scenes.push({ id, t0, t1, root, bg, cam, trans: o.trans || 'cut', tr: o.tr || .45, update: api.update && (o.warp ? (t, u) => api.update(t, o.warp(u)) : o.ts ? (t, u) => api.update(t, u * o.ts) : api.update), tx: o.tx, ty: o.ty });
}
const flash = el('div', '', 'position:absolute;inset:0;background:radial-gradient(circle at 50% 55%,#fff,#ffb7a8 45%,#9b7bff);opacity:0;pointer-events:none;z-index:999');
function applyTrans(s, t) {
  const r = s.root.style, p = clamp((t - s.t0) / s.tr);
  r.clipPath = 'none'; r.transform = 'none'; r.opacity = '1'; r.webkitMaskImage = 'none'; r.maskImage = 'none';
  if (p >= 1) return;
  switch (s.trans) {
    case 'circle': r.clipPath = `circle(${E.io3(p) * 1750}px at ${s.tx ?? 540}px ${s.ty ?? 960}px)`; break;
    case 'diag': r.clipPath = `polygon(0 0,${E.io3(p) * 220}% 0,0 ${E.io3(p) * 220}%)`; break;
    case 'slideDiag': { const q = E.out5(p); r.transform = `translate(${(1 - q) * 1500}px,${-(1 - q) * 1500}px)`; break; }
    case 'rotate': { const q = E.out3(p); r.transformOrigin = '50% 50%'; r.transform = `rotate(${(1 - q) * -38}deg) scale(${1 + (1 - q) * .9})`; r.opacity = String(Math.min(1, p * 4)); break; }
    case 'zoom': { const q = E.out5(p); r.transformOrigin = '50% 50%'; r.transform = `scale(${1 + (1 - q) * 1.6})`; r.opacity = String(Math.min(1, p * 3.5)); break; }
    case 'wipeUp': r.clipPath = `inset(${(1 - E.io3(p)) * 100}% 0 0 0)`; break;
    case 'blinds': { const q = E.io2(p) * 120; const m = `repeating-linear-gradient(90deg,#000 0,#000 ${q}px,transparent ${q}px,transparent 120px)`; r.webkitMaskImage = m; r.maskImage = m; break; }
    default: break;                                                      // cut / flash : pas de découpe
  }
}
function render(t) {
  let f = 0;
  scenes.forEach((s, i) => {
    const nx = scenes[i + 1], vis = t >= s.t0 - (s.trans === 'flash' ? 0 : 0) && (!nx || t < nx.t0 + nx.tr + .05);
    s.root.style.display = vis ? 'block' : 'none';
    if (nx && nx.trans === 'flash') { const d = t - nx.t0; f = Math.max(f, d < 0 ? clamp(1 + d / .1) * (d > -.1 ? 1 : 0) : clamp(1 - d / .3)); }
    if (!vis) return;
    s.root.style.zIndex = i + 1; applyTrans(s, t); s.bg.draw(t); s.update && s.update(t, t - s.t0);
  });
  flash.style.opacity = f * .85; if (!flash.parentNode) stage.appendChild(flash);
}
window.render = render; window.DURATION = DURATION; window.FPS = FPS;

'use strict';
/* composants partagés : couleurs, icônes, logo, tuiles de page, fenêtres, bandes d'image */
const CORAL = '#ff6f7d', ORANGE = '#ffb06b', NAVY = '#0b1236', VIOLET = '#6a48d0';
const IC = {
  check: c => `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="${c || '#fff'}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`,
  grid: c => `<svg width="64" height="64" viewBox="0 0 24 24" fill="${c}"><rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/></svg>`,
  tag: c => `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.2" stroke-linejoin="round"><path d="M3 12.5V4a1 1 0 0 1 1-1h8.5L21 11.5 12.5 20z"/><circle cx="8" cy="8" r="1.6" fill="${c}"/></svg>`,
  pin: c => `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.2" stroke-linejoin="round"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.6" fill="${c}"/></svg>`,
  cart: c => `<svg width="62" height="62" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2.5l2.2 11h10l2-8H7"/><circle cx="9.5" cy="19.5" r="1.6"/><circle cx="17" cy="19.5" r="1.6"/></svg>`,
  chat: c => `<svg width="62" height="62" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11.5a8 8 0 0 1-11.900 7L4 20l1.500-4.100A8 8 0 1 1 20 11.500z"/></svg>`,
  search: c => `<svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M16 16l5 5"/></svg>`,
  page: c => `<svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.1" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>`,
  brush: c => `<svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="8.500" cy="10" r="1.300" fill="${c}"/><circle cx="12" cy="7.500" r="1.300" fill="${c}"/><circle cx="15.500" cy="10" r="1.300" fill="${c}"/><path d="M12 21c-2-3 0-5 2-5s3 1 3 2.500"/></svg>`,
  globe: c => `<svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.1" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>`,
  rank: c => `<svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 18l5-5 4 3 7-8"/><path d="M15 8h5v5"/></svg>`,
  mail: c => `<svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.1" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.500"/><path d="M4 7l8 6 8-6"/></svg>`,
  store: c => `<svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.1" stroke-linejoin="round"><path d="M4 9l1.500-5h13L20 9M4 9v11h16V9M4 9a3 3 0 0 0 5.300 2 3 3 0 0 0 5.400 0 3 3 0 0 0 5.300-2"/></svg>`,
  cap: c => `<svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.1" stroke-linejoin="round"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.500V16c3 2.500 9 2.500 12 0v-4.500"/></svg>`,
  users: c => `<svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.1" stroke-linecap="round"><circle cx="9" cy="8" r="3.200"/><path d="M3 20c0-3.500 2.700-5.500 6-5.500s6 2 6 5.500"/><circle cx="17" cy="9" r="2.500"/><path d="M17 14.500c2.500 0 4.500 1.500 4.500 4.500"/></svg>`,
  plug: c => `<svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/></svg>`
};
const logoTile = (size, css = '') => el('div', 'abs', `width:${size}px;height:${size}px;border-radius:${Math.round(size * .24)}px;overflow:hidden;background:#f2f1ff;box-shadow:0 30px 80px rgba(0,0,0,.45),0 0 90px rgba(255,122,138,.4);${css}`, `<img src="assets/logo.png" style="width:${size}px;height:${size}px;display:block">`);

/* grand numéro de séquence en contour (décor animé) */
function ghostNumber(parent, txt, top) { return el('div', 'abs', `left:0;width:1080px;top:${top}px;text-align:center;font-weight:900;font-size:300px;line-height:1;letter-spacing:-.05em;color:transparent;-webkit-text-stroke:3px rgba(255,255,255,.28);white-space:nowrap`, txt); }

/* wireframe générique (blocs de mise en page) dans un conteneur de taille w×h : retourne la liste des blocs */
function wireframe(parent, w, h, o = {}) {
  const dark = o.dark, bl = [];
  const add = (x, y, bw, bh, bg, r = 8) => { const b = el('div', 'abs', `left:${x * w}px;top:${y * h}px;width:${bw * w}px;height:${bh * h}px;background:${bg};border-radius:${r}px`); parent.appendChild(b); bl.push(b); return b; };
  const ink = dark ? '#e8ecff' : '#141838', soft = dark ? 'rgba(255,255,255,.25)' : '#c9cfe8';
  add(0, 0, 1, .11, dark ? 'rgba(255,255,255,.1)' : '#eef0fb', 0);
  add(.05, .035, .16, .045, soft, 6); add(.62, .04, .08, .03, soft, 5); add(.73, .04, .08, .03, soft, 5); add(.84, .04, .1, .03, soft, 5);
  add(.05, .2, .46, .075, ink, 8); add(.05, .3, .36, .075, ink, 8); add(.05, .42, .4, .03, soft, 6); add(.05, .47, .32, .03, soft, 6);
  add(.05, .56, .22, .09, `linear-gradient(90deg,${CORAL},${ORANGE})`, 40);
  add(.56, .18, .39, .47, `linear-gradient(135deg,${VIOLET},${CORAL})`, 20);
  add(.05, .74, .27, .2, soft, 14); add(.365, .74, .27, .2, soft, 14); add(.68, .74, .27, .2, soft, 14);
  return bl;
}
/* bandes horizontales d'une région de page (pour les effets de cascade avec les vrais pixels du site) */
function bands(pg, src, imgW, x, y, w, h, n, bg) {
  const wrap = el('div', 'abs', `left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:${bg};overflow:hidden`); pg.appendChild(wrap);
  const arr = [], bh = h / n;
  for (let i = 0; i < n; i++) {
    const b = el('div', 'abs', `left:0;top:${i * bh}px;width:${w}px;height:${bh + .5}px;overflow:hidden`);
    const im = el('img', '', `position:absolute;left:${-x}px;top:${-(y + i * bh)}px;width:${imgW}px;display:block`); im.src = src; b.appendChild(im); wrap.appendChild(b); arr.push(b);
  }
  return { wrap, arr };
}
/* cadre de mise en évidence (spotlight) en coordonnées page */
function spotlight(pg, x, y, w, h) {
  const s = el('div', 'abs', `left:${x}px;top:${y}px;width:${w}px;height:${h}px;border:5px solid ${CORAL};border-radius:18px;box-shadow:0 0 0 4000px rgba(6,10,40,.58),0 0 40px ${CORAL};opacity:0`);
  pg.appendChild(s); return s;
}
const SITE_W = 900, K = SITE_W / 940;                  // les captures font 940 px de large → fenêtre de 900 px
const sx = v => v * K;                                  // conversion des coordonnées (base 940) vers la fenêtre

/* ---------- version B : vidéo d'ambiance (images pré-extraites par get_stock.py) derrière le contenu d'une scène ---------- */
window.__pend = [];
class StockLayer {
  constructor(root, o) {                           // o : name, t0, len, ss, op, shade [haut, milieu, bas], y (décalage), s (échelle), fade (hauteur du fondu du haut)
    this.o = Object.assign({ ss: 0, op: .6, shade: [.7, .5, .8], y: 0, s: 1, fade: 0, zoom: .06 }, o);
    this.box = null; if (!CFG.stock || !window.STK || !STK[o.name]) return;
    const q = this.o; this.n = STK[o.name].n;
    this.box = el('div', 'abs', 'inset:0;overflow:hidden');
    this.img = el('img', 'abs', `left:${(1080 - 1080 * q.s) / 2}px;top:${q.y}px;width:${1080 * q.s}px;height:${1920 * q.s}px;object-fit:cover;opacity:${q.op};transform-origin:50% 50%` + (q.fade ? `;-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 ${q.fade}px);mask-image:linear-gradient(180deg,transparent 0,#000 ${q.fade}px)` : ''));
    const [a, b, c] = q.shade; this.shade = el('div', 'abs', `inset:0;background:linear-gradient(180deg,rgba(7,10,38,${a}) 0%,rgba(7,10,38,${b}) 55%,rgba(7,10,38,${c}) 100%)`);
    this.box.append(this.img, this.shade); root.insertBefore(this.box, root.querySelector('.cam')); this.cur = -1;
  }
  update(t) {
    if (!this.box) return; const q = this.o, u = Math.max(0, t - q.t0); let i = Math.floor((q.ss + u) * 30); i = ((i % this.n) + this.n) % this.n;
    this.img.style.transform = `scale(${1 + q.zoom * clamp(u / q.len)})`;
    if (i !== this.cur) { this.cur = i; this.img.src = `stock/${q.name}/f_${String(i + 1).padStart(4, '0')}.jpg`; window.__pend.push(this.img.decode().catch(() => {})); }
  }
}

// Fassaden: Textur-Array wird beim Start gemalt; ein Material fuer alle Gebaeude einer Kachel
import * as THREE from 'three';
import { quali, uni, zufall, schichtTextur } from './basis.js';
const S = quali.name === 'tief' ? 256 : 512;
// Schichten: Farbe (rgb) + Putzmaske (a); zweite Textur: r=Glas, g=Akzentfarbe (Laeden), b=Relief
const L = {}; const zeichner = [];
function schicht(name, f) { L[name] = zeichner.length; zeichner.push(f); }
const K = 512;
function fenster(c, m, x, y, w, h, o = {}) {
  const r = o.rahmen || '#f2f0ea';
  m.tief(x, y, w, h); c.fillStyle = r; c.fillRect(x, y, w, h); m.r(x, y, w, h, 0);
  const n = o.teile || 2, q = o.kaempfer || 0, b = o.dicke || 11;
  for (let i = 0; i < n; i++) {
    const gx = x + b + i * (w - b) / n, gw = (w - b) / n - b;
    for (const [gy, gh] of q ? [[y + b, h * q - b], [y + h * q + b / 2, h * (1 - q) - b * 1.5]] : [[y + b, h - 2 * b]]) {
      const g = c.createLinearGradient(0, gy, 0, gy + gh); g.addColorStop(0, '#2a3238'); g.addColorStop(.5, '#4a555c'); g.addColorStop(1, '#333b40');
      c.fillStyle = g; c.fillRect(gx, gy, gw, gh); m.glas(gx, gy, gw, gh);
      if (o.vorhang) { c.fillStyle = 'rgba(235,230,220,.55)'; c.fillRect(gx, gy, gw * .3, gh); c.fillRect(gx + gw * .72, gy, gw * .28, gh); }
      if (o.sprossen) { c.fillStyle = r; for (let k = 1; k < o.sprossen; k++) { c.fillRect(gx, gy + gh * k / o.sprossen - 3, gw, 6); m.r(gx, gy + gh * k / o.sprossen - 3, gw, 6, 0); } }
      
    }
  }
  if (o.sims !== 0) { c.fillStyle = '#cfcac0'; c.fillRect(x - 12, y + h, w + 24, 13); m.r(x - 12, y + h, w + 24, 13, 0); c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(x - 10, y + h + 13, w + 20, 7); }
}
function laeden(c, m, x, y, w, h) {
  for (const X of [x - w * .5 - 8, x + w + 8]) {
    c.fillStyle = '#d8d8d8'; c.fillRect(X, y - 2, w * .5, h + 6); m.akzent(X, y - 2, w * .5, h + 6);
    for (let i = 0; i < 17; i++) { c.fillStyle = 'rgba(0,0,0,.33)'; c.fillRect(X + 9, y + 9 + i * (h - 14) / 17, w * .5 - 18, 4); c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(X + 9, y + 14 + i * (h - 14) / 17, w * .5 - 18, 3); }
    c.strokeStyle = 'rgba(0,0,0,.4)'; c.lineWidth = 3; c.strokeRect(X, y - 2, w * .5, h + 6);
  }
}
function rollo(c, m, x, y, w, t) { c.fillStyle = '#d9d6cf'; c.fillRect(x + 8, y + 8, w - 16, t); m.r(x + 8, y + 8, w - 16, t, 0); c.fillStyle = 'rgba(0,0,0,.18)'; for (let i = 0; i < t; i += 9) c.fillRect(x + 8, y + 8 + i, w - 16, 2); }
function balken(c, m, l) { for (const [x0, y0, x1, y1, b] of l) { for (const [col, d] of [['rgba(0,0,0,.35)', 5], ['#fff', 0]]) { c.strokeStyle = d ? col : '#dedede'; c.lineWidth = b; c.beginPath(); c.moveTo(x0 + d, y0 + d); c.lineTo(x1 + d, y1 + d); c.stroke(); } m.akzentL(x0, y0, x1, y1, b); c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = 2; for (const k of [-.25, .1, .3]) { c.beginPath(); c.moveTo(x0 + b * k, y0 + b * k); c.lineTo(x1 + b * k, y1 + b * k); c.stroke(); } } }
function tuer(c, m, x, w, o = {}) {
  const y = o.y || 130; m.tief(x, y, w, 494 - y); c.fillStyle = o.f || '#5b4636'; c.fillRect(x, y, w, 512 - y); m.r(x, y, w, 512 - y, 0);
  if (o.akz) m.akzent(x, y, w, 512 - y);
  if (o.glas) { c.fillStyle = '#39444b'; c.fillRect(x + w * .2, y + 40, w * .6, o.glas); m.glas(x + w * .2, y + 40, w * .6, o.glas); }
  else { c.strokeStyle = 'rgba(0,0,0,.4)'; c.lineWidth = 5; c.strokeRect(x + w * .18, y + 30, w * .64, 120); c.strokeRect(x + w * .18, y + 185, w * .64, 150); }
  c.fillStyle = '#c9c9c9'; c.fillRect(x + w * .84, y + 175, 10, 50); c.fillStyle = '#8c8a86'; c.fillRect(x - 22, 494, w + 44, 18); m.r(x - 22, 494, w + 44, 18, 0);
  if (o.dach) { c.fillStyle = '#6e6e6e'; c.fillRect(x - 40, y - 40, w + 80, 16); m.r(x - 40, y - 40, w + 80, 16, 0); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(x - 40, y - 24, w + 80, 22); }
}
schicht('putz', () => {});
schicht('efh', (c, m) => { fenster(c, m, 146, 150, 220, 232, { vorhang: 1 }); rollo(c, m, 146, 150, 220, 34); });
schicht('efhGross', (c, m) => { fenster(c, m, 70, 120, 372, 380, { teile: 3, sims: 0 }); rollo(c, m, 70, 120, 372, 40); });
schicht('efhKlein', (c, m) => fenster(c, m, 196, 170, 120, 130, { teile: 1 }));
schicht('alt', (c, m) => { fenster(c, m, 186, 120, 140, 270, { sprossen: 3, vorhang: 1 }); laeden(c, m, 186, 120, 140, 270); });
schicht('altEG', (c, m) => { fenster(c, m, 180, 130, 152, 262, { kaempfer: .32, vorhang: 1 }); laeden(c, m, 180, 130, 152, 262); });
const pf = [[0, 14, 512, 14, 30], [0, 498, 512, 498, 30], [12, 0, 12, 512, 28], [500, 0, 500, 512, 28]];
schicht('riegel1', (c, m) => { balken(c, m, [...pf, [150, 14, 150, 498, 24], [362, 14, 362, 498, 24], [24, 480, 140, 40, 20], [488, 480, 372, 40, 20], [150, 385, 362, 385, 22], [150, 112, 362, 112, 22]]); fenster(c, m, 168, 128, 176, 242, { sprossen: 3, sims: 0, vorhang: 1 }); });
schicht('riegel2', (c, m) => { balken(c, m, [...pf, [256, 14, 256, 498, 24], [24, 480, 246, 30, 20], [266, 30, 490, 480, 20], [14, 256, 498, 256, 20]]); });
schicht('riegel3', (c, m) => { balken(c, m, [...pf, [170, 14, 170, 498, 22], [342, 14, 342, 498, 22], [14, 330, 498, 330, 22]]); fenster(c, m, 188, 90, 136, 226, { sprossen: 3, sims: 0 }); laeden(c, m, 188, 96, 136, 210); });
schicht('block', (c, m) => { fenster(c, m, 96, 150, 320, 230, { teile: 3 }); rollo(c, m, 96, 150, 320, 60); });
const bruest = (c, m, glas) => { m.r(0, 60, 512, 452, 0); c.fillStyle = '#cfcac0'; c.fillRect(0, 60, 512, 452); fenster(c, m, 40, 80, 432, 400, { teile: 3, sims: 0 }); m.loggia(0, 60, 512, 232); 
  if (glas) { c.fillStyle = 'rgba(170,190,195,.55)'; c.fillRect(0, 300, 512, 170); m.glas(0, 300, 512, 170); c.fillStyle = '#9aa0a2'; c.fillRect(0, 292, 512, 10); for (const x of [2, 168, 338, 504]) c.fillRect(x, 292, 7, 190); }
  else { c.fillStyle = '#e4e1da'; c.fillRect(0, 300, 512, 180); m.putz(0, 300, 512, 180); c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(0, 300, 512, 8); }
  c.fillStyle = '#bdbab3'; c.fillRect(0, 478, 512, 34); };
schicht('balkon', (c, m) => bruest(c, m, 0)); schicht('balkonGlas', (c, m) => bruest(c, m, 1));
schicht('modern', (c, m) => { fenster(c, m, 60, 70, 210, 420, { teile: 1, rahmen: '#3b3e40', sims: 0 }); fenster(c, m, 320, 70, 130, 420, { teile: 1, rahmen: '#3b3e40', sims: 0 }); });
schicht('buero', (c, m) => { c.fillStyle = '#7d8488'; c.fillRect(0, 0, 512, 512); m.r(0, 0, 512, 512, 0); for (let i = 0; i < 3; i++) { const g = c.createLinearGradient(0, 90, 0, 420); g.addColorStop(0, '#2c3940'); g.addColorStop(1, '#4d5d66'); c.fillStyle = g; c.fillRect(8 + i * 170, 95, 158, 330); m.glas(8 + i * 170, 95, 158, 330); } c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(0, 440, 512, 8); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(0, 88, 512, 8); });
schicht('blech', (c, m) => { for (let i = 0; i < 32; i++) { const g = c.createLinearGradient(i * 16, 0, i * 16 + 16, 0); g.addColorStop(0, '#fff'); g.addColorStop(.5, '#d6d6d6'); g.addColorStop(1, '#a9a9a9'); c.fillStyle = g; c.fillRect(i * 16, 0, 16, 512); } });
schicht('blechFenster', (c, m) => { zeichner[L.blech](c, m); fenster(c, m, 20, 60, 472, 120, { teile: 5, rahmen: '#8b8f92', sims: 0 }); });
schicht('tor', (c, m) => { c.fillStyle = 'rgba(0,0,0,.4)'; c.fillRect(48, 90, 416, 422); c.fillStyle = '#c9ccce'; c.fillRect(58, 100, 396, 412); m.r(58, 100, 396, 412, 0); m.akzent(58, 100, 396, 412); for (let i = 0; i < 10; i++) { c.fillStyle = 'rgba(0,0,0,.22)'; c.fillRect(58, 100 + i * 41, 396, 4); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(58, 104 + i * 41, 396, 3); } });
schicht('holz', (c, m) => { m.r(0, 0, 512, 512, 0); const r = zufall(5); for (let i = 0; i < 20; i++) { const v = 70 + r() * 45; c.fillStyle = `rgb(${v * 1.25 | 0},${v | 0},${v * .72 | 0})`; c.fillRect(i * 25.6, 0, 25, 512); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(i * 25.6, 0, 2.5, 512); for (let k = 0; k < 14; k++) { c.fillStyle = `rgba(0,0,0,${r() * .13})`; c.fillRect(i * 25.6 + r() * 20, r() * 512, 2, 60 + r() * 200); } } });
schicht('scheune', (c, m) => { zeichner[L.holz](c, m); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(66, 80, 380, 432); c.fillStyle = '#6d4f35'; c.fillRect(76, 90, 175, 422); c.fillRect(261, 90, 175, 422); c.strokeStyle = 'rgba(30,18,8,.6)'; c.lineWidth = 12; for (const x of [76, 261]) { c.strokeRect(x + 8, 98, 159, 400); c.beginPath(); c.moveTo(x + 10, 490); c.lineTo(x + 165, 105); c.stroke(); } });
schicht('kirche', (c, m) => { c.fillStyle = 'rgba(0,0,0,.3)'; const b = (x, y, w, h) => { c.beginPath(); c.moveTo(x, y + h); c.lineTo(x, y + w / 2); c.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0); c.lineTo(x + w, y + h); c.fill(); }; c.fillStyle = '#b99c86'; b(176, 90, 160, 340); m.r(176, 120, 160, 310, 0); c.fillStyle = '#2f3a44'; b(196, 112, 120, 300); m.glas(200, 140, 112, 270); c.strokeStyle = '#1c2126'; c.lineWidth = 4; for (let i = 1; i < 7; i++) { c.beginPath(); c.moveTo(196, 130 + i * 40); c.lineTo(316, 130 + i * 40); c.stroke(); } c.fillRect(253, 112, 5, 300); });
schicht('schule', (c, m) => { fenster(c, m, 24, 90, 464, 300, { teile: 4, kaempfer: .28, rahmen: '#e9e9e6' }); });
schicht('tuerEFH', (c, m) => { tuer(c, m, 176, 150, { glas: 130, dach: 1, akz: 1, f: '#bdbdbd' }); fenster(c, m, 372, 170, 80, 190, { teile: 1, sims: 0 }); });
schicht('tuerAlt', (c, m) => tuer(c, m, 170, 170, { akz: 1, f: '#c4c4c4' }));
schicht('tuerRiegel', (c, m) => { balken(c, m, [...pf, [130, 14, 130, 498, 26], [382, 14, 382, 498, 26], [130, 110, 382, 110, 26]]); tuer(c, m, 170, 172, { akz: 1, f: '#b9b9b9' }); });
schicht('tuerBlock', (c, m) => { c.fillStyle = '#4c5256'; c.fillRect(90, 80, 332, 432); m.r(90, 80, 332, 432, 0); for (const x of [102, 262]) { c.fillStyle = '#39454c'; c.fillRect(x, 92, 148, 408); m.glas(x, 92, 148, 408); } c.fillStyle = '#d5d5d5'; c.fillRect(246, 250, 8, 90); c.fillStyle = '#77797a'; c.fillRect(50, 40, 412, 24); m.r(50, 40, 412, 24, 0); c.fillStyle = '#c9c9c9'; c.fillRect(434, 220, 34, 80); });
schicht('laden', (c, m) => { m.tief(10, 108, 492, 350); c.fillStyle = '#3a3d40'; c.fillRect(0, 96, 512, 416); m.r(0, 0, 512, 512, 0); c.fillStyle = '#e8e5de'; c.fillRect(0, 0, 512, 96); m.akzent(0, 6, 512, 84); const g = c.createLinearGradient(0, 110, 0, 450); g.addColorStop(0, '#8b8371'); g.addColorStop(.6, '#5e5a50'); g.addColorStop(1, '#3a3833'); c.fillStyle = g; c.fillRect(10, 108, 492, 350); const r = zufall(9); for (let k = 0; k < 3; k++) { c.fillStyle = 'rgba(20,18,15,.6)'; c.fillRect(20, 216 + k * 84, 472, 5); for (let i = 0; i < 15; i++) { const h = 16 + r() * 34, w = 16 + r() * 14; c.fillStyle = `hsla(${20 + r() * 40},${12 + r() * 26}%,${34 + r() * 26}%,.75)`; c.fillRect(26 + i * 31, 216 + k * 84 - h, w, h); } } for (const x of [46, 330]) { c.fillStyle = `hsl(${x},30%,62%)`; c.fillRect(x, 150, 118, 150); c.fillStyle = 'rgba(255,255,255,.75)'; c.fillRect(x + 14, 166, 90, 14); c.fillRect(x + 14, 188, 62, 8); c.fillRect(x + 14, 202, 74, 8); } const g2 = c.createLinearGradient(0, 108, 512, 458); g2.addColorStop(0, 'rgba(190,215,230,.34)'); g2.addColorStop(.32, 'rgba(190,215,230,.05)'); g2.addColorStop(.5, 'rgba(190,215,230,.24)'); g2.addColorStop(.56, 'rgba(190,215,230,.02)'); c.fillStyle = g2; c.fillRect(10, 108, 492, 350); m.schau(10, 108, 492, 350); c.fillStyle = '#54585b'; c.fillRect(0, 458, 512, 54); });
schicht('ladenTuer', (c, m) => { zeichner[L.laden](c, m); c.fillStyle = '#2c2f31'; c.fillRect(140, 100, 232, 412); for (const x of [150, 260]) { c.fillStyle = '#6f6a5e'; c.fillRect(x, 112, 102, 388); } m.schau(150, 112, 212, 388); m.tief(140, 100, 232, 412); c.fillStyle = '#dcdcdc'; c.fillRect(246, 270, 7, 100); c.fillRect(260, 270, 7, 100); });
const sand = (c, m, x, y, w, h) => { c.fillStyle = '#e4dccf'; c.fillRect(x, y, w, h); m.akzent(x, y, w, h); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(x, y, w, 4); c.fillStyle = 'rgba(0,0,0,.28)'; c.fillRect(x, y + h - 4, w, 5); };
const gesims = (c, m, y) => { sand(c, m, 0, y, 512, 20); c.fillStyle = 'rgba(0,0,0,.22)'; c.fillRect(0, y + 20, 512, 14); };
schicht('gruender', (c, m) => { gesims(c, m, 484); sand(c, m, 150, 84, 212, 346); sand(c, m, 132, 60, 248, 28); fenster(c, m, 178, 112, 156, 296, { kaempfer: .3, vorhang: 1, sims: 0, dicke: 10 }); sand(c, m, 136, 408, 240, 22); });
schicht('gruenderLaden', (c, m) => { gesims(c, m, 484); laeden(c, m, 182, 104, 148, 304); sand(c, m, 168, 74, 176, 26); fenster(c, m, 182, 104, 148, 304, { sprossen: 3, vorhang: 1, sims: 0 }); sand(c, m, 162, 408, 188, 20); });
schicht('gruenderEG', (c, m) => { for (let i = 0; i < 6; i++) { c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(0, 84 * i + 60, 512, 5); } sand(c, m, 146, 86, 220, 330); fenster(c, m, 172, 112, 168, 296, { kaempfer: .3, sims: 0, vorhang: 1 }); });
schicht('band', (c, m) => { c.fillStyle = '#e9ebec'; c.fillRect(0, 0, 512, 512); m.r(0, 0, 512, 512); m.tief(0, 110, 512, 260); for (let i = 0; i < 2; i++) { const g = c.createLinearGradient(0, 110, 0, 370); g.addColorStop(0, '#26323a'); g.addColorStop(1, '#46565f'); c.fillStyle = g; c.fillRect(5 + i * 256, 110, 246, 260); m.glas(5 + i * 256, 110, 246, 260); } c.fillStyle = 'rgba(0,0,0,.12)'; c.fillRect(254, 0, 4, 512); c.fillRect(0, 440, 512, 4); });
export const schichten = L;

export function fassadenTexturen() {
  const n = zeichner.length, A = new Uint8Array(S * S * 4 * n), B = new Uint8Array(S * S * 4 * n), mach = () => { const c = document.createElement('canvas'); c.width = c.height = K; return c.getContext('2d', { willReadFrequently: true }); }, c = mach(), w = mach(), g = mach(), a = mach(), t = mach(), out = mach();
  zeichner.forEach((f, i) => {
    c.globalAlpha = 1; c.fillStyle = '#fff'; c.fillRect(0, 0, K, K); w.fillStyle = '#fff'; w.fillRect(0, 0, K, K); for (const x of [g, a, t]) { x.fillStyle = '#000'; x.fillRect(0, 0, K, K); }
    const R = (x, col, ...r) => { x.fillStyle = col; x.fillRect(...r); };
    const m = { r: (x, y, W, H) => { R(w, '#000', x, y, W, H); R(g, '#000', x, y, W, H); R(a, '#000', x, y, W, H); }, putz: (x, y, W, H) => { R(w, '#fff', x, y, W, H); R(g, '#000', x, y, W, H); }, glas: (x, y, W, H) => { R(w, '#000', x, y, W, H); R(g, '#fff', x, y, W, H); }, schau: (x, y, W, H) => { R(w, '#000', x, y, W, H); R(a, '#000', x, y, W, H); R(g, '#808080', x, y, W, H); }, akzent: (x, y, W, H) => { R(w, '#000', x, y, W, H); R(g, '#000', x, y, W, H); R(a, '#fff', x, y, W, H); }, tief: (x, y, W, H) => R(t, '#fff', x, y, W, H), loggia: (x, y, W, H) => R(t, '#808080', x, y, W, H), akzentL: (x0, y0, x1, y1, b) => { for (const [x, col] of [[w, '#000'], [a, '#fff']]) { x.strokeStyle = col; x.lineWidth = b; x.beginPath(); x.moveTo(x0, y0); x.lineTo(x1, y1); x.stroke(); } } };
    f(c, m);
    const lies = x => { if (S === K) return x.getImageData(0, 0, K, K).data; out.drawImage(x.canvas, 0, 0, S, S); return out.getImageData(0, 0, S, S).data; }, dc = lies(c).slice(), dw = lies(w).slice(), dg = lies(g).slice(), da = lies(a).slice(), dt = lies(t);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const s = (y * S + x) * 4, d = (i * S * S + (S - 1 - y) * S + x) * 4; A[d] = dc[s]; A[d + 1] = dc[s + 1]; A[d + 2] = dc[s + 2]; A[d + 3] = dw[s]; B[d] = dg[s]; B[d + 1] = da[s]; B[d + 2] = dt[s]; B[d + 3] = 255; }
  });
  return [A, B].map((d, i) => { const t = new THREE.DataArrayTexture(d, S, S, n); t.format = THREE.RGBAFormat; if (!i) t.colorSpace = THREE.SRGBColorSpace; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = quali.aniso; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true; return t; });
}
let tex, basisU; const fein = quali.nah > 0;
const pal = ['#e6dcc8', '#efe9dc', '#d9c9a8', '#cfc8bb', '#e8d3a4', '#dbb98c', '#c9b79f', '#dedbd2', '#b9c0bf', '#d7a98c', '#ece7df', '#cdb27c', '#b9c2a8', '#dcc4ae', '#b7a48c', '#c98f74'], akz = ['#5b3a26', '#3f5a45', '#6b2f2a', '#37506b', '#7a5a3c', '#4a4a48', '#2f4a3a', '#8a8d8c'], stein = ['#b9907a', '#c9bda6', '#a9766a', '#d2c6b0', '#bdb2a2'];
export async function hausInit() {
  tex = fassadenTexturen(); const far = l => ({ value: l.map(c => new THREE.Color(c)) }); basisU = { fA: { value: tex[0] }, fB: { value: tex[1] }, pal: far(pal), akz: far(akz), stein: far(stein) };
  if (fein) { const [c, n] = await Promise.all([schichtTextur('data/m/wand_c.webp', 6, true), schichtTextur('data/m/wand_n.webp', 6, false)]); basisU.wC = { value: c }; basisU.wN = { value: n }; }
}
export function hausMaterial(ortho) {
  const m = new THREE.MeshStandardMaterial({ roughness: .9, metalness: 0, side: THREE.DoubleSide, envMapIntensity: .9 }); m.userData.o = { value: ortho }; if (fein) m.defines = { ...m.defines, FEIN: 1 };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, basisU, { ortho: m.userData.o, nacht: uni.nacht, sonneW: uni.sonne });
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      attribute vec2 aUV; attribute vec4 aI1; attribute vec4 aI2; varying vec2 vU; flat varying vec4 vI1; flat varying vec4 vI2; varying vec3 vL; varying vec3 vNo; varying vec3 vW;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
      vU=aUV/256.; vI1=aI1; vI2=aI2; vL=position*.01; vNo=normal; vW=(modelMatrix*vec4(position,1.)).xyz;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      precision highp sampler2DArray; uniform sampler2DArray fA,fB; uniform vec3 pal[16]; uniform vec3 akz[8]; uniform vec3 stein[5]; uniform sampler2D ortho; uniform float nacht; uniform vec3 sonneW;
      #ifdef FEIN
      uniform sampler2DArray wC,wN;
      #endif
      varying vec2 vU; flat varying vec4 vI1; flat varying vec4 vI2; varying vec3 vL; varying vec3 vNo; varying vec3 vW; float glasF=0.,rauhF=.9; vec3 lichtF=vec3(0.), normW=vec3(0.);
      float h1(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
      float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}`)
      .replace('#include <map_fragment>', `
      { float kind=vI1.x; int st=int(vI1.y+.5); float tint=vI1.z, seed=vI1.w; float d=length(vViewPosition);
      if(kind>.5&&kind<1.5){
        vec2 ou=(vL.xz+102.4)/204.8; vec3 o=texture2D(ortho,ou).rgb; o=mix(vec3(dot(o,vec3(.33))),o,1.2)*.72; bool ton=o.r>o.b*1.22;
        if(st==0&&abs(vNo.y)<.985){ vec2 dn=normalize(vNo.xz+1e-4); vec2 q=vec2(dot(vL.xz,vec2(-dn.y,dn.x)),dot(vL.xz,dn)/max(.25,vNo.y));
          #ifdef FEIN
          float fade=1.-smoothstep(60.,170.,d); vec2 tq=vec2(q.x,-q.y)*.42; float ly=ton?3.:4.; vec2 qx=dFdx(tq), qy=dFdy(tq); vec3 a=textureGrad(wC,vec3(tq,ly),qx,qy).rgb, av=textureLod(wC,vec3(.5,.5,ly),9.).rgb; vec4 n=textureGrad(wN,vec3(tq,ly),qx,qy); vec3 base=mix(o,ton?vec3(.21,.095,.055):vec3(.075,.07,.072),.35); o=mix(o,base*mix(vec3(dot(a,vec3(.33))/dot(av,vec3(.33))),a/max(av,vec3(.01)),.4),fade); vec3 T=vec3(-dn.y,0.,dn.x), Bn=normalize(cross(T,vNo)); normW=(T*(n.x*2.-1.)-Bn*(n.y*2.-1.))*.9*fade; rauhF=mix(.85,n.b,fade);
          #else
          float rw=q.y/.34; o*=.86+.2*fract(rw);
          #endif
        } else { o*=.94+.12*ns(vL.xz*9.)*(1.-smoothstep(15.,60.,d)); }
        diffuseColor.rgb=o;
      } else {
        vec2 cell=floor(vU), f=fract(vU); float fl=vI2.x,bays=vI2.y,door=vI2.z; float r=h1(cell+seed*7.13), rc=h1(vec2(cell.x,seed*3.7)), hz=h1(vec2(seed,tint));
        bool blank=cell.y<0.||cell.y>=fl||bays<.5||cell.x<0.||cell.x>=bays; int l=${L.putz}; bool eg=cell.y<.5&&cell.y>-.5; int wl=0;
        vec3 P=pal[int(mod(tint,16.))], A=akz[int(mod(tint*5.+seed,8.))], SF=stein[int(mod(seed,5.))];
        if(st==2){ P=mix(vec3(.93,.9,.82),P,.3); float q=mod(tint*3.+seed,5.); A=q<2.?vec3(.13,.065,.035):q<3.5?vec3(.2,.1,.05):q<4.3?vec3(.24,.06,.04):vec3(.09,.075,.065); }
        if(!blank){
          if(st==0) l= r<.16?${L.efhKlein}:(eg&&rc>.5?${L.efhGross}:${L.efh});
          else if(st==1) l= eg?${L.altEG}:${L.alt};
          else if(st==2) l= rc<.42?${L.riegel1}:(rc<.62?${L.riegel2}:${L.riegel3});
          else if(st==3) l= mod(cell.x+seed,3.)<1.?${L.balkon}:(r<.1?${L.efhKlein}:${L.block});
          else if(st==4) l= mod(cell.x+seed,3.)<1.&&cell.y>.5?${L.balkonGlas}:(rc<.25?${L.efhGross}:${L.modern});
          else if(st==5) l=${L.buero}; else if(st==6) l= cell.y>=fl-1.?${L.blechFenster}:${L.blech};
          else if(st==7) l= seed>150.?${L.holz}:${L.putz}; else if(st==8) l=${L.kirche}; else if(st==9) l=${L.holz}; else if(st==11) l=${L.schule};
          else if(st==10){ l= eg?${L.gruenderEG}:(hz<.45?${L.gruenderLaden}:${L.gruender}); A=(hz<.45&&!eg)?A:SF; } else if(st==12) l=${L.band};
          if(eg&&abs(cell.x-door)<.5) l= st==0?${L.tuerEFH}:st==1||st==10?${L.tuerAlt}:st==2?${L.tuerRiegel}:st==6||st==7?${L.tor}:st==9?${L.scheune}:st==8?${L.tuerAlt}:${L.tuerBlock};
        } else if(st==2&&cell.y>=fl) l=${L.riegel2}; else if(st==6) l=${L.blech}; else if(st==9||(st==7&&seed>150.)) l=${L.holz}; else if(st==12&&cell.y>=0.&&bays>.5) l=${L.band};
        if(kind>1.5&&eg&&!blank){ float q=abs(cell.x-door); bool lad=kind>2.5; if(q<.5&&!lad) l=${L.ladenTuer}; else if(q<1.5&&!lad||lad&&(q>.5)) l= lad&&mod(cell.x+seed,5.)<1.?${L.ladenTuer}:${L.laden}; if(l==${L.laden}||l==${L.ladenTuer}) A=mix(akz[int(mod(seed+tint+(lad?floor(cell.x/4.):0.),8.))],vec3(.2),.25); }
        vec2 dx=dFdx(vU),dy=dFdy(vU); vec3 Tn=vec3(vNo.z,0.,-vNo.x); vec3 V=normalize(cameraPosition-vW); vec2 f2=f; float laib=0., schat=0.; vec3 vt=vec3(dot(V,Tn),V.y,dot(V,vNo));
        #ifdef FEIN
        vec3 wx=dFdx(vW), wy=dFdy(vW); vec2 ku=vec2(length(vec2(dx.x,dy.x))/max(1e-5,length(vec2(dot(wx,Tn),dot(wy,Tn)))),length(vec2(dx.y,dy.y))/max(1e-5,length(vec2(wx.y,wy.y)))); float ndh=1.-smoothstep(70.,130.,d);
        if(ndh>0.&&vt.z>.04){ float rec=textureGrad(fB,vec3(f,float(l)),dx,dy).b; if(rec>.25){ float dep=(rec>.75?.17:.95)*ndh; vec2 of=vt.xy/vt.z*dep*ku; f2=clamp(f-of,vec2(.002),vec2(.998)); vec2 fc=f-of; float r2=textureGrad(fB,vec3(f2,float(l)),dx,dy).b; if(r2<.25||rec<.75&&(fc.y>.88)||rec>.75&&(fc.x<0.||fc.x>1.)){ laib=1.; f2=f; } else { vec3 so=vec3(dot(sonneW,Tn),sonneW.y,dot(sonneW,vNo)); if(so.z>.03){ vec2 fs=f2+so.xy/so.z*dep*ku; float r3=textureGrad(fB,vec3(clamp(fs,vec2(.002),vec2(.998)),float(l)),dx,dy).b; schat=1.-smoothstep(.15,.35,r3); if(rec<.75&&fs.y>.88) schat=1.; } } } }
        #endif
        vec4 a=textureGrad(fA,vec3(f2,float(l)),dx,dy), b=textureGrad(fB,vec3(f2,float(l)),dx,dy); vec2 wq=vec2(dot(vW,Tn),vW.y);
        float n=ns(wq*1.3)*.5+ns(wq*.31)*.5; float putz=.8+.14*n; vec3 rel=vec3(1.); if(st==8){ P= tint>254.?vec3(.4,.17,.115):vec3(.72,.66,.55); } if(st==6) P=mix(vec3(.6,.63,.66),P,.3); if(st==10&&eg&&hz>.5) P=mix(P,SF,.7);
        #ifdef FEIN
        float nw=1.-smoothstep(25.,75.,d); if(nw>0.&&a.a>.1||b.g>.5){ float ly= st==8?1.:(st==3||st==5||st==11)&&hz<.4?2.:0.; vec2 tq=wq*(ly>.5?.45:.6), qx=dFdx(tq), qy=dFdy(tq); vec3 tc=textureGrad(wC,vec3(tq,ly),qx,qy).rgb, av=textureLod(wC,vec3(.5,.5,ly),9.).rgb; vec4 tn=textureGrad(wN,vec3(tq,ly),qx,qy); rel=mix(vec3(1.),tc/max(av,vec3(.01)),nw*(ly>.5?1.:.7)); normW=(Tn*(tn.x*2.-1.)+vec3(0.,tn.y*2.-1.,0.))*nw*(ly>.5?.9:.55)*max(a.a,b.g*.4); }
        #endif
        vec3 wand=P*putz*rel; vec3 c=a.rgb*mix(vec3(1.),wand,a.a); c=mix(c,a.rgb*A*rel,b.g); if(laib>.5) c=wand*.62;
        float yb=vU.y*(fl>.5?1.:1.); c*=1.-.22*(1.-smoothstep(0.,.25,yb))*a.a; float str=ns(vec2(wq.x*2.6,wq.y*.22)); c*=1.-.13*smoothstep(.55,.9,str)*a.a; if(cell.y<0.) c=vec3(.3,.29,.275)*putz*rel;
        float gl=b.r*(1.-laib); glasF=gl>.75?1.:0.; float schau=gl>.3&&gl<.75?1.:0.; float an=step(.52,h1(cell*1.7+seed*2.3)); vec3 wl2=mix(vec3(1.,.66,.36),vec3(1.,.84,.62),r);
        #ifdef FEIN
        if(gl>.3&&d<85.&&vt.z>.03){ vec2 rm=1./max(ku,vec2(.05)); float tr=schau>.5?5.:3.6; vec3 ro=vec3(f2*rm,0.), rd=vec3(-vt.xy,vt.z)/max(length(vt),.01); vec3 t3=vec3((rd.x>0.?rm.x-ro.x:-ro.x)/(abs(rd.x)<1e-3?(rd.x>0.?1e-3:-1e-3):rd.x),(rd.y>0.?rm.y-ro.y:-ro.y)/(abs(rd.y)<1e-3?(rd.y>0.?1e-3:-1e-3):rd.y),tr/max(rd.z,1e-3)); float t=min(t3.x,min(t3.y,t3.z)); vec3 h=ro+rd*t; vec3 rw=pal[int(mod(seed+cell.x*3.+cell.y*7.,16.))]; vec3 ic= t==t3.z?rw*.8:t==t3.y?(rd.y>0.?vec3(.8):vec3(.28,.2,.13)):rw*.6; if(t==t3.z){ vec2 bq=h.xy/rm; if(bq.y<.38&&h1(floor(vec2(bq.x*3.,1.))+cell)>.4) ic=vec3(.2,.16,.13)*(1.+h1(floor(bq*vec2(18.,9.))+cell)); if(schau>.5) ic=mix(ic,vec3(h1(floor(h.xy*vec2(5.,3.))),h1(floor(h.xy*vec2(5.,3.))+7.),h1(floor(h.xy*vec2(5.,3.))+3.))*.6+.1,.75); } float li=(1.-h.z/tr*.55); vec3 tagI=ic*li*(schau>.5?.42:.16); float vh=schau>.5?0.:step(f2.x*2.<1.?f2.x:1.-f2.x,.36+.05*r)*step(.35,rc); vec3 vorh=vec3(.62,.59,.53)*(.75+.25*sin(f2.x*260.)); tagI=mix(tagI,vorh*.42,vh*.85); float ndn=1.-smoothstep(55.,85.,d); c=mix(c,tagI,ndn); lichtF+=nacht*ndn*(schau>.5?1.3:an)*mix(ic*li,vorh*.6,vh*.8)*wl2*1.5; c*=mix(1.,.5,schat*.6); }
        lichtF+=nacht*smoothstep(55.,85.,d)*(glasF*an*wl2*(.3+.4*r)*(st==5||st==12?.6:.8)+schau*a.rgb*1.4);
        #else
        lichtF=nacht*(glasF*an*wl2*(.45+.5*r)*.7+schau*a.rgb*vec3(1.5,1.35,1.1));
        #endif
        c*=mix(1.,.58,schat*(1.-nacht)*(1.-gl)); diffuseColor.rgb=c; rauhF=mix(.92,.5,b.g*.3); glasF=max(glasF,schau*.8);
      } }`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(rauhF,.04,glasF);')
      .replace('#include <normal_fragment_maps>', 'normal=normalize(normal+faceDirection*(viewMatrix*vec4(normW,0.)).xyz);')
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=lichtF;')
      .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\n material.specularColor=mix(material.specularColor,vec3(.11),glasF);');
  };
  m.customProgramCacheKey = () => 'haus2'; return m;
}

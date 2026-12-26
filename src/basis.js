// Gemeinsamer Zustand, Hilfen, Qualitaet
import * as THREE from 'three';
export const mobil = matchMedia('(pointer:coarse)').matches && !matchMedia('(pointer:fine)').matches || /Android|iPhone|iPad/i.test(navigator.userAgent);
// sicht = Kacheln laden, haus = Haeuser zeichnen, luft = scharfes Luftbild, nah = Materialboden, pixel = Obergrenze der Bildpunkte in Mio.
const Q = {
  tief:   { name:'tief',   pixel:.75, sicht:380,  haus:560,  luft:130, nah:0,   schatten:1024, schattenWeit:60,  bloom:0, gras:0,     nahbaum:0,  busch:60,  verkehr:8,  leute:7,  aniso:2, nebel:.0016, msaa:0, tex:512 },
  mittel: { name:'mittel', pixel:1.5, sicht:800,  haus:1000, luft:280, nah:90,  schatten:2048, schattenWeit:110, bloom:1, gras:14000, nahbaum:55, busch:120, verkehr:15, leute:14, aniso:4, nebel:.0006, msaa:2, tex:512 },
  hoch:   { name:'hoch',   pixel:2.3, sicht:1200, haus:1600, luft:420, nah:130, schatten:2048, schattenWeit:150, bloom:1, gras:36000, nahbaum:85, busch:180, verkehr:24, leute:22, aniso:8, nebel:.00026, msaa:4, tex:1024 },
  ultra:  { name:'ultra',  pixel:4.2, sicht:1900, haus:4000, luft:520, nah:170, schatten:4096, schattenWeit:220, bloom:1, gras:60000, nahbaum:120,busch:260, verkehr:32, leute:30, aniso:16,nebel:.0002, msaa:4, tex:1024 },
};
const url = new URLSearchParams(location.search);
export const qName = url.get('q') || localStorage.getItem('aw_q') || (mobil ? 'tief' : 'hoch');
export const quali = { ...(Q[qName] || Q.hoch) };
if (mobil) { quali.verkehr = Math.min(quali.verkehr, 10); quali.leute = Math.min(quali.leute, 9); }
export const G = { zeit: 15.4, tempo: 1, pause: false, geld: 500, leben: 100, innen: null, regen: 0, frame: 0, t: 0, param: url };
export const uni = { zeit: { value: 0 }, nacht: { value: 0 }, nass: { value: 0 }, wind: { value: 1 }, cam: { value: new THREE.Vector3() }, fokus: { value: new THREE.Vector3() }, nahbaum: { value: quali.nahbaum }, sonne: { value: new THREE.Vector3(.4, .8, .3) } };
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;
export const wrap = a => { a = (a + Math.PI) % (2 * Math.PI); return a < 0 ? a + Math.PI : a - Math.PI; };
export const daempf = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
export const stufe = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
export function zufall(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export const pick = a => a[Math.random() * a.length | 0];
export async function hol(u, art = 'buf') {
  for (let k = 0; ; k++) try {
    const r = await fetch(u); if (!r.ok) throw Error(r.status + ' ' + u);
    if (art === 'json') return await r.json();
    let b = await r.arrayBuffer(); const h = new Uint8Array(b, 0, 2);
    if (h[0] === 31 && h[1] === 139) b = await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
    return b;
  } catch (e) { if (k > 2) throw e; await new Promise(r => setTimeout(r, 500 * (k + 1))); }
}
export function leinwand(w, h, f) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; }
export function textur(c, srgb = true) { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = quali.aniso; return t; }
export const text = (ctx, s, x, y, max) => { let f = parseInt(ctx.font.match(/(\d+)px/)[1]); const fam = ctx.font; while (ctx.measureText(s).width > max && f > 8) { f -= 2; ctx.font = fam.replace(/\d+px/, f + 'px'); } ctx.fillText(s, x, y); };

// Arbeit, die Zeit braucht, wird in kleine Haeppchen zerlegt, damit nie ein Bild ausfaellt.
const arbeit = [];
export function spaeter(gen, prio = 1) { const j = { g: gen, p: prio }; const i = arbeit.findIndex(a => a.p > prio); i < 0 ? arbeit.push(j) : arbeit.splice(i, 0, j); return j; }
export function arbeiten(ms) { const t0 = performance.now(); let n = 0; while (arbeit.length && (n === 0 || performance.now() - t0 < ms)) { const j = arbeit[0]; n++; if (j.weg || j.g.next().done) { const i = arbeit.indexOf(j); if (i >= 0) arbeit.splice(i, 1); } } return arbeit.length; }

// Bild ohne Ruckeln laden: im Hintergrund entpacken, dann hoechstens eines pro Haeppchen zur Grafikkarte schicken
export const grafik = { r: null };
const lader = new THREE.ImageBitmapLoader().setOptions({ premultiplyAlpha: 'none', colorSpaceConversion: 'none' });
export function bild(u, f, o = {}) {
  lader.load(u, b => {
    const t = new THREE.Texture(b); t.flipY = false;
    if (o.roh) { t.minFilter = t.magFilter = THREE.NearestFilter; t.generateMipmaps = false; } else { if (o.srgb !== false) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = o.aniso ?? quali.aniso; }
    if (o.wrap) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.needsUpdate = true;
    const fertig = () => { if (o.noetig && !o.noetig()) { b.close?.(); f(null); } else { grafik.r.initTexture(t); b.close?.(); f(t); } };
    if (o.sofort) fertig(); else spaeter((function* () { fertig(); })(), 0);
  }, undefined, () => f(null));
}
// Streifenbild (n Schichten untereinander) -> Textur-Array
export async function schichtTextur(u, n, srgb) {
  const s = quali.tex, im = await new Promise((r, x) => { const i = new Image(); i.onload = () => r(i); i.onerror = () => x(Error('Bild ' + u)); i.src = u; });
  const c = document.createElement('canvas'); c.width = c.height = s; const x = c.getContext('2d', { willReadFrequently: true }), d = new Uint8Array(s * s * 4 * n), q = im.width;
  for (let i = 0; i < n; i++) { x.drawImage(im, 0, i * q, q, q, 0, 0, s, s); d.set(x.getImageData(0, 0, s, s).data, i * s * s * 4); }
  const t = new THREE.DataArrayTexture(d, s, s, n); t.format = THREE.RGBAFormat; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = quali.aniso; t.needsUpdate = true; return t;
}

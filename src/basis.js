// Gemeinsamer Zustand, Hilfen, Qualitaet
import * as THREE from 'three';
export const mobil = matchMedia('(pointer:coarse)').matches && !matchMedia('(pointer:fine)').matches || /Android|iPhone|iPad/i.test(navigator.userAgent);
const Q = {
  tief:   { name:'tief',   pr:.8, sicht:420, haus:650,  gross:0,   schatten:1024, schattenWeit:70,  ao:0, bloom:0, gras:0,     nahbaum:0,  busch:70,  verkehr:8,  leute:8,  aniso:2, nebel:.0022, msaa:0 },
  mittel: { name:'mittel', pr:1,  sicht:800, haus:1100, gross:130, schatten:2048, schattenWeit:130, ao:0, bloom:1, gras:9000,  nahbaum:55, busch:130, verkehr:16, leute:14, aniso:4, nebel:.0011, msaa:2 },
  hoch:   { name:'hoch',   pr:1,  sicht:1700,haus:2400, gross:210, schatten:4096, schattenWeit:220, ao:0, bloom:1, gras:26000, nahbaum:95, busch:220, verkehr:28, leute:26, aniso:8, nebel:.00042, msaa:4 },
  ultra:  { name:'ultra',  pr:1.25,sicht:2600,haus:6000, gross:270, schatten:4096, schattenWeit:300, ao:1, bloom:1, gras:42000, nahbaum:130,busch:300, verkehr:36, leute:34, aniso:16,nebel:.00034, msaa:4 },
};
const url = new URLSearchParams(location.search);
export const qName = url.get('q') || localStorage.getItem('aw_q') || (mobil ? 'tief' : 'hoch');
export const quali = { ...(Q[qName] || Q.hoch) };
if (mobil) { quali.verkehr = Math.min(quali.verkehr, 12); quali.leute = Math.min(quali.leute, 10); }
export const G = { zeit: 10.5, tempo: 1, pause: false, geld: 500, leben: 100, innen: null, regen: 0, frame: 0, t: 0, param: url };
export const uni = { zeit: { value: 0 }, nacht: { value: 0 }, nass: { value: 0 }, wind: { value: 1 }, cam: { value: new THREE.Vector3() }, fokus: { value: new THREE.Vector3() }, nahbaum: { value: quali.nahbaum } };
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;
export const wrap = a => { a = (a + Math.PI) % (2 * Math.PI); return a < 0 ? a + Math.PI : a - Math.PI; };
export const daempf = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
export function zufall(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export const pick = a => a[Math.random() * a.length | 0];
export async function hol(u, art = 'buf') {
  for (let k = 0; ; k++) try {
    const r = await fetch(u); if (!r.ok) throw Error(r.status + ' ' + u);
    if (art === 'json') return r.json();
    let b = await r.arrayBuffer(); const h = new Uint8Array(b, 0, 2);
    if (h[0] === 31 && h[1] === 139) b = await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
    return b;
  } catch (e) { if (k > 2) throw e; await new Promise(r => setTimeout(r, 500 * (k + 1))); }
}
export function leinwand(w, h, f) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; }
export function textur(c, srgb = true) { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = quali.aniso; return t; }
export const text = (ctx, s, x, y, max) => { let f = parseInt(ctx.font.match(/(\d+)px/)[1]); const fam = ctx.font; while (ctx.measureText(s).width > max && f > 8) { f -= 2; ctx.font = fam.replace(/\d+px/, f + 'px'); } ctx.fillText(s, x, y); };

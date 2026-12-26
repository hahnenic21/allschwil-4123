// Welt: Hoehen, Bodenmaske, Kacheln, Vegetation, Mobiliar, Kollision
import * as THREE from 'three';
import { quali, uni, G, hol, leinwand, textur, zufall, clamp } from './basis.js';
import { hausMaterial } from './fassade.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
export const W = { gruppe: new THREE.Group(), kacheln: new Map(), netz: null, laeden: [], moebel: null, tram: null, grenze: null };
const GW = 2241, GH = 2001, GR = 2.5; let H, M, MW = 5600, MH = 5000; const X0 = -2800, Z0 = -2500;
export const KL = { strasse: 1, trottoir: 2, garten: 3, feld: 4, wald: 5, wasser: 6, haus: 7, kies: 8, pool: 9, platz: 10 };
export function hoehe(x, z) {
  let u = (x - X0) / GR, v = (z - Z0) / GR; u = clamp(u, 0, GW - 1.001); v = clamp(v, 0, GH - 1.001);
  const i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * GW + i, h00 = H[k], h10 = H[k + 1], h01 = H[k + GW], h11 = H[k + GW + 1];
  return a + b <= 1 ? h00 + (h10 - h00) * a + (h01 - h00) * b : h11 + (h01 - h11) * (1 - a) + (h10 - h11) * (1 - b);
}
export function normale(x, z, o = new THREE.Vector3()) { const e = 1.5; return o.set(hoehe(x - e, z) - hoehe(x + e, z), 2 * e, hoehe(x, z - e) - hoehe(x, z + e)).normalize(); }
export function boden(x, z) { const i = x - X0 | 0, j = z - Z0 | 0; return i < 0 || j < 0 || i >= MW || j >= MH ? 0 : M[j * MW + i]; }
// ---------- Kollision
const ZG = 12, gitter = new Map(); const gk = (i, j) => i * 4096 + j;
function rein(s) { const x0 = Math.floor(Math.min(s[0], s[2]) / ZG), x1 = Math.floor(Math.max(s[0], s[2]) / ZG), z0 = Math.floor(Math.min(s[1], s[3]) / ZG), z1 = Math.floor(Math.max(s[1], s[3]) / ZG); for (let i = x0; i <= x1; i++) for (let j = z0; j <= z1; j++) { const k = gk(i + 512, j + 512); let l = gitter.get(k); if (!l) gitter.set(k, l = []); l.push(s); } }
export const pfosten = new Map();
export function addPfosten(p) { const k = gk(Math.floor(p.x / ZG) + 512, Math.floor(p.z / ZG) + 512); let l = pfosten.get(k); if (!l) pfosten.set(k, l = []); l.push(p); }
export function nahePfosten(x, z, f) { const i = Math.floor(x / ZG) + 512, j = Math.floor(z / ZG) + 512; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const l = pfosten.get(gk(i + a, j + b)); if (l) for (const p of l) if (!p.weg) f(p); } }
const tr = { x: 0, z: 0, nx: 0, nz: 0, tief: 0 };
// Kreis gegen Waende; ruft f(nx,nz,tiefe) und schiebt heraus
export function stoss(p, r, y, hoch, f) {
  let n = 0;
  for (let it = 0; it < 3; it++) {
    let best = 0, bn = null; const i0 = Math.floor((p.x - r) / ZG), i1 = Math.floor((p.x + r) / ZG), j0 = Math.floor((p.z - r) / ZG), j1 = Math.floor((p.z + r) / ZG);
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) { const l = gitter.get(gk(i + 512, j + 512)); if (l) for (const s of l) {
      if (s[4] > y + hoch || s[5] < y + .35) continue;
      const dx = s[2] - s[0], dz = s[3] - s[1], t = clamp(((p.x - s[0]) * dx + (p.z - s[1]) * dz) / (dx * dx + dz * dz), 0, 1), ex = p.x - s[0] - dx * t, ez = p.z - s[1] - dz * t, d = Math.hypot(ex, ez);
      if (d < r && r - d > best) { best = r - d; const q = d || 1; bn = d > 1e-4 ? [ex / q, ez / q] : [-dz / Math.hypot(dx, dz), dx / Math.hypot(dx, dz)]; }
    } }
    if (!bn) break; p.x += bn[0] * best; p.z += bn[1] * best; f && f(bn[0], bn[1], best); n++;
  }
  return n;
}
// Strahl gegen Waende (2D + Hoehe) -> Distanz oder max
export function strahl(ox, oy, oz, dx, dy, dz, max) {
  let best = max, trf = null; const hx = Math.hypot(dx, dz) || 1e-6, st = ZG * .5, seen = new Set();
  for (let d = 0; d < best + st; d += st) { const px = ox + dx * d, pz = oz + dz * d; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const k = gk(Math.floor(px / ZG) + 512 + a, Math.floor(pz / ZG) + 512 + b); if (seen.has(k)) continue; seen.add(k); const l = gitter.get(k); if (l) for (const s of l) {
    const ex = s[2] - s[0], ez = s[3] - s[1], q = dx * ez - dz * ex; if (Math.abs(q) < 1e-9) continue; const t = ((s[0] - ox) * ez - (s[1] - oz) * ex) / q, u = ((s[0] - ox) * dz - (s[1] - oz) * dx) / q;
    if (t > .02 && t < best && u >= 0 && u <= 1) { const y = oy + dy * t; if (y > s[4] && y < s[5]) { best = t; trf = s; } } } }
    if (hx < .05) break; }
  // Boden
  for (let d = .5; d < best; d += Math.max(.6, d * .04)) if (oy + dy * d < hoehe(ox + dx * d, oz + dz * d)) { best = d; trf = 'boden'; break; }
  return { d: best, wand: trf };
}
// ---------- Materialien
let detail; const bodenMat = o => {
  const m = new THREE.MeshStandardMaterial({ map: o, roughness: .96, metalness: 0, envMapIntensity: .55 }); m.userData.d = { value: detail };
  m.onBeforeCompile = s => { s.uniforms.det = m.userData.d; s.uniforms.nass = uni.nass;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWp=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D det; uniform float nass; varying vec3 vWp;')
      .replace('#include <map_fragment>', `#include <map_fragment>
      float dd=length(vViewPosition), fd=1.-smoothstep(12.,60.,dd); vec3 dt=texture2D(det,vWp.xz*.55).rgb, d2=texture2D(det,vWp.xz*.071).rgb;
      float gr=smoothstep(.02,.1,diffuseColor.g-max(diffuseColor.r,diffuseColor.b)); diffuseColor.rgb*=mix(1.,.62+.76*mix(dt.r,dt.g,gr),fd*.32)*(.95+.1*d2.b); diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.33))),diffuseColor.rgb,1.12)*.8;`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor=mix(roughnessFactor,.18+.3*d2.b,nass*(1.-gr)); diffuseColor.rgb*=1.-.35*nass;'); };
  m.customProgramCacheKey = () => 'boden'; return m; };
function detailTextur() {
  const n = 512, c = leinwand(n, n, () => {}), x = c.getContext('2d'), im = x.createImageData(n, n), r = zufall(3);
  const lay = [1, 2, 4, 8, 16, 32].map(s => { const k = n / s, a = new Float32Array(k * k); for (let i = 0; i < k * k; i++) a[i] = r(); return (u, v) => { u /= s; v /= s; const i = u | 0, j = v | 0, f = u - i, g = v - j, q = (p, w) => a[(w % k) * k + p % k]; return (q(i, j) * (1 - f) + q(i + 1, j) * f) * (1 - g) + (q(i, j + 1) * (1 - f) + q(i + 1, j + 1) * f) * g; }; });
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const l = lay.map(f => f(i, j)), k = (j * n + i) * 4; im.data[k] = 255 * (.5 * l[0] + .25 * l[1] + .1 * l[2] + .15 * l[4]); im.data[k + 1] = 255 * clamp(.5 + 1.3 * ((.35 * l[1] + .35 * l[2] + .3 * l[3]) - .5), 0, 1); im.data[k + 2] = 255 * (.3 * l[3] + .3 * l[4] + .4 * l[5]); im.data[k + 3] = 255; }
  x.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = quali.aniso; return t;
}
const mauerMat = new THREE.MeshStandardMaterial({ color: 0xb3aea4, roughness: .95, side: THREE.DoubleSide });
const poolMat = new THREE.MeshStandardMaterial({ color: 0x3fb4cf, roughness: .06, metalness: .1, transparent: true, opacity: .72 }), teichMat = new THREE.MeshStandardMaterial({ color: 0x3a4a3c, roughness: .05, metalness: .2, transparent: true, opacity: .9 });
for (const m of [poolMat, teichMat]) { m.onBeforeCompile = s => { s.uniforms.uz = uni.zeit; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWp=(modelMatrix*vec4(position,1.)).xyz;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uz; varying vec3 vWp;').replace('#include <normal_fragment_maps>', `vec2 q=vWp.xz; vec3 wn=vec3(sin(q.x*2.1+uz*1.3)+sin(q.y*3.3-uz*1.7+q.x),0.,cos(q.y*2.4+uz*1.1)+sin(q.x*3.9+uz*2.)); normal=normalize(normal+(viewMatrix*vec4(wn*.022,0.)).xyz);`); }; }
// ---------- Baeume
const BA = { typen: [] };
function blattTextur(nadel) {
  return leinwand(512, 512, (c, w) => { const r = zufall(nadel ? 8 : 4); const cl = [...Array(9)].map((_, i) => { const a = i * .7 + r(), d = i ? 95 + r() * 75 : 0; return [256 + Math.cos(a * 2) * d, 256 + Math.sin(a * 2) * d, 58 + r() * 28]; }); for (let i = 0; i < (nadel ? 1500 : 560); i++) { const a = r() * 6.283, q = cl[i % 9], d0 = Math.sqrt(r()), d = nadel ? d0 * 226 : d0 * q[2], x = (nadel ? 256 : q[0]) + Math.cos(a) * d, y = (nadel ? 256 : q[1]) + Math.sin(a) * d, l = 40 + r() * 34 + 6; c.save(); c.translate(x, y); c.rotate(r() * 6.28); c.fillStyle = nadel ? `hsl(${120 + r() * 25},${22 + r() * 14}%,${l * .62}%)` : `hsl(${72 + r() * 30},${34 + r() * 20}%,${28 + r() * 26}%)`; if (nadel) { c.fillRect(-1.6, -17, 3.2, 34); } else { c.beginPath(); c.ellipse(0, 0, 6 + r() * 4, 11 + r() * 6, 0, 0, 6.3); c.fill(); c.strokeStyle = 'rgba(0,0,0,.14)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, -14); c.lineTo(0, 14); c.stroke(); } c.restore(); } });
}
function kronenGeo(typ, n, r) {
  // Einheitsbaum: Hoehe 1, Kronenradius 1 (separat skaliert)
  const P = [], N = [], U = [], C = [], I = []; const v = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), q = new THREE.Quaternion(), e = new THREE.Euler();
  for (let k = 0; k < n; k++) {
    let x, y, z, s;
    if (typ === 'nadel') { const t = Math.pow(r(), .8); y = .12 + t * .86; const R = (1 - t) * .95 + .05, w = r() * 6.283; x = Math.cos(w) * R * (.5 + .5 * r()); z = Math.sin(w) * R * (.5 + .5 * r()); s = .34 + (1 - t) * .34; }
    else { const w = r() * 6.283, u = r() * 2 - 1, d = .55 + .45 * Math.cbrt(r()), h = Math.sqrt(1 - u * u); x = Math.cos(w) * h * d * .82; z = Math.sin(w) * h * d * .82; y = .62 + u * d * .34; const bu = 1 + Math.sin(w * 3 + u * 4) * .12; x *= bu; z *= bu; s = .3 + r() * .2; }
    e.set(r() * 6.28, r() * 6.28, r() * 6.28); if (typ === 'nadel') e.set(-1.1 + r() * .5, Math.atan2(x, z), r() * .6, 'YXZ'); q.setFromEuler(e); const o = P.length / 3;
    for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { v.set(i * s, j * s, 0).applyQuaternion(q); P.push(x + v.x, y + v.y * .32, z + v.z); a.set(x + v.x * .5, (y - .55) * 2.2 + .35 + v.y * .3, z + v.z * .5).normalize(); N.push(a.x, a.y, a.z); U.push((i + 1) / 2, (j + 1) / 2); const ao = clamp(.22 + .75 * (y - .3) + .5 * (x * x + z * z), .2, 1.15) * (.75 + r() * .3); C.push(ao, ao, ao); }
    I.push(o, o + 1, o + 2, o, o + 2, o + 3);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); return g;
}
function stammGeo(typ, r) {
  const gs = [new THREE.CylinderGeometry(.045, .085, typ === 'nadel' ? .9 : .62, 7, 3, true).translate(0, typ === 'nadel' ? .45 : .31, 0)];
  if (typ !== 'nadel') for (let i = 0; i < 6; i++) { const g = new THREE.CylinderGeometry(.012, .034, .42, 5, 1, true).translate(0, .21, 0); g.rotateZ(.65 + r() * .35); g.scale(1.6, 1, 1.6); g.rotateY(i * 1.05 + r()); g.translate(0, .3 + r() * .2, 0); gs.push(g); }
  const g = mergeGeometries(gs); const n = g.attributes.position.count; g.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(n * 3).fill(1), 3)); return g;
}
const wind = `float ph=instanceMatrix[3].x*.13+instanceMatrix[3].z*.17; transformed.xz+=vec2(sin(uz*1.1+ph+position.y*2.),cos(uz*.9+ph))*.018*uw*smoothstep(.2,1.,position.y); transformed.x+=sin(uz*4.+position.x*9.+ph)*.006*uw*smoothstep(.2,1.,position.y);`;
export function windMat(m, extra = '', key) {
  m.onBeforeCompile = s => { s.uniforms.uz = uni.zeit; s.uniforms.uw = uni.wind; s.uniforms.fok = uni.fokus; s.uniforms.nb = uni.nahbaum; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uz,uw,nb; uniform vec3 fok;').replace('#include <begin_vertex>', '#include <begin_vertex>\n' + wind + extra);
    s.fragmentShader = s.fragmentShader.replace('#include <lights_fragment_begin>', '#ifdef DOUBLE_SIDED\n normal*=faceDirection; geometryNormalFix=1.;\n#endif\n#include <lights_fragment_begin>').replace('geometryNormalFix=1.;', '').replace('#include <alphatest_fragment>', key==='fern'?'#include <alphatest_fragment>':'float nahd=length(vViewPosition); if(nahd<1.2||(nahd<3.2&&fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9898,78.233)))*43758.5)>(nahd-1.2)*.5)) discard;\n#include <alphatest_fragment>'); };
  m.customProgramCacheKey = () => key; return m;
}
function impostor(renderer, typ, geoK, geoS, tex, rinde) {
  const sc = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1.35, 1.35, 1.02, -.02, .1, 10); cam.position.set(0, 0, 5); sc.add(new THREE.AmbientLight(0xffffff, 3.1));
  const k = new THREE.Mesh(geoK, new THREE.MeshLambertMaterial({ map: tex, alphaTest: .4, side: THREE.DoubleSide, vertexColors: true })), s = new THREE.Mesh(geoS, new THREE.MeshLambertMaterial({ color: rinde })); sc.add(k, s);
  const rt = new THREE.WebGLRenderTarget(512, 512, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, colorSpace: THREE.SRGBColorSpace }); const tm = renderer.toneMapping; renderer.toneMapping = THREE.NoToneMapping; renderer.setClearColor(typ === 'nadel' ? 0x2c3a26 : 0x55662f, 0); renderer.setRenderTarget(rt); renderer.clear(); renderer.render(sc, cam); renderer.setRenderTarget(null); renderer.toneMapping = tm; rt.texture.anisotropy = 4; return rt.texture;
}
function baumTypen(renderer) {
  for (const typ of ['laub', 'nadel']) {
    const r = zufall(typ === 'laub' ? 11 : 22), t = textur(blattTextur(typ === 'nadel')), gk_ = kronenGeo(typ, typ === 'nadel' ? 190 : 260, r), gs = stammGeo(typ, r), rinde = typ === 'nadel' ? 0x5a4334 : 0x6b5e4e;
    const mk = windMat(new THREE.MeshStandardMaterial({ map: t, alphaTest: .42, side: THREE.DoubleSide, vertexColors: true, roughness: .85, envMapIntensity: .32 }), '', 'krone'), ms = windMat(new THREE.MeshStandardMaterial({ color: rinde, roughness: 1 }), '', 'stamm');
    const N = quali.nahbaum ? 900 : 0, krone = new THREE.InstancedMesh(gk_, mk, Math.max(N, 1)), stamm = new THREE.InstancedMesh(gs, ms, Math.max(N, 1)); krone.count = stamm.count = 0; krone.castShadow = stamm.castShadow = krone.receiveShadow = true; krone.frustumCulled = stamm.frustumCulled = false;
    krone.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(Math.max(N, 1) * 3), 3); W.gruppe.add(krone, stamm);
    const it = impostor(renderer, typ, gk_, gs, t, rinde), g = new THREE.BufferGeometry(), P = [], U = [], Nn = [], I = [];
    for (let k = 0; k < 2; k++) { const c = k ? 0 : 1, s = k ? 1 : 0, o = k * 4; for (const [i, j] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) { P.push(i * 1.35 * c, j * 1.04 - .02, i * 1.35 * s); U.push((i + 1) / 2, j); Nn.push(i * c * .7, .25 + j * .8, i * s * .7 + (k ? 0 : .0)); } I.push(o, o + 1, o + 2, o, o + 2, o + 3); }
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setAttribute('normal', new THREE.Float32BufferAttribute(Nn, 3)); g.setIndex(I);
    const mi = windMat(new THREE.MeshStandardMaterial({ map: it, alphaTest: .35, side: THREE.DoubleSide, roughness: .9, envMapIntensity: .32 }), `vec3 ip=(modelMatrix*vec4(instanceMatrix[3].xyz,1.)).xyz; if(distance(ip.xz,fok.xz)<nb) transformed*=0.;`, 'fern' );
    BA.typen.push({ krone, stamm, imp: g, impMat: mi, N });
  }
}
// ---------- Buesche
let buschGeo, buschMat;
function buschInit() { const t = textur(blattTextur(false)), gs = []; for (let i = 0; i < 4; i++) { const g = new THREE.PlaneGeometry(1.9, 1.25).translate(0, .5, 0); g.rotateX(i === 3 ? -1.2 : (i - 1) * .12); g.rotateY(i * 1.05); const n = g.attributes.normal; for (let k = 0; k < n.count; k++) { const p = g.attributes.position; const v = new THREE.Vector3(p.getX(k), p.getY(k) + .3, p.getZ(k)).normalize(); n.setXYZ(k, v.x, v.y, v.z); } gs.push(g); } buschGeo = mergeGeometries(gs); buschMat = windMat(new THREE.MeshStandardMaterial({ map: t, alphaTest: .45, side: THREE.DoubleSide, roughness: .9, envMapIntensity: .3 }), '', 'busch'); }
// ---------- Gras (nur GPU)
function grasInit(fern) {
  if (!quali.gras) return; const hx = new THREE.DataTexture(H, GW, GH, THREE.RedFormat, THREE.FloatType); hx.needsUpdate = true; const mx = new THREE.DataTexture(M, MW, MH, THREE.RedFormat, THREE.UnsignedByteType); mx.unpackAlignment = 1; mx.needsUpdate = true;
  const R = quali.name === 'mittel' ? 22 : 34, g0 = new THREE.BufferGeometry(), P = [], N = [], I = []; for (let k = 0; k < 3; k++) { const a = k * 2.1, c = Math.cos(a), s = Math.sin(a), ox = Math.cos(a * 2 + 1) * .07, oz = Math.sin(a * 2 + 1) * .07, o = P.length / 3; P.push(ox - c * .02, 0, oz - s * .02, ox + c * .02, 0, oz + s * .02, ox + s * .03, 1, oz - c * .03); for (let i = 0; i < 3; i++) N.push(0, 1, 0); I.push(o, o + 1, o + 2); }
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setIndex(I); const n = quali.gras, o = new Float32Array(n * 3); for (let i = 0; i < n; i++) { o[i * 3] = Math.random() * 2 * R; o[i * 3 + 1] = Math.random() * 2 * R; o[i * 3 + 2] = Math.random(); } g.setAttribute('off', new THREE.InstancedBufferAttribute(o, 3)); g.instanceCount = n;
  const m = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: .9, envMapIntensity: .4 }); m.onBeforeCompile = s => { Object.assign(s.uniforms, { hx: { value: hx }, mx: { value: mx }, uz: uni.zeit, fok: uni.fokus, fern: { value: fern } });
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute vec3 off; uniform sampler2D hx,mx,fern; uniform vec3 fok; uniform float uz; varying vec3 vGc;
      float hh(ivec2 i){return texelFetch(hx,clamp(i,ivec2(0),ivec2(${GW - 1},${GH - 1})),0).r;}`).replace('#include <begin_vertex>', `vec2 b=mod(off.xy-fok.xz,${(2 * R).toFixed(1)})-${R.toFixed(1)}+fok.xz; vec2 u=(b-vec2(${X0}.,${Z0}.)); float ms=texelFetch(mx,ivec2(u),0).r*255.; vec2 q=u/2.5; ivec2 i=ivec2(q); vec2 f=fract(q); float h=f.x+f.y<=1.?hh(i)+(hh(i+ivec2(1,0))-hh(i))*f.x+(hh(i+ivec2(0,1))-hh(i))*f.y:hh(i+1)+(hh(i+ivec2(0,1))-hh(i+1))*(1.-f.x)+(hh(i+ivec2(1,0))-hh(i+1))*(1.-f.y);
      float ok=(abs(ms-3.)<.5||abs(ms-4.)<.5||abs(ms-5.)<.5)?1.:0.; vec3 tc=texture2D(fern,vec2((b.x+7200.)/14400.,(b.y+7300.)/14400.)).rgb; float gr=smoothstep(-.02,.03,tc.g-max(tc.r,tc.b)); if(gr<off.z*.8) ok=0.; float d=length(b-fok.xz); float H2=ok*(abs(ms-4.)<.5?.3:.13)*(.6+.8*off.z)*(1.-smoothstep(${(R * .55).toFixed(1)},${R.toFixed(1)},d));
      float an=off.z*43.; mat2 ro=mat2(cos(an),-sin(an),sin(an),cos(an)); vec3 transformed=vec3(ro*position.xz*(.9+off.z)*(ok>0.?1.:0.),0.).xzy; transformed.y=position.y*H2; transformed.xz+=position.y*(vec2(sin(an),cos(an))*.05+vec2(sin(uz*1.7+b.x*.6),cos(uz*1.3+b.y*.7))*.035); transformed+=vec3(b.x,h,b.y); vGc=mix(tc*1.15,vec3(.16,.24,.05),.45)*(.42+.6*position.y);`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vGc;').replace('#include <map_fragment>', 'diffuseColor.rgb=vGc;'); };
  const me = new THREE.Mesh(g, m); me.frustumCulled = false; me.receiveShadow = true; W.gruppe.add(me); W.gras = me;
}
// ---------- Kacheln
const lader = new THREE.ImageBitmapLoader().setOptions({ premultiplyAlpha: 'none' });
function bild(u, f) { lader.load(u, b => { const t = new THREE.Texture(b); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = quali.aniso; t.needsUpdate = true; f(t); }, undefined, () => {}); }
const idx = {}; function gitterIdx(n) { if (idx[n]) return idx[n]; const I = [], w = n + 1; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = j * w + i; I.push(a, a + w, a + 1, a + w, a + w + 1, a + 1); } const o = w * w; // Schuerze
  const rand = []; for (let i = 0; i <= n; i++) rand.push(i); for (let j = 1; j <= n; j++) rand.push(j * w + n); for (let i = n - 1; i >= 0; i--) rand.push(n * w + i); for (let j = n - 1; j > 0; j--) rand.push(j * w); rand.forEach((a, k) => { const b = rand[(k + 1) % rand.length], A = o + k, B = o + (k + 1) % rand.length; I.push(a, b, A, b, B, A); }); return idx[n] = { I: new THREE.BufferAttribute(new Uint16Array(I), 1), rand }; }
function gelaende(cx, cz, n) {
  const st = 80 / n, { I, rand } = gitterIdx(n), w = n + 1, N = w * w + rand.length, P = new Float32Array(N * 3), Nn = new Float32Array(N * 3), U = new Float32Array(N * 2), i0 = cx * 80, j0 = cz * 80; let mi = 1e9, ma = -1e9;
  const hh = (i, j) => H[clamp(j, 0, GH - 1) * GW + clamp(i, 0, GW - 1)];
  for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { const k = j * w + i, gi = i0 + i * st, gj = j0 + j * st, h = hh(gi, gj); P[k * 3] = i * st * GR - 100; P[k * 3 + 1] = h; P[k * 3 + 2] = j * st * GR - 100; const a = hh(gi - 1, gj) - hh(gi + 1, gj), b = hh(gi, gj - 1) - hh(gi, gj + 1), l = Math.hypot(a, 5, b); Nn[k * 3] = a / l; Nn[k * 3 + 1] = 5 / l; Nn[k * 3 + 2] = b / l; U[k * 2] = (P[k * 3] + 102.4) / 204.8; U[k * 2 + 1] = (P[k * 3 + 2] + 102.4) / 204.8; mi = Math.min(mi, h); ma = Math.max(ma, h); }
  rand.forEach((a, k) => { const o = w * w + k; for (let q = 0; q < 3; q++) { P[o * 3 + q] = P[a * 3 + q] - (q === 1 ? 5 : 0); Nn[o * 3 + q] = Nn[a * 3 + q]; } U[o * 2] = U[a * 2]; U[o * 2 + 1] = U[a * 2 + 1]; });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(Nn, 3)); g.setAttribute('uv', new THREE.BufferAttribute(U, 2)); g.setIndex(I); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, (mi + ma) / 2, 0), Math.hypot(142, (ma - mi) / 2 + 5)); return g;
}
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _c = new THREE.Color();
function baumFarbe(r, g, b, nadel) { _c.setRGB(r / 255, g / 255, b / 255, THREE.SRGBColorSpace); const l = (_c.r + _c.g + _c.b) / 3 || .05, k = clamp(.6 + l * 2.6, .6, 1.05) * (nadel ? .85 : 1); return _c.setRGB(k * (.8 + .3 * _c.r / l), k * (.7 + .3 * _c.g / l), k * (.66 + .3 * Math.min(1, _c.b / l) * .8)); }
class Kachel {
  constructor(cx, cz) {
    this.cx = cx; this.cz = cz; this.x = cx * 200 - 2700; this.z = cz * 200 - 2400; this.g = new THREE.Group(); this.g.position.set(this.x, 0, this.z); this.lod = 0; this.da = false; W.gruppe.add(this.g);
    const leer = W.leer; this.bm = bodenMat(leer); this.hm = hausMaterial(leer); this.setLod(4);
    bild(`data/g/${cx}_${cz}s.webp`, t => { this.klein = t; if (!this.grossT) this.setTex(t); });
    hol(`data/c/${cx}_${cz}.bin`).then(b => this.fuelle(b)).catch(e => console.error('Kachel', cx, cz, e));
  }
  setTex(t) { this.bm.map = t; this.hm.userData.o.value = t; }
  setLod(s) { if (this.lod === s) return; this.lod = s; const g = gelaende(this.cx, this.cz, 80 / s); if (this.t) { this.t.geometry.dispose(); this.t.geometry = g; } else { this.t = new THREE.Mesh(g, this.bm); this.t.receiveShadow = true; this.g.add(this.t); } this.t.castShadow = false; }
  gross(an) { if (an && !this.grossT && !this.laedt) { this.laedt = true; bild(`data/g/${this.cx}_${this.cz}.webp`, t => { this.laedt = false; this.grossT = t; this.setTex(t); }); } else if (!an && this.grossT) { const t = this.grossT; this.grossT = null; this.setTex(this.klein || W.leer); t.dispose(); t.image?.close?.(); } }
  fuelle(b) {
    const h = new Uint32Array(b, 0, 8), [nv, ns, nm, nw, nt, nb] = h; let o = 32; const nimm = (T, n) => { const a = new T(b.slice(o, o + n * T.BYTES_PER_ELEMENT)); o += n * T.BYTES_PER_ELEMENT; return a; };
    const at = (a, n, z) => new THREE.BufferAttribute(a, n, z), kugel = (y, r) => new THREE.Sphere(new THREE.Vector3(0, y, 0), r), y0 = hoehe(this.x, this.z) - 240;
    const pos = nimm(Int16Array, nv * 4), nor = nimm(Int8Array, nv * 4), uv = nimm(Int16Array, nv * 2), i1 = nimm(Uint8Array, nv * 4), i2 = nimm(Uint8Array, nv * 4);
    if (nv) { const g = new THREE.BufferGeometry(); g.setAttribute('position', at(pos, 4)); g.setAttribute('normal', at(nor, 4, true)); g.setAttribute('aUV', at(uv, 2)); g.setAttribute('aI1', at(i1, 4)); g.setAttribute('aI2', at(i2, 4)); g.boundingSphere = kugel(y0 * 100, 19000); const m = this.haus = new THREE.Mesh(g, this.hm); m.scale.setScalar(.01); m.position.y = 240; m.castShadow = m.receiveShadow = true; this.g.add(m); }
    const sg = nimm(Float32Array, ns * 6); for (let i = 0; i < ns; i++) rein(sg.subarray(i * 6, i * 6 + 6));
    const mp = nimm(Int16Array, nm * 4), mn = nimm(Int8Array, nm * 4); if (nm) { const g = new THREE.BufferGeometry(); g.setAttribute('position', at(mp, 4)); g.setAttribute('normal', at(mn, 4, true)); g.boundingSphere = kugel(y0 * 100, 19000); const m = this.mauer = new THREE.Mesh(g, mauerMat); m.scale.setScalar(.01); m.position.y = 240; m.castShadow = m.receiveShadow = true; this.g.add(m); }
    const wa = nimm(Float32Array, nw * 4); for (const art of [0, 1]) { const P = []; for (let i = 0; i < nw; i++) if (wa[i * 4 + 3] === art) P.push(wa[i * 4], wa[i * 4 + 1], wa[i * 4 + 2]); if (P.length) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); const N = new Float32Array(P.length); for (let i = 1; i < N.length; i += 3) N[i] = 1; g.setAttribute('normal', at(N, 3)); const m = new THREE.Mesh(g, art ? poolMat : teichMat); m.material.side = THREE.DoubleSide; this.g.add(m); } }
    const ta = nimm(Int16Array, nt * 8); this.baeume = []; const je = [[], []];
    for (let i = 0; i < nt; i++) { const a = ta.subarray(i * 8, i * 8 + 8), t = { x: a[0] / 100, y: a[1] / 100 + 240, z: a[2] / 100, h: a[3] / 100, r: Math.max(a[4] / 100, a[3] / 100 * (a[5] ? .17 : .25)), n: a[5], c: [a[6] & 255, a[6] >> 8 & 255, a[7]], w: (i * 137.5) % 6.28 }; je[t.n].push(t); this.baeume.push(t); addPfosten({ x: this.x + t.x, z: this.z + t.z, r: clamp(t.h * .018, .12, .45), fest: true }); }
    je.forEach((l, k) => { if (!l.length) return; const T = BA.typen[k], m = new THREE.InstancedMesh(T.imp, T.impMat, l.length); l.forEach((t, i) => { this.matrix(t); m.setMatrixAt(i, _m); m.setColorAt(i, baumFarbe(...t.c, t.n)); }); m.boundingSphere = kugel(y0 + 250, 175); m.receiveShadow = false; m.castShadow = quali.name !== 'tief'; this.g.add(m); (this.wald ||= []).push(m); });
    const ba = nimm(Int16Array, nb * 6); if (nb && quali.busch) { const n = quali.name === 'tief' ? nb >> 1 : nb, m = new THREE.InstancedMesh(buschGeo, buschMat, n); for (let i = 0; i < n; i++) { const a = ba.subarray(i * 6 * (nb / n | 0), i * 6 * (nb / n | 0) + 6), hb = clamp(a[3] / 100, .6, 3), s = .85 + (i * 7 % 10) * .05; _q.setFromEuler(_e.set(0, i * 2.4, 0)); _m.compose(_p.set(a[0] / 100, a[1] / 100 + 240 - .1, a[2] / 100), _q, _s.set(s, hb * .95, s)); m.setMatrixAt(i, _m); m.setColorAt(i, baumFarbe(a[4] & 255, a[4] >> 8 & 255, a[5], 0)); } m.boundingSphere = kugel(y0 + 245, 170); m.castShadow = quali.name === 'hoch' || quali.name === 'ultra'; m.receiveShadow = true; this.g.add(m); this.busch = m; }
    this.da = true;
  }
  matrix(t, welt) { _q.setFromEuler(_e.set(0, t.w, 0)); _m.compose(_p.set(t.x + (welt ? this.x : 0), t.y - .15, t.z + (welt ? this.z : 0)), _q, _s.set(t.r, t.h, t.r)); return _m; }
  sicht(d) { const s = this.haus; if (s) s.visible = d < quali.haus; if (this.mauer) this.mauer.visible = d < 330; if (this.busch) this.busch.visible = d < quali.busch + 100; if (this.wald) for (const m of this.wald) m.castShadow = d < 260 && quali.name !== 'tief'; }
  weg() { W.gruppe.remove(this.g); this.g.traverse(o => { if (o.geometry && o.geometry !== buschGeo && !BA.typen.some(t => t.imp === o.geometry)) o.geometry.dispose(); if (o.isInstancedMesh) o.dispose(); }); this.gross(false); this.klein?.dispose(); this.bm.dispose(); this.hm.dispose(); }
}
let liste, letzteB = new THREE.Vector3(1e9, 0, 0);
export async function weltLaden(renderer, fort) {
  const [hb, k, netz, laeden, moebel, tram, adr] = await Promise.all([hol('data/hoehe.bin'), hol('data/kacheln.json', 'json'), hol('data/netz.json', 'json'), hol('data/laeden.json', 'json'), hol('data/moebel.json', 'json'), hol('data/tram.json', 'json'), hol('data/adressen.json', 'json')]);
  Object.assign(W, { netz, laeden, moebel, tram, adr }); W.grenze = moebel.grenze; fort(.3, 'Gelände wird aufgebaut');
  const u = new Uint8Array(hb), n = GW * GH; H = new Float32Array(n); W.H = H; for (let j = 0, a0 = 0; j < GH; j++) { let v = 0; for (let i = 0; i < GW; i++) { const q = j * GW + i, z = u[q] | u[q + n] << 8, d = (z >> 1) ^ -(z & 1); if (!i) { a0 = (a0 + d) & 65535; v = a0; } else v = (v + d) & 65535; H[q] = v / 100 + 240; } }
  const im = await createImageBitmap(await (await fetch('data/maske.png')).blob(), { colorSpaceConversion: 'none' }), c = document.createElement('canvas'); c.width = MW; c.height = 500; const x = c.getContext('2d', { willReadFrequently: true }); M = new Uint8Array(MW * MH); for (let r = 0; r < MH; r += 500) { x.drawImage(im, 0, -r); const d = x.getImageData(0, 0, MW, 500).data; for (let i = 0; i < MW * 500; i++) M[r * MW + i] = Math.round(d[i * 4] / 16); } im.close(); W.M = M;
  fort(.5, 'Bäume wachsen'); detail = detailTextur(); W.leer = textur(leinwand(4, 4, (c, w) => { c.fillStyle = '#6d7a55'; c.fillRect(0, 0, w, w); })); baumTypen(renderer); buschInit();
  const fern = await new Promise(r => bild('data/fern.webp', r)); W.fern = fern; grasInit(fern); await fernsicht(fern, k); liste = k; W.set = new Set(k.map(q => q.join())); fort(.65, 'Allschwil wird geladen'); moebelInit();
}
async function fernsicht(fern, ch) {
  const h = new Float32Array(await hol('data/fern.bin')), n = 145, hF = (i, j) => h[clamp(j, 0, 144) * n + clamp(i, 0, 144)], set = new Set(ch.map(q => q.join())); const P = [], U = [], I = [], id = new Map(); // 100-m-Raster, Ursprung Ecke NW = (-7200,-7300)
  const pkt = (i, j) => { const k = j * 1000 + i; if (id.has(k)) return id.get(k); const v = P.length / 3; const x = -7200 + i * 100, z = -7300 + j * 100; P.push(x, x >= -2800 && x <= 2800 && z >= -2500 && z <= 2500 ? hoehe(x, z) - .6 : hF(i, j), z); U.push(i / 144, j / 144); id.set(k, v); return v; };
  for (let j = 0; j < 144; j++) for (let i = 0; i < 144; i++) { const cx = Math.floor((-7200 + i * 100 + 50 + 2800) / 200), cz = Math.floor((-7300 + j * 100 + 50 + 2500) / 200); if (set.has(cx + ',' + cz)) continue; const a = pkt(i, j), b = pkt(i + 1, j), c = pkt(i, j + 1), d = pkt(i + 1, j + 1); I.push(a, c, b, c, d, b); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: fern, roughness: 1, envMapIntensity: .5 })); m.receiveShadow = false; W.gruppe.add(m);
  const f = new Float32Array(await hol('data/kulisse.bin')), nk = f.length / 7, bg = new THREE.BoxGeometry(1, 1, 1).translate(0, .5, 0); bg.deleteAttribute('uv'); const col = new Float32Array(24 * 3).fill(1); for (let i = 8; i < 12; i++) { col[i * 3] = .52; col[i * 3 + 1] = .36; col[i * 3 + 2] = .3; } bg.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const km = new THREE.InstancedMesh(bg, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .9 }), nk); for (let i = 0; i < nk; i++) { const a = f.subarray(i * 7, i * 7 + 7); _q.setFromEuler(_e.set(0, a[4], 0)); _m.compose(_p.set(a[0], a[5] - 1, a[1]), _q, _s.set(a[2], Math.max(3, a[6] - a[5] + 1), a[3])); km.setMatrixAt(i, _m); const v = .5 + (i * 37 % 100) / 260; km.setColorAt(i, _c.setRGB(v, v * .96, v * .88)); } km.frustumCulled = false; W.gruppe.add(km); W.kulisse = km;
}
export function weltTakt(px, pz, erste) {
  uni.fokus.value.set(px, 0, pz); const soll = [];
  for (const [cx, cz] of liste) { const x = cx * 200 - 2700, z = cz * 200 - 2400, d = Math.hypot(Math.max(0, Math.abs(px - x) - 100), Math.max(0, Math.abs(pz - z) - 100)), k = cx + ',' + cz; let t = W.kacheln.get(k); if (d < quali.sicht) { if (!t) soll.push([d, cx, cz, k]); } else if (t && d > quali.sicht + 260) { /* Kollision bleibt, Grafik weg */ if (!t.da) continue; t.g.visible = false; } if (t) { if (d < quali.sicht) t.g.visible = true; t.d = d; t.setLod(d < 160 ? 1 : d < 420 ? 2 : 4); if (t.da) t.sicht(d); t.gross(quali.gross && d < quali.gross && !t.fast); } }
  soll.sort((a, b) => a[0] - b[0]); let n = 0; const offen = [...W.kacheln.values()].filter(t => !t.da).length; for (const [d, cx, cz, k] of soll) { if (n++ >= (erste ? 40 : Math.max(0, 6 - offen))) break; const t = new Kachel(cx, cz); W.kacheln.set(k, t); t.d = d; }
  if (quali.nahbaum && Math.hypot(px - letzteB.x, pz - letzteB.z) > 6) { nahBaeume(px, pz); }
  return { offen: offen + soll.length };
}
export function nahFertig(px, pz, r) { for (const [cx, cz] of liste) { const x = cx * 200 - 2700, z = cz * 200 - 2400; if (Math.hypot(Math.max(0, Math.abs(px - x) - 100), Math.max(0, Math.abs(pz - z) - 100)) < r && !W.kacheln.get(cx + ',' + cz)?.da) return false; } return true; }
function nahBaeume(px, pz) {
  letzteB.set(px, 0, pz); const R = quali.nahbaum + 7; const n = [0, 0]; let fehlt = false; for (const t of W.kacheln.values()) { if (t.d > R) continue; if (!t.baeume) { fehlt = true; continue; } for (const b of t.baeume) { const dx = t.x + b.x - px, dz = t.z + b.z - pz; if (dx * dx + dz * dz > R * R) continue; const T = BA.typen[b.n]; if (n[b.n] >= T.N) continue; t.matrix(b, true); T.krone.setMatrixAt(n[b.n], _m); T.stamm.setMatrixAt(n[b.n], _m); T.krone.setColorAt(n[b.n], baumFarbe(...b.c, b.n)); n[b.n]++; } }
  BA.typen.forEach((T, i) => { T.krone.count = T.stamm.count = n[i]; T.krone.instanceMatrix.needsUpdate = T.stamm.instanceMatrix.needsUpdate = T.krone.instanceColor.needsUpdate = true; }); if (fehlt) letzteB.x = 1e9;
}
// ---------- Mobiliar
const mst = (c, r = .6, m = .3) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m }); const box = (w, h, d, x = 0, y = 0, z = 0) => new THREE.BoxGeometry(w, h, d).translate(x, y, z), zyl = (r, h, x = 0, y = 0, z = 0, r2 = r, n = 10) => new THREE.CylinderGeometry(r2, r, h, n).translate(x, y, z);
const farb = (g, c) => { const k = new THREE.Color(c), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = k.r; a[i * 3 + 1] = k.g; a[i * 3 + 2] = k.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g.index ? g.toNonIndexed() : g; };
export const verbinde = l => mergeGeometries(l.map(([g, c]) => farb(g, c)));
export const inst = {};
function moebelInit() {
  const M_ = W.moebel, vm = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .65, metalness: .25 });
  const geo = {
    laterne: verbinde([[zyl(.07, 6.4, 0, 3.2, 0, .045), '#7c8184'], [box(.09, .06, 1.3, 0, 6.35, .6), '#7c8184'], [box(.22, .1, .62, 0, 6.33, 1.25), '#4a4d50']]),
    bank: verbinde([[box(1.7, .05, .42, 0, .45, 0), '#8a5f3a'], [box(1.7, .34, .05, 0, .72, -.2), '#8a5f3a'], [box(.06, .45, .4, -.65, .22, 0), '#444'], [box(.06, .45, .4, .65, .22, 0), '#444']]),
    abfall: verbinde([[zyl(.21, .85, 0, .45, 0), '#3d5146'], [zyl(.23, .05, 0, .9, 0), '#222']]), poller: verbinde([[zyl(.08, .9, 0, .45, 0), '#b33'], [zyl(.082, .15, 0, .7, 0), '#eee']]),
    post: verbinde([[box(.5, .75, .4, 0, 1.1, 0), '#f5c400'], [zyl(.05, .8, 0, .4, 0), '#555']]),
    brunnen: verbinde([[box(2.4, .62, 1.1, 0, .31, 0), '#a39d92'], [box(2.1, .02, .82, 0, .6, 0), '#4c7f8c'], [zyl(.16, 1.7, -.95, .85, 0, .12), '#948e83'], [box(.5, .05, .05, -.65, 1.25, 0), '#444']]),
    tisch: verbinde([[box(1.7, .06, .75, 0, .74, 0), '#8a5f3a'], [box(1.7, .05, .28, 0, .45, .68), '#8a5f3a'], [box(1.7, .05, .28, 0, .45, -.68), '#8a5f3a'], [box(.08, .72, 1.2, .55, .36, 0), '#6b4a2d'], [box(.08, .72, 1.2, -.55, .36, 0), '#6b4a2d']]),
    recycling: verbinde([[box(1.4, 1.6, 1.2, 0, .8, 0), '#3b6b4c'], [box(1.4, 1.6, 1.2, 1.6, .8, 0), '#4b5e73'], [box(.5, .3, .02, 0, 1.2, .61), '#111'], [box(.5, .3, .02, 1.6, 1.2, .61), '#111']]),
    spiel: verbinde([[box(.12, 2.4, .12, -1.6, 1.2, 0), '#c33'], [box(.12, 2.4, .12, 1.6, 1.2, 0), '#c33'], [box(3.4, .12, .12, 0, 2.4, 0), '#c33'], [box(.45, .05, .2, -.6, .5, 0), '#222'], [box(.45, .05, .2, .6, .5, 0), '#222'], [box(1.2, .1, 1.2, 4, 1.4, 0), '#e2b23c'], [box(.6, .06, 2.4, 4, .75, 1.7).rotateX(0), '#3b7bbf']]),
    laden: verbinde([[box(.5, 1.7, .35, 0, .85, 0), '#e9ecec'], [box(.36, .3, .02, 0, 1.35, .18), '#1a6'], [box(.08, .5, .1, .28, .9, 0), '#111']]),
    ampel: verbinde([[zyl(.06, 3.4, 0, 1.7, 0), '#555'], [box(.28, .85, .24, 0, 3, .1), '#161616'], [box(.16, .16, .02, 0, 2.75, .23), '#28d06a'], [box(.16, .16, .02, 0, 3.25, .23), '#511']]),
    bus: verbinde([[zyl(.04, 2.7, 0, 1.35, 0), '#888'], [box(.6, .5, .05, 0, 2.5, 0), '#18824a'], [box(.45, .6, .04, 0, 1.45, 0), '#f3f3f0']]), uhr: verbinde([[zyl(.07, 3.2, 0, 1.6, 0), '#444'], [zyl(.4, .16, 0, 3.4, 0).translate(0, -3.4, 0).rotateX(1.57).translate(0, 3.4, 0), '#eee']]),
  };
  for (const [k, g] of Object.entries(geo)) { const l = M_[k] || []; if (!l.length) continue; const m = new THREE.InstancedMesh(g, vm, l.length); l.forEach((a, i) => { _q.setFromEuler(_e.set(0, a[2], 0)); const y = hoehe(a[0], a[1]); _m.compose(_p.set(a[0], y, a[1]), _q, _s.set(1, 1, 1)); m.setMatrixAt(i, _m); if (k !== 'spiel') addPfosten({ x: a[0], z: a[1], r: k === 'laterne' || k === 'poller' || k === 'bus' || k === 'ampel' ? .13 : k === 'brunnen' || k === 'recycling' ? 1 : .4, art: k, i, m, a, fest: k === 'brunnen' || k === 'recycling' }); }); m.castShadow = quali.name !== 'tief'; m.receiveShadow = true; m.frustumCulled = false; W.gruppe.add(m); inst[k] = m; }
  // Leuchtkoepfe und Lichtkegel am Boden (nachts)
  const L = M_.laterne; const lg = new THREE.PlaneGeometry(17, 17).rotateX(-Math.PI / 2), lt = textur(leinwand(128, 128, (c) => { const g = c.createRadialGradient(64, 64, 2, 64, 64, 64); g.addColorStop(0, 'rgba(255,214,150,.9)'); g.addColorStop(.35, 'rgba(255,196,120,.38)'); g.addColorStop(1, 'rgba(255,180,90,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); }));
  const lm = new THREE.InstancedMesh(lg, new THREE.MeshBasicMaterial({ map: lt, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0, fog: true, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8 }), L.length), kopf = new THREE.InstancedMesh(new THREE.BoxGeometry(.18, .03, .5), new THREE.MeshBasicMaterial({ color: 0x222222 }), L.length);
  const nv = new THREE.Vector3(), hoch = new THREE.Vector3(0, 1, 0); L.forEach((a, i) => { const x = a[0] + Math.sin(a[2]) * 1.25, z = a[1] + Math.cos(a[2]) * 1.25; normale(x, z, nv); _q.setFromUnitVectors(hoch, nv); _m.compose(_p.set(x, hoehe(x, z) + .07, z), _q, _s.set(1, 1, 1)); lm.setMatrixAt(i, _m); _q.setFromEuler(_e.set(0, a[2], 0)); _m.compose(_p.set(x, hoehe(a[0], a[1]) + 6.27, z), _q, _s.set(1, 1, 1)); kopf.setMatrixAt(i, _m); }); lm.frustumCulled = kopf.frustumCulled = false; lm.renderOrder = 2; W.gruppe.add(lm, kopf); W.licht = lm; W.kopf = kopf;
}
const kippend = [];
export function umfahren(p, dx, dz) { p.weg = true; if (p.m) kippend.push({ p, t: 0, ax: new THREE.Vector3(dz, 0, -dx).normalize() }); if (p.art === 'laterne') { _m.makeScale(0, 0, 0); W.licht.setMatrixAt(p.i, _m); W.kopf.setMatrixAt(p.i, _m); W.licht.instanceMatrix.needsUpdate = W.kopf.instanceMatrix.needsUpdate = true; } }
export function moebelTakt(dt) { for (let i = kippend.length - 1; i >= 0; i--) { const k = kippend[i], a = k.p.a; k.t = Math.min(1, k.t + dt * 1.6); _q.setFromAxisAngle(k.ax, k.t * k.t * 1.5); _q.multiply(new THREE.Quaternion().setFromEuler(_e.set(0, a[2], 0))); _m.compose(_p.set(a[0], hoehe(a[0], a[1]) + .04, a[1]), _q, _s.set(1, 1, 1)); k.p.m.setMatrixAt(k.p.i, _m); k.p.m.instanceMatrix.needsUpdate = true; if (k.t >= 1) kippend.splice(i, 1); } if (W.licht) { W.licht.material.opacity = uni.nacht.value * .55; W.licht.visible = uni.nacht.value > .02; W.kopf.material.color.setRGB(.15 + uni.nacht.value * 4, .15 + uni.nacht.value * 3.2, .15 + uni.nacht.value * 2.1); } }
export function drin(x, z) { const g = W.grenze; let i = 0; for (let a = 0, b = g.length - 1; a < g.length; b = a++) if (g[a][1] > z !== g[b][1] > z && x < (g[b][0] - g[a][0]) * (z - g[a][1]) / (g[b][1] - g[a][1]) + g[a][0]) i = !i; return !!i; }

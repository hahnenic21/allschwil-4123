// Mobiliar: Laternen, Baenke, Ampeln ... nur im Umkreis des Spielers gezeichnet
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { quali, uni, leinwand, textur, zufall } from './basis.js';
import { W, hoehe, normale, addPfosten, kachelBei } from './karte.js';
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3(1, 1, 1), _n = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);
const mst = (c, r = .6, m = .3) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m }); const box = (w, h, d, x = 0, y = 0, z = 0) => new THREE.BoxGeometry(w, h, d).translate(x, y, z), zyl = (r, h, x = 0, y = 0, z = 0, r2 = r, n = 10) => new THREE.CylinderGeometry(r2, r, h, n).translate(x, y, z);
const farb = (g, c) => { const k = new THREE.Color(c), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = k.r; a[i * 3 + 1] = k.g; a[i * 3 + 2] = k.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g.index ? g.toNonIndexed() : g; };
export const verbinde = l => mergeGeometries(l.map(([g, c]) => farb(g, c)));
const arten = {}, raster = new Map(), Z = 100; let vm, licht, kopf, letztX = 1e9, letztZ = 1e9, letztN = -1; const kippend = [];
const weit = k => k === 'laterne' ? (quali.name === 'tief' ? 110 : 230) : k === 'spiel' || k === 'ampel' || k === 'bus' ? 140 : 90;
export function moebelInit() {
  const M_ = W.moebel; vm = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .6, metalness: .25 });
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
  for (const [k, g] of Object.entries(geo)) { const l = M_[k] || []; if (!l.length) continue; const n = Math.min(l.length, k === 'laterne' ? 900 : 260), m = new THREE.InstancedMesh(g, vm, n); m.count = 0; m.castShadow = quali.name !== 'tief'; m.receiveShadow = true; m.frustumCulled = false; W.gruppe.add(m); arten[k] = { m, n, g };
    l.forEach(a => { const p = { x: a[0], z: a[1], a, art: k, r: k === 'laterne' || k === 'poller' || k === 'bus' || k === 'ampel' ? .1 : k === 'brunnen' || k === 'recycling' ? .95 : .34, fest: k === 'brunnen' || k === 'recycling', hoch: 0 }; if (k !== 'spiel') addPfosten(p); const q = Math.floor(a[0] / Z) + ':' + Math.floor(a[1] / Z); let r = raster.get(q); if (!r) raster.set(q, r = []); r.push(p); }); }
  const lg = new THREE.PlaneGeometry(17, 17).rotateX(-Math.PI / 2), lt = textur(leinwand(128, 128, c => { const g = c.createRadialGradient(64, 64, 2, 64, 64, 64); g.addColorStop(0, 'rgba(255,214,150,.9)'); g.addColorStop(.35, 'rgba(255,196,120,.38)'); g.addColorStop(1, 'rgba(255,180,90,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); }));
  licht = new THREE.InstancedMesh(lg, new THREE.MeshBasicMaterial({ map: lt, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8 }), 900); kopf = new THREE.InstancedMesh(new THREE.BoxGeometry(.18, .03, .5), new THREE.MeshBasicMaterial({ color: 0x222222 }), 900);
  licht.frustumCulled = kopf.frustumCulled = false; licht.renderOrder = 2; licht.count = kopf.count = 0; W.gruppe.add(licht, kopf);
}
const lage = p => { if (p.y === undefined || !p.da) { p.y = hoehe(p.x, p.z); p.da = !!kachelBei(p.x, p.z)?.da; } _q.setFromAxisAngle(Y, p.a[2]); return _m.compose(_p.set(p.x, p.y, p.z), _q, _s.set(1, 1, 1)); };
export const nahLaternen = [];
export function moebelTakt(dt, sp) {
  if (Math.abs(sp.x - letztX) + Math.abs(sp.z - letztZ) > 18 || W.neu !== letztN) {
    letztX = sp.x; letztZ = sp.z; letztN = W.neu; const n = {}; for (const k in arten) n[k] = 0; let nl = 0; nahLaternen.length = 0; const R = 3, i0 = Math.floor(sp.x / Z), j0 = Math.floor(sp.z / Z);
    for (let i = -R; i <= R; i++) for (let j = -R; j <= R; j++) { const l = raster.get((i0 + i) + ':' + (j0 + j)); if (l) for (const p of l) { if (p.weg) continue; const d = Math.hypot(p.x - sp.x, p.z - sp.z); if (d > weit(p.art)) continue; const A = arten[p.art]; if (n[p.art] >= A.n) continue; A.m.setMatrixAt(n[p.art]++, lage(p));
      if (p.art === 'laterne') { const x = p.x + Math.sin(p.a[2]) * 1.25, z = p.z + Math.cos(p.a[2]) * 1.25; if (d < 75) nahLaternen.push(p); _m.setPosition(x, p.y + 6.27, z); kopf.setMatrixAt(nl, _m); normale(x, z, _n, p.y + 1); _q.setFromUnitVectors(Y, _n); licht.setMatrixAt(nl++, _m.compose(_p.set(x, hoehe(x, z, p.y + 1) + .07, z), _q, _s)); } } }
    for (const k in arten) { const m = arten[k].m; m.count = n[k]; m.visible = n[k] > 0; m.instanceMatrix.needsUpdate = true; } licht.count = kopf.count = nl; licht.instanceMatrix.needsUpdate = kopf.instanceMatrix.needsUpdate = true;
  }
  for (let i = kippend.length - 1; i >= 0; i--) { const k = kippend[i]; if (k.t < 1) { k.t = Math.min(1, k.t + dt * 1.6); _q.setFromAxisAngle(k.ax, k.t * k.t * 1.5).multiply(k.q0); k.m.quaternion.copy(_q); } else if ((k.w = (k.w || 0) + dt) > 60 || kippend.length > 25) { W.gruppe.remove(k.m); kippend.splice(i, 1); } }
  const n = uni.nacht.value; licht.material.opacity = n * .55; licht.visible = n > .02 && licht.count > 0; kopf.material.color.setRGB(.15 + n * 4, .15 + n * 3.2, .15 + n * 2.1);
}
export function umfahren(p, dx, dz) { if (p.fest || !p.art) return; p.weg = true; letztX = 1e9; const m = new THREE.Mesh(arten[p.art].g, vm); lage(p); m.position.set(p.x, p.y + .04, p.z); m.quaternion.copy(_q); m.castShadow = true; W.gruppe.add(m); kippend.push({ m, t: 0, q0: _q.clone(), ax: new THREE.Vector3(dz, 0, -dx).normalize() }); }

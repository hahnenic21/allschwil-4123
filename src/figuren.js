// Figuren: Rocketbox-Netze, Animationen, Passanten
import * as THREE from 'three';
import { quali, uni, G, hol, clamp, lerp, wrap, daempf, pick } from './basis.js';
import { W, hoehe, boden, stoss, nahePfosten, KL } from './karte.js';
import { naheKante, kanten, adj, knoten, autos } from './autos.js';
import { ton } from './ton.js';
export const leute = []; const vorl = {}; let clips = {}; let szene;
const ALLE = ['Male_Adult_01', 'Male_Adult_02', 'Male_Adult_04', 'Male_Adult_06', 'Male_Adult_11', 'Male_Adult_12', 'Male_Adult_14', 'Male_Adult_17', 'Female_Adult_01', 'Female_Adult_02', 'Female_Adult_03', 'Female_Adult_05', 'Female_Adult_08', 'Female_Adult_13', 'Female_Adult_15', 'Business_Male_03', 'Business_Female_02', 'Construction_Male_07'];
export const POL = ['Police_Male_03', 'Police_Male_04'], SPIELER = 'Male_Adult_07';
async function lade(n) {
  if (vorl[n]) return vorl[n]; return vorl[n] = (async () => {
    const [b, tex] = await Promise.all([hol(`data/p/${n}.bin`), new THREE.TextureLoader().loadAsync(`data/p/${n}.webp`)]); tex.flipY = false; tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    const hl = new Uint32Array(b, 0, 1)[0], hd = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, hl))); let o = 4 + hl; const nimm = (T, k) => { const a = new T(b.slice(o, o + k * T.BYTES_PER_ELEMENT)); o += k * T.BYTES_PER_ELEMENT; return a; };
    const g = new THREE.BufferGeometry(), nv = hd.nv, pos = nimm(Float32Array, nv * 3), ibm = nimm(Float32Array, hd.joints.length * 16), I = nimm(Uint32Array, hd.ni), uv = nimm(Uint16Array, nv * 2), nor = nimm(Int8Array, nv * 4), J = nimm(Uint8Array, nv * 4), Wg = nimm(Uint8Array, nv * 4);
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2, true)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 4, true)); g.setAttribute('skinIndex', new THREE.BufferAttribute(J, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(Wg, 4, true)); g.setIndex(new THREE.BufferAttribute(I, 1)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, .9, 0), 1.6);
    const m = new THREE.MeshStandardMaterial({ map: tex, alphaTest: .35, roughness: .82, side: THREE.DoubleSide, envMapIntensity: .7 }); const inv = []; for (let i = 0; i < hd.joints.length; i++) inv.push(new THREE.Matrix4().fromArray(ibm, i * 16)); return { g, m, hd, inv };
  })();
}
// Die Aufnahmen laufen real vorwaerts. Der Weg wird entfernt, sonst gleitet die Figur voraus und springt jeden Zyklus zurueck.
function ohneWeg(T, dauer) {
  const t = T.find(t => t.name === 'Bip01.position'); if (!t) return 0; const v = t.values, n = v.length / 3; if (n < 3) return 0;
  for (const a of [0, 1, 2]) for (let i = 1; i < n; i++) { let d = v[i * 3 + a] - v[(i - 1) * 3 + a]; while (d > 3.2767) { v[i * 3 + a] -= 6.5536; d -= 6.5536; } while (d < -3.2767) { v[i * 3 + a] += 6.5536; d += 6.5536; } }
  const dx = v[(n - 1) * 3] - v[0], dz = v[(n - 1) * 3 + 2] - v[2], w = Math.hypot(dx, dz), z0 = v[2], x0 = v[0]; if (w < .3) return 0;
  for (let i = 0; i < n; i++) { const k = i / (n - 1); v[i * 3] -= dx * k + x0; v[i * 3 + 2] -= dz * k + z0; } return w / dauer;
}
const LAUF = { geh: 1, renn: 1, schnell: 1 };
// Phase suchen, in der der linke Fuss am weitesten vorne ist: so passen Gehen und Rennen beim Ueberblenden zusammen
function phasen(v) { const f = new Figur(SPIELER, v), b = f.b, p = new THREE.Vector3(), q = new THREE.Vector3(); for (const n in clips) { const c = clips[n]; if (!c.tempo) continue; f.mix.stopAllAction(); const a = f.mix.clipAction(c); a.play(); let best = -9; for (let i = 0; i < 32; i++) { a.time = c.duration * i / 32; f.mix.update(0); f.root.updateMatrixWorld(true); b.L_Foot.getWorldPosition(p); b.R_Foot.getWorldPosition(q); if (p.z - q.z > best) { best = p.z - q.z; c.phase = i / 32; } } } f.weg(); }
export async function figurenInit(scene, fort) {
  szene = scene; const b = await hol('data/p/anim.bin'), hl = new Uint32Array(b, 0, 1)[0], hd = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, hl))), d = new Int16Array(b.slice(4 + hl));
  for (const [n, c] of Object.entries(hd)) { const T = []; for (const [bn, k, off, cnt, t0, t1] of c.k) { const w = k === 'r' ? 4 : 3, v = new Float32Array(cnt * w), t = new Float32Array(cnt); for (let i = 0; i < v.length; i++) v[i] = d[off + i] / (k === 'r' ? 32767 : 10000); for (let i = 0; i < cnt; i++) t[i] = cnt > 1 ? lerp(t0, t1, i / (cnt - 1)) : 0; T.push(k === 'r' ? new THREE.QuaternionKeyframeTrack(bn.replace(/ /g, '_') + '.quaternion', t, v) : new THREE.VectorKeyframeTrack(bn.replace(/ /g, '_') + '.position', t, v)); } clips[n] = new THREE.AnimationClip(n, c.d, T); clips[n].tempo = ohneWeg(T, c.d); }
  const nv = quali.name === 'tief' ? 7 : ALLE.length; ALLE.length = nv; const [sv] = await Promise.all([lade(SPIELER), ...ALLE.map(lade)]); phasen(sv); lade(POL[0]); lade(POL[1]); fort && fort();
}
const _v = new THREE.Vector3(), _w = new THREE.Vector3(), _q = new THREE.Quaternion(), _e = new THREE.Euler();
export class Figur {
  constructor(n, sofort) { this.n = n; this.frau = /Female/.test(n); this.g = new THREE.Group(); this.x = this.z = this.y = this.h = 0; this.bereit = false; this.leben = 100; this.akt = {}; this.jetzt = null; this.tot = 0; this.t = Math.random() * 5; szene.add(this.g); if (sofort) this.bau(sofort); else lade(n).then(v => { if (!this.fort) this.bau(v); }); }
  bau({ g, m, hd, inv }) { const B = hd.nodes.map(n => { const b = new THREE.Bone(); b.name = (n.n || '').replace(/ /g, '_'); b.position.fromArray(n.t); b.quaternion.fromArray(n.r); b.scale.fromArray(n.s); return b; }); const root = new THREE.Group(); hd.nodes.forEach((n, i) => { n.p >= 0 ? B[n.p].add(B[i]) : root.add(B[i]); }); this.root = root; this.mesh = new THREE.SkinnedMesh(g, m); this.mesh.castShadow = this.mesh.receiveShadow = true; this.mesh.frustumCulled = false; root.add(this.mesh); root.updateMatrixWorld(true); this.mesh.bind(new THREE.Skeleton(hd.joints.map(i => B[i]), inv), new THREE.Matrix4()); this.b = {}; for (const b of B) this.b[b.name.replace('Bip01_', '')] = b; this.bip = B.find(b => b.name === 'Bip01'); this.bip0 = this.bip.position.clone(); this.mix = new THREE.AnimationMixer(root); this.g.add(root); this.bereit = true; const s = this.frau ? 'f' : 'm'; this.C = { steh: s + '_idle_neutral_01', geh: pick(this.frau ? ['f_walk_neutral_01', 'f_walk_fast_01'] : ['m_walk_neutral_01', 'm_walk_stroll_01']), renn: this.frau ? 'f_run_neutral_01' : 'm_run_neutral_01', schnell: this.frau ? 'f_run_neutral_01' : 'm_run_fast_01', red: s + '_gestic_talk_neutral_01', sitz: s + '_sit_chair_idle_neutral_01', handy: 'f_cell_phone_textmessage', tanz: 'm_dancing_cool', duck: 'm_crouch_idle', schau: 'm_idle_look_around_01', hink: 'm_run_injured' }; }
  // k = Bewegung, blend = Sekunden, tempo = Meter pro Sekunde (Laufen) oder Abspieltempo
  spiel(k, blend = .22, tempo = 1) { this.ziele = { [k]: 1 }; this.will = k; this.blend = blend; this.tempo_ = tempo; }
  // Laufen stufenlos nach Geschwindigkeit mischen
  lauf(v, blend = .18, ruhe = 'steh') { const z = {}, C = this.C && clips[this.C.geh], vg = C?.tempo || 1.2, vr = 2.9, vs = this.frau ? 9 : 5.8; if (v < .12) z[ruhe] = 1; else if (v < vg) { const k = clamp((v - .12) / (vg * .5), 0, 1); z.geh = k; z[ruhe] = 1 - k; } else if (v < vg * 1.35) z.geh = 1; else if (v < vr) { const k = (v - vg * 1.35) / (vr - vg * 1.35); z.geh = 1 - k; z.renn = k; } else { const k = clamp((v - vr) / (vs - vr), 0, 1); z.renn = 1 - k; z.schnell = k; } this.ziele = z; this.will = v < .12 ? ruhe : 'geh'; this.blend = blend; this.tempo_ = v; }
  misch(dt) {
    const z = this.ziele || { steh: 1 }, k = 1 - Math.exp(-dt * 3 / Math.max(.02, this.blend || .2)); let sum = 0, st = 0, sl = 0;
    for (const n in z) if (!this.akt[n]) { const a = this.akt[n] = this.mix.clipAction(clips[this.C[n]]); a.w = this.neu ? 0 : z[n]; a.time = LAUF[n] ? 0 : Math.random() * a.getClip().duration; a.play(); } this.neu = 1;
    for (const n in this.akt) { const a = this.akt[n]; a.w += ((z[n] || 0) - a.w) * k; if (a.w < .004 && !z[n]) a.w = 0; sum += a.w; if (LAUF[n]) { const c = a.getClip(); st += a.w * c.tempo * c.duration; sl += a.w; } }
    if (sl > 0) this.phase = ((this.phase || 0) + dt * (this.tot ? 0 : this.tempo_ || 0) / Math.max(.5, st / sl)) % 1;
    for (const n in this.akt) { const a = this.akt[n]; a.enabled = a.w > 0; a.setEffectiveWeight(a.w / (sum || 1)); if (LAUF[n]) { const c = a.getClip(); a.timeScale = 0; a.time = ((this.phase + c.phase) % 1) * c.duration; } else a.timeScale = this.tot ? .05 : 1; }
  }
  takt(dt, dist = 0) { this.g.position.set(this.x, this.y, this.z); this.g.rotation.y = this.h; if (!this.bereit) return; this.t += dt; const jede = dist > 55 ? 3 : dist > 28 ? 2 : 1; this.acc = (this.acc || 0) + dt; if (G.frame % jede === 0) { this.misch(this.acc); this.mix.update(this.acc); this.acc = 0; } this.mesh.castShadow = dist < 45 && quali.name !== 'tief'; if (this.tot) { this.tot += dt; const k = clamp(this.tot / .55, 0, 1), e = k * k * (3 - 2 * k); this.g.rotation.x = -e * 1.5 * (this.fall || 1); this.g.position.y = this.y + .12 * e; this.dreh('L_UpperArm', 0, 0, -.9 * e); this.dreh('R_UpperArm', 0, 0, .9 * e); this.dreh('L_Thigh', 0, 0, .3 * e); this.dreh('Spine1', 0, .2 * e, 0); } else this.g.rotation.x = 0; this.nach && this.nach(dt); }
  dreh(n, x, y, z) { const b = this.b[n]; if (b) b.quaternion.multiply(_q.setFromEuler(_e.set(x, y, z))); }
  // Arm zeigt in Weltrichtung (fuer Zielen / Lenkrad / Schlag)
  zeig(n, dir, staerke = 1) { const b = this.b[n]; if (!b) return; b.parent.updateWorldMatrix(true, false); b.updateMatrixWorld(); const kind = b.children[0]; kind.getWorldPosition(_v); b.getWorldPosition(_w); _v.sub(_w).normalize(); const q = new THREE.Quaternion().setFromUnitVectors(_v, dir), pq = b.parent.getWorldQuaternion(new THREE.Quaternion()), wq = b.getWorldQuaternion(new THREE.Quaternion()), z = pq.clone().invert().multiply(q.multiply(wq)); b.quaternion.slerp(z, staerke); b.updateMatrixWorld(true); }
  stirb(fall = 1) { if (this.tot) return; this.tot = .001; this.fall = fall; this.leben = 0; }
  weg() { this.fort = true; szene.remove(this.g); this.mix?.stopAllAction(); this.mesh?.skeleton.dispose(); }
  hand(v) { return this.b?.R_Hand ? this.b.R_Hand.getWorldPosition(v) : v.set(this.x, this.y + 1.2, this.z); }
}
// ---------- Passanten
const fuss = k => k.c >= 1 && k.c <= 4 || k.c === 7; const seite = (k, r, s) => { const P = r > 0 ? k.p : [...k.p].reverse(), off = k.c === 7 ? s * .4 : s * (k.w / 2 + .95) - k.sh * r; return P.map((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1; return [p[0] - dz / l * off, p[1] + dx / l * off]; }); };
export function neuerPassant(x, z, k, r = 1, s = pick([1, -1])) { const f = new Figur(pick(ALLE)); f.kante = [k, r]; f.s = s; f.pfad = seite(k, r, s); f.tempo = lerp(1.05, 1.55, Math.random()); f.art = 'passant'; f.x = x; f.z = z; f.y = hoehe(x, z, k.br ? 1e6 : -1e6); f.v = 0; f.mut = Math.random(); f.geld = 5 + Math.random() * 60 | 0; f.pause = 0; leute.push(f); return f; }
function weiter(f) { const [k, r] = f.kante, n = r > 0 ? k.b : k.a; let l = adj[n].filter(([q]) => fuss(q) && q !== k); if (!l.length) l = [[k, -r]]; f.kante = pick(l); if (f.kante[0].c === 7) f.s = pick([1, -1]); f.pfad.push(...seite(...f.kante, f.s)); }
export function erschrecken(x, z, rad, stark = 1) { for (const f of leute) if (!f.tot && f.art === 'passant') { const d = Math.hypot(f.x - x, f.z - z); if (d < rad) { f.angst = 6 + Math.random() * 6 * stark; f.vx_ = f.x - x; f.vz_ = f.z - z; if (Math.random() < .3) ton.schrei(f.x, f.z, f.frau); } } for (const a of autos) if (a.art === 'ki' && Math.hypot(a.x - x, a.z - z) < rad) a.panik = 7; }
let tZ = 0; const pk = { x: 0, z: 0 };
export function schritt(f, dx, dz, dt, r = .32, wand) {
  const weg = Math.hypot(dx, dz) * dt, n = Math.max(1, Math.ceil(weg / .15)); pk.x = f.x; pk.z = f.z;
  for (let i = 0; i < n; i++) { pk.x += dx * dt / n; pk.z += dz * dt / n; stoss(pk, r, f.y, 1.7, wand, .42);
    nahePfosten(pk.x, pk.z, p => { const ex = pk.x - p.x, ez = pk.z - p.z, d = Math.hypot(ex, ez), R = r * .8 + p.r; if (d < R && !(p.hoch && f.y > p.hoch)) { const nx = d > 1e-3 ? ex / d : 1, nz = d > 1e-3 ? ez / d : 0; pk.x += nx * (R - d); pk.z += nz * (R - d); wand && wand(nx, nz, R - d); } }); }
  f.x = pk.x; f.z = pk.z;
}
export function leuteTakt(dt, sp, blick, getroffen) {
  for (let i = leute.length - 1; i >= 0; i--) { const f = leute[i], d = Math.hypot(f.x - sp.x, f.z - sp.z); if (f.art === 'polizist' || f.art === 'fest' || f.art === 'gegner' && !f.tot) { f.takt(dt, d); continue; }
    if (f.tot) { if (f.wurf) { f.x += f.wurf[0] * dt; f.z += f.wurf[1] * dt; f.hoch = (f.hoch || 0) + f.wurf[2] * dt; f.wurf[2] -= 12 * dt; if (f.hoch < 0) { f.hoch = 0; f.wurf = null; } } f.y = hoehe(f.x, f.z, f.y + .4) + (f.hoch || 0); f.takt(dt, d); if (f.tot > 25 || d > 110) { f.weg(); leute.splice(i, 1); } continue; }
    if (d > (quali.name === 'tief' ? 75 : 125)) { f.weg(); leute.splice(i, 1); continue; }
    let tv = f.tempo, th; if (f.angst > 0) { f.angst -= dt; tv = f.frau ? 4.2 : 4.8; th = Math.atan2(f.vx_, f.vz_); if (f.block) th += f.block; if (f.angst <= 0) { const n = naheKante(f.x, f.z, fuss, 2); if (n) { f.kante = [n.k, 1]; f.pfad = seite(n.k, 1, f.s).slice(n.q); } } }
    else if (f.pause > 0) { f.pause -= dt; tv = 0; th = f.h; } else { while (f.pfad.length < 3) weiter(f); let [x, z] = f.pfad[0]; if (Math.hypot(x - f.x, z - f.z) < 1) { f.pfad.shift(); [x, z] = f.pfad[0]; if (Math.random() < .035) { f.pause = 4 + Math.random() * 12; f.was = pick(['steh', 'handy', 'steh']); } } th = Math.atan2(x - f.x, z - f.z); }
    f.h = wrap(f.h + clamp(wrap(th - f.h), -5 * dt, 5 * dt)); f.v = daempf(f.v, tv, 5, dt); const x0 = f.x, z0 = f.z; if (f.v > .05) schritt(f, Math.sin(f.h) * f.v, Math.cos(f.h) * f.v, dt); const ist = Math.hypot(f.x - x0, f.z - z0) / Math.max(dt, 1e-3); if (f.v > .8 && ist < f.v * .3) { f.stau = (f.stau || 0) + dt; f.block = 1.3; if (f.stau > 1.5) { f.stau = 0; if (f.pfad.length > 1) f.pfad.shift(); f.h += 1.2; } } else { f.stau = 0; f.block = 0; } f.y = daempf(f.y, hoehe(f.x, f.z, f.y + .4), 14, dt);
    f.vi = daempf(f.vi ?? f.v, Math.min(f.v, ist), 8, dt); f.lauf(f.vi, .25, f.pause > 0 ? f.was || 'steh' : 'steh');
    for (const a of autos) { if (Math.abs(a.x - f.x) > 5 || Math.abs(a.z - f.z) > 5) continue; const sa = Math.sin(a.h), ca = Math.cos(a.h), dx = f.x - a.x, dz = f.z - a.z, fw = dx * sa + dz * ca, l = dx * ca - dz * sa, v = Math.hypot(a.vx, a.vz); if (Math.abs(fw) < a.T.L / 2 + .25 && Math.abs(l) < a.T.B / 2 + .22) { if (v > 4.5) { f.wurf = [a.vx * .75, a.vz * .75, Math.min(6, 1.5 + v * .22)]; f.stirb(Math.cos(a.h - f.h) > 0 ? -1 : 1); ton.aufprall(f.x, f.z); a.vx *= .9; a.vz *= .9; getroffen(f, a); break; } else { const s = l > 0 ? 1 : -1, w = a.T.B / 2 + .24 - Math.abs(l); f.x += ca * s * w; f.z -= sa * s * w; } } else if (v > 6 && fw > 0 && fw < v * .9 && Math.abs(l) < 1.5 && !(f.angst > 0) && a.art === 'spieler') { f.angst = 1.6; f.vx_ = ca * (l > 0 ? 1 : -1); f.vz_ = -sa * (l > 0 ? 1 : -1); } }
    f.takt(dt, d);
  }
  tZ -= dt; if (tZ > 0) return; tZ = .25; const nacht = uni.nacht.value > .6 ? .45 : 1, soll = quali.leute * nacht; const zahl = leute.filter(f => f.art === 'passant' && !f.tot).length; for (let v = 0; v < 5 && zahl + v < soll; v++) { const w = Math.random() * 6.283, r = lerp(25, quali.name === 'tief' ? 60 : 100, Math.random()), n = naheKante(sp.x + Math.cos(w) * r, sp.z + Math.sin(w) * r, fuss, 1); if (!n) continue; const s = pick([1, -1]), p = seite(n.k, 1, s), i = Math.min(p.length - 2, n.q - 1), t = Math.random(), x = lerp(p[i][0], p[i + 1][0], t), z = lerp(p[i][1], p[i + 1][1], t), d = Math.hypot(x - sp.x, z - sp.z); if (d < 22 || d > 115 || boden(x, z) === KL.haus) continue; if (d < 45 && (Math.sin(blick) * (x - sp.x) + Math.cos(blick) * (z - sp.z)) / d > .5) continue; const f = neuerPassant(x, z, n.k, 1, s); f.pfad = f.pfad.slice(i + 1); }
}
// Waffen
export function pistole() { const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: 0x17181a, roughness: .35, metalness: .8 }); const a = new THREE.Mesh(new THREE.BoxGeometry(.03, .045, .19), m); a.position.set(0, .05, .07); const b = new THREE.Mesh(new THREE.BoxGeometry(.028, .11, .045), m); b.rotation.x = .2; g.add(a, b); return g; }
export function mp() { const g = pistole(), m = g.children[0].material; const a = new THREE.Mesh(new THREE.BoxGeometry(.045, .07, .34), m); a.position.set(0, .06, .1); const c = new THREE.Mesh(new THREE.BoxGeometry(.025, .2, .04), m); c.position.set(0, -.06, .13); g.add(a, c); return g; }

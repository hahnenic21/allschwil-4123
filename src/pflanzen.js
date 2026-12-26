// Baeume, Hecken, Gras
import * as THREE from 'three';
import { quali, uni, zufall, clamp, bild, leinwand, textur } from './basis.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
export const flora = { typen: [] }; let laub, rinde, buschGeo, buschMat;
const F = { eiche: [0, 0], ahorn: [.5, 0], tanne: [0, .5], dicht: [.5, .5] };   // Felder im Zweig-Atlas (von oben links)
const wind = `float ph=instanceMatrix[3].x*.13+instanceMatrix[3].z*.17; float wk=uw*smoothstep(.2,1.,position.y); transformed.xz+=vec2(sin(uz*1.1+ph+position.y*2.),cos(uz*.9+ph))*.014*wk; transformed.x+=sin(uz*3.6+position.x*9.+ph)*.005*wk;`;
function windMat(m, extra, key) {
  m.onBeforeCompile = s => { Object.assign(s.uniforms, { uz: uni.zeit, uw: uni.wind, fok: uni.fokus, nb: uni.nahbaum, kam: uni.cam, sonne: uni.sonne });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uz,uw,nb; uniform vec3 fok,kam; varying float vDu;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvDu=1.;\n' + wind + extra);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 sonne; varying float vDu;').replace('#include <map_fragment>', '#include <map_fragment>\n if(vDu<.99&&fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584))))>vDu) discard;')
      // Blaetter: Normale nicht umdrehen, Licht scheint durch
      .replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal; float faceDirection=1.;')
      .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\n' + (key === 'stamm' ? '' : 'float dl=pow(max(0.,dot(normalize(-vViewPosition),normalize((viewMatrix*vec4(sonne,0.)).xyz))),3.); reflectedLight.directDiffuse*=1.+dl*1.3*vec3(1.,1.1,.4);')); };
  m.customProgramCacheKey = () => key; return m;
}
// Einheitsbaum: Hoehe 1, Kronenradius 1
function krone(typ, feld, r) {
  const P = [], N = [], U = [], C = [], I = [], d = new THREE.Vector3(), s = new THREE.Vector3(), n = new THREE.Vector3(), z = new THREE.Vector3(); const [u0, v0] = F[feld];
  const karte = (x, y, zz, g, licht, nx, ny, nz) => { // d = Richtung des Zweigs
    s.set(r() - .5, r() - .5, r() - .5).cross(d).normalize(); const o = P.length / 3; for (const [i, j] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) { z.copy(d).multiplyScalar(j * g * 1.9).addScaledVector(s, i * g); P.push(x + z.x, y + z.y * .27, zz + z.z); n.set(nx, ny, nz).addScaledVector(d, .5).normalize(); N.push(n.x, n.y, n.z); U.push(u0 + (i + 1) * .25 * .98 + .005, v0 + (1 - j) * .49 + .005); const l = licht * (.72 + .28 * j); C.push(l, l, l); } I.push(o, o + 1, o + 2, o, o + 2, o + 3); };
  if (typ === 'nadel') { for (let k = 0; k < 190; k++) { const t = Math.pow(r(), .85), y = .1 + t * .86, R = (1 - t) * .8 + .03, w = k * 2.399 + r() * .5; d.set(Math.cos(w), -.35 + t * .6, Math.sin(w)).normalize(); const q = r() * .35; karte(Math.cos(w) * R * q, y, Math.sin(w) * R * q, R * .36 + .07, clamp(.5 + t * .35 + r() * .25, .4, 1.1), Math.cos(w), .5, Math.sin(w)); } }
  else {
    const L = []; const nL = 15; for (let k = 0; k < nL; k++) { const y = 1 - 2 * (k + .5) / nL, h = Math.sqrt(1 - y * y), w = k * 2.399 + r() * .8, m = .62 + r() * .14; L.push([Math.cos(w) * h * m, y * .66, Math.sin(w) * h * m, .3 + r() * .14]); }
    for (const [lx, ly, lz, lr] of L) for (let k = 0; k < 13; k++) { d.randomDirection.call(d); d.set(d.x + lx * .8, d.y + ly * .7 + .25, d.z + lz * .8).normalize(); const x = lx + d.x * lr * .35, yy = ly + d.y * lr * .35, zz = lz + d.z * lr * .35, aussen = clamp(Math.hypot(x, yy * 1.2, zz), 0, 1); karte(x, .6 + yy * .36, zz, .2 + r() * .1, clamp(.32 + .55 * aussen + .32 * yy + r() * .16, .3, 1.12), x * 1.1, yy * .9 + .35, zz * 1.1); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); return g;
}
function stamm(typ, r) {
  const nadel = typ === 'nadel', gs = [new THREE.CylinderGeometry(nadel ? .012 : .035, nadel ? .07 : .085, nadel ? .94 : .6, 9, 4, true).translate(0, nadel ? .47 : .3, 0)];
  if (!nadel) for (let i = 0; i < 9; i++) { const l = .3 + r() * .12, g = new THREE.CylinderGeometry(.008, .034, l, 5, 1, true).translate(0, l / 2, 0); g.rotateZ(.5 + r() * .5); g.scale(2.1, 1, 2.1); g.rotateY(i * 2.4 + r()); g.translate(0, .26 + r() * .28, 0); gs.push(g); }
  return mergeGeometries(gs);
}
function impostor(renderer, gk, gs, nadel) {
  const sc = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1.3, 1.3, 1.04, -.02, .1, 10); cam.position.set(0, 0, 5); sc.add(new THREE.AmbientLight(0xffffff, Math.PI));
  sc.add(new THREE.Mesh(gk, new THREE.MeshLambertMaterial({ map: laub, alphaTest: .4, side: THREE.DoubleSide, vertexColors: true })), new THREE.Mesh(gs, new THREE.MeshLambertMaterial({ map: rinde, color: 0x9a938a })));
  const rt = new THREE.WebGLRenderTarget(512, 512, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, colorSpace: THREE.SRGBColorSpace }), tm = renderer.toneMapping; renderer.toneMapping = THREE.NoToneMapping; renderer.setClearColor(nadel ? 0x24301f : 0x3c4a26, 0); renderer.setRenderTarget(rt); renderer.clear(); renderer.render(sc, cam); renderer.setRenderTarget(null); renderer.toneMapping = tm; rt.texture.anisotropy = 4; return rt.texture;
}
export async function floraInit(renderer, gruppe) {
  [laub, rinde] = await Promise.all(['data/m/laub.webp', 'data/m/rinde.webp'].map((u, i) => new Promise(r => bild(u, r, { sofort: true, wrap: !!i })))); rinde.repeat.set(1, 3);
  for (const [typ, feld] of [['laub', 'eiche'], ['nadel', 'tanne'], ['laub', 'ahorn'], ['laub', 'dicht']]) {
    const nadel = typ === 'nadel', r = zufall(feld.length * 7 + 3), gk = krone(typ, feld, r), gs = stamm(typ, r), N = quali.nahbaum ? (nadel ? 350 : 450) : 1;
    // Steckt die Kamera in der Krone, wird diese ausgeblendet statt das Bild zu verdecken
    const frei = `vec3 kr=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),0.); vec3 kd=(kam-instanceMatrix[3].xyz-vec3(0.,kr.y*.6,0.))/vec3(kr.x,kr.y*.5,kr.x); vDu=smoothstep(.75,1.5,length(kd));`;
    const mk = windMat(new THREE.MeshStandardMaterial({ map: laub, alphaTest: .42, side: THREE.DoubleSide, vertexColors: true, roughness: .8, envMapIntensity: .55 }), frei, 'krone'), ms = windMat(new THREE.MeshStandardMaterial({ map: rinde, color: 0x8d867c, roughness: 1 }), '', 'stamm');
    const k = new THREE.InstancedMesh(gk, mk, N), s = new THREE.InstancedMesh(gs, ms, N); k.count = s.count = 0; k.castShadow = s.castShadow = k.receiveShadow = s.receiveShadow = true; k.frustumCulled = s.frustumCulled = false; k.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(N * 3), 3); gruppe.add(k, s);
    const it = impostor(renderer, gk, gs, nadel), g = new THREE.BufferGeometry(), P = [], U = [], Nn = [], I = []; for (let q = 0; q < 2; q++) { const c = q ? 0 : 1, z = q ? 1 : 0, o = q * 4; for (const [i, j] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) { P.push(i * 1.3 * c, j * 1.06 - .02, i * 1.3 * z); U.push((i + 1) / 2, j); Nn.push(i * c * .7, .35 + j * .7, i * z * .7); } I.push(o, o + 1, o + 2, o, o + 2, o + 3); }
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setAttribute('normal', new THREE.Float32BufferAttribute(Nn, 3)); g.setIndex(I); g.userData.fest = true;
    const mi = windMat(new THREE.MeshStandardMaterial({ map: it, alphaTest: .35, side: THREE.DoubleSide, roughness: .85, envMapIntensity: .55 }), 'vec3 ip=(modelMatrix*vec4(instanceMatrix[3].xyz,1.)).xyz; if(distance(ip.xz,fok.xz)<nb) transformed*=0.;', 'fern');
    flora.typen.push({ krone: k, stamm: s, imp: g, impMat: mi, N });
  }
  const gs = []; const r = zufall(6), [u0, v0] = F.dicht; for (let i = 0; i < 9; i++) { const w = 1.15 + r() * .3, g = new THREE.PlaneGeometry(w, w).translate(0, w * .42, 0); g.rotateX((r() - .5) * 1.1); g.rotateY(i * 2.4); g.translate((r() - .5) * .7, r() * .12 - .1, (r() - .5) * .7); const uv = g.attributes.uv, p = g.attributes.position, n = g.attributes.normal, c = new Float32Array(p.count * 3); for (let k = 0; k < p.count; k++) { uv.setXY(k, u0 + uv.getX(k) * .49 + .005, v0 + (1 - uv.getY(k)) * .49 + .005); const l = clamp(.42 + p.getY(k) * .62, .35, 1.05); c.set([l, l, l], k * 3); const q = new THREE.Vector3(p.getX(k), p.getY(k) + .2, p.getZ(k)).normalize(); n.setXYZ(k, q.x, q.y, q.z); } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); gs.push(g); }
  buschGeo = mergeGeometries(gs); buschGeo.userData.fest = true; buschMat = windMat(new THREE.MeshStandardMaterial({ map: laub, alphaTest: .4, side: THREE.DoubleSide, vertexColors: true, roughness: .8, envMapIntensity: .5 }), '', 'busch');
}
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _c = new THREE.Color();
// Farbton leicht vom Luftbild uebernehmen, aber nie grell
function farbe(r, g, b, z) { const l = (r + g + b) / 3 || 60, h = clamp(.72 + l / 330, .8, 1.22) * (.92 + z * .16); return _c.setRGB(h * clamp(r / l, .8, 1.12), h * clamp(g / l, .95, 1.14), h * clamp(b / l, .6, 1)); }
export function baumDaten(ta, n, k) {
  const l = []; for (let i = 0; i < n; i++) { const a = ta.subarray(i * 8, i * 8 + 8), x = a[0] / 100, z = a[2] / 100, nd = a[5], h = a[3] / 100, wx = k.x + x, wz = k.z + z, b = Math.abs(Math.sin(Math.floor(wx / 45) * 12.98 + Math.floor(wz / 45) * 78.2) * 43758.5) % 1; l.push({ x, y: a[1] / 100 + 240, z, h, r: Math.max(a[4] / 100, h * (nd ? .15 : .24)), n: nd ? 1 : b < .4 ? 0 : b < .72 ? 2 : 3, c: [a[6] & 255, a[6] >> 8 & 255, a[7]], w: (i * 137.5) % 6.28, f: (i * 7919 % 100) / 100 }); } return l;
}
function matrix(t, ox, oz) { _q.setFromEuler(_e.set((t.f - .5) * .06, t.w, 0)); return _m.compose(_p.set(t.x + ox, t.y - .15, t.z + oz), _q, _s.set(t.r, t.h, t.r)); }
export function baumBild(baeume, kugel) { const aus = []; flora.typen.forEach((T, k) => { const l = baeume.filter(t => t.n === k); if (!l.length) return; const m = new THREE.InstancedMesh(T.imp, T.impMat, l.length); l.forEach((t, i) => { m.setMatrixAt(i, matrix(t, 0, 0)); m.setColorAt(i, farbe(...t.c, t.f)); }); m.boundingSphere = kugel; aus.push(m); }); return aus; }
export function buschBild(ba, nb, kugel) { const st = quali.name === 'tief' ? 2 : 1, n = Math.floor(nb / st), m = new THREE.InstancedMesh(buschGeo, buschMat, n); for (let i = 0; i < n; i++) { const a = ba.subarray(i * st * 6, i * st * 6 + 6), h = clamp(a[3] / 100, .5, 3), s = .95 + (i * 7 % 10) * .05; _q.setFromEuler(_e.set(0, i * 2.4, 0)); _m.compose(_p.set(a[0] / 100, a[1] / 100 + 239.95, a[2] / 100), _q, _s.set(s * (st > 1 ? 1.4 : 1), h * .85, s * (st > 1 ? 1.4 : 1))); m.setMatrixAt(i, _m); m.setColorAt(i, farbe(a[4] & 255, a[4] >> 8 & 255, a[5], (i * 31 % 100) / 100)); } m.boundingSphere = kugel; m.receiveShadow = true; return m; }
let lx = 1e9, lz = 1e9, ln = -1;
export function nahBaeume(px, pz, kacheln) {
  const R = quali.nahbaum + 9; let da = 0; for (const t of kacheln.values()) if (t.d < R && t.baeume) da++; if (Math.hypot(px - lx, pz - lz) < 8 && da === ln) return; lx = px; lz = pz; ln = da; const n = [0, 0, 0, 0];
  for (const t of kacheln.values()) { if (t.d > R || !t.baeume) continue; for (const b of t.baeume) { const dx = t.x + b.x - px, dz = t.z + b.z - pz; if (dx * dx + dz * dz > R * R) continue; const T = flora.typen[b.n], i = n[b.n]; if (i >= T.N) continue; matrix(b, t.x, t.z).toArray(T.krone.instanceMatrix.array, i * 16); _m.toArray(T.stamm.instanceMatrix.array, i * 16); farbe(...b.c, b.f).toArray(T.krone.instanceColor.array, i * 3); n[b.n]++; } }
  flora.typen.forEach((T, i) => { T.krone.count = T.stamm.count = n[i]; for (const a of [T.krone.instanceMatrix, T.stamm.instanceMatrix, T.krone.instanceColor]) { const w = a.itemSize; a.clearUpdateRanges(); a.addUpdateRange(0, Math.max(1, n[i]) * w); a.needsUpdate = true; } });
}
// ---------- Gras: Bueschel aus Halmen rund um die Figur, komplett auf der Grafikkarte
let hx, mx; const HF = 240, MF = 600;
export function grasFenster(px, pz, H, kachelBei) {
  const ci = Math.floor((px + 2800) / 200), cj = Math.floor((pz + 5300) / 200), h = hx.image.data, m = mx.image.data;
  for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const cx = ci + a, cz = cj + b, mo = (v, n) => ((v % n) + n) % n, ox = mo(cx, 3), oz = mo(cz, 3); if (cx < 0 || cz < 0 || cx > 52 || cz > 42) continue; for (let j = 0; j < 80; j++) for (let i = 0; i < 80; i++) h[(oz * 80 + j) * HF + ox * 80 + i] = H[(cz * 80 + j) * 4241 + cx * 80 + i] * .01 + 200; const t = kachelBei(cx * 200 - 2700, cz * 200 - 5200), M = t && t.maske; for (let j = 0; j < 200; j++) { const o = (oz * 200 + j) * MF + ox * 200; M ? m.set(M.subarray(j * 200, j * 200 + 200), o) : m.fill(0, o, o + 200); } }
  hx.needsUpdate = mx.needsUpdate = true;
}
export function grasInit(gruppe) {
  hx = new THREE.DataTexture(new Float32Array(HF * HF), HF, HF, THREE.RedFormat, THREE.FloatType); mx = new THREE.DataTexture(new Uint8Array(MF * MF), MF, MF, THREE.RedFormat, THREE.UnsignedByteType); mx.unpackAlignment = 1; hx.needsUpdate = mx.needsUpdate = true;
  const R = quali.name === 'mittel' ? 20 : quali.name === 'hoch' ? 30 : 38, g0 = [], P = [], N = [], I = [], r = zufall(9); for (let k = 0; k < 7; k++) { const a = k * 2.399 + r(), d = .02 + r() * .11, x = Math.cos(a) * d, z = Math.sin(a) * d, w = r() * 6.28, cx = Math.cos(w) * .0055, cz = Math.sin(w) * .0055, h = .65 + r() * .5, kx = (r() - .5) * .09, kz = (r() - .5) * .09, o = P.length / 3; P.push(x - cx, 0, z - cz, x + cx, 0, z + cz, x - cx * .7 + kx * .35, h * .6, z - cz * .7 + kz * .35, x + cx * .7 + kx * .35, h * .6, z + cz * .7 + kz * .35, x + kx, h, z + kz); for (let i = 0; i < 5; i++) N.push(-cz * 40, 1, cx * 40); I.push(o, o + 1, o + 2, o + 1, o + 3, o + 2, o + 2, o + 3, o + 4); }
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setIndex(I); const n = quali.gras, o = new Float32Array(n * 3); for (let i = 0; i < n; i++) { o[i * 3] = Math.random() * 2 * R; o[i * 3 + 1] = Math.random() * 2 * R; o[i * 3 + 2] = Math.random(); } g.setAttribute('off', new THREE.InstancedBufferAttribute(o, 3)); g.instanceCount = n;
  const m = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: .75, envMapIntensity: .5 }); m.onBeforeCompile = s => { Object.assign(s.uniforms, { hx: { value: hx }, mx: { value: mx }, uz: uni.zeit, fok: uni.fokus });
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute vec3 off; uniform sampler2D hx,mx; uniform vec3 fok; uniform float uz; varying vec3 vGc; float hh(ivec2 i){i=ivec2(mod(vec2(i),${HF}.)); return texelFetch(hx,i,0).r;}`).replace('#include <begin_vertex>', `float RR=${R}.; vec2 b=mod(off.xy-fok.xz,2.*RR)-RR+fok.xz; vec2 u=b-vec2(-2800.,-5300.); float ms=floor(texelFetch(mx,ivec2(mod(floor(u),${MF}.)),0).r*255.+.5); vec2 q=u/2.5; ivec2 i=ivec2(floor(q)); vec2 f=fract(q); float h=f.x+f.y<=1.?hh(i)+(hh(i+ivec2(1,0))-hh(i))*f.x+(hh(i+ivec2(0,1))-hh(i))*f.y:hh(i+1)+(hh(i+ivec2(0,1))-hh(i+1))*(1.-f.x)+(hh(i+ivec2(1,0))-hh(i+1))*(1.-f.y);
      bool wiese=ms>3.5&&ms<4.5, wald=ms>4.5&&ms<5.5; float ok=(ms>2.5&&ms<5.5)?1.:0.; if(wald&&off.z>.35) ok=0.; float d=length(b-fok.xz); float gn=sin(b.x*.37+sin(b.y*.21)*2.)*.5+.5; float hg=ok*(wiese?.2+.22*gn:wald?.22:.075)*(.6+.8*off.z)*(1.-smoothstep(RR*.6,RR,d)); if(wiese) hg*=.8;
      float an=off.z*43.; mat2 ro=mat2(cos(an),-sin(an),sin(an),cos(an)); float br=ok>0.?(wiese?1.5:1.15):0.; vec3 transformed=vec3(ro*position.xz*br,0.).xzy; transformed.y=position.y*hg; transformed.xz+=position.y*position.y*hg*vec2(sin(uz*1.7+b.x*.6),cos(uz*1.3+b.y*.7))*.35; transformed+=vec3(b.x,h-.01,b.y); vec3 gk=wiese?mix(vec3(.12,.17,.035),vec3(.24,.23,.08),off.z*off.z):vec3(.075,.15,.028); vGc=gk*(.35+.85*position.y)*(.8+.4*fract(off.z*7.));`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vGc;').replace('#include <map_fragment>', 'diffuseColor.rgb=vGc;').replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal; float faceDirection=1.;'); };
  const me = new THREE.Mesh(g, m); me.frustumCulled = false; me.receiveShadow = true; gruppe.add(me); flora.gras = me;
}

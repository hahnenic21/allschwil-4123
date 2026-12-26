// Welt: Hoehen, Kacheln, Kollision, Bruecken, Wasser
import * as THREE from 'three';
import { quali, uni, G, hol, leinwand, textur, clamp, spaeter, arbeiten, bild, schichtTextur, grafik } from './basis.js';
import { hausMaterial, hausInit } from './fassade.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { flora, floraInit, baumBild, buschBild, grasInit, grasFenster, nahBaeume, baumDaten } from './pflanzen.js';
export const W = { gruppe: new THREE.Group(), kacheln: new Map(), netz: null, laeden: [], moebel: null, tram: null, grenze: null };
export const X0 = -2800, Z0 = -5300, NX = 53, NZ = 43, GR = 2.5, GW = NX * 80 + 1, GH = NZ * 80 + 1;
let H; const feld = new Array(NX * NZ);
export const KL = { strasse: 1, trottoir: 2, garten: 3, feld: 4, wald: 5, wasser: 6, haus: 7, kies: 8, pool: 9, platz: 10, pflaster: 11, platten: 12, gleis: 13, acker: 14 };
export const kachelBei = (x, z) => { const i = Math.floor((x - X0) / 200), j = Math.floor((z - Z0) / 200); return i < 0 || j < 0 || i >= NX || j >= NZ ? undefined : feld[j * NX + i]; };
const hr = k => H[k] * .01 + 200;
export function gelaendeHoehe(x, z) {
  const u = clamp((x - X0) / GR, 0, GW - 1.001), v = clamp((z - Z0) / GR, 0, GH - 1.001), i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * GW + i, h00 = H[k], h10 = H[k + 1], h01 = H[k + GW], h11 = H[k + GW + 1];
  return (a + b <= 1 ? h00 + (h10 - h00) * a + (h01 - h00) * b : h11 + (h01 - h11) * (1 - a) + (h10 - h11) * (1 - b)) * .01 + 200;
}
// Fahrbahnhoehe einer Bruecke oder NaN
export function deck(x, z) {
  const t = kachelBei(x, z); if (!t || !t.dr) return NaN; const u = clamp(x - t.x + 100, 0, 199.999), v = clamp(z - t.z + 100, 0, 199.999), i = u | 0, j = v | 0, a = u - i, b = v - j, d = t.dr, k = j * 201 + i; let s = 0, w = 0;
  const q = (o, g) => { const h = d[o]; if (h !== -32768) { s += h * g; w += g; } }; q(k, (1 - a) * (1 - b)); q(k + 1, a * (1 - b)); q(k + 201, (1 - a) * b); q(k + 202, a * b); return w > .3 ? s / w * .01 + 240 : NaN;
}
// y = aktuelle Hoehe des Objekts: entscheidet, ob man auf oder unter der Bruecke ist
export function hoehe(x, z, y) { const g = gelaendeHoehe(x, z), d = deck(x, z); if (d === d && d > g - .4 && (y === undefined ? klasse(x, z) === 6 : y > d - 1.7)) return d > g ? d : g; return g; }
const klasse = (x, z) => { const t = kachelBei(x, z); if (!t || !t.maske) return 0; return t.maske[(clamp(z - t.z + 100, 0, 199.9) | 0) * 200 + (clamp(x - t.x + 100, 0, 199.9) | 0)]; };
export function boden(x, z, y) { const k = klasse(x, z); if (y !== undefined && k !== 1) { const d = deck(x, z); if (d === d && y > d - 1.7) return 1; } return k; }
export function wasserSpiegel(x, z) { const t = kachelBei(x, z); if (!t || !t.wl) return -1e9; const u = clamp((x - t.x + 100) / 10, 0, 19.999), v = clamp((z - t.z + 100) / 10, 0, 19.999), i = u | 0, j = v | 0, a = u - i, b = v - j, w = t.wl, k = j * 21 + i; return (w[k] * (1 - a) + w[k + 1] * a) * (1 - b) + (w[k + 21] * (1 - a) + w[k + 22] * a) * b; }
// Wassertiefe an der Stelle (0 = trocken oder auf Bruecke)
export function tiefe(x, z, y) { if (klasse(x, z) !== 6) return 0; const w = wasserSpiegel(x, z); if (w < 0) return 0; const d = deck(x, z); if (d === d && y !== undefined && y > d - 1.7) return 0; return Math.max(0, w - gelaendeHoehe(x, z)); }
export function normale(x, z, o = new THREE.Vector3(), y) { const e = 1.5; return o.set(hoehe(x - e, z, y) - hoehe(x + e, z, y), 2 * e, hoehe(x, z - e, y) - hoehe(x, z + e, y)).normalize(); }
// ---------- Kollision
const ZG = 12, gitter = new Map(); const gk = (i, j) => (i + 512) * 4096 + j + 512;
function rein(s, keys) { const x0 = Math.floor(Math.min(s[0], s[2]) / ZG), x1 = Math.floor(Math.max(s[0], s[2]) / ZG), z0 = Math.floor(Math.min(s[1], s[3]) / ZG), z1 = Math.floor(Math.max(s[1], s[3]) / ZG); for (let i = x0; i <= x1; i++) for (let j = z0; j <= z1; j++) { const k = gk(i, j); let l = gitter.get(k); if (!l) gitter.set(k, l = []); l.push(s); keys.add(k); } }
export const pfosten = new Map(); const pk = (x, z) => gk(Math.floor(x / ZG), Math.floor(z / ZG));
export function addPfosten(p) { const k = pk(p.x, p.z); let l = pfosten.get(k); if (!l) pfosten.set(k, l = []); l.push(p); return p; }
export function wegPfosten(p) { const l = pfosten.get(pk(p.x, p.z)); if (l) { const i = l.indexOf(p); if (i >= 0) l.splice(i, 1); } }
export function nahePfosten(x, z, f) { const i = Math.floor(x / ZG), j = Math.floor(z / ZG); for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const l = pfosten.get(gk(i + a, j + b)); if (l) for (const p of l) if (!p.weg) f(p); } }
// Kreis gegen Waende: schiebt p heraus, ruft f(nx,nz,tiefe). schritthoehe: niedrigere Hindernisse werden ueberstiegen
export function stoss(p, r, y, hoch, f, steig = .35) {
  let n = 0;
  for (let it = 0; it < 4; it++) {
    let best = 1e-4, bx = 0, bz = 0; const i0 = Math.floor((p.x - r) / ZG), i1 = Math.floor((p.x + r) / ZG), j0 = Math.floor((p.z - r) / ZG), j1 = Math.floor((p.z + r) / ZG);
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) { const l = gitter.get(gk(i, j)); if (l) for (const s of l) {
      if (s[4] > y + hoch || s[5] < y + steig) continue;
      const dx = s[2] - s[0], dz = s[3] - s[1], t = clamp(((p.x - s[0]) * dx + (p.z - s[1]) * dz) / (dx * dx + dz * dz || 1e-9), 0, 1), ex = p.x - s[0] - dx * t, ez = p.z - s[1] - dz * t, d = Math.sqrt(ex * ex + ez * ez);
      if (d < r && r - d > best) { best = r - d; if (d > 1e-4) { bx = ex / d; bz = ez / d; } else { const q = Math.hypot(dx, dz) || 1; bx = -dz / q; bz = dx / q; } }
    } }
    if (!bx && !bz) break; p.x += bx * best; p.z += bz * best; f && f(bx, bz, best); n++;
  }
  return n;
}
let marke = 0; const gesehen = new Map(); const _aus = { d: 0, wand: null };
export function strahl(ox, oy, oz, dx, dy, dz, max) {
  let best = max, trf = null; const hx = Math.hypot(dx, dz), st = ZG * .5; marke++;
  for (let d = 0; d < best + st; d += st) { const pi = Math.floor((ox + dx * d) / ZG), pj = Math.floor((oz + dz * d) / ZG); for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const k = gk(pi + a, pj + b); if (gesehen.get(k) === marke) continue; gesehen.set(k, marke); const l = gitter.get(k); if (l) for (const s of l) {
    const ex = s[2] - s[0], ez = s[3] - s[1], q = dx * ez - dz * ex; if (Math.abs(q) < 1e-9) continue; const t = ((s[0] - ox) * ez - (s[1] - oz) * ex) / q, u = ((s[0] - ox) * dz - (s[1] - oz) * dx) / q;
    if (t > .02 && t < best && u >= 0 && u <= 1) { const y = oy + dy * t; if (y > s[4] && y < s[5]) { best = t; trf = s; } } } }
    if (hx < .05) break; }
  if (gesehen.size > 4000) gesehen.clear();
  let v0 = 0; for (let d = .5; d < best; d += Math.max(.6, d * .05)) { const y = oy + dy * d; if (y < hoehe(ox + dx * d, oz + dz * d, y + 1)) { let a = v0, b = d; for (let i = 0; i < 7; i++) { const m = (a + b) / 2, ym = oy + dy * m; ym < hoehe(ox + dx * m, oz + dz * m, ym + 1) ? b = m : a = m; } best = b; trf = 'boden'; break; } v0 = d; }
  _aus.d = best; _aus.wand = trf; return _aus;
}
// ---------- Bodenmaterial: echte Materialfotos nach amtlicher Vermessung, eingefaerbt mit dem Luftbild
let texC, texN, info; const leer = () => W.leer;
export const bodenArr = { c: { value: null }, n: { value: null } };
const bodenKopf = `precision highp sampler2DArray; uniform sampler2DArray bC,bN; uniform sampler2D det; uniform float hatDet,nahR,nass; varying vec3 vWp;
  const float KO[16]=float[16](.6,.42,.38,1.,1.,1.,.8,.5,.9,.5,.42,1.,1.,.9,1.,.4);
  const float SK[16]=float[16](.4,.95,.85,.55,.4,.45,.6,.3,.6,.5,.8,1.1,.5,.5,.4,.8);
  const vec3 BF[16]=vec3[16](vec3(.2),vec3(.115,.114,.112),vec3(.235,.225,.205),vec3(.085,.135,.035),vec3(.13,.16,.05),vec3(.11,.09,.05),vec3(.1,.11,.08),vec3(.2),vec3(.27,.245,.2),vec3(.25),vec3(.19,.187,.18),vec3(.2,.185,.165),vec3(.3,.285,.26),vec3(.2,.18,.16),vec3(.2,.145,.09),vec3(.29,.285,.27));
  const float TI[16]=float[16](.5,.12,.2,.42,.6,.6,.5,.3,.45,.3,.35,.2,.3,.4,.6,.05);
  float hb(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
  vec3 bodN=vec3(0.); float bodR=.95;`;
const bodenHaupt = `
  { vec3 luft=diffuseColor.rgb; float dist=length(vViewPosition); luft=mix(vec3(dot(luft,vec3(.33))),luft,1.08)*.82; diffuseColor.rgb=luft;
  #ifdef NAH
  float nah=hatDet*(1.-smoothstep(nahR*.45,nahR,dist)); vec2 wx=dFdx(vWp.xz), wy=dFdy(vWp.xz);
  if(nah>.004){ vec3 tint=max(textureLod(map,vMapUv,3.5).rgb,vec3(.02)); float tl=dot(tint,vec3(.33)); vec2 p=vMapUv*2048.; ivec2 i=ivec2(floor(p)); vec2 fr=fract(p)-.5; vec3 wx3=.5*vec3((.5-fr.x)*(.5-fr.x),1.5-2.*fr.x*fr.x,(.5+fr.x)*(.5+fr.x)), wy3=.5*vec3((.5-fr.y)*(.5-fr.y),1.5-2.*fr.y*fr.y,(.5+fr.y)*(.5+fr.y));
    float wk[16]; for(int q=0;q<16;q++) wk[q]=0.; vec2 ma=vec2(0.); float ao=0.; vec3 col=vec3(0.), nn=vec3(0.); float su=0.;
    for(int y=0;y<3;y++) for(int x=0;x<3;x++){ float g=wx3[x]*wy3[y]; vec3 t=texelFetch(det,clamp(i+ivec2(x-1,y-1),ivec2(0),ivec2(2047)),0).rgb; float r=floor(t.r*255.+.5); wk[int(mod(r,16.))]+=g; ao+=floor(r/16.)*g; ma+=t.gb*g; }
    for(int c=0;c<16;c++){ float w=wk[c]; if(w<.12) continue; w=w*w*w; su+=w; int lay=c==15?9:c; float sc=SK[c];
      vec3 a=textureGrad(bC,vec3(vWp.xz*sc,float(lay)),wx*sc,wy*sc).rgb; vec4 n=textureGrad(bN,vec3(vWp.xz*sc,float(lay)),wx*sc,wy*sc);
      vec2 r2=mat2(.8,-.6,.6,.8)*vWp.xz*sc*.23; vec3 b=textureGrad(bC,vec3(r2,float(lay)),mat2(.8,-.6,.6,.8)*wx*sc*.23,mat2(.8,-.6,.6,.8)*wy*sc*.23).rgb; float lb=dot(b,vec3(.33));
      vec3 av=textureLod(bC,vec3(.5,.5,float(lay)),9.).rgb; vec3 rel=mix(vec3(1.),a/max(av,vec3(.01)),KO[c])*mix(1.,lb/max(dot(av,vec3(.33)),.01),KO[c]*.6); vec3 ba=BF[c]; ba=mix(ba,mix(ba*tl/max(dot(ba,vec3(.33)),.01),tint,.65)*.82,TI[c]);
      col+=ba*rel*w; nn+=vec3((n.xy*2.-1.)*(c==1||c==2||c==10?.35:.9),n.b)*w; } col/=max(su,1e-4); nn/=max(su,1e-4); ma=smoothstep(.25,.75,ma);
    col*=1.-.55*pow(ao/14.,1.2); float abn=.62+.38*smoothstep(.25,.6,hb(floor(vWp.xz*9.))*.5+col.g*2.); float bl=min(ma.x,ma.y), wt=ma.x-bl, ye=ma.y-bl; float sh=.75+.25*nn.z;
    col=mix(col,vec3(.62,.62,.6)*sh,wt*abn); col=mix(col,vec3(.62,.38,.03)*sh,ye*abn); col=mix(col,vec3(.07,.17,.42)*sh,bl*abn);
    diffuseColor.rgb=mix(luft,col,nah); bodN=vec3(nn.xy*nah*(1.-smoothstep(25.,90.,dist)),0.); bodR=mix(.95,clamp(nn.z,.3,1.),nah); }
  #endif
  float pf=nass*smoothstep(.35,.62,sin(vWp.x*.31+sin(vWp.z*.23)*1.7)*.25+sin(vWp.z*.41+vWp.x*.17)*.25+.5); diffuseColor.rgb*=1.-.3*nass; bodR=mix(bodR,mix(.45,.06,pf),nass); bodN*=1.-pf; }`;
const mPool = { b: [], h: [] };
function bodenMat() {
  if (mPool.b.length) return mPool.b.pop();
  const m = new THREE.MeshStandardMaterial({ map: leer(), roughness: .95, metalness: 0, envMapIntensity: .75 }); m.userData.u = { det: { value: W.schwarz }, hatDet: { value: 0 } }; if (quali.nah) m.defines = { ...m.defines, NAH: 1 };
  m.onBeforeCompile = s => { Object.assign(s.uniforms, m.userData.u, { bC: bodenArr.c, bN: bodenArr.n, nass: uni.nass, nahR: { value: quali.nah || 1 } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWp=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + (quali.nah ? bodenKopf : 'uniform float nass; varying vec3 vWp; vec3 bodN=vec3(0.); float bodR=.95;')).replace('#include <map_fragment>', '#include <map_fragment>\n' + bodenHaupt)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=bodR;').replace('#include <normal_fragment_maps>', 'normal=normalize(normal+(viewMatrix*vec4(bodN.x,0.,-bodN.y,0.)).xyz);'); };
  m.customProgramCacheKey = () => 'boden2'; return m;
}
const hausMat = () => mPool.h.pop() || hausMaterial(leer());
// Mauern, Bruecken: Beton/Stein/Asphalt aus dem Array
function steinMat(bruecke) {
  const m = new THREE.MeshStandardMaterial({ roughness: .92, side: THREE.DoubleSide, envMapIntensity: .8 }); if (!quali.nah) { m.color.set(bruecke ? 0x8d8a84 : 0x9b958a); return m; }
  m.onBeforeCompile = s => { Object.assign(s.uniforms, { bC: bodenArr.c, bN: bodenArr.n }); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp,vNo; varying float vA;' + (bruecke ? 'attribute float aArt;' : '')).replace('#include <begin_vertex>', '#include <begin_vertex>\nvWp=(modelMatrix*vec4(position,1.)).xyz; vNo=normal; vA=' + (bruecke ? 'aArt' : '1.') + ';');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nprecision highp sampler2DArray; uniform sampler2DArray bC,bN; varying vec3 vWp,vNo; varying float vA;').replace('#include <map_fragment>', `vec3 an=abs(vNo); bool ob=an.y>.6; vec2 q=ob?vWp.xz:(an.x>an.z?vWp.zy:vWp.xy); float ly=vA<.5?1.:9.; vec3 a=texture(bC,vec3(q*(vA<.5?.33:.4),ly)).rgb, av=textureLod(bC,vec3(.5,.5,ly),9.).rgb; float g=texture(bC,vec3(q*.07,9.)).g/max(av.g,.01); diffuseColor.rgb=(vA<.5?vec3(.12,.119,.117):${bruecke ? 'vec3(.3,.275,.24)' : 'vec3(.31,.29,.255)'})*a/max(av,vec3(.01))*(vA<.5?1.:mix(1.,g,.5));`).replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal; float faceDirection=1.;'); }; m.customProgramCacheKey = () => 'stein' + bruecke; return m;
}
let mauerMat, brueckenMat, schieneMat, drahtMat, mastMat, wasserMat = [];
function wasserMaterialien(nt) {
  for (const [f, r, o, st] of [[0x33463f, .05, .93, .35], [0x2fa6c4, .05, .72, .3], [0x2a5a52, .1, .97, .62]]) { const m = new THREE.MeshStandardMaterial({ color: f, roughness: r, metalness: 0, transparent: true, opacity: o, side: THREE.DoubleSide, envMapIntensity: 1.25 }); m.onBeforeCompile = s => { s.uniforms.uz = uni.zeit; s.uniforms.wn = { value: nt }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWp=(modelMatrix*vec4(position,1.)).xyz;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uz; uniform sampler2D wn; varying vec3 vWp;').replace('#include <normal_fragment_maps>', `vec2 q=vWp.xz; float wd=length(vViewPosition); vec3 w1=texture2D(wn,q*.045+vec2(uz*.012,-uz*.022)).xyz*2.-1., w2=texture2D(wn,q*.13+vec2(-uz*.03,-uz*.018)).xyz*2.-1., w3=texture2D(wn,q*.011+vec2(uz*.004)).xyz*2.-1.; vec2 ws=(w1.xy*.5+w2.xy*.4+w3.xy*.5)*${st.toFixed(2)}*mix(.42,.07,smoothstep(20.,320.,wd)); normal=normalize((viewMatrix*vec4(ws.x,1.,ws.y,0.)).xyz);`); }; m.customProgramCacheKey = () => 'wasser' + st; wasserMat.push(m); }
}
// ---------- Kacheln
const idx = {}; function gitterIdx(n) { if (idx[n]) return idx[n]; const I = [], w = n + 1; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = j * w + i; I.push(a, a + w, a + 1, a + w, a + w + 1, a + 1); } const o = w * w, rand = []; for (let i = 0; i <= n; i++) rand.push(i); for (let j = 1; j <= n; j++) rand.push(j * w + n); for (let i = n - 1; i >= 0; i--) rand.push(n * w + i); for (let j = n - 1; j > 0; j--) rand.push(j * w); rand.forEach((a, k) => { const b = rand[(k + 1) % rand.length], A = o + k, B = o + (k + 1) % rand.length; I.push(a, b, A, b, B, A); }); return idx[n] = { I: new THREE.BufferAttribute(new Uint16Array(I), 1), rand }; }
function gelaende(cx, cz, n) {
  const st = 80 / n, { I, rand } = gitterIdx(n), w = n + 1, N = w * w + rand.length, P = new Float32Array(N * 3), Nn = new Int8Array(N * 4), U = new Float32Array(N * 2), i0 = cx * 80, j0 = cz * 80; let mi = 1e9, ma = -1e9;
  const hh = (i, j) => hr((j < 0 ? 0 : j >= GH ? GH - 1 : j) * GW + (i < 0 ? 0 : i >= GW ? GW - 1 : i));
  for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { const k = j * w + i, gi = i0 + i * st, gj = j0 + j * st, h = hh(gi, gj); P[k * 3] = i * st * GR - 100; P[k * 3 + 1] = h; P[k * 3 + 2] = j * st * GR - 100; const a = hh(gi - 1, gj) - hh(gi + 1, gj), b = hh(gi, gj - 1) - hh(gi, gj + 1), l = 127 / Math.sqrt(a * a + 25 + b * b); Nn[k * 4] = a * l; Nn[k * 4 + 1] = 5 * l; Nn[k * 4 + 2] = b * l; U[k * 2] = (P[k * 3] + 102.4) / 204.8; U[k * 2 + 1] = (P[k * 3 + 2] + 102.4) / 204.8; if (h < mi) mi = h; if (h > ma) ma = h; }
  rand.forEach((a, k) => { const o = w * w + k; for (let q = 0; q < 3; q++) P[o * 3 + q] = P[a * 3 + q] - (q === 1 ? 5 : 0); for (let q = 0; q < 4; q++) Nn[o * 4 + q] = Nn[a * 4 + q]; U[o * 2] = U[a * 2]; U[o * 2 + 1] = U[a * 2 + 1]; });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(Nn, 4, true)); g.setAttribute('uv', new THREE.BufferAttribute(U, 2)); g.setIndex(I); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, (mi + ma) / 2, 0), Math.hypot(142, (ma - mi) / 2 + 5)); return g;
}
const at = (a, n, z) => new THREE.BufferAttribute(a, n, z), _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _p = new THREE.Vector3(), _s = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);
const mastGeo = new THREE.CylinderGeometry(.075, .11, 6.6, 8).translate(0, 3.3, 0), armGeo = new THREE.BoxGeometry(.05, .05, 1).translate(0, 5.6, .5);
class Kachel {
  constructor(cx, cz) {
    this.cx = cx; this.cz = cz; this.x = X0 + cx * 200 + 100; this.z = Z0 + cz * 200 + 100; this.g = new THREE.Group(); this.g.position.set(this.x, 0, this.z); this.lod = 0; this.da = false; this.d = 0; W.gruppe.add(this.g); this.bm = bodenMat(); this.hm = hausMat(); this.keys = new Set(); this.pf = []; this.y = 240; feld[cz * NX + cx] = this;
    bild(`data/g/${cx}_${cz}s.webp`, t => { if (!t) return; if (this.tot) return t.dispose(); this.klein = t; if (!this.luftT) this.setTex(t); }, { sofort: false });
    hol(`data/c/${cx}_${cz}.bin`).then(b => { if (!this.tot) this.job = spaeter(this.fuelle(b), 1); }).catch(e => console.error('Kachel', cx, cz, e.message));
  }
  setTex(t) { this.bm.map = t; this.hm.userData.o.value = t; }
  setLod(s) { if (this.lod === s) return false; this.lod = s; const g = gelaende(this.cx, this.cz, 80 / s); if (this.t) { this.t.geometry.dispose(); this.t.geometry = g; } else { this.t = new THREE.Mesh(g, this.bm); this.t.receiveShadow = true; this.g.add(this.t); } return true; }
  luft(an) { if (an && !this.luftT && !this.lL) { this.lL = true; bild(`data/g/${this.cx}_${this.cz}.webp`, t => { this.lL = false; if (!t) return; if (this.tot) return t.dispose(); this.luftT = t; this.setTex(t); }, { noetig: () => !this.tot && this.d < quali.luft + 120 }); } else if (!an && this.luftT) { const t = this.luftT; this.luftT = null; this.setTex(this.klein || leer()); t.dispose(); } }
  nah(an) { const u = this.bm.userData.u; if (an && !this.detT && !this.lD) { this.lD = true; bild(`data/g/${this.cx}_${this.cz}d.webp`, t => { this.lD = false; if (!t) return; if (this.tot) return t.dispose(); this.detT = t; u.det.value = t; u.hatDet.value = 1; }, { roh: true, noetig: () => !this.tot && this.d < quali.nah + 120 }); } else if (!an && this.detT) { u.det.value = W.schwarz; u.hatDet.value = 0; this.detT.dispose(); this.detT = null; } }
  * fuelle(b) {
    const h = new Uint32Array(b, 0, 16), [nv, ns, nm, nw, nt, nb, nd, nr, hatD, hatW] = h; let o = 64; const nimm = (T, n) => { const a = new T(b.slice(o, o + n * T.BYTES_PER_ELEMENT)); o += n * T.BYTES_PER_ELEMENT; return a; }, y0 = this.y = gelaendeHoehe(this.x, this.z), kugel = (y, r) => new THREE.Sphere(new THREE.Vector3(0, y, 0), r), klein = m => { m.scale.setScalar(.01); m.position.y = 240; m.receiveShadow = true; m.matrixAutoUpdate = false; m.updateMatrix(); this.g.add(m); return m; };
    // Reihenfolge der Datei einhalten, aber zuerst nur zerlegen
    const pos = nimm(Int16Array, nv * 4), nor = nimm(Int8Array, nv * 4), uv = nimm(Int16Array, nv * 2), i1 = nimm(Uint8Array, nv * 4), i2 = nimm(Uint8Array, nv * 4), sg = nimm(Float32Array, ns * 6), mp = nimm(Int16Array, nm * 4), mn = nimm(Int8Array, nm * 4), wa = nimm(Float32Array, nw * 4), ta = nimm(Int16Array, nt * 8), ba = nimm(Int16Array, nb * 6), dp = nimm(Int16Array, nd * 4), dn = nimm(Int8Array, nd * 4), rp = nimm(Int16Array, nr * 4);
    const maske = nimm(Uint8Array, 40000), dr = hatD ? nimm(Int16Array, 201 * 201) : null, wl = hatW ? nimm(Float32Array, 441) : null; yield;
    this.maske = maske; this.dr = dr; this.wl = wl; for (let i = 0; i < ns; i++) { rein(sg.subarray(i * 6, i * 6 + 6), this.keys); if (i % 900 === 899) yield; } this.sg = sg; yield;
    if (nv) { let top = 0; for (let i = 1; i < nv * 4; i += 4) if (pos[i] > top) top = pos[i]; const g = new THREE.BufferGeometry(); g.setAttribute('position', at(pos, 4)); g.setAttribute('normal', at(nor, 4, true)); g.setAttribute('aUV', at(uv, 2)); g.setAttribute('aI1', at(i1, 4)); g.setAttribute('aI2', at(i2, 4)); const lo = (y0 - 246) * 100; g.boundingSphere = kugel((lo + top) / 2, Math.hypot(16500, (top - lo) / 2)); const m = this.haus = klein(new THREE.Mesh(g, this.hm)); m.castShadow = true; yield; }
    if (nm) { const g = new THREE.BufferGeometry(); g.setAttribute('position', at(mp, 4)); g.setAttribute('normal', at(mn, 4, true)); g.boundingSphere = kugel((y0 - 240) * 100, 17000); this.mauer = klein(new THREE.Mesh(g, mauerMat)); this.mauer.castShadow = quali.name !== 'tief'; }
    if (nd) { const g = new THREE.BufferGeometry(), ar = new Float32Array(nd); for (let i = 0; i < nd; i++) ar[i] = dn[i * 4 + 3] > 60 ? 1 : 0; g.setAttribute('position', at(dp, 4)); g.setAttribute('normal', at(dn, 4, true)); g.setAttribute('aArt', at(ar, 1)); g.boundingSphere = kugel((y0 - 236) * 100, 17000); this.deckM = klein(new THREE.Mesh(g, brueckenMat)); this.deckM.castShadow = true; }
    for (const art of [0, 1, 2]) { const P = []; for (let i = 0; i < nw; i++) if (wa[i * 4 + 3] === art) P.push(wa[i * 4], wa[i * 4 + 1], wa[i * 4 + 2]); if (P.length) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); const N = new Float32Array(P.length); for (let i = 1; i < N.length; i += 3) N[i] = 1; g.setAttribute('normal', at(N, 3)); const m = new THREE.Mesh(g, wasserMat[art]); m.receiveShadow = art !== 1; this.g.add(m); } } yield;
    if (nr) { this.schienen(rp, nr); yield; }
    this.baeume = baumDaten(ta, nt, this); for (const t of this.baeume) this.pf.push(addPfosten({ x: this.x + t.x, z: this.z + t.z, r: clamp(t.h * .016, .12, .42), fest: true })); yield;
    for (const m of baumBild(this.baeume, kugel(y0 + 10, 160))) { this.g.add(m); (this.wald ||= []).push(m); yield; }
    if (nb && quali.busch) { this.busch = buschBild(ba, nb, kugel(y0 + 5, 160)); this.g.add(this.busch); yield; }
    this.da = true; W.neu = (W.neu || 0) + 1; ferneMaske(this.cx, this.cz, 255);
  }
  schienen(rp, n) {
    const P = [], N = [], I = [], D = [], mast = []; let kum = 0, vor = null, art = 1, zuletzt = 12;
    for (let i = 0; i < n; i++) { const f = rp[i * 4 + 3], x = rp[i * 4] / 100, y = rp[i * 4 + 1] / 100 + 240, z = rp[i * 4 + 2] / 100; if (f) { art = f; vor = null; } const nx = i + 1 < n && !rp[i * 4 + 7] ? [rp[i * 4 + 4] / 100, rp[i * 4 + 6] / 100] : null, a = vor || [x, z], b = nx || [x, z]; let dx = b[0] - a[0], dz = b[1] - a[1]; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; const sp = art === 1 ? .5 : .74, hb = art === 1 ? .034 : .04, hu = art === 1 ? .035 : .2, q = P.length / 3;
      for (const s of [-1, 1]) for (const [e, hy, nq, ny] of [[-hb, 0, -1, .2], [-hb, hu, -.3, 1], [hb, hu, .3, 1], [hb, 0, 1, .2]]) { P.push(x - dz * (s * sp + e), y + hy, z + dx * (s * sp + e)); N.push(-dz * nq, ny, dx * nq); }
      if (vor) for (const k of [0, 4]) for (let e = 0; e < 3; e++) { const c = q + k + e; I.push(c - 8, c - 7, c, c, c - 7, c + 1); }
      if (vor) { kum += Math.hypot(x - vor[0], z - vor[1]); if (art === 1) D.push(vor[0], vor[2] + 5.4, vor[1], x, y + 5.4, z); if (art === 1 && kum - zuletzt > 34) for (const o of [3.1, -3.1, 4.6, -4.6, 6.2]) { const mx = x - dz * o, mz = z + dx * o, k = klasse(this.x + mx, this.z + mz); if (k === 2 || k === 3 || k === 12 || k === 10) { mast.push([mx, mz, Math.atan2(x - mx, z - mz), Math.abs(o)]); zuletzt = kum; break; } } } vor = [x, z, y]; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setIndex(I); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, this.y, 0), 160); const m = this.gl = new THREE.Mesh(g, schieneMat); m.receiveShadow = true; this.g.add(m);
    if (D.length) { const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.Float32BufferAttribute(D, 3)); dg.boundingSphere = g.boundingSphere; this.dr_ = new THREE.LineSegments(dg, drahtMat); this.g.add(this.dr_); }
    if (mast.length) { const mm = new THREE.InstancedMesh(mastGeo, mastMat, mast.length), ma = new THREE.InstancedMesh(armGeo, mastMat, mast.length); mast.forEach((a, i) => { const y = hoehe(this.x + a[0], this.z + a[1]); _q.setFromAxisAngle(Y, a[2]); mm.setMatrixAt(i, _m.compose(_p.set(a[0], y, a[1]), _q, _s.set(1, 1, 1))); ma.setMatrixAt(i, _m.compose(_p, _q, _s.set(1, 1, a[3]))); this.pf.push(addPfosten({ x: this.x + a[0], z: this.z + a[1], r: .13, fest: true })); }); mm.castShadow = true; mm.boundingSphere = ma.boundingSphere = g.boundingSphere; this.ma = [mm, ma]; this.g.add(mm, ma); }
  }
  sicht(d) { const n = quali.name !== 'tief', v = (m, a) => { if (m) m.visible = a; }; v(this.haus, d < quali.haus); v(this.mauer, d < 260); v(this.busch, d < quali.busch); v(this.gl, d < 260); v(this.dr_, d < 220); if (this.ma) for (const m of this.ma) m.visible = d < 380; if (this.wald) for (const m of this.wald) m.castShadow = n && d < quali.schattenWeit * .7; if (this.haus) this.haus.castShadow = d < quali.schattenWeit * 1.3; if (this.busch) this.busch.castShadow = n && d < 40; }
  weg() { this.tot = true; if (this.job) this.job.weg = true; const i = this.cz * NX + this.cx; if (feld[i] === this) feld[i] = undefined; ferneMaske(this.cx, this.cz, 0); const dies = this; spaeter((function* () { W.gruppe.remove(dies.g); if (dies.sg) { const buf = dies.sg.buffer; let n = 0; for (const k of dies.keys) { const l = gitter.get(k); if (l) { const r = l.filter(s => s.buffer !== buf); r.length ? gitter.set(k, r) : gitter.delete(k); } if (++n % 60 === 0) yield; } } dies.pf.forEach(wegPfosten); yield; dies.g.traverse(o => { if (o.isInstancedMesh) o.dispose(); else if (o.geometry && !o.geometry.userData.fest) o.geometry.dispose(); }); dies.luft(false); dies.nah(false); dies.setTex(leer()); dies.klein?.dispose(); mPool.b.push(dies.bm); mPool.h.push(dies.hm); })(), 3); }
}
let liste; const imSet = new Set();
export async function weltLaden(renderer, fort) {
  grafik.r = renderer; const json = n => hol(`data/${n}.json`, 'json');
  const [hb, k, netz, laeden, moebel, tram, inf] = await Promise.all([hol('data/hoehe.bin'), json('kacheln'), json('netz'), json('laeden'), json('moebel'), json('tram'), json('m/info')]); info = inf; json('adressen').then(a => { W.adr = a; });
  Object.assign(W, { netz, laeden, moebel, tram, info }); W.adr = { s: [], o: [], a: [] }; W.grenze = moebel.grenze; fort(.3, 'Gelände wird aufgebaut'); await new Promise(r => setTimeout(r, 10));
  const u = new Uint8Array(hb), n = GW * GH; H = new Uint16Array(n); for (let j = 0, a0 = 0; j < GH; j++) { let v = 0; for (let i = 0; i < GW; i++) { const q = j * GW + i, z = u[q] | u[q + n] << 8, d = (z >> 1) ^ -(z & 1); if (!i) { a0 = (a0 + d) & 65535; v = a0; } else v = (v + d) & 65535; H[q] = v; } }
  W.H = H; W.hr = hr; W.leer = textur(leinwand(4, 4, (c, w) => { c.fillStyle = '#6d7560'; c.fillRect(0, 0, w, w); })); W.schwarz = textur(leinwand(2, 2, (c, w) => { c.fillStyle = '#000'; c.fillRect(0, 0, w, w); }), false);
  fort(.42, 'Materialien werden geladen'); const [bc, bn] = quali.nah ? await Promise.all([schichtTextur('data/m/boden_c.webp', 15, true), schichtTextur('data/m/boden_n.webp', 15, false)]) : []; bodenArr.c.value = bc; bodenArr.n.value = bn; await hausInit();
  mauerMat = steinMat(false); brueckenMat = steinMat(true); schieneMat = new THREE.MeshStandardMaterial({ color: 0x9a948e, roughness: .32, metalness: .85, side: THREE.DoubleSide }); drahtMat = new THREE.LineBasicMaterial({ color: 0x2a2d30 }); mastMat = new THREE.MeshStandardMaterial({ color: 0x5f676a, roughness: .55, metalness: .5 });
  const nt = await new Promise(r => bild('data/m/wasser.jpg', r, { sofort: true, srgb: false, wrap: true })); wasserMaterialien(nt); fort(.55, 'Bäume wachsen'); await floraInit(renderer, W.gruppe); if (quali.gras) grasInit(W.gruppe);
  liste = k; for (const q of k) imSet.add(q[1] * NX + q[0]); await fernsicht(); fort(.65, 'Die Stadt wird geladen');
}
export const imGebiet = (x, z) => { const i = Math.floor((x - X0) / 200), j = Math.floor((z - Z0) / 200); return i >= 0 && j >= 0 && i < NX && j < NZ && imSet.has(j * NX + i); };
let fmT; function ferneMaske(cx, cz, v) { if (!fmT) return; fmT.image.data[cz * NX + cx] = v; fmT.needsUpdate = true; }
async function fernsicht() {
  const [hb, kb] = await Promise.all([hol('data/fern.bin'), hol('data/kulisse.bin')]), h = new Float32Array(hb), n = 201, E = -7200, S = -10900, P = new Float32Array(n * n * 3), U = new Float32Array(n * n * 2), I = [];
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const k = j * n + i, x = E + i * 100, z = S + j * 100; P[k * 3] = x; P[k * 3 + 1] = x > X0 && x < X0 + NX * 200 && z > Z0 && z < Z0 + NZ * 200 ? gelaendeHoehe(x, z) - .5 : h[k]; P[k * 3 + 2] = z; U[k * 2] = i / 200; U[k * 2 + 1] = j / 200; if (i < 200 && j < 200) I.push(k, k + n, k + 1, k + 1, k + n, k + n + 1); }
  fmT = new THREE.DataTexture(new Uint8Array(NX * NZ), NX, NZ, THREE.RedFormat, THREE.UnsignedByteType); fmT.unpackAlignment = 1; fmT.needsUpdate = true; const fm = { value: fmT }, test = p => `ivec2 ki=ivec2(floor((${p}-vec2(${X0}.,${Z0}.))/200.)); float gel=(ki.x>=0&&ki.y>=0&&ki.x<${NX}&&ki.y<${NZ})?texelFetch(fm,ki,0).r:0.;`;
  const g = new THREE.BufferGeometry(); g.setAttribute('position', at(P, 3)); g.setAttribute('uv', at(U, 2)); g.setIndex(I); g.computeVertexNormals(); const ft = await new Promise(r => bild('data/fern.webp', r, { sofort: true })), fmat = new THREE.MeshStandardMaterial({ map: ft, roughness: 1, envMapIntensity: .75 });
  fmat.onBeforeCompile = s => { s.uniforms.fm = fm; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vWx;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWx=position.xz;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D fm; varying vec2 vWx;').replace('#include <map_fragment>', test('vWx') + ' if(gel>.5) discard;\n#include <map_fragment>\ndiffuseColor.rgb*=.82;'); }; const m = new THREE.Mesh(g, fmat); m.frustumCulled = false; W.gruppe.add(m);
  const f = new Float32Array(kb), all = f.length / 8, nk = quali.name === 'tief' ? Math.min(all, 9000) : all, bg = new THREE.BoxGeometry(1, 1, 1).translate(0, .5, 0); bg.deleteAttribute('uv'); const col = new Float32Array(24).fill(1); for (let i = 8; i < 12; i++) col[i] = 0; bg.setAttribute('dach', at(col, 1));
  const kmat = new THREE.MeshStandardMaterial({ roughness: .85 }); kmat.onBeforeCompile = s => { s.uniforms.fm = fm; s.uniforms.nacht = uni.nacht; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform sampler2D fm; attribute float dach; varying float vD; varying vec3 vB;').replace('#include <begin_vertex>', `#include <begin_vertex>\nvD=dach; vec3 ip=instanceMatrix[3].xyz; ${test('ip.xz')} if(gel>.5) transformed*=0.; vec3 gr=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz)); vB=vec3(abs(normal.x)>.5?position.z*gr.z:position.x*gr.x,position.y*gr.y,ip.x);`); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float nacht; varying float vD; varying vec3 vB;').replace('#include <color_fragment>', `#include <color_fragment>\n vec2 fe=fract(vB.xy/vec2(2.8,3.)); float fw=step(.28,fe.x)*step(fe.x,.72)*step(.3,fe.y)*step(fe.y,.78); float fa=1.-smoothstep(.15,.6,fwidth(vB.x/2.8)); fw=mix(.22,fw,fa); diffuseColor.rgb=mix(mix(vec3(.17,.1,.075),vec3(.14,.14,.145),step(.5,fract(vB.z*.37))),mix(diffuseColor.rgb,vec3(.05,.06,.07),fw*.75),vD); float an=step(.55,fract(sin(dot(floor(vB.xy/vec2(2.8,3.)),vec2(12.98,78.2))+vB.z)*4375.5)); lichtK=vD*fw*mix(.4,an,fa)*nacht;`).replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=vec3(1.,.68,.36)*lichtK*.55;').replace('void main() {', 'float lichtK=0.;\nvoid main() {'); };
  const km = new THREE.InstancedMesh(bg, kmat, nk), _c = new THREE.Color(); let c = 0; for (let i = 0; i < all && c < nk; i++) { const a = f.subarray(i * 8, i * 8 + 8); if (quali.name === 'tief' && a[7] < .5 && i % 3) continue; _q.setFromAxisAngle(Y, a[4]); km.setMatrixAt(c, _m.compose(_p.set(a[0], a[5] - 1, a[1]), _q, _s.set(a[2], Math.max(3, a[6] - a[5] + 1), a[3]))); const v = .3 + (i * 37 % 100) / 420; km.setColorAt(c++, _c.setRGB(v, v * .95, v * .86)); } km.count = c; km.frustumCulled = false; W.gruppe.add(km);
}
let fensterK = -1;
export function weltTakt(px, pz, dt, erste) {
  uni.fokus.value.set(px, 0, pz); const soll = []; let lod = erste ? 99 : 1;
  for (const [cx, cz] of liste) {
    const dx = Math.max(0, Math.abs(px - X0 - cx * 200 - 100) - 100), dz = Math.max(0, Math.abs(pz - Z0 - cz * 200 - 100) - 100); const k = cz * NX + cx; let t = feld[k]; if (!t && (dx > quali.sicht || dz > quali.sicht)) continue; const d = Math.sqrt(dx * dx + dz * dz);
    if (!t) { if (d < quali.sicht) soll.push([d, cx, cz, k]); continue; }
    if (d > quali.sicht + 240) { t.weg(); W.kacheln.delete(k); continue; } t.d = d; const l = d < 130 ? 1 : d < 420 ? 2 : 4; if (l !== t.lod && lod > 0 && (!t.lod || l < t.lod || d > (t.lod === 1 ? 170 : 480))) { t.setLod(l); lod--; }
    if (t.da) t.sicht(d); t.luft(d < quali.luft || t.luftT && d < quali.luft + 60); if (quali.nah) t.nah(d < quali.nah || t.detT && d < quali.nah + 40);
  }
  if (soll.length) { soll.sort((a, b) => a[0] - b[0]); let offen = 0; for (const t of W.kacheln.values()) if (!t.da) offen++; let n = erste ? 30 : Math.max(0, 5 - offen); for (const [d, cx, cz, k] of soll) { if (n-- <= 0) break; const t = new Kachel(cx, cz); t.d = d; W.kacheln.set(k, t); t.setLod(d < 130 ? 1 : d < 420 ? 2 : 4); if (!erste) break; } }
  if (quali.nahbaum) nahBaeume(px, pz, W.kacheln);
  const fk = Math.floor((pz - Z0) / 200) * NX + Math.floor((px - X0) / 200) + (W.neu || 0) * 1e5; if (quali.gras && fk !== fensterK) { fensterK = fk; grasFenster(px, pz, H, kachelBei); }
}
export function nahFertig(px, pz, r) { for (const [cx, cz] of liste) { const d = Math.hypot(Math.max(0, Math.abs(px - X0 - cx * 200 - 100) - 100), Math.max(0, Math.abs(pz - Z0 - cz * 200 - 100) - 100)); if (d < r && !feld[cz * NX + cx]?.da) return false; } return true; }
export function gemeinde(x, z) { for (const [n, g] of Object.entries(W.grenze)) { let i = 0; for (let a = 0, b = g.length - 1; a < g.length; b = a++) if (g[a][1] > z !== g[b][1] > z && x < (g[b][0] - g[a][0]) * (z - g[a][1]) / (g[b][1] - g[a][1]) + g[a][0]) i = !i; if (i) return n; } return null; }

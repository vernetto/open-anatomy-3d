/* Il set del film: canali riaperti nell'osso, aperture che si accendono, nervi e vasi che crescono lungo il loro percorso, organi di contesto,
   movimenti di camera. Lavora sopra il motore di apps/cranium (window.SK, stesso modello e stesse coordinate); espone window.FS. */
import * as THREE from 'three';
const V3 = (x, y, z) => new THREE.Vector3(x, y, z), v3 = a => new THREE.Vector3(a[0], a[1], a[2]);
const RED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const COL = { n: '#ffd23f', a: '#ff4438', v: '#4a8dff', o: '#8fe6ff' }, RING = '#7dffc8';
const uT = { value: 0 }, glow = { a: { value: new THREE.Vector4(0, 0, 0, 0) }, k: { value: 0 } };
let G, W = 0, H = 0, ready = false, SKR;
const actors = new Map(), props = new Map(), rings = new Map(), walls = [];
const on = new Map();       // percorsi in scena: id → { a, grow, goal, speed, dim }
const onP = new Map();      // organi in scena: nome → { p, v, goal }
let labels = [], drift = null, driftOn = true, shift = 0, lastT = 0, focus = null, sound = null;

/* ---------- canali: l'osso dentro la capsula non si disegna ---------- */
const segs = b => G.carve.filter(c => c.b.includes(b)).flatMap(c => c.p.slice(1).map((q, i) => ({ a: c.p[i], b: q, r: c.r, h: c.h })));
/* un solo programma per tutte le ossa con canali (NC capsule al massimo), così la scheda grafica ne compila pochi */
const NC = 16, matKey = b => segs(b).length ? 'sk-canali' : 'sk';
function matHook(sh, m, b) {
  const L = segs(b), n = L.length; sh.uniforms.uCap = { value: new THREE.Color('#c08a68') }; sh.uniforms.uGl = glow.a; sh.uniforms.uGk = glow.k;
  if (n) { const e = (f, k) => new THREE.Vector3(...[0, 1, 2].map(j => f(...L.flatMap(s => [s.a[j] + k * s.r, s.b[j] + k * s.r])))); sh.uniforms.cLo = { value: e(Math.min, -1) }; sh.uniforms.cHi = { value: e(Math.max, 1) }; sh.uniforms.cN = { value: n }; sh.uniforms.cA = { value: Array.from({ length: NC }, (_, i) => i < n ? new THREE.Vector4(...L[i].a, L[i].r) : new THREE.Vector4()) }; sh.uniforms.cB = { value: Array.from({ length: NC }, (_, i) => i < n ? v3(L[i].b) : V3(0, 0, 1)) }; }
  sh.vertexShader = sh.vertexShader.replace('varying float vAo;', 'varying float vAo; varying vec3 vP;').replace('vReg = reg;', 'vReg = reg; vP = position;');
  sh.fragmentShader = sh.fragmentShader.replace('uniform float uHi;', `uniform float uHi; varying vec3 vP; uniform vec4 uGl; uniform float uGk; ${n ? `uniform int cN; uniform vec3 cLo; uniform vec3 cHi; uniform vec4 cA[${NC}]; uniform vec3 cB[${NC}];` : ''}`)
    .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
      ${n ? `{ vec3 q = vec3(${G.x0.toFixed(1)} - abs(vP.x - (${G.x0.toFixed(1)})), vP.yz); if (all(greaterThan(q, cLo)) && all(lessThan(q, cHi))) for (int i = 0; i < ${NC}; i++) { if (i >= cN) break; vec3 u = cB[i] - cA[i].xyz, w = q - cA[i].xyz; float k = clamp(dot(w, u) / dot(u, u), 0., 1.); if (distance(w, u * k) < cA[i].w) discard; } }` : ''}`)
    .replace('#include <opaque_fragment>', `{ float gd = distance(vP, uGl.xyz); outgoingLight = mix(outgoingLight, vec3(.35, 1., .72), uGk * .62 * (1. - smoothstep(uGl.w, uGl.w + 3.2, gd))); }\n#include <opaque_fragment>`);
}
const inCarve = (p, b) => { const x = G.x0 - Math.abs(p.x - G.x0); for (const s of segs(b)) { const a = v3(s.a), u = v3(s.b).sub(a), w = V3(x, p.y, p.z).sub(a), k = Math.max(0, Math.min(1, w.dot(u) / u.lengthSq())); if (w.distanceTo(u.multiplyScalar(k)) < s.r) return true; } return false; };
/* pareti dei canali: visibili solo dove intorno c'è osso */
const rc = new THREE.Raycaster();
function insideMesh(mesh, p) { rc.set(p, V3(.021, .013, 1).normalize()); rc.far = Infinity; rc.firstHitOnly = false; return rc.intersectObject(mesh, false).length % 2 === 1; }
function buildWalls() {
  for (const [id, o] of SK.parts) {
    if (o.bone === 'tooth' || o.bone === 'ossicle' || o.c.x > G.x0 + 8) continue; const L = segs(o.bone); if (!L.length) continue;
    const pos = [], keep = [], idx = [], nor = [], N = 22;
    const put = (p, n, self) => { let k = insideMesh(o.base, p) ? 1 : 0; if (k) for (const s of L) if (s !== self && s !== self.nx && s !== self.pv) { const a = v3(s.a), u = v3(s.b).sub(a), w = p.clone().sub(a), t = Math.max(0, Math.min(1, w.dot(u) / u.lengthSq())); if (w.distanceTo(u.multiplyScalar(t)) < s.r - .12) { k = 0; break; } } pos.push(p.x, p.y, p.z); nor.push(-n.x, -n.y, -n.z); keep.push(k); };
    L.forEach((s, i) => { const nx = L[i + 1]; if (nx && nx.h === s.h && nx.a.every((q, j) => q === s.b[j])) { s.nx = nx; nx.pv = s; } });
    for (const s of L) { if (s.h === 'cribriform' && s.r > 1) continue; const a = v3(s.a), b = v3(s.b), d = b.clone().sub(a), len = d.length(); d.normalize(); const e = Math.abs(d.z) < .9 ? V3(0, 0, 1) : V3(1, 0, 0), f = d.clone().cross(e).normalize(), g = d.clone().cross(f), m = Math.max(2, Math.round(len / .55));
      const i0 = pos.length / 3; for (let i = 0; i <= m; i++) for (let j = 0; j < N; j++) { const t = j / N * 6.2832, n = f.clone().multiplyScalar(Math.cos(t)).addScaledVector(g, Math.sin(t)); put(a.clone().addScaledVector(d, len * i / m).addScaledVector(n, s.r), n, s); }
      for (let i = 0; i < m; i++) for (let j = 0; j < N; j++) { const p = i0 + i * N + j, q = i0 + i * N + (j + 1) % N; idx.push(p, q, p + N, q, q + N, p + N); } }
    const ge = new THREE.BufferGeometry(); ge.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); ge.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); ge.setAttribute('keep', new THREE.Float32BufferAttribute(keep, 1)); ge.setIndex(idx);
    const mt = new THREE.MeshStandardMaterial({ color: '#c79c78', roughness: .9, side: THREE.DoubleSide }); mt.clippingPlanes = o.mat.clippingPlanes;
    mt.onBeforeCompile = sh => { sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float keep; varying float vK;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvK = keep;'); sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vK;').replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (vK < .5) discard;'); }; mt.customProgramCacheKey = () => 'wall';
    const me = new THREE.Mesh(ge, mt); me.raycast = () => {}; o.base.add(me); walls.push({ me, mt, o, et: o.bone === 'ethmoid' });
  }
}

/* ---------- percorsi ---------- */
function tubeInto(B, pts, r, d0, seg) {
  const n = pts.length / 3, P = i => V3(pts[3 * i], pts[3 * i + 1], pts[3 * i + 2]), base = B.pos.length / 3; let nrm = null, d = d0; const last = n - 1;
  const ring = (c, t, rad, dd) => { if (!nrm) { nrm = Math.abs(t.z) < .9 ? V3(0, 0, 1) : V3(1, 0, 0); } nrm.addScaledVector(t, -nrm.dot(t)).normalize(); const b = t.clone().cross(nrm); for (let j = 0; j < seg; j++) { const a = j / seg * 6.28319, q = nrm.clone().multiplyScalar(Math.cos(a)).addScaledVector(b, Math.sin(a)); B.pos.push(c.x + q.x * rad, c.y + q.y * rad, c.z + q.z * rad); B.nor.push(q.x, q.y, q.z); B.d.push(dd); } };
  const T = i => P(Math.min(last, i + 1)).sub(P(Math.max(0, i - 1))).normalize(); let rows = 0;
  ring(P(0), T(0), r * .05, d); rows++;
  for (let i = 0; i < n; i++) { if (i) d += P(i).distanceTo(P(i - 1)); ring(P(i), T(i), i === last ? r * .45 : r, d); rows++; }
  ring(P(last).addScaledVector(T(last), r * .5), T(last), .01, d + r * .5); rows++;
  for (let i = 0; i < rows - 1; i++) for (let j = 0; j < seg; j++) { const p = base + i * seg + j, q = base + i * seg + (j + 1) % seg; B.idx.push(p, q, p + seg, q, q + seg, p + seg); }
  return d;
}
function actorMat(col, u, ghost) {
  const m = ghost ? new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: .34, depthFunc: THREE.GreaterDepth, depthWrite: false }) : new THREE.MeshStandardMaterial({ color: col, roughness: .38, emissive: col, emissiveIntensity: .32 });
  m.onBeforeCompile = sh => { Object.assign(sh.uniforms, u, { uT }); sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>\nattribute float aD; varying float vD; varying float vB; uniform float uT; uniform float uFl; uniform float uLa; uniform float uSw;
      float bump(float d, float s) { return pow(.5 + .5 * cos(6.28319 * (d / uLa - s * uT)), 10.); }`).replace('#include <begin_vertex>', `#include <begin_vertex>\nvD = aD; vB = uFl > .5 ? bump(aD, 1.) : uFl < -.5 ? bump(aD, -1.) : max(bump(aD, .85), bump(aD + uLa * .5, -.85)); transformed += normal * vB * uSw;`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vD; varying float vB; uniform float uGr; uniform float uDim;').replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (vD > uGr) discard;')
      .replace('#include <opaque_fragment>', `${ghost ? '' : 'outgoingLight = mix(outgoingLight, vec3(1.), vB * .42 * uDim + .75 * smoothstep(uGr - 5., uGr, vD) * step(uGr, 9000.)); outgoingLight *= mix(.62, 1., uDim);'}\n#include <opaque_fragment>`); };
  m.customProgramCacheKey = () => ghost ? 'actg' : 'act'; return m;
}
function actor(id, mirror) {
  const key = id + (mirror ? '|m' : ''); if (actors.has(key)) return actors.get(key); const S = G.paths[id]; if (!S) throw new Error('percorso ' + id);
  const B = { pos: [], nor: [], d: [], idx: [] }; let max = 0; for (const b of S.b) max = Math.max(max, tubeInto(B, b.p, b.r, b.d, b.r > 1 ? 14 : 9));
  if (mirror) { for (let i = 0; i < B.pos.length; i += 3) { B.pos[i] = 2 * G.x0 - B.pos[i]; B.nor[i] *= -1; } for (let i = 0; i < B.idx.length; i += 3) { const q = B.idx[i]; B.idx[i] = B.idx[i + 1]; B.idx[i + 1] = q; } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(B.pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(B.nor, 3)); g.setAttribute('aD', new THREE.Float32BufferAttribute(B.d, 1)); g.setIndex(B.idx);
  const u = { uGr: { value: 0 }, uFl: { value: S.flow }, uLa: { value: S.t === 'n' ? 17 : 20 }, uSw: { value: S.r * .32 }, uDim: { value: 1 } }, mesh = new THREE.Mesh(g, actorMat(COL[S.t], u)), gh = new THREE.Mesh(g, actorMat(COL[S.t], u, true)); gh.renderOrder = 5; mesh.renderOrder = 1; const grp = new THREE.Group(); grp.add(gh, mesh); grp.visible = false; SKR.add(grp); for (const x of [mesh, gh]) x.frustumCulled = false;
  const a = { id, S, u, grp, max, main: S.b[0], mirror }; actors.set(key, a); return a;
}
/* punto a una certa distanza lungo il tronco */
function at(id, d) { const p = G.paths[id].b[0].p; let s = 0; for (let i = 3; i < p.length; i += 3) { const l = Math.hypot(p[i] - p[i - 3], p[i + 1] - p[i - 2], p[i + 2] - p[i - 1]); if (s + l >= d) { const k = (d - s) / l; return V3(p[i - 3] + (p[i] - p[i - 3]) * k, p[i - 2] + (p[i + 1] - p[i - 2]) * k, p[i - 1] + (p[i + 2] - p[i - 1]) * k); } s += l; } return V3(p[p.length - 3], p[p.length - 2], p[p.length - 1]); }

/* ---------- organi ---------- */
const PC = { medulla: '#e9b9a4', pons: '#e2ab95', midbrain: '#dba08a', tongue: '#d9717a', cochlea: '#c3a8ff', vestibule: '#a98cf2', eardrum: '#ffe0b8', gland: '#f2a3a8', sac: '#8fe6ff', duct: '#8fe6ff', chiasm: '#ffd23f', latRectus: '#c4574c', supOblique: '#c4574c', recti: '#a9473f', scm: '#b4524a', masseter: '#b4524a', temporalis: '#a9473f', mimic: '#c46a5c' };
const PO = { sac: .55, duct: .55, eardrum: .85, scm: .55, masseter: .6, temporalis: .5, mimic: .5, recti: .8 };
let buf;
function propGeo(k) { const p = G.props[k], q = new Uint16Array(buf, p.off, p.v * 3), ix = new Uint16Array(buf, p.off + p.v * 6, p.f * 3), pos = new Float32Array(p.v * 3); for (let i = 0; i < p.v * 3; i++) pos[i] = p.min[i % 3] + q[i] * p.sc[i % 3]; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setIndex(new THREE.BufferAttribute(new Uint16Array(ix), 1)); g.computeVertexNormals(); return g; }
const std = (c, o = 1, x = {}) => { const m = new THREE.MeshStandardMaterial({ color: c, roughness: .55, transparent: true, opacity: 0, ...x }); m.userData.o = o; return m; };
const curveTube = (pts, r, m, seg = 24) => new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(v3)), 60, r, seg, false), m);
const SPECIAL = {
  eye: g => { const c = V3(-30.2, -159.4, 1526.9), ax = V3(-.06, -1, .05).normalize(), S = (r, m, th) => { const e = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 32, 0, 6.2832, 0, th), m); e.quaternion.setFromUnitVectors(V3(0, 1, 0), ax); e.position.copy(c); g.add(e); return e; };
    S(12, std('#f3efe6', 1, { roughness: .35 }), Math.PI); S(12.06, std('#4c8f86', 1, { roughness: .3 }), .5); S(12.12, std('#10181c', 1, { roughness: .1 }), .2); },
  cord: g => { g.add(curveTube([[-.7, -70, 1484], [-.7, -67.4, 1477], [-.7, -64.6, 1466], [-.7, -62.4, 1450], [-.7, -61.5, 1436]], 6, std('#e9b9a4'))); },
  meninges: g => { const m = std('#ffb9d2', .3, { side: THREE.DoubleSide, depthWrite: false, emissive: '#ff8fb8', emissiveIntensity: .25 }); g.add(curveTube([[-.7, -76, 1506], [-.7, -73, 1494], [-.7, -69, 1482], [-.7, -64.8, 1466], [-.7, -62.5, 1450]], 10.4, m, 36)); },
  bulb: g => { for (const s of [1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), std('#ffd23f', 1, { emissive: '#ffb300', emissiveIntensity: .25 })); e.scale.set(1.9, 6, 1.4); e.position.set(-4, -152, 1534.6); g.add(e); } },
  ganglion: g => { const e = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 18), std('#ffd23f', 1, { emissive: '#ffb300', emissiveIntensity: .25 })); e.scale.set(2.6, 5, 1.7); e.position.set(-17.6, -104.4, 1526); e.rotation.set(-.35, 0, -.15); g.add(e); },
  cartilage: g => { const e = new THREE.Mesh(new THREE.CylinderGeometry(2.75, 2.5, 2.6, 28), std('#9fd0e8', .92, { emissive: '#4a90b0', emissiveIntensity: .25 })); e.rotation.x = Math.PI / 2; e.position.set(-13.2, -106.2, 1514.6); g.add(e); },
  drop: g => { const e = new THREE.Mesh(new THREE.SphereGeometry(1.5, 20, 14), std('#8fe6ff', .9, { emissive: '#4ac3e8', emissiveIntensity: .5 })); e.position.set(-11.6, -161, 1492); g.add(e); }
};
const GROUPS = { brainstem: ['medulla', 'pons', 'midbrain'], inner: ['cochlea', 'vestibule'], lac: ['gland', 'sac', 'duct'] };
function prop(k) {
  if (props.has(k)) return props.get(k); const g = new THREE.Group();
  if (SPECIAL[k]) SPECIAL[k](g); else { const m = std(PC[k], PO[k] || 1, PO[k] ? { depthWrite: PO[k] > .7, side: k === 'eardrum' ? THREE.DoubleSide : THREE.FrontSide } : {}); g.add(new THREE.Mesh(propGeo(k), m)); }
  g.visible = false; g.traverse(o => { if (o.isMesh) { o.renderOrder = 2; } }); SKR.add(g); const p = { g }; props.set(k, p); return p;
}
/* onde sonore: anelli che corrono verso il timpano */
function soundOn(v) {
  if (v && !sound) { sound = new THREE.Group(); for (let i = 0; i < 5; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(1, .09, 10, 40), new THREE.MeshBasicMaterial({ color: '#8fe6ff', transparent: true, opacity: .8 })); t.userData.k = i / 5; t.rotation.y = Math.PI / 2; sound.add(t); } SKR.add(sound); }
  if (sound) sound.visible = !!v;
}
function soundStep() { if (!sound || !sound.visible) return; for (const t of sound.children) { const k = RED ? t.userData.k : (t.userData.k + uT.value * .42) % 1, x = -78 + 31 * k; t.position.set(x, -91.4 - 2.4 * Math.max(0, k - .75) * 4, 1514 + 1.1 * Math.max(0, k - .75) * 4); const r = 2.4 + 5.6 * Math.pow(1 - k, 1.6); t.scale.set(r, r, r * 1); t.material.opacity = .9 * Math.min(1, k * 5) * Math.min(1, (1 - k) * 8); } }

/* ---------- anello dell'apertura: segue il bordo vero dell'osso ---------- */
function ringPts(id) {
  const S = G.holes[id], c = v3(S.p), n = v3(S.n).normalize(), e = Math.abs(n.z) < .9 ? V3(0, 0, 1) : V3(0, -1, 0), a = n.clone().cross(e).normalize(), b = n.clone().cross(a), N = 72, R = [];
  for (let i = 0; i < N; i++) { const t = i / N * 6.28319, d = a.clone().multiplyScalar(Math.cos(t)).addScaledVector(b, Math.sin(t)); let r = S.r; if (S.contour) { rc.set(c, d); rc.far = S.contour[1]; let m = S.contour[1]; for (const o of SK.parts.values()) { if (o.bone === 'tooth' || o.bone === 'ossicle' || o.bone === 'hyoid') continue; for (const h of rc.intersectObject(o.base, false)) m = Math.min(m, h.distance); } r = Math.max(S.contour[0], m); } R.push([d, r]); }
  const med = R.map((_, i) => { const w = [-2, -1, 0, 1, 2].map(k => R[(i + k + N) % N][1]).sort((x, y) => x - y); return w[2]; });
  return med.map((_, i) => c.clone().addScaledVector(R[i][0], (med[(i + N - 1) % N] + 2 * med[i] + med[(i + 1) % N]) / 4 + .12));
}
function ring(id) {
  if (rings.has(id)) return rings.get(id); const S = G.holes[id], LP = S.rim ? S.rim.map(l => l.map(v3)) : [ringPts(id)], w = Math.min(.55, .14 + S.r * .055), grp = new THREE.Group();
  const mt = x => new THREE.MeshBasicMaterial({ color: RING, transparent: true, opacity: 0, ...x }), m1 = mt({}), m2 = mt({ depthFunc: THREE.GreaterDepth, depthWrite: false }), m3 = mt({ depthWrite: false, blending: THREE.AdditiveBlending });
  for (const P of LP) { const c = new THREE.CatmullRomCurve3(P, true), g = new THREE.TubeGeometry(c, 140, w, 8, true);
    for (const [ge, m, o, p, ro] of [[g, m2, .22, 0, 6], [g, m1, 1, 0, 4], [new THREE.TubeGeometry(c, 140, w * 2.6, 8, true), m3, .16, 1, 4]]) { const q = new THREE.Mesh(ge, m); q.userData.o = o; q.userData.p = p; q.renderOrder = ro; grp.add(q); } }
  grp.visible = false; SKR.add(grp); const o = { grp, v: 0, goal: 0, P: LP.flat() }; rings.set(id, o); return o;
}

/* ---------- fotogramma ---------- */
/* scheda grafica lenta: se i fotogrammi restano sotto i 30 al secondo si abbassa la risoluzione, un gradino alla volta */
let slow = 0, seenF = 0;
function pace(ms) { if (SK.st.instant || ms <= 0 || ms > 400) return; seenF++; slow = slow * .96 + (ms > 34 ? .04 : 0); if (seenF > 90 && slow > .6) { const r = SK.ratio(); if (r > .7) SK.ratio(Math.max(.7, r * .8)); seenF = 0; slow = 0; } }
function onframe(now) {
  const raw = now - (lastT || now), dt = Math.min(.1, raw / 1000); lastT = now; pace(raw); const inst = SK.st.instant || RED; if (!RED) uT.value += dt * 1.25;
  if (SK.host && (SK.host.clientWidth !== W || SK.host.clientHeight !== H || shift !== api.shift)) { W = SK.host.clientWidth; H = SK.host.clientHeight; shift = inst || Math.abs(api.shift - shift) < .5 ? api.shift : shift + (api.shift - shift) * .1; if (W && H) { SK.cam.aspect = W / H; SK.cam.setViewOffset(W, H, 0, shift, W, H); } }
  for (const [k, s] of on) { const a = s.a; s.grow = inst ? s.goal : Math.min(s.goal, s.grow + s.speed * dt); a.u.uGr.value = s.grow >= s.goal - .01 ? 1e4 : s.grow; const d = focus && focus.size && !focus.has(k) ? .25 : 1; a.u.uDim.value += (d - a.u.uDim.value) * (inst ? 1 : .12); a.grp.visible = s.grow > .01; }
  for (const [k, s] of onP) { s.v = inst ? s.goal : s.v + (s.goal - s.v) * .1; if (Math.abs(s.v - s.goal) < .01) s.v = s.goal; s.p.g.visible = s.v > .01; s.p.g.traverse(o => { if (o.isMesh) { o.material.opacity = s.v * o.material.userData.o; } }); if (!s.goal && !s.v) onP.delete(k); }
  const pu = .5 + .5 * Math.sin(uT.value * 3.4); let gk = 0;
  for (const o of rings.values()) { o.v = inst ? o.goal : o.v + (o.goal - o.v) * .14; if (Math.abs(o.v - o.goal) < .01) o.v = o.goal; o.grp.visible = o.v > .01; for (const m of o.grp.children) m.material.opacity = o.v * m.userData.o * (m.userData.p ? .35 + .65 * pu : .8 + .2 * pu); }
  glow.k.value += ((glow.goal || 0) * (.55 + .45 * pu) - glow.k.value) * (inst ? 1 : .15);
  for (const w of walls) { w.mt.opacity = w.o.mat.opacity > .985 ? 1 : w.o.mat.opacity * .4; if (w.mt.transparent !== w.o.mat.transparent) { w.mt.transparent = w.o.mat.transparent; w.mt.needsUpdate = true; } w.me.renderOrder = w.mt.transparent ? 3 : 0; w.me.visible = !w.et || w.mt.opacity > .9 || !!(rings.get('cribriform') || {}).goal; }
  soundStep(); driftStep(dt); return !RED && !SK.st.instant && (on.size || onP.size || rings.size || drift);
}
/* dondolio lento della camera quando il movimento è finito */
function driftStep(dt) {
  if (!drift || !driftOn || RED || SK.st.instant) return; if (SK.busy()) { drift.t0 = 0; return; }
  if (!drift.t0) { drift.t0 = 1; drift.t = 0; const o = SK.cam.position.clone().sub(SK.ctl.target); drift.r = o.length(); drift.a = Math.atan2(o.y, o.x); drift.e = Math.asin(o.z / drift.r); }
  drift.t += dt; const k = Math.min(1, drift.t / 2.5), a = drift.a + drift.amp * Math.sin(drift.t * .42) * k, e = Math.max(-1.5, Math.min(1.5, drift.e + drift.amp * .35 * Math.sin(drift.t * .31) * k)), r = drift.r * (1 - .035 * Math.sin(drift.t * .2) * k);
  SK.cam.position.copy(SK.ctl.target).add(V3(Math.cos(e) * Math.cos(a) * r, Math.cos(e) * Math.sin(a) * r, Math.sin(e) * r)); SK.cam.lookAt(SK.ctl.target);
}

/* ---------- interfaccia ---------- */
const each = (k, f) => (GROUPS[k] || [k]).forEach(f);
const api = window.FS = {
  get ready() { return ready; }, get G() { return G; }, on, onP, rings, actors, shift: 0, COL, at, inCarve,
  async load(onp) {
    const [g, b] = await Promise.all([fetch('geo.json').then(r => { if (!r.ok) throw new Error('geo.json ' + r.status); return r.json(); }), fetch('props.bin').then(r => { if (!r.ok) throw new Error('props.bin ' + r.status); return r.arrayBuffer(); })]); G = g; buf = b;
    SK.matHook = matHook; SK.matKey = matKey; SK.holeAt = (p, o) => { const id = o.userData.id, q = SK.parts.get(id); return q && inCarve(q.off ? p.clone().sub(o.position) : p, q.bone); };
    await SK.load(onp); SKR = SK.scene; for (const o of SK.parts.values()) o.base.updateMatrixWorld(true); buildWalls(); SK.onframe = onframe; SK.st.smooth = 1; ready = true;
  },
  /* scena nuova: v = { cut, sec, hide, iso, ghost, keep, bones, dim, natural } */
  stage(v = {}) { SK.set({ cut: v.cut || 0, away: 1, sec: v.sec || null, hide: v.hide || [], iso: v.iso || null, ghost: v.ghost || 1, keep: v.keep || [], explode: v.explode || 0, natural: v.natural == null ? 1 : v.natural, bones: v.bones || [], dim: v.dim || 0, dots: 0, labels: 0, sel: null, tubes: null, vols: [], sut: [], reg: 0, side: 0 }); },
  clear() { for (const s of on.values()) s.a.grp.visible = false; on.clear(); for (const s of onP.values()) s.goal = 0; for (const r of rings.values()) r.goal = 0; glow.goal = 0; soundOn(false); focus = null; api.pins([]); },
  /* fa entrare un percorso; ms = durata della crescita */
  show(id, { inst = 0, ms = 0, both = 0 } = {}) { for (const m of both ? [0, 1] : [0]) { const k = id + (m ? '|m' : ''), a = actor(id, m); let s = on.get(k); if (!s) { s = { a, grow: 0, goal: a.max + 6 }; on.set(k, s); } s.speed = (a.max + 6) / ((ms || Math.max(1500, Math.min(4200, a.max * 26))) / 1000); if (inst) s.grow = s.goal; } SK.kick(); },
  drop(id) { for (const k of [id, id + '|m']) { const s = on.get(k); if (s) { s.a.grp.visible = false; on.delete(k); } } SK.kick(); },
  focus(ids) { focus = ids && ids.length ? new Set(ids.flatMap(i => [i, i + '|m'])) : null; },
  prop(k, v = 1) { if (k === 'sound') { soundOn(v); SK.kick(); return; } each(k, n => { const p = prop(n), s = onP.get(n) || { p, v: 0 }; s.goal = v ? 1 : 0; onP.set(n, s); }); SK.kick(); },
  ring(ids, solo = 1) { ids = ids ? [].concat(ids) : []; if (solo) for (const [k, r] of rings) r.goal = ids.includes(k) ? 1 : 0; ids.forEach(i => { ring(i).goal = 1; }); if (ids.length === 1) { const S = G.holes[ids[0]]; glow.a.value.set(...S.p, S.r); glow.goal = 1; } else glow.goal = 0; SK.kick(); },
  ringPts: id => ring(id).P,
  pins(L) { labels = L; SK.set({ pins: L }); },
  cam(c, ms = 1600) { drift = { amp: c.amp == null ? .11 : c.amp, t0: 0 }; SK.camTo(c.t, c.d, c.z, ms); },
  setDrift(v) { driftOn = v; if (drift) drift.t0 = 0; SK.kick(); }, soundOn,
  finish() { for (const s of on.values()) s.grow = s.goal; SK.kick(); }
};
window.dispatchEvent(new Event('fs-module'));

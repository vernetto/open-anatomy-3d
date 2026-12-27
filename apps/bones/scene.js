/* La scena: un osso solo, ingrandito fino a riempire il riquadro, più il piccolo scheletro che mostra dove sta. */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const NQ = 14; /* punti al massimo nella linea di una zona accesa */
export const deg = r => r * 180 / Math.PI;

/* viste: d verso chi guarda, u verso destra dello schermo, w verso l'alto dello schermo */
export const AX = { front: { d: [0, 0, 1], u: [1, 0, 0], w: [0, 1, 0] }, back: { d: [0, 0, -1], u: [-1, 0, 0], w: [0, 1, 0] }, left: { d: [1, 0, 0], u: [0, 0, -1], w: [0, 1, 0] }, right: { d: [-1, 0, 0], u: [0, 0, 1], w: [0, 1, 0] }, top: { d: [0, 1, 0], u: [1, 0, 0], w: [0, 0, -1] }, bottom: { d: [0, -1, 0], u: [1, 0, 0], w: [0, 0, 1] } };

export async function load(onp) {
  const [rig, feats] = await Promise.all(['rig.json', 'feats.json'].map(f => fetch(f).then(r => { if (!r.ok) throw new Error(f); return r.json(); })));
  const gltf = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync('skeleton.glb', e => onp(e.total ? e.loaded / e.total : Math.min(.95, e.loaded / 7.4e6)));
  gltf.scene.updateMatrixWorld(true);
  const geo = {};
  gltf.scene.traverse(o => { if (!o.isMesh) return; let n = o; while (n && !rig.names[n.name]) n = n.parent; if (!n) return;
    const s = o.geometry, g = new THREE.BufferGeometry(), P = s.attributes.position, N = s.attributes.normal, C = s.attributes.color, k = P.count, p = new Float32Array(k * 3), q = new Float32Array(k * 3), c = new Float32Array(k * 3), v = V(), nm = new THREE.Matrix3().getNormalMatrix(o.matrixWorld);
    for (let i = 0; i < k; i++) { v.fromBufferAttribute(P, i).applyMatrix4(o.matrixWorld).toArray(p, i * 3); v.fromBufferAttribute(N, i).applyMatrix3(nm).normalize().toArray(q, i * 3);
      for (let j = 0; j < 3; j++) c[i * 3 + j] = C ? C.getComponent(i, j) : 1; }
    g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(q, 3)); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.setIndex(s.index); g.computeBoundingBox(); geo[n.name] = g; });
  /* gemello a sinistra: stesso nome italiano con «sinistro» */
  const by = {}; for (const k in rig.names) by[rig.names[k].it] = k;
  const left = m => by[rig.names[m].it.replace(/destro/g, 'sinistro').replace(/destra/g, 'sinistra')];
  return { rig, feats, geo, left };
}

export class Stage {
  constructor(D, cv, lbs, mini) {
    this.D = D; this.cv = cv; this.lbs = lbs; this.svg = lbs.querySelector('svg'); this.mini = mini;
    this.r = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: false }); this.r.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    this.s = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(30, 1, .1, 40); this.zoom = 1;
    this.s.add(new THREE.HemisphereLight(0xeaf2ff, 0x4a3f38, 1.5));
    for (const [c, i, p] of [[0xfff1dc, 2.3, [-2.5, 3, 4]], [0xbfd8ff, 1, [4, .5, 2]], [0xffffff, .9, [0, 2, -4]]]) { const l = new THREE.DirectionalLight(c, i); l.position.set(...p); this.s.add(l); }
    this.piv = new THREE.Group(); this.s.add(this.piv); this.box = new THREE.Group(); this.piv.add(this.box);
    this.uni = { uQ: { value: Array.from({ length: NQ }, () => V()) }, uR: { value: .14 }, uA: { value: 0 }, uD: { value: V(0, 0, 1) }, uF: { value: 0 } };
    this.mat = this.boneMat(0xe8dcc2); this.tooth = new THREE.MeshPhysicalMaterial({ color: 0xf3efe4, roughness: .3, clearcoat: .6, vertexColors: true });
    this.ghost = new THREE.MeshStandardMaterial({ color: 0x8fb4c8, transparent: true, opacity: .2, depthWrite: false, roughness: .9 });
    this.spin = 0; this.goal = null; this.pts = []; this.hot = -1; this.shown = false; this.onturn = null; this.lock = false; this.auto = false; this.pan = { x: 0, y: 0 }; this.fo = { x: 0, y: 0 }; this.foc = false; this.onpick = this.onhand = null;
    this.dot = new THREE.Mesh(new THREE.SphereGeometry(.022, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffd23d })); this.dot.visible = false; this.piv.add(this.dot);
    this.input(); new ResizeObserver(() => this.size()).observe(cv.parentElement); this.size(); this.miniInit();
    let t0 = performance.now(); const loop = t => { const dt = Math.min(.05, (t - t0) / 1000); t0 = t; this.tick(dt); requestAnimationFrame(loop); }; requestAnimationFrame(loop);
  }
  boneMat(color) { const m = new THREE.MeshPhysicalMaterial({ color, roughness: .58, clearcoat: .12, clearcoatRoughness: .55, sheen: .25, sheenColor: 0xfff1dc, vertexColors: true, side: THREE.DoubleSide }), u = this.uni;
    m.onBeforeCompile = s => { Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO,vD;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=position;vD=normal;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vO,vD;uniform vec3 uQ[${NQ}],uD;uniform float uR,uA,uF;`).replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
float gl=0.;if(uA>.001){float dq=1e3;for(int i=0;i<${NQ - 1};i++){vec3 a=vO-uQ[i],b=uQ[i+1]-uQ[i];dq=min(dq,length(a-b*clamp(dot(a,b)/max(dot(b,b),1e-12),0.,1.)));}
gl=uA*(1.-smoothstep(uR*.45,uR,dq))*mix(1.,smoothstep(-.15,.4,dot(normalize(vD),uD)),uF);}
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.5,.06),min(gl,1.)*.9);totalEmissiveRadiance+=vec3(.6,.25,.01)*gl;`); }; return m; }
  size() { const e = this.cv.parentElement, w = e.clientWidth || 2, h = e.clientHeight || 2; this.w = w; this.h = h; this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }
  /* denti insieme al loro osso */
  parts(b, L) { const D = this.D, m = b.m.map(x => L ? D.left(x) : x), t = b.id === 'maxilla' ? new RegExp('^ZA_U_.*_' + (L ? 'L' : 'R') + '$') : b.id === 'mandible' ? /^ZA_L_.*_[LR]$/ : null;
    return { m, t: t ? Object.keys(D.geo).filter(k => t.test(k)) : [] }; }
  show(b, L = false) {
    const D = this.D, { m, t } = this.parts(b, L); this.b = b; this.L = L; this.box.clear(); this.nb = null;
    const bb = new THREE.Box3(); for (const k of [...m, ...t]) bb.union(D.geo[k].boundingBox); const c = bb.getCenter(V()); let R = 0; const v = V(), all = [];
    for (const k of [...m, ...t]) { const P = D.geo[k].attributes.position, st = Math.max(1, Math.floor(P.count / 4000)); for (let i = 0; i < P.count; i += st) { v.fromBufferAttribute(P, i).sub(c); R = Math.max(R, v.length()); all.push(v.x, v.y, v.z); } }
    this.c = c; this.k = 1 / R; this.box.scale.setScalar(this.k); this.box.position.copy(c).multiplyScalar(-this.k);
    for (const k of [...m, ...t]) { const o = new THREE.Mesh(D.geo[k], t.includes(k) ? this.tooth : this.mat); o.userData.k = k; this.box.add(o); } this.pan = { x: 0, y: 0 }; this.fo = { x: 0, y: 0 }; this.foc = false;
    this.hull = []; for (let i = 0, st = 3 * Math.max(1, Math.floor(all.length / 1800)); i < all.length; i += st) this.hull.push(V(all[i], all[i + 1], all[i + 2]).multiplyScalar(this.k));
    /* lunghezza vera e asse maggiore, su molte direzioni */
    let best = 0; this.axis = V(0, 1, 0); for (let i = 0; i < 400; i++) { const y = i / 400, a = i * 2.39996, r = Math.sqrt(1 - y * y), d = [r * Math.cos(a), y, r * Math.sin(a)]; let lo = 1e9, hi = -1e9; for (let j = 0; j < all.length; j += 9) { const q = all[j] * d[0] + all[j + 1] * d[1] + all[j + 2] * d[2]; if (q < lo) lo = q; if (q > hi) hi = q; } if (hi - lo > best) { best = hi - lo; this.axis.set(...d); } }
    this.len = best; this.uni.uA.value = 0; this.hot = -1; this.dot.visible = false; this.pts = []; this.goal = null; this.zoom = 1; this.piv.quaternion.identity(); this.names([]);
  }
  /* solo il nome di un punto della scheda: [italiano, inglese] */
  label(b, ref) { const [r, lab] = ref.split('='); if (lab) return lab.split('|'); const D = this.D, f = D.feats.find(f => b.m.includes(f.f) && f.it === r) || D.rig.SL.find(f => b.m.includes(f.fma) && f.n === r); return [f.it || f.n, f.en ? f.en[0].toUpperCase() + f.en.slice(1) : f.n]; }
  /* un punto della scheda → posizione e normale nello spazio della scena (osso non ruotato) */
  point(ref) {
    const D = this.D, { m } = this.parts(this.b, this.L), [r, lab] = ref.split('='), S = this.L ? -1 : 1; let p = null, vx = null, name = lab ? lab.split('|') : null;
    const near = (q, keys) => { let bd = 1e9, bp = null, bk; const v = V(); for (const k of keys) { const P = D.geo[k].attributes.position; for (let i = 0; i < P.count; i++) { const d = v.fromBufferAttribute(P, i).distanceToSquared(q); if (d < bd) { bd = d; bp = v.clone(); bk = k; } } } return { p: bp, d: Math.sqrt(bd) }; };
    if (r[0] === '!') { const [x, y, z] = r.slice(1).split(',').map(Number); p = near(V(x * S, y, z), m).p; }
    else if (r[0] === '>') { /* «>vista,a,b»: il primo punto della superficie che si vede da quella vista, a frazioni a (da sinistra) e b (dall'alto) del riquadro dell'osso */
      let [vw, a, bb2] = r.slice(1).split(','); a = +a; if (S < 0) { if (vw === 'left' || vw === 'right') vw = vw === 'left' ? 'right' : 'left'; a = 1 - a; }
      const bb = new THREE.Box3(); m.forEach(k => bb.union(D.geo[k].boundingBox)); const { d, u, w } = AX[vw], R = V(...u), W = V(...w), dd = V(...d), at = (ax, f) => { const i = ax.x ? 'x' : ax.y ? 'y' : 'z', g = ax[i] > 0 ? f : 1 - f; return [i, bb.min[i] + (bb.max[i] - bb.min[i]) * g]; }, o = bb.getCenter(V()).addScaledVector(dd, 1);
      for (const [i, x] of [at(R, a), at(W, 1 - bb2)]) o[i] = x; const rc = new THREE.Raycaster(o, dd.clone().negate()), hit = rc.intersectObjects(m.map(k => new THREE.Mesh(D.geo[k], this.mat)), false)[0]; if (!hit) throw new Error(this.b.id + ' nessuna superficie in ' + r); p = hit.point.clone();
      /* il vertice della faccia colpita: sulle ossa sottili il più vicino potrebbe stare dall'altra parte */ const P = hit.object.geometry.attributes.position; vx = [hit.face.a, hit.face.b, hit.face.c].map(i => V().fromBufferAttribute(P, i)).sort((a, b) => a.distanceTo(p) - b.distanceTo(p))[0]; }
    else if (r[0] === '@') { let [k, d] = r.slice(1).includes(':') ? r.slice(1).split(':') : [null, r.slice(1)]; const keys = k ? [this.L ? D.left(k) : k] : m;
      if (d[0] === '~') { const f = d.slice(1).split(',').map(Number), bb = D.geo[keys[0]].boundingBox; p = near(V(bb.min.x + (bb.max.x - bb.min.x) * f[0], bb.min.y + (bb.max.y - bb.min.y) * f[1], bb.min.z + (bb.max.z - bb.min.z) * f[2]), keys).p; }
      else { const [x, y, z] = d.split(',').map(Number), u = V(x * S, y, z), v = V(); let hi = -1e9; for (const q of keys) { const P = D.geo[q].attributes.position; for (let i = 0; i < P.count; i++) { const e = v.fromBufferAttribute(P, i).dot(u); if (e > hi) { hi = e; p = v.clone(); } } } } }
    else { const f = D.feats.find(f => this.b.m.includes(f.f) && f.it === r) || D.rig.SL.find(f => this.b.m.includes(f.fma) && f.n === r); if (!f) throw new Error('punto ' + r);
      if (!name) name = [f.it || f.n, f.en ? f.en[0].toUpperCase() + f.en.slice(1) : f.n]; const q = V(f.p[0] * S, f.p[1], f.p[2]), n = near(q, m); this.off = n.d; p = n.p; }
    /* normale media attorno al punto */
    const n = V(), v = V(), w = V(), rr = .09 / this.k, n0 = V(); let e0 = 1e9; for (const k of m) { const P = D.geo[k].attributes.position; for (let i = 0; i < P.count; i++) { const e = v.fromBufferAttribute(P, i).distanceToSquared(vx || p); if (e < e0) { e0 = e; n0.fromBufferAttribute(D.geo[k].attributes.normal, i); } } }
    /* sulle lamine sottili contano solo i vertici della stessa faccia */ for (const k of m) { const G = D.geo[k], P = G.attributes.position, N = G.attributes.normal; for (let i = 0; i < P.count; i++) if (v.fromBufferAttribute(P, i).distanceTo(p) < rr && w.fromBufferAttribute(N, i).dot(n0) > 0) n.add(w); }
    const local = p.clone().sub(this.c).multiplyScalar(this.k); if (n.lengthSq() < 1e-6) n.copy(local); n.normalize(); const nv = n.clone(); if (n.dot(local) > 0) n.addScaledVector(local.clone().normalize(), .35).normalize();
    return { w: p, p: local, n, nv, t: name, vx: vx || p, m: {} };
  }
  names(pts, many = false) { this.tagged = false; this.pts = pts; this.many = many; this.oc = 0; this.lbs.classList.toggle('many', many); this.lbs.querySelectorAll('b').forEach(e => e.remove()); this.svg.innerHTML = ''; for (const p of pts) { p.e = document.createElement('b'); p.e.textContent = p.lab; this.lbs.append(p.e); p.l = document.createElementNS('http://www.w3.org/2000/svg', 'line'); p.l.setAttribute('stroke', '#ffffffb0'); p.l.setAttribute('stroke-width', many ? '1.1' : '1.6'); p.d = null; this.svg.append(p.l); } }
  light(i, face = true) { this.hot = i; const p = this.pts[i]; this.pts.forEach((q, j) => { q.e.classList.toggle('hot', j === i); q.e.classList.toggle('dim', i >= 0 && j !== i); });
    if (!p) { this.want = 0; this.dot.visible = false; this.ring(null); return; } const z = this.zone(p), U = this.uni; U.uQ.value.forEach((q, j) => q.copy(z.q[Math.min(j, z.q.length - 1)])); U.uR.value = z.r; U.uD.value.copy(p.nv); U.uF.value = z.f; U.uA.value = 0; this.want = 1; this.t1 = performance.now(); this.dot.position.copy(p.p).addScaledVector(p.n, .012); this.dot.visible = true; this.ring(p); /* mentre la persona trascina, la voce accende la parte ma non le strappa di mano la vista */ if (face && !this.held) { this.goal = this.best(p, z).clone(); this.foc = true; this.home = true; } }
  /* cerchio che si allarga due o tre volte sul punto, per attirare l'occhio */
  ring(p) { if (this.rg) this.rg.remove(); this.rg = null; if (!p || matchMedia('(prefers-reduced-motion:reduce)').matches) return; const e = this.rg = document.createElement('i'); e.className = 'ring'; this.lbs.append(e); setTimeout(() => { e.remove(); if (this.rg === e) this.rg = null; }, 3600); }
  /* la zona da accendere attorno a un punto. I dati danno solo il punto: qui si stima una grandezza sensata dal tipo di parte e dallo spessore dell'osso lì.
     Linee, creste, margini e corpi seguono una spezzata: scritta a mano in zones.js, o cercata lungo l'osso. q punti e r raggio in metri, f 1 = solo la faccia da cui guarda il punto */
  zone(p) {
    if (p.m.z) return p.m.z; const b = this.b, D = this.D, { m } = this.parts(b, this.L), N = p.t[0], A = this.axis, k = this.k, v = V(), long = b.ty === 'long' && !/^rib/.test(b.id), pos = m.map(x => D.geo[x].attributes), hand = (typeof ZONES === 'undefined' ? {} : ZONES)[b.id + '|' + N], f = /^(facc|foss|solc|cavit|squama|area|impressione|grande ala:|piatto|incisura (troc|rad|uln|fib))/i.test(N) ? 1 : 0;
    /* sezione dell'osso all'altezza a sull'asse maggiore: centro e raggio */
    const cut = (a, h) => { const c = V(); let n = 0, R = 0; const l = []; for (const g of pos) for (let i = 0; i < g.position.count; i++) { v.fromBufferAttribute(g.position, i).sub(this.c); if (Math.abs(v.dot(A) - a) < h) { l.push(v.clone()); c.add(v); n++; } } if (!n) return null; c.multiplyScalar(1 / n); for (const q of l) R = Math.max(R, q.sub(c).addScaledVector(A, -q.dot(A)).length()); return { c: c.add(this.c), R }; };
    const a0 = v.copy(p.w).sub(this.c).dot(A), S = Math.min(.6, (cut(a0, .06 / k) || { R: .3 / k }).R * k), cl = (x, lo, hi) => Math.max(lo, Math.min(hi, x)) / k; let q = [p.w], r;
    if (hand) { const [rr, ...l] = hand, P = l.map(x => x === '.' ? p : this.point(x)); q = P.map(x => x.w); r = rr / k; if (P.length > 1) { p.m.n = V(); P.forEach(x => p.m.n.add(x.nv)); if (p.m.n.lengthSq() < .04) p.m.n = null; else p.m.n.normalize(); } }
    else if (/^corpo$/i.test(N) && long) { const C = [-.3, 0, .3].map(t => cut(t / k, .04 / k)).filter(Boolean); r = Math.min(.45 / k, Math.min(...C.map(c => c.R)) * 1.7); const e = Math.max(.06, .6 - r * k * .85); q = []; for (let i = -4; i <= 4; i++) { const c = cut(i / 4 * e / k, .04 / k); if (c) q.push(c.c); } p.m.in = 1; }
    else if (long && this.len * k > 1.6 && /^(margine|linea aspra|labbro|cresta interossea)/i.test(N)) { const side = s => { const o = []; let c = p.w; for (let i = 1; i <= 6; i++) { const a = a0 + s * i * .075 / k; if (Math.abs(a * k) > .74) break; let best = -1e9, w = null; for (const g of pos) for (let j = 0; j < g.position.count; j++) { v.fromBufferAttribute(g.position, j).sub(this.c); if (Math.abs(v.dot(A) - a) > .025 / k) continue; v.add(this.c); const e = v.clone().sub(c); e.addScaledVector(A, -e.dot(A)); const x = e.dot(p.nv) - .7 * e.length(); if (x > best) { best = x; w = v.clone(); } } if (!w) break; o.push(w); c = w; } return o; }; q = [...side(-1).reverse(), p.w, ...side(1)]; r = cl(S * .7, .05, .09); }
    else if (/^(for[oia]|canal|meato|apertura|iato|fessura|fovea|fossett|fossa (del|canina|cond)|lingula|incisura sopra|hiatus)/i.test(N)) r = cl(S * .42, .08, .15);
    else if (/^(facc|foss|squama|testa|piatto|condilo|acetabolo|cavit|ileo|ischio|pube|manubrio|ala|ali|lamina|ramo$|base|arco|grande ala|piccola ala|rocca|massa|corpo|troclea|parte|metà|estremità|eminenza par)/i.test(N)) r = cl(S * .85, .16, .36);
    else r = cl(S * .6, .11, .22);
    return p.m.z = { q, r, f }; }
  /* la rotazione da cui la parte si vede meglio: osso dritto, parte rivolta a chi guarda e non coperta dall'osso stesso */
  best(p, z) {
    if (p.m.q) return p.m.q; const nz = p.m.n || p.nv, X = V(1, 0, 0), Y = V(0, 1, 0), C = [], rc = new THREE.Raycaster(), ms = this.box.children.filter(m => m.isMesh).map(m => new THREE.Mesh(m.geometry, this.mat)), k = this.k, sm = z.q.length > 2 && !p.m.in ? [0, .33, .67, 1].map(t => z.q[Math.round(t * (z.q.length - 1))]) : [];
    for (const pt of [0, .35, -.35, .7, -.7, 1.1, -1.1]) for (let i = 0; i < 24; i++) { const q = new THREE.Quaternion().setFromAxisAngle(X, pt).multiply(new THREE.Quaternion().setFromAxisAngle(Y, i * Math.PI / 12)), d = V(0, 0, 1).applyQuaternion(q.clone().invert()), s = nz.dot(d); if (s > .12 && (!p.m.n || p.nv.dot(d) > -.2)) C.push({ q, d, s: Math.min(s, .92) - Math.abs(pt) * .16 }); }
    C.sort((a, b) => b.s - a.s); let top = null, nv = 0; const see = (w, n, d) => { const o = w.clone().addScaledVector(n, .014 / k), e = this.c.clone().addScaledVector(d, 4.4 / k).sub(o), l = e.length(); rc.set(o, e.divideScalar(l)); rc.far = l; return !rc.intersectObjects(ms, false).length; };
    for (const c of C.slice(0, 80)) { const m = see(p.w, p.nv, c.d); if (!m && !sm.length) continue; const g = sm.length ? sm.filter(w => see(w, c.d, c.d)).length / sm.length * (m ? 1 : .6) : 1; if (!m && g < .44) continue; const s = c.s + g * .8; if (!top || s > top.s) top = { q: c.q, s, ok: true }; if (g > .7 || ++nv > 9) break; }
    p.m.ok = !!top; return p.m.q = (top || C[0]).q; }
  view(v) { this.home = true; const d = { front: [0, 0, 1], back: [0, 0, -1], left: [1, 0, 0], right: [-1, 0, 0], top: [0, 1, 0], bottom: [0, -1, 0] }[v], n = V(...d), y = n.y ? n.y * Math.PI / 2 : 0; this.goal = new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), y).multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), n.y ? 0 : -Math.atan2(n.x, n.z))); }
  /* rotazione di partenza del gioco: mai con l'asse lungo puntato verso chi guarda */
  random(rnd = Math.random) { const q = this.piv.quaternion, a = V(); for (let i = 0; i < 200; i++) { const u = rnd(), v = rnd() * 6.2832, w = rnd() * 6.2832; q.set(Math.sqrt(1 - u) * Math.sin(v), Math.sqrt(1 - u) * Math.cos(v), Math.sqrt(u) * Math.sin(w), Math.sqrt(u) * Math.cos(w)); a.copy(this.axis).applyQuaternion(q); if (Math.abs(a.z) < .6) break; } this.goal = null; }
  turn(ax, ang) { if (this.lock) return; this.goal = null; this.piv.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(ax, ang)); this.onturn && this.onturn(Math.abs(deg(ang))); }
  drag(dx, dy) { const l = Math.hypot(dx, dy); if (l) this.turn(V(dy / l, dx / l, 0), l * .0085); }
  /* trascina = gira; tasto destro, tasto centrale o Maiusc = sposta; un clic fermo (meno di 5 punti di strada) = che parte è? */
  input() { const c = this.cv; let id = null, x, y, x0, y0, mv, pan, bt; c.addEventListener('pointerdown', e => { if (id !== null) return; id = e.pointerId; x = x0 = e.clientX; y = y0 = e.clientY; mv = false; bt = e.button; pan = bt > 0 || e.shiftKey; c.setPointerCapture(id); this.held = true; if (bt === 1) e.preventDefault(); });
    const up = e => { if (e.pointerId !== id) return; id = null; this.held = false; c.classList.remove('pan'); if (!mv && !pan && e.type === 'pointerup' && this.onpick) { const r = c.getBoundingClientRect(), X = e.clientX - r.left, Y = e.clientY - r.top; let h = null; /* sul filo dell'osso basta andarci vicino */ for (const [a, b] of [[0, 0], [0, -4], [4, 0], [0, 4], [-4, 0], [3, -3], [3, 3], [-3, 3], [-3, -3]]) if ((h = this.pick(X + a, Y + b))) break; this.onpick(h); } };
    c.addEventListener('pointermove', e => { if (e.pointerId !== id) return; if (!mv && Math.hypot(e.clientX - x0, e.clientY - y0) < 5) return; if (!mv) { mv = true; c.classList.toggle('pan', pan); this.hand(); } if (pan) this.shift(e.clientX - x, e.clientY - y); else this.drag(e.clientX - x, e.clientY - y); x = e.clientX; y = e.clientY; }); c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up); c.addEventListener('contextmenu', e => e.preventDefault());
    c.addEventListener('wheel', e => { e.preventDefault(); this.zoomBy(Math.exp(-e.deltaY * .0012)); }, { passive: false }); }
  hand() { this.onhand && this.onhand(); }
  zoomBy(f) { this.zoom = Math.max(.6, Math.min(4, this.zoom * f)); }
  /* lo spostamento automatico sulla parte accesa diventa spostamento della persona: la vista non salta */
  keep() { if (this.foc || this.fo.x || this.fo.y) { this.pan.x -= this.fo.x; this.pan.y -= this.fo.y; this.fo = { x: 0, y: 0 }; } this.foc = false; this.home = false; }
  get half() { const f = this.cam.fov * Math.PI / 360; return Math.tan(f) * 1.12 / Math.sin(Math.min(f, Math.atan(Math.tan(f) * this.cam.aspect))) / this.zoom; }
  /* sposta l'osso di dx, dy punti dello schermo */
  shift(dx, dy) { this.keep(); const u = 2 * this.half / this.h; this.pan.x += dx * u; this.pan.y -= dy * u; this.limit(); }
  /* il centro del riquadro resta sull'osso, o a mezzo riquadro dal suo centro: l'osso non si perde mai */
  limit() { const p = this.pan; if (!p.x && !p.y) return; const H = this.half, q = this.piv.quaternion, v = V(), lo = [1e9, 1e9], hi = [-1e9, -1e9]; for (const w of this.hull) { v.copy(w).applyQuaternion(q); lo[0] = Math.min(lo[0], v.x); hi[0] = Math.max(hi[0], v.x); lo[1] = Math.min(lo[1], v.y); hi[1] = Math.max(hi[1], v.y); }
    const g = [H * this.cam.aspect * .55, H * .55]; p.x = Math.max(-Math.max(hi[0], g[0]), Math.min(Math.max(-lo[0], g[0]), p.x)); p.y = Math.max(-Math.max(hi[1], g[1]), Math.min(Math.max(-lo[1], g[1]), p.y)); }
  reset(turn = true) { this.zoom = 1; this.pan = { x: 0, y: 0 }; this.foc = false; if (turn) this.view('front'); }
  /* che cosa c'è sotto quel punto dello schermo: w e n nel sistema dell'osso, k la mesh, side = osso vicino in trasparenza */
  pick(x, y) { this.piv.updateMatrixWorld(true); this.cam.updateMatrixWorld(); const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2(x / this.w * 2 - 1, 1 - y / this.h * 2), this.cam); let h = rc.intersectObjects(this.box.children.filter(m => m.isMesh), false)[0], side = false; if (!h && this.nb) { h = rc.intersectObjects(this.nb.children, false)[0]; side = true; } if (!h) return null;
    const d = rc.ray.direction.clone().applyQuaternion(this.piv.quaternion.clone().invert()), n = h.face.normal.clone(); if (n.dot(d) > 0) n.negate(); return { w: this.box.worldToLocal(h.point.clone()), n, k: h.object.userData.k, side }; }
  /* la parte che contiene il punto w. { p, m, sure } oppure { near: [parti] }: se il punto sta sul bordo o fra due parti non si finge di sapere */
  whose(P, w, n) { const k = this.k, C = [], v = V(), a = V(), b = V(); for (const p of P) { if (/dentro l'osso/.test(p.t[0])) continue; if (this.b.id === 'ethmoid' && p.t[0] === 'Lamina perpendicolare' && Math.abs(w.x - p.w.x) > .003) continue; /* è sottile e sta in mezzo: di lato ci sono i cornetti */ /* di un foro grande si accende l'orlo, ma l'orlo è fatto di altre parti: vale solo il punto controllato */ const hole = /^(foro (magno|vertebrale)|canale (vertebrale|sacrale)|forame (otturatorio|vertebrale))/i.test(p.t[0]), z = hole ? { q: [p.w], r: .1 / k, f: 0 } : this.zone(p), inn = /intern|estern|cerebr|cerebell/i.test(p.t[0]), hand = !!(typeof ZONES !== 'undefined' && ZONES[this.b.id + '|' + p.t[0]]), any = p.m.in || /^(margine|process|angolo|corpo|testa|collo|apice|base|acromion|ramo|manubrio|olecrano|malleolo|estremit|pube|ischio|ileo|corn|uncino|lingula)/i.test(p.t[0]);
      for (const s of this.b.pair ? [1] : [1, -1]) { v.copy(w); v.x *= s; const c = n.x * s * p.nv.x + n.y * p.nv.y + n.z * p.nv.z; if (c < (z.f || inn ? .1 : any ? -2 : -.3)) continue; let d = 1e9; for (let i = 0; i < z.q.length; i++) { a.copy(z.q[i]); b.copy(z.q[Math.min(i + 1, z.q.length - 1)]).sub(a); const t = b.lengthSq() < 1e-12 ? 0 : Math.max(0, Math.min(1, v.clone().sub(a).dot(b) / b.lengthSq())); d = Math.min(d, a.addScaledVector(b, t).distanceTo(v)); }
        /* vicinissimo al punto controllato di una parte vince quella parte */ const o = Math.max(0, 1 - v.distanceTo(p.w) * k / .06) * .7, e = d / z.r * (1 - o); C.push({ p, m: s < 0, e, g: (d - z.r) * k, s: e + .8 * Math.min(.5, z.r * k) - o, hand, edge: !hand && !p.m.in && z.q.length > 1 }); } }
    const I = C.filter(c => c.e < (c.hand ? .75 : c.p.m.in ? .85 : c.edge ? .4 : .65)).sort((a, b) => a.s - b.s), one = l => l.filter((c, i) => l.findIndex(x => x.p === c.p) === i); const t = one(I);
    if (t[0] && (t[0].e < .3 || !t[1] || t[1].s - t[0].s > .07)) return { p: t[0].p, m: t[0].m, sure: true };
    if (t[0]) return { near: t.slice(0, 2).map(c => c.p) }; const N = one(C.filter(c => c.g < .1 && !c.p.m.in).sort((a, b) => a.g - b.g)); return { near: N.slice(0, 1).map(c => c.p) }; }
  /* etichetta sul punto cliccato, con la zona della parte accesa (dal lato giusto) e senza girare l'osso */
  tag(lab, h, r, warn) { this.keep(); this.goal = null; const p = h.w.clone().sub(this.c).multiplyScalar(this.k), z = r && r.sure ? this.zone(r.p) : null, F = v => r.m ? V(-v.x, v.y, v.z) : v.clone(), nv = z ? F(r.p.nv) : h.n; this.names([{ w: h.w, p, n: h.n, nv, vx: h.w, t: ['·', '·'], lab, m: { z: z ? { q: z.q.map(F), r: z.r, f: z.f } : { q: [h.w], r: .05 / this.k, f: 0 }, in: r && r.p && r.p.m.in } }], true); this.tagged = true; this.light(0, false); if (warn) this.pts[0].e.classList.add('near'); }
  neighbours(on) { if (this.nb) { this.box.remove(this.nb); this.nb = null; } if (!on || !this.b) return; this.nb = new THREE.Group(); const { m, t } = this.parts(this.b, this.L), s = new Set([...m, ...t]); for (const k of m) for (const n of this.D.rig.ADJ[k] || []) if (!s.has(n) && this.D.geo[n]) { s.add(n); this.nb.add(new THREE.Mesh(this.D.geo[n], this.ghost)); } this.box.add(this.nb); }
  tick(dt) {
    if (!this.b) return; const u = this.uni.uA, still = this.held || this.hot >= 0 || this.goal || this.many;
    if (this.goal && this.held) { /* la vista aspetta che la mano lasci */ } else if (this.goal) { const q = this.piv.quaternion; q.slerp(this.goal, 1 - Math.exp(-dt * 4.5)); if (q.angleTo(this.goal) < .01) { q.copy(this.goal); this.goal = null; } } else if (this.auto && !still) this.piv.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), dt * .35));
    const T = (performance.now() - (this.t1 || 0)) / 1000, W = this.want ? 1 + (T < 3.3 ? .55 * Math.sin(T * 5.7) * (1 - T / 3.3) : 0) : 0; u.value += (W - u.value) * Math.min(1, dt * 9);
    const f = this.cam.fov * Math.PI / 360, dist = 1.12 / Math.sin(Math.min(f, Math.atan(Math.tan(f) * this.cam.aspect))) / this.zoom, ph = this.foc && this.hot >= 0 && this.zoom > 1.3 ? this.dot.position.clone().applyQuaternion(this.piv.quaternion).multiplyScalar(.7) : V(); if (!this.held) { const e = Math.min(1, dt * 7), F = this.fo, P = this.pan; if (this.foc) { F.x += (ph.x - F.x) * e; F.y += (ph.y - F.y) * e; } if (this.home) { P.x -= P.x * e; P.y -= P.y * e; if (Math.hypot(P.x, P.y) < .002) { P.x = P.y = 0; this.home = false; } } } this.limit(); { /* la parte accesa non resta mai dietro il piccolo scheletro in basso a sinistra: l'osso si sposta a destra */ const h = this.tagged ? null : this.pts[this.hot], x = h && h.x != null ? h.x - (this.sh || 0) : 1e9, to = h && this.foc && !this.mini.hidden && h.y > this.h - 350 && x < 200 ? Math.min(230, 200 - x) : 0; this.sh = (this.sh || 0) + (to - (this.sh || 0)) * Math.min(1, dt * 6); }
    this.cam.position.set(this.fo.x - this.pan.x - (this.sh || 0) * 2 * dist * Math.tan(f) / this.h, this.fo.y - this.pan.y, dist); this.r.render(this.s, this.cam); this.labels();
  }
  /* con tutti i nomi accesi si vedono solo le parti rivolte a chi guarda e non coperte: due o tre controlli per fotogramma */
  get Ray() { return THREE.Raycaster; }
  covered() { const n = this.pts.length, rc = this.rc || (this.rc = new THREE.Raycaster()), o = this.box.children.filter(m => m.isMesh), q = this.piv.quaternion; for (let j = 0; j < Math.min(3, n); j++) { const p = this.pts[this.oc++ % n]; if (p.front === false) continue; const a = p.p.clone().addScaledVector(p.nv, .012).applyQuaternion(q), d = this.cam.position.clone().sub(a), l = d.length(); rc.set(a, d.divideScalar(l)); rc.far = l; p.cov = rc.intersectObjects(o, false).length > 0; } }
  labels() { if (!this.pts.length) return; const bar = document.querySelector('#bar'), top = (bar ? bar.offsetHeight : 0) + 16, W = this.w, H = this.h, v = V(), many = this.many, q = this.piv.quaternion; this.piv.updateMatrixWorld(); if (many) this.covered(); let lo = W, hi = 0; const col = { L: [], R: [] };
    this.pts.forEach((p, i) => { v.copy(p.nv).applyQuaternion(q); const fz = v.z; v.copy(p.p).applyQuaternion(q); const near = v.z > -.25; p.front = p.front ? fz > .02 : fz > .14; v.project(this.cam); p.x = (v.x + 1) / 2 * W; p.y = (1 - v.y) / 2 * H;
      const show = i === this.hot || this.shown && (!many || this.hot < 0 && p.front && !p.cov); p.e.style.display = p.l.style.display = show ? '' : 'none'; if (!show) return; if (!p.w0) p.w0 = p.e.offsetWidth; p.R = p.R == null ? p.x > W / 2 : p.R ? p.x > W / 2 - 14 : p.x > W / 2 + 14; p.op = i === this.hot ? (fz > -.05 ? 1 : .35) : many || near ? 1 : .35; if (i === this.hot && this.rg) this.rg.style.transform = `translate(${p.x}px,${p.y}px)`; lo = Math.min(lo, p.x); hi = Math.max(hi, p.x); col[p.R ? 'R' : 'L'].push(p); });
    const h = many ? 27 : 32, bot = H - 74, cap = Math.max(4, Math.floor((bot - top) / h) + 1); for (const [a, b] of [['L', 'R'], ['R', 'L']]) while (col[a].length > cap && col[b].length < cap) { col[a].sort((p, r) => (p.x - r.x) * (a === 'L' ? 1 : -1)); const p = col[a].pop(); p.R = !p.R; col[b].push(p); }
    for (const s of ['L', 'R']) { const bot = H - (s === 'R' ? 104 : 74), c = col[s].sort((a, b) => a.y - b.y), R = s === 'R', st = Math.min(h, (bot - top) / Math.max(1, c.length - 1)); let y = top; c.forEach(p => { p.ly = y = Math.max(y, Math.min(bot, p.y - (many ? 13 : 30))); y += st; }); y = bot; for (let i = c.length - 1; i >= 0; i--) { c[i].ly = Math.min(c[i].ly, y); y = c[i].ly - st; }
      for (const p of c) { const out = this.hot >= 0 ? Math.max(60, Math.min(150, this.uni.uR.value * this.k * H * .42 * this.zoom + 26)) : many ? 46 : 60, x0 = many ? (R ? hi : lo) : p.x, mini = !this.mini.hidden && p.ly > H - 362, lm = mini ? 152 : 12; let x = R ? Math.min(W - p.w0 - 12, x0 + out) : Math.max(lm, x0 - out - p.w0);
        if (this.hot >= 0) x = this.free(p, x, R, top, bot, lm); p.e.style.transform = `translate(${x}px,${p.ly}px)`; const l = p.l; l.setAttribute('x1', p.x); l.setAttribute('y1', p.y); const on = this.hot >= 0 && p.x > x && p.x < x + p.w0; l.setAttribute('x2', on ? p.x : R ? x : x + p.w0); l.setAttribute('y2', on ? p.ly + (p.y > p.ly ? 24 : 2) : p.ly + 13); l.style.opacity = p.op; } } }
  /* l'etichetta della parte accesa sta fuori dalla zona colorata: di lato se c'è posto, se no sopra o sotto */
  free(p, x, R, top, bot, lm) { const z = p.m.z; if (!z) return x; const v = V(), q = this.piv.quaternion, W = this.w, H = this.h, r = Math.min(95, z.r * this.k * H * .22 * this.zoom) + 12; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const w of z.q) { v.copy(w).sub(this.c).multiplyScalar(this.k).applyQuaternion(q).project(this.cam); const a = (v.x + 1) / 2 * W, b = (1 - v.y) / 2 * H; x0 = Math.min(x0, a); x1 = Math.max(x1, a); y0 = Math.min(y0, b); y1 = Math.max(y1, b); } x0 -= r; x1 += r; y0 -= r; y1 += r;
    const g = 26; if (R && x1 + g + p.w0 < W - 12) x = x1 + g; else if (!R && x0 - g - p.w0 > lm) x = x0 - g - p.w0; else { p.ly = y0 - 40 > top ? y0 - 40 : Math.min(bot, y1 + 14); x = Math.max(p.ly > H - 362 ? lm : 12, Math.min(W - p.w0 - 12, p.x - p.w0 / 2 + (R ? 40 : -40))); }
    if (x + p.w0 > W - 190) p.ly = Math.min(p.ly, H - 140); return x; }
  /* piccolo scheletro: si ridisegna solo quando cambia osso */
  miniInit() { const c = this.mini.querySelector('canvas'); this.mr = new THREE.WebGLRenderer({ canvas: c, antialias: true, alpha: true }); this.mr.setPixelRatio(2); this.mr.setSize(132, 300, false); this.ms = new THREE.Scene(); this.ms.add(new THREE.HemisphereLight(0xffffff, 0x445566, 2.4)); this.md = new THREE.MeshLambertMaterial({ color: 0x6d7f8b }); this.mh = new THREE.MeshBasicMaterial({ color: 0xffc83d, depthTest: false }); this.mm = {}; const bb = new THREE.Box3();
    for (const k in this.D.geo) { const m = this.mm[k] = new THREE.Mesh(this.D.geo[k], this.md); this.ms.add(m); bb.union(this.D.geo[k].boundingBox); } const ce = bb.getCenter(V()), h = (bb.max.y - bb.min.y) / 2 * 1.08; this.mc = ce; this.mhh = h; this.mcam = new THREE.OrthographicCamera(-h * 132 / 300, h * 132 / 300, h, -h, .01, 10); }
  miniShow(txt) { const { m } = this.parts(this.b, this.L), back = ['occipital', 'parietal', 'scapula', 'sacrum', 'coccyx', 'calcaneus', 'rib12', 'atlas', 'axis', 'cervical', 'c7', 'thoracic', 'lumbar'].includes(this.b.id); for (const k in this.mm) { const on = m.includes(k); this.mm[k].material = on ? this.mh : this.md; this.mm[k].renderOrder = on ? 2 : 0; }
    const z = back ? -3 : 3; this.mcam.position.set(this.mc.x, this.mc.y, this.mc.z + z); this.mcam.lookAt(this.mc); this.mini.hidden = false; this.mr.render(this.ms, this.mcam); const v = this.c.clone().project(this.mcam), e = this.mini.querySelector('i'), r = Math.max(20, this.len / (2 * this.mhh) * 300 + 10); e.style.left = (v.x + 1) * 66 + 'px'; e.style.top = (1 - v.y) * 150 + 'px'; e.style.width = e.style.height = r + 'px'; this.mini.querySelector('small').textContent = txt[back ? 1 : 0]; this.miniBack = back; }
}

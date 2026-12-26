/* La scena: un osso solo, ingrandito fino a riempire il riquadro, più il piccolo scheletro che mostra dove sta. */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z);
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
    this.uni = { uP: { value: V() }, uR: { value: .14 }, uA: { value: 0 } };
    this.mat = this.boneMat(0xe8dcc2); this.tooth = new THREE.MeshPhysicalMaterial({ color: 0xf3efe4, roughness: .3, clearcoat: .6, vertexColors: true });
    this.ghost = new THREE.MeshStandardMaterial({ color: 0x8fb4c8, transparent: true, opacity: .2, depthWrite: false, roughness: .9 });
    this.spin = 0; this.goal = null; this.pts = []; this.hot = -1; this.shown = false; this.onturn = null; this.lock = false; this.auto = false;
    this.dot = new THREE.Mesh(new THREE.SphereGeometry(.022, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffd23d })); this.dot.visible = false; this.piv.add(this.dot);
    this.input(); new ResizeObserver(() => this.size()).observe(cv.parentElement); this.size(); this.miniInit();
    let t0 = performance.now(); const loop = t => { const dt = Math.min(.05, (t - t0) / 1000); t0 = t; this.tick(dt); requestAnimationFrame(loop); }; requestAnimationFrame(loop);
  }
  boneMat(color) { const m = new THREE.MeshPhysicalMaterial({ color, roughness: .58, clearcoat: .12, clearcoatRoughness: .55, sheen: .25, sheenColor: 0xfff1dc, vertexColors: true, side: THREE.DoubleSide }), u = this.uni;
    m.onBeforeCompile = s => { Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=position;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;uniform vec3 uP;uniform float uR,uA;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nfloat gl=uA*(1.-smoothstep(uR*.35,uR,distance(vO,uP)));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.55,.1),gl*.85);totalEmissiveRadiance+=vec3(.55,.24,.02)*gl;'); }; return m; }
  size() { const e = this.cv.parentElement, w = e.clientWidth || 2, h = e.clientHeight || 2; this.w = w; this.h = h; this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }
  /* denti insieme al loro osso */
  parts(b, L) { const D = this.D, m = b.m.map(x => L ? D.left(x) : x), t = b.id === 'maxilla' ? new RegExp('^ZA_U_.*_' + (L ? 'L' : 'R') + '$') : b.id === 'mandible' ? /^ZA_L_.*_[LR]$/ : null;
    return { m, t: t ? Object.keys(D.geo).filter(k => t.test(k)) : [] }; }
  show(b, L = false) {
    const D = this.D, { m, t } = this.parts(b, L); this.b = b; this.L = L; this.box.clear(); this.nb = null;
    const bb = new THREE.Box3(); for (const k of [...m, ...t]) bb.union(D.geo[k].boundingBox); const c = bb.getCenter(V()); let R = 0; const v = V(), all = [];
    for (const k of [...m, ...t]) { const P = D.geo[k].attributes.position, st = Math.max(1, Math.floor(P.count / 4000)); for (let i = 0; i < P.count; i += st) { v.fromBufferAttribute(P, i).sub(c); R = Math.max(R, v.length()); all.push(v.x, v.y, v.z); } }
    this.c = c; this.k = 1 / R; this.box.scale.setScalar(this.k); this.box.position.copy(c).multiplyScalar(-this.k);
    for (const k of m) this.box.add(new THREE.Mesh(D.geo[k], this.mat)); for (const k of t) this.box.add(new THREE.Mesh(D.geo[k], this.tooth));
    /* lunghezza vera e asse maggiore, su molte direzioni */
    let best = 0; this.axis = V(0, 1, 0); for (let i = 0; i < 400; i++) { const y = i / 400, a = i * 2.39996, r = Math.sqrt(1 - y * y), d = [r * Math.cos(a), y, r * Math.sin(a)]; let lo = 1e9, hi = -1e9; for (let j = 0; j < all.length; j += 9) { const q = all[j] * d[0] + all[j + 1] * d[1] + all[j + 2] * d[2]; if (q < lo) lo = q; if (q > hi) hi = q; } if (hi - lo > best) { best = hi - lo; this.axis.set(...d); } }
    this.len = best; this.uni.uA.value = 0; this.hot = -1; this.dot.visible = false; this.pts = []; this.goal = null; this.zoom = 1; this.piv.quaternion.identity(); this.names([]);
  }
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
    return { w: p, p: local, n, nv, t: name, vx: vx || p };
  }
  names(pts, many = false) { this.pts = pts; this.many = many; this.oc = 0; this.lbs.classList.toggle('many', many); this.lbs.querySelectorAll('b').forEach(e => e.remove()); this.svg.innerHTML = ''; for (const p of pts) { p.e = document.createElement('b'); p.e.textContent = p.lab; this.lbs.append(p.e); p.l = document.createElementNS('http://www.w3.org/2000/svg', 'line'); p.l.setAttribute('stroke', '#ffffffb0'); p.l.setAttribute('stroke-width', many ? '1.1' : '1.6'); p.d = null; this.svg.append(p.l); } }
  light(i, face = true) { this.hot = i; const p = this.pts[i]; this.pts.forEach((q, j) => { q.e.classList.toggle('hot', j === i); q.e.classList.toggle('dim', i >= 0 && j !== i); });
    if (!p) { this.want = 0; this.dot.visible = false; return; } this.uni.uP.value.copy(p.w); this.uni.uR.value = .17 / this.k; this.uni.uA.value = 0; this.want = 1; this.dot.position.copy(p.p).addScaledVector(p.n, .012); this.dot.visible = true; if (face) this.face(p.n); }
  /* gira l'osso perché la direzione n guardi verso chi osserva, tenendolo dritto; tre quarti, per non perdere la forma */
  face(n) { const yaw = -Math.atan2(n.x, n.z), h = Math.hypot(n.x, n.z), pit = Math.max(-1.15, Math.min(1.15, Math.atan2(n.y, h))) * .85; this.goal = new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), pit).multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), h < .12 ? .4 : yaw + (yaw > 0 ? -.22 : .22))); }
  view(v) { const d = { front: [0, 0, 1], back: [0, 0, -1], left: [1, 0, 0], right: [-1, 0, 0], top: [0, 1, 0], bottom: [0, -1, 0] }[v], n = V(...d), y = n.y ? n.y * Math.PI / 2 : 0; this.goal = new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), y).multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), n.y ? 0 : -Math.atan2(n.x, n.z))); }
  /* rotazione di partenza del gioco: mai con l'asse lungo puntato verso chi guarda */
  random(rnd = Math.random) { const q = this.piv.quaternion, a = V(); for (let i = 0; i < 200; i++) { const u = rnd(), v = rnd() * 6.2832, w = rnd() * 6.2832; q.set(Math.sqrt(1 - u) * Math.sin(v), Math.sqrt(1 - u) * Math.cos(v), Math.sqrt(u) * Math.sin(w), Math.sqrt(u) * Math.cos(w)); a.copy(this.axis).applyQuaternion(q); if (Math.abs(a.z) < .6) break; } this.goal = null; }
  turn(ax, ang) { if (this.lock) return; this.goal = null; this.piv.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(ax, ang)); this.onturn && this.onturn(Math.abs(deg(ang))); }
  drag(dx, dy) { const l = Math.hypot(dx, dy); if (l) this.turn(V(dy / l, dx / l, 0), l * .0085); }
  input() { const c = this.cv; let id = null, x, y; c.addEventListener('pointerdown', e => { id = e.pointerId; x = e.clientX; y = e.clientY; c.setPointerCapture(id); this.held = true; }); const up = () => { id = null; this.held = false; };
    c.addEventListener('pointermove', e => { if (e.pointerId !== id) return; this.drag(e.clientX - x, e.clientY - y); x = e.clientX; y = e.clientY; }); c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
    c.addEventListener('wheel', e => { e.preventDefault(); this.zoom = Math.max(.6, Math.min(4, this.zoom * Math.exp(-e.deltaY * .0012))); }, { passive: false }); }
  neighbours(on) { if (this.nb) { this.box.remove(this.nb); this.nb = null; } if (!on || !this.b) return; this.nb = new THREE.Group(); const { m, t } = this.parts(this.b, this.L), s = new Set([...m, ...t]); for (const k of m) for (const n of this.D.rig.ADJ[k] || []) if (!s.has(n) && this.D.geo[n]) { s.add(n); this.nb.add(new THREE.Mesh(this.D.geo[n], this.ghost)); } this.box.add(this.nb); }
  tick(dt) {
    if (!this.b) return; const u = this.uni.uA, still = this.held || this.hot >= 0 || this.goal || this.many;
    if (this.goal) { const q = this.piv.quaternion; q.slerp(this.goal, 1 - Math.exp(-dt * 4.5)); if (q.angleTo(this.goal) < .01) { q.copy(this.goal); this.goal = null; } } else if (this.auto && !still) this.piv.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), dt * .35));
    u.value += ((this.want || 0) - u.value) * Math.min(1, dt * 5);
    const f = this.cam.fov * Math.PI / 360, dist = 1.12 / Math.sin(Math.min(f, Math.atan(Math.tan(f) * this.cam.aspect))) / this.zoom, ph = this.hot >= 0 && this.zoom > 1.3 ? this.dot.position.clone().applyQuaternion(this.piv.quaternion) : V(); this.cam.position.set(ph.x * .7, ph.y * .7, dist); this.r.render(this.s, this.cam); this.labels();
  }
  /* con tutti i nomi accesi si vedono solo le parti rivolte a chi guarda e non coperte: due o tre controlli per fotogramma */
  get Ray() { return THREE.Raycaster; }
  covered() { const n = this.pts.length, rc = this.rc || (this.rc = new THREE.Raycaster()), o = this.box.children.filter(m => m.isMesh), q = this.piv.quaternion; for (let j = 0; j < Math.min(3, n); j++) { const p = this.pts[this.oc++ % n]; if (p.front === false) continue; const a = p.p.clone().addScaledVector(p.nv, .012).applyQuaternion(q), d = this.cam.position.clone().sub(a), l = d.length(); rc.set(a, d.divideScalar(l)); rc.far = l; p.cov = rc.intersectObjects(o, false).length > 0; } }
  labels() { if (!this.pts.length) return; const bar = document.querySelector('#bar'), top = (bar ? bar.offsetHeight : 0) + 16, W = this.w, H = this.h, v = V(), many = this.many, q = this.piv.quaternion; this.piv.updateMatrixWorld(); if (many) this.covered(); let lo = W, hi = 0; const col = { L: [], R: [] };
    this.pts.forEach((p, i) => { v.copy(p.nv).applyQuaternion(q); const fz = v.z; v.copy(p.p).applyQuaternion(q); const near = v.z > -.25; p.front = p.front ? fz > .02 : fz > .14; v.project(this.cam); p.x = (v.x + 1) / 2 * W; p.y = (1 - v.y) / 2 * H;
      const show = i === this.hot || this.shown && (!many || this.hot < 0 && p.front && !p.cov); p.e.style.display = p.l.style.display = show ? '' : 'none'; if (!show) return; if (!p.w0) p.w0 = p.e.offsetWidth; p.R = p.R == null ? p.x > W / 2 : p.R ? p.x > W / 2 - 14 : p.x > W / 2 + 14; p.op = many || near ? 1 : .35; lo = Math.min(lo, p.x); hi = Math.max(hi, p.x); col[p.R ? 'R' : 'L'].push(p); });
    const h = many ? 27 : 32, bot = H - (many ? 68 : 38), cap = Math.max(4, Math.floor((bot - top) / h) + 1); for (const [a, b] of [['L', 'R'], ['R', 'L']]) while (col[a].length > cap && col[b].length < cap) { col[a].sort((p, r) => (p.x - r.x) * (a === 'L' ? 1 : -1)); const p = col[a].pop(); p.R = !p.R; col[b].push(p); }
    for (const s of ['L', 'R']) { const c = col[s].sort((a, b) => a.y - b.y), R = s === 'R', st = Math.min(h, (bot - top) / Math.max(1, c.length - 1)); let y = top; c.forEach(p => { p.ly = y = Math.max(y, Math.min(bot, p.y - (many ? 13 : 30))); y += st; }); y = bot; for (let i = c.length - 1; i >= 0; i--) { c[i].ly = Math.min(c[i].ly, y); y = c[i].ly - st; }
      for (const p of c) { const out = many ? 46 : 60, x0 = many ? (R ? hi : lo) : p.x, mini = !this.mini.hidden && p.ly > H - 362, x = R ? Math.min(W - p.w0 - 12, x0 + out) : Math.max(mini ? 152 : 12, x0 - out - p.w0); p.e.style.transform = `translate(${x}px,${p.ly}px)`; const l = p.l; l.setAttribute('x1', p.x); l.setAttribute('y1', p.y); l.setAttribute('x2', R ? x : x + p.w0); l.setAttribute('y2', p.ly + 13); l.style.opacity = p.op; } } }
  /* piccolo scheletro: si ridisegna solo quando cambia osso */
  miniInit() { const c = this.mini.querySelector('canvas'); this.mr = new THREE.WebGLRenderer({ canvas: c, antialias: true, alpha: true }); this.mr.setPixelRatio(2); this.mr.setSize(132, 300, false); this.ms = new THREE.Scene(); this.ms.add(new THREE.HemisphereLight(0xffffff, 0x445566, 2.4)); this.md = new THREE.MeshLambertMaterial({ color: 0x6d7f8b }); this.mh = new THREE.MeshBasicMaterial({ color: 0xffc83d, depthTest: false }); this.mm = {}; const bb = new THREE.Box3();
    for (const k in this.D.geo) { const m = this.mm[k] = new THREE.Mesh(this.D.geo[k], this.md); this.ms.add(m); bb.union(this.D.geo[k].boundingBox); } const ce = bb.getCenter(V()), h = (bb.max.y - bb.min.y) / 2 * 1.08; this.mc = ce; this.mhh = h; this.mcam = new THREE.OrthographicCamera(-h * 132 / 300, h * 132 / 300, h, -h, .01, 10); }
  miniShow(txt) { const { m } = this.parts(this.b, this.L), back = ['occipital', 'parietal', 'scapula', 'sacrum', 'coccyx', 'calcaneus', 'rib12', 'atlas', 'axis', 'cervical', 'c7', 'thoracic', 'lumbar'].includes(this.b.id); for (const k in this.mm) { const on = m.includes(k); this.mm[k].material = on ? this.mh : this.md; this.mm[k].renderOrder = on ? 2 : 0; }
    const z = back ? -3 : 3; this.mcam.position.set(this.mc.x, this.mc.y, this.mc.z + z); this.mcam.lookAt(this.mc); this.mini.hidden = false; this.mr.render(this.ms, this.mcam); const v = this.c.clone().project(this.mcam), e = this.mini.querySelector('i'), r = Math.max(20, this.len / (2 * this.mhh) * 300 + 10); e.style.left = (v.x + 1) * 66 + 'px'; e.style.top = (1 - v.y) * 150 + 'px'; e.style.width = e.style.height = r + 'px'; this.mini.querySelector('small').textContent = txt[back ? 1 : 0]; this.miniBack = back; }
}

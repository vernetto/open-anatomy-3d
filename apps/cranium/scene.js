/* Scena 3D del cranio: ossa vere (skull.bin/skull.json), calotta che si solleva, sezioni, esploso, trasparenza,
   punti di repere, suture, fosse colorate, nervi e vasi. Espone window.SK (usato da index.html, dalle lezioni e dai test).
   Lo usa anche apps/foramina (Il film dei fori) con: SK_BASE = cartella del modello, api.matHook/matKey = aggiunte ai materiali delle ossa,
   api.onframe = animazioni proprie a ogni fotogramma, api.holeAt = punti scavati da ignorare nei raggi, st.smooth = ossa che sfumano.
   Sistema di riferimento del modello: mm, x destra negativa, y davanti negativa, z in alto. */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { computeBoundsTree, disposeBoundsTree, acceleratedRaycast } from 'three-mesh-bvh';
THREE.BufferGeometry.prototype.computeBoundsTree = computeBoundsTree; THREE.BufferGeometry.prototype.disposeBoundsTree = disposeBoundsTree; THREE.Mesh.prototype.raycast = acceleratedRaycast;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z), v3 = a => new THREE.Vector3(a[0], a[1], a[2]);
const X0 = -.7, CEN = [X0, -92, 1540];
const VAULT = ['FMA52734', 'FMA52788', 'FMA52789', 'FMA52735', 'FMA52738', 'FMA52739', 'FMA52736'];   // ossa attraversate dal taglio della calotta
/* piano della calotta: z = 1565 davanti (y = -180), 1545 dietro (y = 0) */
const CUTN = V3(0, 20 / 180, 1).normalize(), cutPlane = up => new THREE.Plane().setFromNormalAndCoplanarPoint(CUTN.clone().multiplyScalar(up ? 1 : -1), V3(X0, 0, 1545));
const FAR = () => new THREE.Plane(V3(0, 0, 1), 1e6);
const COL = { frontal: '#e9d2a6', parietal: '#dfae8e', occipital: '#d99b83', temporal: '#8fb9c9', sphenoid: '#a9c583', ethmoid: '#e6c45f', nasal: '#c990a8', lacrimal: '#b590c9', zygomatic: '#93b6e0', maxilla: '#e6bf9a', palatine: '#7fc2ae', concha: '#c08fd0', vomer: '#8a9ae0', mandible: '#aeb9dd', hyoid: '#e08fa0', tooth: '#fbf6ea', ossicle: '#ffb347' };
const BONE = '#e8d9bd';
const TEETHL = 'TEETHL', TEETHU = 'TEETHU';

let fading = false, ready = false, J, renderer, scene, cam, ctl, host = null, raf = 0, dirty = true, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const parts = new Map();      // id → { id, bone, c, geo, base: Mesh, top: Mesh|null, mat, topMat, ex: Vector3 }
const G = {}; const shared = { cap: { value: new THREE.Color('#b5523f') }, reg: { value: V3(0, 0, 0) } };
const st = { cut: 0, sec: null, explode: 0, ghost: 1, natural: 0, hide: [], iso: null, reg: 0, sel: null, side: 0, dots: 0, labels: 0, tubes: null, vols: [], sut: [], bones: [], quiz: 0 };
const cur = { cut: 0, explode: 0, ghost: 1 };
const elo = document.createElement('div'); elo.className = 'sk-ov'; const cv = document.createElement('canvas'); cv.className = 'sk-cv'; cv.tabIndex = 0;

/* ---------- caricamento ---------- */
async function load(onp) {
  const BASE = window.SK_BASE || ''; J = await (await fetch(BASE + 'skull.json')).json(); const r = await fetch(BASE + 'skull.bin'); if (!r.ok) throw new Error('skull.bin ' + r.status); let buf;
  if (r.body && onp) { const rd = r.body.getReader(), ch = []; let n = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; ch.push(value); n += value.length; onp(n); } const u = new Uint8Array(n); let o = 0; for (const c of ch) { u.set(c, o); o += c.length; } buf = u.buffer; } else buf = await r.arrayBuffer();
  renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' }); renderer.localClippingEnabled = true; renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.12;
  scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(28, 1, 2, 4000); cam.up.set(0, 0, 1); cam.position.set(-300, -500, 1600);
  G.hemi = new THREE.HemisphereLight('#ffffff', '#8d8794', 1.55); G.key = new THREE.DirectionalLight('#fff4e4', 2.3); G.fill = new THREE.DirectionalLight('#bcd2ff', .55); scene.add(G.hemi, G.key, G.fill, G.key.target, G.fill.target);
  ctl = new OrbitControls(cam, cv); ctl.target.set(...CEN); ctl.enableDamping = false; ctl.minDistance = 30; ctl.maxDistance = 1500; ctl.addEventListener('change', () => { dirty = true; kick(); }); ctl.addEventListener('start', () => { tween = null; });
  const cenV = v3(CEN);
  for (const p of J.parts) {
    const q = new Uint16Array(buf, p.off, p.v * 3), ix = new Uint16Array(buf, p.off + p.v * 6, p.f * 3), ao = new Uint8Array(buf, p.off + p.v * 6 + p.f * 6, p.v), rg = new Uint8Array(buf, p.off + p.v * 7 + p.f * 6, p.v);
    const pos = new Float32Array(p.v * 3), w = new Float32Array(p.v * 3); for (let i = 0; i < p.v; i++) { for (let a = 0; a < 3; a++) pos[3 * i + a] = J.min[a] + q[3 * i + a] * J.scale[a]; if (rg[i]) w[3 * i + rg[i] - 1] = 1; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setIndex(new THREE.BufferAttribute(new Uint16Array(ix), 1)); g.computeVertexNormals(); g.setAttribute('ao', new THREE.BufferAttribute(new Uint8Array(ao), 1, true)); g.setAttribute('reg', new THREE.BufferAttribute(w, 3)); g.computeBoundingBox(); g.computeBoundingSphere(); g.computeBoundsTree();
    const c = v3(p.c), grp = p.bone === 'tooth' ? (p.id.includes('_L_') && p.id.startsWith('ZA_L_') ? TEETHL : TEETHU) : p.id;
    const ex = exOf(p, c, cenV), mat = mkMat(p.bone), base = new THREE.Mesh(g, mat); base.userData.id = p.id; scene.add(base);
    const o = { id: p.id, grp, bone: p.bone, c, geo: g, base, mat, ex, top: null, topMat: null };
    mat.clippingPlanes = [FAR(), FAR()];
    if (VAULT.includes(p.id)) { o.topMat = mkMat(p.bone); o.topMat.clippingPlanes = [FAR(), FAR()]; o.top = new THREE.Mesh(g, o.topMat); o.top.userData.id = p.id; o.top.visible = false; scene.add(o.top); }
    parts.set(p.id, o);
  }
  G.mark = new THREE.Group(); G.tube = new THREE.Group(); G.vol = new THREE.Group(); G.sut = new THREE.Group(); scene.add(G.mark, G.tube, G.vol, G.sut);
  bindPointer(); ready = true;
}
/* spostamento nell'esploso: ossa allontanate dal centro, con piccole correzioni perché non si coprano */
function exOf(p, c, o) {
  const s = c.x < X0 ? -1 : 1, B = { frontal: [0, -45, 28], parietal: [s * 42, 8, 50], occipital: [0, 58, -14], temporal: [s * 62, 6, -4], sphenoid: [0, 0, -2], ethmoid: [0, -48, 0], nasal: [s * 10, -92, 14], lacrimal: [s * 26, -78, 14], zygomatic: [s * 62, -52, -6], maxilla: [s * 30, -72, -24], palatine: [s * 13, -34, -44], concha: [s * 9, -92, -10], vomer: [0, -46, -30], mandible: [0, -52, -62], hyoid: [0, -40, -74], ossicle: [s * 62, 6, -4] };
  if (p.bone === 'tooth') return p.id.startsWith('ZA_L_') ? V3(0, -52, -62) : V3(s * 30, -72, -24);
  return V3(...B[p.bone]);
}
function mkMat(b) {
  const m = new THREE.MeshStandardMaterial({ color: COL[b] || BONE, roughness: .78, metalness: 0, side: THREE.DoubleSide }); m.userData.bone = b; m.userData.hi = { value: 0 }; if (api.matKey) m.customProgramCacheKey = () => api.matKey(b);
  m.onBeforeCompile = sh => { sh.uniforms.uCap = shared.cap; sh.uniforms.uReg = shared.reg; sh.uniforms.uHi = m.userData.hi;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float ao; attribute vec3 reg; varying float vAo; varying vec3 vReg;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAo = ao; vReg = reg;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vAo; varying vec3 vReg; uniform vec3 uCap; uniform vec3 uReg; uniform float uHi;')
      .replace('#include <color_fragment>', `#include <color_fragment>
        { vec3 w = vReg * uReg; float k = clamp(w.x + w.y + w.z, 0., 1.); vec3 c = (w.x * vec3(.96,.55,.22) + w.y * vec3(.25,.68,.92) + w.z * vec3(.62,.42,.9)) / max(.001, w.x + w.y + w.z); diffuseColor.rgb = mix(diffuseColor.rgb, c, .85 * smoothstep(.35, .65, k)); }
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1., .42, .03), uHi * .82); diffuseColor.rgb *= mix(.16, 1., pow(vAo, 1.25));`)
      .replace('#include <opaque_fragment>', '#include <opaque_fragment>\nif (!gl_FrontFacing) gl_FragColor = vec4(uCap, gl_FragColor.a);'); api.matHook && api.matHook(sh, m, b); };
  return m;
}

/* ---------- stato → scena ---------- */
const isHidden = o => (st.iso && !st.iso.includes(o.id) && !st.iso.includes(o.grp)) || st.hide.includes(o.id) || st.hide.includes(o.grp) || st.hide.includes(o.bone) || (o.bone === 'ossicle' && !(st.bones.includes(o.id) || (st.iso && st.iso.includes(o.id)) || (st.sec && st.sec.oss)));
function applyState() {
  const cutOn = cur.cut > .001, up = cur.cut * 95, only = st.cut === 2; fading = false;
  for (const o of parts.values()) {
    let hid = isHidden(o); const sel = st.bones.includes(o.id) || (st.bones.includes('TEETH') && o.bone === 'tooth'), ghosted = (cur.ghost < .995 && !(st.keep || []).includes(o.id) && !sel) || (st.bones.length && !sel && st.dim);
    let op = ghosted ? Math.min(cur.ghost, st.dim && st.bones.length && !sel ? .28 : 1) : 1;
    if (st.smooth) { const g = hid ? 0 : op; if (o.v == null) o.v = g; if (Math.abs(o.v - g) > .01) { o.v = reduce || st.instant ? g : o.v + (g - o.v) * .14; fading = true; } else o.v = g; op = o.v; hid = o.v < .012; }
    const off = o.ex.clone().multiplyScalar(cur.explode); o.off = off;
    for (const [mesh, mat, top] of [[o.base, o.mat, false], [o.top, o.topMat, true]]) { if (!mesh) continue;
      mesh.visible = !hid && (top ? cutOn && !(st.cut === 1 && cur.cut > .98 && st.away) : !(only && cur.cut > .5)); mesh.position.copy(off); if (top) mesh.position.z += st.cut === 2 ? 0 : up;
      const pl = mat.clippingPlanes; if (cutOn && VAULT.includes(o.id)) { pl[0].copy(cutPlane(top)); if (top) pl[0].translate(V3(0, 0, st.cut === 2 ? 0 : up)); pl[0].translate(off); } else pl[0].copy(FAR());
      if (st.sec) { const n = V3(...st.sec.n); pl[1].setFromNormalAndCoplanarPoint(n, V3(...st.sec.p)); } else pl[1].copy(FAR());
      mat.color.set(o.bone === 'tooth' ? COL.tooth : st.natural ? BONE : COL[o.bone]); mat.userData.hi.value = sel ? 1 : 0;
      const tr = op < .995; if (mat.transparent !== tr) { mat.transparent = tr; mat.needsUpdate = true; } mat.opacity = op; mat.depthWrite = !tr; mat.side = tr ? THREE.FrontSide : THREE.DoubleSide; mesh.renderOrder = tr ? 2 : 0; }
    if (only && !VAULT.includes(o.id)) o.base.visible = false;
  }
  shared.reg.value.set(st.reg === 1 || st.reg === 9 ? 1 : 0, st.reg === 2 || st.reg === 9 ? 1 : 0, st.reg === 3 || st.reg === 9 ? 1 : 0);
  dirty = true;
}
const offOf = id => { const o = parts.get(id); return o && o.off ? o.off : V3(0, 0, 0); };
/* posizione attuale di un punto di repere (segue esploso e calotta sollevata) */
function lmPos(id, side = 0) { const l = J.lm[id]; if (!l) return null; const i = Math.min(side, l.p.length - 1), p = v3(l.p[i]).add(offOf(l.k[i])); if (st.cut === 1 && cur.cut > .001 && VAULT.includes(l.k[i]) && cutPlane(true).distanceToPoint(v3(l.p[i])) > 0) p.z += cur.cut * 95; return p; }
const lmHidden = (id, side = 0) => { const l = J.lm[id], i = Math.min(side, l.p.length - 1), o = parts.get(l.k[i]), above = VAULT.includes(l.k[i]) && cutPlane(true).distanceToPoint(v3(l.p[i])) > 0; return (isHidden(o) && (l.t !== 'air' || st.iso)) || (st.cut === 1 && cur.cut > .5 && above && st.away) || (st.cut === 2 && !above); };

/* ---------- oggetti di evidenza ---------- */
function clear(g) { for (const c of [...g.children]) { g.remove(c); c.geometry && c.geometry.dispose(); c.material && c.material.dispose(); } }
function tube(pts, r, col, { through = true, parent = G.tube, smooth = true } = {}) {
  const cu = new THREE.CatmullRomCurve3(pts.map(p => p.isVector3 ? p : v3(p)), false, 'centripetal'), g = new THREE.TubeGeometry(cu, Math.max(12, Math.round(cu.getLength() / 1.2)), r, 8, false);
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: col, roughness: .45, emissive: col, emissiveIntensity: .25 })); m.renderOrder = 1; parent.add(m);
  if (through) { const h = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: .38, depthTest: true, depthFunc: THREE.GreaterDepth, depthWrite: false })); h.renderOrder = 5; parent.add(h); }
  return cu;
}
/* un'apertura con ciò che la attraversa: fascio di tubi paralleli lungo l'asse dell'apertura */
function axisPath(id, side) { const l = J.lm[id], i = Math.min(side, l.p.length - 1), off = offOf(l.k[i]);
  if (l.path && l.path[i]) return l.path[i].map(p => v3(p).add(off)); const p = v3(l.p[i]), n = AXIS[id] ? v3(AXIS[id]).normalize() : v3(l.n[i]); if (AXIS[id] && i === 1) n.x *= -1; return [p.clone().addScaledVector(n, 13), p.clone().addScaledVector(n, 5), p.clone(), p.clone().addScaledVector(n, -6), p.clone().addScaledVector(n, -11)].map(x => x.add(off)); }
/* asse dell'apertura dove la normale della superficie non basta (verso da cui si entra) */
const AXIS = { opticCanal: [.38, .9, .22], iam: [.86, .5, -.05], carotidCanal: [0, .15, -1], hypoglossal: [-.75, -.55, -.5], mandibularForamen: [.55, .5, .75], mentalForamen: [-.6, -.7, .25], infraorbital: [0, -.95, -.35], infraorbitalGroove: [0, .95, .25], stylomastoid: [-.15, -.2, -1], incisive: [0, 0, -1], eam: [-1, .1, 0], greaterPalatine: [0, -.1, -1], lesserPalatine: [0, .1, -1], pterygoidCanal: [.1, 1, .1], nasolacrimal: [0, .1, 1], cribriform: [0, 0, 1], foramenCecum: [0, .3, 1], condylarCanal: [0, .5, -.8], petrotympanic: [.2, -.3, -1], greaterPetrosal: [.6, -.5, .5], antEthmoidal: [-1, 0, .1], postEthmoidal: [-1, 0, .1], zygomaticotemporal: [.2, 1, 0], vestibularAq: [.5, .85, .1] };
function drawPass(id, side, items) { // items: [{type}]
  const pts = axisPath(id, side), l = J.lm[id], r = l.r ? l.r[Math.min(side, l.r.length - 1)] : 1.6, d = pts[pts.length - 1].clone().sub(pts[0]).normalize(), a = V3(0, 0, 1).cross(d); if (a.length() < .2) a.set(1, 0, 0); a.normalize(); const b = d.clone().cross(a), n = items.length, tr = Math.max(.42, Math.min(1.5, r * .8 / Math.max(1.4, Math.sqrt(n) * 1.25)));
  items.forEach((it, i) => { const an = i / n * 6.283 + .5, ro = n === 1 ? 0 : Math.max(.75, Math.min(r * .62, 6)); const o = a.clone().multiplyScalar(Math.cos(an) * ro).add(b.clone().multiplyScalar(Math.sin(an) * ro)); tube(pts.map(p => p.clone().add(o)), it.big ? tr * 1.6 : tr, it.col); });
}
function drawTubes() { clear(G.tube); const T = st.tubes; if (!T) return;
  if (T.pass) for (const side of sidesOf(T.pass)) drawPass(T.pass, side, T.items);
  for (const w of T.paths || []) for (const side of w.both ? [0, 1] : [st.side]) tube(w.pts.map(p => V3(side ? 2 * X0 - p[0] : p[0], p[1], p[2])), w.r || .9, w.col); }
const sidesOf = id => J.lm[id].p.length > 1 ? [st.side] : [0];
function drawExtras() {
  clear(G.sut); clear(G.vol);
  for (const k of st.sut) { const L = J.sut[k]; if (L) tube(L.map(p => v3(p)), st.sut.length > 6 ? .75 : .95, st.sutCol && st.sutCol[k] || '#ff3b30', { parent: G.sut, through: false }); }
  for (const id of st.vols) { const l = J.lm[id]; l.p.forEach((p, i) => { const r = l.rad || [2.6, 2.6, 2.6], g = new THREE.SphereGeometry(1, 28, 18), m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: '#59c8ff', transparent: true, opacity: .55, roughness: .3, emissive: '#2aa0ff', emissiveIntensity: .5, depthTest: l.t !== 'vol', depthWrite: false })); m.scale.set(...r); m.position.copy(v3(p)).add(offOf(l.k[i])); m.renderOrder = 6; G.vol.add(m); }); }
}

/* ---------- camera ---------- */
let tween = null;
const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const fitK = () => { const a = cam.aspect; return a < 1 ? Math.min(2.2, 1 / a * .98) : 1; };
function camTo(target, dir, dist, ms = 1100) {
  const d = v3(dir).normalize(), T = target.isVector3 ? target.clone() : v3(target), D = dist * fitK(); if (reduce || st.instant) ms = 0;
  const p0 = cam.position.clone().sub(ctl.target), r0 = p0.length(), d0 = p0.clone().normalize(), t0 = ctl.target.clone(); let ang = d0.angleTo(d), ax = d0.clone().cross(d); if (ax.length() < 1e-4) ax.set(0, 0, 1); ax.normalize();
  // passaggio per azimut ed elevazione: la camera gira attorno all'asse verticale senza capovolgersi
  const az = v => Math.atan2(v.y, v.x), el = v => Math.asin(Math.max(-1, Math.min(1, v.z))); let a0 = az(d0), a1 = az(d), da = a1 - a0; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI; const e0 = el(d0), e1 = el(d);
  const set = k => { const e = e0 + (e1 - e0) * k, a = a0 + da * k, r = r0 + (D - r0) * k; ctl.target.lerpVectors(t0, T, k); cam.position.copy(ctl.target).add(V3(Math.cos(e) * Math.cos(a) * r, Math.cos(e) * Math.sin(a) * r, Math.sin(e) * r)); cam.lookAt(ctl.target); ctl.update(); };
  if (!ms) { tween = null; set(1); dirty = true; kick(); return; } tween = { t: performance.now(), ms, set }; kick();
}
function frame(now) {
  raf = 0; let more = false; const ms = reduce || st.instant ? 0 : 1;
  if (tween) { const k = Math.min(1, (now - tween.t) / tween.ms); const tw = tween; tw.set(ease(k)); if (k >= 1 && tween === tw) tween = null; else more = true; dirty = true; }
  let ch = false; for (const k of ['cut', 'explode', 'ghost']) { const g = k === 'cut' ? (st.cut ? 1 : 0) : st[k]; if (Math.abs(cur[k] - g) > .002) { cur[k] = ms ? cur[k] + (g - cur[k]) * .16 : g; if (Math.abs(cur[k] - g) <= .002) cur[k] = g; ch = true; more = more || cur[k] !== g; } }
  if (fading) ch = true;
  if (ch) { applyState(); if (fading) more = true; if (st.vols.length) drawExtras(); }
  if (api.onframe && host && api.onframe(now)) { more = true; dirty = true; }
  if (dirty && host) { size(); G.key.position.copy(cam.position).add(V3(0, 0, 1).applyQuaternion(cam.quaternion)).add(V3(-90, 130, 0).applyQuaternion(cam.quaternion)); G.key.target.position.copy(ctl.target); G.fill.position.copy(cam.position).add(V3(220, -80, 0).applyQuaternion(cam.quaternion)); G.fill.target.position.copy(ctl.target); G.hemi.position.copy(V3(0, 1, .35).applyQuaternion(cam.quaternion)); renderer.render(scene, cam); overlay(); dirty = false; visT = 1; }
  if (more) kick(); else if (visT) { visT = 0; clearTimeout(visTimer); visTimer = setTimeout(() => { if (st.dots) { computeVis(); overlay(); } api.onsettle && api.onsettle(); }, 140); }
}
let visT = 0, visTimer = 0; const visSet = new Set();
const kick = () => { if (!raf && host) raf = requestAnimationFrame(frame); };
function size() { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; if (cv.width !== Math.round(w * renderer.getPixelRatio()) || cv.height !== Math.round(h * renderer.getPixelRatio())) { renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); } }

/* ---------- raggi, visibilità, clic ---------- */
const rc = new THREE.Raycaster(); rc.firstHitOnly = false;
function meshes() { const L = []; for (const o of parts.values()) { if (o.base.visible) L.push(o.base); if (o.top && o.top.visible) L.push(o.top); } return L; }
function cast(origin, dir, far = Infinity) { rc.set(origin, dir); rc.far = far; for (const h of rc.intersectObjects(meshes(), false)) { const m = h.object.material; if (m.transparent && m.opacity < .5) continue; if (api.holeAt && api.holeAt(h.point, h.object)) continue; if (m.clippingPlanes.every(p => p.distanceToPoint(h.point) >= -1e-4)) return h; } return null; }
/* il punto di repere si vede dalla camera? (tolleranza 2,5 mm; le aperture e gli spazi vuoti contano come visibili se niente li copre) */
function visible(id, side = 0, tol = 2.5) { const l = J.lm[id]; if (!l || lmHidden(id, side)) return false; const p = lmPos(id, side), d = p.clone().sub(cam.position), L = d.length(); if (st.sec) { const pl = new THREE.Plane().setFromNormalAndCoplanarPoint(V3(...st.sec.n), V3(...st.sec.p)); if (pl.distanceToPoint(p) < -2) return false; }
  const h = cast(cam.position.clone(), d.normalize(), L); return !h || h.distance > L - (l.t === 'vol' ? 14 : l.t === 'air' ? 6 : tol); }
function occl(id, side = 0) { const p = lmPos(id, side), d = p.clone().sub(cam.position), L = d.length(), h = cast(cam.position.clone(), d.normalize(), L); return h ? +(L - h.distance).toFixed(1) : 0; }
function computeVis() { visSet.clear(); for (const id of st.dotIds || Object.keys(J.lm)) J.lm[id].p.forEach((_, i) => { const q = proj(lmPos(id, i)); if (q.z < 1 && q.x > 0 && q.x < 1 && q.y > 0 && q.y < 1 && visible(id, i)) visSet.add(id + '|' + i); }); }
const proj = p => { const q = p.clone().project(cam); return { x: (q.x + 1) / 2, y: (1 - q.y) / 2, z: q.z }; };
function rayAt(x, y) { const r = cv.getBoundingClientRect(); rc.setFromCamera(new THREE.Vector2((x - r.left) / r.width * 2 - 1, 1 - (y - r.top) / r.height * 2), cam); return { o: rc.ray.origin.clone(), d: rc.ray.direction.clone() }; }
/* quale struttura è sotto il puntatore: tra le visibili, quella con il punto più vicino al raggio, entro il suo raggio di tolleranza */
function pick(x, y) { const { o, d } = rayAt(x, y), h = cast(o, d); return { o, d, h, bone: h ? h.object.userData.id : null, point: h ? h.point.clone() : null }; }
/* distanza in mm fra il clic e una struttura: punto, linea di sutura, osso o fossa */
function clickDist(k, S) {
  if (S.kind === 'bone') return k.bone && (S.bones.includes(k.bone) || (S.bones.includes('TEETH') && parts.get(k.bone).bone === 'tooth')) ? 0 : 99;
  if (S.kind === 'reg') { if (!k.h) return 99; const g = k.h.object.geometry.getAttribute('reg'), f = k.h.face; let m = 0; for (const i of [f.a, f.b, f.c]) m += g.array[3 * i + S.reg - 1]; return m >= 1.5 ? 0 : 99; }
  if (S.kind === 'sut') { if (!k.point) return 99; let b = 99; for (const l of S.lines) for (const p of J.sut[l]) { const q = v3(p); if (st.cut === 1 && cutPlane(true).distanceToPoint(q) > 0) q.z += cur.cut * 95; b = Math.min(b, q.distanceTo(k.point)); } return b; }
  let b = 99; J.lm[S.id].p.forEach((_, i) => { if (lmHidden(S.id, i)) return; const p = lmPos(S.id, i), t = p.clone().sub(k.o).dot(k.d); const dr = k.o.clone().addScaledVector(k.d, t).distanceTo(p); if (k.h && t > k.h.distance + 9) return; b = Math.min(b, k.point ? Math.min(dr, k.point.distanceTo(p)) : dr); }); return b;
}
let down = null;
function bindPointer() {
  cv.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY, t: performance.now() }; }); cv.addEventListener('pointerup', e => { if (!down) return; const m = Math.hypot(e.clientX - down.x, e.clientY - down.y); down = null; if (m < 7 && api.onpick) { api.onpick(pick(e.clientX, e.clientY), e); } });
  cv.addEventListener('keydown', e => { const k = e.key, s = .14; let u = 1; const off = cam.position.clone().sub(ctl.target), r = off.length(); let a = Math.atan2(off.y, off.x), el = Math.asin(off.z / r), R = r; if (k === 'ArrowLeft') a -= s; else if (k === 'ArrowRight') a += s; else if (k === 'ArrowUp') el = Math.min(1.52, el + s); else if (k === 'ArrowDown') el = Math.max(-1.52, el - s); else if (k === '+' || k === '=') R *= .88; else if (k === '-') R /= .88; else u = 0;
    if (u) { e.preventDefault(); tween = null; R = Math.max(ctl.minDistance, Math.min(ctl.maxDistance, R)); cam.position.copy(ctl.target).add(V3(Math.cos(el) * Math.cos(a) * R, Math.cos(el) * Math.sin(a) * R, Math.sin(el) * R)); cam.lookAt(ctl.target); ctl.update(); dirty = true; kick(); } });
}

/* ---------- etichette in sovrimpressione ---------- */
function overlay() {
  const w = host.clientWidth, h = host.clientHeight; let s = '';
  const put = (p, cls, txt, extra = '') => { const q = proj(p); if (q.z >= 1 || q.x < -.05 || q.x > 1.05 || q.y < -.05 || q.y > 1.05) return; const x = q.x * w, y = q.y * h, left = q.x > .62; s += `<i class="${cls}" style="left:${x.toFixed(1)}px;top:${y.toFixed(1)}px" ${extra}></i>`; if (txt) s += `<b class="sk-lb ${left ? 'l' : ''}" style="${left ? `right:${(w - x + 15).toFixed(1)}px` : `left:${(x + 15).toFixed(1)}px`};top:${(y - 12).toFixed(1)}px;max-width:${Math.max(110, left ? x - 24 : w - x - 24).toFixed(0)}px">${txt}</b>`; };
  if (st.dots && !tween) for (const k of visSet) { const [id, i] = k.split('|'); if (st.sel && st.sel.id === id) continue; put(lmPos(id, +i), 'sk-dot' + (st.labels ? ' lb' : ''), st.labels ? st.name(id) : '', `data-dot="${id}"`); }
  for (const m of st.pins || []) put(m.p ? v3(m.p) : lmPos(m.id, m.side || 0), 'sk-pin' + (m.cls ? ' ' + m.cls : ''), m.t || '');
  if (st.sel) { const l = J.lm[st.sel.id]; if (l) l.p.forEach((_, i) => { if (l.p.length > 1 && i !== st.side && !st.bothSides) return; if (!lmHidden(st.sel.id, i)) put(lmPos(st.sel.id, i), 'sk-sel' + (st.sel.ind ? ' ind' : ''), st.sel.label || ''); }); else if (st.sel.at) put(st.sel.at.isVector3 ? st.sel.at : v3(st.sel.at), 'sk-none', st.sel.label || ''); }
  elo.innerHTML = s; elo.classList.toggle('arrow', !!st.quiz); if (st.labels || (st.pins || []).length > 1) spread(h);
}
/* nomi che si coprono: quelli dei nervi si spostano in verticale, quelli dei punti si nascondono (ingrandendo ricompaiono) */
function spread(h) {
  const done = [], L = [...elo.querySelectorAll('.sk-lb')].reverse(), R = L.map(e => [e.offsetLeft, e.offsetTop, e.offsetWidth, e.offsetHeight]);
  L.forEach((e, i) => { const [x, y, w, H] = R[i], dot = e.previousElementSibling.classList.contains('sk-dot'), free = d => y + d > 0 && y + d + H < h && !done.some(b => x < b[0] + b[2] && b[0] < x + w && y + d < b[1] + b[3] + 1 && b[1] < y + d + H + 1);
    const d = (dot ? [0] : [0, -20, 20, -40, 40, -60, 60, -80, 80]).find(free); if (d === undefined) { e.style.display = 'none'; return; } if (d) { e.style.top = y + d + 'px'; const o = e.previousElementSibling, a = o.offsetLeft, c = o.offsetTop, u = Math.max(x, Math.min(x + w, a)) - a, v = y + d + H / 2 - c, k = document.createElement('u'); k.style.cssText = `left:${a}px;top:${c}px;width:${Math.hypot(u, v).toFixed(1)}px;transform:rotate(${Math.atan2(v, u).toFixed(3)}rad)`; elo.prepend(k); } done.push([x, y + d, w, H]); });
}

/* ---------- interfaccia ---------- */
const api = window.SK = {
  THREE, st, cur, get J() { return J; }, get ready() { return ready; }, load, parts, onpick: null, onsettle: null, onframe: null, matHook: null, matKey: null, holeAt: null, X0, get scene() { return scene; }, get host() { return host; }, kick() { dirty = true; kick(); }, ratio(r) { if (r) { renderer.setPixelRatio(r); dirty = true; kick(); } return renderer.getPixelRatio(); }, overlay() { overlay(); },
  attach(el) { host = el; el.appendChild(cv); el.appendChild(elo); if (!api.ro) { api.ro = new ResizeObserver(() => { dirty = true; kick(); }); } else api.ro.disconnect(); api.ro.observe(el); size(); dirty = true; kick(); },
  detach() { host = null; },
  /* cambia stato: qualunque campo di st */
  set(o) { Object.assign(st, o); applyState(); if ('sut' in o || 'vols' in o || 'explode' in o) drawExtras(); if ('tubes' in o || 'side' in o) drawTubes(); if (st.dots && ('dots' in o || 'cut' in o || 'sec' in o || 'hide' in o || 'iso' in o)) { visSet.clear(); visT = 1; } dirty = true; kick(); },
  camTo, lmPos, visible, occl, computeVis, visSet, pick, clickDist, cast, proj,
  camDir() { return cam.position.clone().sub(ctl.target).normalize().toArray(); }, get cam() { return cam; }, get ctl() { return ctl; },
  zoom(k) { tween = null; const o = cam.position.clone().sub(ctl.target).multiplyScalar(k); cam.position.copy(ctl.target).add(o); ctl.update(); dirty = true; kick(); },
  busy: () => !!(tween || Math.abs(cur.cut - (st.cut ? 1 : 0)) > .002 || Math.abs(cur.explode - st.explode) > .002 || Math.abs(cur.ghost - st.ghost) > .002),
  flush() { const i = st.instant; st.instant = 1; if (tween) { const t = tween; tween = null; t.set(1); } dirty = true; if (raf) cancelAnimationFrame(raf); frame(performance.now()); frame(performance.now()); st.instant = i; },
  sutMid(k) { const L = J.sut[k]; return L[Math.floor(L.length / 2)]; }, refresh() { drawExtras(); drawTubes(); applyState(); kick(); }, setReduce(v) { reduce = v; }
};
window.dispatchEvent(new Event('sk-module'));

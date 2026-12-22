// Estrae dallo Scheletro (skeleton.glb, BodyParts3D/Z-Anatomy) le ossa di spalla e anca, le semplifica
// e le scrive in ../bones.bin (posizioni Uint16 quantizzate + indici Uint16) con l'indice ../bones.json.
// Uso: node apps/shoulder-hip/model/build_bones.mjs   (librerie in apps/procedures/tools/model, `npm ci` lì)
import { readParts } from '../../procedures/tools/model/glbparts.mjs';
import { MeshoptSimplifier } from '../../procedures/tools/model/node_modules/meshoptimizer/index.js';
import fs from 'fs';
const here = p => new URL(p, import.meta.url).pathname;
// id: [chiave, frazione di triangoli da tenere]
const P = {
  FMA13322: ['clavicle', 1], FMA13395: ['scapula', .6], FMA23130: ['humerus', .8], FMA23464: ['radius', .6], FMA23467: ['ulna', .6],
  FMA7486: ['manubrium', .5], FMA7487: ['sternum', .4], FMA7857: ['rib1', .5], FMA7882: ['rib2', .35], FMA7909: ['rib3', .35], FMA7957: ['rib4', .35], FMA8066: ['rib5', .35], FMA8175: ['rib6', .35],
  FMA9165: ['t1', .35], FMA9187: ['t2', .35], FMA9209: ['t3', .35], FMA9248: ['t4', .35], FMA9922: ['t5', .35], FMA9945: ['t6', .35],
  FMA16586: ['hipR', 1], FMA16587: ['hipL', 1], FMA16202: ['sacrum', .35], ZA_COCCYX: ['coccyx', .6], FMA13075: ['l4', .35], FMA13076: ['l5', .35],
  FMA24474: ['femurR', 1], FMA24475: ['femurL', .7], FMA24486: ['patellaR', 1], FMA24487: ['patellaL', 1], FMA24477: ['tibiaR', .7], FMA24478: ['tibiaL', .5], FMA24480: ['fibulaR', .6], FMA24481: ['fibulaL', .5]
};
await MeshoptSimplifier.ready;
const parts = await readParts(here('../../skeleton/skeleton.glb'), new Set(Object.keys(P)));
const mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
const out = [];
for (const [id, [key, keep]] of Object.entries(P)) {
  const o = parts.get(id); if (!o) throw new Error('manca ' + id);
  let pos = new Float32Array(o.pos), idx = new Uint32Array(o.idx);
  if (keep < 1) { const [r] = MeshoptSimplifier.simplify(idx, pos, 3, Math.floor(idx.length * keep / 3) * 3, 0.002, ['LockBorder']); idx = r; }
  // compatta i vertici usati
  const map = new Int32Array(pos.length / 3).fill(-1), np = []; const ni = new Uint16Array(idx.length);
  for (let i = 0; i < idx.length; i++) { const v = idx[i]; if (map[v] < 0) { map[v] = np.length / 3; np.push(pos[3 * v], pos[3 * v + 1], pos[3 * v + 2]); } ni[i] = map[v]; }
  if (np.length / 3 > 65535) throw new Error('troppi vertici ' + key);
  for (let i = 0; i < np.length; i += 3) for (let a = 0; a < 3; a++) { mn[a] = Math.min(mn[a], np[i + a]); mx[a] = Math.max(mx[a], np[i + a]); }
  out.push({ key, id, pos: np, idx: ni });
}
const lm = landmarks(Object.fromEntries(out.map(p => [p.key, p.pos])));
const sc = mx.map((v, a) => (v - mn[a]) / 65535);
const bufs = [], meta = { min: mn, scale: sc, lm, parts: [] }; let off = 0;
for (const p of out) {
  const q = new Uint16Array(p.pos.length); for (let i = 0; i < p.pos.length; i++) { const a = i % 3; q[i] = Math.round((p.pos[i] - mn[a]) / sc[a]); }
  const pad = (p.idx.length % 2) ? 1 : 0;
  meta.parts.push({ key: p.key, id: p.id, v: p.pos.length / 3, i: p.idx.length, off });
  bufs.push(Buffer.from(q.buffer), Buffer.from(p.idx.buffer)); off += q.byteLength + p.idx.byteLength;
  if (pad) { bufs.push(Buffer.alloc(2)); off += 2; }
  console.log(p.key, p.pos.length / 3, p.idx.length / 3);
}
fs.writeFileSync(here('../bones.bin'), Buffer.concat(bufs));
fs.writeFileSync(here('../bones.json'), JSON.stringify(meta));
console.log('bytes', off);

// ---------- punti di repere (lato destro: laterale = -x, anteriore = +z, alto = +y) ----------
function landmarks(B) {
  const rig = JSON.parse(fs.readFileSync(here('../../skeleton/rig.json'), 'utf8')).J;
  const V = (a, i) => [a[3 * i], a[3 * i + 1], a[3 * i + 2]], n = a => a.length / 3;
  const d = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
  const mean = L => { const m = [0, 0, 0]; L.forEach(p => { m[0] += p[0]; m[1] += p[1]; m[2] += p[2]; }); return m.map(v => v / Math.max(1, L.length)); };
  const sel = (a, f) => { const L = []; for (let i = 0; i < n(a); i++) { const p = V(a, i); if (f(p)) L.push(p); } return L; };
  const best = (L, f) => L.reduce((b, p) => f(p) > f(b) ? p : b, L[0]);
  const sub = (p, q) => p.map((v, i) => v - q[i]), nrm = p => { const l = Math.hypot(...p); return p.map(v => v / l); };
  const r3 = p => p.map(v => +v.toFixed(5));
  // centri delle teste: sfera ai minimi quadrati sui vertici della superficie articolare (il rig dello Scheletro è approssimato)
  function fit(L) { const A = Array.from({ length: 4 }, () => [0, 0, 0, 0, 0]);
    for (const p of L) { const r = [2 * p[0], 2 * p[1], 2 * p[2], 1], b = p[0] ** 2 + p[1] ** 2 + p[2] ** 2; for (let i = 0; i < 4; i++) { for (let j = 0; j < 4; j++) A[i][j] += r[i] * r[j]; A[i][4] += r[i] * b; } }
    for (let i = 0; i < 4; i++) { let m = i; for (let k = i + 1; k < 4; k++) if (Math.abs(A[k][i]) > Math.abs(A[m][i])) m = k; [A[i], A[m]] = [A[m], A[i]];
      for (let k = 0; k < 4; k++) if (k !== i) { const f = A[k][i] / A[i][i]; for (let j = i; j < 5; j++) A[k][j] -= f * A[i][j]; } }
    const x = A.map((r, i) => r[4] / r[i]), c = x.slice(0, 3); return { c, r: Math.sqrt(x[3] + c[0] ** 2 + c[1] ** 2 + c[2] ** 2) }; }
  function head(a, f0) { let L = sel(a, f0), s = fit(L); for (let it = 0; it < 6; it++) { L = sel(a, p => Math.abs(d(p, s.c) - s.r) < .0025); s = fit(L); } return s; }
  const hy = Math.max(...sel(B.humerus, () => true).map(p => p[1]));
  const hs = head(B.humerus, p => p[1] > hy - .03 && p[0] > -.17), fs1 = head(B.femurR, p => p[1] > .80 && p[0] > -.11), fs2 = head(B.femurL, p => p[1] > .80 && p[0] < .11);
  const S = hs.c, Sr = hs.r, H = fs1.c, Hr = fs1.r, K = rig.knee_right.p, E = rig.elbow_right.p;
  const sc = B.scapula, hu = B.humerus, fe = B.femurR, hb = B.hipR;
  // spalla
  const glenL = sel(sc, p => d(p, S) < Sr + .004), G = mean(glenL);
  const acrL = sel(sc, p => p[1] > S[1] + .008);
  const acromion = best(acrL, p => -p[0] + .3 * p[2]);
  const acrUnder = best(sel(sc, p => Math.hypot(p[0] - S[0] + .006, p[2] - S[2]) < .014 && p[1] > S[1]), p => -p[1]);
  const coracoid = best(sel(sc, () => true), p => p[2] + .3 * p[1]);
  const infAngle = best(sel(sc, () => true), p => -p[1]);
  const supAngle = best(sel(sc, p => p[0] > -.115), p => p[1]);
  const scC = mean(sel(sc, () => true));
  const medBorder = best(sel(sc, p => Math.abs(p[1] - (scC[1] + .01)) < .006), p => p[0]);
  const post = sel(sc, p => p[2] < scC[2] - .008), ant = sel(sc, p => p[2] > scC[2] + .004);
  const supraO = mean(post.filter(p => p[1] > S[1] + .002 && p[0] > S[0] + .03));
  const infraO = mean(post.filter(p => p[1] < S[1] - .04 && p[1] > infAngle[1] + .03));
  const subscO = mean(ant.filter(p => p[1] < S[1] - .02 && p[0] > S[0] + .03));
  const tminO = best(sel(sc, p => Math.abs(p[1] - (S[1] - .06)) < .005), p => -p[0]);
  const top = sel(hu, p => p[1] > S[1] - .035 && p[1] < S[1] + .006);
  const gTub = best(top, p => -p[0] + .2 * p[2]), lTub = best(top, p => p[2] - .2 * p[0]);
  const supraI = best(sel(hu, p => p[1] > S[1] - .012), p => -p[0]);
  const infraI = best(top.filter(p => p[0] < S[0] - .008), p => -p[2]);
  const surgNeck = [S[0] - .006, S[1] - .05, S[2]];
  const deltT = best(sel(hu, p => Math.abs(p[1] - (S[1] - .13)) < .006), p => -p[0]);
  const deltO = [acromion[0] + .002, acromion[1] + .004, acromion[2]];
  // anca
  const acL = sel(hb, p => d(p, H) < Hr + .004), AC = mean(acL), acDir = nrm(sub(H, AC));
  const asis = best(sel(hb, p => p[1] > H[1] + .05), p => p[2]);
  const aiis = best(sel(hb, p => p[1] > H[1] + .015 && p[1] < H[1] + .045), p => p[2]);
  const crest = best(sel(hb, () => true), p => p[1]);
  const ischT = best(sel(hb, () => true), p => -p[1] - .5 * p[2]);
  const pubis = best(sel(hb, p => p[1] < H[1] + .01), p => p[0] + .2 * p[2]);
  const neckShell = sel(fe, p => { const q = d(p, H); return q > Hr + .006 && q < Hr + .016; });
  const neckDir = nrm(sub(mean(neckShell), H));
  const gTro = best(sel(fe, p => p[1] > H[1] - .06), p => -p[0] + p[1] * .5);
  const lTro = best(sel(fe, p => p[1] < H[1] - .04 && p[1] > H[1] - .1), p => p[0] - p[2] * .8);
  const neckBase = H.map((v, i) => v + neckDir[i] * (Hr * 2.2));
  return Object.fromEntries(Object.entries({ S, Sr: [Sr], E, G, acromion, acrUnder, coracoid, infAngle, supAngle, medBorder, supraO, infraO, subscO, tminO,
    gTub, lTub, supraI, infraI, surgNeck, deltT, deltO, H, Hr: [Hr], K, AC, acDir, asis, aiis, crest, ischT, pubis, neckDir, gTro, lTro, neckBase,
    HL: fs2.c, KL: rig.knee_left.p }).map(([k, v]) => [k, r3(v)]));
}

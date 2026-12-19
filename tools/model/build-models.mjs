// Costruisce js/model.<regione>.js per «Accessi e procedure»: le strutture del Corpo umano 3D (Z-Anatomy, CC BY-SA 4.0,
// derivato da BodyParts3D) che cadono nella regione di ciascuna procedura, semplificate e quantizzate, più una cute
// e un piano muscolare calcolati per avvolgimento (il modello non ha la cute).
//
// Uso:  node build-models.mjs <cartella corpo-umano-3d estratta dallo zip> [regione ...]
//
// Coordinate in uscita: mm, assi del Corpo umano 3D (X = sinistra del paziente, Y = craniale, Z = anteriore).
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { MeshoptSimplifier } from 'meshoptimizer';
import { readParts } from './glbparts.mjs';

const SRC = process.argv[2];
const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(HERE, '..', '..', 'js');
await MeshoptSimplifier.ready;
const CORPO = JSON.parse(fs.readFileSync(path.join(SRC, 'corpo.json'), 'utf8')).parts;

/* Regioni. box: [xmin,xmax, ymin,ymax, zmin,zmax] in mm. skin: avvolgimento cilindrico attorno a un asse.
   keep(id, info) filtra le strutture; excl: id da togliere. fat: spessore del sottocute in mm sopra i muscoli. */
const REGIONS = {
  arm: {
    box: [140, 330, 975, 1165, -95, 70], systems: ['scheletro', 'muscoli', 'cardio', 'nervoso'],
    side: 'l', minTris: 8,
    excl: ["m488"], skin: { step: 2, sectors: 96, fat: 5, veinsUnder: 3.6 },
  },
  wrist: {
    box: [205, 320, 845, 1000, -60, 70], systems: ['scheletro', 'muscoli', 'cardio', 'nervoso'],
    side: 'l', minTris: 8,
    skin: { step: 2, sectors: 72, fat: 3, veinsUnder: 3.4, superficial: /^radial artery/i, capSlope: 0.45 },
  },
  hip: {
    box: [-5, 200, 760, 1060, -160, 110], systems: ['scheletro', 'muscoli', 'cardio', 'nervoso'],
    side: 'l', minTris: 8, skipSmall: 0.012,
    keep: (k, en) => k === 'bone' ? !/rib|vertebra l[1-3]/i.test(en)
      : k === 'muscle' || k === 'tendon' ? !/carpi|digitorum superf|digitorum prof|palmaris|pollicis|sphincter|levator|coccygeus|pubo|iliococc|intertrans|interspin|rotatores|spinalis|serratus|latissimus|multifidus|longissimus|iliocostalis|pyramidalis|rectus abdominis|linea alba/i.test(en)
      : /gluteal|sciatic|femoral|circumflex|iliac|obturator|pudendal|cluneal|iliohypogastric|ilioinguinal|lateral cutaneous|piriform|iliolumbar|superior gluteal|cutaneous nerve of thigh/i.test(en) && !/penis|clitoris|vesical|rectal|uterine/i.test(en),
    skin: { vertical: true, step: 3, sectors: 96, fat: 18, dil: [1, 0], blur: 2 },
  },
  head: {
    box: [-6, 170, 1030, 1760, -150, 160], systems: ['scheletro', 'muscoli', 'cardio', 'nervoso', 'visceri'],
    side: 'midline', minTris: 8, skipSmall: 0.006, budget: 0.6,
    keep: (k, en) => k === 'bone' ? !/tooth|molar|premolar|canine|incisor|malleus|incus|stapes|scapula|clavicle|humerus|cells of ethmoid/i.test(en) || /medial incisor/i.test(en)
      : k === 'cartilage' ? true
      : k === 'muscle' || k === 'tendon' ? /pharyn|constrictor|mylohyoid|geniohyoid|genioglossus|diaphragm|orbicularis oris|nasalis|palat|uvulae|cricopharyn|pectoralis major|rectus abdominis|external abdominal oblique|intercostal|sternocleidomastoid|masseter|temporalis|trapezius|splenius|semispinalis capitis|buccinator/i.test(en)
      : k === 'artery' || k === 'vein' ? /^aorta|arch of aorta|thoracic aorta|common carotid|brachiocephalic|internal jugular|superior vena cava/i.test(en)
      : k === 'nerve' ? /hemisphere|cerebellum|pons|medulla oblongata|midbrain|olfactory bulb|olfactory tract|spinal cord|vagus/i.test(en)
      : !/kidney|renal|ureter|colon|jejunum|ileum|suprarenal|pineal|hypophysis|omentum|pancreas|parotid|sublingual|submandibular|gingiva|right lung|duodenum/i.test(en),
    skin: { vertical: true, symX: true, step: 3, sectors: 120, fat: 3, maxAbsX: 62 },
  },
};

const files = { scheletro: 'scheletro.glb', muscoli: 'muscoli.glb', cardio: 'cardio.glb', nervoso: 'nervoso.glb', visceri: 'visceri.glb' };
const cache = {};
async function load(sys) { return cache[sys] ||= await readParts(path.join(SRC, files[sys])); }

function cls(info) {
  const en = info.en.toLowerCase();
  if (info.s === 'cardio') return /vein|venous|sinus/.test(en) ? 'vein' : 'artery';
  if (info.s === 'nervoso') return 'nerve';
  if (info.s === 'scheletro') return /cartilage/.test(en) ? 'cartilage' : 'bone';
  if (info.s === 'muscoli') return /tendon|aponeurosis/.test(en) ? 'tendon' : 'muscle';
  if (/lung/.test(en)) return 'lung';
  if (/bronch|trachea|larynx|epiglott/.test(en)) return 'airway';
  if (/oesophag|stomach|pharyn|nasal|palate|uvula|tongue/.test(en)) return 'gut';
  return 'organ';
}

const b64 = a => Buffer.from(a.buffer, a.byteOffset, a.byteLength).toString('base64');

function crop(o, box) {
  const [x0, x1, y0, y1, z0, z1] = box, P = o.pos, I = o.idx, keep = [];
  const inside = i => { const x = P[i * 3] * 1000, y = P[i * 3 + 1] * 1000, z = P[i * 3 + 2] * 1000; return x >= x0 && x <= x1 && y >= y0 && y <= y1 && z >= z0 && z <= z1; };
  for (let t = 0; t < I.length; t += 3) if (inside(I[t]) || inside(I[t + 1]) || inside(I[t + 2])) keep.push(I[t], I[t + 1], I[t + 2]);
  if (!keep.length) return null;
  const map = new Map(), pos = [], idx = [];
  for (const v of keep) { let n = map.get(v); if (n === undefined) { n = pos.length / 3; map.set(v, n); pos.push(P[v * 3] * 1000, P[v * 3 + 1] * 1000, P[v * 3 + 2] * 1000); } idx.push(n); }
  return { pos: new Float32Array(pos), idx: new Uint32Array(idx) };
}

function simplify(m, maxTris) {
  if (m.idx.length / 3 <= maxTris) return m;
  const [idx] = MeshoptSimplifier.simplify(m.idx, m.pos, 3, maxTris * 3, 0.01, ['LockBorder']);
  return { pos: m.pos, idx };
}

/* ---- cute per avvolgimento: anelli lungo un asse, raggio massimo dei vertici (muscoli e ossa) per settore ---- */
function wrapSkin(parts, sk, box) {
  const pts = [], veins = [];
  for (const p of parts) {
    const superficial = (p.cls === 'vein' && /cephalic|basilic|median (cubital|antebrachial)|dorsal venous|dorsal metacarpal/i.test(p.en)) || (sk.superficial && sk.superficial.test(p.en));
    if (!['muscle', 'bone', 'tendon', 'cartilage', 'gut', 'airway'].includes(p.cls) && !(sk.veinsUnder && superficial)) continue;
    if (p.cls === 'gut' && !/nasal|tongue/i.test(p.en)) continue;
    if (superficial) {   // vasi superficiali: punti fitti sui triangoli (le mesh semplificate hanno pochi vertici)
      const P = p.mesh.pos, I = p.mesh.idx, n = 5;
      for (let t = 0; t < I.length; t += 3) for (let a = 0; a <= n; a++) for (let b = 0; b <= n - a; b++) {
        const w0 = a / n, w1 = b / n, w2 = 1 - w0 - w1;
        veins.push([0, 1, 2].map(k => P[I[t] * 3 + k] * w0 + P[I[t + 1] * 3 + k] * w1 + P[I[t + 2] * 3 + k] * w2));
      }
      continue;
    }
    for (let i = 0; i < p.mesh.pos.length; i += 3) { if (sk.maxAbsX && Math.abs(p.mesh.pos[i]) > sk.maxAbsX) continue; pts.push([p.mesh.pos[i], p.mesh.pos[i + 1], p.mesh.pos[i + 2]]);}
  }
  if (sk.symX) { const n = pts.length; for (let i = 0; i < n; i++) pts.push([-pts[i][0], pts[i][1], pts[i][2]]); }
  let A, U, V;
  if (sk.vertical) { A = [0, 1, 0]; U = [1, 0, 0]; V = [0, 0, 1]; }
  else {   // asse principale dei punti (PCA, iterazione delle potenze)
    const m = [0, 0, 0]; pts.forEach(p => { for (let a = 0; a < 3; a++) m[a] += p[a] / pts.length; });
    const C = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]; pts.forEach(p => { for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) C[a][b] += (p[a] - m[a]) * (p[b] - m[b]); });
    let v = [0, 1, 0]; for (let it = 0; it < 50; it++) { const w = [0, 1, 2].map(a => C[a][0] * v[0] + C[a][1] * v[1] + C[a][2] * v[2]); const n = Math.hypot(...w); v = w.map(x => x / n); }
    if (v[1] > 0) v = v.map(x => -x);   // dall'alto in basso
    A = v; const z = [0, 0, 1], d = z[0] * A[0] + z[1] * A[1] + z[2] * A[2]; U = [z[0] - d * A[0], z[1] - d * A[1], z[2] - d * A[2]];
    const nu = Math.hypot(...U); U = U.map(x => x / nu); V = [A[1] * U[2] - A[2] * U[1], A[2] * U[0] - A[0] * U[2], A[0] * U[1] - A[1] * U[0]];
  }
  const dot = (p, q) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2];
  let s0 = Infinity, s1 = -Infinity; pts.forEach(p => { const s = dot(p, A); s0 = Math.min(s0, s); s1 = Math.max(s1, s); });
  if (sk.ymin !== undefined && sk.vertical) s0 = Math.max(s0, sk.ymin);
  const O = [A[0] * s0, A[1] * s0, A[2] * s0], len = s1 - s0;
  // centro di ogni anello: baricentro dei punti dell'anello (lisciato lungo l'asse)
  const NR0 = Math.ceil(len / sk.step) + 1, cu = new Float64Array(NR0), cv = new Float64Array(NR0), cn = new Float64Array(NR0);
  pts.forEach(p => { const k = Math.round((dot(p, A) - s0) / sk.step); if (k < 0 || k >= NR0) return; cu[k] += dot(p, U); cv[k] += dot(p, V); cn[k]++; });
  const CU = [], CV = [];
  for (let k = 0; k < NR0; k++) { let su = 0, sv = 0, n = 0; for (let d = -8; d <= 8; d++) { const kk = k + d; if (kk >= 0 && kk < NR0) { su += cu[kk]; sv += cv[kk]; n += cn[kk]; } } CU.push(n ? su / n : 0); CV.push(n ? sv / n : 0); }
  if (sk.symX) for (let k = 0; k < NR0; k++) CU[k] = 0;
  const NR = Math.ceil(len / sk.step) + 1, NS = sk.sectors, R = new Float32Array(NR * NS), RV = new Float32Array(NR * NS);
  const proj = (p, out) => {
    const k = Math.round((dot(p, A) - s0) / sk.step); if (k < 0 || k >= NR) return;
    const u = dot(p, U) - CU[k], v = dot(p, V) - CV[k];
    const r = Math.hypot(u, v); let a = Math.atan2(v, u); if (a < 0) a += 2 * Math.PI;
    const j = Math.floor(a / (2 * Math.PI) * NS) % NS;
    if (r > out[k * NS + j]) out[k * NS + j] = r;
  };
  pts.forEach(p => proj(p, R)); veins.forEach(p => proj(p, RV));
  // riempimento dei buchi e lisciatura (massimo locale, poi media)
  const fill = (G) => {
    for (let k = 0; k < NR; k++) for (let j = 0; j < NS; j++) if (!G[k * NS + j]) {
      // buco: media pesata dei vicini non vuoti (il massimo gonfierebbe la cute nei punti senza muscoli)
      let sw = 0, sv = 0; for (let dk = -4; dk <= 4; dk++) for (let dj = -3; dj <= 3; dj++) { const kk = k + dk, jj = (j + dj + NS) % NS; if (kk >= 0 && kk < NR && G[kk * NS + jj]) { const w = 1 / (1 + dk * dk + dj * dj); sw += w; sv += w * G[kk * NS + jj]; } }
      G[k * NS + j] = sw ? sv / sw : 0;
    }
  };
  fill(R); fill(R);
  for (let k = 0; k < NR; k++) for (let j = 0; j < NS; j++) if (!R[k * NS + j]) { let s = 0, n = 0; for (let jj = 0; jj < NS; jj++) if (R[k * NS + jj]) { s += R[k * NS + jj]; n++; } R[k * NS + j] = n ? s / n * 0.8 : 20; }
  const dilate = (G, rk, rj) => { const o = new Float32Array(G.length); for (let k = 0; k < NR; k++) for (let j = 0; j < NS; j++) { let m = 0; for (let dk = -rk; dk <= rk; dk++) for (let dj = -rj; dj <= rj; dj++) { const kk = Math.max(0, Math.min(NR - 1, k + dk)), jj = (j + dj + NS) % NS; m = Math.max(m, G[kk * NS + jj]); } o[k * NS + j] = m; } return o; };
  const blur = (G, n) => { for (let it = 0; it < n; it++) { const o = new Float32Array(G.length); for (let k = 0; k < NR; k++) for (let j = 0; j < NS; j++) { let s = 0, c = 0; for (let dk = -1; dk <= 1; dk++) for (let dj = -1; dj <= 1; dj++) { const kk = Math.max(0, Math.min(NR - 1, k + dk)), jj = (j + dj + NS) % NS; s += G[kk * NS + jj]; c++; } o[k * NS + j] = s / c; } G.set(o); } return G; };
  let M = blur(dilate(R, ...(sk.dil || [2, 2])), sk.blur ?? 3);
  if (process.env.DBGX) { const k = Math.round((948 - s0) / sk.step); console.log('DBGR', k, s0, Array.from({ length: 12 }, (_, j) => Math.round(R[k * NS + j * 8]) + '/' + Math.round(M[k * NS + j * 8])).join(' ')); }                 // superficie dei muscoli (fascia)
  // le vene superficiali stanno sopra la fascia: dove ci sono, la fascia scende sotto di loro (raccordo dolce ai lati)
  let cap = null;
  if (sk.veinsUnder) {
    cap = new Float32Array(M.length).fill(1e9); const Rr = 8;
    for (let k = 0; k < NR; k++) for (let j = 0; j < NS; j++) { const rv = RV[k * NS + j]; if (!rv) continue;
      for (let dk = -Rr; dk <= Rr; dk++) for (let dj = -Rr; dj <= Rr; dj++) { const kk = k + dk; if (kk < 0 || kk >= NR) continue; const jj = (j + dj + NS) % NS;
        const arc = Math.hypot(dk * sk.step, dj * 2 * Math.PI * rv / NS); const c = rv - 1 + arc * (sk.capSlope || 0.9); const i = kk * NS + jj; if (c < cap[i]) cap[i] = c; } }
    for (let i = 0; i < M.length; i++) M[i] = Math.max(Math.min(M[i], cap[i]), R[i] * 0.6);
  }
  // la cute la costruisce il browser (spessore del sottocute variabile): si esportano la superficie muscolare e il raggio delle vene superficiali
  const q16 = G => { const o = new Uint16Array(G.length); for (let i = 0; i < G.length; i++) o[i] = Math.min(65535, Math.round(G[i] * 10)); return b64(o); };
  return { O, A, U, V, NR, NS, step: sk.step, CU: CU.map(x => +x.toFixed(1)), CV: CV.map(x => +x.toFixed(1)), M: q16(M), RV: q16(RV), ...(cap ? { CAP: q16(cap.map(v => Math.max(0, Math.min(6000, v)))) } : {}), fat: sk.fat, veinsUnder: sk.veinsUnder || 0 };
}

async function build(name) {
  const R = REGIONS[name], parts = [];
  for (const sys of R.systems) {
    const g = await load(sys);
    for (const [id, m] of g) {
      const info = CORPO[id]; if (!info) continue;
      if (R.side === 'l' && info.lato === 'r') continue;
      if (R.excl && R.excl.includes(id)) continue;
      const k = cls(info);
      if (R.keep && !R.keep(k, info.en)) continue;
      const c = crop(m, R.box); if (!c || c.idx.length / 3 < R.minTris) continue;
      // estensione della parte ritagliata: le strutture minuscole lontane dalla procedura non servono
      let mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
      for (let i = 0; i < c.pos.length; i++) { mn[i % 3] = Math.min(mn[i % 3], c.pos[i]); mx[i % 3] = Math.max(mx[i % 3], c.pos[i]); }
      const ext = Math.hypot(mx[0] - mn[0], mx[1] - mn[1], mx[2] - mn[2]);
      if (R.skipSmall && ext < R.skipSmall * 1000 && !['nerve', 'artery', 'vein'].includes(k)) continue;
      parts.push({ id, en: info.en.replace(/^\((.*)\)$/, '$1'), it: info.it, la: info.la, cls: k, mesh: c });
    }
  }
  const skin = R.skin ? wrapSkin(parts, R.skin, R.box) : null;
  const budget = { bone: 2500, muscle: 1600, tendon: 800, cartilage: 1200, artery: 1200, vein: 1200, nerve: 1200, gut: 3000, airway: 2000, lung: 2500, organ: 1500 };
  let min = [1e9, 1e9, 1e9], max = [-1e9, -1e9, -1e9];
  const all = parts.map(p => ({ ...p, mesh: simplify(p.mesh, Math.round(budget[p.cls] * (R.budget || 1))) }));
  for (const p of all) for (let i = 0; i < p.mesh.pos.length; i++) { min[i % 3] = Math.min(min[i % 3], p.mesh.pos[i]); max[i % 3] = Math.max(max[i % 3], p.mesh.pos[i]); }
  const size = max.map((v, i) => v - min[i] || 1);
  let tris = 0;
  const outParts = all.map(p => {
    // reindicizza solo i vertici usati
    const map = new Map(), q = [], idx = [];
    for (const v of p.mesh.idx) { let n = map.get(v); if (n === undefined) { n = q.length / 3; map.set(v, n); for (let a = 0; a < 3; a++) q.push(Math.round((p.mesh.pos[v * 3 + a] - min[a]) / size[a] * 65535)); } idx.push(n); }
    tris += idx.length / 3;
    const big = q.length / 3 > 65535;
    return { id: p.id, en: p.en, it: p.it, la: p.la, cls: p.cls, pos: b64(new Uint16Array(q)), idx: b64(big ? new Uint32Array(idx) : new Uint16Array(idx)), ...(big ? { idx32: 1 } : {}) };
  });
  const model = { region: name, box: R.box, min, size, parts: outParts, ...(skin ? { wrap: skin } : {}) };
  const js = `/* Generato da tools/model/build-models.mjs: non modificare a mano.\n   Strutture dal Corpo umano 3D (Z-Anatomy, CC BY-SA 4.0, derivato da BodyParts3D © DBCLS, CC BY-SA 2.1 JP): vedi ATTRIBUTION.md. */\n` +
    `window.VAP = window.VAP || {}; VAP.models = VAP.models || {};\nVAP.models.${name} = ${JSON.stringify(model)};\n`;
  fs.writeFileSync(path.join(OUT, `model.${name}.js`), js);
  console.log(`${name}: ${outParts.length} strutture, ${tris} triangoli, ${(js.length / 1024) | 0} KB`);
  console.log('   ' + outParts.map(p => p.id + ':' + p.cls + ':' + p.en).join(' | '));
}

fs.mkdirSync(OUT, { recursive: true });
for (const r of (process.argv.slice(3).length ? process.argv.slice(3) : Object.keys(REGIONS))) await build(r);

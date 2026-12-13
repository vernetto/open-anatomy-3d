// Costruisce js/model.female.js: il bacino femminile in 3D per il simulatore, a partire dal Human Reference Atlas
// (HuBMAP, 3D Reference Object Library, Visible Human Female, CC BY 4.0;
//  file VH_F_United.glb: github.com/hubmapconsortium/ccf-3d-reference-object-library, cartella VH_Female/v1.2).
//
// Uso:  node build-female.mjs <VH_F_United.glb> [uscita.js]
//
// Sistema di riferimento in uscita (mm): X = sinistra della paziente, Y = craniale, Z = anteriore (lo stesso del
// modello maschile). L'atlante non contiene l'uretra femminile: è aggiunta qui come tubo dal collo vescicale al meato.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { MeshoptSimplifier } from 'meshoptimizer';
import { readGlb } from './gltf.mjs';
import { bbox } from './stl.mjs';

const file = process.argv[2];
const out = process.argv[3] || path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'js', 'model.female.js');
await MeshoptSimplifier.ready;

const YMIN = -240, YMAX = 290;      // fetta di corpo (mm, dopo la conversione): da metà coscia alla regione lombare
const MARGIN = 4;                   // mm oltre il piano mediano (il taglio netto lo fa il piano di clipping)

// id, nodi dell'atlante, nome, colore, colore del taglio, cut = tagliato sul piano mediano, tris = triangoli massimi
const PARTS = [
  ['skin', ['skin'], 'Skin', 0xe8b89a, 0xf0c8ac, true, 44000],
  ['bladder', ['fundus_of_urinary_bladder_dome', 'fundus_of_urinary_bladder_base', 'trigone_of_urinary_bladder', 'urinary_bladder_neck_smooth_muscle'], 'Urinary bladder', 0xd9a868, 0xf3d98a, true, 6000],
  ['vagina', ['vagina', 'cervicovaginal_junction'], 'Vagina', 0xc98585, 0xe8b0b0, true, 4000],
  ['uterus', ['body_of_uterus', 'fundus_of_uterus', 'lower_uterine_segment', 'cervix', 'cornua'], 'Uterus', 0xb96a6a, 0xd08a86, true, 6000],
  ['rectum', ['rectum'], 'Rectum', 0xb98466, 0xd9a98c, true, 1880],
  ['ovary', ['left_ovary'], 'Left ovary', 0xe6c8b0, 0xe6c8b0, false, 424],
  ['tube', ['ampulla_of_uterine_tube_L', 'uterine_tube_infundibulum_L', 'fibria_of_uterine_tube_L'], 'Left uterine tube', 0xc98a80, 0xc98a80, false, 3000],
  ['ureter', ['left_ureter'], 'Left ureter', 0xd9a868, 0xd9a868, false, 1500],
  ['sacrum', ['sacrum'], 'Sacrum', 0xe8dcc0, 0xf2e8d0, true, 9000],
  ['coccyx', ['coccyx'], 'Coccyx', 0xe8dcc0, 0xf2e8d0, true, 1390],
  ['l5', ['lumbar_vertebra_6'], 'Last lumbar vertebra', 0xe8dcc0, 0xf2e8d0, true, 3500],
  ['l4', ['lumbar_vertebra_5'], 'Lumbar vertebra', 0xe8dcc0, 0xf2e8d0, true, 3500],
  ['pubis', ['pubis_compact_bone_L'], 'Left pubis', 0xe8dcc0, 0xf2e8d0, true, 4000],
  ['hip', ['ilium_compact_bone_L', 'ischium_compact_bone_L'], 'Left ilium and ischium', 0xe8dcc0, 0xf2e8d0, false, 9000]
];

const N = await readGlb(file);
const node = n => { const m = N.get('VH_F_' + n); if (!m) throw new Error('nodo mancante: VH_F_' + n); return m; };
const midX = (bbox(node('pubis_compact_bone_R').pos).mx[0] + bbox(node('pubis_compact_bone_L').pos).mn[0]) / 2;   // sinfisi pubica
const conv = m => { const p = new Float32Array(m.pos.length); for (let i = 0; i < p.length; i += 3) { p[i] = (m.pos[i] - midX) * 1000; p[i + 1] = m.pos[i + 1] * 1000; p[i + 2] = m.pos[i + 2] * 1000; } return { pos: p, idx: m.idx }; };
function merge(list) {
  const pos = [], idx = [];
  for (const m of list) { const b = pos.length / 3; for (const v of m.pos) pos.push(v); for (const i of m.idx) idx.push(b + i); }
  return { pos: new Float32Array(pos), idx: new Uint32Array(idx) };
}
function compact(p, idx) {
  const remap = new Map(), pos = [];
  const ni = idx.map(i => { let j = remap.get(i); if (j === undefined) { j = pos.length / 3; remap.set(i, j); pos.push(p[i * 3], p[i * 3 + 1], p[i * 3 + 2]); } return j; });
  return { pos: new Float32Array(pos), idx: ni };
}
// i file dell'atlante hanno vertici duplicati lungo le cuciture: si saldano (0,05 mm) per semplificare senza strappi
function weld(m) {
  const map = new Map(), pos = [], idx = new Uint32Array(m.idx.length), back = new Uint32Array(m.pos.length / 3);
  for (let i = 0; i < m.pos.length / 3; i++) {
    const k = Math.round(m.pos[i * 3] * 20) + ',' + Math.round(m.pos[i * 3 + 1] * 20) + ',' + Math.round(m.pos[i * 3 + 2] * 20);
    let j = map.get(k); if (j === undefined) { j = pos.length / 3; map.set(k, j); pos.push(m.pos[i * 3], m.pos[i * 3 + 1], m.pos[i * 3 + 2]); }
    back[i] = j;
  }
  for (let t = 0; t < m.idx.length; t++) idx[t] = back[m.idx[t]];
  return { pos: new Float32Array(pos), idx };
}
function crop(m, cut) {
  const keep = [], p = m.pos;
  for (let t = 0; t < m.idx.length; t += 3) {
    let inside = false;
    for (let k = 0; k < 3; k++) { const i = m.idx[t + k] * 3; if (p[i + 1] >= YMIN && p[i + 1] <= YMAX && (!cut || p[i] >= -MARGIN)) { inside = true; break; } }
    if (inside) keep.push(m.idx[t], m.idx[t + 1], m.idx[t + 2]);
  }
  return compact(p, new Uint32Array(keep));
}
// cute: la coscia sinistra, vista dal lato del taglio, coprirebbe la vulva e il perineo; sotto il pavimento pelvico
// si tiene solo una striscia di cute vicina al piano mediano (labbra, perineo, solco intergluteo)
const LEG_Y = -57, LEG_X = 12;
function dropLeg(m) {
  const keep = [], p = m.pos;
  for (let t = 0; t < m.idx.length; t += 3) {
    let leg = true;
    for (let k = 0; k < 3; k++) { const i = m.idx[t + k] * 3; if (p[i + 1] >= LEG_Y || p[i] <= LEG_X) { leg = false; break; } }
    if (!leg) keep.push(m.idx[t], m.idx[t + 1], m.idx[t + 2]);
  }
  return compact(p, new Uint32Array(keep));
}
function simplify(m, maxTris) {
  if (m.idx.length / 3 <= maxTris) return m;
  const [idx] = MeshoptSimplifier.simplify(m.idx, m.pos, 3, maxTris * 3, 0.02, ['LockBorder']);
  return compact(m.pos, idx);
}
// profilo del corpo sul piano mediano: intersezione della cute con x = 0, concatenata nell'anello più lungo [Y, Z]
function section(m) {
  const p = m.pos, segs = [];
  for (let t = 0; t < m.idx.length; t += 3) {
    const v = [0, 1, 2].map(k => m.idx[t + k] * 3), hits = [];
    for (let k = 0; k < 3; k++) {
      const a = v[k], b = v[(k + 1) % 3], xa = p[a], xb = p[b];
      if ((xa < 0) !== (xb < 0)) { const f = xa / (xa - xb); hits.push([p[a + 1] + (p[b + 1] - p[a + 1]) * f, p[a + 2] + (p[b + 2] - p[a + 2]) * f]); }
    }
    if (hits.length === 2) segs.push(hits);
  }
  const key = q => Math.round(q[0] * 100) + ',' + Math.round(q[1] * 100), ends = new Map();
  segs.forEach((sg, i) => sg.forEach(q => { const k = key(q); (ends.get(k) || ends.set(k, []).get(k)).push(i); }));
  const used = new Uint8Array(segs.length); let best = [];
  for (let s0 = 0; s0 < segs.length; s0++) {
    if (used[s0]) continue; used[s0] = 1;
    const loop = [segs[s0][0], segs[s0][1]];
    for (;;) {
      const next = (ends.get(key(loop[loop.length - 1])) || []).find(i => !used[i]); if (next === undefined) break;
      used[next] = 1; const [a, b] = segs[next]; loop.push(key(a) === key(loop[loop.length - 1]) ? b : a);
    }
    if (loop.length > best.length) best = loop;
  }
  // diradamento: un punto ogni 1,5 mm circa
  const out = [best[0]]; for (const q of best) if (Math.hypot(q[0] - out[out.length - 1][0], q[1] - out[out.length - 1][1]) > 1.5) out.push(q);
  return out;
}
const centroid = m => { const c = [0, 0, 0], n = m.pos.length / 3; for (let i = 0; i < m.pos.length; i++) c[i % 3] += m.pos[i] / n; return c; };

/* ---- uretra (assente nell'atlante): dal collo vescicale al meato, davanti alla parete anteriore della vagina ---- */
const neck = centroid(conv(node('urinary_bladder_neck_smooth_muscle')));
const vag = conv(node('vagina')), skin0 = conv(node('skin'));
let vagLow = Infinity; for (let i = 1; i < vag.pos.length; i += 3) vagLow = Math.min(vagLow, vag.pos[i]);
// meato: punto della cute sul piano mediano più vicino a un bersaglio 1,5 cm davanti all'introito vaginale
let introZ = 0, nI = 0; for (let i = 0; i < vag.pos.length; i += 3) if (vag.pos[i + 1] < vagLow + 3) { introZ += vag.pos[i + 2]; nI++; } introZ /= nI;
const target = [0, vagLow - 4, introZ + 16];
let meatus = null, bd = Infinity;
for (let i = 0; i < skin0.pos.length; i += 3) {
  if (Math.abs(skin0.pos[i]) > 5) continue;
  const d = Math.hypot(skin0.pos[i + 1] - target[1], skin0.pos[i + 2] - target[2]); if (d < bd) { bd = d; meatus = [0, skin0.pos[i + 1], skin0.pos[i + 2]]; }
}
// asse: curva di Bézier quadratica, leggermente convessa in avanti, dal meato al collo
const ctrl = [0, (meatus[1] + neck[1]) / 2, Math.max(meatus[2], neck[2]) + 3];
const bez = t => [0, (1 - t) ** 2 * meatus[1] + 2 * (1 - t) * t * ctrl[1] + t * t * neck[1], (1 - t) ** 2 * meatus[2] + 2 * (1 - t) * t * ctrl[2] + t * t * neck[2]];
const line = []; for (let k = 0; k <= 32; k++) line.push(bez(k / 32));
function tube(pts, r) {
  const pos = [], idx = [], S = 14;
  for (let k = 0; k < pts.length; k++) {
    const a = pts[Math.max(0, k - 1)], b = pts[Math.min(pts.length - 1, k + 1)], ty = b[1] - a[1], tz = b[2] - a[2], n = Math.hypot(ty, tz);
    const ny = -tz / n, nz = ty / n, rr = r * (k === 0 ? 0.7 : 1);     // al meato un po' più stretta
    for (let s = 0; s < S; s++) { const f = s / S * Math.PI * 2; pos.push(Math.cos(f) * rr, pts[k][1] + ny * Math.sin(f) * rr, pts[k][2] + nz * Math.sin(f) * rr); }
  }
  for (let k = 0; k < pts.length - 1; k++) for (let s = 0; s < S; s++) { const a = k * S + s, b = k * S + (s + 1) % S, c = a + S, d = b + S; idx.push(a, c, b, b, c, d); }
  return { pos: new Float32Array(pos), idx: new Uint32Array(idx) };
}

const outline = section(weld(skin0));
console.log('profilo mediano', outline.length, 'punti');
const meshes = [], gmn = [Infinity, Infinity, Infinity], gmx = [-Infinity, -Infinity, -Infinity]; let tris = 0;
const add = (id, name, color, cutColor, cut, m) => {
  const b = bbox(m.pos); for (let k = 0; k < 3; k++) { gmn[k] = Math.min(gmn[k], b.mn[k]); gmx[k] = Math.max(gmx[k], b.mx[k]); }
  meshes.push({ id, name, color, cutColor, cut, m }); tris += m.idx.length / 3;
  console.log(id.padEnd(10), 'v', String(m.pos.length / 3).padStart(6), 't', String(m.idx.length / 3).padStart(6));
};
for (const [id, nodes, name, color, cutColor, cut, maxTris] of PARTS) {
  let m = weld(merge(nodes.map(n => id === 'skin' ? skin0 : conv(node(n)))));
  m = crop(m, cut); if (id === 'skin') m = dropLeg(m);
  m = simplify(m, maxTris);
  add(id, name, color, cutColor, cut, m);
}
add('urethra', 'Urethra (added: not in the atlas)', 0xd77a84, 0xf2b0b6, true, tube(line, 3.2));

const size = gmx.map((v, k) => v - gmn[k]), parts = [];
const b64 = a => Buffer.from(a.buffer, a.byteOffset, a.byteLength).toString('base64');
for (const { id, name, color, cutColor, cut, m } of meshes) {
  const q = new Uint16Array(m.pos.length);
  for (let i = 0; i < m.pos.length; i++) q[i] = Math.round((m.pos[i] - gmn[i % 3]) / size[i % 3] * 65535);
  const big = m.pos.length / 3 > 65535;
  parts.push({ id, name, color, cutColor, cut, nv: m.pos.length / 3, idx32: big, pos: b64(q), idx: b64(big ? m.idx : new Uint16Array(m.idx)) });
}
let len = 0; for (let i = 1; i < line.length; i++) len += Math.hypot(line[i][1] - line[i - 1][1], line[i][2] - line[i - 1][2]);
const r2 = v => +v.toFixed(2);
const inner = [neck[1] + 12, neck[2] + 10], dome = [neck[1] + 30, neck[2] + 22];      // dentro la vescica, verso il centro
console.log('triangoli', tris, '| meato', meatus.slice(1).map(v => v.toFixed(0)).join(','), '| collo', neck.slice(1).map(v => v.toFixed(0)).join(','), '| uretra', len.toFixed(0), 'mm');

const model = {
  source: 'HuBMAP Human Reference Atlas, 3D Reference Object Library (Visible Human Female), licensed under CC BY 4.0',
  units: 'mm', frame: 'X left, Y cranial, Z anterior', min: gmn.map(r2), size: size.map(r2),
  urethra: line.map(p => [r2(p[1]), r2(p[2])]),               // [Y, Z] dal meato al collo vescicale, sul piano mediano
  anchors: [[4, r2(neck[1]), r2(neck[2])]],                    // [cm del simulatore, Y, Z]
  bladderPath: [inner.map(r2), dome.map(r2)],                  // prosecuzione dell'asse dentro la vescica (fino a endCm)
  endCm: 10, sphincterCm: 3, outMaxCm: 8,          // tratto esterno visibile del catetere (raccordo e gocce nell'inquadratura)
  section: outline.map(q => [+q[0].toFixed(1), +q[1].toFixed(1)]),   // profilo del corpo sul piano mediano [Y, Z]: superficie del taglio
  view: { cy: r2(neck[1] - 5), cz: r2(neck[2] - 14), halfH: 92 },
  parts
};
fs.writeFileSync(out, '/* Modello 3D del bacino femminile. Generato da tools/model/build-female.mjs: non modificare a mano.\n' +
  '   Anatomia: HuBMAP Human Reference Atlas (Visible Human Female), CC BY 4.0 (vedi ATTRIBUTION.md). */\n' +
  'window.VCT = window.VCT || {};\nVCT.modelFemale = ' + JSON.stringify(model) + ';\n');
console.log(out, (fs.statSync(out).size / 1024).toFixed(0), 'KB');

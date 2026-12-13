// Costruisce js/model.male.js: il bacino maschile in 3D per il simulatore, a partire dagli STL di BodyParts3D
// (© The Database Center for Life Science, CC BY-SA 2.1 Japan; copia STL: github.com/Kevin-Mattheus-Moerman/BodyParts3D).
//
// Uso:  node build-male.mjs <cartella con gli FMA*.stl> [uscita.js]
//
// Sistema di riferimento in uscita (mm): X = sinistra del paziente, Y = craniale, Z = anteriore.
// Si tiene la metà sinistra del corpo (x >= -MARGINE): la vista è una sezione sagittale mediana vista da destra.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { MeshoptSimplifier } from 'meshoptimizer';
import { readStl, bbox } from './stl.mjs';

const dir = process.argv[2];
const out = process.argv[3] || path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'js', 'model.male.js');
await MeshoptSimplifier.ready;

const ZMIN = 400, ZMAX = 1200;      // fetta di corpo: dalla coscia all'addome (z di BodyParts3D, mm); i bordi restano fuori dall'inquadratura più ampia
const MARGIN = 4;                   // mm oltre il piano mediano (il taglio netto lo fa il piano di clipping)

// id, FMA, nome, colore, colore del taglio, cut = tagliato sul piano mediano, tris = triangoli massimi, penis = segue l'angolo del pene
const PARTS = [
  ['skin', '7163', 'Skin', 0xe8b89a, 0xf0c8ac, true, 64000, true],
  ['bladder', '15900', 'Urinary bladder', 0xd9a868, 0xf3d98a, true, 4016, false],
  ['prostate', '9600', 'Prostate', 0xb9785c, 0xc98a6c, true, 1754, false],
  ['urethra', '19667', 'Urethra', 0xd77a84, 0xf2b0b6, true, 1186, true],
  ['glans', '18247', 'Glans penis', 0xcf8f8f, 0xdfa3a0, true, 5252, true],
  ['cavernosum', '19618', 'Corpus cavernosum of penis', 0xb8646a, 0xc97a80, true, 4860, true],
  ['spongiosum', '19617nsn', 'Corpus spongiosum of penis', 0xc27078, 0xd58890, true, 2202, true],
  ['rectum', '14544', 'Rectum', 0xb98466, 0xd9a98c, true, 6000, false],
  ['analsph', '21930', 'External anal sphincter', 0xa85248, 0xb86258, true, 2000, false],
  ['testis', '7212', 'Left testis', 0xe6d2c0, 0xe6d2c0, false, 280, false],
  ['epididymis', '18257', 'Left epididymis', 0xd8b8a0, 0xd8b8a0, false, 480, false],
  ['seminal', '19388', 'Left seminal vesicle', 0xd0a070, 0xd0a070, false, 1080, false],
  ['ureter', '15572', 'Left ureter', 0xd9a868, 0xd9a868, false, 1200, false],
  ['sacrum', '16202', 'Sacrum', 0xe8dcc0, 0xf2e8d0, true, 9000, false],
  ['l5', '13076', 'Fifth lumbar vertebra', 0xe8dcc0, 0xf2e8d0, true, 3500, false],
  ['l4', '13075', 'Fourth lumbar vertebra', 0xe8dcc0, 0xf2e8d0, true, 3500, false],
  ['disk5', '16037', 'Intervertebral disk L5', 0xb9c7cf, 0xcbd8df, true, 1200, false],
  ['disk4', '16036', 'Intervertebral disk L4', 0xb9c7cf, 0xcbd8df, true, 1200, false],
  ['hip', '16587', 'Left hip bone', 0xe8dcc0, 0xf2e8d0, false, 9470, false],
  ['rectusabd', '13378', 'Left rectus abdominis', 0xa64a44, 0xb85a54, false, 2500, false],
  ['pubococcygeus', '45855', 'Left pubococcygeus', 0xa85248, 0xb86258, false, 2500, false],
  ['puborectalis', '45857', 'Left puborectalis', 0xa85248, 0xb86258, false, 2500, false],
  ['iliococcygeus', '45859', 'Left iliococcygeus', 0xa85248, 0xb86258, false, 2500, false],
  ['coccygeus', '46444', 'Left coccygeus', 0xa85248, 0xb86258, false, 1500, false]
];

// toglie i triangoli fuori dalla fetta e, per le parti mediane, la metà destra; poi compatta i vertici
function crop(m, cut) {
  const keep = [], p = m.pos;
  for (let t = 0; t < m.idx.length; t += 3) {
    let inside = false;
    for (let k = 0; k < 3; k++) {
      const i = m.idx[t + k] * 3;
      if (p[i + 2] >= ZMIN && p[i + 2] <= ZMAX && (!cut || p[i] >= -MARGIN)) { inside = true; break; }
    }
    if (inside) keep.push(m.idx[t], m.idx[t + 1], m.idx[t + 2]);
  }
  return compact(p, new Uint32Array(keep));
}
function compact(p, idx) {
  const remap = new Map(), pos = [];
  const ni = idx.map(i => { let j = remap.get(i); if (j === undefined) { j = pos.length / 3; remap.set(i, j); pos.push(p[i * 3], p[i * 3 + 1], p[i * 3 + 2]); } return j; });
  return { pos: new Float32Array(pos), idx: ni };
}
// toglie le parti staccate e lontane dal piano mediano (nella cute: braccio e mano, che in proiezione coprirebbero la coscia)
function dropLateral(m, limit) {
  const n = m.pos.length / 3, par = Int32Array.from({ length: n }, (_, i) => i);
  const find = i => { while (par[i] !== i) { par[i] = par[par[i]]; i = par[i]; } return i; };
  for (let t = 0; t < m.idx.length; t += 3) { const a = find(m.idx[t]); par[find(m.idx[t + 1])] = a; par[find(m.idx[t + 2])] = a; }
  const minX = new Float32Array(n).fill(Infinity);
  for (let i = 0; i < n; i++) { const r = find(i); minX[r] = Math.min(minX[r], m.pos[i * 3]); }
  const keep = []; for (let t = 0; t < m.idx.length; t += 3) if (minX[find(m.idx[t])] < limit) keep.push(m.idx[t], m.idx[t + 1], m.idx[t + 2]);
  return compact(m.pos, new Uint32Array(keep));
}
function simplify(m, maxTris) {
  if (m.idx.length / 3 <= maxTris) return m;
  const [idx] = MeshoptSimplifier.simplify(m.idx, m.pos, 3, maxTris * 3, 0.02, ['LockBorder']);
  return compact(m.pos, idx);
}
// BodyParts3D (x sinistra, y posteriore, z craniale) -> (X sinistra, Y craniale, Z anteriore)
function reframe(m) {
  const p = m.pos, q = new Float32Array(p.length);
  for (let i = 0; i < p.length; i += 3) { q[i] = p[i]; q[i + 1] = p[i + 2]; q[i + 2] = -p[i + 1]; }
  return { pos: q, idx: m.idx };
}

/* Asse dell'uretra: distanza geodetica dal meato lungo la mesh, poi baricentri per fasce di distanza. */
function centerline(m) {
  const n = m.pos.length / 3, adj = Array.from({ length: n }, () => new Set());
  for (let t = 0; t < m.idx.length; t += 3) for (let k = 0; k < 3; k++) { const a = m.idx[t + k], b = m.idx[t + (k + 1) % 3]; adj[a].add(b); adj[b].add(a); }
  const P = i => [m.pos[i * 3], m.pos[i * 3 + 1], m.pos[i * 3 + 2]];
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  let start = 0; for (let i = 1; i < n; i++) if (m.pos[i * 3 + 2] > m.pos[start * 3 + 2]) start = i;   // punto più anteriore = meato
  const d = new Float64Array(n).fill(Infinity); d[start] = 0;
  const done = new Uint8Array(n);
  for (;;) {                                   // Dijkstra semplice (poche centinaia di vertici)
    let u = -1; for (let i = 0; i < n; i++) if (!done[i] && d[i] < Infinity && (u < 0 || d[i] < d[u])) u = i;
    if (u < 0) break; done[u] = 1;
    for (const v of adj[u]) { const nd = d[u] + dist(P(u), P(v)); if (nd < d[v]) d[v] = nd; }
  }
  let max = 0; for (let i = 0; i < n; i++) if (d[i] < Infinity && d[i] > max) max = d[i];
  const BINS = 48, sum = Array.from({ length: BINS }, () => [0, 0, 0, 0]);
  for (let i = 0; i < n; i++) if (d[i] < Infinity) { const b = Math.min(BINS - 1, Math.floor(d[i] / max * BINS)); const p = P(i); sum[b][0] += p[0]; sum[b][1] += p[1]; sum[b][2] += p[2]; sum[b][3]++; }
  let pts = sum.filter(s => s[3] > 0).map(s => [0, s[1] / s[3], s[2] / s[3]]);   // x = 0: piano mediano
  for (let it = 0; it < 3; it++) pts = pts.map((p, i) => i === 0 || i === pts.length - 1 ? p : [0, (pts[i - 1][1] + 2 * p[1] + pts[i + 1][1]) / 4, (pts[i - 1][2] + 2 * p[2] + pts[i + 1][2]) / 4]);
  return pts;
}

const b64 = a => Buffer.from(a.buffer, a.byteOffset, a.byteLength).toString('base64');
const parts = []; let line = null, tris = 0;
const gmn = [Infinity, Infinity, Infinity], gmx = [-Infinity, -Infinity, -Infinity], meshes = [];
for (const [id, fma, name, color, cutColor, cut, maxTris, penis] of PARTS) {
  let m = readStl(path.join(dir, `FMA${fma}.stl`));
  if (id === 'urethra') line = centerline(reframe(m));
  m = crop(m, cut); if (id === 'skin') m = dropLateral(m, 150);
  m = reframe(simplify(m, maxTris));
  const b = bbox(m.pos); for (let k = 0; k < 3; k++) { gmn[k] = Math.min(gmn[k], b.mn[k]); gmx[k] = Math.max(gmx[k], b.mx[k]); }
  meshes.push({ id, name, color, cutColor, cut, penis, m });
  tris += m.idx.length / 3;
  console.log(id.padEnd(14), 'v', String(m.pos.length / 3).padStart(6), 't', String(m.idx.length / 3).padStart(6));
}
const size = gmx.map((v, k) => v - gmn[k]);
for (const { id, name, color, cutColor, cut, penis, m } of meshes) {
  const q = new Uint16Array(m.pos.length);
  for (let i = 0; i < m.pos.length; i++) q[i] = Math.round((m.pos[i] - gmn[i % 3]) / size[i % 3] * 65535);
  const big = m.pos.length / 3 > 65535;
  parts.push({ id, name, color, cutColor, cut, penis, nv: m.pos.length / 3, idx32: big, pos: b64(q), idx: b64(big ? m.idx : new Uint16Array(m.idx)) });
}
let len = 0; for (let i = 1; i < line.length; i++) len += Math.hypot(line[i][1] - line[i - 1][1], line[i][2] - line[i - 1][2]);
console.log('triangoli', tris, '| asse uretra:', line.length, 'punti,', len.toFixed(0), 'mm');
console.log('asse:', line.map(p => p[1].toFixed(0) + ',' + p[2].toFixed(0)).join(' '));

const model = {
  source: 'BodyParts3D, © The Database Center for Life Science, licensed under CC Attribution-Share Alike 2.1 Japan',
  units: 'mm', frame: 'X left, Y cranial, Z anterior', min: gmn.map(v => +v.toFixed(2)), size: size.map(v => +v.toFixed(2)),
  urethra: line.map(p => [+p[1].toFixed(2), +p[2].toFixed(2)]),   // [Y, Z] dal meato alla vescica, sul piano mediano
  // punti di riferimento [cm del simulatore, Y, Z]: legano la profondità simulata all'anatomia reale
  anchors: [[12, 768, 146], [14.7, 763, 113], [16.4, 761, 96], [17, 766, 87], [20, 797, 75]],
  bladderPath: [[822, 100], [833, 119]],       // prosecuzione dell'asse dentro la vescica (fino a 25 cm)
  pivot: [768, 146],                           // radice del pene: perno della rotazione
  parts
};
fs.writeFileSync(out, '/* Modello 3D del bacino maschile. Generato da tools/model/build-male.mjs: non modificare a mano.\n' +
  '   Anatomia: BodyParts3D, © The Database Center for Life Science, CC BY-SA 2.1 Japan (vedi ATTRIBUTION.md). */\n' +
  'window.VCT = window.VCT || {};\nVCT.modelMale = ' + JSON.stringify(model) + ';\n');
console.log(out, (fs.statSync(out).size / 1024).toFixed(0), 'KB');

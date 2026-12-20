// Costruisce apps/kidney/rene3d.js: il modello 3D dei reni e delle vie urinarie per «Rene e liquidi» (/kidney/).
// Le mesh vengono dal Corpo umano 3D (Z-Anatomy, CC BY-SA 4.0, derivato da BodyParts3D © DBCLS, CC BY-SA 2.1 JP):
// qui sono solo selezionate, semplificate e quantizzate. Nessuna anatomia inventata.
//
// Uso:  node tools/rene3d.mjs [cartella corpo-umano-3d]   (predefinita: apps/body)
// Usa le librerie (gltf-transform, meshoptimizer) installate nel repo accessieprocedure (accanto a questo, o $ACCESSI_MODEL).
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

const TM = process.env.ACCESSI_MODEL || path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'accessieprocedure', 'tools', 'model');
const req = createRequire(path.join(TM, 'package.json'));
const { MeshoptSimplifier } = await import(pathToFileURL(req.resolve('meshoptimizer')).href);
const { readParts } = await import(pathToFileURL(path.join(TM, 'glbparts.mjs')).href);
await MeshoptSimplifier.ready;

const SRC = process.argv[2] || path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'apps', 'body');
if (!SRC) { console.error('uso: node rene3d.mjs <cartella corpo-umano-3d>'); process.exit(1); }
const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'apps', 'kidney', 'rene3d.js');
const CORPO = JSON.parse(fs.readFileSync(path.join(SRC, 'corpo.json'), 'utf8')).parts;

/* Strutture: id del Corpo umano 3D → gruppo (per colore e per i comandi «mostra/nascondi») e triangoli massimi. */
const PARTS = {
  // vie urinarie
  v2169: ['kidney', 5000], v2170: ['kidney', 5000], v2173: ['pelvis', 3000], v2174: ['pelvis', 3000],
  v2175: ['ureter', 900], v2176: ['ureter', 900], v2171: ['bladder', 2500], v2172: ['ureter', 500],
  v2200: ['adrenal', 1200], v2201: ['adrenal', 1200],
  // vasi
  c864: ['artery', 700], c865: ['artery', 700], c860: ['artery', 500], c861: ['artery', 500], c862: ['artery', 500], c863: ['artery', 500],
  c841: ['artery', 300], c842: ['artery', 300], c872: ['artery', 1800], c893: ['artery', 600], c894: ['artery', 600],
  c1281: ['vein', 700], c1282: ['vein', 900], c1304: ['vein', 1500], c1299: ['vein', 600], c1300: ['vein', 600], c1369: ['vein', 400], c1283: ['vein', 400],
  // contesto: scheletro e muscoli su cui poggia il rene
  s56: ['bone', 1200], s57: ['bone', 1200], s60: ['bone', 1200], s61: ['bone', 1200], s64: ['bone', 1200], s62: ['bone', 1200], s63: ['bone', 1200],
  s73: ['bone', 600], s74: ['bone', 600], s193: ['bone', 600], s194: ['bone', 600], s156: ['bone', 1800], s153: ['bone', 3000], s268: ['bone', 3000],
  m642: ['muscle', 1500], m644: ['muscle', 1500], m528: ['muscle', 900], m530: ['muscle', 900],
  // strutture adiacenti (spente all'inizio): i rapporti del rene con gli organi vicini
  v2135: ['organs', 4000], v2136: ['organs', 600], v2119: ['organs', 2500], v2120: ['organs', 1800], v2138: ['organs', 1800], l1490: ['organs', 1500],
  v2124: ['organs', 1800], v2125: ['organs', 1800], v2126: ['organs', 1800], m515: ['organs', 3000],
  c856: ['organs', 300], c852: ['organs', 600], c1347: ['organs', 600], c1384: ['organs', 500]
};
const FILES = { visceri: 'visceri.glb', cardio: 'cardio.glb', scheletro: 'scheletro.glb', muscoli: 'muscoli.glb', linfatico: 'linfatico.glb' };

const b64 = a => Buffer.from(a.buffer, a.byteOffset, a.byteLength).toString('base64');
function simplify(pos, idx, maxTris) {
  let I = idx;
  if (idx.length / 3 > maxTris) [I] = MeshoptSimplifier.simplify(idx, pos, 3, maxTris * 3, 0.02, ['LockBorder']);
  // tiene solo i vertici usati
  const map = new Map(), P = [], J = [];
  for (const v of I) { let n = map.get(v); if (n === undefined) { n = P.length / 3; map.set(v, n); P.push(pos[v * 3] * 1000, pos[v * 3 + 1] * 1000, pos[v * 3 + 2] * 1000); } J.push(n); }
  return { pos: P, idx: J };
}

const out = [];
for (const [sys, file] of Object.entries(FILES)) {
  const want = new Set(Object.keys(PARTS).filter(id => CORPO[id] && CORPO[id].s === sys));
  if (!want.size) continue;
  const parts = await readParts(path.join(SRC, file), want);
  for (const [id, m] of parts) {
    const [grp, max] = PARTS[id], info = CORPO[id];
    const s = simplify(new Float32Array(m.pos), new Uint32Array(m.idx), max);
    out.push({ id, grp, it: info.it, en: info.en, la: info.la || '', lato: info.lato || '', ...s });
    console.log(id, info.it, (m.idx.length / 3) | 0, '→', s.idx.length / 3);
  }
}
const missing = Object.keys(PARTS).filter(id => !out.find(o => o.id === id));
if (missing.length) { console.error('mancano:', missing.join(', ')); process.exit(1); }

// quantizzazione comune: Uint16 nel riquadro di tutte le strutture (passo < 0,02 mm)
const mn = [Infinity, Infinity, Infinity], mx = [-Infinity, -Infinity, -Infinity];
for (const o of out) for (let i = 0; i < o.pos.length; i++) { const a = i % 3; mn[a] = Math.min(mn[a], o.pos[i]); mx[a] = Math.max(mx[a], o.pos[i]); }
const parts = out.map(o => {
  const q = new Uint16Array(o.pos.length);
  for (let i = 0; i < o.pos.length; i++) { const a = i % 3; q[i] = Math.round((o.pos[i] - mn[a]) / (mx[a] - mn[a]) * 65535); }
  const big = o.pos.length / 3 > 65535;
  return { id: o.id, grp: o.grp, it: o.it, en: o.en, la: o.la, lato: o.lato, pos: b64(q), idx: b64(big ? new Uint32Array(o.idx) : new Uint16Array(o.idx)), ...(big ? { idx32: 1 } : {}) };
});
const js = `/* Reni e vie urinarie 3D — mesh da Z-Anatomy (CC BY-SA 4.0), derivato da BodyParts3D © DBCLS (CC BY-SA 2.1 JP).
   Selezionate, semplificate e quantizzate da tools/rene3d.mjs (repo open-anatomy-3d). Opera derivata, CC BY-SA 4.0.
   Coordinate in mm: X = sinistra del paziente, Y = craniale, Z = anteriore. */
window.RENE3D = ${JSON.stringify({ min: mn.map(v => +v.toFixed(3)), max: mx.map(v => +v.toFixed(3)), parts })};
`;
fs.writeFileSync(OUT, js);
console.log(`${parts.length} strutture, ${(js.length / 1024) | 0} KB → ${OUT}`);

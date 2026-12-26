/* Sotto la pelle: ossa dallo Scheletro 3D (stesse coordinate di BodyParts3D), vasi, nervi, muscoli e organi dal Corpo umano 3D, riportati nelle stesse coordinate.
   Uso:  node build_deep.mjs ../deep.glb        (librerie come pack.mjs; TOOLS=cartella che le contiene)
   Il Corpo umano è lo stesso corpo con un'altra scala: scala e traslazione per asse sono stimate ai minimi quadrati sui rettangoli di una ventina di ossa comuni. */
import { createRequire } from 'node:module'; import { pathToFileURL } from 'node:url'; import { readFileSync } from 'node:fs';
const HERE = new URL('.', import.meta.url).pathname, A = process.env.APPS || HERE + '../../', tools = process.env.TOOLS || A + 'procedures/tools/model/', rq = createRequire(tools + 'x.js'), imp = n => import(pathToFileURL(rq.resolve(n)));
const { Document, NodeIO } = await imp('@gltf-transform/core'), { ALL_EXTENSIONS } = await imp('@gltf-transform/extensions'), { meshopt } = await imp('@gltf-transform/functions'), mo = await imp('meshoptimizer');
await mo.MeshoptEncoder.ready; await mo.MeshoptDecoder.ready; await mo.MeshoptSimplifier.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': mo.MeshoptDecoder, 'meshopt.encoder': mo.MeshoptEncoder });
async function read(file) { const d = await io.read(file), out = new Map(); for (const n of d.getRoot().listNodes()) { const m = n.getMesh(); if (!m) continue; const p = n.getParentNode(), id = n.getName() || p && p.getName(), W = n.getWorldMatrix(), o = out.get(id) || { pos: [], idx: [] }, v = [0, 0, 0];
  for (const q of m.listPrimitives()) { const P = q.getAttribute('POSITION'), I = q.getIndices(), b = o.pos.length / 3; for (let i = 0; i < P.getCount(); i++) { P.getElement(i, v); for (let j = 0; j < 3; j++) o.pos.push(W[j] * v[0] + W[4 + j] * v[1] + W[8 + j] * v[2] + W[12 + j]); } for (let i = 0; i < (I ? I.getCount() : P.getCount()); i++) o.idx.push(b + (I ? I.getScalar(i) : i)); } out.set(id, o); } return out; }
const names = JSON.parse(readFileSync(A + 'skeleton/rig.json')).names, C = JSON.parse(readFileSync(A + 'body/corpo.json')).parts;
const sk = await read(A + 'skeleton/skeleton.glb'), bs = await read(A + 'body/scheletro.glb');
const box = p => { const a = [9, 9, 9], b = [-9, -9, -9]; for (let i = 0; i < p.length; i += 3) for (let j = 0; j < 3; j++) { a[j] = Math.min(a[j], p[i + j]); b[j] = Math.max(b[j], p[i + j]); } return [a, b]; };
const by = {}; for (const k in C) by[C[k].it.toLowerCase()] = k; const S = [0, 1, 2].map(() => ({ n: 0, x: 0, y: 0, xx: 0, xy: 0, l: [] }));
for (const k in names) { const q = by[names[k].it.toLowerCase()]; if (k.startsWith('ZA') || !q || !sk.get(k) || !bs.get(q) || !/femore|tibia |omero|radio|mandib|scapola|clavicola|frontale|occipitale|patella|ulna|perone|calcagno/i.test(names[k].it)) continue;
  const a = box(sk.get(k).pos), b = box(bs.get(q).pos); for (const e of [0, 1]) for (let j = 0; j < 3; j++) { const s = S[j], x = b[e][j], y = a[e][j]; s.n++; s.x += x; s.y += y; s.xx += x * x; s.xy += x * y; s.l.push([x, y]); } }
const F = S.map(s => { const k = (s.n * s.xy - s.x * s.y) / (s.n * s.xx - s.x * s.x), q = (s.y - k * s.x) / s.n; return [k, q, Math.max(...s.l.map(([x, y]) => Math.abs(k * x + q - y)))]; });
console.log('ossa comuni', S[0].n / 2, 'scala, traslazione, scarto massimo (mm):', F.map(f => [f[0].toFixed(4), (f[1] * 1000).toFixed(1), (f[2] * 1000).toFixed(1)].join(' ')).join(' | '));
/* cosa tenere: [file, espressione sul nome italiano, gruppo, errore ammesso nella semplificazione (mm)] */
const W = [
  ['scheletro', /^cartilagine (tiroidea|cricoidea)/i, 'cart', .5],
  ['cardio', /^(tronco brachiocef|arteria (carotide (comune|esterna|interna)|temporale superf|facciale|succlavia|ascellare|brachiale|radiale|ulnare|toracica interna|femorale|poplitea|tibiale|dorsale del piede|iliaca (comune|esterna)|glutea|epigastrica inf|fibulare)|arcata palmare|arco aort|aorta)/i, 'art', .3],
  ['cardio', /^vena (giugulare|brachiocef|cava|succlavia|ascellare|cefalica|mediana|basilica|femorale (?!prof)|poplitea|grande safena|piccola safena|iliaca (comune|esterna))|^vene brachiali|^arco venoso|^rete venosa|metacarpali dorsali (destre|sinistre)$/i, 'vein', .3],
  ['cardio', /^(atrio|ventricolo) (destro|sinistro)$/i, 'heart', .5],
  ['nervoso', /^nervo (sciatico|femorale|radiale|ulnare|mediano|ascellare|tibiale|fibulare comune) |^ramo superficiale del nervo radiale|^cauda equina|^sostanza bianca del midollo/i, 'nerve', .3],
  ['muscoli', /deltoide|(medio|grande|piccolo) gluteo|vasto laterale|sternocleidom|bicipite brachiale|tibiale anteriore|estensore lungo dell.alluce|(ascendente|discendente|trasversale) del muscolo trapezio|grande dorsale|grande pettorale|flessore radiale del carpo|palmare lungo|gastrocnemio|massetere|brachioradiale|retto femorale/i, 'musc', .6],
  ['visceri', /^(fegato|cistifellea|stomaco|vescica urinaria|appendice|colon (asc|disc|tras|sig)|trachea|ghiandola tiroidea|rene |lobo .* del polmone)/i, 'org', .6]];
const doc = new Document(), buf = doc.createBuffer(), scene = doc.createScene(), list = {}; let nt = 0;
function add(id, g, pos, idx, err) {
  const P = new Float32Array(pos), key = new Map(), map = new Uint32Array(P.length / 3), V = []; for (let i = 0; i < P.length; i += 3) { const k = [0, 1, 2].map(j => Math.round(P[i + j] * 1e5)).join(); let q = key.get(k); if (q == null) { q = V.length / 3; key.set(k, q); V.push(P[i], P[i + 1], P[i + 2]); } map[i / 3] = q; }
  let I = []; for (let i = 0; i < idx.length; i += 3) { const a = map[idx[i]], b = map[idx[i + 1]], c = map[idx[i + 2]]; if (a !== b && b !== c && a !== c) I.push(a, b, c); }
  const vv = new Float32Array(V), sc = mo.MeshoptSimplifier.getScale(vv, 3); let [ix] = mo.MeshoptSimplifier.simplify(new Uint32Array(I), vv, 3, 0, err / 1000 / sc);
  if (g === 'org' && ix.length > 18000) [ix] = mo.MeshoptSimplifier.simplify(new Uint32Array(I), vv, 3, 18000, 1);
  const u = new Map(), O = []; const J = new Uint32Array(ix.length); ix.forEach((q, i) => { let n = u.get(q); if (n == null) { n = O.length / 3; u.set(q, n); O.push(vv[q * 3], vv[q * 3 + 1], vv[q * 3 + 2]); } J[i] = n; });
  const m = doc.createMesh().addPrimitive(doc.createPrimitive().setAttribute('POSITION', doc.createAccessor().setType('VEC3').setArray(new Float32Array(O)).setBuffer(buf)).setIndices(doc.createAccessor().setType('SCALAR').setArray(J).setBuffer(buf)));
  scene.addChild(doc.createNode(g + ':' + id).setMesh(m)); (list[g] = list[g] || []).push(id); nt += J.length / 3; }
for (const [k, p] of sk) if (names[k] && !/ossicini|martello|incudine|staffa/i.test(names[k].it)) add(k, 'bone', p.pos, p.idx, .5);
for (const [f, re, g, err] of W) { const all = f === 'scheletro' ? bs : await read(A + `body/${f}.glb`); for (const [k, p] of all) if (C[k] && re.test(C[k].it)) add(k, g, p.pos.map((x, i) => x * F[i % 3][0] + F[i % 3][1]), p.idx, err); }
await doc.transform(meshopt({ encoder: mo.MeshoptEncoder, level: 'high', quantizePosition: 14 })); await io.write(process.argv[2], doc);
console.log('facce', nt, Object.fromEntries(Object.entries(list).map(([g, l]) => [g, l.length])));

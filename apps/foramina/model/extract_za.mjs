/* Nervi, vasi, organi e muscoli della testa da apps/body (Corpo umano 3D, Z-Anatomy), in millimetri Y-up.
   Uso:  node apps/foramina/model/extract_za.mjs za.json      (dopo `npm ci` in apps/procedures/tools/model) */
import fs from 'fs'; import { readParts } from '../../procedures/tools/model/glbparts.mjs';
const B = new URL('../../body/', import.meta.url).pathname, C = JSON.parse(fs.readFileSync(B + 'corpo.json', 'utf8')).parts, out = {};
const want = Object.keys(C).filter(k => (C[k].c[1] > 1.43 || k === 'n1759') && C[k].s !== 'linfatico');
for (const g of ['scheletro', 'cardio', 'nervoso', 'visceri', 'muscoli']) for (const [k, p] of await readParts(B + g + '.glb', new Set(want))) out[k] = { en: C[k].en, lato: C[k].lato || null, s: C[k].s, v: p.pos.map(x => +(x * 1000).toFixed(3)), f: p.idx };
fs.writeFileSync(process.argv[2], JSON.stringify(out)); console.log(Object.keys(out).length, 'parti');

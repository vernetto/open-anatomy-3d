/* Denti e ossicini dell'udito dallo Scheletro (apps/skeleton/skeleton.glb, parti ZA_* da Z-Anatomy), riportati nei millimetri di BodyParts3D.
   Uso:  node apps/cranium/model/extract_extra.mjs extra.json     (dopo `npm ci` in apps/procedures/tools/model)
   Trasformazione: scala 1000 e traslazione stimate ai minimi quadrati sui rettangoli delle ossa comuni ai due file (scarto massimo sotto il decimo di mm), poi Y-up → Z-up. */
import fs from 'fs';
import { readParts } from '../../procedures/tools/model/glbparts.mjs';
const skel = new URL('../../skeleton/', import.meta.url).pathname, T = [-0.668, 0.0193, 109.746];
const names = JSON.parse(fs.readFileSync(skel + 'rig.json', 'utf8')).names, ids = Object.keys(names).filter(k => names[k].reg === 'Skull' && k.startsWith('ZA_'));
const out = {}, r3 = x => +x.toFixed(3);
for (const [k, p] of await readParts(skel + 'skeleton.glb', new Set(ids))) {
  const v = []; for (let i = 0; i < p.pos.length; i += 3) { const q = [0, 1, 2].map(j => p.pos[i + j] * 1000 + T[j]); v.push([r3(q[0]), r3(-q[2]), r3(q[1])]); }
  out[k] = { en: names[k].en, v, f: [...p.idx] };
}
fs.writeFileSync(process.argv[2], JSON.stringify(out)); console.log(Object.keys(out).length, 'parti');

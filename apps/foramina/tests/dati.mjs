/* Coerenza di copione, modello e prove, senza browser: node apps/foramina/tests/dati.mjs
   Ogni apertura e ogni nervo o vaso richiesto deve essere detto, mostrato in 3D nella stessa battuta, attraversare la sua apertura e comparire nelle prove. */
import fs from 'node:fs'; import vm from 'node:vm'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const D = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), rd = f => fs.readFileSync(path.join(D, f), 'utf8'), c = vm.createContext({ console });
const pl = rd('player.js'), parse = pl.slice(pl.indexOf('const CPS'), pl.indexOf('let BE = []'));
vm.runInContext(['holes.js', 'vignettes.js', 'film.js'].map(rd).join('\n') + ';var store={get:(k,d)=>d,set(){}};' + parse + rd('quiz.js') + ';globalThis.G={HOLES,HM,NAMES,PNAMES,VIG,FILM,SHOT,ALL23,QS,QK,REG,HAND,parseBeat,FROM,HOLECONF}', c);
const { HOLES, HM, NAMES, PNAMES, VIG, FILM, SHOT, QS, QK, REG, parseBeat } = c.G, GEO = JSON.parse(rd('geo.json')), PASS = JSON.parse(rd('model/passes.json')), bad = []; let n = 0;
const ok = (x, m) => { n++; if (!x) bad.push(m); }, two = (a, m) => ok(Array.isArray(a) && a.length === 2 && a.every(x => typeof x === 'string' && x.trim()), 'testo it/en: ' + m);
/* elenco richiesto: apertura → [osso, [percorso o organo, parola italiana, parola inglese]…] */
const S = 'sphenoid', T = 'temporal', M = 'maxilla';
const WANT = {
  foramenMagnum: [['occipital'], ['brainstem', /midollo allungato/, /medulla/], ['accRoot', /accessorio/, /accessory/], ['vertA', /vertebrali/, /vertebral/], ['meninges', /meningi/, /meninges/]], hypoglossal: [['occipital'], ['hyp', /ipoglosso/, /hypoglossal/]],
  jugularForamen: [['occipital', T], ['glo', /glossofaringeo/, /glossopharyngeal/], ['vag', /vago/, /vagus/], ['acc', /accessorio/, /accessory/], ['ijv', /giugulare interna/, /internal jugular/]], supraorbital: [['frontal'], ['supraN', /sopraorbitario/, /supra-orbital nerve/], ['supraA', /arteria sopraorbitale/, /supra-orbital artery/]],
  mastoidForamen: [[T], ['occA', /arteria occipitale/, /occipital artery/], ['emi', /emissaria/, /emissary/]], stylomastoid: [[T], ['fac', /faciale/, /facial/]], carotidCanal: [[T], ['ica', /carotide interna/, /internal carotid/]], eam: [[T], ['sound', /aria/, /air/]],
  iam: [[T], ['vest', /vestibolococleare/, /vestibulocochlear/], ['fac', /faciale/, /facial/], ['labA', /uditiva interna/, /internal auditory/]], opticCanal: [[S], ['opt', /ottico/, /optic/], ['ophA', /arteria oftalmica/, /ophthalmic artery/]],
  sof: [[S], ['ocu', /oculomotore/, /oculomotor/], ['tro', /trocleare/, /trochlear/], ['abd', /abducente/, /abducens/], ['v1', /branca oftalmica/, /ophthalmic branch/], ['ophV', /vena oftalmica/, /ophthalmic vein/]], rotundum: [[S], ['v2', /mascellare/, /maxillary/]], ovale: [[S], ['v3', /mandibolare/, /mandibular/]],
  spinosum: [[S], ['mma', /arteria meningea media/, /middle meningeal artery/], ['mmv', /vena/, /vein/]], lacerum: [[S, T, 'occipital'], ['ica', /carotide interna/, /internal carotid/]], iof: [[S, M], ['v2b', /mascellare/, /maxillary/]], cribriform: [['ethmoid'], ['olf', /olfattivo/, /olfactory/]],
  infraorbital: [[M], ['infraN', /infraorbitale/, /infra-orbital/], ['infraA', /arteria infraorbitale/, /infra-orbital artery/]], incisive: [[M], ['nasopal', /nasopalatino/, /nasopalatine/], ['incA', /arterie/, /arteries/]], zygomaticofacial: [['zygomatic'], ['zygN', /zigomaticofacciale/, /zygomaticofacial/]],
  nasolacrimal: [['lacrimal', M], ['tears', /lacrime/, /tears/]], mentalForamen: [['mandible'], ['mentN', /mentoniero/, /mental nerve/], ['mentA', /vasi mentonieri/, /mental vessels/]], mandibularForamen: [['mandible'], ['infAlv', /alveolare inferiore/, /inferior alveolar/], ['infAlvA', /vasi alveolari/, /alveolar vessels/]]
};
ok(HOLES.length === 23 && Object.keys(WANT).length === 23, '23 aperture'); const SC = FILM.flatMap(C => C.sc);
const plain = s => parseBeat(s).map(p => p.say).join(' ').toLowerCase(), cues = b => [0, 1].map(i => parseBeat(b[i]).flatMap(p => p.cues.map(q => q.a)));
for (const [id, [bk, ...L]] of Object.entries(WANT)) {
  const h = HM[id], s = SC.find(x => x.h === id), S1 = SHOT[id]; ok(h && s && S1 && VIG[id] && GEO.holes[id], id + ': apertura, scena, inquadratura, immagine o punto mancante'); if (!h || !s) continue;
  ok(JSON.stringify([...h.bk].sort()) === JSON.stringify([...bk].sort()), id + ': osso'); ok(h.p.length === L.length, `${id}: ${h.p.length} contenuti, attesi ${L.length}`);
  const all = s.b.flatMap(b => cues(b)[0]), txt = [0, 1].map(i => s.b.map(b => plain(b[i])).join(' ')); ok(all.some(a => a.startsWith('o:') && a.slice(2).split(',').includes(id)), id + ': non si accende');
  [0, 1].forEach(i => { ok(txt[i].includes((h.nq || h.n)[i].toLowerCase()) || txt[i].includes(h.n[i].toLowerCase()), `${id}: nome non detto (${i}) ${h.n[i]}`); });
  ok(s.b.some(b => b[2] && b[2].hook), id + ': senza immagine'); const rip = FILM.flatMap(C => C.sc.filter(x => x.rip)).flatMap(x => x.b); ok(rip.some(b => b[2] && b[2].ask === id) && rip.some(b => b[2] && b[2].all === id), id + ': manca nel ripasso'); ok(SC.find(x => x.tour).b.some(b => b[2] && b[2].all === id), id + ': manca nel giro finale');
  for (const [k, it, en] of L) { const p = h.p.find(x => x.k === k); ok(p, `${id}: manca ${k}`); if (!p) continue; two(p.n, k); two(p.f, k);
    const b = s.b.filter(b => cues(b)[0].some(a => a === k || a === '+' + k)); ok(b.length, `${id}.${k}: non entra in scena`); ok(b.some(b => it.test(plain(b[0])) && en.test(plain(b[1]))), `${id}.${k}: non è detto quando entra`);
    ok([...S1.a, ...S1.p].includes(k), `${id}.${k}: manca nell'inquadratura breve`); ok(QS.some(q => q.h === id && q.id.includes(id + '.' + k)) , `${id}.${k}: nessuna domanda diretta`);
    if (GEO.paths[k]) { const H = GEO.holes[id], a = GEO.paths[k].b[0].p; let m = 99; for (let i = 0; i < a.length; i += 3) m = Math.min(m, Math.hypot(a[i] - H.p[0], a[i + 1] - H.p[1], a[i + 2] - H.p[2])); ok(m < Math.max(H.r * 1.6, 2.4), `${id}.${k}: passa a ${m.toFixed(1)} mm dal centro (raggio ${H.r})`); ok((PASS[id] || []).includes(k), `${id}.${k}: non in passes.json`); } }
  for (const k of ['cont', 'bone', 'pic', 'lit', 'tap']) ok(k === 'cont' && id === 'lacerum' || QS.some(q => q.h === id && q.k === k), `${id}: manca la prova ${k}`); ok(Object.values(REG).filter(r => r.h.includes(id)).length === 1, id + ': vista per «toccala»');
  two(h.n, id); two(h.b, id); two(h.s, id); two(h.q, id); two(h.pr, id); two(h.hk[0], id); two(h.hk[1], id);
}
/* copione: stessi ingressi nelle due lingue, chiavi esistenti, frasi da sottotitolo */
let words = 0; for (const s of SC) s.b.forEach((b, i) => { const [a, e] = cues(b), w = `${s.h || s.id} ${i}`; two(b.slice(0, 2), w); ok(JSON.stringify([...a].sort()) === JSON.stringify([...e].sort()), w + ': ingressi diversi in inglese');
  for (const q of a) for (const k of q.replace(/^(o:|\+|-)/, '').split(',')) ok(q.startsWith('o:') ? GEO.holes[k] : /^[+-]/.test(q) ? k in PNAMES : GEO.paths[k] && k in NAMES, `${w}: ${q} non esiste`);
  for (const k of [...((b[2] || {}).pre || []), ...((b[2] || {}).unpre || []), ...((b[2] || {}).drop || [])]) ok(GEO.paths[k] || k in PNAMES, w + ': ' + k);
  for (const l of [0, 1]) for (const p of parseBeat(b[l])) { words++; ok(p.show.length <= 190, `${w}: sottotitolo lungo (${p.show.length})`); ok(!/[{}[\]|]/.test(p.show + p.say), w + ': segni di regia nel testo'); ok((p.show.match(/\*/g) || []).length % 2 === 0, `${w}: evidenziatura spezzata: ${p.show}`); }
  ok(!/\b(pronto|pronta|bravo|brava|benvenut[oa]|sei arrivat[oa]|attent[oa])\b/i.test(b[0]), w + ': presuppone il genere di chi ascolta'); });
/* prove: una sola risposta giusta, alternative di lunghezza simile */
const cnt = {}, longest = [0, 0]; let m4 = 0; ok(new Set(QS.map(q => q.id)).size === QS.length, 'id di domanda doppi');
const holesOf = nm => HOLES.filter(h => (h.nq || h.n)[0] === nm), pOf = k => HOLES.filter(h => h.p.some(p => p.k === k)).map(h => h.id);
for (const q of QS) { cnt[q.k] = (cnt[q.k] || 0) + 1; two(q.q, q.id); two(q.e, q.id); ok(HM[q.h] && QK[q.k], q.id); if (q.k === 'tap') continue; m4++; ok(q.o.length === 4 && q.a >= 0 && q.a < 4, q.id + ': alternative'); for (const l of [0, 1]) { const o = q.o.map(x => x[l]); ok(new Set(o.map(x => x.toLowerCase())).size === 4, q.id + ': alternative doppie'); const L = o.map(x => x.length), r = L[q.a], w = L.filter((_, i) => i !== q.a); if (r > Math.max(...w)) longest[l]++; ok(r <= Math.max(...w) * 1.5 + 2 && r >= Math.min(...w) * .5 - 2, `${q.id}: lunghezze ${L} giusta ${r}`); }
  if (['pic', 'lit'].includes(q.k)) ok(holesOf(q.o[q.a][0])[0].id === q.h, q.id + ': giusta sbagliata');
  if (q.k === 'from') { const k = q.id.split('.')[1]; ok(holesOf(q.o[q.a][0])[0].id === q.h, q.id); q.o.forEach((o, i) => { const x = holesOf(o[0])[0].id; if (i !== q.a && !/iam|stylomastoid|jugular|foramenMagnum|lacerum|carotid/.test(q.h)) ok(!pOf(k).includes(x), `${q.id}: anche ${x} è vera`); }); }
  if (q.k === 'bone' && HM[q.h].bk.length === 1) q.o.forEach((o, i) => ok((i === q.a) === (o[0] === HM[q.h].b[0]), q.id + ': osso')); }
for (const l of [0, 1]) ok(longest[l] / m4 < .3, `la giusta è la più lunga troppo spesso: ${longest[l]}/${m4}`); const pos = [0, 1, 2, 3].map(i => QS.filter(q => q.o.length && q.a === i).length); ok(Math.min(...pos) > m4 * .15, 'posizione della giusta: ' + pos);
console.log(bad.length ? '✗ ' + bad.join('\n✗ ') : '✓ tutto a posto'); console.log(`${n} controlli, ${bad.length} errori · ${SC.length} scene, ${words / 2} frasi per lingua · ${QS.length} domande ${JSON.stringify(cnt)} · giusta più lunga ${longest} su ${m4} · posizioni ${pos}`); process.exit(bad.length ? 1 : 0);

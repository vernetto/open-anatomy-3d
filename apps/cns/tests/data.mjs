// Coerenza dei dati, senza browser: node apps/cns/tests/data.mjs
import { readFileSync, existsSync, statSync } from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), f = n => readFileSync(path.join(R, n + '.js'), 'utf8');
const D = new Function('IT', 't', 'matchMedia', ['struct1', 'struct2', 'struct3', 'photos', 'credits', 'work', 'clinic', 'teach', 'quiz', 'stage'].map(f).join('\n') + ';return {STR,SG,PHOTOS,PH,SECT,CRED,ACTS,TRACTS,LEV,CSF,BLOCKS,CLIN,CCAT,GCS,LESSONS,CASES,MANUAL,QUIZ,QTOP,MATCH,PAR,TERR,ARC,lesion,examItems,optionsFor,clash,judge}')(() => true, x => Array.isArray(x) ? x[0] : x, () => ({ matches: true }));
let bad = 0, n = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('✕', m); } };
const bi = (x, m) => ok(Array.isArray(x) && x.length === 2 && x.every(s => typeof s === 'string' && s.trim()), 'bilingue: ' + m);
const has = (k, id) => D.PH[k] && (D.PH[k].pins.some(p => p[0] === id) || (D.PH[k].ar || []).some(a => a[0] === id));
const pinned = new Set(D.PHOTOS.flatMap(p => p.pins.map(q => q[0])).concat(D.PHOTOS.flatMap(p => (p.ar || []).map(a => a[0]))));
for (const s of Object.values(D.STR)) { ok(D.SG[s.g], 'gruppo ' + s.id); bi(s.n, s.id + '.n'); bi(s.w, s.id + '.w'); bi(s.f, s.id + '.f'); for (const k of ['c', 'd']) if (s[k]) bi(s[k], s.id + '.' + k); ok(s.x ? !pinned.has(s.id) : pinned.has(s.id), 'puntino o nota: ' + s.id); }
for (const p of D.PHOTOS) { bi(p.t, p.k); bi(p.d, p.k + '.d'); ok(D.SECT[p.sec], 'sezione ' + p.k); ok(['photo', 'micro', 'scan', 'draw'].includes(p.type), 'tipo ' + p.k);
  for (const d of ['img/', 'img/t/']) { const q = path.join(R, d + p.k + '.jpg'); ok(existsSync(q) && statSync(q).size > 1500, 'file ' + d + p.k); }
  const c = D.CRED[p.k]; ok(c && c.a && c.l && /^https:\/\/commons\.wikimedia\.org\//.test(c.p) && c.w > 100 && c.h > 100, 'credito ' + p.k); ok(c && !/\b(NC|ND)\b/.test(c.l), 'licenza ' + p.k);
  for (const q of p.pins) ok(D.STR[q[0]] && q[1] >= 0 && q[1] <= 1 && q[2] >= 0 && q[2] <= 1, `puntino ${p.k} ${q}`);
  for (const q of p.fi || []) { ok(q[0] >= 0 && q[0] <= 1 && q[1] >= 0 && q[1] <= 1, 'reperto ' + p.k); bi([q[2], q[3]], 'reperto ' + p.k); } }
for (const k of Object.keys(D.CRED)) ok(D.PH[k], 'credito senza foto ' + k);
for (const [k, a] of Object.entries(D.PAR)) if (D.STR[k]) for (const b of a.split(' ').filter(Boolean)) ok(D.STR[b] || b === 'hdent', `PAR ${k} -> ${b}`);
for (const a of D.ACTS) { bi(a.t, a.id); a.s.forEach(s => { ok(has(s[0], s[1]), `att ${a.id} ${s[0]} ${s[1]}`); bi(s[2], a.id); }); }
for (const a of D.TRACTS) { bi(a.t, a.id); a.p.forEach(p => { ok(has(p[3], p[4]), `via ${a.id} ${p[3]} ${p[4]}`); bi(p[2], a.id); }); }
for (const c of D.CSF) { bi(c.t, 'csf'); bi(c.d, 'csf'); ok(has(c.ph, c.pin), 'csf ' + c.pin); }
for (const c of D.CLIN) { ok(D.CCAT[c.c], c.id); [c.t, c.why, c.see, ...c.lost].forEach(x => bi(x, c.id)); c.ph.forEach(p => ok(D.PH[p[0]] && (!p[1] || has(p[0], p[1])), `clin ${c.id} ${p}`)); }
const act = (s, w) => { const m = Object.fromEntries(s.split(';').map(x => x.split('='))); if (m.ph) ok(D.PH[m.ph], w + s); if (m.pin) ok(D.PH[m.ph].pins.some(p => p[0] === m.pin), w + s); if (m.ar) ok(has(m.ph, m.ar), w + s); if (m.clin) ok(D.CLIN.some(c => c.id === m.clin), w + s); if (m.tr) { const [a, i] = m.tr.split(','); ok(D.TRACTS.find(x => x.id === a)?.p[+i], w + s); } if (m.csf) ok(D.CSF[+m.csf], w + s); if (m.block) ok(D.BLOCKS.some(b => b.id === m.block), w + s); if (m.act) { const [a, i] = m.act.split(','); ok(D.ACTS.find(x => x.id === a)?.s[+i], w + s); } };
for (const l of D.LESSONS) l.steps.forEach(s => { bi(s.s, l.id); act(s.do, l.id + ' '); });
for (const c of D.CASES) { bi(c.intro, c.id); c.steps.forEach(s => { bi(s.q, c.id); bi(s.f, c.id); s.o.forEach(o => bi(o, c.id)); ok(s.o[s.c], c.id); act(s.go, c.id + ' '); }); }
for (const m of D.MANUAL) { bi(m.t, m.id); m.p.forEach(p => bi(p, m.id)); }
const seen = new Set(); let longest = 0;
for (const q of D.QUIZ) { ok(D.QTOP[q.k], q.q[0]); bi(q.q, 'quiz'); bi(q.f, 'quiz ' + q.q[0]); ok(q.o.length === 4 && q.c === 0, 'opzioni ' + q.q[0]); q.o.forEach(o => bi(o, 'opzione ' + q.q[0])); ok(!seen.has(q.q[0]), 'doppia ' + q.q[0]); seen.add(q.q[0]);
  for (const l of [0, 1]) { const L = q.o.map(o => o[l].length); ok(new Set(q.o.map(o => o[l])).size === 4, 'opzioni uguali ' + q.q[l]); ok(L[0] <= Math.max(...L.slice(1)) * 1.45 + 6, `giusta troppo lunga: ${q.q[l]} ${L}`); if (L[0] > Math.max(...L.slice(1))) longest++; } }
ok(D.QUIZ.length >= 100, 'almeno 100 domande'); ok(longest / D.QUIZ.length / 2 < .4, 'la giusta spicca: ' + longest);
for (const m of D.MATCH) { ok(D.STR[m[0]] && pinned.has(m[0]), 'abbina ' + m[0]); bi(m[1], m[0]); }
const items = D.examItems(''); for (const it of items) { const o = D.optionsFor(it); ok(o.length === 4 && o.includes(it.id) && o.every(x => x === it.id || !D.clash(x, it.id)), `prova ${it.ph} ${it.id} ${o}`); const p = D.PH[it.ph].pins[it.i]; ok(D.judge(it.ph, it.id, p[1], p[2]).ok, 'trovala ' + it.ph + it.id); }
// la logica delle lesioni
const txt = (l, s) => D.lesion(l, s).l.map(x => x[1]).join(' | ');
ok(/Movement lost in the \*right\*/.test(txt(6, -1)) && /Pain and temperature lost on the \*left\*/.test(txt(6, -1)), 'Brown-Séquard'); ok(/\*left\* arm and leg/.test(txt(1, -1)), 'capsula'); ok(/all four|four limbs/.test(txt(5, 0)), 'tetraplegia'); ok(/both legs/.test(txt(6, 0)), 'paraplegia');
const by = k => D.PHOTOS.filter(p => p.type === k).length;
console.log(`${D.PHOTOS.length} immagini (${by('photo')} foto, ${by('micro')} micrografie, ${by('scan')} TC/RM, ${by('draw')} disegni), ${Object.keys(D.STR).length} strutture, ${D.PHOTOS.reduce((a, p) => a + p.pins.length, 0)} puntini, ${D.PHOTOS.reduce((a, p) => a + (p.fi || []).length, 0)} reperti, ${items.length} punti d'esame, ${D.QUIZ.length} domande, ${D.LESSONS.length} lezioni/${D.LESSONS.reduce((a, l) => a + l.steps.length, 0)} passi, ${D.CASES.length} casi`);
console.log(`${n} controlli, ${bad} errori`); process.exit(bad ? 1 : 0);

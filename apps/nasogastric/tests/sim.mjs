// Prove della fisica senza browser: node apps/nasogastric/tests/sim.mjs
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const d = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'js');
globalThis.window = globalThis; globalThis.location = { search: '?lang=it' }; globalThis.document = { documentElement: {}, querySelector: () => null };
for (const f of ['core', 'anat', 'illus', 'data', 'learn', 'sim']) (0, eval)(fs.readFileSync(`${d}/${f}.js`, 'utf8'));
let bad = 0; const ok = (n, c, x = '') => { if (!c) bad++; console.log(c ? '✓' : '✗', n, x); };
const S = NG.route.S, C = id => NG.cases.find(c => c.id === id);
const run = (id, f) => { const m = NG.Sim(C(id), { nostril: 'sx', lube: true }); m.st.aim = 5; f(m); return m; };
const go = (m, to, step = 2) => { let n = 0; while (m.st.s < to && n++ < 900) { m.push(step); m.tick(.03); } };
const rest = (m, s) => { for (let i = 0; i < s * 30; i++) m.tick(1 / 30); };
let m = run('dora', m => { go(m, S.naso); m.breathe(); rest(m, 2); m.st.head = 'chin'; go(m, S.J - 12); m.swallow(); rest(m, .4); go(m, S.UES + 20); go(m, 525); });
ok('tecnica giusta: stomaco al segno', m.where() === 'stomach' && !m.st.log.some(l => l[1] === 'bad'), m.cm().toFixed(1) + ' cm');
for (const c of NG.cases) ok('NEX ' + c.id + ' nello stomaco', Math.abs(NG.Sim(c).toS(c.nex) - 525) < 1);
ok('senza deglutire, capo neutro: vie aeree', run('dora', m => { for (let i = 0; i < 200 && m.st.s < S.J + 60; i++) { m.push(2); m.breathe(); rest(m, .2); } }).st.branch === 'air');
ok('mento al petto senza deglutire: si arrotola', run('dora', m => { m.st.head = 'chin'; for (let i = 0; i < 200 && m.st.s < S.J + 20; i++) { m.push(2); m.breathe(); rest(m, .2); } }).st.branch === 'coil');
ok('verso l\'alto: turbinati e poi sangue', run('dora', m => { m.st.aim = 30; for (let i = 0; i < 60; i++) m.push(2); }).st.seen.has('blood'));
ok('narice chiusa: blocco', (() => { const m = NG.Sim(C('piero'), { nostril: 'dx', lube: true }); m.st.aim = 5; for (let i = 0; i < 30; i++) m.push(2); return m.st.s < 60 && m.st.seen.has('blocked'); })());
ok('capo indietro: vie aeree anche deglutendo', run('dora', m => { m.st.head = 'back'; for (let i = 0; i < 300 && m.st.s < S.J + 20; i++) { if (m.st.s > S.J - 10) m.swallow(); m.push(2); m.breathe(); rest(m, .3); } }).st.branch === 'air');
ok('Giulia: senza pause arriva il conato', run('giulia', m => go(m, S.J - 5)).st.seen.has('gag'));
ok('Piero in trachea: segni deboli', run('piero', m => { for (let i = 0; i < 200 && m.st.s < S.J + 60; i++) { m.push(2); m.breathe(); rest(m, .2); } }).st.seen.has('airmute'));
/* testi: ogni coppia completa, risposta giusta non riconoscibile dalla lunghezza */
let miss = 0; const walk = x => { if (!x || typeof x !== 'object') return; if ('it' in x && 'en' in x) { if (!x.it || !x.en) miss++; return; } Object.values(x).forEach(walk); };
[NG.cases, NG.kit, NG.seq, NG.go, NG.xr, NG.phq, NG.now, NG.errs, NG.quiz, NG.steps].forEach(walk); ok('testi in due lingue', !miss, NG.steps.length + ' passi, ' + NG.quiz.length + ' domande');
let long = 0, n = 0; for (const [q, o] of [...NG.quiz, ...NG.now]) for (const l of ['it', 'en']) { n++; const a = o.map(x => x[l].length), mx = Math.max(...a.slice(1)); if (a[0] > mx) long++; if (a[0] > mx * 1.35 && a[0] - mx > 9) { ok('lunghezza: ' + q[l], false, a.join()); } }
ok('risposta giusta la più lunga in meno di metà', long < n * .55, long + '/' + n);
console.log(bad ? bad + ' errori' : 'tutto bene'); process.exit(bad ? 1 : 0);

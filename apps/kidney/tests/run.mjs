/* node apps/kidney/tests/run.mjs — quadro generale, conti, lezione, quiz (BASE, SHOT come in care.mjs) */
import { createRequire } from 'node:module';
import { homedir } from 'node:os';
import { readdirSync } from 'node:fs';
const { chromium } = createRequire(process.env.PW || new URL('../../../node_modules/', import.meta.url).pathname)('playwright-core');
const ms = homedir() + '/.cache/ms-playwright/', dir = readdirSync(ms).filter(d => d.startsWith('chromium_headless_shell')).sort().pop();
const exe = ms + dir + '/' + readdirSync(ms + dir).find(d => d.startsWith('chrome')) + '/chrome-headless-shell';
const BASE = process.env.BASE || 'http://localhost:8841', SHOT = process.env.SHOT;
const b = await chromium.launch({ executablePath: exe, args: ['--no-sandbox'] }); let bad = 0, n = 0;
await Promise.all(['it', 'en'].map(async lg => { /* le due lingue insieme */
  const c = await b.newContext({ viewport: { width: 1366, height: 768 } }), p = await c.newPage(), ev = (f, a) => p.evaluate(f, a);
  const ck = (ok, s) => { n++; if (!ok) { bad++; console.log('  ✗', lg, s); } }, shot = s => SHOT ? p.screenshot({ path: `${SHOT}/kidney-${lg}-${s}.png` }) : null;
  p.on('pageerror', e => ck(false, 'errore: ' + e.message)); p.on('console', m => m.type() === 'error' && ck(false, 'console: ' + m.text()));
  await p.addInitScript(l => { localStorage.setItem('kidney-lang', l); localStorage.setItem('kidney-level', 'base'); localStorage.setItem('kidney-voice', '0'); }, lg);
  await p.goto(`${BASE}/kidney/?lang=${lg}`); await p.waitForFunction(() => window.OAGuide); await ev(() => { OAGuide.act('free'); caption(''); }); await p.waitForTimeout(500);
  ck(await ev(() => view === 'over' && $('ov').classList.contains('on')), 'si apre sul quadro generale');
  /* testi: niente fuori dal disegno, dai riquadri o sovrapposto ad altri testi */
  const look = async w => (await ev(() => { const o = [], t = [...document.querySelectorAll('#ovSvg text')].filter(e => e.textContent).map(e => [e, e.getBBox()]);
    for (const [e, k] of t) { if (/undefined|NaN/.test(e.textContent)) o.push('rotto ' + e.textContent); if (k.x < -1 || k.x + k.width > 1001 || k.y + k.height > 561) o.push('fuori ' + e.textContent);
      const g = e.closest('.ovb'), q = g && g.querySelector('rect.bx'); if (q) { const r = q.getBBox(); if (k.x + k.width > r.x + r.width - 4 || k.x < r.x + 4 || k.y + k.height > r.y + r.height) o.push('esce dal riquadro ' + e.textContent); } }
    t.forEach(([e, a], i) => t.slice(i + 1).forEach(([f, c]) => { if (a.x < c.x + c.width && c.x < a.x + a.width && a.y + 4 < c.y + c.height - 4 && c.y + 4 < a.y + a.height - 4) o.push('sovrapposti ' + e.textContent + ' / ' + f.textContent); }));
    const i = $('ovInfo'); if (i.scrollHeight > i.clientHeight + 1) o.push('scheda troppo lunga ' + i.textContent.slice(0, 40)); return o; })).forEach(x => ck(false, w + ': ' + x));
  for (const [w, h] of [[1366, 768], [1920, 1080]]) { await p.setViewportSize({ width: w, height: h });
    for (const k of ['', 'art', 'orders', 'vein', 'urine', 'horm']) { await ev(k => ovShow({ sc: 1, sel: k }), k); await look(w + ' ' + k); if (!k || k === 'urine') await shot('1' + k + w); }
    for (const k of ['', 'b1', 'b2', 'b3', 'b4']) { await ev(k => ovShow({ sc: 2, sub: 'h2o', sel: k }), k); await look(w + ' ' + k); if (!k) await shot('2' + w); }
    for (const k of await ev(() => OV_SUBS.map(s => s.k))) { await ev(k => ovShow({ sc: 2, sub: k, sel: 'sub' }), k); await look(w + ' ' + k); if (w === 1366) await shot('s-' + k); } }
  await p.setViewportSize({ width: 1366, height: 768 });
  /* i conti tornano, anche con valori estremi */
  const sums = await ev(() => { const o = []; for (const x of [{}, { map: 45 }, { map: 60 }, { adh: 0 }, { adh: 100 }, { nephron: 5 }, { obstr: 100 }, { drug: 'furo' }]) { const r = model({ ...S, ...x }); for (const s of OV_SUBS) { const a = ovAmounts(s.k, r); if (Object.values(a).some(v => !(v >= 0)) || Math.abs(a.f - a.b + a.a - a.c - a.u) > .06) o.push(s.k + JSON.stringify(x) + JSON.stringify(a)); } } return o; });
  ck(!sums.length, 'conti: ' + sums.join(' '));
  const w0 = await ev(() => ovAmounts('h2o', model(NORMAL))); ck(w0.f >= 170 && w0.f <= 190 && w0.u >= 1 && w0.u <= 2, 'acqua normale ' + JSON.stringify(w0));
  /* clic veri: aprire il rene, un blocco, la vista da vicino, il ritorno */
  await ev(() => ovShow({ sc: 1 })); await p.click('.ovb[data-k="open"]'); ck(await ev(() => OV.sc) === 2, 'il rene si apre');
  await p.click('.ovb[data-k="b1"]'); await p.click('#ovGo'); ck(await ev(() => view === 'glom' && !OV.on), 'da vicino'); await p.waitForTimeout(150); await p.click('#views [data-v="over"]'); ck(await ev(() => OV.on), 'ritorno');
  for (const v of ['kidney', 'neph', 'over']) await p.click(`#views [data-v="${v}"]`);
  /* lezione: tutti i passi; poi il percorso va avanti */
  ck(await ev(() => nextPathStep().i === 8 && $('lessons').children[0].dataset.l === '8'), 'prima lezione'); await ev(() => { startLesson(8); lesson.playing = false; });
  const steps = await ev(() => LESSONS[8].steps.length); for (let i = 0; i < steps; i++) { await p.waitForTimeout(120); ck(await ev(() => OV.on && $('ovInfo').style.visibility === 'hidden'), 'passo ' + i); await look('passo ' + i); await shot('l' + i); await p.click('#lNext'); }
  await ev(() => endLesson()); ck(await ev(() => nextPathStep().i === 0), 'secondo passo'); await ev(() => stopLesson());
  /* quiz: la risposta giusta cambia posto e viene riconosciuta */
  const pos = new Set(); for (let k = 0; k < 12; k++) { await ev(() => startQuiz()); pos.add(await ev(() => [...$('qa').children].findIndex(x => x.dataset.i === '0'))); } ck(pos.size > 1, 'risposte mescolate');
  await p.click('#qa [data-i="0"]'); ck(await ev(() => qScore === 1 && document.querySelector('#qa .good').dataset.i === '0'), 'risposta giusta'); await ev(() => $('dlg').close());
  await ev(() => setLevel('adv')); await p.waitForTimeout(200); ck(await ev(() => $('views').children.length === 6 && $('top').offsetHeight < 60), 'testata su una riga, livello avanzato'); await shot('adv');
  await c.close();
}));
await b.close(); console.log(`${n - bad}/${n}`); process.exit(bad ? 1 : 0);

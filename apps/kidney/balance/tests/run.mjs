/* node apps/kidney/balance/tests/run.mjs */
import { run, playDrill } from '../../../guide/tests/care.mjs';
await run('kidney/balance', async ({ p, ck, ev, shot, look }) => {
  ck(await ev(() => { for (let i = 0; i < 200; i++) for (const d of DAYS) { const e = d.mk(); if (e.some(x => !(x[3] >= 0) || !Number.isInteger(x[3]) || (x[2] !== 'no' && !x[3]) || x[1].length !== 2 || x[4].length !== 2)) return false; } return true; }), 'giornate');
  for (const d of [0, 1, 2]) { await ev(d => { Day.start(d); go('day'); }, d); const n = await ev(() => Day.S.ev.length);
    for (let i = 0; i < n; i++) { const e = await ev(() => Day.S.ev[Day.S.k]); if (i === 4) await shot('g' + d); if (!d && !i) { await p.click('[data-side="out"]'); await p.fill('#fm input', '1'); await p.keyboard.press('Enter'); continue; } await p.click(`[data-side="${e[2]}"]`); if (e[2] !== 'no') { await p.fill('#fm input', String(e[3])); await p.keyboard.press('Enter'); } }
    await shot('g' + d + '-chiudi'); await p.fill('#fb input', String(await ev(() => total(Day.S.ev).b))); await p.keyboard.press('Enter'); const s = await ev(() => [Day.S.ok, Day.S.fin, Day.S.p]); ck(s[0] === (d ? n : n - 1) && s[1] === true && s[2] === (d ? 100 : 90), 'giornata ' + d + ' ' + s); await look('giornata ' + d); await shot('g' + d + '-fine'); }
  await ev(() => go('calc')); let d = await playDrill(ev, 'sums'); ck(d.ok === 8, 'conti'); await ev(() => go('act')); d = await playDrill(ev, 'decide'); ck(d.ok === 8, 'decisioni');
});

/* node apps/cns/glasgow/tests/run.mjs */
import { run, playDrill } from '../../../guide/tests/care.mjs';
await run('cns/glasgow', async ({ p, ck, ev, shot, look }) => {
  ck(await ev(() => PEOPLE.every(c => (c.block === 'e' || EYE[c.e]) && (c.block === 'v' || VER[c.v]) && MOT[c.m]) && PEOPLE.filter(c => !c.block).every(c => gcs(c) >= 3 && gcs(c) <= 15) && prs([6, 3, 0, 1]) === 1), 'dati');
  await ev(() => { Exam.restart(); Exam.set(4); go('exam'); });
  for (let k = 0; k < 6; k++) { for (const x of ['look', 'speak', 'finger', 'trap', 'light']) { await p.click(`[data-do="${x}"]`); await p.waitForTimeout(k ? 60 : 1500); if (!k) await shot('esame-' + x); } await look('persona ' + k);
    const w = await ev(() => { const c = Exam.cur; return { e: c.block === 'e' ? 'NT' : c.e, v: c.block === 'v' ? 'NT' : c.v, m: c.m, p: c.block === 'e' ? 'NT' : prs(c.p) }; }); if (!k) w.v = 5; for (const q of 'evmp') await p.click(`[data-an="${q}:${w[q]}"]`); await p.click('#gC'); if (!k) await shot('esame-esito'); await p.click('#gN'); }
  ck(await ev(() => store.get('ex-gcs')) === 96, '23 giuste su 24'); await shot('esame-fine');
  for (const m of [5, 4, 3, 2]) { await ev(m => { mPh = 0; doActions('tab=motor;ms=' + m); }, m); await p.waitForTimeout(2600); await shot('m' + m); }
  await ev(() => doActions('tab=motor;ms=0')); let d = await playDrill(ev, 'motor'); ck(d.ok === 8, 'movimenti'); await ev(() => go('watch')); d = await playDrill(ev, 'watch'); ck(d.ok === 8, 'situazioni');
});

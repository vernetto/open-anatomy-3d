/* node apps/lung/oxygen/tests/run.mjs */
import { run, playDrill } from '../../../guide/tests/care.mjs';
await run('lung/oxygen', async ({ p, ck, ev, shot }) => {
  const r = await ev(() => ({ n: deliver('nasal', 2, 16).pct, nf: deliver('nasal', 2, 34).pct, v: deliver('venturi', 4, 16, 28).pct, v24: entr(24, 2), v60: entr(60, 15), low: deliver('venturi', 2, 40, 40).pct, m: deliver('mask', 3, 16).w.length, rs: deliver('reservoir', 15, 16).pct, rf: deliver('reservoir', 15, 40).pct, all: Object.keys(DEV).every(d => { for (let f = DEV[d].f[0]; f <= DEV[d].f[1]; f++) for (let q = 10; q <= 40; q++) for (const v of Object.keys(VEN)) { const x = deliver(d, f, q, +v).pct; if (!(x >= 21 && x <= 100)) return false; } return true; }) }));
  ck(r.n > 24 && r.n < 32 && r.nf < r.n && r.v === 28 && Math.round(r.v24) === 53 && Math.round(r.v60) === 30 && r.low < 40 && r.m === 1 && r.rs >= 85 && r.rf >= 60 && r.all, 'miscela ' + JSON.stringify(r));
  for (const d of ['nasal', 'mask', 'venturi', 'reservoir']) { await ev(() => go('dev')); await p.click(`[data-d="${d}"]`); await p.waitForTimeout(150); await shot(d); }
  let d = await ev(() => go('pick')) || await playDrill(ev, 'choose'); ck(d.ok === 10, 'scelte'); await ev(() => go('cyl')); d = await playDrill(ev, 'cylinder'); ck(d.ok === 6, 'bombola');
  ck(/^← .{5}/.test(await p.textContent("#back")), "ritorno al Polmone");
});

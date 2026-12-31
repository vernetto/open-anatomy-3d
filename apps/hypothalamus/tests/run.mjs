/* Prove di «L'ipotalamo capito davvero»: node apps/hypothalamus/tests/run.mjs  (dist/ servita su BASE; LG=it|en, PART=1|2|3, SHOT=cartella) */
import { run } from '../../guide/tests/care.mjs';
import { figure, part } from '../../kidney-explained/tests/figure.mjs';
await run('hypothalamus', async x => {
  const { p, ck, ev, look, shot } = x;
  if (part(1)) {
  /* termostato: il verso dei cambiamenti, che è quello che la scheda insegna */
  const h = await ev(() => Object.fromEntries(Object.entries(HEAT).map(([k, v]) => { const r = heatRun(v[1]); return [k, { a: r[89].T, e: r[180].T, m: Math.max(...r.map(y => y.T)), s: r[30].shiver, late: r[110].shiver }]; })));
  ck(h.febbre.s > 25 && h.febbre.a > 39.2 && h.febbre.e < 40, 'febbre'); ck(h.cura.e < 38, 'paracetamolo nella febbre'); ck(h.ghiaccio.e > 39.2 && h.ghiaccio.m < 40.2, 'il ghiaccio da solo non dura'); ck(h.sole.m < 38, 'lavoro al caldo'); ck(h.colpo.m > 40 && h.colpo.m < 43 && h.colpo.e > 39.5, 'colpo di calore');
  ck(Math.abs(h.colpopar.e - h.colpo.e) < .01, 'il paracetamolo non cambia il colpo di calore'); ck(h.colpoice.e < 38.5, 'raffreddare funziona'); ck(h.freddo.e > 36.3 && h.freddo.late > 25, 'stanza fredda');
  /* mappa: ogni nucleo si tocca, ha la sua figura, si usa da tastiera */
  await ev(() => go('map')); const nu = await ev(() => Object.keys(NU)); ck(nu.length === 10 && await ev(() => Object.keys(NU).every(k => KF.zones(3)[k])), 'zone dei nuclei');
  for (const k of nu) { await p.locator(`[data-hn="${k}"]`).first().click(); ck(await ev(k => H.n === k && document.querySelector('.hy-2 h3').textContent === t(NU[k][0]), k), 'nucleo ' + k); await look('nucleo ' + k); }
  await p.locator('[data-hn="arc"]').first().focus(); await p.keyboard.press('Enter'); ck(await ev(() => H.n === 'arc' && document.activeElement.dataset.hn === 'arc'), 'mappa da tastiera'); await p.click('#hyGo'); ck(await ev(() => tab === 'see' && V.f === 15), 'dalla mappa alla figura');
  /* assi: tutti i guasti, poi la serie */
  await ev(() => go('axes')); for (const a of await ev(() => Object.keys(AX))) { await p.click(`[data-hx="${a}"]`); for (const g of await ev(() => Object.keys(FAULTS))) { await p.click(`[data-hg="${g}"]`); await look(a + ' ' + g); } } await shot('assi');
  ck(await ev(() => APP.valid('asse', 'tiroide') && APP.valid('guasto', 'farmaco') && APP.valid('caso', 'colpo') && APP.valid('nucleo', 'pvn') && !APP.valid('caso', 'boh') && !APP.valid('boh', '1')), 'comandi delle schede');
  /* termostato: situazioni e comandi a mano */
  await ev(() => go('heat')); for (const c of await ev(() => Object.keys(HEAT))) { await p.click(`[data-hc="${c}"]`); await look('caso ' + c); await shot('caldo-' + c); } await p.click('[data-hk="ice"]'); ck(await ev(() => H.c === '' && par().ice === 1), 'spunta'); await look('situazione propria');
  }
  await figure(x, 27);
});

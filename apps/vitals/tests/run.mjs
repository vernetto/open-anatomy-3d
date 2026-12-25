/* Prove di Parametri vitali e NEWS2: node apps/vitals/tests/run.mjs  (dist/ servita su BASE) */
import { run, playDrill } from '../../guide/tests/care.mjs';
await run('vitals', async ({ p, ck, ev, shot }) => {
  /* NEWS2: estremi di ogni fascia della Chart 1 */
  const T = { rr: [[8, 3], [9, 1], [11, 1], [12, 0], [20, 0], [21, 2], [24, 2], [25, 3]], s1: [[91, 3], [92, 2], [93, 2], [94, 1], [95, 1], [96, 0]], sbp: [[90, 3], [91, 2], [100, 2], [101, 1], [110, 1], [111, 0], [219, 0], [220, 3]], hr: [[40, 3], [41, 1], [50, 1], [51, 0], [90, 0], [91, 1], [110, 1], [111, 2], [130, 2], [131, 3]], t: [[35, 3], [35.1, 1], [36, 1], [36.1, 0], [38, 0], [38.1, 1], [39, 1], [39.1, 2]] };
  for (const [k, a] of Object.entries(T)) for (const [v, s] of a) ck(await ev(([k, v]) => NEWS[k].f(v), [k, v]) === s, `NEWS2 ${k} ${v}`);
  for (const [v, o, s] of [[83, 1, 3], [84, 1, 2], [86, 1, 1], [88, 1, 0], [92, 1, 0], [93, 0, 0], [99, 0, 0], [93, 1, 1], [95, 1, 2], [97, 1, 3]]) ck(await ev(([v, o]) => NEWS.s2.f(v, o), [v, o]) === s, `scala 2 ${v} O2 ${o}`);
  for (const [k, tot, lv] of [['ok', 0, 0], ['red', 3, 2], ['sepsis', 15, 4]]) { const r = await ev(k => newsScore(PRESET[k]), k); ck(r.tot === tot && r.lv === lv, `${k}: ${r.tot} livello ${r.lv}`); }
  /* pressione: si gonfia tenendo premuto, si sgonfia con la valvola, si scrivono i valori */
  await ev(() => { store.set('bpDone', []); go('bp'); }); await p.click('[data-bp="0"]'); await p.click('[data-cuff="m"]');
  const box = await p.locator('#bpPump').boundingBox(); await p.mouse.move(box.x + 30, box.y + 15); await p.mouse.down(); await p.waitForFunction(() => BP.p > 152, null, { timeout: 60000 }); await p.mouse.up(); const top = await ev(() => BP.p); ck(top > 150, 'gonfiaggio ' + top);
  await ev(() => { BP.valve = 2.5; }); await p.waitForFunction(() => BP.p < 118 && kor(BP.p), null, { timeout: 60000 }); await p.check('#bpShow'); await p.waitForTimeout(300); ck(!!(await p.textContent('#bpPh')), 'fase a video'); await shot('bp-toni');
  await p.fill('#bpS', '122'); await p.fill('#bpD', '76'); await p.click('#bpForm button'); ck(await p.locator('#bpFb .cx-ok').count() === 1, 'misura corretta: ' + await p.textContent('#bpFb'));
  await ev(() => { V.bp.i = 3; V.bp.cuff = 's'; bpReset(); render(); }); await p.fill('#bpS', '146'); await p.fill('#bpD', '94'); await p.click('#bpForm button'); ck(/gap|buco/.test(await p.textContent('#bpFb')), 'buco auscultatorio');
  ck(await ev(() => { V.bp.i = 3; V.bp.cuff = 's'; return [kor(185), kor(175), kor(155), kor(120), kor(90)].join(); }) === await ev(() => ['', kor(175), 'gap', kor(120), ''].join()), 'fasi di Rosa');
  ck(await ev(() => { V.bp.i = 2; V.bp.cuff = 's'; const a = eff().sys; V.bp.cuff = 'l'; return a - eff().sys; }) === 10, 'bracciale piccolo sovrastima');
  /* conteggio */
  await ev(() => { APP.action('sub', 'pulse'); V.pulse = 0; go('signs'); }); await p.click('[data-dur="15"]'); await p.click('#cntGo'); await p.waitForSelector('#cntN', { timeout: 40000 }); const n = await ev(() => CNT.done.n); ck(n >= 14 && n <= 21, 'battiti in 15 s: ' + n);
  await p.fill('#cntN', String(n)); await p.click('#cntF button'); ck(await p.locator('.cx-ok').count() === 1, 'conteggio accettato');
  await p.click('[data-sub="breath"]'); await p.click('[data-br="1"]'); await p.click('[data-dur="15"]'); await p.click('#cntGo'); await p.waitForSelector('#cntN', { timeout: 40000 }); const r = await ev(() => CNT.done.n); ck(r >= 6 && r <= 8, 'atti in 15 s: ' + r); await shot('respiro');
  await p.click('[data-sub="sat"]'); await p.click('[data-st="3"]'); await p.click('[data-sa="1"]'); ck(await p.locator('[data-sa="1"].bad').count() === 1, 'trappola del CO'); await p.waitForTimeout(1500); await shot('sat'); await p.click('[data-sub="temp"]'); await shot('temp');
  /* serie */
  await ev(() => doActions('tab=pain;psub=pick')); let d = await playDrill(ev, 'pain'); ck(d.ok === d.n && d.best === 100, 'serie dolore ' + JSON.stringify(d));
  for (const k of ['faces', 'flacc', 'painad']) { await ev(k => doActions('tab=pain;psub=scales;scale=' + k), k); await shot(k); } await p.click('[data-ob="painad.2.2"]'); ck(/2\/10/.test(await p.textContent('#main')), 'PAINAD');
  await ev(() => doActions('tab=news;nsub=drill')); await shot('news-serie'); for (let i = 0; i < 6; i++) { d = await playDrill(ev, 'news'); ck(d.ok === d.n, 'serie NEWS2 ' + JSON.stringify(d)); } d = await playDrill(ev, 'news', false); ck(d.ok === 0, 'errori contati');
});

/* node apps/pressure/wounds/tests/run.mjs */
import { run, playDrill } from '../../../guide/tests/care.mjs';
await run('pressure/wounds', async ({ p, ck, ev, shot }) => {
  ck(await ev(() => [[1, 0, 0, 0], [0, 0, 0, 0], [1, 1, 0, 0], [1, 0, 1, 0], [0, 0, 0, 1]].map(([v, k, h, f]) => drainState({ v, k, h, f })[1]).join()) === '1,0.15,0,0.3,0', 'stati del drenaggio');
  await ev(() => doActions('tab=drain;ds=run;v=1;k=0;h=0;f=0')); await shot('d1'); await p.click('[data-t1="k"]'); await shot('d2'); await p.click('[data-t1="k"]'); await p.click('[data-t1="h"]'); await shot('d3'); await p.click('[data-t1="h"]'); await p.click('[data-t1="f"]'); await shot('d4'); ck(await ev(() => V.v) === 0, 'pieno non aspira'); await p.click('[data-t1="v"]'); ck(await p.locator('#main .cx-ok').count() === 1, 'riparte');
  await p.click('[data-sub="sit"]'); let d = await playDrill(ev, 'drain'); ck(d.ok === 8, 'drenaggi');
  for (const u of ['ven', 'art', 'neu']) { await ev(u => doActions('tab=leg;us=cmp;u=' + u), u); await shot(u); }
  await p.click('[data-sub="quiz"]'); d = await playDrill(ev, 'ulcer'); ck(d.ok === 9, 'ulcere'); await p.click('[data-sub="abpi"]'); await shot('abpi'); d = await playDrill(ev, 'abpi'); ck(d.ok === 5, 'indice');
  await ev(() => doActions('tab=sterile;ss=order')); for (let i = 0; i < 10; i++) await p.click(`#or-dress [data-s="${i}"]`); ck(await ev(() => store.get('ex-dress')) === 100, 'passi'); await p.click('[data-sub="field"]'); d = await playDrill(ev, 'field'); ck(d.ok === 8, 'campo');
});

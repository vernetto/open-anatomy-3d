/* Prove di Mani, guanti e isolamenti: node apps/hands/tests/run.mjs  (dist/ servita su BASE) */
import { run, playDrill } from '../../guide/tests/care.mjs';
await run('hands', async ({ p, ck, ev, shot }) => {
  /* scene: percorso giusto = 100 % e stanza pulita; tutto saltato = 0 % e macchie */
  for (let s = 0; s < 3; s++) {
    await ev(s => doActions('tab=room;uv=0;sc=' + s), s); const n = await ev(() => scn().st.length);
    for (let i = 0; i < n; i++) { const d = await ev(() => { const c = cur(); return !c.m ? 'none' : c.soap ? 'soap' : 'gel'; }); await p.click(`[data-do="${d}"]`); }
    ck(await ev(() => roomScore()) === 100, 'scena ' + s); await p.click('#uv'); ck(/nessuna traccia|no traces/.test(await p.textContent('#roomFig')), 'stanza pulita ' + s); if (!s) await shot('stanza-pulita'); await p.click('#rs');
    for (let i = 0; i < n; i++) await p.click('[data-do="none"]'); ck(await ev(() => roomScore()) === 0, 'scena saltata ' + s); if (s === 1) await shot('stanza-uv');
  }
  ck(await ev(() => store.get('ex-room')) === 100, 'scene registrate'); await ev(() => { doActions('sc=2'); }); await p.click('[data-do="gel"]'); await p.click('[data-do="gel"]'); ck(await p.locator('#main .cx-warn').count() === 1, 'gel contro le spore');
  const ord = async (id, n) => { for (let i = 0; i < n; i++) await p.click(`#or-${id} [data-s="${i}"]`); };
  await ev(() => go('rub')); await p.click('#rbG'); await ord('rub', 7); ck(await ev(() => store.get('ex-rub')) === 100, 'ordine frizione'); await p.waitForTimeout(1200); await shot('frizione'); await p.waitForFunction(() => !RB.on, null, { timeout: 60000 }); ck(await ev(() => store.get('rubT')), 'cronometro');
  await ev(() => doActions('tab=ppe;psub=don')); await p.click('[data-sub="don"]'); await ord('don', 5); await p.waitForTimeout(60); ck(await ev(() => PP.on.size) === 5, 'vestito: ' + await ev(() => [...PP.on].join())); await shot('vestito');
  await p.click('[data-sub="doff"]'); await p.click('#or-doff [data-s="3"]'); await p.waitForTimeout(60); ck(await ev(() => PP.dirt.length) > 0 && await p.locator('#ppM .cx-warn').count() === 1, 'contaminazione'); await shot('svestirsi-errore'); await ord('doff', 5); await p.waitForTimeout(60); ck(await ev(() => PP.on.size) === 0 && await ev(() => store.get('ex-doff')) === 83, 'svestito ' + await ev(() => store.get('ex-doff')));
  await ev(() => doActions('tab=prec;csub=dis')); let d = await playDrill(ev, 'dis'); ck(d.ok === 12, 'infezioni'); await ev(() => doActions('csub=gloves')); d = await playDrill(ev, 'gloves'); ck(d.ok === 10, 'guanti'); await shot('guanti');
});

/* Prove di Radioterapia e radioprotezione: node apps/radiation/tests/run.mjs  (dist/ servita su BASE) */
import { run, playDrill } from '../../guide/tests/care.mjs';
await run('radiation', async ({ p, ck, ev, shot, look }) => {
  const wait = ms => p.waitForTimeout(ms);
  const bad = await ev(() => { const o = [], near = (a, b, e, s) => { if (Math.abs(a - b) > e) o.push(`${s}: ${a}`); };
    /* fisica: inverso del quadrato, tempo, piombo (NIST: 0,5 mm fermano meno di un decimo a 511 keV e gran parte a 140), decadimento */
    for (const s in SRC) { near(dRate(s, 2) / dRate(s, 1), .25, 1e-9, 'quadrato ' + s); near(doseOf(s, 1, 30, 'no') / doseOf(s, 1, 60, 'no'), .5, 1e-9, 'tempo ' + s); let l = 1.1; for (const h in SHIELD) { const q = passes(s, h); if (!(q <= l)) o.push('schermo ' + s + h); l = q; } }
    near(dRate('fdg', 1), 23.5, .01, 'FDG'); near(dRate('tc', 1), 23.8, .01, 'Tc'); near(dRate('iod', 1), 144.3, .01, 'iodio');
    if (!(passes('fdg', 'ap') > .9) || !(passes('tc', 'ap') < .3)) o.push('camice'); near(left('tc', 24), 6.25, .01, 'Tc 24 h'); if (left('tc', 60) >= .1 || left('f', 18.3) >= .1 || left('i', 1930) >= .1) o.push('dieci emivite');
    near(DAYBG, 6.57, .02, 'fondo'); if (LIM[0][1] !== 20 || LIM[0][2] !== 1 || LIM[1][1] !== 20 || LIM[1][2] !== 15 || LIM[2][1] !== 500 || LIM[2][2] !== 50) o.push('limiti');
    /* fasci: più direzioni, meno dose fuori e più tessuto a bassa dose */
    const M = [1, 4, 7, 36].map(calcMap); if (!(M[0].max > 100 && M[1].max < M[0].max && M[2].max < M[1].max && M[3].max <= M[2].max)) o.push('fasci ' + M.map(m => m.max)); if (!(M[3].low > M[0].low)) o.push('bassa dose ' + M.map(m => m.low));
    for (const s in SHIFT) SHIFT[s].a.forEach((a, i) => { if (!a[2].length || a[2].some(k => !PLACE[k])) o.push('turno ' + s + i); });
    for (const A of [SPILL, RTP]) A.forEach((x, i) => { if (x.length !== 4 || x.some(y => !y)) o.push('passi ' + i); });
    for (let i = 0; i < 80; i++) { const q = calcGen(i); if (!(q.num > 0) || q.steps.some(s => s.length !== 2) || !t(q.steps[1]).includes(Care.num(q.num, 2))) o.push('conto ' + JSON.stringify(q)); }
    return [...new Set(o)]; }); bad.forEach(b => ck(false, b));
  for (const k of ['a', 'b', 'x', 'g']) { await ev(k => doActions('tab=rad;rs=type;ty=' + k), k); await wait(900); await look('tipo ' + k); await shot('tipo-' + k); }
  await ev(() => doActions('tab=rad;rs=scale')); for (let i = 0; i < 8; i++) { await p.click(`#scF [data-sc="${i}"] text`); await look('scala ' + i); } await shot('scala');
  for (const [so, d, tm, sh] of [['fdg', 1, 15, 'no'], ['fdg', 2, 15, 'no'], ['tc', .5, 10, 'ap'], ['iod', 3, 20, 'thick'], ['iod', 5, 60, 'scr']]) { await ev(x => doActions('tab=safe;ps=sim;so=' + x[0] + ';d=' + x[1] + ';tm=' + x[2] + ';sh=' + x[3]), [so, d, tm, sh]); await wait(150); await look('sim ' + so + d); await shot(`sim-${so}-${d}-${sh}`); }
  await p.locator('#rD').fill('1'); await p.locator('#rT').fill('60'); await ev(() => doActions('so=fdg;sh=no')); ck(/23[.,]5 µSv/.test(await p.locator('#siO').innerText()), 'cursori del simulatore');
  for (const k of ['no', 'some', 'two', 'ring']) { await ev(k => doActions('tab=safe;ps=dosi;ap=' + k), k); await look('dosimetro ' + k); await shot('dosi-' + k); }
  await ev(() => doActions('tab=safe;ps=lim')); await look('limiti'); await shot('limiti');
  for (const pk of ['bone', 'pet']) { await ev(k => { doActions('tab=ward;ws=path;pk=' + k + ';pi=0'); }, pk); for (let i = 0; i < 5; i++) { await look(pk + i); await p.click('#paN'); } ck(await p.locator('#paN').isDisabled(), 'fine percorso'); await shot('percorso-' + pk); }
  for (const [k, h] of [['f', 4], ['tc', 24], ['i', 1920]]) { await ev(x => doActions(`tab=ward;ws=decay;dk=${x[0]};h=${x[1]}`), [k, h]); await look('decade ' + k); await shot('decade-' + k); }
  await ev(() => doActions('tab=ward;ws=room;rm=0')); for (let i = 0; i < 9; i++) { await p.click(`#roF [data-rm="${i}"] text`); await look('stanza ' + i); } await shot('stanza');
  /* turno: scelte giuste 100 %, tutto accanto al letto vale poco */
  for (const s of ['iod', 'bone']) { await ev(s => doActions('tab=ward;ws=shift;sk=' + s), s); await shot('turno-' + s); const A = await ev(s => SHIFT[s].a.map(a => a[2][0]), s); ck(await p.locator('#shG').isDisabled(), 'prima si sceglie'); for (const [i, k] of A.entries()) await p.click(`[data-sp="${i}|${k}"]`); await p.click('#shG'); await look('turno ' + s); await shot('turno-' + s + '-fine'); ck(await ev(() => shScore(V.S)) === 100, 'turno ' + s);
    await p.click('#shA'); for (let i = 0; i < 7; i++) await p.click(`[data-sp="${i}|bed"]`); await p.click('#shG'); ck(await ev(() => shScore(V.S)) < 70, 'tutto accanto ' + s); } ck(await ev(() => store.get('ex-shift')) === 100, 'due turni');
  for (const n of [1, 2, 4, 7, 36]) { await ev(n => doActions('tab=rt;rt=beam;nb=' + n), n); await wait(200); await look('fasci ' + n); await shot('fasci-' + n); }
  for (const k of ['hdr', 'ldr', 'perm']) { await ev(k => doActions('tab=rt;rt=brachy;bk=' + k), k); await wait(700); await look('brachi ' + k); await shot('brachi-' + k); }
  for (const k of await ev(() => ZONE.map(z => z[0]))) { await ev(() => doActions('tab=side;es=body')); await p.click(`#boF [data-bz="${k}"] circle:last-child`); ck(await ev(() => V.bz) === k, 'zona ' + k); await look('zona ' + k); } await shot('zone');
  for (let g = 0; g < 5; g++) { await ev(g => doActions('tab=side;es=skin;sg=' + g), g); await look('pelle ' + g); await shot('pelle-' + g); }
  for (const [id, cmd, n] of [['who', 'tab=rad;rs=who', 8], ['calc', 'tab=safe;ps=calc', 8], ['cls', 'tab=safe;ps=cls', 8], ['milk', 'tab=ward;ws=milk', 9], ['hot', 'tab=rt;rt=hot', 8], ['skin', 'tab=side;es=skd', 6], ['dec', 'tab=side;es=dec', 9]]) { await ev(c => doActions(c), cmd); await look('serie ' + id); await shot('serie-' + id); const d = await playDrill(ev, id); ck(d.ok === n, 'serie ' + id + ' ' + d.ok); }
  for (const [id, cmd, n] of [['spill', 'tab=ward;ws=spill', 7], ['rtp', 'tab=rt;rt=path', 8]]) { await ev(c => doActions(c), cmd); await shot('passi-' + id); for (let i = 0; i < n; i++) await p.click(`#or-${id} [data-s="${i}"]`); await look('passi ' + id); await shot('passi-' + id + '-fine'); ck(await ev(i => store.get('ex-' + i), id) === 100, 'passi ' + id); }
});

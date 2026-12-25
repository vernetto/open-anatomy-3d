/* Prove di Stomie: la cura pratica: node apps/stoma/tests/run.mjs  (dist/ servita su BASE) */
import { run, playDrill } from '../../guide/tests/care.mjs';
await run('stoma', async ({ p, ck, ev, shot, look }) => {
  const bad = await ev(() => { const o = [], no = (c, m) => { if (!c) o.push(m); };
    /* modello del foro: l'anello cresce, il danno cresce, l'ileo irrita più del sigma */
    for (const s in SITE) { let b = -1; for (let x = -4; x <= 12; x++) { const h = HARM(s, x); no(h >= b, `danno ${s} ${x}`); b = h; if (x <= 2) no(h === 0, `foro giusto ${s}`); } no(HARM('ileo', 8) >= HARM(s, 8), 'ileo ' + s); }
    no(HARM('ileo', 8) > HARM('sig', 8), 'ileo > sigma'); no(Math.abs(ringArea(30, 2) - Math.PI / 4 * (32 * 32 - 900)) < 1e-6 && ringArea(30, -2) === 0, 'anello');
    no(SIZE(1) > 40 && SIZE(42) < 29 && SIZE(60) >= 28, 'misura'); for (let g = 2; g < 61; g++) no(SIZE(g) < SIZE(g - 1), 'si restringe');
    /* disegno del sito: quello ideale passa, i siti sbagliati no */
    for (const k in MARK) { no(siteJudge(k, ...MARK[k].ideal).every(j => j[1]), 'ideale ' + k + ' ' + siteJudge(k, ...MARK[k].ideal).map(j => +j[1])); for (const q of [[180, 210], [180, 236], [72, 278], [90, 160], [360 - MARK[k].ideal[0], MARK[k].ideal[1]]]) no(!siteJudge(k, ...q).every(j => j[1]), `sito sbagliato ${k} ${q}`); }
    no(!siteJudge('b', 147, 280).every(j => j[1]), 'Lina in basso'); no(!siteJudge('c', 120, 285).every(j => j[1]), 'Piero sulla cicatrice');
    /* DET */
    const d = (D, E, T) => detSum({ D, E, T }); no(d([0, 1], [40, 2], [10, 1]) === 0, 'det zero'); no(d([100, 2], [100, 2], [100, 2]) === 15, 'det 15'); no(d([40, 1], [15, 1], [0, 1]) === 5, 'det 5'); no(areaPt(25) === 2 && areaPt(24) === 1 && areaPt(50) === 2 && areaPt(51) === 3, 'aree');
    for (const h in HGT) for (const f of ['flat', 'conv']) no(fitJudge(h, f)[1].length === 2, 'tenuta'); no(lookJudge('ros', 20, 2)[0] === 0 && lookJudge('dus', 20, 1)[0] === 2 && lookJudge('ros', -5, 9)[0] === 1 && lookJudge('ros', 70, 9)[0] === 1, 'guardare');
    for (const k in SC) { const A = SC[k].a; no(Object.keys(A).length === 9, 'azioni ' + k); no(A[SC[k].rv], 'rivela ' + k); no(!SC[k].see || A[SC[k].see], 'vedi ' + k); for (const [a, x] of Object.entries(A)) { for (const s of [x.t, x.s, x.x, x.w]) if (s != null) no(s.split('|').length === 2, `testo ${k}/${a}`); no(!x.r || x.w, `w ${k}/${a}`); (x.r || []).forEach(y => no(A[y] && A[y].g, `requisito ${k}/${a}/${y}`)); no(!x.g || x.t, `t ${k}/${a}`); no(x.g || x.s || x.x, `vuota ${k}/${a}`); } }
    return [...new Set(o)]; }); bad.forEach(b => ck(false, b));
  for (const [id, cmd, n] of [['look', 'tab=why;ws=quiz', 10], ['kit', 'tab=bag;bs=kit', 8], ['num', 'tab=bag;bs=num', 8], ['les', 'tab=skin;ks=les', 9], ['sacs', 'tab=skin;ks=sacs', 7], ['det', 'tab=skin;ks=detq', 6], ['now', 'tab=live;ls=now', 10], ['food', 'tab=live;ls=food', 10]]) { await ev(c => doActions(c), cmd); await look('serie ' + id); await shot('serie-' + id); const d = await playDrill(ev, id); ck(d.ok === n, `serie ${id} ${d.ok}/${n}`); }
  for (const [id, cmd, n] of [['change', 'tab=bag;bs=steps', 12], ['irri', 'tab=bag;bs=irr', 9]]) { await ev(c => doActions(c), cmd); await shot('passi-' + id); for (let i = 0; i < n; i++) await p.click(`#or-${id} [data-s="${i}"]`); ck(await ev(i => store.get('ex-' + i), id) === 100, 'passi ' + id); }
  for (const s of ['ileo', 'right', 'trans', 'sig', 'uro']) { await ev(s => doActions('tab=why;ws=out;x=10;site=' + s), s); await look('sede ' + s); await shot('sede-' + s); } await ev(() => doActions('x=-4;site=ileo')); await shot('sede-stretto'); await ev(() => doActions('x=2')); await shot('sede-giusto');
  await p.click('#main circle[data-site="sig"]'); ck(await ev(() => V.site) === 'sig', 'clic sulla sede');
  for (const l of ['loop', 'end']) { await ev(l => doActions('ws=loop;loop=' + l), l); await look('canne'); await shot('canne-' + l); }
  for (const [n, c] of [['g2', 'tint=ros;h=20;day=2'], ['g42', 'tint=ros;h=20;day=42'], ['nero', 'tint=nero;h=12;day=3'], ['pal', 'tint=pal;h=20;day=5'], ['ret', 'tint=ros;h=-8;day=20'], ['pro', 'tint=ros;h=75;day=60']]) { await ev(c => doActions('ws=look;' + c), c); await look('aspetto ' + n); await shot('aspetto-' + n); }
  /* disegno del sito, con clic veri e tre posizioni */
  for (const k of ['a', 'b', 'c']) { await ev(k => doActions('ws=mark;mk=' + k), k); await look('sito ' + k); const q = await ev(k => { const r = $('mkS').getBoundingClientRect(), s = Math.min(r.width / 740, r.height / 400), m = MARK[k].ideal; return [r.left + (r.width - 740 * s) / 2 + m[0] * s, r.top + (r.height - 400 * s) / 2 + m[1] * s]; }, k); await p.mouse.click(...q); ck(await ev(k => V.mp && Math.hypot(V.mp[0] - MARK[k].ideal[0], V.mp[1] - MARK[k].ideal[1]) < 3, k), 'clic sito ' + k); ck(!(await ev(k => store.get('mkok', {})[k], k)), 'non basta da distesa ' + k); await p.click('[data-pos="sit"]'); await shot('sito-' + k + '-seduta'); await p.click('[data-pos="up"]'); await shot('sito-' + k + '-piedi'); ck(await ev(k => store.get('mkok', {})[k], k) === 1, 'sito ' + k); }
  ck(await ev(() => store.get('ex-mark')) === 100, 'tre siti');
  for (const h of ['up', 'flush', 'low']) for (const f of ['flat', 'conv']) { await ev(c => doActions(c), `tab=bag;bs=fit;fh=${h};fp=${f}`); await look('tenuta'); await shot(`tenuta-${h}-${f}`); }
  for (const k of ['ok', 'cont', 'all', 'strip', 'fung', 'foll', 'ulc', 'pg', 'hyp']) { await ev(k => doActions('tab=skin;ks=atlas;sk=' + k), k); await look('pelle ' + k); await shot('pelle-' + k); }
  for (const c of ['D=40,1;E=15,1;T=0,1', 'D=100,2;E=60,2;T=30,2', 'D=0,1;E=0,1;T=0,1']) { await ev(c => doActions('ks=det;' + c), c); await look('det'); await shot('det-' + c.replace(/\W/g, '')); }
  for (const k of ['ede', 'nec', 'sep', 'ret', 'pro', 'her', 'ste', 'ble']) { await ev(k => doActions('tab=live;ls=comp;cp=' + k), k); await look('complicanza ' + k); await shot('compl-' + k); }
  /* le sei persone, con i pulsanti, nel modo giusto: 100 % */
  const win = { a: ['look', 'call', 'vit', 'clear', 'note'], b: ['meas', 'vit', 'call', 'lim', 'ors', 'med'], c: ['off', 'sit', 'wash', 'cut', 'conv', 'back'], d: ['ask', 'look', 'vit', 'big', 'nofo', 'call'], e: ['vit', 'ask', 'call', 'samp', 'lab', 'abx'], f: ['ask', 'pace', 'show', 'teach', 'life', 'kit'] };
  for (const k in win) { await ev(k => doActions('tab=live;ls=sim;sc=' + k), k); await look('sim ' + k); await shot('sim-' + k + '-0'); for (const [i, a] of win[k].entries()) { await p.click(`[data-do="${a}"]`); await look(`sim ${k} ${a}`); if (i === 2) await shot('sim-' + k + '-1'); } const r = await ev(() => ({ e: V.R.end, s: V.R.score })); ck(r.e && r.s === 100, `persona ${k}: ${JSON.stringify(r)}`); await shot('sim-' + k + '-2'); }
  ck(await ev(() => store.get('ex-sim')) === 100, 'sei persone');
  /* errori pericolosi e mosse premature: segnalati, senza progresso */
  const err = await ev(() => Object.keys(SC).flatMap(k => Object.entries(SC[k].a).filter(([, x]) => x.x || x.r && !x.soft).map(([a]) => [k, a])));
  for (const [k, a] of err) { await ev(k => doActions('tab=live;ls=sim;sc=' + k), k); await p.click(`[data-do="${a}"]`); const r = await ev(() => [V.R.err, Object.keys(V.R.done).length]); ck(r[0] === 1 && r[1] === 0, `errore ${k}/${a} ${r}`); ck(await p.locator('#stLog .cx-warn').count() === 1, 'avviso ' + k + a); }
  for (const k of ['b', 'd', 'e']) { await ev(k => doActions('tab=live;ls=sim;sc=' + k), k); await p.click('[data-do="call"]'); ck(await ev(() => V.R.err === 0 && !V.R.done.call && V.R.log.length === 1), 'chiamata precoce ' + k); }
  console.log('errori provati:', err.length);
});

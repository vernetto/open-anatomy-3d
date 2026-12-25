/* Prove di Accesso venoso e infusione: node apps/cannula/tests/run.mjs  (dist/ servita su BASE) */
import { run, playDrill } from '../../guide/tests/care.mjs';
await run('cannula', async ({ p, ck, ev, shot }) => {
  await ev(() => doActions('tab=vein;vs=g')); await p.locator('[data-gg="0"]').click(); ck(await ev(() => GAU[V.g].g) === 14, 'calibro dal disegno'); await p.locator('[data-gg="3"]').click(); await shot('calibri');
  await p.click('[data-sub="who"]'); let d = await playDrill(ev, 'choose'); ck(d.ok === 10, 'serie scelte');
  /* 3D: la dimostrazione di ogni passo arriva allo stato giusto */
  const st = () => ev(() => ({ ph: C3.st.phase, fl: C3.st.flash, rd: C3.ready(), th: C3.st.through, d: C3.st.depth, log: C3.st.log.map(l => l.id) }));
  for (const [k, f] of [[1, s => s.ph === 'needle' && s.d === 0], [2, s => s.fl && !s.rd], [3, s => s.rd && !s.th], [4, s => s.ph === 'cath']]) { await ev(k => doActions('tab=insert;is=3d;c3=demo' + k), k); await p.waitForTimeout(150); const s = await st(); ck(f(s), 'dimostrazione ' + k + ' ' + JSON.stringify(s)); await shot('3d-' + k); }
  /* da soli, con i pulsanti: laccio, pelle, clic vero sul braccio, avanzamento a millimetri */
  await p.click('[data-c3="new"]'); await p.click('[data-c3="tq"]'); await p.click('[data-c3="anchor"]');
  const xy = await ev(() => { const h = C3.demoPoint(), q = C3.eng.toScreen(h.point), c = $('c3'), r = c.getBoundingClientRect(); return [r.left + q[0] * r.width / c.width, r.top + q[1] * r.height / c.height]; });
  await p.mouse.click(xy[0], xy[1]); let s = await st(); ck(s.ph === 'needle', 'clic sulla pelle ' + s.ph);
  const ang = v => ev(v => { const e = $('c3a'); e.value = v; e.oninput(); }, v); await ang(18);
  for (let i = 0; i < 24 && !(await st()).fl; i++) await p.click('[data-c3="fw"]'); s = await st(); ck(s.fl, 'reflusso con i pulsanti ' + JSON.stringify(s)); await shot('reflusso');
  await ang(8); for (let i = 0; i < 9 && !(s = await st()).rd; i++) await p.click('[data-c3="fw"]'); ck((await st()).rd, 'cannula nel lume ' + JSON.stringify(await st()));
  await p.click('[data-c3="slide"]'); await p.click('[data-c3="tq"]'); await p.click('[data-c3="press"]'); await p.click('[data-c3="pull"]'); await p.click('[data-c3="flush"]'); ck(await ev(() => store.get('ex-insert')) >= 80, 'inserimento registrato ' + await ev(() => store.get('ex-insert') + ' ' + C3.st.log.map(l => l.id))); await shot('3d-fine');
  /* errori: senza trazione la vena scappa, dritto in fondo la si trapassa, cannula troppo presto */
  const err = await ev(() => { const o = {}; C3.reset(); C3.tq(); let h = C3.demoPoint(); C3.pick(h.point, h.normal); for (let i = 0; i < 30; i++) C3.advance(.5); o.roll = C3.st.log.some(l => l.id === 'roll'); C3.reset(); C3.tq(); C3.anchor(); h = C3.demoPoint(); C3.pick(h.point, h.normal); for (let i = 0; i < 40 && !C3.st.flash; i++) C3.advance(.3); C3.slide(); o.early = C3.st.log.some(l => l.id === 'early') || C3.st.phase === 'cath'; C3.reset(); C3.tq(); C3.anchor(); h = C3.demoPoint(); C3.pick(h.point, h.normal); C3.angle(35); for (let i = 0; i < 40; i++) C3.advance(.5); o.through = C3.st.through || C3.st.log.some(l => l.kind === 'bad'); return o; }); ck(err.roll && err.early && err.through, 'errori riconosciuti ' + JSON.stringify(err)); await shot('3d-errore');
  await p.click('[data-sub="order"]'); for (let i = 0; i < 13; i++) await p.click(`#or-steps [data-s="${i}"]`); ck(await ev(() => store.get('ex-steps')) === 100, 'passi in ordine'); await shot('passi');
  for (const k of ['v0', 'v2', 'v4', 'v5', 'inf', 'ext', 'hem']) { await ev(k => doActions('tab=site;cs=look;site=' + k), k); await shot('sito-' + k); }
  await p.click('[data-sub="drill"]'); await shot('sito-esercizio'); d = await playDrill(ev, 'site'); ck(d.ok === 9, 'serie siti');
}, { gl: true });

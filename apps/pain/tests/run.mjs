/* Prove di Dolore: node apps/pain/tests/run.mjs  (dist/ servita su BASE; LG=it|en, SHOT=cartella) */
import { run, playDrill } from '../../guide/tests/care.mjs';
await run('pain', async ({ p, ck, ev, shot, look }) => {
  /* dati: ogni passo ha figura, testi doppi, fonti; ogni vista del cervello ha cinque momenti */
  const bad = await ev(() => { const o = [], two = (x, w) => { if (!Array.isArray(x) || x.length !== 2 || !x[0] || !x[1]) o.push('testo ' + w); };
    for (const k in TP) { const q = TP[k]; two(q.n, k); if (!APP.order.includes(q.tab)) o.push('scheda ' + k); if (!q.src.length || q.src.some(s => !SRC[s])) o.push('fonti ' + k); if (q.link && !LINKN[q.link]) o.push('link ' + k); if (!/^[1-5]+$/.test(q.g)) o.push('fasi ' + k); if (q.v.length > 6) o.push('passi ' + k); q.v.forEach((v, i) => { two(v.n, k + i); two(v.d, k + i); two(v.w, k + i); if (v.s) two(v.s, k + i); if (!v.fig().startsWith('<svg')) o.push('figura ' + k + i); }); }
    for (const k in BR_) { const x = BR_[k]; if (x.see.length !== 5 || x.lv.length !== 5) o.push('momenti ' + k); x.see.forEach(s => two(s, k)); two(x.care, k); }
    for (const k in SRC) if (!/^https:/.test(SRC[k][1]) || B(SRC[k][0]).length !== 2) o.push('fonte ' + k); const used = new Set(Object.values(TP).flatMap(q => q.src).concat(Object.values(BR_).flatMap(q => q.src))); for (const k in SRC) if (!used.has(k)) o.push('fonte mai usata ' + k);
    for (const s of SHIFT) if (s.o.length !== 3 || !s.o[0][3] || s.o[1][3] || s.o[2][3] || s.o.some(o => o[2] < 0 || o[2] > 3 || o[1] < 0 || o[1] > 10)) o.push('turno ' + s.h);
    /* dosi: nessun testo del modulo contiene quantità di farmaco */
    const all = JSON.stringify([TP, BR_, SHIFT, SAY, WHICH, RED, QUIZ, CASES, MANUAL, LESSONS]); (all.match(/\d+([.,]\d+)?\s?(mg|mcg|µg|microgram|milligramm[io]\b)[^\"|]{0,20}/gi) || []).forEach(x => o.push('dose nel testo: ' + x));
    /* effetto di un oppioide: la vena arriva prima della bocca */
    if (!(PF.effv(.33, 1 / 3) > .95 && PF.effv(.33, 1) < .7)) o.push('curve delle vie'); return o; }); bad.forEach(b => ck(false, b));
  /* nessuna scritta esce dal bordo o si sovrappone a un'altra */
  const cut = await ev(() => { const o = new Set(), box = document.createElement('div'); box.style.cssText = 'position:absolute;left:0;top:0;width:860px'; document.body.append(box);
    const see = (h, n) => { box.innerHTML = h; const v = box.querySelector('svg'); v.style.maxHeight = 'none'; const V = v.viewBox.baseVal, m = v.getScreenCTM().inverse(), R = []; for (const x of v.querySelectorAll('text')) { if (/^\p{Extended_Pictographic}/u.test(x.textContent)) continue; const b = x.getBoundingClientRect(), a = new DOMPoint(b.left, b.top).matrixTransform(m), c = new DOMPoint(b.right, b.bottom).matrixTransform(m); if (a.x < 2 || c.x > V.width - 2 || a.y < -2 || c.y > V.height + 2) o.add(`${n}: tagliata «${x.textContent}» ${Math.round(a.x)}–${Math.round(c.x)}, ${Math.round(a.y)}–${Math.round(c.y)}`);
        for (const [q, s] of R) if (Math.min(q[2], c.x) - Math.max(q[0], a.x) > 4 && Math.min(q[3], c.y) - Math.max(q[1], a.y) > 7) o.add(`${n}: «${x.textContent}» sopra «${s}»`); R.push([[a.x, a.y, c.x, c.y], x.textContent]); } };
    for (const k in TP) TP[k].v.forEach((v, i) => see(v.fig(), k + i)); for (const k in BR_) for (let i = 0; i < 5; i++) see(BR_[k].f(i), k + i); box.remove(); return [...o]; }); cut.forEach(c => ck(false, 'scritta ' + c));
  /* cervello: pulsanti e cursore */
  await ev(() => { localStorage.removeItem('pain-seen'); localStorage.removeItem('pain-path'); go('path'); });
  for (const k of await ev(() => Object.keys(BR_))) { await p.click(`[data-b="${k}"]`); for (let i = 0; i < 5; i++) { await p.click(`[data-lv="${i}"]`); ck(await ev(() => +document.querySelector('#apL').value) === i, 'cursore ' + k + i); await look('viaggio ' + k + i); await shot(`b-${k}${i}`); } } ck(await ev(() => store.get('ex-path')) === 100, 'viaggio completato');
  await p.focus('#apL'); await p.keyboard.press('ArrowLeft'); ck(await ev(() => V.lv) === 3, 'cursore da tastiera'); 
  /* argomenti: avanti fino in fondo, con i pulsanti */
  for (const tb of ['kinds', 'assess', 'meds', 'care']) { await ev(tb => { V.p[tb] = TK(tb)[0]; V.sh = 0; go(tb); }, tb); const n = await ev(tb => TK(tb).reduce((a, k) => a + TP[k].v.length, 0), tb); for (let i = 0; i < n; i++) { const w = await ev(tb => V.p[tb] + V.sh, tb); ck(await p.locator('.ap-ph .on').count() === 1, 'argomento evidenziato ' + w); await look(w); await shot('t-' + tb + String(i).padStart(2, '0') + '-' + w); if (i < n - 1) await p.click('#apF'); } ck(await p.isDisabled('#apF'), 'ultimo passo ' + tb); await p.click('#apB'); ck(!await p.isDisabled('#apF'), 'indietro ' + tb); ck(await ev(tb => store.get('ex-see-' + tb), tb) === 100, 'visti ' + tb); }
  /* esercizi */
  for (const [id, n] of [['say', 10], ['which', 8], ['red', 10]]) { await ev(c => doActions(c), 'tab=train;ts=' + id); await look('serie ' + id); await shot('serie-' + id); const d = await playDrill(ev, id); ck(d.ok === n && d.best === 100, 'serie ' + id + ' ' + d.ok); const e = await playDrill(ev, id, false); ck(e.ok === 0 && e.best === 100, 'serie sbagliata ' + id); }
  for (const [id, m] of [['dose', 8], ['sed', 7]]) { await ev(c => doActions(c), 'tab=train;ts=' + id); await look('ordine ' + id); for (let i = 0; i < m; i++) await p.click(`#or-${id} [data-s="${i}"]`); ck(await ev(i => store.get('ex-' + i), id) === 100, 'ordine ' + id); await shot('ordine-' + id); }
  /* il turno: sempre sbagliato, poi sempre giusto */
  await ev(() => { V.pick = []; doActions('tab=train;ts=shift'); }); for (const c of [1, 0]) { for (let i = 0; i < 6; i++) { await look('turno ' + i); if (!c) await shot('turno' + i); await p.click(`[data-c="${c}"]`); } const r = await ev(() => [Math.max(...course().map(q => q.s)), store.get('ex-shift', 0)]); await look('fine turno'); await shot('turno-fine-' + c); ck(c ? r[1] === 0 && r[0] === 3 : r[1] === 100 && r[0] === 1, 'turno ' + c + ' ' + r); await p.click('#apA'); }
  ck(await ev(() => !APP.valid('p', 'xx') && APP.valid('p', 'pca') && !APP.valid('zz', '1')), 'comandi');
});

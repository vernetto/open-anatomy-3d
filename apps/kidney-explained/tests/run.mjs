/* Prove di «Il rene capito davvero»: node apps/kidney-explained/tests/run.mjs  (dist/ servita su BASE; LG=it|en, SHOT=cartella) */
import { run } from '../../guide/tests/care.mjs';
await run('kidney-explained', async ({ p, ck, ev, shot, look }) => {
  /* dati: 18 figure, capitoli e domande in fila; ogni zona nominata dalla lezione esiste in quella figura */
  (await ev(() => { const o = []; if (LESSONS.length !== KF.n || KF.n !== 18) o.push('figure e lezioni'); for (let i = 0; i < KF.n; i++) { if (qs(i).length < 4) o.push('poche domande ' + (i + 1)); LESSONS[i].steps.forEach(s => { const m = /^tab=see;f=(\d+);z=(\S+)$/.exec(s.do); if (!m || +m[1] !== i + 1 || (m[2] !== '-' && !FIGZ[i][m[2]])) o.push('comando ' + s.do); }); }
    CASES.forEach(c => c.steps.forEach(s => { const m = /f=(\d+);z=(\S+)$/.exec(s.go); if (!m || (m[2] !== '-' && !FIGZ[m[1] - 1][m[2]])) o.push('caso ' + s.go); })); return o; })).forEach(x => ck(false, x));
  /* nessuna scritta fuori dal foglio, sopra un'altra o fuori dal suo riquadro */
  (await ev(() => { const o = [], d = document.createElement('div'); d.style.cssText = 'position:absolute;left:0;top:0;width:1600px'; document.body.append(d);
    for (let i = 0; i < KF.n; i++) { d.innerHTML = KF.svg(i, '', 'x'); d.firstChild.style.maxHeight = 'none'; const T = [...d.querySelectorAll('text')].map(e => [e.getBBox(), e.textContent]), K = [...d.querySelectorAll('rect[rx="18"]')].map(e => e.getBBox());
      T.forEach(([b, s], j) => { if (b.x < 12 || b.x + b.width > 1588 || b.y < 135 || b.y + b.height > 880) o.push(`${i + 1}: fuori «${s}»`); for (const [c, u] of T.slice(j + 1)) if (Math.min(b.x + b.width, c.x + c.width) - Math.max(b.x, c.x) > 3 && Math.min(b.y + b.height, c.y + c.height) - Math.max(b.y, c.y) > 9) o.push(`${i + 1}: «${s}» sopra «${u}»`);
        const cx = b.x + b.width / 2, cy = b.y + b.height / 2; for (const k of K) if (cx > k.x && cx < k.x + k.width && cy > k.y && cy < k.y + k.height && (b.x < k.x + 6 || b.x + b.width > k.x + k.width - 6)) o.push(`${i + 1}: esce dal riquadro «${s}»`); }); } d.remove(); return o; })).forEach(x => ck(false, x));
  /* le figure, le domande con i pulsanti, i progressi */
  await ev(() => { ['seen', 'right', 'ex-see'].forEach(k => localStorage.removeItem('kidney-explained-' + k)); doActions('tab=see;f=1;z=-'); });
  for (let f = 0; f < 18; f++) { await look('figura ' + (f + 1)); await shot('f' + String(f + 1).padStart(2, '0')); const n = await ev(f => qs(f).length, f);
    for (let k = 0; k < n; k++) { const c = await ev(() => QUIZ[qs(V.f)[V.q]].c); if (!f && !k) { await p.click(`[data-ko="${(c + 1) % 4}"]`); ck(await p.locator('.bad').count() === 1 && !(await ev(() => right().length)), 'risposta sbagliata'); await ev(() => { V.a = null; render(); }); } await p.click(`[data-ko="${c}"]`); ck(await p.locator('.opt.good').count() === 1, 'risposta giusta'); if (k < n - 1) await p.click('[data-kq="1"]'); }
    await look('risposta ' + (f + 1)); if (f < 17) await p.click(`.kx-2 [data-kf="${f + 1}"]`); }
  ck(await ev(() => right().length === QUIZ.length && store.get('ex-see') === 100) && await p.locator('.kx-n .ok').count() === 18, 'progressi');
  /* la lezione completa si ferma a fine figura per le domande, poi riprende dalla figura dopo; con le domande già fatte, o tolta la spunta, prosegue */
  const st = () => ev(() => ({ c: OALecture.state.c, play: OALecture.state.play, on: OALecture.state.on })), end = c => ev(c => { OALecture.goTo(0, c, OALecture.list[0].ch[c].s.length - 1); OALecture.state.f = 99; }, c), until = (f, w, a) => p.waitForFunction(f, a, { timeout: 25000 }).catch(() => ck(false, w));
  await ev(() => { store.set('right', []); localStorage.setItem('oa-voice', JSON.stringify({ rate: 2, off: true })); dispatchEvent(new StorageEvent('storage', { key: 'oa-voice' })); });
  await end(1); await until(() => V.wait === 1 && document.querySelector('.kx-wait'), 'la lezione non si ferma'); let s = await st(); ck(s.c === 1 && !s.play && s.on, 'ferma sulla figura 2'); await look('ferma'); await shot('ferma');
  ck(await ev(() => { const a = document.querySelector('.kx-wait').getBoundingClientRect(), b = OALecture.root.querySelector('.bar').getBoundingClientRect(); return a.bottom <= b.top; }), 'la barra copre le domande');
  for (let k = 0; k < 4; k++) { const c = await ev(() => QUIZ[qs(V.f)[V.q]].c); await p.click(`[data-ko="${c}"]`); await p.click(k < 3 ? '[data-kq="1"]' : '[data-kl]'); } await until(() => OALecture.state.c === 2 && OALecture.state.play, 'non riprende');
  await end(1); await until(() => OALecture.state.c === 2, 'domande già fatte: deve proseguire'); await end(3); await until(() => V.wait === 3 && document.querySelector('.kx-wait'), 'seconda fermata'); await p.click('[data-kl]'); await until(() => OALecture.state.c === 4, 'salta le domande');
  await ev(() => OALecture.toggle()); await p.click('#kxStop'); await end(5); await until(() => OALecture.state.c === 6, 'spunta tolta: deve proseguire'); await ev(() => { OALecture.close(); store.set('stop', true); render(); });
  await p.click('.kx-n [data-kf="4"]'); await p.click('#kxText'); ck(await p.locator('.kx-tx p').count() > 4, 'testo'); await p.click('#kxText'); await ev(() => doActions('tab=see;f=5;z=quindici')); ck(await p.locator('.kx-z').count() === 1, 'zona accesa'); await shot('zona');
  await p.click('#kxPlay'); ck(await ev(() => L.on && L.li === 4), 'ascolta'); await ev(() => stopLesson()); ck(await ev(() => !APP.valid('f', '19') && !APP.valid('z', 'boh') && APP.valid('f', '18')), 'comandi');
});

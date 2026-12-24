/* Tutto il modulo in Chrome: ogni passo di ogni lezione, casi, quiz, esercizi, 38 aperture, 12 nervi, neonato, manuale, nelle due lingue.
   PAGE=apps/cranium/index.html node apps/procedures/tests/run.mjs apps/cranium/tests/giro.mjs   (LANGS=it,en  W=1500 H=860  SHOTS=1) */
export default async ({ open, ev, shot, size, sleep, mouse, errors }) => {
  const W = +(process.env.W || 1500), H = +(process.env.H || 860), SH = !!process.env.SHOTS, bad = []; let n = 0; const ok = (x, m) => { n++; if (!x) { bad.push(m); console.log('✗ ' + m); } };
  const J = async x => JSON.parse(await ev(`JSON.stringify(${x})`)), pic = async (k, w = 60) => { if (SH) { await sleep(w); await shot(k + '_' + W, false); } };
  for (const lg of (process.env.LANGS || 'it,en').split(',')) {
    await size(W, H); await open('lang=' + lg); await ev(`localStorage.clear();voiceOn=false;go('explore')`); for (let i = 0; i < 300 && !(await ev('skOn===2')); i++) await sleep(300); await ev('SK.st.instant=1');
    const wide = `document.documentElement.scrollWidth>innerWidth+1`;
    /* lezioni, un passo alla volta con i comandi veri */
    const N = await J('LESSONS.map(l=>l.steps.length)');
    for (let i = 0; i < N.length; i++) { await ev(`go('home');document.querySelector('[data-les="${i}"]').click()`);
      for (let s = 0; s < N[i]; s++) {
        const r = await J(`(()=>{if(tab==='explore'||tab==='pass'){SK.flush();SK.flush();}const S=tab==='explore'&&E.sel?SM[E.sel]:null,l=S&&SK.J.lm[S.id],st=document.getElementById('stg'),c=document.getElementById('cap').getBoundingClientRect(),b=st&&st.getBoundingClientRect(),a=S&&anchor(S);const q=a?SK.proj(new SK.THREE.Vector3(...a)):null;const y=q&&b?b.top+q.y*b.height:0;return{on:L.on,si:L.si,cap:document.getElementById('capTxt').textContent===t(LESSONS[${i}].steps[${s}].s).replace(/\\*/g,''),show:c.height>20&&c.bottom<=innerHeight+1,wide:${wide},tab,sel:S&&S.id,vis:l&&!E.explode?SK.visible(S.id,0):true,fin:!q||E.explode||(q.x>.03&&q.x<.97&&q.y>.03&&q.y<.97),under:!!(q&&b&&y>c.top&&!E.explode)}})()`), id = `${lg} lezione ${i + 1} passo ${s + 1}`;
        ok(r.on && r.si === s, id + ': non attivo'); ok(r.cap && r.show, id + ': testo'); ok(!r.wide, id + ': pagina più larga dello schermo'); ok(r.vis, `${id}: ${r.sel} coperto`); ok(r.fin, `${id}: ${r.sel} fuori quadro`); ok(!r.under, `${id}: ${r.sel} sotto il testo`);
        if (lg === 'it') await pic(`g_${String(i + 1).padStart(2, '0')}_${String(s + 1).padStart(2, '0')}`); await ev(`document.getElementById('cNext').click()`);
      }
      ok(!(await ev('L.on')), `${lg} lezione ${i + 1} non finisce`); }
    ok(await ev(`store.get('lessons',[]).length===LESSONS.length`), 'lezioni non salvate');
    /* avanzamento da solo, pausa e velocità */
    await ev(`rate=40;startLesson(0)`); await sleep(2600); ok(await ev('L.on&&L.si>0'), 'la lezione non avanza da sola'); await ev(`document.getElementById('cPause').click()`); const p0 = await ev('L.si'); await sleep(1800); ok(await ev(`L.paused&&L.si===${p0}`), 'pausa'); await ev(`document.getElementById('cPause').click()`); await sleep(2200); ok(await ev(`L.si>${p0}||!L.on`), 'ripresa'); await ev('stopLesson();rate=1');
    /* aperture e nervi */
    await ev(`go('pass')`); for (const h of await J('OPEN')) { await ev(`document.querySelector('#pLs [data-h="${h}"]').click();SK.flush();SK.flush()`); const r = await J(`{w:${wide},p:SK.proj(SK.lmPos('${h}',0)),n:document.querySelectorAll('#pInf .ps li').length}`); ok(!r.w && r.n > 0 && r.p.x > .05 && r.p.x < .95 && r.p.y > .05 && r.p.y < .95, `${lg} apertura ${h}`); if (lg === 'it') await pic('p_' + h); }
    for (const c of await J('CN.map(c=>c.id)')) { await ev(`document.querySelector('#pLs [data-c="${c}"]').click();SK.flush();SK.flush()`); ok(await ev(`E.cn==='${c}'&&document.querySelectorAll('#pInf [data-h]').length>0`), 'nervo ' + c); if (lg === 'it') await pic('n_' + c); }
    /* neonato, casi, manuale */
    await ev(`go('newborn')`); for (const b of await J('BORN.map(b=>b.id)')) { await ev(`document.querySelector('[data-nb="${b}"]').click()`); ok(await ev(`NB.sel==='${b}'&&!(${wide})`), 'neonato ' + b); } await pic('newborn_' + lg, 400);
    for (let i = 0; i < await ev('CASES.length'); i++) { await ev(`go('cases');cs=null;render();document.querySelector('[data-case="${i}"]').click()`); const m = await ev(`CASES[${i}].steps.length`); for (let s = 0; s < m; s++) { await ev(`document.querySelectorAll('[data-co]')[CASES[${i}].steps[${s}].c].click()`); if (!s) await pic(`case${i}_${lg}`); if (await ev(`!!document.getElementById('cShow')`)) { await ev(`document.getElementById('cShow').click()`); ok(await ev(`tab!=='cases'`), 'mostramelo'); await ev(`go('cases')`); } await ev(`document.getElementById('cNext').click()`); } ok(await ev(`store.get('cases',{})[CASES[${i}].id]===${m}`), 'caso ' + i); }
    await ev(`cs=null;shutUp();caption('')`); for (let i = 0; i < await ev('MANUAL.length'); i++) { await ev(`go('manual');document.querySelector('[data-mi="${i}"]').click();document.getElementById('mDone').click()`); ok(!(await ev(wide)), 'manuale largo ' + i); if (lg === 'it') await pic('man' + i); } ok(await ev(`store.get('manual',[]).length===MANUAL.length`), 'manuale non salvato');
    /* quiz intero: tutte giuste, poi una sbagliata */
    await ev(`go('quiz')`); await pic('quiz0_' + lg); await ev(`document.getElementById('qStart').click()`); for (let i = 0; i < await ev('QUIZ.length'); i++) { await ev(`document.querySelector('[data-q="0"]').click()`); if (i < 2) await pic(`quiz${i + 1}_${lg}`); if (i % 9 === 0 && await ev(`!!document.getElementById('qSee')`)) { await ev(`document.getElementById('qSee').click()`); ok(await ev(`tab==='explore'&&!!E.sel`), 'quiz → cranio'); await ev(`go('quiz')`); } await ev(`document.getElementById('qNext').click()`); } ok(await ev(`Q.score===QUIZ.length&&store.get('quizBest')===QUIZ.length`), 'quiz');
    await ev(`document.getElementById('qEnd').click();document.getElementById('q20').click();document.querySelector('[data-q="1"]').click()`); ok(await ev(`store.get('quizWrong').length===1`), 'errore non ricordato'); await ev(`Q=null;render()`); ok(await ev(`!!document.getElementById('qBad')`), 'ripasso'); ok(await ev('progress().all'), 'attestato');
    /* esercizi: trovalo con clic veri del mouse sul punto giusto */
    await ev(`go('practice');document.querySelector('[data-pm="find"]').click()`); let hit = 0, tot = 0;
    for (let i = 0; i < 10; i++) { const id = await ev('P.items[P.i]'); if (!i) await pic('find0_' + lg);
      const q = await J(`(()=>{const S=SM['${id}'],a=anchor(S);if(!S.kind||S.kind==='sut')SK.camTo(a,SK.camDir(),SK.st.dist||260);SK.flush();SK.flush();const b=document.querySelector('#stg canvas').getBoundingClientRect();if(!S.kind){const p=SK.proj(SK.lmPos('${id}',0));return{x:b.left+p.x*b.width,y:b.top+p.y*b.height,vis:SK.visible('${id}',0),k:''}}return{k:S.kind}})()`);
      if (!q.k && q.vis) { tot++; await mouse('mouseMoved', q.x, q.y); await mouse('mousePressed', q.x, q.y); await mouse('mouseReleased', q.x, q.y); await sleep(120); if (await ev('P.a===1')) hit++; else { console.log('  trovalo: clic su', id, 'non accettato'); await ev(`P.a==null&&document.getElementById('pShow').click()`); } } else await ev(`document.getElementById('pShow').click()`);
      if (!i) await pic('find1_' + lg); await ev(`document.getElementById('pNext').click()`); }
    ok(hit === tot, `trovalo ${hit}/${tot}`); ok(await ev(`P.i===10&&!!store.get('practice').find`), 'trovalo non salvato');
    for (const w of [0, 1]) { await ev(`P.mode=null;render();document.querySelectorAll('[data-pm="exam"]')[${w}].click()`); for (let i = 0; i < 20; i++) { await ev('SK.flush();SK.flush()'); if (i < 6) await pic(`exam${w}_${i}_${lg}`); await ev(w ? `document.getElementById('pT').value=nm(P.items[P.i]);document.querySelector('#pF .pri').click()` : `document.querySelector('[data-po="'+P.items[P.i]+'"]').click()`); ok(await ev('P.a===1'), 'esame ' + await ev('P.items[P.i]')); await ev(`document.getElementById('pNext').click()`); } ok(await ev('P.score===20'), 'esame'); }
    await ev(`P.mode=null;render();document.querySelector('[data-pm="match"]').click()`); for (let i = 0; i < 5; i++) { await ev(`document.querySelector('[data-ml="${i}"]').click()`); if (!i) await pic('match_' + lg); await ev(`document.querySelector('[data-mr="${i}"]').click()`); } ok(await ev('P.done.length===5&&P.err===0'), 'abbina');
    await ev(`P.mode=null;go('home')`); await pic('home_' + lg); ok(!(await ev(wide)), 'home larga');
  }
  console.log(`${n} controlli a ${W}×${H}, ${bad.length} errori`);
};

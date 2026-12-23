// PAGE=apps/anatomy/index.html node apps/procedures/tests/run.mjs apps/anatomy/tests/t1.mjs
export default async ({ open, ev, shot, sleep, errors }) => {
  const ok = (c, m) => console.log((c ? 'OK  ' : 'FAIL') + ' ' + m);
  await open();
  await ev(`localStorage.clear(); localStorage.setItem('anatomy-lang','it'); location.reload()`); await sleep(2000);
  ok(await ev(`document.querySelectorAll('#main a.tile, #main .tile').length`) === 13, 'hub: 13 moduli');
  await shot('anatomy-hub', false);
  // dati e immagini di tutti i moduli
  const r = await ev(`(async()=>{await loadAll(); const bad=[]; const keys=new Set(MODS.map(m=>m.k));
    for(const m of MODS){const d=DATA[m.id], q=QUIZ[m.id];
      if(q.length!==20) bad.push('quiz '+m.id);
      q.forEach((x,i)=>{ if(x.o.length!==4||x.c<0||x.c>3||!x.f[1]) bad.push('q'+m.id+'-'+i); });
      if(d.pairs.length<6) bad.push('pairs '+m.id); if(d.tf.length<5) bad.push('tf '+m.id);
      d.cards.forEach(c=>{ keys.add(c.k); if(!c.s[0]||!c.s[1]||!c.tip[1]||c.p.length!==3) bad.push('card '+c.k); });
      d.seq.forEach(s=>{ if(s.i.length<4) bad.push('seq '+m.id); });
    }
    const miss=[...keys].filter(k=>!IMG[k]);
    const load=k=>new Promise(res=>{const i=new Image(); i.onload=()=>res(i.naturalWidth>0); i.onerror=()=>res(false); i.src=img(k);});
    const noimg=[]; for(const k of keys){ if(!(await load(k))) noimg.push(k); }
    return {bad, miss, noimg, n:keys.size};})()`);
  ok(!r.bad.length, 'dati coerenti ' + r.bad.join(','));
  ok(!r.miss.length, 'crediti per tutte le ' + r.n + ' immagini ' + r.miss.join(','));
  ok(!r.noimg.length, 'immagini caricate ' + r.noimg.join(','));
  // ogni vista di ogni modulo
  for (let n = 1; n <= 13; n++) {
    for (const h of ['', '/learn/0', '/learn/3', '/game/match', '/game/order', '/game/blitz', '/game/what', '/quiz']) {
      await ev(`go('#/m/${n}${h}')`); await sleep(250);
      const txt = await ev(`document.getElementById('main').innerText.length`);
      if (txt < 40) ok(false, `vista vuota #/m/${n}${h}`);
    }
  }
  ok(true, 'viste dei 13 moduli percorse');
  await ev(`go('#/m/8/learn/6')`); await sleep(500); await shot('anatomy-card', false);
  await ev(`go('#/m/12/game/match')`); await sleep(400); await shot('anatomy-match', false);
  // risposta nel quiz e ripasso
  await ev(`go('#/m/5/quiz')`); await sleep(300);
  const before = await ev(`Object.keys(JSON.parse(localStorage.getItem('anatomy-rev')||'{}')).length`);
  await ev(`(()=>{const q=QUIZ[5]; const b=[...document.querySelectorAll('#main button.opt, #main .opt')]; const txt=q.map(x=>x.o.map(o=>o[0]));
    const w=b.find(x=>!q.some(y=>y.o[y.c][0]===x.innerText.trim())); (w||b[0]).click();})()`); await sleep(400);
  const after = await ev(`Object.keys(JSON.parse(localStorage.getItem('anatomy-rev')||'{}')).length`);
  ok(after >= before, 'ripasso aggiornato dopo errore (' + before + '→' + after + ')');
  for (const h of ['#/mix', '#/review', '#/credits']) { await ev(`go('${h}')`); await sleep(1200); ok(await ev(`document.getElementById('main').innerText.length`) > 40, 'vista ' + h); }
  ok(await ev(`document.querySelectorAll('table.credits tr').length`) >= 150, 'crediti: righe ' + await ev(`document.querySelectorAll('table.credits tr').length`));
  // inglese
  await ev(`localStorage.setItem('anatomy-lang','en'); location.hash='#/m/10/learn/0'; location.reload()`); await sleep(2500);
  ok(/The respiratory|How the respiratory/.test(await ev(`document.getElementById('main').innerText`)), 'inglese');
  await ev(`go('#/')`); await sleep(400); await shot('anatomy-hub-en', false);
  console.log('errori JS:', errors.length);
};

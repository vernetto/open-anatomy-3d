// PAGE=apps/histology-class/index.html node apps/procedures/tests/run.mjs apps/histology-class/tests/t1.mjs
export default async ({ open, ev, shot, sleep, errors }) => {
  const ok = (c, m) => console.log((c ? 'OK  ' : 'FAIL') + ' ' + m);
  await open();
  await ev(`localStorage.clear(); localStorage.setItem('hclass-lang','it'); localStorage.setItem('hclass-voice','false'); location.hash='#/'; location.reload()`); await sleep(2000);
  ok(await ev(`document.querySelectorAll('.lec').length`) === 11, 'hub: 11 lezioni');
  await shot('hclass-hub', false);
  // dati
  const d = await ev(`(()=>{const bad=[], unb=[]; let nb=0, nq=0, nparts=0;
    for (const l of LECT) for (const [pi,p] of l.parts.entries()) { nparts++;
      if (p.qs.length < 4) bad.push('poche domande '+l.id+'/'+pi);
      for (const s of p.scenes) { if (s.k && (!SL[s.k] || !CREDITS[s.k])) bad.push('foto '+s.k);
        for (const b of s.b) { nb++; if (!b[0] || !b[1]) bad.push('testo '+l.id); if (b[2] && b[2] !== '*' && !(PINS[s.k]||[]).some(x=>x[0]===b[2])) bad.push('pin '+s.k+'.'+b[2]); } }
      for (const q of p.qs) { nq++; if (q.o) { if (q.o.length !== 4 || q.o.some(o=>!o[0]||!o[1])) bad.push('opz '+q.q[0]);
          const L=q.o.map(o=>o[0].length), others=Math.max(...L.slice(1)); if (L[0] > 1.6*others && L[0]-others > 15) unb.push(l.id+': '+q.q[0].slice(0,50)); }
        else if (typeof q.a !== 'boolean') bad.push('vf '+q.q[0]); if (!q.f || !q.f[1]) bad.push('spieg '+q.q[0]); } }
    return {bad, unb, nb, nq, nparts};})()`);
  ok(!d.bad.length, `dati coerenti (${d.nparts} parti, ${d.nb} frasi, ${d.nq} domande scritte) ${d.bad.join(', ')}`);
  ok(!d.unb.length, 'risposte giuste non più lunghe delle altre ' + d.unb.join(' | '));
  const miss = await ev(`(async()=>{const ks=new Set(); LECT.forEach(l=>l.parts.forEach(p=>p.scenes.forEach(s=>s.k&&ks.add(s.k))));
    const load=k=>new Promise(r=>{const i=new Image(); i.onload=()=>r(i.naturalWidth>0); i.onerror=()=>r(false); i.src=IMGP(k);});
    const m=[]; for (const k of ks) if (!(await load(k))) m.push(k); return [m, ks.size];})()`);
  ok(!miss[0].length, `immagini caricate (${miss[1]}) ${miss[0].join(',')}`);
  // domande automatiche: ogni parte produce spec valide e domande costruibili
  const auto = await ev(`(()=>{const bad=[]; let n=0; for (const l of LECT) for (let pi=0; pi<l.parts.length; pi++) for (let r=0;r<3;r++) for (const sp of partSpecs(l,pi)) { n++; const q=buildQ(sp);
      if (q.opts.filter(o=>o.ok).length!==1) bad.push('giuste '+sp.id); if (new Set(q.opts.map(o=>t(o.t))).size!==q.opts.length) bad.push('doppie '+sp.id); if (sp.ty!=='t' && q.opts.length!==4) bad.push('4 opz '+sp.id); }
    return [bad.slice(0,8), n];})()`);
  ok(!auto[0].length, `domande generate (${auto[1]} prove) ${auto[0].join(',')}`);
  // lettore
  await ev(`go('#/l/l2/p/2')`); await sleep(3200);
  const pl = await ev(`({img: !!document.querySelector('#stage .cam img'), sub: document.getElementById('subs').textContent.length, tr: document.querySelectorAll('#trans p').length, i: PL && PL.i})`);
  ok(pl.img && pl.sub > 20 && pl.tr > 5, `lettore: immagine, sottotitoli, trascrizione (${pl.tr} frasi, frase ${pl.i})`);
  await ev(`document.querySelector('#trans p[data-i="2"]').click()`); await sleep(2600);
  ok(await ev(`document.querySelectorAll('#stage .mk').length`) > 0, 'etichetta evidenziata sulla foto');
  await shot('hclass-player', false);
  // pannello voce
  await ev(`document.getElementById('bRate').click()`); await sleep(300);
  ok(await ev(`document.getElementById('vset').classList.contains('show')`), 'pannello voce aperto dal lettore');
  await ev(`document.querySelector('#vset .pre button[data-r="2"]').click()`); await sleep(200);
  ok(await ev(`rate === 2 && localStorage.getItem('hclass-rate') === '2' && /2×/.test(document.getElementById('bRate').textContent)`), 'velocità 2× applicata e salvata');
  ok(await ev(`document.getElementById('vRate').max === '2' && document.getElementById('vRate').min === '0.5'`), 'cursore velocità 0,5–2×');
  console.log('     voci nel browser di test:', await ev(`speechSynthesis.getVoices().length`), '· menu:', await ev(`!!document.getElementById('vName')`));
  await ev(`speechSynthesis.getVoices = () => [{name:'Microsoft Isabella Online (Natural)',lang:'it-IT',localService:false},{name:'Google italiano',lang:'it-IT',localService:false},{name:'Microsoft Elsa',lang:'it-IT',localService:true},{name:'Google UK English Female',lang:'en-GB',localService:false},{name:'Microsoft Katja',lang:'de-DE',localService:true}]; renderVset()`); await sleep(200);
  ok(await ev(`document.querySelectorAll('#vName option').length === 6 && document.querySelectorAll('#vName optgroup').length === 2`), 'menu con tutte le voci, prima quelle della lingua');
  await ev(`const s=document.getElementById('vName'); s.value='Microsoft Katja'; s.dispatchEvent(new Event('change'))`);
  ok(await ev(`pickVoice().name === 'Microsoft Katja' && JSON.parse(localStorage.getItem('hclass-vname-it')) === 'Microsoft Katja'`), 'voce scelta liberamente (anche di altra lingua) e salvata');
  await shot('hclass-voice', false);
  await ev(`document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}))`); await sleep(100);
  ok(!(await ev(`document.getElementById('vset').classList.contains('show')`)), 'Esc chiude il pannello');
  await ev(`go('#/l/l1/p/1')`); await sleep(1200); await shot('hclass-board', false);
  // verifica di una parte: rispondo sempre alla prima opzione
  await ev(`go('#/l/l5/q/2')`); await sleep(500);
  let n = 0;
  for (; n < 12; n++) { const has = await ev(`!!document.querySelector('.opt')`); if (!has) break;
    if (n === 1) await shot('hclass-question', false);
    await ev(`document.querySelector('.opt').click()`); await sleep(150);
    if (n === 1) await shot('hclass-feedback', false);
    await ev(`document.getElementById('bGo').click()`); await sleep(150); }
  ok(n === 7, 'verifica di parte: 7 domande (' + n + ')');
  ok(await ev(`!!document.querySelector('.score')`), 'risultato della verifica');
  ok(await ev(`JSON.parse(localStorage.getItem('hclass-res'))['l5-1'] >= 0`), 'punteggio salvato');
  // domanda con foto
  await ev(`(()=>{const sp={id:'x',ty:'pin',k:'ki_corpuscle',lbl:'glom',lid:'l11',pi:0}; runQuiz([sp], '', ()=>{});})()`); await sleep(400);
  ok(await ev(`document.querySelectorAll('#qimg .mk').length`) === 1, 'domanda su struttura indicata con cerchio');
  await shot('hclass-pinq', false);
  // verifica finale e ripasso
  await ev(`go('#/l/l3/final')`); await sleep(400);
  for (n = 0; n < 12; n++) { if (!(await ev(`!!document.querySelector('.opt')`))) break; await ev(`document.querySelector('.opt').click()`); await sleep(80); await ev(`document.getElementById('bGo').click()`); await sleep(80); }
  ok(n === 10, 'verifica finale: 10 domande (' + n + ')');
  const nrev = await ev(`Object.keys(JSON.parse(localStorage.getItem('hclass-rev')||'{}')).length`);
  await ev(`go('#/review')`); await sleep(400);
  ok(nrev > 0 && await ev(`!!document.querySelector('.opt')`), 'ripasso degli errori (' + nrev + ')');
  await ev(`go('#/credits')`); await sleep(500);
  ok(await ev(`document.querySelectorAll('table.credits tr').length`) >= 60, 'crediti: ' + await ev(`document.querySelectorAll('table.credits tr').length`) + ' foto');
  await ev(`go('#/l/l4')`); await sleep(300); await shot('hclass-lesson', false);
  // inglese
  await ev(`localStorage.setItem('hclass-lang','en'); location.hash='#/l/l9/p/3'; location.reload()`); await sleep(3000);
  ok(/alveoli|lung/i.test(await ev(`document.getElementById('subs').textContent`)), 'inglese: ' + (await ev(`document.getElementById('subs').textContent`)).slice(0, 60));
  await ev(`go('#/')`); await sleep(400); await shot('hclass-hub-en', false);
  console.log('errori JS:', errors.length);
};

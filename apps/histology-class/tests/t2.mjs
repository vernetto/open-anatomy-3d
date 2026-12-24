// Il viaggio: PAGE=apps/histology-class/index.html node apps/procedures/tests/run.mjs apps/histology-class/tests/t2.mjs
export default async ({ open, ev, shot, sleep, errors }) => {
  const ok = (c, m) => console.log((c ? 'OK  ' : 'FAIL') + ' ' + m);
  const txt = s => ev(`(document.querySelector(${JSON.stringify(s)})||{textContent:''}).textContent`);
  await open();
  await ev(`localStorage.clear(); localStorage.setItem('hclass-lang','it'); localStorage.setItem('hclass-voice','false'); localStorage.setItem('hclass-sound','false'); location.hash='#/'; location.reload()`); await sleep(1800);
  // contenuti
  const bad = await ev(`(()=>{const b=[], ids=LECT.flatMap(l=>l.parts.map((_,i)=>keyOf(l,i)));
    ids.forEach(k=>{const j=JOURNEY[k]; if(!j) return b.push('manca '+k); if(j.o.length!==3||j.i.length!==3||[j.q,j.r,j.e,j.m,...j.o,...j.i].some(x=>!x[0]||!x[1])) b.push('campi '+k);
      for (const g of [0,1]) { const L=j.o.map(o=>o[g].length); if (L[0]>1.4*Math.max(L[1],L[2]) && L[0]-Math.max(L[1],L[2])>6) b.push('lunga '+k+g); } });
    if (CHAPTERS.flatMap(c=>c.l).join()!==LECT.map(l=>l.id).join()) b.push('capitoli'); if (Object.keys(JOURNEY).length!==ids.length) b.push('di troppo');
    LECT.forEach(l=>{ if ([...new Set(l.parts.flatMap((_,i)=>partPhotos(l,i)))].filter(k=>!PRINTED.has(k)).length<4) b.push('mistero '+l.id); l.parts.forEach((p,i)=>{ const F=FINDS[keyOf(l,i)]||[]; if (findsOf(l,i).length!==F.length) b.push('foto fuori parte '+keyOf(l,i)); F.forEach(f=>{ if(!(PINS[f[0]]||[]).some(x=>x[0]===f[1])) b.push('trova '+f.join()); }); }); }); return b;})()`);
  ok(!bad.length, 'contenuti del viaggio completi ' + bad.join(', '));
  ok(/Inizia il viaggio/.test(await txt('.go .pri')), 'hub: un solo invito a iniziare'); await shot('hv-hub0', false);
  // curiosità
  await ev(`document.querySelector('.go .pri').click()`); await sleep(500);
  ok(await ev(`location.hash === '#/l/l1/c/1' && document.querySelectorAll('.guess').length === 3`), 'si parte dalla curiosità'); await shot('hv-wonder', false);
  await ev(`document.querySelector('.guess[data-i="1"]').click()`); await sleep(200);
  ok(!/giust|sbagliat/i.test(await txt('#wfb')) && await ev(`X_.guess['l1-0'] === 1`), 'ipotesi salvata senza giudizio');
  await ev(`document.getElementById('wGo').click()`); await sleep(600);
  ok(await ev(`location.hash === '#/l/l1/p/1' && !!PL`), 'poi la lezione');
  // trova tu: ultima frase della scena, voce spenta e velocità 2
  await ev(`rate = 2; PL.i = flatten(PL.l.parts[0]).length - 1; playBeat(PL.i)`);
  let f = false; for (let i = 0; i < 60 && !f; i++) { await sleep(300); f = await ev(`!!document.getElementById('findbox')`); }
  ok(f, 'pausa «trova tu» a fine scena'); await sleep(2300); await shot('hv-find', false);
  const clickPin = (dx) => ev(`(()=>{const f=PL.find, p=[0,f.x,f.y], r=document.querySelector('#stage .cam').getBoundingClientRect(); const x=p[1]+${dx}*(p[1]>.5?-1:1); document.getElementById('stage').dispatchEvent(new MouseEvent('click',{bubbles:true,clientX:r.left+x*r.width,clientY:r.top+p[2]*r.height})); return X_.found;})()`);
  ok(await clickPin(.01) === 1 && await ev(`!!document.querySelector('.mydot') && !!document.querySelector('#stage .mk')`), 'tocco vicino: trovata'); await shot('hv-found', false);
  await ev(`document.querySelector('#findbox button').click()`); await sleep(400);
  ok(await ev(`location.hash === '#/l/l1/t/1' && P_.seen['l1-0'] === 1`), 'dopo la lezione si passa a «spiegalo tu»');
  // tocco lontano, ridimensionamento, uscita
  await ev(`go('#/l/l4/p/1')`); await sleep(300); await ev(`stopVoice(); const f=PL.finds[0]; f.next=()=>{}; openFind(f,()=>{window.__d=1})`); await sleep(200);
  await clickPin(.35); ok(await ev(`document.querySelectorAll('#findbox button').length`) === 2, 'tocco lontano: confronto, non errore'); await shot('hv-far', false);
  await ev(`window.dispatchEvent(new Event('resize')); document.querySelectorAll('#findbox button')[0].click()`); ok(await ev(`X_.found === 2 && window.__d === 1 && !PL.find && getComputedStyle(document.getElementById('subs')).display !== 'none'`), 'struttura riconosciuta e lezione ripresa');
  // spiegalo tu
  await ev(`go('#/l/l1/t/1')`); await sleep(300); ok(/La tua ipotesi era/.test(await txt('.reveal')), 'risposta alla curiosità confrontata con l\'ipotesi');
  await ev(`const n=document.getElementById('tNote'); n.value='prova <b>'; n.dispatchEvent(new Event('input')); document.getElementById('tCmp').click(); document.querySelectorAll('.ideas input').forEach(c=>c.click())`); await sleep(200); await shot('hv-teach', false);
  ok(await ev(`X_.taught['l1-0'] === 3 && X_.notes['l1-0'] === 'prova <b>'`), 'idee chiave e nota salvate');
  await ev(`document.getElementById('tGo').click()`); await sleep(300);
  // verifica tutta giusta
  const right = async () => { let n = 0; for (; n < 20; n++) { if (!(await ev(`!!document.querySelector('.opt')`))) break;
    await ev(`(()=>{const T=x=>x.replace(/\\s+/g,' ').trim(); const bs=[...document.querySelectorAll('.opt')]; const orig=REV.add; bs[0].click(); })()`);
    await ev(`document.getElementById('bGo').click()`); await sleep(60); } return n; };
  await ev(`window.__b = buildQ; buildQ = sp => { const q = __b(sp); q.opts.sort((a,b)=>b.ok-a.ok); return q; }; route()`); await sleep(200);
  ok(await right() === 7 && await ev(`P_.res['l1-0'] === 100 && document.querySelectorAll('.won a').length > 0 && !!document.querySelector('.party')`), 'verifica superata: vetrini vinti e festa'); await sleep(900); await shot('hv-won', false);
  ok(await ev(`Math.round((X_.sched['l1-0'].t - Date.now()) / DAY) === 1 && dueParts().length === 0`), 'ripasso programmato per domani');
  ok(await ev(`nextOfLecture(LECT[0]).h`) === '#/l/l1/c/2', 'prossima tappa: parte 2');
  // riscaldamento
  await ev(`X_.sched['l1-0'].t = Date.now() - 1; saveX(); go('#/')`); await sleep(300); ok(/Riscaldamento \(1\)/.test(await txt('.go')), 'hub: riscaldamento in scadenza');
  await ev(`go('#/warm')`); await sleep(300); const nw = await right();
  ok(nw === 2 && await ev(`X_.sched['l1-0'].l === 1 && Math.round((X_.sched['l1-0'].t - Date.now()) / DAY) === 3`), 'ricordo riuscito: torna fra 3 giorni (' + nw + ' domande)');
  // progressi della versione precedente
  await ev(`P_.res = {}; LECT.slice(0,4).forEach(l => l.parts.forEach((p,i) => { P_.res[keyOf(l,i)] = 85; P_.seen[keyOf(l,i)] = 1; })); LECT.slice(0,3).forEach(l => P_.fin[l.id] = 90); saveP(); go('#/')`); await sleep(400);
  ok(/Verifica finale/.test(await txt('.go .pri')), 'vecchi progressi rispettati: manca solo la verifica finale'); await shot('hv-hub1', false);
  await ev(`go('#/l/l5')`); await sleep(300); await shot('hv-lecture', false);
  // collezione
  await ev(`go('#/album')`); await sleep(600); ok(await ev(`document.querySelectorAll('.sl').length === ALLK.size && document.querySelectorAll('.sl.lock').length > 0`), 'collezione: ' + await ev(`document.querySelectorAll('.sl').length`) + ' vetrini'); await shot('hv-album', false);
  await ev(`go('#/a/cart_hyal')`); await sleep(300); await ev(`document.querySelectorAll('#chips button')[1].click()`); await sleep(100); await ev(`document.getElementById('sTell').click()`); await sleep(2300);
  ok((await txt('#sName')).length > 3, 'vetrino: lente e nome svelato'); await shot('hv-slide', false);
  // vetrino misterioso
  await ev(`go('#/mystery')`); await sleep(700); await shot('hv-mystery', false);
  await ev(`document.getElementById('mOut').click(); document.querySelector('.opt').click()`); ok(/\+3/.test(await txt('#fb')), 'un allontanamento: 3 punti');
  for (let i = 0; i < 6; i++) { await ev(`document.getElementById('bGo') && document.getElementById('bGo').click()`); await sleep(60); if (await ev(`!!document.querySelector('.score')`)) break; await ev(`document.querySelector('.opt').click()`); }
  ok(await txt('.score') === '19/20', 'punteggio del vetrino misterioso ' + await txt('.score'));
  await ev(`go('#/a/nonesiste')`); await sleep(200); ok(await ev(`!!document.querySelector('.album')`), 'indirizzo sbagliato: torna la collezione');
  console.log('errori JS:', errors.length);
};

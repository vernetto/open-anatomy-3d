// Uso: PAGE=apps/labs/index.html node apps/procedures/tests/run.mjs apps/labs/tests/t1.mjs
export default async ({ open, ev, shot, sleep }) => {
  await open('lang=it'); await sleep(800); await shot('l-home', false);
  // coerenza dei dati: ogni esame citato esiste, ogni pannello ha la risposta, ogni serie ha la lunghezza giusta
  console.log(await ev(`(()=>{const e=[];
    for(const p of PANELS){for(const k in p.v) if(!TESTS[k]) e.push(p.id+':'+k); for(const k in (p.why||{})) if(p.v[k]==null) e.push(p.id+' why '+k); if(!p.o[p.c]) e.push(p.id+' c');}
    for(const T of TRENDS){for(const s of T.s){if(!TESTS[s.k]) e.push(T.id+':'+s.k); if(s.v.length!==T.x.length) e.push(T.id+' len '+s.k);} if(T.n.length!==T.x.length) e.push(T.id+' notes'); if(T.alt) for(const k in T.alt.s) if(T.alt.s[k].length!==T.x.length) e.push(T.id+' alt '+k);}
    for(const O of ORDERS){for(const k of [...O.must,...O.ok]) if(!ORD[k]) e.push(O.id+' ord '+k); for(const k of O.must) if(!O.why[k]) e.push(O.id+' why '+k); for(const k in O.no) if(!ORD[k]) e.push(O.id+' no '+k);}
    for(const k in ORD) for(const x of (ORD[k].tests||[k])) if(!TESTS[x]) e.push('ORD '+x);
    for(const k in TESTS) if(!TUBES[TESTS[k].tube]) e.push('tube '+k);
    for(const q of QUIZ) if(!q.o[q.c]) e.push('quiz '+q.q[0]);
    return e.length? 'ERRORI DATI: '+e.join(', ') : 'dati ok: '+PANELS.length+' referti, '+TRENDS.length+' andamenti, '+ORDERS.length+' scenari, '+Object.keys(TESTS).length+' esami, '+QUIZ.length+' domande';})()`));
  for (const p of ['ida', 'sepsis', 'dka', 'uti']) { await ev(`go('report');APP.action('panel','${p}');S.sel=Object.keys(PAN['${p}'].v).find(k=>flag(k,PAN['${p}'].v[k],PAN['${p}'].sex).f);render()`); await sleep(200); await shot('l-rep-' + p, false); }
  await ev(`APP.action('ans','c');S.nSteps=99;render()`); await shot('l-rep-ans', true);
  for (const tr of ['mi', 'trop3', 'dka', 'bleed']) { await ev(`go('trend');APP.action('trend','${tr}');S.ti=2;S.comb=COMB.includes('${tr}');render()`); await sleep(200); await shot('l-tr-' + tr, true); }
  await ev(`APP.action('alt','1');APP.action('trend','mi');S.alt=true;S.ti=8;render()`); console.log('alt note', await ev(`t(noteOf(TRD.mi,8)).slice(0,40)`));
  await ev(`go('order');APP.action('ord','sepsis');S.pick=['bc','lact','cbc','crea','crp','esr','lipid','urine'];render();document.getElementById('oCheck').click()`); await sleep(200);
  const ven = await ev(`needTubes(ORS.sepsis).ven.join(',')`); console.log('provette', ven);
  await ev(`for(const x of needTubes(ORS.sepsis).ven) document.querySelector('[data-tube="'+x+'"]').click()`); console.log('provette fatte', await ev(`S.tubeDone.length`)); await shot('l-order', true);
  for (const ds of ['tests', 'tubes', 'pre']) { await ev(`go('dict');S.dsub='${ds}';S.dict='k';render()`); await sleep(150); await shot('l-dict-' + ds, true); }
  await ev(`for (let i = 0; i < LESSONS.length; i++) { startLesson(i); for (let k = 0; k < 12; k++) if (L.on && L.si < LESSONS[i].steps.length - 1) { L.si++; runStep(); } } stopLesson()`);
  for (const tb of ['cases', 'quiz', 'manual']) { await ev(`go('${tb}')`); }
  await ev(`go('cases');document.querySelector('[data-case]').click()`); await shot('l-case', false);
  await open('lang=en'); await ev(`go('report');APP.action('panel','rhabdo');S.sel='ublo';render()`); await sleep(300); await shot('l-en', true);
};

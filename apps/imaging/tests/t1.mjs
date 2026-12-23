// Uso: PAGE=apps/imaging/index.html node apps/procedures/tests/run.mjs apps/imaging/tests/t1.mjs
// Le immagini dei singoli casi finiscono in apps/procedures/tests/out/im-<metodica>-<caso>.png
export default async ({ open, ev, shot, clipShot, sleep }) => {
  await open('lang=it'); await sleep(600); await shot('im-home', false);
  // coerenza dei dati
  console.log(await ev(`(()=>{const e=[];
    for(const m of MODS){ if(!VIEW[m.id]) e.push('VIEW '+m.id); if(!IMG[m.id]||!IMG[m.id].length) e.push('IMG '+m.id);
      for(const k of ['n','ab','princ','good','bad','contr','ind','ci','prep','before','during','after','rp','err','doseT','time','cm','preg','metal']) if(!m[k]||!m[k][0]||!m[k][1]) e.push(m.id+' campo '+k); }
    for(const m in IMG){ const A=VIEW[m].A; for(const c of IMG[m]){ const id=m+'.'+c.id, a=A(c);
      if(c.norm && !IMG[m].find(x=>x.id===c.norm)) e.push(id+' norm');
      if(c.q && !(c.find&&c.find.length)) e.push(id+' find');
      for(const f of (c.find||[]).concat(c.tour||[])) if(f.x<0||f.x>a||f.y<0||f.y>1) e.push(id+' fuori '+f.x+','+f.y);
      if(c.ask && !c.ask.o[c.ask.c]) e.push(id+' ask');
      if(!c.tour && !c.q && !c.ask) e.push(id+' vuoto');
      const ids=IMG[m].filter(x=>x.id===c.id).length; if(ids>1) e.push(id+' doppio'); } }
    for(const q of QUIZ) if(!q.o[q.c]||!q.f||q.o.length!==4) e.push('quiz '+q.q[0]);
    for(const c of CASES) for(const s of c.steps) if(!s.o[s.c]||!s.f) e.push('caso '+c.id);
    for(const L of LESSONS) for(const s of L.steps) for(const a of s.do.split(';')){ const [k,v]=a.split('='); if(k==='vc'&&!resolve(v)) e.push(L.id+' vc '+v); }
    const pos=[0,0,0,0]; QUIZ.forEach(q=>pos[q.c]++);
    return e.length? 'ERRORI DATI: '+e.join(' | ') : 'dati ok: '+MODS.length+' metodiche, '+NCASES+' immagini, '+QUIZ.length+' domande (risposte giuste per posizione '+pos.join('/')+'), '+CASES.length+' casi, '+LESSONS.length+' lezioni, '+MANUAL.length+' capitoli';})()`));
  // passi delle lezioni: il passo «tour=N» deve esistere
  console.log(await ev(`(()=>{const e=[]; for(const L of LESSONS) for(const s of L.steps){ let cur=null; for(const a of s.do.split(';')){ const [k,v]=a.split('='); if(k==='vc') cur=resolve(v); if(k==='tour'&&cur){ const c=caseOf(cur[0],cur[1]); if(!c.tour||!c.tour[+v]) e.push(L.id+' '+cur.join('.')+' tour '+v); } } } return e.length?'ERRORI LEZIONI: '+e.join(' | '):'lezioni ok';})()`));
  // ogni immagine: soluzione visibile (o primo passo del tour), cattura del riquadro
  const all = await ev(`Object.keys(IMG).flatMap(m=>IMG[m].map(c=>m+'.'+c.id))`);
  for (const id of all) {
    await ev(`go('viewer');APP.action('vc','${id}');(()=>{const c=CUR(); if(c.q){S.mode='find';S.fr={k:'mid',sol:1,msg:'sol'};} else if(c.tour) applyTour(0);})();render()`);
    await sleep(id.startsWith('dop') || id.startsWith('angio') || id.startsWith('fluoro') ? 500 : 120);
    await clipShot('im-' + id.replace('.', '-'), '#cvw');
  }
  // tour completi e confronto con il normale
  await ev(`go('viewer');APP.action('vc','ct.hstr');applyTour(1);S.cmp=1;render()`); await sleep(200); await shot('im-v-stroke-cmp', false);
  await ev(`APP.action('vc','mri.mstr');S.st.seq='DWI';S.cmp=1;render()`); await sleep(200); await shot('im-v-mri-dwi', false);
  await ev(`APP.action('vc','dop.dsten');render()`); await sleep(600); await shot('im-v-dop', false);
  await ev(`APP.action('vc','moc.dart');render()`); await sleep(200); await shot('im-v-moc', false);
  // esercizio: clic sul reperto giusto, poi sbagliato
  await ev(`APP.action('vc','rx.xptx');APP.action('mode','find');render()`);
  const hit = await ev(`(()=>{const c=CUR(),f=c.find[0],r=document.getElementById('cvw').getBoundingClientRect(),A=sizeOf('rx').A;figClick({clientX:r.left+f.x/A*r.width,clientY:r.top+f.y*r.height});return S.fr.k})()`);
  console.log('trova il reperto (giusto):', hit);
  await ev(`APP.action('mode','find');render();const r=document.getElementById('cvw').getBoundingClientRect();figClick({clientX:r.left+3,clientY:r.top+3})`); console.log('trova il reperto (sbagliato):', await ev('S.fr.k'));
  await ev(`APP.action('mode','find');render();(()=>{const c=CUR(),f=c.find[0],r=document.getElementById('cvw').getBoundingClientRect(),A=sizeOf('rx').A;figClick({clientX:r.left+f.x/A*r.width,clientY:r.top+f.y*r.height});})();document.querySelector('[data-ans]').click()`); await sleep(100); await shot('im-v-find', false);
  // lettura al tocco
  console.log('lettura TC:', await ev(`APP.action('vc','ct.hich');S.mode='explore';render();(()=>{const r=document.getElementById('cvw').getBoundingClientRect();figClick({clientX:r.left+.39*r.width,clientY:r.top+.52*r.height});return document.getElementById('rd').textContent})()`));
  // schede, confronto, quiz
  await ev(`S.mm='pet';go('mods')`); await sleep(300); await shot('im-mods', true);
  for (const s of ['table', 'dose', 'rp']) { await ev(`S.csub='${s}';go('compare');render()`); await sleep(150); await shot('im-cmp-' + s, true); }
  await ev(`go('quiz');document.getElementById('qStart').click();document.querySelector('[data-qo]').click()`); await shot('im-quiz', false);
  // tutte le lezioni, passo per passo
  await ev(`for (let i = 0; i < LESSONS.length; i++) { startLesson(i); for (let k = 0; k < 12; k++) if (L.on && L.si < LESSONS[i].steps.length - 1) { L.si++; runStep(); } } stopLesson()`);
  await ev(`go('cases');document.querySelector('[data-case]').click()`); await shot('im-case', false);
  await ev(`go('manual')`); await shot('im-manual', false);
  await open('lang=en'); await ev(`go('viewer');APP.action('vc','us.usgb');applyTour(0);render()`); await sleep(300); await shot('im-en', false);
};

// Uso: PAGE=apps/histology/index.html node apps/procedures/tests/run.mjs apps/histology/tests/t1.mjs
export default async ({ open, ev, shot, clipShot, sleep }) => {
  await open('lang=it'); await sleep(800); await shot('hi-home', false);
  console.log(await ev(`(()=>{const e=[];
    for(const s of SLIDES){ if(!CREDITS[s.k]) e.push('credito '+s.k); if(!ST[s.st]) e.push('colorazione '+s.k); if(!GROUPS.find(g=>g.id===s.g)) e.push('gruppo '+s.k);
      for(const f of ['n','d']) if(!s[f]||!s[f][0]||!s[f][1]) e.push(s.k+' '+f); if(s.nu&&(!s.nu[0]||!s.nu[1])) e.push(s.k+' nu');
      for(const p of pinsOf(s.k)){ if(!LBL[p[0]]) e.push('etichetta '+s.k+'.'+p[0]); if(p[1]<0||p[1]>1||p[2]<0||p[2]>1) e.push('fuori '+s.k); } }
    for(const k in PINS) if(!SL[k]) e.push('pin senza scheda '+k);
    for(const q of QUIZ){ if(!q.o[q.c]||!q.f||(q.tf?q.o.length!==2:q.o.length<3||q.o.length>4)) e.push('quiz '+q.q[0]); if(q.img&&!SL[q.img]) e.push('quiz img '+q.img); }
    for(const c of CASES) for(const s of c.steps) if(!s.o[s.c]||!s.f) e.push('caso '+c.id);
    for(const L of LESSONS) { let cur=null; for(const st of L.steps) for(const a of st.do.split(';')){ const [k,v]=a.split('=');
      if(k==='sl'){ if(!SL[v]) e.push(L.id+' sl '+v); cur=v; } if(k==='pin'&&v&&!pinsOf(cur).some(p=>p[0]===v)) e.push(L.id+' pin '+cur+'.'+v);
      if(k==='tab'&&!['atlas','id','epi','blood','skin','cases','quiz','manual','home'].includes(v)) e.push(L.id+' tab '+v); } }
    for(const c of CASES) for(const s of c.steps) if(s.go) for(const a of s.go.split(';')){ const [k,v]=a.split('='); if(k==='sl'&&!SL[v]) e.push(c.id+' go '+v); }
    for(const [k,a] of IDS){ if(!SL[k]) e.push('ids '+k); if(!ANS[a]) e.push('ans '+a); }
    for(const k in EPIS) for(const x of EPIS[k].ex) if(!SL[x]) e.push('epi ex '+x);
    const pos=[0,0,0,0]; QUIZ.forEach(q=>pos[q.c]++);
    return e.length? 'ERRORI DATI: '+e.join(' | ') : 'dati ok: '+SLIDES.length+' micrografie, '+NPINS+' etichette, '+QUIZ.length+' domande ('+QUIZ.filter(q=>q.img).length+' con immagine, giuste per posizione '+pos.join('/')+'), '+CASES.length+' casi, '+LESSONS.length+' lezioni ('+LESSONS.reduce((s,l)=>s+l.steps.length,0)+' passi), '+MANUAL.length+' capitoli';})()`));
  // lunghezza delle opzioni: la giusta non deve spiccare
  console.log(await ev(`(()=>{const w=[]; const chk=(q,id)=>{ for(const L of [0,1]){ const len=q.o.map(o=>o[L].length), c=len[q.c], oth=len.filter((_,i)=>i!==q.c), m=Math.max(...oth);
      if(c>m*1.45+4) w.push(id+(L?' EN':' IT')+' '+c+'/'+m); } }; QUIZ.forEach((q,i)=>q.tf||chk(q,'q'+i)); CASES.forEach(c=>c.steps.forEach((s,i)=>chk(s,c.id+'.'+i))); return w.length?'OPZIONI SBILANCIATE: '+w.join(', '):'opzioni bilanciate';})()`));
  // tutte le immagini caricano
  console.log(await ev(`Promise.all(SLIDES.map(s=>new Promise(r=>{const i=new Image();i.onload=()=>r(i.naturalWidth?0:s.k);i.onerror=()=>r(s.k);i.src=IMG(s.k);}))).then(a=>{const b=a.filter(Boolean);return b.length?'IMMAGINI MANCANTI '+b.join(','):'immagini ok';})`));
  for (const k of ['ep_pseudo2', 'bone_ground', 'bl_neut', 'ne_cereb', 'sk_layers', 'ki_corpuscle']) { await ev(`setSlide('${k}');go('atlas');render()`); await sleep(500); await shot('hi-atlas-' + k, false); }
  await ev(`setSlide('ep_strat');APP.action('pin','basal');APP.action('z','3');go('atlas');render()`); await sleep(400); await shot('hi-atlas-zoom', false);
  // trova la struttura: clic giusto e sbagliato
  await ev(`setSlide('va_artery');go('atlas');render();document.getElementById('tFind').click()`); await sleep(200);
  console.log('trova (giusto):', await ev(`(()=>{const p=pinsOf(S.sl).find(q=>q[0]===S.task);stageClick([p[1],p[2]]);return S.mk[2]})()`));
  console.log('trova (sbagliato):', await ev(`(()=>{newTask();render();const p=pinsOf(S.sl).find(q=>q[0]===S.task);stageClick([p[1]>.5?.02:.98,p[2]>.5?.02:.98]);return S.mk[2]})()`)); await shot('hi-find', false);
  await ev(`go('id');document.getElementById('idStart').click();document.querySelector('[data-ia]').click()`); await sleep(400); await shot('hi-id', false);
  for (const [l, s, k] of [['simple', 'col', 0], ['strat', 'squam', 1], ['pseudo', 'col', 0], ['trans', 'cub', 0]]) { await ev(`S.lay='${l}';S.shape='${s}';S.ker=${k};go('epi');render()`); await sleep(150); await shot('hi-epi-' + l, false); }
  await ev(`go('blood');render()`); await sleep(500); await shot('hi-blood-0', false);
  await ev(`fcNew('bact');render();document.querySelector('[data-w]').click()`); await sleep(500); await shot('hi-blood-1', false);
  await ev(`fc.deck.forEach(d=>{if(fc.i<fc.deck.length){fc.ans.push(Math.random()<.8?d.k:'lymph');fc.i++;}});render()`); await sleep(200); await shot('hi-blood-2', false);
  for (const i of ['id', 'sc', 'im']) { await ev(`APP.action('inj','${i}');go('skin');render()`); await sleep(150); await shot('hi-skin-' + i, false); }
  await ev(`APP.action('inj','sc');S.fat=4;S.nlen=12;render()`); console.log('SC grasso 4 mm, ago 12:', await ev('tipLayer()[0]'));
  await ev(`APP.action('inj','im');S.fat=50;S.nlen=25;render()`); console.log('IM grasso 50 mm, ago 25:', await ev('tipLayer()[0]')); await shot('hi-skin-im-obese', false);
  await ev(`APP.action('inj','heal');S.ph=2;go('skin');render()`); await sleep(300); await shot('hi-skin-heal', false);
  await ev(`go('quiz');document.getElementById('qStart').click();qz2.order.sort((a,b)=>(QUIZ[b].img?1:0)-(QUIZ[a].img?1:0));render();document.querySelector('[data-qo]').click()`); await sleep(400); await shot('hi-quiz', false);
  await ev(`for (let i = 0; i < LESSONS.length; i++) { startLesson(i); for (let k = 0; k < 14; k++) if (L.on && L.si < LESSONS[i].steps.length - 1) { L.si++; runStep(); } } stopLesson()`);
  await ev(`go('cases');document.querySelector('[data-case]').click()`); await shot('hi-case', false);
  await ev(`go('manual')`); await shot('hi-manual', false);
  await ev(`setSlide('in_small');S.creds=1;go('atlas');render()`); await sleep(300);
  await open('lang=en'); await ev(`setSlide('mu_card');go('atlas');render()`); await sleep(500); await shot('hi-en', false);
};

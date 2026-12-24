// Percorre tutto in Chrome: atlante, giro guidato, vie, liquor, danni, prove, casi, quiz, manuale. LG=it|en SZ=1920x1000
export default async ({ open, ev, size }) => {
  const [w, h] = (process.env.SZ || '1920x1000').split('x').map(Number), lg = process.env.LG || 'it'; let bad = 0; const ok = (c, m) => { if (!c) { bad++; console.log('✕', m); } };
  await size(w, h); await open('lang=' + lg); ok(await ev('lang') === lg, 'lingua'); await ev("document.head.insertAdjacentHTML('beforeend','<style>*{animation:none!important;transition:none!important}</style>');voiceOn=false;localStorage.clear();0");
  const over = "document.documentElement.scrollWidth>innerWidth+1";
  ok(!(await ev(`go('home');${over}`)), 'inizio troppo largo');
  const r = await ev(`(async()=>{const e=[],W=ms=>new Promise(r=>setTimeout(r,ms)),wide=x=>{if(${over})e.push('largo '+x);if(/undefined|\\[object|NaN/.test($('main').textContent))e.push('testo rotto '+x)};
   const img=k=>new Promise(r=>{const i=new Image;i.onload=()=>r(i.naturalWidth);i.onerror=()=>r(0);i.src='img/'+k+'.jpg'});let n={foto:0,punti:0,passi:0,risposte:0};
   go('atlas');for(const p of PHOTOS){ACT('ph',p.k);render();n.foto++;if(!await img(p.k))e.push('img '+p.k);const c=CRED[p.k];const b=ST.a.el.querySelectorAll('.pin');if(b.length!==p.pins.length+(p.fi||[]).length)e.push('puntini '+p.k);wide(p.k);
     if(!$('main').querySelector('.cr a'))e.push('credito '+p.k);
     for(let i=0;i<p.pins.length;i++){ST.a.pins.querySelectorAll('.pin')[i].click();n.punti++;if(!$('aInf').textContent.includes(t(STR[p.pins[i][0]].n)))e.push('scheda '+p.k+' '+p.pins[i][0])}
     A.sel=null;A.hide=true;render();if([...ST.a.pins.querySelectorAll('.pin')].some(x=>x.textContent!=='?'))e.push('nome visibile '+p.k);A.hide=false}
   for(const s of Object.values(STR)){showStruct(s.id);if(!$('aInf').textContent.includes(t(s.n)))e.push('cerca '+s.id)}
   for(let l=0;l<LESSONS.length;l++){startLesson(l);for(let i=0;i<LESSONS[l].steps.length;i++){if(!L.on||L.si!==i)e.push('passo '+l+'.'+i);if(!$('capTxt').textContent)e.push('sottotitolo '+l+'.'+i);wide('lez '+l+'.'+i);n.passi++;$('cNext').click()}}
   if(store.get('lessons',[]).length!==LESSONS.length)e.push('lezioni non registrate');
   for(const a of ACTS)for(let i=0;i<a.s.length;i++){ACT('act',a.id+','+i);go('areas');wide(a.id)}
   for(const a of TRACTS)for(let i=0;i<a.p.length;i++){ACT('tr',a.id+','+i);go('tracts')}for(let l=0;l<8;l++)for(const s of [-1,0,1]){ACT('les',l+','+s);go('tracts');wide('lesione '+l)}
   for(let i=0;i<CSF.length;i++){ACT('csf',i);go('csf')}for(const b of BLOCKS){ACT('block',b.id);go('csf');wide('liquor')}
   for(const c of [...CLIN.map(x=>x.id),'gcs','fast']){ACT('clin',c);go('clinic');wide(c);const x=CLIN.find(y=>y.id===c);if(x)for(let i=0;i<x.ph.length;i++){K.p=i;render()}}
   EXS.n=60;for(const m of ['what','find','exam']){go('exam');exStart(m);const N=EX.it.length;for(let i=0;i<N;i++){const it=EX.it[EX.k],q=PH[it.ph].pins[it.i];if(m==='find')ST.x.o.onPoint(q[1],q[2]);else{if(!ST.x.el.querySelector('.tgt'))e.push('mirino');document.querySelector('[data-xo="'+it.id+'"]').click()}n.risposte++;if(m!=='exam'){if(!EX.a.ok)e.push('giusta rifiutata '+it.id);$('xNext').click()}}if(!EX.end||EX.score!==N)e.push('fine '+m+' '+EX.score+'/'+N);wide(m);$('xQuit').click()}
   exStart('what');{const it=EX.it[0];document.querySelector('[data-xo="'+it.o.find(o=>o!==it.id)+'"]').click();if(EX.score)e.push('sbagliata accettata')}$('xQuit').click();
   exStart('match');for(const m of EX.L.slice()){document.querySelector('[data-ml="'+m[0]+'"]').click();document.querySelector('[data-mr="'+m[0]+'"]').click()}if(EX.ok.length!==6||EX.err)e.push('abbina');$('xQuit').click();
   go('cases');for(let i=0;i<CASES.length;i++){document.querySelector('[data-case="'+i+'"]').click();for(const s of CASES[i].steps){document.querySelector('[data-co="'+s.c+'"]').click();$('main').querySelector('#cNext').click()}wide('caso');$('cBack').click()}if(Object.keys(store.get('cases',{})).length!==CASES.length)e.push('casi');
   go('quiz');document.querySelector('[data-qt=full]').click();for(let i=0;i<QUIZ.length;i++){document.querySelector('[data-zo="0"]').click();$('zNext').click();n.risposte++}if(Z.s!==QUIZ.length)e.push('quiz '+Z.s);$('zEnd').click();
   go('manual');for(let i=0;i<MANUAL.length;i++){mi=i;render();$('mDone').click();wide('man')}
   go('home');wide('home');if(!progress().all)e.push('percorso incompleto');return {e,n}})()`);
  r.e.forEach(x => ok(false, x)); console.log(w + 'x' + h, lg, JSON.stringify(r.n), bad ? bad + ' errori' : 'tutto a posto');
};

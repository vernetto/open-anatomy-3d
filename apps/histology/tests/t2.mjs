// Percorso a stanze, caccia, sosia, quiz a giri, «guarda prima». Uso: PAGE=apps/histology/index.html node apps/procedures/tests/run.mjs apps/histology/tests/t2.mjs
export default async ({ open, ev, shot, size, sleep }) => {
  let n = 0; const ok = (c, m, x = '') => { n++; if (!c) console.log('✗ ' + m, JSON.stringify(x)); };
  const has = s => ev(`!!document.querySelector(${JSON.stringify(s)})`), clk = s => ev(`document.querySelector(${JSON.stringify(s)}).click()`), txt = () => ev(`document.getElementById('main').innerText`);
  await open('lang=it');
  const d = await ev(`(()=>{const e=[]; SLIDES.forEach(s=>{const l=LOOK[s.k]; if(!l||!l[0]||!l[1]) e.push('look '+s.k)}); Object.keys(HUNT).forEach(g=>HUNT[g].forEach(x=>{const [k,l]=x.split('.'); if(!pinsOf(k).some(p=>p[0]===l)||PRINTED.has(k)||SL[k].g!==g) e.push('hunt '+x)}));
    Object.keys(RAD).forEach(x=>{const [k,l]=x.split('.'); if(!pinsOf(k).some(p=>p[0]===l)) e.push('rad '+x)}); TWINS.forEach(w=>{if(!SL[w[0]]||!SL[w[1]]||!w[3][1]) e.push('tw '+w[0])});
    QUIZ.forEach((q,i)=>{if(!ROOMS.some(r=>r.id===qRoom(i))) e.push('q '+i)}); ROOMS.forEach(r=>{if(r.i.length!==3||r.o.length!==3||!SL[r.ph]) e.push(r.id); r.cs.forEach(c=>CASES.some(x=>x.id===c)||e.push(c))});
    const L0=ROOMS.flatMap(r=>r.les).sort((a,b)=>a-b).join(); if(L0!==LESSONS.map((_,i)=>i).join()) e.push('lezioni '+L0); return e})()`); ok(!d.length, 'dati', d);
  ok(await ev(`document.querySelectorAll('.rc').length===10&&!document.querySelector('.rc.ok')`), 'mappa'); await shot('h2-home', false);
  // stanza completa, a clic
  await clk('#hGo'); ok(await ev(`tab==='room'&&RM.id==='in'&&RM.step==='w'`), 'inizio'); 
  await ev(`openRoom('ep')`); await shot('h2-wonder', false); await clk('[data-g="1"]'); ok(!(await txt()).includes('Ossigeno e nutrienti'), 'risposta non svelata'); await clk('.pri[data-st="l"]');
  ok(await ev(`document.querySelectorAll('.lpt').length===3&&document.querySelector('.lpt .pri').dataset.lh==='#/l/l2/c/1'`), 'parti della lezione'); await shot('h2-lessons', false);
  for (let i = 0; i < 2; i++) { ok(await has('[data-les]'), 'ripasso veloce ' + i); await clk(`[data-les="${i + 1}"]`); ok(await ev('L.on'), 'lezione parte'); await ev(`L.si=LESSONS[L.li].steps.length; runStep()`); }
  ok(await ev(`tab==='room'&&RM.step==='h'`), 'ritorno alla caccia', await ev('RM')); await sleep(400); await shot('h2-hunt0', false);
  const tap = off => ev(`(()=>{const [k,l]=hunt.list[hunt.i].split('.'),p=pinsOf(k).find(q=>q[0]===l),b=document.getElementById('hst').getBoundingClientRect(),x=${off}?(p[1]>.5?.03:.97):p[1],y=${off}?(p[2]>.5?.03:.97):p[2]; document.getElementById('hst').dispatchEvent(new MouseEvent('click',{clientX:b.left+x*b.width,clientY:b.top+y*b.height,bubbles:true}));return hunt.hit})()`);
  ok(await tap(0) === 'ok', 'caccia giusta'); await sleep(200); await shot('h2-hunt1', false); await clk('#hNext');
  ok(await tap(1) === 'no', 'caccia lontana'); await sleep(200); await shot('h2-hunt2', false); await clk('#hSame'); ok(await ev('hunt.n===2'), 'autovalutazione');
  await clk('#hShow'); await clk('#hNext'); ok(await ev('hunt.n===2'), 'mostrata non conta'); for (let i = 0; i < 3; i++) { await tap(0); await clk('#hNext'); }
  ok((await txt()).includes('5/6'), 'fine caccia'); await clk('.pri[data-st="e"]'); ok((await txt()).includes('Ossigeno e nutrienti'), 'risposta svelata'); ok((await txt()).includes('tua ipotesi'), 'ipotesi ricordata');
  await ev(`(()=>{const x=document.getElementById('eNote');x.value='<b>prova';x.oninput()})()`); await clk('#eCmp'); ok(await ev(`document.getElementById('eNote').value==='<b>prova'`), 'nota'); await clk('.ideas input'); await shot('h2-explain', false); await clk('.pri[data-st="q"]'); await clk('#rqGo');
  const answer = async (right, stop = 99) => { for (let i = 0; i < stop && await has('[data-qo]'); i++) { await ev(`(()=>{const q=qAt(qz2.order[qz2.k]);document.querySelector('[data-qo="'+(${right}?q.c:(q.c+1)%q.o.length)+'"]').click()})()`); await clk('#qNext'); } };
  ok(await ev(`qz2.order.length===8&&qz2.order.every(i=>qRoom(i)==='ep')`), 'giro di stanza'); await answer(false); ok(await has('#qAgain') && !await ev(`roomOK(roomOf('ep'))`), 'sotto il 70');
  await clk('#qAgain'); await answer(true, 3); await open('lang=it'); ok(await ev(`qz2&&qz2.k===3&&qz2.room==='ep'`), 'ripresa dopo ricarica'); await ev(`go('quiz')`); await answer(true);
  ok(await ev(`roomOK(roomOf('ep'))`), 'stanza superata'); ok(await has('.party'), 'festa'); await shot('h2-pass', false);
  // memoria distanziata: una risposta giusta ripetuta lo stesso giorno non allunga l'intervallo
  ok(await ev(`(()=>{markQ(40,true);const a=PX.qs[40].l;markQ(40,true);return a===1&&PX.qs[40].l===1})()`), 'intervallo');
  ok(await ev(`(()=>{PX.qs[40].t=0;const d=dueQ().includes(40);markQ(40,true);const l=PX.qs[40].l;markQ(40,false);return d&&l===2&&wrongQ().includes(40)&&!known(40)})()`), 'scadenza ed errore');
  await ev(`Object.values(PX.qs).forEach(q=>q.t=0);savePX('qs');qz2=null;go('home')`); await shot('h2-home2', false); await clk('#hWarm'); ok(await ev(`qz2.kind==='due'&&qz2.order.length===6`), 'riscaldamento');
  await clk('#qQuit'); await shot('h2-quiz', false); for (const [b, k] of [['#qStart', 10], ['#qAll', 207], ['[data-qr="or"]', 54]]) { await clk(b); ok(await ev('qz2.order.length') === k, b); await ev(`qz2=null;render()`); }
  ok(await ev(`(()=>{store.set('quizBest',170);markQ(3,true);return store.get('quizBest')===170})()`), 'miglior risultato mai abbassato');
  // sosia
  await ev(`go('twins')`); await clk('#twGo'); ok(await ev('tw.list.length===TWINS.length'), 'sosia'); await ev(`document.querySelector('[data-tw="'+TWINS[tw.list[0]][0]+'"]').click()`); ok(await ev('tw.n===1'), 'sosia giusta'); await sleep(400); await shot('h2-twins', false); await clk('#twNext');
  await ev(`document.querySelector('[data-tw="'+TWINS[tw.list[1]][1]+'"]').click()`); ok(await ev('tw.n===1&&!PX.tw[tw.list[1]]'), 'sosia sbagliata');
  // guarda prima
  await ev(`setSlide('bone_osteon');S.open=null;go('atlas')`); ok(await has('#lkGo') && !await has('.pin') && !await has('.info .md'), 'attesa'); await sleep(300); await shot('h2-look', false); await clk('#lkGo'); ok(await has('.pin') && await has('.info .md'), 'scheda');
  await ev(`setSlide('bone_cross');doActions('sl=mu_card;pin=cap')`); ok(!await has('#lkGo'), 'scheda diretta da lezioni e casi');
  await ev(`setSlide('ki_cortex');go('atlas');document.getElementById('tFind').click();S.task='glom';render();stageClick([.95,.05])`); ok(await has('#fSame'), 'trova: confronto'); await shot('h2-find', false);
  await ev(`drawSet();document.getElementById('sLook').click();setSlide('ep_squam');render()`); ok(!await has('#lkGo'), 'preferenza'); 
  // immagine del quiz ingrandibile
  await ev(`startRound('x',[QUIZ.findIndex(q=>q.img)])`); await clk('.qimg'); ok(await has('.qimg.full'), 'ingrandimento');
  // ogni stanza, ogni tappa, due lingue, telefono: niente undefined, niente sbordi, inglese senza italiano
  await size(380, 780);
  for (const lg of ['it', 'en']) { const bad = await ev(`(()=>{lang='${lg}';qz2=null;tw=null;const b=[];const chk=n=>{const m=document.getElementById('main'),x=m.innerText;if(/undefined|NaN|\\[object/.test(x))b.push(n+' testo');if(m.scrollWidth>m.clientWidth+1)b.push(n+' sborda '+m.scrollWidth);if(lang==='en'&&/ (della|perché|sono|una) /.test(x))b.push(n+' it')};
    ROOMS.forEach(r=>stepsOf(r).forEach(s=>{[0,1].forEach(z=>{PX.guess[r.id]=z?0:null;PX.taught[r.id]=z?[0]:null;RM.id=r.id;RM.step=s;hunt=null;tab='room';render();chk(r.id+s+z)})}));
    ['home','gym','quiz','twins','id','epi','blood','skin','cases','manual','atlas'].forEach(k=>{tab=k;render();chk(k)});return b})()`); ok(!bad.length, 'schermate ' + lg, bad); }
  await ev(`lang='it';go('home')`); await sleep(500); await shot('h2-m-home', false); await ev(`openRoom('ep','h')`); await sleep(400); await shot('h2-m-hunt', false); await ev(`S.lookOn=1;setSlide('ep_trans2');go('atlas')`); await sleep(400); await shot('h2-m-atlas', false);
  // reset completo
  await ev(`window.confirm=()=>true;drawSet();document.getElementById('vReset').click()`); ok(await ev(`Object.keys(localStorage).filter(k=>/histology-(qs|rq|guess|lessons|hf|tw|quizBest)$/.test(k)).length===0&&!Object.keys(PX.rq).length`), 'azzeramento');
  console.log(n + ' controlli del percorso');
};

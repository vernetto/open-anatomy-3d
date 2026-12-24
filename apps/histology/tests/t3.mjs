// Corso in sequenza e lezioni delle stanze. Uso: PAGE=apps/histology/index.html node apps/procedures/tests/run.mjs apps/histology/tests/t3.mjs
// SHOTS=1 salva anche le schermate (lente: la foto in movimento rallenta Chrome)
export default async ({ open, ev, shot: shot0, size, sleep }) => {
  const shot = (...a) => process.env.SHOTS ? shot0(...a) : 0, until = async (x, ms = 9000) => { for (let k = 0; k < ms / 100; k++) { if (await ev(x)) return true; await sleep(100); } return false; };
  let n = 0; const ok = (c, m, x = '') => { n++; if (!c) console.log('✗ ' + m, JSON.stringify(x)); };
  const has = s => ev(`!!document.querySelector(${JSON.stringify(s)})`), clk = s => ev(`document.querySelector(${JSON.stringify(s)}).click()`), txt = () => ev(`document.getElementById('main').innerText`);
  await open('lang=it');
  const d = await ev(`(()=>{const e=[]; LECT.forEach(l=>l.parts.forEach((p,pi)=>{const k=keyOf(l,pi); if(!JOURNEY[k]||JOURNEY[k].i.length!==3) e.push('viaggio '+k); p.scenes.forEach(s=>{if(s.k&&!SL[s.k]) e.push(k+' foto '+s.k); s.b.forEach(b=>{if(!b[0]||!b[1]) e.push(k+' testo'); if(b[2]&&b[2]!=='*'&&!pinsOf(s.k).some(q=>q[0]===b[2])) e.push(k+' etichetta '+s.k+'.'+b[2])})});}));
    Object.keys(FINDS).forEach(k=>FINDS[k].forEach(f=>{const pi=+k.split('-')[1],l=lecOf(k.split('-')[0]); if(!pinsOf(f[0]).some(p=>p[0]===f[1])||!findsOf(l,pi).some(x=>x.k===f[0])) e.push('trova '+k+' '+f)}));
    if(ROOMS.flatMap(r=>r.lec).join()!==LECT.map(l=>l.id).join()) e.push('stanze'); if(QUIZ.length!==207||Object.keys(QIDX).length!==132) e.push('quiz '+QUIZ.length); return e})()`); ok(!d.length, 'dati', d);
  // corso
  await clk('[data-tab="class"]'); await sleep(200); ok(await ev(`location.hash==='#/corso'`) && await ev(`document.querySelectorAll('.crs li').length`) === 11, 'pagina del corso'); await sleep(400); await shot('h3-course', false);
  await ev(`speak=(x,f)=>{stopVoice();const g=++vGen;vTimer=setTimeout(()=>g===vGen&&f&&f(),5)}`);   // voce istantanea: si prova la sequenza
  await clk('#wGo'); await sleep(300); ok(await ev(`PL&&PL.run&&PL.finds.length===0`) && !await has('.steps'), 'solo guardare'); await shot('h3-run', false);
  ok(await until(`!!document.querySelector('.upn')`), 'tra poco'); await shot('h3-next', false); ok(await until(`location.hash==='#/w/l1/2'`), 'parte 2 da sola', await ev('location.hash')); ok(await ev(`P_.seen['l1-0']===1`), 'vista');
  await ev(`go('#/w/l1/3/99')`); await until(`!!document.querySelector('.upn')`); ok((await txt()).includes('Prossima lezione'), 'annuncio lezione 2'); ok(await ev(`P_.seen['l1-2']===1`), 'progressi'); await clk('#uGo'); await sleep(300); ok(await ev(`location.hash==='#/w/l2/1'`), 'lezione 2');
  await ev(`go('#/w/l11/3/99')`); await until(`!!document.querySelector('.upn')`); ok((await txt()).includes('tutto il corso'), 'fine del corso'); await clk('#uGo'); await sleep(200); ok(await ev(`tab==='home'&&!PL`), 'poi le stanze');
  await ev(`go('#/w/l3/2')`); await sleep(200); await clk('[data-tab="class"]'); await sleep(200); ok((await txt()).includes('Riprendi: lezione 3, parte 2'), 'riprende dal punto');
  // stesse lezioni nella stanza: quattro tappe
  await ev(`openRoom('mu','l')`); await clk('.lpt .pri'); await sleep(200); ok(await has('.guess') && await has('.steps'), 'curiosità'); await sleep(300); await shot('h3-wonder', false); await clk('.guess'); await clk('#wGo'); await sleep(2500);
  let found = 0; for (let i = 0; i < 20 && !await has('#tNote'); i++) { if (await has('#fShow')) { found = 1; await shot('h3-find', false); await clk('#fShow'); await clk('#findbox button'); } await sleep(900); }
  ok(found, 'pausa per trovare una struttura'); ok(await has('#tNote'), 'spiegalo tu'); await clk('#tCmp'); await clk('#tGo'); await sleep(200); ok(await has('.qhead'), 'verifica');
  for (let i = 0; i < 12 && !await has('.score'); i++) { if (i === 0) await shot('h3-check', false); await ev(`(()=>{const o=document.querySelectorAll('.opt');for(const b of o){}; document.querySelector('.opt').click()})()`); await ev(`document.querySelector('.opt.ok')`); await clk('#bGo'); }
  ok(await ev(`P_.res['l6-0']!=null`), 'verifica salvata'); ok(await ev(`Object.keys(PX.qs).length>=4`), 'domande nel ripasso unico', await ev('Object.keys(PX.qs)'));
  // errori generati dalle foto: nel quiz, con il cerchio
  ok(await ev(`(()=>{markQ('pin|ki_cortex|glom',false);markQ('id|bone_ground',false);markQ('pin|ki_cortex|tubule',true);const a=qAt('pin|ki_cortex|glom');return a.o.length===4&&a.o[a.c][0]===LBL.glom[0]||a&&a.o.length===4})()`) && await ev(`!PX.qs['pin|ki_cortex|tubule']&&wrongQ().includes('id|bone_ground')`), 'domande dalle foto');
  await ev(`startRound('x',['pin|ki_cortex|glom'])`); ok(await has('.qpin .hring'), 'cerchio nel quiz'); await sleep(300); await shot('h3-pin', false); await ev(`qz2=null;saveRound()`);
  // barra, indietro del browser, palestra, collezione, misterioso
  await clk('[data-tab="gym"]'); await shot('h3-gym', false); await clk('[data-go="#/album"]'); await sleep(200); ok(await has('.album') && await ev(`document.querySelector('[data-tab=gym]').classList.contains('on')`), 'collezione'); await clk('.sl:not(.lock)'); await sleep(200); ok(await has('#chips'), 'vetrino');
  await ev('history.back()'); await sleep(400); ok(await has('.album'), 'indietro'); await ev(`go('#/mystery')`); await sleep(300); ok(await has('#mOut'), 'misterioso'); await clk('.opt'); await clk('#bGo'); 
  ok(await ev(`[...document.querySelectorAll('#tabs button')].filter(b=>b.offsetWidth).length`) === 7, 'sette voci');
  // lingua a metà lezione: stesso punto; impostazioni
  await ev(`go('#/w/l5/2/2')`); await sleep(100); await ev(`PL.playing=false;stopVoice();PL.i=2`); await clk('#bLang'); await sleep(200); ok(await ev(`lang==='en'&&PL&&PL.l.id==='l5'&&PL.pi===1&&PL.i>=2`), 'lingua', await ev('PL&&[PL.l.id,PL.pi,PL.i]')); await clk('#bRate'); ok(await ev(`document.getElementById('set').classList.contains('open')&&!!document.getElementById('vTest')`), 'pannello voce'); await clk('[data-r="2"]'); ok(await ev('rate===2&&store.get("rate")===2'), 'velocità');
  console.log(n + ' controlli delle lezioni');
};

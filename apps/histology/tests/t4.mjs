// Unione dei vecchi progressi e tutte le schermate delle lezioni su telefono. Uso: come t3.mjs
export default async ({ open, ev, shot, size, sleep }) => {
  let n = 0; const ok = (c, m, x = '') => { n++; if (!c) console.log('✗ ' + m, JSON.stringify(x)); };
  await open('lang=it');
  await ev(`localStorage.clear();const w=(k,v)=>localStorage.setItem(k,JSON.stringify(v));w('histology-quizBest',60);w('histology-lessons',['l1']);w('hclass-res',{'l2-0':100,'l2-1':86,'l2-2':71});w('hclass-seen',{'l2-0':1,'l2-1':1,'l2-2':1});w('hclass-fin',{l2:90});w('hclass-sched',{'l2-0':{l:2,t:Date.now()+9e8}});w('hclass-rate',1.5);w('hclass-rev',{'l3-0-0':{s:{id:'l3-0-0',ty:'m'},c:0},x:{s:{ty:'pin',k:'adipose',lbl:'nucleus'},c:0}});`);
  await open('lang=it');
  ok(await ev(`store.get('quizBest')===Math.round(60/75*207)`), 'risultato in proporzione'); ok(await ev(`roomOK(roomOf('ep'))&&stepDone(roomOf('ep'),'l')`), 'stanza già superata'); ok(await ev(`PX.qs[QIDX['l2-0-0']].l===3&&PX.qs[QIDX['l3-0-0']].l===0&&PX.qs['pin|adipose|nucleus'].l===0`), 'ripassi uniti', await ev('PX.qs')); ok(await ev('rate===OAVoice.rate'), 'velocità comune a tutti i moduli');
  const c = await ev(`JSON.stringify(PX.qs)`); await open('lang=it'); ok(c === await ev(`JSON.stringify(PX.qs)`), 'una volta sola');
  await size(380, 780);
  for (const lg of ['it', 'en']) { const bad = await ev(`(()=>{lang='${lg}';voiceOn=false;tab='class';$('main').classList.add('aula');const b=[],m=$('main');const chk=x=>{stopVoice();clearInterval(nextT);const s=m.innerText;if(/undefined|NaN|\\[object/.test(s))b.push(x+' testo');if(m.scrollWidth>m.clientWidth+1)b.push(x+' sborda '+m.scrollWidth);if(lang==='en'&&/ (della|perché|sono|una) /.test(s))b.push(x+' it')};
    viewCourse();chk('corso');viewAlbum();chk('album');viewMystery();chk('mystery');viewSlide('ki_cortex');chk('slide');
    LECT.forEach(l=>l.parts.forEach((p,pi)=>{const k=keyOf(l,pi);viewCurious(l,pi);chk(k+'c');viewPlayer(l,pi,0);chk(k+'p');PL=null;viewPlayer(l,pi,99,true);upNext();chk(k+'w');PL=null;viewTeach(l,pi);$('tCmp').click();chk(k+'t');viewCheck(l,pi);chk(k+'q')}));return b})()`); ok(!bad.length, 'schermate ' + lg, bad); }
  await ev(`lang='it';tab='home';go('#/corso')`); await sleep(500); await shot('h4-m-course', false); await ev(`go('#/w/l2/1/2')`); await sleep(700); await shot('h4-m-run', false); await ev(`openRoom('or','l')`); await sleep(300); await shot('h4-m-room', false);
  console.log(n + ' controlli di unione e telefono');
};

// Telefono: tutte le schermate a 380 px nelle due lingue. PAGE=apps/histology-class/index.html node apps/procedures/tests/run.mjs apps/histology-class/tests/t3.mjs
export default async ({ open, ev, shot, sleep, size, errors }) => {
  const ok = (c, m) => console.log((c ? 'OK  ' : 'FAIL') + ' ' + m);
  await size(380, 780); await open();
  await ev(`localStorage.clear(); localStorage.setItem('hclass-voice','false'); localStorage.setItem('hclass-sound','false'); location.hash='#/'; location.reload()`); await sleep(1800);
  await ev(`lang='it'; go('#/')`); await sleep(500); await shot('hm-hub', false);
  await ev(`go('#/l/l9/c/2')`); await sleep(500); await shot('hm-wonder', false);
  await ev(`go('#/l/l9/p/2')`); for (let i = 0; i < 20 && !(await ev(`!!PL`)); i++) await sleep(200); await ev(`stopVoice(); openFind(PL.finds[0],()=>{})`); await sleep(2400); await shot('hm-find', false);
  await ev(`go('#/l/l9/t/2')`); await sleep(300); await shot('hm-teach', false);
  // per ultima: dopo centinaia di replaceState Chrome ignora per qualche secondo i cambi di indirizzo
  for (const lg of ['it', 'en']) { const over = await ev(`(()=>{lang='${lg}'; const b=[]; const see=h=>{ history.replaceState(0,'',h); route(); const m=document.getElementById('main'); if (m.scrollWidth>m.clientWidth+1) b.push('largo '+h); };
    for (const l of LECT) { see('#/l/'+l.id); for (let i=1;i<=l.parts.length;i++) for (const s of ['c','p','t','q']) { see('#/l/'+l.id+'/'+s+'/'+i); if (!document.querySelector('#main .steps')) b.push(l.id+s+i); } }
    ['#/','#/album','#/a/goblet','#/warm','#/l/l2/mystery','#/credits'].forEach(see); return b.slice(0,8);})()`); ok(!over.length, lg + ': 149 schermate aperte ' + over.join(',')); }
  console.log('errori JS:', errors.length);
};

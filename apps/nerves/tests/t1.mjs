// Uso (dalla radice del repo): PAGE=apps/nerves/index.html node apps/procedures/tests/run.mjs apps/nerves/tests/t1.mjs
export default async ({ open, ev, shot, sleep }) => {
  await open('lang=it');
  for (const tab of ['home', 'body', 'reflex', 'disc', 'stroke', 'cases', 'quiz', 'manual']) { await ev(`go('${tab}')`); await sleep(250); await shot('n-' + tab, false); }
  await ev(`go('body');les.view='derm';render()`); await shot('n-derm', false);
  await ev(`les.view='myo';render()`); await shot('n-myo', false);
  await ev(`les.view='sens';les.mode='cord';les.cord='C6';les.type='complete';render()`); await shot('n-c6', false);
  await ev(`les.type='hemi';les.cord='T6';render()`); await shot('n-hemi', false);
  await ev(`les.mode='nerve';les.nerve='ulnar';render()`); await shot('n-ulnar', false);
  await ev(`les.view='mot';les.nerve='peroneal';render()`); await shot('n-peroneal-mot', false);
  await ev(`go('reflex');les.mode='cord';les.cord='T10';les.type='complete';les.shock=0;render();document.querySelectorAll('[data-ham]').forEach(b=>b.click())`); await sleep(400); await shot('n-reflex-hit', false);
  console.log(await ev(`REFLEXES.map(r=>r.id+':'+reflexRes(r,'R')).join(' ')`));
  await ev(`les.mode='stroke';les.stroke='mca';les.side='L'`); console.log(await ev(`REFLEXES.map(r=>r.id+':'+reflexRes(r,'R')+'/'+reflexRes(r,'L')).join(' ')`));
  await ev(`go('disc');les.disc='L5-S1';les.side='L';render()`); await shot('n-disc-s1', false);
  await ev(`go('stroke');les.stroke='aca';les.side='R';les.view='mot';render()`); await shot('n-aca', false);
  await ev(`startLesson(1)`); await sleep(300); await shot('n-lesson', false);
  await open('lang=en'); await ev(`go('body')`); await shot('n-en', false);
};

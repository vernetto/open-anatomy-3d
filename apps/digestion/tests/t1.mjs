// Uso: PAGE=apps/digestion/index.html node apps/procedures/tests/run.mjs apps/digestion/tests/t1.mjs
export default async ({ open, ev, shot, sleep }) => {
  await open('lang=it'); await sleep(800); await shot('d-home', false);
  for (const tt of [.04, .3, .45, .57, .7, .85, 1]) { await ev(`go('journey');S.t=${tt};hud()`); await sleep(150);
    console.log(tt, await ev(`(()=>{const {i}=segAt(S.t);return SEGS[i].k+' '+fmtMin(clock(S.t))+' C'+Math.round(nut('c',S.t).abs)+' P'+Math.round(nut('p',S.t).abs)+' F'+Math.round(nut('f',S.t).abs)+' fl'+flow(S.t).toFixed(1)})()`)); }
  await ev(`S.t=.45;go('journey')`); await sleep(300); await shot('d-journey', false);
  await ev(`S.cond='panc';S.t=.8;render()`); console.log('panc', await ev(`['c','p','f'].map(k=>Math.round(nut(k,S.t).abs)).join(' ')`)); await shot('d-panc', false);
  await ev(`S.cond='none';go('motility')`); for (const m of ['peri', 'seg', 'mass', 'ileus']) { await ev(`S.mode='${m}';S.phase=${JSON.stringify({peri:'oral',seg:'phar',mass:'eso',ileus:'phar'})}['${m}'];render()`); await sleep(700); await shot('d-mot-' + m, false); }
  await ev(`go('enzymes')`); await sleep(200); await shot('d-enz', false);
  await ev(`S.enz='plip';S.sub='fat';S.ph=8;S.bile=0;render()`); console.log('plip no bile', await ev(`activity().a.toFixed(2)`));
  await ev(`S.bile=1;S.temp=70;render()`); console.log('plip 70', await ev(`activity().a.toFixed(2)`));
  for (const st of ['ileo', 'trans', 'sig']) { await ev(`go('stoma');S.st='${st}';S.look='derm';S.cut=40;render()`); await sleep(300); await shot('d-st-' + st, false); }
  await ev(`for (let i=0;i<10;i++) document.querySelector('[data-chg="'+i+'"]').click()`); console.log('chg', await ev(`S.chg.length`));
  await ev(`for (let i = 0; i < LESSONS.length; i++) { startLesson(i); for (let k = 0; k < 12; k++) if (L.on && L.si < LESSONS[i].steps.length - 1) { L.si++; runStep(); } } stopLesson()`);
  for (const tb of ['cases', 'quiz', 'manual']) { await ev(`go('${tb}')`); }
  await open('lang=en'); await ev(`go('stoma')`); await sleep(300); await shot('d-en', false);
};

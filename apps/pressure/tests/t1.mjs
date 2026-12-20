// Prova di tutte le schede, del simulatore e di una lezione. Uso (dalla radice del repo):
// PAGE=apps/pressure/index.html node apps/procedures/tests/run.mjs apps/pressure/tests/t1.mjs
export default async ({ open, ev, shot, sleep, errors }) => {
  await open('lang=it');
  for (const tab of ['home', 'pose', 'time', 'stage', 'prev', 'care', 'cases', 'quiz', 'manual']) {
    await ev(`go('${tab}')`); await sleep(300); await shot('p-' + tab);
  }
  for (const p of ['semi30', 'fowler', 'lat90', 'lat30', 'prone', 'chair']) { await ev(`go('pose');poseSel='${p}';render()`); await sleep(150); await shot('pose-' + p, false); }
  for (const s of ['s2', 's3', 's4', 'un', 'dti', 'md']) { await ev(`go('stage');stageSel='${s}';render()`); await sleep(150); await shot('st-' + s, false); }
  // simulatore: supino 24 h, materasso standard, Braden 12
  const r1 = await ev(`(()=>{simReset();Object.assign(sim.cfg,{surface:'standard',braden:12,heels:false,moist:true,every:0});for(let i=0;i<1440;i++)simStep(1);return Object.fromEntries(Object.entries(sim.peak).filter(e=>e[1]>0).map(([k,v])=>[k,stageOf(v)]))})()`);
  console.log('supino 24h standard B12:', JSON.stringify(r1));
  const r2 = await ev(`(()=>{simReset();Object.assign(sim.cfg,{surface:'foam',braden:12,heels:true,moist:true,every:2,pattern:'tilt'});for(let i=0;i<1440;i++)simStep(1);return Object.fromEntries(Object.entries(sim.peak).filter(e=>e[1]>0).map(([k,v])=>[k,stageOf(v)]))})()`);
  console.log('schiuma, talloni, ogni 2h 30°:', JSON.stringify(r2));
  const r3 = await ev(`(()=>{simReset();Object.assign(sim.cfg,{surface:'standard',braden:12,heels:true,moist:true,every:2,pattern:'ninety'});for(let i=0;i<1440;i++)simStep(1);return Object.fromEntries(Object.entries(sim.peak).filter(e=>e[1]>0).map(([k,v])=>[k,stageOf(v)]))})()`);
  console.log('standard, ogni 2h 90°:', JSON.stringify(r3));
  const r4 = await ev(`(()=>{simReset();Object.assign(sim.cfg,{surface:'standard',braden:12,heels:true,moist:true,every:2,pattern:'tilt'});for(let i=0;i<1440;i++)simStep(1);return Object.fromEntries(Object.entries(sim.peak).filter(e=>e[1]>0).map(([k,v])=>[k,stageOf(v)]))})()`);
  console.log('standard, ogni 2h 30°:', JSON.stringify(r4));
  const r5 = await ev(`(()=>{simReset();Object.assign(sim.cfg,{surface:'standard',braden:12,heels:true,moist:true,every:0});turnTo('chair');for(let i=0;i<240;i++)simStep(1);return Object.fromEntries(Object.entries(sim.peak).filter(e=>e[1]>0).map(([k,v])=>[k,stageOf(v)]))})()`);
  console.log('poltrona 4h:', JSON.stringify(r5));
  await ev(`go('time');sim.ended=true;render()`); await sleep(300); await shot('time-end');
  await ev(`startLesson(2)`); await sleep(500); await shot('lesson3');
  await ev(`go('care');document.querySelector('[data-dr=foam]').click()`); await sleep(200); await shot('care-ans');
  await ev(`go('cases');document.querySelector('[data-case]').click()`); await sleep(200); await ev(`document.querySelector('[data-co]').click()`); await shot('case');
  await open('lang=en'); await ev(`go('stage')`); await shot('en-stage');
};

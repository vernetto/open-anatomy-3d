// Spiegazioni del materiale e tutor vocale (sottotitoli): preparazione, anatomia, procedura, suggerimenti
export default async ({ open, ev, sleep, shot }) => {
  await open('lang=it'); await sleep(300);
  await ev(`document.querySelector('[data-start=venipuncture]').click()`); await sleep(300);
  console.log('intro:', (await ev(`document.getElementById('tuText').textContent`)).slice(0, 90));
  console.log('desc mancanti:', await ev(`JSON.stringify(Object.values(VAP.procs).flatMap(p=>p.equipment.filter(e=>!e.desc).map(e=>p.id+':'+e.id)))`));
  console.log('use mancanti:', await ev(`JSON.stringify(Object.values(VAP.procs).flatMap(p=>p.equipment.filter(e=>e.ok&&!e.use).map(e=>p.id+':'+e.id)))`));
  console.log('why mancanti:', await ev(`JSON.stringify(Object.values(VAP.procs).flatMap(p=>p.sequence.steps.filter(e=>!e.why).map(e=>p.id+':'+e.id)))`));
  await ev(`document.querySelector('.mat-i[data-info=cannula]').click()`); await sleep(100);
  console.log('info:', await ev(`document.getElementById('matinfo').innerText.slice(0,100)`), '| sel:', await ev(`VAP.app.prep.equip.size`));
  await ev(`document.querySelector('.mat[data-id=tourniquet]').click(); document.querySelector('.mat[data-id=cotton]').click()`); await sleep(100);
  console.log('dubbio:', await ev(`document.getElementById('tuText').textContent`));
  await ev(`document.getElementById('ok').click()`); await sleep(200);
  console.log('fb:', await ev(`document.getElementById('tuText').textContent.slice(0,160)`));
  await shot('t18-equip');
  await ev(`document.getElementById('nx').click()`); await sleep(200);
  await ev(`document.querySelectorAll('[data-add]')[0].click()`); await ev(`document.getElementById('ok').click()`); await sleep(200);
  console.log('seq:', await ev(`document.getElementById('tuText').textContent.slice(0,160)`));
  await shot('t18-seq');
  // procedura: suggerimento dopo inattività
  await open('lang=it&proc=venipuncture&step=3&skip=1'); await sleep(300);
  console.log('istr:', (await ev(`document.getElementById('tuText').textContent`)).slice(0, 80));
  await ev(`VAP.tutor.stop()`); await sleep(19000);
  console.log('hint:', await ev(`document.getElementById('tuText').textContent`));
  await open('lang=en&proc=ngt&step=2&skip=1'); await sleep(300);
  await ev(`document.querySelector('.sitem').click()`); await sleep(100);
  console.log('anat:', await ev(`document.getElementById('tuText').textContent`));
  console.log('pron:', await ev(`VAP.tutor.forSpeech('Ago a 15–30°, pH ≤ 5,5, SpO₂ 86%, 21 G, 2–3 minuti, 38 mm')`));
  await shot('t18-anat', false);
};

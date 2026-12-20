// Uso: PAGE=apps/handling/index.html node apps/procedures/tests/run.mjs apps/handling/tests/t1.mjs
export default async ({ open, ev, shot, sleep }) => {
  await open('lang=it');
  for (const tab of ['home', 'rules', 'cases', 'quiz', 'manual']) { await ev(`go('${tab}')`); await sleep(200); await shot('h-' + tab, false); }
  await ev(`go('lab')`); await sleep(6000);
  const rows = [];
  for (const task of ['stand', 'box', 'boost', 'transfer', 'floor', 'care']) for (const tech of task === 'stand' ? ['x'] : ['bad', 'good']) {
    await ev(`setTask('${task}', '${tech}'==='x'?'bad':'${tech}'); render()`); await sleep(500);
    const r = await ev(`(()=>{const l=H3D.last; return {C:Math.round(l.L.C), phi:Math.round(l.r.phi*180/Math.PI), fl:Math.round(l.r.fl*180/Math.PI), dH:+l.L.dH.toFixed(2), M:Math.round(l.L.M), hy:+l.L.hands.y.toFixed(2), hz:+l.L.hands.z.toFixed(2)}})()`);
    rows.push(task + ' ' + tech + ' ' + JSON.stringify(r)); await shot(`h-${task}-${tech}`, false);
  }
  console.log(rows.join('\n'));
  await ev(`startLesson(0)`); await sleep(500); await shot('h-lesson', false);
  await open('lang=en'); await ev(`go('lab')`); await sleep(5000); await shot('h-en', false);
};

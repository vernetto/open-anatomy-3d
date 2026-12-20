export default async ({ open, ev, click, sleep, clipShot }) => {
  await open('lang=en&proc=venipuncture&step=3&skip=1'); await sleep(500);
  await ev(`document.getElementById('tq').click()`); await ev(`document.getElementById('anchor').click()`);
  const p = await ev(`(()=>{const e=VAP.app.stages.venipuncture.eng;const a=VAP.sim.anchorOf(e,'c1254');return e.toScreen(new THREE.Vector3(...a));})()`);
  await click(p[0], p[1]);
  for (let i = 0; i < 60; i++) { await ev(`VAP.app.sim.advance(0.5)`); if (await ev(`!!VAP.app.R.inVein`)) break; }
  await ev(`VAP.app.sim.sideView()`); await ev(`VAP.app.stages.venipuncture.eng.setView({dist:150})`); await ev(`VAP.app.stages.venipuncture.draw()`); await sleep(300);
  await ev(`document.querySelectorAll('.msg,.draghint').forEach(m=>m.style.display='none')`); await clipShot('og-a', '.cvwrap');
  await open('lang=en&proc=ngt&step=3&skip=1'); await sleep(300);
  for (let i = 0; i < 3; i++) { const q = await ev(`VAP.app.stages.ngt.eng.toScreen(new THREE.Vector3(...VAP.app.sim.NEXP[${i}]))`); await click(q[0], q[1]); }
  await ev(`document.getElementById('go').click()`);
  await ev(`(()=>{const a=document.getElementById('aim');a.value=5;a.oninput({target:a})})()`);
  for (let i = 0; i < 200; i++) { await ev(`VAP.app.sim.advance(2.5)`); if (await ev(`VAP.app.sim.st.s > VAP.app.sim.sJ - 6`)) break; }
  await ev(`document.getElementById('flex').click()`); await ev(`VAP.app.sim.swallow()`);
  for (let i = 0; i < 400; i++) { await ev(`VAP.app.sim.advance(2.5)`); if (await ev(`VAP.app.sim.st.s >= VAP.app.sim.st.nexLen*10`)) break; }
  await ev(`VAP.app.stages.ngt.eng.setView({target:[0,1380,20],dist:820})`); await ev(`VAP.app.stages.ngt.draw()`); await sleep(300);
  await ev(`document.querySelectorAll('.msg,.draghint').forEach(m=>m.style.display='none')`); await clipShot('og-b', '.cvwrap');
};

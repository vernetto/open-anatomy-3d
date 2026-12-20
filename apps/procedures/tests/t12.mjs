export default async ({ open, ev, click, sleep, shot }) => {
  for (const hab of ['average', 'obese']) for (const len of [38, 25]) {
  await open(`lang=it&proc=imvg&step=3&skip=1`); await sleep(300);
  await ev(`VAP.app.prep.habitus='${hab}'`);
  // ricrea lo stadio con la corporatura (getStage la usa solo alla creazione): rifaccio da capo
  await ev(`(()=>{const a=VAP.app;a.stages.imvg.wrap.remove();delete a.stages.imvg;a.prep.needleLen=${len};})()`);
  await ev(`document.querySelectorAll('nav .step')[0]`); 
  await ev(`(()=>{VAP.app.step=3;document.getElementById('lang').click();document.getElementById('lang').click();})()`); await sleep(500);
  for (const k of ['asis','tub','gt']) { const p = await ev(`VAP.app.stages.imvg.eng.toScreen(new THREE.Vector3(...VAP.app.LM.${k}.skin))`); await click(p[0], p[1]); }
  await ev(`document.getElementById('palp').click()`); await ev(`document.getElementById('z').click()`);
  const p = await ev(`VAP.app.stages.imvg.eng.toScreen(new THREE.Vector3(...VAP.app.LM.site))`);
  await click(p[0], p[1]);
  if (hab === 'average' && len === 38) await shot('h-imvg-site', false);
  console.log(hab, len, 'fat', await ev(`VAP.app.stages.imvg.eng.fat`), 'ahead', await ev(`JSON.stringify(VAP.app.sim.ahead.segments.map(x=>x.id+':'+x.from.toFixed(1)))`));
  for (let i = 0; i < 120; i++) await ev(`VAP.app.sim.advance(0.5)`);
  await ev(`document.getElementById('inj') && document.getElementById('inj').click()`); await sleep(2500);
  console.log('  ->', await ev(`JSON.stringify({d:VAP.app.sim.st.depth,ins:VAP.app.sim.st.inside&&VAP.app.sim.st.inside.id,inj:VAP.app.R.injected,lm:Object.keys(VAP.app.R.landmarks),sd:VAP.app.R.siteDist,ev:VAP.app.sim.st.events.map(e=>e.key)})`));
  if (hab === 'average' && len === 38) await shot('h-imvg-inj', false);
  }
};

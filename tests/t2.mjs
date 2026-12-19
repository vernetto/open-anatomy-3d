export default async ({ open, ev, shot, sleep, click }) => {
  await open('lang=it&proc=venipuncture&step=3&skip=1'); await sleep(1000);
  const p = await ev(`(()=>{const e=VAP.app.stages.venipuncture.eng;const a=VAP.sim.anchorOf(e,'c1254');return e.toScreen(new THREE.Vector3(...a));})()`);
  await ev(`document.getElementById('tq').click()`); await ev(`document.getElementById('anchor').click()`);
  await click(p[0], p[1]); await sleep(300);
  console.log(await ev(`JSON.stringify({az:VAP.app.sim.st.az, al:VAP.app.sim.st.alignedTo, dv:VAP.app.stages.venipuncture.eng.nearestOnPart('c1254',VAP.app.sim.st.entry.toArray()).d})`));
  for (let i = 0; i < 40; i++) { await ev(`VAP.app.sim.advance(0.5)`); if (await ev(`!!VAP.app.R.inVein`)) break; }
  console.log(await ev(`JSON.stringify({d:VAP.app.sim.st.depth,ins:VAP.app.sim.st.inside&&VAP.app.sim.st.inside.id, segs:VAP.app.sim.an.segments.map(s=>s.id+':'+s.from.toFixed(1)+'-'+s.to.toFixed(1))})`));
  await shot('b-in', false);
  await ev(`VAP.app.sim.sideView()`); await sleep(200); await shot('b-side', false);
  for (let i = 0; i < 30; i++) { await ev(`VAP.app.sim.advance(0.5)`); }
  console.log(await ev(`JSON.stringify({d:VAP.app.sim.st.depth,ins:VAP.app.sim.st.inside&&VAP.app.sim.st.inside.id,ev:VAP.app.sim.st.events.map(e=>e.key)})`));
  await shot('b-deep', false);
};

const st = k => `JSON.stringify({d:VAP.app.sim.st.depth,ins:VAP.app.sim.st.inside&&VAP.app.sim.st.inside.id,ev:VAP.app.sim.st.events.map(e=>e.key),R:Object.fromEntries(Object.entries(VAP.app.R).filter(([k,v])=>typeof v!=='object'))})`;
export default async ({ open, ev, shot, sleep, click }) => {
  // EGA
  await open('lang=it&proc=abg&step=3&skip=1'); await sleep(800);
  const p = await ev(`(()=>{const e=VAP.app.stages.abg.eng;const a=VAP.abgSite(e);return e.toScreen(new THREE.Vector3(...a));})()`);
  console.log('radiale', p);
  await ev(`document.getElementById('wrist').click()`); await ev(`document.getElementById('palp').click()`);
  await click(p[0], p[1]); await sleep(200); await shot('c-abg-palp', false);
  await ev(`document.getElementById('palp').click()`);
  await click(p[0], p[1]); await ev(`VAP.app.sim.setAngle(40)`);
  for (let i = 0; i < 40; i++) { await ev(`VAP.app.sim.advance(0.5)`); if (await ev(`!!VAP.app.R.inArtery`)) break; }
  await sleep(3000); console.log('abg', await ev(st())); await shot('c-abg-in', false);
  // IM
  await open('lang=it&proc=imvg&step=3&skip=1'); await sleep(800); await shot('d-imvg', false);
  const lm = await ev(`(()=>{const e=VAP.app.stages.imvg.eng;return ['asis','tub','gt'].map(k=>null)})()`);
  console.log(await ev(`JSON.stringify(VAP.app.stages.imvg.eng.view.target.toArray())`));
  // SNG
  await open('lang=it&proc=ngt&step=3&skip=1'); await sleep(800); await shot('e-ngt', false);
};

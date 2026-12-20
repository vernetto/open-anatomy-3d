export default async ({ open, ev, click, sleep, shot }) => {
  await open('lang=it&proc=ngt&step=3&skip=1'); await sleep(500);
  for (let i = 0; i < 3; i++) { const p = await ev(`VAP.app.stages.ngt.eng.toScreen(new THREE.Vector3(...VAP.app.sim.NEXP[${i}]))`); console.log('nex', i, p.map(Math.round)); await click(p[0], p[1]); }
  console.log('NEX', await ev(`VAP.app.sim.st.nexLen`));
  await ev(`document.getElementById('go').click()`);
  await ev(`(()=>{const a=document.getElementById('aim');a.value=5;a.oninput({target:a})})()`);
  const S = () => ev(`JSON.stringify({s:VAP.app.sim.st.s.toFixed(0),w:VAP.app.sim.where(),b:VAP.app.sim.st.branch,spo2:VAP.app.sim.st.spo2.toFixed(0),ev:VAP.app.sim.st.events.map(e=>e.key)})`);
  // fino alla faringe
  for (let i = 0; i < 200; i++) { await ev(`VAP.app.sim.advance(2.5)`); if (await ev(`VAP.app.sim.st.s > VAP.app.sim.sJ - 6`)) break; }
  console.log('faringe', await S()); await shot('f-ngt-phar', false);
  await ev(`document.getElementById('flex').click()`); await ev(`VAP.app.sim.swallow()`);
  for (let i = 0; i < 12; i++) await ev(`VAP.app.sim.advance(2.5)`);
  console.log('dopo deglutizione', await S());
  for (let i = 0; i < 400; i++) { await ev(`VAP.app.sim.advance(2.5)`); if (await ev(`VAP.app.sim.st.s >= VAP.app.sim.st.nexLen*10`)) break; }
  console.log('al segno', await S()); await shot('f-ngt-stomach', false);
  // ramo sbagliato: nuova prova senza deglutizione
  await open('lang=it&proc=ngt&step=3&skip=1'); await sleep(300);
  for (let i = 0; i < 3; i++) { const p = await ev(`VAP.app.stages.ngt.eng.toScreen(new THREE.Vector3(...VAP.app.sim.NEXP[${i}]))`); await click(p[0], p[1]); }
  await ev(`document.getElementById('go').click()`);
  await ev(`(()=>{const a=document.getElementById('aim');a.value=5;a.oninput({target:a})})()`);
  for (let i = 0; i < 120; i++) await ev(`VAP.app.sim.advance(2.5)`);
  await sleep(1500); console.log('senza deglutire', await S()); await shot('f-ngt-airway', false);
};

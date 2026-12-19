export default async ({ open, ev, click, sleep, shot }) => {
  await open('lang=it&proc=venipuncture&step=3&skip=1'); await sleep(500);
  await ev(`document.getElementById('tq').click()`); await ev(`document.getElementById('anchor').click()`);
  const p = await ev(`(()=>{const e=VAP.app.stages.venipuncture.eng;const a=VAP.sim.anchorOf(e,'c1254');return e.toScreen(new THREE.Vector3(...a));})()`);
  await click(p[0], p[1]);
  for (let i = 0; i < 60; i++) { await ev(`VAP.app.sim.advance(0.5)`); if (await ev(`!!VAP.app.R.inVein`)) break; }
  await ev(`VAP.app.sim.advance(0.5)`);
  await ev(`document.getElementById('fill').click()`); await sleep(5600);
  console.log(await ev(`JSON.stringify({tubes:VAP.app.R.filledTubes,inVein:VAP.app.R.inVein})`));
  await ev(`document.getElementById('tq').click()`); await ev(`document.getElementById('out').click()`); await sleep(100);
  await ev(`document.getElementById('press') && document.getElementById('press').click()`);
  await shot('k-ven-end', false);
  await ev(`document.getElementById('toAss').click()`); await sleep(200);
  console.log(await ev(`document.querySelector('.result').innerText.replace(/\\n/g,' ')`));
  console.log(await ev(`[...document.querySelectorAll('.tbl tr')].map(r=>r.innerText.replace(/\\s+/g,' ')).join(' | ')`));
  // SNG: verifica
  await open('lang=en&proc=ngt&step=3&skip=1'); await sleep(300);
  for (let i = 0; i < 3; i++) { const q = await ev(`VAP.app.stages.ngt.eng.toScreen(new THREE.Vector3(...VAP.app.sim.NEXP[${i}]))`); await click(q[0], q[1]); }
  await ev(`document.getElementById('go').click()`);
  await ev(`(()=>{const a=document.getElementById('aim');a.value=5;a.oninput({target:a})})()`);
  for (let i = 0; i < 200; i++) { await ev(`VAP.app.sim.advance(2.5)`); if (await ev(`VAP.app.sim.st.s > VAP.app.sim.sJ - 6`)) break; }
  await ev(`document.getElementById('flex').click()`); await ev(`VAP.app.sim.swallow()`);
  for (let i = 0; i < 400; i++) { await ev(`VAP.app.sim.advance(2.5)`); if (await ev(`VAP.app.sim.st.s >= VAP.app.sim.st.nexLen*10`)) break; }
  await ev(`document.getElementById('atmark').click()`);
  await ev(`document.querySelector('#verify [data-v="ph"]').click()`); await sleep(100);
  await ev(`document.getElementById('fix').click()`); await sleep(100);
  await shot('k-ngt-verify', true);
  await ev(`document.getElementById('toAss').click()`); await sleep(200);
  console.log(await ev(`document.querySelector('.result').innerText.replace(/\\n/g,' ')`));
  console.log(await ev(`[...document.querySelectorAll('.tbl tr')].map(r=>r.innerText.replace(/\\s+/g,' ')).join(' | ')`));
};

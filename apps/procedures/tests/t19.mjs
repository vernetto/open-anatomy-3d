// La tutor corregge: nervo/arteria in un prelievo troppo profondo
export default async ({ open, ev, sleep, click }) => {
  await open('lang=it&proc=venipuncture&step=3&skip=1'); await sleep(300);
  await ev(`document.getElementById('tq').click()`); await ev(`document.getElementById('anchor').click()`);
  const p = await ev(`(()=>{const e=VAP.app.stages.venipuncture.eng;const a=VAP.sim.anchorOf(e,'c1254');return e.toScreen(new THREE.Vector3(...a));})()`);
  await click(p[0], p[1]);
  const said = [];
  await ev(`window._said=[];new MutationObserver(()=>window._said.push(document.getElementById("tuText").textContent)).observe(document.getElementById("tuText"),{childList:true,characterData:true,subtree:true})`);
  for (let i = 0; i < 80; i++) await ev(`VAP.app.sim.advance(0.5)`);
  console.log(JSON.stringify(await ev(`window._said`), null, 1));
  console.log('eventi:', await ev(`JSON.stringify(VAP.app.sim.st.events.map(e=>e.key))`));
};

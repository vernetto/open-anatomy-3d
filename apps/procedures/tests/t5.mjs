export default async ({ open, ev, shot, sleep, click }) => {
  await open('lang=it&proc=abg&step=3&skip=1'); await sleep(800);
  const p = await ev(`(()=>{const e=VAP.app.stages.abg.eng;const a=VAP.abgSite(e);return e.toScreen(new THREE.Vector3(...a));})()`);
  await ev(`document.getElementById('wrist').click()`);
  await click(p[0], p[1]); await ev(`VAP.app.sim.setAngle(40)`);
  console.log(await ev(`(()=>{const e=VAP.app.stages.abg.eng,s=VAP.app.sim.st,q=s.entry.toArray();const a=VAP.abgSite(e);const sk=e.skinAbove(a);
   const an=VAP.app.sim.ahead;return JSON.stringify({site:a.map(Math.round),skinAbove:sk&&sk.point.toArray().map(Math.round),entry:q.map(Math.round),dA:e.nearestOnPart('c1081',q).d.toFixed(1),az:s.az,al:s.alignedTo,n:s.normal.toArray().map(v=>v.toFixed(2)),segs:an&&an.segments.map(x=>x.id+':'+x.from.toFixed(1)+'-'+x.to.toFixed(1))})})()`));
  await shot('c-abg-site', false);
};

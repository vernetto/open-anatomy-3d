export default async ({ open, ev, click, sleep }) => {
  await open('lang=it&proc=abg&step=3&skip=1'); await sleep(500);
  const c = await ev(`(()=>{const e=VAP.app.stages.abg.eng;const a=VAP.abgSite(e);return e.toScreen(new THREE.Vector3(...a));})()`);
  await click(c[0], c[1]); await sleep(100);
  console.log(await ev(`(()=>{const e=VAP.app.stages.abg.eng,s=VAP.app.sim.st,q=s.entry.toArray(),N=s.normal.toArray();const a=VAP.abgSite(e);
    return JSON.stringify({a:a.map(Math.round),q:q.map(x=>x.toFixed(1)),N:N.map(x=>x.toFixed(2)),cam:e.view.dir.toArray().map(x=>x.toFixed(2)),perpN:e.analyzeLine(q,N.map(v=>-v),25).segments.map(x=>x.id+':'+x.from.toFixed(1)),perpCam:e.analyzeLine(q,e.view.dir.toArray().map(v=>-v),25).segments.map(x=>x.id+':'+x.from.toFixed(1)), clip:e.clip.length})})()`));
  console.log(await ev(`(()=>{const out=[];for(const ang of [20,30,40,60,80])for(let az=-90;az<=90;az+=15){VAP.app.sim.setAngle(ang);VAP.app.sim.setAz(az);const v=VAP.app.sim.ahead.segments.filter(x=>x.cls==='artery');if(v.length)out.push(ang+'/'+az+':'+v.map(x=>x.id+'@'+x.from.toFixed(1)).join(','));}return out.join('  ')})()`));
};

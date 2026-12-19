export default async ({ open, ev }) => {
  for (const [proc, tgt] of [['venipuncture','c1254'],['abg','c1081']]) {
  await open(`lang=it&proc=${proc}&step=3&skip=1`);
  console.log(proc, await ev(`(()=>{const e=VAP.app.stages['${proc}'].eng;const a='${proc}'==='abg'?VAP.abgSite(e):VAP.sim.anchorOf(e,'${tgt}');const h=e.skinAbove(a);
   const q=h.point.toArray(); const n=h.normal.toArray(); const dn=e.nearestOnPart('${tgt}',q);
   const perp=e.analyzeLine(q,n.map(v=>-v),30).segments.map(x=>x.id+':'+x.from.toFixed(1)+'-'+x.to.toFixed(1));
   return JSON.stringify({a:a.map(Math.round),skin:q.map(Math.round),dist:dn.d.toFixed(1),perp})})()`));
  }
};

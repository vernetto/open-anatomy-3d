export default async ({ open, ev }) => {
  await open('lang=it&proc=venipuncture&step=3&skip=1');
  console.log(await ev(`(()=>{const e=VAP.app.stages.venipuncture.eng;const a=VAP.sim.anchorOf(e,'c1254');const c=e.byId.c1254.g.boundingSphere;const h=e.skinAbove(a);
   return JSON.stringify({a:a.map(Math.round), c:[c.center.x,c.center.y,c.center.z].map(Math.round), r:Math.round(c.radius), sk:h&&h.point.toArray().map(Math.round), view:e.view.target.toArray().map(Math.round), camdir:e.view.dir.toArray()})})()`));
};

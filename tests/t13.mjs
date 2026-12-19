export default async ({ open, ev, click, sleep, shot }) => {
  await open(`lang=it&proc=imvg&step=3&skip=1`); await sleep(300);
  console.log(await ev(`(()=>{const e=VAP.app.stages.imvg.eng,L=VAP.app.LM;const r={};for(const k of ['asis','tub','gt'])r[k]=[L[k].bone.map(Math.round),L[k].skin.map(Math.round)];r.site=L.site.map(Math.round);
   const gm=e.byId.m648.g.boundingSphere;r.gmed=[gm.center.x,gm.center.y,gm.center.z].map(Math.round);r.gmedNear=e.nearestOnPart('m648',L.site);
   const h=e.skinAbove(e.nearestOnPart('m648',L.site).p,[1,0,0.05]);r.dirs=[];for(const d of [[-1,0,0],[-1,0,-0.3],[-0.9,0,0.4]])r.dirs.push(e.analyzeLine(L.site,d,60).segments.map(x=>x.id+':'+x.from.toFixed(0)).join(' '));
   r.box=e.M.box;return JSON.stringify(r)})()`));
};

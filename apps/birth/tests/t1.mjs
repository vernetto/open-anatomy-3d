// Uso: PAGE=apps/birth/index.html node apps/procedures/tests/run.mjs apps/birth/tests/t1.mjs
export default async ({ open, ev, shot, sleep }) => {
  await open('lang=it'); await ev(`go('pelvis')`); await sleep(5000);
  console.log(await ev(`JSON.stringify(Object.fromEntries(Object.entries(B3D.meas).map(([k,v])=>[k,+v.toFixed(1)])))`));
  console.log(await ev(`JSON.stringify(Object.fromEntries(Object.entries(B3D.LM).map(([k,v])=>[k,v.toArray().map(x=>+(x*100).toFixed(1))])))`));
  await sleep(1500); await shot('b-pelvis', false);
  for (const v of ['front', 'top', 'below']) { await ev(`B.view='${v}';render()`); await sleep(2000); await shot('b-pelvis-' + v, false); }
  await ev(`B.view='lat';go('passage')`); await sleep(2000);
  for (const tt of (process.env.TT || '0,.22,.42,.6,.76,.87,1').split(',').map(Number)) { await ev(`B.t=${tt};B3D.update()`); await sleep(400);
    console.log(tt, await ev(`(()=>{const s=B3D.state;return [s.station.toFixed(1),s.pos,s.diam,s.room.toFixed(1)].join(' ')})()`)); if (!process.env.NOSHOT) await shot('b-t' + tt, false); }
};

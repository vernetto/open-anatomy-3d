/* Ogni struttura si vede davvero dalla sua inquadratura? Misura l'occlusione sul modello e, con SHOTS=1, salva un'immagine per struttura.
   PAGE=apps/cranium/index.html node apps/procedures/tests/run.mjs apps/cranium/tests/viste.mjs */
export default async ({ open, ev, shot, size, sleep }) => {
  await size(+(process.env.W || 1500), +(process.env.H || 860)); await open('lang=it'); await ev(`store.set('voice',false);go('explore')`); for (let i = 0; i < 200 && !(await ev('skOn===2')); i++) await sleep(300); await ev('SK.st.instant=1');
  const ids = process.env.IDS ? process.env.IDS.split(',') : JSON.parse(await ev('JSON.stringify(STRUCT.map(s=>s.id))')); let bad = 0, n = 0;
  for (const id of ids) {
    const r = JSON.parse(await ev(`(()=>{act('sel','${id}');xRefresh();SK.flush();SK.flush();const S=SM['${id}'],l=SK.J.lm['${id}'],a=anchor(S);const q=l?SK.proj(SK.lmPos('${id}',0)):a?SK.proj(new SK.THREE.Vector3(...a)):{x:.5,y:.5};return JSON.stringify({t:l?l.t:S.kind,v:S.v,vis:l?SK.visible('${id}',0):true,occ:l?SK.occl('${id}',0):0,x:+q.x.toFixed(2),y:+q.y.toFixed(2)})})()`)); n++;
    const inn = r.x > .06 && r.x < .94 && r.y > .08 && r.y < .92; if (!r.vis || !inn) { bad++; console.log(`✗ ${id} [${r.t}] vista ${r.v}: coperto di ${r.occ} mm, a ${r.x},${r.y}`); }
    if (process.env.SHOTS) { await sleep(60); await shot('v_' + id, false); }
  }
  console.log(`${n} strutture, ${bad} non visibili`);
};

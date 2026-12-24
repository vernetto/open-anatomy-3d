// SHARD=i/n divide le tavole fra più processi in parallelo.
// Tavola di controllo di finds.js: cerchio = area accettata (tests/out/hv-finds-N.png). PINS=1 mostra anche le etichette dell'atlante.
export default async ({ open, ev, shot, sleep, size }) => {
  await size(1400, 1650); await open();
  const n = await ev(`(()=>{const F=[]; for (const k in FINDS) FINDS[k].forEach(f=>F.push([k,...f])); window.F=F; return F.length;})()`);
  const [si, sn] = (process.env.SHARD || '0/1').split('/').map(Number);
  for (let a = 0; a < n; a += 9) { if (a / 9 % sn !== si) continue; await ev(`document.body.innerHTML='<div style="display:grid;grid-template-columns:repeat(3,455px);gap:5px;align-items:start">'+F.slice(${a},${a + 9}).map(f=>'<div style="font:12px sans-serif"><div style="position:relative;overflow:hidden"><img style="width:100%;display:block" src="'+IMGP(f[1])+'">'+[...Array(9)].map((_,i)=>'<u style="position:absolute;left:'+(i+1)*10+'%;top:0;bottom:0;width:1px;background:#0006"></u><u style="position:absolute;top:'+(i+1)*10+'%;left:0;right:0;height:1px;background:#0006"></u>').join('')+(${!!process.env.PINS_ON} ? (PINS[f[1]]||[]).map(p=>'<b style="position:absolute;left:'+p[1]*100+'%;top:'+p[2]*100+'%;color:#fff;background:#00f;font-size:10px;transform:translate(-50%,-50%)">'+p[0]+'</b>').join('') : '')+'<i style="position:absolute;left:'+f[3]*100+'%;top:'+f[4]*100+'%;width:'+f[5]*910+'px;height:'+f[5]*910+'px;transform:translate(-50%,-50%);border:3px solid #ff0;border-radius:50%;box-shadow:0 0 0 2px #000"></i></div>'+f[0]+' '+f[1]+' · '+pinName(f[1],f[2])+'</div>').join('')+'</div>'`); await sleep(1300); await shot('hv-finds-' + a / 9, false); }
  console.log('strutture:', n);
};

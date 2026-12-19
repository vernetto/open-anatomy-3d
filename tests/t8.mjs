export default async ({ open, ev, click, sleep }) => {
  await open('lang=it&proc=venipuncture&step=3&skip=1'); await sleep(500);
  const c = await ev(`(()=>{const e=VAP.app.stages.venipuncture.eng;const a=VAP.sim.anchorOf(e,'c1254');const P=e.byId.c1254.pos;let s=[0,0,0],n=0;for(let i=0;i<P.length;i+=3){if(Math.hypot(P[i]-a[0],P[i+1]-a[1],P[i+2]-a[2])<5){s[0]+=P[i];s[1]+=P[i+1];s[2]+=P[i+2];n++;}}const m=s.map(v=>v/n);return e.toScreen(new THREE.Vector3(...m));})()`);
  await click(c[0], c[1]); await sleep(100);
  console.log(await ev(`(()=>{const s=VAP.app.sim.st;const out=[];for(const ang of [15,25,35])for(let az=-90;az<=90;az+=10){VAP.app.sim.setAngle(ang);VAP.app.sim.setAz(az);const v=VAP.app.sim.ahead.segments.filter(x=>x.cls==='vein'||x.cls==='artery');if(v.length)out.push(ang+'/'+az+':'+v.map(x=>x.id+'@'+x.from.toFixed(1)).join(','));}return out.join('  ')})()`));
  // forma della vena: centroidi lungo la vena
  console.log(await ev(`(()=>{const e=VAP.app.stages.venipuncture.eng;const P=e.byId.c1254.pos;const W=e.W;const pts=[];for(let i=0;i<P.length;i+=3)pts.push([P[i],P[i+1],P[i+2]]);const A=W.A;const t=p=>p[0]*A[0]+p[1]*A[1]+p[2]*A[2];const ts=pts.map(t);const t0=Math.min(...ts),t1=Math.max(...ts);const out=[];for(let x=t0;x<t1;x+=6){const g=pts.filter(p=>Math.abs(t(p)-x)<3);if(!g.length)continue;const m=[0,1,2].map(k=>g.reduce((a,p)=>a+p[k],0)/g.length);out.push(m.map(Math.round).join(','));}return out.join(' | ')})()`));
};

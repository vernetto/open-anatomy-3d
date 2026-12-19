export default async ({ open, ev }) => {
  await open('lang=it&proc=abg&step=3&skip=1');
  console.log(await ev(`(()=>{const e=VAP.app.stages.abg.eng;const W=e.W,Sk=e.skin.userData.S;const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const a=VAP.abgSite(e);const s0=dot(W.O,W.A);const k=Math.round((dot(a,W.A)-s0)/W.step);const u=dot(a,W.U)-W.CU[k],v=dot(a,W.V)-W.CV[k];let ang=Math.atan2(v,u);if(ang<0)ang+=2*Math.PI;const j=Math.floor(ang/(2*Math.PI)*W.NS);
  const ring=[];for(let jj=0;jj<W.NS;jj+=3)ring.push(Math.round(Sk[k*W.NS+jj]));
  return JSON.stringify({NR:W.NR,k,j,rA:Math.hypot(u,v).toFixed(1),skin:Sk[k*W.NS+j].toFixed(1),ring, A:W.A.map(x=>x.toFixed(2)),U:W.U.map(x=>x.toFixed(2)),V:W.V.map(x=>x.toFixed(2)),C:[W.CU[k],W.CV[k]]})})()`));
};

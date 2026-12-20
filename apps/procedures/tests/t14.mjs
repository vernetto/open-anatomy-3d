export default async ({ open, ev }) => {
  await open(`lang=it&proc=imvg&step=3&skip=1`);
  console.log(await ev(`(()=>{const e=VAP.app.stages.imvg.eng;const W=e.W,Sk=e.skin.userData.S;const k=Math.round((948-(W.O[1]))/W.step);
   const ring=[];for(let j=0;j<W.NS;j+=4){const a=(j+0.5)/W.NS*2*Math.PI;ring.push(Math.round(a*180/Math.PI)+':'+Math.round(Sk[k*W.NS+j]));}
   return JSON.stringify({O:W.O,A:W.A,U:W.U,V:W.V,k,C:[W.CU[k],W.CV[k]],fat:e.fat,ring:ring.join(' ')})})()`));
};

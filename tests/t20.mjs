// Siringa reale: sensore simulato → calibrazione in due pose → angolo, direzione e profondità guidano la simulazione
export default async ({ open, ev, sleep, click, shot }) => {
  await open('lang=it&proc=venipuncture&step=3&skip=1'); await sleep(300);
  // matematica: posa con offset di 30° sul tavolo
  await ev(`localStorage.removeItem('vap-device-cal')`);
  await ev(`document.querySelector('#devbox summary').click(); document.getElementById('devSim').click()`); await sleep(200);
  console.log('ui:', await ev(`document.getElementById('devbox').innerText.replace(/\\s+/g,' ')`));
  await ev(`document.getElementById('devCal').click()`); await sleep(100);
  await ev(`VAP.device.setSim({pitch:0,yaw:30,depth:0})`); await ev(`document.getElementById('cRec').click()`); await sleep(600);
  await ev(`VAP.device.setSim({pitch:90,yaw:30})`); await ev(`document.getElementById('cRec').click()`); await sleep(600);
  console.log('cal:', await ev(`JSON.stringify(VAP.device.cal)`));
  await ev(`VAP.device.setSim({pitch:25,yaw:40})`); await sleep(200);
  console.log('pose 25/+10:', await ev(`JSON.stringify({a:VAP.device.last.angle.toFixed(1), az:VAP.device.last.az.toFixed(1)})`));
  console.log('sim:', await ev(`JSON.stringify({a:VAP.app.sim.st.angle, az:VAP.app.sim.st.az, pushHidden:getComputedStyle(document.querySelector('.pushbtns')).display})`));
  // punto d'ingresso con il clic, poi direzione dell'allineamento automatico e profondità dalla siringa
  const p = await ev(`(()=>{const e=VAP.app.stages.venipuncture.eng;const a=VAP.sim.anchorOf(e,'c1254');return e.toScreen(new THREE.Vector3(...a));})()`);
  await ev(`document.getElementById('tq').click()`); await ev(`document.getElementById('anchor').click()`);
  await ev(`VAP.device.stopSim(); VAP.device.last = null`);
  await click(p[0], p[1]); await sleep(100);
  const az = await ev(`VAP.app.sim.st.az`);   // direzione della vena: lo studente allinea la siringa
  await ev(`VAP.device.setSim({pitch:25,yaw:${30 + az}}); VAP.device.startSim()`); await sleep(200);
  for (let d = 0; d < 12; d += 0.5) { await ev(`VAP.device.setSim({depth:${d}})`); await sleep(80); if (await ev(`!!VAP.app.R.inVein`)) break; }
  console.log('in vena:', await ev(`JSON.stringify({d:VAP.app.sim.st.depth.toFixed(1), inVein:VAP.app.R.inVein, ang:VAP.app.sim.st.insertAngle, az:VAP.app.sim.st.az})`));
  await shot('t20-device', false);
  await ev(`VAP.device.setSim({depth:0})`); await sleep(300);
  console.log('ritirato:', await ev(`JSON.stringify({d:VAP.app.sim.st.depth, att:VAP.app.sim.st.attempts})`));
};

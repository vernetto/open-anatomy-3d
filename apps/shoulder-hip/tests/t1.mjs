// Controllo completo: ogni passo di ogni lezione, ogni lesione, impianto, test, comando scritto, schede.
// Uso: PAGE=apps/shoulder-hip/index.html node apps/procedures/tests/run.mjs apps/shoulder-hip/tests/t1.mjs
export default async ({ open, ev, shot, sleep }) => {
  await open('lang=it'); await sleep(3000);
  const n = await ev(`(async()=>{let k=0; for (const l of LESSONS) for (const st of l.steps) { spallaAnca.esegui(st.do, true); k++; await new Promise(r=>setTimeout(r,60)); } return k })()`);
  console.log('passi di lezione eseguiti', n);
  const m = await ev(`(async()=>{for (const x of INJURIES) { spallaAnca.esegui('inj '+x.id); await new Promise(r=>setTimeout(r,60)); } for (const x of IMPLANTS) { spallaAnca.esegui('impl '+x.id); await new Promise(r=>setTimeout(r,60)); } for (const x of TESTS) { spallaAnca.playTest(x.id, false); await new Promise(r=>setTimeout(r,60)); } return INJURIES.length+'/'+IMPLANTS.length+'/'+TESTS.length })()`);
  console.log('lesioni/impianti/test', m);
  const cmds = ['spalla', 'abduci 90', 'ruota fuori 40', 'lussa', 'frattura clavicola', 'protesi inversa', 'guarisci', 'anca', 'garden 3', 'chiodo', 'protesi totale', 'fletti 100', 'vista dietro', 'trasparenti', 'reset', 'sciatico', 'jobe'];
  for (const c of cmds) { const ok = await ev(`spallaAnca.parla(${JSON.stringify(c)})`); if (!ok) console.log('comando non capito:', c); await sleep(50); }
  for (const tb of ['les', 'mov', 'inj', 'impl', 'test', 'care', 'str', 'quiz']) { await ev(`document.querySelector('[data-t=${tb}]').click()`); await sleep(80); }
  await ev(`document.querySelector('[data-t=care]').click()`); await ev(`document.querySelector('[data-case]').click()`); await sleep(200); await ev(`document.querySelector('[data-ca]').click()`); await sleep(200);
  await shot('t1-case', false);
  // lezione a tempo (senza voci nel browser headless): deve avanzare da sola
  await ev(`spallaAnca.lezione('s3')`); await sleep(9000); console.log('lezione s3 al passo', await ev('spallaAnca.L.si'), 'attiva', await ev('spallaAnca.L.on'));
  await open('lang=en'); await sleep(2500); console.log('titolo', await ev('document.title'));
};

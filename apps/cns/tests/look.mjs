// Fotografa le viste principali. Uso: SZ=2560x1300 LG=it node ../procedures/tests/run.mjs tests/look.mjs
export default async ({ open, ev, shot, sleep, size }) => {
  const [w, h] = (process.env.SZ || '1920x1000').split('x').map(Number), lg = process.env.LG || 'it', p = 'cns-' + w + '-';
  await size(w, h); await open('lang=' + lg); await ev("document.head.insertAdjacentHTML('beforeend','<style>.flow{animation:none!important}</style>');0");
  const S = process.env.ONLY ? process.env.ONLY.split('|') : ['go("home")', 'go("atlas")', 'doActions("tab=atlas;ph=medb;pin=uncus;z=2")', 'go("areas")', 'go("tracts")', 'doActions("tab=tracts;les=6,-1")', 'go("csf")', 'doActions("tab=csf;block=aqu")', 'go("clinic")', 'doActions("tab=clinic;clin=gcs")', 'go("exam")', 'exStart("what")', 'go("quiz")'];
  let i = 0; for (const s of S) { console.log(i, s, new Date().toTimeString().slice(0, 8)); await ev(s + ';0'); await sleep(1300); const n = p + (i++); for (let k = 0; k < 3; k++) { const r = await Promise.race([shot(n, false).then(() => 1), sleep(20000)]); if (r) break; console.log('ripeto', n); await ev('render();0'); } }
};

// Prova rapida. Uso: PAGE=apps/shoulder-hip/index.html node apps/procedures/tests/run.mjs apps/shoulder-hip/tests/t2.mjs
export default async ({ open, ev, shot, sleep }) => {
  await open(''); await sleep(3000);
  console.log('lingua', await ev('document.documentElement.lang'), await ev('document.title'));
  await ev(`spallaAnca.esegui('j hip;inj garden4;only ossa,vasi;trasp .7;view back .32')`); await sleep(2500); await shot('q-g4zoom', false);
  await ev(`spallaAnca.esegui('inj pertroc;only ossa,vasi;trasp .7;view back .36')`); await sleep(2500); await shot('q-ptzoom', false);
  await ev(`spallaAnca.esegui('heal;all;trasp 1;inj garden4;view front')`); await sleep(2500); await shot('q-g4front', false);
  await ev(`spallaAnca.esegui('impl tha_post;view front .45')`); await sleep(2500); await shot('q-tha', false);
  await ev(`spallaAnca.esegui('j sh;view front')`); await sleep(2500); await shot('q-sh', false);
  await ev(`spallaAnca.esegui('inj luss_ant;view front .3')`); await sleep(2500); await shot('q-lussant', false);
  await ev(`spallaAnca.esegui('impl reverse;view front .35')`); await sleep(2500); await shot('q-rev', false);
  await ev(`spallaAnca.esegui('heal;pose sh 0,90,0,0 10;view front')`); await sleep(2500); await shot('q-abd90', false);
};

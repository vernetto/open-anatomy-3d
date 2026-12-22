export default async ({ open, ev, shot, sleep }) => {
  await open('j=hip'); await sleep(3000);
  await ev(`spallaAnca.esegui('j hip;show leg,capsula;view front .4')`); await sleep(2500); await shot('r-lig', false);
  await ev(`spallaAnca.esegui('inj garden4;only ossa,vasi;trasp .6;view back .4')`); await sleep(2500); await shot('r-g4', false);
  await ev(`spallaAnca.esegui('reset;view front')`); await sleep(1500);
  await ev(`spallaAnca.esegui('inj garden4;view front .62')`); await ev(`document.getElementById('left').classList.add('min')`); await sleep(2800); await shot('r-card', false);
};

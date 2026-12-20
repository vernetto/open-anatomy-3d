// schede senza 3D pesante: testa fetale, travaglio, casi, quiz, manuale, lezioni, inglese
export default async ({ open, ev, shot, sleep }) => {
  await open('lang=it'); await sleep(3000);
  for (const tab of ['home', 'head', 'labour', 'cases', 'quiz', 'manual']) { await ev(`go('${tab}')`); await sleep(300); await shot('b2-' + tab, false); }
  await ev(`go('head'); document.querySelector('[data-ex]').click()`); await shot('b2-ex', false);
  await ev(`for (let i = 0; i < LESSONS.length; i++) { startLesson(i); for (let k = 0; k < 10; k++) if (L.on && L.si < LESSONS[i].steps.length - 1) { L.si++; runStep(); } } stopLesson()`);
  console.log(await ev(`tab + ' ' + JSON.stringify(B)`));
  await open('lang=en'); await ev(`go('head')`); await shot('b2-en', false);
};

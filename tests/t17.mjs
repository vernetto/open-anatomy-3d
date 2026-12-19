export default async ({ open, ev, sleep, shot }) => {
  await ev(`localStorage.clear()`).catch(()=>{});
  await open(''); console.log(await ev(`VAP.lang + ' | ' + document.title + ' | ' + document.querySelector('h1').innerText`));
  await shot('l-home-en');
  await open('proc=ngt&step=2&skip=1'); await sleep(800); console.log(await ev(`document.querySelector('.scen h3').innerText`));
};

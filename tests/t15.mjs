export default async ({ open, ev, click, sleep, shot }) => {
  await open('lang=it&proc=venipuncture'); await sleep(300);
  await ev(`document.querySelectorAll('.mat').forEach((b,i)=>{if(i%2==0)b.click()})`); await shot('i-prep-equip-sel', false);
  await ev(`document.getElementById('ok').click()`); await shot('i-prep-equip-fb');
  await ev(`document.getElementById('nx').click()`);
  for (let i = 0; i < 9; i++) await ev(`document.querySelector('[data-add]') && document.querySelector('[data-add]').click()`);
  await ev(`document.getElementById('ok').click()`); await shot('i-prep-seq');
  await ev(`document.getElementById('nx').click()`);
  for (let i = 0; i < 5; i++) await ev(`document.querySelector('[data-add]').click()`);
  await ev(`document.getElementById('ok').click()`); await shot('i-prep-tubes');
  for (const pr of ['abg', 'imvg', 'ngt']) { await open('lang=en&proc=' + pr); await ev(`document.querySelectorAll('.sub')[2].click()`); await sleep(200); await shot('i-special-' + pr); }
  await open('lang=it&proc=abg&step=3'); await sleep(300);
  await ev(`document.getElementById('toAss').click()`); await sleep(300); await shot('j-assess');
};

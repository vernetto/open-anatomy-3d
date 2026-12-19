export default async ({ open, ev, click, sleep, shot }) => {
  await open('lang=it&proc=ngt&step=2&skip=1'); await sleep(800); await shot('g-anat-ngt', false);
  await open('lang=en&proc=imvg&step=2&skip=1'); await sleep(800); await shot('g-anat-imvg', false);
  await open('lang=en&proc=abg&step=2&skip=1'); await sleep(800); await shot('g-anat-abg', false);
};

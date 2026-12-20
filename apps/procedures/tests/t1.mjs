export default async ({ open, ev, shot, sleep }) => {
  await open('lang=it'); await shot('a-home');
  await open('lang=it&proc=venipuncture&step=2&skip=1'); await sleep(1500); await shot('a-anat-ven');
};

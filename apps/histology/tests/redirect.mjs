// Rimando da /histology-class/ al Corso. Uso: BASE=http://localhost:8899 node apps/procedures/tests/run.mjs apps/histology/tests/redirect.mjs
export default async ({ ev, sleep, open }) => {
  const B = process.env.BASE; await open();
  for (const [from, want] of [['?lang=it', `tab==='class'&&lang==='it'&&location.hash==='#/corso'&&!!$('wGo')`], ['?lang=en#/l/l3/p/2', `lang==='en'&&PL&&PL.l.id==='l3'&&PL.pi===1&&!PL.run`], ['#/album', `!!document.querySelector('.album')`], ['#/review', `tab==='quiz'`], ['#/l/l2/final', `tab==='room'&&RM.id==='ep'&&RM.step==='q'`]]) {
    try { await ev(`location.href='about:blank'`); } catch {} await sleep(300); await ev(`location.href=${JSON.stringify(B + '/histology-class/' + from)}`); let ok = false;
    for (let i = 0; i < 40 && !ok; i++) { await sleep(200); try { ok = await ev(`location.pathname==='/histology/'&&(${want})`); } catch {} } console.log(ok ? 'ok ' : '✗ ', from, ok ? '' : await ev('location.href')); }
};

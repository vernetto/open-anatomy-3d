/* Prove di PICC, port e catetere centrale: node apps/central-line/tests/run.mjs  (dist/ servita su BASE) */
import { run, playDrill } from '../../guide/tests/care.mjs';
await run('central-line', async ({ p, ck, ev, shot, look }) => {
  const bad = await ev(() => { const o = [], eq = (w, a, b) => { if (a !== b) o.push(`${w}: ${a} invece di ${b}`); };
    /* punta: zone in ordine, ogni comando porta alla sua zona, flusso che non cala mai andando verso il cuore */
    ZONE.forEach((z, i) => { eq('zona', zoneAt(zoneU(z.k)).k, z.k); if (i && z.f < ZONE[i - 1].f) o.push('flusso ' + z.k); if (i && ARMU[i] <= ARMU[i - 1]) o.push('ordine ' + z.k); });
    for (const k in DEV) { const e = DEV[k].pts[DEV[k].pts.length - 1]; if (k === 'mid' ? e[0] > 238 || DEV[k].c : !DEV[k].c) o.push('punta ' + k); } for (const c of PICK) if (new Set([c[0], ...c[1]]).size !== 4) o.push('scelta ' + c[2]);
    for (const k in SOL) if (SOL[k].o > 850 && SOL[k].per) o.push('soluzione ' + k);
    /* lavaggio: riesce solo a spinte, col volume giusto, siringa da 10 o più, in pressione positiva */
    for (const after of ['drug', 'blood']) for (const vol of [5, 10, 20]) for (const tech of ['pulse', 'cont']) for (const syr of [2, 5, 10, 20]) for (const end of ['pos', 'neg']) { V.fl = { after, vol, tech, syr, end }; V.fd = 1; eq('lavaggio ' + JSON.stringify(V.fl), flushOk(), tech === 'pulse' && vol >= (after === 'drug' ? 10 : 20) && syr >= 10 && end === 'pos'); eq('avviso', flushSay().includes('cx-ok'), flushOk()); } V.fd = 0;
    for (const [a, b] of [[2, 5], [5, 10], [10, 20]]) if (kpa(a) <= kpa(b)) o.push('siringa');
    for (const [n, k] of [[['hub', 90, 0, 17], 'ok'], [['std', 90, 0, 17], 'std'], [['hub', 90, 0, 13], 'short'], [['hub', 90, 0, 25], 'long'], [['hub', 70, 0, 25], 'angle'], [['hub', 90, 9, 17], 'metal'], [['hub', 90, 18, 17], 'beside']]) eq('ago ' + n, prick({ ty: n[0], ang: n[1], x: n[2], len: n[3] }).k, k);
    for (const ty of ['hub', 'std']) for (let ang = 60; ang <= 120; ang += 3) for (let x = -20; x <= 20; x++) for (const len of LEN) { const r = prick({ ty, ang, x, len }); if (!PK[r.k] || r.depth > 26) o.push('ago'); if (r.k === 'ok' && (ty !== 'hub' || Math.abs(ang - 90) > 8 || Math.abs(x) > 6 || len < 17)) o.push('ago ok ' + ang + x + len); }
    const air = (pos, br, cov) => airIn({ pos, br, cov }); for (const pos in AIR.pos) for (const br in AIR.br) if (air(pos, br, 1)) o.push('coperto ' + pos); eq('seduto', air('seat', 'in', 0) && air('seat', 'val', 0), true); eq('supino', [air('flat', 'in', 0), air('flat', 'out', 0), air('flat', 'val', 0), air('tren', 'in', 0)].join(), 'true,false,false,false');
    for (const [k, a, b] of CULT) { const w = a == null ? (b == null ? 'none' : 'cont') : b - a >= 2 ? 'cath' : 'other'; eq('coltura', k, w); }
    for (const k in SC) for (const [a, x] of Object.entries(SC[k].a)) { for (const s of [x.t, x.s, x.x, x.w]) if (s && s.split('|').length !== 2) o.push(`testo ${k}/${a}`); if (!!x.r !== !!x.w) o.push(`r/w ${k}/${a}`); if (x.g ? !x.t : !(x.x || x.s)) o.push(`esito ${k}/${a}`); for (const y of x.r || []) if (!SC[k].a[y].g) o.push(`requisito ${k}/${a}`); }
    for (const k in SC) { if (new Set(ordA(k)).size !== Object.keys(SC[k].a).length) o.push('ordine ' + k); for (const y of SC[k].key) if (!SC[k].a[y].g) o.push('chiave ' + k); }
    return [...new Set(o)]; }); bad.forEach(b => ck(false, b));
  for (const [id, cmd, n] of [['pick', 'tab=map;ms=pick', 10], ['site', 'tab=care;cs=site', 8], ['rules', 'tab=care;cs=rules', 10], ['occ', 'tab=sim;xs=occ', 8], ['cult', 'tab=sim;xs=cult', 6]]) { await ev(c => doActions(c), cmd); await look('serie ' + id); await shot('serie-' + id); const d = await playDrill(ev, id); ck(d.ok === n, 'serie ' + id + ' ' + d.ok); }
  for (const [id, cmd, n] of [['dress', 'tab=care;cs=dress', 8], ['port', 'tab=port;ps=steps', 8], ['draw', 'tab=port;ps=draw', 8]]) { await ev(c => doActions(c), cmd); for (let i = 0; i < n; i++) { await p.click(`#or-${id} [data-s="${i}"]`); if (i === 4) await shot('passi-' + id); } ck(await ev(i => store.get('ex-' + i), id) === 100, 'passi ' + id); }
  for (const [z, s] of [['arm', 'pn'], ['axi', 'sal'], ['bra', 'van'], ['caj', 'pn'], ['deep', 'ves']]) { await ev(c => doActions(c), `tab=map;ms=tip;tip=${z};sol=${s}`); await look('punta ' + z); await shot('punta-' + z); }
  await p.locator('#clU').fill('30'); ck(await ev(() => V.u) === .3, 'cursore punta');
  for (const d of ['picc', 'mid', 'cicc', 'tun', 'port', 'ficc']) { await ev(d => doActions('tab=map;ms=dev;dev=' + d), d); await look('disp ' + d); await shot('disp-' + d); }
  for (const [i, f] of ['drug,10,cont,10,neg', 'drug,10,pulse,10,pos', 'blood,10,pulse,2,pos'].entries()) { await ev(f => doActions('tab=care;cs=flush;fl=' + f), f); if (!i) await shot('lava-prima'); await p.click('#clGo'); await p.waitForTimeout(2300); await look('lavaggio ' + f); await shot('lava-' + i); }
  ck(await ev(() => store.get('ex-flush')) === 100, 'lavaggio giusto');
  for (const [i, n] of ['hub,90,0,17', 'std,90,0,17', 'hub,90,0,13', 'hub,90,17,25', 'hub,68,0,17', 'hub,90,0,25'].entries()) { await ev(n => doActions('tab=port;ps=prick;nd=' + n), n); await look('ago ' + n); await shot('ago-' + i); }
  await p.locator('#clXr').fill('9'); ck((await p.locator('#clPt').textContent()).length > 20 && await ev(() => prick(V.nd).k) !== 'ok', 'cursore ago');
  for (const a of ['seat,in,0', 'semi,out,0', 'flat,val,1', 'tren,out,0']) { await ev(a => doActions('tab=sim;xs=air;air=' + a), a); await look('aria ' + a); await shot('aria-' + a.replace(/,/g, '')); }
  await ev(() => doActions('air=flat,in,0')); await p.click('#clCv'); ck(await p.locator('#clAs.cx-ok').count() === 1, 'medicazione occlusiva');
  const win = { a: ['look', 'cap', 'move', 'doc', 'lys'], b: ['stop', 'vit', 'call', 'cult', 'abx'], c: ['cover', 'flat', 'call', 'oxy', 'vit'], d: ['clamp', 'flat', 'wrap', 'call', 'vit'], e: ['stop', 'asp', 'call', 'mark', 'comp', 'need'], f: ['hold', 'meas', 'fix', 'call', 'tip'] };
  for (const k in win) { await ev(k => doActions('tab=sim;xs=sim;sc=' + k), k); await look('sim ' + k); await shot('sim-' + k + '-0'); for (const [i, a] of win[k].entries()) { await p.click(`[data-do="${a}"]`); await look(`sim ${k} ${a}`); if (i === 3) await shot('sim-' + k + '-1'); } const r = await ev(() => [V.R.end, V.R.score, V.R.err].join()); ck(r === 'true,100,0', `persona ${k}: ${r}`); await shot('sim-' + k + '-2'); }
  ck(await ev(() => store.get('ex-sim')) === 100, 'sei persone');
  /* errori pericolosi: tutti, uno per uno, da soli; segnalati e senza progresso */
  const L = await ev(() => Object.keys(SC).flatMap(k => Object.keys(SC[k].a).filter(a => SC[k].a[a].x || SC[k].a[a].r).map(a => [k, a])));
  for (const [k, a] of L) { await ev(k => doActions('tab=sim;xs=sim;sc=' + k), k); await p.click(`[data-do="${a}"]`); const r = await ev(() => [V.R.err, Object.keys(V.R.done).length].join()); ck(r === '1,0' && await p.locator('#clLog .cx-warn').count() === 1, `errore ${k}/${a} ${r}`); }
  /* chi resta seduta col foro aperto peggiora */
  ck(await ev(() => { doActions('tab=sim;xs=sim;sc=c'); for (let i = 0; i < 6; i++) doIt('up'); return V.R.v[1] < 80 && !safe(V.R); }), 'Teresa seduta peggiora');
});

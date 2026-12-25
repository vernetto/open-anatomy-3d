/* Prove di Triage: node apps/triage/tests/run.mjs  (dist/ servita su BASE) */
import { run, playDrill } from '../../guide/tests/care.mjs';
await run('triage', async ({ p, ck, ev, shot, look }) => {
  const bad = await ev(() => { const o = [], eq = (w, a, b) => { if (a !== b) o.push(`${w}: ${a} invece di ${b}`); }, two = (w, x) => { if (!Array.isArray(x) || x.length !== 2 || !x[0] || !x[1]) o.push('testo ' + w); };
    /* coda: la media non cambia, il codice 2 aspetta meno, gli errori di codice peggiorano il codice 2 */
    for (const l of [3, 5, 6, 9]) for (const r of [2, 3, 5]) { const F = queueStat(l, r, 'fifo', 0, 0), P = queueStat(l, r, 'pri', 0, 0), U = queueStat(l, r, 'pri', .3, 0), O = queueStat(l, r, 'pri', 0, .4); if (Math.abs(F.mean - P.mean) > 1e-6 || Math.abs(F.mean - U.mean) > 1e-6) o.push(`media ${l}/${r}`); if (P.by[0].w > F.by[0].w + 1e-9 || P.risk > F.risk + 1e-9) o.push(`priorità ${l}/${r}`); if (U.by[0].w < P.by[0].w - 1e-9 || O.by[0].w < P.by[0].w - 1e-9) o.push(`errori ${l}/${r}`); }
    /* tabella dei parametri: i confini */
    const Z = (k, v) => VIT.find(x => x.k === k).z(v); for (const [k, L] of Object.entries({ rr: [[9, 1], [11, 0], [12, 5], [16, 5], [17, 4], [22, 3], [30, 3], [31, 2]], sp: [[86, 1], [87, 2], [90, 2], [91, 3], [95, 3], [96, 5]], hr: [[40, 1], [50, 2], [59, 3], [60, 5], [89, 5], [90, 3], [109, 3], [110, 2], [159, 2], [160, 1]], sb: [[75, 1], [90, 2], [105, 3], [106, 5], [140, 4], [170, 4], [171, 3], [200, 3], [201, 2], [250, 1]], g: [[11, 1], [12, 2], [13, 2], [14, 3], [15, 5]], t: [[34.9, 1], [35.5, 2], [36, 5], [38, 3], [39.5, 3], [39.6, 2]], p: [[0, 5], [3, 4], [4, 3], [7, 3], [8, 2]] })) for (const [v, c] of L) eq(`${k} ${v}`, Z(k, v), c);
    eq('ok', vitCode(PRE.ok.v).code, 5); eq('betabloccante', vitCode(PRE.bb.v).code, 3); if (shock(PRE.bb.v) >= 1) o.push('indice bb'); eq('emorragia', vitCode(PRE.sh.v).code, 2); eq('bpco', vitCode(PRE.bp.v).code, 2); eq('sepsi', vitCode(PRE.se.v).code, 3); VITQ.forEach((c, i) => eq('serie parametri ' + i, vitCode(c[0]).code, [4, 3, 2, 1, 1, 2, 2, 2][i]));
    /* START e MITT */
    MASSQ.forEach((c, i) => eq('cartellino ' + i, startCat(c[0]), ['g', 'k', 'r', 'r', 'r', 'r', 'y', 'y', 'g', 'r'][i])); eq('MITT sanguina', mittCat({ ...VICT.a.v, bleed: 1 }), 'r'); eq('MITT f', mittCat(VICT.f.v), 'r'); eq('START f', startCat(VICT.f.v), 'y'); eq('MITT d', mittCat(VICT.d.v), 'y');
    /* persone */
    for (const [id, x] of Object.entries(PPL)) { for (const k of ['look', 'say', 'why']) two(id + '.' + k, x[k]); if (!x.ok.includes(x.best)) o.push('best ' + id); if (x.best <= 2 && !x.no) o.push('senza no ' + id); if (x.path && !x.pt) o.push('senza pt ' + id); if (!POSE[x.p]) o.push('posa ' + id); if (x.wr) { two(id + '.wr', x.wr.look); if (!POSE[x.wr.p] || !x.no) o.push('wr ' + id); } if (!Object.values(SHIFT).some(s => s.who.some(w => w[0] === id))) o.push('mai in turno ' + id); }
    return o; }); bad.forEach(b => ck(false, b));
  for (const [id, cmd, n] of [['codes', 'tab=why;ws=codesq', 10], ['vit', 'tab=door;ds=vitq', 8], ['flag', 'tab=door;ds=flag', 10], ['trap', 'tab=room;rs=trap', 12], ['pathq', 'tab=beyond;bs=pathq', 8], ['talk', 'tab=beyond;bs=talk', 8], ['mass', 'tab=beyond;bs=massq', 10]]) { await ev(c => doActions(c), cmd); await look('serie ' + id); await shot('serie-' + id); const d = await playDrill(ev, id); ck(d.ok === n && d.n === n, 'serie ' + id + ' ' + d.ok); }
  for (const [id, cmd, n] of [['steps', 'tab=door;ds=steps', 8], ['start', 'tab=beyond;bs=start', 7]]) { await ev(c => doActions(c), cmd); await shot('passi-' + id); for (let i = 0; i < n; i++) await p.click(`#or-${id} [data-s="${i}"]`); ck(await ev(i => store.get('ex-' + i), id) === 100, 'passi ' + id); }
  for (const [s, c] of [['fifo', 'lam=6;rm=3;un=0;ov=0;md=fifo'], ['pri', 'md=pri'], ['under', 'un=50'], ['over', 'un=0;ov=50'], ['min', 'ov=0;lam=3;rm=5'], ['max', 'lam=9;rm=2']]) { await ev(c => doActions('tab=why;ws=queue;' + c), c); await look('coda ' + s); await shot('coda-' + s); }
  for (const c of [1, 2, 3, 4, 5]) { await ev(c => doActions('tab=why;ws=codes;cd=' + c), c); await look('codice ' + c); if (c === 3) await shot('codici'); }
  for (const k of ['it', 'mts', 'ctas', 'esi']) { await ev(k => doActions('tab=why;ws=sys;sy=' + k), k); await look('sistema ' + k); } await shot('sistemi');
  for (const k of 'ABCDE') { await ev(k => doActions('tab=door;ds=abc;ab=' + k), k); await look('lettera ' + k); await shot('abc-' + k); }
  for (const k of ['ok', 'bb', 'se', 'sh', 'bp']) { await ev(k => doActions('tab=door;ds=vit;vp=' + k), k); await look('parametri ' + k); if (k === 'sh') await shot('parametri'); }
  for (const k of ['ima', 'ict', 'sep', 'fast', 'see', 'ost']) { await ev(k => doActions('tab=beyond;bs=path;pt=' + k), k); await look('percorso ' + k); await shot('percorso-' + k); }
  await ev(() => doActions('bs=rose')); await look('violenza'); await shot('violenza');
  for (const k of 'abcdef') { await ev(k => doActions('tab=beyond;bs=mass;mk=' + k), k); await look('ferito ' + k); await shot('ferito-' + k); }
  for (const k of ['walk', 'br', 'op', 'pulse', 'obey', 'bleed']) for (const kk of [k, k]) { await p.click(`[data-tg="${kk}"]`); ck(await ev(() => { const v = V.mv; return !(v.walk && !v.br) && !(!v.br && v.obey) && !(!v.br && !v.op && v.pulse) && !(v.br && !v.op); }), 'ferito incoerente ' + kk); await look('ferito ' + kk); }
  /* i cinque turni, giocati solo con i pulsanti: al 100 % senza errori */
  const click = s => p.click('#main ' + s);
  for (let k = 1; k <= 5; k++) { await ev(k => doActions('tab=room;sh=' + k), k); await look('turno ' + k); await shot(`turno-${k}-0`); let step = 0, wr = 0;
    for (; step < 150; step++) { const n = await ev(() => { const r = R_(); if (r.end) return null; const H = NEXT(r), P = w => PPL[w.id], best = w => isBad(w) ? P(w).wr.best : P(w).best, free = r.rooms.some(q => q.free <= r.m);
        const go_ = (w, sel) => [w.id, sel];
        for (const w of H) { if (isBad(w) && !w.re) return go_(w, '[data-a="see"]'); if (w.seen && !w.code) { return go_(w, `[data-code="${best(w)}"]`); } if (w.code === 1 && !P(w).path) return go_(w, '[data-a="call"]'); if (w.code && P(w).path && !w.path) return go_(w, `[data-path="${P(w).path}"]`); }
        const nu = H.filter(w => !w.seen).sort((a, b) => best(a) - best(b))[0]; const c = H.filter(w => w.code).sort((a, b) => a.code - b.code || a.at - b.at);
        if (nu && best(nu) === 1) return go_(nu, '[data-a="see"]'); if (free && c[0] && c[0].code <= 2) return go_(c[0], '[data-a="call"]'); if (nu) return go_(nu, '[data-a="see"]');
        const tk = H.find(w => (P(w).leave || P(w).loud) && !w.talk); if (tk) return go_(tk, '[data-a="talk"]');
        /* un codice 3 che può ancora peggiorare resta, se c'è tempo: così si prova la rivalutazione */
        const c3 = c.filter(w => w.code === 3 && (!P(w).wr || isBad(w))); if (free && c3[0] && c[0] === c3[0]) return go_(c3[0], '[data-a="call"]'); return ['', '[data-a="wait"]']; });
      if (!n) break; if (n[0] && await ev(() => V.sel) !== n[0]) await click(`[data-who="${n[0]}"]`); await click(n[1]); await look(`turno ${k} passo ${step}`); if (step === 6) await shot(`turno-${k}-1`); const w = await ev(() => R_().w.filter(w => isBad(w) && w.in == null).length); if (w && !wr) { wr = 1; await shot(`turno-${k}-peggiora`); } }
    const r = await ev(() => ({ e: V.R.end, s: V.R.score, err: V.R.err, m: V.R.m, rep: V.R.rep && V.R.rep.filter(x => x.p < 100).map(x => x.id + x.p + x.x.map(y => (y[0] ? '+' : '-') + y[1][0]).join()) })); ck(r.e && r.s === 100 && !r.err, `turno ${k}: ${JSON.stringify(r)}`); await shot(`turno-${k}-fine`); if (k === 1 || k === 5) await p.screenshot({ path: `${process.env.SHOT || '/dev/null'}/turno-${k}-fine-intera.png`, fullPage: true }).catch(() => 0); }
  ck(await ev(() => store.get('ex-shifts')) === 100, 'cinque turni');
  /* errori pericolosi: segnalati, contati, senza avanzamento */
  for (const [k, id, c] of [[1, 'carlo', 4], [2, 'lucia', 3], [2, 'lucia', 5], [3, 'ettore', 3], [4, 'mei', 4]]) { await ev(k => doActions('tab=room;sh=' + k), k); if (id === 'lucia') await click('[data-a="wait"]'); await click(`[data-who="${id}"]`); await click('[data-a="see"]'); await click(`[data-code="${c}"]`); ck(await ev(id => V.R.err === 1 && !who(id).code && who(id).in == null, id), `errore ${id} ${c}`); ck(await p.locator('#trLog .cx-warn').count() === 1, 'avviso ' + id); if (id === 'carlo') await shot('errore'); }
  /* chi ha un codice più basso non passa davanti a un codice 2 */
  await ev(() => doActions('tab=room;sh=3')); await click('[data-a="see"]'); await click('[data-code="2"]'); await click('[data-who="sergio"]'); await click('[data-a="see"]'); await click('[data-code="4"]'); await click('[data-a="call"]'); ck(await ev(() => V.R.err === 1 && who('sergio').in == null), 'sorpasso');
  /* se nessuno guarda: qualcuno crolla, qualcuno se ne va, il turno finisce male ma finisce */
  const idle = await ev(() => { doActions('tab=room;sh=2'); const r = R_(); for (let i = 0; i < 80; i++) act('wait'); render(); return [r.w.filter(w => w.fell).map(w => w.id).join(), r.err]; }); ck(idle[0] === 'lucia,dino,piero' && idle[1] === 3, 'abbandono ' + idle); await look('abbandono'); await shot('abbandono');
  ck(await ev(() => { doActions('tab=room;sh=1'); for (let i = 0; i < 25; i++) act('wait'); render(); return who('amir').where === 'left'; }), 'Amir resta'); await look('andato via');
  /* codice troppo alto: accettato, ma costa */
  ck(await ev(() => { doActions('tab=room;sh=1'); act('wait'); V.sel = 'giada'; act('see'); act('code', 2); return !V.R.err && who('giada').bad === 2 && judge(who('giada')).p < 60; }), 'sovratriage');
  /* niente resta fuori dallo schermo a 1366×768: i pulsanti principali sono visibili senza scorrere */
  await ev(() => { doActions('tab=room;sh=4'); act('see'); act('code', 2); render(); scrollTo(0, 0); document.querySelector('#main').scrollTop = 0; }); const y = await ev(() => Math.max(...[...document.querySelectorAll('#trPan [data-code],#trPan [data-a]')].map(b => b.getBoundingClientRect().bottom))); ck(y < 768, 'pulsanti sotto lo schermo: ' + y);
});

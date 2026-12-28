/* Schede di Piede piatto: modello 3D (il modulo /foot/ in una cornice), argomenti a passi con figure animate, esercizi, programma, seduta guidata. */
'use strict';
const X = Care.X, FFk = FF.C;
{ const css = document.createElement('style'); css.textContent = `.ap-ph{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:4px;margin:0 0 10px}.ap-ph button{padding:5px 3px;font-size:.78rem;line-height:1.15;display:grid;justify-items:center;gap:1px;border-radius:10px;align-content:start}.ap-ph button b{font-size:1.15rem;font-weight:400;line-height:1.2}.ap-ph button.was{border-color:#3f7a5c}.ap-ph button.on{outline:3px solid var(--acc2);outline-offset:1px}
.ap-2{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(330px,1fr);gap:14px;align-items:start}.ap-2 .card{padding:10px 14px}.ap-2 .card h3{margin:0 0 3px;font-size:.92rem}.ap-2 .card p{margin:0;font-size:1.02rem}.ap-do{border-left:5px solid var(--ok)}.ap-why{border-left:5px solid var(--acc2)}.ap-stop{border-left:5px solid var(--acc);background:#2a1a18}.ap-r>*+*{margin-top:9px}
.ff-an{position:relative}.ff-an svg.fig,.ff-3d{display:block;width:100%;height:auto;max-height:calc(100vh - 330px);min-height:250px;border-radius:14px}.ff-3d{height:calc(100vh - 330px);max-height:560px;background:#101a20;overflow:hidden}.ff-3d svg{width:100%;height:100%}#ff3d{position:absolute;border:0;border-radius:14px;display:none;z-index:2;background:#101a20}
.ap-w{display:flex;gap:4px;flex-wrap:wrap;align-items:center;font-size:.84rem}.ap-w span{border:1px solid var(--line);border-radius:999px;padding:2px 9px;color:var(--mute)}.ap-w span.on{color:#19100e;background:var(--acc2);border-color:var(--acc2);font-weight:700}
.ff-ev{display:flex;gap:10px;align-items:center;font-size:.93rem}.ff-ev i{display:inline-flex;gap:3px}.ff-ev i u{width:9px;height:16px;border-radius:3px;background:#0f1b22;border:1px solid #4a5a65}.ff-ev i u.on{background:var(--acc2);border-color:var(--acc2)}
.ff-ser{max-width:900px}.ff-ser .ff-an svg.fig{max-height:calc(100vh - 430px)}.ap-sh .opt{padding:8px 11px;margin:4px 0;font-size:.97rem}.ap-sh .card{padding:9px 12px}.ff-tm{display:grid;grid-template-columns:170px 1fr;gap:12px;align-items:center}
html.oa-lec .ff-an svg.fig,html.oa-lec .ff-3d{max-height:calc(100vh - 275px - var(--oa-lec,0px))}html.oa-lec .ff-3d{height:calc(100vh - 275px - var(--oa-lec,0px))}html.oa-lec .ap-nl{display:none!important}html.oa-lec .ap-r .card{padding:7px 12px}html.oa-lec .ap-r>*+*{margin-top:5px}html.oa-lec .ap-r .card p{line-height:1.36}`; document.head.append(css); }
const V = { m: 'arch', p: { why: 'chil', look: 'prin', foot: 'shor', leg: 'chai', who: 'kidd' }, sh: 0, ts: 'prog', who: 'marta', pick: [], still: false, ses: 'sit' };
const TK = tb => Object.keys(TP).filter(k => TP[k].tab === tb), ST = [B(`capire|understand`), B(`valutare|assess`), B(`rieducare il piede|retrain the foot`), B(`riabilitare la gamba|rehabilitate the leg`), B(`tornare alla vita|back to life`)];
const TS = { prog: B(`Costruisci il programma|Build the programme`), err: B(`Trova l'errore|Spot the mistake`), flex: B(`Flessibile o rigido?|Flexible or rigid?`), send: B(`Chi va inviato?|Who needs referral?`), time: B(`Seduta con la voce|Voice-guided session`) };
/* comandi conosciuti: li usa anche la prova della lezione completa */
APP.valid = (k, v) => ({ m: () => !!MV[v], p: () => !!TP[v], sh: () => +v >= 0 && +v < 6, ts: () => !!TS[v], who: () => !!PROG[v] }[k] || (() => false))();
APP.action = (k, v) => { if (!APP.valid(k, v)) return console.error('comando', k, v);
  if (k === 'p') { const q = TP[v]; if (tab !== q.tab) console.error('scheda sbagliata per ' + v); V.p[q.tab] = v; V.sh = 0; } else if (k === 'sh') V.sh = Math.min(+v, TP[V.p[tab]] ? TP[V.p[tab]].v.length - 1 : 0); else if (k === 'who') { if (V.who !== v) { V.who = v; V.pick = []; mixOpt(); } } else V[k] = v; };
const set = (attr, key) => Care.each(`[data-${attr}]`, b => b.onclick = () => { APP.action(key, b.dataset[attr]); render(); });
const box = (c, h, p) => `<div class="card ${c}"><h3>${h}</h3><p>${p}</p></div>`, srcs = L => `<p class="small muted" style="margin:8px 2px 0">${X('Fonti', 'Sources')}: ${L.map(k => `<a href="${SRC[k][1]}" target="_blank" rel="noopener">${SRC[k][2]}</a>`).join(' · ')}</p>`;
/* nella lezione è accesa solo la fase del capitolo in corso */
const lecPh = () => { try { return document.documentElement.classList.contains('oa-lec') ? /\d/.exec(OALecture.list[0].ch[OALecture.state.c].t[0])[0] : ''; } catch (e) { return ''; } };
const phase = g0 => { const g = lecPh() || g0; return phaseRow(g); }, phaseRow = g => `<div class="ap-w" aria-label="${X('Fase', 'Phase')}">${ST.map((n, i) => `<span class="${g.includes(i + 1) ? 'on' : ''}">${i + 1}. ${t(n)}</span>`).join('')}</div>`;
const evid = ([n, s]) => `<div class="card ff-ev"><i role="img" aria-label="${t(EV[n])}">${[1, 2, 3].map(i => `<u class="${i <= n ? 'on' : ''}"></u>`).join('')}</i><span><b>${X('Quanto è solido', 'How solid')}: ${t(EV[n])}.</b> ${t(s)}</span></div>`;

/* ================= figure animate: avanti e indietro in circa sette secondi ================= */
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches; let anF = null;
const moving = f => { anF = f; return `<div class="ff-an">${f(1)}</div>`; };
const animate = () => { if (calm || !anF) return; const f = anF; let c = 2.3, last = -1; Care.loop('#main .ff-an', (dt, now, el) => { if (V.still || anF !== f) return; c += dt; const q = c % 7, p = q < 2.2 ? (1 - Math.cos(q / 2.2 * Math.PI)) / 2 : q < 4.4 ? 1 : q < 6.6 ? (1 + Math.cos((q - 4.4) / 2.2 * Math.PI)) / 2 : 0, k = Math.round(p * 60); if (k === last) return; last = k; el.innerHTML = f(p); }); };
const stillBtn = () => calm ? '' : `<button data-still>${V.still ? X('▶ Muovi', '▶ Move') : X('⏸ Ferma', '⏸ Freeze')}</button>`;
const stillBind = () => Care.each('[data-still]', b => b.onclick = () => { V.still = !V.still; b.textContent = V.still ? X('▶ Muovi', '▶ Move') : X('⏸ Ferma', '⏸ Freeze'); });

/* ================= il modello 3D di /foot/, caricato solo qui ================= */
const D3 = { el: null, ok: false, last: '',
  open() { if (this.el) return; const f = this.el = document.createElement('iframe'); f.id = 'ff3d'; f.tabIndex = -1; f.title = X('Modello 3D del piede', '3D model of the foot'); f.src = '../foot/#' + lang; document.body.append(f);
    f.onload = () => { const w = f.contentWindow, d = f.contentDocument, s = d.createElement('style'); s.textContent = 'header,.float,#labels,#tip,#toast,[id^="oa-"]{display:none!important}body{overflow:hidden}'; d.head.append(s); const pn = d.getElementById('panel'); pn && pn.classList.add('min');
      let n = 0; const wait = setInterval(() => { if (w.piede && w.__ok) { clearInterval(wait); w.dispatchEvent(new w.Event('resize')); this.ok = true; this.last = ''; this.run(); } else if (++n > 150) { clearInterval(wait); this.fail = true; } }, 200); }; },
  run() { if (!this.ok || tab !== 'move') return; const c = MV[V.m].c; if (this.last === c) return; this.last = c; try { this.el.contentWindow.piede.esegui(c); } catch (e) { console.error('piede', e.message); } },
  place() { if (!this.el) return; const h = document.querySelector('#main .ff-3d'), s = this.el.style; if (!h || !this.ok) { if (s.display !== 'none') s.display = 'none'; return; } const r = h.getBoundingClientRect(), k = [r.left + scrollX, r.top + scrollY, r.width, r.height].map(Math.round), n = k.join(); if (n !== this.at || s.display !== 'block') { this.at = n; [s.left, s.top, s.width, s.height] = k.map(v => v + 'px'); s.display = 'block'; } } };
new MutationObserver(() => D3.place()).observe(document.getElementById('main'), { childList: true });
addEventListener('resize', () => D3.place());
APP.views.move = {
  html() { const x = MV[V.m]; return `<div class="wrap"><div class="cx-tabs">${Object.entries(MV).map(([k, q]) => `<button data-m="${k}" class="${k === V.m ? 'on' : ''}">${t(q.n)}</button>`).join('')}</div>
    <div class="ap-2"><div><div class="ff-3d">${XF[x.f](1)}</div><p class="small muted ap-nl" style="margin:8px 2px">${X('Trascina per girare il piede, rotella per avvicinarti. Se il 3D non parte, resta il disegno.', 'Drag to turn the foot, scroll to zoom. If the 3D does not start, the drawing stays.')}</p></div>
    <div class="ap-r">${phase(V.m === 'arch' || V.m === 'flat' || V.m === 'tibp' ? '1' : V.m === 'orth' ? '3' : V.m === 'chai' || V.m === 'walk' ? '4' : '2')}${box('ap-why', X('Che cosa vedi', 'What you see'), t(x.see))}${box('ap-do', X('Che cosa vuol dire', 'What it means'), t(x.so))}<div class="ap-nl row"><a href="../foot/" style="align-self:center">${X('Tutto il piede in 3D', 'The whole foot in 3D')} →</a>${lessonBtn(0)}</div></div></div></div>`; },
  bind() { set('m', 'm'); const seen = store.get('move', []); if (!seen.includes(V.m)) { seen.push(V.m); store.set('move', seen); } Care.best('move', Math.round(seen.length / Object.keys(MV).length * 100)); D3.open(); D3.place(); D3.run(); Care.loop('#main .ff-3d', () => D3.place()); }
};

/* ================= argomenti a passi ================= */
const LES = { why: 0, look: 1, foot: 2, leg: 3, who: 4 };
const topics = tb => ({
  html() { const L = TK(tb), k = V.p[tb], i = L.indexOf(k), q = TP[k], s = q.v[V.sh = Math.min(V.sh, q.v.length - 1)];
    return `<div class="wrap"><div class="ap-ph" role="tablist" aria-label="${t(APP.tabs[tb])}">${L.map((x, j) => `<button data-p="${x}" role="tab" aria-selected="${j === i}" class="${j === i ? 'on' : store.get('seen', []).includes(x) ? 'was' : ''}"><b>${TP[x].ic}</b>${j + 1}. ${t(TP[x].n)}</button>`).join('')}</div>
      <div class="ap-2"><div><div class="cx-tabs" style="margin-bottom:8px">${q.v.map((v, j) => `<button data-sh="${j}" class="${j === V.sh ? 'on' : ''}">${t(v.n)}</button>`).join('')}</div>${s.mv ? moving(s.fig) : (anF = null, `<div class="ff-an">${s.fig()}</div>`)}
        <div class="row ap-nl" style="margin-top:10px;justify-content:space-between"><button id="apB" ${i + V.sh ? '' : 'disabled'}>← ${X('Indietro', 'Back')}</button><span class="muted small">${i + 1}/${L.length} · ${t(q.n)}</span>${s.mv ? stillBtn() : ''}<button class="pri" id="apF" ${i === L.length - 1 && V.sh === q.v.length - 1 ? 'disabled' : ''}>${X('Avanti', 'Next')} →</button></div></div>
      <div class="ap-r">${phase(q.g)}${box('ap-do', X('Che cosa fai', 'What you do'), t(s.d))}${box('ap-why', X('Perché', 'Why'), t(s.w))}${s.s ? box('ap-stop', X('Attenzione', 'Watch out'), t(s.s)) : ''}${evid(q.ev)}${srcs(q.src)}<div class="ap-nl row">${q.link ? `<a href="../${q.link}/" style="align-self:center">${t(LINKN[q.link])} →</a>` : ''}${lessonBtn(LES[tb])}</div></div></div></div>`; },
  bind() { const L = TK(tb); set('p', 'p'); set('sh', 'sh'); stillBind(); animate(); const seen = store.get('seen', []), k = V.p[tb]; if (!seen.includes(k)) { seen.push(k); store.set('seen', seen); } Care.best('see-' + tb, Math.round(L.filter(x => seen.includes(x)).length / L.length * 100));
    const mv = d => { const i = L.indexOf(V.p[tb]); V.sh += d; if (V.sh < 0) { V.p[tb] = L[i - 1]; V.sh = TP[L[i - 1]].v.length - 1; } else if (V.sh >= TP[L[i]].v.length) { V.p[tb] = L[i + 1]; V.sh = 0; } render(); }; $('apB').onclick = () => mv(-1); $('apF').onclick = () => mv(1); }
});
for (const k of ['why', 'look', 'foot', 'leg', 'who']) APP.views[k] = topics(k);

/* ================= serie ================= */
const D = {};
const U = [`Oggi: medico o pronto soccorso|Today: doctor or emergency`, `Visita nei prossimi giorni|Appointment in the next days`, `Nessun invio: rassicuro|No referral: I reassure`];
D.err = Care.drill('err', { n: ERR.length, d: B(`Guarda il movimento due volte, poi rispondi. In qualcuno non c'è nessun errore.|Watch the movement twice, then answer. Some have no mistake.`), gen: i => { const [k, q, o, f] = ERR[i]; return { fig: () => moving(p => XF.errq(k, p)), q: B(q), o: o.map(B), f: B(f) }; }, after: () => animate() });
D.flex = Care.drill('flex', { n: FLEX.length, d: B(`Guarda il movimento e decidi.|Watch the movement and decide.`), gen: i => { const [k, ok, q, f] = FLEX[i], a = `Flessibile|Flexible`, b = `Forse rigido: va visto|Maybe rigid: refer`; return { fig: () => moving(p => XF.flexq(k, p)), q: B(q), o: (ok ? [a, b] : [b, a]).map(B), f: B(f) }; }, after: () => animate() });
D.send = Care.drill('send', { n: SEND.length, d: B(`Dieci persone. Chi oggi, chi nei prossimi giorni, chi puoi rassicurare?|Ten people. Who today, who in the next days, who can you reassure?`), gen: i => { const [q, r, f] = SEND[i]; return { q: B(q), o: [r, ...[0, 1, 2].filter(x => x !== r)].map(x => B(U[x])), f: B(f) }; } });

/* ================= costruisci il programma ================= */
const mixOpt = () => { V.ix = Care.shuffle([0, 1, 2]); }; mixOpt();
const course = () => { const P = PROG[V.who], c = v => Math.max(0, Math.min(10, v)), d = [P.s[0]], f = [P.s[1]]; V.pick.forEach((x, i) => { const o = P.q[i][1][x]; d.push(c(d[i] + o[1])); f.push(c(f[i] + o[2])); }); return [d, f]; };
function choose(c) { const P = PROG[V.who]; V.pick.push(c); mixOpt(); if (V.pick.length === P.q.length) { const r = V.pick.filter((x, i) => P.q[i][1][x][3]).length; Care.best('prog-' + V.who, Math.round(r / P.q.length * 100)); Care.best('prog', Math.round(Object.keys(PROG).filter(k => store.get('ex-prog-' + k, 0) >= 80).length / 3 * 100)); } }
function progHtml() { const P = PROG[V.who], n = V.pick.length, N = P.q.length, end = n === N, [d, f] = course(), ok = V.pick.filter((c, i) => P.q[i][1][c][3]).length;
  return `<div class="cx-tabs">${Object.keys(PROG).map(k => `<button data-who="${k}" class="${k === V.who ? 'on' : ''}">${t(B(PROG[k].n))}${store.get('ex-prog-' + k, 0) >= 80 ? ' ✓' : ''}</button>`).join('')}</div><div class="ap-2"><div>${XF.plan(0, d, f, P.n)}</div><div class="ap-r ap-sh">${end ? `<div class="card"><h3>${X('Programma finito', 'Programme finished')}</h3><div class="cx-big">${ok}/${N}</div><p>${ok === N ? X('Hai ascoltato la persona e il suo piede.', 'You listened to the person and the foot.') : V.who === 'rosa' ? X('Con i piedi che non sentono il dolore resta basso anche quando sbagli: guarda la pelle.', 'With numb feet pain can stay low even when you are wrong: look at the skin.') : X('Riguarda le scelte segnate con ✗.', 'Look again at the choices marked ✗.')}</p><button class="pri" id="apA" style="margin-top:8px">${X('Ricomincia', 'Start again')}</button></div>` : `<div class="card"><h3>${n + 1}/${N} · ${t(B(P.q[n][0]))}</h3>${V.ix.map(j => `<button class="opt" data-c="${j}">${t(B(P.q[n][1][j][0]))}</button>`).join('')}</div>`}
    ${V.pick.map((c, i) => [i, P.q[i][1][c]]).reverse().slice(0, end ? 5 : 2).map(([i, o]) => `<div class="card" style="border-left:5px solid var(--${o[3] ? 'ok' : 'acc'})"><b>${i + 1} ${o[3] ? '✓' : '✗'}</b> <span class="small">${t(B(o[0]))}. ${t(B(o[4]))}</span></div>`).join('')}</div></div>`; }

/* ================= seduta guidata ================= */
const TM = { i: 0, left: 0, on: false, end: false };
const tmInit = () => { TM.i = 0; TM.left = SES[V.ses].l[0][1]; TM.on = TM.end = false; }; tmInit();
const tmSay = () => say(t(B(SES[V.ses].l[TM.i][3])), { head: t(B(SES[V.ses].l[TM.i][0])) });
/* avanza di s secondi: true se è cambiato l'esercizio */
APP.tick = s => { if (!TM.on) return false; TM.left -= s; if (TM.left > 0) return false; if (TM.i === SES[V.ses].l.length - 1) { TM.on = false; TM.end = true; TM.left = 0; Care.best('time', 100); Care.tone(660, .25, .12); return true; } TM.i++; TM.left = SES[V.ses].l[TM.i][1]; Care.tone(520, .2, .12); tmSay(); return true; };
function timeHtml() { const L = SES[V.ses].l, [n, tot, k, v] = L[TM.i], f = p => XF[k](p);
  return `${Care.subtabs(V.ses, Object.entries(SES).map(([a, b]) => [a, b.n]), 'ses')}<div class="ap-2"><div>${XF[k].length ? moving(f) : (anF = null, `<div class="ff-an">${f()}</div>`)}</div><div class="ap-r"><div class="card ff-tm"><div id="tmR">${XF.ring(Math.ceil(TM.left), tot)}</div><div><h3>${TM.i + 1}/${L.length}</h3><p style="font-size:1.25rem;font-weight:700">${TM.end ? X('Fatto. Bravo a te.', 'Done. Well done.') : t(B(n))}</p><p class="muted">${t(B(v))}</p></div></div>
    <div class="row"><button class="pri" id="tmGo">${TM.end ? X('Ricomincia', 'Start again') : TM.on ? X('⏸ Pausa', '⏸ Pause') : X('▶ Via', '▶ Go')}</button><button id="tmNx" ${TM.i === L.length - 1 ? 'disabled' : ''}>${X('Salta', 'Skip')} →</button></div>
    <div class="cx-warn">${X('Dolore sopra 5, o giri di testa: fermati e siediti. Se i tuoi piedi non sentono, non fare questa seduta da solo e tieni le scarpe.', 'Pain above 5, or dizziness: stop and sit down. If your feet are numb, do not do this session alone and keep your shoes on.')}</div><ol class="small muted">${L.map(([a, s], i) => `<li style="${i === TM.i ? 'color:var(--acc2);font-weight:700' : ''}">${t(B(a))} · ${s} s</li>`).join('')}</ol></div></div>`; }
function timeBind() { animate(); Care.each('[data-ses]', b => b.onclick = () => { V.ses = b.dataset.ses; shutUp(); tmInit(); render(); });
  $('tmGo').onclick = () => { if (TM.end) tmInit(); TM.on = !TM.on; if (TM.on) tmSay(); else shutUp(); render(); };
  $('tmNx').onclick = () => { const was = TM.on; TM.i++; TM.left = SES[V.ses].l[TM.i][1]; if (was) tmSay(); render(); };
  Care.loop('#main #tmR', (dt, now, el) => { if (!TM.on) return; const a = Math.ceil(TM.left); if (APP.tick(dt)) return render(); const b = Math.ceil(TM.left); if (a !== b) el.innerHTML = XF.ring(b, SES[V.ses].l[TM.i][1]); }); }

APP.views.train = {
  html() { const k = V.ts; return `<div class="wrap">${Care.subtabs(k, Object.entries(TS))}${k === 'prog' ? progHtml() : k === 'time' ? timeHtml() : `<div class="ff-ser">${D[k].html()}</div>`}</div>`; },
  bind() { Care.each('[data-sub]', b => b.onclick = () => { if (TM.on) { TM.on = false; shutUp(); } APP.action('ts', b.dataset.sub); render(); }); const k = V.ts; if (k === 'prog') { set('who', 'who'); Care.each('[data-c]', b => b.onclick = () => { choose(+b.dataset.c); render(); }); const a = $('apA'); if (a) a.onclick = () => { V.pick = []; mixOpt(); render(); }; } else if (k === 'time') timeBind(); else { D[k].bind(); if (k !== 'send') animate(); } }
};
APP.leave = () => { V.sh = 0; TM.on = false; };
startApp();

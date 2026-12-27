/* Schede interattive di Dolore: viaggio del segnale, argomenti a passi, esercizi, turno con Elio. */
'use strict';
const X = Care.X;
{ const css = document.createElement('style'); css.textContent = `.ap-ph{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:4px;margin:0 0 10px}.ap-ph button{padding:5px 4px;font-size:.8rem;line-height:1.15;display:grid;justify-items:center;gap:1px;border-radius:10px;align-content:start}.ap-ph button b{font-size:1.15rem;font-weight:400;line-height:1.2}.ap-ph.many button{font-size:.7rem;padding:4px 1px;letter-spacing:-.01em}.ap-ph.many button.on{font-weight:600}.ap-ph button.was{border-color:#3f7a5c}.ap-ph button.on{outline:3px solid var(--acc2);outline-offset:1px}
.ap-2{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(330px,1fr);gap:14px;align-items:start}.ap-2 .card{padding:10px 14px}.ap-2 .card h3{margin:0 0 3px;font-size:.92rem}.ap-2 .card p{margin:0;font-size:1.02rem}.ap-do{border-left:5px solid var(--ok)}.ap-why{border-left:5px solid var(--acc2)}.ap-stop{border-left:5px solid var(--acc);background:#2a1a18}.ap-r>*+*{margin-top:9px}.oc-fig{max-height:calc(100vh - 330px);min-height:250px}
.ap-w{display:flex;gap:6px;flex-wrap:wrap;align-items:center;font-size:.86rem}.ap-w span{border:1px solid var(--line);border-radius:999px;padding:2px 10px;color:var(--mute)}.ap-w span.on{color:#19100e;background:var(--acc2);border-color:var(--acc2);font-weight:700}.ap-cy{gap:4px}.ap-cy span{padding:2px 9px}.ap-w i{font-style:normal;color:var(--mute)}
.ap-sl{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px;margin-top:6px}.ap-sl button{padding:5px 3px;font-size:.85rem}.ap-sh .opt{padding:7px 10px;margin:4px 0;font-size:.93rem}.ap-sh .card{padding:9px 12px}
html.oa-lec .oc-fig{max-height:calc(100vh - 275px - var(--oa-lec,0px))}html.oa-lec .ap-nl{display:none!important}html.oa-lec .ap-r .card{padding:7px 12px}html.oa-lec .ap-r>*+*{margin-top:5px}html.oa-lec .ap-r .card p{line-height:1.36}`; document.head.append(css); }
const V = { b: 'route', lv: 1, p: { kinds: 'noci', assess: 'beli', meds: 'ladd', care: 'nodr' }, sh: 0, ts: 'shift', pick: [] };
const TK = tb => Object.keys(TP).filter(k => TP[k].tab === tb), ST = [B(`credi|believe`), B(`misura|measure`), B(`cura|treat`), B(`ricontrolla|recheck`), B(`scrivi|record`)];
const TS = { shift: B(`Un turno con Elio|A shift with Elio`), say: B(`La frase giusta|The right words`), which: B(`Quale scala?|Which scale?`), red: B(`Urgenza o no|Urgent or not`), dose: B(`La dose in ordine|The dose in order`), sed: B(`Troppo sonno|Too sleepy`) };
/* comandi conosciuti: li usa anche la prova della lezione completa */
APP.valid = (k, v) => ({ b: () => !!BR_[v], lv: () => +v >= 0 && +v < 5, p: () => !!TP[v], sh: () => +v >= 0 && +v < 6, ts: () => !!TS[v] }[k] || (() => false))();
APP.action = (k, v) => { if (!APP.valid(k, v)) return console.error('comando', k, v);
  if (k === 'p') { const q = TP[v]; if (tab !== q.tab) console.error('scheda sbagliata per ' + v); V.p[q.tab] = v; V.sh = 0; } else if (k === 'sh') V.sh = Math.min(+v, TP[V.p[tab]] ? TP[V.p[tab]].v.length - 1 : 0); else V[k] = k === 'lv' ? +v : v; };
const set = (attr, key) => Care.each(`[data-${attr}]`, b => b.onclick = () => { APP.action(key, b.dataset[attr]); render(); });
const box = (c, h, p) => `<div class="card ${c}"><h3>${h}</h3><p>${p}</p></div>`, srcs = L => `<p class="small muted" style="margin:8px 2px 0">${X('Fonti', 'Sources')}: ${L.map(k => `<a href="${SRC[k][1]}" target="_blank" rel="noopener">${SRC[k][2]}</a>`).join(' · ')}</p>`;
/* il giro della cura: le tappe che servono qui sono accese */
const who = g => `<div class="ap-w ap-cy">${ST.map((n, i) => `<span class="${g.includes(i + 1) ? 'on' : ''}">${i + 1}. ${t(n)}</span>`).join('')}</div>`;

/* ================= il viaggio ================= */
APP.views.path = {
  html() { const x = BR_[V.b]; return `<div class="wrap"><div class="cx-tabs">${Object.entries(BR_).map(([k, q]) => `<button data-b="${k}" class="${k === V.b ? 'on' : ''}">${t(q.n)}</button>`).join('')}</div>
    <div class="ap-2"><div>${x.f(V.lv)}<label class="cx-r" style="margin:8px 0 0"><span><b>${V.b === 'where' ? X('Sposta il punto di cura', 'Move the point of treatment') : V.b === 'knob' ? X('Fai passare il tempo', 'Let time pass') : X('Segui il segnale', 'Follow the signal')}</b><span>${t(x.lv[V.lv])}</span></span><input type="range" id="apL" min="0" max="4" step="1" value="${V.lv}" aria-label="${X('Tappa', 'Stage')}"></label><div class="ap-sl">${x.lv.map((n, i) => `<button data-lv="${i}" class="${i === V.lv ? 'on' : ''}">${t(n)}</button>`).join('')}</div></div>
    <div class="ap-r">${who(x.g)}${box('ap-why', X('Che cosa vedi', 'What you see'), t(x.see[V.lv]))}${box('ap-do', X('Per te che assisti', 'For you who care'), t(x.care))}${srcs(x.src)}<div class="ap-nl row"><a href="../nerves/" style="align-self:center">${t(LINKN.nerves)} →</a>${lessonBtn(0)}</div><p class="small muted ap-nl">${X('Disegni semplificati: le vie vere sono molte e lavorano insieme.', 'Simplified drawings: the real pathways are many and work together.')}</p></div></div></div>`; },
  bind() { set('b', 'b'); set('lv', 'lv'); $('apL').oninput = e => { const v = +e.target.value; if (v !== V.lv) { V.lv = v; render(); const r = $('apL'); r && r.focus(); } }; const seen = store.get('path', []), k = V.b + V.lv; if (!seen.includes(k)) { seen.push(k); store.set('path', seen); } Care.best('path', Math.round(Object.keys(BR_).filter(b => seen.includes(b + 4)).length / 3 * 100)); }
};

/* ================= argomenti a passi ================= */
const LES = { kinds: 1, assess: 2, meds: 3, care: 4 }, L6 = ['depe', 'canc', 'elde', 'alar', 'home'];
const topics = tb => ({
  html() { const L = TK(tb), k = V.p[tb], i = L.indexOf(k), q = TP[k], s = q.v[V.sh = Math.min(V.sh, q.v.length - 1)];
    return `<div class="wrap"><div class="ap-ph${L.length > 8 ? ' many' : ''}" role="tablist" aria-label="${t(APP.tabs[tb])}">${L.map((x, j) => `<button data-p="${x}" role="tab" aria-selected="${j === i}" class="${j === i ? 'on' : store.get('seen', []).includes(x) ? 'was' : ''}"><b>${TP[x].ic}</b>${j + 1}. ${t(TP[x].n)}</button>`).join('')}</div>
      <div class="ap-2"><div><div class="cx-tabs" style="margin-bottom:8px">${q.v.map((v, j) => `<button data-sh="${j}" class="${j === V.sh ? 'on' : ''}">${t(v.n)}</button>`).join('')}</div>${s.fig()}
        <div class="row ap-nl" style="margin-top:10px;justify-content:space-between"><button id="apB" ${i + V.sh ? '' : 'disabled'}>← ${X('Indietro', 'Back')}</button><span class="muted small">${i + 1}/${L.length} · ${t(q.n)}</span><button class="pri" id="apF" ${i === L.length - 1 && V.sh === q.v.length - 1 ? 'disabled' : ''}>${X('Avanti', 'Next')} →</button></div></div>
      <div class="ap-r">${who(q.g)}${box('ap-do', X('Che cosa fai', 'What you do'), t(s.d))}${box('ap-why', X('Perché', 'Why'), t(s.w))}${s.s ? box('ap-stop', X('Attenzione', 'Watch out'), t(s.s)) : ''}${srcs(q.src)}<div class="ap-nl row">${q.link ? `<a href="../${q.link}/" style="align-self:center">${t(LINKN[q.link])} →</a>` : ''}${lessonBtn(L6.includes(k) ? 5 : LES[tb])}</div></div></div></div>`; },
  bind() { const L = TK(tb); set('p', 'p'); set('sh', 'sh'); const seen = store.get('seen', []), k = V.p[tb]; if (!seen.includes(k)) { seen.push(k); store.set('seen', seen); } Care.best('see-' + tb, Math.round(L.filter(x => seen.includes(x)).length / L.length * 100));
    const mv = d => { const i = L.indexOf(V.p[tb]); V.sh += d; if (V.sh < 0) { V.p[tb] = L[i - 1]; V.sh = TP[L[i - 1]].v.length - 1; } else if (V.sh >= TP[L[i]].v.length) { V.p[tb] = L[i + 1]; V.sh = 0; } render(); }; $('apB').onclick = () => mv(-1); $('apF').onclick = () => mv(1); }
});
for (const k of ['kinds', 'assess', 'meds', 'care']) APP.views[k] = topics(k);

/* ================= esercizi ================= */
const D = { };
const dr = (id, L, d) => { D[id] = Care.drill(id, { n: L.length, d: B(d), gen: i => { const [q, o, f] = L[i % L.length]; return { q: B(q), o: o.map(B), f: B(f) }; } }); };
dr('say', SAY, `Una situazione, tre risposte. Scegli quella che aiuta.|One situation, three replies. Choose the one that helps.`);
dr('which', WHICH, `Una persona, tre strumenti. Quale usi?|One person, three tools. Which do you use?`);
{ const U = `Urgenza: chiamo adesso|Urgent: I call now`, W = `Non urgente: valuto e riferisco|Not urgent: I assess and report`; dr('red', RED.map(([q, u, f]) => [q, u ? [U, W] : [W, U], f]), `Un dolore, due strade. Urgenza o no?|One pain, two paths. Urgent or not?`); }
const ord = L => L.map(([a, w]) => [...B(a), ...B(w)]);
const O = { dose: Care.order('dose', { steps: ord(O_DOS), d: B(`Elio chiede qualcosa per il dolore. C'è un oppioide prescritto al bisogno. In che ordine?|Elio asks for something for the pain. An as-needed opioid is prescribed. In what order?`) }), sed: Care.order('sed', { steps: ord(O_SED), d: B(`Una persona con la PCA si addormenta mentre parla e respira piano. In che ordine?|A person on PCA dozes off mid-sentence and breathes slowly. In what order?`) }) };
/* il turno: dolore e sonnolenza seguono le scelte */
const course = () => V.pick.map((c, i) => { const o = SHIFT[i].o[c]; return { h: SHIFT[i].h, p: o[1], s: o[2] }; }), NS = SHIFT.length;
function shiftHtml() { const n = V.pick.length, end = n === NS, ok = V.pick.filter((c, i) => SHIFT[i].o[c][3]).length, S = course(), fig = PF.shift(S, { t: end ? `La sera di Elio|Elio's evening` : `Scelte fatte: ${n} su ${NS}|Choices made: ${n} of ${NS}` });
  return `<p class="muted ap-nl">${X('Valuta, agisci, ricontrolla: sei momenti, dalle 14 alle 22. Rosso: il dolore quando si muove. Barre: quanto è assonnato, da verde (sveglio) a rosso (non risponde).', 'Assess, act, reassess: six moments, from 2 pm to 10 pm. Red: pain on moving. Bars: how sleepy he is, from green (awake) to red (unresponsive).')}</p><div class="ap-2"><div>${fig}</div><div class="ap-r ap-sh">${end ? `<div class="card"><h3>${X('Fine del turno', 'End of shift')}</h3><div class="cx-big">${ok}/${NS}</div><p>${ok === NS ? X('Ha tossito, si è seduto e ha respirato bene.', 'He coughed, sat up and breathed well.') : S.some(q => q.s > 2) ? X('Il momento più pericoloso è stato il sonno, non il numero del dolore.', 'The most dangerous moment was the sleepiness, not the pain number.') : X('Riguarda le scelte segnate con ✗.', 'Look again at the choices marked ✗.')}</p><button class="pri" id="apA" style="margin-top:8px">${X('Ricomincia', 'Start again')}</button></div>` : `<div class="card"><h3>${t(SHIFT[n].e)}</h3>${V.ix.map(j => `<button class="opt" data-c="${j}">${t(B(SHIFT[n].o[j][0]))}</button>`).join('')}</div>`}
    ${V.pick.map((c, i) => [i, SHIFT[i].o[c]]).reverse().slice(0, end ? 6 : 2).map(([i, o]) => `<div class="card" style="border-left:5px solid var(--${o[3] ? 'ok' : 'acc'})"><b>${SHIFT[i].h}:00 ${o[3] ? '✓' : '✗'}</b> <span class="small">${t(B(o[4]))}</span></div>`).join('')}</div></div>`; }
const mixOpt = () => { V.ix = Care.shuffle([0, 1, 2]); }; mixOpt();
function choose(c) { V.pick.push(c); mixOpt(); if (V.pick.length === NS) Care.best('shift', Math.round(V.pick.filter((x, i) => SHIFT[i].o[x][3]).length / NS * 100)); }
APP.views.train = {
  html() { const k = V.ts; return `<div class="wrap">${Care.subtabs(k, Object.entries(TS))}${k === 'shift' ? shiftHtml() : O[k] ? O[k].html() : `<div style="max-width:860px">${D[k].html()}</div>`}</div>`; },
  bind() { Care.each('[data-sub]', b => b.onclick = () => { APP.action('ts', b.dataset.sub); render(); }); const k = V.ts; if (k === 'shift') { Care.each('[data-c]', b => b.onclick = () => { choose(+b.dataset.c); render(); }); const a = $('apA'); if (a) a.onclick = () => { V.pick = []; mixOpt(); render(); }; } else (O[k] || D[k]).bind(); }
};
APP.leave = () => { V.sh = 0; };
startApp();

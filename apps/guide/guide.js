/* Percorso guidato di Open Nursing 3D: un solo motore per tutti i moduli.
   build.py lo aggiunge in fondo a ogni pagina, dopo guide/data/<app>.js che definisce window.OAG_DATA:
   { app, t:[it,en], min, goals:[[it,en]], before:[slug], next:[[slug,[it,en] perché]], adapter, open,
     stages:[{ t, g:[it,en] obiettivo, read:[[titolo[it,en], testo[it,en]]], les:[id], act:[{ s:[it,en], cmd, b:[it,en], id }],
               q:[[domanda, [opzioni, la giusta per prima], spiegazione]] , pick:(q,i)=>bool (domande dal QUIZ del modulo), n, cases:[id] }] }
   labs:[[cartella,[it,en]]]: laboratori dentro il modulo (/<app>/<cartella>/), pulsante 🧪 sempre visibile; un act con lab:'cartella' lo apre e id 'ls:<chiave localStorage>:<minimo>' ne legge il risultato.
   Senza stages resta solo il menu dei moduli collegati (moduli che hanno già un percorso loro).
   Tutto è facoltativo per lo studente: nessuna tappa è bloccata. Progressi in localStorage «oag-<app>». */
(() => {
  'use strict';
  const D = window.OAG_DATA; if (!D) return;
  const NAMES = window.OAG_NAMES || {};
  const KEY = 'oag-' + D.app, stages = D.stages || [];
  const read = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  const raw = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const P = Object.assign({ done: {}, wrong: [], right: [], seen: 0, si: 0, pct: 0 }, read(KEY, {}));
  const save = () => { P.at = Date.now(); if (stages.length) P.pct = pct(); try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const rich = s => esc(s).replace(/\*([^*]+)\*/g, '<b>$1</b>');

  /* ---------- lingua: quella del modulo, che può cambiare in ogni momento ---------- */
  const A = (window.OAG_ADAPTERS || {})[D.adapter || 'none'];
  const lng = () => { let l; try { l = A.lang && A.lang(); } catch (e) {} return l === 'it' || l === 'en' ? l : (document.documentElement.lang === 'it' ? 'it' : 'en'); };
  let LG = lng();
  const t = x => Array.isArray(x) ? x[LG === 'it' ? 0 : 1] : x;
  const X = (it, en) => LG === 'it' ? it : en;
  const url = s => `/${s}/?lang=${LG}`;

  /* ---------- passi di una tappa ---------- */
  const bank = () => { try { return A.quiz ? A.quiz() : []; } catch (e) { return []; } };
  const lesTitle = id => { try { return t(A.title(id)) || id; } catch (e) { return id; } };
  function stepsOf(si) {
    const s = stages[si], r = [];
    (s.read || []).length && r.push({ k: 'R' + si, ty: 'read' });
    (s.les || []).forEach(id => r.push({ k: 'L' + id, ty: 'les', id }));
    (s.act || []).forEach((a, i) => r.push({ k: 'A' + si + '.' + i, ty: 'act', a }));
    (s.q || s.pick) && r.push({ k: 'Q' + si, ty: 'q' });
    (s.cases || []).forEach(id => r.push({ k: 'C' + id, ty: 'case', id }));
    return r;
  }
  /* «ls:chiave:minimo»: risultato di un laboratorio, che vive in un'altra pagina */
  const lsDone = id => { const [, k, m] = id.split(':'); try { return +JSON.parse(localStorage.getItem(k)) >= +m; } catch (e) { return false; } };
  const labUrl = l => `/${D.app}/${l}/?lang=${LG}`;
  const isDone = p => { if (P.done[p.k]) return true; let d = false;
    try { d = p.ty === 'les' ? A.done && A.done(p.id) : p.ty === 'case' ? A.caseDone && A.caseDone(p.id) : p.ty === 'act' && p.a.id && p.a.id.startsWith('ls:') ? lsDone(p.a.id) : p.ty === 'act' && p.a.id ? A.actDone && A.actDone(p.a.id) : false; } catch (e) {}
    if (d) { P.done[p.k] = 1; save(); } return !!d; };
  const stageDone = i => stepsOf(i).every(isDone);
  const nextStep = i => stepsOf(i).find(p => !isDone(p));
  const nextStage = () => { const i = stages.findIndex((_, k) => !stageDone(k)); return i; };
  const pct = () => { let a = 0, b = 0; stages.forEach((_, i) => stepsOf(i).forEach(p => { b++; if (P.done[p.k]) a++; })); return b ? Math.round(a / b * 100) : 0; };

  /* ---------- domande della tappa: quelle scritte qui o quelle del quiz del modulo ---------- */
  function questions(si) {
    const s = stages[si];
    if (s.q) return s.q.map((q, j) => ({ id: si + '.' + j, q: q[0], o: q[1], c: 0, f: q[2] }));
    const all = bank().map((q, i) => ({ q: q.q, o: q.o, c: q.c, f: q.f || q.e, id: 'z' + i, i, src: q })).filter(q => s.pick(q.src, q.i));
    const w = q => P.wrong.includes(q.id) ? 0 : P.right.includes(q.id) ? 2 : 1;
    return all.map(q => [w(q) + Math.random() * .9, q]).sort((a, b) => a[0] - b[0]).slice(0, s.n || 4).map(x => x[1]);
  }
  const byId = id => { if (id[0] === 'z') { const q = bank()[+id.slice(1)]; return q && { q: q.q, o: q.o, c: q.c, f: q.f || q.e, id }; }
    const [a, b] = id.split('.'); const q = stages[a] && stages[a].q && stages[a].q[b]; return q && { q: q[0], o: q[1], c: 0, f: q[2], id }; };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---------- interfaccia (shadow DOM: non tocca lo stile del modulo) ---------- */
  const CSS = `:host{all:initial}*{box-sizing:border-box}
.root{font:15px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif;color:#eef1ee}
button,a.b{font:inherit;color:inherit;background:#22303a;border:1px solid #3a4b57;border-radius:10px;padding:8px 12px;cursor:pointer;text-align:left;text-decoration:none;display:inline-block}
button:hover,a.b:hover{border-color:#ffd166}button:focus-visible,a:focus-visible{outline:3px solid #ffd166;outline-offset:2px}
.go{background:#ffd166;border-color:#ffd166;color:#1a1608;font-weight:700}.go:hover{background:#ffdd8c}
h2,h3,h4,p,ol,ul{margin:0}h2{font-size:1.35rem;line-height:1.25}h3{font-size:1.08rem;line-height:1.3}
.m{color:#b3c0c8}.s{font-size:.86rem}.row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.bar{height:6px;border-radius:6px;background:#2b3943;overflow:hidden}.bar i{display:block;height:100%;background:#6fd39a}
.pills{position:fixed;z-index:2147483000;bottom:14px;right:14px;display:flex;gap:8px}.left .pills{flex-direction:row-reverse;flex-wrap:wrap-reverse;justify-content:flex-end;max-width:290px}.left .pill.lab{order:1}.col .pills{flex-direction:column-reverse;align-items:flex-start}.pill.vo{padding:10px 13px;background:#22303a;color:#eef1ee;border:1px solid #6b7f8c}
.pill.lab{background:#22303a;color:#ffd166;border:1px solid #ffd166;text-decoration:none}.pill{border-radius:999px;padding:10px 16px;background:#ffd166;color:#1a1608;border:0;font-weight:700;box-shadow:0 4px 18px #0008}
.left .pills,.left .panel{right:auto;left:14px}
.up .pills,.up .panel{bottom:var(--up,84px)}
.panel{position:fixed;z-index:2147483000;bottom:calc(14px + var(--oa-cap,0px));right:14px;width:min(var(--w,380px),calc(100vw - 28px));max-height:min(70vh,640px);display:flex;flex-direction:column;background:#141d24;border:1px solid #3a4b57;border-radius:16px;box-shadow:0 12px 40px #000a}
.hd{display:flex;gap:8px;align-items:center;padding:10px 12px;border-bottom:1px solid #2b3943}.hd .g{flex:1;min-width:0}.hd button{padding:4px 10px}
.bd{overflow:auto;padding:14px;display:grid;gap:12px}
.st{display:grid;gap:7px}.st button{width:100%;display:flex;gap:10px;align-items:flex-start}.st .ic{flex:none;width:1.5em;text-align:center}
.st button.ok{opacity:.78}.st button.now{border-color:#ffd166;box-shadow:inset 0 0 0 1px #ffd166}
.op{width:100%;margin-top:7px}.op.g{background:#17452d;border-color:#6fd39a}.op.x{background:#55211f;border-color:#ff8a7c}.op:disabled{cursor:default;color:inherit}
.fb{background:#1d2b35;border-left:4px solid #ffd166;border-radius:8px;padding:10px 12px}
.dlg{position:fixed;inset:0;z-index:2147483001;background:#070b0ed9;display:grid;place-items:center;padding:16px;overflow:auto}
.box{width:min(560px,100%);background:#141d24;border:1px solid #3a4b57;border-radius:18px;padding:22px;display:grid;gap:14px}
ul.gl{padding-left:0;list-style:none;display:grid;gap:7px}ul.gl li{padding-left:26px;position:relative}ul.gl li:before{content:"✓";position:absolute;left:4px;color:#6fd39a;font-weight:700}
.home{background:linear-gradient(135deg,#1c2a34,#141d24);border:1px solid #3a4b57;border-radius:16px;padding:18px;display:grid;gap:14px;margin:14px 0}
.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:9px}.cards button{height:100%}.cards button.now{border-color:#ffd166}
.two{display:grid;grid-template-columns:1.2fr 1fr;gap:16px}
@media(max-width:700px){.two{grid-template-columns:1fr}.panel{left:8px!important;right:8px!important;width:auto;max-height:62vh}}
@media print{.root{display:none}}`;
  const mk = () => { const h = document.createElement('div'); const sh = h.attachShadow({ mode: 'open' }); sh.innerHTML = `<style>${CSS}</style><div class="root"></div>`; return [h, sh.querySelector('.root')]; };
  const [host, R] = mk(); host.id = 'oa-guide';
  ['keydown', 'keyup', 'keypress'].forEach(e => host.addEventListener(e, ev => { if (e === 'keydown' && ev.key === 'Escape') { if (view === 'hello') { P.seen = 1; save(); view = 'pill'; } else open = false; draw(); } ev.stopPropagation(); }));
  if (D.width) R.style.setProperty('--w', D.width + 'px');
  if (D.side === 'left') R.classList.add('left');
  if (D.col) R.classList.add('col');
  /* la barra con il testo letto (#cap) lascia libero il posto dei pulsanti; i pannelli aperti salgono sopra la barra */
  const cap = document.getElementById('cap'), side = D.side === 'left' ? 'paddingLeft' : 'paddingRight'; let capPad = null;
  const capFit = () => { if (!cap || D.up) return; const on = getComputedStyle(cap).display !== 'none', ps = R.querySelector('.pills'); if (capPad === null) capPad = parseFloat(getComputedStyle(cap)[side]) || 0; const r = ps && ps.getBoundingClientRect(), c = cap.getBoundingClientRect(), w = r ? r.width : 0, hit = r && r.left < c.right && r.right > c.left && r.top < c.bottom && r.bottom > c.top, v = on && hit ? Math.ceil(w + 28) + 'px' : capPad + 'px'; if (cap.style[side] !== v) cap.style[side] = v; document.documentElement.style.setProperty('--oa-cap', on && c.bottom > innerHeight - 20 ? cap.offsetHeight + 'px' : '0px'); };
  if (cap && !D.up) { new MutationObserver(capFit).observe(cap, { attributes: true, attributeFilter: ['class', 'hidden'] }); new ResizeObserver(capFit).observe(cap); addEventListener('resize', capFit); }
  if (D.up) { R.classList.add('up'); R.style.setProperty('--up', D.up + 'px'); }

  let open = false, view = 'pill', si = clampS(P.si), quiz = null, running = null;
  /* La striscia dei pulsanti: in basso resta sempre uno spazio libero, così percorso e voce non coprono il contenuto della pagina.
     main = riquadro #main che scorre; fixed = pannello fisso #panel; grid = colonne del cuore e del polmone; foot = il piè di pagina è alto quanto la striscia; bar = la pagina scorre tutta, sotto c'è una barra piena. */
  const vis = innerWidth > 900, M = document.getElementById('main'), PN = document.getElementById('panel'), cs = e => getComputedStyle(e);
  const mode = !vis || D.strip === false ? '' : M && /auto|scroll/.test(cs(M).overflowY) ? 'main' : PN && D.side === 'left' && cs(PN).position === 'fixed' ? 'fixed' : PN && cs(document.body).display === 'grid' ? 'grid' : cs(document.body).overflowY === 'hidden' ? (cs(document.body).display === 'flex' && document.querySelector('body>footer') ? 'foot' : '') : 'bar';
  if (mode) { const st = document.createElement('style'); st.textContent = { main: '#main{margin-bottom:var(--oa-strip);padding-bottom:28px!important;border-bottom:1px solid #8883}', fixed: '#panel:not(.min){bottom:var(--oa-strip)}', grid: '#panel{margin-bottom:var(--oa-strip)}', foot: 'body>footer{min-height:var(--oa-strip);box-sizing:border-box}', bar: 'body{padding-bottom:var(--oa-strip)!important}html{scroll-padding-bottom:var(--oa-strip)}#oa-strip{position:fixed;left:0;right:0;bottom:0;height:var(--oa-strip);z-index:3;border-top:1px solid #8886}' }[mode]; st.textContent = '@media screen{' + st.textContent + '}@media print{#oa-strip{display:none}}'; document.head.append(st);
    if (mode === 'bar') { const e = document.createElement('div'); e.id = 'oa-strip'; const c = [document.body, document.documentElement].map(x => cs(x).backgroundColor).find(c => !/, 0\)$|transparent/.test(c)); e.style.background = c || '#fff'; document.body.append(e); } }
  const stripFit = () => { const ps = R.querySelector('.pills'); if (!mode || !ps) return; const r = ps.getBoundingClientRect(); if (r.height) document.documentElement.style.setProperty('--oa-strip', Math.ceil(innerHeight - r.top + 9) + 'px');
    /* pannello che si trascina (Corpo, Scheletro): l'altezza la decide il modulo, qui la si ferma sopra i pulsanti */
    if (mode === 'fixed' && PN.classList.contains('free')) { const b = PN.getBoundingClientRect(); if (b.left < r.right && b.right > r.left) PN.style.setProperty('max-height', Math.max(70, innerHeight - b.top - (innerHeight - r.top + 9)) + 'px', 'important'); else PN.style.removeProperty('max-height'); } };
  if (mode) { document.documentElement.style.setProperty('--oa-strip', '64px'); addEventListener('resize', stripFit); if (mode === 'fixed') { new ResizeObserver(stripFit).observe(PN); addEventListener('pointerup', () => setTimeout(stripFit, 30)); } }
  function clampS(i) { return Math.max(0, Math.min(stages.length - 1, i || 0)); }
  const ICON = { read: '📖', les: '🎧', act: '👆', q: '✏️', case: '🩺' };
  function label(p) {
    if (p.ty === 'read') return X('Leggi i punti chiave', 'Read the key points');
    if (p.ty === 'les') return X('Lezione: ', 'Lesson: ') + lesTitle(p.id);
    if (p.ty === 'act') return t(p.a.s);
    if (p.ty === 'q') return X('Verifica: poche domande con spiegazione', 'Check: a few questions with explanations');
    return X('Caso: ', 'Case: ') + t(A.caseTitle(p.id));
  }
  const goals = () => `<ul class="gl">${(D.goals || []).map(g => `<li>${rich(t(g))}</li>`).join('')}</ul>`;
  const others = () => (D.next || []).filter(n => NAMES[n[0]]).map(n => `<a class="b" href="${url(n[0])}"><b>${esc(t(NAMES[n[0]]))} →</b><br><span class="s m">${rich(t(n[1]))}</span></a>`).join('');
  const labs = c => (D.labs || []).map(l => `<a class="${c}" href="${labUrl(l[0])}">🧪 ${esc(t(l[1]))}</a>`).join('');
  const before = () => (D.before || []).length ? `<p class="s m">${X('Meglio dopo: ', 'Best after: ')}${D.before.map(b => `<a style="color:#ffd166" href="${url(b)}">${esc(t(NAMES[b]))}</a>`).join(', ')}</p>` : '';

  /* pannello */
  function panelHtml() {
    const hd = (title, back) => `<div class="hd">${back ? `<button data-a="${back}" aria-label="${X('Indietro', 'Back')}">←</button>` : '<span>🧭</span>'}<div class="g"><b>${title}</b></div>${window.OAVoice ? `<button data-a="voice" title="${X('Voce e velocità', 'Voice and speed')}" aria-label="${X('Voce e velocità', 'Voice and speed')}">🎙️</button>` : ''}<button data-a="min" aria-label="${X('Riduci', 'Minimise')}">–</button></div>`;
    if (view === 'links') return hd(X('Moduli collegati', 'Related modules')) + `<div class="bd">${before()}${labs('b')}${others()}<a class="b" href="/?lang=${LG}">⌂ ${X('Tutti i moduli', 'All modules')}</a></div>`;
    if (view === 'read') { const s = stages[si]; return hd(esc(t(s.t)), 'stage') + `<div class="bd">${s.read.map(r => `<div><h3>${esc(t(r[0]))}</h3><p>${rich(t(r[1]))}</p></div>`).join('')}<button class="go" data-a="readok">${X('Ho letto, avanti →', 'Read it, next →')}</button></div>`; }
    if (view === 'quiz') return quizHtml(hd);
    if (view === 'map') return hd(X('Le tappe', 'The stages')) + `<div class="bd"><div class="bar"><i style="width:${pct()}%"></i></div><div class="st">${stages.map((s, i) => `<button data-s="${i}" class="${stageDone(i) ? 'ok' : i === nextStage() ? 'now' : ''}"><span class="ic">${stageDone(i) ? '✓' : i + 1}</span><span><b>${esc(t(s.t))}</b><br><span class="s m">${rich(t(s.g))}</span></span></button>`).join('')}</div>
      ${P.wrong.length ? `<button data-a="review">🔁 ${X('Ripassa gli errori', 'Review mistakes')} (${P.wrong.length})</button>` : ''}<button data-a="links">${X('Moduli collegati', 'Related modules')} →</button></div>`;
    if (view === 'end') return hd(X('Percorso completato', 'Path complete')) + `<div class="bd"><h2>${D.quiet ? '' : '🎉 '}${X('Hai finito tutte le tappe', 'You finished every stage')}</h2>${P.wrong.length ? `<p>${X('Restano domande da ripassare: ', 'Questions left to review: ')}<b>${P.wrong.length}</b></p><button class="go" data-a="review">🔁 ${X('Ripassa gli errori', 'Review mistakes')}</button>` : `<p>${X('Ora sai:', 'You can now:')}</p>${goals()}`}<h3>${X('Che cosa fare adesso', 'What to do next')}</h3>${others()}<button data-a="map">${X('Rivedi le tappe', 'See the stages')}</button></div>`;
    const s = stages[si], st = stepsOf(si), nx = nextStep(si), last = si === stages.length - 1;
    return hd(`${X('Tappa', 'Stage')} ${si + 1}/${stages.length}`, 'map') + `<div class="bd"><div><h3>${esc(t(s.t))}</h3><p class="m">${rich(t(s.g))}</p></div>
      <div class="st">${st.map((p, i) => `<button data-p="${i}" class="${isDone(p) ? 'ok' : p === nx ? 'now' : ''}"><span class="ic">${isDone(p) ? '✓' : ICON[p.ty]}</span><span>${rich(label(p))}</span></button>`).join('')}</div>
      ${running ? `<p class="s m">${X('In corso. Quando hai finito, segna il passo come fatto.', 'In progress. When you finish, mark the step as done.')}</p><button class="go" data-a="ok">✓ ${X('Fatto, avanti', 'Done, next')}</button>`
        : nx ? '' : `<button class="go" data-a="nexts">${last && nextStage() < 0 ? X('Fine del percorso →', 'Finish →') : X('Prossima tappa →', 'Next stage →')}</button>`}</div>`;
  }
  function quizHtml(hd) {
    const Q = quiz, back = Q.review ? 'map' : 'stage';
    if (!Q.l.length) return hd(X('Verifica', 'Check'), back) + `<div class="bd"><h3>${Q.first === Q.n ? '🌟 ' + X('Tutte giuste al primo colpo', 'All right first time') : X('Giuste al primo colpo: ', 'Right first time: ') + Q.first + '/' + Q.n}</h3>${Q.first < Q.n ? `<p>${X('Quelle sbagliate le hai poi corrette, e restano fra gli errori da ripassare.', 'You corrected the wrong ones; they stay in your review list.')}</p>` : ''}<button class="go" data-a="qend">${X('Avanti →', 'Next →')}</button></div>`;
    const q = Q.l[0], a = Q.a;
    return hd(`${Q.review ? X('Ripasso', 'Review') : X('Verifica', 'Check')} · ${X('ancora', 'left')} ${Q.l.length}`, back) + `<div class="bd"><div><h3>${rich(t(q.q))}</h3>${Q.ord.map(j => `<button class="op ${a == null ? '' : j === q.c ? 'g' : j === a ? 'x' : ''}" ${a == null ? '' : 'disabled'} data-o="${j}">${a != null && j === q.c ? '✓ ' : a === j ? '✗ ' : ''}${rich(t(q.o[j]))}</button>`).join('')}</div>
      ${a != null ? `<div class="fb" role="status"><b>${a === q.c ? X('Giusto.', 'Right.') : X('Non è così. Te la richiedo fra poco.', 'Not quite. I will ask you again shortly.')}</b><br>${q.f ? rich(t(q.f)) : ''}</div><button class="go" data-a="qnext">${X('Avanti →', 'Next →')}</button>` : ''}</div>`;
  }
  const deal = () => { const q = quiz.l[0]; quiz.a = null; quiz.ord = q ? shuffle(q.o.map((_, i) => i)) : []; };
  function startQuiz(l, review) { l = l.filter(Boolean); quiz = { l: l.slice(), n: l.length, first: 0, missed: {}, review, si }; deal(); view = 'quiz'; }

  const helloHtml = () => `<div class="dlg" role="dialog" aria-modal="true" aria-label="${esc(t(D.t))}"><div class="box"><div><p class="s m">${X('Percorso guidato', 'Guided path')} · ${stages.length} ${X('tappe', 'stages')} · ${X('circa', 'about')} ${D.min} min</p><h2>${esc(t(D.t))}</h2></div><div><p class="m">${X('Alla fine saprai:', 'By the end you will be able to:')}</p>${goals()}</div>${before()}
    <div class="row"><button class="go" data-a="start">▶ ${X('Segui il percorso', 'Follow the path')}</button><button data-a="free">${X('Esplora liberamente', 'Explore freely')}</button></div><p class="s m">${X('Puoi passare dall\'uno all\'altro quando vuoi, con il pulsante 🧭 in basso.', 'Switch whenever you like with the 🧭 button at the bottom.')}</p></div></div>`;
  function draw() {
    const fs = R.querySelector('.bd'), top = fs ? fs.scrollTop : 0, was = R.dataset.v;
    if (view === 'hello') R.innerHTML = helloHtml();
    else if (open) R.innerHTML = `<section class="panel" aria-label="${X('Percorso guidato', 'Guided path')}">${panelHtml()}</section>`;
    else R.innerHTML = `<div class="pills">${labs('pill lab')}${window.OAVoice ? `<button class="pill vo" data-a="voice" title="${X('Voce e velocità', 'Voice and speed')}" aria-label="${X('Voce e velocità', 'Voice and speed')}">🎙️</button>` : ''}<button class="pill" data-a="open" title="${stages.length ? X('Percorso guidato', 'Guided path') : X('Moduli collegati', 'Related modules')}">🧭 ${!stages.length ? (D.small ? '' : X('Moduli collegati', 'Related modules')) : running ? X('In corso', 'In progress') : pct() >= 100 ? X('Percorso ✓', 'Path ✓') : X('Percorso', 'Path') + ' · ' + pct() + '%'}</button></div>`;
    stripFit(); capFit(); const v = view + open + si + (quiz ? quiz.l.length : ''); R.dataset.v = v;
    if (v === was && R.querySelector('.bd')) R.querySelector('.bd').scrollTop = top;
    drawHome();
  }

  /* azioni */
  function run(p) {
    if (p.ty === 'read') { view = 'read'; return draw(); }
    if (p.ty === 'q') { startQuiz(questions(si)); return draw(); }
    p.fresh = !isDone(p); running = p; open = p.ty === 'act' && innerWidth > 900 && !D.actMin; view = 'stage'; draw();
    try { if (p.ty === 'les') A.play(p.id); else if (p.ty === 'case') A.openCase(p.id); else if (p.a.lab) location.href = labUrl(p.a.lab); else if (p.a.cmd != null) A.cmd(p.a.cmd); } catch (e) { console.error('percorso', e); open = true; draw(); }
  }
  function advance() { running = null; open = true; view = 'stage'; draw(); }
  function openStage(i) { si = clampS(i); P.si = si; save(); running = null; view = 'stage'; open = true; draw(); }
  function act(a) {
    if (a === 'voice') return OAVoice.open();
    if (a === 'open') { open = true; if (!stages.length) view = 'links'; else if (view === 'pill') { const n = nextStage(); if (n < 0) view = 'end'; else return openStage(n); } }
    else if (a === 'min') open = false;
    else if (a === 'start') { P.seen = 1; const n = nextStage(); return openStage(n < 0 ? 0 : n); }
    else if (a === 'free') { P.seen = 1; view = 'pill'; open = false; save(); }
    else if (a === 'map' || a === 'links' || a === 'stage') { view = a; if (a !== 'stage') running = null; }
    else if (a === 'readok') { P.done['R' + si] = 1; save(); return advance(); }
    else if (a === 'ok') { if (running) { P.done[running.k] = 1; save(); } return advance(); }
    else if (a === 'nexts') { const n = nextStage(); if (n < 0) { view = 'end'; } else { const f = stages.findIndex((_, k) => k > si && !stageDone(k)); return openStage(f < 0 ? n : f); } }
    else if (a === 'review') startQuiz(shuffle(P.wrong).slice(0, 12).map(byId), true);
    else if (a === 'qnext') { const q = quiz.l.shift(); if (quiz.a !== q.c) quiz.l.push(q); deal(); }
    else if (a === 'qend') { const rv = quiz.review; if (!rv) P.done['Q' + quiz.si] = 1; quiz = null; save(); if (rv) view = 'map'; else return advance(); }
    draw();
  }
  function answer(j) {
    const q = quiz.l[0]; if (!q || quiz.a != null) return; quiz.a = j;
    if (j === q.c) { if (!quiz.missed[q.id]) { quiz.first++; P.wrong = P.wrong.filter(x => x !== q.id); if (!P.right.includes(q.id)) P.right.push(q.id); } }
    else { quiz.missed[q.id] = 1; if (!P.wrong.includes(q.id)) P.wrong.push(q.id); P.right = P.right.filter(x => x !== q.id); }
    save(); draw();
  }
  function click(e) {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.a) act(b.dataset.a); else if (b.dataset.o) answer(+b.dataset.o);
    else if (b.dataset.s) openStage(+b.dataset.s); else if (b.dataset.p) { const p = stepsOf(si)[+b.dataset.p]; run(p); }
    const f = R.querySelector('.fb+.go,.go'); if (f && b.dataset.o) f.focus({ preventScroll: true });
  }
  R.addEventListener('click', click);

  /* ---------- pagina iniziale dei moduli a schede: il percorso in cima ---------- */
  let hh = null;
  function drawHome() {
    if (!A.homeSlot || !stages.length) return; let slot; try { slot = A.homeSlot(); } catch (e) { return; }
    if (!slot) return;
    if (!hh) { hh = mk(); hh[1].addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.s) openStage(+b.dataset.s); else act(b.dataset.a); }); }
    if (hh[0].previousSibling !== slot) slot.after(hh[0]);
    const n = nextStage(), k = n < 0 ? 0 : n, begun = pct() > 0;
    const html = `<section class="home"><div class="two"><div style="display:grid;gap:10px;align-content:start"><p class="s m">🧭 ${X('Percorso guidato', 'Guided path')} · ${stages.length} ${X('tappe', 'stages')} · ${X('circa', 'about')} ${D.min} min</p><div class="bar"><i style="width:${pct()}%"></i></div>
      ${n < 0 ? `<h2>${D.quiet ? '' : '🎉 '}${X('Percorso completato', 'Path complete')}</h2><div class="row">${others()}</div>` : `<h2>${begun ? X('Continua da qui: ', 'Continue here: ') : X('Comincia da qui: ', 'Start here: ')}${esc(t(stages[k].t))}</h2><p class="m">${rich(t(stages[k].g))}</p><div class="row"><button class="go" data-s="${k}">▶ ${begun ? X('Continua', 'Continue') : X('Inizia il percorso', 'Start the path')}</button>${P.wrong.length ? `<button data-a="review">🔁 ${X('Ripassa gli errori', 'Review mistakes')} (${P.wrong.length})</button>` : ''}</div>`}${before()}</div>
      <div><p class="m s">${X('Alla fine saprai:', 'By the end you will be able to:')}</p>${goals()}</div></div>
      <div class="cards">${stages.map((s, i) => `<button data-s="${i}" class="${i === n ? 'now' : ''}"><b>${stageDone(i) ? '✓' : i + 1 + '.'} ${esc(t(s.t))}</b><br><span class="s m">${rich(t(s.g))}</span></button>`).join('')}</div>
      <p class="s m">${X('Preferisci curiosare? Le lezioni e le schede qui sotto sono sempre aperte.', 'Prefer to browse? The lessons and tabs below are always open.')}</p></section>`;
    if (hh[1].dataset.h !== html) { hh[1].innerHTML = html; hh[1].dataset.h = html; }
  }

  /* ---------- avvio ---------- */
  function boot() {
    document.body.appendChild(host);
    if (!stages.length) { P.seen = 1; save(); }   // la home segna i moduli già aperti
    const hash = location.hash.slice(1), deep = hash && !['it', 'en', 'home'].includes(hash);
    if (stages.length && !P.seen && !deep) {
      if (D.hello) view = 'hello'; else if (D.open && innerWidth > 1100) { P.seen = 1; save(); si = 0; view = 'stage'; open = true; }
    }
    draw();
    if (A.homeSlot) { const m = document.getElementById('main'); if (m) new MutationObserver(() => drawHome()).observe(m, { childList: true }); }
    // il modulo ha registrato la fine di una lezione o di un caso? allora si passa al passo dopo
    setInterval(() => {
      const l = lng(); if (l !== LG) { LG = l; draw(); }
      if (running) { const p = running; if (p.fresh && isDone(p)) advance(); }
    }, 700);
  }
  window.OAGuide = { root: R, state: P, stages, stepsOf, openStage, run, act, answer, questions, stageDone, home: () => hh && hh[1], get view() { return view; }, get quiz() { return quiz; }, get running() { return running; }, get open() { return open; }, get lang() { return LG; }, adapter: A, data: D };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

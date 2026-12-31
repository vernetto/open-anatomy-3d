/* Lezione completa: tutto l'argomento del modulo, a capitoli, con la voce che muove il modello 3D.
   build.py lo aggiunge alle pagine che hanno apps/guide/lecture/<app>.js, subito prima di guide.js (che mette il pulsante 🎓 in alto e nella pagina iniziale).
   Testi: OALecture.add('id', 'titolo it | title en', `# capitolo it | chapter en
   > comandi del modulo (gli stessi delle lezioni brevi; «-» = nessuno)
   testo italiano (una riga)
   testo inglese (una riga)`)
   Percorso breve su un solo tema: OALecture.group('sh', 'La spalla | The shoulder') e poi add(id, titolo, testo, { g: 'sh', goal: 'obiettivo | goal', ask: DOMANDE }).
   DOMANDE, dopo la lezione: «? domanda | question», «+ giusta | right», due o più «- sbagliata | wrong», «= perché | why», «> comandi» (facoltativi, dopo la risposta);
   «! titolo del caso | case title» e la riga dopo «storia | story» aprono un caso: le domande che seguono sono sue.
   APP.chapterEnd(c), facoltativo in un modulo kit: se dà true la lezione si ferma a fine capitolo (domande della figura); OALecture.toggle() la fa ripartire dal capitolo dopo.
   Modulo kit che mostra da sé il testo della lezione (kidney-explained): APP.lectureText() dà true quando il testo è in vista, allora la barra tiene solo i comandi;
   APP.lecturePaint() è chiamata a ogni frase, APP.chapterDone(c) a ogni capitolo ascoltato. OALecture.goTo(l, c, s, play, f) parte dalla frase f del passo s.
   Indirizzo diretto: ?lez=<id del percorso o del gruppo>.
   La voce legge una frase alla volta con ../guide/voice.js; progressi in localStorage «oal-<app>». */
(() => {
  'use strict';
  if (window.OALecture) return;
  const APPK = () => (window.OAG_DATA || {}).app, LIST = [], GRP = [], WPM = 142, two = s => s.split('|').map(x => x.trim());
  const group = (k, t) => GRP.push([k, two(t)]);
  function asks(src) { const o = []; let q = null, cs = null; for (const raw of (src || '').split('\n')) { const s = raw.trim(), v = s.slice(1).trim(); if (!s) continue;
    if (s[0] === '!') cs = { t: two(v), x: null }; else if (s[0] === '?') o.push(q = { q: two(v), o: [], f: null, c: '', cs }); else if (s[0] === '+') q.o.unshift(two(v)); else if (s[0] === '-') q.o.push(two(v)); else if (s[0] === '=') q.f = two(v); else if (s[0] === '>') q.c = v; else cs.x = two(s); } return o; }
  function add(id, title, src, o = {}) {
    const l = { id, t: title.split('|').map(s => s.trim()), ch: [], g: o.g || '', goal: o.goal ? two(o.goal) : null, ask: asks(o.ask) }; let st = null;
    for (const raw of src.split('\n')) { const s = raw.trim(); if (!s) continue;
      if (s[0] === '#') l.ch.push({ t: s.slice(1).split('|').map(x => x.trim()), s: [] });
      else if (s[0] === '>') { st = { c: s.slice(1).trim().replace(/^-$/, ''), x: [] }; l.ch[l.ch.length - 1].s.push(st); }
      else st.x.push(s); }
    l.min = [0, 1].map(i => Math.max(1, Math.round(l.ch.reduce((a, c) => a + c.s.reduce((b, s) => b + (s.x[i] || '').split(/\s+/).length / WPM + .02, 0), 0)))); LIST.push(l);
  }
  let G = null, A = null, LG = 'it';
  const full = () => LIST.some(l => !l.g) ? LIST.filter(l => !l.g) : LIST, kind = l => l.g ? X('Percorso breve', 'Short path') : X('Lezione completa', 'Full lecture');
  const X = (a, b) => LG === 'it' ? a : b, t = x => x[LG === 'it' ? 0 : 1], esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const cut = s => s.match(/[^.!?]+(?:[.!?](?=\d)[^.!?]*)*[.!?]+[»”"]*\s*|[^.!?]+$/g) || [s];
  const key = () => 'oal-' + APPK(), P = { at: {}, done: {}, q: {} };
  const load = () => { try { Object.assign(P, JSON.parse(localStorage.getItem(key()) || '{}')); } catch (e) {} }, save = () => { try { localStorage.setItem(key(), JSON.stringify(P)); } catch (e) {} };
  /* S: lezione, capitolo, passo, frase */
  const S = { on: false, play: false, l: 0, c: 0, s: 0, f: 0, gen: 0, list: false, end: false, q: null };
  const L = () => LIST[S.l], ch = () => L().ch[S.c], st = () => ch().s[S.s], dk = (l, c) => LIST[l].id + '.' + c;
  const chDone = (l, c) => !!P.done[dk(l, c)], pct = l => Math.round(LIST[l].ch.filter((_, c) => chDone(l, c)).length / LIST[l].ch.length * 100);

  /* comandi: ogni famiglia di moduli ha il suo modo di riceverli */
  const kit = () => (G && G.data.adapter) === 'kit';
  function run(c) { if (!c) return true; try {
    if (kit()) { doActions(c); return true; }
    if (window.cateterismo) return cateterismo.esegui(c);
    const o = window.ginocchio || window.piede; if (o) return o.esegui(c); if (window.spallaAnca) { spallaAnca.esegui(c, true); return true; } } catch (e) { console.error('lezione', c, e); } return false; }
  function hush() { try { if (kit()) stopLesson(); else if (window.cateterismo) cateterismo.quiet(); else if (window.spallaAnca) { if (spallaAnca.L.on) document.getElementById('cStop').click(); } else { const x = document.querySelector('#lez:not([hidden])'); if (x && (window.ginocchio || window.piede)) dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })); } } catch (e) {} }

  /* voce */
  let U = null; const synth = () => window.speechSynthesis;
  function stopVoice() { S.gen++; U = null; try { synth().cancel(); } catch (e) {} }
  function speak() {
    const parts = cut(t(st().x)); if (S.f >= parts.length) return next(true);
    const g = ++S.gen, u = U = new SpeechSynthesisUtterance(parts[S.f].trim()); u.lang = LG === 'it' ? 'it-IT' : 'en-GB'; paint();
    u.onend = () => { if (g !== S.gen || !S.play) return; S.f++; if (S.f < parts.length) speak(); else setTimeout(() => { if (g === S.gen && S.play) next(true); }, Math.max(350, 750 / ((window.OAVoice && OAVoice.rate) || 1))); };
    u.onerror = () => { if (g === S.gen && S.play) { S.play = false; paint(); } };   // un'altra voce della pagina ha preso il posto: la lezione aspetta
    synth().speak(u);
  }
  function step(act = true, f = 0) { S.q = null; S.f = f; S.end = false; P.at[L().id] = [S.c, S.s]; P.last = L().id; save(); stopVoice(); if (act) run(st().c); if (S.play) speak(); paint(); }
  function next(auto) {
    if (S.s < ch().s.length - 1) S.s++;
    else { if (auto) { P.done[dk(S.l, S.c)] = 1; save(); if (window.OAGuide) OAGuide.draw && OAGuide.draw(); if (kit() && APP.chapterDone) APP.chapterDone(S.c); if (kit() && APP.chapterEnd && S.c < L().ch.length - 1 && APP.chapterEnd(S.c)) { S.play = false; stopVoice(); return paint(); } } if (S.c < L().ch.length - 1) { S.c++; S.s = 0; } else { S.play = false; S.end = true; P.at[L().id] = [0, 0]; save(); stopVoice(); return paint(); } }
    step();
  }
  function prev() { if (S.end) S.end = false; else if (S.s) S.s--; else if (S.c) { S.c--; S.s = ch().s.length - 1; } step(); }
  /* saltando avanti si rifanno in silenzio i passi del capitolo, perché la scena dipende da quelli prima */
  function goTo(l, c, s = 0, play = true, f = 0) { Object.assign(S, { on: true, l, c, s, play, end: false, list: false }); hush(); stopVoice(); for (let i = 0; i < s; i++) run(ch().s[i].c); step(true, f); }
  function toggle() { if (S.q) return; if (S.end) return goTo(S.l, 0); S.play = !S.play; if (S.play) { hush(); run(st().c); speak(); } else stopVoice(); paint(); }
  function close() { S.on = S.play = S.list = false; S.q = null; stopVoice(); paint(); }
  /* domande e caso di un percorso: una alla volta nella barra, con il modello in vista */
  const mix = n => { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function quiz(l = S.l) { Object.assign(S, { on: true, l, list: false, play: false, end: false }); hush(); stopVoice(); S.q = { i: 0, a: null, ok: 0, ord: mix(L().ask[0].o.length) }; paint(); }
  function answer(k) { const Q = S.q, q = L().ask[Q.i]; if (Q.a != null) return; Q.a = k; if (!k) Q.ok++; run(q.c); paint(); }
  function qnext() { const Q = S.q, n = L().ask.length; if (Q.a == null) return; if (Q.i < n - 1) { Q.i++; Q.a = null; Q.ord = mix(L().ask[Q.i].o.length); } else { Q.fin = 1; P.q[L().id] = Math.max(P.q[L().id] || 0, Q.ok); save(); } paint(); }
  function open(id) { const w = id || P.last, i = Math.max(0, LIST.findIndex(l => l.id === w || l.g === w)); S.q = null; S.l = i; const a = P.at[L().id] || [0, 0]; S.c = Math.min(a[0], L().ch.length - 1); S.s = Math.min(a[1], ch().s.length - 1); Object.assign(S, { on: true, play: false, list: true, end: false }); hush(); stopVoice(); paint(); }

  /* interfaccia */
  const CSS = `:host{all:initial}*{box-sizing:border-box}.r{font:16px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif;color:#eef1ee}
button{font:inherit;color:inherit;background:#22303a;border:1px solid #3a4b57;border-radius:10px;padding:7px 12px;cursor:pointer}button:hover{border-color:#ffd166}button:focus-visible{outline:3px solid #ffd166;outline-offset:2px}
.go{background:#ffd166!important;border-color:#ffd166!important;color:#1a1608!important;font-weight:700}
.bar{position:fixed;left:0;right:0;bottom:0;z-index:2147482990;background:#0f171df5;border-top:1px solid #3a4b57;padding:10px 18px 12px;display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:16px;align-items:center}
.pr{position:absolute;left:0;right:0;top:-4px;height:4px;display:flex;gap:2px}.pr i{flex:var(--n);background:#33434f;position:relative;overflow:hidden}.pr i b{position:absolute;inset:0;width:var(--w);background:#ffd166}
.h{font-size:.8rem;color:#b3c0c8}.x{font-size:1.12rem;line-height:1.45;max-width:78ch}.x span{color:#8fa0ab}.x .on{color:#fff}
.sl .h{font-size:1rem;color:#eef1ee}.b{display:flex;gap:7px;align-items:center}.b .p{min-width:52px;font-size:1.15rem}
.dlg{position:fixed;inset:0;z-index:2147482995;background:#070b0ed0;display:grid;place-items:center;padding:20px}.box{width:min(860px,100%);max-height:calc(100vh - 40px);display:flex;flex-direction:column;background:#141d24;border:1px solid #3a4b57;border-radius:18px;overflow:hidden}
.hd{padding:18px 22px 14px;border-bottom:1px solid #2b3943;display:grid;gap:10px}.hd .t{display:flex;gap:12px;align-items:start}.hd h2{margin:0;font-size:1.4rem;line-height:1.25;flex:1}.row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.m{color:#b3c0c8;font-size:.92rem;margin:0}
.bd{overflow:auto;padding:12px 22px 22px;display:grid;gap:8px}details{border:1px solid #2b3943;border-radius:12px;background:#18232b}details[open]{border-color:#4a5e6b}summary{padding:9px 12px;cursor:pointer;display:flex;gap:10px;align-items:center;list-style:none}summary::-webkit-details-marker{display:none}summary b{flex:1}summary .n{width:1.7em;text-align:center;color:#ffd166}
.tx{padding:2px 14px 12px 46px;display:grid;gap:4px}.tx p{margin:0;padding:5px 8px;border-radius:8px;cursor:pointer;max-width:72ch}.tx p:hover{background:#22303a}.tx p.now{background:#3b3517}.on2{border-color:#ffd166}
.box.big{width:min(1240px,100%);height:calc(100vh - 40px);flex-direction:row}.cl{flex:1;min-width:0;min-height:0;display:flex;flex-direction:column}.nv{flex:0 0 330px;overflow:auto;padding:14px;border-right:1px solid #2b3943;display:flex;flex-direction:column;gap:6px;background:#10181e}.nv h3{margin:12px 4px 2px;font-size:.82rem;color:#ffd166;font-weight:700}.nv h3:first-child{margin-top:0}.nv button{text-align:left;display:grid;gap:1px;padding:7px 10px}.nv button b{font-weight:600;font-size:.95rem;line-height:1.3}.nv .m{font-size:.8rem}.gl{margin:0;font-size:1.02rem}
.bar.qz{grid-template-columns:minmax(0,1fr) auto;align-items:start}.qq{margin:3px 0 8px;font-size:1.12rem;font-weight:600}.qo{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:8px;margin-bottom:8px}.qo button{text-align:left;line-height:1.35;color:#eef1ee}.qo .ok{background:#1d4a33;border-color:#6fd39a}.qo .ko{background:#4d2626;border-color:#e58a8a}.fb{flex:1;max-width:88ch}
@media print{.r{display:none}}`;
  const host = document.createElement('div'); host.id = 'oa-lecture'; const sh = host.attachShadow({ mode: 'open' }); sh.innerHTML = `<style>${CSS}</style><div class="r"></div>`; const R = sh.querySelector('.r');
  const words = (c, i) => c.s.reduce((a, s) => a + (s.x[i] || '').split(/\s+/).length, 0), mins = c => Math.max(1, Math.round(words(c, LG === 'it' ? 0 : 1) / WPM));
  const tick = (l, i) => pct(i) === 100 ? '✓ ' : '', navHtml = () => { const b = (l, i) => `<button data-l="${i}" class="${i === S.l ? 'on2' : ''}" ${i === S.l ? 'aria-current="true"' : ''}><b>${tick(l, i)}${esc(t(l.t))}</b><span class="m">${l.min[LG === 'it' ? 0 : 1]} min${l.ask.length && P.q[l.id] != null ? ` · ${X('domande', 'questions')} ${P.q[l.id]}/${l.ask.length}` : ''}</span></button>`, all = LIST.map((l, i) => [l, i]);
    return `<nav class="nv" aria-label="${X('Lezioni e percorsi', 'Lectures and paths')}"><h3>${X('Lezioni complete', 'Full lectures')}</h3>${all.filter(x => !x[0].g).map(x => b(...x)).join('')}${GRP.map(([k, n]) => `<h3>${esc(t(n))}: ${X('un tema alla volta', 'one topic at a time')}</h3>${all.filter(x => x[0].g === k).map(x => b(...x)).join('')}`).join('')}</nav>`; };
  const listHtml = () => { const l = L(), a = P.at[l.id] || [0, 0], begun = a[0] || a[1];
    return `<div class="dlg" role="dialog" aria-modal="true" aria-label="${kind(l)}"><div class="box ${GRP.length ? 'big' : ''}">${GRP.length ? navHtml() : ''}<div class="cl"><div class="hd"><div class="t"><h2>🎓 ${esc(t(l.t))}</h2><button data-a="x" aria-label="${X('Chiudi', 'Close')}">✕</button></div>
      ${LIST.length > 1 && !GRP.length ? `<div class="row">${LIST.map((q, i) => `<button data-l="${i}" class="${i === S.l ? 'on2' : ''}">${esc(t(q.t))}</button>`).join('')}</div>` : ''}
      ${l.goal ? `<p class="gl">${X('Alla fine saprai', 'By the end you will be able to')} ${esc(t(l.goal))}.</p>` : ''}
      <p class="m">${kind(l)} · ${l.ch.length} ${X('capitoli', 'chapters')} · ${X('circa', 'about')} ${l.min[LG === 'it' ? 0 : 1]} min · ${pct(S.l)}% ${X('ascoltato', 'heard')}. ${X(`La voce spiega e ${G.data.fig ? 'le figure cambiano da sole' : 'il modello si muove da solo'}. Clicca un paragrafo per partire da lì.`, `The voice explains and ${G.data.fig ? 'the pictures change by themselves' : 'the model moves by itself'}. Click a paragraph to start from there.`)}</p>
      <div class="row"><button class="go" data-a="go">▶ ${begun ? X('Continua: ', 'Continue: ') + esc(t(l.ch[S.c].t)) : X('Comincia la lezione', 'Start the lecture')}</button>${begun ? `<button data-a="zero">↺ ${X('Dall\'inizio', 'From the start')}</button>` : ''}<button data-a="voice">🎙️ ${X('Voce', 'Voice')}</button>${l.ask.length ? `<button data-a="quiz">✏️ ${X('Domande e caso', 'Questions and case')} · ${P.q[l.id] != null ? P.q[l.id] + '/' : ''}${l.ask.length}</button>` : ''}</div></div>
      <div class="bd">${l.ch.map((c, i) => `<details ${i === S.c ? 'open' : ''}><summary><span class="n">${chDone(S.l, i) ? '✓' : i + 1}</span><b>${esc(t(c.t))}</b><span class="m">${mins(c)} min</span><button data-c="${i}" aria-label="${X('Ascolta il capitolo', 'Play chapter')} ${i + 1}">▶</button></summary><div class="tx">${c.s.map((s, j) => `<p data-c="${i}" data-s="${j}" class="${i === S.c && j === S.s ? 'now' : ''}">${esc(t(s.x))}</p>`).join('')}</div></details>`).join('')}</div></div></div></div>`; };
  const quizHtml = () => { const l = L(), Q = S.q, q = l.ask[Q.i], n = l.ask.length, end = Q.fin;
    return `<section class="bar qz" aria-label="${X('Domande', 'Questions')}"><div class="pr">${l.ask.map((_, i) => `<i style="--n:1;--w:${end || i < Q.i || i === Q.i && Q.a != null ? 100 : 0}%"><b></b></i>`).join('')}</div>
      <div><div class="h">✏️ ${esc(t(l.t))}${end ? '' : ` · ${Q.i + 1}/${n}${q.cs ? ' · ' + X('Caso: ', 'Case: ') + esc(t(q.cs.t)) : ''}`}</div>
      ${end ? `<p class="qq">${Q.ok}/${n} ${X('giuste', 'right')}. ${Q.ok === n ? X('Sai spiegarlo a un collega.', 'You can explain it to a colleague.') : Q.ok >= n * .7 ? X('Bene. Riascolta solo i punti che hai sbagliato.', 'Good. Listen again only to the points you missed.') : X('Riascolta il percorso, poi riprova: bastano pochi minuti.', 'Listen to the path again, then retry: it takes a few minutes.')}</p><div class="row"><button class="go" data-a="list">☰ ${X('Scegli un altro percorso', 'Choose another path')}</button><button data-a="quiz">↺ ${X('Rifai le domande', 'Repeat the questions')}</button><button data-a="zero">▶ ${X('Riascolta', 'Listen again')}</button></div>`
      : `${q.cs && q === l.ask.find(z => z.cs === q.cs) ? `<p class="m">${esc(t(q.cs.x))}</p>` : ''}<p class="qq">${esc(t(q.q))}</p><div class="qo">${Q.ord.map(k => `<button data-k="${k}" ${Q.a != null ? 'disabled' : ''} class="${Q.a == null ? '' : k === 0 ? 'ok' : k === Q.a ? 'ko' : ''}">${esc(t(q.o[k]))}</button>`).join('')}</div>${Q.a != null ? `<div class="row" role="status"><span class="fb"><b>${Q.a ? X('Non è così.', 'Not quite.') : X('Giusto.', 'Right.')}</b> ${esc(t(q.f))}</span><button class="go" data-a="qnext">${X('Avanti', 'Next')} →</button></div>` : ''}`}</div>
      <button data-a="x" class="qx" aria-label="${X('Chiudi', 'Close')}">✕</button></section>`; };
  /* minuti già ascoltati, stimati dalle parole */
  const heard = () => { const i = LG === 'it' ? 0 : 1, l = L(), n = l.ch.slice(0, S.c).reduce((a, c) => a + words(c, i), 0) + words({ s: ch().s.slice(0, S.s) }, i); return S.end ? l.min[i] : Math.min(l.min[i], Math.round(n / WPM)); };
  const slim = () => kit() && APP.lectureText && APP.lectureText(), rate = () => (window.OAVoice && OAVoice.rate) || 1, RATES = [.75, 1, 1.25, 1.5];
  const barHtml = () => { if (S.q) return quizHtml(); const l = L(), c = ch(), parts = cut(t(st().x)), sl = slim();
    return `<section class="bar ${sl ? 'sl' : ''}" aria-label="${kind(l)}"><div class="pr">${l.ch.map((q, i) => `<i style="--n:${q.s.length};--w:${i < S.c || S.end ? 100 : i > S.c ? 0 : (S.s + (S.f + 1) / parts.length) / q.s.length * 100}%"><b></b></i>`).join('')}</div>
      <div class="b"><button data-a="pc" title="${X('Capitolo prima', 'Previous chapter')}">⏮</button><button data-a="prev" title="${X('Indietro', 'Back')}">◀</button><button class="p go" data-a="play" title="${X('Spazio', 'Space')}" aria-label="${S.play ? X('Pausa', 'Pause') : X('Riprendi', 'Resume')}">${S.end ? '↺' : S.play ? '⏸' : '▶'}</button><button data-a="next" title="${X('Avanti', 'Next')}">▶▶</button><button data-a="nc" title="${X('Capitolo dopo', 'Next chapter')}">⏭</button></div>
      <div aria-live="off"><div class="h">🎓 ${S.c + 1}/${l.ch.length} · ${esc(t(c.t))} · ${sl ? `${heard()} / ${l.min[LG === 'it' ? 0 : 1]} min` : `${S.s + 1}/${c.s.length}`}</div><div class="x">${sl && !S.end ? '' : S.end ? l.ask.length ? `<span class="on">${X('Fine del percorso. Adesso provaci tu.', 'End of the path. Now you try.')}</span> <button class="go" data-a="quiz">✏️ ${X('Domande e caso', 'Questions and case')}</button> <button data-a="list">☰ ${X('Altri percorsi', 'More paths')}</button>` : `<span class="on">${X('Fine della lezione. Adesso prova da solo: esercizi, casi e quiz ti dicono che cosa ripassare.', 'End of the lecture. Now try by yourself: practice, cases and quiz show you what to review.')}</span>` : parts.map((p, i) => `<span class="${i === S.f ? 'on' : ''}">${esc(p)}</span>`).join('')}</div></div>
      <div class="b">${sl ? `<button data-a="rate" title="${X('Velocità della voce', 'Voice speed')}">${String(rate()).replace('.', LG === 'it' ? ',' : '.')}×</button>` : ''}<button data-a="list">☰ ${X('Capitoli e testo', 'Chapters and text')}</button><button data-a="voice" aria-label="${X('Voce', 'Voice')}">🎙️</button><button data-a="x" aria-label="${X('Chiudi la lezione', 'Close the lecture')}">✕</button></div></section>`; };
  const sty = document.createElement('style'); sty.textContent = 'html.oa-lec #cap,html.oa-lec #lez{display:none!important}html.oa-lec body>#main{padding-bottom:var(--oa-lec,0px)}html.oa-lec .jm>*{height:calc(100vh - 92px - var(--oa-lec,0px));min-height:330px}';
  let was = '';
  function paint() { const h = !S.on ? '' : S.list ? listHtml() : barHtml(); if (h !== was) { const o = R.querySelector('.bd'), y = o && o.scrollTop; R.innerHTML = was = h; if (y && R.querySelector('.bd')) R.querySelector('.bd').scrollTop = y; }
    const b = R.querySelector('.bar'), H = document.documentElement; H.classList.toggle('oa-lec', !!b); if (b) { const px = b.offsetHeight + 'px'; if (H.style.getPropertyValue('--oa-lec') !== px) { H.style.setProperty('--oa-lec', px); H.style.setProperty('--oa-cap', px); dispatchEvent(new Event('resize')); } } else if (H.style.getPropertyValue('--oa-lec')) { H.style.removeProperty('--oa-lec'); H.style.setProperty('--oa-cap', '0px'); dispatchEvent(new Event('resize')); } if (kit() && APP.lecturePaint) APP.lecturePaint(); }
  function act(a) { if (a === 'x') close(); else if (a === 'quiz') quiz(); else if (a === 'qnext') qnext(); else if (a === 'go') goTo(S.l, S.c, S.s); else if (a === 'zero') goTo(S.l, 0); else if (a === 'voice') window.OAVoice && OAVoice.open(); else if (a === 'rate') { OAVoice.set({ rate: RATES[(RATES.indexOf(rate()) + 1) % RATES.length] }); paint(); } else if (a === 'play') toggle(); else if (a === 'next') next(); else if (a === 'prev') prev(); else if (a === 'pc') { S.end = false; if (!S.s && S.c) S.c--; S.s = 0; step(); } else if (a === 'nc') { if (S.c < L().ch.length - 1) { S.c++; S.s = 0; step(); } } else if (a === 'list') { S.play = false; stopVoice(); S.list = true; paint(); } }
  R.addEventListener('click', e => { const b = e.target.closest('[data-a],[data-c],[data-l],[data-k]'); if (!b) { if (e.target.classList.contains('dlg')) close(); return; } e.preventDefault(); const d = b.dataset; if (d.a) act(d.a); else if (d.k) answer(+d.k); else if (d.l) { S.l = +d.l; const a = P.at[L().id] || [0, 0]; S.c = a[0]; S.s = a[1]; paint(); } else goTo(S.l, +d.c, +(d.s || 0)); });
  R.addEventListener('click', e => { if (e.target.closest('summary') && !e.target.closest('button')) e.stopPropagation(); }, true);
  addEventListener('keydown', e => { if (!S.on || /INPUT|SELECT|TEXTAREA/.test((e.target.tagName || ''))) return; const inBtn = e.composedPath().some(n => n.tagName === 'BUTTON' || n.tagName === 'SUMMARY'), k = e.key; if (k === 'Escape') close(); else if (S.list || S.q) return; else if (k === ' ' && !inBtn) toggle(); else if (k === 'ArrowRight') next(); else if (k === 'ArrowLeft') prev(); else return; e.preventDefault(); e.stopImmediatePropagation(); }, true);
  function boot(guide) { G = guide; LG = guide.lang; load(); document.head.append(sty); document.body.append(host); addEventListener('pagehide', stopVoice);
    setInterval(() => { if (guide.lang === LG) return; LG = guide.lang; if (!S.on) return; const p = S.play; was = ''; if (S.list || S.end || S.q) return paint(); S.f = 0; stopVoice(); run(st().c); if (p) speak(); paint(); }, 300);
    const lez = new URLSearchParams(location.search).get('lez'); if (lez && LIST.some(l => l.id === lez || l.g === lez)) setTimeout(() => open(lez), 60); }
  window.OALecture = { add, boot, open, close, goTo, next, prev, toggle, run, list: LIST, state: S, cut, group, quiz, paint, groups: GRP, full, pct: () => { const f = full(), n = f.reduce((a, l) => a + l.ch.length, 0); return Math.round(f.reduce((a, l) => a + l.ch.filter((_, c) => P.done[l.id + '.' + c]).length, 0) / n * 100); }, min: () => full().reduce((a, l) => a + l.min[LG === 'it' ? 0 : 1], 0), root: R };
})();

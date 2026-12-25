/* Ossatura comune dei moduli infermieristici di Open Anatomy 3D (stessa copia in apps/nerves, apps/handling, apps/birth, apps/digestion e apps/labs).
   Prima di questo file la pagina definisce: lang, APP = { key, title, icon, tabs:{id:[it,en]}, order:[...], views:{id:{html(),bind()}},
   action(k,v) per le lezioni, intro:[it,en], cards:[[tab,[it,en]]], foot:[it,en] }, e i dati LESSONS, CASES, QUIZ, MANUAL. */
'use strict';
const t = x => Array.isArray(x) ? x[lang === 'it' ? 0 : 1] : x;
const $ = id => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const IT = () => lang === 'it';
const store = { get(k, d) { try { const v = localStorage.getItem(APP.key + '-' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(APP.key + '-' + k, JSON.stringify(v)); } catch (e) {} } };
let toastT = 0;
function toast(s, ms = 3200) { const e = $('toast'); e.textContent = s; e.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('show'), ms); }
const UI = {
  home: ['Inizio', 'Start'], cases: ['Casi', 'Cases'], quiz: ['Quiz', 'Quiz'], manual: ['Manuale', 'Manual'],
  voiceOn: ['🔊 Voce', '🔊 Voice'], voiceOff: ['🔇 Voce', '🔇 Voice'], lesson: ['Lezione', 'Lesson'],
  lessons: ['Lezioni guidate dalla voce', 'Voice-guided lessons'], play: ['▶ Ascolta', '▶ Listen'],
  noVoice: ['Nessuna voce installata: i sottotitoli scorrono a tempo.', 'No voice installed: subtitles run on a timer.']
};
const TABS = ['home', ...APP.order, 'cases', 'quiz', 'manual'];
const tabName = k => t(APP.tabs[k] || UI[k]);
let tab = 'home';

/* ---------- voce e sottotitoli ---------- */
const synth = window.speechSynthesis || null;
let voiceOn = store.get('voice', true), rate = clamp(store.get('rate', 1), 0.6, 1.6);
let queue = [], speaking = false, capTimer = 0, uid = 0;
const langVoices = () => synth ? synth.getVoices().filter(v => (v.lang || '').toLowerCase().startsWith(lang)) : [];
function pickVoice() {
  const vs = langVoices(); if (!vs.length) return null;
  const ch = store.get('voice-' + lang, ''); if (ch) { const v = vs.find(x => x.name === ch); if (v) return v; }
  const pref = IT() ? ['Isabella', 'Elsa', 'Google italiano', 'Alice'] : ['Libby', 'Sonia', 'Google UK English Female', 'Samantha'];
  for (const p of pref) { const v = vs.find(x => x.name.includes(p)); if (v) return v; }
  return vs[0];
}
function caption(s, head) {
  $('capTxt').innerHTML = s ? esc(s).replace(/\*(.+?)\*/g, '<span class="hl">$1</span>') : '';
  $('capT').textContent = head || ''; $('cap').classList.toggle('show', !!s);
}
function say(text, { cb = null, head = '' } = {}) {
  const clean = String(text).replace(/\*/g, ''); caption(text, head); clearTimeout(capTimer);
  if (!synth || !voiceOn || !pickVoice()) { capTimer = setTimeout(() => { if (cb) cb(); else if (!L.on) caption(''); }, Math.max(2600, clean.length * 62) / rate); return; }
  queue = []; uid++; try { synth.cancel(); } catch (e) {} speaking = false; queue.push({ text: clean, cb }); pump();
}
function pump() {
  if (speaking || !queue.length) return;
  const it = queue.shift(); speaking = true; const my = ++uid;
  const u = new SpeechSynthesisUtterance(it.text); const v = pickVoice(); if (v) u.voice = v;
  u.lang = v ? v.lang : (IT() ? 'it-IT' : 'en-GB'); u.rate = rate;
  let fired = false; const end = () => { if (fired || my !== uid) return; fired = true; speaking = false; if (it.cb) it.cb(); else if (!L.on) capTimer = setTimeout(() => caption(''), 1500); pump(); };
  u.onend = end; u.onerror = end; try { synth.speak(u); } catch (e) { end(); }
}
function shutUp() { queue = []; speaking = false; uid++; clearTimeout(capTimer); try { synth && synth.cancel(); } catch (e) {} }

/* ---------- lezioni guidate ---------- */
const L = { on: false, li: 0, si: 0, paused: false, gen: 0 };
function doActions(s) { if (!s) return; for (const a of s.split(';')) { const [k, v] = a.split('='); if (k === 'tab') go(v); else APP.action(k, v); } if (tab !== 'home') render(); }
function startLesson(i) { stopLesson(true); Object.assign(L, { on: true, li: i, si: 0, paused: false }); runStep(); }
function runStep() {
  const les = LESSONS[L.li], st = les.steps[L.si]; if (!st) return finishLesson();
  doActions(st.do); const g = ++L.gen;
  say(t(st.s), { head: `${t(UI.lesson)} ${L.li + 1} · ${t(les.t)} · ${L.si + 1}/${les.steps.length}`,
    cb: () => { if (g !== L.gen || L.paused || !L.on) return; setTimeout(() => { if (g !== L.gen || L.paused || !L.on) return; L.si++; runStep(); }, 700); } });
  $('cPause').textContent = '⏸';
}
function finishLesson() {
  const done = store.get('lessons', []); if (!done.includes(LESSONS[L.li].id)) { done.push(LESSONS[L.li].id); store.set('lessons', done); }
  L.on = false; L.gen++; caption(''); toast(IT() ? '✓ Lezione completata' : '✓ Lesson complete'); if (tab === 'home') render();
}
function stopLesson(silent) { L.on = false; L.gen++; shutUp(); if (!silent) caption(''); }
$('cPrev').onclick = () => { if (!L.on) return; L.si = Math.max(0, L.si - 1); L.paused = false; shutUp(); runStep(); };
$('cNext').onclick = () => { if (!L.on) { shutUp(); caption(''); return; } L.si++; L.paused = false; shutUp(); runStep(); };
$('cPause').onclick = () => { if (!L.on) { shutUp(); caption(''); return; } if (L.paused) { L.paused = false; runStep(); } else { L.paused = true; L.gen++; shutUp(); $('cPause').textContent = '▶'; } };
$('cStop').onclick = () => stopLesson();
const lessonBtn = i => `<button class="pri" onclick="startLesson(${i})">${t(UI.play)} · ${esc(t(LESSONS[i].t))}</button>`;

/* ---------- casi ---------- */
let cs = null;
function renderCases() {
  const done = store.get('cases', {});
  if (!cs) return `<div class="wrap"><h2>${tabName('cases')}</h2><div class="grid g2">${CASES.map((c, i) => `<div class="card"><h3>${t(c.t)} ${done[c.id] != null ? `<span class="pill done">✓ ${done[c.id]}/${c.steps.length}</span>` : ''}</h3><p class="small muted">${t(c.intro)}</p><button class="pri" data-case="${i}">${IT() ? 'Inizia' : 'Start'}</button></div>`).join('')}</div></div>`;
  const c = CASES[cs.i], st = c.steps[cs.s];
  if (!st) { done[c.id] = cs.score; store.set('cases', done);
    return `<div class="wrap"><div class="card"><h2>${t(c.t)}</h2><p>${IT() ? 'Risposte giuste al primo colpo' : 'Right first time'}: <b>${cs.score}/${c.steps.length}</b></p><button class="pri" id="cBack">${IT() ? '← Tutti i casi' : '← All cases'}</button></div></div>`; }
  return `<div class="wrap"><div class="card"><div class="row" style="justify-content:space-between"><h2 style="margin:0">${t(c.t)}</h2><button id="cBack">✕</button></div>
    <p class="muted">${t(c.intro)}</p><div class="prog" style="margin:8px 0 14px"><i style="width:${cs.s / c.steps.length * 100}%"></i></div>
    <h3>${cs.s + 1}. ${t(st.q)}</h3>${st.o.map((o, j) => `<button class="opt ${cs.a != null ? (j === st.c ? 'good' : j === cs.a ? 'bad' : '') : ''}" data-co="${j}">${t(o)}</button>`).join('')}
    ${cs.a != null ? `<div class="fb">${t(st.f)}</div><div class="row" style="margin-top:10px"><button class="pri" id="cNext">${IT() ? 'Avanti →' : 'Next →'}</button>${st.go ? `<button id="cShow">${IT() ? 'Mostramelo' : 'Show me'} →</button>` : ''}</div>` : ''}
    <button style="margin-top:10px" id="cRead">🔊</button></div></div>`;
}
function bindCases() {
  document.querySelectorAll('[data-case]').forEach(b => b.onclick = () => { cs = { i: +b.dataset.case, s: 0, a: null, score: 0 }; render(); say(t(CASES[cs.i].intro)); });
  const back = $('cBack'); if (back) back.onclick = () => { cs = null; shutUp(); caption(''); render(); };
  document.querySelectorAll('[data-co]').forEach(b => b.onclick = () => { if (cs.a != null) return; cs.a = +b.dataset.co; const st = CASES[cs.i].steps[cs.s]; if (cs.a === st.c) cs.score++; render(); say(t(st.f)); });
  const n = $('cNext'); if (n) n.onclick = () => { cs.s++; cs.a = null; render(); const st = CASES[cs.i].steps[cs.s]; if (st) say(t(st.q)); };
  const sh = $('cShow'); if (sh) sh.onclick = () => { const st = CASES[cs.i].steps[cs.s]; const g = st.go.includes('tab=') ? st.go : 'tab=' + APP.order[0] + ';' + st.go; doActions(g); };
  const r = $('cRead'); if (r) r.onclick = () => { const st = CASES[cs.i].steps[cs.s]; say(t(st.q) + ' ' + st.o.map((o, j) => `${j + 1}: ${t(o)}.`).join(' ')); };
}

/* ---------- quiz (tutte le domande, in ordine casuale) ---------- */
let qz = null;
function renderQuiz() {
  const best = store.get('quizBest', null);
  if (!qz) return `<div class="wrap"><div class="card"><h2>${tabName('quiz')}</h2><p>${QUIZ.length} ${IT() ? 'domande in ordine casuale.' : 'questions in random order.'} ${best != null ? `${IT() ? 'Miglior risultato' : 'Best score'}: <b>${best}/${QUIZ.length}</b>` : ''}</p><button class="pri big" id="qStart">${IT() ? 'Inizia il quiz' : 'Start the quiz'}</button></div></div>`;
  if (qz.k >= qz.order.length) { if (!qz.rev) store.set('quizBest', Math.max(best || 0, qz.score));
    return `<div class="wrap"><div class="card"><h2>${IT() ? 'Risultato' : 'Result'}: ${qz.score}/${qz.order.length}</h2>${qz.wrong.length ? `<h3>${IT() ? 'Da rivedere' : 'To review'}</h3><ul>${qz.wrong.map(i => `<li>${t(QUIZ[i].q)} <b>${t(QUIZ[i].o[QUIZ[i].c])}</b>${QUIZ[i].f ? `<br><span class="small muted">${t(QUIZ[i].f)}</span>` : ''}</li>`).join('')}</ul>` : `<p>${IT() ? 'Tutto giusto!' : 'All correct!'}</p>`}${qz.wrong.length ? `<button class="pri" id="qRev">🔁 ${IT() ? 'Rifai solo quelle sbagliate' : 'Retry only the wrong ones'} (${qz.wrong.length})</button> ` : ''}<button id="qStart">${IT() ? 'Ricomincia' : 'Again'}</button></div></div>`; }
  const q = QUIZ[qz.order[qz.k]];
  return `<div class="wrap"><div class="card" style="max-width:760px"><div class="row" style="justify-content:space-between"><span class="muted">${qz.k + 1}/${qz.order.length}</span><span class="pill">${qz.score} ✓</span></div>
    <div class="prog" style="margin:8px 0 12px"><i style="width:${qz.k / qz.order.length * 100}%"></i></div><h3>${t(q.q)}</h3>
    ${q.o.map((o, j) => `<button class="opt ${qz.a != null ? (j === q.c ? 'good' : j === qz.a ? 'bad' : '') : ''}" data-qo="${j}">${t(o)}</button>`).join('')}
    ${qz.a != null && q.f ? `<div class="fb" role="status" style="margin-top:8px"><b>${qz.a === q.c ? (IT() ? 'Giusto.' : 'Right.') : (IT() ? 'Non è così.' : 'Not quite.')}</b> ${t(q.f)}${q.l != null && LESSONS[q.l] ? `<br><button id="qLes" style="margin-top:8px">🎧 ${IT() ? 'Rivedi la lezione' : 'Review the lesson'}: ${t(LESSONS[q.l].t)}</button>` : ''}</div>` : ''}
    ${qz.a != null ? `<button class="pri" id="qNext" style="margin-top:8px">${IT() ? 'Avanti →' : 'Next →'}</button>` : ''}</div></div>`;
}
function bindQuiz() {
  const s = $('qStart'); if (s) s.onclick = () => { qz = { order: QUIZ.map((_, i) => i).sort(() => Math.random() - .5), k: 0, a: null, score: 0, wrong: [] }; render(); };
  document.querySelectorAll('[data-qo]').forEach(b => b.onclick = () => { if (qz.a != null) return; qz.a = +b.dataset.qo; const i = qz.order[qz.k]; if (qz.a === QUIZ[i].c) qz.score++; else qz.wrong.push(i); render(); });
  const rv = $('qRev'); if (rv) rv.onclick = () => { qz = { order: qz.wrong.slice().sort(() => Math.random() - .5), k: 0, a: null, score: 0, wrong: [], rev: true }; render(); };
  const ql = $('qLes'); if (ql) ql.onclick = () => startLesson(QUIZ[qz.order[qz.k]].l);
  const n = $('qNext'); if (n) n.onclick = () => { qz.k++; qz.a = null; render(); };
}

/* ---------- manuale ---------- */
let mi = 0;
function renderManual() {
  const read = store.get('manual', []), ch = MANUAL[mi];
  return `<div class="wrap"><h2>${IT() ? 'Manuale di formazione' : 'Training manual'}</h2>
  <div class="lay" style="grid-template-columns:270px 1fr">
    <div class="card list"><div class="small muted" style="margin-bottom:6px">${read.length}/${MANUAL.length} ${IT() ? 'capitoli letti' : 'chapters read'}</div><div class="prog" style="margin-bottom:10px"><i style="width:${read.length / MANUAL.length * 100}%"></i></div>
      ${MANUAL.map((c, i) => `<button class="${i === mi ? 'on' : ''}" data-mi="${i}">${i + 1}. ${t(c.t)} ${read.includes(c.id) ? '<span class="done">✓</span>' : ''}</button>`).join('')}
      <button onclick="window.print()" style="margin-top:8px">🖨 ${IT() ? 'Stampa il capitolo' : 'Print chapter'}</button></div>
    <div class="card chap"><h2>${mi + 1}. ${t(ch.t)}</h2>${ch.p.map(p => `<p>${t(p)}</p>`).join('')}
      <div class="row" style="margin-top:14px"><button class="pri" id="mRead">🔊 ${IT() ? 'Leggi ad alta voce' : 'Read aloud'}</button>
      <button id="mGo">${IT() ? 'Prova nell\'app' : 'Try it in the app'}: ${tabName(ch.go)} →</button>
      <button id="mDone">${read.includes(ch.id) ? '✓ ' + (IT() ? 'Letto' : 'Read') : (IT() ? 'Segna come letto' : 'Mark as read')}</button>
      ${mi + 1 < MANUAL.length ? `<button id="mNext">${IT() ? 'Capitolo successivo →' : 'Next chapter →'}</button>` : ''}</div>
      <p class="small muted" style="margin-top:16px">${t(APP.foot)}</p></div>
  </div></div>`;
}
function bindManual() {
  document.querySelectorAll('[data-mi]').forEach(b => b.onclick = () => { mi = +b.dataset.mi; shutUp(); caption(''); render(); $('main').scrollTop = 0; });
  const ch = MANUAL[mi], mark = () => { const r = store.get('manual', []); if (!r.includes(ch.id)) { r.push(ch.id); store.set('manual', r); } };
  $('mRead').onclick = () => { const ps = ch.p.map(t); let k = 0; const nx = () => { if (k >= ps.length) { mark(); caption(''); render(); return; } say(ps[k], { head: t(ch.t) + ` · ${k + 1}/${ps.length}`, cb: () => { k++; setTimeout(nx, 400); } }); }; nx(); };
  $('mGo').onclick = () => go(ch.go); $('mDone').onclick = () => { mark(); render(); };
  const n = $('mNext'); if (n) n.onclick = () => { mark(); mi++; shutUp(); caption(''); render(); $('main').scrollTop = 0; };
}

/* ---------- inizio ---------- */
function progress() {
  const l = store.get('lessons', []).length, c = Object.keys(store.get('cases', {})).length, m = store.get('manual', []).length, q = store.get('quizBest', 0) || 0;
  return { l, c, m, q, all: l >= LESSONS.length && c >= CASES.length && m >= MANUAL.length && q >= Math.ceil(QUIZ.length * .8) };
}
function renderHome() {
  const done = store.get('lessons', []), p = progress();
  const item = (lab, v, max) => `<div style="margin:6px 0"><div class="small">${lab} <b style="float:right">${v}/${max}</b></div><div class="prog"><i style="width:${Math.min(100, v / max * 100)}%"></i></div></div>`;
  return `<div class="wrap"><h2 style="font-size:1.8rem">${t(APP.title)}</h2>
  <p class="muted" style="max-width:52em;font-size:1.05rem">${t(APP.intro)}</p>
  <div class="grid" style="grid-template-columns:minmax(0,1.6fr) minmax(260px,1fr)">
    <div class="card"><h3>🎧 ${t(UI.lessons)}</h3><p class="small muted">${IT() ? 'Ogni lezione muove l\'app mentre la voce spiega. Sottotitoli sempre attivi.' : 'Each lesson drives the app while the voice explains. Subtitles always on.'} ${synth && langVoices().length ? '' : t(UI.noVoice)}</p>
      ${LESSONS.map((l, i) => `<button class="opt" data-les="${i}"><b>${i + 1}.</b> ${t(l.t)} <span class="muted small">· ${l.steps.length} ${IT() ? 'passi' : 'steps'}</span> ${done.includes(l.id) ? '<span class="done" style="float:right">✓</span>' : '<span style="float:right">▶</span>'}</button>`).join('')}</div>
    <div class="card"><h3>${IT() ? 'Il tuo percorso' : 'Your progress'}</h3>
      ${item(IT() ? 'Lezioni' : 'Lessons', p.l, LESSONS.length)}${item(IT() ? 'Capitoli del manuale' : 'Manual chapters', p.m, MANUAL.length)}${item(IT() ? 'Casi clinici' : 'Clinical cases', p.c, CASES.length)}${item(IT() ? 'Quiz (miglior risultato)' : 'Quiz (best)', p.q, QUIZ.length)}
      <p class="small muted">${IT() ? 'Attestato: tutte le lezioni, i capitoli e i casi, quiz ≥ 80 %.' : 'Certificate: all lessons, chapters and cases, quiz ≥ 80 %.'}</p>
      <button id="cert" ${p.all ? 'class="pri"' : 'disabled style="opacity:.5"'}>🎓 ${IT() ? 'Attestato di completamento' : 'Certificate of completion'}</button></div>
  </div>
  <div class="grid g3" style="margin-top:14px">${APP.cards.map(([k, d]) => `<button class="card" data-go="${k}" style="text-align:left"><b>${tabName(k)} →</b><br><span class="small muted">${t(d)}</span></button>`).join('')}</div>
  <p class="small muted" style="margin-top:18px">${t(APP.foot)}</p></div>`;
}
function bindHome() {
  document.querySelectorAll('[data-les]').forEach(b => b.onclick = () => startLesson(+b.dataset.les));
  document.querySelectorAll('[data-go]').forEach(b => b.onclick = () => go(b.dataset.go));
  const c = $('cert'); if (c && progress().all) c.onclick = () => {
    const name = prompt(IT() ? 'Nome e cognome per l\'attestato:' : 'Full name for the certificate:'); if (!name) return;
    const w = window.open('', '_blank'); if (!w) return;
    w.document.write(`<!doctype html><meta charset="utf-8"><title>${esc(t(APP.title))}</title><body style="font-family:Georgia,serif;text-align:center;padding:60px;border:12px double #b33;margin:30px"><h1>${IT() ? 'Attestato di completamento' : 'Certificate of completion'}</h1><p style="font-size:1.2rem">${IT() ? 'Si attesta che' : 'This certifies that'}</p><h2>${esc(name)}</h2><p style="font-size:1.2rem">${IT() ? 'ha completato il percorso interattivo' : 'has completed the interactive course'}<br><b>${esc(t(APP.title))}</b></p><p>Quiz: ${progress().q}/${QUIZ.length} · ${new Date().toLocaleDateString(lang)}</p><p style="color:#777;font-size:.9rem">Open Anatomy 3D</p><script>print()<\/script></body>`);
  };
}

/* ---------- impostazioni voce ---------- */
function drawSet() {
  const vs = langVoices(), cur = pickVoice();
  $('set').innerHTML = `<h3>${IT() ? 'Voce' : 'Voice'}</h3>${vs.length ? `<select id="vSel" style="width:100%">${vs.map(v => `<option ${cur && v.name === cur.name ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}</select>` : `<p class="small muted">${t(UI.noVoice)}</p>`}
    <label class="small" style="display:block;margin-top:10px">${IT() ? 'Velocità' : 'Speed'}: <b id="rv">${rate.toFixed(1)}</b></label><input type="range" id="rSel" min="0.6" max="1.6" step="0.1" value="${rate}" style="width:100%">
    <div class="row" style="margin-top:10px"><button id="vTest">▶ ${IT() ? 'Prova' : 'Test'}</button><button id="vReset">${IT() ? 'Azzera progressi' : 'Reset progress'}</button><button id="vClose">✕</button></div>`;
  const s = $('vSel'); if (s) s.onchange = () => store.set('voice-' + lang, s.value);
  $('rSel').oninput = e => { rate = +e.target.value; store.set('rate', rate); $('rv').textContent = rate.toFixed(1); };
  $('vTest').onclick = () => say(IT() ? 'Ciao, sono la tua tutor.' : 'Hi, I am your tutor.');
  $('vReset').onclick = () => { if (confirm(IT() ? 'Azzerare tutti i progressi?' : 'Reset all progress?')) { ['lessons', 'cases', 'manual', 'quizBest'].forEach(k => localStorage.removeItem(APP.key + '-' + k)); render(); } };
  $('vClose').onclick = () => $('set').classList.remove('open');
}
$('bSet').onclick = () => { $('set').classList.toggle('open'); if ($('set').classList.contains('open')) drawSet(); };
if (synth) synth.onvoiceschanged = () => { if ($('set').classList.contains('open')) drawSet(); };

/* ---------- navigazione ---------- */
const BASEVIEWS = ({ home: { html: renderHome, bind: bindHome }, cases: { html: renderCases, bind: bindCases }, quiz: { html: renderQuiz, bind: bindQuiz }, manual: { html: renderManual, bind: bindManual } });
function go(k) { if (!TABS.includes(k)) k = 'home'; if (k !== tab) { $('main').scrollTop = 0; APP.leave && APP.leave(tab); } tab = k; if (history.replaceState) history.replaceState(null, '', '#' + k); render(); }
function render() {
  document.documentElement.lang = lang; document.title = t(APP.title);
  $('ttl').textContent = APP.icon + ' ' + t(APP.title);
  $('tabs').innerHTML = TABS.map(k => `<button class="${k === tab ? 'on' : ''}" data-tab="${k}">${tabName(k)}</button>`).join('');
  $('tabs').querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { if (L.on) stopLesson(); go(b.dataset.tab); });
  $('bLang').textContent = IT() ? '🇬🇧 English' : '🇮🇹 Italiano';
  $('bVoice').textContent = t(voiceOn ? UI.voiceOn : UI.voiceOff);
  const v = APP.views[tab] || BASEVIEWS[tab]; $('main').innerHTML = v.html(); v.bind && v.bind();
}
$('bLang').onclick = () => { lang = IT() ? 'en' : 'it'; try { localStorage.setItem(APP.key + '-lang', lang); } catch (e) {} stopLesson(); render(); };
$('bVoice').onclick = () => { voiceOn = !voiceOn; store.set('voice', voiceOn); if (!voiceOn) { try { synth && synth.cancel(); } catch (e) {} } render(); };
function startApp() { tab = TABS.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'home'; render(); }

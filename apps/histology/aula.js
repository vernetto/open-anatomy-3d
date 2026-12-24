/* Lezioni narrate: lettore con camera sulle foto, tappe di ogni parte, Corso in sequenza, collezione, vetrino misterioso.
   Era il modulo «Istologia in aula» (/histology-class/, che ora rimanda qui). Indirizzi: #/corso, #/w/lezione/parte (in sequenza),
   #/l/lezione/tappa/parte (c curiosità, p lezione, t spiegalo tu, q verifica), #/album, #/a/foto, #/mystery.
   Si carica dopo kit.js e prima di percorso.js; i progressi restano sotto le vecchie chiavi hclass-*. */
'use strict';
const cst = { get(k, d) { try { const v = localStorage.getItem('hclass-' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('hclass-' + k, JSON.stringify(v)); } catch (e) {} } };
const rich = s => esc(s).replace(/\*(.+?)\*/g, '<b>$1</b>'), plain = s => String(s).replace(/\*/g, '');
const lecOf = id => LECT.find(l => l.id === id), roomOfLec = id => ROOMS.find(r => r.lec.includes(id));
const fmtRate = r => (Math.round(r * 100) / 100).toString().replace('.', IT() ? ',' : '.') + '×';
let vGen = 0, vTimer = 0;
const CUI = { part: ['Parte', 'Part'], of: ['di', 'of'], next: ['Avanti →', 'Next →'], tf: [['Vero', 'True'], ['Falso', 'False']], pinQ: ['Che cosa indica il cerchio giallo?', 'What does the yellow circle mark?'], idQ: ['Che cosa mostra questa immagine?', 'What does this image show?'], rewatch: ['Rivedi il passaggio', 'Rewatch that passage'], photo: ['Foto', 'Photo'] };
const P_ = { res: cst.get('res', {}), seen: cst.get('seen', {}) }, X_ = { guess: cst.get('guess', {}), taught: cst.get('taught', {}), notes: cst.get('notes', {}), found: cst.get('found', 0), myst: cst.get('myst', 0) };
const saveP = () => Object.keys(P_).forEach(k => cst.set(k, P_[k])), saveX = () => Object.keys(X_).forEach(k => cst.set(k, X_[k]));

/* ================= indirizzi ================= */
let PL = null, onKey = null, onSize = null;
const leaveClass = () => { stopVoice(); clearInterval(nextT); PL = null; onKey = null; onSize = null; };
const baseGo = go;
go = function (k) { if (k === 'class') k = '#/corso'; if (k[0] !== '#') return baseGo(k); if (location.hash === k) enterClass(); else location.hash = k; };
function enterClass() { if (L.on) stopLesson(); if (tab !== 'class') { APP.leave(tab); tab = 'class'; } render(); }
window.addEventListener('hashchange', () => { const h = location.hash; if (h.startsWith('#/')) enterClass(); else if (TABS.includes(h.slice(1)) && h.slice(1) !== tab) baseGo(h.slice(1)); });
window.addEventListener('resize', () => { if (tab !== 'class') return; if (PL && PL.find) placeCam($('stage'), PL.find.k, .5, .5, 1); else if (PL) showBeat(PL.i, true); else if (onSize) onSize(); });
document.addEventListener('keydown', e => { if (tab !== 'class' || !onKey || e.ctrlKey || e.metaKey || e.altKey || (e.target.closest && e.target.closest('#set,textarea,#top'))) return; onKey(e); });
function route() {
  leaveClass(); endParty(); $('main').scrollTop = 0;
  const p = location.hash.slice(2).split('/'), l = lecOf(p[1]);
  if (p[0] === 'w' && l) return viewPlayer(l, clampPart(l, p[2]), +p[3] || 0, true);
  if (p[0] === 'l' && l) { const pi = clampPart(l, p[3]), f = { c: viewCurious, t: viewTeach, q: viewCheck }[p[2]]; if (f) return f(l, pi); if (p[2] === 'p') return viewPlayer(l, pi, +p[4] || 0);
    return openRoom(roomOfLec(l.id).id, p[2] === 'final' ? 'q' : 'l'); }
  if (p[0] === 'album') return viewAlbum(); if (p[0] === 'a') return viewSlide(p[1]); if (p[0] === 'mystery') return viewMystery();
  viewCourse();
}
APP.views.class = { html: () => '', bind: route };

/* ================= Corso: una lezione dopo l'altra, solo guardare e ascoltare ================= */
const FLAT = LECT.flatMap(l => l.parts.map((_, pi) => ({ l, pi })));
const partSec = (l, pi) => flatten(l.parts[pi]).reduce((a, b) => a + t(b.txt).length * .062 + 1, 0);
const mins = s => Math.max(1, Math.round(s / 60 / rate));
const partSeen = (l, pi) => !!P_.seen[keyOf(l, pi)] || partOK(l, pi);
const cPos = () => { const c = cst.get('cpos', null), i = c ? FLAT.findIndex(x => x.l.id === c[0] && x.pi === c[1]) : -1; return i >= 0 ? i : 0; };
const wHash = i => `#/w/${FLAT[i].l.id}/${FLAT[i].pi + 1}`;
/* guardata tutta la lezione di una stanza: vale anche per i progressi e l'attestato */
function syncLessons() { const d = store.get('lessons', []); let ch = 0; ROOMS.forEach(r => { if (r.lec.length && r.lec.every(id => lecOf(id).parts.every((_, pi) => partSeen(lecOf(id), pi)))) r.les.forEach(i => { if (!d.includes(LESSONS[i].id)) { d.push(LESSONS[i].id); ch = 1; } }); }); if (ch) store.set('lessons', d); }
function viewCourse() {
  const i = cPos(), n = FLAT.filter(x => partSeen(x.l, x.pi)).length, fresh = !cst.get('cpos', null) && !n, all = n === FLAT.length, x = FLAT[all ? 0 : i], tot = FLAT.reduce((a, y) => a + partSec(y.l, y.pi), 0);
  $('main').innerHTML = `<div class="wrap course"><section class="hero" style="background-image:url('${IMG(firstImg(x.l))}')"><div><h2>🎬 ${IT() ? 'Il corso, una lezione dopo l\'altra' : 'The course, one lesson after another'}</h2>
    <p>${IT() ? `${LECT.length} lezioni in ordine preciso, dal vetrino agli organi. Premi una volta sola: una lezione segue l'altra, senza domande né interruzioni. Circa ${mins(tot)} minuti in tutto.` : `${LECT.length} lessons in a set order, from the slide to the organs. Press once: one lesson follows another, with no questions or interruptions. About ${mins(tot)} minutes in all.`}</p>
    <button class="pri big" id="wGo">▶ ${fresh ? (IT() ? 'Comincia dalla lezione 1' : 'Start from lesson 1') : all ? (IT() ? 'Riguarda dall\'inizio' : 'Watch again from the start') : `${IT() ? 'Riprendi: lezione' : 'Resume: lesson'} ${LECT.indexOf(x.l) + 1}, ${IT() ? 'parte' : 'part'} ${x.pi + 1}`}</button></div></section>
    <div class="prog" style="margin:16px 0 4px"><i style="width:${n / FLAT.length * 100}%"></i></div><p class="small muted">${n}/${FLAT.length} ${IT() ? 'parti viste' : 'parts watched'}</p>
    ${CHAPTERS.map((c, ci) => `<h3 class="sec">${ci + 1}. ${esc(t(c.n))}</h3><p class="muted small">${esc(t(c.d))}</p><ol class="crs" start="${LECT.indexOf(lecOf(c.l[0])) + 1}">${c.l.map(lecOf).map(l => { const done = l.parts.every((_, pi) => partSeen(l, pi)), here = l === x.l && !all;
      return `<li class="card ${here ? 'here' : ''}"><img src="${TH(firstImg(l))}" alt="" loading="lazy"><div><b>${LECT.indexOf(l) + 1}. ${esc(t(l.t))} ${done ? '<span class="done">✓</span>' : ''}</b> <span class="muted small">· ${mins(l.parts.reduce((a, _, pi) => a + partSec(l, pi), 0))} min</span><div class="chips">${l.parts.map((p, pi) => `<a class="btn small ${partSeen(l, pi) ? 'ok' : ''}" href="#/w/${l.id}/${pi + 1}">${partSeen(l, pi) ? '✓' : '▶'} ${esc(t(p.t))}</a>`).join('')}</div></div></li>`; }).join('')}</ol>`).join('')}
    <div class="card" style="margin-top:22px"><b>${IT() ? 'Vuoi anche metterti alla prova?' : 'Want to test yourself too?'}</b><p class="small muted">${IT() ? 'Le stesse lezioni sono nelle stanze del corpo, con curiosità, strutture da trovare, spiegazioni con parole tue e verifiche. Quello che hai già visto qui conta anche lì.' : 'The same lessons are in the rooms of the body, with curious questions, structures to find, explanations in your own words and checks. What you have watched here counts there too.'}</p><button data-go="home">${IT() ? 'Vai alle stanze' : 'Go to the rooms'} →</button></div></div>`;
  $('wGo').onclick = () => go(wHash(all ? 0 : i)); document.querySelector('.course [data-go]').onclick = () => go('home');
}
const firstImg = l => { for (const p of l.parts) for (const s of p.scenes) if (s.k) return s.k; return 'ep_cub'; };
const runHead = (l, pi) => `<div class="mhead"><button onclick="go('#/corso')">← ${tabName('class')}</button><b style="flex:1">${l.ic} ${IT() ? 'Lezione' : 'Lesson'} ${LECT.indexOf(l) + 1}/${LECT.length}: ${esc(t(l.t))}</b><span class="small muted">${t(CUI.part)} ${pi + 1}/${l.parts.length}</span></div>`;
/* fine di una parte: la prossima parte da sola dopo qualche secondo */
let nextT = 0; const NEXT_S = 5;
function upNext() {
  const my = PL, i = FLAT.findIndex(x => x.l === my.l && x.pi === my.pi), nx = FLAT[i + 1], st = $('stage'); if (!st) return; clearInterval(nextT); PL.playing = false; updCtrl();
  if (!nx) { cst.set('cpos', [FLAT[0].l.id, 0]); party(); st.insertAdjacentHTML('beforeend', `<div class="upn"><div class="huge">🎓</div><h3>${IT() ? 'Hai visto tutto il corso' : 'You have watched the whole course'}</h3><p>${IT() ? 'Dal primo vetrino agli organi. Le stanze ti aspettano per fissare ciò che hai visto.' : 'From the first slide to the organs. The rooms are waiting to make it stick.'}</p><button class="pri big" id="uGo">${IT() ? 'Vai alle stanze' : 'Go to the rooms'} →</button></div>`); $('uGo').onclick = () => go('home'); return; }
  cst.set('cpos', [nx.l.id, nx.pi]); const newL = nx.l !== my.l; let n = NEXT_S;
  st.insertAdjacentHTML('beforeend', `<div class="upn" aria-live="polite"><div class="small">${newL ? `${IT() ? 'Prossima lezione' : 'Next lesson'} · ${LECT.indexOf(nx.l) + 1}/${LECT.length}` : (IT() ? 'Tra poco' : 'Up next')} · <span id="uN">${n}</span></div><h3>${nx.l.ic} ${esc(t(newL ? nx.l.t : nx.l.parts[nx.pi].t))}</h3>${newL ? `<p>${esc(t(nx.l.parts[nx.pi].t))}</p>` : ''}<div class="row" style="justify-content:center"><button class="pri big" id="uGo">▶ ${IT() ? 'Vai subito' : 'Go now'}</button><button class="big" id="uStop">${IT() ? 'Mi fermo qui' : 'Stop here'}</button></div></div>`);
  const goNext = () => { clearInterval(nextT); if (PL === my) go(wHash(i + 1)); };
  $('uGo').onclick = goNext; $('uStop').onclick = () => { clearInterval(nextT); go('#/corso'); };
  nextT = setInterval(() => { if (PL !== my) return clearInterval(nextT); n--; if ($('uN')) $('uN').textContent = n; if (n <= 0) goNext(); }, 1000);
}

/* ================= voce, frase per frase ================= */
const sentences = s => (String(s).replace(/\s+/g, ' ').trim().match(/[^.!?…]+(?:[.!?…]+(?=\s|$)|$)/g) || [s]).map(x => x.trim()).filter(Boolean);
/* legge un testo frase per frase (Chrome tronca le frasi lunghe); senza voce avanza a tempo */
function speak(text, onDone) {
  if (!L.on) { shutUp(); caption(''); } stopVoice(); const g = ++vGen, list = sentences(plain(text)), v = voiceOn ? pickVoice() : null; let i = 0;
  const step = () => {
    if (g !== vGen) return;
    if (i >= list.length) { onDone && onDone(); return; }
    const s = list[i];
    if (!v) { vTimer = setTimeout(() => { i++; step(); }, Math.max(1500, s.length * 62) / rate); return; }
    const u = new SpeechSynthesisUtterance(s); u.voice = v; u.lang = v.lang; u.rate = rate;
    let fired = false; const end = () => { if (fired || g !== vGen) return; fired = true; clearTimeout(guard); i++; setTimeout(step, 90); };
    const guard = setTimeout(end, 5000 + s.length * 150 / rate);
    u.onend = end; u.onerror = end;
    try { synth.speak(u); } catch (e) { end(); }
  };
  step();
}
function stopVoice() { vGen++; clearTimeout(vTimer); try { synth && synth.cancel(); } catch (e) {} }

/* ================= camera sulle foto ================= */
function camHTML(k, cls) {
  return `<div class="cam ${cls || ''}" data-k="${k}"><img src="${IMG(k)}" alt=""><div class="pinl"></div></div>`;
}
/* dispone la foto nel riquadro e zooma su (px,py) con fattore z; z=1 → foto intera */
function placeCam(stage, k, px, py, z) {
  const cam = stage.querySelector('.cam'); if (!cam) return;
  const cr = CREDITS[k] || { w: 1280, h: 960 }, SW = stage.clientWidth, SH = stage.clientHeight;
  const s0 = Math.min(SW / cr.w, SH / cr.h), cw = cr.w * s0, ch = cr.h * s0;
  cam.style.width = cw + 'px'; cam.style.height = ch + 'px';
  let X = (SW - cw) / 2, Y = (SH - ch) / 2;
  if (z > 1) {
    X = SW / 2 - px * cw * z; Y = SH / 2 - py * ch * z;
    X = cw * z > SW ? Math.min(0, Math.max(SW - cw * z, X)) : (SW - cw * z) / 2;
    Y = ch * z > SH ? Math.min(0, Math.max(SH - ch * z, Y)) : (SH - ch * z) / 2;
  }
  cam.style.transform = `translate(${X}px,${Y}px) scale(${z})`; cam.style.setProperty('--inv', 1 / z);
}
function setPins(stage, k, which, withTag) {
  const l = stage.querySelector('.pinl'); if (!l) return [];
  const ps = (PINS[k] || []).filter(p => which === '*' || p[0] === which);
  l.innerHTML = ps.map(p => `<div class="mk" style="left:${p[1] * 100}%;top:${p[2] * 100}%"><div class="ring"></div>${withTag ? `<div class="tag">${esc(pinName(k, p[0]))}</div>` : ''}</div>`).join('');
  return ps;
}


const clampPart = (l, v) => Math.min(l.parts.length - 1, Math.max(0, (+v || 1) - 1));


/* ================= lettore ================= */
function flatten(p) { const out = []; p.scenes.forEach((s, si) => s.b.forEach((b, bi) => out.push({ s, si, bi, txt: [b[0], b[1]], pin: b[2] }))); return out; }
function viewPlayer(l, pi, start, run) {
  const p = l.parts[pi], beats = flatten(p);
  PL = { l, pi, beats, i: Math.min(start, beats.length - 1), playing: false, k: null, finds: run ? [] : findsOf(l, pi), fdone: {}, find: null, run };
  if (run) cst.set('cpos', [l.id, pi]);
  $('main').innerHTML = `<div class="wrap">${run ? runHead(l, pi) : partHead(l, pi, 'p')}
  <div class="player"><div><div class="stage" id="stage"><div id="stageIn"></div><div class="third" id="third">${t(CUI.part)} ${pi + 1} · ${esc(t(p.t))}</div><div class="subs" id="subs"></div></div>
    <div class="ctrl"><button id="bPrev" title="←">⏮</button><button id="bPlay" class="pri" style="min-width:52px" title="${IT() ? 'spazio' : 'space'}">▶</button><button id="bNext" title="→">⏭</button>
      <div class="bar" id="bar">${beats.map(() => '<span></span>').join('')}</div><span class="small muted" id="cnt"></span>
      <button id="bRate" onclick="openVset()" title="${IT() ? 'voce e velocità' : 'voice and speed'}">🎙️ ${fmtRate(rate)}</button>
      <button id="bCC" title="CC">CC</button><button id="bFind" ${run ? 'hidden' : ''} title="${IT() ? 'Pausa «trova tu» durante la lezione' : 'Pause to find structures during the lecture'}">👆 ${IT() ? 'Trova tu' : 'Find it'}</button></div>
    <div class="cred" id="cred"></div></div>
  <div class="side"><div class="card trans" id="trans"></div></div></div></div>`;
  $('trans').innerHTML = p.scenes.map((s, si) => `<h4>${s.card ? (IT() ? 'Lavagna' : 'Board') : esc(t(SL[s.k] ? SL[s.k].n : s.k))}</h4>` +
    beats.map((b, i) => b.si === si ? `<p data-i="${i}">${rich(t(b.txt))}</p>` : '').join('')).join('');
  $('trans').onclick = e => { const x = e.target.closest('p[data-i]'); if (x) { PL.playing = true; playBeat(+x.dataset.i); } };
  $('bar').onclick = e => { const r = $('bar').getBoundingClientRect(); PL.playing = true; playBeat(Math.floor((e.clientX - r.left) / r.width * beats.length)); };
  $('bPlay').onclick = togglePlay; $('bPrev').onclick = () => { PL.playing = true; playBeat(Math.max(0, PL.i - 1)); }; $('bNext').onclick = () => { PL.playing = true; playBeat(Math.min(beats.length - 1, PL.i + 1)); };
  let cc = cst.get('cc', true); const setCC = () => { $('subs').style.opacity = cc ? 1 : 0; $('bCC').classList.toggle('pri', cc); }; setCC();
  $('bCC').onclick = () => { cc = !cc; cst.set('cc', cc); setCC(); };
  const setF = () => { $('bFind').classList.toggle('pri', findOn); $('bFind').setAttribute('aria-pressed', findOn); }; setF();
  $('bFind').onclick = () => { findOn = !findOn; cst.set('find', findOn); setF(); };
  onKey = e => { if (PL && PL.find && e.key === ' ') return; if (e.key === ' ') { e.preventDefault(); togglePlay(); } else if (e.key === 'ArrowRight') $('bNext').click(); else if (e.key === 'ArrowLeft') $('bPrev').click(); };
  setTimeout(() => $('third') && $('third').classList.add('hide'), 4500);
  showBeat(PL.i);
  PL.playing = true; playBeat(PL.i);
}
function togglePlay() { if (!PL) return; if (PL.find) { const n = PL.find.next; endFind(); PL.playing = true; return n(); } if (PL.playing) { PL.playing = false; stopVoice(); updCtrl(); } else { PL.playing = true; playBeat(PL.i); } }
function updCtrl() { if (!PL) return; $('bPlay').textContent = PL.playing ? '⏸' : '▶'; $('cnt').textContent = `${PL.i + 1}/${PL.beats.length}`; }
function showBeat(i, resize) {
  const b = PL.beats[i], stage = $('stage'), inner = $('stageIn'); if (!stage) return;
  if (b.s.card) {
    if (PL.k !== '@' + b.si || resize) { inner.innerHTML = `<div class="board"><h3>${esc(t(PL.l.parts[PL.pi].t))}</h3><ul>${b.s.card.map(x => `<li>${rich(t(x))}</li>`).join('')}</ul></div>`; PL.k = '@' + b.si; }
    const nb = b.s.b.length, on = Math.ceil((b.bi + 1) / nb * b.s.card.length);
    inner.querySelectorAll('li').forEach((li, j) => li.classList.toggle('on', j < on));
    $('cred').textContent = '';
  } else {
    const fresh = PL.k !== b.s.k;
    if (fresh) { inner.innerHTML = camHTML(b.s.k); PL.k = b.s.k; }
    const ps = b.pin ? setPins(stage, b.s.k, b.pin, true) : setPins(stage, b.s.k, '-', false);
    const cam = stage.querySelector('.cam');
    if (fresh) { cam.style.transition = 'none'; placeCam(stage, b.s.k, .5, .5, 1); void cam.offsetWidth; cam.style.transition = ''; }
    if (b.pin && b.pin !== '*' && ps.length) { const x = ps.reduce((a, q) => a + q[1], 0) / ps.length, y = ps.reduce((a, q) => a + q[2], 0) / ps.length; placeCam(stage, b.s.k, x, y, ps.length > 1 ? 1.6 : 2); }
    else placeCam(stage, b.s.k, .5, .5, 1);
    if (resize) { cam.style.transition = 'none'; void cam.offsetWidth; cam.style.transition = ''; }
    const c = CREDITS[b.s.k]; $('cred').innerHTML = c ? `${t(CUI.photo)}: <a href="${esc(c.u)}" target="_blank" rel="noopener">${esc(c.t)}</a> · ${esc(c.a)} · ${esc(c.l)}` : '';
  }
  $('subs').innerHTML = rich(t(b.txt));
  [...$('bar').children].forEach((x, j) => { x.className = j < i ? 'done' : j === i ? 'cur' : ''; });
  $('trans').querySelectorAll('p').forEach(x => x.classList.toggle('cur', +x.dataset.i === i));
  const cur = $('trans').querySelector('p.cur'); if (cur && !resize) { const tr = $('trans'); tr.scrollTop = cur.offsetTop - tr.clientHeight / 3; }
  updCtrl();
}
function playBeat(i) {
  if (!PL) return; clearInterval(nextT); document.querySelectorAll('.upn').forEach(x => x.remove()); endFind(); PL.i = i; showBeat(i); const my = PL;
  if (!PL.playing) { stopVoice(); return; }
  speak(t(PL.beats[i].txt), () => {
    if (PL !== my || !PL.playing) return;
    const cur = PL.beats[i], nxb = PL.beats[i + 1], last = !nxb;
    const next = () => { if (PL !== my) return; if (!last) return playBeat(i + 1); if (my.run) return upNext(); go(`#/l/${my.l.id}/t/${my.pi + 1}`); };
    if (last) { P_.seen[my.l.id + '-' + my.pi] = 1; saveP(); syncLessons(); }
    const f = findOn && (last || nxb.si !== cur.si) && !my.fdone[cur.si] && my.finds.find(x => x.si === cur.si);
    vTimer = setTimeout(() => { if (PL !== my || !PL.playing) return; if (!f) return next(); my.fdone[cur.si] = 1; f.next = next; openFind(f, next); }, last ? 900 : 450);
  });
}

/* ================= domande ================= */
/* spec serializzabili (servono anche al ripasso): m = scelta multipla, t = vero/falso, pin = struttura indicata, id = che cosa mostra la foto */
function partSpecs(l, pi) {
  const p = l.parts[pi], out = p.qs.map((q, qi) => Object.assign({ id: `${l.id}-${pi}-${qi}`, ty: q.o ? 'm' : 't', lid: l.id, pi }, q));
  const pinned = [], ks = [];
  p.scenes.forEach(s => { if (!s.k) return; if (!ks.includes(s.k)) ks.push(s.k); s.b.forEach(b => { if (b[2] && b[2] !== '*' && !pinned.some(x => x.k === s.k && x.lbl === b[2])) pinned.push({ k: s.k, lbl: b[2] }); }); });
  shuffle(pinned).slice(0, 2).forEach(x => out.push({ id: `${l.id}-${pi}-pin-${x.k}-${x.lbl}`, ty: 'pin', k: x.k, lbl: x.lbl, lid: l.id, pi }));
  const ki = shuffle(ks)[0]; if (ki && SL[ki]) out.push({ id: `${l.id}-${pi}-id-${ki}`, ty: 'id', k: ki, lid: l.id, pi });
  return out;
}
/* tre distrattori di lunghezza simile alla risposta giusta */
function pickDistr(correct, pool) {
  const c = t(correct), seen = new Set([c.toLowerCase()]), cand = [];
  for (const x of pool) { const s = t(x); if (!s || seen.has(s.toLowerCase())) continue; seen.add(s.toLowerCase()); cand.push(x); }
  cand.sort((a, b) => Math.abs(t(a).length - c.length) - Math.abs(t(b).length - c.length));
  return shuffle(cand.slice(0, 6)).slice(0, 3);
}
function buildQ(sp) {
  if (sp.ty === 'm') return { q: sp.q, opts: shuffle(sp.o.map((o, i) => ({ t: o, ok: i === 0 }))), f: sp.f };
  if (sp.ty === 't') return { q: sp.q, opts: CUI.tf.map((o, i) => ({ t: o, ok: (i === 0) === sp.a })), f: sp.f };
  if (sp.ty === 'pin') {
    const right = [pinName(sp.k, sp.lbl), pinName(sp.k, sp.lbl)];
    const rightPair = (typeof LBLX !== 'undefined' && LBLX[sp.k + '.' + sp.lbl]) || LBL[sp.lbl] || right;
    const g = SL[sp.k] ? SL[sp.k].g : null, pool = [];
    SLIDES.forEach(s => { if (s.g === g || !g) (PINS[s.k] || []).forEach(pn => { if (pn[0] !== sp.lbl && LBL[pn[0]]) pool.push(LBL[pn[0]]); }); });
    Object.keys(LBL).forEach(c => { if (c !== sp.lbl) pool.push(LBL[c]); });
    const ds = pickDistr(rightPair, shuffle(pool));
    return { q: CUI.pinQ, k: sp.k, lbl: sp.lbl, opts: shuffle([{ t: rightPair, ok: true }, ...ds.map(d => ({ t: d, ok: false }))]),
      f: [`Il cerchio indica: *${rightPair[0]}*. Foto: ${SL[sp.k] ? plain(SL[sp.k].n[0]) : ''}.`, `The circle marks: *${rightPair[1]}*. Photo: ${SL[sp.k] ? plain(SL[sp.k].n[1]) : ''}.`] };
  }
  /* distrattori solo da altri gruppi: nello stesso gruppo ci sono foto dello stesso tessuto e le risposte giuste sarebbero due */
  const s = SL[sp.k], ds = pickDistr(s.n, SLIDES.filter(x => x.g !== s.g).map(x => x.n));
  return { q: CUI.idQ, k: sp.k, opts: shuffle([{ t: s.n, ok: true }, ...ds.map(d => ({ t: d, ok: false }))]), f: s.d };
}
/* dove rivedere: la prima frase della parte che mostra quella foto (e quell'etichetta) */
function rewatchBeat(sp) {
  const l = lecOf(sp.lid); if (!l) return 0; const bs = flatten(l.parts[sp.pi]);
  let i = sp.k ? bs.findIndex(b => b.s.k === sp.k && (!sp.lbl || b.pin === sp.lbl)) : -1; if (i < 0 && sp.k) i = bs.findIndex(b => b.s.k === sp.k);
  return Math.max(0, i);
}
/* esegue una serie di domande: onEnd(okCount, total) */
function runQuiz(specs, head, onEnd) {
  let i = 0, okN = 0, run = 0; const res = [];
  const draw = () => {
    if (i >= specs.length) return onEnd(okN, specs.length, res);
    const sp = specs[i], q = buildQ(sp);
    $('main').innerHTML = `<div class="wrap quiz">${head}
      <div class="qhead"><span class="small muted">${IT() ? 'Domanda' : 'Question'} ${i + 1} ${t(CUI.of)} ${specs.length}</span><div class="dots">${specs.map((_, j) => `<i class="${j < i ? (res[j] ? 'ok' : 'no') : j === i ? 'cur' : ''}"></i>`).join('')}</div></div>
      <div class="card">${q.k ? `<div class="qimg" id="qimg">${camHTML(q.k)}</div>` : ''}<div class="qtext">${rich(t(q.q))}</div>
      <div class="opts">${q.opts.map((o, j) => `<button class="opt" data-j="${j}"><b>${'ABCD'[j]}</b> · ${rich(t(o.t))}</button>`).join('')}</div><div id="fb"></div></div></div>`;
    if (q.k) { const st = $('qimg'); setPins(st, q.k, q.lbl || '-', false); const pn = q.lbl ? (PINS[q.k] || []).find(p => p[0] === q.lbl) : null;
      requestAnimationFrame(() => placeCam(st, q.k, pn ? pn[1] : .5, pn ? pn[2] : .5, pn ? 1.7 : 1)); }
    const answer = j => {
      if ($('fb').innerHTML) return; const ok = q.opts[j].ok; res.push(ok); if (ok) okN++; run = ok ? run + 1 : 0; chime(ok ? 'ok' : 'soft');
      markQ(qidOf(sp), ok);
      document.querySelectorAll('.opt').forEach((b, x) => { b.disabled = true; if (q.opts[x].ok) b.classList.add('ok'); else if (x === j) b.classList.add('no'); });
      const rw = sp.lid ? `<a href="#/l/${sp.lid}/p/${sp.pi + 1}/${rewatchBeat(sp)}">▶ ${t(CUI.rewatch)}</a>` : '';
      $('fb').innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}"><b>${ok ? '✓ ' + (run >= 3 ? (IT() ? `${run} di fila!` : `${run} in a row!`) : pick(IT() ? ['Giusto!', 'Esatto!', 'Proprio così!'] : ['Correct!', 'Exactly!', 'Just so!'])) : (IT() ? '✗ Non ancora.' : '✗ Not yet.')}</b> ${rich(t(q.f))}
        <div style="display:flex;gap:10px;align-items:center;margin-top:10px;flex-wrap:wrap"><button class="pri" id="bGo">${t(CUI.next)}</button><span class="small">${ok ? '' : rw}</span></div></div>`;
      $('bGo').onclick = () => { i++; draw(); }; $('bGo').focus();
    };
    document.querySelectorAll('.opt').forEach(b => b.onclick = () => answer(+b.dataset.j));
    onKey = e => { const n = 'abcd'.indexOf(e.key.toLowerCase()); if (n >= 0 && n < q.opts.length && !$('fb').innerHTML) answer(n); else if (e.key === 'Enter' && $('bGo')) $('bGo').click(); };
  };
  draw();
}
const pctOf = (a, b) => Math.round(a * 100 / Math.max(1, b));
function resultCard(okN, tot, buttons, note, msg) {
  const pc = pctOf(okN, tot);
  return `<div class="wrap quiz"><div class="card" style="text-align:center"><div class="score">${okN}/${tot}</div><div style="font-size:1.2rem">${pc >= 90 ? '🌟' : pc >= 70 ? '✅' : '📚'} ${pc}%</div>
    <p class="muted">${msg ? msg : pc >= 90 ? (IT() ? 'Eccellente: hai fissato bene questa parte.' : 'Excellent: you have this part nailed.') : pc >= 70 ? (IT() ? 'Superata. Gli errori sono nel ripasso.' : 'Passed. Your mistakes are in the review.') : (IT() ? 'Ora sai dove guardare: rivedi la lezione con queste domande in mente, poi riprova.' : 'Now you know where to look: rewatch the lecture with these questions in mind, then try again.')}</p>
    ${note || ''}<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:10px">${buttons}</div></div></div>`;
}
function viewCheck(l, pi) {
  const head = `<div class="wrap quiz">${partHead(l, pi, 'q')}</div>`, newOnes = !partOK(l, pi);
  runQuiz(shuffle(partSpecs(l, pi)), head, (okN, tot) => {
    const key = l.id + '-' + pi, pc = pctOf(okN, tot); P_.res[key] = Math.max(P_.res[key] || 0, pc); saveP();
    const last = pi === l.parts.length - 1, won = pc >= 70 ? `<div class="won">${partPhotos(l, pi).slice(0, 4).map(k => `<a href="#/a/${k}"><img src="${TH(k)}" alt="">${esc(t(SL[k].n))}</a>`).join('')}</div><p class="small muted">⭐ ${IT() ? 'Questi vetrini sono nella tua collezione. Domani il riscaldamento ti aiuterà a tenerli a mente.' : 'These slides are in your collection. Tomorrow\'s warm-up will help you keep them in mind.'}</p>` : '';
    const headNow = `<div class="wrap quiz">${partHead(l, pi, 'q')}</div>`;
    const r = roomOfLec(l.id), nl = last && lecOf(r.lec[r.lec.indexOf(l.id) + 1]);
    const nextBtn = !last ? `<button class="pri big" onclick="go('#/l/${l.id}/c/${pi + 2}')">💭 ${t(CUI.part)} ${pi + 2}: ${esc(t(l.parts[pi + 1].t))}</button>` : nl ? `<button class="pri big" onclick="go('#/l/${nl.id}/c/1')">${nl.ic} ${IT() ? 'Continua' : 'Continue'}: ${esc(t(nl.t))}</button>` : `<button class="pri big" onclick="openRoom('${r.id}', 'h')">🎯 ${IT() ? 'Caccia alle strutture' : 'Structure hunt'}</button>`;
    $('main').innerHTML = headNow + resultCard(okN, tot, (pc >= 70 ? nextBtn : '') + `<button class="big" onclick="go('#/l/${l.id}/p/${pi + 1}')">↺ ${IT() ? 'Rivedi la parte' : 'Rewatch the part'}</button><button class="big" onclick="go('#/l/${l.id}/q/${pi + 1}')">✏️ ${IT() ? 'Ripeti la verifica' : 'Retake the check'}</button>` + (pc < 70 ? nextBtn.replace('pri big', 'big') : ''), won); if (pc >= 70 && newOnes) party();
    onKey = e => { if (e.key === 'Enter') { const b = document.querySelector('#main .card button.big'); b && b.click(); } };
  });
}
const keyOf = (l, pi) => l.id + '-' + pi;

/* ---------- tappe di una parte ---------- */
const PSTEPS = [['c', '💭', ['Curiosità', 'Wonder']], ['p', '🎬', ['Lezione', 'Lecture']], ['t', '🗣️', ['Spiegalo tu', 'You explain']], ['q', '✏️', ['Verifica', 'Check']]];
const partOK = (l, pi) => (P_.res[keyOf(l, pi)] || 0) >= 70;
function pStepDone(l, pi, s) { const k = keyOf(l, pi); return s === 'c' ? X_.guess[k] != null : s === 'p' ? !!P_.seen[k] : s === 't' ? X_.taught[k] != null : partOK(l, pi); }
/* la prossima tappa: una parte già superata non chiede di tornare indietro */
function nextOfPart(l, pi) { if (partOK(l, pi)) return null; const s = PSTEPS.find(x => !pStepDone(l, pi, x[0])); return s ? s[0] : 'q'; }
function pStepBar(l, pi, cur) {
  return `<nav class="steps" aria-label="${IT() ? 'Tappe della parte' : 'Steps of this part'}">${PSTEPS.map(([s, ic, n]) => `<a href="#/l/${l.id}/${s}/${pi + 1}" class="${s === cur ? 'cur' : ''} ${pStepDone(l, pi, s) ? 'done' : ''}" ${s === cur ? 'aria-current="step"' : ''}><span>${pStepDone(l, pi, s) && s !== cur ? '✓' : ic}</span><b>${t(n)}</b></a>`).join('')}</nav>`;
}
const partHead = (l, pi, cur) => `<div class="mhead"><button onclick="openRoom('${roomOfLec(l.id).id}', 'l')">← ${esc(t(roomOfLec(l.id).n))}</button><b>${l.ic} ${esc(t(l.t))} · ${t(CUI.part)} ${pi + 1} ${t(CUI.of)} ${l.parts.length}: ${esc(t(l.parts[pi].t))}</b></div>${pStepBar(l, pi, cur)}`;
const partPhotos = (l, pi) => [...new Set(l.parts[pi].scenes.filter(s => s.k).map(s => s.k))];

/* ---------- 1. curiosità: prima un'ipotesi, senza voto ---------- */
function viewCurious(l, pi) {
  const j = JOURNEY[keyOf(l, pi)], k = keyOf(l, pi), ks = partPhotos(l, pi), opts = shuffle(j.o.map((o, i) => ({ t: o, i })));
  const ph = ks[ks.length - 1];
  $('main').innerHTML = `<div class="wrap quiz">${partHead(l, pi, 'c')}
    <div class="card wonder"><div class="peek" style="background-image:url('${IMG(ph)}')"></div>
      <div class="small muted">${IT() ? 'Prima di guardare, prova a indovinare. Non c\'è voto: un\'ipotesi, anche sbagliata, aiuta a ricordare la risposta.' : 'Before watching, take a guess. No marks: even a wrong guess helps you remember the answer.'}</div>
      <div class="qtext big">${esc(t(j.q))}</div>
      <div class="opts">${opts.map(o => `<button class="opt guess" data-i="${o.i}">${esc(t(o.t))}</button>`).join('')}</div>
      <div id="wfb" aria-live="polite"></div>
      <p style="margin:12px 0 0"><button id="wSkip">${IT() ? 'Non ne ho idea, voglio scoprirlo' : 'No idea, I want to find out'} →</button></p></div></div>`;
  const nextStep = () => go(`#/l/${l.id}/p/${pi + 1}`);
  const choose = i => {
    X_.guess[k] = i; saveX(); stopVoice(); chime('find');
    document.querySelectorAll('.guess').forEach(b => { b.disabled = true; b.classList.toggle('mine', +b.dataset.i === i); });
    $('wSkip').parentNode.remove();
    $('wfb').innerHTML = `<div class="fb"><b>${IT() ? 'Bene, tieni stretta questa ipotesi.' : 'Good, hold on to that guess.'}</b> ${IT() ? 'Dopo la lezione scoprirai se il tessuto ti dà ragione.' : 'After the lecture you will find out whether the tissue agrees.'}<div style="margin-top:10px"><button class="pri big" id="wGo">🎬 ${IT() ? 'Guarda la lezione' : 'Watch the lecture'}</button></div></div>`;
    $('wGo').onclick = nextStep; $('wGo').focus();
  };
  document.querySelectorAll('.guess').forEach(b => b.onclick = () => choose(+b.dataset.i));
  $('wSkip').onclick = () => { X_.guess[k] = -1; saveX(); nextStep(); };
  if (voiceOn) speak(t(j.q));
}

/* ---------- 2. «trova tu» dentro la lezione ---------- */
/* foto con il nome del tessuto già stampato sopra: fuori dal vetrino misterioso */
const MPRINTED = new Set(['sk_layers', 'sk_section', 'sk_glands', 'in_layers', 'bl_bladder', 'bl_plt', 'marrow2', 'ne_nerve', 'ne_drg', 'tr_trachea', 'tr_trachea2', 'es_eso']);
/* strutture da trovare (finds.js), ognuna alla fine dell'ultima scena che mostra quella foto */
function findsOf(l, pi) {
  const sc = l.parts[pi].scenes;
  return (FINDS[keyOf(l, pi)] || []).map(([k, lbl, x, y, r]) => ({ k, lbl, x, y, r, si: sc.map(s => s.k).lastIndexOf(k) })).filter(f => f.si >= 0);
}
let findOn = cst.get('find', true);
function openFind(f, done) {
  const stage = $('stage'), my = PL; if (!stage) return done();
  stopVoice(); my.find = f; $('subs').style.display = 'none';
  if (PL.k !== f.k) { $('stageIn').innerHTML = camHTML(f.k); PL.k = f.k; }
  setPins(stage, f.k, '-', false); placeCam(stage, f.k, .5, .5, 1); stage.classList.add('finding');
  const name = pinName(f.k, f.lbl), ask = IT() ? `Tocca a te. Trova sulla foto: *${name}*` : `Your turn. Find it in the photo: *${name}*`;
  const box = document.createElement('div'); box.className = 'findbox'; box.id = 'findbox'; box.setAttribute('aria-live', 'polite');
  box.innerHTML = `<div>👆 ${rich(ask)}</div><div class="row"><button id="fShow">${IT() ? 'Mostramelo' : 'Show me'}</button></div>`;
  stage.after(box); speak(plain(ask));
  let answered = false; $('third').classList.add('hide');
  const close = () => { if (PL !== my || !my.find) return; endFind(); done(); };
  const reveal = (msg, btns) => { answered = true; stage.classList.remove('finding'); stage.querySelector('.pinl').innerHTML = `<div class="mk" style="left:${f.x * 100}%;top:${f.y * 100}%"><div class="ring"></div><div class="tag">${esc(name)}</div></div>`;
    box.innerHTML = `<div>${msg}</div><div class="row">${btns.map((b, i) => `<button class="${i ? '' : 'pri'}" data-r="${b[1]}">${b[0]}</button>`).join('')}</div>`;
    box.querySelectorAll('button').forEach(b => b.onclick = () => { if (b.dataset.r === '1') { X_.found++; saveX(); chime('ok'); } close(); }); box.querySelector('button').focus({ preventScroll: true }); };
  $('fShow').onclick = () => reveal(IT() ? 'Eccolo. Guardalo un momento: che cosa lo distingue da ciò che ha intorno?' : 'Here it is. Look for a moment: what sets it apart from its surroundings?', [[IT() ? 'Visto, avanti' : 'Got it, go on', 0]]);
  stage.onclick = e => {
    if (answered || !my.find) return; stopVoice();
    const r = stage.querySelector('.cam').getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    if (x < 0 || y < 0 || x > 1 || y > 1) return;
    const hit = Math.hypot(x - f.x, (y - f.y) * r.height / r.width) < f.r + .02;
    if (hit) { X_.found++; saveX(); chime('find'); reveal(pick(IT() ? ['Preso! Il tuo occhio si sta allenando.', 'Esatto, proprio lì!', 'Trovato! Stai leggendo il vetrino.'] : ['Got it! Your eye is in training.', 'Exactly, right there!', 'Found it! You are reading the slide yourself.']), [[IT() ? 'Avanti' : 'Go on', 0]]); }
    else reveal(IT() ? 'Qui ce n\'è uno di sicuro. Confronta con il punto blu, dove hai toccato: stesso aspetto?' : 'Here is one for certain. Compare it with the blue dot, where you tapped: does it look the same?', [[IT() ? 'Sì, è la stessa struttura' : 'Yes, the same structure', 1], [IT() ? 'No, ma ora la riconosco' : 'No, but now I can see it', 0]]);
    stage.querySelector('.pinl').insertAdjacentHTML('beforeend', `<div class="mydot" style="left:${x * 100}%;top:${y * 100}%"></div>`);
  };
}
function endFind() { if (!PL || !PL.find) return; PL.find = null; const st = $('stage'); if (st) { st.onclick = null; st.classList.remove('finding'); } if ($('findbox')) $('findbox').remove(); if ($('subs')) $('subs').style.display = ''; }

/* ---------- 3. la risposta alla curiosità, poi «spiegalo tu» ---------- */
function viewTeach(l, pi) {
  const k = keyOf(l, pi), j = JOURNEY[k], g = X_.guess[k], had = g != null && g >= 0;
  $('main').innerHTML = `<div class="wrap quiz">${partHead(l, pi, 't')}
    <div class="card reveal"><div class="small muted">💭 ${IT() ? 'Ti eri chiesto' : 'You wondered'}</div><b>${esc(t(j.q))}</b>
      <div class="ans"><b>${esc(t(j.o[0]))}.</b> ${esc(t(j.r))}</div>
      ${had ? `<div class="small ${g === 0 ? 'good' : 'muted'}">${g === 0 ? (IT() ? '✨ L\'avevi intuito!' : '✨ You guessed it!') : (IT() ? `La tua ipotesi era: «${esc(t(j.o[g]))}». Le sorprese si ricordano meglio.` : `Your guess was: "${esc(t(j.o[g]))}". Surprises stick better.`)}</div>` : ''}</div>
    <div class="card" style="margin-top:12px"><h3>🗣️ ${IT() ? 'Adesso spiegalo tu' : 'Now you explain it'}</h3><div class="qtext">${esc(t(j.e))}</div>
      <textarea id="tNote" rows="3" aria-label="${IT() ? 'La tua spiegazione' : 'Your explanation'}" placeholder="${IT() ? 'Scrivi due o tre frasi, oppure dillo ad alta voce…' : 'Write two or three sentences, or say it aloud…'}">${esc(X_.notes[k] || '')}</textarea>
      <div class="small muted">${IT() ? 'Senza riguardare la lezione. Quello che scrivi resta solo in questo browser.' : 'Without looking back at the lecture. What you write stays in this browser only.'}</div>
      <div id="tOut" aria-live="polite"><button class="pri big" id="tCmp" style="margin-top:10px">${IT() ? 'Confronta con le idee chiave' : 'Compare with the key ideas'}</button></div></div></div>`;
  $('tNote').oninput = e => { X_.notes[k] = e.target.value; cst.set('notes', X_.notes); };
  $('tCmp').onclick = () => {
    stopVoice();
    $('tOut').innerHTML = `<div class="ideas"><b>${IT() ? 'Quali di queste idee c\'erano nella tua spiegazione?' : 'Which of these ideas were in your explanation?'}</b>
      ${j.i.map((x, n) => `<label><input type="checkbox" data-n="${n}"><span>${esc(t(x))}</span></label>`).join('')}</div>
      <div class="keep"><div class="small">🖼️ ${IT() ? 'Un\'immagine da portare via' : 'An image to take away'}</div>${esc(t(j.m))}</div>
      <div id="tMsg" class="small muted"></div><button class="pri big" id="tGo" style="margin-top:10px">✏️ ${IT() ? 'Vai alla verifica' : 'Go to the check'}</button>`;
    const upd = () => { const n = document.querySelectorAll('.ideas input:checked').length; X_.taught[k] = n; saveX();
      $('tMsg').textContent = n === 3 ? (IT() ? 'Tutte e tre: se sai spiegarlo, lo sai davvero.' : 'All three: if you can explain it, you really know it.') : (IT() ? 'Le idee senza spunta sono quelle da rileggere un momento adesso.' : 'The unticked ideas are the ones to reread for a moment now.'); if (n === 3) chime('ok'); };
    document.querySelectorAll('.ideas input').forEach(c => c.onchange = upd); upd();
    $('tGo').onclick = () => go(`#/l/${l.id}/q/${pi + 1}`);
    if (voiceOn) speak(t(j.m));
  };
  if (voiceOn) speak(t(j.o[0]) + '. ' + t(j.r));
}


/* ---------- collezione ---------- */
const ALLK = (() => { const m = new Map(); LECT.forEach(l => l.parts.forEach((p, pi) => p.scenes.forEach(s => { if (!s.k) return; if (!m.has(s.k)) m.set(s.k, []); if (!m.get(s.k).some(x => x.l === l && x.pi === pi)) m.get(s.k).push({ l, pi }); }))); return m; })();
const owned = k => (ALLK.get(k) || []).some(x => P_.seen[keyOf(x.l, x.pi)] || partOK(x.l, x.pi));
const golden = k => (ALLK.get(k) || []).some(x => partOK(x.l, x.pi));
const ownedAll = () => [...ALLK.keys()].filter(owned);
function viewAlbum() {
  const n = ownedAll().length;
  $('main').innerHTML = `<div class="wrap"><div class="mhead"><button onclick="go('gym')">← ${tabName('gym')}</button><h2 style="margin:0">🖼️ ${IT() ? 'La tua collezione' : 'Your collection'}</h2><span class="stat">${n}/${ALLK.size}</span></div>
    <p class="muted">${IT() ? 'Ogni lezione che guardi ti regala i suoi vetrini. La stella arriva quando superi la verifica. Aprine uno e giraci dentro con calma.' : 'Every lecture you watch gives you its slides. The star comes when you pass the check. Open one and wander around it.'}</p>
    ${GROUPS.map(g => { const ks = [...ALLK.keys()].filter(k => SL[k].g === g.id); return ks.length ? `<h3 style="margin-top:18px">${g.ic} ${esc(t(g.n))} <span class="muted small">${ks.filter(owned).length}/${ks.length}</span></h3><div class="album">${ks.map(k => { const o = owned(k), at = ALLK.get(k)[0];
      return `<a href="${o ? '#/a/' + k : `#/l/${at.l.id}/c/${at.pi + 1}`}" class="sl ${o ? '' : 'lock'} ${golden(k) ? 'gold' : ''}"><img src="${TH(k)}" alt="" loading="lazy"><span>${o ? esc(t(SL[k].n)) : (IT() ? `Lezione ${LECT.indexOf(at.l) + 1}, parte ${at.pi + 1}` : `Lesson ${LECT.indexOf(at.l) + 1}, part ${at.pi + 1}`)}</span></a>`; }).join('')}</div>` : ''; }).join('')}</div>`;
}
function viewSlide(k) {
  if (!SL[k] || !ALLK.has(k)) return viewAlbum();
  const s = SL[k], ls = [...new Set((PINS[k] || []).map(p => p[0]))], own = ownedAll(), i = own.indexOf(k), at = ALLK.get(k)[0], c = CREDITS[k];
  const nav = (d, a) => own.length > 1 && i >= 0 ? `<a class="btn" href="#/a/${own[(i + d + own.length) % own.length]}" aria-label="${d < 0 ? (IT() ? 'vetrino precedente' : 'previous slide') : (IT() ? 'vetrino successivo' : 'next slide')}">${a}</a>` : '';
  $('main').innerHTML = `<div class="wrap" style="max-width:1000px"><div class="mhead"><button onclick="go('#/album')">← ${IT() ? 'Collezione' : 'Collection'}</button><b>${esc(t(s.n))} ${golden(k) ? '⭐' : ''}</b><span style="flex:1"></span>${nav(-1, '←')}${nav(1, '→')}</div>
    <div class="stage" id="stage">${camHTML(k)}</div>
    <div class="chips" id="chips"><button data-c="-" class="on">${IT() ? 'Foto intera' : 'Whole photo'}</button>${ls.map((x, n) => `<button data-c="${x}">🔎 ${n + 1}</button>`).join('')}</div>
    <div class="card" style="margin-top:10px"><div id="sName" class="small muted" aria-live="polite">${ls.length ? (IT() ? 'Tocca una lente, dai un nome a ciò che vedi, poi scopri se è quello giusto.' : 'Tap a lens, name what you see, then find out if you are right.') : ''}</div>
      <p>${rich(t(s.d))}</p>${s.nu ? `<p class="muted">🩺 ${rich(t(s.nu))}</p>` : ''}<a href="#/l/${at.l.id}/p/${at.pi + 1}">🎬 ${IT() ? 'Rivedi la lezione' : 'Rewatch the lecture'}</a></div>
    <div class="cred">${c ? `${t(CUI.photo)}: <a href="${esc(c.u)}" target="_blank" rel="noopener">${esc(c.t)}</a> · ${esc(c.a)} · ${esc(c.l)}` : ''}</div></div>`;
  const st = $('stage'); const fit = () => { if ($('stage') === st) placeCam(st, k, .5, .5, 1); }; fit(); onSize = fit;
  $('chips').onclick = e => { const b = e.target.closest('button'); if (!b) return; $('chips').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); const x = b.dataset.c;
    const ps = setPins(st, k, x, false); if (!ps.length) { placeCam(st, k, .5, .5, 1); $('sName').textContent = ''; return; }
    placeCam(st, k, ps[0][1], ps[0][2], 2);
    $('sName').innerHTML = `<b style="color:var(--ink)">${IT() ? 'Che cos\'è?' : 'What is it?'}</b> <button id="sTell">${IT() ? 'Scopri il nome' : 'Reveal the name'}</button>`;
    $('sTell').onclick = () => { setPins(st, k, x, true); $('sName').innerHTML = `<b style="color:var(--acc2);font-size:1.05rem">${esc(pinName(k, x))}</b>`; chime('find'); }; };
}

/* ---------- vetrino misterioso: dal dettaglio all'insieme ---------- */
const ZOOMS = [6, 3.6, 2.1, 1];
function viewMystery() {
  const own = ownedAll().filter(k => !MPRINTED.has(k)), src = own.length >= 8 ? own : [...ALLK.keys()].filter(k => !MPRINTED.has(k));
  const head = `<div class="mhead"><button onclick="go('gym')">← ${tabName('gym')}</button><b>🔍 ${IT() ? 'Vetrino misterioso' : 'Mystery slide'}</b></div>`;
  const ks = shuffle(src).slice(0, 5); let r = 0, pts = 0;
  const max = ks.length * 4;
  const round = () => {
    if (r >= ks.length) { const best = Math.max(X_.myst, Math.round(pts * 100 / max)); X_.myst = best; saveX(); if (pts >= max * .7) party();
      $('main').innerHTML = `<div class="wrap quiz">${head}<div class="card" style="text-align:center"><div class="score">${pts}/${max}</div><p class="muted">${IT() ? 'Meno allontani, più il tuo occhio riconosce i tessuti dal dettaglio.' : 'The less you zoom out, the better your eye knows tissues from a detail.'}</p><button class="pri big" onclick="viewMystery()">🔍 ${IT() ? 'Altri vetrini' : 'More slides'}</button> <button class="big" onclick="go('gym')">${tabName('gym')}</button></div></div>`; return; }
    const k = ks[r], q = buildQ({ id: 'm', ty: 'id', k }), pin = pick(PINS[k] && PINS[k].length ? PINS[k] : [['', .5, .5]]); let z = 0, done = false;
    $('main').innerHTML = `<div class="wrap quiz">${head}<div class="qhead"><span class="small muted">${r + 1} ${t(CUI.of)} ${ks.length}</span><span class="stat" id="mPts"></span></div>
      <div class="card"><div class="qimg zoomy" id="qimg">${camHTML(k)}</div><div class="mhead"><div class="qtext" style="margin:0;flex:1">${IT() ? 'Che tessuto è?' : 'Which tissue is this?'}</div><button id="mOut">➖ ${IT() ? 'Allontana (−1 punto)' : 'Zoom out (−1 point)'}</button></div>
      <div class="opts">${q.opts.map((o, j) => `<button class="opt" data-j="${j}">${esc(t(o.t))}</button>`).join('')}</div><div id="fb" aria-live="polite"></div></div></div>`;
    const st = $('qimg'), draw = () => { if ($('qimg') !== st) return; placeCam(st, k, done ? .5 : pin[1], done ? .5 : pin[2], done ? 1 : ZOOMS[z]); $('mPts').textContent = `⭐ ${pts} · ${IT() ? 'in palio' : 'at stake'} ${done ? 0 : 4 - z}`; if ($('mOut')) $('mOut').disabled = done || z >= 3; };
    const cam = st.querySelector('.cam'); cam.style.transition = 'none'; draw(); void cam.offsetWidth; cam.style.transition = ''; onSize = draw;
    $('mOut').onclick = () => { if (z < 3) z++; draw(); };
    document.querySelectorAll('.opt').forEach(b => b.onclick = () => { if (done) return; const ok = q.opts[+b.dataset.j].ok, got = ok ? 4 - z : 0; done = true; pts += got; chime(ok ? 'ok' : 'soft'); draw();
      document.querySelectorAll('.opt').forEach((x, j) => { x.disabled = true; if (q.opts[j].ok) x.classList.add('ok'); else if (x === b) x.classList.add('no'); });
      $('fb').innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}"><b>${ok ? `+${got}!` : (IT() ? 'Era ben nascosto.' : 'It was well hidden.')}</b> ${rich(t(SL[k].d))}<div style="margin-top:10px"><button class="pri" id="bGo">${t(CUI.next)}</button></div></div>`; $('bGo').onclick = () => { r++; round(); }; $('bGo').focus(); });
  };
  round();
}

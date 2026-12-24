/* Istologia in aula — il viaggio attorno alle lezioni: curiosità, «spiegalo tu», collezione dei vetrini,
   riscaldamento distanziato, vetrino misterioso, suoni e festa. Usa le basi definite in index.html. */
'use strict';
const keyOf = (l, pi) => l.id + '-' + pi;
const X_ = { guess: store.get('guess', {}), taught: store.get('taught', {}), sched: store.get('sched', {}), notes: store.get('notes', {}), found: store.get('found', 0), myst: store.get('myst', 0) };
const saveX = () => Object.keys(X_).forEach(k => store.set(k, X_[k]));
const calm = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
const pick = a => a[Math.floor(Math.random() * a.length)];

/* ---------- suoni e festa ---------- */
let soundOn = store.get('sound', true), actx = null;
function chime(kind) {
  if (!soundOn) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume();
    const notes = { ok: [659, 880], find: [784, 988], soft: [440, 392], party: [523, 659, 784, 1047] }[kind] || [600], t0 = actx.currentTime + .02;
    notes.forEach((f, i) => { const o = actx.createOscillator(), g = actx.createGain(), at = t0 + i * .1; o.type = 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.07, at + .015); g.gain.exponentialRampToValueAtTime(.0005, at + .38); o.connect(g).connect(actx.destination); o.start(at); o.stop(at + .4); });
  } catch (e) {}
}
const endParty = () => document.querySelectorAll('.party').forEach(x => x.remove());
function party() {
  chime('party'); if (calm()) return;
  const d = document.createElement('div'); d.className = 'party'; d.setAttribute('aria-hidden', 'true');
  const col = ['#e47db8', '#b58be8', '#f2c66d', '#5ec98b', '#7fb8ff'];
  d.innerHTML = Array.from({ length: 36 }, () => { const s = 12 + Math.random() * 20; return `<i style="left:${Math.random() * 100}%;width:${s}px;height:${s}px;background:${pick(col)};animation-delay:${Math.random() * .9}s;animation-duration:${2.2 + Math.random() * 1.6}s"></i>`; }).join('');
  document.body.appendChild(d); setTimeout(() => d.remove(), 5200);
}

/* ---------- tappe di una parte ---------- */
const STEPS = [['c', '💭', ['Curiosità', 'Wonder']], ['p', '🎬', ['Lezione', 'Lecture']], ['t', '🗣️', ['Spiegalo tu', 'You explain']], ['q', '✏️', ['Verifica', 'Check']]];
const partOK = (l, pi) => (P_.res[keyOf(l, pi)] || 0) >= 70;
function stepDone(l, pi, s) { const k = keyOf(l, pi); return s === 'c' ? X_.guess[k] != null : s === 'p' ? !!P_.seen[k] : s === 't' ? X_.taught[k] != null : partOK(l, pi); }
/* la prossima tappa: una parte già superata non chiede di tornare indietro */
function nextOfPart(l, pi) { if (partOK(l, pi)) return null; const s = STEPS.find(x => !stepDone(l, pi, x[0])); return s ? s[0] : 'q'; }
function nextOfLecture(l) {
  for (let pi = 0; pi < l.parts.length; pi++) { const s = nextOfPart(l, pi); if (s) return { h: `#/l/${l.id}/${s}/${pi + 1}`, pi, s }; }
  return { h: `#/l/${l.id}/final`, pi: -1, s: 'f' };
}
const stepName = s => s === 'f' ? '🏁 ' + t(UI.final) : (x => x[1] + ' ' + t(x[2]))(STEPS.find(y => y[0] === s));
function stepBar(l, pi, cur) {
  return `<nav class="steps" aria-label="${IT() ? 'Tappe della parte' : 'Steps of this part'}">${STEPS.map(([s, ic, n]) => `<a href="#/l/${l.id}/${s}/${pi + 1}" class="${s === cur ? 'cur' : ''} ${stepDone(l, pi, s) ? 'done' : ''}" ${s === cur ? 'aria-current="step"' : ''}><span>${stepDone(l, pi, s) && s !== cur ? '✓' : ic}</span><b>${t(n)}</b></a>`).join('')}</nav>`;
}
const partHead = (l, pi, cur) => `<div class="mhead"><button onclick="go('#/l/${l.id}')">← ${esc(t(l.t))}</button><b>${t(UI.part)} ${pi + 1} ${t(UI.of)} ${l.parts.length}: ${esc(t(l.parts[pi].t))}</b></div>${stepBar(l, pi, cur)}`;
const partPhotos = (l, pi) => [...new Set(l.parts[pi].scenes.filter(s => s.k).map(s => s.k))];

/* ---------- 1. curiosità: prima un'ipotesi, senza voto ---------- */
function viewCurious(l, pi) {
  const j = JOURNEY[keyOf(l, pi)], k = keyOf(l, pi), ks = partPhotos(l, pi), opts = shuffle(j.o.map((o, i) => ({ t: o, i })));
  const ph = ks[ks.length - 1];
  $('main').innerHTML = `<div class="wrap quiz">${partHead(l, pi, 'c')}
    <div class="card wonder"><div class="peek" style="background-image:url('${IMGP(ph)}')"></div>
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
const PRINTED = new Set(['sk_layers', 'sk_section', 'sk_glands', 'in_layers', 'bl_bladder', 'bl_plt', 'marrow2', 'ne_nerve', 'ne_drg', 'tr_trachea', 'tr_trachea2', 'es_eso']);
/* strutture da trovare (finds.js), ognuna alla fine dell'ultima scena che mostra quella foto */
function findsOf(l, pi) {
  const sc = l.parts[pi].scenes;
  return (FINDS[keyOf(l, pi)] || []).map(([k, lbl, x, y, r]) => ({ k, lbl, x, y, r, si: sc.map(s => s.k).lastIndexOf(k) })).filter(f => f.si >= 0);
}
let findOn = store.get('find', true);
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
  $('tNote').oninput = e => { X_.notes[k] = e.target.value; store.set('notes', X_.notes); };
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

/* ---------- ripasso distanziato: 1, 3, 7, 16, 35 giorni ---------- */
const DAY = 864e5, GAPS = [1, 3, 7, 16, 35];
function plan(k, lvl) { X_.sched[k] = { l: lvl, t: Date.now() + GAPS[Math.min(lvl, GAPS.length - 1)] * DAY }; saveX(); }
function dueParts() {
  const out = []; LECT.forEach(l => l.parts.forEach((p, pi) => { if (!partOK(l, pi)) return; const s = X_.sched[keyOf(l, pi)]; if (!s || s.t <= Date.now()) out.push({ l, pi, t: s ? s.t : 0 }); }));
  return out.sort((a, b) => a.t - b.t);
}
function viewWarm() {
  const due = dueParts(), head = `<div class="mhead"><button onclick="go('#/')">${t(UI.back)}</button><b>☀️ ${IT() ? 'Riscaldamento' : 'Warm-up'}</b></div>`;
  if (!due.length) { $('main').innerHTML = `<div class="wrap quiz">${head}<div class="card">${IT() ? 'Per oggi la memoria è al caldo. I ricordi tornano a scadenza dopo 1, 3, 7, 16 e 35 giorni.' : 'Your memory is warm for today. Memories come due again after 1, 3, 7, 16 and 35 days.'}</div></div>`; return; }
  const use = due.slice(0, 6), per = use.length >= 4 ? 1 : 2, specs = shuffle(use.flatMap(d => shuffle(partSpecs(d.l, d.pi)).slice(0, per)));
  runQuiz(specs, head, (okN, tot, res) => {
    use.forEach(d => { const k = keyOf(d.l, d.pi), all = specs.every((s, i) => s.lid !== d.l.id || s.pi !== d.pi || res[i]); plan(k, all ? (X_.sched[k] ? X_.sched[k].l + 1 : 0) : 0); });
    const left = dueParts().length;
    $('main').innerHTML = head + resultCard(okN, tot, `<button class="pri big" onclick="go('#/')">${IT() ? 'Continua il viaggio' : 'Continue the journey'}</button>` + (left ? `<button class="big" onclick="go('#/warm')">☀️ ${IT() ? 'Ancora' : 'More'} (${left})</button>` : ''), '',
      IT() ? 'Ripescare un ricordo lo rende più forte, anche quando costa fatica.' : 'Pulling a memory back makes it stronger, even when it takes effort.');
    if (okN === tot) party();
  });
}

/* ---------- collezione ---------- */
const ALLK = (() => { const m = new Map(); LECT.forEach(l => l.parts.forEach((p, pi) => p.scenes.forEach(s => { if (!s.k) return; if (!m.has(s.k)) m.set(s.k, []); if (!m.get(s.k).some(x => x.l === l && x.pi === pi)) m.get(s.k).push({ l, pi }); }))); return m; })();
const owned = k => (ALLK.get(k) || []).some(x => P_.seen[keyOf(x.l, x.pi)] || partOK(x.l, x.pi));
const golden = k => (ALLK.get(k) || []).some(x => partOK(x.l, x.pi));
const ownedAll = () => [...ALLK.keys()].filter(owned);
function viewAlbum() {
  const n = ownedAll().length;
  $('main').innerHTML = `<div class="wrap"><div class="mhead"><button onclick="go('#/')">${t(UI.back)}</button><h2 style="margin:0">🖼️ ${IT() ? 'La tua collezione' : 'Your collection'}</h2><span class="stat">${n}/${ALLK.size}</span></div>
    <p class="muted">${IT() ? 'Ogni lezione che guardi ti regala i suoi vetrini. La stella arriva quando superi la verifica. Aprine uno e giraci dentro con calma.' : 'Every lecture you watch gives you its slides. The star comes when you pass the check. Open one and wander around it.'}</p>
    ${GROUPS.map(g => { const ks = [...ALLK.keys()].filter(k => SL[k].g === g.id); return ks.length ? `<h3 style="margin-top:18px">${g.ic} ${esc(t(g.n))} <span class="muted small">${ks.filter(owned).length}/${ks.length}</span></h3><div class="album">${ks.map(k => { const o = owned(k), at = ALLK.get(k)[0];
      return `<a href="${o ? '#/a/' + k : `#/l/${at.l.id}`}" class="sl ${o ? '' : 'lock'} ${golden(k) ? 'gold' : ''}"><img src="${THP(k)}" alt="" loading="lazy"><span>${o ? esc(t(SL[k].n)) : (IT() ? `Lezione ${LECT.indexOf(at.l) + 1}, parte ${at.pi + 1}` : `Lesson ${LECT.indexOf(at.l) + 1}, part ${at.pi + 1}`)}</span></a>`; }).join('')}</div>` : ''; }).join('')}</div>`;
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
    <div class="cred">${c ? `${t(UI.photo)}: <a href="${esc(c.u)}" target="_blank" rel="noopener">${esc(c.t)}</a> · ${esc(c.a)} · ${esc(c.l)}` : ''}</div></div>`;
  const st = $('stage'); const fit = () => { if ($('stage') === st) placeCam(st, k, .5, .5, 1); }; fit(); onSize = fit;
  $('chips').onclick = e => { const b = e.target.closest('button'); if (!b) return; $('chips').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); const x = b.dataset.c;
    const ps = setPins(st, k, x, false); if (!ps.length) { placeCam(st, k, .5, .5, 1); $('sName').textContent = ''; return; }
    placeCam(st, k, ps[0][1], ps[0][2], 2);
    $('sName').innerHTML = `<b style="color:var(--ink)">${IT() ? 'Che cos\'è?' : 'What is it?'}</b> <button id="sTell">${IT() ? 'Scopri il nome' : 'Reveal the name'}</button>`;
    $('sTell').onclick = () => { setPins(st, k, x, true); $('sName').innerHTML = `<b style="color:var(--acc2);font-size:1.05rem">${esc(pinName(k, x))}</b>`; chime('find'); }; };
}

/* ---------- vetrino misterioso: dal dettaglio all'insieme ---------- */
const ZOOMS = [6, 3.6, 2.1, 1];
function viewMystery(l) {
  const src = l ? [...new Set(l.parts.flatMap((_, pi) => partPhotos(l, pi)))] : ownedAll();
  const back = l ? `#/l/${l.id}` : '#/', head = `<div class="mhead"><button onclick="go('${back}')">← ${l ? esc(t(l.t)) : (IT() ? 'Lezioni' : 'Lessons')}</button><b>🔍 ${IT() ? 'Vetrino misterioso' : 'Mystery slide'}</b></div>`;
  const ks = shuffle(src.filter(k => SL[k] && !PRINTED.has(k))).slice(0, 5); let r = 0, pts = 0;
  if (ks.length < 4) { $('main').innerHTML = `<div class="wrap quiz">${head}<div class="card">${IT() ? 'Raccogli almeno quattro vetrini guardando le lezioni, poi torna qui.' : 'Collect at least four slides by watching lectures, then come back.'}</div></div>`; return; }
  const max = ks.length * 4;
  const round = () => {
    if (r >= ks.length) { const best = Math.max(X_.myst, Math.round(pts * 100 / max)); X_.myst = best; saveX(); if (pts >= max * .7) party();
      $('main').innerHTML = `<div class="wrap quiz">${head}<div class="card" style="text-align:center"><div class="score">${pts}/${max}</div><p class="muted">${IT() ? 'Meno allontani, più il tuo occhio riconosce i tessuti dal dettaglio.' : 'The less you zoom out, the better your eye knows tissues from a detail.'}</p><button class="pri big" onclick="route()">🔍 ${IT() ? 'Altri vetrini' : 'More slides'}</button> <button class="big" onclick="go('${back}')">${t(UI.back)}</button></div></div>`; return; }
    const k = ks[r], q = buildQ({ id: 'm', ty: 'id', k }), pin = pick(PINS[k] && PINS[k].length ? PINS[k] : [['', .5, .5]]); let z = 0, done = false;
    $('main').innerHTML = `<div class="wrap quiz">${head}<div class="qhead"><span class="small muted">${r + 1} ${t(UI.of)} ${ks.length}</span><span class="stat" id="mPts"></span></div>
      <div class="card"><div class="qimg zoomy" id="qimg">${camHTML(k)}</div><div class="mhead"><div class="qtext" style="margin:0;flex:1">${IT() ? 'Che tessuto è?' : 'Which tissue is this?'}</div><button id="mOut">➖ ${IT() ? 'Allontana (−1 punto)' : 'Zoom out (−1 point)'}</button></div>
      <div class="opts">${q.opts.map((o, j) => `<button class="opt" data-j="${j}">${esc(t(o.t))}</button>`).join('')}</div><div id="fb" aria-live="polite"></div></div></div>`;
    const st = $('qimg'), draw = () => { if ($('qimg') !== st) return; placeCam(st, k, done ? .5 : pin[1], done ? .5 : pin[2], done ? 1 : ZOOMS[z]); $('mPts').textContent = `⭐ ${pts} · ${IT() ? 'in palio' : 'at stake'} ${done ? 0 : 4 - z}`; if ($('mOut')) $('mOut').disabled = done || z >= 3; };
    const cam = st.querySelector('.cam'); cam.style.transition = 'none'; draw(); void cam.offsetWidth; cam.style.transition = ''; onSize = draw;
    $('mOut').onclick = () => { if (z < 3) z++; draw(); };
    document.querySelectorAll('.opt').forEach(b => b.onclick = () => { if (done) return; const ok = q.opts[+b.dataset.j].ok, got = ok ? 4 - z : 0; done = true; pts += got; chime(ok ? 'ok' : 'soft'); draw();
      document.querySelectorAll('.opt').forEach((x, j) => { x.disabled = true; if (q.opts[j].ok) x.classList.add('ok'); else if (x === b) x.classList.add('no'); });
      $('fb').innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}"><b>${ok ? `+${got}!` : (IT() ? 'Era ben nascosto.' : 'It was well hidden.')}</b> ${rich(t(SL[k].d))}<div style="margin-top:10px"><button class="pri" id="bGo">${t(UI.next)}</button></div></div>`; $('bGo').onclick = () => { r++; round(); }; $('bGo').focus(); });
  };
  round();
}

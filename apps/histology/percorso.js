/* Istologia — il percorso: pagina iniziale, stanze a tappe (curiosità, lezione, caccia, spiegalo tu, verifica),
   sosia, quiz a giri con ripasso distanziato, suoni e festa. Si carica DOPO kit.js, che resta uguale negli altri moduli. */
'use strict';
const PX = { guess: store.get('guess', {}), hunted: store.get('hunted', {}), taught: store.get('taught', {}), rq: store.get('rq', {}), notes: store.get('notes', {}), qs: store.get('qs', {}), look: store.get('look', {}), tw: store.get('tw', {}), hf: store.get('hf', {}) };
const savePX = k => store.set(k, PX[k]);
const calm = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
const pick = a => a[Math.floor(Math.random() * a.length)];
S.lookOn = store.get('lookOn', 1);
const lessonsDone = () => store.get('lessons', []);

/* ---------- suoni e festa ---------- */
let soundOn = store.get('sound', cst.get('sound', true)), actx = null;
function chime(kind) {
  if (!soundOn) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume();
    const notes = { ok: [659, 880], find: [784, 988], soft: [440, 392], party: [523, 659, 784, 1047] }[kind], t0 = actx.currentTime + .02;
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
const hush = () => { stopVoice(); if (!L.on) { shutUp(); caption(''); } };
const baseSay = say; say = function (x, o) { stopVoice(); baseSay(x, o); };

/* ---------- memoria delle domande: 1, 3, 7, 16, 35 giorni ---------- */
const DAY = 864e5, GAPS = [1, 3, 7, 16, 35];
const qRoom = i => QROOM[i] || QUIZ[i].rm || SL[QUIZ[i].img].g;
/* le domande generate dalle foto (pin|foto|etichetta, id|foto) entrano nel ripasso solo quando si sbagliano */
const qidOf = sp => sp.ty === 'pin' ? `pin|${sp.k}|${sp.lbl}` : sp.ty === 'id' ? 'id|' + sp.k : QIDX[sp.id];
const GQ = {};
function qAt(i) {
  if (typeof i === 'number') return QUIZ[i]; if (GQ[i] !== undefined) return GQ[i];
  const [ty, k, lbl] = i.split('|'); if (!SL[k] || (ty === 'pin' && !pinsOf(k).some(p => p[0] === lbl))) return GQ[i] = null;
  const b = buildQ({ ty, k, lbl }), o = shuffleBy(b.opts, i); return GQ[i] = { q: b.q, img: k, lbl, o: o.map(x => x.t), c: o.findIndex(x => x.ok), f: b.f };
}
const QK = () => Object.keys(PX.qs).map(k => /^\d+$/.test(k) ? +k : k).filter(k => qAt(k));
const ALLQ = QUIZ.map((_, i) => i);
const qOf = id => id === 'fin' ? ALLQ : ALLQ.filter(i => qRoom(i) === id);
const known = i => !!PX.qs[i] && PX.qs[i].l > 0;
const dueQ = () => QK().filter(i => PX.qs[i].t <= Date.now()).sort((a, b) => PX.qs[a].t - PX.qs[b].t);
const wrongQ = () => QK().filter(i => PX.qs[i].l === 0);
function markQ(i, ok) {
  const s = PX.qs[i], due = !s || s.t <= Date.now() || s.l === 0;
  if (ok && !s && typeof i === 'string') return;
  if (!ok) PX.qs[i] = { l: 0, t: Date.now() + DAY };
  else if (due) { const l = s ? s.l : 0; PX.qs[i] = { l: l + 1, t: Date.now() + GAPS[Math.min(l, GAPS.length - 1)] * DAY }; }
  savePX('qs'); const n = ALLQ.filter(known).length; if (n > (store.get('quizBest', 0) || 0)) store.set('quizBest', n);
}

/* ---------- stanze ---------- */
const STEPS = { w: ['💭', ['Curiosità', 'Wonder']], l: ['🎬', ['Lezione', 'Lesson']], h: ['🎯', ['Caccia', 'Hunt']], e: ['🗣️', ['Spiegalo tu', 'You explain']], q: ['✏️', ['Verifica', 'Check']] };
const roomOf = id => ROOMS.find(r => r.id === id) || ROOMS[0];
const stepsOf = r => r.g ? ['w', 'l', 'h', 'e', 'q'] : ['w', 'l', 'e', 'q'];
const roomOK = r => (PX.rq[r.id] || 0) >= 70;
function stepDone(r, s) { return s === 'w' ? PX.guess[r.id] != null : s === 'l' ? r.les.every(i => lessonsDone().includes(LESSONS[i].id)) : s === 'h' ? PX.hunted[r.id] != null : s === 'e' ? PX.taught[r.id] != null : roomOK(r); }
const nextStep = r => stepsOf(r).find(s => !stepDone(r, s)) || 'q';
const nextRoom = () => ROOMS.find(r => !roomOK(r));
const RM = Object.assign({ id: 'in', step: 'w' }, store.get('room', {}));
let hunt = null;
function openRoom(id, step) { hush(); const r = roomOf(id); RM.id = r.id; RM.step = step && stepsOf(r).includes(step) ? step : roomOK(r) ? 'w' : nextStep(r); store.set('room', RM); hunt = null; $('main').scrollTop = 0; go('room'); }
const stepBar = r => `<nav class="steps" aria-label="${IT() ? 'Tappe della stanza' : 'Steps in this room'}">${stepsOf(r).map(s => `<button data-st="${s}" class="${s === RM.step ? 'cur' : ''} ${stepDone(r, s) ? 'dn' : ''}" ${s === RM.step ? 'aria-current="step"' : ''}><span>${stepDone(r, s) && s !== RM.step ? '✓' : STEPS[s][0]}</span><b>${t(STEPS[s][1])}</b></button>`).join('')}</nav>`;

/* strutture della caccia: scelte a mano fra le etichette verificate */
const HUNT = {
  ep: ['ep_col2.brush', 'ep_pseudo2.cilia', 'ep_pseudo2.goblet', 'ep_strat.basal', 'ep_strat.papilla', 'ep_trans.umbrella', 'goblet.mucus', 'goblet2.goblet', 'ep_cub.cell', 'ep_col.lumen'],
  ct: ['ct_loose.elastic', 'ct_loose.fibro', 'ct_dense_irr.coll', 'ct_dense_irr.fibro', 'ct_dense_reg2.fibro', 'ct_elastic.elastic', 'ct_reticular.retic', 'adipose.nucleus', 'adipose2.adipo'],
  cb: ['cart_hyal.peri', 'cart_hyal2.lacuna', 'cart_elast.lacuna', 'bone_ground.havers', 'bone_ground.lamellae', 'bone_compact.havers', 'bone_spongy.trab', 'bone_spongy.marrow', 'ossif.columns', 'ossif.metaph'],
  bl: ['bl_neut.neut', 'bl_eos.eos', 'bl_baso.baso', 'bl_mono.mono', 'bl_lymph.lymph', 'bl_band.band', 'bl_hyperseg.pmn', 'bl_rbc_sem.plt', 'bl_rbc_sem.wbc'],
  mu: ['mu_skel_x.peri', 'mu_skel_x2.fiber', 'mu_skel_str.nucleus', 'mu_skel_str.stri', 'mu_card.cap', 'mu_smooth.vessel', 'mu_smooth_teased.cell'],
  ne: ['ne_motor.soma', 'ne_motor.dend', 'ne_cord.grey', 'ne_cord.white', 'ne_cereb.mol', 'ne_cereb.gran', 'ne_cereb2.men', 'ne_ganglion.soma'],
  sk: ['sk_epi_derm.corneum', 'sk_epi_derm.epi', 'sk_section.follicle', 'sk_section.fat', 'sk_section.muscle', 'sk_thick.spinous', 'sk_dermis.rdermis', 'sk_dermis.vessel', 'sk_follicle.hair', 'sk_granul.vessel'],
  or: ['va_artery.media', 'va_artery.advent', 'va_arteriole.iel', 'lu_lung.alv', 'lu_bronchiole.epi', 'ki_corpuscle.glom', 'ki_corpuscle.bowman', 'ki_cortex.glom', 'li_liver.cv', 'st_fundic.pits', 'in_small2.villus', 'th_thyroid2.colloid', 'th_thyroid2.thyro', 'pa_islet2.islet', 'bl_bladder.umbrella']
};
const HUNTN = 6;
/* raggio accettato, in frazione della larghezza della foto */
const hitPin = (k, lbl, x, y, tol) => { const c = CREDITS[k], q = c.h / c.w, r = Math.max(RAD[k + '.' + lbl] || 0, tol); return pinsOf(k).some(p => p[0] === lbl && Math.hypot(p[1] - x, (p[2] - y) * q) < r); };
function newHunt(r) { const a = shuffle(HUNT[r.g]).sort((x, y) => (PX.hf[x] ? 1 : 0) - (PX.hf[y] ? 1 : 0)).slice(0, HUNTN); hunt = { r: r.id, list: shuffle(a), i: 0, n: 0, hit: null, mk: null }; }

function roomHTML() {
  const r = roomOf(RM.id), n = ROOMS.indexOf(r), s = RM.step;
  const body = { w: wonderHTML, l: lessonHTML, h: huntHTML, e: explainHTML, q: checkHTML }[s](r);
  return `<div class="wrap rm"><div class="rmh" style="background-image:url('${IMG(r.ph)}')"><div><button id="rBack">← ${IT() ? 'Mappa' : 'Map'}</button><h2>${r.ic} ${esc(t(r.n))}</h2><span class="small">${IT() ? 'Stanza' : 'Room'} ${n + 1}/${ROOMS.length}</span></div></div>${stepBar(r)}${body}</div>`;
}
function wonderHTML(r) {
  const g = PX.guess[r.id], o = shuffleBy(r.o.map((_, i) => i), r.id);
  return `<div class="card"><p class="small muted">${IT() ? 'Prova a indovinare prima di sapere. Non c\'è voto: anche un\'ipotesi sbagliata aiuta a ricordare la risposta.' : 'Guess before you know. No marks: even a wrong guess helps you remember the answer.'}</p>
    <h3 class="big">${esc(t(r.w))}</h3>${o.map(i => `<button class="opt ${g != null ? (i === g ? 'mine' : '') : ''}" data-g="${i}" ${g != null ? 'disabled' : ''}>${esc(t(r.o[i]))}</button>`).join('')}
    ${g == null ? `<button id="gSkip" style="margin-top:8px">${IT() ? 'Non ne ho idea, voglio scoprirlo' : 'No idea, I want to find out'} →</button>`
      : `<div class="fb">${g >= 0 ? (IT() ? '<b>Tieni stretta questa ipotesi.</b> La risposta arriva dopo la lezione.' : '<b>Hold on to that guess.</b> The answer comes after the lesson.') : (IT() ? 'La risposta arriva dopo la lezione.' : 'The answer comes after the lesson.')}</div>${nextBtn(r, 'l')}`}</div>`;
}
function shuffleBy(a, seed) { const f = rng(hashS(seed)); a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const nextBtn = (r, s) => `<button class="pri big" data-st="${s}" style="margin-top:12px">${STEPS[s][0]} ${IT() ? 'Avanti' : 'Next'}: ${t(STEPS[s][1])} →</button>`;
function lessonHTML(r) {
  const d = lessonsDone(), all = stepDone(r, 'l'), ps = r.lec.flatMap(id => lecOf(id).parts.map((p, pi) => ({ l: lecOf(id), p, pi }))), nx = ps.find(x => !partSeen(x.l, x.pi)) || (all ? null : ps[0]);
  const short = r.les.map(i => `<button class="opt ${ps.length || d.includes(LESSONS[i].id) ? '' : 'pri'}" data-les="${i}">${!ps.length && d.includes(LESSONS[i].id) ? '✓ ' : '▶ '}<b>${esc(t(LESSONS[i].t))}</b> · ${LESSONS[i].steps.length} ${IT() ? 'passi' : 'steps'}</button>`).join('');
  return `<div class="card">${ps.length ? `<h3>${IT() ? 'Guarda le lezioni, una parte alla volta' : 'Watch the lessons, one part at a time'}</h3><p class="small muted">${IT() ? 'Ogni parte apre con una curiosità, si ferma per farti trovare una struttura e finisce con una breve verifica.' : 'Each part opens with a curious question, pauses for you to find a structure and ends with a short check.'}</p>
    ${ps.map(x => { const k = keyOf(x.l, x.pi), ok = partOK(x.l, x.pi), st = ok ? 'p' : nextOfPart(x.l, x.pi), v = P_.res[k]; return `${x.pi === 0 && r.lec.length > 1 ? `<h3 style="margin-top:16px">${x.l.ic} ${esc(t(x.l.t))}</h3>` : ''}<div class="lpt ${x === nx ? 'nx' : ''}"><span><b>${ok ? '⭐' : partSeen(x.l, x.pi) ? '✓' : x.pi + 1 + '.'} ${esc(t(x.p.t))}</b><br><span class="small muted">${esc(t(JOURNEY[k].q))}${v != null ? ` · ${v} %` : ''}</span></span><button class="${x === nx ? 'pri' : ''}" data-lh="#/l/${x.l.id}/${st}/${x.pi + 1}">${ok ? '↺ ' + (IT() ? 'Rivedi' : 'Rewatch') : st === 'c' ? '▶ ' + (IT() ? 'Comincia' : 'Start') : '▶ ' + (IT() ? 'Continua' : 'Continue')}</button></div>`; }).join('')}
    <details style="margin-top:12px"><summary>⏱ ${IT() ? 'Ripasso veloce sull\'atlante' : 'Quick recap on the atlas'}</summary>${short}</details>` : `<h3>${IT() ? 'La voce ti guida sulle foto vere' : 'The voice guides you over the real photos'}</h3><p class="small muted">${IT() ? 'Alla fine si torna qui in automatico.' : 'You come back here automatically at the end.'}</p>${short}`}
    ${all ? nextBtn(r, r.g ? 'h' : 'e') : `<button data-st="${r.g ? 'h' : 'e'}" style="margin-top:12px">${IT() ? 'Conosco già l\'argomento, salta' : 'I know this already, skip'} →</button>`}</div>`;
}
function huntHTML(r) {
  if (!hunt || hunt.r !== r.id) newHunt(r);
  if (hunt.i >= hunt.list.length) return `<div class="card ctr"><div class="huge">🎯</div><h3 class="big">${hunt.n}/${hunt.list.length}</h3><p>${hunt.n === hunt.list.length ? (IT() ? 'Tutte trovate: stai leggendo i vetrini, non solo guardandoli.' : 'All found: you are reading slides, not just looking at them.') : (IT() ? 'Quelle sfuggite torneranno per prime nella prossima caccia.' : 'The ones that got away come first in the next hunt.')}</p>
    <div class="row" style="justify-content:center"><button id="hAgain">${IT() ? 'Un\'altra caccia' : 'Another hunt'}</button></div>${nextBtn(r, 'e')}</div>`;
  const [k, lbl] = hunt.list[hunt.i].split('.'), c = CREDITS[k], nm = pinName(k, lbl), h = hunt.hit;
  const dot = (cl, x, y, tx) => `<div class="${cl}" style="left:${x * 100}%;top:${y * 100}%">${tx ? `<span class="${x > .6 ? 'lf' : ''}">${esc(tx)}</span>` : ''}</div>`;
  const near = h != null && (hunt.mk ? pinsOf(k).filter(p => p[0] === lbl).sort((a, b) => Math.hypot(a[1] - hunt.mk[0], a[2] - hunt.mk[1]) - Math.hypot(b[1] - hunt.mk[0], b[2] - hunt.mk[1]))[0] : pinsOf(k).find(p => p[0] === lbl));
  return `<div class="card"><div class="row" style="justify-content:space-between"><span class="muted small">${hunt.i + 1}/${hunt.list.length}${h != null ? ' · ' + esc(t(SL[k].n)) : ''}</span><span class="pill">🎯 ${hunt.n}</span></div>
    <h3 class="big" aria-live="polite">👆 ${IT() ? 'Tocca nella foto' : 'Tap in the photo'}: <span class="hl">${esc(nm)}</span></h3>
    <div class="hst ${h == null ? 'on' : ''}" id="hst" style="aspect-ratio:${c.w}/${c.h};max-width:calc(56vh * ${(c.w / c.h).toFixed(3)})"><img src="${IMG(k)}" alt="${IT() ? 'Micrografia' : 'Micrograph'}">${near ? dot('hring', near[1], near[2], nm) : ''}${hunt.mk ? dot('hdot', hunt.mk[0], hunt.mk[1]) : ''}</div>
    ${h == null ? `<button id="hShow" style="margin-top:10px">${IT() ? 'Mostramelo' : 'Show me'}</button>`
      : h === 'ok' ? `<div class="fb">✨ ${IT() ? 'Proprio lì!' : 'Exactly there!'}</div><button class="pri big" id="hNext" style="margin-top:10px">${IT() ? 'Avanti' : 'Next'} →</button>`
      : h === 'shown' ? `<div class="fb">${IT() ? 'Eccolo. Che cosa lo distingue da ciò che ha intorno?' : 'Here it is. What sets it apart from its surroundings?'}</div><button class="pri big" id="hNext" style="margin-top:10px">${IT() ? 'Visto, avanti' : 'Got it, next'} →</button>`
      : `<div class="fb">${IT() ? 'Qui ce n\'è uno di sicuro. Confrontalo con il punto blu che hai toccato: stesso aspetto?' : 'Here is one for certain. Compare it with the blue dot you tapped: does it look the same?'}</div><div class="row" style="margin-top:10px"><button id="hSame">${IT() ? 'Sì, è la stessa struttura' : 'Yes, the same structure'}</button><button class="pri" id="hNext">${IT() ? 'No, ma ora la riconosco' : 'No, but now I can see it'} →</button></div>`}</div>`;
}
function explainHTML(r) {
  const g = PX.guess[r.id], n = PX.taught[r.id];
  return `<div class="card rev"><div class="small muted">💭 ${esc(t(r.w))}</div><p class="ans"><b>${esc(t(r.o[0]))}.</b> ${esc(t(r.r))}</p>${g > 0 ? `<p class="small muted">${IT() ? 'La tua ipotesi era' : 'Your guess was'}: «${esc(t(r.o[g]))}». ${IT() ? 'Le sorprese si ricordano meglio.' : 'Surprises stick better.'}</p>` : g === 0 ? `<p class="small done">✨ ${IT() ? 'L\'avevi intuito!' : 'You guessed it!'}</p>` : ''}</div>
    <div class="card" style="margin-top:12px"><h3>🗣️ ${IT() ? 'Adesso spiegalo tu' : 'Now you explain it'}</h3><p>${esc(t(r.e))}</p>
    <textarea id="eNote" rows="3" aria-label="${IT() ? 'La tua spiegazione' : 'Your explanation'}" placeholder="${IT() ? 'Scrivi due o tre frasi, oppure dillo ad alta voce…' : 'Write two or three sentences, or say it aloud…'}">${esc(PX.notes[r.id] || '')}</textarea><p class="small muted">${IT() ? 'Quello che scrivi resta solo in questo browser.' : 'What you write stays in this browser only.'}</p>
    <div id="eOut">${n == null ? `<button class="pri big" id="eCmp">${IT() ? 'Confronta con le idee chiave' : 'Compare with the key ideas'}</button>` : ideasHTML(r)}</div></div>`;
}
const ideasHTML = r => `<div class="ideas"><b>${IT() ? 'Quali di queste idee c\'erano nella tua spiegazione?' : 'Which of these ideas were in your explanation?'}</b>${r.i.map((x, i) => `<label><input type="checkbox" data-n="${i}" ${(PX.taught[r.id] || []).includes(i) ? 'checked' : ''}><span>${esc(t(x))}</span></label>`).join('')}</div><div class="keep"><div class="small">🖼️ ${IT() ? 'Un\'immagine da portare via' : 'An image to take away'}</div>${esc(t(r.m))}</div>${nextBtn(r, 'q')}`;
function checkHTML(r) {
  const n = Math.min(8, qOf(r.id).length), v = PX.rq[r.id], nx = nextRoom();
  return `<div class="card ctr"><div class="huge">${roomOK(r) ? '🏅' : '✏️'}</div><h3 class="big">${roomOK(r) ? (IT() ? 'Stanza completata' : 'Room completed') : (IT() ? 'Metti alla prova quello che hai visto' : 'Test what you have seen')}</h3>
    <p class="muted">${n} ${IT() ? 'domande con spiegazione; con il 70 % la stanza è tua.' : 'questions with explanations; 70 % makes the room yours.'} ${v != null ? `${IT() ? 'Miglior risultato' : 'Best score'}: <b>${v} %</b>` : ''}</p>
    <button class="${roomOK(r) ? '' : 'pri'} big" id="rqGo">${roomOK(r) ? (IT() ? 'Rifai la verifica' : 'Take the check again') : (IT() ? 'Inizia la verifica' : 'Start the check')}</button>
    ${roomOK(r) && nx ? `<button class="pri big" data-room="${nx.id}">${nx.ic} ${IT() ? 'Prossima stanza' : 'Next room'}: ${esc(t(nx.n))} →</button>` : ''}
    ${r.cs.length ? `<h3 style="margin-top:20px">🩺 ${IT() ? 'Usalo in reparto: casi collegati' : 'Use it on the ward: related cases'}</h3>${r.cs.map(c => { const i = CASES.findIndex(x => x.id === c); return `<button class="opt" data-cs="${i}">${esc(t(CASES[i].t))}${store.get('cases', {})[c] != null ? ' <span class="done">✓</span>' : ''}</button>`; }).join('')}` : ''}</div>`;
}
function roomBind() {
  const r = roomOf(RM.id); $('rBack').onclick = () => go('home');
  document.querySelectorAll('[data-st]').forEach(b => b.onclick = () => { if (b.dataset.st === 'h' && hunt && hunt.i >= hunt.list.length) hunt = null; openRoom(r.id, b.dataset.st); });
  document.querySelectorAll('[data-room]').forEach(b => b.onclick = () => openRoom(b.dataset.room));
  document.querySelectorAll('[data-les]').forEach(b => b.onclick = () => startLesson(+b.dataset.les));
  document.querySelectorAll('[data-lh]').forEach(b => b.onclick = () => go(b.dataset.lh));
  document.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { PX.guess[r.id] = +b.dataset.g; savePX('guess'); chime('ok'); render(); });
  const on = (id, f) => { const b = $(id); if (b) b.onclick = f; };
  on('gSkip', () => { PX.guess[r.id] = -1; savePX('guess'); openRoom(r.id, 'l'); });
  const hs = $('hst'); if (hs) { const key = hunt.list[hunt.i], [k, lbl] = key.split('.');
    const won = () => { hunt.n++; PX.hf[key] = 1; savePX('hf'); store.set('found', store.get('found', 0) + 1); chime('ok'); };
    const next = () => { hunt.i++; hunt.hit = null; hunt.mk = null; if (hunt.i >= hunt.list.length) { PX.hunted[r.id] = Math.max(PX.hunted[r.id] || 0, hunt.n); savePX('hunted'); } render(); };
    if (hunt.hit == null) hs.onclick = e => { const b = hs.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
      hunt.mk = [x, y]; if (hitPin(k, lbl, x, y, .075)) { hunt.hit = 'ok'; won(); } else { hunt.hit = 'no'; chime('soft'); } render(); };
    on('hShow', () => { hunt.hit = 'shown'; render(); }); on('hNext', next); on('hSame', () => { won(); next(); }); }
  on('hAgain', () => { newHunt(r); render(); });
  const nt = $('eNote'); if (nt) { nt.oninput = () => { PX.notes[r.id] = nt.value; savePX('notes'); };
    document.querySelectorAll('.ideas input').forEach(c => c.onchange = () => { PX.taught[r.id] = [...document.querySelectorAll('.ideas input:checked')].map(x => +x.dataset.n); savePX('taught'); if (PX.taught[r.id].length === 3) chime('ok'); }); }
  on('eCmp', () => { PX.taught[r.id] = []; savePX('taught'); render(); say(t(r.m)); $('eOut').scrollIntoView({ block: 'nearest' }); });
  on('rqGo', () => startRound('room', shuffle(qOf(r.id)).sort((a, b) => (known(a) ? 1 : 0) - (known(b) ? 1 : 0)).slice(0, 8), r.id));
  document.querySelectorAll('[data-cs]').forEach(b => b.onclick = () => { cs = { i: +b.dataset.cs, s: 0, a: null, score: 0 }; go('cases'); });
}
APP.views.room = { html: roomHTML, bind: roomBind };

/* finita una lezione si torna alla sua stanza, alla tappa successiva */
const baseFinish = finishLesson;
finishLesson = function () { const r = ROOMS.find(x => x.les.includes(L.li)); baseFinish(); chime('ok'); if (r) openRoom(r.id, stepDone(r, 'l') ? (r.g ? 'h' : 'e') : 'l'); };
APP.leave = k => { if (k === 'room') hush(); if (k === 'class') leaveClass(); endParty(); };

/* ---------- sosia ---------- */
let tw = null;
function twNew() { tw = { list: shuffle(TWINS.map((_, i) => i)).sort((a, b) => (PX.tw[a] ? 1 : 0) - (PX.tw[b] ? 1 : 0)), i: 0, n: 0, a: null, flip: Math.random() < .5 }; }
function twHTML() {
  const head = `<h2>👯 ${IT() ? 'Sosia' : 'Look-alikes'}</h2>`, ok = Object.keys(PX.tw).length;
  if (!tw) return `<div class="wrap"><div class="card" style="max-width:780px;margin:0 auto">${head}<p>${IT() ? `${TWINS.length} coppie di tessuti che si confondono facilmente. Scegli quello giusto, poi scopri l'indizio che li separa: è così che si allena l'occhio.` : `${TWINS.length} pairs of tissues that are easy to confuse. Choose the right one, then learn the clue that separates them: this is how an eye is trained.`}</p><p class="small muted">${ok}/${TWINS.length} ${IT() ? 'coppie distinte' : 'pairs told apart'}</p><button class="pri big" id="twGo">${IT() ? 'Comincia' : 'Start'}</button></div></div>`;
  if (tw.i >= tw.list.length) return `<div class="wrap"><div class="card ctr"><div class="huge">👯</div><h3 class="big">${tw.n}/${tw.list.length}</h3><p>${IT() ? 'Le coppie sbagliate torneranno per prime.' : 'The pairs you missed will come first next time.'}</p><button class="pri big" id="twGo">${IT() ? 'Ancora' : 'Again'}</button></div></div>`;
  const w = TWINS[tw.list[tw.i]], ks = tw.flip ? [w[1], w[0]] : [w[0], w[1]];
  return `<div class="wrap"><div class="card"><div class="row" style="justify-content:space-between"><span class="muted small">👯 ${tw.i + 1}/${tw.list.length}</span><span class="pill">${tw.n} ✓</span></div><h3 class="big">${esc(t(w[2]))}</h3>
    <div class="twg">${ks.map((k, i) => `<button data-tw="${k}" class="${tw.a ? (k === w[0] ? 'good' : k === tw.a ? 'bad' : '') : ''}" aria-label="${IT() ? 'Foto' : 'Photo'} ${i + 1}"><img src="${IMG(k)}" alt=""><b>${tw.a ? esc(t(SL[k].n)) : (IT() ? 'Foto ' : 'Photo ') + (i + 1)}</b></button>`).join('')}</div>
    ${tw.a ? `<div class="fb">${tw.a === w[0] ? '✨ ' : '🔍 '}${esc(t(w[3]))}</div><button class="pri big" id="twNext" style="margin-top:10px">${IT() ? 'Avanti' : 'Next'} →</button>` : ''}</div></div>`;
}
function twBind() {
  if ($('twGo')) $('twGo').onclick = () => { twNew(); render(); };
  if ($('twNext')) $('twNext').onclick = () => { tw.i++; tw.a = null; tw.flip = Math.random() < .5; if (tw.i >= tw.list.length && tw.n === tw.list.length) party(); render(); $('main').scrollTop = 0; };
  document.querySelectorAll('[data-tw]').forEach(b => b.onclick = () => { if (tw.a) return; const i = tw.list[tw.i]; tw.a = b.dataset.tw; if (tw.a === TWINS[i][0]) { tw.n++; PX.tw[i] = 1; chime('ok'); } else { delete PX.tw[i]; chime('soft'); } savePX('tw'); render(); });
}
APP.views.twins = { html: twHTML, bind: twBind };

/* ---------- quiz a giri: il giro in corso si riprende dopo una pausa ---------- */
qz2 = store.get('qround', null);
if (qz2 && (!Array.isArray(qz2.order) || qz2.order.some(i => !qAt(i)))) qz2 = null;
const saveRound = () => store.set('qround', qz2);
function startRound(kind, order, room) { hush(); qz2 = { kind, room: room || null, order, k: 0, a: null, score: 0, wrong: [] }; saveRound(); $('main').scrollTop = 0; go('quiz'); }
const mixQ = n => { const d = dueQ(), w = wrongQ(), rest = shuffle(ALLQ.filter(i => !PX.qs[i])), old = shuffle(ALLQ.filter(i => PX.qs[i])); return shuffle([...new Set([...d.slice(0, Math.ceil(n * .6)), ...w.slice(0, 3), ...rest, ...old])].slice(0, n)); };
quizHTML = function () {
  const nk = ALLQ.filter(known).length, best = store.get('quizBest', 0) || 0, due = dueQ().length, wr = wrongQ().length;
  if (!qz2) return `<div class="wrap"><div class="card" style="max-width:820px;margin:0 auto"><h2>✏️ Quiz</h2><p>${QUIZ.length} ${IT() ? 'domande con spiegazione,' : 'questions with explanations,'} ${QUIZ.filter(q => q.img).length} ${IT() ? 'su micrografie vere. A giri brevi: ciò che sai torna dopo 1, 3, 7, 16 e 35 giorni, ciò che sbagli torna prima.' : 'on real micrographs. In short rounds: what you know returns after 1, 3, 7, 16 and 35 days, what you miss returns sooner.'}</p>
    <div class="small">${IT() ? 'Domande che sai' : 'Questions you know'} <b style="float:right">${nk}/${QUIZ.length}</b></div><div class="prog" style="margin:4px 0 14px"><i style="width:${nk / QUIZ.length * 100}%"></i></div>
    <div class="row"><button class="pri big" id="qStart">${IT() ? 'Un giro da 10' : 'A round of 10'}</button>${due ? `<button class="big" id="qDue">☀️ ${IT() ? 'Da ripassare oggi' : 'Due today'} (${due})</button>` : ''}${wr ? `<button class="big" id="qWr">🔁 ${IT() ? 'Rivedi gli errori' : 'Review mistakes'} (${wr})</button>` : ''}<button class="big" id="qAll">${IT() ? `Tutte e ${QUIZ.length}` : `All ${QUIZ.length}`}</button></div>
    <h3 style="margin-top:18px">${IT() ? 'Per argomento' : 'By topic'}</h3><div class="row">${ROOMS.filter(r => r.id !== 'fin').map(r => { const q = qOf(r.id); return `<button data-qr="${r.id}">${r.ic} ${esc(t(r.g ? GROUPS.find(g => g.id === r.g).n : r.n))} <span class="muted small">${q.filter(known).length}/${q.length}</span></button>`; }).join('')}</div>
    ${best ? `<p class="small muted" style="margin:14px 0 0">${IT() ? 'Miglior risultato, valido per l\'attestato' : 'Best score, counted for the certificate'}: ${best}/${QUIZ.length}</p>` : ''}</div></div>`;
  const N = qz2.order.length;
  if (qz2.k >= N) { const pct = Math.round(qz2.score / N * 100), r = qz2.room && roomOf(qz2.room), pass = pct >= 70, nx = r && pass && nextRoom();
    return `<div class="wrap"><div class="card"><div class="ctr"><div class="huge">${r ? (pass ? '🏅' : '🌱') : pct >= 80 ? '🌟' : '🌱'}</div><h2>${qz2.score}/${N}</h2><p>${r ? (pass ? (IT() ? 'La stanza è tua!' : 'The room is yours!') : (IT() ? 'Ci sei vicino: rileggi le spiegazioni qui sotto e riprova.' : 'You are close: read the explanations below and try again.')) : (IT() ? 'Ogni errore qui sotto è un ricordo che si sta formando.' : 'Each mistake below is a memory in the making.')}</p></div>
      <div class="row" style="justify-content:center">${r && !pass ? `<button class="pri big" id="qAgain">${IT() ? 'Riprova' : 'Try again'}</button>` : ''}${nx ? `<button class="pri big" data-room="${nx.id}">${nx.ic} ${IT() ? 'Prossima stanza' : 'Next room'}: ${esc(t(nx.n))} →</button>` : ''}${r ? `<button class="big" data-room="${r.id}" data-rs="q">${r.ic} ${IT() ? 'Torna alla stanza' : 'Back to the room'}</button>` : ''}<button class="big ${r ? '' : 'pri'}" id="qHome">${IT() ? 'Altri giri' : 'More rounds'}</button></div>
      ${qz2.wrong.length ? `<h3 style="margin-top:16px">${IT() ? 'Da rivedere' : 'To review'}</h3><ul>${qz2.wrong.map(i => qAt(i)).map(q => `<li style="margin-bottom:8px">${md(t(q.q))} <b>${md(t(q.o[q.c]))}</b><br><span class="small muted">${md(t(q.f))}</span></li>`).join('')}</ul>` : ''}</div></div>`; }
  const q = qAt(qz2.order[qz2.k]), A = qz2.a;
  return `<div class="wrap"><div class="card" style="max-width:820px;margin:0 auto"><div class="row" style="justify-content:space-between"><span class="muted">${qz2.k + 1}/${N}${qz2.room ? ' · ' + esc(t(roomOf(qz2.room).n)) : ''}</span><span class="row"><span class="pill">${qz2.score} ✓</span><button id="qQuit" aria-label="${IT() ? 'Chiudi il giro' : 'Close the round'}">✕</button></span></div>
    <div class="prog" style="margin:8px 0 12px"><i style="width:${qz2.k / N * 100}%"></i></div><h3>${md(t(q.q))}</h3>${q.img ? `<div class="qpin"><img class="qimg" src="${IMG(q.img)}" alt="" data-zoom="1">${q.lbl ? pinsOf(q.img).filter(p => p[0] === q.lbl).map(p => `<div class="hring" style="left:${p[1] * 100}%;top:${p[2] * 100}%"></div>`).join('') : ''}</div>` : ''}
    ${q.o.map((o, j) => `<button class="opt ${A != null ? (j === q.c ? 'good' : j === A ? 'bad' : '') : ''}" data-qo="${j}">${md(t(o))}</button>`).join('')}
    ${A != null ? `<div class="fb" aria-live="polite">${A === q.c ? '✓ ' : '✗ '}${md(t(q.f))}</div><div class="row" style="margin-top:10px"><button class="pri big" id="qNext">${IT() ? 'Avanti →' : 'Next →'}</button>${q.img ? `<button data-open="${q.img}">${IT() ? 'Apri nell\'atlante' : 'Open in atlas'}</button>` : ''}${q.sid ? `<button data-rw="${q.sid}">▶ ${IT() ? 'Rivedi la lezione' : 'Rewatch the lesson'}</button>` : ''}</div>` : ''}</div></div>`;
};
quizBind = function () {
  const on = (id, f) => { const b = $(id); if (b) b.onclick = f; };
  on('qStart', () => startRound('mix', mixQ(10))); on('qAll', () => startRound('all', shuffle(ALLQ))); on('qDue', () => startRound('due', dueQ().slice(0, 12))); on('qWr', () => startRound('wrong', shuffle(wrongQ()).slice(0, 12)));
  on('qQuit', () => { const r = qz2.room; qz2 = null; saveRound(); if (r) openRoom(r, 'q'); else render(); }); on('qHome', () => { qz2 = null; saveRound(); render(); });
  on('qAgain', () => startRound('room', shuffle(qOf(qz2.room)).sort((a, b) => (known(a) ? 1 : 0) - (known(b) ? 1 : 0)).slice(0, 8), qz2.room));
  document.querySelectorAll('[data-qr]').forEach(b => b.onclick = () => startRound('topic', shuffle(qOf(b.dataset.qr))));
  document.querySelectorAll('[data-room]').forEach(b => b.onclick = () => { qz2 = null; saveRound(); openRoom(b.dataset.room, b.dataset.rs); });
  document.querySelectorAll('[data-qo]').forEach(b => b.onclick = () => { if (qz2.a != null) return; qz2.a = +b.dataset.qo; const i = qz2.order[qz2.k], ok = qz2.a === qAt(i).c; if (ok) qz2.score++; else qz2.wrong.push(i); markQ(i, ok); chime(ok ? 'ok' : 'soft'); saveRound(); render(); });
  on('qNext', () => { qz2.k++; qz2.a = null; saveRound(); $('main').scrollTop = 0;
    if (qz2.k >= qz2.order.length) { const p = Math.round(qz2.score / qz2.order.length * 100); if (qz2.room) { const first = !roomOK(roomOf(qz2.room)); PX.rq[qz2.room] = Math.max(PX.rq[qz2.room] || 0, p); savePX('rq'); if (p >= 70 && first) party(); } else if (p >= 80) party(); }
    render(); });
  document.querySelectorAll('[data-rw]').forEach(b => b.onclick = () => { const [l, p] = b.dataset.rw.split('-'); go(`#/l/${l}/p/${+p + 1}`); });
  document.querySelectorAll('[data-zoom]').forEach(b => b.onclick = () => b.classList.toggle('full'));
  document.querySelectorAll('[data-open]').forEach(b => b.onclick = () => { APP.action('sl', b.dataset.open); go('atlas'); });
};
APP.views.quiz = { html: () => quizHTML(), bind: () => quizBind() };

/* ---------- pagina iniziale ---------- */
const dayPhoto = () => { const a = SLIDES.filter(s => !PRINTED.has(s.k)); return a[Math.floor(Date.now() / DAY) * 37 % a.length].k; };
function homeHTML() {
  const p = progress(), nr = nextRoom(), due = dueQ().length, dk = dayPhoto(), ok = ROOMS.filter(roomOK).length, fresh = !Object.keys(PX.guess).length && !p.l && !p.q;
  const bar = (lab, v, max) => `<div style="margin:6px 0"><div class="small">${lab} <b style="float:right">${v}/${max}</b></div><div class="prog"><i style="width:${Math.min(100, v / max * 100)}%"></i></div></div>`;
  const st = nr && STEPS[nextStep(nr)], done = lessonsDone();
  return `<div class="wrap hm"><section class="hero" style="background-image:url('${IMG(nr ? nr.ph : 'ne_cereb')}')"><div>
      <h2>${fresh ? (IT() ? 'Quattro tessuti costruiscono tutto il corpo. Vieni a vederli.' : 'Four tissues build the whole body. Come and see them.') : nr ? `${nr.ic} ${esc(t(nr.n))}` : (IT() ? 'Hai aperto tutte le stanze' : 'You have opened every room')}</h2>
      <p>${nr ? esc(t(nr.w)) : (IT() ? 'Ora tieni viva la memoria: pochi minuti ogni tanto bastano.' : 'Now keep the memory alive: a few minutes now and then are enough.')}</p>
      ${nr ? `<button class="pri big" id="hGo">${fresh ? (IT() ? 'Comincia' : 'Start') : (IT() ? 'Continua' : 'Continue')}: ${st[0]} ${t(st[1])} →</button>` : `<button class="pri big" data-go="quiz">✏️ Quiz →</button>`}</div></section>
    ${due ? `<button class="card warm" id="hWarm"><span class="huge">☀️</span><span><b>${IT() ? 'Riscaldamento' : 'Warm-up'} · ${Math.min(6, due)} ${IT() ? (due === 1 ? 'domanda' : 'domande') : (due === 1 ? 'question' : 'questions')}</b><br><span class="small muted">${IT() ? 'Sono i ricordi che oggi stanno per sbiadire: riprenderli ora li fissa.' : 'These memories are about to fade today: recalling them now makes them stick.'}</span></span></button>` : ''}
    <h3 class="sec">${IT() ? 'Le stanze del corpo' : 'The rooms of the body'} <span class="pill">${ok}/${ROOMS.length}</span></h3>
    <div class="map">${ROOMS.map(r => `<button class="rc ${roomOK(r) ? 'ok' : ''} ${r === nr ? 'nx' : ''}" data-room="${r.id}"><img src="${TH(r.ph)}" alt="" loading="lazy"><b>${r.ic} ${esc(t(r.n))}</b><span class="dots">${roomOK(r) ? `🏅 <span class="small">${PX.rq[r.id]} %</span>` : stepsOf(r).map(s => `<i class="${stepDone(r, s) ? 'dn' : ''}"></i>`).join('')}</span></button>`).join('')}</div>
    <h3 class="sec">${IT() ? 'Il vetrino di oggi' : 'Today\'s slide'}</h3>
    <button class="card today" id="hDay"><img src="${IMG(dk)}" alt="" loading="lazy"><span><span class="big">${esc(t(LOOK[dk]))}</span><br><span class="muted small">${IT() ? 'Guarda per dieci secondi, rispondi fra te e te, poi apri il vetrino.' : 'Look for ten seconds, answer in your head, then open the slide.'} →</span></span></button>
    <div class="two"><button class="card" data-go="class"><b>🎬 ${IT() ? 'Preferisci solo guardare?' : 'Would you rather just watch?'}</b><br><span class="small muted">${IT() ? `Il Corso: ${LECT.length} lezioni in ordine, una dopo l'altra, senza domande.` : `The Course: ${LECT.length} lessons in order, one after another, no questions.`}</span></button><button class="card" data-go="gym"><b>💪 ${IT() ? 'Palestra dell\'occhio' : 'Eye gym'}</b><br><span class="small muted">${IT() ? 'Giochi ed esercizi brevi: riconosci, distingui, conta, ricostruisci.' : 'Short games and exercises: identify, tell apart, count, rebuild.'}</span></button></div>
    <details class="card" style="margin-top:18px" ${p.all ? 'open' : ''}><summary><b>🎓 ${IT() ? 'Progressi, attestato ed elenco delle lezioni' : 'Progress, certificate and lesson list'}</b></summary>
      <div class="grid g2" style="margin-top:12px"><div>${bar(IT() ? 'Lezioni' : 'Lessons', p.l, LESSONS.length)}${bar(IT() ? 'Capitoli del manuale' : 'Manual chapters', p.m, MANUAL.length)}${bar(IT() ? 'Casi clinici' : 'Clinical cases', p.c, CASES.length)}${bar(IT() ? 'Quiz (miglior risultato)' : 'Quiz (best)', p.q, QUIZ.length)}
        <p class="small muted">${IT() ? 'Attestato: tutte le lezioni, i capitoli e i casi, quiz ≥ 80 %.' : 'Certificate: all lessons, chapters and cases, quiz ≥ 80 %.'}</p><button id="cert" ${p.all ? 'class="pri"' : 'disabled style="opacity:.5"'}>🎓 ${IT() ? 'Attestato di completamento' : 'Certificate of completion'}</button></div>
      <div>${LESSONS.map((l, i) => `<button class="opt" data-les="${i}"><b>${i + 1}.</b> ${esc(t(l.t))} <span style="float:right" class="${done.includes(l.id) ? 'done' : ''}">${done.includes(l.id) ? '✓' : '▶'}</span></button>`).join('')}</div></div></details>
    <p class="small muted" style="margin-top:18px">${t(APP.foot)}</p></div>`;
}
APP.views.home = { html: homeHTML, bind() {
  bindHome();
  if ($('hGo')) $('hGo').onclick = () => openRoom(nextRoom().id);
  if ($('hWarm')) $('hWarm').onclick = () => startRound('due', dueQ().slice(0, 6));
  $('hDay').onclick = () => { setSlide(dayPhoto()); go('atlas'); };
  document.querySelectorAll('[data-room]').forEach(b => b.onclick = () => openRoom(b.dataset.room));
} };

/* ---------- palestra ---------- */
APP.views.gym = { html() {
  const g = [['id', '🕵️', tabName('id'), ['Un vetrino senza nome: che cos\'è?', 'An unnamed slide: what is it?']], ['twins', '👯', tabName('twins'), [`${TWINS.length} coppie da non confondere (${Object.keys(PX.tw).length} distinte)`, `${TWINS.length} pairs not to confuse (${Object.keys(PX.tw).length} told apart)`]], ['#/mystery', '🔍', t(['Vetrino misterioso', 'Mystery slide']), ['Dal dettaglio all\'insieme: indovina prima di allontanarti', 'From detail to whole: guess before zooming out']], ['epi', '🧱', tabName('epi'), ['Costruisci un epitelio e scopri dove vive', 'Build an epithelium and see where it lives']], ['blood', '🩸', tabName('blood'), ['Conta i globuli bianchi di uno striscio', 'Count the white cells of a smear']], ['skin', '💉', tabName('skin'), ['Dove arriva l\'ago; come guarisce una ferita', 'Where the needle ends; how a wound heals']], ['#/album', '🖼️', t(['La tua collezione', 'Your collection']), [`${ownedAll().length}/${ALLK.size} vetrini raccolti guardando le lezioni`, `${ownedAll().length}/${ALLK.size} slides collected by watching the lessons`]]];
  return `<div class="wrap"><h2>💪 ${IT() ? 'Palestra dell\'occhio' : 'Eye gym'}</h2><p class="muted">${IT() ? 'Pochi minuti alla volta: l\'occhio si allena con tanti incontri brevi.' : 'A few minutes at a time: the eye learns from many short encounters.'}</p><div class="prac">${g.map(([k, ic, n, d]) => `<button class="card" data-go="${k}"><b>${ic} ${esc(n)}</b><br><span class="small muted">${t(d)}</span></button>`).join('')}</div></div>`; },
  bind() { document.querySelectorAll('[data-go]').forEach(b => b.onclick = () => go(b.dataset.go)); } };

/* ---------- barra: poche voci in vista; gli esercizi stanno nella Palestra ---------- */
TABS.splice(0, TABS.length, 'home', 'class', 'atlas', 'gym', 'cases', 'quiz', 'manual', 'room', 'id', 'twins', 'epi', 'blood', 'skin');
const baseRender = render;
render = function () {
  $('main').classList.toggle('aula', tab === 'class'); baseRender();
  const h = location.hash, on = ['id', 'twins', 'epi', 'blood', 'skin'].includes(tab) || (tab === 'class' && /^#\/(a|album|mystery)\b/.test(h)) ? 'gym' : tab === 'room' || (tab === 'class' && h.startsWith('#/l/')) ? 'home' : tab;
  $('tabs').querySelectorAll('[data-tab]').forEach(b => { b.classList.toggle('on', b.dataset.tab === on); if (b.dataset.tab === on) b.setAttribute('aria-current', 'page'); });
};
/* cambio lingua e voce senza perdere il punto della lezione */
const beatHash = () => { if (tab === 'class' && PL) history.replaceState(null, '', `#/${PL.run ? 'w/' + PL.l.id : 'l/' + PL.l.id + '/p'}/${PL.pi + 1}/${PL.i}`); };
const baseLang = $('bLang').onclick; $('bLang').onclick = () => { beatHash(); baseLang(); };
const restartVoice = () => { $('bVoice').textContent = t(voiceOn ? UI.voiceOn : UI.voiceOff); if ($('bRate')) $('bRate').textContent = '🎙️ ' + fmtRate(rate); if (PL && PL.playing) playBeat(PL.i); };
const baseVoice = $('bVoice').onclick; $('bVoice').onclick = () => { if (tab !== 'class') return baseVoice(); voiceOn = !voiceOn; store.set('voice', voiceOn); if (!voiceOn) stopVoice(); restartVoice(); };

/* ---------- impostazioni: voce, suoni, «guarda prima», azzeramento completo ---------- */
rate = clamp(+store.get('rate', cst.get('rate', 1)) || 1, .5, 2);
const chosenVoice = () => store.get('voice-' + lang, cst.get('vname-' + lang, '')), basePick = pickVoice;
pickVoice = function () { const c = chosenVoice(), v = c && synth && synth.getVoices().find(x => x.name === c); return v || basePick(); };
const langName = c => { try { return new Intl.DisplayNames([lang], { type: 'language' }).of(c); } catch (e) { return c; } };
const openVset = () => $('bSet').click();
drawSet = function () {
  const all = synth ? synth.getVoices().slice() : [], cur = pickVoice(), ch = chosenVoice(), mine = all.filter(v => (v.lang || '').toLowerCase().startsWith(lang)), other = all.filter(v => !mine.includes(v)), by = (a, b) => (a.lang + a.name).localeCompare(b.lang + b.name);
  const opt = v => `<option value="${esc(v.name)}" ${ch === v.name ? 'selected' : ''}>${esc(v.name)} — ${esc(langName(v.lang))}${v.localService === false ? ' ☁️' : ''}</option>`, chk = (id, on, x) => `<label class="chk"><input type="checkbox" id="${id}" ${on ? 'checked' : ''}>${x}</label>`;
  $('set').innerHTML = `<div class="row" style="justify-content:space-between"><h3 style="margin:0">⚙ ${IT() ? 'Voce e impostazioni' : 'Voice and settings'}</h3><button id="vClose" aria-label="${IT() ? 'Chiudi' : 'Close'}">✕</button></div>
    ${all.length ? `<select id="vSel" style="width:100%;margin-top:10px"><option value="">${IT() ? 'Automatica' : 'Automatic'}${cur && !ch ? ' — ' + esc(cur.name) : ''}</option>${mine.length ? `<optgroup label="${esc(langName(lang))}">${mine.sort(by).map(opt).join('')}</optgroup>` : ''}${other.length ? `<optgroup label="${IT() ? 'Altre lingue' : 'Other languages'}">${other.sort(by).map(opt).join('')}</optgroup>` : ''}</select>` : `<p class="small muted">${t(UI.noVoice)}</p>`}
    <label class="small" style="display:block;margin-top:10px">${IT() ? 'Velocità' : 'Speed'}: <b id="rv">${fmtRate(rate)}</b></label><input type="range" id="rSel" min="0.5" max="2" step="0.05" value="${rate}" style="width:100%"><div class="row">${[.75, 1, 1.25, 1.5, 2].map(x => `<button class="small" data-r="${x}">${fmtRate(x)}</button>`).join('')}</div>
    ${chk('sSnd', soundOn, IT() ? 'Suoni' : 'Sounds')}${chk('sLook', S.lookOn, IT() ? 'Nell\'atlante: prima guarda, poi leggi' : 'In the atlas: look first, then read')}
    <div class="row" style="margin-top:12px"><button id="vTest">▶ ${IT() ? 'Prova la voce' : 'Test the voice'}</button><button id="vReset">${IT() ? 'Azzera progressi' : 'Reset progress'}</button></div>`;
  const setR = x => { rate = clamp(x, .5, 2); store.set('rate', rate); $('rv').textContent = fmtRate(rate); $('rSel').value = rate; };
  if ($('vSel')) $('vSel').onchange = e => { store.set('voice-' + lang, e.target.value); restartVoice(); };
  $('rSel').oninput = e => setR(+e.target.value); $('rSel').onchange = restartVoice; $('set').querySelectorAll('[data-r]').forEach(b => b.onclick = () => { setR(+b.dataset.r); restartVoice(); });
  $('vClose').onclick = () => $('set').classList.remove('open');
  $('vTest').onclick = () => { if (PL) { PL.playing = false; updCtrl(); } say(IT() ? 'Ecco come suona questa voce. Le cellule caliciformi producono muco.' : 'This is how this voice sounds. Goblet cells produce mucus.'); };
  $('sSnd').onchange = e => { soundOn = e.target.checked; store.set('sound', soundOn); chime('ok'); };
  $('sLook').onchange = e => { S.lookOn = e.target.checked; store.set('lookOn', S.lookOn); if (tab === 'atlas') render(); };
  $('vReset').onclick = () => { if (!confirm(IT() ? 'Azzerare tutti i progressi?' : 'Reset all progress?')) return;
    ['lessons', 'cases', 'manual', 'quizBest', 'idBest', 'fcBest', 'found', 'room', 'qround', ...Object.keys(PX)].forEach(k => localStorage.removeItem(APP.key + '-' + k)); ['res', 'seen', 'guess', 'taught', 'notes', 'found', 'myst', 'cpos', 'fin', 'rev', 'sched', 'n', 'ok'].forEach(k => localStorage.removeItem('hclass-' + k));
    [PX, P_, X_].forEach(o => Object.keys(o).forEach(k => o[k] = typeof o[k] === 'number' ? 0 : {})); qz2 = null; tw = null; hunt = null; if (tab === 'class') go('#/corso'); else render(); };
};
document.addEventListener('click', e => { if (!e.target.isConnected || e.target.closest('#set,#bSet,#bRate')) return; $('set').classList.remove('open'); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') $('set').classList.remove('open'); });

/* ---------- una volta sola: unisce i progressi delle vecchie «Istologia» e «Istologia in aula» ---------- */
if (store.get('qv', 1) < 2) {
  const best = store.get('quizBest', 0) || 0; if (best) store.set('quizBest', Math.round(best / NQ0 * QUIZ.length));
  const sch = cst.get('sched', {}), fin = cst.get('fin', {});
  LECT.forEach(l => l.parts.forEach((p, pi) => { if (partOK(l, pi)) p.qs.forEach((_, qi) => { const i = QIDX[keyOf(l, pi) + '-' + qi], x = sch[keyOf(l, pi)]; if (!PX.qs[i]) PX.qs[i] = { l: 1 + (x ? x.l : 0), t: x ? x.t : Date.now() }; }); }));
  Object.values(cst.get('rev', {})).forEach(x => { const i = x.s && qidOf(x.s); if (i != null && qAt(i)) PX.qs[i] = { l: 0, t: Date.now() }; }); savePX('qs');
  ROOMS.forEach(r => { if (r.lec.length && r.lec.every(id => (fin[id] || 0) >= 70 && lecOf(id).parts.every((_, pi) => partOK(lecOf(id), pi)))) PX.rq[r.id] = Math.max(PX.rq[r.id] || 0, Math.min(...r.lec.map(id => fin[id]))); }); savePX('rq');
  store.set('qv', 2);
}
syncLessons();

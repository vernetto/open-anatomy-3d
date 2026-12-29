/* Accessi e procedure – flusso dell'applicazione: scelta, preparazione, anatomia, procedura, valutazione. */
window.VAP = window.VAP || {};
(function () {
  const t = VAP.t, L = VAP.L, U = VAP.ui, $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const tt = x => esc(t(x));
  const main = () => $('#main');
  const S = { proc: null, mode: 'training', skipPrep: false, step: 0, prepTab: 0, prep: {}, stages: {}, sim: null, result: null, timers: [] };
  VAP.app = S;
  const TU = VAP.tutor, training = () => S.mode === 'training';
  const once = (key, text, o = { prio: 'replace' }) => { S.spoken ||= new Set(); if (S.spoken.has(key)) return; S.spoken.add(key); TU.say(text, o); };
  const lst = a => a.map(x => t(x)).join('; ');

  function photoHtml(key, cls = '') {
    const p = VAP.photos[key]; if (!p) return '';
    const cr = p.illustration ? t(L('Illustrazione del simulatore', 'Simulator illustration')) : `${p.author || ''} · ${p.license || ''} · Wikimedia Commons`;
    return `<span class="mat-img ${p.illustration ? 'ill' : ''} ${cls}"><img src="${p.src}" alt="" title="${esc(cr)}"></span>`;
  }
  const credit = key => { const p = VAP.photos[key]; return p && !p.illustration ? `<div class="credit">${esc(p.title || '')} – ${esc(p.author || '')}, ${esc(p.license || '')}, Wikimedia Commons</div>` : ''; };

  /* ---------------- intestazione ---------------- */
  function header() {
    $('#brand').innerHTML = `${tt(U.title)} <span>${tt(U.subtitle)}</span>`;
    $('#steps').innerHTML = U.steps.map((s, i) => `<span class="step ${i === S.step ? 'on' : ''}">${tt(s)}</span>`).join('');
    $('#lang').textContent = VAP.lang === 'it' ? '🇬🇧 English' : '🇮🇹 Italiano';
    $('footer').textContent = t(U.footer);
    document.title = `${t(U.title)} – ${t(L('simulatore di procedure infermieristiche', 'nursing procedure simulator'))}`;
  }
  $('#lang').addEventListener('click', () => { VAP.setLang(VAP.lang === 'it' ? 'en' : 'it'); TU.stop(); TU.labels(); S.spoken = new Set(); render(); });

  function render() {
    stopTimers(); header(); TU.setHint(null);
    if (S.kd) { document.removeEventListener('keydown', S.kd); S.kd = null; }
    [renderHome, renderPrep, renderAnatomy, renderProcedure, renderAssessment][S.step]();
    window.scrollTo(0, 0);
  }
  function go(step) { S.step = step; render(); }
  function stopTimers() { S.timers.forEach(clearInterval); S.timers = []; }

  /* ---------------- inizio ---------------- */
  function renderHome() {
    main().innerHTML = `
      <section class="card hero"><h1>${tt(U.heroTitle)}</h1><p>${tt(U.heroText)}</p>
        <p class="tu-intro">👩‍⚕️ ${tt(L('Giulia, la tutor, ti accompagna a voce: ti presenta il caso, ti spiega a che cosa serve il materiale e perché si fa ogni passaggio, ti corregge mentre lavori e, se ti blocchi, ti suggerisce la mossa successiva. Puoi silenziarla dal fumetto in basso a destra: i sottotitoli restano.', 'Giulia, your tutor, guides you by voice: she introduces the case, explains what each piece of equipment is for and why each step is done, corrects you as you work and, if you get stuck, suggests the next move. You can mute her from the bubble at the bottom right: the subtitles stay.'))}</p>
        <div class="modes"><b>${tt(U.mode)}:</b>
          <label class="radio"><input type="radio" name="mode" value="training" ${S.mode === 'training' ? 'checked' : ''}> ${tt(U.training)} <span class="small">– ${tt(U.trainingHint)}</span></label>
          <label class="radio"><input type="radio" name="mode" value="exam" ${S.mode === 'exam' ? 'checked' : ''}> ${tt(U.exam)} <span class="small">– ${tt(U.examHint)}</span></label>
          <label class="skip"><input type="checkbox" id="skipPrep" ${S.skipPrep ? 'checked' : ''}> ${tt(U.skipPrep)}</label>
        </div></section>
      <section class="pcards">${VAP.order.map(id => { const p = VAP.procs[id]; return `
        <article class="pcard" style="--pc:${p.color}">
          ${photoHtml({ venipuncture: 'venip_photo', abg: 'artven', imvg: 'vg_diagram', ngt: 'ng_diagram' }[id], 'pc-photo')}
          <div class="pc-icon">${p.icon}</div><h2>${tt(p.title)}</h2><p>${tt(p.tagline)}</p>
          <p class="small"><b>${tt(L('Scenario', 'Scenario'))}:</b> ${tt(p.scenario.title)}</p>
          <button class="primary" data-start="${id}">${tt(U.start)} →</button>
        </article>`; }).join('')}</section>
      ${historyHtml()}`;
    main().querySelectorAll('input[name=mode]').forEach(r => r.onchange = () => S.mode = r.value === 'exam' ? 'exam' : 'training');
    $('#skipPrep').onchange = e => S.skipPrep = e.target.checked;
    main().querySelectorAll('[data-start]').forEach(b => b.onclick = () => start(b.dataset.start));
  }
  function start(id) {
    S.proc = VAP.procs[id]; S.prep = { equip: new Set(), seq: [], equipDone: null, seqDone: null, special: null, habitus: 'average', needleLen: 38, tubeOrder: [], allen: null };
    S.prepTab = 0; S.sim = null; S.result = null; S.spoken = new Set();
    if (S.stages[id]) { S.stages[id].wrap.remove(); delete S.stages[id]; }
    go(S.skipPrep ? 2 : 1);
  }

  /* ---------------- preparazione ---------------- */
  function scenarioCard() { const p = S.proc; return `<section class="card scen"><h3>${p.icon} ${tt(L('Scenario', 'Scenario'))}: ${tt(p.scenario.title)}</h3><p>${tt(p.scenario.text)}</p></section>`; }
  const SPECIAL = { orderOfDraw: L('Ordine delle provette', 'Order of draw'), allen: L('Test di Allen', 'Allen test'), needleChoice: L('Corporatura e ago', 'Build and needle'), nexIntro: L('Sonda e posizione', 'Tube and position') };
  function renderPrep() {
    const p = S.proc, tabs = [U.equipment, U.sequence, SPECIAL[p.special]];
    const done = [S.prep.equipDone, S.prep.seqDone, S.prep.special];
    main().innerHTML = scenarioCard() + `<nav class="subtabs">${tabs.map((x, i) => `<button class="sub ${i === S.prepTab ? 'on' : ''} ${done[i] ? 'done' : ''}" data-tab="${i}">${i + 1}. ${tt(x)}</button>`).join('')}</nav><section class="card" id="prepBody"></section>`;
    main().querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { S.prepTab = +b.dataset.tab; renderPrep(); });
    [prepEquip, prepSeq, prepSpecial][S.prepTab]($('#prepBody'));
  }
  function nextPrep() { if (S.prepTab < 2) { S.prepTab++; renderPrep(); } else go(2); }

  function prepEquip(box) {
    const p = S.proc, sel = S.prep.equip, locked = !!S.prep.equipDone;
    const order = S.prep.equipOrder ||= p.equipment.map(e => e.id).sort(() => Math.random() - 0.5);
    box.innerHTML = `<h3>${tt(L('Prepara il materiale', 'Prepare the equipment'))}</h3><p>${tt(U.equipIntro)}</p>
      <div class="mats ${locked ? 'locked' : ''}">${order.map(id => { const e = p.equipment.find(x => x.id === id);
        let c = sel.has(id) ? 'on' : ''; if (locked) c = sel.has(id) ? (e.ok ? 'on good' : 'bad') : (e.ok ? 'missed' : 'skip');
        return `<button class="mat ${c}" data-id="${id}" type="button" title="${esc(t(e.desc || ''))}">${photoHtml(e.photo)}<span class="mat-label">${tt(e.label)}</span>${e.desc ? `<span class="mat-i" data-info="${id}" title="${tt(L('Che cos\'è e a che cosa serve', 'What it is and what it is for'))}">i</span>` : ''}</button>`; }).join('')}</div>
      <div class="matinfo" id="matinfo"></div>
      <div class="actions">${locked ? `<button class="primary" id="nx">${tt(U.next)}</button>` : `<button class="primary" id="ok">${tt(U.confirm)}</button>`}</div><div id="fb"></div>`;
    const info = id => { const e = p.equipment.find(x => x.id === id);
      box.querySelector('#matinfo').innerHTML = `<b>${tt(e.label)}</b><br>${tt(e.desc)}${locked && e.ok && e.use ? `<br><b>${tt(L('In questa procedura', 'In this procedure'))}:</b> ${tt(e.use)}` : ''}${locked && !e.ok && e.why ? `<br><b>${tt(L('Qui non serve', 'Not needed here'))}:</b> ${tt(e.why)}` : ''}`;
      TU.say(t(e.label) + '. ' + t(e.desc) + (locked && e.ok && e.use ? ' ' + t(e.use) : '') + (locked && !e.ok && e.why ? ' ' + t(L('Qui però non serve: ', 'But it is not needed here: ')) + t(e.why) : ''), { prio: 'replace', repeatMs: 0 }); };
    box.querySelectorAll('.mat').forEach(b => b.onclick = ev => {
      const id = b.dataset.id;
      if (ev.target.closest('.mat-i')) { ev.stopPropagation(); return info(id); }
      if (locked) return info(id);
      sel.has(id) ? sel.delete(id) : sel.add(id); b.classList.toggle('on');
      const e = p.equipment.find(x => x.id === id);
      if (training() && sel.has(id) && !e.ok) TU.say(L('Mmh… sei sicuro che serva? Tocca la «i» sulla scheda e pensa a che cosa ti serve davvero.', 'Hmm… are you sure you need that? Tap the «i» on the card and think about what you really need.'), { prio: 'replace', key: 'doubt', repeatMs: 4000 });
    });
    if (!locked) once('equip', t(p.scenario.title) + '. ' + t(p.scenario.text) + ' ' + t(L('Cominciamo dal carrello: seleziona tutto il materiale che serve, e niente altro. Se non riconosci un oggetto, tocca la «i»: ti dico che cos\'è.', 'Let us start with the trolley: select all the equipment you need, and nothing else. If you do not recognise an item, tap the «i» and I will tell you what it is.')));
    const fb = () => {
      const miss = p.equipment.filter(e => e.ok && !sel.has(e.id)), wrong = p.equipment.filter(e => !e.ok && sel.has(e.id));
      return `<div class="feedback"><b>${tt(U.feedback)}</b><ul>${!miss.length && !wrong.length ? `<li class="ok">${tt(U.complete)}</li>` : ''}
        ${miss.map(e => `<li class="ko">${tt(U.missing)}: ${tt(e.label)}${e.use ? `<span class="use">${tt(L('A che cosa serve', 'What it is for'))}: ${tt(e.use)}</span>` : ''}</li>`).join('')}
        ${wrong.map(e => `<li class="ko">${tt(U.wrong)}: ${tt(e.label)} – ${tt(e.why)}</li>`).join('')}
        ${p.equipment.filter(e => e.ok && sel.has(e.id)).map(e => `<li class="ok small">✓ ${tt(e.label)}${e.use ? ` – ${tt(e.use)}` : ''}</li>`).join('')}
        ${p.equipment.filter(e => !e.ok && !sel.has(e.id)).map(e => `<li class="ok small">✗ ${tt(L('Giustamente lasciato fuori', 'Rightly left out'))}: ${tt(e.label)} – ${tt(e.why)}</li>`).join('')}</ul>
        <p class="small">${tt(L('Clicca una scheda per rileggere che cos\'è e perché serve (o perché no).', 'Click a card to read again what it is and why it is needed (or not).'))}</p></div>`;
    };
    const equipSpeech = () => {
      const miss = p.equipment.filter(e => e.ok && !sel.has(e.id)), wrong = p.equipment.filter(e => !e.ok && sel.has(e.id));
      if (!miss.length && !wrong.length) return TU.praise() + ' ' + t(L('Il carrello è completo e non c\'è niente di superfluo. Passiamo alla sequenza.', 'The trolley is complete with nothing extra. Let us move on to the sequence.'));
      let x = '';
      if (miss.length) x += t(L('Ti è sfuggito qualcosa. ', 'You missed something. ')) + miss.slice(0, 3).map(e => t(e.label) + ': ' + t(e.use || e.desc)).join(' ') + ' ';
      if (wrong.length) x += t(L('E hai preso qualcosa che non serve. ', 'And you took something you do not need. ')) + wrong.slice(0, 3).map(e => t(e.label) + ': ' + t(e.why)).join(' ');
      return x;
    };
    if (locked) box.querySelector('#fb').innerHTML = fb();
    const ok = box.querySelector('#ok'); if (ok) ok.onclick = () => {
      const good = p.equipment.filter(e => e.ok), right = good.filter(e => sel.has(e.id)).length, wrong = p.equipment.filter(e => !e.ok && sel.has(e.id)).length;
      S.prep.equipDone = { score: Math.max(0, (right - wrong) / good.length), miss: good.length - right, wrong };
      TU.say(equipSpeech(), { prio: 'replace', repeatMs: 0 });
      renderPrep();
    };
    const nx = box.querySelector('#nx'); if (nx) nx.onclick = nextPrep;
  }

  function seqWidget(box, items, model, opts) {
    // items: [{id,label}], model: array di id scelti; opts.locked, opts.correct (array di id), opts.extra (html per elemento)
    const draw = () => {
      const chosen = model.map(id => items.find(i => i.id === id));
      box.innerHTML = `<ol class="seq">${chosen.length ? chosen.map((it, i) => {
        let cls = ''; if (opts.locked) { const ci = opts.correct.indexOf(it.id); cls = ci < 0 ? 'bad' : ci === i ? 'good' : 'partial'; }
        return `<li class="seq-item ${cls}" data-i="${i}"><span class="num">${i + 1}</span>${opts.extra ? opts.extra(it) : ''}<span class="txt">${tt(it.label)}</span>${opts.locked ? '' : `<span class="seq-btns"><button data-up="${i}" title="▲">▲</button><button data-dn="${i}" title="▼">▼</button><button class="del" data-del="${i}" title="✕">✕</button></span>`}</li>`; }).join('') : `<li class="seq-empty">${tt(U.seqEmpty)}</li>`}</ol>
        ${opts.locked ? '' : `<div class="chips">${items.filter(i => !model.includes(i.id)).map(i => `<button class="chip" data-add="${i.id}">${opts.extra ? opts.extra(i) : ''}${tt(i.label)}</button>`).join('')}</div>`}`;
      if (opts.locked) return;
      box.querySelectorAll('[data-add]').forEach(b => b.onclick = () => { model.push(b.dataset.add); draw(); });
      box.querySelectorAll('[data-up]').forEach(b => b.onclick = () => { const i = +b.dataset.up; if (i > 0) [model[i - 1], model[i]] = [model[i], model[i - 1]]; draw(); });
      box.querySelectorAll('[data-dn]').forEach(b => b.onclick = () => { const i = +b.dataset.dn; if (i < model.length - 1) [model[i + 1], model[i]] = [model[i], model[i + 1]]; draw(); });
      box.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { model.splice(+b.dataset.del, 1); draw(); });
    };
    draw();
  }
  /* punteggio di una sequenza: elementi corretti presenti, ordine relativo (sottosequenza crescente più lunga), intrusi */
  function seqScore(model, correct) {
    const idx = model.map(id => correct.indexOf(id)), present = idx.filter(i => i >= 0);
    const lis = (a) => { const d = []; a.forEach(x => { let i = d.findIndex(v => v >= x); if (i < 0) d.push(x); else d[i] = x; }); return d.length; };
    const wrong = idx.filter(i => i < 0).length;
    return Math.max(0, (present.length / correct.length) * 0.5 + (lis(present) / correct.length) * 0.5 - wrong * 0.1);
  }
  function prepSeq(box) {
    const p = S.proc, sq = p.sequence, locked = !!S.prep.seqDone;
    const items = S.prep.seqItems ||= [...sq.steps, ...sq.distractors].sort(() => Math.random() - 0.5);
    const correct = sq.steps.map(s => s.id);
    box.innerHTML = `<h3>${tt(sq.title)}</h3><p>${tt(U.seqIntro)}</p><div id="sq"></div><div class="actions">${locked ? `<button class="primary" id="nx">${tt(U.next)}</button>` : `<button class="primary" id="ok">${tt(U.check)}</button>`}</div><div id="fb"></div>`;
    seqWidget(box.querySelector('#sq'), items, S.prep.seq, { locked, correct });
    if (!locked) once('seq', t(U.seqIntro) + ' ' + t(L('Per ogni passaggio chiediti perché si fa: se non trovi un motivo, forse è un\'azione sbagliata.', 'For each step ask yourself why it is done: if you cannot find a reason, it may be a wrong action.')));
    if (locked) {
      const wrong = S.prep.seq.filter(id => !correct.includes(id)).map(id => sq.distractors.find(d => d.id === id));
      const miss = sq.steps.filter(s => !S.prep.seq.includes(s.id));
      box.querySelector('#fb').innerHTML = `<div class="feedback"><b>${tt(U.feedback)}</b><ul>
        ${S.prep.seqDone.score > 0.98 ? `<li class="ok">${tt(U.seqOk)}</li>` : ''}
        ${miss.map(s => `<li class="ko">${tt(U.seqMissing)}: ${tt(s.label)}${s.why ? `<span class="use">${tt(L('Perché', 'Why'))}: ${tt(s.why)}</span>` : ''}</li>`).join('')}
        ${wrong.map(d => `<li class="ko">${tt(U.seqWrong)}: ${tt(d.label)} – ${tt(d.why)}</li>`).join('')}</ul>
        <p><b>${tt(L('Sequenza corretta, e perché', 'Correct sequence, and why'))}:</b></p><ol class="small">${sq.steps.map(s => `<li>${tt(s.label)}${s.why ? `<span class="seq-why">→ ${tt(s.why)}</span>` : ''}</li>`).join('')}</ol>
        ${S.mode === 'training' ? `<p class="small">${sq.distractors.map(d => `✗ ${tt(d.label)}: ${tt(d.why)}`).join('<br>')}</p>` : ''}</div>`;
      box.querySelector('#nx').onclick = nextPrep;
    } else box.querySelector('#ok').onclick = () => {
      S.prep.seqDone = { score: seqScore(S.prep.seq, correct) };
      const wrong = S.prep.seq.filter(id => !correct.includes(id)).map(id => sq.distractors.find(d => d.id === id)), miss = sq.steps.filter(s => !S.prep.seq.includes(s.id));
      const misplaced = S.prep.seq.filter((id, i) => correct.includes(id) && correct.indexOf(id) !== i).length;
      let x = S.prep.seqDone.score > 0.98 ? TU.praise() + ' ' + t(L('Sequenza perfetta.', 'Perfect sequence.')) : '';
      if (wrong.length) x += t(L('Attenzione a queste azioni, che non vanno fatte. ', 'Careful with these actions, which must not be done. ')) + wrong.slice(0, 2).map(d => t(d.label) + ': ' + t(d.why)).join(' ') + ' ';
      if (miss.length) x += t(L('Hai dimenticato dei passaggi. ', 'You left out some steps. ')) + miss.slice(0, 2).map(s => t(s.label) + (s.why ? ': ' + t(s.why) : '')).join(' ') + ' ';
      if (!wrong.length && !miss.length && misplaced) x += t(L('Ci sono tutti i passaggi, ma alcuni sono fuori posto: guarda la sequenza corretta qui sotto, con il perché di ciascuno.', 'All the steps are there, but some are out of place: look at the correct sequence below, with the reason for each.'));
      TU.say(x, { prio: 'replace', repeatMs: 0 });
      renderPrep();
    };
  }

  function prepSpecial(box) {
    const p = S.proc;
    setTimeout(() => {
      const q = box.querySelector('p'); if (q && !S.prep.special) once('special', t(SPECIAL[p.special]) + '. ' + q.textContent);
      const fb = box.querySelector('.feedback'); if (fb && S.prep.special) once('specialfb:' + JSON.stringify(S.prep.special), fb.textContent.replace(/\s+/g, ' '));
    }, 0);
    if (p.special === 'orderOfDraw') {
      const tubes = VAP.tubes, locked = !!S.prep.special;
      box.innerHTML = `<h3>${tt(SPECIAL.orderOfDraw)}</h3><p>${tt(L('Sono prescritti emocromo, PT/INR, glicemia, elettroliti e funzionalità renale. In che ordine riempi le provette?', 'Full blood count, PT/INR, glucose, electrolytes and renal function are prescribed. In which order do you fill the tubes?'))}</p>
        <div id="sq"></div><div class="actions">${locked ? `<button class="primary" id="nx">${tt(U.next)}</button>` : `<button class="primary" id="ok">${tt(U.check)}</button>`}</div><div id="fb"></div>`;
      const correct = [...tubes].sort((a, b) => a.ord - b.ord).map(x => x.id);
      seqWidget(box.querySelector('#sq'), S.prep.tubeItems ||= [...tubes].sort(() => Math.random() - 0.5), S.prep.tubeOrder, { locked, correct, extra: it => `<span class="tubeic">${VAP.illus.tube(it.cap)}</span>` });
      if (locked) {
        box.querySelector('#fb').innerHTML = `<div class="feedback">${S.prep.special.score > 0.98 ? `<p class="ok">✓ ${tt(L('Ordine corretto.', 'Correct order.'))}</p>` : `<p class="ko">${tt(L('Ordine corretto', 'Correct order'))}: ${correct.map(id => tt(tubes.find(x => x.id === id).label)).join(' → ')}</p>`}
          <p class="small">${tt(L('Perché: il citrato deve essere il primo (dopo le emocolture) perché la coagulazione non sia attivata dal contatto con l\'attivatore delle provette da siero; l\'EDTA (che lega il calcio e contiene potassio) contaminerebbe elettroliti e coagulazione; il fluoruro inibisce gli enzimi. Con l\'ago a farfalla e la provetta del citrato come prima, si scarta prima una provetta per riempire l\'aria del tubicino.',
            'Why: citrate must come first (after blood cultures) so that clotting is not activated by the clot activator of serum tubes; EDTA (which binds calcium and contains potassium) would contaminate electrolytes and clotting; fluoride inhibits enzymes. With a butterfly needle and citrate as the first tube, draw a discard tube first to fill the air in the tubing.'))}</p></div>`;
        box.querySelector('#nx').onclick = nextPrep;
      } else box.querySelector('#ok').onclick = () => { S.prep.special = { score: S.prep.tubeOrder.length === 5 ? seqScore(S.prep.tubeOrder, correct) : seqScore(S.prep.tubeOrder, correct) * 0.8 }; renderPrep(); };
    }
    if (p.special === 'allen') {
      const r = S.prep.allen;
      box.innerHTML = `<h3>${tt(SPECIAL.allen)}</h3><div class="grid2"><div>${VAP.illus.allen(r && r.result)}</div><div>
        <p>${tt(L('Il paziente chiude il pugno per 30 secondi; comprimi radiale e ulnare; apre la mano, che è pallida. Rilascia solo l\'ulnare e cronometra il ritorno del colore.', 'The patient makes a fist for 30 seconds; you compress the radial and ulnar arteries; he opens the hand, which is pale. Release the ulnar artery only and time the return of colour.'))}</p>
        ${r ? '' : `<button class="primary" id="runAllen">${tt(L('Esegui il test', 'Perform the test'))}</button>`}<div id="allenOut"></div></div></div>`;
      const show = () => {
        const out = box.querySelector('#allenOut'), res = S.prep.allen;
        out.innerHTML = `<div class="info"><b>${tt(L('Il colore torna in', 'Colour returns in'))} ${res.sec} s.</b> ${tt(L('Che cosa fai?', 'What do you do?'))}</div>
          <div class="chs">${[['go', L('Test normale: procedo sulla radiale sinistra', 'Normal test: I proceed on the left radial artery')], ['other', L('Test patologico: cambio sito e lo segnalo', 'Abnormal test: I change site and report it')], ['ignore', L('Procedo comunque: è solo un prelievo', 'I proceed anyway: it is just a sample')]].map(([v, l]) => `<button class="chip ${res.choice === v ? 'on' : ''}" data-ch="${v}">${tt(l)}</button>`).join('')}</div>
          ${res.choice ? `<div class="feedback">${res.choice === 'go' ? `<p class="ok">✓ ${tt(L('Corretto: ritorno del colore entro 5–15 s.', 'Correct: colour returns within 5–15 s.'))}</p>` : `<p class="ko">${tt(L('Con un ritorno del colore in 6 s il test è normale: si può procedere. Un test patologico (oltre 15 s) imporrebbe un altro sito.', 'With colour returning in 6 s the test is normal: you can proceed. An abnormal test (over 15 s) would call for another site.'))}</p>`}
            <p class="small">${tt(L('Nota: il test di Allen ha un valore predittivo limitato e non tutte le linee guida lo impongono; segui il protocollo della tua sede. L\'ecografia o la pletismografia/ossimetria del dito sono alternative.', 'Note: the Allen test has limited predictive value and not all guidelines require it; follow your local protocol. Ultrasound or finger plethysmography/oximetry are alternatives.'))}</p>
            <button class="primary" id="nx">${tt(U.next)}</button></div>` : ''}`;
        out.querySelectorAll('[data-ch]').forEach(b => b.onclick = () => { if (res.choice) return; res.choice = b.dataset.ch; S.prep.special = { score: res.choice === 'go' ? 1 : 0 }; show(); });
        const nx = out.querySelector('#nx'); if (nx) nx.onclick = nextPrep;
      };
      const run = box.querySelector('#runAllen');
      if (run) run.onclick = () => { S.prep.allen = { sec: 6, result: 'ok' }; prepSpecial(box); };
      if (r) show();
    }
    if (p.special === 'needleChoice') {
      const H = p.proc.habitus, sel = S.prep;
      box.innerHTML = `<h3>${tt(SPECIAL.needleChoice)}</h3><div class="grid2"><div>${VAP.illus.layers()}</div><div>
        <p><b>${tt(U.habitus)}</b></p><div class="chs">${['lean', 'average', 'obese'].map(h => `<button class="chip ${sel.habitus === h ? 'on' : ''}" data-h="${h}">${tt(U[h])} (${tt(L('sottocute', 'fat'))} ≈ ${H[h]} mm)</button>`).join('')}</div>
        <p><b>${tt(U.needleLen)}</b></p><div class="chs">${[16, 25, 38, 50].map(n => `<button class="chip ${sel.needleLen === n ? 'on' : ''}" data-n="${n}">${n} mm</button>`).join('')}</div>
        <p class="small">${tt(L('La corporatura scelta resta per la procedura. Prova anche l\'ago sbagliato: in 3D vedrai dove finisce il farmaco.', 'The build you choose is kept for the procedure. Try the wrong needle too: in 3D you will see where the drug ends up.'))}</p>
        <button class="primary" id="ok">${tt(U.check)}</button><div id="fb"></div></div></div>`;
      box.querySelectorAll('[data-h]').forEach(b => b.onclick = () => { sel.habitus = b.dataset.h; S.prep.special = null; prepSpecial(box); });
      box.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { sel.needleLen = +b.dataset.n; S.prep.special = null; prepSpecial(box); });
      const ideal = { lean: [25, 38], average: [38], obese: [50, 38] }[sel.habitus];
      box.querySelector('#ok').onclick = () => {
        const good = ideal.includes(sel.needleLen), best = sel.needleLen === ideal[0];
        S.prep.special = { score: best ? 1 : good ? 0.7 : 0 };
        box.querySelector('#fb').innerHTML = `<div class="feedback"><p class="${good ? 'ok' : 'ko'}">${good ? '✓ ' : ''}${tt(L(`Con un sottocute di circa ${H[sel.habitus]} mm`, `With about ${H[sel.habitus]} mm of fat`))}: ${tt(L('ago consigliato', 'recommended needle'))} ${ideal.join(' / ')} mm.</p>
          <p class="small">${tt(L('L\'ago deve attraversare il sottocute ed entrare nel muscolo per almeno 1 cm, senza arrivare all\'osso. 16 mm è da sottocutanea; 25 mm basta solo nelle persone magre.', 'The needle must cross the fat and go at least 1 cm into muscle, without reaching bone. 16 mm is a subcutaneous needle; 25 mm is enough only in lean people.'))}</p>
          <button class="primary" id="nx">${tt(U.next)}</button></div>`;
        box.querySelector('#nx').onclick = nextPrep;
      };
    }
    if (p.special === 'nexIntro') {
      const ans = S.prep.nexq || (S.prep.nexq = {});
      const Q = [
        { id: 'pos', q: L('Posizione della paziente per l\'inserimento?', 'Patient position for insertion?'), opts: [['fowler', L('Seduta (Fowler alta), testa neutra', 'Sitting upright (high Fowler), head neutral')], ['supine', L('Supina, testa estesa', 'Lying flat, head extended')], ['prone', L('Prona', 'Prone')]], ok: 'fowler' },
        { id: 'size', q: L('Sondino per la decompressione gastrica?', 'Tube for gastric decompression?'), opts: [['salem', L('Salem a doppio lume 14–18 Ch', 'Double-lumen sump tube 14–18 Ch')], ['fine', L('Sondino da nutrizione 8 Ch con mandrino', '8 Ch feeding tube with guidewire')], ['foley', L('Catetere di Foley', 'Foley catheter')]], ok: 'salem' },
        { id: 'contra', q: L('Quale di questi è una controindicazione all\'inserimento per via nasale?', 'Which of these contraindicates nasal insertion?'), opts: [['skull', L('Sospetta frattura della base cranica', 'Suspected skull-base fracture')], ['vomit', L('Vomito ripetuto', 'Repeated vomiting')], ['age', L('Età oltre 65 anni', 'Age over 65')]], ok: 'skull' },
      ];
      box.innerHTML = `<h3>${tt(SPECIAL.nexIntro)}</h3><div class="grid2"><div>${Q.map(q => `<p><b>${tt(q.q)}</b></p><div class="chs">${q.opts.map(([v, l]) => `<button class="chip ${ans[q.id] === v ? (S.prep.special ? (v === q.ok ? 'on' : 'badc') : 'on') : (S.prep.special && v === q.ok ? 'okc' : '')}" data-q="${q.id}" data-v="${v}">${tt(l)}</button>`).join('')}</div>`).join('')}
        <div class="actions">${S.prep.special ? `<button class="primary" id="nx">${tt(U.next)}</button>` : `<button class="primary" id="ok">${tt(U.check)}</button>`}</div></div>
        <div><figure class="fig">${photoHtml('ngtube')}<figcaption>${tt(L('Sondino gastrico di grosso calibro (18 Fr).', 'Large-bore stomach tube (18 Fr).'))}${credit('ngtube')}</figcaption></figure></div></div>`;
      box.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { if (S.prep.special) return; ans[b.dataset.q] = b.dataset.v; prepSpecial(box); });
      const ok = box.querySelector('#ok'); if (ok) ok.onclick = () => { S.prep.special = { score: Q.filter(q => ans[q.id] === q.ok).length / Q.length }; prepSpecial(box); };
      const nx = box.querySelector('#nx'); if (nx) nx.onclick = nextPrep;
    }
  }

  /* ---------------- scena 3D condivisa ---------------- */
  function getStage() {
    const p = S.proc; if (S.stages[p.id]) return S.stages[p.id];
    if (!VAP.engine.available()) return null;
    const v = p.proc.view || {};
    const opts = { dir: v.dir, up: v.up, dist: v.dist, cut: p.region === 'head', skinBlur: p.region === 'head' ? 8 : p.region === 'hip' ? 4 : undefined, clipX: p.region === 'hip' ? 2 : undefined, fat: p.region === 'hip' ? p.proc.habitus[S.prep.habitus || 'average'] : undefined, minDist: 60 };
    const st = VAP.sim.Stage(p.region, opts), eng = st.eng;
    const say0 = st.say; st.say = (x, k, ms) => { say0(x, k, ms); if (S.step === 3) TU.react(x, k); };
    let target = null;
    if (v.focus) target = VAP.sim.anchorOf(eng, v.focus);
    if (p.region === 'hip') { const gt = eng.extreme('s267', q => q[0], q => q[1] > 850); target = [gt[0], gt[1] + 55, gt[2] + 5]; }
    if (p.region === 'head') target = [0, 1380, 20];
    if (p.id === 'abg') target = abgSite(eng);
    if (target && (p.id === 'venipuncture' || p.id === 'abg')) {   // si guarda la cute perpendicolarmente sopra il vaso
      const h = eng.skinAbove(target); if (h) { const n = h.normal.toArray(); eng.setView({ target, dir: n }); }
      else eng.setView({ target });
      eng.setHome();
    } else if (target) { eng.setView({ target }); eng.setHome(); }
    S.stages[p.id] = st; return st;
  }

  /* punto della radiale per l'EGA: circa 40 mm sopra il suo estremo distale nel modello (piega del polso) */
  function abgSite(eng) {
    const d = eng.extreme('c1081', q => -q[1]), P = eng.byId.c1081.pos; let best = null, bd = 1e9;
    for (let i = 0; i < P.length; i += 3) { const q = [P[i], P[i + 1], P[i + 2]], e = Math.abs(Math.hypot(q[0] - d[0], q[1] - d[1], q[2] - d[2]) - 40) + Math.max(0, d[1] - q[1]); if (e < bd) { bd = e; best = q; } }
    return best;
  }
  VAP.abgSite = abgSite;

  /* ---------------- anatomia ---------------- */
  function renderAnatomy() {
    const p = S.proc, a = p.anatomy, st = getStage();
    main().innerHTML = scenarioCard() + `<section class="card"><h3>${tt(L('Anatomia', 'Anatomy'))}: ${tt(p.title)}</h3><p>${tt(a.intro)}</p>
      <div class="stage"><div id="cvslot" class="cvslot"></div><aside class="side">
        <h4>${tt(U.layers)}</h4>
        <label class="ctl">${tt(U.skinOp)} <input type="range" id="opSkin" min="0" max="100" value="22"></label>
        <label class="ctl">${tt(U.muscleOp)} <input type="range" id="opMus" min="0" max="100" value="55"></label>
        <div class="chs"><label><input type="checkbox" data-l="bone" checked> ${tt(U.bones)}</label><label><input type="checkbox" data-l="vessels" checked> ${tt(U.vessels)}</label><label><input type="checkbox" data-l="nerve" checked> ${tt(U.nerves)}</label><label><input type="checkbox" id="lab" checked> ${tt(U.labels)}</label></div>
        <h4>${tt(U.keyStructures)}</h4><div class="slist">${a.structures.map(s => `<button class="sitem ${s.role}" data-s="${s.id}"><span class="role">${tt(U[s.role])}</span> <b>${esc(st ? (VAP.lang === 'it' ? st.eng.byId[s.id]?.it : st.eng.byId[s.id]?.en) || s.id : s.id)}</b></button>`).join('')}</div>
        <div class="info" id="sinfo">${tt(U.clickToShow)}</div>
      </aside></div><p class="credit">${tt(U.anatomyCredit)}</p></section>
      <section class="card"><h3>${tt(U.whyItMatters)}</h3><div class="cards2">${a.cards.map(c => `<figure class="ill">${VAP.illus[c.svg]()}<figcaption><b>${tt(c.title)}</b><br>${tt(c.text)}</figcaption></figure>`).join('')}
        ${anatomyPhotos(p)}</div>
        <h4>${tt(U.keyPoints)}</h4><ul>${p.learn.map(l => `<li>${tt(l)}</li>`).join('')}</ul>
        <p class="small"><b>${tt(U.references)}:</b> ${p.refs.map(esc).join(' · ')}</p>
        <div class="actions"><button class="primary" id="goProc">${tt(U.anatomyGo)} →</button></div></section>`;
    $('#goProc').onclick = () => go(3);
    once('anatomy', t(a.intro) + ' ' + t(L('Clicca le strutture chiave nell\'elenco: per ognuna ti dico perché conta. Quando hai capito dove sono bersaglio e pericoli, passa alla procedura.', 'Click the key structures in the list: for each one I will tell you why it matters. When you know where the target and the dangers are, go on to the procedure.')));
    if (!st) { $('#cvslot').innerHTML = `<p class="warn">${tt(U.noWebgl)}</p>`; return; }
    $('#cvslot').appendChild(st.wrap);
    const eng = st.eng, av = VAP.sim.AnatomyView(p, st);
    st.onClick = (x, y) => { const h = eng.pickPart(x, y); if (h) showStruct(h.part.id); };
    st.onDown = null; st.onDrag = null; st.onWheel = null; st.overlays = []; eng.hideNeedle(); eng.clearMarks();
    st.showHint(t(U.rotateHint), true); setTimeout(() => st.showHint('', false), 3500);
    const apply = () => { eng.setOpacity('skin', +$('#opSkin').value / 100); eng.setOpacity('muscle', +$('#opMus').value / 100); av.labels(); st.draw(); };
    $('#opSkin').oninput = apply; $('#opMus').oninput = apply;
    main().querySelectorAll('[data-l]').forEach(c => c.onchange = () => { eng.setLayer(c.dataset.l, c.checked); av.labels(); st.draw(); });
    $('#lab').onchange = e => { av.showLabels.on = e.target.checked; av.labels(); st.draw(); };
    function showStruct(id) {
      const part = eng.byId[id]; if (!part) return;
      eng.highlight(id);
      const s = p.anatomy.structures.find(x => x.id === id);
      $('#sinfo').innerHTML = `<b>${esc(VAP.lang === 'it' ? part.it : part.en)}</b> <i class="small">${esc(part.la || '')}</i><br><span class="small">${tt(VAP.clsName[part.cls] || '')}</span>${s ? `<p>${tt(s.text)}</p>` : ''}`;
      main().querySelectorAll('.sitem').forEach(b => b.classList.toggle('on', b.dataset.s === id));
      st.draw();
      TU.say((VAP.lang === 'it' ? part.it : part.en) + '. ' + (s ? t(s.text) : t(VAP.clsName[part.cls] || '')), { prio: 'replace', repeatMs: 0 });
    }
    main().querySelectorAll('.sitem').forEach(b => b.onclick = () => showStruct(b.dataset.s));
    apply();
  }
  function anatomyPhotos(p) {
    const P = { venipuncture: [['venip_photo', L('Prelievo con sistema sottovuoto: ago e camicia, provetta inserita dopo l\'ingresso in vena.', 'Blood draw with a vacuum system: needle and holder, the tube pushed in after entering the vein.')], ['butterfly', L('Ago a farfalla: utile per vene piccole; con il citrato per primo serve una provetta di scarto.', 'Butterfly needle: useful for small veins; with citrate first you need a discard tube.')]],
      abg: [['artven', L('Sangue venoso (scuro) e arterioso (rosso vivo) in siringa.', 'Venous (dark) and arterial (bright red) blood in syringes.')]],
      imvg: [['vg_diagram', L('Il sito ventrogluteale: cresta iliaca, spina iliaca anteriore superiore, gran trocantere.', 'The ventrogluteal site: iliac crest, anterior superior iliac spine, greater trochanter.')]],
      ngt: [['ng_diagram', L('Percorso del sondino: naso, faringe, esofago, stomaco.', 'Path of the tube: nose, pharynx, oesophagus, stomach.')], ['ng_xray', L('Radiografia: sondino naso-gastrico e tubo endotracheale (frecce). La radiografia conferma la posizione se il pH non basta.', 'X-ray: nasogastric and endotracheal tubes (arrows). An X-ray confirms position when pH is not enough.')]] }[p.id] || [];
    return P.map(([k, c]) => `<figure class="ill photo">${photoHtml(k)}<figcaption>${tt(c)}${credit(k)}</figcaption></figure>`).join('');
  }

  /* ---------------- procedura ---------------- */
  function renderProcedure() {
    const p = S.proc, st = getStage();
    if (!st) { main().innerHTML = `<section class="card"><p class="warn">${tt(U.noWebgl)}</p><button class="primary" id="ga">${tt(U.toAssessment)}</button></section>`; $('#ga').onclick = () => { S.result = null; go(4); }; return; }
    const eng = st.eng;
    eng.clearMarks(); eng.highlight(null); st.labels = []; st.overlays = [];
    eng.setOpacity('skin', 0.22); eng.setOpacity('muscle', 0.5);
    ['bone', 'vessels', 'nerve'].forEach(l => eng.setLayer(l, true));
    main().innerHTML = `<section class="card procedure-card"><div class="proc-head"><h3>${tt(L('Procedura', 'Procedure'))}: ${tt(p.title)}</h3><span class="badge ${S.mode}">${tt(S.mode === 'exam' ? U.exam : U.training)}</span></div>
      <ol class="proc-progress" id="prog"></ol><div class="instr" id="instr"></div>
      <div class="stage"><div id="cvslot" class="cvslot"></div><aside class="side proc-side" id="side"></aside></div><p class="credit">${tt(U.anatomyCredit)}</p></section>`;
    $('#cvslot').appendChild(st.wrap);
    (p.id === 'ngt' ? procNgt : procNeedle)(p, st);
  }
  function progress(labels, cur) { $('#prog').innerHTML = labels.map((l, i) => `<li class="${i < cur ? 'done' : i === cur ? 'current' : ''}"><span class="proc-step-number">${i < cur ? '✓' : i + 1}</span>${tt(l)}</li>`).join(''); }
  function holdBtn(b, fn) {      // pulsante tenuto premuto: ripete
    let h = null; const stop = () => { clearInterval(h); h = null; };
    b.addEventListener('pointerdown', e => { e.preventDefault(); fn(); h = setInterval(fn, 70); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(x => b.addEventListener(x, stop));
  }

  /* ---- prelievo, EGA, intramuscolare ---- */
  function procNeedle(p, st) {
    const eng = st.eng, P = p.proc, R = { tq: false, tqStart: 0, tqSec: 0, tqMax: 0, anchored: false, palp: false, wristExt: false, phase: 0, landmarks: {}, filledTubes: 0, sampleArterial: false, sampleVenous: false,
      pressed: false, bubbles: false, injected: null, ztrack: false, aspirated: false, removed: false, veinsHit: new Set(), flashCol: null, fillT: 0, done: false, firstSite: null, site: null };
    S.R = R;
    const ctl = { mode: S.mode, armed: false, onEvent: (k, kind, text) => { if (training()) TU.react(t(text), kind, 'event'); } };
    if (p.id === 'imvg') { eng.setFat(P.habitus[S.prep.habitus || 'average']); }
    const sim = VAP.sim.NeedleSim(p, st, ctl); S.sim = sim;
    if (p.id === 'imvg') sim.setLen(S.prep.needleLen || 38);
    eng.setVeinDistension(p.id === 'venipuncture' ? 0.5 : 0); eng.setFlash(null); eng.setFill(P.needle.fillLevel ?? 0.6, P.needle.fillColor);
    const labels = { venipuncture: [L('Laccio e scelta della vena', 'Tourniquet and vein'), L('Inserimento', 'Insertion'), L('Provette e chiusura', 'Tubes and finishing')],
      abg: [L('Palpazione', 'Palpation'), L('Puntura', 'Puncture'), L('Campione e compressione', 'Sample and pressure')],
      imvg: [L('Reperi: la mano a «V»', 'Landmarks: the «V» hand'), L('Iniezione', 'Injection'), L('Chiusura', 'Finishing')] }[p.id];
    const instr = {
      venipuncture: [L('<b>Laccio e scelta della vena.</b> Applica il laccio, poi clicca sulla cute sopra la vena che scegli (preferibilmente la <b>mediana del gomito</b>). Regola l\'<b>angolo</b> (15–30°) e la <b>direzione</b> lungo la vena, verso la spalla. Ancora la vena tendendo la cute.', '<b>Tourniquet and vein.</b> Apply the tourniquet, then click on the skin over the vein you choose (preferably the <b>median cubital</b>). Set the <b>angle</b> (15–30°) and the <b>direction</b> along the vein, towards the shoulder. Anchor the vein by pulling the skin taut.'),
        L('<b>Inserimento.</b> Avanza piano (trascina verso l\'alto, rotella o ▲). Guarda il pannello «Che cosa attraversi»: quando la punta è nel lume compare il reflusso scuro nel cono. Fermati lì.', '<b>Insertion.</b> Advance slowly (drag up, wheel or ▲). Watch «What you go through»: when the tip is in the lumen, dark blood appears in the hub. Stop there.'),
        L('<b>Provette e chiusura.</b> Riempi le provette, <b>rilascia il laccio prima di estrarre l\'ago</b>, poi estrai e comprimi a braccio disteso.', '<b>Tubes and finishing.</b> Fill the tubes, <b>release the tourniquet before removing the needle</b>, then remove it and press with the arm straight.')],
      abg: [L('<b>Palpazione.</b> Estendi il polso sul telino, poi attiva «Palpa» e clicca sulla cute: senti dove l\'arteria radiale pulsa di più (1–2 cm sopra la piega del polso, lateralmente al tendine del flessore radiale del carpo).', '<b>Palpation.</b> Extend the wrist over the towel, then turn on «Palpate» and click on the skin: feel where the radial artery pulses most (1–2 cm above the wrist crease, lateral to the flexor carpi radialis tendon).'),
        L('<b>Puntura.</b> Disattiva «Palpa», clicca sul punto, ago a <b>30–45°</b> verso il gomito (contro il flusso). Avanza piano: nell\'arteria la siringa si riempie da sola, rosso vivo, a ogni battito.', '<b>Puncture.</b> Turn off «Palpate», click on the point, needle at <b>30–45°</b> towards the elbow (against the flow). Advance slowly: in the artery the syringe fills by itself, bright red, with each beat.'),
        L('<b>Campione e compressione.</b> Estrai, comprimi almeno 3–5 minuti, espelli le bolle e tappa la siringa.', '<b>Sample and pressure.</b> Remove the needle, press for at least 3–5 minutes, expel bubbles and cap the syringe.')],
      imvg: [L('<b>Reperi.</b> Con «Palpa i reperi» attivo clicca sulla cute sopra la <b>spina iliaca anteriore superiore</b>, il <b>tubercolo della cresta iliaca</b> e il <b>gran trocantere</b>: comparirà la «V» della mano.', '<b>Landmarks.</b> With «Palpate landmarks» on, click on the skin over the <b>anterior superior iliac spine</b>, the <b>tubercle of the iliac crest</b> and the <b>greater trochanter</b>: the «V» of the hand will appear.'),
        L('<b>Iniezione.</b> Disattiva «Palpa», clicca al centro della V, ago a <b>90°</b>, tecnica a Z. Avanza fino al muscolo e premi «Inietta». Se tocchi l\'osso, ritira di 2 mm.', '<b>Injection.</b> Turn off «Palpate», click in the centre of the V, needle at <b>90°</b>, Z-track. Advance into muscle and press «Inject». If you hit bone, withdraw 2 mm.'),
        L('<b>Chiusura.</b> Aspetta 10 s, estrai, rilascia la cute, non massaggiare.', '<b>Finishing.</b> Wait 10 s, withdraw, release the skin, do not rub.')],
    }[p.id];
    /* ---- reperi dell'anca ---- */
    let LM = null;
    if (p.id === 'imvg') {
      const asis = eng.extreme('s268', q => q[2] + q[0] * 0.15, q => q[1] > 930 && q[1] < 1010);
      const gt = eng.extreme('s267', q => q[0], q => q[1] > 850);
      const crestTop = eng.extreme('s268', q => q[1]);
      const tub = eng.extreme('s268', q => q[0] - Math.abs(q[2] - (asis[2] - 55)) * 0.4, q => q[1] > crestTop[1] - 40);
      const sk = q => { const h = eng.skinAbove(q, [1, 0, 0.05]); return h ? h.point.toArray() : q; };
      LM = { asis: { bone: asis, skin: sk(asis), name: L('Spina iliaca anteriore superiore', 'Anterior superior iliac spine') },
        tub: { bone: tub, skin: sk(tub), name: L('Tubercolo della cresta iliaca', 'Tubercle of the iliac crest') },
        gt: { bone: gt, skin: sk(gt), name: L('Gran trocantere', 'Greater trochanter') } };
      const c = [0, 1, 2].map(i => (LM.asis.skin[i] + LM.tub.skin[i] + LM.gt.skin[i] * 0.6) / 2.6);
      LM.site = sk(c); R.palp = true; S.LM = LM;
    }
    /* ---- laccio (anello sul braccio) ---- */
    let tqMesh = null;
    function drawTourniquet() {
      if (tqMesh) { eng.marks.remove(tqMesh); tqMesh = null; }
      if (!R.tq) return;
      const W = eng.W, a = VAP.sim.anchorOf(eng, 'c1254'), A = W.A, s0 = W.O[0] * A[0] + W.O[1] * A[1] + W.O[2] * A[2];
      const sa = a[0] * A[0] + a[1] * A[1] + a[2] * A[2], k = Math.max(6, Math.round((sa - 65 - s0) / W.step)), Sk = eng.skin.userData.S, pts = [];
      for (let j = 0; j <= W.NS; j++) { const jj = j % W.NS, ang = (jj + 0.5) / W.NS * 2 * Math.PI, r = Sk[k * W.NS + jj] + 1.5, s = k * W.step;
        const uu = W.CU[k] + Math.cos(ang) * r, vv = W.CV[k] + Math.sin(ang) * r; pts.push([0, 1, 2].map(i => W.O[i] + A[i] * s + W.U[i] * uu + W.V[i] * vv)); }
      tqMesh = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(q => new THREE.Vector3(...q)), true), 80, 4, 8, true), new THREE.MeshLambertMaterial({ color: 0x3b7dd8 }));
      eng.marks.add(tqMesh);
    }
    function drawLandmarks() {
      if (!LM) return;
      eng.clearMarks();
      const found = Object.keys(R.landmarks);
      found.forEach(k => eng.addDot(LM[k].skin, 0x7b3fb5, 3.2));
      if (found.length === 3) {
        eng.addLine([LM.gt.skin, LM.asis.skin], 0x1d6fb8); eng.addLine([LM.gt.skin, LM.tub.skin], 0x1d6fb8);
        eng.addRing(LM.site, [1, 0, 0], 9, 0x2e9e4b, 0.9);
      }
    }
    /* ---- callback della simulazione ---- */
    ctl.onSiteClick = (x, y) => {
      if (p.id === 'abg' && R.palp) {
        const h = eng.pickSkin(x, y); if (!h) return true;
        const q = h.point.toArray(), n = eng.nearestOnPart('c1081', q), N = h.normal.toArray();
        let d = 99; if (n) { const v = n.p.map((x, i) => x - q[i]), vn = v[0] * N[0] + v[1] * N[1] + v[2] * N[2]; d = Math.hypot(...v.map((x, i) => x - vn * N[i])); }   // distanza laterale dall'arteria
        const lvl = d < 3.5 ? 2 : d < 8 ? 1 : 0;
        eng.clearMarks(); eng.addRing(h.point.toArray(), h.normal.toArray(), lvl === 2 ? 6 : 4, lvl === 2 ? 0xd62828 : lvl === 1 ? 0xf0a500 : 0x8a8f94, 0.9);
        st.say(lvl === 2 ? t(L('Polso forte e netto sotto le dita: l\'arteria è qui.', 'A strong, sharp pulse under your fingers: the artery is here.')) : lvl === 1 ? t(L('Polso debole: sei di lato all\'arteria.', 'Weak pulse: you are beside the artery.')) : t(L('Nessun polso qui.', 'No pulse here.')), lvl === 2 ? 'ok' : lvl === 1 ? 'warn' : 'info', 2500);
        if (lvl === 2) R.palpFound = true;
        R.phase = Math.max(R.phase, 0); refresh(); return true;
      }
      if (p.id === 'imvg' && R.palp) {
        const h = eng.pickSkin(x, y); if (!h) return true;
        const q = h.point.toArray(); let best = null, bd = 1e9;
        ['asis', 'tub', 'gt'].forEach(k => { const d = Math.hypot(...LM[k].skin.map((v, i) => v - q[i])); if (d < bd) { bd = d; best = k; } });
        if (bd < 28) { R.landmarks[best] = true; st.say('✓ ' + t(LM[best].name), 'ok', 2200); }
        else st.say(t(L('Qui senti solo muscolo e adipe: cerca le prominenze ossee.', 'Here you feel only muscle and fat: look for the bony prominences.')), 'info', 2200);
        drawLandmarks(); refresh(); return true;
      }
      return false;
    };
    ctl.onSite = s => {
      R.site = s.entry.toArray();
      if (p.id === 'imvg' && LM) { R.siteDist = Math.hypot(...LM.site.map((v, i) => v - R.site[i])); }
      ctl.armed = true; R.phase = Math.max(R.phase, 1);
      st.showHint(t(U.dragHint), true); setTimeout(() => st.showHint('', false), 3500);
    };
    ctl.onPuncture = s => {
      if (!R.firstSite) R.firstSite = R.site;
      if (p.id === 'venipuncture' && !R.tq) sim.ev('noTq', 'warn', L('Puntura senza laccio: vena poco turgida.', 'Puncture without a tourniquet: the vein is not distended.'));
      if (p.id === 'imvg' && LM && Object.keys(R.landmarks).length < 3) sim.ev('noLm', 'warn', L('Hai punto senza individuare tutti i reperi ossei.', 'You punctured without locating all the bony landmarks.'));
    };
    ctl.onWithdraw = s => {
      if (p.id === 'venipuncture' && R.tq && s.inside && s.inside.cls === 'vein') sim.ev('tqOn', 'bad', L('Hai estratto l\'ago con il laccio ancora stretto: sangue che fuoriesce ed ematoma.', 'You removed the needle with the tourniquet still on: bleeding and a haematoma.'));
      if ((p.id === 'venipuncture' && R.filledTubes >= 5) || (p.id === 'abg' && (R.sampleArterial || R.sampleVenous)) || (p.id === 'imvg' && R.injected)) { R.removed = true; R.phase = 2; sim.st.done = true; eng.hideNeedle(); }
      R.flashCol = null;
    };
    ctl.afterUpdate = (s, an) => {
      const ins = s.inside;
      // vena o arteria che «scappa» se non ancorata / polso non esteso
      const mobile = (p.id === 'venipuncture' && !R.anchored) || (p.id === 'abg' && !R.wristExt);
      if (mobile && ins && (ins.cls === 'vein' || ins.cls === 'artery') && !s.rolled[ins.id] && s.depth < (ins.from + 1.2)) {
        const n = s.normal, d = sim.dir, side = new THREE.Vector3().crossVectors(d, n).normalize().multiplyScalar(3.5);
        eng.shiftPart(ins.id, side.toArray()); s.rolled[ins.id] = true;
        sim.ev('roll:' + s.attempts, 'warn', p.id === 'abg' ? L('L\'arteria è scivolata sotto l\'ago: estendi il polso per fissarla.', 'The artery slid away from the needle: extend the wrist to fix it.') : L('La vena è scivolata via: ancorala tendendo la cute sotto il punto.', 'The vein rolled away: anchor it by pulling the skin taut below the site.'));
        st.say(t(p.id === 'abg' ? L('L\'arteria è scivolata via!', 'The artery slid away!') : L('La vena è rotolata via!', 'The vein rolled away!')), 'warn');
        setTimeout(() => sim.update(), 0); return;
      }
      let col = null;
      if (ins && ins.cls === 'vein') {
        col = 0x5a0f14; R.veinsHit.add(ins.id); s.wasIn = s.wasIn || {}; s.wasIn[ins.id] = s.depth;
        if (p.id === 'venipuncture') { R.inVein = ins.id; R.phase = Math.max(R.phase, 1); if (!s.log.has('inVein:' + s.attempts)) { s.log.add('inVein:' + s.attempts); st.say(t(L('Reflusso scuro nel cono: sei nel lume della ', 'Dark flashback in the hub: you are in the lumen of the ')) + sim.partName(ins.id).toLowerCase() + '.', 'ok'); } }
        if (p.id === 'abg') { st.say(t(L('Sangue scuro, non pulsante, la siringa non si riempie: è una vena.', 'Dark, non-pulsatile blood, the syringe does not fill: it is a vein.')), 'warn'); R.inVeinAbg = true; }
      } else R.inVein = null;
      if (ins && ins.cls === 'artery') {
        col = 0xe0201c;
        if (p.id === 'venipuncture') { sim.ev('artery', 'bad', L(`Puntura arteriosa (${sim.partName(ins.id)}): sangue rosso vivo e pulsante. Estrai e comprimi almeno 5 minuti.`, `Arterial puncture (${sim.partName(ins.id)}): bright red, pulsatile blood. Remove and press for at least 5 minutes.`)); st.say(t(L('Sangue rosso vivo e pulsante: hai punto un\'arteria!', 'Bright red, pulsatile blood: you punctured an artery!')), 'bad', 5000); }
        if (p.id === 'abg' && P.targets.includes(ins.id)) { R.inArtery = true; if (!s.log.has('art:' + s.attempts)) { s.log.add('art:' + s.attempts); st.say(t(L('Rosso vivo e pulsante: la siringa si riempie da sola. Sei nell\'arteria radiale.', 'Bright red and pulsatile: the syringe fills by itself. You are in the radial artery.')), 'ok'); } }
        if (p.id === 'imvg') sim.ev('artery', 'bad', L('L\'ago è in un\'arteria: non iniettare (rischio di iniezione intra-arteriosa).', 'The needle is in an artery: do not inject (risk of intra-arterial injection).'));
      } else R.inArtery = false;
      // vena trapassata
      if (p.id === 'venipuncture' && s.wasIn && !ins?.cls?.match(/vein/) ) {
        const v = an.segments.find(x => x.cls === 'vein' && s.wasIn[x.id] !== undefined && x.to < s.depth - 0.3);
        if (v) { sim.ev('transfix', 'warn', L('Hai trapassato la vena (parete posteriore): ematoma. Angolo troppo ripido o ago spinto troppo.', 'You went through the vein (back wall): haematoma. Angle too steep or needle pushed too far.')); st.say(t(L('Hai trapassato la vena: ritira lentamente finché torna il reflusso.', 'You went through the vein: withdraw slowly until the flashback returns.')), 'warn'); }
      }
      if (ins && ins.cls === 'tendon') st.say(t(L('Resistenza fibrosa: è un tendine, non il bersaglio.', 'Fibrous resistance: it is a tendon, not the target.')), 'warn', 2000);
      R.flashCol = col; eng.setFlash(col);
      if (p.id === 'imvg') R.phase = Math.max(R.phase, s.depth > 0 ? 1 : R.phase);
    };
    /* riempimento animato: provette, siringa arteriosa, iniezione */
    S.timers.push(setInterval(() => {
      const s = sim.st;
      if (R.tq) { R.tqSec = (Date.now() - R.tqStart) / 1000; R.tqMax = Math.max(R.tqMax, R.tqSec); if (training() && R.tqSec > 45 && !R.tqWarned) { R.tqWarned = true; TU.say(L('Attenzione: il laccio è stretto da quasi un minuto. Sbrigati, o rilascialo e riapplicalo fra due minuti.', 'Careful: the tourniquet has been on for almost a minute. Hurry, or release it and reapply it in two minutes.'), { prio: 'high' }); } if (R.tqSec > 60 && !s.log.has('tqLong')) sim.ev('tqLong', 'warn', L('Laccio stretto per più di 1 minuto: emoconcentrazione, valori alterati.', 'Tourniquet on for over 1 minute: haemoconcentration, altered results.')); }
      if (p.id === 'abg' && R.inArtery && R.fillT < 1) { R.fillT = Math.min(1, R.fillT + 0.045 * (1 + 0.6 * Math.sin(Date.now() / 140))); eng.setFill(0.05 + R.fillT * 0.55, 0xd2141c); if (R.fillT >= 1) { R.sampleArterial = true; R.phase = 2; st.say(t(L('Campione arterioso raccolto (1,5 ml). Estrai l\'ago.', 'Arterial sample collected (1.5 ml). Remove the needle.')), 'ok'); } st.draw(); refresh(); }
      if (p.id === 'venipuncture' && R.filling) {
        if (!R.inVein) { R.filling = false; st.say(t(L('Il flusso si è fermato: la punta è uscita dalla vena.', 'Flow stopped: the tip left the vein.')), 'warn'); }
        else { R.fillT += 0.1; if (R.fillT >= 1) { R.fillT = 0; R.filledTubes++; if (R.filledTubes >= 5) { R.filling = false; R.phase = 2; st.say(t(L('Provette riempite. Ora rilascia il laccio, poi estrai l\'ago.', 'Tubes filled. Now release the tourniquet, then remove the needle.')), 'ok'); } } refresh(); }
      }
      if (p.id === 'imvg' && R.injecting) { R.injT = Math.min(1, R.injT + 0.05); eng.setFill(0.45 * (1 - R.injT), 0xfbf3c8); st.draw(); if (R.injT >= 1) { R.injecting = false; st.say(t(L('Iniettato. Aspetta 10 secondi, poi estrai.', 'Injected. Wait 10 seconds, then withdraw.')), 'ok'); R.phase = 2; } refresh(); }
      if (R.flashCol === 0xe0201c) { eng.setFlash(Math.sin(Date.now() / 120) > 0 ? 0xe0201c : 0x9e1010); st.draw(); }
    }, 100));

    /* ---- pannello laterale ---- */
    const side = $('#side');
    const btn = (id, label, cls = '') => `<button id="${id}" class="${cls}" type="button">${label}</button>`;
    side.innerHTML = `
      <div class="status" id="status"></div>
      <div class="devbox" id="devbox"></div>
      <label class="ctl">${tt(U.angle)}: <b id="angV"></b><input type="range" id="ang" min="5" max="90" value="${sim.st.angle}"></label>
      ${p.id !== 'imvg' ? `<label class="ctl">${tt(U.direction)}: <b id="azV"></b><input type="range" id="az" min="-90" max="90" value="0"></label>` : ''}
      <div class="pushbtns"><button class="hold push" id="push" type="button">${tt(U.push)}</button><button class="hold pull" id="pull" type="button">${tt(U.pull)}</button></div>
      <div class="ctrls" id="acts"></div>
      <h4>${tt(U.crossed)}</h4><canvas id="strip" width="300" height="66" class="strip"></canvas><ul class="layers" id="layers"></ul>
      <div id="aheadBox"></div>
      <div class="actions"><button class="primary" id="toAss">${tt(U.toAssessment)} →</button></div>`;
    $('#ang').oninput = e => { sim.setAngle(+e.target.value); refresh(); };
    if ($('#az')) $('#az').oninput = e => { sim.setAz(+e.target.value); refresh(); };
    holdBtn($('#push'), () => sim.advance(0.5)); holdBtn($('#pull'), () => sim.advance(-0.5));
    $('#toAss').onclick = () => { S.result = scoreNeedle(p, R, sim.st); go(4); };
    const kd = e => { if (S.step !== 3) return document.removeEventListener('keydown', kd); if (['ArrowUp', 'w', 'W'].includes(e.key)) { sim.advance(0.5); e.preventDefault(); } if (['ArrowDown', 's', 'S'].includes(e.key)) { sim.advance(-0.5); e.preventDefault(); } };
    S.kd = kd; document.addEventListener('keydown', kd);

    function acts() {
      const s = sim.st, inside = s.depth > 0.3, a = [];
      if (p.id === 'venipuncture') {
        a.push(btn('tq', R.tq ? t(L('Rilascia il laccio', 'Release the tourniquet')) + ` (${Math.round(R.tqSec)} s)` : t(L('Applica il laccio', 'Apply the tourniquet')), R.tq ? 'on' : ''));
        a.push(btn('anchor', (R.anchored ? '✓ ' : '') + t(L('Ancora la vena (tendi la cute)', 'Anchor the vein (pull the skin taut)')), R.anchored ? 'on' : ''));
        if (R.inVein && R.filledTubes < 5) a.push(btn('fill', R.filling ? t(L('Riempimento…', 'Filling…')) + ` ${R.filledTubes}/5` : t(L('Inserisci le provette', 'Push in the tubes')) + ` ${R.filledTubes}/5`));
      }
      if (p.id === 'abg') {
        a.push(btn('wrist', (R.wristExt ? '✓ ' : '') + t(L('Estendi il polso sul telino', 'Extend the wrist over the towel')), R.wristExt ? 'on' : ''));
        a.push(btn('palp', (R.palp ? '● ' : '') + t(L('Palpa il polso radiale', 'Palpate the radial pulse')), R.palp ? 'on' : ''));
        if (R.removed) { a.push(btn('press', (R.pressed ? '✓ ' : '') + t(L('Comprimi 5 minuti', 'Press for 5 minutes')), R.pressed ? 'on' : '')); a.push(btn('bubbles', (R.bubbles ? '✓ ' : '') + t(L('Espelli le bolle e tappa', 'Expel bubbles and cap')), R.bubbles ? 'on' : '')); }
      }
      if (p.id === 'imvg') {
        a.push(btn('palp', (R.palp ? '● ' : '') + t(L('Palpa i reperi ossei', 'Palpate the bony landmarks')) + ` (${Object.keys(R.landmarks).length}/3)`, R.palp ? 'on' : ''));
        a.push(btn('z', (R.ztrack ? '✓ ' : '') + t(L('Tecnica a Z (sposta la cute)', 'Z-track (pull the skin aside)')), R.ztrack ? 'on' : ''));
        a.push(`<label class="ctl">${tt(U.needleLen)}: <select id="nlen" ${inside ? 'disabled' : ''}>${[16, 25, 38, 50].map(n => `<option ${n === sim.st.len ? 'selected' : ''}>${n}</option>`).join('')}</select> mm · ${tt(U.habitus)}: <b>${tt(U[S.prep.habitus || 'average'])}</b></label>`);
        if (inside && !R.injected) { a.push(btn('asp', t(L('Aspira (facoltativo)', 'Aspirate (optional)')))); a.push(btn('inj', t(L('Inietta il farmaco', 'Inject the drug')), 'primary')); }
      }
      if (s.entry) a.push(btn('sidev', t(L('Guarda l\'ago di lato (angolo)', 'Side view of the needle (angle)'))) + btn('homev', t(L('Vista iniziale', 'Initial view'))));
      if (inside) a.push(btn('out', t(U.withdrawAll), 'ghost'));
      if (p.id === 'venipuncture' && R.removed) a.push(btn('press', (R.pressed ? '✓ ' : '') + t(L('Comprimi con la garza, braccio disteso', 'Press with gauze, arm straight')), R.pressed ? 'on' : ''));
      return a.join('');
    }
    function bindActs() {
      const on = (id, f) => { const b = document.getElementById(id); if (b) b.onclick = () => { f(); refresh(); st.draw(); }; };
      on('tq', () => { R.tq = !R.tq; if (R.tq) { R.tqStart = Date.now(); R.tqSec = 0; R.tqUsed = true; } else if (R.inVein) R.releasedInVein = true; eng.setVeinDistension(R.tq ? 1.5 : 0.5); drawTourniquet(); sim.update(); });
      on('anchor', () => { R.anchored = !R.anchored; });
      on('fill', () => { if (!R.filling) { R.filling = true; R.fillT = 0; } });
      on('wrist', () => { R.wristExt = !R.wristExt; });
      on('palp', () => { R.palp = !R.palp; if (!R.palp && p.id === 'abg') eng.clearMarks(); if (p.id === 'imvg') { ctl.armed = !R.palp && !!sim.st.entry; } });
      on('press', () => { R.pressed = true; if (p.id === 'venipuncture' || p.id === 'abg') st.say(t(L('Compressione ferma con la garza. Ben fatto.', 'Firm pressure with gauze. Well done.')), 'ok'); });
      on('bubbles', () => { R.bubbles = true; });
      on('z', () => { R.ztrack = !R.ztrack; });
      on('asp', () => { R.aspirated = true; st.say(t(sim.st.inside && /artery|vein/.test(sim.st.inside.cls) ? L('Sangue nella siringa: sei in un vaso! Estrai, cambia ago e sito.', 'Blood in the syringe: you are in a vessel! Withdraw, change needle and site.') : L('Nessun sangue. Nel sito ventrogluteale l\'aspirazione non è necessaria.', 'No blood. At the ventrogluteal site aspiration is not necessary.')), 'info'); });
      on('inj', () => {
        const s = sim.st, c = s.inside ? s.inside.cls : null;
        R.injected = { cls: c, id: s.inside && s.inside.id, depth: s.depth };
        if (s.nerveHit) sim.ev('injNerve', 'bad', L('Hai iniettato con l\'ago sul nervo: possibile lesione permanente.', 'You injected with the needle on the nerve: possible permanent injury.'));
        if (c === 'fat' || c === 'skin') { sim.ev('subcut', 'bad', L('Il farmaco è finito nel sottocute: ago troppo corto per questa corporatura o non spinto abbastanza.', 'The drug went into the fat: needle too short for this build or not pushed far enough.')); st.say(t(L('Farmaco nel sottocute!', 'Drug in the fat!')), 'bad'); }
        else if (c === 'muscle' && P.targets.includes(s.inside.id)) st.say(t(L('Farmaco nel medio/piccolo gluteo: corretto.', 'Drug in gluteus medius/minimus: correct.')), 'ok');
        else if (c === 'muscle') st.say(t(L('Farmaco in un muscolo, ma non nel medio gluteo: il punto non è quello ventrogluteale.', 'Drug in a muscle, but not gluteus medius: the site is not ventrogluteal.')), 'warn');
        R.injecting = true; R.injT = 0;
      });
      on('out', () => sim.withdrawAll());
      on('sidev', () => sim.sideView()); on('homev', () => { eng.resetView(); });
      const nl = document.getElementById('nlen'); if (nl) nl.onchange = () => { sim.setLen(+nl.value); refresh(); };
    }
    function refresh() {
      const s = sim.st;
      progress(labels, R.phase); $('#instr').innerHTML = t(instr[R.phase]);
      if (R.saidPhase !== R.phase) { TU.say(instr[R.phase], { prio: R.saidPhase === undefined ? 'replace' : 'low', repeatMs: 0 }); R.saidPhase = R.phase; }
      const dv = devOn();
      $('#angV').textContent = Math.round(s.angle) + '°'; $('#ang').disabled = s.depth > 0.3 || dv; if (dv) $('#ang').value = s.angle;
      if ($('#azV')) { $('#azV').textContent = (s.az > 0 ? '+' : '') + Math.round(s.az) + '°'; $('#az').disabled = s.depth > 0.3 || dv; if (dv) $('#az').value = s.az; }
      const tip = s.inside ? (s.inside.id === 'subcutis' ? t(U.fat) : s.inside.id === 'skin' ? t(U.skin) : sim.partName(s.inside.id) + (s.inside.cls === 'vein' || s.inside.cls === 'artery' ? ' (' + t(U.lumen) + ')' : '')) : '—';
      $('#status').innerHTML = `<b>${tt(U.depth)}:</b> ${s.depth.toFixed(1)} mm / ${s.len} mm · ${P.needle.gauge}<br><b>${tt(U.tipIn)}:</b> ${esc(tip)}<br><span class="small">${tt(U.attempts)}: ${s.attempts}${R.tq ? ` · ${tt(L('laccio', 'tourniquet'))} ${Math.round(R.tqSec)} s` : ''}${p.id === 'abg' && R.fillT > 0 ? ` · ${tt(L('campione', 'sample'))} ${(R.fillT * 1.5).toFixed(1)} ml` : ''}</span>`;
      $('#acts').innerHTML = acts(); bindActs();
      const an = sim.an, ah = sim.ahead;
      VAP.sim.drawStrip($('#strip'), an, S.mode === 'training' ? ah : null, s.depth, s.len, sim.partName);
      $('#layers').innerHTML = an && s.depth > 0 ? an.segments.filter(x => x.from < s.depth).map(x => `<li><span class="sw" style="background:${VAP.sim.CLSCOL[x.cls] || '#ccc'}"></span>${esc(sim.partName(x.id))} <span class="small">${x.from.toFixed(1)}–${Math.min(s.depth, x.to).toFixed(1)} mm</span></li>`).join('') : `<li class="small">${tt(s.entry ? L('Avanza l\'ago per vedere gli strati.', 'Advance the needle to see the layers.') : U.pickSite)}</li>`;
      if (S.mode === 'training' && ah && s.entry) {
        const next = ah.segments.filter(x => x.from > s.depth + 0.2 && x.id !== 'subcutis' && x.id !== 'skin').slice(0, 3);
        const nv = ah.nerves.filter(n => n.t > s.depth - 1).sort((a, b) => a.dist - b.dist)[0];
        $('#aheadBox').innerHTML = `<div class="info small"><b>${tt(U.ahead)}</b> (${tt(L('linea tratteggiata', 'dashed line'))}): ${next.length ? next.map(x => `${esc(sim.partName(x.id))} ${tt(L('a', 'at'))} ${(x.from - s.depth).toFixed(1)} mm`).join(' · ') : tt(U.none)}${nv ? `<br>⚡ ${esc(sim.partName(nv.id))}: ${nv.dist < 0.9 ? tt(L('sulla traiettoria!', 'on the path!')) : tt(L('a', 'at')) + ' ' + nv.dist.toFixed(1) + ' mm ' + tt(L('dalla traiettoria', 'from the path'))}` : ''}</div>`;
      } else $('#aheadBox').innerHTML = '';
    }
    ctl.refresh = refresh;
    deviceLink(p, st, sim, R);
    /* suggerimento della tutor se lo studente resta fermo (solo in allenamento) */
    if (training()) TU.setHint(() => {
      const s = sim.st, ang = Math.round(s.angle), [a0, a1] = P.okAngle, inside = s.depth > 0.3;
      if (p.id === 'venipuncture') {
        if (R.removed) return R.pressed ? L('Hai finito. Vai alla valutazione e guarda dove puoi migliorare.', 'You have finished. Go to the assessment and see where you can improve.') : L('Ora premi «Comprimi con la garza»: braccio disteso, due o tre minuti.', 'Now press «Press with gauze»: arm straight, two or three minutes.');
        if (R.filledTubes >= 5) return R.tq ? L('Le provette sono piene. Prima rilascia il laccio, poi estrai l\'ago.', 'The tubes are full. First release the tourniquet, then remove the needle.') : L('Laccio rilasciato: ora estrai l\'ago con «Estrai l\'ago».', 'Tourniquet released: now remove the needle with «Remove the needle».');
        if (R.inVein && !R.filling) return L('Sei in vena: vedi il reflusso scuro. Premi «Inserisci le provette» e tieni fermo l\'ago.', 'You are in the vein: you can see the dark flashback. Press «Push in the tubes» and keep the needle still.');
        if (!R.tq && !s.entry) return L('Cominciamo dal laccio: premi «Applica il laccio», così la vena si gonfia. Da quel momento hai un minuto.', 'Let us start with the tourniquet: press «Apply the tourniquet» so the vein fills. From then on you have one minute.');
        if (!s.entry) return L('Ora clicca sulla cute sopra la vena mediana del gomito: è quella che attraversa in diagonale il centro della piega del gomito.', 'Now click on the skin over the median cubital vein: the one that crosses the middle of the elbow crease diagonally.');
        if (!R.anchored && !inside) return L('Prima di pungere ancora la vena con «Ancora la vena»: tendendo la cute non ti scappa.', 'Before puncturing, anchor the vein with «Anchor the vein»: with the skin taut it will not roll away.');
        if (!inside && (ang < a0 || ang > a1)) return L(`L'angolo ora è ${ang}°: portalo fra 15 e 30° con il cursore.`, `The angle is now ${ang}°: bring it between 15 and 30° with the slider.`);
        if (!inside) return L('È tutto pronto: avanza l\'ago piano, trascinando verso l\'alto o con il tasto ▲, e guarda la striscia «Che cosa attraversi».', 'All set: advance the needle slowly, dragging up or with the ▲ key, and watch the «What you go through» strip.');
        return L('Avanza ancora, a piccoli passi: quando la punta entra nella vena vedi il reflusso scuro nel cono. Se l\'hai superata, ritira piano.', 'Keep advancing in small steps: when the tip enters the vein you see dark flashback in the hub. If you have gone past it, withdraw slowly.');
      }
      if (p.id === 'abg') {
        if (R.removed) return !R.pressed ? L('Ora comprimi il punto per almeno 3–5 minuti: premi «Comprimi 5 minuti».', 'Now press on the site for at least 3–5 minutes: press «Press for 5 minutes».') : !R.bubbles ? L('Resta da espellere le bolle e tappare la siringa, se no i gas risultano falsi.', 'You still need to expel the bubbles and cap the syringe, or the gases will be wrong.') : L('Campione pronto: vai alla valutazione. Ricorda che va analizzato entro 15–30 minuti.', 'Sample ready: go to the assessment. Remember it must be analysed within 15–30 minutes.');
        if (R.sampleArterial) return L('La siringa è piena: estrai l\'ago.', 'The syringe is full: remove the needle.');
        if (!R.wristExt) return L('Comincia estendendo il polso sul telino: l\'arteria sale in superficie e resta ferma.', 'Start by extending the wrist over the towel: the artery comes to the surface and stays still.');
        if (!R.palpFound) return R.palp ? L('Clicca sulla cute del polso dal lato del pollice, 1–2 cm sopra la piega, e cerca il punto dove il polso è più forte.', 'Click on the skin of the wrist on the thumb side, 1–2 cm above the crease, and find where the pulse is strongest.') : L('Attiva «Palpa il polso radiale» e cerca il polso cliccando sulla cute.', 'Turn on «Palpate the radial pulse» and feel for the pulse by clicking on the skin.');
        if (R.palp) return L('Hai trovato il polso. Disattiva «Palpa» e clicca proprio lì per scegliere il punto di puntura.', 'You have found the pulse. Turn off «Palpate» and click right there to choose the puncture site.');
        if (!s.entry) return L('Clicca sul punto dove hai sentito il polso più forte.', 'Click on the point where you felt the strongest pulse.');
        if (!inside && (ang < a0 || ang > a1)) return L(`L'angolo è ${ang}°: per l'arteria radiale serve 30–45°.`, `The angle is ${ang}°: the radial artery needs 30–45°.`);
        if (R.inVeinAbg) return L('Il sangue scuro che non pulsa viene da una vena: ritira e punta un poco più vicino al polso che hai sentito.', 'Dark blood that does not pulse comes from a vein: withdraw and aim a little closer to the pulse you felt.');
        return L('Avanza a piccoli passi: quando sei nell\'arteria la siringa si riempie da sola, rosso vivo, a ogni battito.', 'Advance in small steps: in the artery the syringe fills by itself, bright red, with each beat.');
      }
      if (p.id === 'imvg') {
        if (R.removed) return L('Fatto. Non massaggiare il punto. Vai alla valutazione.', 'Done. Do not rub the site. Go to the assessment.');
        if (R.injecting) return null;
        if (R.injected) return L('Hai iniettato: aspetta qualche secondo, poi estrai con «Estrai l\'ago».', 'You have injected: wait a few seconds, then withdraw with «Remove the needle».');
        const miss = ['asis', 'tub', 'gt'].filter(k => !R.landmarks[k]);
        if (miss.length) return L('Ti manca da palpare: ' + miss.map(k => LM[k].name.it.toLowerCase()).join(', ') + '. Clicca sulla cute sopra quella prominenza ossea.', 'You still need to palpate: ' + miss.map(k => LM[k].name.en.toLowerCase()).join(', ') + '. Click on the skin over that bony prominence.');
        if (R.palp) return L('Hai tutti i reperi e la V è disegnata. Disattiva «Palpa i reperi ossei» e clicca al centro del cerchio verde.', 'You have all the landmarks and the V is drawn. Turn off «Palpate the bony landmarks» and click in the centre of the green circle.');
        if (!s.entry) return L('Clicca al centro della V, nel cerchio verde.', 'Click in the centre of the V, inside the green circle.');
        if (!R.ztrack && !inside) return L('Prima di pungere attiva la tecnica a Z: sposta la cute di due o tre centimetri.', 'Before puncturing, use the Z-track: pull the skin two or three centimetres aside.');
        if (!inside && ang < a0) return L(`L'ago è a ${ang}°: per l'intramuscolo va a 90°.`, `The needle is at ${ang}°: an intramuscular injection goes in at 90°.`);
        if (!inside) return L('Avanza con un gesto deciso fino al muscolo.', 'Advance with a firm movement into the muscle.');
        if (s.inside && s.inside.cls === 'muscle' && P.targets.includes(s.inside.id)) return L('Sei nel medio gluteo: premi «Inietta il farmaco».', 'You are in gluteus medius: press «Inject the drug».');
        if (s.inside && (s.inside.cls === 'fat' || s.inside.cls === 'skin')) return L('Sei ancora nel sottocute: avanza fino al muscolo. Se l\'ago è tutto dentro e non ci arrivi, era troppo corto per questa corporatura.', 'You are still in the fat: advance into the muscle. If the needle is all the way in and you cannot reach it, it was too short for this build.');
        return L('Continua ad avanzare fino al medio gluteo.', 'Keep advancing into gluteus medius.');
      }
      return null;
    });
    if (p.id === 'imvg') drawLandmarks();
    st.showHint(t(p.id === 'imvg' ? L('Clicca sulle prominenze ossee per palparle', 'Click on the bony prominences to palpate them') : U.pickSite), true); setTimeout(() => st.showHint('', false), 4000);
    sim.update(); refresh();
  }

  /* ---- siringa reale con sensori (js/device.js): pannello, calibrazione, letture → simulazione ---- */
  const devOn = () => !!(VAP.device && VAP.device.connected && VAP.device.cal);
  function deviceLink(p, st, sim, R) {
    const D = VAP.device, box = $('#devbox'); if (!D || !box) return;
    const P = p.proc, cl = (x, a, b) => Math.max(a, Math.min(b, x));
    const toward = p.id === 'imvg' ? L('verso i piedi del paziente', 'towards the patient\'s feet') : L('verso la spalla', 'towards the shoulder');
    function draw() {
      $('#side').classList.toggle('dev-on', devOn());
      if (!D.connected) {
        box.innerHTML = `<details class="dev"><summary>🖊️ ${tt(L('Siringa reale con sensori', 'Real syringe with sensors'))}</summary>
          <p class="small">${tt(L('Collega la siringa con i sensori al computer (USB) e usala sul braccio di silicone: inclinazione e profondità arrivano qui. Senza hardware puoi provare il sensore simulato.', 'Connect the sensor syringe to the computer (USB) and use it on the silicone arm: tilt and depth come through here. Without hardware you can try the simulated sensor.'))}</p>
          <button id="devSer" type="button">🔌 ${tt(L('Collega la siringa (USB)', 'Connect the syringe (USB)'))}</button><button id="devSim" type="button">🧪 ${tt(L('Sensore simulato', 'Simulated sensor'))}</button>
          ${D.error ? `<p class="warn small">${esc(D.error)}</p>` : ''}</details>`;
        box.querySelector('#devSer').onclick = async () => { try { await D.connectSerial(); } catch (e) { D.error = e.message; draw(); } };
        box.querySelector('#devSim').onclick = () => D.startSim();
        return;
      }
      box.innerHTML = `<div class="dev on"><b>🖊️ ${tt(D.source === 'sim' ? L('Sensore simulato', 'Simulated sensor') : L('Siringa collegata', 'Syringe connected'))}</b> <span class="small" id="devRate"></span>
        <div id="devVal" class="small"></div>
        <button id="devCal" type="button" class="${D.cal ? '' : 'primary'}">${tt(D.cal ? L('Ricalibra', 'Recalibrate') : L('Calibra', 'Calibrate'))}</button><button id="devOff" type="button" class="ghost">${tt(L('Scollega', 'Disconnect'))}</button></div>`;
      box.querySelector('#devCal').onclick = calWizard;
      box.querySelector('#devOff').onclick = () => D.disconnect();
      values();
    }
    function values() {
      const v = box.querySelector('#devVal'), r = box.querySelector('#devRate'), x = D.last; if (!v) return;
      r.textContent = D.rate ? `· ${D.rate} ${t(L('letture/s', 'readings/s'))}` : `· ${t(L('in attesa di dati…', 'waiting for data…'))}`;
      v.innerHTML = !x ? '' : !D.cal ? tt(L('Da calibrare: premi «Calibra».', 'Needs calibration: press «Calibrate».'))
        : `${tt(U.angle)}: <b>${Math.round(x.angle)}°</b> · ${tt(U.direction)}: <b>${x.az > 0 ? '+' : ''}${Math.round(x.az)}°</b> · ${tt(U.depth)}: <b>${x.d.toFixed(1)} mm</b>${x.c ? ` · ${tt(L('contatto', 'contact'))}: <b>${esc(x.c)}</b>` : ''}`;
    }
    function calWizard() {
      const m = document.createElement('div'); m.className = 'devcal'; document.body.appendChild(m);
      let qA = null;
      const steps = [
        L(`<b>Posa 1 di 2.</b> Appoggia la siringa <b>piatta sulla cute</b>, lungo la vena, con la punta ${t(toward)}. Tienila ferma e premi «Registra».`, `<b>Pose 1 of 2.</b> Lay the syringe <b>flat on the skin</b>, along the vein, with the tip ${t(toward)}. Hold it still and press «Record».`),
        L('<b>Posa 2 di 2.</b> Tieni la siringa <b>perpendicolare alla cute, punta in giù</b>, ferma, e premi «Registra».', '<b>Pose 2 of 2.</b> Hold the syringe <b>perpendicular to the skin, tip down</b>, still, and press «Record».')];
      const show = i => {
        m.innerHTML = `<div class="devcal-box"><h3>${tt(L('Calibrazione della siringa', 'Syringe calibration'))}</h3><p>${t(steps[i])}</p>
          <p class="small">${tt(L('Il braccio di silicone deve stare fermo sulla sua base, con la cute del punto di puntura rivolta verso l\'alto.', 'The silicone arm must stay still on its base, with the skin of the puncture site facing up.'))}</p>
          <button class="primary" id="cRec" type="button">${tt(L('Registra', 'Record'))}</button><button id="cX" type="button">${tt(L('Annulla', 'Cancel'))}</button><p id="cMsg" class="small"></p></div>`;
        m.querySelector('#cX').onclick = () => m.remove();
        m.querySelector('#cRec').onclick = async () => {
          const b = m.querySelector('#cRec'); b.disabled = true; m.querySelector('#cMsg').textContent = t(L('Tieni ferma la siringa…', 'Hold the syringe still…'));
          const q = await D.sampleQ(400);
          if (!q) { m.querySelector('#cMsg').textContent = t(L('Nessun dato dalla siringa: controlla il collegamento.', 'No data from the syringe: check the connection.')); b.disabled = false; return; }
          if (i === 0) { qA = q; TU.say(steps[1], { prio: 'replace', repeatMs: 0 }); return show(1); }
          const c = D.calibrate(qA, q); m.remove();
          if (c.quality < 0.8) TU.say(L('Le due pose non mi convincono: la siringa non era piatta nella prima o verticale nella seconda. Ripeti la calibrazione.', 'I am not convinced by the two poses: the syringe was not flat in the first or vertical in the second. Repeat the calibration.'), { prio: 'replace', repeatMs: 0 });
          else TU.say(L('Calibrazione fatta. Ora scegli sullo schermo il punto d\'ingresso con un clic, poi lavora con la siringa vera: angolo e profondità li leggo io.', 'Calibration done. Now pick the entry point on the screen with a click, then work with the real syringe: I read the angle and the depth.'), { prio: 'replace', repeatMs: 0 });
          draw(); refresh2();
        };
        TU.say(steps[i], { prio: 'replace', repeatMs: 0 });
      };
      show(0);
    }
    const refresh2 = () => sim.update();
    /* letture → simulazione, 20 volte al secondo */
    let lastD = 0, lastC = null, warned = false, tick = 0;
    S.timers.push(setInterval(() => {
      if (++tick % 4 === 0) values();
      if (!devOn() || !D.last || D.last.angle == null) return;
      const x = D.last, s = sim.st; let changed = false;
      if (s.depth <= 0.5) {
        const a = Math.round(cl(x.angle, 5, 90) * 2) / 2, z = Math.round(cl(x.az, -90, 90) * 2) / 2;
        if (Math.abs(a - s.angle) >= 0.5 || Math.abs(z - s.az) >= 0.5) { s.angle = a; s.az = z; changed = true; }
      }
      if (!s.entry) { if (x.d > 1 && !warned) { warned = true; TU.say(L('Prima di pungere scegli sullo schermo, con un clic, il punto d\'ingresso che corrisponde a quello del braccio di silicone.', 'Before puncturing, click on the screen to choose the entry point matching the one on the silicone arm.'), { prio: 'high' }); } if (changed) sim.update(); return; }
      if (Math.abs(x.d - lastD) > 0.15) {
        if (x.d < 0.3 && s.depth > 1) sim.withdrawAll(); else sim.advance(x.d - s.depth);
        lastD = x.d; changed = false;
      }
      if (changed) sim.update();
      if (x.c !== lastC) {
        lastC = x.c;
        if (x.c === 'nerve') st.say('⚡ ' + t(L('Contatto con il nervo nel braccio di silicone: scossa! Estrai subito l\'ago.', 'Contact with the nerve in the silicone arm: shock! Remove the needle at once.')), 'bad', 5000);
        else if (x.c === 'artery') st.say(t(L('Contatto con l\'arteria del braccio di silicone.', 'Contact with the artery of the silicone arm.')), p.id === 'abg' ? 'ok' : 'bad', 4000);
        else if (x.c === 'vein') st.say(t(L('Contatto con la vena del braccio di silicone.', 'Contact with the vein of the silicone arm.')), p.id === 'venipuncture' ? 'ok' : 'warn', 4000);
      }
    }, 50));
    const off = D.onChange(() => { if (S.step === 3 && document.body.contains(box)) { draw(); if (D.connected && !D.cal) TU.say(L('Siringa collegata. Prima di cominciare va calibrata: premi «Calibra» e segui le due pose.', 'Syringe connected. Before starting it needs calibrating: press «Calibrate» and follow the two poses.'), { prio: 'replace' }); } else off(); });
    draw();
  }

  /* ---- sondino naso-gastrico ---- */
  function procNgt(p, st) {
    const eng = st.eng, ctl = { mode: S.mode };
    eng.setOpacity('skin', 0.1); eng.setOpacity('muscle', 0.35);
    const sim = VAP.sim.NgtSim(p, st, ctl); S.sim = sim; const s = sim.st;
    const R = { verify: [], fixed: false, xray: false, phase: 0, aimFirst: null, passedWith: null };
    S.R = R;
    eng.setView({ dir: [-1, 0.08, 0.15], target: [0, 1405, 30], dist: 1000 });
    const labels = [L('Misura NEX', 'NEX measurement'), L('Inserimento', 'Insertion'), L('Verifica e fissaggio', 'Check and secure')];
    const instr = [L('<b>Misura NEX.</b> Clicca in ordine la <b>punta del naso</b>, il <b>lobo dell\'orecchio</b> e il <b>processo xifoideo</b>: la lunghezza sarà segnata sulla sonda.', '<b>NEX measurement.</b> Click in order the <b>tip of the nose</b>, the <b>earlobe</b> and the <b>xiphoid process</b>: the length will be marked on the tube.'),
      L('<b>Inserimento.</b> Scegli la <b>direzione</b> (parallela al palato, verso la nuca), poi avanza (trascina in alto, rotella o ▲). Alla faringe: <b>flessione del capo</b> e <b>«Deglutisca!»</b>, e avanza mentre deglutisce. Fermati al segno.', '<b>Insertion.</b> Choose the <b>direction</b> (parallel to the palate, towards the back of the head), then advance (drag up, wheel or ▲). At the pharynx: <b>flex the head</b> and <b>«Swallow!»</b>, and advance while she swallows. Stop at the mark.'),
      L('<b>Verifica e fissaggio.</b> Scegli come verificare la posizione prima di usare il sondino, poi fissalo e documenta.', '<b>Check and secure.</b> Choose how to check the position before using the tube, then secure it and document.')];
    const side = $('#side');
    side.innerHTML = `<div class="monitor" id="mon"></div><div class="status" id="status"></div>
      <div class="gauge"><span class="glab">${tt(L('Resistenza', 'Resistance'))}</span><div class="gz"><div class="zg"></div><div class="zy"></div><div class="zr"></div><div class="gfill" id="gfill"></div></div><span class="gval" id="gval"></span></div>
      <label class="ctl">${tt(L('Direzione della sonda rispetto al palato', 'Tube direction relative to the palate'))}: <b id="aimV"></b><input type="range" id="aim" min="0" max="45" value="${s.aim}"></label>
      <div class="pushbtns"><button class="hold push" id="push" type="button">${tt(U.push)}</button><button class="hold pull" id="pull" type="button">${tt(U.pull)}</button></div>
      <div class="ctrls" id="acts"></div><div id="verify"></div>
      <div class="actions"><button class="primary" id="toAss">${tt(U.toAssessment)} →</button></div>`;
    $('#aim').oninput = e => { if (s.s > 10) return; s.aim = +e.target.value; refresh(); };
    // registra direzione iniziale e condizioni al bivio faringeo a ogni avanzamento (pulsanti, trascinamento, rotella, tastiera)
    const adv0 = sim.advance;
    sim.advance = mm => {
      const before = s.s; adv0(mm);
      if (s.phase !== 'insert') return;
      if (R.aimFirst === null && s.s > 0) R.aimFirst = s.aim;
      if (before < sim.sJ && s.s >= sim.sJ) R.passedWith = { swallow: Date.now() < s.swallowUntil + 300, flexed: s.flexed, branch: s.branch };
    };
    holdBtn($('#push'), () => { if (s.phase === 'insert') sim.advance(2.5); });
    holdBtn($('#pull'), () => sim.advance(-2.5));
    $('#toAss').onclick = () => { S.result = scoreNgt(p, R, s, sim); go(4); };
    const kd = e => { if (S.step !== 3) return document.removeEventListener('keydown', kd); if (['ArrowUp', 'w', 'W'].includes(e.key)) { sim.advance(2.5); e.preventDefault(); } if (['ArrowDown', 's', 'S'].includes(e.key)) { sim.advance(-2.5); e.preventDefault(); } if (e.key === ' ') { sim.swallow(); e.preventDefault(); } };
    S.kd = kd; document.addEventListener('keydown', kd);
    ctl.onEvent = (k, kind, text) => { if (training()) TU.react(t(text), kind, 'event'); };
    S.timers.push(setInterval(() => sim.tick(), 200));
    function acts() {
      const a = [];
      if (s.phase === 'nex') { if (s.nexLen) a.push(`<button id="go" class="primary">${tt(L('Lubrifica e inizia l\'inserimento', 'Lubricate and start inserting'))}</button>`); a.push(`<button id="renex">${tt(L('Rifai la misura', 'Measure again'))}</button>`); }
      if (s.phase === 'insert') {
        a.push(`<button id="flex" class="${s.flexed ? 'on' : ''}">${s.flexed ? '✓ ' : ''}${tt(L('Flessione del capo (mento al petto)', 'Flex the head (chin to chest)'))}</button>`);
        a.push(`<button id="sw" class="${Date.now() < s.swallowUntil ? 'on' : ''}">${tt(L('«Deglutisca!» (sorso d\'acqua) – barra spaziatrice', '«Swallow!» (sip of water) – space bar'))}</button>`);
        a.push(`<button id="out" class="ghost">${tt(L('Ritira la sonda', 'Pull the tube out'))}</button>`);
        if (s.nexLen && s.s >= s.nexLen * 10 - 25) a.push(`<button id="atmark" class="primary">${tt(L('Sono al segno: verifica la posizione', 'At the mark: check the position'))}</button>`);
      }
      return a.join('');
    }
    function verifyHtml() {
      if (s.phase !== 'verify') return '';
      const M = [['ph', L('Aspira con la siringa enterale e misura il pH', 'Aspirate with the enteral syringe and test the pH')], ['xray', L('Chiedi una radiografia', 'Request an X-ray')], ['whoosh', L('Insuffla aria e ausculta l\'epigastrio', 'Inject air and listen over the epigastrium')], ['water', L('Immergi l\'estremità in acqua', 'Put the end in water')]];
      return `<h4>${tt(L('Come verifichi la posizione?', 'How do you check the position?'))}</h4><div class="ctrls">${M.map(([k, l]) => `<button data-v="${k}" class="${R.verify.includes(k) ? 'on' : ''}">${tt(l)}</button>`).join('')}</div>
        <div id="vout">${R.vout || ''}</div>
        ${R.verify.includes('ph') && R.phOk ? `<div class="ctrls"><button id="fix" class="${R.fixed ? 'on' : ''}">${R.fixed ? '✓ ' : ''}${tt(L('Fissa al naso senza pressione sulla narice, segna e documenta la lunghezza esterna', 'Secure to the nose without pressure on the nostril, mark and record the external length'))}</button></div>` : ''}
        ${R.verify.length && !R.phOk ? `<div class="ctrls"><button id="back">${tt(L('Torna all\'inserimento (avanza o ritira)', 'Back to insertion (advance or withdraw)'))}</button></div>` : ''}`;
    }
    function bind() {
      const on = (id, f) => { const b = document.getElementById(id); if (b) b.onclick = () => { f(); refresh(); st.draw(); }; };
      on('go', () => { sim.startInsert(); R.phase = 1; eng.setView({ target: [0, 1430, 20], dist: 680 }); });
      on('renex', () => { s.nex = []; s.nexLen = null; });
      on('flex', () => { s.flexed = !s.flexed; });
      on('sw', () => sim.swallow());
      on('out', () => { sim.withdrawAll(); s.attempts++; });
      on('atmark', () => { s.phase = 'verify'; R.phase = 2; R.whereAtVerify = sim.where(); });
      on('fix', () => { R.fixed = true; s.done = true; st.say(t(L('Sondino fissato e documentato.', 'Tube secured and documented.')), 'ok'); });
      on('back', () => { s.phase = 'insert'; R.phase = 1; R.vout = ''; R.verify = R.verify.filter(v => v === 'whoosh' || v === 'water'); });
      document.querySelectorAll('#verify [data-v]').forEach(b => b.onclick = () => {
        const v = b.dataset.v, w = sim.where(); if (!R.verify.includes(v)) R.verify.push(v);
        if (v === 'ph') {
          const ph = w === 'stomach' ? (3 + Math.random()).toFixed(1) : null;
          R.phOk = !!ph; R.whereAtPh = w;
          R.vout = ph ? `<div class="info ok"><b>pH ${ph.replace('.', VAP.lang === 'it' ? ',' : '.')}</b> – ${tt(L('aspirato gastrico: posizione confermata. Puoi usare il sondino.', 'gastric aspirate: position confirmed. You may use the tube.'))}</div>${VAP.illus.ph()}`
            : `<div class="info bad"><b>${tt(w === 'oesophagus' || w === 'ues' ? L('Nessun aspirato (o pH 6,5)', 'No aspirate (or pH 6.5)') : L('Nessun aspirato gastrico; pH 7,5', 'No gastric aspirate; pH 7.5'))}</b> – ${tt(w === 'oesophagus' || w === 'ues' ? L('la punta è probabilmente in esofago: la sonda è corta. Avanza di 10–20 cm e ripeti (oppure fai girare la paziente sul fianco sinistro e aspetta).', 'the tip is probably in the oesophagus: the tube is short. Advance 10–20 cm and repeat (or turn her onto her left side and wait).') : L('NON usare il sondino. Ritira e reinserisci, o chiedi una radiografia.', 'Do NOT use the tube. Withdraw and reinsert, or ask for an X-ray.'))}</div>${VAP.illus.ph()}`;
        }
        if (v === 'xray') { R.xray = true; R.vout = `<div class="info">${tt(L('La radiografia è il riferimento quando il pH non si ottiene o non è conclusivo; va refertata da personale competente prima dell\'uso. Qui: ', 'An X-ray is the reference when pH cannot be obtained or is inconclusive; it must be read by a competent person before use. Here: '))}<b>${tt({ stomach: L('punta sotto il diaframma, a sinistra: stomaco.', 'tip below the diaphragm, on the left: stomach.'), oesophagus: L('punta nell\'esofago distale.', 'tip in the distal oesophagus.'), ues: L('punta nell\'esofago cervicale.', 'tip in the cervical oesophagus.'), trachea: L('sonda in trachea!', 'tube in the trachea!'), bronchus: L('sonda nel bronco principale destro!', 'tube in the right main bronchus!') }[w] || L('posizione non gastrica.', 'not in the stomach.'))}</b></div><figure class="ill photo">${photoHtml('ng_xray')}${credit('ng_xray')}</figure>`; if (w === 'stomach') R.phOk = true; }
        if (v === 'whoosh') { R.vout = `<div class="info bad">${tt(L('Senti un gorgoglio… ma lo sentiresti anche con la sonda nei bronchi o in esofago. Il test del soffio non è un metodo di verifica: è stato causa di eventi mortali.', 'You hear a gurgle… but you would hear it with the tube in the bronchi or oesophagus too. The whoosh test is not a valid check: it has caused deaths.'))}</div>`; }
        if (v === 'water') { R.vout = `<div class="info bad">${tt(L('Le bolle (o la loro assenza) non dicono dove si trova la sonda: metodo non sicuro.', 'Bubbles (or none) do not tell where the tube is: an unsafe method.'))}</div>`; }
        refresh(); st.draw();
      });
    }
    let camY = null;
    function follow() {   // la telecamera segue la punta della sonda, a scatti
      if (s.phase !== 'insert') return;
      const y = Math.max(1270, Math.min(1440, sim.pointAt(s.s)[1] + 30));
      if (camY === null || Math.abs(y - camY) > 25) { camY = y; eng.setView({ target: [0, y, 20] }); }
    }
    function refresh() {
      follow();
      progress(labels, R.phase); $('#instr').innerHTML = t(instr[R.phase]);
      if (R.saidPhase !== R.phase) { TU.say(instr[R.phase], { prio: R.saidPhase === undefined ? 'replace' : 'low', repeatMs: 0 }); R.saidPhase = R.phase; }
      $('#aimV').textContent = s.aim + '°' + (s.aim <= 10 ? ' ✓' : ''); $('#aim').disabled = s.s > 10;
      const w = sim.where(), cm = (s.s / 10).toFixed(1);
      const WN = { out: L('fuori dal naso', 'outside the nose'), nose: L('cavità nasale', 'nasal cavity'), turbinates: L('contro i turbinati', 'against the turbinates'), pharynx: L('faringe', 'pharynx'), mouth: L('arrotolata in bocca', 'coiled in the mouth'), larynx: L('laringe', 'larynx'), trachea: L('trachea', 'trachea'), bronchus: L('bronco principale destro', 'right main bronchus'), ues: L('sfintere esofageo superiore', 'upper oesophageal sphincter'), oesophagus: L('esofago', 'oesophagus'), stomach: L('stomaco', 'stomach') };
      $('#mon').innerHTML = `<span class="spo2 ${s.spo2 < 92 ? 'low' : ''}">SpO₂ ${Math.round(s.spo2)}%</span> ${s.cough ? `<span class="cough">${tt(L('tosse, non riesce a parlare', 'coughing, cannot speak'))}</span>` : s.phase === 'insert' && s.s > sim.sNaso - 5 && s.s < sim.sJ + 10 ? `<span class="gag">${tt(L('conati', 'gagging'))}</span>` : `<span class="okp">${tt(L('tranquilla, parla', 'calm, talking'))}</span>`} ${s.flexed ? `<span class="tag">${tt(L('capo flesso', 'head flexed'))}</span>` : ''}`;
      $('#status').innerHTML = s.phase === 'nex' ? `<b>NEX:</b> ${s.nexLen ? s.nexLen + ' cm' : `${s.nex.length}/3`}` :
        `<b>${tt(L('Inserita', 'Inserted'))}:</b> ${cm} cm${s.nexLen ? ` / ${tt(L('segno a', 'mark at'))} ${s.nexLen} cm` : ''}<br>${S.mode === 'training' ? `<b>${tt(U.tipIn)}:</b> ${tt(WN[w])}` : ''}`;
      const r = s.phase === 'insert' ? sim.resistance(s.s) : 0, pct = Math.min(100, r / 1.4 * 100);
      $('#gfill').style.width = pct + '%'; $('#gfill').style.background = pct > 71 ? '#d32f2f' : pct > 49 ? '#f0a500' : '#2e9e4b'; $('#gval').textContent = r.toFixed(2) + ' N';
      $('#acts').innerHTML = acts(); $('#verify').innerHTML = verifyHtml(); bind();
    }
    ctl.refresh = refresh;
    if (training()) TU.setHint(() => {
      if (s.phase === 'nex') return s.nexLen ? L('Misura fatta. Premi «Lubrifica e inizia l\'inserimento».', 'Measurement done. Press «Lubricate and start inserting».') : [L('Clicca la punta del naso per cominciare la misura NEX.', 'Click the tip of the nose to start the NEX measurement.'), L('Ora clicca il lobo dell\'orecchio.', 'Now click the earlobe.'), L('Ora clicca il processo xifoideo, in fondo allo sterno.', 'Now click the xiphoid process, at the bottom of the breastbone.')][Math.min(2, s.nex.length)];
      if (s.phase === 'insert') {
        if (s.branch === 'air') return L('Tosse e saturazione in calo: sei in trachea. Ritira subito la sonda.', 'Coughing and falling saturation: you are in the trachea. Pull the tube back at once.');
        if (s.branch === 'coil') return L('La sonda si è arrotolata in bocca: ritira fino in faringe, poi fai deglutire e avanza mentre deglutisce.', 'The tube has coiled in the mouth: pull back to the pharynx, then ask her to swallow and advance as she swallows.');
        if (s.branch === 'up') return L('Stai spingendo contro i turbinati: ritira la sonda e puntala verso la nuca, parallela al palato.', 'You are pushing against the turbinates: pull the tube out and aim it towards the back of the head, parallel to the palate.');
        if (s.s <= 0 && s.aim > 15) return L(`La direzione è ${s.aim}°, troppo verso l'alto: abbassala sotto 10°, parallela al palato.`, `The direction is ${s.aim}°, too far upwards: bring it below 10°, parallel to the palate.`);
        if (s.s <= 0) return L('Avanza la sonda lungo il pavimento del naso, verso la nuca.', 'Advance the tube along the floor of the nose, towards the back of the head.');
        if (s.s < sim.sJ && s.s > sim.sNaso - 10 && !s.flexed) return L('Sei vicino alla faringe: chiedi la flessione del capo, mento al petto.', 'You are near the pharynx: ask her to flex her head, chin to chest.');
        if (s.s < sim.sJ) return L('Ora premi «Deglutisca!», o la barra spaziatrice, e subito dopo avanza mentre deglutisce.', 'Now press «Swallow!», or the space bar, and advance straight away while she swallows.');
        if (s.nexLen && s.s >= s.nexLen * 10 - 25) return L('Sei arrivato al segno: premi «Sono al segno: verifica la posizione».', 'You have reached the mark: press «At the mark: check the position».');
        return L('Sei in esofago: continua ad avanzare fino al segno.', 'You are in the oesophagus: keep advancing to the mark.');
      }
      if (s.phase === 'verify') {
        if (R.fixed) return L('Ottimo lavoro. Vai alla valutazione.', 'Great work. Go to the assessment.');
        if (R.phOk) return L('Posizione confermata: ora fissa il sondino e documenta il segno esterno.', 'Position confirmed: now secure the tube and record the external mark.');
        if (!R.verify.includes('ph')) return L('Come verifichi la posizione? Il metodo di prima linea è aspirare e misurare il pH.', 'How do you check the position? The first-line method is to aspirate and test the pH.');
        return L('Il pH non conferma lo stomaco: torna all\'inserimento, avanza di qualche centimetro e ripeti la verifica.', 'The pH does not confirm the stomach: go back to insertion, advance a few centimetres and check again.');
      }
      return null;
    });
    st.showHint(t(L('Clicca la punta del naso, il lobo dell\'orecchio e lo xifoide', 'Click the tip of the nose, the earlobe and the xiphoid')), true); setTimeout(() => st.showHint('', false), 4000);
    refresh(); sim.drawTube(); st.draw();
  }

  /* ---------------- valutazione ---------------- */
  function crit(list) { return list.filter(e => e.kind === 'bad'); }
  function scoreNeedle(p, R, s) {
    const A = [], add = (area, pts, max, note) => A.push({ area, pts: Math.max(0, Math.round(pts)), max, note });
    const ok = s.insertAngle != null && s.insertAngle >= p.proc.okAngle[0] && s.insertAngle <= p.proc.okAngle[1];
    const attemptsPts = s.attempts === 0 ? 0 : s.attempts <= 1 ? 1 : s.attempts === 2 ? 0.6 : 0.2;
    if (p.id === 'venipuncture') {
      const vein = [...R.veinsHit][0];
      const sitePts = vein === 'c1254' ? 12 : vein === 'c1247' ? 9 : vein === 'c1255' ? 7 : vein === 'c1257' ? 4 : 0;
      add(L('Scelta della vena', 'Choice of vein'), sitePts, 12, vein ? (VAP.lang === 'it' ? s && S.stages.venipuncture.eng.byId[vein].it : S.stages.venipuncture.eng.byId[vein].en) : t(L('nessuna vena raggiunta', 'no vein reached')));
      add(L('Angolo d\'inserzione 15–30°', 'Insertion angle 15–30°'), ok ? 8 : 0, 8, s.insertAngle != null ? Math.round(s.insertAngle) + '°' : '—');
      add(L('Laccio: usato ed entro 1 minuto', 'Tourniquet: used and within 1 minute'), (R.tqUsed ? 5 : 0) + (R.tqUsed && R.tqMax <= 60 ? 5 : 0), 10, R.tqUsed ? Math.round(R.tqMax) + ' s' : '—');
      add(L('Vena ancorata', 'Vein anchored'), R.anchored ? 5 : 0, 5);
      add(L('Tentativi', 'Attempts'), attemptsPts * 10, 10, String(s.attempts));
      add(L('Provette riempite', 'Tubes filled'), R.filledTubes, 5, R.filledTubes + '/5');
      add(L('Laccio rilasciato prima di estrarre l\'ago', 'Tourniquet released before removing the needle'), R.removed && !s.log.has('tqOn') ? 5 : 0, 5);
      add(L('Compressione a braccio disteso', 'Pressure with the arm straight'), R.pressed ? 5 : 0, 5);
      if (s.log.has('transfix')) A.push({ area: L('Vena trapassata (ematoma)', 'Vein transfixed (haematoma)'), pts: -5, max: 0 });
    }
    if (p.id === 'abg') {
      add(L('Polso esteso', 'Wrist extended'), R.wristExt ? 5 : 0, 5);
      add(L('Arteria palpata prima di pungere', 'Artery palpated before puncture'), R.palpFound ? 7 : 0, 7);
      add(L('Campione arterioso raccolto', 'Arterial sample collected'), R.sampleArterial ? 15 : 0, 15);
      add(L('Angolo 30–45°', 'Angle 30–45°'), ok ? 8 : 0, 8, s.insertAngle != null ? Math.round(s.insertAngle) + '°' : '—');
      add(L('Tentativi', 'Attempts'), attemptsPts * 7, 7, String(s.attempts));
      add(L('Compressione 3–5 minuti', 'Pressure for 3–5 minutes'), R.pressed ? 8 : 0, 8);
      add(L('Bolle espulse, siringa tappata', 'Bubbles expelled, syringe capped'), R.bubbles ? 10 : 0, 10);
    }
    if (p.id === 'imvg') {
      const lm = Object.keys(R.landmarks).length;
      add(L('Reperi ossei palpati', 'Bony landmarks palpated'), lm / 3 * 10, 10, lm + '/3');
      const sd = R.siteDist ?? 99; add(L('Punto al centro della V', 'Site in the centre of the V'), sd < 20 ? 12 : sd < 35 ? 7 : 0, 12, R.siteDist != null ? Math.round(sd) + ' mm' : '—');
      add(L('Ago a 90°', 'Needle at 90°'), ok ? 8 : 0, 8, s.insertAngle != null ? Math.round(s.insertAngle) + '°' : '—');
      const inj = R.injected, good = inj && inj.cls === 'muscle' && p.proc.targets.includes(inj.id);
      add(L('Farmaco nel medio/piccolo gluteo', 'Drug in gluteus medius/minimus'), good ? 15 : inj && inj.cls === 'muscle' ? 7 : 0, 15, inj ? (inj.id === 'subcutis' ? t(U.fat) : inj.id ? S.sim.partName(inj.id) : '—') : t(L('non iniettato', 'not injected')));
      add(L('Tecnica a Z', 'Z-track'), R.ztrack ? 5 : 0, 5);
      add(L('Tentativi', 'Attempts'), attemptsPts * 5, 5, String(s.attempts));
      add(L('Ago estratto dopo l\'iniezione', 'Needle withdrawn after injecting'), R.removed ? 5 : 0, 5);
    }
    return { areas: A, events: s.events, critical: crit(s.events).map(e => e.text) };
  }
  function scoreNgt(p, R, s, sim) {
    const A = [], add = (area, pts, max, note) => A.push({ area, pts: Math.max(0, Math.round(pts)), max, note });
    add(L('Misura NEX', 'NEX measurement'), s.nexLen ? 10 : 0, 10, s.nexLen ? s.nexLen + ' cm' : '—');
    add(L('Direzione lungo il pavimento nasale', 'Direction along the nasal floor'), R.aimFirst !== null && R.aimFirst <= 15 && !s.log.has('epistaxis') ? 8 : s.log.has('epistaxis') ? 0 : 3, 8, R.aimFirst !== null ? R.aimFirst + '°' : '—');
    const pw = R.passedWith || {};
    add(L('Flessione del capo alla faringe', 'Head flexed at the pharynx'), pw.flexed ? 6 : 0, 6);
    add(L('Passaggio in esofago con la deglutizione', 'Passage into the oesophagus while swallowing'), s.log.has('airway') ? 0 : pw.swallow ? 10 : 0, 10);
    add(L('Verifica con il pH dell\'aspirato', 'Check by aspirate pH'), R.verify.includes('ph') && R.phOk ? 14 : R.verify.includes('ph') ? 7 : R.xray && R.phOk ? 8 : 0, 14);
    add(L('Nessun metodo di verifica non sicuro', 'No unsafe checking method'), R.verify.includes('whoosh') || R.verify.includes('water') ? 0 : 6, 6);
    add(L('Fissaggio e documentazione', 'Securing and documentation'), R.fixed ? 6 : 0, 6);
    const ev = [...s.events];
    if (s.airwayTime > 8) ev.push({ kind: 'bad', text: t(L('Sonda lasciata in trachea per diversi secondi nonostante tosse e desaturazione.', 'Tube left in the trachea for several seconds despite coughing and desaturation.')) });
    if (R.fixed && !['stomach'].includes(sim.where())) ev.push({ kind: 'bad', text: t(L('Sondino fissato senza essere nello stomaco.', 'Tube secured although not in the stomach.')) });
    const critical = ev.filter(e => e.kind === 'bad' && e.key !== 'airway').map(e => e.text);
    return { areas: A, events: ev, critical };
  }

  function prepAreas() {
    if (S.skipPrep || !S.prep) return [];
    const p = S.prep;
    return [{ area: L('Materiale', 'Equipment'), pts: Math.round((p.equipDone?.score || 0) * 15), max: 15 }, { area: L('Sequenza', 'Sequence'), pts: Math.round((p.seqDone?.score || 0) * 15), max: 15 }, { area: SPECIAL[S.proc.special], pts: Math.round((p.special?.score || 0) * 10), max: 10 }];
  }
  function renderAssessment() {
    const p = S.proc, res = S.result || { areas: [], events: [], critical: [] };
    const proc = res.areas, pr = prepAreas();
    const procMax = proc.reduce((a, x) => a + x.max, 0) || 1, procPts = proc.reduce((a, x) => a + x.pts, 0);
    const prepMax = pr.reduce((a, x) => a + x.max, 0), prepPts = pr.reduce((a, x) => a + x.pts, 0);
    const total = Math.max(0, Math.round(prepMax ? (prepPts + procPts / procMax * 60) : procPts / procMax * 100));
    const pass = total >= 70 && !res.critical.length;
    try { const h = JSON.parse(localStorage.getItem('vap-history') || '[]'); h.unshift({ d: new Date().toISOString(), p: p.id, s: total, pass, m: S.mode }); localStorage.setItem('vap-history', JSON.stringify(h.slice(0, 30))); } catch (e) {}
    const row = x => `<tr><td>${tt(x.area)}</td><td class="num">${x.pts}${x.max ? ' / ' + x.max : ''}</td><td class="small">${esc(x.note || '')}</td></tr>`;
    main().innerHTML = scenarioCard() + `<section class="card"><h3>${tt(L('Valutazione', 'Assessment'))}: ${tt(p.title)}</h3>
      <div class="result ${pass ? 'pass' : 'fail'}"><div class="big">${total}</div><div><b>${tt(pass ? U.passed : U.failed)}</b><br><span class="small">${tt(L('Soglia: 70/100 e nessun errore critico.', 'Pass mark: 70/100 and no critical errors.'))}</span></div></div>
      <table class="tbl"><tr><th>${tt(U.area)}</th><th>${tt(U.points)}</th><th></th></tr>
      ${pr.length ? `<tr><th colspan="3">${tt(L('Preparazione (40)', 'Preparation (40)'))}</th></tr>${pr.map(row).join('')}<tr><th colspan="3">${tt(L('Procedura (60)', 'Procedure (60)'))}</th></tr>` : ''}
      ${proc.map(row).join('')}</table>
      ${res.critical.length ? `<div class="crit"><h4>${tt(U.errors)}</h4><ul>${res.critical.map(c => `<li>${esc(c)}</li>`).join('')}</ul></div>` : ''}
      ${res.events.filter(e => e.kind !== 'bad').length ? `<h4>${tt(U.notes)}</h4><ul>${res.events.filter(e => e.kind !== 'bad').map(e => `<li>${esc(e.text)}</li>`).join('')}</ul>` : ''}
      <h4>${tt(U.keyPoints)}</h4><ul>${p.learn.map(l => `<li>${tt(l)}</li>`).join('')}</ul>
      <div class="actions"><button class="primary" id="again">${tt(U.retry)}</button><button id="home">${tt(U.home)}</button><button id="print">${tt(U.print)}</button></div></section>`;
    $('#again').onclick = () => start(p.id); $('#home').onclick = () => go(0);
    const weak = [...pr, ...proc].filter(x => x.max && x.pts < x.max).sort((a, b) => a.pts / a.max - b.pts / b.max).slice(0, 2);
    TU.say(t(L(`Hai totalizzato ${total} su 100: `, `You scored ${total} out of 100: `)) + t(pass ? L('prova superata. ', 'passed. ') : L('da ripetere. ', 'to repeat. '))
      + (res.critical.length ? t(L('Ci sono errori critici, che da soli non fanno superare la prova: ', 'There are critical errors, which alone mean a fail: ')) + res.critical.slice(0, 2).join(' ') + ' ' : '')
      + (weak.length ? t(L('Da ripassare: ', 'To revise: ')) + weak.map(x => t(x.area)).join(t(L(' e ', ' and '))) + '. ' : '')
      + t(pass ? L('Ottimo lavoro. Rileggi i punti chiave qui sotto e prova anche la modalità esame.', 'Really well done. Read the key points below and try exam mode too.') : L('Non scoraggiarti: rileggi i punti chiave qui sotto e riprova, si impara proprio sbagliando qui e non sul paziente.', 'Do not be discouraged: read the key points below and try again; this is the place to make mistakes, not on a patient.')), { prio: 'replace', repeatMs: 0 }); $('#print').onclick = () => window.print();
  }
  function historyHtml() {
    let h = []; try { h = JSON.parse(localStorage.getItem('vap-history') || '[]'); } catch (e) {}
    if (!h.length) return '';
    return `<section class="card"><h3>${tt(U.history)}</h3><table class="tbl"><tr><th></th><th></th><th>${tt(U.score)}</th><th></th></tr>${h.slice(0, 8).map(x => `<tr><td>${new Date(x.d).toLocaleString(VAP.lang)}</td><td>${tt(VAP.procs[x.p]?.title || x.p)}</td><td class="num">${x.s}</td><td>${tt(x.pass ? U.passed : U.failed)} · ${tt(x.m === 'exam' ? U.exam : U.training)}</td></tr>`).join('')}</table></section>`;
  }

  /* avvio: ?proc=<id>&step=<n> per i test */
  const q = new URLSearchParams(location.search);
  if (q.get('mode')) S.mode = q.get('mode') === 'exam' ? 'exam' : 'training';
  if (q.get('proc') && VAP.procs[q.get('proc')]) { S.skipPrep = q.get('skip') === '1'; start(q.get('proc')); if (q.get('step')) go(+q.get('step')); }
  else render();
})();

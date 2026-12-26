/* Cura e rimozione – interfaccia: sette fasi con schede e figure, esercizi, casi, quiz e fonti.
   window.cateterismo.esegui('ph out;fig balloon v=5') muove la pagina: lo usano la lezione completa e il percorso guidato. */
window.VCT = window.VCT || {};
(function () {
  const C = VCT.care, F = VCT.careFigs, en = VCT.lang === 'en', X = (a, b) => en ? b : a;
  const L = s => Array.isArray(s) ? s[en ? 1 : 0] : F.L(s);
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const get = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } }, put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const best = (k, v) => put(k, Math.max(get(k, 0), v));
  const phase = id => C.phases.find(p => p.id === id), pi = id => C.phases.findIndex(p => p.id === id);
  const V = { tab: 'ph', ph: 'ins', card: 0, fig: '', x: null };
  let root = null;

  /* «bed bag=ok mark=bag» → SVG con le parti evidenziate */
  function figure(cmd, extra) {
    const [k, ...r] = String(cmd).split(' '), o = {}; r.forEach(a => { const i = a.indexOf('='); if (i > 0) o[a.slice(0, i)] = a.slice(i + 1); }); Object.assign(o, extra);
    let s = F.draw(k, o); (o.mark || '').split(',').filter(Boolean).forEach(m => s = s.replace(`data-p="${m}"`, `data-p="${m}" class="hl"`)); return s;
  }
  const opened = () => C.phases.reduce((a, p) => a + p.cards.filter(c => seen(p, c)).length, 0), total = C.phases.reduce((a, p) => a + p.cards.length, 0);
  const seen = (p, c) => !!get('vct.care', {})[p.id + '.' + c.id], pctOf = p => Math.round(p.cards.filter(c => seen(p, c)).length / p.cards.length * 100);
  function mark(p, c) { const s = get('vct.care', {}); s[p.id + '.' + c.id] = 1; put('vct.care', s); put('vct.seen.' + p.id, pctOf(p)); }

  /* ---------------- voce del browser (scelta con 🎙️ del pannello comune) ---------------- */
  let talking = false; const quiet = () => { if (talking) { talking = false; try { speechSynthesis.cancel(); } catch (e) {} } };
  function listen(p, c) { if (talking) { quiet(); draw(); return; } const u = new SpeechSynthesisUtterance([L(c.t), ...c.p.map(L), X('Perché. ', 'Why. ') + L(c.why)].join('. ').replace(/([.!?»"])\. /g, '$1 ')); u.lang = en ? 'en-GB' : 'it-IT'; u.onend = u.onerror = () => { if (talking) { talking = false; draw(); } }; talking = true; speechSynthesis.speak(u); draw(); }

  const strip = () => `<nav class="care-strip" aria-label="${X('Fasi dell\'assistenza', 'Stages of care')}"><ol>${C.phases.map((p, i) => { const on = ['ph', 'scene'].includes(V.tab) && p.id === V.ph, d = pctOf(p) === 100; return `<li class="${on ? 'current' : d ? 'done' : ''}"><button data-ph="${p.id}" ${on ? 'aria-current="step"' : ''}><i>${d && !on ? '✓' : i + 1}</i><b>${L(p.t)}</b><small>${L(p.s)}</small></button></li>`; }).join('')}</ol>
    <div class="care-tools">${[['ex', X('✏️ Esercizi', '✏️ Exercises')], ['cases', X('👥 Casi', '👥 Cases')], ['quiz', '❓ Quiz'], ['src', X('📚 Fonti', '📚 Sources')]].map(([k, t]) => `<button data-tab="${k}" class="${V.tab === k || (k === 'ex' && V.tab === 'run') || (k === 'cases' && V.tab === 'case') ? 'on' : ''}">${t}</button>`).join('')}</div></nav>`;
  const src = l => `<p class="small care-src">${X('Fonti', 'Sources')}: ${l.map(k => `<a href="${C.sources[k][1]}" ${C.sources[k][1][0] === '/' ? '' : 'target="_blank" rel="noopener"'}>${esc(L(C.sources[k][0]).split(',')[0])}</a>`).join(' · ')}</p>`;

  /* ---------------- fase: figura a sinistra, schede a destra ---------------- */
  function phaseHtml() {
    const p = phase(V.ph), c = p.cards[V.card]; mark(p, c); const last = V.card === p.cards.length - 1, nx = C.phases[pi(V.ph) + 1];
    return `<div class="care-two"><section class="card care-pic"><div class="care-fig">${figure(c.fig)}</div></section>
      <section class="card care-txt"><p class="care-where">${X('Fase', 'Stage')} ${pi(V.ph) + 1}/7 · ${L(p.t)} · ${X('scheda', 'card')} ${V.card + 1}/${p.cards.length}</p><h2>${L(c.t)}</h2>
      <ul class="care-pts">${c.p.map(x => `<li>${L(x)}</li>`).join('')}</ul><div class="care-why"><b>${X('Perché', 'Why')}</b> ${L(c.why)}</div>
      <div class="care-nav"><button data-go="-1" ${V.card || pi(V.ph) ? '' : 'disabled'}>← ${X('Indietro', 'Back')}</button><button data-listen>${talking ? X('⏹ Ferma', '⏹ Stop') : X('🔊 Ascolta', '🔊 Listen')}</button><button class="primary" data-go="1">${last ? (nx ? X('Fase dopo: ', 'Next stage: ') + L(nx.t) : X('Vai agli esercizi', 'Go to exercises')) : X('Scheda dopo', 'Next card')} →</button></div>${src(c.src)}
      <div class="care-list" role="list">${p.cards.map((k, i) => `<button data-card="${i}" class="${i === V.card ? 'on' : ''}">${seen(p, k) ? '✓ ' : ''}${L(k.t)}</button>`).join('')}</div></section></div>`;
  }
  /* scena sola: la muove la lezione completa */
  const sceneHtml = () => `<section class="card care-scene"><p class="care-where">${X('Fase', 'Stage')} ${pi(V.ph) + 1}/7 · <b>${L(phase(V.ph).t)}</b></p><div class="care-fig">${figure(V.fig)}</div><p class="care-back"><button data-ph="${V.ph}">${X('Apri le schede di questa fase', 'Open the cards of this stage')}</button></p></section>`;

  /* ---------------- esercizi ---------------- */
  const exHtml = () => `<section class="card"><h2>${X('Esercizi', 'Exercises')}</h2><p>${X('Dieci prove brevi. Puoi ripeterle: resta il risultato migliore.', 'Ten short tasks. You can repeat them: your best result is kept.')}</p><div class="care-cards">${C.ex.map(e => { const b = get('vct.ex.' + e.id, null); return `<button data-ex="${e.id}"><small>${L(phase(e.ph).t)}</small><b>${L(e.t)}</b><span>${L(e.d)}</span><em class="${b >= 80 ? 'ok' : ''}">${b == null ? X('da fare', 'to do') : b + '%'}</em></button>`; }).join('')}</div></section>`;
  /* genera la domanda sulla diuresi */
  function calcItem(i) { const kg = 45 + 5 * Math.floor(Math.random() * 11), h = 1 + Math.floor(Math.random() * 4), th = kg * .5 * h, low = i % 2 ? Math.random() < .7 : Math.random() < .35, ml = Math.round(th * (low ? .3 + Math.random() * .5 : 1.2 + Math.random() * .8) / 5) * 5, a = `Sotto il minimo di ${String(th).replace('.', ',')} ml: controllo e avviso|Below the minimum of ${th} mL: I check and report`, b = `Sopra il minimo di ${String(th).replace('.', ',')} ml: continuo a misurare|Above the minimum of ${th} mL: I keep measuring`;
    return { t: `Pesa ${kg} kg. In ${h} ${h === 1 ? 'ora' : 'ore'} ha fatto ${ml} ml.|Weight ${kg} kg. In ${h} hour${h === 1 ? '' : 's'} the output was ${ml} mL.`, o: ml < th ? [a, b, `Il minimo è ${kg * 2 * h} ml: è un\'emergenza|The minimum is ${kg * 2 * h} mL: emergency`] : [b, a, `Il minimo è ${Math.round(kg * .1 * h)} ml: urina troppo|The minimum is ${Math.round(kg * .1 * h)} mL: too much urine`], why: `0,5 × ${kg} kg × ${h} h = ${String(th).replace('.', ',')} ml. Ne ha fatti ${ml}.|0.5 × ${kg} kg × ${h} h = ${th} mL. The output was ${ml}.`, fig: 'bag read=0 level=' + Math.min(.9, ml / 400).toFixed(2) }; }
  const BALL = [
    { t: 'Catetere da quattro giorni, palloncino da 10 ml.|Catheter for four days, 10 mL balloon.', flow: [6, 4], end: 'pull' },
    { t: 'Silicone da nove settimane, palloncino da 10 ml.|Silicone for nine weeks, 10 mL balloon.', flow: [4, 0, 5], end: 'pull', note: 'Mancava un ml: nel silicone l\'acqua attraversa la parete.|One mL was missing: in silicone water crosses the wall.' },
    { t: 'Catetere da un mese, palloncino da 10 ml.|Catheter for one month, 10 mL balloon.', flow: [0, 0, 0], end: 'call' }];
  function startEx(id) { const e = C.ex.find(q => q.id === id); quiet(); V.tab = 'run'; V.x = { e, i: 0, ok: 0, n: 0, a: null, sel: [], miss: 0 };
    if (e.k === 'pick') V.x.l = shuffle(e.items); if (e.k === 'calc') V.x.l = [...Array(e.n)].map((_, i) => calcItem(i)); if (e.k === 'hot') V.x.l = shuffle(e.items); if (e.k === 'branch') { V.x.l = e.items.flatMap(g => g.st.map((s, j) => ({ ...s, head: g.t, j, of: g.st.length }))); } if (e.k === 'order') { V.x.pool = shuffle([...e.steps, ...e.no]); V.x.seq = []; } if (e.k === 'ball') ballNew(0);
    if (V.x.l && e.k !== 'hot') deal(); draw(); top(); }
  const deal = () => { const q = V.x.l[V.x.i]; V.x.ord = shuffle(q.o.map((_, i) => i)); V.x.a = null; };
  function pickHtml(q, x) { return `${q.head ? `<p class="care-where">${L(q.head)} · ${q.j + 1}/${q.of}</p>` : ''}<h3 class="care-q">${L(q.t)}</h3><div class="care-opts">${x.ord.map(i => `<button data-o="${i}" ${x.a == null ? '' : 'disabled'} class="${x.a == null ? '' : i === 0 ? 'good' : i === x.a ? 'wrong' : 'skip'}">${L(q.o[i])}</button>`).join('')}</div>${x.a == null ? '' : `<div class="care-fb ${x.a === 0 ? 'ok' : 'ko'}" role="status"><b>${x.a === 0 ? X('Giusto.', 'Right.') : X('Non è la scelta migliore.', 'Not the best choice.')}</b> ${L(q.why)}</div><button class="primary" data-next>${X('Avanti', 'Next')} →</button>`}`; }
  function endHtml(p, again, extra = '') { return `<div class="care-end ${p >= 80 ? 'ok' : ''}"><div class="big">${p}%</div><div><b>${p >= 80 ? X('Ben fatto.', 'Well done.') : X('Rivedi la fase e riprova.', 'Review the stage and try again.')}</b>${extra}<div><button class="primary" ${again}>${X('Rifai', 'Repeat')}</button></div></div></div>`; }
  const two = (fig, body) => `<div class="care-two"><section class="card care-pic"><div class="care-fig">${fig}</div></section><section class="card care-txt">${body}</section></div>`;
  function runHtml() {
    const x = V.x, e = x.e, head = `<p class="care-where"><button data-tab="ex">← ${X('Esercizi', 'Exercises')}</button> ${L(e.t)}${x.l && !x.end ? ` · ${x.i + 1}/${x.l.length}` : ''}</p>`;
    if (x.end != null) return `<section class="card">${head}${endHtml(x.end, `data-ex="${e.id}"`, x.msg || '')}<p><button data-ph="${e.ph}">${X('Vai alla fase: ', 'Go to the stage: ')}${L(phase(e.ph).t)}</button> <button data-tab="ex">${X('Altri esercizi', 'Other exercises')}</button></p></section>`;
    if (e.k === 'pick' || e.k === 'calc' || e.k === 'branch') { const q = x.l[x.i]; return two(figure(q.fig || 'bed'), `${head}<p class="small">${L(e.d)}</p>${pickHtml(q, x)}`); }
    if (e.k === 'hot') { const q = x.l[x.i], bad = Object.keys(q.bad); return `<section class="card">${head}<p>${L(e.d)}</p><div class="care-fig hot ${x.done ? 'done' : ''}">${figure(q.fig, { mark: x.done ? bad.join(',') : '' })}</div>
        ${x.done ? `<div class="care-fb ${x.good ? 'ok' : 'ko'}" role="status"><b>${x.good ? X('Trovato tutto.', 'All found.') : X('Guarda bene:', 'Look closely:')}</b> ${bad.length ? bad.map(k => L(q.bad[k])).join(' ') : X('Qui è tutto a posto.', 'Everything is fine here.')}</div><button class="primary" data-next>${X('Avanti', 'Next')} →</button>` : `<p class="small">${X('Parti scelte', 'Selected parts')}: <b>${x.sel.length ? x.sel.map(k => L(PART[k] || k)).join(', ') : X('nessuna', 'none')}</b></p><button class="primary" data-hotok>${x.sel.length ? X('Conferma gli errori', 'Confirm the errors') : X('Per me è tutto a posto', 'Everything looks fine')}</button>`}</section>`; }
    if (e.k === 'order') return two(figure(e.fig), `${head}<p class="small">${L(e.d)}</p><ol class="care-seq">${x.seq.map((s, i) => `<li class="${x.done ? (e.no.includes(s) ? 'wrong' : e.steps[e.steps.indexOf(s)] === s && x.keep.has(s) ? 'good' : 'part') : ''}"><span>${L(s)}</span>${x.done ? '' : `<button data-up="${i}" ${i ? '' : 'disabled'} aria-label="${X('Sposta su', 'Move up')}">▲</button><button data-del="${i}" aria-label="${X('Togli', 'Remove')}">✕</button>`}</li>`).join('') || `<li class="care-empty">${X('Clicca le azioni qui sotto, nell\'ordine giusto.', 'Click the actions below, in the right order.')}</li>`}</ol>
        ${x.done ? `<div class="care-fb ${x.pct >= 80 ? 'ok' : 'ko'}" role="status"><b>${x.pct}%.</b> ${X('Ordine giusto', 'Right order')}:<ol>${e.steps.map(s => `<li>${L(s)}</li>`).join('')}</ol></div><button class="primary" data-ex="${e.id}">${X('Rifai', 'Repeat')}</button>` : `<div class="care-opts">${x.pool.filter(s => !x.seq.includes(s)).map(s => `<button data-add="${x.pool.indexOf(s)}">${L(s)}</button>`).join('')}</div><button class="primary" data-ordok ${x.seq.length ? '' : 'disabled'}>${X('Verifica l\'ordine', 'Check the order')}</button>`}`);
    if (e.k === 'ball') { const b = x.b; return two(figure(`balloon v=${b.v}${b.f || ''}`, { syr: b.syr ? 1 : 0 }), `${head}<h3 class="care-q">${x.i + 1}/3 · ${L(BALL[x.i].t)}</h3><p class="small">${L(e.d)}</p><div class="care-fb ${b.k || ''}" role="status">${L(b.m)}</div>${b.over ? `<button class="primary" data-next>${X('Avanti', 'Next')} →</button>` : `<div class="care-opts">${[['syr', b.syr ? 'Cambio siringa e ricollego|I change syringe and reattach' : 'Collego la siringa vuota|I attach the empty syringe'], ['wait', 'Aspetto che l\'acqua esca da sola|I wait for the water to flow out'], ['suck', 'Tiro forte lo stantuffo|I pull the plunger hard'], ['pull', 'Estraggo il catetere|I withdraw the catheter'], ['cut', 'Taglio la valvola|I cut the valve'], ['call', 'Lascio il catetere e chiamo|I leave the catheter and call']].map(([k, t]) => `<button data-b="${k}">${L(t)}</button>`).join('')}</div>`}`); }
    return '';
  }
  const PART = { bag: 'sacca|bag', kink: 'tubo piegato|kinked tube', loop: 'ansa del tubo|loop of tubing', tube: 'tubo|tubing', fix: 'fissaggio|securing device', nofix: 'coscia senza fissaggio|thigh without securing', open: 'raccordo|joint', bladder: 'vescica|bladder' };
  function finish(p, msg) { const x = V.x; x.end = Math.round(p); x.msg = msg || ''; best('vct.ex.' + x.e.id, x.end); }
  function ballNew(i) { V.x.i = i; V.x.b = { v: 0, syr: 0, t: 0, m: 'Che cosa fai?|What do you do?', k: '' }; }
  function ballAct(k) { const b = V.x.b, B = BALL[V.x.i]; b.f = '';
    if (k === 'syr') { b.fresh = 1; b.m = b.syr ? 'Siringa nuova, collegata bene.|New syringe, well attached.' : 'Siringa vuota collegata.|Empty syringe attached.'; b.k = ''; b.syr = 1; b.sw = (b.sw || 0) + 1; }
    else if (k === 'wait') { if (!b.syr) { b.m = 'Senza siringa la valvola resta chiusa.|Without a syringe the valve stays closed.'; b.k = 'ko'; } else { const d = B.flow[b.t] || 0; b.t++; b.v += d; b.f = d ? ' self=1' : ''; b.k = d ? 'ok' : ''; b.m = d ? `Lo stantuffo sale da solo: ${b.v} ml.|The plunger rises by itself: ${b.v} mL.` : b.v ? `Fermo a ${b.v} ml.|Stopped at ${b.v} mL.` : 'Non esce niente.|Nothing comes out.'; } }
    else if (k === 'suck') { b.bad = 1; b.f = ' pull=1'; b.k = 'ko'; b.m = 'Il canale si schiaccia e l\'acqua si ferma. Lascia andare lo stantuffo.|The channel collapses and the water stops. Let go of the plunger.'; }
    else if (k === 'cut') { b.f = ' cut=1'; b.over = 1; b.k = 'ko'; b.m = 'Mai. L\'acqua può restare dentro e il moncone può scivolare in vescica.|Never. The water may stay inside and the stump may slip into the bladder.'; }
    else if (k === 'pull') { b.over = 1; const ok = B.end === 'pull' && b.v >= 9; b.win = ok && !b.bad; b.k = ok ? 'ok' : 'ko'; b.m = ok ? `Esce senza fatica. ${B.note ? B.note.split('|')[0] : 'Tutta l\'acqua era fuori.'}|It comes out easily. ${B.note ? B.note.split('|')[1] : 'All the water was out.'}` : `Fermati: nel palloncino ci sono ancora ${10 - b.v} ml. L\'uretra si ferisce così.|Stop: there are still ${10 - b.v} mL in the balloon. This is how the urethra is injured.`; }
    else if (k === 'call') { b.over = 1; const tried = b.t >= 2 && (b.sw || 0) >= 2; b.win = B.end === 'call' && tried; b.k = B.end === 'call' ? 'ok' : ''; b.m = B.end === 'call' ? (tried ? 'Giusto: hai provato due siringhe e aspettato. Ora serve l\'urologo.|Right: you tried two syringes and waited. Now the urologist is needed.' : 'Chiamare è sicuro. Prima però controlla il tubo e prova un\'altra siringa.|Calling is safe. But first check the tubing and try another syringe.') : 'Chiamare è sicuro, ma qui bastava aspettare e contare i ml.|Calling is safe, but here waiting and counting the mL was enough.'; }
    if (b.over && b.win) V.x.ok++; }
  const lcsKeep = (a, b) => { const m = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0)); for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) m[i][j] = a[i] === b[j] ? m[i + 1][j + 1] + 1 : Math.max(m[i + 1][j], m[i][j + 1]); const k = new Set(); let i = 0, j = 0; while (i < a.length && j < b.length) if (a[i] === b[j]) { k.add(a[i]); i++; j++; } else if (m[i + 1][j] >= m[i][j + 1]) i++; else j++; return k; };

  /* ---------------- casi ---------------- */
  const casesHtml = () => { const d = get('vct.care.cases', {}); return `<section class="card"><h2>${X('Casi', 'Cases')}</h2><p>${X('Sei persone, quattro decisioni ciascuna. I nomi e le storie sono inventati.', 'Six people, four decisions each. Names and stories are invented.')}</p><div class="care-cards">${C.cases.map(c => `<button data-case="${c.id}"><small>${L(phase(c.ph).t)}</small><b>${L(c.t)}</b><span>${L(c.d)}</span><em class="${d[c.id] >= 75 ? 'ok' : ''}">${d[c.id] == null ? X('da fare', 'to do') : d[c.id] + '%'}</em></button>`).join('')}</div></section>`; };
  function openCase(id) { const c = C.cases.find(q => q.id === id); quiet(); V.tab = 'case'; V.x = { c, l: c.st, i: 0, ok: 0, a: null }; deal(); draw(); top(); }
  function caseHtml() { const x = V.x, c = x.c, head = `<p class="care-where"><button data-tab="cases">← ${X('Casi', 'Cases')}</button> ${Math.min(x.i + 1, x.l.length)}/${x.l.length}</p><h2>${L(c.t)}</h2>`; if (x.end != null) return `<section class="card">${head}${endHtml(x.end, `data-case="${c.id}"`)}<p><button data-ph="${c.ph}">${X('Ripassa la fase: ', 'Review the stage: ')}${L(phase(c.ph).t)}</button></p></section>`; return two(figure(x.l[x.i].fig), `${head}<p>${L(c.d)}</p>${pickHtml(x.l[x.i], x)}`); }

  /* ---------------- quiz ---------------- */
  function quizHtml() { const x = V.x, b = get('vct.care.quiz', null);
    if (!x || !x.quiz) return `<section class="card"><h2>Quiz</h2><p>${C.quiz.length} ${X('domande con spiegazione. Scegli una fase o tutto.', 'questions with explanations. Choose one stage or everything.')}${b == null ? '' : ` ${X('Miglior risultato', 'Best result')}: <b>${b}%</b>`}</p><div class="care-cards"><button data-qz="all"><b>${X('Tutte le domande', 'All questions')}</b><span>${C.quiz.length} ${X('domande', 'questions')}</span></button>${C.phases.map(p => `<button data-qz="${p.id}"><b>${L(p.t)}</b><span>${C.quiz.filter(q => q.p === p.id).length} ${X('domande', 'questions')}</span></button>`).join('')}</div></section>`;
    if (x.end != null) return `<section class="card"><p class="care-where"><button data-tab="quiz">← Quiz</button></p>${endHtml(x.end, `data-qz="${x.quiz}"`, `<p>${x.ok}/${x.l.length}</p>`)}${x.wrong.length ? `<button data-qz="wrong">${X('Rifai solo gli errori', 'Repeat only the mistakes')} (${x.wrong.length})</button>` : ''}</section>`;
    const q = x.l[x.i]; return `<section class="card care-quiz"><p class="care-where"><button data-tab="quiz">← Quiz</button> ${x.i + 1}/${x.l.length} · ${L(phase(q.p).t)} · ✓ ${x.ok}</p>${pickHtml({ t: q.q, o: q.o, why: q.f }, x)}</section>`; }
  function startQuiz(w) { const l = w === 'wrong' ? V.x.wrong : shuffle(w === 'all' ? C.quiz : C.quiz.filter(q => q.p === w)); quiet(); V.tab = 'quiz'; V.x = { quiz: w, l, i: 0, ok: 0, wrong: [], a: null }; deal(); draw(); top(); }

  const srcHtml = () => `<section class="card"><h2>${X('Fonti', 'Sources')}</h2><p>${X('Le schede riassumono queste fonti. «Abstract» vuol dire che è stato letto solo il riassunto. Le soglie e chi può fare che cosa cambiano da un servizio all\'altro: segui sempre il protocollo del tuo.', 'The cards summarise these sources. "Abstract" means only the summary was read. Limits and who may do what vary between services: always follow your own protocol.')}</p><ul class="care-srcs">${Object.values(C.sources).map(([t, u]) => `<li><a href="${u}" ${u[0] === '/' ? '' : 'target="_blank" rel="noopener"'}>${esc(L(t))}</a></li>`).join('')}</ul></section>`;

  /* ---------------- disegno e clic ---------------- */
  const top = () => { try { scrollTo(0, 0); } catch (e) {} };
  function draw() { if (!root || !root.isConnected) return; root.className = 'care ' + V.tab; root.innerHTML = strip() + ({ ph: phaseHtml, scene: sceneHtml, ex: exHtml, run: runHtml, cases: casesHtml, case: caseHtml, quiz: quizHtml, src: srcHtml })[V.tab](); }
  function render(main) { root = document.createElement('div'); main.append(root); root.addEventListener('click', click); draw(); }
  const show = () => { if (!root || !root.isConnected) VCT.app.go('care'); };
  function openPhase(id, card = 0) { quiet(); Object.assign(V, { tab: 'ph', ph: id, card, x: null }); }
  function click(ev) {
    const h = V.tab === 'run' && V.x.e.k === 'hot' && !V.x.done && ev.target.closest('.hot [data-p]'); if (h) { const k = h.dataset.p, s = V.x.sel; if (k === 'bladder') return; s.includes(k) ? s.splice(s.indexOf(k), 1) : s.push(k); draw(); s.forEach(q => { const e = root.querySelector(`.hot [data-p="${q}"]`); if (e) e.classList.add('sel'); }); return; }
    const b = ev.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset, x = V.x;
    if (d.ph) { openPhase(d.ph); top(); } else if (d.tab) { quiet(); V.tab = d.tab; V.x = null; top(); } else if (d.card) { quiet(); V.card = +d.card; }
    else if (d.go) { quiet(); const p = phase(V.ph), n = V.card + +d.go; if (n >= 0 && n < p.cards.length) V.card = n; else { const q = C.phases[pi(V.ph) + +d.go]; if (q) { V.ph = q.id; V.card = n < 0 ? q.cards.length - 1 : 0; } else if (n > 0) V.tab = 'ex'; } }
    else if ('listen' in d) return listen(phase(V.ph), phase(V.ph).cards[V.card]);
    else if (d.ex) return startEx(d.ex); else if (d.case) return openCase(d.case); else if (d.qz) return startQuiz(d.qz);
    else if (d.o) { x.a = +d.o; if (x.a === 0) x.ok++; else if (x.wrong) x.wrong.push(x.l[x.i]); }
    else if ('hotok' in d) { const bad = Object.keys(x.l[x.i].bad); x.good = bad.length === x.sel.length && bad.every(k => x.sel.includes(k)); if (x.good) x.ok++; x.done = 1; }
    else if (d.add) x.seq.push(x.pool[+d.add]); else if (d.del) x.seq.splice(+d.del, 1); else if (d.up) { const i = +d.up; [x.seq[i - 1], x.seq[i]] = [x.seq[i], x.seq[i - 1]]; }
    else if ('ordok' in d) { const e = x.e; x.keep = lcsKeep(x.seq, e.steps); const wrong = x.seq.filter(s => e.no.includes(s)).length; x.pct = Math.max(0, Math.round(x.keep.size / e.steps.length * 100 - wrong * 15)); x.done = 1; best('vct.ex.' + e.id, x.pct); }
    else if (d.b) ballAct(d.b);
    else if ('next' in d) { const n = V.tab === 'run' && x.e.k === 'ball' ? 3 : x.l.length; if (x.i + 1 < n) { if (V.tab === 'run' && x.e.k === 'ball') ballNew(x.i + 1); else { x.i++; x.done = 0; x.sel = []; if (x.l[x.i].o) deal(); } } else { const p = x.ok / n * 100; if (V.tab === 'run') finish(p); else { x.end = Math.round(p); if (V.tab === 'case') { const c = get('vct.care.cases', {}); c[x.c.id] = Math.max(c[x.c.id] || 0, x.end); put('vct.care.cases', c); } else if (x.quiz === 'all') best('vct.care.quiz', x.end); } } }
    else return;
    draw(); const f = root.querySelector('[data-next]'); if (f) f.focus({ preventScroll: true });
  }

  /* pannello per la pagina iniziale */
  function homeCard() { const s = document.createElement('section'); s.className = 'card care-home'; const n = opened();
    s.innerHTML = `<div class="care-choice"><button data-h="ins"><b>${X('A · Inserire il catetere', 'A · Insert the catheter')}</b><span>${X('Materiale, asepsi, anatomia e simulatore con la resistenza.', 'Equipment, asepsis, anatomy and the resistance simulator.')}</span></button><button data-h="care" class="big"><b>${X('B · Curarlo, controllarlo, toglierlo', 'B · Care for it, check it, remove it')}</b><span>${total} ${X('schede illustrate, 10 esercizi, 6 casi e un quiz: dal primo giorno alla prima minzione senza catetere.', 'illustrated cards, 10 exercises, 6 cases and a quiz: from day one to the first void without a catheter.')}${n ? ` ${n}/${total} ✓` : ''}</span></button></div><div class="care-strip mini"><ol>${C.phases.map((p, i) => `<li class="${pctOf(p) === 100 ? 'done' : ''}"><button data-ph="${p.id}"><i>${pctOf(p) === 100 ? '✓' : i + 1}</i><b>${L(p.t)}</b></button></li>`).join('')}</ol></div>`;
    s.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.h === 'ins') { const q = document.querySelector('.hero'); q.scrollIntoView({ behavior: 'smooth' }); return; } openPhase(b.dataset.ph || V.ph, b.dataset.ph ? 0 : V.card); VCT.app.go('care'); }); return s; }

  /* comandi: «ph out», «fig balloon v=5», «card out:pull», «tab ex», «ex order», «case c1», «quiz day», «home» */
  function esegui(c) {
    let scene = false;
    for (const a of String(c).split(';').map(s => s.trim()).filter(Boolean)) { const i = a.indexOf(' '), k = i < 0 ? a : a.slice(0, i), v = i < 0 ? '' : a.slice(i + 1);
      if (k === 'ph') { if (!phase(v)) return false; V.ph = v; if (!/;\s*fig /.test(c)) openPhase(v); } else if (k === 'fig') { if (!F.names.includes(v.split(' ')[0])) return false; V.fig = v; V.tab = 'scene'; V.x = null; scene = true; quiet(); }
      else if (k === 'card') { const [p, q] = v.split(':'), n = phase(p).cards.findIndex(z => z.id === q); if (n < 0) return false; openPhase(p, n); } else if (k === 'tab') { V.tab = v; V.x = null; } else if (k === 'ex') { show(); startEx(v); } else if (k === 'case') { show(); openCase(v); } else if (k === 'quiz') { show(); startQuiz(v || 'all'); } else if (k === 'home') { VCT.app.go('home'); return true; } else return false; }
    show(); draw(); if (scene) top(); return true;
  }
  /* cambiando lingua la pagina si ricarica: si torna alla stessa scheda */
  document.addEventListener('click', e => { if (e.target.id === 'lang' && root && root.isConnected) try { sessionStorage.setItem('vct.care.at', JSON.stringify([V.tab, V.ph, V.card])); } catch (x) {} }, true);
  addEventListener('DOMContentLoaded', () => { try { const a = JSON.parse(sessionStorage.getItem('vct.care.at')); sessionStorage.removeItem('vct.care.at'); if (!a) return; Object.assign(V, { tab: { scene: 'ph', run: 'ex', case: 'cases' }[a[0]] || a[0], ph: a[1], card: a[2] }); setTimeout(() => VCT.app.go('care'), 0); } catch (x) {} });
  VCT.careUI = { render, homeCard, quiet, state: V };
  window.cateterismo = { esegui, quiet, elenco: () => ({ fasi: C.phases.map(p => p.id), figure: F.names, esercizi: C.ex.map(e => e.id), casi: C.cases.map(q => q.id), schede: C.phases.flatMap(p => p.cards.map(q => p.id + ':' + q.id)) }), quiz: C.quiz, caso: openCase, titolo: id => { const q = C.cases.find(z => z.id === id); return q ? q.t.split('|') : ['']; }, fatto: id => get('vct.care.cases', {})[id] != null, provato: min => get('vct.history', []).some(r => r.score >= min) };
})();

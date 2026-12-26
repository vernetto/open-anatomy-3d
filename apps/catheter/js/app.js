/* Virtual Catheter Trainer – flusso dell'applicazione e interfaccia. */
window.VCT = window.VCT || {};

(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const tr = VCT.tr;
  const h = (tag, attrs = {}, ...kids) => {
    const e = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
      if (k === 'class') e.className = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else if (k === 'html') e.innerHTML = v; else if (v !== false && v != null) e.setAttribute(k, v === true ? '' : v);
    });
    kids.flat().forEach(c => e.append(c && c.nodeType ? c : document.createTextNode(c == null ? '' : typeof c === 'string' ? tr(c) : c)));
    return e;
  };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const lcs = (a, b) => { const m = Array(a.length + 1).fill(0).map(() => Array(b.length + 1).fill(0));
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) m[i][j] = a[i - 1] === b[j - 1] ? m[i - 1][j - 1] + 1 : Math.max(m[i - 1][j], m[i][j - 1]);
    return m[a.length][b.length]; };

  const DISTRACTORS = {
    patient: [tr('Indossare subito i guanti sterili per l\'igiene intima'), tr('Eseguire la tricotomia della zona genitale')],
    asepsis: {
      female: [tr('Disinfettare dal basso verso l\'alto (dall\'ano verso il meato)'), tr('Usare la stessa garza per più passaggi')],
      male: [tr('Disinfettare dall\'esterno verso il meato'), tr('Lubrificare solo la punta del catetere, senza gel in uretra')]
    },
    closing: {
      female: [tr('Appoggiare la sacca sul letto, sopra il livello della vescica'), tr('Sgonfiare e rigonfiare il palloncino per prova')],
      male: [tr('Lasciare il prepuzio retratto'), tr('Appoggiare la sacca sul letto, sopra il livello della vescica')]
    }
  };

  /* ---------------- Editor di sequenze: clic per aggiungere, trascinamento (o frecce) per riordinare ---------------- */
  function sequenceEditor(options) {
    const seq = [];
    const seqBox = h('ol', { class: 'seq' }), pool = h('div', { class: 'chips' });
    const empty = () => h('li', { class: 'seq-empty' }, 'Fai clic sulle azioni per aggiungerle qui; poi trascinale per cambiare l\'ordine.');
    const move = (i, d) => { const j = i + d; if (j < 0 || j >= seq.length) return; [seq[i], seq[j]] = [seq[j], seq[i]]; redraw(); const b = seqBox.children[j]; if (b) b.querySelector(d < 0 ? '.up' : '.down').focus(); };
    function item(t, i) {
      const li = h('li', { class: 'seq-item' },
        h('span', { class: 'grip', title: tr('Trascina per riordinare') }, '⠿'), h('span', { class: 'num' }, (i + 1) + '.'), h('span', { class: 'txt' }, t),
        h('span', { class: 'seq-btns' },
          h('button', { class: 'up', title: tr('Sposta su'), 'aria-label': tr('Sposta su'), disabled: i === 0, onclick: () => move(i, -1) }, '▲'),
          h('button', { class: 'down', title: tr('Sposta giù'), 'aria-label': tr('Sposta giù'), disabled: i === seq.length - 1, onclick: () => move(i, 1) }, '▼'),
          h('button', { class: 'del', title: tr('Rimuovi'), 'aria-label': tr('Rimuovi'), onclick: () => { seq.splice(i, 1); redraw(); } }, '✕')));
      li._val = t;
      li.addEventListener('pointerdown', e => {
        if (e.target.closest('button') || e.button > 0) return;
        const y0 = e.clientY; let dragging = false;
        const onMove = ev => {
          if (!dragging && Math.abs(ev.clientY - y0) < 5) return;
          if (!dragging) { dragging = true; li.classList.add('dragging'); try { li.setPointerCapture(e.pointerId); } catch (x) {} }
          ev.preventDefault();
          for (const sib of [...seqBox.children]) {       // l'elemento trascinato si sposta nella lista mentre il puntatore supera la metà dei vicini
            if (sib === li) continue;
            const r = sib.getBoundingClientRect(), mid = r.top + r.height / 2;
            const before = li.compareDocumentPosition(sib) & Node.DOCUMENT_POSITION_FOLLOWING;
            if (before && ev.clientY > mid) { seqBox.insertBefore(li, sib.nextSibling); }
            else if (!before && ev.clientY < mid) { seqBox.insertBefore(li, sib); break; }
          }
          [...seqBox.children].forEach((c, k) => { const n = c.querySelector('.num'); if (n) n.textContent = (k + 1) + '.'; });
        };
        const onUp = () => {
          li.removeEventListener('pointermove', onMove); li.removeEventListener('pointerup', onUp); li.removeEventListener('pointercancel', onUp);
          if (dragging) { seq.splice(0, seq.length, ...[...seqBox.children].map(c => c._val)); redraw(); }
        };
        li.addEventListener('pointermove', onMove); li.addEventListener('pointerup', onUp); li.addEventListener('pointercancel', onUp);
      });
      return li;
    }
    function redraw() {
      seqBox.innerHTML = ''; if (!seq.length) seqBox.append(empty()); seq.forEach((t, i) => seqBox.append(item(t, i)));
      pool.innerHTML = ''; options.filter(o => !seq.includes(o)).forEach(o => pool.append(h('button', { class: 'chip', onclick: () => { seq.push(o); redraw(); } }, o)));
      if (!pool.children.length) pool.append(h('span', { class: 'small' }, 'Tutte le azioni sono nella sequenza.'));
    }
    redraw();
    return { seq, seqBox, pool };
  }

  /* ---------------- Scena anatomica: 3D (se disponibile) oppure disegno 2D ---------------- */
  function makeStage(sex, panLeft) {
    const cv = h('canvas', { width: 900, height: 560, class: 'cv', tabindex: 0 });
    let view = null, gl = null;
    if (VCT.render3d && VCT.render3d.available(sex)) {
      gl = h('canvas', { width: 900, height: 560, class: 'cv gl' });
      try { view = VCT.render3d.create(gl, sex); cv.classList.add('over'); } catch (e) { console.warn('3D non disponibile:', e); view = null; gl = null; }
    }
    if (VCT._view) VCT._view.dispose();
    VCT._view = view;
    const credit = view ? h('div', { class: 'credit' }, sex === 'female'
      ? 'Anatomia: HuBMAP Human Reference Atlas (Visible Human Female), CC BY 4.0; uretra aggiunta'
      : 'Anatomia: BodyParts3D, © The Database Center for Life Science, CC BY-SA 2.1 Japan') : '';
    const st = { cv, ctx: cv.getContext('2d'), view, onView: null };
    // zoom e spostamento della vista 3D: pulsanti, Ctrl + rotella (o pizzico sul trackpad), trascinamento con il tasto destro
    // (in Anatomia anche con il sinistro, che lì non spinge il catetere)
    let zoomBox = '';
    if (view) {
      const changed = () => { if (st.onView) st.onView(); };
      const btn = (label, title, fn) => h('button', { type: 'button', title: tr(title), 'aria-label': tr(title), onclick: () => { fn(); changed(); } }, label);
      zoomBox = h('div', { class: 'zoombox' }, btn('+', 'Ingrandisci', () => view.zoomAt(1.4)), btn('−', 'Riduci', () => view.zoomAt(1 / 1.4)),
        btn('⟲', 'Inquadratura iniziale', () => view.resetView()));
      zoomBox.title = tr('Ctrl + rotella per ingrandire, trascina con il tasto destro per spostare');
      const pt = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * 900 / r.width, (e.clientY - r.top) * 560 / r.height]; };
      cv.addEventListener('wheel', e => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); view.zoomAt(e.deltaY < 0 ? 1.12 : 1 / 1.12, ...pt(e)); changed(); }, { passive: false });
      let drag = null;
      cv.addEventListener('pointerdown', e => { if (e.button === 2 || e.button === 1 || (e.button === 0 && panLeft)) { drag = pt(e); cv.setPointerCapture(e.pointerId); e.preventDefault(); } });
      cv.addEventListener('pointermove', e => { if (!drag) return; const p = pt(e); view.panBy(p[0] - drag[0], p[1] - drag[1]); drag = p; changed(); });
      ['pointerup', 'pointercancel'].forEach(n => cv.addEventListener(n, () => drag = null));
      cv.addEventListener('contextmenu', e => e.preventDefault());
      if (panLeft) cv.classList.add('pan');
    }
    st.wrap = h('div', { class: 'cvwrap' }, gl || '', cv, zoomBox, credit);
    st.showZoom = on => { if (zoomBox) zoomBox.style.display = on ? '' : 'none'; };   // nascosto sulle viste 2D della vulva
    // disegna la scena e restituisce la funzione cm -> punto del canvas
    st.draw = (state, opts) => {
      if (view) {
        st.ctx.clearRect(0, 0, 900, 560); view.draw(state, opts);
        if (opts.labels) VCT.render.drawLabels(st.ctx, state.sex, view.project, 672);
        return view.project;
      }
      const nodes = VCT.render.draw(st.ctx, state, opts);
      return cm => VCT.sim.pointAt(nodes, cm);
    };
    return st;
  }

  /* ---------------- Stato della sessione ---------------- */
  let S = null;
  function newSession(sex, mode, scenarioId) {
    const pool = VCT.data.scenarios.filter(s => s.sex === sex);
    const sc = pool.find(s => s.id === scenarioId) || pool[Math.floor(Math.random() * pool.length)];
    S = {
      sex, mode, scenario: sc, started: Date.now(),
      prep: {}, proc: { wrongClicks: [], vaginalInsertion: false, catheterChanged: false, lubricated: false, gelWait: false,
        foreskin: false, angleAtEntry: null, breaths: 0, balloon: null, traction: false, closing: null },
      catheter: null
    };
  }

  // avvio di una prova; con skip si salta la preparazione (e l'anatomia): catetere corretto per lo scenario
  function start(sex, mode, scenarioId, skip) {
    newSession(sex, mode, scenarioId);
    if (!skip) { go('prep'); return; }
    const D = VCT.data, cor = S.scenario.correct, len = [].concat(cor.length)[0];
    S.skipPrep = true;
    S.catheter = { type: cor.type, ch: cor.ch[0], len, mat: cor.material[0], cm: D.catheterLengths.find(l => l.id === len).cm };
    go('proc');
  }

  /* ---------------- Navigazione ---------------- */
  const STEPS = [['home', 'Inizio'], ['prep', '1 · Preparazione'], ['anat', '2 · Anatomia'], ['proc', '3 · Procedura'], ['eval', '4 · Valutazione']];
  let current = 'home', loop = null;
  function go(step) {
    if (loop) { cancelAnimationFrame(loop); loop = null; }
    if (VCT._device) { VCT._device.disconnect(); VCT._device = null; }
    if (VCT._view) { VCT._view.dispose(); VCT._view = null; }
    current = step; VCT.careUI.quiet();
    const nav = $('#steps'); nav.innerHTML = '';
    if (step === 'care') nav.append(h('span', { class: 'step link', role: 'button', tabindex: 0, onclick: () => go('home') }, 'Inizio'), h('span', { class: 'step on' }, 'Cura, controlli e rimozione'));
    else STEPS.forEach(([id, label]) => nav.append(h('span', { class: 'step' + (id === step ? ' on' : '') }, label)));
    const main = $('#main'); main.innerHTML = '';
    ({ home, prep, anat, proc, eval: evaluation, care: VCT.careUI.render })[step](main);
    window.scrollTo(0, 0);
  }

  /* ---------------- Home ---------------- */
  function home(main) {
    let sex = 'female', mode = 'training', scen = '';
    const scenSel = h('select', { id: 'scen' });
    const fillScen = () => { scenSel.innerHTML = ''; scenSel.append(h('option', { value: '' }, 'Casuale'));
      VCT.data.scenarios.filter(s => s.sex === sex).forEach(s => scenSel.append(h('option', { value: s.id }, s.title))); };
    fillScen();
    const seg = (name, opts, cur, cb) => h('div', { class: 'seg' }, opts.map(([v, l]) =>
      h('button', { class: v === cur ? 'on' : '', onclick: e => { [...e.target.parentNode.children].forEach(b => b.classList.remove('on')); e.target.classList.add('on'); cb(v); } }, l)));
    main.append(VCT.careUI.homeCard(),
      h('section', { class: 'card hero' },
        h('h1', {}, 'Simulatore di cateterismo vescicale'),
        h('p', {}, 'Allenamento virtuale all\'inserimento del catetere vescicale nell\'uomo e nella donna. Le fasi sono: preparazione (materiale, scelta del catetere, preparazione della persona, igiene e asepsi), anatomia e orientamento, avanzamento virtuale con riconoscimento delle resistenze, valutazione finale.'),
        h('div', { class: 'grid2' },
          h('div', {}, h('h3', {}, 'Paziente'), seg('sex', [['female', 'Donna'], ['male', 'Uomo']], sex, v => { sex = v; fillScen(); })),
          h('div', {}, h('h3', {}, 'Modalità'), seg('mode', [['training', 'Allenamento (con suggerimenti)'], ['exam', 'Esame (senza suggerimenti)']], mode, v => mode = v))),
        h('h3', {}, 'Scenario clinico'), scenSel,
        h('label', { class: 'skip' }, h('input', { type: 'checkbox', id: 'skipprep' }), ' ', 'Salta la preparazione e vai direttamente alla procedura (catetere corretto già scelto)'),
        h('div', { class: 'actions' }, h('button', { class: 'primary', onclick: () => start(sex, mode, scenSel.value, $('#skipprep').checked) }, 'Inizia')),
        h('p', { class: 'small' }, 'Avanzi con mouse, rotella o frecce. La barra mostra la resistenza: se sale di colpo fermati, non spingere, e cerca la causa.'),
        h('p', { class: 'warn small' }, 'Strumento didattico con anatomia schematica. Forze e resistenze sono simulate e da validare con professionisti esperti. Non sostituisce l\'esercitazione su manichino né la supervisione in tirocinio.')),
      historyCard());
  }
  function historyCard() {
    const hist = JSON.parse(localStorage.getItem('vct.history') || '[]').slice(-8).reverse();
    if (!hist.length) return h('span');
    return h('section', { class: 'card' }, h('h3', {}, 'Ultime prove'),
      h('table', { class: 'tbl' }, h('tr', {}, h('th', {}, 'Data'), h('th', {}, 'Scenario'), h('th', {}, 'Modalità'), h('th', {}, 'Punteggio')),
        hist.map(r => h('tr', {}, h('td', {}, new Date(r.date).toLocaleString(VCT.lang === 'en' ? 'en-GB' : 'it-IT')), h('td', {}, r.scenario), h('td', {}, r.mode === 'exam' ? 'Esame' : 'Allenamento'), h('td', {}, r.score + '/100')))));
  }

  /* ---------------- 1. Preparazione ---------------- */
  function prep(main) {
    const sc = S.scenario, training = S.mode === 'training';
    // immagine (foto o illustrazione) per una chiave di VCT.photos; i crediti della foto sono nel tooltip
    const photoOf = key => { const p = VCT.photos && VCT.photos[key]; if (!p) return '';
      return h('span', { class: 'mat-img' + (p.illustration ? ' ill' : '') }, h('img', { src: p.src, alt: '', loading: 'lazy', draggable: 'false',
        title: p.illustration ? tr('Illustrazione') : tr('Foto: {0} ({1})', p.author, p.license) })); };
    // scelta singola come schede illustrate: radio nascosto (stesso name/value di prima), immagine prefisso+id
    const optCards = (name, opts, prefix, cls = '') => h('div', { class: 'mats opts ' + cls }, opts.map(o =>
      h('label', { class: 'mat opt' }, h('input', { type: 'radio', name, value: o.id }), photoOf(prefix + o.id), h('span', { class: 'mat-label' }, o.label))));

    const tabs = ['Materiale', 'Scelta del catetere', 'Preparazione della persona', 'Igiene e asepsi'];
    let tab = 0;
    const box = h('div');
    main.append(h('section', { class: 'card scen' }, h('h3', {}, tr('Scenario: {0}', sc.title)), h('p', {}, sc.text)),
      h('div', { class: 'subtabs' }, tabs.map((t, i) => h('span', { class: 'sub', 'data-i': i }, (i + 1) + '. ' + tr(t)))), box);
    const show = () => {
      [...main.querySelectorAll('.sub')].forEach((e, i) => e.className = 'sub' + (i === tab ? ' on' : '') + (i < tab ? ' done' : ''));
      box.innerHTML = '';
      [materials, catheter, patient, asepsis][tab](box, () => { tab++; tab < 4 ? show() : go('anat'); });
    };
    show();

    function feedback(container, items, next) {
      if (!training) return next();
      const fb = h('div', { class: 'feedback' }, h('h4', {}, 'Verifica'), h('ul', {}, items.map(([ok, t]) => h('li', { class: ok === true ? 'ok' : ok === 'partial' ? 'partial' : 'ko' }, t))),
        h('button', { class: 'primary', onclick: next }, 'Avanti'));
      container.append(fb); fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function materials(c, next) {
      const sel = new Set();
      const list = shuffle(VCT.data.materials);
      const photo = m => photoOf(m.id);
      const grid = h('div', { class: 'mats' });
      const cards = list.map(m => { const b = h('button', { class: 'mat', 'aria-pressed': 'false', onclick: () => {
          if (grid.classList.contains('locked')) return;
          const on = !sel.has(m.id); on ? sel.add(m.id) : sel.delete(m.id); b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); } },
        photo(m), h('span', { class: 'mat-label' }, m.label)); b.mat = m; return b; });
      grid.append(...cards);
      c.append(h('section', { class: 'card' }, h('h3', {}, 'Prepara il materiale'), h('p', {}, 'Seleziona tutto e solo il materiale necessario.'),
        grid,
        h('div', { class: 'actions' }, h('button', { class: 'primary', onclick: e => {
          e.target.disabled = true; grid.classList.add('locked');
          // in allenamento le schede mostrano l'esito: verde giusto, rosso da non prendere, tratteggio arancione dimenticato
          if (training) cards.forEach(b => b.classList.add(b.mat.ok ? (sel.has(b.mat.id) ? 'good' : 'missed') : (sel.has(b.mat.id) ? 'bad' : 'skip')));
          const missing = VCT.data.materials.filter(m => m.ok && !sel.has(m.id)), wrong = VCT.data.materials.filter(m => !m.ok && sel.has(m.id));
          S.prep.materials = { missing: missing.map(m => m.label), wrong: wrong.map(m => m.label),
            score: Math.max(0, 10 - missing.length * 1 - wrong.length * 1.5) };
          feedback(c, [...missing.map(m => [false, tr('Mancante: {0}. {1}', m.label, m.why)]), ...wrong.map(m => [false, tr('Non corretto: {0}. {1}', m.label, m.why)]),
            ...(missing.length + wrong.length === 0 ? [[true, 'Materiale completo e corretto.']] : [])], next);
        } }, 'Conferma'))));
    }

    function catheter(c, next) {
      const D = VCT.data;
      c.append(h('section', { class: 'card' }, h('h3', {}, 'Scegli il catetere'),
        h('p', { class: 'small' }, 'Calibro in Charrière (Ch = French): 1 Ch = 1/3 di mm di diametro esterno. Si sceglie il calibro più piccolo che garantisce un drenaggio efficace. Il colore del raccordo indica il calibro.'),
        h('h4', {}, 'Tipo'), optCards('type', D.catheterTypes, 'cat_', 'wide'),
        h('div', { class: 'grid2' },
          h('div', {}, h('h4', {}, 'Lunghezza'), optCards('len', D.catheterLengths, 'len_', 'wide')),
          h('div', {}, h('h4', {}, 'Calibro (Ch)'), h('div', { class: 'radios row chs' }, D.chSizes.map(ch => h('label', { class: 'ch' },
            h('input', { type: 'radio', name: 'ch', value: ch }),
            // cerchio in scala: diametro esterno Ch/3 mm, 4 px per mm
            h('span', { class: 'dot', style: `background:${VCT.render.CH_COLORS[ch]};width:${(ch / 3 * 4).toFixed(1)}px;height:${(ch / 3 * 4).toFixed(1)}px` }), ' ' + ch))),
            h('p', { class: 'small' }, 'Cerchi in scala: diametro esterno del catetere (1 Ch = 1/3 di mm), con il colore del raccordo.'))),
        h('h4', {}, 'Materiale'), optCards('mat', D.catheterMaterials, 'mat_'),
        h('div', { class: 'actions' }, h('button', { class: 'primary', onclick: e => {
          const v = n => (c.querySelector(`input[name=${n}]:checked`) || {}).value;
          const type = v('type'), ch = +v('ch'), len = v('len'), mat = v('mat');
          if (!type || !ch || !len || !mat) { alert(tr('Completa tutte le scelte.')); return; }
          e.target.disabled = true;
          const cor = sc.correct, fb = []; let score = 0;
          if (type === cor.type) { score += 4; fb.push([true, tr('Tipo corretto.')]); }
          else fb.push([false, tr('Tipo: per questo scenario è indicato "{0}".', D.catheterTypes.find(t => t.id === cor.type).label) + (sc.prostate ? tr(' Con l\'ipertrofia prostatica la punta curva segue meglio l\'uretra prostatica (procedura per operatore esperto, secondo protocollo).') : '')]);
          if (ch >= cor.ch[0] && ch <= cor.ch[1]) { score += 3; fb.push([true, tr('Calibro adeguato ({0} Ch).', ch)]); }
          else fb.push([false, tr('Calibro: per {0} di solito {1} Ch. Calibri più grandi aumentano trauma e attrito.', tr(sc.sex === 'male' ? 'l\'uomo adulto' : 'la donna adulta'), cor.ch.join('–'))]);
          const matObj = D.catheterMaterials.find(m => m.id === mat);
          if (sc.allergyLatex && matObj.latex) fb.push([false, tr('ERRORE CRITICO: la persona è allergica al lattice. Serve un catetere senza lattice (silicone 100%).')]);
          else if (cor.material.includes(mat)) { score += 2; fb.push([true, tr('Materiale adeguato.')]); }
          else fb.push([false, tr('Materiale: {0}', tr(sc.longTerm ? 'per la permanenza a lungo termine si preferisce il silicone 100%.' : 'il PVC si usa per il cateterismo intermittente.'))]);
          const lens = [].concat(cor.length);
          if (lens.includes(len)) { score += 1; fb.push([true, tr('Lunghezza adeguata.')]); }
          else fb.push([false, tr('Lunghezza: nell\'uomo serve il catetere standard (40–45 cm). Quello femminile non arriva in vescica.')]);
          S.catheter = { type, ch, len, mat, cm: D.catheterLengths.find(l => l.id === len).cm };
          S.prep.catheter = { score, fb, latexError: sc.allergyLatex && matObj.latex };
          feedback(c, fb, next);
        } }, 'Conferma'))));
    }

    function orderTask(c, title, intro, correct, distractors, extra, onDone) {
      const { seq, seqBox, pool } = sequenceEditor(shuffle(correct.concat(distractors)));
      c.append(h('section', { class: 'card' }, h('h3', {}, title), h('p', {}, intro),
        h('div', { class: 'grid2' }, h('div', {}, h('h4', {}, 'Azioni disponibili'), pool), h('div', {}, h('h4', {}, 'La tua sequenza (trascina per riordinare)'), seqBox)),
        extra || '', h('div', { class: 'actions' }, h('button', { class: 'primary', onclick: e => {
          if (!seq.length) { alert(tr('Costruisci la sequenza.')); return; }
          const wrong = seq.filter(t => distractors.includes(t));
          const ratio = lcs(seq.filter(t => correct.includes(t)), correct) / correct.length;
          const missing = correct.filter(t => !seq.includes(t));
          const res = onDone({ seq, wrong, ratio, missing }); if (res === false) return;
          e.target.disabled = true;
          const fb = [[ratio === 1 && !wrong.length ? true : ratio > 0.7 ? 'partial' : false, tr('Sequenza corretta al {0}%.', Math.round(ratio * 100))]];
          missing.forEach(t => fb.push([false, tr('Manca: {0}', t)]));
          wrong.forEach(t => fb.push([false, tr('Da non fare: {0}', t)]));
          if (ratio < 1) fb.push(['partial', tr('Ordine corretto: {0}', correct.map((t, i) => (i + 1) + ') ' + t).join(' · '))]);
          if (res && res.fb) fb.push(...res.fb);
          feedback(c, fb, next);
        } }, 'Conferma'))));
      let next; return n => next = n;
    }

    function patient(c, next) {
      const pos = VCT.data.positions[S.sex];
      const posBox = h('div', {}, h('h4', {}, 'Posizione della persona'), optCards('pos', pos, 'pos_'));
      // solo in allenamento: in esame la nota rivelerebbe la sequenza da comporre
      if (training) c.append(h('aside', { class: 'learning-note' },
        h('h4', {}, 'Perché due paia di guanti?'),
        h('ol', {},
          h('li', {}, 'Guanti non sterili per l’igiene intima: proteggono dal contatto con secrezioni e materiale contaminato.'),
          h('li', {}, 'A igiene conclusa, toglili ed esegui l’igiene delle mani: così non trasferisci contaminanti al campo sterile.'),
          h('li', {}, 'Indossa i guanti sterili per la fase asettica, la pulizia del meato e la gestione del catetere.')),
        h('p', { class: 'small' }, 'Nel simulatore i due paia si usano in successione, mai uno sopra l’altro. Nella pratica segui il protocollo della tua sede: la sequenza può variare.')));
      orderTask(c, 'Prepara la persona', 'Componi la sequenza corretta (attenzione alle azioni da non fare).',
        VCT.data.patientPrep, DISTRACTORS.patient, posBox, r => {
          const v = (c.querySelector('input[name=pos]:checked') || {}).value;
          if (!v) { alert(tr('Scegli la posizione.')); return false; }
          const p = pos.find(x => x.id === v);
          const posScore = p.ok === true ? 3 : p.ok === 'partial' ? 1.5 : 0;
          S.prep.patient = { ...r, position: p.label, score: Math.max(0, r.ratio * 7 - r.wrong.length * 1 + posScore) };
          return { fb: [[p.ok, tr('Posizione: {0}', p.label) + (p.ok === true ? '' : tr('. Indicata: {0}', pos.find(x => x.ok === true).label))]] };
        })(next);
    }

    function asepsis(c, next) {
      orderTask(c, 'Igiene e asepsi', 'Sequenza della tecnica asettica fino alla lubrificazione.',
        VCT.data.asepsis[S.sex], DISTRACTORS.asepsis[S.sex], null, r => {
          S.prep.asepsis = { ...r, score: Math.max(0, r.ratio * 10 - r.wrong.length * 2) };
          if (training) c.append(h('figure', { class: 'technique' }, photoOf('ase_' + S.sex), h('figcaption', {},
            S.sex === 'female' ? 'Disinfezione: dall\'alto verso il basso (dal clitoride verso l\'ano), una garza nuova per ogni passaggio: prima i due lati (1, 2), per ultimo al centro sul meato (3).'
              : 'Disinfezione: dal meato verso l\'esterno con movimento circolare, una garza nuova per ogni passaggio. Il prepuzio resta retratto fino alla fine.')));
        })(next);
    }
  }

  /* ---------------- 2. Anatomia ---------------- */
  function anat(main) {
    const st = VCT.sim.createState({ sex: S.sex, prostate: S.scenario.prostate });
    if (S.sex === 'male') { st.angle = 60; st.foreskinRetracted = false; }
    let view = 'sag';
    const stage = makeStage(S.sex, true), cv = stage.cv, ctx = stage.ctx;
    const info = h('div', { class: 'info' }, 'Seleziona una struttura per leggerne la descrizione.');
    const list = h('div', { class: 'landmarks' }, VCT.data.anatomy[S.sex].landmarks.map(l =>
      h('button', { class: 'chip', onclick: () => { info.innerHTML = tr('<b>{0}</b> – a circa {1} cm dal meato.<br>{2}', l.label, l.cm, l.info); hl = l.cm; draw(); } }, l.label)));
    let hl = null;
    const draw = () => {
      stage.showZoom(view !== 'ext');
      if (view === 'ext') { VCT.render.drawVulva(ctx, true); VCT.render.vulvaLabels(ctx); return; }
      const at = stage.draw(st, { labels: true });
      if (hl != null) { const p = at(hl); ctx.beginPath(); ctx.arc(p.x, p.y, 12, 0, 7); ctx.strokeStyle = '#d32f2f'; ctx.lineWidth = 3; ctx.stroke(); }
    };
    const angle = S.sex === 'male' ? h('label', { class: 'ctl' }, 'Angolo del pene: ', h('input', { type: 'range', min: 0, max: 100, value: 60, oninput: e => { st.angle = +e.target.value; draw(); } }),
      h('span', { class: 'small' }, ' osserva come cambia la curva penoscrotale')) : '';
    const viewBtns = S.sex === 'female' ? h('div', { class: 'seg' }, h('button', { class: 'on', onclick: e => { view = 'sag'; segOn(e); draw(); } }, 'Sezione sagittale'),
      h('button', { onclick: e => { view = 'ext'; segOn(e); draw(); } }, 'Vista esterna')) : '';
    main.append(h('section', { class: 'card' }, h('h3', {}, tr(S.sex === 'male' ? 'Anatomia dell\'uretra maschile (circa 18–20 cm)' : 'Anatomia dell\'uretra femminile (circa 3–5 cm)')),
      h('p', { class: 'small' }, stage.view ? 'Sezione sagittale mediana di un modello 3D reale, persona supina (testa a sinistra, addome in alto).' : 'Sezione sagittale schematica, persona supina (testa a sinistra, addome in alto).'), viewBtns, angle,
      h('div', { class: 'stage' }, stage.wrap, h('div', { class: 'side' }, list, info)),
      h('div', { class: 'actions' }, h('button', { class: 'primary', onclick: () => go('proc') }, 'Vai alla procedura'))));
    stage.onView = draw;
    draw();
  }
  const segOn = e => { [...e.target.parentNode.children].forEach(b => b.classList.remove('on')); e.target.classList.add('on'); };

  /* ---------------- 3. Procedura ---------------- */
  function proc(main) {
    const training = S.mode === 'training', P = VCT.data.physics, cat = S.catheter;
    const st = VCT.sim.createState({ sex: S.sex, ch: cat.ch, type: cat.type, prostate: S.scenario.prostate, catheterCm: cat.cm });
    st.foreskinRetracted = false; st.angle = S.sex === 'male' ? 25 : 0;
    let phase = 'orient', msgT = 0, urineLevel = 0.85, lastProfileKey = '';
    const pr = S.proc;
    const phaseOrder = ['orient', 'insert', 'closing'];
    const progress = h('ol', { class: 'proc-progress', 'aria-label': tr('Fasi della procedura') },
      [['orient', 'Orientamento'], ['insert', 'Inserimento'], ['closing', 'Completamento']].map(([id, label], i) =>
        h('li', { 'data-phase': id }, h('span', { class: 'proc-step-number' }, String(i + 1)), h('span', { class: 'proc-step-label' }, label))));
    const updateProgress = () => {
      const current = phaseOrder.indexOf(phase);
      [...progress.children].forEach((item, i) => {
        item.classList.toggle('current', i === current);
        item.classList.toggle('done', i < current);
        if (i === current) item.setAttribute('aria-current', 'step');
        else item.removeAttribute('aria-current');
      });
    };

    const stage = makeStage(S.sex), cv = stage.cv, ctx = stage.ctx;
    const prof = h('canvas', { width: 420, height: 120, class: 'prof' }), pctx = prof.getContext('2d');
    const fill = h('div', { class: 'gfill' }), peak = h('div', { class: 'gpeak' }), gval = h('div', { class: 'gval' }, '0.00 N');
    const gauge = h('div', { class: 'gauge' }, h('div', { class: 'gz' }, h('div', { class: 'zr' }), h('div', { class: 'zy' }), h('div', { class: 'zg' }), fill, peak), gval,
      h('div', { class: 'glab' }, 'Resistenza'));
    const depth = h('div', { class: 'depth' }), msg = h('div', { class: 'msg' }), instr = h('div', { class: 'instr' });
    const ctrls = h('div', { class: 'ctrls' }), devBox = h('div', { class: 'dev' });
    const dragHint = h('div', { class: 'draghint' }, '↑ trascina verso l\'alto per spingere · ↓ verso il basso per ritrarre');
    // pulsanti da tenere premuti: alternativa al trascinamento (touch, trackpad)
    const hold = (label, key, cls) => { const b = h('button', { class: 'hold ' + cls }, label);
      const set = v => e => { e.preventDefault(); const d = VCT._device; if (d && d.keys) d.keys[key] = v; dragHint.classList.remove('show'); };
      b.addEventListener('pointerdown', set(true)); ['pointerup', 'pointerleave', 'pointercancel'].forEach(n => b.addEventListener(n, set(false))); return b; };
    const pushBtns = h('div', { class: 'pushbtns', style: 'display:none' }, hold('▲ Spingi', 'arrowup', 'push'), hold('▼ Ritira', 'arrowdown', 'pull'));

    main.append(h('section', { class: 'card procedure-card' },
      h('div', { class: 'proc-head' }, h('h3', {}, tr(S.sex === 'male' ? 'Procedura: cateterismo maschile' : 'Procedura: cateterismo femminile')), devBox),
      progress,
      instr,
      h('div', { class: 'stage' }, (stage.wrap.append(msg, dragHint), stage.wrap), h('div', { class: 'side proc-side' }, gauge, depth, pushBtns, ctrls, training ? h('div', {}, h('h4', {}, 'Profilo delle resistenze (allenamento)'), prof) : ''))));
    updateProgress();

    // dispositivo di input
    const setDevice = async kind => {
      if (VCT._device) VCT._device.disconnect();
      if (kind === 'haptic') {
        const d = new VCT.haptics.WebSocketHapticDevice($('#wsurl') ? $('#wsurl').value : undefined);
        d.onStatus = t => { const s = $('#devstat'); if (s) s.textContent = tr('Aptico: {0}', tr(t)); };
        if (await d.connect()) { VCT._device = d; return; }
        alert(tr('Bridge aptico non raggiungibile: si continua con il mouse.'));
      }
      VCT._device = new VCT.haptics.MouseDevice(cv); VCT._device.connect();
      const s = $('#devstat'); if (s) s.textContent = tr('Input: mouse (trascina verso l\'alto per spingere, verso il basso per ritrarre; rotella; frecce ↑ ↓)');
    };
    devBox.append(h('select', { onchange: e => setDevice(e.target.value) }, h('option', { value: 'mouse' }, 'Mouse'), h('option', { value: 'haptic' }, 'Haptic Touch (fase 2)')),
      h('input', { id: 'wsurl', value: 'ws://localhost:8765', size: 18, title: tr('Indirizzo del bridge aptico') }), h('div', { id: 'devstat', class: 'small' }));
    setDevice('mouse');

    const say = (t, kind = 'info', sec = 4) => { msg.textContent = tr(t); msg.className = 'msg show ' + kind; msgT = sec; };
    const setInstr = html => instr.innerHTML = tr(html);

    /* ---- fase: orientamento ---- */
    let separated = false, meatusFound = false, marks = [], closingSeq = null;
    function orientUI() {
      ctrls.innerHTML = '';
      if (S.sex === 'female') {
        setInstr('<b>Orientamento.</b> Divarica le piccole labbra con la mano non dominante, poi fai clic sul <b>meato uretrale</b>.');
        ctrls.append(h('button', { onclick: e => { separated = true; e.target.disabled = true; } }, 'Divarica le piccole labbra'));
      } else {
        setInstr('<b>Orientamento.</b> Retrai il prepuzio, porta il pene in posizione adeguata per l\'inserimento, poi lubrifica.');
        ctrls.append(h('button', { onclick: e => { st.foreskinRetracted = true; pr.foreskin = true; e.target.disabled = true; } }, 'Retrai il prepuzio'), angleCtl());
        ctrls.append(lubeBtn());
      }
    }
    function angleCtl() {
      const out = h('span', {}, st.angle + '°');
      return h('label', { class: 'ctl' }, 'Angolo del pene rispetto all\'addome ', h('input', { type: 'range', min: 0, max: 100, value: st.angle, id: 'ang',
        oninput: e => { st.angle = +e.target.value; out.textContent = st.angle + '°'; } }), out);
    }
    const contaminated = () => S.sex === 'female' && pr.vaginalInsertion && !pr.catheterChanged;
    // catetere contaminato (toccata la vagina): il pulsante resta in cima ai comandi finché non lo si sostituisce
    function showReplace() {
      if (ctrls.querySelector('.replace')) return;
      ctrls.prepend(h('button', { class: 'danger replace', onclick: e => {
        pr.catheterChanged = true; e.target.remove();
        say('Catetere sostituito con uno nuovo sterile. Alcuni protocolli lasciano il primo catetere in vagina come riferimento.', 'info', 6);
        setInstr(meatusFound ? '<b>Catetere sostituito.</b> Ora lubrifica la punta del nuovo catetere.' : '<b>Catetere sostituito.</b> Divarica le piccole labbra e fai clic sul <b>meato uretrale</b>, tra il clitoride e l\'orifizio vaginale.');
      } }, 'Sostituisci il catetere'));
    }
    function lubeBtn() {
      return h('button', { onclick: e => {
        if (S.sex === 'male' && !st.foreskinRetracted) { say('Prima retrai il prepuzio.', 'warn'); return; }
        if (contaminated()) { say('Sostituisci prima il catetere contaminato.', 'bad'); showReplace(); return; }
        e.target.disabled = true; st.lubricated = true; pr.lubricated = true;
        if (S.sex === 'male') {
          say('Gel lubrificante-anestetico instillato in uretra: attendi l\'effetto (accelerato).', 'info', 5);
          let t = 5; const iv = setInterval(() => { t--; e.target.textContent = tr('Attesa effetto anestetico: {0} s', t); if (t <= 0) { clearInterval(iv); pr.gelWait = true; e.target.textContent = tr('Lubrificazione completata'); startInsert(); } }, 1000);
        } else { say('Punta del catetere lubrificata.', 'ok'); startInsert(); }
      } }, S.sex === 'male' ? 'Instilla il gel in uretra' : 'Lubrifica la punta del catetere');
    }
    cv.addEventListener('click', e => {
      if (phase !== 'orient' || S.sex !== 'female') return;
      const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) * 900 / r.width, y = (e.clientY - r.top) * 560 / r.height;
      const hit = VCT.render.vulvaHit(x, y);
      if (!hit) return;
      if (hit === 'meato' && separated) {
        marks.push({ x, y, ok: true }); say('Meato identificato.', 'ok'); meatusFound = true;
        ctrls.innerHTML = ''; ctrls.append(lubeBtn());
        if (contaminated()) { showReplace(); setInstr('<b>Meato identificato.</b> Prima sostituisci il catetere contaminato, poi lubrifica la punta di quello nuovo.'); }
        else setInstr('<b>Meato identificato.</b> Lubrifica la punta del catetere.');
      } else if (hit === 'meato') { say('Divarica prima le piccole labbra per vedere bene il meato.', 'warn'); }
      else {
        marks.push({ x, y, ok: false }); pr.wrongClicks.push(hit);
        if (hit === 'vagina') {
          pr.vaginalInsertion = true; pr.catheterChanged = false;
          say('Catetere inserito in vagina: il catetere è contaminato e va sostituito con uno nuovo sterile.', 'bad', 7);
          showReplace();
          setInstr('<b>Catetere contaminato.</b> Premi <b>Sostituisci il catetere</b> (pulsante rosso a destra) per prenderne uno nuovo sterile, poi individua il meato.');
        } else say(training ? 'Non è il meato: il meato si trova tra il clitoride e l\'orifizio vaginale.' : 'Struttura errata.', 'bad');
      }
    });

    /* ---- fase: inserimento ---- */
    function startInsert() {
      if (S.sex === 'female' && pr.vaginalInsertion && !pr.catheterChanged) { say('Sostituisci prima il catetere contaminato.', 'bad'); return; }
      phase = 'insert'; updateProgress(); ctrls.innerHTML = ''; pushBtns.style.display = ''; dragHint.classList.add('show');
      cv.addEventListener('pointerdown', () => dragHint.classList.remove('show'), { once: true });
      setInstr(S.sex === 'male'
        ? '<b>Inserimento.</b> Tieni il pene sollevato e fai avanzare il catetere con delicatezza. Se incontri resistenza allo sfintere, fai fare alla persona un <b>respiro profondo</b>; a livello della curva bulbare <b>abbassa il pene</b> verso le gambe. <b>Non forzare mai.</b> Quando vedi l\'urina, avanza fino alla biforcazione (+2–3 cm), poi gonfia il palloncino.'
        : '<b>Inserimento.</b> Fai avanzare il catetere verso l\'alto e indietro, con delicatezza. Se senti resistenza, chiedi un <b>respiro profondo</b>. Quando vedi l\'urina, avanza ancora di 2–3 cm, poi gonfia il palloncino.');
      ctrls.append(h('button', { onclick: () => { st.breathT = P.breathSeconds; pr.breaths++; say('"Faccia un respiro profondo…": lo sfintere si rilassa.', 'info'); } }, 'Respiro profondo'));
      if (S.sex === 'male') ctrls.append(angleCtl());
      ctrls.append(h('button', { id: 'bal', onclick: inflate }, 'Gonfia il palloncino'), h('button', { id: 'defl', style: 'display:none', onclick: deflate }, 'Sgonfia il palloncino'));
      ctrls.append(h('button', { class: 'ghost', onclick: abort }, 'Interrompi e chiama un esperto'));
      cv.focus();
    }
    function inflate() {
      const need = st.bladderCm + (S.sex === 'male' ? 2 : 1.5);
      st.balloon = true;
      if (st.tip < st.bladderCm) {
        st.balloonInUrethra = true; pr.balloon = 'urethra';
        say('ERRORE: palloncino gonfiato in uretra. Dolore intenso e rischio di lesione: sgonfia subito!', 'bad', 8);
        $('#defl').style.display = ''; $('#bal').style.display = 'none';
      } else {
        pr.balloon = pr.balloon === 'urethra' ? 'urethra-corrected' : (st.tip >= need ? 'ok' : 'shallow');
        say(st.tip >= need ? 'Palloncino gonfiato in vescica con acqua sterile (10 ml). Ora esegui una trazione delicata.' : 'Palloncino gonfiato vicino al collo vescicale: era meglio avanzare ancora prima di gonfiare.', st.tip >= need ? 'ok' : 'warn', 6);
        $('#bal').style.display = 'none';
        setInstr('<b>Trazione delicata.</b> Ritira lentamente il catetere (trascina verso il basso) finché senti la resistenza del palloncino contro il collo vescicale.');
        if (VCT._device && VCT._device.sendProfile) VCT._device.sendProfile(st);
      }
    }
    function deflate() { st.balloon = false; st.balloonInUrethra = false; $('#defl').style.display = 'none'; $('#bal').style.display = ''; say('Palloncino sgonfiato. Avanza fino in vescica prima di gonfiare.', 'info'); }
    function abort() {
      if (!confirm(tr('Interrompere la procedura e chiamare un collega esperto o il medico?'))) return;
      pr.aborted = { cm: +st.tip.toFixed(1), where: VCT.sim.landmarkAt(S.sex, st.tip) };
      closingUI();
    }

    function closingUI() {
      phase = 'closing'; updateProgress(); ctrls.innerHTML = ''; pushBtns.style.display = 'none'; dragHint.classList.remove('show');
      const correct = VCT.data.closing[S.sex], dis = DISTRACTORS.closing[S.sex];
      const { seq, seqBox, pool } = sequenceEditor(shuffle(correct.concat(dis)));
      closingSeq = seq;
      setInstr(pr.aborted ? '<b>Procedura interrotta.</b> Completa comunque il riordino e la documentazione.' : '<b>Completamento.</b> Componi la sequenza finale.');
      ctrls.append(h('h4', {}, 'Azioni'), pool, h('h4', {}, 'Sequenza'), seqBox, h('button', { class: 'primary', onclick: () => {
        if (!seq.length) return;
        pr.closing = { seq, wrong: seq.filter(t => dis.includes(t)), missing: correct.filter(t => !seq.includes(t)),
          ratio: lcs(seq.filter(t => correct.includes(t)), correct) / correct.length };
        finish();
      } }, 'Concludi e valuta'));
    }
    function finish() {
      pr.peak = st.peak; pr.traumas = st.traumas.slice(); pr.dangerTime = st.dangerTime; pr.finalTip = st.tip;
      S.durationS = Math.round((Date.now() - S.started) / 1000);
      go('eval');
    }

    /* ---- ciclo di simulazione ---- */
    let last = performance.now();
    const frame = now => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      stage.showZoom(!(phase === 'orient' && S.sex === 'female'));
      if (phase === 'orient' && S.sex === 'female') {
        VCT.render.drawVulva(ctx, separated, marks);
      } else {
        if (phase === 'insert') {
          const dev = VCT._device;
          let hand = dev ? dev.readHand(st, dt) : st.hand;
          if (st.tip < 0 && hand < st.tip) hand = st.tip;  // non si estrae oltre l'inizio
          const before = st.traumas.length;
          VCT.sim.step(st, dt, hand);
          if (dev) dev.render(st);
          if (st.tip > 6 && pr.angleAtEntry == null && S.sex === 'male') pr.angleAtEntry = st.angle;
          if (st.traumas.length > before) say(tr('Forza eccessiva a livello di: {0}. NON FORZARE: fermati, ritira leggermente, rivaluta.', st.traumas[st.traumas.length - 1].where), 'bad', 6);
          else if (st.force > P.warn && msgT <= 0) say(training ? hint(st) : 'Resistenza elevata.', 'warn', 2.5);
          if (st.urineFlow && !pr.urineSeen) { pr.urineSeen = true; say('Urina nel catetere: sei in vescica. Avanza ancora prima di gonfiare il palloncino.', 'ok', 6); }
          if (st.urineFlow) urineLevel = Math.max(0.15, urineLevel - dt * 0.01);
          if (st.atHub && !pr.hubWarn && st.tip < st.bladderCm) { pr.hubWarn = true; pr.tooShort = true; say('Il catetere è inserito fino al raccordo ma non è in vescica: è troppo corto per questa persona.', 'bad', 8); }
          if (st.balloon && !st.balloonInUrethra && !pr.traction && st.tip <= st.bladderCm + 0.35 && st.force < -0.4) {
            pr.traction = true; say('Palloncino a contatto con il collo vescicale. Ottimo.', 'ok'); setTimeout(closingUI, 1200);
          }
          if (pr.angleAtEntry != null && pr.lowered == null && st.tip > 14 && st.tip < 17.5 && st.angle <= 60) pr.lowered = true;
        }
        stage.draw(st, { showCatheter: phase !== 'orient' || S.sex === 'male', urineLevel });
        if (phase === 'orient' && S.sex === 'male') st.tip = -1.5, st.hand = -1.5;
        // completamento: il prepuzio torna sul glande non appena l'azione è nella sequenza
        if (phase === 'closing' && S.sex === 'male' && closingSeq) st.foreskinRetracted = !closingSeq.includes(VCT.data.closing.male[0]);
      }
      // indicatore
      const f = Math.max(0, st.force), pct = Math.min(1, f / P.max);
      fill.style.width = (pct * 100) + '%';
      fill.style.background = f > P.danger ? '#d32f2f' : f > P.warn ? '#f0a500' : '#2e9e4b';
      peak.style.left = (Math.min(1, st.peak / P.max) * 100) + '%';
      gval.textContent = (st.force < -0.05 ? tr('trazione') + ' ' + (-st.force).toFixed(2) : f.toFixed(2)) + ' N';
      const inside = Math.max(0, st.tip);
      const sph = tr(st.tone < 0.6 ? 'Sfintere rilassato' : 'Sfintere contratto');
      depth.innerHTML = `<b>${tr('Profondità:')}</b> ${inside.toFixed(1)} cm` + (training && phase === 'insert' ? `<br><span class="small">${VCT.sim.landmarkAt(S.sex, inside)}</span>` : '') +
        `<br><span class="small">` + (S.sex === 'male' ? tr('Angolo pene: {0}°', st.angle) + ' · ' : '') + sph + `</span>`;
      if (training) {
        VCT.render.drawProfile(pctx, st, 420, 120);
        const key = st.angle + '|' + st.tone.toFixed(1);
        if (key !== lastProfileKey && VCT._device && VCT._device.sendProfile) { lastProfileKey = key; VCT._device.sendProfile(st); }
      }
      if (msgT > 0) { msgT -= dt; if (msgT <= 0) msg.className = 'msg'; }
      loop = requestAnimationFrame(frame);
    };
    orientUI();
    loop = requestAnimationFrame(frame);
  }

  function hint(st) {
    const top = st.parts.slice().sort((a, b) => b.v - a.v)[0];
    if (!top) return 'Resistenza elevata: procedi con calma.';
    const n = top.name;
    if (n === 'Curva penoscrotale') return 'Resistenza alla curva penoscrotale: solleva il pene a circa 90° rispetto all\'addome.';
    if (n === 'Curva bulbare') return 'Curva bulbare: abbassa delicatamente il pene verso le gambe.';
    if (n.startsWith('Sfintere')) return 'Sfintere contratto: chiedi un respiro profondo e attendi, senza forzare.';
    if (n.startsWith('Prostata')) return 'Resistenza prostatica: non forzare. Valuta un catetere a punta curva o chiama un esperto.';
    if (n === 'Meato') return 'Resistenza al meato: controlla calibro e lubrificazione.';
    if (n === 'Parete vescicale') return 'Sei contro la parete vescicale: non avanzare oltre.';
    return tr('Resistenza: {0}', tr(n));
  }

  /* ---------------- 4. Valutazione ---------------- */
  function evaluation(main) {
    const pr = S.proc, P = VCT.data.physics, items = [], crit = [];
    const row = (area, got, max, notes) => items.push({ area, got: Math.max(0, Math.min(max, Math.round(got * 10) / 10)), max, notes });
    const p = S.prep;
    if (!S.skipPrep) {
    row('Materiale', p.materials.score, 10, [...p.materials.missing.map(m => tr('Mancante: {0}', m)), ...p.materials.wrong.map(m => tr('Superfluo o errato: {0}', m))]);
    row('Scelta del catetere', p.catheter.score, 10, p.catheter.fb.filter(f => f[0] !== true).map(f => f[1]));
    if (p.catheter.latexError) crit.push(tr('Catetere in lattice a una persona allergica al lattice.'));
    row('Preparazione della persona', p.patient.score, 10, [...p.patient.missing.map(t => tr('Manca: {0}', t)), ...p.patient.wrong.map(t => tr('Da non fare: {0}', t)), tr('Posizione: {0}', p.patient.position)]);
    row('Igiene e asepsi', p.asepsis.score, 10, [...p.asepsis.missing.map(t => tr('Manca: {0}', t)), ...p.asepsis.wrong.map(t => tr('Da non fare: {0}', t))]);
    }

    // orientamento
    let o = 8; const on = [];
    if (S.sex === 'female') {
      o -= pr.wrongClicks.length * 3;
      if (pr.wrongClicks.length) on.push(tr('Strutture scambiate per il meato: {0}', pr.wrongClicks.map(w => tr(w)).join(', ')));
      if (pr.vaginalInsertion) { on.push(pr.catheterChanged ? 'Inserimento in vagina: catetere sostituito correttamente.' : 'Inserimento in vagina senza sostituire il catetere.'); if (!pr.catheterChanged) crit.push(tr('Catetere contaminato non sostituito.')); }
    } else {
      if (!pr.foreskin) { o -= 3; on.push('Prepuzio non retratto.'); }
      if (pr.angleAtEntry == null || pr.angleAtEntry < 70) { o -= 5; on.push(tr('Pene non sollevato a circa 90° durante l\'inserimento nell\'uretra peniena ({0}°).', pr.angleAtEntry ?? '–')); }
    }
    row('Orientamento anatomico', o, 8, on);
    row('Lubrificazione', (pr.lubricated ? 3 : 0) + (S.sex === 'male' ? (pr.gelWait ? 1 : 0) : 1), 4, pr.lubricated ? [] : ['Lubrificazione non eseguita.']);

    const fn = [];
    let fs = 25 - pr.traumas.length * 8 - Math.max(0, pr.peak - P.warn) * 5;
    pr.traumas.forEach(t => fn.push(tr('Forza eccessiva ({0} N) a {1} cm: {2}.', t.force, t.cm, t.where)));
    fn.push(tr('Picco di forza: {0} N (zona sicura sotto {1} N).', pr.peak.toFixed(2), P.warn));
    if (S.sex === 'male') {
      if (!pr.breaths) fn.push('Non hai mai chiesto un respiro profondo per rilassare lo sfintere.');
      if (!pr.lowered) fn.push('Non hai abbassato il pene per superare la curva bulbare.');
    }
    if (pr.tooShort) { fn.push('Catetere troppo corto per l\'uretra maschile.'); crit.push(tr('Catetere di lunghezza inadeguata.')); }
    if (pr.traumas.length) crit.push(tr('Manovra forzata con rischio di lesione uretrale o falsa strada.'));
    if (pr.aborted) fn.push(tr('Procedura interrotta a {0} cm ({1}): chiedere aiuto davanti a una resistenza che non si supera è il comportamento corretto.', pr.aborted.cm, pr.aborted.where));
    row('Avanzamento e gestione delle resistenze', pr.aborted && !pr.urineSeen ? Math.min(fs, 15) : fs, 25, fn);

    let b = 0; const bn = [];
    if (pr.balloon === 'ok') b = 10; else if (pr.balloon === 'shallow') { b = 6; bn.push('Palloncino gonfiato troppo vicino al collo vescicale.'); }
    else if (pr.balloon === 'urethra-corrected') { b = 2; bn.push('Palloncino gonfiato in uretra (poi corretto).'); crit.push(tr('Palloncino gonfiato in uretra.')); }
    else if (pr.balloon === 'urethra') { b = 0; crit.push(tr('Palloncino gonfiato in uretra.')); }
    else bn.push('Palloncino non gonfiato.');
    if (pr.traction) b += 3; else bn.push('Trazione delicata di verifica non eseguita.');
    row('Palloncino e verifica', b, 13, bn);

    const cl = pr.closing || { ratio: 0, wrong: [], missing: VCT.data.closing[S.sex] };
    row('Completamento e documentazione', cl.ratio * 10 - cl.wrong.length * 2, 10, [...cl.missing.map(t => tr('Manca: {0}', t)), ...cl.wrong.map(t => tr('Da non fare: {0}', t))]);
    if (S.sex === 'male' && cl.missing.includes(VCT.data.closing.male[0])) crit.push(tr('Prepuzio non riposizionato: rischio di parafimosi.'));

    // senza preparazione il punteggio della sola procedura è riportato su 100
    const max = items.reduce((a, i) => a + i.max, 0), total = Math.round(items.reduce((a, i) => a + i.got, 0) * 100 / max);
    const passed = total >= 70 && !crit.length;
    const hist = JSON.parse(localStorage.getItem('vct.history') || '[]');
    hist.push({ date: Date.now(), scenario: S.scenario.title, mode: S.mode, score: total, critical: crit.length, skipPrep: !!S.skipPrep });
    localStorage.setItem('vct.history', JSON.stringify(hist.slice(-100)));

    main.append(h('section', { class: 'card' },
      h('div', { class: 'result ' + (passed ? 'pass' : 'fail') }, h('div', { class: 'big' }, total + '/100'),
        h('div', {}, h('b', {}, passed ? 'Prova superata' : 'Prova da ripetere'), h('br'), S.scenario.title, h('br'),
          h('span', { class: 'small' }, tr(S.mode === 'exam' ? 'Modalità esame · durata {0} min {1} s · catetere {2} Ch' : 'Modalità allenamento · durata {0} min {1} s · catetere {2} Ch', Math.floor(S.durationS / 60), S.durationS % 60, S.catheter.ch)))),
      S.skipPrep ? h('p', { class: 'small' }, tr('Preparazione saltata: il punteggio riguarda la sola procedura ({0} punti su {1}, riportati su 100).', Math.round(items.reduce((a, i) => a + i.got, 0)), max)) : '',
      crit.length ? h('div', { class: 'crit' }, h('h4', {}, 'Errori critici'), h('ul', {}, crit.map(c => h('li', {}, c)))) : '',
      h('table', { class: 'tbl' }, h('tr', {}, h('th', {}, 'Area'), h('th', {}, 'Punti'), h('th', {}, 'Osservazioni')),
        items.map(i => h('tr', {}, h('td', {}, i.area), h('td', { class: 'num' }, i.got + ' / ' + i.max), h('td', {}, i.notes.length ? h('ul', {}, i.notes.map(n => h('li', {}, n))) : '✓')))),
      h('p', { class: 'small' }, 'Soglia indicativa: 70/100 e nessun errore critico. Punteggi e soglie sono da concordare con i docenti.'),
      h('div', { class: 'actions' }, h('button', { onclick: () => window.print() }, 'Stampa / PDF'),
        h('button', { onclick: () => start(S.sex, S.mode, S.scenario.id, S.skipPrep) }, 'Ripeti lo stesso scenario'),
        h('button', { class: 'primary', onclick: () => go('home') }, 'Nuova prova'),
        h('button', { onclick: () => window.cateterismo.esegui('ph ins') }, 'Continua: cura, controlli e rimozione'))));
  }

  window.addEventListener('DOMContentLoaded', () => { VCT.i18nPage(); go('home'); });
  VCT.app = { go, get session() { return S; } };
})();

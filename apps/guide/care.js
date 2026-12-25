/* Pezzi comuni dei moduli di pratica infermieristica (vitals, dosage, hands, meds, cannula, glucose, bls, transfusion, trach).
   Si carica dopo voice.js e prima dei dati del modulo: <script src="../guide/care.js"></script>. Usa kit.js solo quando la pagina è pronta.
   - Care.foot(nota, fonti, data)            piè di pagina con le fonti e la data di verifica (APP.foot)
   - Care.mix()                              rimescola con ordine fisso le opzioni di QUIZ e CASES (nei dati la giusta è la prima)
   - Care.why(WHY)                           attacca a QUIZ lezione e spiegazione, stesso ordine
   - Care.drill(id, { gen, n, d })           serie di prove: gen(i) → { q, fig, o:[…giusta per prima], f } oppure { q, fig, num, unit, tol, steps, f }
   - Care.order(id, { steps:[[it,en,perché it,perché en]], d })   rimettere in ordine
   - Care.ac(), tone(), thump(), noise()     suoni sintetizzati (WebAudio)
   - Care.loop(selettore, f)                 animazione che si ferma da sola quando la figura non c'è più
   I risultati migliori (in %) stanno in localStorage «<app>-ex-<id>», letti dal percorso guidato con «store:ex-<id>:<minimo>». */
window.Care = (() => {
  'use strict';
  const X = (it, en) => lang === 'it' ? it : en;
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  /* numeri: al massimo d decimali, senza zeri finali, virgola in italiano */
  const num = (x, d = 2) => { const s = String(+(+x).toFixed(d)); return lang === 'it' ? s.replace('.', ',') : s; };
  const parse = s => { s = String(s).trim().replace(/\s/g, '').replace(',', '.'); return /^-?\d*\.?\d+$/.test(s) ? +s : NaN; };

  const css = document.createElement('style'); css.textContent = `
.cx-q{font-size:1.08rem;margin:0 0 10px}.cx-in{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:10px 0}
.cx-in input{width:150px;font-size:1.25rem;font-weight:700;padding:8px 10px;background:#0f171c;border:1px solid #4a5a65;border-radius:9px}
.cx-steps{margin:8px 0 0;padding-left:20px}.cx-steps li{margin:3px 0}.cx-head{display:flex;justify-content:space-between;gap:10px;align-items:center;margin-bottom:8px}
.cx-big{font-size:2.4rem;font-weight:800;line-height:1.1}.cx-ord{display:grid;grid-template-columns:1fr 1fr;gap:16px;align-items:start}
.cx-ord ol{margin:0;padding-left:26px}.cx-ord li{margin:0 0 7px}.cx-ord li span{display:block;color:var(--mute);font-size:.86rem}
.cx-shake{animation:cxs .3s}@keyframes cxs{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
.cx-src summary{cursor:pointer;color:var(--acc2)}.cx-src ul{margin:6px 0 0;padding-left:18px}.cx-src li{margin:3px 0}
.cx-2{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(320px,1fr);gap:16px;align-items:start}
.cx-3{display:grid;grid-template-columns:minmax(0,1fr) 330px;gap:16px;align-items:start}
.cx-tabs{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 12px}.cx-tabs button{border-radius:999px;padding:5px 13px}
.cx-kv{display:grid;grid-template-columns:1fr auto;gap:5px 12px}.cx-kv b{text-align:right}
.cx-warn{border-left:4px solid var(--acc);background:#2a1a18;padding:9px 12px;border-radius:9px;margin:8px 0}
.cx-ok{border-left:4px solid var(--ok);background:#16291f;padding:9px 12px;border-radius:9px;margin:8px 0}
.cx-tip{border-left:4px solid var(--acc2);background:var(--card2);padding:9px 12px;border-radius:9px;margin:8px 0}
label.cx-r{display:block;margin:8px 0}label.cx-r span{display:flex;justify-content:space-between}label.cx-r input[type=range]{width:100%;accent-color:var(--acc)}
.wrap .row button:disabled{opacity:.42;cursor:default}.wrap input[type=range]{accent-color:var(--acc)}.wrap .card+.card{margin-top:0}.stack>*+*{margin-top:12px!important}`;
  document.head.append(css);

  /* ---------- fonti ---------- */
  const foot = (note, src, when) => [0, 1].map(i => `${note[i]} <b>${i ? 'Always follow your local protocol.' : 'Segui sempre il protocollo della tua sede.'}</b>
    <details class="cx-src" open><summary>${i ? 'Sources (checked ' : 'Fonti (verificate il '}${i ? when[1] : when[0]})</summary><ul>${src.map(([n, u]) => `<li>${u ? `<a href="${u}" target="_blank" rel="noopener">${Array.isArray(n) ? n[i] : n}</a>` : Array.isArray(n) ? n[i] : n}</li>`).join('')}</ul></details>`);

  /* ---------- quiz e casi ---------- */
  const mix = () => { let seed = 11; const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const f = q => { const ix = q.o.map((_, i) => i); for (let i = ix.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [ix[i], ix[j]] = [ix[j], ix[i]]; } const o = q.o; q.o = ix.map(i => o[i]); q.c = ix.indexOf(q.c || 0); };
    QUIZ.forEach(f); CASES.forEach(c => c.steps.forEach(f)); };
  const why = W => { if (W.length !== QUIZ.length) console.error('why.js: ' + W.length + ' righe per ' + QUIZ.length + ' domande'); QUIZ.forEach((q, i) => { if (W[i]) { q.l = W[i][0]; q.f = [W[i][1], W[i][2]]; } }); };
  const best = (id, v) => { const k = 'ex-' + id; if (v > store.get(k, 0)) store.set(k, v); return store.get(k, 0); };
  const verdict = p => p >= 90 ? X('Ottimo: puoi passare oltre.', 'Excellent: you can move on.') : p >= 70 ? X('Bene. Rifallo finché diventa automatico.', 'Good. Repeat until it becomes automatic.') : X('Rivedi la lezione e riprova: qui si può sbagliare senza conseguenze.', 'Review the lesson and try again: here mistakes have no consequences.');

  /* ---------- serie di prove ---------- */
  const drills = {};
  function drill(id, o) {
    const n = o.n || 10; let S = null;
    const mk = i => { const q = o.gen(i); if (q.o) { const ix = q.keep ? q.o.map((_, j) => j) : shuffle(q.o.map((_, j) => j)); q.c = ix.indexOf(0); q.o = ix.map(j => q.o[j]); } return q; };
    const start = () => { S = { k: 0, ok: 0, a: null, q: mk(0) }; };
    const inner = () => { if (!S) start(); const b = store.get('ex-' + id, 0);
      if (S.k >= n) { const p = Math.round(S.ok / n * 100); return `<div class="card"><h3>${X('Risultato', 'Result')}</h3><div class="cx-big">${S.ok}/${n}</div><p>${verdict(p)}</p><p class="small muted">${X('Miglior risultato', 'Best')}: ${best(id, p)} %</p><button class="pri" data-x="again">${X('Nuova serie', 'New series')}</button></div>`; }
      const q = S.q, done = S.a != null, num_ = q.num != null;
      return `<div class="card"><div class="cx-head"><span class="muted small">${S.k + 1}/${n}${b ? ' · ' + X('migliore', 'best') + ' ' + b + ' %' : ''}</span><span class="pill">${S.ok} ✓</span></div><div class="prog" style="margin-bottom:12px"><i style="width:${S.k / n * 100}%"></i></div>
        ${q.fig ? (typeof q.fig === 'function' ? q.fig(done) : q.fig) : ''}<p class="cx-q">${t(q.q)}</p>
        ${num_ && !done && q.steps ? `<details class="small muted"><summary style="cursor:pointer">${X('Un aiuto per partire', 'A hint to start')}</summary>${t(q.steps[0])}</details>` : ''}${num_ ? `<form class="cx-in"><input inputmode="decimal" autocomplete="off" aria-label="${X('La tua risposta', 'Your answer')}" value="${done ? esc(S.raw) : ''}" ${done ? 'disabled' : ''}><b>${t(q.unit)}</b>${done ? '' : `<button class="pri">${X('Controlla', 'Check')}</button>`}</form>`
          : q.o.map((x, j) => `<button class="opt ${done ? (j === q.c ? 'good' : j === S.a ? 'bad' : '') : ''}" data-o="${j}">${t(x)}</button>`).join('')}
        ${done ? `<div class="fb" role="status"><b>${S.good ? X('Giusto.', 'Right.') : num_ ? X('La risposta è ', 'The answer is ') + num(q.num, 3) + ' ' + t(q.unit) + '.' : X('Non è così.', 'Not quite.')}</b> ${S.slip || ''} ${q.f ? t(q.f) : ''}${q.steps ? `<ol class="cx-steps">${q.steps.map(s => `<li>${t(s)}</li>`).join('')}</ol>` : ''}</div><button class="pri" data-x="next" style="margin-top:10px">${X('Avanti →', 'Next →')}</button>` : ''}</div>`; };
    const slip = (v, r) => { if (!(v > 0) || !(r > 0)) return ''; const f = v / r; for (const m of [10, 100, 1000]) { if (Math.abs(f / m - 1) < .02) return `<b style="color:var(--acc)">${X(`Virgola spostata: sarebbe una dose ${m} volte più alta.`, `Decimal slip: this would be a dose ${m} times higher.`)}</b>`; if (Math.abs(f * m - 1) < .02) return `<b style="color:var(--acc)">${X(`Virgola spostata: sarebbe una dose ${m} volte più bassa.`, `Decimal slip: this would be a dose ${m} times lower.`)}</b>`; } return ''; };
    const answer = v => { const q = S.q; if (S.a != null) return; if (q.num != null) { S.raw = v; const x = parse(v); if (isNaN(x)) { toast(X('Scrivi un numero, per esempio 12,5', 'Type a number, for example 12.5')); return; } S.a = x; S.good = Math.abs(x - q.num) <= (q.tol != null ? q.tol : Math.abs(q.num) * .005 + 1e-9); S.slip = S.good ? '' : slip(x, q.num); } else { S.a = +v; S.good = S.a === q.c; S.slip = ''; } if (S.good) S.ok++; };
    const draw = () => { const e = document.getElementById('dr-' + id); if (!e) return; e.innerHTML = inner(); wire(e); };
    const wire = e => { e.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { answer(b.dataset.o); draw(); });
      const f = e.querySelector('form'); if (f) f.onsubmit = ev => { ev.preventDefault(); answer(f.querySelector('input').value); draw(); };
      const x = e.querySelector('[data-x]'); if (x) x.onclick = () => { if (x.dataset.x === 'again') start(); else { S.k++; S.a = null; if (S.k < n) S.q = mk(S.k); } draw(); const i = e.querySelector('form input'); if (i) i.focus(); }; o.after && o.after(e, S); };
    return drills[id] = { html: () => `${o.d ? `<p class="muted">${t(o.d)}</p>` : ''}<div id="dr-${id}">${inner()}</div>`, bind: () => { const e = document.getElementById('dr-' + id); if (e) wire(e); }, reset: () => { S = null; }, get state() { if (!S) start(); return S; }, mk, answer, draw, n };
  }

  /* ---------- rimettere in ordine ---------- */
  function order(id, o) {
    let S = null; const n = o.steps.length;
    const start = () => { S = { got: [], err: 0, pool: shuffle(o.steps.map((_, i) => i)), last: null }; };
    const st = s => X(s[0], s[1]), wy = s => X(s[2], s[3]);
    const inner = () => { if (!S) start(); const end = S.got.length === n, p = Math.round(n / (n + S.err) * 100); if (end) best(id, p);
      return `<div class="cx-ord"><div class="card"><h3>${end ? X('Sequenza completa', 'Sequence complete') : X('Qual è il prossimo passo?', 'What is the next step?')}</h3>
        ${end ? `<div class="cx-big">${p} %</div><p>${S.err ? X(`${S.err} tentativi fuori ordine. `, `${S.err} out-of-order attempts. `) : ''}${verdict(p)}</p><button class="pri" data-x="again">${X('Ripeti', 'Again')}</button>` : S.pool.filter(i => !S.got.includes(i)).map(i => `<button class="opt ${S.last === i ? 'bad cx-shake' : ''}" data-s="${i}">${st(o.steps[i])}</button>`).join('')}
        ${!end && S.last != null ? `<p class="small" style="color:var(--acc)">${X('Non ancora: prima manca un altro passo.', 'Not yet: another step comes first.')}</p>` : ''}</div>
        <div class="card"><h3>${X('Fatto', 'Done')} <span class="pill">${S.got.length}/${n}</span></h3><ol>${S.got.map(i => `<li>${st(o.steps[i])}${wy(o.steps[i]) ? `<span>${wy(o.steps[i])}</span>` : ''}</li>`).join('')}</ol>${S.got.length ? '' : `<p class="small muted">${X('Ogni passo giusto compare qui con il suo perché.', 'Each correct step appears here with its reason.')}</p>`}</div></div>`; };
    const press = i => { if (i === S.got.length) { S.got.push(i); S.last = null; } else { S.err++; S.last = i; } };
    const draw = () => { const e = document.getElementById('or-' + id); if (!e) return; e.innerHTML = inner(); wire(e); };
    const wire = e => { e.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { press(+b.dataset.s); draw(); }); const x = e.querySelector('[data-x]'); if (x) x.onclick = () => { start(); draw(); }; };
    return { html: () => `${o.d ? `<p class="muted">${t(o.d)}</p>` : ''}<div id="or-${id}">${inner()}</div>`, bind: () => { const e = document.getElementById('or-' + id); if (e) wire(e); }, reset: () => { S = null; }, press, draw, n, get state() { if (!S) start(); return S; } };
  }

  /* ---------- suoni ---------- */
  let AC = null; const ac = () => { if (!AC) try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } if (AC && AC.state === 'suspended') AC.resume(); return AC; };
  const env = (g, v, a, d, at) => { g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(Math.max(.0002, v), at + a); g.gain.exponentialRampToValueAtTime(0.0001, at + a + d); };
  const tone = (f, d = .15, v = .2, type = 'sine') => { const c = ac(); if (!c) return; const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.value = f; env(g, v, .008, d, c.currentTime); o.connect(g).connect(c.destination); o.start(); o.stop(c.currentTime + d + .1); };
  const thump = (v = .6, f = 70, d = .09) => { const c = ac(); if (!c || v < .01) return; const n = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(f * 1.7, n); o.frequency.exponentialRampToValueAtTime(f, n + .04); env(g, v, .006, d, n); o.connect(g).connect(c.destination); o.start(); o.stop(n + d + .1); };
  const noise = (d = .2, v = .15, lo = 200, q = .8) => { const c = ac(); if (!c || v < .005) return; const n = c.currentTime, len = Math.ceil(c.sampleRate * d), b = c.createBuffer(1, len, c.sampleRate), x = b.getChannelData(0); for (let i = 0; i < len; i++) x[i] = Math.random() * 2 - 1; const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = b; f.type = 'bandpass'; f.frequency.value = lo; f.Q.value = q; env(g, v, d * .25, d * .7, n); s.connect(f).connect(g).connect(c.destination); s.start(); };

  /* ---------- animazioni ---------- */
  const loop = (sel, f) => { const el = document.querySelector(sel); if (!el) return; let last = performance.now(); const step = now => { if (!el.isConnected) return; const dt = Math.min(.1, (now - last) / 1000); last = now; f(dt, now / 1000, el); requestAnimationFrame(step); }; requestAnimationFrame(step); };
  const subtabs = (cur, list, attr = 'sub') => `<div class="cx-tabs">${list.map(([k, n]) => `<button data-${attr}="${k}" class="${k === cur ? 'on' : ''}">${t(n)}</button>`).join('')}</div>`;
  const each = (sel, f) => document.querySelectorAll('#main ' + sel).forEach(f);
  const b = s => s.split('|');   // 'italiano|inglese' → [it, en]
  const Q = (q, o) => ({ q: b(q), o: o.map(b), c: 0 });   // domanda di quiz: la giusta per prima
  /* forme brevi: lezione L(id, titolo, [[comandi, testo]]), caso C(id, titolo, introduzione, [[domanda, [opzioni, giusta per prima], spiegazione, comandi]]), capitolo M(id, titolo, scheda, [paragrafi]) */
  const L_ = (id, t, st) => ({ id, t: b(t), steps: st.map(([d, s]) => ({ do: d, s: b(s) })) });
  const C = (id, t, i, st) => ({ id, t: b(t), intro: b(i), steps: st.map(([q, o, f, go]) => ({ q: b(q), o: o.map(b), c: 0, f: b(f), go })) });
  const M = (id, t, go, p) => ({ id, t: b(t), go, p: p.map(b) });
  return { X, b, Q, L: L_, C, M, rnd, pick, shuffle, num, parse, foot, mix, why, drill, order, drills, best, verdict, ac, tone, thump, noise, loop, subtabs, each };
})();

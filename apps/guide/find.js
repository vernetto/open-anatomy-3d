/* Arrivo dalla ricerca della home: ?cerca=[parole, tipo, titolo, pezzo di testo, identificativi, contesto]. guide.js carica questo file solo se serve.
   Apre il punto del modulo che contiene il testo:
   1. lezioni complete, percorso guidato, lezioni, casi, quiz e manuale: si leggono i loro dati;
   2. altrimenti si sfogliano le schede e i pulsanti del modulo finché il testo compare (senza voce e senza toccare i progressi salvati).
   In ogni caso un riquadro in alto riporta il testo trovato e il collegamento per tornare ai risultati.
   Per le prove: window.OAFind = { how: 'lecture'|'guide'|'lesson'|'case'|'quiz'|'manual'|'page'|'tab'|'film'|'cmd'|'none', ok }. */
(() => {
  'use strict';
  const url = new URL(location.href); let a; try { a = JSON.parse(url.searchParams.get('cerca')); } catch (e) {} if (!Array.isArray(a)) return;
  const [w, kind, title, frag, id = '', ctx = ''] = a.map(String), nota = url.searchParams.get('nota'), F = window.OAFind = { how: '', ok: false };
  const lng = () => document.documentElement.lang === 'it' || url.searchParams.get('lang') === 'it' || /\/it(\.html)?$/.test(url.pathname) ? 'it' : 'en', X = (i, e) => lng() === 'it' ? i : e;
  url.searchParams.delete('cerca'); url.searchParams.delete('nota'); history.replaceState(null, '', url);          // ricaricando la pagina non si ricerca di nuovo
  const N = s => String(s).normalize('NFD').toLowerCase().replace(/[^a-z0-9]/g, ''), need = N(frag) || N(title), nt = N(title), ids = id.split('/');
  const safe = f => { try { return f(); } catch (e) { return undefined; } }, wait = ms => new Promise(r => setTimeout(r, ms));
  const has = v => typeof v === 'string' ? N(v).includes(need) : Array.isArray(v) ? v.some(has) : !!v && typeof v === 'object' && Object.values(v).some(has);
  const root = () => document.getElementById('main') || document.querySelector('main') || document.body;

  /* ---------- trovare un testo nella pagina ---------- */
  function locate(n, el = root()) {
    if (!n) return null;
    if (!N(el.textContent).includes(n)) { const f = [...el.querySelectorAll('[role=img][aria-label],svg[aria-label],img[alt]')].find(e => N(e.getAttribute('aria-label') || e.alt).includes(n) && e.getBoundingClientRect().width); if (!f) return null; const r = document.createRange(); r.selectNode(f); r.fig = f; return r; }   // il testo è la descrizione di una figura
    const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: x => /^(SCRIPT|STYLE|NOSCRIPT)$/.test(x.parentNode.nodeName) ? 2 : 1 }), map = []; let s = '';
    for (let x; (x = tw.nextNode());) for (let i = 0; i < x.data.length; i++) { const c = N(x.data[i]); for (const y of c) { s += y; map.push([x, i]); } }
    for (let i = s.indexOf(n); i >= 0; i = s.indexOf(n, i + 1)) { const [n0, o0] = map[i], [n1, o1] = map[i + n.length - 1], r = document.createRange(); r.setStart(n0, o0); r.setEnd(n1, o1 + 1);
      for (let d = n0.parentElement; d; d = d.parentElement) if (d.nodeName === 'DETAILS') d.open = true;
      const b = r.getBoundingClientRect(); if (b.width && b.height && (!n0.parentElement.checkVisibility || n0.parentElement.checkVisibility({ opacityProperty: true, visibilityProperty: true }))) return r; }
    return null;
  }
  function light(r) {
    const e = r.fig || r.startContainer.parentElement; e.scrollIntoView({ block: 'center', behavior: 'instant' });
    if (!window.Highlight || !CSS.highlights) return;
    const st = document.createElement('style'); st.textContent = '::highlight(oa-find){background:#ffd166;color:#1a1608}'; document.head.append(st); CSS.highlights.set('oa-find', new Highlight(r));
    setTimeout(() => CSS.highlights.delete('oa-find'), 15000);
  }

  /* ---------- riquadro in alto ---------- */
  let box = null;
  function note(ok, busy) {
    if (box) box.remove(); box = document.createElement('div'); box.id = 'oa-find'; const sh = box.attachShadow({ mode: 'open' }), esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
    const what = [[ctx, title].filter(Boolean).join(' › '), frag && N(frag) !== nt ? (ok ? '' : '«' + frag + '»') : ''].filter(Boolean).map(esc).join('<br>');
    sh.innerHTML = `<style>.n{position:fixed;z-index:2147482980;top:64px;right:14px;width:min(380px,calc(100vw - 28px));box-sizing:border-box;font:15px/1.45 system-ui,sans-serif;color:#eef1ee;background:#141d24;border:1px solid #ffd166;border-radius:12px;padding:10px 12px 11px;box-shadow:0 8px 26px #000a;display:grid;gap:5px}.h{display:flex;gap:8px;align-items:start}.h b{flex:1}button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;padding:0 4px}p{margin:0;color:#c3ced5}a{color:#ffd166}</style>
      <div class="n" role="status"><div class="h"><span>🔎</span><b>${esc(w)}</b><button aria-label="${X('Chiudi', 'Close')}">✕</button></div>${busy ? `<p>${X('Apro il punto giusto…', 'Opening the right place…')}</p>` : `${what ? `<p>${what}</p>` : ''}${ok ? '' : `<p>${X('È dentro questo modulo, ma va aperto a mano.', 'It is in this module, but you need to open it yourself.')}</p>`}`}<a href="/?lang=${lng()}&q=${encodeURIComponent(w)}">← ${X('Torna ai risultati', 'Back to the results')}</a></div>`;
    sh.querySelector('button').onclick = () => box.remove(); document.body.append(box); if (ok) setTimeout(b => b.remove(), 9000, box);
  }
  const end = (how, r) => { F.how = how; F.ok = true; if (r) light(r); note(true); };

  /* ---------- silenzio e progressi fermi mentre si cerca ---------- */
  function quiet() {
    const P = Storage.prototype, set = P.setItem, rem = P.removeItem, sy = window.speechSynthesis, own = sy && Object.getOwnPropertyDescriptor(sy, 'speak'), old = sy && sy.speak; P.setItem = P.removeItem = () => {};
    if (sy) safe(() => { sy.speak = () => {}; }); const beep = safe(() => { const p = AudioNode.prototype, c = p.connect; p.connect = function (d, ...x) { return d instanceof AudioDestinationNode ? d : c.call(this, d, ...x); }; return () => { p.connect = c; }; });
    return () => { P.setItem = set; P.removeItem = rem; if (sy) safe(() => { if (own) Object.defineProperty(sy, 'speak', own); else { delete sy.speak; if (sy.speak !== old) sy.speak = old; } sy.cancel(); }); if (beep) beep(); safe(() => shutUp()); safe(() => { if (!L.on) caption(''); }); };
  }

  /* ---------- 1. dati noti ---------- */
  function lecture() { const O = window.OALecture; if (!O) return false; for (const [l, le] of O.list.entries()) for (const [c, ch] of le.ch.entries()) { const s = ch.s.findIndex(p => has(p.x)); if (s >= 0 && (!nt || has(ch.t) || N(JSON.stringify(ch.t)).includes(nt))) { O.goTo(l, c, s, false); return true; } if (!frag && has(ch.t)) { O.goTo(l, c, 0, false); return true; } } return false; }
  const guide = () => { const G = window.OAGuide; if (!G || !G.stages) return false; const i = G.stages.findIndex(has); if (i < 0 && !(kind === 'p' && G.stages.length)) return false; G.openStage(Math.max(0, i)); return true; };
  /* moduli con pagine loro: si apre la voce giusta, poi si guarda se il testo si vede */
  const OWN = {
    async anatomy() { await loadAll(); for (const m of MODS) { const n = m.id, c = DATA[n].cards.findIndex(c => has(c) && (!nt || has(c.t) || N(JSON.stringify(c)).includes(nt))); if (c >= 0) { go(`#/m/${n}/learn/${c}`); return true; } const q = QUIZ[n].findIndex(q => N(JSON.stringify(q)).includes(nt || need) && has(q)); if (q >= 0) { quizRun([{ q: QUIZ[n][q], n, id: `q${n}-${q}` }], t(UI.quiz), '#/m/' + n, () => go('#/m/' + n)); return true; } if (has(DATA[n])) { go('#/m/' + n); return true; } } return false; },
    imaging() { const r = ids.map(i => safe(() => resolve(i))).find(Boolean); if (r) { setCase(...r); go('viewer'); } else { const m = ids.find(i => MOD[i]); if (!m) return false; APP.action('mod', m); go('mods'); } return true; },
    histology() { const l = LECT.find(l => has(l)); if (kind !== 'q' && l) { const p = l.parts.findIndex(has), sc = p < 0 ? -1 : flatten(l.parts[p]).findIndex(b => has(b.txt)); go(`#/l/${l.id}/p/${Math.max(0, p)}/${Math.max(0, sc)}`); return true; } const k = ids.find(i => SL[i]); if (k) { go('#/a/' + k); return true; } return false; },
    'shoulder-hip'() {
      const A = window.spallaAnca, l = LESSONS.find(l => l.steps && l.steps.some(p => has(p.s))); if (l) { A.lezione(l.id); return true; } const c = CASES.find(has); if (c) { A.caso(c.id); return true; }
      const k = ids.find(i => STRUCT[i]); if (!k) return false; const g = /^(femur|pelvis|hip|acet|patella|tibia|sacrum)/i.test(k); A.esegui(g ? 'j hip' : 'j sh'); A.esegui('hl ' + k); return true;
    }
  };
  const kit = () => safe(() => typeof TABS !== 'undefined' && typeof go === 'function' && typeof render === 'function');
  function known() {
    if (!kit()) return '';
    const les = safe(() => LESSONS) || [], cas = safe(() => CASES) || [], qu = safe(() => QUIZ) || [], man = safe(() => MANUAL) || [];
    const L1 = () => { for (const [i, l] of les.entries()) { const s = (l.steps || []).findIndex(p => has(p.s)); if (s >= 0 || has(l.t)) { startLesson(i); L.si = Math.max(0, s); runStep(); L.paused = true; L.gen++; shutUp(); const b = document.getElementById('cPause'); if (b) b.textContent = '▶'; return 'lesson'; } } };
    const C1 = () => { for (const [i, c] of cas.entries()) { if (!has(c)) continue; const s = c.steps.findIndex(has); cs = { i, s: Math.max(0, s), a: null, score: 0 }; go('cases'); render(); return 'case'; } };
    const Q1 = () => { let i = nt ? qu.findIndex(q => N(JSON.stringify(q.q)).includes(nt)) : -1; if (i < 0) i = qu.findIndex(has); if (i < 0) return; qz = { order: [i], k: 0, a: null, score: 0, wrong: [], rev: true }; go('quiz'); render(); return 'quiz'; };
    const M1 = () => { const i = man.findIndex(has); if (i < 0) return; mi = i; go('manual'); render(); return 'manual'; };
    const all = { l: L1, c: C1, q: Q1, m: M1 };
    for (const f of [all[kind], ...Object.values(all)]) { const r = f && safe(f); if (r) return r; }
    return '';
  }

  /* ---------- 2. sfogliare schede e pulsanti ---------- */
  const NO = '[data-co],[data-qo],[data-case],.opt,[onclick*="Lesson"],[data-les],[target],#lang,.lang *,.lg *,[data-l="it"],[data-l="en"],[data-lang],[data-oa-voice],[type=submit],#mRead,#cRead,#mDone,[download],[disabled]';
  const SEL = 'button,[role=tab],[role=button],summary,[data-tab],nav a[href^="#"],a[href^="#/"],svg [data-k],svg [data-id],svg [tabindex]';
  const lab = b => (b.getAttribute('aria-label') || '') + ' ' + b.textContent, key = b => (b.id || '') + '|' + JSON.stringify({ ...b.dataset }) + '|' + N(b.textContent).slice(0, 40);
  const btns = el => [...el.querySelectorAll(SEL)].filter(b => !b.matches(NO) && !b.closest('#oa-find,#oa-guide,#cap,#set,dialog') && !/^\s*(▶|🔊|🔇|⏸|✕|🖨|↺|🔁|⏩|⏪)/.test(b.textContent) && !/(reset|ricomincia|azzera|stampa|print|english|italiano|start over|fullscreen|schermo intero)/i.test(lab(b)));
  const press = b => safe(() => b.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window })));
  const slides = el => [...el.querySelectorAll('input[type=range],select')].filter(e => !e.closest('#set') && (e.nodeName === 'SELECT' ? e.options.length < 40 && !/voice|voce|lang/i.test(e.id) : (e.max - e.min) / (+e.step || 1) <= 40));
  async function explore(need, LIM) {
    const t0 = performance.now(), late = () => performance.now() - t0 > LIM, hit = () => locate(need), K = kit(), tried = new Set(); let r = hit(), beat = t0; if (r) return ['page', r];
    const pause = async () => { if (performance.now() - beat > 60) { await wait(0); beat = performance.now(); } };
    const near = [nt, ...ctx.split(' › ').map(N)].filter(x => x.length > 2), like = b => { const s = N(lab(b)); return s.length > 2 && near.some(x => s.includes(x) || (s.length > 5 && x.includes(s))) || ids.some(i => i.length > 1 && Object.values(b.dataset).includes(i)); };
    const T3 = K || safe(() => typeof TABS !== 'undefined' && typeof setTab === 'function'), tabs = T3 ? [...new Set([...TABS.filter(t => ids.includes(t)), ...TABS])].filter(t => !['home', 'cases', 'quiz', 'manual'].includes(t)) : [null];
    const show = t => { if (t != null) safe(() => { typeof setTab === 'function' ? setTab(t) : go(t); }); };
    /* comandi conosciuti dal modulo: gli identificativi della voce sono spesso il loro valore */
    for (const t of tabs) { show(t); if ((r = hit())) return ['tab', r]; await pause(); }
    const deep = async (t, only, lev) => {
      const seen = new Set(btns(root()).map(key));
      for (let i = 0; ; i++) { if (late()) return null; const b = btns(root()).filter(x => !only || only(x)).find(x => !tried.has(t + '|' + lev + '|' + key(x))); if (!b || i > 160) return null; const k = key(b); tried.add(t + '|' + lev + '|' + k); const nm = lab(b);
        press(b); await pause(); let q = hit(); if (!q && !K) { await wait(30); q = hit(); } if (q) return q;
        for (const e of slides(root())) { const v0 = e.value, vs = e.nodeName === 'SELECT' ? [...e.options].map(o => o.value) : Array.from({ length: Math.round((e.max - e.min) / (+e.step || 1)) + 1 }, (_, j) => +e.min + j * (+e.step || 1)); const sel = e.id ? '#' + CSS.escape(e.id) : null; if (!sel || tried.has(t + sel + k)) continue; tried.add(t + sel + k);
          for (const v of vs) { const c = document.querySelector(sel); if (!c || late()) break; c.value = v; safe(() => { c.dispatchEvent(new Event('input', { bubbles: true })); c.dispatchEvent(new Event('change', { bubbles: true })); }); if ((q = hit())) return q; } const c = document.querySelector(sel); if (c) c.value = v0; }
        if (lev < 2) { const fresh = btns(root()).filter(x => !seen.has(key(x))).map(key); if (fresh.length) { const set = new Set(fresh), z = await deep(t + '>' + k, x => set.has(key(x)), lev + 1); if (z) return z; } }
      }
    };
    for (const t of tabs) { show(t); r = await deep(t, like, 1); if (r) return ['tab', r]; }
    for (const t of tabs) { show(t); r = await deep(t, null, 1); if (r) return ['tab', r]; if (late()) break; }
    return null;
  }

  /* cuore, polmone, ginocchio e piede capiscono il nome di una struttura o di un caso scritto come comando */
  async function command() {
    const A = safe(() => OAG_ADAPTERS[OAG_DATA.adapter]); if (!/^(heart|lung|knee|foot)$/.test(safe(() => OAG_DATA.adapter)) || !title || title.length > 60) return null;
    for (const c of [title, X('mostra ', 'show ') + title]) { safe(() => A.cmd([c, c])); await wait(700); const r = locate(need) || locate(nt); if (r) return r; } return null;
  }

  /* ---------- Il film dei fori: la battuta che lo dice, oppure la scena dell'apertura ---------- */
  function film() {
    if (!safe(() => BE.length && SCN.length && FS_READY())) return false;
    let i = need && kind !== 'q' ? BE.findIndex(b => b.ph && has(b.ph.map(p => p.show).join(' '))) : -1; if (i < 0) { const s = SCN.find(s => ids.some(x => x && (s.k === x || (s.S && s.S.h === x)))) || SCN.find(s => ids.includes(s.C.id)); if (!s) return false; i = s.i0; }
    document.getElementById('home').hidden = true; seek(i, false); return true;
  }

  /* ---------- Scheletro e Corpo ---------- */
  async function atlas() {
    const O = window.Scheletro || window.Corpo; if (!O) return false;
    const type = x => { const i = document.getElementById('cmdIn'), f = i && i.form; if (!f) return safe(() => O.comando(X('mostra ', 'show ') + x)); i.value = X('mostra ', 'show ') + x; f.requestSubmit(); };   // la barra dei comandi capisce le due lingue
    const m = /^([\w-]+)\/#(\d+)/.exec(id), G = window.OAGuide;
    if (m && window.OAG_DATA && OAG_DATA.play && OAG_DATA.play[m[1]]) { O.comando(OAG_DATA.play[m[1]]); for (let i = 0; i < 40; i++) { await wait(150); const d = document.querySelectorAll('#lsDots button')[+m[2]]; if (d) { await wait(300); d.click(); return true; } } }
    if (title && title.length < 90 && (!frag || nt.includes(N(w)) || N(w).includes(nt))) { const s = document.getElementById('search'); if (window.Scheletro && s) { s.value = title; s.dispatchEvent(new Event('change')); await wait(300); if (N(document.body.textContent).includes(nt)) return true; } type(title); await wait(500); return !!safe(() => O.stato().selezione); }
    if (!title) type(w);      // solo un testo: si mostra quello che si cercava
    return null;
  }

  (async () => {
    if (nota) { note(false); F.how = 'none'; return; }
    note(false, true);
    for (let i = 0; i < 100; i++) { if (document.readyState === 'complete' && (kit() ? root().children.length : N(root().textContent).length > 40) && !document.querySelector('#load,#ld,#loading:not([hidden])')) break; await wait(150); }
    await wait(kit() ? 120 : 600);
    if (kind === 'g' && safe(lecture)) return end('lecture'); if (kind === 'p' && safe(guide)) return end('guide');
    if (safe(film)) return end('film', locate(need));
    const at = await atlas().catch(() => null); if (at) return end('cmd'); if (at === null) { F.how = 'none'; return note(false); }   // qui sfogliare i pulsanti costa troppo
    const mute = e => { e.preventDefault(); e.stopImmediatePropagation(); }; addEventListener('error', mute, true);      // premendo a caso un pulsante può non essere pronto
    const loud = quiet(); let k = '', r = null;
    try { 
      const own = OWN[location.pathname.split('/')[1]]; let far = false; if (own) try { far = await own(); } catch (e) { /* resta la ricerca fra le schede */ } if (far) { await wait(500); r = locate(need); if (r) r = ['page', r]; }
      if (!r && !far) k = known(); if (k) { await wait(30); r = locate(need) || locate(nt); }
      else if (!r) { r = await command(); if (r) r = ['cmd', r]; else r = far ? await explore(need, 1500) : await explore(need, kit() ? 7000 : 5000); if (!r && far) { await own(); r = ['page', locate(nt)]; } if (!r && nt.length > 5 && nt !== need) r = await explore(nt, kit() ? 3000 : 1500); }
    } finally { loud(); removeEventListener('error', mute, true); }
    if (k) return end(k, r); if (r) return end(...r);
    if (safe(lecture)) return end('lecture'); if (safe(guide)) return end('guide');
    /* non trovato: si ricarica il modulo pulito, con il testo nel riquadro */
    url.searchParams.set('cerca', JSON.stringify(a)); url.searchParams.set('nota', '1'); location.replace(url);
  })();
})();

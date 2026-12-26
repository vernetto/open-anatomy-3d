/* Voce comune a tutti i moduli di Open Nursing: una sola scelta di voce e velocità, valida ovunque (localStorage «oa-voice»).
   Va caricato in <head>, prima del modulo: prende il posto di speechSynthesis e SpeechSynthesisUtterance.
   - Il modulo vede una voce per lingua, quella scelta (o la migliore disponibile): non deve sceglierne nessuna.
   - La velocità è quella del pannello; u.rel (facoltativo) è un rapporto rispetto a essa. Il tono resta naturale.
   - «Solo sottotitoli», o nessuna voce nel sistema: la lettura è simulata a tempo, con gli stessi eventi.
   - Cambiare voce o velocità mentre parla riprende dalla parola a cui era arrivata.
   - Il modulo che dà voci diverse ai personaggi usa OAVoice.list(lingua) e u.own = true.
   Nel modulo: <button data-oa-voice></button> apre il pannello (testo automatico); OAVoice.rate, OAVoice.on(fn), OAVoice.off. */
(() => {
  'use strict';
  if (window.OAVoice) return;
  const N = window.speechSynthesis || null, NU = window.SpeechSynthesisUtterance;
  const KEY = 'oa-voice', clamp = (v, a, b) => Math.max(a, Math.min(b, v)), l2 = s => String(s || '').toLowerCase().slice(0, 2);
  let P = { rate: 1, it: '', en: '', off: false };
  const load = () => { try { Object.assign(P, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {} P.rate = clamp(+P.rate || 1, .5, 2); };
  load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} };
  const subs = [], changed = () => { subs.forEach(f => { try { f(P.rate); } catch (e) { console.error(e); } }); paint(); };
  const LG = () => { const l = l2(document.documentElement.lang); return l === 'en' || l === 'it' ? l : 'it'; };
  const X = (a, b) => LG() === 'it' ? a : b;

  /* ---------- scelta della voce ---------- */
  const BEST = { it: ['Isabella', 'Elsa', 'Giuseppe', 'Diego', 'Siri', 'Alice', 'Emma', 'Federica'], en: ['Sonia', 'Libby', 'Ryan', 'Ava', 'Siri', 'Serena', 'Kate', 'Daniel', 'Samantha'] };
  const natural = v => /natural|neural|premium|enhanced|ottimizzat|siri/i.test(v.name), multi = v => /multiling/i.test(v.name);
  const score = (v, l) => { const i = BEST[l].findIndex(n => v.name.includes(n)), loc = String(v.lang).replace('_', '-').toLowerCase();
    return (natural(v) ? 100 : /google/i.test(v.name) ? 50 : 0) + (loc === (l === 'it' ? 'it-it' : 'en-gb') ? 20 : loc === 'en-us' ? 10 : 0) + (i < 0 ? 0 : 10 - i); };
  const real = () => { try { return N ? N.getVoices() : []; } catch (e) { return []; } };
  const list = l => real().filter(v => l2(v.lang) === l).map((v, i) => [v, score(v, l), i]).sort((a, b) => b[1] - a[1] || a[2] - b[2]).map(x => x[0]);
  const langName = v => { try { const n = new Intl.DisplayNames([LG()], { type: 'language' }).of(String(v.lang).replace('_', '-')); return n[0].toUpperCase() + n.slice(1); } catch (e) { return v.lang; } };
  const others = l => real().filter(v => l2(v.lang) !== l && natural(v) && multi(v));
  const foreign = l => real().filter(v => l2(v.lang) !== l && !(natural(v) && multi(v))).map(v => [langName(v), v]).sort((a, b) => a[0].localeCompare(b[0]) || a[1].name.localeCompare(b[1].name)).map(x => x[1]);
  const chosen = l => (P[l] && real().find(v => v.name === P[l])) || null;
  const voice = l => P.off ? null : chosen(l) || list(l)[0] || null;
  const short = n => n.replace(/^Microsoft |\bOnline\b|\(Natural\)|Multilingu(al|e)| - .*$/g, '').replace(/\s+/g, ' ').trim();

  /* ---------- motore: una coda nostra, una frase alla volta al motore del browser ---------- */
  const TYPES = ['start', 'end', 'error', 'pause', 'resume', 'boundary', 'mark'];
  class Utterance extends EventTarget {
    constructor(text = '') { super(); Object.assign(this, { text: String(text), lang: '', voice: null, volume: 1, rate: 1, pitch: 1 });
      TYPES.forEach(k => { this['on' + k] = null; this.addEventListener(k, e => { const f = this['on' + k]; if (typeof f === 'function') f.call(this, e); }); }); }
  }
  const emit = (u, type, x = {}) => { const e = new Event(type); Object.assign(e, { utterance: u, charIndex: 0, elapsedTime: 0, name: '' }, x); u.dispatchEvent(e); };
  let Q = [], cur = null, gen = 0, paused = false, held = null, timers = [];
  const clear = () => { timers.forEach(t => { clearTimeout(t); clearInterval(t); }); timers = []; };
  const after = (f, ms) => { const g = gen; timers.push(setTimeout(() => { if (g === gen) f(); }, ms)); };
  const stopNative = () => { gen++; clear(); if (N) try { N.cancel(); } catch (e) {} };
  const langOf = u => l2(u.lang || (u.voice && u.voice.lang)) || LG();
  const rateOf = u => clamp(P.rate * (u.rel || 1), .5, 2);
  const started = () => { if (cur && !cur.on) { cur.on = true; emit(cur.u, 'start'); } };
  const pos = i => { if (cur && i > cur.at) cur.at = i; emit(cur.u, 'boundary', { name: 'word', charIndex: i }); };
  function finish() { const c = cur; clear(); gen++; cur = null; emit(c.u, 'end', { charIndex: c.u.text.length }); next(); }
  function next() { if (cur || !Q.length) return; cur = { u: Q.shift(), at: 0, on: false }; play(); }
  /* le voci di rete di Google si fermano dopo circa 15 secondi: le frasi lunghe si dividono */
  function chunk(s, v) { if (!/google/i.test(v.name) || s.length < 180) return s; const m = s.slice(0, 180), k = Math.max(m.lastIndexOf('. '), m.lastIndexOf('; '), m.lastIndexOf(': ')), j = k > 60 ? k : Math.max(m.lastIndexOf(', '), 0) > 60 ? m.lastIndexOf(', ') : m.lastIndexOf(' '); return s.slice(0, j > 0 ? j + 1 : 180); }
  function play() {
    const c = cur, u = c.u, l = langOf(u), v = P.off ? null : u.own && u.voice && u.voice.__oa == null ? u.voice : voice(l === 'en' ? 'en' : 'it');
    if (!u.text.slice(c.at).trim()) return after(() => { started(); finish(); }, 0);
    if (!v || !NU || c.sim) return simulate();
    const from = c.at, s = chunk(u.text.slice(from), v), n = new NU(s), g = gen, r = rateOf(u); held = n;
    n.voice = v; n.lang = l2(v.lang) === l || !multi(v) ? v.lang : l === 'en' ? 'en-GB' : 'it-IT'; n.rate = r; n.volume = u.volume; n.pitch = u.own ? u.pitch : 1;
    let ok = false; const mine = () => g === gen && cur === c;
    n.onstart = () => { if (mine()) { ok = true; started(); } };
    n.onboundary = e => { if (mine() && (!e.name || e.name === 'word')) { ok = true; started(); pos(from + e.charIndex); } };
    n.onend = () => { if (!mine()) return; started(); c.at = from + s.length; if (u.text.slice(c.at).trim()) { gen++; clear(); play(); } else finish(); };
    const fail = () => { if (!mine()) return; c.sim = true; stopNative(); simulate(); };   // voce di rete assente: si va avanti con i sottotitoli
    n.onerror = fail;
    const watch = () => { if (paused) return after(watch, 2000); if (!ok) fail(); }; after(watch, 7000);
    let left = s.length * 110 / r + 15000; timers.push(setInterval(() => { if (mine() && !paused && (left -= 1000) < 0) { c.at = from + s.length; stopNative(); u.text.slice(c.at).trim() ? play() : finish(); } }, 1000));
    try { N.speak(n); if (N.paused && !paused) N.resume(); } catch (e) { fail(); }
  }
  function simulate() {
    const c = cur, s = c.u.text; let x = c.at, w = c.at, last = performance.now();
    after(started, 0);
    timers.push(setInterval(() => { const t = performance.now(), d = t - last; last = t; if (paused || cur !== c) return;
      x += d / 1000 * 15.5 * rateOf(c.u); if (x >= s.length + 6) return finish();
      const k = s.lastIndexOf(' ', Math.min(x, s.length)) + 1; if (k > w && k < s.length) { w = k; pos(k); } }, 80));
  }
  function restart() { if (!cur) return; const c = cur; c.sim = false; const k = c.u.text.lastIndexOf(' ', c.at) + 1; c.at = Math.min(c.at, k); stopNative(); after(() => cur === c && play(), 80); }

  const proxy = l => { const v = voice(l); return { __oa: 1, name: v ? v.name : X('Solo sottotitoli', 'Subtitles only'), lang: l === 'it' ? 'it-IT' : 'en-GB', voiceURI: 'oa-' + l, localService: true, default: l === LG() }; };
  class Synth extends EventTarget {
    constructor() { super(); this.onvoiceschanged = null; this.addEventListener('voiceschanged', e => { if (typeof this.onvoiceschanged === 'function') this.onvoiceschanged(e); }); }
    get speaking() { return !!cur; } get pending() { return Q.length > 0; } get paused() { return paused; }
    getVoices() { return LG() === 'it' ? [proxy('it'), proxy('en')] : [proxy('en'), proxy('it')]; }
    speak(u) { if (sampling) { const s0 = sampling; sampling = null; if (cur && cur.u === s0) { cur = null; stopNative(); } Q = Q.filter(x => x !== s0); } Q.push(u); setTimeout(next, 0); }
    cancel() { const all = (cur && cur.u !== sampling ? [cur.u] : []).concat(Q); sampling = null; Q = []; cur = null; paused = false; stopNative(); all.forEach((u, i) => setTimeout(() => emit(u, 'error', { error: i ? 'canceled' : 'interrupted' }), 0)); }
    pause() { paused = true; if (N) N.pause(); } resume() { paused = false; if (N) N.resume(); }
  }
  let sampling = null;
  const S = new Synth();
  Object.defineProperty(window, 'speechSynthesis', { value: S, configurable: true });
  window.SpeechSynthesisUtterance = Utterance;
  if (N && N.addEventListener) N.addEventListener('voiceschanged', () => { S.dispatchEvent(new Event('voiceschanged')); paint(); });
  addEventListener('storage', e => { if (e.key === KEY) { load(); restart(); changed(); } });
  addEventListener('pagehide', stopNative);

  /* ---------- pannello ---------- */
  const SAMPLE = { it: 'Ciao, ti leggerò le lezioni con questa voce.', en: 'Hello, I will read the lessons with this voice.' };
  function set(p, quiet) { const v0 = P.off + '|' + (voice(LG()) || {}).name + '|' + P.rate; Object.assign(P, p); P.rate = clamp(Math.round(P.rate * 20) / 20, .5, 2); save();
    const live = cur && cur.u !== sampling && !cur.u.own, diff = v0 !== P.off + '|' + (voice(LG()) || {}).name + '|' + P.rate;
    if (live) { if (diff) restart(); } else if (!quiet) sample(); changed(); }
  function sample() { S.cancel(); if (P.off) return; const u = new Utterance(SAMPLE[LG()]); u.lang = LG(); sampling = u; u.onend = () => { if (sampling === u) sampling = null; }; Q.push(u); setTimeout(next, 60); }
  const fmt = r => String(+r.toFixed(2)).replace('.', LG() === 'it' ? ',' : '.') + '×';
  const label = () => { const v = voice(LG()); return `🎙️ ${v ? short(v.name) : X('Sottotitoli', 'Subtitles')} · ${fmt(P.rate)}`; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  let host = null, R = null, find = '';
  const CSS = `:host{all:initial}*{box-sizing:border-box}
.p{position:fixed;z-index:2147483002;top:64px;right:14px;width:min(380px,calc(100vw - 28px));max-height:min(80vh,620px,calc(100vh - 78px - var(--oa-cap,0px)));display:flex;flex-direction:column;background:#141d24;color:#eef1ee;border:1px solid #3a4b57;border-radius:16px;box-shadow:0 12px 40px #000a;font:15px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif}
.p.left{right:auto;left:14px}.hd{display:flex;align-items:center;justify-content:space-between;padding:10px 12px 10px 16px;border-bottom:1px solid #2b3943}
.bd{padding:14px 16px;overflow:auto;display:grid;gap:14px}h3{margin:0;font-size:1rem}p{margin:0;color:#b3c0c8;font-size:.88rem}
button{font:inherit;color:inherit;background:#22303a;border:1px solid #3a4b57;border-radius:10px;padding:7px 11px;cursor:pointer;text-align:left}button:hover{border-color:#ffd166}
button:focus-visible,input:focus-visible{outline:3px solid #ffd166;outline-offset:2px}[aria-checked=true],[aria-pressed=true]{border-color:#ffd166;box-shadow:inset 0 0 0 1px #ffd166;background:#2f3a35}
.l{display:grid;gap:6px;margin-top:8px}.l button{display:flex;justify-content:space-between;gap:10px;width:100%}.l small{color:#9fdcb6;white-space:nowrap}.l small.o{color:#b3c0c8}.l i{display:block;font-style:normal;font-size:.8rem;color:#b3c0c8}[hidden]{display:none!important}input[type=search]{font:inherit;color:inherit;background:#0e161c;border:1px solid #3a4b57;border-radius:10px;padding:8px 11px}
.v{display:flex;gap:6px;margin-top:8px}.v button{flex:1;text-align:center;padding:7px 2px}input{width:100%;margin:10px 0 0;accent-color:#ffd166}
summary{cursor:pointer;color:#ffd166;font-size:.9rem}`;
  const row = (v, l, f) => `<button role="radio" data-q="${esc((v.name + ' ' + langName(v)).toLowerCase())}" data-n="${esc(v.name)}" aria-checked="${!P.off && (voice(l) || {}).name === v.name}"><span>${esc(short(v.name))}${f ? `<i>${esc(langName(v))}</i>` : ''}</span><small class="${natural(v) ? '' : 'o'}">${natural(v) ? X('naturale', 'natural') : /google/i.test(v.name) ? X('discreta', 'fair') : X('robotica', 'robotic')}</small></button>`;
  function html() {
    const l = LG(), vs = list(l), good = vs.filter(natural), rest = vs.filter(v => !natural(v)), ot = others(l), cv = voice(l), fo = foreign(l), otOpen = cv && ot.includes(cv), foOpen = cv && fo.includes(cv), restOpen = cv && rest.includes(cv);
    const main = good.length ? good : rest;
    const grp = (t, a, open, f) => a.length ? `<details ${open ? 'open' : ''}><summary>${t} (${a.length})</summary>${a.length > 12 ? `<input type="search" value="${esc(find)}" placeholder="${X('Cerca per nome o lingua', 'Search by name or language')}" aria-label="${X('Cerca una voce', 'Search a voice')}">` : ''}<div class="l">${a.map(v => row(v, l, f)).join('')}</div></details>` : '';
    return `<div class="hd"><b>🎙️ ${X('Voce e velocità', 'Voice and speed')}</b><button data-x aria-label="${X('Chiudi', 'Close')}">✕</button></div><div class="bd">
<div><h3>${X('Velocità', 'Speed')}: <span id="rv">${fmt(P.rate)}</span></h3><div class="v">${[.75, 1, 1.25, 1.5, 2].map(r => `<button data-r="${r}" aria-pressed="${P.rate === r}">${fmt(r)}</button>`).join('')}</div><input type="range" min=".5" max="2" step=".05" value="${P.rate}" aria-label="${X('Velocità', 'Speed')}"></div>
<div><h3>${X('Voce', 'Voice')}</h3><div class="l" role="radiogroup" aria-label="${X('Voce', 'Voice')}">${main.map(v => row(v, l)).join('')}<button role="radio" data-off aria-checked="${!cv}"><span>${X('Solo sottotitoli', 'Subtitles only')}</span><small class="o">${X('muta', 'silent')}</small></button></div></div>
${good.length ? grp(X('Altre voci italiane', 'Other English voices'), rest, restOpen) : ''}${grp(X('Voci multilingue: leggono bene l\'italiano', 'Multilingual voices: they read English well'), ot, otOpen, 1)}${grp(X('Tutte le altre voci, con accento straniero', 'All other voices, with a foreign accent'), fo, foOpen, 1)}
${good.length ? '' : `<p>${X('Su questo browser non ci sono voci naturali. Su Windows apri la pagina con <b>Microsoft Edge</b>: ne ha di molto migliori, gratis. Su Mac e iPhone puoi scaricarle in Impostazioni › Accessibilità › Contenuto letto ad alta voce.', 'This browser has no natural voices. On Windows open the page in <b>Microsoft Edge</b>: it has much better ones, free. On Mac and iPhone you can download them in Settings › Accessibility › Spoken Content.')}</p>`}
<p>${X('Vale per tutti i moduli. Tocca una voce per sentirla.', 'Applies to every module. Tap a voice to hear it.')}${window.OA_VOICE_NOTE ? ' ' + X(...window.OA_VOICE_NOTE) : ''}</p></div>`;
  }
  function draw() { if (!R) return; const b = R.querySelector('.bd'), y = b ? b.scrollTop : 0, o = [...R.querySelectorAll('details')].map(d => d.open);
    R.innerHTML = `<section class="p ${window.OAG_DATA && OAG_DATA.side === 'left' ? 'left' : ''}" role="dialog" aria-label="${X('Voce e velocità', 'Voice and speed')}">${html()}</section>`;
    R.querySelectorAll('details').forEach((d, i) => { if (o[i]) d.open = true; }); R.querySelector('.bd').scrollTop = y; filter(); }
  function filter() { const b = R && R.querySelector('[type=search]'); if (b) { const q = find.trim().toLowerCase(); b.parentNode.querySelectorAll('[data-q]').forEach(x => { x.hidden = !!q && !x.dataset.q.includes(q); }); } }
  function open() {
    if (R) return close();
    if (!host) { host = document.createElement('div'); host.id = 'oa-voice'; const sh = host.attachShadow({ mode: 'open' }); sh.innerHTML = `<style>${CSS}</style><div></div>`;
      ['keydown', 'keyup', 'keypress'].forEach(k => host.addEventListener(k, e => { if (k === 'keydown' && e.key === 'Escape') close(); e.stopPropagation(); }));
      sh.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const f = b.dataset;
        if ('x' in f) return close(); if (f.r) set({ rate: +f.r }); else if ('off' in f) set({ off: true }); else if (f.n) set({ off: false, [LG()]: f.n });
        const s = f.r ? `[data-r="${f.r}"]` : 'off' in f ? '[data-off]' : `[data-n="${CSS_esc(f.n)}"]`; const k = R && R.querySelector(s); if (k) k.focus(); });
      sh.addEventListener('input', e => { if (e.target.type === 'range') { R.querySelector('#rv').textContent = fmt(+e.target.value); e.stopPropagation(); } else if (e.target.type === 'search') { find = e.target.value; filter(); } });
      sh.addEventListener('change', e => { if (e.target.type === 'range') { set({ rate: +e.target.value }); const k = R && R.querySelector('input'); if (k) k.focus(); } }); }
    (document.fullscreenElement || document.querySelector('dialog[open]') || document.body).appendChild(host); R = host.shadowRoot.lastElementChild; draw(); (R.querySelector('[aria-checked=true]') || R.querySelector('button')).focus();
  }
  const CSS_esc = s => String(s).replace(/["\\]/g, '\\$&');
  function close() { if (!R) return; R.innerHTML = ''; R = null; host.remove(); if (sampling) S.cancel(); }
  /* pulsanti nei moduli: aspetto di riserva, vince sempre lo stile del modulo */
  { const st = document.createElement('style'); st.textContent = ':where(button[data-oa-voice]){font:inherit;font-weight:600;padding:8px 14px;border-radius:999px;border:1px solid currentColor;background:transparent;color:inherit;cursor:pointer}'; document.head.prepend(st); }
  let raf = 0;
  function paint() { document.querySelectorAll('[data-oa-voice]').forEach(b => { const s = label(); if (b.textContent !== s) b.textContent = s; b.title = X('Voce e velocità', 'Voice and speed'); if (!b.type || b.type === 'submit') b.type = 'button'; }); if (window.OAGuide && OAGuide.voice) OAGuide.voice(); draw(); }
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-oa-voice]'); if (b) { e.preventDefault(); open(); } });
  const mo = new MutationObserver(m => { if (!raf && m.some(x => x.type === 'attributes' || [...x.addedNodes].some(n => n.nodeType === 1 && (n.matches('[data-oa-voice]') || n.querySelector('[data-oa-voice]'))))) raf = setTimeout(() => { raf = 0; paint(); }, 0); });
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'], childList: true, subtree: true });

  window.OAVoice = { get rate() { return P.rate; }, get off() { return P.off; }, get name() { return (voice(LG()) || {}).name || ''; }, set, open, close, list, label, on: f => { subs.push(f); f(P.rate); }, chosen };
})();

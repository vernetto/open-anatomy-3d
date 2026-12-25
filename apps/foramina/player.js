/* Proiettore: trasforma il copione (film.js) in battute e frasi, le fa dire alla voce del browser con i sottotitoli,
   e fa comparire in scena ogni struttura nell'istante in cui è nominata. Senza voce tutto scorre a tempo. */
'use strict';
const t = x => Array.isArray(x) ? x[lang === 'it' ? 0 : 1] : x;
const $ = id => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const store = { get(k, d) { try { const v = localStorage.getItem('foramina-' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('foramina-' + k, JSON.stringify(v)); } catch (e) {} } };
let toastT = 0;
function toast(s, ms = 3200) { const e = $('toast'); e.textContent = s; e.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('show'), ms); }

/* ---------- copione → battute → frasi ---------- */
const CPS = 14.6;                                        // caratteri al secondo della voce a velocità 1
const cutPhr = s => { const L = []; for (const q of s.split(/(?<=[.?!][»"]?)\s+(?=[A-ZÈÀÌ«"{*[])/)) { if (L.length && L[L.length - 1].replace(/\{.*?\}/g, '').length < 34) L[L.length - 1] += ' ' + q; else L.push(q); } return L; };
/* { show: sottotitolo con *evidenziature*, say: testo letto, cues: [{ at: posizione nel testo letto, a: 'id' }] } */
function parsePhr(s) {
  let show = '', say = ''; const cues = [], re = /\{(.*?)\}|\[(.*?)\|(.*?)\]|\*|[^{[*]+/g; let m;
  while ((m = re.exec(s))) { if (m[1] != null) cues.push({ at: say.length, a: m[1] }); else if (m[2] != null) { show += m[2]; say += m[3]; } else if (m[0] === '*') show += '*'; else { show += m[0]; say += m[0]; } }
  return { show, say, cues, dur: Math.max(1.7, say.length / CPS + .35) };
}
const parseBeat = s => cutPhr(s).map(parsePhr);
let BE = [], SCN = [];                                   // battute e scene, in fila
function buildScript() {
  BE = []; SCN = []; let T = 0;
  FILM.forEach((C, ci) => C.sc.forEach((S, si) => { const sc = { C, S, ci, si, i0: BE.length, t0: T, k: S.h || S.id }; SCN.push(sc);
    S.b.forEach((b, bi) => { const ph = parseBeat(t(b)), x = b[2] || {}, dur = ph.reduce((a, p) => a + p.dur, 0) + .45 + (x.wait || 0); BE.push({ sc, bi, x, ph, dur, t0: T }); T += dur; }); sc.n = S.b.length; sc.t1 = T; }));
  BE.total = T;
}
const sceneName = sc => t(sc.S.h ? HM[sc.S.h].n : sc.S.n);
const mmss = s => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };

/* ---------- voce ---------- */
let synth = window.speechSynthesis || null;             // let: le prove la sostituiscono con una voce finta
let voiceOn = store.get('voice', true), rate = window.OAVoice ? OAVoice.rate : 1;   // voce e velocità: ../guide/voice.js
const langVoices = () => synth ? synth.getVoices().filter(v => (v.lang || '').toLowerCase().startsWith(lang)) : [];
function pickVoice() {
  const vs = langVoices(); if (!vs.length) return null; const ch = store.get('voice-' + lang, ''), c = ch && vs.find(x => x.name === ch); if (c) return c;
  for (const p of lang === 'it' ? ['Isabella', 'Elsa', 'Google italiano', 'Alice', 'Federica'] : ['Libby', 'Sonia', 'Google UK English Female', 'Samantha', 'Daniel']) { const v = vs.find(x => x.name.includes(p)); if (v) return v; }
  return vs[0];
}
/* dice una frase; onpos(k) = quanti caratteri sono stati detti; restituisce la funzione che la interrompe */
function speak(ph, onpos, onend) {
  const est = ph.dur / rate * 1000, t0 = performance.now(); let started = 0, bound = false, dead = false, timed = false, tick = 0;
  const stop = () => { dead = true; clearInterval(tick); if (!timed && synth) try { synth.cancel(); } catch (e) {} };
  const fin = () => { if (dead) return; dead = true; clearInterval(tick); onend(); };
  const v = voiceOn && synth ? pickVoice() : null; if (!v) { timed = true; started = t0; }
  if (v) { const u = new SpeechSynthesisUtterance(ph.say); u.voice = v; u.lang = v.lang; u.rate = rate; speak.last = u;
    u.onstart = () => { started = performance.now(); }; u.onboundary = e => { if (dead || timed) return; bound = true; onpos(e.charIndex + 1); };
    u.onend = () => { if (!timed) fin(); }; u.onerror = () => { if (!dead && !timed) { timed = true; started = performance.now(); } };
    try { synth.cancel(); synth.speak(u); } catch (e) { timed = true; started = t0; } }
  tick = setInterval(() => { if (dead) return; const n = performance.now();
    if (!started) { if (n - t0 > 3500) { timed = true; started = n; try { synth.cancel(); } catch (e) {} } return; }
    const el = n - started; if (timed || !bound) onpos(Math.min(ph.say.length, el / est * ph.say.length)); if (timed ? el >= est : el > est * 2.4 + 5000) { if (!timed) try { synth.cancel(); } catch (e) {} fin(); } }, 60);
  return stop;
}

/* ---------- regia ---------- */
const P = { i: 0, q: 0, on: false, free: false, stop: null, tm: 0, seen: null, shown: new Set(), ended: false };
let tags = {}, shot = null, pinT = 0;
const LBL = {};                                          // etichette in scena: id → distanza scelta lungo il percorso
function cue(a, x, inst) {
  if (a.startsWith('o:')) { FS.ring(a.slice(2).split(',')); return; }
  if (a[0] === '-') { FS.prop(a.slice(1), 0); P.shown.delete(a.slice(1)); return; }
  if (a[0] === '+') { FS.prop(a.slice(1), 1); P.shown.add(a.slice(1)); return; }
  FS.show(a, { inst, ms: x.ms || 0, both: (x.both || []).includes(a) }); P.shown.add(a);
}
const camOf = c => ({ ...c, amp: c.amp == null ? .1 : c.amp });
/* applica l'inizio di una battuta; inst = senza animazione (salto a un punto del film) */
function enter(b, inst) {
  const x = b.x; if (x.clear) { FS.clear(); P.shown.clear(); tags = {}; }
  for (const k of [...(x.drop || []), ...(x.unpre || []), ...(x.re || [])]) { if (PNAMES[k] !== undefined) FS.prop(k, 0); else FS.drop(k); P.shown.delete(k); }
  if (x.v) { P.v = x.v; FS.stage(x.v); } if (x.c) { shot = x.c; if (!inst) FS.cam(camOf(x.c), b.bi ? 2100 : 2400); }
  for (const k of x.pre || []) { FS.show(k, { inst: 1 }); P.shown.add(k); } for (const k of x.props || []) { FS.prop(k, 1); P.shown.add(k); }
  if (x.o) FS.ring(x.o); if (x.tags) tags = x.tags;
  if (x.all) { const S = SHOT[x.all]; FS.ring(x.all); for (const k of S.a) { FS.show(k, { inst, ms: x.ms || 1800, both: (S.both || []).includes(k) }); P.shown.add(k); } for (const k of S.p) { FS.prop(k, 1); P.shown.add(k); } }
  if (inst) for (const p of b.ph) for (const c of p.cues) cue(c.a, x, 1);
}
function openScene(sc) { const S = sc.S; FS.clear(); P.shown.clear(); tags = {}; P.v = S.v || {}; FS.stage(P.v); shot = S.c || shot; for (const k of S.pre || []) { FS.show(k, { inst: 1 }); P.shown.add(k); } for (const k of S.props || []) { FS.prop(k, 1); P.shown.add(k); } }
/* porta la scena esattamente alla battuta i, come se il film fosse arrivato fin lì */
function jump(i, ms = 1300) {
  const b = BE[i], sc = b.sc; openScene(sc); for (let j = sc.i0; j < i; j++) enter(BE[j], true); enter(b, false); if (shot) FS.cam(camOf(shot), ms); P.i = i; P.q = 0; P.free = false; P.ended = false; labels(); ui();
}
function halt() { clearTimeout(P.tm); if (P.stop) { P.stop(); P.stop = null; } }
function play() { if (!FS.ready) return; if (P.ended) { P.ended = false; jump(0); } P.on = true; FS.setDrift(true); if (P.free) jumpKeep(); document.body.classList.add('playing'); ui(); phrase(); }
/* riprende la battuta dopo che il modello è stato girato a mano */
function jumpKeep() { const q = P.q; jump(P.i, 1100); P.q = q; }
function pause(free) { P.on = false; halt(); if (free) P.free = true; FS.setDrift(!free); if (!free) FS.finish(); document.body.classList.remove('playing'); ui(); save(); }
const toggle = () => P.on ? pause() : play();
function phrase() {
  halt(); const b = BE[P.i], ph = b.ph[P.q]; if (!ph) return after(); let k = 0; caption(ph.show);
  const pos = n => { let c = 0; while (k < ph.cues.length && ph.cues[k].at <= n) { cue(ph.cues[k].a, b.x, 0); k++; c = 1; } if (c) { labels(); card(); } P.f = clamp(n / ph.say.length, 0, 1); bar(); };
  pos(0); P.stop = speak(ph, pos, () => { P.stop = null; pos(1e9); P.q++; P.tm = setTimeout(phrase, b.ph[P.q] ? 90 / rate : 420 / rate); });
}
function after() {
  const b = BE[P.i]; if (b.x.wait && P.w !== P.i) { P.w = P.i; const ms = b.x.wait * 1000 / Math.max(.8, Math.min(1.25, rate)); countdown(ms); P.tm = setTimeout(next, ms); return; } next();
}
function next() {
  P.w = -1; countdown(0); if (P.i + 1 >= BE.length) { seen(BE[P.i].sc); P.on = false; P.ended = true; document.body.classList.remove('playing'); save(); ui(); $('end').hidden = false; return; }
  const a = BE[P.i], b = BE[++P.i]; P.q = 0; if (b.sc !== a.sc) { seen(a.sc); openScene(b.sc); if (!b.x.c && b.sc.S.c) FS.cam(camOf(b.sc.S.c), b.sc.C !== a.sc.C ? 2800 : 2300); } enter(b, false); labels(); ui(); save();
  const nc = b.sc.C !== a.sc.C; if (nc) title(b.sc.C); P.tm = setTimeout(phrase, nc ? 2600 : b.sc !== a.sc ? 900 : 0);
}
function seek(i, go = P.on) { halt(); countdown(0); P.w = -1; $('end').hidden = true; P.on = go; i = clamp(i, 0, BE.length - 1); jump(i); document.body.classList.toggle('playing', go); caption(BE[i].ph[0].show); save(); if (go) P.tm = setTimeout(phrase, 500); }
const step = d => seek(P.i + d);
function stepScene(d) { const n = SCN.indexOf(BE[P.i].sc); seek(d < 0 && P.i > BE[P.i].sc.i0 + 1 ? BE[P.i].sc.i0 : SCN[clamp(n + d, 0, SCN.length - 1)].i0); }
function playScene(k) { const s = SCN.find(x => x.k === k); if (!s) return; go('film'); $('home').hidden = true; seek(s.i0, true); }
function save() { const b = BE[P.i]; store.set('pos', P.ended ? null : [b.sc.k, b.bi]); }
const savedAt = () => { const p = store.get('pos', null), s = p && SCN.find(x => x.k === p[0]); return s ? s.i0 + Math.min(p[1], s.n - 1) : 0; };
function seen(sc) { const L = store.get('seen', []); if (!L.includes(sc.k)) { L.push(sc.k); store.set('seen', L); } }

/* ---------- etichette: ogni nome sta sul tratto del percorso che si vede meglio ---------- */
const lblOff = sc => sc.S.tour;
function labels() {
  const pins = []; for (const k in tags) pins.push({ p: FS.G.holes[k].p, t: esc(t(tags[k])), cls: 'tg' });
  for (const k of P.shown) { if (P.mute && P.mute.has(k)) continue;
    if (NAMES[k]) { const S = FS.G.paths[k], d = LBL[k] == null ? NAMES[k][1] : LBL[k]; pins.push({ p: FS.at(k, d).toArray(), t: esc(t(NAMES[k][0])), cls: 'l-' + S.t }); }
    else if (PNAMES[k]) pins.push({ p: PNAMES[k][1], t: esc(t(PNAMES[k][0])), cls: 'l-p' }); }
  FS.pins(pins); clearTimeout(pinT); pinT = setTimeout(place, 260);
}
/* riquadri che coprono la scena (titolo e immagine), in pixel */
const boxes = () => { const s = $('stage').getBoundingClientRect(); return ['where', 'hook'].filter(i => i !== 'hook' || $(i).classList.contains('show')).map(i => { const e = $(i), x = i === 'hook' ? s.width - 14 - e.offsetWidth : e.offsetLeft, y = i === 'hook' ? 7 : e.offsetTop; return [x - 4, y - 4, x + e.offsetWidth + 14, y + e.offsetHeight + 6]; }); };
function place() {
  if (SK.busy()) { pinT = setTimeout(place, 200); return; } let ch = false; const o = SK.cam.position.clone(), B = boxes(), sw = $('stage').clientWidth, sh = $('stage').clientHeight, fz = parseFloat(getComputedStyle(document.querySelector('.sk-lb') || document.body).fontSize), mute = new Set();
  /* l'etichetta messa in quel punto finirebbe sotto un riquadro? */
  const under = (q, k) => { const x = q.x * sw, y = q.y * sh, w = t((NAMES[k] || PNAMES[k])[0]).length * fz * .56 + 34, a = q.x > .62 ? x - w : x - 6, b = q.x > .62 ? x + 6 : x + w; return B.some(r => a < r[2] && r[0] < b && y - 36 < r[3] && r[1] < y + 36); };
  for (const k of P.shown) if (NAMES[k]) { const pref = NAMES[k][1], L = FS.G.paths[k].len; let best = null, bs = 1e9;
    for (let d = 1; d < L; d += Math.max(1.5, L / 50)) { const p = FS.at(k, d), q = SK.proj(p); if (q.z >= 1 || q.x < .06 || q.x > .94 || q.y < .1 || q.y > .74 || under(q, k)) continue; const r = p.clone().sub(o), D = r.length(), h = SK.cast(o, r.normalize(), D); const s = Math.abs(d - pref) + (h && h.distance < D - 1.6 ? 60 : 0) + 26 * Math.hypot(q.x - .5, q.y - .42); if (s < bs) { bs = s; best = d; } }
    const cur = LBL[k] == null ? pref : LBL[k]; if (best == null) mute.add(k); else if (Math.abs(best - cur) > 1.4) { LBL[k] = best; ch = true; } } else if (PNAMES[k] && under(SK.proj(new SK.THREE.Vector3(...PNAMES[k][1])), k)) mute.add(k);
  if ([...mute].join() !== [...(P.mute || [])].join()) { P.mute = mute; ch = true; }
  if (ch) labels();
}

/* ---------- schermo ---------- */
function caption(s) { $('sub').innerHTML = esc(s).replace(/\*(.+?)\*/g, '<b>$1</b>'); }
function countdown(ms) { const e = $('cnt'); e.hidden = !ms; if (ms) { e.innerHTML = `<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="25"/><circle class="go" cx="30" cy="30" r="25" style="animation-duration:${ms}ms"/></svg><span>${t(['Rispondi tu', 'Your turn'])}</span>`; } }
let ttT = 0;
function title(C) { const e = $('tit'); e.innerHTML = `<small>${t(['Capitolo', 'Chapter'])} ${FILM.indexOf(C)}</small><b>${esc(t(C.n))}</b><span>${esc(t(C.sub))}</span>`; if (/^(intro|giro)$/.test(C.id)) e.querySelector('small').textContent = ''; e.classList.add('show'); clearTimeout(ttT); ttT = setTimeout(() => e.classList.remove('show'), 2700); }
const revealed = p => P.shown.has(p.k);
const TC = { n: 'n', a: 'a', v: 'v', o: 'o' };
const schem = h => h.p.filter(p => FS.G.paths[p.k] && FS.G.paths[p.k].src === 's');
function curHole() { const b = BE[P.i]; return b.sc.S.h || b.x.all || b.x.ask || null; }
function card() {
  const b = BE[P.i], sc = b.sc, id = curHole(), e = $('card'); if (!FS.ready) return;
  if (!id) { e.innerHTML = `<h2>${esc(t(sc.S.n))}</h2><p class="muted">${esc(t(sc.C.sub))}</p><div class="key"><span><i class="n"></i>${t(['nervo', 'nerve'])}</span><span><i class="a"></i>${t(['arteria', 'artery'])}</span><span><i class="v"></i>${t(['vena', 'vein'])}</span><span><i class="o"></i>${t(['aria, lacrime', 'air, tears'])}</span></div><p class="small muted">${t(['Le luci corrono nel verso del segnale o del flusso: verso l\'esterno un comando, verso il cervello una sensazione.', 'The lights run the way the signal or the flow goes: outwards an order, towards the brain a sensation.'])}</p>`; return; }
  const h = HM[id], ask = b.x.ask, hk = ask ? 0 : sc.S.h ? BE.slice(sc.i0, P.i + 1).some(x => x.x.hook) : 1, nt = sc.S.h && BE.slice(sc.i0, P.i + 1).some(x => x.x.note), sk = schem(h).filter(revealed), hid = h.p.filter(p => !revealed(p)).length;
  e.innerHTML = `<div class="hn">${h.i + 1}/23 · ${esc(t(h.b))}</div><h2>${esc(t(h.n))}</h2>${h.alt && t(h.alt) ? `<p class="muted small alt">${t(['anche', 'also'])}: ${esc(t(h.alt))}</p>` : ''}
    <ul class="ps">${h.p.map(p => revealed(p) ? `<li class="in"><i class="${TC[p.t]}"></i><span><b>${esc(t(p.n))}</b><br>${esc(t(p.f))}${FS.G.paths[p.k] && FS.G.paths[p.k].src === 's' ? ` <em class="sc">${t(['percorso schematico', 'schematic path'])}</em>` : ''}</span></li>` : `<li class="wait"><i></i><span>…</span></li>`).join('')}</ul>
    ${hk ? `<div class="hk">${VIG[id]}<div><b>${esc(t(h.hk[0]))}</b><p>${esc(t(h.hk[1]))}</p></div></div>` : ''}${(nt || (hk && !hid)) && !b.x.all ? `<p class="nt"><b>${t(['Per la precisione', 'To be precise'])}</b> ${esc(t(h.pr))}</p>` : ''}`;
}
function hookBox() { const b = BE[P.i], id = curHole(), e = $('hook'), on = !!(b.x.hook && id || b.x.all); if (view === 'film') FS.shift = shiftOf() - (on && innerWidth < 901 ? b.x.all ? 22 : 38 : 0); if (!on) { e.classList.remove('show'); return; } if (e.dataset.h !== id + lang) { e.dataset.h = id + lang; e.innerHTML = VIG[id] + `<b>${esc(t(HM[id].hk[0]))}</b>`; } e.classList.toggle('sm', !!b.x.all); e.classList.add('show'); }
function bar() {
  const b = BE[P.i], a = b.ph.slice(0, P.q).reduce((x, p) => x + p.dur, 0) + (b.ph[P.q] ? b.ph[P.q].dur * (P.f || 0) : 0), T = Math.min(b.t0 + b.dur, b.t0 + a);
  $('now').style.left = T / BE.total * 100 + '%'; $('clk').textContent = mmss(T / rate) + ' / ' + mmss(BE.total / rate); P.T = T;
}
function ui() {
  const b = BE[P.i], sc = b.sc, h = curHole(); P.f = 0; bar(); card(); hookBox(); $('bPlay').textContent = P.on ? '⏸' : '▶'; $('bPlay').setAttribute('aria-label', P.on ? t(['Pausa', 'Pause']) : t(['Riproduci', 'Play']));
  $('where').innerHTML = `<small>${/^(intro|giro)$/.test(sc.C.id) ? '' : sc.ci + ' · '}${esc(t(sc.C.n))}</small>${h && !b.x.ask ? `<b>${esc(t(HM[h].n))}</b>` : `<b>${esc(sceneName(sc))}</b>`}`;
  $('free').hidden = !P.free; const sl = store.get('seen', []); document.querySelectorAll('#idx [data-k]').forEach(e => { e.classList.toggle('on', e.dataset.k === sc.k); e.classList.toggle('dn', sl.includes(e.dataset.k)); }); document.querySelectorAll('#tl [data-c]').forEach(e => e.classList.toggle('on', +e.dataset.c === sc.ci));
}
function drawIndex() {
  $('idx').innerHTML = FILM.map((C, ci) => `<div class="ch"><h3 style="--c:${C.col}">${/^(intro|giro)$/.test(C.id) ? '' : ci + ' · '}${esc(t(C.n))} <small>${mmss(SCN.filter(s => s.ci === ci).reduce((a, s) => a + s.t1 - s.t0, 0) / rate)}</small></h3>${SCN.filter(s => s.ci === ci).map(s => `<button data-k="${s.k}">${s.S.h ? `<i>${HM[s.S.h].i + 1}</i>` : s.S.rip ? '<i>?</i>' : '<i>▸</i>'}${esc(sceneName(s))}</button>`).join('')}</div>`).join('');
  $('idx').onclick = e => { const k = e.target.closest('[data-k]'); if (k) { playScene(k.dataset.k); side('card'); } };
  $('tl').innerHTML = FILM.map((C, ci) => { const L = SCN.filter(s => s.ci === ci), a = L[0].t0, z = L[L.length - 1].t1; return `<div class="sg" data-c="${ci}" title="${esc(t(C.n))}" style="left:${a / BE.total * 100}%;width:${(z - a) / BE.total * 100}%;--c:${C.col}">${L.slice(1).map(s => `<u style="left:${(s.t0 - a) / (z - a) * 100}%"></u>`).join('')}</div>`; }).join('') + '<div id="now"></div>';
}
function side(k) { $('card').hidden = k !== 'card'; $('idx').hidden = k !== 'idx'; $('sCard').classList.toggle('on', k === 'card'); $('sIdx').classList.toggle('on', k === 'idx'); }
function tlAt(e) { const r = $('tl').getBoundingClientRect(), T = clamp((e.clientX - r.left) / r.width, 0, .9999) * BE.total; let i = BE.findIndex(b => T < b.t0 + b.dur); return i < 0 ? BE.length - 1 : i; }
function bindPlayer() {
  $('bPlay').onclick = toggle; $('bBack').onclick = () => step(-1); $('bFwd').onclick = () => step(1); $('bPrev').onclick = () => stepScene(-1); $('bNext').onclick = () => stepScene(1); $('free').onclick = play; $('again').onclick = () => { seek(0, true); }; $('toTest').onclick = () => go('tests');
  if (window.OAVoice) { let r0 = rate, n0 = OAVoice.name; OAVoice.on(r => { const n = OAVoice.name; if (r === r0 && n === n0) return; r0 = r; n0 = n; rate = r; drawIndex(); ui(); if (P.on) phrase(); }); }
  $('tl').onclick = e => { const i = tlAt(e); $('home').hidden = true; seek(i); }; $('tl').onmousemove = e => { const b = BE[tlAt(e)]; $('tip').hidden = false; $('tip').textContent = sceneName(b.sc); const r = $('tl').getBoundingClientRect(); $('tip').style.left = clamp(e.clientX - r.left, 60, r.width - 60) + 'px'; }; $('tl').onmouseleave = () => { $('tip').hidden = true; };
  $('sCard').onclick = () => side('card'); $('sIdx').onclick = () => side('idx');
  $('bFull').onclick = () => { const d = document; if (d.fullscreenElement) d.exitFullscreen(); else if ($('cine').requestFullscreen) $('cine').requestFullscreen().catch(() => document.body.classList.toggle('wide')); else document.body.classList.toggle('wide'); };
  document.addEventListener('visibilitychange', () => { if (document.hidden && P.on) pause(); });
  document.addEventListener('keydown', e => { if (view !== 'film' || !$('home').hidden || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return; const cv = e.target.tagName === 'CANVAS';
    if (e.key === ' ') { if (e.target.tagName === 'BUTTON') return; e.preventDefault(); toggle(); } else if (!cv && e.key === 'ArrowRight') { e.shiftKey ? stepScene(1) : step(1); } else if (!cv && e.key === 'ArrowLeft') { e.shiftKey ? stepScene(-1) : step(-1); } else if (cv && e.key.startsWith('Arrow')) grab(); });
}
/* la mano sul modello ferma il film */
function grab() { if (view === 'film' && (P.on || !P.free) && $('home').hidden) pause(true); }

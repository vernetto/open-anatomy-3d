/* Le viste del modulo: atlante, attivita', vie, liquor, danni, prova pratica, quiz, inizio. */
const X = (it, en) => IT() ? it : en;
const hl = s => esc(s).replace(/\*(.+?)\*/g, '<span class="hl">$1</span>');
const T_ = x => hl(t(x));
rate = clamp(store.get('rate', 1), .5, 2);
{ const d0 = drawSet; drawSet = function () { d0(); const r = $('rSel'); r.min = .5; r.max = 2; r.value = rate; }; }

const A = { ph: 'latb', sel: null, fi: null, hide: false, rev: false, names: true, ar: null, terr: false, q: '', z: 0 };
const W = { id: 'speak', i: 0, foc: true }, TR = { id: 'cst', i: 0, les: null, side: 1, foc: true }, C = { i: 0, block: null, foc: true }, K = { id: 'mcaL', p: 0, g: [4, 5, 6] };
const ST = {};
const stage = (n, o) => ST[n] || (ST[n] = new Stage(o));
const mount = (id, st) => { $(id).replaceWith(st.el); };
const pinOf = (k, id) => PH[k].pins.find(p => p[0] === id);
function showAt(st, ph, id, z, extra) {
  st.load(ph, Object.assign({ sel: id, names: false }, extra)); st.fit();
  const p = id && pinOf(ph, id); void st.el.offsetWidth;
  if (p) st.focus(p[1], p[2], z || 1.7); else st.focus(.5, .5, z || 1);
}
let keep = {};
{ const r0 = render; render = function () {
  document.querySelectorAll('.th,.l,.two>.r').forEach(e => keep[tab + e.className] = [e.scrollTop, e.scrollLeft]);
  const full = ['atlas', 'areas', 'tracts', 'csf', 'clinic'].includes(tab) || (tab === 'exam' && EX && !EX.end && EX.mode !== 'match');
  $('main').classList.toggle('full', full); r0();
  document.querySelectorAll('.th,.l').forEach(e => { const k = keep[tab + e.className]; if (k) { e.scrollTop = k[0]; e.scrollLeft = k[1]; } });
  const on = document.querySelector('#tabs .on'); if (on && innerWidth < 820) $('tabs').scrollLeft = on.offsetLeft - 60;
}; }

function ACT(k, v) {
  if (k === 'ph') { Object.assign(A, { ph: v, sel: null, fi: null, ar: null, terr: false, hide: false, rev: false, z: 1 }); }
  else if (k === 'pin') { A.sel = v; if (!A.z || A.z === 1) A.z = 1.9; }
  else if (k === 'z') A.z = +v;
  else if (k === 'ar') { A.ar = v; A.z = 1; }
  else if (k === 'hide') { A.hide = v === '1'; A.rev = false; }
  else if (k === 'act') { const [id, i] = v.split(','); W.id = id; W.i = +i; W.foc = true; }
  else if (k === 'tr') { const [id, i] = v.split(','); TR.id = id; TR.i = +i; TR.les = null; TR.foc = true; }
  else if (k === 'les') { const [l, s] = v.split(',').map(Number); TR.les = l; TR.side = s; }
  else if (k === 'csf') { C.i = +v; C.block = null; C.foc = true; }
  else if (k === 'block') C.block = v;
  else if (k === 'clin') { K.id = v; K.p = 0; }
}
function LEAVE(k) { if (k === 'exam' && EX) { clearInterval(EX.tm); EX = null; } }

/* ---------- atlante ---------- */
function thumbs() {
  return Object.keys(SECT).map(s => { const ps = PHOTOS.filter(p => p.sec === s); return ps.length ? `<h4>${t(SECT[s])}</h4>` + ps.map(p => `<button class="${p.k === A.ph ? 'on' : ''}" data-ph="${p.k}"><img src="img/t/${p.k}.jpg" alt="" loading="lazy"><span>${esc(t(p.t))}</span></button>`).join('') : ''; }).join('');
}
function structCard(id, opt = {}) {
  const s = STR[id], g = SG[s.g], row = (h, x) => x && t(x) ? `<dt>${h}</dt><dd>${T_(x)}</dd>` : '';
  const more = PHOTOS.filter(p => p.k !== opt.not && p.pins.some(q => q[0] === id));
  return `<div class="row" style="justify-content:space-between"><span class="pill" style="background:${g.col};color:#111">${t(g.n)}</span><button id="sRead" aria-label="${X('Leggi', 'Read')}">🔊</button></div>
  <h2 style="margin-top:8px">${esc(t(s.n))}</h2><div class="lat">${esc(s.la || '')}${s.ba ? ` · ${X('area', 'area')} ${esc(t(s.ba))}` : ''}</div>
  ${s.x ? `<p class="fb small">${X('Non si distingue con certezza nelle nostre foto: per questo non ha un puntino.', 'It cannot be identified with certainty in our photos, so it has no dot.')}</p>` : ''}
  <dl>${row(X('Dove si trova', 'Where it is'), s.w)}${row(X('A che cosa serve', 'What it does'), s.f)}${row(X('Con chi è collegata', 'What it connects to'), s.c)}${row(X('Se si danneggia', 'If it is damaged'), s.d)}</dl>
  ${more.length ? `<h3>${X('Altre immagini', 'Other images')}</h3><div class="mini">${more.map(p => `<button data-jump="${p.k}" title="${esc(t(p.t))}" aria-label="${esc(t(p.t))}"><img src="img/t/${p.k}.jpg" alt="" loading="lazy"></button>`).join('')}</div>` : ''}`;
}
function atlInfo() {
  const p = PH[A.ph]; let h = `<input type="text" class="srch" id="aq" placeholder="${X('Cerca una struttura…', 'Search a structure…')}" aria-label="${X('Cerca una struttura', 'Search a structure')}" value="${esc(A.q)}"><div id="aRes" class="res"></div>`;
  if (A.sel && A.hide && !A.rev) h += `<h2>${X('Che cos\'è?', 'What is it?')}</h2><p>${X('Dillo a voce, poi controlla.', 'Say it aloud, then check.')}</p><button class="pri big" id="aRev">${X('Mostra la risposta', 'Show the answer')}</button>`;
  else if (A.sel) h += structCard(A.sel, { not: A.ph }) + `<p style="margin-top:14px"><button id="aBack">← ${X('Tutta l\'immagine', 'Whole image')}</button></p>`;
  else {
    const f = A.fi != null && p.fi && p.fi[A.fi]; const ids = [...new Set(p.pins.map(q => q[0]))];
    h += (f && !A.hide ? `<div class="fb"><b>${esc(t([f[2], f[3]]))}</b></div>` : '') + `<h2>${esc(t(p.t))}</h2><p>${T_(p.d)}</p>
    ${A.terr ? `<p class="legend"><span><b style="background:${ARC.aca}"></b>${X('cerebrale anteriore', 'anterior cerebral')}</span><span><b style="background:${ARC.mca}"></b>${X('cerebrale media', 'middle cerebral')}</span><span><b style="background:${ARC.pca}"></b>${X('cerebrale posteriore', 'posterior cerebral')}</span></p><p class="small muted">${X('Confini indicativi: cambiano da persona a persona.', 'Approximate borders: they vary between people.')}</p>` : ''}
    ${A.ar ? `<p class="legend">${(p.ar || []).filter(a => A.ar === 'all' || a[0] === A.ar).map(a => `<span><b style="background:${ARC[a[0]]}"></b>${esc(t(STR[a[0]].n))}</span>`).join('')}</p>` : ''}
    ${A.hide ? `<p class="fb">${X('Nomi nascosti: tocca un puntino, di\' il nome e poi controlla.', 'Names hidden: tap a dot, say the name, then check.')}</p>` : ids.length ? `<h3>${X('Strutture segnate', 'Marked structures')} · ${ids.length}</h3><div class="chips">${ids.map(i => `<button data-s="${i}" style="--c:${SG[STR[i].g].col}">${esc(t(STR[i].n))}</button>`).join('')}</div>` : ''}`;
  }
  $('aInf').innerHTML = h; bindInfo();
}
function bindInfo() {
  const q = $('aq'), res = $('aRes');
  const draw = () => { const s = A.q.trim().toLowerCase(); if (s.length < 2) { res.innerHTML = ''; return; }
    const m = Object.values(STR).filter(x => (x.n.join(' ') + ' ' + x.la + ' ' + (x.ba ? t(x.ba) : '')).toLowerCase().includes(s)).slice(0, 14);
    res.innerHTML = m.map(x => `<button data-r="${x.id}">${esc(t(x.n))} <span class="muted small">${esc(x.la || '')}</span></button>`).join('') || `<p class="muted small">${X('Nessun risultato.', 'No results.')}</p>`;
    res.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { A.q = ''; showStruct(b.dataset.r); }); };
  q.oninput = () => { A.q = q.value; draw(); }; draw();
  const I = $('aInf');
  I.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { A.sel = b.dataset.s; A.fi = null; const p = pinOf(A.ph, A.sel); refreshA(); ST.a.focus(p[1], p[2], Math.max(1.8, ST.a.z)); });
  I.querySelectorAll('[data-jump]').forEach(b => b.onclick = () => { const s = A.sel; Object.assign(A, { ph: b.dataset.jump, sel: s, ar: null, terr: false, z: 1.8, rev: false }); render(); });
  const r = $('aRev'); if (r) r.onclick = () => { A.rev = true; refreshA(); };
  const b = $('aBack'); if (b) b.onclick = () => { A.sel = null; A.rev = false; refreshA(); ST.a.focus(.5, .5, 1); };
  const v = $('sRead'); if (v) v.onclick = () => readStruct(A.sel);
}
function readStruct(id) { const s = STR[id]; say([t(s.n) + '.', t(s.w), t(s.f), s.d && t(s.d) ? X('Se si danneggia: ', 'If damaged: ') + t(s.d) : ''].filter(Boolean).join(' '), { head: t(s.n) }); }
function showStruct(id) { let k = A.ph; if (!pinOf(k, id)) { const p = PHOTOS.find(p => !p.lab && pinOf(p.k, id)) || PHOTOS.find(p => pinOf(p.k, id)); k = p ? p.k : k; }
  Object.assign(A, { ph: k, sel: id, fi: null, ar: null, terr: false, hide: false, z: pinOf(k, id) ? 1.8 : 1 }); if (tab !== 'atlas') go('atlas'); else render(); }
const optA = () => ({ sel: A.sel, names: A.names || A.hide, hide: A.hide && !A.rev, ar: A.ar, terr: A.terr });
function refreshA() { const o = optA(); if (A.hide && A.rev) { o.only = [A.sel]; } ST.a.opt = o; ST.a.refresh(); atlInfo(); if (innerWidth > 820) $('aInf').scrollTop = 0; }
APP.views.atlas = {
  html() { const p = PH[A.ph], ly = p.ar, te = TERR[A.ph];
    return `<div class="atl"><div class="th">${thumbs()}</div><div class="mid"><div id="stg"></div><div class="bbar">
    <button id="aPrev" aria-label="${X('Immagine precedente', 'Previous image')}">◀</button><button id="aNext" aria-label="${X('Immagine successiva', 'Next image')}">▶</button>
    <button id="aNames" class="${A.names && !A.hide ? 'on' : ''}">${X('Nomi', 'Names')}</button><button id="aHide" class="${A.hide ? 'on' : ''}">${X('Mettimi alla prova', 'Test me')}</button>
    ${ly ? `<button id="aAr" class="${A.ar ? 'on' : ''}">${X('Colora i lobi', 'Colour the lobes')}</button>` : ''}${te ? `<button id="aTe" class="${A.terr ? 'on' : ''}">${X('Territori delle arterie', 'Artery territories')}</button>` : ''}
    <button id="aTour">🎧 ${X('Giro guidato', 'Guided tour')}</button><span class="cr">${creditHtml(A.ph)}</span></div></div><div class="inf" id="aInf"></div></div>`; },
  bind() {
    const s = stage('a', { onPick(id, i) { if (id) { A.sel = id; A.fi = null; } else { A.sel = null; A.fi = i; } A.rev = false; refreshA(); }, onPoint() { if (A.sel || A.fi != null) { A.sel = null; A.fi = null; A.rev = false; refreshA(); } } });
    mount('stg', s); s.load(A.ph, optA()); atlInfo();
    if (A.z) { void s.el.offsetWidth; const p = A.sel && pinOf(A.ph, A.sel); if (p) s.focus(p[1], p[2], A.z); else s.focus(.5, .5, A.z); A.z = 0; }
    const to = k => { Object.assign(A, { ph: k, sel: null, fi: null, ar: null, terr: false, rev: false, z: 1 }); if (L.on) stopLesson(); render(); };
    document.querySelectorAll('[data-ph]').forEach(b => b.onclick = () => to(b.dataset.ph));
    const ord = Object.keys(SECT).flatMap(x => PHOTOS.filter(p => p.sec === x)).map(p => p.k), ix = ord.indexOf(A.ph);
    $('aPrev').onclick = () => { to(ord[(ix + ord.length - 1) % ord.length]); seeThumb(); }; $('aNext').onclick = () => { to(ord[(ix + 1) % ord.length]); seeThumb(); };
    $('aNames').onclick = () => { A.names = A.hide ? true : !A.names; A.hide = false; render(); };
    $('aHide').onclick = () => { A.hide = !A.hide; A.rev = false; A.sel = null; render(); };
    if ($('aAr')) $('aAr').onclick = () => { A.ar = A.ar ? null : 'all'; A.terr = false; A.sel = null; render(); };
    if ($('aTe')) $('aTe').onclick = () => { A.terr = !A.terr; A.ar = null; A.sel = null; render(); };
    $('aTour').onclick = () => startLesson(Math.max(0, LESSONS.findIndex(l => !store.get('lessons', []).includes(l.id))));
  }
};
function seeThumb() { const b = document.querySelector('.th .on'); if (b) b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }

/* ---------- quale area lavora ---------- */
APP.views.areas = {
  html() { const a = ACTS.find(x => x.id === W.id), s = a.s[W.i];
    return `<div class="two"><div class="l"><h4>${X('Che cosa sto facendo?', 'What am I doing?')}</h4>${ACTS.map(x => `<button class="${x.id === W.id ? 'on' : ''}" data-ac="${x.id}">${x.ic} ${esc(t(x.t))}</button>`).join('')}</div>
    <div class="c"><div id="stg"></div><div class="bbar"><span class="cr">${creditHtml(s[0])}</span></div></div>
    <div class="r"><h2>${a.ic} ${esc(t(a.t))}</h2>${a.s.map((x, i) => `<button class="stp ${i === W.i ? 'on' : ''}" data-st="${i}"><b>${i + 1}. ${esc(t(STR[x[1]].n))}</b><br>${T_(x[2])}</button>`).join('')}
    <div class="row"><button class="pri" id="wPlay">▶ ${X('Ascolta tutto', 'Listen to all')}</button><button id="wCard">${X('Scheda della struttura', 'Structure details')}</button></div>
    <p class="small muted" style="margin-top:14px">${X('Ogni gesto usa molte zone insieme: qui sono mostrate solo le tappe principali, una dopo l\'altra.', 'Every action uses many regions at once: only the main steps are shown here, one after another.')}</p></div></div>`; },
  bind() { const a = ACTS.find(x => x.id === W.id), s = a.s[W.i]; const S = stage('w', { onPick(id) { if (id) showStruct(id); } }); mount('stg', S); showAt(S, s[0], s[1], 1.6, { only: [s[1]] });
    document.querySelectorAll('[data-ac]').forEach(b => b.onclick = () => { stopLesson(); W.id = b.dataset.ac; W.i = 0; render(); });
    document.querySelectorAll('[data-st]').forEach(b => b.onclick = () => { stopLesson(); W.i = +b.dataset.st; render(); });
    $('wCard').onclick = () => showStruct(s[1]);
    $('wPlay').onclick = () => playSeq(a.s.length, i => { W.i = i; }, i => t(a.s[i][2]), t(a.t), 'areas', () => W.id === a.id); }
};
/* Legge una serie di passi muovendo la vista; si ferma se si cambia scheda o argomento */
let seqG = 0;
function playSeq(n, set, text, head, where, still) { stopLesson(); const g = ++seqG; let i = 0;
  const nx = () => { if (g !== seqG || tab !== where || !still()) return; if (i >= n) { caption(''); return; } set(i); render(); say(text(i), { head: `${head} · ${i + 1}/${n}`, cb: () => { i++; setTimeout(nx, 500); } }); }; nx(); }
{ const s0 = stopLesson; stopLesson = function (q) { seqG++; s0(q); }; $('cStop').onclick = () => stopLesson(); }

/* ---------- vie ---------- */
const LY = [72, 178, 268, 350, 438, 540, 632, 724, 822], TX = x => 310 + x * 230, TY = l => { const i = Math.floor(l), f = l - i; return LY[i] + (f ? f * (LY[i + 1] - LY[i]) : 0); };
const trPath = (tr, m = 1) => { let d = ''; tr.p.forEach((p, i) => { const x = TX(p[0] * m), y = TY(p[1]); if (!i) d = `M${x} ${y}`; else { const q = tr.p[i - 1], x0 = TX(q[0] * m), y0 = TY(q[1]), h = (y0 + y) / 2; d += ` C${x0} ${h} ${x} ${h} ${x} ${y}`; } }); return d; };
const lesX = (tr, L) => { if (tr.id === 'stt' && L === 7) L = 6; if (tr.id === 'dcml' && L === 4) L = 3; const p = tr.p.find(p => p[1] === L); return p ? Math.sign(p[0]) : 0; };
function trSvg() {
  const cord = y => { const half = m => `M310 ${y - 4} L${310 + m * 22} ${y - 5} L${310 + m * 40} ${y - 27} L${310 + m * 48} ${y - 25} L${310 + m * 37} ${y + 1} C${310 + m * 44} ${y + 8} ${310 + m * 52} ${y + 14} ${310 + m * 46} ${y + 23} C${310 + m * 36} ${y + 28} ${310 + m * 25} ${y + 18} ${310 + m * 20} ${y + 6} L310 ${y + 5}z`; return `<ellipse cx="310" cy="${y}" rx="98" ry="33" fill="#e9e1cf"/><path d="${half(1)} ${half(-1)}" fill="#b9927c"/><path d="M310 ${y + 33} V${y + 12} M310 ${y - 33} V${y - 12}" stroke="#8c6a5b" stroke-width="2"/>`; };
  let s = `<rect x="60" y="0" width="500" height="860" fill="#0c1317"/><path d="M310 22 C180 -2 68 60 72 130 C76 196 170 226 246 214 L374 214 C450 226 544 196 548 130 C552 60 440 -2 310 22z" fill="#d9b9a6"/><path d="M310 22 V150" stroke="#8c6a5b" stroke-width="4"/><path d="M96 130 C98 74 190 36 296 44 V140 C240 200 120 200 96 130z M524 130 C522 74 430 36 324 44 V140 C380 200 500 200 524 130z" fill="#efe6d4"/>
  <ellipse cx="228" cy="180" rx="34" ry="22" fill="#c39a86"/><ellipse cx="392" cy="180" rx="34" ry="22" fill="#c39a86"/>
  <path d="M236 246 h148 q12 22 0 44 h-148 q-12 -22 0 -44z" fill="#e3d5c0"/><ellipse cx="164" cy="388" rx="78" ry="44" fill="#cfa994"/><ellipse cx="456" cy="388" rx="78" ry="44" fill="#cfa994"/><rect x="214" y="312" width="192" height="78" rx="34" fill="#e3d5c0"/><path d="M246 404 h128 l-12 72 h-104z" fill="#e3d5c0"/>${cord(540)}${cord(632)}${cord(724)}
  <path d="M144 806 h46 q6 26 -18 30 h-46 q-12 -4 -2 -14z M476 806 h-46 q-6 26 18 30 h46 q12 -4 2 -14z" fill="#cfa994" transform="translate(0 6)"/>`;
  s += LEV.map((l, i) => `<text x="${i === 8 ? 310 : 612}" y="${i === 8 ? 846 : LY[i] + 5}" text-anchor="${i === 8 ? 'middle' : 'end'}" fill="#dfe6ea" font-size="15" paint-order="stroke" stroke="#0c1317" stroke-width="4">${esc(t(l))}</text>`).join('');
  s += `<text x="8" y="20" fill="#9aa6ae" font-size="14">${X('destra della persona', 'person\'s right')}</text><text x="612" y="20" text-anchor="end" fill="#9aa6ae" font-size="14">${X('sinistra della persona', 'person\'s left')}</text>`;
  if (TR.les != null) {
    TRACTS.filter(x => x.id !== 'sct').forEach(tr => [1, -1].forEach(m => { const x = lesX(tr, TR.les) * m, cut = TR.side === 0 || x === TR.side; const off = tr.id === 'dcml' ? 5 : tr.id === 'stt' ? -5 : 0;
      s += `<g transform="translate(${off} 0)"><path d="${trPath(tr, m)}" fill="none" stroke="#10181d" stroke-width="7"/><path d="${trPath(tr, m)}" fill="none" stroke="${tr.col}" stroke-width="4" opacity="${cut ? .95 : .3}" ${cut ? 'stroke-dasharray="2 9" stroke-linecap="round"' : ''}/></g>`; }));
    const y = LY[TR.les], w = [235, 150, 82, 100, 68, 102, 102, 102][TR.les], x0 = TR.side === 0 ? 310 - w : TR.side < 0 ? 310 - w : 310; s += `<rect x="${x0}" y="${y - 24}" width="${TR.side === 0 ? 2 * w : w}" height="48" rx="8" fill="#ff2d1f" fill-opacity=".5" stroke="#fff" stroke-width="2"/>`;
  } else { const tr = TRACTS.find(x => x.id === TR.id);
    s += `<path d="${trPath(tr)}" fill="none" stroke="#10181d" stroke-width="13" stroke-linecap="round"/><path d="${trPath(tr)}" fill="none" stroke="${tr.col}" stroke-width="8" stroke-linecap="round"/><path class="flow" d="${trPath(tr)}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
    s += tr.p.map((p, i) => `<g class="pt" data-tp="${i}" tabindex="0" role="button" aria-label="${i + 1}"><circle cx="${TX(p[0])}" cy="${TY(p[1])}" r="${i === TR.i ? 17 : 12}" fill="${i === TR.i ? '#fff' : '#10181d'}" stroke="${tr.col}" stroke-width="4"/><text x="${TX(p[0])}" y="${TY(p[1]) + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="${i === TR.i ? '#111' : '#fff'}">${i + 1}</text></g>`).join(''); }
  return `<svg class="dg" viewBox="0 0 620 860" role="img" aria-label="${X('Schema delle vie, visto da davanti', 'Diagram of the pathways, front view')}">${s}</svg>`;
}
APP.views.tracts = {
  html() { const tr = TRACTS.find(x => x.id === TR.id), le = TR.les; const r = le != null && lesion(le, TR.side);
    return `<div class="two w"><div class="l"><h4>${X('Segui una via', 'Follow a pathway')}</h4>${TRACTS.map(x => `<button class="${le == null && x.id === TR.id ? 'on' : ''}" data-tr="${x.id}" style="border-left:5px solid ${x.col}">${esc(t(x.t))}</button>`).join('')}
    <h4>${X('Prova una lesione', 'Try a lesion')}</h4>${LEV.slice(0, 8).map((l, i) => `<button class="${le === i ? 'on' : ''}" data-le="${i}">✂ ${esc(t(l))}</button>`).join('')}
    <p style="margin-top:12px"><a href="/nerves/">${X('Riflessi e dermatomeri', 'Reflexes and dermatomes')} →</a></p></div>
    <div class="c">${trSvg()}<div id="stg"></div><div class="bbar"><span>${X('A sinistra: schema disegnato, visto da davanti.', 'Left: drawn diagram, front view.')}</span><span class="cr" id="tCr"></span></div></div>
    <div class="r">${r ? `<h2>${esc(t(r.t))}</h2><div class="row" style="margin:8px 0">${[[-1, X('Metà destra', 'Right half')], [1, X('Metà sinistra', 'Left half')], [0, X('Completa', 'Complete')]].map(([v, n]) => `<button class="${TR.side === v ? 'on' : ''}" data-sd="${v}">${n}</button>`).join('')}</div><h3>${X('Che cosa si perde', 'What is lost')}</h3>${r.l.map(x => `<div class="fb">${T_(x)}</div>`).join('')}<p style="margin-top:12px"><button id="tRead">🔊 ${X('Leggi', 'Read')}</button></p><p class="small muted">${X('Nel disegno le vie interrotte sono punteggiate.', 'In the diagram the interrupted pathways are dotted.')}</p>`
      : `<h2>${esc(t(tr.t))}</h2><p>${T_(tr.m)}</p>${tr.p.map((p, i) => `<button class="stp ${i === TR.i ? 'on' : ''}" data-tp="${i}"><b>${i + 1}. ${esc(t(LEV[Math.round(p[1])]))}</b><br>${T_(p[2])}</button>`).join('')}<button class="pri" id="tPlay">▶ ${X('Ascolta tutta la via', 'Listen to the whole pathway')}</button>`}</div></div>`; },
  bind() { const tr = TRACTS.find(x => x.id === TR.id), S = stage('t', { onPick(id) { if (id) showStruct(id); } }); mount('stg', S);
    const LP = [['latb', 'precg'], ['cor', 'capint'], ['bslat', 'mid'], ['bslat', 'pons'], ['bslat', 'med'], ['xs', 'cord'], ['spine', 'cord'], ['caud', 'conus']];
    const [k, id] = TR.les != null ? LP[TR.les] : tr.p[TR.i].slice(3); const pid = pinOf(k, id) ? id : null; showAt(S, k, pid, 1.6, pid ? { only: [pid] } : {}); $('tCr').innerHTML = creditHtml(k);
    document.querySelectorAll('[data-tr]').forEach(b => b.onclick = () => { stopLesson(); TR.id = b.dataset.tr; TR.i = 0; TR.les = null; render(); });
    document.querySelectorAll('[data-le]').forEach(b => b.onclick = () => { stopLesson(); TR.les = +b.dataset.le; render(); });
    document.querySelectorAll('[data-sd]').forEach(b => b.onclick = () => { shutUp(); caption(''); TR.side = +b.dataset.sd; render(); });
    document.querySelectorAll('[data-tp]').forEach(b => { b.onclick = () => { stopLesson(); TR.i = +b.dataset.tp; render(); }; b.onkeydown = e => { if (e.key === 'Enter') b.onclick(); }; });
    const p = $('tPlay'); if (p) p.onclick = () => playSeq(tr.p.length, i => { TR.i = i; }, i => t(tr.p[i][2]), t(tr.t), 'tracts', () => TR.id === tr.id && TR.les == null);
    const r = $('tRead'); if (r) r.onclick = () => { const x = lesion(TR.les, TR.side); say(x.l.map(t).join(' '), { head: t(x.t) }); }; }
};

/* ---------- liquor ---------- */
function csfSvg() {
  const b = C.block && BLOCKS.find(x => x.id === C.block), big = b ? b.big : [], G = i => big.includes(i), sw = (i, n, m) => G(i) ? m : n;
  const col = '#6fb6ff'; const cut = C.block;
  let s = `<rect width="760" height="660" fill="#0c1317"/>
  <path d="M96 236 C76 92 236 26 408 34 C590 42 704 130 696 250 C692 326 640 352 604 352 C634 420 588 486 520 478 C500 476 490 474 484 480 L474 660 H396 L404 500 C384 470 372 420 372 372 C330 376 296 356 270 352 C160 356 104 316 96 236z" fill="#274a63"/>
  <path d="M116 236 C98 108 244 48 408 54 C572 60 684 140 676 246 C672 304 628 330 580 330 C520 332 486 322 452 316 C440 330 420 348 400 350 C340 352 300 336 262 332 C176 336 124 304 116 236z" fill="#d8b09c"/>
  <path d="M402 318 C390 360 384 410 402 446 C412 470 420 480 424 500 L420 660 H456 L462 500 C466 470 462 440 462 420 L446 330z" fill="#e6d6c0"/><path d="M392 372 C366 384 368 436 396 444 L430 440 L428 376z" fill="#eadcc7"/>
  <path d="M474 374 C500 340 580 342 604 372 C622 420 586 466 524 464 C496 462 476 430 474 404z" fill="#cc9c86"/><path d="M486 402 C520 396 552 390 588 384 M520 397 L544 360 M530 396 L566 440 M508 400 L520 446" stroke="#f0e4d2" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M236 190 C258 146 400 128 470 176 C496 196 486 214 466 208 C400 176 300 172 262 214 C250 226 230 214 236 190z" fill="#f3ead9"/>`;
  // ventricoli
  s += `<path d="M262 214 C300 178 400 182 464 214 C486 236 472 258 452 246 C410 226 330 226 296 244 C272 254 252 234 262 214z" fill="${col}" stroke="${col}" stroke-width="${sw(1, 1, 22)}" stroke-linejoin="round" opacity=".95"/>
  <path d="M318 256 C340 262 392 268 404 296 C400 316 362 318 344 304 C330 292 316 274 318 256z" fill="${col}" stroke="${col}" stroke-width="${sw(3, 1, 18)}" stroke-linejoin="round" opacity=".9"/>
  <path d="M402 304 C416 318 432 344 446 366" stroke="${col}" stroke-width="${big.includes(5) ? 14 : 7}" fill="none" stroke-linecap="round"/><path d="M442 364 L486 398 L458 446z" fill="${col}" stroke="${col}" stroke-width="${sw(5, 1, 18)}" stroke-linejoin="round"/>
  <path d="M458 444 L448 660" stroke="${col}" stroke-width="3" fill="none"/>
  <path d="M320 214 q14 -10 28 0 t28 0 t28 0 t28 0" stroke="#ff6f5e" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  // seno sagittale e granulazioni
  s += `<path d="M118 150 C190 34 330 14 420 18 C580 26 700 110 704 220" fill="none" stroke="#3a5fb0" stroke-width="11"/>` + [[330, 30], [400, 28], [470, 34], [540, 50], [604, 82]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#f2c66d"/>`).join('');
  const f1 = 'M390 205 C340 200 308 232 322 260 C340 288 384 288 410 312 C426 330 440 352 456 386 L474 446', f2 = 'M474 448 C482 470 470 560 466 650', f3 = 'M474 448 C484 484 560 478 602 440 C622 410 608 366 596 340 C660 336 686 306 686 246 C680 130 560 60 480 44', f4 = 'M466 650 C420 648 402 600 400 520 C388 480 378 430 384 368 C340 350 320 346 270 342 C170 344 112 306 106 236 C96 120 240 50 396 44';
  const live = { monro: [], aqu: [], exit: [f1], gran: [f1, f2, f3, f4] }[cut] || [f1, f2, f3, f4];
  s += live.map(d => `<path class="${cut ? '' : 'flow'}" d="${d}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-dasharray="3 13" opacity=".85"/>`).join('');
  if (cut) { const [x, y] = { monro: [322, 262], aqu: [420, 332], exit: [474, 450], gran: [470, 40] }[cut]; s += `<g><circle cx="${x}" cy="${y}" r="17" fill="#ff2d1f" stroke="#fff" stroke-width="3"/><path d="M${x - 7} ${y - 7} l14 14 M${x + 7} ${y - 7} l-14 14" stroke="#fff" stroke-width="4"/></g>`; }
  else s += CSF.map((c, i) => `<g class="pt" data-cs="${i}" tabindex="0" role="button" aria-label="${esc(t(c.t))}"><circle cx="${c.x}" cy="${c.y}" r="${i === C.i ? 17 : 12}" fill="${i === C.i ? '#fff' : '#10181d'}" stroke="#f2c66d" stroke-width="3"/><text x="${c.x}" y="${c.y + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="${i === C.i ? '#111' : '#fff'}">${i + 1}</text></g>`).join('');
  return `<svg class="dg" viewBox="60 0 680 660" role="img" aria-label="${X('Schema del percorso del liquor, testa di profilo', 'Diagram of the CSF route, side view')}">${s}</svg>`;
}
APP.views.csf = {
  html() { const c = CSF[C.i], b = C.block && BLOCKS.find(x => x.id === C.block);
    return `<div class="two w"><div class="l"><h4>${X('Il percorso', 'The route')}</h4>${CSF.map((x, i) => `<button class="${!b && i === C.i ? 'on' : ''}" data-cs="${i}">${i + 1}. ${esc(t(x.t))}</button>`).join('')}<h4>${X('Che cosa succede se si chiude…', 'What happens if this closes…')}</h4>${BLOCKS.map(x => `<button class="${C.block === x.id ? 'on' : ''}" data-bl="${x.id}">✕ ${esc(t(x.t))}</button>`).join('')}</div>
    <div class="c">${csfSvg()}<div id="stg"></div><div class="bbar"><span>${X('A sinistra: schema disegnato, fronte a sinistra.', 'Left: drawn diagram, forehead on the left.')}</span><span class="cr">${creditHtml(b ? 'cor' : c.ph)}</span></div></div>
    <div class="r">${b ? `<h2>${X('Bloccato', 'Blocked')}: ${esc(t(b.t))}</h2><div class="fb">${T_(b.d)}</div><h3 style="margin-top:14px">${X('Che cosa osservare', 'What to watch for')}</h3><p>${X('Mal di testa, vomito, sonnolenza. Nel neonato la testa cresce troppo in fretta e la fontanella è tesa. Nell\'anziano una forma lenta, a pressione normale, dà passo incerto, incontinenza e difficoltà di memoria.', 'Headache, vomiting, drowsiness. In newborns the head grows too fast and the fontanelle is tense. In older people a slow, normal-pressure form causes unsteady gait, incontinence and memory problems.')}</p><button id="cFree">${X('Riapri il percorso', 'Reopen the route')}</button>`
      : `<h2>${C.i + 1}. ${esc(t(c.t))}</h2><p>${T_(c.d)}</p><div class="row"><button class="pri" id="cPlay">▶ ${X('Ascolta il giro', 'Listen to the tour')}</button><button id="cNx">${X('Tappa successiva', 'Next stop')} →</button></div>
      <dl><dt>${X('Produzione', 'Production')}</dt><dd>≈ 500 mL / ${X('giorno', 'day')}</dd><dt>${X('Quantità presente', 'Amount present')}</dt><dd>≈ 150 mL</dd><dt>${X('Aspetto normale', 'Normal appearance')}</dt><dd>${X('limpido e incolore', 'clear and colourless')}</dd></dl>`}</div></div>`; },
  bind() { const S = stage('c', { onPick(id) { if (id) showStruct(id); } }), c = CSF[C.i]; mount('stg', S);
    if (C.block) showAt(S, 'cor', 'v3', 1.2, { only: ['v3', 'vL', 'vLa'] }); else showAt(S, c.ph, c.pin, 1.6, { only: [c.pin] });
    document.querySelectorAll('[data-cs]').forEach(b => { b.onclick = () => { stopLesson(); C.i = +b.dataset.cs; C.block = null; render(); }; b.onkeydown = e => { if (e.key === 'Enter') b.onclick(); }; });
    document.querySelectorAll('[data-bl]').forEach(b => b.onclick = () => { stopLesson(); C.block = b.dataset.bl; render(); });
    if ($('cFree')) $('cFree').onclick = () => { C.block = null; render(); };
    if ($('cNx')) $('cNx').onclick = () => { stopLesson(); C.i = (C.i + 1) % CSF.length; render(); };
    if ($('cPlay')) $('cPlay').onclick = () => playSeq(CSF.length, i => { C.i = i; }, i => t(CSF[i].d), t(APP.tabs.csf), 'csf', () => !C.block); }
};

/* ---------- danno qui ---------- */
APP.views.clinic = {
  html() { const c = CLIN.find(x => x.id === K.id), side = Object.keys(CCAT).map(k => `<h4>${t(CCAT[k])}</h4>` + CLIN.filter(x => x.c === k).map(x => `<button class="${x.id === K.id ? 'on' : ''}" data-cl="${x.id}">${esc(t(x.t))}</button>`).join('')).join('') + `<h4>${X('Strumenti', 'Tools')}</h4><button class="${K.id === 'gcs' ? 'on' : ''}" data-cl="gcs">${X('Scala di Glasgow', 'Glasgow Coma Scale')}</button><button class="${K.id === 'fast' ? 'on' : ''}" data-cl="fast">FAST</button>`;
    if (!c) return `<div class="two"><div class="l">${side}</div><div style="overflow:auto;padding:18px;grid-column:span 2">${K.id === 'gcs' ? gcsHtml() : fastHtml()}</div></div>`;
    const ph = c.ph[K.p];
    return `<div class="two"><div class="l">${side}</div><div class="c"><div id="stg"></div><div class="bbar">${c.ph.map((p, i) => `<button class="${i === K.p ? 'on' : ''}" data-kp="${i}">${esc(p[1] ? t(STR[p[1]].n) : t(PH[p[0]].t))}</button>`).join('')}<span class="cr">${creditHtml(ph[0])}</span></div></div>
    <div class="r"><h2>${esc(t(c.t))}</h2><h3>${c.id === 'lp' ? X('Dove', 'Where') : X('Che cosa si vede', 'What you see')}</h3>${c.lost.map(x => `<div class="fb">${T_(x)}</div>`).join('')}<dl><dt>${X('Perché', 'Why')}</dt><dd>${T_(c.why)}</dd><dt>${X('Che cosa osservare e riferire', 'What to observe and report')}</dt><dd>${T_(c.see)}</dd></dl><button id="kRead">🔊 ${X('Leggi', 'Read')}</button></div></div>`; },
  bind() { document.querySelectorAll('[data-cl]').forEach(b => b.onclick = () => { stopLesson(); K.id = b.dataset.cl; K.p = 0; render(); });
    const c = CLIN.find(x => x.id === K.id); if (!c) { document.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { const [i, v] = b.dataset.g.split(',').map(Number); K.g[i] = v; render(); }); return; }
    const S = stage('k', { onPick(id) { if (id) showStruct(id); } }), p = c.ph[K.p]; mount('stg', S); if (p[1]) showAt(S, p[0], p[1], 1.6, { only: [p[1]] }); else showAt(S, p[0], null, 1, { names: true });
    document.querySelectorAll('[data-kp]').forEach(b => b.onclick = () => { K.p = +b.dataset.kp; render(); });
    $('kRead').onclick = () => { stopLesson(); say([...c.lost, c.why, c.see].map(t).join(' '), { head: t(c.t) }); }; }
};
function gcsHtml() { const n = K.g.reduce((a, b) => a + b, 0);
  return `<h2>${X('Scala di Glasgow', 'Glasgow Coma Scale')}</h2><p class="muted">${X('Scegli la risposta migliore per ogni prova.', 'Choose the best response for each test.')}</p><p><a href="glasgow/?lang=${lang}" style="color:var(--acc2)">🧪 ${X('Allenati su sei persone: occhi, voce, movimento e pupille', 'Practise on six people: eyes, voice, movement and pupils')} →</a></p><div class="gcs">${GCS.map(([h, o], i) => `<div class="card"><h3>${t(h)}</h3>${o.map(([v, x]) => `<button class="opt ${K.g[i] === v ? 'on' : ''}" data-g="${i},${v}">${v} · ${esc(t(x))}</button>`).join('')}</div>`).join('')}</div>
  <div class="card" style="margin-top:14px"><span class="clock">${n}</span> <b>E${K.g[0]} V${K.g[1]} M${K.g[2]}</b><p>${n <= 8 ? X('8 o meno: coma. Le vie aeree possono non essere protette. È un\'emergenza.', '8 or less: coma. The airway may not be protected. It is an emergency.') : n <= 12 ? X('9–12: compromissione moderata.', '9–12: moderate impairment.') : n < 15 ? X('13–14: compromissione lieve. Va seguita nel tempo.', '13–14: mild impairment. Keep checking over time.') : X('15: sveglio, orientato, esegue gli ordini.', '15: awake, orientated, obeys commands.')}</p><p class="small muted">${X('Una sola misura dice poco: conta l\'andamento. Lesioni, sedazione, intubazione o una lingua diversa possono abbassare il punteggio. Vanno annotate.', 'A single score says little: the trend matters. Injuries, sedation, intubation or a different language can lower the score. Write them down.')}</p></div>`; }
function fastHtml() { const F = [['F', X('Face · viso', 'Face'), X('Chiedi di sorridere o mostrare i denti. Un angolo della bocca resta giù?', 'Ask for a smile or to show the teeth. Does one corner of the mouth stay down?')], ['A', X('Arms · braccia', 'Arms'), X('Alza le due braccia a occhi chiusi. Una scende o ruota?', 'Raise both arms with eyes closed. Does one drift down or rotate?')], ['S', X('Speech · parola', 'Speech'), X('Fai ripetere una frase semplice. È impastata, sbagliata, assente?', 'Ask to repeat a simple sentence. Is it slurred, wrong, absent?')], ['T', X('Time · tempo', 'Time'), X('Basta un segno: attiva subito l\'emergenza (112) e annota quando la persona stava ancora bene.', 'One sign is enough: call emergency services at once and note when the person was last well.')]];
  return `<h2>FAST</h2><div class="gcs">${F.map(f => `<div class="card"><span class="tag">${f[0]}</span><b>${f[1]}</b><p>${f[2]}</p></div>`).join('')}</div><p class="fb">${X('Gli ictus della circolazione posteriore possono sfuggire: vertigine acuta, perdita di equilibrio, vista doppia o metà campo visivo mancante. La glicemia bassa può imitare un ictus: si controlla subito.', 'Posterior circulation strokes can be missed: sudden vertigo, loss of balance, double vision or half the visual field missing. Low blood glucose can mimic a stroke: it is checked at once.')}</p>`; }

/* ---------- prova pratica ---------- */
let EX = null; const EXS = { sec: '', n: 15 };
function exStart(mode) {
  if (mode === 'match') { const pick = [], fn = new Set(); shuf(MATCH).forEach(m => { if (pick.length < 6 && !pick.some(p => clash(p[0], m[0]))) pick.push(m); }); EX = { mode, L: shuf(pick), R: shuf(pick), sel: null, ok: [], err: 0 }; render(); return; }
  let it = shuf(examItems(EXS.sec)); const seen = new Set(), out = []; for (const x of it) if (!seen.has(x.id)) { seen.add(x.id); out.push(x); }
  if (mode === 'find') it = out.filter(x => PH[x.ph].type !== 'micro' || PH[x.ph].pins.length > 1); else it = out;
  it = it.slice(0, mode === 'exam' ? 20 : EXS.n).map(x => Object.assign(x, { o: optionsFor(x) }));
  EX = { mode, it, k: 0, a: null, score: 0, left: 45, end: false }; exTimer(); render();
}
function exTimer() { clearInterval(EX.tm); if (EX.mode !== 'exam') return; EX.left = 45; EX.tm = setInterval(() => { if (!EX || EX.end) return; EX.left--; const e = $('xT'); if (e) e.textContent = EX.left + ' s'; if (EX.left <= 0) exAns(null); }, 1000); }
function exAns(id) { if (EX.a) return; const it = EX.it[EX.k], ok = id === it.id; it.ans = id; it.ok = ok; if (ok) EX.score++; if (EX.mode === 'exam') return exNext(); EX.a = { id, ok }; render(); }
function exNext() { EX.k++; EX.a = null; if (EX.k >= EX.it.length) { EX.end = true; clearInterval(EX.tm); const b = store.get('examBest', {}), pc = Math.round(EX.score / EX.it.length * 100); b[EX.mode] = Math.max(b[EX.mode] || 0, pc); store.set('examBest', b); } else exTimer(); render(); }
APP.views.exam = {
  html() {
    if (!EX) { const b = store.get('examBest', {}), M = [['what', '🔎', X('Che cos\'è?', 'What is it?'), X('Un cerchio indica un punto della foto: scegli il nome.', 'A circle marks a spot on the photo: choose the name.')], ['find', '👆', X('Trovala', 'Find it'), X('Ti do il nome: tocca il punto giusto sulla foto.', 'You get the name: tap the right spot on the photo.')], ['match', '🔗', X('Abbina', 'Match'), X('Sei strutture e sei funzioni da unire.', 'Six structures and six functions to pair.')], ['exam', '⏱️', X('Esame a tempo', 'Timed exam'), X('20 postazioni da 45 secondi, risultati alla fine.', '20 stations of 45 seconds, results at the end.')]];
      return `<div class="wrap"><h2>${t(APP.tabs.exam)}</h2><p class="muted">${examItems('').length} ${X('punti su', 'spots on')} ${examPhotos().length} ${X('immagini vere, senza scritte.', 'real images, without labels.')}</p>
      <div class="row" style="margin-bottom:14px"><label>${X('Argomento', 'Topic')} <select id="xs"><option value="">${X('Tutto', 'Everything')}</option>${Object.keys(SECT).filter(s => examItems(s).length > 3).map(s => `<option value="${s}" ${EXS.sec === s ? 'selected' : ''}>${t(SECT[s])}</option>`).join('')}</select></label><label>${X('Domande', 'Questions')} <select id="xn">${[10, 15, 30, 60].map(n => `<option ${EXS.n === n ? 'selected' : ''}>${n}</option>`).join('')}</select></label></div>
      <div class="grid g2">${M.map(m => `<button class="card" data-xm="${m[0]}" style="text-align:left"><h3>${m[1]} ${m[2]}</h3><span class="muted">${m[3]}</span>${b[m[0]] != null ? `<br><span class="pill">${X('Migliore', 'Best')}: ${b[m[0]]}%</span>` : ''}</button>`).join('')}</div></div>`; }
    if (EX.mode === 'match') { const done = EX.ok.length === 6; return `<div class="wrap"><div class="row" style="justify-content:space-between"><h2>${X('Unisci struttura e funzione', 'Match structure and function')}</h2><button id="xQuit">✕ ${X('Esci', 'Quit')}</button></div><p class="muted" role="status">${done ? `✓ ${X('Finito. Errori', 'Done. Mistakes')}: ${EX.err}` : X('Tocca prima il nome, poi la sua funzione.', 'Tap the name first, then its function.')}</p><div class="mt">${EX.L.map((m, i) => { const r = EX.R[i]; return `<button data-ml="${m[0]}" class="${EX.ok.includes(m[0]) ? 'good' : ''} ${EX.sel === m[0] ? 'sel' : ''}">${esc(t(STR[m[0]].n))}</button><button data-mr="${r[0]}" class="${EX.ok.includes(r[0]) ? 'good' : ''} ${EX.bad === r[0] ? 'bad' : ''}">${esc(t(r[1]))}</button>`; }).join('')}</div>${done ? `<p style="margin-top:16px"><button class="pri big" data-xm="match">${X('Altre sei', 'Six more')}</button></p>` : ''}</div>`; }
    if (EX.end) return `<div class="wrap"><h2>${X('Risultato', 'Result')}: ${EX.score}/${EX.it.length}</h2><div class="row"><button class="pri" data-xm="${EX.mode}">${X('Ancora', 'Again')}</button><button id="xQuit">${X('Torna alle prove', 'Back to tests')}</button></div><div class="grid g3" style="margin-top:14px">${EX.it.map(x => `<button class="card" data-rv="${x.ph},${x.id}" style="text-align:left"><img src="img/t/${x.ph}.jpg" alt="" style="width:100%;height:110px;object-fit:cover;border-radius:8px"><b>${x.ok ? '✓' : '✕'} ${esc(t(STR[x.id].n))}</b>${x.ok ? '' : `<br><span class="small muted">${X('Risposta', 'Answer')}: ${x.ans ? esc(t(STR[x.ans].n)) : '—'}</span>`}</button>`).join('')}</div></div>`;
    const it = EX.it[EX.k], q = EX.a, s = STR[it.id], find = EX.mode === 'find';
    return `<div class="two x"><div class="c"><div id="stg"></div><div class="bbar"><span class="cr">${creditHtml(it.ph)}</span></div></div><div class="r"><div class="row" style="justify-content:space-between"><b>${EX.k + 1}/${EX.it.length}</b>${EX.mode === 'exam' ? `<b id="xT">${EX.left} s</b>` : `<span class="pill">${EX.score} ✓</span>`}<button id="xQuit" aria-label="${X('Esci', 'Quit')}">✕</button></div><div class="prog" style="margin:8px 0 14px"><i style="width:${EX.k / EX.it.length * 100}%"></i></div>
    <h2>${find ? `${X('Tocca', 'Tap')}: ${esc(t(s.n))}` : X('Che cosa indica il cerchio?', 'What does the circle mark?')}</h2>
    ${find ? '' : it.o.map((o, i) => `<button class="opt ${q ? o === it.id ? 'good' : o === q.id ? 'bad' : '' : ''}" data-xo="${o}">${i + 1}. ${esc(t(STR[o].n))}</button>`).join('')}
    ${q ? `<div class="fb"><b>${q.ok ? X('Giusto.', 'Right.') : find ? X('Non qui.', 'Not here.') : X('No.', 'No.')}</b> ${find && !q.ok && q.id && q.id !== it.id ? `${X('Hai toccato vicino a', 'You tapped near')}: ${esc(t(STR[q.id].n))}. ` : ''}<br>${esc(t(s.n))}: ${T_(s.w)}</div><button class="pri big" id="xNext" style="margin-top:10px">${X('Avanti', 'Next')} →</button>` : find ? `<p class="muted">${X('Puoi ingrandire con la rotella o con due dita.', 'Zoom with the wheel or two fingers.')}</p>` : ''}</div></div>`; },
  bind() {
    document.querySelectorAll('[data-xm]').forEach(b => b.onclick = () => { stopLesson(); exStart(b.dataset.xm); });
    if (!EX) { $('xs').onchange = e => EXS.sec = e.target.value; $('xn').onchange = e => EXS.n = +e.target.value; return; }
    const qt = $('xQuit'); if (qt) qt.onclick = () => { clearInterval(EX.tm); EX = null; render(); };
    if (EX.mode === 'match') { document.querySelectorAll('[data-ml]').forEach(b => b.onclick = () => { if (EX.ok.includes(b.dataset.ml)) return; EX.sel = b.dataset.ml; EX.bad = null; render(); });
      document.querySelectorAll('[data-mr]').forEach(b => b.onclick = () => { if (!EX.sel || EX.ok.includes(b.dataset.mr)) return; if (b.dataset.mr === EX.sel) { EX.ok.push(EX.sel); EX.sel = null; EX.bad = null; } else { EX.err++; EX.bad = b.dataset.mr; } render(); }); return; }
    if (EX.end) { document.querySelectorAll('[data-rv]').forEach(b => b.onclick = () => { const [k, id] = b.dataset.rv.split(','); Object.assign(A, { ph: k, sel: id, hide: false, ar: null, terr: false, z: 1.8 }); go('atlas'); }); return; }
    const it = EX.it[EX.k], pin = PH[it.ph].pins[it.i], S = stage('x', { onPoint(x, y) { if (EX && EX.mode === 'find' && !EX.a) { const j = judge(EX.it[EX.k].ph, EX.it[EX.k].id, x, y), I = EX.it[EX.k]; I.ok = j.ok; I.ans = j.ok ? I.id : j.near; if (j.ok) EX.score++; EX.a = { ok: j.ok, id: I.ans, xy: [x, y] }; render(); } } }); mount('stg', S);
    const o = { blind: true, nopins: !EX.a, only: [it.id], sel: it.id }; if (EX.mode !== 'find' && !EX.a) o.target = [pin[1], pin[2]]; if (EX.a && EX.a.xy) o.mark = [...EX.a.xy, EX.a.ok ? 'ok' : 'no'];
    const same = S.k === it.ph; S.load(it.ph, o); if (!EX.a && same && S.q !== EX.k) S.focus(.5, .5, 1); S.q = EX.k;
    document.querySelectorAll('[data-xo]').forEach(b => b.onclick = () => exAns(b.dataset.xo)); const n = $('xNext'); if (n) n.onclick = exNext;
  }
};

/* ---------- quiz a testo ---------- */
let Z = null;
const quizOk = () => store.get('quizBest', null) == null ? [] : store.get('quizOk', []);
APP.views.quiz = {
  html() { const ok = quizOk();
    if (!Z) return `<div class="wrap"><h2>Quiz</h2><p class="muted">${QUIZ.length} ${X('domande', 'questions')} · ${X('già risposte bene', 'already answered correctly')}: <b>${ok.length}</b></p><div class="row" style="margin-bottom:14px"><button class="pri big" data-qt="all">${X('20 domande miste', '20 mixed questions')}</button><button class="big" data-qt="full">${X('Tutte', 'All')} (${QUIZ.length})</button><button class="big" data-qt="new" ${ok.length === QUIZ.length ? 'disabled' : ''}>${X('Solo quelle da imparare', 'Only those still to learn')} (${QUIZ.length - ok.length})</button></div><div class="grid g3">${Object.keys(QTOP).map(k => { const n = QUIZ.map((q, i) => i).filter(i => QUIZ[i].k === k), d = n.filter(i => ok.includes(i)).length; return `<button class="card" data-qt="${k}" style="text-align:left"><b>${t(QTOP[k])}</b><br><span class="small muted">${d}/${n.length}</span><div class="prog" style="margin-top:6px"><i style="width:${d / n.length * 100}%"></i></div></button>`; }).join('')}</div><p style="margin-top:16px"><button data-go="exam">🔎 ${X('Domande sulle foto: prova pratica', 'Questions on the photos: practical exam')} →</button></p></div>`;
    if (Z.k >= Z.l.length) return `<div class="wrap txt"><div class="card"><h2>${X('Risultato', 'Result')}: ${Z.s}/${Z.l.length}</h2>${Z.w.length ? `<h3>${X('Da rivedere', 'To review')}</h3><ul>${Z.w.map(i => `<li>${esc(t(QUIZ[i].q))} <b>${esc(t(QUIZ[i].o[0]))}</b>. ${esc(t(QUIZ[i].f))}</li>`).join('')}</ul>` : `<p>${X('Tutto giusto.', 'All correct.')}</p>`}<button class="pri" id="zEnd">${X('Torna al quiz', 'Back to the quiz')}</button></div></div>`;
    const q = QUIZ[Z.l[Z.k]]; return `<div class="wrap txt"><div class="card"><div class="row" style="justify-content:space-between"><span class="muted">${Z.k + 1}/${Z.l.length} · ${t(QTOP[q.k])}</span><span class="pill">${Z.s} ✓</span><button id="zEnd" aria-label="${X('Esci', 'Quit')}">✕</button></div><div class="prog" style="margin:8px 0 12px"><i style="width:${Z.k / Z.l.length * 100}%"></i></div><h2>${esc(t(q.q))}</h2>${Z.o.map((j, n) => `<button class="opt ${Z.a != null ? j === 0 ? 'good' : j === Z.a ? 'bad' : '' : ''}" data-zo="${j}">${n + 1}. ${esc(t(q.o[j]))}</button>`).join('')}${Z.a != null ? `<div class="fb"><b>${Z.a === 0 ? X('Giusto.', 'Right.') : X('No.', 'No.')}</b> ${esc(t(q.f))}</div><button class="pri big" id="zNext" style="margin-top:10px">${X('Avanti', 'Next')} →</button>` : ''}</div></div>`; },
  bind() { const start = l => { Z = { l: shuf(l), k: 0, a: null, s: 0, w: [], o: shuf([0, 1, 2, 3]) }; render(); }, all = QUIZ.map((q, i) => i);
    document.querySelectorAll('[data-qt]').forEach(b => b.onclick = () => { stopLesson(); const k = b.dataset.qt, ok = quizOk(); start(k === 'all' ? shuf(all).slice(0, 20) : k === 'full' ? all : k === 'new' ? all.filter(i => !ok.includes(i)) : all.filter(i => QUIZ[i].k === k)); });
    document.querySelectorAll('[data-go]').forEach(b => b.onclick = () => go(b.dataset.go));
    document.querySelectorAll('[data-zo]').forEach(b => b.onclick = () => { if (Z.a != null) return; Z.a = +b.dataset.zo; const i = Z.l[Z.k]; if (Z.a === 0) { Z.s++; const ok = quizOk(); if (!ok.includes(i)) ok.push(i); store.set('quizOk', ok); store.set('quizBest', ok.length); } else Z.w.push(i); render(); });
    if ($('zNext')) $('zNext').onclick = () => { Z.k++; Z.a = null; Z.o = shuf([0, 1, 2, 3]); render(); }; if ($('zEnd')) $('zEnd').onclick = () => { Z = null; render(); }; }
};

/* Manuale e casi: stessi del kit, con gli *asterischi* resi come evidenziazione */
const stars = h => h.replace(/\*([^*<>]+?)\*/g, '<span class="hl">$1</span>');
APP.views.manual = { html: () => stars(renderManual()), bind: bindManual };
APP.views.cases = { html: () => stars(renderCases()), bind: bindCases };

/* ---------- inizio ---------- */
APP.views.home = {
  html() { const H = [['latb', X('Emisfero', 'Hemisphere')], ['cor', X('Sezione', 'Section')], ['bsa', X('Tronco', 'Brainstem')], ['cbp', X('Cervelletto', 'Cerebellum')], ['xs', X('Midollo', 'Cord')]];
    const links = [['/cranium/', ['Dentro il cranio', 'Inside the skull']], ['/nerves/', ['Nervi, midollo e riflessi', 'Nerves, spinal cord and reflexes']], ['/histology/', ['Istologia', 'Histology']], ['/imaging/', ['Diagnostica per immagini', 'Medical imaging']], ['/body/', ['Corpo in 3D, con l\'encefalo', '3D body, with the brain']]];
    return `<div class="wrap"><div class="hero">${H.map(h => `<button data-hp="${h[0]}"><img src="img/${h[0]}.jpg" alt="${esc(t(PH[h[0]].t))}"><span>${h[1]}</span></button>`).join('')}</div></div>` + renderHome() +
    `<div class="wrap"><h3 style="margin-top:18px">${X('Per approfondire', 'Explore further')}</h3><p class="lnk">${links.map(l => `<a href="${l[0]}">${t(l[1])} →</a>`).join('')}</p>
    <details id="cred"><summary>${X('Autori e licenze delle immagini', 'Image authors and licences')} (${PHOTOS.length})</summary><p class="small muted">${X('Unica modifica: ridimensionamento e compressione. Puntini e colori sono sovrapposti dall\'app, non dentro il file.', 'Only change: resizing and compression. Dots and colours are overlaid by the app, not inside the file.')}</p><div class="cred">${PHOTOS.map(p => `<p><b>${esc(t(p.t))}</b><br><a href="${esc(CRED[p.k].p)}" target="_blank" rel="noopener">${esc(CRED[p.k].f)}</a><br>${creditHtml(p.k)}</p>`).join('')}</div></details></div>`; },
  bind() { bindHome(); document.querySelectorAll('[data-hp]').forEach(b => b.onclick = () => { ACT('ph', b.dataset.hp); go('atlas'); }); }
};
document.addEventListener('keydown', e => { if (e.target.matches('input,select,textarea') || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === 'Escape' && $('cap').classList.contains('show')) stopLesson();
  if (/^[1-4]$/.test(e.key)) { const b = document.querySelectorAll('[data-xo],[data-zo]')[+e.key - 1]; if (b) b.click(); }
  if (e.key === 'Enter' && e.target === document.body) { const b = $('xNext') || $('zNext'); if (b) b.click(); }
  if (e.key === ' ' && e.target === document.body && L.on) { e.preventDefault(); $('cPause').click(); } });
startApp();

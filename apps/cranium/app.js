/* Schede del modulo: Esplora, Chi passa di qui?, Neonato, Allenati; quiz con spiegazioni. La scena 3D è in scene.js (window.SK). */
'use strict';
const E = { sel: null, view: 'quarter', cam: 0, camDone: -1, dots: 1, labels: 0, natural: 0, ghost: 1, explode: 0, reg: 0, sutAll: 0, ves: [], pass: null, cn: null, q: '', open: 'bones', target: null };
const P = { mode: null };
const NB = { sel: 'ant' };
const nm = id => t(SM[id].n), sh = id => nm(id).replace(/ \(.*?\)/g, '').replace(/^.*?: /, m => m.length > 14 ? '' : m);
const OPEN = Object.keys(PASS);
const RED = matchMedia('(prefers-reduced-motion: reduce)').matches;
let skOn = 0;   // 0 da caricare, 1 in corso, 2 pronta, -1 errore

/* ---------- azioni (lezioni, casi, link) ---------- */
function act(k, v) {
  if (k === 'sel') { E.ves = []; E.reg = 0; E.sutAll = 0; select(v || null, true); }
  else if (k === 'view') { setView(v); }
  else if (k === 'pass') { E.pass = v; E.cn = null; E.view = passView(v); E.target = v; E.cam++; }
  else if (k === 'cn') { E.cn = v; E.pass = null; E.view = cnView(v); E.target = null; E.cam++; }
  else if (k === 'nb') NB.sel = v;
  else if (k === 'ves') E.ves = v ? v.split(',') : [];
  else if (['ghost', 'explode', 'reg', 'sutAll', 'labels', 'natural', 'dots'].includes(k)) { E[k] = +v; }
}
function setView(v) { E.view = v; E.target = null; E.cam++; const w = VIEW[v]; E.ghost = w.ghost || 1; E.explode = w.explode || 0; if (v !== 'int') E.reg = 0; }
function select(id, move) { E.sel = id; if (id && move) { const S = SM[id], w = VIEW[S.v]; E.view = S.v; E.target = id; E.cam++; E.ghost = w.ghost || 1; E.explode = 0; E.open = S.g; } }
const passView = id => ({ int: 'int', base: 'base' })[SM[id].v] || SM[id].v;
const cnView = c => ({ I: 'olf', II: 'nervOrb', III: 'nervOrb', IV: 'nervOrb', VI: 'nervOrb', V: 'latCut', VII: 'facN', VIII: 'intpost' })[c] || 'neckIn';

/* ---------- inquadratura ---------- */
function anchor(S) { if (!S) return null; if (SK.J.lm[S.id]) return SK.J.lm[S.id].p[0]; if (S.kind === 'sut') return SK.sutMid(S.lines[0]); if (S.kind === 'bone' && S.bones[0] !== 'TEETH') return SK.parts.get(S.bones[0]).c.toArray(); return null; }
function applyView(name, id, extra = {}) {
  const w = VIEW[name], S = id ? SM[id] : null, a = anchor(S), T = a && (S.z || !w.t) ? a : w.t || C0, z = S && S.z ? S.z : w.z;
  SK.set({ cut: w.cut || 0, away: 1, sec: w.sec || null, hide: w.hide || [], iso: w.iso || null, ghost: w.ghost || 1, explode: w.explode || 0, natural: E.natural, tubes: null, sut: [], vols: [], bones: [], sel: null, pins: null, quiz: 0, reg: 0, dots: 0, dim: 0, side: 0, name: sh, ...extra });
  SK.camTo(T, S && S.d ? S.d : w.d, z);
}
/* evidenza di una struttura */
function hiOf(S, label = true) {
  if (!S) return {}; const l = SK.J.lm[S.id], o = { sel: null, sut: [], bones: [], vols: [], reg: 0 }; const lb = label ? t(S.n) : '';
  if (S.kind === 'bone') { o.bones = S.bones; const a = anchor(S); if (a && SK.st.explode < .5 && label) o.sel = { id: S.id, at: a, label: lb }; } else if (S.kind === 'reg') { o.reg = S.reg; o.sel = { id: S.id, at: REGP[S.reg], label: lb }; } else if (S.kind === 'sut') { o.sut = S.lines; o.sel = { id: S.id, at: SK.sutMid(S.lines[0]), label: lb }; }
  else { o.sel = { id: S.id, ind: l.t === 'ind' || l.t === 'vol', label: lb }; if (l.t === 'vol' || l.t === 'air') o.vols = [S.id]; } return o;
}
const REGP = { 1: [-25, -150, 1545], 2: [-34, -114, 1522], 3: [-24, -42, 1500] };
function syncX() {   // Esplora
  if (skOn !== 2) return; const w = VIEW[E.view], S = E.sel ? SM[E.sel] : null;
  const extra = { ghost: E.ghost, explode: E.explode, dots: E.explode > .02 ? 0 : E.dots, labels: E.labels, dotIds: w.cut ? STRUCT.filter(x => !x.kind && VIEW[x.v].cut === w.cut).map(x => x.id) : null, ...hiOf(S) }; if (E.reg) extra.reg = E.reg; if (E.sutAll) { extra.sut = Object.keys(SK.J.sut); extra.sutCol = E.sutAll === 2 ? null : null; }
  if (E.ves.length) extra.tubes = { paths: vesPaths(E.ves) };
  if (E.camDone !== E.cam) { E.camDone = E.cam; applyView(E.view, E.target, extra); } else SK.set({ natural: E.natural, tubes: null, cut: w.cut || 0, sec: w.sec || null, hide: w.hide || [], iso: w.iso || null, pins: null, ...extra });
  document.querySelectorAll('[data-v]').forEach(b => b.classList.toggle('on', b.dataset.v === E.view));
}
const VESCOL = { ica: '#ff4a3d', mma: '#ff4a3d', vertA: '#ff4a3d', ijv: '#4f8dff' };
const vesPaths = L => L.flatMap(k => VES[k] ? [{ pts: VES[k], r: k === 'ijv' ? 2.6 : k === 'mma' ? .8 : 1.7, col: VESCOL[k] }] : cnPaths(k));
const cnPaths = c => CN.find(x => x.id === c).paths.map((p, i) => ({ pts: p, r: c === 'I' ? .5 : i && c === 'VII' ? .5 : c === 'II' ? 1.7 : c === 'V' ? 1.25 : .85, col: ['#ffd84a', '#ffb02e', '#ffe98a'][i] || '#ffd84a' }));

/* ---------- palco 3D condiviso ---------- */
const stageHTML = (bar = '', bot = '') => `<div class="stg" id="stg">${bar}${bot}<div class="ld" id="ld"></div></div>`;
function mount(sync) {
  const el = $('stg'); if (!el) return; const ld = $('ld');
  const go2 = () => { skOn = 2; if (!document.body.contains(el)) return; ld.style.display = 'none'; SK.attach(el); SK.onpick = null; $('stg').querySelector('canvas').setAttribute('aria-label', IT() ? 'Cranio in 3D: frecce per girare, più e meno per ingrandire' : '3D skull: arrow keys to rotate, plus and minus to zoom'); sync(); };
  if (skOn === 2) return go2(); mount.next = go2; ld.textContent = IT() ? 'Carico il cranio…' : 'Loading the skull…'; if (skOn === 1) return;
  if (skOn === -1) skOn = 0;
  const start = () => { SK.load(n => { const l = $('ld'); if (l) l.textContent = `${IT() ? 'Carico il cranio' : 'Loading the skull'} ${Math.min(100, Math.round(n / 31725.6))} %`; }).then(() => { skOn = 2; mount.next && mount.next(); }).catch(e => { skOn = -1; const l = $('ld'); if (l) l.textContent = (IT() ? 'Il modello 3D non si è caricato. Controlla la connessione e ricarica la pagina. ' : 'The 3D model did not load. Check your connection and reload the page. ') + (e && e.message || e); }); };
  skOn = 1; if (window.SK) start(); else window.addEventListener('sk-module', start, { once: true });
}
const zoomB = () => `<button data-z=".8" aria-label="${IT() ? 'Ingrandisci' : 'Zoom in'}">＋</button><button data-z="1.25" aria-label="${IT() ? 'Rimpicciolisci' : 'Zoom out'}">－</button>`;
const bindZoom = () => document.querySelectorAll('[data-z]').forEach(b => b.onclick = () => skOn === 2 && SK.zoom(+b.dataset.z));

/* ---------- Esplora ---------- */
const STAT = { hole: ['Apertura vera nel modello', 'Real opening in the model'], pt: ['Rilievo visibile sul modello', 'Feature visible on the model'], cav: ['Visibile come incavo: nel modello è cieco', 'Visible as a recess: blind in the model'], ind: ['Sede indicata: nel modello non è visibile', 'Site indicated: not visible in the model'], vol: ['Forma indicativa: nel modello l\'osso è pieno', 'Indicative shape: the bone is solid in the model'], air: ['Spazio vuoto, visibile nel modello', 'Empty space, visible in the model'] };
function infoHTML(id) {
  if (!id) return `<h2>${IT() ? 'Tocca il cranio' : 'Touch the skull'}</h2><p>${IT() ? 'Trascina per girare, pizzica o usa la rotella per ingrandire. Tocca un punto bianco, una sutura o un osso per aprire la sua scheda, oppure cercalo nell\'elenco.' : 'Drag to rotate, pinch or use the wheel to zoom. Touch a white dot, a suture or a bone to open its card, or look it up in the list.'}</p><p class="small muted">${IT() ? 'I colori distinguono le ossa e non sono naturali. Il rosso mattone è osso tagliato.' : 'Colours tell the bones apart and are not natural. Brick red is cut bone.'}</p>
    <p><a href="/skull/">${IT() ? 'Ricostruisci il cranio (puzzle) →' : 'Rebuild the skull (puzzle) →'}</a><br><a href="/skeleton/">${IT() ? 'Tutto lo scheletro →' : 'The whole skeleton →'}</a></p>`;
  const S = SM[id], l = skOn === 2 ? SK.J.lm[id] : null, ps = PASS[id];
  return `<div class="hd"><h2 style="margin:0">${t(S.n)}</h2><button id="xRead" aria-label="${IT() ? 'Leggi' : 'Read'}">🔊</button></div><p class="la">${S.la}</p><p>${t(S.w)}</p>
    ${S.c ? `<div class="cl"><b>${IT() ? 'In clinica' : 'In practice'}</b><br>${t(S.c)}</div>` : ''}
    ${ps ? `<h3>${IT() ? 'Che cosa passa' : 'What passes'}</h3>${passList(id)}<button class="pri" id="xPass">${IT() ? 'Vedilo passare' : 'See it pass'} →</button>` : ''}
    <div class="row" style="margin-top:10px"><button id="xCam">🎥 ${IT() ? 'Inquadra' : 'Frame it'}</button>${S.kind === 'bone' ? `<button id="xIso">${IT() ? 'Isola l\'osso' : 'Isolate the bone'}</button>` : ''}</div>
    ${l ? `<div class="stt">${l.t === 'ind' || l.t === 'vol' ? '◌' : '●'} ${t(STAT[l.t])}${l.p.length > 1 ? (IT() ? '. Il segno è sul lato destro.' : '. The mark is on the right side.') : ''}</div>` : ''}`;
}
const passList = id => `<ul class="ps">${PASS[id].map(k => `<li><i style="background:${TCOL[TR[k][0]]}"></i><span>${t(TR[k][2])}</span></li>`).join('')}</ul><p class="small muted">${t(FROMTO[id])}</p>`;
function norm(x) { return x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, ' '); }
function listHTML() {
  const q = norm(E.q.trim()); const hit = S => !q || q.split(/\s+/).every(w => norm(S.n.join(' ') + ' ' + S.la).includes(w)); let any = 0;
  const h = Object.entries(GROUPS).map(([g, n]) => { const L = STRUCT.filter(S => S.g === g && hit(S)); any += L.length; return L.length ? `<details ${q || E.open === g ? 'open' : ''} data-g="${g}"><summary>${t(n)} <span class="muted small">${L.length}</span></summary>${L.map(S => `<button data-s="${S.id}" class="${E.sel === S.id ? 'on' : ''}">${t(S.n)}</button>`).join('')}</details>` : ''; }).join('');
  return any ? h : `<p class="muted">${IT() ? 'Nessuna struttura con questo nome.' : 'No structure with this name.'}</p>`;
}
function bindList() { document.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { if (L.on) stopLesson(); act('sel', b.dataset.s); xRefresh(); if (innerWidth < 1000) $('main').scrollTo({ top: 0, behavior: RED ? 'auto' : 'smooth' }); }); document.querySelectorAll('.ls details').forEach(d => d.ontoggle = () => { if (d.open && !E.q) E.open = d.dataset.g; }); }
function xRefresh() { $('xInf').innerHTML = infoHTML(E.sel); $('xInf').scrollTop = 0; const sc = $('xLs').scrollTop; $('xL').innerHTML = listHTML(); $('xLs').scrollTop = sc; bindList(); bindInfo(); syncX(); xBar(); }
function readCard(id) { const S = SM[id]; say(`*${t(S.n)}*. ${t(S.w)} ${S.c ? t(S.c) : ''}`, { head: t(S.n) }); }
function bindInfo() {
  const b = (i, f) => { const e = $(i); if (e) e.onclick = f; };
  b('xRead', () => readCard(E.sel)); b('xCam', () => { select(E.sel, true); xRefresh(); }); b('xPass', () => { act('pass', E.sel); go('pass'); }); b('xIso', () => { SK.set({ iso: SM[E.sel].bones[0] === 'TEETH' ? ['tooth', 'TEETHU', 'TEETHL'] : SM[E.sel].bones, sel: null, bones: [], cut: 0, sec: null, hide: [] }); const p = anchor(SM[E.sel]); if (p) SK.camTo(p, SK.camDir(), 330); });
}
function xBar() { const on = (id, v) => { const e = $(id); if (e) { e.classList.toggle('on', !!v); e.setAttribute('aria-pressed', !!v); } }; on('tDots', E.dots); on('tLab', E.labels); on('tNat', E.natural); on('tReg', E.reg); on('tSut', E.sutAll); if ($('rG')) $('rG').value = 100 - E.ghost * 100; if ($('rE')) $('rE').value = E.explode * 100; }
APP.views.explore = {
  html: () => `<div class="xp"><div class="card ls" id="xLs"><input id="xQ" type="text" placeholder="${IT() ? 'Cerca (es. ovale, sella…)' : 'Search (e.g. ovale, sella…)'}" aria-label="${IT() ? 'Cerca una struttura' : 'Search a structure'}" value="${esc(E.q)}"><div id="xL">${listHTML()}</div></div>
    ${stageHTML(`<div class="tb vw">${VBTN.map(([k, n]) => `<button data-v="${k}">${t(n)}</button>`).join('')}</div>`, `<div class="tb bt"><button id="tDots">${IT() ? 'Punti' : 'Dots'}</button><button id="tLab">${IT() ? 'Nomi' : 'Names'}</button><button id="tSut">${IT() ? 'Suture' : 'Sutures'}</button><button id="tReg">${IT() ? 'Fosse' : 'Fossae'}</button><button id="tNat">${IT() ? 'Color osso' : 'Bone colour'}</button><label>${IT() ? 'Trasparenza' : 'Transparency'}<input type="range" id="rG" min="0" max="85" value="0"></label><label>${IT() ? 'Smonta' : 'Take apart'}<input type="range" id="rE" min="0" max="100" value="0"></label>${zoomB()}</div>`)}
    <div class="card inf" id="xInf">${infoHTML(E.sel)}</div></div>`,
  bind() {
    bindList(); bindInfo(); bindZoom(); $('xQ').oninput = e => { E.q = e.target.value; $('xL').innerHTML = listHTML(); bindList(); };
    document.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { if (L.on) stopLesson(); setView(b.dataset.v); E.sutAll = 0; xRefresh(); });
    const tg = (i, k) => $(i).onclick = () => { E[k] = E[k] ? 0 : 1; if (k === 'labels' && E.labels) E.dots = 1; if (k === 'sutAll' && E.sutAll && VIEW[E.view].cut) setView('quarter'), E.sutAll = 1; syncX(); xBar(); }; tg('tDots', 'dots'); tg('tLab', 'labels'); tg('tNat', 'natural'); tg('tSut', 'sutAll');
    $('tReg').onclick = () => { const on = !E.reg; if (on) { setView('int'); E.sel = null; } E.reg = on ? 9 : 0; xRefresh(); };
    $('rG').oninput = e => { E.ghost = 1 - e.target.value / 100; syncX(); }; $('rE').oninput = e => { E.explode = e.target.value / 100; syncX(); };
    xBar(); mount(() => { E.camDone = E.camDone === E.cam && SK.st.tab === 'x' ? E.cam : -1; SK.st.tab = 'x'; syncX(); if (E.sel) { $('xInf').innerHTML = infoHTML(E.sel); bindInfo(); } SK.onpick = k => { const id = hitOf(k); if (!id) return; if (L.on) stopLesson(); E.ves = []; E.reg = 0; select(id, false); E.open = SM[id].g; E.target = id; xRefresh(); }; });
  }
};
/* struttura toccata: punto più vicino entro il suo raggio, poi sutura, poi osso */
function hitOf(k) {
  let b = null, bd = 1; for (const S of STRUCT) { if (S.kind) continue; const d = SK.clickDist(k, S) / Math.min(S.r || 5, 7); if (d < bd) { bd = d; b = S.id; } } if (b) return b;
  bd = 2.6; for (const S of STRUCT) if (S.kind === 'sut') { const d = SK.clickDist(k, S); if (d < bd) { bd = d; b = S.id; } } if (b) return b;
  const S = STRUCT.find(x => x.kind === 'bone' && SK.clickDist(k, x) === 0); return S ? S.id : null;
}

/* ---------- Chi passa di qui? ---------- */
const KIND = { s: ['sensitivo', 'sensory'], m: ['motorio', 'motor'], b: ['misto', 'mixed'] };
const HG = [['fin', ['Dentro', 'Inside']], ['fout', ['Sotto e dietro', 'Below and behind']], ['fface', ['Faccia', 'Face']], ['nose', ['Naso e palato', 'Nose and palate']]];
const HGP = { parietalForamen: 'fout', pterygomaxillary: 'nose' };
/* le 23 aperture raccontate in apps/foramina (Il film dei fori) */
const INFILM = 'cribriform opticCanal sof rotundum ovale spinosum carotidCanal lacerum eam iam stylomastoid mastoidForamen jugularForamen hypoglossal foramenMagnum supraorbital iof infraorbital zygomaticofacial incisive nasolacrimal mandibularForamen mentalForamen'.split(' '), filmURL = h => `../foramina/?lang=${lang}${h ? '#film=' + h : ''}`;
function passInfo() {
  if (E.cn) { const c = CN.find(x => x.id === E.cn); return `<div class="hd"><h2 style="margin:0">${c.id} · ${t(c.n)}</h2><button id="pRead">🔊</button></div><p><span class="pill">${t(KIND[c.k])}</span></p><p><b>${IT() ? 'Che cosa fa' : 'What it does'}:</b> ${t(c.f)}.</p><h3>${IT() ? 'Da dove passa' : 'Where it passes'}</h3><div class="ls">${c.holes.map((h, i) => `<button data-h="${h}">${i + 1}. ${nm(h)}${c.id === 'V' || c.holes.length > 2 ? `<br><span class="small muted">${PASS[h].filter(k => cnOf(TR[k][1]) === c.id).map(k => t(TR[k][2])).join('; ')}</span>` : ''}</button>`).join('')}</div><div class="cl"><b>${IT() ? 'In clinica' : 'In practice'}</b><br>${t(c.c)}</div><p class="stt">${IT() ? 'Percorso schematico, sul lato destro: dove il canale non è perforato nel modello il nervo attraversa l\'osso.' : 'Schematic course, on the right side: where the canal is not pierced in the model the nerve crosses the bone.'}</p>`; }
  if (!E.pass) return `<h2>${IT() ? 'Chi passa di qui?' : 'Who passes here?'}</h2><p>${IT() ? 'Scegli un\'apertura per vedere nervi e vasi che la attraversano, oppure un nervo cranico per seguirne la strada dal cervello in fuori.' : 'Choose an opening to see the nerves and vessels crossing it, or a cranial nerve to follow its way out from the brain.'}</p><p><a href="${filmURL()}">🎬 ${IT() ? 'Per memorizzarli: il film dei fori' : 'To memorise them: the film of the skull openings'} →</a></p>`;
  const S = SM[E.pass], l = skOn === 2 ? SK.J.lm[E.pass] : null, cs2 = [...new Set(PASS[E.pass].map(k => cnOf(TR[k][1])).filter(Boolean))];
  return `<div class="hd"><h2 style="margin:0">${t(S.n)}</h2><button id="pRead">🔊</button></div><p class="la">${S.la}</p>${passList(E.pass)}${cs2.length ? `<div class="row">${cs2.map(c => `<button data-c="${c}">${IT() ? 'Segui il' : 'Follow'} ${c} →</button>`).join('')}</div>` : ''}<p style="margin-top:10px">${t(S.w)}</p>${S.c ? `<div class="cl"><b>${IT() ? 'In clinica' : 'In practice'}</b><br>${t(S.c)}</div>` : ''}${l ? `<div class="stt">${l.t === 'ind' ? '◌' : '●'} ${t(STAT[l.t])}</div>` : ''}<p><button id="pEx">${IT() ? 'Scheda in Esplora' : 'Card in Explore'} →</button></p>${INFILM.includes(E.pass) ? `<p><a href="${filmURL(E.pass)}">🎬 ${IT() ? 'Guarda la scena nel film dei fori' : 'Watch the scene in the film of the openings'} →</a></p>` : ''}`;
}
function syncP() {
  if (skOn !== 2) return; let ex;
  if (E.cn) { const c = CN.find(x => x.id === E.cn); ex = { tubes: { paths: cnPaths(E.cn) }, pins: c.id === 'V' ? c.holes.map((h, i) => ({ id: h, t: String(i + 1), cls: 'b' })) : c.holes.map((h, i) => ({ id: h, t: sh(h), cls: 'b' })) }; }
  else if (E.pass) { const it = PASS[E.pass].map(k => ({ col: TCOL[TR[k][0]], big: ['med', 'ijv', 'ica', 'opt', 'sound', 'cart'].includes(k) })); ex = { tubes: { pass: E.pass, items: it }, sel: { id: E.pass, ind: SK.J.lm[E.pass].t === 'ind', label: nm(E.pass) } }; }
  else ex = { dots: 1, dotIds: OPEN };
  const w = VIEW[E.view]; if (E.camDone !== E.cam) { E.camDone = E.cam; const S = E.pass ? { ...SM[E.pass] } : null; if (S && S.z) S.z = Math.max(S.z, 0); applyView(E.view, E.pass || (E.cn && !VIEW[E.view].t ? CN.find(x => x.id === E.cn).holes[0] : null), ex); if (S && (E.view === 'int' || E.view === 'base')) SK.camTo(anchor(S), VIEW[E.view].d, Math.min(S.z || 170, 190)); } else SK.set({ cut: w.cut || 0, sec: w.sec || null, hide: w.hide || [], iso: w.iso || null, ghost: w.ghost || 1, explode: 0, sel: null, pins: null, dots: 0, sut: [], bones: [], vols: [], reg: 0, natural: E.natural, tubes: null, ...ex });
}
function pRefresh() { $('pInf').innerHTML = passInfo(); $('pInf').scrollTop = 0; document.querySelectorAll('#pLs [data-h]').forEach(b => b.classList.toggle('on', b.dataset.h === E.pass)); document.querySelectorAll('#pLs [data-c]').forEach(b => b.classList.toggle('on', b.dataset.c === E.cn)); bindP(); syncP(); }
function bindP() {
  document.querySelectorAll('[data-h]').forEach(b => b.onclick = () => { if (L.on) stopLesson(); act('pass', b.dataset.h); pRefresh(); if (innerWidth < 1000) $('main').scrollTo({ top: 0 }); }); document.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { if (L.on) stopLesson(); act('cn', b.dataset.c); pRefresh(); if (innerWidth < 1000) $('main').scrollTo({ top: 0 }); });
  const e = $('pEx'); if (e) e.onclick = () => { act('sel', E.pass); go('explore'); }; const r = $('pRead'); if (r) r.onclick = () => { if (E.cn) { const c = CN.find(x => x.id === E.cn); say(`*${t(c.n)}*: ${t(c.f)}. ${IT() ? 'Passa da' : 'It passes through'}: ${c.holes.map(nm).join(', ')}. ${t(c.c)}`, { head: c.id }); } else say(`*${nm(E.pass)}*. ${IT() ? 'Passano' : 'What passes'}: ${PASS[E.pass].map(k => t(TR[k][2])).join('; ')}. ${t(SM[E.pass].w)}`, { head: nm(E.pass) }); };
}
APP.views.pass = {
  html: () => `<div class="xp"><div class="card ls" id="pLs"><h3>${IT() ? 'Dal nervo cranico' : 'From the cranial nerve'}</h3><div class="cnl">${CN.map(c => `<button data-c="${c.id}" class="${E.cn === c.id ? 'on' : ''}"><b>${c.id}</b> ${t(c.n)}</button>`).join('')}</div><h3 style="margin-top:12px">${IT() ? 'Dall\'apertura' : 'From the opening'}</h3>${HG.map(([g, n]) => { const H = OPEN.filter(h => (HGP[h] || SM[h].g) === g); return `<div class="small muted">${t(n)}</div>${H.map(h => `<button data-h="${h}" class="${E.pass === h ? 'on' : ''}">${nm(h)}</button>`).join('')}`; }).join('')}</div>
    ${stageHTML('', `<div class="tb bt"><span class="lg" style="background:#141c22e0;border-radius:9px;padding:4px 9px">${[['n', ['nervo', 'nerve']], ['a', ['arteria', 'artery']], ['v', ['vena', 'vein']], ['o', ['altro', 'other']]].map(([k, n]) => `<span><i style="background:${TCOL[k]}"></i> ${t(n)}</span>`).join('')}</span>${zoomB()}</div>`)}<div class="card inf" id="pInf">${passInfo()}</div></div>`,
  bind() { bindP(); bindZoom(); mount(() => { if (SK.st.tab !== 'p') { E.camDone = -1; if (!E.pass && !E.cn) { E.view = 'int'; } else E.view = E.cn ? cnView(E.cn) : passView(E.pass); } SK.st.tab = 'p'; syncP(); $('pInf').innerHTML = passInfo(); bindP(); SK.onpick = k => { let b = null, bd = 1; for (const h of OPEN) { const d = SK.clickDist(k, SM[h]) / 7; if (d < bd) { bd = d; b = h; } } if (b) { if (L.on) stopLesson(); act('pass', b); pRefresh(); } }; }); }
};

/* ---------- Neonato ---------- */
APP.views.newborn = {
  html() { const b = BORN.find(x => x.id === NB.sel) || BORN[0]; const pin = im => BORN.flatMap((x, i) => (x.at[im] || []).map(p => `<button data-nb="${x.id}" class="${x.id === b.id ? 'on' : ''}" style="left:${p[0]}%;top:${p[1]}%" aria-label="${esc(t(x.n))}">${i + 1}</button>`)).join('');
    return `<div class="wrap"><h2>${IT() ? 'Il cranio alla nascita' : 'The skull at birth'}</h2><p class="muted" style="max-width:56em">${IT() ? 'Le ossa della volta non si toccano ancora: fra loro c\'è tessuto fibroso. Così la testa si modella nel parto e il cervello può crescere. Tocca i numeri.' : 'The bones of the vault do not meet yet: fibrous tissue lies between them. The head can mould during birth and the brain can grow. Touch the numbers.'}</p>
    <div class="two"><div class="card"><div class="gp"><img src="img/birth-top.webp" width="700" height="952" alt="${IT() ? 'Cranio di neonato dall\'alto, incisione' : 'Newborn skull from above, engraving'}">${pin('top')}</div></div><div><div class="card" id="nbInf"><div class="hd"><h2 style="margin:0">${BORN.indexOf(b) + 1}. ${t(b.n)}</h2><button id="nRead">🔊</button></div><p>${t(b.w)}</p>${b.c ? `<div class="cl"><b>${IT() ? 'In clinica' : 'In practice'}</b><br>${t(b.c)}</div>` : ''}<div class="row">${BORN.map((x, i) => `<button data-nb="${x.id}" class="${x.id === b.id ? 'on' : ''}">${i + 1}. ${t(x.n)}</button>`).join('')}</div></div><div class="card" style="margin-top:14px"><div class="gp"><img src="img/birth-side.webp" width="800" height="708" alt="${IT() ? 'Cranio di neonato di lato, incisione' : 'Newborn skull from the side, engraving'}">${pin('side')}</div></div></div></div>
    <div class="card" style="margin-top:14px;overflow-x:auto"><h3>${IT() ? 'Quando si chiudono' : 'When they close'}</h3><table class="t"><tr><th>${IT() ? 'Struttura' : 'Structure'}</th><th>${IT() ? 'Chiusura, di solito' : 'Closure, usually'}</th><th>${IT() ? 'Nell\'adulto diventa' : 'In the adult becomes'}</th></tr>${CLOSE.map(r => `<tr>${r.map(c => `<td>${t(c)}</td>`).join('')}</tr>`).join('')}</table><p class="small muted">${IT() ? 'I tempi variano molto da un bambino all\'altro. Tavole: Gray\'s Anatomy, 1918 (figg. 197 e 198), pubblico dominio.' : 'Times vary a lot from child to child. Plates: Gray\'s Anatomy, 1918 (figs 197 and 198), public domain.'}</p><p><a href="/birth/">${IT() ? 'La testa del feto nel bacino: modulo Parto →' : 'The fetal head in the pelvis: Childbirth module →'}</a></p></div></div>`; },
  bind() { document.querySelectorAll('[data-nb]').forEach(b => b.onclick = () => { if (L.on) stopLesson(); NB.sel = b.dataset.nb; const y = $('main').scrollTop; render(); $('main').scrollTop = y; }); if (L.on) { const p = document.querySelector('.gp button.on'); if (p) p.scrollIntoView({ block: 'center' }); } $('nRead').onclick = () => { const b = BORN.find(x => x.id === NB.sel); say(`*${t(b.n)}*. ${t(b.w)} ${b.c ? t(b.c) : ''}`, { head: t(b.n) }); }; }
};

/* ---------- Allenati ---------- */
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const askable = S => { if (S.id === 'b_ossicles' || S.noask) return false; if (S.kind) return true; const k = SK.J.lm[S.id].t; return k === 'hole' || k === 'pt' || k === 'cav'; };
/* vista larga da cui cercare: non rivela la risposta */
const WIDE = v => ({ base: 'base', baseMid: 'base', basePet: 'base', baseLat: 'base', baseSty: 'base', baseHyp: 'base', baseChoana: 'base', pteryCan: 'base', palate: 'base', nuch: 'nuch', int: 'int', intant: 'int', intpost: 'int', intocc: 'int', sella: 'int', cribr: 'int', rot: 'int', front: 'front', orbit: 'front', orbitSof: 'front', orbitLat: 'front', orbitMed: 'front', faceMax: 'front', orbitFloor: 'orbitFloor', mandOut: 'mandOut', mandIn: 'mandIn', mandBackM: 'mandBackM', hyo: 'hyo', median: 'median', medianIn: 'medianIn', latwall: 'latwall', vaultIn: 'vaultIn', back: 'back', backt: 'back', top: 'top', topf: 'top', latb: 'lat', lat: 'lat', zygo: 'lat', pter: 'lat', tmj: 'lat', spheno: 'spheno', ethmo: 'ethmo', infratemp: 'infratemp', infraPtp: 'infratemp', sphenoF: 'sphenoF' })[v] || 'quarter';
const PM = {
  find: [['Trovalo sul cranio', 'Find it on the skull'], ['Ti do il nome, tu tocchi la struttura. Dieci alla volta; puoi girare e ingrandire.', 'You get the name and touch the structure. Ten at a time; you can rotate and zoom.']],
  exam: [['Prova pratica d\'esame', 'Practical exam'], ['Venti stazioni: una freccia indica una struttura senza nome, tu la riconosci. Come con il cranio in mano davanti alla commissione.', 'Twenty stations: an arrow points to an unnamed structure and you recognise it. As if you held the skull in front of the examiners.']],
  match: [['Quale nervo passa di qui?', 'Which nerve passes here?'], ['Cinque aperture, cinque contenuti: abbinali. L\'apertura scelta si accende sul cranio.', 'Five openings, five contents: match them. The chosen opening lights up on the skull.']]
};
const best = () => store.get('practice', {}); const saveBest = (k, v, n) => { const b = best(); if (!b[k] || v / n > b[k][0] / b[k][1]) { b[k] = [v, n]; store.set('practice', b); } };
function startP(mode, write) {
  const go2 = () => { P.mode = mode; P.i = 0; P.score = 0; P.log = []; P.a = null; P.tries = 0; P.write = !!write; P.camK = -1;
    if (mode === 'find') P.items = shuffle(STRUCT.filter(askable)).slice(0, 10).map(S => S.id);
    if (mode === 'exam') { const gs = shuffle(Object.keys(GROUPS)), by = Object.fromEntries(gs.map(g => [g, shuffle(STRUCT.filter(S => S.g === g && askable(S)))])), it = []; while (it.length < 20) for (const g of gs) if (it.length < 20 && by[g].length) it.push(by[g].pop().id); P.items = shuffle(it); P.opt = P.items.map(examOpts); }
    if (mode === 'match') newMatch(); render(); };
  go2();
}
function examOpts(id) { const S = SM[id], a = anchor(S), near = x => { const b = anchor(x); return x.kind === S.kind && a && b && Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 7; }; const pool = shuffle(STRUCT.filter(x => x.id !== id && x.g === S.g && askable(x) && !near(x) && (x.kind || '') === (S.kind || ''))); const more = shuffle(STRUCT.filter(x => x.g !== S.g && askable(x) && !near(x) && (x.kind || '') === (S.kind || ''))); return shuffle([id, ...[...pool, ...more].slice(0, 3).map(x => x.id)]); }
const MKEY = h => PASS[h].filter(k => ['n'].includes(TR[k][0]));
function newMatch() { const use = new Set(), it = []; for (const h of shuffle(OPEN.filter(h => h !== 'lacerum' && MKEY(h).length))) { const ks = MKEY(h); if (ks.some(k => use.has(k))) continue; it.push({ h, k: ks }); ks.forEach(k => use.add(k)); if (it.length === 5) break; } P.pairs = it; P.right = shuffle(it.map((_, i) => i)); P.done = []; P.l = null; P.bad = null; P.err = 0; }
const TOK = x => norm(x).replace(/[():;,.]/g, ' ').split(/\s+/).filter(w => w.length > 2 && !['del', 'della', 'dello', 'dell', 'dei', 'delle', 'degli', 'the', 'and', 'for', 'nel', 'osso', 'bone', 'ossis', 'processo', 'process', 'processus', 'foro', 'foramen', 'canale', 'canal', 'canalis', 'fossa', 'sutura', 'suture'].includes(w));
/* risposta scritta: basta ogni parola che distingue la struttura (in italiano, inglese o latino), un errore di battitura è ammesso */
function lev1(a, b) { if (a === b) return true; if (Math.abs(a.length - b.length) > 1 || a.length < 5) return false; let i = 0; while (i < a.length && a[i] === b[i]) i++; return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i); }
function answerOk(id, txt) { const u = TOK(txt), S = SM[id]; if (!u.length) return [...S.n, S.la].some(n => norm(n).trim() === norm(txt).trim() && txt.trim()); return [S.n[0], S.n[0].replace(/\(.*?\)/g, ''), S.n[1], S.n[1].replace(/\(.*?\)/g, ''), ...S.la.split(';')].some(n => { const k = TOK(n); return k.length && k.every(w => u.some(x => lev1(x, w))); }); }
function pHTML() {
  if (P.mode === 'match') return matchHTML(); const n = P.items.length;
  if (P.i >= n) return `<h2>${P.score}/${n}</h2><p>${P.score === n ? (IT() ? 'Tutte giuste.' : 'All correct.') : (IT() ? 'Da rivedere:' : 'To review:')}</p><div class="ls">${P.log.filter(x => !x.ok).map(x => `<button data-rev="${x.id}">${nm(x.id)}</button>`).join('')}</div><div class="row"><button class="pri" id="pAgain">${IT() ? 'Ancora' : 'Again'}</button><button id="pBack">${IT() ? 'Altri esercizi' : 'Other exercises'}</button></div>`;
  const id = P.items[P.i], S = SM[id], top = `<div class="hd"><span class="muted">${P.i + 1}/${n}</span><span class="pill">${P.score} ✓</span><button id="pBack" aria-label="${IT() ? 'Chiudi' : 'Close'}">✕</button></div><div class="prog" style="margin:8px 0 12px"><i style="width:${P.i / n * 100}%"></i></div>`;
  const fb = P.a != null ? `<div class="fb"><b>${P.a ? '✓' : '✗'} ${t(S.n)}</b><br>${t(S.w)}</div><button class="pri" id="pNext" style="margin-top:10px">${IT() ? 'Avanti →' : 'Next →'}</button>` : '';
  if (P.mode === 'find') return `${top}<p class="muted">${IT() ? 'Tocca sul cranio:' : 'Touch on the skull:'}</p><h2>${t(S.n)}</h2><p class="la">${S.la}</p>${P.a == null ? `<p>${P.msg || ''}</p><div class="row"><button id="pShow">${IT() ? 'Mostramelo' : 'Show me'}</button></div>` : fb}`;
  return `${top}<h3>${S.kind === 'bone' ? (IT() ? 'Quale osso è evidenziato?' : 'Which bone is highlighted?') : S.kind === 'sut' ? (IT() ? 'Come si chiama la linea rossa?' : 'What is the red line called?') : S.kind === 'reg' ? (IT() ? 'Come si chiama la zona colorata?' : 'What is the coloured area called?') : (IT() ? 'Che cosa indica la freccia?' : 'What does the arrow point to?')}</h3>${P.write && P.a == null ? `<form id="pF"><input id="pT" type="text" autocomplete="off" style="width:100%" aria-label="${IT() ? 'La tua risposta' : 'Your answer'}"><div class="row" style="margin-top:8px"><button class="pri">${IT() ? 'Rispondi' : 'Answer'}</button><button type="button" id="pShow">${IT() ? 'Non lo so' : 'I don\'t know'}</button></div></form>` : !P.write ? P.opt[P.i].map(o => `<button class="opt ${P.a != null ? (o === id ? 'good' : o === P.pickd ? 'bad' : '') : ''}" data-po="${o}">${nm(o)}</button>`).join('') : `<p class="muted">${IT() ? 'La tua risposta' : 'Your answer'}: ${esc(P.txt || '–')} ${!P.a && P.txt ? `<button id="pOk">${IT() ? 'Conta come giusta' : 'Count as right'}</button>` : ''}</p>`}${fb}`;
}
function matchHTML() {
  const end = P.done.length === P.pairs.length; return `<div class="hd"><h2 style="margin:0">${t(PM.match[0])}</h2><button id="pBack" aria-label="${IT() ? 'Chiudi' : 'Close'}">✕</button></div><p class="small muted">${IT() ? 'Tocca un\'apertura, poi i nervi che la attraversano.' : 'Touch an opening, then the nerves crossing it.'}</p><div class="mt"><div>${P.pairs.map((p, i) => `<button data-ml="${i}" class="${P.done.includes(i) ? 'good' : P.l === i ? 'on' : ''}">${nm(p.h)}</button>`).join('')}</div><div>${P.right.map(i => `<button data-mr="${i}" class="${P.done.includes(i) ? 'good' : P.bad === i ? 'bad' : ''}">${P.pairs[i].k.map(k => t(TR[k][2]).replace(/:.*$/, '')).join(', ')}</button>`).join('')}</div></div>${end ? `<div class="fb">${P.err ? (IT() ? `Finito, con ${P.err} errori.` : `Done, with ${P.err} mistakes.`) : (IT() ? 'Finito senza errori.' : 'Done without mistakes.')}</div><button class="pri" id="pAgain" style="margin-top:10px">${IT() ? 'Altre cinque' : 'Five more'}</button>` : ''}`;
}
function syncT() {
  if (skOn !== 2 || !P.mode) return; const cam = P.mode === 'match' ? 'm' + P.l : P.mode + P.i + (P.a != null && P.mode === 'find' ? 'a' : ''), mv = P.camK !== cam; P.camK = cam;
  if (P.mode === 'match') { if (!mv) return; if (P.l == null) return applyView('quarter', null); const h = P.pairs[P.l].h; return applyView(SM[h].v, h, { sel: { id: h, label: '' }, pins: [{ id: h, cls: 'q' }] }); }
  if (P.i >= P.items.length) return; const S = SM[P.items[P.i]];
  if (P.mode === 'find') { if (P.a == null) { if (mv) applyView(WIDE(S.v), null, { pins: P.miss || [] }); else SK.set({ pins: P.miss || [] }); } else if (mv) applyView(S.v, S.id, hiOf(S)); return; }
  const h = hiOf(S, P.a != null); if (!S.kind) { h.pins = [{ id: S.id, cls: 'q' }]; h.quiz = 1; if (P.a == null) h.sel = null; } if (mv) applyView(S.v, S.kind === 'bone' && VIEW[S.v].iso ? null : S.id, h); else SK.set(h);
  if (mv && S.kind === 'bone' && VIEW[S.v].iso) applyView('quarter', null, { bones: S.bones });
}
function endP() { if (P.i === P.items.length) saveBest(P.mode, P.score, P.items.length); }
function mark(ok, id) { P.a = ok ? 1 : 0; if (ok) P.score++; P.log.push({ id, ok }); }
function tRefresh() { $('tInf').innerHTML = pHTML(); bindT(); syncT(); }
function bindT() {
  const b = (i, f) => { const e = $(i); if (e) e.onclick = f; }, id = P.items && P.items[P.i];
  b('pBack', () => { P.mode = null; render(); }); b('pAgain', () => startP(P.mode, P.write)); b('pNext', () => { P.i++; P.a = null; P.tries = 0; P.msg = ''; P.miss = null; P.txt = ''; endP(); tRefresh(); }); b('pShow', () => { mark(false, id); tRefresh(); });
  b('pOk', () => { P.a = 1; P.score++; P.log[P.log.length - 1].ok = true; tRefresh(); });
  document.querySelectorAll('[data-po]').forEach(x => x.onclick = () => { if (P.a != null) return; P.pickd = x.dataset.po; mark(P.pickd === id, id); tRefresh(); });
  const f = $('pF'); if (f) { f.onsubmit = e => { e.preventDefault(); const v = $('pT').value; if (!v.trim()) return; P.txt = v; mark(answerOk(id, v), id); tRefresh(); }; if (innerWidth > 1000) $('pT').focus(); }
  document.querySelectorAll('[data-rev]').forEach(x => x.onclick = () => { act('sel', x.dataset.rev); go('explore'); });
  document.querySelectorAll('[data-ml]').forEach(x => x.onclick = () => { const i = +x.dataset.ml; if (P.done.includes(i)) return; P.l = i; P.bad = null; tRefresh(); });
  document.querySelectorAll('[data-mr]').forEach(x => x.onclick = () => { const i = +x.dataset.mr; if (P.done.includes(i)) return; if (P.l == null) return toast(IT() ? 'Prima tocca un\'apertura.' : 'Touch an opening first.'); if (i === P.l) { P.done.push(i); P.l = null; P.bad = null; if (P.done.length === P.pairs.length) saveBest('match', P.pairs.length - Math.min(P.err, P.pairs.length), P.pairs.length); } else { P.bad = i; P.err++; } tRefresh(); });
}
function findPick(k) {
  if (P.mode !== 'find' || P.a != null || P.i >= P.items.length || !k.h) return; const id = P.items[P.i], S = SM[id], tol = S.kind === 'sut' ? 5 : Math.max(S.r || 5, 6);
  if (SK.clickDist(k, S) <= tol) { mark(true, id); P.miss = null; return tRefresh(); }
  P.tries++; const o = hitOf(k); P.miss = [{ p: k.point.toArray(), t: o ? nm(o) : '' }]; if (P.tries >= 3) { mark(false, id); return tRefresh(); }
  P.msg = `${o ? (IT() ? `Lì c'è: ${nm(o)}.` : `That is: ${nm(o)}.`) : ''} ${IT() ? `Prova ancora (${3 - P.tries}).` : `Try again (${3 - P.tries}).`}`; tRefresh();
}
APP.views.practice = {
  html() { if (!P.mode) { const b = best(); return `<div class="wrap"><h2>${tabName('practice')}</h2><div class="grid g3">${Object.entries(PM).map(([k, [n, d]]) => `<div class="card"><h3>${t(n)}</h3><p class="small muted">${t(d)}</p>${b[k] ? `<p class="small">${IT() ? 'Miglior risultato' : 'Best score'}: <b>${b[k][0]}/${b[k][1]}</b></p>` : ''}${k === 'exam' ? `<div class="row"><button class="pri" data-pm="exam">${IT() ? 'Scelta fra 4' : 'Choose from 4'}</button><button data-pm="exam" data-w="1">${IT() ? 'Scrivo il nome' : 'Type the name'}</button></div>` : `<button class="pri" data-pm="${k}">${IT() ? 'Inizia' : 'Start'}</button>`}</div>`).join('')}</div></div>`; }
    return `<div class="pr">${stageHTML('', `<div class="tb bt">${zoomB()}</div>`)}<div class="card inf" id="tInf"></div></div>`; },
  bind() { if (!P.mode) { document.querySelectorAll('[data-pm]').forEach(b => b.onclick = () => { if (skOn === 2) return startP(b.dataset.pm, b.dataset.w); P.mode = 'load'; render(); P.mode = null; mount(() => startP(b.dataset.pm, b.dataset.w)); }); return; }
    if (P.mode === 'load') return; bindZoom(); mount(() => { SK.st.tab = 't'; P.camK = -1; tRefresh(); SK.onpick = findPick; }); }
};

/* ---------- quiz con argomenti e spiegazioni (al posto di quello del kit) ---------- */
let Q = null;
const qText = i => t(QUIZ[i].q);
function startQ(ids, full) { Q = { ids: shuffle(ids), k: 0, a: null, score: 0, wrong: [], full, ord: null }; Q.ord = shuffle([0, 1, 2, 3]); render(); }
BASEVIEWS.quiz = {
  html() {
    const bst = store.get('quizBest', null), bad = store.get('quizWrong', []).filter(i => i < QUIZ.length);
    if (!Q) return `<div class="wrap"><div class="card"><h2>${tabName('quiz')}</h2><p>${QUIZ.length} ${IT() ? 'domande, con la spiegazione dopo ogni risposta.' : 'questions, with an explanation after each answer.'} ${bst != null ? `${IT() ? 'Miglior risultato' : 'Best score'}: <b>${bst}/${QUIZ.length}</b>` : ''}</p><div class="row"><button class="pri big" id="qStart">${IT() ? 'Tutte le domande' : 'All the questions'}</button><button class="big" id="q20">${IT() ? '20 a caso' : '20 at random'}</button>${bad.length ? `<button class="big" id="qBad">${IT() ? 'Ripassa le sbagliate' : 'Review the wrong ones'} (${bad.length})</button>` : ''}</div><h3 style="margin-top:16px">${IT() ? 'Per argomento' : 'By topic'}</h3><div class="row">${Object.entries(QTOP).map(([k, n]) => `<button data-qt="${k}">${t(n)} · ${QUIZ.filter(q => q.g === k).length}</button>`).join('')}</div></div></div>`;
    if (Q.k >= Q.ids.length) { if (Q.full) store.set('quizBest', Math.max(bst || 0, Q.score)); return `<div class="wrap"><div class="card"><h2>${IT() ? 'Risultato' : 'Result'}: ${Q.score}/${Q.ids.length}</h2>${Q.wrong.length ? `<h3>${IT() ? 'Da rivedere' : 'To review'}</h3><ul>${Q.wrong.map(i => `<li style="margin-bottom:8px">${qText(i)} <b>${t(QUIZ[i].o[QUIZ[i].c])}</b><br><span class="small muted">${t(QUIZ[i].e)}</span></li>`).join('')}</ul>` : `<p>${IT() ? 'Tutto giusto!' : 'All correct!'}</p>`}<button class="pri" id="qEnd">${IT() ? 'Torna ai quiz' : 'Back to quizzes'}</button></div></div>`; }
    const i = Q.ids[Q.k], q = QUIZ[i];
    return `<div class="wrap"><div class="card" style="max-width:820px;margin:auto"><div class="hd"><span class="muted">${Q.k + 1}/${Q.ids.length} · ${t(QTOP[q.g])}</span><span class="pill">${Q.score} ✓</span><button id="qEnd" aria-label="${IT() ? 'Chiudi' : 'Close'}">✕</button></div><div class="prog" style="margin:8px 0 12px"><i style="width:${Q.k / Q.ids.length * 100}%"></i></div><h3 style="font-size:1.12rem">${t(q.q)}</h3>${Q.ord.map(j => `<button class="opt ${Q.a != null ? (j === q.c ? 'good' : j === Q.a ? 'bad' : '') : ''}" data-q="${j}">${t(q.o[j])}</button>`).join('')}${Q.a != null ? `<div class="fb"><b>${Q.a === q.c ? '✓' : '✗'}</b> ${t(q.e)}</div><div class="row" style="margin-top:10px"><button class="pri" id="qNext">${IT() ? 'Avanti →' : 'Next →'}</button>${q.s ? `<button id="qSee">${IT() ? 'Vedilo sul cranio' : 'See it on the skull'} →</button>` : ''}</div>` : ''}</div></div>`;
  },
  bind() {
    const b = (i, f) => { const e = $(i); if (e) e.onclick = f; }, all = QUIZ.map((_, i) => i), bad = store.get('quizWrong', []).filter(i => i < QUIZ.length);
    b('qStart', () => startQ(all, true)); b('q20', () => startQ(shuffle(all).slice(0, 20))); b('qBad', () => startQ(bad)); b('qEnd', () => { Q = null; render(); }); document.querySelectorAll('[data-qt]').forEach(x => x.onclick = () => startQ(all.filter(i => QUIZ[i].g === x.dataset.qt)));
    document.querySelectorAll('[data-q]').forEach(x => x.onclick = () => { if (Q.a != null) return; Q.a = +x.dataset.q; const i = Q.ids[Q.k], w = new Set(bad); if (Q.a === QUIZ[i].c) { Q.score++; w.delete(i); } else { Q.wrong.push(i); w.add(i); } store.set('quizWrong', [...w]); render(); const n = $('qNext'); if (n) n.focus({ preventScroll: true }); });
    b('qNext', () => { Q.k++; Q.a = null; Q.ord = shuffle([0, 1, 2, 3]); render(); $('main').scrollTop = 0; }); b('qSee', () => { act('sel', QUIZ[Q.ids[Q.k]].s); go('explore'); });
  }
};
document.addEventListener('keydown', e => { if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return; const n = +e.key; if (n >= 1 && n <= 4) { const o = tab === 'quiz' ? '[data-q]' : tab === 'practice' ? '[data-po]' : null; const b = o && document.querySelectorAll(o)[n - 1]; if (b) b.click(); } });
startApp();

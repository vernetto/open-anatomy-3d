/* Scheda delle figure, come un player (la usa anche hypothalamus: build.py ne porta una copia): figura con la zona accesa a sinistra; a destra tutto il testo della lezione, che scorre con la voce
   (frase in corso evidenziata, clic su una frase per partire da lì, termini del glossario) e, sopra il testo, le domande della figura,
   con le frasi che le spiegano accese in verde. Un clic sulla figura mette in pausa e fa riprendere.
   La voce e la barra dei comandi sono quelle della lezione completa (guide/lecture.js): qui non c'è un secondo lettore. */
'use strict';
const X = Care.X, NF = KF.n, V = { f: 0, z: '', q: 0, a: null, quiz: false, wait: -1, one: false, free: false, res: false, g: -1, y: 0, at: '' };   // wait: figura per cui la lezione è ferma sulle domande; one: capitolo chiesto dal percorso; free: testo scorso a mano; res: la voce riprende chiudendo le domande
{ const css = document.createElement('style'); css.textContent = `html body>#main:has(.kx-w){padding:12px 18px 12px;overflow:hidden}
.kx-w{max-width:1860px;height:100%;display:flex;flex-direction:column}.kx-2{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1fr) clamp(350px,31vw,560px);gap:14px}.kx-l,.kx-r{min-width:0;min-height:0;display:flex;flex-direction:column}.kx-r{gap:10px}
.kx-h{display:flex;gap:10px;align-items:center;margin:0 0 8px}.kx-h h2{flex:1;margin:0;font-size:1.35rem}.kx-tx h3.ok::after{content:' ✓';color:var(--ok)}.kx-fl{position:fixed;transform:translate(-50%,-50%);width:92px;height:92px;border-radius:50%;background:#101820d9;color:#fff;font-size:38px;display:grid;place-items:center;pointer-events:none;z-index:15;animation:kxfl .7s ease-out forwards}@keyframes kxfl{40%{opacity:1}to{opacity:0}}.kx-fig{cursor:pointer;background:#fff;flex:0 1 auto;min-height:0}html.oa-lec body>#main:has(.kx-w){padding-bottom:calc(var(--oa-lec,0px) + 12px)}
.kx-z{animation:kxz 1.3s ease-in-out 2}@keyframes kxz{50%{stroke-width:14}}.kx-flow{stroke-dasharray:3 34;stroke-linecap:round;animation:kxf 1.1s linear infinite}@keyframes kxf{to{stroke-dashoffset:-37}}@media (prefers-reduced-motion:reduce){.kx-flow,.kx-z{animation:none}}
.kx-q{flex:0 0 auto;max-height:calc(100% - 150px);padding:10px 14px;overflow:auto}.kx-wait{border-color:var(--acc2);box-shadow:inset 0 0 0 1px var(--acc2)}.kx-2 .opt{padding:7px 11px;margin:4px 0}
.kx-p{flex:1;min-height:0;display:flex;flex-direction:column;padding:0;overflow:hidden;position:relative}.kx-ph{display:flex;gap:8px;align-items:center;padding:8px 12px;border-bottom:1px solid var(--line)}.kx-ph b{flex:1}.kx-ph button{padding:4px 10px}.kx-pf{display:flex;gap:7px;padding:7px 12px;border-top:1px solid var(--line);cursor:pointer}
.kx-tx{flex:1;min-height:0;overflow-y:auto;position:relative;padding:4px 14px 40px;font-size:1.06rem;line-height:1.62}.kx-tx h3{margin:18px 0 6px;color:var(--acc2);font-size:.98rem;line-height:1.35;cursor:pointer}.kx-tx p{margin:0 0 10px}.kx-tx [data-k]{cursor:pointer;border-radius:4px;padding:1px 0}.kx-tx [data-k]:hover{background:#26323b}
.kx-tx .now,.kx-tx .now:hover{background:#ffd166;color:#1a1608;box-shadow:0 0 0 3px #ffd166}.kx-tx .why,.kx-tx .why:hover{background:#1d6b49;color:#fff;box-shadow:0 0 0 3px #1d6b49}.kx-tx [data-g]{border-bottom:2px dotted var(--blue);font-weight:600;cursor:help}.kx-tx [data-g]:focus-visible{outline:2px solid var(--blue)}
.kx-b{position:absolute;top:8px;left:50%;transform:translateX(-50%);z-index:2;white-space:nowrap;box-shadow:0 4px 14px #0009}.kx-g{position:absolute;left:10px;right:10px;bottom:10px;z-index:3;background:#22303a;border:1px solid var(--blue);border-radius:12px;padding:10px 12px;box-shadow:0 8px 24px #000a}.kx-g div{display:flex;gap:8px;align-items:start}.kx-g b{flex:1;color:var(--blue)}.kx-g button{padding:0 8px}
.kx-b[hidden],.kx-g[hidden]{display:none}@media (max-width:900px){html body>#main:has(.kx-w){overflow:auto}.kx-w{height:auto}.kx-2{grid-template-columns:1fr}.kx-p{height:60vh;flex:none}}`; document.head.append(css); }
const qs = f => QUIZ.map((q, i) => i).filter(i => QUIZ[i].l === f), right = () => store.get('right', []), figDone = f => { const r = right(); return qs(f).every(i => r.includes(i)); };
const LS = () => OALecture.state, figTitle = f => LESSONS[f] ? t(LESSONS[f].t) : '';
APP.valid = (k, v) => k === 'f' ? +v >= 1 && +v <= NF : k === 'z' ? v === '-' || Object.values(FIGZ).some(z => v in z) : !!(APP.more && APP.more.valid(k, v));   // APP.more: comandi delle altre schede del modulo
const FIGZ = Array.from({ length: NF }, (_, i) => KF.zones(i));
function show(f) { if (f !== V.f) Object.assign(V, { f, q: 0, a: null }); V.z = ''; }
APP.action = (k, v) => { if (!APP.valid(k, v)) return console.error('comando', k, v); if (k !== 'f' && k !== 'z') return APP.more.action(k, v); if (k === 'f') { if (+v - 1 !== V.wait) V.wait = -1; show(+v - 1); } else V.z = v === '-' ? '' : v; };

/* ---------- testo della lezione: un elemento solo, che resta lo stesso quando la scheda si ridisegna ---------- */
const TX = document.createElement('div'); TX.className = 'kx-tx'; TX.tabIndex = 0;
/* segna i termini del glossario, ognuno solo la prima volta nel capitolo */
function glossed(s, used) { const e = esc(s), hit = []; GLOSS.forEach((g, i) => { if (used.has(i)) return; const m = new RegExp(`(?<![\\p{L}-])(?:${g[IT() ? 0 : 1]})(?![\\p{L}])`, 'iu').exec(e); if (m) hit.push([m.index, m[0].length, i]); });
  let o = '', p = 0; hit.sort((a, b) => a[0] - b[0] || b[1] - a[1]).forEach(([at, n, i]) => { if (at < p) return; used.add(i); o += e.slice(p, at) + `<span data-g="${i}" tabindex="0" role="button">${e.slice(at, at + n)}</span>`; p = at + n; }); return o + e.slice(p); }
function drawText() { if (!LESSONS.length || TX.dataset.l === lang) return; TX.dataset.l = lang; TX.setAttribute('aria-label', X('Testo della lezione', 'Lecture text')); V.at = '';
  TX.innerHTML = OALecture.list[0].ch.map((c, i) => { const used = new Set(); return `<h3 data-k="${i}.0.0">${i + 1}. ${esc(t(c.t))}</h3>` + c.s.map((s, j) => `<p>${OALecture.cut(t(s.x)).map((x, k) => `<span data-k="${i}.${j}.${k}">${glossed(x.trim(), used)}</span>`).join(' ')}</p>`).join(''); }).join(''); }
const smooth = d => d < TX.clientHeight * 1.5 && !matchMedia('(prefers-reduced-motion:reduce)').matches;   // i salti lunghi sono immediati
/* frasi che spiegano la domanda aperta (campo r di quiz.js) */
function whyOf(q) { return q.r.split(' ').flatMap(x => { const [c, s, f] = x.split('.'), all = [...TX.querySelectorAll(`span[data-k^="${c}.${s}."]`)]; if (f == null) return all; const [a, b] = f.split('-'); return all.slice(+a, +(b ?? a) + 1); }); }
/* accende la frase in corso, o quelle che spiegano la domanda aperta, e le tiene in vista, se il lettore non sta scorrendo da solo */
function follow() { if (!TX.isConnected || !LESSONS.length) return; const s = LS(), live = s.on && !s.end, ask = V.quiz && !s.play, i = ask ? qs(V.f)[V.q] : -1, why = ask ? whyOf(QUIZ[i]) : [], el = ask ? null : live ? TX.querySelector(`span[data-k="${s.c}.${s.s}.${s.f}"]`) || [...TX.querySelectorAll(`span[data-k^="${s.c}.${s.s}."]`)].pop() : null, old = TX.querySelector('.now');
  TX.querySelectorAll('.why').forEach(e => why.includes(e) || e.classList.remove('why')); why.forEach(e => e.classList.add('why'));
  if (el !== old && (el || !live || ask)) { if (old) old.classList.remove('now'); if (el) el.classList.add('now'); }
  const to = el || why[0] || (live ? null : TX.querySelector(`h3[data-k="${V.f}.0.0"]`)), at = (el ? el.dataset.k : ask ? 'q' + i : 'h' + V.f) + '|' + TX.clientHeight; $('kxBack').hidden = !(V.free && (el || ask));
  if (to && !V.free && at !== V.at) { const H = TX.clientHeight, y = Math.max(0, to.offsetTop - (el ? Math.max(8, Math.min(H * .3, H - to.offsetHeight - 24)) : 8)); TX.scrollTo({ top: y, behavior: smooth(Math.abs(y - TX.scrollTop)) ? 'smooth' : 'auto' }); V.at = at; }
  const b = $('kxPlay'); b.textContent = s.on && s.play ? '⏸ ' + X('Pausa', 'Pause') : s.on && !s.end ? '▶ ' + X('Riprendi', 'Resume') : '▶ ' + X('Ascolta', 'Listen'); b.classList.toggle('pri', !(s.on && s.play)); }
function free() { if (!V.free && (LS().on || V.quiz)) { V.free = true; follow(); } }
function gloss(i) { V.g = i; const g = $('kxG'); g.hidden = i < 0; if (i >= 0) { g.innerHTML = `<div><b>${esc(t(GLOSS[i][2]))}</b><button aria-label="${X('Chiudi', 'Close')}">✕</button></div>${esc(t(GLOSS[i][3]))}`; g.querySelector('button').onclick = () => gloss(-1); } }
TX.addEventListener('wheel', free, { passive: true }); TX.addEventListener('touchmove', free, { passive: true }); TX.addEventListener('pointerdown', e => { if (e.target === TX) free(); });
TX.addEventListener('click', e => { const g = e.target.closest('[data-g]'), k = e.target.closest('[data-k]'); if (g) return gloss(+g.dataset.g); if (!k || String(getSelection()).trim()) return; const [c, s, f] = k.dataset.k.split('.').map(Number); play(c, s, f); });
TX.addEventListener('keydown', e => { const g = e.target.closest('[data-g]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.stopPropagation(); gloss(+g.dataset.g); } else if (/^(Page|Arrow(Up|Down)|Home|End)/.test(e.key)) free(); });

/* ---------- voce: la stessa della lezione completa ---------- */
function play(c, s = 0, f = 0) { Object.assign(V, { free: false, one: false, quiz: false, wait: -1, at: '' }); OALecture.goTo(0, c, s, true, f); }
/* le lezioni brevi del modulo (pagina iniziale, quiz, percorso) sono i capitoli della lezione completa */
startLesson = i => { const one = !!(window.OAGuide && OAGuide.running); if (tab !== 'see') go('see'); play(i); V.one = one; };
APP.lectureText = () => tab === 'see'; APP.lecturePaint = () => { if (tab !== 'see') return; if (V.quiz && LS().play) { V.quiz = V.res = V.free = false; return void setTimeout(render, 0); } follow(); };   // la voce che riparte chiude le domande
APP.chapterDone = c => { const d = store.get('lessons', []), id = LESSONS[c].id; if (!d.includes(id)) { d.push(id); store.set('lessons', d); } if (c === NF - 1 && stops() && tab === 'see') { V.quiz = true; setTimeout(render, 0); } };
/* a fine figura la lezione si ferma per le domande (si può togliere); chi le ha già fatte tutte giuste prosegue */
const stops = () => store.get('stop', true), waiting = () => V.wait === V.f && LS().on && !LS().play;
APP.chapterEnd = c => { if (V.wait === c || !V.one && (!stops() || figDone(c))) return false; if (tab !== 'see') go('see'); show(c); Object.assign(V, { wait: c, one: false, quiz: true, a: null }); const l = qs(c), r = right(); V.q = Math.max(0, l.findIndex(i => !r.includes(i))); setTimeout(render, 0); return true; };
/* pausa e ripresa: pulsante, o clic sulla figura (che mostra per un attimo che cosa è successo) */
function playPause(e) { const s = LS(); if (waiting()) V.quiz = false; if (s.on && !s.end) { OALecture.toggle(); render(); } else play(V.f);
  if (e) { const b = document.querySelector('.kx-fig').getBoundingClientRect(), d = document.createElement('div'); document.querySelectorAll('.kx-fl').forEach(x => x.remove()); d.className = 'kx-fl'; d.textContent = LS().play ? '▶' : '⏸'; d.style.left = b.left + b.width / 2 + 'px'; d.style.top = b.top + b.height / 2 + 'px'; document.body.append(d); setTimeout(() => d.remove(), 700); } }
function fig(f) { Object.assign(V, { free: false, at: '', wait: -1 }); if (LS().on) return OALecture.goTo(0, f, 0, LS().play); show(f); render(); }
function seen() { const s = store.get('seen', []); if (!s.includes(V.f)) { s.push(V.f); store.set('seen', s); } Care.best('see', Math.round(s.length / NF * 100)); }
function quizHtml() { const l = qs(V.f), r = right(), i = l[V.q], q = QUIZ[i];
  const w = waiting(), last = V.q === l.length - 1;
  return `<div class="card kx-q ${w ? 'kx-wait' : ''}"><div class="row" style="justify-content:space-between"><b>${X('Domande sulla figura', 'Questions on this picture')} ${V.f + 1}</b><span><span class="pill">${V.q + 1}/${l.length} · ${l.filter(x => r.includes(x)).length} ✓</span> ${w ? '' : `<button id="kxQx" style="padding:0 8px" aria-label="${X('Chiudi le domande', 'Close the questions')}">✕</button>`}</span></div><h3 style="margin:10px 0 6px">${t(q.q)}</h3>
    ${q.o.map((o, j) => `<button class="opt ${V.a == null ? '' : j === q.c ? 'good' : j === V.a ? 'bad' : ''}" data-ko="${j}">${t(o)}</button>`).join('')}
    ${V.a != null ? `<div class="fb" role="status"><b>${V.a === q.c ? X('Giusto.', 'Right.') : X('Non è così.', 'Not quite.')}</b> ${t(q.f)}</div>` : ''}
    <div class="row" style="margin-top:8px"><button data-kq="-1" ${V.q ? '' : 'disabled'}>← ${X('Prima', 'Back')}</button>${w && last ? `<button class="${V.a != null ? 'pri' : ''}" data-kl>▶ ${X('Continua la lezione', 'Continue the lecture')}</button>` : V.q < l.length - 1 ? `<button class="${V.a != null ? 'pri' : ''}" data-kq="1">${X('Altra domanda', 'Next question')} →</button>` : V.f < NF - 1 ? `<button class="${V.a != null ? 'pri' : ''}" data-kf="${V.f + 1}">${X('Figura', 'Picture')} ${V.f + 2} →</button>` : `<button class="${V.a != null ? 'pri' : ''}" data-kt="cases">${X('Ora i casi', 'Now the cases')} →</button>`}
    ${w && !last ? `<button data-kl>${X('Salta le domande', 'Skip the questions')} ▶</button>` : ''}</div></div>`; }
APP.views.see = {
  html() { seen(); if (TX.isConnected) V.y = TX.scrollTop; const l = qs(V.f), r = right(); return `<div class="wrap kx-w"><div class="kx-2"><div class="kx-l"><div class="kx-h"><h2>${esc(figTitle(V.f))}</h2><button class="pri" id="kxPlay"></button></div>${KF.svg(V.f, V.z, figTitle(V.f))}</div>
    <div class="kx-r">${V.quiz ? quizHtml() : ''}<div class="card kx-p">${V.quiz ? '' : `<div class="kx-ph"><b>📄 ${X('Testo della lezione', 'Lecture text')}</b><button id="kxQ">✏️ ${X('Domande', 'Questions')} ${l.filter(x => r.includes(x)).length}/${l.length}</button></div>`}<button class="kx-b pri" id="kxBack" hidden>↕ ${V.quiz ? X('Torna alla spiegazione', 'Back to the explanation') : X('Torna alla frase in corso', 'Back to the current sentence')}</button><i id="kxTx"></i>
    <label class="small muted kx-pf"><input type="checkbox" id="kxStop" ${stops() ? 'checked' : ''}>${X('Fermati a fine figura per le domande', 'Stop at the end of each picture for the questions')}</label><div class="kx-g" id="kxG" role="status" hidden></div></div></div></div></div>`; },
  bind() { drawText(); $('kxTx').replaceWith(TX); TX.scrollTop = V.y; V.at = ''; TX.querySelectorAll('h3').forEach((h, i) => h.classList.toggle('ok', figDone(i))); gloss(V.g); follow();   // ridisegnare ferma lo scorrimento in corso: va ripreso
   
    $('kxStop').onchange = e => { store.set('stop', e.target.checked); }; $('kxBack').onclick = () => { V.free = false; V.at = ''; follow(); };
    Care.each('#kxQ', b => b.onclick = () => { V.res = LS().on && LS().play; if (V.res) OALecture.toggle(); Object.assign(V, { quiz: true, free: false, a: null }); render(); }); Care.each('#kxQx', b => b.onclick = () => { const go = V.res; Object.assign(V, { quiz: false, res: false, free: false }); if (go) OALecture.toggle(); render(); }); Care.each('[data-kl]', b => b.onclick = () => { V.quiz = V.free = false; OALecture.toggle(); render(); });
    Care.each('[data-kf]', b => b.onclick = () => fig(+b.dataset.kf)); Care.each('[data-kq]', b => b.onclick = () => { V.q += +b.dataset.kq; V.a = null; V.free = false; render(); }); Care.each('[data-kt]', b => b.onclick = () => go(b.dataset.kt));
    Care.each('[data-ko]', b => b.onclick = () => { if (V.a != null) return; V.a = +b.dataset.ko; const i = qs(V.f)[V.q]; if (V.a === QUIZ[i].c) { const r = right(); if (!r.includes(i)) { r.push(i); store.set('right', r); } } render(); });
    $('kxPlay').onclick = () => playPause(); document.querySelector('.kx-fig').onclick = playPause;
    if (LS().on) setTimeout(OALecture.paint, 0); }
};
APP.leave = () => { V.z = ''; V.g = -1; if (window.OALecture && LS().on) setTimeout(OALecture.paint, 0); };
startApp();
/* il testo delle lezioni arriva con la lezione completa, caricata in fondo alla pagina */
addEventListener('DOMContentLoaded', () => { OALecture.list[0].ch.forEach((c, i) => LESSONS.push({ id: 'k' + (i + 1), t: c.t, steps: c.s.map(s => ({ do: s.c, s: s.x })) })); render(); });

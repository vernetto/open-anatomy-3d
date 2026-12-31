/* Scheda delle 18 figure: figura con la zona accesa, spiegazione da ascoltare o leggere, domande della figura. */
'use strict';
const X = Care.X, NF = KF.n, V = { f: 0, z: '', q: 0, a: null, text: false, wait: -1 };   // wait: figura per cui la lezione completa è ferma sulle domande
{ const css = document.createElement('style'); css.textContent = `.kx-n{display:grid;grid-template-columns:repeat(18,minmax(0,1fr));gap:4px;margin:0 0 10px}.kx-n button{padding:5px 0;font-weight:700}.kx-n button.ok{border-color:var(--ok);color:var(--ok)}.kx-n button.on{color:#19100e}
.kx-w{max-width:1500px}.kx-2{display:grid;grid-template-columns:minmax(0,1fr) 350px;gap:14px;align-items:start}.kx-h{display:flex;gap:10px;align-items:center;margin:0 0 8px}.kx-h h2{flex:1;margin:0;font-size:1.35rem}
.kx-fig{background:#fff;max-height:calc(100vh - 225px)}html.oa-lec .kx-fig{max-height:calc(100vh - 190px - var(--oa-lec,0px))}.kx-z{animation:kxz 1.3s ease-in-out 2}@keyframes kxz{50%{stroke-width:14}}
.kx-flow{stroke-dasharray:3 34;stroke-linecap:round;animation:kxf 1.1s linear infinite}@keyframes kxf{to{stroke-dashoffset:-37}}@media (prefers-reduced-motion:reduce){.kx-flow,.kx-z{animation:none}}
.kx-wait{border-color:var(--acc2);box-shadow:0 0 0 2px var(--acc2)}.kx-2 .opt{padding:8px 11px;margin:5px 0}.kx-tx p{margin:0 0 8px}.kx-tx{margin-top:12px;max-width:80ch}html.oa-lec .kx-tx{display:none}@media (max-width:900px){.kx-2{grid-template-columns:1fr}.kx-n{grid-template-columns:repeat(9,1fr)}}`; document.head.append(css); }
const qs = f => QUIZ.map((q, i) => i).filter(i => QUIZ[i].l === f), right = () => store.get('right', []), figDone = f => { const r = right(); return qs(f).every(i => r.includes(i)); };
const chapter = f => OALecture.list[0].ch[f], figTitle = f => LESSONS[f] ? t(LESSONS[f].t) : '';
APP.valid = (k, v) => k === 'f' ? +v >= 1 && +v <= NF : k === 'z' ? v === '-' || Object.values(FIGZ).some(z => v in z) : false;
const FIGZ = Array.from({ length: NF }, (_, i) => KF.zones(i));
function show(f) { if (f !== V.f) Object.assign(V, { f, q: 0, a: null }); V.z = ''; }
APP.action = (k, v) => { if (!APP.valid(k, v)) return console.error('comando', k, v); if (k === 'f') { if (+v - 1 !== V.wait) V.wait = -1; show(+v - 1); } else V.z = v === '-' ? '' : v; };
/* a fine figura la lezione completa si ferma per le domande (si può togliere); chi le ha già fatte tutte giuste prosegue */
const stops = () => store.get('stop', true), waiting = () => V.wait === V.f && OALecture.state.on && !OALecture.state.play;
APP.chapterEnd = c => { if (!stops() || V.wait === c || figDone(c)) return false; show(c); V.wait = c; const l = qs(c), r = right(); V.q = Math.max(0, l.findIndex(i => !r.includes(i))); V.a = null; setTimeout(render, 0); return true; };
function seen() { const s = store.get('seen', []); if (!s.includes(V.f)) { s.push(V.f); store.set('seen', s); } Care.best('see', Math.round(s.length / NF * 100)); }
function quizHtml() { const l = qs(V.f), r = right(), i = l[V.q], q = QUIZ[i];
  const w = waiting(), last = V.q === l.length - 1;
  return `<div class="card ${w ? 'kx-wait' : ''}"><div class="row" style="justify-content:space-between"><b>${X('Domande sulla figura', 'Questions on this picture')}</b><span class="pill">${V.q + 1}/${l.length} · ${l.filter(x => r.includes(x)).length} ✓</span></div><h3 style="margin:10px 0 6px">${t(q.q)}</h3>
    ${q.o.map((o, j) => `<button class="opt ${V.a == null ? '' : j === q.c ? 'good' : j === V.a ? 'bad' : ''}" data-ko="${j}">${t(o)}</button>`).join('')}
    ${V.a != null ? `<div class="fb" role="status"><b>${V.a === q.c ? X('Giusto.', 'Right.') : X('Non è così.', 'Not quite.')}</b> ${t(q.f)}</div>` : ''}
    <div class="row" style="margin-top:8px"><button data-kq="-1" ${V.q ? '' : 'disabled'}>← ${X('Prima', 'Back')}</button>${w && last ? `<button class="${V.a != null ? 'pri' : ''}" data-kl>▶ ${X('Continua la lezione', 'Continue the lecture')}</button>` : V.q < l.length - 1 ? `<button class="${V.a != null ? 'pri' : ''}" data-kq="1">${X('Altra domanda', 'Next question')} →</button>` : V.f < NF - 1 ? `<button class="${V.a != null ? 'pri' : ''}" data-kf="${V.f + 1}">${X('Figura', 'Picture')} ${V.f + 2} →</button>` : `<button class="${V.a != null ? 'pri' : ''}" data-kt="cases">${X('Ora i casi', 'Now the cases')} →</button>`}</div>
    ${w && !last ? `<button data-kl style="margin-top:8px">${X('Salta le domande e continua', 'Skip the questions and continue')} ▶</button>` : ''}
    <label class="small muted" style="display:flex;gap:7px;margin-top:10px;cursor:pointer"><input type="checkbox" id="kxStop" ${stops() ? 'checked' : ''}>${X('Nella lezione completa, fermati qui a fine figura', 'In the full lecture, stop here at the end of each picture')}</label></div>`; }
APP.views.see = {
  html() { seen(); return `<div class="wrap kx-w"><div class="kx-n">${Array.from({ length: NF }, (_, f) => `<button class="${f === V.f ? 'on' : ''} ${figDone(f) ? 'ok' : ''}" data-kf="${f}" title="${esc(figTitle(f))}" aria-label="${X('Figura', 'Picture')} ${f + 1}: ${esc(figTitle(f))}">${f + 1}</button>`).join('')}</div>
    <div class="kx-2"><div><div class="kx-h"><h2>${esc(figTitle(V.f))}</h2><button class="pri" id="kxPlay">▶ ${X('Ascolta', 'Listen')}</button><button id="kxText" aria-expanded="${V.text}">📄 ${X('Testo', 'Text')}</button></div>${KF.svg(V.f, V.z, figTitle(V.f))}
    ${V.text && LESSONS[V.f] ? `<div class="card kx-tx">${chapter(V.f).s.map(s => `<p>${esc(t(s.x))}</p>`).join('')}</div>` : ''}</div>${quizHtml()}</div></div>`; },
  bind() { $('kxStop').onchange = e => { store.set('stop', e.target.checked); }; Care.each('[data-kl]', b => b.onclick = () => { OALecture.toggle(); render(); });
    Care.each('[data-kf]', b => b.onclick = () => { stopLesson(); show(+b.dataset.kf); render(); }); Care.each('[data-kq]', b => b.onclick = () => { V.q += +b.dataset.kq; V.a = null; render(); }); Care.each('[data-kt]', b => b.onclick = () => go(b.dataset.kt));
    Care.each('[data-ko]', b => b.onclick = () => { if (V.a != null) return; V.a = +b.dataset.ko; const i = qs(V.f)[V.q]; if (V.a === QUIZ[i].c) { const r = right(); if (!r.includes(i)) { r.push(i); store.set('right', r); } } render(); });
    $('kxPlay').onclick = () => startLesson(V.f); $('kxText').onclick = () => { V.text = !V.text; render(); }; }
};
APP.leave = () => { V.z = ''; };
startApp();
/* il testo delle lezioni arriva con la lezione completa, caricata in fondo alla pagina */
addEventListener('DOMContentLoaded', () => { OALecture.list[0].ch.forEach((c, i) => LESSONS.push({ id: 'k' + (i + 1), t: c.t, steps: c.s.map(s => ({ do: s.c, s: s.x })) })); render(); });

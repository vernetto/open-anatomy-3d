/* Pagina: inizio, film, prove, tabella, lingua e voce. */
'use strict';
let view = 'film';
const TABN = { film: ['🎬 Film', '🎬 Film'], tests: ['✍ Prove', '✍ Tests'], table: ['▦ Tabella', '▦ Table'] };
const FOOT = ['Ossa: BodyParts3D, © The Database Center for Life Science, CC BY-SA 2.1 JP. Nervi, vasi, organi, denti e ossicini: Z-Anatomy, CC BY-SA 4.0, adattati a questo cranio; i percorsi segnati come schematici sono disegnati da noi. Alcuni canali sottili, ciechi nel modello di partenza, sono stati riaperti. Stessa licenza. Strumento didattico.',
  'Bones: BodyParts3D, © The Database Center for Life Science, CC BY-SA 2.1 JP. Nerves, vessels, organs, teeth and ossicles: Z-Anatomy, CC BY-SA 4.0, fitted to this skull; paths marked as schematic were drawn by us. Some thin canals, blind in the source model, were reopened. Same licence. A teaching tool.'];
function go(k, keep) {
  if (k !== view && view === 'film' && P.on) pause(); view = k; history.replaceState(null, '', '#' + k); $('film').hidden = k !== 'film'; $('view').hidden = k === 'film'; $('main').classList.toggle('scroll', k !== 'film'); $('main').scrollTop = 0; tabs();
  if (k === 'film') { if (FS_READY()) { SK.attach($('stage')); FS.shift = shiftOf(); jump(P.i, 600); if (!P.on) caption(BE[P.i].ph[0].show); } } else render();
}
const FS_READY = () => window.FS && FS.ready;
const shiftOf = () => innerWidth > 900 ? 48 : -20;
function render(keep) { const m = $('main'), y = m.scrollTop; if (view === 'tests') { $('view').innerHTML = testsView(); bindTests(); $('view').style.height = Z.on && Z.L[Z.i].vis && innerWidth > 900 ? '100%' : ''; } else if (view === 'table') { $('view').innerHTML = tableView(); bindTable(); } m.scrollTop = keep ? y : 0; }
function tabs() { $('tabs').innerHTML = Object.entries(TABN).map(([k, n]) => `<button data-t="${k}" class="${k === view ? 'on' : ''}">${t(n)}</button>`).join(''); $('tabs').onclick = e => { const b = e.target.closest('[data-t]'); if (b) go(b.dataset.t); }; }
function home(msg) {
  const s = savedAt(), m = Math.round(BE.total / rate / 60);
  $('homeb').innerHTML = `<h2>${t(['Il film dei fori', 'The film of the skull openings'])}</h2><p>${t([`Ventitré porte nell'osso del cranio, e per ognuna i nervi e i vasi che la attraversano: la voce racconta, il modello 3D mostra. Dura circa ${m} minuti, in sei capitoli con un ripasso alla fine di ognuno.`, `Twenty-three gates in the bone of the skull, and for each one the nerves and vessels that go through it: the voice tells, the 3D model shows. It lasts about ${m} minutes, in six chapters, each ending with a recap.`])}</p>
   <div class="row">${msg ? `<b>${msg}</b>` : `${s > 3 ? `<button class="pri big" id="hRes">▶ ${t(['Riprendi', 'Resume'])}: ${esc(sceneName(BE[s].sc))}</button><button class="big" id="hNew">${t(['Dall\'inizio', 'From the start'])}</button>` : `<button class="pri big" id="hNew">▶ ${t(['Guarda il film', 'Play the film'])}</button>`}<button class="big" id="hIdx">${t(['Capitoli', 'Chapters'])}</button>`}</div>
   <p class="small" style="margin-top:14px">${t(['Puoi fermare il film quando vuoi e girare il cranio con le dita o con il mouse. Vuoi studiare ossa e suture?', 'You can stop the film at any time and turn the skull with your fingers or the mouse. Want to study bones and sutures?'])} <a href="../cranium/?lang=${lang}">${t(['Dentro il cranio', 'Inside the skull'])}</a></p><div class="crd">${t(FOOT)}</div>`;
  if (msg) return; const st = i => { $('home').hidden = true; seek(i, true); if (!pickVoice() && voiceOn) toast(t(['Nessuna voce installata: i sottotitoli scorrono a tempo.', 'No voice installed: subtitles run on a timer.']), 4500); }; if ($('hRes')) $('hRes').onclick = () => st(s); $('hNew').onclick = () => { st(0); }; $('hIdx').onclick = () => { $('home').hidden = true; side('idx'); if (innerWidth < 901) $('side').scrollIntoView({ behavior: 'smooth' }); };
}
function chrome_() {
  document.documentElement.lang = lang; $('ttl').innerHTML = `<a href="../" title="Open Nursing 3D" style="text-decoration:none">🎬</a> ${t(['Il film dei fori', 'The film of the skull openings'])}`; document.title = t(['Il film dei fori – fori e fessure del cranio in 3D', 'The film of the skull openings – foramina and fissures in 3D']);
  $('bVoice').textContent = (voiceOn ? '🔊 ' : '🔇 ') + t(['Voce', 'Voice']); $('bVoice').onclick = () => { voiceOn = !voiceOn; store.set('voice', voiceOn); chrome_(); if (P.on) phrase(); }; $('bLang').textContent = lang === 'it' ? 'EN' : 'IT'; $('bLang').onclick = () => { const w = P.on, p = [BE[P.i].sc.k, BE[P.i].bi], h = $('home').hidden; halt(); P.on = false; lang = lang === 'it' ? 'en' : 'it'; try { localStorage.setItem('foramina-lang', lang); } catch (e) {} buildScript(); boot(); const s = SCN.find(x => x.k === p[0]); P.i = s.i0 + p[1]; if (FS_READY()) { if (view === 'film') { h ? seek(P.i, w) : ui(); } else render(); } };
  $('bSet').hidden = true;
  const A = [['bPrev', ['Scena precedente', 'Previous scene']], ['bNext', ['Scena seguente', 'Next scene']], ['bBack', ['Frase indietro', 'Back one step']], ['bFwd', ['Frase avanti', 'Forward one step']], ['bFull', ['Schermo intero', 'Full screen']]]; for (const [i, n] of A) { $(i).title = t(n); $(i).setAttribute('aria-label', t(n)); }
  $('sCard').textContent = t(['Scheda', 'Card']); $('sIdx').textContent = t(['Capitoli', 'Chapters']); $('free').textContent = '▶ ' + t(['Riprendi il film', 'Resume the film']);
  $('endb').innerHTML = `<h2>${t(['Fine', 'The end'])}</h2><p>${t(['Ora tocca a te: chiudi le porte una alla volta con le prove, oppure copri le colonne della tabella.', 'Now it is your turn: master the gates one by one with the tests, or cover the columns of the table.'])}</p><div class="row"><button class="pri big" id="toTest">✍ ${t(['Vai alle prove', 'Go to the tests'])}</button><button class="big" id="again">↻ ${t(['Rivedi dall\'inizio', 'Watch again'])}</button></div>`;
}

function boot() { chrome_(); tabs(); drawIndex(); bindPlayer1(); home(FS_READY() ? '' : t(['Carico il cranio…', 'Loading the skull…'])); }
let bound = false; function bindPlayer1() { if (!bound) { bindPlayer(); bound = true; } else { $('again').onclick = () => seek(0, true); $('toTest').onclick = () => go('tests'); } }
async function start() {
  try { await FS.load(); } catch (e) { console.error(e); home(t(['Il modello 3D non si è caricato. Controlla la rete e ricarica la pagina.', 'The 3D model did not load. Check the network and reload the page.'])); return; }
  SK.onpick = k => { if (view === 'tests') onTap(k); }; SK.attach($('stage')); FS.shift = shiftOf(); SK.scene && $('stage').querySelector('canvas').setAttribute('tabindex', '0');
  const cv = $('stage').querySelector('canvas'); let dn = null; cv.addEventListener('pointerdown', e => { dn = [e.clientX, e.clientY]; }); cv.addEventListener('pointermove', e => { if (dn && Math.hypot(e.clientX - dn[0], e.clientY - dn[1]) > 6) { dn = null; grab(); } }); addEventListener('pointerup', () => { dn = null; }); cv.addEventListener('wheel', () => grab(), { passive: true });
  addEventListener('resize', () => { FS.shift = view === 'film' ? shiftOf() : 0; SK.kick(); });
  P.i = savedAt(); jump(P.i, 0); home(); const link = () => { const [h, k] = location.hash.slice(1).split('='); if (TABN[h] && h !== 'film') { $('home').hidden = true; go(h); } else if (h === 'film' && k && SCN.some(s => s.k === k)) { $('home').hidden = true; if (view !== 'film') go('film'); seek(SCN.find(s => s.k === k).i0, false); } }; link(); addEventListener('hashchange', link);
  window.READY = true;
}
window.FS_WAIT = () => window.FS && window.SK; buildScript(); boot();
if (FS_WAIT()) start(); else addEventListener('fs-module', () => start(), { once: true }); setTimeout(() => { if (!FS_WAIT()) home(t(['Il motore 3D non si è caricato. Controlla la rete e ricarica la pagina.', 'The 3D engine did not load. Check the network and reload the page.'])); }, 15000);

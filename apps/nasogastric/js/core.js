/* Sondino nasogastrico – lingua, aiuti, progressi. Testi sempre in coppia L(italiano, inglese). */
window.NG = window.NG || {};
(function () {
  const q = new URLSearchParams(location.search).get('lang');
  let saved = null; try { saved = localStorage.getItem('ng-lang'); } catch (e) {}
  NG.lang = q === 'it' || q === 'en' ? q : saved || ((navigator.language || 'it').toLowerCase().startsWith('it') ? 'it' : 'en');
  document.documentElement.lang = NG.lang;
  NG.L = (it, en) => ({ it, en });
  NG.t = x => x == null ? '' : typeof x === 'object' ? x[NG.lang] : String(x);
  NG.$ = (s, r = document) => r.querySelector(s);
  NG.$$ = (s, r = document) => [...r.querySelectorAll(s)];
  NG.clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  NG.shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  NG.num = (x, d = 1) => { const s = Number(x).toFixed(d); return NG.lang === 'it' ? s.replace('.', ',') : s; };
  NG.calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* progressi, solo in questo browser: learn = passi visti, ex = miglior risultato %, sim = miglior punteggio per paziente */
  let P = {}; try { P = JSON.parse(localStorage.getItem('ng-prog')) || {}; } catch (e) {}
  NG.prog = Object.assign({ learn: [], ex: {}, sim: {} }, P);
  NG.save = () => { try { localStorage.setItem('ng-prog', JSON.stringify(NG.prog)); } catch (e) {} };
  NG.best = (kind, id, v) => { NG.prog[kind][id] = Math.max(NG.prog[kind][id] || 0, Math.round(v)); NG.save(); };
  /* voce del browser */
  NG.speak = (html, end) => {
    const S = window.speechSynthesis; if (!S) return false; S.cancel();
    const d = document.createElement('div'); d.innerHTML = html;
    const u = new SpeechSynthesisUtterance(d.textContent.replace(/≤/g, NG.lang === 'it' ? ' minore o uguale a ' : ' at or below ').replace(/>/g, NG.lang === 'it' ? ' maggiore di ' : ' above ').replace(/\bpH\b/g, NG.lang === 'it' ? 'pi acca' : 'p H').replace(/\bCh\b/g, 'Charrière'));
    u.lang = NG.lang === 'it' ? 'it-IT' : 'en-GB'; const v = S.getVoices().find(v => v.lang.replace('_', '-').startsWith(u.lang.slice(0, 2))); if (v) u.voice = v;
    u.onend = () => end && end(); u.onerror = () => end && end(); S.speak(u); return true;
  };
  NG.hush = () => window.speechSynthesis && speechSynthesis.cancel();
})();

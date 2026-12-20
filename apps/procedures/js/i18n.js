/* Lingua: italiano o inglese. I contenuti stanno in coppie {it, en} (js/data.js); qui la scelta e le stringhe brevi
   dell'interfaccia. ?lang=it|en forza la lingua; la scelta si salva nel browser. */
window.VAP = window.VAP || {};
(function () {
  const q = new URLSearchParams(location.search).get('lang');
  let saved = null; try { saved = localStorage.getItem('vap-lang'); } catch (e) {}
  VAP.lang = (q === 'it' || q === 'en') ? q : saved || ((navigator.language || 'it').toLowerCase().startsWith('it') ? 'it' : 'en');
  VAP.L = (it, en) => ({ it, en });
  VAP.t = x => (x && typeof x === 'object' && ('it' in x || 'en' in x)) ? (x[VAP.lang] ?? x.it) : x;
  VAP.setLang = l => { VAP.lang = l; try { localStorage.setItem('vap-lang', l); } catch (e) {} document.documentElement.lang = l; };
  document.documentElement.lang = VAP.lang;
})();

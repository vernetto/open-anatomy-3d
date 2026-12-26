/* Come il percorso guidato parla con ogni modulo: lingua, avvio e fine delle lezioni, comandi, casi, quiz.
   Le variabili dei moduli a schede (LESSONS, store, go…) sono globali lessicali degli script classici: si leggono per nome. */
window.OAG_ADAPTERS = (() => {
  'use strict';
  const ls = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const js = (k, d) => { try { return JSON.parse(ls(k)) ?? d; } catch (e) { return d; } };
  const q = s => document.querySelector(s), html = () => document.documentElement.lang;
  const loc = x => Array.isArray(x) ? x[window.OAGuide && OAGuide.lang === 'en' ? 1 : 0] : x;
  /* aspetta che il modulo (3D) sia pronto, poi esegue */
  const when = (ok, f, n = 60) => { let r; try { r = ok(); } catch (e) {} if (r) f(); else if (n) setTimeout(() => when(ok, f, n - 1), 500); };
  const titles = () => (window.OAG_DATA && OAG_DATA.titles) || {};
  const title = id => titles()[id];

  /* moduli con kit.js (e Lesioni da pressione, che ha la stessa ossatura) */
  const les = id => LESSONS.find(l => l.id === id), cas = id => CASES.findIndex(c => c.id === id);
  const kit = {
    lang: () => lang, title: id => les(id).t, play: id => startLesson(LESSONS.findIndex(l => l.id === id)),
    done: id => store.get('lessons', []).includes(id),
    caseTitle: id => CASES[cas(id)].t, caseDone: id => store.get('cases', {})[id] != null,
    openCase(id) { if (L.on) stopLesson(); cs = { i: cas(id), s: 0, a: null, score: 0 }; go('cases'); },
    cmd(c) { if (L.on) stopLesson(); if (typeof doActions === 'function') doActions(c); },
    actDone: id => id.startsWith('store:') ? store.get(id.split(':')[1], 0) >= +id.split(':')[2] : false,
    quiz: () => QUIZ,
    homeSlot() { const w = q('#main .wrap h2') && tab === 'home' && [...document.querySelectorAll('#main .wrap')].find(x => x.querySelector('h2') && x.querySelector('[data-les]')); return w && w.querySelector('p.muted'); }
  };
  /* modelli 3D con un oggetto globale */
  const model = (key, obj, lk) => ({
    lang: html, title, play: id => when(() => window[obj], () => window[obj].lezione(id)), done: id => js(key + lk, []).includes(id),
    cmd: c => when(() => window[obj], () => window[obj].comando(loc(c)))
  });
  const lab = pre => ({
    lang: html, title,
    play: id => when(() => q('[data-t=lez]'), () => { q('[data-t=lez]').click(); setTimeout(() => q(`[data-l="${Object.keys(titles()).indexOf(id)}"]`).click(), 60); }),
    done: id => !!ls(pre + '.fatta.' + id),
    cmd(c) { c = loc(c); if (c[0] === '#') { q(c.slice(1)).click(); return; } const i = q('#ci'); i.value = c; i.form ? i.form.requestSubmit() : i.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); }
  });
  /* Scheletro e Corpo: «parlami di…». L'id «lezione:3-9» suona solo i capitoli dal 4° al 10°, poi ferma la voce. */
  const atlas = obj => { const over = {}; let cur = null;
    const sect = id => { const m = /^(.+):(\d+)-(\d+)$/.exec(id); return m ? { k: m[1], a: +m[2], b: +m[3] } : { k: id }; };
    const end = () => { const s = q('#lsSub'), a = q('#lsAgain'); return s && a && s.contains(a) && a.getClientRects().length; };
    setInterval(() => { if (!cur) return; const on = [...document.querySelectorAll('#lsDots button')].findIndex(b => b.classList.contains('on'));
      if (end() || (cur.b != null && on > cur.b)) { over[cur.id] = 1; if (!end()) window[obj].comando('basta'); cur = null; } }, 400);
    return { lang: html, title, cmd: c => when(() => window[obj], () => window[obj].comando(loc(c))),
      play: id => { const s = sect(id); over[id] = 0; cur = null; when(() => window[obj], () => { window[obj].comando(OAG_DATA.play[s.k]);
        when(() => q('#lsDots button') && !end(), () => setTimeout(() => { if (s.a) { const d = document.querySelectorAll('#lsDots button')[s.a]; d && d.click(); } setTimeout(() => { cur = { ...s, id }; }, 600); }, 400)); }); }, done: id => !!over[id] }; };
  const page = { lang: html, title, cmd: c => { const e = q(loc(c)); if (e) e.click(); } };
  return {
    none: page, page, kit, knee: model('gin_', 'ginocchio', 'fatte'), foot: model('foot_', 'piede', 'fatte'), heart: lab('cuore'), lung: lab('polmone'),
    skeleton: atlas('Scheletro'), body: atlas('Corpo'),
    shoulder: { lang: html, title: id => LESSONS.find(l => l.id === id).t, play: id => when(() => window.spallaAnca, () => spallaAnca.lezione(id)), done: id => js('shoulderhip-lessons', []).includes(id),
      cmd: c => when(() => window.spallaAnca, () => spallaAnca.esegui(c)), quiz: () => QUIZ,
      caseTitle: id => CASES[cas(id)].t, caseDone: id => js('shoulderhip-cases', {})[id] != null,
      openCase: id => when(() => window.spallaAnca && spallaAnca.caso, () => spallaAnca.caso(id)) },
    catheter: { lang: () => VCT.lang, title, cmd: c => when(() => window.cateterismo, () => cateterismo.esegui(c)), quiz: () => cateterismo.quiz,
      actDone: id => cateterismo.provato(+id.split(':')[1]), caseTitle: id => cateterismo.titolo(id), caseDone: id => cateterismo.fatto(id), openCase: id => cateterismo.esegui('case ' + id) },
    patient: { lang: html, title, actDone: id => { const [, min, ids = ''] = id.split(':'), l = ids ? ids.split(',') : null; return js('pm-hist', []).some(x => x.sc >= +min && (l ? l.includes(x.id) : x.d === 'real')); },
      cmd: c => { const [, d, ids] = c.split('|'); window.pmTurn && pmTurn(d, ids ? ids.split(',') : []); } }
  };
})();

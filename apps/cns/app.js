/* Lingua, nomi delle schede e testo di apertura. Le viste sono in views.js. */
const urlLang = new URLSearchParams(location.search).get('lang');
if (urlLang === 'it' || urlLang === 'en') try { localStorage.setItem('cns-lang', urlLang); } catch (e) {}
let lang = localStorage.getItem('cns-lang') || ((navigator.language || 'it').toLowerCase().startsWith('it') ? 'it' : 'en');
/* L'ordine delle risposte dei casi: spostato in modo fisso, cosi' la giusta non sta quasi sempre in cima */
{ let n = 0; CASES.forEach(c => c.steps.forEach(s => { const r = (n++ * 2 + 1) % 3, good = s.o[s.c]; s.o = s.o.slice(r).concat(s.o.slice(0, r)); s.c = s.o.indexOf(good); })); }
const APP = {
  key: 'cns', icon: '🧠', title: ['Il sistema nervoso centrale', 'The central nervous system'],
  tabs: { atlas: ['Atlante', 'Atlas'], areas: ['Quale area lavora', 'Which area works'], tracts: ['Le vie', 'Pathways'], csf: ['Liquor', 'CSF'], clinic: ['Danno qui', 'Damage here'], exam: ['Prova pratica', 'Practical exam'] },
  order: ['atlas', 'areas', 'tracts', 'csf', 'clinic', 'exam'],
  intro: ['Encefalo, tronco, cervelletto e midollo su fotografie di preparati umani veri. Tocca un puntino per sapere come si chiama la struttura, che cosa fa e che cosa succede se si danneggia. Poi nascondi i nomi e mettiti alla prova.',
    'Brain, brainstem, cerebellum and cord on photographs of real human specimens. Tap a dot to learn what a structure is called, what it does and what happens if it is damaged. Then hide the names and test yourself.'],
  cards: [['atlas', [`${PHOTOS.length} immagini, ${Object.keys(STR).length} strutture`, `${PHOTOS.length} images, ${Object.keys(STR).length} structures`]], ['areas', ['Parlo, muovo la mano, sto in equilibrio: che cosa si accende', 'I speak, move my hand, balance: what switches on']], ['tracts', ['Dal recettore alla corteccia, e l\'effetto di una lesione', 'From receptor to cortex, and the effect of a lesion']], ['csf', ['Il giro del liquor, e che cosa succede se si blocca', 'The CSF route, and what happens if it is blocked']], ['clinic', ['Ictus, emorragie, pressione, midollo, scala di Glasgow', 'Stroke, bleeding, pressure, cord, Glasgow scale']], ['exam', ['Che cos\'è, trovala, abbina, esame a tempo', 'What is it, find it, match, timed exam']]],
  foot: ['Materiale di studio. Non sostituisce linee guida, protocolli locali o il parere di un medico. Le immagini mostrano persone vere: guardiamole con rispetto.', 'Study material. It does not replace guidelines, local protocols or medical advice. The images show real people: let us look at them with respect.'],
  views: {}, action(k, v) { ACT(k, v); }, leave(k) { LEAVE(k); }
};

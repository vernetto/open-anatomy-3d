/* ============================================================
   Rene e liquidi — vista «Quadro generale»
   Due disegni: 1. che cosa entra e che cosa esce (il rene come scatola chiusa);
                2. i quattro blocchi (filtra, riprende, aggiunge, regola), seguendo una sostanza alla volta.
   Acqua e sodio vengono dal modello (R, in index.html); le altre sono quantità tipiche di un adulto sano:
   OpenStax, Anatomy and Physiology 2e, tabella 25.6, letta il 30/12/2026.
   Usa L, S, R, fmt, view, setView, lesson di index.html.
   ============================================================ */
'use strict';

const OV = { on: false, sc: 1, sub: 'h2o', sel: null, hl: null, key: '', dots: [], t: 0 };

const OV_SUBS = [
  { k: 'h2o', it: 'Acqua', en: 'Water', col: '#6fb6ff', unit: 'L',
    itT: 'Si filtrano circa 180 litri al giorno e se ne riprende il 99 %. La maggior parte torna subito nel sangue; l\'ultima parte la decide l\'ADH nel blocco 4. È l\'unica quantità che cambia molto da un\'ora all\'altra: prova a cambiare l\'acqua bevuta.',
    enT: 'About 180 litres a day are filtered and 99 % is taken back. Most returns to the blood at once; the last part is decided by ADH in block 4. It is the amount that changes most from hour to hour: try changing the water drunk.' },
  { k: 'na', it: 'Sodio', en: 'Sodium', col: '#f2c66d', unit: 'g',
    itT: 'Più del 99 % torna nel sangue, e l\'acqua lo segue. L\'aldosterone regola l\'ultima piccola parte: in condizioni stabili esce con le urine quasi quanto si mangia.',
    enT: 'More than 99 % returns to the blood, and water follows it. Aldosterone sets the last small part: in steady conditions almost as much leaves in the urine as is eaten.' },
  { k: 'k', it: 'Potassio', en: 'Potassium', col: '#b48cff', unit: 'g', v: { f: 28, b: 25, a: 1, c: 0 },
    itT: 'Prima viene ripreso quasi tutto, poi il tubulo ne aggiunge quanto serve: la dose del blocco 3 cambia con la dieta e con l\'aldosterone. Se il rene non funziona, il potassio sale nel sangue e può fermare il cuore.',
    enT: 'First nearly all of it is taken back, then the tubule adds as much as needed: the amount in block 3 changes with diet and aldosterone. If the kidney fails, potassium rises in the blood and can stop the heart.' },
  { k: 'glu', it: 'Glucosio', en: 'Glucose', col: '#5ec98b', unit: 'g', v: { f: 180, b: 180, a: 0, c: 0 },
    itT: 'Si filtra e si riprende tutto: nelle urine normali non c\'è. Se la glicemia è molto alta il tubulo non riesce a riprenderlo tutto: compare nelle urine e trascina acqua. Per questo chi ha il diabete scompensato urina molto e ha sete.',
    enT: 'It is filtered and all taken back: normal urine has none. If blood glucose is very high the tubule cannot take it all back: it appears in the urine and drags water along. That is why people with uncontrolled diabetes pass a lot of urine and are thirsty.' },
  { k: 'urea', it: 'Urea', en: 'Urea', col: '#c9b48f', unit: 'g', v: { f: 53, b: 28, a: 0, c: 0 },
    itT: 'È lo scarto delle proteine. Circa metà torna nel sangue e circa metà esce: basta per tenerla a un livello stabile. Se il filtrato cala, l\'azotemia sale.',
    enT: 'It is the waste of proteins. About half returns to the blood and about half leaves: enough to keep it steady. If filtration falls, blood urea rises.' },
  { k: 'cr', it: 'Creatinina', en: 'Creatinine', col: '#ff9f5e', unit: 'g', v: { f: 1.4, b: 0, a: 0, c: 0 },
    itT: 'È uno scarto del muscolo: si filtra e non si riprende (il tubulo ne aggiunge pochissima). Quello che si filtra esce, perciò la creatinina nel sangue dice quanto filtra il rene.',
    enT: 'It is a waste of muscle: filtered and not taken back (the tubule adds only a trace). What is filtered leaves, so blood creatinine tells how well the kidney filters.' },
  { k: 'prot', it: 'Proteine e cellule', en: 'Proteins and cells', col: '#e2564a', unit: 'g', v: { f: 0, b: 0, a: 0, c: 0 },
    itT: 'Sono troppo grandi per il filtro e restano nel sangue; le poche proteine che sfuggono vengono riprese. Se le trovi nelle urine il filtro può essere danneggiato, oppure il sangue viene dalle vie urinarie: va riferito.',
    enT: 'They are too big for the filter and stay in the blood; the few proteins that slip through are taken back. If you find them in the urine the filter may be damaged, or the blood may come from the urinary tract: report it.' }
];

/* schede: titolo, che cosa fa, che cosa succede se non funziona, vista da aprire */
const OV_INFO = {
  start: { it: ['Il rene visto da fuori', 'Entra sangue da pulire; escono sangue pulito, urina e ormoni. Tocca un riquadro per saperne di più, oppure tocca il rene per aprirlo.'],
           en: ['The kidney from the outside', 'Blood to be cleaned goes in; clean blood, urine and hormones come out. Touch a box to learn more, or touch the kidney to open it.'] },
  blocks: { it: ['Dentro il rene: quattro blocchi', 'Il sangue scorre in alto, il liquido che diventerà urina scorre in basso. I quattro blocchi spostano le sostanze dall\'uno all\'altro. Scegli una sostanza e seguila.'],
            en: ['Inside the kidney: four blocks', 'Blood flows at the top, the fluid that will become urine flows at the bottom. The four blocks move substances from one to the other. Pick a substance and follow it.'] },
  art: { it: ['Entra: il sangue da pulire', 'Arriva dall\'arteria renale: circa un quinto di tutto il sangue che il cuore pompa ogni minuto. Porta sostanze utili e scarti mescolati insieme.', 'Se arriva poco sangue (disidratazione, emorragia, shock) il rene filtra meno e l\'urina cala: la diuresi è una spia della circolazione.', 'glom'],
         en: ['In: blood to be cleaned', 'It arrives through the renal artery: about a fifth of all the blood the heart pumps each minute. It carries useful substances and waste mixed together.', 'If little blood arrives (dehydration, bleeding, shock) the kidney filters less and urine falls: urine output is a warning light for the circulation.', 'glom'] },
  orders: { it: ['Entrano: gli ordini del corpo', 'Arrivano con il sangue. L\'ADH, dall\'ipofisi, dice «trattieni acqua». L\'aldosterone, dal surrene, dice «trattieni sodio ed elimina potassio».', 'Senza ADH si perdono molti litri di urina chiara; con troppo ADH si trattiene acqua e il sodio nel sangue si diluisce.', 'neph'],
            en: ['In: orders from the body', 'They arrive with the blood. ADH, from the pituitary, says "keep water". Aldosterone, from the adrenal gland, says "keep sodium and get rid of potassium".', 'Without ADH many litres of pale urine are lost; with too much ADH water is kept and blood sodium is diluted.', 'neph'] },
  vein: { it: ['Esce: il sangue pulito', 'Torna al cuore dalla vena renale. È quasi tutto il sangue che era entrato, con meno scarti e con acqua, sali e acidi nella quantità giusta.', 'Se il rene non funziona, nel sangue restano urea, creatinina, potassio, acidi e acqua: nei casi gravi serve la dialisi.', 'kidney'],
          en: ['Out: clean blood', 'It returns to the heart through the renal vein. It is almost all the blood that came in, with less waste and with the right amount of water, salts and acids.', 'If the kidney fails, urea, creatinine, potassium, acids and water stay in the blood: severe cases need dialysis.', 'kidney'] },
  urine: { it: ['Esce: l\'urina', 'È acqua con gli scarti e i sali in eccesso. Dalla pelvi scende nell\'uretere, si raccoglie nella vescica ed esce dall\'uretra. In un adulto è circa 1-2 litri al giorno.', 'Sotto 0,5 mL per chilo all\'ora è oliguria: va riferita subito. Glucosio, proteine o sangue nelle urine non sono normali.', 'kidney'],
           en: ['Out: urine', 'It is water with waste and excess salts. From the pelvis it runs down the ureter, gathers in the bladder and leaves through the urethra. An adult makes about 1-2 litres a day.', 'Below 0.5 mL per kilo per hour is oliguria: report it straight away. Glucose, protein or blood in the urine are not normal.', 'kidney'] },
  horm: { it: ['Escono: i messaggi del rene', 'Il rene manda nel sangue eritropoietina (fa produrre globuli rossi) e renina (sostiene la pressione), e attiva la vitamina D (fa assorbire il calcio).', 'Per questo chi ha una malattia renale cronica può avere anemia, pressione alta e ossa fragili, non solo scarti nel sangue.', 'glom'],
          en: ['Out: messages from the kidney', 'The kidney sends erythropoietin into the blood (red cells are made) and renin (supports blood pressure), and activates vitamin D (calcium is absorbed).', 'That is why people with chronic kidney disease can have anaemia, high blood pressure and fragile bones, not only waste in the blood.', 'glom'] },
  b1: { it: ['1 · Filtra', 'Nel glomerulo la pressione del sangue spinge fuori acqua e molecole piccole, utili e scarti insieme. Proteine e cellule restano nel sangue. Il filtro non sceglie: lascia passare tutto ciò che è piccolo.', 'Se la pressione crolla il filtro si ferma; se il filtro si danneggia passano proteine e sangue.', 'glom'],
        en: ['1 · Filters', 'In the glomerulus blood pressure pushes out water and small molecules, useful ones and waste together. Proteins and cells stay in the blood. The filter does not choose: everything small goes through.', 'If blood pressure collapses the filter stops; if the filter is damaged, protein and blood get through.', 'glom'] },
  b2: { it: ['2 · Riprende', 'Il tubulo rimanda nel sangue ciò che serve: tutto il glucosio e gran parte di acqua e sali. Il nome esatto è riassorbimento. Avviene soprattutto nel tubulo prossimale e nell\'ansa di Henle.', 'Molti diuretici lavorano qui: impediscono di riprendere il sodio, e l\'acqua esce con lui.', 'neph'],
        en: ['2 · Returns', 'The tubule returns what is needed to the blood: all the glucose and most of the water and salts. The proper name is reabsorption. It happens mainly in the proximal tubule and the loop of Henle.', 'Many diuretics work here: they stop sodium being taken back, and water leaves with it.', 'neph'] },
  b3: { it: ['3 · Aggiunge', 'Il tubulo prende dal sangue altre sostanze da eliminare e le versa nell\'urina: potassio, acidi, diversi farmaci. Il nome esatto è secrezione. Avviene in più punti del tubulo; qui è disegnata in un blocco solo.', 'Se si blocca, potassio e acidi restano nel sangue e i farmaci si accumulano: spesso la dose va ridotta.', 'neph'],
        en: ['3 · Adds', 'The tubule moves more substances from the blood into the urine: potassium, acids, several medicines. The proper name is secretion. It happens at several points of the tubule; here it is drawn as one block.', 'If it stops, potassium and acids stay in the blood and medicines build up: the dose often has to be reduced.', 'neph'] },
  b4: { it: ['4 · Regola', 'Nell\'ultimo tratto, soprattutto nel dotto collettore, gli ormoni decidono quanta acqua e quanto sodio riprendere ancora. È una rifinitura: poca quantità, ma decide se l\'urina è tanta e chiara o poca e scura.', 'Disidratazione: più ADH, urina poca e scura. Molta acqua bevuta: meno ADH, urina tanta e chiara.', 'neph'],
        en: ['4 · Adjusts', 'In the last stretch, mainly the collecting duct, hormones decide how much more water and sodium to take back. A small amount, but it decides how much urine you make.', 'Dehydration: more ADH, scarce dark urine. Lots of water drunk: less ADH, plentiful pale urine.', 'neph'] }
};

/* quantità al giorno della sostanza scelta: f filtrata, b ripresa, a aggiunta, c ripresa sotto controllo, u nell'urina */
function ovAmounts(k, r) {
  const s = OV_SUBS.find(x => x.k === k), step = (x, big) => x >= 100 ? Math.round(x / big) * big : Math.round(x * 10) / 10;
  if (k === 'h2o') {
    const f0 = r.gfr * 1.44, f = step(f0, 10), u = Math.min(f, Math.round(r.perDay * 10) / 10);
    const b = Math.min(f - u, step(f * 0.87, 5));
    return { f, b, a: 0, c: Math.max(0, f - u - b), u };
  }
  if (k === 'na') {
    const f = step(r.filtNa * 1440 * 0.023, 10), u = Math.min(f, Math.round(r.exNaDay * 0.023 * 10) / 10);
    const c = Math.min(f - u, Math.round(f * r.seg.cd));
    return { f, b: Math.max(0, f - u - c), a: 0, c, u };
  }
  const v = s.v;
  return { ...v, u: Math.round((v.f - v.b + v.a - v.c) * 10) / 10 };
}
const ovNum = x => fmt(x, Math.abs(x - Math.round(x)) < 0.05 ? 0 : 1);

/* ---------- pezzi di disegno (coordinate 1000 × 560) ---------- */
const ovT = (s, x, y, o = {}) => `<text x="${x}" y="${y}" font-size="${o.s || 17}" font-weight="${o.w || 400}" fill="${o.c || '#e8e3d8'}" text-anchor="${o.a || 'start'}"${o.id ? ` id="${o.id}"` : ''}>${s}</text>`;
const ovBtn = (k, label, inner) => `<g class="ovb" data-k="${k}" tabindex="0" role="button" aria-label="${label}">${inner}</g>`;
function ovCard(k, x, y, w, h, col, title, lines, id) {
  return ovBtn(k, title, `<rect class="bx" x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="#151c22" stroke="${col}" stroke-width="2"/>`
    + ovT(title, x + 16, y + 29, { s: 19, w: 700, c: col })
    + lines.map((l, i) => ovT(l, x + 16, y + 54 + i * 22, { s: 16, id: i === 0 ? id : '' })).join(''));
}
/* freccia piena da (x1,y1) a (x2,y2), orizzontale o verticale, larga w */
function ovArrow(x1, y1, x2, y2, w, col, cls = '') {
  const a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(a), s = Math.sin(a), h = Math.max(9, w * 0.9), n = Math.hypot(x2 - x1, y2 - y1), H = Math.min(n * 0.6, h * 1.1);
  const P = [[0, -w / 2], [n - H, -w / 2], [n - H, -h], [n, 0], [n - H, h], [n - H, w / 2], [0, w / 2]].map(([p, q]) => `${(x1 + p * c - q * s).toFixed(1)},${(y1 + p * s + q * c).toFixed(1)}`);
  return `<polygon class="${cls}" points="${P.join(' ')}" fill="${col}"/>`;
}

function ovScene1() {
  const red = '#ff8a7a', blue = '#8fb4ee', yel = '#f2c66d', vio = '#c3a2ff';
  return ovT(L('ENTRA', 'IN'), 20, 34, { s: 21, w: 800, c: '#9aa6ae' }) + ovT(L('ESCE', 'OUT'), 980, 34, { s: 21, w: 800, c: '#9aa6ae', a: 'end' })
    + ovCard('art', 20, 52, 282, 208, red, L('Sangue da pulire', 'Blood to be cleaned'), ['…', L('dall\'arteria renale', 'from the renal artery'), L('acqua, sali, glucosio', 'water, salts, glucose'), L('scarti: urea, creatinina', 'waste: urea, creatinine'), L('potassio, acidi, farmaci', 'potassium, acids, medicines'), L('proteine e cellule', 'proteins and cells')], 'ovBlood')
    + ovCard('orders', 20, 330, 282, 126, vio, L('Ordini dal corpo', 'Orders from the body'), [L('ADH: trattieni acqua', 'ADH: keep water'), L('aldosterone: trattieni sodio,', 'aldosterone: keep sodium,'), L('elimina potassio', 'get rid of potassium')])
    + ovCard('vein', 698, 52, 282, 126, blue, L('Sangue pulito', 'Clean blood'), [L('nella vena renale', 'into the renal vein'), L('meno scarti; acqua, sali', 'less waste; water, salts'), L('e acidi in equilibrio', 'and acids in balance')])
    + ovCard('urine', 698, 196, 282, 148, yel, L('Urina', 'Urine'), ['…', L('nell\'uretere, poi in vescica', 'to the ureter, then bladder'), L('acqua e sali in più, scarti', 'excess water and salts, waste'), L('niente glucosio né proteine', 'no glucose, no proteins')], 'ovUrine')
    + ovCard('horm', 698, 362, 282, 126, vio, L('Messaggi del rene', 'Kidney messages'), [L('eritropoietina → globuli rossi', 'erythropoietin → red cells'), L('renina → pressione', 'renin → blood pressure'), L('vitamina D attiva → calcio', 'active vitamin D → calcium')])
    + ovArrow(310, 156, 392, 156, 26, red, 'fl') + ovArrow(310, 393, 392, 393, 9, vio, 'fl')
    + ovArrow(610, 115, 690, 115, 26, blue, 'fl') + ovArrow(610, 270, 690, 270, 9, yel, 'fl') + ovArrow(610, 425, 690, 425, 9, vio, 'fl')
    + ovBtn('open', L('Apri il rene', 'Open the kidney'),
      `<path class="bx" d="M500 62 C655 62 655 498 500 498 C392 498 372 392 424 342 C458 308 458 252 424 218 C372 168 392 62 500 62Z" fill="#8f5142" stroke="#d8a08c" stroke-width="3"/>`
      + ovT(L('IL RENE', 'THE KIDNEY'), 512, 156, { s: 22, w: 800, a: 'middle' })
      + [L('1 filtra', '1 filters'), L('2 riprende', '2 returns'), L('3 aggiunge', '3 adds'), L('4 regola', '4 adjusts')].map((s, i) => ovT(s, 464, 216 + i * 34, { s: 20, w: 600 })).join('')
      + `<rect x="448" y="372" width="146" height="38" rx="19" fill="#ff6f5e"/>` + ovT(L('Aprilo →', 'Open it →'), 521, 397, { s: 18, w: 700, a: 'middle', c: '#19100e' }))
    + ovT(L('In breve: il rene pulisce il sangue, tiene in equilibrio acqua, sali e acidi, e manda messaggi al corpo.',
      'In short: the kidney cleans the blood, balances water, salts and acids, and sends messages to the body.'), 500, 538, { s: 16.5, w: 600, a: 'middle', c: '#f2c66d' });
}

const OV_X = [246, 416, 586, 756];                 // centro dei quattro blocchi
const OV_B = [['1', 'FILTRA', 'FILTERS', 'glomerulo', 'glomerulus', '#ff8a7a', 1], ['2', 'RIPRENDE', 'RETURNS', 'prossimale, ansa', 'proximal, loop', '#5ec98b', -1],
  ['3', 'AGGIUNGE', 'ADDS', 'tubulo', 'tubule', '#c3a2ff', 1], ['4', 'REGOLA', 'ADJUSTS', 'dotto collettore', 'collecting duct', '#6fb6ff', -1]];
function ovScene2() {
  const A = ovAmounts(OV.sub, R), s = OV_SUBS.find(x => x.k === OV.sub), val = [A.f, A.b, A.a, A.c], max = Math.max(A.f, A.b, A.a, A.c, 1e-9);
  let h = `<defs><linearGradient id="ovG"><stop offset="0" stop-color="#a83c33"/><stop offset="1" stop-color="#3d62a0"/></linearGradient></defs>
    <rect x="150" y="66" width="700" height="392" rx="60" fill="#8f514222" stroke="#d8a08c" stroke-width="2" stroke-dasharray="7 6"/>`
    + `<rect x="8" y="98" width="984" height="54" rx="12" fill="url(#ovG)"/><path d="M196 372 h796 v54 h-796 a27 27 0 0 1 0 -54z" fill="#5d5020" stroke="#f2c66d" stroke-width="1.5"/>`
    + ovT(L('Sangue da pulire', 'Blood to clean'), 8, 88, { w: 700, c: '#ff8a7a', s: 16 }) + ovT(L('Sangue pulito', 'Clean blood'), 992, 88, { w: 700, c: '#8fb4ee', s: 16, a: 'end' })
    + ovT(L('arteria', 'renal'), 8, 174, { s: 15, c: '#9aa6ae' }) + ovT(L('renale', 'artery'), 8, 193, { s: 15, c: '#9aa6ae' })
    + ovT(L('vena', 'renal'), 992, 174, { s: 15, c: '#9aa6ae', a: 'end' }) + ovT(L('renale', 'vein'), 992, 193, { s: 15, c: '#9aa6ae', a: 'end' })
    + ovT(L('Urina', 'Urine'), 992, 338, { w: 700, c: '#f2c66d', s: 18, a: 'end' }) + ovT(`${ovNum(A.u)} ${s.unit}/${L('giorno', 'day')}`, 992, 361, { w: 700, s: 17, a: 'end' })
    + ovT(L('verso la', 'to the'), 992, 447, { s: 15, c: '#9aa6ae', a: 'end' }) + ovT(L('vescica', 'bladder'), 992, 466, { s: 15, c: '#9aa6ae', a: 'end' })
    + ovT(L('dentro il rene', 'inside the kidney'), 500, 57, { s: 15, c: '#d8a08c', a: 'middle' });
  OV_B.forEach(([n, it, en, whIt, whEn, col, dir], i) => {
    const x = OV_X[i], v = val[i], w = v > 0 ? 8 + 24 * Math.sqrt(v / max) : 0;
    const seg = (y1, y2) => w ? (dir > 0 ? ovArrow(x, y1, x, y2, w, s.col, 'fl') : ovArrow(x, y2, x, y1, w, s.col, 'fl')) : `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="#4a5762" stroke-width="2" stroke-dasharray="3 6"/>`;
    h += seg(154, 204) + seg(320, 370) + ovBtn('b' + (i + 1), n + ' ' + L(it, en), `<rect class="bx" x="${x - 76}" y="206" width="152" height="112" rx="14" fill="#151c22" stroke="${col}" stroke-width="2"/>`
      + ovT(`${n} ${L(it, en)}`, x, 234, { s: 18, w: 800, c: col, a: 'middle' }) + ovT(L(whIt, whEn), x, 256, { s: 15, c: '#9aa6ae', a: 'middle' })
      + ovT(v > 0 ? `${ovNum(v)} ${s.unit}` : L('niente', 'none'), x, 288, { s: 22, w: 700, c: v > 0 ? '#fff' : '#9aa6ae', a: 'middle' }) + ovT(v > 0 ? L('al giorno', 'a day') : '', x, 307, { s: 14, c: '#9aa6ae', a: 'middle' }));
  });
  h += `<g class="ovh"><line x1="756" y1="38" x2="756" y2="98" stroke="#c3a2ff" stroke-width="2" stroke-dasharray="4 5"/>`
    + `<rect x="636" y="12" width="240" height="28" rx="14" fill="#151c22" stroke="#c3a2ff"/>` + ovT(L('ordini: ADH, aldosterone', 'orders: ADH, aldosterone'), 756, 31, { s: 15.5, w: 600, c: '#c3a2ff', a: 'middle' }) + '</g>';
  const o = { a: 'middle' };
  h += ovT(L('URINA', 'URINE'), 120, 503, { ...o, s: 15, w: 700, c: '#f2c66d' }) + ovT(ovNum(A.u), 120, 532, { ...o, s: 23, w: 700 }) + ovT('=', 215, 530, { ...o, s: 23 })
    + ovT(L('FILTRATO', 'FILTERED'), 310, 503, { ...o, s: 15, w: 700, c: '#ff8a7a' }) + ovT(ovNum(A.f), 310, 532, { ...o, s: 23, w: 700 }) + ovT('−', 410, 530, { ...o, s: 23 })
    + ovT(L('RIPRESO (2 + 4)', 'RETURNED (2 + 4)'), 530, 503, { ...o, s: 15, w: 700, c: '#5ec98b' }) + ovT(ovNum(A.b + A.c), 530, 532, { ...o, s: 23, w: 700 }) + ovT('+', 650, 530, { ...o, s: 23 })
    + ovT(L('AGGIUNTO', 'ADDED'), 745, 503, { ...o, s: 15, w: 700, c: '#c3a2ff' }) + ovT(ovNum(A.a), 745, 532, { ...o, s: 23, w: 700 }) + ovT(`${s.unit} ${L('al giorno', 'a day')}`, 880, 530, { ...o, s: 17, c: '#9aa6ae' });
  return h + '<g id="ovDots"></g>';
}

/* ---------- puntini: ognuno segue una strada fra sangue e tubulo ---------- */
function ovMakeDots() {
  const A = ovAmounts(OV.sub, R), s = OV_SUBS.find(x => x.k === OV.sub), [x1, x2, x3, x4] = OV_X, yb = 125, yt = 399;
  const road = { stay: [[8, yb], [992, yb]], b: [[8, yb], [x1, yb], [x1, yt], [x2, yt], [x2, yb], [992, yb]], c: [[8, yb], [x1, yb], [x1, yt], [x4, yt], [x4, yb], [992, yb]],
    a: [[8, yb], [x3, yb], [x3, yt], [992, yt]], u: [[8, yb], [x1, yb], [x1, yt], [992, yt]] };
  const out = Math.max(0, A.f - A.b - A.c), n = { stay: A.f ? 14 : 44, b: 0, c: 0, a: 0, u: 0 };
  if (A.f) for (const [k, v] of [['b', A.b], ['c', A.c], ['u', out]]) n[k] = v > 0 ? Math.max(2, Math.round(40 * v / A.f)) : 0;
  if (A.a) n.a = 4;
  OV.dots = [];
  for (const k in n) for (let i = 0; i < n[k]; i++) {
    const p = road[k], len = p.slice(1).map((q, j) => Math.abs(q[0] - p[j][0]) + Math.abs(q[1] - p[j][1]));
    OV.dots.push({ p, len, tot: len.reduce((a, b) => a + b, 0), at: (i + Math.random() * 0.8) / n[k], dx: (Math.random() - 0.5) * 12, dy: (Math.random() - 0.5) * 34 });
  }
  $('ovDots').innerHTML = OV.dots.map(() => `<circle r="5.5" fill="${s.col}" stroke="#0c1216" stroke-width="1.2"/>`).join('');
  OV.dots.forEach((d, i) => { d.e = $('ovDots').children[i]; });
  ovMove(0);
}
function ovMove(dt) {
  for (const d of OV.dots) {
    d.at = (d.at + dt * 0.11 / d.tot) % 1;
    let q = d.at * d.tot, j = 0; while (j < d.len.length - 1 && q > d.len[j]) q -= d.len[j++];
    const a = d.p[j], b = d.p[j + 1], f = Math.min(1, q / d.len[j]), y = a[1] + (b[1] - a[1]) * f;
    /* dietro i riquadri dei blocchi il puntino non si vede */
    d.e.setAttribute('cx', (a[0] + (b[0] - a[0]) * f + d.dx).toFixed(1)); d.e.setAttribute('cy', (y + d.dy * (a[1] === b[1] ? 1 : 0.3)).toFixed(1));
    d.e.style.opacity = a[1] !== b[1] && y > 196 && y < 328 ? 0 : 1;
  }
}

/* ---------- pannello, comandi, aggiornamento ---------- */
function ovBuild() {
  $('ovTabs').innerHTML = [[1, L('1 · Che cosa entra, che cosa esce', '1 · What goes in, what comes out')], [2, L('2 · I quattro blocchi', '2 · The four blocks')]]
    .map(([n, t]) => `<button data-n="${n}" class="${OV.sc === n ? 'on' : ''}">${t}</button>`).join('');
  [...$('ovTabs').children].forEach(b => { b.onclick = () => ovShow({ sc: +b.dataset.n }); });
  $('ovSubs').innerHTML = OV.sc === 2 ? `<span>${L('Segui:', 'Follow:')}</span>` + OV_SUBS.map(s => `<button data-s="${s.k}" class="${OV.sub === s.k ? 'on' : ''}"><i style="background:${s.col}"></i>${L(s.it, s.en)}</button>`).join('') : '';
  $('ovSubs').querySelectorAll('button').forEach(b => { b.onclick = () => ovShow({ sc: 2, sub: b.dataset.s, sel: 'sub' }); });
  OV.key = ''; ovDraw(); ovInfo();
}
function ovDraw() {
  const A = OV.sc === 2 ? ovAmounts(OV.sub, R) : null, key = OV.sc + OV.sub + lang + (A ? JSON.stringify(A) : '');
  if (key !== OV.key) {
    const focus = document.activeElement && document.activeElement.closest && document.activeElement.closest('.ovb'), fk = focus && focus.dataset.k, keep = OV.sc === 2 && OV.key.startsWith(OV.sc + OV.sub + lang) ? OV.dots : null;
    OV.key = key; $('ovSvg').innerHTML = OV.sc === 1 ? ovScene1() : ovScene2();
    OV.dots = [];
    if (OV.sc === 2) { ovMakeDots(); if (keep && keep.length === OV.dots.length) { OV.dots.forEach((d, i) => { d.at = keep[i].at; d.dx = keep[i].dx; d.dy = keep[i].dy; }); ovMove(0); } }
    $('ovSvg').querySelectorAll('.ovb').forEach(g => {
      const go = () => (g.dataset.k === 'open' ? ovShow({ sc: 2 }) : ovShow({ sel: g.dataset.k }));
      g.onclick = go; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); go(); } };
      if (g.dataset.k === fk) g.focus();
    });
    ovMark();
  }
  if (OV.sc === 1) {
    $('ovBlood').textContent = `≈ ${fmt(R.rpf / 0.55 / 1000, 1)} ${L('litri al minuto', 'litres a minute')}`;
    $('ovUrine').textContent = `≈ ${fmt(R.perDay, 1)} ${L('litri al giorno', 'litres a day')}`;
  }
}
function ovMark() {
  const on = [].concat(OV.hl || OV.sel || []);
  $('ovSvg').querySelectorAll('.ovb').forEach(g => g.classList.toggle('sel', on.includes(g.dataset.k)));
}
function ovInfo() {
  const s = OV_SUBS.find(x => x.k === OV.sub), sub = OV.sel === 'sub', e = OV_INFO[OV.sel] || OV_INFO[OV.sc === 1 ? 'start' : 'blocks'];
  const a = sub ? [L(s.it, s.en), L(s.itT, s.enT)] : L(e.it, e.en), names = { glom: L('Glomerulo', 'Glomerulus'), neph: L('Nefrone', 'Nephron'), kidney: L('Rene', 'Kidney') };
  const src = OV.sc === 1 ? '' : s.v ? L('Quantità tipiche di un adulto sano (OpenStax): non cambiano con i comandi.' + (s.k === 'k' ? ' La quota aggiunta è una stima.' : s.k === 'prot' ? ' Le poche proteine che passano e vengono riprese non sono contate.' : ''), 'Typical amounts for a healthy adult (OpenStax): they do not change with the controls.' + (s.k === 'k' ? ' The added share is an estimate.' : s.k === 'prot' ? ' The few proteins that get through and are taken back are not counted.' : ''))
    : L('Quantità calcolate dal modello: cambiano con i comandi a sinistra.', 'Amounts worked out by the model: they change with the controls on the left.');
  $('ovInfo').innerHTML = `<div><b>${a[0]}</b> ${a[1]}${a[2] ? ` <em>${L('Se qualcosa cambia:', 'If something changes:')}</em> ${a[2]}` : ''}${src ? `<small>${src}</small>` : ''}</div>`
    + (a[3] ? `<button id="ovGo">${L('Guardalo da vicino', 'See it up close')}: ${names[a[3]]} →</button>` : '');
  if (a[3]) $('ovGo').onclick = () => setView(a[3]);
}
/* o: sc disegno, sub sostanza, sel riquadro scelto, hl riquadri accesi dalla lezione */
function ovShow(o) {
  if (o.sc && o.sc !== OV.sc) OV.sel = null;
  OV.hl = null;
  Object.assign(OV, o); ovBuild();
}
function showOver(on) {
  OV.on = on; $('ov').classList.toggle('on', on);
  if (on) { OV.hl = null; ovBuild(); }
}
function drawOver(dt) {
  const talk = !!$('caption').textContent;
  $('ovInfo').style.visibility = talk ? 'hidden' : '';      // durante la lezione qui passano i sottotitoli
  OV.t += dt; if (OV.t > 400) { OV.t = 0; ovDraw(); }
  if (OV.sc === 2 && !S.paused) ovMove(dt);
}

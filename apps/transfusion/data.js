/* Trasfusione sicura: gruppi, documenti al letto, reazioni e lezioni. Testi 'italiano|inglese'. */
'use strict';
const B = Care.b, Q = Care.Q;
const GR = ['0-', '0+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'];
const ag = g => (g.startsWith('AB') ? ['A', 'B'] : g[0] === '0' ? [] : [g[0]]);           /* antigeni ABO */
const ab = g => ['A', 'B'].filter(x => !ag(g).includes(x));                              /* anticorpi naturali nel plasma */
const rh = g => g.endsWith('+');
const gn = g => { const s = g.replace('-', '−'); return IT() ? s : s.replace('0', 'O'); };
/* emazie: il plasma del ricevente non deve avere anticorpi contro il donatore; D negativo non riceve D positivo.
   plasma: il plasma del donatore non deve avere anticorpi contro il ricevente; Rh non considerato */
const why = (d, r, k) => k === 'pl' ? ab(d).filter(x => ag(r).includes(x)) : [...ag(d).filter(x => ab(r).includes(x)), ...(rh(d) && !rh(r) ? ['D'] : [])];
const okT = (d, r, k) => !why(d, r, k).length;

/* ---------- controllo al letto ---------- */
const PP = [['Elena Ferraris', '12/03/1951', 'F'], ['Bruno Sala', '04/11/1946', 'M'], ['Lucia Neri', '27/08/1968', 'F'], ['Piero Fontana', '19/01/1939', 'M'], ['Anna Greco', '30/06/1957', 'F'], ['Marco Villa', '08/09/1972', 'M'], ['Rosa Conti', '15/05/1943', 'F'], ['Luigi Serra', '22/12/1960', 'M']];
const TW = { 'Elena Ferraris': 'Elena Ferrari', 'Bruno Sala': 'Bruno Salas', 'Lucia Neri': 'Luca Neri', 'Piero Fontana': 'Pietro Fontana', 'Anna Greco': 'Anna Grego', 'Marco Villa': 'Mario Villa', 'Rosa Conti': 'Rosa Conte', 'Luigi Serra': 'Luisa Serra' };
const ERR = {
  ok: { n: B('Tutto corrisponde: si può iniziare|Everything matches: you may start'), w: B('Identità, gruppo, codice, scadenza, aspetto e consenso coincidono. Parametri vitali e si parte.|Identity, group, code, expiry, look and consent all match. Vital signs and off you go.') },
  band: { n: B('Il braccialetto non corrisponde all\'unità|The wristband does not match the unit'), w: B('Una lettera cambia la persona. Non si inizia: si chiarisce con il servizio trasfusionale.|One letter changes the person. Do not start: clear it up with the blood bank.') },
  dob: { n: B('La data di nascita non corrisponde|The date of birth does not match'), w: B('Stesso nome, persona diversa: l\'omonimia è la trappola classica.|Same name, different person: namesakes are the classic trap.') },
  code: { n: B('Il codice dell\'unità è diverso dal foglio|The unit code differs from the form'), w: B('La sacca che hai in mano non è quella assegnata.|The bag in your hand is not the one assigned.') },
  grp: { n: B('Il gruppo dell\'unità non è compatibile|The unit\'s group is not compatible'), w: B('Mai iniziare: poche decine di millilitri di sangue ABO incompatibile possono uccidere.|Never start: a few tens of millilitres of ABO-incompatible blood can kill.') },
  exp: { n: B('L\'unità è scaduta|The unit has expired'), w: B('Si restituisce al servizio trasfusionale.|Return it to the blood bank.') },
  look: { n: B('La sacca ha un aspetto anomalo|The bag looks abnormal'), w: B('Colore violaceo, coaguli, bolle o perdite: possibile contaminazione. Si restituisce.|Purplish colour, clots, bubbles or leaks: possible contamination. Return it.') },
  cons: { n: B('Manca il consenso firmato|The signed consent is missing'), w: B('Serve il consenso scritto; il medico responsabile verifica che sia in cartella.|Written consent is required; the doctor in charge checks it is in the notes.') },
  one: { n: B('C\'è un solo operatore al letto|There is only one operator at the bedside'), w: B('Due operatori sanitari, ciascuno per conto proprio, subito prima di iniziare.|Two healthcare workers, each on their own, right before starting.') }
};
const EK = Object.keys(ERR);
const code = () => 'E' + Care.rnd(1000, 9999) + ' ' + Care.rnd(10, 99) + ' ' + Care.rnd(100000, 999999);
function mkUnit(e) {
  const [name, dob, sex] = Care.pick(PP), g = Care.pick(['0+', 'A+', 'B+', 'A-', '0-']), c = code(), u = { name, dob, code: c, g: Care.pick([g, g, ...GR.filter(x => okT(x, g, 'rbc'))]), exp: Care.pick(['18/01/2027', '04/02/2027', '11/01/2027']), look: 'ok' };
  const k = { e, say: name, sayDob: dob, band: { name, dob, sex }, form: { name, dob, code: c, g }, unit: u, cons: true, two: true };
  if (e === 'band') k.band.name = TW[name]; if (e === 'dob') k.band.dob = dob.slice(0, 6) + (+dob.slice(6) + Care.pick([-10, 1, 9]));
  if (e === 'code') u.code = c.slice(0, -2) + String((+c.slice(-2) + Care.pick([9, 18, 27])) % 100).padStart(2, '0');
  if (e === 'grp') u.g = Care.pick(GR.filter(x => why(x, g, 'rbc').some(y => y !== 'D'))); if (e === 'exp') u.exp = Care.pick(['02/12/2026', '19/11/2026']); if (e === 'look') u.look = Care.pick(['dark', 'clot']);
  if (e === 'cons') k.cons = false; if (e === 'one') k.two = false; return k;
}
/* il gruppo 0 è compatibile con tutti: per 'grp' il ricevente deve avere un'unità sbagliata possibile (tutti tranne AB) */

const STEP = [
  ['Verificare indicazione, richiesta e consenso scritto|Check indication, request and written consent', 'Il consenso si raccoglie prima, con calma, dal medico.|Consent is obtained beforehand, calmly, by the doctor.'],
  ['Controllare i documenti con il medico|Check the documents with the doctor', 'Referto di gruppo, richiesta, etichetta dell\'unità, attestazione di compatibilità.|Blood group report, request, unit label, compatibility statement.'],
  ['Ispezionare la sacca|Inspect the bag', 'Colore, coaguli, bolle, perdite, scadenza.|Colour, clots, bubbles, leaks, expiry.'],
  ['Preparare accesso venoso e linea con filtro|Prepare venous access and a line with filter', 'Filtro da 170–200 µm. Nessun farmaco nella stessa linea.|A 170–200 µm filter. No drugs in the same line.'],
  ['Chiedere alla persona nome, cognome e data di nascita|Ask the person for full name and date of birth', 'È lei che li dice, non tu.|They say them, not you.'],
  ['Confrontare braccialetto, unità e foglio, in due|Compare wristband, unit and form, two people', 'Al letto, ciascuno per conto proprio, subito prima di iniziare.|At the bedside, each on their own, right before starting.'],
  ['Misurare temperatura, polso, pressione e respiro|Measure temperature, pulse, blood pressure and breathing', 'Senza valori di partenza non riconosci una reazione.|Without baseline values you cannot recognise a reaction.'],
  ['Iniziare lentamente e restare accanto|Start slowly and stay close', 'I primi 15–20 minuti sono i più pericolosi.|The first 15–20 minutes are the most dangerous.'],
  ['Ricontrollare i parametri e portare alla velocità prescritta|Recheck observations and move to the prescribed rate', 'E spiega che cosa segnalare: brividi, dolore, affanno, prurito.|And explain what to report: shivers, pain, breathlessness, itching.'],
  ['Alla fine, parametri vitali entro 60 minuti|At the end, vital signs within 60 minutes', 'Lo chiede il decreto del 2015.|The 2015 Italian decree requires it.'],
  ['Registrare e inviare la dichiarazione di avvenuta trasfusione|Record it and send the statement of transfusion', 'Codice dell\'unità, ore, parametri, reazioni. Sorveglianza nelle 24 ore seguenti.|Unit code, times, observations, reactions. Watch over the next 24 hours.']
].map(([a, b]) => [...B(a), ...B(b)]);

/* reazioni: parametri prima e dopo [T, FC, PAs, PAd, FR, SpO2], quando, segni */
const RX = {
  hem: { n: B('Emolitica acuta (ABO)|Acute haemolytic (ABO)'), v: [38.9, 124, 82, 46, 26, 95], w: B('dopo 10 minuti|after 10 minutes'), s: B('Dolore ai fianchi e lungo la vena, angoscia, urine rosso scuro|Pain in the flanks and along the vein, anguish, dark red urine'), d: B('Gli anticorpi del ricevente distruggono i globuli rossi del donatore: shock, danno renale, coagulazione. Quasi sempre nasce da uno scambio di persona.|The recipient\'s antibodies destroy the donor red cells: shock, kidney damage, clotting. It almost always comes from a mix-up of people.'), a: ['fl', 'st'] },
  taco: { n: B('Sovraccarico di circolo (TACO)|Circulatory overload (TACO)'), v: [36.9, 112, 178, 98, 30, 87], w: B('dopo 2 ore|after 2 hours'), s: B('Affanno da sdraiato, crepitii, vene del collo piene|Breathless lying down, crackles, full neck veins'), d: B('Troppo volume per quel cuore. Rischiano anziani, cardiopatici, nefropatici, persone piccole. Pressione ALTA.|Too much volume for that heart. Older people, heart or kidney disease and small people are at risk. HIGH pressure.'), a: ['up', 'st'] },
  trali: { n: B('Danno polmonare acuto (TRALI)|Acute lung injury (TRALI)'), v: [38.2, 118, 88, 52, 34, 82], w: B('dopo 3 ore|after 3 hours'), s: B('Affanno grave, schiuma alla bocca, collo non congesto|Severe breathlessness, froth at the mouth, neck not congested'), d: B('I capillari del polmone lasciano passare liquido. Entro 6 ore, con pressione BASSA: è ciò che la distingue dal sovraccarico.|The lung capillaries leak fluid. Within 6 hours, with LOW pressure: that is what sets it apart from overload.'), a: ['ox', 'st'] },
  ana: { n: B('Anafilassi|Anaphylaxis'), v: [36.7, 132, 74, 40, 32, 88], w: B('dopo 4 minuti|after 4 minutes'), s: B('Orticaria, gonfiore del volto, respiro che fischia|Hives, swollen face, wheezing'), d: B('Reazione alle proteine del plasma. Emergenza: adrenalina intramuscolo secondo prescrizione o protocollo.|Reaction to plasma proteins. Emergency: intramuscular adrenaline as prescribed or by protocol.'), a: ['ad', 'st'] },
  sep: { n: B('Contaminazione batterica|Bacterial contamination'), v: [40.1, 136, 78, 42, 30, 92], w: B('dopo 25 minuti|after 25 minutes'), s: B('Brividi violenti, vomito, pelle calda e poi marmorizzata|Violent shivering, vomiting, warm then mottled skin'), d: B('Batteri nella sacca, più spesso nelle piastrine, conservate a temperatura ambiente. Emocolture dal paziente e coltura della sacca.|Bacteria in the bag, more often in platelets, which are kept at room temperature. Blood cultures from the patient and culture of the bag.'), a: ['fl', 'st'] },
  feb: { n: B('Febbrile non emolitica|Febrile non-haemolytic'), v: [38.3, 96, 128, 76, 18, 97], w: B('dopo 1 ora|after 1 hour'), s: B('Brividi, un po\' di mal di testa, nessun altro segno|Shivers, slight headache, nothing else'), d: B('Aumento di almeno 1 °C senza altre cause. È frequente e benigna, ma la diagnosi si fa DOPO aver escluso l\'emolisi e l\'infezione.|A rise of at least 1 °C without other causes. Common and benign, but you call it so only AFTER ruling out haemolysis and infection.'), a: ['st'] },
  all: { n: B('Allergica lieve|Mild allergic'), v: [36.8, 84, 126, 74, 16, 98], w: B('dopo 40 minuti|after 40 minutes'), s: B('Prurito e pomfi sul torace, respiro libero|Itching and wheals on the chest, breathing free'), d: B('Si ferma e si chiama il medico: sarà lui a decidere se riprendere. Resta a guardare: può diventare anafilassi.|Stop and call the doctor, who will decide whether to resume. Keep watching: it can turn into anaphylaxis.'), a: ['st'] }
};
const BASE_V = [36.6, 78, 126, 74, 15, 97];
const FIRST = [
  ['Fermare la trasfusione|Stop the transfusion', 'Subito, prima di capire di che reazione si tratta.|At once, before working out which reaction it is.'],
  ['Mantenere l\'accesso con fisiologica e linea nuova|Keep the access open with saline and a new line', 'La linea vecchia contiene ancora sangue.|The old line still contains blood.'],
  ['Chiamare il medico e valutare respiro e circolo|Call the doctor and assess breathing and circulation', 'Ossigeno se serve, parametri vitali ravvicinati.|Oxygen if needed, frequent observations.'],
  ['Ricontrollare braccialetto, unità e documenti|Recheck wristband, unit and documents', 'Se è uno scambio, un\'altra persona sta per ricevere il sangue sbagliato.|If it is a mix-up, someone else is about to get the wrong blood.'],
  ['Avvisare il servizio trasfusionale|Inform the blood bank', 'Può bloccare le altre unità dello stesso donatore.|They can block other units from the same donor.'],
  ['Inviare sacca, linea e campioni richiesti|Send bag, line and the requested samples', 'Nuovi prelievi, urine, colture secondo protocollo. La sacca non si butta.|New blood samples, urine, cultures according to protocol. Do not throw the bag away.'],
  ['Registrare e segnalare la reazione|Record and report the reaction', 'Ora, volume trasfuso, segni, trattamento.|Time, volume given, signs, treatment.']
].map(([a, b]) => [...B(a), ...B(b)]);

const V = { r: 'A+', d: 'B+', k: 'rbc', gs: 'lab', bs: 'chk', demo: '', rs: 'sim', rx: 'hem' };
const APP = {
  key: 'transfusion', icon: '🩸', title: B('Trasfusione sicura|Safe transfusion'),
  tabs: { group: B('Compatibilità|Compatibility'), bed: B('Controllo al letto|Bedside check'), react: B('Reazioni|Reactions') }, order: ['group', 'bed', 'react'],
  intro: B('Mescola globuli rossi e plasma e guarda se si agglutinano, trova l\'errore nei documenti prima che la sacca sia collegata, riconosci una reazione dai parametri e fai la cosa giusta per prima.|Mix red cells and plasma and see whether they clump, find the error in the documents before the bag is connected, recognise a reaction from the observations and do the right thing first.'),
  cards: [['group', B('8 gruppi, emazie e plasma, 64 incroci|8 groups, red cells and plasma, 64 crosses')], ['bed', B('9 situazioni al letto, 11 passi in ordine|9 bedside situations, 11 steps in order')], ['react', B('7 reazioni dal vivo|7 live reactions')], ['cases', B('4 casi clinici|4 clinical cases')], ['manual', B('7 capitoli|7 chapters')]],
  foot: Care.foot(B('Persone, codici e documenti sono inventati. Le regole italiane citate sono quelle del decreto del 2 novembre 2015 e della Raccomandazione n. 5. Velocità e durata massima di infusione cambiano secondo l\'emocomponente e la sede.|People, codes and documents are invented. The Italian rules quoted come from the decree of 2 November 2015 and Recommendation no. 5. Infusion rate and maximum duration vary with the component and hospital.'), [
    [B('Ministero della Salute, Raccomandazione n. 5 (aggiornamento 2020): reazione trasfusionale da incompatibilità ABO|Italian Ministry of Health, Recommendation no. 5 (2020 update): ABO-incompatible transfusion reaction'), 'https://asppalermo.org/wp-content/uploads/2024/06/Raccomandazione-5-Ministero-Salute-2020.pdf'],
    [B('Decreto 2 novembre 2015, allegato VII: sicurezza della trasfusione|Italian decree of 2 November 2015, annex VII: transfusion safety'), 'https://www.centronazionalesangue.it/wp-content/uploads/2017/07/dm-2-novembre-2015.pdf'],
    [B('ASL CN2: tabella delle reazioni trasfusionali|ASL CN2 (Piedmont): table of transfusion reactions'), 'https://aslcn2.it/media/2016/12/ALL04PGSGQ110-Tabella-Reazioni-trasfus.pdf'],
    [B('Manuale MSD: precauzioni e reazioni avverse alla trasfusione|MSD Manual: transfusion precautions and adverse reactions'), 'https://www.msdmanuals.com/it/casa/disturbi-del-sangue/trasfusione-di-sangue/precauzioni-e-reazioni-avverse-durante-la-trasfusione-di-sangue']
  ], ['25/12/2026', '25 December 2026']),
  action(k, v) { if (k === 'r' || k === 'd') V[k] = v.replace('p', '+').replace('n', '-'); else if (k === 'k') V.k = v; else if (k === 'gs') V.gs = v; else if (k === 'bs') V.bs = v; else if (k === 'demo') { V.demo = v || ''; V.dc = v ? mkUnit(v) : null; } else if (k === 'rs') V.rs = v; else if (k === 'rx') { V.rx = v; V.t0 = null; } },
  leave() {}, views: {}
};
const LESSONS = [
  Care.L('t1', 'I gruppi: chi può ricevere che cosa|Groups: who can receive what', [
    ['tab=group;gs=lab;k=rbc;r=Ap;d=Ap', 'I globuli rossi portano delle «bandierine», gli *antigeni* A e B. Nel plasma ci sono gli *anticorpi* contro le bandierine che non hai. Gruppo A: antigene A, anticorpi anti-B.|Red cells carry little "flags", the A and B *antigens*. Plasma holds *antibodies* against the flags you do not have. Group A: A antigen, anti-B antibodies.'],
    ['r=Ap;d=Bp', 'Se dai globuli B a una persona A, i suoi anti-B li attaccano subito: *agglutinazione*, poi distruzione. E gli anticorpi ABO sono già lì, senza bisogno di un primo contatto.|Give B cells to an A person and their anti-B attacks at once: *clumping*, then destruction. ABO antibodies are already there, no first contact needed.'],
    ['r=ABp;d=0n', 'Lo 0 non ha bandierine: i suoi *globuli* vanno bene a tutti, ed è ciò che si usa in emergenza quando il gruppo non si conosce. AB non ha anticorpi: può ricevere globuli da tutti.|O has no flags: its *red cells* suit everyone, and that is what is used in an emergency when the group is unknown. AB has no antibodies: it can receive cells from anyone.'],
    ['k=pl;r=0p;d=ABp', 'Con il *plasma* tutto si rovescia, perché dai gli anticorpi. Il plasma AB, che non ne ha, va bene a tutti; il plasma 0, che li ha entrambi, solo a chi è 0.|With *plasma* everything flips, because you are giving antibodies. AB plasma, which has none, suits everyone; O plasma, which has both, only suits O.'],
    ['k=rbc;r=An;d=Ap', 'Poi c\'è il fattore *Rh*, l\'antigene D. Chi è negativo non ha anticorpi anti-D dalla nascita, ma può *formarli* dopo un contatto. Per questo a un negativo si danno emazie negative, e nella donna in età fertile ancora di più.|Then there is *Rh*, the D antigen. Negative people have no anti-D from birth, but can *make* it after contact. So negative people get negative red cells, and women of child-bearing age even more so.']]),
  Care.L('t2', 'Al letto del paziente|At the bedside', [
    ['tab=bed;bs=chk;demo=ok', 'La reazione più grave non nasce quasi mai in laboratorio: nasce da *uno scambio di persona*. In provetta, sul modulo o al letto. L\'ultima barriera sei tu.|The most serious reaction hardly ever starts in the lab: it starts from *a mix-up of people*. In the tube, on the form or at the bedside. You are the last barrier.'],
    ['demo=band', 'La persona *dice* nome, cognome e data di nascita. Poi confronti: braccialetto, etichetta dell\'unità, foglio di assegnazione. Una lettera diversa e ci si ferma.|The person *states* their full name and birth date. Then you compare: wristband, unit label, assignment form. One letter off and you stop.'],
    ['demo=one', 'Il controllo lo fanno *due operatori*, ciascuno per conto proprio, al letto, *subito prima* di iniziare. Non in guardiola, non «già fatto prima».|The check is done by *two workers*, each on their own, at the bedside, *right before* starting. Not in the office, not "already done earlier".'],
    ['demo=;bs=order', 'Poi i parametri vitali, e si parte piano. Nei primi *15–20 minuti* resti vicino: è lì che si vedono le reazioni più gravi. Ora ricostruisci la sequenza.|Then vital signs, and you start slowly. For the first *15–20 minutes* stay close: that is when the most serious reactions show. Now rebuild the sequence.']]),
  Care.L('t3', 'Riconoscere e agire|Recognise and act', [
    ['tab=react;rs=sim;rx=hem', 'Febbre, dolore ai fianchi, pressione che crolla, urine scure: *emolisi acuta*. Bastano pochi minuti. Ma la prima cosa è la stessa per tutte le reazioni: *fermare*.|Fever, flank pain, falling pressure, dark urine: *acute haemolysis*. A few minutes are enough. But the first thing is the same for every reaction: *stop*.'],
    ['rx=taco', 'Affanno con pressione *alta*: è troppo volume, *TACO*. Seduto, ossigeno, medico. Si previene andando piano e dando un\'unità alla volta.|Breathlessness with *high* pressure: too much volume, *TACO*. Sit them up, oxygen, doctor. Prevent it by going slowly and giving one unit at a time.'],
    ['rx=trali', 'Affanno con pressione *bassa*, entro 6 ore: pensa alla *TRALI*, un danno del polmone. I diuretici qui non aiutano: decide il medico.|Breathlessness with *low* pressure, within 6 hours: think *TRALI*, lung injury. Diuretics do not help here: the doctor decides.'],
    ['rs=first', 'Fermi, tieni la vena con fisiologica e linea nuova, chiami, *ricontrolli l\'identità*. Perché se hai scambiato due sacche, c\'è un\'altra persona in pericolo. E la sacca non si butta: torna al servizio trasfusionale.|Stop, keep the vein with saline and a new line, call, *recheck identity*. Because if two bags were swapped, someone else is in danger. And do not throw the bag away: it goes back to the blood bank.']])
];

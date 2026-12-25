/* Somministrare i farmaci: persone, confezioni ed errori inventati; vie e sedi; lezioni. Testi 'italiano|inglese'. Solo nomi generici, nessun marchio. */
'use strict';
const B = Care.b, Q = Care.Q, P = Care.pick, R = Care.rnd;
const two = (a, b) => [a, b === undefined ? a : b];

/* ---------- persone e farmaci ---------- */
const PEOPLE = [['Bianchi', 'Carla', '04/03/1951'], ['Conti', 'Mario', '17/09/1948'], ['Ferri', 'Anna', '22/11/1962'], ['Gallo', 'Luigi', '08/06/1939'], ['Riva', 'Elena', '30/01/1975'], ['Serra', 'Paolo', '12/12/1957'], ['Longo', 'Rita', '25/07/1944'], ['Monti', 'Sergio', '02/10/1966']];
/* n nome, dose, u unità, form, r via, cl classe per l'allergia, los sosia (LASA), lim limite scritto in prescrizione */
const RT = { os: B('per bocca|by mouth'), ev: B('endovenosa|intravenous'), im: B('intramuscolare|intramuscular'), sc: B('sottocutanea|subcutaneous') };
const DRUGS = [
  { n: B('amoxicillina|amoxicillin'), d: 500, alt: 1000, u: 'mg', f: B('compresse|tablets'), r: 'os', al: B('penicilline|penicillins') },
  { n: B('idrossizina|hydroxyzine'), d: 25, alt: 50, u: 'mg', f: B('compresse|tablets'), r: 'os', los: B('idralazina|hydralazine') },
  { n: B('prednisolone|prednisolone'), d: 5, alt: 25, u: 'mg', f: B('compresse|tablets'), r: 'os', los: B('prednisone|prednisone') },
  { n: B('metoprololo|metoprolol'), d: 50, alt: 100, u: 'mg', f: B('compresse|tablets'), r: 'os', lim: [B('non dare se la frequenza cardiaca è sotto 50|withhold if heart rate is below 50'), B('Polso ora: 44|Pulse now: 44'), B('Polso ora: 72|Pulse now: 72')] },
  { n: B('cefazolina|cefazolin'), d: 1000, alt: 2000, u: 'mg', f: B('flacone|vial'), r: 'ev', los: B('ceftazidima|ceftazidime'), al: B('cefalosporine|cephalosporins') },
  { n: B('furosemide|furosemide'), d: 20, alt: 250, u: 'mg', f: B('fiala|ampoule'), r: 'ev', lim: [B('non dare se la sistolica è sotto 100|withhold if systolic is below 100'), B('Pressione ora: 86/50|Pressure now: 86/50'), B('Pressione ora: 128/74|Pressure now: 128/74')] },
  { n: B('dopamina|dopamine'), d: 200, alt: 40, u: 'mg', f: B('fiala|ampoule'), r: 'ev', los: B('dobutamina|dobutamine') },
  { n: B('morfina|morphine'), d: 10, alt: 50, u: 'mg', f: B('fiala|ampoule'), r: 'sc', lim: [B('non dare se il respiro è sotto 10|withhold if breathing is below 10'), B('Atti respiratori ora: 8|Breaths now: 8'), B('Atti respiratori ora: 16|Breaths now: 16')] },
  { n: B('ketoprofene|ketoprofen'), d: 100, alt: 200, u: 'mg', f: B('fiala|ampoule'), r: 'im', al: B('antinfiammatori non steroidei|non-steroidal anti-inflammatories') },
  { n: B('lamotrigina|lamotrigine'), d: 25, alt: 100, u: 'mg', f: B('compresse|tablets'), r: 'os', los: B('lamivudina|lamivudine') }
];
/* errori possibili: opzione da scegliere e perché */
const ERR = {
  ok: { n: B('Tutto coincide: posso somministrare|Everything matches: I can give it'), w: B('Persona, farmaco, dose, via, ora, scadenza e allergie coincidono. Resta da spiegare, dare, osservare e firmare.|Person, drug, dose, route, time, expiry and allergies all match. What remains is to explain, give, watch and sign.') },
  pat: { n: B('Persona sbagliata|Wrong person'), w: B('Il braccialetto non è della persona in prescrizione: stesso cognome, altro nome e altra data di nascita. Chiedi sempre «come si chiama? quando è nato?», non «lei è il signor…?».|The wristband is not that of the prescribed person: same surname, different name and birth date. Always ask "what is your name? when were you born?", not "are you Mr…?".') },
  drug: { n: B('Farmaco sbagliato|Wrong drug'), w: B('È un farmaco «sosia»: nome simile, effetto diverso. Leggi il nome per intero almeno tre volte: quando prendi, quando prepari, quando riponi.|It is a "look-alike, sound-alike" drug: similar name, different effect. Read the full name at least three times: when you pick, prepare and put away.') },
  dose: { n: B('Dosaggio della confezione diverso|Different package strength'), w: B('Il nome è giusto, la quantità in ogni unità no. Ricalcola o cerca la confezione corretta.|The name is right, the amount in each unit is not. Recalculate or find the right package.') },
  route: { n: B('Via di somministrazione non compatibile|Incompatible route'), w: B('La confezione non è fatta per la via prescritta. Una formulazione sbagliata in vena può uccidere: si chiama il medico o la farmacia.|The package is not made for the prescribed route. The wrong formulation in a vein can kill: call the doctor or the pharmacy.') },
  time: { n: B('Dose già somministrata|Dose already given'), w: B('La firma delle 08:00 c\'è già: ti ha preceduto un collega. Ecco perché si firma subito dopo, mai prima e mai a fine turno.|The 08:00 signature is already there: a colleague got there first. This is why you sign right after giving, never before and never at the end of the shift.') },
  exp: { n: B('Farmaco scaduto|Expired drug'), w: B('La scadenza è passata: si scarta secondo procedura e si controlla il resto della scorta.|The expiry date has passed: discard according to procedure and check the rest of the stock.') },
  all: { n: B('Allergia nota|Known allergy'), w: B('L\'allergia è scritta sul braccialetto. Non si somministra: si avvisa chi ha prescritto. Chiedi sempre anche alla persona che cosa le è successo.|The allergy is on the wristband. Do not give: tell the prescriber. Always ask the person too, and what happened to them.') },
  inc: { n: B('Prescrizione incompleta|Incomplete prescription'), w: B('Manca un elemento essenziale. Non si completa a memoria né «come al solito»: si chiama il medico.|An essential element is missing. Do not fill it in from memory or "as usual": call the doctor.') },
  obs: { n: B('Parametro fuori dal limite prescritto|Vital sign outside the prescribed limit'), w: B('La prescrizione pone una condizione e oggi non è rispettata. Non dare, avvisa il medico e scrivi perché.|The prescription sets a condition and today it is not met. Do not give, tell the doctor and write down why.') }
};
/* genera una situazione; e = errore voluto */
function mkCase(e) {
  let L = DRUGS; if (e === 'drug') L = L.filter(d => d.los); if (e === 'all') L = L.filter(d => d.al); if (e === 'obs') L = L.filter(d => d.lim); const d = P(L), p = P(PEOPLE), q = P(PEOPLE.filter(x => x !== p)), id = String(R(410000, 989999));
  const c = { e, d, name: `${p[0]} ${p[1]}`, dob: p[2], id, dose: d.d, route: RT[d.r], sign: true, given: false, al: two('—'), lim: d.lim ? d.lim[0] : null, obs: d.lim ? d.lim[2] : null,
    band: { name: `${p[0]} ${p[1]}`, dob: p[2], id, al: B('nessuna nota|none known') }, pack: { n: d.n, s: d.d, f: d.f, r: RT[d.r], exp: `0${R(1, 9)}/${R(2027, 2029)}` }, bad: [] };
  if (e === 'pat') { c.band.name = `${p[0]} ${q[1]}`; c.band.dob = q[2]; c.band.id = String(+id + R(7, 900)); c.bad = ['b.name', 'b.dob', 'b.id', 'r.name', 'r.dob', 'r.id']; }
  if (e === 'drug') { c.pack.n = d.los; c.bad = ['p.n', 'r.n']; }
  if (e === 'dose') { c.pack.s = d.alt; c.bad = ['p.s', 'r.dose']; }
  if (e === 'route') { c.pack.r = d.r === 'os' ? RT.os : B('SOLO intramuscolare|intramuscular ONLY'); if (d.r === 'os') c.route = RT.ev; if (d.r === 'im') { c.pack.r = B('SOLO endovenosa|intravenous ONLY'); } c.bad = ['p.r', 'r.route']; }
  if (e === 'time') { c.given = true; c.bad = ['r.given']; }
  if (e === 'exp') { c.pack.exp = `0${R(1, 9)}/${R(2024, 2025)}`; c.bad = ['p.exp']; }
  if (e === 'all') { c.band.al = d.al; c.bad = ['b.al', 'p.n']; }
  if (e === 'inc') { const k = P(['dose', 'route', 'sign']); c.miss = k; if (k === 'sign') c.sign = false; else c[k] = null; c.bad = ['r.' + k]; }
  if (e === 'obs') { c.obs = d.lim[1]; c.bad = ['r.lim', 'o']; }
  return c;
}

/* ---------- percorso sicuro ---------- */
const PATH = [
  ['Leggere la prescrizione completa e firmata|Read the complete, signed prescription', 'Persona, farmaco, dose, via, ora, firma: se manca un pezzo ci si ferma qui.|Person, drug, dose, route, time, signature: if a piece is missing you stop here.'],
  ['Igiene delle mani e piano di lavoro pulito, senza interruzioni|Hand hygiene and a clean work surface, without interruptions', 'Le interruzioni sono una causa riconosciuta di errore.|Interruptions are a recognised cause of error.'],
  ['Prendere il farmaco e confrontarlo con la prescrizione|Pick the drug and compare it with the prescription', 'Primo controllo dell\'etichetta: nome, dosaggio, via, scadenza.|First label check: name, strength, route, expiry.'],
  ['Calcolare e preparare la dose, una persona alla volta|Calculate and prepare the dose, one person at a time', 'Secondo controllo; se è ad alto rischio, doppio controllo indipendente.|Second check; if high-risk, independent double check.'],
  ['Etichettare ciò che si è preparato|Label what has been prepared', 'Una siringa senza etichetta è una siringa da buttare.|A syringe without a label is a syringe to throw away.'],
  ['Al letto: chiedere nome e data di nascita e leggere il braccialetto|At the bedside: ask name and birth date and read the wristband', 'Domanda aperta, risposta della persona, confronto con la prescrizione.|Open question, the person answers, compare with the prescription.'],
  ['Chiedere delle allergie e spiegare che cosa si dà e perché|Ask about allergies and explain what you are giving and why', 'La persona informata è l\'ultima barriera: «questa pastiglia non è la mia» va ascoltato.|An informed person is the last barrier: "this is not my tablet" must be listened to.'],
  ['Somministrare e restare finché ha assunto il farmaco|Give it and stay until the drug has been taken', 'Mai lasciare farmaci sul comodino.|Never leave medicines on the bedside table.'],
  ['Registrare e firmare subito|Record and sign at once', 'Chi arriva dopo deve sapere che è già stato dato.|Whoever comes next must know it has already been given.'],
  ['Tornare a controllare l\'effetto|Come back to check the effect', 'Dolore passato? Pressione scesa? Reazioni? Senza verifica la cura non è finita.|Pain gone? Pressure down? Reactions? Without checking, care is not finished.']
].map(([a, b]) => [...B(a), ...B(b)]);

/* ---------- vie parenterali: profondità in mm; pelle 2 mm ---------- */
const SKIN = 2;
const NR = {
  id: { n: B('Intradermica|Intradermal'), ang: [5, 15], d: B('Nel derma, quasi piatta: deve comparire un ponfo. Test cutanei. Assorbimento lentissimo.|Into the dermis, almost flat: a bleb must appear. Skin tests. Very slow absorption.') },
  sc: { n: B('Sottocutanea|Subcutaneous'), ang: [45, 90], d: B('Nel grasso sotto la pelle: insulina, anticoagulanti, alcuni vaccini. A 45° con aghi lunghi, a 90° con quelli corti.|Into the fat under the skin: insulin, anticoagulants, some vaccines. At 45° with longer needles, 90° with short ones.') },
  im: { n: B('Intramuscolare|Intramuscular'), ang: [80, 90], d: B('Nel muscolo, a 90°: più sangue, assorbimento più rapido. L\'ago deve superare tutto il grasso.|Into muscle, at 90°: more blood, faster absorption. The needle must get past all the fat.') }
};
const BODY = [{ n: B('Magra|Slim'), f: 5 }, { n: B('Media|Average'), f: 13 }, { n: B('Robusta|Large'), f: 27 }];

/* ---------- sedi: posizione sul disegno (fronte 0–300, retro 300–600) ---------- */
const SITES = {
  del: { n: B('Deltoide|Deltoid'), xy: [[88, 152], [512, 152]], r: ['im'], d: B('2–3 dita sotto l\'acromion, al centro del muscolo. Comodo, ma piccolo: solo piccoli volumi. È la sede dei vaccini nell\'adulto.|2–3 fingers below the acromion, in the middle of the muscle. Handy but small: small volumes only. The site for vaccines in adults.') },
  vas: { n: B('Vasto laterale della coscia|Vastus lateralis of the thigh'), xy: [[110, 400]], r: ['im'], d: B('Terzo medio della faccia laterale della coscia. Prima scelta nel lattante; utile anche negli adulti.|Middle third of the outer thigh. First choice in infants; useful in adults too.') },
  vg: { n: B('Ventrogluteale|Ventrogluteal'), xy: [[102, 298]], r: ['im'], d: B('Tra spina iliaca, cresta iliaca e trocantere: muscolo spesso, lontano dal nervo sciatico. Preferita dalla letteratura per l\'adulto. In 3D nel modulo Accessi e procedure.|Between iliac spine, iliac crest and trochanter: thick muscle, away from the sciatic nerve. Preferred in the literature for adults. In 3D in the Access and procedures module.') },
  dg: { n: B('Dorsogluteale|Dorsogluteal'), xy: [[418, 302]], r: ['im'], bad: 1, d: B('Le lesioni del nervo sciatico da iniezione sono legate a questa sede. Se il tuo protocollo la ammette, solo il quadrante superiore esterno, e con conoscenza dell\'anatomia.|Sciatic nerve injuries from injections are linked to this site. If your protocol allows it, only the upper outer quadrant, and knowing the anatomy.') },
  add: { n: B('Addome|Abdomen'), xy: [[128, 262], [172, 262]], r: ['sc'], d: B('Lontano dall\'ombelico e da cicatrici. Assorbimento rapido e costante: anticoagulanti e insulina.|Away from the navel and scars. Fast, steady absorption: anticoagulants and insulin.') },
  arm: { n: B('Retro del braccio|Back of the arm'), xy: [[494, 190]], r: ['sc'], d: B('Parte esterna e posteriore. Comoda se lo fa un\'altra persona.|Outer back part. Convenient when someone else does it.') },
  thi: { n: B('Faccia anteriore della coscia|Front of the thigh'), xy: [[134, 420]], r: ['sc'], d: B('Facile da raggiungere da soli. Per l\'insulina umana l\'assorbimento è più lento che nell\'addome.|Easy to reach by yourself. For human insulin absorption is slower than in the abdomen.') },
  fore: { n: B('Faccia interna dell\'avambraccio|Inner forearm'), xy: [[62, 262]], r: ['id'], d: B('Pelle sottile e chiara, il ponfo si legge bene: test cutanei.|Thin, light skin where the bleb reads well: skin tests.') }
};
const SQ = [
  ['Vaccino intramuscolare a un adulto|Intramuscular vaccine for an adult', 'del', ['vas2', 'dg', 'add'], 'Deltoide: è la sede raccomandata per i vaccini nell\'adulto.|Deltoid: the recommended site for vaccines in adults.'],
  ['Vaccino intramuscolare a un lattante di 3 mesi|Intramuscular vaccine for a 3-month-old', 'vas', ['del', 'dg', 'fore'], 'Il deltoide è troppo piccolo: si usa la faccia laterale della coscia.|The deltoid is too small: use the outer thigh.'],
  ['Intramuscolare di 4 mL in un adulto|4 mL intramuscular injection in an adult', 'vg', ['del', 'fore', 'arm'], 'Serve un muscolo grande lontano da nervi e grossi vasi. Verifica il volume massimo nel tuo protocollo.|You need a large muscle away from nerves and big vessels. Check the maximum volume in your protocol.'],
  ['Anticoagulante sottocutaneo|Subcutaneous anticoagulant', 'add', ['del', 'fore', 'dg'], 'Addome, lontano dall\'ombelico; non massaggiare dopo.|Abdomen, away from the navel; do not massage afterwards.'],
  ['Test cutaneo alla tubercolina|Tuberculin skin test', 'fore', ['add', 'del', 'thi'], 'Intradermica, dove il ponfo si vede e si misura.|Intradermal, where the bleb can be seen and measured.'],
  ['Insulina prima di pranzo, persona che la fa da sola|Insulin before lunch, self-injected', 'add', ['arm', 'del', 'vg'], 'Facile da raggiungere e con assorbimento rapido. Ruotare i punti.|Easy to reach and fast absorption. Rotate the points.'],
  ['Quale sede è legata alle lesioni del nervo sciatico?|Which site is linked to sciatic nerve injuries?', 'dg', ['vg', 'vas', 'del'], 'La dorsogluteale: il nervo passa vicino al quadrante inferiore interno.|The dorsogluteal: the nerve runs near the lower inner quadrant.'],
  ['Sottocutanea fatta dall\'infermiere, addome pieno di cicatrici|Subcutaneous by the nurse, abdomen full of scars', 'arm', ['del', 'fore', 'dg'], 'Il retro del braccio è un\'alternativa; anche la coscia va bene.|The back of the arm is an alternative; the thigh is fine too.']
];

/* ---------- APP ---------- */
const V = { rs: 'needle', nr: 'sc', bd: 1, len: 13, ang: 45, ins: 13, site: 'del', shot: null, cur: 'all' };
const APP = {
  key: 'meds', icon: '💊', title: B('Somministrare i farmaci|Giving medicines'),
  tabs: { check: B('Trova l\'errore|Find the error'), path: B('Percorso sicuro|Safe path'), route: B('Ago e vie|Needle and routes'), sites: B('Sedi|Sites') }, order: ['check', 'path', 'route', 'sites'],
  intro: B('Hai in mano una prescrizione, un braccialetto e una confezione. Coincidono? A volte sì, a volte no, e tocca a te accorgertene prima che il farmaco arrivi alla persona. Poi provi angolo e profondità dell\'ago nel tessuto e scegli la sede giusta.|You hold a prescription, a wristband and a package. Do they match? Sometimes yes, sometimes no, and it is up to you to notice before the drug reaches the person. Then you try needle angle and depth in the tissue and choose the right site.'),
  cards: [['check', B('Situazioni sempre nuove con un errore nascosto, o nessuno|Ever-new situations with one hidden error, or none')], ['path', B('10 passi dalla prescrizione alla verifica|10 steps from prescription to follow-up')], ['route', B('Dove arriva la punta, e quanto in fretta agisce|Where the tip lands, and how fast it works')], ['sites', B('8 sedi e quando usarle|8 sites and when to use them')], ['cases', B('4 casi clinici|4 clinical cases')], ['manual', B('7 capitoli|7 chapters')]],
  foot: Care.foot(B('Persone, prescrizioni e confezioni sono inventate. I tempi di assorbimento e gli spessori sono schematici; volumi massimi, lunghezza dell\'ago e sedi ammesse cambiano con il farmaco e con la sede di lavoro.|People, prescriptions and packages are invented. Absorption times and thicknesses are schematic; maximum volumes, needle length and allowed sites depend on the drug and the workplace.'), [
    [B('Ministero della Salute, Raccomandazioni n. 7 (errori in terapia) e n. 12 (farmaci LASA)|Italian Ministry of Health, Recommendations no. 7 (medication errors) and no. 12 (look-alike sound-alike drugs)'), 'https://www.amministrazioneincammino.luiss.it/wp-content/uploads/2010/10/Raccomandazioni-Miniatro-della-Salute.pdf'],
    [B('CDC: somministrazione dei vaccini, sedi e angoli|CDC: vaccine administration, sites and angles'), 'https://www.cdc.gov/vaccines/hcp/imz-best-practices/vaccine-administration.html'],
    ['Small SP. Preventing sciatic nerve injury from intramuscular injections. J Adv Nurs 2004;47:287–296 (PubMed)', 'https://doi.org/10.1111/j.1365-2648.2004.03092.x'],
    ['Brown J et al. The dorso-ventro debate. Br J Nurs 2015;24:1132–1139 (PubMed)', 'https://doi.org/10.12968/bjon.2015.24.22.1132']
  ], ['25/12/2026', '25 December 2026']),
  action(k, v) { if (k === 'demo') { V.demo = v || null; V.dc = v ? mkCase(v) : null; } else if (k === 'nr') { V.nr = v; } else if (['len', 'ang', 'ins', 'bd'].includes(k)) V[k] = +v; else if (k === 'rs') V.rs = v; else if (k === 'site') { V.site = v; V.sq = 0; } else if (k === 'sq') V.sq = +v; },
  leave() { V.demo = null; }, views: {}
};
const LESSONS = [
  Care.L('m1', 'Tre documenti, una persona|Three documents, one person', [
    ['tab=check;demo=ok', 'Prima di dare un farmaco hai davanti tre cose: la *prescrizione*, il *braccialetto* e la *confezione*. Il tuo lavoro è un confronto: devono raccontare la stessa storia.|Before giving a drug you have three things in front of you: the *prescription*, the *wristband* and the *package*. Your job is a comparison: they must tell the same story.'],
    ['demo=pat', 'Stesso cognome, stessa stanza, persona diversa. Per questo si chiede *«come si chiama? quando è nato?»* e si legge il braccialetto. Mai il numero di letto: i letti si spostano.|Same surname, same room, different person. That is why you ask *"what is your name? when were you born?"* and read the wristband. Never the bed number: beds move.'],
    ['demo=drug', 'Nomi che si somigliano, scatole che si somigliano: sono i farmaci *LASA*. L\'occhio legge quello che si aspetta. Leggi il nome fino in fondo, tre volte.|Names that look alike, boxes that look alike: these are *LASA* drugs. The eye reads what it expects. Read the name to the end, three times.'],
    ['demo=all', 'L\'allergia si cerca in tre posti: cartella, braccialetto e *voce della persona*. E si chiede che cosa è successo: un mal di stomaco non è un\'allergia, un gonfiore della lingua sì.|Look for allergies in three places: notes, wristband and *the person\'s own words*. And ask what happened: an upset stomach is not an allergy, a swollen tongue is.'],
    ['demo=inc', 'Una prescrizione senza dose, via o firma *non è una prescrizione*. Non si completa per esperienza: si chiama chi l\'ha scritta.|A prescription without dose, route or signature *is not a prescription*. You do not fill it in from experience: you call whoever wrote it.']]),
  Care.L('m2', 'Il percorso che protegge|The path that protects', [
    ['tab=path', 'Quasi nessun errore nasce da ignoranza: nasce da *fretta, interruzioni e abitudine*. Un percorso sempre uguale protegge anche nelle giornate storte.|Almost no error comes from ignorance: it comes from *haste, interruptions and habit*. A path that is always the same protects you even on bad days.'],
    ['tab=path', 'Una persona alla volta, dalla prescrizione alla firma. Chi prepara somministra, e *chi somministra firma, subito dopo*. Non prima, perché potrebbe vomitare o rifiutare. Non a fine turno, perché qualcuno potrebbe ripetere la dose.|One person at a time, from prescription to signature. Whoever prepares gives, and *whoever gives signs, right after*. Not before, because the person may vomit or refuse. Not at the end of the shift, because someone might repeat the dose.'],
    ['tab=path', 'Se la persona dice «di solito è bianca, questa è rosa», *fermati e ricontrolla*. È il controllo più sottovalutato del mondo, ed è gratis.|If the person says "it is usually white, this one is pink", *stop and recheck*. It is the most underrated check in the world, and it is free.'],
    ['tab=path', 'E se rifiuta? È un suo diritto. Ascolta il motivo, spiega, avvisa il medico, scrivi. *Mai nascondere un farmaco nel cibo* di nascosto.|And if they refuse? It is their right. Listen to the reason, explain, tell the doctor, write it down. *Never hide a drug in food* secretly.']]),
  Care.L('m3', 'Dove arriva la punta dell\'ago|Where the needle tip lands', [
    ['tab=route;nr=id;bd=1;len=13;ang=10;ins=6', 'Tre strati: pelle, grasso, muscolo. L\'*intradermica* si ferma nel primo: ago quasi piatto, tra 5 e 15 gradi, e deve comparire un ponfo.|Three layers: skin, fat, muscle. An *intradermal* injection stops in the first: needle almost flat, 5 to 15 degrees, and a bleb must appear.'],
    ['nr=sc;len=13;ang=45;ins=13', 'La *sottocutanea* si ferma nel grasso: a 45 gradi con un ago lungo, a 90 con quelli corti da insulina. Poco sangue, assorbimento lento e costante.|A *subcutaneous* injection stops in the fat: at 45 degrees with a longer needle, at 90 with short insulin ones. Little blood, slow and steady absorption.'],
    ['nr=im;len=25;ang=90;ins=25', 'L\'*intramuscolare* attraversa tutto il grasso, a 90 gradi. Il muscolo è ricco di sangue: il farmaco parte prima.|An *intramuscular* injection crosses all the fat, at 90 degrees. Muscle is rich in blood: the drug gets going sooner.'],
    ['bd=2;nr=im;len=25;ang=90;ins=25', 'Stesso ago, persona più robusta: la punta resta nel grasso e l\'intramuscolare *diventa sottocutanea*. La lunghezza dell\'ago si sceglie guardando la persona, non il cassetto.|Same needle, larger person: the tip stays in the fat and the intramuscular injection *becomes subcutaneous*. Needle length is chosen by looking at the person, not the drawer.'],
    ['rs=curve', 'La via decide quanto in fretta agisce: in vena subito, poi muscolo, sottocute, bocca. Più è veloce, *meno tempo hai per rimediare* a un errore. E per bocca una parte si perde nel fegato prima di arrivare.|The route decides how fast it acts: in a vein at once, then muscle, subcutaneous, mouth. The faster it is, *the less time you have to fix* a mistake. And by mouth part is lost in the liver before it arrives.']]),
  Care.L('m4', 'Scegliere la sede|Choosing the site', [
    ['tab=sites;site=del', 'Il *deltoide* è comodo ma piccolo: vaccini e piccoli volumi. Si trova due o tre dita sotto l\'osso della spalla: più in alto colpisci l\'articolazione, più in basso il nervo radiale.|The *deltoid* is handy but small: vaccines and small volumes. It is two or three fingers below the shoulder bone: higher you hit the joint, lower the radial nerve.'],
    ['site=vg', 'Per volumi maggiori la letteratura preferisce la sede *ventrogluteale*: muscolo spesso, lontana da nervi e grossi vasi. La puoi provare in 3D nel modulo Accessi e procedure.|For larger volumes the literature prefers the *ventrogluteal* site: thick muscle, away from nerves and large vessels. You can try it in 3D in the Access and procedures module.'],
    ['site=dg', 'La *dorsogluteale*, la classica «puntura nel sedere», è la sede legata alle lesioni del nervo sciatico. Per gli adulti il dibattito è ancora aperto: segui il protocollo, e se hai scelta preferisci un\'altra sede.|The *dorsogluteal* site, the classic "jab in the bottom", is the one linked to sciatic nerve injuries. For adults the debate is still open: follow your protocol, and if you have a choice prefer another site.'],
    ['site=add', 'Per la sottocutanea: addome, retro del braccio, coscia. *Ruota i punti*, evita lividi, noduli e cicatrici. Dopo un anticoagulante non si massaggia: si fa solo un livido più grande.|For subcutaneous injections: abdomen, back of the arm, thigh. *Rotate the points*, avoid bruises, lumps and scars. After an anticoagulant do not massage: you only make a bigger bruise.']])
];

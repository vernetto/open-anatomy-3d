/* Accessi e procedure – contenuti didattici (italiano e inglese).
   Le indicazioni seguono le linee guida citate in ogni procedura; vanno allineate ai protocolli della propria sede. */
window.VAP = window.VAP || {};
(function () {
  const L = VAP.L;

  VAP.ui = {
    title: L('Accessi e procedure', 'Access & procedures'),
    subtitle: L("l'anatomia vista dalle mani dell'infermiere", "anatomy through the nurse's hands"),
    footer: L("Strumento didattico: anatomia reale da Z-Anatomy/BodyParts3D, cute e sottocute ricostruiti, forze e tempi semplificati. Non sostituisce l'esercitazione su manichino né la supervisione in tirocinio; seguire i protocolli della propria sede.",
      'Teaching tool: real anatomy from Z-Anatomy/BodyParts3D, reconstructed skin and fat, simplified forces and timings. It does not replace manikin practice or supervision on placement; follow your local protocols.'),
    steps: [L('Inizio', 'Start'), L('1 · Preparazione', '1 · Preparation'), L('2 · Anatomia', '2 · Anatomy'), L('3 · Procedura', '3 · Procedure'), L('4 · Valutazione', '4 · Assessment')],
    heroTitle: L("Muovi l'ago o la sonda sul corpo trasparente: vedi che cosa attraversi", 'Move the needle or the tube on a see-through body: watch what you go through'),
    heroText: L("Quattro procedure del tirocinio, sull'anatomia reale di un corpo umano in 3D. Scegli il punto, l'angolo e la profondità: il simulatore mostra strato per strato cute, sottocute, fascia, muscolo, vene, arterie e nervi. Se sbagli punto o angolo, colpisci il nervo, l'arteria o l'osso, e capisci perché.",
      'Four placement procedures on the real anatomy of a 3D human body. Choose the point, the angle and the depth: the simulator shows layer by layer skin, fat, fascia, muscle, veins, arteries and nerves. Pick the wrong point or angle and you hit the nerve, the artery or the bone, and you see why.'),
    mode: L('Modalità', 'Mode'), training: L('Allenamento', 'Training'), exam: L('Esame', 'Exam'),
    trainingHint: L('verifiche immediate, linea di mira e distanze dai pericoli', 'immediate checks, aiming line and distances from danger'),
    examHint: L('nessun aiuto: il risultato arriva alla fine', 'no help: you see the result at the end'),
    skipPrep: L('Salta la preparazione (vai diretto all\'anatomia e alla procedura)', 'Skip the preparation (go straight to anatomy and procedure)'),
    start: L('Inizia', 'Start'), next: L('Avanti', 'Next'), back: L('Indietro', 'Back'), confirm: L('Conferma', 'Confirm'), check: L('Verifica', 'Check'),
    retry: L('Riprova', 'Try again'), home: L('Torna alla scelta della procedura', 'Back to the procedure list'), print: L('Stampa / PDF', 'Print / PDF'),
    toProcedure: L('Vai alla procedura', 'Go to the procedure'), toAssessment: L('Vai alla valutazione', 'Go to the assessment'),
    equipment: L('Materiale', 'Equipment'), sequence: L('Sequenza', 'Sequence'),
    equipIntro: L('Seleziona tutto il materiale che serve, e niente altro.', 'Select all the equipment you need, and nothing else.'),
    seqIntro: L('Componi la sequenza: clicca le azioni nell\'ordine giusto (puoi riordinarle con ▲ ▼). Alcune azioni sono sbagliate: lasciale fuori.', 'Build the sequence: click the actions in the right order (reorder them with ▲ ▼). Some actions are wrong: leave them out.'),
    seqEmpty: L('Clicca le azioni qui sotto per aggiungerle.', 'Click the actions below to add them.'),
    feedback: L('Verifica', 'Check'), complete: L('Materiale completo e corretto.', 'Equipment complete and correct.'),
    missing: L('Manca', 'Missing'), wrong: L('Non serve / sbagliato', 'Not needed / wrong'),
    seqOk: L('Sequenza corretta.', 'Correct sequence.'), seqPos: L('fuori posto', 'out of place'), seqMissing: L('manca', 'missing'), seqWrong: L('azione sbagliata', 'wrong action'),
    layers: L('Strati e strutture', 'Layers and structures'), skinOp: L('Cute', 'Skin'), muscleOp: L('Muscoli', 'Muscles'),
    bones: L('Ossa', 'Bones'), vessels: L('Vasi', 'Vessels'), nerves: L('Nervi', 'Nerves'), labels: L('Etichette', 'Labels'),
    keyStructures: L('Strutture chiave', 'Key structures'), target: L('bersaglio', 'target'), danger: L('pericolo', 'danger'), landmark: L('punto di repere', 'landmark'),
    clickToShow: L('Clicca una struttura per evidenziarla; trascina per ruotare, rotella per lo zoom, tasto destro per spostare.', 'Click a structure to highlight it; drag to rotate, wheel to zoom, right button to pan.'),
    views: L('Viste', 'Views'), reset: L('Vista iniziale', 'Initial view'),
    crossed: L('Che cosa attraversi', 'What you go through'), ahead: L('Se continui', 'If you go on'), tipIn: L('Punta in', 'Tip in'),
    nearest: L('Distanze dalla punta', 'Distances from the tip'), depth: L('Profondità', 'Depth'), angle: L('Angolo con la cute', 'Angle to the skin'),
    direction: L('Direzione', 'Direction'), push: L('▲ Avanza', '▲ Advance'), pull: L('▼ Ritira', '▼ Withdraw'), withdrawAll: L('Estrai l\'ago', 'Remove the needle'),
    pickSite: L('Clicca sulla cute per scegliere il punto d\'ingresso.', 'Click on the skin to choose the entry point.'),
    dragHint: L('Trascina su/giù per avanzare o ritirare · rotella · frecce ↑ ↓', 'Drag up/down to advance or withdraw · wheel · ↑ ↓ keys'),
    rotateHint: L('Trascina per ruotare la vista · rotella per lo zoom', 'Drag to rotate the view · wheel to zoom'),
    attempts: L('Tentativi', 'Attempts'), score: L('Punteggio', 'Score'), errors: L('Errori critici', 'Critical errors'), notes: L('Osservazioni', 'Observations'),
    passed: L('Superata', 'Passed'), failed: L('Da ripetere', 'To repeat'), history: L('Prove precedenti', 'Previous attempts'),
    area: L('Area', 'Area'), points: L('Punti', 'Points'), keyPoints: L('Punti chiave', 'Key points'), references: L('Fonti', 'Sources'),
    mm: 'mm', none: L('nessuno', 'none'), skin: L('Cute', 'Skin'), fat: L('Sottocute (adipe)', 'Subcutaneous fat'),
    fascia: L('Fascia profonda', 'Deep fascia'), lumen: L('lume', 'lumen'),
    habitus: L('Corporatura del paziente', "Patient's build"), lean: L('magra', 'lean'), average: L('media', 'average'), obese: L('obesa', 'obese'),
    needleLen: L('Lunghezza dell\'ago', 'Needle length'), whyItMatters: L('Perché conta', 'Why it matters'),
    credits: L('Crediti delle immagini', 'Image credits'), anatomyCredit: L('Anatomia: Z-Anatomy (CC BY-SA 4.0), da BodyParts3D © DBCLS (CC BY-SA 2.1 JP). Cute e sottocute ricostruiti.', 'Anatomy: Z-Anatomy (CC BY-SA 4.0), from BodyParts3D © DBCLS (CC BY-SA 2.1 JP). Skin and fat reconstructed.'),
    noWebgl: L('Il browser non supporta WebGL: la vista 3D non è disponibile.', 'Your browser does not support WebGL: the 3D view is not available.'),
    prepDone: L('Preparazione completata.', 'Preparation complete.'),
    anatomyGo: L('Ho capito l\'anatomia: vai alla procedura', 'I understand the anatomy: go to the procedure'),
  };

  /* classi delle strutture -> nome dello strato */
  VAP.clsName = {
    skin: L('Cute', 'Skin'), fat: L('Sottocute', 'Subcutaneous fat'), muscle: L('Muscolo', 'Muscle'), tendon: L('Tendine', 'Tendon'),
    bone: L('Osso', 'Bone'), cartilage: L('Cartilagine', 'Cartilage'), artery: L('Arteria', 'Artery'), vein: L('Vena', 'Vein'), nerve: L('Nervo', 'Nerve'),
    gut: L('Tubo digerente', 'Digestive tract'), airway: L('Vie aeree', 'Airway'), lung: L('Polmone', 'Lung'), organ: L('Organo', 'Organ'),
  };

  /* ================= PROCEDURE ================= */
  VAP.procs = {};

  /* ---------- 1. Prelievo venoso ---------- */
  VAP.procs.venipuncture = {
    id: 'venipuncture', region: 'arm', icon: '🩸', color: '#2f5fc0',
    title: L('Prelievo venoso', 'Venepuncture'),
    tagline: L('Fossa antecubitale: vena mediana del gomito, cefalica, basilica. Arteria brachiale e nervo mediano a pochi millimetri.', 'Antecubital fossa: median cubital, cephalic and basilic veins. Brachial artery and median nerve a few millimetres away.'),
    scenario: {
      title: L('Sig.ra Anna, 58 anni – esami del sangue programmati', 'Mrs Anna, 58 – routine blood tests'),
      text: L("Ricoverata in medicina. Sono prescritti emocromo, PT/INR, glicemia, elettroliti e funzionalità renale. Braccio sinistro senza fistole, cateteri né linfedema; non assume anticoagulanti. È un po' ansiosa: ha già avuto un livido dopo un prelievo.",
        'Admitted to a medical ward. Full blood count, PT/INR, glucose, electrolytes and renal function are prescribed. Left arm: no fistula, line or lymphoedema; no anticoagulants. She is a little anxious: she had a bruise after a previous blood test.'),
    },
    equipment: [
      { id: 'gloves', ok: true, photo: 'gloves_ns', label: L('Guanti monouso non sterili', 'Non-sterile disposable gloves') },
      { id: 'tourniquet', ok: true, photo: 'tourniquet', label: L('Laccio emostatico (monouso o pulito)', 'Tourniquet (single-use or clean)') },
      { id: 'alcohol', ok: true, photo: 'swab', label: L('Antisettico cutaneo: alcol 70% o clorexidina 2% in alcol', 'Skin antiseptic: 70% alcohol or 2% chlorhexidine in alcohol') },
      { id: 'holder', ok: true, photo: 'holder', label: L('Ago 21 G con camicia (sistema sottovuoto)', '21 G needle with holder (vacuum system)') },
      { id: 'tubes', ok: true, photo: 'tubes', label: L('Provette prescritte, etichette e richiesta', 'Prescribed tubes, labels and request form') },
      { id: 'gauze', ok: true, photo: 'gauze', label: L('Garze sterili', 'Sterile gauze') },
      { id: 'plaster', ok: true, photo: 'plaster', label: L('Cerotto', 'Plaster') },
      { id: 'sharps', ok: true, photo: 'sharps', label: L('Contenitore per taglienti', 'Sharps container') },
      { id: 'pad', ok: true, photo: 'pad', label: L('Traversa / telino sotto il braccio', 'Pad under the arm') },
      { id: 'cannula', ok: false, photo: 'cannula', label: L('Ago cannula 14 G', '14 G cannula'), why: L('Calibro da infusione rapida: inutile e traumatico per un prelievo.', 'A rapid-infusion gauge: useless and traumatic for a blood test.') },
      { id: 'sterileg', ok: false, photo: 'gloves_s', label: L('Guanti sterili', 'Sterile gloves'), why: L('Il prelievo è una tecnica asettica «no touch»: bastano guanti puliti e non toccare il punto disinfettato.', 'Venepuncture is a no-touch aseptic technique: clean gloves are enough, as long as you do not touch the disinfected site.') },
      { id: 'cotton', ok: false, photo: 'cotton', label: L('Batuffolo di cotone', 'Cotton wool ball'), why: L('Lascia fibre nel foro e si attacca al coagulo: meglio una garza.', 'It leaves fibres in the puncture and sticks to the clot: use gauze.') },
      { id: 'syr50', ok: false, photo: 'syringe50', label: L('Siringa da 50 ml', '50 ml syringe'), why: L('Aspirazione troppo forte: emolisi e collasso della vena.', 'Too much suction: haemolysis and collapsed vein.') },
    ],
    sequence: {
      title: L('Sequenza del prelievo', 'Venepuncture sequence'),
      steps: [
        { id: 'id', label: L('Identifica la paziente (nome, data di nascita, braccialetto) e verifica la richiesta', 'Identify the patient (name, date of birth, wristband) and check the request') },
        { id: 'explain', label: L('Spiega la procedura e chiedi il consenso; chiedi di allergie, svenimenti, anticoagulanti', 'Explain and obtain consent; ask about allergies, fainting, anticoagulants') },
        { id: 'hands', label: L('Igiene delle mani, guanti', 'Hand hygiene, gloves') },
        { id: 'tq', label: L('Laccio 7–10 cm sopra il punto, per non più di 1 minuto', 'Tourniquet 7–10 cm above the site, for no more than 1 minute') },
        { id: 'palpate', label: L('Palpa e scegli la vena (preferibilmente la mediana del gomito)', 'Palpate and choose the vein (median cubital preferably)') },
        { id: 'disinfect', label: L('Disinfetta e lascia asciugare 30 s; non ripalpare', 'Disinfect and let dry for 30 s; do not palpate again') },
        { id: 'anchor', label: L('Tendi la cute sotto il punto per ancorare la vena', 'Pull the skin taut below the site to anchor the vein') },
        { id: 'insert', label: L('Inserisci l\'ago a 15–30°, bisello in alto, nella direzione della vena', 'Insert the needle at 15–30°, bevel up, along the vein') },
        { id: 'tubes', label: L('Riempi le provette nell\'ordine corretto, capovolgendole delicatamente', 'Fill the tubes in the correct order, inverting them gently') },
        { id: 'release', label: L('Rilascia il laccio prima di estrarre l\'ago', 'Release the tourniquet before removing the needle') },
        { id: 'remove', label: L('Estrai l\'ago, attiva la sicura, gettalo subito nei taglienti', 'Remove the needle, activate the safety device, discard it at once in the sharps bin') },
        { id: 'press', label: L('Comprimi con la garza 2–3 minuti a braccio disteso', 'Press with gauze for 2–3 minutes with the arm straight') },
        { id: 'label', label: L('Etichetta le provette davanti alla paziente', 'Label the tubes in front of the patient') },
      ],
      distractors: [
        { id: 'fist', label: L('Fai aprire e chiudere il pugno più volte per gonfiare la vena', 'Ask her to clench and open the fist repeatedly to fill the vein'), why: L('Il «pompaggio» del pugno libera potassio dai muscoli: falsa iperkaliemia.', 'Fist pumping releases potassium from muscle: spurious hyperkalaemia.') },
        { id: 'slap', label: L('Schiaffeggia la vena con forza', 'Slap the vein hard'), why: L('È doloroso e può causare ematoma; meglio braccio in declivio o calore.', 'It hurts and can cause bruising; let the arm hang down or apply warmth instead.') },
        { id: 'bend', label: L('Fai piegare il braccio sulla garza dopo il prelievo', 'Ask her to bend the arm over the gauze afterwards'), why: L('Piegare il gomito favorisce l\'ematoma: si comprime a braccio disteso.', 'Bending the elbow promotes bruising: press with the arm straight.') },
        { id: 'recap', label: L('Rincappuccia l\'ago con due mani', 'Recap the needle with both hands'), why: L('Prima causa di punture accidentali: mai rincappucciare.', 'Leading cause of needlestick injuries: never recap.') },
      ],
    },
    special: 'orderOfDraw',
    anatomy: {
      intro: L("Nella fossa antecubitale le vene superficiali corrono nel sottocute, sopra la fascia. La vena mediana del gomito incrocia obliquamente la fossa dalla cefalica (lato del pollice) alla basilica (lato del mignolo): è grossa, poco mobile e lontana dai nervi. Sotto la fascia, al centro, passano l'arteria brachiale e, medialmente a essa, il nervo mediano: la vena basilica e un ago troppo ripido o profondo li raggiungono.",
        'In the antecubital fossa the superficial veins run in the subcutaneous fat, above the fascia. The median cubital vein crosses the fossa obliquely from the cephalic vein (thumb side) to the basilic vein (little-finger side): it is large, fairly fixed and away from nerves. Beneath the fascia, in the middle, run the brachial artery and, medial to it, the median nerve: the basilic vein, or a needle that is too steep or too deep, gets close to them.'),
      structures: [
        { id: 'c1254', role: 'target', text: L('Prima scelta: grossa, ancorata dall\'aponeurosi bicipitale che la separa da arteria e nervo.', 'First choice: large, anchored, separated from the artery and nerve by the bicipital aponeurosis.') },
        { id: 'c1247', role: 'target', text: L('Seconda scelta, lato radiale. Vicino corre il nervo cutaneo laterale dell\'avambraccio.', 'Second choice, radial side. The lateral antebrachial cutaneous nerve runs close by.') },
        { id: 'c1257', role: 'danger', text: L('Ultima scelta: mobile, vicina all\'arteria brachiale e al nervo mediano e accompagnata dal nervo cutaneo mediale dell\'avambraccio.', 'Last choice: mobile, close to the brachial artery and median nerve, and accompanied by the medial antebrachial cutaneous nerve.') },
        { id: 'c1102', role: 'danger', text: L('Profonda, al centro della fossa, medialmente al tendine del bicipite: sangue rosso vivo e pulsante = puntura arteriosa.', 'Deep, in the middle of the fossa, medial to the biceps tendon: bright red, pulsatile blood = arterial puncture.') },
        { id: 'n1860', role: 'danger', text: L('Medialmente all\'arteria brachiale. Se lo tocchi: scossa elettrica verso le dita. Estrai subito l\'ago.', 'Medial to the brachial artery. If you touch it: an electric shock towards the fingers. Remove the needle at once.') },
        { id: 'n1803', role: 'danger', text: L('Ramo sensitivo del muscolocutaneo, accanto alla vena cefalica: parestesie sul lato radiale dell\'avambraccio.', 'Sensory branch of the musculocutaneous nerve, beside the cephalic vein: tingling on the radial side of the forearm.') },
        { id: 'n1829', role: 'danger', text: L('Accompagna la vena basilica nel sottocute.', 'Runs with the basilic vein in the subcutaneous fat.') },
        { id: 'm557', role: 'landmark', text: L('Il tendine del bicipite si palpa al centro della fossa: l\'arteria è subito medialmente.', 'The biceps tendon is felt in the middle of the fossa: the artery lies just medial to it.') },
      ],
      cards: [
        { svg: 'angles', title: L('Angoli d\'inserzione', 'Insertion angles'), text: L('Prelievo venoso 15–30°: abbastanza per entrare nella vena, non per attraversarla. Più ripido = trapassi la parete posteriore e vai verso arteria e nervo.', 'Venepuncture 15–30°: enough to enter the vein, not to go through it. Steeper = you pierce the back wall and head towards the artery and nerve.') },
        { svg: 'fossa', title: L('Lo schema a «M» della fossa', 'The «M» pattern of the fossa'), text: L('Le vene superficiali hanno molte varianti (a M, a H, a N). Cerca con le dita la più grossa e stabile, non quella più visibile.', 'Superficial veins vary a lot (M, H, N patterns). Feel for the largest and most stable vein, not the most visible one.') },
      ],
    },
    learn: [
      L('Ordine delle provette (CLSI GP41): emocolture → citrato (azzurro) → siero (rosso/oro) → eparina (verde) → EDTA (viola) → fluoruro (grigio). Gli additivi di una provetta non devono contaminare la successiva.', 'Order of draw (CLSI GP41): blood cultures → citrate (light blue) → serum (red/gold) → heparin (green) → EDTA (lavender) → fluoride (grey). The additives of one tube must not contaminate the next.'),
      L('Laccio oltre 1 minuto e pugno «pompato» alterano potassio, proteine e calcio.', 'A tourniquet left over 1 minute and fist pumping alter potassium, proteins and calcium.'),
      L('Se la paziente sente una scossa o un dolore che si irradia: fermati ed estrai subito l\'ago. Non cercare la vena muovendo l\'ago sotto la cute.', 'If the patient feels an electric shock or radiating pain: stop and remove the needle at once. Never probe for the vein under the skin.'),
      L('Al massimo due tentativi per operatore, poi chiedi aiuto.', 'No more than two attempts per operator, then ask for help.'),
    ],
    refs: ['WHO guidelines on drawing blood: best practices in phlebotomy (2010)', 'CLSI GP41 – Collection of diagnostic venous blood specimens (7th ed., 2017)'],
    proc: {
      needle: { length: 38, radius: 0.41, gauge: '21 G', body: 'holder', hubColor: 0x2e8b57 },
      angle: 25, okAngle: [10, 35], targets: ['c1254', 'c1247', 'c1257', 'c1255'], prefer: ['c1254', 'c1247'],
      arteries: ['c1102', 'c1081', 'c1096'], nerves: ['n1860', 'n1803', 'n1829', 'n1827', 'n1828', 'n1802'],
      view: { dir: [0, 0.17, 0.98], up: [-0.98, -0.18, 0], dist: 300, focus: 'c1254' },
    },
  };

  /* ---------- 2. Emogasanalisi arteriosa radiale ---------- */
  VAP.procs.abg = {
    id: 'abg', region: 'wrist', icon: '🫀', color: '#d62828',
    title: L('Emogasanalisi arteriosa radiale', 'Radial arterial blood gas'),
    tagline: L('Arteria radiale al polso, tra stiloide radiale e tendine del flessore radiale del carpo. Il nervo mediano è appena medialmente.', 'Radial artery at the wrist, between the radial styloid and the flexor carpi radialis tendon. The median nerve lies just medially.'),
    scenario: {
      title: L('Sig. Bruno, 72 anni – BPCO riacutizzata', 'Mr Bruno, 72 – COPD exacerbation'),
      text: L("Dispnoico, SpO₂ 86% con O₂ 2 L/min con occhialini. È prescritta un'emogasanalisi arteriosa. Non assume anticoagulanti; nessuna fistola. Destrimane: si preferisce il polso sinistro (non dominante).",
        'Short of breath, SpO₂ 86% on 2 L/min oxygen by nasal cannula. An arterial blood gas is prescribed. No anticoagulants; no fistula. Right-handed: the left (non-dominant) wrist is preferred.'),
    },
    equipment: [
      { id: 'gloves', ok: true, photo: 'gloves_ns', label: L('Guanti monouso', 'Disposable gloves') },
      { id: 'abgsyr', ok: true, photo: 'abgsyringe', label: L('Siringa per EGA pre-eparinizzata con ago 22–25 G', 'Pre-heparinised blood gas syringe with a 22–25 G needle') },
      { id: 'antisept', ok: true, photo: 'swab', label: L('Antisettico cutaneo', 'Skin antiseptic') },
      { id: 'gauze', ok: true, photo: 'gauze', label: L('Garze sterili', 'Sterile gauze') },
      { id: 'towel', ok: true, photo: 'towel', label: L('Telino arrotolato sotto il polso', 'Rolled towel under the wrist') },
      { id: 'cap', ok: true, photo: 'capbubble', label: L('Tappo per la siringa (rimozione delle bolle)', 'Syringe cap (to remove air bubbles)') },
      { id: 'sharps', ok: true, photo: 'sharps', label: L('Contenitore per taglienti', 'Sharps container') },
      { id: 'lido', ok: true, photo: 'lidocaine', label: L('Anestetico locale (lidocaina) se previsto dal protocollo', 'Local anaesthetic (lidocaine) if your protocol includes it') },
      { id: 'tourniquet', ok: false, photo: 'tourniquet', label: L('Laccio emostatico', 'Tourniquet'), why: L('L\'arteria ha già la sua pressione: il laccio non serve e altera il campione.', 'The artery has its own pressure: a tourniquet is useless and alters the sample.') },
      { id: 'vacutainer', ok: false, photo: 'tubes', label: L('Provette sottovuoto', 'Vacuum tubes'), why: L('L\'EGA si fa con una siringa eparinizzata e senza aria: le provette sottovuoto alterano i gas.', 'Blood gases need an air-free heparinised syringe: vacuum tubes alter the gases.') },
      { id: 'syr10', ok: false, photo: 'syringe10', label: L('Siringa normale da 10 ml', 'Ordinary 10 ml syringe'), why: L('Senza eparina il campione coagula; il pistone va tirato e si aspira aria.', 'Without heparin the sample clots; you must pull the plunger and air gets in.') },
    ],
    sequence: {
      title: L('Sequenza dell\'emogasanalisi', 'Blood gas sequence'),
      steps: [
        { id: 'id', label: L('Identifica il paziente, verifica la prescrizione e annota O₂/FiO₂ e temperatura', 'Identify the patient, check the request and record O₂/FiO₂ and temperature') },
        { id: 'stable', label: L('Ossigeno invariato da almeno 20–30 minuti (se la clinica lo consente)', 'Oxygen unchanged for at least 20–30 minutes (if clinically possible)') },
        { id: 'allen', label: L('Valuta la circolazione collaterale (test di Allen modificato)', 'Assess collateral circulation (modified Allen test)') },
        { id: 'position', label: L('Polso esteso di circa 30° su un telino arrotolato', 'Wrist extended about 30° over a rolled towel') },
        { id: 'palpate', label: L('Palpa il polso radiale 1–2 cm sopra la piega del polso', 'Palpate the radial pulse 1–2 cm above the wrist crease') },
        { id: 'disinfect', label: L('Disinfetta e lascia asciugare', 'Disinfect and let dry') },
        { id: 'insert', label: L('Ago a 30–45°, bisello in alto, contro il flusso (verso il gomito)', 'Needle at 30–45°, bevel up, against the flow (towards the elbow)') },
        { id: 'fill', label: L('Lascia riempire la siringa dalla pressione arteriosa', 'Let arterial pressure fill the syringe') },
        { id: 'press', label: L('Estrai e comprimi 3–5 minuti (più a lungo se anticoagulato)', 'Remove and press for 3–5 minutes (longer if anticoagulated)') },
        { id: 'bubbles', label: L('Espelli le bolle d\'aria, tappa e rotola la siringa', 'Expel air bubbles, cap and roll the syringe') },
        { id: 'analyse', label: L('Analizza subito (entro 15–30 minuti), con i dati del paziente', 'Analyse at once (within 15–30 minutes), with the patient\'s details') },
      ],
      distractors: [
        { id: 'tq', label: L('Applica il laccio sopra il polso', 'Apply a tourniquet above the wrist'), why: L('Non serve per un\'arteria e altera il campione.', 'Not needed for an artery and alters the sample.') },
        { id: 'pull', label: L('Tira con forza il pistone per aspirare', 'Pull hard on the plunger to aspirate'), why: L('Se devi aspirare con forza probabilmente sei in vena; inoltre entra aria.', 'If you need strong suction you are probably in a vein; and air gets in.') },
        { id: 'massage', label: L('Massaggia il punto invece di comprimere', 'Rub the site instead of pressing'), why: L('Serve compressione ferma e prolungata per evitare l\'ematoma.', 'Firm, prolonged pressure is needed to avoid a haematoma.') },
      ],
    },
    special: 'allen',
    anatomy: {
      intro: L("Al polso l'arteria radiale è superficiale e appoggiata sul radio: si palpa e si comprime bene, e la mano riceve sangue anche dall'arteria ulnare attraverso le arcate palmari. Corre lateralmente al tendine del flessore radiale del carpo; il nervo mediano è più medialmente, sotto il palmare lungo. Lateralmente e più in basso, il ramo superficiale del nervo radiale incrocia la tabacchiera anatomica.",
        'At the wrist the radial artery is superficial and lies on the radius: it is easy to feel and to compress, and the hand also receives blood from the ulnar artery through the palmar arches. It runs lateral to the flexor carpi radialis tendon; the median nerve lies more medially, under palmaris longus. Laterally and more distally, the superficial branch of the radial nerve crosses the anatomical snuffbox.'),
      structures: [
        { id: 'c1081', role: 'target', text: L('Bersaglio: 1–2 cm sopra la piega del polso, dove pulsa più forte.', 'Target: 1–2 cm above the wrist crease, where it pulses most strongly.') },
        { id: 'c1096', role: 'landmark', text: L('Circolo collaterale della mano: va verificato prima di pungere la radiale.', 'Collateral supply to the hand: check it before puncturing the radial artery.') },
        { id: 'm581', role: 'landmark', text: L('Il suo tendine è il repere mediale: l\'arteria è appena lateralmente.', 'Its tendon is the medial landmark: the artery is just lateral to it.') },
        { id: 'n1860', role: 'danger', text: L('Medialmente al flessore radiale del carpo. Una puntura troppo mediale provoca scossa nel pollice e nelle prime dita.', 'Medial to flexor carpi radialis. A puncture too far medially causes a shock into the thumb and first fingers.') },
        { id: 'n1810', role: 'danger', text: L('Ramo superficiale del nervo radiale, lateralmente e distalmente: parestesie sul dorso del pollice.', 'Superficial branch of the radial nerve, lateral and distal: tingling on the back of the thumb.') },
        { id: 'c1267', role: 'danger', text: L('Vene satelliti: un campione venoso (scuro, non pulsante) dà valori falsi di PaO₂.', 'Companion veins: a venous sample (dark, not pulsatile) gives false PaO₂ values.') },
        { id: 's265', role: 'landmark', text: L('Il radio fa da piano rigido: se tocchi l\'osso (periostio, dolore) ritira di 1–2 mm.', 'The radius is the firm floor: if you hit bone (periosteum, pain) withdraw 1–2 mm.') },
      ],
      cards: [
        { svg: 'allen', title: L('Test di Allen modificato', 'Modified Allen test'), text: L('Comprimi radiale e ulnare, fai chiudere il pugno, apri la mano pallida, rilascia solo l\'ulnare: il colore deve tornare entro 5–15 s. Il valore predittivo è discusso, ma molti protocolli lo richiedono.', 'Compress both radial and ulnar arteries, have the fist clenched, open the blanched hand, release the ulnar only: colour should return within 5–15 s. Its predictive value is debated, but many protocols require it.') },
        { svg: 'angles', title: L('Angolo per l\'arteria', 'Angle for the artery'), text: L('30–45° contro il flusso: l\'arteria è più profonda di una vena e la parete è spessa; un ago più ripido la trapassa e va sul radio.', '30–45° against the flow: the artery is deeper than a vein and has a thick wall; a steeper needle goes through it onto the radius.') },
      ],
    },
    learn: [
      L('Campione arterioso: rosso vivo, la siringa si riempie da sola a ogni battito. Campione venoso: scuro, non pulsante, devi aspirare.', 'Arterial sample: bright red, the syringe fills by itself with each beat. Venous sample: dark, not pulsatile, you have to aspirate.'),
      L('Le bolle d\'aria alterano i gas (PaO₂ verso 150 mmHg, PaCO₂ verso 0): espellile subito.', 'Air bubbles alter the gases (PaO₂ towards 150 mmHg, PaCO₂ towards 0): expel them at once.'),
      L('Annota sempre FiO₂ o flusso di O₂ e temperatura: senza, l\'EGA non si interpreta.', 'Always record FiO₂ or oxygen flow and temperature: without them the gas cannot be interpreted.'),
      L('Comprimi almeno 3–5 minuti, 10 o più se il paziente è anticoagulato, e controlla la mano dopo.', 'Press for at least 3–5 minutes, 10 or more if anticoagulated, and check the hand afterwards.'),
    ],
    refs: ['AARC Clinical Practice Guideline: Blood gas analysis and hemoximetry (Respir Care 2013;58:1694)', 'WHO guidelines on drawing blood (2010), chapter 5: arterial blood sampling'],
    proc: {
      needle: { length: 25, radius: 0.32, gauge: '23 G', body: 'syringe', barrel: 45, barrelR: 4.5, hubColor: 0x1e6fd9, fillLevel: 0.02 },
      angle: 40, okAngle: [25, 50], targets: ['c1081'], veins: ['c1267', 'c1263', 'c1247', 'c1255'],
      nerves: ['n1860', 'n1810', 'n1862', 'n1803'], tendons: ['m581', 'm582', 'm602'],
      view: { dir: [0.05, 0.25, 0.97], up: [-0.98, -0.2, 0], dist: 240, focus: 'c1081' },
    },
  };

  /* ---------- 3. Intramuscolare ventrogluteale ---------- */
  VAP.procs.imvg = {
    id: 'imvg', region: 'hip', icon: '💉', color: '#7b3fb5',
    title: L('Intramuscolare ventrogluteale', 'Ventrogluteal intramuscular injection'),
    tagline: L('Medio e piccolo gluteo, lontano dal nervo sciatico e dai vasi glutei. Il «V» tra spina iliaca anteriore superiore, cresta iliaca e gran trocantere.', 'Gluteus medius and minimus, far from the sciatic nerve and the gluteal vessels. The «V» between the anterior superior iliac spine, the iliac crest and the greater trochanter.'),
    scenario: {
      title: L('Sig. Carlo, 45 anni – terapia intramuscolare', 'Mr Carlo, 45 – intramuscular medication'),
      text: L('È prescritto un farmaco intramuscolare, 2 ml. Lo inietti nel fianco sinistro, con il paziente sul fianco destro e le ginocchia leggermente flesse. Prima di cominciare scegli la corporatura: cambia lo spessore del sottocute e quindi l\'ago giusto.',
        'An intramuscular drug is prescribed, 2 ml. You inject into the left hip, with the patient lying on his right side and knees slightly bent. Before you start, choose his build: it changes the thickness of the fat and therefore the right needle.'),
    },
    equipment: [
      { id: 'gloves', ok: true, photo: 'gloves_ns', label: L('Guanti monouso', 'Disposable gloves') },
      { id: 'drug', ok: true, photo: 'ampoule', label: L('Farmaco prescritto (controllato con la prescrizione)', 'Prescribed drug (checked against the prescription)') },
      { id: 'syr', ok: true, photo: 'syringe5', label: L('Siringa da 3–5 ml', '3–5 ml syringe') },
      { id: 'drawup', ok: true, photo: 'needle_draw', label: L('Ago per aspirare il farmaco (con filtro se da fiala di vetro)', 'Drawing-up needle (filter needle for glass ampoules)') },
      { id: 'imneedle', ok: true, photo: 'needles', label: L('Ago per IM 21–23 G di lunghezza adatta alla corporatura', '21–23 G IM needle, length suited to the patient\'s build') },
      { id: 'swab', ok: true, photo: 'swab', label: L('Tampone con antisettico (se previsto dal protocollo)', 'Antiseptic swab (if your protocol requires it)') },
      { id: 'gauze', ok: true, photo: 'gauze', label: L('Garza', 'Gauze') },
      { id: 'sharps', ok: true, photo: 'sharps', label: L('Contenitore per taglienti', 'Sharps container') },
      { id: 'insulin', ok: false, photo: 'insulin', label: L('Ago da insulina 30 G 8 mm', '30 G 8 mm insulin needle'), why: L('Troppo corto e sottile: il farmaco finirebbe nel sottocute.', 'Too short and thin: the drug would end up in the fat.') },
      { id: 'tourniquet', ok: false, photo: 'tourniquet', label: L('Laccio emostatico', 'Tourniquet'), why: L('Non serve per un\'iniezione intramuscolare.', 'Not needed for an intramuscular injection.') },
      { id: 'ice', ok: false, photo: 'ice', label: L('Ghiaccio da applicare dopo l\'iniezione', 'Ice to apply after the injection'), why: L('Non è indicato di routine; non si massaggia né si raffredda il punto.', 'Not routinely indicated; you neither rub nor cool the site.') },
    ],
    sequence: {
      title: L('Sequenza dell\'iniezione', 'Injection sequence'),
      steps: [
        { id: 'rights', label: L('Controlla le «giuste regole»: paziente, farmaco, dose, via, tempo; allergie', 'Check the rights: patient, drug, dose, route, time; allergies') },
        { id: 'prepare', label: L('Aspira il farmaco con l\'ago dedicato, poi cambia ago', 'Draw up the drug with the drawing-up needle, then change needle') },
        { id: 'position', label: L('Paziente sul fianco, ginocchio sopra flesso (muscoli rilassati)', 'Patient on his side, upper knee bent (muscles relaxed)') },
        { id: 'landmark', label: L('Mano destra sul fianco sinistro: palmo sul gran trocantere, indice sulla spina iliaca anteriore superiore, medio lungo la cresta iliaca', 'Right hand on the left hip: palm on the greater trochanter, index finger on the anterior superior iliac spine, middle finger along the iliac crest') },
        { id: 'site', label: L('Pungi al centro della «V» tra indice e medio', 'Inject in the centre of the «V» between index and middle fingers') },
        { id: 'ztrack', label: L('Tecnica a Z: sposta la cute di 2–3 cm e tienila così', 'Z-track: pull the skin 2–3 cm aside and hold it') },
        { id: 'insert', label: L('Inserisci l\'ago a 90° con un gesto rapido e deciso', 'Insert the needle at 90° with a quick, firm dart') },
        { id: 'inject', label: L('Inietta lentamente (circa 10 s per ml)', 'Inject slowly (about 10 s per ml)') },
        { id: 'wait', label: L('Aspetta 10 s, estrai, poi rilascia la cute', 'Wait 10 s, withdraw, then release the skin') },
        { id: 'dispose', label: L('Getta l\'ago nei taglienti senza rincappucciare; non massaggiare', 'Discard the needle without recapping; do not rub the site') },
        { id: 'record', label: L('Registra e osserva il paziente', 'Record and observe the patient') },
      ],
      distractors: [
        { id: 'dg', label: L('Scegli il quadrante supero-esterno del gluteo (dorsogluteale)', 'Choose the upper outer quadrant of the buttock (dorsogluteal)'), why: L('Il sito dorsogluteale è vicino a nervo sciatico e vasi glutei superiori e ha più adipe: il ventrogluteale è preferibile.', 'The dorsogluteal site is close to the sciatic nerve and superior gluteal vessels and has more fat: the ventrogluteal site is preferred.') },
        { id: 'massage', label: L('Massaggia il punto per far assorbire il farmaco', 'Rub the site to help absorption'), why: L('Il massaggio fa refluire il farmaco nel sottocute e irrita i tessuti.', 'Rubbing pushes the drug back into the fat and irritates the tissues.') },
        { id: 'standing', label: L('Fai l\'iniezione con il paziente in piedi', 'Give the injection with the patient standing'), why: L('Muscoli contratti (iniezione dolorosa) e rischio di caduta per lipotimia.', 'Tense muscles (painful injection) and risk of falling if he faints.') },
      ],
    },
    special: 'needleChoice',
    anatomy: {
      intro: L("Il sito ventrogluteale (di Hochstetter) sta nel medio gluteo, con il piccolo gluteo sotto e l'ala iliaca come fondo. È delimitato da reperi ossei che si palpano anche nelle persone obese: spina iliaca anteriore superiore, tubercolo della cresta iliaca e gran trocantere. Il nervo sciatico e i vasi glutei superiori escono dal grande forame ischiatico molto più indietro e più in basso: è il motivo per cui il quadrante dorsogluteale è più pericoloso.",
        'The ventrogluteal (Hochstetter) site lies in gluteus medius, with gluteus minimus beneath and the iliac wing as its floor. Its bony landmarks can be felt even in obese people: anterior superior iliac spine, tubercle of the iliac crest and greater trochanter. The sciatic nerve and the superior gluteal vessels leave the greater sciatic foramen much further back and lower down: that is why the dorsogluteal quadrant is more dangerous.'),
      structures: [
        { id: 'm648', role: 'target', text: L('Bersaglio: muscolo spesso, ben vascolarizzato, senza grossi vasi o nervi nel sito.', 'Target: thick, well-perfused muscle, with no large vessels or nerves at the site.') },
        { id: 'm650', role: 'target', text: L('Sotto il medio gluteo, sopra l\'osso iliaco: un ago lungo può arrivare qui; va bene.', 'Beneath gluteus medius, on the ilium: a long needle may reach it; that is fine.') },
        { id: 's268', role: 'landmark', text: L('Spina iliaca anteriore superiore (indice), cresta e tubercolo iliaco (medio). Se tocchi l\'ala iliaca, ritira di 2 mm.', 'Anterior superior iliac spine (index finger), iliac crest and tubercle (middle finger). If you hit the iliac wing, withdraw 2 mm.') },
        { id: 's267', role: 'landmark', text: L('Gran trocantere: sotto il palmo della mano.', 'Greater trochanter: under the palm of the hand.') },
        { id: 'n1921', role: 'danger', text: L('Esce sotto il piriforme e scende tra trocantere e tuberosità ischiatica: colpirlo provoca dolore folgorante e può lasciare un deficit permanente.', 'It emerges below piriformis and runs down between the trochanter and the ischial tuberosity: hitting it causes shooting pain and may leave a permanent deficit.') },
        { id: 'n2085', role: 'danger', text: L('Innerva medio e piccolo gluteo e tensore della fascia lata; passa tra i due glutei, posteriormente al sito.', 'Supplies gluteus medius and minimus and tensor fasciae latae; it runs between the two glutei, behind the site.') },
        { id: 'c877', role: 'danger', text: L('Esce sopra il piriforme dal grande forame ischiatico: a rischio nelle iniezioni dorsogluteali.', 'Leaves the greater sciatic foramen above piriformis: at risk in dorsogluteal injections.') },
        { id: 'm649', role: 'landmark', text: L('Il grande gluteo copre il quadrante dorsogluteale; nel sito ventrogluteale è solo al margine posteriore.', 'Gluteus maximus covers the dorsogluteal quadrant; at the ventrogluteal site it is only at the back edge.') },
      ],
      cards: [
        { svg: 'vhand', title: L('La mano a «V»', 'The «V» hand'), text: L('Mano opposta al fianco (destra sul sinistro). Palmo sul gran trocantere, indice sulla spina iliaca anteriore superiore, medio aperto lungo la cresta: si punge al centro del triangolo.', 'Opposite hand to the hip (right hand on the left hip). Palm on the greater trochanter, index finger on the anterior superior iliac spine, middle finger spread along the crest: inject in the centre of the triangle.') },
        { svg: 'layers', title: L('Ago e corporatura', 'Needle and build'), text: L('L\'ago deve superare il sottocute e restare nel muscolo. Spessori tipici al sito ventrogluteale: 1–2 cm nelle persone magre, oltre 3–4 cm nelle obese. 25 mm possono non bastare: si scelgono 38 mm o più.', 'The needle must pass the fat and stay in muscle. Typical thickness at the ventrogluteal site: 1–2 cm in lean people, over 3–4 cm in obese ones. 25 mm may not be enough: choose 38 mm or longer.') },
      ],
    },
    learn: [
      L('Volume massimo nel ventrogluteale dell\'adulto: circa 3 ml.', 'Maximum volume in the adult ventrogluteal site: about 3 ml.'),
      L('L\'aspirazione prima di iniettare non è necessaria nel sito ventrogluteale (nessun vaso grosso); segui comunque il protocollo locale e le indicazioni del farmaco.', 'Aspiration before injecting is not needed at the ventrogluteal site (no large vessels); follow your local protocol and the drug\'s instructions anyway.'),
      L('Farmaco nel sottocute = assorbimento diverso, noduli, ascessi, necrosi del grasso: l\'ago corto è un errore.', 'Drug in the fat = altered absorption, lumps, abscesses, fat necrosis: a short needle is an error.'),
      L('Scossa o dolore irradiato alla gamba: estrai subito, non iniettare, segnala e documenta.', 'Shock or pain shooting down the leg: withdraw at once, do not inject, report and document.'),
    ],
    refs: ['WHO best practices for injections and related procedures toolkit (2010)', 'Cocoman A, Murray J. Intramuscular injections: a review of best practice. Br J Nurs 2008;17:1252', 'CDC – General best practice guidelines for immunization: vaccine administration'],
    proc: {
      needle: { length: 38, radius: 0.4, gauge: '21 G', body: 'syringe', barrel: 55, barrelR: 6, hubColor: 0x2e8b57, fillColor: 0xfbf3c8, fillLevel: 0.45 },
      angle: 90, okAngle: [75, 90], targets: ['m648', 'm650'], nerves: ['n1921', 'n2085'], arteries: ['c877', 'c884', 'c1172', 'c1115'],
      habitus: { lean: 9, average: 20, obese: 38 },
      view: { dir: [1, 0.12, 0.3], up: [0, 1, 0], dist: 430 },
    },
  };

  /* ---------- 4. Sondino naso-gastrico ---------- */
  VAP.procs.ngt = {
    id: 'ngt', region: 'head', icon: '👃', color: '#0b8a7a',
    title: L('Sondino naso-gastrico', 'Nasogastric tube'),
    tagline: L('Pavimento della cavità nasale, rinofaringe, faringe, esofago, stomaco. All\'incrocio con la laringe decide la deglutizione.', 'Floor of the nasal cavity, nasopharynx, pharynx, oesophagus, stomach. At the crossing with the larynx, swallowing decides.'),
    scenario: {
      title: L('Sig.ra Dora, 67 anni – occlusione intestinale', 'Mrs Dora, 67 – bowel obstruction'),
      text: L('Vomito ripetuto e addome disteso. È prescritto un sondino naso-gastrico per la decompressione (Salem 16 Ch). È vigile e collaborante; nessun trauma facciale, nessuna chirurgia nasale recente, coagulazione normale.',
        'Repeated vomiting and a distended abdomen. A nasogastric tube is prescribed for decompression (16 Ch sump tube). She is alert and cooperative; no facial trauma, no recent nasal surgery, normal clotting.'),
    },
    equipment: [
      { id: 'gloves', ok: true, photo: 'gloves_ns', label: L('Guanti monouso, protezione per occhi e viso', 'Disposable gloves, eye and face protection') },
      { id: 'tube', ok: true, photo: 'ngtube', label: L('Sondino naso-gastrico del calibro prescritto', 'Nasogastric tube of the prescribed size') },
      { id: 'lube', ok: true, photo: 'lubricant', label: L('Lubrificante idrosolubile', 'Water-soluble lubricant') },
      { id: 'syr', ok: true, photo: 'enteral', label: L('Siringa enterale da 50–60 ml', '50–60 ml enteral syringe') },
      { id: 'ph', ok: true, photo: 'ph', label: L('Cartine pH (marcate CE per aspirato gastrico)', 'pH strips (CE-marked for gastric aspirate)') },
      { id: 'water', ok: true, photo: 'water', label: L('Bicchiere d\'acqua con cannuccia (se la deglutizione è sicura)', 'Glass of water with a straw (if swallowing is safe)') },
      { id: 'tape', ok: true, photo: 'tape', label: L('Cerotto o fissaggio nasale', 'Tape or nasal fixation device') },
      { id: 'bag', ok: true, photo: 'drainbag', label: L('Sacca di drenaggio', 'Drainage bag') },
      { id: 'bowl', ok: true, photo: 'kidney', label: L('Arcella e fazzoletti', 'Vomit bowl and tissues') },
      { id: 'steth', ok: false, photo: 'stethoscope', label: L('Fonendoscopio per il test del soffio d\'aria', 'Stethoscope for the air «whoosh» test'), why: L('L\'auscultazione dell\'aria insufflata NON verifica la posizione: il rumore si sente anche con il sondino nei bronchi.', 'Auscultation of injected air does NOT confirm position: the sound is heard even with the tube in the bronchi.') },
      { id: 'litmus', ok: false, photo: 'litmus', label: L('Cartina al tornasole blu', 'Blue litmus paper'), why: L('Non distingue un pH gastrico da quello bronchiale: servono cartine pH graduate.', 'It cannot tell gastric from bronchial pH: graduated pH strips are needed.') },
      { id: 'vaseline', ok: false, photo: 'vaseline', label: L('Vaselina', 'Petroleum jelly'), why: L('Un lubrificante oleoso aspirato nel polmone dà polmonite lipoidea: solo lubrificanti idrosolubili.', 'An oily lubricant aspirated into the lung causes lipoid pneumonia: use water-soluble lubricant only.') },
    ],
    sequence: {
      title: L('Sequenza dell\'inserimento', 'Insertion sequence'),
      steps: [
        { id: 'id', label: L('Identifica la paziente, spiega e concorda un segnale per fermarti', 'Identify the patient, explain, and agree a stop signal') },
        { id: 'check', label: L('Escludi controindicazioni (trauma facciale o della base cranica, chirurgia nasale, varici esofagee)', 'Rule out contraindications (facial or skull-base trauma, nasal surgery, oesophageal varices)') },
        { id: 'position', label: L('Paziente seduta, testa in posizione neutra', 'Patient sitting upright, head in a neutral position') },
        { id: 'nostril', label: L('Scegli la narice più pervia', 'Choose the more patent nostril') },
        { id: 'nex', label: L('Misura naso – lobo dell\'orecchio – xifoide (NEX) e segna la sonda', 'Measure nose – earlobe – xiphoid (NEX) and mark the tube') },
        { id: 'lube', label: L('Lubrifica la punta', 'Lubricate the tip') },
        { id: 'insert', label: L('Inserisci lungo il pavimento della narice, verso la nuca (non verso l\'alto)', 'Insert along the floor of the nostril, towards the back of the head (not upwards)') },
        { id: 'flex', label: L('Alla faringe: mento al petto e far deglutire mentre avanzi', 'At the pharynx: chin to chest, and advance as she swallows') },
        { id: 'mark', label: L('Avanza fino al segno; se tosse, cianosi o non parla: ritira subito', 'Advance to the mark; if she coughs, turns blue or cannot speak: withdraw at once') },
        { id: 'ph', label: L('Aspira e controlla il pH: ≤ 5,5 = stomaco', 'Aspirate and check the pH: ≤ 5.5 = stomach') },
        { id: 'secure', label: L('Fissa senza premere sulla narice, registra il segno esterno', 'Secure without pressure on the nostril, record the external mark') },
      ],
      distractors: [
        { id: 'whoosh', label: L('Insuffla aria e ausculta l\'epigastrio', 'Inject air and listen over the epigastrium'), why: L('Il test del soffio è inaffidabile e non va usato (NPSA).', 'The whoosh test is unreliable and must not be used (NPSA).') },
        { id: 'extend', label: L('Fai estendere la testa all\'indietro alla faringe', 'Tilt the head back at the pharynx'), why: L('L\'estensione apre la laringe: è la via verso la trachea.', 'Extension opens the larynx: that is the way into the trachea.') },
        { id: 'water', label: L('Immergi l\'estremità in acqua e guarda se fa bolle', 'Put the end in water and look for bubbles'), why: L('Metodo non sicuro: lo stomaco può contenere aria e i bronchi possono non darne.', 'Unsafe method: the stomach can contain air and the bronchi may not bubble.') },
      ],
    },
    special: 'nexIntro',
    anatomy: {
      intro: L("La cavità nasale è più lunga che alta: il pavimento corre orizzontale, parallelo al palato duro, per 6–7 cm fino alle coane. Il sondino va spinto verso la nuca, sotto il turbinato inferiore; diretto verso l'alto incontra i turbinati, causa dolore ed epistassi e, se la base cranica è fratturata, può entrare nel cranio. Nella faringe la via si divide: davanti la laringe e la trachea, dietro l'esofago. La flessione del capo e la deglutizione chiudono la laringe (epiglottide) e aprono l'esofago.",
        'The nasal cavity is longer than it is tall: its floor runs horizontally, parallel to the hard palate, for 6–7 cm to the choanae. The tube is pushed towards the back of the head, beneath the inferior turbinate; aimed upwards it meets the turbinates, causing pain and nosebleed and, with a skull-base fracture, it can enter the skull. In the pharynx the way divides: in front the larynx and trachea, behind the oesophagus. Flexing the head and swallowing close the larynx (epiglottis) and open the oesophagus.'),
      structures: [
        { id: 'v2210', role: 'landmark', text: L('Il sondino scorre sul pavimento, sotto il turbinato inferiore.', 'The tube runs along the floor, beneath the inferior turbinate.') },
        { id: 's10', role: 'danger', text: L('Turbinato inferiore: urtarlo causa dolore ed epistassi.', 'Inferior turbinate: bumping into it causes pain and nosebleed.') },
        { id: 's9', role: 'danger', text: L('Lamina cribrosa dell\'etmoide: sottile, sopra la cavità nasale. Con fratture della base cranica il sondino può entrare nel cranio.', 'Cribriform plate of the ethmoid: thin, above the nasal cavity. With skull-base fractures the tube can enter the skull.') },
        { id: 'v2209', role: 'landmark', text: L('Rinofaringe: qui la sonda deve curvare verso il basso (resistenza, lacrimazione).', 'Nasopharynx: here the tube must bend downwards (resistance, watering eyes).') },
        { id: 'v2139', role: 'danger', text: L('L\'epiglottide si abbassa durante la deglutizione e chiude l\'ingresso della laringe.', 'The epiglottis tips down on swallowing and closes the entrance to the larynx.') },
        { id: 'v2140', role: 'danger', text: L('Davanti all\'esofago: un sondino in trachea fa tossire e desaturare, ma nei pazienti sedati o con riflessi ridotti può non dare segni.', 'In front of the oesophagus: a tube in the trachea causes coughing and desaturation, but in sedated patients or with poor reflexes it may give no signs.') },
        { id: 'v2118', role: 'target', text: L('Dietro la trachea, dalla cartilagine cricoidea (C6) al cardias: circa 25 cm.', 'Behind the trachea, from the cricoid cartilage (C6) to the cardia: about 25 cm.') },
        { id: 'v2119', role: 'target', text: L('L\'aspirato gastrico ha pH ≤ 5,5 (salvo inibitori di pompa o alimentazione continua).', 'Gastric aspirate has a pH ≤ 5.5 (unless on proton-pump inhibitors or continuous feeding).') },
      ],
      cards: [
        { svg: 'nex', title: L('Misura NEX', 'NEX measurement'), text: L('Punta del naso → lobo dell\'orecchio → processo xifoideo. Alcuni studi mostrano che la NEX può essere corta per i fori laterali di alcuni sondini: segui il protocollo locale (per esempio NEX + qualche cm, o NEMU).', 'Tip of the nose → earlobe → xiphoid process. Some studies show NEX may be short for the side holes of some tubes: follow your local protocol (for example NEX plus a few cm, or NEMU).') },
        { svg: 'ph', title: L('Verifica del posizionamento', 'Checking the position'), text: L('Prima linea: pH dell\'aspirato ≤ 5,5. Se non si ottiene aspirato o il pH è > 5,5: non usare il sondino, riprova dopo le manovre o chiedi una radiografia refertata da personale competente.', 'First line: aspirate pH ≤ 5.5. If no aspirate or pH > 5.5: do not use the tube, retry after manoeuvres or ask for an X-ray read by a competent person.') },
      ],
    },
    learn: [
      L('Verifica sempre prima del primo uso, prima di ogni somministrazione e dopo vomito, tosse forte o spostamento del segno.', 'Always check before first use, before every feed or drug and after vomiting, strong coughing or if the mark has moved.'),
      L('Metodi da NON usare: soffio d\'aria con fonendoscopio, cartina al tornasole, bolle in acqua, aspetto dell\'aspirato, assenza di distress respiratorio.', 'Methods NOT to use: air whoosh with a stethoscope, litmus paper, bubbles in water, appearance of the aspirate, absence of respiratory distress.'),
      L('Fissa il sondino senza piegarlo contro l\'ala del naso: lesioni da pressione della narice.', 'Secure the tube without bending it against the nostril: pressure injuries.'),
    ],
    refs: ['NPSA Patient Safety Alert NPSA/2011/PSA002 – Reducing the harm caused by misplaced nasogastric feeding tubes', 'NHS Improvement (2016) – Nasogastric tube misplacement: continuing risk of death and severe harm', 'Boullata JI et al. ASPEN safe practices for enteral nutrition therapy. JPEN 2017;41:15'],
    proc: { view: { dir: [-1, 0.05, 0.05], up: [0, 1, 0], dist: 900 } },
  };

  VAP.order = ['venipuncture', 'abg', 'imvg', 'ngt'];

  /* provette per l'ordine di prelievo (CLSI GP41) */
  VAP.tubes = [
    { id: 'citrate', cap: '#7cc4f0', label: L('Citrato (tappo azzurro) – PT/INR', 'Citrate (light blue cap) – PT/INR'), ord: 1 },
    { id: 'serum', cap: '#d4a017', label: L('Siero con gel (tappo oro/rosso) – funzionalità renale', 'Serum with gel (gold/red cap) – renal function'), ord: 2 },
    { id: 'heparin', cap: '#2e9e4b', label: L('Eparina di litio (tappo verde) – elettroliti', 'Lithium heparin (green cap) – electrolytes'), ord: 3 },
    { id: 'edta', cap: '#8e5cc4', label: L('EDTA (tappo viola) – emocromo', 'EDTA (lavender cap) – full blood count'), ord: 4 },
    { id: 'fluoride', cap: '#8a8f94', label: L('Fluoruro (tappo grigio) – glicemia', 'Fluoride (grey cap) – glucose'), ord: 5 },
  ];
})();

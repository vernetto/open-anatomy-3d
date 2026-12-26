/* Virtual Catheter Trainer – lingua (italiano / English).
   Lingua: ?lang=it|en, poi la scelta salvata, poi la lingua del browser.
   VCT.tr(testoItaliano, ...argomenti) restituisce la traduzione ({0}, {1}… = argomenti).
   I testi didattici di data.js sono tradotti in data.en.js e fusi qui. */
window.VCT = window.VCT || {};

(function () {
  const q = new URLSearchParams(location.search).get('lang');
  let saved = null; try { saved = localStorage.getItem('vct-lang'); } catch (e) {}
  const lang = (q === 'it' || q === 'en') ? q : (saved === 'it' || saved === 'en') ? saved
    : ((navigator.language||'it').toLowerCase().startsWith('it')?'it':'en');
  VCT.lang = lang;

  const EN = [
    // navigazione e home
    ['Inizio', 'Start'], ['1 · Preparazione', '1 · Preparation'], ['2 · Anatomia', '2 · Anatomy'], ['3 · Procedura', '3 · Procedure'], ['4 · Valutazione', '4 · Assessment'],
    ['Cura, controlli e rimozione', 'Care, checks and removal'], ['Continua: cura, controlli e rimozione', 'Continue: care, checks and removal'],
    ['Casuale', 'Random'], ['Simulatore di cateterismo vescicale', 'Urinary catheterisation simulator'],
    ["Allenamento virtuale all'inserimento del catetere vescicale nell'uomo e nella donna. Le fasi sono: preparazione (materiale, scelta del catetere, preparazione della persona, igiene e asepsi), anatomia e orientamento, avanzamento virtuale con riconoscimento delle resistenze, valutazione finale.",
     'Virtual training in urinary catheter insertion in men and women. The stages are: preparation (equipment, choice of catheter, patient preparation, hygiene and asepsis), anatomy and orientation, virtual advancement with recognition of resistance, final assessment.'],
    ['Paziente', 'Patient'], ['Donna', 'Woman'], ['Uomo', 'Man'], ['Modalità', 'Mode'],
    ['Allenamento (con suggerimenti)', 'Training (with hints)'], ['Esame (senza suggerimenti)', 'Exam (no hints)'],
    ['Scenario clinico', 'Clinical scenario'], ['Inizia', 'Start'],
    ['Ingrandisci', 'Zoom in'], ['Riduci', 'Zoom out'], ['Inquadratura iniziale', 'Reset view'],
    ['Ctrl + rotella per ingrandire, trascina con il tasto destro per spostare', 'Ctrl + wheel to zoom, drag with the right button to pan'],
    ['Salta la preparazione e vai direttamente alla procedura (catetere corretto già scelto)', 'Skip the preparation and go straight to the procedure (correct catheter already chosen)'],
    ['Preparazione saltata: il punteggio riguarda la sola procedura ({0} punti su {1}, riportati su 100).', 'Preparation skipped: the score covers the procedure only ({0} of {1} points, scaled to 100).'],
    ['Avanzi con mouse, rotella o frecce. La barra mostra la resistenza: se sale di colpo fermati, non spingere, e cerca la causa.',
     'Move forward with the mouse, wheel or arrow keys. The bar shows resistance: if it rises suddenly stop, do not push, and look for the cause.'],
    ["Strumento didattico con anatomia schematica. Forze e resistenze sono simulate e da validare con professionisti esperti. Non sostituisce l'esercitazione su manichino né la supervisione in tirocinio.",
     'A teaching tool with schematic anatomy. Forces and resistances are simulated and must be validated by experienced clinicians. It does not replace practice on a manikin or supervision during clinical placement.'],
    ['Ultime prove', 'Recent attempts'], ['Data', 'Date'], ['Scenario', 'Scenario'], ['Punteggio', 'Score'], ['Esame', 'Exam'], ['Allenamento', 'Training'],
    // preparazione
    ['Materiale', 'Equipment'], ['Scelta del catetere', 'Choice of catheter'], ['Preparazione della persona', 'Patient preparation'], ['Igiene e asepsi', 'Hygiene and asepsis'],
    ['Scenario: {0}', 'Scenario: {0}'], ['Verifica', 'Check'], ['Avanti', 'Next'], ['Conferma', 'Confirm'],
    ['Perché due paia di guanti?', 'Why two pairs of gloves?'],
    ['Guanti non sterili per l’igiene intima: proteggono dal contatto con secrezioni e materiale contaminato.', 'Non-sterile gloves for perineal hygiene: they protect from contact with secretions and contaminated material.'],
    ['A igiene conclusa, toglili ed esegui l’igiene delle mani: così non trasferisci contaminanti al campo sterile.', 'After hygiene, remove them and perform hand hygiene: this prevents transferring contaminants to the sterile field.'],
    ['Indossa i guanti sterili per la fase asettica, la pulizia del meato e la gestione del catetere.', 'Wear sterile gloves for the aseptic phase, cleaning the meatus and handling the catheter.'],
    ['Nel simulatore i due paia si usano in successione, mai uno sopra l’altro. Nella pratica segui il protocollo della tua sede: la sequenza può variare.', 'In this simulator the two pairs are used in sequence, never one over the other. In practice, follow your local protocol: the sequence may vary.'],
    ['Fasi della procedura', 'Procedure stages'], ['Orientamento', 'Orientation'], ['Inserimento', 'Insertion'], ['Completamento', 'Completion'],
    ['Cerchi in scala: diametro esterno del catetere (1 Ch = 1/3 di mm), con il colore del raccordo.', 'Circles to scale: outer diameter of the catheter (1 Ch = 1/3 mm), in the colour of the connector.'],
    ['Disinfezione: dall\'alto verso il basso (dal clitoride verso l\'ano), una garza nuova per ogni passaggio: prima i due lati (1, 2), per ultimo al centro sul meato (3).', 'Cleansing: from top to bottom (from the clitoris towards the anus), a new swab for each stroke: first the two sides (1, 2), finally down the centre over the meatus (3).'],
    ['Disinfezione: dal meato verso l\'esterno con movimento circolare, una garza nuova per ogni passaggio. Il prepuzio resta retratto fino alla fine.', 'Cleansing: from the meatus outwards in a circular motion, a new swab for each stroke. The foreskin stays retracted until the end.'],
    ['Illustrazione', 'Illustration'], ['Foto: {0} ({1})', 'Photo: {0} ({1})'],
    ['Prepara il materiale', 'Prepare the equipment'], ['Seleziona tutto e solo il materiale necessario.', 'Select all the equipment you need, and nothing else.'],
    ['Mancante: {0}. {1}', 'Missing: {0}. {1}'], ['Non corretto: {0}. {1}', 'Not correct: {0}. {1}'], ['Materiale completo e corretto.', 'Equipment complete and correct.'],
    ['Scegli il catetere', 'Choose the catheter'],
    ['Calibro in Charrière (Ch = French): 1 Ch = 1/3 di mm di diametro esterno. Si sceglie il calibro più piccolo che garantisce un drenaggio efficace. Il colore del raccordo indica il calibro.',
     'Size in Charrière (Ch = French): 1 Ch = 1/3 mm of outer diameter. Choose the smallest size that drains effectively. The colour of the connector shows the size.'],
    ['Tipo', 'Type'], ['Lunghezza', 'Length'], ['Calibro (Ch)', 'Size (Ch)'],
    ['Completa tutte le scelte.', 'Complete all the choices.'], ['Tipo corretto.', 'Correct type.'],
    ['Tipo: per questo scenario è indicato "{0}".', 'Type: this scenario calls for "{0}".'],
    [" Con l'ipertrofia prostatica la punta curva segue meglio l'uretra prostatica (procedura per operatore esperto, secondo protocollo).",
     ' With prostatic hyperplasia a curved tip follows the prostatic urethra better (for experienced staff, according to protocol).'],
    ['Calibro adeguato ({0} Ch).', 'Suitable size ({0} Ch).'],
    ['Calibro: per {0} di solito {1} Ch. Calibri più grandi aumentano trauma e attrito.', 'Size: for {0}, usually {1} Ch. Larger sizes increase trauma and friction.'],
    ["l'uomo adulto", 'an adult man'], ['la donna adulta', 'an adult woman'],
    ['ERRORE CRITICO: la persona è allergica al lattice. Serve un catetere senza lattice (silicone 100%).', 'CRITICAL ERROR: the patient is allergic to latex. A latex-free catheter (100% silicone) is required.'],
    ['Materiale adeguato.', 'Suitable material.'], ['Materiale: {0}', 'Material: {0}'],
    ['per la permanenza a lungo termine si preferisce il silicone 100%.', '100% silicone is preferred for long-term use.'],
    ['il PVC si usa per il cateterismo intermittente.', 'PVC is used for intermittent catheterisation.'],
    ['Lunghezza adeguata.', 'Suitable length.'],
    ["Lunghezza: nell'uomo serve il catetere standard (40–45 cm). Quello femminile non arriva in vescica.", 'Length: men need a standard catheter (40–45 cm). A female-length catheter does not reach the bladder.'],
    ['Azioni disponibili', 'Available actions'], ['La tua sequenza (trascina per riordinare)', 'Your sequence (drag to reorder)'],
    ["Fai clic sulle azioni per aggiungerle qui; poi trascinale per cambiare l'ordine.", 'Click the actions to add them here; then drag them to change the order.'],
    ['Trascina per riordinare', 'Drag to reorder'], ['Sposta su', 'Move up'], ['Sposta giù', 'Move down'], ['Rimuovi', 'Remove'],
    ['Tutte le azioni sono nella sequenza.', 'All the actions are in the sequence.'],
    ['Sezione sagittale mediana di un modello 3D reale, persona supina (testa a sinistra, addome in alto).', 'Mid-sagittal section of a real 3D model, patient supine (head to the left, abdomen at the top).'],
    ["↑ trascina verso l'alto per spingere · ↓ verso il basso per ritrarre", '↑ drag up to push · ↓ drag down to withdraw'],
    ['▲ Spingi', '▲ Push'], ['▼ Ritira', '▼ Withdraw'],
    ['Anatomia: BodyParts3D, © The Database Center for Life Science, CC BY-SA 2.1 Japan', 'Anatomy: BodyParts3D, © The Database Center for Life Science, CC BY-SA 2.1 Japan'],
    ['Anatomia: HuBMAP Human Reference Atlas (Visible Human Female), CC BY 4.0; uretra aggiunta', 'Anatomy: HuBMAP Human Reference Atlas (Visible Human Female), CC BY 4.0; urethra added'],
    ['Costruisci la sequenza.', 'Build the sequence.'], ['Sequenza corretta al {0}%.', 'Sequence {0}% correct.'],
    ['Manca: {0}', 'Missing: {0}'], ['Da non fare: {0}', 'Should not be done: {0}'], ['Ordine corretto: {0}', 'Correct order: {0}'],
    ['Posizione della persona', 'Patient position'], ['Prepara la persona', 'Prepare the patient'],
    ['Componi la sequenza corretta (attenzione alle azioni da non fare).', 'Build the correct sequence (watch out for actions that should not be done).'],
    ['Scegli la posizione.', 'Choose the position.'], ['Posizione: {0}', 'Position: {0}'], ['. Indicata: {0}', '. Recommended: {0}'],
    ['Sequenza della tecnica asettica fino alla lubrificazione.', 'Aseptic technique sequence, up to lubrication.'],
    ["Indossare subito i guanti sterili per l'igiene intima", 'Put on sterile gloves straight away for perineal hygiene'],
    ['Eseguire la tricotomia della zona genitale', 'Shave the genital area'],
    ["Disinfettare dal basso verso l'alto (dall'ano verso il meato)", 'Clean from back to front (from the anus towards the meatus)'],
    ['Usare la stessa garza per più passaggi', 'Use the same gauze for several strokes'],
    ["Disinfettare dall'esterno verso il meato", 'Clean from the outside towards the meatus'],
    ['Lubrificare solo la punta del catetere, senza gel in uretra', 'Lubricate only the catheter tip, without gel in the urethra'],
    ['Appoggiare la sacca sul letto, sopra il livello della vescica', 'Lay the bag on the bed, above bladder level'],
    ['Sgonfiare e rigonfiare il palloncino per prova', 'Deflate and re-inflate the balloon as a test'],
    ['Lasciare il prepuzio retratto', 'Leave the foreskin retracted'],
    // anatomia
    ['Seleziona una struttura per leggerne la descrizione.', 'Select a structure to read its description.'],
    ['<b>{0}</b> – a circa {1} cm dal meato.<br>{2}', '<b>{0}</b> – about {1} cm from the meatus.<br>{2}'],
    ['Angolo del pene: ', 'Penis angle: '], [' osserva come cambia la curva penoscrotale', ' see how the penoscrotal curve changes'],
    ['Sezione sagittale', 'Sagittal section'], ['Vista esterna', 'External view'],
    ["Anatomia dell'uretra maschile (circa 18–20 cm)", 'Anatomy of the male urethra (about 18–20 cm)'],
    ["Anatomia dell'uretra femminile (circa 3–5 cm)", 'Anatomy of the female urethra (about 3–5 cm)'],
    ['Sezione sagittale schematica, persona supina (testa a sinistra, addome in alto).', 'Schematic sagittal section, patient supine (head to the left, abdomen at the top).'],
    ['Vai alla procedura', 'Go to the procedure'],
    // procedura
    ['Resistenza', 'Resistance'], ['Procedura: cateterismo maschile', 'Procedure: male catheterisation'], ['Procedura: cateterismo femminile', 'Procedure: female catheterisation'],
    ['Profilo delle resistenze (allenamento)', 'Resistance profile (training)'], ['Aptico: {0}', 'Haptic: {0}'],
    ['Bridge aptico non raggiungibile: si continua con il mouse.', 'Haptic bridge not reachable: continuing with the mouse.'],
    ["Input: mouse (trascina verso l'alto per spingere, verso il basso per ritrarre; rotella; frecce ↑ ↓)", 'Input: mouse (drag up to push, down to withdraw; wheel; ↑ ↓ keys)'],
    ['Haptic Touch (fase 2)', 'Haptic Touch (phase 2)'], ['Indirizzo del bridge aptico', 'Haptic bridge address'],
    ['bridge non raggiungibile', 'bridge not reachable'], ['connesso', 'connected'], ['disconnesso', 'disconnected'], ['errore di connessione', 'connection error'],
    ['bridge pronto (premi il pulsante dello stilo per afferrare il catetere)', 'bridge ready (press the stylus button to grip the catheter)'],
    ['<b>Orientamento.</b> Divarica le piccole labbra con la mano non dominante, poi fai clic sul <b>meato uretrale</b>.', '<b>Orientation.</b> Separate the labia minora with your non-dominant hand, then click the <b>urethral meatus</b>.'],
    ['Divarica le piccole labbra', 'Separate the labia minora'],
    ["<b>Orientamento.</b> Retrai il prepuzio, porta il pene in posizione adeguata per l'inserimento, poi lubrifica.", '<b>Orientation.</b> Retract the foreskin, hold the penis in a suitable position for insertion, then lubricate.'],
    ['Retrai il prepuzio', 'Retract the foreskin'], ["Angolo del pene rispetto all'addome ", 'Penis angle to the abdomen '],
    ['Prima retrai il prepuzio.', 'Retract the foreskin first.'],
    ["Gel lubrificante-anestetico instillato in uretra: attendi l'effetto (accelerato).", 'Anaesthetic lubricant gel instilled into the urethra: wait for it to work (sped up).'],
    ['Attesa effetto anestetico: {0} s', 'Waiting for the anaesthetic: {0} s'], ['Lubrificazione completata', 'Lubrication complete'],
    ['Punta del catetere lubrificata.', 'Catheter tip lubricated.'], ['Instilla il gel in uretra', 'Instil the gel into the urethra'], ['Lubrifica la punta del catetere', 'Lubricate the catheter tip'],
    ['Meato identificato.', 'Meatus identified.'], ['<b>Meato identificato.</b> Lubrifica la punta del catetere.', '<b>Meatus identified.</b> Lubricate the catheter tip.'],
    ['Divarica prima le piccole labbra per vedere bene il meato.', 'Separate the labia minora first, to see the meatus clearly.'],
    ['Catetere inserito in vagina: il catetere è contaminato e va sostituito con uno nuovo sterile.', 'Catheter inserted into the vagina: it is contaminated and must be replaced with a new sterile one.'],
    ['Catetere sostituito. Alcuni protocolli lasciano il primo catetere in vagina come riferimento.', 'Catheter replaced. Some protocols leave the first catheter in the vagina as a landmark.'],
    ['Sostituisci il catetere', 'Replace the catheter'],
    ['Catetere sostituito con uno nuovo sterile. Alcuni protocolli lasciano il primo catetere in vagina come riferimento.', 'Catheter replaced with a new sterile one. Some protocols leave the first catheter in the vagina as a landmark.'],
    ['<b>Catetere sostituito.</b> Ora lubrifica la punta del nuovo catetere.', '<b>Catheter replaced.</b> Now lubricate the tip of the new catheter.'],
    ['<b>Catetere sostituito.</b> Divarica le piccole labbra e fai clic sul <b>meato uretrale</b>, tra il clitoride e l\'orifizio vaginale.', '<b>Catheter replaced.</b> Separate the labia minora and click the <b>urethral meatus</b>, between the clitoris and the vaginal opening.'],
    ['<b>Meato identificato.</b> Prima sostituisci il catetere contaminato, poi lubrifica la punta di quello nuovo.', '<b>Meatus identified.</b> First replace the contaminated catheter, then lubricate the tip of the new one.'],
    ['<b>Catetere contaminato.</b> Premi <b>Sostituisci il catetere</b> (pulsante rosso a destra) per prenderne uno nuovo sterile, poi individua il meato.', '<b>Catheter contaminated.</b> Press <b>Replace the catheter</b> (red button on the right) to take a new sterile one, then find the meatus.'],
    ["Non è il meato: il meato si trova tra il clitoride e l'orifizio vaginale.", 'That is not the meatus: the meatus lies between the clitoris and the vaginal opening.'],
    ['Struttura errata.', 'Wrong structure.'], ['Sostituisci prima il catetere contaminato.', 'Replace the contaminated catheter first.'],
    ["<b>Inserimento.</b> Tieni il pene sollevato e fai avanzare il catetere con delicatezza. Se incontri resistenza allo sfintere, fai fare alla persona un <b>respiro profondo</b>; a livello della curva bulbare <b>abbassa il pene</b> verso le gambe. <b>Non forzare mai.</b> Quando vedi l'urina, avanza fino alla biforcazione (+2–3 cm), poi gonfia il palloncino.",
     '<b>Insertion.</b> Keep the penis raised and advance the catheter gently. If you meet resistance at the sphincter, ask the patient to take a <b>deep breath</b>; at the bulbar curve <b>lower the penis</b> towards the legs. <b>Never force.</b> When you see urine, advance up to the bifurcation (+2–3 cm), then inflate the balloon.'],
    ["<b>Inserimento.</b> Fai avanzare il catetere verso l'alto e indietro, con delicatezza. Se senti resistenza, chiedi un <b>respiro profondo</b>. Quando vedi l'urina, avanza ancora di 2–3 cm, poi gonfia il palloncino.",
     '<b>Insertion.</b> Advance the catheter gently, upwards and backwards. If you feel resistance, ask for a <b>deep breath</b>. When you see urine, advance another 2–3 cm, then inflate the balloon.'],
    ['"Faccia un respiro profondo…": lo sfintere si rilassa.', '"Take a deep breath…": the sphincter relaxes.'],
    ['Respiro profondo', 'Deep breath'], ['Gonfia il palloncino', 'Inflate the balloon'], ['Sgonfia il palloncino', 'Deflate the balloon'],
    ['Interrompi e chiama un esperto', 'Stop and call an expert'],
    ['ERRORE: palloncino gonfiato in uretra. Dolore intenso e rischio di lesione: sgonfia subito!', 'ERROR: balloon inflated in the urethra. Severe pain and risk of injury: deflate it now!'],
    ['Palloncino gonfiato in vescica con acqua sterile (10 ml). Ora esegui una trazione delicata.', 'Balloon inflated in the bladder with sterile water (10 ml). Now pull back gently.'],
    ['Palloncino gonfiato vicino al collo vescicale: era meglio avanzare ancora prima di gonfiare.', 'Balloon inflated close to the bladder neck: you should have advanced further before inflating.'],
    ['<b>Trazione delicata.</b> Ritira lentamente il catetere (trascina verso il basso) finché senti la resistenza del palloncino contro il collo vescicale.', '<b>Gentle traction.</b> Slowly withdraw the catheter (drag down) until you feel the balloon resist against the bladder neck.'],
    ['Palloncino sgonfiato. Avanza fino in vescica prima di gonfiare.', 'Balloon deflated. Advance into the bladder before inflating.'],
    ['Interrompere la procedura e chiamare un collega esperto o il medico?', 'Stop the procedure and call an experienced colleague or the doctor?'],
    ['<b>Procedura interrotta.</b> Completa comunque il riordino e la documentazione.', '<b>Procedure stopped.</b> Still complete the tidying up and the documentation.'],
    ['<b>Completamento.</b> Componi la sequenza finale.', '<b>Completion.</b> Build the final sequence.'],
    ['Azioni', 'Actions'], ['Sequenza', 'Sequence'], ['Concludi e valuta', 'Finish and assess'],
    ['Forza eccessiva a livello di: {0}. NON FORZARE: fermati, ritira leggermente, rivaluta.', 'Excessive force at: {0}. DO NOT FORCE: stop, withdraw slightly, reassess.'],
    ['Resistenza elevata.', 'High resistance.'],
    ['Urina nel catetere: sei in vescica. Avanza ancora prima di gonfiare il palloncino.', 'Urine in the catheter: you are in the bladder. Advance a little further before inflating the balloon.'],
    ['Il catetere è inserito fino al raccordo ma non è in vescica: è troppo corto per questa persona.', 'The catheter is in up to the connector but not in the bladder: it is too short for this patient.'],
    ['Palloncino a contatto con il collo vescicale. Ottimo.', 'Balloon resting against the bladder neck. Well done.'],
    ['Sfintere rilassato', 'Sphincter relaxed'], ['Sfintere contratto', 'Sphincter contracted'], ['Profondità:', 'Depth:'], ['Angolo pene: {0}°', 'Penis angle: {0}°'], ['trazione', 'traction'],
    ['Resistenza elevata: procedi con calma.', 'High resistance: go slowly.'],
    ["Resistenza alla curva penoscrotale: solleva il pene a circa 90° rispetto all'addome.", 'Resistance at the penoscrotal curve: raise the penis to about 90° to the abdomen.'],
    ['Curva bulbare: abbassa delicatamente il pene verso le gambe.', 'Bulbar curve: gently lower the penis towards the legs.'],
    ['Sfintere contratto: chiedi un respiro profondo e attendi, senza forzare.', 'Sphincter contracted: ask for a deep breath and wait, without forcing.'],
    ['Resistenza prostatica: non forzare. Valuta un catetere a punta curva o chiama un esperto.', 'Prostatic resistance: do not force. Consider a curved-tip catheter or call an expert.'],
    ['Resistenza al meato: controlla calibro e lubrificazione.', 'Resistance at the meatus: check size and lubrication.'],
    ['Sei contro la parete vescicale: non avanzare oltre.', 'You are against the bladder wall: do not advance further.'],
    ['Resistenza: {0}', 'Resistance: {0}'],
    // nomi delle componenti di resistenza (sim.js) e delle strutture cliccate
    ['Meato', 'Meatus'], ['Curva penoscrotale', 'Penoscrotal curve'], ['Curva bulbare', 'Bulbar curve'], ['Sfintere esterno', 'External sphincter'],
    ['Sfintere uretrale', 'Urethral sphincter'], ['Prostata ipertrofica / collo', 'Enlarged prostate / bladder neck'], ['Collo vescicale', 'Bladder neck'], ['Parete vescicale', 'Bladder wall'],
    ['vagina', 'vagina'], ['clitoride', 'clitoris'], ['ano', 'anus'], ['labbra', 'labia'],
    // disegno
    ['sinfisi', 'symphysis'], ['Clitoride', 'Clitoris'], ['Meato uretrale', 'Urethral meatus'], ['Orifizio vaginale', 'Vaginal opening'], ['Ano', 'Anus'],
    ['Grandi labbra', 'Labia majora'], ['Piccole labbra', 'Labia minora'], ['R (N sim.)', 'R (sim. N)'],
    // valutazione
    ['Mancante: {0}', 'Missing: {0}'], ['Superfluo o errato: {0}', 'Unnecessary or wrong: {0}'],
    ['Catetere in lattice a una persona allergica al lattice.', 'Latex catheter for a patient allergic to latex.'],
    ['Strutture scambiate per il meato: {0}', 'Structures mistaken for the meatus: {0}'],
    ['Inserimento in vagina: catetere sostituito correttamente.', 'Insertion into the vagina: catheter correctly replaced.'],
    ['Inserimento in vagina senza sostituire il catetere.', 'Insertion into the vagina without replacing the catheter.'],
    ['Catetere contaminato non sostituito.', 'Contaminated catheter not replaced.'], ['Prepuzio non retratto.', 'Foreskin not retracted.'],
    ["Pene non sollevato a circa 90° durante l'inserimento nell'uretra peniena ({0}°).", 'Penis not raised to about 90° during insertion through the penile urethra ({0}°).'],
    ['Orientamento anatomico', 'Anatomical orientation'], ['Lubrificazione', 'Lubrication'], ['Lubrificazione non eseguita.', 'Lubrication not performed.'],
    ['Forza eccessiva ({0} N) a {1} cm: {2}.', 'Excessive force ({0} N) at {1} cm: {2}.'],
    ['Picco di forza: {0} N (zona sicura sotto {1} N).', 'Peak force: {0} N (safe zone below {1} N).'],
    ['Non hai mai chiesto un respiro profondo per rilassare lo sfintere.', 'You never asked for a deep breath to relax the sphincter.'],
    ['Non hai abbassato il pene per superare la curva bulbare.', 'You did not lower the penis to pass the bulbar curve.'],
    ["Catetere troppo corto per l'uretra maschile.", 'Catheter too short for the male urethra.'],
    ['Catetere di lunghezza inadeguata.', 'Catheter of unsuitable length.'],
    ['Manovra forzata con rischio di lesione uretrale o falsa strada.', 'Forced manoeuvre with risk of urethral injury or a false passage.'],
    ['Procedura interrotta a {0} cm ({1}): chiedere aiuto davanti a una resistenza che non si supera è il comportamento corretto.', 'Procedure stopped at {0} cm ({1}): asking for help when a resistance cannot be passed is the right thing to do.'],
    ['Avanzamento e gestione delle resistenze', 'Advancement and handling of resistance'],
    ['Palloncino gonfiato troppo vicino al collo vescicale.', 'Balloon inflated too close to the bladder neck.'],
    ['Palloncino gonfiato in uretra (poi corretto).', 'Balloon inflated in the urethra (then corrected).'], ['Palloncino gonfiato in uretra.', 'Balloon inflated in the urethra.'],
    ['Palloncino non gonfiato.', 'Balloon not inflated.'], ['Trazione delicata di verifica non eseguita.', 'Gentle check traction not performed.'],
    ['Palloncino e verifica', 'Balloon and check'], ['Completamento e documentazione', 'Completion and documentation'],
    ['Prepuzio non riposizionato: rischio di parafimosi.', 'Foreskin not replaced: risk of paraphimosis.'],
    ['Prova superata', 'Passed'], ['Prova da ripetere', 'Not passed: try again'],
    ['Modalità esame · durata {0} min {1} s · catetere {2} Ch', 'Exam mode · time {0} min {1} s · catheter {2} Ch'],
    ['Modalità allenamento · durata {0} min {1} s · catetere {2} Ch', 'Training mode · time {0} min {1} s · catheter {2} Ch'],
    ['Errori critici', 'Critical errors'], ['Area', 'Area'], ['Punti', 'Points'], ['Osservazioni', 'Comments'],
    ['Soglia indicativa: 70/100 e nessun errore critico. Punteggi e soglie sono da concordare con i docenti.', 'Indicative pass mark: 70/100 and no critical errors. Scores and thresholds should be agreed with the teaching staff.'],
    ['Stampa / PDF', 'Print / PDF'], ['Ripeti lo stesso scenario', 'Repeat the same scenario'], ['Nuova prova', 'New attempt'],
    // pagina
    ['simulatore di cateterismo vescicale · uomo e donna', 'urinary catheterisation simulator · men and women'],
    ["Strumento didattico – anatomia schematica e forze simulate, da validare con professionisti. Non sostituisce l'addestramento su manichino né la supervisione clinica.",
     'Teaching tool – schematic anatomy and simulated forces, to be validated by clinicians. It does not replace manikin training or clinical supervision.'],
    ['Virtual Catheter Trainer – Simulatore di cateterismo vescicale', 'Virtual Catheter Trainer – Urinary catheterisation simulator']
  ];
  const dict = new Map(EN);
  VCT.i18nMissing = new Set();

  VCT.tr = function (s, ...args) {
    let out = (lang === 'en' && dict.has(s)) ? dict.get(s) : s;
    if (lang === 'en' && !dict.has(s)) VCT.i18nMissing.add(s);   // per i test: testi senza traduzione
    return args.length ? out.replace(/\{(\d+)\}/g, (m, i) => args[+i] ?? '') : out;
  };

  // testi didattici: fusione di data.en.js in data.js (array per posizione, oggetti per chiave)
  function merge(base, over) {
    if (Array.isArray(base) && Array.isArray(over)) return base.map((b, i) => i < over.length ? merge(b, over[i]) : b);
    if (base && typeof base === 'object' && over && typeof over === 'object') {
      const o = { ...base }; Object.keys(over).forEach(k => { o[k] = k in base ? merge(base[k], over[k]) : over[k]; }); return o;
    }
    return over === undefined ? base : over;
  }
  if (lang === 'en' && VCT.dataEn) VCT.data = merge(VCT.data, VCT.dataEn);

  // testi statici della pagina e selettore di lingua
  VCT.i18nPage = function () {
    document.documentElement.lang = lang;
    document.title = VCT.tr(document.title);
    document.querySelectorAll('[data-i18n]').forEach(e => { e.textContent = VCT.tr(e.textContent.trim()); });
    const b = document.getElementById('lang');
    if (b) {
      b.textContent = lang === 'en' ? '🇮🇹 Italiano' : '🇬🇧 English';
      b.onclick = () => {
        const busy = VCT.app && VCT.app.session;
        if (busy && !confirm(lang === 'en' ? 'Switch to Italian? The current attempt will be lost.' : 'Passare all\'inglese? La prova in corso andrà persa.')) return;
        try { localStorage.setItem('vct-lang', lang === 'en' ? 'it' : 'en'); } catch (e) {}
        const u = new URL(location.href); u.searchParams.delete('lang'); location.href = u.href;
      };
    }
  };
})();

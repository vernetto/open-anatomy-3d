/* Accessi e procedure – spiegazioni: che cos'è ogni oggetto del materiale (desc, neutra: non dice se serve),
   perché serve in quella procedura (use) e perché si fa ogni passaggio della sequenza (why).
   Si aggancia ai dati di js/data.js. */
window.VAP = window.VAP || {};
(function () {
  const L = VAP.L;

  /* che cos'è e a che cosa serve in generale (per chiave della foto) */
  VAP.matDesc = {
    gloves_ns: L('Guanti monouso in nitrile o lattice, non sterili: la barriera delle precauzioni standard in ogni manovra con possibile contatto con sangue o liquidi biologici.', 'Non-sterile disposable nitrile or latex gloves: the barrier of standard precautions whenever you may touch blood or body fluids.'),
    gloves_s: L('Guanti sterili, in una confezione che si apre con tecnica asettica: servono nelle procedure sterili (cateterismo vescicale, medicazioni chirurgiche, accessi venosi centrali).', 'Sterile gloves, in a pack opened with aseptic technique: used for sterile procedures (urinary catheterisation, surgical dressings, central lines).'),
    tourniquet: L('Laccio emostatico: fascia elastica stretta attorno all\'arto che rallenta il ritorno del sangue venoso, così le vene si gonfiano e si vedono e palpano meglio.', 'Tourniquet: an elastic band tied round the limb that slows the return of venous blood, so the veins fill and are easier to see and feel.'),
    swab: L('Tampone imbevuto di antisettico (alcol 70% o clorexidina 2% in alcol): disinfetta la cute prima di una puntura. Funziona davvero solo se lo lasci asciugare.', 'Swab soaked in antiseptic (70% alcohol or 2% chlorhexidine in alcohol): disinfects the skin before a puncture. It only works if you let it dry.'),
    holder: L('Camicia con ago a doppia punta del sistema sottovuoto: una punta entra in vena, l\'altra, coperta da una guaina di gomma, buca il tappo della provetta. Le provette si riempiono da sole grazie al vuoto.', 'Holder with a double-ended needle of the vacuum system: one end goes into the vein, the other, under a rubber sleeve, pierces the tube stopper. The tubes fill by themselves thanks to the vacuum.'),
    tubes: L('Provette sottovuoto con tappo colorato: il colore dice quale additivo contengono (citrato, attivatore con gel, eparina, EDTA, fluoruro) e quindi per quali esami sono.', 'Vacuum tubes with coloured caps: the colour tells you the additive inside (citrate, clot activator with gel, heparin, EDTA, fluoride) and so which tests they are for.'),
    gauze: L('Garze di cotone, sterili in confezione singola: per comprimere un punto di puntura, pulire e coprire.', 'Cotton gauze squares, sterile in single packs: to press on a puncture site, to clean and to cover.'),
    plaster: L('Cerotto con tamponcino: copre il piccolo foro dopo la compressione.', 'Plaster with a small pad: covers the tiny hole after pressure.'),
    sharps: L('Contenitore rigido per aghi e taglienti, a prova di perforazione: va tenuto a portata di mano e chiuso quando è pieno per tre quarti.', 'Rigid, puncture-proof container for needles and sharps: keep it within reach and close it when three-quarters full.'),
    pad: L('Traversa assorbente monouso o telino: protegge il letto e crea un piano di lavoro pulito sotto il braccio.', 'Disposable absorbent pad or towel: protects the bed and gives a clean surface under the arm.'),
    cannula: L('Ago cannula (catetere venoso periferico): un tubicino di plastica che resta in vena per le infusioni. Il 14 G, arancione, è il più grosso: per trasfusioni e infusioni rapidissime in emergenza.', 'Peripheral cannula: a small plastic tube that stays in the vein for infusions. The orange 14 G is the largest: for very rapid transfusion and infusion in emergencies.'),
    cotton: L('Batuffolo di cotone idrofilo: assorbe bene ma perde fibre.', 'Cotton wool ball: absorbs well but sheds fibres.'),
    syringe50: L('Siringa da 50–60 ml: per pompe siringa, lavaggi e aspirazioni di grandi volumi.', '50–60 ml syringe: for syringe pumps, flushing and aspirating large volumes.'),
    syringe10: L('Siringa comune da 10 ml, senza additivi: per diluire, lavare o prelevare quando non serve un anticoagulante.', 'Ordinary 10 ml syringe, no additive: for diluting, flushing or sampling when no anticoagulant is needed.'),
    abgsyringe: L('Siringa per emogasanalisi: contiene eparina secca, che non diluisce il campione, e un pistone che si alza da solo con la pressione arteriosa. Ha un tappo per eliminare l\'aria.', 'Blood gas syringe: it contains dry heparin, which does not dilute the sample, and a plunger that rises by itself under arterial pressure. It has a cap to get rid of air.'),
    towel: L('Telino arrotolato: sotto il polso lo tiene esteso, e così l\'arteria radiale si avvicina alla cute e resta ferma.', 'Rolled towel: under the wrist it keeps it extended, which brings the radial artery close to the skin and holds it still.'),
    capbubble: L('Tappo della siringa: dopo aver espulso le bolle la chiude, così il campione non scambia gas con l\'aria.', 'Syringe cap: once the bubbles are out it seals the syringe, so the sample does not exchange gases with the air.'),
    lidocaine: L('Lidocaina: anestetico locale. Un piccolo pomfo sottocute rende meno dolorosa una puntura arteriosa.', 'Lidocaine: a local anaesthetic. A small bleb under the skin makes an arterial puncture less painful.'),
    ampoule: L('Fiala o flaconcino del farmaco: prima di aspirarlo si controlla con la prescrizione nome, dose, via e scadenza.', 'Drug ampoule or vial: before drawing it up you check name, dose, route and expiry against the prescription.'),
    syringe5: L('Siringa da 3–5 ml: il volume giusto per un\'iniezione intramuscolare (nel ventrogluteale dell\'adulto si arriva a circa 3 ml).', '3–5 ml syringe: the right size for an intramuscular injection (up to about 3 ml in the adult ventrogluteal site).'),
    needle_draw: L('Ago per aspirare, grosso (spesso 18 G), smusso o con filtro: serve solo a caricare la siringa. Il filtro trattiene le schegge di vetro della fiala.', 'Drawing-up needle, wide (often 18 G), blunt or with a filter: only for filling the syringe. The filter holds back glass fragments from the ampoule.'),
    needles: L('Aghi per intramuscolo 21–23 G in varie lunghezze (25, 38, 50 mm): la lunghezza si sceglie in base allo spessore del sottocute del paziente.', '21–23 G intramuscular needles in several lengths (25, 38, 50 mm): the length depends on the thickness of the patient\'s fat.'),
    insulin: L('Ago da insulina, sottile e corto (4–8 mm): per le iniezioni sottocutanee.', 'Insulin needle, thin and short (4–8 mm): for subcutaneous injections.'),
    ice: L('Ghiaccio o borsa del ghiaccio: riduce gonfiore e dolore dopo un trauma.', 'Ice or an ice pack: reduces swelling and pain after an injury.'),
    ngtube: L('Sondino naso-gastrico: tubo morbido con fori laterali in punta e tacche di misura. Il Salem ha un secondo lume, la presa d\'aria, che permette di drenare senza risucchiare la mucosa.', 'Nasogastric tube: a soft tube with side holes at the tip and length markings. A sump tube has a second lumen, the air vent, so it drains without sucking on the stomach lining.'),
    lubricant: L('Gel lubrificante idrosolubile: fa scivolare la sonda nella narice e, se finisce nelle vie aeree, si scioglie senza danni.', 'Water-soluble lubricating gel: lets the tube slide through the nostril and, if it reaches the airway, dissolves harmlessly.'),
    enteral: L('Siringa enterale con attacco ENFit: non si collega alle linee endovenose, quindi evita errori di via. Serve ad aspirare dal sondino e a lavarlo.', 'Enteral syringe with an ENFit connector: it cannot be connected to intravenous lines, which prevents wrong-route errors. Used to aspirate from and flush the tube.'),
    ph: L('Cartine pH graduate, marcate CE per l\'aspirato gastrico: danno un numero e distinguono l\'acidità dello stomaco.', 'Graduated pH strips, CE-marked for gastric aspirate: they give a number and pick up the acidity of the stomach.'),
    water: L('Bicchiere d\'acqua con cannuccia: piccoli sorsi aiutano a deglutire mentre la sonda avanza.', 'Glass of water with a straw: small sips help swallowing while the tube advances.'),
    tape: L('Cerotto o fissaggio nasale: tiene il sondino fermo al segno.', 'Tape or a nasal fixation device: keeps the tube at its mark.'),
    drainbag: L('Sacca di drenaggio graduata: raccoglie per caduta il contenuto gastrico e permette di misurarlo.', 'Graduated drainage bag: collects stomach contents by gravity and lets you measure them.'),
    kidney: L('Arcella (bacinella reniforme) e fazzoletti: per vomito, secrezioni e lacrimazione durante l\'inserimento.', 'Kidney dish and tissues: for vomit, secretions and watering eyes during insertion.'),
    stethoscope: L('Fonendoscopio: per auscultare cuore, polmoni e addome.', 'Stethoscope: to listen to the heart, lungs and abdomen.'),
    litmus: L('Cartina al tornasole: dice solo se una soluzione è acida o basica, senza un valore numerico.', 'Litmus paper: only tells acid from alkaline, with no number.'),
    vaseline: L('Vaselina: lubrificante a base di petrolio, non si scioglie in acqua.', 'Petroleum jelly: an oil-based lubricant that does not dissolve in water.'),
  };

  /* perché serve in questa procedura (solo per il materiale giusto) */
  const USE = {
    venipuncture: {
      gloves: L('Ti proteggono dal sangue. Bastano non sterili: il punto disinfettato non lo tocchi più.', 'They protect you from blood. Non-sterile is enough: you no longer touch the disinfected site.'),
      tourniquet: L('Gonfia la vena perché tu la veda e la senta. Massimo un minuto, se no gli esami risultano alterati.', 'It fills the vein so you can see and feel it. One minute at most, or the results are altered.'),
      alcohol: L('Toglie i germi della cute, che altrimenti l\'ago porterebbe nel sangue e nelle provette.', 'It removes skin germs that the needle would otherwise carry into the blood and the tubes.'),
      holder: L('È lo strumento del prelievo: l\'ago entra in vena e le provette, inserite nella camicia, si riempiono per il vuoto. Il 21 G è il calibro standard: non emolizza.', 'It is the sampling device: the needle enters the vein and the tubes, pushed into the holder, fill by vacuum. 21 G is the standard gauge: it does not haemolyse.'),
      tubes: L('Ogni esame prescritto ha la sua provetta; etichette e richiesta collegano il sangue alla paziente giusta.', 'Each prescribed test has its own tube; labels and the request form link the blood to the right patient.'),
      gauze: L('Per comprimere il foro dopo il prelievo, senza lasciare fibre.', 'To press on the puncture afterwards, without leaving fibres.'),
      plaster: L('Copre il foro dopo la compressione.', 'Covers the hole after pressure.'),
      sharps: L('Lì getti subito l\'ago, senza rincappucciarlo: niente punture accidentali.', 'You drop the needle in it at once, without recapping: no needlestick injuries.'),
      pad: L('Protegge il letto e dà un piano pulito al braccio.', 'Protects the bed and gives the arm a clean surface.'),
    },
    abg: {
      gloves: L('Precauzioni standard: il sangue arterioso esce sotto pressione.', 'Standard precautions: arterial blood comes out under pressure.'),
      abgsyr: L('È la siringa del campione: eparina secca per non farlo coagulare e pistone che sale da solo, segno che sei in arteria.', 'It is the sample syringe: dry heparin so the sample does not clot, and a plunger that rises by itself, the sign you are in the artery.'),
      antisept: L('Disinfetta la cute prima della puntura.', 'Disinfects the skin before the puncture.'),
      gauze: L('Per la compressione ferma di 3–5 minuti dopo la puntura.', 'For firm pressure for 3–5 minutes after the puncture.'),
      towel: L('Sotto il polso lo tiene esteso: l\'arteria sale in superficie e non scappa.', 'Under the wrist it keeps it extended: the artery comes up to the surface and does not slip away.'),
      cap: L('Chiude la siringa dopo aver tolto le bolle: l\'aria falserebbe i gas.', 'Seals the syringe once the bubbles are out: air would alter the gases.'),
      sharps: L('Per l\'ago, subito dopo l\'estrazione.', 'For the needle, straight after removal.'),
      lido: L('Se il protocollo lo prevede, rende meno dolorosa la puntura, che è più fastidiosa di un prelievo venoso.', 'If your protocol includes it, it makes the puncture less painful; it hurts more than a venous sample.'),
    },
    imvg: {
      gloves: L('Precauzioni standard.', 'Standard precautions.'),
      drug: L('Va confrontato con la prescrizione prima di prepararlo: giusto farmaco, dose, via, ora.', 'Check it against the prescription before preparing it: right drug, dose, route, time.'),
      syr: L('Il volume giusto per 2 ml di farmaco.', 'The right size for 2 ml of drug.'),
      drawup: L('Carichi il farmaco con questo, poi lo cambi: l\'ago che ha bucato il tappo è smussato e sporco di farmaco.', 'You draw up the drug with it, then change it: a needle that has pierced the stopper is blunt and coated in drug.'),
      imneedle: L('È l\'ago dell\'iniezione: la lunghezza deve superare il sottocute ed entrare nel muscolo.', 'It is the injection needle: it must be long enough to pass the fat and enter the muscle.'),
      swab: L('Disinfezione della cute, se il protocollo la prevede.', 'Skin disinfection, if your protocol requires it.'),
      gauze: L('Per appoggiarla sul punto dopo l\'estrazione, senza massaggiare.', 'To lay on the site after withdrawal, without rubbing.'),
      sharps: L('Per l\'ago, senza rincappucciarlo.', 'For the needle, without recapping it.'),
    },
    ngt: {
      gloves: L('Durante l\'inserimento la paziente può tossire, avere conati o vomitare: proteggi mani, occhi e viso.', 'During insertion she may cough, gag or vomit: protect your hands, eyes and face.'),
      tube: L('Il dispositivo prescritto: per la decompressione serve un calibro grosso a doppio lume.', 'The prescribed device: decompression needs a wide, double-lumen tube.'),
      lube: L('Fa scorrere la sonda nella narice con meno dolore; idrosolubile, quindi sicuro se finisce nei polmoni.', 'Lets the tube slide through the nostril with less pain; water-soluble, so safe if it reaches the lungs.'),
      syr: L('Per aspirare il contenuto gastrico e misurarne il pH, e poi per lavare il sondino.', 'To aspirate stomach contents and test their pH, and then to flush the tube.'),
      ph: L('Sono il controllo di prima linea: pH 5,5 o meno vuol dire stomaco.', 'They are the first-line check: pH 5.5 or below means stomach.'),
      water: L('I sorsi la aiutano a deglutire proprio mentre la sonda passa dalla faringe all\'esofago.', 'The sips help her swallow just as the tube passes from the pharynx into the oesophagus.'),
      tape: L('Fissa il sondino al segno senza premere sulla narice.', 'Secures the tube at its mark without pressing on the nostril.'),
      bag: L('Per la decompressione: il contenuto dello stomaco scende nella sacca.', 'For decompression: the stomach contents drain into the bag.'),
      bowl: L('I conati e il vomito sono frequenti durante l\'inserimento.', 'Gagging and vomiting are common during insertion.'),
    },
  };

  /* perché si fa ogni passaggio della sequenza */
  const WHY = {
    venipuncture: {
      id: L('Un errore di identificazione attribuisce gli esami alla persona sbagliata: sempre due identificativi.', 'A wrong identification gives the results to the wrong person: always two identifiers.'),
      explain: L('Serve il consenso; chi è già svenuto si fa sdraiare; con gli anticoagulanti la compressione è più lunga.', 'You need consent; someone who has fainted before should lie down; anticoagulants mean longer pressure.'),
      hands: L('L\'igiene delle mani protegge la paziente, i guanti proteggono te.', 'Hand hygiene protects the patient, gloves protect you.'),
      tq: L('Gonfia la vena; oltre un minuto il sangue si concentra e potassio, proteine e calcio risultano falsi.', 'It fills the vein; after a minute the blood concentrates and potassium, proteins and calcium come out wrong.'),
      palpate: L('Una buona vena si sente elastica e rimbalza sotto il dito: conta più del vederla.', 'A good vein feels springy under your finger: that matters more than seeing it.'),
      disinfect: L('L\'antisettico agisce asciugando; se ripalpi, ricontamini il punto.', 'The antiseptic works as it dries; palpating again recontaminates the site.'),
      anchor: L('Le vene rotolano sotto la punta: la cute tesa le tiene ferme.', 'Veins roll away from the tip: taut skin holds them still.'),
      insert: L('Angolo basso e bisello in alto: entri nella vena senza trapassarla.', 'Low angle and bevel up: you enter the vein without going through it.'),
      tubes: L('L\'ordine evita che l\'additivo di una provetta contamini la successiva; capovolgerle mescola l\'additivo senza rompere i globuli rossi.', 'The order stops one tube\'s additive contaminating the next; inverting mixes the additive without breaking red cells.'),
      release: L('Con il laccio stretto la vena è in pressione: estraendo, il sangue esce e si forma l\'ematoma.', 'With the tourniquet on the vein is under pressure: on removal blood escapes and a haematoma forms.'),
      remove: L('Le punture accidentali avvengono quasi tutte tra l\'estrazione e lo smaltimento dell\'ago.', 'Most needlestick injuries happen between removal and disposal of the needle.'),
      press: L('A braccio disteso il foro si chiude; piegando il gomito si riapre.', 'With the arm straight the hole closes; bending the elbow reopens it.'),
      label: L('Etichettare lontano dalla paziente è la causa classica delle provette scambiate.', 'Labelling away from the patient is the classic cause of mixed-up tubes.'),
    },
    abg: {
      id: L('Senza ossigeno somministrato e temperatura i valori di PaO₂ non si interpretano.', 'Without the oxygen given and the temperature, PaO₂ cannot be interpreted.'),
      stable: L('Dopo un cambio di ossigeno la PaO₂ impiega diversi minuti a stabilizzarsi.', 'After a change in oxygen, PaO₂ takes several minutes to settle.'),
      allen: L('Se la radiale si chiude per spasmo o ematoma, la mano deve ricevere sangue dall\'ulnare.', 'If the radial artery closes from spasm or haematoma, the hand must get blood from the ulnar artery.'),
      position: L('L\'estensione porta l\'arteria in superficie e la blocca contro il radio.', 'Extension brings the artery to the surface and holds it against the radius.'),
      palpate: L('Dove il polso è più forte l\'arteria è più superficiale e proprio sotto le dita.', 'Where the pulse is strongest the artery is most superficial and right under your fingers.'),
      disinfect: L('Riduce il rischio di infezione nel punto di puntura.', 'Reduces the risk of infection at the puncture site.'),
      insert: L('Contro il flusso e a 30–45°: tragitto breve fino all\'arteria e parete che si richiude meglio.', 'Against the flow and at 30–45°: a short path to the artery and a wall that closes better.'),
      fill: L('Se la siringa si riempie da sola sei in arteria; se devi aspirare, probabilmente sei in vena.', 'If the syringe fills by itself you are in the artery; if you must aspirate, you are probably in a vein.'),
      press: L('Nell\'arteria c\'è alta pressione: senza compressione lunga si forma un ematoma.', 'The artery is under high pressure: without long pressure a haematoma forms.'),
      bubbles: L('L\'aria falsa i gas; rotolare la siringa mescola l\'eparina ed evita i coaguli.', 'Air alters the gases; rolling the syringe mixes the heparin and prevents clots.'),
      analyse: L('Le cellule del sangue continuano a consumare ossigeno: se il campione aspetta, la PaO₂ cala.', 'Blood cells keep using oxygen: if the sample waits, PaO₂ falls.'),
    },
    imvg: {
      rights: L('Gli errori di terapia nascono quasi sempre da un controllo saltato.', 'Medication errors almost always come from a skipped check.'),
      prepare: L('L\'ago che ha bucato il tappo è smussato e sporco di farmaco: cambiarlo fa meno male e irrita meno.', 'A needle that has pierced the stopper is blunt and coated in drug: changing it hurts less and irritates less.'),
      position: L('Con il ginocchio flesso il gluteo è rilassato: meno dolore e reperi più facili da sentire.', 'With the knee bent the gluteal muscles relax: less pain and landmarks easier to feel.'),
      landmark: L('Le ossa non cambiano con il peso: i reperi ossei sono il modo sicuro di trovare il sito.', 'Bones do not change with weight: bony landmarks are the safe way to find the site.'),
      site: L('Al centro della V c\'è il medio gluteo, spesso e lontano da nervo sciatico e vasi.', 'At the centre of the V lies gluteus medius, thick and far from the sciatic nerve and vessels.'),
      ztrack: L('Lasciando la cute il tragitto si chiude a zig-zag: il farmaco non risale nel sottocute.', 'When you release the skin the track closes in a zigzag: the drug does not leak back into the fat.'),
      insert: L('A 90° raggiungi il muscolo per la via più breve; il gesto rapido fa meno male.', 'At 90° you reach the muscle by the shortest path; a quick dart hurts less.'),
      inject: L('Lentamente il muscolo si distende e accoglie il farmaco con meno dolore.', 'Slowly, the muscle stretches and takes the drug with less pain.'),
      wait: L('Dai al farmaco il tempo di distribuirsi prima di aprire il tragitto.', 'You give the drug time to spread before opening the track.'),
      dispose: L('Rincappucciare causa punture accidentali; massaggiare spinge il farmaco nel sottocute.', 'Recapping causes needlesticks; rubbing pushes the drug into the fat.'),
      record: L('Documentare evita una seconda dose; osservare coglie presto una reazione allergica.', 'Recording prevents a second dose; observing catches an allergic reaction early.'),
    },
    ngt: {
      id: L('Un segnale concordato, come alzare la mano, dà alla paziente il controllo e la fa collaborare.', 'An agreed signal, such as raising a hand, gives the patient control and helps her cooperate.'),
      check: L('Con una frattura della base cranica la sonda può entrare nel cranio; con le varici esofagee può farle sanguinare.', 'With a skull-base fracture the tube can enter the skull; with oesophageal varices it can make them bleed.'),
      position: L('Da seduta e con la testa neutra si deglutisce meglio e si rischia meno l\'aspirazione.', 'Sitting up with the head neutral, swallowing works better and aspiration is less likely.'),
      nostril: L('Una narice ostruita fa male e sanguina.', 'A blocked nostril hurts and bleeds.'),
      nex: L('Stima la distanza fino allo stomaco: il segno ti dice dove fermarti.', 'It estimates the distance to the stomach: the mark tells you where to stop.'),
      lube: L('Riduce attrito e lesioni della mucosa nasale.', 'Reduces friction and damage to the nasal lining.'),
      insert: L('Il pavimento del naso è orizzontale: verso l\'alto si urtano i turbinati.', 'The nasal floor is horizontal: aiming upwards hits the turbinates.'),
      flex: L('Il mento al petto chiude la via aerea; la deglutizione abbassa l\'epiglottide e apre l\'esofago.', 'Chin to chest closes the airway; swallowing tips the epiglottis down and opens the oesophagus.'),
      mark: L('Tosse, cianosi o voce assente vogliono dire via aerea: continuare porterebbe la sonda nel polmone.', 'Coughing, cyanosis or loss of voice mean airway: going on would put the tube into the lung.'),
      ph: L('Al letto del paziente solo l\'acidità dell\'aspirato distingue in modo affidabile lo stomaco dai bronchi.', 'At the bedside only the acidity of the aspirate reliably tells stomach from bronchi.'),
      secure: L('Con il segno esterno registrato ti accorgi se la sonda si sposta.', 'With the external mark recorded you notice if the tube moves.'),
    },
  };

  for (const id in USE) {
    const p = VAP.procs[id]; if (!p) continue;
    p.equipment.forEach(e => { if (USE[id][e.id]) e.use = USE[id][e.id]; e.desc = VAP.matDesc[e.photo]; });
    p.sequence.steps.forEach(s => { if (WHY[id][s.id]) s.why = WHY[id][s.id]; });
  }
})();

/* Strutture del sistema nervoso centrale. S(id, gruppo, nome, nome latino, dove, funzione, connessioni, danno[, {ba: aree di Brodmann, x: 1 = non distinguibile nelle foto}])
   Ogni testo è [italiano, inglese]. '' = campo non pertinente. */
'use strict';
const STR = {};
const S_ = (id, g, n, la, w, f, c, d, o) => { STR[id] = Object.assign({ id, g, n, la, w, f, c, d }, o || {}); };
const SG = {
  cx: { n: ['Corteccia e solchi', 'Cortex and sulci'], col: '#f2c66d' },
  wm: { n: ['Sostanza bianca', 'White matter'], col: '#f4f1e6' },
  bn: { n: ['Nuclei e sistema limbico', 'Nuclei and limbic system'], col: '#b07ad8' },
  di: { n: ['Diencefalo', 'Diencephalon'], col: '#ff9f5a' },
  bs: { n: ['Tronco encefalico', 'Brainstem'], col: '#5ec98b' },
  cn: { n: ['Nervi cranici', 'Cranial nerves'], col: '#ffe14d' },
  cb: { n: ['Cervelletto', 'Cerebellum'], col: '#6fd6d0' },
  sc: { n: ['Midollo spinale', 'Spinal cord'], col: '#8fd15e' },
  me: { n: ['Meningi e seni venosi', 'Meninges and venous sinuses'], col: '#8fa8ff' },
  cs: { n: ['Ventricoli e liquor', 'Ventricles and CSF'], col: '#6fb6ff' },
  va: { n: ['Vasi', 'Vessels'], col: '#ff6f5e' },
  mi: { n: ['Al microscopio', 'Under the microscope'], col: '#ff9fd0' }
};

/* ===== Corteccia ===== */
S_('frontal', 'cx', ['Lobo frontale', 'Frontal lobe'], 'Lobus frontalis',
  ['Davanti al solco centrale e sopra il solco laterale. È il lobo più grande.', 'In front of the central sulcus and above the lateral sulcus. It is the largest lobe.'],
  ['Movimento volontario (area motoria primaria e premotoria), produzione del linguaggio (area di Broca, di solito a sinistra), pianificazione, attenzione, controllo degli impulsi, comportamento sociale (corteccia prefrontale).', 'Voluntary movement (primary motor and premotor areas), speech production (Broca\'s area, usually left), planning, attention, impulse control, social behaviour (prefrontal cortex).'],
  ['Fasci motori verso tronco e midollo; circuiti con nuclei della base, talamo e cervelletto; fascicolo arcuato con le aree del linguaggio.', 'Motor tracts to brainstem and cord; loops with the basal nuclei, thalamus and cerebellum; arcuate fasciculus to the language areas.'],
  ['Emiparesi controlaterale, afasia non fluente, apatia oppure disinibizione, perdita di iniziativa e di giudizio.', 'Contralateral hemiparesis, non-fluent aphasia, apathy or disinhibition, loss of drive and judgement.']);
S_('parietal', 'cx', ['Lobo parietale', 'Parietal lobe'], 'Lobus parietalis',
  ['Dietro il solco centrale, davanti al solco parieto-occipitale, sopra il solco laterale.', 'Behind the central sulcus, in front of the parieto-occipital sulcus, above the lateral sulcus.'],
  ['Sensibilità del corpo (giro postcentrale) e integrazione fra tatto, vista e posizione: schema corporeo, orientamento nello spazio, lettura, calcolo.', 'Body sensation (postcentral gyrus) and integration of touch, vision and position: body image, spatial orientation, reading, calculation.'],
  ['Riceve dal talamo (nuclei ventrali posteriori); parla con aree visive, uditive e premotorie.', 'Receives from the thalamus (ventral posterior nuclei); talks to visual, auditory and premotor areas.'],
  ['Perdita della sensibilità fine controlaterale, astereognosia. A destra: neglect, il paziente ignora la metà sinistra dello spazio. A sinistra: aprassia, difficoltà di lettura e calcolo.', 'Loss of fine sensation on the opposite side, astereognosis. Right side: neglect, the patient ignores the left half of space. Left side: apraxia, trouble reading and calculating.']);
S_('temporal', 'cx', ['Lobo temporale', 'Temporal lobe'], 'Lobus temporalis',
  ['Sotto il solco laterale, nella fossa cranica media.', 'Below the lateral sulcus, in the middle cranial fossa.'],
  ['Udito (giri temporali trasversi), comprensione del linguaggio (area di Wernicke), riconoscimento di volti e oggetti; nella parte mediale, memoria (ippocampo) ed emozioni (amigdala).', 'Hearing (transverse temporal gyri), language comprehension (Wernicke\'s area), recognition of faces and objects; medially, memory (hippocampus) and emotion (amygdala).'],
  ['Via acustica dal corpo genicolato mediale; fascicolo arcuato con il lobo frontale; fornice dall\'ippocampo.', 'Auditory pathway from the medial geniculate body; arcuate fasciculus with the frontal lobe; fornix from the hippocampus.'],
  ['Afasia di comprensione (emisfero dominante), crisi epilettiche focali, disturbi di memoria, perdita del quarto superiore del campo visivo opposto.', 'Comprehension aphasia (dominant hemisphere), focal seizures, memory problems, loss of the upper quarter of the opposite visual field.']);
S_('occipital', 'cx', ['Lobo occipitale', 'Occipital lobe'], 'Lobus occipitalis',
  ['Polo posteriore dell\'emisfero, dietro il solco parieto-occipitale; poggia sul tentorio del cervelletto.', 'The posterior pole of the hemisphere, behind the parieto-occipital sulcus; it rests on the tentorium.'],
  ['Vista: area visiva primaria attorno al solco calcarino e, intorno, le aree che analizzano forma, colore e movimento.', 'Vision: primary visual area around the calcarine sulcus and, around it, the areas that analyse shape, colour and motion.'],
  ['Radiazione ottica dal corpo genicolato laterale; vie verso il lobo parietale («dove») e temporale («che cosa»).', 'Optic radiation from the lateral geniculate body; pathways to the parietal ("where") and temporal ("what") lobes.'],
  ['Emianopsia omonima controlaterale: si perde la stessa metà del campo visivo nei due occhi. Lesione dei due lati: cecità corticale, con pupille che reagiscono alla luce.', 'Contralateral homonymous hemianopia: the same half of the visual field is lost in both eyes. Damage on both sides: cortical blindness, with pupils that still react to light.'], { ba: '17, 18, 19' });
S_('insula', 'cx', ['Insula', 'Insula'], 'Insula',
  ['In fondo al solco laterale, nascosta dagli opercoli frontale, parietale e temporale. Si vede solo divaricando o asportando gli opercoli.', 'At the bottom of the lateral sulcus, hidden by the frontal, parietal and temporal opercula. It is seen only by opening or removing the opercula.'],
  ['Gusto, sensazioni dai visceri, dolore e temperatura, consapevolezza dello stato del corpo.', 'Taste, sensations from the viscera, pain and temperature, awareness of the state of the body.'],
  ['Talamo, amigdala, corteccia cingolata, ipotalamo.', 'Thalamus, amygdala, cingulate cortex, hypothalamus.'],
  ['Alterazioni del gusto e della percezione del dolore; fa parte del territorio dell\'arteria cerebrale media.', 'Changes in taste and pain perception; it lies in the middle cerebral artery territory.']);
S_('limbic', 'cx', ['Lobo limbico', 'Limbic lobe'], 'Lobus limbicus',
  ['Anello di corteccia sulla faccia mediale, attorno al corpo calloso: giro del cingolo, istmo, giro paraippocampale e uncus.', 'A ring of cortex on the medial surface around the corpus callosum: cingulate gyrus, isthmus, parahippocampal gyrus and uncus.'],
  ['Emozioni, motivazione, memoria: è la parte corticale del sistema limbico.', 'Emotion, motivation, memory: it is the cortical part of the limbic system.'],
  ['Ippocampo, amigdala, fornice, corpi mammillari, nuclei anteriori del talamo.', 'Hippocampus, amygdala, fornix, mammillary bodies, anterior thalamic nuclei.'],
  ['Amnesia, cambiamenti emotivi, crisi epilettiche.', 'Amnesia, emotional change, seizures.']);
S_('precg', 'cx', ['Giro precentrale (area motoria primaria)', 'Precentral gyrus (primary motor area)'], 'Gyrus precentralis',
  ['Nel lobo frontale, subito davanti al solco centrale. È l\'area 4 di Brodmann.', 'In the frontal lobe, just in front of the central sulcus. It is Brodmann area 4.'],
  ['Comanda i movimenti volontari della metà opposta del corpo. È organizzato come un omuncolo: piede e gamba sulla faccia mediale, mano e faccia su quella laterale, con mano, labbra e lingua molto estese.', 'Commands voluntary movement of the opposite half of the body. It is arranged as a homunculus: foot and leg on the medial surface, hand and face on the lateral one, with a very large area for hand, lips and tongue.'],
  ['Fascio corticospinale e corticonucleare attraverso la capsula interna.', 'Corticospinal and corticonuclear tracts through the internal capsule.'],
  ['Paralisi della parte del corpo corrispondente, dal lato opposto; dopo la fase flaccida iniziale compaiono spasticità e segno di Babinski.', 'Paralysis of the matching body part on the opposite side; after the early flaccid phase, spasticity and a Babinski sign appear.'], { ba: '4' });
S_('postcg', 'cx', ['Giro postcentrale (area somatosensitiva)', 'Postcentral gyrus (somatosensory area)'], 'Gyrus postcentralis',
  ['Nel lobo parietale, subito dietro il solco centrale. Aree 3, 1 e 2 di Brodmann.', 'In the parietal lobe, just behind the central sulcus. Brodmann areas 3, 1 and 2.'],
  ['Riceve tatto, pressione, posizione, dolore e temperatura della metà opposta del corpo, con lo stesso ordine a omuncolo del giro precentrale.', 'Receives touch, pressure, position, pain and temperature from the opposite half of the body, in the same homunculus order as the precentral gyrus.'],
  ['Talamo (nuclei VPL per il corpo e VPM per la faccia) attraverso la capsula interna.', 'Thalamus (VPL nucleus for the body, VPM for the face) through the internal capsule.'],
  ['Dal lato opposto si perde il tatto fine: il paziente sente di essere toccato ma non riconosce l\'oggetto che ha in mano.', 'On the opposite side fine touch is lost: the patient feels being touched but cannot recognise an object in the hand.'], { ba: '3, 1, 2' });
S_('sfg', 'cx', ['Giro frontale superiore', 'Superior frontal gyrus'], 'Gyrus frontalis superior',
  ['La fascia più alta del lobo frontale, lungo la fessura longitudinale; prosegue sulla faccia mediale.', 'The highest strip of the frontal lobe, along the longitudinal fissure; it continues on the medial surface.'],
  ['Dietro contiene parte dell\'area premotoria e l\'area motoria supplementare (area 6): preparano le sequenze di movimento. Davanti è corteccia prefrontale.', 'Its posterior part holds premotor cortex and the supplementary motor area (area 6), which prepare movement sequences. In front it is prefrontal cortex.'],
  ['Area motoria primaria, nuclei della base.', 'Primary motor area, basal nuclei.'],
  ['Difficoltà a iniziare movimenti e parola, perdita di iniziativa.', 'Difficulty starting movement and speech, loss of drive.'], { ba: '6, 8, 9, 10' });
S_('mfg', 'cx', ['Giro frontale medio', 'Middle frontal gyrus'], 'Gyrus frontalis medius',
  ['Fra i solchi frontali superiore e inferiore.', 'Between the superior and inferior frontal sulci.'],
  ['Corteccia prefrontale dorsolaterale (aree 9 e 46): memoria di lavoro, pianificazione. Nella parte posteriore c\'è il campo oculare frontale (area 8), che sposta lo sguardo verso il lato opposto.', 'Dorsolateral prefrontal cortex (areas 9 and 46): working memory, planning. Its posterior part holds the frontal eye field (area 8), which turns the gaze to the opposite side.'],
  ['Talamo, nuclei della base, centri dello sguardo del tronco.', 'Thalamus, basal nuclei, gaze centres of the brainstem.'],
  ['Disattenzione, difficoltà a organizzarsi. Una lesione acuta del campo oculare frontale fa deviare gli occhi verso il lato della lesione.', 'Inattention, poor organisation. An acute lesion of the frontal eye field makes the eyes deviate towards the side of the lesion.'], { ba: '8, 9, 46' });
S_('ifg', 'cx', ['Giro frontale inferiore (area di Broca)', 'Inferior frontal gyrus (Broca\'s area)'], 'Gyrus frontalis inferior',
  ['Sotto il solco frontale inferiore. Broca occupa le parti opercolare e triangolare (aree 44 e 45), quasi sempre nell\'emisfero sinistro.', 'Below the inferior frontal sulcus. Broca\'s area takes up its opercular and triangular parts (areas 44 and 45), nearly always in the left hemisphere.'],
  ['Costruisce le parole e le frasi e programma i movimenti per dirle.', 'Builds words and sentences and programmes the movements to say them.'],
  ['Fascicolo arcuato con l\'area di Wernicke; area motoria di faccia e lingua, subito dietro.', 'Arcuate fasciculus to Wernicke\'s area; the motor area for face and tongue, just behind it.'],
  ['Afasia di Broca: parole poche e faticose, comprensione abbastanza conservata. Il paziente se ne accorge e si frustra: dare tempo, domande a risposta sì/no.', 'Broca\'s aphasia: few, effortful words with fairly good comprehension. The patient is aware and frustrated: give time, ask yes/no questions.'], { ba: '44, 45' });
S_('orbg', 'cx', ['Giri orbitari', 'Orbital gyri'], 'Gyri orbitales',
  ['Sulla faccia inferiore del lobo frontale, sopra il tetto delle orbite.', 'On the under-surface of the frontal lobe, above the roof of the orbits.'],
  ['Corteccia orbitofrontale: valuta premi e conseguenze, regola il comportamento sociale.', 'Orbitofrontal cortex: weighs rewards and consequences, regulates social behaviour.'],
  ['Amigdala, talamo, corteccia olfattiva.', 'Amygdala, thalamus, olfactory cortex.'],
  ['Disinibizione, impulsività. È una sede tipica di contusione nei traumi, perché sfrega sul pavimento irregolare della fossa anteriore.', 'Disinhibition, impulsivity. A typical site of contusion in head trauma, because it rubs on the rough floor of the anterior fossa.'], { ba: '11, 47' });
S_('rectus', 'cx', ['Giro retto', 'Straight gyrus'], 'Gyrus rectus',
  ['Il giro più mediale della faccia inferiore del lobo frontale, fra la fessura longitudinale e il tratto olfattivo.', 'The most medial gyrus on the under-surface of the frontal lobe, between the longitudinal fissure and the olfactory tract.'],
  ['Parte della corteccia orbitofrontale; serve soprattutto come punto di riferimento per trovare il solco olfattivo.', 'Part of the orbitofrontal cortex; mostly useful as a landmark to find the olfactory sulcus.'], '',
  ['Lesioni isolate danno pochi segni.', 'Isolated lesions cause few signs.'], { ba: '11' });
S_('spl', 'cx', ['Lobulo parietale superiore', 'Superior parietal lobule'], 'Lobulus parietalis superior',
  ['Dietro il giro postcentrale, sopra il solco intraparietale.', 'Behind the postcentral gyrus, above the intraparietal sulcus.'],
  ['Mette insieme tatto, posizione degli arti e vista: dice dove sono le mani e guida il gesto verso un oggetto.', 'Combines touch, limb position and vision: it tells where the hands are and guides reaching.'],
  ['Area somatosensitiva, aree visive, corteccia premotoria.', 'Somatosensory area, visual areas, premotor cortex.'],
  ['Errori nell\'afferrare gli oggetti, difficoltà a riconoscerli al tatto.', 'Misreaching, difficulty recognising objects by touch.'], { ba: '5, 7' });
S_('smg', 'cx', ['Giro sopramarginale', 'Supramarginal gyrus'], 'Gyrus supramarginalis',
  ['Abbraccia l\'estremità posteriore del solco laterale, nel lobulo parietale inferiore.', 'Wraps around the posterior end of the lateral sulcus, in the inferior parietal lobule.'],
  ['Suoni del linguaggio, uso degli strumenti, attenzione allo spazio.', 'Speech sounds, use of tools, attention to space.'],
  ['Aree di Wernicke e di Broca attraverso il fascicolo arcuato.', 'Wernicke\'s and Broca\'s areas through the arcuate fasciculus.'],
  ['A sinistra aprassia e difficoltà a ripetere le frasi; a destra può comparire neglect.', 'On the left, apraxia and trouble repeating sentences; on the right, neglect may appear.'], { ba: '40' });
S_('ang', 'cx', ['Giro angolare', 'Angular gyrus'], 'Gyrus angularis',
  ['Abbraccia l\'estremità posteriore del solco temporale superiore, dietro il sopramarginale.', 'Wraps around the posterior end of the superior temporal sulcus, behind the supramarginal gyrus.'],
  ['Collega parola scritta, suono e significato: lettura, scrittura, calcolo.', 'Links written word, sound and meaning: reading, writing, arithmetic.'],
  ['Aree visive, area di Wernicke.', 'Visual areas, Wernicke\'s area.'],
  ['Emisfero dominante: difficoltà a leggere, scrivere, calcolare, a distinguere le dita e la destra dalla sinistra (sindrome di Gerstmann).', 'Dominant hemisphere: difficulty reading, writing, calculating, telling fingers apart and right from left (Gerstmann syndrome).'], { ba: '39' });
S_('stg', 'cx', ['Giro temporale superiore (area di Wernicke)', 'Superior temporal gyrus (Wernicke\'s area)'], 'Gyrus temporalis superior',
  ['Subito sotto il solco laterale. L\'area di Wernicke è nella parte posteriore (area 22), di solito a sinistra; i confini variano da persona a persona.', 'Just below the lateral sulcus. Wernicke\'s area is in its posterior part (area 22), usually on the left; its borders vary between people.'],
  ['Analizza i suoni e comprende le parole ascoltate.', 'Analyses sounds and understands spoken words.'],
  ['Area uditiva primaria; fascicolo arcuato con Broca.', 'Primary auditory area; arcuate fasciculus to Broca\'s area.'],
  ['Afasia di Wernicke: parola fluente ma vuota di senso, comprensione molto ridotta, spesso senza consapevolezza. Frasi brevi, gesti, ambiente tranquillo.', 'Wernicke\'s aphasia: fluent but meaningless speech, very poor comprehension, often without awareness. Short sentences, gestures, a quiet setting.'], { ba: '22' });
S_('heschl', 'cx', ['Giri temporali trasversi (area uditiva)', 'Transverse temporal gyri (auditory area)'], 'Gyri temporales transversi',
  ['Sulla faccia superiore del lobo temporale, dentro il solco laterale (giri di Heschl). Si vedono solo asportando gli opercoli.', 'On the upper surface of the temporal lobe, inside the lateral sulcus (Heschl\'s gyri). They are seen only when the opercula are removed.'],
  ['Area uditiva primaria: riceve i suoni ordinati per frequenza.', 'Primary auditory area: receives sounds ordered by frequency.'],
  ['Corpo genicolato mediale del talamo. Ogni lato riceve da entrambe le orecchie.', 'Medial geniculate body of the thalamus. Each side receives from both ears.'],
  ['Una lesione da un solo lato non rende sordi, perché le vie acustiche sono bilaterali: peggiora solo l\'analisi dei suoni.', 'Damage on one side does not cause deafness, because the auditory pathways are bilateral: only sound analysis suffers.'], { ba: '41, 42' });
S_('mtg', 'cx', ['Giro temporale medio', 'Middle temporal gyrus'], 'Gyrus temporalis medius',
  ['Fra i solchi temporali superiore e inferiore.', 'Between the superior and inferior temporal sulci.'],
  ['Significato delle parole; nella parte posteriore, percezione del movimento visivo.', 'Word meaning; in its posterior part, perception of visual motion.'], '',
  ['Difficoltà a trovare le parole (emisfero dominante).', 'Word-finding difficulty (dominant hemisphere).'], { ba: '21' });
S_('itg', 'cx', ['Giro temporale inferiore', 'Inferior temporal gyrus'], 'Gyrus temporalis inferior',
  ['Il più basso dei tre giri laterali; continua sulla faccia inferiore.', 'The lowest of the three lateral gyri; it continues onto the inferior surface.'],
  ['Riconoscimento visivo delle forme e degli oggetti (via del «che cosa»).', 'Visual recognition of shapes and objects (the "what" pathway).'], '',
  ['Agnosia visiva: vede l\'oggetto ma non lo riconosce.', 'Visual agnosia: the object is seen but not recognised.'], { ba: '20' });
S_('fusi', 'cx', ['Giro occipitotemporale laterale (fusiforme)', 'Lateral occipitotemporal (fusiform) gyrus'], 'Gyrus occipitotemporalis lateralis',
  ['Sulla faccia inferiore, fra il giro temporale inferiore e il giro paraippocampale.', 'On the inferior surface, between the inferior temporal and parahippocampal gyri.'],
  ['Riconoscimento dei volti e, a sinistra, delle parole scritte.', 'Recognition of faces and, on the left, of written words.'], '',
  ['Prosopagnosia: incapacità di riconoscere i volti, anche familiari.', 'Prosopagnosia: inability to recognise faces, even familiar ones.'], { ba: '37' });
S_('paraH', 'cx', ['Giro paraippocampale', 'Parahippocampal gyrus'], 'Gyrus parahippocampalis',
  ['Faccia inferomediale del lobo temporale, accanto al mesencefalo. In avanti si ripiega nell\'uncus.', 'Inferomedial surface of the temporal lobe, beside the midbrain. In front it folds back as the uncus.'],
  ['Con la corteccia entorinale (area 28) è la porta d\'ingresso e di uscita dell\'ippocampo: memoria ed esplorazione dei luoghi.', 'With the entorhinal cortex (area 28) it is the way in and out of the hippocampus: memory and finding one\'s way.'],
  ['Ippocampo, amigdala, corteccia associativa.', 'Hippocampus, amygdala, association cortex.'],
  ['Perdita di memoria: la corteccia entorinale è fra le prime colpite dalla malattia di Alzheimer.', 'Memory loss: the entorhinal cortex is among the first areas hit by Alzheimer\'s disease.'], { ba: '27, 28, 34–36' });
S_('uncus', 'cx', ['Uncus', 'Uncus'], 'Uncus',
  ['Uncino all\'estremità anteriore del giro paraippocampale, sul bordo libero del tentorio.', 'A hook at the front end of the parahippocampal gyrus, on the free edge of the tentorium.'],
  ['Corteccia olfattiva; ricopre l\'amigdala.', 'Olfactory cortex; it covers the amygdala.'],
  ['Tratto olfattivo, amigdala.', 'Olfactory tract, amygdala.'],
  ['Quando la pressione nel cranio sale, può scivolare sotto il tentorio (ernia dell\'uncus) e schiacciare il nervo oculomotore: pupilla dilatata e fissa dallo stesso lato. È un\'emergenza.', 'When pressure in the skull rises it can slip under the tentorium (uncal herniation) and press on the oculomotor nerve: a fixed, dilated pupil on the same side. This is an emergency.']);
S_('lingual', 'cx', ['Giro linguale', 'Lingual gyrus'], 'Gyrus lingualis',
  ['Faccia mediale del lobo occipitale, sotto il solco calcarino.', 'Medial surface of the occipital lobe, below the calcarine sulcus.'],
  ['Il labbro inferiore del solco calcarino riceve il quarto superiore del campo visivo opposto.', 'The lower lip of the calcarine sulcus receives the upper quarter of the opposite visual field.'],
  ['Radiazione ottica, parte inferiore.', 'Optic radiation, lower part.'],
  ['Quadrantopsia superiore controlaterale; a volte perdita dei colori.', 'Contralateral upper quadrantanopia; sometimes loss of colour vision.'], { ba: '17, 18, 19' });
S_('cuneus', 'cx', ['Cuneo', 'Cuneus'], 'Cuneus',
  ['Zona a cuneo della faccia mediale del lobo occipitale, fra i solchi parieto-occipitale e calcarino.', 'A wedge on the medial surface of the occipital lobe, between the parieto-occipital and calcarine sulci.'],
  ['Il labbro superiore del solco calcarino riceve il quarto inferiore del campo visivo opposto.', 'The upper lip of the calcarine sulcus receives the lower quarter of the opposite visual field.'],
  ['Radiazione ottica, parte superiore.', 'Optic radiation, upper part.'],
  ['Quadrantopsia inferiore controlaterale.', 'Contralateral lower quadrantanopia.'], { ba: '17, 18, 19' });
S_('precuneus', 'cx', ['Precuneo', 'Precuneus'], 'Precuneus',
  ['Faccia mediale del lobo parietale, fra il lobulo paracentrale e il solco parieto-occipitale.', 'Medial surface of the parietal lobe, between the paracentral lobule and the parieto-occipital sulcus.'],
  ['Immaginazione visiva, ricordi personali, consapevolezza di sé. È molto attivo a riposo.', 'Visual imagery, personal memories, self-awareness. It is very active at rest.'], '',
  ['Il suo metabolismo cala presto nella malattia di Alzheimer.', 'Its metabolism falls early in Alzheimer\'s disease.'], { ba: '7' });
S_('paracent', 'cx', ['Lobulo paracentrale', 'Paracentral lobule'], 'Lobulus paracentralis',
  ['Faccia mediale: è la continuazione dei giri pre- e postcentrale attorno alla fine del solco centrale.', 'Medial surface: the continuation of the pre- and postcentral gyri around the end of the central sulcus.'],
  ['Movimento e sensibilità di gamba e piede del lato opposto; contribuisce al controllo volontario della vescica.', 'Movement and sensation of the opposite leg and foot; it contributes to voluntary bladder control.'],
  ['Irrorato dall\'arteria cerebrale anteriore.', 'Supplied by the anterior cerebral artery.'],
  ['Debolezza e anestesia della gamba opposta, spesso con incontinenza urinaria: è il quadro dell\'ictus dell\'arteria cerebrale anteriore.', 'Weakness and numbness of the opposite leg, often with urinary incontinence: the picture of an anterior cerebral artery stroke.'], { ba: '4, 3, 1, 2' });
S_('cing', 'cx', ['Giro del cingolo', 'Cingulate gyrus'], 'Gyrus cinguli',
  ['Faccia mediale, ad arco sopra il corpo calloso.', 'Medial surface, arching above the corpus callosum.'],
  ['La parte anteriore lega emozioni, dolore e decisioni; quella posteriore memoria e orientamento.', 'The anterior part links emotion, pain and decisions; the posterior part memory and orientation.'],
  ['Nuclei anteriori del talamo; il cingolo, fascio di fibre che corre al suo interno, arriva al giro paraippocampale.', 'Anterior thalamic nuclei; the cingulum, a fibre bundle inside it, reaches the parahippocampal gyrus.'],
  ['Apatia, fino al mutismo acinetico se la lesione è bilaterale. Può erniare sotto la falce quando un emisfero è spinto di lato.', 'Apathy, up to akinetic mutism if both sides are damaged. It can herniate under the falx when a hemisphere is pushed sideways.'], { ba: '23, 24, 32' });
S_('fpole', 'cx', ['Polo frontale', 'Frontal pole'], 'Polus frontalis',
  ['L\'estremità anteriore dell\'emisfero, dietro la fronte.', 'The front tip of the hemisphere, behind the forehead.'],
  ['Corteccia prefrontale (area 10): progetti a lungo termine, giudizio.', 'Prefrontal cortex (area 10): long-term plans, judgement.'], '',
  ['Esposto ai traumi: contusioni con cambiamenti di personalità.', 'Exposed to trauma: contusions with personality change.'], { ba: '10' });
S_('tpole', 'cx', ['Polo temporale', 'Temporal pole'], 'Polus temporalis',
  ['L\'estremità anteriore del lobo temporale, contro la grande ala dello sfenoide.', 'The front tip of the temporal lobe, against the greater wing of the sphenoid.'],
  ['Memoria di persone e fatti, emozioni.', 'Memory for people and facts, emotion.'], '',
  ['Sede tipica di contusione nei traumi cranici.', 'A typical site of contusion in head injury.'], { ba: '38' });
S_('opole', 'cx', ['Polo occipitale', 'Occipital pole'], 'Polus occipitalis',
  ['L\'estremità posteriore dell\'emisfero.', 'The back tip of the hemisphere.'],
  ['Riceve la macula, cioè il centro dello sguardo: occupa una superficie enorme rispetto alla sua grandezza nella retina.', 'Receives the macula, the centre of gaze: it takes up a huge area compared with its size in the retina.'], '',
  ['Perdita della visione centrale nella metà opposta del campo.', 'Loss of central vision in the opposite half of the field.'], { ba: '17' });
S_('sCent', 'cx', ['Solco centrale (di Rolando)', 'Central sulcus (of Rolando)'], 'Sulcus centralis',
  ['Scende obliquo dal margine superiore verso il solco laterale, di solito senza raggiungerlo. È compreso fra due giri paralleli.', 'Runs obliquely down from the upper margin towards the lateral sulcus, usually without reaching it. It lies between two parallel gyri.'],
  ['Separa il lobo frontale dal parietale, cioè la corteccia motoria (davanti) da quella sensitiva (dietro).', 'Separates the frontal from the parietal lobe, that is, motor cortex (in front) from sensory cortex (behind).'], '', '');
S_('sLat', 'cx', ['Solco laterale (di Silvio)', 'Lateral sulcus (of Sylvius)'], 'Sulcus lateralis',
  ['Profonda fessura quasi orizzontale sulla faccia laterale.', 'A deep, nearly horizontal cleft on the lateral surface.'],
  ['Separa il lobo temporale dal frontale e dal parietale. In fondo c\'è l\'insula; dentro corre l\'arteria cerebrale media.', 'Separates the temporal lobe from the frontal and parietal lobes. The insula is at its bottom; the middle cerebral artery runs inside.'], '', '');
S_('sPO', 'cx', ['Solco parieto-occipitale', 'Parieto-occipital sulcus'], 'Sulcus parietooccipitalis',
  ['Ben visibile sulla faccia mediale, fra precuneo e cuneo.', 'Easy to see on the medial surface, between precuneus and cuneus.'],
  ['Separa il lobo parietale dall\'occipitale.', 'Separates the parietal from the occipital lobe.'], '', '');
S_('sCalc', 'cx', ['Solco calcarino (area visiva primaria)', 'Calcarine sulcus (primary visual area)'], 'Sulcus calcarinus',
  ['Faccia mediale del lobo occipitale, fra cuneo e giro linguale.', 'Medial surface of the occipital lobe, between cuneus and lingual gyrus.'],
  ['Le sue labbra sono l\'area visiva primaria (area 17, V1 o corteccia striata).', 'Its lips are the primary visual area (area 17, V1 or striate cortex).'],
  ['Corpo genicolato laterale attraverso la radiazione ottica.', 'Lateral geniculate body through the optic radiation.'],
  ['Emianopsia omonima controlaterale. Nell\'ictus dell\'arteria cerebrale posteriore la visione centrale può essere risparmiata.', 'Contralateral homonymous hemianopia. In posterior cerebral artery stroke central vision may be spared.'], { ba: '17' });
S_('sCing', 'cx', ['Solco del cingolo', 'Cingulate sulcus'], 'Sulcus cinguli',
  ['Faccia mediale, sopra il giro del cingolo; il suo ramo marginale sale dietro il lobulo paracentrale.', 'Medial surface, above the cingulate gyrus; its marginal branch climbs behind the paracentral lobule.'],
  ['Separa il giro del cingolo dai lobi frontale e parietale.', 'Separates the cingulate gyrus from the frontal and parietal lobes.'], '', '');
S_('sSTS', 'cx', ['Solco temporale superiore', 'Superior temporal sulcus'], 'Sulcus temporalis superior',
  ['Faccia laterale del lobo temporale, parallelo al solco laterale.', 'Lateral surface of the temporal lobe, parallel to the lateral sulcus.'],
  ['Separa i giri temporali superiore e medio. Seguendolo all\'indietro si arriva al giro angolare.', 'Separates the superior and middle temporal gyri. Followed backwards it leads to the angular gyrus.'], '', '');
S_('sOlf', 'cx', ['Solco olfattivo', 'Olfactory sulcus'], 'Sulcus olfactorius',
  ['Faccia inferiore del lobo frontale, fra giro retto e giri orbitari.', 'Inferior surface of the frontal lobe, between the straight and orbital gyri.'],
  ['Accoglie bulbo e tratto olfattivo.', 'Holds the olfactory bulb and tract.'], '', '');
S_('fLong', 'cx', ['Fessura longitudinale', 'Longitudinal fissure'], 'Fissura longitudinalis cerebri',
  ['Il profondo spazio fra i due emisferi.', 'The deep space between the two hemispheres.'],
  ['Contiene la falce cerebrale e, in profondità, le arterie cerebrali anteriori. Sul fondo c\'è il corpo calloso.', 'Holds the falx cerebri and, deeper, the anterior cerebral arteries. The corpus callosum forms its floor.'], '', '');
S_('hemi', 'cx', ['Emisfero cerebrale', 'Cerebral hemisphere'], 'Hemispherium cerebri',
  ['Le due metà del telencefalo: corteccia grigia in superficie, sostanza bianca sotto, nuclei della base in profondità.', 'The two halves of the telencephalon: grey cortex on the surface, white matter beneath, basal nuclei deep inside.'],
  ['Ognuno governa il lato opposto del corpo. Il linguaggio è a sinistra in circa il 95 % dei destrimani e in circa il 70 % dei mancini; l\'emisfero destro prevale per lo spazio, la musica, il tono emotivo della voce.', 'Each governs the opposite side of the body. Language is on the left in about 95% of right-handers and about 70% of left-handers; the right hemisphere leads for space, music and the emotional tone of the voice.'],
  ['Corpo calloso fra i due; capsula interna verso il basso.', 'Corpus callosum between the two; internal capsule downwards.'],
  ['Emisfero sinistro: afasia ed emiparesi destra. Emisfero destro: neglect ed emiparesi sinistra.', 'Left hemisphere: aphasia and right hemiparesis. Right hemisphere: neglect and left hemiparesis.']);
S_('cortex', 'cx', ['Corteccia cerebrale (sostanza grigia)', 'Cerebral cortex (grey matter)'], 'Cortex cerebri',
  ['Il nastro grigio, spesso da 2 a 4 millimetri, che riveste giri e solchi. Circa due terzi della superficie sono nascosti nei solchi.', 'The grey ribbon, 2 to 4 millimetres thick, that covers gyri and sulci. About two thirds of its surface is hidden in the sulci.'],
  ['Contiene i corpi dei neuroni, quasi ovunque in sei strati: percezione, movimento volontario, linguaggio, pensiero.', 'Contains neuron cell bodies, almost everywhere in six layers: perception, voluntary movement, language, thought.'],
  ['Talamo, altre aree corticali, nuclei della base, tronco, midollo.', 'Thalamus, other cortical areas, basal nuclei, brainstem, cord.'],
  ['È molto sensibile alla mancanza di ossigeno: senza flusso i neuroni iniziano a morire in pochi minuti.', 'It is very sensitive to lack of oxygen: without flow, neurons start dying within minutes.']);

/* Strutture, terza parte: cervelletto, midollo, meningi, ventricoli, vasi, microscopio. */
'use strict';
/* ===== Cervelletto ===== */
S_('cbH', 'cb', ['Emisfero cerebellare', 'Cerebellar hemisphere'], 'Hemispherium cerebelli',
  ['Ai lati del verme, nella fossa cranica posteriore, sotto il tentorio. La superficie è piegata in sottili lamelle (folia).', 'On each side of the vermis, in the posterior cranial fossa, under the tentorium. Its surface is folded into thin leaves (folia).'],
  ['La parte laterale (*cerebrocerebello*) pianifica i movimenti e ne regola il tempo; la zona intermedia (*spinocerebello*) corregge braccia e gambe mentre si muovono.', 'The lateral part (*cerebrocerebellum*) plans movements and their timing; the intermediate zone (*spinocerebellum*) corrects arms and legs while they move.'],
  ['Corteccia cerebrale → nuclei pontini → peduncolo medio opposto → cervelletto → nucleo dentato → peduncolo superiore → talamo → corteccia.', 'Cerebral cortex → pontine nuclei → opposite middle peduncle → cerebellum → dentate nucleus → superior peduncle → thalamus → cortex.'],
  ['Segni *dallo stesso lato*: dismetria (il dito sbaglia il naso), tremore intenzionale, movimenti alternati goffi (adiadococinesia), parola scandita.', 'Signs *on the same side*: dysmetria (the finger misses the nose), intention tremor, clumsy alternating movements (dysdiadochokinesia), scanning speech.']);
S_('verm', 'cb', ['Verme', 'Vermis'], 'Vermis cerebelli',
  ['La striscia mediana del cervelletto, fra i due emisferi.', 'The midline strip of the cerebellum, between the two hemispheres.'],
  ['Parte mediale dello spinocerebello: postura, tronco, cammino.', 'Medial part of the spinocerebellum: posture, trunk, walking.'],
  ['Tratti spinocerebellari in entrata; nucleo del fastigio in uscita.', 'Spinocerebellar tracts as input; fastigial nucleus as output.'],
  ['Atassia del tronco: cammino a base larga, instabilità anche da seduti. È la parte più danneggiata dall\'alcol, soprattutto quella anteriore.', 'Truncal ataxia: wide-based gait, unsteadiness even when sitting. It is the part most damaged by alcohol, especially its front portion.']);
S_('cbAnt', 'cb', ['Lobo anteriore del cervelletto', 'Anterior lobe of the cerebellum'], 'Lobus cerebelli anterior',
  ['Davanti e sopra la fessura prima (lobuli I–V).', 'In front of and above the primary fissure (lobules I–V).'],
  ['Tono e postura, soprattutto delle gambe.', 'Tone and posture, especially of the legs.'],
  ['Midollo spinale.', 'Spinal cord.'],
  ['Atassia della marcia, tipica dell\'alcolismo cronico.', 'Gait ataxia, typical of chronic alcoholism.']);
S_('cbPost', 'cb', ['Lobo posteriore del cervelletto', 'Posterior lobe of the cerebellum'], 'Lobus cerebelli posterior',
  ['Dietro la fessura prima fino alla fessura posterolaterale (lobuli VI–IX). È il più grande.', 'Behind the primary fissure down to the posterolateral fissure (lobules VI–IX). It is the largest.'],
  ['Movimenti fini e rapidi, apprendimento motorio; contribuisce anche a linguaggio e attenzione.', 'Fine, fast movements, motor learning; it also contributes to language and attention.'],
  ['Corteccia cerebrale attraverso il ponte.', 'Cerebral cortex through the pons.'],
  ['Incoordinazione degli arti dallo stesso lato.', 'Limb incoordination on the same side.']);
S_('floc', 'cb', ['Flocculo', 'Flocculus'], 'Flocculus',
  ['Piccolo ciuffo sulla faccia anteriore, sotto il peduncolo cerebellare medio, vicino al nervo VIII.', 'A small tuft on the anterior surface, under the middle cerebellar peduncle, near nerve VIII.'],
  ['Con il nodulo forma il lobo flocculonodulare (*vestibolocerebello*): equilibrio e movimenti degli occhi.', 'With the nodule it forms the flocculonodular lobe (*vestibulocerebellum*): balance and eye movements.'],
  ['Nuclei vestibolari.', 'Vestibular nuclei.'],
  ['Nistagmo, vertigine, impossibilità di stare in piedi fermi.', 'Nystagmus, vertigo, inability to stand still.']);
S_('nodu', 'cb', ['Nodulo', 'Nodule'], 'Nodulus',
  ['L\'ultimo lobulo del verme (X), affacciato sul quarto ventricolo.', 'The last lobule of the vermis (X), facing the fourth ventricle.'],
  ['Parte mediana del vestibolocerebello.', 'Midline part of the vestibulocerebellum.'], '',
  ['Disturbi dell\'equilibrio. Il medulloblastoma del bambino nasce spesso in questa zona.', 'Balance disorders. Childhood medulloblastoma often arises in this area.']);
S_('tons', 'cb', ['Tonsilla cerebellare', 'Cerebellar tonsil'], 'Tonsilla cerebelli',
  ['Lobulo sulla faccia inferiore, ai lati dell\'ugola, appena sopra il grande foro occipitale.', 'A lobule on the inferior surface, beside the uvula, just above the foramen magnum.'],
  ['Parte del lobo posteriore; conta soprattutto per la sua posizione.', 'Part of the posterior lobe; it matters mostly because of its position.'], '',
  ['Se la pressione sale, scende nel grande foro e comprime il bulbo: arresto respiratorio. Per questo prima di una puntura lombare bisogna escludere un\'ipertensione endocranica.', 'If pressure rises, it descends into the foramen magnum and compresses the medulla: respiratory arrest. That is why raised intracranial pressure must be ruled out before a lumbar puncture.']);
S_('fPrim', 'cb', ['Fessura prima', 'Primary fissure'], 'Fissura prima',
  ['Il solco più profondo della faccia superiore; ben visibile in sezione mediana.', 'The deepest groove on the upper surface; easy to see on a midline section.'],
  ['Separa il lobo anteriore dal posteriore.', 'Separates the anterior from the posterior lobe.'], '', '');
S_('fHor', 'cb', ['Fessura orizzontale', 'Horizontal fissure'], 'Fissura horizontalis',
  ['Gira tutt\'intorno al margine dell\'emisfero cerebellare.', 'Runs all around the edge of the cerebellar hemisphere.'],
  ['Separa la faccia superiore da quella inferiore; non è un confine funzionale.', 'Separates the superior from the inferior surface; it is not a functional border.'], '', '');
S_('arbor', 'cb', ['Arbor vitae (sostanza bianca)', 'Arbor vitae (white matter)'], 'Arbor vitae',
  ['La sostanza bianca del cervelletto, che in sezione si ramifica come un albero.', 'The white matter of the cerebellum, which branches like a tree on section.'],
  ['Porta le fibre in entrata (muscoidi e rampicanti) e gli assoni delle cellule di Purkinje verso i nuclei profondi.', 'Carries incoming fibres (mossy and climbing) and Purkinje cell axons towards the deep nuclei.'],
  ['Continua nei tre peduncoli cerebellari.', 'Continues into the three cerebellar peduncles.'],
  ['Placche di sclerosi multipla: atassia e tremore.', 'Multiple sclerosis plaques: ataxia and tremor.']);
S_('dent', 'cb', ['Nuclei cerebellari profondi', 'Deep cerebellar nuclei'], 'Nuclei cerebelli',
  ['Immersi nella sostanza bianca. Da lato a mezzo: dentato, emboliforme e globoso (insieme: interposto), fastigio.', 'Buried in the white matter. From lateral to medial: dentate, emboliform and globose (together: interposed), fastigial.'],
  ['Sono l\'uscita del cervelletto. Dentato: programmazione. Interposto: arti. Fastigio: tronco ed equilibrio.', 'They are the output of the cerebellum. Dentate: planning. Interposed: limbs. Fastigial: trunk and balance.'],
  ['Le cellule di Purkinje li inibiscono; proiettano a talamo, nucleo rosso, nuclei vestibolari.', 'Purkinje cells inhibit them; they project to thalamus, red nucleus, vestibular nuclei.'],
  ['Tremore intenzionale e dismetria dallo stesso lato.', 'Intention tremor and dysmetria on the same side.']);
S_('scp', 'cb', ['Peduncolo cerebellare superiore', 'Superior cerebellar peduncle'], 'Pedunculus cerebellaris superior',
  ['Dal cervelletto al mesencefalo; forma i lati del tetto del quarto ventricolo.', 'From the cerebellum to the midbrain; it forms the sides of the roof of the fourth ventricle.'],
  ['Via di *uscita* principale.', 'The main *output* route.'],
  ['Nucleo dentato e interposto → nucleo rosso e talamo del lato opposto.', 'Dentate and interposed nuclei → red nucleus and thalamus of the opposite side.'],
  ['Atassia e tremore. Prima dell\'incrocio dal lato leso, dopo l\'incrocio dal lato opposto.', 'Ataxia and tremor. Before the crossing on the injured side, after it on the opposite side.']);
S_('mcp', 'cb', ['Peduncolo cerebellare medio', 'Middle cerebellar peduncle'], 'Pedunculus cerebellaris medius',
  ['Il più grosso dei tre: unisce i lati del ponte agli emisferi cerebellari.', 'The largest of the three: it joins the sides of the pons to the cerebellar hemispheres.'],
  ['Solo *entrata*: porta al cervelletto i piani di movimento della corteccia.', 'Only *input*: it brings the movement plans of the cortex to the cerebellum.'],
  ['Dai nuclei pontini del lato opposto.', 'From the pontine nuclei of the opposite side.'],
  ['Incoordinazione degli arti dallo stesso lato.', 'Limb incoordination on the same side.']);
S_('icp', 'cb', ['Peduncolo cerebellare inferiore', 'Inferior cerebellar peduncle'], 'Pedunculus cerebellaris inferior',
  ['Dal bulbo al cervelletto, ai lati del quarto ventricolo.', 'From the medulla to the cerebellum, beside the fourth ventricle.'],
  ['Soprattutto *entrata*: posizione di muscoli e articolazioni, segnali vestibolari, fibre dall\'oliva.', 'Mostly *input*: position of muscles and joints, vestibular signals, fibres from the olive.'],
  ['Tratto spinocerebellare posteriore, oliva inferiore opposta, nuclei vestibolari.', 'Posterior spinocerebellar tract, opposite inferior olive, vestibular nuclei.'],
  ['Atassia dallo stesso lato; è colpito nell\'infarto bulbare laterale (sindrome di Wallenberg).', 'Same-side ataxia; it is hit in lateral medullary infarction (Wallenberg syndrome).']);
S_('smv', 'cb', ['Velo midollare superiore', 'Superior medullary velum'], 'Velum medullare superius',
  ['Lamina sottile tesa fra i due peduncoli cerebellari superiori.', 'A thin sheet stretched between the two superior cerebellar peduncles.'],
  ['Forma il tetto della parte alta del quarto ventricolo.', 'Forms the roof of the upper fourth ventricle.'], '', '');
/* ===== Midollo ===== */
S_('cord', 'sc', ['Midollo spinale', 'Spinal cord'], 'Medulla spinalis',
  ['Nel canale vertebrale, dal grande foro occipitale a circa L1–L2 nell\'adulto (42–45 cm). 31 segmenti: 8 cervicali, 12 toracici, 5 lombari, 5 sacrali, 1 coccigeo.', 'In the vertebral canal, from the foramen magnum to about L1–L2 in adults (42–45 cm). 31 segments: 8 cervical, 12 thoracic, 5 lumbar, 5 sacral, 1 coccygeal.'],
  ['Conduce i messaggi fra encefalo e corpo; elabora da solo i riflessi. Due rigonfiamenti, cervicale (C5–T1) e lombosacrale (L1–S3), contengono i motoneuroni per braccia e gambe.', 'Conducts messages between brain and body; processes reflexes by itself. Two enlargements, cervical (C5–T1) and lumbosacral (L1–S3), hold the motor neurons for arms and legs.'],
  ['31 paia di nervi spinali.', '31 pairs of spinal nerves.'],
  ['Sotto la lesione si perdono movimento, sensibilità e controllo degli sfinteri. Sopra C3–C5 si perde anche il respiro spontaneo (diaframma).', 'Below the lesion movement, sensation and sphincter control are lost. Above C3–C5 spontaneous breathing is lost too (diaphragm).']);
S_('conus', 'sc', ['Cono midollare', 'Conus medullaris'], 'Conus medullaris',
  ['La punta del midollo, a circa L1–L2 nell\'adulto (L2–L3 nel neonato).', 'The tip of the cord, at about L1–L2 in adults (L2–L3 in the newborn).'],
  ['Contiene i segmenti sacrali: vescica, intestino, funzione sessuale, pianta del piede e perineo.', 'Contains the sacral segments: bladder, bowel, sexual function, sole of the foot and perineum.'], '',
  ['Ritenzione urinaria, incontinenza fecale, anestesia a sella. Poiché il midollo finisce qui, la puntura lombare si fa sotto: L3–L4 o L4–L5.', 'Urinary retention, faecal incontinence, saddle anaesthesia. Because the cord ends here, lumbar puncture is done below: L3–L4 or L4–L5.']);
S_('cauda', 'sc', ['Cauda equina', 'Cauda equina'], 'Cauda equina',
  ['Fascio di radici lombari, sacrali e coccigee che scende sotto il cono, nel liquor.', 'A bundle of lumbar, sacral and coccygeal roots running down below the conus, in the CSF.'],
  ['Porta movimento e sensibilità di gambe, perineo e sfinteri.', 'Carries movement and sensation for legs, perineum and sphincters.'], '',
  ['Sindrome della cauda equina: mal di schiena con anestesia a sella, ritenzione urinaria, debolezza alle gambe. È un\'emergenza chirurgica: va segnalata subito.', 'Cauda equina syndrome: back pain with saddle numbness, urinary retention, leg weakness. It is a surgical emergency: report it at once.']);
S_('filum', 'sc', ['Filo terminale', 'Filum terminale'], 'Filum terminale',
  ['Sottile cordone di pia madre dal cono al coccige.', 'A thin strand of pia mater from the conus to the coccyx.'],
  ['Ancora il midollo in basso.', 'Anchors the cord below.'], '', '');
S_('roA', 'sc', ['Radice anteriore', 'Anterior root'], 'Radix anterior',
  ['Esce dal solco anterolaterale del midollo.', 'Leaves the anterolateral sulcus of the cord.'],
  ['Motoria: assoni dei motoneuroni e fibre autonome.', 'Motor: axons of motor neurons and autonomic fibres.'],
  ['Si unisce alla radice posteriore e forma il nervo spinale.', 'Joins the posterior root to form the spinal nerve.'],
  ['Debolezza flaccida e atrofia dei muscoli di quel segmento.', 'Flaccid weakness and wasting of the muscles of that segment.']);
S_('roP', 'sc', ['Radice posteriore', 'Posterior root'], 'Radix posterior',
  ['Entra nel solco posterolaterale. Porta il ganglio spinale, con i corpi dei neuroni sensitivi.', 'Enters the posterolateral sulcus. It carries the spinal ganglion, with the sensory neuron bodies.'],
  ['Sensitiva: tatto, dolore, temperatura, posizione.', 'Sensory: touch, pain, temperature, position.'], '',
  ['Dolore e perdita di sensibilità lungo il dermatomero.', 'Pain and loss of sensation along the dermatome.']);
S_('nSp', 'sc', ['Nervo spinale', 'Spinal nerve'], 'Nervus spinalis',
  ['Nasce dall\'unione di radice anteriore e posteriore ed esce dal foro intervertebrale. Sono 31 paia: 8 cervicali, 12 toracici, 5 lombari, 5 sacrali, 1 coccigeo.', 'Formed by the union of anterior and posterior roots; it leaves through the intervertebral foramen. There are 31 pairs: 8 cervical, 12 thoracic, 5 lumbar, 5 sacral, 1 coccygeal.'],
  ['È *misto*: porta fibre motorie, sensitive e autonome. Qui comincia il sistema nervoso periferico.', 'It is *mixed*: motor, sensory and autonomic fibres. The peripheral nervous system starts here.'],
  ['Si divide subito in un ramo posteriore per il dorso e uno anteriore, che forma i plessi e i nervi intercostali.', 'It divides at once into a posterior ramus for the back and an anterior ramus, which forms the plexuses and the intercostal nerves.'],
  ['Compresso da un\'ernia: dolore, formicolio e debolezza lungo il suo territorio (radicolopatia).', 'Compressed by a herniated disc: pain, tingling and weakness in its territory (radiculopathy).']);
S_('hA', 'sc', ['Corno anteriore', 'Anterior horn'], 'Cornu anterius',
  ['La parte anteriore, larga, della farfalla grigia.', 'The broad front part of the grey butterfly.'],
  ['Contiene i motoneuroni: quelli mediali per il tronco, quelli laterali per gli arti.', 'Contains the motor neurons: medial ones for the trunk, lateral ones for the limbs.'],
  ['Riceve dal fascio corticospinale e dai fusi muscolari; esce dalla radice anteriore.', 'Receives from the corticospinal tract and muscle spindles; leaves through the anterior root.'],
  ['Paralisi flaccida, atrofia, riflessi assenti: poliomielite, SLA (che colpisce anche il primo motoneurone).', 'Flaccid paralysis, wasting, absent reflexes: poliomyelitis, ALS (which also hits the upper motor neuron).']);
S_('hP', 'sc', ['Corno posteriore', 'Posterior horn'], 'Cornu posterius',
  ['La parte posteriore, sottile, della farfalla grigia.', 'The narrow back part of the grey butterfly.'],
  ['Riceve dolore, temperatura e tatto grossolano. Qui il dolore può essere attenuato dalle vie discendenti e dagli oppioidi.', 'Receives pain, temperature and crude touch. Here pain can be damped by descending pathways and opioids.'],
  ['Il secondo neurone incrocia e sale nel tratto spinotalamico.', 'The second neuron crosses and climbs in the spinothalamic tract.'],
  ['Perdita di dolore e temperatura nel segmento.', 'Loss of pain and temperature in the segment.']);
S_('hL', 'sc', ['Corno laterale', 'Lateral horn'], 'Cornu laterale',
  ['Piccola sporgenza della sostanza grigia, presente solo da T1 a L2.', 'A small projection of the grey matter, present only from T1 to L2.'],
  ['Contiene i neuroni pregangliari del *simpatico*. Il parasimpatico sacrale nasce da S2–S4.', 'Contains the preganglionic *sympathetic* neurons. Sacral parasympathetic neurons arise from S2–S4.'], '',
  ['Lesione a T6 o più in alto: rischio di shock neurogeno (pressione e battito bassi) e, più tardi, di disreflessia autonomica.', 'Lesion at T6 or above: risk of neurogenic shock (low pressure and slow heart) and, later, of autonomic dysreflexia.'], { x: 1 });
S_('canal', 'sc', ['Canale centrale', 'Central canal'], 'Canalis centralis',
  ['Al centro della commessura grigia, rivestito di cellule ependimali. Nell\'adulto è spesso in parte chiuso.', 'In the centre of the grey commissure, lined by ependymal cells. In adults it is often partly closed.'],
  ['Resto del tubo neurale; contiene un po\' di liquor.', 'A remnant of the neural tube; it contains a little CSF.'], '',
  ['Se si dilata (siringomielia) interrompe le fibre del dolore che si incrociano lì davanti: perdita di dolore e temperatura «a mantella», con tatto conservato.', 'If it widens (syringomyelia) it cuts the pain fibres crossing just in front: cape-like loss of pain and temperature with touch preserved.']);
S_('fP', 'sc', ['Cordone posteriore', 'Posterior column'], 'Funiculus posterior',
  ['Fra i due corni posteriori. Comprende il fascicolo gracile (mediale) e il cuneato (laterale, da T6 in su).', 'Between the two posterior horns. It includes the gracile (medial) and cuneate (lateral, from T6 up) fasciculi.'],
  ['Tatto fine, vibrazione, posizione degli arti.', 'Fine touch, vibration, limb position.'],
  ['Sale *dallo stesso lato* fino al bulbo; lì si incrocia (lemnisco mediale) e va al talamo.', 'Climbs *on the same side* to the medulla; there it crosses (medial lemniscus) and goes to the thalamus.'],
  ['Perdita di posizione e vibrazione dallo stesso lato, atassia che peggiora a occhi chiusi (segno di Romberg). Tipico della carenza di vitamina B12.', 'Loss of position and vibration on the same side, ataxia worse with eyes closed (Romberg sign). Typical of vitamin B12 deficiency.']);
S_('gra', 'sc', ['Fascicolo gracile', 'Gracile fasciculus'], 'Fasciculus gracilis',
  ['La parte mediale del cordone posteriore, lungo tutto il midollo.', 'The medial part of the posterior column, along the whole cord.'],
  ['Tatto fine e posizione di gambe e parte bassa del tronco.', 'Fine touch and position of legs and lower trunk.'],
  ['Termina nel nucleo gracile del bulbo.', 'Ends in the gracile nucleus of the medulla.'], '');
S_('cun', 'sc', ['Fascicolo cuneato', 'Cuneate fasciculus'], 'Fasciculus cuneatus',
  ['Di lato al gracile, solo sopra T6.', 'Lateral to the gracile, only above T6.'],
  ['Tatto fine e posizione di braccia e parte alta del tronco.', 'Fine touch and position of arms and upper trunk.'],
  ['Termina nel nucleo cuneato del bulbo.', 'Ends in the cuneate nucleus of the medulla.'], '');
S_('fL', 'sc', ['Cordone laterale', 'Lateral column'], 'Funiculus lateralis',
  ['Fra le linee di uscita delle radici posteriori e anteriori.', 'Between the exit lines of the posterior and anterior roots.'],
  ['Scende il fascio *corticospinale laterale* (movimento volontario); salgono i tratti *spinocerebellari* e lo *spinotalamico laterale* (dolore e temperatura).', 'The *lateral corticospinal* tract (voluntary movement) descends; the *spinocerebellar* tracts and the *lateral spinothalamic* tract (pain and temperature) ascend.'],
  ['Il corticospinale si è già incrociato nel bulbo; lo spinotalamico si incrocia nel midollo, entro uno o due segmenti dall\'ingresso.', 'The corticospinal tract has already crossed in the medulla; the spinothalamic crosses in the cord, within one or two segments of entry.'],
  ['Emisezione (Brown-Séquard): paralisi e perdita di posizione dal lato leso, perdita di dolore e temperatura dal lato opposto.', 'Hemisection (Brown-Séquard): paralysis and loss of position on the injured side, loss of pain and temperature on the opposite side.']);
S_('fA', 'sc', ['Cordone anteriore', 'Anterior column'], 'Funiculus anterior',
  ['Fra la fessura mediana anteriore e la radice anteriore.', 'Between the anterior median fissure and the anterior root.'],
  ['Fascio corticospinale anteriore (non incrociato nel bulbo), vie vestibolospinali e reticolospinali per tronco e postura.', 'Anterior corticospinal tract (not crossed in the medulla), vestibulospinal and reticulospinal pathways for trunk and posture.'], '',
  ['Con il cordone laterale è colpito nell\'ischemia dell\'arteria spinale anteriore: si perdono forza e dolore, restano tatto fine e posizione.', 'With the lateral column it is hit in anterior spinal artery ischaemia: strength and pain are lost, fine touch and position remain.']);
S_('fma', 'sc', ['Fessura mediana anteriore', 'Anterior median fissure'], 'Fissura mediana anterior',
  ['Profonda, sulla linea mediana davanti, dal midollo al bulbo.', 'Deep, on the midline in front, from cord to medulla.'],
  ['Accoglie l\'arteria spinale anteriore. Serve per riconoscere il davanti in una sezione.', 'Holds the anterior spinal artery. It tells you which side is the front on a section.'], '', '');
S_('smp', 'sc', ['Solco mediano posteriore', 'Posterior median sulcus'], 'Sulcus medianus posterior',
  ['Sottile solco sulla linea mediana posteriore.', 'A shallow groove on the posterior midline.'],
  ['Separa i cordoni posteriori dei due lati.', 'Separates the posterior columns of the two sides.'], '', '');
S_('dentL', 'sc', ['Legamento denticolato', 'Denticulate ligament'], 'Ligamentum denticulatum',
  ['Lamina di pia madre a dentelli, fra radici anteriori e posteriori, che si attacca alla dura.', 'A toothed sheet of pia mater between anterior and posterior roots, attached to the dura.'],
  ['Tiene il midollo sospeso al centro del liquor.', 'Keeps the cord suspended in the middle of the CSF.'], '', '');
S_('dSp', 'sc', ['Dura madre spinale', 'Spinal dura mater'], 'Dura mater spinalis',
  ['Sacco che avvolge midollo e radici fino a circa S2. Fuori c\'è lo spazio *epidurale*, vero spazio con grasso e vene.', 'A sac around cord and roots down to about S2. Outside it lies the *epidural* space, a true space with fat and veins.'],
  ['Protezione. Nello spazio epidurale si mette il catetere per l\'analgesia epidurale; l\'anestesia spinale invece attraversa la dura.', 'Protection. The epidural space takes the catheter for epidural analgesia; spinal anaesthesia instead goes through the dura.'], '',
  ['Un ematoma o un ascesso epidurale comprime il midollo: dolore e debolezza alle gambe dopo un catetere vanno segnalati subito.', 'An epidural haematoma or abscess compresses the cord: back pain and leg weakness after a catheter must be reported at once.']);
/* ===== Meningi ===== */
S_('dura', 'me', ['Dura madre', 'Dura mater'], 'Dura mater',
  ['Il foglietto più esterno e robusto, aderente all\'osso del cranio. Ha due strati, periostale e meningeo, che si separano per formare i seni venosi.', 'The outermost, toughest layer, attached to the skull bone. It has two layers, periosteal and meningeal, which split to form the venous sinuses.'],
  ['Protegge e divide: forma la falce e il tentorio. È sensibile al dolore, mentre il tessuto cerebrale non lo è.', 'Protects and partitions: it forms the falx and tentorium. It is sensitive to pain, while brain tissue is not.'], '',
  ['*Ematoma epidurale*: fra osso e dura, di solito per rottura dell\'arteria meningea media; nella TC ha forma di lente. *Ematoma sottodurale*: fra dura e aracnoide, da vene a ponte; ha forma di falce.', '*Epidural haematoma*: between bone and dura, usually from a torn middle meningeal artery; lens-shaped on CT. *Subdural haematoma*: between dura and arachnoid, from bridging veins; crescent-shaped.']);
S_('arach', 'me', ['Aracnoide', 'Arachnoid mater'], 'Arachnoidea mater',
  ['Velo trasparente sotto la dura; passa a ponte sopra i solchi.', 'A transparent veil under the dura; it bridges over the sulci.'],
  ['Sotto di lei c\'è lo spazio *subaracnoideo*, pieno di liquor, con le grandi arterie e le vene superficiali.', 'Beneath it lies the *subarachnoid* space, full of CSF, with the large arteries and superficial veins.'], '',
  ['*Emorragia subaracnoidea*: cefalea improvvisa «a colpo di tuono», la peggiore della vita, spesso per rottura di un aneurisma. *Meningite*: infezione di aracnoide, pia e liquor.', '*Subarachnoid haemorrhage*: sudden "thunderclap" headache, the worst ever, often from a ruptured aneurysm. *Meningitis*: infection of arachnoid, pia and CSF.']);
S_('pia', 'me', ['Pia madre', 'Pia mater'], 'Pia mater',
  ['Foglietto sottilissimo incollato al tessuto nervoso: scende in ogni solco.', 'An extremely thin layer glued to the nervous tissue: it dips into every sulcus.'],
  ['Accompagna i vasi mentre entrano nel cervello; con l\'ependima contribuisce ai plessi corioidei.', 'Accompanies vessels as they enter the brain; with the ependyma it contributes to the choroid plexuses.'], '', '');
S_('falx', 'me', ['Falce cerebrale', 'Falx cerebri'], 'Falx cerebri',
  ['Lamina di dura nella fessura longitudinale, dalla crista galli al tentorio.', 'A sheet of dura in the longitudinal fissure, from the crista galli to the tentorium.'],
  ['Separa i due emisferi. Il suo margine superiore contiene il seno sagittale superiore, quello inferiore il seno sagittale inferiore.', 'Separates the two hemispheres. Its upper edge contains the superior sagittal sinus, its lower edge the inferior sagittal sinus.'], '',
  ['Ernia sottofalcina: il giro del cingolo passa sotto la falce e può comprimere l\'arteria cerebrale anteriore.', 'Subfalcine herniation: the cingulate gyrus slides under the falx and may compress the anterior cerebral artery.']);
S_('tent', 'me', ['Tentorio del cervelletto', 'Tentorium cerebelli'], 'Tentorium cerebelli',
  ['Tenda di dura fra lobi occipitali e cervelletto.', 'A tent of dura between occipital lobes and cerebellum.'],
  ['Divide la fossa posteriore dal resto del cranio (sopratentoriale e sottotentoriale).', 'Divides the posterior fossa from the rest of the skull (supratentorial and infratentorial).'], '',
  ['È il bordo contro cui si schiacciano uncus, nervo III e mesencefalo.', 'It is the edge against which the uncus, nerve III and midbrain are crushed.']);
S_('notch', 'me', ['Incisura del tentorio', 'Tentorial notch'], 'Incisura tentorii',
  ['Apertura anteriore del tentorio, attorno al mesencefalo.', 'The front opening of the tentorium, around the midbrain.'],
  ['È l\'unico passaggio fra i due piani del cranio.', 'It is the only passage between the two floors of the skull.'], '',
  ['Ernia transtentoriale: coscienza che cala, pupilla dilatata, emiparesi.', 'Transtentorial herniation: falling consciousness, dilated pupil, hemiparesis.']);
S_('granu', 'me', ['Granulazioni aracnoidee', 'Arachnoid granulations'], 'Granulationes arachnoideae',
  ['Ciuffi biancastri ai lati della fessura longitudinale, che sporgono nel seno sagittale superiore.', 'Whitish tufts beside the longitudinal fissure, projecting into the superior sagittal sinus.'],
  ['Riportano il liquor nel sangue venoso. Una parte del liquor segue anche altre vie, come i vasi linfatici della dura e le guaine dei nervi.', 'They return CSF to the venous blood. Some CSF also follows other routes, such as the lymphatic vessels of the dura and nerve sheaths.'], '',
  ['Se si ostruiscono (sangue, pus) il liquor si accumula: idrocefalo comunicante.', 'If they are blocked (blood, pus) CSF builds up: communicating hydrocephalus.']);
S_('sss', 'me', ['Seno sagittale superiore', 'Superior sagittal sinus'], 'Sinus sagittalis superior',
  ['Nel margine superiore della falce, dalla fronte all\'occipite.', 'In the upper edge of the falx, from forehead to occiput.'],
  ['Raccoglie il sangue delle vene cerebrali superficiali e il liquor.', 'Collects blood from the superficial cerebral veins, and CSF.'],
  ['Confluenza dei seni → seni trasversi → sigmoidei → vene giugulari interne.', 'Confluence of sinuses → transverse → sigmoid sinuses → internal jugular veins.'],
  ['Trombosi dei seni: cefalea, crisi epilettiche, deficit; più frequente in gravidanza, puerperio e con estroprogestinici.', 'Sinus thrombosis: headache, seizures, deficits; commoner in pregnancy, after childbirth and with combined contraceptives.']);
S_('strS', 'me', ['Seno retto', 'Straight sinus'], 'Sinus rectus',
  ['Dove la falce si unisce al tentorio.', 'Where the falx joins the tentorium.'],
  ['Riceve la grande vena cerebrale e il seno sagittale inferiore.', 'Receives the great cerebral vein and the inferior sagittal sinus.'], ['Sbocca nella confluenza dei seni.', 'Drains into the confluence of sinuses.'], '');
S_('trS', 'me', ['Seno trasverso', 'Transverse sinus'], 'Sinus transversus',
  ['Lungo il margine posteriore del tentorio, sull\'osso occipitale. Il destro è di solito più grande.', 'Along the back edge of the tentorium, on the occipital bone. The right one is usually larger.'],
  ['Porta il sangue verso il seno sigmoideo e la vena giugulare interna.', 'Carries blood to the sigmoid sinus and internal jugular vein.'], '',
  ['Il deflusso giugulare conta: in chi ha pressione endocranica alta si tiene il capo in asse e, se prescritto, la testata sollevata a circa 30 gradi.', 'Jugular outflow matters: in people with raised intracranial pressure the head is kept midline and, if ordered, the bed head raised to about 30 degrees.']);
S_('iss', 'me', ['Seno sagittale inferiore', 'Inferior sagittal sinus'], 'Sinus sagittalis inferior',
  ['Nel margine libero inferiore della falce, sopra il corpo calloso.', 'In the free lower edge of the falx, above the corpus callosum.'],
  ['Raccoglie sangue dalla faccia mediale degli emisferi.', 'Collects blood from the medial surface of the hemispheres.'], ['Finisce nel seno retto.', 'Ends in the straight sinus.'], '');
S_('conf', 'me', ['Confluenza dei seni', 'Confluence of sinuses'], 'Confluens sinuum',
  ['Contro la protuberanza occipitale interna.', 'Against the internal occipital protuberance.'],
  ['Punto d\'incontro di seno sagittale superiore, retto e trasversi.', 'Meeting point of the superior sagittal, straight and transverse sinuses.'], '', '');
S_('gcv', 'me', ['Grande vena cerebrale (di Galeno)', 'Great cerebral vein (of Galen)'], 'Vena magna cerebri',
  ['Sotto lo splenio del corpo calloso, sopra la pineale.', 'Under the splenium of the corpus callosum, above the pineal.'],
  ['Raccoglie il sangue delle parti profonde: talamo, nuclei della base, plessi corioidei.', 'Collects blood from the deep parts: thalamus, basal nuclei, choroid plexuses.'], ['Seno retto.', 'Straight sinus.'], '');
S_('scv', 'me', ['Vene cerebrali superficiali', 'Superficial cerebral veins'], 'Venae superficiales cerebri',
  ['Nello spazio subaracnoideo, sopra i solchi.', 'In the subarachnoid space, over the sulci.'],
  ['Portano il sangue della corteccia ai seni. L\'ultimo tratto (*vene a ponte*) attraversa lo spazio sottodurale.', 'Carry blood from the cortex to the sinuses. Their last stretch (*bridging veins*) crosses the subdural space.'], '',
  ['Nell\'anziano, con cervello ridotto di volume, le vene a ponte sono tese: anche una piccola caduta può strapparle, soprattutto con gli anticoagulanti.', 'In older people with a shrunken brain the bridging veins are stretched: even a minor fall can tear them, especially on anticoagulants.']);
/* ===== Ventricoli ===== */
S_('vL', 'cs', ['Ventricolo laterale', 'Lateral ventricle'], 'Ventriculus lateralis',
  ['Uno per emisfero, a C: corno anteriore (frontale), parte centrale, corno posteriore (occipitale), corno inferiore (temporale).', 'One per hemisphere, C-shaped: anterior (frontal) horn, central part, posterior (occipital) horn, inferior (temporal) horn.'],
  ['Cavità piena di liquor, prodotto in gran parte qui dai plessi corioidei.', 'A cavity full of CSF, most of which is produced here by the choroid plexuses.'],
  ['Attraverso il foro interventricolare con il terzo ventricolo.', 'Through the interventricular foramen with the third ventricle.'],
  ['Idrocefalo: il liquor non defluisce e i ventricoli si dilatano. Nel lattante aumenta la circonferenza cranica e la fontanella è tesa.', 'Hydrocephalus: CSF cannot drain and the ventricles enlarge. In infants head circumference grows and the fontanelle is tense.']);
S_('vLa', 'cs', ['Corno anteriore del ventricolo laterale', 'Anterior horn of the lateral ventricle'], 'Cornu frontale',
  ['Nel lobo frontale, davanti al foro interventricolare; la testa del caudato ne forma la parete laterale.', 'In the frontal lobe, in front of the interventricular foramen; the head of the caudate forms its lateral wall.'],
  ['Contiene liquor ma non plesso corioideo.', 'Contains CSF but no choroid plexus.'], '',
  ['È la sede abituale del catetere di derivazione ventricolare esterna.', 'The usual site for an external ventricular drain.']);
S_('vLo', 'cs', ['Corno posteriore del ventricolo laterale', 'Posterior horn of the lateral ventricle'], 'Cornu occipitale',
  ['Nel lobo occipitale. È spesso diverso fra i due lati.', 'In the occipital lobe. It is often different on the two sides.'],
  ['Contiene liquor.', 'Contains CSF.'], '', '');
S_('vLt', 'cs', ['Corno inferiore del ventricolo laterale', 'Inferior horn of the lateral ventricle'], 'Cornu temporale',
  ['Nel lobo temporale; l\'ippocampo ne forma il pavimento.', 'In the temporal lobe; the hippocampus forms its floor.'],
  ['Contiene liquor e plesso corioideo.', 'Contains CSF and choroid plexus.'], '',
  ['Se si allarga nella TC è un segno precoce di idrocefalo.', 'Its widening on CT is an early sign of hydrocephalus.']);
S_('monro', 'cs', ['Foro interventricolare (di Monro)', 'Interventricular foramen (of Monro)'], 'Foramen interventriculare',
  ['Fra colonna del fornice e talamo.', 'Between the column of the fornix and the thalamus.'],
  ['Passaggio del liquor dal ventricolo laterale al terzo.', 'Lets CSF pass from the lateral to the third ventricle.'], '',
  ['Se si blocca si dilata un solo ventricolo laterale, o entrambi.', 'If blocked, one or both lateral ventricles enlarge.']);
S_('v3', 'cs', ['Terzo ventricolo', 'Third ventricle'], 'Ventriculus tertius',
  ['Fessura verticale sulla linea mediana, fra i due talami e gli ipotalami.', 'A vertical slit on the midline, between the two thalami and hypothalami.'],
  ['Contiene liquor e un piccolo plesso corioideo.', 'Contains CSF and a small choroid plexus.'],
  ['In avanti i fori interventricolari, in basso e indietro l\'acquedotto.', 'Interventricular foramina in front, aqueduct below and behind.'], '');
S_('aqu', 'cs', ['Acquedotto cerebrale (di Silvio)', 'Cerebral aqueduct (of Sylvius)'], 'Aqueductus cerebri',
  ['Canale sottile nel mesencefalo, fra tetto e tegmento.', 'A narrow canal in the midbrain, between tectum and tegmentum.'],
  ['Porta il liquor dal terzo al quarto ventricolo.', 'Carries CSF from the third to the fourth ventricle.'], '',
  ['È il punto più stretto: la stenosi dà idrocefalo ostruttivo.', 'It is the narrowest point: stenosis causes obstructive hydrocephalus.']);
S_('v4', 'cs', ['Quarto ventricolo', 'Fourth ventricle'], 'Ventriculus quartus',
  ['Fra ponte e bulbo (davanti) e cervelletto (dietro).', 'Between pons and medulla (in front) and cerebellum (behind).'],
  ['Da qui il liquor esce nello spazio subaracnoideo attraverso l\'apertura mediana (Magendie) e le due laterali (Luschka).', 'From here CSF leaves into the subarachnoid space through the median (Magendie) and two lateral (Luschka) apertures.'],
  ['Acquedotto in alto, canale centrale in basso.', 'Aqueduct above, central canal below.'],
  ['Un\'emorragia o un tumore del cervelletto lo chiude in fretta: idrocefalo acuto.', 'A cerebellar bleed or tumour closes it quickly: acute hydrocephalus.']);
S_('chor', 'cs', ['Plesso corioideo', 'Choroid plexus'], 'Plexus choroideus',
  ['Frangia rossastra nei ventricoli laterali, nel terzo e nel quarto.', 'A reddish fringe in the lateral, third and fourth ventricles.'],
  ['Produce il liquor: circa 500 ml al giorno, per un volume presente di circa 150 ml, che quindi si rinnova 3–4 volte al giorno.', 'Makes CSF: about 500 ml a day for a volume of about 150 ml, which is therefore renewed 3–4 times a day.'],
  ['Le sue cellule unite da giunzioni strette sono la barriera sangue-liquor.', 'Its cells joined by tight junctions form the blood–CSF barrier.'],
  ['Spesso calcificato nell\'adulto: nella TC è bianco, ma non è sangue.', 'Often calcified in adults: white on CT, but not blood.']);
/* ===== Vasi ===== */
S_('ica', 'va', ['Arteria carotide interna', 'Internal carotid artery'], 'A. carotis interna',
  ['Entra nel cranio dal canale carotico e termina ai lati del chiasma dividendosi in cerebrale anteriore e media.', 'Enters the skull through the carotid canal and ends beside the chiasm, dividing into anterior and middle cerebral arteries.'],
  ['Circolazione anteriore: circa l\'80 % del sangue dell\'encefalo. Il cervello pesa il 2 % del corpo ma riceve circa il 15 % della gittata cardiaca.', 'Anterior circulation: about 80% of the brain\'s blood. The brain is 2% of body weight but receives about 15% of cardiac output.'],
  ['Primo ramo importante: arteria oftalmica.', 'First major branch: ophthalmic artery.'],
  ['Stenosi carotidea: TIA, cecità transitoria di un occhio (amaurosi fugace), ictus.', 'Carotid stenosis: TIA, transient blindness in one eye (amaurosis fugax), stroke.']);
S_('aca', 'va', ['Arteria cerebrale anteriore', 'Anterior cerebral artery'], 'A. cerebri anterior',
  ['Nella fessura longitudinale, sopra il corpo calloso.', 'In the longitudinal fissure, above the corpus callosum.'],
  ['Irrora la faccia mediale dei lobi frontale e parietale.', 'Supplies the medial surface of the frontal and parietal lobes.'],
  ['Le due sono unite dalla comunicante anteriore.', 'The two are joined by the anterior communicating artery.'],
  ['Ictus: debolezza e perdita di sensibilità soprattutto della *gamba* opposta, incontinenza, apatia.', 'Stroke: weakness and sensory loss mostly in the opposite *leg*, incontinence, apathy.']);
S_('acom', 'va', ['Arteria comunicante anteriore', 'Anterior communicating artery'], 'A. communicans anterior',
  ['Breve ponte fra le due cerebrali anteriori, sopra il chiasma.', 'A short bridge between the two anterior cerebral arteries, above the chiasm.'],
  ['Chiude davanti il poligono di Willis.', 'Closes the circle of Willis in front.'], '',
  ['È una delle sedi più comuni di aneurisma.', 'One of the commonest sites for an aneurysm.']);
S_('mca', 'va', ['Arteria cerebrale media', 'Middle cerebral artery'], 'A. cerebri media',
  ['Continua la carotide interna ed entra nel solco laterale.', 'Continues the internal carotid and enters the lateral sulcus.'],
  ['Irrora quasi tutta la faccia laterale dell\'emisfero e, con i rami perforanti, i nuclei della base e la capsula interna.', 'Supplies almost the whole lateral surface of the hemisphere and, through perforating branches, the basal nuclei and internal capsule.'], '',
  ['È l\'ictus ischemico più frequente: emiparesi opposta più grave in *faccia e braccio*, afasia se a sinistra, neglect se a destra, emianopsia, sguardo deviato verso la lesione.', 'The most common ischaemic stroke: opposite hemiparesis worse in *face and arm*, aphasia if left, neglect if right, hemianopia, gaze turned towards the lesion.']);
S_('pcom', 'va', ['Arteria comunicante posteriore', 'Posterior communicating artery'], 'A. communicans posterior',
  ['Dalla carotide interna alla cerebrale posteriore, vicino al nervo III.', 'From the internal carotid to the posterior cerebral artery, near nerve III.'],
  ['Unisce circolazione anteriore e posteriore.', 'Joins the anterior and posterior circulations.'], '',
  ['Un suo aneurisma può comprimere il nervo III: palpebra caduta e pupilla dilatata con cefalea.', 'An aneurysm here can press on nerve III: drooping lid and dilated pupil with headache.']);
S_('pca', 'va', ['Arteria cerebrale posteriore', 'Posterior cerebral artery'], 'A. cerebri posterior',
  ['Nasce dalla divisione della basilare e gira attorno al mesencefalo.', 'Arises where the basilar artery divides and winds around the midbrain.'],
  ['Irrora lobo occipitale, faccia inferiore del temporale, parte del talamo.', 'Supplies the occipital lobe, the lower temporal lobe and part of the thalamus.'], '',
  ['Ictus: emianopsia omonima opposta, spesso senza paralisi; il paziente urta gli oggetti da un lato.', 'Stroke: opposite homonymous hemianopia, often without paralysis; the patient bumps into things on one side.']);
S_('bas', 'va', ['Arteria basilare', 'Basilar artery'], 'A. basilaris',
  ['Sul ponte, nel solco basilare, dall\'unione delle due vertebrali.', 'On the pons, in the basilar sulcus, from the union of the two vertebral arteries.'],
  ['Irrora ponte, mesencefalo e parte del cervelletto; termina nelle due cerebrali posteriori.', 'Supplies pons, midbrain and part of the cerebellum; ends in the two posterior cerebral arteries.'], '',
  ['Occlusione: coma, tetraplegia, sindrome locked-in. Esordio a volte ingannevole, con vertigini e visione doppia.', 'Occlusion: coma, quadriplegia, locked-in syndrome. Onset may be misleading, with vertigo and double vision.']);
S_('sca', 'va', ['Arteria cerebellare superiore', 'Superior cerebellar artery'], 'A. superior cerebelli',
  ['Dalla basilare, subito sotto la cerebrale posteriore; il nervo III passa fra le due.', 'From the basilar, just below the posterior cerebral artery; nerve III passes between the two.'],
  ['Faccia superiore del cervelletto e nuclei profondi.', 'Upper surface of the cerebellum and deep nuclei.'], '',
  ['Atassia dallo stesso lato.', 'Ataxia on the same side.']);
S_('aica', 'va', ['Arteria cerebellare inferiore anteriore', 'Anterior inferior cerebellar artery'], 'A. inferior anterior cerebelli',
  ['Dalla parte bassa della basilare.', 'From the lower basilar artery.'],
  ['Parte bassa del ponte, faccia anteriore del cervelletto, di solito l\'orecchio interno.', 'Lower pons, front of the cerebellum, usually the inner ear.'], '',
  ['Vertigine con sordità improvvisa, paralisi facciale, atassia.', 'Vertigo with sudden deafness, facial palsy, ataxia.']);
S_('pica', 'va', ['Arteria cerebellare inferiore posteriore', 'Posterior inferior cerebellar artery'], 'A. inferior posterior cerebelli',
  ['È il ramo maggiore della vertebrale.', 'The largest branch of the vertebral artery.'],
  ['Lato del bulbo e parte inferiore del cervelletto.', 'Side of the medulla and lower cerebellum.'], '',
  ['Sindrome bulbare laterale (Wallenberg): vertigine, disfagia, voce rauca, atassia; dolore e temperatura persi su metà faccia dal lato leso e sul corpo dal lato opposto.', 'Lateral medullary (Wallenberg) syndrome: vertigo, dysphagia, hoarse voice, ataxia; pain and temperature lost on the same side of the face and the opposite side of the body.']);
S_('vert', 'va', ['Arteria vertebrale', 'Vertebral artery'], 'A. vertebralis',
  ['Sale nei fori trasversari delle vertebre cervicali (C6–C1) ed entra dal grande foro occipitale.', 'Climbs in the transverse foramina of the cervical vertebrae (C6–C1) and enters through the foramen magnum.'],
  ['Circolazione posteriore: bulbo, cervelletto, midollo cervicale.', 'Posterior circulation: medulla, cerebellum, cervical cord.'],
  ['Le due si uniscono nella basilare.', 'The two join to form the basilar artery.'],
  ['Può lacerarsi (dissezione) nei traumi del collo.', 'It can tear (dissection) in neck trauma.']);
S_('asa', 'va', ['Arteria spinale anteriore', 'Anterior spinal artery'], 'A. spinalis anterior',
  ['Una sola, nella fessura mediana anteriore; nasce da due rami delle vertebrali.', 'A single vessel in the anterior median fissure; it arises from two vertebral branches.'],
  ['Irrora i due terzi anteriori del midollo. Le due spinali posteriori irrorano il resto.', 'Supplies the anterior two thirds of the cord. The two posterior spinal arteries supply the rest.'],
  ['Rinforzata dalle arterie radicolari; la maggiore è quella di Adamkiewicz, di solito fra T9 e L2.', 'Reinforced by radicular arteries; the largest is the artery of Adamkiewicz, usually between T9 and L2.'],
  ['Sindrome midollare anteriore: paraplegia e perdita del dolore, con tatto fine e posizione conservati.', 'Anterior cord syndrome: paraplegia and loss of pain, with fine touch and position preserved.']);
S_('mma', 'va', ['Arteria meningea media', 'Middle meningeal artery'], 'A. meningea media',
  ['Ramo dell\'arteria mascellare (carotide esterna). Entra dal foro spinoso e corre fra osso e dura, sotto la sottile zona della tempia (pterion).', 'A branch of the maxillary artery (external carotid). It enters through the foramen spinosum and runs between bone and dura, under the thin temple area (pterion).'],
  ['Irrora la dura madre e l\'osso, non il cervello.', 'Supplies dura mater and bone, not the brain.'], '',
  ['Una frattura della tempia può strapparla: ematoma *epidurale*, che cresce in fretta, a volte dopo un intervallo di lucidità.', 'A fracture of the temple can tear it: *epidural* haematoma, which grows fast, sometimes after a lucid interval.']);
/* ===== Microscopio ===== */
S_('mol', 'mi', ['Strato molecolare', 'Molecular layer'], 'Stratum moleculare',
  ['Lo strato più superficiale e chiaro della corteccia cerebellare.', 'The outermost, pale layer of the cerebellar cortex.'],
  ['Contiene i dendriti delle cellule di Purkinje e le fibre parallele dei granuli, con pochi neuroni inibitori (stellati e a canestro).', 'Contains Purkinje cell dendrites and the parallel fibres of the granule cells, with a few inhibitory neurons (stellate and basket).'], '', '');
S_('purk', 'mi', ['Cellule di Purkinje', 'Purkinje cells'], 'Neurocyti piriformes',
  ['In una sola fila fra strato molecolare e strato dei granuli.', 'In a single row between the molecular and granular layers.'],
  ['Sono l\'unica uscita della corteccia cerebellare, ed è un\'uscita *inibitoria* (GABA). Ognuna riceve fino a circa 200 000 fibre parallele e una sola fibra rampicante.', 'They are the only output of the cerebellar cortex, and it is an *inhibitory* one (GABA). Each receives up to about 200,000 parallel fibres and a single climbing fibre.'],
  ['Nuclei cerebellari profondi e nuclei vestibolari.', 'Deep cerebellar nuclei and vestibular nuclei.'],
  ['Muoiono con alcol, ipossia e malattie ereditarie: atassia.', 'They die with alcohol, hypoxia and inherited diseases: ataxia.']);
S_('granL', 'mi', ['Strato dei granuli', 'Granular layer'], 'Stratum granulosum',
  ['Sotto le cellule di Purkinje: una fitta distesa di piccoli nuclei.', 'Below the Purkinje cells: a dense field of small nuclei.'],
  ['I granuli sono i neuroni più numerosi di tutto l\'encefalo; ricevono le fibre muscoidi e danno origine alle fibre parallele.', 'Granule cells are the most numerous neurons in the whole brain; they receive mossy fibres and give rise to parallel fibres.'], '', '');
S_('mneu', 'mi', ['Motoneurone', 'Motor neuron'], 'Neuron motorium',
  ['Grande cellula multipolare del corno anteriore, con nucleo chiaro e nucleolo ben visibile.', 'A large multipolar cell of the anterior horn, with a pale nucleus and a clear nucleolus.'],
  ['Il suo assone esce dal midollo e arriva al muscolo: è il secondo motoneurone, «via finale comune» di ogni movimento.', 'Its axon leaves the cord and reaches the muscle: it is the lower motor neuron, the "final common path" of every movement.'], '',
  ['Se muore, il muscolo si paralizza e si atrofizza.', 'If it dies, the muscle is paralysed and wastes away.']);
S_('glia', 'mi', ['Cellule gliali', 'Glial cells'], 'Neuroglia',
  ['Attorno ai neuroni: nei preparati se ne vedono soprattutto i piccoli nuclei.', 'Around the neurons: on slides mostly their small nuclei are seen.'],
  ['*Astrociti*: nutrono i neuroni e mantengono la barriera emato-encefalica. *Oligodendrociti*: mielina del SNC. *Microglia*: difesa. *Cellule ependimali*: rivestono i ventricoli.', '*Astrocytes*: feed the neurons and maintain the blood–brain barrier. *Oligodendrocytes*: CNS myelin. *Microglia*: defence. *Ependymal cells*: line the ventricles.'], '',
  ['La maggior parte dei tumori primitivi del tessuto cerebrale nasce dalla glia (gliomi).', 'Most primary tumours of brain tissue arise from glia (gliomas).']);
S_('neurop', 'mi', ['Neuropilo', 'Neuropil'], 'Neuropilus',
  ['Lo sfondo rosato fra i corpi cellulari.', 'The pink background between the cell bodies.'],
  ['È un intreccio di dendriti, assoni, sinapsi e prolungamenti gliali: qui avviene la comunicazione.', 'A tangle of dendrites, axons, synapses and glial processes: this is where communication happens.'], '', '');
S_('pyrN', 'mi', ['Neurone piramidale', 'Pyramidal neuron'], 'Neuron pyramidale',
  ['Cellula triangolare della corteccia, con la punta e il dendrite apicale rivolti verso la superficie.', 'A triangular cell of the cortex, its tip and apical dendrite pointing to the surface.'],
  ['È il neurone eccitatorio della corteccia (glutammato). I più grandi, le cellule di Betz, stanno nel V strato dell\'area motoria.', 'It is the excitatory neuron of the cortex (glutamate). The largest, Betz cells, lie in layer V of the motor area.'],
  ['Altre aree corticali, nuclei della base, tronco, midollo.', 'Other cortical areas, basal nuclei, brainstem, cord.'], '');

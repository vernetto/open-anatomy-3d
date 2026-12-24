/* Istologia in aula — lezioni 7-11 (vedi lec-a.js per il formato). */
'use strict';
{
const S = (k, b) => ({ k, b });
const C = (card, b) => ({ card, b });
const M = (q, o, f) => ({ q, o, f });
const T = (q, a, f) => ({ q, a, f });
const P = (t, scenes, qs) => ({ t, scenes, qs });
const L = (id, ic, t, d, parts) => ({ id, ic, t, d, parts });
LECT.push(L('l7', '🧠', ['Il tessuto nervoso', 'Nervous tissue'], ['Neuroni e glia, sostanza grigia e bianca, cervelletto, nervi e gangli.', 'Neurons and glia, grey and white matter, cerebellum, nerves and ganglia.'], [
  P(['Il neurone', 'The neuron'], [
    S('ne_motor', [
      ['Questo è un *motoneurone* del midollo spinale. Il corpo cellulare, o soma, è grande, con un nucleo chiaro e un nucleolo evidente.', 'This is a *motor neuron* of the spinal cord. The cell body, or soma, is large, with a pale nucleus and a prominent nucleolus.', 'soma'],
      ['Dal soma partono i *dendriti*, che ricevono segnali, e un solo assone, che li porta lontano, fino al muscolo.', 'From the soma arise the *dendrites*, which receive signals, and a single axon, which carries them far away, to the muscle.', 'dend'],
      ['Il citoplasma è pieno di zolle viola, i corpi di Nissl: reticolo endoplasmatico che produce proteine senza sosta.', 'The cytoplasm is full of purple clumps, the Nissl bodies: endoplasmic reticulum making proteins non-stop.', 'soma']]),
    S('ne_ganglion', [
      ['In un ganglio i neuroni sono circondati da piccole cellule satelliti: è la *glia*, che nutre, isola e protegge i neuroni.', 'In a ganglion the neurons are surrounded by small satellite cells: this is *glia*, which feeds, insulates and protects neurons.', 'soma'],
      ['I neuroni adulti in gran parte non si dividono più: un danno al sistema nervoso centrale lascia spesso deficit permanenti. Per questo la prevenzione, come la protezione della testa e il controllo della pressione, conta tanto.', 'Most adult neurons no longer divide: damage to the central nervous system often leaves permanent deficits. That is why prevention, such as head protection and blood pressure control, matters so much.']])
  ], [
    M(['Che cosa sono i corpi di Nissl?', 'What are Nissl bodies?'], [['Reticolo endoplasmatico rugoso del neurone', 'Rough endoplasmic reticulum of the neuron'], ['Depositi di grasso nel citoplasma', 'Fat deposits in the cytoplasm'], ['Granuli di istamina dei mastociti', 'Histamine granules of mast cells'], ['Frammenti di mielina degenerata', 'Fragments of degenerated myelin']], ['Zolle basofile dove il neurone sintetizza proteine.', 'Basophilic clumps where the neuron makes proteins.']),
    M(['Quale prolungamento porta il segnale lontano dal corpo cellulare?', 'Which process carries the signal away from the cell body?'], [['L\'assone', 'The axon'], ['Il dendrite', 'The dendrite'], ['Il nucleolo', 'The nucleolus'], ['La cellula satellite', 'The satellite cell']], ['Dendriti ricevono, assone trasmette.', 'Dendrites receive, the axon transmits.']),
    M(['Che funzione hanno le cellule della glia?', 'What do glial cells do?'], [['Sostengono, nutrono e isolano i neuroni', 'Support, feed and insulate neurons'], ['Trasmettono gli impulsi ai muscoli', 'Carry impulses to the muscles'], ['Producono le cellule del sangue', 'Produce blood cells'], ['Formano le ossa del cranio', 'Form the bones of the skull']], ['Astrociti, oligodendrociti, microglia, cellule satelliti e di Schwann.', 'Astrocytes, oligodendrocytes, microglia, satellite and Schwann cells.']),
    T(['I neuroni adulti del sistema nervoso centrale si rigenerano facilmente.', 'Adult CNS neurons regenerate easily.'], false, ['In gran parte non si dividono: i danni lasciano spesso deficit permanenti.', 'Most do not divide: damage often leaves permanent deficits.'])
  ]),
  P(['Sostanza grigia e bianca', 'Grey and white matter'], [
    S('ne_cord', [
      ['Nel midollo spinale in sezione la *sostanza grigia*, a forma di farfalla, sta al centro: contiene i corpi dei neuroni.', 'In a cross-section of spinal cord the *grey matter*, butterfly-shaped, lies centrally: it contains the neuron cell bodies.', 'grey'],
      ['Intorno c\'è la *sostanza bianca*, fatta di assoni rivestiti di mielina, che corrono su e giù come cavi.', 'Around it is the *white matter*, made of myelinated axons running up and down like cables.', 'white'],
      ['Nel cervello è il contrario: la grigia sta fuori, nella corteccia, la bianca dentro.', 'In the brain it is the other way round: grey matter outside, in the cortex, white matter inside.']]),
    S('ne_cereb', [
      ['Il *cervelletto* ha tre strati ben riconoscibili. In superficie lo strato *molecolare*, chiaro e povero di cellule.', 'The *cerebellum* has three clearly recognisable layers. On the surface the *molecular* layer, pale and poor in cells.', 'mol'],
      ['In mezzo una fila di grandi neuroni a fiasco, le *cellule di Purkinje*.', 'In the middle a row of large flask-shaped neurons, the *Purkinje cells*.', 'purk'],
      ['Sotto, lo strato dei *granuli*, fittissimo di piccoli neuroni scuri.', 'Below, the *granular* layer, packed with small dark neurons.', 'gran'],
      ['Il cervelletto coordina movimento ed equilibrio: alcol e alcuni farmaci lo alterano, e il paziente cammina a gambe larghe e barcolla. È un rischio di caduta da valutare.', 'The cerebellum coordinates movement and balance: alcohol and some drugs disturb it, and the patient walks wide-based and staggers. It is a fall risk to assess.']])
  ], [
    M(['Che cosa contiene la sostanza bianca?', 'What does white matter contain?'], [['Assoni rivestiti di mielina', 'Axons covered with myelin'], ['Corpi cellulari dei neuroni', 'Neuron cell bodies'], ['Vasi linfatici e linfonodi', 'Lymphatic vessels and nodes'], ['Cellule adipose', 'Fat cells']], ['La mielina, ricca di lipidi, la rende bianca.', 'Lipid-rich myelin makes it white.']),
    M(['Dove si trova la sostanza grigia nel midollo spinale?', 'Where is grey matter in the spinal cord?'], [['Al centro, a forma di farfalla', 'In the centre, butterfly-shaped'], ['In superficie, come una corteccia', 'On the surface, like a cortex'], ['Solo nelle radici dei nervi', 'Only in the nerve roots'], ['Sparsa a caso nella sostanza bianca', 'Scattered randomly in white matter']], ['Nel midollo è centrale; nel cervello è periferica (corteccia).', 'In the cord it is central; in the brain peripheral (cortex).']),
    M(['Quali sono i tre strati della corteccia cerebellare, dall\'esterno?', 'What are the three layers of cerebellar cortex, from outside?'], [['Molecolare, cellule di Purkinje, granuli', 'Molecular, Purkinje cells, granular'], ['Granuli, molecolare, cellule di Purkinje', 'Granular, molecular, Purkinje cells'], ['Cellule di Purkinje, granuli, molecolare', 'Purkinje cells, granular, molecular'], ['Bianca, grigia, molecolare', 'White, grey, molecular']], ['Lo strato di Purkinje sta tra i due.', 'The Purkinje layer lies between the other two.']),
    T(['Un\'alterazione del cervelletto aumenta il rischio di caduta.', 'Cerebellar impairment increases fall risk.'], true, ['Atassia e disturbi dell\'equilibrio.', 'Ataxia and balance problems.'])
  ]),
  P(['Nervi e gangli', 'Nerves and ganglia'], [
    S('ne_nerve', [
      ['Un *nervo periferico* è un fascio di assoni tenuti insieme da connettivo, organizzato come un cavo elettrico.', 'A *peripheral nerve* is a bundle of axons held together by connective tissue, organised like an electric cable.', 'axon'],
      ['Ogni fascicolo è avvolto dal *perinevrio*; ogni fibra dall\'*endonevrio*.', 'Each fascicle is wrapped by the *perineurium*; each fibre by the *endoneurium*.', 'peri'],
      ['La mielina, qui, la fanno le cellule di Schwann. Al contrario del sistema nervoso centrale, un nervo periferico tagliato può ricrescere, circa un millimetro al giorno.', 'Here myelin is made by Schwann cells. Unlike the central nervous system, a cut peripheral nerve can regrow, about a millimetre a day.', 'endo']]),
    S('ne_drg', [
      ['Questo è un *ganglio spinale*, sulla radice dorsale: contiene i corpi dei neuroni sensitivi, grandi e rotondi.', 'This is a *dorsal root ganglion*: it contains the cell bodies of sensory neurons, large and round.', 'soma'],
      ['Tra i gruppi di neuroni passano le fibre nervose.', 'Nerve fibres pass between the groups of neurons.', 'fibers'],
      ['Il virus della varicella resta nascosto proprio qui per anni; quando si riattiva dà l\'*herpes zoster*, con dolore e vescicole lungo un dermatomero.', 'The chickenpox virus hides right here for years; when it reactivates it causes *shingles*, with pain and blisters along a dermatome.']])
  ], [
    M(['Come si chiama il connettivo che avvolge ogni fascicolo di un nervo?', 'What is the connective tissue around each nerve fascicle called?'], [['Perinevrio', 'Perineurium'], ['Endonevrio', 'Endoneurium'], ['Epinevrio', 'Epineurium'], ['Perimisio', 'Perimysium']], ['Endonevrio attorno alla fibra, perinevrio al fascicolo, epinevrio al nervo.', 'Endoneurium round the fibre, perineurium round the fascicle, epineurium round the nerve.']),
    M(['Quali cellule formano la mielina nei nervi periferici?', 'Which cells form myelin in peripheral nerves?'], [['Le cellule di Schwann', 'Schwann cells'], ['Gli oligodendrociti', 'Oligodendrocytes'], ['Gli astrociti', 'Astrocytes'], ['I fibroblasti', 'Fibroblasts']], ['Gli oligodendrociti fanno la mielina nel sistema nervoso centrale.', 'Oligodendrocytes make myelin in the CNS.']),
    M(['Dove resta latente il virus della varicella?', 'Where does the chickenpox virus lie dormant?'], [['Nei gangli sensitivi delle radici dorsali', 'In the sensory dorsal root ganglia'], ['Nei linfonodi del collo', 'In the lymph nodes of the neck'], ['Nel midollo osseo rosso', 'In the red bone marrow'], ['Nelle ghiandole sudoripare', 'In the sweat glands']], ['La riattivazione dà l\'herpes zoster lungo un dermatomero.', 'Reactivation causes shingles along a dermatome.']),
    T(['Un nervo periferico lesionato può rigenerare lentamente.', 'An injured peripheral nerve can slowly regenerate.'], true, ['Circa 1 mm al giorno, guidato dalle cellule di Schwann.', 'About 1 mm a day, guided by Schwann cells.'])
  ])
]));

LECT.push(L('l8', '🖐️', ['La cute', 'The skin'], ['Epidermide, derma e annessi; dove arriva l\'ago; come guarisce una ferita.', 'Epidermis, dermis and appendages; where the needle goes; how a wound heals.'], [
  P(['L\'epidermide', 'The epidermis'], [
    S('sk_layers', [
      ['La cute ha due strati principali: l\'*epidermide*, un epitelio, e il *derma*, un connettivo. Sotto c\'è l\'ipoderma, il sottocute.', 'Skin has two main layers: the *epidermis*, an epithelium, and the *dermis*, a connective tissue. Beneath lies the hypodermis, the subcutis.', '*'],
      ['L\'epidermide è un epitelio *pavimentoso pluristratificato cheratinizzato*.', 'The epidermis is a *keratinised stratified squamous* epithelium.', 'epi'],
      ['In superficie lo *strato corneo*: cellule morte, piatte, piene di cheratina, che si staccano in continuazione.', 'On the surface the *stratum corneum*: dead, flat cells full of keratin, constantly shed.', 'corneum']]),
    S('sk_thick', [
      ['Sul palmo e sulla pianta lo strato corneo è spessissimo: è la *cute spessa*, senza peli.', 'On palms and soles the stratum corneum is very thick: this is *thick skin*, hairless.', 'corneum'],
      ['Sotto c\'è lo *strato spinoso*, dove le cellule sono unite da tanti desmosomi che sembrano spine.', 'Below is the *stratum spinosum*, where cells are joined by many desmosomes that look like spines.', 'spinous'],
      ['Le cellule nascono nello strato basale e impiegano circa un mese per arrivare in superficie. L\'epidermide non ha vasi: una abrasione che resta nell\'epidermide non sanguina.', 'Cells are born in the basal layer and take about a month to reach the surface. The epidermis has no vessels: a scrape confined to the epidermis does not bleed.', 'dermis']])
  ], [
    M(['Che tipo di epitelio è l\'epidermide?', 'What type of epithelium is the epidermis?'], [['Pavimentoso pluristratificato cheratinizzato', 'Keratinised stratified squamous'], ['Cilindrico semplice con microvilli', 'Simple columnar with microvilli'], ['Pseudostratificato ciliato', 'Pseudostratified ciliated'], ['Di transizione con cellule a ombrello', 'Transitional with umbrella cells']], ['Molti strati, superficie cornea.', 'Many layers, horny surface.']),
    M(['Che cosa forma lo strato corneo?', 'What forms the stratum corneum?'], [['Cellule morte piene di cheratina', 'Dead cells full of keratin'], ['Cellule vive in divisione', 'Living dividing cells'], ['Fibre collagene intrecciate', 'Interwoven collagen fibres'], ['Ghiandole sebacee schiacciate', 'Flattened sebaceous glands']], ['Protegge da acqua, microbi e attrito.', 'It protects against water, microbes and friction.']),
    M(['Perché un\'abrasione limitata all\'epidermide non sanguina?', 'Why does a scrape limited to the epidermis not bleed?'], [['Perché l\'epidermide non ha vasi', 'Because the epidermis has no vessels'], ['Perché la cheratina coagula il sangue', 'Because keratin clots the blood'], ['Perché lo strato basale chiude i capillari', 'Because the basal layer closes capillaries'], ['Perché il derma è privo di sangue', 'Because the dermis has no blood']], ['I vasi iniziano nel derma.', 'Vessels begin in the dermis.']),
    T(['La cute spessa si trova sul palmo della mano e sulla pianta del piede.', 'Thick skin is found on palms and soles.'], true, ['Strato corneo molto spesso, niente peli.', 'Very thick stratum corneum, no hair.'])
  ]),
  P(['Derma e annessi', 'Dermis and appendages'], [
    S('sk_dermis', [
      ['Il derma ha due parti. In alto il *derma papillare*, connettivo lasso che sale nelle papille e porta capillari all\'epidermide.', 'The dermis has two parts. Above, the *papillary dermis*, loose connective tissue rising into papillae and bringing capillaries to the epidermis.', 'papil'],
      ['Sotto il *derma reticolare*, connettivo denso irregolare, robusto ed elastico.', 'Below, the *reticular dermis*, dense irregular connective tissue, tough and elastic.', 'rdermis'],
      ['Nel derma corrono i vasi: per questo un taglio che lo raggiunge sanguina.', 'Vessels run in the dermis: that is why a cut reaching it bleeds.', 'vessel']]),
    S('sk_follicle', [
      ['I *follicoli piliferi* sono tasche di epidermide che scendono nel derma. Qui la cute è capovolta: la superficie, con l\'epidermide scura, è in basso.', '*Hair follicles* are pockets of epidermis reaching down into the dermis. Here the skin is upside down: the surface, with its dark epidermis, is at the bottom.', 'epi'],
      ['Il pelo nasce nel *bulbo*, in fondo al follicolo: è più in profondità, fuori da questa foto. Quello che vedete è il fusto che esce.', 'Hair is born in the *bulb*, at the deep end of the follicle, outside this photo. What you see is the shaft coming out.', 'hair'],
      ['Accanto ci sono le ghiandole sebacee e il muscolo erettore del pelo.', 'Beside them are the sebaceous glands and the arrector pili muscle.', 'hair']]),
    S('sk_glands', [
      ['Le ghiandole *sudoripare eccrine* sono gomitoli di tubuli nel derma profondo: producono il sudore che raffredda il corpo.', '*Eccrine sweat glands* are coiled tubules deep in the dermis: they make the sweat that cools the body.', 'eccr'],
      ['Le *apocrine*, più grandi, si aprono nei follicoli di ascelle e inguine.', 'The larger *apocrine* glands open into the follicles of the armpits and groin.', 'apocr'],
      ['Nell\'anziano il derma si assottiglia e le ghiandole lavorano meno: cute secca, fragile, che si lacera facilmente con un cerotto o uno spostamento.', 'In older people the dermis thins and the glands work less: dry, fragile skin that tears easily from tape or being moved.']])
  ], [
    M(['Quale parte del derma porta i capillari vicino all\'epidermide?', 'Which part of the dermis brings capillaries close to the epidermis?'], [['Il derma papillare', 'The papillary dermis'], ['Il derma reticolare', 'The reticular dermis'], ['L\'ipoderma', 'The hypodermis'], ['Lo strato corneo', 'The stratum corneum']], ['Le papille dermiche ospitano anse capillari.', 'Dermal papillae hold capillary loops.']),
    M(['Di che tessuto è fatto il derma reticolare?', 'What tissue makes up the reticular dermis?'], [['Connettivo denso irregolare', 'Dense irregular connective tissue'], ['Epitelio pluristratificato', 'Stratified epithelium'], ['Muscolo liscio', 'Smooth muscle'], ['Cartilagine elastica', 'Elastic cartilage']], ['Fibre collagene intrecciate in ogni direzione.', 'Collagen fibres woven in every direction.']),
    M(['Che funzione hanno le ghiandole sudoripare eccrine?', 'What do eccrine sweat glands do?'], [['Raffreddano il corpo con il sudore', 'Cool the body with sweat'], ['Lubrificano i peli con il sebo', 'Lubricate hair with sebum'], ['Producono cheratina per lo strato corneo', 'Make keratin for the horny layer'], ['Producono melanina contro il sole', 'Make melanin against the sun']], ['La termoregolazione è il loro compito principale.', 'Thermoregulation is their main job.']),
    T(['Nell\'anziano la cute è più fragile perché il derma si assottiglia.', 'In older people skin is more fragile because the dermis thins.'], true, ['Attenzione a cerotti, frizioni e lacerazioni cutanee.', 'Beware of tape, friction and skin tears.'])
  ]),
  P(['Iniezioni e guarigione delle ferite', 'Injections and wound healing'], [
    S('sk_section', [
      ['Guardiamo la cute intera, dall\'epidermide fino al muscolo. Ogni via di iniezione ha il suo strato.', 'Let\'s look at the whole skin, from epidermis down to muscle. Each injection route has its own layer.', '*'],
      ['L\'iniezione *intradermica*, come il test della tubercolina, resta nel derma: ago quasi parallelo alla cute e si forma un pomfo.', 'An *intradermal* injection, such as the tuberculin test, stays in the dermis: needle almost parallel to the skin, and a wheal forms.', '*'],
      ['La *sottocutanea* arriva nel grasso dell\'ipoderma: insulina, eparina, vaccini.', 'A *subcutaneous* injection reaches the fat of the hypodermis: insulin, heparin, vaccines.', 'fat'],
      ['L\'*intramuscolare* attraversa tutto e arriva al muscolo, molto irrorato, dove il farmaco si assorbe più in fretta.', 'An *intramuscular* injection crosses everything to reach muscle, richly perfused, where the drug is absorbed faster.', 'muscle']]),
    S('sk_granul', [
      ['Quando una ferita guarisce per seconda intenzione, il fondo si riempie di *tessuto di granulazione*: rosso, granuloso, sanguina facilmente.', 'When a wound heals by secondary intention, its base fills with *granulation tissue*: red, granular, bleeding easily.'],
      ['Al microscopio è fatto di tantissimi *capillari neoformati*...', 'Under the microscope it consists of countless *new capillaries*...', 'vessel'],
      ['...e di cellule infiammatorie e fibroblasti che depongono collagene nuovo.', '...and inflammatory cells and fibroblasts laying down new collagen.', 'infl'],
      ['Per questo una buona granulazione va protetta: medicazioni umide, niente strofinamento, niente garze che si attaccano. Una granulazione pallida o grigia segnala poca irrorazione o infezione.', 'That is why healthy granulation must be protected: moist dressings, no rubbing, no gauze that sticks. Pale or grey granulation signals poor perfusion or infection.']])
  ], [
    M(['In quale strato si fa un\'iniezione sottocutanea?', 'Into which layer is a subcutaneous injection given?'], [['Nel grasso dell\'ipoderma', 'Into the fat of the hypodermis'], ['Nell\'epidermide', 'Into the epidermis'], ['Nel derma papillare', 'Into the papillary dermis'], ['Nel muscolo scheletrico', 'Into skeletal muscle']], ['Insulina ed eparina vanno nel sottocute.', 'Insulin and heparin go into the subcutis.']),
    M(['Che cosa caratterizza al microscopio il tessuto di granulazione?', 'What characterises granulation tissue under the microscope?'], [['Molti capillari nuovi, fibroblasti e cellule infiammatorie', 'Many new capillaries, fibroblasts and inflammatory cells'], ['Strati di cheratina con cellule morte e senza nucleo', 'Layers of keratin with dead cells lacking nuclei'], ['Fibre collagene mature, parallele e povere di cellule', 'Mature, parallel collagen fibres with few cells'], ['Adipociti grandi e vuoti separati da setti sottili', 'Large empty adipocytes separated by thin septa']], ['Per questo è rosso, granuloso e sanguina facilmente.', 'That is why it is red, granular and bleeds easily.']),
    M(['Perché un farmaco intramuscolare si assorbe più in fretta di uno sottocutaneo?', 'Why is an intramuscular drug absorbed faster than a subcutaneous one?'], [['Perché il muscolo è molto più irrorato del grasso', 'Because muscle is far better perfused than fat'], ['Perché il muscolo non ha connettivo', 'Because muscle has no connective tissue'], ['Perché l\'ago è più sottile', 'Because the needle is thinner'], ['Perché il grasso distrugge i farmaci', 'Because fat destroys drugs']], ['Più vasi = assorbimento più rapido.', 'More vessels = faster absorption.']),
    T(['Una granulazione grigia e pallida è segno di buona guarigione.', 'Pale, grey granulation is a sign of good healing.'], false, ['Indica scarsa irrorazione o infezione; quella sana è rossa e granulosa.', 'It indicates poor perfusion or infection; healthy tissue is red and granular.'])
  ])
]));

LECT.push(L('l9', '🫁', ['Vasi e apparato respiratorio', 'Vessels and the respiratory system'], ['Le tonache delle arterie, la trachea, i bronchioli e la barriera alveolare.', 'The layers of arteries, the trachea, bronchioles and the alveolar barrier.'], [
  P(['Le arterie', 'Arteries'], [
    S('va_artery', [
      ['La parete di un\'arteria ha tre *tonache*. La più interna, l\'*intima*, è fatta di endotelio su un sottile connettivo.', 'The wall of an artery has three *tunics*. The innermost, the *intima*, is endothelium on a thin layer of connective tissue.', 'lumen'],
      ['Al suo limite c\'è una linea ondulata e lucida: la *lamina elastica interna*.', 'At its edge is a wavy, glossy line: the *internal elastic lamina*.', 'iel'],
      ['Poi la *media*, di muscolo liscio, che regola il calibro.', 'Then the *media*, of smooth muscle, which controls calibre.', 'media'],
      ['Infine l\'*avventizia*, connettivo con piccoli vasi e nervi.', 'Finally the *adventitia*, connective tissue with small vessels and nerves.', 'advent']]),
    S('va_arteriole', [
      ['Le *arteriole* hanno solo uno o due strati di muscolo: sono i rubinetti della circolazione e determinano la pressione arteriosa.', '*Arterioles* have only one or two layers of muscle: they are the taps of the circulation and set blood pressure.', 'iel'],
      ['Nell\'aterosclerosi l\'intima si ispessisce di grassi e cellule: il lume si restringe. Nelle vene, invece, la parete è sottile e la media scarsa: per questo il sangue ristagna se le gambe non si muovono.', 'In atherosclerosis the intima thickens with fat and cells: the lumen narrows. Veins instead have thin walls and little media: that is why blood pools if the legs do not move.', 'lumen']])
  ], [
    M(['Quale tonaca dell\'arteria contiene l\'endotelio?', 'Which arterial tunic contains the endothelium?'], [['L\'intima', 'The intima'], ['La media', 'The media'], ['L\'avventizia', 'The adventitia'], ['La lamina elastica esterna', 'The external elastic lamina']], ['L\'endotelio riveste il lume: tonaca intima.', 'Endothelium lines the lumen: tunica intima.']),
    M(['Che cos\'è la lamina elastica interna?', 'What is the internal elastic lamina?'], [['Una lamina ondulata di elastina tra intima e media', 'A wavy elastin sheet between intima and media'], ['Lo strato di muscolo liscio più esterno', 'The outermost smooth muscle layer'], ['Il connettivo che porta i vasa vasorum', 'The connective tissue carrying vasa vasorum'], ['L\'endotelio delle vene di grosso calibro', 'The endothelium of large veins']], ['Appare come una linea lucida e ondulata.', 'It appears as a glossy wavy line.']),
    M(['Quali vasi determinano soprattutto la resistenza e la pressione arteriosa?', 'Which vessels mainly set resistance and blood pressure?'], [['Le arteriole', 'The arterioles'], ['I capillari', 'The capillaries'], ['Le venule', 'The venules'], ['Le grandi vene', 'The large veins']], ['La loro media muscolare regola il flusso a valle.', 'Their muscular media regulates downstream flow.']),
    T(['Nell\'aterosclerosi si ispessisce soprattutto la tonaca intima.', 'In atherosclerosis it is mainly the intima that thickens.'], true, ['La placca si forma nell\'intima e restringe il lume.', 'The plaque forms in the intima and narrows the lumen.'])
  ]),
  P(['Trachea e bronchioli', 'Trachea and bronchioles'], [
    S('tr_trachea2', [
      ['La parete della trachea ha, dall\'interno: l\'epitelio respiratorio, una sottomucosa con ghiandole, e un anello di cartilagine ialina.', 'From inside, the tracheal wall has: respiratory epithelium, a submucosa with glands, and a ring of hyaline cartilage.', 'epi'],
      ['Le *ghiandole* producono muco e siero che umidificano l\'aria.', 'The *glands* make mucus and serous fluid that humidify the air.', 'glands'],
      ['La *cartilagine* a C tiene aperta la trachea; dietro, dove manca, c\'è l\'esofago.', 'The C-shaped *cartilage* holds the trachea open; at the back, where it is missing, lies the oesophagus.', 'cart']]),
    S('tr_trachea', [
      ['A forte ingrandimento vedete le *ciglia* e le cellule caliciformi, appoggiate su una membrana basale spessa.', 'At high power you see the *cilia* and goblet cells, resting on a thick basement membrane.', 'cilia'],
      ['Con la tracheostomia l\'aria non passa più da naso e trachea alta: va umidificata, o il muco si secca e le ciglia smettono di funzionare.', 'With a tracheostomy air no longer passes through the nose and upper trachea: it must be humidified, or mucus dries and the cilia stop working.', 'goblet']]),
    S('lu_bronchiole', [
      ['Scendendo, i *bronchioli* perdono la cartilagine e le ghiandole. La parete è fatta soprattutto di muscolo liscio.', 'Further down, the *bronchioles* lose cartilage and glands. Their wall is mostly smooth muscle.', 'epi'],
      ['Nell\'asma questo muscolo si contrae e il lume si restringe: è il broncospasmo, che si tratta con i broncodilatatori per via inalatoria.', 'In asthma this muscle contracts and the lumen narrows: this is bronchospasm, treated with inhaled bronchodilators.', 'lumen']])
  ], [
    M(['Che cosa tiene aperta la trachea?', 'What keeps the trachea open?'], [['Gli anelli di cartilagine ialina a C', 'C-shaped hyaline cartilage rings'], ['Il muscolo scheletrico del collo', 'The skeletal muscles of the neck'], ['Le ciglia dell\'epitelio', 'The cilia of the epithelium'], ['La pressione del sangue nei capillari', 'Blood pressure in the capillaries']], ['La cartilagine è aperta dietro, verso l\'esofago.', 'The cartilage is open at the back, towards the oesophagus.']),
    M(['Che cosa perdono i bronchioli rispetto ai bronchi?', 'What do bronchioles lack compared with bronchi?'], [['Cartilagine e ghiandole', 'Cartilage and glands'], ['Epitelio e lume', 'Epithelium and lumen'], ['Muscolo liscio', 'Smooth muscle'], ['Vasi sanguigni', 'Blood vessels']], ['Rimane soprattutto il muscolo liscio, che si contrae nell\'asma.', 'Mainly smooth muscle remains, which contracts in asthma.']),
    M(['Perché l\'aria va umidificata in un paziente con tracheostomia?', 'Why must air be humidified for a tracheostomy patient?'], [['Perché il muco si secca e le ciglia smettono di funzionare', 'Because mucus dries and the cilia stop working'], ['Perché l\'aria secca abbassa la pressione arteriosa', 'Because dry air lowers blood pressure'], ['Perché la cartilagine si scioglie con l\'aria secca', 'Because dry air dissolves the cartilage'], ['Perché altrimenti l\'ossigeno non arriva agli alveoli', 'Because otherwise oxygen cannot reach the alveoli']], ['Naso e vie alte normalmente scaldano e umidificano.', 'The nose and upper airways normally warm and humidify.']),
    T(['Nel broncospasmo si contrae il muscolo liscio dei bronchioli.', 'In bronchospasm the smooth muscle of the bronchioles contracts.'], true, ['I broncodilatatori lo rilassano.', 'Bronchodilators relax it.'])
  ]),
  P(['Gli alveoli', 'The alveoli'], [
    S('lu_lung', [
      ['Il polmone al microscopio sembra un merletto: sono gli *alveoli*, sacchetti d\'aria dalle pareti sottilissime.', 'Under the microscope the lung looks like lace: these are the *alveoli*, air sacs with very thin walls.', 'alv'],
      ['Le pareti tra gli alveoli, i *setti*, contengono una fitta rete di capillari.', 'The walls between alveoli, the *septa*, contain a dense network of capillaries.', 'septum']]),
    S('lu_alv', [
      ['Tra l\'aria e il sangue ci sono meno di *mezzo micron*: un epitelio pavimentoso, una membrana basale e l\'endotelio.', 'Less than *half a micron* separates air and blood: a squamous epithelium, a basement membrane and the endothelium.', 'alv'],
      ['Gli alveoli sono rivestiti da due cellule: i *pneumociti di tipo uno*, piatti, per gli scambi, e quelli di *tipo due*, che producono il surfattante.', 'Alveoli are lined by two cells: flat *type I pneumocytes*, for exchange, and *type II* pneumocytes, which make surfactant.'],
      ['Se nei setti si accumula liquido, come nell\'edema polmonare, la barriera si ispessisce: la saturazione scende e compaiono i rantoli. Seduto, con ossigeno, e si avvisa subito il medico.', 'If fluid collects in the septa, as in pulmonary oedema, the barrier thickens: saturation falls and crackles appear. Sit the patient up, give oxygen, and call the doctor at once.']])
  ], [
    M(['Quali cellule producono il surfattante?', 'Which cells make surfactant?'], [['I pneumociti di tipo II', 'Type II pneumocytes'], ['I pneumociti di tipo I', 'Type I pneumocytes'], ['Le cellule caliciformi', 'Goblet cells'], ['I macrofagi alveolari', 'Alveolar macrophages']], ['Il surfattante riduce la tensione superficiale e impedisce il collasso alveolare.', 'Surfactant lowers surface tension and prevents alveolar collapse.']),
    M(['Che cosa contengono i setti alveolari?', 'What do the alveolar septa contain?'], [['Una fitta rete di capillari', 'A dense network of capillaries'], ['Anelli di cartilagine', 'Rings of cartilage'], ['Ghiandole mucose', 'Mucous glands'], ['Fasci di muscolo scheletrico', 'Bundles of skeletal muscle']], ['Qui avviene lo scambio dei gas.', 'This is where gas exchange happens.']),
    M(['Perché l\'edema polmonare peggiora gli scambi?', 'Why does pulmonary oedema impair gas exchange?'], [['Perché il liquido ispessisce la barriera aria-sangue', 'Because fluid thickens the air–blood barrier'], ['Perché distrugge la cartilagine dei bronchi', 'Because it destroys bronchial cartilage'], ['Perché paralizza il diaframma', 'Because it paralyses the diaphragm'], ['Perché blocca le ciglia della trachea', 'Because it blocks the tracheal cilia']], ['Più spessa la barriera, più lenta la diffusione.', 'The thicker the barrier, the slower the diffusion.']),
    T(['La barriera tra aria e sangue negli alveoli è spessa circa mezzo micron.', 'The air–blood barrier in the alveoli is about half a micron thick.'], true, ['È sottilissima per favorire la diffusione dei gas.', 'It is extremely thin to favour gas diffusion.'])
  ])
]));

LECT.push(L('l10', '🍽️', ['L\'apparato digerente', 'The digestive system'], ['Esofago e stomaco, intestino tenue, fegato e pancreas.', 'Oesophagus and stomach, small intestine, liver and pancreas.'], [
  P(['Esofago e stomaco', 'Oesophagus and stomach'], [
    S('es_eso', [
      ['L\'*esofago* è rivestito da epitelio pavimentoso pluristratificato non cheratinizzato: resiste all\'attrito del cibo.', 'The *oesophagus* is lined by non-keratinised stratified squamous epithelium: it withstands the friction of food.', 'epi'],
      ['Sotto c\'è la lamina propria. Con il reflusso cronico, l\'epitelio in basso può trasformarsi in cilindrico, simile all\'intestino: è l\'esofago di Barrett, che va sorvegliato.', 'Beneath is the lamina propria. With chronic reflux the lower epithelium can turn columnar, like intestine: this is Barrett\'s oesophagus, which needs surveillance.', 'lp']]),
    S('st_fundic', [
      ['Lo *stomaco* cambia tutto: la superficie è piena di fossette, le *foveole*, in cui si aprono le ghiandole gastriche.', 'The *stomach* changes everything: the surface is full of pits, the *foveolae*, into which the gastric glands open.', 'pits'],
      ['Le *ghiandole* sono lunghe e dritte e occupano quasi tutta la mucosa.', 'The *glands* are long and straight and fill almost the whole mucosa.', 'glands'],
      ['Sotto le ghiandole c\'è una sottile lamina di muscolo, la muscolaris mucosae.', 'Beneath the glands lies a thin sheet of muscle, the muscularis mucosae.', 'mm']]),
    S('st_parietal', [
      ['Nelle ghiandole del fondo ci sono le *cellule parietali*, grandi e rosa, che producono acido cloridrico e fattore intrinseco.', 'In the fundic glands are the *parietal cells*, large and pink, which make hydrochloric acid and intrinsic factor.'],
      ['E le *cellule principali*, più scure, che producono pepsinogeno.', 'And the *chief cells*, darker, which make pepsinogen.']]),
    S('st_foveolar', [
      ['La superficie è coperta da *cellule mucose* che secernono un muco denso e bicarbonato: proteggono la parete dal suo stesso acido.', 'The surface is covered by *mucous cells* that secrete thick mucus and bicarbonate: they protect the wall from its own acid.', 'mucus'],
      ['FANS e Helicobacter danneggiano questa barriera: è così che nascono gastrite e ulcera.', 'NSAIDs and Helicobacter damage this barrier: that is how gastritis and ulcers arise.']])
  ], [
    M(['Quale epitelio riveste l\'esofago?', 'Which epithelium lines the oesophagus?'], [['Pavimentoso pluristratificato non cheratinizzato', 'Non-keratinised stratified squamous'], ['Cilindrico semplice con cellule caliciformi', 'Simple columnar with goblet cells'], ['Pseudostratificato ciliato', 'Pseudostratified ciliated'], ['Cubico semplice', 'Simple cuboidal']], ['Resiste all\'attrito del bolo.', 'It withstands the friction of the bolus.']),
    M(['Che cosa producono le cellule parietali dello stomaco?', 'What do the stomach\'s parietal cells produce?'], [['Acido cloridrico e fattore intrinseco', 'Hydrochloric acid and intrinsic factor'], ['Pepsinogeno e lipasi gastrica', 'Pepsinogen and gastric lipase'], ['Muco e bicarbonato', 'Mucus and bicarbonate'], ['Gastrina e somatostatina', 'Gastrin and somatostatin']], ['Il pepsinogeno lo fanno le cellule principali, il muco le mucose.', 'Chief cells make pepsinogen; mucous cells make mucus.']),
    M(['Che cos\'è l\'esofago di Barrett?', 'What is Barrett\'s oesophagus?'], [['Epitelio esofageo trasformato in cilindrico per il reflusso', 'Oesophageal epithelium turned columnar by reflux'], ['Un restringimento dell\'esofago dovuto a cicatrici', 'A narrowing of the oesophagus due to scarring'], ['Una dilatazione delle vene dell\'esofago', 'A dilation of the oesophageal veins'], ['Un\'infezione da funghi della mucosa', 'A fungal infection of the lining']], ['È una metaplasia che aumenta il rischio di tumore: serve sorveglianza.', 'It is a metaplasia that raises cancer risk: surveillance is needed.']),
    T(['Il muco e il bicarbonato proteggono la mucosa gastrica dal suo stesso acido.', 'Mucus and bicarbonate protect the gastric lining from its own acid.'], true, ['FANS e Helicobacter alterano questa barriera.', 'NSAIDs and Helicobacter disrupt this barrier.'])
  ]),
  P(['L\'intestino tenue', 'The small intestine'], [
    S('in_layers', [
      ['La parete intestinale ha gli stessi strati di tutto il tubo digerente: *mucosa*, *sottomucosa*, *muscolare* e sierosa.', 'The intestinal wall has the same layers as the whole gut: *mucosa*, *submucosa*, *muscularis* and serosa.', '*'],
      ['La mucosa assorbe, la sottomucosa porta vasi e nervi, la muscolare fa la peristalsi.', 'The mucosa absorbs, the submucosa carries vessels and nerves, the muscularis performs peristalsis.', 'musc']]),
    S('in_small', [
      ['La mucosa del tenue forma i *villi*, dita alte circa un millimetro.', 'The small intestinal mucosa forms *villi*, fingers about a millimetre tall.', 'villus'],
      ['Alla base dei villi ci sono le *cripte*, dove le cellule si moltiplicano: l\'epitelio intestinale si rinnova ogni 4–5 giorni.', 'At the base of the villi are the *crypts*, where cells multiply: the intestinal epithelium renews every 4–5 days.', 'crypt'],
      ['Proprio perché si divide così in fretta, la mucosa è tra le prime vittime della chemioterapia: mucosite, nausea, diarrea.', 'Precisely because it divides so fast, the lining is one of the first victims of chemotherapy: mucositis, nausea, diarrhoea.']]),
    S('in_small2', [
      ['Pliche, villi e microvilli moltiplicano la superficie fino a circa 30 metri quadrati.', 'Folds, villi and microvilli multiply the surface to about 30 square metres.', 'villus'],
      ['Nella celiachia il glutine scatena un\'infiammazione che *appiattisce i villi*: la biopsia duodenale mostra una mucosa piatta e il paziente non assorbe più bene.', 'In coeliac disease gluten triggers inflammation that *flattens the villi*: a duodenal biopsy shows a flat mucosa and the patient no longer absorbs well.']])
  ], [
    M(['Dove si moltiplicano le cellule dell\'epitelio intestinale?', 'Where do intestinal epithelial cells multiply?'], [['Nelle cripte alla base dei villi', 'In the crypts at the base of the villi'], ['Sulla punta dei villi', 'At the tips of the villi'], ['Nella tonaca muscolare', 'In the muscularis'], ['Nella sierosa', 'In the serosa']], ['Dalle cripte le cellule risalgono il villo e si staccano in cima.', 'From the crypts cells move up the villus and are shed at the tip.']),
    M(['Perché la chemioterapia causa spesso diarrea e mucosite?', 'Why does chemotherapy often cause diarrhoea and mucositis?'], [['Perché colpisce le cellule che si dividono in fretta', 'Because it hits rapidly dividing cells'], ['Perché scioglie il muco dell\'intestino', 'Because it dissolves intestinal mucus'], ['Perché paralizza la muscolare', 'Because it paralyses the muscularis'], ['Perché blocca la produzione di bile', 'Because it blocks bile production']], ['L\'epitelio intestinale si rinnova in pochi giorni.', 'The intestinal epithelium renews in a few days.']),
    M(['Che cosa mostra la biopsia duodenale nella celiachia?', 'What does a duodenal biopsy show in coeliac disease?'], [['Villi appiattiti e infiammazione', 'Flattened villi and inflammation'], ['Villi più alti del normale', 'Villi taller than normal'], ['Epitelio cheratinizzato', 'Keratinised epithelium'], ['Assenza di cripte e ghiandole', 'Absence of crypts and glands']], ['Atrofia dei villi: assorbimento ridotto.', 'Villous atrophy: reduced absorption.']),
    T(['La sottomucosa contiene vasi e nervi.', 'The submucosa contains vessels and nerves.'], true, ['Connettivo con vasi, linfatici e plesso nervoso.', 'Connective tissue with vessels, lymphatics and a nerve plexus.'])
  ]),
  P(['Fegato e pancreas', 'Liver and pancreas'], [
    S('li_liver', [
      ['Il fegato è organizzato in *lobuli*: cordoni di epatociti disposti a raggiera intorno a una *vena centrale*.', 'The liver is organised in *lobules*: cords of hepatocytes radiating around a *central vein*.', 'cv'],
      ['Tra i cordoni scorrono i sinusoidi, capillari larghi dove il sangue della vena porta e dell\'arteria epatica si mescola e va verso la vena centrale.', 'Between the cords run the sinusoids, wide capillaries where blood from the portal vein and hepatic artery mixes and flows towards the central vein.', 'hepat']]),
    S('li_liver2', [
      ['Gli *epatociti* sono cellule grandi, poligonali, con tanto citoplasma: fanno centinaia di lavori, dalle proteine del plasma alla bile.', '*Hepatocytes* are large polygonal cells with plenty of cytoplasm: they do hundreds of jobs, from plasma proteins to bile.', 'hepat'],
      ['Nella cirrosi il connettivo cresce e circonda noduli di epatociti: la struttura si perde. È quello che la tricromica mostra in blu.', 'In cirrhosis connective tissue grows and surrounds nodules of hepatocytes: the architecture is lost. This is what trichrome shows in blue.', 'ct']]),
    S('pa_islet2', [
      ['Il pancreas è due ghiandole in una. La maggior parte sono *acini* esocrini, che producono enzimi digestivi.', 'The pancreas is two glands in one. Most of it is exocrine *acini*, which make digestive enzymes.', 'acini'],
      ['Sparse tra gli acini ci sono le *isole di Langerhans*, più chiare: la parte endocrina, che produce insulina e glucagone.', 'Scattered among the acini are the paler *islets of Langerhans*: the endocrine part, making insulin and glucagon.', 'islet'],
      ['Nel diabete di tipo uno le cellule beta delle isole vengono distrutte dal sistema immunitario: senza insulina, il paziente ne dipende per tutta la vita.', 'In type 1 diabetes the islet beta cells are destroyed by the immune system: without insulin, the patient depends on it for life.']])
  ], [
    M(['Intorno a quale struttura sono disposti i cordoni di epatociti?', 'Around which structure are the hepatocyte cords arranged?'], [['La vena centrale del lobulo', 'The central vein of the lobule'], ['L\'arteria renale', 'The renal artery'], ['Il dotto pancreatico', 'The pancreatic duct'], ['La vena porta extraepatica', 'The extrahepatic portal vein']], ['Il sangue scorre nei sinusoidi verso la vena centrale.', 'Blood flows along the sinusoids to the central vein.']),
    M(['Che cosa producono le isole di Langerhans?', 'What do the islets of Langerhans produce?'], [['Insulina e glucagone', 'Insulin and glucagon'], ['Tripsina e lipasi', 'Trypsin and lipase'], ['Bile e bilirubina', 'Bile and bilirubin'], ['Acido cloridrico e muco', 'Hydrochloric acid and mucus']], ['Sono la parte endocrina; gli acini sono esocrini.', 'They are the endocrine part; acini are exocrine.']),
    M(['Che cosa succede alla struttura del fegato nella cirrosi?', 'What happens to liver architecture in cirrhosis?'], [['Il connettivo circonda noduli di epatociti', 'Connective tissue surrounds nodules of hepatocytes'], ['Gli epatociti diventano cellule adipose', 'Hepatocytes turn into fat cells'], ['I lobuli diventano più grandi e regolari', 'Lobules become larger and more regular'], ['Compare cartilagine tra i lobuli', 'Cartilage appears between lobules']], ['Fibrosi e noduli di rigenerazione.', 'Fibrosis and regenerative nodules.']),
    T(['Nel diabete di tipo 1 le cellule beta delle isole sono distrutte.', 'In type 1 diabetes the islet beta cells are destroyed.'], true, ['Distruzione autoimmune: serve insulina per tutta la vita.', 'Autoimmune destruction: lifelong insulin is needed.'])
  ])
]));

LECT.push(L('l11', '🫘', ['Rene, vescica e ghiandole endocrine', 'Kidney, bladder and endocrine glands'], ['Il corpuscolo renale, tubuli e urotelio, tiroide e isole.', 'The renal corpuscle, tubules and urothelium, thyroid and islets.'], [
  P(['Il corpuscolo renale', 'The renal corpuscle'], [
    S('ki_cortex', [
      ['Nella *corticale* del rene vedete due cose: palline rotonde, i *glomeruli*, e tanti tubuli tagliati in tutte le direzioni.', 'In the kidney *cortex* you see two things: round balls, the *glomeruli*, and many tubules cut in every direction.', 'glom'],
      ['Ogni rene ha circa un milione di nefroni, ognuno con il suo glomerulo.', 'Each kidney has about a million nephrons, each with its own glomerulus.', 'tubule']]),
    S('ki_corpuscle', [
      ['Il *glomerulo* è un gomitolo di capillari. Qui il sangue viene filtrato: passano acqua e piccole molecole, restano cellule e proteine.', 'The *glomerulus* is a tuft of capillaries. Here blood is filtered: water and small molecules pass, cells and proteins stay.', 'glom'],
      ['Intorno c\'è la *capsula di Bowman*, che raccoglie il filtrato. Lo spazio bianco tra glomerulo e capsula è lo spazio urinario.', 'Around it is *Bowman\'s capsule*, which collects the filtrate. The white space between glomerulus and capsule is the urinary space.', 'bowman'],
      ['Se il filtro si danneggia passano proteine nelle urine: urine schiumose ed edemi. Il diabete e l\'ipertensione sono le cause più comuni di danno glomerulare.', 'If the filter is damaged protein passes into the urine: frothy urine and oedema. Diabetes and hypertension are the commonest causes of glomerular damage.', 'tubule']])
  ], [
    M(['Che cos\'è il glomerulo?', 'What is the glomerulus?'], [['Un gomitolo di capillari che filtra il sangue', 'A tuft of capillaries that filters blood'], ['Un tubulo che riassorbe il glucosio', 'A tubule that reabsorbs glucose'], ['Una ghiandola che produce renina', 'A gland that produces renin'], ['Un dotto che porta l\'urina alla pelvi', 'A duct that carries urine to the pelvis']], ['Con la capsula di Bowman forma il corpuscolo renale.', 'With Bowman\'s capsule it forms the renal corpuscle.']),
    M(['Dove si trovano i glomeruli?', 'Where are the glomeruli?'], [['Nella corticale del rene', 'In the renal cortex'], ['Nella midollare del rene', 'In the renal medulla'], ['Nella pelvi renale', 'In the renal pelvis'], ['Nella parete dell\'uretere', 'In the wall of the ureter']], ['La midollare contiene anse e dotti collettori.', 'The medulla contains loops and collecting ducts.']),
    M(['Che cosa indica la presenza di molte proteine nelle urine?', 'What does a lot of protein in the urine indicate?'], [['Un danno del filtro glomerulare', 'Damage to the glomerular filter'], ['Un\'eccessiva assunzione di acqua', 'Excessive water intake'], ['Un calcolo nella vescica', 'A stone in the bladder'], ['Un funzionamento normale del rene', 'Normal kidney function']], ['Normalmente le proteine non passano il filtro.', 'Normally proteins do not cross the filter.']),
    T(['La capsula di Bowman raccoglie il filtrato glomerulare.', 'Bowman\'s capsule collects the glomerular filtrate.'], true, ['Il filtrato passa poi nel tubulo prossimale.', 'The filtrate then passes into the proximal tubule.'])
  ]),
  P(['Tubuli e urotelio', 'Tubules and urothelium'], [
    S('ki_medulla', [
      ['Nella *midollare* ci sono solo tubuli: anse di Henle e dotti collettori, paralleli, che concentrano l\'urina.', 'The *medulla* contains only tubules: loops of Henle and collecting ducts, parallel, which concentrate the urine.', 'tubule'],
      ['I tubuli sono molto sensibili alla mancanza di ossigeno e ai farmaci tossici: in un paziente disidratato o dopo un mezzo di contrasto la diuresi può crollare. Per questo si misurano entrate e uscite.', 'Tubules are very sensitive to lack of oxygen and to toxic drugs: in a dehydrated patient or after contrast medium urine output can collapse. That is why intake and output are measured.']]),
    S('ep_cub', [
      ['Il *tubulo prossimale* ha cellule cubiche con orletto a spazzola: riassorbe gran parte di acqua, sodio, glucosio e aminoacidi filtrati.', 'The *proximal tubule* has cuboidal cells with a brush border: it reabsorbs most of the filtered water, sodium, glucose and amino acids.', 'cell']]),
    S('bl_bladder', [
      ['Dal rene l\'urina scende nella vescica, rivestita da *urotelio*: cellule a ombrello che si distendono quando si riempie.', 'From the kidney urine descends to the bladder, lined by *urothelium*: umbrella cells that stretch as it fills.', 'umbrella'],
      ['Sotto c\'è una lamina propria con vasi, poi la tonaca muscolare, il detrusore.', 'Beneath is a lamina propria with vessels, then the muscle layer, the detrusor.', 'lp'],
      ['Sangue nelle urine senza dolore in un fumatore va sempre indagato: il fumo è il primo fattore di rischio per il tumore dell\'urotelio.', 'Painless blood in the urine of a smoker must always be investigated: smoking is the main risk factor for urothelial cancer.']])
  ], [
    M(['Che cosa contiene la midollare del rene?', 'What does the renal medulla contain?'], [['Anse di Henle e dotti collettori', 'Loops of Henle and collecting ducts'], ['Glomeruli e capsule di Bowman', 'Glomeruli and Bowman\'s capsules'], ['Isole di Langerhans', 'Islets of Langerhans'], ['Follicoli tiroidei', 'Thyroid follicles']], ['Servono a concentrare l\'urina.', 'They concentrate the urine.']),
    M(['Quale tratto del nefrone riassorbe la maggior parte del filtrato?', 'Which part of the nephron reabsorbs most of the filtrate?'], [['Il tubulo prossimale', 'The proximal tubule'], ['Il glomerulo', 'The glomerulus'], ['Il dotto collettore', 'The collecting duct'], ['La pelvi renale', 'The renal pelvis']], ['Cellule cubiche con orletto a spazzola e molti mitocondri.', 'Cuboidal cells with a brush border and many mitochondria.']),
    M(['Qual è il principale fattore di rischio per il tumore dell\'urotelio?', 'What is the main risk factor for urothelial cancer?'], [['Il fumo di sigaretta', 'Cigarette smoking'], ['Bere troppa acqua', 'Drinking too much water'], ['Il catetere intermittente', 'Intermittent catheterisation'], ['La dieta vegetariana', 'A vegetarian diet']], ['Ematuria indolore in un fumatore: sempre da indagare.', 'Painless haematuria in a smoker: always investigate.']),
    T(['I tubuli renali sono sensibili alla mancanza di ossigeno.', 'Kidney tubules are sensitive to lack of oxygen.'], true, ['Ipotensione e disidratazione possono causare danno tubulare acuto.', 'Hypotension and dehydration can cause acute tubular injury.'])
  ]),
  P(['Tiroide e isole pancreatiche', 'Thyroid and pancreatic islets'], [
    S('th_thyroid', [
      ['La tiroide è fatta di *follicoli*: sfere di cellule piene di una sostanza rosa, la *colloide*.', 'The thyroid is made of *follicles*: spheres of cells filled with a pink substance, the *colloid*.', 'colloid'],
      ['La colloide contiene la tireoglobulina, il magazzino da cui si ricavano gli ormoni tiroidei T3 e T4.', 'The colloid contains thyroglobulin, the store from which thyroid hormones T3 and T4 are made.']]),
    S('th_thyroid2', [
      ['Le *cellule follicolari*, o tireociti, sono cubiche: quando la tiroide lavora molto diventano più alte e la colloide si riduce.', 'The *follicular cells*, or thyrocytes, are cuboidal: when the thyroid works hard they get taller and the colloid shrinks.', 'thyro'],
      ['Tra i follicoli ci sono le cellule C, che producono calcitonina. Dopo un intervento alla tiroide si controllano voce, deglutizione e i segni di calcio basso, come formicolii alla bocca e alle dita.', 'Between the follicles are C cells, which make calcitonin. After thyroid surgery check voice, swallowing and signs of low calcium, such as tingling around the mouth and fingers.', 'colloid']]),
    S('pa_islet', [
      ['Torniamo al pancreas a piccolo ingrandimento: lobuli di acini separati da *setti* di connettivo.', 'Back to the pancreas at low power: lobules of acini separated by connective tissue *septa*.', 'septum'],
      ['Le isole sono sparse nei *lobuli*. In tutto pesano pochi grammi, ma da loro dipende la glicemia di tutto il corpo.', 'The islets are scattered in the *lobules*. Together they weigh a few grams, yet the whole body\'s blood glucose depends on them.', 'lobule']])
  ], [
    M(['Che cosa contengono i follicoli tiroidei?', 'What do thyroid follicles contain?'], [['La colloide con la tireoglobulina', 'Colloid with thyroglobulin'], ['Il sangue con le piastrine', 'Blood with platelets'], ['La bile prodotta dal fegato', 'Bile made by the liver'], ['Il muco delle cellule caliciformi', 'Mucus from goblet cells']], ['È il deposito da cui si ricavano T3 e T4.', 'It is the store from which T3 and T4 are made.']),
    M(['Come cambiano le cellule follicolari quando la tiroide è molto attiva?', 'How do follicular cells change when the thyroid is very active?'], [['Diventano più alte e la colloide si riduce', 'They get taller and the colloid shrinks'], ['Diventano piatte e la colloide aumenta', 'They flatten and the colloid increases'], ['Perdono il nucleo come i globuli rossi', 'They lose their nucleus like red cells'], ['Si trasformano in cellule adipose', 'They turn into fat cells']], ['Cellule alte = ghiandola che lavora.', 'Tall cells = a working gland.']),
    M(['Quale segno va cercato dopo un intervento alla tiroide?', 'Which sign should be watched for after thyroid surgery?'], [['Formicolii a bocca e dita da calcio basso', 'Tingling of mouth and fingers from low calcium'], ['Urine schiumose da perdita di proteine', 'Frothy urine from protein loss'], ['Feci chiare da ostruzione biliare', 'Pale stools from biliary obstruction'], ['Ematuria indolore da tumore', 'Painless haematuria from a tumour']], ['Le paratiroidi possono essere danneggiate durante l\'intervento.', 'The parathyroids can be damaged during surgery.']),
    T(['Le cellule C della tiroide producono calcitonina.', 'Thyroid C cells produce calcitonin.'], true, ['Si trovano tra i follicoli.', 'They lie between the follicles.'])
  ])
]));
}

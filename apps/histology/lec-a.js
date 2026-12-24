/* Le lezioni narrate, testi bilingui [italiano, inglese]: si vedono nelle stanze e, in sequenza, nel Corso.
   Le foto, le etichette (PINS/LBL) e i crediti sono in slides.js e data.js.
   Scena:  S('chiave foto', [battute])  oppure  C([punti della lavagna], [battute]).
   Battuta: ['italiano', 'english', 'etichetta']  — etichetta = chiave di PINS da evidenziare e su cui zoomare,
            '*' = tutte le etichette senza zoom, assente = foto intera.
   Domande: M(domanda, [opzioni], spiegazione) con la risposta giusta PRIMA (la pagina mescola);
            T(affermazione, vero/falso, spiegazione). Ogni parte ha poi domande automatiche sulle sue foto. */
'use strict';
const LECT = [];
{
const S = (k, b) => ({ k, b });
const C = (card, b) => ({ card, b });
const M = (q, o, f) => ({ q, o, f });
const T = (q, a, f) => ({ q, a, f });
const P = (t, scenes, qs) => ({ t, scenes, qs });
const L = (id, ic, t, d, parts) => ({ id, ic, t, d, parts });


LECT.push(L('l1', '🔬', ['Leggere un vetrino', 'Reading a slide'], ['Dal tessuto al vetrino, i colori dell\'ematossilina-eosina, i quattro tessuti.', 'From tissue to slide, the colours of H&E, the four tissues.'], [
  P(['Dal tessuto al vetrino', 'From tissue to slide'], [
    C([['Prelievo e fissazione in formalina', 'Sampling and fixation in formalin'], ['Inclusione in paraffina e taglio a 5 µm', 'Paraffin embedding and 5 µm sections'], ['Colorazione e lettura al microscopio', 'Staining and reading under the microscope']], [
      ['Benvenuti. In queste lezioni guardiamo *vetrini veri*, come farebbe un anatomopatologo, ma con gli occhi di un infermiere.', 'Welcome. In these lessons we look at *real slides*, as a pathologist would, but with a nurse\'s eyes.'],
      ['Tutto comincia con un *prelievo*: una biopsia, un pezzo operatorio. Il campione va subito immerso in *formalina*, che blocca la decomposizione delle cellule.', 'It all starts with a *sample*: a biopsy, a surgical specimen. It must go straight into *formalin*, which stops the cells breaking down.'],
      ['Poi il tessuto viene disidratato, incluso in paraffina e tagliato in fette di circa *5 micron*, venti volte più sottili di un capello.', 'Then the tissue is dehydrated, embedded in paraffin and cut into slices about *5 microns* thick, twenty times thinner than a hair.'],
      ['Infine la fetta si colora e si osserva. Ogni passaggio lascia tracce, e impareremo a riconoscerle.', 'Finally the slice is stained and examined. Every step leaves traces, and we will learn to recognise them.']]),
    S('ep_cub2', [
      ['Questa è una fetta di rene. Quello che vedete sono tubuli tagliati di traverso, come tanti anelli.', 'This is a slice of kidney. What you see are tubules cut across, like many rings.'],
      ['Ricordate sempre che il vetrino è *bidimensionale*: un tubo tagliato di traverso sembra un anello, tagliato per il lungo sembra un nastro.', 'Always remember the slide is *two-dimensional*: a tube cut across looks like a ring, cut lengthwise it looks like a ribbon.']]),
    S('adipose', [
      ['Ecco la prima traccia della preparazione. Il tessuto adiposo sembra fatto di *bolle vuote*.', 'Here is the first trace of processing. Adipose tissue looks like *empty bubbles*.', 'adipo'],
      ['Alcol e xilene, usati per preparare il vetrino, *sciolgono i grassi*: resta solo il sottile bordo di citoplasma con il nucleo schiacciato.', 'Alcohol and xylene, used to make the slide, *dissolve the fat*: only the thin rim of cytoplasm with its squashed nucleus remains.', 'nucleus'],
      ['Per l\'infermiere la lezione pratica è una: il campione va in formalina subito, nel contenitore giusto, etichettato. Un pezzo lasciato asciugare non si può più leggere.', 'For the nurse the practical lesson is this: the sample goes into formalin at once, in the right container, labelled. A piece left to dry can no longer be read.']])
  ], [
    M(['A che cosa serve immergere subito la biopsia in formalina?', 'Why is a biopsy put straight into formalin?'], [['A fissare il tessuto e bloccarne la decomposizione', 'To fix the tissue and stop it breaking down'], ['A colorare i nuclei di viola prima del taglio', 'To stain the nuclei purple before cutting'], ['A sciogliere i grassi che coprono le cellule', 'To dissolve the fat that hides the cells'], ['A rendere il campione abbastanza duro da tagliare', 'To make the sample hard enough to cut']], ['La formalina fissa le proteine e blocca l\'autolisi; la durezza per il taglio la dà la paraffina.', 'Formalin fixes proteins and stops autolysis; paraffin provides the hardness for cutting.']),
    M(['Quanto è spessa, circa, una sezione istologica di routine?', 'Roughly how thick is a routine histological section?'], [['5 micron', '5 microns'], ['5 millimetri', '5 millimetres'], ['0,5 millimetri', '0.5 millimetres'], ['50 micron', '50 microns']], ['Circa 5 µm: abbastanza sottile da far passare la luce attraverso uno strato di cellule.', 'About 5 µm: thin enough for light to pass through a single layer of cells.']),
    T(['Gli adipociti sembrano vuoti perché il grasso si scioglie durante la preparazione.', 'Fat cells look empty because the fat dissolves during processing.'], true, ['Alcol e xilene sciolgono i lipidi: è un artefatto, non una malattia.', 'Alcohol and xylene dissolve lipids: it is an artefact, not a disease.']),
    T(['Un tubulo tagliato per il lungo appare come un anello.', 'A tubule cut lengthwise looks like a ring.'], false, ['Di traverso sembra un anello, per il lungo un nastro.', 'Cut across it looks like a ring, lengthwise like a ribbon.'])
  ]),
  P(['I colori del vetrino', 'The colours of the slide'], [
    S('ep_cub', [
      ['La colorazione più usata al mondo è l\'*ematossilina-eosina*.', 'The most used stain in the world is *haematoxylin and eosin*.'],
      ['L\'ematossilina colora di *viola-blu* le strutture acide, soprattutto i *nuclei* con il loro DNA.', 'Haematoxylin stains acidic structures *purple-blue*, above all the *nuclei* with their DNA.', 'cell'],
      ['L\'eosina colora di *rosa* il citoplasma, il collagene e i muscoli. Viola il nucleo, rosa tutto il resto: con questa regola leggete metà dei vetrini.', 'Eosin stains cytoplasm, collagen and muscle *pink*. Purple nucleus, pink everything else: with this rule you can read half of all slides.'],
      ['Gli spazi bianchi sono il *lume* dei tubuli, cioè la cavità dove scorre l\'urina.', 'The white spaces are the *lumen* of the tubules, the cavity where urine flows.', 'lumen']]),
    S('ct_reticular', [
      ['Le *colorazioni speciali* mostrano ciò che l\'ematossilina-eosina non vede. Qui l\'*argento* annerisce le fibre reticolari di un linfonodo.', '*Special stains* show what H&E cannot. Here *silver* blackens the reticular fibres of a lymph node.', 'retic'],
      ['Le fibre reticolari formano una rete sottile che sostiene le cellule libere negli organi linfatici, nel fegato e nel midollo.', 'Reticular fibres form a fine mesh that supports free cells in lymphoid organs, liver and marrow.', 'cells']]),
    S('ct_elastic', [
      ['Con una colorazione per l\'*elastina* le fibre elastiche diventano scure e ondulate.', 'With an *elastin* stain the elastic fibres turn dark and wavy.', 'elastic'],
      ['Esiste anche la *tricromica*, che colora il collagene di blu o di verde: serve a vedere cicatrici e fibrosi, per esempio nel fegato cirrotico.', 'There is also *trichrome*, which stains collagen blue or green: it shows scars and fibrosis, for example in a cirrhotic liver.']])
  ], [
    M(['Nell\'ematossilina-eosina, di che colore appaiono i nuclei?', 'In H&E, what colour are the nuclei?'], [['Viola-blu, per l\'ematossilina', 'Purple-blue, from haematoxylin'], ['Rosa intenso, per l\'eosina', 'Deep pink, from eosin'], ['Neri, per i sali d\'argento', 'Black, from silver salts'], ['Verdi, per la tricromica', 'Green, from trichrome']], ['L\'ematossilina lega gli acidi nucleici: nuclei viola-blu; citoplasma e fibre rosa.', 'Haematoxylin binds nucleic acids: purple-blue nuclei; cytoplasm and fibres pink.']),
    M(['Quale colorazione si usa per vedere le fibre reticolari?', 'Which stain shows reticular fibres?'], [['L\'impregnazione argentica', 'Silver impregnation'], ['L\'ematossilina da sola', 'Haematoxylin alone'], ['L\'eosina da sola', 'Eosin alone'], ['Il May-Grünwald-Giemsa', 'May-Grünwald-Giemsa']], ['L\'argento annerisce le fibre reticolari, invisibili in ematossilina-eosina.', 'Silver blackens reticular fibres, which are invisible in H&E.']),
    M(['A che cosa serve la colorazione tricromica?', 'What is trichrome staining used for?'], [['A mettere in evidenza il collagene e la fibrosi', 'To highlight collagen and fibrosis'], ['A colorare i grassi rimasti nelle cellule', 'To stain the fat left in the cells'], ['A contare i globuli bianchi nel sangue', 'To count the white cells in blood'], ['A distinguere i nuclei dai nucleoli', 'To tell nuclei from nucleoli']], ['Colora il collagene di blu o verde: utile per cicatrici, cirrosi, fibrosi.', 'It stains collagen blue or green: useful for scars, cirrhosis, fibrosis.']),
    T(['Il lume di un tubulo appare bianco perché è uno spazio vuoto.', 'The lumen of a tubule looks white because it is an empty space.'], true, ['Il contenuto liquido non si colora: resta bianco.', 'The liquid content does not stain: it stays white.'])
  ]),
  P(['I quattro tessuti', 'The four tissues'], [
    C([['Epiteliale: riveste e secerne', 'Epithelial: covers and secretes'], ['Connettivo: sostiene e collega', 'Connective: supports and connects'], ['Muscolare: si contrae', 'Muscle: contracts'], ['Nervoso: conduce segnali', 'Nervous: conducts signals']], [
      ['Tutti gli organi del corpo sono costruiti con solo *quattro tessuti*. Imparare a riconoscerli è il primo obiettivo del corso.', 'Every organ in the body is built from just *four tissues*. Recognising them is the first goal of this course.']]),
    S('ep_strat', [
      ['L\'*epitelio* è fatto di cellule strette una all\'altra, con pochissima sostanza tra loro. Riveste superfici e cavità.', '*Epithelium* is made of cells packed tightly together, with very little material between them. It lines surfaces and cavities.', 'surface'],
      ['Poggia sempre su un *connettivo*, da cui riceve nutrimento: l\'epitelio non ha vasi sanguigni.', 'It always rests on *connective tissue*, which feeds it: epithelium has no blood vessels.', 'ct']]),
    S('ct_loose', [
      ['Il *connettivo* è il contrario: poche cellule sparse in tanta matrice, fatta di fibre e sostanza fondamentale.', '*Connective tissue* is the opposite: few scattered cells in plenty of matrix, made of fibres and ground substance.', 'fibro'],
      ['Qui vedete fibre collagene rosa e fibre elastiche sottili.', 'Here you see pink collagen fibres and thin elastic fibres.', 'coll']]),
    S('mu_skel', [
      ['Il tessuto *muscolare* è fatto di cellule allungate, le fibre, piene di proteine contrattili.', '*Muscle* tissue is made of elongated cells, the fibres, packed with contractile proteins.', 'fiber']]),
    S('ne_motor', [
      ['E infine il tessuto *nervoso*: neuroni con un grande corpo cellulare e prolungamenti, circondati dalle cellule della glia.', 'And finally *nervous* tissue: neurons with a large cell body and processes, surrounded by glial cells.', 'soma'],
      ['Da qui in avanti, davanti a ogni vetrino, chiedetevi per prima cosa: quale dei quattro tessuti sto guardando?', 'From now on, in front of every slide, first ask yourself: which of the four tissues am I looking at?']])
  ], [
    M(['Quale tessuto ha cellule strette tra loro e poggia su una membrana basale?', 'Which tissue has tightly packed cells resting on a basement membrane?'], [['Il tessuto epiteliale', 'Epithelial tissue'], ['Il tessuto connettivo', 'Connective tissue'], ['Il tessuto muscolare', 'Muscle tissue'], ['Il tessuto nervoso', 'Nervous tissue']], ['L\'epitelio ha cellule addossate, poca matrice e nessun vaso.', 'Epithelium has packed cells, little matrix and no vessels.']),
    M(['Come riceve nutrimento un epitelio?', 'How is an epithelium nourished?'], [['Per diffusione dal connettivo sottostante', 'By diffusion from the underlying connective tissue'], ['Dai capillari che lo attraversano', 'From capillaries running through it'], ['Dalle fibre elastiche che contiene', 'From the elastic fibres it contains'], ['Dai neuroni che lo innervano', 'From the neurons that supply it']], ['L\'epitelio è avascolare: nutrienti e ossigeno arrivano dal connettivo.', 'Epithelium is avascular: nutrients and oxygen come from connective tissue.']),
    T(['Nel connettivo prevale la matrice sulle cellule.', 'In connective tissue, matrix outweighs cells.'], true, ['Poche cellule sparse in abbondante matrice di fibre e sostanza fondamentale.', 'Few scattered cells in abundant matrix of fibres and ground substance.']),
    T(['Gli organi sono costruiti con dieci tipi fondamentali di tessuto.', 'Organs are built from ten basic tissue types.'], false, ['I tessuti fondamentali sono quattro.', 'There are four basic tissues.'])
  ])
]));

LECT.push(L('l2', '🧱', ['Gli epiteli di rivestimento', 'Covering epithelia'], ['Come si classificano, dove si trovano e perché la forma spiega la funzione.', 'How they are classified, where they are, and why shape explains function.'], [
  P(['Classificare un epitelio', 'Classifying an epithelium'], [
    C([['Numero di strati: semplice o pluristratificato', 'Number of layers: simple or stratified'], ['Forma delle cellule in superficie: pavimentosa, cubica, cilindrica', 'Shape of surface cells: squamous, cuboidal, columnar'], ['Specializzazioni: ciglia, microvilli, cheratina', 'Specialisations: cilia, microvilli, keratin']], [
      ['Per dare un nome a un epitelio bastano due domande: *quanti strati* ha, e che *forma* hanno le cellule più superficiali.', 'To name an epithelium you need just two questions: *how many layers* it has, and what *shape* the surface cells are.'],
      ['Un solo strato si chiama *semplice*, più strati *pluristratificato*. Le forme sono tre: piatta, cioè pavimentosa, cubica e cilindrica.', 'One layer is called *simple*, several *stratified*. There are three shapes: flat, that is squamous, cuboidal and columnar.']]),
    S('ep_squam', [
      ['Questo è un epitelio *pavimentoso semplice* visto dall\'alto: cellule piatte come piastrelle, con i confini disegnati dall\'argento.', 'This is a *simple squamous* epithelium seen from above: cells flat as tiles, their borders outlined by silver.'],
      ['È sottilissimo perché deve far *passare* sostanze: lo troviamo negli alveoli, nei capillari, come endotelio, e nelle sierose, come mesotelio.', 'It is very thin because substances must *cross* it: we find it in the alveoli, in capillaries as endothelium, and in serous membranes as mesothelium.']]),
    S('ep_cub', [
      ['Qui invece le cellule sono alte quanto larghe: è un epitelio *cubico semplice*, nei tubuli del rene.', 'Here the cells are as tall as they are wide: a *simple cuboidal* epithelium, in kidney tubules.', 'cell'],
      ['Le cellule cubiche hanno più citoplasma e più organelli: servono a *secernere e riassorbire*, non solo a far passare.', 'Cuboidal cells have more cytoplasm and organelles: they *secrete and reabsorb*, not just let things through.', 'lumen']])
  ], [
    M(['Quali due criteri bastano per classificare un epitelio di rivestimento?', 'Which two criteria classify a covering epithelium?'], [['Numero di strati e forma delle cellule superficiali', 'Number of layers and shape of the surface cells'], ['Colore del nucleo e spessore della membrana', 'Nucleus colour and membrane thickness'], ['Presenza di vasi e di fibre nervose', 'Presence of vessels and nerve fibres'], ['Organo di provenienza e età del paziente', 'Organ of origin and patient age']], ['Strati (semplice/pluristratificato) e forma superficiale (pavimentosa, cubica, cilindrica).', 'Layers (simple/stratified) and surface shape (squamous, cuboidal, columnar).']),
    M(['Dove si trova un epitelio pavimentoso semplice?', 'Where is simple squamous epithelium found?'], [['Negli alveoli e nell\'endotelio dei capillari', 'In the alveoli and capillary endothelium'], ['Nell\'epidermide del palmo della mano', 'In the epidermis of the palm'], ['Nella mucosa dello stomaco e dell\'intestino', 'In the lining of the stomach and intestine'], ['Nella trachea e nei bronchi principali', 'In the trachea and main bronchi']], ['È fatto per gli scambi: alveoli, endotelio, mesotelio.', 'It is built for exchange: alveoli, endothelium, mesothelium.']),
    T(['Le cellule cubiche dei tubuli renali servono a riassorbire e secernere.', 'The cuboidal cells of kidney tubules reabsorb and secrete.'], true, ['Hanno molti organelli e mitocondri per il trasporto attivo.', 'They have many organelles and mitochondria for active transport.']),
    T(['Un epitelio con un solo strato si chiama pluristratificato.', 'An epithelium with a single layer is called stratified.'], false, ['Un solo strato è semplice; più strati è pluristratificato.', 'One layer is simple; several layers is stratified.'])
  ]),
  P(['Cilindrico e pseudostratificato', 'Columnar and pseudostratified'], [
    S('ep_col2', [
      ['Nell\'intestino le cellule sono alte e strette: epitelio *cilindrico semplice*. I nuclei stanno allineati alla base.', 'In the intestine the cells are tall and narrow: *simple columnar* epithelium. The nuclei line up at the base.', 'nucleus'],
      ['In superficie vedete una banda più chiara: l\'*orletto a spazzola*, migliaia di microvilli che moltiplicano la superficie di assorbimento.', 'On the surface you see a paler band: the *brush border*, thousands of microvilli that multiply the absorptive surface.', 'brush']]),
    S('goblet', [
      ['Tra le cellule cilindriche ci sono le *cellule caliciformi*, a forma di calice, piene di muco che appare chiaro.', 'Among the columnar cells are *goblet cells*, cup-shaped and full of mucus that looks pale.', 'mucus'],
      ['Il muco lubrifica e protegge la mucosa. Quando c\'è un\'infiammazione cronica le caliciformi aumentano.', 'Mucus lubricates and protects the lining. With chronic inflammation goblet cells increase.', 'nucleus']]),
    S('ep_pseudo2', [
      ['Nella trachea i nuclei stanno ad altezze diverse e sembra che ci siano più strati: in realtà tutte le cellule toccano la membrana basale. È l\'epitelio *pseudostratificato*.', 'In the trachea the nuclei sit at different heights and there seem to be several layers: in fact every cell touches the basement membrane. This is *pseudostratified* epithelium.'],
      ['In superficie ci sono le *ciglia*, che battono e spingono il muco verso la gola: è la scala mobile mucociliare.', 'On the surface are the *cilia*, which beat and push mucus towards the throat: the mucociliary escalator.', 'cilia'],
      ['Il fumo paralizza le ciglia: il muco ristagna e compare la tosse del fumatore. Per questo, dopo un intervento, far tossire e mobilizzare il paziente previene le polmoniti.', 'Smoking paralyses the cilia: mucus stagnates and smoker\'s cough appears. That is why after surgery helping the patient cough and move prevents pneumonia.', 'goblet']])
  ], [
    M(['Che cos\'è l\'orletto a spazzola dell\'intestino?', 'What is the brush border of the intestine?'], [['Un insieme di microvilli che aumenta l\'assorbimento', 'A mass of microvilli that increases absorption'], ['Una fila di ciglia che spinge il cibo in avanti', 'A row of cilia that pushes food forward'], ['Uno strato di cheratina che protegge la mucosa', 'A layer of keratin that protects the lining'], ['Un gruppo di ghiandole che secernono enzimi', 'A group of glands that secrete enzymes']], ['I microvilli non si muovono: aumentano la superficie di assorbimento.', 'Microvilli do not move: they increase the absorptive surface.']),
    M(['Perché l\'epitelio della trachea si chiama pseudostratificato?', 'Why is the tracheal epithelium called pseudostratified?'], [['Tutte le cellule toccano la membrana basale, anche se i nuclei sono sfalsati', 'All cells touch the basement membrane, though nuclei are staggered'], ['Ha davvero tre strati di cellule sovrapposte', 'It really has three layers of stacked cells'], ['Le sue cellule superficiali sono piatte e cheratinizzate', 'Its surface cells are flat and keratinised'], ['È fatto di un solo tipo di cellula senza ciglia', 'It is made of a single cell type with no cilia']], ['Sembra stratificato, ma è un solo strato con nuclei a diverse altezze.', 'It looks stratified, but it is one layer with nuclei at different heights.']),
    M(['Che cosa producono le cellule caliciformi?', 'What do goblet cells produce?'], [['Muco', 'Mucus'], ['Cheratina', 'Keratin'], ['Collagene', 'Collagen'], ['Surfattante', 'Surfactant']], ['Producono muco che lubrifica e intrappola le particelle.', 'They make mucus, which lubricates and traps particles.']),
    T(['Il fumo di sigaretta danneggia la clearance mucociliare.', 'Cigarette smoke impairs mucociliary clearance.'], true, ['Paralizza e distrugge le ciglia: il muco ristagna.', 'It paralyses and destroys the cilia: mucus stagnates.'])
  ]),
  P(['Epiteli pluristratificati', 'Stratified epithelia'], [
    S('ep_strat', [
      ['Dove c\'è attrito servono più strati. Questo è un epitelio *pavimentoso pluristratificato non cheratinizzato*, come in bocca, esofago e vagina.', 'Where there is friction you need several layers. This is *non-keratinised stratified squamous* epithelium, as in the mouth, oesophagus and vagina.'],
      ['Le cellule si moltiplicano nello *strato basale*, salgono e si appiattiscono, fino a staccarsi in superficie.', 'Cells divide in the *basal layer*, move up and flatten, until they are shed at the surface.', 'basal'],
      ['In superficie sono appiattite ma hanno ancora il nucleo: senza cheratina, la superficie deve restare umida.', 'At the surface they are flat but still have a nucleus: without keratin the surface must stay moist.', 'surface'],
      ['Il connettivo spinge in alto le *papille*, che aumentano l\'aggancio tra epitelio e connettivo.', 'The connective tissue pushes up *papillae*, which strengthen the grip between epithelium and connective tissue.', 'papilla']]),
    S('ep_trans2', [
      ['Nella vescica troviamo un epitelio speciale, l\'*urotelio* o epitelio di transizione.', 'In the bladder we find a special epithelium, the *urothelium* or transitional epithelium.', 'epi'],
      ['Le cellule superficiali, grandi e rotonde, si chiamano *cellule a ombrello*: quando la vescica si riempie si stirano e si appiattiscono, e lo strato diventa più sottile.', 'The large, rounded surface cells are called *umbrella cells*: when the bladder fills they stretch and flatten, and the layer gets thinner.', 'umbrella'],
      ['L\'urotelio fa anche da *barriera* impermeabile contro l\'urina. Un catetere vescicale lo irrita: anche per questo va tolto appena non serve più.', 'The urothelium is also a waterproof *barrier* against urine. A urinary catheter irritates it: one more reason to remove it as soon as it is not needed.']])
  ], [
    M(['Dove si trova l\'epitelio pavimentoso pluristratificato non cheratinizzato?', 'Where is non-keratinised stratified squamous epithelium found?'], [['In bocca, esofago e vagina', 'In the mouth, oesophagus and vagina'], ['Negli alveoli e nei capillari', 'In the alveoli and capillaries'], ['Nell\'intestino tenue e nel colon', 'In the small intestine and colon'], ['Nei tubuli renali e nei dotti', 'In kidney tubules and ducts']], ['Rivestimenti umidi soggetti ad attrito.', 'Moist linings subject to friction.']),
    M(['In quale strato si dividono le cellule di un epitelio pluristratificato?', 'In which layer do the cells of a stratified epithelium divide?'], [['Nello strato basale', 'In the basal layer'], ['Nello strato superficiale', 'In the surface layer'], ['Nel connettivo sottostante', 'In the underlying connective tissue'], ['In tutti gli strati allo stesso modo', 'Equally in every layer']], ['Le cellule staminali stanno nello strato basale e salgono maturando.', 'Stem cells sit in the basal layer and rise as they mature.']),
    M(['Che cosa caratterizza le cellule a ombrello dell\'urotelio?', 'What characterises the umbrella cells of the urothelium?'], [['Si appiattiscono quando la vescica si riempie', 'They flatten when the bladder fills'], ['Hanno ciglia che spingono l\'urina all\'esterno', 'They have cilia that push urine out'], ['Producono muco per lubrificare l\'uretra', 'They produce mucus to lubricate the urethra'], ['Si cheratinizzano come l\'epidermide', 'They keratinise like the epidermis']], ['Si adattano allo stiramento e formano una barriera impermeabile.', 'They adapt to stretching and form a waterproof barrier.']),
    T(['Nell\'epitelio non cheratinizzato le cellule superficiali hanno ancora il nucleo.', 'In non-keratinised epithelium the surface cells still have a nucleus.'], true, ['Nel cheratinizzato, come l\'epidermide, le cellule superficiali sono morte e senza nucleo.', 'In keratinised epithelium, like the epidermis, surface cells are dead and have no nucleus.'])
  ])
]));

LECT.push(L('l3', '🕸️', ['I tessuti connettivi', 'Connective tissues'], ['Cellule, fibre e sostanza fondamentale; lasso, denso e adiposo.', 'Cells, fibres and ground substance; loose, dense and adipose.'], [
  P(['Cellule e fibre', 'Cells and fibres'], [
    C([['Cellule: fibroblasti, macrofagi, mastociti, plasmacellule', 'Cells: fibroblasts, macrophages, mast cells, plasma cells'], ['Fibre: collagene, elastiche, reticolari', 'Fibres: collagen, elastic, reticular'], ['Sostanza fondamentale: gel di acqua e proteoglicani', 'Ground substance: a gel of water and proteoglycans']], [
      ['Il connettivo è fatto di tre componenti: *cellule*, *fibre* e *sostanza fondamentale*. Fibre e sostanza fondamentale insieme formano la matrice.', 'Connective tissue has three components: *cells*, *fibres* and *ground substance*. Fibres and ground substance together form the matrix.'],
      ['La cellula principale è il *fibroblasto*, che produce le fibre. Poi ci sono le cellule di difesa: macrofagi, mastociti, plasmacellule.', 'The main cell is the *fibroblast*, which makes the fibres. Then there are defence cells: macrophages, mast cells, plasma cells.']]),
    S('ct_loose', [
      ['Questo è il *connettivo lasso*, o areolare: fibre disposte in tutte le direzioni, con tanto spazio tra loro.', 'This is *loose* or areolar connective tissue: fibres running in all directions, with plenty of space between them.'],
      ['Le fibre rosa, spesse, sono di *collagene*: resistono alla trazione come corde.', 'The thick pink fibres are *collagen*: they resist pulling like ropes.', 'coll'],
      ['Quelle sottili e scure sono *elastiche*: si allungano e tornano indietro.', 'The thin dark ones are *elastic*: they stretch and spring back.', 'elastic'],
      ['I nuclei allungati sono dei fibroblasti. Il connettivo lasso sta sotto tutti gli epiteli e intorno ai vasi.', 'The elongated nuclei belong to fibroblasts. Loose connective tissue lies beneath every epithelium and around vessels.', 'fibro']]),
    S('ct_loose2', [
      ['La sostanza fondamentale trattiene acqua. Quando dai capillari esce più liquido di quello che rientra, si accumula proprio qui: è l\'*edema*.', 'Ground substance holds water. When more fluid leaves the capillaries than returns, it collects right here: this is *oedema*.'],
      ['Premendo con un dito sulla caviglia gonfia spostate quest\'acqua e resta la fovea: il segno della fossetta.', 'Pressing a finger on a swollen ankle pushes this water aside and leaves a pit: pitting oedema.']])
  ], [
    M(['Quale cellula produce le fibre del connettivo?', 'Which cell makes connective tissue fibres?'], [['Il fibroblasto', 'The fibroblast'], ['Il macrofago', 'The macrophage'], ['Il mastocita', 'The mast cell'], ['La plasmacellula', 'The plasma cell']], ['Il fibroblasto sintetizza collagene, elastina e sostanza fondamentale.', 'The fibroblast synthesises collagen, elastin and ground substance.']),
    M(['Quale proprietà hanno le fibre collagene?', 'What property do collagen fibres have?'], [['Resistono alla trazione come corde', 'They resist pulling like ropes'], ['Si allungano e ritornano come elastici', 'They stretch and recoil like rubber bands'], ['Formano una rete sottile intorno alle cellule', 'They form a fine mesh around cells'], ['Conducono gli impulsi tra le cellule', 'They conduct impulses between cells']], ['Collagene = resistenza alla trazione; elastina = ritorno elastico.', 'Collagen = tensile strength; elastin = recoil.']),
    M(['In quale componente del connettivo si accumula il liquido dell\'edema?', 'In which connective tissue component does oedema fluid collect?'], [['Nella sostanza fondamentale dell\'interstizio', 'In the ground substance of the interstitium'], ['Dentro le fibre collagene', 'Inside the collagen fibres'], ['Nel nucleo dei fibroblasti', 'In the nuclei of fibroblasts'], ['Nella membrana basale degli epiteli', 'In the basement membrane of epithelia']], ['L\'edema è liquido in eccesso nello spazio interstiziale.', 'Oedema is excess fluid in the interstitial space.']),
    T(['Il connettivo lasso si trova sotto gli epiteli e intorno ai vasi.', 'Loose connective tissue lies beneath epithelia and around vessels.'], true, ['Fa da letto di sostegno e da via di passaggio per vasi e cellule di difesa.', 'It is a supporting bed and a route for vessels and defence cells.'])
  ]),
  P(['Connettivi densi e speciali', 'Dense and special connective tissues'], [
    S('ct_dense_irr', [
      ['Nel *connettivo denso irregolare* le fibre collagene sono tantissime e intrecciate in tutte le direzioni.', 'In *dense irregular* connective tissue collagen fibres are abundant and woven in every direction.', 'coll'],
      ['È il tessuto del *derma*: resiste alle trazioni da qualsiasi lato. Per questo la cute è così robusta.', 'It is the tissue of the *dermis*: it resists pulling from any side. That is why skin is so tough.', 'fibro']]),
    S('ct_dense_reg', [
      ['Nel *connettivo denso regolare* le fibre corrono tutte parallele, con file di fibroblasti schiacciati tra loro.', 'In *dense regular* connective tissue the fibres all run parallel, with rows of flattened fibroblasts between them.', 'coll'],
      ['È il tessuto di *tendini e legamenti*: fortissimi in una direzione. Ma hanno pochi vasi, e per questo guariscono lentamente.', 'It is the tissue of *tendons and ligaments*: very strong in one direction. But they have few vessels, so they heal slowly.', 'coll']]),
    S('ct_reticular', [
      ['Il *connettivo reticolare* forma l\'impalcatura di linfonodi, milza e midollo osseo, dove le cellule devono muoversi liberamente.', '*Reticular* connective tissue forms the framework of lymph nodes, spleen and bone marrow, where cells must move freely.', 'retic']])
  ], [
    M(['Dove si trova il connettivo denso regolare?', 'Where is dense regular connective tissue found?'], [['Nei tendini e nei legamenti', 'In tendons and ligaments'], ['Nel derma della cute', 'In the dermis of the skin'], ['Nel midollo osseo e nei linfonodi', 'In bone marrow and lymph nodes'], ['Sotto l\'epitelio dell\'intestino', 'Beneath the intestinal epithelium']], ['Fibre parallele: resistenza in una direzione, come nei tendini.', 'Parallel fibres: strength in one direction, as in tendons.']),
    M(['Perché tendini e legamenti guariscono lentamente?', 'Why do tendons and ligaments heal slowly?'], [['Perché hanno pochi vasi sanguigni', 'Because they have few blood vessels'], ['Perché non contengono fibroblasti', 'Because they contain no fibroblasts'], ['Perché le loro fibre sono elastiche', 'Because their fibres are elastic'], ['Perché sono rivestiti di epitelio', 'Because they are lined by epithelium']], ['Il poco apporto di sangue rallenta la riparazione.', 'The poor blood supply slows repair.']),
    M(['Quale connettivo ha le fibre intrecciate in tutte le direzioni?', 'Which connective tissue has fibres woven in all directions?'], [['Il denso irregolare del derma', 'Dense irregular, in the dermis'], ['Il denso regolare dei tendini', 'Dense regular, in tendons'], ['Il reticolare dei linfonodi', 'Reticular, in lymph nodes'], ['L\'adiposo del sottocute', 'Adipose, in the subcutis']], ['Resiste alle trazioni da ogni lato.', 'It resists pulling from every side.']),
    T(['Il connettivo reticolare sostiene le cellule di linfonodi, milza e midollo.', 'Reticular connective tissue supports cells of lymph nodes, spleen and marrow.'], true, ['Una rete sottile di fibre reticolari, visibile con l\'argento.', 'A fine mesh of reticular fibres, seen with silver.'])
  ]),
  P(['Il tessuto adiposo', 'Adipose tissue'], [
    S('adipose', [
      ['Il *tessuto adiposo* è un connettivo specializzato: le sue cellule, gli adipociti, sono quasi interamente occupate da una goccia di grasso.', '*Adipose tissue* is a specialised connective tissue: its cells, the adipocytes, are almost entirely filled by one fat droplet.', 'adipo'],
      ['Il nucleo è spinto contro la membrana, come un anello con castone.', 'The nucleus is pushed against the membrane, like a signet ring.', 'nucleus'],
      ['Tra gli adipociti corrono tanti *capillari*: il grasso è un tessuto vivo, molto irrorato.', 'Many *capillaries* run between the adipocytes: fat is a living, well-perfused tissue.', 'cap']]),
    S('adipose2', [
      ['Il grasso fa da riserva di energia, da isolante e da cuscinetto. È anche una ghiandola endocrina: produce ormoni come la leptina.', 'Fat is an energy store, an insulator and a cushion. It is also an endocrine gland: it makes hormones such as leptin.', 'adipo'],
      ['Per l\'infermiere conta dove sta: nel *sottocute* si fanno le iniezioni sottocutanee, per esempio di insulina ed eparina. Nel paziente molto magro il sottocute è sottile e l\'ago rischia di arrivare al muscolo.', 'For the nurse, location matters: *subcutaneous* injections, for example insulin and heparin, go into this layer. In a very thin patient the subcutis is thin and the needle may reach muscle.']])
  ], [
    M(['Come appare un adipocita in un vetrino di routine?', 'How does an adipocyte look on a routine slide?'], [['Una bolla vuota con il nucleo schiacciato al bordo', 'An empty bubble with the nucleus squashed at the edge'], ['Una cellula piena di granuli rosso-arancio', 'A cell full of red-orange granules'], ['Una cellula allungata con molti nuclei', 'A long cell with many nuclei'], ['Una cellula con ciglia sulla superficie', 'A cell with cilia on its surface']], ['Il grasso si scioglie nel processo: resta il contorno con il nucleo periferico.', 'The fat dissolves in processing: only the outline with a peripheral nucleus remains.']),
    M(['Quale ormone produce il tessuto adiposo?', 'Which hormone does adipose tissue make?'], [['La leptina', 'Leptin'], ['L\'insulina', 'Insulin'], ['Il cortisolo', 'Cortisol'], ['L\'eritropoietina', 'Erythropoietin']], ['La leptina segnala al cervello le riserve di grasso.', 'Leptin tells the brain about fat stores.']),
    T(['Le iniezioni di insulina ed eparina si fanno nel tessuto adiposo sottocutaneo.', 'Insulin and heparin injections go into subcutaneous fat.'], true, ['L\'assorbimento dal sottocute è lento e regolare.', 'Absorption from the subcutis is slow and steady.']),
    T(['Il tessuto adiposo ha pochissimi vasi sanguigni.', 'Adipose tissue has very few blood vessels.'], false, ['È riccamente vascolarizzato: ogni adipocita è vicino a un capillare.', 'It is richly vascular: every adipocyte is close to a capillary.'])
  ])
]));

LECT.push(L('l4', '🦴', ['Cartilagine e osso', 'Cartilage and bone'], ['Cartilagine ialina ed elastica, osso compatto e spugnoso, come cresce un osso.', 'Hyaline and elastic cartilage, compact and spongy bone, how a bone grows.'], [
  P(['La cartilagine', 'Cartilage'], [
    S('cart_hyal', [
      ['La *cartilagine ialina* ha una matrice liscia, vetrosa, in cui le cellule, i *condrociti*, stanno chiuse in piccole cavità chiamate lacune.', '*Hyaline cartilage* has a smooth, glassy matrix in which the cells, the *chondrocytes*, sit in small cavities called lacunae.', 'chond'],
      ['Intorno c\'è il *pericondrio*, un connettivo denso che la nutre: la cartilagine non ha vasi.', 'Around it is the *perichondrium*, a dense connective tissue that nourishes it: cartilage has no vessels.', 'peri']]),
    S('cart_hyal2', [
      ['Spesso i condrociti sono a coppie o a gruppetti: sono i *gruppi isogeni*, figli della stessa cellula.', 'Chondrocytes are often in pairs or clusters: these are *isogenous groups*, offspring of a single cell.', 'group'],
      ['La cartilagine ialina riveste le superfici articolari, forma gli anelli della trachea e unisce le coste allo sterno. Senza vasi, quando si consuma, come nell\'artrosi, non si ripara.', 'Hyaline cartilage covers joint surfaces, forms the tracheal rings and joins the ribs to the sternum. Without vessels, once it wears away, as in osteoarthritis, it does not repair.', 'matrix']]),
    S('cart_elast', [
      ['La *cartilagine elastica* ha in più una rete di fibre elastiche: si piega e torna in forma.', '*Elastic cartilage* also has a network of elastic fibres: it bends and springs back.', 'elastic'],
      ['La trovate nel padiglione dell\'orecchio e nell\'epiglottide. Esiste anche la fibrocartilagine, dei dischi intervertebrali e dei menischi.', 'You find it in the outer ear and the epiglottis. There is also fibrocartilage, in intervertebral discs and menisci.', 'lacuna']])
  ], [
    M(['Come si chiamano le cavità in cui stanno i condrociti?', 'What are the cavities holding chondrocytes called?'], [['Lacune', 'Lacunae'], ['Canali di Havers', 'Haversian canals'], ['Alveoli', 'Alveoli'], ['Lamelle', 'Lamellae']], ['Ogni condrocita sta in una lacuna della matrice.', 'Each chondrocyte sits in a lacuna of the matrix.']),
    M(['Perché la cartilagine articolare consumata non si ripara?', 'Why does worn joint cartilage not repair?'], [['Perché non ha vasi sanguigni', 'Because it has no blood vessels'], ['Perché non contiene cellule', 'Because it contains no cells'], ['Perché è fatta solo di calcio', 'Because it is made only of calcium'], ['Perché è coperta da epitelio', 'Because it is covered by epithelium']], ['Avascolare: nutrimento per diffusione, capacità di riparazione minima.', 'Avascular: nourished by diffusion, minimal repair capacity.']),
    M(['Dove si trova la cartilagine elastica?', 'Where is elastic cartilage found?'], [['Nel padiglione auricolare e nell\'epiglottide', 'In the outer ear and the epiglottis'], ['Nelle superfici articolari del ginocchio', 'On the joint surfaces of the knee'], ['Nei dischi intervertebrali', 'In the intervertebral discs'], ['Negli anelli della trachea', 'In the tracheal rings']], ['Fibre elastiche: si piega e torna in forma.', 'Elastic fibres: it bends and springs back.']),
    T(['I gruppi isogeni sono condrociti nati dalla stessa cellula.', 'Isogenous groups are chondrocytes born from the same cell.'], true, ['Restano vicini nella stessa lacuna o in lacune adiacenti.', 'They stay together in the same or adjacent lacunae.'])
  ]),
  P(['L\'osso compatto e spugnoso', 'Compact and spongy bone'], [
    S('bone_ground', [
      ['Questo è *osso compatto* in sezione levigata. L\'unità di base è l\'*osteone*: lamelle concentriche intorno a un canale centrale.', 'This is *compact bone* in a ground section. The basic unit is the *osteon*: concentric lamellae around a central canal.', 'lamellae'],
      ['Il canale centrale si chiama *canale di Havers* e contiene vasi e nervi.', 'The central canal is the *Haversian canal* and contains vessels and nerves.', 'havers'],
      ['I puntini scuri tra le lamelle sono le lacune degli osteociti, collegate da canalicoli sottilissimi.', 'The dark dots between the lamellae are the osteocyte lacunae, linked by tiny canaliculi.']]),
    S('bone_compact', [
      ['Gli osteoni sono collegati tra loro da canali trasversali, i *canali di Volkmann*: l\'osso è un tessuto vivo e molto irrorato.', 'Osteons are linked by cross channels, the *Volkmann canals*: bone is a living, well-perfused tissue.', 'havers'],
      ['Per questo una frattura sanguina molto: una frattura di femore può far perdere più di un litro di sangue.', 'That is why a fracture bleeds a lot: a femoral fracture can lose more than a litre of blood.']]),
    S('bone_spongy', [
      ['L\'*osso spugnoso* è fatto di trabecole sottili, orientate lungo le linee di carico.', '*Spongy bone* is made of thin trabeculae, oriented along lines of stress.', 'trab'],
      ['Tra le trabecole c\'è il *midollo rosso*, che produce le cellule del sangue.', 'Between the trabeculae lies *red marrow*, which makes blood cells.', 'marrow'],
      ['Nell\'osteoporosi le trabecole si assottigliano e si interrompono: vertebre e collo del femore si rompono anche per traumi minimi.', 'In osteoporosis the trabeculae thin and break: vertebrae and femoral neck fracture even after minor trauma.']])
  ], [
    M(['Che cosa contiene il canale di Havers?', 'What does the Haversian canal contain?'], [['Vasi sanguigni e nervi', 'Blood vessels and nerves'], ['Midollo giallo e grasso', 'Yellow marrow and fat'], ['Condrociti e matrice', 'Chondrocytes and matrix'], ['Liquido sinoviale', 'Synovial fluid']], ['È il canale centrale dell\'osteone, con i vasi che nutrono l\'osso.', 'It is the central canal of the osteon, carrying the vessels that feed bone.']),
    M(['Che cos\'è un osteone?', 'What is an osteon?'], [['Lamelle concentriche intorno a un canale centrale', 'Concentric rings around a canal'], ['Una trabecola dell\'osso spugnoso', 'A trabecula of spongy bone'], ['Una cellula che riassorbe l\'osso', 'A cell that resorbs bone'], ['Il rivestimento esterno dell\'osso', 'The outer covering of bone']], ['È l\'unità strutturale dell\'osso compatto.', 'It is the structural unit of compact bone.']),
    M(['Dove si trova il midollo rosso nell\'adulto?', 'Where is red marrow found in adults?'], [['Tra le trabecole dell\'osso spugnoso', 'Between the trabeculae of spongy bone'], ['Dentro i canali di Havers', 'Inside the Haversian canals'], ['Nella cartilagine articolare', 'In the joint cartilage'], ['Nel periostio delle ossa lunghe', 'In the periosteum of long bones']], ['Soprattutto in sterno, vertebre, bacino e coste.', 'Mostly in sternum, vertebrae, pelvis and ribs.']),
    T(['Una frattura di femore può causare una perdita di sangue importante.', 'A femoral fracture can cause significant blood loss.'], true, ['L\'osso è molto vascolarizzato: si può perdere più di un litro.', 'Bone is highly vascular: more than a litre can be lost.'])
  ]),
  P(['Come cresce un osso', 'How a bone grows'], [
    S('ossif', [
      ['Le ossa lunghe crescono in lunghezza grazie alla *cartilagine di accrescimento*, una lamina tra l\'epifisi e la metafisi.', 'Long bones grow in length thanks to the *growth plate*, a cartilage plate between epiphysis and metaphysis.', 'epiph'],
      ['I condrociti si moltiplicano e si dispongono in *colonne*, come pile di monete.', 'Chondrocytes multiply and line up in *columns*, like stacks of coins.', 'columns'],
      ['Poi si ingrandiscono, la matrice si calcifica e le cellule muoiono: è la zona *ipertrofica*.', 'Then they enlarge, the matrix calcifies and the cells die: this is the *hypertrophic* zone.', 'hyper'],
      ['Infine arrivano vasi e osteoblasti, che depongono osso nuovo sullo scheletro di cartilagine calcificata: nasce la *metafisi*.', 'Finally vessels and osteoblasts arrive and lay new bone on the calcified cartilage scaffold: the *metaphysis* forms.', 'metaph'],
      ['Una frattura che attraversa la cartilagine di accrescimento in un bambino può fermare la crescita di quell\'osso: va sempre segnalata e seguita.', 'A fracture through the growth plate in a child can stop that bone growing: it must always be reported and followed up.']]),
    S('marrow2', [
      ['Nel midollo, tra le trabecole, vedete cellule di tutti i tipi. Le grandi con il nucleo lobato sono *megacariociti*, che producono le piastrine.', 'In the marrow, between the trabeculae, you see cells of every kind. The large ones with lobed nuclei are *megakaryocytes*, which make platelets.', 'mega'],
      ['Le piccole con il nucleo scuro e rotondo sono precursori dei globuli rossi, gli *eritroblasti*.', 'The small ones with a dark round nucleus are red cell precursors, the *erythroblasts*.', 'erythro'],
      ['Si preleva il midollo con l\'*aspirato* o la biopsia dalla cresta iliaca: dopo, il paziente resta sdraiato e si controlla il punto di prelievo.', 'Marrow is sampled by *aspiration* or biopsy from the iliac crest: afterwards the patient lies down and the site is checked.']])
  ], [
    M(['Grazie a che cosa un osso lungo cresce in lunghezza?', 'What lets a long bone grow in length?'], [['Alla cartilagine di accrescimento', 'The growth plate'], ['Al periostio che lo riveste', 'The periosteum covering it'], ['Ai canali di Havers', 'The Haversian canals'], ['Al midollo giallo', 'The yellow marrow']], ['La lamina epifisaria produce cartilagine che viene sostituita da osso.', 'The epiphyseal plate makes cartilage that is replaced by bone.']),
    M(['Quale cellula del midollo produce le piastrine?', 'Which marrow cell makes platelets?'], [['Il megacariocita', 'The megakaryocyte'], ['L\'eritroblasto', 'The erythroblast'], ['Il linfocita', 'The lymphocyte'], ['L\'osteoclasta', 'The osteoclast']], ['Le piastrine sono frammenti di citoplasma del megacariocita.', 'Platelets are fragments of megakaryocyte cytoplasm.']),
    M(['Da quale sede si preleva di solito la biopsia osteomidollare?', 'Where is a bone marrow biopsy usually taken?'], [['Dalla cresta iliaca posteriore', 'From the posterior iliac crest'], ['Dalla diafisi del femore', 'From the femoral shaft'], ['Dal calcagno', 'From the heel bone'], ['Dalla clavicola', 'From the clavicle']], ['Cresta iliaca, a volte sterno per il solo aspirato.', 'Iliac crest, sometimes sternum for aspiration only.']),
    T(['Nella zona ipertrofica i condrociti si ingrandiscono e la matrice si calcifica.', 'In the hypertrophic zone chondrocytes enlarge and the matrix calcifies.'], true, ['È la tappa che precede l\'arrivo di vasi e osteoblasti.', 'It is the step before vessels and osteoblasts arrive.'])
  ])
]));

LECT.push(L('l5', '🩸', ['Il sangue al microscopio', 'Blood under the microscope'], ['Lo striscio, globuli rossi e piastrine, i globuli bianchi e cosa dice la formula leucocitaria.', 'The smear, red cells and platelets, white cells and what the differential count tells you.'], [
  P(['Lo striscio, i globuli rossi e le piastrine', 'The smear, red cells and platelets'], [
    S('bl_smear', [
      ['Il sangue non si taglia a fette: si stende una goccia su un vetrino, lo *striscio*, e si colora con May-Grünwald-Giemsa.', 'Blood is not sliced: a drop is spread on a slide, the *smear*, and stained with May-Grünwald-Giemsa.'],
      ['Si guarda a forte ingrandimento con l\'olio a immersione. Quasi tutto quello che vedete sono globuli rossi.', 'It is viewed at high power under oil immersion. Almost everything you see is red cells.']]),
    S('bl_rbc_sem', [
      ['Al microscopio elettronico il *globulo rosso* mostra la sua forma: un disco biconcavo, senza nucleo, di circa 7 micron.', 'Under the electron microscope the *red cell* shows its shape: a biconcave disc, with no nucleus, about 7 microns across.', 'rbc'],
      ['La forma biconcava aumenta la superficie per gli scambi e rende la cellula flessibile: deve piegarsi per passare nei capillari.', 'The biconcave shape increases the surface for exchange and makes the cell flexible: it must fold to pass through capillaries.'],
      ['Accanto vedete una *piastrina*, piccolissima, e un globulo bianco con la superficie irregolare.', 'Next to it you see a tiny *platelet* and a white cell with an irregular surface.', 'plt']]),
    S('bl_plt', [
      ['Nello striscio le piastrine sono frammenti viola senza nucleo, spesso raggruppate.', 'On the smear platelets are purple fragments without a nucleus, often in clumps.', 'plt'],
      ['Sono normali tra 150 e 400 mila per microlitro. Sotto 50 mila il rischio di sanguinare aumenta: si evitano iniezioni intramuscolari e si controllano gengive, urine e feci.', 'Normal is 150 to 400 thousand per microlitre. Below 50 thousand bleeding risk rises: avoid intramuscular injections and check gums, urine and stools.']])
  ], [
    M(['Con quale colorazione si guarda di solito uno striscio di sangue?', 'Which stain is usually used for a blood smear?'], [['May-Grünwald-Giemsa', 'May-Grünwald-Giemsa'], ['Ematossilina-eosina', 'Haematoxylin and eosin'], ['Impregnazione argentica', 'Silver impregnation'], ['Tricromica di Masson', 'Masson\'s trichrome']], ['Le colorazioni di tipo Romanowsky distinguono bene i granuli dei leucociti.', 'Romanowsky-type stains show leukocyte granules clearly.']),
    M(['Perché il globulo rosso ha forma biconcava?', 'Why is the red cell biconcave?'], [['Per avere più superficie ed essere flessibile', 'To have more surface and be flexible'], ['Per contenere un nucleo più grande', 'To hold a larger nucleus'], ['Per attaccarsi alla parete dei vasi', 'To stick to the vessel wall'], ['Per produrre più emoglobina', 'To make more haemoglobin']], ['Più superficie per gli scambi e capacità di deformarsi nei capillari.', 'More surface for exchange and the ability to deform in capillaries.']),
    M(['Qual è il valore normale delle piastrine?', 'What is the normal platelet count?'], [['150–400 mila per microlitro', '150–400 thousand per microlitre'], ['4–10 mila per microlitro', '4–10 thousand per microlitre'], ['4–6 milioni per microlitro', '4–6 million per microlitre'], ['15–40 mila per microlitro', '15–40 thousand per microlitre']], ['4–10 mila sono i globuli bianchi, 4–6 milioni i rossi.', '4–10 thousand is white cells, 4–6 million red cells.']),
    T(['Il globulo rosso maturo non ha nucleo.', 'The mature red cell has no nucleus.'], true, ['Lo perde nel midollo prima di entrare in circolo.', 'It loses it in the marrow before entering the circulation.'])
  ]),
  P(['I granulociti', 'Granulocytes'], [
    S('bl_neut', [
      ['Il *neutrofilo* è il globulo bianco più numeroso, circa il 50–70 per cento. Ha un nucleo diviso in 3–5 lobi e granuli fini, poco colorati.', 'The *neutrophil* is the most numerous white cell, about 50–70 per cent. It has a nucleus split into 3–5 lobes and fine, pale granules.', 'neut'],
      ['È la prima linea contro i *batteri*: esce dai vasi, li fagocita e li uccide. Il pus è fatto soprattutto di neutrofili morti.', 'It is the front line against *bacteria*: it leaves the vessels, engulfs and kills them. Pus is mostly dead neutrophils.']]),
    S('bl_band', [
      ['Questo neutrofilo ha il nucleo a forma di bastoncello: è una forma *giovane*, a banda.', 'This neutrophil has a rod-shaped nucleus: it is a *young*, band form.', 'band'],
      ['Quando ce ne sono molte, il midollo sta rilasciando neutrofili in fretta, come in una grave infezione batterica: si parla di deviazione a sinistra.', 'When there are many, the marrow is releasing neutrophils in a hurry, as in a severe bacterial infection: this is called a left shift.']]),
    S('bl_eos', [
      ['L\'*eosinofilo* ha un nucleo a due lobi e grossi granuli rosso-arancio.', 'The *eosinophil* has a two-lobed nucleus and large red-orange granules.', 'eos'],
      ['Aumenta nelle *allergie*, nell\'asma e nelle infestazioni da parassiti.', 'It rises in *allergy*, asthma and parasitic infestations.']]),
    S('bl_baso', [
      ['Il *basofilo* è il più raro: i suoi granuli blu scuro coprono quasi il nucleo.', 'The *basophil* is the rarest: its dark blue granules almost hide the nucleus.', 'baso'],
      ['I granuli contengono *istamina*, come quelli dei mastociti: partecipa alle reazioni allergiche.', 'The granules contain *histamine*, like those of mast cells: it takes part in allergic reactions.']])
  ], [
    M(['Qual è il globulo bianco più numeroso nel sangue dell\'adulto?', 'Which white cell is most numerous in adult blood?'], [['Il neutrofilo', 'The neutrophil'], ['Il linfocita', 'The lymphocyte'], ['Il monocita', 'The monocyte'], ['L\'eosinofilo', 'The eosinophil']], ['I neutrofili sono il 50–70% dei leucociti.', 'Neutrophils are 50–70% of leukocytes.']),
    M(['Che cosa indica la presenza di molti neutrofili a banda?', 'What do many band neutrophils indicate?'], [['Un rilascio rapido dal midollo, come nelle infezioni gravi', 'Rapid release from marrow, as in severe infection'], ['Una carenza di vitamina B12 e di folati', 'A deficiency of vitamin B12 and folate'], ['Una reazione allergica in corso', 'An ongoing allergic reaction'], ['Un\'infezione virale lieve e passeggera', 'A mild, passing viral infection']], ['È la deviazione a sinistra della formula leucocitaria.', 'It is the left shift of the differential count.']),
    M(['Quale globulo bianco aumenta tipicamente nelle allergie e nelle parassitosi?', 'Which white cell typically rises in allergy and parasitic disease?'], [['L\'eosinofilo', 'The eosinophil'], ['Il neutrofilo', 'The neutrophil'], ['Il monocita', 'The monocyte'], ['Il linfocita B', 'The B lymphocyte']], ['Granuli rosso-arancio, nucleo bilobato.', 'Red-orange granules, two-lobed nucleus.']),
    T(['I granuli del basofilo contengono istamina.', 'Basophil granules contain histamine.'], true, ['Come i mastociti, partecipa alle reazioni allergiche.', 'Like mast cells, it takes part in allergic reactions.'])
  ]),
  P(['Linfociti, monociti e formula', 'Lymphocytes, monocytes and the differential'], [
    S('bl_lymph', [
      ['Il *linfocita* è piccolo, con un nucleo rotondo e scuro che occupa quasi tutta la cellula e un sottile orlo di citoplasma blu.', 'The *lymphocyte* is small, with a round dark nucleus filling almost the whole cell and a thin rim of blue cytoplasm.', 'lymph'],
      ['È la cellula dell\'immunità specifica, B e T, ma al microscopio non si distinguono. Aumenta nelle infezioni *virali*.', 'It is the cell of specific immunity, B and T, but they look the same under the microscope. It rises in *viral* infections.']]),
    S('bl_mono', [
      ['Il *monocita* è il globulo bianco più grande, con un nucleo a fagiolo o a ferro di cavallo e citoplasma grigio-azzurro.', 'The *monocyte* is the largest white cell, with a bean- or horseshoe-shaped nucleus and grey-blue cytoplasm.', 'mono'],
      ['Uscito dal sangue diventa *macrofago* nei tessuti: fagocita e ripulisce.', 'Once out of the blood it becomes a *macrophage* in the tissues: it engulfs and cleans up.']]),
    S('bl_hyperseg', [
      ['Questo neutrofilo ha sei o più lobi: è *ipersegmentato*. È un segno tipico della carenza di vitamina B12 o di folati.', 'This neutrophil has six or more lobes: it is *hypersegmented*. It is a typical sign of vitamin B12 or folate deficiency.', 'pmn'],
      ['Ricapitoliamo la formula: neutrofili 50–70, linfociti 20–40, monociti 2–8, eosinofili 1–4, basofili meno di 1 per cento.', 'Let\'s sum up the differential: neutrophils 50–70, lymphocytes 20–40, monocytes 2–8, eosinophils 1–4, basophils under 1 per cent.'],
      ['Un paziente in chemioterapia con neutrofili sotto 500 è *neutropenico*: la febbre è un\'urgenza e va segnalata subito.', 'A chemotherapy patient with neutrophils below 500 is *neutropenic*: fever is an emergency and must be reported at once.']])
  ], [
    M(['Come si riconosce un linfocita nello striscio?', 'How do you recognise a lymphocyte on a smear?'], [['Piccolo, nucleo rotondo e scuro, poco citoplasma', 'Small, round dark nucleus, little cytoplasm'], ['Grande, nucleo a ferro di cavallo, citoplasma grigio', 'Large, horseshoe nucleus, grey cytoplasm'], ['Nucleo bilobato e granuli rosso-arancio', 'Two-lobed nucleus and red-orange granules'], ['Nucleo con 3–5 lobi e granuli fini', 'Nucleus with 3–5 lobes and fine granules']], ['Il nucleo occupa quasi tutta la cellula.', 'The nucleus fills almost the whole cell.']),
    M(['In che cosa si trasforma il monocita quando entra nei tessuti?', 'What does a monocyte become in the tissues?'], [['In macrofago', 'A macrophage'], ['In plasmacellula', 'A plasma cell'], ['In mastocita', 'A mast cell'], ['In fibroblasto', 'A fibroblast']], ['Il macrofago fagocita detriti e microbi.', 'The macrophage engulfs debris and microbes.']),
    M(['Che cosa suggeriscono i neutrofili ipersegmentati?', 'What do hypersegmented neutrophils suggest?'], [['Carenza di vitamina B12 o di folati', 'Vitamin B12 or folate deficiency'], ['Infezione batterica acuta grave', 'Severe acute bacterial infection'], ['Reazione allergica immediata', 'An immediate allergic reaction'], ['Leucemia linfatica cronica', 'Chronic lymphocytic leukaemia']], ['Sei o più lobi: tipico dell\'anemia megaloblastica.', 'Six or more lobes: typical of megaloblastic anaemia.']),
    T(['Un paziente neutropenico con febbre va segnalato subito.', 'A neutropenic patient with fever must be reported at once.'], true, ['La neutropenia febbrile è un\'urgenza: rischio di sepsi.', 'Febrile neutropenia is an emergency: risk of sepsis.'])
  ])
]));

LECT.push(L('l6', '💪', ['I tessuti muscolari', 'Muscle tissues'], ['Scheletrico, cardiaco e liscio: come riconoscerli e perché si comportano diversamente.', 'Skeletal, cardiac and smooth: how to recognise them and why they behave differently.'], [
  P(['Il muscolo scheletrico', 'Skeletal muscle'], [
    S('mu_skel', [
      ['Il *muscolo scheletrico* è fatto di fibre lunghissime, anche decine di centimetri, con molti nuclei disposti alla periferia.', '*Skeletal muscle* is made of very long fibres, up to tens of centimetres, with many nuclei at the periphery.', 'fiber']]),
    S('mu_skel_str', [
      ['A forte ingrandimento vedete le *striature trasversali*: bande chiare e scure che si alternano.', 'At high power you see the *cross-striations*: alternating light and dark bands.', 'stri'],
      ['Sono i sarcomeri, unità contrattili fatte di actina e miosina allineate. I nuclei stanno schiacciati sotto la membrana.', 'These are sarcomeres, contractile units of aligned actin and myosin. The nuclei lie flattened under the membrane.', 'nucleus']]),
    S('mu_skel_x', [
      ['In sezione trasversale le fibre sono poligonali, raggruppate in *fascicoli* separati da connettivo.', 'In cross-section the fibres are polygonal, grouped into *fascicles* separated by connective tissue.', 'fasc'],
      ['Il connettivo intorno ai fascicoli si chiama *perimisio* e porta vasi e nervi. È volontario: obbedisce ai motoneuroni.', 'The connective tissue around the fascicles is the *perimysium* and carries vessels and nerves. It is voluntary: it obeys motor neurons.', 'peri'],
      ['Quando il muscolo viene schiacciato a lungo, come in una caduta con lunga permanenza a terra, le fibre si rompono e rilasciano *mioglobina*: urine scure e rischio di danno renale.', 'When muscle is crushed for a long time, as after a fall with a long lie on the floor, fibres break and release *myoglobin*: dark urine and risk of kidney damage.']])
  ], [
    M(['Dove stanno i nuclei di una fibra muscolare scheletrica?', 'Where are the nuclei of a skeletal muscle fibre?'], [['Numerosi, alla periferia sotto la membrana', 'Many, at the periphery under the membrane'], ['Uno solo, al centro della cellula', 'A single one, in the centre of the cell'], ['Due, ai poli opposti della fibra', 'Two, at opposite ends of the fibre'], ['Nessuno: la fibra matura non ha nuclei', 'None: the mature fibre has no nuclei']], ['La fibra scheletrica è un sincizio con molti nuclei periferici.', 'The skeletal fibre is a syncytium with many peripheral nuclei.']),
    M(['Che cosa sono le striature trasversali?', 'What are the cross-striations?'], [['L\'allineamento dei sarcomeri di actina e miosina', 'The alignment of actin and myosin sarcomeres'], ['Le pieghe della membrana plasmatica', 'Folds of the plasma membrane'], ['Fibre collagene tra le cellule', 'Collagen fibres between the cells'], ['Capillari che attraversano la fibra', 'Capillaries crossing the fibre']], ['Bande chiare e scure dovute ai filamenti allineati.', 'Light and dark bands due to aligned filaments.']),
    M(['Che cosa rilascia il muscolo schiacciato a lungo?', 'What does muscle release after prolonged crushing?'], [['Mioglobina, che può danneggiare il rene', 'Myoglobin, which can damage the kidney'], ['Insulina, che abbassa la glicemia', 'Insulin, which lowers blood glucose'], ['Bilirubina, che colora la cute', 'Bilirubin, which colours the skin'], ['Istamina, che causa orticaria', 'Histamine, which causes hives']], ['È la rabdomiolisi: urine scure, insufficienza renale.', 'This is rhabdomyolysis: dark urine, kidney failure.']),
    T(['Il perimisio circonda i fascicoli muscolari.', 'The perimysium surrounds muscle fascicles.'], true, ['Endomisio intorno alla fibra, perimisio al fascicolo, epimisio al muscolo.', 'Endomysium around the fibre, perimysium around the fascicle, epimysium around the muscle.'])
  ]),
  P(['Il muscolo cardiaco', 'Cardiac muscle'], [
    S('mu_card', [
      ['Il *muscolo cardiaco* è striato come lo scheletrico, ma le sue cellule sono corte, ramificate e hanno uno o due nuclei *centrali*.', '*Cardiac muscle* is striated like skeletal muscle, but its cells are short, branched and have one or two *central* nuclei.', 'fiber'],
      ['Tra le fibre corrono tanti capillari: il cuore consuma moltissimo ossigeno.', 'Many capillaries run between the fibres: the heart uses a great deal of oxygen.', 'cap']]),
    S('mu_card_disc', [
      ['Le linee scure trasversali sono i *dischi intercalari*, le giunzioni tra una cellula e l\'altra.', 'The dark transverse lines are the *intercalated discs*, the junctions between one cell and the next.'],
      ['Contengono giunzioni comunicanti che fanno passare l\'impulso elettrico da cellula a cellula: il cuore si contrae come un tutt\'uno.', 'They contain gap junctions that pass the electrical impulse from cell to cell: the heart contracts as one.'],
      ['Le cellule cardiache adulte quasi non si dividono: dopo un *infarto* il muscolo morto viene sostituito da una cicatrice di collagene, che non si contrae.', 'Adult heart cells hardly divide: after a *heart attack* dead muscle is replaced by a collagen scar, which does not contract.']])
  ], [
    M(['Quali strutture collegano le cellule del muscolo cardiaco?', 'Which structures connect cardiac muscle cells?'], [['I dischi intercalari', 'Intercalated discs'], ['Le placche motrici', 'Motor end plates'], ['I canali di Havers', 'Haversian canals'], ['Le lamelle concentriche', 'Concentric lamellae']], ['Contengono desmosomi e giunzioni comunicanti.', 'They contain desmosomes and gap junctions.']),
    M(['Dove si trovano i nuclei delle cellule cardiache?', 'Where are the nuclei of cardiac cells?'], [['Al centro, uno o due per cellula', 'In the centre, one or two per cell'], ['Alla periferia, molti per fibra', 'At the periphery, many per fibre'], ['Fuori dalla cellula, nel connettivo', 'Outside the cell, in connective tissue'], ['Non ci sono nuclei visibili', 'There are no visible nuclei']], ['Nucleo centrale: una differenza chiave dallo scheletrico.', 'Central nucleus: a key difference from skeletal muscle.']),
    M(['Che cosa sostituisce il muscolo cardiaco morto dopo un infarto?', 'What replaces dead heart muscle after infarction?'], [['Una cicatrice di collagene', 'A collagen scar'], ['Nuove cellule cardiache', 'New cardiac cells'], ['Muscolo liscio', 'Smooth muscle'], ['Tessuto adiposo bruno', 'Brown adipose tissue']], ['I cardiomiociti adulti non si rigenerano in modo utile.', 'Adult cardiomyocytes do not usefully regenerate.']),
    T(['Il muscolo cardiaco è striato.', 'Cardiac muscle is striated.'], true, ['Ha sarcomeri come lo scheletrico, ma è involontario.', 'It has sarcomeres like skeletal muscle, but it is involuntary.'])
  ]),
  P(['Il muscolo liscio', 'Smooth muscle'], [
    S('mu_smooth', [
      ['Il *muscolo liscio* non ha striature. Le sue cellule sono a forma di fuso, con un solo nucleo centrale allungato.', '*Smooth muscle* has no striations. Its cells are spindle-shaped, with a single long central nucleus.', 'cells'],
      ['Lo trovate nella parete di vasi, intestino, bronchi, vescica e utero.', 'You find it in the walls of vessels, gut, bronchi, bladder and uterus.', 'vessel']]),
    S('mu_smooth_teased', [
      ['Isolate, le fibrocellule lisce sembrano aghi con un nucleo a sigaro.', 'Teased apart, smooth muscle cells look like needles with a cigar-shaped nucleus.', 'cell'],
      ['Si contrae lentamente e a lungo, senza stancarsi, ed è *involontario*: lo comandano il sistema nervoso autonomo e gli ormoni.', 'It contracts slowly and for a long time without tiring, and it is *involuntary*: controlled by the autonomic nervous system and hormones.']]),
    S('va_artery', [
      ['In un\'arteria lo strato di muscolo liscio, la *tonaca media*, è spesso: contraendosi stringe il vaso e alza la pressione.', 'In an artery the smooth muscle layer, the *tunica media*, is thick: by contracting it narrows the vessel and raises blood pressure.', 'media'],
      ['Molti farmaci che usate ogni giorno agiscono su questo muscolo: vasodilatatori, broncodilatatori, ossitocina sull\'utero.', 'Many drugs you give every day act on this muscle: vasodilators, bronchodilators, oxytocin on the uterus.']])
  ], [
    M(['Come si riconosce il muscolo liscio?', 'How is smooth muscle recognised?'], [['Cellule a fuso senza striature, un nucleo centrale', 'Spindle cells without striations, one central nucleus'], ['Fibre lunghe striate con molti nuclei periferici', 'Long striated fibres with many peripheral nuclei'], ['Cellule ramificate con dischi intercalari', 'Branched cells with intercalated discs'], ['Cellule rotonde piene di grasso', 'Round cells full of fat']], ['Fusiformi, mononucleate, non striate.', 'Spindle-shaped, single nucleus, unstriated.']),
    M(['Chi controlla la contrazione del muscolo liscio?', 'What controls smooth muscle contraction?'], [['Il sistema nervoso autonomo e gli ormoni', 'The autonomic nervous system and hormones'], ['La volontà, attraverso i motoneuroni', 'The will, through motor neurons'], ['Solo il pacemaker del nodo del seno', 'Only the sinus node pacemaker'], ['Le fibre collagene del connettivo', 'The collagen fibres of connective tissue']], ['È involontario.', 'It is involuntary.']),
    M(['Quale tonaca di un\'arteria contiene muscolo liscio?', 'Which arterial layer contains smooth muscle?'], [['La tonaca media', 'The tunica media'], ['La tonaca intima', 'The tunica intima'], ['La tonaca avventizia', 'The tunica adventitia'], ['L\'endotelio', 'The endothelium']], ['La media regola il calibro del vaso.', 'The media regulates vessel calibre.']),
    T(['Il muscolo liscio si stanca rapidamente.', 'Smooth muscle tires quickly.'], false, ['Si contrae lentamente e può mantenere il tono a lungo.', 'It contracts slowly and can hold its tone for a long time.'])
  ])
]));
}

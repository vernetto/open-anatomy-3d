/* Le fotografie dell'atlante. P_(chiave, tipo, sezione, titolo, descrizione, puntini [id,x,y], opzioni).
   tipo: photo = fotografia di un preparato vero, micro = micrografia, scan = TC o risonanza, draw = disegno.
   Le coordinate sono frazioni della larghezza e dell'altezza. Ogni puntino e' stato messo e riguardato
   sull'immagine ingrandita; dove esiste, si e' usata la versione numerata dello stesso autore come riscontro.
   ar: aree colorate [id, "x,y x,y ..."] ; lab:1 = scritte dell'autore dentro l'immagine (esclusa dalle prove). */
const PHOTOS=[], PH={};
const P_=(k,type,sec,t,d,pins,o)=>{const p=Object.assign({k,type,sec,t,d,pins},o||{});PHOTOS.push(p);PH[k]=p;return p};
const SECT={whole:['Encefalo intero','Whole brain'],cut:['Sezioni e dissezioni','Sections and dissections'],stem:['Tronco e nervi cranici','Brainstem and cranial nerves'],cbl:['Cervelletto','Cerebellum'],cord:['Midollo spinale','Spinal cord'],men:['Meningi e seni','Meninges and sinuses'],ves:['Vasi','Blood vessels'],his:['Al microscopio','Under the microscope'],scan:['TC e risonanza','CT and MRI'],draw:['Disegni di aiuto','Helper drawings']};

/* ---------- encefalo intero ---------- */
P_('latb','photo','whole',['Emisfero sinistro, visto di lato','Left hemisphere, side view'],
 ['La fronte è a sinistra. Le meningi sono state tolte: si vedono bene giri e solchi. È la foto da cui partire.','The front is on the left. The meninges have been removed, so gyri and sulci are clear. Start from this picture.'],
 [['fpole',.03,.47],['sfg',.14,.285],['mfg',.255,.30],['ifg',.28,.555],['orbg',.18,.70],['precg',.41,.25],['postcg',.50,.28],['sCent',.452,.32],['sLat',.338,.635],['spl',.72,.105],['smg',.665,.36],['ang',.775,.43],['stg',.505,.64],['sSTS',.507,.725],['mtg',.55,.76],['itg',.68,.825],['sPO',.868,.232],['opole',.98,.56],['cbH',.87,.85]],
 {ar:[['frontal','.42,.63 .40,.64 .345,.635 .305,.70 .21,.76 .12,.72 .05,.62 .015,.48 .04,.37 .12,.24 .2,.14 .33,.06 .45,.02 .55,.015 .655,.03 .62,.07 .55,.13 .50,.17 .465,.23 .46,.30 .475,.37 .47,.45 .44,.52 .42,.61'],['parietal','.42,.63 .42,.61 .44,.52 .47,.45 .475,.37 .46,.30 .465,.23 .50,.17 .55,.13 .62,.07 .66,.03 .74,.09 .83,.16 .87,.235 .80,.55 .70,.555 .60,.55 .56,.54 .50,.595'],['temporal','.345,.645 .42,.64 .50,.60 .56,.55 .61,.56 .70,.56 .80,.56 .82,.73 .70,.85 .62,.88 .42,.89 .32,.85 .28,.80 .31,.71'],['occipital','.87,.24 .80,.56 .82,.725 .92,.72 .99,.68 .998,.55 .95,.39']]});
P_('lat','photo','whole',['Encefalo fresco di autopsia, visto di lato','Fresh brain at autopsy, side view'],
 ['La fronte è a sinistra. Qui aracnoide e pia madre sono ancora al loro posto: i vasi corrono nello spazio subaracnoideo, sopra i solchi.','The front is on the left. Arachnoid and pia mater are still in place: the vessels run in the subarachnoid space, over the sulci.'],
 [['frontal',.22,.42],['parietal',.70,.42],['temporal',.62,.73],['occipital',.875,.47],['sLat',.53,.588],['stg',.50,.70],['fpole',.06,.66],['tpole',.40,.75],['cbH',.88,.71],['arach',.375,.72]]);
P_('sup','photo','whole',['Encefalo visto dall\'alto','Brain from above'],
 ['La fronte è in alto. La fessura longitudinale separa i due emisferi; i vasi e i veli biancastri appartengono alle meningi sottili.','The front is at the top. The longitudinal fissure separates the two hemispheres; vessels and whitish veils belong to the thin meninges.'],
 [['fLong',.482,.18],['hemi',.25,.45],['fpole',.43,.075],['opole',.38,.945],['arach',.40,.265]]);
P_('supb','photo','whole',['I due emisferi, dall\'alto e di lato','Both hemispheres, from above and the side'],
 ['La fronte è a sinistra. Si segue il solco centrale da un emisfero all\'altro.','The front is on the left. The central sulcus can be followed on both hemispheres.'],
 [['fpole',.035,.52],['opole',.975,.56],['fLong',.44,.29],['sfg',.32,.44],['mfg',.24,.63],['precg',.495,.48],['postcg',.585,.445],['spl',.675,.57],['stg',.48,.915],['sLat',.55,.885]]);
P_('inf','photo','whole',['Encefalo di autopsia, visto da sotto','Autopsy brain from below'],
 ['La fronte è in alto. I vasi della base sono al loro posto e appaiono bluastri, perché contengono ancora sangue.','The front is at the top. The vessels of the base are in place and look bluish because they still contain blood.'],
 [['fLong',.548,.10],['orbg',.40,.16],['rectus',.53,.185],['olf',.61,.30],['n2',.567,.365],['temporal',.36,.42],['pons',.50,.575],['bas',.55,.55],['vert',.587,.69],['aica',.475,.632],['pica',.63,.795],['n5',.42,.555],['pyr',.53,.675],['olive',.492,.69],['cbH',.30,.71],['cord',.47,.875]]);
P_('infb','photo','whole',['Encefalo visto da sotto, senza vasi','Brain from below, vessels removed'],
 ['La fronte è in alto. Tolti vasi e meningi si riconoscono i giri della base, il tronco encefalico e il cervelletto.','The front is at the top. With vessels and meninges removed you can recognise the basal gyri, brainstem and cerebellum.'],
 [['fLong',.487,.13],['rectus',.455,.10],['orbg',.27,.135],['olf',.425,.22],['chiasm',.52,.365],['paraH',.385,.45],['fusi',.285,.40],['itg',.145,.46],['n2',.537,.33],['mamm',.502,.442],['mid',.565,.462],['pons',.50,.53],['med',.525,.64],['pyr',.485,.625],['cbH',.30,.81]]);
P_('med','photo','whole',['Taglio sulla linea mediana, faccia mediale','Midline cut, medial surface'],
 ['Emisfero sinistro, fronte a destra. Un solo taglio mostra corpo calloso, diencefalo, tronco encefalico, quarto ventricolo e l\'albero della vita del cervelletto.','Left hemisphere, front on the right. A single cut shows corpus callosum, diencephalon, brainstem, fourth ventricle and the arbor vitae of the cerebellum.'],
 [['paracent',.50,.13],['precuneus',.31,.17],['sPO',.268,.345],['cuneus',.15,.36],['sCalc',.17,.46],['lingual',.23,.51],['sfg',.75,.165],['cing',.67,.255],['cc',.58,.365],['ccS',.46,.44],['ccG',.79,.47],['fornix',.59,.425],['septum',.66,.455],['thal',.555,.505],['adhes',.603,.525],['monro',.641,.513],['tectum',.455,.555],['aqu',.475,.57],['mid',.505,.60],['pons',.52,.72],['med',.43,.84],['v4',.385,.705],['arbor',.30,.66],['tons',.33,.86],['verm',.36,.575]]);
P_('medb','photo','whole',['Faccia mediale e inferiore dell\'emisfero','Medial and inferior surface of the hemisphere'],
 ['Il tronco encefalico è stato staccato: così si vede tutto il lobo limbico, che fa un anello attorno al corpo calloso e finisce nell\'uncus.','The brainstem has been removed, so the whole limbic lobe is visible: a ring around the corpus callosum that ends in the uncus.'],
 [['sfg',.67,.10],['paracent',.50,.055],['precuneus',.22,.235],['sPO',.142,.255],['cuneus',.09,.30],['sCalc',.13,.41],['lingual',.115,.53],['fusi',.32,.785],['itg',.31,.88],['paraH',.47,.75],['uncus',.415,.69],['cing',.41,.315],['sCing',.67,.215],['cc',.60,.33],['ccS',.34,.44],['ccG',.745,.465],['ccR',.64,.515],['fornix',.465,.44],['vLa',.62,.42],['monro',.553,.51],['thal',.49,.515],['hypo',.525,.565]],
 {ar:[['limbic','.185,.35 .40,.185 .47,.20 .575,.155 .61,.195 .73,.235 .80,.32 .845,.42 .86,.58 .75,.645 .68,.67 .62,.70 .605,.62 .62,.57 .78,.57 .79,.44 .74,.34 .66,.305 .55,.305 .36,.355 .29,.40 .275,.46 .29,.52 .35,.58 .395,.65 .47,.67 .55,.76 .52,.79 .42,.81 .37,.76 .33,.70 .25,.64 .20,.52']]});
P_('medc','photo','whole',['Il centro dell\'encefalo da vicino','The centre of the brain, close up'],
 ['Fronte a destra. Attorno al terzo ventricolo: talamo sopra, ipotalamo sotto, epifisi dietro. Dal mesencefalo parte l\'acquedotto verso il quarto ventricolo.','Front on the right. Around the third ventricle: thalamus above, hypothalamus below, pineal gland behind. From the midbrain the aqueduct leads to the fourth ventricle.'],
 [['ccR',.80,.555],['ccG',.93,.58],['cc',.76,.235],['ccS',.31,.20],['septum',.70,.36],['fornix',.585,.365],['pineal',.335,.345],['haben',.43,.375],['thal',.52,.42],['adhes',.555,.465],['monro',.63,.465],['acomm',.665,.565],['hypo',.585,.57],['infund',.57,.70],['mamm',.512,.625],['scol',.345,.41],['icol',.28,.42],['aqu',.305,.455],['mid',.385,.545],['tegm',.34,.49],['pons',.27,.71],['med',.07,.78],['smv',.185,.49],['v4',.10,.58],['verm',.09,.42]]);
P_('medv','photo','cbl',['Il verme del cervelletto nel taglio mediano','The cerebellar vermis in the midline cut'],
 ['Fronte a destra. La fessura prima divide lobo anteriore e posteriore; il nodulo è la parte centrale del lobo flocculonodulare.','Front on the right. The primary fissure separates the anterior and posterior lobes; the nodulus is the central part of the flocculonodular lobe.'],
 [['fPrim',.268,.565],['cbAnt',.34,.595],['cbPost',.20,.70],['nodu',.345,.735],['tons',.265,.825],['arbor',.285,.655],['v4',.385,.70],['pons',.52,.72],['med',.35,.86],['cc',.62,.43],['thal',.63,.61]]);
P_('cor','photo','cut',['Sezione frontale (coronale) a livello del talamo','Frontal (coronal) section through the thalamus'],
 ['In basso a sinistra l\'autore mostra il livello del taglio. Si vede in un colpo solo la corteccia, la sostanza bianca, i nuclei della base, il talamo e il tronco.','At bottom left the author shows where the cut was made. One picture shows cortex, white matter, basal nuclei, thalamus and brainstem.'],
 [['cortex',.53,.245],['white',.63,.26],['fLong',.497,.17],['cing',.53,.29],['cc',.50,.355],['vLa',.45,.375],['caud',.585,.375],['fornix',.495,.405],['thal',.545,.46],['v3',.497,.535],['capint',.605,.47],['put',.655,.49],['insula',.685,.43],['sLat',.76,.443],['hippo',.655,.605],['vLt',.705,.605],['paraH',.63,.665],['sn',.555,.605],['rn',.525,.595],['ped',.575,.655],['pons',.50,.745],['med',.50,.86],['stg',.80,.49]]);
P_('disl','photo','cut',['Il ventricolo laterale aperto dal lato mediale','Lateral ventricle opened from the medial side'],
 ['Fornice e setto pellucido sono stati tolti: il nucleo caudato sporge nella parete del ventricolo laterale. Fronte a destra.','Fornix and septum pellucidum have been removed: the caudate nucleus bulges into the wall of the lateral ventricle. Front on the right.'],
 [['caud',.68,.52],['vLa',.80,.48],['vLo',.18,.45],['thal',.40,.61],['adhes',.46,.65],['hypo',.495,.73]]);
P_('disr','photo','cut',['Il ventricolo laterale aperto dal lato laterale','Lateral ventricle opened from the outside'],
 ['Tolta la parte laterale dell\'emisfero destro: il ventricolo gira attorno ai nuclei della base e scende nel lobo temporale, dove sporge l\'ippocampo. Fronte a destra.','The outer part of the right hemisphere has been removed: the ventricle curves around the basal nuclei and descends into the temporal lobe, where the hippocampus bulges. Front on the right.'],
 [['vLa',.755,.44],['vLo',.205,.505],['vLt',.405,.665],['hippo',.51,.685],['capint',.58,.47],['caud',.665,.42],['white',.30,.30],['cortex',.255,.23]]);
P_('insu','photo','cut',['L\'insula e i giri uditivi scoperti','The insula and the auditory gyri uncovered'],
 ['Sono state tolte le parti di lobo frontale e parietale che coprono il solco laterale (gli opercoli). Fronte a sinistra.','The parts of the frontal and parietal lobes that cover the lateral sulcus (the opercula) have been removed. Front on the left.'],
 [['insula',.345,.555],['heschl',.505,.615],['stg',.44,.70],['frontal',.22,.30],['temporal',.55,.84]]);
P_('duraB','photo','men',['La dura madre dopo aver tolto la volta del cranio','Dura mater after removing the skull cap'],
 ['La dura è la membrana più esterna, spessa e lucida. I rami rossi sono dell\'arteria meningea media: se si rompono, il sangue si raccoglie fra osso e dura (ematoma epidurale).','The dura is the outermost membrane, thick and shiny. The red branches belong to the middle meningeal artery: if torn, blood collects between bone and dura (epidural haematoma).'],
 [['dura',.29,.67],['mma',.52,.76]]);

/* ---------- midollo ---------- */
P_('spine','photo','cord',['Midollo, radici e colonna: preparato intero','Cord, roots and spine: whole specimen'],
 ['Preparato di museo, visto da davanti: i corpi delle vertebre sono stati tolti. In alto la dura è intera, più in basso è aperta. Il midollo finisce molto prima della colonna: sotto continuano solo le radici, la cauda equina.','Museum specimen seen from the front, with the vertebral bodies removed. At the top the dura is intact, lower down it is open. The cord ends well before the spine does: below it only roots continue, the cauda equina.'],
 [['dura',.54,.11],['cord',.523,.42],['cauda',.53,.80],['nSp',.75,.139]]);
P_('roots','photo','cord',['Radici spinali da vicino, con i vasi iniettati','Spinal roots close up, with injected vessels'],
 ['Le radici posteriori sono state spostate per mostrare un\'arteria radicolo-midollare. Rosso e blu sono colori iniettati nei vasi.','The posterior roots have been moved aside to show a radiculomedullary artery. Red and blue are dyes injected into the vessels.'],
 [['roP',.76,.31],['cord',.62,.45],['dura',.40,.85]]);
P_('xs','micro','cord',['Il midollo in sezione trasversale','The spinal cord in cross-section'],
 ['Il davanti è in alto. La sostanza grigia forma una H al centro; attorno c\'è la sostanza bianca. L\'autore non indica la specie.','The front is at the top. Grey matter forms an H in the centre; white matter surrounds it. The author does not state the species.'],
 [['hA',.355,.43],['hP',.378,.60],['canal',.495,.475],['fma',.485,.24],['smp',.487,.86],['fA',.43,.28],['fL',.19,.48],['fP',.44,.66],['roA',.22,.115],['roP',.255,.895]]);

/* ---------- meningi ---------- */
P_('pia','photo','men',['Aracnoide e pia madre','Arachnoid and pia mater'],
 ['A sinistra e al centro l\'aracnoide è stata tolta e resta la pia, che segue ogni solco. Altrove l\'aracnoide passa a ponte sopra i solchi. Le scritte sono dell\'autore.','On the left and centre the arachnoid has been removed and only the pia remains, following every sulcus. Elsewhere the arachnoid bridges the sulci. The labels are the author\'s.'],
 [['arach',.68,.24],['pia',.20,.50],['fLong',.45,.55]],{lab:1});
P_('gran','photo','men',['Granulazioni aracnoidee','Arachnoid granulations'],
 ['Le frecce dell\'autore indicano i grappoli biancastri ai lati della fessura longitudinale: da qui parte del liquor passa nel seno sagittale superiore.','The author\'s arrows point to whitish clusters beside the longitudinal fissure: here part of the CSF passes into the superior sagittal sinus.'],
 [['granu',.42,.79],['fLong',.525,.40]],{lab:1});
P_('tent','photo','men',['Il tentorio del cervelletto visto dall\'alto','The tentorium cerebelli from above'],
 ['Nel foro al centro (incisura del tentorio) passa il mesencefalo, tagliato. Se la pressione nel cranio sale, è qui che il lobo temporale può incunearsi. Scritte e frecce sono degli autori.','The midbrain, cut across, passes through the central opening (tentorial notch). If pressure in the skull rises, the temporal lobe can herniate here. Labels and arrows are the authors\'.'],
 [['tent',.30,.42],['mid',.52,.36],['notch',.63,.36],['strS',.499,.608],['falx',.49,.75]],{lab:1});
P_('falx','photo','men',['Falce e tentorio visti di lato','Falx and tentorium from the side'],
 ['La falce scende fra i due emisferi, il tentorio separa il cervello dal cervelletto. Le scritte sono degli autori.','The falx descends between the hemispheres; the tentorium separates cerebrum from cerebellum. The labels are the authors\'.'],
 [['falx',.26,.40],['tent',.42,.655]],{lab:1});

/* ---------- microscopio ---------- */
P_('hcx','micro','his',['Corteccia visiva','Visual cortex'],
 ['Colorazione LFB: la mielina è blu. In alto la corteccia (sostanza grigia, rosa), in basso la sostanza bianca. Lo spazio con i vasi, in alto, è quello subaracnoideo.','LFB stain: myelin is blue. Cortex (grey matter, pink) above, white matter below. The space with vessels at the top is the subarachnoid space.'],
 [['cortex',.45,.55],['white',.45,.92],['pia',.55,.262]]);
P_('hcb','micro','his',['Una lamella del cervelletto','A cerebellar folium'],
 ['Ematossilina-eosina. Fuori lo strato molecolare chiaro, dentro lo strato dei granuli, fitto di nuclei viola; al confine le cellule di Purkinje.','Haematoxylin-eosin. Pale molecular layer outside, granular layer packed with purple nuclei inside; Purkinje cells on the border.'],
 [['mol',.20,.33],['purk',.222,.60],['granL',.42,.70],['arach',.36,.108]]);
P_('hpk','micro','his',['Cellule di Purkinje con impregnazione argentica','Purkinje cells, silver impregnation'],
 ['Metodo di Bielschowsky. Il corpo a fiasco sta fra strato molecolare (in alto) e strato dei granuli (in basso); il dendrite sale verso l\'alto.','Bielschowsky method. The flask-shaped body lies between molecular layer (above) and granular layer (below); the dendrite climbs upwards.'],
 [['purk',.31,.52],['mol',.50,.36],['granL',.50,.70]]);
P_('hpk2','micro','his',['Cellule di Purkinje, ematossilina-eosina','Purkinje cells, haematoxylin-eosin'],
 ['A sinistra i granuli, a destra lo strato molecolare. L\'autore non indica la specie.','Granule cells on the left, molecular layer on the right. The author does not state the species.'],
 [['purk',.57,.285],['granL',.25,.42],['mol',.735,.45]]);
P_('hdent','micro','his',['Nucleo dentato','Dentate nucleus'],
 ['Il più grande dei nuclei profondi del cervelletto: neuroni grandi, sparsi fra molte fibre. Da qui parte la via verso talamo e corteccia motoria.','The largest of the deep cerebellar nuclei: large neurons scattered among many fibres. The pathway to thalamus and motor cortex starts here.'],
 [['dent',.575,.275]]);
P_('hmn','micro','his',['Un motoneurone del midollo','A motor neuron of the spinal cord'],
 ['Striscio, 400×. Il corpo cellulare è gigantesco rispetto ai nuclei delle cellule gliali attorno. L\'autore non indica la specie.','Smear, 400×. The cell body is huge compared with the nuclei of the glial cells around it. The author does not state the species.'],
 [['mneu',.42,.42],['glia',.72,.33]]);
P_('hcord','micro','his',['Confine fra corno anteriore e cordone','Border between anterior horn and white matter'],
 ['Impregnazione argentica. In alto la sostanza grigia con i grandi motoneuroni scuri, in basso la sostanza bianca, povera di cellule. L\'autore non indica la specie.','Silver impregnation. Above, grey matter with large dark motor neurons; below, white matter with few cells. The author does not state the species.'],
 [['mneu',.475,.18],['hA',.80,.22],['white',.30,.86]]);
P_('hhip','micro','his',['Ippocampo umano in sezione','Human hippocampus in section'],
 ['Colorazione argentica della mielina (metodo di Gallyas): le zone scure sono ricche di fibre. Si riconosce la forma arrotolata.','Silver stain for myelin (Gallyas method): dark areas are rich in fibres. The rolled-up shape is easy to recognise.'],
 [['hippo',.28,.62],['vLt',.17,.17]]);
P_('sea','photo','cut',['L\'ippocampo e il cavalluccio marino','The hippocampus and the seahorse'],
 ['A sinistra un ippocampo umano isolato con il fornice; a destra un vero cavalluccio marino, un animale, messo per spiegare il nome.','Left: an isolated human hippocampus with the fornix; right: a real seahorse, an animal, placed there to explain the name.'],
 [['hippo',.47,.45],['fornix',.09,.76]]);

/* ---------- TC e RM ---------- */
P_('m9','scan','scan',['RM T2 frontale, davanti','Coronal T2 MRI, anterior'],
 ['Nelle immagini T2 il liquor è bianco. La destra della persona è a sinistra dell\'immagine.','In T2 images CSF is white. The person\'s right is on the left of the image.'],
 [['vLa',.47,.385],['cc',.505,.343],['caud',.437,.385],['put',.375,.43],['insula',.318,.42],['sLat',.285,.455],['fLong',.503,.20],['cing',.472,.305],['chiasm',.507,.518]]);
P_('m11','scan','scan',['RM T2 frontale, a livello del talamo','Coronal T2 MRI through the thalamus'],
 ['Confrontala con la sezione frontale vera: stessi pezzi, stessa posizione.','Compare it with the real coronal section: same parts, same positions.'],
 [['vLa',.475,.385],['cc',.505,.345],['thal',.455,.46],['v3',.503,.475],['hippo',.385,.572],['vLt',.365,.556],['fLong',.503,.18]]);
P_('m15','scan','scan',['RM T2 frontale, a livello del cervelletto','Coronal T2 MRI through the cerebellum'],
 ['Il tentorio separa gli emisferi cerebrali (sopra) dal cervelletto (sotto).','The tentorium separates the cerebral hemispheres (above) from the cerebellum (below).'],
 [['cbH',.35,.735],['verm',.505,.645],['ccS',.503,.445],['fLong',.504,.22]]);
P_('mpit','scan','scan',['RM T1 sulla linea mediana, zona dell\'ipofisi','Midline T1 MRI, pituitary region'],
 ['L\'ipofisi sta nella sella turcica, appesa al peduncolo. In questa donna, da poco madre, è un po\' più grande del solito: è normale in gravidanza.','The pituitary sits in the sella turcica, hanging from its stalk. In this woman, who had recently given birth, it is slightly larger than usual, which is normal in pregnancy.'],
 [['pit',.352,.54],['cc',.42,.165],['ccG',.24,.225],['ccS',.67,.265],['pons',.52,.56],['med',.585,.80],['v4',.632,.62],['verm',.77,.60]]);
P_('ctmca','scan','scan',['TC: ictus nel territorio della cerebrale media','CT: stroke in the middle cerebral artery territory'],
 ['La destra della persona è a sinistra dell\'immagine.','The person\'s right is on the left of the image.'],
 [],{fi:[[.27,.35,'La zona grigio scuro è tessuto che ha perso il suo sangue: infarto molto esteso nel territorio dell\'arteria cerebrale media.','The dark grey area is tissue that has lost its blood supply: a very large infarct in the middle cerebral artery territory.'],[.65,.42,'Il ventricolo laterale è spinto oltre la linea mediana: il tessuto gonfio occupa spazio.','The lateral ventricle is pushed across the midline: swollen tissue takes up space.']]});
P_('ctepi','scan','scan',['TC: ematoma epidurale','CT: epidural haematoma'],
 ['Stesso taglio in due modi: a sinistra si vede bene il cervello, a destra l\'osso, con la frattura.','The same slice shown two ways: brain window on the left, bone window on the right, with the fracture.'],
 [],{fi:[[.085,.42,'Sangue fra osso e dura: è bianco e ha forma di lente, perché la dura è attaccata alle suture.','Blood between bone and dura: it is white and lens-shaped, because the dura is attached at the sutures.']]});
P_('ctcho','scan','scan',['TC: plessi corioidei calcificati','CT: calcified choroid plexuses'],
 ['Con l\'età i plessi corioidei e l\'epifisi spesso si calcificano: puntini bianchi del tutto normali, utili per orientarsi.','With age the choroid plexuses and pineal gland often calcify: perfectly normal white dots that help you find your way.'],
 [['chor',.527,.49],['pineal',.158,.575],['vLa',.135,.30]]);
P_('ich','photo','cut',['Emorragia cerebrale: preparato storico','Cerebral haemorrhage: historical specimen'],
 ['Sezione orizzontale conservata dal 1912 alla Salpêtrière di Parigi. Le scritte sono quelle originali del museo.','Horizontal section kept since 1912 at the Salpêtrière in Paris. The labels are the museum\'s own.'],
 [['vLa',.45,.38],['ccG',.485,.325],['ccS',.50,.575],['insula',.325,.44]],{lab:1,fi:[[.57,.49,'La macchia scura è il sangue uscito in profondità, vicino a talamo e capsula interna: sede tipica dell\'emorragia da ipertensione.','The dark patch is blood that escaped deep inside, near the thalamus and internal capsule: a typical site of haemorrhage due to hypertension.'],[.61,.585,'Il sangue è entrato nel ventricolo laterale.','Blood has entered the lateral ventricle.']]});
P_('sah','photo','ves',['Emorragia subaracnoidea alla base dell\'encefalo','Subarachnoid haemorrhage at the base of the brain'],
 ['Encefalo di autopsia dopo la fissazione, visto da sotto: qui la fronte è in basso.','Autopsy brain after fixation, seen from below: here the front is at the bottom.'],
 [['cbH',.30,.25],['temporal',.22,.52],['fLong',.50,.75]],{fi:[[.50,.55,'Il sangue scuro riempie le cisterne della base, lo spazio subaracnoideo dove corrono le grandi arterie.','Dark blood fills the basal cisterns, the part of the subarachnoid space where the large arteries run.']]});

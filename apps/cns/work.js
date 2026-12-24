/* Le parti interattive oltre alle foto: attivita' quotidiane, vie nervose, liquor, danni.
   Passi delle attivita': [foto, struttura, testo]. */
const ACTS=[
{id:'speak',ic:'🗣️',t:['Parlo','I speak'],s:[
 ['latb','ang',['Prima scelgo le parole: lavora la rete del linguaggio, quasi sempre a sinistra, fra lobo temporale e parietale.','First I choose the words: the language network works, almost always on the left, between temporal and parietal lobes.']],
 ['latb','ifg',['L\'area di *Broca* prepara la frase e il programma dei movimenti per dirla.','*Broca\'s area* prepares the sentence and the movement plan for saying it.']],
 ['latb','precg',['La parte bassa del giro precentrale muove labbra, lingua, palato e laringe.','The lower part of the precentral gyrus moves lips, tongue, palate and larynx.']],
 ['med','med',['I nuclei di ponte e bulbo comandano i muscoli: faciale, vago, ipoglosso.','Nuclei in pons and medulla drive the muscles: facial, vagus and hypoglossal nerves.']],
 ['cbp','cbH',['Il cervelletto dà ritmo e precisione. Se è danneggiato la parola diventa scandita.','The cerebellum provides rhythm and precision. If damaged, speech becomes slurred and choppy.']]]},
{id:'listen',ic:'👂',t:['Capisco quello che mi dicono','I understand what is said to me'],s:[
 ['bspi','icol',['Il suono, dai nuclei cocleari, passa dal collicolo inferiore.','From the cochlear nuclei, sound passes through the inferior colliculus.']],
 ['bspi','mgn',['Poi dal corpo genicolato *mediale* del talamo.','Then through the *medial* geniculate body of the thalamus.']],
 ['insu','heschl',['Arriva ai giri trasversi: corteccia uditiva primaria, aree 41 e 42. Sento il suono.','It reaches the transverse gyri: primary auditory cortex, areas 41 and 42. I hear the sound.']],
 ['latb','stg',['Nella parte posteriore del giro temporale superiore, area di *Wernicke*, il suono diventa parola.','In the posterior superior temporal gyrus, *Wernicke\'s area*, sound becomes a word.']]]},
{id:'lefthand',ic:'✋',t:['Muovo la mano sinistra','I move my left hand'],s:[
 ['latb','sfg',['Le aree premotorie preparano il gesto.','The premotor areas prepare the gesture.']],
 ['supb','precg',['Il comando parte dal giro precentrale dell\'emisfero *destro*: ogni emisfero muove il lato opposto.','The command leaves the precentral gyrus of the *right* hemisphere: each hemisphere moves the opposite side.']],
 ['cor','capint',['Le fibre scendono strette nella capsula interna.','The fibres descend packed together in the internal capsule.']],
 ['bsa','decuss',['Nel bulbo, alla decussazione, circa nove fibre su dieci passano a sinistra.','In the medulla, at the decussation, about nine fibres out of ten cross to the left.']],
 ['xs','hA',['Nel midollo cervicale il corno anteriore sinistro comanda i muscoli della mano.','In the cervical cord the left anterior horn drives the hand muscles.']]]},
{id:'touch',ic:'🖐️',t:['Riconosco una chiave in tasca','I recognise a key in my pocket'],s:[
 ['bsc','cun',['Il tatto fine della mano sale nel fascicolo *cuneato*.','Fine touch from the hand climbs in the *cuneate* fasciculus.']],
 ['bsc','tubC',['Primo cambio di neurone nel nucleo cuneato; subito dopo la via incrocia.','First relay in the cuneate nucleus; straight after it the pathway crosses.']],
 ['cor','thal',['Secondo cambio nel talamo.','Second relay in the thalamus.']],
 ['latb','postcg',['La corteccia somatosensitiva sente forma e superficie.','The somatosensory cortex feels shape and texture.']],
 ['latb','spl',['Il lobo parietale mette insieme i pezzi: è una chiave.','The parietal lobe puts the pieces together: it is a key.']]]},
{id:'balance',ic:'⚖️',t:['Sto in equilibrio su un piede','I balance on one foot'],s:[
 ['bsc','vestA',['L\'orecchio interno avvisa i nuclei vestibolari del tronco.','The inner ear informs the vestibular nuclei in the brainstem.']],
 ['medv','nodu',['Il lobo flocculonodulare è il cervelletto dell\'equilibrio e dello sguardo fermo.','The flocculonodular lobe is the cerebellum of balance and steady gaze.']],
 ['m15','verm',['Il verme regola tronco e postura.','The vermis controls trunk and posture.']],
 ['xs','fA',['Le vie vestibolospinali, nel cordone anteriore, correggono i muscoli estensori.','The vestibulospinal tracts, in the anterior column, adjust the extensor muscles.']]]},
{id:'see',ic:'👁️',t:['Vedo e leggo','I see and read'],s:[
 ['bsa2','chiasm',['Al chiasma incrociano solo le fibre della metà nasale di ogni retina.','At the chiasm only fibres from the nasal half of each retina cross.']],
 ['bspi','lgn',['Il corpo genicolato *laterale* è la stazione talamica della vista.','The *lateral* geniculate body is the thalamic relay for vision.']],
 ['medb','sCalc',['La corteccia visiva primaria, area 17, sta sui bordi della scissura calcarina.','Primary visual cortex, area 17, lies along the calcarine sulcus.']],
 ['medb','fusi',['Nel giro fusiforme si riconoscono parole scritte e volti.','The fusiform gyrus recognises written words and faces.']],
 ['latb','ang',['Il giro angolare collega le lettere al significato.','The angular gyrus links letters to meaning.']]]},
{id:'face',ic:'🙂',t:['Riconosco un volto amico','I recognise a friend\'s face'],s:[
 ['medb','sCalc',['L\'immagine arriva alla corteccia visiva.','The image reaches the visual cortex.']],
 ['infb','fusi',['Il giro fusiforme, soprattutto a destra, riconosce i volti. Se si danneggia: prosopagnosia.','The fusiform gyrus, especially on the right, recognises faces. If damaged: prosopagnosia.']],
 ['disr','hippo',['L\'ippocampo richiama i ricordi legati a quella persona.','The hippocampus retrieves memories of that person.']]]},
{id:'smell',ic:'🌹',t:['Sento un profumo e mi torna un ricordo','A scent brings back a memory'],s:[
 ['bsa2','olf',['Bulbo e tratto olfattivo stanno sotto il lobo frontale.','Olfactory bulb and tract lie under the frontal lobe.']],
 ['medb','uncus',['L\'olfatto arriva all\'uncus *senza passare prima dal talamo*. Lì sotto c\'è l\'amigdala: ecco perché gli odori emozionano.','Smell reaches the uncus *without passing through the thalamus first*. The amygdala lies underneath: that is why smells stir emotions.']],
 ['disr','hippo',['L\'ippocampo, vicino di casa, riporta il ricordo.','The hippocampus next door brings the memory back.']]]},
{id:'remember',ic:'🧠',t:['Imparo una cosa nuova','I learn something new'],s:[
 ['disr','hippo',['L\'ippocampo registra fatti ed eventi nuovi.','The hippocampus records new facts and events.']],
 ['medb','fornix',['Il fornice porta fuori i suoi segnali.','The fornix carries its signals out.']],
 ['medc','mamm',['Arrivano ai corpi mammillari e al talamo. Con la carenza di vitamina B1 questo circuito si danneggia (sindrome di Korsakoff).','They reach the mammillary bodies and the thalamus. Vitamin B1 deficiency damages this circuit (Korsakoff syndrome).']],
 ['latb','mtg',['Con il tempo il ricordo si deposita nella corteccia.','Over time the memory settles in the cortex.']]]},
{id:'bike',ic:'🚲',t:['Vado in bicicletta senza pensarci','I ride a bike without thinking'],s:[
 ['cor','put',['Le abitudini motorie vivono nei nuclei della base, soprattutto nel putamen.','Motor habits live in the basal nuclei, especially the putamen.']],
 ['cbp','cbH',['Il cervelletto corregge gli errori e rende il gesto fluido: è memoria procedurale.','The cerebellum corrects errors and smooths the movement: this is procedural memory.']],
 ['latb','spl',['Il lobo parietale sa dove sono corpo e manubrio.','The parietal lobe knows where body and handlebar are.']]]},
{id:'plan',ic:'🗓️',t:['Programmo la giornata','I plan my day'],s:[
 ['latb','mfg',['La corteccia prefrontale laterale tiene in mente i passi e li mette in ordine.','The lateral prefrontal cortex keeps the steps in mind and puts them in order.']],
 ['infb','orbg',['La corteccia orbitofrontale pesa conseguenze e regole sociali.','The orbitofrontal cortex weighs consequences and social rules.']],
 ['medb','cing',['Il cingolo anteriore mantiene motivazione e attenzione.','The anterior cingulate keeps motivation and attention going.']]]},
{id:'pain',ic:'🔥',t:['Mi scotto un dito','I burn my finger'],s:[
 ['xs','hP',['Il dolore entra nel corno posteriore. Il riflesso di retrazione parte *prima* che io senta male.','Pain enters the posterior horn. The withdrawal reflex starts *before* I feel it.']],
 ['xs','fL',['La via incrocia subito e sale nel cordone anterolaterale del lato opposto.','The pathway crosses at once and climbs in the anterolateral column of the opposite side.']],
 ['cor','thal',['Fa tappa nel talamo.','It stops in the thalamus.']],
 ['latb','postcg',['La corteccia somatosensitiva dice *dove* fa male.','The somatosensory cortex says *where* it hurts.']],
 ['insu','insula',['Insula e cingolo dicono *quanto* è sgradevole.','Insula and cingulate say *how* unpleasant it is.']]]},
{id:'fear',ic:'😨',t:['Mi spavento','I get a fright'],s:[
 ['cor','thal',['Il talamo avvisa in fretta.','The thalamus sends a quick alert.']],
 ['medb','uncus',['L\'amigdala, nascosta sotto l\'uncus, riconosce il pericolo.','The amygdala, hidden under the uncus, recognises danger.']],
 ['medc','hypo',['L\'ipotalamo accende il simpatico: cuore veloce, pupille larghe, adrenalina.','The hypothalamus switches on the sympathetic system: fast heart, wide pupils, adrenaline.']],
 ['latb','fpole',['La corteccia prefrontale valuta e, se era un gatto, calma tutto.','The prefrontal cortex assesses and, if it was only a cat, calms everything down.']]]},
{id:'breathe',ic:'😴',t:['Dormo e continuo a respirare','I sleep and keep breathing'],s:[
 ['medc','med',['Il ritmo del respiro nasce nel bulbo. Lì vicino ci sono anche i centri di cuore e pressione.','The breathing rhythm starts in the medulla. The centres for heart and blood pressure are close by.']],
 ['medc','pons',['Il ponte regola il passaggio fra inspirazione ed espirazione e partecipa al sonno REM.','The pons adjusts the switch between breathing in and out and takes part in REM sleep.']],
 ['medc','hypo',['L\'ipotalamo tiene l\'orologio di sonno e veglia.','The hypothalamus keeps the sleep-wake clock.']]]},
{id:'wake',ic:'⏰',t:['Mi sveglio e sono attento','I wake up and pay attention'],s:[
 ['medc','tegm',['La formazione reticolare del tronco accende la corteccia: è l\'interruttore della vigilanza.','The brainstem reticular formation switches on the cortex: it is the arousal switch.']],
 ['medc','thal',['Il talamo distribuisce il segnale a tutta la corteccia.','The thalamus distributes the signal to the whole cortex.']],
 ['latb','frontal',['I lobi frontali dirigono l\'attenzione.','The frontal lobes direct attention.']]]},
{id:'temp',ic:'🌡️',t:['Ho sete, fame, o la febbre','I am thirsty, hungry or feverish'],s:[
 ['medc','hypo',['L\'ipotalamo misura temperatura, sali e glucosio e corregge.','The hypothalamus measures temperature, salts and glucose and makes corrections.']],
 ['mpit','pit',['Comanda l\'ipofisi: l\'ormone antidiuretico fa trattenere acqua al rene.','It controls the pituitary: antidiuretic hormone makes the kidney retain water.']],
 ['bsc','postr',['L\'area postrema assaggia il sangue: manca la barriera, e da qui può partire il vomito.','The area postrema tastes the blood: there is no barrier here, and vomiting can start from it.']]]}
];

/* ---------- vie nervose. Punti [x,livello,testo]; x: -1 = lato destro della persona (a sinistra nel disegno), +1 = sinistro.
   livelli: 0 corteccia, 1 capsula interna/talamo, 2 mesencefalo, 3 ponte, 4 bulbo, 5 midollo cervicale, 6 toracico, 7 lombare, 8 periferia */
const LEV=[['Corteccia','Cortex'],['Talamo e capsula interna','Thalamus and internal capsule'],['Mesencefalo','Midbrain'],['Ponte','Pons'],['Bulbo','Medulla'],['Midollo cervicale','Cervical cord'],['Midollo toracico','Thoracic cord'],['Midollo lombare','Lumbar cord'],['Piede','Foot']];
const TRACTS=[
{id:'cst',col:'#ff6f5e',t:['Corticospinale: il movimento volontario','Corticospinal: voluntary movement'],m:['Discendente · incrocia nel *bulbo*','Descending · crosses in the *medulla*'],p:[
 [-.62,0,['*Primo motoneurone*: nasce nella corteccia motoria. La gamba è sulla faccia mediale dell\'emisfero.','*Upper motor neuron*: starts in the motor cortex. The leg is on the medial surface of the hemisphere.'],'med','paracent'],
 [-.34,1,['Braccio posteriore della capsula interna: tutte le fibre in poco spazio.','Posterior limb of the internal capsule: all fibres in a small space.'],'cor','capint'],
 [-.30,2,['Peduncolo cerebrale, davanti nel mesencefalo.','Cerebral peduncle, in the front of the midbrain.'],'bsa2','ped'],
 [-.24,3,['Attraversa il ponte divisa in fascetti.','Crosses the pons split into small bundles.'],'bsa','pons'],
 [-.16,4,['Piramide del bulbo. In fondo circa il 90% delle fibre passa dall\'altra parte: *decussazione*.','Medullary pyramid. At its lower end about 90% of fibres cross: *decussation*.'],'bsa','decuss'],
 [.24,5,['Scende nel cordone *laterale* del lato opposto.','Descends in the *lateral* column of the opposite side.'],'xs','fL'],
 [.24,6,['Prosegue fino al segmento del muscolo.','Continues to the segment of the muscle.'],'xs','fL'],
 [.20,7,['Corno anteriore: passa il segnale al *secondo motoneurone*.','Anterior horn: hands the signal to the *lower motor neuron*.'],'xs','hA'],
 [.62,8,['Radice anteriore, nervo, muscolo: il piede si muove.','Anterior root, nerve, muscle: the foot moves.'],'xs','roA']]},
{id:'dcml',col:'#6fb6ff',t:['Colonne posteriori: tatto fine, vibrazione, posizione','Dorsal columns: fine touch, vibration, position'],m:['Ascendente · incrocia nel *bulbo*','Ascending · crosses in the *medulla*'],p:[
 [.62,8,['I recettori della pelle e delle articolazioni mandano il segnale. Il corpo del *primo neurone* è nel ganglio spinale.','Receptors in skin and joints send the signal. The body of the *first neuron* is in the spinal ganglion.'],'roots','roP'],
 [.10,7,['Entra dalla radice posteriore e gira *subito in alto*, senza cambiare neurone né lato.','Enters by the posterior root and turns *straight up*, without relaying or crossing.'],'cordb','gra'],
 [.10,6,['Fascicolo gracile: gamba e parte bassa del tronco, vicino alla linea mediana.','Gracile fasciculus: leg and lower trunk, near the midline.'],'cordb','gra'],
 [.10,5,['Da circa T6 in su si aggiunge, di lato, il fascicolo cuneato del braccio.','From about T6 upwards the cuneate fasciculus for the arm joins it laterally.'],'cordb','cun'],
 [.12,4,['Nucleo gracile: *secondo neurone*. Le sue fibre incrociano (lemnisco mediale).','Gracile nucleus: *second neuron*. Its fibres cross (medial lemniscus).'],'bsc','tubG'],
 [-.14,3,['Il lemnisco mediale sale nel ponte.','The medial lemniscus climbs through the pons.'],'medc','pons'],
 [-.22,2,['E nel mesencefalo.','And through the midbrain.'],'medc','mid'],
 [-.36,1,['Talamo (nucleo ventrale posterolaterale): *terzo neurone*.','Thalamus (ventral posterolateral nucleus): *third neuron*.'],'cor','thal'],
 [-.58,0,['Giro postcentrale: ora la sensazione è cosciente e precisa.','Postcentral gyrus: now the sensation is conscious and precise.'],'latb','postcg']]},
{id:'stt',col:'#f2c66d',t:['Spinotalamica: dolore e temperatura','Spinothalamic: pain and temperature'],m:['Ascendente · incrocia nel *midollo*, appena entrata','Ascending · crosses in the *cord*, soon after entering'],p:[
 [.62,8,['Terminazioni libere sentono dolore, caldo e freddo.','Free nerve endings sense pain, heat and cold.'],'roots','roP'],
 [.16,7,['Cambia neurone nel corno posteriore e nel giro di uno o due segmenti *incrocia* davanti al canale centrale.','Relays in the posterior horn and within one or two segments *crosses* in front of the central canal.'],'xs','hP'],
 [-.24,6,['Sale nel cordone anterolaterale del lato *opposto*.','Climbs in the anterolateral column of the *opposite* side.'],'xs','fL'],
 [-.24,5,['Continua nel midollo cervicale.','Continues through the cervical cord.'],'xs','fL'],
 [-.28,4,['Bulbo, parte laterale.','Medulla, lateral part.'],'bslat','med'],
 [-.28,3,['Ponte.','Pons.'],'bslat','pons'],
 [-.28,2,['Mesencefalo: qui parte anche il controllo discendente del dolore.','Midbrain: descending pain control also starts here.'],'bslat','mid'],
 [-.38,1,['Talamo.','Thalamus.'],'cor','thal'],
 [-.60,0,['Giro postcentrale per *dove*, insula e cingolo per *quanto fa male*.','Postcentral gyrus for *where*, insula and cingulate for *how bad*.'],'insu','insula']]},
{id:'sct',col:'#5ec98b',t:['Spinocerebellare posteriore: dove sono i miei muscoli','Posterior spinocerebellar: where my muscles are'],m:['Ascendente · *non incrocia*','Ascending · *does not cross*'],p:[
 [.62,8,['Fusi muscolari e organi tendinei misurano lunghezza e tensione.','Muscle spindles and tendon organs measure length and tension.'],'roots','roP'],
 [.12,7,['Le fibre della gamba salgono un poco nelle colonne posteriori.','Fibres from the leg climb briefly in the dorsal columns.'],'cordb','gra'],
 [.32,6,['Cambiano neurone nel nucleo toracico posteriore (circa C8–L3) e salgono sul bordo laterale, *stesso lato*.','They relay in the posterior thoracic nucleus (about C8–L3) and climb along the lateral edge, *same side*.'],'cordb','fL'],
 [.32,5,['Midollo cervicale.','Cervical cord.'],'cordb','fL'],
 [.36,4,['Peduncolo cerebellare *inferiore*.','*Inferior* cerebellar peduncle.'],'bsp','icp'],
 [.62,3.4,['Verme e zona vicina del cervelletto. Per questo una lesione cerebellare dà segni dallo *stesso lato*.','Vermis and nearby cerebellum. That is why a cerebellar lesion causes signs on the *same side*.'],'cbp','verm']]}
];
/* Lesione su meta' o tutta la sezione di un livello -> che cosa si perde. side: -1 destra, 1 sinistra, 0 completa */
function lesion(level,side){
 const R=['destra','sinistra'],Re=['right','left'],nm=s=>s<0?0:1,opp=-side; const out=[]; const cord=level>=5;
 const limbs=level<=5?['braccio e gamba','arm and leg']:['gamba','leg'];
 const S=s=>[R[nm(s)],Re[nm(s)]];
 if(side===0){
  if(level<2) return {t:['Lesione di entrambi i lati','Damage on both sides'],l:[['Movimento e sensibilità persi dai due lati, di solito con disturbo della coscienza.','Movement and sensation lost on both sides, usually with impaired consciousness.']]};
  if(!cord) return {t:['Lesione completa del tronco','Complete brainstem damage'],l:[['Paralisi e anestesia dei quattro arti.','Paralysis and loss of sensation in all four limbs.'],['Danno dei nervi cranici, della coscienza e, nel bulbo, del respiro: pericolo di vita immediato.','Damage to cranial nerves, consciousness and, in the medulla, breathing: immediate threat to life.']]};
  const l=[[level===5?'Tetraplegia: quattro arti.':'Paraplegia: due gambe.',level===5?'Tetraplegia: all four limbs.':'Paraplegia: both legs.'],['Persa ogni sensibilità sotto il livello, dai due lati.','All sensation lost below the level, on both sides.'],['Persi il controllo volontario di vescica e intestino.','Voluntary bladder and bowel control lost.']];
  if(level===5) l.push(['Sopra C3–C5 si ferma il diaframma: serve ventilazione.','Above C3–C5 the diaphragm stops: ventilation is needed.']);
  if(level<=6) l.push(['Da T6 in su: rischio di shock neurogeno all\'inizio e di disreflessia autonomica in seguito.','At T6 or above: risk of neurogenic shock at first and autonomic dysreflexia later.']);
  l.push(['Nei primi giorni i muscoli sono flaccidi e senza riflessi (shock spinale); poi, se la lesione è sopra il cono, compaiono spasticità e segno di Babinski.','In the first days muscles are flaccid with no reflexes (spinal shock); then, if the lesion is above the conus, spasticity and Babinski sign appear.']);
  return {t:['Lesione midollare completa','Complete cord lesion'],l};
 }
 if(cord){
  return {t:['Emisezione del midollo: sindrome di Brown-Séquard','Cord hemisection: Brown-Séquard syndrome'],l:[
   [`Movimento perso in ${limbs[0]} *${S(side)[0]}* (stesso lato): la via era già incrociata nel bulbo.`,`Movement lost in the *${S(side)[1]}* ${limbs[1]} (same side): the tract had already crossed in the medulla.`],
   [`Tatto fine, vibrazione e posizione persi a *${S(side)[0]}* (stesso lato): incroceranno solo più in alto.`,`Fine touch, vibration and position lost on the *${S(side)[1]}* (same side): they cross only higher up.`],
   [`Dolore e temperatura persi a *${S(opp)[0]}* (lato opposto), da uno o due segmenti più in basso.`,`Pain and temperature lost on the *${S(opp)[1]}* (opposite side), starting one or two segments lower.`]]};
 }
 const l=[[`Movimento perso in braccio e gamba *${S(opp)[0]}*: qui la via non ha ancora incrociato.`,`Movement lost in the *${S(opp)[1]}* arm and leg: here the tract has not crossed yet.`]];
 l.push(level===4?[`Dolore e temperatura del corpo persi a *${S(opp)[0]}*; tatto fine e posizione persi a *${S(opp)[0]}* se la lesione è sopra l'incrocio dei lemnischi.`,`Pain and temperature of the body lost on the *${S(opp)[1]}*; fine touch and position lost on the *${S(opp)[1]}* if the lesion is above the crossing of the lemnisci.`]
  :[`Tutta la sensibilità del corpo persa a *${S(opp)[0]}*: entrambe le vie hanno già incrociato.`,`All body sensation lost on the *${S(opp)[1]}*: both pathways have already crossed.`]);
 if(level===2) l.push([`Nervo oculomotore *${S(side)[0]}* (stesso lato): palpebra caduta, occhio in fuori, pupilla larga. È una sindrome *alterna* (Weber).`,`*${S(side)[1]}* oculomotor nerve (same side): drooping lid, eye turned out, wide pupil. This is a *crossed* syndrome (Weber).`]);
 if(level===3) l.push([`Abducente e faciale *${S(side)[0]}* (stesso lato): l'occhio non va in fuori e metà viso è ferma, fronte compresa.`,`*${S(side)[1]}* abducens and facial nerves (same side): the eye cannot turn out and half the face is still, forehead included.`]);
 if(level===4) l.push([`Ipoglosso *${S(side)[0]}* (stesso lato): la lingua devia verso il lato malato. Vago: disfagia e voce roca.`,`*${S(side)[1]}* hypoglossal nerve (same side): the tongue deviates to the affected side. Vagus: dysphagia and hoarse voice.`]);
 if(level<2) l.push([`Metà *inferiore* del viso debole a *${S(opp)[0]}*; la fronte si muove ancora.`,`*Lower* half of the face weak on the *${S(opp)[1]}*; the forehead still moves.`]);
 if(level===1) l.push(['Basta una lesione piccola: nella capsula interna le fibre sono tutte vicine.','A small lesion is enough: in the internal capsule all the fibres are close together.']);
 if(level===0) l.push([side>0?'Emisfero sinistro: spesso anche afasia.':'Emisfero destro: spesso neglect, il lato sinistro viene ignorato.',side>0?'Left hemisphere: often aphasia too.':'Right hemisphere: often neglect, the left side is ignored.']);
 return {t:[['Lesione della corteccia','Lesione della capsula interna o del talamo','Lesione di metà mesencefalo','Lesione di metà ponte','Lesione di metà bulbo'][level],['Cortical lesion','Lesion of internal capsule or thalamus','Half midbrain lesion','Half pons lesion','Half medulla lesion'][level]],l};
}

/* ---------- liquor ---------- */
const CSF=[
{x:392,y:196,ph:'ax',pin:'chor',t:['Plessi corioidei','Choroid plexuses'],d:['Qui, soprattutto nei ventricoli laterali, nasce il liquor: circa *500 mL al giorno*. In ogni momento ce ne sono solo circa 150 mL: si rinnova tre o quattro volte al giorno.','Here, mostly in the lateral ventricles, CSF is produced: about *500 mL a day*. Only about 150 mL is present at any time: it is renewed three or four times a day.']},
{x:300,y:215,ph:'disr',pin:'vLa',t:['Ventricoli laterali','Lateral ventricles'],d:['Uno per emisfero: corno anteriore nel lobo frontale, posteriore nell\'occipitale, inferiore nel temporale.','One per hemisphere: anterior horn in the frontal lobe, posterior in the occipital, inferior in the temporal.']},
{x:322,y:262,ph:'medc',pin:'monro',t:['Fori interventricolari (di Monro)','Interventricular foramina (of Monro)'],d:['Due piccoli passaggi portano il liquor nel terzo ventricolo.','Two small passages take the CSF into the third ventricle.']},
{x:356,y:292,ph:'cor',pin:'v3',t:['Terzo ventricolo','Third ventricle'],d:['Una fessura sottile fra i due talami e i due ipotalami.','A thin slit between the two thalami and the two sides of the hypothalamus.']},
{x:418,y:334,ph:'medc',pin:'aqu',t:['Acquedotto cerebrale','Cerebral aqueduct'],d:['Il punto più stretto di tutto il percorso, nel mesencefalo. È il più facile da chiudere.','The narrowest point of the whole route, in the midbrain. It is the easiest to block.']},
{x:462,y:398,ph:'bsp',pin:'v4',t:['Quarto ventricolo','Fourth ventricle'],d:['Fra ponte e bulbo davanti, cervelletto dietro. In basso continua nel canale centrale.','Between pons and medulla in front and cerebellum behind. Below, it continues into the central canal.']},
{x:480,y:452,ph:'cba',pin:'tons',t:['Aperture mediana e laterali','Median and lateral apertures'],d:['Tre uscite: una mediana (Magendie) e due laterali (Luschka). Da qui il liquor passa nello *spazio subaracnoideo*, cominciando dalla cisterna magna, vicino alle tonsille.','Three exits: one median (Magendie) and two lateral (Luschka). From here CSF enters the *subarachnoid space*, starting at the cisterna magna near the tonsils.']},
{x:404,y:566,ph:'caud',pin:'cauda',t:['Attorno al midollo','Around the cord'],d:['Il liquor scende fino al sacco durale, che finisce circa a S2. Sotto il cono ci sono solo radici che galleggiano: è qui che si preleva.','CSF goes down to the end of the dural sac, at about S2. Below the conus only floating roots remain: this is where a sample is taken.']},
{x:640,y:170,ph:'lat',pin:'arach',t:['Sopra gli emisferi','Over the hemispheres'],d:['Sale attorno all\'encefalo e lo fa galleggiare: 1400 grammi ne pesano circa 50.','It rises around the brain and makes it float: 1400 grams weigh only about 50.']},
{x:470,y:62,ph:'gran',pin:'granu',t:['Granulazioni aracnoidee','Arachnoid granulations'],d:['Riportano il liquor nel sangue del seno sagittale superiore. Una parte esce anche lungo i nervi e i vasi linfatici della dura.','They return CSF to the blood of the superior sagittal sinus. Some also leaves along nerves and the lymphatic vessels of the dura.']}
];
const BLOCKS=[
{id:'monro',t:['Un foro di Monro','One foramen of Monro'],big:[1],d:['Si dilata solo il ventricolo laterale di *quel lato*.','Only the lateral ventricle on *that side* enlarges.']},
{id:'aqu',t:['L\'acquedotto','The aqueduct'],big:[1,2,3],d:['Si dilatano i due ventricoli laterali e il terzo. Il quarto resta normale. È una causa frequente di idrocefalo congenito.','Both lateral ventricles and the third enlarge. The fourth stays normal. A frequent cause of congenital hydrocephalus.']},
{id:'exit',t:['Le uscite del quarto ventricolo','The exits of the fourth ventricle'],big:[1,2,3,5],d:['Si dilatano *tutti* i ventricoli.','*All* ventricles enlarge.']},
{id:'gran',t:['Le granulazioni','The granulations'],big:[1,2,3,5],d:['Tutti i ventricoli si dilatano, ma comunicano ancora fra loro: idrocefalo *comunicante*. Può seguire una meningite o un\'emorragia subaracnoidea.','All ventricles enlarge, but still communicate with each other: *communicating* hydrocephalus. It can follow meningitis or subarachnoid haemorrhage.']}
];

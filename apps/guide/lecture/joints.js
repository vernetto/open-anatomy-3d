/* Le articolazioni: lezione completa in 14 capitoli e tre percorsi brevi per tipo (gruppo «ty»). Comandi: APP.action in apps/joints/app.js. */
OALecture.add('joints', 'Le articolazioni | The joints', `
# Che cos'è un'articolazione | What a joint is
> tab=all;r=0;f=0
Questo è lo scheletro. Ogni punto colorato è un'articolazione, cioè un posto dove due ossa si uniscono.
This is the skeleton. Every coloured dot is a joint, that is, a place where two bones meet.
> tab=all;r=0;f=sin
Alcune tengono fermo. Guarda quante sono nella testa: lì servono a proteggere, non a muovere.
Some hold still. See how many there are in the head: there they protect, they do not move.
> tab=all;r=0;f=syn
Altre fanno muovere. Sono sparse lungo la colonna e gli arti, e hanno una cavità con un po' di liquido.
Others let you move. They are spread along the spine and limbs, and have a cavity with a little fluid.
> tab=all;j=gom2
C'è un baratto da ricordare. Più un'articolazione è mobile, meno è stabile. La spalla si muove più di tutte, ed è quella che si lussa più spesso.
There is a trade-off to remember. The more mobile a joint is, the less stable it is. The shoulder moves most of all, and it is the one that dislocates most often.
> tab=all;j=anc
L'anca somiglia alla spalla, ma la sua coppa è profonda. Si muove meno e regge tutto il corpo.
The hip looks like the shoulder, but its cup is deep. It moves less and holds up the whole body.

# Le due domande per classificare | The two questions to classify
> tab=tree;nt=course;nd=syn
Per classificare bastano due domande. La prima: c'è una cavità fra le ossa? Se non c'è, le ossa sono unite da un tessuto continuo. È una sinartrosi.
Two questions are enough to classify. The first: is there a cavity between the bones? If not, the bones are joined by continuous tissue. It is a synarthrosis.
> tab=tree;nt=course;nd=dia
Se la cavità c'è, con il suo liquido, è una diartrosi.
If the cavity is there, with its fluid, it is a diarthrosis.
> tab=tree;nt=course;nd=sdm
Seconda domanda. Per le sinartrosi chiedi: che tessuto c'è in mezzo? Fibroso, sindesmosi. Cartilagine ialina, sincondrosi. Fibrocartilagine, sinfisi. Osso, sinostosi.
Second question. For synarthroses ask: which tissue lies between? Fibrous, syndesmosis. Hyaline cartilage, synchondrosis. Fibrocartilage, symphysis. Bone, synostosis.
> tab=tree;nt=course;nd=gin
Per le diartrosi chiedi: come si muove? La risposta dipende dalla forma dei capi. Sono sei tipi, da quella che scivola soltanto a quella che gira in ogni direzione.
For diarthroses ask: how does it move? The answer depends on the shape of the ends. There are six types, from the one that only glides to the one that turns in every direction.

# Dove i libri non sono d'accordo | Where books disagree
> tab=tree;nt=tissue;nd=fib
Alcuni libri usano solo la struttura: fibrose, cartilaginee, sinoviali.
Some books use only structure: fibrous, cartilaginous, synovial.
> tab=tree;nt=motion;nd=mv1
Altri usano solo il movimento. Ferme, sinartrosi. Poco mobili, anfiartrosi. Mobili, diartrosi.
Others use only movement. Still, synarthroses. Slightly mobile, amphiarthroses. Mobile, diarthroses.
> tab=tree;nt=course;dis=0
Ecco il punto delicato. La sinfisi pubica ha un tessuto in mezzo, quindi il corso la mette fra le sinartrosi. Però si muove un poco, e altri libri la chiamano anfiartrosi. Dicono tutti e due il vero.
Here is the delicate point. The pubic symphysis has tissue between, so the course places it among the synarthroses. Yet it moves a little, and other books call it an amphiarthrosis. Both are right.
> tab=tree;nt=course;dis=1
Lo stesso vale per suture e gonfosi. Nel corso sono sindesmosi, perché il tessuto è fibroso. Altrove sono tipi a parte.
The same goes for sutures and gomphoses. In the course they are syndesmoses, because the tissue is fibrous. Elsewhere they are separate types.
> tab=tree;nt=course;dis=0
All'esame rispondi con lo schema del corso, poi aggiungi l'altro nome. Mostri di aver capito il criterio.
In the exam answer with the course scheme, then add the other name. You show that you have understood the criterion.

# Sindesmosi: suture, denti, membrane | Syndesmoses: sutures, teeth, membranes
> tab=type;ty=sut;st=ser
Le suture uniscono le ossa del cranio. In quella dentata i margini si incastrano come le dita di due mani. In mezzo c'è un velo di tessuto fibroso.
Sutures join the skull bones. In the serrate one the edges interlock like the fingers of two hands. Between them is a thin fibrous layer.
> tab=all;j=cor
La coronale divide la fronte dai due parietali. La sagittale corre in mezzo, fra i parietali. La lambdoidea sta dietro, con l'occipitale.
The coronal suture divides the forehead from the two parietals. The sagittal runs in the middle, between the parietals. The lambdoid is behind, with the occipital.
> tab=type;ty=sut;st=squ
La squamosa è diversa. Il temporale copre il parietale come una squama.
The squamous suture is different. The temporal bone overlaps the parietal like a scale.
> tab=type;ty=gom;pull=0.8
Il dente nel suo alveolo è una gonfosi: un piolo dentro un foro. Lo tiene il legamento parodontale, che cede di pochissimo.
The tooth in its socket is a gomphosis: a peg in a hole. The periodontal ligament holds it, and gives very slightly.
> tab=all;j=gom
Se un dente permanente salta via intero, prendilo dalla corona. Rimettilo a posto o tienilo nel latte, e corri dal dentista. Meglio entro un'ora.
If a permanent tooth is knocked out whole, hold it by the crown. Put it back or keep it in milk, and rush to the dentist. Ideally within an hour.
> tab=all;j=mig
Fra tibia e fibula c'è una membrana interossea. Ce n'è una uguale fra radio e ulna. Anche queste sono sindesmosi.
Between tibia and fibula there is an interosseous membrane. There is a similar one between radius and ulna. These too are syndesmoses.

# Dal neonato all'adulto | From newborn to adult
> tab=syn;sy=fon;age=0
Alla nascita le suture sono larghe. Dove si incrociano ci sono le fontanelle. Permettono alla testa di passare nel parto e al cervello di crescere.
At birth the sutures are wide. Where they cross there are the fontanelles. They let the head pass through at birth and the brain grow.
> tab=syn;sy=fon;age=4
La posteriore si chiude presto, in due o tre mesi. L'anteriore resta aperta più a lungo.
The posterior closes early, in two or three months. The anterior stays open longer.
> tab=syn;sy=fon;age=10
Toccala con il bambino tranquillo e quasi seduto. Infossata fa pensare alla disidratazione. Tesa e sporgente va segnalata subito.
Feel it with the child calm and almost sitting. Sunken suggests dehydration. Tense and bulging must be reported at once.
> tab=syn;sy=fon;age=18
Di solito fra dodici e diciotto mesi si chiude anche lei. Se invece una sutura si salda troppo presto, la testa cresce storta: è la craniosinostosi.
Usually between twelve and eighteen months it closes too. If instead a suture fuses too early, the head grows misshapen: it is craniosynostosis.

# Sincondrosi, sinfisi, sinostosi | Synchondrosis, symphysis, synostosis
> tab=type;ty=scd
Nella sincondrosi c'è cartilagine ialina. L'esempio che resta tutta la vita è la prima costa con lo sterno.
In a synchondrosis there is hyaline cartilage. The example that lasts a lifetime is the first rib with the sternum.
> tab=all;j=epi
Altre sono temporanee: le cartilagini di accrescimento. Nel bambino sono più deboli dei legamenti. Dopo una caduta, un bambino che non usa l'arto va sempre visto.
Others are temporary: the growth plates. In children they are weaker than the ligaments. After a fall, a child who will not use the limb must always be checked.
> tab=type;ty=sym;pull=0.9
Nella sinfisi c'è un disco di fibrocartilagine. È una domanda classica d'esame, e la risposta è una parola sola: fibrocartilagine.
In a symphysis there is a fibrocartilage disc. It is a classic exam question, and the answer is a single word: fibrocartilage.
> tab=all;j=pub
La sinfisi pubica cede di un paio di millimetri. In gravidanza un po' di più, e può fare male. Consiglia di girarsi nel letto a ginocchia unite.
The pubic symphysis gives by a couple of millimetres. In pregnancy a little more, and it can hurt. Advise turning in bed with the knees together.
> tab=type;ty=sos
La sinostosi è la fine della storia. Il tessuto in mezzo è diventato osso. Ileo, ischio e pube, per esempio, formano un osso solo.
Synostosis is the end of the story. The tissue between has become bone. Ilium, ischium and pubis, for example, form a single bone.

# Dentro una diartrosi | Inside a diarthrosis
> tab=syn;sy=dia;pa=cart
Passiamo a quelle mobili. Ecco una diartrosi tagliata a metà. I capi sono rivestiti di cartilagine liscia, senza vasi e senza nervi.
Now the mobile ones. Here is a diarthrosis cut in half. The ends are covered with smooth cartilage, without vessels or nerves.
> tab=syn;sy=dia;pa=caps
La capsula avvolge tutto come un manicotto. Ha molti nervi: quando si tende, fa male.
The capsule wraps everything like a sleeve. It has many nerves: when it stretches, it hurts.
> tab=syn;sy=dia;pa=syno
Dentro la capsula c'è la membrana sinoviale. Produce il liquido e lo ripulisce. È la parte che si infiamma nell'artrite reumatoide.
Inside the capsule is the synovial membrane. It makes the fluid and cleans it. It is the part that gets inflamed in rheumatoid arthritis.
> tab=syn;sy=dia;pa=fluid
Il liquido lubrifica, nutre e attutisce. Se aumenta è un versamento. Se è torbido, con febbre e ginocchio caldo, è un'urgenza.
The fluid lubricates, feeds and cushions. If it increases it is an effusion. If it is cloudy, with fever and a hot knee, it is an emergency.
> tab=syn;sy=dia;pa=cart
La cartilagine si nutre solo da quel liquido, e il liquido circola quando ti muovi. Mobilizzare chi sta a letto è anche dare da mangiare alle articolazioni.
Cartilage feeds only from that fluid, and the fluid circulates when you move. Mobilising someone in bed also means feeding their joints.
> tab=syn;sy=dia;pa=disc
Poi ci sono gli elementi accessori. Menischi nel ginocchio, dischi nella mandibola e nella clavicola, labbri nella spalla e nell'anca. Fanno combaciare forme che da sole combaciano male.
Then there are the accessory structures. Menisci in the knee, discs in the jaw and clavicle, labra in the shoulder and hip. They fit together shapes that fit badly on their own.
> tab=syn;sy=dia;pa=liga
I legamenti vanno da osso a osso e fermano i movimenti sbagliati. Le borse riducono gli strofinii. I cuscinetti di grasso riempiono gli spazi.
Ligaments go from bone to bone and stop wrong movements. Bursae reduce rubbing. Fat pads fill the spaces.

# Artrodie: scivolare | Plane joints: gliding
> tab=type;ty=pla;u=0.9,0
L'artrodia è la più semplice. Due superfici quasi piatte scivolano una sull'altra. Non c'è un asse fisso.
The plane joint is the simplest. Two almost flat surfaces glide on each other. There is no fixed axis.
> tab=move;mv=tfl
Le faccette delle vertebre sono artrodie. Ognuna scivola di poco. Tutte insieme, con i dischi, piegano la schiena.
The vertebral facets are plane joints. Each glides a little. All together, with the discs, they bend the back.
> tab=all;r=pie;f=pla
Anche il tarso è fatto di artrodie. Per questo il piede si adatta a un sasso senza rompersi.
The tarsus is made of plane joints too. That is why the foot adapts to a stone without breaking.
> tab=all;j=sil
La sacro-iliaca è un'artrodia quasi immobile. Fa pochi gradi appena: si chiama nutazione.
The sacro-iliac is an almost immobile plane joint. It makes just a few degrees: it is called nutation.

# Ginglimi: piegare e girare | Hinge and pivot: bending and turning
> tab=type;ty=gin;u=0.9
Il ginglimo angolare è un cardine. Un rocchetto dentro una gola, un asse solo.
The hinge joint works like a door hinge. A spool in a groove, one axis only.
> tab=move;te=fle
Nel gomito quel solo asse dà flessione ed estensione. Guarda il bastoncino giallo: le ossa girano attorno a lui.
In the elbow that single axis gives flexion and extension. Look at the yellow rod: the bones turn about it.
> tab=move;mv=kfl
Il ginocchio funziona come un ginglimo. Piegato, però, ruota anche un poco. Ha due condili, due menischi e quattro grandi legamenti.
The knee works as a hinge. When bent, though, it also rotates a little. It has two condyles, two menisci and four large ligaments.
> tab=type;ty=tro;u=0.9
Il ginglimo laterale è un perno in un anello. L'asse corre lungo l'osso, e il movimento è una rotazione.
The pivot joint is a peg in a ring. The axis runs along the bone, and the movement is a rotation.
> tab=move;te=sup
Fra radio e ulna ce ne sono due, in alto e in basso. Insieme danno pronazione e supinazione. Per un prelievo chiedi il palmo in su: è supinazione.
Between radius and ulna there are two, above and below. Together they give pronation and supination. For a blood sample you ask for the palm up: it is supination.
> tab=move;mv=no
Un altro perno è il dente dell'epistrofeo, dentro l'anello dell'atlante. Quando dici no, metà della rotazione avviene qui.
Another peg is the dens of the axis, inside the ring of the atlas. When you shake your head, half of the rotation happens here.

# Condilartrosi e sella: due assi | Condylar and saddle: two axes
> tab=type;ty=con;u=0.7,0.5
La condilartrosi è un uovo in una conca. Ha due assi: si piega e va di lato. Non può ruotare su se stessa.
The condylar joint is an egg in a hollow. It has two axes: it bends and goes sideways. It cannot spin.
> tab=move;mv=wfl
Il polso è così. Flessione ed estensione, più i movimenti verso il pollice e verso il mignolo.
The wrist is like this. Flexion and extension, plus movements towards the thumb and towards the little finger.
> tab=move;mv=nod
Lo è anche l'articolazione fra testa e atlante. Quando dici sì, lavora lei. È qui che estendi la testa per liberare la via aerea.
So is the joint between head and atlas. When you nod, this is what works. This is where you extend the head to open the airway.
> tab=type;ty=sel;u=0.6,0.6
Nella sella le due superfici sono concave in un senso e convesse nell'altro. Pensa a un cavaliere: va avanti, indietro e di lato.
In the saddle joint both surfaces are concave one way and convex the other. Think of a rider: they lean forwards, backwards and sideways.
> tab=move;te=opp
È la sella del pollice che permette l'opposizione. Senza, non terresti un bicchiere. Con gli anni si consuma spesso: è la rizoartrosi.
It is the saddle of the thumb that allows opposition. Without it you could not hold a glass. With age it often wears out: basal thumb arthritis.

# Enartrosi: tre assi | Ball and socket: three axes
> tab=type;ty=ena;u=0.6,0.4,0.5
L'enartrosi è una sfera in una coppa. Ha tre assi, quindi fa tutto: flessione, abduzione e rotazione.
The ball and socket is a ball in a cup. It has three axes, so it does everything: flexion, abduction and rotation.
> tab=move;te=abd
Abduzione vuol dire allontanare dalla linea di mezzo. Nel braccio, una buona parte viene dalla scapola che gira sul torace.
Abduction means moving away from the midline. In the arm, a good part comes from the scapula turning on the chest.
> tab=move;te=res
La rotazione esterna gira la punta del piede in fuori. Se dopo una caduta la gamba è più corta e girata così, pensa al femore rotto.
External rotation turns the toes outwards. If after a fall the leg is shorter and turned like this, think of a broken hip.
> tab=move;te=cir
La circonduzione disegna un cono. Non è una rotazione: è la somma dei movimenti in avanti, in fuori, indietro e in dentro.
Circumduction draws a cone. It is not a rotation: it is the sum of movements forwards, out, backwards and in.
> tab=move;te=add
Dopo una protesi d'anca, secondo la via usata, si evitano flessione oltre i novanta gradi, adduzione e rotazione interna. Il cuscino fra le gambe serve a questo.
After a hip replacement, depending on the approach, you avoid flexion beyond ninety degrees, adduction and internal rotation. That is what the pillow between the legs is for.

# Tre articolazioni speciali | Three special joints
> tab=move;mv=jop
La mandibola ha due tempi. All'inizio il condilo ruota soltanto. Poi scivola in avanti insieme al suo disco, e la bocca si apre del tutto.
The jaw has two stages. At first the condyle only rotates. Then it glides forward with its disc, and the mouth opens fully.
> tab=all;j=atm
Per questo le tabelle la chiamano ginglimo e altri testi condilartrosi. All'esame descrivi i due tempi. Se resta bloccata aperta, non tirarla: chiama il medico.
That is why tables call it a hinge and other texts a condylar joint. In the exam describe the two stages. If it locks open, do not pull it: call the doctor.
> tab=all;j=int
La colonna unisce due tipi. Davanti i dischi, che sono sinfisi. Dietro le faccette, che sono artrodie.
The spine combines two types. In front the discs, which are symphyses. Behind the facets, which are plane joints.
> tab=move;mv=bre
Il torace respira con le articolazioni delle coste. Se dopo un intervento fanno male, il respiro si accorcia. Prima il dolore, poi il respiro profondo.
The chest breathes through the rib joints. If they hurt after surgery, breathing becomes shallow. First the pain, then the deep breaths.

# Varo, valgo e artrosi | Varus, valgus and osteoarthritis
> tab=syn;sy=hip;hip=128
Guarda l'angolo fra collo e corpo del femore. Normale vuol dire fra centoventi e centotrentacinque gradi.
Look at the angle between neck and shaft of the femur. Normal means between one hundred and twenty and one hundred and thirty-five degrees.
> tab=syn;sy=hip;hip=108
Sotto i centoventi è anca vara. Il collo è quasi orizzontale e la gamba si accorcia.
Below one hundred and twenty it is coxa vara. The neck is almost horizontal and the leg gets shorter.
> tab=syn;sy=hip;hip=148
Sopra i centotrentacinque è anca valga. Il collo è quasi verticale e la gamba si allunga.
Above one hundred and thirty-five it is coxa valga. The neck is almost vertical and the leg gets longer.
> tab=syn;sy=knee;knee=-16
Nel ginocchio guarda le gambe. Varo: ginocchia distanti, gambe a O. Il peso cade all'interno.
In the knee look at the legs. Varus: knees apart, bow legs. The weight falls on the inside.
> tab=syn;sy=knee;knee=16
Valgo: ginocchia che si toccano, gambe a X. Il peso cade all'esterno.
Valgus: knees touching, knock knees. The weight falls on the outside.
> tab=syn;sy=wear;wear=70
In tutti i casi il carico è storto. Cartilagine e legamenti si usurano prima: è l'artrosi, con il dolore. L'articolazione si muove, ma non in condizioni ideali.
In every case the load is off. Cartilage and ligaments wear out sooner: it is osteoarthritis, with pain. The joint moves, but not in ideal conditions.

# Quante sono, e come ripassare | How many, and how to review
> tab=all;r=0;f=0
Quante sono in tutto? Dipende da come conti. Qui contiamo ogni unione fra due ossa in un adulto, a destra e a sinistra. La scheda a lato dice il totale e la regola.
How many are there in all? It depends on how you count. Here we count every union between two bones in an adult, right and left. The card beside gives the total and the rule.
> tab=all;f=0;r=man
Scegli una zona e clicca i punti uno per uno. Nella mano, in pochi centimetri, trovi quattro tipi diversi.
Choose a region and click the dots one by one. In the hand, within a few centimetres, you find four different types.
> tab=train;ts=cls
Poi mettiti alla prova. Leggi il nome e di' il tipo. Se sbagli, guarda la forma dei capi.
Then test yourself. Read the name and say the type. If you get it wrong, look at the shape of the ends.
> tab=tree;nt=course;nd=syn
Per l'esame tieni a mente due domande. C'è una cavità? Se no, che tessuto c'è? Se sì, come si muove? Tutto il resto viene da qui.
For the exam keep two questions in mind. Is there a cavity? If not, which tissue is there? If yes, how does it move? Everything else follows from here.
`);

OALecture.group('ty', 'Un tipo alla volta | One type at a time');
OALecture.add('syn', 'Le sinartrosi | Synarthroses', `
# Unite senza spazio | Joined without a space
> tab=tree;nt=course;nd=syn
Una sinartrosi unisce due ossa senza lasciare spazio. Al posto della cavità c'è un tessuto continuo. Il nome del tipo dipende da quel tessuto.
A synarthrosis joins two bones without leaving a space. Instead of a cavity there is continuous tissue. The name of the type depends on that tissue.
> tab=all;r=0;f=sin
Accendiamole tutte. Quasi tutte sono nel cranio, poi ci sono i dischi della colonna, le cartilagini delle coste e il pube.
Let us light them all. Almost all are in the skull, then there are the discs of the spine, the rib cartilages and the pubis.
# Tessuto fibroso: sindesmosi | Fibrous tissue: syndesmosis
> tab=type;ty=sut;st=ser
Prima famiglia: le suture. Ci sono quattro forme. Quella a denti, come la coronale e la sagittale, è la più robusta.
First family: the sutures. There are four shapes. The toothed one, like the coronal and the sagittal, is the strongest.
> tab=type;ty=sut;st=squ
Quella squamosa ha i margini a sbieco: il temporale copre il parietale. Lì sotto passa l'arteria meningea media. Per questo un colpo alla tempia va sorvegliato.
The squamous one has bevelled edges: the temporal bone overlaps the parietal. The middle meningeal artery runs beneath. That is why a blow to the temple must be watched.
> tab=type;ty=sut;st=pla
Quella armonica ha margini lisci, come fra le due ossa del naso.
The plane one has smooth edges, as between the two nasal bones.
> tab=type;ty=sut;st=inc
Infine la schindilesi: una cresta dentro un solco. La trovi fra sfenoide e vomere, in fondo al naso.
Finally schindylesis: a ridge in a groove. You find it between sphenoid and vomer, deep in the nose.
> tab=syn;sy=fon;age=1
Nel lattante le suture sono ancora aperte, e agli incroci ci sono le fontanelle. Toccale con il bambino tranquillo. Infossate o tese dicono cose diverse, e vanno riferite.
In infants the sutures are still open, and at the crossings there are the fontanelles. Feel them with the child calm. Sunken or tense they mean different things, and must be reported.
> tab=type;ty=gom;pull=0.7
Seconda famiglia: la gonfosi. È il dente nel suo alveolo. Il legamento parodontale lo tiene sospeso, e ammortizza ogni morso.
Second family: the gomphosis. It is the tooth in its socket. The periodontal ligament holds it suspended, and cushions every bite.
> tab=type;ty=sdm;pull=0.7
Terza famiglia: la sindesmosi in senso stretto. Una membrana larga unisce radio e ulna, un'altra tibia e fibula.
Third family: the syndesmosis in the strict sense. A wide membrane joins radius and ulna, another joins tibia and fibula.
> tab=all;j=tfd
In basso, sopra la caviglia, tibia e fibula sono strette da legamenti forti. Se si stirano è una distorsione alta: guarisce più lentamente delle altre.
Lower down, above the ankle, tibia and fibula are held tight by strong ligaments. If they are stretched it is a high sprain: it heals more slowly than the others.
> tab=all;j=mia
La membrana dell'avambraccio divide anche i muscoli in logge chiuse. Se sotto un gesso il dolore cresce, e le dita sono fredde o formicolano, chiama subito il medico.
The membrane of the forearm also divides the muscles into closed compartments. If pain grows under a cast, and the fingers are cold or tingling, call the doctor at once.
# Cartilagine: sincondrosi e sinfisi | Cartilage: synchondrosis and symphysis
> tab=type;ty=scd
La cartilagine ialina fa la sincondrosi. Nell'adulto la vedi fra la prima costa e lo sterno, e fra ogni costa e la sua cartilagine.
Hyaline cartilage makes the synchondrosis. In adults you see it between the first rib and the sternum, and between each rib and its cartilage.
> tab=all;j=epi
Nel bambino è dappertutto: le ossa lunghe crescono proprio lì. È un punto debole. Un dolore vicino all'articolazione dopo un trauma, nel bambino, va controllato.
In children it is everywhere: long bones grow right there. It is a weak spot. Pain near a joint after an injury, in a child, must be checked.
> tab=type;ty=sym;pull=0.9
La fibrocartilagine fa la sinfisi. È un disco robusto che cede un poco. Lo trovi nel pube e fra i corpi delle vertebre.
Fibrocartilage makes the symphysis. It is a tough disc that gives a little. You find it in the pubis and between the vertebral bodies.
> tab=all;j=int
I dischi della colonna sono ventitré. Hanno un anello fibroso fuori e un nucleo morbido dentro. La sera sei un po' più basso, perché hanno perso acqua.
There are twenty-three spinal discs. They have a fibrous ring outside and a soft nucleus inside. In the evening you are slightly shorter, because they have lost water.
> tab=all;j=mst
Anche fra manubrio e corpo dello sterno c'è una sinfisi. La senti come un rilievo sotto le dita: di fianco parte la seconda costa. Da lì conti gli spazi per mettere gli elettrodi.
Between the manubrium and the body of the sternum there is a symphysis too. You feel it as a ridge under your fingers: beside it is the second rib. From there you count the spaces to place the electrodes.
> tab=tree;nt=motion;nd=mv1
Se un libro parla di anfiartrosi, sta guardando il movimento. Le sinfisi si muovono poco, e quindi finiscono lì. Il tessuto però resta lo stesso, e anche la tua risposta.
If a book talks about amphiarthroses, it is looking at movement. Symphyses move a little, so they end up there. The tissue is still the same, though, and so is your answer.
# Osso: sinostosi | Bone: synostosis
> tab=type;ty=sos
Quando il tessuto in mezzo diventa osso, è una sinostosi. È la fine normale di molte sincondrosi.
When the tissue between becomes bone, it is a synostosis. It is the normal end of many synchondroses.
> tab=all;j=sos
Il sacro nasce come cinque vertebre separate e diventa un pezzo solo. Lo stesso fanno ileo, ischio e pube.
The sacrum starts as five separate vertebrae and becomes a single piece. Ilium, ischium and pubis do the same.
> tab=syn;sy=fon;age=18
Anche le suture, con gli anni, possono chiudersi così. Se succede troppo presto, la testa cresce storta. Per questo nel lattante si misura la circonferenza a ogni controllo.
Over the years sutures can close this way too. If it happens too early, the head grows misshapen. That is why in infants the circumference is measured at every check.
> tab=tree;nt=course;nd=syn
Riassumiamo. Fibroso, sindesmosi. Cartilagine ialina, sincondrosi. Fibrocartilagine, sinfisi. Osso, sinostosi.
Let us sum up. Fibrous, syndesmosis. Hyaline cartilage, synchondrosis. Fibrocartilage, symphysis. Bone, synostosis.
`, { g: 'ty', goal: 'Riconoscere le quattro sinartrosi dal tessuto che le unisce | Recognise the four synarthroses from the tissue that joins them', ask: `
? Quale tessuto unisce il pube destro e il sinistro? | Which tissue joins the right and left pubis?
+ Fibrocartilagine | Fibrocartilage
- Cartilagine ialina | Hyaline cartilage
- Tessuto osseo | Bone tissue
= È una sinfisi: il suo disco è di fibrocartilagine. | It is a symphysis: its disc is fibrocartilage.
> tab=type;ty=sym;pull=0.9
? La membrana fra tibia e fibula che articolazione è? | What kind of joint is the membrane between tibia and fibula?
+ Una sindesmosi | A syndesmosis
- Una sincondrosi | A synchondrosis
- Una sinostosi | A synostosis
= Il tessuto è fibroso. | The tissue is fibrous.
> tab=type;ty=sdm
? Che cosa diventa una cartilagine di accrescimento a fine crescita? | What does a growth plate become at the end of growth?
+ Una sinostosi | A synostosis
- Una sinfisi | A symphysis
- Una diartrosi | A diarthrosis
= La cartilagine viene sostituita da osso. | The cartilage is replaced by bone.
> tab=type;ty=sos
! Il lattante che non mangia | The infant who does not feed
Un bambino di sei mesi ha vomitato tutta la notte. È stanco e i pannolini sono asciutti. | A six-month-old has vomited all night. The baby is tired and the nappies are dry.
? Come ti aspetti la fontanella anteriore? | How do you expect the anterior fontanelle to be?
+ Infossata | Sunken
- Già chiusa | Already closed
- Tesa e sporgente | Tense and bulging
= Manca acqua: la fontanella si abbassa. A sei mesi è ancora aperta. | Water is missing: the fontanelle drops. At six months it is still open.
> tab=syn;sy=fon;age=6
` });

OALecture.add('one', 'Artrodie e ginglimi | Plane, hinge and pivot joints', `
# Artrodie | Plane joints
> tab=type;ty=pla;u=0.9,0
Cominciamo da quella che scivola. Nell'artrodia le superfici sono quasi piatte. Una scorre sull'altra di pochi millimetri, in più direzioni.
Let us start with the one that glides. In the plane joint the surfaces are almost flat. One slides on the other by a few millimetres, in several directions.
> tab=type;ty=pla;u=0,0.9
Non c'è un asse fisso, e i legamenti la fermano presto. Da sola fa poco. In gruppo fa molto.
There is no fixed axis, and the ligaments stop it early. Alone it does little. In a group it does a lot.
> tab=all;r=0;f=pla
Sono il tipo più numeroso fra le diartrosi. Le vedi dietro le vertebre, lungo le coste, nel carpo e nel tarso.
They are the most numerous type among the diarthroses. You see them behind the vertebrae, along the ribs, in the carpus and tarsus.
> tab=all;j=sil
Un caso particolare è la sacro-iliaca. È robusta e si muove di pochissimo, ma porta il peso del tronco alle gambe. In gravidanza cede di più: girarsi nel letto a ginocchia unite fa meno male.
A special case is the sacroiliac. It is strong and moves very little, but it carries the weight of the trunk to the legs. In pregnancy it gives more: turning in bed with knees together hurts less.
> tab=move;mv=tla
Quando ti pieghi di lato, decine di faccette scivolano insieme. Dopo ore a letto si irrigidiscono: muovi la persona a piccoli passi.
When you bend sideways, dozens of facets glide together. After hours in bed they stiffen: move the person in small steps.
> tab=all;j=acr
Anche l'acromion-clavicolare è un'artrodia. Dopo una caduta sulla spalla la clavicola può sporgere, e se la premi torna giù come un tasto di pianoforte.
The acromioclavicular is a plane joint too. After a fall on the shoulder the clavicle may stick up, and if you press it, it goes down like a piano key.
# Ginglimo angolare | Hinge joint
> tab=type;ty=gin;u=-0.9
Il ginglimo angolare si chiama anche troclea. Un rocchetto gira dentro una gola, attorno a un solo asse.
The hinge joint is also called ginglymus. A spool turns in a groove, about a single axis.
> tab=move;te=fle
Flessione: l'angolo si chiude. Nel gomito arriva a circa centoquarantacinque gradi.
Flexion: the angle closes. In the elbow it reaches about one hundred and forty-five degrees.
> tab=move;te=est
Estensione: l'angolo si apre. Un ginocchio tenuto a lungo sul cuscino la perde, e poi camminare diventa difficile.
Extension: the angle opens. A knee kept on a pillow for long loses it, and then walking becomes difficult.
> tab=move;te=pla
Anche la caviglia è un ginglimo. A letto il piede scende da solo in flessione plantare. Sostienilo ad angolo retto e muovilo ogni giorno.
The ankle is a hinge too. In bed the foot drops by itself into plantar flexion. Support it at a right angle and move it every day.
> tab=all;j=iph
Le interfalangee delle dita sono piccoli ginglimi. Una mano ferma si blocca in pochi giorni: fai muovere le dita libere.
The interphalangeal joints of the fingers are small hinges. A still hand stiffens in days: have the free fingers moved.
> tab=type;ty=gin;u=0.5
Un ginglimo non va mai di lato. Se lo forzi, si lesionano i legamenti collaterali. Quando sposti una persona, sostieni sopra e sotto l'articolazione.
A hinge never goes sideways. If you force it, the collateral ligaments are injured. When you move a person, support above and below the joint.
> tab=move;mv=kfl
Il ginocchio è il caso discusso. Lavora come un cardine, e le tabelle rispondono ginglimo. Ha però due condili tondi su due piatti, e quando è piegato lascia girare un poco la gamba.
The knee is the debated case. It works like a door hinge, and tables answer hinge. Yet it has two round condyles on two plateaus, and when bent it lets the leg turn a little.
> tab=move;mv=kro
Ecco la rotazione, con il ginocchio a novanta gradi. Da dritto non si può: i legamenti sono tesi e bloccano tutto. Per questo in piedi il ginocchio è stabile.
Here is the rotation, with the knee at ninety degrees. When straight it is not possible: the ligaments are tight and lock everything. That is why the knee is stable when you stand.
> tab=all;j=hul
Nel gomito guarda le due ossa accese: l'ulna abbraccia l'omero come una pinza. È questo incastro a permettere un movimento solo. Non lasciare il gomito appoggiato a lungo: dietro passa il nervo ulnare.
In the elbow look at the two lit bones: the ulna hugs the humerus like a clamp. This fit is what allows a single movement. Do not leave the elbow resting for long: the ulnar nerve runs behind it.
# Ginglimo laterale | Pivot joint
> tab=type;ty=tro;u=-0.9
Il ginglimo laterale ha anche lui un asse solo, ma lungo l'osso. Un perno gira dentro un anello. Si chiama anche trocoide.
The pivot joint also has a single axis, but along the bone. A peg turns in a ring. It is also called trochoid.
> tab=move;te=prn
Nell'avambraccio il radio gira attorno all'ulna. Pronazione: le due ossa si incrociano e il palmo va in giù.
In the forearm the radius turns about the ulna. Pronation: the two bones cross and the palm goes down.
> tab=move;te=sup
Supinazione: tornano parallele e il palmo va in su. Un trucco: supino, come chi porta la zuppa.
Supination: they become parallel again and the palm goes up. A trick: supinate, as if to hold soup.
> tab=move;mv=no
Nel collo il perno è il dente dell'epistrofeo. L'atlante gira attorno a lui per circa trenta o quaranta gradi per lato.
In the neck the peg is the dens of the axis. The atlas turns about it by about thirty to forty degrees each side.
> tab=all;j=aam
Un legamento trasverso tiene il dente lontano dal midollo. Se sospetti un trauma del collo, non ruotare la testa: tieni la persona ferma e in asse.
A transverse ligament keeps the dens away from the cord. If you suspect a neck injury, do not turn the head: keep the person still and in line.
> tab=tree;nt=course;nd=gin
Quindi: scivola, artrodia. Un asse e piega, ginglimo angolare. Un asse e gira, ginglimo laterale.
So: it glides, plane joint. One axis and it bends, hinge. One axis and it turns, pivot.
`, { g: 'ty', goal: 'Distinguere chi scivola, chi piega e chi gira | Tell apart what glides, what bends and what turns', ask: `
? Un perno che gira dentro un anello è… | A peg turning in a ring is…
+ un ginglimo laterale | a pivot joint
- un ginglimo angolare | a hinge joint
- un'articolazione piana | a plane joint
= L'asse corre lungo l'osso. | The axis runs along the bone.
> tab=type;ty=tro;u=0.9
? Le faccette delle vertebre sono… | The vertebral facets are…
+ artrodie | plane joints
- ginglimi | hinge joints
- sinfisi | symphyses
= Scivolano. La sinfisi è il disco, davanti. | They glide. The symphysis is the disc, in front.
> tab=type;ty=pla;u=0.9,0
? Quale movimento permette la caviglia vera e propria? | Which movement does the true ankle joint allow?
+ Su e giù: dorsale e plantare | Up and down: dorsal and plantar
- In dentro e in fuori: inversione | In and out: inversion
- Attorno alla gamba: rotazione | Around the leg: rotation
= È un ginglimo. L'inversione avviene sotto l'astragalo. | It is a hinge. Inversion happens below the talus.
> tab=move;mv=afl
! Il bambino tirato per mano | The child pulled by the hand
Una bimba di tre anni inciampa e la madre la trattiene per la mano. Ora piange e tiene il braccio fermo, con il palmo in giù. | A three-year-old girl trips and her mother holds her up by the hand. Now she cries and keeps the arm still, palm down.
? Quale articolazione può essersi spostata? | Which joint may have slipped?
+ Quella fra radio e ulna, in alto | The one between radius and ulna, above
- Quella fra radio e carpo, al polso | The one between radius and carpus, at the wrist
- Quella fra omero e scapola | The one between humerus and scapula
= La testa del radio scivola dal legamento anulare: è la pronazione dolorosa. La riduce chi è formato per farlo. | The radial head slips from the annular ligament: it is a pulled elbow. Someone trained puts it back.
> tab=all;j=rup
` });

OALecture.add('two', 'Condilartrosi, sella, enartrosi | Condylar, saddle, ball and socket', `
# Condilartrosi | Condylar joint
> tab=type;ty=con;u=0.8,0
Nella condilartrosi un capo ha la forma di un uovo e l'altro di una conca ovale. Il primo asse dà flessione ed estensione.
In the condylar joint one end is shaped like an egg and the other like an oval hollow. The first axis gives flexion and extension.
> tab=type;ty=con;u=0,0.9
Il secondo asse dà abduzione e adduzione. Un terzo non c'è: un ovale non può girare su se stesso dentro un ovale.
The second axis gives abduction and adduction. There is no third: an oval cannot spin inside an oval.
> tab=move;mv=wfl
Il polso è l'esempio da ricordare. Per un emogas lo estendi di poco, con un rotolino sotto.
The wrist is the example to remember. For an arterial sample you extend it slightly, with a small roll beneath.
> tab=move;mv=wra
Verso il pollice va poco, verso il mignolo un po' di più. Se unisci i due assi, la mano disegna un cerchio: è la circonduzione.
Towards the thumb it goes a little, towards the little finger a bit more. If you join the two axes, the hand draws a circle: it is circumduction.
> tab=move;mv=fsp
Anche le nocche sono condilartrosi. Oltre a piegarsi, allargano le dita. Sono il primo bersaglio dell'artrite reumatoide.
The knuckles are condylar joints too. Besides bending, they spread the fingers. They are the first target of rheumatoid arthritis.
> tab=move;mv=tex
Nel piede le metatarso-falangee si estendono a ogni passo. Un alluce rosso, caldo e intoccabile di notte fa pensare alla gotta.
In the foot the metatarsophalangeal joints extend at every step. A big toe that is red, hot and untouchable at night suggests gout.
> tab=all;j=aoc
Anche la testa poggia su due condilartrosi, fra occipite e atlante. Con loro fai il «sì». Per aprire la via aerea estendi la testa proprio qui, ma non se sospetti un trauma del collo.
The head too rests on two condylar joints, between occiput and atlas. With them you nod "yes". To open the airway you extend the head right here, but not if you suspect a neck injury.
# Sella | Saddle joint
> tab=type;ty=sel;u=0.8,0
La sella ha due assi, ma con una forma diversa. Ogni superficie è concava in un senso e convessa nell'altro.
The saddle has two axes, but a different shape. Each surface is concave one way and convex the other.
> tab=move;te=opp
Alla base del pollice la sella permette di portare il pollice davanti al palmo e di toccare il mignolo. È l'opposizione, il gesto che fa afferrare.
At the base of the thumb the saddle lets the thumb come in front of the palm and touch the little finger. It is opposition, the gesture that lets you grip.
> tab=all;j=cm1
Dopo i cinquant'anni si consuma spesso. Se una persona non riesce ad aprire i barattoli o i flaconi, pensa a questa articolazione.
After fifty it often wears out. If a person cannot open jars or medicine bottles, think of this joint.
> tab=move;mv=shr
Per molti testi è a sella anche la sterno-clavicolare. Ha un disco, e guida la spalla quando sale, scende, va avanti e indietro.
For many texts the sternoclavicular is a saddle too. It has a disc, and guides the shoulder as it goes up, down, forwards and backwards.
# Enartrosi | Ball and socket
> tab=type;ty=ena;u=0.8,0,0
L'enartrosi è una sfera in una coppa. Primo asse: avanti e indietro.
The ball and socket is a ball in a cup. First axis: forwards and backwards.
> tab=type;ty=ena;u=0,0.9,0
Secondo asse: in fuori e in dentro.
Second axis: out and in.
> tab=type;ty=ena;u=0,0,0.9
Terzo asse: la rotazione. È quello che manca a tutte le altre.
Third axis: rotation. It is the one all the others lack.
> tab=move;mv=sfl
La spalla porta il braccio fin sopra la testa. Non lo fa da sola: anche la scapola gira. Per questo, quando muovi il braccio di una persona, accompagna la scapola.
The shoulder brings the arm up above the head. It does not do so alone: the scapula turns too. So, when you move a person's arm, guide the scapula.
> tab=all;j=gom2
La sua coppa è piccola e bassa, e il labbro la allarga appena. Non sollevare mai una persona per le braccia, soprattutto dopo un ictus.
Its cup is small and shallow, and the labrum widens it only slightly. Never lift a person by the arms, especially after a stroke.
> tab=move;mv=abd
In fuori il braccio sale con lo stesso trucco: una parte la fa l'omero, una parte la scapola. Se la spalla è dolente o bloccata, fermati al primo dolore e riferiscilo.
Sideways the arm rises with the same trick: part is done by the humerus, part by the scapula. If the shoulder is sore or stuck, stop at the first pain and report it.
> tab=move;mv=hfl
L'anca ha una coppa profonda. Si flette molto, fino a circa centotrenta gradi, ma si estende poco.
The hip has a deep cup. It flexes a lot, up to about one hundred and thirty degrees, but extends little.
> tab=move;mv=hro
Ecco la rotazione dell'anca: guarda la punta del piede. In dentro è interna, in fuori è esterna. Una gamba più corta e girata in fuori dopo una caduta va immobilizzata e segnalata subito.
Here is the rotation of the hip: watch the toes. Inwards is internal, outwards is external. A shorter leg turned outwards after a fall must be kept still and reported at once.
> tab=syn;sy=hip;hip=128
Conta anche l'angolo del collo del femore. Se è fuori misura, vara o valga, la sfera lavora storta nella coppa, e con gli anni la cartilagine si consuma.
The angle of the femoral neck matters too. If it is off, vara or valga, the ball works crookedly in the cup, and over the years the cartilage wears out.
> tab=tree;nt=course;nd=ena
Riassumiamo. Due assi con un uovo, condilartrosi. Due assi con due selle, sella. Tre assi con una sfera, enartrosi.
Let us sum up. Two axes with an egg, condylar. Two axes with two saddles, saddle. Three axes with a ball, ball and socket.
`, { g: 'ty', goal: 'Contare gli assi e riconoscere la forma | Count the axes and recognise the shape', ask: `
? Quale movimento distingue l'enartrosi dalla condilartrosi? | Which movement sets ball and socket apart from condylar joints?
+ La rotazione | Rotation
- La flessione | Flexion
- L'abduzione | Abduction
= È il terzo asse. | It is the third axis.
> tab=type;ty=ena;u=0,0,0.9
? La trapezio-metacarpale del pollice è… | The carpometacarpal joint of the thumb is…
+ a sella | a saddle joint
- a perno | a pivot joint
- a sfera | a ball and socket
= Due selle incrociate, due assi. | Two crossed saddles, two axes.
> tab=type;ty=sel;u=0.5,0.6
? Quale di queste è una condilartrosi? | Which of these is a condylar joint?
+ Il polso | The wrist
- L'anca | The hip
- Il gomito | The elbow
= L'anca è un'enartrosi, il gomito un ginglimo. | The hip is a ball and socket, the elbow a hinge.
> tab=all;j=rca
! La spalla dopo l'ictus | The shoulder after the stroke
Un uomo ha il braccio sinistro paralizzato e molle da una settimana. Devi metterlo seduto. | A man's left arm has been paralysed and floppy for a week. You must sit him up.
? Che cosa eviti? | What do you avoid?
+ Tirarlo per il braccio | Pulling him by the arm
- Sostenere il tronco | Supporting the trunk
- Appoggiare il braccio | Resting the arm
= Senza muscoli la spalla ha solo la capsula: si sposta e fa male per mesi. | Without muscles the shoulder has only its capsule: it slips and hurts for months.
> tab=all;j=gom2
` });

OALecture.add('shoulder', 'La spalla, dall\'inizio alla fine|The shoulder, from start to finish', `
# Libera e instabile | Free and unstable
> j sh;reset;view front
Benvenuto. In questa lezione vediamo tutta la spalla: ossa, muscoli, movimento, traumi, interventi e assistenza. Il modello si muove mentre parlo. Puoi fermarmi in qualsiasi momento.
Welcome. In this lecture we see the whole shoulder: bones, muscles, movement, injuries, surgery and nursing care. The model moves while I speak. You can pause me at any time.
> view front .95;pose sh 160,40,0,20 3000
La spalla è l'articolazione che si muove di più. Porta la mano sopra la testa, dietro la schiena, sulla spalla opposta. Il prezzo è la stabilità: è anche quella che si lussa più spesso.
The shoulder is the joint that moves most. It takes the hand above the head, behind the back, to the opposite shoulder. The price is stability: it is also the one that dislocates most often.
> view front;pose sh 0,0,0,0 2000
Tieni a mente questo contrasto. L'anca è una palla dentro una coppa profonda. La spalla è una palla appoggiata su un piattino. Se resta al suo posto, il merito è dei muscoli.
Keep this contrast in mind. The hip is a ball inside a deep cup. The shoulder is a ball resting on a saucer. If it stays in place, the credit goes to the muscles.

# Tre ossa, quattro giunture | Three bones, four joints
> j sh;reset;hl humerus,scapula,clavicle;view front
Tre ossa: omero, scapola, clavicola. La clavicola è l'unico ponte osseo tra il braccio e il tronco. Tutto il resto è appeso ai muscoli.
Three bones: humerus, scapula, clavicle. The clavicle is the only bony bridge between arm and trunk. Everything else hangs from muscles.
> hl humerus,scapula;view lat
La giuntura principale è fra la testa dell'omero e la glenoide, una piccola conca della scapola. La testa è circa tre volte più grande della conca.
The main joint is between the head of the humerus and the glenoid, a small hollow of the scapula. The head is about three times larger than the hollow.
> hl clavicle,scapula;view top
Le altre due sono ai capi della clavicola: una con lo sterno, l'altra con l'acromion, il tetto osseo che senti in cima alla spalla.
The other two are at the ends of the clavicle: one with the sternum, the other with the acromion, the bony roof you feel at the top of the shoulder.
> hl scapula,thorax;view back
La quarta non è una vera articolazione. La scapola scivola sulle costole, tenuta solo dai muscoli. Senza questo scivolamento il braccio si fermerebbe poco sopra l'orizzontale.
The fourth is not a true joint. The scapula glides on the ribs, held only by muscles. Without this gliding the arm would stop just above horizontal.
> only ossa,cart,labbro;trasp .5;hl labrumSh;view lat
Intorno alla conca c'è un bordo elastico, il cercine. Rende il piattino un po' più profondo. Quando la spalla si lussa, è spesso lui a strapparsi.
Around the hollow is an elastic rim, the labrum. It makes the saucer a little deeper. When the shoulder dislocates, it is often what tears.
> all;trasp 1;show capsula;hl capsSh;view front
La capsula che avvolge tutto è larga e molle, soprattutto in basso. A braccio abbassato fa delle pieghe. Se il braccio resta fermo a lungo, quelle pieghe si incollano: ecco perché una spalla immobile si irrigidisce così in fretta.
The capsule wrapped around it all is wide and loose, above all below. With the arm down it forms folds. If the arm stays still for long, those folds stick: that is why an immobile shoulder stiffens so quickly.

# I muscoli che tengono e quelli che muovono | Muscles that hold and muscles that move
> j sh;reset;only ossa,cuffia;view back
La cuffia dei rotatori: quattro muscoli che partono dalla scapola e stringono la testa dell'omero. Il loro primo compito non è muovere, ma tenere la palla al centro.
The rotator cuff: four muscles that start from the scapula and grip the head of the humerus. Their first task is not to move, but to keep the ball centred.
> hl supra;view top
Il sovraspinato passa sotto l'acromion, in uno spazio stretto. Aiuta ad alzare il braccio di lato. È quello che si rompe più spesso.
The supraspinatus passes under the acromion, in a narrow space. It helps raise the arm sideways. It is the one that tears most often.
> hl infra,tmin;view back;pose sh 0,0,50,90 2500
Dietro, sottospinato e piccolo rotondo girano il braccio in fuori. È il gesto di aprire una giacca.
Behind, infraspinatus and teres minor turn the arm outwards. It is the gesture of opening a jacket.
> hl subsc;view front;pose sh 0,0,-60,90 2500
Davanti, il sottoscapolare lo gira in dentro. È il più forte dei quattro.
In front, the subscapularis turns it inwards. It is the strongest of the four.
> show muscoli;hl delt;pose sh 0,90,0,20 2500;view lat
Sopra c'è il deltoide, il motore. Da solo tirerebbe l'omero in alto, contro il tetto. La cuffia lo tiene giù. Quando la cuffia è rotta, la testa sale e la spalla fa male.
On top is the deltoid, the engine. Alone it would pull the humerus up, against the roof. The cuff keeps it down. When the cuff is torn, the head rises and the shoulder hurts.
> pose sh 0,0,0,0 1500;hl biceps;view front
Il capo lungo del bicipite attraversa l'articolazione e scende in un solco dell'omero. Se si rompe, il muscolo si accorcia e nel braccio compare una palla. Fa impressione, ma spesso nell'anziano non si opera.
The long head of the biceps crosses the joint and runs down a groove in the humerus. If it tears, the muscle shortens and a ball appears in the arm. It looks alarming, but in older people it is often not operated on.

# Nervi, vasi e iniezione nel deltoide | Nerves, vessels and the deltoid injection
> j sh;reset;show nervi;hl axn;view back
Il nervo ascellare gira dietro il collo dell'omero, cinque o sette centimetri sotto l'acromion. Muove il deltoide e sente la pelle sopra di lui.
The axillary nerve turns behind the neck of the humerus, five to seven centimetres below the acromion. It moves the deltoid and feels the skin over it.
> view lat
Per questo, dopo ogni trauma della spalla, tocca la pelle sul lato del braccio e chiedi se sente come dall'altra parte. Poi controlla la mano: polso radiale, colore, calore, dita che si aprono e si chiudono.
So after any shoulder injury, touch the skin on the side of the arm and ask if it feels the same as the other side. Then check the hand: radial pulse, colour, warmth, fingers opening and closing.
> show muscoli;hl delt
Lo stesso nervo decide dove fai l'iniezione intramuscolare. Il punto giusto è nel centro del deltoide, due o tre dita sotto l'acromion. Troppo in alto entri nella borsa o nell'articolazione. Troppo in basso o indietro ti avvicini ai nervi.
The same nerve decides where you give the intramuscular injection. The right spot is the centre of the deltoid, two or three fingers below the acromion. Too high and you enter the bursa or the joint. Too low or too far back and you get close to the nerves.
> hl -
Scopri tutta la spalla, non solo un pezzetto sotto la manica. Senti l'osso, misura con le dita, braccio rilassato lungo il fianco. Per volumi grandi il deltoide non va bene.
Uncover the whole shoulder, not just a patch below the sleeve. Feel the bone, measure with your fingers, arm relaxed at the side. For large volumes the deltoid is not suitable.

# Come si alza un braccio | How an arm is raised
> j sh;reset;view back;pose sh 0,30,0,0 2000
Guarda la scapola. Nei primi trenta gradi si muove quasi solo l'omero.
Watch the scapula. In the first thirty degrees almost only the humerus moves.
> pose sh 0,90,0,0 3000
Poi la scapola comincia a ruotare. Per ogni due gradi dell'omero, uno lo fa lei. È il ritmo scapolo-omerale.
Then the scapula begins to rotate. For every two degrees of the humerus, it does one. This is the scapulohumeral rhythm.
> view back .95;pose sh 0,170,40,0 3000
In cima l'omero deve anche girare in fuori, altrimenti la sua sporgenza sbatterebbe contro il tetto. Prova: alza il braccio di lato con il palmo in giù, poi con il palmo in su. Nel secondo caso sali di più.
At the top the humerus must also turn outwards, otherwise its bump would hit the roof. Try it: raise your arm sideways with the palm down, then with the palm up. The second way goes higher.
> view back;pose sh 0,60,0,0 2000
Chi ha dolore alza tutta la spalla verso l'orecchio per compensare. È un segno che vedi mentre si veste, prima di qualsiasi test.
A person in pain hikes the whole shoulder towards the ear to compensate. It is a sign you see while they dress, before any test.
> pose sh 0,30,-30,90 1500;view front
E impara a trattare bene una spalla debole, per esempio dopo un ictus. Mai tirare il paziente per il braccio o sotto l'ascella. Sostieni il braccio con un cuscino, da seduto e a letto. La spalla paralizzata scende e si danneggia facilmente.
And learn to respect a weak shoulder, for example after a stroke. Never pull the patient by the arm or under the armpit. Support the arm with a pillow, sitting and in bed. A paralysed shoulder sags and is easily harmed.

# La lussazione | Dislocation
> j sh;reset;pose sh 0,90,80,90 2500;view front
Braccio in alto e ruotato in fuori, come per lanciare. Una spinta all'indietro, e la testa scappa davanti. È il novantacinque per cento delle lussazioni.
Arm up and turned out, as if to throw. A push backwards, and the head escapes forwards. This is ninety five per cent of dislocations.
> inj luss_ant
La spalla perde la sua curva e diventa squadrata. La persona tiene il braccio un po' staccato dal corpo, con l'altra mano, e non vuole che lo tocchi. Ascoltala: non farle togliere la maglia, tagliala o lasciala.
The shoulder loses its curve and looks square. The person holds the arm slightly away from the body, with the other hand, and does not want it touched. Listen to them: do not make them take off the shirt, cut it or leave it.
> hl axn;show nervi
Prima della riduzione controlla e scrivi: sensibilità sopra il deltoide, polso, mano. Poi si fa la radiografia, si dà l'analgesia o la sedazione, si riduce. Dopo, gli stessi controlli e un'altra radiografia.
Before reduction check and write down: feeling over the deltoid, pulse, hand. Then comes the X-ray, pain relief or sedation, and reduction. Afterwards, the same checks and another X-ray.
> hl labrumSh;only ossa,labbro;trasp .5;view lat
Uscendo, la testa può strappare il cercine, lesione di Bankart, e ammaccarsi dietro, lesione di Hill-Sachs. Nei più giovani per questo la lussazione torna spesso. Dopo i quarant'anni, invece, pensa a una cuffia rotta se il braccio non si alza.
On its way out the head can tear the labrum, a Bankart lesion, and dent itself at the back, a Hill-Sachs lesion. That is why in the young dislocation often returns. After forty, think of a torn cuff if the arm does not rise.
> all;trasp 1;hl -;inj luss_post;view top
La lussazione posteriore è rara e sfugge. Pensa a lei dopo una crisi convulsiva o una scossa elettrica, se il braccio resta girato in dentro e non ruota in fuori.
Posterior dislocation is rare and gets missed. Think of it after a seizure or an electric shock, if the arm stays turned in and will not rotate out.
> heal;reset;pose sh 0,0,-40,90 1500;view front
Poi il tutore, per il tempo deciso dal medico. Insegna subito a muovere dita, polso e gomito più volte al giorno, e a lavare e asciugare l'ascella senza alzare il braccio.
Then the sling, for the time the doctor decides. Teach at once how to move fingers, wrist and elbow several times a day, and to wash and dry the armpit without raising the arm.

# Le fratture | Fractures
> j sh;reset;inj frac_neck;view front
Una persona anziana cade e batte la spalla: si rompe il collo dell'omero. Dopo due o tre giorni compare un enorme livido che scende fino al gomito e al torace. Avvisala prima, così non si spaventa.
An older person falls and hits the shoulder: the neck of the humerus breaks. After two or three days a huge bruise appears, running down to the elbow and chest. Warn them first, so they are not frightened.
> show nervi;hl axn;view back
Il nervo ascellare è proprio lì accanto. Controlla sensibilità e polso. La maggior parte di queste fratture guarisce senza intervento, con un tutore.
The axillary nerve is right beside it. Check feeling and pulse. Most of these fractures heal without surgery, in a sling.
> hl -;heal;test codman
Appena permesso si comincia con i pendoli: busto in avanti, braccio che dondola rilassato. Nell'anziano la rigidità è un nemico peggiore della frattura.
As soon as it is allowed, start with pendulum swings: trunk forward, arm hanging and swinging relaxed. In older people stiffness is a worse enemy than the fracture.
> heal;reset;inj frac_clav;view front
La clavicola si rompe di solito in mezzo, cadendo sulla spalla. Il pezzo interno sale, l'altro scende con il peso del braccio. Guarda la pelle: se è bianca e tesa sulla punta dell'osso, segnala.
The clavicle usually breaks in the middle, from a fall on the shoulder. The inner piece rises, the other drops with the weight of the arm. Look at the skin: if it is white and stretched over the tip of bone, report it.
> -
Se dopo un trauma forte al torace c'è anche affanno, pensa al polmone, che sta subito sotto. Conta gli atti respiratori e misura la saturazione.
If after a hard blow to the chest there is also breathlessness, think of the lung, just beneath. Count the breaths and measure saturation.
> heal;reset;inj acrom;view front
Qui invece hanno ceduto i legamenti fra clavicola e acromion. In cima alla spalla c'è un gradino. Quasi sempre basta il tutore.
Here instead the ligaments between clavicle and acromion have failed. There is a step at the top of the shoulder. A sling is almost always enough.

# La spalla che fa male da mesi | The shoulder that has hurt for months
> j sh;reset;inj impingement;view front;pose sh 0,95,0,0 3000
Sotto il tetto dell'acromion il sovraspinato e la sua borsa hanno poco spazio. Alzando il braccio fa male fra sessanta e centoventi gradi, poi passa: è l'arco doloroso. Di notte non si riesce a dormire su quel fianco.
Under the acromial roof the supraspinatus and its bursa have little room. Raising the arm hurts between sixty and a hundred and twenty degrees, then passes: this is the painful arc. At night it is impossible to sleep on that side.
> pose sh 0,0,0,0 1500
La prima cura è l'esercizio guidato, che rinforza la cuffia e i muscoli della scapola. L'infiltrazione aiuta a dormire e a cominciare. Se la persona ha il diabete, il cortisone può alzare la glicemia per giorni.
The first treatment is guided exercise, which strengthens the cuff and the muscles of the scapula. An injection helps to sleep and to start. If the person has diabetes, the steroid can raise blood glucose for days.
> inj cuffia;test dropArm
Quando il tendine si rompe del tutto, il braccio portato in alto cade di colpo. Dopo i settant'anni molte cuffie sono rotte e non danno alcun disturbo: si cura la persona, non l'immagine.
When the tendon tears completely, the raised arm drops suddenly. After seventy many cuffs are torn and cause no trouble: treat the person, not the picture.
> heal;reset;inj frozen;show capsula;view front
Spalla congelata. La capsula si ritira e il braccio non si muove più, neppure se lo muovi tu. Il primo movimento che si perde è la rotazione in fuori. È più frequente con il diabete. Dura uno o due anni, ma di solito guarisce.
Frozen shoulder. The capsule shrinks and the arm no longer moves, not even if you move it. The first movement lost is outward rotation. It is more common with diabetes. It lasts one or two years, but usually heals.
> heal;reset;view front
E ricorda che il dolore alla spalla può venire da altrove. Dal cuore, se c'è peso al petto, sudore, affanno. Dal collo, se scende fino alle dita. Dalla colecisti o dal diaframma, dopo un intervento all'addome.
And remember that shoulder pain can come from elsewhere. From the heart, if there is chest pressure, sweating, breathlessness. From the neck, if it runs to the fingers. From the gallbladder or the diaphragm, after abdominal surgery.

# Protesi e assistenza | Replacement and care
> j sh;reset;impl anatomic;view front
Se la cartilagine è consumata ma la cuffia è sana, la protesi copia l'anatomia: una calotta sull'omero e una coppa sulla scapola.
If the cartilage is worn but the cuff is healthy, the replacement copies the anatomy: a cap on the humerus and a cup on the scapula.
> impl reverse;show muscoli;hl delt;pose sh 0,90,0,20 3000
Se la cuffia non c'è più si invertono le parti: palla sulla scapola, coppa sull'omero. Così il deltoide riesce ad alzare il braccio da solo.
If the cuff is gone, the parts are swapped: ball on the scapula, cup on the humerus. This way the deltoid can raise the arm alone.
> hl -;pose sh -40,-10,-80,90 3000;view back
Questa è la posizione da evitare nelle prime settimane: mano dietro la schiena. Significa niente mano nella tasca posteriore, niente reggiseno allacciato dietro, niente spinta con quel braccio per alzarsi.
This is the position to avoid in the first weeks: hand behind the back. It means no hand in the back pocket, no bra fastened behind, no pushing up with that arm to stand.
> pose sh 0,15,-20,90 2000;view front
Dopo un intervento spesso il braccio è addormentato dal blocco nervoso. La persona non lo sente e non lo controlla: proteggilo, sostienilo, e comincia l'analgesico prima che il blocco finisca. Se manca il respiro, avvisa: il blocco può addormentare anche il diaframma da quel lato.
After surgery the arm is often numb from the nerve block. The person cannot feel or control it: protect it, support it, and start pain relief before the block wears off. If they are short of breath, report it: the block can also numb the diaphragm on that side.
> -
Controlla la mano a ogni giro: colore, calore, polso, dita. Per dormire, meglio semiseduti, con un cuscino dietro il gomito. Per vestirsi, si infila prima il braccio operato e si sfila per ultimo.
Check the hand at every round: colour, warmth, pulse, fingers. For sleeping, half-sitting is better, with a pillow behind the elbow. For dressing, the operated arm goes in first and comes out last.

# In breve | In short
> j sh;reset;view front;pose sh 0,120,20,0 3000
La spalla è una palla su un piattino. La cuffia la centra, il deltoide la alza, la scapola fa un terzo del lavoro.
The shoulder is a ball on a saucer. The cuff centres it, the deltoid lifts it, the scapula does a third of the work.
> pose sh 0,0,0,0 2000
Da portare in reparto: pelle sopra il deltoide e polso radiale, prima e dopo ogni manovra. Dita, polso e gomito sempre in movimento. Mai tirare un paziente per il braccio.
To take to the ward: skin over the deltoid and radial pulse, before and after every manoeuvre. Fingers, wrist and elbow always moving. Never pull a patient by the arm.
> -
Da non rimandare: mano fredda o senza polso, spalla calda con febbre, dolore alla spalla con peso al petto o affanno.
Not to be delayed: a cold or pulseless hand, a hot shoulder with fever, shoulder pain with chest pressure or breathlessness.
`);
OALecture.add('hip', 'L\'anca, dall\'inizio alla fine|The hip, from start to finish', `
# Fatta per portare | Built to carry
> j hip;reset;view front
Benvenuto. Questa lezione è sull'anca: com'è fatta, da dove prende il sangue, come si rompe e che cosa fai per chi si è rotto il femore. È uno degli argomenti che incontrerai più spesso in reparto.
Welcome. This lecture is about the hip: how it is built, where its blood comes from, how it breaks and what you do for someone with a broken hip. It is one of the subjects you will meet most often on the ward.
> pose hip 100,0,0,100 3000
L'anca è l'opposto della spalla. È profonda, stabile, forte. Quando stai su una gamba sola porta più di due volte il tuo peso, perché al peso si aggiunge la forza dei muscoli che tengono dritto il bacino.
The hip is the opposite of the shoulder. It is deep, stable, strong. When you stand on one leg it carries more than twice your weight, because the pull of the muscles that keep the pelvis level is added to it.
> pose hip 0,0,0,0 2000
Un avviso di vocabolario. Le persone chiamano anca la sporgenza sul fianco. Ma il dolore dell'articolazione vera si sente quasi sempre davanti, all'inguine, e a volte solo nel ginocchio.
A word of warning about vocabulary. People call hip the bump on the side. But pain from the real joint is almost always felt in front, in the groin, and sometimes only in the knee.

# Testa, collo e coppa | Head, neck and cup
> j hip;reset;only ossa,cart,labbro;trasp .5;hl femurR,hipR;view lat
Da una parte la testa del femore, una sfera quasi perfetta. Dall'altra l'acetabolo, una coppa profonda nell'osso del bacino. Un bordo elastico, il cercine, la approfondisce ancora e la chiude come una ventosa.
On one side the head of the femur, an almost perfect sphere. On the other the acetabulum, a deep cup in the pelvic bone. An elastic rim, the labrum, deepens it further and seals it like a suction cup.
> all;trasp 1;hl femurR;view front
La testa sta in cima a un collo obliquo, che forma con la diafisi un angolo di circa centoventicinque gradi. Il collo allontana la coscia dal bacino e permette grandi movimenti. Ma è anche il punto debole.
The head sits on top of an oblique neck, which forms an angle of about one hundred and twenty-five degrees with the shaft. The neck keeps the thigh away from the pelvis and allows wide movement. But it is also the weak point.
> hl femurR;view back
Alla base del collo due sporgenze: il grande trocantere, che senti sul fianco, e il piccolo trocantere, nascosto all'interno. Sono le maniglie dove tirano i muscoli.
At the base of the neck are two bumps: the greater trochanter, which you feel on the side, and the lesser trochanter, hidden on the inside. They are the handles the muscles pull on.
> only ossa,leg;hl ilfem,pubfem,ischfem;view front
Tre legamenti avvolgono l'articolazione. Quello davanti, a forma di Y, è il più forte del corpo. Quando stai dritto è teso, e ti permette di riposare in piedi.
Three ligaments wrap around the joint. The one in front, shaped like a Y, is the strongest in the body. When you stand it is tight, and lets you rest on your feet.
> all;show capsula;hl capsHip
E sopra la capsula, che scende fino alla base del collo. Segnati questo confine. Una frattura dentro la capsula e una fuori sono due malattie diverse, e fra poco capirai perché.
And over them the capsule, which reaches the base of the neck. Remember this border. A fracture inside the capsule and one outside are two different diseases, and you will soon see why.

# I muscoli e il cammino | The muscles and walking
> j hip;reset;show muscoli;hl psoas;view front;pose hip 90,0,0,90 3000
L'ileopsoas porta la coscia verso la pancia. Parte dalla colonna, passa davanti all'anca e arriva al piccolo trocantere. Chi sta molto seduto lo ha corto.
The iliopsoas brings the thigh towards the belly. It starts at the spine, passes in front of the hip and reaches the lesser trochanter. People who sit a lot have it short.
> hl gmed;pose hip 0,30,0,0 2500;view lat
Il medio gluteo, di lato, allarga la gamba. Il suo vero lavoro però è un altro: a ogni passo, mentre sei su un piede solo, impedisce al bacino di cadere dall'altra parte.
The gluteus medius, at the side, moves the leg outwards. But its real job is another: at every step, while you stand on one foot, it stops the pelvis dropping on the other side.
> test trendelenburg;view back
Ecco che cosa succede se è debole. La persona sta sulla gamba malata e il bacino scende dal lato opposto. È il segno di Trendelenburg. Camminando, il busto si butta di lato per compensare.
Here is what happens if it is weak. The person stands on the bad leg and the pelvis drops on the opposite side. This is Trendelenburg's sign. When walking, the trunk leans sideways to compensate.
> reset;view front
Per questo il bastone si tiene dalla parte opposta all'anca malata. Avanza insieme alla gamba malata e toglie lavoro ai glutei. È un consiglio semplice che quasi tutti sbagliano.
This is why the walking stick is held on the side opposite the bad hip. It moves forward together with the bad leg and takes work off the gluteal muscles. It is simple advice that almost everyone gets wrong.
> show nervi;hl sciatic,piri;view back
Dietro passa il nervo sciatico, grosso come un dito. Per questo l'iniezione intramuscolare non si fa nel quadrante basso o interno del gluteo. Il punto più sicuro è il ventrogluteo, sul lato, lontano da nervi e grandi vasi.
Behind runs the sciatic nerve, as thick as a finger. That is why the intramuscular injection is not given in the lower or inner quarter of the buttock. The safest site is the ventrogluteal, on the side, far from nerves and large vessels.

# Il sangue della testa | The blood supply of the head
> j hip;reset;only ossa,vasi;trasp .7;hl mcfa;view back .32
Questo è il capitolo che spiega tutto il resto. La testa del femore riceve il sangue da un'arteria che gira dietro alla base del collo e manda piccoli rami in salita, incollati all'osso.
This is the chapter that explains all the rest. The femoral head gets its blood from an artery that turns behind the base of the neck and sends small branches upwards, stuck to the bone.
> inj garden4;only ossa,vasi;trasp .7;view back .32
Se il collo si rompe e i pezzi si spostano, quei rami si strappano. La testa resta senza sangue. Può non saldarsi mai, oppure morire e crollare mesi dopo.
If the neck breaks and the pieces shift, those branches tear. The head is left without blood. It may never heal, or it may die and collapse months later.
> inj pertroc;only ossa,vasi;trasp .7;view back .36
Se invece la frattura è più in basso, fra i trocanteri, i rami sono salvi. La testa vive e l'osso guarisce bene. In cambio questa zona sanguina molto di più.
If instead the fracture is lower, between the trochanters, the branches are safe. The head lives and the bone heals well. In exchange, this area bleeds much more.
> heal;all;trasp 1;hl -;reset
Da qui nasce la regola: testa senza sangue, si sostituisce. Testa viva, si ripara. Quando leggi il tipo di frattura in cartella, sai già quale intervento aspettarti.
From here comes the rule: head without blood, replace it. Head alive, repair it. When you read the type of fracture in the notes, you already know which operation to expect.

# Riconoscere la frattura | Recognising the fracture
> j hip;reset;view front
Una signora di ottantaquattro anni cade in cucina. L'osso è fragile per l'osteoporosi. Non riesce ad alzarsi e indica l'inguine.
A lady of eighty-four falls in the kitchen. Her bone is fragile from osteoporosis. She cannot get up and points to the groin.
> inj garden4;view front
Guarda le due gambe. Quella rotta è più corta, e il piede guarda in fuori. I muscoli tirano il femore in alto e lo fanno girare.
Look at the two legs. The broken one is shorter, and the foot points outwards. The muscles pull the femur up and turn it.
> heal;inj garden1
Ma attenzione a questa. È incuneata, non spostata. La gamba sembra normale e la persona a volte cammina. Anziano, caduta, dolore all'inguine: è una frattura finché non si dimostra il contrario, anche se la prima radiografia è pulita.
But beware of this one. It is wedged, not displaced. The leg looks normal and the person sometimes walks. Older person, fall, groin pain: it is a fracture until proven otherwise, even if the first X-ray is clean.
> heal;inj garden3
Le fratture del collo si classificano con i gradi di Garden, da uno a quattro. Uno e due non sono spostate. Tre e quattro sì, e lì la testa è in pericolo.
Neck fractures are classified by Garden grades, from one to four. One and two are not displaced. Three and four are, and there the head is in danger.
> heal;inj luss_post_hip;view front
E questa? Il piede guarda in dentro, il ginocchio è piegato verso l'altra gamba. È il contrario: una lussazione. Da un incidente d'auto, o in chi ha già una protesi. Va ridotta in fretta, idealmente entro sei ore.
And this one? The foot points inwards, the knee is bent towards the other leg. It is the opposite: a dislocation. From a car crash, or in someone who already has a replacement. It must be reduced quickly, ideally within six hours.

# Le prime ore | The first hours
> j hip;reset;inj garden4;view front
Che cosa fai appena arriva? Dolore per primo. Va misurato e trattato subito, anche se la persona ha una demenza e non lo dice: guarda il viso, le mani, il respiro. Il blocco nervoso all'inguine funziona molto bene e riduce gli oppioidi.
What do you do when they arrive? Pain first. Measure and treat it at once, even if the person has dementia and does not say so: watch the face, the hands, the breathing. A nerve block in the groin works very well and reduces opioids.
> -
Non tirare e non ruotare la gamba. Lasciala nella posizione più comoda, sostenuta con un cuscino. Controlla polso, calore, sensibilità e movimento del piede.
Do not pull or rotate the leg. Leave it in the most comfortable position, supported with a pillow. Check pulse, warmth, feeling and movement of the foot.
> -
Chiediti perché è caduta. Un inciampo, o uno svenimento, un'aritmia, una glicemia bassa? E quanto è rimasta a terra? Dopo ore sul pavimento ci sono freddo, disidratazione, lesioni da pressione e muscolo danneggiato.
Ask yourself why she fell. A trip, or a faint, an arrhythmia, low glucose? And how long was she on the floor? After hours down there are cold, dehydration, pressure injuries and damaged muscle.
> -
Materasso antidecubito subito, talloni sospesi. Elettrocardiogramma, esami, gruppo sanguigno. Farmaci che fluidificano il sangue: quali, e a che ora l'ultima dose. L'intervento deve arrivare presto, di solito entro quarantotto ore, meglio se il giorno stesso o quello dopo.
Pressure-relieving mattress at once, heels floating. ECG, blood tests, blood group. Blood thinners: which ones, and when was the last dose. Surgery must come early, usually within forty-eight hours, better the same day or the next.
> -
Il digiuno va fatto, ma non per un giorno intero. Se l'intervento slitta, chiedi di farla bere e mangiare. La sete e la fame prolungate portano confusione e debolezza.
Fasting is needed, but not for a whole day. If surgery is postponed, ask to let her drink and eat. Long thirst and hunger bring confusion and weakness.

# Gli interventi | The operations
> j hip;reset;inj garden2;impl screws;view front .45
Se la frattura del collo non è spostata, si può fissare con tre viti e salvare la testa.
If the neck fracture is not displaced, it can be fixed with three screws and the head saved.
> impl hemi;view front
Se è spostata, nella persona fragile si cambia solo la parte femorale: si chiama endoprotesi. L'intervento è breve e permette di caricare subito.
If it is displaced, in a frail person only the femoral part is changed: it is called hemiarthroplasty. The operation is short and allows weight at once.
> impl tha_post
In chi camminava bene da solo si mette una protesi totale: stelo, testa e coppa. È lo stesso intervento che si fa per l'artrosi.
In someone who walked well alone a total replacement is used: stem, head and cup. It is the same operation done for osteoarthritis.
> impl nail
Nelle fratture fra i trocanteri la testa è viva. Si infila un chiodo dentro il femore, con una vite che sale nella testa.
In fractures between the trochanters the head is alive. A nail is slid inside the femur, with a screw rising into the head.
> impl dhs
Oppure una vite con una placca, nelle forme stabili. In tutti questi casi, di regola, si può caricare il peso già dal giorno dopo. Verificalo nel verbale operatorio, sempre.
Or a screw with a plate, in stable forms. In all these cases, as a rule, full weight is allowed from the next day. Check it in the operation notes, always.

# Dopo l'intervento | After surgery
> j hip;reset;impl hemi;view front
Le prime ventiquattro ore: parametri, dolore, medicazione, diuresi, piede. L'emoglobina può scendere anche senza una goccia sulla medicazione, perché il sangue resta nella coscia. Pallore, tachicardia, confusione: segnala.
The first twenty-four hours: vital signs, pain, dressing, urine, foot. Haemoglobin can fall even without a drop on the dressing, because the blood stays in the thigh. Pallor, fast pulse, confusion: report.
> pose hip 80,5,0,90 3000
Il giorno dopo si alza. Prima il farmaco per il dolore, poi seduta sul bordo del letto, poi in piedi con aiuto. Ogni giorno a letto toglie forza ai muscoli e aggiunge rischio di polmonite, trombosi e piaghe.
The next day she gets up. First the pain medicine, then sitting on the edge of the bed, then standing with help. Every day in bed takes strength from muscles and adds risk of pneumonia, clots and sores.
> pose hip 0,5,0,0 2000
Cerca il delirium ogni giorno: fino a una persona su due. È improvviso, cambia nelle ore, la persona non sta attenta. Può essere agitata, ma più spesso è solo assente e silenziosa, e nessuno se ne accorge.
Look for delirium every day: up to one person in two. It is sudden, changes over hours, the person cannot pay attention. They may be agitated, but more often are just absent and quiet, and nobody notices.
> -
Si previene con cose semplici: occhiali, apparecchi acustici, orologio, luce di giorno e buio di notte, una persona cara accanto. Dolore curato, bere, intestino e vescica che funzionano. Catetere vescicale tolto appena possibile.
It is prevented with simple things: glasses, hearing aids, a clock, light by day and dark by night, a loved one nearby. Pain treated, drinking, bowel and bladder working. Urinary catheter out as soon as possible.
> -
Contro la trombosi: movimento, caviglie su e giù, eparina per circa un mese, secondo prescrizione. Insegna l'iniezione a chi la farà a casa.
Against clots: movement, ankles up and down, heparin for about a month, as prescribed. Teach the injection to whoever will give it at home.
> -
E prima della dimissione, la domanda che spesso si dimentica: chi cura l'osso? Una frattura da caduta semplice è osteoporosi. Senza terapia, la prossima frattura è vicina.
And before discharge, the question often forgotten: who is treating the bone? A fracture from a simple fall is osteoporosis. Without treatment, the next fracture is near.

# Non far uscire la protesi | Keeping the replacement in place
> j hip;reset;impl tha_post;pose hip 110,0,0,90 3000;view lat
Nelle prime settimane i tessuti non tengono ancora. Se il chirurgo è passato da dietro, i movimenti pericolosi sono tre. Il primo: piegare l'anca oltre novanta gradi. Quindi niente sedie basse, rialzo sul water, pinza per raccogliere.
In the first weeks the tissues do not hold yet. If the surgeon went in from behind, three movements are dangerous. The first: bending the hip past ninety degrees. So no low chairs, a raised toilet seat, a grabber for picking things up.
> pose hip 40,-25,0,90 2500;view front
Il secondo: incrociare le gambe.
The second: crossing the legs.
> pose hip 30,0,-40,60 2500;view top
Il terzo: girare il piede in dentro, per esempio ruotando sul posto mentre si cammina.
The third: turning the foot inwards, for example pivoting on the spot while walking.
> impl tha_ant;pose hip -20,0,40,0 2500;view lat
Se invece è passato da davanti il pericolo è l'opposto: gamba indietro e piede in fuori. Per questo la via d'accesso si legge, non si indovina. Molti centri oggi danno meno divieti: segui le indicazioni del tuo.
If instead the surgeon went in from the front the danger is the opposite: leg back and foot out. So read the approach, do not guess it. Many centres now give fewer restrictions: follow those of yours.
> impl tha_post;pose hip 0,15,0,0 2000;view front
Come capisci se è uscita? Dolore improvviso, gamba più corta e girata, impossibile muoverla. Non provare a raddrizzarla: chiama, e tieni la persona a digiuno.
How do you know it has come out? Sudden pain, leg shorter and turned, impossible to move. Do not try to straighten it: call, and keep the person nil by mouth.

# Artrosi e altre cause di dolore | Osteoarthritis and other causes of pain
> j hip;reset;inj coxartrosi;view front
Nell'artrosi la cartilagine si assottiglia. Dolore all'inguine camminando, fatica a infilare i calzini e a scendere dall'auto. Il primo movimento che si perde è la rotazione in dentro.
In osteoarthritis the cartilage thins. Groin pain when walking, trouble putting on socks and getting out of the car. The first movement lost is inward rotation.
> -
Prima si prova con esercizio, peso, bastone, analgesici. Quando il dolore toglie il sonno e la vita di ogni giorno, la protesi dà ottimi risultati.
First come exercise, weight, stick, painkillers. When pain takes away sleep and daily life, replacement gives very good results.
> heal;reset;inj necrosi;view front
Nella necrosi la testa muore per mancanza di sangue. Pensa a chi prende cortisone da tempo, a chi beve molto alcol, a chi ha avuto una frattura del collo fissata con viti, all'anemia falciforme.
In necrosis the head dies for lack of blood. Think of those on long-term steroids, heavy drinkers, those with a neck fracture fixed with screws, sickle cell disease.
> heal;reset;view lat
Dolore sul fianco, che peggiora stando sdraiati su quel lato? Di solito non è l'articolazione, ma i tendini dei glutei sul grande trocantere. Si cura con esercizi.
Pain on the side, worse when lying on it? Usually it is not the joint, but the gluteal tendons on the greater trochanter. It is treated with exercises.
> view front
E nel bambino che zoppica l'anca va sempre controllata, anche se indica il ginocchio. Con febbre e rifiuto di appoggiare la gamba può essere un'infezione dell'articolazione: è un'urgenza.
And in a limping child the hip must always be checked, even if they point to the knee. With fever and refusal to put weight on the leg it may be a joint infection: it is an emergency.

# In breve | In short
> j hip;reset;view front;pose hip 60,10,0,60 3000
L'anca è una palla in una coppa profonda. Il collo è il punto debole, e il suo sangue decide l'intervento.
The hip is a ball in a deep cup. The neck is the weak point, and its blood supply decides the operation.
> pose hip 0,0,0,0 2000
Da portare in reparto. Dolore all'inguine dopo una caduta: frattura finché non è esclusa. In piedi il giorno dopo. Delirium cercato ogni giorno. Via d'accesso letta nel verbale.
To take to the ward. Groin pain after a fall: fracture until excluded. Standing the next day. Delirium looked for every day. Surgical approach read in the notes.
> -
Piede in fuori, frattura. Piede in dentro, lussazione. E in entrambi i casi: dolore trattato per primo.
Foot out, fracture. Foot in, dislocation. And in both cases: treat pain first.
`);

/* Percorsi brevi sulla spalla. Fonti lette: Olds 2016, Belk 2023, Braun 2019 (lussazione); Kucirek 2025, Teunis 2015, GRASP 2021, UK FROST 2020, Dyer 2023 (cuffia e capsula);
   Canadian Stroke Best Practices, NICE NG236, Anwer 2020 (ictus); NICE NG157, Loucas 2022, Hagen 2020, AAOS (protesi); Immunize.org, OpenRN, Cook 2012, Yildirim 2022, Pettyjohn 2022 (iniezione). */
OALecture.group('sh', 'La spalla | The shoulder');
OALecture.add('sh-lux', 'Spalla lussata e spalla che scappa | Dislocated shoulder and slipping shoulder', `
# Perché esce | Why it comes out
> j sh;reset;hl humerus,scapula;view front
Una testa grande su una conca piccola. La spalla gira ovunque, ma nessun osso la chiude dentro. La tengono il labbro della conca, la capsula con i suoi legamenti e i muscoli della cuffia.
A large head on a small hollow. The shoulder turns everywhere, but no bone locks it in. It is held by the rim of the hollow, the capsule with its ligaments, and the cuff muscles.
> pose sh 0,90,80,90 2500;view front
Il gesto a rischio è questo: braccio in fuori e ruotato all'indietro, come per lanciare. La testa spinge in avanti, proprio dove la capsula è più debole. Basta un colpo sulla mano, o una caduta.
This is the risky gesture: arm out and turned back, as if to throw. The head pushes forward, just where the capsule is weakest. A blow to the hand is enough, or a fall.
> inj luss_ant
Quasi sempre la testa va in avanti e in basso. Il profilo tondo della spalla sparisce, sotto l'acromion si sente un vuoto, e la persona regge il braccio con l'altra mano.
The head almost always goes forward and down. The round outline of the shoulder disappears, you feel a hollow under the acromion, and the person holds the arm with the other hand.
> heal;inj luss_post;view top
Dopo una crisi epilettica o una scossa elettrica può uscire all'indietro. Si vede poco e sfugge anche alla radiografia frontale. Il segno utile: il braccio è bloccato verso la pancia e non ruota in fuori.
After a seizure or an electric shock it may go backwards. It shows little and can be missed even on the front X-ray. The useful sign: the arm is stuck towards the belly and will not turn outwards.
# La prima ora | The first hour
> heal;reset;inj luss_ant;show nervi;hl axn;view back
Prima della manovra controlli la mano e la spalla. Polso radiale, calore, dita che si muovono. Poi la pelle sul lato della spalla: se non sente, il nervo ascellare è stirato. Scrivi che cosa hai trovato, e l'ora.
Before the manoeuvre you check the hand and the shoulder. Radial pulse, warmth, moving fingers. Then the skin on the side of the shoulder: if it is numb, the axillary nerve is stretched. Write down what you found, and the time.
> hl -;inj luss_ant;view front
Perché scriverlo prima? Perché dopo la manovra nessuno saprà più se il nervo soffriva già. E mano fredda o polso assente cambiano tutto: può esserci un'arteria lesa, si chiama subito.
Why write it before? Because after the manoeuvre nobody will know whether the nerve was already suffering. And a cold hand or absent pulse changes everything: an artery may be injured, call at once.
> view front .5
Tu non tiri mai il braccio. Lo sostieni nella posizione che la persona ha scelto, con un cuscino. Serve un buon antidolorifico, una radiografia prima e una dopo. Se si usa la sedazione, sorvegli respiro e saturazione.
You never pull the arm. You support it in the position the person has chosen, with a pillow. A good painkiller is needed, one X-ray before and one after. If sedation is used, you watch breathing and saturation.
> heal;pose sh 0,0,-40,90 2000;view front
Quando la testa rientra il dolore cala di colpo. Allora ripeti gli stessi controlli: polso, dita, pelle sul lato della spalla. Metti il braccio nel reggibraccio, con la mano poco più alta del gomito.
When the head goes back in the pain drops suddenly. Then you repeat the same checks: pulse, fingers, skin on the side of the shoulder. Put the arm in the sling, with the hand slightly higher than the elbow.
# Tornerà a uscire? | Will it come out again?
> only ossa,labbro;trasp .5;hl labrumSh;view lat
Uscendo, la testa strappa spesso il labbro davanti. Se non si riattacca bene, resta una porta socchiusa. È la spalla instabile: scappa di nuovo, o la persona ha paura che scappi.
As it comes out, the head often tears the front of the rim. If it does not heal back well, a door stays ajar. This is the unstable shoulder: it slips again, or the person fears it will.
> all;trasp 1;hl -;reset;view front
Dopo una prima lussazione circa quattro persone su dieci ricadono. Conta soprattutto l'età: sotto i quarant'anni il rischio è molto più alto. Contano anche il sesso maschile e le articolazioni molto elastiche.
After a first dislocation about four people in ten have it again. Age matters most: under forty the risk is much higher. Being male and having very loose joints matter too.
> test apprehension
Questa prova la fa il medico. Porta il braccio in fuori e indietro: la persona non sente solo dolore, si irrigidisce e dice «così esce». Se lo racconta a te, scrivilo con le sue parole.
The doctor does this test. The arm is taken out and back: the person does not only feel pain, they stiffen and say "it is coming out". If they tell you this, write it in their own words.
> heal;reset;inj cuffia;view back
Dopo i quarant'anni il problema cambia. La spalla ricade meno, ma l'uscita può strappare i tendini della cuffia. Se dopo due o tre settimane il braccio non si alza, serve un controllo: non è solo dolore.
After forty the problem changes. The shoulder slips less again, but the dislocation may tear the cuff tendons. If after two or three weeks the arm does not lift, a check is needed: it is not just pain.
# Le settimane dopo | The weeks after
> heal;reset;pose sh 0,0,-40,90 1500;view front
Il reggibraccio serve a togliere dolore, di solito per poche settimane. Ruotarlo verso l'interno o verso l'esterno? Le prove non dicono che una posizione protegga meglio dell'altra. Vale quella prescritta.
The sling is there to ease pain, usually for a few weeks. Turned inwards or outwards? The evidence does not show that one position protects better than the other. Follow the one prescribed.
> pose sh 20,15,-20,60 2500
Intanto si muovono ogni giorno dita, polso e gomito. Lava e asciuga bene l'ascella: piegati in avanti e lascia che il braccio penda, senza aprirlo. Dormire semiseduti, con un cuscino sotto il gomito, aiuta.
Meanwhile fingers, wrist and elbow move every day. Wash and dry the armpit well: bend forward and let the arm hang, without opening it out. Sleeping half sitting, with a pillow under the elbow, helps.
> pose sh 0,60,-20,60 2500;show cuffia;hl supra,infra,subsc
Poi la fisioterapia riallena la cuffia e la scapola, un passo alla volta. Nei giovani molto attivi si discute presto l'operazione: negli studi le ricadute sono circa sei su cento, contro quasi la metà senza.
Then physiotherapy retrains the cuff and shoulder blade, one step at a time. In very active young people surgery is discussed early: in studies about six in a hundred relapse, against almost half without it.
> reset;view front
Che cosa insegni alla dimissione? Niente braccio in fuori e indietro finché non lo dice il fisioterapista. E torna subito chi ha la mano fredda, un formicolio nuovo o la spalla di nuovo storta.
What do you teach at discharge? No arm out and back until the physiotherapist says so. And come back at once with a cold hand, new tingling or a shoulder that looks crooked again.
`, { g: 'sh', goal: 'controllare una spalla lussata prima e dopo la manovra, e capire chi rischia una ricaduta | check a dislocated shoulder before and after the manoeuvre, and tell who may have it again', ask: `
? Perché controlli la pelle sul lato della spalla prima della manovra? | Why do you check the skin on the side of the shoulder before the manoeuvre?
+ Per sapere se il nervo ascellare soffriva già | To know whether the axillary nerve was already hurt
- Per capire se il tendine del bicipite si è rotto | To tell whether the biceps tendon has torn
- Per scegliere la misura giusta del reggibraccio | To choose the right size for the sling
= Dopo la manovra non si può più dire quando è cominciato il danno. | After the manoeuvre you can no longer say when the damage began.
> heal;reset;inj luss_ant;show nervi;hl axn;view back
? Chi rischia di più una seconda lussazione? | Who is most at risk of a second dislocation?
+ Un ragazzo di vent'anni che gioca a rugby | A twenty-year-old man who plays rugby
- Una donna di settant'anni che è inciampata | A seventy-year-old woman who tripped
- Un uomo di sessant'anni con una frattura vicina | A sixty-year-old man with a fracture nearby
= Contano età sotto i quaranta, sesso maschile e articolazioni elastiche. | Age under forty, male sex and loose joints matter most.
> heal;reset;view front
? La spalla bloccata verso la pancia, dopo una crisi epilettica, fa pensare a… | A shoulder stuck towards the belly, after a seizure, suggests…
- una rottura del bicipite, che passa da sola | a biceps tear, which heals by itself
+ una lussazione all'indietro, facile da perdere | a backward dislocation, easy to miss
- una capsulite, comparsa durante la crisi | a frozen shoulder, started during the seizure
= Nella radiografia frontale può sembrare normale: servono altre proiezioni. | It may look normal on the front X-ray: other views are needed.
> heal;reset;inj luss_post;view top
! Paolo, 58 anni | Paolo, 58
È caduto in bici. La spalla lussata è rientrata tre settimane fa. Oggi ha poco dolore, ma il braccio non si alza. | He fell off his bike. The dislocated shoulder was put back three weeks ago. Today there is little pain, but the arm will not lift.
? Che cosa sospetti per primo? | What do you suspect first?
- Una normale debolezza, che passa con il riposo | Normal weakness, which rest will cure
+ Una rottura della cuffia avvenuta nella caduta | A cuff tear that happened in the fall
- Una nuova lussazione comparsa durante il sonno | A new dislocation that came on during sleep
= Dopo i quarant'anni la lussazione strappa spesso i tendini. Va detto al medico in giornata. | After forty a dislocation often tears the tendons. Tell the doctor the same day.
> heal;reset;inj cuffia;test dropArm
? Che cosa controlli ancora, prima di chiamare? | What else do you check, before calling?
+ Se sente il tocco sul lato della spalla | Whether he feels touch on the side of the shoulder
- Se la clavicola è lunga come l'altra | Whether the collarbone is as long as the other
- Se il gomito scrocchia quando lo piega | Whether the elbow clicks when he bends it
= Anche il nervo ascellare leso impedisce di alzare il braccio. Le due cose possono stare insieme. | An injured axillary nerve also stops the arm lifting. The two can go together.
> heal;reset;show nervi;hl axn;view back
` });
OALecture.add('sh-cuffia', 'La cuffia e il dolore che non passa | The cuff and the pain that will not go', `
# Da dove viene il dolore | Where the pain comes from
> j sh;reset;only ossa,cuffia;view back
Quattro muscoli abbracciano la testa dell'omero e la tengono al centro mentre alzi il braccio. Quando i loro tendini si irritano o si consumano, il dolore si sente sul lato del braccio, non sopra la spalla.
Four muscles hug the head of the humerus and keep it centred while you lift the arm. When their tendons get irritated or worn, pain is felt on the side of the arm, not on top of the shoulder.
> all;inj impingement;view front;pose sh 0,95,0,0 3000
Tipico è il dolore ad arco: comincia a metà del movimento e finisce più in alto. E il dolore di notte, quando ci si sdraia da quel lato. Pettinarsi e infilarsi una giacca diventano difficili.
Typical is the painful arc: it starts halfway up and ends higher. And pain at night, when lying on that side. Combing hair and putting on a jacket become hard.
> heal;pose sh 0,0,0,0 1500;view front
Prima pensa ad altro. Dolore alla spalla con affanno, sudore o peso al petto può essere il cuore. Febbre e spalla calda possono essere un'infezione. Dolore che scende fino alle dita spesso viene dal collo.
First think of other causes. Shoulder pain with breathlessness, sweating or chest pressure may be the heart. Fever and a hot shoulder may be infection. Pain running down to the fingers often comes from the neck.
# Consumata o strappata? | Worn or torn?
> only ossa,cuffia;hl supra;view top
Con gli anni i tendini si consumano, e spesso senza alcun dolore. Dopo gli ottant'anni oltre sei persone su dieci hanno qualcosa nella cuffia. Quindi un'ecografia «con lesione» non spiega da sola il dolore.
Over the years the tendons wear, often with no pain at all. After eighty more than six people in ten have something in the cuff. So a scan "with a tear" does not by itself explain the pain.
> all;hl -;inj cuffia;test dropArm
Diverso è il braccio che cade. Era forte, poi una caduta o uno sforzo, e da quel giorno non si alza più. È una rottura vera e recente: va vista presto, perché il tendine si ritira.
A dropping arm is different. It was strong, then came a fall or a strain, and from that day it no longer lifts. This is a real, recent tear: it needs seeing soon, because the tendon pulls back.
> heal;reset;view front
Per questo chiedi sempre tre cose. Quando è cominciato, e dopo che cosa. Se la forza è calata o se è solo dolore. E che cosa non riesce più a fare da solo in casa.
So always ask three things. When it started, and after what. Whether strength has dropped or it is only pain. And what the person can no longer do alone at home.
# Che cosa aiuta | What helps
> pose sh 20,40,10,40 2500
La cura principale è muovere, non fermare. Esercizi semplici, ogni giorno, per almeno alcune settimane. Un po' di dolore durante l'esercizio è accettabile, se la sera e la notte non peggiora.
The main treatment is to move, not to rest. Simple exercises, every day, for at least some weeks. A little pain during exercise is acceptable, if the evening and night do not get worse.
> pose sh 0,60,20,60 2500;show cuffia;hl infra,supra
Un grande studio inglese ha confrontato sei sedute guidate con un solo incontro ben fatto, con esercizi da fare a casa. Dopo un anno i risultati erano uguali. Spiegare bene, quindi, è già una cura.
A large English study compared six guided sessions with a single good session, with exercises to do at home. After a year the results were the same. So explaining well is already treatment.
> hl -;reset;view front .5
Nello stesso studio, l'infiltrazione di cortisone non cambiava il risultato a un anno. Può dare sollievo per qualche settimana. In chi ha il diabete la glicemia sale per giorni: insegna a controllarla di più.
In the same study, a steroid injection did not change the result at one year. It may give relief for some weeks. In people with diabetes glucose rises for days: teach them to check it more often.
> pose sh 10,20,-20,70 2000
Per la notte: sul fianco sano, con un cuscino abbracciato sotto il braccio che fa male. Di giorno, ciò che serve sta all'altezza della vita. L'antidolorifico va preso prima degli esercizi, non dopo.
At night: on the good side, hugging a pillow under the painful arm. By day, keep what is needed at waist height. The painkiller is taken before the exercises, not after.
# La spalla congelata | The frozen shoulder
> heal;reset;inj frozen;show capsula;view front
Qui non è un tendine: è la capsula che si infiamma e si stringe. La prova che la distingue è semplice. La spalla non si muove nemmeno se la muove un'altra persona, soprattutto verso l'esterno.
Here it is not a tendon: it is the capsule that inflames and tightens. The sign that sets it apart is simple. The shoulder does not move even when someone else moves it, especially outwards.
> pose sh 0,25,-20,60 2500
Ha tre tempi. Prima fa sempre più male, poi fa meno male ma è rigida, poi lentamente si scioglie. In tutto possono passare da uno a tre anni. Dirlo subito evita paura e delusione.
It has three phases. First it hurts more and more, then it hurts less but is stiff, then it slowly loosens. In all it may take one to three years. Saying so early avoids fear and disappointment.
> hl capsSh
Chi ha il diabete la prende molto più spesso. Se una persona diabetica perde movimento alla spalla, segnalalo. E se la spalla è rigida in una persona senza diagnosi, una glicemia ha senso.
People with diabetes get it much more often. If a person with diabetes loses shoulder movement, report it. And if the shoulder is stiff in someone with no diagnosis, a glucose check makes sense.
> heal;hl -;reset;view front
Fisioterapia, manovra in anestesia e intervento, confrontati in cinquecento persone, danno a un anno risultati vicini. La scelta si fa insieme. Il tuo compito è tenere vivo il movimento possibile, senza forzare.
Physiotherapy, manipulation under anaesthetic and surgery, compared in five hundred people, give close results at one year. The choice is made together. Your job is to keep possible movement alive, without forcing.
`, { g: 'sh', goal: 'distinguere cuffia irritata, cuffia rotta e capsula rigida, e spiegare perché muoversi cura | tell an irritated cuff, a torn cuff and a stiff capsule apart, and explain why movement heals', ask: `
? Quale segno distingue la spalla congelata? | Which sign marks a frozen shoulder?
- Fa male soltanto quando si alza un peso | It hurts only when lifting a weight
- Il braccio cade appena lo si lascia andare | The arm drops as soon as it is released
+ Non si muove nemmeno se la muove un altro | It does not move even when someone else moves it
= È la capsula che si è stretta: anche il movimento passivo è bloccato. | The capsule has tightened: passive movement is blocked too.
> heal;reset;inj frozen;show capsula;view front
? L'ecografia di un ottantenne senza dolore mostra una lesione della cuffia. Significa che… | The scan of a pain-free eighty-year-old shows a cuff tear. It means…
+ è un reperto comune a questa età | it is a common finding at this age
- va operato prima che peggiori | surgery is needed before it worsens
- il braccio va tenuto fermo | the arm must be kept still
= Oltre i sessanta su cento, dopo gli ottant'anni, hanno un'alterazione. Si cura la persona, non l'immagine. | Over sixty in a hundred, after eighty, have a change. You treat the person, not the picture.
> heal;reset;only ossa,cuffia;hl supra;view top
? Quale consiglio è giusto per un dolore di cuffia che dura? | Which advice is right for lasting cuff pain?
- Tenere il braccio al collo per un mese | Keep the arm in a sling for a month
+ Fare ogni giorno pochi esercizi semplici | Do a few simple exercises every day
- Aspettare che passi prima di muoverlo | Wait for it to pass before moving
= Il movimento regolare è la cura principale; fermarsi irrigidisce. | Regular movement is the main treatment; stopping causes stiffness.
> heal;all;reset;pose sh 0,60,20,60 2000
! Lucia, 61 anni, diabetica | Lucia, 61, has diabetes
Da quattro mesi la spalla sinistra è sempre più rigida. Non riesce ad allacciarsi il grembiule. Domani farà un'infiltrazione di cortisone. | For four months her left shoulder has been getting stiffer. She cannot tie her apron. Tomorrow she will have a steroid injection.
? Che cosa le dici dell'infiltrazione? | What do you tell her about the injection?
- Che per una settimana deve digiunare al mattino | That she must fast in the morning for a week
- Che la glicemia scenderà e dovrà mangiare di più | That her glucose will fall and she must eat more
+ Che la glicemia può salire per diversi giorni | That her glucose may rise for several days
= Deve misurarla più spesso e sapere quando chiamare. | She should measure it more often and know when to call.
> heal;reset;inj frozen;view front
? Chiede quanto durerà. Che cosa rispondi? | She asks how long it will last. What do you answer?
+ Spesso più di un anno, ma di solito si scioglie | Often more than a year, but it usually loosens
- Circa due settimane, se tiene il braccio fermo | About two weeks, if she keeps the arm still
- Per sempre, quindi conviene non muoverla più | For ever, so it is better not to move it again
= Una risposta sincera aiuta a continuare gli esercizi. | An honest answer helps her keep up the exercises.
> heal;reset;pose sh 0,25,-20,60 2000
` });
OALecture.add('sh-ictus', 'La spalla dopo un ictus e a letto | The shoulder after a stroke and in bed', `
# Una spalla senza muscoli | A shoulder without muscles
> j sh;reset;show muscoli;hl delt,supra;view front
In piedi il braccio pesa alcuni chili e tira verso il basso. Lo tengono su i muscoli, anche a riposo. Dopo un ictus questi muscoli possono spegnersi di colpo, e il braccio resta appeso.
When you stand, the arm weighs several kilos and pulls down. The muscles hold it up, even at rest. After a stroke these muscles may switch off suddenly, and the arm is left hanging.
> only ossa,cuffia;hl supra;view front .45
La testa dell'omero scivola un po' in basso e si crea uno spazio sotto l'acromion. Si chiama sublussazione. Non sempre fa male, ma capsula, tendini e nervi si stirano a ogni movimento sbagliato.
The head of the humerus slips down a little and a gap opens under the acromion. This is called subluxation. It does not always hurt, but capsule, tendons and nerves are stretched by every wrong move.
> all;hl -;pose sh 0,0,-60,90 2500;view front
Settimane dopo può succedere il contrario. I muscoli diventano duri e tirano il braccio contro il petto, girato verso l'interno, con il pugno chiuso. La spalla si irrigidisce e l'ascella non respira.
Weeks later the opposite may happen. The muscles become stiff and pull the arm against the chest, turned inwards, with the fist closed. The shoulder stiffens and the armpit cannot breathe.
> pose sh 0,0,0,0 1500
Il dolore alla spalla colpisce fra due e cinque persone su dieci. Di solito arriva tra la seconda settimana e il secondo mese. Toglie il sonno e rallenta la riabilitazione. Gran parte del lavoro è prevenirlo.
Shoulder pain affects between two and five people in ten. It usually comes between the second week and the second month. It steals sleep and slows rehabilitation. Much of the work is preventing it.
# Le tue mani | Your hands
> pose sh 0,20,0,10 2000;view front
La regola più importante: non tirare mai quel braccio. Né per girare la persona, né per alzarla, né per sistemarla sulla sedia. Vale per te, per chi trasporta, per i familiari. Dillo a tutti e scrivilo.
The most important rule: never pull that arm. Not to turn the person, not to lift them, not to settle them in the chair. It goes for you, for porters, for the family. Tell everyone and write it down.
> hl scapula,humerus;view back
Quando lo muovi, usa due mani. Una sostiene il gomito e l'avambraccio, l'altra accompagna la scapola. Vai piano e guarda il viso: chi non riesce a parlare il dolore lo dice con la faccia.
When you move it, use two hands. One supports elbow and forearm, the other goes with the shoulder blade. Go slowly and watch the face: a person who cannot speak shows pain there.
> hl -;view front;pose sh 0,80,30,30 3000
Non portare il braccio oltre i novanta gradi, se la scapola non gira e il braccio non è ruotato in fuori. Altrimenti la cuffia resta schiacciata sotto l'osso. Le carrucole sopra la testa non si usano.
Do not take the arm beyond ninety degrees unless the shoulder blade turns and the arm is rotated outwards. Otherwise the cuff gets squashed under the bone. Overhead pulleys are not used.
> pose sh 0,15,-20,90 2000
Per vestirsi si comincia dal braccio colpito: prima la manica da quella parte, poi la testa, poi l'altro braccio. Per spogliarsi si fa il contrario. Così nessuno deve piegarlo all'indietro.
Dressing starts with the affected arm: that sleeve first, then the head, then the other arm. Undressing goes the other way round. That way nobody has to bend it backwards.
# Dove appoggiarlo | Where to rest it
> pose sh 20,25,0,40 2500;view front
A letto, supino: un cuscino sotto la scapola e tutto il braccio, un po' staccato dal corpo, palmo in su o neutro. La mano sta più in alto del gomito, così si gonfia meno.
In bed, on the back: a pillow under the shoulder blade and the whole arm, a little away from the body, palm up or neutral. The hand is higher than the elbow, so it swells less.
> pose sh 70,10,0,20 2500;view lat
Sul fianco sano: il braccio colpito sta davanti, disteso su un cuscino, mai penzoloni dietro. Sul fianco colpito si può, se è comodo: porta la scapola in avanti, così il peso non cade sulla punta della spalla.
On the good side: the affected arm lies in front, along a pillow, never dangling behind. Lying on the affected side is allowed if comfortable: bring the shoulder blade forward, so weight does not fall on the point of the shoulder.
> pose sh 20,20,0,80 2500;view front
In carrozzina il braccio sta su un appoggio, avambraccio dritto davanti e mano in vista. Se scivola di lato può finire nella ruota, e chi non sente quel lato non se ne accorge.
In a wheelchair the arm lies on a support, forearm straight ahead and hand in sight. If it slips sideways it may end up in the wheel, and a person who cannot feel that side will not notice.
> pose sh 0,0,-40,90 2000
E il reggibraccio? Solo finché il braccio è molle, e solo quando non c'è un altro appoggio, per esempio in piedi. Tenuto sempre, irrigidisce la spalla e toglie voglia di usare il braccio.
And the sling? Only while the arm is limp, and only when there is no other support, for example when standing. Worn all the time, it stiffens the shoulder and discourages using the arm.
# Se fa già male | If it already hurts
> pose sh 0,10,-10,60 1500;hl humerus
Il dolore va capito, perché le cause sono diverse. Cuffia, capsula, muscoli duri, a volte una frattura dopo una caduta. Descrivi quando compare, in quale movimento, e che cosa lo calma.
Pain must be understood, because the causes differ. Cuff, capsule, stiff muscles, sometimes a fracture after a fall. Describe when it appears, in which movement, and what eases it.
> hl -;view front .5
Mano gonfia, calda, lucida, che cambia colore e fa male al minimo tocco? Può essere una sindrome dolorosa regionale. Prima si riconosce, meglio si cura. Non aspettare la visita della prossima settimana.
A hand that is swollen, warm, shiny, changing colour and painful at the lightest touch? It may be complex regional pain syndrome. The sooner it is recognised, the better it is treated. Do not wait for next week's visit.
> pose sh 20,35,10,30 2500
Il medico può proporre nastro adesivo, stimolazione elettrica, un'infiltrazione o un blocco del nervo. Nessuna di queste cure funziona sempre. La posizione giusta, invece, si può dare subito, a ogni turno.
The doctor may suggest taping, electrical stimulation, an injection or a nerve block. None of these works every time. The right position, instead, can be given now, on every shift.
> show muscoli;pose sh 0,30,-10,60 2000
E vale anche per chi è a letto da tempo per altri motivi. Muovi le spalle ogni giorno, durante l'igiene. Poi chiedi alla persona di fare da sola tutto quello che può: è l'esercizio migliore.
The same goes for anyone long in bed for other reasons. Move the shoulders every day, during washing. Then ask the person to do everything they can by themselves: it is the best exercise.
`, { g: 'sh', goal: 'muovere, vestire e appoggiare un braccio debole senza fare male | move, dress and rest a weak arm without causing pain', ask: `
? Devi girare nel letto una persona con il braccio paralizzato. Che cosa fai? | You must turn a person with a paralysed arm in bed. What do you do?
- La giro tirando piano il braccio debole | I turn them by gently pulling the weak arm
+ Sostengo il braccio e spingo da scapola e bacino | I support the arm and push from shoulder blade and pelvis
- Lascio il braccio dietro, così non dà fastidio | I leave the arm behind, so it is out of the way
= Il braccio non è mai una maniglia. | The arm is never a handle.
> heal;reset;hl scapula,humerus;view back
? Quando ha senso il reggibraccio dopo un ictus? | When does a sling make sense after a stroke?
+ Con il braccio molle e senza un altro appoggio | With a limp arm and no other support
- Sempre, giorno e notte, per tutti i pazienti | Always, day and night, for every patient
- Soltanto quando i muscoli diventano duri | Only once the muscles have become stiff
= Dopo la fase molle favorisce rigidità e disuso. | After the limp phase it favours stiffness and disuse.
> heal;reset;pose sh 0,0,-40,90 1500;view front
? Quale manica infili per prima? | Which sleeve goes on first?
- Quella del braccio sano, più veloce | That of the good arm, it is quicker
- Tutte e due insieme, sopra la testa | Both together, over the head
+ Quella del braccio colpito dall'ictus | That of the arm affected by the stroke
= Così il braccio debole non viene mai piegato all'indietro. | That way the weak arm is never bent backwards.
> heal;reset;pose sh 0,15,-20,90 1500
! Giuseppe, 74 anni, ictus da tre settimane | Giuseppe, 74, stroke three weeks ago
Non parla bene. Quando la figlia lo aiuta ad alzarsi prendendolo sotto l'ascella, fa una smorfia e si irrigidisce. | He does not speak well. When his daughter helps him up by the armpit, he grimaces and stiffens.
? Come leggi la smorfia? | How do you read the grimace?
+ Come dolore alla spalla: osservo e lo riferisco | As shoulder pain: I observe and report it
- Come stanchezza: lo faccio riposare di più | As tiredness: I let him rest more
- Come rifiuto: chiedo alla figlia di insistere | As refusal: I ask his daughter to insist
= Chi non parla mostra il dolore con il viso e il corpo. | A person who cannot speak shows pain with face and body.
> heal;reset;pose sh 0,20,0,10 1500;view front
? Che cosa insegni alla figlia? | What do you teach his daughter?
- A tirare più in fretta, così dura meno | To pull faster, so it is over sooner
- A usare una carrucola sopra la testa | To use a pulley above his head
+ A sostenere il tronco, mai sotto l'ascella | To support the trunk, never the armpit
= La presa sotto l'ascella spinge in alto l'omero e strappa la spalla. | The armpit hold pushes the humerus up and tears the shoulder.
> heal;reset;hl humerus,scapula;view front
` });
OALecture.add('sh-protesi', 'La protesi di spalla e il ritorno ai gesti | Shoulder replacement and getting back to daily life', `
# Due protesi diverse | Two different replacements
> j sh;reset;impl anatomic;view front
La protesi anatomica copia la spalla: una sfera sull'omero e una coppa sulla scapola. Toglie il dolore dell'artrosi, ma funziona solo se la cuffia è sana, perché è la cuffia a muoverla.
The anatomic replacement copies the shoulder: a ball on the humerus and a cup on the shoulder blade. It takes away arthritis pain, but works only if the cuff is healthy, because the cuff moves it.
> heal;reset;impl reverse;view front
La protesi inversa scambia i pezzi: la sfera va sulla scapola e la coppa sull'omero. Si sceglie quando la cuffia non c'è più, o in certe fratture dell'anziano.
The reverse replacement swaps the parts: the ball goes on the shoulder blade and the cup on the humerus. It is chosen when the cuff is gone, or in some fractures in older people.
> show muscoli;hl delt;pose sh 0,90,0,20 3000
Così il centro del movimento si sposta e il deltoide lavora con una leva più lunga. Da solo riesce ad alzare il braccio. Per questo, dopo, il deltoide e il suo nervo sono preziosi.
This shifts the centre of movement and gives the deltoid a longer lever. It can lift the arm by itself. That is why the deltoid and its nerve are precious afterwards.
> hl -;pose sh 0,0,-20,60 2000
Leggi nella cartella quale delle due è stata messa. Cambiano le precauzioni e i tempi, e la persona spesso non lo sa. Se non è scritto, chiedi al chirurgo prima di mobilizzarla.
Read in the notes which of the two was fitted. Precautions and timing change, and the person often does not know. If it is not written, ask the surgeon before mobilising.
# Le prime ore | The first hours
> pose sh 0,0,-40,90 1500;view front
Il braccio torna dalla sala spesso addormentato dal blocco dei nervi. Non sente e non si controlla. Tienilo nel reggibraccio, gomito sostenuto, e guarda che niente prema sul gomito o sul polso.
The arm often comes back from theatre numbed by the nerve block. It cannot feel and is not controlled. Keep it in the sling, elbow supported, and check that nothing presses on elbow or wrist.
> show nervi;view front
Il blocco fatto sul collo può addormentare anche metà diaframma. In una persona sana spesso non si nota. Con una malattia dei polmoni o molta obesità può mancare il fiato: testata alta, saturazione, chiama.
A block given in the neck may also numb half the diaphragm. In a healthy person it often goes unnoticed. With lung disease or severe obesity breath may run short: head up, saturation, call.
> hl axn;view back
Ogni controllo ha le stesse voci. Polso, colore, calore, dita che si muovono, pelle sul lato della spalla. Quando il blocco finisce, tutto deve tornare: se un'ora dopo l'altra non torna, avvisa.
Each check has the same items. Pulse, colour, warmth, moving fingers, skin on the side of the shoulder. When the block wears off everything must come back: if hour after hour it does not, tell someone.
> hl -;pose sh 10,5,-20,70 2000;view front
Il dolore arriva tutto insieme quando il blocco svanisce, spesso di notte. L'antidolorifico va dato prima. E la riabilitazione comincia presto: il fisioterapista passa il giorno stesso o entro ventiquattr'ore.
Pain comes all at once when the block fades, often at night. Give the painkiller before that. And rehabilitation starts early: the physiotherapist comes the same day or within twenty-four hours.
# Il movimento da evitare | The movement to avoid
> pose sh -40,-10,-80,90 3000;view back
Guarda questa posizione: gomito dietro, braccio vicino al corpo, mano verso la schiena. È quella che più minaccia la protesi inversa. In media la lussazione capita a quattro persone su cento.
Look at this position: elbow behind, arm close to the body, hand towards the back. It is the one that most threatens a reverse replacement. On average dislocation happens to four people in a hundred.
> pose sh 0,10,-20,80 2500;view front
Tradotto in gesti: non spingere con quella mano per alzarsi dal letto o dal water. Non infilarla nella tasca dietro. Non allacciare il reggiseno sulla schiena. Il gomito deve restare sempre in vista.
Translated into gestures: do not push with that hand to get up from bed or toilet. Do not put it in the back pocket. Do not fasten a bra behind. The elbow must always stay in sight.
> pose sh 25,10,-20,70 2500
Nel letto basta un cuscino piegato dietro il gomito, così non cade all'indietro. La persona dorme supina o semiseduta. Se deve alzarsi, si gira sul lato sano e spinge con l'altra mano.
In bed a folded pillow behind the elbow is enough, so that it does not fall back. The person sleeps on their back or half sitting. To get up, they roll to the good side and push with the other hand.
> impl anatomic;pose sh 0,0,-40,90 2000
Nella protesi anatomica il punto debole è un altro. Il chirurgo di solito apre e ricuce il sottoscapolare. Finché non guarisce, niente rotazione forzata verso l'esterno e niente spinta verso la pancia contro resistenza.
In the anatomic replacement the weak point is different. The surgeon usually opens and repairs subscapularis. Until it heals, no forced outward turning and no pushing towards the belly against resistance.
# Tornare a vivere | Back to life
> impl reverse;pose sh 30,20,0,40 2500
Il reggibraccio si porta per alcune settimane, secondo il chirurgo. Intanto dita, polso e gomito si muovono ogni giorno. Uno studio ha confrontato inizio immediato e ritardato: a un anno i risultati erano simili.
The sling is worn for some weeks, as the surgeon decides. Meanwhile fingers, wrist and elbow move every day. One study compared an immediate and a delayed start: at one year results were similar.
> pose sh 60,30,0,60 3000
Gli obiettivi sono gesti, non gradi. Portare il cibo alla bocca, lavarsi il viso, pettinarsi. Prima dell'operazione conviene preparare casa: oggetti in basso, camicie aperte davanti, qualcuno che aiuti nei primi giorni.
The goals are gestures, not degrees. Bringing food to the mouth, washing the face, combing hair. Before surgery it pays to prepare the home: things low down, shirts that open in front, someone to help in the first days.
> pose sh 0,120,20,0 3000
Con l'inversa molti tornano ad alzare il braccio davanti a sé. Ruotare in fuori e arrivare dietro la schiena può restare difficile. Dirlo prima evita che un buon risultato sembri un fallimento.
With a reverse replacement many people lift the arm in front again. Turning outwards and reaching behind may stay hard. Saying so beforehand stops a good result looking like a failure.
> pose sh 0,0,0,0 2000;view front
Chi deve chiamare subito? Chi sente uno scatto e non muove più il braccio. Chi ha febbre, ferita rossa o che perde liquido. Chi ha la mano fredda, gonfia o addormentata. Lascialo scritto, con il numero.
Who should call at once? Anyone who feels a clunk and can no longer move the arm. Anyone with fever, a red or leaking wound. Anyone with a cold, swollen or numb hand. Leave it in writing, with the number.
`, { g: 'sh', goal: 'riconoscere le due protesi, proteggerle nei gesti di ogni giorno e spiegare il recupero | recognise the two replacements, protect them in daily gestures and explain recovery', ask: `
? Quale muscolo muove la protesi inversa? | Which muscle moves the reverse replacement?
- Il sovraspinato | Supraspinatus
+ Il deltoide | The deltoid
- Il sottoscapolare | Subscapularis
= Per questo si usa quando la cuffia non c'è più. | That is why it is used when the cuff is gone.
> heal;reset;impl reverse;show muscoli;hl delt;view front
? Quale gesto vieti nelle prime settimane dopo una protesi inversa? | Which gesture do you forbid in the first weeks after a reverse replacement?
- Portare un bicchiere fino alla bocca | Bringing a glass to the mouth
- Aprire e chiudere le dita nel tutore | Opening and closing fingers in the sling
+ Alzarsi spingendo con la mano operata | Getting up by pushing with that hand
= Il braccio va indietro e l'omero spinge fuori la protesi. | The arm goes back and the humerus pushes the replacement out.
> heal;reset;impl reverse;pose sh -40,-10,-80,90 2500;view back
? Dopo il blocco sul collo una persona con BPCO respira male. Pensi prima a… | After the neck block a person with COPD breathes badly. You think first of…
+ metà diaframma addormentato dal blocco | half the diaphragm numbed by the block
- reggibraccio messo troppo in alto | a sling placed too high
- normale paura dopo l'anestesia | normal fear after the anaesthetic
= Testata alta, saturazione, ossigeno come prescritto, e chiama. | Head up, saturation, oxygen as prescribed, and call.
> heal;reset;impl reverse;view front
! Elena, 79 anni, protesi inversa da due giorni | Elena, 79, reverse replacement two days ago
Vuole andare in bagno da sola. La trovi seduta sul bordo del letto, con la mano operata appoggiata dietro. | She wants to go to the bathroom alone. You find her on the edge of the bed, with the operated hand resting behind her.
? Che cosa fai per prima cosa? | What do you do first?
- Le tolgo il reggibraccio per farla più libera | I remove the sling to give her more freedom
+ Riporto il gomito davanti e la aiuto dall'altro lato | I bring the elbow forward and help from the other side
- La rimetto a letto e le dico di non alzarsi più | I put her back to bed and tell her not to get up again
= Alzarsi è giusto: va cambiato il modo, non l'idea. | Getting up is right: the way must change, not the idea.
> heal;reset;impl reverse;pose sh 25,10,-20,70 2000;view front
? La sera sente uno scatto e il braccio non si muove più. | In the evening she feels a clunk and the arm no longer moves.
+ Fermo il braccio com'è e chiamo subito | I keep the arm as it is and call at once
- Provo a rimetterlo a posto con dolcezza | I try to put it back gently
- Do l'antidolorifico e rivaluto al mattino | I give the painkiller and check in the morning
= Può essere una lussazione: controlla polso e sensibilità mentre aspetti. | It may be a dislocation: check pulse and feeling while you wait.
> heal;reset;impl reverse;view front
` });
OALecture.add('sh-iniezione', 'L\'iniezione nel deltoide e i nervi della spalla | The deltoid injection and the shoulder nerves', `
# Il muscolo e i suoi vicini | The muscle and its neighbours
> j sh;reset;show muscoli;hl delt;view lat
Il deltoide è il muscolo che dà la forma tonda alla spalla. È comodo e vicino alla pelle, ma non è grande. Va bene per i vaccini e per piccoli volumi: di regola circa un millilitro.
The deltoid is the muscle that gives the shoulder its round shape. It is handy and close to the skin, but it is not large. It suits vaccines and small volumes: as a rule about one millilitre.
> all;show nervi;hl axn;view back
Sotto il muscolo, da dietro in avanti, gira il nervo ascellare. In uno studio stava in media a sei centimetri dal bordo dell'acromion. Ma cambia con la lunghezza del braccio, e nelle persone minute è più vicino.
Under the muscle, from back to front, runs the axillary nerve. In one study it lay on average six centimetres from the edge of the acromion. But it varies with arm length, and in small people it is closer.
> show capsula,cuffia;hl capsSh,supra;view lat
In alto, invece, sotto l'acromion ci sono la borsa e i tendini della cuffia. Un ago messo troppo in alto finisce lì. Il farmaco nella borsa accende un'infiammazione che può durare mesi.
Higher up, under the acromion, there are the bursa and the cuff tendons. A needle placed too high ends there. The drug in the bursa starts an inflammation that may last for months.
# Trovare il punto | Finding the spot
> all;hl scapula;view lat .4
Scopri tutta la spalla: la manica arrotolata spinge a pungere dove capita. Cerca con le dita il bordo osseo dell'acromion. È il tuo punto di partenza, sempre. Se non lo senti, non hai ancora trovato il posto.
Uncover the whole shoulder: a rolled-up sleeve makes you inject wherever you can. Feel for the bony edge of the acromion. It is your starting point, always. If you cannot feel it, you have not found the place yet.
> show muscoli;hl delt;view lat .5
Da lì scendi di due o tre dita, circa cinque centimetri in un adulto. Resta nel centro del muscolo e sopra la linea dell'ascella. È la parte più spessa, tra la borsa in alto e il nervo in basso.
From there go down two or three finger widths, about five centimetres in an adult. Stay in the centre of the muscle and above the armpit line. It is the thickest part, between the bursa above and the nerve below.
> pose sh 0,20,-30,80 2000;view lat
La persona sta seduta e anche tu, alla stessa altezza. Chi punge in piedi un paziente seduto tende ad andare troppo in alto. Il braccio è rilassato, con la mano appoggiata sulla coscia o sul fianco.
The person is seated and so are you, at the same height. If you stand over a seated patient you tend to inject too high. The arm is relaxed, with the hand resting on the thigh or hip.
> hl delt;view lat .45
L'ago entra ad angolo retto, deciso. La lunghezza si sceglie guardando la persona: chi è molto magro ha bisogno di un ago più corto, chi ha più grasso di uno più lungo, per arrivare al muscolo.
The needle goes in at a right angle, firmly. Choose the length by looking at the person: a very thin person needs a shorter needle, someone with more fat a longer one, to reach the muscle.
# Quando scegliere un altro posto | When to choose another place
> show muscoli;hl delt;view front
Non usare quel braccio se c'è una fistola per dialisi, un ictus con braccio debole, linfonodi tolti dall'ascella o una ferita. Per la mastectomia segui l'indicazione del centro e chiedi alla persona.
Do not use that arm if there is a dialysis fistula, a stroke with a weak arm, nodes removed from the armpit, or a wound. After breast surgery follow the centre's advice and ask the person.
> impl reverse;show muscoli;hl delt
Con una protesi di spalla, soprattutto inversa, il deltoide è il motore del braccio. Se puoi, usa l'altro lato. Lo stesso vale per una spalla che fa già male: dopo, nessuno capirebbe più la causa.
With a shoulder replacement, above all a reverse one, the deltoid is the engine of the arm. If you can, use the other side. The same goes for a shoulder that already hurts: afterwards nobody could tell the cause.
> heal;reset;show muscoli;hl delt;view lat
Muscolo sottile, volume grande, farmaco oleoso o iniezioni ripetute? Allora il deltoide non va bene. Per l'adulto la sede ventroglutea porta fino a tre millilitri. Trovi qui il suo percorso, nella parte sull'anca.
A thin muscle, a large volume, an oily drug or repeated injections? Then the deltoid is not right. In adults the ventrogluteal site takes up to three millilitres. Its path is here too, in the hip section.
# Se qualcosa non va | If something goes wrong
> show nervi;hl axn;view back
Una scossa che scende nel braccio mentre pungi? Fermati ed estrai l'ago. Chiedi che cosa sente, prova la pelle sul lato della spalla e fai alzare il braccio. Scrivi tutto e avvisa il medico.
A shock running down the arm as you inject? Stop and withdraw the needle. Ask what they feel, test the skin on the side of the shoulder and have the arm lifted. Write it all down and tell the doctor.
> hl radius,humerus;view back
Più in basso, dietro l'omero, passa il nervo radiale. Chi punge troppo in basso e indietro può toccarlo. Il segno è diverso: il polso non si alza e il dorso della mano formicola.
Lower down, behind the humerus, runs the radial nerve. Injecting too low and too far back may touch it. The sign is different: the wrist will not lift and the back of the hand tingles.
> hl -;heal;reset;pose sh 0,40,0,40 2500;view front
Il braccio indolenzito per uno o due giorni è normale. Non è normale un dolore forte che comincia entro due giorni, blocca il movimento e resta per settimane. Si chiama SIRVA: va riferito, visitato e segnalato.
A sore arm for one or two days is normal. Strong pain that starts within two days, blocks movement and lasts for weeks is not. It is called SIRVA: it must be reported, examined and notified.
> pose sh 0,0,0,0 1500;show muscoli;hl delt;view lat
Quindi ricorda la sequenza. Spalla scoperta, seduti tutti e due, acromion, due o tre dita, centro del muscolo, angolo retto. Sono dieci secondi e proteggono una spalla per mesi.
So remember the sequence. Shoulder uncovered, both seated, acromion, two or three fingers, centre of the muscle, right angle. It takes ten seconds and protects a shoulder for months.
`, { g: 'sh', goal: 'trovare il punto giusto nel deltoide e riconoscere i danni da ago | find the right spot in the deltoid and recognise needle injuries', ask: `
? Qual è il primo punto da cercare con le dita? | Which point do you feel for first?
+ Il bordo osseo dell'acromion | The bony edge of the acromion
- La piega davanti dell'ascella | The front fold of the armpit
- La metà esatta del braccio | The exact middle of the arm
= Da lì si scende di due o tre dita, nel centro del muscolo. | From there go down two or three fingers, in the centre of the muscle.
> heal;reset;hl scapula;view lat .4
? Che cosa rischi se pungi troppo in alto? | What do you risk by injecting too high?
- Di toccare il nervo radiale dietro l'osso | Touching the radial nerve behind the bone
- Di entrare nella grande vena dell'ascella | Entering the large vein of the armpit
+ Di mettere il farmaco nella borsa o nei tendini | Putting the drug into the bursa or tendons
= È la causa più probabile del dolore che dura mesi dopo un vaccino. | It is the likeliest cause of pain lasting months after a vaccine.
> heal;reset;show capsula,cuffia;hl capsSh,supra;view lat
? Devi iniettare 3 ml di un farmaco denso a un adulto. Quale sede scegli? | You must inject 3 ml of a thick drug in an adult. Which site do you choose?
- Il deltoide, in un'unica iniezione | The deltoid, in a single injection
+ La sede ventroglutea, sul lato dell'anca | The ventrogluteal site, on the side of the hip
- Il quadrante interno basso della natica | The lower inner quarter of the buttock
= Il deltoide porta circa 1 ml; nella natica interna c'è lo sciatico. | The deltoid takes about 1 ml; the sciatic nerve is in the inner buttock.
> heal;j hip;reset;show muscoli;hl gmed;view lat
! Sara, 34 anni, vaccino antinfluenzale | Sara, 34, flu vaccine
Torna dopo tre settimane. La spalla fa male dal giorno dopo, soprattutto di notte, e non riesce a pettinarsi. | She comes back after three weeks. The shoulder has hurt since the next day, mostly at night, and she cannot comb her hair.
? Che cosa le dici? | What do you tell her?
- Che è il normale effetto del vaccino | That it is the normal effect of the vaccine
+ Che va visitata e il caso va segnalato | That she needs examining and the case notifying
- Che la prossima volta è meglio evitarlo | That next time she had better avoid it
= Può essere SIRVA: un danno da punto sbagliato, non dal vaccino. | It may be SIRVA: harm from the wrong spot, not from the vaccine.
> heal;j sh;reset;inj impingement;view front
? Che dettaglio cerchi nella scheda? | Which detail do you look for in the record?
+ La sede esatta e la lunghezza dell'ago | The exact site and the needle length
- Il colore del cerotto e del cotone | The colour of the plaster and swab
- L'ora di arrivo in sala d'attesa | The time of arrival in the waiting room
= Per questo ogni iniezione si registra con lato, punto e ago usato. | That is why every injection is recorded with side, spot and needle used.
> heal;reset;show muscoli;hl delt;view lat .45
` });

/* Percorsi brevi sull'anca. Fonti lette: NICE CG124, NG89, NG157, NG226; Guay 2020, HIP ATTACK 2020, Loggers 2021, Bhushan 2022 (frattura); Korfitsen 2023, Guo 2024, Dimitriu 2026, AAOS (protesi);
   Bergmann 2001, Ajemian 2005, AAOS (carico, bastone, scale); NHS, NIPE, Vaidya 2022, AAOS Perthes ed epifisiolisi, Hosseinzadeh 2017, Luhmann 2004 (bambino); OpenRN, Roldán-Chicano 2023, Elgellaie 2019 (ventroglutea). */
OALecture.group('hip', 'L\'anca | The hip');
OALecture.add('hip-femore', 'Femore rotto: dall\'arrivo al ritorno a casa | Hip fracture: from arrival to going home', `
# All'arrivo | On arrival
> j hip;reset;inj garden4;view front
Una persona anziana è caduta. La gamba è più corta e il piede guarda in fuori. Il dolore è all'inguine. Ma attenzione: se la frattura è incastrata la gamba sembra normale, e qualcuno riesce perfino a camminare.
An older person has fallen. The leg is shorter and the foot points outwards. The pain is in the groin. But beware: if the fracture is wedged the leg looks normal, and some people even manage to walk.
> view front .5
Il primo farmaco è l'antidolorifico, subito, anche a chi ha una demenza e non lo chiede. Poi rivaluti entro mezz'ora, e ogni ora finché il dolore è calmo. Paracetamolo regolare; se non basta, un oppioide.
The first drug is the painkiller, at once, also for a person with dementia who does not ask. Then reassess within half an hour, and every hour until pain settles. Regular paracetamol; if that is not enough, an opioid.
> show nervi;view front .45
Il blocco dei nervi all'inguine toglie dolore nei movimenti entro mezz'ora e riduce il rischio di confusione. Lo fa chi è addestrato. Gli antinfiammatori, invece, in queste persone non sono consigliati.
A nerve block in the groin eases pain on movement within half an hour and lowers the risk of confusion. A trained person does it. Anti-inflammatories, instead, are not recommended in these people.
> hl -;inj garden1;view front .5
Se la radiografia è normale ma il dolore resta e la persona non carica, non è finita. Serve una risonanza, o una TC se la risonanza non c'è entro un giorno. Dillo con chiarezza: «non riesce a stare in piedi».
If the X-ray is normal but pain stays and the person cannot bear weight, it is not over. An MRI is needed, or a CT if MRI is not available within a day. Say it clearly: "they cannot stand".
# Perché ho fretta | Why I hurry
> inj garden4;only ossa,vasi;trasp .7;view back .32
Più si aspetta, più la persona perde. A letto arrivano piaghe, polmonite, confusione e muscoli persi. In certe fratture anche la testa del femore resta senza sangue. L'obiettivo è operare il giorno stesso o il giorno dopo.
The longer the wait, the more the person loses. In bed come pressure sores, pneumonia, confusion and lost muscle. In some fractures the femoral head also loses its blood. The goal is surgery the same day or the day after.
> all;trasp 1;inj garden4;view front
In Italia l'indicatore dice entro quarantotto ore. Operare entro sei ore, provato su quasi tremila persone, non ha ridotto i decessi. Quindi: niente attese inutili, ma il tempo di correggere ciò che è pericoloso sì.
In Italy the indicator says within forty-eight hours. Operating within six hours, tested in almost three thousand people, did not reduce deaths. So: no useless waiting, but yes, time to correct what is dangerous.
> view lat
Tu puoi togliere ritardi. Quali anticoagulanti prende, e l'ultima dose. Emocromo, sali, glicemia. Digiuno corto, non «da mezzanotte». Talloni sollevati, materasso adatto, vescica controllata. E occhiali e apparecchi acustici con la persona.
You can remove delays. Which anticoagulants they take, and the last dose. Blood count, salts, glucose. Short fasting, not "from midnight". Heels lifted, a suitable mattress, bladder checked. And glasses and hearing aids with the person.
# Dopo l'intervento | After surgery
> j hip;reset;impl hemi;view front
Se il collo è spostato si cambia la testa del femore. Se la rottura è più in basso, si usa una vite con placca o un chiodo. Lo scopo è uno solo: poter mettere tutto il peso subito.
If the neck is displaced the femoral head is replaced. If the break is lower, a screw and plate or a nail is used. The aim is one: to be able to put full weight on it straight away.
> pose hip 40,5,0,60 3000
Il giorno dopo ci si alza. Prima l'antidolorifico, poi seduti sul bordo, poi in piedi con il deambulatore. Almeno una volta al giorno, ogni giorno, anche di domenica. Controlla la pressione: la prima volta spesso scende.
The next day they get up. First the painkiller, then sitting on the edge, then standing with the frame. At least once a day, every day, Sundays too. Check the blood pressure: the first time it often falls.
> pose hip 0,5,0,0 2000;view front
Cerca la confusione a ogni turno. Una persona di colpo assonnata o distratta può avere un delirium, anche se è tranquilla. Dolore, sete, stipsi, vescica piena, infezione, sonno rotto: sono cause che puoi togliere tu.
Look for confusion on every shift. A person suddenly drowsy or distracted may have delirium, even if calm. Pain, thirst, constipation, a full bladder, infection, broken sleep: these are causes you can remove.
> view lat
Contro la trombosi si continua la profilassi per circa un mese. Sorveglia polpaccio gonfio, dolore al petto, affanno. E la ferita: rossa, calda, che perde ancora dopo giorni, va mostrata al chirurgo.
Against clots, prevention goes on for about a month. Watch for a swollen calf, chest pain, breathlessness. And the wound: red, warm, still leaking after days, it must be shown to the surgeon.
# Tornare a casa | Going home
> pose hip 80,5,0,90 3000;view lat
La dimissione si prepara dal primo giorno. Com'era prima? Faceva le scale? Chi c'è in casa? Una persona che viveva in casa di riposo ha diritto alla stessa riabilitazione degli altri.
Discharge is prepared from day one. How were they before? Did they climb stairs? Who is at home? A person who lived in a care home has the right to the same rehabilitation as anyone else.
> heal;reset;hl femurL,femurR;view front
Chi si è rotto un femore si romperà più facilmente l'altro. Per questo servono due cose. Curare l'osso, con la terapia per l'osteoporosi. E capire perché è caduta: farmaci, vista, pressione, tappeti, scarpe.
A person who broke one hip will more easily break the other. So two things are needed. Treat the bone, with osteoporosis therapy. And find out why they fell: drugs, eyesight, blood pressure, rugs, shoes.
> hl -;j hip;reset;inj garden4;view front
E quando non si opera? Succede, in chi è già molto fragile o vicino alla fine. In questi casi la vita spesso si misura in settimane. L'operazione può comunque servire a togliere dolore: se ne parla insieme.
And when there is no surgery? It happens, in people already very frail or near the end. In these cases life is often measured in weeks. Surgery may still help to ease pain: it is discussed together.
> heal;reset;view front
A casa lascia scritto: quanto peso mettere, l'iniezione o la compressa contro i trombi e fino a quando, gli esercizi, quando togliere i punti, e un numero da chiamare. Una pagina sola, a caratteri grandi.
At home leave in writing: how much weight to put on, the injection or tablet against clots and until when, the exercises, when stitches come out, and a number to call. One page only, in large print.
`, { g: 'hip', goal: 'accompagnare una persona con il femore rotto, dal primo antidolorifico alla casa sicura | go with a person with a broken hip, from the first painkiller to a safe home', ask: `
? Entro quanto rivaluti il dolore dopo il primo antidolorifico? | How soon do you reassess pain after the first painkiller?
- Alla fine del turno | At the end of the shift
+ Entro trenta minuti | Within thirty minutes
- Dopo circa sei ore | After about six hours
= Poi ogni ora, finché è calmo. Anche in chi non sa dirlo a parole. | Then every hour until it settles. Also in people who cannot say it in words.
> heal;reset;inj garden4;view front
? Quando si comincia a mettere in piedi la persona operata? | When does the operated person start standing?
+ Il giorno dopo l'intervento | The day after surgery
- Dopo la radiografia del mese | After the one-month X-ray
- Quando il dolore è sparito | When the pain has gone
= Se non ci sono controindicazioni, almeno una volta al giorno. | Unless there is a contraindication, at least once a day.
> heal;reset;impl hemi;pose hip 40,5,0,60 2500
? Quale farmaco NON è consigliato per il dolore della frattura di femore nell'anziano? | Which drug is NOT recommended for hip fracture pain in older people?
- Il paracetamolo a orari fissi | Paracetamol at regular times
- L'oppioide a dose prudente | An opioid at a careful dose
+ L'antinfiammatorio per bocca | An anti-inflammatory tablet
= Reni, stomaco e cuore rischiano troppo. | Kidneys, stomach and heart are at too much risk.
> heal;reset;view front
! Nella, 88 anni, seconda notte dopo l'intervento | Nella, 88, second night after surgery
Di giorno era lucida. Ora è silenziosa, dorme molto, non segue il discorso e non ha finito la cena. | By day she was clear. Now she is quiet, sleeps a lot, does not follow the talk and has not finished dinner.
? Che cosa pensi? | What do you think?
- È stanca, la lascio dormire fino al mattino | She is tired, I let her sleep until morning
+ Può essere delirium silenzioso, lo cerco subito | It may be quiet delirium, I look for it now
- È la demenza, a quell'età è inevitabile | It is dementia, at that age it is inevitable
= Il cambiamento è improvviso: è questo il segnale. | The change is sudden: that is the signal.
> heal;reset;impl hemi;view front
? Da dove cominci? | Where do you start?
- Da un sedativo e dalle spondine alzate | With a sedative and raised bed rails
- Dalla visita psichiatrica del giorno dopo | With a psychiatric visit the next day
+ Da dolore, saturazione, vescica e sete | With pain, saturation, bladder and thirst
= Prima le cause che si possono togliere. I sedativi spesso peggiorano. | First the causes you can remove. Sedatives often make it worse.
> view lat
` });
OALecture.add('hip-protesi', 'Protesi d\'anca: da dove è passato il chirurgo | Hip replacement: which way the surgeon went', `
# Coppa, testa, stelo | Cup, head, stem
> j hip;reset;impl tha_post;view front
La protesi totale ha tre parti: una coppa nel bacino, uno stelo nel femore e una testina che gira tra i due. L'endoprotesi invece cambia solo il femore, e si usa soprattutto dopo una frattura.
A total replacement has three parts: a cup in the pelvis, a stem in the femur and a small head turning between them. A hemiarthroplasty changes only the femur, and is used mostly after a fracture.
> trasp .6;view front .45
La testina è più piccola di quella vera e la coppa è meno profonda. Nelle prime settimane capsula e muscoli non la trattengono ancora bene. Se la posizione è sbagliata, può uscire. Succede di rado, ma fa molto male.
The small head is smaller than the real one and the cup is shallower. In the first weeks capsule and muscles do not hold it well yet. If the position is wrong it may come out. It is rare, but very painful.
> trasp 1;view lat
Perciò la prima domanda, leggendo la cartella, è: da dove è passato il chirurgo? Da dietro, di lato o da davanti. Da questo dipendono i movimenti da evitare, e anche i disturbi che puoi aspettarti.
So the first question, reading the notes, is: which way did the surgeon go? From behind, from the side or from the front. The movements to avoid depend on this, and so do the problems to expect.
# Tre strade | Three ways in
> impl tha_post;show muscoli;hl piri;view back
Da dietro. Il chirurgo stacca i piccoli muscoli rotatori e poi li ricuce. Vede bene e i glutei restano sani. Il punto debole è dietro: la protesi esce se pieghi molto, incroci e giri la gamba in dentro.
From behind. The surgeon detaches the small rotator muscles and then repairs them. The view is good and the gluteal muscles stay healthy. The weak point is at the back: it comes out with deep bending, crossing and inward turning.
> show muscoli;hl gmed;view lat
Di lato. L'anca è molto stabile, perché dietro nessuno ha toccato nulla. In cambio il medio gluteo può restare debole per un po', e la persona zoppica. Non è pigrizia: servono esercizi e un bastone.
From the side. The hip is very stable, because nothing was touched at the back. In return gluteus medius may stay weak for a while, and the person limps. It is not laziness: exercises and a stick are needed.
> impl tha_ant;view front
Da davanti. Si passa tra i muscoli senza staccarli, e i primi giorni sono spesso più facili. Le lussazioni sono poche. Può restare addormentata la pelle sul lato della coscia, per un piccolo nervo stirato.
From the front. The way goes between muscles without detaching them, and the first days are often easier. Dislocations are few. The skin on the side of the thigh may stay numb, from a small stretched nerve.
# Le precauzioni, oggi | Precautions, today
> impl tha_post;pose hip 110,0,0,90 3000;view lat
Per la via posteriore si insegnano di solito tre divieti. Non piegare l'anca oltre novanta gradi. Non incrociare le gambe. Non girare il piede in dentro. Il ginocchio resta sempre più in basso dell'anca.
For the posterior way three rules are usually taught. Do not bend the hip beyond ninety degrees. Do not cross the legs. Do not turn the foot inwards. The knee always stays lower than the hip.
> impl tha_ant;pose hip -20,0,40,0 2500;view lat
Per la via anteriore è il contrario. Il movimento da evitare è la gamba che va indietro mentre il piede gira in fuori, come in un passo lungo o girandosi di scatto con il piede fermo a terra.
For the anterior way it is the opposite. The movement to avoid is the leg going back while the foot turns out, as in a long step or a sudden turn with the foot planted.
> impl tha_post;pose hip 60,10,0,60 2500;view front
Ma servono davvero per tutti? Due analisi recenti, una con quasi novemila persone, non trovano meno lussazioni con i divieti. Senza, alcuni lasciano prima il bastone. Gli stessi autori dicono che le prove sono deboli.
But does everyone really need them? Two recent analyses, one with almost nine thousand people, find no fewer dislocations with the rules. Without them, some people drop the stick sooner. The authors themselves say the evidence is weak.
> pose hip 0,10,0,0 2000
Che cosa fai tu? Segui l'indicazione scritta del chirurgo, che può essere diversa da persona a persona. Se manca, la chiedi. E non spaventare: chi ha paura di muoversi si muove meno, e guarisce peggio.
What do you do? Follow the surgeon's written instruction, which may differ from person to person. If it is missing, ask. And do not frighten: people afraid to move move less, and recover worse.
# Giorno per giorno | Day by day
> pose hip 40,8,0,60 3000;view front
Il fisioterapista passa il giorno stesso, o entro ventiquattr'ore. Prima di andare a casa la persona deve camminare in piano con un ausilio, fare due o tre gradini e sapere gli esercizi.
The physiotherapist comes the same day, or within twenty-four hours. Before going home the person must walk on the level with an aid, climb two or three steps and know the exercises.
> pose hip 80,8,0,85 3000;view lat
Per sedersi: indietreggia finché senti la sedia, porta avanti la gamba operata, scendi con le mani sui braccioli. Sedia alta e rigida, rialzo sul water, calzascarpe lungo. Via i tappeti dal corridoio.
To sit: step back until you feel the chair, put the operated leg forward, go down with hands on the armrests. A high firm chair, a raised toilet seat, a long shoehorn. No rugs in the hallway.
> heal;reset;inj luss_post_hip;view front
Uno schiocco, un dolore improvviso, la gamba più corta e girata: può essere uscita. Non provare a raddrizzarla. Tienila ferma con cuscini, controlla polso e movimento del piede, lascia a digiuno e chiama.
A clunk, sudden pain, a shorter turned leg: it may have come out. Do not try to straighten it. Keep it still with pillows, check pulse and movement of the foot, keep nil by mouth and call.
> heal;reset;impl tha_post;pose hip 0,8,0,0 1500;view front
E ricorda il resto. Gonfiore per settimane è normale; polpaccio duro e affanno no. Una ferita che perde o arrossa va vista subito: un'infezione presa presto può salvare la protesi.
And remember the rest. Swelling for weeks is normal; a hard calf and breathlessness are not. A wound that leaks or reddens must be seen at once: an infection caught early may save the replacement.
`, { g: 'hip', goal: 'collegare la via chirurgica ai movimenti da evitare e riconoscere una lussazione | link the surgical approach to the movements to avoid and recognise a dislocation', ask: `
? Via posteriore: quale insieme di movimenti è a rischio? | Posterior approach: which set of movements is risky?
+ Piegare molto, incrociare, girare in dentro | Deep bending, crossing, turning inwards
- Gamba indietro e piede girato in fuori | Leg back and foot turned outwards
- Gambe larghe e ginocchia ben distese | Legs apart and knees fully straight
= Il punto debole è dietro: la testina scappa da lì. | The weak point is at the back: the head slips out there.
> heal;reset;impl tha_post;pose hip 110,-10,0,90 2500;view lat
? Dopo la via laterale una persona zoppica. Qual è la causa più probabile? | After the lateral approach a person limps. What is the likeliest cause?
- Protesi uscita dalla coppa | Replacement out of the cup
+ Medio gluteo ancora debole | Gluteus medius still weak
- Poca voglia di camminare | Little will to walk
= Gli esercizi per i glutei e il bastone aiutano. | Exercises for the gluteal muscles and a stick help.
> heal;reset;impl tha_post;show muscoli;hl gmed;view lat
? Che cosa dicono gli studi recenti sui divieti dopo la via posteriore? | What do recent studies say about the rules after the posterior approach?
- Dimezzano le lussazioni nelle prime settimane | They halve dislocations in the first weeks
- Sono pericolosi e vanno sempre tolti | They are dangerous and must always go
+ Non mostrano meno lussazioni, con prove deboli | They show no fewer dislocations, with weak evidence
= Per questo vale l'indicazione scritta del chirurgo per quella persona. | That is why the surgeon's written instruction for that person counts.
> heal;reset;impl tha_post;view front
! Carlo, 70 anni, protesi da cinque giorni | Carlo, 70, replacement five days ago
Via posteriore. A casa si è chinato dalla poltrona bassa per prendere il telefono. Ha sentito uno schiocco. | Posterior approach. At home he bent down from a low armchair to pick up the phone. He felt a clunk.
? Che cosa cerchi guardando la gamba? | What do you look for in the leg?
- Più lunga, con il piede in fuori | Longer, with the foot turned out
+ Più corta, con il ginocchio in dentro | Shorter, with the knee turned in
- Uguale all'altra, ma molto gonfia | Same as the other, but very swollen
= È la lussazione posteriore. Nella frattura, invece, il piede guarda in fuori. | It is a posterior dislocation. In a fracture, instead, the foot points outwards.
> heal;reset;inj luss_post_hip;view front
? E quale nervo controlli? | And which nerve do you check?
- Il femorale: chiedo di sentire l'inguine | The femoral: I ask about feeling in the groin
- L'otturatorio: chiedo di stringere le cosce | The obturator: I ask for the thighs to squeeze
+ Lo sciatico: chiedo di muovere il piede | The sciatic: I ask for the foot to move
= Passa proprio dietro l'articolazione. Prova il piede su e giù, e il tocco sul dorso. | It runs just behind the joint. Test the foot up and down, and touch on its back.
> show nervi;hl sciatic;view back
` });
OALecture.add('hip-artrosi', 'Artrosi dell\'anca: il movimento è la cura | Hip osteoarthritis: movement is the treatment', `
# Che cosa succede dentro | What happens inside
> j hip;reset;only ossa,cart,labbro;trasp .5;hl cartHip;view lat
In un'anca sana la testa scivola su una cartilagine liscia. Non ha vasi: si nutre del liquido dell'articolazione, spremuto a ogni passo. Ecco il primo motivo per muoversi: la cartilagine mangia quando cammini.
In a healthy hip the head glides on smooth cartilage. It has no vessels: it feeds on the joint fluid, squeezed at every step. Here is the first reason to move: cartilage eats when you walk.
> all;trasp 1;hl -;inj coxartrosi;view front
Nell'artrosi la cartilagine si assottiglia, l'osso si ispessisce e fa delle sporgenze. Si irrita anche la capsula, e i muscoli si indeboliscono. Non è solo «consumo»: è tutta l'articolazione che lavora male.
In osteoarthritis the cartilage thins, the bone thickens and forms spurs. The capsule gets irritated too, and muscles weaken. It is not just "wear": it is the whole joint working badly.
> view front .45
La persona dice: «mi fa male l'inguine quando mi alzo, poi si scioglie». A volte il dolore è solo al ginocchio. La rigidità del mattino passa in meno di mezz'ora. Mettere le calze diventa difficile.
The person says: "my groin hurts when I get up, then it loosens". Sometimes the pain is only in the knee. Morning stiffness goes in less than half an hour. Putting on socks becomes hard.
# Riconoscerla | Recognising it
> pose hip 60,0,-20,60 2500;view front
Il primo movimento che si perde è girare la gamba in dentro. Con età, dolore da sforzo e rigidità breve, di solito la diagnosi si fa senza radiografia. L'immagine serve se qualcosa non torna.
The first movement to go is turning the leg inwards. With age, pain on effort and short stiffness, the diagnosis is usually made without an X-ray. A picture is needed if something does not fit.
> heal;reset;view front
E un'immagine brutta non significa dolore forte. C'è chi ha radiografie consumate e cammina bene, e chi soffre molto con poco danno. Chiedi quello che conta: che cosa non riesci più a fare?
And an ugly picture does not mean strong pain. Some people have worn X-rays and walk well, others suffer a lot with little damage. Ask what counts: what can you no longer do?
> show muscoli;hl gmed;view lat
Non tutto il dolore dell'anca è artrosi. Se fa male di lato, sul rilievo dell'osso, e di notte su quel fianco, spesso sono i tendini dei glutei. Dolore a riposo, febbre o dimagrimento vanno visti subito.
Not all hip pain is osteoarthritis. If it hurts on the side, over the bony bump, and at night on that side, it is often the gluteal tendons. Pain at rest, fever or weight loss must be seen at once.
# La cura che funziona | The treatment that works
> heal;hl -;reset;pose hip 30,20,0,30 3000
La cura di base è l'esercizio, per tutti, a qualsiasi età. Rinforzo delle gambe e cammino, scelti con la persona. All'inizio il dolore può aumentare un poco: dirlo prima evita che smetta al terzo giorno.
The basic treatment is exercise, for everyone, at any age. Leg strengthening and walking, chosen with the person. At first pain may rise a little: saying so beforehand stops people quitting on day three.
> show muscoli;hl gmed,psoas;pose hip 0,30,0,0 3000;view front
Tre esercizi semplici. Alzarsi e sedersi dieci volte. In piedi, tenendosi al tavolo, portare la gamba di lato. Camminare ogni giorno un poco più di ieri. Meglio pochi minuti sempre che un'ora la domenica.
Three simple exercises. Stand up and sit down ten times. Standing, holding the table, move the leg sideways. Walk each day a little more than yesterday. Better a few minutes always than an hour on Sundays.
> hl -;pose hip 0,0,0,0 2000;view front .6
A ogni passo l'anca porta circa due volte e mezzo il peso del corpo. Ecco perché dimagrire aiuta: ogni chilo perso pesa meno, più volte. Chi perde il dieci per cento sta meglio di chi perde il cinque.
At every step the hip carries about two and a half times body weight. That is why losing weight helps: each kilo lost counts several times over. People who lose ten per cent do better than those who lose five.
> pose hip 80,5,0,90 2500;view lat
I farmaci accompagnano, non sostituiscono. L'antinfiammatorio alla dose più bassa e per poco, controllando stomaco, reni e pressione. Paracetamolo e oppioidi deboli danno poco. Gli oppioidi forti qui non si usano.
Drugs go alongside, they do not replace. An anti-inflammatory at the lowest dose and for a short time, checking stomach, kidneys and blood pressure. Paracetamol and weak opioids give little. Strong opioids are not used here.
# Quando si opera | When surgery comes
> impl tha_post;pose hip 0,5,0,0 1500;view front
Si pensa alla protesi quando il dolore toglie sonno, passeggiate e gesti di ogni giorno, e il resto non basta. Non serve aspettare di non camminare più. Età, peso e fumo, da soli, non escludono nessuno.
A replacement is considered when pain takes away sleep, walks and daily gestures, and the rest is not enough. There is no need to wait until you can no longer walk. Age, weight and smoking alone exclude nobody.
> show muscoli;hl gmed;pose hip 0,20,0,0 2500;view front
Chi arriva all'intervento più forte, si rialza prima. Quindi gli esercizi non finiscono quando si entra in lista: cominciano. È anche il momento per smettere di fumare, curare i denti e sistemare la casa.
People who reach surgery stronger get up sooner. So the exercises do not end when you join the list: they begin. It is also the time to stop smoking, see to the teeth and get the home ready.
> heal;hl -;reset;pose hip 50,10,0,60 2500
Le tue parole contano. Non dire «le ossa si toccano» o «è tutto consumato»: chi lo sente si ferma. Di' piuttosto: «l'articolazione è irritata, e muoverla con regolarità la aiuta».
Your words matter. Do not say "bone on bone" or "it is all worn out": people who hear this stop moving. Say instead: "the joint is irritated, and moving it regularly helps".
> pose hip 0,0,0,0 2000;view front
In sintesi: muoversi, perdere peso se serve, scarpe comode, un bastone dal lato giusto, farmaci con misura. La protesi è una buona carta, ma viene dopo. E prima di tutto questo, ascoltare che cosa manca a quella persona.
In short: move, lose weight if needed, comfortable shoes, a stick on the right side, drugs in moderation. The replacement is a good card, but it comes later. And before all this, listen to what that person misses.
`, { g: 'hip', goal: 'spiegare l\'artrosi senza spaventare e proporre un movimento possibile | explain osteoarthritis without frightening and suggest movement people can do', ask: `
? Qual è la cura di base dell'artrosi dell'anca? | What is the basic treatment of hip osteoarthritis?
- Il riposo, per non consumarla di più | Rest, so as not to wear it further
+ L'esercizio, adattato alla persona | Exercise, adapted to the person
- L'oppioide forte, a orari fissi | A strong opioid, at regular times
= Rinforzo e cammino, con peso sotto controllo e informazioni chiare. | Strengthening and walking, with weight under control and clear information.
> heal;reset;pose hip 30,20,0,30 2500
? Quale movimento si perde di solito per primo? | Which movement is usually lost first?
+ Girare la gamba in dentro | Turning the leg inwards
- Stendere bene il ginocchio | Straightening the knee fully
- Alzare la punta del piede | Lifting the front of the foot
= La capsula irritata si stringe e lo blocca presto. | The irritated capsule tightens and blocks it early.
> heal;reset;pose hip 60,0,-20,60 2500;view front
? A ogni passo in piano l'anca porta circa… | At every step on the level the hip carries about…
- la metà esatta del peso del corpo | exactly half of body weight
- quasi dieci volte il peso del corpo | almost ten times body weight
+ due volte e mezzo il peso del corpo | two and a half times body weight
= Misurato con protesi che contengono sensori. | Measured with replacements containing sensors.
> heal;reset;view front
! Rosa, 66 anni, «ho le anche finite» | Rosa, 66, "my hips are finished"
Ha artrosi da due anni. Ha smesso di camminare per paura di consumarle. Prende spesso un antinfiammatorio. | She has had osteoarthritis for two years. She stopped walking for fear of wearing them out. She often takes an anti-inflammatory.
? Come le rispondi? | How do you answer her?
- «Ha ragione, meglio risparmiarle finché può» | "You are right, better to spare them while you can"
- «Non è niente, alla sua età fa male a tutti» | "It is nothing, at your age everyone hurts"
+ «Muoverle le aiuta: troviamo da dove partire» | "Moving helps them: let's find where to start"
= Accogli la paura, poi proponi un primo passo piccolo e concreto. | Welcome the fear, then offer a first step that is small and concrete.
> heal;reset;inj coxartrosi;view front
? Che cosa controlli per l'antinfiammatorio? | What do you check about the anti-inflammatory?
+ Dose, durata, stomaco, reni e pressione | Dose, duration, stomach, kidneys, blood pressure
- Solo l'orario, perché si vende senza ricetta | Only the time, since it needs no prescription
- Niente, è più sicuro del movimento | Nothing, it is safer than movement
= Va usato alla dose più bassa e per il tempo più breve. | It should be used at the lowest dose for the shortest time.
> heal;reset;view front
` });
OALecture.add('hip-passo', 'Il passo, il bacino che cade e il bastone | Walking, the dropping pelvis and the stick', `
# Stare su una gamba | Standing on one leg
> j hip;reset;view front
Camminare vuol dire stare su una gamba sola, tante volte di fila. A ogni passo il corpo intero si appoggia su un'anca, mentre l'altra gamba vola in avanti. Senza un aiuto, il bacino cadrebbe dal lato che vola.
Walking means standing on one leg, many times in a row. At every step the whole body rests on one hip, while the other leg swings forward. Without help, the pelvis would drop on the swinging side.
> show muscoli;hl gmed;view lat
L'aiuto è qui: il medio gluteo, sul fianco. Quando appoggi a destra, il medio gluteo destro tira giù il bacino dal suo lato e lo tiene dritto. Lavora a ogni passo, per tutta la vita.
Here is the help: gluteus medius, on the side. When you stand on the right, the right gluteus medius pulls the pelvis down on its side and keeps it level. It works at every step, all life long.
> view back
Questa forza si somma al peso. Così l'articolazione porta circa due volte e mezzo il peso del corpo, e un po' di più sulle scale. Se inciampi, molto di più: l'anca paga i passi incerti.
This force adds to the weight. So the joint carries about two and a half times body weight, and a little more on stairs. If you stumble, much more: the hip pays for unsteady steps.
# Il segno di Trendelenburg | The Trendelenburg sign
> test trendelenburg;view back
Se il medio gluteo è debole, succede questo. La persona sta sulla gamba malata e il bacino cade dall'altra parte. Il lato che scende è quello sano: è l'errore più comune, quindi fermati e guarda bene.
If gluteus medius is weak, this happens. The person stands on the bad leg and the pelvis drops on the other side. The side that drops is the good one: it is the commonest mistake, so stop and look carefully.
> heal;reset;show nervi,muscoli;hl gmed;view back
Le cause sono diverse. Muscolo indebolito dopo una frattura o una protesi, tendine consumato, dolore che spegne la forza, oppure il nervo gluteo superiore ferito. Quel nervo può soffrire anche per un'iniezione nel punto sbagliato.
The causes differ. A muscle weakened after a fracture or replacement, a worn tendon, pain that switches off strength, or an injured superior gluteal nerve. That nerve may also suffer from an injection in the wrong spot.
> hl -;test trendelenburg;view back
Per non cadere, molti buttano il busto sopra la gamba malata a ogni passo. Sembra che dondolino. Funziona, ma stanca la schiena. Se vedi questo passo nuovo in una persona, scrivilo e segnalalo.
To avoid falling, many people throw the trunk over the bad leg at every step. They seem to sway. It works, but it tires the back. If you see this new gait in a person, record and report it.
> heal;reset;show muscoli;hl gmed;view back
Come lo provi? Mettiti davanti, con le tue mani pronte a sostenere. Chiedi di stare su una gamba per dieci secondi, poi sull'altra. Guarda il bacino, non il piede. Se la persona è instabile, non farlo da solo.
How do you test it? Stand in front, with your hands ready to support. Ask them to stand on one leg for ten seconds, then the other. Watch the pelvis, not the foot. If the person is unsteady, do not do it alone.
# Il bastone | The stick
> hl -;reset;view front
Il bastone va nella mano opposta alla gamba malata. Anca destra che fa male, bastone a sinistra. Sembra strano, ma avanza insieme alla gamba malata e allarga la base proprio quando serve.
The stick goes in the hand opposite the bad leg. Right hip hurts, stick in the left hand. It seems odd, but it moves together with the bad leg and widens the base just when it is needed.
> show muscoli;hl gmed;view front
In persone operate all'anca, il bastone dall'altro lato ha tolto circa un quarto del lavoro ai muscoli del fianco. Però carica di più l'anca sana. Per questo va rivisto ogni tanto, non dato per sempre.
In people with a hip replacement, the stick on the opposite side took away about a quarter of the work of the side muscles. But it loads the good hip more. So it should be reviewed now and then, not given for ever.
> hl -;pose hip 20,0,0,10 2500;view lat
Altezza giusta: persona in piedi, braccio lungo il fianco, il manico arriva alla piega del polso. Il gomito resta un po' piegato. Il puntale di gomma va guardato: se è liscio o storto, si cambia.
Right height: person standing, arm by the side, the handle reaches the crease of the wrist. The elbow stays slightly bent. Look at the rubber tip: if it is smooth or crooked, change it.
> pose hip 20,0,0,10 2000;view front
Il passo si insegna con tre parole: bastone, malata, sana. Il bastone va avanti, la gamba malata lo raggiunge, la sana supera. All'inizio dillo a voce alta insieme alla persona. Dopo pochi giorni il ritmo viene da solo.
Teach the step with three words: stick, bad, good. The stick goes forward, the bad leg joins it, the good one passes. At first say it aloud together. After a few days the rhythm comes by itself.
# Deambulatore, scale, cadute | Frame, stairs, falls
> pose hip 30,5,0,40 2500;view lat
Il bastone toglie poco peso. Se la persona ha bisogno di più sostegno, serve il deambulatore. Si porta avanti di un passo, poi entra la gamba malata, poi la sana. Il corpo resta dentro, non dietro.
A stick takes off little weight. If the person needs more support, a frame is needed. Move it one step forward, then the bad leg goes in, then the good one. The body stays inside, not behind.
> pose hip 60,0,0,70 3000
Sulle scale c'è una frase da insegnare: la buona va in paradiso, la malata all'inferno. Si sale con la gamba sana per prima. Si scende con la malata per prima. Una mano sempre sul corrimano.
On stairs there is a phrase to teach: good leg up to heaven, bad leg down to hell. Going up, the good leg goes first. Going down, the bad leg goes first. One hand always on the rail.
> pose hip 0,0,0,0 2000;view front
Le stampelle si regolano due o tre dita sotto l'ascella, e il peso va sulle mani. Chi si appoggia con le ascelle schiaccia nervi e vasi, e dopo qualche giorno sente le mani addormentate.
Crutches are set two or three fingers below the armpit, and weight goes on the hands. People who lean on their armpits squash nerves and vessels, and after some days feel their hands go numb.
> show muscoli;hl gmed;pose hip 0,30,0,0 2500;view front
Intanto si allena il muscolo: gamba di lato in piedi, tenendosi al lavandino, poche volte ma ogni giorno. E si toglie ciò che fa inciampare: ciabatte aperte, tappeti, fili, corridoio buio di notte.
Meanwhile train the muscle: leg out to the side while standing, holding the sink, a few times but every day. And remove what trips people: open slippers, rugs, wires, a dark hallway at night.
`, { g: 'hip', goal: 'leggere un passo che dondola e insegnare bastone, deambulatore e scale | read a swaying walk and teach stick, frame and stairs', ask: `
? Anca destra debole. La persona sta sulla gamba destra: che cosa vedi? | Weak right hip. The person stands on the right leg: what do you see?
- Il bacino scende a destra | The pelvis drops on the right
+ Il bacino scende a sinistra | The pelvis drops on the left
- Il bacino ruota all'indietro | The pelvis turns backwards
= Cade il lato sano, quello che è sollevato da terra. | The good side drops, the one lifted off the ground.
> heal;reset;test trendelenburg;view back
? Fa male l'anca sinistra. In quale mano va il bastone? | The left hip hurts. Which hand holds the stick?
+ Nella destra, insieme alla gamba sinistra | The right, together with the left leg
- Nella sinistra, vicino al punto che fa male | The left, near the painful spot
- In quella che la persona usa per scrivere | The one the person writes with
= Dal lato opposto aiuta i muscoli del fianco malato. | On the opposite side it helps the muscles of the bad hip.
> heal;reset;show muscoli;hl gmed;view front
? Fin dove arriva il manico del bastone, a braccio disteso? | How high is the stick's handle, with the arm straight down?
- Al rilievo dell'osso del fianco | At the bony bump of the hip
- A metà dell'avambraccio | Halfway up the forearm
+ Alla piega del polso | At the crease of the wrist
= Così il gomito resta leggermente piegato e può spingere. | That way the elbow stays slightly bent and can push.
> heal;reset;view front
! Antonio, 77 anni, scale di casa | Antonio, 77, the stairs at home
Protesi all'anca destra da due settimane. Deve salire un piano. Ha il corrimano a sinistra e un bastone. | Right hip replacement two weeks ago. He must climb one floor. The rail is on the left and he has a stick.
? Quale gamba sale per prima? | Which leg goes up first?
+ La sinistra, quella sana | The left, the good one
- La destra, quella operata | The right, the operated one
- Una qualsiasi, se va piano | Either one, if he goes slowly
= La gamba sana solleva il corpo. A scendere, invece, va prima la destra. | The good leg lifts the body. Going down, the right one goes first.
> heal;reset;impl tha_post;pose hip 50,5,0,60 2500;view lat
? Dopo un mese cammina con il busto che dondola a destra. | After a month he walks with his trunk swaying to the right.
- È un'abitudine: non serve farci caso | It is a habit: no need to notice it
+ Il gluteo è debole: lo segnalo al fisioterapista | The gluteus is weak: I tell the physiotherapist
- La protesi è lunga: torna in sala operatoria | The implant is long: back to theatre
= Con esercizi mirati spesso migliora. Se peggiora di colpo, va visto dal chirurgo. | With targeted exercises it often improves. If it suddenly worsens, the surgeon must see it.
> show muscoli;hl gmed;view back
` });
OALecture.add('hip-bambino', 'L\'anca del bambino che zoppica | The hip of the limping child', `
# Appena nato | Newborn
> j hip;reset;only ossa,cart,labbro;hl hipR;view front
Il modello è di un adulto: usalo per orientarti. Nel neonato gran parte dell'anca è ancora cartilagine e la coppa è poco profonda. Cresce rotonda solo se la testa le sta dentro, al centro.
The model is an adult: use it to find your way. In a newborn much of the hip is still cartilage and the cup is shallow. It grows round only if the head sits inside it, in the centre.
> all;hl -;pose hip 80,40,20,90 3000;view front
La posizione amica è questa: cosce piegate e aperte, come una ranocchia. Fasciare le gambe dritte e unite aumenta il rischio di displasia. Se si usa la fascia, le anche devono potersi aprire e piegare.
This is the friendly position: thighs bent and open, like a frog. Wrapping the legs straight and together raises the risk of dysplasia. If a wrap is used, the hips must be free to open and bend.
> pose hip 90,50,0,90 3000
Il medico prova le anche alla nascita e di nuovo a sei-otto settimane. L'ecografia si fa se la prova non convince, se il bambino era podalico o se un genitore o fratello ha avuto problemi all'anca da piccolo.
The doctor tests the hips at birth and again at six to eight weeks. A scan is done if the test is doubtful, if the baby was breech, or if a parent or sibling had hip trouble as a small child.
> pose hip 90,40,0,90 2000;view lat
Se serve, si mette una bretella morbida che tiene le gambe aperte, meglio entro le prime sei settimane. Insegna ai genitori a cambiare il pannolino senza toglierla e a guardare la pelle nelle pieghe, ogni giorno.
If needed, a soft harness keeps the legs open, best within the first six weeks. Teach parents to change the nappy without removing it and to look at the skin in the folds, every day.
# Zoppica: fretta o no? | Limping: hurry or not?
> heal;reset;view front
Un bambino che zoppica non lo fa per capriccio. E attenzione: il dolore dell'anca spesso si sente alla coscia o al ginocchio. Se il ginocchio fa male ma è normale, guarda sempre l'anca.
A child who limps is not being naughty. And beware: hip pain is often felt in the thigh or knee. If the knee hurts but looks normal, always check the hip.
> only ossa,capsula;hl capsHip;view front
La causa più comune è la sinovite transitoria. Arriva spesso dopo un raffreddore: zoppica, ma sta bene, senza febbre alta. Passa in una o due settimane con riposo e un antidolorifico. Però è una diagnosi che si fa per esclusione.
The commonest cause is transient synovitis. It often comes after a cold: the child limps, but is well, with no high fever. It passes in one or two weeks with rest and a painkiller. But it is a diagnosis made by exclusion.
> pose hip 45,20,20,45 2500
Quello che si esclude è l'artrite settica: pus nell'articolazione. Febbre, il bambino non appoggia il piede, sta fermo con l'anca piegata e aperta e piange se la muovi. Qui contano le ore, non i giorni.
What must be excluded is septic arthritis: pus in the joint. Fever, the child will not put the foot down, lies still with the hip bent and open, and cries if you move it. Here hours count, not days.
> view front .5
I medici sommano quattro indizi: febbre, non carica, globuli bianchi alti, esami dell'infiammazione alti. Più ne trovi, più è probabile. Ma il punteggio non dà certezze: un bambino che sta male va visto lo stesso.
Doctors add up four clues: fever, no weight bearing, high white cells, high inflammation tests. The more you find, the likelier it is. But the score gives no certainty: a child who looks ill must be seen anyway.
# Età diverse, cause diverse | Different ages, different causes
> heal;all;hl -;reset;inj necrosi;view front
Tra i quattro e i dieci anni pensa alla malattia di Perthes. La testa del femore resta senza sangue, si indebolisce e poi si rifà, in anni. Colpisce i maschi cinque volte più delle femmine.
Between four and ten years think of Perthes disease. The femoral head loses its blood supply, weakens and then rebuilds, over years. It affects boys five times more often than girls.
> view front .45
Comincia piano: un bambino vivace che zoppica dopo aver corso e perde movimento nell'anca. L'obiettivo della cura è che la testa torni rotonda. Per la famiglia sono mesi di sport vietati: ascolta anche questo.
It starts slowly: a lively child who limps after running and loses hip movement. The aim of treatment is for the head to become round again. For the family it means months without sport: listen to this too.
> heal;reset;hl femurR;view front;pose hip 20,5,35,20 2500
Nell'adolescente la testa può scivolare sul collo, lungo la linea di crescita. Spesso è un ragazzo sovrappeso, con dolore al ginocchio da settimane e il piede girato in fuori. In uno studio la diagnosi arrivava dopo tre mesi.
In teenagers the head may slip on the neck, along the growth line. It is often an overweight youngster, with knee pain for weeks and the foot turned out. In one study the diagnosis came after three months.
> pose hip 15,5,40,10 1500;view front .5
Se lo sospetti, il ragazzo non cammina più: carrozzina, e subito in ospedale. Un passo sbagliato può far scivolare la testa di colpo e toglierle il sangue. Di solito si fissa con una vite entro uno o due giorni.
If you suspect it, the youngster stops walking: wheelchair, and straight to hospital. One wrong step may make the head slip suddenly and cut off its blood. It is usually fixed with a screw within a day or two.
# Con la famiglia | With the family
> heal;hl -;reset;view front
Per visitare un bambino comincia da lontano. Guardalo camminare e giocare. Chiedigli di indicare con un dito dove fa male. L'anca malata la tocchi per ultima, con le mani calde, e se piange ti fermi.
To examine a child start from afar. Watch them walk and play. Ask them to point with one finger to where it hurts. Touch the bad hip last, with warm hands, and stop if they cry.
> pose hip 30,15,10,30 2000
Ai genitori spiega quando tornare subito: febbre, non appoggia più il piede, dolore che lo sveglia di notte, sempre più male. Dolore notturno, stanchezza e lividi chiedono un controllo del sangue.
Tell the parents when to come back at once: fever, no longer puts the foot down, pain that wakes them at night, getting worse. Night pain, tiredness and bruises call for a blood test.
> pose hip 0,0,0,0 1500
E tieni gli occhi aperti. Un bambino che non cammina ancora non si rompe il femore da solo. Se il racconto non torna con l'età o cambia, parlane subito con il pediatra e il responsabile, senza accusare.
And keep your eyes open. A child who cannot walk yet does not break a femur alone. If the story does not fit the age or keeps changing, talk at once to the paediatrician and your lead, without accusing.
`, { g: 'hip', goal: 'capire quando un bambino che zoppica può aspettare e quando no | tell when a limping child can wait and when they cannot', ask: `
? Quale bambino che zoppica va visto subito? | Which limping child must be seen at once?
- Ha avuto il raffreddore e ora gioca seduto | Had a cold and is now playing seated
+ Ha la febbre e non appoggia più il piede | Has a fever and will not put the foot down
- Ha un livido sulla tibia e corre piano | Has a bruise on the shin and runs slowly
= Può essere un'artrite settica: contano le ore. | It may be septic arthritis: hours count.
> heal;reset;pose hip 45,20,20,45 2000;view front
? Un ragazzo di 13 anni ha male al ginocchio da un mese. Il ginocchio è normale. Che cosa controlli? | A 13-year-old has had knee pain for a month. The knee is normal. What do you check?
+ L'anca, perché il dolore può venire da lì | The hip, because the pain may come from there
- La caviglia, perché regge tutto il peso | The ankle, because it takes all the weight
- La schiena, perché cresce troppo in fretta | The back, because it grows too fast
= La testa del femore che scivola fa male spesso solo al ginocchio. | A slipping femoral head often hurts only in the knee.
> heal;reset;hl femurR;pose hip 20,5,35,20 2000;view front
? Come si fascia un neonato senza danno per le anche? | How do you wrap a newborn without harming the hips?
- Gambe dritte e ben strette tra loro | Legs straight and held close together
- Una gamba piegata e l'altra distesa | One leg bent and the other straight
+ Gambe libere di piegarsi e di aprirsi | Legs free to bend and to open
= La testa del femore resta al centro della coppa. | The femoral head stays in the centre of the cup.
> heal;reset;pose hip 80,40,20,90 2500;view front
! Luca, 5 anni, zoppica da ieri | Luca, 5, limping since yesterday
Settimana scorsa ha avuto il raffreddore. Ora ha 38,8 °C, sta fermo sul lettino e urla se gli sfiori la gamba. | Last week he had a cold. Now he has 38.8 °C, lies still on the couch and screams if you brush his leg.
? Come lo leggi? | How do you read it?
- Sinovite dopo raffreddore, si aspetta | Synovitis after a cold, we wait
- Capriccio, vuole restare a casa da scuola | A tantrum, he wants to stay off school
+ Possibile infezione dell'anca, chiamo ora | Possible hip infection, I call now
= Il raffreddore può ingannare: febbre e non muoversi pesano di più. | The cold can mislead: fever and not moving weigh more.
> heal;reset;only ossa,capsula;hl capsHip;view front
? Che cosa prepari mentre arriva il medico? | What do you prepare while the doctor comes?
+ Digiuno, accesso venoso, prelievi, analgesia | Nil by mouth, venous access, bloods, pain relief
- Merenda, ginnastica dolce e borsa calda | A snack, gentle exercise and a hot pack
- Tutore rigido e appuntamento tra tre giorni | A rigid brace and a visit in three days
= Può servire svuotare l'articolazione in sala. Le emocolture si fanno prima dell'antibiotico. | The joint may need draining in theatre. Blood cultures come before antibiotics.
> view front
` });
OALecture.add('hip-ventro', 'L\'iniezione ventroglutea, passo per passo | The ventrogluteal injection, step by step', `
# Perché di lato | Why on the side
> j hip;reset;show nervi;hl sciatic;view back
Dietro, nella natica, passa il nervo sciatico, il più grosso del corpo. Un'iniezione nel punto sbagliato può lasciare un piede che cade per sempre. Per questo la sede dietro oggi si sconsiglia.
Behind, in the buttock, runs the sciatic nerve, the largest in the body. An injection in the wrong place may leave a foot that drops for ever. That is why the site at the back is discouraged today.
> hl -;show muscoli;hl gmed;view lat
Di lato c'è un muscolo spesso, il medio gluteo, lontano dallo sciatico e dai grandi vasi. Sopra ha di solito meno grasso. In un gruppo di anziani il muscolo misurava quattro centimetri qui, e due e mezzo dietro.
On the side there is a thick muscle, gluteus medius, far from the sciatic nerve and large vessels. It usually has less fat over it. In a group of older people the muscle measured four centimetres here, and two and a half behind.
> view lat .5
In diciassette studi messi insieme, l'iniezione di lato faceva meno male e lasciava meno sangue e meno lividi di quella dietro. Un motivo in più per impararla bene, anche se in reparto tanti non la usano.
In seventeen studies put together, the injection on the side hurt less and left less blood and fewer bruises than the one behind. One more reason to learn it well, even if many on the ward do not use it.
# Trovare la V | Finding the V
> hl femurR,hipR;view lat 1.15
Servono tre punti d'osso, e li senti con la mano. Il grande trocantere, il rilievo sul lato della coscia. La spina iliaca davanti, la punta dell'osso del fianco. E la cresta iliaca, il bordo in alto.
You need three bony points, and you feel them with your hand. The greater trochanter, the bump on the side of the thigh. The front iliac spine, the tip of the hip bone. And the iliac crest, the edge at the top.
> hl femurR;view lat .85
Usa la mano opposta al fianco: mano destra per l'anca sinistra, mano sinistra per la destra. Il palmo si appoggia sul trocantere, le dita guardano verso la testa e il pollice verso l'ombelico.
Use the hand opposite the hip: right hand for the left hip, left hand for the right one. The palm rests on the trochanter, fingers point to the head and the thumb to the belly button.
> hl hipR;view lat .85
L'indice va sulla spina iliaca davanti. Il medio si allarga all'indietro, verso la cresta. Tra le due dita si apre una V. L'ago entra al centro della V, non vicino alle dita e non sopra l'osso.
The index finger goes on the front iliac spine. The middle finger spreads back, towards the crest. A V opens between the two fingers. The needle goes in the centre of the V, not near the fingers and not over the bone.
> hl gmed;pose hip 25,0,0,30 2500;view lat
Mettila comoda: sul fianco opposto, con il ginocchio sopra un po' piegato. Così il muscolo si rilassa. Va bene anche supina. Se senti il muscolo duro, aspetta e falla respirare: un muscolo contratto fa più male.
Make the person comfortable: on the opposite side, with the top knee slightly bent. The muscle relaxes. Lying on the back is fine too. If the muscle feels hard, wait and let them breathe: a tense muscle hurts more.
# Pungere | Injecting
> view lat .35
Tira la pelle di lato di circa due centimetri, con la mano che non punge, e tienila lì. È la tecnica a Z: quando la pelle torna a posto, il canale si chiude e il farmaco non risale.
Pull the skin about two centimetres to one side with the hand that is not injecting, and hold it there. This is the Z-track: when the skin goes back, the channel closes and the drug does not leak up.
> hl gmed;view lat .35
Ago ad angolo retto, veloce. Poi inietta piano, circa dieci secondi per ogni millilitro. Lascia l'ago fermo ancora dieci secondi, estrai, e solo dopo lascia andare la pelle. Premi con una garza, senza massaggiare.
Needle at a right angle, fast. Then inject slowly, about ten seconds for each millilitre. Leave the needle still for ten more seconds, withdraw, and only then let go of the skin. Press with gauze, without rubbing.
> show vasi;hl gmed;view lat .5
Aspirare prima di iniettare? Per i vaccini non serve più. Per gli altri farmaci segui la scheda del prodotto e la procedura del tuo reparto. Se torna sangue, butta tutto e ricomincia con materiale nuovo.
Aspirate before injecting? For vaccines it is no longer needed. For other drugs follow the product leaflet and your ward's procedure. If blood comes back, throw everything away and start again with new equipment.
> show muscoli;hl gmed;view lat
Quanto volume? Di regola fino a tre millilitri nell'adulto. In un anziano o in una persona magra meglio non più di due. Chi ha molto grasso può aver bisogno di un ago più lungo: guarda, tocca, poi scegli.
How much volume? As a rule up to three millilitres in an adult. In an older or thin person, better no more than two. Someone with a lot of fat may need a longer needle: look, feel, then choose.
# Prima e dopo | Before and after
> impl tha_post;view lat
Quando cambiare posto? Protesi d'anca o ferita da quel lato, pelle infetta, gonfiore, livido grande. E prima chiedi degli anticoagulanti: un'iniezione nel muscolo può fare un ematoma. Se c'è un dubbio, chiama prima di pungere.
When to change place? A hip replacement or wound on that side, infected skin, swelling, a large bruise. And first ask about anticoagulants: an injection into muscle may cause a haematoma. If in doubt, call before you inject.
> heal;reset;show nervi;hl sciatic;view back
Se durante l'iniezione la persona sente una scossa lungo la gamba, fermati ed estrai. Prova il piede: su, giù, il tocco sul dorso. Scrivi l'ora e chiama. Un piede che non si alza va visto subito.
If during the injection the person feels a shock down the leg, stop and withdraw. Test the foot: up, down, touch on its back. Write the time and call. A foot that will not lift must be seen at once.
> hl -;show muscoli;hl gmed;view lat
Alla fine cambia fianco a ogni dose e scrivi lato, sede, farmaco e ora. Guarda la persona mentre si alza: se zoppica, torna a controllare. E la prima volta provala con un collega esperto accanto.
At the end change side with each dose and record side, site, drug and time. Watch the person as they get up: if they limp, check again. And the first time, do it with an experienced colleague beside you.
`, { g: 'hip', goal: 'trovare la V sul fianco e fare un\'iniezione sicura | find the V on the side of the hip and give a safe injection', ask: `
? Dove appoggi il palmo per trovare la sede? | Where do you rest your palm to find the site?
- Sulla cresta iliaca, in alto | On the iliac crest, at the top
- Sull'osso sacro, dietro | On the sacrum, at the back
+ Sul grande trocantere | On the greater trochanter
= Poi l'indice va sulla spina iliaca davanti e il medio verso la cresta. | Then the index goes to the front iliac spine and the middle finger towards the crest.
> heal;reset;hl femurR;view lat .4
? Devi pungere l'anca sinistra. Quale mano cerca i punti? | You must inject the left hip. Which hand finds the points?
+ La destra | The right
- La sinistra | The left
- Una qualsiasi | Either one
= La mano opposta al fianco: così l'indice cade davanti. | The hand opposite the hip: that way the index falls at the front.
> heal;reset;hl hipR;view lat .4
? Perché non si sceglie la natica, dietro? | Why not choose the buttock, at the back?
- Perché lì il muscolo è troppo spesso | Because the muscle is too thick there
+ Perché lì passa il nervo sciatico | Because the sciatic nerve runs there
- Perché lì la pelle guarisce male | Because the skin heals badly there
= Il danno può lasciare un piede che cade. | The damage may leave a foot that drops.
> heal;reset;show nervi;hl sciatic;view back
! Il signor Franco, 82 anni, molto magro | Mr Franco, 82, very thin
È prescritta un'iniezione intramuscolare di 3 ml. Prende un anticoagulante per una fibrillazione. | An intramuscular injection of 3 ml is prescribed. He takes an anticoagulant for atrial fibrillation.
? Che cosa fai prima di prepararla? | What do you do before preparing it?
- La divido subito tra i due deltoidi | I split it at once between the two deltoids
- La faccio nella natica, dove c'è più spazio | I give it in the buttock, where there is more room
+ Chiamo il medico per l'anticoagulante e il volume | I call the doctor about the anticoagulant and volume
= Rischio di ematoma e volume alto per un muscolo sottile: forse esiste un'altra via. | Risk of haematoma and a high volume for a thin muscle: there may be another route.
> heal;reset;show muscoli;hl gmed;view lat
? Si decide di farla di lato, in due volte da 1,5 ml. Dopo che cosa fai? | It is decided to give it on the side, as two doses of 1.5 ml. What do you do afterwards?
- Massaggio forte per far assorbire prima | Firm massage for faster absorption
+ Premo a lungo e ricontrollo la zona più tardi | I press for long and check the area again later
- Impacco caldo e subito una passeggiata | A hot pack and a walk straight away
= Con l'anticoagulante il livido può crescere nelle ore dopo. | With an anticoagulant the bruise may grow in the following hours.
> view lat .4
` });

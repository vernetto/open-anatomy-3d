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
L'anca è l'opposto della spalla. È profonda, stabile, forte. Quando stai su una gamba sola porta circa tre volte il tuo peso, perché al peso si aggiunge la forza dei muscoli che tengono dritto il bacino.
The hip is the opposite of the shoulder. It is deep, stable, strong. When you stand on one leg it carries about three times your weight, because the pull of the muscles that keep the pelvis level is added to it.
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
Contro la trombosi: movimento, caviglie su e giù, eparina per circa cinque settimane secondo prescrizione. Insegna l'iniezione a chi la farà a casa.
Against clots: movement, ankles up and down, heparin for about five weeks as prescribed. Teach the injection to whoever will give it at home.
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

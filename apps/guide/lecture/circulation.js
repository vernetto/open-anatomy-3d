/* Il sistema circolatorio: lezione completa in 14 capitoli e otto percorsi brevi (gruppo «ci»). Comandi: APP.action in apps/circulation/app.js. */
OALecture.add('circulation', 'Il sistema circolatorio | The circulatory system', `
# Un anello con due pompe | A ring with two pumps
> tab=map;v=0;g=0;sy=0;co=ox
Ecco tutte le maggiori arterie e vene del corpo. I puntini di luce sono il sangue. Guarda dove vanno.
Here are all the major arteries and veins of the body. The dots of light are the blood. Watch where they go.
> tab=map;v=0;sy=a
Le arterie portano il sangue via dal cuore. Hanno pareti spesse ed elastiche, perché la pressione è alta.
Arteries carry blood away from the heart. Their walls are thick and elastic, because pressure is high.
> tab=map;v=0;sy=v
Le vene lo riportano. Hanno pareti sottili, si allargano facilmente, e negli arti hanno valvole.
Veins bring it back. Their walls are thin, they widen easily, and in the limbs they have valves.
> tab=map;v=0;sy=0
A riposo quasi due terzi del sangue stanno nelle vene. Sono il serbatoio del corpo.
At rest almost two thirds of the blood is in the veins. They are the body's reservoir.
> tab=trip;to=rad;sd=r;st=0;far=1
Il cuore è fatto di due pompe in fila. La sinistra manda il sangue al corpo, la destra ai polmoni. È un anello solo, quindi pompano la stessa quantità.
The heart is two pumps in a row. The left sends blood to the body, the right to the lungs. It is one ring, so they pump the same amount.

# Il cuore nutre sé stesso | The heart feeds itself
> tab=map;v=lca;co=ox
Dall'aorta, subito sopra la valvola, nascono le due coronarie. La sinistra è corta e si divide in due.
Just above the valve, the two coronary arteries arise from the aorta. The left is short and divides in two.
> tab=map;v=lad
L'interventricolare anteriore scende fino alla punta. Nutre la parete davanti e gran parte del setto. Se si chiude, cede la pompa.
The anterior interventricular runs down to the apex. It supplies the front wall and most of the septum. If it closes, the pump fails.
> tab=map;v=lcx
La circonflessa gira a sinistra e va dietro. Un suo infarto può vedersi poco nell'ECG normale.
The circumflex turns left and goes behind. Its infarction may show little on a standard ECG.
> tab=map;v=rca
La coronaria destra nutre il cuore destro e la parete bassa. Di solito nutre anche i nodi che danno il ritmo: aspettati battiti lenti.
The right coronary supplies the right heart and the lower wall. It usually feeds the nodes that set the rhythm too: expect slow beats.
> tab=map;v=csi
Il sangue usato torna dal seno coronario. È il più povero di ossigeno di tutto il corpo. Il cuore non ha riserve: se lavora di più, gli serve più flusso.
Used blood returns through the coronary sinus. It is the poorest in oxygen in the whole body. The heart has no reserve: if it works harder, it needs more flow.

# L'aorta, la grande strada | The aorta, the main road
> tab=map;v=aas
L'aorta ascendente è larga circa tre centimetri. Riceve tutta la gittata del cuore sinistro.
The ascending aorta is about three centimetres wide. It receives the whole output of the left heart.
> tab=map;v=aar
Dall'arco partono tre vasi. Il primo è il tronco brachiocefalico, che dà carotide e succlavia di destra. Poi la carotide sinistra, poi la succlavia sinistra.
Three vessels leave the arch. The first is the brachiocephalic trunk, which gives the right carotid and subclavian. Then the left carotid, then the left subclavian.
> tab=map;v=ath
Scende nel torace a sinistra della colonna e dà le intercostali. Da qui arriva anche una parte del sangue del midollo spinale.
It runs down the chest to the left of the spine and gives the intercostals. Part of the spinal cord's blood comes from here too.
> tab=map;v=aab
Passato il diaframma è addominale. Davanti dà il tronco celiaco e le due mesenteriche, ai lati le renali. All'ombelico si divide.
Past the diaphragm it is abdominal. In front it gives the coeliac trunk and the two mesenterics, at the sides the renals. At the navel it divides.
> tab=map;v=aab
Una massa che pulsa sopra l'ombelico, con dolore alla schiena e pressione bassa, è un'emergenza. Chiama e non premere.
A pulsating mass above the navel, with back pain and low pressure, is an emergency. Call, and do not press.

# Collo e viso | Neck and face
> tab=map;v=cca;sd=r
La carotide comune sale a lato della trachea. A metà collo si divide. Qui c'è un sensore della pressione: premere forte può rallentare il cuore.
The common carotid climbs beside the trachea. At mid-neck it divides. Here sits a pressure sensor: pressing hard may slow the heart.
> tab=map;v=eca
L'esterna nutre collo, viso e cuoio capelluto, con rami che si intrecciano. Per questo una ferita della testa sanguina tanto.
The external supplies neck, face and scalp, with interlacing branches. This is why a head wound bleeds so much.
> tab=map;v=sta
La temporale superficiale si sente davanti all'orecchio. Se dopo i cinquant'anni fa male e pulsa poco, e la vista si annebbia, avvisa subito: si può perdere l'occhio.
The superficial temporal is felt in front of the ear. If after fifty it hurts and pulses little, and sight blurs, report at once: the eye can be lost.
> tab=map;v=ijv
Il sangue scende nella giugulare interna, di solito a lato della carotide. È la più usata per il catetere centrale.
Blood goes down the internal jugular, usually lateral to the carotid. It is the one most used for a central line.
> tab=map;v=ejv
L'esterna si vede sotto la pelle. Gonfia in una persona seduta vuol dire che il sangue fa fatica a entrare nel cuore.
The external is visible under the skin. Swollen in a sitting person, it means blood struggles to enter the heart.

# Il cervello | The brain
> tab=map;v=ica;sd=r
Al cervello arrivano quattro arterie. Le due carotidi interne portano circa il settanta per cento del sangue.
Four arteries reach the brain. The two internal carotids carry about seventy per cent of the blood.
> tab=map;v=vta
Le due vertebrali salgono nei fori delle vertebre, entrano nel cranio e si uniscono nella basilare.
The two vertebrals climb through the openings of the vertebrae, enter the skull and join into the basilar.
> tab=map;v=mca
La cerebrale media si apre a ventaglio sul lato. Bocca storta, braccio debole, parola difficile: pensa a lei, guarda l'ora e chiama.
The middle cerebral fans out over the side. Crooked mouth, weak arm, difficult speech: think of it, note the time and call.
> tab=map;v=aca
L'anteriore sta in mezzo ai due emisferi. Se si chiude è debole soprattutto la gamba.
The anterior lies between the two hemispheres. If it closes, the leg is weakest.
> tab=map;v=bar
La basilare nutre il tronco encefalico. Vertigine, vista doppia, sonnolenza: anche questo è un ictus.
The basilar supplies the brainstem. Vertigo, double vision, drowsiness: this is a stroke too.
> tab=map;v=pco
Le comunicanti chiudono il cerchio: è il circolo di Willis. Può salvare una zona se un vaso si chiude, ma non in tutti è completo.
The communicating arteries close the ring: it is the circle of Willis. It may save an area if a vessel closes, but not in everyone is it complete.
> tab=map;v=sss
Il sangue torna nei seni, canali tenuti aperti dalla dura. Da qui alla giugulare.
Blood returns in the sinuses, channels held open by the dura. From here to the jugular.

# Il braccio | The arm
> tab=map;v=sub;sd=r
La succlavia passa sotto la clavicola. Nell'ascella cambia nome e diventa ascellare.
The subclavian passes under the collarbone. In the armpit it changes name and becomes axillary.
> tab=map;v=bra
Nel braccio è la brachiale. È l'arteria del bracciale, e nel lattante è il polso da cercare.
In the arm it is the brachial. It is the artery of the cuff, and in an infant the pulse to look for.
> tab=map;v=rad
Al gomito si divide in due. La radiale va verso il pollice: è il polso di tutti i giorni, l'emogas, la linea arteriosa.
At the elbow it divides in two. The radial goes towards the thumb: the everyday pulse, the blood gas, the arterial line.
> tab=map;v=uln
L'ulnare va verso il mignolo. Le due si uniscono nel palmo con due arcate: se una si chiude, l'altra può bastare.
The ulnar goes towards the little finger. The two join in the palm through two arches: if one closes, the other may be enough.
> tab=care;ci=ago.prl
Le vene superficiali sono quelle che pungi. Prima la mediana, poi la cefalica. Per ultima la basilica, perché sotto ha arteria e nervo.
Surface veins are the ones you puncture. First the median, then the cephalic. The basilic last, because artery and nerve lie beneath.
> tab=map;v=cev
Se la persona farà dialisi, la cefalica dell'avambraccio va risparmiata. Serve per la fistola.
If the person will need dialysis, the forearm cephalic must be spared. It is needed for the fistula.

# Torace e piccolo circolo | Chest and pulmonary circulation
> tab=map;v=svc
Dalle braccia e dalla testa il sangue entra nella cava superiore. Nelle persone misurate porta circa un terzo della gittata.
From arms and head blood enters the superior vena cava. In the people measured it carries about a third of the output.
> tab=map;v=azy
L'azygos raccoglie la parete del torace. È anche una strada di riserva quando una cava è chiusa.
The azygos collects the chest wall. It is also a spare road when a vena cava is blocked.
> tab=map;v=ptr
Dal ventricolo destro parte il tronco polmonare. Porta sangue scuro, ma è un'arteria, perché va via dal cuore.
The pulmonary trunk leaves the right ventricle. It carries dark blood, but it is an artery, because it goes away from the heart.
> tab=map;v=plb
Si divide fino ai capillari attorno agli alveoli. Qui la pressione media è circa quattordici, sei volte meno che nell'aorta.
It divides down to the capillaries around the alveoli. Mean pressure here is about fourteen, six times less than in the aorta.
> tab=map;v=pvs
Le vene polmonari riportano sangue rosso all'atrio sinistro. Se il ventricolo sinistro non ce la fa, la pressione sale qui, e l'acqua esce negli alveoli.
The pulmonary veins bring red blood back to the left atrium. If the left ventricle cannot cope, pressure rises here and water leaks into the alveoli.

# Addome e reni | Abdomen and kidneys
> tab=map;v=ctk
Il tronco celiaco è corto. Dà tre rami: per stomaco, milza e fegato.
The coeliac trunk is short. It gives three branches: for stomach, spleen and liver.
> tab=map;v=sma
La mesenterica superiore nutre il tenue e mezzo colon. Dolore fortissimo con pancia morbida, in chi ha la fibrillazione atriale: può essere un embolo qui.
The superior mesenteric supplies the small bowel and half the colon. Very strong pain with a soft belly, in someone with atrial fibrillation: it may be an embolus here.
> tab=map;v=ima
La mesenterica inferiore nutre il resto, fino al retto.
The inferior mesenteric supplies the rest, down to the rectum.
> tab=map;v=ren
Ai due reni va quasi un quinto del sangue. Non per nutrirli: per filtrarlo. Se la pressione cala, l'urina è il primo segno che il rene se ne accorge.
The two kidneys get almost a fifth of the blood. Not to feed them: to filter it. If pressure falls, urine is the first sign that the kidney notices.
> tab=map;v=ivc
La cava inferiore sale a destra dell'aorta. In una donna a fine gravidanza l'utero la schiaccia: falla girare sul fianco sinistro.
The inferior vena cava climbs to the right of the aorta. In late pregnancy the womb squeezes it: turn the woman onto her left side.

# La vena porta | The portal vein
> tab=map;v=0;g=0;sy=po
Il sangue dell'intestino ha una strada tutta sua. Passa dal fegato prima di tornare al cuore.
Blood from the bowel has a road of its own. It goes through the liver before returning to the heart.
> tab=map;v=por
La porta nasce dall'unione di splenica e mesenterica superiore. Dà al fegato circa tre quarti del suo sangue.
The portal vein forms where splenic and superior mesenteric join. It gives the liver about three quarters of its blood.
> tab=map;v=hev
Il fegato trattiene zuccheri, farmaci e veleni. Poi il sangue esce dalle sovraepatiche ed entra nella cava.
The liver keeps sugars, drugs and poisons. Then blood leaves through the hepatic veins and enters the vena cava.
> tab=map;v=lgv
Se il fegato è duro, la pressione sale e il sangue torna indietro. Gonfia le vene dell'esofago: sono le varici. Questa vena qui è disegnata, nel modello manca.
If the liver is hard, pressure rises and blood goes backwards. It swells the veins of the oesophagus: these are varices. This vein is drawn here, it is missing from the model.
> tab=care;ci=urg.por
Vomito con sangue rosso o feci nere in chi ha la cirrosi: chiama, persona di lato, due accessi, niente per bocca.
Vomiting red blood or black stools in a person with cirrhosis: call, person on their side, two lines, nothing by mouth.

# Bacino e gamba | Pelvis and leg
> tab=map;v=iia;sd=r
L'iliaca interna nutre bacino e glutei. Una frattura del bacino può perdere litri qui, senza una goccia fuori.
The internal iliac supplies pelvis and buttocks. A broken pelvis can lose litres here, without a drop outside.
> tab=map;v=fem
L'esterna passa sotto il legamento inguinale e diventa femorale. Da fuori a dentro trovi nervo, arteria, vena.
The external passes under the inguinal ligament and becomes femoral. From outside in you find nerve, artery, vein.
> tab=map;v=pop
Dietro il ginocchio è la poplitea. Poi si divide in tibiale anteriore, tibiale posteriore e fibulare.
Behind the knee it is the popliteal. Then it divides into anterior tibial, posterior tibial and fibular.
> tab=care;ci=pol.gam
Quattro polsi da cercare. Dopo un'angiografia dall'inguine, confronta quelli del piede con prima e con l'altro lato.
Four pulses to look for. After angiography through the groin, compare the foot ones with before and with the other side.
> tab=care;ci=pol.abi
L'indice caviglia-braccio dice quanto sangue arriva in fondo. Si controlla prima di stringere una gamba con un bendaggio.
The ankle-brachial index tells how much blood reaches the end. Check it before wrapping a leg tightly.

# Il ritorno dalla gamba | The way back from the leg
> tab=map;v=gsv;sd=r
Le vene della gamba sono due reti. La grande safena è la vena più lunga del corpo, e sta in superficie.
The leg veins are two networks. The great saphenous is the longest vein in the body, and runs near the surface.
> tab=map;v=ptv
Le vene profonde accompagnano le arterie e portano quasi tutto il sangue. Una trombosi qui può arrivare ai polmoni.
Deep veins run with the arteries and carry almost all the blood. A clot here can reach the lungs.
> tab=map;v=fev
Attenzione al nome. La femorale superficiale dei referti è una vena profonda.
Beware of the name. The superficial femoral vein in reports is a deep vein.
> tab=care;ci=urg.tvp
Un polpaccio gonfio da un solo lato, più di tre centimetri dell'altro: sospetta la trombosi. Non massaggiare.
A calf swollen on one side only, more than three centimetres over the other: suspect a clot. Do not massage.
> tab=care;ci=urg.emb
La strada del coagulo: femorale, cava, cuore destro, arteria polmonare. Affanno improvviso in chi è stato a letto: chiama.
The road of the clot: femoral, vena cava, right heart, pulmonary artery. Sudden breathlessness in someone who has been in bed: call.

# Le pressioni | The pressures
> tab=num;pre=rest;nc=pr
Ora coloriamo i vasi con la pressione. In aorta la media è novantatré. Nell'atrio destro circa tre. È questa differenza che fa girare il sangue.
Now let us colour the vessels by pressure. In the aorta the mean is ninety-three. In the right atrium about three. This difference makes the blood go round.
> tab=num;pre=rest;nc=pr
Nelle grandi arterie la pressione cala appena. Cade nelle arteriole, che si stringono e si aprono come rubinetti.
In the large arteries pressure barely falls. It drops in the arterioles, which narrow and open like taps.
> tab=num;pre=std;nc=pr
Ora la persona si alza. Al piede si aggiunge il peso della colonna di sangue. Nelle vene si arriva a circa novanta o cento. Nel collo le vene si svuotano.
Now the person stands up. At the foot the weight of the blood column is added. In the veins it reaches about ninety to a hundred. In the neck the veins empty.
> tab=num;pre=wal;nc=pr
Se cammina, il polpaccio spreme le vene e le valvole fermano il ritorno. Al piede la pressione scende a venti o trenta.
On walking, the calf squeezes the veins and valves stop the backflow. At the foot pressure drops to twenty or thirty.
> tab=care;ci=pre.brc
Ecco perché il braccio sta all'altezza del cuore. Dieci centimetri più giù aggiungono circa otto millimetri di mercurio.
This is why the arm stays at heart level. Ten centimetres lower adds about eight millimetres of mercury.

# Le portate | The flows
> tab=num;pre=rest;nc=fl
Ora i colori dicono quanto sangue passa. A riposo il cuore ne manda circa cinque litri e otto al minuto. Le portate dei singoli vasi sono stime del nostro modello.
Now colours show how much blood goes through. At rest the heart sends about five point eight litres a minute. Flows in single vessels are estimates of our model.
> tab=num;pre=rest;nc=fl
Intestino e fegato ne prendono circa un quarto, i muscoli un quinto, i reni poco meno. Il cervello il tredici per cento. La somma fa sempre la gittata.
Bowel and liver take about a quarter, muscles a fifth, kidneys a little less. The brain thirteen per cent. The sum is always the output.
> tab=num;pre=max;nc=fl
Corsa al massimo. La gittata triplica. Sette litri su dieci vanno ai muscoli. Intestino e reni si stringono, il cervello resta uguale.
Running flat out. Output triples. Seven litres in ten go to the muscles. Bowel and kidneys narrow, the brain stays the same.
> tab=num;pre=vas;nc=pr
Se i vasi si aprono tutti insieme, come nella sepsi, la pressione cala anche se il cuore corre.
If vessels all open together, as in sepsis, pressure falls even though the heart races.
> tab=num;pre=hf;nc=pr
Se il cuore è debole, il sangue si accumula prima della pompa. Affanno, perché sale nei polmoni. Caviglie gonfie, perché sale nelle vene.
If the heart is weak, blood piles up before the pump. Breathlessness, because it rises in the lungs. Swollen ankles, because it rises in the veins.

# Quando si perde sangue | When blood is lost
> tab=num;pre=bl;nc=pr
Un litro in meno. Guarda la pressione: è ancora quasi normale. I vasi si sono stretti e il cuore accelera.
One litre less. Look at the pressure: still almost normal. Vessels have narrowed and the heart speeds up.
> tab=num;pre=bl;nc=fl
Chi paga sono la pelle, i muscoli, i reni. Mani fredde, ritorno capillare lento, poca urina: questi sono i segni che arrivano prima.
The price is paid by skin, muscles, kidneys. Cold hands, slow capillary refill, little urine: these are the signs that come first.
> tab=num;pre=sho;nc=pr
Due litri. Ora anche la pressione cede. Nella realtà va peggio che nel modello: chi arriva qui può fermarsi.
Two litres. Now pressure gives way too. In reality it goes worse than in the model: a person who gets here may arrest.
> tab=care;ci=urg.emo
Se il sangue è fuori, premi forte e diritto sulla ferita, e non mollare per guardare. Chiama subito.
If the blood is outside, press hard and straight on the wound, and do not let go to look. Call at once.
> tab=trip;to=rad;sd=r;st=0;far=1
Hai fatto il giro completo. Scegli un vaso e seguilo da solo, dal cuore e ritorno. Poi prova gli esercizi.
You have gone all the way round. Choose a vessel and follow it on your own, from the heart and back. Then try the exercises.
`);

OALecture.group('ci', 'Un distretto alla volta | One district at a time');
OALecture.add('gc', 'Il grande circolo | The systemic circulation', `
# La strada di andata | The way out
> tab=trip;to=fem;sd=r;st=0;far=1
Il grande circolo parte dal ventricolo sinistro e finisce nell'atrio destro. Seguiamolo fino alla coscia.
The systemic circulation starts at the left ventricle and ends at the right atrium. Let us follow it to the thigh.
> tab=trip;to=fem;st=1
Aorta ascendente. Qui passa tutta la gittata. Subito sopra la valvola le coronarie ne prendono una piccola parte.
Ascending aorta. The whole output goes through here. Just above the valve the coronaries take a small share.
> tab=map;v=aar
Nell'arco partono i vasi di testa e braccia. Chi scende è quello che resta.
In the arch the vessels for head and arms leave. What goes down is what remains.
> tab=map;v=aab
Nell'addome partono i rami per intestino e reni. Alla biforcazione, a riposo, resta meno di un quinto.
In the abdomen the branches for bowel and kidneys leave. At the bifurcation, at rest, less than a fifth remains.
> tab=map;v=cia
Le iliache comuni si dividono: l'interna al bacino, l'esterna alla gamba.
The common iliacs divide: the internal to the pelvis, the external to the leg.

# I capillari e il ritorno | The capillaries and the way back
> tab=trip;to=fem;st=cap
Nei capillari il sangue quasi si ferma: meno di un millimetro al secondo. Qui cede ossigeno e prende anidride carbonica.
In the capillaries blood almost stops: less than a millimetre a second. Here it gives up oxygen and takes carbon dioxide.
> tab=map;v=fev
Torna nella vena femorale, accanto all'arteria.
It returns in the femoral vein, beside the artery.
> tab=map;v=ivc
Poi passa nelle vene iliache e nella cava inferiore.
Then it goes through the iliac veins and the inferior vena cava.
> tab=trip;to=fem;st=ra
Arriva nell'atrio destro. La pressione è quasi zero: della spinta iniziale non resta niente.
It reaches the right atrium. Pressure is almost zero: nothing is left of the initial push.

# I rami, uno dopo l'altro | The branches, one after another
> tab=map;v=lca
Il primo a servirsi è il cuore. Le coronarie nascono dove l'aorta comincia, e si riempiono quando il cuore si rilascia.
The heart serves itself first. The coronaries arise where the aorta begins, and fill when the heart relaxes.
> tab=map;v=bct
Il tronco brachiocefalico è lungo pochi centimetri e sta davanti alla trachea. Chi ha una cannula tracheale può ferirlo: sangue dalla cannula è sempre un allarme.
The brachiocephalic trunk is a few centimetres long and lies in front of the trachea. A tracheostomy tube can injure it: blood from the tube is always an alarm.
> tab=map;v=cca;sd=l
A sinistra la carotide nasce direttamente dall'arco. I due lati quindi non sono uguali.
On the left the carotid arises straight from the arch. So the two sides are not the same.
> tab=map;v=sub;sd=l
Poi la succlavia sinistra. Da lei nascono anche la vertebrale e la toracica interna, che il chirurgo usa per il bypass.
Then the left subclavian. The vertebral and the internal thoracic arise from it too; surgeons use the latter for bypass.
> tab=map;v=pia;sd=r
Nel torace partono le intercostali, una sotto ogni costa. Per questo l'ago nel torace si mette sopra il bordo della costa, non sotto.
In the chest the intercostals leave, one under each rib. This is why a needle in the chest goes above the edge of a rib, not below.
> tab=map;v=ctk
Sotto il diaframma il tronco celiaco, per stomaco, fegato e milza.
Under the diaphragm the coeliac trunk, for stomach, liver and spleen.
> tab=map;v=ren
Poi le renali, una per lato. Sotto di loro si forma la maggior parte degli aneurismi dell'aorta addominale.
Then the renals, one on each side. Below them most aneurysms of the abdominal aorta form.

# Che cosa cambia lungo la strada | What changes along the way
> tab=num;pre=rest;nc=pr
La pressione media resta quasi uguale fino alle arterie del polso e del piede. Per questo la misuri al braccio e vale per tutte.
Mean pressure stays almost the same down to the arteries of wrist and foot. This is why you measure it at the arm and it holds for all.
> tab=num;pre=rest;nc=pr
Poi vengono le arteriole. Sono sottili, hanno tanto muscolo, e qui la pressione cade da circa ottantacinque a trentacinque.
Then come the arterioles. They are thin, have plenty of muscle, and here pressure falls from about eighty-five to thirty-five.
> tab=num;pre=rest;nc=fl
La portata invece si divide a ogni bivio. In ogni punto la somma dei rami è uguale al tronco da cui nascono.
Flow instead divides at every fork. At each point the sum of the branches equals the trunk they arise from.
> tab=trip;to=fem;st=cap
I capillari sono miliardi. Ognuno è sottile come un globulo rosso, ma tutti insieme hanno un'area enorme, e il sangue rallenta.
Capillaries number in the billions. Each is as thin as a red cell, but together their area is huge, and blood slows down.

# Le due cave | The two venae cavae
> tab=map;v=svc
La cava superiore raccoglie testa, collo e braccia. È lunga sette centimetri circa e non ha valvole.
The superior vena cava collects head, neck and arms. It is about seven centimetres long and has no valves.
> tab=map;v=svc
Se un tumore o un coagulo la chiude, si gonfiano viso, collo e braccia, soprattutto al mattino. Tieni la persona con la testa alta e avvisa subito.
If a tumour or a clot blocks it, face, neck and arms swell, above all in the morning. Keep the person's head up and report at once.
> tab=map;v=ivc
La cava inferiore è più larga e raccoglie tutto il resto. Nel modello porta quasi due terzi del ritorno.
The inferior vena cava is wider and collects all the rest. In the model it carries almost two thirds of the return.
> tab=map;v=csi
C'è poi una terza entrata, piccola: il seno coronario, con il sangue del cuore.
There is then a third, small entrance: the coronary sinus, with the heart's own blood.
> tab=trip;to=fem;sd=r;st=0;far=1
Un giro intero dura circa un minuto: cinque litri di sangue, poco meno di sei litri al minuto.
A full round takes about a minute: five litres of blood, a little under six litres a minute.
`, { g: 'ci', goal: 'seguire il sangue dal ventricolo sinistro all\'atrio destro | follow the blood from the left ventricle to the right atrium', ask: `
? Dove finisce il grande circolo? | Where does the systemic circulation end?
+ Nell'atrio destro | In the right atrium
- Nell'atrio sinistro | In the left atrium
- Nel ventricolo destro | In the right ventricle
= Lì arrivano le due cave. | The two venae cavae arrive there.
> tab=map;v=ivc
? Quale ramo dell'arco nasce per primo? | Which branch of the arch arises first?
+ Tronco brachiocefalico | Brachiocephalic trunk
- Succlavia di sinistra | Left subclavian artery
- Carotide di sinistra | Left carotid artery
= Dà carotide e succlavia di destra. | It gives the right carotid and subclavian.
> tab=map;v=bct
? Perché la pressione si può misurare al braccio? | Why can pressure be measured at the arm?
+ Nelle grandi arterie è quasi uguale | In large arteries it is almost the same
- Il braccio è più vicino ai polmoni | The arm is closer to the lungs
- Le vene del braccio non hanno valvole | The arm veins have no valves
= Cade solo dopo, nelle arteriole. | It falls only later, in the arterioles.
> tab=num;pre=rest;nc=pr
! Il dolore che lacera | The tearing pain
Un uomo di 62 anni ha un dolore improvviso fra le scapole. Al braccio destro ha 178, al sinistro 132. | A man of 62 has sudden pain between the shoulder blades. His right arm reads 178, his left 132.
? A quale vaso pensi? | Which vessel do you think of?
+ All'aorta, che si sta dissecando | The aorta, which is dissecting
- Alla coronaria destra, che è chiusa | The right coronary, which is blocked
- Alla cava, che è stretta dal fegato | The vena cava, squeezed by the liver
= La parete si scolla e può chiudere la succlavia di un lato. Dillo subito al medico, con i due valori. | The wall splits and may close the subclavian on one side. Tell the doctor at once, with both readings.
> tab=map;v=aas
` });
OALecture.add('pc', 'Il piccolo circolo | The pulmonary circulation', `
# Andata e ritorno dai polmoni | To the lungs and back
> tab=map;v=0;g=0;sy=p
Il piccolo circolo è corto: dal ventricolo destro ai polmoni e all'atrio sinistro. Il sangue ci passa tutto, a ogni giro.
The pulmonary circuit is short: from the right ventricle to the lungs and the left atrium. All the blood goes through it, every round.
> tab=map;v=ptr
Il tronco polmonare è largo circa venticinque millimetri. Porta sangue scuro.
The pulmonary trunk is about twenty-five millimetres wide. It carries dark blood.
> tab=map;v=pda
Si divide in due. La destra passa dietro l'aorta.
It divides in two. The right one passes behind the aorta.
> tab=map;v=plb
Poi un'arteria per ogni lobo e per ogni segmento, accanto al bronco.
Then an artery for each lobe and each segment, beside the bronchus.
> tab=map;v=pvs
Il ritorno: di solito quattro vene, rosse, che entrano nell'atrio sinistro.
The way back: usually four veins, red, entering the left atrium.

# Bassa pressione | Low pressure
> tab=num;pre=rest;nc=pr
La massima è circa venticinque, la media quattordici. I polmoni offrono poca resistenza.
Systolic is about twenty-five, the mean fourteen. The lungs offer little resistance.
> tab=num;pre=hf;nc=pr
Se il cuore sinistro è debole la pressione sale nelle vene polmonari. L'acqua passa negli alveoli: la persona respira solo da seduta.
If the left heart is weak pressure rises in the pulmonary veins. Water passes into the alveoli: the person can breathe only sitting up.
> tab=care;ci=urg.emb
Se un coagulo chiude un ramo, il ventricolo destro trova un muro. È l'embolia polmonare.
If a clot blocks a branch, the right ventricle hits a wall. This is pulmonary embolism.

# Lo scambio | The exchange
> tab=trip;to=plb;sd=r;st=cap
I capillari del polmone avvolgono gli alveoli. In meno di un secondo il sangue si riempie di ossigeno e lascia l'anidride carbonica.
Lung capillaries wrap the alveoli. In less than a second the blood fills with oxygen and leaves carbon dioxide.
> tab=map;v=plb
Le arterie polmonari fanno una cosa che le altre non fanno: se in una zona manca l'ossigeno, si stringono. Il sangue va dove c'è aria.
Pulmonary arteries do something others do not: if an area lacks oxygen, they narrow. Blood goes where there is air.
> tab=map;v=pda;sd=r
Se tutto il polmone ha poco ossigeno, come nella BPCO grave, si stringono tutte. La pressione sale, e il ventricolo destro alla lunga si stanca.
If the whole lung is short of oxygen, as in severe COPD, they all narrow. Pressure rises, and in the long run the right ventricle tires.
> tab=map;v=plb;sd=l
Anche la gravità conta. Da sdraiati su un fianco, il polmone che sta sotto riceve più sangue.
Gravity counts too. Lying on one side, the lower lung gets more blood.
> tab=map;v=plb;sd=r
Con un polmone solo malato, spesso la saturazione è migliore con il polmone sano in basso. Provalo e guarda il saturimetro.
With only one diseased lung, saturation is often better with the healthy lung down. Try it and watch the oximeter.
> tab=map;v=pvi
Il sangue rosso si raccoglie nelle vene dei segmenti e dei lobi, che corrono lontano dai bronchi.
Red blood collects in the veins of segments and lobes, which run away from the bronchi.

# Uguale a destra e a sinistra | The same right and left
> tab=num;pre=rest;nc=fl
Dal cuore destro escono circa cinque litri e otto al minuto. Dal sinistro gli stessi. Sono in fila, non possono essere diversi a lungo.
About five point eight litres a minute leave the right heart. The same from the left. They are in a row, they cannot differ for long.
> tab=num;pre=max;nc=pr
Sotto sforzo passano diciassette litri, ma la pressione sale molto meno di tre volte. I capillari chiusi si aprono e fanno posto.
On effort seventeen litres go through, but pressure rises much less than threefold. Closed capillaries open and make room.
> tab=num;pre=hf;nc=pr
Se il sinistro cede, per qualche battito il destro manda più di quanto il sinistro riesca a prendere. Il sangue in più resta nei polmoni.
If the left fails, for a few beats the right sends more than the left can take. The extra blood stays in the lungs.
> tab=num;pre=hf;nc=pr;pos=sit
Mettere la persona seduta trattiene sangue nelle gambe. Ai polmoni ne arriva meno, e respira meglio.
Sitting the person up holds blood in the legs. Less reaches the lungs, and breathing eases.

# Il coagulo che arriva | The clot that arrives
> tab=map;v=fev
Quasi sempre parte da una vena profonda della gamba o del bacino.
It almost always starts from a deep vein of leg or pelvis.
> tab=map;v=ivc
Sale nella cava, senza trovare ostacoli: le vene diventano sempre più larghe.
It climbs the vena cava meeting no obstacle: veins get wider and wider.
> tab=map;v=ptr
Passa il cuore destro e arriva dove i vasi tornano a stringersi. Se è grande si ferma alla biforcazione del tronco.
It passes the right heart and arrives where vessels narrow again. If it is large it stops at the bifurcation of the trunk.
> tab=map;v=plb
Se è piccolo arriva in periferia: dolore quando si respira, tosse, a volte sangue.
If it is small it reaches the periphery: pain on breathing, cough, sometimes blood.
> tab=care;ci=urg.emb
Affanno improvviso, polso veloce, saturazione bassa, torace che all'ascolto sembra normale. Non aspettare: chiama.
Sudden breathlessness, fast pulse, low saturation, a chest that sounds normal. Do not wait: call.
> tab=map;v=0;g=0;sy=p
La causa è in basso, l'effetto in alto. Guarda sempre anche le gambe.
The cause is low down, the effect is high up. Always look at the legs too.

# Riassumiamo | To sum up
> tab=trip;to=plb;sd=r;st=0;far=1
Ventricolo destro, tronco, arterie, capillari, vene, atrio sinistro. Sono sei tappe, e il sangue le fa in pochi secondi.
Right ventricle, trunk, arteries, capillaries, veins, left atrium. Six stops, and blood makes them in a few seconds.
> tab=map;v=ptr
Ricorda i colori scambiati: qui l'arteria è scura e la vena è rossa. È l'unico posto del corpo adulto dove succede.
Remember the swapped colours: here the artery is dark and the vein is red. It is the only place in the adult body where this happens.
> tab=num;pre=rest;nc=pr
E ricorda la pressione bassa. Il ventricolo destro è sottile: un aumento improvviso lo mette in difficoltà in pochi minuti.
And remember the low pressure. The right ventricle is thin: a sudden rise puts it in trouble within minutes.
> tab=map;v=pvs
Un farmaco in vena passa sempre di qui prima di arrivare al corpo. Anche una bolla d'aria o un coagulo.
A drug given into a vein always passes here before reaching the body. So does an air bubble or a clot.
> tab=care;ci=ago.cvc
Per questo, quando si toglie un catetere centrale, la persona sta distesa e la medicazione deve chiudere bene.
This is why, when a central catheter is removed, the person lies flat and the dressing must seal well.
`, { g: 'ci', goal: 'spiegare perché affanno ed embolia nascono qui | explain why breathlessness and embolism arise here', ask: `
? Perché l'arteria polmonare è un'arteria? | Why is the pulmonary artery an artery?
+ Porta il sangue via dal cuore | It carries blood away from the heart
- Porta sangue ricco di ossigeno | It carries oxygen-rich blood
- Ha la pressione più alta di tutte | It has the highest pressure of all
= Conta il verso, non il colore. | Direction matters, not colour.
> tab=map;v=ptr
? Quanto è la pressione media nell'arteria polmonare? | What is mean pressure in the pulmonary artery?
+ Circa 14 mmHg | About 14 mmHg
- Circa 93 mmHg | About 93 mmHg
- Circa 50 mmHg | About 50 mmHg
= Il limite alto della norma a riposo è intorno a 20. | The upper limit of normal at rest is around 20.
> tab=num;pre=rest;nc=pr
? Che cosa fa un'arteria polmonare se manca ossigeno? | What does a pulmonary artery do when oxygen is short?
+ Si stringe | It narrows
- Si allarga | It widens
- Resta uguale | It stays the same
= Manda il sangue dove c'è aria. Nel resto del corpo succede il contrario. | It sends blood where there is air. In the rest of the body the opposite happens.
> tab=map;v=plb
! Seduto sul bordo del letto | Sitting on the edge of the bed
Un uomo di 80 anni con infarto vecchio respira male da sdraiato e ha espettorato schiumoso. | A man of 80 with an old heart attack breathes badly lying down and has frothy sputum.
? Dove è salita la pressione? | Where has pressure risen?
+ Nelle vene polmonari | In the pulmonary veins
- Nelle vene della porta | In the portal veins
- Nelle arterie renali | In the renal arteries
= Il cuore sinistro non svuota. Seduto, gambe giù, ossigeno se prescritto, e chiama. | The left heart does not empty. Sitting, legs down, oxygen if prescribed, and call.
> tab=map;v=pvs
` });
OALecture.add('tc', 'Testa e collo | Head and neck', `
# Le quattro strade | The four roads
> tab=map;v=0;g=enc;sy=a
Il cervello pesa poco più di un chilo e prende circa settecentocinquanta millilitri al minuto. Sempre, giorno e notte.
The brain weighs little more than a kilo and takes about seven hundred and fifty millilitres a minute. Always, day and night.
> tab=map;v=ica;sd=r
La carotide interna sale senza dare rami nel collo ed entra nell'osso temporale.
The internal carotid climbs without giving branches in the neck and enters the temporal bone.
> tab=map;v=mca
Il suo ramo maggiore è la cerebrale media: viso, braccio, parola.
Its largest branch is the middle cerebral: face, arm, speech.
> tab=map;v=vta
Da dietro arrivano le vertebrali. Nutrono tronco, cervelletto e vista.
From behind come the vertebrals. They supply brainstem, cerebellum and sight.
> tab=map;v=mma
La meningea media sta fuori dal cervello, contro l'osso sottile della tempia. Un colpo può romperla: la persona sta bene, poi si addormenta.
The middle meningeal lies outside the brain, against the thin bone of the temple. A blow can tear it: the person is fine, then grows drowsy.

# Il ritorno | The way back
> tab=map;v=sts;sd=r
I seni della dura si uniscono nel seno trasverso e nel sigmoideo, dietro l'orecchio.
The dural sinuses join in the transverse and the sigmoid sinus, behind the ear.
> tab=map;v=ijv
Da lì la giugulare interna. Testa diritta, niente nodi stretti al collo: se la giugulare è piegata la pressione nel cranio sale.
From there the internal jugular. Head straight, no tight ties at the neck: if the jugular is kinked, pressure in the skull rises.
> tab=num;pre=std;nc=pr
In piedi la giugulare si affloscia, e il sangue prende anche le vene vertebrali.
On standing the jugular collapses, and blood takes the vertebral veins too.
> tab=care;ci=pre.pvc
Con la persona a quarantacinque gradi guarda fin dove pulsa la giugulare. Oltre quattro centimetri sopra lo sterno è alta.
With the person at forty-five degrees look how high the jugular pulsates. More than four centimetres above the sternum is high.

# Il viso e il cuoio capelluto | The face and the scalp
> tab=map;v=eca;sd=r
La carotide esterna dà otto rami principali. Nutrono tiroide, lingua, viso, mascelle e cuoio capelluto.
The external carotid gives eight main branches. They supply thyroid, tongue, face, jaws and scalp.
> tab=map;v=sth
La tiroidea superiore scende alla tiroide. Nel modello manca, qui è disegnata. Dopo un intervento, un collo che si gonfia può chiudere la trachea.
The superior thyroid runs down to the thyroid. It is missing from the model and drawn here. After surgery, a swelling neck may close the trachea.
> tab=map;v=fac
La facciale passa sul bordo della mandibola, davanti al massetere. Lì puoi sentirla battere.
The facial crosses the edge of the jaw, in front of the masseter. There you can feel it beat.
> tab=map;v=max
La mascellare sta in profondità e nutre denti e naso. Da suoi rami viene il sangue dal naso più difficile da fermare, quello di dietro.
The maxillary lies deep and supplies teeth and nose. Its branches cause the nosebleed hardest to stop, the one at the back.
> tab=map;v=sta
La temporale superficiale sale davanti all'orecchio fino al cuoio capelluto.
The superficial temporal climbs in front of the ear to the scalp.
> tab=map;v=occ
L'occipitale copre la nuca. Le ferite qui sanguinano molto, perché i vasi restano aperti nel tessuto teso: premi a lungo.
The occipital covers the back of the head. Wounds here bleed a lot, because vessels stay open in the tight tissue: press for long.

# Il cerchio alla base | The ring at the base
> tab=map;v=aco
Sotto il cervello le arterie si toccano. Davanti c'è la comunicante anteriore, fra le due cerebrali anteriori.
Under the brain the arteries touch. In front is the anterior communicating, between the two anterior cerebrals.
> tab=map;v=pco;sd=r
Ai lati le comunicanti posteriori uniscono carotidi e vertebrali.
At the sides the posterior communicating arteries join carotids and vertebrals.
> tab=map;v=pca
Dietro, la cerebrale posteriore va alla zona della vista. Se si chiude, la persona non vede metà del campo e spesso non se ne accorge.
Behind, the posterior cerebral goes to the visual area. If it closes, the person loses half the field of view and often does not notice.
> tab=map;v=aco
In questi bivi si formano gli aneurismi. Se uno si rompe il dolore è improvviso, il più forte della vita. Chiama subito.
Aneurysms form at these forks. If one bursts the pain is sudden, the worst of a lifetime. Call at once.
> tab=map;v=cba
Le cerebellari nutrono il cervelletto. Vertigine, vomito, cammino da ubriaco: prova se sta in piedi, e pensa all'ictus.
The cerebellar arteries supply the cerebellum. Vertigo, vomiting, a drunken walk: test whether they can stand, and think of stroke.
> tab=map;v=oph
L'oftalmica va all'occhio. Una tenda nera che scende su un occhio e poi passa è un avviso: può venire un ictus.
The ophthalmic goes to the eye. A black curtain over one eye that then lifts is a warning: a stroke may follow.

# Il flusso che non cambia | The flow that does not change
> tab=num;pre=rest;nc=fl
Il cervello regola da solo i suoi vasi. Se la pressione cambia di poco, il flusso resta uguale.
The brain adjusts its own vessels. If pressure changes a little, flow stays the same.
> tab=num;pre=max;nc=fl
Anche correndo al massimo riceve la stessa quantità.
Even running flat out it gets the same amount.
> tab=num;pre=sho;nc=pr
C'è però un limite. Con una pressione troppo bassa il flusso cala: la persona è confusa, agitata, poi si addormenta.
There is a limit though. With pressure too low the flow falls: the person is confused, restless, then drowsy.
> tab=map;v=cca
Un'agitazione nuova in chi sanguina o ha un'infezione non è carattere. Può essere il cervello che riceve poco.
New restlessness in someone bleeding or infected is not character. It may be a brain getting too little.
`, { g: 'ci', goal: 'collegare i segni di un ictus all\'arteria e guardare la giugulare | link the signs of a stroke to the artery and read the jugular', ask: `
? Gamba debole, braccio e viso quasi normali: quale arteria? | Weak leg, arm and face almost normal: which artery?
+ Cerebrale anteriore | Anterior cerebral
- Cerebrale posteriore | Posterior cerebral
- Meningea media | Middle meningeal
= Nutre la faccia interna, dove sta la gamba. | It supplies the inner face, where the leg is.
> tab=map;v=aca
? Dove scende il sangue del cervello? | Where does blood from the brain go down?
+ Nella giugulare interna | In the internal jugular
- Nella giugulare esterna | In the external jugular
- Nella vena facciale | In the facial vein
= Da sdraiati quasi tutto passa di lì. | Lying down almost all goes that way.
> tab=map;v=ijv
? Che cosa fa il circolo di Willis? | What does the circle of Willis do?
+ Unisce le arterie del cervello | It joins the brain's arteries
- Scarica il sangue nelle giugulari | It drains blood to the jugulars
- Tiene fermo il cervello nel cranio | It holds the brain in the skull
= Se un vaso si chiude, un altro può aiutare. | If one vessel closes, another may help.
> tab=map;v=pco
! Il colpo alla tempia | The blow to the temple
Un ragazzo di 19 anni prende una pallonata alla tempia. Sviene un momento, poi scherza. Dopo un'ora è difficile svegliarlo. | A lad of 19 is hit on the temple by a ball. He faints briefly, then jokes. An hour later he is hard to wake.
? Che cosa può essere successo? | What may have happened?
+ Si è rotta la meningea media | The middle meningeal has torn
- È solo stanco per la partita | He is just tired from the match
- Si è chiusa la carotide interna | The internal carotid has closed
= Il sangue preme fra osso e dura. È un'urgenza: chiama e controlla coscienza e pupille. | Blood presses between bone and dura. It is urgent: call and check consciousness and pupils.
> tab=map;v=mma
` });
OALecture.add('as', 'L\'arto superiore | The upper limb', `
# Le arterie | The arteries
> tab=map;v=0;g=sup;sy=0;sd=r
Il braccio ha una sola arteria grande, che cambia nome tre volte, e poi si divide.
The arm has one large artery, which changes name three times, and then divides.
> tab=care;ci=pol.rad
Ecco dove sentirla. Dalla parte del pollice, prima del polso, c'è la radiale.
Here is where to feel it. On the thumb side, before the wrist, is the radial.
> tab=care;ci=pre.brc
Il bracciale va sulla brachiale, con il braccio appoggiato all'altezza del cuore.
The cuff goes over the brachial, with the arm supported at heart level.
> tab=care;ci=ago.ega
L'emogas si fa nella radiale. Dopo comprimi almeno cinque minuti, di più con gli anticoagulanti.
A blood gas is taken from the radial. Afterwards press for at least five minutes, longer with anticoagulants.

# Le vene | The veins
> tab=care;ci=ago.prl
Per il prelievo: mediana, cefalica, e per ultima la basilica.
For blood sampling: median, cephalic, and the basilic last.
> tab=care;ci=ago.can
Per la cannula meglio l'avambraccio, lontano dalle pieghe. Il dorso della mano se bisogna salvare le altre vene.
For the cannula the forearm is better, away from creases. The back of the hand if other veins must be saved.
> tab=map;v=bsv
La basilica sale all'interno del braccio, larga e dritta. È la vena del PICC.
The basilic climbs the inner arm, wide and straight. It is the PICC vein.
> tab=care;ci=ago.cvc
Tutte le strade arrivano alla cava superiore, vicino all'atrio destro. È lì che sta la punta.
All roads lead to the superior vena cava, near the right atrium. That is where the tip lies.

# Dalla clavicola al gomito | From collarbone to elbow
> tab=map;v=sub;sd=r
La succlavia passa fra la clavicola e la prima costa. Lì vicino c'è la cima del polmone: per questo un ago può bucarlo.
The subclavian passes between collarbone and first rib. The top of the lung is close by: this is why a needle can puncture it.
> tab=map;v=axa
Nell'ascella l'arteria è circondata dai nervi del braccio. Una stampella appoggiata troppo in alto li schiaccia tutti.
In the armpit the artery is surrounded by the nerves of the arm. A crutch set too high squashes them all.
> tab=map;v=bra
La brachiale corre all'interno del braccio. Si comprime contro l'omero: è il punto per fermare un'emorragia dell'avambraccio, se premere sulla ferita non basta.
The brachial runs along the inner arm. It can be pressed against the humerus: the place to stop forearm bleeding, if pressing on the wound is not enough.
> tab=map;v=dbr
La profonda gira dietro l'osso con il nervo radiale. Una frattura a metà omero può ferirli insieme.
The deep brachial winds behind the bone with the radial nerve. A mid-humerus fracture can injure both.

# La mano | The hand
> tab=map;v=uln;sd=r
L'ulnare dà le interossee, per i muscoli profondi, poi arriva al polso dal lato del mignolo.
The ulnar gives the interosseous arteries, for the deep muscles, then reaches the wrist on the little-finger side.
> tab=map;v=spa
Nel palmo ci sono due arcate. La superficiale viene soprattutto dall'ulnare.
In the palm there are two arches. The superficial comes mainly from the ulnar.
> tab=map;v=dpa
La profonda soprattutto dalla radiale. Sono un anello: la mano ha due strade.
The deep mainly from the radial. They form a ring: the hand has two roads.
> tab=map;v=dga
Ogni dito ha due arterie, una per lato. Il saturimetro legge qui: se la mano è fredda può sbagliare.
Each finger has two arteries, one on each side. The oximeter reads here: if the hand is cold it may be wrong.
> tab=care;ci=ago.ega
Nella linea arteriosa non si iniettano mai farmaci. Il farmaco arriverebbe concentrato nelle dita e potrebbe chiuderne i vasi.
Drugs are never injected into an arterial line. They would reach the fingers concentrated and could close their vessels.

# Le vene, dalla mano al cuore | The veins, from hand to heart
> tab=map;v=dvh;sd=r
Sul dorso della mano le vene fanno una rete. Da un lato nasce la cefalica, dall'altro la basilica.
On the back of the hand veins form a network. From one side arises the cephalic, from the other the basilic.
> tab=map;v=cev
La cefalica sale dal lato del pollice fino alla spalla, e lì scende in profondità.
The cephalic climbs on the thumb side up to the shoulder, and there dives deep.
> tab=map;v=mcu
Nella piega del gomito la mediana unisce le due. È la più comoda per il prelievo, non per una cannula che deve restare: il gomito si piega.
In the elbow crease the median joins the two. It is the handiest for sampling, not for a cannula that must stay: the elbow bends.
> tab=map;v=brv
In profondità due vene brachiali accompagnano l'arteria. Si vedono solo con l'ecografo.
Deep down two brachial veins run with the artery. They are seen only with ultrasound.
> tab=map;v=axv
Basilica e brachiali formano l'ascellare. Un braccio gonfio dalla parte di un PICC fa pensare a un coagulo qui: avvisa.
Basilic and brachials form the axillary. An arm swollen on the side of a PICC suggests a clot here: report it.
> tab=map;v=scv
L'ascellare diventa succlavia, che incontra la giugulare. Insieme fanno la brachiocefalica.
The axillary becomes the subclavian, which meets the jugular. Together they make the brachiocephalic.
> tab=map;v=bcv
Le due brachiocefaliche formano la cava. Quella di sinistra è più lunga e quasi orizzontale.
The two brachiocephalics form the vena cava. The left one is longer and almost horizontal.
> tab=map;v=svc
Un farmaco messo nella mano arriva qui in pochi secondi. Poi fa il giro dei polmoni prima di raggiungere gli organi.
A drug given in the hand gets here within seconds. Then it goes round the lungs before reaching the organs.

# Riassumiamo | To sum up
> tab=trip;to=rad;sd=r;st=0;far=1
Aorta, succlavia, ascellare, brachiale, radiale. È una strada sola fino al gomito, poi ce ne sono due.
Aorta, subclavian, axillary, brachial, radial. It is a single road down to the elbow, then there are two.
> tab=care;ci=pol.rad
Prima di un gesto sull'arteria senti il polso, guarda il colore delle dita, chiedi se formicolano. Dopo, rifallo.
Before any procedure on the artery feel the pulse, look at finger colour, ask about tingling. Afterwards, do it again.
> tab=map;v=cev
Prima di pungere una vena chiediti a che cosa servirà fra un anno. In chi ha i reni malati ogni vena dell'avambraccio è preziosa.
Before puncturing a vein ask yourself what it may be needed for in a year. In people with kidney disease every forearm vein is precious.
> tab=care;ci=pre.brc
Misura la pressione nelle due braccia la prima volta. Poi usa sempre quello con il valore più alto.
Measure pressure in both arms the first time. Then always use the one with the higher reading.
> tab=map;v=axv
Evita il braccio con la fistola. Per quello dal lato di un intervento al seno segui le indicazioni della tua sede.
Avoid the arm with the fistula. For the arm on the side of breast surgery follow your local guidance.
`, { g: 'ci', goal: 'scegliere arteria e vena giuste per polso, pressione, prelievo e cannula | choose the right artery and vein for pulse, pressure, sampling and cannula', ask: `
? Quale vena del gomito lasci per ultima? | Which elbow vein do you leave for last?
+ La basilica | The basilic
- La cefalica | The cephalic
- La mediana | The median
= Sotto passano arteria brachiale e nervo mediano. | The brachial artery and median nerve run beneath.
> tab=care;ci=ago.prl
? Dove arriva la punta di un PICC? | Where does the tip of a PICC lie?
+ Vicino all'atrio destro | Near the right atrium
- Nella vena ascellare | In the axillary vein
- Nell'arteria succlavia | In the subclavian artery
= Nel tratto basso della cava superiore. | In the lower part of the superior vena cava.
> tab=care;ci=ago.cvc
? Perché la cannula non si mette volentieri nella piega del gomito? | Why is the elbow crease a poor place for a cannula?
+ Il braccio si piega e la sposta | The arm bends and moves it
- Lì le vene sono troppo piccole | The veins there are too small
- Il sangue lì va verso la mano | Blood there flows to the hand
= Si irrita prima, e la pompa si ferma spesso. | It gets irritated sooner, and the pump often stops.
> tab=care;ci=ago.can
! Il sangue che pulsa | The blood that pulses
Durante un prelievo al gomito la provetta si riempie in un attimo di sangue rosso vivo, a spinte. | During sampling at the elbow the tube fills in an instant with bright red blood, in spurts.
? Che cosa fai? | What do you do?
+ Tolgo l'ago e comprimo a lungo | Remove the needle and press for long
- Finisco in fretta le altre provette | Quickly finish the other tubes
- Stringo di più il laccio emostatico | Tighten the tourniquet further
= Hai preso l'arteria. Almeno cinque minuti, poi controlla mano e polso, e scrivilo. | You hit the artery. At least five minutes, then check hand and pulse, and record it.
> tab=map;v=bra
` });
OALecture.add('ad', 'Addome e vena porta | Abdomen and portal vein', `
# Le arterie | The arteries
> tab=map;v=0;g=add;sy=a
Dall'aorta addominale partono tre vasi davanti e due ai lati.
Three vessels leave the abdominal aorta in front and two at the sides.
> tab=map;v=ctk
Celiaco: stomaco, milza, fegato.
Coeliac: stomach, spleen, liver.
> tab=map;v=gda
La gastroduodenale passa dietro il duodeno. Un'ulcera può bucarla: feci nere, pressione che cala.
The gastroduodenal passes behind the duodenum. An ulcer can pierce it: black stools, falling pressure.
> tab=map;v=sma
Mesenterica superiore: tenue e prima metà del colon. Dopo un pasto il suo flusso circa triplica.
Superior mesenteric: small bowel and first half of the colon. After a meal its flow roughly triples.
> tab=map;v=ren
Renali: circa mezzo litro al minuto per lato.
Renals: about half a litre a minute on each side.

# La porta | The portal vein
> tab=map;v=smv
Le vene dell'intestino non vanno alla cava.
The bowel's veins do not go to the vena cava.
> tab=map;v=por
Si uniscono nella porta, che ha una pressione bassa: da cinque a dieci.
They join in the portal vein, which has a low pressure: five to ten.
> tab=trip;to=sma;st=cap
Per questo i farmaci presi per bocca passano prima dal fegato, e una parte si perde.
This is why drugs taken by mouth pass through the liver first, and part is lost.
> tab=care;ci=urg.por
Con la cirrosi la pressione sale. Milza grossa, liquido nell'addome, varici.
With cirrhosis pressure rises. Large spleen, fluid in the abdomen, varices.

# Lo stomaco, la milza, il fegato | Stomach, spleen, liver
> tab=map;v=lga
La gastrica sinistra sale verso l'esofago e scende lungo lo stomaco. È spesso lei a sanguinare nell'ulcera gastrica.
The left gastric climbs towards the oesophagus and runs down along the stomach. It is often the one that bleeds in a gastric ulcer.
> tab=map;v=sga
La splenica è tutta a curve e corre sul pancreas. La milza è piena di sangue: un colpo al fianco sinistro può romperla.
The splenic is all bends and runs along the pancreas. The spleen is full of blood: a blow to the left side can rupture it.
> tab=map;v=sga
Dolore alla spalla sinistra dopo una botta all'addome: è il sangue che irrita il diaframma. Controlla pressione e frequenza, e chiama.
Pain in the left shoulder after a blow to the abdomen: it is blood irritating the diaphragm. Check pressure and rate, and call.
> tab=map;v=hpa
L'epatica propria porta al fegato sangue ricco di ossigeno. È solo un quarto del totale, ma dà circa metà dell'ossigeno.
The proper hepatic brings the liver oxygen-rich blood. It is only a quarter of the total, but gives about half the oxygen.

# L'intestino | The bowel
> tab=map;v=ico
L'ileocolica va all'ultimo tratto del tenue, al cieco e anche all'appendice.
The ileocolic goes to the terminal small bowel, the caecum and the appendix.
> tab=map;v=col
Le coliche fanno un arco lungo il colon. L'arcata marginale le unisce fra loro.
The colic arteries make an arch along the colon. The marginal arcade joins them.
> tab=map;v=lco
Dove finisce una e comincia l'altra, vicino alla milza, il sangue arriva per ultimo. Se la pressione cala a lungo, il colon soffre lì.
Where one ends and the other begins, near the spleen, blood arrives last. If pressure stays low, the colon suffers there.
> tab=map;v=sra
La rettale superiore è l'ultimo ramo della mesenterica inferiore.
The superior rectal is the last branch of the inferior mesenteric.
> tab=num;pre=max;nc=fl
Sotto sforzo, o nello shock, l'intestino è fra i primi a essere chiuso. Per questo chi è stato molto grave può avere la pancia gonfia e ferma.
On effort, or in shock, the bowel is among the first to be shut down. This is why people who have been very ill may have a swollen, still belly.

# Le vene verso il fegato | The veins towards the liver
> tab=map;v=spv
La splenica raccoglie milza, stomaco e pancreas.
The splenic vein collects spleen, stomach and pancreas.
> tab=map;v=imv
La mesenterica inferiore di solito entra nella splenica.
The inferior mesenteric usually enters the splenic vein.
> tab=map;v=hev
Dopo il filtro, tre vene sovraepatiche escono dal fegato. Sono corte ed entrano subito nella cava.
After the filter, three hepatic veins leave the liver. They are short and enter the vena cava at once.
> tab=num;pre=hf;nc=pr
Se il cuore destro è debole la pressione torna indietro fin qui. Il fegato si gonfia e fa male.
If the right heart is weak pressure backs up to here. The liver swells and hurts.
> tab=map;v=lgv
Le vie di riserva della porta sono tre: esofago, retto e ombelico. Le varici dell'esofago sono le più pericolose.
The spare roads of the portal vein are three: oesophagus, rectum and navel. Oesophageal varices are the most dangerous.

# I reni e le gonadi | Kidneys and gonads
> tab=map;v=rev;sd=l
La vena renale sinistra è lunga: passa davanti all'aorta per arrivare alla cava.
The left renal vein is long: it crosses in front of the aorta to reach the vena cava.
> tab=map;v=tev;sd=l
In lei sbocca la vena gonadica sinistra. A destra invece entra direttamente nella cava.
The left gonadal vein opens into it. On the right it enters the vena cava directly.
> tab=map;v=ren;sd=r
Se un'arteria renale è stretta, il rene crede che la pressione sia bassa e la fa salire. È una causa di ipertensione difficile da curare.
If a renal artery is narrow, the kidney believes pressure is low and raises it. It is a cause of hypertension that is hard to treat.

# Riassumiamo | To sum up
> tab=trip;to=sma;sd=r;st=0;far=1
Il sangue che va all'intestino fa una strada più lunga degli altri: passa due volte nei capillari prima di tornare al cuore.
Blood going to the bowel takes a longer road than the rest: it passes through capillaries twice before returning to the heart.
> tab=num;pre=rest;nc=fl
Insieme intestino, milza, fegato e reni ricevono a riposo quasi metà della gittata. È una riserva che il corpo può spostare.
Together bowel, spleen, liver and kidneys get almost half the output at rest. It is a reserve the body can shift.
> tab=num;pre=bl;nc=fl
Ecco che cosa fa quando perdi sangue: stringe reni e intestino. Per questo l'urina cala prima della pressione.
This is what it does when you lose blood: it narrows kidneys and bowel. This is why urine falls before pressure.
> tab=map;v=aab
Dolore alla pancia e pressione che cala: pensa sempre a un vaso. Aorta, milza, ulcera, e in una donna giovane una gravidanza fuori dall'utero.
Belly pain and falling pressure: always think of a vessel. Aorta, spleen, ulcer, and in a young woman a pregnancy outside the womb.
> tab=map;v=ren
Chiedi e misura quanta urina fa la persona. È un dato semplice che racconta come sta la circolazione.
Ask and measure how much urine the person passes. It is a simple figure that tells how the circulation is doing.
`, { g: 'ci', goal: 'dire quale vaso nutre ogni organo e che cosa succede se la porta è ostruita | say which vessel supplies each organ and what happens if the portal is obstructed', ask: `
? Quale vaso porta più sangue al fegato? | Which vessel brings most blood to the liver?
+ La vena porta | The portal vein
- L'arteria epatica | The hepatic artery
- La cava inferiore | The inferior vena cava
= Circa tre quarti. | About three quarters.
> tab=map;v=por
? Quale arteria rischia nell'ulcera del duodeno? | Which artery is at risk in a duodenal ulcer?
+ Gastroduodenale | Gastroduodenal
- Mesenterica inferiore | Inferior mesenteric
- Splenica | Splenic
= Passa proprio dietro. | It runs right behind it.
> tab=map;v=gda
? Dove passa il sangue dell'intestino prima del cuore? | Where does blood from the bowel go before the heart?
+ Nel fegato | Through the liver
- Nei reni | Through the kidneys
- Nei polmoni | Through the lungs
= Lo porta la vena porta. | The portal vein carries it.
> tab=map;v=0;g=0;sy=po
! La pancia morbida | The soft belly
Una donna di 79 anni con fibrillazione atriale urla per il dolore alla pancia, che al tatto è morbida. | A woman of 79 with atrial fibrillation screams with belly pain, yet her belly feels soft.
? A che cosa pensi? | What do you think of?
+ Un embolo nella mesenterica | An embolus in the mesenteric
- Una colica da troppo cibo | A colic from too much food
- Un crampo dei muscoli | A muscle cramp
= Il dolore troppo forte per quello che si tocca è un allarme. Ogni ora conta. | Pain out of proportion to what you feel is an alarm. Every hour counts.
> tab=map;v=sma
` });
OALecture.add('ai', 'L\'arto inferiore | The lower limb', `
# Fino al piede | Down to the foot
> tab=map;v=fem;sd=r;g=0;sy=0
La femorale si sente a metà dell'inguine. Verso l'interno ha la vena, verso l'esterno ha il nervo.
The femoral is felt at the middle of the groin. The vein lies on its inner side, the nerve outside.
> tab=map;v=dfa
La femorale profonda nutre i muscoli della coscia. Se quella principale si chiude, può fare da ponte.
The deep femoral supplies the thigh muscles. If the main one closes, it may act as a bridge.
> tab=map;v=pop
La poplitea sta in fondo, contro l'osso. Una lussazione del ginocchio può strapparla.
The popliteal lies deep, against the bone. A dislocated knee can tear it.
> tab=map;v=ata
La tibiale anteriore scende davanti e sul dorso del piede diventa la pedidia.
The anterior tibial runs down the front and on top of the foot becomes the dorsalis pedis.
> tab=map;v=pta
La tibiale posteriore passa dietro il malleolo interno e va alla pianta.
The posterior tibial passes behind the inner ankle bone to the sole.

# Arriva il sangue? | Does the blood get there?
> tab=care;ci=pol.gam
Quattro polsi, dall'alto in basso. Se sono assenti usa il Doppler e segna il punto.
Four pulses, top to bottom. If they are absent use Doppler and mark the spot.
> tab=care;ci=pol.abi
L'indice si calcola così: pressione alla caviglia diviso pressione al braccio. Sotto zero virgola nove le arterie sono malate.
The index is ankle pressure divided by arm pressure. Below zero point nine the arteries are diseased.
> tab=map;v=dpe
Gamba di colpo pallida, fredda, dolorante e senza polso: chiama, tienila all'altezza del letto, niente calore.
Leg suddenly pale, cold, painful and pulseless: call, keep it level with the bed, no heat.

# Il bacino | The pelvis
> tab=map;v=cia;sd=r
Davanti a L quattro l'aorta si divide. Ogni iliaca comune è lunga circa cinque centimetri.
In front of L four the aorta divides. Each common iliac is about five centimetres long.
> tab=map;v=iia
L'interna resta nel bacino: vescica, retto, organi genitali, glutei.
The internal stays in the pelvis: bladder, rectum, genital organs, buttocks.
> tab=map;v=sgl
La glutea superiore esce dal bacino verso il gluteo. L'iniezione intramuscolare si fa di lato, sull'anca, per stare lontani da lei e dal nervo sciatico.
The superior gluteal leaves the pelvis towards the buttock. An intramuscular injection goes at the side, on the hip, to stay away from it and the sciatic nerve.
> tab=map;v=eia
L'esterna segue il bordo del bacino e va alla gamba.
The external follows the edge of the pelvis and goes to the leg.
> tab=map;v=iea
Dà l'epigastrica inferiore, che sale nella parete dell'addome. Chi fa iniezioni di eparina o insulina qui può vedere un grosso livido.
It gives the inferior epigastric, which climbs in the abdominal wall. People injecting heparin or insulin here may see a large bruise.

# La coscia e il ginocchio | Thigh and knee
> tab=map;v=fem;sd=r
Dall'inguine passano cateteri per il cuore, per il cervello, per le gambe. L'arteria è larga, circa otto millimetri, e si comprime contro l'osso.
Catheters for heart, brain and legs go in through the groin. The artery is wide, about eight millimetres, and can be pressed against bone.
> tab=map;v=eia
Se la puntura è troppo alta non c'è osso sotto. Il sangue va dietro l'addome: dolore alla schiena, pressione che cala, niente da vedere.
If the puncture is too high there is no bone beneath. Blood goes behind the abdomen: back pain, falling pressure, nothing to see.
> tab=map;v=cfa
Le circonflesse girano attorno al femore e nutrono la sua testa. Una frattura del collo può strapparle.
The circumflex arteries wind round the femur and supply its head. A neck fracture can tear them.
> tab=map;v=gen
Attorno al ginocchio c'è una rete. Lascia passare il sangue anche con il ginocchio piegato.
Around the knee there is a network. It lets blood through even with the knee bent.

# La gamba e il piede | Leg and foot
> tab=map;v=fib;sd=r
La fibulare scende in profondità, accanto all'osso esterno. Nelle persone con diabete a volte è l'ultima a restare aperta.
The fibular runs deep, beside the outer bone. In people with diabetes it is sometimes the last to stay open.
> tab=map;v=pla
Nella pianta la tibiale posteriore si divide in due e forma l'arcata plantare.
In the sole the posterior tibial divides in two and forms the plantar arch.
> tab=map;v=dpe
In alcune persone la pedidia non si sente, e non sono malate. Cerca sempre anche la tibiale posteriore.
In some people the dorsalis pedis cannot be felt, and they are not ill. Always look for the posterior tibial too.
> tab=map;v=ata
Dopo una frattura della gamba il muscolo può gonfiarsi dentro la sua guaina. Dolore che cresce, dita che non si vogliono muovere: chiama, anche se il polso c'è.
After a leg fracture the muscle may swell inside its sheath. Growing pain, toes that will not move: call, even if the pulse is there.
> tab=num;pre=std;nc=pr
Chi ha le arterie malate di notte lascia penzolare la gamba dal letto. In basso la pressione aumenta e il dolore cala.
People with diseased arteries hang the leg out of bed at night. Lower down pressure rises and pain eases.
> tab=map;v=pop
Chi ha dolore al polpaccio quando cammina, e passa fermandosi, ha spesso la femorale stretta. Camminare ogni giorno lo aiuta.
People with calf pain on walking that stops when they rest often have a narrow femoral. Walking every day helps them.
> tab=care;ci=pol.gam
Scrivi sempre: quale polso, quale piede, com'è, a che ora. Chi viene dopo di te deve poter confrontare.
Always record: which pulse, which foot, how it is, at what time. Whoever comes after you must be able to compare.

# Riassumiamo | To sum up
> tab=trip;to=dpe;sd=r;st=0;far=1
Dal cuore al dorso del piede ci sono dieci nomi, ma è una strada sola. Se si stringe in alto, soffre tutto quello che sta sotto.
From the heart to the top of the foot there are ten names, but one road. If it narrows high up, everything below suffers.
> tab=care;ci=pol.gam
Per questo cerchi i polsi dall'alto in basso: l'ultimo che senti ti dice dove comincia il problema.
This is why you look for pulses from top to bottom: the last one you feel tells you where the problem starts.
> tab=map;v=pta
In chi ha il diabete guarda i piedi ogni giorno, anche fra le dita. Una piccola ferita senza sangue non guarisce.
In people with diabetes look at the feet every day, between the toes too. A small wound without blood does not heal.
> tab=map;v=pla
Proteggi i talloni: un cuscino sotto il polpaccio li tiene sollevati dal letto.
Protect the heels: a pillow under the calf keeps them off the bed.
> tab=care;ci=pol.abi
E prima di stringere, misura. Un bendaggio giusto cura un'ulcera delle vene, ma fa danni se il problema è nelle arterie.
And before compressing, measure. The right bandage heals a vein ulcer, but does harm if the problem is in the arteries.
`, { g: 'ci', goal: 'controllare i polsi della gamba e riconoscere un\'ischemia | check the leg pulses and recognise ischaemia', ask: `
? Dove senti la tibiale posteriore? | Where do you feel the posterior tibial?
+ Dietro il malleolo interno | Behind the inner ankle bone
- Davanti al malleolo esterno | In front of the outer ankle bone
- Sul dorso, fra le ultime dita | On top, between the last toes
= Un dito dietro l'osso. | A finger behind the bone.
> tab=care;ci=pol.gam
? Caviglia 84, braccio 140: l'indice è… | Ankle 84, arm 140: the index is…
+ 0,6: malattia moderata | 0.6: moderate disease
- 1,0: tutto normale | 1.0: all normal
- 1,6: arterie rigide | 1.6: stiff arteries
= 84 diviso 140. | 84 divided by 140.
> tab=care;ci=pol.abi
? Gamba pallida e fredda, senza polso: che cosa non fai? | Pale, cold, pulseless leg: what do you not do?
+ La scaldo e la alzo | Warm it and raise it
- Chiamo il medico | Call the doctor
- La guardo ogni poco | Check it often
= Il calore brucia una pelle senza sangue, e alzarla ne fa arrivare ancora meno. | Heat burns skin without blood, and raising it lets even less through.
> tab=care;ci=pol.gam
! Le calze strette | The tight stockings
A una donna di 76 anni con un'ulcera alla gamba viene prescritto un bendaggio compressivo. I piedi sono freddi e i polsi non si sentono. | A woman of 76 with a leg ulcer is prescribed a compression bandage. Her feet are cold and pulses cannot be felt.
? Che cosa fai prima? | What do you do first?
+ Fermo e chiedo di misurare l'indice | Stop and ask for the index to be measured
- Metto il bendaggio, ma un po' largo | Apply the bandage, but a little loose
- Scaldo i piedi con una borsa calda | Warm her feet with a hot-water bottle
= Stringere una gamba che riceve poco sangue può farle perdere il piede. | Squeezing a leg that gets little blood may cost her the foot.
> tab=care;ci=pol.abi
` });
OALecture.add('rv', 'Il ritorno venoso | Venous return', `
# Come fa a salire | How it climbs
> tab=num;pre=std;nc=pr
In piedi il sangue deve salire più di un metro con poca spinta. Da fermi si ferma nelle gambe circa mezzo litro.
On standing blood must climb over a metre with little push. Standing still, about half a litre stays in the legs.
> tab=num;pre=wal;nc=pr
Il primo aiuto è il polpaccio: a ogni passo spreme le vene profonde. Le valvole lasciano passare solo verso l'alto.
The first help is the calf: at each step it squeezes the deep veins. Valves let blood go only upwards.
> tab=map;v=ivc
Il secondo è il respiro. Quando inspiri, il torace aspira e il diaframma preme sull'addome.
The second is breathing. When you breathe in, the chest sucks and the diaphragm presses on the abdomen.
> tab=num;pre=rest;nc=fl
Il cuore può mandare fuori solo quello che torna. Per questo il ritorno venoso è sempre uguale alla gittata.
The heart can only send out what comes back. This is why venous return always equals output.

# Quando non torna | When it does not come back
> tab=care;ci=pre.alz
Alzarsi di colpo dopo giorni a letto: la pressione cade. Prima seduti, caviglie che si muovono, poi in piedi.
Standing suddenly after days in bed: pressure falls. First sitting, ankles moving, then standing.
> tab=map;v=gsv;sd=r
Se le valvole non tengono il sangue ricade: varici, gambe gonfie, pelle scura alla caviglia, ulcere.
If valves do not hold, blood falls back: varicose veins, swollen legs, dark skin at the ankle, ulcers.
> tab=care;ci=urg.tvp
Se il sangue sta fermo può coagulare. Far muovere le persone è la prima cura.
If blood stays still it can clot. Getting people to move is the first treatment.
> tab=care;ci=pre.pvc
La pressione nell'atrio destro dice quanto fatica il sangue a entrare. Da sola, però, non dice se servono liquidi.
Pressure in the right atrium tells how hard it is for blood to enter. Alone, though, it does not tell whether fluids are needed.

# Le strade profonde | The deep roads
> tab=map;v=plv;sd=r
Tutto comincia nella pianta. Ogni volta che appoggi il piede, le vene plantari si svuotano verso l'alto.
It all begins in the sole. Each time you put your foot down, the plantar veins empty upwards.
> tab=map;v=ptv
Poi le tibiali posteriori e le fibulari, dentro i muscoli del polpaccio. Di solito sono due per ogni arteria.
Then the posterior tibials and the fibulars, inside the calf muscles. Usually there are two for each artery.
> tab=map;v=pov
Si uniscono nella poplitea, dietro il ginocchio. Da qui in su una trombosi si dice prossimale, ed è la più pericolosa.
They join in the popliteal, behind the knee. From here up a clot is called proximal, and is the most dangerous.
> tab=map;v=fev
La femorale sale accanto all'arteria. All'inguine sta dalla parte interna.
The femoral climbs beside the artery. At the groin it lies on the inner side.
> tab=map;v=civ;sd=l
La vena iliaca sinistra passa sotto l'arteria iliaca destra, che la schiaccia un po'. È uno dei motivi per cui la trombosi è più frequente a sinistra.
The left iliac vein passes under the right iliac artery, which squeezes it a little. It is one of the reasons clots are more frequent on the left.

# Le strade in superficie | The surface roads
> tab=map;v=dva;sd=r
Sul dorso del piede c'è un'arcata di vene. Ai suoi lati nascono le due safene.
On top of the foot there is an arch of veins. At its sides the two saphenous veins arise.
> tab=map;v=gsv
La grande safena sale davanti al malleolo interno, lungo la coscia, fino alla femorale.
The great saphenous climbs in front of the inner ankle bone, along the thigh, to the femoral.
> tab=map;v=ssv
La piccola sale dietro il polpaccio ed entra nella poplitea.
The small one climbs behind the calf and enters the popliteal.
> tab=map;v=ssv
Vene corte collegano superficie e profondità. Le loro valvole fanno passare il sangue solo verso l'interno.
Short veins link surface and depth. Their valves let blood go only inwards.
> tab=map;v=gsv
Un cordone rosso e duro su una safena è una flebite superficiale. Di solito guarisce, ma vicino all'inguine va controllata con l'ecografo.
A red, hard cord on a saphenous vein is superficial phlebitis. It usually heals, but near the groin it needs an ultrasound check.

# Che cosa puoi fare | What you can do
> tab=num;pre=wal;nc=pr
Se la persona può, falla camminare presto. Anche pochi passi più volte al giorno contano.
If the person can, get them walking early. Even a few steps several times a day count.
> tab=num;pre=rest;nc=fl
Se deve stare a letto, insegna a muovere le caviglie su e giù, ogni ora da sveglia.
If they must stay in bed, teach them to move the ankles up and down, every hour when awake.
> tab=num;pre=std;nc=pr;pos=sit
Anche stare seduti a lungo con le gambe giù fa gonfiare i piedi. Alza le gambe, a meno che le arterie siano malate.
Sitting for long with legs down also makes feet swell. Raise the legs, unless the arteries are diseased.
> tab=map;v=ptv
Calze e pompe spremono le vene dall'esterno. Prima di metterle controlla pelle, polsi e misura.
Stockings and pumps squeeze the veins from outside. Before putting them on check skin, pulses and size.
> tab=map;v=ivc
Caviglie gonfie da tutti e due i lati non sono quasi mai un coagulo. Pensa a cuore, reni, fegato e farmaci.
Ankles swollen on both sides are almost never a clot. Think of heart, kidneys, liver and medicines.
> tab=num;pre=bl;nc=pr
Se il sangue nelle vene è poco, il cuore si riempie male. Alzare le gambe ne restituisce subito una parte: è un aiuto che dura pochi minuti.
If there is little blood in the veins, the heart fills poorly. Raising the legs gives some back at once: a help that lasts a few minutes.
`, { g: 'ci', goal: 'spiegare perché muoversi protegge da svenimenti e trombosi | explain why moving protects from fainting and clots', ask: `
? Che cosa spinge su il sangue quando cammini? | What pushes blood up when you walk?
+ I muscoli del polpaccio | The calf muscles
- Le arterie del piede | The foot arteries
- La pelle della gamba | The skin of the leg
= Con le valvole che fermano il ritorno. | With valves stopping the backflow.
> tab=num;pre=wal;nc=pr
? Se torna meno sangue, il cuore… | If less blood returns, the heart…
+ ne manda fuori di meno | sends less out
- ne manda fuori di più | sends more out
- ne fabbrica di nuovo | makes new blood
= Pompa quello che riceve. | It pumps what it gets.
> tab=num;pre=bl;nc=fl
? Un coagulo nella poplitea è… | A clot in the popliteal is…
+ profondo e prossimale | deep and proximal
- solo superficiale | only superficial
- profondo ma distale | deep but distal
= Dal ginocchio in su il rischio di embolia è più alto. | From the knee up the risk of embolism is higher.
> tab=map;v=pov
! In fila alla mensa | In the canteen queue
Una studentessa sta ferma in piedi da venti minuti, al caldo. È pallida, suda, vede nero. | A student has been standing still for twenty minutes, in the heat. She is pale, sweating, her sight goes dark.
? Che cosa fai subito? | What do you do at once?
+ La sdraio e le alzo le gambe | Lie her down and raise her legs
- La tengo in piedi e la sostengo | Keep her standing and hold her
- Le do da bere mentre sta in piedi | Give her a drink while standing
= Da sdraiata il sangue delle gambe torna al cuore da solo. | Lying down, blood in the legs returns to the heart on its own.
> tab=num;pre=rest;nc=pr
` });
OALecture.add('pp', 'Pressioni e portate | Pressures and flows', `
# La regola | The rule
> tab=num;pre=rest;nc=pr
Pressione uguale gittata per resistenze. Tutto il resto viene da qui.
Pressure equals output times resistance. Everything else comes from here.
> tab=num;pre=rest;nc=pr
Centoventi su ottanta: la media non è cento. È ottanta più un terzo di quaranta, cioè novantatré.
One hundred and twenty over eighty: the mean is not one hundred. It is eighty plus a third of forty, that is ninety-three.
> tab=num;pre=rest;nc=pr;r=1.5
Stringi i vasi: la pressione sale. È quello che fa la noradrenalina.
Narrow the vessels: pressure rises. This is what noradrenaline does.
> tab=num;pre=vas;nc=pr
Allargali: la pressione cala. Sepsi, anafilassi, anestesia spinale.
Widen them: pressure falls. Sepsis, anaphylaxis, spinal anaesthesia.

# Chi riceve il sangue | Who gets the blood
> tab=num;pre=rest;nc=fl
A riposo intestino, muscoli e reni si dividono due terzi del sangue.
At rest bowel, muscles and kidneys share two thirds of the blood.
> tab=num;pre=max;nc=fl
Sotto sforzo il corpo chiude alcuni rubinetti e ne apre altri. Il cervello non viene mai toccato.
On effort the body closes some taps and opens others. The brain is never touched.
> tab=num;pre=bl;nc=fl
Con un'emorragia fa lo stesso: sacrifica pelle, muscoli, reni e intestino per salvare cuore e cervello.
In bleeding it does the same: it sacrifices skin, muscles, kidneys and bowel to save heart and brain.
> tab=num;pre=bl;nc=pr;rf=0
Togliamo i riflessi, come può succedere con certi farmaci. Con lo stesso litro perso la pressione crolla.
Let us take away the reflexes, as may happen with some drugs. With the same litre lost pressure collapses.
> tab=care;ci=urg.sho
Perciò non aspettare la pressione. Frequenza, mani, ritorno capillare, urina, testa.
So do not wait for pressure. Heart rate, hands, capillary refill, urine, mind.

# I rubinetti | The taps
> tab=num;pre=rest;nc=pr;r=1.5
Chi decide sono le arteriole. Hanno un anello di muscolo comandato dai nervi, dagli ormoni e dal tessuto stesso.
The arterioles decide. They have a ring of muscle controlled by nerves, hormones and the tissue itself.
> tab=num;pre=rest;nc=pr;r=1.5
Basta poco. Se il raggio si dimezza, la resistenza aumenta di sedici volte.
Little is enough. If the radius halves, resistance rises sixteen times.
> tab=num;pre=rest;nc=fl;r=0.7
Lo stesso vale per una cannula. Una corta e larga fa passare molto più liquido di una lunga e sottile.
The same holds for a cannula. A short, wide one lets through far more fluid than a long, thin one.
> tab=num;pre=rest;nc=pr;e=0.7
Ora indeboliamo il cuore. La gittata cala, e i vasi si stringono per tenere la pressione. È una difesa, ma per il cuore è un peso in più.
Now let us weaken the heart. Output falls, and vessels narrow to hold the pressure. It is a defence, but one more load for the heart.

# Leggere una pressione | Reading a pressure
> tab=num;pre=rest;nc=pr
La massima dipende da quanto sangue esce a ogni battito e da quanto l'aorta è rigida. Per questo sale con l'età.
Systolic depends on how much blood leaves at each beat and on how stiff the aorta is. This is why it rises with age.
> tab=num;pre=vas;nc=pr
La minima dipende dai vasi piccoli. Se sono larghi il sangue scappa via in fretta, e la minima è bassa.
Diastolic depends on the small vessels. If they are wide blood runs off quickly, and diastolic is low.
> tab=num;pre=bl;nc=pr
Massima e minima vicine fra loro: esce poco sangue a ogni battito. È un segno di emorragia da non perdere.
Systolic and diastolic close together: little blood leaves at each beat. It is a sign of bleeding not to be missed.
> tab=num;pre=rest;nc=pr
Gli organi vivono della media. Sotto sessanta o sessantacinque reni, cuore e cervello ricevono troppo poco.
Organs live on the mean. Below sixty or sixty-five, kidneys, heart and brain get too little.

# La postura | Posture
> tab=num;pre=std;nc=pr
In piedi, nel modello, la gittata cala di poco e la frequenza sale. I riflessi lavorano in pochi secondi.
On standing, in the model, output falls a little and the rate rises. Reflexes work within seconds.
> tab=num;pre=std;nc=pr;rf=0
Senza riflessi la massima scende di oltre venti. Succede con il diabete che ha danneggiato i nervi, con il Parkinson, con alcuni farmaci.
Without reflexes systolic falls by more than twenty. It happens when diabetes has damaged the nerves, in Parkinson's, with some drugs.
> tab=care;ci=pre.alz
Misurala da sdraiati, poi in piedi dopo uno e tre minuti. Se la massima scende di venti, o la minima di dieci, è ipotensione ortostatica.
Measure it lying, then standing after one and three minutes. If systolic falls by twenty, or diastolic by ten, it is orthostatic hypotension.

# Numeri veri e numeri stimati | True numbers and estimated numbers
> tab=map;v=ica;sd=r
In ogni scheda trovi da dove viene il numero. Etichetta verde: misurato in persone vere, con lo studio da aprire.
On each card you find where the number comes from. Green label: measured in real people, with the study to open.
> tab=map;v=rad
Etichetta gialla: calcolato dal modello. Serve a capire le proporzioni, non a curare qualcuno.
Yellow label: calculated by the model. It helps you grasp proportions, not treat anyone.
> tab=map;v=pco
Dove il sangue può andare nei due versi non c'è nessun numero. Meglio dirlo che inventarlo.
Where blood can go either way there is no number. Better to say so than to invent one.
> tab=num;pre=rest;nc=fl
E ricorda il conto: quello che entra, quello che esce, destra e sinistra. Se non torna, un numero è sbagliato.
And remember the sum: what goes in, what comes out, right and left. If it does not add up, one number is wrong.

# Prova tu | Your turn
> tab=num;pre=rest;nc=pr;bl=500
Togli mezzo litro, come in una donazione. La pressione quasi non si muove: le vene si stringono e cedono la loro riserva.
Take away half a litre, as in a donation. Pressure barely moves: veins narrow and give up their reserve.
> tab=num;pre=std;nc=pr;bl=500
Ora falla alzare in piedi. Lo stesso mezzo litro pesa molto di più: per questo chi dona resta seduto qualche minuto.
Now make the person stand. The same half litre weighs much more: this is why donors stay seated for a few minutes.
> tab=num;pre=vas;nc=pr;bl=500
Somma due problemi: vasi larghi e poco sangue. È la sepsi di chi da giorni beve poco.
Add two problems: wide vessels and little blood. It is sepsis in someone who has been drinking little for days.
> tab=num;pre=hf;nc=pr;ex=1
E un cuore debole che deve fare uno sforzo. La gittata arriva a meno di sette litri invece di nove e mezzo, e nei polmoni la pressione resta alta: ecco l'affanno sulle scale.
And a weak heart that has to make an effort. Output reaches under seven litres instead of nine and a half, and pressure in the lungs stays high: here is breathlessness on the stairs.
> tab=num;pre=rest;nc=pr
Cambia una cosa alla volta e cerca di indovinare prima di guardare. È il modo migliore per imparare.
Change one thing at a time and try to guess before you look. It is the best way to learn.
`, { g: 'ci', goal: 'usare gittata e resistenze per capire una pressione che cambia | use output and resistance to understand a changing pressure', ask: `
? Pressione 110/50: quanto vale la media? | Pressure 110/50: what is the mean?
+ 70 mmHg | 70 mmHg
- 80 mmHg | 80 mmHg
- 90 mmHg | 90 mmHg
= 50 più un terzo di 60. | 50 plus a third of 60.
> tab=num;pre=vas;nc=pr
? Quale organo viene protetto in un'emorragia? | Which organ is protected in bleeding?
+ Il cervello | The brain
- La pelle | The skin
- Il rene | The kidney
= Con il cuore è l'ultimo a perdere sangue. | With the heart it is the last to lose blood.
> tab=num;pre=bl;nc=fl
? Un vaso largo la metà ha una resistenza… | A vessel half as wide has a resistance…
+ 16 volte più alta | 16 times higher
- 2 volte più alta | 2 times higher
- 4 volte più alta | 4 times higher
= Conta la quarta potenza del raggio. | The fourth power of the radius counts.
> tab=num;pre=rest;nc=pr;r=1.5
! I numeri del turno | The numbers of the shift
Un uomo di 50 anni, operato ieri all'addome. Alle 8: 124/76, frequenza 78. Alle 10: 116/84, frequenza 104, mani fredde, 15 mL di urina nell'ultima ora. | A man of 50, abdominal surgery yesterday. At 8: 124/76, rate 78. At 10: 116/84, rate 104, cold hands, 15 mL of urine in the last hour.
? Che cosa dice l'andamento? | What does the trend say?
+ Può sanguinare dentro: chiamo | He may be bleeding inside: I call
- Va bene: la pressione è normale | Fine: the pressure is normal
- Ha freddo: porto una coperta | He is cold: I bring a blanket
= Pressione tenuta, ma frequenza su, mani fredde, poca urina. È così che comincia. | Pressure held, but rate up, cold hands, little urine. This is how it starts.
> tab=care;ci=urg.sho
` });

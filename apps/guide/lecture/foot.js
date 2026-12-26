OALecture.add('foot', 'Il piede e la caviglia, dall\'inizio alla fine|The foot and ankle, from start to finish', `
# Due mestieri opposti | Two opposite jobs
> reset;strati ossa,prossimale,pelle;pelle .35;cam antmed
Benvenuto. Questa lezione percorre tutto il piede e la caviglia: ossa, archi, passo, deformità, traumi e cura. Il modello si muove mentre parlo. Fermami quando vuoi e giralo.
Welcome. This lecture goes through the whole foot and ankle: bones, arches, gait, deformities, injuries and care. The model moves while I speak. Pause me when you like and turn it.
> onda piede 0 .4 2600
Il piede ha due lavori che si contraddicono. Quando tocca terra deve essere morbido, per adattarsi al suolo e assorbire il colpo. Mezzo secondo dopo deve diventare rigido, per spingere il corpo in avanti.
The foot has two jobs that contradict each other. When it touches the ground it must be soft, to adapt and absorb the blow. Half a second later it must become stiff, to push the body forward.
> ferma;piede 0 800;cam corpo
Lo fa migliaia di volte al giorno, portando a ogni passo un po' più del peso del corpo, e parecchie volte tanto quando corri. Tutto quello che vedremo serve a rispondere a una domanda: come fa a cambiare da molle a rigido? E che cosa succede quando non ci riesce più?
It does this thousands of times a day, carrying at each step a little more than body weight, and several times that when you run. Everything we will see answers one question: how does it change from soft to stiff? And what happens when it no longer can?

# Le ossa, tre gruppi | The bones, three groups
> reset;strati ossa,prossimale;cam antmed;fuoco astragalo,calcagno
Ventisei ossa, divise in tre zone. Dietro ci sono le due più grandi: il calcagno, che è il tallone, e sopra di lui l'astragalo, che regge tutta la gamba.
Twenty-six bones, in three areas. At the back are the two largest: the calcaneus, which is the heel, and above it the talus, which holds up the whole leg.
> fuoco astragalo;cam lat
L'astragalo è speciale. Nessun muscolo si attacca su di lui, ed è quasi tutto coperto di cartilagine. I vasi entrano da poche porte. Quando il suo collo si rompe, il sangue può non arrivare più e una parte dell'osso muore.
The talus is special. No muscle attaches to it, and it is almost entirely covered in cartilage. Vessels enter through few doors. When its neck breaks, blood may no longer arrive and part of the bone dies.
> strati ossa;fuoco navicolare,cuboide,c1,c2,c3;cam sup
In mezzo ci sono cinque ossa piccole: navicolare, cuboide e tre cuneiformi. Stanno incastrate come le pietre di un ponte.
In the middle are five small bones: navicular, cuboid and three cuneiforms. They are wedged together like the stones of a bridge.
> fuoco mt1,mt2,mt3,mt4,mt5,pp1,dp1,dita,ses;cam avampiede
Davanti cinque metatarsi e quattordici falangi. Sotto la testa del primo metatarso ci sono due ossicini in più, i sesamoidi: fanno da carrucola al flessore dell'alluce.
In front, five metatarsals and fourteen phalanges. Under the head of the first metatarsal there are two extra little bones, the sesamoids: a pulley for the flexor of the big toe.
> strati ossa,prossimale;fuoco tibia,fibula,astragalo;cam gambaant
La caviglia è l'incastro fra gamba e piede. Tibia e fibula formano una pinza, i due malleoli, e l'astragalo ci sta dentro. Il malleolo esterno scende più in basso di quello interno: anche per questo la caviglia cede quasi sempre verso l'esterno, con la pianta che guarda in dentro.
The ankle is the socket between leg and foot. Tibia and fibula form a clamp, the two malleoli, and the talus sits inside. The outer malleolus reaches lower than the inner one: this is one reason why the ankle almost always gives way outwards, with the sole turning in.

# Gli archi e i loro tiranti | The arches and their ties
> reset;strati ossa,prossimale;cam med;fuoco calcagno,astragalo,navicolare,c1,mt1,ses;aiuti arco
Il piede non è piatto: è una volta. L'arco più alto è quello interno. Va dal calcagno alla testa del primo metatarso, e in cima c'è il navicolare.
The foot is not flat: it is a vault. The highest arch is the inner one. It runs from the calcaneus to the head of the first metatarsal, and at its top sits the navicular.
> aiuti;cam lat;fuoco calcagno,cuboide,mt4,mt5
L'arco esterno è basso, quasi appoggiato. Il terzo arco è trasverso e attraversa il piede da un lato all'altro.
The outer arch is low, almost touching. The third arch is transverse and crosses the foot from side to side.
> press 0;mostra legamenti;cam infmed;fuoco fascia,spring,plalun
Che cosa impedisce alla volta di aprirsi? I tiranti, sotto. Il più importante è la fascia plantare, una corda larga dal calcagno alle dita. Più in profondità c'è il legamento a molla, che fa da amaca alla testa dell'astragalo.
What stops the vault opening? The ties underneath. The most important is the plantar fascia, a wide cord from the calcaneus to the toes. Deeper lies the spring ligament, a hammock for the head of the talus.
> press 1;cam med;nascondi legamenti;mostra muscoli;fuoco tibpost;nascondi soleo,gastro,achille,fldl,flal
C'è anche un sostegno vivo: il muscolo tibiale posteriore. Il suo tendine gira dietro il malleolo interno e solleva il navicolare da sotto. I legamenti reggono senza fatica. Lui invece lavora, e quindi si stanca.
There is also a living support: the tibialis posterior muscle. Its tendon turns behind the inner malleolus and lifts the navicular from below. Ligaments hold without effort. This one works, and so it tires.
> nascondi muscoli;fuoco fascia,pp1;mostra legamenti;jack 45 2500;aiuti arco
Adesso il trucco più bello. Sollevo l'alluce e l'arco sale da solo. La fascia si avvolge sotto la testa del metatarso, come una fune su un tamburo. Si chiama meccanismo ad argano, ed è così che il piede diventa rigido quando spingi.
Now the finest trick. I lift the big toe and the arch rises by itself. The fascia winds under the head of the metatarsal, like a rope on a drum. It is called the windlass mechanism, and this is how the foot becomes stiff when you push off.

# Caviglia, legamenti e muscoli | Ankle, ligaments and muscles
> reset;strati ossa,prossimale,legamenti;cam postlat;fuoco later
Sul lato esterno tre legamenti partono dalla fibula: due vanno all'astragalo, uno al calcagno. Quello davanti è il più debole, e si rompe per primo nella distorsione.
On the outer side three ligaments start from the fibula: two go to the talus, one to the calcaneus. The front one is the weakest, and tears first in a sprain.
> cam med;fuoco delt
Sul lato interno c'è il deltoide, un ventaglio così robusto che spesso si strappa prima l'osso.
On the inner side is the deltoid, a fan so strong that the bone often tears off first.
> cam ant;fuoco sindes,membr
E sopra la caviglia un legamento tiene unite tibia e fibula: è la sindesmosi. Se cede, la pinza si allarga. Il dolore è più in alto del solito e la guarigione è molto più lunga.
And above the ankle a ligament keeps tibia and fibula together: the syndesmosis. If it fails, the clamp widens. The pain is higher than usual and healing takes much longer.
> strati ossa,prossimale,muscoli;cam postlat;fuoco gastro,soleo,achille
Dietro c'è il motore: gastrocnemio e soleo, che finiscono nel tendine d'Achille, il più grosso del corpo. Spinge il piede in giù. Il soleo aiuta anche il sangue a risalire: muovere le caviglie a letto serve proprio a questo.
At the back is the engine: gastrocnemius and soleus, ending in the Achilles tendon, the thickest in the body. It pushes the foot down. The soleus also helps blood climb back: this is exactly why we move the ankles in bed.
> cam gambaant;fuoco tibant,esdl,esal
Davanti ci sono i muscoli che alzano il piede. Li comanda il nervo peroneo. Quando non funzionano il piede cade, la punta striscia e la persona solleva troppo il ginocchio per non inciampare.
In front are the muscles that lift the foot. The peroneal nerve commands them. When they do not work the foot drops, the toe drags and the person lifts the knee too high so as not to trip.
> cam postlat;fuoco perlun,perbre
Di lato i peronei, che tirano la pianta verso l'esterno. Sono la difesa più rapida contro la distorsione. Dopo una caviglia slogata si allenano con l'equilibrio su una gamba sola.
At the side the peroneals, which turn the sole outwards. They are the fastest defence against a sprain. After an ankle sprain they are trained by balancing on one leg.

# Due cerniere: alto-basso, dentro-fuori | Two hinges: up-down, in-out
> reset;strati ossa,prossimale;cam lat;fuoco tibia,astragalo;punte 30 2500
Il piede si muove su due cerniere. La prima è la caviglia vera e propria: alza e abbassa la punta. Circa venti gradi in su, quaranta o cinquanta in giù.
The foot moves on two hinges. The first is the ankle proper: it raises and lowers the toes. About twenty degrees up, forty to fifty down.
> punte 0 1500;cam post;fuoco astragalo,calcagno;aiuti asse;onda piede -.5 1 4000
La seconda sta sotto, fra astragalo e calcagno: è la sottoastragalica. Il suo asse è obliquo. Quindi quando il tallone si inclina, la gamba gira. Guarda: un movimento trascina l'altro.
The second is below, between talus and calcaneus: the subtalar joint. Its axis is oblique. So when the heel tilts, the leg turns. Watch: one movement drags the other.
> ferma;aiuti;piede 1 2000;cam antmed;fuoco
Il piede che cade in dentro è in pronazione: l'arco scende e il mesopiede si scioglie. È normale, e serve ad ammortizzare.
The foot that rolls in is in pronation: the arch drops and the midfoot loosens. It is normal, and it cushions.
> piede -.6 2200
Il contrario è la supinazione: l'arco sale e le ossa si serrano. Serve a spingere. Il guaio non è pronare, ma restare pronati quando è il momento di spingere.
The opposite is supination: the arch rises and the bones lock. It serves to push. The trouble is not pronating, but staying pronated when it is time to push.

# Un passo, momento per momento | One step, moment by moment
> reset;strati ossa,prossimale,pelle;pelle .3;sinistra sano;cam corpo;cammina
Guardiamo il cammino. Un ciclo va da un contatto del tallone a quello successivo dello stesso piede. Per il sessanta per cento il piede è a terra, per il quaranta è in aria.
Let us look at walking. A cycle runs from one heel contact to the next of the same foot. For sixty per cent the foot is on the ground, for forty it is in the air.
> cam med;segui;sinistra via;pelle .45;fase 2
Primo istante: il tallone tocca, un po' sul bordo esterno. I muscoli davanti alla gamba frenano la discesa della punta. Se sono deboli, il piede sbatte a terra e lo senti.
First instant: the heel touches, slightly on its outer edge. The muscles at the front of the leg slow the fall of the toes. If they are weak, the foot slaps the ground and you hear it.
> cam post;segui;fase 18 2500
Arriva il peso. Il tallone si inclina, l'arco scende, la gamba gira in dentro. Il piede sta assorbendo.
The weight arrives. The heel tilts, the arch drops, the leg turns in. The foot is absorbing.
> cam med;segui;fase 38 2500
Il corpo passa sopra il piede. L'altra gamba oscilla e fa girare il bacino. Il piede comincia a richiudersi.
The body passes over the foot. The other leg swings and turns the pelvis. The foot begins to close again.
> mostra legamenti;pelle .2;fuoco fascia;fase 56 2800
Spinta. Il tallone è su, le dita si piegano, la fascia si avvolge. La volta è diventata una leva.
Push-off. The heel is up, the toes bend, the fascia winds. The vault has become a lever.
> nascondi legamenti;fuoco;cam inf;segui;pelle .5;cammina
Da sotto vedi il carico che viaggia: tallone, bordo esterno, avampiede, alluce. Nel paziente che cammina guarda la stessa cosa: tocca con il tallone? Spinge con l'alluce? I due passi sono uguali?
From below you see the load travel: heel, outer edge, forefoot, big toe. In a walking patient look for the same: does the heel touch? Does the big toe push? Are the two steps equal?

# Il piede piatto | Flat foot
> reset;strati ossa,prossimale,pelle;pelle .35;cam antmed;piede .9 3000
Nel piede piatto l'arco interno scende sotto carico. Ma succedono tre cose insieme: il tallone si inclina in fuori, l'arco cala, la parte davanti si apre verso l'esterno.
In flat foot the inner arch drops under load. But three things happen together: the heel tilts outwards, the arch falls, the front part opens to the outside.
> cam med;carico 0 1800
La prova più utile è semplice. Tolgo il peso, e l'arco torna: il piede è flessibile. È la forma più comune, spesso non dà fastidio e non si cura.
The most useful test is simple. I take the weight off, and the arch returns: the foot is flexible. This is the commonest form, often causes no trouble and needs no treatment.
> rigido 1;carico 1 800;carico 0 1500
Se l'arco non torna mai, il piede è rigido e bisogna cercare una causa, per esempio due ossa fuse fra loro.
If the arch never returns, the foot is rigid and a cause must be sought, for example two bones fused together.
> rigido 0;carico 1 800;strati ossa,prossimale,muscoli;nascondi soleo,gastro,fldl,flal,achille;fuoco tibpost;tp 1;piede 1 3000
Nell'adulto che vede un piede appiattirsi pian piano, il primo sospetto è il tibiale posteriore che si logora. Dolore dietro il malleolo interno, fatica a salire sulla punta di un piede solo. Va mandato presto dallo specialista, perché peggiora.
In an adult who sees one foot slowly flatten, the first suspect is a worn tibialis posterior. Pain behind the inner malleolus, trouble rising on the toes of one foot. Refer early, because it gets worse.
> tp 0;strati ossa,prossimale,pelle;pelle 1;fuoco;cam antmed;piede .5 1000
E i bambini? Nascono tutti con il piede piatto. L'arco si forma nei primi dieci anni circa. Flessibile e senza dolore: si rassicura la famiglia, e non servono scarpe speciali.
And children? They are all born with flat feet. The arch forms over the first ten years or so. Flexible and painless: reassure the family, no special shoes are needed.

# L'alluce valgo e le dita | Hallux valgus and the toes
> reset;strati ossa,pelle;pelle .3;cam avampiede;aiuti hv;alluce 38 4500
L'alluce va verso le altre dita e il primo metatarso va dalla parte opposta. La sporgenza che si vede non è osso cresciuto: è la testa del metatarso uscita dalla fila.
The big toe moves towards the other toes and the first metatarsal goes the opposite way. The bump you see is not bone that has grown: it is the metatarsal head that left the row.
> aiuti;mostra muscoli;fuoco flal,esal
Una volta storto, si storce sempre di più. I tendini passano di lato e, ogni volta che tirano, aumentano la curva, come la corda di un arco.
Once bent, it bends more and more. The tendons run to the side and, every time they pull, they increase the curve, like the string of a bow.
> nascondi muscoli;fuoco mt2,mt3;cam inf;press 1;pelle .5
L'alluce non spinge più, e il peso passa sul secondo e terzo metatarso. Compaiono calli e dolore sotto l'avampiede. Negli anziani aumenta anche il rischio di cadere.
The big toe no longer pushes, and weight moves to the second and third metatarsals. Calluses and pain appear under the forefoot. In older people the risk of falling rises too.
> fuoco;pelle 1;cam avampiede;alluce 30 1000
Prima di tutto scarpe larghe davanti, tacco basso, protezioni morbide. I separatori danno sollievo ma non raddrizzano. Si opera per il dolore, non per l'aspetto.
First of all, shoes wide in front, low heel, soft padding. Spacers give relief but do not straighten. Surgery is for pain, not for looks.

# Tallone e tendine d'Achille | Heel and Achilles tendon
> reset;strati ossa,prossimale,legamenti;cam infmed;press 0;fuoco fascia,calcagno
Dolore sotto il tallone ai primi passi del mattino, che poi migliora: è la fascite plantare. La fascia è irritata dove nasce, sul calcagno. Lo sperone che si vede in radiografia di solito non è la causa.
Pain under the heel with the first steps in the morning, then easing: this is plantar fasciitis. The fascia is irritated where it starts, on the calcaneus. The spur seen on X-ray is usually not the cause.
> cam med;jack 40 2500
La cura è allungare: polpaccio, e fascia tirando su le dita, più volte al giorno. Scarpe che ammortizzano, niente piedi nudi sul duro. Passa quasi sempre, ma servono mesi: dillo, così la persona non si scoraggia.
Treatment is stretching: the calf, and the fascia by pulling the toes up, several times a day. Cushioned shoes, no bare feet on hard floors. It almost always passes, but takes months: say so, so the person does not lose heart.
> jack 0 800;press 1;strati ossa,prossimale,muscoli;cam postlat;fuoco achille,gastro,soleo
Il tendine d'Achille può rompersi di colpo, in uno scatto. La persona si gira, convinta di aver preso un calcio. Attenzione: può ancora muovere un po' il piede in giù, grazie ad altri muscoli, e la rottura sfugge.
The Achilles tendon can snap in a sprint. The person turns round, convinced they were kicked. Careful: they can still move the foot down a little, thanks to other muscles, and the tear is missed.
> punte 20 900;punte 0 900
La prova: paziente a pancia in giù, piedi fuori dal lettino, stringi il polpaccio. Se il piede non si muove, il tendine è rotto. Si cura con un tutore a punta in giù o con l'intervento.
The test: patient face down, feet off the couch, squeeze the calf. If the foot does not move, the tendon is torn. It is treated with a boot holding the toes down, or with surgery.
> -
Due farmaci fanno soffrire questo tendine: gli antibiotici chinolonici, come la ciprofloxacina, e il cortisone. Dolore al tallone in chi li prende: ferma l'attività e avvisa il medico.
Two drugs harm this tendon: quinolone antibiotics, such as ciprofloxacin, and steroids. Heel pain in someone taking them: stop activity and tell the doctor.

# Traumi della caviglia e del piede | Ankle and foot injuries
> reset;strati ossa,prossimale,legamenti,pelle;pelle .2;cam lat;fuoco later;piede -1 900
La distorsione è il trauma più comune. La pianta gira in dentro e i legamenti esterni si stirano o si strappano. Gonfiore e livido davanti e sotto il malleolo.
Sprain is the commonest injury. The sole turns in and the outer ligaments stretch or tear. Swelling and bruising in front of and below the malleolus.
> piede 0 800;fuoco fibula,tibia,mt5,navicolare;cam postlat
Quando serve la radiografia? Premi l'osso, non i legamenti. Le regole di Ottawa dicono sì se fa male il bordo posteriore di un malleolo, la base del quinto metatarso o il navicolare. E sempre se la persona non riesce a fare quattro passi.
When is an X-ray needed? Press the bone, not the ligaments. The Ottawa rules say yes if there is pain on the back edge of a malleolus, on the base of the fifth metatarsal or on the navicular. And always if the person cannot take four steps.
> fuoco;cam corpo
Nei primi giorni protezione, ghiaccio nel panno, compressione, piede in alto. Poi si cammina presto e si allena l'equilibrio. Chi salta questa parte si sloga di nuovo.
In the first days protection, ice in a cloth, compression, foot up. Then walk early and train balance. Those who skip this part sprain it again.
> fuoco tibia,fibula,delt;cam gambaant
Nella frattura dei malleoli la pinza si apre. Se il piede è visibilmente storto, la pelle tesa può morire in poche ore: avvisa subito, e segna polso, colore e sensibilità prima e dopo la riduzione.
In a malleolar fracture the clamp opens. If the foot is clearly out of line, the stretched skin can die within hours: call at once, and record pulse, colour and feeling before and after reduction.
> fuoco calcagno;cam lat
Chi cade dall'alto sui talloni si rompe il calcagno. La forza però continua a salire: controlla sempre anche la schiena.
Someone who falls from a height onto the heels breaks the calcaneus. But the force keeps climbing: always check the back too.
> fuoco c1,mt1,mt2,trasmet;cam sup;strati ossa,legamenti
Un'ultima trappola è la lesione di Lisfranc, fra ossa del mesopiede e metatarsi. Sembra una distorsione, ma il livido compare sotto la pianta e appoggiare è impossibile. Se non viene vista, il piede crolla.
One last trap is the Lisfranc injury, between midfoot bones and metatarsals. It looks like a sprain, but the bruise appears on the sole and standing is impossible. If missed, the foot collapses.

# Il piede diabetico | The diabetic foot
> reset;strati ossa,pelle;pelle 1;cam inf
Questo capitolo può salvare una gamba. Il diabete toglie due cose al piede: la sensibilità e il sangue. Un sassolino nella scarpa non fa male, la ferita si apre e nessuno se ne accorge.
This chapter can save a leg. Diabetes takes two things from the foot: feeling and blood. A pebble in the shoe does not hurt, the wound opens and nobody notices.
> pelle .5;fuoco mt1,mt2,calcagno
Le ulcere nascono dove si preme di più: teste dei metatarsi, punta delle dita, tallone. Un callo in un piede che non sente è già un segnale: sotto può esserci una ferita.
Ulcers start where pressure is highest: metatarsal heads, toe tips, heel. A callus on a foot without feeling is already a warning: there may be a wound beneath.
> fuoco;pelle 1;cam ant
Ogni visita, scarpe e calze tolte. Guarda la pelle e gli spazi fra le dita. Senti il polso sul dorso e dietro il malleolo interno. Prova la sensibilità con il monofilamento, a occhi chiusi.
At every visit, shoes and socks off. Look at the skin and between the toes. Feel the pulse on the top of the foot and behind the inner malleolus. Test feeling with the monofilament, eyes closed.
> cam antmed
Che cosa insegni: guardare i piedi ogni giorno, anche con uno specchio. Lavarli in acqua tiepida provata con il gomito, asciugare tra le dita. Mai scalzi. La mano dentro la scarpa prima di infilarla. Calli e unghie difficili al podologo, niente callifughi.
What you teach: look at the feet every day, even with a mirror. Wash in lukewarm water tested with the elbow, dry between the toes. Never barefoot. A hand inside the shoe before putting it on. Calluses and difficult nails to the podiatrist, no corn plasters.
> strati ossa,pelle;pelle .4;fuoco navicolare,c1,c2,c3,cuboide;cam med
Un piede caldo, rosso e gonfio, con poco dolore e senza ferite, può essere un piede di Charcot: le ossa si stanno sbriciolando. Va scaricato subito. E un'ulcera con rossore che si allarga, cattivo odore o febbre va vista il giorno stesso.
A hot, red, swollen foot, with little pain and no wound, may be a Charcot foot: the bones are crumbling. Take the weight off at once. And an ulcer with spreading redness, bad smell or fever must be seen the same day.

# I piedi di chi sta a letto | The feet of people in bed
> reset;strati ossa,prossimale,pelle;pelle .5;cam lat;fuoco calcagno
Il tallone è il secondo posto, dopo il sacro, dove nascono le lesioni da pressione. Sotto la pelle c'è subito l'osso. La soluzione è semplice: tallone sospeso, con un cuscino sotto tutto il polpaccio, non sotto il tendine.
The heel is the second commonest place, after the sacrum, for pressure injuries. Bone lies just under the skin. The solution is simple: heel floating, with a pillow under the whole calf, not under the tendon.
> fuoco;punte 25 3000
Il peso delle coperte spinge la punta in giù. Dopo settimane il polpaccio si accorcia e il piede non torna più ad angolo retto: chi si rialza non riesce ad appoggiare il tallone.
The weight of the blankets pushes the toes down. After weeks the calf shortens and the foot no longer returns to a right angle: when the person gets up, the heel cannot touch.
> punte 0 1500
Quindi: coperte sollevate, piede ad angolo retto, caviglie mosse più volte al giorno. Il movimento serve anche contro la trombosi. E quando si alza, scarpe chiuse e antiscivolo, mai ciabatte.
So: blankets lifted, foot at a right angle, ankles moved several times a day. Movement also helps against thrombosis. And on getting up, closed non-slip shoes, never slippers.

# In breve | In short
> reset;strati ossa,prossimale,pelle;pelle .4;cam corpo;cammina
Il piede assorbe quando prona e spinge quando supina. L'arco, la fascia e l'alluce lavorano insieme: se ne perdi uno, soffrono gli altri.
The foot absorbs when it pronates and pushes when it supinates. Arch, fascia and big toe work together: lose one and the others suffer.
> cam antmed;ferma
Da portare in reparto: togli sempre le calze e guarda la pianta. Senti due polsi. Tieni sospesi i talloni. Chiedi quattro passi dopo una distorsione.
To take to the ward: always take off the socks and look at the sole. Feel two pulses. Keep the heels floating. Ask for four steps after a sprain.
> -
Da non rimandare mai: piede freddo e pallido, caviglia deformata con la pelle tesa, ulcera infetta in una persona con diabete, piede caldo e gonfio che non fa male.
Never to be delayed: a cold pale foot, a deformed ankle with stretched skin, an infected ulcer in a person with diabetes, a hot swollen foot that does not hurt.
`);

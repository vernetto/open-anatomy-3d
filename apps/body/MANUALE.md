# Corpo umano 3D: manuale d'uso

Atlante 3D del corpo umano centrato su **organi e muscoli**, con vasi, nervi e scheletro come contesto. Comandi in italiano (scritti o a voce), dieci lezioni parlate sugli organi principali, quiz, sezioni, bisturi e script per le presentazioni.

## 1. Contenuto del pacchetto

| File | A che cosa serve |
|---|---|
| `index.html`, `app.js` | l'applicazione |
| `muscoli.glb`, `visceri.glb`, `cardio.glb`, `nervoso.glb`, `linfatico.glb`, `scheletro.glb` | i modelli 3D, uno per sistema (circa 6 MB in tutto) |
| `corpo.json` | nomi italiani, latini e inglesi, sistema, apparato, regione, strato di ogni struttura |
| `descrizioni.json` | le schede: descrizione, origine e inserzione, azione, innervazione, funzione, vasi, clinica |
| `lezioni/*.json` | le dieci lezioni parlate |
| `esempi/*.txt` | script di esempio |
| `LICENSE-Z-Anatomy.txt`, `ATTRIBUTION-modello.md` | licenza e crediti del modello |

È un sito statico: basta caricare la cartella così com'è (Cloudflare Pages, dietro Cloudflare Access come lo scheletro). Non serve nessun server. three.js viene caricato da jsDelivr, quindi serve la connessione a internet.

Per provarlo in locale: `python3 -m http.server` nella cartella e poi apri `http://localhost:8000`. Aprire `index.html` con doppio clic non funziona, perché il browser blocca il caricamento dei file.

## 2. L'interfaccia

- **Pannello a sinistra**, quattro schede:
  - **Sistemi**: preset (Muscoli, Muscoli profondi, Organi, Cuore e vasi, Sistema nervoso, Scheletro, Tutto); per ogni sistema accensione e opacità; per i muscoli la **profondità** (togliere gli strati dall'esterno); per gli organi gli apparati (digerente, respiratorio, urinario, genitale, endocrino, peritoneo); per i vasi cuore, arterie e vene; per il nervoso encefalo, midollo, nervi, organi di senso.
  - **Sezioni**: piano di taglio trasversale, sagittale o coronale, con cursore della posizione.
  - **Vista**: viste e regioni (testa, collo, torace, addome, pelvi, braccio, gamba, dorso).
  - **Lezioni**: l'elenco delle dieci lezioni.
- **Barra dei comandi** in alto, con il microfono (Chrome o Edge) e il pulsante **?** per la guida con tutti i comandi cliccabili.
- **Scheda** a destra quando selezioni una struttura: nome italiano e latino, descrizione e i pulsanti Centra, Isola, Nascondi, Dettagli (le parti con nome, come lobi e impronte) e **Parlamene**.
- In alto: **Bisturi** (un clic toglie la struttura sotto il mouse), **Nomi** (etichette), **Script**, viste, **Ripristina**.

### Mouse e tastiera

| Azione | Come |
|---|---|
| ruotare | trascina con il tasto sinistro |
| zoom | rotellina; **Shift** = rapido, **Ctrl** = lento |
| spostare | tasto destro (o Shift + trascina) |
| centrare su un punto | doppio clic |
| selezionare | clic su una struttura |
| selezionarne più di una | Ctrl o Shift + clic |
| togliere l'isolamento | clic sullo sfondo |
| nomi | N |
| bisturi | T |
| vista iniziale | R |
| barra comandi | / |
| annulla | Ctrl+Z |
| chiudere | Esc |

Quando inquadri un organo interno, l'app lo **isola**: il resto diventa un fantasma trasparente. «mostra tutto» o un clic sullo sfondo tolgono l'isolamento.

## 3. I comandi

Si scrivono nella barra o si dicono al microfono, un comando alla volta (per una sequenza usa uno script, capitolo 5).

### Trovare
- `inquadra il cuore`, `dov'è il pancreas`, `inquadra il muscolo deltoide destro`, `inquadra l'arteria femorale sinistra`, `inquadra il nervo sciatico`
- `cos'è la milza` apre la scheda; `dettagli del fegato` mostra le parti con nome
- Il lato si può dire (destro, sinistra); senza lato vengono presi entrambi.

### Sistemi e strati
- Preset: `muscoli`, `muscoli profondi`, `organi`, `cuore e vasi`, `sistema nervoso`, `scheletro`, `tutto`
- `togli i muscoli superficiali`, `togli un altro strato`, `rimetti uno strato`, `strato 3`, `mostra tutti i muscoli`
- `mostra l'apparato digerente`, `nascondi le vene`, `nascondi lo scheletro`
- `mostra solo il sistema nervoso`, `solo il cuore`, `mostra tutto`
- **Isolare più strutture**: `solo C1 e C2`, `isola il fegato, la cistifellea e il duodeno`, `nascondi tutto tranne il cuore e i polmoni`. Tutto il resto sparisce; `mostra tutto` lo rimette.
- **Selezione multipla**: Ctrl (o Shift) + clic aggiunge o toglie una struttura dalla selezione; poi il pulsante **Isola** della scheda, o il comando `isola`.
- Vertebre per sigla: `C1`, `inquadra la vertebra T12`, `L5`.
- `rendi trasparenti i muscoli`, `rendi opachi i muscoli`
- `nascondi lo stomaco` (con `annulla` torna)

### Sezioni
- `sezione trasversale a 125 cm` (altezza da terra), `sezione sagittale`, `sezione coronale`, `togli la sezione`

### Vista e zoom
- `vista anteriore`, `da dietro`, `di lato`, `dall'alto`
- regioni: `testa`, `collo`, `torace`, `addome`, `pelvi`, `braccio`, `gamba`, `dorso`
- `zoom avanti 2x in 3 secondi`, `zoom indietro del 50%`, `distanza 0.8 metri`
- `ruota la vista a destra di 90 gradi`, `rotazione automatica`, `ferma la rotazione`

### Colori e nomi
- `colora di giallo il pancreas`, `togli i colori`, `mostra i nomi`, `nascondi i nomi`

### Quiz
- `quiz sugli organi`, `quiz sul cuore`, `quiz sui muscoli del braccio` (anche gamba, testa, collo, torace, addome, dorso), `quiz su intestino`, `quiz su sistema endocrino`, `quiz sui segmenti del fegato`
- Ti viene chiesto un nome: clicca la struttura giusta.

### Altro
- `annulla`, `ripristina tutto`, `bisturi`, `togli il bisturi`, `guida`

## 4. Le lezioni parlate

`parlami del cuore` (o il pulsante nella scheda **Lezioni**) avvia una lezione: il modello si muove da solo, la voce del browser legge il testo e il sottotitolo lo mostra.

| Lezione | Comando | Capitoli |
|---|---|---|
| Il cuore | `parlami del cuore` | 9 |
| I polmoni e le vie aeree | `parlami dei polmoni` | 7 |
| Il fegato e le vie biliari | `parlami del fegato` | 6 |
| Esofago e stomaco | `parlami dello stomaco` | 5 |
| L'intestino | `parlami dell'intestino` | 5 |
| Il pancreas | `parlami del pancreas` | 5 |
| I reni e le vie urinarie | `parlami dei reni` | 5 |
| L'encefalo | `parlami del cervello` | 6 |
| Le ghiandole endocrine | `parlami della tiroide` | 5 |
| Milza e sistema linfatico | `parlami della milza` | 5 |

Ogni lezione unisce anatomia, funzione e note cliniche e assistenziali, e finisce con un riepilogo, alcune domande e il pulsante per il quiz. Le frasi riconoscono anche sinonimi: `parlami dell'esofago`, `della vescica`, `delle ghiandole endocrine`, `del sistema linfatico`.

Per qualunque altra struttura (`parlami del muscolo grande pettorale`) l'app legge una **scheda parlata** breve, costruita dalla sua descrizione.

### Il pannello della lezione
- Si sposta trascinando il titolo, si ridimensiona dall'angolo in basso a destra, si riduce a icona con **_** e si ingrandisce con **⤢**. Posizione e dimensione vengono ricordate.
- **Indietro / Pausa / Avanti**, i pallini dei capitoli (cliccabili), la scelta della **voce** italiana del browser, del **tono** e della **velocità**.
- Da tastiera: spazio = pausa, frecce ← → = passo precedente o successivo, Esc = fine.
- A voce o nella barra: `pausa`, `continua`, `avanti`, `indietro`, `ripeti`, `basta`.
- Se il browser non ha voci italiane, la lezione procede con i soli sottotitoli a tempo.

## 5. Gli script (presentazioni automatiche)

Il pulsante **Script** apre la console. **Ogni riga è un comando dell'app**, esattamente come lo scriveresti nella barra; le righe che iniziano con `#` sono commenti.

### Istruzioni proprie degli script

| Istruzione | Effetto |
|---|---|
| `attendi 2` | aspetta 2 secondi |
| `attendi` | aspetta spazio, freccia → o il pulsante ▶ |
| `di: testo` | lo legge a voce e lo mostra come sottotitolo |
| `scrivi: testo` | sottotitolo senza voce |
| `togli sottotitolo` | |
| `ritmo 1.5` | pausa automatica dopo ogni comando (0 = nessuna) |
| `voce: Alice` | sceglie la voce (basta una parte del nome) |
| `velocità voce 1.1` | |
| `messaggi sì` / `messaggi no` | mostra o nasconde i messaggi dei comandi |
| `console nascondi` / `console mostra` | |
| `ripeti 3` … `fine` | ripete le righe in mezzo |
| `attendi fine lezione` | dopo un `parlami del …` |
| `termina` | chiude lo script |

Esc ferma lo script; Ctrl+Invio esegue solo la riga o la selezione. Con una riga `# rigoroso` lo script si ferma al primo errore.

### Esempio

```
# Presentazione breve sul cuore
ripristina tutto
cuore e vasi
inquadra il cuore
di: Il cuore è una pompa muscolare grande come un pugno.
colora di rosso il ventricolo sinistro
di: Il ventricolo sinistro spinge il sangue nell'aorta.
attendi
sezione trasversale a 125 cm
inquadra il cuore
togli la sezione
ripristina tutto
```

Nella cartella `esempi/` trovi `presentazione-cuore.txt`, `strati-muscolari.txt`, `giro-addome.txt` e `sintassi.txt`.

### Avviare uno script dall'indirizzo
- `index.html?script=esempi/giro-addome.txt` apre lo script nella console;
- aggiungendo `&avvia=1` parte subito;
- `index.html?cmd=inquadra il cuore` esegue un singolo comando all'apertura.

### Da JavaScript (console del browser, F12)

```js
await Corpo.esegui("inquadra il cuore\nattendi 2\nparlami del cuore")  // esegue uno script
Corpo.comando("colora di giallo il pancreas")                         // un solo comando
Corpo.ferma(); Corpo.continua(); Corpo.stato()
```

L'API remota (server.py) dello scheletro non è inclusa in questo pacchetto; la console JS fa le stesse cose.

## 6. Limiti del modello

- Il modello è **maschile**: l'apparato genitale femminile non c'è.
- Mancano alcune strutture minori (per esempio il nervo frenico e parte del retto) e alcune parti molto piccole sono semplificate.
- Le mesh sono state ridotte (circa 1,2 milioni di triangoli in tutto) per funzionare nel browser.
- I nomi italiani vengono dalla Terminologia Anatomica, con correzioni a mano; segnalami eventuali errori.
- Le schede e le lezioni hanno scopo didattico e non sostituiscono i testi del corso.

## 7. Problemi frequenti

| Problema | Soluzione |
|---|---|
| Pagina bianca o modello che non carica | Servi la cartella da un server (non con doppio clic); controlla che i file `.glb` siano stati caricati. |
| «Non riesco a caricare la lezione» | Manca la cartella `lezioni/` sul server. |
| Nessuna voce | Il browser non ha voci italiane: su Windows aggiungi la lingua italiana con la sintesi vocale; su Chrome e Edge di solito ci sono già. |
| Microfono non disponibile | Il riconoscimento vocale funziona in Chrome ed Edge. |
| Lento su computer vecchi | Spegni i sistemi che non servono (per esempio i nervi) e i nomi. |

## 8. Crediti

Modello 3D: **Z-Anatomy** (CC BY-SA 4.0), derivato da **BodyParts3D** © The Database Center for Life Science (CC BY-SA 2.1 JP). Le mesh sono state semplificate e ricolorate. Rendering con three.js e three-mesh-bvh (licenza MIT). Il modello derivato si ridistribuisce con la stessa licenza CC BY-SA 4.0.

## Assistente AI

Il pulsante **AI** apre un assistente che capisce richieste libere («colora di rosso tutte le articolazioni di tipo ginglimo», «fai una lezione di 3 minuti su…») e le traduce in comandi e script dell'app. Si usa anche dalla barra dei comandi cominciando con «AI,». Per collegarlo a Claude o a OpenAI segui **AI.md**: il modo consigliato è il proxy `_worker.js`, che tiene la chiave come segreto su Cloudflare.

## Sottotitoli

Il riquadro dei sottotitoli (script e presentazioni dell'AI) si sposta trascinandolo dalla barretta in alto, si ridimensiona dall'angolo in basso a destra e ricorda la posizione; A− / A+ cambiano la dimensione del testo, ✕ lo nasconde fino alla fine dello script, doppio clic sulla barretta lo rimette al centro.

## Pannelli spostabili

Tutti i pannelli (pannello di sinistra, scheda, barra dei comandi, quiz, lezione, console degli script, sottotitoli, assistente AI, immagini e, nello Scheletro, modalità colonna e laboratorio) si spostano trascinando la barretta ⠿ in alto o il titolo, e si ridimensionano dall'angolo in basso a destra. La posizione viene ricordata nel browser; doppio clic sulla barretta rimette il pannello al suo posto. Sugli schermi stretti (telefono) i pannelli restano fissi.

## Lingua: italiano / English

L'app è bilingue. Il pulsante **EN** / **IT** in alto cambia lingua (la pagina si ricarica); la scelta resta salvata nel browser. Si può anche aprire direttamente con `?lang=en` o `?lang=it` nell'indirizzo. Senza scelta salvata vale la lingua del browser.

In inglese:
- interfaccia, schede, descrizioni, guida e messaggi sono in inglese;
- le lezioni registrate sono tradotte per intero (file `lezione.en.json` o `<nome>.en.json` accanto agli originali);
- i comandi si scrivono o si dicono in inglese: «focus on the right femur», «flex the left knee 90 degrees», «colour the femur red», «tell me about the skull», «displaced fracture of the right femur»; funzionano anche i comandi italiani;
- il microfono ascolta in inglese e la voce è inglese (si preferiscono le voci britanniche, si cambia nel pannello della lezione);
- gli script accettano `say:`, `write:`, `wait`, `repeat N … end`, `pace`; ci sono esempi in inglese;
- l'assistente AI risponde in inglese.

Limiti: i messaggi composti al volo (per esempio i risultati delle fratture) sono tradotti a pezzi e possono contenere qualche parola italiana; i manuali completi restano in italiano, in inglese c'è `MANUAL.en.md`.

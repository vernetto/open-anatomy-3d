# Virtual Catheter Trainer – Simulatore di cateterismo vescicale

Simulatore didattico dell'inserimento del catetere vescicale **nell'uomo e nella donna**, per studenti di Infermieristica.
Segue il progetto descritto in *virtual_catheter_trainer_conversazione.pdf*: anatomia maschile e femminile, avanzamento
del catetere, riconoscimento delle resistenze, astrazione dell'hardware aptico e valutazione.

**Online (in inglese, con selettore per l'italiano):** https://open-nursing-3d.pages.dev/catheter/

## Avvio
Aprire `index.html` con Chrome o Edge (doppio clic). Non serve un server né un'installazione.

## Lingue
Italiano e inglese. La lingua si sceglie con il pulsante in alto a destra; si può anche forzare con `?lang=it`
o `?lang=en`. Se non si sceglie, si usa la lingua del browser. I testi dell'interfaccia sono in `js/i18n.js`,
i contenuti didattici inglesi in `js/data.en.js`, con la stessa struttura di `js/data.js`.

## Contenuti
1. **Preparazione**
   * **Materiale**: si seleziona il materiale necessario tra elementi corretti e distrattori, per esempio
     l'antisettico alcolico o la siringa con aria o con fisiologica.
   * **Scelta del catetere**: tipo (Foley a 2 vie, a 3 vie, Nelaton, Tiemann), calibro in Ch con il colore del
     raccordo, materiale e lunghezza. La scelta corretta dipende dallo scenario (allergia al lattice, durata,
     ipertrofia prostatica).
   * **Preparazione della persona**: sequenza delle azioni e posizione.
   * **Igiene e asepsi**: sequenza della tecnica asettica, diversa per uomo e donna.
2. **Anatomia**: sezione sagittale schematica con i punti di riferimento e le lunghezze. Per la donna c'è anche
   la vista esterna; per l'uomo si può cambiare l'angolo del pene e vedere come cambia la curva penoscrotale.
3. **Procedura**
   * **Orientamento**. Donna: divaricare le piccole labbra e trovare il meato. Se si sceglie l'orifizio vaginale
     il catetere è contaminato e va sostituito. Uomo: retrarre il prepuzio e regolare l'angolo del pene.
   * **Lubrificazione**. Nell'uomo si instilla il gel in uretra e si attende l'effetto anestetico.
   * **Avanzamento virtuale** con l'indicatore di resistenza (verde, giallo, rosso, con il picco). Le resistenze
     principali sono il meato, la curva penoscrotale (si riduce sollevando il pene a circa 90°), la curva bulbare
     (si riduce abbassando il pene), lo sfintere esterno (si rilassa con il respiro profondo) e la prostata
     (alta con l'ipertrofia e un catetere dritto, ridotta con il Tiemann). Se la forza supera la soglia per più
     di 0,25 s viene registrato un trauma.
   * Comparsa dell'urina, ulteriore avanzamento, gonfiaggio del palloncino (errore critico se avviene in
     uretra), trazione delicata, eventuale interruzione per chiamare un esperto.
   * **Completamento**: sacca a circuito chiuso, fissaggio, posizione della sacca, riposizionamento del
     prepuzio, documentazione.
4. **Valutazione**: punteggio su 100 diviso per aree, errori critici, osservazioni, storico delle prove (salvato
   nel browser) e stampa in PDF.

Nella home si può spuntare **Salta la preparazione**: si va direttamente alla procedura con il catetere corretto
per lo scenario e il punteggio della sola procedura è riportato su 100.

Ci sono due modalità: **Allenamento**, con verifiche immediate, suggerimenti e grafico del profilo delle
resistenze, ed **Esame**, senza aiuti.

## Cura, controlli e rimozione
La seconda parte del modulo segue il catetere dopo l'inserimento, in sette fasi: dopo l'inserimento, ogni giorno, i controlli, i problemi, a lungo e a casa, la rimozione, il dopo. 53 schede con figura e perché, 10 esercizi, 6 casi, 50 domande.
- `js/care-data.js`: schede e fonti; `js/care-practice.js`: esercizi, casi e quiz (la risposta giusta è scritta per prima, la pagina mescola); `js/care-figs.js`: figure SVG con parametri; `js/care.js`: interfaccia.
- Testi «italiano|inglese». Una figura è un comando: `bladder level=.8 eye=crust mark=eye`.
- `window.cateterismo.esegui('ph out;fig balloon v=5')` muove la pagina: lo usano la lezione completa (`apps/guide/lecture/catheter.js`) e il percorso guidato (`apps/guide/data/catheter.js`). Altri comandi: `card out:pull`, `ex order`, `case c1`, `quiz day`, `tab src`, `home`.
- Prova: `python3 build.py catheter`, server su `dist/`, poi `node apps/catheter/tests/care.mjs` (`LG=en`, `BASE=`, `SHOT=cartella`).
- Restano al protocollo del servizio: soglie del residuo, tempi dei controlli, chi può togliere il catetere.

## Comandi (fase 1: mouse)
* Trascinare sul disegno **verso l'alto** per spingere e **verso il basso** per ritrarre. Si possono usare anche
  la rotella e le frecce ↑ ↓ (o W/S).
* La spinta funziona come una molla tra mano e catetere: la punta avanza solo se la forza supera la resistenza
  locale. Quando si rilascia, la forza si scarica.

* **Zoom della vista 3D**: pulsanti + / − / ⟲ in basso a sinistra, oppure Ctrl + rotella (pizzico sul trackpad)
  sul punto da ingrandire; si sposta l'immagine trascinando con il tasto destro (in Anatomia anche con il sinistro).
  L'inquadratura iniziale è la più ampia: comprende il catetere fino al raccordo e le gocce di urina.

## Modello anatomico
* **Uomo**: sezione sagittale mediana in 3D di un corpo reale (BodyParts3D, CC BY-SA 2.1 Japan): cute, vescica,
  prostata, uretra, corpi cavernosi e spongioso, glande, retto, sacro, vertebre, anca, pavimento pelvico. Il catetere
  segue l'asse reale dell'uretra e l'angolo del pene deforma il modello. Senza WebGL si torna al disegno 2D.
* **Donna**: sezione sagittale mediana in 3D del Visible Human Female (HuBMAP Human Reference Atlas, CC BY 4.0):
  vescica, vagina, utero, retto, ovaio e tuba, uretere, sacro, coccige, vertebre lombari, anca, profilo del corpo.
  L'atlante non contiene l'uretra femminile: è aggiunta come tubo di 4 cm dal collo vescicale al meato. La vista
  esterna della vulva (orientamento) resta un disegno 2D.
* Le sequenze (preparazione, asepsi, chiusura) si compongono con un clic e si riordinano trascinando le righe,
  oppure con i pulsanti ▲ ▼ (anche da tastiera e touch). Nella procedura i pulsanti *Spingi* / *Ritira* affiancano il trascinamento.

## Fase 2: dispositivo aptico
Si seleziona *Haptic Touch* nella procedura e si avvia il bridge: vedere [haptic-bridge/README.md](haptic-bridge/README.md).

## Struttura
```
index.html, css/style.css
js/data.js      contenuti didattici, scenari, parametri di forza
js/data.en.js   contenuti didattici in inglese
js/i18n.js      scelta della lingua, traduzioni dell'interfaccia
js/sim.js       geometria del percorso uretrale e motore di resistenza (indipendente dall'input)
js/render.js    disegno schematico (sagittale, vulva, profilo resistenze)
js/render3d.js  vista 3D del bacino (sezione sagittale di un modello reale, three.js)
js/model.male.js  modello 3D derivato da BodyParts3D (CC BY-SA 2.1 JP, vedi ATTRIBUTION.md) – generato, non modificare
js/model.female.js  modello 3D derivato dal HuBMAP Human Reference Atlas (CC BY 4.0) – generato, non modificare
js/vendor/      three.js r160 (MIT)
tools/model/    genera i modelli 3D (npm install): node build-male.mjs <cartella STL di BodyParts3D>;
                node build-female.mjs <VH_F_United.glb dell'HRA, cartella VH_Female/v1.2>
tests/view3d.html, tests/shot.sh  pagina di prova e istantanee della sola vista 3D
js/haptics.js   dispositivi: MouseDevice (fase 1), WebSocketHapticDevice (fase 2)
js/app.js       flusso: preparazione, anatomia, procedura, valutazione
haptic-bridge/  bridge Python per 3D Systems Touch (OpenHaptics) e simulatore di stilo
tests/e2e.mjs   test end-to-end con Chrome headless (node tests/e2e.mjs [--en] [--haptic])
tools/build-single.py  pagina HTML unica (CSS e JS incorporati) per Open Nursing 3D
img/materiali/   foto (WebP, Wikimedia Commons) e illustrazioni (SVG) del materiale, con crediti.json
img/illustrazioni/  illustrazioni SVG delle fasi 2–4 (tipi di catetere, lunghezze, materiali, posizioni, disinfezione)
tools/draw-illustrations.py  disegna le illustrazioni di img/illustrazioni/
tools/build-photos.py  rigenera js/photos.js (immagini incorporate) da img/materiali/ e img/illustrazioni/
```

## Pubblicazione su Open Nursing 3D
```
cd ../.. && python3 build.py catheter   # dalla radice di open-anatomy-3d: usa tools/build-single.py
npx wrangler pages deploy dist --project-name open-nursing-3d --branch main --commit-dirty=true
```
`build.py` imposta l'inglese come lingua predefinita e aggiunge i meta per le anteprime nei social.

## Scelta tecnologica rispetto al piano iniziale
Il piano prevedeva Unity e C#. Per la fase 1 si è scelta un'applicazione web per tre motivi: si apre con un doppio
clic su qualsiasi PC dell'aula, si può pubblicare sul sito del corso e si può provare in automatico. L'architettura
del piano è mantenuta:
* il motore fisico è separato dall'interfaccia;
* `IHapticDevice` diventa `MouseDevice` / `WebSocketHapticDevice`;
* il ciclo aptico ad alta frequenza gira in un processo nativo, non nel ciclo di disegno.

Una futura versione Unity potrà riusare lo stesso modello (`js/sim.js`) e lo stesso protocollo del bridge.

## Avvertenze
Anatomia **schematica**. Forze e soglie sono in **N simulati** e vanno calibrate e validate con professionisti
esperti prima dell'uso didattico. Il simulatore non sostituisce l'esercitazione su manichino né la supervisione
in tirocinio. Le indicazioni cliniche (calibri, sequenze, materiali) vanno allineate ai protocolli della propria
sede.

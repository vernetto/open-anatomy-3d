# Siringa reale e braccio di silicone – progetto

Obiettivo: lo studente usa una **siringa vera** su un **braccio di silicone**. Un sensore di posizione dice al computer
**l'inclinazione della siringa** e **quanto è profonda nella pelle**, e il simulatore mostra a schermo, sull'anatomia 3D,
dove si trova la punta: che strati attraversa, quanto è vicina all'arteria o al nervo. La tutor vocale continua a guidare e a correggere.

*Documento di progetto del 19/12/2026. Prezzi e disponibilità vanno ricontrollati prima di ordinare.*

---

## 1. Che cosa va misurato

1. **Inclinazione e direzione della siringa**: l'angolo con la cute e l'orientamento lungo la vena.
2. **Profondità** della punta sotto la cute.
3. **Punto d'ingresso** sul braccio.
4. *(facoltativo)* **Che cosa tocca la punta nel braccio fisico**: vena, arteria, nervo.

Il simulatore oggi riceve dal mouse proprio queste cose (`sim.setAngle`, `sim.setAz`, `sim.advance` e il clic sul punto
d'ingresso): il sensore deve solo **prendere il posto del mouse**. Tutto il resto (strati attraversati, distanze dai pericoli,
tutor, valutazione) resta com'è.

---

## 2. Inclinazione: sensore di movimento (IMU) sulla siringa

- **Componente:** BNO085, una schedina di circa 2 cm che fa la fusione dei sensori da sola e restituisce l'orientamento già filtrato
  (quaternione).
- Va letto in modalità **game rotation vector**, cioè **senza magnetometro**: vicino ad aghi e tavoli di metallo la bussola sbaglia.
- **Precisione** sull'inclinazione: circa 1–2°, più che sufficiente per distinguere 15–30° (prelievo) da 30–45° (emogasanalisi) e da 90° (intramuscolo).
- Il braccio deve stare **fermo su una base**. Calibrazione con due gesti:
  - siringa appoggiata piatta sulla cute = **0°**;
  - siringa allineata lungo il braccio = **direzione 0°**.
- In alternativa, una seconda IMU sulla base del braccio permette di muovere il braccio: si misura l'orientamento relativo.

---

## 3. Profondità: due strade

### A. Ago finto retrattile (consigliato per gli studenti)

- Un ago **smussato** scorre dentro il corpo della siringa, come un pugnale da teatro, e una molla lo spinge fuori.
  Premuto sulla cute **rientra**.
- Un piccolo **magnete** sull'ago e un **sensore Hall lineare** (TMAG5273) nel corpo della siringa misurano di quanti millimetri è rientrato:
  quella è la profondità.
- **Pro:**
  - niente punture accidentali in aula e niente taglienti da smaltire;
  - il silicone non si rovina;
  - precisione di circa 0,5 mm.
- **Contro:** manca il «pop» dell'ingresso in vena e la resistenza reale del tessuto.
- Il meccanismo (corpo, guida dell'ago, sede del magnete e della molla) si progetta e si stampa in 3D.

### B. Ago vero nel silicone

- Un **sensore di distanza laser** (time of flight, VL6180X) montato sulla siringa e puntato verso la cute misura la distanza fra
  cono e pelle. La profondità è la lunghezza dell'ago meno quella distanza, corretta per l'angolo.
- **Pro:** la sensazione è realistica.
- **Contro:**
  - precisione di 1–2 mm;
  - sotto i 5 mm circa il sensore non misura: va montato un poco arretrato;
  - il silicone chiaro o lucido può disturbare la misura, quindi va provato sul braccio scelto;
  - servono taglienti veri in aula.

---

## 4. Punto d'ingresso

- **Fase 1, semplice.** Sul braccio di silicone ci sono 3–4 **punti segnati** (fossa antecubitale, polso…) e lo studente sceglie
  il punto sullo schermo. Il simulatore mette l'anatomia 3D sotto quel punto.
- **Fase 2, webcam con marcatori ArUco.** Una webcam sopra il braccio e due marcatori stampati, uno sulla siringa e uno sulla base.
  OpenCV.js nel browser ricava posizione e orientamento della siringa, quindi il punto d'ingresso esatto, con un errore di qualche millimetro.
  - Calibrazione: si toccano 3–4 punti di riferimento del braccio fisico che corrispondono a punti del modello 3D.
  - Limite: la mano dello studente può coprire il marcatore. Conviene tenere comunque l'IMU per l'angolo e usare la camera solo per la posizione.
- **Da evitare:** i tracker elettromagnetici professionali (NDI Aurora, Polhemus) sono precisissimi ma costano migliaia di euro e non servono.

---

## 5. Il braccio di silicone

- **Comprato:** braccio da prelievo commerciale, da poche decine di euro (kit economici in PVC e lattice) a molte centinaia
  (silicone tipo 3B SKINlike).
- **Costruito:** colato a strati in uno stampo stampato in 3D:
  - cute in Ecoflex 00-30;
  - sottocute in un silicone più morbido (Ecoflex 00-10 o 00-30 con additivo ammorbidente);
  - vene fatte con tubicini di silicone pieni di **sangue finto**, collegati a una sacca in leggera pressione, così il reflusso è vero.
- **Il trucco migliore è il sangue finto conduttivo** (acqua salata colorata). L'ago vero fa da elettrodo:
  - quando la punta entra nella vena il circuito si chiude e il computer lo sa con certezza;
  - un filo conduttivo al posto del nervo mediano e un tubo separato per l'arteria danno la scossa e il rosso vivo da veri, non calcolati.
  - Vale per la strada B; con l'ago finto il contatto non c'è.
- Il braccio fisico e il modello 3D vanno **allineati**: almeno nella zona della procedura, i vasi del silicone devono stare dove
  il simulatore li disegna. Si ottiene stampando lo stampo partendo dal modello 3D del simulatore.

---

## 6. Collegamento al computer e software

- **Microcontrollore:** un RP2040 (QT Py RP2040 o Raspberry Pi Pico) sulla base del braccio, collegato alla siringa con un
  cavetto sottile. Il cavo è meglio del Bluetooth: niente batteria sulla siringa e niente ritardi.
- **Protocollo:** 50 righe al secondo, una per lettura, in JSON:
  `{"q":[w,x,y,z],"depth":12.4,"contact":"vein"}`.
- **Browser:** la pagina legge la porta con la **Web Serial API** (Chrome ed Edge). Niente da installare: il simulatore resta un file HTML.
- **Nel codice del simulatore:**
  - `js/input-serial.js`, un adattatore d'ingresso: con il sensore collegato richiama `sim.setAngle`, `sim.setAz` e la
    profondità (`sim.advance` fino al valore misurato) al posto del mouse;
  - una **schermata di calibrazione** (zero dell'angolo, direzione del braccio, punto d'ingresso);
  - un **simulatore del sensore** (dati finti dal mouse o da un file registrato), per sviluppare e testare prima che arrivino i componenti;
  - in modalità siringa reale i pulsanti ▲/▼ si nascondono: comanda la mano.
- **Firmware:** Arduino (librerie Adafruit BNO08x, Adafruit VL6180X, SparkFun TMAG5273) oppure CircuitPython.

---

## 6 bis. Stato del software (20/12/2026)

Già fatto e provato con il sensore simulato (`tests/t20.mjs`):
- `js/device.js`: lettura Web Serial delle righe JSON, calcolo di angolo con la cute e direzione dal quaternione,
  calibrazione in due pose (salvata nel browser), **sensore simulato** con tre cursori che produce le stesse righe del dispositivo vero.
- Nella procedura con l'ago, pannello **«Siringa reale con sensori»**: collega (USB) o sensore simulato, calibra, valori in diretta.
  Con la siringa calibrata angolo e direzione seguono la siringa finché l'ago è fuori dalla cute, la profondità segue il sensore,
  i pulsanti ▲/▼ spariscono; tornando a profondità 0 l'ago risulta estratto. Il punto d'ingresso si sceglie con un clic (fase 1).
  I contatti del braccio (vena, arteria, nervo) producono i messaggi e le correzioni della tutor.
- `firmware/siringa/siringa.ino`: firmware Arduino per QT Py RP2040 o Pico con BNO085 + TMAG5273 (o VL6180X) e contatti;
  **non ancora compilato né provato sull'hardware**. La tabella campo → millimetri dell'ago retrattile va misurata (comando `r`).

## 7. Percorso consigliato

1. **Prototipo (1–2 settimane, circa 50–60 €).**
   - Siringa con ago finto retrattile, BNO085, sensore Hall e microcontrollore RP2040.
   - In Open Anatomy: pagina di calibrazione e modalità «siringa reale».
   - Punti d'ingresso fissi.
2. **Braccio colato** con vene di sangue finto e contatti elettrici, oppure un braccio commerciale modificato.
3. **Webcam con ArUco** per il punto d'ingresso libero.

---

## 8. Lista dei componenti

### Prototipo (fase 1)

| Componente | A che cosa serve | Prezzo indicativo | Link |
|---|---|---|---|
| **Adafruit BNO085** (IMU con fusione a bordo, STEMMA QT) | Inclinazione e direzione della siringa | circa 30 $ | [Adafruit 4754](https://www.adafruit.com/products/4754) · [Pimoroni (spedisce in UE)](https://shop.pimoroni.com/products/adafruit-9-dof-orientation-imu-fusion-breakout-bno085-bno080-stemma-qt-qwiic) · [guida](https://learn.adafruit.com/adafruit-9-dof-orientation-imu-fusion-breakout-bno085) |
| **SparkFun TMAG5273 Mini** (Hall lineare 3D, Qwiic) | Profondità con l'ago retrattile (magnete sull'ago) | circa 7–8 $ | [SparkFun SEN-23881](https://sparkfun.com/products/23881) · [versione grande SEN-23880](https://sparkfun.com/products/23880) · [libreria Arduino](https://github.com/sparkfun/SparkFun_TMAG5273_Arduino_Library) |
| **Adafruit VL6180X** (distanza a tempo di volo, 5–100 mm) | Profondità con l'ago vero (strada B) | circa 14 $ | [Adafruit 3316](https://www.adafruit.com/products/3316) · [Pimoroni](https://shop.pimoroni.com/products/adafruit-vl6180x-time-of-flight-distance-ranging-sensor-vl6180-stemma-qt) · [guida](https://learn.adafruit.com/adafruit-vl6180x-time-of-flight-micro-lidar-distance-sensor-breakout) |
| **Adafruit QT Py RP2040** (22 × 18 mm, USB-C, connettore STEMMA QT) | Microcontrollore: legge i sensori e li manda al PC | circa 10 $ | [Pimoroni](https://shop.pimoroni.com/products/adafruit-qt-py-rp2040) · [guida](https://learn.adafruit.com/adafruit-qt-py-2040) |
| *in alternativa:* **Raspberry Pi Pico** | Microcontrollore (serve qualche saldatura) | circa 5 $ | [raspberrypi.com](https://raspberrypi.com/products/raspberry-pi-pico) · [Pico 2](https://raspberrypi.com/products/raspberry-pi-pico-2/) |
| Cavetti **STEMMA QT / Qwiic** (JST SH 4 poli), 2–3 da 10–20 cm | Collegano i sensori senza saldare (il connettore è lo stesso per Adafruit e SparkFun) | pochi € | dallo stesso negozio dei sensori |
| **Magnete al neodimio** piccolo (per esempio cilindro 2 × 2 mm o 3 × 2 mm) | Sull'ago retrattile, letto dal sensore Hall | pochi € | qualsiasi rivenditore di magneti |
| **Molla** di compressione piccola e **tubetto/ago smussato** | Meccanismo dell'ago retrattile | pochi € | ferramenta o modellismo |
| **Siringa** da 5–10 ml e parti **stampate in 3D** | Corpo della siringa con la sede dei sensori | — | stampa in 3D (PLA o PETG) |
| **Cavo USB-C** dati | Collegamento al PC | — | — |

**Totale prototipo:** circa 50–60 €, con l'IMU come voce principale.

### Braccio di silicone (fase 2)

| Componente | A che cosa serve | Link |
|---|---|---|
| **Smooth-On Ecoflex 00-30** (silicone platinico morbidissimo, adatto alla pelle) | Cute del braccio colato | [Smooth-On](https://smooth-on.com/products/ecoflex-00-30) · [linea Ecoflex](https://www.smooth-on.com/product-line/ecoflex/) · [scheda tecnica](https://www.smooth-on.com/tb/files/ECOFLEX_SERIES_TB.pdf) |
| Tubicini di silicone (diametro interno 2–4 mm) | Vene e arteria | negozi di acquariologia o laboratorio |
| Sale da cucina, colorante alimentare rosso e blu | Sangue finto conduttivo | — |
| Filo d'acciaio sottile o filo conduttivo | «Nervo» con contatto elettrico | — |
| *in alternativa:* braccio commerciale, per esempio **3B Scientific I.V. Injection Arm** (silicone SKINlike) | Braccio pronto, da modificare | [3B Scientific](https://3bscientific.com/iv-injection-arm-p501-1021418-p501-3b-scientific-p50,p_34_30103.html) · [Fisher Scientific](https://www.fishersci.com/shop/products/3b-scientific-i-v-injection-arm/S96636) |
| *in alternativa, economico:* kit da prelievo VEVOR (PVC e lattice, con sangue finto) | Primi test | [esempio di inserzione](https://www.bestbuy.com/product/vevor-phlebotomy-practice-kit-iv-venipuncture-intravenous-training-kit-high-simulation-iv-practice-arm-kit-with-carrying-bag-multicolor/JJGHK4GC2Z/sku/12501350) |

### Webcam e marcatori (fase 3)

| Componente | A che cosa serve | Link |
|---|---|---|
| Webcam USB 1080p con messa a fuoco fissa o bloccabile | Ripresa del braccio dall'alto | qualsiasi |
| Marcatori **ArUco** stampati (piccoli, 15–20 mm, su cartoncino rigido) | Posizione della siringa e della base | [tutorial OpenCV ArUco](https://docs.opencv.org/4.x/d5/dae/tutorial_aruco_detection.html) |
| Braccetto o supporto per la webcam | Ripresa stabile | — |

### Riferimenti software

- [Web Serial API (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/Web_Serial_API) · [guida di Chrome](https://developer.chrome.com/docs/capabilities/serial)
- [Libreria Adafruit BNO08x e guida](https://learn.adafruit.com/adafruit-9-dof-orientation-imu-fusion-breakout-bno085)
- [Libreria SparkFun TMAG5273](https://github.com/sparkfun/SparkFun_TMAG5273_Arduino_Library)
- [OpenCV: rilevamento ArUco](https://docs.opencv.org/4.x/d5/dae/tutorial_aruco_detection.html)

---

## 9. Note pratiche

- **Sicurezza:** con l'ago vero servono contenitore per taglienti e regole d'aula. L'ago retrattile elimina il problema.
- **Lattice:** alcuni bracci commerciali hanno vene in lattice; attenzione alle allergie.
- **Rumore delle letture:** un filtro leggero (media mobile sulla profondità, l'IMU è già filtrata) evita che la punta «tremi» a schermo.
- **Latenza:** a 50 Hz via USB il ritardo è di pochi millisecondi, non percepibile.
- **Igiene:** il silicone si pulisce con acqua e sapone; niente alcol aggressivo sui siliconi morbidi.

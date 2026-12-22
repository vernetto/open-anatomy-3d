# Spalla e anca 3D

Modulo sullo schema del Ginocchio 3D: modello 3D al centro, pannello Comandi a sinistra (Lezioni, Movimento,
Lesioni, Protesi, Test clinici, Assistenza, Strutture, Quiz), Misure a destra, viste e comandi scritti in alto.

## File
- `index.html`: motore (three.js da CDN) e interfaccia. Le lesioni in 3D sono in `INJ3D`, gli impianti in `buildImpl()`,
  i tessuti molli (cuffia, cercine, capsula, legamenti, vasi, nervi, muscoli) in `buildSoft()`: tubi e capsule
  ricalcolati a ogni fotogramma tra punti ancorati alle ossa.
- `content.js`: tutti i testi in coppie [italiano, inglese]: STRUCT, LESSONS, INJURIES, IMPLANTS, TESTS, DAILY, NURSING, CASES, QUIZ.
  Le stringhe `do` delle lezioni sono comandi per `esegui()` (vedi l'intestazione del file).
- `bones.bin` + `bones.json`: 33 ossa dello Scheletro (BodyParts3D / Z-Anatomy) semplificate e quantizzate, con i punti
  di repere (centri delle teste ricalcolati con una sfera ai minimi quadrati, glenoide, acromion, trocanteri, asse del collo...).
  Si rigenerano con `node apps/shoulder-hip/model/build_bones.mjs` (librerie in `apps/procedures/tools/model`, `npm ci` lì).

## Prova
`PAGE=apps/shoulder-hip/index.html node apps/procedures/tests/run.mjs apps/shoulder-hip/tests/t2.mjs` (t1 è più lungo).
Dalla console: `spallaAnca.esegui('j hip;inj garden4;only ossa,vasi;view back .32')`, `spallaAnca.parla('protesi totale')`,
`spallaAnca.lezione('h7')`, `spallaAnca.elenco()`. `?j=hip` apre sull'anca.

## Limiti
Solo lato destro. Cinematica semplificata: ritmo scapolo-omerale lineare 2:1 dopo i primi 30°, rotazioni attorno ai
centri delle teste. Tessuti molli ricostruiti sui punti di repere, non segmentati. Il rischio di lussazione della protesi
è un indice didattico (flessione, adduzione, rotazione), non un modello biomeccanico. Materiale di studio: non sostituisce
le indicazioni dell'équipe né le linee guida.

## Licenza del modello
Ossa da BodyParts3D, © The Database Center for Life Science, CC BY-SA 2.1 Japan (tramite lo Scheletro 3D, Z-Anatomy CC BY-SA 4.0):
selezione, semplificazione e quantizzazione. Codice e testi: CC0.

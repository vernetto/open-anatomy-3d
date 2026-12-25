# Sondino nasogastrico

Procedura illustrata, esercitazioni e simulatore, in italiano e inglese. Pubblicato in `/nasogastric/`.

- `js/core.js` lingua, progressi (`ng-prog` in localStorage), voce del browser.
- `js/anat.js` sezione della testa, torace di fronte, radiografia, profilo del paziente. Coordinate in mm del modello 3D:
  un solo percorso della sonda per disegni e 3D. `warp` = flessione del capo, `lar` = laringe che sale nella deglutizione.
- `js/illus.js` stanza, viso, sondini, pH, siringa. `js/learn.js` i 24 passi. `js/data.js` pazienti, materiale, esercizi, quiz
  (la risposta giusta è sempre la prima: si mescola a video).
- `js/sim.js` fisica dell'inserimento, senza grafica. `js/run.js` il simulatore a tappe. `js/ex.js` gli esercizi. `js/view3d.js` il 3D.
- Motore 3D, testa e foto sono in `../procedures/`: `tools/build-single.py` li incorpora nella pagina unica.

Prove: `node apps/nasogastric/tests/sim.mjs` e, con un server sulla radice del repo alla porta 8814,
`node apps/nasogastric/tests/e2e.mjs [passi esercizi sim telefono]` (`LANG_=en`, `SHOT=cartella`, `BASE=indirizzo`).

Crediti: anatomia e contorni da Z-Anatomy (CC BY-SA 4.0), da BodyParts3D © DBCLS (CC BY-SA 2.1 JP). Disegni CC BY-SA 4.0.
Foto da Wikimedia Commons: autori e licenze in `../procedures/ATTRIBUTION.md`. three.js MIT.

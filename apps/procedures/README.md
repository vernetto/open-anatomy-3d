# Accessi e procedure / Access & procedures

**L'anatomia vista dalle mani dell'infermiere.** Simulatore bilingue (italiano / English) di quattro procedure
infermieristiche su anatomia 3D reale e corpo trasparente: muovi l'ago o la sonda e vedi, strato per strato,
che cosa attraversi. Se sbagli punto o angolo colpisci l'arteria o il nervo.

| Procedura | Che cosa si impara |
|---|---|
| Prelievo venoso | vene della fossa antecubitale, laccio (≤ 1 min), ancoraggio della vena, angolo 15–30°, reflusso, ordine delle provette, vena trapassata, arteria brachiale e nervo mediano |
| Emogasanalisi radiale | test di Allen, estensione del polso, palpazione del polso, 30–45°, riempimento pulsatile, campione venoso, compressione, bolle |
| Intramuscolare ventrogluteale | reperi ossei (spina iliaca anteriore superiore, tubercolo della cresta, gran trocantere) e mano a «V», corporatura e lunghezza dell'ago, 90°, tecnica a Z, sottocute vs muscolo, osso |
| Sondino naso-gastrico | misura NEX, direzione lungo il pavimento nasale, turbinati ed epistassi, flessione del capo e deglutizione, via aerea (tosse, SpO₂), verifica col pH (non con il soffio né con l'acqua), fissaggio |

Flusso per ogni procedura: **Preparazione** (materiale con foto, sequenza, compito specifico) → **Anatomia** (esploratore 3D con strati,
strutture chiave, schemi e foto) → **Procedura** (3D, con la striscia «che cosa attraversi») → **Valutazione** (punteggio, errori critici,
punti chiave, stampa). Modalità allenamento (linea di mira e anteprima degli strati) o esame.

**Spiegazioni e tutor vocale.** Ogni oggetto del materiale ha una scheda «che cos'è e a che cosa serve» (tasto *i*) e, dopo la
verifica, il motivo per cui serve o non serve in quella procedura; ogni passaggio della sequenza ha il suo «perché».
Giulia, la tutor, parla con la voce del browser (Web Speech API, nessun audio registrato) e scrive in un fumetto quello che dice:
presenta il caso, legge le istruzioni di ogni fase, spiega le strutture anatomiche cliccate, corregge gli errori mentre accadono
(nervo, arteria, vena trapassata, laccio troppo lungo, trachea…) e, in allenamento, dopo 16 s di inattività suggerisce la mossa
successiva. In esame tace sugli errori e non dà suggerimenti. Voce e velocità si scelgono dal fumetto; si può silenziare (restano i sottotitoli).

## Uso
Aprire `index.html` in un browser recente (WebGL). Nessun server necessario. `?lang=it|en` forza la lingua.
Per i test: `?proc=venipuncture|abg|imvg|ngt&step=1..4&skip=1`.

## Struttura
- `js/data.js` testi, scenari, materiale, sequenze, parametri; `js/explain.js` spiegazioni del materiale e dei passaggi; `js/tutor.js` tutor vocale; `js/i18n.js` lingua; `js/illus.js` schemi SVG; `js/photos.js` foto (generato)
- `js/engine3d.js` scena three.js, cute ricostruita, analisi della traiettoria dell'ago (intersezioni raggio/triangolo, distanza dai nervi)
- `js/procs.js` simulazioni (ago, sondino), `js/app.js` flusso e valutazione
- `js/model.{arm,wrist,hip,head}.js` modelli regionali (generati)
- `tools/model/build-models.mjs` ritaglio e semplificazione dai GLB di Z-Anatomy: `node build-models.mjs <cartella corpo-umano-3d> [regioni]`
- `tools/build-photos.py` foto → `js/photos.js`; `tools/build-single.py <file>` pagina unica (CSS e JS incorporati)
- `tests/run.mjs <script>` banco di prova con Chrome headless (CDP); `tests/t*.mjs` percorsi delle procedure

## Pubblicazione
Fa parte di [Open Anatomy 3D](../../README.md): dalla radice del repo `python3 build.py procedures` crea
`dist/procedures/index.html` (pagina unica con `tools/build-single.py`), poi deploy come nel README principale.

## Avvertenza
Strumento didattico: anatomia reale, ma cute e sottocute ricostruiti e forze e tempi semplificati. Non sostituisce
l'esercitazione su manichino né la supervisione in tirocinio; seguire i protocolli della propria sede.

## Licenze
Modelli anatomici derivati: CC BY-SA 4.0. Foto e librerie: vedi [ATTRIBUTION.md](ATTRIBUTION.md).

## Sviluppi
- [Siringa reale e braccio di silicone](docs/siringa-reale.md): progetto e lista dei componenti per guidare il simulatore con una siringa vera dotata di sensori.
- Software già pronto: `js/device.js` (Web Serial, calibrazione in due pose, sensore simulato), pannello «Siringa reale con sensori» nella procedura, firmware in `firmware/siringa/siringa.ino` (non ancora provato sull'hardware), test `tests/t20.mjs`.

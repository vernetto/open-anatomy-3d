# Bridge aptico (fase 2)

Collega un **3D Systems Touch** (ex Geomagic Touch / Phantom Omni) al simulatore nel browser.

```
Touch ──USB/FireWire──▶ driver OpenHaptics ──▶ bridge.py (servo loop 1 kHz) ◀──WebSocket──▶ browser (index.html)
```

* Il **browser** resta il "cervello": anatomia, resistenze, errori, valutazione. A ogni frame invia al bridge
  `{type:"render", tip, R, k, maxForce, locked}`.
* Il **bridge** legge lo stilo a 1 kHz e proietta la posizione sull'asse di inserzione. Calcola la forza in locale
  con lo stesso modello del browser (molla mano-catetere, limitata alla resistenza R mentre il catetere scorre)
  e la applica al dispositivo. Al browser rimanda `{type:"state", hand, force, button}` a circa 100 Hz.
  Il calcolo locale serve perché una forza aggiornata solo a 60 Hz renderebbe il dispositivo instabile.

## Presa del catetere (pulsante dello stilo)
La corsa utile del Touch è di circa 16 cm, meno dell'uretra maschile (20 cm più la vescica).
* **pulsante 1 premuto**: la mano afferra il catetere e spingere lo stilo lo fa avanzare (1 cm = 10 mm);
* **pulsante rilasciato**: si riposiziona lo stilo senza muovere il catetere.

È lo stesso gesto della manovra reale, in cui si avanza di pochi centimetri alla volta riafferrando il catetere.

## Sicurezza
* Le forze sono scalate: `--force-scale 0.5` vuol dire 0,5 N erogati per ogni N simulato.
* Il limite assoluto è `--force-limit 2.0` N. Il Touch ha un picco nominale di circa 3,3 N e una forza continua di circa 0,9 N.
* All'avvio la forza sale gradualmente (rampa di 1 s).
* Watchdog: se il browser non aggiorna per 200 ms la forza va a zero. Va a zero anche alla chiusura.
* La prima prova va fatta con `--force-limit 1.0`, tenendo lo stilo in mano.

## Installazione (Windows 10/11)
1. Installare il driver del Touch e l'**OpenHaptics Developer Edition** (3D Systems) e verificare il dispositivo con *Touch Diagnostic*.
2. Installare Python 3.10 o superiore, poi:
   ```
   pip install websockets pyOpenHaptics
   ```
3. Avviare il bridge: `python haptic-bridge\bridge.py`
4. Nel simulatore, nella fase Procedura, scegliere **Haptic Touch (fase 2)** (indirizzo `ws://localhost:8765`).

Per provare il protocollo senza dispositivo: `python haptic-bridge\bridge.py --simulate`. Uno stilo simulato
afferra il catetere, spinge di 4 cm, rilascia e ripete.

## Stato
* Protocollo e modalità `--simulate` provati con il simulatore nel browser.
* Il backend `OpenHapticsDevice` è scritto sulla API di `pyOpenHaptics` ma **non è ancora stato provato con un
  dispositivo reale**. Prima dell'uso vanno verificati il sistema di riferimento (asse `AXIS`), il segno della
  forza e il pulsante.
* Alternativa per un prodotto finale: bridge in C++ con CHAI3D o HDAPI nativo e lo stesso protocollo JSON.

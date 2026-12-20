# Scheletro umano 3D: manuale d'uso

Scheletro umano interattivo per lo studio dell'anatomia: modello 3D realistico, nomi di ossa e parti, articolazioni mobili, cranio apribile, lezioni parlate, quiz. Ha anche una console di script per le presentazioni automatiche e un telecomando da terminale.

---

## 1. Contenuto del pacchetto

| File / cartella | A cosa serve |
|---|---|
| `index.html` | L'applicazione (una sola pagina). |
| `skeleton.glb` | Il modello 3D (circa 5 MB). Deve stare accanto a `index.html`. |
| `rig.json`, `feats.json` | Nomi, articolazioni, punti di repere e parti delle ossa. |
| `lezioni/<nome>/lezione.json` | Testo, capitoli e animazioni delle sei lezioni lunghe. |
| `esempi/*.txt` | Script di esempio per la console. |
| `server.py` | Server del sito e del telecomando (Python 3, nessuna libreria esterna). |
| `scheletro.py` | Telecomando da terminale. |
| `LEGGIMI.txt`, `ATTRIBUTION-modello.md`, `LICENSE-Z-Anatomy.txt` | Note e licenze del modello. |

**Pubblicazione.** Va caricata tutta la cartella, con la stessa struttura. La pagina deve essere aperta tramite un server web (`https://…` oppure `http://localhost…`). Aperta come file locale (`file://…`), il modello non si carica.

Per provarla sul computer:

```bash
cd scheletro-3d
python3 server.py --porta 8080      # poi apri http://localhost:8080
```

---

## 2. L'interfaccia

- **Barra in alto**:
  - ricerca di un osso;
  - *Ruota vista* / *Piega articolazioni* (tasto **B**);
  - *Nomi* (tasto **N**);
  - *Script*, che apre la console;
  - viste *Davanti*, *Dietro*, *Lato*;
  - *Ripristina*.
- **Pannello a sinistra**, con quattro schede:
  - *Articolazioni*: cursori per ogni movimento e pose pronte;
  - *Cranio*: apertura della calotta, sezione sagittale, punti di repere interni, apertura della bocca;
  - *Vista*: viste rapide, regioni da mostrare o nascondere, trasparenza;
  - *Lezioni*: elenco delle lezioni.
- **Scheda dell'osso** (a destra, quando selezioni un osso): nome italiano e latino, tipo di osso, ossa con cui si articola, descrizione, parti con nome. Pulsanti *Esplora le parti*, *Centra*, *Isola*, *Nascondi*.
- **Barra dei comandi**: comandi scritti in italiano. Il pulsante del microfono li accetta a voce, **?** apre la guida completa e l'indice dei termini. Mentre scrivi compaiono i suggerimenti (autocompletamento).

### Mouse e tastiera

| Azione | Effetto |
|---|---|
| Trascina | Ruota la vista. In modalità *Piega articolazioni* muove l'articolazione dell'osso trascinato. |
| Rotellina / pizzico | Zoom verso il puntatore. |
| **Shift** + rotellina | Zoom **rapido**. |
| **Ctrl** + rotellina | Zoom **lento** e preciso. |
| Tasti **+** e **−** | Zoom avanti/indietro (con **Alt**: passi piccoli). |
| Tasto destro o due dita | Sposta la vista. |
| Doppio clic su un osso | Lo centra. |
| **R** | Vista iniziale. |
| **/** | Va alla barra dei comandi. |
| **N** / **B** | Nomi / modalità piega. |
| **Esc** | Chiude esplorazione, quiz, lezione o script in corso. |

---

## 3. I comandi

Si scrivono (o si dicono) in italiano naturale. Più comandi si concatenano con «e», «poi» o la virgola: *«fletti il gomito e il ginocchio sinistro, poi gira la testa»*. I nomi possono essere italiani, latini o inglesi. Gli errori di battitura vengono corretti con «Forse intendevi…».

### Vista e zoom
| Comando | Effetto |
|---|---|
| `inquadra il cranio` | Inquadra una regione: cranio, colonna, torace, bacino, mano, piede, ginocchio, gomito, spalla (con destra/sinistra). |
| `guarda da dietro`, `guarda di lato` | Viste standard. |
| `zoom avanti`, `zoom indietro` | Avvicina / allontana. |
| `zoom avanti 3x`, `zoom indietro del 50%`, `zoom avanti un po'`, `zoom avanti molto` | Zoom di una quantità precisa. |
| `zoom avanti 2x in 4 secondi` | Zoom lento, utile nelle presentazioni. |
| `distanza 0.8 metri`, `distanza 80 cm` | Porta la telecamera a una distanza precisa dal punto inquadrato. |
| `ruota la vista a sinistra di 90 gradi` | Gira attorno al modello. |
| `vista iniziale` | Inquadratura di partenza. |

### Ossa, parti e articolazioni
| Comando | Effetto |
|---|---|
| `inquadra il femore sinistro`, `dov'è lo sfenoide?` | Trova, seleziona e mostra la scheda. |
| `inquadra la linea aspra`, `inquadra la sella turcica` | Va su una parte (creste, processi, fosse, forami, punti di repere). |
| `esplora il bacino` / `esci` | Mostra tutte le parti con nome di un osso o di un gruppo. |
| `inquadra l'articolazione acromio-claveare` | Articolazioni con nome. Per anca, ginocchio, gomito, spalla, polso e caviglia serve la parola «articolazione». |
| `che tipo di articolazione è il gomito` | Descrizione, movimenti, nota clinica. |

### Cranio
`apri il cranio` / `chiudi il cranio`, `sezione sagittale` / `togli la sezione`, `apri la bocca`.

### Movimenti e pose
| Comando | Effetto |
|---|---|
| `fletti il gomito destro`, `estendi il ginocchio` | Senza lato si muove il destro; «le braccia», «le gambe», «entrambi» muovono tutti e due. |
| `fletti il gomito di 30 gradi` / `a 30 gradi` | «di» aggiunge, «a» porta a quel valore; anche «completamente», «un po'». |
| `alza le braccia`, `ruota internamente il braccio` | Braccio, spalla («alza la spalla»), avambraccio («prona», «supina»). |
| `chiudi la mano`, `opponi il pollice`, `fletti l'indice` | Mano e dita. |
| `punta i piedi`, `flessione dorsale`, `inverti il piede` | Caviglia e piede. |
| `piega il busto in avanti`, `gira la testa a sinistra di 45 gradi` | Tronco e testa. |
| `siediti`, `accovacciati`, `saluta`, `fai un passo`, `posizione anatomica` | Pose. |

### Colori, nomi, visibilità
`colora di rosa l'osso sfenoide`, `colora di blu le vertebre lombari`, `togli tutti i colori`, `mostra i nomi` / `nascondi i nomi`, `nascondi le costole`, `mostra tutto`, `rendi trasparente`.

**Isolare più ossa**: `isola C1 e C2`, `mostra solo l'atlante e l'epistrofeo`, `nascondi tutto tranne il femore destro e la tibia destra`. Le vertebre si chiamano anche per sigla (`C7`, `inquadra T12`, `L5`). Con **Ctrl o Shift + clic** si selezionano più ossa; poi *Isola* nella scheda o il comando `isola`. Un nome da solo (`colonna vertebrale`, `vertebre cervicali`) inquadra la struttura.

### Domande di studio
`quante ossa ha la mano?`, `quali ossa formano il carpo?`, `con quali ossa si articola lo sfenoide?`, `che tipo di osso è la rotula?`

### Quiz
`quiz`, `interrogami sulle ossa della mano`, `quiz sulle parti del femore` (si clicca dove si trova la parte), `esci dal quiz`. Durante il quiz i nomi sono nascosti. Si risponde cliccando, scrivendo o a voce.

### Annulla e ripristino
`annulla` (anche più volte), `annulla tutto`, `ripristina tutto`.

---

## 4. Le lezioni parlate

`parlami del cranio`, oppure un pulsante nella scheda *Lezioni*. Lo scheletro spiega a voce, con sottotitoli. La vista segue l'argomento e le articolazioni si muovono.

**Lezioni lunghe** (circa un'ora ciascuna, livello corso di laurea in infermieristica, con parte clinica e assistenziale, casi clinici e domande finali):

- cranio
- ginocchio
- spalla
- colonna vertebrale
- bacino e anca
- piede e caviglia

**Lezioni brevi automatiche** per qualsiasi altro osso o articolazione: `parlami del femore`, `parlami dell'articolazione temporo-mandibolare`.

### Il pannello della lezione

- **Si sposta** trascinando la barra del titolo e **si ridimensiona** dall'angolo in basso a destra. La posizione viene ricordata.
- **▁** lo riduce a una riga (solo i comandi). **⤢**, o doppio clic sulla barra, lo rimette al posto iniziale.
- **Pallini**: un pallino per capitolo. Cliccandolo si salta a quel capitolo.
- **Indietro / Pausa / Avanti** si muovono di un passo. In alternativa si scrive o si dice «avanti», «indietro», «ripeti», «pausa», «riprendi», «basta». La barra spaziatrice mette in pausa, Esc chiude.
- **Voce, Tono, Velocità**:
  - le voci sono quelle italiane del browser; le migliori di solito sono quelle di Edge («Microsoft … Online») e di Chrome («Google italiano»);
  - il tono può essere brillante, calmo o profondo;
  - se nel browser non ci sono voci italiane, la lezione procede con i soli sottotitoli.

---

## 5. Gli script (presentazioni automatiche)

Il pulsante **Script** apre la console: una finestra spostabile e ridimensionabile con un editor di testo.

**Ogni riga dello script è un comando dell'app, eseguito direttamente**: le stesse frasi che scriveresti nella barra dei comandi (`inquadra il cranio`, `apri il cranio`, `zoom avanti 2x in 3 secondi`…). A queste si aggiungono alcune istruzioni che esistono solo negli script, per pause, voce e sottotitoli.

### Istruzioni proprie degli script

| Istruzione | Effetto |
|---|---|
| `# testo` o `// testo` | Commento: la riga viene saltata. |
| `attendi 2` (anche `aspetta`, `pausa`, `attendi 500 ms`) | Aspetta 2 secondi. |
| `attendi` | Aspetta che tu prema **spazio**, **→**, **PagGiù** o il pulsante **▶**: ideale per presentare. |
| `di: testo` (anche `leggi:`, `narra:`) | Legge il testo a voce, lo mostra come sottotitolo e aspetta che finisca. |
| `scrivi: testo` (anche `sottotitolo:`, `titolo:`) | Mostra un sottotitolo senza voce; resta finché non ne arriva un altro. |
| `togli sottotitolo` | Toglie il sottotitolo. |
| `ritmo 1.5` | Pausa automatica dopo ogni comando, in secondi (predefinita 1.2; `ritmo 0` = nessuna). |
| `voce: Elsa` | Sceglie la voce (basta una parte del nome); altrimenti usa quella scelta nel pannello delle lezioni. |
| `velocità voce 1.1` | Velocità della voce (da 0.5 a 2). |
| `messaggi sì` / `messaggi no` | Mostra o nasconde i messaggi dei comandi (predefinito: nascosti). |
| `console nascondi` / `console mostra` | Nasconde o mostra la console durante lo script. |
| `ripeti 3` … `fine` | Ripete le righe in mezzo (anche annidati). |
| `attendi fine lezione` | Dopo `parlami del ginocchio`: aspetta che la lezione finisca. |
| `termina` | Chiude lo script. |
| una riga `# rigoroso` | Lo script si ferma al primo comando non capito (altrimenti lo segnala e prosegue). |

### Esempio

```text
# Presentazione breve sul cranio
ripristina tutto
ritmo 1
scrivi: Il cranio
inquadra il cranio
di: Il cranio è formato da ventidue ossa, unite quasi tutte da suture immobili.
colora di giallo l'osso frontale
di: Davanti, l'osso frontale forma la fronte e il tetto delle orbite.
annulla
apri il cranio
zoom avanti 1.5x in 2 secondi
inquadra la sella turcica
di: Al centro della base, la sella turcica accoglie l'ipofisi.
attendi
chiudi il cranio
ripristina tutto
```

### Uso della console

- **▶ Esegui** esegue tutto lo script. **Ctrl+Invio** (Cmd+Invio su Mac) esegue solo la riga del cursore o il testo selezionato.
- **■ Ferma** o **Esc** interrompono lo script.
- La riga in esecuzione è evidenziata nei numeri di riga. Gli errori compaiono in rosso, con il numero di riga, nel registro sotto l'editor.
- **Esempi…** contiene la guida alla sintassi e tre script pronti.
- **Apri…** e **Salva** caricano e salvano file `.txt`. Il testo della console viene comunque ricordato dal browser.
- **Nascondi durante l'esecuzione** libera lo schermo. In basso a destra resta un piccolo pannello con ▶ (continua) e ■ (ferma).

### Avviare uno script dall'indirizzo

```
https://tuosito/index.html?script=esempi/presentazione-cranio.txt
https://tuosito/index.html?script=esempi/presentazione-cranio.txt&avvia=1
```

Il primo indirizzo apre la console con lo script caricato. Il secondo lo avvia subito: per la voce alcuni browser chiedono prima un clic sulla pagina. Sono ammessi solo file `.txt` o `.scheletro` dello stesso sito.

### Da JavaScript (console del browser F12, o un'altra pagina dello stesso sito)

```js
await Scheletro.esegui("inquadra il cranio\nattendi 2\napri il cranio");
// → { ok: true, fermato: false, errori: [] }
Scheletro.comando("fletti il gomito destro");   // un solo comando
Scheletro.ferma();  Scheletro.continua();  Scheletro.stato();
```

Non è necessario: la console *Script* fa la stessa cosa senza JavaScript.

---

## 6. Il telecomando (API remota)

Permette di inviare script a una pagina aperta (per esempio sul proiettore dell'aula) da un terminale su un altro computer.

### Come funziona

```
terminale ── POST script ──▶ server.py ── evento ──▶ pagina collegata al canale «aula1»
          ◀──── esito (righe con errori) ────────────────┘
```

- Il **server** (`server.py`) pubblica il sito e inoltra gli script.
- La **pagina** si collega a un **canale** (un nome qualsiasi, per esempio `aula1`) e mostra in basso a sinistra *● telecomando attivo*. Senza collegamento a un canale la pagina non riceve nulla.
- Il **terminale** invia lo script con `scheletro.py` o `curl` e riceve l'esito.
- Gli script contengono **solo comandi dell'app**: nel browser non viene mai eseguito codice. Chi riuscisse a inviare uno script potrebbe solo muovere lo scheletro.

### Collegare la pagina

- Dall'indirizzo: `https://tuosito/index.html?canale=aula1`
- oppure da **Script → Telecomando (API remota)**: si inserisce il canale (e, se il server è su un altro dominio, il suo indirizzo), poi si preme **Collega**.

### Comandi dal terminale

```bash
export SCHELETRO_URL=https://scheletro.tuodominio.org
export SCHELETRO_CANALE=aula1
# autenticazione: vedi i due casi qui sotto

python3 scheletro.py esegui esempi/presentazione-cranio.txt   # invia e aspetta l'esito
python3 scheletro.py esegui - < script.txt                    # da standard input
python3 scheletro.py comando "apri il cranio"                 # un solo comando
python3 scheletro.py ferma                                    # interrompe lo script in corso
python3 scheletro.py stato                                    # quante pagine sono collegate
python3 scheletro.py shell                                    # console interattiva, una riga per volta
```

Esito tipico:

```
⚠ eseguito con errori
  riga 4: comando inesistente  ← comando non capito
```

### Le richieste HTTP (per usare `curl` o altri programmi)

| Metodo e percorso | Chi | Effetto |
|---|---|---|
| `POST /api/canali/<canale>/esegui?attendi=600` | terminale (autorizzato) | Invia lo script (testo semplice, oppure JSON `{"testo": "…"}`, massimo 64 KB). Con `attendi` aspetta l'esito per al massimo quei secondi. |
| `POST /api/canali/<canale>/ferma` | terminale (autorizzato) | Ferma lo script in corso. |
| `GET /api/canali/<canale>/stato` | terminale (autorizzato) | Numero di pagine collegate. |
| `GET /api/canali/<canale>/eventi` | pagina | Flusso di eventi (Server-Sent Events). |
| `POST /api/canali/<canale>/esito` | pagina | Restituisce l'esito al terminale. |

Il nome del canale può contenere solo lettere minuscole, numeri, `-` e `_` (al massimo 40 caratteri).

---

## 7. Configurazione con Cloudflare Access (il tuo caso)

Con il sito dietro Cloudflare Access si riusa il login del sito:

- **le persone** collegate al sito aprono la pagina e ricevono gli script, senza chiavi da gestire;
- **tu**, dal terminale, ti autentichi con un **token di servizio** di Cloudflare Access;
- **il server** verifica la firma del token che Cloudflare aggiunge a ogni richiesta (`Cf-Access-Jwt-Assertion`). Così, anche se qualcuno raggiungesse direttamente il server, senza passare da Cloudflare verrebbe respinto;
- **inviare script** possono solo le identità elencate in `--cf-autorizzati`. Gli altri utenti collegati al sito, per esempio gli studenti, possono solo ricevere.

### Passo 1: far girare il server dietro un tunnel Cloudflare

Su un computer sempre acceso (un piccolo server, un Raspberry Pi, una VM):

```bash
cd scheletro-3d
python3 server.py --porta 8080 \
  --cf-team NOMETEAM \
  --cf-aud TAG_AUD_DELL_APPLICAZIONE \
  --cf-autorizzati tua.email@esempio.org,CLIENT_ID_DEL_TOKEN.access \
  --senza-chiave
```

- `--cf-team`: il nome del team Zero Trust, cioè la prima parte di `NOMETEAM.cloudflareaccess.com`.
- `--cf-aud`: l'*Application Audience (AUD) Tag* dell'applicazione Access (passo 2).
- `--cf-autorizzati`: le email delle persone e i *Client ID* dei token di servizio che possono inviare script, separati da virgole.
- `--senza-chiave`: non usa la chiave API. Senza questa opzione il server accetta, in alternativa, anche la chiave API.

Il server ascolta solo su `127.0.0.1`. Per esporlo si usa **Cloudflare Tunnel** (`cloudflared`), senza aprire porte sul router:

```bash
cloudflared tunnel login
cloudflared tunnel create scheletro
cloudflared tunnel route dns scheletro scheletro.tuodominio.org
```

File `~/.cloudflared/config.yml`:

```yaml
tunnel: scheletro
credentials-file: /home/TUOUTENTE/.cloudflared/<ID-DEL-TUNNEL>.json
ingress:
  - hostname: scheletro.tuodominio.org
    service: http://localhost:8080
  - service: http_status:404
```

Poi `cloudflared tunnel run scheletro`, oppure `sudo cloudflared service install` per avviarlo come servizio. In alternativa si può creare il tunnel dal pannello Zero Trust, in *Networks → Tunnels*.

> Il server pubblica anche il sito: in questo modo pagina e API hanno lo stesso indirizzo e il login di Access vale per entrambe. Se oggi il sito è su Cloudflare Pages, la soluzione più semplice è servirlo da qui.

### Passo 2: l'applicazione Access

Nel pannello **Zero Trust → Access → Applications**:

1. Crea (o modifica) un'applicazione **Self-hosted** per `scheletro.tuodominio.org`.
2. Policy **Allow**: le persone che possono vedere il sito (le loro email, un gruppo, il dominio dell'università…).
3. Policy **Service Auth**: includi il token di servizio del passo 3. È necessaria perché il terminale non può fare il login dal browser.
4. Copia l'**Application Audience (AUD) Tag** dalla pagina dell'applicazione e passalo a `--cf-aud`.

### Passo 3: il token di servizio per il terminale

**Zero Trust → Access → Service auth → Service Tokens → Create Service Token.** Annota il *Client ID* (finisce con `.access`) e il *Client Secret*: il secret viene mostrato una sola volta. Aggiungi il Client ID a `--cf-autorizzati`.

Sul tuo computer:

```bash
export SCHELETRO_URL=https://scheletro.tuodominio.org
export SCHELETRO_CANALE=aula1
export SCHELETRO_CF_ID=xxxxxxxx.access
export SCHELETRO_CF_SECRET=yyyyyyyy
python3 scheletro.py esegui esempi/presentazione-cranio.txt
```

Con curl:

```bash
curl -H "CF-Access-Client-Id: $SCHELETRO_CF_ID" -H "CF-Access-Client-Secret: $SCHELETRO_CF_SECRET" \
     --data-binary @script.txt "$SCHELETRO_URL/api/canali/aula1/esegui?attendi=600"
```

### Passo 4: la pagina

Apri `https://scheletro.tuodominio.org/index.html?canale=aula1`, fai il login di Access come al solito e controlla che compaia *● telecomando attivo*.

---

## 8. Configurazione senza Cloudflare (chiave API)

```bash
python3 server.py --porta 8080 --proxy
```

- Al primo avvio il server crea una chiave casuale in `~/.scheletro_api_key` e la stampa. In alternativa si imposta `SCHELETRO_API_KEY`.
- Dal terminale: `export SCHELETRO_API_KEY=…`, poi gli stessi comandi di `scheletro.py`. Con curl: `-H "Authorization: Bearer $SCHELETRO_API_KEY"`.
- Il server va messo dietro **HTTPS**: la chiave non deve viaggiare in chiaro, e `scheletro.py` si rifiuta di usare `http` tranne che verso localhost. Con **Caddy**, che ottiene il certificato da solo:

```
scheletro.tuodominio.org {
    reverse_proxy 127.0.0.1:8080 {
        flush_interval -1
    }
}
```

- Con **nginx**, per `/api/` servono `proxy_buffering off;` e `proxy_read_timeout 1h;`.
- Facoltativo: `SCHELETRO_VIEW_KEY=…` chiede una chiave anche per collegare una pagina: `index.html?canale=aula1&t=CHIAVE`.
- Se il sito è su un altro dominio: `--origine https://tuosito.org`, e nella console della pagina si indica l'indirizzo del server.

### Opzioni di `server.py`

| Opzione | Significato |
|---|---|
| `--cartella` | Cartella del sito (predefinita: quella di `server.py`). |
| `--host`, `--porta` | Indirizzo e porta di ascolto (predefiniti `127.0.0.1:8080`). |
| `--file-chiave` | File della chiave API (predefinito `~/.scheletro_api_key`). |
| `--proxy` | Usa l'indirizzo del client indicato dal proxy (`X-Forwarded-For`). |
| `--origine` | Origini ammesse per le richieste da un altro dominio (ripetibile). |
| `--cf-team`, `--cf-aud`, `--cf-autorizzati`, `--senza-chiave` | Cloudflare Access (sezione 7). |

---

## 9. Sicurezza in breve

- Gli script sono testo con comandi dell'app, non codice: una pagina collegata non esegue mai JavaScript ricevuto dal server.
- Una pagina riceve script solo se qualcuno la collega a un canale, e lo segnala con *● telecomando attivo*.
- Per **inviare** script servono:
  - con Cloudflare Access, un'identità elencata in `--cf-autorizzati` (persona o token di servizio), dopo aver superato Access;
  - senza Cloudflare, la chiave API, lunga almeno 24 caratteri e confrontata in tempo costante.
- Dopo 10 tentativi falliti in 10 minuti l'indirizzo viene bloccato temporaneamente. Gli script sono limitati a 64 KB e i canali a 50 pagine.
- Il server non consegna file nascosti né i file `.py`.
- Con Cloudflare Access la firma del token viene verificata a ogni richiesta, comprese le pagine statiche, con le chiavi pubbliche del tuo team.

---

## 10. Problemi frequenti

| Problema | Soluzione |
|---|---|
| Lo scheletro non compare, pagina bianca o errore di caricamento | La pagina deve essere servita da un server web, non aperta come file. Verifica che `skeleton.glb` sia accanto a `index.html`. |
| Le lezioni lunghe non partono, parte solo quella breve | Manca la cartella `lezioni/` sul sito, oppure non ha la stessa struttura. |
| Nessuna voce | Il browser non ha voci italiane: funzionano i sottotitoli. Su Windows/Edge e Chrome di solito le voci ci sono; su Linux spesso no. |
| Lo script con `avvia=1` parte senza voce | Molti browser permettono di parlare solo dopo un clic sulla pagina: clicca e riavvia, oppure metti `attendi` come prima riga. |
| *Telecomando*: «Per sicurezza serve un indirizzo https» | Usa l'indirizzo https del server. `http` è permesso solo per localhost. |
| *Telecomando*: la pagina resta su «Connessione persa, riprovo…» | Server spento, tunnel non attivo, oppure sessione Access scaduta: ricarica la pagina e rifai il login. |
| `scheletro.py`: «risposta non valida … pagina di login» | Cloudflare Access non ha accettato il token di servizio: controlla Client ID e Secret e che l'applicazione abbia la policy *Service Auth* con quel token. |
| `scheletro.py`: 401 o 403 dal server | Chiave API errata, oppure identità non presente in `--cf-autorizzati`. |
| `scheletro.py`: «nessuna pagina collegata al canale» | Nessuna pagina è collegata a quel canale: controlla il nome del canale e il badge *telecomando attivo*. |
| Il pannello della lezione è finito fuori schermo | Doppio clic sulla sua barra, oppure ⤢. |

---

## 11. Crediti

Modello: BodyParts3D © The Database Center for Life Science (CC BY-SA 2.1 JP). Nomi, posizioni delle parti di dettaglio, coccige, ossicini e denti: Z-Anatomy (CC BY-SA 4.0). Dettagli in `ATTRIBUTION-modello.md`.

## Colonna in movimento

`modalità colonna` (oppure «colonna in movimento», «studia la colonna») mostra solo la colonna, con cranio, sacro e coccige, vista di lato. In questa modalità anche le dodici vertebre toraciche si muovono una per una; nella vista normale restano unite alla gabbia toracica.

- Pulsanti **Flessione**, **Estensione**, **Inclinazione**, **Rotazione**, **Neutra** e **▶ Anima** (flessione ed estensione in ciclo); cursori per tronco, collo, inclinazione e rotazione.
- I **dischi intervertebrali si deformano**: in flessione si schiacciano davanti e si aprono dietro, in estensione il contrario; si vedono i processi spinosi che si allontanano o si avvicinano.
- La tabella mostra l'angolo di ogni segmento (da occipite–C1 a L5–S1) e il totale per tratto. Sono valori didattici, distribuiti secondo la mobilità tipica di ogni tratto (più ampia in basso nel lombare), non misure.
- Comandi: `anima la colonna`, `ferma l'animazione`, `fletti il tronco`, `estendi il collo`, `esci dalla modalità colonna`; anche `ripristina tutto` la chiude.
- Limite: tra atlante ed epistrofeo il modello fa solo la rotazione, non la flessione.

## Assistente AI

Il pulsante **AI** apre un assistente che capisce richieste libere («colora di rosso tutte le articolazioni di tipo ginglimo», «fai una lezione di 3 minuti su…») e le traduce in comandi e script dell'app. Si usa anche dalla barra dei comandi cominciando con «AI,». Per collegarlo a Claude o a OpenAI segui **AI.md**: il modo consigliato è il proxy `_worker.js`, che tiene la chiave come segreto su Cloudflare.

Comandi nuovi, utili anche a mano: `posa el_r=90 sh_fl_r=45 in 1.5 s` (angoli esatti, chiavi dei cursori) e `colora di rosso l'articolazione del gomito destro` (pallino colorato sull'articolazione; `togli i segni`).

## Fratture simulate

Scrivi per esempio `frattura scomposta del femore destro`. L'osso si spezza con una linea irregolare, si vede l'interno (cavità midollare) e il frammento distale si sposta; le articolazioni a valle (per esempio ginocchio e gamba) seguono il frammento.

- **Tipo**: trasversa (predefinita), obliqua, spiroide, comminuta (con frammenti intermedi), a legno verde (incompleta: la corticale dal lato concavo resta integra).
- **Composta o scomposta**: senza «scomposta» i monconi restano allineati e si vede solo la rima di frattura.
- **Sede**: terzo prossimale, medio, distale; estremità prossimale/distale; `a 5 cm dall'estremità distale`; punti con nome come `collo del femore`, `collo chirurgico dell'omero`.
- **Spostamento**: `angolazione 25 gradi`, `traslazione 8 mm`, `accorciamento 10 mm`, `rotazione 20 gradi`; direzione `anteriore`, `dorsale`/`posteriore`, `mediale`/`varo`, `laterale`/`valgo` (è la direzione verso cui si inclina il frammento distale).
- **Fratture con nome**: `frattura di Colles destra` (radio distale, frammento inclinato dorsalmente e accorciato), `Smith` (inclinazione volare), `Monteggia` e `Galeazzi` (solo la parte ossea: la lussazione associata non è simulata).
- `riduci la frattura` riallinea i monconi, `togli la frattura` (o `togli tutte le fratture`) ripara l'osso; `ripristina tutto` le toglie tutte.

È una rappresentazione didattica: la rima segue i triangoli del modello, i valori predefiniti di spostamento sono indicativi e mancano i tessuti molli (ematoma, periostio, muscoli che causano lo spostamento).

## Sottotitoli

Il riquadro dei sottotitoli (script e presentazioni dell'AI) si sposta trascinandolo dalla barretta in alto, si ridimensiona dall'angolo in basso a destra e ricorda la posizione; A− / A+ cambiano la dimensione del testo, ✕ lo nasconde fino alla fine dello script, doppio clic sulla barretta lo rimette al centro.

## Vista realistica e immagini

**Vista realistica**: pulsante **Realistico** in alto, oppure `vista realistica`; `vista normale` per tornare. Aggiunge alla superficie delle ossa porosità, macchie e rugosità, ingiallimento nelle cavità, ombre portate e occlusione ambientale; l'interno delle ossa sezionate o fratturate mostra un osso spugnoso stilizzato. `mostra il femore realistico` attiva la vista e inquadra l'osso. La scelta viene ricordata. È più pesante per la scheda grafica: su un computer lento conviene usarla solo quando serve.

**Immagini**: pulsante **Immagini** nella scheda dell'osso, oppure `immagini del femore`, `foto della scapola`, `tavole del cranio`. Si apre un riquadro spostabile e ridimensionabile con le immagini della voce di Wikipedia in inglese: di solito le tavole del Gray's Anatomy (1918, pubblico dominio) e alcune foto, con autore e licenza; il clic sull'immagine apre la sua pagina su Wikimedia Commons. Serve la connessione a internet; nell'anteprima su claude.ai le immagini esterne possono essere bloccate. Le didascalie sono quelle originali, in inglese.

## Laboratorio del ginocchio

`laboratorio del ginocchio`, oppure il pulsante nella scheda **Lezioni**. Mostra l'arto inferiore destro con:

- **muscoli** di Z-Anatomy registrati sullo scheletro: quadricipite (retto femorale e tre vasti), ischiocrurali (bicipite femorale, semimembranoso), zampa d'oca (sartorio, gracile, semitendinoso), gastrocnemio, plantare, soleo, popliteo, tratto ileotibiale con il tensore della fascia lata;
- **legamenti**: crociati anteriore e posteriore, collaterali mediale e laterale, legamento rotuleo;
- **menischi** mediale e laterale, **retinacoli** della rotula e **borse** (sovrarotulea, prerotulea, infrarotulea, del semimembranoso, della zampa d'oca).

Tutto si muove con il ginocchio: i muscoli si deformano seguendo le ossa, i legamenti restano tesi tra i loro punti d'inserzione, i menischi scivolano indietro in flessione, la rotula scorre sulla troclea. Il pannello a destra ha i cursori di flessione, **rotazione della tibia** (possibile solo a ginocchio flesso, come nella realtà) e flessione dell'anca, i livelli da accendere e spegnere, la trasparenza dei muscoli e i pulsanti per evidenziare **flessori, estensori, rotatori interni ed esterni**. Sotto, lo stato di crociati, collaterali, menischi e rotula all'angolo attuale. Un clic su una struttura apre la sua scheda (origine, inserzione, azione, innervazione, note cliniche).

Comandi nel laboratorio: `evidenzia i flessori`, `estensori`, `rotatori interni`, `rotatori esterni`, `togli l'evidenziazione`, `mostra le borse`, `nascondi il quadricipite`, `vista anteriore` / `laterale` / `mediale` / `posteriore`, `anima`, `ferma`, `chiudi il laboratorio`.

Limiti: legamenti e menischi sono ricostruzioni schematiche ancorate ai punti d'inserzione (il modello di partenza non li contiene); il colore dei legamenti (dal bianco all'arancione) indica la tensione attesa secondo la letteratura a quell'angolo, non una simulazione fisica; la deformazione dei muscoli è approssimata e nelle flessioni estreme i muscoli posteriori si compenetrano. Per ora solo il ginocchio destro. La rotula ora scorre sulla troclea anche fuori dal laboratorio.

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

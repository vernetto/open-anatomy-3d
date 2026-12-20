# Assistente AI

Il pulsante **AI** in alto apre l'assistente. Gli scrivi in italiano, come a una persona, e lui comanda l'app per te: cerca le strutture, esegue i comandi e, se glielo chiedi, prepara e avvia una presentazione parlata.

Esempi:
- «colora di rosso tutte le articolazioni di tipo ginglimo»
- «fai una lezione di 3 minuti sulle ossa del carpo»
- «anima una camminata lenta e spiega le fasi del passo»
- nel Corpo: «colora di rosso i muscoli innervati dal nervo radiale destro», «mostrami gli organi retroperitoneali»

Si può usare anche dalla barra dei comandi o col microfono, cominciando con «AI,»: `AI, colora le ossa sesamoidi`. Se nelle impostazioni è attivo «Passa all'AI i comandi che l'app non capisce», ogni comando non riconosciuto viene girato all'assistente.

L'assistente ricorda la conversazione: puoi dire «ora fallo in blu» o «aggiungi anche le caviglie». **Nuova** azzera la conversazione, **Ferma** interrompe la richiesta e la presentazione in corso.

## Come lavora

L'AI non tocca il modello direttamente: usa gli stessi comandi della barra e degli script, attraverso tre strumenti.

| Strumento | A che cosa serve |
|---|---|
| `cerca` | trova i nomi esatti delle strutture (nello Scheletro anche le articolazioni, con il loro tipo, e i punti di repere) |
| `esegui` | esegue uno script: subito, oppure come presentazione con voce e sottotitoli |
| `stato` | legge cosa è visibile, colorato, selezionato, la posa |
| `scheda` | (solo Corpo) legge la scheda di una struttura: origine, inserzione, azione, innervazione |

Quindi tutto quello che fa l'AI lo potresti fare anche tu a mano. Gli errori di riga compaiono nella console degli script, e l'AI prova a correggerli da sola.

Per l'AI sono stati aggiunti due comandi allo Scheletro, che puoi usare anche tu:
- `posa el_r=90 sh_fl_r=45 in 1.5 s`: imposta gli angoli esatti di una o più articolazioni (i nomi delle chiavi sono quelli dei cursori, `_r` destra e `_l` sinistra);
- `colora di rosso l'articolazione del gomito destro`: mette un pallino colorato sull'articolazione, che segue i movimenti; `togli i segni` li cancella.

**Attenzione**: le lezioni improvvisate le scrive l'AI, non sono controllate. Sono in genere corrette, ma possono contenere errori. Per lo studio vanno confrontate con i testi del corso.

## Configurazione

Apri **AI → ⚙**. Ci sono tre modi per collegare un'AI.

### 1. Proxy sul tuo sito (consigliato)

La chiave resta un segreto su Cloudflare e non arriva mai al browser. Il file `_worker.js` del pacchetto fa da proxy su `/api/ai` e verifica che la richiesta arrivi da qualcuno che ha superato il login di Cloudflare Access.

1. **Dove mettere il file.** `_worker.js` deve stare nella **cartella principale** del progetto Pages: accanto a `index.html` se carichi una sola app, oppure sopra le cartelle se ne carichi due insieme (un solo `_worker.js` basta per entrambe). Funziona sia con `wrangler pages deploy` sia trascinando la cartella o lo zip nella dashboard.
2. **Variabili.** Nella dashboard: Workers & Pages → il tuo progetto → Settings → Variables and Secrets. Aggiungi:
   - `ANTHROPIC_API_KEY` (tipo *Secret*) se usi Claude, e/o `OPENAI_API_KEY` (*Secret*) se usi OpenAI;
   - `ACCESS_TEAM_DOMAIN`: il nome del team di Zero Trust, per esempio `mioteam` (lo trovi nelle impostazioni di Zero Trust come *team domain*: è la parte prima di `.cloudflareaccess.com`);
   - `ACCESS_AUD`: in Zero Trust → Access → Applications → la tua applicazione → Overview → *Application Audience (AUD) Tag*.
3. **Rilancio.** Fai un nuovo deploy: le variabili valgono dal deploy successivo.
4. **Verifica.** Nell'app apri AI → ⚙ → Fornitore «Automatico» o «Proxy» → **Prova la connessione**. Se hai messo entrambe le chiavi, scegli quale AI usare in «AI usata dal proxy».

Per controllare il proxy a mano, apri `https://tuosito/api/ai/ping`: deve rispondere `{"ok":true,"anthropic":true,…}`. Un `401` vuol dire che `ACCESS_TEAM_DOMAIN` o `ACCESS_AUD` non corrispondono.

Il proxy rifiuta tutte le richieste finché Access non è configurato. Solo per una prova veloce puoi mettere `ALLOW_WITHOUT_ACCESS=1`, ma così chiunque conosca l'indirizzo può usare la tua chiave: toglilo subito dopo.

### 2. Chiave nel browser

Scegli «Anthropic, chiave nel browser» o «OpenAI, chiave nel browser» e incolla la chiave. Va bene per provare in locale o sul tuo computer. La chiave resta salvata nel browser (`localStorage`) se lasci attivo «Ricorda le chiavi», quindi chi usa quel computer può leggerla. Non usarla su computer condivisi.

### 3. Anteprima su claude.ai

Nell'anteprima pubblicata su claude.ai l'assistente usa Claude senza chiave («Automatico» lo sceglie da solo). Al primo uso claude.ai chiede il consenso.

### Modelli

- Anthropic: `claude-sonnet-5-5` (predefinito). Per richieste molto complesse puoi usare `claude-opus-5-5`, più lento e costoso; per comandi semplici `claude-haiku-5-5`.
- OpenAI: `gpt-6.2-sol` (predefinito); si usa la Responses API.

I nomi si cambiano nelle impostazioni, se escono modelli nuovi.

### Costi

Ogni richiesta manda all'AI la guida completa dei comandi e l'elenco delle strutture: circa 5.000 token (Scheletro) o 2.000 (Corpo), più 1.000–4.000 token di risposta. Una lezione improvvisata richiede qualche chiamata in più. Il costo dipende dal modello: controlla i prezzi sul sito del fornitore e, se vuoi, imposta un limite di spesa mensile nella sua console. Le chiavi API si pagano a consumo, separatamente dall'abbonamento a Claude o ChatGPT.

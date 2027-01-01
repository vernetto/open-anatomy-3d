# Note per Claude

Sito pubblico statico Open Nursing 3D (Cloudflare Pages, progetto `open-nursing-3d`, nessuna Function). Repo pubblico `vernetto/open-nursing-3d` (fino al 29/12/2026 `open-anatomy-3d`).
Fino al 26/12/2026 si chiamava Open Anatomy 3D: il vecchio progetto Pages `open-anatomy-3d` resta online fermo a quel giorno per qualche
settimana (l'utente ne ha dato l'indirizzo ad alcune persone): non pubblicarci e non cancellarlo senza che lo chieda.
Struttura, build e deploy: README.md.

- Rispondere in italiano. Commit, push e deploy solo su richiesta («cpd»).
- Credenziali Cloudflare: `eval "$(grep -E '^export CLOUDFLARE_(API_TOKEN|ACCOUNT_ID)=' ~/.bashrc)"`; non stamparle mai.
- Il repo è pubblico: mai chiavi API, dati degli studenti, nomi dei docenti, tavole protette (es. Netter) o
  materiale del sito del corso (repo privato `infermieristica-aosta`).
- Gli originali di Scheletro e Corpo arrivano come zip (`scheletro-3d.zip`, `corpo-umano-3d.zip`): si scompattano
  in `apps/skeleton/` e `apps/body/`, togliendo `_worker.js` (qui non serve). Ginocchio: `index.html` dello zip.
- `apps/procedures` (Accessi e procedure) e `apps/catheter` (Simulatore di cateterismo) sono i sorgenti veri, ex repo
  `accessieprocedure` e `simulatorecateterismo` uniti qui con la storia: si modificano lì (index.html, css/, js/) e
  `python3 build.py procedures|catheter` li incorpora in una pagina con il loro `tools/build-single.py`. Le librerie
  per i modelli (gltf-transform, meshoptimizer) stanno in `apps/procedures/tools/model` e `apps/catheter/tools/model`
  (`npm ci` lì; le usa anche `tools/rene3d.mjs`).
- Il sito del corso (`infermieristica-aosta`) non ospita più queste app: le linka qui con `?lang=it`.
  Le versioni nuove si pubblicano solo qui.
- Percorso guidato: `apps/guide/` (vedi README). `kit.js` ha 9 copie identiche: si modificano tutte insieme.
- Voce: una sola per tutti i moduli, `apps/guide/voice.js` (in <head>, prende il posto di `speechSynthesis`). I moduli non
  scelgono né voce né velocità né tono: chiamano `speechSynthesis.speak` e mettono `<button data-oa-voice></button>` dove serve.
  Un modulo nuovo con la voce vuole `<script src="../guide/voice.js"></script>` subito dopo `</title>`; durate e sottotitoli a
  tempo seguono `OAVoice.on(r => …)`. Prova: `node apps/guide/tests/voci.mjs [app …]` (serve dist/ sulla porta 8812).
- Prova in Chrome headless: `python3 -m http.server 8812 -d dist` e
  `$(find ~/.cache/ms-playwright/chromium_headless_shell-1228 -type f -name chrome-headless-shell) --no-sandbox --screenshot=out.png --window-size=1100,800 --virtual-time-budget=8000 http://localhost:8812/<app>/`.
- Trailer dei commit: `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Moduli di pratica e laboratori

- Moduli di pratica (`vitals`, `dosage`, `hands`, `meds`, `cannula`, `bls`, `transfusion`, `glucose`, `first-aid`, `landmarks`, `syncope`, `triage`, `child`, `palliative`, `mental-health`, `stoma`, `chest-drain`, `radiation`, `machines`, `heart-lung`, `central-line`, `anaphylaxis`, `dysphagia`, `oral-care`, `alzheimer-parkinson`, `falls`, `wounds`, `dialysis`, `seizure`, `anticoagulants`, `diabetes`, `hip-fracture`, `pain`, `flatfoot`, `isolation`, `nutrition`, `basic-care`, `kidney-explained`, `hypothalamus`, `hormones`, `surgery`, `delirium`, `stroke`, `sepsis`, `trach`, `elbow`, `jaw`, `hand`, `joints`, `muscles`, `peripheral-nerves`): `pratica(...)` in `build.py`; ossatura `apps/labs/kit.js` (una copia sola), pezzi comuni in `apps/guide/care.js` (esercizi, ordine dei passi, fonti, suoni). Nei dati la risposta giusta è sempre la prima: `Care.mix()` rimescola.
- Pubblicazione: basta il push su `main`. `.github/workflows/deploy.yml` costruisce tutto e pubblica su `open-nursing-3d`, una pubblicazione alla volta. Non lanciare `wrangler pages deploy` a mano: da una copia non aggiornata rimetterebbe online versioni vecchie. Attesa: `gh run list -w deploy -L 1`, poi `gh run watch <id> --exit-status`, poi verifica online.
- Lezione completa (`knee`, `foot`, `shoulder-hip`, `elbow`, `jaw`, `hand`, `oral-care`, `alzheimer-parkinson`, `falls`, `wounds`, `dialysis`, `seizure`, `anticoagulants`, `diabetes`, `hip-fracture`, `pain`, `flatfoot`, `isolation`, `nutrition`, `basic-care`, `kidney-explained`, `hypothalamus`, `hormones`, `catheter`, `heart-lung`, `joints`, `muscles`, `peripheral-nerves`): lettore `apps/guide/lecture.js`, testi in `apps/guide/lecture/<app>.js` (capitoli, comandi del modulo, italiano e inglese). Basta creare il file dei testi: `build.py` lo collega e `guide.js` mette il pulsante 🎓. In un modulo `kit` senza modello 3D i comandi si controllano con `APP.valid(k, v)`. `kidney-explained`, `hypothalamus` e `hormones` (stessi `app.js` e `sheet.js`, in `apps/kidney-explained/`: modificarli lì e provarli tutti e tre) mostrano tutto il testo a fianco della figura, con la frase in corso evidenziata, glossario (`gloss.js`) e domande a fine figura; il quinto campo di ogni domanda in `quiz.js` dice quali frasi la spiegano (cambiando il testo della lezione va ricontrollato): ganci `APP.lectureText`, `lecturePaint`, `chapterDone`, `chapterEnd` (in cima a `lecture.js`). Percorsi brevi per tema (`shoulder-hip`, `hand`, `joints`, `muscles`, `peripheral-nerves`): `OALecture.group('sh', 'La spalla | The shoulder')` e poi `OALecture.add(id, titolo, testo, { g, goal, ask })`, con domande e caso in `ask` (formato in cima a `lecture.js`: `? + - = > !`). Indirizzo diretto: `/shoulder-hip/?lez=sh`, `?lez=hip-femore`, `/hand/?lez=wr`; nella home stanno in `.lz` sotto la riga del modulo e si vedono solo cercando. Prova: `node apps/guide/tests/lezione.mjs [app…]` (`LG=en`, `SHOT=cartella`).
- Articolazioni (`elbow`, `jaw`, `hand`): motore 3D `apps/guide/joint.js` (pezzi piegati per pesi, legamenti, tagli), schede comuni `apps/guide/joint-ui.js`; nel modulo restano `data.js` (strutture, movimenti, lesioni), `scene.js` (`build`, `pose`), `teach.js`, `app.js`. Modelli: `TOOLS=<cartella con @gltf-transform/functions>/ node apps/elbow/model/build_parts.mjs [hand]`. Prove: `PART=1` e `PART=2` insieme (`apps/guide/tests/joint.mjs`).
- Laboratori dentro un modulo (`/lung/oxygen/`, `/cns/glasgow/`, `/pressure/wounds/`, `/kidney/balance/`): `LABS` in `build.py`, scheletro `apps/guide/lab.html`, `labs:` nei dati del percorso guidato del modulo. Usano `/labs/kit.js`: per provarli costruire anche `labs`.
- Il pulsante del percorso sta in alto, subito a sinistra della lingua (`apps/guide/guide.js`: `langAt`, `fit`); in basso niente pulsanti né strisce riservate, e un solo comando della voce per modulo (`data-oa-voice`). Prove: `node apps/guide/tests/sotto.mjs` (posto del pulsante, testata su una riga) e `barra.mjs` (i pannelli non coprono il testo letto).
- Prove: `python3 -m http.server 8841 -d dist`, poi `node apps/<modulo>/tests/run.mjs` (`SHOT=cartella` per le schermate).
- Contenuti clinici: fonte letta, data di verifica e «segui il protocollo della tua sede» in ogni modulo.
- Ricerca in tutti i moduli (home): `build.py` lancia `tools/indice.js` (acorn in `tools/vendor/`), che legge i testi di tutti i moduli e scrive `dist/search-it.json` e `search-en.json`; un modulo nuovo entra da solo, e la build avvisa («ATTENZIONE») se dà poco testo. Cerca `site/search.js` (worker, caricato alla prima ricerca). Il collegamento `?cerca=…` lo apre `apps/guide/find.js`: dati di lezioni, casi, quiz, manuale, poi sfoglia le schede; i moduli con pagine loro stanno in `OWN`. Le opzioni delle domande (`o`, `op`, `opts`) non entrano nell'indice, perché anche le sbagliate sembrerebbero vere. Serve `node` anche per la build. Prove: `node apps/guide/tests/cerca.mjs` (`N`, `MOD`, `LG`, `V=1`).
- Controlli in CI (badge del README): `test.yml` (`npm test`, `tools/ci/run-tests.mjs`; senza GPU salta `bones`, `flatfoot`, `joints`, `muscles`, `peripheral-nerves`, da provare qui), `lint.yml` (`npm run lint`: un file nuovo con `import` va aggiunto a `modules` in `eslint.config.mjs`), `codeql.yml`, `scorecard.yml`. Non fermano la pubblicazione: dopo il push guardare anche questi. Schermate del README: `docs/screenshots/`.

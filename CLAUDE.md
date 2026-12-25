# Note per Claude

Sito pubblico statico Open Anatomy 3D (Cloudflare Pages, progetto `open-anatomy-3d`, nessuna Function). Repo pubblico.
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

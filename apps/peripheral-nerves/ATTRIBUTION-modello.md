# Attribuzione del modello

**Nervi** (`nerves.bin.gz`, `nerves.json`) e muscoli della testa, della laringe, del diaframma e del pavimento pelvico: [Z-Anatomy](https://www.z-anatomy.com/), licenza [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), dal modulo Corpo umano 3D di questo repository (`apps/body/nervoso.glb`, `apps/body/muscoli.glb`). Z-Anatomy deriva da **BodyParts3D**, © The Database Center for Life Science, [CC BY-SA 2.1 Japan](https://creativecommons.org/licenses/by-sa/2.1/jp/deed.en).

**Muscoli degli arti e del tronco** (`muscles.bin.gz`, copiato da `apps/muscles/`): Z-Anatomy, CC BY-SA 4.0. **Ossa** (`skeleton.glb`, copiato da `apps/skeleton/`): BodyParts3D, CC BY-SA 2.1 Japan, con pezzi di Z-Anatomy. **Pelle** (`skin.glb`): copiata da `apps/landmarks/`, con i crediti di quel modulo.

Modifiche: scelti i nervi del lato destro, allineati allo scheletro, semplificati e quantizzati; a ogni punto è stata aggiunta la distanza dall'origine e il legame con le ossa (`model/build_nerves.mjs`). Disegnati da noi, e mezzo trasparenti nel modulo: frenico, piccolo occipitale, grande auricolare, trasverso del collo, sopraclaveari, grande occipitale, gluteo inferiore e i tratti di raccordo dove il modello è interrotto. Le zone di pelle sono dipinte con regole geometriche (`model/zones.mjs`).

I file derivati restano sotto CC BY-SA 4.0: chi ridistribuisce il modello o le immagini conservi questa attribuzione. Z-Anatomy e DBCLS non approvano né sostengono questa applicazione.

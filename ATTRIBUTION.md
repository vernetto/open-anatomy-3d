# Attribuzioni / Credits

## Modello anatomico 3D (uomo) — `js/model.male.js`
Le superfici del bacino maschile (cute, vescica, prostata, uretra, pene, retto, ossa, muscoli del pavimento pelvico)
derivano da **BodyParts3D**:

> BodyParts3D, © The Database Center for Life Science, licensed under CC Attribution-Share Alike 2.1 Japan
> <https://creativecommons.org/licenses/by-sa/2.1/jp/deed.en> — DOI 10.18908/lsdba.nbdc00837-000
> Mitsuhashi N. et al., *BodyParts3D: 3D structure database for anatomical concepts*, Nucleic Acids Res. 2009;37:D782-5.

File STL (versione 3.0) presi da <https://github.com/Kevin-Mattheus-Moerman/BodyParts3D>.

Modifiche (script `tools/model/build-male.mjs`): ritaglio della regione pelvica, metà sinistra, semplificazione delle
maglie, quantizzazione, calcolo dell'asse dell'uretra. Nel simulatore pene, uretra e cute vengono deformati secondo
l'angolo scelto; lo scroto è aggiunto in modo procedurale.

`js/model.male.js` è quindi un'opera derivata e resta sotto **CC BY-SA 2.1 Japan** (condividi allo stesso modo).

## Modello anatomico 3D (donna) — `js/model.female.js`
Le superfici del bacino femminile (cute, vescica, vagina, utero, retto, ovaio, tuba, uretere, sacro, coccige,
vertebre lombari, osso dell'anca) derivano dal **Human Reference Atlas** di HuBMAP, segmentato dal Visible Human Female
(National Library of Medicine):

> HuBMAP Human Reference Atlas, 3D Reference Object Library, by Kristen Browne, Heidi Schlehlein et al.
> (HuBMAP, NIH award OT2OD026671), licensed under CC BY 4.0 — <https://creativecommons.org/licenses/by/4.0/>

File `VH_F_United.glb` (cartella `VH_Female/v1.2`) da <https://github.com/hubmapconsortium/ccf-3d-reference-object-library>.

Modifiche (script `tools/model/build-female.mjs`): ritaglio della regione pelvica, metà sinistra, rimozione della
coscia sinistra, semplificazione delle maglie, quantizzazione, profilo del corpo sul piano mediano. L'**uretra non è
presente nell'atlante**: è stata aggiunta come tubo dal collo vescicale al meato.

## three.js — `js/vendor/three.min.js`
three.js r160, © 2010-2023 three.js authors, licenza MIT — <https://threejs.org>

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

## three.js — `js/vendor/three.min.js`
three.js r160, © 2010-2023 three.js authors, licenza MIT — <https://threejs.org>

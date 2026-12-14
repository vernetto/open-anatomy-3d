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

## Foto del materiale — `img/materiali/`, `js/photos.js`
Le foto della fase «Prepara il materiale» vengono da **Wikimedia Commons**. Sono ridimensionate e convertite in WebP
(l'Instillagel è anche ruotato di 90°) e incorporate in `js/photos.js` da `tools/build-photos.py`. Le foto sotto
CC BY-SA restano sotto la stessa licenza.

| Materiale | File | Autore | Licenza |
|---|---|---|---|
| Guanti monouso non sterili | [Disposable nitrile glove with transparent background.png](https://commons.wikimedia.org/wiki/File:Disposable_nitrile_glove_with_transparent_background.png) | Tjwood (photo), Ash (deep-etch) | CC0 |
| Guanti sterili | [Surgical gloves 11.JPG](https://commons.wikimedia.org/wiki/File:Surgical_gloves_11.JPG) | Werneuchen | Public domain |
| Occorrente per igiene intima (acqua, detergente, telino) | [Waschlappen.jpg](https://commons.wikimedia.org/wiki/File:Waschlappen.jpg) | Joho345 | Public domain |
| Catetere sterile adeguato (più un secondo di riserva) | [Urinary catheterization 01.JPG](https://commons.wikimedia.org/wiki/File:Urinary_catheterization_01.JPG) | Saltanat ebli | CC0 |
| Antisettico per mucose (es. clorexidina in soluzione acquosa) | [Хлоргексидина биглюконат.png](https://commons.wikimedia.org/wiki/File:%D0%A5%D0%BB%D0%BE%D1%80%D0%B3%D0%B5%D0%BA%D1%81%D0%B8%D0%B4%D0%B8%D0%BD%D0%B0_%D0%B1%D0%B8%D0%B3%D0%BB%D1%8E%D0%BA%D0%BE%D0%BD%D0%B0%D1%82.png) | Mayyskiyysergeyy | CC BY-SA 4.0 |
| Lubrificante sterile monouso con anestetico (es. lidocaina gel) | [Instillagel.jpg](https://commons.wikimedia.org/wiki/File:Instillagel.jpg) | Whispyhistory | CC BY-SA 4.0 |
| Siringa da 10 ml con acqua sterile | [Syringe.jpg](https://commons.wikimedia.org/wiki/File:Syringe.jpg) | Erich Schulz | Public domain |
| Sacca di raccolta sterile a circuito chiuso | [Urine bag B.jpg](https://commons.wikimedia.org/wiki/File:Urine_bag_B.jpg) | 26RIJNA2020 | CC0 |
| Contenitore per rifiuti sanitari | [Biohazards container.jpg](https://commons.wikimedia.org/wiki/File:Biohazards_container.jpg) | Similitude01 | CC BY-SA 4.0 |
| Disinfettante cutaneo a base alcolica | [Hand Sanitizer 1.jpg](https://commons.wikimedia.org/wiki/File:Hand_Sanitizer_1.jpg) | Example1234567 | CC BY-SA 4.0 |
| Vaselina o lubrificante non sterile | [Petroleum jelly by Vi-Jon Laboratories.jpg](https://commons.wikimedia.org/wiki/File:Petroleum_jelly_by_Vi-Jon_Laboratories.jpg) | Kgw1226 | CC BY-SA 4.0 |
| Sacca a circuito aperto | [Urine bag used in hospitals in Ghana.jpg](https://commons.wikimedia.org/wiki/File:Urine_bag_used_in_hospitals_in_Ghana.jpg) | Edithobayaa1 | CC BY-SA 4.0 |
| Siringa con aria per il palloncino | [Disposable syringe 5ml 1.jpg](https://commons.wikimedia.org/wiki/File:Disposable_syringe_5ml_1.jpg) | Nadina Wiórkiewicz (Nadine90) | CC BY-SA 3.0 |
| Siringa con soluzione fisiologica per il palloncino | [NaCl-Infusion.jpg](https://commons.wikimedia.org/wiki/File:NaCl-Infusion.jpg) | Stefan Reitzner Xy01 | CC BY-SA 2.0 de |
| Rasoio per tricotomia | [Bic razor.jpg](https://commons.wikimedia.org/wiki/File:Bic_razor.jpg) | Mx. Granger | CC0 |

Le illustrazioni (Traversa impermeabile monouso, Set sterile per cateterismo (telino fenestrato, garze, pinza, arcella), Sistema di fissaggio del catetere, Laccio emostatico) sono disegnate per il simulatore (SVG in `img/materiali/`) e seguono la licenza del progetto.
Lo stesso vale per le illustrazioni delle fasi 2–4 (`img/illustrazioni/`, generate da `tools/draw-illustrations.py`).

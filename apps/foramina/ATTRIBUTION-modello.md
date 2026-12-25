# Anatomy model attribution – The film of the skull openings (`geo.json`, `props.bin`)

**Bones, teeth and ossicles** – not stored here: the page loads `skull.bin` and `skull.json` of the module Inside the skull. Bones: BodyParts3D, © The Database Center for Life Science, [CC Attribution-Share Alike 2.1 Japan](https://creativecommons.org/licenses/by-sa/2.1/jp/deed.en). Teeth and ossicles: Z-Anatomy, CC BY-SA 4.0. Details in `apps/cranium/ATTRIBUTION-modello.md`.

**Nerves, vessels, muscles, inner ear, brainstem, tongue, lacrimal sac** – [Z-Anatomy](https://www.z-anatomy.com/), licensed under [CC Attribution-Share Alike 4.0](https://creativecommons.org/licenses/by-sa/4.0/), taken from the Body module of this repository (`apps/body/`).

**Changes made here** – the Z-Anatomy parts were registered on the BodyParts3D skull (uniform scale 0.967, median distance between the two skulls 0.42 mm); nerves and vessels were reduced to centre lines, moved so that they pass through the matching opening and do not cross bone, redrawn as tubes with moving lights, and partly shortened; the other parts were simplified and packed (`model/extract_za.mjs`, `model/build_geo.py`, `model/spec.py`).

**Schematic paths, drawn for this module and marked as such in the app** – olfactory filaments, zygomaticofacial nerve, nasopalatine nerve, internal auditory artery, middle meningeal vein, meningeal branch of the occipital artery, mastoid emissary vein, small arteries of the palate, inferior alveolar vein, mental vein. Eyeball, olfactory bulb, trigeminal ganglion, spinal cord, meninges and the cartilage of the foramen lacerum are simple shapes.

**Reopened canals** – several thin canals are blind in the source skull. They are reopened while drawing (cylinders along the anatomical axis, listed as `CARVE` in `model/spec.py`); the model files are not changed.

`geo.json` and `props.bin` are adaptations and are shared under CC BY-SA 4.0. Neither DBCLS nor Z-Anatomy endorses this work. The sources can contain missing or incorrect anatomical representations.

The memory pictures (`vignettes.js`) and the texts were made for this module.

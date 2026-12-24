# Anatomy model attribution – Inside the skull (`skull.bin`, `skull.json`)

**Bones** – BodyParts3D, © The Database Center for Life Science, licensed under [CC Attribution-Share Alike 2.1 Japan](https://creativecommons.org/licenses/by-sa/2.1/jp/deed.en).

- Original dataset: [BodyParts3D](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html), release 3.0 (20110915).
- Copy used: binary STL conversions of that release in [Kevin-Mattheus-Moerman/BodyParts3D](https://github.com/Kevin-Mattheus-Moerman/BodyParts3D) at commit `f0eeb6e` (`assets/BodyParts3D_data/stl/`), 23 files `FMA*.stl` (the skull bones, mandible and hyoid).
- Original work: Mitsuhashi et al., "BodyParts3D: 3D structure database for anatomical concepts", Nucleic Acids Research 37 (2009), D782–D785. [DOI](https://doi.org/10.1093/nar/gkn613).

**Teeth and auditory ossicles** – [Z-Anatomy](https://www.z-anatomy.com/), licensed under [CC Attribution-Share Alike 4.0](https://creativecommons.org/licenses/by-sa/4.0/), taken from the Skeleton module of this repository (`apps/skeleton/skeleton.glb`).

**Changes made here** – welded vertices, simplified the meshes, quantised coordinates and packed them in one binary file; traced the suture lines along the contact between neighbouring bones; computed the position of 160 landmarks on the surfaces, checked against the meshes (`model/build_skull.py`, `model/places.py`, `model/canal.py`); assigned illustrative colours. No sculpting: the bone surfaces are those of the source. Openings that are too small for the source are marked in the app as "site indicated", and the frontal and ethmoidal sinuses and the mastoid cells are drawn as indicative volumes. Nerves and vessels are schematic paths drawn for this module.

`skull.bin` and `skull.json` are adaptations and are shared under the same licences. Neither DBCLS nor Z-Anatomy endorses this work. The source can contain missing or incorrect anatomical representations.

**Newborn skull plates** (`img/birth-top.webp`, `img/birth-side.webp`) – H. V. Carter, Gray's Anatomy, 1918, figures 197 and 198, public domain, from Wikimedia Commons.

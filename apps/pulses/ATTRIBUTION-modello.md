# Anatomy model attribution – Pulses (`sites.js`, and the files copied from `apps/landmarks/`)

This module contains no 3D model of its own: `build.py` copies `skin.glb`, `deep.glb`, `points.js` and `scene.js` from `apps/landmarks/`.

**Skin and bones** – BodyParts3D, © The Database Center for Life Science, [CC Attribution-Share Alike 2.1 Japan](https://creativecommons.org/licenses/by-sa/2.1/jp/deed.en).

**Vessels, nerves, muscles, organs** – [Z-Anatomy](https://www.z-anatomy.com/), [CC Attribution-Share Alike 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

Full details, sources and changes: `apps/landmarks/ATTRIBUTION-modello.md`.

**Made here** – `sites.js`: for each pulse, a few points along the artery and the nearest skin in front of it, computed by `model/build_pulses.mjs` from those two models (the axillary skin point is estimated, because the skin model is closed there). The gloved hands, the stethoscope, the Doppler probe and the front of the underwear are drawn by `palp.js`. `sites.js` is shared under CC BY-SA 4.0 and CC BY-SA 2.1 Japan, like its sources.

Neither DBCLS nor Z-Anatomy endorses this work. The sources can contain missing or incorrect anatomical representations.

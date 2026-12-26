# Anatomy model attribution – The hand (`hand.glb`, `parts.js`)

**Bones and the hand skin (part FMA7163, from `apps/landmarks/skin.glb`)** – BodyParts3D, © The Database Center for Life Science, [CC Attribution-Share Alike 2.1 Japan](https://creativecommons.org/licenses/by-sa/2.1/jp/deed.en), from `apps/skeleton/skeleton.glb` of this repository. Original work: Mitsuhashi et al., Nucleic Acids Research 37 (2009), D782–D785, https://doi.org/10.1093/nar/gkn613.

**Muscles, nerves, vessels** – [Z-Anatomy](https://www.z-anatomy.com/), [CC Attribution-Share Alike 4.0](https://creativecommons.org/licenses/by-sa/4.0/), from the Human Body module of this repository (`apps/body/*.glb`).

**Changes made here** – rescaled the Z-Anatomy parts to the BodyParts3D coordinates and simplified all meshes (`apps/elbow/model/build_parts.mjs`). Finger pulleys, ligaments, tendon sheath, end parts of the extensor tendons, the section of the carpal tunnel, movements and injuries are drawn by code in `scene.js`: they are teaching models, not anatomical scans.

The adapted files are shared under the same licences. Neither DBCLS nor Z-Anatomy endorses this work. The source can contain missing or incorrect anatomical representations.

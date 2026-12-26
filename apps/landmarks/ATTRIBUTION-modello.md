# Anatomy model attribution – Surface landmarks (`skin.glb`, `deep.glb`, `points.js`)

**Skin and bones** – BodyParts3D, © The Database Center for Life Science, [CC Attribution-Share Alike 2.1 Japan](https://creativecommons.org/licenses/by-sa/2.1/jp/deed.en). Skin: part FMA7163, release 3.0, from the STL copy in [Kevin-Mattheus-Moerman/BodyParts3D](https://github.com/Kevin-Mattheus-Moerman/BodyParts3D) at commit `f0eeb6e`. Bones: from `apps/skeleton/skeleton.glb` of this repository. Original work: Mitsuhashi et al., Nucleic Acids Research 37 (2009), D782–D785, https://doi.org/10.1093/nar/gkn613.

**Vessels, nerves, muscles, organs, laryngeal cartilages, teeth** – [Z-Anatomy](https://www.z-anatomy.com/), [CC Attribution-Share Alike 4.0](https://creativecommons.org/licenses/by-sa/4.0/), from the Human Body module of this repository (`apps/body/*.glb`).

**Changes made here** – kept only the outer surface of the skin, simplified it, smoothed the pubic area, added modelled ears (absent in the source), rebuilt the chest wall hidden by the arms from ribs and muscles; rescaled the Z-Anatomy parts to the BodyParts3D coordinates; simplified all meshes; computed the landmark positions from the anatomy and projected them on the skin (`model/`).

The adapted files are shared under the same licences. Neither DBCLS nor Z-Anatomy endorses this work. The source can contain missing or incorrect anatomical representations.

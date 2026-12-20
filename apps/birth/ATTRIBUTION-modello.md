# Attribuzione del modello / Model attribution

`pelvis.glb` (bacino femminile: ossa dell'anca, sacro con S1, L4, L5, femori prossimali, vescica) è ricavato dal caso **s1404**
(donna, 64 anni, TC angiografica torace-addome-pelvi, nessuna patologia) del dataset:

- **TotalSegmentator — Small subset v2.0.1**, Zenodo record 10047263, https://zenodo.org/records/10047263
- Licenza / License: **CC BY 4.0** (https://creativecommons.org/licenses/by/4.0/)
- Opera originale / Original work: Wasserthal J., Breit H.-C., Meyer M. T. et al., "TotalSegmentator: Robust Segmentation of 104
  Anatomic Structures in CT Images", *Radiology: Artificial Intelligence* 5(5), e230024 (2023). https://doi.org/10.1148/ryai.230024

Modifiche / Changes: usate solo le segmentazioni (non le immagini TC); superfici estratte con marching cubes da maschere
leggermente levigate, semplificate (fast-simplification) e levigate (Taubin), assi convertiti da RAS a Y in alto, unità in metri,
femori tagliati 12 cm sotto la testa, S1 unita al sacro. Script: `model/build_pelvis.py`; caso e limiti: `model/pelvis-source.json`.
Il modello derivato è distribuito con la stessa licenza CC BY 4.0.

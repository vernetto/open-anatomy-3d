#!/usr/bin/env python3
"""Bacino femminile per il modulo Parto, dal dataset TotalSegmentator (CC BY 4.0).

Fonte: Wasserthal J. et al., "TotalSegmentator: robust segmentation of 104 anatomic structures in CT images",
Radiology: Artificial Intelligence 2023. Dataset "Small subset of TotalSegmentator Dataset" v2.0.1,
Zenodo record 10047263 (https://zenodo.org/records/10047263), licenza CC BY 4.0.

Uso (venv con numpy, nibabel, scikit-image, trimesh, fast-simplification):
  python build_pelvis.py list  <zip>            # casi femminili con bacino completo
  python build_pelvis.py build <zip> <caso> <out_dir>
Produce pelvis.glb (una mesh per struttura, metri, assi three.js: x = sinistra della paziente, y = alto, z = avanti)
e pelvis.json (punti di repere e misure in cm).
"""
import csv, io, json, os, sys, zipfile, tempfile
import numpy as np

PARTS = {  # nome nel dataset → nome nel modello
    'hip_left': 'hip_left', 'hip_right': 'hip_right', 'sacrum': 'sacrum',
    'vertebrae_L5': 'L5', 'vertebrae_L4': 'L4', 'femur_left': 'femur_left', 'femur_right': 'femur_right',
    'urinary_bladder': 'bladder',
}
NEEDED = ['hip_left', 'hip_right', 'sacrum', 'vertebrae_L5']


def members(z):
    return {n for n in z.namelist()}


def meta(z):
    name = [n for n in z.namelist() if n.endswith('meta.csv')][0]
    txt = z.read(name).decode('utf-8-sig')
    sep = ';' if txt.count(';') > txt.count(',') else ','
    return list(csv.DictReader(io.StringIO(txt), delimiter=sep)), os.path.dirname(name)


def load(z, path):
    import nibabel as nib
    with tempfile.NamedTemporaryFile(suffix='.nii.gz') as f:
        f.write(z.read(path)); f.flush()
        img = nib.load(f.name)
        img = nib.as_closest_canonical(img)  # RAS+
        return np.asarray(img.dataobj) > 0, img.affine


def touches_border(m):
    return bool(m[0].any() or m[-1].any() or m[:, 0].any() or m[:, -1].any() or m[:, :, 0].any() or m[:, :, -1].any())


def cmd_list(zp):
    z = zipfile.ZipFile(zp); rows, root = meta(z); names = members(z)
    out = []
    for r in rows:
        if (r.get('gender') or '').lower() not in ('f', 'female', 'w'):
            continue
        cid = r['image_id']; base = f'{root}/{cid}/segmentations/' if root else f'{cid}/segmentations/'
        ok = True; info = {}
        for p in NEEDED:
            fn = base + p + '.nii.gz'
            if fn not in names:
                ok = False; break
            m, _ = load(z, fn)
            n = int(m.sum())
            if n < 2000 or touches_border(m):
                ok = False; info[p] = 'incompleto'; break
            info[p] = n
        print(cid, r.get('age'), r.get('study_type'), r.get('pathology', '')[:40], 'OK' if ok else 'no', info, flush=True)
        if ok:
            out.append(cid)
    print('completi:', out)


def to_three(v_ras_mm):
    """RAS (mm) → three.js (m): x = sinistra = -R, y = superiore, z = anteriore."""
    x, y, z = v_ras_mm[:, 0], v_ras_mm[:, 1], v_ras_mm[:, 2]
    return np.stack([-x, z, y], axis=1) / 1000.0


def surface(mask, affine, target_faces):
    from skimage import measure, filters
    import trimesh, fast_simplification
    idx = np.argwhere(mask)
    lo = np.maximum(idx.min(0) - 3, 0); hi = idx.max(0) + 4
    sub = mask[lo[0]:hi[0], lo[1]:hi[1], lo[2]:hi[2]].astype(np.float32)
    zooms = np.sqrt((affine[:3, :3] ** 2).sum(0))
    sm = filters.gaussian(sub, sigma=0.9 / np.maximum(zooms / zooms.min(), 1) , preserve_range=True)
    verts, faces, _, _ = measure.marching_cubes(sm, 0.5)
    verts = verts + lo
    ras = (affine[:3, :3] @ verts.T).T + affine[:3, 3]
    v = to_three(ras)
    # l'orientamento delle facce si sistema con fix_normals (normali verso l'esterno)
    if len(faces) > target_faces:
        v, faces = fast_simplification.simplify(v.astype(np.float32), faces.astype(np.int32), 1 - target_faces / len(faces))
    m = trimesh.Trimesh(v, faces, process=True)
    trimesh.smoothing.filter_taubin(m, iterations=8)
    m.fix_normals()
    return m


def cmd_build(zp, cid, outd):
    import trimesh
    z = zipfile.ZipFile(zp); rows, root = meta(z)
    base = f'{root}/{cid}/segmentations/' if root else f'{cid}/segmentations/'
    r = [x for x in rows if x['image_id'] == cid][0]
    meshes = {}; masks = {}
    for src, name in PARTS.items():
        fn = base + src + '.nii.gz'
        if fn not in members(z):
            print('manca', src); continue
        m, aff = load(z, fn)
        if src == 'sacrum' and base + 'vertebrae_S1.nii.gz' in members(z):  # S1 è un'etichetta a parte: fa parte del sacro
            m = m | load(z, base + 'vertebrae_S1.nii.gz')[0]
        if m.sum() < 500:
            print('vuoto', src); continue
        if name.startswith('femur'):  # solo la parte prossimale: 12 cm sotto la testa
            k = np.argwhere(m); zmax = k[:, 2].max(); zsp = np.sqrt((aff[:3, 2] ** 2).sum())
            m[:, :, :max(0, int(zmax - 120 / zsp))] = False
        masks[name] = (m, aff)
        faces = {'hip_left': 60000, 'hip_right': 60000, 'sacrum': 40000, 'bladder': 8000}.get(name, 20000)
        meshes[name] = surface(m, aff, faces)
        print(name, len(meshes[name].faces), 'facce', flush=True)
    sc = trimesh.Scene()
    for k, m in meshes.items():
        sc.add_geometry(m, node_name=k, geom_name=k)
    os.makedirs(outd, exist_ok=True)
    sc.export(os.path.join(outd, 'pelvis.glb'))
    info = {'case': cid, 'age': r.get('age'), 'sex': r.get('gender'), 'study_type': r.get('study_type'),
            'source': 'TotalSegmentator small subset v2.0.1, Zenodo 10047263, CC BY 4.0',
            'bounds': {k: [m.bounds[0].round(4).tolist(), m.bounds[1].round(4).tolist()] for k, m in meshes.items()}}
    json.dump(info, open(os.path.join(outd, 'pelvis-source.json'), 'w'), indent=1)
    print('scritto', outd)


if __name__ == '__main__':
    if sys.argv[1] == 'list':
        cmd_list(sys.argv[2])
    else:
        cmd_build(sys.argv[2], sys.argv[3], sys.argv[4])

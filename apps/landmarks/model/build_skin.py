#!/usr/bin/env python3
"""Pelle del modulo «I punti di repere»: da BodyParts3D (FMA7163) a ../skin.glb, nel sistema del Corpo umano 3D (metri, Y in alto).

Uso:  python -I build_skin.py FMA7163.stl skin-raw.glb     poi  node pack.mjs skin-raw.glb ../skin.glb
STL:  https://raw.githubusercontent.com/Kevin-Mattheus-Moerman/BodyParts3D/f0eeb6e/assets/BodyParts3D_data/stl/FMA7163.stl
Serve: numpy scipy trimesh fast_simplification
Passi: vertici saldati; tenuto solo il pezzo principale e, di questo, solo la superficie esterna; semplificazione; zona pubica lisciata.
"""
import sys, numpy as np, trimesh, fast_simplification
from scipy.sparse import coo_matrix
SRC, OUT = sys.argv[1:3]
T = np.array([-0.668, 0.0193, 109.746])          # la stessa trasformazione di apps/cranium/model/extract_extra.mjs
m = trimesh.load(SRC); m.merge_vertices()
print('sorgente', len(m.faces), 'facce, chiusa:', m.is_watertight, 'volume dm3', round(m.volume / 1e6, 1), 'area m2', round(m.area / 1e6, 2))
m = max(m.split(only_watertight=False), key=lambda c: len(c.faces))
N = int(sys.argv[3]) if len(sys.argv) > 3 else 110000
s = m

# la sorgente è un guscio spesso (parete esterna e interna, unite agli orifizi): si riempie da fuori una griglia di 3 mm e si tengono le facce che toccano l'esterno
from scipy import ndimage as nd
H = 3.; lo = s.bounds[0] - 30; dim = np.ceil((s.bounds[1] - lo + 30) / H).astype(int)
pts = np.vstack([s.vertices, s.triangles_center, trimesh.sample.sample_surface(s, 3000000, seed=1)[0]]); g = np.zeros(dim, bool); g[tuple(((pts - lo) / H).astype(int).T)] = True
shut = nd.binary_dilation(g, iterations=2)                                     # chiude bocca, narici, condotti uditivi
lab, n = nd.label(~shut); out = nd.binary_dilation(lab == lab[0, 0, 0], iterations=4)
c = s.triangles_center + s.face_normals * .5; keep = out[tuple(((c - lo) / H).astype(int).T)]
s.update_faces(keep); s.remove_unreferenced_vertices(); P = sorted(s.split(only_watertight=False), key=lambda c: -c.area); print('pezzi', len(P), [(len(p.faces), round(p.area), p.bounds.round().tolist()) for p in P[:5]]); s = P[0]
print('esterna', len(s.faces), 'area m2', round(s.area / 1e6, 2))
v, f = fast_simplification.simplify(np.asarray(s.vertices, 'f4'), np.asarray(s.faces), target_count=min(N, len(s.faces) - 1))
q = np.stack([v[:, 0], v[:, 2], -v[:, 1]], 1); q = (q - T) / 1000
s = trimesh.Trimesh(q, f, process=True); s.remove_unreferenced_vertices()

# zona pubica: i vertici della regione diventano una membrana liscia tesa fra i bordi (equazione di Laplace): un manichino, niente dettagli
from scipy.sparse.linalg import spsolve
from scipy.sparse import diags
V = s.vertices.copy(); x, y, z = V.T
reg = ((x / .064) ** 2 + ((y - .722) / .078) ** 2 < 1) & (z > -.045)
from scipy.sparse.csgraph import connected_components
e = s.edges_unique; A = coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(len(V),) * 2).tocsr(); A = A + A.T
i = np.flatnonzero(reg); n, lb = connected_components(A[i][:, i]); i = i[lb == np.bincount(lb).argmax()]
fix = np.setdiff1d(np.arange(len(V)), i); Lp = diags(np.asarray(A.sum(1)).ravel()) - A
V[i] = spsolve(Lp[i][:, i].tocsc(), np.asarray(-(Lp[i][:, fix] @ V[fix]))); s.vertices = V; print('zona lisciata', len(i), 'vertici')

# la sorgente non ha i padiglioni auricolari: forma semplificata costruita attorno al meato (dietro il condilo della mandibola)
def ear(sg):
    nt, prof = 72, [(0, -.002), (.16, -.001), (.3, .001), (.42, .006), (.52, .0125), (.6, .0145), (.68, .0125), (.77, .0115), (.85, .0155), (.92, .0185), (.98, .017), (1.0, .013), (.97, .008), (.9, .002), (.84, -.006)]
    th = np.linspace(0, 2 * np.pi, nt, endpoint=False); P = []
    fw = np.cos(th); up = np.sin(th)                                             # fw: verso il viso, up: verso l'alto
    ou = up * .030 * (1 + .05 * up) ; of = fw * (.0165 + .004 * up) - .002 * up  # contorno a uovo, più largo in alto
    lob = np.clip(-up - .72, 0, 1) / .28                                          # lobo: niente pieghe
    front = np.clip(fw, 0, 1) ** 1.5 * np.clip(1 - np.abs(up) * .5, 0, 1)
    for r, h in prof:
        hh = h * (1 - .8 * front) * (1 - .25 * lob) + .006 * np.clip(r, 0, 1) * np.clip(-fw, 0, 1)
        if .4 < r < .8: hh = hh * (1 - .5 * lob) + .004 * lob
        P.append(np.stack([hh, ou * r, of * r], 1))
    P = np.array(P).reshape(-1, 3); a = np.radians(-7); y = P[:, 1] * np.cos(a) - P[:, 2] * np.sin(a) * -1; z = P[:, 2] * np.cos(a) - P[:, 1] * np.sin(-a)
    c = np.array([0, 1.514, -.034]); sk = s.vertices[(s.vertices[:, 0] * sg > .04)]; from scipy.spatial import cKDTree
    k = cKDTree(sk[:, 1:]); d, ix = k.query(np.stack([c[1] + y, c[2] + z], 1), k=6); base = np.abs(sk[ix][:, :, 0]).max(1)
    b0 = np.abs(sk[k.query(c[1:])[1], 0]); base = np.where(P[:, 0] > .009, b0 + (base - b0) * .5, base)
    v = np.stack([sg * (base + P[:, 0]), c[1] + y, c[2] + z], 1); n = len(prof); f = []
    for i in range(n - 1):
        for j in range(nt):
            q, r_ = i * nt + j, i * nt + (j + 1) % nt; f += [[q, r_, r_ + nt], [q, r_ + nt, q + nt]]
    m = trimesh.Trimesh(v, f, process=True); m.fix_normals(); return m
s = trimesh.util.concatenate([s, ear(-1), ear(1)])
print('risultato', len(s.faces), 'facce', s.bounds.round(3).tolist()); s.visual = trimesh.visual.ColorVisuals(); s.export(OUT)

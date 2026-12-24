#!/usr/bin/env python3
"""Costruisce ../skull.bin e ../skull.json: ossa del cranio (BodyParts3D 3.0, mesh intere, non semplificate), denti e
ossicini (dallo Scheletro 3D), ombre di contatto, regioni delle fosse, suture calcolate dal contatto fra le ossa,
punti di repere agganciati alla superficie e misura delle aperture.

Uso:  python -I build_skull.py <cartella con i 23 FMA*.stl> <extra.json di extract_extra.mjs>
STL:  https://raw.githubusercontent.com/Kevin-Mattheus-Moerman/BodyParts3D/f0eeb6e/assets/BodyParts3D_data/stl/<FMA...>.stl
Serve: numpy scipy scikit-image trimesh rtree embreex
"""
import sys, os, json
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import numpy as np, trimesh
from scipy.spatial import cKDTree
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import dijkstra, connected_components
from places import B, P, SUT
import canal as C
STL, EXTRA = sys.argv[1:3]
X0 = -.7
order = [k for v in B.values() for k in v]
M = {}
for k in order:
    m = trimesh.load(f'{STL}/{k}.stl'); m.merge_vertices(); M[k] = m
C.use(M)
ex = json.load(open(EXTRA))
E = {k: trimesh.Trimesh(np.array(v['v']), np.array(v['f']).reshape(-1, 3), process=False) for k, v in ex.items()}
rep = []

# ---------- ombre di contatto ----------
i = np.arange(64) + .5; ph = np.arccos(np.sqrt(1 - i / 64)); th = np.pi * (1 + 5 ** .5) * i
D = np.stack([np.cos(th) * np.sin(ph), np.sin(th) * np.sin(ph), np.cos(ph)], 1)
full = trimesh.util.concatenate(list(M.values()))
def ao(m, scene, mx=14.):
    v, n = m.vertices, m.vertex_normals; a = np.where(np.abs(n[:, :1]) < .7, [[1, 0, 0]], [[0, 1, 0]]); b = np.cross(n, a); b /= np.linalg.norm(b, axis=1)[:, None]; c = np.cross(n, b); o = np.zeros(len(v))
    for d in D:
        loc, ir, _ = scene.ray.intersects_location(v + n * .08, b * d[0] + c * d[1] + n * d[2], multiple_hits=False); o[ir] += np.clip(1 - np.linalg.norm(loc - v[ir], axis=1) / mx, 0, 1)
    return 1 - o / 64

# ---------- regioni delle fosse craniche (faccia interna della base) ----------
def interp(pts, x):
    pts = sorted(pts); return np.interp(x, [p[0] for p in pts], [p[1] for p in pts])
def fossa(m, key):
    """1 anteriore, 2 media, 3 posteriore, 0 altro. Confini: margine posteriore della piccola ala + solco del chiasma; margine superiore della rocca + dorso della sella."""
    v, n = m.vertices, m.vertex_normals; r = np.zeros(len(v), 'uint8')
    if key not in B['frontal'] + B['ethmoid'] + B['sphenoid'] + B['temporal'] + B['occipital'] + B['parietal']: return r
    # interna = dal vertice si vede un punto del volume cerebrale senza ostacoli
    seen = np.zeros(len(v), bool)
    for c in [(-.7, -90, 1580), (-.7, -140, 1575), (-.7, -40, 1560), (-30, -100, 1560), (30, -100, 1560), (-25, -50, 1535), (25, -50, 1535), (-.7, -80, 1530), (-38, -115, 1535), (37, -115, 1535)]:
        d = np.array(c) - v; L = np.linalg.norm(d, axis=1); d /= L[:, None]; f = (d * n).sum(1) > .02
        loc, ir, _ = full.ray.intersects_location(v[f] + n[f] * .1, d[f], multiple_hits=False); far = np.full(f.sum(), 1e9); far[ir] = np.linalg.norm(loc - v[f][ir], axis=1)
        w = np.where(f)[0]; seen[w[far > L[f] - 1]] = True
    ax = np.abs(v[:, 0] - X0); y, z = v[:, 1], v[:, 2]
    ya = interp([(0, -121), (9, -120), (12.7, -116.3), (17, -121), (24, -126.8), (33, -131), (42, -135.5), (60, -140)], ax)      # davanti a questa linea: fossa anteriore
    yp = interp([(0, -106), (6.9, -105.5), (12.5, -102.5), (20, -97), (30, -90), (37, -84.5), (47, -79), (58, -72), (70, -66)], ax)  # dietro a questa linea: fossa posteriore
    top = 1565 - (y + 180) / 9 * 1.0
    ins = seen & (z < top + 2)
    r[ins & (y < ya)] = 1; r[ins & (y >= ya) & (y <= yp)] = 2; r[ins & (y > yp)] = 3
    r[(r == 3) & (z > (1522 if key in B['occipital'] else 1531))] = 0                                    # sopra il solco del seno trasverso: volta (fossa cerebrale)
    r[(r == 2) & (z > 1552)] = 0
    if key in B['frontal']: r[r != 1] = 0
    if key in B['occipital']: r[r != 3] = 0
    return r

# ---------- punti di repere ----------
sc = {k: trimesh.proximity.ProximityQuery(m) for k, m in M.items()}
def near(ks, p):
    best = None
    for k in ks:
        q, d, f = sc[k].on_surface([p]);
        if best is None or d[0] < best[1]: best = (q[0], d[0], k, M[k].face_normals[f[0]])
    return best
r1 = lambda a: [round(float(x), 2) for x in a]
mir = lambda p: np.array([2 * X0 - p[0], p[1], p[2]])
LM = {}
for id_, spec in P.items():
    ty, bone, p = spec[0], spec[1], np.array(spec[2], float); mid = ty.endswith('1'); ty = ty.rstrip('1'); bs = B[bone]; o = dict(t=ty, b=bone, p=[], n=[], k=[])
    for side in ([0] if mid else [0, 1]):
        ks = bs if mid else [bs[min(side, len(bs) - 1)]]; q = p if side == 0 else mir(p)
        if ty == 'hole':
            a, b = np.array(spec[2], float), np.array(spec[3], float)
            if side: a, b = mir(a), mir(b)
            c = C.canal(a, b, R=3 if id_ == 'sphenopalatine' else 9 if id_ in ('iof', 'jugularForamen', 'pterygomaxillary', 'sof') else 5.5 if id_ != 'foramenMagnum' else 20)
            if not c['open']:
                if id_ == 'sphenopalatine': c = C.canal(a, b, R=6)
            if not c['open']:
                rep.append(f'{id_} {side}: NON APERTO'); o['p'].append(r1((a + b) / 2)); o['n'].append(r1((a - b) / np.linalg.norm(a - b))); o['k'].append(ks[0]); continue
            pa = c['path']; pa = pa[np.unique(np.linspace(0, len(pa) - 1, 12).astype(int))]; o.setdefault('r', []).append(c['r']); o.setdefault('path', []).append([r1(x) for x in pa])
            mk = np.array(c['neck']) if len(spec) < 5 else np.array(spec[4]) if side == 0 else mir(spec[4]); o['p'].append(r1(mk)); o['n'].append(r1((a - b) / np.linalg.norm(a - b))); o['k'].append(ks[0]); rep.append(f"{id_} {'RL'[side]}: aperto, raggio {c['r']} mm, collo {c['neck']}")
        elif ty == 'vol':
            rd = np.array(spec[3]); g = np.random.default_rng(1).normal(size=(400, 3)); g /= np.linalg.norm(g, axis=1)[:, None]; ins = M[ks[0]].contains(q + g * rd).mean(); rep.append(f'{id_} {side}: volume, {ins:.0%} della superficie dentro osso'); o['p'].append(r1(q)); o['n'].append([0, 0, 1]); o['k'].append(ks[0]); o['rad'] = r1(rd)
        elif ty == 'air':
            g = np.random.default_rng(2).normal(size=(500, 3)); g = q + g / np.linalg.norm(g, axis=1)[:, None] * np.random.default_rng(3).uniform(0, 3.5, 500)[:, None]; g[0] = q
            if near(order, q)[1] < 1 or any(M[k].contains([q])[0] for k in order):   # troppo vicino a una parete: il punto libero più ampio entro 3,5 mm
                w = np.array([0 if any(M[k].contains([x])[0] for k in near_b) else near(near_b, x)[1] for near_b in [[k for k in order if (M[k].bounds[0] < q + 6).all() and (M[k].bounds[1] > q - 6).all()]] for x in g[:160]]); q = g[int(np.argmax(w))]
            s, d, k, n = near(order, q); ins = bool(M[k].contains([q])[0]); rep.append(f'{id_} {side}: aria, distanza {d:.1f} mm da {k}' + (' DENTRO OSSO' if ins else '')); o['p'].append(r1(q)); o['n'].append([0, 0, 1]); o['k'].append(ks[0]); o.setdefault('d', []).append(round(float(d), 1))
        else:
            s, d, k, n = near(ks, q)
            if d > (2.5 if side == 0 else 4): rep.append(f'{id_} {side}: LONTANO {d:.1f} mm  {r1(q)} -> {r1(s)}')
            o['p'].append(r1(s)); o['n'].append(r1(n)); o['k'].append(k); o.setdefault('d', []).append(round(float(d), 1))
    LM[id_] = o

# ---------- suture: punti di contatto fra le ossa → percorso più lungo → linea ----------
def suture(a, b, flt, tol=1.7):
    va = np.concatenate([M[k].vertices for k in a]); na = np.concatenate([M[k].vertex_normals for k in a]); vb = np.concatenate([M[k].vertices for k in b]); nb = np.concatenate([M[k].vertex_normals for k in b])
    d, j = cKDTree(vb).query(va); s = d < tol; p = (va[s] + vb[j[s]]) / 2; n = na[s] + nb[j[s]]; n /= np.linalg.norm(n, axis=1)[:, None] + 1e-9
    if flt: x, y, z = p.T; f = eval(flt); p, n = p[f], n[f]
    # solo i punti visibili dall'esterno (la normale media trova campo libero)
    c = np.array([X0, -85, 1545]); out = p - c; out /= np.linalg.norm(out, axis=1)[:, None]; best = np.zeros(len(p), bool)
    for dirs in (n, out):
        loc, ir, _ = full.ray.intersects_location(p + dirs * 1.2, dirs, multiple_hits=False); f = np.ones(len(p), bool); f[ir] = np.linalg.norm(loc - p[ir], axis=1) > 25; best |= f
    return p[best]
def line(p, link=7.):
    _, u = np.unique(np.round(p / 1.2), axis=0, return_index=True); p = p[u]; t = cKDTree(p); pr = t.query_pairs(link, output_type='ndarray'); w = np.linalg.norm(p[pr[:, 0]] - p[pr[:, 1]], axis=1) ** 1.6 + .01
    g = coo_matrix((w, (pr[:, 0], pr[:, 1])), (len(p),) * 2).tocsr(); g = g + g.T; nc, lab = connected_components(g); big = np.argmax(np.bincount(lab)); ix = np.where(lab == big)[0]
    gg = g[ix][:, ix]; d = dijkstra(gg, indices=0); a = np.argmax(d); d, pre = dijkstra(gg, indices=a, return_predecessors=True); e = np.argmax(d); path = [e]
    while path[-1] != a: path.append(pre[path[-1]])
    q = p[ix][path]; s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))]; n = max(4, int(s[-1] / 2.2)); t2 = np.linspace(0, s[-1], n); r = np.stack([np.interp(t2, s, q[:, i]) for i in range(3)], 1)
    return r, len(ix) / len(p), s[-1]
SL = {}
# suture che si vedono da fuori: la linea è portata sulla faccia esterna, dove il primo osso incontrato da un raggio cambia da a a b
FUORI = ('coronal', 'sagittal', 'lambdoid', 'squamous', 'parietomastoid', 'occipitomastoid', 'sphenofrontal', 'sphenoparietal', 'sphenosquamosal', 'frontozygomatic', 'zygomaticomaxillary')
KS = list(M); TUTTO = trimesh.util.concatenate([M[k] for k in KS]); LAB = np.concatenate([np.full(len(M[k].faces), i) for i, k in enumerate(KS)])
def esterna(r, a, b):
    r = np.asarray(r, float); n = r - np.array([-.7, -92, 1545.]); n /= np.linalg.norm(n, axis=1)[:, None]; t = np.gradient(r, axis=0); t = np.stack([np.convolve(np.pad(t[:, i], 2, 'edge'), np.ones(5) / 5, 'valid') for i in range(3)], 1); sd = np.cross(n, t); sd /= np.linalg.norm(sd, axis=1)[:, None] + 1e-9
    S_ = np.arange(-13, 13.01, .4); out = []; ia = [KS.index(k) for k in a]; ib = [KS.index(k) for k in b]
    for p, nn, s_ in zip(r, n, sd):
        o = p + S_[:, None] * s_ + nn * 45; f = TUTTO.ray.intersects_first(o, np.repeat(-nn[None], len(o), 0)); l = np.where(f >= 0, LAB[f], -1); ha = np.isin(l, ia); hb = np.isin(l, ib); q = [i for i in range(len(S_) - 1) if (ha[i] and hb[i + 1]) or (hb[i] and ha[i + 1])]
        if not q: continue
        i = min(q, key=lambda i: abs(S_[i])); tri = TUTTO.triangles[f[i]]; m = np.cross(tri[1] - tri[0], tri[2] - tri[0]); h = o[i] - nn * (np.dot(o[i] - tri[0], m) / np.dot(nn, m)); out.append(h + s_ * .2)
    return np.array(out)
for id_, (a, b, flt, *tol) in SUT.items():
    p = suture(a, b, flt, *tol)
    if len(p) < 4: rep.append(f'sutura {id_}: SOLO {len(p)} punti'); continue
    r, fr, L = line(p, 9. if tol else 7.)
    dd = cKDTree(np.concatenate([M[k].vertices for k in a + b])).query(r)[0]; 
    if id_.rstrip('RL') in FUORI:
        e = esterna(r, a, b)
        if len(e) >= max(3, .4 * len(r)):
            g = np.linalg.norm(np.diff(e, axis=0), axis=1); keep = np.r_[True, g < 25]; r = e[keep]; rep.append(f'  {id_}: portata sulla faccia esterna, {len(r)}/{len(dd)} punti')
        else: rep.append(f'  {id_}: linea esterna non trovata ({len(e)}/{len(r)})')
    SL[id_] = [r1(x) for x in r]; rep.append(f'sutura {id_}: {len(p)} punti, usati {fr:.0%}, lunga {L:.0f} mm, scarto max {dd.max():.1f}')
# metopica: chiusa nell'adulto, linea mediana sulla superficie esterna del frontale (indicata)
v = M['FMA52734']; zz = np.linspace(1541, 1630, 40); org = np.stack([np.full(40, X0), np.full(40, -260.), zz], 1); tgt = np.array([X0, -100, 1560]); di = tgt - org; di /= np.linalg.norm(di, axis=1)[:, None]
loc, ir, _ = v.ray.intersects_location(org, di, multiple_hits=False); q = loc[np.argsort(ir)]; SL['metopic'] = [r1(x) for x in q]

# ---------- scrittura ----------
alls = {**M, **E}; mn = np.min([m.bounds[0] for m in alls.values()], 0); mx = np.max([m.bounds[1] for m in alls.values()], 0); s = (mx - mn) / 65535
buf = b''; parts = []; cen = {}
for k, m in alls.items():
    v = np.round((m.vertices - mn) / s).astype('<u2'); f = m.faces.astype('<u2'); assert len(v) < 65536
    a = np.clip(ao(m, full if k in M else m) * 255, 0, 255).astype('u1'); g = fossa(m, k) if k in M else np.zeros(len(v), 'u1')
    raw = v.tobytes() + f.tobytes() + a.tobytes() + g.tobytes(); raw += b'\0' * (-len(raw) % 4); nm = next((n for n, l in B.items() if k in l), 'tooth' if 'ZA_L_' in k or 'ZA_U_' in k else 'ossicle')
    parts.append(dict(id=k, bone=nm, v=len(v), f=len(f), off=len(buf), c=r1(m.bounds.mean(0)))); buf += raw
open(f'{HERE}/../skull.bin', 'wb').write(buf)
json.dump(dict(min=mn.tolist(), scale=s.tolist(), parts=parts, lm=LM, sut=SL), open(f'{HERE}/../skull.json', 'w'), separators=(',', ':'))
print('\n'.join(rep)); print('MB', len(buf) / 1e6, 'triangoli', sum(p['f'] for p in parts), 'punti', len(LM))

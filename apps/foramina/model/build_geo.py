#!/usr/bin/env python3
"""Costruisce ../geo.json e ../props.bin del film dei fori: canali riaperti, percorsi di nervi e vasi, organi di contesto.

Uso:  python build_geo.py <za.json di extract_za.mjs>        (numpy scipy trimesh embreex rtree)
- registra la testa di Z-Anatomy sul cranio di apps/cranium (similitudine, ICP sulle ossa comuni);
- fa passare ogni percorso di spec.py per il suo foro e lo scosta dall'osso dove lo toccherebbe;
- aggiunge i rami finali presi dalle mesh dei nervi (linea centrale per livelli di distanza geodetica);
- misura ogni percorso: tratti che cadono dentro l'osso fuori dai canali (il resoconto deve restare vuoto).
"""
import sys, os, json
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import numpy as np, trimesh
import trimesh.ray.ray_pyembree as rp
from scipy.interpolate import CubicSpline
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import dijkstra, connected_components
from scipy.spatial import cKDTree
from spec import X0, HOLES, CARVE, PATHS, PROPS, SUBDIV
CR = os.path.join(HERE, '../../cranium/')
J = json.load(open(CR + 'skull.json')); buf = open(CR + 'skull.bin', 'rb').read(); BONE = {p['id']: p['bone'] for p in J['parts']}
M = {}
for p in J['parts']:
    q = np.frombuffer(buf, np.uint16, p['v'] * 3, p['off']).reshape(-1, 3); f = np.frombuffer(buf, np.uint16, p['f'] * 3, p['off'] + p['v'] * 6).reshape(-1, 3)
    M[p['id']] = trimesh.Trimesh(np.array(J['min']) + q * np.array(J['scale']), f, process=False)
Z = json.load(open(sys.argv[1]))
for z in Z.values(): v = np.array(z['v']).reshape(-1, 3); z['v'] = np.c_[v[:, 0], -v[:, 2], v[:, 1]]; z['f'] = np.array(z['f']).reshape(-1, 3)

# ---------- registrazione Z-Anatomy → cranio ----------
tgt = np.vstack([m.triangles_center for k, m in M.items() if not k.startswith('ZA') and BONE[k] not in ('mandible', 'hyoid')]); T0 = cKDTree(tgt)
src = np.vstack([z['v'] for z in Z.values() if z['en'] in ('Sphenoid bone', 'Temporal bone', 'Occipital bone', 'Frontal bone', 'Maxilla', 'Zygomatic bone', 'Parietal bone')])
S, t = .9675 * np.eye(3), np.array([-.9, -97.7, -11.8])
for _ in range(60):
    q = src @ S.T + t; d, i = T0.query(q); w = d < np.quantile(d, .8); a, b = src[w], tgt[i[w]]; ma, mb = a.mean(0), b.mean(0)
    U, s, Vt = np.linalg.svd((b - mb).T @ (a - ma)); D = np.diag([1, 1, np.linalg.det(U @ Vt)]); S = (s * np.diag(D)).sum() / ((a - ma) ** 2).sum() * U @ D @ Vt; t = mb - S @ ma
d = T0.query(src @ S.T + t)[0]; print('registrazione: scala %.4f, scarto mediano %.2f mm' % (np.linalg.det(S) ** (1 / 3), np.median(d)))
def zmesh(k):
    m = k.startswith('~'); z = Z[k.lstrip('~')]; v = z['v'] @ S.T + t; f = z['f']
    if m: v = v * [-1, 1, 1] + [2 * X0, 0, 0]; f = f[:, ::-1]
    return v, f

# ---------- osso: dentro/fuori e distanza ----------
SK = {k: m for k, m in M.items() if not k.startswith('ZA') and BONE[k] != 'hyoid'}
RI = {k: rp.RayMeshIntersector(m) for k, m in SK.items()}
def inside(P):
    out = np.full(len(P), '', object)
    for k, m in SK.items():
        w = ((P > m.bounds[0]) & (P < m.bounds[1])).all(1)
        if not w.any(): continue
        c = np.zeros(w.sum(), int)
        for d in ([.013, .021, 1], [1, .017, .011], [.02, 1, .013]): c += np.bincount(RI[k].intersects_id(P[w], np.tile(np.array(d) / np.linalg.norm(d), (w.sum(), 1)), multiple_hits=True)[1], minlength=w.sum()) % 2
        out[np.flatnonzero(w)[c >= 2]] = BONE[k]
    return out
TS = cKDTree(np.vstack([trimesh.sample.sample_surface(m, int(m.area * 8), seed=1)[0] for m in SK.values()]))
def carved(P, grow=0.):
    """distanza dall'asse del canale più vicino meno il suo raggio (negativa = dentro il canale)"""
    P = np.c_[X0 - np.abs(P[:, 0] - X0), P[:, 1:]]; b = np.full(len(P), 1e9)
    for _, _, pts, r in CARVE:
        for a, c in zip(np.array(pts[:-1], float), np.array(pts[1:], float)):
            u = c - a; k = np.clip((P - a) @ u / (u @ u), 0, 1); b = np.minimum(b, np.linalg.norm(P - a - k[:, None] * u, axis=1) - r)
    return b

# ---------- curve ----------
def dense(p, step=.8):
    p = np.array(p, float)
    if len(p) == 2: q = np.linspace(p[0], p[1], 60)
    else:
        d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1) ** .5)]; q = CubicSpline(d, p)(np.linspace(0, d[-1], 1200))
        # la spline cubica può sporgere: si resta entro 1,5 mm dalla spezzata
    s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))]; n = max(3, int(round(s[-1] / step)) + 1)
    return np.array([np.interp(np.linspace(0, s[-1], n), s, q[:, a]) for a in range(3)]).T
def relax(q, r, bone):
    """scosta dall'osso i punti fuori dai canali"""
    q = q.copy(); q0 = q.copy()
    for it in range(60):
        c = carved(q); free = c > -.15; d, i = TS.query(q); ins = inside(q); sg = np.where(ins != '', -1., 1.); need = (r + .15) - d * sg; mv = free & (need > .05)
        if bone: mv &= ins != bone; mv &= ~((ins == '') & np.isin(np.arange(len(q)), np.flatnonzero(ins == bone) + 1)) 
        if not mv.any(): break
        g = (q - TS.data[i]) * sg[:, None]; g /= np.linalg.norm(g, axis=1)[:, None] + 1e-9; st = np.zeros_like(q); st[mv] = g[mv] * np.clip(need[mv], 0, .5)[:, None]
        st[1:-1] = .25 * st[:-2] + .5 * st[1:-1] + .25 * st[2:]; st[mv] = np.where(np.abs(st[mv]) > 0, st[mv], 0); st[0] = 0; q = q + st
        l = q.copy(); l[1:-1] = .25 * q[:-2] + .5 * q[1:-1] + .25 * q[2:]; k = (np.linalg.norm(q - q0, axis=1) > .02) ; q[k] = l[k]
    return q
def length(q): return float(np.linalg.norm(np.diff(q, axis=0), axis=1).sum())

# ---------- linea centrale delle mesh dei nervi ----------
def skel(v, f, seed, step=2.2):
    u, inv = np.unique(np.round(v, 2), axis=0, return_inverse=True); v = u; f = inv.ravel()[f]; e = np.vstack([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]]); w = np.linalg.norm(v[e[:, 0]] - v[e[:, 1]], axis=1) + 1e-6; n = len(v); A, B, W = list(e[:, 0]), list(e[:, 1]), list(w)
    lab = connected_components(coo_matrix((w, (e[:, 0], e[:, 1])), (n, n)), False)[1]; s0 = int(np.argmin(np.linalg.norm(v - np.array(seed), axis=1))); done = {lab[s0]}
    while len(done) < lab.max() + 1:
        ins = np.isin(lab, list(done)); dd, i = cKDTree(v[ins]).query(v[~ins]); j = int(np.argmin(dd))
        if dd[j] > 12: break
        A.append(np.flatnonzero(~ins)[j]); B.append(np.flatnonzero(ins)[i[j]]); W.append(dd[j] + 1e-6); done.add(lab[A[-1]])
    g = coo_matrix((W, (A, B)), (n, n)); D = dijkstra(g, False, s0); ok = np.isfinite(D); lev = np.where(ok, np.floor(np.where(ok, D, 0) / step), -1).astype(int); same = (lev[g.row] == lev[g.col]) & (lev[g.row] >= 0)
    cl = connected_components(coo_matrix((np.ones(same.sum()), (g.row[same], g.col[same])), (n, n)), False)[1]; N = {}
    for q in np.unique(cl[ok]): i = np.flatnonzero((cl == q) & ok); N[q] = (v[i].mean(0), lev[i[0]], D[i].mean())
    par = {}
    for a, b in zip(g.row, g.col):
        x, y = cl[a], cl[b]
        if x == y or x not in N or y not in N: continue
        if N[x][1] > N[y][1]: x, y = y, x
        if N[y][1] > N[x][1]: par.setdefault(y, {}); par[y][x] = par[y].get(x, 0) + 1
    ch = {}
    for y, q in par.items(): ch.setdefault(max(q, key=q.get), []).append(y)
    return N, ch
def branches(mesh, seed, end, box=1432, minlen=5):
    """rami della mesh oltre il nodo più vicino alla fine del percorso principale → [(d0, punti)]"""
    v, f = zmesh(mesh); N, ch = skel(v, f, seed); ks = list(N); k0 = ks[int(np.argmin([np.linalg.norm(N[k][0] - end) for k in ks]))]
    dep = {}; order = []; st = [k0]
    while st: a = st.pop(); order.append(a); st += ch.get(a, [])
    for a in reversed(order): dep[a] = 1 + max([dep[b] for b in ch.get(a, [])] or [0])
    out = []; st = [(k0, None, 0.)]
    while st:
        x, pr, d0 = st.pop(); L = [end] if pr is None else [N[pr][0]]; d = d0; first = True
        while x is not None:
            p = N[x][0]
            if p[2] < box: break
            if not (first and pr is None): d += np.linalg.norm(p - L[-1]); L.append(p)
            first = False; cs = sorted(ch.get(x, []), key=lambda b: -dep[b]); st += [(b, x, d) for b in cs[1:] if dep[b] >= 2]; x = cs[0] if cs else None
        if len(L) > 2:
            L = np.array(L); L[1:-1] = .25 * L[:-2] + .5 * L[1:-1] + .25 * L[2:]
            if length(L) >= minlen: out.append((d0, L))
    return out

G = dict(x0=X0, holes=HOLES, carve=[], paths={}, props={})
for id_, bones, pts, r in CARVE:
    G['carve'].append(dict(h=id_, b=bones, p=pts, r=r))
R2 = lambda q: [round(float(x), 2) for x in np.asarray(q).ravel()]; bad = []
for id_, S_ in PATHS.items():
    r = S_['r']; bone = S_.get('bone'); q = relax(dense(S_['p']), r, bone); L = length(q); br = [dict(d=0, r=r, p=q)]
    for e in S_.get('extra', []):
        x = relax(dense(e['p']), e.get('r', r * .7), bone); 
        # distanza di partenza: dove il ramo si stacca dal tronco (o un anticipo, se vi confluisce)
        if 'd0' in e: d0 = e['d0']
        elif id_ == 'olf': d0 = 0
        elif e.get('lead'): d0 = max(0., float(np.r_[0, np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))][int(np.argmin(np.linalg.norm(q - x[-1], axis=1)))]) - length(x))
        else:
            c = [(np.linalg.norm(b['p'] - x[0], axis=1), b) for b in br]; m = min(c, key=lambda o: o[0].min()); i = int(m[0].argmin()); d0 = m[1]['d'] + length(m[1]['p'][:i + 1])
            if e.get('join') or m[0].min() > .3: x = np.vstack([m[1]['p'][i], x])
        br.append(dict(d=d0, r=e.get('r', r * .7), p=x))
    if S_.get('tree'):
        mesh, seed, _ = S_['tree']
        for d0, x in branches(mesh, seed, q[-1]):
            s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(x, axis=0), axis=1))]; x = np.array([np.interp(np.arange(0, s[-1] + .01, 1.4), s, x[:, a]) for a in range(3)]).T; br.append(dict(d=L + d0, r=max(.3, r * .62), p=x))
    if S_.get('dental'):   # un filo dal canale all'apice di ogni dente inferiore destro (le radici puntano in basso)
        for k, m in M.items():
            if BONE[k] == 'tooth' and k.startswith('ZA_L') and m.centroid[0] < X0:
                a = m.vertices[np.argsort(m.vertices[:, 2])[:12]].mean(0); i = int(np.linalg.norm(q - a, axis=1).argmin()); x = dense([q[i], (q[i] + a) / 2 + [0, .6, -.6], a + [0, 0, 1.2]]); br.append(dict(d=length(q[:i + 1]), r=.3, p=x))
    # controllo: tratti nell'osso fuori dai canali (tronco e rami disegnati)
    for n, b in enumerate(br[:1 + len(S_.get('extra', []))]):
        ins = inside(b['p']); c = carved(b['p']); w = (ins != '') & (c > 0) & (ins != (bone or '-'))
        if w.any(): bad.append((id_, n, int(w.sum()), sorted(set(ins[w])), R2(b['p'][np.flatnonzero(w)[0]])))
    k = np.sum((inside(q) == bone) & (carved(q) > 0)) if bone else 0
    G['paths'][id_] = dict(t=S_['t'], flow=S_['flow'], src=S_['src'], r=r, len=round(L, 1), b=[dict(d=round(b['d'], 1), r=b['r'], p=R2(b['p'])) for b in br]); 
    if k: G['paths'][id_]['bone'] = bone
    print('%-8s %5.0f mm, rami %2d%s' % (id_, L, len(br), f', {k} punti nel canale osseo ({bone})' if k else ''))
print('TRATTI NELL\'OSSO:' if bad else 'nessun percorso attraversa l\'osso fuori dai canali'); [print('  ', b) for b in bad]

# ---------- il percorso passa per il suo foro? distanza minima dal centro ----------
W = json.load(open(os.path.join(HERE, 'passes.json')))
for h, ids in W.items():
    c = np.array(HOLES[h]['p']); print('%-18s' % h, ', '.join('%s %.1f' % (i, min(np.linalg.norm(np.array(b['p']).reshape(-1, 3) - c, axis=1).min() for b in G['paths'][i]['b'])) for i in ids))

# ---------- organi ----------
blob = b''; tot = 0
for name, ks in PROPS.items():
    V, F, o = [], [], 0
    for k in ks: v, f = zmesh(k); V.append(v); F.append(f + o); o += len(v)
    m = trimesh.Trimesh(np.vstack(V), np.vstack(F), process=False); m.merge_vertices(); m.update_faces(m.nondegenerate_faces()); m.remove_unreferenced_vertices()
    n = SUBDIV.get(name, 0)
    if n:
        try: m = m.subdivide_loop(n)
        except Exception as e: print('  non suddivisa:', name, repr(e)[:80])
    if name in ('scm', 'mimic'): m.update_faces((m.triangles_center[:, 2] > 1436)); m.remove_unreferenced_vertices()
    lo, hi = m.bounds; sc = (hi - lo) / 65535; q = np.round((m.vertices - lo) / sc).astype('<u2'); fi = m.faces.astype('<u2'); assert len(q) < 65536
    G['props'][name] = dict(off=len(blob), v=len(q), f=len(fi), min=[round(float(x), 3) for x in lo], sc=[float('%.6g' % x) for x in sc]); blob += q.tobytes() + fi.tobytes(); tot += len(fi)
    if len(blob) % 4: blob += b'\0' * (4 - len(blob) % 4)
# bordo delle bocche dei canali riaperti: dove la parete del canale incontra la superficie dell'osso (a ogni angolo, dal fondo verso il centro)
def rims(hid, N=48):
    out = []
    for h, bs, pl, r in CARVE:
        if h != hid: continue
        q = dense(pl, .12); T = np.gradient(q, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; e = np.array([0, 0, 1.]) if abs(T[0][2]) < .9 else np.array([1., 0, 0]); A = []
        for t in T: e = e - t * (e @ t); e /= np.linalg.norm(e); A.append(e.copy())
        A = np.array(A); B = np.cross(T, A); th = np.arange(N) / N * 2 * np.pi; W = np.stack([q + r * 1.02 * (np.cos(t) * A + np.sin(t) * B) for t in th]); I = (inside(W.reshape(-1, 3)) != '').reshape(N, -1)
        for end in (0, 1):
            J = I[:, ::-1] if end else I; k = np.array([np.argmax(x) if x.any() and not x[0] else -1 for x in J]); ok = k >= 0
            if ok.mean() < .55: continue
            m = np.median(k[ok]); ok &= np.abs(k - m) * .12 < 2.6 * r + 1; k = np.interp(np.arange(N), np.arange(-N, 2 * N)[np.tile(ok, 3)], np.tile(k, 3)[np.tile(ok, 3)].astype(float))
            k = sum(np.roll(np.median([np.roll(k, d) for d in (-2, -1, 0, 1, 2)], 0), d) for d in (-1, 0, 1)) / 3; k = np.clip(np.round(k).astype(int), 0, len(q) - 1); L = np.stack([(W[j, ::-1] if end else W[j])[k[j]] for j in range(N)]); out.append((L, ok.mean()))
    return out
for hid, S in G['holes'].items():
    if hid in ('cribriform', 'incisive') or (HOLES[hid].get('contour')): continue
    R = rims(hid)
    print(f"bordo {hid:18s}", [f"{k:.0%} a {np.linalg.norm(L.mean(0) - np.array(S['p'])):.1f} mm, apertura {np.ptp(L @ np.array(S['n']) / np.linalg.norm(S['n'])):.1f}" for L, k in R])
    if R: S['rim'] = [np.round(L, 2).tolist() for L, _ in R]
open(os.path.join(HERE, '../props.bin'), 'wb').write(blob); json.dump(G, open(os.path.join(HERE, '../geo.json'), 'w'), separators=(',', ':'))
print('props.bin %d KB, %d triangoli; geo.json %d KB' % (len(blob) // 1024, tot, os.path.getsize(os.path.join(HERE, '../geo.json')) // 1024))

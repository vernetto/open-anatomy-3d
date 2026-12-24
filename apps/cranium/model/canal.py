"""Misura di un'apertura: passaggio più largo fra due punti nello spazio libero attorno alle ossa (raggio minimo e percorso)."""
import numpy as np
from scipy import ndimage as nd
from skimage.graph import route_through_array
_M = {}
def use(m): _M.update(m)
def canal(A, B, mg=6, h=.3, R=5.):
    A = np.array(A, float); B = np.array(B, float); lo = np.minimum(A, B) - mg; hi = np.maximum(A, B) + mg; n = np.ceil((hi - lo) / h).astype(int); wall = np.zeros(n, bool)
    for m in _M.values():
        t = m.triangles; t = t[((t.min(1) < hi) & (t.max(1) > lo)).all(1)]
        if not len(t): continue
        q = np.maximum(1, np.ceil(np.linalg.norm(t - np.roll(t, 1, 1), axis=2).max(1) / (h * .7)).astype(int))
        for k in np.unique(q):
            s = t[q == k]; i, j = np.meshgrid(np.arange(k + 1), np.arange(k + 1)); w = i + j <= k; a = (i[w] / k)[None, :, None]; b = (j[w] / k)[None, :, None]
            p = (s[:, 0][:, None] * (1 - a - b) + s[:, 1][:, None] * a + s[:, 2][:, None] * b).reshape(-1, 3); g = np.floor((p - lo) / h).astype(int); g = g[((g >= 0) & (g < n)).all(1)]; wall[tuple(g.T)] = True
    # il percorso deve stare in un corridoio di raggio R attorno al segmento A-B: niente giri da un'altra apertura
    gx = np.stack(np.meshgrid(*[lo[i] + (np.arange(n[i]) + .5) * h for i in range(3)], indexing='ij'), -1); u = B - A; tt = np.clip(((gx - A) @ u) / (u @ u), 0, 1); out = np.linalg.norm(gx - A - tt[..., None] * u, axis=-1) > R
    d = nd.distance_transform_edt(~wall) * h; d[out] = 0
    def snap(P):
        i = np.clip(((P - lo) / h).astype(int), 0, n - 1); sl = tuple(slice(max(0, x - 4), x + 5) for x in i); w = d[sl]; j = np.unravel_index(np.argmax(w), w.shape); return tuple(int(s.start + y) for s, y in zip(sl, j))
    ia, ib = snap(A), snap(B); a, b = 0., min(d[ia], d[ib])
    for _ in range(14):
        c = (a + b) / 2; l, _n = nd.label(d > c)
        if l[ia] and l[ia] == l[ib]: a = c
        else: b = c
    if a <= h * .6: return dict(open=False, r=0)
    p, _x = route_through_array(np.where(d > a * .98, 1 / (d + .05) ** 1.5, 1e6), ia, ib, fully_connected=True, geometric=True); p = np.array(p); dd = d[tuple(p.T)]; k = int(np.argmin(dd)); P = lo + (p + .5) * h
    return dict(open=True, r=round(float(a), 2), neck=np.round(P[k], 1).tolist(), path=P)

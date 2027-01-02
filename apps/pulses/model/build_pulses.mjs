/* Calcola dal modello il tratto di arteria che si palpa in ogni sede e lo porta sulla pelle: ../sites.js
   SITES.chiave = { r: [tappe], l: [tappe] }, tappa = [pelle x,y,z, normale x,y,z, arteria x,y,z]; metri, fronte = +z, destra del paziente = −x. Le tappe vanno dal cuore verso la periferia.
   Uso:  node build_pulses.mjs ../../landmarks/skin.glb ../../landmarks/deep.glb ../sites.js     (librerie: TOOLS=cartella, come pack.mjs) */
import { createRequire } from 'node:module'; import { pathToFileURL } from 'node:url'; import { readFileSync, writeFileSync } from 'node:fs';
const HERE = new URL('.', import.meta.url).pathname, tools = process.env.TOOLS || HERE + '../../procedures/tools/model/', rq = createRequire(tools + 'x.js'), imp = n => import(pathToFileURL(rq.resolve(n)));
const { NodeIO } = await imp('@gltf-transform/core'), { ALL_EXTENSIONS } = await imp('@gltf-transform/extensions'), { MeshoptDecoder } = await imp('meshoptimizer'); await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
async function read(f) { const out = {}; for (const n of (await io.read(f)).getRoot().listNodes()) { const m = n.getMesh(); if (!m) continue; const M = n.getWorldMatrix(), p = n.getParentNode(), id = n.getName() || p && p.getName() || 'skin', o = out[id] = out[id] || { v: [], f: [] }; for (const q of m.listPrimitives()) { const P = q.getAttribute('POSITION'), I = q.getIndices(), b = o.v.length, e = [0, 0, 0]; for (let i = 0; i < P.getCount(); i++) { P.getElement(i, e); o.v.push([0, 1, 2].map(j => M[j] * e[0] + M[4 + j] * e[1] + M[8 + j] * e[2] + M[12 + j])); } for (let i = 0; i < I.getCount(); i += 3) o.f.push([b + I.getScalar(i), b + I.getScalar(i + 1), b + I.getScalar(i + 2)]); } } return out; }
const K = Object.values(await read(process.argv[2]))[0], D = await read(process.argv[3]);
const { PT, WALL } = new Function(readFileSync(HERE + '../../landmarks/points.js', 'utf8') + '\n;return { PT, WALL };')();
const sub = (a, b) => a.map((x, i) => x - b[i]), add = (a, b, k = 1) => a.map((x, i) => x + b[i] * k), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], len = a => Math.hypot(...a), nor = a => { const l = len(a) || 1; return a.map(x => x / l); };
const avg = V => V.reduce((a, v) => add(a, v), [0, 0, 0]).map(x => x / V.length);
const ray = (p, d, M) => { d = nor(d); let best = 1e9; for (const [a, b, c] of M.f) { const A = M.v[a], e1 = sub(M.v[b], A), e2 = sub(M.v[c], A), h = cr(d, e2), q = dot(e1, h); if (Math.abs(q) < 1e-14) continue; const s = sub(p, A), u = dot(s, h) / q; if (u < 0 || u > 1) continue; const w = cr(s, e1), v = dot(d, w) / q; if (v < 0 || u + v > 1) continue; const t = dot(e2, w) / q; if (t > -.006 && t < best) best = t; } return best > .2 ? null : add(p, d, best); };
const FN = K.f.map(([a, b, c]) => [avg([K.v[a], K.v[b], K.v[c]]), cr(sub(K.v[b], K.v[a]), sub(K.v[c], K.v[a]))]);
const norm = p => { let n0, b = 1e9; for (const [c, n] of FN) { const d = len(sub(c, p)); if (d < b) { b = d; n0 = n; } } let s = [0, 0, 0]; for (const [c, n] of FN) if (len(sub(c, p)) < .012 && dot(n, n0) > 0) s = add(s, n); return nor(s); };
const near = (V, p) => { let b = 1e9, q; for (const v of V) { const d = len(sub(v, p)); if (d < b) { b = d; q = v; } } return q; };
/* sede: arteria destra, arteria sinistra, punto vicino (destra), direzione verso la pelle (destra; null = la pelle più vicina), mezza lunghezza in metri, tratto fra due quote y */
const A = (r, l, c, dir, half = .022, lim) => ({ r, l, c, dir, half, lim }), P = k => PT[k].slice(0, 3);
const S = {
  temp: A(910, 912, P('temp'), [-1, 0, .1], .016), fac: A(900, 904, [-.046, 1.447, .03], [-1, -.35, .5], .01), car: A(830, 833, [-.03, 1.402, -.01], [-.45, 0, 1], .02),
  sub: A(831, 834, [-.07, 1.35, .01], [-.15, 1, .55], .014), axi: A(1108, 1105, [-.15, 1.27, -.03], 'axi', .018), brm: A(1099, 1102, P('brachm'), null, .03), bra: A(1099, 1102, P('brach'), [0, -.1, 1], .018),
  rad: A(1079, 1081, P('radial'), [-.45, .1, 1], .02), snf: A(1079, 1081, P('radst'), null, .012), uln: A(1093, 1096, P('ulnar'), [.25, .1, 1], .018), aor: A(872, 872, P('aorta'), [0, 0, 1], .035),
  fem: A(1170, 1172, P('femor'), [-.15, -.1, 1], .018), pop: A(1156, 1163, P('popl'), [0, 0, -1], .026), tib: A(1152, 1154, P('ptib'), [1, 0, -.5], .018), ped: A(1124, 1127, [-.078, .05, .018], [0, 1, .5], .02), ata: A(1130, 1131, [-.072, .09, -.03], [0, .15, 1], .014)
};
/* punti in cui il piano perpendicolare all'asse taglia i triangoli del vaso */
const cut = (G, c, ax, t, R) => { const w = []; for (const f of G.f) for (let i = 0; i < 3; i++) { const a = G.v[f[i]], b = G.v[f[(i + 1) % 3]], u = dot(sub(a, c), ax) - t, v = dot(sub(b, c), ax) - t; if (u * v < 0) { const p = add(a, sub(b, a), u / (u - v)); if (len(sub(p, c)) < R) w.push(p); } } if (!w.length) return w; /* se il piano taglia due rami, resta quello più vicino all'asse */ const q = w.reduce((m, p) => { const g = e => len(sub(sub(e, c), ax.map(x => x * t))); return g(p) < g(m) ? p : m; }); return w.filter(p => len(sub(p, q)) < .014); };
const out = {};
for (const k in S) { const s = S[k]; out[k] = {};
  for (const side of k === 'aor' ? ['r'] : ['r', 'l']) { const m = side === 'l' ? -1 : 1, G = D['art:c' + s[side]], V = G.v, c0 = [s.c[0] * m, s.c[1], s.c[2]], q = near(V, c0), loc = V.filter(v => len(sub(v, q)) < s.half + .012), c = avg(loc.filter(v => len(sub(v, q)) < .008));
    /* asse del vaso: direzione principale dei vertici vicini */
    let ax = nor(sub(near(loc, add(c, [0, 1, 0], .03)), near(loc, add(c, [0, -1, 0], .03)))); for (let i = 0; i < 40; i++) { const C = avg(loc); let r = [0, 0, 0]; for (const v of loc) { const e = sub(v, C); r = add(r, e, dot(e, ax)); } ax = nor(r); } if (ax[1] > 0 && !['temp', 'car', 'fac'].includes(k) || ax[1] < 0 && ['temp', 'car', 'fac'].includes(k)) ax = ax.map(x => -x); if (k === 'sub' && ax[0] * m > 0) ax = ax.map(x => -x);
    const L = [], n = 9; for (let i = 0; i < n; i++) { const t = (i / (n - 1) * 2 - 1) * s.half, w = cut(G, c, ax, t, s.half + .012); if (w.length < 3) continue; const a = avg(w); let p;
      if (s.dir === 'axi') p = null; else p = s.dir ? ray(a, [s.dir[0] * m, s.dir[1], s.dir[2]], K) : near(K.v, a); L.push([p, a]); }
    /* ascella: la pelle del modello lì manca; il dito entra dal basso, e la pelle è stimata 12 mm sotto e dentro l'arteria */
    out[k][side] = L.filter(x => x[0] || s.dir === 'axi').map(([p, a]) => { let nn; if (!p) { nn = nor([.55 * m, -.8, .25]); p = add(a, nn, .012); } else nn = norm(p); return [...p, ...nn, ...a].map(x => +x.toFixed(4)); });
    const d = out[k][side].map(x => Math.round(len(sub(x.slice(0, 3), x.slice(6))) * 1000)), mm = out[k][side][out[k][side].length >> 1]; console.log(k, side, out[k][side].length, 'tappe; profondità mm', Math.min(...d), '–', Math.max(...d), 'centro', mm.slice(0, 3).join(' '), 'n', mm.slice(3, 6).join(' ')); } }
writeFileSync(process.argv[4], "/* Generato da model/build_pulses.mjs: non modificare a mano. Tappa = [pelle x,y,z, normale x,y,z, arteria x,y,z], in metri. */\nconst SITES = {\n" + Object.entries(out).map(([k, v]) => `  ${k}: ${JSON.stringify(v)}`).join(',\n') + '\n};\n');

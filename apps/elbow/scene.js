/* La scena del gomito: asse di flessione tra troclea e capitello, asse di prono-supinazione dal capitello del radio alla testa dell'ulna, tessuti piegati per pesi, legamenti e lesioni.
   Posa del modello: flessione 12°, supinazione 80°. Misure in metri; braccio destro, x negativa = fuori, z positiva = davanti. */
import '../guide/joint.js';
const { THREE, V } = JOINT, M4 = THREE.Matrix4, RAD = Math.PI / 180;
const C1 = V(-.203, 1.052, -.0425), C2 = V(-.230, 1.0577, -.0466), E = C1.clone().lerp(C2, .5), AX = C1.clone().sub(C2).normalize();
const B0 = V(-.2314, 1.0409, -.0425), B1 = V(-.2381, .82, -.0006), BX = B1.clone().sub(B0).normalize(), BL = B0.distanceTo(B1), F0 = 12, S0 = 80;
const ss = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); }, lerp = (a, b, t) => a + (b - a) * t;
const about = (o, ax, an) => new M4().makeTranslation(o.x, o.y, o.z).multiply(new M4().makeRotationAxis(ax, an)).multiply(new M4().makeTranslation(-o.x, -o.y, -o.z)), tr = (x, y, z) => new M4().makeTranslation(x, y, z);
/* ruota p di an attorno alla retta (o, ax) */
function rot(p, o, ax, an) { if (!an) return p; const x = p[0] - o.x, y = p[1] - o.y, z = p[2] - o.z, c = Math.cos(an), s = Math.sin(an), k = (ax.x * x + ax.y * y + ax.z * z) * (1 - c); p[0] = o.x + x * c + (ax.y * z - ax.z * y) * s + ax.x * k; p[1] = o.y + y * c + (ax.z * x - ax.x * z) * s + ax.y * k; p[2] = o.z + z * c + (ax.x * y - ax.y * x) * s + ax.z * k; return p; }
/* pesi: [quota sopra l'asse dove comincia la piega, dove è piena] in metri verso il basso; [tratto dell'avambraccio in cui cresce la rotazione] */
const W = { triM: [-.03, -.004], triL: [-.03, -.004], triO: [-.03, -.004], anconeus: [-.012, .02], skin: [-.036, .036], nUln: [-.02, .022] };
const U = { bicL: [-.06, .1], bicB: [-.06, .1], brachialis: null, triM: null, triL: null, triO: null, anconeus: null, sup: [0, .2], pt: [0, .42], fcu: [.5, 1], ecu: [.5, 1], fdp: [.4, 1], skin: [.05, .92], nUln: [.5, 1], aUln: [.45, 1], nAio: [.2, .9], brad: [.02, .7], aBra: [.0, .3], vBas: [.2, .9] };
const BELLY = { bicL: .34, bicB: .34, brachialis: .16, triM: .1, triL: .16, triO: .16 };
const SOFT = [], pts = {}, tmp = V();
function build(J) {
  const P = J.parts, vs = k => { const b = P[k].base, o = []; for (let i = 0; i < b.length; i += 3) o.push([b[i], b[i + 1], b[i + 2]]); return o; }, far = (L, f) => V(...L.reduce((a, p) => f(p) > f(a) ? p : a));
  const ul = vs('ulna'), ra = vs('radius');
  pts.med = V(-.1795, 1.0575, -.0452); pts.lat = V(-.2398, 1.0625, -.0515); pts.latA = V(-.2392, 1.0595, -.0475);
  pts.cor = far(ul.filter(p => p[1] > 1.034 && p[1] < 1.045 && p[2] > -.046), p => p[0]); pts.olm = far(ul.filter(p => p[1] > 1.049 && p[1] < 1.058 && p[2] < -.05), p => p[0]); pts.cre = far(ul.filter(p => p[1] > 1.016 && p[1] < 1.027), p => -p[0] - p[2] * .5);
  const hd = ra.filter(p => p[1] > 1.034); pts.head = V(...[0, 1, 2].map(i => hd.reduce((a, p) => a + p[i], 0) / hd.length));
  pts.ior = []; pts.iou = []; for (let i = 0; i < 18; i++) { const y = 1.0 - i * .0096, R = ra.filter(p => Math.abs(p[1] - y) < .005), Q = ul.filter(p => Math.abs(p[1] - y) < .005); let b = 9, r, q; for (const m of R) for (const n of Q) { const d = Math.hypot(m[0] - n[0], (m[1] - n[1]) * 2, m[2] - n[2]); if (d < b) { b = d; r = m; q = n; } } if (r) { pts.ior.push(V(r[0], y, r[2])); pts.iou.push(V(q[0], y, q[2])); } }
  J.retube('nUln', 150, .0017);
  for (const k in P) if (!['humerus', 'ulna', 'radius', 'hand', 'scapula'].includes(k)) soft(P[k]);
  const jag = (x, z) => .0022 * Math.sin(x * 900) + .0016 * Math.sin(x * 2100 + z * 700);
  J.split('humerus', 'humD', (x, y, z) => y < 1.081 + jag(x, z) - (z + .045) * .35);
  J.split('radius', 'radA', (x, y, z) => y > 1.0335 + jag(x, z) * .4 && x < -.2305 + jag(z, x) && z > -.0445); J.split('radius', 'radB', (x, y, z) => y > 1.0335 + jag(x, z) * .4 && z < -.0425);
  J.split('ulna', 'ole', (x, y, z) => y > 1.0528 + jag(x, z) * .5 + (z + .055) * .25);
  for (const [k, n] of [['uclA', 14], ['uclP', 12], ['uclT', 10], ['rcl', 12], ['lucl', 16], ['ann', 34]]) J.tube(k, 'lig', n); J.sheet('iom', 'lig', pts.ior.length); J.parts.iom.op0 = .75;
  const ball = (k, g, c, r) => { const q = new THREE.SphereGeometry(1, 28, 20), a = q.attributes.position.array, o = []; for (let i = 0; i < a.length; i += 3) o.push(c.x + a[i] * r[0], c.y + a[i + 1] * r[1], c.z + a[i + 2] * r[2]); const p = J.add(k, g, o, q.index.array); p.m.material.transparent = true; p.c = c; return p; };
  ball('caps', 'cart', V(-.2145, 1.0535, -.0445), [.0335, .0225, .0195]).op0 = .42; J.parts.caps.opHot = .62; soft(J.parts.caps, [-.02, .02], null); ball('burs', 'cart', V(-.2095, 1.0495, -.0668), [.0048, .0068, .0022]).op0 = .8;
  J.tube('gonU', 'cart', 2, 6); J.tube('gonF', 'cart', 2, 6);
}
function soft(p, w0, u0) { const n = p.n, b = p.base, k = p.k, w = w0 || W[k] || [-.028, .028], u = u0 !== undefined ? u0 : k in U ? U[k] : [.02, .78]; p.w = new Float32Array(n); p.u = new Float32Array(n); p.x = new Float32Array(n);
  const bin = {}, B = i => Math.round(b[i * 3 + 1] / .006); if (BELLY[k]) for (let i = 0; i < n; i++) { const q = bin[B(i)] = bin[B(i)] || [0, 0, 0]; q[0] += b[i * 3]; q[1] += b[i * 3 + 2]; q[2]++; } p.c2 = BELLY[k] ? new Float32Array(n * 2) : null;
  for (let i = 0; i < n; i++) { const x = b[i * 3], y = b[i * 3 + 1], z = b[i * 3 + 2], s = E.y - y; p.w[i] = ss(w[0], w[1], s); p.x[i] = ss(-.036, -.016, s); const t = ((x - B0.x) * BX.x + (y - B0.y) * BX.y + (z - B0.z) * BX.z) / BL; p.u[i] = k === 'pq' ? ss(-.243, -.26, x) : u ? ss(u[0], u[1], t) : 0; if (p.c2) { const q = bin[B(i)]; p.c2[i * 2] = q[0] / q[2]; p.c2[i * 2 + 1] = q[1] / q[2]; } } SOFT.push(p.k); }
function pose(J, c) {
  const f = -(c.f - F0) * RAD, r = -(S0 - c.r) * RAD, F = about(E, AX, f), R = about(B0, BX, r);
  const D = tr(0, .006 * c.sc, -.013 * c.sc).multiply(about(V(-.21, 1.08, -.045), AX, .3 * c.sc)), DI = tr(-.004 * c.dis, .019 * c.dis, -.03 * c.dis), PU = tr(BX.x * .0042 * c.pull, BX.y * .0042 * c.pull, BX.z * .0042 * c.pull);
  const FO = D.clone().multiply(DI).multiply(F), FR = FO.clone().multiply(PU).multiply(R); J.FO = FO; J.FR = FR; J.D = D;
  J.matrix('humD', D); J.matrix('ulna', FO); J.matrix('radius', FR); J.matrix('hand', FR);
  const rh = c.rh, r1 = Math.min(1, rh), r2 = Math.max(0, rh - 1); J.matrix('radA', FR.clone().multiply(tr(-.0012 * r1 - .006 * r2, -.0028 * r1 - .004 * r2, .001 * r1 + .006 * r2)).multiply(about(pts.head, V(0, 0, 1), .12 * r1 + .5 * r2))); J.matrix('radB', FR.clone().multiply(tr(.001 * r2, -.003 * r2, -.007 * r2)).multiply(about(pts.head, V(1, 0, 0), -.45 * r2)));
  const OL = tr(0, .013 * c.ole, -.004 * c.ole); J.matrix('ole', FO.clone().multiply(OL));
  const de = D.elements, bic = c.bic, bell = Math.max(0, Math.min(1, (c.f - 20) / 110));
  const mul = (o, e, w) => { const x = o[0], y = o[1], z = o[2]; o[0] = lerp(x, e[0] * x + e[4] * y + e[8] * z + e[12], w); o[1] = lerp(y, e[1] * x + e[5] * y + e[9] * z + e[13], w); o[2] = lerp(z, e[2] * x + e[6] * y + e[10] * z + e[14], w); };
  for (const k of SOFT) { const p = J.parts[k], tri = k[0] === 't' && BELLY[k], bi = k === 'bicL' || k === 'bicB', gain = (BELLY[k] || 0) * (tri ? 1 - bell : bell) + (bi ? .3 * bic : 0), pul = c.pull, rad = p.u;
    J.warp(k, (x, y, z, i, o) => { let w = p.w[i], u = rad[i], xx = p.x[i]; o[0] = x; o[1] = y; o[2] = z;
      if (p.c2 && gain) { const g = 1 + gain * ss(1.075, 1.14, y) * (1 - ss(1.19, 1.27, y)); o[0] = p.c2[i * 2] + (x - p.c2[i * 2]) * g; o[2] = p.c2[i * 2 + 1] + (z - p.c2[i * 2 + 1]) * g; }
      if (bi && bic > .001) { const y0 = 1.23; if (y < y0) { const y2 = y0 - (y0 - y) * (1 - .36 * bic); o[1] = y2; const up = y2 - y; o[0] += up * .16; w = ss(-.028, .028, E.y - y2); u = 0; xx = ss(-.036, -.016, E.y - y2); } }
      if (tri && c.ole > .001) { o[1] += .013 * c.ole * w; o[2] -= .004 * c.ole * w; }
      if (u && r) rot(o, B0, BX, r * u); if (u && pul) { o[0] += BX.x * .0042 * pul * u; o[1] += BX.y * .0042 * pul * u; } if (w && f) rot(o, E, AX, f * w); if (c.dis) { o[0] -= .004 * c.dis * w; o[1] += .019 * c.dis * w; o[2] -= .03 * c.dis * w; } if (c.sc && xx) mul(o, de, xx); }); }
  const at = (q, m) => q.clone().applyMatrix4(m), H = q => at(q, D), mid = (a, b, out) => a.clone().lerp(b, .5).add(out), Zx = V(1, 0, 0), torn = c.dis;
  const lig = (k, a, b, out, w, hint) => { const A = H(a), Bq = at(b, FO), d = A.distanceTo(Bq); J.bend(k, [A, mid(A, Bq, out), Bq], q => w * (1 - .75 * torn * Math.sin(q * Math.PI)), q => .0016 * (1 - .7 * torn * Math.sin(q * Math.PI)), hint); J['len_' + k] = d; };
  lig('uclA', pts.med, pts.cor, V(.0016, 0, .001), .0062, Zx); lig('uclP', pts.med.clone().add(V(0, .001, -.003)), pts.olm, V(.0014, 0, 0), .008, Zx); { const a = at(pts.olm, FO), b = at(pts.cor, FO); J.bend('uclT', [a, mid(a, b, V(.0014, 0, 0)), b], .0036, .0012, Zx); }
  const an = pts.head.clone().add(V(-.0116, -.004, 0)); lig('rcl', pts.latA, an, V(-.0018, 0, .0004), .0068, Zx); { const A = H(pts.lat), m = at(pts.head.clone().add(V(-.0112, -.008, -.0066)), FO), Z = at(pts.cre, FO); J.bend('lucl', [A, m, Z], .0052, .0015, Zx); }
  { const slip = c.pull * .0075, o = [], ax = BX, u = V(1, 0, 0).cross(ax).normalize(), v = ax.clone().cross(u); for (let i = 0; i <= 16; i++) { const g = i / 16 * Math.PI * 2; o.push(at(pts.head.clone().addScaledVector(ax, .0045 - slip).addScaledVector(u, Math.cos(g) * (.0122 - slip * .25)).addScaledVector(v, Math.sin(g) * (.0122 - slip * .25)), FO)); } J.bend('ann', o, .0016, .0085, at(ax, new M4().extractRotation(FO))); }
  J.spread('iom', pts.ior.map(q => at(q, FR)), pts.iou.map(q => at(q, FO)));
  { const p = J.parts.burs, s = 1 + 2.6 * c.burs, k = p.c; J.warp('burs', (x, y, z, i, o) => { tmp.set(k.x + (x - k.x) * s, k.y - .003 * c.burs + (y - k.y) * s, k.z - .007 * c.burs + (z - k.z) * (1 + 5 * c.burs)).applyMatrix4(FO); o[0] = tmp.x; o[1] = tmp.y; o[2] = tmp.z; }); }
  J.bend('gonU', [V(-.1595, 1.325, -.039), E], .002, .002, Zx); J.bend('gonF', [E, at(V(-.248, .822, .0002), FO)], .002, .002, Zx);
}
window.SCENE = p => JOINT.make({ glb: 'elbow.glb', size: 2e5, parts: PARTS, at: [-.2165, 1.055, -.02], az: -.35, par: { f: 12, r: 80, sc: 0, dis: 0, pull: 0, rh: 0, ole: 0, bic: 0, burs: 0 }, span: { f: 140, r: 160 }, build, pose }, p);
window.dispatchEvent(new Event('scene'));

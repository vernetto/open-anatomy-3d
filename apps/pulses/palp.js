/* Il palco dei polsi: il corpo di /landmarks/ (scene.js, copiato dalla build) con in più la mano che palpa, il fonendoscopio, la sonda doppler e il tratto di arteria che pulsa. Dati: sites.js (SITES), points.js (PT).
   Assi della mano, in metri: x = dall'indice verso l'anulare, y = verso la punta delle dita, z = fuori dalla pelle. È una mano DESTRA (pollice dalla parte −x); la sinistra è la stessa specchiata: così il lato è giusto per costruzione. */
import * as THREE from 'three';
const V = (x, y, z) => new THREE.Vector3(x, y, z);

/* ---------- la mano, da una funzione di distanza (ossa = capsule coniche) ---------- */
const POSE = {
  3: { f: [[[-16, 0, 7], [-17, -13, 25], [-20, -34, 42], [-24, -74, 44]], [[0, 0, 7], [0, -13, 27], [-1, -37, 46], [-4, -80, 50]], [[16, 0, 7], [17, -13, 26], [17, -36, 44], [16, -76, 47]], [[33, -13, 13], [34, -25, 27], [34, -42, 38], [33, -68, 40]]] },
  2: { f: [[[-8, 0, 7], [-10, -13, 25], [-15, -34, 42], [-22, -74, 44]], [[8, 0, 7], [7, -13, 27], [3, -37, 46], [-2, -80, 50]], [[19, -62, 14], [19, -44, 13], [18, -38, 34], [17, -76, 47]], [[35, -58, 14], [35, -41, 14], [34, -36, 32], [33, -68, 40]]] }
};
const THUMB = [[-50, -48, 11], [-55, -72, 19], [-49, -106, 28], [-24, -146, 36]], WR = [[-13, -168, 40], [15, -168, 38]], AR = [[-14, -262, 52], [16, -262, 50]];
const seg = (p, a, b, ra, rb) => { const x = b[0] - a[0], y = b[1] - a[1], z = b[2] - a[2], px = p[0] - a[0], py = p[1] - a[1], pz = p[2] - a[2], h = Math.max(0, Math.min(1, (px * x + py * y + pz * z) / (x * x + y * y + z * z))); return Math.hypot(px - x * h, py - y * h, pz - z * h) - (ra + (rb - ra) * h); };
const sm = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };
function sdf(P) { const R = [6.9, 7.6, 8.6, 10.5]; return p => { let d = 1e9, palm = 1e9;
  for (const [j, f] of P.f.entries()) { const s = j === 3 ? .88 : 1; let c = 1e9; for (let i = 0; i < 3; i++) c = sm(c, seg(p, f[i], f[i + 1], R[i] * s, R[i + 1] * s), 3); d = Math.min(d, c); palm = sm(palm, seg(p, f[3], WR[j < 2 ? 0 : 1], 11.5, 15), 16); }
  for (let i = 0; i < 3; i++) palm = sm(palm, seg(p, P.f[i][3], P.f[i + 1][3], 10.5, 10.5), 9);
  let th = 1e9; for (let i = 0; i < 3; i++) th = sm(th, seg(p, THUMB[i], THUMB[i + 1], [8.2, 9.2, 11][i], [9.2, 11, 14][i]), 4); palm = sm(palm, th, 12); palm = sm(palm, seg(p, WR[0], WR[1], 15.5, 15.5), 10); for (let i = 0; i < 2; i++) palm = sm(palm, seg(p, WR[i], AR[i], 15.5, 21), 10); palm = sm(palm, seg(p, AR[0], AR[1], 21, 21), 12); return sm(d, palm, 7); }; }
/* superficie dalla funzione di distanza, a reti di superficie (surface nets) */
function mesh(P) { const F = sdf(P), lo = [-76, -268, -4], h = 3, n = [47, 95, 30], ix = (i, j, k) => i + n[0] * (j + n[1] * k), v = new Float32Array(n[0] * n[1] * n[2]); for (let k = 0; k < n[2]; k++) for (let j = 0; j < n[1]; j++) for (let i = 0; i < n[0]; i++) v[ix(i, j, k)] = F([lo[0] + i * h, lo[1] + j * h, lo[2] + k * h]);
  const id = new Int32Array(v.length).fill(-1), pos = [], nor = [], idx = []; for (let k = 0; k < n[2] - 1; k++) for (let j = 0; j < n[1] - 1; j++) for (let i = 0; i < n[0] - 1; i++) { let s = [0, 0, 0], c = 0; for (const [a, b] of EDG) { const u = v[ix(i + (a & 1), j + (a >> 1 & 1), k + (a >> 2))], w = v[ix(i + (b & 1), j + (b >> 1 & 1), k + (b >> 2))]; if (u < 0 === w < 0) continue; const t = u / (u - w); for (let q = 0; q < 3; q++) { const e = a >> q & 1; s[q] += e + ((b >> q & 1) - e) * t; } c++; } if (!c) continue; const p = [lo[0] + (i + s[0] / c) * h, lo[1] + (j + s[1] / c) * h, lo[2] + (k + s[2] / c) * h]; id[ix(i, j, k)] = pos.length / 3; pos.push(...p); const g = [0, 1, 2].map(q => { const a = p.slice(), b = p.slice(); a[q] += 1; b[q] -= 1; return F(a) - F(b); }), l = Math.hypot(...g) || 1; nor.push(g[0] / l, g[1] / l, g[2] / l); }
  const quad = (a, b, c, d, f) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; idx.push(...(f ? [a, b, c, a, c, d] : [a, c, b, a, d, c])); };
  for (let k = 1; k < n[2] - 1; k++) for (let j = 1; j < n[1] - 1; j++) for (let i = 1; i < n[0] - 1; i++) { const a = v[ix(i, j, k)] < 0; if (a !== v[ix(i + 1, j, k)] < 0) quad(id[ix(i, j - 1, k - 1)], id[ix(i, j, k - 1)], id[ix(i, j, k)], id[ix(i, j - 1, k)], a); if (a !== v[ix(i, j + 1, k)] < 0) quad(id[ix(i - 1, j, k - 1)], id[ix(i - 1, j, k)], id[ix(i, j, k)], id[ix(i, j, k - 1)], a); if (a !== v[ix(i, j, k + 1)] < 0) quad(id[ix(i - 1, j - 1, k)], id[ix(i, j - 1, k)], id[ix(i, j, k)], id[ix(i - 1, j, k)], a); }
  return { pos: new Float32Array(pos.map(x => x / 1000)), nor: new Float32Array(nor), idx }; }
const EDG = []; for (let a = 0; a < 8; a++) for (let q = 0; q < 3; q++) if (!(a >> q & 1)) EDG.push([a, a | 1 << q]);
function geo(m, left) { const g = new THREE.BufferGeometry(), f = a => { if (!left) return a; const b = a.slice(); for (let i = 0; i < b.length; i += 3) b[i] = -b[i]; return b; }; g.setAttribute('position', new THREE.BufferAttribute(f(m.pos), 3)); g.setAttribute('normal', new THREE.BufferAttribute(f(m.nor), 3)); g.setIndex(left ? m.idx.map((_, i) => m.idx[i % 3 === 1 ? i + 1 : i % 3 === 2 ? i - 1 : i]) : m.idx); return g; }

/* da dove arriva l'avambraccio di chi palpa (direzione nel mondo per il lato destro del paziente), quante dita, quale mano */
const HAND = { temp: [[-.3, -1, .7], 3, 'r'], fac: [[-.6, -1, 1], 2, 'r'], car: [[-.8, -.5, .7], 2, 'r'], sub: [[-.3, .7, .6], 2, 'r'], axi: [[-.2, -1, .2], 3, 'r', [0, 0, 1], [1, 0, .15]], brm: [[0, -.1, 1], 3, 'r'], bra: [[-1, 0, .7], 3, 'r'], rad: [[-1, 0, .6], 3, 'r'], snf: [[-.2, 0, 1], 2, 'r'], uln: [[.3, 0, 1], 3, 'r'], aor: [[-1, -.3, 1], 3, 'r'], fem: [[-1, .3, .8], 3, 'r'], pop: [[-1, 0, -.6], 3, 'r'], tib: [[.5, -.2, -1], 3, 'r'], ped: [[-1, .3, .5], 3, 'r'], ata: [[-1, .3, .6], 3, 'r'], api: [[.6, -1, 1], 3, 'r'] };

/* da dove si guarda ogni sede: direzione (lato destro del paziente) e ampiezza in metri */
const VIEW = { temp: [-1, .15, .45], fac: [-.8, .05, 1], car: [-.5, .15, 1], sub: [-.3, .55, 1], axi: [.75, .05, .8], brm: [.75, .1, .8], bra: [-.1, .15, 1], rad: [-.25, .25, 1], snf: [-1, .2, .4], uln: [.1, .2, 1], aor: [-.1, .25, 1], fem: [-.25, .2, 1], pop: [.2, .15, -1], tib: [.74, .12, -.72], ped: [.1, .9, .9], ata: [.25, .5, 1], api: [.25, .05, 1] }, WIDE = { aor: .5, api: .55, axi: .46, brm: .48, sub: .42, car: .42, fem: .44 };

/* davanti degli slip: la pelle del modello ha un buco fra le cosce. Un telo teso fra le due cosce lo copre, e lo stesso materiale della pelle ci disegna sopra gli slip */
function front(S) { const ray = new THREE.Raycaster(), D = V(0, 0, -1), NX = 28, NY = 34, y1 = .8128, y0 = .6602, W = .064; S.body.updateMatrixWorld(true);
  const hit = (x, y) => { ray.set(V(x, y, .5), D); const h = ray.intersectObject(S.body, false)[0]; return h ? h.point.z : null; }, E = [-1, 1].map(s => { const a = Array.from({ length: NY + 1 }, (_, i) => hit(s * W, y1 + (y0 - y1) * i / NY)); for (let i = 1; i <= NY; i++) if (a[i] == null) a[i] = a[i - 1]; for (let n = 0; n < 3; n++) for (let i = 1; i < NY; i++) a[i] = (a[i - 1] + a[i] * 2 + a[i + 1]) / 4; return a; });
  const P = [], C = [], I = [];
  for (let i = 0; i <= NY; i++) for (let j = 0; j <= NX; j++) { const u = j / NX * 2 - 1, v = i / NY, y = y1 + (y0 + Math.max(0, Math.abs(u) * W - .05) * .82 - y1) * v, zm = E[0][i] + (E[1][i] - E[0][i]) * (u + 1) / 2, b = .010 * Math.sin(Math.PI * Math.min(1, v * 1.15)) * (1 - u * u); let z = zm + .0012 + b; if (v < .34) { const h0 = hit(u * W, y), e = v / .34; if (h0 != null && h0 > zm - .03) z += (h0 + .0012 - z) * (1 - e * e * (3 - 2 * e)); } P.push(u * W, y, z); C.push(1, 1, 1); if (i < NY && j < NX) { const q = i * (NX + 1) + j; I.push(q, q + NX + 1, q + 1, q + 1, q + NX + 1, q + NX + 2); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); g.computeVertexNormals();
  const m = new THREE.Mesh(g, S.skinMat(1)); m.renderOrder = 4; return m; }
async function make(onp) {
  if (!window.LM3) await new Promise(r => addEventListener('lm3', r, { once: true }));
  const S = await LM3.make(onp), skin = new THREE.MeshPhysicalMaterial({ color: 0x5b9be0, roughness: .5, clearcoat: .25, clearcoatRoughness: .5 }), cloth = new THREE.MeshStandardMaterial({ color: 0xe9eef0, roughness: .9, side: THREE.DoubleSide });
  const M = { 2: mesh(POSE[2]), 3: mesh(POSE[3]) };
  const sleeve = () => { const c = new THREE.Mesh(new THREE.CylinderGeometry(.031, .036, .085, 28, 1), cloth); c.scale.set(1.28, 1, .92); c.position.set(.001, -.262, .05); c.rotation.x = -.13; return c; };
  const hand = left => { const g = new THREE.Group(), by = {}; for (const k of [2, 3]) { by[k] = new THREE.Mesh(geo(M[k], left), skin); by[k].renderOrder = 8; g.add(by[k]); } const c = sleeve(); if (left) c.position.x *= -1; c.renderOrder = 8; g.add(c); g.visible = false; g.userData = { by, left }; S.s.add(g); return g; };
  S.H = { r: hand(false), l: hand(true) }; S.tube = new THREE.Group(); S.s.add(S.tube); S.tubes = []; S.skinMatHand = skin;
  /* fonendoscopio e sonda doppler: la punta sta nell'origine, z fuori dalla pelle */
  const steel = new THREE.MeshStandardMaterial({ color: 0xc9d2d8, metalness: .85, roughness: .28 }), dark = new THREE.MeshStandardMaterial({ color: 0x22313c, roughness: .5 }), gel = new THREE.MeshPhysicalMaterial({ color: 0x9fd8ff, transparent: true, opacity: .55, roughness: .1 });
  const st = S.steth = new THREE.Group(); { const a = new THREE.Mesh(new THREE.CylinderGeometry(.0215, .0225, .007, 40), steel), r = new THREE.Mesh(new THREE.TorusGeometry(.0215, .0022, 10, 40), dark), b = new THREE.Mesh(new THREE.CylinderGeometry(.009, .0125, .013, 24), steel), c = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0, 0, .014), V(0, -.02, .022), V(.006, -.06, .034), V(.02, -.13, .07), V(.03, -.2, .15), V(.02, -.24, .3)]), 60, .0042, 10), dark); a.rotation.x = b.rotation.x = Math.PI / 2; a.position.z = .0035; r.position.z = .0015; b.position.z = .0125; st.add(a, r, b, c); } st.visible = false; S.s.add(st);
  const dp = S.probe = new THREE.Group(); { const t = new THREE.Group(), a = new THREE.Mesh(new THREE.CylinderGeometry(.0075, .0055, .012, 24), steel), b = new THREE.Mesh(new THREE.CylinderGeometry(.009, .0088, .11, 24), new THREE.MeshStandardMaterial({ color: 0xf2f4f5, roughness: .5 })), c = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0, .12, 0), V(0, .16, .01), V(.03, .2, .03), V(.1, .2, .05)]), 40, .003, 8), dark), e = new THREE.Mesh(new THREE.SphereGeometry(.012, 24, 12), gel); a.position.y = .006; b.position.y = .066; t.add(a, b, c); t.rotation.x = Math.PI / 2 - .6; e.scale.z = .35; dp.add(t, e); } dp.visible = false; S.s.add(dp);

  S.tr = (k, sd = 'r') => k === 'api' ? [[...PT.v4, PT.v4[0], PT.v4[1], PT.v4[2] - .025]] : SITES[k][k === 'aor' ? 'r' : sd];
  S.at = (k, sd = 'r', u = .5) => { const T = S.tr(k, sd), i = Math.round(u * (T.length - 1)), a = T[i], b = T[Math.max(0, i - 1)], c = T[Math.min(T.length - 1, i + 1)]; return { p: V(...a), n: V(...a.slice(3, 6)).normalize(), a: V(...a.slice(6, 9)), ax: T.length > 1 ? V(...c).sub(V(...b)).normalize() : V(0, -1, 0) }; };
  /* base della mano: n fuori dalla pelle, ax lungo l'arteria, from = da dove arriva l'avambraccio */
  const basis = (n, ax, from, left) => { const z = n.clone().normalize(), a = ax.clone().addScaledVector(z, -ax.dot(z)).normalize(); let y = z.clone().cross(a); if (y.dot(from) > 0) y.negate(); const x = y.clone().cross(z); if (left) x.negate(); return [x, y, z]; };
  /* lo slip: un tappo dove la pelle del modello ha un foro */
  S.plug = front(S); S.s.add(S.plug);
  /* ascella e faccia interna del braccio si vedono a tronco trasparente: allora si tocca solo il braccio */
  const skins0 = S.skins.bind(S), half = {}; for (const [k, d] of [['r', -1], ['l', 1]]) { const g = S.arms.geometry.clone(), I = S.arms.geometry.index.array, P = S.arms.geometry.attributes.position, o = []; for (let i = 0; i < I.length; i += 3) if (P.getX(I[i]) * d > 0) o.push(I[i], I[i + 1], I[i + 2]); g.setIndex(o); half[k] = new THREE.Mesh(g, S.mat); half[k].renderOrder = 5; half[k].visible = false; S.s.add(half[k]); }
  S.skins = () => S.inner ? [half[S.inner]] : skins0();
  S.see = (k, sd = 'r') => { const g = k === 'brm' || k === 'axi'; S.inner = g ? sd : ''; S.arms.visible = !g; half.r.visible = S.inner === 'r'; half.l.visible = S.inner === 'l'; S.body.material = g ? S.ghost : S.mat; S.body.renderOrder = g ? 6 : 5; S.plug.visible = !g; };
  S.frame = (k, sd = 'r', now, w) => { const q = S.at(k, sd), v = V(...VIEW[k]); if (sd === 'l' && k !== 'api' && k !== 'aor') v.x *= -1; S.look(q.p, v.normalize(), w || WIDE[k] || .36, now); };
  S.hideHands = () => { for (const k of ['r', 'l']) S.H[k].visible = false; S.steth.visible = S.probe.visible = false; S.hp = {}; };
  S.hp = {};
  /* mette la mano w ('r' o 'l') sul punto p della sede k; lato del paziente sd */
  S.put = (w, k, p, n, ax, sd = 'r', pose) => { const g = S.H[w], h = HAND[k] || HAND.rad, f = V(...h[0]); if (sd === 'l' && k !== 'api') f.x *= -1; const q = pose || h[1]; for (const i of [2, 3]) g.userData.by[i].visible = i === q; const m = a => { const v = V(...a); if (sd === 'l') v.x *= -1; return v; }, [x, y, z] = basis(h[4] ? m(h[4]) : n, h[3] ? m(h[3]) : ax, f, w === 'l'); g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(w === 'l' ? x.clone().negate() : x, y, z)); g.visible = true; S.hp[w] = { p: p.clone(), n: z.clone() }; S.press(w, .4); return { x, y, z }; };
  S.press = (w, v) => { const h = S.hp[w]; if (h) S.H[w].position.copy(h.p).addScaledVector(h.n, .0016 - .0052 * v); };
  S.tool = (g, p, n) => { const z = n.clone().normalize(), y = V(0, 1, 0).addScaledVector(z, -z.y).normalize(), x = y.clone().cross(z); g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); g.position.copy(p).addScaledVector(n, .001); g.visible = true; };
  /* arterie accese: tratto che si palpa, sempre visibile attraverso la pelle */
  S.clearTubes = () => { for (const t of S.tubes) { S.tube.remove(t.m); t.m.geometry.dispose(); t.m.material.dispose(); } S.tubes = []; };
  S.addTube = (k, sd, color = 0xff4038) => { const T = S.tr(k, sd); if (T.length < 2) return null; const c = new THREE.CatmullRomCurve3(T.map(a => V(...a.slice(6, 9)))), m = new THREE.Mesh(new THREE.TubeGeometry(c, 40, ['temp', 'fac', 'ped', 'snf'].includes(k) ? .0016 : ['aor'].includes(k) ? .009 : ['fem', 'sub', 'car', 'axi'].includes(k) ? .0036 : .0024, 10), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: .75, depthTest: false })); m.renderOrder = 7; S.tube.add(m); const t = { k: k + '.' + sd, m }; S.tubes.push(t); return t; };
  const tick0 = S.tick.bind(S); S.tick = (dt, t) => { S.onframe && S.onframe(dt, t); tick0(dt, t); };
  /* distanza in metri del punto p dal tratto palpabile della sede, misurata sulla pelle; e tappa più vicina */
  S.far = (k, sd, p) => { const T = S.tr(k, sd); let b = 1e9, u = 0; for (let i = 0; i < Math.max(1, T.length - 1); i++) { const a = V(...T[i]), c = V(...(T[i + 1] || T[i])), e = c.clone().sub(a), l = e.lengthSq(), h = l ? Math.max(0, Math.min(1, p.clone().sub(a).dot(e) / l)) : 0, d = a.addScaledVector(e, h).distanceTo(p); if (d < b) { b = d; u = T.length > 1 ? (i + h) / (T.length - 1) : .5; } } return [b, u]; };
  /* punto dello schermo di una sede, per le prove */
  S.screen = p => { const v = p.clone().project(S.cam), b = S.cv.getBoundingClientRect(); return [b.left + (v.x + 1) / 2 * b.width, b.top + (1 - v.y) / 2 * b.height]; };
  S.THREE = THREE; return S;
}
window.PALP = { make, V, HAND }; window.dispatchEvent(new Event('palp'));

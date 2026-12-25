/* Inserimento della cannula sul braccio 3D (motore e modello di apps/procedures).
   C.state: fase 'site' (scegli il punto) → 'needle' (avanza) → 'cath' (cannula in vena) → 'end'. Le lunghezze sono in mm. */
'use strict';
const C3 = (() => {
  const CAT = 2.2, LEN = 30, VEINS = ['c1247', 'c1254', 'c1255', 'c1257'];
  let eng = null, cv = null, st = null, err = null, cb = () => {};
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z), rad = a => a * Math.PI / 180;
  const fresh = () => ({ phase: 'site', tq: false, anchor: false, entry: null, normal: null, az: 0, angle: 20, depth: 0, inside: null, vein: null, flash: false, catIn: 0, through: false, released: false, press: false, out: false, flushed: false, log: [], tries: 0, fold: false, lowered: false });
  const X_ = (it, en) => Care.X(it, en);
  const ev = (k, kind, it, en) => { if (st.log.some(l => l.k === k + st.tries)) return; st.log.push({ k: k + st.tries, id: k, kind, t: [it, en] }); if (kind === 'bad') Care.tone(220, .3, .12, 'square'); };
  const axis = () => V3(...eng.W.A).negate();   // verso il cuore
  function dirNow() { const n = st.normal.clone(), r = axis(); r.addScaledVector(n, -r.dot(n)).normalize(); r.applyQuaternion(new THREE.Quaternion().setFromAxisAngle(n, rad(st.az))); const a = rad(st.angle); return r.multiplyScalar(Math.cos(a)).addScaledVector(n, -Math.sin(a)).normalize(); }
  /* allinea l'ago alla vena più vicina: la direzione che resta più a lungo nel vaso, all'angolo scelto e poi quasi in piano */
  function align() { let b = null; const e = st.entry.toArray(); for (const id of VEINS) { const n = eng.nearestOnPart(id, e); if (n && (!b || n.d < b.d)) b = { id, d: n.d }; } st.near = b; if (!b || b.d > 9) return; let best = -1, baz = 0; const a0 = st.angle, inV = r => r.segments.filter(x => x.cls === 'vein' && VEINS.includes(x.id)).reduce((s, x) => s + x.to - x.from, 0);
    for (let az = -75; az <= 75; az += 3) { st.az = az; st.angle = Math.min(35, Math.max(10, a0)); let l = Math.min(12, inV(eng.analyzeLine(e, dirNow().toArray(), 26))); st.angle = 12; l += .5 * Math.min(12, inV(eng.analyzeLine(e, dirNow().toArray(), 26))) - Math.abs(az) * .004; if (l > best) { best = l; baz = az; } } st.az = baz; st.angle = a0; }
  const segAt = (r, d) => { const s = r.segments.filter(x => x.from <= d + .01 && x.to >= d - .01); return s.find(x => x.cls === 'artery') || s.find(x => x.cls === 'vein') || s.find(x => x.cls === 'tendon') || s.find(x => x.cls === 'bone') || s.find(x => x.cls === 'muscle') || s.find(x => x.id === 'subcutis') || s[0] || null; };
  function analyse() {
    if (!st.entry || st.depth <= 0) { st.inside = null; return; } const o = st.entry.toArray(), d = dirNow().toArray(), r = eng.analyzeLine(o, d, Math.max(.05, st.depth)); st.inside = segAt(r, st.depth);
    const ins = st.inside, cls = ins && ins.cls;
    if (r.bone && st.depth > r.bone.t + .2) { st.depth = r.bone.t; ev('bone', 'bad', 'Osso toccato: sei andato troppo a fondo.', 'You hit bone: far too deep.'); }
    if (cls === 'vein' && !st.anchor && !st.rolled && st.depth < ins.from + 1.4) { const s = V3().crossVectors(V3(...d), st.normal).normalize().multiplyScalar(3.4); eng.shiftPart(ins.id, s.toArray()); st.rolled = ins.id; ev('roll', 'warn', 'La vena è scappata di lato: esci, tendi la cute e riprova.', 'The vein rolled away: come out, stretch the skin and try again.'); analyse(); return; }
    if (cls === 'vein') { st.vein = ins.id; if (!st.flash) { st.flash = true; ev('flash', 'ok', 'Reflusso di sangue scuro: la punta dell\'ago è in vena.', 'Dark flashback: the needle tip is in the vein.'); Care.tone(880, .18, .12); } }
    if (cls === 'artery') { st.flash = true; ev('art', 'bad', 'Sangue rosso vivo e pulsante: è un\'arteria. Esci e comprimi a lungo.', 'Bright red pulsing blood: this is an artery. Come out and press for a long time.'); }
    const nh = r.nerves.find(n => n.dist < .9 && n.t <= st.depth + .5); if (nh) ev('nerve', 'bad', 'Scossa lungo il braccio: hai toccato un nervo. Esci subito.', 'Electric shock down the arm: you touched a nerve. Come out at once.');
    const v = r.segments.find(x => x.id === st.vein && x.to < st.depth - .1); if (st.vein && cls !== 'vein' && v && !st.through) { st.through = true; ev('through', 'bad', 'Hai trapassato la vena: il sangue si raccoglie sotto la pelle.', 'You went through the vein: blood collects under the skin.'); }
    st.catSeg = segAt(r, Math.max(0, st.depth - CAT));
  }
  /* centro della vena vicino a un punto: media dei vertici entro 5 mm */
  function centre(q) { let x = 0, y = 0, z = 0, k = 0; for (const id of VEINS) { const p = eng.byId[id].pos; for (let i = 0; i < p.length; i += 3) { const a = p[i] - q.x, b = p[i + 1] - q.y, c = p[i + 2] - q.z; if (a * a + b * b + c * c < 25) { x += p[i]; y += p[i + 1]; z += p[i + 2]; k++; } } } return k > 5 ? V3(x / k, y / k, z / k) : null; }
  function cathPath(len) { const d = dirNow(), tip = st.entry.clone().addScaledVector(d, Math.max(0, st.depth - CAT)), pts = [st.entry.clone().addScaledVector(d, -7).toArray(), tip.toArray()];
    if (len > 0) { /* dentro la vena la cannula segue il vaso */ const n = st.normal, f = d.clone().addScaledVector(n, -d.dot(n)).normalize(); let q = tip.clone(); for (let s = 3; s <= len; s += 3) { const nx = q.clone().addScaledVector(f, 3), c = centre(nx); if (!c) break; const v = nx.lerp(c, .6).sub(q); if (v.lengthSq() < .5) break; f.lerp(v.clone().normalize(), .6).normalize(); q = q.clone().add(v.setLength(3)); pts.push(q.toArray()); } } return pts; }
  function draw() {
    if (!eng || !cv || !cv.isConnected) return; eng.clearMarks(); const g = GAU[V.g], col = parseInt(g.c.slice(1), 16);
    if (st.tq) eng.addRing(tqP.p, tqP.n, tqP.r, 0x1d6fb8, .9);
    if (st.entry) { const d = dirNow(); if (!st.out) { eng.placeNeedle(st.entry.toArray(), d.toArray(), st.depth, st.normal.toArray()); eng.setFlash(st.flash ? (st.log.some(l => l.id === 'art') ? 0xe0201c : 0x5a0f14) : null); } else eng.hideNeedle(); eng.addDot(st.hole.toArray(), 0x1d6fb8, .9);
      if (st.depth > CAT || st.catIn) eng.addTube(cathPath(st.catIn), .75, col, .95); if (st.through) eng.addDot(st.entry.clone().addScaledVector(d, st.depth * .8).toArray(), 0x6a1b6e, 5.5, .55); } else eng.hideNeedle();
    eng.render();
  }
  let tqP = null;
  const home = { dir: [.06, .17, .98], up: [-.98, -.18, 0], dist: 330 };
  function side() { if (!st.entry) { eng.setView({ ...home, target: tgt }); return; } const d = dirNow(), s = V3().crossVectors(d, st.normal).normalize(); eng.setView({ target: st.entry.clone().addScaledVector(d, 10).toArray(), dir: s.addScaledVector(st.normal, .35).normalize().toArray(), up: st.normal.toArray(), dist: 105 }); }
  let tgt = [0, 0, 0];
  function mount(canvas, onChange) {
    cv = canvas; cb = onChange; if (!VAP.engine || !VAP.engine.available()) { err = 1; return false; }
    if (eng) { eng.renderer.dispose(); eng.renderer.forceContextLoss && eng.renderer.forceContextLoss(); } eng = VAP.engine.create(cv, 'arm', { ...home, minDist: 60, maxDist: 600 });
    const f = eng.byId.c1255.g.boundingSphere.center; tgt = [f.x, f.y + 52, f.z]; eng.setView({ ...home, target: tgt }); eng.setHome(); eng.setOpacity('skin', .34); eng.setOpacity('muscle', .4);
    eng.buildNeedle({ length: LEN + 4, radius: .42, hubColor: parseInt(GAU[V.g].c.slice(1), 16) }); const h = eng.byId.s208.g.boundingBox; const y = 1140; tqP = { p: [(h.min.x + h.max.x) / 2 - 2, y, -18], n: eng.W.A, r: 47 };
    if (!st) st = fresh(); eng.setVeinDistension(st.tq ? 1.4 : .3); if (st.rolled) st.rolled = null; bindMouse(); if (st.entry && st.phase !== 'site') side(); draw(); return true;
  }
  function bindMouse() { let g = null; const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height]; };
    cv.oncontextmenu = e => e.preventDefault(); cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); const [x, y] = pos(e); g = { x, y, m: 0, pan: e.button === 2 || e.shiftKey }; };
    cv.onpointermove = e => { if (!g) return; const [x, y] = pos(e), dx = x - g.x, dy = y - g.y; g.m += Math.abs(dx) + Math.abs(dy); g.x = x; g.y = y; if (g.m > 4) { g.pan ? eng.pan(dx, dy) : eng.orbit(dx, dy); draw(); } };
    cv.onpointerup = () => { if (g && g.m <= 4 && !g.pan) { const h = eng.pickSkin(g.x, g.y); if (h) pick(h.point, h.normal); } g = null; }; cv.onwheel = e => { e.preventDefault(); eng.zoom(e.deltaY > 0 ? 1.1 : .9); draw(); }; }
  function pick(p, n) { if (st.depth > .4 || st.phase === 'end' || st.phase === 'cath') return; st.entry = p.clone(); st.hole = p.clone(); st.normal = n.clone(); st.depth = 0; st.flash = false; align(); st.fold = p.y > 1062; st.phase = 'needle'; side(); draw(); cb(); }
  /* punto sulla cute sopra una vena, a una data altezza (per dimostrazioni e prove) */
  function over(id, y) { const p = eng.byId[id], P = p.pos; let s = [0, 0, 0], k = 0, top = null; for (let i = 0; i < P.length; i += 3) if (Math.abs(P[i + 1] - y) < 5) { s[0] += P[i]; s[1] += P[i + 1]; s[2] += P[i + 2]; k++; } if (!k) return null; s = s.map(v => v / k); top = eng.skinAbove(s); return top; }
  const api = {
    get st() { return st || (st = fresh()); }, get eng() { return eng; }, get err() { return err; }, CAT, LEN, mount, draw, side, over, pick,
    reset() { const same = V.g; st = fresh(); if (eng) { for (const id of VEINS) eng.shiftPart(id, [0, 0, 0]); eng.setVeinDistension(.3); eng.buildNeedle({ length: LEN + 4, radius: .42, hubColor: parseInt(GAU[same].c.slice(1), 16) }); eng.setView({ ...home, target: tgt }); draw(); } },
    home() { eng.setView({ ...home, target: tgt }); draw(); },
    tq() { if (!st.tq && st.phase === 'end') return; st.tq = !st.tq; if (st.tq) st.tqUsed = true; else if (st.phase === 'cath') st.released = true; eng.setVeinDistension(st.tq ? 1.4 : .3); draw(); cb(); },
    anchor() { st.anchor = !st.anchor; cb(); },
    angle(a) { if (st.phase !== 'needle' || !st.entry) { st.angle = a; return; } const old = st.angle; if (st.depth > .4) { /* si ruota attorno alla punta, che resta dov'è: la cute cede un poco */ const tip = st.entry.clone().addScaledVector(dirNow(), st.depth); st.angle = a; st.entry = tip.addScaledVector(dirNow(), -st.depth); if (a < old) st.lowered = true; } st.angle = a; if (st.depth <= 0) align(); analyse(); draw(); cb(); },
    advance(mm) { if (st.phase !== 'needle' || !st.entry) return; if (st.depth <= 0 && mm > 0) { st.tries++; st.insA = st.angle; if (!st.tq) ev('notq', 'warn', 'Senza laccio la vena è vuota: entrare è più difficile.', 'Without a tourniquet the vein is empty: getting in is harder.'); if (!st.near || st.near.d > 9) ev('far', 'warn', 'Sotto questo punto non c\'è una vena superficiale.', 'There is no superficial vein under this point.'); }
      st.depth = Math.max(0, Math.min(LEN, st.depth + mm)); if (st.depth <= .05) { st.depth = 0; api.exit(); return; } analyse(); draw(); cb(); },
    exit() { if (st.hole) st.entry = st.hole.clone(); st.depth = 0; st.flash = false; st.vein = null; st.through = false; st.lowered = false; if (st.rolled) { eng.shiftPart(st.rolled, [0, 0, 0]); st.rolled = null; } st.phase = 'needle'; draw(); cb(); },
    ready: () => !!(st.inside && st.inside.cls === 'vein' && st.catSeg && st.catSeg.cls === 'vein' && !st.through),
    slide() { if (st.phase !== 'needle' || st.depth <= 0) return; if (api.ready()) { st.phase = 'cath'; st.catIn = LEN - 8; ev('slid', 'ok', 'La cannula scorre liscia nella vena.', 'The cannula glides smoothly into the vein.'); } else if (st.inside && st.inside.cls === 'vein') ev('early', 'bad', 'La plastica è ancora fuori dalla vena: si accartoccia contro la parete. Abbassa l\'ago e avanza di altri 2 mm.', 'The plastic is still outside the vein: it crumples against the wall. Lower the needle and advance another 2 mm.'); else ev('blind', 'bad', 'La cannula non è in vena: niente reflusso, niente scorrimento.', 'The cannula is not in the vein: no flashback, no sliding.'); draw(); cb(); },
    press() { if (st.phase === 'cath') { st.press = !st.press; cb(); } },
    pull() { if (st.phase !== 'cath') return; if (st.tq) ev('tqon', 'bad', 'Laccio ancora stretto: il sangue zampilla dalla cannula.', 'Tourniquet still tight: blood spurts from the cannula.'); else if (!st.press) ev('drip', 'warn', 'Non hai premuto oltre la punta: il sangue gocciola sul lenzuolo.', 'You did not press beyond the tip: blood drips onto the sheet.'); st.out = true; st.phase = 'end'; if (st.tq) { st.tq = false; eng.setVeinDistension(.3); } draw(); cb(); },
    flush() { if (st.phase === 'end' && st.out) { st.flushed = true; const s = api.score(); Care.best('insert', s); cb(); } },
    score() { let s = 100; for (const l of st.log) s -= l.kind === 'bad' ? 20 : l.kind === 'warn' ? 8 : 0; if (st.fold) s -= 10; if (st.insA > 32) s -= 8; if (st.tries > 1) s -= (st.tries - 1) * 5; if (V.g < 2) s -= 8; return Math.max(0, s); },
    /* dimostrazioni della lezione: 1 punto e angolo, 2 reflusso, 3 abbassa e avanza, 4 cannula */
    demo(n) { api.reset(); st.tq = st.tqUsed = true; eng.setVeinDistension(1.4); st.anchor = true; const D = api.demoPoint(); if (!D) return; pick(D.point, D.normal); if (n >= 2) { st.tries = 1; st.insA = 20; for (let i = 0; i < 90 && !st.flash; i++) { st.depth += .25; analyse(); } st.depth += .3; analyse(); } if (n >= 3) { api.angle(10); for (let i = 0; i < 40 && !api.ready(); i++) { st.depth += .25; analyse(); } st.depth += .4; analyse(); } if (n >= 4) api.slide(); side(); draw(); },
    /* cerca un punto da cui la sequenza riesce: la vena mediana dell'avambraccio, lontano dalla piega */
    demoPoint() { for (const [id, ys] of [['c1255', [1000, 1010, 1020, 990, 1030, 1040]], ['c1247', [1000, 1010, 1020, 990, 1030]], ['c1257', [1000, 1010, 1020, 1030]]]) for (const y of ys) { const h = over(id, y); if (h && api.works(h)) return h; } return null; },
    works(h) { const k = st; st = fresh(); st.anchor = st.tq = true; st.entry = h.point.clone(); st.normal = h.normal.clone(); align(); st.phase = 'needle'; for (let i = 0; i < 90 && !st.flash; i++) { st.depth += .25; analyse(); } let ok = st.flash && st.vein; if (ok) { st.depth += .3; const tip = st.entry.clone().addScaledVector(dirNow(), st.depth); st.angle = 10; st.entry = tip.addScaledVector(dirNow(), -st.depth); analyse(); for (let i = 0; i < 40 && !api.ready(); i++) { st.depth += .25; analyse(); } ok = api.ready() && !st.log.some(l => l.kind === 'bad'); } st = k; return !!ok; }
  };
  return api;
})();

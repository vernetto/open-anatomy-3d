/* Accessi e procedure – motore 3D comune.
   Strutture reali dal Corpo umano 3D (Z-Anatomy, CC BY-SA 4.0, derivato da BodyParts3D): vedi ATTRIBUTION.md.
   La cute non è nel modello: è ricostruita qui dalla superficie muscolare (avvolgimento calcolato in
   tools/model/build-models.mjs) più uno spessore di sottocute variabile (corporatura del paziente).
   L'ago è un segmento: l'analisi trova, lungo la sua linea, ogni struttura attraversata (intersezioni
   raggio-triangolo), se la punta sta dentro un lume (parità delle intersezioni) e la distanza dai nervi. */
window.VAP = window.VAP || {};

(function () {
  const COL = {
    bone: 0xeadfc6, cartilage: 0xa9cfe0, muscle: 0xc0504a, tendon: 0xebe4d4, artery: 0xd62828, vein: 0x2f5fc0,
    nerve: 0xf4c430, gut: 0xe39a9a, airway: 0x8cc7de, lung: 0xf2b8c2, organ: 0xa0583e, skin: 0xf1c7a8, fascia: 0xe8b3a0,
  };
  const CUT = { bone: 0xf6eedb, cartilage: 0xcfe6ee, muscle: 0xd87b70, artery: 0xe85d5d, vein: 0x6688d6, nerve: 0xf8dc7a,
    gut: 0xf2c0b8, airway: 0xc6e3ee, lung: 0xf7d3d9, organ: 0xc98c6e, tendon: 0xf4efe4 };
  const dec = (b64, Type) => { const s = atob(b64), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return new Type(u.buffer); };
  let _gl = null;
  function webglOk() {
    if (_gl !== null) return _gl;
    try { const c = document.createElement('canvas'); _gl = !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { _gl = false; }
    return _gl;
  }
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

  /* ---- intersezione segmento/triangolo (Möller–Trumbore), restituisce t lungo la direzione o -1 ---- */
  function rayTri(o, d, a, b, c) {
    const e1x = b[0] - a[0], e1y = b[1] - a[1], e1z = b[2] - a[2], e2x = c[0] - a[0], e2y = c[1] - a[1], e2z = c[2] - a[2];
    const px = d[1] * e2z - d[2] * e2y, py = d[2] * e2x - d[0] * e2z, pz = d[0] * e2y - d[1] * e2x;
    const det = e1x * px + e1y * py + e1z * pz; if (Math.abs(det) < 1e-9) return -1;
    const inv = 1 / det, tx = o[0] - a[0], ty = o[1] - a[1], tz = o[2] - a[2];
    const u = (tx * px + ty * py + tz * pz) * inv; if (u < 0 || u > 1) return -1;
    const qx = ty * e1z - tz * e1y, qy = tz * e1x - tx * e1z, qz = tx * e1y - ty * e1x;
    const v = (d[0] * qx + d[1] * qy + d[2] * qz) * inv; if (v < 0 || u + v > 1) return -1;
    return (e2x * qx + e2y * qy + e2z * qz) * inv;
  }
  function segPointDist2(o, d, L, p) {      // distanza² punto-segmento (o + d·t, t∈[0,L]); d unitario
    const wx = p[0] - o[0], wy = p[1] - o[1], wz = p[2] - o[2];
    let t = wx * d[0] + wy * d[1] + wz * d[2]; t = Math.max(0, Math.min(L, t));
    const x = wx - d[0] * t, y = wy - d[1] * t, z = wz - d[2] * t; return [x * x + y * y + z * z, t];
  }

  function create(canvas, key, opts = {}) {
    const T = THREE, M = VAP.models[key], W = M.wrap, cfg = Object.assign({ fat: W ? W.fat : 3, cut: false }, Object.fromEntries(Object.entries(opts).filter(([, v]) => v !== undefined)));
    const renderer = new T.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    const CW = canvas.width, CH = canvas.height;
    renderer.setSize(CW, CH, false);
    renderer.localClippingEnabled = true;
    renderer.setClearColor(0xeef3f6);
    const scene = new T.Scene();
    scene.add(new T.HemisphereLight(0xffffff, 0x8a7a70, 1.45));
    const sun = new T.DirectionalLight(0xffffff, 1.5); scene.add(sun);
    const cam = new T.PerspectiveCamera(28, CW / CH, 2, 5000);

    /* ---- piani di taglio: estremi dell'avvolgimento (bordi frastagliati del ritaglio) e, per la testa, piano mediano ---- */
    const clip = [];
    if (W) {
      const A = V3(...W.A), s0 = W.O[0] * W.A[0] + W.O[1] * W.A[1] + W.O[2] * W.A[2], len = (W.NR - 1) * W.step, m = cfg.clipMargin || 8;
      clip.push(new T.Plane(A.clone(), -(s0 + m)), new T.Plane(A.clone().negate(), s0 + len - m));
    }
    if (M.box && cfg.boxClip !== false) {
      const b = M.box, m = 3;
      clip.push(new T.Plane(V3(0, 1, 0), -(b[2] + m)), new T.Plane(V3(0, -1, 0), b[3] - m));
      if (cfg.boxX) clip.push(new T.Plane(V3(-1, 0, 0), b[1] - m));
    }
    if (cfg.cut) clip.push(new T.Plane(V3(1, 0, 0), 0));            // resta la metà sinistra (x ≥ 0)
    if (cfg.clipX) clip.push(new T.Plane(V3(1, 0, 0), -cfg.clipX));   // anca: niente oltre la linea mediana

    /* ---- strutture ---- */
    const parts = [], byId = {};
    const groups = {};    // cls -> [mesh]
    M.parts.forEach(p => {
      const q = dec(p.pos, Uint16Array), pos = new Float32Array(q.length);
      for (let i = 0; i < q.length; i++) pos[i] = M.min[i % 3] + q[i] / 65535 * M.size[i % 3];
      const idx = dec(p.idx, p.idx32 ? Uint32Array : Uint16Array);
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.BufferAttribute(pos, 3));
      g.setIndex(new T.BufferAttribute(idx, 1));
      g.computeVertexNormals(); g.computeBoundingBox(); g.computeBoundingSphere();
      const transparent = p.cls === 'muscle' || p.cls === 'lung';
      const mat = new T.MeshLambertMaterial({ color: COL[p.cls], side: T.FrontSide, clippingPlanes: clip, transparent, opacity: transparent ? 0.55 : 1, depthWrite: !transparent });
      const mesh = new T.Mesh(g, mat); mesh.renderOrder = transparent ? 1 : 0; scene.add(mesh);
      let cutMesh = null;
      if (cfg.cut) {
        cutMesh = new T.Mesh(g, new T.MeshBasicMaterial({ color: CUT[p.cls] || 0xdddddd, side: T.BackSide, clippingPlanes: clip, transparent, opacity: transparent ? 0.7 : 1, depthWrite: !transparent }));
        cutMesh.renderOrder = transparent ? 1 : 0; scene.add(cutMesh);
      }
      const part = { ...p, g, pos, idx, mesh, cutMesh, base: pos.slice(), color: COL[p.cls] };
      parts.push(part); byId[p.id] = part; (groups[p.cls] ||= []).push(part);
    });

    /* ---- cute e fascia dall'avvolgimento ---- */
    let skin = null, fascia = null, skinMat = null, fasciaMat = null;
    const RM = W ? dec(W.M, Uint16Array) : null, RV = W ? dec(W.RV, Uint16Array) : null, CAP = W && W.CAP ? dec(W.CAP, Uint16Array) : null;
    function wrapGeom(radius) {
      const pos = new Float32Array(W.NR * W.NS * 3), idx = [], { O, A, U, V, NS, NR, step, CU, CV } = W;
      for (let k = 0; k < NR; k++) for (let j = 0; j < NS; j++) {
        const a = (j + 0.5) / NS * 2 * Math.PI, r = radius(k, j), s = k * step, c = Math.cos(a), sn = Math.sin(a);
        const uu = CU[k] + c * r, vv = CV[k] + sn * r, i = (k * NS + j) * 3;
        pos[i] = O[0] + A[0] * s + U[0] * uu + V[0] * vv; pos[i + 1] = O[1] + A[1] * s + U[1] * uu + V[1] * vv; pos[i + 2] = O[2] + A[2] * s + U[2] * uu + V[2] * vv;
      }
      for (let k = 0; k < NR - 1; k++) for (let j = 0; j < NS; j++) { const a = k * NS + j, b = k * NS + (j + 1) % NS, c = a + NS, d = b + NS; idx.push(a, c, b, b, c, d); }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setIndex(idx);
      g.computeVertexNormals(); g.computeBoundingBox(); g.computeBoundingSphere(); return g;
    }
    let fatMM = cfg.fat, veinBoost = 0;
    function buildSkin() {
      if (!W) return;
      const NS = W.NS, NR = W.NR, S = new Float32Array(NR * NS);
      for (let i = 0; i < S.length; i++) S[i] = Math.max(RM[i] / 10 + fatMM, RV[i] ? RV[i] / 10 + W.veinsUnder + veinBoost * 1.0 : 0);
      for (let it = 0; it < (cfg.skinBlur || 2); it++) { const o = new Float32Array(S.length); for (let k = 0; k < NR; k++) for (let j = 0; j < NS; j++) { let s = 0, c = 0; for (let dk = -1; dk <= 1; dk++) for (let dj = -1; dj <= 1; dj++) { const kk = Math.max(0, Math.min(NR - 1, k + dk)); s += S[kk * NS + (j + dj + NS) % NS]; c++; } o[k * NS + j] = s / c; } S.set(o); }
      // sopra le vene superficiali (e la radiale al polso) la cute resta sottile anche dopo la lisciatura
      if (CAP) for (let i = 0; i < S.length; i++) { const cp = CAP[i] / 10; if (cp > 0 && cp < 600) S[i] = Math.max(Math.min(S[i], cp + fatMM), RV[i] ? RV[i] / 10 + W.veinsUnder + veinBoost * 1.0 : 0); }
      const g = wrapGeom((k, j) => S[k * NS + j]);
      if (!skin) {
        skinMat = new T.MeshLambertMaterial({ color: COL.skin, transparent: true, opacity: 0.22, side: T.DoubleSide, depthWrite: false, clippingPlanes: clip });
        skin = new T.Mesh(g, skinMat); skin.renderOrder = 3; scene.add(skin);
        fasciaMat = new T.MeshLambertMaterial({ color: COL.fascia, transparent: true, opacity: 0.0, side: T.DoubleSide, depthWrite: false, clippingPlanes: clip });
        fascia = new T.Mesh(new T.BufferGeometry(), fasciaMat); fascia.renderOrder = 2; fascia.visible = false; scene.add(fascia);
        skin.userData.wrap = true;
      } else { skin.geometry.dispose(); skin.geometry = g; }
      // fascia: superficie muscolare, sempre almeno 1,5 mm sotto la cute
      fascia.geometry.dispose();
      fascia.geometry = wrapGeom((k, j) => { const i = k * NS + j; let r = RM[i] / 10; if (CAP && CAP[i] && CAP[i] < 6000) r = Math.min(r, CAP[i] / 10); return Math.min(r, S[i] - 1.5); });
      skin.userData.S = S;
    }
    buildSkin();

    /* ---- camera orbitale attorno a un bersaglio ---- */
    const view = { target: V3(...(cfg.target || [0, 0, 0])), dist: cfg.dist || 400, dir: V3(...(cfg.dir || [0, 0, 1])).normalize(), up: V3(...(cfg.up || [0, 1, 0])).normalize() };
    const home = { target: view.target.clone(), dist: view.dist, dir: view.dir.clone(), up: view.up.clone() };
    function applyCam() {
      // up ortogonale alla direzione di vista
      const up = view.up.clone().addScaledVector(view.dir, -view.up.dot(view.dir)).normalize();
      if (up.lengthSq() < 1e-6) up.set(0, 1, 0);
      view.up.copy(up);
      cam.position.copy(view.target).addScaledVector(view.dir, view.dist); cam.up.copy(up); cam.lookAt(view.target);
      cam.near = Math.max(1, view.dist * 0.05); cam.far = view.dist * 10; cam.updateProjectionMatrix();
      sun.position.copy(cam.position).add(up.clone().multiplyScalar(view.dist * 0.6));
    }
    applyCam();
    function orbit(dx, dy) {
      const right = V3().crossVectors(view.up, view.dir).normalize();
      const qy = new T.Quaternion().setFromAxisAngle(view.up, -dx * 0.008), qx = new T.Quaternion().setFromAxisAngle(right, -dy * 0.008);
      view.dir.applyQuaternion(qy).applyQuaternion(qx).normalize(); view.up.applyQuaternion(qx).normalize(); applyCam();
    }
    function pan(dx, dy) {
      const right = V3().crossVectors(view.up, view.dir).normalize(), h = 2 * view.dist * Math.tan(cam.fov * Math.PI / 360);
      view.target.addScaledVector(right, -dx * h / CH).addScaledVector(view.up, dy * h / CH); applyCam();
    }
    function zoom(f) { view.dist = Math.max(cfg.minDist || 40, Math.min(cfg.maxDist || 2000, view.dist * f)); applyCam(); }
    function setView(v) {
      if (v.target) view.target.set(...v.target); if (v.dir) view.dir.set(...v.dir).normalize(); if (v.up) view.up.set(...v.up).normalize(); if (v.dist) view.dist = v.dist; applyCam();
    }
    function setHome() { home.target.copy(view.target); home.dist = view.dist; home.dir.copy(view.dir); home.up.copy(view.up); }
    function resetView() { view.target.copy(home.target); view.dist = home.dist; view.dir.copy(home.dir); view.up.copy(home.up); applyCam(); }

    /* ---- coordinate canvas -> raggio ---- */
    const ray = new T.Raycaster();
    function rayAt(px, py) { ray.setFromCamera(new T.Vector2(px / CW * 2 - 1, -(py / CH) * 2 + 1), cam); return ray; }
    function pickSkin(px, py) {
      if (!skin) return null;
      rayAt(px, py);
      const hits = ray.intersectObject(skin, false).filter(h => clip.every(pl => pl.distanceToPoint(h.point) >= 0));
      if (!hits.length) return null;
      const h = hits[0], n = h.face.normal.clone().transformDirection(skin.matrixWorld);
      // normale verso l'esterno: lontana dall'asse dell'anello
      const p = h.point, k = Math.round((p.dot(V3(...W.A)) - (W.O[0] * W.A[0] + W.O[1] * W.A[1] + W.O[2] * W.A[2])) / W.step), kk = Math.max(0, Math.min(W.NR - 1, k));
      const c = V3(...W.A).multiplyScalar(p.dot(V3(...W.A))).addScaledVector(V3(...W.U), W.CU[kk]).addScaledVector(V3(...W.V), W.CV[kk]);
      if (n.dot(p.clone().sub(c)) < 0) n.negate();
      return { point: p.clone(), normal: n.normalize() };
    }
    function pickPart(px, py, filter) {
      rayAt(px, py);
      const ms = parts.filter(p => p.mesh.visible && (!filter || filter(p))).map(p => p.mesh);
      const hits = ray.intersectObjects(ms, false).filter(h => clip.every(pl => pl.distanceToPoint(h.point) >= 0));
      if (!hits.length) return null;
      return { part: parts.find(p => p.mesh === hits[0].object), point: hits[0].point.clone() };
    }
    const toScreen = p => { const v = p.clone().project(cam); return [(v.x + 1) / 2 * CW, (1 - v.y) / 2 * CH, v.z]; };

    /* ---- analisi lungo una linea: per ogni struttura le distanze di ingresso/uscita ---- */
    function crossings(geom, o, d, L) {
      const P = geom.attributes.position.array, I = geom.index.array, out = [];
      const bs = geom.boundingSphere, c = bs.center;
      const [d2] = segPointDist2(o, d, L, [c.x, c.y, c.z]); if (d2 > bs.radius * bs.radius) return out;
      const A = [0, 0, 0], B = [0, 0, 0], C = [0, 0, 0];
      for (let t = 0; t < I.length; t += 3) {
        const a = I[t] * 3, b = I[t + 1] * 3, cc = I[t + 2] * 3;
        A[0] = P[a]; A[1] = P[a + 1]; A[2] = P[a + 2]; B[0] = P[b]; B[1] = P[b + 1]; B[2] = P[b + 2]; C[0] = P[cc]; C[1] = P[cc + 1]; C[2] = P[cc + 2];
        const s = rayTri(o, d, A, B, C); if (s >= 0 && s <= L) out.push(s);
      }
      out.sort((x, y) => x - y);
      return out.filter((v, i) => i === 0 || v - out[i - 1] > 0.05);   // doppioni sugli spigoli
    }
    const inClip = p => clip.every(pl => pl.normal.x * p[0] + pl.normal.y * p[1] + pl.normal.z * p[2] + pl.constant >= -0.5);
    /* linea da o (punto sulla cute) lungo d, fino a L mm: strati attraversati */
    function analyzeLine(o, d, L) {
      const res = { segments: [], inside: [], nerves: [], bone: null };
      const o2 = [o[0] - d[0], o[1] - d[1], o[2] - d[2]];    // 1 mm fuori dalla cute
      // cute e sottocute
      const fx = fascia ? crossings(fascia.geometry, o2, d, L + 1).map(t => t - 1) : [];
      const fIn = fx.find(t => t > 0);
      const skinT = cfg.skinThickness || 1.6;
      const ang = Math.max(0.15, Math.abs(d[0] * curN[0] + d[1] * curN[1] + d[2] * curN[2]));   // seno dell'angolo con la cute
      res.segments.push({ id: 'skin', cls: 'skin', from: 0, to: Math.min(L, skinT / ang) });
      res.segments.push({ id: 'subcutis', cls: 'fat', from: Math.min(L, skinT / ang), to: fIn !== undefined ? fIn : L });
      for (const p of parts) {
        if (p.cls === 'nerve') continue;
        const xs = crossings(p.g, o2, d, L + 1).map(t => t - 1).filter(t => t > -0.5);
        if (!xs.length) continue;
        const pts = xs.map(t => [o[0] + d[0] * t, o[1] + d[1] * t, o[2] + d[2] * t]);
        if (!pts.some(inClip)) continue;
        for (let i = 0; i < xs.length; i += 2) {
          const from = Math.max(0, xs[i]), to = i + 1 < xs.length ? xs[i + 1] : L;
          res.segments.push({ id: p.id, cls: p.cls, from, to, part: p });
          if (p.cls === 'bone' && res.bone === null) res.bone = { t: from, part: p };
        }
      }
      // nervi: distanza dalla linea (ingombro reale del nervo ~ raggio della mesh)
      for (const p of groups.nerve || []) {
        if (!p.mesh.visible && !cfg.alwaysNerves) { /* anche se nascosti contano */ }
        const P = p.pos; let best = Infinity, bt = 0;
        const bs = p.g.boundingSphere, [d2c] = segPointDist2(o, d, L, [bs.center.x, bs.center.y, bs.center.z]);
        if (d2c > (bs.radius + 5) ** 2) continue;
        for (let i = 0; i < P.length; i += 3) { const [q, t] = segPointDist2(o, d, L, [P[i], P[i + 1], P[i + 2]]); if (q < best) { best = q; bt = t; } }
        const xs = crossings(p.g, o2, d, L + 1).map(t => t - 1);
        const dist = xs.length ? 0 : Math.sqrt(best);
        if (dist < 6) res.nerves.push({ id: p.id, part: p, dist, t: xs.length ? xs[0] : bt });
      }
      res.segments.sort((a, b) => a.from - b.from);
      return res;
    }

    /* ---- ago ---- */
    const needle = new T.Group(); scene.add(needle); needle.visible = false;
    const steel = new T.MeshPhongMaterial({ color: 0xc9d1d8, specular: 0xffffff, shininess: 90 });
    let curN = [0, 0, 1];
    let needleParts = null;
    function buildNeedle(spec) {
      while (needle.children.length) needle.remove(needle.children[0]);
      const L = spec.length, r = spec.radius || 0.45;
      // l'ago punta lungo +Y del gruppo, la punta è nell'origine
      const shaft = new T.Mesh(new T.CylinderGeometry(r, r, L, 12), steel); shaft.position.y = -L / 2; needle.add(shaft);
      const tip = new T.Mesh(new T.ConeGeometry(r, r * 4, 12), steel); tip.position.y = r * 2 - 0.2; tip.scale.set(1, 1, 0.5); needle.add(tip);
      const hubCol = spec.hubColor || 0x2e8b57;
      const hub = new T.Mesh(new T.CylinderGeometry(2.6, 1.6, 9, 16), new T.MeshLambertMaterial({ color: hubCol, transparent: true, opacity: 0.9 })); hub.position.y = -L - 4.5; needle.add(hub);
      const flash = new T.Mesh(new T.CylinderGeometry(1.4, 1.0, 7, 12), new T.MeshBasicMaterial({ color: 0x8b0000 })); flash.position.y = -L - 4.5; flash.visible = false; needle.add(flash);
      let barrel = null, fill = null;
      if (spec.body === 'holder') {        // camicia del sistema sottovuoto
        barrel = new T.Mesh(new T.CylinderGeometry(9, 9, 60, 24, 1, true), new T.MeshLambertMaterial({ color: 0xdfe9ef, transparent: true, opacity: 0.45, side: T.DoubleSide, depthWrite: false })); barrel.position.y = -L - 9 - 30; needle.add(barrel);
      } else if (spec.body === 'syringe') {
        const bl = spec.barrel || 50, br = spec.barrelR || 5;
        barrel = new T.Mesh(new T.CylinderGeometry(br, br, bl, 24, 1, true), new T.MeshLambertMaterial({ color: 0xe8f0f4, transparent: true, opacity: 0.45, side: T.DoubleSide, depthWrite: false })); barrel.position.y = -L - 9 - bl / 2; needle.add(barrel);
        fill = new T.Mesh(new T.CylinderGeometry(br - 0.6, br - 0.6, 1, 20), new T.MeshLambertMaterial({ color: spec.fillColor || 0xf7f3e0, transparent: true, opacity: 0.85 }));
        fill.userData = { top: -L - 9, len: bl * 0.9 }; needle.add(fill);
        const plunger = new T.Mesh(new T.CylinderGeometry(br - 0.5, br - 0.5, 2.5, 20), new T.MeshLambertMaterial({ color: 0x555b60 }));
        plunger.userData = { top: -L - 9, len: bl }; needle.add(plunger); spec._plunger = plunger;
      }
      const bevel = new T.Mesh(new T.BoxGeometry(r * 2.2, 3, 0.3), new T.MeshBasicMaterial({ color: 0x1d6fb8 })); bevel.position.set(0, -L - 0.5, r + 0.1); bevel.visible = false; needle.add(bevel);
      needleParts = { spec, flash, fill, barrel, hub, plunger: spec._plunger };
      setFill(spec.fillLevel != null ? spec.fillLevel : 0.6);
    }
    function setFill(level, color) {
      if (!needleParts) return;
      const { fill, plunger } = needleParts;
      if (fill) { const l = Math.max(0.02, level) * fill.userData.len; fill.scale.y = l; fill.position.y = fill.userData.top - l / 2; if (color) fill.material.color.setHex(color); fill.visible = level > 0.01; }
      if (plunger) plunger.position.y = plunger.userData.top - Math.max(0.02, level) * plunger.userData.len * 0.9 - 1.5;
    }
    function setFlash(color) { if (!needleParts) return; needleParts.flash.visible = !!color; if (color) needleParts.flash.material.color.setHex(color); }
    /* posa: punto d'ingresso, direzione (verso l'interno), profondità della punta */
    function placeNeedle(entry, dir, depth, normal) {
      if (!needleParts) return;
      curN = normal;
      const d = V3(...dir).normalize(), tip = V3(...entry).addScaledVector(d, depth);
      needle.position.copy(tip);
      needle.quaternion.setFromUnitVectors(V3(0, 1, 0), d);
      needle.visible = true;
    }
    function hideNeedle() { needle.visible = false; }

    /* ---- segni: punti, linee, etichette 3D (sprite di testo) ---- */
    const marks = new T.Group(); scene.add(marks);
    function clearMarks() { while (marks.children.length) { const c = marks.children[0]; marks.remove(c); c.geometry && c.geometry.dispose(); } }
    function addDot(p, color = 0x1d6fb8, r = 2.2, opacity = 1) {
      const m = new T.Mesh(new T.SphereGeometry(r, 16, 12), new T.MeshBasicMaterial({ color, transparent: opacity < 1, opacity, depthTest: false }));
      m.position.set(...p); m.renderOrder = 10; marks.add(m); return m;
    }
    function addLine(pts, color = 0x1d6fb8, dashed = false, opacity = 1) {
      const g = new T.BufferGeometry().setFromPoints(pts.map(p => V3(...p)));
      const mat = dashed ? new T.LineDashedMaterial({ color, dashSize: 2.5, gapSize: 2, depthTest: false, transparent: true, opacity }) : new T.LineBasicMaterial({ color, depthTest: false, transparent: true, opacity });
      const l = new T.Line(g, mat); if (dashed) l.computeLineDistances(); l.renderOrder = 10; marks.add(l); return l;
    }
    function addRing(p, n, r, color = 0xc0392b, opacity = 0.8) {
      const m = new T.Mesh(new T.TorusGeometry(r, Math.max(0.4, r * 0.08), 8, 40), new T.MeshBasicMaterial({ color, transparent: true, opacity, depthTest: false }));
      m.position.set(...p); m.quaternion.setFromUnitVectors(V3(0, 0, 1), V3(...n).normalize()); m.renderOrder = 10; marks.add(m); return m;
    }
    function addTube(pts, r, color, opacity = 1) {
      if (pts.length < 2) return null;
      const curve = new T.CatmullRomCurve3(pts.map(p => V3(...p)));
      const m = new T.Mesh(new T.TubeGeometry(curve, Math.max(8, pts.length * 4), r, 12, false), new T.MeshLambertMaterial({ color, transparent: opacity < 1, opacity }));
      m.renderOrder = 5; marks.add(m); return m;
    }

    /* ---- evidenziazione e strati ---- */
    let hl = null;
    function highlight(id) {
      if (hl) { hl.mesh.material.color.setHex(hl.color); hl.mesh.material.emissive && hl.mesh.material.emissive.setHex(0); hl = null; }
      const p = byId[id]; if (!p) return;
      p.mesh.material.color.setHex(0x22c55e); p.mesh.material.emissive.setHex(0x0b3d1c); hl = p;
    }
    function setLayer(cls, on) {
      if (cls === 'skin') { if (skin) skin.visible = on; return; }
      if (cls === 'fascia') { if (fascia) fascia.visible = on; return; }
      const list = cls === 'vessels' ? [...(groups.artery || []), ...(groups.vein || [])] : groups[cls] || [];
      list.forEach(p => { p.mesh.visible = on; if (p.cutMesh) p.cutMesh.visible = on; });
    }
    function setOpacity(cls, a) {
      if (cls === 'skin') { if (skinMat) { skinMat.opacity = a; skin.visible = a > 0.01; } return; }
      if (cls === 'fascia') { if (fasciaMat) { fasciaMat.opacity = a; fascia.visible = a > 0.01; } return; }
      (groups[cls] || []).forEach(p => { p.mesh.material.opacity = a; p.mesh.material.transparent = a < 1; p.mesh.material.depthWrite = a >= 1; p.mesh.visible = a > 0.01; if (p.cutMesh) p.cutMesh.visible = a > 0.01; });
    }
    function setFat(mm) { fatMM = mm; buildSkin(); }
    /* vene turgide (laccio): le vene si gonfiano lungo le normali */
    function setVeinDistension(mm) {
      veinBoost = mm;
      (groups.vein || []).forEach(p => {
        const P = p.pos, B = p.base, N = p.g.attributes.normal.array;
        for (let i = 0; i < P.length; i++) P[i] = B[i] + N[i] * mm;
        p.g.attributes.position.needsUpdate = true; p.g.computeBoundingSphere();
      });
      buildSkin();
    }
    /* sposta una struttura (vena che «rotola» sotto l'ago) */
    function shiftPart(id, v) {
      const p = byId[id]; if (!p) return;
      const P = p.pos, B = p.base, N = p.g.attributes.normal.array, mm = veinBoost;
      for (let i = 0; i < P.length; i += 3) { P[i] = B[i] + N[i] * mm + v[0]; P[i + 1] = B[i + 1] + N[i + 1] * mm + v[1]; P[i + 2] = B[i + 2] + N[i + 2] * mm + v[2]; }
      p.g.attributes.position.needsUpdate = true; p.g.computeBoundingSphere();
    }

    /* ---- punti notevoli calcolati dalla geometria ---- */
    function extreme(id, f, filt) {
      const p = byId[id]; if (!p) return null; const P = p.pos; let best = null, bv = -Infinity;
      for (let i = 0; i < P.length; i += 3) { const q = [P[i], P[i + 1], P[i + 2]]; if (filt && !filt(q)) continue; const v = f(q); if (v > bv) { bv = v; best = q; } }
      return best;
    }
    function nearestOnPart(id, q) {
      const p = byId[id]; if (!p) return null; const P = p.pos; let best = null, bd = Infinity;
      for (let i = 0; i < P.length; i += 3) { const d = (P[i] - q[0]) ** 2 + (P[i + 1] - q[1]) ** 2 + (P[i + 2] - q[2]) ** 2; if (d < bd) { bd = d; best = [P[i], P[i + 1], P[i + 2]]; } }
      return { p: best, d: Math.sqrt(bd) };
    }
    /* punto della cute più vicino lungo la normale uscente da un punto interno */
    function skinAbove(q, dirHint) {
      const k0 = W ? Math.round((q[0] * W.A[0] + q[1] * W.A[1] + q[2] * W.A[2] - (W.O[0] * W.A[0] + W.O[1] * W.A[1] + W.O[2] * W.A[2])) / W.step) : 0;
      let d = dirHint;
      if (!d && W) { const k = Math.max(0, Math.min(W.NR - 1, k0)); const c = V3(...W.A).multiplyScalar(V3(...q).dot(V3(...W.A))).addScaledVector(V3(...W.U), W.CU[k]).addScaledVector(V3(...W.V), W.CV[k]); d = V3(...q).sub(c).normalize().toArray(); }
      const o = V3(...q).addScaledVector(V3(...d), 200);
      ray.set(o, V3(...d).negate());
      const h = ray.intersectObject(skin, false); if (!h.length) return null;
      const n = V3(...d);
      return { point: h[0].point.clone(), normal: n };
    }

    function render() { renderer.render(scene, cam); }

    return {
      M, parts, byId, groups, scene, cam, renderer, view, clip,
      render, orbit, pan, zoom, setView, setHome, resetView, pickSkin, pickPart, toScreen,
      analyzeLine, crossings, buildNeedle, placeNeedle, hideNeedle, setFlash, setFill,
      clearMarks, addDot, addLine, addRing, addTube, marks, highlight, setLayer, setOpacity, setFat, setVeinDistension, shiftPart,
      extreme, nearestOnPart, skinAbove, get skin() { return skin; }, get fat() { return fatMM; }, W,
    };
  }

  VAP.engine = { create, available: () => !!(window.THREE && webglOk()), COL };
})();

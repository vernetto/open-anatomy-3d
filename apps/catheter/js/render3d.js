/* Virtual Catheter Trainer – vista 3D del bacino (sezione sagittale mediana, paziente supino).
   Anatomia reale: uomo da BodyParts3D (CC BY-SA 2.1 JP), donna dal HuBMAP Human Reference Atlas (CC BY 4.0), vedi ATTRIBUTION.md. Richiede three.js (js/vendor/three.min.js).
   La metà destra del corpo è rimossa da un piano di taglio: le facce interne delle strutture tagliate sono
   disegnate a tinta piatta, così il taglio appare come una sezione piena.
   Il catetere segue l'asse reale dell'uretra; l'angolo del pene deforma pene, uretra e cute attorno alla radice. */
window.VCT = window.VCT || {};

(function () {
  const modelOf = sex => sex === 'female' ? VCT.modelFemale : VCT.modelMale;
  const available = sex => !!(window.THREE && modelOf(sex || 'male') && webglOk());
  let _gl = null;
  function webglOk() {
    if (_gl !== null) return _gl;
    try { const c = document.createElement('canvas'); _gl = !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { _gl = false; }
    return _gl;
  }
  const dec = (b64, Type) => { const s = atob(b64), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return new Type(u.buffer); };
  const smooth = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

  const VIEW_MALE = { cy: 800, cz: 165, halfH: 225 };  // centro (Y, Z in mm) e mezza altezza dell'inquadratura iniziale (zoom 1)

  function create(canvas, sex) {
    const T = window.THREE, M = modelOf(sex || 'male'), VIEW = M.view || VIEW_MALE, hasPenis = !!M.pivot;
    const renderer = new T.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(900, 560, false);
    renderer.localClippingEnabled = true;
    renderer.setClearColor(0xeef3f6);
    const scene = new T.Scene();
    const halfW = VIEW.halfH * 900 / 560;
    const cam = new T.OrthographicCamera(-halfW, halfW, VIEW.halfH, -VIEW.halfH, 1, 3000);
    cam.up.set(0, 0, 1); cam.position.set(-1200, VIEW.cy, VIEW.cz); cam.lookAt(0, VIEW.cy, VIEW.cz);  // da destra: piedi a destra, addome in alto
    /* ---- zoom e spostamento dell'utente: l'inquadratura iniziale (zoom 1) è la più ampia, non si va oltre ---- */
    let zoom = 1, panY = 0, panZ = 0;
    const hw = () => halfW / zoom, hh = () => VIEW.halfH / zoom, cY = () => VIEW.cy + panY, cZ = () => VIEW.cz + panZ;
    function applyCam() {
      const mY = halfW - hw(), mZ = VIEW.halfH - hh();
      panY = Math.max(-mY, Math.min(mY, panY)); panZ = Math.max(-mZ, Math.min(mZ, panZ));
      cam.left = -hw(); cam.right = hw(); cam.top = hh(); cam.bottom = -hh();
      cam.position.set(-1200, cY(), cZ()); cam.lookAt(0, cY(), cZ()); cam.updateProjectionMatrix();
    }
    const toModel = (x, y) => [cY() - (x - 450) * hw() / 450, cZ() - (y - 280) * hh() / 280];   // coordinate del canvas 900×560 -> (Y, Z)
    function zoomAt(f, x = 450, y = 280) {
      const a = toModel(x, y); zoom = Math.max(1, Math.min(8, zoom * f));
      const b = toModel(x, y); panY += a[0] - b[0]; panZ += a[1] - b[1]; applyCam();
    }
    function panBy(dx, dy) { panY += dx * hw() / 450; panZ += dy * hh() / 280; applyCam(); }
    function resetView() { zoom = 1; panY = panZ = 0; applyCam(); }
    scene.add(new T.HemisphereLight(0xffffff, 0x8a7a70, 1.5));
    const sun = new T.DirectionalLight(0xffffff, 1.6); sun.position.set(-600, 300, 500); scene.add(sun);
    const cutPlane = new T.Plane(new T.Vector3(1, 0, 0), 0);    // resta la metà sinistra (x >= 0)

    /* ---- asse del pene: tratto dell'uretra dalla radice (perno) al meato, ricampionato a 1 mm ----
       Il pene non viene ruotato rigidamente (resterebbe curvo, con una gobba alla radice): ogni vertice è espresso
       rispetto all'asse (ascissa s, scostamento d) e ricostruito lungo un asse nuovo, che parte dalla radice con
       la direzione originale, piega verso l'angolo scelto nei primi millimetri e poi prosegue diritto. */
    const line0 = M.urethra.map(p => p.slice());
    let ip = 0, dist = [], dArc = [0], L = 0, NS = 0, C0 = [], T0 = [], phi0 = 0, theta0 = 0, C1 = [], T1 = [];
    const BEND = 40;
    if (hasPenis) {
    const P = M.pivot;
    ip = 0; line0.forEach((p, i) => { if (Math.hypot(p[0] - P[0], p[1] - P[1]) < Math.hypot(line0[ip][0] - P[0], line0[ip][1] - P[1])) ip = i; });
    dist = line0.slice(0, ip + 1).reverse();
    for (let i = 1; i < dist.length; i++) dArc.push(dArc[i - 1] + Math.hypot(dist[i][0] - dist[i - 1][0], dist[i][1] - dist[i - 1][1]));
    L = dArc[dArc.length - 1]; NS = Math.round(L);
    const at0 = sv => { let i = 1; while (i < dArc.length - 1 && dArc[i] < sv) i++; const f = (sv - dArc[i - 1]) / ((dArc[i] - dArc[i - 1]) || 1); return [dist[i - 1][0] + (dist[i][0] - dist[i - 1][0]) * f, dist[i - 1][1] + (dist[i][1] - dist[i - 1][1]) * f]; };
    for (let k = 0; k <= NS; k++) C0.push(at0(k * L / NS));
    for (let k = 0; k <= NS; k++) { const a = C0[Math.max(0, k - 3)], b = C0[Math.min(NS, k + 3)], n = Math.hypot(b[0] - a[0], b[1] - a[1]); T0.push([(b[0] - a[0]) / n, (b[1] - a[1]) / n]); }
    phi0 = Math.atan2(T0[0][1], -T0[0][0]);                       // direzione dell'asse alla radice (0 = verso i piedi, 90° = verso l'alto)
    theta0 = phi0 * 180 / Math.PI;
    C1 = C0; T1 = T0;
    }
    function bendTo(theta) {
      C1 = [C0[0]]; T1 = [];
      for (let k = 0; k <= NS; k++) {
        const phi = phi0 + (theta * Math.PI / 180 - phi0) * smooth(0, BEND, k * L / NS), t = [-Math.cos(phi), Math.sin(phi)];
        T1.push(t); if (k < NS) C1.push([C1[k][0] + t[0] * L / NS, C1[k][1] + t[1] * L / NS]);
      }
    }
    // coordinate di un punto rispetto all'asse a riposo: indice k, scostamento d (normale), e (lungo l'asse, oltre gli estremi)
    function toAxis(y, z) {
      let k = 0, bd = Infinity;
      for (let i = 0; i <= NS; i++) { const dd = (y - C0[i][0]) ** 2 + (z - C0[i][1]) ** 2; if (dd < bd) { bd = dd; k = i; } }
      const dy = y - C0[k][0], dz = z - C0[k][1], t = T0[k];
      return [k, -dy * t[1] + dz * t[0], dy * t[0] + dz * t[1], Math.sqrt(bd)];
    }
    const fromAxis = (k, d, e) => { const c = C1[k], t = T1[k]; return [c[0] + t[0] * e - t[1] * d, c[1] + t[1] * e + t[0] * d]; };

    /* suddivisione a punto medio dei triangoli che toccano i vertici scelti (ogni livello: 1 -> 4 triangoli).
       Serve alla cute del pene, troppo rada per deformarsi bene quando il prepuzio viene retratto. */
    function subdivide(pos, idx, pick, levels) {
      let P = Array.from(pos), I = Array.from(idx), sel = new Set();
      for (let i = 0; i < P.length / 3; i++) if (pick(P[i * 3], P[i * 3 + 1], P[i * 3 + 2])) sel.add(i);
      for (let lv = 0; lv < levels; lv++) {
        const mid = new Map(), out = [], nextSel = new Set(sel);
        const m = (a, b) => { const key = a < b ? a + '_' + b : b + '_' + a; let v = mid.get(key);
          if (v === undefined) { v = P.length / 3; P.push((P[a * 3] + P[b * 3]) / 2, (P[a * 3 + 1] + P[b * 3 + 1]) / 2, (P[a * 3 + 2] + P[b * 3 + 2]) / 2); mid.set(key, v); nextSel.add(v); }
          return v; };
        for (let t = 0; t < I.length; t += 3) {
          const a = I[t], b = I[t + 1], c = I[t + 2];
          if (!(sel.has(a) || sel.has(b) || sel.has(c))) { out.push(a, b, c); continue; }
          const ab = m(a, b), bc = m(b, c), ca = m(c, a);
          out.push(a, ab, ca, ab, b, bc, ca, bc, c, ab, bc, ca);
        }
        I = out; sel = nextSel;
      }
      return [new Float32Array(P), new Uint32Array(I)];
    }

    /* ---- strutture ---- */
    const deform = [], RETR = 32;    // RETR: mm di cute (prepuzio) oltre la corona, dalla punta
    M.parts.forEach(p => {
      const q = dec(p.pos, Uint16Array);
      let pos = new Float32Array(q.length), index = dec(p.idx, p.idx32 ? Uint32Array : Uint16Array);
      for (let i = 0; i < q.length; i++) pos[i] = M.min[i % 3] + q[i] / 65535 * M.size[i % 3];
      if (p.id === 'skin' && p.penis && hasPenis)          // cute del pene più fitta (vicino all'asse, oltre la radice)
        [pos, index] = subdivide(pos, index, (x, y, z) => { const [k, , e, r] = toAxis(y, z); return k > 0 && Math.hypot(x, r) < 42 && e > -10; }, 3);
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.BufferAttribute(pos, 3));
      g.setIndex(new T.BufferAttribute(index, 1));
      g.computeVertexNormals();
      const clip = [cutPlane];
      if (p.id !== 'skin') scene.add(new T.Mesh(g, new T.MeshLambertMaterial({ color: p.color, side: T.FrontSide, clippingPlanes: clip })));
      if (p.cut && !(p.id === 'skin' && M.section)) {
        // la cute fa da sfondo (interno del corpo): non scrive la profondità, così non nasconde le strutture laterali
        const m = new T.Mesh(g, new T.MeshBasicMaterial({ color: p.cutColor, side: T.BackSide, clippingPlanes: clip, depthWrite: p.id !== 'skin' }));
        if (p.id === 'skin') m.renderOrder = -2;
        scene.add(m);
      }
      if (p.penis && hasPenis) {
        const n = pos.length / 3, ax = new Float32Array(n * 3), w = new Float32Array(n);
        for (let i = 0; i < n; i++) {
          const [k, d, e, r] = toAxis(pos[i * 3 + 1], pos[i * 3 + 2]);
          ax[i * 3] = k; ax[i * 3 + 1] = d; ax[i * 3 + 2] = e;
          // la cute segue il pene solo vicino all'asse (non addome e cosce); ciò che sta dietro la radice resta fermo
          w[i] = (k === 0 && e <= 0) ? 0 : (p.id === 'skin' ? 1 - smooth(30, 40, Math.hypot(pos[i * 3], r)) : 1);
        }
        const d = { g, base: pos.slice(), w, ax };
        if (p.id === 'skin') {
          // prepuzio retratto: la cute oltre un piano perpendicolare al pene, RETR mm prima della punta, viene
          // riportata dietro quel piano (anello di 5 mm, un po' più largo). Posizione a riposo calcolata una volta sola.
          const tipR = C0[NS], tR = T0[NS], ax2 = new Float32Array(n * 3), moved = new Uint8Array(n);
          for (let i = 0; i < n; i++) {
            const y = pos[i * 3 + 1], z = pos[i * 3 + 2], proj = (y - tipR[0]) * tR[0] + (z - tipR[1]) * tR[1];
            if (w[i] === 0 || proj <= -RETR || ax[i * 3] * L / NS + ax[i * 3 + 2] < L - RETR - 8) continue;   // oltre il piano e nell'ultimo tratto dell'asse
            const f = Math.min(1, (proj + RETR) / (RETR + 10)), p2 = -RETR - 5 * Math.sin(f * Math.PI / 2), bulge = 1 + 0.08 * Math.sin(f * Math.PI);
            const qy = y - tipR[0] - tR[0] * proj, qz = z - tipR[1] - tR[1] * proj;
            const [k, dd, e] = toAxis(tipR[0] + tR[0] * p2 + qy * bulge, tipR[1] + tR[1] * p2 + qz * bulge);
            ax2[i * 3] = k; ax2[i * 3 + 1] = dd; ax2[i * 3 + 2] = e; moved[i] = 1;
          }
          d.ax2 = ax2; d.moved = moved;
        }
        deform.push(d);
      }
    });

    /* ---- superficie del taglio: profilo reale del corpo sul piano mediano (modello femminile) ----
       Disegnata per prima e senza profondità, come sfondo delle strutture tagliate. */
    if (M.section) {
      const sh = new T.Shape(M.section.map(([y, z]) => new T.Vector2(y, z)));
      const g = new T.ShapeGeometry(sh), pos = g.attributes.position.array;
      for (let i = 0; i < pos.length; i += 3) { const y = pos[i], z = pos[i + 1]; pos[i] = 0.5; pos[i + 1] = y; pos[i + 2] = z; }   // (x, y) della forma -> (Y, Z)
      const skin = M.parts.find(q => q.id === 'skin');
      const sec = new T.Mesh(g, new T.MeshBasicMaterial({ color: skin ? skin.cutColor : 0xf0c8ac, side: T.DoubleSide, depthWrite: false }));
      sec.renderOrder = -2; scene.add(sec);
    }

    /* ---- scroto (assente nel modello): sacca di cute attorno al testicolo, tagliata sul piano mediano ---- */
    if (hasPenis) {
    const scr = new T.SphereGeometry(1, 28, 20); scr.scale(27, 30, 24); scr.rotateX(-0.5); scr.translate(0, 705, 152);
    const scrM = new T.Mesh(scr, new T.MeshBasicMaterial({ color: 0xe0a88c, side: T.BackSide, clippingPlanes: [cutPlane], depthWrite: false })); scrM.renderOrder = -1.5; scene.add(scrM);
    const scrIn = new T.SphereGeometry(1, 28, 20); scrIn.scale(24.5, 27.5, 21.5); scrIn.rotateX(-0.5); scrIn.translate(0, 705, 152);
    const scrI = new T.Mesh(scrIn, new T.MeshBasicMaterial({ color: 0xf0c8ac, side: T.BackSide, clippingPlanes: [cutPlane], depthWrite: false })); scrI.renderOrder = -1; scene.add(scrI);
    }

    /* ---- prepuzio: nel modello la cute copre la punta del pene (prepuzio non retratto). Per retrarlo, la cute
       degli ultimi RETR mm è spinta indietro in un anello dietro la corona (vedi le strutture): si scopre il glande. */
    let retracted = false;
    function axisPoint(sv, d) {                             // (Y, Z) a distanza sv (mm) dalla radice lungo l'asse piegato, scostato di d
      const k = Math.max(0, Math.min(NS, Math.floor(sv * NS / L))), e = sv - k * L / NS;
      return fromAxis(k, d, e);
    }

    /* ---- catetere, palloncino, sfintere, segni ---- */
    const catMat = new T.MeshLambertMaterial({ color: 0xf3ead2 });
    const cat = new T.Mesh(new T.BufferGeometry(), catMat); scene.add(cat);
    const hub = new T.Mesh(new T.CylinderGeometry(4.5, 2.6, 14, 16), new T.MeshLambertMaterial({ color: 0x2e9e4b })); scene.add(hub);
    const tipBall = new T.Mesh(new T.SphereGeometry(1, 16, 12), catMat); scene.add(tipBall);
    const balloon = new T.Mesh(new T.SphereGeometry(9, 24, 16), new T.MeshLambertMaterial({ color: 0x9fd0ff, transparent: true, opacity: 0.8 })); scene.add(balloon);
    const sph = new T.Mesh(new T.TorusGeometry(6.5, 1.3, 10, 32), new T.MeshBasicMaterial({ color: 0xc0392b })); sph.rotation.y = Math.PI / 2; scene.add(sph);
    const marks = new T.Group(); scene.add(marks);
    const drops = [0, 1, 2].map(() => { const d = new T.Mesh(new T.SphereGeometry(1.8, 10, 8), new T.MeshBasicMaterial({ color: 0xf2cf3c })); scene.add(d); return d; });

    /* ---- asse dell'uretra deformato e corrispondenza cm <-> anatomia ---- */
    let line = [], arc = [], anchorArc = [], curAngle = null;
    function arcOf(pts) { const a = [0]; for (let i = 1; i < pts.length; i++) a.push(a[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); return a; }
    const full0 = line0.concat(M.bladderPath), arc0 = arcOf(full0);
    anchorArc = [[0, 0]].concat(M.anchors.map(([cm, y, z]) => {
      let best = 0, bd = Infinity; full0.forEach((p, i) => { const d = Math.hypot(p[0] - y, p[1] - z); if (d < bd) { bd = d; best = i; } });
      return [cm, arc0[best]];
    })).concat([[M.endCm || 25, arc0[arc0.length - 1]]]);

    function setAngle(theta, retr = retracted) {
      if (theta === curAngle && retr === retracted) return; curAngle = theta; retracted = retr;
      if (!hasPenis) { line = line0.concat(M.bladderPath); arc = arcOf(line); return; }
      bendTo(theta);
      deform.forEach(({ g, base, w, ax, ax2, moved }) => {
        const pos = g.attributes.position.array;
        for (let i = 0; i < w.length; i++) {
          if (w[i] === 0) continue;
          const A = retracted && moved && moved[i] ? ax2 : ax, r = fromAxis(A[i * 3], A[i * 3 + 1], A[i * 3 + 2]);
          const by = base[i * 3 + 1], bz = base[i * 3 + 2];
          pos[i * 3 + 1] = by + (r[0] - by) * w[i]; pos[i * 3 + 2] = bz + (r[1] - bz) * w[i];
        }
        g.attributes.position.needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere();
      });
      const at1 = sv => { const x = Math.max(0, Math.min(NS, sv * NS / L)), k = Math.min(NS - 1, Math.floor(x)), f = x - k; return [C1[k][0] + (C1[k + 1][0] - C1[k][0]) * f, C1[k][1] + (C1[k + 1][1] - C1[k][1]) * f]; };
      line = line0.map((p, i) => i <= ip ? at1(dArc[ip - i]) : p).concat(M.bladderPath);
      arc = arcOf(line);
    }
    function cmToArc(cm) {
      if (cm <= 0) return cm * 10;                       // fuori dal corpo: 10 mm per cm
      for (let i = 1; i < anchorArc.length; i++) if (cm <= anchorArc[i][0]) {
        const [c0, a0] = anchorArc[i - 1], [c1, a1] = anchorArc[i];
        return a0 + (a1 - a0) * (cm - c0) / (c1 - c0);
      }
      return arc[arc.length - 1];
    }
    function pointAtArc(a) {
      if (a <= 0) { const p = line[0], q = line[2], n = Math.hypot(p[0] - q[0], p[1] - q[1]); return [p[0] + (p[0] - q[0]) / n * -a, p[1] + (p[1] - q[1]) / n * -a]; }
      for (let i = 1; i < line.length; i++) if (a <= arc[i]) { const f = (a - arc[i - 1]) / ((arc[i] - arc[i - 1]) || 1); return [line[i - 1][0] + (line[i][0] - line[i - 1][0]) * f, line[i - 1][1] + (line[i][1] - line[i - 1][1]) * f]; }
      return line[line.length - 1];
    }
    const pointAtCm = cm => pointAtArc(cmToArc(cm));

    let lastKey = '';
    function draw(st, opts) {
      opts = opts || {};
      setAngle(st.angle, hasPenis && !!st.foreskinRetracted);
      const show = !!opts.showCatheter, r = Math.max(1.6, st.ch / 6);     // Ch/3 = diametro in mm
      cat.visible = hub.visible = tipBall.visible = show;
      const tip = st.tip, outCm = Math.min(Math.max(0, st.catheterCm - Math.max(0, tip)), M.outMaxCm || 13);   // tratto esterno visibile: il raccordo resta inquadrato
      if (show) {
        const key = [tip.toFixed(2), st.angle, st.ch, outCm.toFixed(1)].join('|');
        if (key !== lastKey) {
          lastKey = key;
          const a0 = cmToArc(tip) , aEnd = Math.min(0, cmToArc(Math.min(tip, 0))) - outCm * 10, pts = [];
          const n = Math.max(8, Math.ceil((a0 - aEnd) / 3));
          for (let i = 0; i <= n; i++) { const p = pointAtArc(aEnd + (a0 - aEnd) * i / n); pts.push(new T.Vector3(0, p[0], p[1])); }
          cat.geometry.dispose();
          cat.geometry = new T.TubeGeometry(new T.CatmullRomCurve3(pts), n * 2, r, 10, false);
          const e = pts[0], e2 = pts[1];
          hub.position.copy(e); hub.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3().subVectors(e, e2).normalize());
          hub.material.color.set((VCT.render.CH_COLORS[st.ch] || '#2e9e4b'));
          tipBall.position.copy(pts[n]); tipBall.scale.setScalar(r);
        }
      }
      const tp = pointAtCm(tip);
      balloon.visible = show && !!st.balloon;
      if (balloon.visible) { const b = pointAtCm(tip - 1); balloon.position.set(0, b[0], b[1]); balloon.material.color.set(st.balloonInUrethra ? 0xe57373 : 0x9fd0ff); balloon.scale.setScalar(st.balloonInUrethra ? 0.6 : 1); }
      const s = pointAtCm(M.sphincterCm || 16.4); sph.position.set(0, s[0], s[1]); sph.material.color.set(st.tone < 0.6 ? 0x4caf50 : 0xc0392b);
      while (marks.children.length > st.traumas.length) marks.remove(marks.children[marks.children.length - 1]);
      st.traumas.forEach((tr, i) => {
        if (!marks.children[i]) marks.add(new T.Mesh(new T.SphereGeometry(4.5, 12, 10), new T.MeshBasicMaterial({ color: 0xc80000 })));
        const p = pointAtCm(tr.cm); marks.children[i].position.set(-3, p[0], p[1]);
      });
      const flow = !!(show && st.urineFlow && !st.balloonInUrethra), e = hub.position, k = (performance.now() / 500) % 1;
      // le gocce escono dall'apertura del raccordo (estremità libera del cilindro) e cadono verso il letto (-Z)
      const mouth = new T.Vector3(0, 7, 0).applyQuaternion(hub.quaternion).add(e);
      drops.forEach((d, i) => { d.visible = flow; if (flow) { d.scale.setScalar(hh() / 110);   // stessa grandezza sullo schermo a ogni zoom
        const f = (k + i / 3) % 1; d.position.set(-6, mouth.y, mouth.z - 3 - f * 34); } });
      renderer.render(scene, cam);
    }
    // coordinate del canvas (900×560) di un punto a "cm" lungo l'uretra: per etichette ed evidenziazioni
    function project(cm) { const p = pointAtCm(cm); return { x: 450 - (p[0] - cY()) * 450 / hw(), y: 280 - (p[1] - cZ()) * 280 / hh() }; }
    function dispose() { renderer.dispose(); scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); }

    setAngle(40);
    return { draw, project, dispose, theta0, zoomAt, panBy, resetView, get zoom() { return zoom; } };
  }

  VCT.render3d = { available, create };
})();

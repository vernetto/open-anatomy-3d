/* Accessi e procedure – simulazioni 3D.
   NeedleSim: prelievo venoso, emogasanalisi, intramuscolare (ago libero sulla cute: punto, direzione, angolo, profondità).
   NgtSim: sondino naso-gastrico (percorso anatomico con bivio laringe/esofago, misura NEX, verifica del pH). */
window.VAP = window.VAP || {};
(function () {
  const t = VAP.t, L = VAP.L, U = () => VAP.ui;
  const T = () => window.THREE;
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const el = (tag, attrs = {}, html = '') => { const e = document.createElement(tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (html) e.innerHTML = html; return e; };
  const pname = p => p ? (VAP.lang === 'it' ? p.it : p.en) : '';
  const CLSCOL = { fascia: '#e2c7bd', skin: '#f1c7a8', fat: '#f7e3a8', muscle: '#c0504a', tendon: '#d9cfb9', bone: '#d8cba8', cartilage: '#a9cfe0', artery: '#d62828', vein: '#2f5fc0', nerve: '#f4c430', gut: '#e39a9a', airway: '#8cc7de', lung: '#f2b8c2', organ: '#a0583e' };

  /* ---------- scena condivisa: canvas WebGL + canvas 2D sovrapposto + messaggi ---------- */
  function Stage(region, engineOpts) {
    const wrap = el('div', { class: 'cvwrap' });
    const gl = el('canvas', { class: 'cv gl', width: 900, height: 600 });
    const over = el('canvas', { class: 'cv over', width: 900, height: 600 });
    const msg = el('div', { class: 'msg' });
    const zoom = el('div', { class: 'zoombox' }, '<button type="button" data-z="in" title="+">+</button><button type="button" data-z="out" title="−">−</button><button type="button" data-z="reset" title="⟲">⟲</button>');
    const hint = el('div', { class: 'draghint' });
    wrap.append(gl, over, msg, zoom, hint);
    const eng = VAP.engine.create(gl, region, engineOpts);
    const ctx = over.getContext('2d');
    let msgTimer = 0;
    const S = {
      wrap, gl, over, ctx, eng, msg, hint, labels: [], overlays: [],
      say(text, kind = 'info', ms = 3800) { msg.textContent = text; msg.className = 'msg show ' + kind; clearTimeout(msgTimer); if (ms) msgTimer = setTimeout(() => msg.className = 'msg ' + kind, ms); },
      showHint(text, on = true) { hint.textContent = text; hint.classList.toggle('show', on); },
      draw() {
        eng.render();
        ctx.clearRect(0, 0, 900, 600);
        S.overlays.forEach(f => f(ctx));
        // etichette: a destra o a sinistra del punto, distanziate in verticale per non sovrapporsi
        ctx.font = '600 13px Segoe UI, Arial';
        const LB = S.labels.map(l => { const [x, y, z] = eng.toScreen(V3(...l.p)); return { l, x, y, z, w: ctx.measureText(l.text).width + 12 }; }).filter(o => o.z <= 1);
        const cx = LB.reduce((a, o) => a + o.x, 0) / (LB.length || 1);
        for (const sideL of [true, false]) {
          const g = LB.filter(o => (o.x < cx) === sideL).sort((a, b) => a.y - b.y); let last = -1e9;
          g.forEach(o => { o.ly = Math.max(o.y - 30, last + 24); last = o.ly; o.lx = sideL ? Math.min(o.x - 60, cx - 120) - o.w : Math.max(o.x + 60, cx + 120); });
        }
        for (const o of LB) {
          const { l, x, y, w } = o;
          const lx = clamp(o.lx, 4, 896 - w), ly = clamp(o.ly + 5, 14, 590);
          ctx.strokeStyle = l.color || '#1f2d36'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(lx + (lx > x ? 0 : w), ly - 5); ctx.stroke();
          ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fillRect(lx, ly - 15, w, 20); ctx.strokeRect(lx, ly - 15, w, 20);
          ctx.fillStyle = l.color || '#1f2d36'; ctx.fillText(l.text, lx + 6, ly);
          ctx.beginPath(); ctx.arc(x, y, 3, 0, 7); ctx.fill();
        }
      },
    };
    zoom.addEventListener('click', e => { const z = e.target.dataset.z; if (!z) return; if (z === 'in') eng.zoom(0.8); else if (z === 'out') eng.zoom(1.25); else eng.resetView(); S.draw(); });
    /* mouse: sinistro = ruota (o azione della simulazione), destro / Maiusc = sposta, rotella = zoom o profondità */
    let drag = null;
    const pos = e => { const r = over.getBoundingClientRect(); return [(e.clientX - r.left) * 900 / r.width, (e.clientY - r.top) * 600 / r.height]; };
    over.addEventListener('contextmenu', e => e.preventDefault());
    over.addEventListener('pointerdown', e => {
      const [x, y] = pos(e); over.setPointerCapture(e.pointerId);
      const mode = (e.button === 2 || e.shiftKey) ? 'pan' : (S.onDown && S.onDown(x, y, e)) || 'orbit';
      drag = { x, y, x0: x, y0: y, mode, moved: false };
    });
    over.addEventListener('pointermove', e => {
      const [x, y] = pos(e);
      if (!drag) { S.onHover && S.onHover(x, y); return; }
      const dx = x - drag.x, dy = y - drag.y; drag.x = x; drag.y = y;
      if (Math.abs(x - drag.x0) + Math.abs(y - drag.y0) > 4) drag.moved = true;
      if (drag.mode === 'orbit') eng.orbit(dx, dy); else if (drag.mode === 'pan') eng.pan(dx, dy); else if (S.onDrag) S.onDrag(dx, dy, drag);
      S.draw();
    });
    over.addEventListener('pointerup', e => {
      const [x, y] = pos(e);
      if (drag && !drag.moved && drag.mode !== 'pan' && S.onClick) S.onClick(x, y, e);
      if (drag && S.onUp) S.onUp(drag);
      drag = null; S.draw();
    });
    over.addEventListener('wheel', e => {
      e.preventDefault();
      if (!e.ctrlKey && S.onWheel && S.onWheel(e.deltaY)) { S.draw(); return; }
      eng.zoom(e.deltaY > 0 ? 1.12 : 0.89); S.draw();
    }, { passive: false });
    return S;
  }

  /* posizione «rappresentativa» di una struttura: il vertice più vicino a un punto */
  function anchorOf(eng, id, near) {
    const p = eng.byId[id]; if (!p) return null;
    if (!near) { const c = p.g.boundingSphere.center; near = [c.x, c.y, c.z]; }
    return eng.nearestOnPart(id, near).p;
  }

  /* ====================== ESPLORATORE DELL'ANATOMIA ====================== */
  function AnatomyView(proc, stage) {
    const eng = stage.eng, root = el('div', { class: 'anat' });
    const focus = proc.proc.view && proc.proc.view.focus;
    const center = focus ? anchorOf(eng, focus) : null;
    const showLabels = { on: true };
    function labels() {
      stage.labels = showLabels.on ? proc.anatomy.structures.filter(s => eng.byId[s.id] && eng.byId[s.id].mesh.visible).map(s => ({
        p: anchorOf(eng, s.id, center || undefined), text: pname(eng.byId[s.id]),
        color: s.role === 'target' ? '#1d6d36' : s.role === 'danger' ? '#a12727' : '#0b4f6c',
      })) : [];
    }
    return { root, labels, showLabels, center };
  }

  /* ====================== AGO ====================== */
  function NeedleSim(proc, stage, ctl) {
    const eng = stage.eng, P = proc.proc, W = eng.W, mode = ctl.mode;
    const A = V3(...W.A), proximal = A.clone().negate();   // A va dall'alto in basso: verso il cuore = −A
    const st = {
      entry: null, normal: null, angle: P.angle, az: 0, depth: 0, len: P.needle.length, attempts: 0,
      tourniquet: false, tqStart: 0, tqMax: 0, anchored: false, rolled: {}, events: [], log: new Set(),
      inside: null, wasIn: {}, flash: null, done: false, sampled: false, landmarks: {}, ztrack: false, injected: null,
      insertAngle: null, siteOk: null, palpate: false, wristExt: false, released: null, filled: 0, removedAfter: null,
    };
    ctl.state = st;
    const ev = (key, kind, text) => { if (st.log.has(key)) return; st.log.add(key); st.events.push({ key, kind, text: t(text), time: Date.now() }); ctl.onEvent && ctl.onEvent(key, kind, text); };

    eng.buildNeedle(Object.assign({}, P.needle, { length: st.len }));
    /* direzione dell'ago: in piano tangente, riferimento = verso il cuore (o verso il basso per l'anca) */
    function frame() {
      const n = st.normal.clone();
      let ref = (proc.id === 'imvg' ? V3(0, -1, 0) : proximal.clone());
      ref.addScaledVector(n, -ref.dot(n)).normalize();
      const q = new THREE.Quaternion().setFromAxisAngle(n, st.az * Math.PI / 180);
      const tdir = ref.applyQuaternion(q);
      const a = st.angle * Math.PI / 180;
      return tdir.multiplyScalar(Math.cos(a)).addScaledVector(n, -Math.sin(a)).normalize();
    }
    let dir = null, an = null, ahead = null;
    /* direzione iniziale: lungo il vaso bersaglio più vicino, verso il cuore (come si allinea l'ago alla vena guardandola) */
    function alignToVessel() {
      const ids = (P.alignTo || P.targets || []).filter(id => eng.byId[id]); if (!ids.length || proc.id === 'imvg') return;
      const e = st.entry.toArray(); let best = null;
      ids.forEach(id => { const n = eng.nearestOnPart(id, e); if (n && (!best || n.d < best.d)) best = { id, ...n }; });
      if (!best || best.d > 14) return;
      const P0 = eng.byId[best.id].pos, pts = [];
      for (let i = 0; i < P0.length; i += 3) { const q = [P0[i], P0[i + 1], P0[i + 2]]; if (Math.hypot(q[0] - best.p[0], q[1] - best.p[1], q[2] - best.p[2]) < 14) pts.push(q); }
      if (pts.length < 4) return;
      const m = [0, 1, 2].map(k => pts.reduce((a, q) => a + q[k], 0) / pts.length), C = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
      pts.forEach(q => { for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) C[a][b] += (q[a] - m[a]) * (q[b] - m[b]); });
      let v = [1, 1, 1]; for (let it = 0; it < 40; it++) { const w = [0, 1, 2].map(a => C[a][0] * v[0] + C[a][1] * v[1] + C[a][2] * v[2]); const n = Math.hypot(...w) || 1; v = w.map(x => x / n); }
      const n = st.normal, dv = V3(...v); dv.addScaledVector(n, -dv.dot(n)).normalize();
      const ref = proximal.clone(); ref.addScaledVector(n, -ref.dot(n)).normalize();
      if (dv.dot(ref) < 0) dv.negate();
      let a = Math.acos(clamp(dv.dot(ref), -1, 1)) * 180 / Math.PI; if (V3().crossVectors(ref, dv).dot(n) < 0) a = -a;
      st.az = Math.round(clamp(a, -90, 90)); st.alignedTo = best.id;
      // rifinitura: tra le direzioni vicine, quella che percorre più a lungo il vaso (come seguire la vena con lo sguardo)
      const o = st.entry.toArray(), az0 = st.az; let bestAz = az0, bestLen = 0;
      for (let da = -36; da <= 36; da += 3) {
        st.az = az0 + da; const d = frame().toArray(), r = eng.analyzeLine(o, d, 25);
        const len = r.segments.filter(x => x.id === best.id).reduce((s, x) => s + (x.to - x.from), 0) - Math.abs(da) * 0.01;
        if (len > bestLen) { bestLen = len; bestAz = st.az; }
      }
      st.az = Math.round(clamp(bestAz, -90, 90));
    }

    function partName(id) { return id === 'skin' ? t(U().skin) : id === 'subcutis' ? t(U().fat) : id === 'deep' ? t(L('Fascia e connettivo profondo', 'Fascia and deep connective tissue')) : pname(eng.byId[id]); }
    /* vista di lato all'ago: si vede l'angolo con la cute */
    function sideView() {
      if (!st.entry || !dir) return;
      const s = V3().crossVectors(dir, st.normal).normalize();
      eng.setView({ target: st.entry.clone().addScaledVector(dir, Math.max(8, st.depth * 0.6)).toArray(), dir: s.toArray(), up: st.normal.toArray(), dist: 120 });
      stage.draw();
    }

    function update() {
      if (!st.entry) { eng.hideNeedle(); stage.draw(); ctl.refresh && ctl.refresh(); return; }
      dir = frame();
      const o = st.entry.toArray(), d = dir.toArray();
      an = eng.analyzeLine(o, d, Math.max(0.01, st.depth));
      // l'osso ferma l'ago
      if (an.bone && st.depth > an.bone.t + 0.2) {
        st.depth = an.bone.t; an = eng.analyzeLine(o, d, Math.max(0.01, st.depth));
        ev('bone', 'warn', L('Hai toccato l\'osso (periostio): dolore. Ritira di 1–2 mm.', 'You hit bone (periosteum): pain. Withdraw 1–2 mm.'));
        stage.say(t(L('Contatto con l\'osso: ritira di 1–2 mm.', 'Bone contact: withdraw 1–2 mm.')), 'warn');
      }
      ahead = mode === 'training' ? eng.analyzeLine(o, d, st.depth + 45) : null;
      eng.placeNeedle(o, d, st.depth, st.normal.toArray());
      // dove sta la punta?
      const tip = st.depth;
      const inside = an.segments.filter(s => s.from <= tip && s.to >= tip - 0.01 && s.id !== 'skin' && s.id !== 'subcutis');
      let tipSeg = inside.find(s => s.cls === 'artery') || inside.find(s => s.cls === 'vein') || inside.find(s => s.cls === 'tendon') || inside.find(s => s.cls === 'muscle') || inside.find(s => s.cls === 'bone') || inside[0]
        || an.segments.find(s => (s.id === 'subcutis' || s.id === 'skin') && s.from <= tip && s.to >= tip);
      if (!tipSeg && st.depth > 0.5) tipSeg = { id: 'deep', cls: 'fascia', from: 0, to: tip };
      st.inside = tipSeg || null;
      st.tipCls = tipSeg ? tipSeg.cls : null;
      // nervi
      const nh = an.nerves.filter(n => n.dist < 0.9 && n.t <= tip + 0.5);
      if (nh.length && st.depth > 1) {
        const n = nh[0]; st.nerveHit = n.id;
        ev('nerve:' + n.id, 'bad', L(`Hai colpito il ${pname(n.part).toLowerCase()}: scossa elettrica e dolore irradiato. Estrai subito l'ago.`, `You hit the ${pname(n.part).toLowerCase()}: electric shock and radiating pain. Remove the needle at once.`));
        stage.say('⚡ ' + t(L(`Nervo colpito: ${pname(n.part)}. Il paziente sente una scossa! Estrai subito l'ago.`, `Nerve hit: ${pname(n.part)}. The patient feels an electric shock! Remove the needle at once.`)), 'bad', 6000);
        stage.wrap.classList.add('shock'); setTimeout(() => stage.wrap.classList.remove('shock'), 700);
      }
      ctl.afterUpdate && ctl.afterUpdate(st, an, inside);
      stage.draw(); ctl.refresh && ctl.refresh();
    }

    /* disegno: linea di mira (allenamento) e cerchio dell'ingresso */
    stage.overlays = [ctx => {
      if (!st.entry || !dir) return;
      if (mode === 'training' && !st.done) {
        const a = eng.toScreen(st.entry.clone().addScaledVector(dir, st.depth)), b = eng.toScreen(st.entry.clone().addScaledVector(dir, st.depth + 45));
        ctx.setLineDash([5, 5]); ctx.strokeStyle = '#1d6fb8'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.setLineDash([]);
      }
      const e = eng.toScreen(st.entry); ctx.strokeStyle = '#1d6fb8'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(e[0], e[1], 7, 0, 7); ctx.stroke();
    }];

    /* ---- input ---- */
    stage.onClick = (x, y) => {
      if (ctl.onSiteClick && ctl.onSiteClick(x, y)) return;
      if (st.depth > 0.5 || st.done) return;
      const h = eng.pickSkin(x, y); if (!h) return;
      st.entry = h.point; st.normal = h.normal; st.depth = 0; st.rolled = {};
      alignToVessel();
      ctl.onSite && ctl.onSite(st);
      update();
    };
    stage.onDown = () => (st.entry && !st.done && (st.depth > 0.5 || ctl.armed)) ? 'needle' : null;
    stage.onDrag = (dx, dy) => advance(-dy * 0.12);
    stage.onWheel = dy => { if (!st.entry || st.done) return false; if (st.depth <= 0.5 && !ctl.armed) return false; advance(-Math.sign(dy) * 0.8); return true; };
    function advance(mm) {
      if (!st.entry || st.done) return;
      const before = st.depth;
      st.depth = clamp(st.depth + mm, 0, st.len - 1);
      if (before <= 0 && st.depth > 0) {
        st.attempts++; st.insertAngle = st.angle; st.log.forEach(k => { if (k.startsWith('tr:')) st.log.delete(k); });
        ctl.onPuncture && ctl.onPuncture(st);
      }
      update();
    }
    function withdrawAll() {
      if (st.depth > 0) ctl.onWithdraw && ctl.onWithdraw(st);
      st.depth = 0; st.inside = null; st.nerveHit = null; eng.setFlash(null);
      Object.keys(st.rolled).forEach(id => eng.shiftPart(id, [0, 0, 0])); st.rolled = {};
      update();
    }
    const api = { st, update, advance, withdrawAll, sideView, get an() { return an; }, get ahead() { return ahead; }, get dir() { return dir; }, partName, ev,
      setAngle(a) { if (st.depth > 0.5) return; st.angle = a; update(); }, setAz(a) { if (st.depth > 0.5) return; st.az = a; update(); },
      setLen(l) { st.len = l; eng.buildNeedle(Object.assign({}, P.needle, { length: l })); update(); } };
    return api;
  }

  /* striscia degli strati attraversati */
  function drawStrip(cv, an, ahead, depth, len, partName) {
    const c = cv.getContext('2d'), Wd = cv.width, H = cv.height, sx = x => 8 + x / len * (Wd - 16);
    c.clearRect(0, 0, Wd, H);
    c.fillStyle = '#f4f7f9'; c.fillRect(8, 18, Wd - 16, 26);
    const segs = (ahead || an) ? (ahead || an).segments : [];
    const order = { skin: 0, fat: 1, muscle: 2, tendon: 3, cartilage: 3, vein: 4, artery: 5, bone: 6, gut: 2, airway: 2, organ: 2, lung: 2 };
    [...segs].sort((a, b) => (order[a.cls] || 0) - (order[b.cls] || 0)).forEach(s => {
      const x0 = sx(Math.min(len, s.from)), x1 = sx(Math.min(len, s.to)); if (x1 <= x0) return;
      c.globalAlpha = s.from < depth ? 1 : 0.35; c.fillStyle = CLSCOL[s.cls] || '#ccc'; c.fillRect(x0, 18, Math.max(1.5, x1 - x0), 26);
    });
    c.globalAlpha = 1;
    (ahead || an || { nerves: [] }).nerves.forEach(n => { if (n.dist < 3) { const x = sx(Math.min(len, n.t)); c.fillStyle = '#f4c430'; c.beginPath(); c.moveTo(x, 14); c.lineTo(x - 5, 4); c.lineTo(x + 5, 4); c.fill(); } });
    const x = sx(depth); c.fillStyle = '#1f2d36'; c.fillRect(x - 1, 12, 2.5, 38);
    c.font = '11px Segoe UI, Arial'; c.fillStyle = '#556';
    for (let m = 0; m <= len; m += 5) { const xx = sx(m); c.fillRect(xx, 46, 1, m % 10 ? 3 : 6); if (m % 10 === 0) c.fillText(m + ' mm', xx - 8, 62); }
  }

  /* ====================== SONDINO NASO-GASTRICO ====================== */
  const NG_MAIN = [[6, 1553, 132], [6, 1555, 116], [6, 1555, 104], [6, 1555, 90], [6, 1556, 76], [6, 1557, 62], [5, 1557, 48], [4, 1555, 36], [3, 1549, 24], [2, 1540, 16], [2, 1528, 12], [2, 1515, 9],
    [2, 1501, 6], [1, 1488, 3], [1, 1476, 2], [1, 1464, 0], [1, 1452, -1], [1, 1440, -4], [1, 1428, -8], [1, 1416, -10], [1, 1404, -14], [1, 1392, -17], [1, 1380, -20], [1, 1368, -24], [1, 1356, -26],
    [2, 1344, -28], [2, 1332, -29], [2, 1320, -29], [2, 1308, -28], [2, 1296, -26], [2, 1284, -23], [1, 1272, -19], [1, 1260, -14], [1, 1248, -9], [1, 1236, -4], [2, 1224, 2], [6, 1212, 8], [10, 1202, 13],
    [20, 1193, 21], [33, 1182, 28], [46, 1168, 34], [56, 1153, 41], [61, 1140, 50], [60, 1128, 60], [54, 1120, 68], [46, 1114, 74]];
  const NG_AIR = [[2, 1515, 9], [1, 1505, 15], [1, 1492, 16], [1, 1478, 12], [0, 1464, 10], [0, 1450, 10], [0, 1435, 8], [0, 1420, 4], [0, 1405, 0], [0, 1390, -4], [0, 1376, -8], [-3, 1364, -12], [-9, 1354, -16], [-16, 1344, -20], [-22, 1334, -24]];
  const NG_UP = [[6, 1555, 104], [6, 1560, 96], [6, 1569, 88], [6, 1580, 80], [6, 1590, 73], [5, 1596, 67]];
  const NG_COIL = [[2, 1528, 12], [2, 1520, 20], [2, 1522, 32], [2, 1532, 40], [2, 1542, 34], [2, 1540, 22], [2, 1530, 18], [2, 1524, 28], [2, 1530, 36]];

  function resample(pts, step = 2) {
    const out = [pts[0]]; let acc = 0;
    const curve = new THREE.CatmullRomCurve3(pts.map(p => V3(...p)), false, 'centripetal');
    const L0 = curve.getLength(), n = Math.max(2, Math.round(L0 / step));
    return curve.getSpacedPoints(n).map(v => v.toArray());
  }
  const arcs = pts => { const a = [0]; for (let i = 1; i < pts.length; i++) a.push(a[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1], pts[i][2] - pts[i - 1][2])); return a; };
  function nearestIdx(pts, q) { let bi = 0, bd = Infinity; pts.forEach((p, i) => { const d = (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2; if (d < bd) { bd = d; bi = i; } }); return bi; }

  function NgtSim(proc, stage, ctl) {
    const eng = stage.eng, mode = ctl.mode;
    const main = resample(NG_MAIN), mainArc = arcs(main);
    const iNos = nearestIdx(main, [6, 1555, 116]), sNos = mainArc[iNos];                  // narice
    const iJ = nearestIdx(main, [2, 1515, 9]), sJ = mainArc[iJ] - sNos;                     // bivio laringe/esofago (dal meato)
    const iUp = nearestIdx(main, [6, 1555, 104]), sUp = mainArc[iUp] - sNos;
    const iCard = nearestIdx(main, [10, 1202, 13]), sCard = mainArc[iCard] - sNos;          // cardias
    const iUES = nearestIdx(main, [1, 1476, 2]), sUES = mainArc[iUES] - sNos;               // sfintere esofageo superiore
    const iNaso = nearestIdx(main, [3, 1549, 24]), sNaso = mainArc[iNaso] - sNos;
    const branches = {
      main: { pts: main, arc: mainArc.map(a => a - sNos) },
      air: (() => { const p = main.slice(0, iJ + 1).concat(resample(NG_AIR).slice(1)); return { pts: p, arc: arcs(p).map(a => a - sNos) }; })(),
      up: (() => { const p = main.slice(0, iUp + 1).concat(resample(NG_UP).slice(1)); return { pts: p, arc: arcs(p).map(a => a - sNos) }; })(),
      coil: (() => { const i0 = nearestIdx(main, [2, 1528, 12]); const p = main.slice(0, i0 + 1).concat(resample(NG_COIL).slice(1)); return { pts: p, arc: arcs(p).map(a => a - sNos) }; })(),
    };
    const st = { s: 0, branch: 'main', flexed: false, swallowUntil: 0, aim: 20, spo2: 96, cough: false, nex: [], nexLen: null, marked: null, gag: 0,
      events: [], log: new Set(), forced: 0, done: false, verified: null, maxS: 0, airwayTime: 0, fixed: false, lube: true, phase: 'nex', attempts: 1, inserted: false };
    ctl.state = st;
    const ev = (key, kind, text) => { if (st.log.has(key)) return; st.log.add(key); st.events.push({ key, kind, text: t(text) }); ctl.onEvent && ctl.onEvent(key, kind, text); };
    const br = () => branches[st.branch];
    const maxS = () => { const b = br(); return b.arc[b.arc.length - 1]; };
    function pointAt(s) {           // punto del percorso a distanza s dalla narice (s<0: fuori dal naso)
      const b = br(); if (s <= 0) { const p0 = b.pts[iNos], p1 = b.pts[Math.max(0, iNos - 3)], d = V3(...p1).sub(V3(...p0)).normalize(); return V3(...p0).addScaledVector(d, -s).toArray(); }
      let i = 1; while (i < b.arc.length - 1 && b.arc[i] < s) i++; const f = clamp((s - b.arc[i - 1]) / ((b.arc[i] - b.arc[i - 1]) || 1), 0, 1);
      return [0, 1, 2].map(k => b.pts[i - 1][k] + (b.pts[i][k] - b.pts[i - 1][k]) * f);
    }
    /* punti notevoli per la NEX */
    const tipNose = eng.extreme('s37', q => q[2]) || [0, 1553, 116];
    const noseTip = [tipNose[0] + 3, tipNose[1] - 2, tipNose[2] + 6];
    const temporal = eng.extreme('s157', q => q[0], q => q[1] < 1560 && q[1] > 1530) || [62, 1545, -8];
    const earlobe = [temporal[0] + 6, temporal[1] - 22, temporal[2] + 4];
    const xiph0 = eng.extreme('s79', q => -q[1]) || [0, 1225, 104];
    const xiph = [xiph0[0], xiph0[1], xiph0[2] + 8];
    const NEXP = [noseTip, earlobe, xiph];
    /* tubo */
    let tube = null, marks = [];
    function drawTube() {
      if (tube) { eng.marks.remove(tube); tube.geometry.dispose(); }
      marks.forEach(m => eng.marks.remove(m)); marks = [];
      if (st.phase === 'nex') { tube = null; return; }
      const pts = [], OUT = 140;
      for (let s = st.s - OUT; s <= st.s; s += 2) pts.push(pointAt(s));    // la sonda: dalla parte esterna fino alla punta
      const tipP = pointAt(st.s);
      if (pts.length < 2) pts.push(tipP);
      const curve = new THREE.CatmullRomCurve3(pts.map(p => V3(...p)));
      tube = new THREE.Mesh(new THREE.TubeGeometry(curve, pts.length * 2, 2.8, 10, false), new THREE.MeshLambertMaterial({ color: 0xf0a030, transparent: true, opacity: 0.9, depthTest: false }));
      tube.renderOrder = 20; eng.marks.add(tube);   // la sonda si vede attraverso i tessuti
      const tipM = new THREE.Mesh(new THREE.SphereGeometry(3.4, 14, 10), new THREE.MeshLambertMaterial({ color: 0x1d6fb8, depthTest: false, transparent: true })); tipM.renderOrder = 21; tipM.position.set(...tipP); eng.marks.add(tipM); marks.push(tipM);
      if (st.nexLen) {             // segno nero sulla sonda a NEX cm dalla punta
        const sm = st.s - st.nexLen * 10;
        if (sm > st.s - OUT) { const m = new THREE.Mesh(new THREE.SphereGeometry(3.4, 14, 10), new THREE.MeshBasicMaterial({ color: 0x111111 })); m.position.set(...pointAt(sm)); eng.marks.add(m); marks.push(m); }
      }
    }
    /* resistenza (N simulati) lungo il percorso */
    function resistance(s) {
      if (st.branch === 'up' && s > sUp) return 0.9 + (s - sUp) * 0.06;
      let r = 0.08;
      if (s < 8) r += 0.12;                                      // narice
      r += 0.35 * Math.exp(-(((s - sNaso) / 8) ** 2));            // curva della rinofaringe
      if (st.branch === 'main') r += (Date.now() < st.swallowUntil ? 0.08 : 0.55) * Math.exp(-(((s - sUES) / 6) ** 2));   // sfintere esofageo superiore
      if (!st.lube) r *= 1.6;
      return r;
    }
    function advance(mm) {
      if (st.done || st.phase !== 'insert') return;
      const prev = st.s;
      let s = st.s + mm;
      // all'ingresso: scelta della direzione (verso l'alto se l'angolo è > 15°)
      if (prev < sUp && s >= sUp && st.branch === 'main' && st.aim > 15) {
        st.branch = 'up'; stage.say(t(L('Diretta verso l\'alto, la sonda urta i turbinati: dolore e resistenza. Ritira e punta verso la nuca.', 'Aimed upwards, the tube runs into the turbinates: pain and resistance. Withdraw and aim towards the back of the head.')), 'warn', 5000);
      }
      if (st.branch === 'up' && s > sUp + 18) { s = sUp + 18; st.forced++; if (st.forced > 6) ev('epistaxis', 'bad', L('Hai forzato contro i turbinati: epistassi. Mai forzare: ritira e cambia direzione.', 'You forced against the turbinates: nosebleed. Never force: withdraw and change direction.')); }
      // bivio: deglutizione → esofago; testa flessa senza deglutire → la sonda si arrotola in bocca; altrimenti trachea
      if (prev < sJ && s >= sJ && st.branch === 'main') {
        if (Date.now() < st.swallowUntil) { st.branch = 'main'; stage.say(t(L('La paziente deglutisce: l\'epiglottide chiude la laringe e la sonda scivola in esofago.', 'She swallows: the epiglottis closes the larynx and the tube slides into the oesophagus.')), 'ok'); }
        else if (st.flexed) { st.branch = 'coil'; stage.say(t(L('Senza deglutizione la sonda non entra in esofago: si arrotola in bocca (conati). Ritira fino in faringe e falla deglutire.', 'Without swallowing the tube does not enter the oesophagus: it coils in the mouth (gagging). Withdraw to the pharynx and ask her to swallow.')), 'warn', 6000); ev('coil', 'warn', L('Sonda arrotolata nel cavo orale.', 'Tube coiled in the mouth.')); }
        else { st.branch = 'air'; ev('airway', 'bad', L('Sonda in laringe/trachea: tosse, voce rauca, desaturazione.', 'Tube in the larynx/trachea: coughing, hoarse voice, desaturation.')); stage.say(t(L('Tosse violenta, la paziente non riesce a parlare, SpO₂ in calo: sei in trachea! Ritira subito.', 'Violent coughing, she cannot speak, SpO₂ falling: you are in the trachea! Withdraw at once.')), 'bad', 7000); }
      }
      if (st.branch !== 'main' && s < (st.branch === 'up' ? sUp : sJ) - 1) { st.branch = 'main'; }
      st.s = clamp(s, 0, maxS());
      st.maxS = Math.max(st.maxS, st.s);
      if (prev < sNaso - 4 && st.s >= sNaso - 4 && !st.log.has('gag')) { st.gag = 1; ev('gag', 'info', L('Arrivo in rinofaringe: lacrimazione e stimolo del vomito. Fai flettere il capo e prepara la deglutizione.', 'Reaching the nasopharynx: watering eyes and gagging. Have her flex her head and get ready to swallow.')); stage.say(t(L('Conati: chiedi di flettere il capo (mento al petto) e di deglutire.', 'Gagging: ask her to bring her chin to her chest and to swallow.')), 'info', 5000); }
      ctl.refresh && ctl.refresh(); drawTube(); stage.draw();
    }
    function swallow() { st.swallowUntil = Date.now() + 1800; stage.say(t(L('«Deglutisca!» – hai circa 2 secondi per avanzare.', '«Swallow!» – you have about 2 seconds to advance.')), 'info', 1800); ctl.refresh && ctl.refresh(); }
    /* posizione della punta per la valutazione */
    function where() {
      if (st.s <= 0.5) return 'out';
      if (st.branch === 'air') return st.s > sJ + 25 ? 'bronchus' : st.s > sJ + 4 ? 'trachea' : 'larynx';
      if (st.branch === 'up') return 'turbinates';
      if (st.branch === 'coil') return 'mouth';
      if (st.s < sNaso) return 'nose';
      if (st.s < sJ) return 'pharynx';
      if (st.s < sUES + 3) return 'ues';
      if (st.s < sCard + 15) return 'oesophagus';   // i fori laterali del Salem arrivano fino a ~15 mm dietro la punta
      return 'stomach';
    }
    // SpO₂ e tosse con il sondino in trachea
    let lastT = performance.now();
    function tick() {
      const now = performance.now(), dt = (now - lastT) / 1000; lastT = now;
      const w = where();
      if (w === 'trachea' || w === 'bronchus' || w === 'larynx') { st.spo2 = Math.max(78, st.spo2 - dt * 1.5); st.cough = true; st.airwayTime += dt; }
      else { st.spo2 = Math.min(96, st.spo2 + dt * 2); st.cough = false; }
      ctl.refresh && ctl.refresh();
    }
    stage.overlays = [ctx => {
      if (st.phase === 'nex') {
        NEXP.forEach((p, i) => {
          const [x, y] = eng.toScreen(V3(...p)), done = st.nex.length > i;
          ctx.fillStyle = done ? '#1d6fb8' : (st.nex.length === i ? 'rgba(29,111,184,.35)' : 'rgba(120,130,140,.25)');
          ctx.beginPath(); ctx.arc(x, y, done ? 6 : 13, 0, 7); ctx.fill();
          ctx.font = '700 14px Segoe UI'; ctx.fillStyle = '#0b4f6c'; ctx.fillText('NEX'[i], x + 14, y - 8);
        });
        if (st.nex.length > 1) { ctx.strokeStyle = '#1d6fb8'; ctx.setLineDash([7, 5]); ctx.lineWidth = 2.5; ctx.beginPath(); st.nex.forEach((p, i) => { const [x, y] = eng.toScreen(V3(...p)); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke(); ctx.setLineDash([]); }
      }
    }];
    stage.onClick = (x, y) => {
      if (st.phase !== 'nex') return;
      const i = st.nex.length; if (i > 2) return;
      const [px, py] = eng.toScreen(V3(...NEXP[i]));
      if (Math.hypot(px - x, py - y) < 26) {
        st.nex.push(NEXP[i]);
        if (st.nex.length === 3) {
          const d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
          st.nexLen = Math.round((d(NEXP[0], NEXP[1]) + d(NEXP[1], NEXP[2])) / 10);
          stage.say(t(L(`NEX = ${st.nexLen} cm: segna la sonda a ${st.nexLen} cm dalla punta.`, `NEX = ${st.nexLen} cm: mark the tube ${st.nexLen} cm from the tip.`)), 'ok', 5000);
        }
        ctl.refresh && ctl.refresh(); stage.draw();
      } else stage.say(t(L(['Clicca la punta del naso.', 'Ora il lobo dell\'orecchio.', 'Ora il processo xifoideo.'][i], ['Click the tip of the nose.', 'Now the earlobe.', 'Now the xiphoid process.'][i])), 'info', 2500);
    };
    stage.onDown = () => st.phase === 'insert' && !st.done ? 'tube' : null;
    stage.onDrag = (dx, dy) => api.advance(-dy * 0.35);
    stage.onWheel = dy => { if (st.phase !== 'insert' || st.done) return false; api.advance(-Math.sign(dy) * 4); return true; };
    const api = { st, advance, swallow, where, tick, resistance, drawTube, pointAt, branches, sJ, sCard, sNaso, sUES, NEXP,
      startInsert() { st.phase = 'insert'; st.s = 0; drawTube(); stage.draw(); ctl.refresh && ctl.refresh(); },
      withdrawAll() { st.s = 0; st.branch = 'main'; drawTube(); stage.draw(); ctl.refresh && ctl.refresh(); } };
    return api;
  }

  VAP.sim = { Stage, NeedleSim, NgtSim, AnatomyView, drawStrip, anchorOf, CLSCOL };
})();

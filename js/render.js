/* Virtual Catheter Trainer – disegno schematico 2D (sezione sagittale, paziente supino).
   Anatomia dichiaratamente schematica: da validare con professionisti. */
window.VCT = window.VCT || {};

(function () {
  const C = {
    skin: '#f3d2bf', skinDark: '#d9a98f', bone: '#efe8d8', boneLine: '#b8ab8c',
    bladder: '#fbe9a6', bladderLine: '#c9a63a', urine: '#f2cf3c', prostate: '#d8a48a',
    rectum: '#c9a189', uterus: '#e7a7a7', urethra: '#f7b7b7', urethraLine: '#b8616a',
    text: '#22313a', label: '#0b4f6c'
  };
  const CH_COLORS = { 8: '#2f6fd6', 10: '#222', 12: '#f4f4f4', 14: '#2e9e4b', 16: '#f08a1c', 18: '#d32f2f', 20: '#f3d21c', 22: '#7b3fb5' };

  function ell(ctx, x, y, rx, ry, rot, fill, stroke, lw) {
    ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot || 0, 0, Math.PI * 2);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1.5; ctx.stroke(); }
  }
  function poly(ctx, pts, fill, stroke, lw, close = true) {
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) {
      const p = pts[i];
      if (p.length === 4) ctx.quadraticCurveTo(p[0], p[1], p[2], p[3]); else ctx.lineTo(p[0], p[1]);
    }
    if (close) ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1.5; ctx.stroke(); }
  }
  function pathLine(ctx, nodes, fromCm, toCm, width, color) {
    const pts = nodes.filter(n => n.cm >= fromCm && n.cm <= toCm);
    const a = VCT.sim.pointAt(nodes, fromCm), b = VCT.sim.pointAt(nodes, toCm);
    ctx.beginPath(); ctx.moveTo(a.x, a.y); pts.forEach(p => ctx.lineTo(p.x, p.y)); ctx.lineTo(b.x, b.y);
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
  }

  function body(ctx, sex) {
    ctx.fillStyle = '#eef3f6'; ctx.fillRect(0, 0, 900, 560);
    // coscia (dietro)
    poly(ctx, [[600, 215], [900, 205], [900, 360], [640, 372]], '#f6dccd', C.skinDark, 1);
    // tronco e bacino
    poly(ctx, [[0, 150], [470, 148], [540, 158, 578, 192], [sex === 'male' ? 606 : 596, 232],
      [sex === 'male' ? 630 : 600, 300, 640, 360], [600, 420, 470, 440], [0, 440]], C.skin, C.skinDark, 2);
    // sacro / coccige
    poly(ctx, [[300, 430], [380, 445, 470, 430], [540, 415], [470, 418, 380, 425]], C.bone, C.boneLine, 1.5);
    // sinfisi pubica
    ell(ctx, 566, 222, 14, 34, -0.45, C.bone, C.boneLine, 2);
    ctx.fillStyle = '#8a7a58'; ctx.font = '11px Segoe UI, Arial'; ctx.fillText(VCT.tr('sinfisi'), 528, 186);
  }

  function drawMale(ctx, st, opts) {
    const nodes = VCT.sim.maleNodes(st.angle);
    body(ctx, 'male');
    // retto e ano
    pathLineXY(ctx, [[360, 405], [470, 400], [560, 385], [622, 362], [648, 352]], 22, C.rectum);
    // vescica
    ell(ctx, 440, 250, 72, 54, 0, C.bladder, C.bladderLine, 2.5);
    if (opts.urineLevel !== undefined) {
      ctx.save(); ctx.beginPath(); ctx.ellipse(440, 250, 70, 52, 0, 0, Math.PI * 2); ctx.clip();
      ctx.fillStyle = C.urine; ctx.globalAlpha = 0.6; const top = 302 - 104 * opts.urineLevel; ctx.fillRect(360, top, 160, 120); ctx.restore();
    }
    // prostata
    const big = st.prostate;
    ell(ctx, 507, 312, big ? 34 : 23, big ? 28 : 19, -0.8, C.prostate, '#9c6a52', 2);
    // scroto
    ell(ctx, 652, 292, 36, 30, 0.3, C.skin, C.skinDark, 2);
    // pene
    const P = VCT.sim.MALE.pivot, d = { x: Math.cos(st.angle * Math.PI / 180), y: -Math.sin(st.angle * Math.PI / 180) };
    const L = VCT.sim.MALE.penisLen, nx = -d.y, ny = d.x, w = 17;
    const tip = { x: P.x + d.x * L, y: P.y + d.y * L };
    poly(ctx, [[P.x + nx * w, P.y + ny * w], [tip.x - d.x * 22 + nx * w, tip.y - d.y * 22 + ny * w],
      [tip.x - d.x * 22 - nx * w, tip.y - d.y * 22 - ny * w], [P.x - nx * w, P.y - ny * w]], C.skin, C.skinDark, 2);
    ell(ctx, tip.x - d.x * 12, tip.y - d.y * 12, 20, 19, Math.atan2(d.y, d.x), '#e9a3a0', '#b86b6b', 2); // glande
    if (!st.foreskinRetracted) {
      ctx.save(); ctx.globalAlpha = 0.95;
      poly(ctx, [[tip.x - d.x * 30 + nx * (w + 2), tip.y - d.y * 30 + ny * (w + 2)], [tip.x + d.x * 6 + nx * 8, tip.y + d.y * 6 + ny * 8],
        [tip.x + d.x * 6 - nx * 8, tip.y + d.y * 6 - ny * 8], [tip.x - d.x * 30 - nx * (w + 2), tip.y - d.y * 30 - ny * (w + 2)]], C.skin, C.skinDark, 2);
      ctx.restore();
    }
    // uretra
    pathLine(ctx, nodes, 0, 20, 9, C.urethraLine);
    pathLine(ctx, nodes, 0, 20, 6, C.urethra);
    // sfintere esterno
    const sp = VCT.sim.pointAt(nodes, 16.4);
    ell(ctx, sp.x, sp.y, 8, 8, 0, null, st.tone < 0.6 ? '#7fbf7f' : '#c0392b', 3);
    drawCatheter(ctx, st, nodes, opts);
    if (opts.labels) labels(ctx, st, nodes);
    return nodes;
  }

  function drawFemale(ctx, st, opts) {
    const nodes = VCT.sim.femaleNodes();
    body(ctx, 'female');
    pathLineXY(ctx, [[360, 410], [480, 405], [570, 392], [628, 372], [640, 368]], 22, C.rectum);
    // utero (dietro e sopra la vescica)
    ell(ctx, 380, 318, 52, 30, 0.25, C.uterus, '#a75b5b', 2);
    // vagina
    pathLineXY(ctx, [[436, 338], [500, 342], [560, 345], [592, 342]], 15, '#c98585');
    pathLineXY(ctx, [[436, 338], [500, 342], [560, 345], [592, 342]], 9, '#f0c3c3');
    // vescica
    ell(ctx, 440, 250, 72, 54, 0, C.bladder, C.bladderLine, 2.5);
    if (opts.urineLevel !== undefined) {
      ctx.save(); ctx.beginPath(); ctx.ellipse(440, 250, 70, 52, 0, 0, Math.PI * 2); ctx.clip();
      ctx.fillStyle = C.urine; ctx.globalAlpha = 0.6; const top = 302 - 104 * opts.urineLevel; ctx.fillRect(360, top, 160, 120); ctx.restore();
    }
    // uretra
    pathLine(ctx, nodes, 0, 4, 9, C.urethraLine);
    pathLine(ctx, nodes, 0, 4, 6, C.urethra);
    const sp = VCT.sim.pointAt(nodes, 3.0);
    ell(ctx, sp.x, sp.y, 7, 7, 0, null, st.tone < 0.6 ? '#7fbf7f' : '#c0392b', 3);
    drawCatheter(ctx, st, nodes, opts);
    if (opts.labels) labels(ctx, st, nodes);
    return nodes;
  }

  function pathLineXY(ctx, pts, w, color) {
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
  }

  function drawCatheter(ctx, st, nodes, opts) {
    if (!opts.showCatheter) return;
    const color = CH_COLORS[st.ch] || '#2e9e4b';
    const tip = st.tip;
    // tratto interno: dal meato (0) alla punta
    const outsideCm = Math.max(0, st.catheterCm - Math.max(0, tip));
    const pxPerCm = 6;
    const m = VCT.sim.pointAt(nodes, Math.min(0, tip));
    const a0 = VCT.sim.pointAt(nodes, 0.01).ang;
    const len = Math.min(outsideCm * pxPerCm, 170);
    const ex = m.x - Math.cos(a0) * len, ey = m.y - Math.sin(a0) * len;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(m.x, m.y);
    ctx.strokeStyle = '#d8d0c2'; ctx.lineWidth = 6; ctx.stroke();
    // raccordo (imbuto) colorato secondo il calibro Ch
    ell(ctx, ex, ey, 9, 6, a0, color, '#555', 1.5);
    if (tip > 0) {
      pathLine(ctx, nodes, 0, tip, 6, '#6f6553');
      pathLine(ctx, nodes, 0, tip, 3, '#efe9dc');
    }
    const t = VCT.sim.pointAt(nodes, tip);
    if (st.type === 'tiemann') { // punta curva
      ctx.beginPath(); ctx.moveTo(t.x, t.y); ctx.lineTo(t.x + Math.cos(t.ang - 0.6) * 9, t.y + Math.sin(t.ang - 0.6) * 9);
      ctx.strokeStyle = '#b3a995'; ctx.lineWidth = 5; ctx.stroke();
    }
    if (st.balloon) ell(ctx, t.x, t.y, 11, 11, 0, st.balloonInUrethra ? '#e57373' : '#bfe3ff', '#3a7ab8', 2);
    // traumi
    st.traumas.forEach(tr => { const p = VCT.sim.pointAt(nodes, tr.cm); ell(ctx, p.x, p.y, 6, 6, 0, 'rgba(200,0,0,.75)'); });
    // urina che defluisce
    if (st.urineFlow && !st.balloonInUrethra) {
      const k = (performance.now() / 400) % 1;
      for (let i = 0; i < 3; i++) {
        const f = (k + i / 3) % 1;
        ell(ctx, ex - Math.cos(a0) * 6, ey + 6 + f * 40, 3, 4.5, 0, C.urine, '#b89a1f', 1);
      }
    }
  }

  function labels(ctx, st, nodes) { drawLabels(ctx, st.sex, cm => VCT.sim.pointAt(nodes, cm)); }
  // etichette dei punti di riferimento; pointAt(cm) -> {x, y} sul canvas (disegno 2D o proiezione della vista 3D)
  function drawLabels(ctx, sex, pointAt, lx0) {
    const A = VCT.data.anatomy[sex];
    ctx.font = '11.5px Segoe UI, Arial';
    A.landmarks.forEach((l, i) => {
      const p = pointAt(l.cm);
      const lx = lx0 || 768, ly = (lx0 ? 26 : 34) + i * (lx0 ? 19 : 22);
      ctx.strokeStyle = 'rgba(11,79,108,.45)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(lx - 6, ly - 4); ctx.stroke();
      ell(ctx, p.x, p.y, 3.5, 3.5, 0, C.label);
      if (lx0) { ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.strokeText(l.label, lx, ly); }
      ctx.fillStyle = C.label; ctx.fillText(l.label, lx, ly);
    });
  }

  /* Vista esterna della vulva (orientamento femminile). */
  const VULVA = {
    clitoride: { x: 450, y: 165, r: 11 },
    meato: { x: 450, y: 228, r: 9 },
    vagina: { x: 450, y: 290, rx: 24, ry: 34 },
    ano: { x: 450, y: 430, r: 15 }
  };
  function drawVulva(ctx, separated, marks) {
    ctx.fillStyle = '#eef3f6'; ctx.fillRect(0, 0, 900, 560);
    ell(ctx, 450, 280, 300, 260, 0, '#f6dccd', C.skinDark, 1); // perineo e cosce
    ell(ctx, 450, 250, 105, 160, 0, C.skin, C.skinDark, 2.5);  // grandi labbra
    if (separated) {
      ell(ctx, 450, 250, 62, 128, 0, '#e8a0a0', '#b86b6b', 2);   // piccole labbra divaricate
      ell(ctx, 450, 255, 40, 108, 0, '#f6c6c6', '#c98585', 1.5); // vestibolo
      ell(ctx, VULVA.meato.x, VULVA.meato.y, 4, 5, 0, '#a0454f');
      ell(ctx, VULVA.vagina.x, VULVA.vagina.y, VULVA.vagina.rx, VULVA.vagina.ry, 0, '#b45a63', '#8a3b44', 2);
    } else {
      ell(ctx, 450, 250, 26, 128, 0, '#e8a0a0', '#b86b6b', 2);
      ctx.beginPath(); ctx.moveTo(450, 140); ctx.lineTo(450, 370); ctx.strokeStyle = '#8a3b44'; ctx.lineWidth = 2; ctx.stroke();
    }
    ell(ctx, VULVA.clitoride.x, VULVA.clitoride.y, 8, 10, 0, '#d98282', '#a24f57', 1.5);
    ell(ctx, VULVA.ano.x, VULVA.ano.y, 14, 12, 0, '#b07a6a', '#7d4a3d', 2);
    (marks || []).forEach(m => ell(ctx, m.x, m.y, 7, 7, 0, m.ok ? 'rgba(46,158,75,.8)' : 'rgba(211,47,47,.8)'));
  }
  function vulvaHit(x, y) {
    const d = (p) => Math.hypot(x - p.x, y - p.y);
    if (d(VULVA.meato) <= VULVA.meato.r + 4) return 'meato';
    if (d(VULVA.clitoride) <= VULVA.clitoride.r + 4) return 'clitoride';
    if (((x - VULVA.vagina.x) / VULVA.vagina.rx) ** 2 + ((y - VULVA.vagina.y) / VULVA.vagina.ry) ** 2 <= 1.2) return 'vagina';
    if (d(VULVA.ano) <= VULVA.ano.r + 6) return 'ano';
    if (((x - 450) / 105) ** 2 + ((y - 250) / 160) ** 2 <= 1) return 'labbra';
    return null;
  }

  function vulvaLabels(ctx) {
    ctx.font = '13px Segoe UI, Arial'; ctx.fillStyle = C.label;
    const L = [['Clitoride', VULVA.clitoride], ['Meato uretrale', VULVA.meato], ['Orifizio vaginale', VULVA.vagina], ['Ano', VULVA.ano]].map(([t, p]) => [VCT.tr(t), p]);
    L.forEach(([t, p], i) => {
      const lx = 640, ly = p.y;
      ctx.strokeStyle = 'rgba(11,79,108,.5)'; ctx.beginPath(); ctx.moveTo(p.x + 12, p.y); ctx.lineTo(lx - 6, ly); ctx.stroke();
      ctx.fillText(t, lx, ly + 4);
    });
    ctx.fillText(VCT.tr('Grandi labbra'), 140, 250); ctx.fillText(VCT.tr('Piccole labbra'), 140, 280);
  }

  function draw(ctx, st, opts) {
    ctx.clearRect(0, 0, 900, 560);
    return st.sex === 'male' ? drawMale(ctx, st, opts) : drawFemale(ctx, st, opts);
  }

  /* Grafico del profilo di resistenza (solo modalità allenamento). */
  function drawProfile(ctx, st, w, h) {
    const prof = VCT.sim.profile(st, 0.1), P = VCT.data.physics, maxF = P.max;
    ctx.clearRect(0, 0, w, h); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h);
    const X = i => 30 + (w - 40) * i / (prof.values.length - 1), Y = f => h - 18 - (h - 28) * Math.min(f, maxF) / maxF;
    [[P.warn, '#f6e7b5'], [P.danger, '#f8c9c9']].forEach(([f, c]) => { ctx.fillStyle = c; ctx.fillRect(30, Y(maxF), w - 40, Y(f) - Y(maxF)); });
    ctx.beginPath(); prof.values.forEach((v, i) => i ? ctx.lineTo(X(i), Y(v)) : ctx.moveTo(X(i), Y(v)));
    ctx.strokeStyle = '#0b4f6c'; ctx.lineWidth = 2; ctx.stroke();
    const ti = Math.max(0, st.tip) / prof.step;
    ctx.strokeStyle = '#d32f2f'; ctx.beginPath(); ctx.moveTo(X(ti), 6); ctx.lineTo(X(ti), h - 18); ctx.stroke();
    ctx.fillStyle = '#555'; ctx.font = '10px Segoe UI, Arial';
    for (let s = 0; s <= prof.values.length * prof.step; s += st.sex === 'male' ? 5 : 2) ctx.fillText(s + ' cm', X(s / prof.step) - 8, h - 4);
    ctx.fillText(VCT.tr('R (N sim.)'), 2, 10);
  }

  VCT.render = { draw, drawLabels, drawVulva, vulvaHit, vulvaLabels, drawProfile, CH_COLORS };
})();

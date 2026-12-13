/* Virtual Catheter Trainer – geometria del percorso e motore di resistenza (1D lungo l'uretra).
   Il modello è volutamente semplice e indipendente dall'input:
   - "hand" = profondità a cui la mano (mouse o stilo aptico) vorrebbe portare il catetere (cm)
   - "tip"  = profondità reale della punta (cm)
   - la forza è quella di una molla tra mano e catetere: F = k·(hand − tip)
   - la punta avanza solo se F supera la resistenza locale R(tip).
   Lo stesso modello gira, nella fase 2, nel bridge aptico a 1 kHz. */
window.VCT = window.VCT || {};

(function () {
  const D = () => VCT.data;

  /* ---------- Geometria (coordinate canvas 900×560, paziente supino, testa a sinistra, addome in alto) ---------- */
  const MALE = {
    pivot: { x: 612, y: 236 },   // radice del pene, sotto la sinfisi
    penisLen: 125,
    fixed: [                     // dal perno verso la vescica: [x, y, cm]
      [612, 236, 12], [604, 300, 13.8], [585, 336, 14.8], [552, 345, 16.2],
      [530, 336, 17.0], [508, 312, 18.6], [490, 290, 20.0], [455, 262, 22.5], [394, 233, 25]
    ]
  };
  const FEMALE = {
    nodes: [ // dal meato alla vescica
      [566, 316, 0], [540, 309, 1.5], [514, 300, 3.0], [496, 292, 4.0], [468, 272, 6.0], [432, 250, 9]
    ]
  };

  function malePenisDir(thetaDeg) {
    const t = thetaDeg * Math.PI / 180;
    return { x: Math.cos(t), y: -Math.sin(t) }; // 0° = verso i piedi, 90° = perpendicolare all'addome
  }

  function maleNodes(thetaDeg) {
    const d = malePenisDir(thetaDeg), P = MALE.pivot, L = MALE.penisLen;
    const nodes = [];
    for (let i = 0; i <= 6; i++) {           // tratto penieno rettilineo dal meato al perno
      const f = 1 - i / 6;
      nodes.push({ x: P.x + d.x * L * f, y: P.y + d.y * L * f, cm: 12 * i / 6 });
    }
    MALE.fixed.slice(1).forEach(([x, y, cm]) => nodes.push({ x, y, cm }));
    return smooth(nodes);
  }
  function femaleNodes() { return smooth(FEMALE.nodes.map(([x, y, cm]) => ({ x, y, cm }))); }

  // Catmull-Rom: infittisce i nodi interpolando i cm in modo lineare
  function smooth(n) {
    const out = [];
    for (let i = 0; i < n.length - 1; i++) {
      const p0 = n[Math.max(0, i - 1)], p1 = n[i], p2 = n[i + 1], p3 = n[Math.min(n.length - 1, i + 2)];
      for (let k = 0; k < 8; k++) {
        const t = k / 8, t2 = t * t, t3 = t2 * t;
        const cr = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
        out.push({ x: cr(p0.x, p1.x, p2.x, p3.x), y: cr(p0.y, p1.y, p2.y, p3.y), cm: p1.cm + (p2.cm - p1.cm) * t });
      }
    }
    out.push({ ...n[n.length - 1] });
    return out;
  }

  function pointAt(nodes, cm) {
    if (cm <= nodes[0].cm) {          // fuori dal corpo: prolunga il primo segmento all'indietro
      const a = nodes[0], b = nodes[1], dl = (b.cm - a.cm) || 1;
      return { x: a.x + (b.x - a.x) * (cm - a.cm) / dl, y: a.y + (b.y - a.y) * (cm - a.cm) / dl, ang: Math.atan2(b.y - a.y, b.x - a.x) };
    }
    for (let i = 0; i < nodes.length - 1; i++) {
      const a = nodes[i], b = nodes[i + 1];
      if (cm <= b.cm) {
        const f = (cm - a.cm) / ((b.cm - a.cm) || 1);
        return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f, ang: Math.atan2(b.y - a.y, b.x - a.x) };
      }
    }
    const z = nodes[nodes.length - 1], y = nodes[nodes.length - 2];
    return { x: z.x, y: z.y, ang: Math.atan2(z.y - y.y, z.x - y.x) };
  }

  /* Angolo (gradi) della curva penoscrotale: tra il tratto penieno e il tratto perno→bulbo. */
  function penoscrotalKink(thetaDeg) {
    const d = malePenisDir(thetaDeg);
    const inward = { x: -d.x, y: -d.y };
    const b = MALE.fixed[1], P = MALE.pivot;
    let v = { x: b[0] - P.x, y: b[1] - P.y }; const n = Math.hypot(v.x, v.y); v = { x: v.x / n, y: v.y / n };
    const dot = Math.max(-1, Math.min(1, inward.x * v.x + inward.y * v.y));
    return Math.acos(dot) * 180 / Math.PI;
  }

  const g = (s, c, w) => Math.exp(-(((s - c) / w) ** 2));

  /* Resistenza locale R(s) in N simulati; restituisce anche le componenti per la spiegazione. */
  function resistance(st, s) {
    const sf = st.ch / 14, lub = st.lubricated ? 1 : 1.9;
    const parts = [];
    const add = (name, v) => { if (v > 0.05) parts.push({ name, v }); return v; };
    let R;
    if (st.sex === 'male') {
      R = 0.08 + 0.02 * Math.max(0, s) * sf * lub;
      R += add('Meato', 0.9 * sf * lub * g(s, 0.2, 0.45));
      const k = penoscrotalKink(st.angle);
      R += add('Curva penoscrotale', (0.2 + 7 * (k / 80) ** 2) * g(s, 12, 0.9));
      R += add('Curva bulbare', (st.angle > 60 ? 1.4 : 0.45) * g(s, 14.7, 0.7));
      R += add('Sfintere esterno', 2.3 * st.tone * g(s, 16.4, 0.5));
      const pros = st.prostate ? (st.type === 'tiemann' ? 1.3 : 3.9) : 0.9;
      R += add(st.prostate ? 'Prostata ipertrofica / collo' : 'Collo vescicale', pros * g(s, 19.5, 0.7));
      R += add('Parete vescicale', wall(s, 25));
    } else {
      R = 0.06 + 0.03 * Math.max(0, s) * sf * lub;
      R += add('Meato', (0.9 * sf * lub + (st.ch > 16 ? 0.8 : 0)) * g(s, 0.15, 0.35));
      R += add('Sfintere uretrale', 1.0 * st.tone * g(s, 3.0, 0.5));
      R += add('Parete vescicale', wall(s, 9));
    }
    return { R, parts };
  }
  function wall(s, at) { return s > at - 0.6 ? 4 * Math.min(1, (s - (at - 0.6)) / 0.6) + Math.max(0, s - at) * 6 : 0; }

  /* ---------- Stato e integrazione ---------- */
  function createState(opts) {
    const A = D().anatomy[opts.sex];
    return {
      sex: opts.sex, ch: opts.ch || 14, type: opts.type || 'foley2', prostate: !!opts.prostate,
      catheterCm: opts.catheterCm || 41,
      angle: opts.sex === 'male' ? 30 : 0, tone: 1, breathT: 0,
      lubricated: false, hand: -1.5, tip: -1.5, force: 0, peak: 0, R: 0, parts: [],
      overT: 0, traumaArmed: true, traumas: [], dangerTime: 0,
      bladderCm: A.bladderCm, urineFlow: false, balloon: false, balloonInUrethra: false
    };
  }

  /* Un passo di simulazione. handTarget = posizione voluta dalla mano (cm). */
  function step(st, dt, handTarget) {
    const P = D().physics, k = P.stiffness;
    // tono sfinterico: il respiro profondo lo riduce temporaneamente
    if (st.breathT > 0) { st.breathT -= dt; st.tone = Math.max(0.35, st.tone - dt * 2); }
    else st.tone = Math.min(1, st.tone + dt * 0.4);
    if (st.balloon && !st.balloonInUrethra) handTarget = Math.min(handTarget, st.tip + 0.3); // palloncino: non si avanza

    const maxTip = st.catheterCm - 3;            // il catetere non può entrare oltre la sua lunghezza
    // la mano non può tirare la molla oltre la forza massima erogabile
    handTarget = Math.min(handTarget, st.tip + P.max / k);
    st.hand = handTarget;

    let F = k * (st.hand - st.tip);
    const r = resistance(st, st.tip);
    st.R = r.R; st.parts = r.parts;
    if (F > r.R) {                              // la punta avanza fino all'equilibrio
      let newTip = st.hand - r.R / k;
      newTip = Math.min(newTip, st.tip + 30 * dt, maxTip); // limite di velocità
      if (st.balloon && !st.balloonInUrethra) newTip = Math.min(newTip, st.tip);
      st.tip = Math.max(st.tip, newTip);
      F = k * (st.hand - st.tip);
    } else if (F < 0) {                          // trazione: la punta segue la mano (attrito trascurabile)
      const stop = st.balloon && !st.balloonInUrethra ? st.bladderCm + 0.3 : -Infinity; // il palloncino si blocca al collo
      st.tip = Math.max(st.hand, stop);
      F = Math.max(k * (st.hand - st.tip), -P.max);
    }
    st.force = F;
    if (F > st.peak) st.peak = F;

    // registrazione del trauma: forza oltre la soglia per più di 0,25 s
    st.atHub = st.tip >= maxTip - 0.01;           // catetere inserito fino al raccordo: non è un trauma uretrale
    if (F > P.danger && !st.atHub) {
      st.overT += dt; st.dangerTime += dt;
      if (st.overT > 0.25 && st.traumaArmed) {
        st.traumaArmed = false;
        st.traumas.push({ cm: +st.tip.toFixed(1), where: landmarkAt(st.sex, st.tip), force: +F.toFixed(2) });
      }
    } else { st.overT = 0; if (F < P.warn) st.traumaArmed = true; }

    st.urineFlow = st.tip >= st.bladderCm + 0.2;
    return st;
  }

  function landmarkAt(sex, cm) {
    const L = D().anatomy[sex].landmarks; let best = L[0];
    L.forEach(l => { if (Math.abs(l.cm - cm) < Math.abs(best.cm - cm)) best = l; });
    return best.label;
  }

  /* Profilo campionato di R(s): usato dal grafico e inviato al bridge aptico (fase 2). */
  function profile(st, step = 0.1) {
    const end = st.sex === 'male' ? 26 : 10, out = [];
    for (let s = 0; s <= end + 1e-9; s += step) out.push(+resistance(st, s).R.toFixed(3));
    return { step, values: out };
  }

  VCT.sim = { maleNodes, femaleNodes, pointAt, penoscrotalKink, resistance, createState, step, profile, landmarkAt, MALE, FEMALE };
})();

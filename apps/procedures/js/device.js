/* Accessi e procedure – siringa reale con sensori (vedi docs/siringa-reale.md).
   Il dispositivo (firmware in firmware/siringa/) manda via USB, con la Web Serial API, una riga JSON per lettura:
     {"q":[w,x,y,z], "d":12.3, "c":"vein"}
   q = orientamento della siringa (quaternione del BNO085, game rotation vector: z verso l'alto, niente magnetometro)
   d = profondità della punta sotto la cute in mm (ago retrattile + sensore Hall, o distanza laser)
   c = contatto elettrico nel braccio di silicone (facoltativo): "vein" | "artery" | "nerve" | null
   Calibrazione in due pose: (A) piatta sulla cute lungo la vena, punta verso la spalla; (B) perpendicolare alla cute, punta in giù.
   Da qui: asse dell'ago nel sensore, normale alla cute N, direzione di riferimento F. Poi a ogni lettura:
     angolo con la cute = asin(−d·N), direzione = angolo nel piano della cute fra F e la proiezione dell'ago.
   Il «sensore simulato» genera le stesse righe JSON da tre cursori, per sviluppare e provare senza hardware. */
window.VAP = window.VAP || {};
(function () {
  const t = VAP.t, L = VAP.L;
  const deg = 180 / Math.PI;
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = a => { const n = Math.hypot(...a) || 1; return a.map(x => x / n); };
  const scale = (a, k) => a.map(x => x * k);
  const sub = (a, b) => a.map((x, i) => x - b[i]);
  /* ruota il vettore v con il quaternione q = [w, x, y, z] */
  function rot(q, v) {
    const [w, x, y, z] = q, u = [x, y, z], uv = cross(u, v), uuv = cross(u, uv);
    return [0, 1, 2].map(i => v[i] + 2 * (w * uv[i] + uuv[i]));
  }
  const AXES = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];

  const D = {
    connected: false, source: null, port: null, reader: null, last: null, rate: 0, cal: null, listeners: new Set(),
    onSample: null, contact: null, error: null,
  };
  try { const c = JSON.parse(localStorage.getItem('vap-device-cal') || 'null'); if (c && c.axis && c.N && c.F) D.cal = c; } catch (e) {}

  /* ---------- lettura delle righe ---------- */
  let count = 0, t0 = Date.now();
  function feed(line) {
    line = String(line).trim(); if (!line || line[0] !== '{') return;
    let m; try { m = JSON.parse(line); } catch (e) { return; }
    if (!Array.isArray(m.q) || m.q.length !== 4) return;
    const q = norm(m.q);
    D.last = { q, d: Math.max(0, +m.d || 0), c: m.c || null, time: Date.now() };
    count++; const dt = Date.now() - t0; if (dt > 1000) { D.rate = Math.round(count * 1000 / dt); count = 0; t0 = Date.now(); }
    if (D.cal) Object.assign(D.last, pose(q));
    D.listeners.forEach(f => f(D.last));
  }
  /* angolo con la cute e direzione, dalla calibrazione */
  function pose(q) {
    const c = D.cal, d = rot(q, c.axis), N = c.N, F = c.F;
    const angle = Math.asin(Math.max(-1, Math.min(1, -dot(d, N)))) * deg;
    const tang = sub(d, scale(N, dot(d, N)));
    const az = Math.hypot(...tang) < 0.05 ? 0 : Math.atan2(dot(cross(F, norm(tang)), N), dot(F, norm(tang))) * deg;
    return { angle, az };
  }
  /* media delle ultime letture (per la calibrazione) */
  function sampleQ(ms = 400) {
    return new Promise(res => {
      const qs = [], f = s => qs.push(s.q); D.listeners.add(f);
      setTimeout(() => { D.listeners.delete(f); if (!qs.length) return res(null); const r = qs.reduce((a, q) => { const s = dot4(a, q) < 0 ? -1 : 1; return a.map((x, i) => x + s * q[i]); }, [0, 0, 0, 0]); res(norm(r)); }, ms);
    });
  }
  const dot4 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3];
  /* posa A: piatta lungo la vena, punta verso la spalla. Posa B: perpendicolare alla cute, punta in giù. */
  function calibrate(qA, qB) {
    // asse dell'ago nel sensore: fra i sei assi, quello che in B punta più in basso e in A è più orizzontale
    let best = null, bs = -9;
    AXES.forEach(a => { const dB = rot(qB, a), dA = rot(qA, a), s = -dB[2] - Math.abs(dA[2]); if (s > bs) { bs = s; best = a; } });
    const N = norm(scale(rot(qB, best), -1));                 // la normale alla cute è opposta all'ago in B
    const dA = rot(qA, best), F = norm(sub(dA, scale(N, dot(dA, N))));
    D.cal = { axis: best, N, F, quality: bs };
    try { localStorage.setItem('vap-device-cal', JSON.stringify(D.cal)); } catch (e) {}
    return D.cal;
  }

  /* ---------- Web Serial ---------- */
  async function connectSerial() {
    if (!('serial' in navigator)) throw new Error(t(L('Il browser non supporta la Web Serial API: usa Chrome o Edge su computer.', 'This browser does not support the Web Serial API: use Chrome or Edge on a computer.')));
    const port = await navigator.serial.requestPort();
    await port.open({ baudRate: 115200 });
    D.port = port; D.source = 'serial'; D.connected = true; D.error = null;
    const dec = new TextDecoderStream(); port.readable.pipeTo(dec.writable).catch(() => {});
    const reader = dec.readable.getReader(); D.reader = reader;
    (async () => {
      let buf = '';
      try {
        for (;;) { const { value, done } = await reader.read(); if (done) break; buf += value; let i; while ((i = buf.indexOf('\n')) >= 0) { feed(buf.slice(0, i)); buf = buf.slice(i + 1); } }
      } catch (e) { D.error = e.message; }
      D.connected = false; D.source = null; changed();
    })();
    changed();
  }
  async function disconnect() {
    if (D.source === 'sim') { stopSim(); }
    if (D.reader) { try { await D.reader.cancel(); } catch (e) {} D.reader = null; }
    if (D.port) { try { await D.port.close(); } catch (e) {} D.port = null; }
    D.connected = false; D.source = null; changed();
  }

  /* ---------- sensore simulato: tre cursori → stesse righe JSON del dispositivo vero ---------- */
  let simBox = null, simTimer = 0, simUpd = () => {};
  const SIM = { pitch: 0, yaw: 30, depth: 0, contact: '' };   // yaw 30°: il braccio non è allineato al sensore, come nella realtà
  /* sensore con l'ago lungo +X; z verso l'alto; pitch positivo = punta in giù */
  function simQ() {
    const p = SIM.pitch / deg, y = SIM.yaw / deg;
    const qy = [Math.cos(p / 2), 0, Math.sin(p / 2), 0], qz = [Math.cos(y / 2), 0, 0, Math.sin(y / 2)];
    const m = (a, b) => [a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3], a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2], a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1], a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0]];
    return m(qz, qy);
  }
  function startSim() {
    D.source = 'sim'; D.connected = true; D.error = null;
    if (!simBox) {
      simBox = document.createElement('div'); simBox.className = 'devsim';
      document.body.appendChild(simBox);
    }
    simBox.hidden = false;
    simBox.innerHTML = `<b>${t(L('Sensore simulato', 'Simulated sensor'))}</b> <span class="small">${t(L('(genera le righe del dispositivo vero)', '(produces the real device\'s lines)'))}</span>
      <label>${t(L('Inclinazione (punta in giù)', 'Tilt (tip down)'))}: <b id="dsP"></b><input type="range" id="dsPitch" min="-10" max="95" step="0.5" value="${SIM.pitch}"></label>
      <label>${t(L('Rotazione sul tavolo', 'Rotation on the table'))}: <b id="dsY"></b><input type="range" id="dsYaw" min="-60" max="120" step="0.5" value="${SIM.yaw}"></label>
      <label>${t(L('Profondità', 'Depth'))}: <b id="dsD"></b><input type="range" id="dsDepth" min="0" max="45" step="0.1" value="${SIM.depth}"></label>
      <label>${t(L('Contatto', 'Contact'))}: <select id="dsC"><option value="">—</option><option>vein</option><option>artery</option><option>nerve</option></select></label>`;
    const upd = simUpd = () => { simBox.querySelector('#dsP').textContent = SIM.pitch + '°'; simBox.querySelector('#dsY').textContent = SIM.yaw + '°'; simBox.querySelector('#dsD').textContent = SIM.depth + ' mm'; };
    simBox.querySelector('#dsPitch').oninput = e => { SIM.pitch = +e.target.value; upd(); };
    simBox.querySelector('#dsYaw').oninput = e => { SIM.yaw = +e.target.value; upd(); };
    simBox.querySelector('#dsDepth').oninput = e => { SIM.depth = +e.target.value; upd(); };
    simBox.querySelector('#dsC').onchange = e => { SIM.contact = e.target.value; };
    upd();
    clearInterval(simTimer);
    simTimer = setInterval(() => feed(JSON.stringify({ q: simQ(), d: SIM.depth, c: SIM.contact || null })), 20);
    changed();
  }
  function stopSim() { clearInterval(simTimer); if (simBox) simBox.hidden = true; }
  function setSim(o) { Object.assign(SIM, o); if (simBox) { const s = (id, v) => { const e = simBox.querySelector(id); if (e) e.value = v; }; s('#dsPitch', SIM.pitch); s('#dsYaw', SIM.yaw); s('#dsDepth', SIM.depth); simUpd(); } }

  const changeFns = new Set();
  function changed() { changeFns.forEach(f => f()); }

  VAP.device = Object.assign(D, { feed, pose, calibrate, sampleQ, connectSerial, disconnect, startSim, stopSim, setSim, rot,
    onChange(f) { changeFns.add(f); return () => changeFns.delete(f); },
    listen(f) { D.listeners.add(f); return () => D.listeners.delete(f); },
    get supported() { return 'serial' in navigator; } });
})();

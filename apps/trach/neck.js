/* Sezione del collo con la cannula tracheostomica, disegnata sopra la sezione del modulo Sondino (NG.sag, millimetri del modello 3D: [z, y]).
   Neck(contenitore, vista) → draw(stato). Stato: cuff 0–1 (1 = cuffia gonfia), inner, valve, hme, plug 0–1 (ostruzione), mucus 0–1, cath (cm oltre l'ingresso) o null, suck, tube, lar (laringectomia), labels. */
'use strict';
NG.lang = lang;
const Neck = (() => {
  const NSV = 'http://www.w3.org/2000/svg', Y = 1770, TUBE = [[47, 1434], [34, 1433], [22, 1431.5], [12.5, 1426], [7, 1416], [3.5, 1403]], DEEP = [[3.5, 1403], [0, 1392], [-4, 1379], [-8, 1366], [-14, 1354]];
  const UP = [[112, 1541], [99, 1556], [60, 1558], [24, 1556], [15, 1540], [14, 1516], [15, 1494], [11.5, 1466], [9, 1440], [5, 1420]], LUN = [[1, 1405], [-3, 1392], [-8, 1366]];
  const d = (p, c) => NG.geo.path(p.map(q => [q[0], Y - q[1]]), !!c);
  /* punti equidistanti lungo una spezzata, per flusso d'aria e sondino */
  const samp = (p, n) => { const L = [0]; for (let i = 1; i < p.length; i++) L.push(L[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); const T = L[L.length - 1]; return u => { const s = Math.max(0, Math.min(1, u)) * T; let i = 1; while (i < p.length - 1 && L[i] < s) i++; const f = (s - L[i - 1]) / ((L[i] - L[i - 1]) || 1); return [p[i - 1][0] + (p[i][0] - p[i - 1][0]) * f, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * f]; }; };
  const pTube = samp([[72, 1437], ...TUBE, ...DEEP.slice(1, 4)]), pUp = samp([...UP, ...LUN]), pCath = samp([[60, 1436], ...TUBE, ...DEEP.slice(1)]);
  const CM = 12.5;       /* lunghezza del percorso del sondino in cm, dal bordo della cannula a oltre la carena */
  return function (box, view = [-62, 1512, 176, 172]) {
    const sg = NG.sag(box, { view }), svg = sg.svg; svg.classList.add('fig'); svg.style.background = '#dfe9ee'; svg.setAttribute('aria-label', X('Sezione del collo con la cannula tracheostomica', 'Section of the neck with a tracheostomy tube'));
    const g = document.createElementNS(NSV, 'g'), air = document.createElementNS(NSV, 'g'), top = document.createElementNS(NSV, 'g'); svg.append(g, air, top); let S = {};
    function draw(st) {
      S = { cuff: 1, inner: 1, valve: 0, hme: 0, plug: 0, mucus: 0, cath: null, suck: 0, tube: 1, lar: 0, labels: 1, ...st }; sg.draw({ sw: 0 }); const o = [];
      if (S.lar) o.push(`<path d="${d([[26, 1486], [28, 1478], [22, 1460], [17, 1446], [-2, 1446], [4, 1466], [6, 1480]], 1)}" fill="#d9918a" stroke="#a84c48"/><path d="${d([[17, 1440], [-1, 1440]])}" stroke="#a84c48" stroke-width="3"/>`);
      /* stoma e trachea sotto la cannula */
      o.push(`<path d="${d([[33, 1438], [18, 1437], [14, 1428], [18, 1424], [33, 1427]], 1)}" fill="#9ccbe4"/><path d="${d([[2, 1390], [-1, 1380], [-6, 1364], [-22, 1366], [-14, 1382], [-10, 1392]], 1)}" fill="#9ccbe4" stroke="#4f8fb3" stroke-width=".8"/>`);
      if (S.mucus > .02) { const m = S.mucus; o.push([[1, 1396, 4.6], [-6, 1391, 3.8], [-3, 1383, 4.4], [-11, 1379, 3.4], [-9, 1371, 3.8]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${Y - y}" rx="${r * (.35 + .75 * m)}" ry="${r * (.3 + .55 * m)}" fill="#cfd66a" stroke="#8f9638" stroke-width=".5" opacity="${Math.min(1, .35 + m)}"/>`).join('')); }
      if (S.tube) { const c = S.cuff; if (c > .02) o.push(`<path d="${d([[13.5 + 1.2 * c, 1420], [12 + 2.6 * c, 1413], [9 + 3 * c, 1406], [0 - 4.6 * c, 1407], [2 - 6 * c, 1414], [5.5 - 4.6 * c, 1420]], 1)}" fill="#8fd3f0" fill-opacity=".72" stroke="#2f86ad" stroke-width=".9"/>`);
        o.push(`<path d="${d(TUBE)}" fill="none" stroke="#5a6c78" stroke-width="8.6"/><path d="${d(TUBE)}" fill="none" stroke="#eef4f7" stroke-width="7.4"/>`, S.inner ? `<path d="${d(TUBE)}" fill="none" stroke="#6fb1a0" stroke-width="5.8"/><path d="${d(TUBE)}" fill="none" stroke="#e6f5f0" stroke-width="4.6"/>` : '');
        o.push(`<path d="M34 ${Y - 1452} L37.5 ${Y - 1452} L39.5 ${Y - 1417} L36 ${Y - 1417} Z" fill="#dfe8ec" stroke="#5a6c78" stroke-width=".8"/><rect x="45" y="${Y - 1440.5}" width="8" height="13" rx="1.6" fill="${S.inner ? '#6fb1a0' : '#cfdbe1'}" stroke="#4a5a65" stroke-width=".7"/>`);
        o.push(`<path d="${d([[8, 1417], [18, 1426.5], [34, 1428], [46, 1416], [58, 1410]])}" fill="none" stroke="#2f86ad" stroke-width="1.1"/><ellipse cx="62" cy="${Y - 1408}" rx="5.4" ry="${1.6 + 2.4 * c}" fill="#8fd3f0" stroke="#2f86ad" stroke-width=".8"/>`);
        if (S.plug > .02) o.push(`<path d="${d(TUBE.slice(3))}" fill="none" stroke="#a9a63a" stroke-width="${6.6 * Math.min(1, S.plug)}" stroke-linecap="round"/>`);
        if (S.valve) o.push(`<rect x="53" y="${Y - 1442}" width="8" height="16" rx="2" fill="#b48be0" stroke="#5d3a86" stroke-width=".8"/>`); if (S.hme) o.push(`<rect x="53" y="${Y - 1444}" width="13" height="20" rx="4" fill="#f4f1e2" stroke="#8a8468" stroke-width=".8"/><path d="M57 ${Y - 1442}v16M61 ${Y - 1442}v16" stroke="#b7b08d"/>`); }
      if (S.cath != null) { const u = Math.min(1, S.cath / CM), p = []; for (let i = 0; i <= 26; i++) p.push(pCath(u * i / 26)); const e = p[26]; o.push(`<path d="${d([[104, 1428], [84, 1438], ...p])}" fill="none" stroke="#e8892b" stroke-width="2.7" stroke-linecap="round"/><circle cx="${e[0]}" cy="${Y - e[1]}" r="${S.suck ? 3.6 : 2}" fill="${S.suck ? '#ff5b3d' : '#b35f10'}" ${S.suck ? 'fill-opacity=".65"' : ''}/>`); }
      g.innerHTML = o.join('');
      const lab = [[X('corde vocali', 'vocal cords'), [17, 1473], [58, 1484]], [X('esofago', 'oesophagus'), [-7, 1436], [-32, 1452]], [X('trachea', 'trachea'), [-3, 1392], [-34, 1398]], [X('carena', 'carina'), [-14, 1366], [-34, 1358]]].concat(S.tube ? [[X('flangia', 'flange'), [37, 1450], [58, 1462]], ...(S.inner ? [[X('controcannula', 'inner tube'), [49, 1434], [82, 1450]]] : []), ...(S.cuff > .02 ? [[X('cuffia', 'cuff'), [14, 1409], [44, 1392]]] : []), [X('palloncino pilota', 'pilot balloon'), [62, 1408], [84, 1396]]] : [[X('stoma', 'stoma'), [32, 1432], [62, 1444]]]);
      top.innerHTML = S.labels ? lab.filter(l => !(S.lar && /corde|cords/.test(l[0]))).map(([n, a, q]) => { const w = n.length * 2.6 + 4; return `<path d="M${a[0]} ${Y - a[1]}L${q[0]} ${Y - q[1]}" stroke="#17323f" stroke-width=".5"/><circle cx="${a[0]}" cy="${Y - a[1]}" r=".9" fill="#17323f"/><rect x="${q[0] - w / 2}" y="${Y - q[1] - 3.4}" width="${w}" height="6.8" rx="1.6" fill="#fffffff2" stroke="#17323f" stroke-width=".3"/><text x="${q[0]}" y="${Y - q[1] + 1.6}" text-anchor="middle" font-size="4.4" font-weight="700" fill="#17323f">${n}</text>`; }).join('') : '';
    }
    /* flusso: ph 0–1 = inspirazione, 1–2 = espirazione; via = {in:[cannula, alto], out:[…]} */
    function flow(ph, via) { const inn = ph < 1, u0 = ph % 1, v = inn ? via.in : via.out, o = []; [[pTube, v[0]], [pUp, v[1]]].forEach(([f, k]) => { if (k <= 0) return; for (let i = 0; i < 9; i++) { const u = ((i / 9 + u0 * .9) % 1), p = f(inn ? u : 1 - u); o.push(`<circle cx="${p[0].toFixed(1)}" cy="${(Y - p[1]).toFixed(1)}" r="1.7" fill="${inn ? '#1d6fb8' : '#e2574c'}" opacity="${.85 * k}"/>`); } }); if (via.k === 'danger' && !inn) for (let i = 0; i < 12; i++) { const p = pTube(.72 + (i % 6) * .055 + .012 * Math.sin(ph * 19 + i * 2)); o.push(`<circle cx="${(p[0] + (i % 3 - 1) * 3.4).toFixed(1)}" cy="${(Y - p[1] + Math.cos(ph * 23 + i)).toFixed(1)}" r="2.1" fill="#d8261c"/>`); } air.innerHTML = o.join(''); }
    return { svg, draw, flow, get st() { return S; } };
  };
})();

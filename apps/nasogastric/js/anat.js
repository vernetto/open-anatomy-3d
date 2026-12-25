/* Sondino nasogastrico – disegni anatomici.
   Coordinate in millimetri del modello 3D (z in avanti, y in alto, x verso la sinistra del paziente): i contorni della sezione
   seguono il taglio mediano delle strutture di Z-Anatomy (CC BY-SA 4.0), così sezione, vista frontale e 3D mostrano la stessa sonda. */
window.NG = window.NG || {};
(function () {
  const { L, t, clamp } = NG, NS = 'http://www.w3.org/2000/svg', Y0 = 1770;
  const ss = (a, b, x) => { const v = clamp((x - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
  const el = (n, a, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  const f1 = v => v.toFixed(1);
  /* curva morbida per i punti (Catmull-Rom → Bézier) */
  function path(p, closed, k = 1 / 6) {
    const n = p.length, g = i => closed ? p[(i + n) % n] : p[clamp(i, 0, n - 1)];
    let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
    for (let i = 0; i < (closed ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2);
      d += `C${f1(b[0] + (c[0] - a[0]) * k)} ${f1(b[1] + (c[1] - a[1]) * k)} ${f1(c[0] - (e[0] - b[0]) * k)} ${f1(c[1] - (e[1] - b[1]) * k)} ${f1(c[0])} ${f1(c[1])}`; }
    return d + (closed ? 'Z' : '');
  }

  /* ---------- percorsi: [x, y, z] del modello 3D e, dove serve, [z, y] corretti per il disegno in sezione ---------- */
  const MAIN3 = [[6, 1549, 118], [6, 1555, 104], [6, 1555, 90], [6, 1556, 76], [6, 1557, 62], [5, 1557, 48], [4, 1555, 36], [3, 1549, 24], [2, 1540, 16], [2, 1528, 12], [2, 1515, 9],
    [2, 1501, 6], [1, 1488, 3], [1, 1476, 2], [1, 1464, 0], [1, 1452, -1], [1, 1440, -4], [1, 1428, -8], [1, 1416, -10], [1, 1404, -14], [1, 1392, -17], [1, 1380, -20], [1, 1368, -24], [1, 1356, -26],
    [2, 1344, -28], [2, 1332, -29], [2, 1320, -29], [2, 1308, -28], [2, 1296, -26], [2, 1284, -23], [1, 1272, -19], [1, 1260, -14], [1, 1248, -9], [1, 1236, -4], [2, 1224, 2], [6, 1212, 8], [10, 1202, 13],
    [20, 1193, 21], [33, 1182, 28], [46, 1168, 34], [56, 1153, 41], [61, 1140, 50], [60, 1128, 60], [54, 1120, 68], [46, 1114, 74]];
  const MAIN2 = [[109, 1550], [99, 1556], [88, 1557.5], [74, 1557.5], [60, 1558], [46, 1558.5], [32, 1559], [21, 1556], [15.6, 1547], [14.5, 1530], [14, 1516], [10, 1501], [5, 1488], [1.5, 1476], [-1, 1464], [-2.5, 1452], [-5, 1440], [-8.5, 1428], [-11, 1416]];
  const J = 10;   // indice del bivio laringe / esofago
  const AIR3 = [[1, 1505, 15], [1, 1492, 16], [1, 1478, 12], [0, 1464, 10], [0, 1450, 10], [0, 1435, 8], [0, 1420, 4], [0, 1405, 0], [0, 1390, -4], [0, 1376, -8], [-5, 1364, -12], [-14, 1352, -16], [-24, 1340, -20], [-34, 1324, -24], [-42, 1306, -28], [-48, 1288, -32]];
  const AIR2 = [[15.5, 1505], [15.5, 1492], [13, 1479], [11.5, 1465], [10.5, 1450], [8.5, 1435], [5, 1420], [1, 1405], [-3, 1390]];
  const UP3 = [[6, 1560, 96], [6, 1569, 88], [6, 1580, 80], [6, 1590, 73]], UP2 = [[93, 1563], [86, 1571], [80, 1579], [76, 1586]];
  const COIL3 = [[2, 1520, 20], [2, 1522, 32], [2, 1532, 40], [2, 1542, 34], [2, 1540, 24], [2, 1531, 24], [2, 1528, 34], [2, 1535, 42]], COIL2 = [[19, 1522], [24, 1531], [31, 1541], [44, 1545], [58, 1543], [52, 1540], [40, 1541.5], [30, 1537]];
  const OUT2 = [[112, 1541], [120, 1530], [134, 1521], [152, 1516], [176, 1513], [230, 1510]];
  const OUT3 = [[7, 1541, 124], [8, 1530, 134], [10, 1518, 146], [14, 1500, 158], [18, 1478, 168], [22, 1420, 176]];
  const cr = (a, b, c, d, u) => 0.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u * u * u);
  const at = (p, i, u) => p[i].map((_, k) => cr(p[Math.max(0, i - 1)][k], p[i][k], p[Math.min(p.length - 1, i + 1)][k], p[Math.min(p.length - 1, i + 2)][k], u));
  function mk(p3, p2) {            // campioni ogni 1/6 di tratto: arco in 3D, stessa posizione nel disegno
    const q2 = p3.map((p, i) => p2[i] || [p[2], p[1]]), a = [], N = 6; let s = 0, prev = null;
    for (let i = 0; i < p3.length - 1; i++) for (let k = 0; k < N + (i === p3.length - 2 ? 1 : 0); k++) { const u = k / N, P = at(p3, i, u), Q = at(q2, i, u); if (prev) s += Math.hypot(P[0] - prev[0], P[1] - prev[1], P[2] - prev[2]); prev = P; a.push({ s, p: P, q: Q }); }
    return a;
  }
  const R = { main: mk(MAIN3, MAIN2), air: mk(MAIN3.slice(0, J + 1).concat(AIR3), MAIN2.slice(0, J + 1).concat(AIR2)),
    up: mk(MAIN3.slice(0, 2).concat(UP3), MAIN2.slice(0, 2).concat(UP2)), coil: mk(MAIN3.slice(0, J).concat(COIL3), MAIN2.slice(0, J).concat(COIL2)) };
  const outer = mk([MAIN3[0]].concat(OUT3), [MAIN2[0]].concat(OUT2));
  const sAt = i => R.main[Math.min(R.main.length - 1, i * 6)].s;
  const S = { up: sAt(1), naso: sAt(6), J: sAt(J), UES: sAt(13), card: sAt(36), end: R.main[R.main.length - 1].s, endOf: b => R[b][R[b].length - 1].s };
  function pt(branch, s) {
    const a = s < 0 ? outer : R[branch] || R.main, x = Math.abs(s); let i = 1; while (i < a.length - 1 && a[i].s < x) i++;
    const u = clamp((x - a[i - 1].s) / ((a[i].s - a[i - 1].s) || 1), 0, 1), m = (A, B) => A.map((v, k) => v + (B[k] - v) * u);
    return { p: m(a[i - 1].p, a[i].p), q: m(a[i - 1].q, a[i].q) };
  }
  NG.route = { pt, S, outLen: outer[outer.length - 1].s };

  /* ---------- deformazioni: flessione del capo (gradi, + = mento al petto) e deglutizione (0–1) ---------- */
  const PIV = [-12, 1478];
  function warp(p, st) {
    const a = (st.flex || 0) * Math.PI / 180 * ss(1435, 1512, p[1] + 0.42 * Math.max(0, p[0])); if (!a) return p;
    const x = p[0] - PIV[0], y = p[1] - PIV[1], c = Math.cos(a), s = Math.sin(a); return [PIV[0] + x * c + y * s, PIV[1] + y * c - x * s];
  }
  const lar = (p, sw) => { const w = sw * ss(1400, 1450, p[1]) * (1 - ss(1512, 1530, p[1])); return [p[0] + 4 * w, p[1] + 11 * w]; };

  /* ---------- sezione mediana: forme in [z, y] ---------- */
  const SKIN = [[-12, 1713], [22, 1710], [52, 1697], [76, 1672], [90, 1642], [94, 1620], [92, 1606], [96, 1594], [106, 1578], [116, 1565], [121, 1556], [117, 1549], [108, 1548], [101, 1544], [101, 1537], [106, 1531], [105, 1525], [98, 1521.5],
    [103, 1517], [101, 1509], [94, 1504], [96, 1496], [93, 1486], [84, 1480], [64, 1478], [46, 1473], [37, 1463], [33, 1445], [31, 1425], [38, 1409], [54, 1394], [74, 1368], [94, 1335], [110, 1300], [120, 1265], [124, 1235], [126, 1200], [129, 1150], [128, 1100], [120, 1050],
    [-98, 1050], [-104, 1120], [-116, 1200], [-125, 1280], [-127, 1350], [-117, 1402], [-98, 1440], [-78, 1470], [-70, 1503], [-74, 1533], [-88, 1556], [-104, 1580], [-112, 1612], [-109, 1642], [-94, 1677], [-62, 1704]];
  const SH = {
    skull: [[-12, 1706], [22, 1703], [50, 1690], [70, 1668], [84, 1640], [86, 1618], [82, 1604], [74, 1597], [48, 1593], [20, 1598], [8, 1600], [4, 1585], [-6, 1561], [-14, 1560], [-46, 1556], [-62, 1561], [-90, 1580], [-100, 1604], [-103, 1628], [-96, 1655], [-78, 1684], [-46, 1701]],
    brain: [[-12, 1700], [20, 1697], [46, 1684], [65, 1662], [77, 1638], [78, 1618], [70, 1604], [48, 1600], [30, 1607], [14, 1606], [2, 1604], [-22, 1602], [-60, 1604], [-90, 1606], [-96, 1628], [-90, 1652], [-73, 1679], [-43, 1695]],
    cereb: [[-24, 1599], [-50, 1601], [-78, 1598], [-88, 1586], [-74, 1572], [-50, 1565], [-34, 1569], [-26, 1582]],
    stem: [[-18, 1616], [4, 1615], [7, 1600], [6, 1590], [-3, 1578], [-10, 1566], [-19, 1550], [-22, 1520], [-22, 1480], [-29, 1440], [-40, 1400], [-46, 1360], [-52, 1360], [-46, 1400], [-36, 1440], [-29, 1480], [-31, 1520], [-32, 1555], [-28, 1575], [-20, 1590]],
    sinusF: [[76, 1604], [83, 1606], [84, 1622], [81, 1630], [77, 1618]], sinusS: [[22, 1588], [34, 1590], [38, 1600], [28, 1603], [20, 1599]],
    base: [[82, 1603], [72, 1600], [48, 1597], [40, 1606], [22, 1606], [10, 1600], [2, 1586], [-8, 1562], [-4, 1559], [6, 1570], [12, 1577], [26, 1584], [46, 1592], [72, 1597]],
    nasal: [[110, 1548], [101, 1548.5], [98, 1552.5], [86, 1554], [60, 1554.5], [40, 1554], [24, 1553], [16, 1550], [11, 1552], [10, 1566], [13, 1575], [26, 1582], [46, 1590], [70, 1595.5], [82, 1591], [94, 1584], [104, 1573], [111, 1561]],
    inf: [[80, 1563], [70, 1561], [54, 1561], [42, 1562.5], [38, 1566], [48, 1570], [64, 1573], [77, 1570]], mid: [[76, 1576], [62, 1573.5], [46, 1573], [36, 1575.5], [40, 1580], [56, 1583], [72, 1583]], sup: [[62, 1586], [50, 1584.5], [40, 1584.5], [40, 1587], [52, 1590], [62, 1591]],
    palate: [[90, 1553], [60, 1553.5], [41, 1553], [41, 1548.5], [60, 1548], [78, 1546], [85, 1540], [91, 1541]],
    soft: [[43, 1554], [28, 1553.5], [20, 1551], [18.5, 1545], [20.5, 1538], [23.5, 1539], [25, 1545], [33, 1548], [43, 1548.5]],
    mouth: [[97, 1522], [86, 1528], [78, 1538], [62, 1545], [44, 1547.5], [28, 1546], [24, 1537], [30, 1530], [60, 1530], [84, 1521]],
    tongue: [[80, 1529], [74, 1537], [60, 1542.5], [44, 1543], [31, 1537], [24.5, 1525], [25, 1512], [28, 1503], [36, 1500], [54, 1502], [68, 1506], [78, 1516]],
    genio: [[74, 1512], [60, 1532], [44, 1533], [36, 1520], [36, 1506], [54, 1506]],
    mand: [[88, 1510], [82, 1512], [73, 1505], [70, 1496], [76, 1488], [88, 1489], [91, 1498]], tU: [[92, 1541], [86, 1541], [90, 1526], [94, 1526]], tL: [[89, 1525], [85, 1526], [81, 1511], [87, 1510]],
    phar: [[11, 1556], [16, 1552], [18.5, 1545], [20, 1537], [24, 1530], [24, 1518], [23, 1509], [25, 1500], [24, 1487], [18, 1480], [8, 1476], [4, 1470], [0, 1458], [-6, 1457], [-3, 1470], [1, 1484], [6, 1498], [10, 1514], [11, 1532]],
    vocal: [[26, 1486], [28, 1478], [22, 1470], [18.5, 1458], [17, 1440], [14, 1424], [9, 1406], [5, 1390], [0, 1372], [-13, 1374], [-9, 1390], [-5, 1406], [-1, 1424], [3, 1440], [5, 1456], [6, 1468], [7, 1480], [14, 1489]],
    hyoid: [[33, 1503], [38, 1500], [37, 1493], [33, 1492], [31, 1497]], thy: [[29, 1486], [32, 1481], [28, 1468], [23, 1464], [24, 1473]], cricA: [[21, 1464], [23, 1461], [21, 1455], [18, 1456]], cricP: [[3.5, 1474], [6, 1474], [5.5, 1460], [2.5, 1460]], aryt: [[5, 1482], [8.5, 1480], [7, 1474], [4, 1474]],
    fold: [[21, 1475], [14, 1474], [14, 1472], [20, 1470]],
    neckM: [[-68, 1562], [-52, 1556], [-46, 1530], [-50, 1500], [-58, 1470], [-72, 1440], [-90, 1405], [-106, 1360], [-118, 1360], [-112, 1402], [-93, 1440], [-74, 1470], [-65, 1503], [-68, 1533], [-78, 1553]],
    sternum: [[42, 1402], [52, 1399], [74, 1362], [94, 1320], [108, 1272], [109, 1222], [104, 1222], [100, 1268], [86, 1314], [66, 1354]],
  };
  const VERT = [[[-6, 1550], [2, 1546], [1, 1537], [-6, 1538]], [[-14, 1549], [-6, 1549], [-3, 1532], [-1, 1520], [-15, 1522], [-13, 1534]], [[-15, 1518], [-1, 1514], [-1, 1503], [-16, 1504]], [[-15, 1501], [-1, 1498], [-1, 1486], [-16, 1488]], [[-15, 1484], [-3, 1482], [-3, 1471], [-18, 1474]], [[-17, 1470], [-4, 1466], [-6, 1454], [-20, 1458]], [[-22, 1456], [-8, 1451], [-11, 1437], [-26, 1442]], [[-27, 1440], [-13, 1434], [-16, 1420], [-32, 1424]], [[-33, 1421], [-18, 1416], [-22, 1401], [-38, 1405]], [[-39, 1402], [-23, 1397], [-28, 1381], [-44, 1385]], [[-45, 1382], [-29, 1377], [-33, 1360], [-49, 1363]]];
  const SPIN = [[[-37, 1543], [-44, 1540], [-43, 1534], [-37, 1535]], [[-31, 1524], [-48, 1522], [-50, 1510], [-34, 1515]], [[-32, 1508], [-45, 1500], [-46, 1495], [-34, 1500]], [[-34, 1494], [-50, 1486], [-52, 1481], [-36, 1486]], [[-33, 1480], [-54, 1474], [-56, 1468], [-36, 1472]], [[-35, 1468], [-62, 1461], [-66, 1455], [-38, 1460]], [[-40, 1455], [-72, 1447], [-76, 1440], [-42, 1445]], [[-46, 1436], [-78, 1428], [-82, 1420], [-48, 1426]], [[-52, 1416], [-84, 1404], [-88, 1396], [-54, 1406]]];
  const EPI0 = [25.5, 1485], EPI = [[24, 1484], [27, 1486], [25.5, 1498], [21.5, 1509], [19, 1510], [20.5, 1498]];
  const HOLES = 5;

  const DEFS = id => `<defs>
    <linearGradient id="${id}sk" x1="0" x2="1"><stop offset="0" stop-color="var(--s1,#e9b792)"/><stop offset="1" stop-color="var(--s2,#f6d2b3)"/></linearGradient>
    <linearGradient id="${id}bo" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#f6ecd2"/><stop offset="1" stop-color="#e2cf9f"/></linearGradient>
    <linearGradient id="${id}mu" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#d97f78"/><stop offset="1" stop-color="#b9524f"/></linearGradient>
    <linearGradient id="${id}to" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#ea9a98"/><stop offset="1" stop-color="#c9605f"/></linearGradient>
    <radialGradient id="${id}br"><stop offset="0" stop-color="#f7dcd5"/><stop offset="1" stop-color="#e5b5ab"/></radialGradient></defs>`;
  let uid = 0;

  /* Sezione: NG.sag(contenitore, {view:[z, y, larghezza, altezza], …}); disegna(stato) */
  NG.sag = function (box, o = {}) {
    const id = 'sg' + (++uid), svg = el('svg', { class: 'sag', role: 'img', 'aria-label': t(L('Sezione della testa e del collo con il sondino', 'Section of the head and neck with the tube')) }); svg.innerHTML = DEFS(id); box.replaceChildren(svg);
    const I = [], add = (p, a, f, open) => { const e = el('path', a, svg); I.push([e, p, f, open]); return e; };
    const bone = { fill: `url(#${id}bo)`, stroke: '#b99f63', 'stroke-width': .7 }, mus = { fill: `url(#${id}mu)`, stroke: '#8f3f3d', 'stroke-width': .5 };
    const F = { l: (p, s) => lar(p, s.sw || 0), oes: (p, s) => p };
    add(SKIN, { fill: `url(#${id}sk)`, stroke: '#b57c58', 'stroke-width': 1.2 });
    add(SH.neckM, mus); add(SH.skull, bone); add(SH.brain, { fill: `url(#${id}br)`, stroke: '#cf9a90', 'stroke-width': .7 });
    [[[-70, 1660], [-40, 1676], [-10, 1668], [16, 1680]], [[10, 1690], [30, 1668], [58, 1662]], [[-86, 1636], [-56, 1646], [-34, 1630]], [[-20, 1652], [10, 1650], [34, 1640], [62, 1642]], [[-24, 1628], [0, 1634], [26, 1624], [30, 1614]], [[44, 1612], [58, 1620], [72, 1616]], [[-84, 1614], [-60, 1622], [-44, 1610]]].forEach(g => add(g, { fill: 'none', stroke: '#d3a096', 'stroke-width': 1.1, 'stroke-linecap': 'round' }, null, 1));
    add(SH.cereb, { fill: '#e8bfae', stroke: '#c78f7e', 'stroke-width': .7 }); [0, 1, 2, 3].forEach(i => add([[-30, 1584 + i * 4], [-52, 1578 + i * 6], [-78, 1583 + i * 4]], { fill: 'none', stroke: '#c78f7e', 'stroke-width': .6 }, null, 1));
    add(SH.stem, { fill: '#f4dd9b', stroke: '#c9a857', 'stroke-width': .6 });
    VERT.forEach(v => add(v, bone)); SPIN.forEach(v => add(v, bone));
    add(SH.sternum, bone); add(SH.base, bone); add(SH.sinusF, { fill: '#8d5a55' }); add(SH.sinusS, { fill: '#8d5a55' });
    add(SH.mouth, { fill: '#7d2f36' }); add(SH.nasal, { fill: '#a9586049', stroke: '#9c4a4f', 'stroke-width': .8 }); add(SH.nasal, { fill: '#8a3d46' });
    [SH.sup, SH.mid, SH.inf].forEach(c => add(c, { fill: '#e79c98', stroke: '#b85f5f', 'stroke-width': .6 }));
    add(SH.vocal, { fill: '#9ccbe4', stroke: '#4f8fb3', 'stroke-width': 1 }, F.l);
    const oes = add([[0, 0]], { fill: '#d9736c', stroke: '#a84c48', 'stroke-width': 1 }, null);
    add(SH.phar, { fill: '#8a3d46', stroke: '#9c4a4f', 'stroke-width': .6 }, F.l);
    add(SH.tongue, { fill: `url(#${id}to)`, stroke: '#a84c48', 'stroke-width': .7 }); add(SH.genio, { fill: '#b54d4b55' });
    add(SH.palate, bone); add(SH.soft, { fill: '#e08c88', stroke: '#a84c48', 'stroke-width': .6 }, (p, s) => { const w = (s.sw || 0) * ss(40, 20, p[0]); return [p[0] - 3 * w, p[1] + 5 * w]; });
    add(SH.tU, { fill: '#fff', stroke: '#b9b09a', 'stroke-width': .5 }); add(SH.mand, bone); add(SH.tL, { fill: '#fff', stroke: '#b9b09a', 'stroke-width': .5 });
    const car = { fill: '#a9d3e6', stroke: '#4f8fb3', 'stroke-width': .7 };
    add(SH.hyoid, bone, F.l); add(SH.thy, car, F.l); add(SH.cricA, car, F.l); add(SH.cricP, car, F.l); add(SH.aryt, car, F.l); add(SH.fold, { fill: '#fff6ee', stroke: '#c98' , 'stroke-width': .4 }, F.l);
    for (let i = 0; i < 9; i++) { const y = 1450 - i * 9; const z = 17.6 - i * 1.9 - (i > 4 ? (i - 4) * .8 : 0); add([[z + 2.6, y + 2], [z + 3.2, y - 1], [z + 1.6, y - 3.6]], { fill: 'none', stroke: '#7fb6d1', 'stroke-width': 2.6, 'stroke-linecap': 'round' }, F.l, 1); }
    const halo = el('path', { fill: 'none', stroke: '#fff', 'stroke-opacity': .55, 'stroke-linecap': 'round' }, svg), tube = el('path', { fill: 'none', 'stroke-linecap': 'round' }, svg), shine = el('path', { fill: 'none', stroke: '#fff', 'stroke-opacity': .65, 'stroke-linecap': 'round' }, svg), extra = el('g', {}, svg);
    add(EPI, { fill: '#f2c14e', stroke: '#9d7212', 'stroke-width': .8 }, (p, s) => { const w = s.sw || 0, a = 1.62 * ss(.1, .75, w), x = p[0] - EPI0[0], y = p[1] - EPI0[1], c = Math.cos(a), n = Math.sin(a); return lar([EPI0[0] + x * c - y * n, EPI0[1] + y * c + x * n], w); });
    const lab = el('g', { class: 'labs' }, svg);
    let V = o.view || [-120, 1720, 270, 180]; const setView = v => { V = v; svg.setAttribute('viewBox', `${f1(v[0])} ${f1(Y0 - v[1])} ${f1(v[2])} ${f1(v[3])}`); }; setView(V);
    const M = (p, st) => { const w = warp(p, st); return [w[0], Y0 - w[1]]; };
    const LAB = {
      floor: [L('pavimento del naso', 'floor of the nose'), [70, 1554], [70, 1535]], turb: [L('turbinati', 'turbinates'), [58, 1577], [122, 1600]], crib: [L('lamina cribrosa', 'cribriform plate'), [58, 1595], [112, 1622]],
      naso: [L('rinofaringe', 'nasopharynx'), [14, 1564], [-52, 1580]], oro: [L('orofaringe', 'oropharynx'), [17, 1524], [-62, 1532]], epi: [L('epiglottide', 'epiglottis'), [22, 1503], [70, 1470]], lar: [L('laringe', 'larynx'), [17, 1478], [70, 1452]],
      tra: [L('trachea', 'trachea'), [10, 1440], [66, 1434]], oes: [L('esofago', 'oesophagus'), [-4, 1444], [-66, 1428]], ton: [L('lingua', 'tongue'), [55, 1522], [130, 1500]], pal: [L('palato molle', 'soft palate'), [28, 1550], [-46, 1556]],
    };
    function draw(st) {
      const sw = st.sw || 0;
      I.forEach(([e, p, f, open]) => { if (e !== oes) e.setAttribute('d', path(p.map(q => M(f ? f(q, st) : q, st)), !open)); });
      { const g = 1.6 + 3.4 * sw + (st.branch !== 'air' && st.s > S.UES ? 2.4 : 0), c = [[2, 1476], [-1, 1464], [-2.5, 1452], [-5, 1440], [-8.5, 1428], [-11, 1416], [-14.5, 1404], [-17.5, 1392], [-21, 1380], [-25, 1366]], up = p => lar(p, sw * .8);
        oes.setAttribute('d', path(c.map(p => M(up([p[0] + g, p[1] + 1]), st)).concat(c.slice().reverse().map(p => M(up([p[0] - g, p[1] - 1]), st))), true)); }
      extra.replaceChildren();
      if (st.s != null) {
        const pts = []; for (let s = Math.max(-NG.route.outLen, st.s - 420); s < st.s; s += 4) pts.push(M(pt(st.branch || 'main', s).q, st)); const tip = pt(st.branch || 'main', st.s).q; pts.push(M(tip, st));
        const w = st.w || 4.6, d = path(pts); tube.setAttribute('d', d); halo.setAttribute('d', d); shine.setAttribute('d', d);
        tube.setAttribute('stroke', st.col || '#e8892b'); tube.setAttribute('stroke-width', w); halo.setAttribute('stroke-width', w + 1.8); shine.setAttribute('stroke-width', w * .22);
        const c = M(tip, st); el('circle', { cx: f1(c[0]), cy: f1(c[1]), r: w * .62, fill: st.branch === 'main' || !st.branch ? '#1d6fb8' : '#d32f2f', stroke: '#fff', 'stroke-width': .8 }, extra);
        if (st.mark) { const sm = st.s - st.mark; if (sm > -NG.route.outLen) { const a = M(pt(st.branch || 'main', sm - 2).q, st), b = M(pt(st.branch || 'main', sm + 2).q, st); el('path', { d: `M${a}L${b}`, stroke: '#111', 'stroke-width': w + 1.4 }, extra); } }
      }
      (st.arrows || []).forEach(a => { const d = path(a.p.map(q => M(q, st))), n = a.p.length, e = M(a.p[n - 1], st), b = M(a.p[n - 2], st), g = Math.atan2(e[1] - b[1], e[0] - b[0]);
        el('path', { d, fill: 'none', stroke: a.c, 'stroke-width': 3, 'stroke-dasharray': '6 4', 'stroke-linecap': 'round' }, extra); el('path', { d: `M${f1(e[0] + 7 * Math.cos(g))} ${f1(e[1] + 7 * Math.sin(g))}L${f1(e[0] + 5 * Math.sin(g))} ${f1(e[1] - 5 * Math.cos(g))}L${f1(e[0] - 5 * Math.sin(g))} ${f1(e[1] + 5 * Math.cos(g))}Z`, fill: a.c }, extra); });
      lab.replaceChildren(); const fs = V[2] / 38;
      (st.labels || []).forEach(k => { const [n, p, q] = LAB[k], a = M(p, st), s = t(n), w = s.length * fs * .53 + fs, left = q[0] < a[0], tx = left ? Math.max(q[0], V[0] + w + fs * .4) : Math.min(q[0], V[0] + V[2] - w - fs * .4), ty = clamp(Y0 - q[1], Y0 - V[1] + fs, Y0 - V[1] + V[3] - fs);
        el('path', { d: `M${a}L${tx} ${ty}`, stroke: '#17323f', 'stroke-width': fs * .1 }, lab); el('circle', { cx: a[0], cy: a[1], r: fs * .22, fill: '#17323f' }, lab);
        el('rect', { x: left ? tx - w : tx, y: ty - fs * .75, width: w, height: fs * 1.5, rx: fs * .3, fill: '#fffffff0', stroke: '#17323f', 'stroke-width': fs * .06 }, lab); const T = el('text', { x: (left ? tx - w : tx) + w / 2, y: ty + fs * .34, 'font-size': fs, 'text-anchor': 'middle', fill: '#17323f', 'font-weight': 600 }, lab); T.textContent = s; });
    }
    return { svg, draw, setView, get view() { return V; } };
  };

  /* ---------- vista frontale: anatomia o radiografia. x del modello (positivo = sinistra del paziente, a destra di chi guarda) ---------- */
  const m = p => p.map(q => [-q[0], q[1]]);
  const LUNG_L = [[34, 1428], [54, 1420], [74, 1392], [94, 1352], [108, 1300], [116, 1250], [118, 1206], [96, 1226], [70, 1240], [52, 1234], [54, 1262], [40, 1290], [22, 1318], [20, 1350], [22, 1395]];
  const LUNG_R = m([[34, 1430], [54, 1422], [74, 1394], [94, 1354], [108, 1302], [116, 1252], [118, 1212], [96, 1236], [66, 1254], [34, 1250], [22, 1258], [20, 1300], [18, 1350], [20, 1395]]);
  const BODY = [[-46, 1548], [-44, 1500], [-40, 1470], [-46, 1452], [-90, 1436], [-150, 1424], [-182, 1396], [-196, 1330], [-196, 1060], [-128, 1060], [-126, 1180], [-126, 1060], [126, 1060], [126, 1180], [128, 1060], [196, 1060], [196, 1330], [182, 1396], [150, 1424], [90, 1436], [46, 1452], [40, 1470], [44, 1500], [46, 1548]];
  const STOM = [[0, 1212], [10, 1210], [18, 1224], [40, 1234], [66, 1228], [84, 1204], [88, 1172], [80, 1140], [62, 1116], [38, 1102], [10, 1102], [-14, 1112], [-22, 1122], [-14, 1128], [6, 1126], [24, 1136], [32, 1156], [24, 1180], [10, 1194]];
  const LIVER = [[-118, 1204], [-96, 1236], [-64, 1250], [-32, 1244], [6, 1236], [34, 1226], [30, 1206], [4, 1186], [-30, 1160], [-70, 1130], [-108, 1112], [-120, 1150]];
  const HEART = [[-16, 1352], [6, 1360], [26, 1346], [44, 1310], [66, 1270], [72, 1248], [52, 1238], [10, 1240], [-24, 1246], [-34, 1270], [-32, 1310]];
  const DIA = [[-122, 1204], [-98, 1238], [-66, 1255], [-32, 1252], [0, 1240], [34, 1240], [68, 1243], [98, 1228], [122, 1200]];
  const FR = {   // percorsi per gli esercizi in radiografia
    left: [[2, 1560], [2, 1500], [1, 1440], [0, 1400], [2, 1376], [14, 1364], [32, 1350], [50, 1326], [62, 1296], [70, 1266]],
    loop: [[2, 1560], [2, 1500], [1, 1440], [1, 1380], [1, 1320], [2, 1290], [6, 1280], [11, 1290], [10, 1330], [8, 1380], [7, 1420]],
    pleura: [[2, 1560], [2, 1500], [1, 1440], [0, 1400], [-2, 1376], [-14, 1356], [-34, 1330], [-56, 1290], [-84, 1246], [-104, 1222]],
    duod: [[2, 1560], [2, 1500], [1, 1380], [2, 1300], [1, 1236], [10, 1202], [33, 1180], [52, 1150], [44, 1118], [14, 1112], [-20, 1119], [-46, 1112], [-52, 1088], [-40, 1070], [-6, 1070]],
  };
  NG.front = function (box, o = {}) {
    const id = 'fr' + (++uid), X = !!o.xray, svg = el('svg', { class: 'frn' + (X ? ' xr' : ''), role: 'img', 'aria-label': t(X ? L('Radiografia del torace disegnata', 'Drawn chest X-ray') : L('Torace di fronte con il sondino', 'Chest from the front with the tube')) });
    const v = o.view || [-140, 1560, 280, 480]; svg.setAttribute('viewBox', `${v[0]} ${Y0 - v[1]} ${v[2]} ${v[3]}`);
    svg.innerHTML = DEFS(id) + `<defs><filter id="${id}b" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5"/></filter><filter id="${id}c"><feGaussianBlur stdDeviation="1.1"/></filter></defs>`; box.replaceChildren(svg);
    const P = (p, a, open) => el('path', Object.assign({ d: path(p.map(q => [q[0], Y0 - q[1]]), !open) }, a), svg), circ = (x, y, r, a, y2) => el('ellipse', Object.assign({ cx: x, cy: Y0 - y, rx: r, ry: y2 || r }, a), svg);
    const TR = [[-8, 1458], [8, 1458], [8, 1378], [22, 1364], [44, 1348], [40, 1340], [18, 1354], [2, 1366], [-14, 1352], [-34, 1332], [-40, 1338], [-22, 1360], [-8, 1378]];
    const ribs = (fr, a) => { for (let i = 0; i < 10; i++) for (const s of [1, -1]) { const y = 1432 - i * 24, w = [40, 62, 80, 94, 104, 112, 117, 119, 118, 112][i]; P(fr ? [[s * w, y - 34 - i * 2], [s * (w * .8), y - 58 - i * 2], [s * (w * .5), y - 66 - i], [s * 16, y - 52 + i * 3]] : [[s * 12, y], [s * w * .5, y + 6], [s * w * .86, y - 8], [s * w, y - 34 - i * 2]], a, 1); } };
    if (X) {
      el('rect', { x: v[0], y: Y0 - v[1], width: v[2], height: v[3], fill: '#0a0d10' }, svg);
      P(BODY, { fill: '#59626a', filter: `url(#${id}b)` }); el('rect', { x: -130, y: Y0 - 1240, width: 260, height: 200, fill: '#8e989f', filter: `url(#${id}b)` }, svg);
      for (const l of [LUNG_L, LUNG_R]) { P(l, { fill: '#12171b', filter: `url(#${id}c)` }); }
      P(HEART, { fill: '#b3bbc1', opacity: .8, filter: `url(#${id}b)` }); P(LIVER, { fill: '#b4bcc2', opacity: .55, filter: `url(#${id}b)` });
      P([[34, 1222], [58, 1228], [78, 1206], [64, 1198], [40, 1204]], { fill: '#3a4248', filter: `url(#${id}c)` });       // bolla gastrica
      for (let i = 0; i < 17; i++) el('rect', { x: -15 - i * .3, y: Y0 - 1500 + i * 27, width: 30 + i * .6, height: 22, rx: 4, fill: '#d3d9dd', opacity: .36, filter: `url(#${id}c)` }, svg);
      P(TR, { fill: '#1b2126', opacity: .72, filter: `url(#${id}c)` });
      ribs(0, { fill: 'none', stroke: '#e3e8eb', 'stroke-width': 7, opacity: .33, filter: `url(#${id}c)` }); ribs(1, { fill: 'none', stroke: '#dfe5e9', 'stroke-width': 6, opacity: .16, filter: `url(#${id}c)` });
      for (const s of [1, -1]) P([[s * 14, 1408], [s * 50, 1424], [s * 90, 1420], [s * 140, 1436]], { fill: 'none', stroke: '#eef1f3', 'stroke-width': 9, opacity: .5, filter: `url(#${id}c)` }, 1);
      P(DIA, { fill: 'none', stroke: '#eef2f4', 'stroke-width': 1.6, opacity: .6, filter: `url(#${id}c)` }, 1);
      const T = el('text', { x: v[0] + 14, y: Y0 - v[1] + 26, 'font-size': 15, fill: '#fff', 'font-weight': 700 }, svg); T.textContent = NG.lang === 'it' ? 'DX' : 'R';
    } else {
      P(BODY, { fill: `url(#${id}sk)`, stroke: '#b57c58', 'stroke-width': 1.4 });
      for (const l of [LUNG_L, LUNG_R]) P(l, { fill: '#f4c3c9', stroke: '#cf8a94', 'stroke-width': 1.2 });
      ribs(0, { fill: 'none', stroke: '#efe2bd', 'stroke-width': 5, opacity: .55 });
      P(HEART, { fill: '#c65a58', opacity: .35 }); P(LIVER, { fill: '#a6614a', stroke: '#7d4433', 'stroke-width': 1, opacity: .8 });
      P(STOM, { fill: '#f0a9a0', stroke: '#b9605a', 'stroke-width': 1.8 });
      [[[30, 1220], [60, 1200], [66, 1160], [48, 1126]], [[20, 1208], [44, 1190], [50, 1160], [36, 1122]]].forEach(g => P(g, { fill: 'none', stroke: '#d9827b', 'stroke-width': 1.6 }, 1));
      P([[-6, 1476], [6, 1476], [6, 1400], [6, 1300], [6, 1238], [14, 1206], [4, 1204], [-5, 1232], [-5, 1300], [-5, 1400]], { fill: '#e08a84', stroke: '#a84c48', 'stroke-width': 1 });
      P(TR, { fill: '#a9d3e6', stroke: '#4f8fb3', 'stroke-width': 1.2, opacity: .72 });
      for (let i = 0; i < 8; i++) P([[-7, 1450 - i * 9.5], [0, 1448 - i * 9.5], [7, 1450 - i * 9.5]], { fill: 'none', stroke: '#4f8fb3', 'stroke-width': 1, opacity: .7 }, 1);
      P(DIA, { fill: 'none', stroke: '#8f3f3d', 'stroke-width': 3.2, 'stroke-linecap': 'round' }, 1);
      P([[-18, 1484], [0, 1494], [18, 1484], [12, 1462], [0, 1456], [-12, 1462]], { fill: '#a9d3e6', stroke: '#4f8fb3', 'stroke-width': 1, opacity: .8 });
      P([[-24, 1522], [-14, 1528], [0, 1526], [14, 1528], [24, 1522], [12, 1514], [0, 1512], [-12, 1514]], { fill: '#d0706d', stroke: '#9c4a4f', 'stroke-width': 1 });   // labbra
    }
    const g = el('g', {}, svg);
    const FL = { car: [L('carena', 'carina'), [0, 1368], [-64, 1398]], dia: [L('diaframma', 'diaphragm'), [84, 1236], [88, 1266]], sto: [L('stomaco', 'stomach'), [66, 1190], [96, 1122]], oes: [L('esofago', 'oesophagus'), [2, 1290], [-72, 1296]], bro: [L('bronco destro', 'right bronchus'), [-30, 1342], [-90, 1346]], tra: [L('trachea', 'trachea'), [-4, 1430], [-70, 1440]] };
    function draw(st) {
      g.replaceChildren(); let pts;
      if (st.route) pts = path(FR[st.route].map(q => [q[0], Y0 - q[1]]));
      else if (st.s > 0) { const a = []; for (let s = 0; s < st.s; s += 5) { const p = pt(st.branch || 'main', s).p; a.push([p[0], Y0 - p[1]]); } const p = pt(st.branch || 'main', st.s).p; a.push([p[0], Y0 - p[1]]); if (a.length > 1) pts = path(a); }
      const w = st.w || 4.6;
      if (pts) { if (X) { el('path', { d: pts, fill: 'none', stroke: '#fff', 'stroke-width': w * .8, opacity: .5, 'stroke-linecap': 'round' }, g); el('path', { d: pts, fill: 'none', stroke: '#fff', 'stroke-width': w * .3, 'stroke-linecap': 'round' }, g); }
        else { el('path', { d: pts, fill: 'none', stroke: '#fff', 'stroke-opacity': .7, 'stroke-width': w + 2, 'stroke-linecap': 'round' }, g); el('path', { d: pts, fill: 'none', stroke: st.col || '#e8892b', 'stroke-width': w, 'stroke-linecap': 'round' }, g); }
        const n = st.route ? FR[st.route].slice(-1)[0] : pt(st.branch || 'main', st.s).p; if (!X) circ(n[0], n[1], w * .8, { fill: st.branch === 'air' || st.route ? '#d32f2f' : '#1d6fb8', stroke: '#fff' }), g.appendChild(svg.lastChild); }
      (st.nums || []).forEach(([x, y, n]) => { el('circle', { cx: x, cy: Y0 - y, r: 9, fill: '#ffd34d', stroke: '#111', 'stroke-width': 1 }, g); const T = el('text', { x, y: Y0 - y + 4.6, 'font-size': 13, 'font-weight': 800, 'text-anchor': 'middle', fill: '#111' }, g); T.textContent = n; });
      (st.labels || []).forEach(k => { const [n, p, q] = FL[k], s = t(n), W = s.length * 6 + 10; el('path', { d: `M${p[0]} ${Y0 - p[1]}L${q[0]} ${Y0 - q[1]}`, stroke: '#17323f', 'stroke-width': 1.1 }, g); el('rect', { x: q[0] - W / 2, y: Y0 - q[1] - 8, width: W, height: 16, rx: 3, fill: '#fffffff0', stroke: '#17323f', 'stroke-width': .6 }, g); const T = el('text', { x: q[0], y: Y0 - q[1] + 4, 'font-size': 11, 'font-weight': 600, 'text-anchor': 'middle', fill: '#17323f' }, g); T.textContent = s; });
    }
    return { svg, draw };
  };
  NG.geo = { path, warp, Y0, SKIN, EAR: [-4, 1526], NOSE: [121, 1557], XIPH: [123, 1238] };

  /* ---------- profilo esterno: restituisce una stringa SVG in coordinate [z, Y0 - y] ---------- */
  NG.look = {
    dora: { hair: '#c9c4bd', s1: '#e3b08c', s2: '#f5d3b8', gown: '#9cc7d8', style: 'bun' }, piero: { hair: '#8d8a86', s1: '#dba57f', s2: '#efc6a4', gown: '#a9b8d6', style: 'bald' },
    giulia: { hair: '#5b3a26', s1: '#e8b591', s2: '#f8d8bf', gown: '#d9b3cf', style: 'long' }, samir: { hair: '#2a2320', s1: '#b67c55', s2: '#cf9a72', gown: '#a8d0b2', style: 'short' },
  };
  NG.prof = function (o = {}) {
    const k = NG.look[o.who || 'dora'], st = { flex: o.flex || 0 }, M = p => { const w = warp(p, st); return [w[0], Y0 - w[1]]; }, D = (p, c = true) => path(p.map(M), c);
    const id = 'pr' + (++uid), red = o.red ? `<g fill="#d3403a" opacity=".32"><path d="${D([[78, 1572], [96, 1566], [90, 1542], [64, 1536], [52, 1556]])}"/></g>` : '';
    const HAIR = { bun: [[92, 1650], [78, 1676], [50, 1704], [10, 1720], [-40, 1718], [-84, 1700], [-112, 1660], [-120, 1612], [-104, 1572], [-76, 1552], [-60, 1562], [-34, 1586], [-14, 1604], [10, 1612], [30, 1632], [62, 1650]],
      bald: [[-20, 1600], [-10, 1572], [-34, 1562], [-60, 1548], [-84, 1552], [-108, 1580], [-117, 1614], [-112, 1642], [-86, 1650], [-50, 1634], [-30, 1622]],
      long: [[94, 1640], [82, 1676], [50, 1706], [8, 1721], [-44, 1718], [-90, 1698], [-120, 1656], [-128, 1600], [-126, 1540], [-128, 1470], [-122, 1410], [-84, 1404], [-58, 1440], [-44, 1500], [-34, 1560], [-16, 1604], [12, 1622], [46, 1650], [74, 1658]],
      short: [[92, 1652], [80, 1678], [50, 1706], [8, 1720], [-44, 1717], [-88, 1698], [-116, 1656], [-120, 1612], [-108, 1576], [-84, 1556], [-60, 1560], [-40, 1580], [-22, 1600], [-6, 1614], [6, 1640], [36, 1664], [70, 1668]] }[k.style];
    const eye = o.eyes === 'shut' ? `<path d="${D([[74, 1601], [80, 1598], [86, 1600]], false)}" fill="none" stroke="#6b4632" stroke-width="2"/>` : `<path d="${D([[72, 1600], [80, 1605], [87, 1601], [80, 1597]])}" fill="#fff" stroke="#6b4632" stroke-width="1"/><path d="${D([[80, 1604], [85, 1603], [85, 1598], [80, 1598]])}" fill="#4a3222"/>`;
    const mouth = o.mouth === 'open' ? `<path d="${D([[103, 1527], [88, 1524], [84, 1518], [90, 1513], [102, 1515]])}" fill="#7d2f36" stroke="#a84c48" stroke-width="1"/>` : `<path d="${D([[99, 1522], [90, 1521.5], [80, 1524]], false)}" fill="none" stroke="#a5574a" stroke-width="2" stroke-linecap="round"/>`;
    const ear = `<path d="${D([[-6, 1580], [4, 1586], [8, 1574], [4, 1556], [2, 1540], [-2, 1529], [-7, 1532], [-10, 1548], [-14, 1564]])}" fill="url(#${id})" stroke="#b57c58" stroke-width="1.4"/><path d="${D([[-4, 1574], [2, 1576], [2, 1562], [-3, 1548]], false)}" fill="none" stroke="#b57c58" stroke-width="1.2"/>`;
    let tube = '';
    if (o.tube) { const c = o.col || '#e8892b', d = o.tube === 'cheek' ? D([[112, 1549], [113, 1541], [104, 1543], [84, 1548], [56, 1552], [26, 1548], [6, 1528], [-6, 1520], [-14, 1500], [2, 1440], [30, 1370]], false) : o.tube === 'pull' ? D([[112, 1549], [118, 1556], [116, 1572], [104, 1596], [94, 1640], [70, 1690], [0, 1740]], false) : D([[112, 1550], [116, 1540], [126, 1528], [146, 1516], [190, 1508]], false);
      tube = `<path d="${d}" fill="none" stroke="#fff" stroke-width="7" opacity=".6"/><path d="${d}" fill="none" stroke="${c}" stroke-width="4.8" stroke-linecap="round"/>`;
      if (o.tape) tube += `<path d="${D([[100, 1592], [108, 1580], [118, 1564], [120, 1556], [112, 1553], [102, 1566], [92, 1584]])}" fill="#fff8ee" stroke="#c9b9a0" stroke-width="1"/><path d="${D([[70, 1560], [50, 1562], [50, 1542], [70, 1540]])}" fill="#fff8ee" stroke="#c9b9a0" stroke-width="1"/>`; }
    const gown = `<path d="${path([[40, 1404], [58, 1390], [80, 1362], [100, 1328], [116, 1296], [126, 1262], [130, 1230], [134, 1150], [132, 1040], [-106, 1040], [-112, 1120], [-124, 1200], [-133, 1280], [-134, 1350], [-122, 1404], [-98, 1432], [-60, 1424], [-10, 1410]].map(p => [p[0], Y0 - p[1]]), true)}" fill="${k.gown}" stroke="#5f8191" stroke-width="1.4"/>`;
    const arm = o.arm === false ? '' : `<path d="${path([[-52, 1396], [-20, 1402], [6, 1380], [12, 1330], [6, 1240], [0, 1130], [-44, 1130], [-58, 1240], [-66, 1340]].map(p => [p[0], Y0 - p[1]]), true)}" fill="${k.gown}" stroke="#5f8191" stroke-width="1.4"/>`;
    return `<defs><linearGradient id="${id}" x1="0" x2="1"><stop offset="0" stop-color="${k.s1}"/><stop offset="1" stop-color="${k.s2}"/></linearGradient></defs>${k.style === 'bun' ? `<circle cx="${M([-112, 1690])[0]}" cy="${M([-112, 1690])[1]}" r="22" fill="${k.hair}"/>` : ''}
      <path d="${D(SKIN)}" fill="url(#${id})" stroke="#b57c58" stroke-width="1.6"/>${gown}${arm}${red}<path d="${D(HAIR)}" fill="${k.hair}"/>${ear}${eye}<path d="${D([[70, 1614], [80, 1619], [90, 1615]], false)}" fill="none" stroke="${k.hair}" stroke-width="3.4" stroke-linecap="round"/><path d="${D([[108, 1551], [104, 1555], [101, 1551]], false)}" fill="none" stroke="#a86b4b" stroke-width="1.8"/>${mouth}${tube}`;
  };
})();

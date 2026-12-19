/* Illustrazioni didattiche in SVG (disegnate per il simulatore, licenza del progetto). */
window.VAP = window.VAP || {};
(function () {
  const t = VAP.t, L = VAP.L;
  const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI,Arial,sans-serif" role="img">${body}</svg>`;
  const txt = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.size || 12}" fill="${o.fill || '#1f2d36'}" text-anchor="${o.anchor || 'start'}" font-weight="${o.bold ? 700 : 400}">${s}</text>`;
  const I = {};

  /* angoli d'inserzione per via */
  I.angles = () => {
    const base = 150, x0 = 30, rows = [
      [90, L('IM 90°', 'IM 90°'), '#7b3fb5', 115], [45, L('Arteria 30–45°', 'Artery 30–45°'), '#d62828', 95],
      [25, L('Vena 15–30°', 'Vein 15–30°'), '#2f5fc0', 90], [45, L('SC 45° (90° con ago corto)', 'SC 45° (90° with a short needle)'), '#0b8a7a', 50], [12, L('ID 10–15°', 'ID 10–15°'), '#b07a00', 40]];
    let s = `<rect x="0" y="${base}" width="560" height="10" fill="#f1c7a8"/><rect x="0" y="${base + 10}" width="560" height="36" fill="#f7e3a8"/>
      <rect x="0" y="${base + 46}" width="560" height="54" fill="#d87b70"/>
      ${txt(552, base + 8, t(L('cute', 'skin')), { anchor: 'end', size: 10 })}${txt(552, base + 32, t(L('sottocute', 'fat')), { anchor: 'end', size: 10 })}${txt(552, base + 92, t(L('muscolo', 'muscle')), { anchor: 'end', size: 10, fill: '#fff' })}
      <ellipse cx="200" cy="${base + 30}" rx="16" ry="7" fill="#2f5fc0" opacity=".85"/><ellipse cx="300" cy="${base + 60}" rx="9" ry="7" fill="#d62828"/>`;
    rows.forEach(([a, lab, c, len], i) => {
      const x = x0 + i * 108 + 20, r = a * Math.PI / 180, dx = Math.cos(r) * len, dy = Math.sin(r) * len;
      const sx = i === 2 ? 200 - dx * 0.75 : i === 1 ? 300 - dx * 0.95 : x, ex = sx + dx, ey = base + dy * (i === 0 ? 0.95 : i === 1 ? 0.95 : i === 2 ? 0.75 : 0.5);
      const tx = sx - Math.cos(r) * 40, ty = base - Math.sin(r) * 40;
      s += `<line x1="${tx}" y1="${ty}" x2="${ex}" y2="${ey}" stroke="${c}" stroke-width="4" stroke-linecap="round"/>
        <circle cx="${tx}" cy="${ty}" r="5" fill="${c}"/>${txt(tx - 4, ty - 10, t(lab), { fill: c, bold: true, size: 12 })}`;
    });
    return svg(560, 260, s);
  };

  /* schema delle vene della fossa antecubitale */
  I.fossa = () => svg(420, 260, `
    <rect x="0" y="0" width="420" height="260" rx="14" fill="#f6e3d4"/>
    <path d="M330 10 C 320 90 300 160 300 250" stroke="#2f5fc0" stroke-width="9" fill="none"/>
    <path d="M90 10 C 110 90 140 170 150 250" stroke="#2f5fc0" stroke-width="9" fill="none"/>
    <path d="M140 160 C 190 130 240 110 316 80" stroke="#2f5fc0" stroke-width="10" fill="none"/>
    <path d="M225 125 C 228 170 226 210 222 250" stroke="#2f5fc0" stroke-width="7" fill="none"/>
    <path d="M250 10 C 248 80 246 120 238 175 C 232 210 226 240 224 255" stroke="#d62828" stroke-width="6" fill="none" stroke-dasharray="1 0"/>
    <path d="M272 10 C 268 80 262 130 256 170 C 250 210 246 240 244 255" stroke="#f4c430" stroke-width="4" fill="none"/>
    ${txt(20, 30, t(L('cefalica', 'cephalic')), { fill: '#2f5fc0', bold: true })}${txt(338, 30, t(L('basilica', 'basilic')), { fill: '#2f5fc0', bold: true })}
    ${txt(150, 100, t(L('mediana del gomito', 'median cubital')), { fill: '#2f5fc0', bold: true })}
    ${txt(240, 215, t(L('a. brachiale', 'brachial a.')), { fill: '#d62828', size: 11 })}${txt(262, 160, t(L('n. mediano', 'median n.')), { fill: '#9a7500', size: 11 })}
    ${txt(14, 250, t(L('lato del pollice', 'thumb side')), { size: 11, fill: '#556' })}${txt(406, 250, t(L('lato del mignolo', 'little-finger side')), { size: 11, fill: '#556', anchor: 'end' })}
    <circle cx="200" cy="133" r="13" fill="none" stroke="#2e9e4b" stroke-width="3"/>`);

  /* test di Allen modificato: tre fasi */
  I.allen = (phase) => {
    const hand = (x, col, lab, press) => `
      <g transform="translate(${x},10)">
        <path d="M40 210 L40 110 C40 95 32 70 30 50 C29 40 44 38 46 50 L52 95 L54 30 C54 18 70 18 70 30 L72 92 L76 22 C77 10 93 11 93 23 L92 92 L98 32 C99 21 114 22 113 34 L108 100 L116 70 C120 58 134 62 131 75 L120 140 C116 170 112 190 110 210 Z" fill="${col}" stroke="#a67b62" stroke-width="2"/>
        <rect x="40" y="208" width="70" height="40" fill="${col}" stroke="#a67b62" stroke-width="2"/>
        ${press.includes('r') ? '<circle cx="50" cy="226" r="9" fill="#1d6fb8" opacity=".8"/>' : ''}${press.includes('u') ? '<circle cx="100" cy="226" r="9" fill="#1d6fb8" opacity=".8"/>' : ''}
        ${txt(75, 272, lab, { anchor: 'middle', size: 12, bold: true })}
      </g>`;
    return svg(480, 290, hand(0, '#f1c7a8', t(L('1. comprimi radiale e ulnare', '1. press radial and ulnar')), 'ru') +
      hand(160, '#f6eee8', t(L('2. pugno, poi mano aperta: pallida', '2. fist, then open: pale')), 'ru') +
      hand(320, phase === 'bad' ? '#f6eee8' : '#f3b8a0', t(L('3. rilascia l\'ulnare: colore < 15 s', '3. release ulnar: colour < 15 s')), 'r'));
  };

  /* mano a V sul fianco sinistro (vista laterale) */
  I.vhand = () => svg(440, 300, `
    <path d="M70 60 C 140 20 300 20 360 70 C 380 90 380 120 360 140 L 300 170 C 260 200 250 240 250 300 L 150 300 C 150 230 120 190 80 160 C 50 130 40 90 70 60 Z" fill="#efe4cf" stroke="#b8a888" stroke-width="2"/>
    <circle cx="330" cy="92" r="8" fill="#d62828"/>${txt(342, 90, t(L('SIAS', 'ASIS')), { bold: true, fill: '#d62828' })}
    <circle cx="200" cy="40" r="7" fill="#7b3fb5"/>${txt(160, 26, t(L('tubercolo della cresta iliaca', 'tubercle of iliac crest')), { size: 11, fill: '#7b3fb5', bold: true })}
    <ellipse cx="205" cy="230" rx="26" ry="20" fill="#e2d3b4" stroke="#b8a888"/>${txt(160, 268, t(L('gran trocantere (palmo)', 'greater trochanter (palm)')), { size: 11, bold: true })}
    <path d="M205 230 L326 96" stroke="#1d6fb8" stroke-width="12" stroke-linecap="round" opacity=".55"/>
    <path d="M205 230 L203 46" stroke="#1d6fb8" stroke-width="12" stroke-linecap="round" opacity=".55"/>
    ${txt(282, 160, t(L('indice', 'index')), { fill: '#1d6fb8', bold: true })}${txt(160, 130, t(L('medio', 'middle')), { fill: '#1d6fb8', bold: true })}
    <circle cx="242" cy="125" r="9" fill="none" stroke="#2e9e4b" stroke-width="3"/><circle cx="242" cy="125" r="2.5" fill="#2e9e4b"/>
    ${txt(254, 122, t(L('punto di iniezione', 'injection site')), { fill: '#2e9e4b', bold: true, size: 11 })}
    <path d="M110 200 C 100 230 90 260 88 300" stroke="#f4c430" stroke-width="6" fill="none"/>${txt(20, 290, t(L('n. sciatico (lontano)', 'sciatic n. (far away)')), { size: 11, fill: '#9a7500' })}`);

  /* spessori: ago corto e lungo con sottocute sottile e spesso */
  I.layers = () => {
    const col = (x, fat, lab) => `
      <rect x="${x}" y="40" width="120" height="6" fill="#f1c7a8"/><rect x="${x}" y="46" width="120" height="${fat}" fill="#f7e3a8"/>
      <rect x="${x}" y="${46 + fat}" width="120" height="${170 - fat}" fill="#d87b70"/>
      ${txt(x + 60, 22, lab, { anchor: 'middle', bold: true })}
      <line x1="${x + 40}" y1="34" x2="${x + 40}" y2="${40 + 68}" stroke="#7d8790" stroke-width="3"/>${txt(x + 36, 116, '25 mm', { anchor: 'end', size: 10 })}
      <line x1="${x + 80}" y1="34" x2="${x + 80}" y2="${40 + 103}" stroke="#4a5560" stroke-width="3"/>${txt(x + 84, 152, '38 mm', { size: 10 })}`;
    return svg(460, 230, col(10, 25, t(L('magro', 'lean'))) + col(170, 55, t(L('medio', 'average'))) + col(330, 100, t(L('obeso', 'obese'))) +
      txt(230, 225, t(L('L\'ago deve superare il giallo (sottocute) e finire nel rosso (muscolo)', 'The needle must cross the yellow (fat) and end in the red (muscle)')), { anchor: 'middle', size: 11 }));
  };

  /* misura NEX */
  I.nex = () => svg(380, 300, `
    <path d="M150 40 C 210 30 250 60 255 100 L 270 120 L 258 128 L 262 150 C 260 165 250 172 236 172 L 230 196 C 230 215 240 230 260 245 L 300 300 L 80 300 L 110 240 C 100 210 95 180 100 150 C 90 120 100 60 150 40 Z" fill="#f6e3d4" stroke="#c9a58a" stroke-width="2"/>
    <ellipse cx="160" cy="125" rx="10" ry="18" fill="#efcdb6" stroke="#c9a58a"/>
    <circle cx="268" cy="124" r="5" fill="#1d6fb8"/><circle cx="160" cy="141" r="5" fill="#1d6fb8"/><circle cx="235" cy="285" r="5" fill="#1d6fb8"/>
    <path d="M268 124 L160 141 L235 285" stroke="#1d6fb8" stroke-width="3" fill="none" stroke-dasharray="6 4"/>
    ${txt(276, 120, 'N', { bold: true, fill: '#1d6fb8', size: 15 })}${txt(128, 160, 'E', { bold: true, fill: '#1d6fb8', size: 15 })}${txt(244, 284, 'X', { bold: true, fill: '#1d6fb8', size: 15 })}
    ${txt(10, 20, t(L('N naso · E lobo dell\'orecchio · X xifoide', 'N nose · E earlobe · X xiphoid')), { size: 12, bold: true })}`);

  /* scala del pH dell'aspirato */
  I.ph = () => {
    let s = ''; const cols = ['#d7301f', '#e34a33', '#f16913', '#fd8d3c', '#fdae6b', '#c7e9c0', '#74c476', '#41ab5d', '#2b8cbe', '#0868ac'];
    cols.forEach((c, i) => { s += `<rect x="${20 + i * 40}" y="40" width="40" height="40" fill="${c}"/>${txt(40 + i * 40, 98, i + 1, { anchor: 'middle', size: 12 })}`; });
    s += `<rect x="20" y="34" width="${4.5 * 40 + 20}" height="52" fill="none" stroke="#2e9e4b" stroke-width="3"/>`;
    s += txt(20, 24, t(L('pH ≤ 5,5: stomaco → si può usare', 'pH ≤ 5.5: stomach → can be used')), { fill: '#1d6d36', bold: true });
    s += txt(20, 126, t(L('pH > 5,5 o nessun aspirato: NON usare; manovre, ripeti, radiografia', 'pH > 5.5 or no aspirate: do NOT use; manoeuvres, repeat, X-ray')), { fill: '#a12727', bold: true });
    return svg(440, 140, s);
  };

  /* provetta (ordine dei prelievi) */
  I.tube = (cap) => svg(34, 90, `<rect x="9" y="4" width="16" height="16" rx="3" fill="${cap}"/><rect x="10" y="18" width="14" height="66" rx="7" fill="#eef4f7" stroke="#9fb2bd"/><rect x="11" y="48" width="12" height="34" rx="6" fill="#a1262d" opacity=".75"/>`);

  VAP.illus = I;
})();

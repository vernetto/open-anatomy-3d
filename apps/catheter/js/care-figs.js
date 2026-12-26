/* Cura e rimozione – figure disegnate (SVG 900 × 560, stessa tavolozza di render.js).
   VCT.careFigs.draw('bladder', { level: .5, eye: 'crust' }) restituisce l'SVG. Ogni parte con data-p si può evidenziare (mark) o toccare negli esercizi.
   Schemi didattici, non in proporzione. */
window.VCT = window.VCT || {};
(function () {
  const C = { skin: '#f3d2bf', skinD: '#d9a98f', bone: '#efe8d8', boneL: '#b8ab8c', wall: '#fbe9a6', wallL: '#c9a63a', urine: '#f2cf3c', ure: '#f7b7b7', ureL: '#b8616a', ink: '#22313a', lab: '#0b4f6c', cath: '#e9dfc6', cathL: '#9b8d68', tube: '#cfe3ec', tubeL: '#6d93a5', gown: '#bcd7e4', gownL: '#7fa6b8', ok: '#2e9e4b', bad: '#d32f2f', warn: '#f0a500', grey: '#8a9aa5', balloon: '#a9d8ef', balloonL: '#3f8db0' };
  /* colori dell'urina */
  const U = { pale: '#f8eaa0', clear: '#f2cf3c', dark: '#b8791a', cloudy: '#d9cb93', pink: '#eba79a', red: '#b32b2b', purple: '#7a4b9a', none: '#eef3f6' };
  const L = s => { const a = String(s).split('|'); return (VCT.lang === 'en' ? a[1] || a[0] : a[0]).trim(); };
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const n = (v, d) => v == null || v === '' ? d : +v;
  /* testo con contorno bianco; più righe con «/» */
  const T = (x, y, s, o = {}) => { const r = L(s).split(' / '); return `<text x="${x}" y="${y}" font-size="${o.s || 17}" fill="${o.c || C.lab}" text-anchor="${o.a || 'start'}" font-weight="${o.b ? 700 : 500}" paint-order="stroke" stroke="${o.h === 0 ? 'none' : '#fff'}" stroke-width="${o.h === 0 ? 0 : 4}" stroke-linejoin="round">${r.map((q, i) => `<tspan x="${x}" dy="${i ? '1.2em' : 0}">${esc(q)}</tspan>`).join('')}</text>`; };
  const line = (x1, y1, x2, y2, c = '#0b4f6c88', w = 1.5) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"/>`;
  const lab = (x, y, s, px, py, o = {}) => line(o.a === 'end' ? x + 6 : o.a === 'middle' ? x : x - 6, o.a === 'middle' ? y + (py > y ? 8 : -18) : y - 5, px, py) + `<circle cx="${px}" cy="${py}" r="3" fill="${C.lab}"/>` + T(x, y, s, o);
  const P = (d, f = 'none', s = 'none', w = 2, x = '') => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
  const E = (x, y, rx, ry, f, s = 'none', w = 2) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  const B = (x, y, w, h, r, f, s = 'none', k = 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${k}"/>`;
  const g = (p, s) => `<g data-p="${p}">${s}</g>`;
  const pipe = (d, w = 12, c = C.tube, cl = C.tubeL, flow) => P(d, 'none', cl, w + 3) + P(d, 'none', c, w) + (flow ? P(d, 'none', flow, w - 6) : '');
  const arrow = (x1, y1, x2, y2, c = C.lab, w = 5) => { const a = Math.atan2(y2 - y1, x2 - x1), k = 8 + w * 1.6, q = (b) => `${(x2 - k * Math.cos(a + b)).toFixed(1)},${(y2 - k * Math.sin(a + b)).toFixed(1)}`; return P(`M${x1},${y1}L${(x2 - k * .6 * Math.cos(a)).toFixed(1)},${(y2 - k * .6 * Math.sin(a)).toFixed(1)}`, 'none', c, w) + `<polygon points="${x2},${y2} ${q(.45)} ${q(-.45)}" fill="${c}"/>`; };
  const tick = (x, y, r = 15) => E(x, y, r, r, C.ok) + P(`M${x - r * .45},${y}l${r * .32},${r * .36}l${r * .6},${-r * .7}`, 'none', '#fff', r * .24);
  const cross = (x, y, r = 15) => E(x, y, r, r, C.bad) + P(`M${x - r * .38},${y - r * .38}l${r * .76},${r * .76}m0,${-r * .76}l${-r * .76},${r * .76}`, 'none', '#fff', r * .24);
  const svg = (s, t) => `<svg viewBox="0 0 900 560" role="img" aria-label="${esc(L(t)).replace(/"/g, '&quot;')}" font-family="Segoe UI, Arial, sans-serif"><rect width="900" height="560" fill="#eef3f6"/>${s}</svg>`;
  const drop = (x, y, k, c) => P(`M${x},${y - 9 * k}C${x + 8 * k},${y + 2 * k} ${x + 6 * k},${y + 9 * k} ${x},${y + 9 * k}C${x - 6 * k},${y + 9 * k} ${x - 8 * k},${y + 2 * k} ${x},${y - 9 * k}Z`, c, '#0003', 1);
  /* mani con guanti: sagoma semplice */
  const hand = (x, y, k = 1, flip = 1, c = '#9fc9e8') => `<g transform="translate(${x},${y}) scale(${k * flip},${k})">${P('M0,0C18,-16 46,-20 62,-12C74,-6 76,4 66,6L40,8L72,14C82,17 80,27 70,27L40,24L66,33C74,37 70,46 61,44L36,37L52,46C57,51 52,57 45,55L18,46C8,42 0,36 -6,34L-52,46L-60,8Z', c, '#4f86ac', 2)}</g>`;
  const syr = (x, y, rot, v, c = C.balloon) => { const q = Math.max(0, Math.min(1, v)) * 100; return `<g transform="translate(${x},${y}) rotate(${rot})">${B(0, -6, 20, 12, 2, '#dfe8ed', '#6d7f8a')}${B(20, -19, 126, 38, 5, '#ffffffcc', '#6d7f8a')}${q ? B(22, -17, q, 34, 2, c) : ''}${B(22 + q, -17, 9, 34, 2, '#46545d')}${B(31 + q, -5, 124, 10, 2, '#b7c4cc', '#6d7f8a', 1)}${B(155 + q, -18, 8, 36, 3, '#b7c4cc', '#6d7f8a')}${[25, 50, 75, 100].map(m => line(22 + m, -19, 22 + m, -9, '#6d7f8a', 1.5)).join('')}</g>`; };

  const hit = (x, y) => `<circle cx="${x}" cy="${y}" r="40" fill="#fff0"/>`;   // zona larga da toccare negli esercizi
  /* sacca di raccolta */
  const bagBody = (x, y, w, h, lv, col, o = {}) => { const H = h - 26, q = H * lv; return P(`M${x + 12},${y}h${w - 24}q12,0 12,12v${h - 40}q0,14 -14,18l${-w / 2 + 22},10h-16l${-w / 2 + 22},-10q-14,-4 -14,-18v${-(h - 40)}q0,-12 12,-12z`, '#f8fbfd', C.tubeL, 2.5) + (lv ? P(`M${x + 4},${y + h - 22 - q}h${w - 8}v${q - 8}q0,10 -12,14l${-w / 2 + 24},9h-16l${-w / 2 + 24},-9q-12,-4 -12,-14z`, U[col] || col, 'none', 0, 'opacity=".9"') : '') + [1, 2, 3, 4].map(i => line(x + 8, y + h - 22 - H * i / 5, x + 8 + w * .16, y + h - 22 - H * i / 5, C.tubeL, 2)).join('') + (o.sed ? [...Array(16)].map((_, i) => E(x + 24 + (i * 37) % (w - 48), y + h - 30 - (i * 13) % 26, 3, 2, '#fff', '#a59a72', 1)).join('') : '') + (o.clot ? [...Array(7)].map((_, i) => E(x + 28 + (i * 43) % (w - 56), y + h - 34 - (i * 17) % 34, 8, 5, '#6b1010')).join('') : ''); };

  const bagS = (x, y, k, lv, col) => `<g transform="translate(${x},${y}) scale(${k})">${bagBody(0, 0, 92, 110, lv, col)}</g>`;
  const face = (x, y, k = 1) => P(`M${x - 34 * k},${y - 2 * k}q-2,${-40 * k} ${34 * k},${-40 * k}q${36 * k},0 ${34 * k},${34 * k}q${-30 * k},${-14 * k} ${-52 * k},${-12 * k}q${-8 * k},${16 * k} ${-16 * k},${18 * k}Z`, '#8d7b6b', '#6b5c4f', 1.5) + E(x + 14 * k, y, 2.6 * k, 3 * k, C.ink) + P(`M${x + 12 * k},${y + 17 * k}q${8 * k},${5 * k} ${14 * k},0`, 'none', C.ureL, 2);

  /* ------------------------------------------------------------------ la persona a letto e tutto il circuito */
  function bed(o) {
    const bag = o.bag || 'ok', by = bag === 'high' ? 78 : bag === 'floor' ? 392 : 342, bx = bag === 'high' ? 560 : 556, lv = n(o.level, .35), fx = n(o.fix, 1), col = o.col || 'clear', flow = n(o.flow, 1) ? U[col] : null;
    const start = 'M418,214C440,196 462,190 486,196';
    const tail = bag === 'high' ? 'C520,205 548,190 560,120C566,78 590,62 602,78' : o.loop == 1 ? 'C540,216 540,300 520,400C512,452 566,456 566,400C566,340 580,318 602,342' : o.kink == 1 ? 'C526,206 548,234 552,262L524,280L560,292C590,300 600,316 602,342' : 'C526,206 552,240 566,280C578,310 600,312 602,342';
    let s = B(0, 500, 900, 60, 0, '#dbe5ea') + line(0, 500, 900, 500, '#a9bcc6', 2);
    s += B(70, 292, 660, 16, 4, '#9db0bb', '#6f8592') + B(96, 308, 12, 180, 3, '#9db0bb') + B(690, 308, 12, 180, 3, '#9db0bb') + E(102, 492, 11, 9, '#5d717d') + E(696, 492, 11, 9, '#5d717d') + B(56, 170, 14, 150, 5, '#9db0bb', '#6f8592') + B(730, 210, 14, 110, 5, '#9db0bb', '#6f8592');
    s += B(74, 250, 652, 44, 12, '#fff', '#b6c6cf') + P('M88,250q-6,-44 40,-46h66q30,4 26,46z', '#fff', '#b6c6cf');
    /* persona */
    s += P('M410,190C470,172 520,160 560,176C610,196 650,222 692,222q12,4 10,-24q16,-4 18,22v22q-2,8 -14,8H400z', C.skin, C.skinD) + P('M196,214C230,172 330,166 420,184C440,190 446,214 440,250H190z', C.gown, C.gownL) + E(162, 206, 31, 27, C.skin, C.skinD) + P('M134,196q4,-26 34,-22q20,2 24,14q-26,-6 -40,4q-2,20 -8,22q-10,-4 -10,-18z', '#c9c4bd', '#a49e95', 1.5) + E(176, 204, 2.5, 2.5, C.ink) + P('M178,218q6,2 10,-1', 'none', C.ureL, 2);
    s += o.delir == 1 ? P('M250,196C300,190 360,196 428,202', 'none', C.skinD, 24) + P('M250,196C300,190 360,196 428,202', 'none', C.skin, 20) + T(196, 150, '?|?', { s: 34, b: 1, c: C.warn }) + T(222, 128, '?|?', { s: 24, b: 1, c: C.warn }) : P('M236,206C280,224 320,232 366,226', 'none', C.skinD, 24) + P('M236,206C280,224 320,232 366,226', 'none', C.skin, 20);
    s += g('bladder', E(396, 212, 25, 18, C.wall, C.wallL) + E(396, 212 + 16 * (1 - n(o.full, .3)), 22, 16 * n(o.full, .3) + 1, C.urine));
    const T1 = start + tail + (bag === 'floor' ? 'V396' : '');
    if (o.open == 1) s += g('open', pipe(start + 'C510,203 524,214 534,230', 11, C.cath, C.cathL, flow) + pipe('M560,272C574,308 600,312 602,342' + (bag === 'floor' ? 'V396' : ''), 11, C.tube, C.tubeL, flow) + drop(540, 250, .9, U[col]) + drop(548, 278, .7, U[col]) + hit(540, 260));
    else s += g(o.kink == 1 ? 'kink' : o.loop == 1 ? 'loop' : 'tube', pipe(T1, 11, C.tube, C.tubeL, flow) + (o.kink == 1 ? hit(530, 278) : o.loop == 1 ? hit(526, 326) : '')) + pipe(start, 11, C.cath, C.cathL, flow);
    s += fx ? g('fix', B(468, 180, 36, 26, 6, '#fff', C.lab, 2.5) + P('M476,193h20', 'none', C.lab, 3)) : `<g data-p="nofix">${E(486, 194, 26, 20, '#fff0', C.bad, bag && o.show ? 2 : 0)}</g>`;
    s += g('bag', bagBody(bx, by, 92, 110, lv, col, o));
    if (bag === 'ok') s += P('M572,308v26M632,308v26', 'none', '#6f8592', 4);
    if (bag === 'high') s += P('M602,78v-32h70v240', 'none', '#6f8592', 5);
    if (n(o.lab, 1)) {
      s += lab(396, 110, 'vescica|bladder', 396, 200, { a: 'middle' }) + lab(486, 142, fx ? 'fissaggio|securing device' : 'nessun fissaggio|nothing secures it', 486, fx ? 180 : 190, { a: 'middle', c: fx ? C.lab : C.bad });
      s += bag === 'ok' ? (o.glass == 1 ? '' : lab(722, 392, 'sacca sotto / la vescica|bag below / the bladder', 648, 392) + lab(722, 470, 'mai sul / pavimento|never on / the floor', 640, 452)) : bag === 'high' ? lab(690, 120, 'sacca sopra la vescica:/l\'urina può tornare indietro|bag above the bladder:/urine can flow back'.replace(/\//g, ' / '), 652, 130, { c: C.bad }) : lab(722, 440, 'sacca sul / pavimento|bag on / the floor', 650, 450, { c: C.bad });
      if (o.kink == 1) s += lab(400, 350, 'tubo piegato|kinked tube', 526, 280, { a: 'end', c: C.bad }); if (o.loop == 1) s += lab(440, 440, 'ansa pendente|hanging loop', 516, 430, { a: 'end', c: C.bad });
      if (o.open == 1) s += lab(440, 380, 'circuito aperto|open circuit', 542, 262, { a: 'end', c: C.bad });
    }
    if (o.line == 1) s += `<line x1="80" y1="212" x2="860" y2="212" stroke="${C.ok}" stroke-width="2" stroke-dasharray="8 7"/>` + T(862, 204, 'livello della vescica|bladder level', { a: 'end', c: C.ok, s: 15 }) + arrow(842, 226, 842, 330, C.ok, 4);
    if (o.glass == 1) s += B(790, 380, 90, 10, 3, '#b99a76') + B(828, 390, 12, 110, 2, '#b99a76') + P('M812,330h34l-5,50h-24z', '#e3f3fb', '#5fa3c4') + P('M815,348h28l-3,30h-22z', '#9fd3ee');
    return svg(s, 'La persona a letto, il catetere, il tubo e la sacca|The person in bed, catheter, tubing and bag');
  }

  /* ------------------------------------------------------------------ vescica in sezione frontale */
  function bladder(o) {
    const lv = n(o.level, .15), bl = o.ball === 'cuff' ? .12 : n(o.ball, 1), dy = n(o.pos, 0), col = o.col || 'clear', cx = 430, sp = o.spasm == 1, gone = dy >= 400;
    const out = sp ? 'M430,92C534,84 596,140 588,206C582,270 516,322 456,352L404,352C344,322 278,270 272,206C264,140 326,84 430,92Z' : 'M430,60C566,52 642,128 632,214C622,292 530,340 456,372L404,372C330,340 238,292 228,214C218,128 294,52 430,60Z';
    const inn = sp ? 'M430,126C504,120 552,158 548,206C544,256 498,296 446,330L414,330C362,296 316,256 312,206C308,158 356,120 430,126Z' : 'M430,82C552,76 616,140 608,212C600,280 520,322 446,350L414,350C340,322 260,280 252,212C244,140 308,76 430,82Z';
    const top = sp ? 330 - 200 * lv : 350 - 266 * lv, id = 'b' + Math.random().toString(36).slice(2, 7);
    let s = `<defs><clipPath id="${id}"><path d="${inn}"/></clipPath></defs>`;
    s += P(out, o.inf == 1 ? '#f0a392' : C.wall, o.inf == 1 ? C.bad : C.wallL, 3) + g('urine', P(inn, '#fffaf0', C.wallL, 1.5) + `<rect x="200" y="${top}" width="460" height="${360 - top}" fill="${U[col]}" clip-path="url(#${id})"/>` + (lv > .02 ? P(`M${sp ? 320 : 262},${top}H${sp ? 540 : 598}`, 'none', '#fff8', 2, `clip-path="url(#${id})"`) : ''));
    /* uretra */
    s += P('M398,352L398,560H462L462,352Z', C.ure, C.ureL, 2) + P(`M${cx - (gone ? 3 : 13)},350V560H${cx + (gone ? 3 : 13)}V350Z`, '#fbe3e3', C.ureL, 1);
    if (o.leak == 1) s += g('leak', P('M413,350V556M447,350V556', 'none', U[col], 6) + drop(400, 540, 1, U[col]) + drop(462, 520, 1, U[col]));
    /* catetere */
    const tip = 196 + dy, by = 304 + dy; let c = '';
    if (!gone) {
      c += P(`M${cx - 11},560V${tip + 12}q0,-14 11,-14q11,0 11,14V560Z`, C.cath, C.cathL, 2) + P(`M${cx - 4},560V${tip + 26}q0,-6 4,-6q4,0 4,6V560Z`, n(o.flow, 1) ? U[col] : '#fff', '#9b8d6866', 1);
      if (bl > .02) { const free = by < 350; c += g('balloon', free ? E(cx, Math.min(by, 330), 13 + 37 * bl, 11 + 25 * bl, C.balloon + 'dd', C.balloonL, 2.5) : E(cx, by, 13 + 14 * bl, 22 + 10 * bl, C.balloon + 'dd', C.bad, 3)); if (free) c += P(`M${cx - 11},${by - 40}V${by + 40}M${cx + 11},${by - 40}V${by + 40}`, 'none', C.cathL, 1.5); }
      if (o.ball === 'cuff') c += P(`M${cx - 22},${by - 16}q8,-8 8,4v22q0,10 -8,4M${cx + 22},${by - 16}q-8,-8 -8,4v22q0,10 8,4`, '#d8c89d', C.bad, 2.5);
      const ey = [[cx - 11, tip + 24], [cx + 11, tip + 40]].map(([x, y]) => E(x, y, 5, 8, '#5a5236')).join('');
      c += g('eye', ey + (o.eye === 'crust' ? [...Array(15)].map((_, i) => `<rect x="${cx - 20 + (i * 17) % 38}" y="${tip - 4 + (i * 11) % 62}" width="9" height="9" rx="1.5" transform="rotate(${i * 31} ${cx - 16 + (i * 17) % 38} ${tip + (i * 11) % 62})" fill="#fff" stroke="#8c8053" stroke-width="1.5"/>`).join('') : '') + (o.eye === 'clot' ? E(cx - 14, tip + 26, 15, 11, '#7d1414') + E(cx + 15, tip + 42, 15, 11, '#7d1414') + E(cx + 2, tip + 34, 9, 14, '#8f1d1d') : ''));
      s += g('catheter', c);
    }
    if (o.bact == 1) s += g('bact', [...Array(22)].map((_, i) => { const x = 280 + (i * 71) % 300, y = 336 - (i * 37) % Math.max(20, 250 * lv); return `<rect x="${x}" y="${Math.max(top + 8, y)}" width="14" height="6" rx="3" fill="#3f7d4d" transform="rotate(${i * 47} ${x + 7} ${y})"/>`; }).join('')).replace('data-p="bact"', `data-p="bact" clip-path="url(#${id})"`);
    if (o.film == 1 && !gone) s += P(`M${cx - 15},556V${tip + 10}M${cx + 15},556V${tip + 10}`, 'none', '#4f8a4a', 5, 'stroke-dasharray="2 7"');
    if (sp) s += arrow(226, 130, 300, 162, C.bad) + arrow(634, 130, 560, 162, C.bad) + arrow(430, 40, 430, 86, C.bad);
    if (o.pull == 1) s += arrow(500, 420, 500, 528, C.lab, 7);
    if (o.stop == 1) s += cross(500, 440, 24);
    if (o.irr == 1) s += arrow(700, 60, 560, 130, '#3f8db0', 7) + T(708, 52, 'lavaggio chiuso: / lo prescrive il medico|closed irrigation: / prescribed by a doctor', { s: 15 });
    if (n(o.lab, 1)) {
      s += lab(690, 210, 'parete della vescica|bladder wall', sp ? 570 : 622, 210);
      if (lv > .1) s += lab(170, sp ? 280 : 262, 'urina|urine', sp ? 370 : 330, Math.max(top + 14, 262), { a: 'end' });
      if (!gone) { if (tip < 350) s += lab(690, 150, 'fori di drenaggio|drainage eyes', cx + 14, tip + 38); if (bl > .02 || o.ball === 'cuff') s += lab(690, 300, o.ball === 'cuff' ? 'piega del palloncino|balloon cuff' : 'palloncino con acqua|balloon with water', cx + (by < 350 ? 12 + 36 * bl : 20), Math.min(by, 480)); s += lab(210, 510, 'catetere|catheter', cx - 8, 512, { a: 'end' }); }
      s += lab(690, 460, 'uretra|urethra', 460, 460);
      if (o.eye === 'crust') s += T(690, 120, 'incrostazioni|encrustation', { c: C.bad, b: 1 }); if (o.eye === 'clot') s += T(690, 120, 'coaguli|clots', { c: C.bad, b: 1 }); if (sp) s += T(40, 120, 'la vescica / si stringe|the bladder / squeezes', { c: C.bad, b: 1 }); if (o.leak == 1) s += lab(210, 440, 'urina che esce attorno|urine leaking around', 412, 440, { a: 'end', c: C.bad });
      if (o.bact == 1 && o.inf != 1) s += T(40, 90, 'batteri, parete calma: / nessun sintomo|bacteria, calm wall: / no symptoms', { c: C.ok, b: 1 }); if (o.inf == 1) s += T(40, 90, 'parete infiammata: / febbre, dolore|inflamed wall: / fever, pain', { c: C.bad, b: 1 });
      if (o.film == 1) s += lab(210, 400, 'biofilm sul catetere|biofilm on the catheter', cx - 15, 420, { a: 'end' });
    }
    return svg(s, 'Vescica in sezione con il catetere|Section of the bladder with the catheter');
  }

  /* ------------------------------------------------------------------ meato: donna e uomo */
  function meatus(o) {
    const w = o.sex !== 'm', red = o.red == 1; let s = '';
    if (w) {
      s += E(330, 280, 270, 250, '#f6dccd', C.skinD, 1) + E(330, 250, 105, 160, C.skin, C.skinD, 2.5) + E(330, 250, 62, 128, '#e8a0a0', '#b86b6b') + E(330, 255, 40, 108, '#f6c6c6', '#c98585', 1.5) + E(330, 290, 24, 34, '#b45a63', '#8a3b44') + E(330, 165, 8, 10, '#d98282', '#a24f57', 1.5) + E(330, 430, 14, 12, '#b07a6a', '#7d4a3d');
      s += red ? E(330, 226, 26, 22, '#d32f2f88', C.bad, 2) : ''; s += g('meatus', E(330, 228, 9, 10, '#a0454f')) + g('catheter', pipe('M330,228C340,200 400,150 470,120C520,98 560,104 590,120', 13, C.cath, C.cathL));
      if (n(o.wipe, 0)) s += arrow(262, 150, 262, 330, C.ok, 7) + arrow(398, 210, 398, 340, C.ok, 7) + T(120, 82, 'dall\'alto in basso, / verso l\'ano|from front to back, / towards the anus', { c: C.ok, b: 1 });
      s += lab(690, 236, 'meato uretrale|urethral meatus', 340, 229) + lab(690, 296, 'vagina|vagina', 352, 292) + lab(690, 432, 'ano|anus', 346, 430);
    } else {
      s += P('M250,560V300C250,280 262,268 280,266H380C398,268 410,280 410,300V560Z', C.skin, C.skinD, 2.5) + (o.fore === 'on' ? '' : P('M244,300q86,40 172,0q8,-26 -10,-34q-76,26 -152,0q-18,8 -10,34z', '#e9bda6', C.skinD, 2.5)) + P('M262,272C248,240 262,150 330,144C398,150 412,240 398,272C360,290 300,290 262,272Z', '#e3a29c', '#b86b6b', 2.5);
      if (o.fore === 'on') s += P('M250,330C246,220 268,176 296,168C310,186 350,186 364,168C392,176 414,220 410,330', C.skin, C.skinD, 2.5);
      if (red) s += E(330, 168, 24, 28, '#d32f2f88', C.bad, 2) + P('M330,150V206', 'none', '#7d1414', 5); s += g('meatus', E(330, 158, 6, 12, '#a0454f')) + g('catheter', pipe('M330,160C330,110 350,80 400,74C470,66 540,90 590,130', 13, C.cath, C.cathL));
      if (n(o.wipe, 0)) s += P('M356,150A34,30 0 1 1 304,150', 'none', C.ok, 6) + P('M384,140A66,56 0 1 0 276,140', 'none', C.ok, 0) + arrow(300, 158, 296, 146, C.ok, 5) + arrow(230, 180, 214, 260, C.ok, 7) + arrow(430, 180, 446, 260, C.ok, 7) + T(100, 120, 'dal meato / verso l\'esterno|from the meatus / outwards', { c: C.ok, b: 1 });
      s += lab(690, 180, 'meato uretrale|urethral meatus', 338, 162) + lab(690, 230, 'glande|glans', 392, 222) + lab(690, 300, o.fore === 'on' ? 'prepuzio di nuovo / al suo posto|foreskin back / in place' : 'prepuzio retratto|foreskin drawn back', 408, 292);
    }
    if (red) s += T(690, 120, 'pelle rossa o lesa: / segnala|red or broken skin: / report it', { c: C.bad, b: 1 }); if (o.crust == 1) s += [...Array(9)].map((_, i) => E((w ? 338 : 332) + (i * 9) % 30, (w ? 214 : 126) - (i * 5) % 26, 4, 3, '#e6d9a8', '#9b8d68', 1)).join('') + T(690, 340, 'crosticine sul catetere|crusts on the catheter', { c: C.warn });
    return svg(s, w ? 'Meato uretrale nella donna con il catetere|Female urethral meatus with the catheter' : 'Meato uretrale nell\'uomo con il catetere|Male urethral meatus with the catheter');
  }

  /* ------------------------------------------------------------------ fissaggio: morbido e tirato */
  function fix(o) {
    const one = (x, ok) => `<g transform="translate(${x},0)">` + B(20, 70, 400, 440, 16, '#fff', ok ? C.ok : C.bad, 3) + P('M60,120H380C372,170 330,190 312,200L300,480H232L222,262L212,480H140L128,200C110,190 68,170 60,120Z', C.skin, C.skinD, 2.5) + P('M60,120H380C374,150 350,168 322,180L222,250L118,180C90,168 66,150 60,120Z', '#d9e6ec', '#9bb3bf', 2) + (ok ? pipe('M222,236C232,262 262,238 284,262C300,282 286,320 270,340C258,370 262,420 262,480', 11, C.cath, C.cathL) + B(262, 278, 46, 28, 6, '#fff', C.lab, 3) + P('M272,292h26', 'none', C.lab, 3) : pipe('M222,236L262,480', 11, C.cath, C.cathL) + arrow(284, 300, 306, 430, C.bad, 6) + E(222, 238, 20, 14, '#d32f2f66', C.bad, 2)) + (ok ? tick(382, 108) : cross(382, 108)) + T(222, 104, ok ? 'Fissato, con una curva morbida|Secured, with a soft curve' : 'Libero: tira sul meato|Loose: it pulls on the meatus', { a: 'middle', b: 1, c: ok ? C.ok : C.bad, s: 16 }) + '</g>';
    const k = o.only; return svg((k ? one(230, k === 'ok') : g('ok', one(5, true)) + g('bad', one(455, false))) + T(450, 540, o.sex === 'm' ? 'Uomo: coscia o basso addome. Donna: interno coscia.|Men: thigh or lower abdomen. Women: inner thigh.' : 'Cambia coscia quando rifai il fissaggio, se la pelle è rossa|Switch thigh when you redo the fixing, if the skin is red', { a: 'middle', s: 16 }), 'Catetere fissato alla coscia|Catheter secured to the thigh');
  }

  /* ------------------------------------------------------------------ sacca: livello, rubinetto, contenitore */
  function bag(o) {
    const lv = n(o.level, .4), col = o.col || 'clear', tap = o.tap == 1, tch = o.touch == 1; let s = B(0, 520, 900, 40, 0, '#dbe5ea') + pipe('M430,0V46', 16, C.tube, C.tubeL, U[col]) + g('bag', bagBody(290, 44, 280, 330, lv, col, o));
    const ml = Math.round(lv * 200) * 10; s += [1, 2, 3, 4].map(i => T(352, 44 + 330 - 16 - 304 * i / 5, String(i * 400), { s: 14, h: 0, c: '#4d6b79' })).join('') + lab(640, 80, 'tubo dal catetere|tube from the catheter', 442, 26);
    s += g('tap', B(416, 368, 28, 24 + (tch ? 24 : 0), 4, '#dfe8ed', '#6d7f8a') + B(tap ? 426 : 404, tap ? 366 : 374, tap ? 10 : 52, tap ? 34 : 10, 4, tap ? C.ok : C.lab, '#123', 1));
    if (n(o.jug, 0)) s += g('jug', P('M370,430h120l-10,90h-100z', '#ffffffcc', '#6d7f8a', 2.5) + (tap ? P('M379,476h102l-6,42h-90z', U[col]) + P('M430,392V500', 'none', U[col], 9) : '')) + lab(640, 480, tch ? 'il rubinetto tocca il bordo|the tap touches the rim' : 'contenitore pulito, / uno per persona|clean container, / one per person', 486, 474, { c: tch ? C.bad : C.lab });
    if (o.gap == 1) s += `<path d="M508,396v30" stroke="${C.ok}" stroke-width="3"/>` + arrow(508, 410, 508, 394, C.ok, 3) + arrow(508, 410, 508, 428, C.ok, 3) + T(520, 416, 'non si toccano|they do not touch', { c: C.ok, s: 15 });
    if (o.hands == 1) s += hand(300, 388, 1.1) + hand(570, 356, .001);
    s += lab(640, 384, 'rubinetto di scarico|drainage tap', 446, 380);
    if (n(o.read, 1)) s += B(50, 120, 190, 86, 10, '#fff', C.lab, 2) + T(145, 154, 'nella sacca|in the bag', { a: 'middle', s: 15 }) + T(145, 190, `${ml} ml|${ml} mL`, { a: 'middle', s: 28, b: 1 });
    if (o.two == 1) s += `<line x1="284" y1="${358 - 304 * 2 / 3}" x2="576" y2="${358 - 304 * 2 / 3}" stroke="${C.warn}" stroke-width="3" stroke-dasharray="8 6"/>` + T(590, 358 - 304 * 2 / 3 + 5, 'due terzi: è ora di svuotare|two thirds: time to empty', { c: '#9a6800', b: 1 });
    return svg(s, 'Sacca di raccolta con rubinetto|Collection bag with its tap');
  }

  /* ------------------------------------------------------------------ prelievo dal punto apposito */
  function port(o) {
    const k = n(o.s, 3), col = 'clear'; let s = pipe('M40,210C160,210 260,214 340,240L640,330C700,350 740,400 740,470', 26, C.tube, C.tubeL, U[col]) + pipe('M40,210C110,210 170,210 236,214', 26, C.cath, C.cathL, U[col]) + B(226, 196, 40, 38, 6, '#e6c84c', '#9a842a');
    s += g('port', `<g transform="translate(430,267) rotate(16)">${B(-26, -36, 52, 26, 5, '#dff0f7', '#3f8db0', 3)}${B(-14, -48, 28, 14, 4, '#2f7fa5')}</g>`);
    if (k >= 1 && k < 5) s += g('clamp', `<g transform="translate(590,316) rotate(16)">${B(-10, -34, 20, 68, 4, C.lab)}${B(-24, -42, 48, 12, 4, C.lab)}</g>`) + lab(600, 420, 'morsetto sotto il punto di prelievo|clamp below the sampling port', 596, 352, { a: 'middle' });
    if (k === 2) s += B(410, 176, 74, 40, 8, '#fff', '#9bb3bf', 2.5) + arrow(500, 196, 540, 196, C.ok, 4) + arrow(398, 196, 366, 196, C.ok, 4) + T(560, 160, 'disinfetta e lascia asciugare|disinfect and let it dry', { a: 'middle', b: 1, c: C.ok });
    if (k === 3) s += syr(446, 212, -74, .7, U.clear) + T(560, 110, 'siringa sterile: / aspira l\'urina fresca|sterile syringe: / draw fresh urine', { b: 1 });
    if (k >= 4) s += B(640, 90, 90, 120, 8, '#ffffffdd', '#6d7f8a', 2.5) + B(644, 146, 82, 60, 5, U.clear) + B(634, 76, 102, 20, 5, '#d32f2f') + T(685, 238, 'contenitore sterile, / etichetta, laboratorio|sterile container, / label, laboratory', { a: 'middle' }) + (k === 5 ? T(560, 470, 'togli il morsetto|remove the clamp', { b: 1, c: C.ok, a: 'middle' }) : '');
    if (k === 0) s += '';
    s += lab(120, 120, 'catetere|catheter', 130, 204, { a: 'middle' }) + lab(250, 330, 'raccordo: non si apre|joint: never opened', 246, 236, { a: 'middle' }) + lab(330, 110, 'punto di prelievo|sampling port', 420, 228, { a: 'middle' }) + T(740, 510, 'verso la sacca|to the bag', { a: 'middle' });
    if (o.no == 1) s += cross(780, 440, 24) + T(600, 545, 'mai dalla sacca|never from the bag', { c: C.bad, b: 1 });
    return svg(s, 'Prelievo di urina dal punto apposito del circuito chiuso|Urine sample from the port of the closed system');
  }

  /* ------------------------------------------------------------------ siringa, valvola e palloncino */
  function balloon(o) {
    const v = n(o.v, 0), b = o.ball === 'cuff' ? .15 : 1 - v / 10; let s = B(560, 40, 310, 300, 14, '#fff', '#b9c8d2') + T(715, 66, 'dentro la vescica|inside the bladder', { a: 'middle', s: 15 }) + P('M715,90C800,88 838,130 832,180C826,232 768,262 730,280H700C662,262 604,232 598,180C592,130 630,88 715,90Z', C.wall, C.wallL, 2.5) + P('M706,340V146q0,-10 9,-10q9,0 9,10V340Z', C.cath, C.cathL) + (b > .02 ? E(715, 222, 10 + 42 * b, 8 + 28 * b, C.balloon + 'dd', C.balloonL, 2.5) : '') + (o.ball === 'cuff' ? P('M698,214q-8,14 0,26M732,214q8,14 0,26', 'none', C.bad, 5) : '');
    s += pipe('M40,300H250', 26, C.cath, C.cathL, U.clear) + pipe('M238,300C290,300 320,320 420,372', 24, C.cath, C.cathL, U.clear) + pipe('M238,300C280,300 300,280 340,250', 18, C.cath, C.cathL) + `<g data-p="valve" transform="translate(340,250) rotate(-38)">${B(-8, -14, 46, 28, 5, '#e08a2e', '#8a4d10')}${B(38, -8, 10, 16, 2, '#fff', '#6d7f8a')}</g>`;
    if (o.syr == null || +o.syr) s += g('syringe', syr(374, 220, -38, v / 10));
    s += lab(150, 392, 'canale dell\'urina|urine channel', 330, 322, { a: 'middle' }) + lab(150, 180, 'valvola del palloncino|balloon valve', 336, 240, { a: 'middle' }) + T(390, 420, 'verso la sacca|to the bag', { a: 'middle', s: 15 });
    s += B(560, 370, 310, 84, 12, '#fff', C.lab, 2) + T(715, 402, 'acqua nella siringa|water in the syringe', { a: 'middle', s: 15 }) + T(715, 438, `${v} / 10 ml|${v} / 10 mL`.replace(/ \/ /g, ' ⁄ '), { a: 'middle', s: 26, b: 1, c: v >= 10 ? C.ok : C.lab });
    if (o.cut == 1) s += `<g transform="translate(300,300)">${P('M-60,150L30,-30M10,150L-46,-30', 'none', '#6d7f8a', 9)}${E(-68, 166, 20, 20, 'none', '#6d7f8a', 8)}${E(18, 166, 20, 20, 'none', '#6d7f8a', 8)}</g>` + cross(300, 372, 34) + T(300, 535, 'mai tagliare il catetere|never cut the catheter', { a: 'middle', c: C.bad, b: 1, s: 20 });
    if (o.pull == 1) s += cross(470, 90, 26) + T(300, 60, 'non tirare lo stantuffo con forza|do not pull hard on the plunger', { a: 'middle', c: C.bad, b: 1 });
    if (o.self == 1) s += T(270, 60, 'lo stantuffo sale da solo|the plunger rises by itself', { a: 'middle', c: C.ok, b: 1, s: 19 });
    return svg(s, 'La valvola, la siringa e il palloncino|The valve, the syringe and the balloon');
  }

  /* ------------------------------------------------------------------ colori dell'urina */
  const JARS = [['clear', 'gialla, limpida|yellow, clear'], ['dark', 'scura|dark'], ['cloudy', 'torbida|cloudy'], ['pink', 'rosata|pink'], ['red', 'rossa|red'], ['red', 'con coaguli|with clots', 1], ['purple', 'sacca viola|purple bag'], ['cloudy', 'con sedimento|with sediment', 0, 1]];
  function urine(o) {
    const sel = o.sel == null || o.sel === '' ? -1 : +o.sel, one = n(o.one, 0); if (one) { const j = JARS[sel]; return svg(P('M300,80h300l-24,400h-252z', '#ffffffcc', '#6d7f8a', 4) + P('M310,200h280l-17,274h-246z', U[j[0]]) + (j[2] ? [...Array(10)].map((_, i) => E(350 + (i * 47) % 200, 440 - (i * 23) % 70, 17, 11, '#6b1010')).join('') : '') + (j[3] ? [...Array(40)].map((_, i) => E(340 + (i * 41) % 220, 466 - (i * 7) % 40, 5, 3, '#fff', '#a59a72', 1)).join('') : ''), 'Campione di urina|Urine sample'); }
    return svg(JARS.map((j, i) => { const x = 40 + (i % 4) * 212, y = 40 + (i > 3 ? 262 : 0), on = i === sel; return `<g data-p="j${i}" opacity="${sel < 0 || on ? 1 : .4}">${B(x, y, 190, 236, 12, '#fff', on ? C.lab : '#cfdbe3', on ? 4 : 2)}${P(`M${x + 45},${y + 22}h100l-8,150h-84z`, '#fff', '#6d7f8a', 2.5)}${P(`M${x + 48},${y + 62}h94l-6,107h-82z`, U[j[0]])}${j[2] ? [0, 1, 2, 3, 4].map(k => E(x + 66 + k * 14, y + 156 - (k % 2) * 14, 9, 6, '#6b1010')).join('') : ''}${j[3] ? [...Array(18)].map((_, k) => E(x + 60 + (k * 17) % 72, y + 164 - (k * 5) % 16, 3, 2, '#fff', '#a59a72', 1)).join('') : ''}${T(x + 95, y + 212, j[1], { a: 'middle', b: on, c: C.ink })}</g>`; }).join(''), 'Otto aspetti dell\'urina|Eight looks of urine');
  }

  /* ------------------------------------------------------------------ diuresi ora per ora */
  function hours(o) {
    const kg = n(o.kg, 70), v = String(o.v || '55,48,30,22,18').split(',').map(Number), th = kg * .5, mx = Math.max(80, ...v) * 1.15, X = i => 130 + i * 130, Y = q => 440 - q / mx * 330; let s = line(100, 440, 830, 440, '#6d7f8a', 2) + line(100, 90, 100, 440, '#6d7f8a', 2);
    const V = v.map((q, i) => B(X(i), Y(q), 84, 440 - Y(q), 6, q < th ? '#e58a3a' : U.clear, q < th ? '#a4541a' : C.wallL)).join(''), V2 = v.map((q, i) => T(X(i) + 42, Y(q) - 10, `${q} ml|${q} mL`, { a: 'middle', b: 1, c: C.ink }) + T(X(i) + 42, 466, `${i + 1}ª ora|hour ${i + 1}`, { a: 'middle', s: 15 })).join('');
    s += V + `<line x1="100" y1="${Y(th)}" x2="840" y2="${Y(th)}" stroke="${C.bad}" stroke-width="3" stroke-dasharray="9 7"/>` + T(842, Y(th) - 10, `${th} ml/h = 0,5 × ${kg} kg|${th} mL/h = 0.5 × ${kg} kg`, { a: 'end', c: C.bad, b: 1 }) + V2 + T(450, 520, 'Sotto la linea due ore di fila: guarda prima il tubo, poi la persona, poi chiama|Below the line two hours in a row: look at the tube, then the person, then call', { a: 'middle', s: 16 });
    return svg(s + T(100, 60, 'Urina raccolta ogni ora|Urine collected each hour', { s: 20, b: 1 }), 'Diuresi oraria|Hourly urine output');
  }

  /* ------------------------------------------------------------------ bladder scan */
  function scan(o) {
    const ml = n(o.ml, 120), f = Math.min(1, ml / 700), hot = ml >= 300; let s = B(40, 380, 560, 46, 12, '#fff', '#b6c6cf') + P('M60,380C60,300 180,276 330,290C440,300 560,330 600,380Z', C.skin, C.skinD, 2.5) + P('M60,380C60,320 100,292 180,284C190,320 190,350 184,380Z', C.gown, C.gownL) + g('bladder', E(360, 344, 34 + 46 * f, 16 + 26 * f, C.wall, C.wallL) + E(360, 346, 28 + 44 * f, 10 + 24 * f, C.urine)) + P('M430,380C424,360 440,346 462,350', 'none', C.skinD, 2);
    s += g('probe', `<g transform="translate(${372},${284 - 12 * f}) rotate(14)">${B(-24, -14, 48, 16, 6, '#2f6f8f')}${B(-15, -84, 30, 74, 10, '#e8eef2', '#6d7f8a')}</g>`) + P('M392,196C420,110 520,120 600,140', 'none', '#46545d', 5) + `<path d="M356,${296 - 12 * f}L300,${392}H424Z" fill="#3f8db033"/>`;
    s += B(600, 60, 260, 210, 16, '#22313a') + B(618, 78, 224, 140, 8, '#0c1a22') + E(730, 140, 30 + 40 * f, 20 + 26 * f, '#31454f', '#7fb4c9') + T(730, 206, `${ml} ml|${ml} mL`, { a: 'middle', s: 28, b: 1, c: hot ? '#ffb27a' : '#a6e8b8', h: 0 }) + T(730, 250, 'bladder scan|bladder scan', { a: 'middle', s: 15, c: '#dfe8ed', h: 0 });
    s += lab(360, 470, 'vescica|bladder', 360, 366, { a: 'middle' }) + lab(200, 200, 'sonda sopra il pube, / puntata verso la vescica|probe above the pubis, / aimed at the bladder', 354, 226, { a: 'middle' });
    if (o.txt) s += T(730, 320, o.txt.replace(/_/g, ' '), { a: 'middle', b: 1 });
    return svg(s, 'Misura dell\'urina in vescica con gli ultrasuoni|Ultrasound measurement of bladder volume');
  }

  /* ------------------------------------------------------------------ controllo del catetere estratto */
  function tip(o) {
    const one = (y, k, t, ok) => `<g data-p="t-${k}" opacity="${o.on && o.on !== k ? .35 : 1}">` + B(40, y, 820, 108, 12, '#fff', ok ? C.ok : C.bad, 2) + pipe(`M470,${y + 54}H${k === 'miss' ? 742 : 780}`, 26, C.cath, C.cathL) + (k === 'miss' ? P(`M742,${y + 36}l14,8l-8,10l12,10l-16,10`, '#fff', C.bad, 3) : E(792, y + 54, 14, 14.5, C.cath, C.cathL)) + (k === 'miss' ? '' : E(772, y + 46, 9, 5, '#5a5236')) + (k === 'cuff' ? P(`M640,${y + 34}q18,-18 36,0M640,${y + 74}q18,18 36,0`, '#d8c89d', C.bad, 3) : k === 'crust' ? [...Array(14)].map((_, i) => B(690 + (i * 23) % 100, y + 32 + (i * 17) % 34, 14, 12, 2, '#fff', '#8c8053', 1.5)).join('') : B(640, y + 38, 44, 32, 4, '#efe4c6', C.cathL, 1.5)) + (ok ? tick(76, y + 54) : cross(76, y + 54)) + T(106, y + 60, t, { b: 1, c: C.ink }) + '</g>';
    return svg(one(24, 'ok', 'Punta e palloncino interi|Tip and balloon intact', 1) + one(156, 'cuff', 'Piega del palloncino|Balloon cuff') + one(288, 'crust', 'Incrostazioni|Encrustation') + one(420, 'miss', 'Manca un pezzo: chiama|A piece is missing: call'), 'Che cosa guardare sul catetere appena tolto|What to check on the removed catheter');
  }

  /* ------------------------------------------------------------------ a casa: giorno, notte, doccia */
  function home(o) {
    const k = o.k || 'day'; let s = B(0, 500, 900, 60, 0, '#e3dccb') + line(0, 500, 900, 500, '#bfae86', 2);
    if (k === 'night') { s += B(90, 330, 560, 22, 5, '#a98660') + B(100, 270, 540, 64, 16, '#fff', '#b6c6cf') + B(100, 340, 14, 160, 3, '#a98660') + B(630, 340, 14, 160, 3, '#a98660') + E(170, 252, 32, 28, C.skin, C.skinD) + P('M204,270C280,220 520,228 636,270Z', '#9fb9d6', '#6d8bb0', 2.5) + pipe('M430,262C520,280 660,300 672,350C680,380 700,376 700,392', 10, C.tube, C.tubeL, U.clear) + B(640, 386, 120, 8, 3, '#6f8592') + P('M650,394V500M750,394V500', 'none', '#6f8592', 5) + g('night', bagS(660, 392, .88, .3, 'clear')) + lab(790, 330, 'sacca da notte, / sul supporto|night bag, / on its stand', 736, 420, { a: 'middle' }) + lab(420, 130, 'la sacca da gamba resta: / la notturna si aggancia sotto|leg bag stays on: / the night bag plugs in below', 440, 262, { a: 'middle' }) + P('M800,56a34,34 0 1 0 30,50a28,28 0 0 1 -30,-50z', '#f0d98a') + face(170, 252, .8); }
    else if (k === 'shower') { s += P('M250,60h90q20,0 20,20v20', 'none', '#6f8592', 8) + B(330, 100, 60, 14, 6, '#6f8592') + [...Array(18)].map((_, i) => line(336 + (i % 6) * 10, 124 + (i % 3) * 60, 332 + (i % 6) * 9, 146 + (i % 3) * 60, '#7fc1e0', 3)).join('') + E(420, 150, 36, 40, C.skin, C.skinD) + face(420, 150, .95) + P('M370,210q50,-26 100,0l14,130q-64,20 -128,0z', '#dbeaf2', '#9bb3bf', 2.5) + P('M362,338L350,498H396L418,366L440,498H486L478,338Z', C.skin, C.skinD, 2.5) + g('leg', bagS(474, 372, .56, .25, 'clear')) + lab(620, 260, 'bagno e doccia: sì, / con la sacca collegata|bath and shower: yes, / with the bag connected', 512, 390) + tick(760, 340, 24); }
    else { s += B(560, 340, 280, 14, 4, '#a98660') + B(590, 354, 12, 146, 2, '#a98660') + B(800, 354, 12, 146, 2, '#a98660') + P('M640,284h40l-6,56h-28z', '#e3f3fb', '#5fa3c4') + P('M643,300h34l-4,38h-26z', '#9fd3ee') + B(230, 380, 180, 18, 6, '#a98660') + B(226, 240, 16, 160, 6, '#a98660') + B(240, 396, 12, 104, 2, '#a98660') + B(394, 396, 12, 104, 2, '#a98660') + E(320, 150, 36, 38, C.skin, C.skinD) + face(320, 150, .95) + P('M270,216q50,-30 96,0l14,160h-116z', '#8fbf9d', '#55885f', 2.5) + P('M272,372C340,352 420,356 452,372L456,496H410L402,410H280Z', '#6f86a8', '#465f85', 2.5) + P('M404,494h64q8,14 0,14h-64z', '#4a3a2c') + g('leg', bagS(412, 398, .5, .4, 'clear')) + P('M352,240C420,270 500,290 636,306', 'none', C.skinD, 22) + P('M352,240C420,270 500,290 636,306', 'none', C.skin, 18) + lab(540, 440, 'sacca da gamba, / sotto i pantaloni|leg bag, / under the trousers', 456, 440) + lab(700, 230, 'bere durante il giorno|drink through the day', 662, 284, { a: 'middle' }); }
    return svg(s, 'Vivere a casa con il catetere|Living at home with a catheter');
  }

  /* ------------------------------------------------------------------ catetere sovrapubico, sezione sagittale */
  function supra(o) {
    let s = B(0, 0, 900, 560, 0, '#f6e6da') + P('M0,0H170C190,120 196,300 176,560H0Z', '#eef3f6', C.skinD, 4) + P('M170,0C190,120 196,300 176,560H226C250,300 240,120 220,0Z', '#f5d98f', '#d6b765', 2) + E(330, 440, 56, 84, C.bone, C.boneL, 3) + P('M420,150C560,120 660,190 650,280C642,350 560,390 500,396L470,396C420,370 372,300 380,230C384,190 396,160 420,150Z', C.wall, C.wallL, 3) + P('M400,262H646C640,340 560,376 500,382L474,382C430,356 396,310 400,262Z', C.urine) + P('M470,394L486,394C500,450 480,520 466,560H440C462,500 466,440 470,394Z', C.ure, C.ureL, 2);
    s += g('catheter', pipe('M60,470C70,380 90,240 170,216L470,250', 15, C.cath, C.cathL, U.clear) + E(438, 246, 26, 22, C.balloon + 'dd', C.balloonL, 2.5)) + g('stoma', E(190, 218, 12, 22, 'none', o.red == 1 ? C.bad : C.ureL, 5));
    s += lab(60, 120, 'cute dell\'addome|abdominal skin', 182, 150) + lab(700, 150, 'vescica|bladder', 620, 200) + lab(350, 60, 'ingresso del catetere|catheter entry site', 192, 200) + lab(700, 330, 'palloncino|balloon', 462, 254) + lab(330, 545, 'pube|pubic bone', 330, 500, { a: 'middle' }) + lab(560, 500, 'uretra libera|urethra left free', 480, 470);
    return svg(s, 'Catetere sovrapubico in sezione|Suprapubic catheter in section');
  }

  /* ------------------------------------------------------------------ valvola al posto della sacca */
  function valve(o) {
    const op = o.open == 1; return svg(E(200, 210, 130, 120, C.wall, C.wallL, 4) + `<clipPath id="vv"><ellipse cx="200" cy="210" rx="118" ry="108"/></clipPath><rect x="70" y="${op ? 280 : 150}" width="260" height="200" fill="${U.clear}" clip-path="url(#vv)"/>` + pipe('M200,240V400C200,460 280,470 360,470H520', 20, C.cath, C.cathL, op ? U.clear : '#fff') + g('valve', B(520, 446, 110, 48, 10, '#dfe8ed', '#6d7f8a', 3) + (op ? B(566, 400, 18, 56, 6, C.ok) : B(548, 424, 62, 16, 6, C.lab))) + (op ? pipe('M630,470h30', 14) + P('M664,470C690,470 694,490 694,520', 'none', U.clear, 9) + drop(694, 536, 1, U.clear) : '') + lab(560, 200, op ? 'valvola aperta: / la vescica si svuota|valve open: / the bladder empties' : 'valvola chiusa: / la vescica si riempie|valve closed: / the bladder fills', 575, 420, { b: 1, c: op ? C.ok : C.lab }) + T(200, 60, 'vescica|bladder', { a: 'middle' }) + T(560, 100, 'Si apre ogni 3–4 ore|Opened every 3–4 hours', { s: 20, b: 1 }), 'Valvola del catetere|Catheter valve');
  }

  /* ------------------------------------------------------------------ schede disegnate: elenchi, linee del tempo */
  const row = (x, y, w, t, st, i, on) => B(x, y, w, 58, 12, on ? '#eaf3f8' : '#fff', on ? C.lab : st === 'no' ? '#eebcbc' : st === 'ok' ? '#a8d8b6' : '#cfdbe3', on ? 4 : 2) + (st === 'ok' ? tick(x + 32, y + 29) : st === 'no' ? cross(x + 32, y + 29) : E(x + 32, y + 29, 17, 17, on ? C.lab : '#8fa8b6') + T(x + 32, y + 35, String(i + 1), { a: 'middle', c: '#fff', h: 0, b: 1 })) + T(x + 60, y + 35, t, { c: C.ink, b: on, s: 17 });
  function need(o) {
    const yes = ['ritenzione o ostruzione|retention or blockage', 'diuresi oraria in chi è critico|hourly output when critical', 'interventi urologici, lunghi|urological or long surgery', 'lesioni aperte + incontinenza|open wounds + incontinence', 'cure palliative, se la persona vuole|palliative care, if wanted'], no = ['incontinenza e basta|incontinence alone', 'comodità di chi assiste|staff convenience', '«è sempre rimasto»|"it has always been there"', 'persona anziana o confusa, e basta|just being older or confused', 'solo per un campione di urina|just for a urine sample'];
    return svg(T(225, 46, 'Può servire ancora|May still be needed', { a: 'middle', b: 1, s: 21, c: C.ok }) + T(675, 46, 'Non basta per tenerlo|Not a reason to keep it', { a: 'middle', b: 1, s: 21, c: C.bad }) + yes.map((t, i) => row(18, 70 + i * 74, 424, t, 'ok', i)).join('') + no.map((t, i) => row(458, 70 + i * 74, 424, t, 'no', i)).join('') + T(450, 500, 'Ogni giorno la stessa domanda: serve ancora?|The same question every day: is it still needed?', { a: 'middle', s: 23, b: 1 }) + T(450, 532, 'Se la risposta è no, chiedi di toglierlo|If the answer is no, ask to remove it', { a: 'middle' }), 'Serve ancora il catetere?|Is the catheter still needed?');
  }
  const steps = (title, L1, on) => { const h = Math.min(74, 470 / L1.length); return T(450, 44, title, { a: 'middle', s: 22, b: 1 }) + L1.map((t, i) => row(120, 66 + i * h, 660, t, '', i, i === on)).join(''); };
  function tree(o) { const on = n(o.on, -1); return svg(steps('Il catetere non drena: in quest\'ordine|The catheter is not draining: in this order', ['Guarda la persona: dolore? vescica tesa?|Look at the person: pain? tense bladder?', 'Segui il tubo: pieghe, morsetti, gambe sopra|Follow the tube: kinks, clamps, legs on top', 'Guarda la sacca: troppo alta, troppo piena|Look at the bag: too high, too full', 'Fai cambiare posizione; pensa alla stipsi|Change position; think of constipation', 'Bladder scan: c\'è urina in vescica?|Bladder scan: is there urine in the bladder?', 'Urina sì: ostruito. Urina no: rene o pressione|Urine yes: blocked. No: kidney or pressure'], on) + T(450, 540, 'In ogni caso avvisa: una vescica piena non aspetta|Either way tell someone: a full bladder cannot wait', { a: 'middle', c: C.bad, b: 1 }), 'Albero di decisione per il catetere che non drena|Decision path for a catheter that does not drain'); }
  function call(o) { const on = n(o.on, -1), a = ['Niente urina, vescica tesa o dolore|No urine, tense bladder or pain', 'Febbre, brividi, confusione nuova|Fever, shivering, new confusion', 'Sangue rosso o coaguli|Red blood or clots', 'Dolore al fianco o al basso ventre|Pain in the flank or lower belly', 'Diuresi bassa due ore di fila|Low output two hours in a row', 'Catetere uscito con il palloncino gonfio|Catheter out with the balloon still inflated', 'Lesione o pus al meato|Wound or pus at the meatus']; return svg(steps('Quando chiamare|When to call', a, on).replace(/#8fa8b6/g, C.bad), 'Segni per cui chiamare|Signs that need a call'); }
  function mats(o) {
    const on = n(o.on, -1), I = [['siringa vuota da 10 ml|empty 10 mL syringe', (x, y) => `<g transform="translate(${x - 74},${y}) scale(.72)">${syr(0, 0, 0, 0)}</g>`], ['guanti non sterili|non-sterile gloves', (x, y) => hand(x - 4, y - 20, .8)], ['telo assorbente|absorbent pad', (x, y) => B(x - 60, y - 34, 120, 68, 8, '#cfe3f3', '#7fa6b8') + B(x - 46, y - 22, 92, 44, 6, '#fff')], ['bacinella reniforme|kidney dish', (x, y) => P(`M${x - 60},${y - 12}q60,-34 120,0q10,40 -24,34q-36,-14 -72,0q-34,6 -24,-34z`, '#dfe8ed', '#6d7f8a', 3)], ['acqua, detergente, garze|water, cleanser, gauze', (x, y) => P(`M${x - 56},${y - 14}h70l-10,48h-50z`, '#d9eef8', '#5fa3c4', 2.5) + B(x + 24, y - 30, 34, 62, 7, '#e8f3ea', '#55885f')], ['contenitore graduato|graduated container', (x, y) => P(`M${x - 34},${y - 42}h68l-8,82h-52z`, '#fff', '#6d7f8a', 2.5) + [0, 1, 2].map(i => line(x - 26, y - 20 + i * 18, x - 8, y - 20 + i * 18, '#6d7f8a', 2)).join('')], ['grembiule|apron', (x, y) => P(`M${x - 18},${y - 44}h36l6,28h22v58h-92v-58h22z`, '#e3f1fb', '#7fa6b8', 2.5)], ['sacco dei rifiuti|waste bag', (x, y) => P(`M${x - 34},${y - 26}q34,-22 68,0l10,66h-88z`, '#f0c33c', '#a47d10', 2.5)], ['prescrizione e cartella|order and record', (x, y) => B(x - 36, y - 46, 72, 90, 6, '#fff', C.lab, 2.5) + [0, 1, 2, 3].map(i => line(x - 24, y - 26 + i * 16, x + 24, y - 26 + i * 16, '#9bb3bf', 3)).join('')]];
    return svg(I.map(([t, f], i) => { const x = 160 + (i % 3) * 290, y = 84 + Math.floor(i / 3) * 176; return `<g data-p="m${i}">${B(x - 132, y - 66, 264, 160, 12, '#fff', i === on ? C.lab : '#cfdbe3', i === on ? 4 : 2)}${f(x, y)}${T(x, y + 78, t, { a: 'middle', s: 16, c: C.ink })}</g>`; }).join(''), 'Materiale per la rimozione|Equipment for removal');
  }
  function time(o) {
    const on = n(o.on, -1), a = [['0 h|0 h', 'catetere fuori|catheter out', 'ora scritta, si beve normalmente|write the time, drink as usual'], ['2–3 h|2–3 h', 'prima domanda|first question', 'ha urinato? quanto? che colore?|passed urine? how much? colour?'], ['4 h|4 h', 'stimolo, dolore?|urge, pain?', 'poche gocce o nulla: bladder scan|drops or nothing: bladder scan'], ['6 h|6 h', 'niente urina|no urine', 'bladder scan in ogni caso e avvisa|bladder scan anyway, tell someone'], ['24–48 h|24–48 h', 'il bruciore passa|the burning fades', 'se dura o c\'è febbre: chiama|if it lasts or there is fever: call']];
    return svg(T(450, 50, 'Dopo la rimozione|After removal', { a: 'middle', s: 22, b: 1 }) + line(110, 90, 110, 510, '#9bb3bf', 5) + a.map(([h, t, d], i) => { const y = 116 + i * 90; return `<g data-p="h${i}">` + E(110, y, 20, 20, i === on ? C.lab : i < on ? C.ok : '#fff', C.lab, 3) + B(160, y - 38, 690, 76, 12, i === on ? '#eaf3f8' : '#fff', i === on ? C.lab : '#cfdbe3', i === on ? 4 : 2) + T(184, y + 8, h, { b: 1, s: 22 }) + T(310, y - 6, t, { b: 1, c: C.ink }) + T(310, y + 20, d, { s: 16, c: '#4d5e68' }) + '</g>'; }).join(''), 'Che cosa guardare nelle ore dopo la rimozione|What to watch in the hours after removal');
  }
  function doc(o) {
    const k = o.k || 'out', X = { out: ['Rimozione del catetere|Catheter removal', ['data e ora|date and time', 'motivo e prescrizione|reason and order', 'acqua tolta dal palloncino: 10 ml|water taken from the balloon: 10 mL', 'catetere intero, senza incrostazioni|catheter intact, no encrustation', 'urina: 350 ml, gialla, limpida|urine: 350 mL, yellow, clear', 'pelle e meato: come sono|skin and meatus: how they look', 'istruzioni date; prossimo controllo|advice given; next check']], day: ['Catetere: scheda del giorno|Catheter: daily record', ['giorno di permanenza: 4|day in place: 4', 'serve ancora? motivo|still needed? reason', 'fissaggio e pelle|securing and skin', 'sacca e circuito chiuso|bag and closed system', 'diuresi: ora e quantità|output: time and amount', 'colore, aspetto|colour, look', 'dolore, perdite, febbre|pain, leaks, fever']], diary: ['Diario delle minzioni|Voiding diary', ['11:10 – 180 ml, un po\' di bruciore|11:10 – 180 mL, some burning', '13:00 – 220 ml|13:00 – 220 mL', '15:20 – 260 ml, nessun fastidio|15:20 – 260 mL, no discomfort', 'residuo dopo la minzione: 80 ml|residual after voiding: 80 mL', 'liquidi bevuti: 900 ml|fluids drunk: 900 mL']], ins: ['Subito dopo l\'inserimento|Right after insertion', ['data e ora, chi lo ha messo|date and time, who placed it', 'motivo del catetere|reason for the catheter', 'tipo, calibro, materiale|type, size, material', 'acqua nel palloncino: ml|water in the balloon: mL', 'urina uscita: quantità e colore|urine drained: amount and colour', 'difficoltà, dolore, sangue|difficulty, pain, blood', 'quando rivalutare|when to review']] }[k], on = n(o.on, -1);
    return svg(B(170, 24, 560, 516, 12, '#fff', '#9bb3bf', 3) + B(170, 24, 560, 66, 12, C.lab) + T(450, 65, X[0], { a: 'middle', c: '#fff', s: 23, b: 1, h: 0 }) + X[1].map((t, i) => { const y = 132 + i * 58; return (i === on ? B(188, y - 32, 524, 48, 8, '#eaf3f8', C.lab, 3) : '') + B(206, y - 18, 24, 24, 5, '#eef7f1', C.ok, 2) + P(`M211,${y - 7}l5,6l9,-11`, 'none', C.ok, 3) + T(248, y, t, { c: C.ink, s: 18, b: i === on }) + line(206, y + 22, 694, y + 22, '#e0e8ed', 1.5); }).join(''), 'Scheda da compilare|Record to fill in');
  }
  const FIG = { bed, bladder, meatus, fix, bag, port, balloon, urine, hours, scan, tip, home, supra, valve, need, tree, call, mats, time, doc };
  VCT.careFigs = { names: Object.keys(FIG), U, L, tick, cross, draw: (k, o = {}) => FIG[k](o) };
})();

/* Figure di Piede piatto: tutte disegnate qui, in SVG 860×500, sopra gli aiuti di scenes.js (FIG). Testi 'italiano|inglese'.
   Mattoni: side = piede sinistro dal lato interno (dita a destra) · rear = gamba e tallone da dietro · front = persona di fronte · bod = persona di profilo, con le articolazioni calcolate dai piedi · top = piede destro dall'alto · footprint = impronta.
   Le figure con movimento prendono p da 0 (partenza) a 1 (arrivo): app.js le fa scorrere piano, senza lampeggi. */
'use strict';
const FF = (() => {
  const { T, C, svg, txt, lab, tick, badge, arrow, defs, box: bx0, chair, say, win, table } = FIG, box = (...a) => `<g class="bx">${bx0(...a)}</g>`, G = 430, f = v => (+v).toFixed(1), rad = a => a * Math.PI / 180, mix = (a, b, p) => a + (b - a) * p;
  const SK = '#e9b998', SK2 = '#d29d7b', SK3 = '#b57f5e', BO = '#efe6cf', BO2 = '#8f7f5c', TEN = '#f7f1de', MUS = '#c4574a', NV = '#f2c66d', SH = '#35506b';
  const rot = (p, c, a) => { const s = Math.sin(rad(a)), k = Math.cos(rad(a)), x = p[0] - c[0], y = p[1] - c[1]; return [c[0] + x * k - y * s, c[1] + x * s + y * k]; };
  const path = (L, g = p => p) => L.map(([k, ...P]) => k + P.map(p => g(p).map(f).join(' ')).join(' ')).join('') ;
  const ln = (P, c, w, x = '') => `<path d="M${P.map(p => p.map(f).join(' ')).join('L')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
  const BAR = /<!--b-->[\s\S]*?<!--e-->/g, S = (inner0, name, o = {}, bars = (inner0.match(BAR) || []).join(''), inner = inner0.replace(BAR, '') + bars) => svg(defs + (o.bare ? '' : `<rect width="860" height="${G}" fill="#1b2c36"/><rect y="${G}" width="860" height="70" fill="#33434c"/><path d="M0 ${G}H860" stroke="#0f1b22" stroke-width="4"/>`) + inner, name);
  const strip = (s, c = C.hi, z = 19) => txt(430, 474, s, 'middle', z, c), title = (s, z = 22) => `<!--b--><rect width="860" height="54" fill="#132028"/>${txt(430, 36, s, 'middle', z)}<!--e-->`;

  /* ---------- piede di lato: h arco 0-1 · r tallone sollevato (gradi) · j alluce sollevato · s gamba in avanti · bone tp(0 sana,1 debole) fas orth arch bar hot band ---------- */
  function side(x, y, k, o = {}) {
    const h = o.h == null ? 1 : o.h, r = o.r || 0, j = o.j || 0, s = o.s || 0, A = 30 * h, c0 = [0, -4], R = p => rot(p, c0, r), J = p => rot(p, [0, -8], -j), id = Q => Q, bone = o.bone;
    const foot = [['M', [-136, -96]], ['C', [-138, -70], [-154, -52], [-154, -26]], ['C', [-154, -6], [-146, 0], [-130, 0]], ['L', [-112, 0]], ['C', [-98, 0], [-94, -A], [-68, -A]], ['C', [-44, -A], [-38, 0], [-16, 0]], ['L', [2, 0]], ['C', [14, -2], [14, -22], [2, -28]], ['C', [-24, -38], [-48, -50 - 6 * h], [-66, -66 - 8 * h]], ['C', [-78, -76 - 8 * h], [-88, -90], [-90, -102]]];
    const toe = [['M', [-6, 0]], ['L', [46, 0]], ['C', [60, -1], [60, -19], [48, -20]], ['C', [34, -20], [20, -24], [-2, -28]]];
    if (o.curl) toe.splice(0, 9, ['M', [-6, 0]], ['L', [10, 0]], ['C', [20, 0], [26, -6], [30, -2]], ['C', [36, 2], [46, 0], [44, -10]], ['C', [42, -26], [26, -36], [10, -32]], ['C', [4, -31], [0, -30], [-2, -28]]);
    const Q = R([-112, -94]), U = (u, v) => { const d = rad(s); return [Q[0] + Math.sin(d) * u + Math.cos(d) * v, Q[1] - Math.cos(d) * u + Math.sin(d) * v]; };
    const leg = [['M', U(-8, -25)], ['C', U(40, -24), U(70, -36), U(110, -50)], ['C', U(150, -60), U(180, -56), U(o.len || 205, -46)], ['L', U(o.len || 205, 34)], ['C', U(140, 30), U(60, 22), U(-8, 23)]];
    const sk = o.hot ? '#e08a72' : SK, dF = path(foot, R) + 'Z', dT = path(toe, J) + 'Z', dL = path(leg) + 'Z', op = bone ? .42 : 1;
    let g = `<g opacity="${op}"><g fill="${SK3}" stroke="${SK3}" stroke-width="5" stroke-linejoin="round"><path d="${dL}"/><path d="${dF}"/><path d="${dT}"/></g><g fill="${sk}"><path d="${dL}"/><path d="${dF}"/><path d="${dT}"/><circle cx="${f(Q[0])}" cy="${f(Q[1])}" r="23"/></g>`;
    if (!o.curl) { const n = J([52, -13]), n2 = J([42, -19]); g += ln([n2, n], '#f6ddcd', 5); }
    if (!bone) { const m = R([-104, -78]); g += `<ellipse cx="${f(m[0])}" cy="${f(m[1])}" rx="12" ry="10" fill="${SK2}"/>`; if (h < .35) { const b = R([-76, -19]); g += `<ellipse cx="${f(b[0])}" cy="${f(b[1])}" rx="20" ry="9" fill="${SK2}" opacity=".8"/>`; } }
    g += '</g>';
    if (bone) { const P = (L, z = R) => `<path d="${path(L, z)}Z" fill="${BO}" stroke="${BO2}" stroke-width="2.4" stroke-linejoin="round"/>`, q = 14 * h;
      g += `<path d="${path([['M', U(200, -14)], ['C', U(100, -12), U(40, -10), U(10, -16)], ['L', U(-2, -14)], ['L', U(-2, 14)], ['L', U(12, 15)], ['C', U(40, 10), U(100, 12), U(200, 16)]])}Z" fill="${BO}" stroke="${BO2}" stroke-width="2.4"/>`;
      g += P([['M', [-148, -36]], ['C', [-154, -12], [-140, -5], [-126, -6]], ['C', [-108, -8 - q * .4], [-94, -14 - q], [-84, -20 - q]], ['L', [-86, -34 - q]], ['C', [-104, -46 - q * .4], [-120, -46], [-130, -44]], ['C', [-138, -46], [-144, -42], [-148, -36]]]);
      g += P([['M', [-130, -72]], ['C', [-122, -90], [-100, -90], [-92, -74]], ['C', [-86, -66 - q * .3], [-76, -58 - q * .7], [-72, -46 - q]], ['C', [-72, -34 - q], [-84, -32 - q], [-90, -38 - q]], ['C', [-104, -50 - q * .3], [-122, -52], [-130, -58]]]);
      g += P([['M', [-70, -54 - q]], ['C', [-60, -52 - q], [-57, -36 - q], [-64, -26 - q]], ['C', [-72, -24 - q], [-74, -34 - q], [-70, -54 - q]]]);
      g += P([['M', [-59, -49 - q]], ['L', [-40, -42 - q * .7]], ['L', [-42, -18 - q * .75]], ['L', [-60, -24 - q]]]);
      g += P([['M', [-38, -41 - q * .7]], ['C', [-26, -32 - q * .5], [-14, -25], [-2, -25]], ['C', [8, -22], [6, -7], [-3, -7]], ['C', [-14, -10], [-28, -12 - q * .5], [-40, -18 - q * .7]]]);
      g += P([['M', [6, -21]], ['L', [28, -17]], ['L', [28, -6]], ['L', [6, -6]]], J) + P([['M', [31, -16]], ['L', [50, -13]], ['C', [54, -10], [52, -5], [48, -5]], ['L', [31, -5]]], J);
      if (o.bar) { const a = R([-86, -26 - q]), b = R([-66, -28 - q]); g += ln([a, b], C.no, 13); }
      if (o.spr) { g += ln([R([-90, -22 - q]), R([-66, -28 - q])], o.spr > 1 ? C.no : C.blue, 6, o.spr > 1 ? 'stroke-dasharray="6 7"' : ''); }
      if (o.fas) g += ln([R([-132, -5]), R([-70, -8 - q * .5]), R([-4, -3]), J([30, -2])], C.blue, 6); }
    if (o.tp != null) { const q = 14 * h, w = o.tp ? 5 : 9, P = [U(150, -18), U(60, -14), R([-124, -80]), R([-116, -58 - q * .3]), R([-88, -36 - q]), R([-64, -28 - q])], d = `M${P[0].map(f).join(' ')}L${P[1].map(f).join(' ')}C${U(20, -15).map(f).join(' ')} ${R([-130, -84]).map(f).join(' ')} ${R([-122, -68]).map(f).join(' ')}S${R([-100, -42 - q]).map(f).join(' ')} ${P[5].map(f).join(' ')}`;
      g += ln([U(195, -12), U(120, -18)], MUS, 24) + `<path d="${d}" fill="none" stroke="#0b1216" stroke-width="${w + 4}" opacity=".5"/><path d="${d}" fill="none" stroke="${o.tp ? C.no : C.ok}" stroke-width="${w}" stroke-linecap="round" ${o.tp ? 'stroke-dasharray="11 6"' : ''}/>`; }
    if (o.ach) { g += ln([U(190, -42), U(110, -44)], MUS, 26) + ln([U(100, -40), U(20, -24), R([-148, -36])], '#0b1216', 13, 'opacity=".5"') + ln([U(100, -40), U(20, -24), R([-148, -36])], o.ach > 1 ? C.no : TEN, 9); }
    if (o.arch) { const q = o.arch === true ? C.hi : o.arch; g += `<path d="${path([['M', [-126, -3]], ['C', [-98, -3], [-94, -A - 4], [-68, -A - 4]], ['C', [-44, -A - 4], [-38, -3], [-6, -3]]], R)}" fill="none" stroke="${q}" stroke-width="5" stroke-dasharray="9 7" stroke-linecap="round"/>`; }
    if (o.orth) g += `<path d="${path([['M', [-150, 0]], ['L', [-112, -1]], ['C', [-98, -1], [-94, -A], [-68, -A]], ['C', [-44, -A], [-38, -1], [-16, -1]], ['L', [-16, 5]], ['L', [-150, 5]]])}Z" fill="${C.blue}" stroke="#0b1216" stroke-width="2"/>`;
    if (o.dot) { const n = R([-68, -32 - 14 * h]); g += `<circle cx="${f(n[0])}" cy="${f(n[1])}" r="7" fill="${C.no}" stroke="#fff" stroke-width="2.5"/>`; }
    return `<g transform="translate(${x} ${y}) scale(${k})">${g}</g>`;
  }
  /* altezza dello scafoide sul foglio, per i cartelli */
  const nav = h => 32 + 14 * h;

  /* ---------- da dietro: sg +1 gamba a destra · v valgo del tallone · up 0-1 sulle punte · n dita visibili ---------- */
  function rear(x, y, k, o = {}) {
    const sg = o.sg || 1, u = (o.up || 0) * 50, v = o.v == null ? 4 : o.v, n = o.n == null ? 2 : o.n, an = [0, -66 - u], sk = o.hot ? '#e08a72' : SK; let g = '';
    const L = 26 + n * 8;
    g += `<path d="M${-sg * 30} -4Q${-sg * 34} -22 ${-sg * 8} -26L${sg * (L - 6)} -20Q${sg * (L + 9)} -14 ${sg * (L + 6)} -2Z" fill="${SK2}" stroke="${SK3}" stroke-width="2"/>`;
    for (let i = 0; i < n; i++) g += `<ellipse cx="${sg * (L + 3 - i * 11)}" cy="${-9 - i * 2.4}" rx="6.5" ry="7.5" fill="${SK}" stroke="${SK3}" stroke-width="2"/>`;
    if (u) g += `<path d="M-26 -4L-20 ${-18 - u}H20L${sg > 0 ? 30 : 26} -4Z" fill="${SK2}" stroke="${SK3}" stroke-width="2"/>`;
    const heel = `<g transform="translate(0 ${an[1]}) rotate(${-sg * v})"><path d="M-17 -8C-19 18 -27 34 -25 50C-24 64 -12 66 0 66C12 66 24 64 25 50C27 34 19 18 17 -8Z" fill="${sk}" stroke="${SK3}" stroke-width="2.4"/><path d="M0 -4V60" stroke="${o.line === 0 ? 'none' : v > 8 ? C.no : v < 0 ? C.ok : C.hi}" stroke-width="3.5" stroke-dasharray="8 6"/></g>`;
    if (v > 8) g += `<path d="M${-sg * 14} ${an[1] + 26}Q${-sg * 42} ${an[1] + 34} ${-sg * 32} ${an[1] + 56}L${-sg * 14} ${an[1] + 60}Z" fill="${SK}" stroke="${SK3}" stroke-width="2"/>`;
    g += heel + `<path d="M-17 ${an[1] + 4}C-17 ${an[1] - 40} -38 ${an[1] - 80} -36 ${an[1] - 130}C-35 ${an[1] - 160} -30 ${an[1] - 176} -30 ${an[1] - 190}H30C30 ${an[1] - 176} 35 ${an[1] - 160} 36 ${an[1] - 130}C38 ${an[1] - 80} 17 ${an[1] - 40} 17 ${an[1] + 4}Z" fill="${sk}" stroke="${SK3}" stroke-width="2.4"/><path d="M-15 ${an[1]}h30v12h-30z" fill="${sk}"/><circle cx="${-sg * 17}" cy="${an[1] - 4}" r="7" fill="${SK2}"/><circle cx="${sg * 17}" cy="${an[1] + 2}" r="7" fill="${SK2}"/>` + (o.line === 0 ? '' : `<path d="M0 ${an[1] - 150}V${an[1]}" stroke="${C.hi}" stroke-width="3.5" stroke-dasharray="8 6"/>`);
    return `<g transform="translate(${x} ${y}) scale(${k})">${g}</g>`;
  }
  const pair = (x, y, k, o = {}, d = 70) => rear(x - d, y, k, { ...o, ...(o.L || {}), sg: -1 }) + rear(x + d, y, k, { ...o, ...(o.R || {}), sg: 1 });

  /* ---------- impronte ---------- */
  const footprint = (x, y, k, w, c = '#6fb6ff') => `<g transform="translate(${x} ${y}) scale(${k})" fill="${c}"><ellipse cx="-22" cy="-104" rx="14" ry="17"/><ellipse cx="2" cy="-110" rx="9" ry="11"/><ellipse cx="19" cy="-104" rx="8" ry="10"/><ellipse cx="33" cy="-95" rx="7.5" ry="9"/><ellipse cx="45" cy="-83" rx="7" ry="8"/><path d="M-36 -74C-34 -92 40 -92 46 -64C52 -30 42 -4 40 20C40 60 28 86 2 86C-24 86 -30 64 -26 44C-22 26 ${44 - w} 14 ${44 - w} -8C${44 - w} -30 -38 -46 -36 -74Z"/></g>`;

  /* ---------- dall'alto, piede destro: a verso l'interno · t dita alzate [5] · band ---------- */
  function top(x, y, k, o = {}) {
    const tt = o.t || [0, 0, 0, 0, 0], X = [-27, -4, 13, 28, 41], Y = [-190, -194, -187, -176, -161], R_ = [15, 10, 9, 8.5, 8]; let g = '';
    g += tt.map((v, i) => `<path d="M${X[i] * .92} ${Y[i] + 34}L${X[i]} ${Y[i] - v * 4}" stroke="${v ? '#f5cdb0' : SK2}" stroke-width="${R_[i] * 1.7}" stroke-linecap="round"/><circle cx="${X[i]}" cy="${Y[i] - v * 4}" r="${R_[i] + v * 2.5}" fill="${v ? '#f5cdb0' : SK}" stroke="${v ? C.hi : SK3}" stroke-width="${v ? 4 : 2}"/>`).join('');
    g += `<path d="M-42 -150C-44 -176 -30 -174 0 -174C30 -172 52 -158 52 -134C52 -92 38 -52 34 -14C32 8 20 18 2 18C-18 18 -28 6 -28 -12C-28 -50 -40 -100 -42 -150Z" fill="${SK}" stroke="${SK3}" stroke-width="2.4"/><circle cx="0" cy="-24" r="25" fill="${SK2}"/><circle cx="0" cy="-24" r="19" fill="${SK}"/>`;
    return `<g transform="translate(${x} ${y}) rotate(${-(o.a || 0)}) scale(${k})">${g}${o.band ? `<path d="M-46 -122Q0 -138 54 -118" fill="none" stroke="${C.ok}" stroke-width="13"/>` : ''}</g>`;
  }

  /* ---------- persona di profilo: H bacino · t busto in avanti · N, F piede vicino e lontano { x, y, r, up } (x = base dell'alluce) · A, B mani ---------- */
  const ik = (a, b, l1, l2, sg) => { let dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy); if (d > l1 + l2 - .5) { d = l1 + l2 - .5; } const q = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)))), z = Math.atan2(dy, dx) - sg * q; return [a[0] + Math.cos(z) * l1, a[1] + Math.sin(z) * l1]; };
  function bod(o) {
    const sk = o.k || {}, H = o.H, t = rad(o.t || 0), up = l => [H[0] + Math.sin(t) * l, H[1] - Math.cos(t) * l], Sd = up(84), Nk = up(100), sh = sk.c || '#4f8f86', sh2 = sk.c2 || '#3d726b', pt = sk.p || '#41526b', pt2 = sk.p2 || '#33425a';
    const leg = (q, far) => { if (!q) return ''; const m = [q.x, (q.y == null ? G : q.y)], r = q.r || 0, P = p => { const z = rot(p, [0, -4], r); return [m[0] + z[0], m[1] + z[1]]; }, a = P([-26, -19]), K = ik(H, a, 74, 72, 1), c = far ? SK2 : SK, w = far ? 22 : 24;
      const sho = q.shoe; return ln([K, a], c, w - 3) + ln([H, K], c, w + 3) + ln([H, [mix(H[0], K[0], .62), mix(H[1], K[1], .62)]], far ? pt2 : pt, w + 10) + (sho ? `<path d="${path([['M', [-40, -26]], ['L', [-16, -26]], ['C', [-6, -18], [4, -15], [18, -13]], ['C', [26, -10], [26, 0], [20, 0]], ['L', [-38, 0]], ['C', [-44, -6], [-43, -18], [-40, -26]]], P)}Z" fill="${far ? '#28405a' : SH}" stroke="#e8e3d8" stroke-width="2"/>` : `<path d="${path([['M', [-37, -22]], ['C', [-44, -4], [-38, -1], [-28, -1]], ['L', [2, -1]], ['L', [2, -10]], ['C', [-8, -14], [-14, -22], [-15, -28]]], P)}Z" fill="${c}" stroke="${SK3}" stroke-width="1.5"/>` + ln([[m[0] - 1, m[1] - 5], [m[0] + 14, m[1] - 5]], c, 8)); };
    const arm = (h, far) => { if (!h) return ''; const E = ik(Sd, h, 50, 48, -1), c = far ? SK2 : SK; return ln([Sd, E, h], c, 15) + ln([Sd, [mix(Sd[0], E[0], .7), mix(Sd[1], E[1], .7)]], far ? sh2 : sh, 20) + `<circle cx="${f(h[0])}" cy="${f(h[1])}" r="9" fill="${c}"/>`; };
    const hr = (o.t || 0) * .55 + (o.n || 0), hd = [Nk[0] + Math.sin(rad(hr)) * 26, Nk[1] - Math.cos(rad(hr)) * 26], hair = sk.hair || '#5a4032';
    const head = `<g transform="translate(${f(hd[0])} ${f(hd[1])}) rotate(${f(hr)})"><path d="M-9 10h16v20h-16z" fill="${SK2}"/><path d="M-9 -14C2 -23 20 -19 22 -8L23 0L29 8L23 11C24 22 17 25 6 24C-6 22 -13 9 -9 -14Z" fill="${SK}"/><path d="M-23 -3C-25 -32 22 -34 23 -10C12 -17 2 -13 -4 -6C-6 2 -11 6 -16 8${sk.long ? 'C-20 24 -28 30 -34 34C-30 18 -26 8 -23 -3' : 'C-21 5 -23 2 -23 -3'}Z" fill="${hair}"/><ellipse cx="-4" cy="4" rx="4.5" ry="6" fill="${SK2}"/><circle cx="16" cy="-1" r="2.6" fill="#2b211d"/><path d="M13 14q5 4 9 0" stroke="#7a4a3a" stroke-width="2.4" fill="none"/>${sk.gl ? '<circle cx="16" cy="0" r="7" fill="none" stroke="#1d2b33" stroke-width="2.4"/><path d="M9 0L-4 0" stroke="#1d2b33" stroke-width="2.4"/>' : ''}</g>`;
    return leg(o.F, 1) + arm(o.B, 1) + ln([H, up(78)], sh, 42) + ln([up(82), Nk], SK2, 15) + `<circle cx="${f(H[0])}" cy="${f(H[1])}" r="20" fill="${pt}"/>` + head + leg(o.N, 0) + arm(o.A, 0);
  }
  /* persone inventate */
  const P_ = { giu: { c: '#c97a4f', c2: '#a5603c', hair: '#6b3f26', long: 1, p: '#2f3f55', p2: '#243247' }, mar: { c: '#7d6bb0', c2: '#655694', hair: '#8a6a4a', long: 1 }, ugo: { c: '#4f7fa3', c2: '#3f6785', hair: '#d9dcdf', gl: 1 }, ros: { c: '#a3506a', c2: '#833f55', hair: '#a8a4a0', long: 1 }, pao: { c: '#5c8a4f', c2: '#496f3f', hair: '#4a3a30' }, tom: { c: '#e0a53a', c2: '#bd8a2c', hair: '#7a5230' }, nur: { c: '#2f9d8f', c2: '#247f74', p: '#eef3f4', p2: '#cfdadd', hair: '#3a2a22' } };

  /* ---------- persona di fronte: la gamba d'appoggio è a sinistra nella figura (la sua destra). d piegamento · k ginocchio in dentro · b bacino che cade · l busto · two due piedi ---------- */
  function front(x, y, s, o = {}) {
    const d = o.d || 0, two = o.two, k = o.k || 0, b = o.b || 0, fx = two ? -44 : -14, Hy = -212 + 66 * d, pw = 27, Rr = rad(b), hR = [-pw * Math.cos(Rr), Hy - pw * Math.sin(Rr)], hL = [pw * Math.cos(Rr), Hy + pw * Math.sin(Rr)], c = o.c || {}, sh = c.c || '#c97a4f', pt = c.p || '#2f3f55', bad = C.no;
    const ft = (a, sg, fl) => `<g transform="translate(${f(a[0])} ${f(a[1])}) scale(${sg} 1)"><path d="M-12 -4C-14 10 -24 16 -24 26H${fl ? 30 : 20}C${fl ? 30 : 20} ${fl ? 16 : 12} 12 8 12 -4Z" fill="${SK}" stroke="${SK3}" stroke-width="2"/><path d="M-16 26v-6M-7 26v-7M2 26v-7" stroke="${SK3}" stroke-width="2"/></g>`;
    const aR = [fx, -26], kR = [mix(hR[0], aR[0], .5) - 5 * d + k + (two ? -10 * d : 0), mix(hR[1], aR[1], .49)]; let g = '', aL, kL;
    if (two) { aL = [44, -26]; kL = [mix(hL[0], 44, .5) + 5 * d - k + 10 * d, mix(hL[1], -26, .49)]; } else { kL = [hL[0] + 8, hL[1] + 88 - 18 * d]; aL = [kL[0] + 2, kL[1] + 20]; g += ln([kL, aL], SK2, 21) + `<ellipse cx="${f(aL[0])}" cy="${f(aL[1] + 14)}" rx="12" ry="17" fill="${SK2}" stroke="${SK3}" stroke-width="2"/>`; }
    const ll = (h, kn, a) => (a ? ln([kn, a], SK, 22) : '') + ln([h, kn], SK, 27) + ln([h, [mix(h[0], kn[0], .55), mix(h[1], kn[1], .55)]], pt, 36);
    g += ll(hR, kR, aR) + ll(hL, kL, two ? aL : null) + ft(aR, 1, o.flat) + (two ? ft(aL, -1, o.flat) : '');
    const kc = (p, z) => `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="11" fill="${SK2}" stroke="${z ? bad : C.ok}" stroke-width="4"/>`; g += kc(kR, k > 12) + (two ? kc(kL, k > 12) : `<circle cx="${f(kL[0])}" cy="${f(kL[1])}" r="10" fill="${SK2}"/>`);
    if (o.plumb) { g += `<path d="M${f(kR[0])} ${f(kR[1])}V4" stroke="${k > 12 ? bad : C.ok}" stroke-width="3.5" stroke-dasharray="7 6"/>`; if (two) g += `<path d="M${f(kL[0])} ${f(kL[1])}V4" stroke="${k > 12 ? bad : C.ok}" stroke-width="3.5" stroke-dasharray="7 6"/>`; }
    const l = rad(o.l || 0), up = q => [Math.sin(l) * -q, Hy - Math.cos(l) * q], N = up(80), W = -1; g += ln([hR, hL], pt, 36) + ln([up(14), up(60)], sh, 54) + ln([up(74), up(92)], SK2, 16);
    const hd = up(116); const ar = (sg) => { const s0 = [up(66)[0] + sg * 26, up(66)[1]]; return o.arms ? ln([s0, [s0[0] + sg * 46, s0[1] + 14], [s0[0] + sg * 88, s0[1] + 4]], SK, 15) + ln([s0, [s0[0] + sg * 24, s0[1] + 8]], sh, 21) : ln([s0, [s0[0] + sg * 22, s0[1] + 34], [sg * 30 + up(16)[0], up(14)[1]]], SK, 15) + ln([s0, [s0[0] + sg * 13, s0[1] + 24]], sh, 21); }; g += ar(-1) + ar(1);
    g += `<g transform="translate(${f(hd[0])} ${f(hd[1])}) rotate(${f(-(o.l || 0))})"><ellipse rx="22" ry="27" fill="${c.hair || '#6b3f26'}" cy="-4"/><ellipse rx="19" ry="23" cy="2" fill="${SK}"/><path d="M-21 -4C-18 -34 18 -34 21 -4C8 -16 -8 -16 -21 -4Z" fill="${c.hair || '#6b3f26'}"/><circle cx="-7" cy="1" r="2.4" fill="#2b211d"/><circle cx="7" cy="1" r="2.4" fill="#2b211d"/><path d="M-6 12q6 4 12 0" stroke="#7a4a3a" stroke-width="2.4" fill="none"/></g>`;
    if (o.pel) g += ln([[hR[0] * 1.7, Hy - pw * 1.7 * Math.sin(Rr)], [hL[0] * 1.7, Hy + pw * 1.7 * Math.sin(Rr)]], b > 4 ? bad : C.ok, 5);
    return `<g transform="translate(${x} ${y}) scale(${s})">${g}</g>`;
  }

  /* ---------- oggetti ---------- */
  const wall = x => `<rect x="${x}" y="0" width="${860 - x}" height="${G}" fill="#3b5361"/><path d="M${x} 0V${G}" stroke="#0f1b22" stroke-width="4"/>`;
  const step = (x, w = 190, h = 44) => `<rect x="${x}" y="${G - h}" width="${w}" height="${h}" fill="#8a6a48" stroke="#5f4730" stroke-width="4"/><rect x="${x}" y="${G - h}" width="${w}" height="9" fill="#b08a60"/>`;
  const pad = (x, w = 150) => `<rect x="${x}" y="${G - 26}" width="${w}" height="26" rx="8" fill="#5b7fb5" stroke="#2f4a75" stroke-width="3"/>`;
  const shoeP = (x, y, k, o = {}) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-92 34V-34Q-90 -52 -72 -48L-40 -42Q4 4 66 12Q96 16 96 34Z" fill="${o.bad ? '#6b4a44' : SH}" stroke="#9fb7cc" stroke-width="3"/><path d="M-96 34H98V${o.thin ? 40 : 50}H-96Z" fill="#e8e3d8"/>${o.thin ? '' : `<path d="M-92 -30Q-98 0 -92 34H-66V-46" fill="${o.bad ? '#6b4a44' : '#28405a'}"/>`}<path d="M-34 -28l26 -12M-18 -12l26 -12M0 2l26 -12" stroke="#e8e3d8" stroke-width="7" stroke-linecap="round"/></g>`;
  const meter = (x, y, w, v, c, n) => txt(x, y - 8, n, 'start', 17) + `<rect x="${x}" y="${y}" width="${w}" height="20" rx="7" fill="#0f1b22"/><rect x="${x}" y="${y}" width="${f(w * Math.max(.02, Math.min(1, v)))}" height="20" rx="7" fill="${c}"/>`;
  const list = (x, y, w, L, z = 19, c = C.hi, h = 54, gp = 12) => L.map((s, i) => box(x, y + i * (h + gp), w, h, s, '#1c2f3a', Array.isArray(c) ? c[i] : c, z)).join('');
  /* ingrandisce attorno al pavimento, sul punto x */
  const Z = (s, x, g) => `<g transform="translate(${f(x - x * s)} ${f(G - G * s)}) scale(${s})">${g}</g>`;
  const half = (l, r, a, b) => `<!--b--><rect width="860" height="60" fill="#132028"/><path d="M430 0V${G}" stroke="#0f1b22" stroke-width="5"/>` + tick(40, 34, l) + txt(66, 41, a, 'start', 19) + tick(470, 34, r) + txt(496, 41, b, 'start', 19) + '<!--e-->';
  return { Z, half, T, C, G, f, rad, rot, mix, ln, path, S, strip, title, txt, lab, tick, badge, arrow, box, chair, say, win, table, side, nav, rear, pair, footprint, top, bod, front, P_, wall, step, pad, shoeP, meter, list, SK, SK2, SK3 };
})();

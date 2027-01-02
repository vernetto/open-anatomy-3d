/* Il circuito in numeri: gittata, pressioni, portate. Nessun disegno qui: si prova anche in node (tests/flow.mjs).
   Tre tipi di numeri, sempre distinti a schermo: «misurato» (con fonte), «di testo» (tipico, con fonte), «modello» (calcolato qui).
   - Portate degli organi a riposo e sotto sforzo: OpenStax A&P 2e, tabella 20.3. Il totale è la gittata.
   - Divisione dentro l'addome: proporzioni ICRP 89. Divisione dell'encefalo: Zarrinkoob 2015. Le altre divisioni (arti, tronco, pelle) sono stime nostre, dichiarate.
   - Equilibrio: ritorno venoso = (pressione media di riempimento − atrio destro) / resistenza; gittata = frequenza × volume di eiezione; portata di ogni organo = (media − atrio destro) × conduttanza.
   - Altezza: 0,776 mmHg per ogni centimetro di sangue, contati dall'atrio destro. */
'use strict';
const ORG = { mus: 'Muscoli|Muscles', cor: 'Cuore|Heart', enc: 'Encefalo|Brain', cut: 'Pelle|Skin', ren: 'Reni|Kidneys', spl: 'Intestino, fegato, milza|Gut, liver, spleen', alt: 'Altri (ossa, grasso, bronchi, tiroide)|Others (bone, fat, bronchi, thyroid)' };
const OCOL = { mus: '#e0705f', cor: '#ff9f5a', enc: '#c9a2ff', cut: '#f4d35e', ren: '#6fd3ff', spl: '#9be37a', alt: '#9fb0bb' };
/* mL/min; MAP e CVP sotto sforzo e la loro crescita sono scelte del modello */
const EXO = [{ f: { mus: 1200, cor: 250, enc: 750, cut: 500, ren: 1100, spl: 1400, alt: 600 }, hr: 72, map: 93, cvp: 3, pp: 1, pw: 9, pvr: .9 }, { f: { mus: 4500, cor: 350, enc: 750, cut: 1500, ren: 900, spl: 1100, alt: 400 }, hr: 110, map: 99, cvp: 3.5, pp: 1.9, pw: 11, pvr: .88 }, { f: { mus: 12500, cor: 750, enc: 750, cut: 1900, ren: 600, spl: 600, alt: 400 }, hr: 180, map: 107, cvp: 4, pp: 2.8, pw: 14, pvr: .74 }];
/* letti capillari: [organo, parte, arteria, vena, lato unico?]. Parti a riposo; sotto sforzo cambia solo la quota delle gambe */
const LEG = [['dfa', 'dfv', .4], ['cfa', 'dfv', .08], ['fem', 'fev', .32], ['gen', 'pov', .03], ['ata', 'atv', .04], ['pta', 'ptv', .07], ['fib', 'fiv', .03], ['pop', 'pov', .03]], ARM = [['axa', 'axv', .15], ['sbs', 'axv', .15], ['bra', 'brv', .1], ['dbr', 'brv', .2], ['rad', 'rav', .12], ['uln', 'ulv', .15], ['aio', 'ulv', .13]], TRK = [['sgl', 'iiv', .12], ['igl', 'iiv', .12], ['oba', 'iiv', .03], ['pia', 'azy', .28], ['lum', 'luv', .17], ['ita', 'itv', .1], ['tct', 'ejv', .08], ['iea', 'eiv', .05], ['iph', 'ivc', .05, 1]];
const beds = (ex = 0) => { const q = [[.38, .12, .5], [.62, .08, .3], [.75, .07, .18]][ex], B = []; const put = (o, L, k = 1) => L.forEach(([a, v, f, m, up]) => B.push({ o, a, v, f: f * k, m: !!m, up })); put('mus', LEG, q[0]); put('mus', ARM, q[1]); put('mus', TRK, q[2]);
  put('cor', [['lad', 'gcv', .42, 1], ['lcx', 'gcv', .23, 1], ['rca', 'mcv', .35, 1]]);
  put('enc', [['mca', 'sss', .3], ['mca', 'cav', .12], ['aca', 'sss', .12], ['aca', 'srs', .12], ['oph', 'cav', .04], ['ica', 'cav', .02], ['pca', 'srs', .08], ['pca', 'sts', .08], ['cba', 'sts', .04, 0, 'bar'], ['cba', 'sts', .05, 0, 'vta'], ['vta', 'sts', .03]]);
  put('cut', [['fac', 'fcv', .075], ['sta', 'rmv', .075], ['occ', 'ejv', .05], ['max', 'rmv', .05], ['dga', 'dvh', .11], ['rad', 'cev', .033], ['uln', 'bsv', .033], ['bra', 'bsv', .044], ['dpe', 'dva', .017], ['pla', 'plv', .095], ['fem', 'gsv', .098], ['pop', 'ssv', .07], ['pia', 'azy', .125], ['ita', 'itv', .05], ['iea', 'gsv', .025], ['lum', 'luv', .05]]);
  put('ren', [['ren', 'rev', 1]]);
  put('spl', [['hpa', 'hev', 6.5, 1], ['lga', 'lgv', .5, 1], ['sga', 'gev', .25, 'l'], ['gda', 'gev', .25, 'r'], ['sga', 'spv', 3.5, 1], ['gda', 'smv', .5, 1], ['sma', 'smv', 10, 1], ['col', 'smv', 1.4, 1], ['ico', 'smv', .8, 1], ['lco', 'imv', 1, 1], ['sgm', 'imv', .5, 1], ['sra', 'imv', .3, 1]], 1 / 25.5);
  put('alt', [['sth', 'ijv', .08], ['tct', 'bcv', .065], ['lin', 'ijv', .03], ['max', 'rmv', .05], ['mma', 'rmv', .02], ['ath', 'azy', .24, 1], ['iia', 'iiv', .08], ['pua', 'iiv', .03], ['tea', 'tev', .01], ['iph', 'rev', .03, 'l'], ['fem', 'fev', .06], ['pop', 'pov', .04], ['bra', 'brv', .04], ['pia', 'azy', .12], ['lum', 'luv', .105]]); return B; };
/* genitore di un vaso sul lato s; anche per le vene (dove si scarica) */
const upOf = (id, s, over) => { const L = VS[id].pa.split(' '); if (over && L.includes(over)) return over; for (const x of L) { const [a, b] = x.split(':'); if (b && a === s) return b; } return L[0].split(':').pop(); };
const ENDS = { LV: 1, RV: 1, RA: 1, LA: 1, LIV: 1 };
const chain = (id, s, over) => { const r = []; let k = id; while (k && !ENDS[k]) { r.push(k); k = upOf(k, s, k === id ? over : 0); } return r; };
const KH = .776, HR_ = 1.295; /* mmHg per cm; altezza dell'atrio destro nel modello (m) */
const POS = { sup: 'Sdraiato|Lying down', sit: 'Seduto|Sitting', std: 'In piedi, fermo|Standing still', wal: 'In cammino|Walking' };
const S0 = { pos: 'sup', ex: 0, bl: 0, r: 1, e: 1, rf: 1 };
/* tutto il circolo in equilibrio, dato lo stato */
function solve(st = {}) { const s = { ...S0, ...st }, b = EXO[s.ex], F0 = Object.values(b.f).reduce((a, x) => a + x, 0), dP = b.map - b.cvp, G = {}; for (const o in b.f) G[o] = b.f[o] / dP;
  const C = 200, rv0 = .776 * Math.pow(5800 / F0, .6), pm0 = b.cvp + F0 / 1000 * rv0, pool = { sup: 0, sit: 300, std: 560, wal: 170 }[s.pos], sv0 = F0 / b.hr, pre = p => 1 - Math.exp(-(p + 4) / 5), W = { mus: 1, cut: 1.7, ren: .9, spl: 1.1, alt: .8 };
  let t = 0, P = b.cvp, map = b.map, co = F0, hr = b.hr, g = { ...G };
  const sol = tt => { const up = Math.max(0, tt), hh = b.hr + (tt > 0 ? (185 - b.hr) * .62 * tt : 26 * tt), R = o => s.r * (1 + W[o] * 1.1 * up + .25 * Math.min(0, tt)), pms = pm0 - (s.bl + pool) / C + 520 * up / C; let m = map, pr, q;
    for (let i = 0; i < 60; i++) { for (const o in G) g[o] = o === 'enc' ? b.f.enc * Math.min(1, Math.max(0, m - 12) / 48) / Math.max(5, m - P) : o === 'cor' ? b.f.cor * Math.min(1, Math.max(0, m - 8) / 52) * Math.max(.5, hh * m / (b.hr * b.map)) / Math.max(5, m - P) : G[o] / R(o); const Gs = Object.values(g).reduce((a, x) => a + x, 0), cof = p => hh * sv0 * pre(p) / pre(b.cvp) * s.e * (1 + .3 * up) * Math.max(.6, Math.min(1.25, 1 - .0035 * (m - b.map))), vr = p => Math.max(0, pms - p) / rv0 * 1000; let lo = -3.9, hi = 20; for (let k = 0; k < 34; k++) { const x = (lo + hi) / 2; cof(x) < vr(x) ? lo = x : hi = x; } pr = (lo + hi) / 2; q = vr(pr); P = pr; m += .5 * (pr + q / Gs - m); } return { m, q, pr, hh }; };
  if (s.rf) { let lo = -1, hi = 1; for (let k = 0; k < 26; k++) { const x = (lo + hi) / 2, r = sol(x), want = Math.max(-1, Math.min(1, (b.map - r.m) / 20)); x < want ? lo = x : hi = x; } t = (lo + hi) / 2; } const r = sol(t); map = r.m; co = r.q; P = r.pr; hr = r.hh;
  const k = (map - P), fl = {}; let sum = 0; for (const o in g) { fl[o] = g[o] * k; sum += fl[o]; } for (const o in fl) fl[o] *= co / sum; /* toglie il resto numerico */
  const sv = co / hr, pp = 40 * b.pp * sv / sv0 * Math.sqrt(Math.max(.2, map / b.map)), pw = Math.max(2, b.pw + (P - b.cvp) * .9 + (1 - s.e) * 14), pa = pw + b.pvr * co / 1000, pf = pp / 40 * 17;
  return { ...s, co, hr, sv, map, sys: map + pp * 2 / 3, dia: map - pp / 3, cvp: P, tone: t, fl, tpr: k / (co / 1000), pw, pam: pa, pas: pa + pf * .6, pad: Math.max(pw, pa - pf * .4), por: P + 1 + 4.5 * (fl.spl * 19 / 25.5) / (1400 * 19 / 25.5), bed: split(fl, s), b }; }
/* portata di ogni vaso, per lato: somma dei letti a valle (arterie) o a monte (vene) */
function split(fl, s) { const A = {}, add = (k, q, f) => { (A[k] ||= { r: 0, l: 0, m: 0 })[q] += f; }, phi = { sup: .05, sit: .45, std: .7, wal: .7 }[s.pos]; const paired = k => PAIR.has(k);
  const run = (c, q, f) => c.forEach(k => add(k, paired(k) && q !== 'm' ? q : 'm', f));
  for (const d of beds(s.ex)) { const f = fl[d.o] * d.f; for (const q of d.m === true || d.m === 1 ? ['m'] : typeof d.m === 'string' ? [d.m] : ['r', 'l']) { const x = q === 'm' || typeof d.m === 'string' ? f : f / 2; run(chain(d.a, q, d.up), q, x); const v = chain(d.v, q); if (v[v.length - 1] === 'por') v.push('hev', 'ivc'); const i = v.indexOf('ijv'); if (d.o === 'enc' && i > 0) { run(v, q, x * (1 - phi)); run([...v.slice(0, i), 'vve', ...v.slice(i + 1)], q, x * phi); } else run(v, q, x); } }
  const co = Object.values(fl).reduce((a, x) => a + x, 0); for (const k of ['ptr']) add(k, 'm', co); for (const k of ['pda', 'plb', 'pvi', 'pvs']) { add(k, 'r', co * .55); add(k, 'l', co * .45); } return A; }
/* pezzi unici del modello ma doppi nel corpo no: PAIR = vasi con destro e sinistro */
const PAIR = new Set('pda plb pvi pvs cca eca sth lin fac sta max mma occ ica oph mca aca pco vta cba pca sub tct ita pia axa sbs bra dbr rad uln aio spa dpa dga ren lum tea cia iia sgl igl pua oba eia iea fem dfa cfa pop gen ata dpe pta fib pla bcv ijv ejv fcv rmv vve sts cav itv scv axv brv bsv cev mcu rav ulv dvh rev luv tev gev civ iiv eiv fev dfv pov atv ptv fiv plv gsv ssv dva'.split(' '));
const flowOf = (R, id) => { const q = R.bed[id]; if (!q) return null; return PAIR.has(id) ? { r: q.r + q.m / 2, l: q.l + q.m / 2, t: q.r + q.l + q.m } : { t: q.r + q.l + q.m }; };
/* ---------- pressione in un punto: specie k, distanza dal cuore d (m), raggio r (mm), altezza y (m) ---------- */
const slope = (k, r) => k === 'a' ? 2 + 9 * Math.exp(-r / .8) : k === 'v' ? 3.5 + 6 * Math.exp(-r / .8) : k === 'po' ? 2.5 : k === 'pa' ? 8 : 5;
const high = (pos, y) => pos === 'sup' ? 0 : ((pos === 'sit' ? (y > .86 ? y : y > .46 ? .86 : y + .4) : y) - HR_) * 100; /* cm sopra l'atrio */
const pBase = (R, k) => k === 'a' ? R.map : k === 'v' ? R.cvp : k === 'po' ? R.por : k === 'pa' ? R.pam : R.pw;
function press(R, k, d, r, y) { const h = high(R.pos, y) * KH; let p; if (k === 'a') p = R.map - slope(k, r) * d * R.map / 93 - h; else if (k === 'pa') p = R.pam - slope(k, r) * d - h; else if (k === 'pv') p = R.pw + slope(k, r) * d - h; else { p = pBase(R, k) + slope(k, r) * d; if (R.pos === 'wal' && y < .86 && k === 'v') p += -h * .2; else p -= h; if (k === 'v' && R.pos !== 'sup' && y > HR_ + .02) p = y > 1.57 ? -KH * (y - 1.57) * 100 : Math.max(0, p); } return p; }
/* ---------- il circuito a tappe, per il grafico ---------- */
const CIR = [['Aorta|Aorta', 2.5, 100], ['Arterie|Arteries', 20, 96], ['Arteriole|Arterioles', 40, 60], ['Capillari|Capillaries', 2500, 22], ['Venule|Venules', 250, 13], ['Vene|Veins', 80, 7], ['Vene cave|Venae cavae', 8, 3]]; /* area totale in cm² (Guyton-Hall, cap. 14), pressione media indicativa a metà tratto */
const circuit = R => { const a = R.map, v = R.cvp, k = x => v + (a - v) * x; return CIR.map(([n, ar], i) => ({ n, ar, v: R.co / 60 / ar, p: k([1, .955, .6, .2, .1, .045, 0][i]) })); };

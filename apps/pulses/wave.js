/* Ritmi, battiti e onde del polso: funzioni pure, senza pagina. Tutti i numeri che il modulo mostra (frequenza, conteggi, deficit) si contano su questi battiti, non sono scritti a mano.
   Le onde sono DISEGNI DIDATTICI: forma, ampiezza e ritardi sono scelti per far vedere la differenza, non vengono da registrazioni.
   Battito = { t: istante del QRS (s), sv: getto relativo 0–1,2, w: QRS largo, k: 'n' normale, 'v' extrasistole } */
'use strict';
const PW = (() => {
  const RESP = 4.2, DUR = 252, FELT = .42;   // respiro di 4,2 s (14 al minuto); 252 s = 60 respiri, poi si ricomincia; sotto FELT il getto non dà un polso che si senta
  const rng = s => { s = (s * 7919 + 13) % 2147483647 || 1; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
  const fill = rr => Math.max(.05, Math.min(1.2, 1.12 * (1 - Math.exp(-(rr - .2) / .25))));   // più lungo il riempimento, più grande il getto
  const R = {
    sin: 'ritmo sinusale regolare|regular sinus rhythm', resp: 'aritmia sinusale respiratoria|respiratory sinus arrhythmia', af: 'fibrillazione atriale|atrial fibrillation', flu: 'flutter atriale con conduzione 2:1|atrial flutter with 2:1 conduction',
    pvc: 'extrasistoli ventricolari isolate|isolated ventricular ectopics', big: 'bigeminismo ventricolare|ventricular bigeminy', wen: 'blocco AV di secondo grado, Wenckebach 4:3|second-degree AV block, Wenckebach 4:3', two: 'blocco AV 2:1|2:1 AV block', av3: 'blocco AV completo|complete AV block',
    svt: 'tachicardia sopraventricolare|supraventricular tachycardia', vt: 'tachicardia ventricolare|ventricular tachycardia', alt: 'ritmo sinusale con getto alternante|sinus rhythm with alternating stroke volume', pac: 'ritmo da pacemaker, con cattura|paced rhythm with capture', pnc: 'pacemaker che perde la cattura|pacemaker losing capture',
    pea: 'attività elettrica senza polso|pulseless electrical activity', vf: 'fibrillazione ventricolare|ventricular fibrillation', asy: 'asistolia|asystole'
  };
  /* hr = frequenza dei ventricoli secondo l'ECG (per il pacemaker: frequenza degli stimoli) */
  function gen(r, hr, seed = 1) {
    const q = rng(seed), b = [], ps = [], sp = [], T = DUR, RR = 60 / hr; let t = .35;
    const push = (x, sv, o = {}) => b.push({ t: x, sv, k: 'n', ...o });
    if (r === 'asy' || r === 'vf') return { b, ps, sp };
    if (r === 'af') { const g = () => (q() + q() + q() + q() - 2) * 1.73; while (t < T - .2) { const rr = Math.max(.27, RR * Math.exp(.25 * g() - .031)); push(t, fill(b.length ? t - b[b.length - 1].t : rr)); t += rr; } }
    else if (r === 'pvc') { let n = 4; while (t < T - .4) { push(t, 1); ps.push(t - .16); if (--n === 0) { push(t + RR * .5, .28, { k: 'v', w: 1 }); t += 2 * RR; if (t < T - .4) { push(t, 1.15); ps.push(t - .16); t += RR; } n = 3 + Math.floor(q() * 7); } else t += RR * (1 + (q() - .5) * .03); } }
    else if (r === 'big') { while (t < T - RR * 2) { push(t, 1.1); ps.push(t - .16); push(t + RR * .72, .26, { k: 'v', w: 1 }); t += 2 * RR; } }
    else if (r === 'wen') { const A = RR * .75, pr = [.18, .29, .35]; while (t < T - 4 * A) { for (let i = 0; i < 4; i++) { ps.push(t + i * A - .18); if (i < 3) push(t + i * A + pr[i] - .18, b.length && !i ? 1.1 : .96); } t += 4 * A; } }
    else if (r === 'two') { while (t < T - .5) { push(t, 1.15); ps.push(t - .16, t - .16 + RR / 2); t += RR; } }
    else if (r === 'av3') { while (t < T - .4) { push(t, 1.15, { w: hr < 38 ? 1 : 0 }); t += RR; } for (let p = .1; p < T; p += .8) ps.push(p); for (const x of b) { const d = Math.min(...ps.map(p => x.t - p).filter(v => v >= 0)); x.sv = d > .08 && d < .24 ? 1.2 : 1; } }
    else if (r === 'pac' || r === 'pnc') { let i = 0; while (t < T - .3) { sp.push(t - .03); if (r === 'pac' || ![4, 5, 9, 12, 13, 14].includes(i % 16)) push(t, 1, { w: 1 }); i++; t += RR; } }
    else { let i = 0; while (t < T - Math.min(RR, .5) * .8) { const jit = r === 'sin' || r === 'alt' ? 1 + (q() - .5) * .03 : 1, rr = r === 'resp' ? RR * (1 - .17 * Math.sin(2 * Math.PI * t / RESP)) : RR * jit; push(t, r === 'pea' ? 0 : r === 'alt' ? (i % 2 ? .6 : 1.05) : r === 'svt' ? .62 : r === 'vt' ? .5 : r === 'flu' ? .8 : hr > 130 ? .8 : 1, { w: r === 'vt' || r === 'pea' ? 1 : 0 }); if (!/svt|vt|flu|pea/.test(r)) ps.push(t - .16); i++; t += rr; } }
    return { b, ps, sp };
  }
  const g = (x, m, a, b) => Math.exp(-(((x - m) / (x < m ? a : b)) ** 2));
  /* forme dell'onda: x = secondi dall'inizio dell'onda */
  const SH = {
    nor: ['normale|normal', x => g(x, .12, .055, .11) + .34 * g(x, .34, .05, .13)], big: ['ampio e scoccante|bounding, collapsing', x => 1.42 * g(x, .09, .036, .085) + .1 * g(x, .33, .05, .1)], thr: ['filiforme|thready', x => .38 * g(x, .1, .042, .085)],
    tar: ['piccolo e tardivo|small and late (parvus et tardus)', x => .5 * g(x, .25, .13, .15)], bis: ['bisferiens: due picchi in sistole|bisferiens: two systolic peaks', x => 1.15 * g(x, .09, .04, .05) + 1.02 * g(x, .24, .05, .085)], dic: ['dicroto: un picco in sistole e uno in diastole|dicrotic: one systolic and one diastolic peak', x => .72 * g(x, .1, .045, .08) + .5 * g(x, .42, .055, .1)],
    jer: ['a scatto|jerky', x => 1.05 * g(x, .065, .028, .05) + .5 * g(x, .22, .06, .08)]
  };
  const make = (p = {}) => { const s = { r: 'sin', hr: 72, sh: 'nor', amp: 1, dep: 0, at: {}, late: {}, seed: 1, ...p }; Object.assign(s, gen(s.r, s.hr, s.seed)); return s; };
  const insp = t => Math.sin(2 * Math.PI * t / RESP);   // > 0 = inspirazione
  /* ampiezza in una sede ('rad.l'): valore per la sede con il lato, per la sede, altrimenti 1 */
  const amp = (s, k = 'rad.r') => { const a = s.at[k] ?? s.at[k.split('.')[0]] ?? 1; return a * s.amp; };
  /* ritardo dell'onda dal QRS, in secondi: stima didattica = 0,10 s (eiezione) + distanza dal cuore / 8 m al secondo; più l'eventuale ritardo della malattia */
  const DIST = { car: .22, temp: .36, fac: .3, sub: .2, axi: .32, brm: .42, bra: .5, rad: .74, snf: .77, uln: .74, aor: .42, fem: .58, pop: .98, tib: 1.38, ped: 1.44, ata: 1.36, api: 0 };
  const delay = (s, k = 'rad.r') => { const q = k.split('.')[0]; return (q === 'api' ? .02 : .1 + (DIST[q] || .6) / 8) + (s.late[k] ?? s.late[q] ?? 0); };
  const last = (s, t) => { const b = s.b; let lo = 0, hi = b.length; while (lo < hi) { const m = lo + hi >> 1; if (b[m].t <= t) lo = m + 1; else hi = m; } return lo - 1; };
  const mod = t => ((t % DUR) + DUR) % DUR;
  const gain = (s, x) => x.sv * (1 - s.dep * Math.max(0, insp(x.t)));
  const felt = (s, x) => gain(s, x) >= FELT;
  /* altezza dell'onda del polso nella sede k all'istante t */
  function pulse(s, k, t) { t = mod(t); const a = amp(s, k), d = delay(s, k), f = SH[s.shAt && s.shAt[k.split('.')[0]] || s.sh][1]; if (!a) return 0; let y = 0; for (let i = last(s, t - d), n = 0; i >= 0 && n < 3; i--, n++) { const x = t - d - s.b[i].t; if (x > 1) break; const v = gain(s, s.b[i]); y += f(x) * (v < FELT ? v * .25 : v); } return y * a; }
  function ecg(s, t) { t = mod(t); let y = 0; const near = (a, w) => a.filter(x => Math.abs((x.t ?? x) - t) < w);
    if (s.r === 'vf') return .42 * Math.sin(t * 31 + 1.7 * Math.sin(t * 3.1)) * (.6 + .4 * Math.sin(t * 2.3)) + .2 * Math.sin(t * 47 + Math.sin(t * 5)); if (s.r === 'asy') return .015 * Math.sin(t * 2);
    if (s.r === 'af') y += .045 * Math.sin(t * 41 + 2 * Math.sin(t * 2.7)) + .035 * Math.sin(t * 57 + Math.sin(t * 4.1)); if (s.r === 'flu') { const f = (t - .35) * s.hr / 30; y += .2 * (.5 - (f - Math.floor(f))); }
    for (const p of near(s.ps, .12)) y += .14 * g(t, p, .035, .035);
    for (const x of near(s.b, .6)) { const d = t - x.t; y += x.w ? -.18 * g(d, -.05, .02, .02) + (x.k === 'v' ? 1.15 : .95) * g(d, 0, .034, .042) - .32 * g(d, .26, .07, .07) : -.1 * g(d, -.028, .009, .009) + g(d, 0, .011, .011) - .2 * g(d, .028, .011, .011) + .24 * g(d, .25, .06, .045); }
    for (const p of s.sp) if (Math.abs(t - p) < .006) y += .9; return y; }
  const inWin = (b, a, w) => { let n = 0; for (const x of b) { const d = mod(x.t - a); if (d < w) n++; } return n; };
  /* battiti che si sentono al polso / al cuore in una finestra di w secondi a partire da t0 (tempo dell'ECG) */
  const count = (s, t0, w, heart) => inWin(heart ? s.b : s.b.filter(x => felt(s, x)), t0, w);
  const rate = (s, heart) => Math.round((heart ? s.b : s.b.filter(x => felt(s, x))).length / DUR * 60);
  /* errore medio del conteggio di w secondi portato al minuto, su tutti gli inizi possibili (uno al secondo) */
  const err = (s, w, heart) => { const r = (heart ? s.b : s.b.filter(x => felt(s, x))).length / DUR * 60; let e = 0, m = 0; for (let a = 0; a < 240; a++) { const d = Math.abs(count(s, a, w, heart) * 60 / w - r); e += d; m = Math.max(m, d); } return [e / 240, m]; };
  const grade = a => a < .1 ? 0 : a < .62 ? 1 : a < 1.2 ? 2 : 3;   // scala 0–3 usata dal modulo
  const PEAK = {}; for (const k in SH) { let m = 0; for (let x = 0; x < .8; x += .005) m = Math.max(m, SH[k][1](x)); PEAK[k] = m; }
  const gradeAt = (s, k) => s.r === 'vf' || s.r === 'asy' || s.r === 'pea' ? 0 : grade(amp(s, k) * PEAK[s.sh]);
  return { RESP, DUR, FELT, R, SH, PEAK, make, gen, insp, amp, delay, pulse, ecg, count, rate, err, felt, gain, grade, gradeAt, mod, last };
})();
if (typeof module !== 'undefined') module.exports = PW;

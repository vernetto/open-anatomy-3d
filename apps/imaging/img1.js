/* Immagini dimostrative 1: TC, RM, radiografia, ecografia, eco-color-Doppler.
   Ogni metodica ha un "motore" fisico semplificato: valori di Hounsfield per la TC, equazioni del segnale (T1, T2, PD, ADC)
   per la RM, somma delle attenuazioni lungo il raggio per la radiografia, eco, attenuazione e impedenza per l'ecografia,
   campo di velocità e scala di Nyquist per il Doppler. Le figure sono schematiche e didattiche, non anatomia esatta. */
'use strict';
const VIEW = {}, IMG = {};
/* nomi dei tessuti per la lettura al tocco */
const TN = {
  air: ['Aria', 'Air'], scalp: ['Cuoio capelluto e tessuti molli', 'Scalp and soft tissue'], bone: ['Osso corticale', 'Cortical bone'], diploe: ['Diploe (osso spugnoso della teca)', 'Diploë (spongy bone of the skull)'],
  csf: ['Liquor', 'Cerebrospinal fluid'], gm: ['Sostanza grigia (corteccia)', 'Grey matter (cortex)'], wm: ['Sostanza bianca', 'White matter'], deep: ['Nuclei della base / talamo', 'Basal ganglia / thalamus'],
  blood: ['Sangue coagulato (emorragia acuta)', 'Clotted blood (acute haemorrhage)'], edema: ['Edema', 'Oedema'], calc: ['Calcificazione fisiologica', 'Physiological calcification'], sinus: ['Seno venoso', 'Venous sinus'],
  ischg: ['Corteccia ischemica', 'Ischaemic cortex'], ischw: ['Sostanza bianca ischemica', 'Ischaemic white matter'], ms: ['Placca di demielinizzazione', 'Demyelinating plaque'], msA: ['Placca attiva (barriera alterata)', 'Active plaque (leaky barrier)'],
  trim: ['Parete del tumore che capta il contrasto', 'Enhancing tumour wall'], tnec: ['Necrosi al centro del tumore', 'Necrotic tumour centre'],
  fat: ['Grasso', 'Fat'], mus: ['Muscolo', 'Muscle'], lung: ['Polmone aerato', 'Aerated lung'], vess: ['Vaso polmonare', 'Pulmonary vessel'], art: ['Arteria (aorta o polmonare)', 'Artery (aorta or pulmonary)'],
  svc: ['Vena cava superiore', 'Superior vena cava'], marrow: ['Osso spugnoso (midollo)', 'Spongy bone (marrow)'], bron: ['Bronco principale', 'Main bronchus'], eso: ['Esofago', 'Oesophagus'],
  nod: ['Nodulo polmonare', 'Lung nodule'], ptx: ['Aria nel cavo pleurico (pneumotorace)', 'Air in the pleural space (pneumothorax)'], emb: ['Trombo nell\'arteria polmonare (embolia)', 'Clot in the pulmonary artery (embolism)'],
  liver: ['Fegato', 'Liver'], bile: ['Bile (colecisti)', 'Bile (gallbladder)'], gbw: ['Parete della colecisti', 'Gallbladder wall'], stone: ['Calcolo', 'Stone'], soft: ['Tessuti molli', 'Soft tissue'],
  urine: ['Urina (vescica)', 'Urine (bladder)'], bladw: ['Parete vescicale', 'Bladder wall'], bowel: ['Ansa intestinale con gas', 'Bowel loop with gas'], fluid: ['Liquido libero', 'Free fluid'],
  kid: ['Corticale del rene', 'Renal cortex'], rsin: ['Seno renale (grasso)', 'Renal sinus (fat)'], vw: ['Parete del vaso', 'Vessel wall'], pv: ['Vena porta', 'Portal vein'], ivc: ['Vena cava inferiore', 'Inferior vena cava'],
  lum: ['Lume del vaso (sangue)', 'Vessel lumen (blood)'], plaq: ['Placca calcifica', 'Calcified plaque'], thromb: ['Trombo nella vena', 'Thrombus in the vein'], skin: ['Cute', 'Skin'], uterus: ['Utero', 'Uterus']
};
const tname = k => TN[k] ? t(TN[k]) : k;
const CACHE = new Map();
function cached(key, make) { if (!CACHE.has(key)) { if (CACHE.size > 40) CACHE.delete(CACHE.keys().next().value); CACHE.set(key, make()); } return CACHE.get(key); }
const fx = n => (IT() ? String(n).replace('.', ',') : String(n));
function sideTags(ctx, W, H, o = {}) { tag(ctx, IT() ? 'D' : 'R', 8, H / 2, { b: 1, size: 15, c: '#ffd75e', bl: 'middle' }); if (o.top) tag(ctx, o.top, W / 2, 16, { al: 'center', size: 12, c: '#ffd75e' }); }

/* =================================================================== TESTA (TC e RM) */
function headShapes(p = {}) {
  const sh = p.shift || 0, cx = .5 + sh, S = [];
  if (p.edh) S.push(E(.89, .40, .04, .085, 0, { k: 'scalp' }));
  S.push(E(.5, .5, .40, .47, 0, { k: 'scalp' }), E(.5, .5, .385, .455, 0, { k: 'bone' }), E(.5, .5, .377, .447, 0, { k: 'diploe' }), E(.5, .5, .369, .439, 0, { k: 'bone' }), E(.5, .5, .362, .432, 0, { k: 'csf' }));
  S.push(E(.5, .932, .016, .009, 0, { k: 'sinus' }));
  S.push(E(cx, .5, .352, .422, 0, { k: 'gm' }));
  const gy = (x, y) => { const dx = (x - cx) / .352, dy = (y - .5) / .422, q = Math.hypot(dx, dy), th = Math.atan2(dy, dx); return [q, Math.sin(th * 24 + 2.4 * fbm(Math.cos(th) * 1.6 + 3, Math.sin(th) * 1.6))]; };
  const bb = [cx - .36, .07, cx + .36, .93];
  S.push(F((x, y) => { const [q, s] = gy(x, y); return q < .79 + .08 * s ? 1 : -1; }, bb, { k: 'wm' }));
  S.push(F((x, y) => { const [q, s] = gy(x, y); return q < 1 && s < -.9 && q > .76 ? 1 : -1; }, bb, { k: 'csf' }));
  S.push(F((x, y) => { const dy = (y - .5) / .422, dx = (x - cx) / .352; return Math.abs(x - cx) < .0055 && dx * dx + dy * dy < 1 && (y < .34 || y > .69) ? 1 : -1; }, bb, { k: 'csf' }));
  const v = p.vent || 1;
  for (const s of [-1, 1]) {
    S.push(E(cx + s * .082, .505, .03, .062, s * .2, { k: 'deep' }), E(cx + s * .026, .395, .024, .034, 0, { k: 'deep' }), E(cx + s * .03, .565, .03, .045, 0, { k: 'deep' }));
    const sv = (p.squeeze === s ? .55 : 1) * v;
    S.push(E(cx + s * .045, .47, .03 * sv, .115, -s * .18, { k: 'csf' }), E(cx + s * .06, .625, .02 * sv, .05, -s * .5, { k: 'csf' }), E(cx + s * .058, .618, .008, .008, 0, { k: 'calc' }));
  }
  S.push(E(cx, .565, .006, .04, 0, { k: 'csf' }), E(cx, .628, .007, .007, 0, { k: 'calc' }));
  if (p.ich) { S.push(E(.385, .52, .088, .072, .3, { k: 'edema' })); S.push(F((x, y) => { const dx = x - .39, dy = y - .52, th = Math.atan2(dy, dx); return Math.hypot(dx / .056, dy / .043) < 1 + .18 * fbm(Math.cos(th) * 2 + 5, Math.sin(th) * 2) ? 1 : -1; }, [.3, .44, .48, .6], { k: 'blood' })); }
  if (p.sdh) S.push(F((x, y) => { const a = ((x - .5) / .362) ** 2 + ((y - .5) / .432) ** 2, b = ((x - (.5 - .045)) / .345) ** 2 + ((y - .5) / .425) ** 2; return x > .62 && a < 1 && b > 1 ? 1 : -1; }, [.6, .1, .87, .9], { k: 'blood' }));
  if (p.edh) { S.push(F((x, y) => { const a = ((x - .5) / .362) ** 2 + ((y - .5) / .432) ** 2, l = ((x - .84) / .05) ** 2 + ((y - .40) / .12) ** 2; return a < 1 && l < 1 ? 1 : -1; }, [.78, .27, .88, .53], { k: 'blood' }));
    S.push(Ln([[.852, .375], [.905, .41]], .0042, { k: 'scalp' })); }
  if (p.stroke) S.push(F((x, y) => { const dx = x - cx, dy = y - .5, th = Math.atan2(dy, dx), q = Math.hypot(dx / .352, dy / .422); return th > -.75 && th < .55 && q > .3 && q < .995 ? 1 : -1; }, [cx, .2, cx + .36, .75], { mod: { gm: 'ischg', wm: 'ischw', deep: 'ischg' } }));
  if (p.ms) { for (const [x, y, a, b, r] of [[.425, .385, .011, .024, .7], [.585, .43, .012, .026, -.6], [.43, .6, .011, .022, -.7], [.6, .585, .012, .024, .6], [.3, .36, .009, .012, 0], [.66, .52, .01, .02, -.2]]) S.push(E(x, y, a, b, r, { k: 'ms' }));
    S.push(E(.635, .345, .016, .02, -.4, { k: 'msA' })); }
  if (p.tum) { S.push(F((x, y) => { const dx = x - .63, dy = y - .41, th = Math.atan2(dy, dx); return Math.hypot(dx / .12, dy / .14) < 1 + .25 * fbm(Math.cos(th) * 2, Math.sin(th) * 2 + 7) ? 1 : -1; }, [.47, .22, .8, .6], { mod: { wm: 'edema', gm: 'edema', deep: 'edema' } }));
    S.push(F((x, y) => { const dx = x - .63, dy = y - .41, th = Math.atan2(dy, dx); return Math.hypot(dx / .05, dy / .056) < 1 + .15 * Math.sin(th * 3) ? 1 : -1; }, [.56, .33, .7, .49], { k: 'trim' }), E(.632, .412, .03, .034, .3, { k: 'tnec' })); }
  return S;
}
/* ---------- TC ---------- */
const HU = { air: -1000, scalp: -30, bone: 1500, diploe: 450, csf: 6, gm: 38, wm: 27, deep: 35, blood: 68, edema: 16, calc: 230, sinus: 45, ischg: 38, ischw: 27, ms: 27, msA: 29, trim: 35, tnec: 14,
  fat: -100, mus: 45, lung: -860, vess: 40, art: 42, svc: 42, marrow: 220, bron: -1000, eso: 35, nod: 28, ptx: -1000, emb: 36 };
const HU_CM = { sinus: 190, trim: 115, msA: 45, art: 330, vess: 260, svc: 700 };
function chestShapes(p = {}) {
  const S = [E(.5, .53, .47, .33, 0, { k: 'fat' }), E(.5, .53, .445, .305, 0, { k: 'mus' }), E(.5, .53, .42, .285, 0, { k: 'fat' })];
  S.push(E(.42, .86, .06, .045, 0, { k: 'mus' }), E(.58, .86, .06, .045, 0, { k: 'mus' }));
  for (let i = 0; i < 18; i++) { const th = -Math.PI / 2 + (i + .5) * 2 * Math.PI / 18; if (Math.abs(Math.cos(th)) < .2) continue; S.push(E(.5 + .41 * Math.cos(th), .53 + .275 * Math.sin(th), .02, .009, th + Math.PI / 2, { k: 'bone' })); }
  S.push(Ln([[.16, .73], [.29, .80]], .014, { k: 'bone' }), Ln([[.84, .73], [.71, .80]], .014, { k: 'bone' }));
  const LR = E(.315, .505, .165, .22, .1, { k: 'lung' }), LL = E(.685, .505, .165, .22, -.1, { k: 'lung' });
  const COL = E(.355, .525, .11, .165, .1, { k: 'lung' });
  if (p.ptx) S.push(Object.assign({}, LR, { k: 'ptx' }), COL); else S.push(LR);
  S.push(LL);
  const r = rng(77);
  for (const [hx, L] of [[.405, p.ptx ? COL : LR], [.595, LL]]) for (let i = 0; i < 160; i++) {
    const x = L.x + (r() * 2 - 1) * L.a, y = L.y + (r() * 2 - 1) * L.b; if (inShape(L, x, y) < .02) continue;
    const d = Math.hypot(x - hx, y - .5); S.push(E(x, y, Math.max(.0025, .011 - d * .04), Math.max(.0025, .011 - d * .04), 0, { k: 'vess' }));
  }
  S.push(P([[.42, .25], [.58, .25], [.62, .40], [.61, .62], [.57, .72], [.43, .72], [.39, .62], [.38, .40]], { k: 'fat' }));
  S.push(E(.5, .235, .045, .016, 0, { k: 'bone' }), E(.5, .235, .036, .009, 0, { k: 'marrow' }));
  S.push(Ln([[.52, .42], [.46, .47], [.405, .5]], .036, { k: 'art' }), Ln([[.55, .40], [.6, .45], [.625, .5]], .038, { k: 'art' }));
  S.push(E(.455, .415, .04, .04, 0, { k: 'art' }), E(.535, .385, .035, .035, 0, { k: 'art' }), E(.4, .395, .021, .021, 0, { k: 'svc' }), E(.575, .655, .03, .03, 0, { k: 'art' }));
  S.push(E(.465, .535, .015, .015, 0, { k: 'bron' }), E(.535, .54, .014, .014, 0, { k: 'bron' }), E(.535, .615, .012, .012, 0, { k: 'eso' }));
  S.push(E(.5, .77, .055, .048, 0, { k: 'bone' }), E(.5, .77, .047, .04, 0, { k: 'marrow' }), Ln([[.47, .84], [.5, .875], [.53, .84]], .012, { k: 'bone' }), Ln([[.5, .87], [.5, .93]], .012, { k: 'bone' }), E(.5, .845, .02, .016, 0, { k: 'csf' }));
  if (p.nod) S.push(F((x, y) => { const dx = x - .27, dy = y - .4, th = Math.atan2(dy, dx); return Math.hypot(dx, dy) < .02 * (1 + .3 * Math.max(0, Math.sin(th * 7))) ? 1 : -1; }, [.24, .37, .3, .43], { k: 'nod' }));
  if (p.emb) S.push(E(.452, .468, .015, .011, .5, { k: 'emb' }), E(.598, .448, .009, .008, 0, { k: 'emb' }));
  return S;
}
function ctData(c, st, W, H) {
  const head = c.v === 'head', h = st.h || 0;
  return cached(`ct|${c.id}|${st.cm ? 1 : 0}|${head ? h : 0}|${W}`, () => {
    const lm = labelMap(head ? headShapes(c.p) : chestShapes(c.p), W, H), hu = new Float32Array(W * H);
    const d = 12 * Math.pow(clamp((h - 1.5) / 16, 0, 1), .8);
    const tab = lm.keys.map(k => { let v = HU[k]; if (st.cm && HU_CM[k] != null) v = HU_CM[k]; if (k === 'ischg') v = 38 - d; if (k === 'ischw') v = 27 - d * .7; return v; });
    for (let i = 0; i < W * H; i++) hu[i] = tab[lm.lab[i]];
    blur(hu, W, H, 1, 1);
    const r = rng(c.id.length * 31 + 7); for (let i = 0; i < W * H; i++) if (hu[i] > -900) hu[i] += 5 * gauss(r);
    return { lm, hu };
  });
}
VIEW.ct = {
  A: () => 1,
  ctrls: c => [
    { k: 'pre', ty: 'pre', lab: ['Finestra', 'Window'], o: c.v === 'head'
      ? [[['Encefalo', 'Brain'], { L: 40, W: 80 }], [['Ictus', 'Stroke'], { L: 32, W: 30 }], [['Subdurale', 'Subdural'], { L: 75, W: 215 }], [['Osso', 'Bone'], { L: 500, W: 2000 }]]
      : [[['Polmone', 'Lung'], { L: -600, W: 1500 }], [['Mediastino', 'Mediastinum'], { L: 50, W: 350 }], [['Osso', 'Bone'], { L: 400, W: 1800 }]] },
    { k: 'L', ty: 'range', lab: ['Livello (centro, HU)', 'Level (centre, HU)'], min: -1000, max: 1000, step: 5 },
    { k: 'W', ty: 'range', lab: ['Ampiezza (HU)', 'Width (HU)'], min: 10, max: 3000, step: 5 },
    { k: 'cm', ty: 'tog', lab: ['Mezzo di contrasto iodato e.v.', 'IV iodinated contrast'] },
    ...(c.p && c.p.stroke ? [{ k: 'h', ty: 'range', lab: ['Ore dall\'esordio dei sintomi', 'Hours since symptom onset'], min: 1, max: 48, step: 1 }] : [])],
  def: c => c.v === 'head' ? { L: 40, W: 80, cm: 0, h: 8 } : { L: -600, W: 1500, cm: 0 },
  draw(ctx, W, H, c, st) {
    const { hu } = ctData(c, st, W, H), lo = st.L - st.W / 2;
    paint(ctx, hu, W, H, 'gray', v => (v - lo) / st.W);
    sideTags(ctx, W, H, { top: 'A' });
    tag(ctx, `L ${st.L}  W ${st.W}${st.cm ? (IT() ? '  + contrasto' : '  + contrast') : ''}`, W - 8, H - 10, { al: 'right', size: 12, c: '#cfe' });
  },
  read(x, y, c, st, W, H) { const d = ctData(c, st, W, H), i = Math.floor(y * H) * W + Math.floor(x * H); if (i < 0 || i >= d.hu.length) return null; return `${Math.round(d.hu[i])} HU · ${tname(d.lm.keys[d.lm.lab[i]])}`; }
};
/* ---------- RM ---------- */
/* [T1 ms, T2 ms, densità protonica, ADC ×10⁻³ mm²/s, grasso] — valori indicativi a 1,5 T */
const MR = { air: [1, 1, 0, 0], scalp: [260, 80, .9, .1, 1], bone: [1000, 1, .03, 0], diploe: [300, 80, .8, .2, 1], csf: [4000, 2000, 1, 3.0], gm: [1000, 100, .8, .85], wm: [650, 80, .7, .75], deep: [900, 90, .78, .8],
  blood: [900, 150, .85, .7], edema: [1200, 160, .86, 1.4], calc: [800, 20, .15, .5], sinus: [1500, 50, .12, 1], ischg: [1000, 100, .8, .42], ischw: [650, 80, .7, .4], ms: [1150, 140, .84, 1.1], msA: [1150, 140, .84, 1.1],
  trim: [1000, 110, .82, .9], tnec: [2500, 400, .95, 2.2] };
const ENH = ['sinus', 'trim', 'msA'];
function mrSignal(k, seq, h) {
  let [T1, T2, PD, ADC, fat] = MR[k] || MR.air;
  if (k === 'ischg' || k === 'ischw') { const f = 1 + .55 * clamp((h - 3) / 12, 0, 1); T2 *= f; PD = Math.min(.9, PD * (1 + .08 * (f - 1))); }
  if (seq === 'T1G' && ENH.includes(k)) T1 = 280;
  const se = (TR, TE) => PD * (1 - Math.exp(-TR / T1)) * Math.exp(-TE / T2);
  switch (seq) {
    case 'T1': case 'T1G': return se(500, 12) / .45;
    case 'T2': return se(4000, 100) / .65;
    case 'FLAIR': return PD * Math.abs(1 - 2 * Math.exp(-2500 / T1) + Math.exp(-9000 / T1)) * Math.exp(-120 / T2) / .33;
    case 'DWI': return (fat ? .1 : 1) * se(6000, 90) * Math.exp(-ADC) / .3;
    case 'ADC': return PD > .05 ? ADC / 3.2 : 0;
  }
  return 0;
}
function mrData(c, st, W, H) {
  return cached(`mr|${c.id}|${st.seq}|${st.h || 0}|${W}`, () => {
    const lm = labelMap(headShapes(c.p), W, H), tab = lm.keys.map(k => mrSignal(k, st.seq, st.h || 0)), a = new Float32Array(W * H);
    for (let i = 0; i < W * H; i++) a[i] = tab[lm.lab[i]];
    blur(a, W, H, 1, 1); const r = rng(st.seq.length * 13 + c.id.length);
    for (let i = 0; i < W * H; i++) a[i] = Math.abs(a[i] + .025 * gauss(r));
    return { lm, a };
  });
}
VIEW.mri = {
  A: () => 1,
  ctrls: c => [{ k: 'seq', ty: 'seg', lab: ['Sequenza', 'Sequence'], o: [['T1', 'T1'], ['T2', 'T2'], ['FLAIR', 'FLAIR'], ['DWI', 'DWI'], ['ADC', 'ADC'], ['T1G', ['T1 + gadolinio', 'T1 + gadolinium']]] },
    { k: 'br', ty: 'range', lab: ['Luminosità', 'Brightness'], min: -.4, max: .4, step: .02 },
    ...(c.p && c.p.stroke ? [{ k: 'h', ty: 'range', lab: ['Ore dall\'esordio dei sintomi', 'Hours since symptom onset'], min: 1, max: 48, step: 1 }] : [])],
  def: () => ({ seq: 'T2', br: 0, h: 2 }),
  draw(ctx, W, H, c, st) { const { a } = mrData(c, st, W, H); paint(ctx, a, W, H, 'gray', v => v * 1.05 + st.br); sideTags(ctx, W, H, { top: 'A' });
    tag(ctx, st.seq === 'T1G' ? (IT() ? 'T1 + gadolinio' : 'T1 + gadolinium') : st.seq, W - 8, H - 10, { al: 'right', size: 13, c: '#cfe', b: 1 }); },
  read(x, y, c, st, W, H) { const d = mrData(c, st, W, H), i = Math.floor(y * H) * W + Math.floor(x * H); if (i < 0 || i >= d.a.length) return null; const k = d.lm.keys[d.lm.lab[i]];
    const lv = d.a[i] > .62 ? ['iperintenso (chiaro)', 'hyperintense (bright)'] : d.a[i] < .22 ? ['ipointenso (scuro)', 'hypointense (dark)'] : ['intensità intermedia', 'intermediate signal'];
    return `${tname(k)} · ${t(lv)}${st.seq === 'ADC' && MR[k] ? ` · ADC ≈ ${fx((MR[k][3] || 0).toFixed(2))}` : ''}`; }
};

/* =================================================================== RADIOGRAFIA */
const LUNG_R = [[.33, .11], [.27, .12], [.17, .2], [.11, .32], [.085, .5], [.08, .68], [.09, .79], [.13, .78], [.2, .73], [.28, .70], [.36, .71], [.385, .6], [.385, .4], [.37, .25], [.36, .14]];
const LUNG_L = [[.52, .11], [.58, .12], [.68, .2], [.74, .32], [.765, .5], [.77, .68], [.765, .815], [.72, .80], [.65, .75], [.57, .74], [.49, .75], [.465, .6], [.465, .4], [.48, .25], [.49, .14]];
const COLL_R = LUNG_R.map(([x, y]) => [.37 + (x - .37) * .72, .47 + (y - .47) * .8]);
const mir = (pts, A = .85) => pts.map(([x, y]) => [A - x, y]);
function heartShapes(k) {
  return [E(.47 + (k - 1) * .02, .615, .16 * k, .115 * (1 + (k - 1) * .5), -.3, { d: .85, prof: 'round', nm: ['Cuore (silhouette cardiaca)', 'Heart (cardiac silhouette)'] }),
    E(.355 - (k - 1) * .09, .62, .045 * (1 + (k - 1) * .6), .075 * (1 + (k - 1) * .4), 0, { d: .6, prof: 'round', nm: ['Atrio destro (margine destro del cuore)', 'Right atrium (right heart border)'] })];
}
function chestRxShapes(p = {}) {
  const S = [P([[.33, 0], [.52, 0], [.54, .07], [.78, .12], [.85, .2], [.85, 1], [0, 1], [0, .2], [.07, .12], [.31, .07]], { d: 1, nm: ['Tessuti molli della parete', 'Chest wall soft tissue'] })];
  S.push(P(LUNG_R, { d: -.72, nm: ['Polmone destro', 'Right lung'] }), P(LUNG_L, { d: -.72, nm: ['Polmone sinistro', 'Left lung'] }));
  S.push(P([[.08, .79], [.13, .78], [.2, .73], [.28, .70], [.36, .71], [.42, .75], [.42, 1], [0, 1], [0, .8]], { d: .22, nm: ['Fegato sotto l\'emidiaframma destro', 'Liver under the right hemidiaphragm'] }));
  S.push(E(.6, .80, .055, .03, 0, { d: -.35, prof: 'round', nm: ['Bolla gastrica (aria nello stomaco)', 'Gastric bubble (air in the stomach)'] }));
  const inR = (x, y) => pip(p.ptx ? COLL_R : LUNG_R, x, y), inL = (x, y) => pip(LUNG_L, x, y), r = rng(5);
  const tree = (x, y, ang, len, w, dep, inside) => { const ex = x + Math.cos(ang) * len, ey = y + Math.sin(ang) * len; if (!inside(ex, ey)) return;
    S.push(Ln([[x, y], [ex, ey]], [w, w * .78], { d: .17, prof: 'round', nm: ['Trama vascolare polmonare', 'Lung vascular markings'] }));
    if (dep < 5) for (const s of [-1, 1]) tree(ex, ey, ang + s * (.32 + r() * .3), len * (.68 + r() * .12), w * .72, dep + 1, inside); };
  for (const a of [-2.1, -2.5, -2.9, 2.75, 2.35, 1.95]) tree(.355, .43, a, .07, a > 0 ? .013 : .009, 0, inR);
  for (const a of [-1.05, -.65, -.25, .35, .75, 1.15]) tree(.495, .44, a, .07, a > 0 ? .012 : .008, 0, inL);
  S.push(E(.355, .43, .03, .05, 0, { d: .25, prof: 'round', nm: ['Ilo polmonare destro', 'Right hilum'] }), E(.495, .44, .024, .045, 0, { d: .22, prof: 'round', nm: ['Ilo polmonare sinistro', 'Left hilum'] }));
  S.push(...heartShapes(p.cardio ? 1.32 : 1));
  S.push(E(.497, .275, .035, .03, 0, { d: .35, prof: 'round', nm: ['Arco aortico (bottone aortico)', 'Aortic arch (aortic knob)'] }), Ln([[.47, .3], [.465, .7]], .03, { d: .12, prof: 'round' }));
  S.push(Ln([[.425, 0], [.425, 1]], .07, { d: .45, prof: 'round', nm: ['Colonna vertebrale', 'Spine'] }));
  for (let i = 0; i < 14; i++) { const y = .04 + i * .072; S.push(E(.425, y, .036, .004, 0, { d: .1 }), E(.4, y + .03, .008, .012, 0, { d: .1, prof: 'round' }), E(.45, y + .03, .008, .012, 0, { d: .1, prof: 'round' })); }
  S.push(Ln([[.425, 0], [.428, .17], [.432, .29]], .034, { d: -.4, nm: ['Trachea (colonna d\'aria)', 'Trachea (air column)'] }), Ln([[.432, .29], [.39, .34], [.35, .40]], .02, { d: -.28, nm: ['Bronco principale destro', 'Right main bronchus'] }), Ln([[.432, .29], [.47, .33], [.5, .37]], .018, { d: -.28, nm: ['Bronco principale sinistro', 'Left main bronchus'] }));
  const cl = smooth([[.39, .12], [.3, .115], [.2, .1], [.12, .085]]); S.push(Ln(cl, .024, { d: .45, prof: 'round', nm: ['Clavicola destra', 'Right clavicle'] }), Ln(mir(cl), .024, { d: .45, prof: 'round', nm: ['Clavicola sinistra', 'Left clavicle'] }));
  for (let i = 0; i < 10; i++) { const y0 = .10 + i * .068, pr = smooth([[.40, y0], [.33, y0 - .022], [.22, y0 - .01], [.13, y0 + .03], [.09, y0 + .09]], 6);
    S.push(Ln(pr, .02, { d: .3, prof: 'round', nm: [`Costa (arco posteriore, ${i + 1}ª)`, `Rib (posterior arc, no. ${i + 1})`] }), Ln(mir(pr), .02, { d: .3, prof: 'round', nm: [`Costa (arco posteriore, ${i + 1}ª)`, `Rib (posterior arc, no. ${i + 1})`] }));
    if (i < 7) { const an = smooth([[.09, y0 + .07], [.17, y0 + .13], [.27, y0 + .19], [.33, y0 + .22]], 5); S.push(Ln(an, .016, { d: .12, prof: 'round' }), Ln(mir(an), .016, { d: .12, prof: 'round' })); } }
  if (p.pnm) { S.push(F((x, y) => pip(LUNG_R, x, y) && y > .5 ? clamp((fbm(x * 9, y * 9) + .25) * 2.2, 0, 1) * clamp((y - .5) / .08, 0, 1) : -1, [.07, .5, .39, .8], { d: .5, prof: 'dep', nm: ['Consolidazione polmonare (polmonite)', 'Lung consolidation (pneumonia)'] }));
    for (const pts of [[[.3, .6], [.25, .66], [.2, .72]], [[.27, .63], [.3, .7], [.32, .75]], [[.22, .62], [.16, .66]]]) S.push(Ln(pts, .006, { d: -.18 })); }
  if (p.eff) S.push(F((x, y) => { const yt = .74 - .095 * Math.pow(clamp((x - .47) / .3, 0, 1), 1.4); return pip(LUNG_L, x, y) && y > yt ? clamp((y - yt) / .025, 0, 1) : -1; }, [.46, .6, .78, .83], { d: .74, prof: 'dep', nm: ['Versamento pleurico (liquido)', 'Pleural effusion (fluid)'] }));
  if (p.ptx) { S.push(F((x, y) => pip(LUNG_R, x, y) && !pip(COLL_R, x, y) ? 1 : -1, [.07, .1, .39, .8], { d: -.13, nm: ['Pneumotorace: aria senza trama polmonare', 'Pneumothorax: air with no lung markings'] }));
    S.push(Ln(smooth(COLL_R.slice(0, 7), 6), .003, { d: .14, nm: ['Linea pleurica viscerale', 'Visceral pleural line'] })); }
  const tube = { d: 1.2, prof: 'round', nm: ['Sondino nasogastrico (linea radiopaca)', 'Nasogastric tube (radio-opaque line)'] };
  if (p.ng === 'ok') S.push(Ln(smooth([[.43, 0], [.437, .15], [.445, .35], [.455, .55], [.47, .72], [.50, .79], [.57, .83], [.62, .815]], 6), .0045, tube));
  if (p.ng === 'bron') S.push(Ln(smooth([[.43, 0], [.428, .17], [.432, .29], [.39, .34], [.35, .40], [.32, .5], [.30, .62]], 6), .0045, tube));
  if (p.cvc) { S.push(Ln(smooth([[.36, 0], [.37, .1], [.385, .2], [.39, .3], [.393, .41]], 6), .006, { d: .9, prof: 'round', nm: ['Catetere venoso centrale (giugulare interna destra)', 'Central venous catheter (right internal jugular)'] }));
    for (const [x, y] of [[.16, .17], [.69, .17], [.7, .9]]) S.push(E(x, y, .014, .014, 0, { d: .9, prof: 'round', nm: ['Elettrodo dell\'ECG', 'ECG electrode'] })); }
  return S;
}
/* bacino */
function pelvisShapes(p = {}) {
  const A = 1.3, S = [E(.65, .62, .72, .8, 0, { d: .9, prof: 'soft', nm: ['Tessuti molli', 'Soft tissue'] })], r = rng(9);
  for (let i = 0; i < 9; i++) S.push(E(.35 + r() * .6, .05 + r() * .28, .03 + r() * .03, .02 + r() * .02, r() * 3, { d: -.22, prof: 'round', nm: ['Gas intestinale', 'Bowel gas'] }));
  S.push(E(.65, .015, .085, .05, 0, { d: .4, prof: 'round', nm: ['Vertebra L5', 'L5 vertebra'] }), P([[.56, .08], [.74, .08], [.70, .42], [.65, .5], [.60, .42]], { d: .33, nm: ['Sacro', 'Sacrum'] }));
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) S.push(E(.65 + s * .035, .14 + i * .08, .01, .01, 0, { d: -.1 }));
  const side = (m, frac) => { const X = x => m ? A - x : x, pts = q => q.map(([x, y]) => [X(x), y]), dy = frac ? -.032 : 0, dx = frac ? (m ? -1 : 1) * .012 : 0, Xd = x => X(x) + dx;
    const L = m ? 'sinistr' : 'destr', nmF = s => [s[0] + (m ? 'sinistro' : 'destro'), s[1].replace('#', m ? 'left' : 'right')];
    S.push(E(X(.38), .22, .24, .17, m ? .35 : -.35, { d: .28, prof: 'round', nm: [`Ala iliaca ${L}a`, `${m ? 'Left' : 'Right'} iliac wing`] }), Ln(pts(smooth([[.17, .24], [.24, .09], [.38, .045], [.52, .1], [.57, .2]])), .02, { d: .22, prof: 'round' }));
    S.push(Ln(pts([[.565, .12], [.59, .38]]), .006, { d: -.15, nm: [`Articolazione sacroiliaca ${L}a`, `${m ? 'Left' : 'Right'} sacroiliac joint`] }));
    S.push(Ln(pts(smooth([[.585, .38], [.48, .45], [.42, .55], [.45, .65]])), .02, { d: .28, prof: 'round', nm: ['Linea ileopettinea (anello pelvico)', 'Iliopectineal line (pelvic ring)'] }));
    S.push(Ln(pts([[.42, .645], [.61, .685]]), .042, { d: .35, prof: 'round', nm: [`Branca ileopubica ${L}a`, `${m ? 'Left' : 'Right'} superior pubic ramus`] }), Ln(pts(smooth([[.44, .8], [.52, .86], [.61, .84]])), .036, { d: .33, prof: 'round', nm: [`Branca ischiopubica ${L}a`, `${m ? 'Left' : 'Right'} inferior pubic ramus`] }));
    S.push(E(X(.6), .765, .035, .065, 0, { d: .35, prof: 'round' }), E(X(.43), .815, .045, .045, 0, { d: .38, prof: 'round', nm: [`Tuberosità ischiatica ${L}a`, `${m ? 'Left' : 'Right'} ischial tuberosity`] }), E(X(.51), .745, .055, .065, m ? .3 : -.3, { d: -.22, prof: 'round', nm: [`Forame otturato ${L}o`, `${m ? 'Left' : 'Right'} obturator foramen`] }));
    const ac = []; for (let a = 3.3; a <= 6.1; a += .2) ac.push([X(.36 + .088 * Math.cos(a)), .54 + .088 * Math.sin(a)]); S.push(Ln(ac, .026, { d: .38, prof: 'round', nm: [`Tetto dell'acetabolo ${L}o`, `${m ? 'Left' : 'Right'} acetabular roof`] }));
    S.push(E(X(.36), .54, .07, .07, 0, { d: .55, prof: 'round', nm: [`Testa del femore ${L}o`, `${m ? 'Left' : 'Right'} femoral head`] }));
    S.push(Ln([[X(.35), .555], [Xd(.27), .625 + dy]], .072, { d: .5, prof: 'round', nm: [`Collo del femore ${L}o`, `${m ? 'Left' : 'Right'} femoral neck`] }), Ln([[X(.34), .56], [Xd(.27), .625 + dy]], .036, { d: -.18, prof: 'round' }));
    S.push(E(Xd(.215), .63 + dy, .05, .062, 0, { d: .42, prof: 'round', nm: [`Grande trocantere ${L}o`, `${m ? 'Left' : 'Right'} greater trochanter`] }), E(Xd(.305), .745 + dy, frac ? .036 : .024, frac ? .026 : .02, 0, { d: .35, prof: 'round', nm: [`Piccolo trocantere ${L}o`, `${m ? 'Left' : 'Right'} lesser trochanter`] }));
    S.push(Ln([[Xd(.25), .66 + dy], [Xd(.27), 1.05]], .1, { d: .65, prof: 'round', nm: [`Diafisi del femore ${L}o`, `${m ? 'Left' : 'Right'} femoral shaft`] }), Ln([[Xd(.252), .7 + dy], [Xd(.27), 1.05]], .052, { d: -.3, prof: 'round' }));
    if (frac) S.push(Ln([[X(.29), .555], [X(.338), .608]], .007, { d: -.4, nm: ['Rima di frattura del collo femorale', 'Femoral neck fracture line'] }), Ln([[X(.283), .568], [X(.328), .618]], .01, { d: .3, prof: 'round', nm: ['Frammenti sovrapposti (impatto)', 'Overlapping fragments (impaction)'] }));
  };
  side(0, p.frac); side(1, 0);
  S.push(Ln([[.65, .7], [.65, .86]], .006, { d: -.2, nm: ['Sinfisi pubica', 'Pubic symphysis'] }));
  return S;
}
function shentonPts(m, frac) { const A = 1.3, X = x => m ? A - x : x, dy = frac ? -.032 : 0, dx = frac ? .012 : 0;
  return [[[.61, .70], [.52, .686], [.44, .672], [.39, .668]].map(([x, y]) => [X(x), y]), [[.355, .675], [.325, .69], [.305, .725]].map(([x, y]) => [X(x + dx), y + dy])]; }
function rxData(c, st, W, H) {
  return cached(`rx|${c.id}|${W}`, () => {
    const S = c.v === 'pelvis' ? pelvisShapes(c.p) : chestRxShapes(c.p), a = accum(S, W, H);
    for (let i = 0; i < a.length; i++) a[i] = 1 - Math.exp(-1.5 * Math.max(0, a[i]));
    blur(a, W, H, 1, 1); addNoise(a, .012, 3); return { a, S };
  });
}
function ictOf(k) {
  const hs = heartShapes(k); let l = 1, r = 0; for (let y = .45; y < .8; y += .004) for (let x = .2; x < .75; x += .002) if (hs.some(s => inShape(s, x, y) >= 0)) { l = Math.min(l, x); r = Math.max(r, x); }
  return { l, r, tl: .085, tr: .77, ict: (r - l) / (.77 - .085) };
}
VIEW.rx = {
  A: c => c.v === 'pelvis' ? 1.3 : .85,
  ctrls: c => [{ k: 'ct', ty: 'range', lab: ['Contrasto', 'Contrast'], min: .6, max: 2, step: .05 }, { k: 'br', ty: 'range', lab: ['Luminosità', 'Brightness'], min: -.3, max: .3, step: .02 }, { k: 'inv', ty: 'tog', lab: ['Inverti i grigi', 'Invert greys'] },
    c.v === 'pelvis' ? { k: 'ov', ty: 'tog', lab: ['Mostra la linea di Shenton', 'Show Shenton\'s line'] } : { k: 'ov', ty: 'tog', lab: ['Misura l\'indice cardiotoracico', 'Measure the cardiothoracic ratio'] }],
  def: () => ({ ct: 1.1, br: 0, inv: 0, ov: 0 }),
  draw(ctx, W, H, c, st) {
    const { a } = rxData(c, st, W, H);
    paint(ctx, a, W, H, st.inv ? 'inv' : 'gray', v => (v - .55) * st.ct + .55 + st.br);
    tag(ctx, IT() ? 'D' : 'R', 10, 24, { b: 1, size: 18, c: '#ffd75e' }); tag(ctx, c.v === 'pelvis' ? 'AP' : 'PA', W - 10, 24, { al: 'right', size: 13, c: '#ffd75e' });
    if (st.ov && c.v !== 'pelvis') { const m = ictOf(c.p && c.p.cardio ? 1.32 : 1), X = x => x * H; ctx.save(); ctx.strokeStyle = '#ffd75e'; ctx.lineWidth = 2; ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.moveTo(X(m.tl), .79 * H); ctx.lineTo(X(m.tr), .79 * H); ctx.moveTo(X(m.l), .6 * H); ctx.lineTo(X(m.r), .6 * H); ctx.moveTo(X(.425), .5 * H); ctx.lineTo(X(.425), .85 * H); ctx.stroke(); ctx.restore();
      tag(ctx, `${IT() ? 'ICT' : 'CTR'} = ${fx(m.ict.toFixed(2))}`, X(.5), .56 * H, { b: 1, size: 16, c: m.ict > .5 ? '#ff8a7a' : '#9ff0b8' }); }
    if (st.ov && c.v === 'pelvis') { ctx.save(); ctx.strokeStyle = '#ffd75e'; ctx.lineWidth = 2.5; for (const m of [0, 1]) for (const seg of shentonPts(m, m === 0 && c.p && c.p.frac)) { ctx.beginPath(); seg.forEach(([x, y], i) => i ? ctx.lineTo(x * H, y * H) : ctx.moveTo(x * H, y * H)); ctx.stroke(); } ctx.restore(); }
  },
  read: () => null,
  info(c, st) { if (c.v === 'pelvis' || !st.ov) return ''; const m = ictOf(c.p && c.p.cardio ? 1.32 : 1);
    return IT() ? `<p><b>Indice cardiotoracico</b> = larghezza massima del cuore / larghezza interna massima del torace = <b>${fx(m.ict.toFixed(2))}</b>. In una radiografia in piedi, postero-anteriore, oltre 0,50 suggerisce un cuore ingrandito. In proiezione antero-posteriore (a letto) il cuore sembra più grande e l'indice non è affidabile.</p>`
      : `<p><b>Cardiothoracic ratio</b> = maximum heart width / maximum internal chest width = <b>${m.ict.toFixed(2)}</b>. On an erect posteroanterior film, above 0.50 suggests an enlarged heart. On an anteroposterior (bedside) film the heart looks bigger and the ratio is unreliable.</p>`; }
};

/* =================================================================== ECOGRAFIA */
/* eco (riflettività), attenuazione (dB/cm/MHz), impedenza acustica (MRayl) */
const US = { air: [0, 40, .0004], skin: [.6, .8, 1.7], fat: [.3, .6, 1.38], mus: [.22, 1, 1.7], liver: [.45, .5, 1.65], soft: [.38, .55, 1.6], bile: [0, .02, 1.5], urine: [0, .02, 1.5], fluid: [.01, .03, 1.5],
  gbw: [.9, .8, 1.78], stone: [1, 30, 7.8], bowel: [.5, 40, .0004], kid: [.28, .6, 1.62], rsin: [.85, .8, 1.45], vw: [.75, .8, 1.78], pv: [0, .15, 1.61], ivc: [0, .15, 1.61], bladw: [.75, .8, 1.75], uterus: [.4, .6, 1.63],
  lum: [0, .15, 1.61], plaq: [1, 25, 6], thromb: [.22, .3, 1.63] };
function usShapes(c, st) {
  const p = c.p || {}, S = [];
  if (c.v === 'ruq' || c.v === 'mor') {
    S.push(P([[0, 0], [2, 0], [2, .07], [0, .07]], { k: 'fat' }), P([[0, .07], [2, .07], [2, .12], [0, .12]], { k: 'mus' }), P([[0, .12], [2, .12], [2, 1.2], [0, 1.2]], { k: 'liver' }));
    if (c.v === 'ruq') {
      S.push(Ln(smooth([[.15, .82], [.45, .74], [.8, .78], [1.1, .9]]), .07, { k: 'vw' }), Ln(smooth([[.15, .82], [.45, .74], [.8, .78], [1.1, .9]]), .05, { k: 'pv' }));
      S.push(E(.58, .46, .165, .075, .25, { k: 'gbw' }), E(.58, .46, .155, .065, .25, { k: 'bile' }));
      if (p.stone) S.push(E(.66, .5, .024, .022, 0, { k: 'stone' }), E(.61, .5, .018, .017, 0, { k: 'stone' }));
      S.push(E(.95, 1.02, .2, .12, 0, { k: 'bowel' }));
    } else {
      S.push(E(.72, .74, .27, .14, -.25, { k: 'kid' }), E(.72, .74, .17, .06, -.25, { k: 'rsin' }));
      if (p.fluid) S.push(F((x, y) => { const a = ((x - .72) * Math.cos(.25) - (y - .74) * Math.sin(.25)) / .29, b = ((x - .72) * Math.sin(.25) + (y - .74) * Math.cos(.25)) / .17; const q = a * a + b * b; return q > .9 && q < 1.45 && y < .78 && x > .4 ? 1 : -1; }, [.38, .45, 1.05, .8], { k: 'fluid' }));
      S.push(E(.22, 1.08, .25, .1, 0, { k: 'bowel' }));
    }
  } else if (c.v === 'blad') {
    const a = p.ba, b = p.bb;
    S.push(P([[0, 0], [2, 0], [2, .06], [0, .06]], { k: 'fat' }), P([[0, .06], [2, .06], [2, .11], [0, .11]], { k: 'mus' }), P([[0, .11], [2, .11], [2, 1.2], [0, 1.2]], { k: 'soft' }));
    const cy = .14 + b + .02, sup = (x, y, k) => Math.pow(Math.abs((x - .575) / (a + k)), 3) + Math.pow(Math.abs((y - cy) / (b + k)), 3) < 1 ? 1 : -1;
    S.push(F((x, y) => sup(x, y, .012), [0, 0, 1.2, 1], { k: 'bladw' }), F((x, y) => sup(x, y, 0), [0, 0, 1.2, 1], { k: 'urine' }));
    S.push(E(.575, cy + b + .14, .12, .07, 0, { k: 'bowel' }));
    c._bl = { cy, a, b };
  }
  return S;
}
/* geometria della sonda convessa: apice virtuale sopra l'immagine */
const CONV = { ax: .575, ay: -.35, r0: .37, r1: 1.33, th: .6 };
function usData(c, st, W, H) {
  return cached(`us|${c.id}|${st.f}|${W}`, () => {
    const lm = labelMap(usShapes(c, st), W, H, 'soft'), NA = 260, NR = 360, f = st.f, cm = c.cm || 16, g = CONV;
    const pol = new Float32Array(NA * NR), alpha0 = .5, dr = (g.r1 - g.r0) / NR, drcm = dr * cm;
    for (let i = 0; i < NA; i++) {
      const th = -g.th + 2 * g.th * i / (NA - 1), sn = Math.sin(th), cs = Math.cos(th); let T = 1, prev = -1, rev = 0;
      for (let j = 0; j < NR; j++) {
        const r = g.r0 + j * dr, x = g.ax + r * sn, y = g.ay + r * cs, px = Math.floor(x * H), py = Math.floor(y * H);
        const kk = px >= 0 && px < W && py >= 0 && py < H ? lm.keys[lm.lab[py * W + px]] : 'soft', U = US[kk] || US.soft;
        const k1 = .9 + f * .6, n1 = vnoise(i * .9 * k1 / 2, j * .55 * k1), n2 = vnoise(i * .9 * k1 / 2 + 40, j * .55 * k1 + 70), sp = Math.sqrt(n1 * n1 + n2 * n2) * 1.6;
        let tex = 1; if (kk === 'fat') tex = .6 + .8 * Math.max(0, vnoise(i * .15, j * .4) + .3); if (kk === 'mus') tex = .7 + .6 * Math.abs(Math.sin(j * .5 + i * .05));
        let A = U[0] * sp * tex;
        if (prev >= 0 && prev !== kk) { const Z1 = (US[prev] || US.soft)[2], Z2 = U[2], R = Math.abs(Z1 - Z2) / (Z1 + Z2); A += Math.min(1.3, R * 7); if (R > .5) { T *= .05; if (U[2] < .01) rev = 1; } }
        if (rev) A += .5 * T * 20 * Math.max(0, Math.sin(j * .35)) * Math.exp(-rev * .04), rev++;
        pol[i * NR + j] = A * T;
        T *= Math.pow(10, -2 * U[1] * f * drcm / 20); prev = kk;
      }
    }
    return { lm, pol, NA, NR, dr };
  });
}
function usImage(c, st, W, H) {
  const d = usData(c, st, W, H), g = CONV, cm = c.cm || 16, out = new Float32Array(W * H), gain = Math.pow(10, st.gain / 20), DR = 50, cap = Math.pow(10, 58 / 20);
  for (let py = 0; py < H; py++) for (let px = 0; px < W; px++) {
    const x = (px + .5) / H, y = (py + .5) / H, dx = x - g.ax, dy = y - g.ay, r = Math.hypot(dx, dy), th = Math.atan2(dx, dy);
    if (r < g.r0 || r > g.r1 || Math.abs(th) > g.th) { out[py * W + px] = -1; continue; }
    const i = Math.round((th + g.th) / (2 * g.th) * (d.NA - 1)), j = Math.min(d.NR - 1, Math.floor((r - g.r0) / d.dr));
    const comp = Math.min(cap, Math.pow(10, 2 * .5 * st.f * (r - g.r0) * cm / 20)), A = d.pol[i * d.NR + j] * comp * gain + .0016;
    out[py * W + px] = (20 * Math.log10(A) + 32) / 42;
  }
  return out;
}
VIEW.us = {
  A: () => 1.15,
  ctrls: c => [{ k: 'gain', ty: 'range', lab: ['Guadagno (dB)', 'Gain (dB)'], min: -20, max: 20, step: 1 }, { k: 'f', ty: 'seg', lab: ['Frequenza della sonda', 'Probe frequency'], o: [[2.5, '2,5 MHz|2.5 MHz'], [3.5, '3,5 MHz|3.5 MHz'], [5, '5 MHz'], [7.5, '7,5 MHz|7.5 MHz']] },
    ...(c.v === 'blad' ? [{ k: 'cal', ty: 'tog', lab: ['Misura con i calibri', 'Measure with calipers'] }] : [])],
  def: () => ({ gain: 0, f: 3.5, cal: 0 }),
  draw(ctx, W, H, c, st) {
    const a = usImage(c, st, W, H), img = ctx.createImageData(W, H), D = img.data;
    for (let i = 0; i < W * H; i++) { const v = a[i] < 0 ? 0 : clamp(a[i], 0, 1) * 255; D[i * 4] = v; D[i * 4 + 1] = v; D[i * 4 + 2] = v * 1.02; D[i * 4 + 3] = 255; }
    ctx.putImageData(img, 0, 0);
    const cm = c.cm || 16; for (let k = 0; k <= cm; k += 2) { const y = (.02 + k / cm) * H; if (y > H - 4) break; ctx.fillStyle = '#9ab'; ctx.fillRect(W - 14, y, k % 4 ? 5 : 9, 1.5); if (k % 4 === 0 && k) tag(ctx, k + '', W - 18, y + 4, { al: 'right', size: 10, c: '#9ab' }); }
    tag(ctx, `${fx(st.f)} MHz · ${st.gain > 0 ? '+' : ''}${st.gain} dB`, 10, H - 10, { size: 12, c: '#cfe' });
    if (c.v === 'blad' && st.cal && c._bl) { const { cy, a: A, b: B } = c._bl, X = x => x * H; ctx.save(); ctx.strokeStyle = '#ffd75e'; ctx.fillStyle = '#ffd75e'; ctx.lineWidth = 1.5; ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo(X(.575 - A), X(cy)); ctx.lineTo(X(.575 + A), X(cy)); ctx.moveTo(X(.575), X(cy - B)); ctx.lineTo(X(.575), X(cy + B)); ctx.stroke(); ctx.restore();
      for (const [x, y] of [[.575 - A, cy], [.575 + A, cy], [.575, cy - B], [.575, cy + B]]) tag(ctx, '+', X(x), X(y) + 5, { al: 'center', size: 16, c: '#ffd75e', b: 1 }); }
  },
  read(x, y, c, st, W, H) { const d = usData(c, st, W, H), px = Math.floor(x * H), py = Math.floor(y * H); if (px < 0 || px >= W || py < 0 || py >= H) return null; const g = CONV, r = Math.hypot(x - g.ax, y - g.ay), th = Math.atan2(x - g.ax, y - g.ay);
    if (r < g.r0 || r > g.r1 || Math.abs(th) > g.th) return null; return `${tname(d.lm.keys[d.lm.lab[py * W + px]])} · ${IT() ? 'profondità' : 'depth'} ${fx((y * (c.cm || 16)).toFixed(1))} cm`; },
  info(c, st) { if (c.v !== 'blad') return ''; const cm = c.cm || 16, w = 2 * c.p.ba * cm, h = 2 * c.p.bb * cm, L = c.p.L, v = .52 * w * h * L;
    if (!st.cal) return `<p class="small muted">${IT() ? 'Attiva «Misura con i calibri» per calcolare il volume.' : 'Turn on "Measure with calipers" to work out the volume.'}</p>`;
    return `<p><b>${IT() ? 'Volume vescicale' : 'Bladder volume'}</b> ≈ 0,52 × ${fx(w.toFixed(1))} × ${fx(h.toFixed(1))} × ${fx(L.toFixed(1))} cm = <b>${Math.round(v)} mL</b></p><p class="small muted">${IT() ? 'Larghezza e profondità da questa scansione trasversale, lunghezza dalla scansione longitudinale. 0,52 è il coefficiente dell\'ellissoide; i bladder scanner calcolano da soli, con formule proprie.' : 'Width and depth from this transverse scan, length from the longitudinal scan. 0.52 is the ellipsoid coefficient; bladder scanners compute it themselves with their own formulas.'}</p>`; }
};

/* =================================================================== ECO-COLOR-DOPPLER */
const DOP = { img: .68, cm: 4 };
function vessels(c, st) {
  const comp = st.comp || 0, p = c.p || {};
  if (c.v === 'car') {
    const ica = p.sten ? [.075, .075, .05, .034, .045, .07, .07] : [.075, .08, .078, .074, .072, .07, .07];
    return [
      { pts: [[-.05, .2], [.4, .31], [.78, .41]], r: [.085, .085, .085], v: 80, edv: .25, nm: ['Carotide comune', 'Common carotid artery'] },
      { pts: [[.78, .41], [.86, .43], [.94, .455], [1.0, .47], [1.06, .487], [1.2, .52], [1.45, .58]], r: ica, v: 70, edv: .35, sten: p.sten ? 3 : -1, nm: ['Carotide interna', 'Internal carotid artery'] },
      { pts: [[.8, .37], [1.05, .3], [1.45, .24]], r: [.05, .045, .04], v: 70, edv: .12, nm: ['Carotide esterna', 'External carotid artery'] },
      { pts: [[-.05, .08], [.7, .14], [1.45, .2]], r: [.055, .06, .055], v: -22, vein: 1, nm: ['Vena giugulare interna', 'Internal jugular vein'] }];
  }
  return [{ cx: .45, cy: .36, a: .07, b: .07 * (1 - .12 * comp), v: 90, edv: 0, tri: 1, nm: ['Arteria femorale comune', 'Common femoral artery'] },
    { cx: .78, cy: .38 + .02 * comp, a: .11, b: p.dvt ? .085 * (1 - .08 * comp) : Math.max(.004, .085 * (1 - comp)), v: p.dvt ? 0 : -18, vein: 1, dvt: p.dvt, nm: ['Vena femorale comune', 'Common femoral vein'] }];
}
function dopShapes(c, st) {
  const S = [P([[0, 0], [2, 0], [2, .035], [0, .035]], { k: 'skin' }), P([[0, .035], [2, .035], [2, .1], [0, .1]], { k: 'fat' }), P([[0, .1], [2, .1], [2, .7], [0, .7]], { k: 'mus' })];
  for (const V of vessels(c, st)) {
    if (V.pts) { const rw = V.r.map(x => 2 * x + .014); S.push(Ln(V.pts, rw, { k: 'vw' }), Ln(V.pts, V.r.map(x => 2 * x), { k: 'lum' })); }
    else { S.push(E(V.cx, V.cy, V.a + .008, V.b + .008, 0, { k: 'vw' }), E(V.cx, V.cy, V.a, V.b, 0, { k: V.dvt ? 'thromb' : 'lum' })); }
  }
  if (c.p && c.p.sten) S.push(E(.99, .505, .055, .022, .3, { k: 'plaq' }));
  return S;
}
function dopB(c, st, W, H) {
  return cached(`db|${c.id}|${st.comp || 0}|${W}`, () => {
    const lm = labelMap(dopShapes(c, st), W, H, 'mus'), ih = Math.floor(DOP.img * H), a = new Float32Array(W * H), f = 9, cm = DOP.cm / DOP.img;
    for (let px = 0; px < W; px++) { let T = 1, prev = -1;
      for (let py = 0; py < ih; py++) { const kk = lm.keys[lm.lab[py * W + px]], U = US[kk] || US.mus;
        const n1 = vnoise(px * .35, py * .9), n2 = vnoise(px * .35 + 30, py * .9 + 50), sp = Math.sqrt(n1 * n1 + n2 * n2) * 1.6;
        let tex = kk === 'mus' ? .7 + .6 * Math.abs(Math.sin(py * .45 + px * .03)) : 1, A = U[0] * sp * tex;
        if (prev >= 0 && prev !== kk) { const Z1 = (US[prev] || US.mus)[2], R = Math.abs(Z1 - U[2]) / (Z1 + U[2]); A += Math.min(1.3, R * 7); if (R > .5) T *= .06; }
        const comp = Math.pow(10, 2 * .45 * f * (py / H) * cm / 20);
        a[py * W + px] = (20 * Math.log10(A * T * comp + .002) + 46) / 46; T *= Math.pow(10, -2 * U[1] * f * (cm / H) / 20); prev = kk; } }
    return { lm, a, ih };
  });
}
/* velocità di flusso in un punto: vettore e componente verso la sonda */
function velAt(c, st, x, y) {
  for (const V of vessels(c, st)) {
    if (V.pts) { let best = null; for (let i = 0; i < V.pts.length - 1; i++) { const [d, tt] = segDist(x, y, V.pts[i][0], V.pts[i][1], V.pts[i + 1][0], V.pts[i + 1][1]); const R = V.r[i] + (V.r[i + 1] - V.r[i]) * tt; if (d < R && (!best || d / R < best.q)) best = { q: d / R, i, R, tt }; }
      if (!best) continue; const A = V.pts[best.i], B = V.pts[best.i + 1], L = Math.hypot(B[0] - A[0], B[1] - A[1]), ux = (B[0] - A[0]) / L, uy = (B[1] - A[1]) / L;
      const R0 = V.r[0], fac = (R0 / best.R) ** 2, turb = V.sten >= 0 && best.i >= V.sten && best.i <= V.sten + 1 && best.tt > .2;
      return { V, ux, uy, sp: V.v * fac * (1 - Math.pow(best.q, 2.5)), turb, q: best.q }; }
    const q = ((x - V.cx) / V.a) ** 2 + ((y - V.cy) / V.b) ** 2; if (q < 1) return { V, ux: .5, uy: .2, sp: V.v * (1 - q), turb: false, q: Math.sqrt(q), trans: 1 };
  }
  return null;
}
function wave(V, t) {
  if (V.vein) return .85 + .15 * Math.sin(t * 2 * Math.PI / 3);
  const s = t < .1 ? Math.sin(t / .1 * Math.PI / 2) : Math.exp(-(((t - .1) / .13) ** 2));
  if (V.tri) return s - .3 * Math.exp(-(((t - .3) / .06) ** 2)) + .08 * Math.exp(-(((t - .45) / .05) ** 2));
  return V.edv + (1 - V.edv) * Math.min(1, s + .15 * Math.exp(-(((t - .38) / .05) ** 2)));
}
function dopVd(c, st, x, y, t) {
  const v = velAt(c, st, x, y); if (!v) return null; const ph = (t % .9) / .9, w = wave(v.V, ph), phi = st.steer * Math.PI / 180, bx = Math.sin(phi), by = Math.cos(phi);
  let vd, cos; if (v.trans) { cos = st.steer > 0 ? .5 : -.5; vd = v.sp * w * cos; }
  else { cos = -(v.ux * bx + v.uy * by); vd = v.sp * w * cos; }
  if (v.turb) vd = (vnoise(x * 60 + t * 9, y * 60) * 2) * v.V.v * 3;
  return { vd, v, w, cos };
}
VIEW.dop = {
  A: () => 1.4, anim: () => true,
  ctrls: c => [{ k: 'col', ty: 'tog', lab: ['Color Doppler', 'Colour Doppler'] }, { k: 'cg', ty: 'range', lab: ['Guadagno del colore', 'Colour gain'], min: 0, max: 1, step: .05 },
    { k: 'scale', ty: 'range', lab: ['Scala di velocità (cm/s)', 'Velocity scale (cm/s)'], min: 10, max: 150, step: 5 }, { k: 'steer', ty: 'seg', lab: ['Inclinazione del fascio', 'Beam steering'], o: [[-20, '−20°'], [20, '+20°']] },
    ...(c.v === 'fem' ? [{ k: 'comp', ty: 'range', lab: ['Compressione con la sonda', 'Probe compression'], min: 0, max: 1, step: .05 }] : []), { k: 'play', ty: 'tog', lab: ['In movimento', 'Moving'] }],
  def: c => ({ col: 1, cg: .6, scale: c.v === 'car' ? 60 : 40, steer: 20, comp: 0, play: 1, gx: c.v === 'car' ? (c.p && c.p.sten ? 1.0 : 1.1) : .45, gy: c.v === 'car' ? (c.p && c.p.sten ? .47 : .5) : .36 }),
  draw(ctx, W, H, c, st, time) {
    const { a, ih } = dopB(c, st, W, H), img = ctx.createImageData(W, H), D = img.data, t = st.play ? time : .12, bx0 = .25, bx1 = 1.2, by0 = .06, by1 = .62, sk = Math.tan(st.steer * Math.PI / 180) * (by1 - by0);
    for (let i = 0; i < W * H; i++) { const py = Math.floor(i / W), v = py < ih ? clamp(a[i], 0, 1) * 255 : 0; D[i * 4] = D[i * 4 + 1] = D[i * 4 + 2] = v; D[i * 4 + 3] = 255; }
    if (st.col) { const r = rng(Math.floor(t * 20)), cg = st.cg;
      for (let py = Math.floor(by0 * H); py < by1 * H; py++) { const yy = (py + .5) / H, off = sk * (yy - by0) / (by1 - by0);
        for (let px = Math.floor((bx0 + off) * H); px < (bx1 + off) * H; px++) { if (px < 0 || px >= W) continue; const xx = (px + .5) / H, i = py * W + px; let dv = dopVd(c, st, xx, yy, t);
          if (!dv && cg > .75) { const near = dopVd(c, st, xx, yy - (cg - .75) * .12, t) || dopVd(c, st, xx, yy + (cg - .75) * .12, t); if (near && r() < .7) dv = near; }
          let q; if (dv) { if (dv.v.q > .55 + cg * .5 && !dv.v.turb) continue; q = dv.vd / st.scale; if (Math.abs(q) < .07 + (1 - cg) * .25) continue; if (r() > .35 + cg) continue; }
          else if (cg > .85 && r() < (cg - .85) * 1.2) q = (r() - .5) * .6; else continue;
          q = ((q + 1) % 2 + 2) % 2 - 1; const m = Math.abs(q);
          if (q > 0) { D[i * 4] = 120 + 135 * Math.min(1, m * 1.4); D[i * 4 + 1] = m > .65 ? (m - .65) / .35 * 230 : 0; D[i * 4 + 2] = 0; }
          else { D[i * 4] = 0; D[i * 4 + 1] = m > .65 ? (m - .65) / .35 * 230 : 40 * m; D[i * 4 + 2] = 120 + 135 * Math.min(1, m * 1.4); } } } }
    ctx.putImageData(img, 0, 0);
    if (st.col) { ctx.save(); ctx.strokeStyle = '#ddd'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(bx0 * H, by0 * H); ctx.lineTo(bx1 * H, by0 * H); ctx.lineTo((bx1 + sk) * H, by1 * H); ctx.lineTo((bx0 + sk) * H, by1 * H); ctx.closePath(); ctx.stroke(); ctx.restore();
      const gx = W - 22, g0 = 20, g1 = ih - 20; for (let y = g0; y < g1; y++) { const q = 1 - 2 * (y - g0) / (g1 - g0), m = Math.abs(q); ctx.fillStyle = q > 0 ? `rgb(${120 + 135 * Math.min(1, m * 1.4)},${m > .65 ? (m - .65) / .35 * 230 : 0},0)` : `rgb(0,${m > .65 ? (m - .65) / .35 * 230 : 0},${120 + 135 * Math.min(1, m * 1.4)})`; ctx.fillRect(gx, y, 10, 1); }
      tag(ctx, '+' + st.scale, gx - 2, g0 - 4, { al: 'right', size: 10, c: '#ddd' }); tag(ctx, '−' + st.scale, gx - 2, g1 + 12, { al: 'right', size: 10, c: '#ddd' }); }
    /* spettro nel punto di campionamento */
    const sy0 = Math.floor(.71 * H), sy1 = H - 4, mid = (sy0 + sy1) / 2, sc = (sy1 - sy0) / 2 / st.scale;
    ctx.fillStyle = '#05080a'; ctx.fillRect(0, sy0 - 2, W, H - sy0 + 2); ctx.strokeStyle = '#345'; ctx.beginPath(); ctx.moveTo(0, mid); ctx.lineTo(W, mid); ctx.stroke();
    const g = velAt(c, st, st.gx, st.gy);
    ctx.save(); ctx.strokeStyle = '#ffd75e'; ctx.lineWidth = 1.5; const gx = st.gx * H, gy = st.gy * H, ang = st.steer * Math.PI / 180; ctx.beginPath(); ctx.moveTo(gx - Math.sin(ang) * gy, 0); ctx.lineTo(gx + Math.sin(ang) * 30, gy + 30); ctx.stroke(); ctx.strokeRect(gx - 6, gy - 3, 12, 6); ctx.restore();
    if (g) { const r2 = rng(5); for (let px = 0; px < W; px++) { const tt = (px / W) * 2.7 + (st.play ? Math.floor(time / 2.7) * 0 : 0), dv = dopVd(c, st, st.gx, st.gy, tt); if (!dv) continue; let vt = dv.vd / (Math.abs(dv.cos) > .26 ? Math.abs(dv.cos) : 1) * Math.sign(dv.cos || 1);
        for (let k = 0; k < 14; k++) { let v = vt * (.55 + .45 * r2()); let yv = v * sc; if (Math.abs(v) > st.scale) { v = ((v / st.scale + 1) % 2 + 2) % 2 - 1; yv = v * st.scale * sc; } ctx.fillStyle = `rgba(230,240,255,${.25 + .5 * r2()})`; ctx.fillRect(px, mid - yv, 1, 1.5); } }
      const cur = (st.play ? (time % 2.7) / 2.7 : .12 / 2.7) * W; ctx.fillStyle = '#ffd75e'; ctx.fillRect(cur, sy0, 1.5, sy1 - sy0); }
    tag(ctx, IT() ? 'Doppler spettrale nel cursore' : 'Spectral Doppler at the gate', 8, sy0 + 12, { size: 11, c: '#9ab' });
  },
  click(x, y, c, st) { if (y < DOP.img && velAt(c, st, x, y)) { st.gx = x; st.gy = y; return true; } return false; },
  read(x, y, c, st, W, H) { if (y > DOP.img) return null; const v = velAt(c, st, x, y), d = dopB(c, st, W, H), px = Math.floor(x * H), py = Math.floor(y * H); if (px < 0 || px >= W) return null;
    return v ? `${t(v.V.nm)}${v.V.dvt ? (IT() ? ' · trombizzata, niente flusso' : ' · thrombosed, no flow') : ''}` : tname(d.lm.keys[d.lm.lab[py * W + px]]); },
  info(c, st) {
    const g = velAt(c, st, st.gx, st.gy); if (!g) return `<p class="small muted">${IT() ? 'Tocca un vaso per mettere lì il cursore del Doppler spettrale.' : 'Tap a vessel to put the spectral Doppler gate there.'}</p>`;
    let psv = 0, cos = 1; for (let k = 0; k < 90; k++) { const dv = dopVd(c, st, st.gx, st.gy, k / 100); if (dv) { cos = dv.cos; psv = Math.max(psv, Math.abs(dv.vd)); } }
    const ang = Math.round(Math.acos(Math.min(1, Math.abs(cos))) * 180 / Math.PI), ok = ang <= 60, vel = ok ? Math.round(psv / Math.abs(cos)) : null;
    let s = `<p><b>${t(g.V.nm)}</b> · ${IT() ? 'angolo tra fascio e flusso' : 'beam-to-flow angle'} <b>${ang}°</b></p>`;
    if (!ok) s += `<p class="small" style="color:var(--acc)">${IT() ? 'Angolo oltre 60°: la velocità misurata non è affidabile (a 90° il Doppler non vede nulla). Cambia l\'inclinazione del fascio.' : 'Angle above 60°: the measured velocity is unreliable (at 90° Doppler sees nothing). Change the beam steering.'}</p>`;
    else if (g.V.vein) s += `<p class="small">${IT() ? 'Flusso venoso lento e continuo, che cambia col respiro.' : 'Slow, continuous venous flow that varies with breathing.'}</p>`;
    else { s += `<p>${IT() ? 'Velocità di picco sistolico (PSV)' : 'Peak systolic velocity (PSV)'} ≈ <b>${vel} cm/s</b></p>`;
      if (c.v === 'car' && g.V.nm[0].includes('interna')) s += `<p class="small">${vel >= 230 ? (IT() ? 'PSV ≥ 230 cm/s nella carotide interna: compatibile con stenosi ≥ 70 % (criteri di consenso SRU 2003).' : 'ICA PSV ≥ 230 cm/s: consistent with ≥ 70 % stenosis (SRU 2003 consensus criteria).') : vel >= 125 ? (IT() ? 'PSV 125–230 cm/s: compatibile con stenosi 50–69 %.' : 'PSV 125–230 cm/s: consistent with 50–69 % stenosis.') : (IT() ? 'PSV < 125 cm/s: nessuna stenosi emodinamica (< 50 %).' : 'PSV < 125 cm/s: no haemodynamic stenosis (< 50 %).')}</p>`;
      if (vel > st.scale && st.col) s += `<p class="small" style="color:var(--acc2)">${IT() ? 'La velocità supera la scala: nel colore compare l\'aliasing (rosso che diventa blu passando per il giallo). Alza la scala.' : 'Velocity exceeds the scale: aliasing appears in the colour (red turning blue through yellow). Raise the scale.'}</p>`; }
    return s;
  }
};

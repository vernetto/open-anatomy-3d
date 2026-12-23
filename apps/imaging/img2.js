/* Immagini dimostrative 2: PET, SPECT, MOC (DXA), mammografia, angiografia, fluoroscopia, scintigrafia,
   ortopantomografia, endoscopia, termografia. Figure schematiche generate al volo, valori indicativi. */
'use strict';
const sideLR = (m) => m ? (IT() ? 'sinistro' : 'left') : (IT() ? 'destro' : 'right');

/* =================================================================== PET (MIP coronale) */
function petShapes(p = {}) {
  const cx = .25, S = [], hg = p.hyper, mus = hg ? 2.6 : .7;
  const nm = (a, b) => ({ nm: [a, b] });
  S.push(E(cx, .075, .055, .068, 0, { d: .7, prof: 'soft', ...nm('Testa', 'Head') }), Ln([[cx, .13], [cx, .19]], .06, { d: .6, ...nm('Collo', 'Neck') }));
  S.push(P([[.13, .2], [.37, .2], [.36, .36], [.35, .55], [.15, .55], [.14, .36]], { d: mus, tex: .15, ts: 30, prof: 'flat', ...nm('Muscoli e tessuti molli del tronco', 'Trunk muscles and soft tissue') }));
  for (const s of [-1, 1]) { S.push(Ln([[cx + s * .115, .21], [cx + s * .15, .38], [cx + s * .165, .52]], .045, { d: mus * .9, ...nm('Muscoli del braccio', 'Arm muscles') }), Ln([[cx + s * .05, .55], [cx + s * .06, .75], [cx + s * .065, .97]], .07, { d: mus, ...nm('Muscoli della coscia e della gamba', 'Thigh and leg muscles') }));
    S.push(E(cx + s * .035, .118, .012, .016, 0, { d: 2.2, prof: 'round', ...nm('Ghiandola parotide (captazione normale)', 'Parotid gland (normal uptake)') }), E(cx + s * .012, .135, .008, .008, 0, { d: 3, prof: 'round', ...nm('Tonsilla (captazione normale)', 'Tonsil (normal uptake)') }));
    S.push(E(cx + s * .045, .44, .018, .035, s * -.2, { d: 4.5, prof: 'round', ...nm('Rene (eliminazione del tracciante)', 'Kidney (tracer excretion)') }), E(cx + s * .04, .445, .007, .012, 0, { d: 9, prof: 'round', ...nm('Pelvi renale con urina radioattiva', 'Renal pelvis with radioactive urine') }), Ln([[cx + s * .04, .46], [cx + s * .03, .54], [cx + s * .015, .575]], .005, { d: 3, ...nm('Uretere', 'Ureter') }));
    S.push(E(cx + s * .05, .53, .04, .028, 0, { d: 1.5, prof: 'round', ...nm('Midollo osseo del bacino', 'Pelvic bone marrow') })); }
  S.push(E(cx, .07, .045, .055, 0, { d: hg ? 4.5 : 9, prof: 'soft', ...nm('Encefalo (corteccia: grande consumo di glucosio)', 'Brain (cortex: high glucose use)') }));
  S.push(Ln([[cx, .19], [cx, .53]], .018, { d: 1.6, ...nm('Midollo osseo della colonna', 'Spinal bone marrow') }));
  S.push(E(cx - .04, .39, .075, .045, -.2, { d: 2.3, tex: .08, ...nm('Fegato (riferimento: SUV medio circa 2–2,5)', 'Liver (reference: mean SUV about 2–2.5)') }), E(cx + .07, .385, .03, .04, .2, { d: p.lym ? 4.5 : 1.9, ...nm(p.lym ? 'Milza (coinvolta dalla malattia)' : 'Milza', p.lym ? 'Spleen (involved by disease)' : 'Spleen') }));
  S.push(F((x, y) => { const a = ((x - .27) / .045) ** 2 + ((y - .3) / .035) ** 2, b = ((x - .272) / .026) ** 2 + ((y - .302) / .018) ** 2; return a < 1 && b > 1 ? 1 : -1; }, [.2, .25, .33, .35], { d: hg ? 9 : (p.heart || 3.5), ...nm('Miocardio (captazione variabile)', 'Myocardium (variable uptake)') }));
  S.push(F((x, y) => y > .42 && y < .54 && Math.abs(x - cx) < .08 ? clamp(fbm(x * 25, y * 25) + .2, 0, 1) : -1, [.17, .42, .33, .54], { d: 2.6, prof: 'dep', ...nm('Intestino (captazione fisiologica variabile)', 'Bowel (variable physiological uptake)') }));
  S.push(E(cx, .585, .03, .022, 0, { d: 22, prof: 'round', ...nm('Vescica (urina radioattiva)', 'Bladder (radioactive urine)') }));
  const L = (x, y, r, d, a, b) => S.push(E(x, y, r, r * 1.2, 0, { d, prof: 'round', nm: [a, b] }));
  if (p.lym) { L(cx - .035, .16, .009, 9, 'Linfonodo cervicale destro', 'Right cervical node'); L(cx + .033, .17, .01, 10, 'Linfonodo cervicale sinistro', 'Left cervical node'); L(cx + .045, .195, .009, 8.5, 'Linfonodo sovraclaveare sinistro', 'Left supraclavicular node');
    S.push(E(cx + .005, .25, .018, .028, 0, { d: 12, prof: 'round', nm: ['Massa linfonodale del mediastino', 'Mediastinal nodal mass'] })); L(cx - .1, .24, .009, 7, 'Linfonodo ascellare destro', 'Right axillary node'); L(cx + .005, .47, .01, 8, 'Linfonodi lomboaortici', 'Para-aortic nodes'); L(cx - .05, .6, .009, 6, 'Linfonodo inguinale destro', 'Right inguinal node'); }
  if (p.nod) { L(cx - .055, .275, .014, hg ? 3.4 : 9.5, 'Nodulo polmonare destro ipermetabolico', 'Hypermetabolic right lung nodule'); L(cx - .025, .27, .008, hg ? 2.5 : 6, 'Linfonodo dell\'ilo destro', 'Right hilar node'); }
  if (p.bat) for (const s of [-1, 1]) { S.push(E(cx + s * .05, .19, .028, .013, s * .3, { d: 6.5, tex: .3, prof: 'soft', nm: ['Grasso bruno (paziente infreddolito)', 'Brown fat (cold patient)'] }), E(cx + s * .035, .16, .012, .02, 0, { d: 5, prof: 'soft', nm: ['Grasso bruno del collo', 'Neck brown fat'] }));
    for (let i = 0; i < 6; i++) S.push(E(cx + s * .022, .22 + i * .03, .006, .009, 0, { d: 4.5, prof: 'round', nm: ['Grasso bruno paravertebrale', 'Paravertebral brown fat'] })); }
  return S;
}
function petData(c, W, H) {
  return cached(`pet|${c.id}|${W}`, () => { const S = petShapes(c.p), a = accum(S, W, H, 'max'); for (let i = 0; i < a.length; i++) a[i] += .15; blur(a, W, H, 2, 2); const b = Float32Array.from(a), r = rng(11); for (let i = 0; i < b.length; i++) b[i] *= Math.max(0, 1 + .16 * gauss(r)); blur(b, W, H, 1, 1); return { a, b, S }; });
}
VIEW.pet = {
  A: () => .5,
  ctrls: () => [{ k: 'suv', ty: 'range', lab: ['Scala: SUV massimo mostrato', 'Scale: maximum SUV shown'], min: 2, max: 20, step: .5 }, { k: 'map', ty: 'seg', lab: ['Colori', 'Colours'], o: [['inv', ['Bianco e nero', 'Black and white']], ['hot', ['Caldo', 'Hot']]] }],
  def: () => ({ suv: 7, map: 'inv' }),
  draw(ctx, W, H, c, st) { const { b } = petData(c, W, H); paint(ctx, b, W, H, st.map === 'inv' ? 'gray' : 'hot', st.map === 'inv' ? v => 1 - v / st.suv : v => v / st.suv);
    const dark = st.map === 'inv' ? '#1a2a6a' : '#ffd75e'; tag(ctx, IT() ? 'D' : 'R', 8, 22, { b: 1, size: 15, c: dark, sh: st.map !== 'inv' }); tag(ctx, 'MIP · ANT', W - 6, 22, { al: 'right', size: 11, c: dark, sh: st.map !== 'inv' });
    tag(ctx, `SUV 0–${fx(st.suv)}`, W - 6, H - 8, { al: 'right', size: 11, c: dark, sh: st.map !== 'inv' }); },
  read(x, y, c, st, W, H) { const { a, S } = petData(c, W, H), px = Math.floor(x * H), py = Math.floor(y * H); if (px < 0 || px >= W || py < 0 || py >= H) return null; const v = a[py * W + px];
    let n = null; for (let i = S.length - 1; i >= 0; i--) if (S[i].nm && inShape(S[i], x, y) >= 0) { n = S[i]; break; }
    return `SUV ≈ ${fx(v.toFixed(1))}${n ? ' · ' + t(n.nm) : ''}`; }
};

/* =================================================================== SPECT di perfusione miocardica */
const SP = { cols: [.17, .5, .83], rows: [.27, .73], R: [.068, .092, .1], be: [1.3, .27, .2], be2: [1.3, .73, .2] };
function perf(c, th, lv, ph) {
  let v = 1 - .07 * Math.max(0, Math.sin(th)) * (c.p && c.p.male ? 1 : 0);
  for (const d of (c.p && c.p.def) || []) { const dd = Math.atan2(Math.sin(th - d.th), Math.cos(th - d.th)), ang = Math.exp(-((dd / d.w) ** 2)), lvw = lv >= d.l0 - .1 && lv <= d.l1 + .1 ? Math.min(1, Math.min(lv - d.l0 + .1, d.l1 + .1 - lv) / .12) : 0; v -= (ph ? d.r : d.s) * ang * clamp(lvw, 0, 1); }
  return clamp(v, 0, 1);
}
function spData(c, W, H) {
  return cached(`sp|${c.id}|${W}`, () => {
    const a = new Float32Array(W * H);
    for (let py = 0; py < H; py++) for (let px = 0; px < W; px++) { const x = (px + .5) / H, y = (py + .5) / H; let v = 0;
      if (x < 1.0) { const ci = Math.min(2, Math.floor(x / .333)), ri = y < .5 ? 0 : 1, dx = x - SP.cols[ci], dy = y - SP.rows[ri], r = Math.hypot(dx, dy), th = Math.atan2(dy, dx), R = SP.R[ci];
        v = perf(c, th, [.1, .5, .9][ci], ri) * Math.exp(-(((r - R) / .022) ** 2)); }
      else { const ri = y < .5 ? 0 : 1, B = ri ? SP.be2 : SP.be, dx = x - B[0], dy = y - B[1], r = Math.hypot(dx, dy) / B[2], th = Math.atan2(dy, dx); if (r <= 1) v = perf(c, th, r, ri) * (r > .96 ? .5 : 1); }
      a[py * W + px] = v; }
    blur(a, W, H, 1, 1); addNoise(a, .025, 21); return { a };
  });
}
VIEW.spect = {
  A: () => 1.6,
  ctrls: () => [{ k: 'map', ty: 'seg', lab: ['Colori', 'Colours'], o: [['spect', ['Termica', 'Thermal']], ['gray', ['Grigi', 'Grey']]] }, { k: 'mx', ty: 'range', lab: ['Saturazione', 'Saturation'], min: .5, max: 1.3, step: .05 }],
  def: () => ({ map: 'spect', mx: 1 }),
  draw(ctx, W, H, c, st) { const { a } = spData(c, W, H); paint(ctx, a, W, H, st.map, v => v / st.mx);
    const o = { size: 12, c: '#cfe', al: 'center' }, X = x => x * H;
    tag(ctx, 'STRESS', X(.5), X(.045), { ...o, b: 1, c: '#ffd75e' }); tag(ctx, IT() ? 'RIPOSO' : 'REST', X(.5), X(.515), { ...o, b: 1, c: '#ffd75e' });
    ['Apice|Apical', 'Medio|Mid', 'Base|Basal'].forEach((s, i) => { tag(ctx, s.split('|')[IT() ? 0 : 1], X(SP.cols[i]), X(.43), o); tag(ctx, s.split('|')[IT() ? 0 : 1], X(SP.cols[i]), X(.89), o); });
    for (const B of [SP.be, SP.be2]) { tag(ctx, 'ANT', X(B[0]), X(B[1] - B[2] - .012), o); tag(ctx, 'INF', X(B[0]), X(B[1] + B[2] + .035), o); tag(ctx, IT() ? 'SETTO' : 'SEPT', X(B[0] - B[2] - .05), X(B[1] + .01), o); tag(ctx, 'LAT', X(B[0] + B[2] + .04), X(B[1] + .01), o); }
    tag(ctx, IT() ? 'asse corto' : 'short axis', X(.04), X(.08), { size: 11, c: '#9ab' }); tag(ctx, IT() ? 'mappa polare' : 'polar map', X(1.55), X(.04), { size: 11, c: '#9ab', al: 'right' }); },
  read(x, y, c) { let th, lv, ph = y < .5 ? 0 : 1;
    if (x < 1) { const ci = Math.min(2, Math.floor(x / .333)), dx = x - SP.cols[ci], dy = y - SP.rows[ph], r = Math.hypot(dx, dy); if (Math.abs(r - SP.R[ci]) > .035) return null; th = Math.atan2(dy, dx); lv = [.1, .5, .9][ci]; }
    else { const B = ph ? SP.be2 : SP.be, r = Math.hypot(x - B[0], y - B[1]) / B[2]; if (r > 1) return null; th = Math.atan2(y - B[1], x - B[0]); lv = r; }
    const deg = (th * 180 / Math.PI + 360) % 360, wall = deg > 45 && deg <= 135 ? ['inferiore', 'inferior'] : deg > 135 && deg <= 225 ? ['settale', 'septal'] : deg > 225 && deg <= 315 ? ['anteriore', 'anterior'] : ['laterale', 'lateral'];
    const lev = lv < .3 ? ['apicale', 'apical'] : lv < .66 ? ['medio', 'mid'] : ['basale', 'basal'];
    return `${ph ? (IT() ? 'Riposo' : 'Rest') : 'Stress'} · ${IT() ? 'parete' : 'wall'} ${t(wall)}, ${IT() ? 'segmento' : 'segment'} ${t(lev)} · ${IT() ? 'perfusione' : 'perfusion'} ${Math.round(perf(c, th, lv, ph) * 100)} %`; }
};

/* =================================================================== MOC (DXA lombare) */
const VERT = [['T12', .1, .13], ['L1', .25, .145], ['L2', .41, .155], ['L3', .575, .165], ['L4', .745, .17], ['L5', .91, .17]];
const BMD_REF = { m: 1.047, sd: .11 };
function mocShapes(c) {
  const b = c.p.bmd, S = [E(.4, .5, .5, .65, 0, { d: .35, prof: 'soft', tex: .1 })];
  S.push(E(.06, 1.0, .12, .1, 0, { d: .5, prof: 'round', nm: ['Cresta iliaca', 'Iliac crest'] }), E(.74, 1.0, .12, .1, 0, { d: .5, prof: 'round', nm: ['Cresta iliaca', 'Iliac crest'] }));
  for (const s of [-1, 1]) S.push(Ln([[.4 + s * .08, .1], [.4 + s * .25, .16], [.4 + s * .33, .26]], .025, { d: .45, prof: 'round', nm: ['Dodicesima costa', 'Twelfth rib'] }));
  VERT.forEach(([n, y, w], i) => { const bm = i === 0 ? .9 : i === 5 ? 1.0 : b[i - 1], d = bm * 1.05, h = .062;
    S.push(F((x, yy) => Math.pow(Math.abs((x - .4) / w * 2), 4) + Math.pow(Math.abs((yy - y) / h), 4) < 1 ? 1 : -1, [.4 - w, y - h, .4 + w, y + h], { d, tex: .12, ts: 40, nm: [`Vertebra ${n}`, `${n} vertebra`], v: i }));
    for (const s of [-1, 1]) S.push(Ln([[.4 + s * w * .45, y - .01], [.4 + s * w * 1.15, y - .02]], .018, { d: d * .5, prof: 'round' }), E(.4 + s * w * .3, y - .02, .016, .022, 0, { d: d * .35, prof: 'round' }));
    S.push(E(.4, y + .01, .014, .03, 0, { d: d * .3, prof: 'round' }));
    if (c.p.ost === i) for (const s of [-1, 1]) S.push(P([[.4 + s * w / 2, y + .03], [.4 + s * (w / 2 + .045), y + .07], [.4 + s * w / 2, y + .065]], { d: 1.3, nm: ['Osteofita (becco artrosico)', 'Osteophyte (arthritic spur)'] }), E(.4, y + .05, w * .45, .012, 0, { d: .6, nm: ['Sclerosi del piatto vertebrale', 'Endplate sclerosis'] }));
  });
  return S;
}
function mocCalc(c, st) {
  const b = c.p.bmd, ex = st.ex || [], inc = [0, 1, 2, 3].filter(i => !ex.includes(i)), agemean = BMD_REF.m - .0045 * Math.max(0, c.p.age - 45);
  const T = v => (v - BMD_REF.m) / BMD_REF.sd, Z = v => (v - agemean) / BMD_REF.sd, mean = inc.length ? inc.reduce((s, i) => s + b[i], 0) / inc.length : 0;
  const tt = T(mean), cls = tt >= -1 ? ['Normale', 'Normal', 'var(--ok)'] : tt > -2.5 ? ['Osteopenia (massa ossea ridotta)', 'Osteopenia (low bone mass)', 'var(--acc2)'] : ['Osteoporosi', 'Osteoporosis', 'var(--acc)'];
  return { b, inc, T, Z, mean, tt, zz: Z(mean), cls };
}
VIEW.moc = {
  A: () => .8,
  ctrls: () => [{ k: 'ct', ty: 'range', lab: ['Contrasto', 'Contrast'], min: .6, max: 1.8, step: .05 }],
  def: () => ({ ct: 1, ex: [] }),
  draw(ctx, W, H, c, st) {
    const a = cached(`moc|${c.id}|${W}`, () => { const a = accum(mocShapes(c), W, H); for (let i = 0; i < a.length; i++) a[i] = 1 - Math.exp(-1.1 * a[i]); blur(a, W, H, 1, 1); addNoise(a, .01, 4); return a; });
    paint(ctx, a, W, H, 'gray', v => (v - .45) * st.ct + .45);
    ctx.save(); ctx.lineWidth = 1.5; const X = x => x * H;
    VERT.slice(1, 5).forEach(([n, y, w], i) => { const ex = (st.ex || []).includes(i); ctx.strokeStyle = ex ? '#ff7b6b' : '#ffd75e'; ctx.setLineDash(ex ? [5, 4] : []); ctx.strokeRect(X(.4 - w * .62), X(y - .078), X(w * 1.24), X(.156));
      tag(ctx, n, X(.4 + w * .62 + .02), X(y + .01), { size: 14, b: 1, c: ex ? '#ff7b6b' : '#ffd75e' }); if (ex) tag(ctx, IT() ? 'esclusa' : 'excluded', X(.4 - w * .62 - .02), X(y + .01), { size: 11, al: 'right', c: '#ff7b6b' }); });
    ctx.restore(); tag(ctx, 'DXA · L1–L4', 8, 18, { size: 12, c: '#cfe' });
  },
  click(x, y, c, st) { const i = VERT.slice(1, 5).findIndex(([n, vy, w]) => Math.abs(y - vy) < .078 && Math.abs(x - .4) < w * .62); if (i < 0) return false; const ex = new Set(st.ex || []); ex.has(i) ? ex.delete(i) : ex.add(i); if (ex.size > 2) return false; st.ex = [...ex]; return true; },
  read(x, y, c, st) { const i = VERT.slice(1, 5).findIndex(([n, vy, w]) => Math.abs(y - vy) < .078 && Math.abs(x - .4) < w * .62); if (i < 0) return null; const m = mocCalc(c, st);
    return `${VERT[i + 1][0]} · BMD ${fx(m.b[i].toFixed(3))} g/cm² · T ${fx(m.T(m.b[i]).toFixed(1))}`; },
  info(c, st) { const m = mocCalc(c, st);
    return `<table class="t"><tr><th>${IT() ? 'Vertebra' : 'Vertebra'}</th><th>BMD g/cm²</th><th>T-score</th><th>Z-score</th></tr>${[0, 1, 2, 3].map(i => `<tr style="${m.inc.includes(i) ? '' : 'opacity:.45;text-decoration:line-through'}"><td>L${i + 1}</td><td>${fx(m.b[i].toFixed(3))}</td><td>${fx(m.T(m.b[i]).toFixed(1))}</td><td>${fx(m.Z(m.b[i]).toFixed(1))}</td></tr>`).join('')}
      <tr><td><b>${m.inc.map(i => 'L' + (i + 1)).join('–').replace(/–L\d–/g, '–')}</b></td><td><b>${fx(m.mean.toFixed(3))}</b></td><td><b>${fx(m.tt.toFixed(1))}</b></td><td><b>${fx(m.zz.toFixed(1))}</b></td></tr></table>
      <p style="margin-top:8px">${IT() ? 'Classificazione OMS (T-score)' : 'WHO classification (T-score)'}: <b style="color:${m.cls[2]}">${IT() ? m.cls[0] : m.cls[1]}</b></p>
      <p class="small muted">${IT() ? `${c.p.sex === 'f' ? 'Donna' : 'Uomo'} di ${c.p.age} anni. Tocca una vertebra per escluderla dal calcolo (se ne usano almeno due). Valori di riferimento didattici: ogni apparecchio ha i propri.` : `${c.p.sex === 'f' ? 'Woman' : 'Man'}, ${c.p.age}. Tap a vertebra to exclude it (at least two are used). Teaching reference values: every scanner has its own.`}</p>`; }
};

/* =================================================================== MAMMOGRAFIA (MLO destra e sinistra) */
function mamShapes(c, st) {
  const S = [], p = c.p || {}, dens = { a: .1, b: .3, c: .55, d: .85 }[st.dens || p.dens || 'b'];
  for (const m of [0, 1]) {
    const X = x => m ? 1.2 - x : x, sx = m ? -1 : 1, br = (x, y) => { const xx = m ? 1.2 - x : x; const q = ((xx - .6) / .52) ** 2 + ((y - .55) / .42) ** 2, ax = ((xx - .52) / .1) ** 2 + ((y - .2) / .18) ** 2; return xx < .6 && (q < 1 || ax < 1) ? Math.min(1, Math.max(1 - q, 1 - ax) * 6) : -1; };
    const bb = m ? [.6, 0, 1.2, 1] : [0, 0, .6, 1];
    S.push(F(br, bb, { d: .5, prof: 'dep', nm: ['Tessuto adiposo della mammella', 'Fatty breast tissue'] }));
    S.push(F((x, y) => { const xx = m ? 1.2 - x : x; return br(x, y) >= 0 && xx > .45 + (y / .62) * .15 && y < .62 ? 1 : -1; }, bb, { d: .45, nm: ['Muscolo grande pettorale', 'Pectoralis major muscle'] }));
    S.push(F((x, y) => { if (br(x, y) < .05) return -1; const xx = m ? 1.2 - x : x, g = fbm(xx * 7 + m * .7, y * 7 + m * .3, 5) + .55 * Math.exp(-(((y - .45) / .2) ** 2)) * clamp((xx - .12) / .2, 0, 1); return clamp((g - (.55 - dens * 1.0)) * 2.5, 0, 1); }, bb, { d: .55, prof: 'dep', nm: ['Tessuto fibroghiandolare', 'Fibroglandular tissue'] }));
    const r = rng(31 + m); for (let i = 0; i < 9; i++) { const a = (r() - .5) * 1.6, len = .25 + r() * .2; S.push(Ln(smooth([[X(.1), .56], [X(.1 + Math.cos(a) * len * .5), .56 + Math.sin(a) * len * .5], [X(.1 + Math.cos(a) * len), .56 + Math.sin(a) * len * 1.1]], 5), .005, { d: .06, nm: ['Dotti e legamenti di Cooper', 'Ducts and Cooper\'s ligaments'] })); }
    S.push(E(X(.085), .56, .016, .02, 0, { d: .25, prof: 'round', nm: ['Capezzolo', 'Nipple'] }));
  }
  const nm = (a, b) => ({ nm: [a, b] });
  if (p.spic) { const [cx, cy] = p.spic; S.push(E(cx, cy, .028, .025, .4, { d: .55, prof: 'round', ...nm('Massa spiculata', 'Spiculated mass') })); const r = rng(8);
    for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283 + r() * .3, L = .04 + r() * .05; S.push(Ln([[cx + Math.cos(a) * .02, cy + Math.sin(a) * .02], [cx + Math.cos(a) * L, cy + Math.sin(a) * L]], [.006, .0015], { d: .3, ...nm('Spicule (margini a raggiera)', 'Spicules (radiating margins)') })); } }
  if (p.calc) { const [cx, cy] = p.calc, r = rng(12); for (let i = 0; i < 22; i++) { const tt = r(), x = cx - .03 + tt * .05 + (r() - .5) * .012, y = cy - .02 + tt * .035 + (r() - .5) * .012, s = .0012 + r() * .0022; S.push(E(x, y, s * (1 + r()), s, r() * 3, { d: 2.4, ...nm('Microcalcificazioni pleomorfe a gruppo', 'Clustered pleomorphic microcalcifications') })); } }
  if (p.ben) { const [cx, cy] = p.ben; S.push(E(cx, cy, .036, .026, .3, { d: .42, prof: 'soft', ...nm('Nodulo ovale a margini netti', 'Oval, circumscribed mass') })); S.push(E(cx + .004, cy - .002, .006, .005, 0, { d: 1.5, prof: 'round', ...nm('Calcificazione grossolana («a popcorn»)', 'Coarse "popcorn" calcification') })); }
  return S;
}
VIEW.mam = {
  A: () => 1.2, hi: 560,
  ctrls: c => [{ k: 'dens', ty: 'seg', lab: ['Densità del seno (ACR)', 'Breast density (ACR)'], o: [['a', 'a'], ['b', 'b'], ['c', 'c'], ['d', 'd']] }, { k: 'ct', ty: 'range', lab: ['Contrasto', 'Contrast'], min: .7, max: 2, step: .05 }],
  def: c => ({ dens: (c.p && c.p.dens) || 'b', ct: 1.15 }),
  draw(ctx, W, H, c, st) {
    const a = cached(`mam|${c.id}|${st.dens}|${W}`, () => { const a = accum(mamShapes(c, st), W, H); for (let i = 0; i < a.length; i++) a[i] = 1 - Math.exp(-1.6 * a[i]); blur(a, W, H, 1, 1); addNoise(a, .01, 6); return a; });
    paint(ctx, a, W, H, 'gray', v => (v - .4) * st.ct + .35);
    ctx.fillStyle = '#334'; ctx.fillRect(W / 2 - 1, 0, 2, H);
    tag(ctx, 'R MLO', 12, 24, { b: 1, size: 14, c: '#ffd75e' }); tag(ctx, 'L MLO', W - 12, 24, { b: 1, size: 14, c: '#ffd75e', al: 'right' });
  },
  read: () => null
};

/* =================================================================== ANGIOGRAFIA */
function angioTree(c) {
  const p = c.p || {};
  if (c.v === 'cor') return [
    { pts: smooth([[.52, .3], [.47, .335]]), w: [.02, .019], t0: 0, nm: ['Tronco comune della coronaria sinistra', 'Left main coronary artery'] },
    { pts: smooth([[.47, .335], [.41, .40], [.34, .51], [.28, .65], [.23, .79]]), w: [.017, .006], t0: .04, sten: p.sten ? [.18, .8] : null, nm: ['Arteria discendente anteriore (IVA)', 'Left anterior descending artery (LAD)'] },
    { pts: smooth([[.395, .425], [.45, .51], [.5, .61]]), w: [.009, .004], t0: .12, dl: p.sten ? .2 : 0, nm: ['Ramo diagonale', 'Diagonal branch'] },
    { pts: smooth([[.31, .575], [.37, .66], [.4, .75]]), w: [.008, .004], t0: .2, dl: p.sten ? .2 : 0, nm: ['Ramo diagonale', 'Diagonal branch'] },
    { pts: smooth([[.47, .335], [.52, .42], [.58, .52], [.62, .64], [.62, .76]]), w: [.015, .006], t0: .04, nm: ['Arteria circonflessa', 'Circumflex artery'] },
    { pts: smooth([[.57, .5], [.66, .56], [.72, .66]]), w: [.009, .004], t0: .13, nm: ['Ramo marginale ottuso', 'Obtuse marginal branch'] },
    { pts: smooth([[.61, .61], [.69, .7], [.72, .8]]), w: [.008, .004], t0: .18, nm: ['Ramo marginale ottuso', 'Obtuse marginal branch'] }];
  const occ = p.occ;
  return [
    { pts: smooth([[.5, -.02], [.5, .12]]), w: [.03, .028], t0: 0, nm: ['Arteria femorale comune', 'Common femoral artery'] },
    { pts: smooth([[.5, .12], [.485, .3], [.47, .45]]), w: [.022, .02], t0: .05, nm: ['Arteria femorale superficiale', 'Superficial femoral artery'] },
    { pts: smooth([[.47, .45], [.455, .6], [.447, .72]]), w: [.02, .019], t0: .14, occ: !!occ, nm: ['Arteria femorale superficiale (canale degli adduttori)', 'Superficial femoral artery (adductor canal)'] },
    { pts: smooth([[.447, .72], [.445, .86], [.47, 1.02]]), w: [.019, .018], t0: .2, dl: occ ? .35 : 0, nm: ['Arteria poplitea', 'Popliteal artery'] },
    { pts: smooth([[.5, .12], [.56, .24], [.6, .42], [.62, .6]]), w: [.022, .01], t0: .05, nm: ['Arteria femorale profonda', 'Deep femoral (profunda) artery'] },
    { pts: smooth([[.56, .25], [.66, .32], [.72, .38]]), w: [.008, .004], t0: .1, nm: ['Ramo muscolare', 'Muscular branch'] },
    { pts: smooth([[.6, .42], [.68, .5], [.7, .6]]), w: [.007, .004], t0: .14, nm: ['Ramo muscolare', 'Muscular branch'] },
    ...(occ ? [{ pts: smooth([[.61, .52], [.56, .6], [.53, .66], [.49, .7], [.455, .74]]), w: [.006, .005], t0: .2, coll: 1, nm: ['Circolo collaterale', 'Collateral vessels'] },
      { pts: smooth([[.62, .6], [.58, .7], [.52, .74], [.47, .78]]), w: [.005, .004], t0: .24, coll: 1, nm: ['Circolo collaterale', 'Collateral vessels'] }] : [])];
}
function angioBg(c, W, H) {
  return cached(`abg|${c.v}|${W}`, () => { const S = c.v === 'cor'
    ? [E(.5, .6, .8, .9, 0, { d: .7, prof: 'soft' }), E(.42, .62, .3, .26, -.3, { d: .25, prof: 'round' }), Ln([[.78, 0], [.78, 1]], .09, { d: .35, prof: 'round' }), ...[0, 1, 2, 3, 4, 5].map(i => Ln(smooth([[.95, .05 + i * .16], [.6, .02 + i * .16], [.2, .1 + i * .16]]), .022, { d: .18, prof: 'round' })), P([[0, .86], [.4, .8], [.8, .84], [1, .9], [1, 1], [0, 1]], { d: .3 })]
    : [E(.55, .5, .4, .8, 0, { d: .8, prof: 'soft' }), Ln([[.62, -.05], [.55, 1.05]], .13, { d: .8, prof: 'round' }), Ln([[.62, -.05], [.55, 1.05]], .065, { d: -.35, prof: 'round' }), E(.56, .97, .1, .05, 0, { d: .4, prof: 'round' })];
    const a = accum(S, W, H); return a; });
}
function angioFill(V, s, tt, c) {
  const delay = (V.dl || 0) + (V.coll ? .15 : 0), arrive = V.t0 + s * .35 + delay, f = clamp((tt - arrive) / .06, 0, 1), wash = clamp((tt - (arrive + .45)) / .25, 0, 1);
  return f * (1 - wash) * (V.coll ? .8 : 1);
}
VIEW.angio = {
  A: () => 1, anim: () => true,
  ctrls: c => [{ k: 'tt', ty: 'range', lab: ['Tempo dall\'iniezione', 'Time since injection'], min: 0, max: 1, step: .01 }, { k: 'play', ty: 'tog', lab: ['Riproduci in sequenza', 'Play the run'] },
    ...(c.v === 'leg' ? [{ k: 'sub', ty: 'tog', lab: ['Sottrazione digitale (DSA)', 'Digital subtraction (DSA)'] }] : [])],
  def: c => ({ tt: .5, play: 0, sub: c.v === 'leg' ? 1 : 0 }),
  draw(ctx, W, H, c, st, time) {
    const tt = st.play ? (time % 3.2) / 3.2 * 1.1 : st.tt, bg = angioBg(c, W, H), S = [];
    for (const V of angioTree(c)) { const P2 = V.pts, n = P2.length - 1; let len = 0; const L = [0]; for (let i = 0; i < n; i++) { len += Math.hypot(P2[i + 1][0] - P2[i][0], P2[i + 1][1] - P2[i][1]); L.push(len); }
      for (let i = 0; i < n; i++) { const s = L[i] / len, s2 = L[i + 1] / len; let w0 = V.w[0] + (V.w[1] - V.w[0]) * s, w1 = V.w[0] + (V.w[1] - V.w[0]) * s2;
        if (V.sten) { const k = x => 1 - V.sten[1] * Math.exp(-(((x - V.sten[0]) / .03) ** 2)); w0 *= k(s); w1 *= k(s2); }
        let f = angioFill(V, s, tt, c); if (V.sten && s > V.sten[0]) f *= clamp((tt - V.t0 - .2 - s * .5) / .1, 0, 1) * .85;
        if (V.occ && s > .12) f = s > .9 ? f * clamp((tt - .55) / .15, 0, 1) * .6 : 0;
        if (f > .01) S.push(Ln([P2[i], P2[i + 1]], [w0, w1], { d: f * 1.6, prof: 'round' })); } }
    if (c.v === 'cor') S.push(Ln(smooth([[.8, 1.05], [.74, .7], [.66, .45], [.6, .3], [.53, .29]]), .01, { d: .9, prof: 'round' }));
    const a = accum(S, W, H), out = new Float32Array(W * H);
    for (let i = 0; i < W * H; i++) out[i] = st.sub ? 1 - Math.exp(-1.4 * a[i]) : 1 - Math.exp(-1.2 * (bg[i] + a[i]));
    blur(out, W, H, 1, 1); addNoise(out, .015, Math.floor(tt * 50));
    paint(ctx, out, W, H, 'inv', v => st.sub ? v * 1.1 : (v - .25) * 1.4);
    tag(ctx, st.sub ? 'DSA' : (c.v === 'cor' ? (IT() ? 'Coronarografia' : 'Coronary angiogram') : (IT() ? 'Senza sottrazione' : 'No subtraction')), 10, 22, { size: 12, c: '#ffd75e', b: 1 });
    tag(ctx, `t = ${fx((tt * 4).toFixed(1))} s`, W - 10, H - 10, { al: 'right', size: 12, c: '#ffd75e' });
  },
  read(x, y, c) { for (const V of angioTree(c)) if (inShape(Ln(V.pts, Math.max(V.w[0], .012) * 1.6), x, y) >= 0) return t(V.nm) + (V.occ ? (IT() ? ' · non si riempie: occlusa' : ' · does not fill: occluded') : V.sten ? (IT() ? ' · restringimento prossimale' : ' · proximal narrowing') : ''); return null; }
};

/* =================================================================== FLUOROSCOPIA (videofluoroscopia della deglutizione) */
const PATH_BOLUS = smooth([[.27, .42], [.33, .405], [.4, .395], [.46, .405], [.51, .44], [.53, .5], [.54, .56], [.548, .62], [.552, .72], [.556, .85], [.56, 1.05]], 10);
const PATH_LEN = (() => { const L = [0]; for (let i = 1; i < PATH_BOLUS.length; i++) L.push(L[i - 1] + Math.hypot(PATH_BOLUS[i][0] - PATH_BOLUS[i - 1][0], PATH_BOLUS[i][1] - PATH_BOLUS[i - 1][1])); return L; })();
function alongPath(s) { const T = PATH_LEN[PATH_LEN.length - 1] * clamp(s, 0, 1); let i = 1; while (i < PATH_LEN.length - 1 && PATH_LEN[i] < T) i++; const f = (T - PATH_LEN[i - 1]) / (PATH_LEN[i] - PATH_LEN[i - 1] || 1); return [PATH_BOLUS[i - 1][0] + (PATH_BOLUS[i][0] - PATH_BOLUS[i - 1][0]) * f, PATH_BOLUS[i - 1][1] + (PATH_BOLUS[i][1] - PATH_BOLUS[i - 1][1]) * f]; }
function fluoroShapes(c, tt) {
  const p = c.p || {}, el = clamp((tt - .95) / .15, 0, 1) * (1 - clamp((tt - 1.65) / .2, 0, 1)), ex = -.012 * el, ey = -.035 * el, S = [];
  const nm = (a, b) => ({ nm: [a, b] });
  S.push(P([[0, 0], [.75, 0], [.8, .3], [.78, 1], [.3, 1], [.38, .7], [.3, .55], [.15, .5], [.12, .42], [.16, .3], [.1, .2], [0, .18]], { d: .8, ...nm('Tessuti molli di testa e collo', 'Head and neck soft tissue') }));
  S.push(Ln(smooth([[.17, .47], [.26, .53], [.38, .55], [.45, .5], [.47, .38], [.5, .25]]), .03, { d: .6, prof: 'round', ...nm('Mandibola', 'Mandible') }), Ln([[.16, .33], [.42, .33]], .022, { d: .55, prof: 'round', ...nm('Palato duro', 'Hard palate') }));
  for (let i = 0; i < 6; i++) S.push(E(.19 + i * .03, .355, .012, .02, 0, { d: .9, prof: 'round', ...nm('Denti superiori', 'Upper teeth') }), E(.2 + i * .03, .44, .012, .02, 0, { d: .9, prof: 'round', ...nm('Denti inferiori', 'Lower teeth') }));
  for (let i = 0; i < 7; i++) S.push(P([[.6, .27 + i * .1], [.71, .26 + i * .1], [.72, .34 + i * .1], [.61, .35 + i * .1]], { d: .45, nm: [`Vertebra C${i + 1}`, `C${i + 1} vertebra`] }));
  S.push(Ln(smooth([[.25, .39], [.36, .37], [.45, .39], [.5, .45]]), .07, { d: .1, ...nm('Lingua', 'Tongue') }));
  S.push(Ln(smooth([[.5, .2], [.535, .3], [.53, .42], [.535, .52]]), .045, { d: -.45, ...nm('Faringe (aria)', 'Pharynx (air)') }));
  S.push(Ln([[.48 + ex, .55 + ey], [.475 + ex, .63 + ey]], .035, { d: -.35, ...nm('Vestibolo laringeo', 'Laryngeal vestibule') }), Ln([[.475 + ex, .63 + ey], [.47, 1.02]], .04, { d: -.45, ...nm('Trachea (aria)', 'Trachea (air)') }));
  S.push(Ln([[.455 + ex, .632 + ey], [.497 + ex, .632 + ey]], .006, { d: .25, ...nm('Corde vocali', 'Vocal cords') }), E(.43 + ex, .5 + ey, .018, .008, -.2, { d: .6, prof: 'round', ...nm('Osso ioide', 'Hyoid bone') }));
  S.push(Ln(el > .5 ? [[.485, .45], [.505, .47]] : [[.48, .48], [.5, .42]], .006, { d: .3, ...nm('Epiglottide', 'Epiglottis') }), Ln([[.43 + ex, .56 + ey], [.44 + ex, .65 + ey]], .04, { d: .18, ...nm('Cartilagine tiroidea', 'Thyroid cartilage') }));
  const sh = Math.min(1, clamp((tt - .6) / .4, 0, 1) * .25 + clamp((tt - 1) / .6, 0, 1) * .45 + clamp((tt - 1.6) / 1.4, 0, 1) * .3), st = Math.max(0, sh - (tt < .6 ? .04 : tt < 1.6 ? .18 : .12));
  const B = { d: 1.6, prof: 'round', nm: ['Bolo di mezzo di contrasto', 'Contrast bolus'] };
  if (tt < 3.2) { const pts = []; for (let k = 0; k <= 12; k++) pts.push(alongPath(st + (sh - st) * k / 12)); S.push(Ln(pts, .03, B)); }
  if (p.res && tt > 1.3) S.push(E(.495, .455, .014, .01, 0, { ...B, d: 1.2, nm: ['Ristagno nelle vallecole', 'Vallecular residue'] }), E(.54, .575, .012, .016, 0, { ...B, d: 1.1, nm: ['Ristagno nei seni piriformi', 'Pyriform sinus residue'] }));
  if (p.pen && tt > 1.15 && tt < 2.1) S.push(Ln([[.485 + ex, .55 + ey], [.48 + ex, .6 + ey]], .012, { ...B, d: 1.2, nm: ['Penetrazione nel vestibolo laringeo (sopra le corde)', 'Penetration into the laryngeal vestibule (above the cords)'] }));
  if (p.asp && tt > 1.2) { const k = clamp((tt - 1.2) / .6, 0, 1); S.push(Ln([[.48 + ex * (1 - k), .56], [.475, .63], [.468, .63 + .25 * k]], .008, { ...B, d: 1.1, nm: ['Aspirazione: mezzo di contrasto in trachea, sotto le corde vocali', 'Aspiration: contrast in the trachea, below the vocal cords'] })); }
  return S;
}
VIEW.fluoro = {
  A: () => .9, anim: () => true,
  ctrls: () => [{ k: 'play', ty: 'tog', lab: ['Riproduci la deglutizione', 'Play the swallow'] }, { k: 'tt', ty: 'range', lab: ['Tempo (s)', 'Time (s)'], min: 0, max: 4, step: .05 },
    { k: 'pps', ty: 'seg', lab: ['Impulsi al secondo', 'Pulses per second'], o: [[30, '30'], [15, '15'], [7.5, '7,5|7.5'], [3, '3']] }],
  def: () => ({ play: 1, tt: 0, pps: 15 }),
  draw(ctx, W, H, c, st, time) {
    let tt = st.play ? (time % 4.5) : st.tt; tt = Math.floor(tt * st.pps) / st.pps; st._t = tt;
    const a = accum(fluoroShapes(c, tt), W, H); for (let i = 0; i < a.length; i++) a[i] = 1 - Math.exp(-1.3 * Math.max(0, a[i])); blur(a, W, H, 1, 1); addNoise(a, .02 * Math.sqrt(15 / st.pps) * .7, Math.floor(tt * 100));
    paint(ctx, a, W, H, 'gray');
    tag(ctx, IT() ? 'Laterale · anteriore a sinistra' : 'Lateral · anterior on the left', 10, 20, { size: 12, c: '#ffd75e' }); tag(ctx, `${fx(tt.toFixed(2))} s · ${fx(st.pps)} ${IT() ? 'impulsi/s' : 'pulses/s'}`, W - 10, H - 10, { al: 'right', size: 12, c: '#ffd75e' });
  },
  read(x, y, c, st) { const S = fluoroShapes(c, st._t || 0); for (let i = S.length - 1; i >= 0; i--) if (S[i].nm && inShape(S[i], x, y) >= 0) return t(S[i].nm); return null; },
  info(c, st) { const rel = Math.round(st.pps / 30 * 100); return `<p class="small">${IT() ? `Dose per secondo di scopia circa <b>${rel} %</b> di quella a 30 impulsi/s (in prima approssimazione proporzionale al numero di impulsi). Meno impulsi = movimento a scatti ma meno radiazioni: si sceglie il minimo che basta per vedere.` : `Dose per second of screening about <b>${rel} %</b> of that at 30 pulses/s (roughly proportional to the number of pulses). Fewer pulses = jerkier motion but less radiation: choose the lowest that still shows what you need.`}</p>`; }
};

/* =================================================================== SCINTIGRAFIA (ossea total body e tiroidea) */
function skel(cx, post, p) {
  const S = [], X = dx => post ? cx + dx : cx - dx, nm = (a, b) => ({ nm: [a, b] }), k = post ? 1 : .75;
  S.push(E(cx, .075, .05, .062, 0, { d: .9, prof: 'round', ...nm('Cranio', 'Skull') }), E(cx, .075, .04, .052, 0, { d: -.45, prof: 'round' }), Ln(smooth([[cx - .035, .1], [cx, .135], [cx + .035, .1]]), .012, { d: post ? .3 : .7, ...nm('Mandibola e massiccio facciale', 'Mandible and facial bones') }));
  for (let i = 0; i < 24; i++) { const y = .15 + i * .0148, w = .009 + i * .0004; S.push(E(cx, y, w, .0062, 0, { d: (post ? 1 : .55) * (i > 18 ? 1.1 : 1), prof: 'round', nm: [i < 5 ? `Vertebra cervicale C${i + 3}` : i < 17 ? `Vertebra dorsale D${i - 4}` : `Vertebra lombare L${i - 16}`, i < 5 ? `Cervical vertebra C${i + 3}` : i < 17 ? `Thoracic vertebra T${i - 4}` : `Lumbar vertebra L${i - 16}`] })); }
  S.push(E(cx, .53, .025, .03, 0, { d: .9, prof: 'round', ...nm('Sacro', 'Sacrum') }));
  for (const s of [1, -1]) { const lato = s > 0 ? ['destr', 'right'] : ['sinistr', 'left'];
    S.push(E(X(s * .062), .5, .045, .04, s * .3, { d: .75 * k + .1, prof: 'round', nm: [`Ala iliaca ${lato[0]}a`, `${lato[1]} iliac wing`] }), E(X(s * .022), .52, .006, .02, 0, { d: .5, prof: 'round', nm: [`Articolazione sacroiliaca ${lato[0]}a (captazione normale)`, `${lato[1]} sacroiliac joint (normal uptake)`] }));
    S.push(Ln([[X(s * .045), .58], [X(s * .006), .585]], .012, { d: post ? .4 : .75, nm: ['Pube', 'Pubis'] }), E(X(s * .05), .59, .014, .012, 0, { d: .6, prof: 'round' }));
    for (let r = 0; r < 10; r++) { const y = .19 + r * .027; S.push(Ln(smooth([[X(s * .012), y], [X(s * .065), y - .006], [X(s * .1), y + .025], [X(s * .09), y + .07]], 5), .0075, { d: .42 * k, nm: [`${r + 1}ª costa ${lato[0]}a`, `${lato[1]} rib ${r + 1}`] })); }
    S.push(Ln([[X(s * .012), .185], [X(s * .09), .178]], .01, { d: post ? .4 : .75, nm: [`Clavicola ${lato[0]}a`, `${lato[1]} clavicle`] }), P([[X(s * .05), .2], [X(s * .11), .2], [X(s * .07), .31]], { d: post ? .5 : .2, nm: [`Scapola ${lato[0]}a`, `${lato[1]} scapula`] }));
    S.push(E(X(s * .115), .205, .016, .016, 0, { d: .9, prof: 'round', nm: [`Spalla ${lato[0]}a`, `${lato[1]} shoulder`] }), Ln([[X(s * .118), .21], [X(s * .135), .37]], .018, { d: .65, prof: 'round', nm: [`Omero ${lato[0]}o`, `${lato[1]} humerus`] }), E(X(s * .136), .372, .012, .012, 0, { d: .7, prof: 'round', nm: [`Gomito ${lato[0]}o`, `${lato[1]} elbow`] }));
    S.push(Ln([[X(s * .137), .375], [X(s * .15), .52]], .012, { d: .5, prof: 'round', nm: ['Avambraccio', 'Forearm'] }), E(X(s * .153), .55, .016, .03, 0, { d: .6, prof: 'round', nm: ['Polso e mano', 'Wrist and hand'] }));
    S.push(E(X(s * .058), .565, .016, .016, 0, { d: .85, prof: 'round', nm: [`Anca ${lato[0]}a`, `${lato[1]} hip`] }), Ln([[X(s * .062), .57], [X(s * .055), .78]], .022, { d: .62, prof: 'round', nm: [`Femore ${lato[0]}o`, `${lato[1]} femur`] }), E(X(s * .055), .79, .02, .016, 0, { d: .95, prof: 'round', nm: [`Ginocchio ${lato[0]}o`, `${lato[1]} knee`] }));
    S.push(Ln([[X(s * .055), .8], [X(s * .05), .95]], .018, { d: .6, prof: 'round', nm: [`Tibia ${lato[0]}a`, `${lato[1]} tibia`] }), E(X(s * .05), .965, .016, .014, 0, { d: .9, prof: 'round', nm: [`Caviglia e piede ${lato[0]}o`, `${lato[1]} ankle and foot`] }));
    S.push(E(X(s * .042), .4, .015, .028, 0, { d: post ? .45 : .25, prof: 'round', nm: [`Rene ${lato[0]}o (eliminazione del tracciante)`, `${lato[1]} kidney (tracer excretion)`] }));
    if (!post) S.push(Ln([[cx, .2], [cx, .31]], .016, { d: .7, prof: 'round', ...nm('Sterno', 'Sternum') })); }
  S.push(E(cx, .57, .024, .02, 0, { d: 4, prof: 'round', ...nm('Vescica (urina radioattiva)', 'Bladder (radioactive urine)') }));
  const hot = (dx, y, r, d, a, b) => S.push(E(X(dx), y, r, r * 1.15, 0, { d: d * (post ? 1 : .8), prof: 'round', nm: [a, b] }));
  if (p.met) { hot(0, .15 + 11 * .0148, .011, 3.5, 'Metastasi vertebrale (D7)', 'Vertebral metastasis (T7)'); hot(.004, .15 + 18 * .0148, .012, 3.8, 'Metastasi vertebrale (L2)', 'Vertebral metastasis (L2)'); hot(.09, .19 + 5 * .027 + .03, .008, 3, 'Metastasi costale destra', 'Right rib metastasis');
    hot(-.07, .5, .013, 3, 'Metastasi dell\'ala iliaca sinistra', 'Left iliac wing metastasis'); hot(.06, .62, .011, 3.2, 'Metastasi del femore destro', 'Right femur metastasis'); hot(-.03, .075 - .04, .01, 2.5, 'Metastasi del cranio', 'Skull metastasis'); }
  if (p.frac) for (let r = 5; r < 9; r++) hot(-.1, .19 + r * .027 + .025, .007, 3.2, 'Fratture costali allineate (trauma)', 'Aligned rib fractures (trauma)');
  if (p.cont) S.push(E(X(.05), .64, .018, .025, .4, { d: 4.5, prof: 'round', nm: ['Contaminazione da urina sulla pelle o sul pannolone (artefatto)', 'Urine contamination on skin or pad (artefact)'] }));
  if (p.inj) S.push(E(X(-.136), .375, .015, .02, 0, { d: post ? 3 : 5, prof: 'round', nm: ['Stravaso del tracciante nel punto di iniezione', 'Tracer extravasation at the injection site'] }));
  return S;
}
function thyShapes(p) {
  const S = [E(.5, .5, .5, .5, 0, { d: .08 })], g = p.hot ? .18 : 1, nm = (a, b) => ({ nm: [a, b] });
  for (const s of [-1, 1]) S.push(E(.5 + s * .3, .1, .07, .07, 0, { d: p.hot ? .12 : .35, prof: 'round', ...nm('Ghiandola salivare', 'Salivary gland') }));
  S.push(E(.42, .5, .075, .17, -.15, { d: g, prof: 'round', ...nm('Lobo tiroideo destro', 'Right thyroid lobe') }), E(.58, .5, .075, .17, .15, { d: g, prof: 'round', ...nm('Lobo tiroideo sinistro', 'Left thyroid lobe') }), E(.5, .6, .06, .03, 0, { d: g * .6, prof: 'round', ...nm('Istmo', 'Isthmus') }));
  if (p.hot) S.push(E(.42, .56, .05, .055, 0, { d: 3.2, prof: 'round', ...nm('Nodulo «caldo» (autonomo, iperfunzionante)', '"Hot" nodule (autonomous, overactive)') }));
  if (p.cold) S.push(E(.585, .45, .04, .045, 0, { d: -.85, prof: 'round', ...nm('Nodulo «freddo» (non capta)', '"Cold" nodule (no uptake)') }));
  return S;
}
VIEW.scint = {
  A: c => 1,
  ctrls: () => [{ k: 'mx', ty: 'range', lab: ['Intensità (saturazione)', 'Intensity (saturation)'], min: .4, max: 4, step: .1 }, { k: 'map', ty: 'seg', lab: ['Colori', 'Colours'], o: [['inv', ['Bianco e nero', 'Black and white']], ['hot', ['Caldo', 'Hot']]] }],
  def: c => ({ mx: c.v === 'thy' ? 2.2 : 1.6, map: 'inv' }),
  data(c, W, H) { return cached(`sc|${c.id}|${W}`, () => { const S = c.v === 'thy' ? thyShapes(c.p || {}) : [...skel(.25, 0, c.p || {}), ...skel(.75, 1, c.p || {})]; const a = accum(S, W, H); blur(a, W, H, c.v === 'thy' ? 3 : 2, 2); const r = rng(17); for (let i = 0; i < a.length; i++) a[i] = Math.max(0, a[i] * (1 + .25 * gauss(r)) + .02 * gauss(r)); blur(a, W, H, 1, 1); return { a, S }; }); },
  draw(ctx, W, H, c, st) { const { a } = this.data(c, W, H); paint(ctx, a, W, H, st.map === 'inv' ? 'gray' : 'hot', st.map === 'inv' ? v => 1 - v / st.mx : v => v / st.mx);
    const o = { size: 13, b: 1, c: st.map === 'inv' ? '#1a2a6a' : '#ffd75e', sh: st.map !== 'inv' };
    if (c.v === 'thy') { tag(ctx, 'ANT', W / 2, 20, { ...o, al: 'center' }); tag(ctx, IT() ? 'D' : 'R', 10, H / 2, o); tag(ctx, '99mTc', W - 10, H - 10, { ...o, b: 0, al: 'right', size: 11 }); }
    else { tag(ctx, IT() ? 'ANTERIORE' : 'ANTERIOR', W * .25, 18, { ...o, al: 'center' }); tag(ctx, IT() ? 'POSTERIORE' : 'POSTERIOR', W * .75, 18, { ...o, al: 'center' }); tag(ctx, IT() ? 'D' : 'R', 8, H * .3, o); tag(ctx, IT() ? 'D' : 'R', W - 8, H * .3, { ...o, al: 'right' }); } },
  read(x, y, c, st, W, H) { const { S } = this.data(c, W, H); for (let i = S.length - 1; i >= 0; i--) if (S[i].nm && inShape(S[i], x, y) >= 0) return t(S[i].nm); return null; }
};

/* =================================================================== ORTOPANTOMOGRAFIA */
const TOFF = [.045, .12, .19, .26, .33, .42, .53, .64], TW = [.066, .06, .07, .064, .064, .1, .098, .092];
const TNAME = [['incisivo centrale', 'central incisor'], ['incisivo laterale', 'lateral incisor'], ['canino', 'canine'], ['primo premolare', 'first premolar'], ['secondo premolare', 'second premolar'], ['primo molare', 'first molar'], ['secondo molare', 'second molar'], ['terzo molare (dente del giudizio)', 'third molar (wisdom tooth)']];
const occl = x => .52 - .05 * ((x - 1) / .7) ** 2;
function toothShapes(q, k, p) {
  const up = q === 1 || q === 2, side = q === 1 || q === 4 ? -1 : 1, x = 1 + side * TOFF[k], w = TW[k], yo = occl(x), dir = up ? -1 : 1, fdi = q * 10 + k + 1;
  const nm = [`Dente ${fdi}: ${TNAME[k][0]} ${up ? 'superiore' : 'inferiore'} ${q === 1 || q === 4 ? 'destro' : 'sinistro'}`, `Tooth ${fdi}: ${up ? 'upper' : 'lower'} ${q === 1 || q === 4 ? 'right' : 'left'} ${TNAME[k][1]}`];
  if (p.missing && p.missing.includes(fdi)) return [];
  let rot = 0, dy = 0; if (p.wis === fdi) { rot = side * -.75; dy = .07; }
  const cy = yo + dir * (.012 + .04) + dy, rootLen = k < 3 ? .16 : k < 5 ? .14 : .13, S = [];
  const R = (dx2, dy2) => { const c = Math.cos(rot), s = Math.sin(rot); return [x + dx2 * c - dy2 * s, cy + dx2 * s + dy2 * c]; };
  const roots = k >= 5 ? [-w * .25, w * .25] : [0];
  for (const rx of roots) S.push(Ln([R(rx * .6, 0), R(rx, dir * rootLen)], [w * (k >= 5 ? .36 : .5), .012], { d: .5, prof: 'round', nm }), Ln([R(rx * .6, 0), R(rx, dir * rootLen * .95)], .006, { d: -.2, nm }));
  S.push(E(...R(0, 0), w / 2, .045, rot, { d: .95, nm }), E(...R(0, dir * .006), w / 2 - .012, .032, rot, { d: -.38, nm }), E(...R(0, dir * .018), w * .18, .016, rot, { d: -.2, prof: 'round', nm }));
  if (p.fill && p.fill.includes(fdi)) S.push(E(...R(0, -dir * .02), w * .28, .014, rot, { d: 2.2, nm: [nm[0] + ' · otturazione', nm[1] + ' · filling'] }));
  if (p.car === fdi) { S.push(E(...R(w * .22, -dir * .025), .018, .016, 0, { d: -.55, prof: 'round', nm: ['Carie profonda (zona scura nella corona)', 'Deep caries (dark area in the crown)'] })); S.push(E(...R(w * .25, dir * (rootLen + .015)), .03, .026, 0, { d: -.3, prof: 'round', nm: ['Lesione periapicale (granuloma o ascesso alla radice)', 'Periapical lesion (granuloma or abscess at the root)'] })); }
  return S;
}
function optShapes(c) {
  const p = c.p || {}, S = [P([[0, 0], [2, 0], [2, 1], [0, 1]], { d: .22 })], nm = (a, b) => ({ nm: [a, b] });
  for (const m of [0, 1]) { const X = x => m ? 2 - x : x, lato = m ? ['sinistr', 'left'] : ['destr', 'right'];
    S.push(Ln([[X(.06), .2], [X(.1), 1.05]], .16, { d: .25, prof: 'round', ...nm('Colonna cervicale (immagine fantasma, normale)', 'Cervical spine (ghost image, normal)') }));
    S.push(P([[X(.2), .8], [X(.36), .82], [X(.4), .55], [X(.37), .32], [X(.31), .2], [X(.25), .21], [X(.21), .36]].map(([x, y]) => [x, y]), { d: .32, tex: .15, ts: 30, nm: [`Ramo mandibolare ${lato[0]}o`, `${lato[1]} mandibular ramus`] }), E(X(.28), .2, .04, .03, 0, { d: .3, prof: 'round', nm: [`Condilo mandibolare ${lato[0]}o`, `${lato[1]} mandibular condyle`] }));
    S.push(E(X(.62), .25, .17, .1, m ? .1 : -.1, { d: -.16, prof: 'soft', nm: [`Seno mascellare ${lato[0]}o`, `${lato[1]} maxillary sinus`] }), Ln([[X(.18), .25], [X(.5), .29]], .025, { d: .25, prof: 'round', nm: ['Arcata zigomatica', 'Zygomatic arch'] }));
    S.push(Ln(smooth([[X(.36), .5], [X(.45), .7], [X(.7), .77], [X(.86), .79]]), .014, { d: -.13, nm: [`Canale mandibolare ${lato[0]}o (nervo alveolare)`, `${lato[1]} mandibular canal (alveolar nerve)`] }), E(X(.8), .78, .012, .012, 0, { d: -.12, prof: 'round', nm: ['Forame mentoniero', 'Mental foramen'] }));
  }
  S.push(F((x, y) => x > .3 && x < 1.7 && y > occl(x) + .03 && y < .87 - .07 * ((x - 1) / .7) ** 2 ? 1 : -1, [.3, .45, 1.7, .9], { d: .34, tex: .18, ts: 35, ...nm('Corpo della mandibola', 'Body of the mandible') }));
  S.push(Ln(smooth([[.32, .79], [.6, .845], [1, .87], [1.4, .845], [1.68, .79]]), .025, { d: .25, prof: 'round', ...nm('Corticale inferiore della mandibola', 'Lower cortex of the mandible') }));
  S.push(F((x, y) => x > .42 && x < 1.58 && y > .31 && y < occl(x) - .03 ? 1 : -1, [.42, .3, 1.58, .5], { d: .26, tex: .18, ts: 35, ...nm('Osso mascellare (processo alveolare)', 'Maxilla (alveolar process)') }));
  S.push(E(1, .2, .13, .1, 0, { d: -.12, prof: 'soft', ...nm('Fosse nasali', 'Nasal cavity') }), Ln([[1, .1], [1, .3]], .012, { d: .2, ...nm('Setto nasale', 'Nasal septum') }), Ln(smooth([[.45, .345], [1, .315], [1.55, .345]]), .022, { d: .35, prof: 'round', ...nm('Palato duro', 'Hard palate') }));
  if (p.tongue) S.push(F((x, y) => x > .42 && x < 1.58 && y > .33 && y < .43 ? 1 : -1, [.42, .32, 1.58, .44], { d: -.22, ...nm('Banda scura: lingua non appoggiata al palato (aria)', 'Dark band: tongue not against the palate (air)') }));
  for (const q of [1, 2, 3, 4]) for (let k = 0; k < 8; k++) S.push(...toothShapes(q, k, p));
  if (p.fx) S.push(Ln([[1.27, .6], [1.31, .7], [1.33, .86]], .008, { d: -.38, ...nm('Rima di frattura della mandibola', 'Mandibular fracture line') }));
  if (p.ear) { S.push(E(.16, .6, .022, .022, 0, { d: 2.4, prof: 'round', ...nm('Orecchino (oggetto metallico)', 'Earring (metal object)') }), E(.16, .6, .013, .013, 0, { d: -2.4, prof: 'round' }));
    S.push(E(1.78, .42, .07, .06, 0, { d: .5, prof: 'soft', ...nm('Immagine fantasma dell\'orecchino, sul lato opposto e più in alto', 'Ghost image of the earring, on the opposite side and higher') }), E(1.78, .42, .045, .035, 0, { d: -.5, prof: 'soft' })); }
  return S;
}
VIEW.opt = {
  A: () => 2, hi: 400,
  ctrls: () => [{ k: 'ct', ty: 'range', lab: ['Contrasto', 'Contrast'], min: .6, max: 2, step: .05 }, { k: 'br', ty: 'range', lab: ['Luminosità', 'Brightness'], min: -.3, max: .3, step: .02 }],
  def: () => ({ ct: 1.1, br: 0 }),
  data(c, W, H) { return cached(`opt|${c.id}|${W}`, () => { const S = optShapes(c), a = accum(S, W, H); for (let i = 0; i < a.length; i++) a[i] = 1 - Math.exp(-1.5 * Math.max(0, a[i])); blur(a, W, H, 1, 1); addNoise(a, .012, 8); return { a, S }; }); },
  draw(ctx, W, H, c, st) { const { a } = this.data(c, W, H); paint(ctx, a, W, H, 'gray', v => (v - .45) * st.ct + .45 + st.br); tag(ctx, IT() ? 'D' : 'R', 10, 22, { b: 1, size: 16, c: '#ffd75e' }); tag(ctx, IT() ? 'S' : 'L', W - 10, 22, { b: 1, size: 16, c: '#ffd75e', al: 'right' }); },
  read(x, y, c, st, W, H) { const { S } = this.data(c, W, H); for (let i = S.length - 1; i >= 0; i--) if (S[i].nm && inShape(S[i], x, y) >= 0) return t(S[i].nm); return null; }
};

/* =================================================================== ENDOSCOPIA (rendering procedurale del lume) */
const ORG = { colon: { col: [236, 152, 122], vp: [.56, .44] }, stomach: { col: [214, 104, 92], vp: [.5, .5] }, eso: { col: [236, 178, 166], vp: [.52, .48] } };
function endoRender(c, st, W, H) {
  const o = ORG[c.v], p = c.p || {}, ins = st.ins, img = new Uint8ClampedArray(W * H * 4), nbi = st.nbi, wash = st.wash ? .35 : 0, vx = o.vp[0], vy = o.vp[1];
  for (let py = 0; py < H; py++) for (let px = 0; px < W; px++) {
    const x = (px + .5) / H, y = (py + .5) / H, i = (py * W + px) * 4, mr = Math.hypot(x - .5, y - .5);
    if (mr > .49) { img[i + 3] = 255; continue; }
    const dx = x - vx, dy = y - vy, r = Math.hypot(dx, dy) * (1.25 - .35 * ins), ang = Math.atan2(dy, dx), z = .085 / (r + .012);
    let L = clamp(1.25 / (1 + (z * .9) ** 2), 0, 1.1), col = o.col.slice(), vessel = 0, red = 0;
    if (c.v === 'colon') { const ph = z * (1.6 - .6 * ins) + .25 * Math.sin(ang * 3 + fbm(ang, z * .3)), f = Math.pow(.5 + .5 * Math.cos(6.283 * ph), 5); L *= .78 + .45 * f - .18 * Math.max(0, Math.sin(6.283 * ph)); }
    else if (c.v === 'stomach') { const f = Math.pow(.5 + .5 * Math.cos(ang * 9 + 2 * fbm(ang * 2, z * .6) + z * .4), 4); L *= .8 + .35 * f; red = .1 * f; }
    else { L *= .9 + .1 * Math.cos(ang * 5 + z); }
    const vn = 1 - Math.abs(vnoise(ang * 9, z * 4.5) + .4 * vnoise(ang * 20, z * 10)); if (vn > .9 && z < 3) vessel = clamp((vn - .9) * 10, 0, 1) * clamp(1.5 - z * .5, 0, 1);
    if (c.v === 'eso' && p.var) for (const a0 of [-2.2, -.6, 1.1, 2.6]) { const da = Math.atan2(Math.sin(ang - a0), Math.cos(ang - a0)), wd = .22 + .05 * Math.sin(z * 2); if (Math.abs(da) < wd && z < 4.5) { const h = Math.sqrt(1 - (da / wd) ** 2); col = [150 + 40 * h, 140 + 30 * h, 190 + 30 * h]; L *= .8 + .45 * h; if (vnoise(ang * 30, z * 14) > .62) col = [190, 40, 50]; } }
    let rr = col[0] * L * (1 + red), gg = col[1] * L * (1 - red * .5), bb = col[2] * L;
    if (vessel) { rr *= 1 - .25 * vessel; gg *= 1 - .45 * vessel; bb *= 1 - .4 * vessel; }
    if (p.bad && fbm(x * 6, y * 6) > (.05 + wash) - (y > .7 ? .25 : 0)) { const s = .6 + .4 * fbm(x * 30, y * 30); rr = 150 * L * s + 20; gg = 108 * L * s + 10; bb = 38 * L * s; vessel = 0; }
    let lesion = 0;
    if (p.pol) { const [qx, qy, qr] = p.pol, d = Math.hypot(x - qx, y - qy) / qr; if (d < 1) { const nz = Math.sqrt(1 - d * d), sh = .45 + .6 * nz + .25 * Math.max(0, (qx - x) * 8 + (qy - y) * 8) / 2; rr = 222 * sh; gg = 118 * sh; bb = 104 * sh; if (vnoise(x * 160, y * 160) > .45) { rr *= .9; gg *= .85; } lesion = 1; }
      else if (Math.abs(x - qx - .02) < .012 && y > qy && y < qy + qr * 1.7) { rr *= .85; gg *= .8; } }
    if (p.ulc) { const [ux, uy, ua, ub] = p.ulc, d = Math.hypot((x - ux) / ua, (y - uy) / ub); if (d < 1) { const s = .85 + .15 * fbm(x * 40, y * 40); rr = 238 * s; gg = 228 * s; bb = 188 * s; lesion = 2; } else if (d < 1.35) { rr = 205 * L; gg = 70 * L; bb = 60 * L; } else if (d < 1.9) { rr *= 1.05; gg *= .9; } }
    if (L > .9 && vnoise(x * 45, y * 45) > .86 && !p.bad) { rr = gg = bb = 250; }
    if (nbi) { const b = (rr + gg + bb) / 3 / 255; let nr = 60 + 110 * b, ng = 110 + 120 * b, nb = 110 + 110 * b; if (vessel) { nr = 90 - 30 * vessel; ng = 80 - 30 * vessel; nb = 50; } if (lesion === 1) { nr = 140 * b + 40; ng = 105 * b + 30; nb = 70 * b + 20; } if (p.bad && rr > gg * 1.25 && bb < 90) { nr = 170; ng = 140; nb = 30; } rr = nr; gg = ng; bb = nb; }
    const vig = clamp((.49 - mr) * 40, 0, 1); img[i] = rr * vig; img[i + 1] = gg * vig; img[i + 2] = bb * vig; img[i + 3] = 255;
  }
  return new ImageData(img, W, H);
}
VIEW.endo = {
  A: () => 1,
  ctrls: c => [{ k: 'nbi', ty: 'seg', lab: ['Luce', 'Light'], o: [[0, ['Bianca', 'White light']], [1, 'NBI']] }, { k: 'ins', ty: 'range', lab: ['Insufflazione', 'Insufflation'], min: 0, max: 1, step: .05 }, ...(c.p && c.p.bad ? [{ k: 'wash', ty: 'tog', lab: ['Lava e aspira', 'Wash and suction'] }] : [])],
  def: () => ({ nbi: 0, ins: .7, wash: 0 }),
  draw(ctx, W, H, c, st) { ctx.putImageData(cached(`endo|${c.id}|${st.nbi}|${st.ins}|${st.wash}|${W}`, () => endoRender(c, st, W, H)), 0, 0); tag(ctx, st.nbi ? 'NBI' : 'WLE', W - 14, 24, { al: 'right', size: 13, b: 1, c: '#fff' }); },
  read(x, y, c, st) { const p = c.p || {}; if (Math.hypot(x - .5, y - .5) > .49) return null;
    if (p.pol && Math.hypot(x - p.pol[0], y - p.pol[1]) < p.pol[2]) return IT() ? 'Polipo peduncolato (sporgenza rotonda con il suo gambo)' : 'Pedunculated polyp (round bulge on a stalk)';
    if (p.ulc && Math.hypot((x - p.ulc[0]) / p.ulc[2], (y - p.ulc[1]) / p.ulc[3]) < 1.3) return IT() ? 'Ulcera: fondo biancastro di fibrina, bordo rosso' : 'Ulcer: whitish fibrin base, red rim';
    if (p.bad && fbm(x * 6, y * 6) > (.05 + (st.wash ? .35 : 0)) - (y > .7 ? .25 : 0)) return IT() ? 'Residuo fecale: copre la mucosa' : 'Faecal residue: hides the mucosa';
    const o = ORG[c.v], r = Math.hypot(x - o.vp[0], y - o.vp[1]);
    if (c.v === 'eso' && p.var) { const ang = Math.atan2(y - o.vp[1], x - o.vp[0]); if ([-2.2, -.6, 1.1, 2.6].some(a0 => Math.abs(Math.atan2(Math.sin(ang - a0), Math.cos(ang - a0))) < .25)) return IT() ? 'Varice esofagea (cordone bluastro rilevato; i puntini rossi indicano alto rischio di sanguinamento)' : 'Oesophageal varix (raised bluish cord; red spots mean high bleeding risk)'; }
    if (r < .06) return IT() ? 'Lume (la direzione in cui avanzare)' : 'Lumen (the direction to advance)';
    return c.v === 'colon' ? (IT() ? 'Mucosa del colon con le pliche (austre)' : 'Colonic mucosa with folds (haustra)') : c.v === 'stomach' ? (IT() ? 'Mucosa gastrica con le pliche' : 'Gastric mucosa with rugae') : (IT() ? 'Mucosa esofagea, liscia e rosa pallido' : 'Oesophageal mucosa, smooth and pale pink'); }
};

/* =================================================================== TERMOGRAFIA */
function thermoT(c, x, y) {
  const p = c.p || {}; let T = 22;
  if (c.v === 'feet') for (const m of [0, 1]) {
    const cx = m ? .87 : .33, s = m ? 1 : -1, X = x - cx, inF = ((X) / .09) ** 2 + ((y - .78) / .1) ** 2 < 1 || ((X - s * .012) / .085) ** 2 + ((y - .52) / .2) ** 2 < 1 || ((X + s * .01) / .11) ** 2 + ((y - .3) / .09) ** 2 < 1;
    let toe = -1; const toes = [[-.075, .17, .036], [-.035, .155, .022], [.0, .16, .02], [.033, .17, .019], [.063, .19, .017]];
    toes.forEach(([tx, ty, tr], k) => { if (((X - s * tx) / tr) ** 2 + ((y - ty) / (tr * 1.4)) ** 2 < 1) toe = k; });
    if (!inF && toe < 0) continue;
    T = 29 + .9 * Math.exp(-(((X - s * .04) / .05) ** 2) - (((y - .5) / .12) ** 2)) - (y < .3 ? (.3 - y) * 6 : 0) - (y > .72 ? .6 : 0) + .25 * fbm(x * 20, y * 20);
    if (toe >= 0) T = 27.2 + (toe === 0 ? .6 : 0) + .2 * fbm(x * 30, y * 30);
    if (p.hot && m === p.hot[0]) T += p.hot[3] * Math.exp(-(((X - s * p.hot[1]) / .045) ** 2) - (((y - p.hot[2]) / .05) ** 2));
    if (p.cold && m === p.cold) T -= y < .38 ? 4.5 * clamp((.38 - y) / .1, 0, 1) + (toe >= 0 ? 1.2 : 0) : 0;
  } else for (const m of [0, 1]) {
    const cx = m ? .85 : .35, s = m ? 1 : -1, X = x - cx; let inH = ((X) / .12) ** 2 + ((y - .64) / .17) ** 2 < 1 || (Math.abs(X) < .1 && y > .72);
    let fin = -1; const F5 = [[-.115, .55, .02, .13, -.5], [-.06, .42, .018, .16, -.08], [-.015, .39, .018, .18, 0], [.03, .41, .017, .16, .07], [.07, .47, .015, .13, .15]];
    F5.forEach(([fx2, fy, fw, fl, fa], k) => { const a = fa * -s, u = (X - s * fx2) * Math.cos(a) + (y - fy) * Math.sin(a), v = -(X - s * fx2) * Math.sin(a) + (y - fy) * Math.cos(a); if ((u / fw) ** 2 + (v / (fl / 2)) ** 2 < 1) fin = k; });
    if (!inH && fin < 0) continue;
    T = 32 + .3 * fbm(x * 20, y * 20) - (y > .8 ? (y - .8) * 3 : 0);
    if (fin >= 0) { T = 31.3 - .4 * fin * 0; if (p.ray && fin > 0) T = 23.5 + 1.5 * clamp((y - .36) / .2, 0, 1) + .3 * fbm(x * 30, y * 30); }
  }
  return T;
}
function thermoData(c, W, H) { return cached(`th|${c.id}|${W}`, () => { const a = new Float32Array(W * H); for (let py = 0; py < H; py++) for (let px = 0; px < W; px++) a[py * W + px] = thermoT(c, (px + .5) / H, (py + .5) / H); blur(a, W, H, 2, 2); addNoise(a, .05, 2); return a; }); }
VIEW.thermo = {
  A: () => 1.2,
  ctrls: () => [{ k: 'map', ty: 'seg', lab: ['Tavolozza', 'Palette'], o: [['iron', 'Iron'], ['rainbow', ['Arcobaleno', 'Rainbow']], ['gray', ['Grigi', 'Grey']]] }, { k: 'lo', ty: 'range', lab: ['Temperatura minima (°C)', 'Minimum temperature (°C)'], min: 18, max: 30, step: .5 }, { k: 'hi', ty: 'range', lab: ['Temperatura massima (°C)', 'Maximum temperature (°C)'], min: 26, max: 38, step: .5 }],
  def: () => ({ map: 'iron', lo: 22, hi: 34 }),
  draw(ctx, W, H, c, st) { const a = thermoData(c, W, H); paint(ctx, a, W, H, st.map, v => (v - st.lo) / Math.max(.5, st.hi - st.lo));
    const L = LUTS[st.map]; for (let y = 30; y < H - 30; y++) { const k = Math.round((1 - (y - 30) / (H - 60)) * 255) * 3; ctx.fillStyle = `rgb(${L[k]},${L[k + 1]},${L[k + 2]})`; ctx.fillRect(W - 20, y, 10, 1); }
    tag(ctx, fx(st.hi) + '°', W - 24, 36, { al: 'right', size: 11 }); tag(ctx, fx(st.lo) + '°', W - 24, H - 30, { al: 'right', size: 11 });
    tag(ctx, IT() ? (c.v === 'feet' ? 'piedi visti dalla pianta · D a sinistra' : 'mani, dorso · D a sinistra') : (c.v === 'feet' ? 'soles of the feet · R on the left' : 'hands, back · R on the left'), 10, H - 10, { size: 12, c: '#fff' }); },
  read(x, y, c, st, W, H) { const a = thermoData(c, W, H), px = Math.floor(x * H), py = Math.floor(y * H); if (px < 0 || px >= W || py < 0 || py >= H) return null; const T = a[py * W + px]; if (T < 23 && c.v === 'feet') return `${fx(T.toFixed(1))} °C · ${IT() ? 'sfondo (stanza)' : 'background (room)'}`;
    const mx = Math.floor((1.2 - x) * H), T2 = a[py * W + Math.max(0, Math.min(W - 1, mx))], d = T - T2;
    return `${fx(T.toFixed(1))} °C · ${IT() ? 'punto speculare' : 'mirror point'} ${fx(T2.toFixed(1))} °C · Δ ${d > 0 ? '+' : ''}${fx(d.toFixed(1))} °C${Math.abs(d) > 2.2 ? (IT() ? ' ⚠ oltre 2,2 °C' : ' ⚠ above 2.2 °C') : ''}`; }
};

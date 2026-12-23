/* Motore delle immagini dimostrative: rumore, forme, rasterizzazione, sfocatura, mappe di colore.
   Tutte le immagini del modulo sono disegnate qui al volo: nessuna foto, nessuna immagine di terzi.
   Coordinate: y da 0 (alto) a 1 (basso), x da 0 a A (A = larghezza/altezza della figura). */
'use strict';
function rng(seed) { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const PERM = (() => { const r = rng(1234), p = new Uint8Array(512), b = [...Array(256).keys()]; for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } for (let i = 0; i < 512; i++) p[i] = b[i & 255]; return p; })();
const GV = Float32Array.from({ length: 256 }, (_, i) => PERM[i] / 127.5 - 1);
/* rumore a valori, −1..1 */
function vnoise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const h = (i, j) => GV[PERM[(PERM[(xi + i) & 255] + yi + j) & 255]];
  const a = h(0, 0), b = h(1, 0), c = h(0, 1), d = h(1, 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function fbm(x, y, o = 4) { let s = 0, a = .5, f = 1, n = 0; for (let i = 0; i < o; i++) { s += a * vnoise(x * f + i * 17.3, y * f - i * 9.1); n += a; a *= .5; f *= 2.03; } return s / n; }
/* gaussiana con generatore dato */
function gauss(r) { let u = 0; while (!u) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(6.2831853 * r()); }

/* ---------- forme ----------
   e: ellisse {x,y,a,b,rot}   p: poligono {pts:[[x,y]...]}   l: linea spessa {pts, w} (w può essere un array, uno per punto)
   f: funzione {f(x,y) → ≥0 dentro, <0 fuori, bb:[x0,y0,x1,y1]}
   Ogni forma restituisce una "profondità" 0..1 (1 al centro) usata per il profilo arrotondato delle proiezioni. */
function pip(pts, x, y) { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; }
function segDist(px, py, ax, ay, bx, by) { const dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy; let t = l ? ((px - ax) * dx + (py - ay) * dy) / l : 0; t = t < 0 ? 0 : t > 1 ? 1 : t; const qx = ax + t * dx - px, qy = ay + t * dy - py; return [Math.sqrt(qx * qx + qy * qy), t]; }
function inShape(s, x, y) {
  switch (s.t) {
    case 'e': { let dx = x - s.x, dy = y - s.y; if (s.rot) { const c = Math.cos(s.rot), n = Math.sin(s.rot); const ex = dx * c + dy * n; dy = -dx * n + dy * c; dx = ex; } const q = (dx / s.a) ** 2 + (dy / s.b) ** 2; return q <= 1 ? 1 - q : -1; }
    case 'p': return pip(s.pts, x, y) ? 1 : -1;
    case 'l': { const P = s.pts; let best = 1e9, hw = 0; for (let i = 0; i < P.length - 1; i++) { const [d, t] = segDist(x, y, P[i][0], P[i][1], P[i + 1][0], P[i + 1][1]); const w = Array.isArray(s.w) ? s.w[i] + (s.w[i + 1] - s.w[i]) * t : s.w; if (d / w < best) { best = d / w; hw = w; } } const h = best * 2; return h <= 1 ? 1 - h * h : -1; }
    case 'f': return s.f(x, y);
  }
  return -1;
}
function bbox(s) {
  if (s.bb) return s.bb;
  if (s.t === 'e') { const m = Math.max(s.a, s.b); return [s.x - m, s.y - m, s.x + m, s.y + m]; }
  const P = s.pts, w = s.t === 'l' ? (Array.isArray(s.w) ? Math.max(...s.w) : s.w) / 2 : 0;
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [x, y] of P) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  return [x0 - w, y0 - w, x1 + w, y1 + w];
}
const E = (x, y, a, b, rot, o) => Object.assign({ t: 'e', x, y, a, b: b == null ? a : b, rot: rot || 0 }, o);
const P = (pts, o) => Object.assign({ t: 'p', pts }, o);
const Ln = (pts, w, o) => Object.assign({ t: 'l', pts, w }, o);
const F = (f, bb, o) => Object.assign({ t: 'f', f, bb }, o);
/* curva liscia (Catmull-Rom) attraverso dei punti, per vasi, coste, tubi */
function smooth(pts, n = 8) {
  const out = []; for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; out.push([0, 1].map(j => .5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3))); } }
  out.push(pts[pts.length - 1]); return out;
}
function bboxPx(s, W, H) { const [x0, y0, x1, y1] = bbox(s); return [Math.max(0, Math.floor(x0 * H) - 1), Math.max(0, Math.floor(y0 * H) - 1), Math.min(W - 1, Math.ceil(x1 * H) + 1), Math.min(H - 1, Math.ceil(y1 * H) + 1)]; }

/* mappa dei tessuti: ogni pixel prende la chiave k dell'ultima forma che lo copre (pittore).
   Una forma con mod:{da:a} invece rimappa i tessuti già presenti (es. ischemia sopra corteccia e sostanza bianca). */
function labelMap(shapes, W, H, bg = 'air') {
  const keys = [bg], idx = { [bg]: 0 }, K = k => idx[k] != null ? idx[k] : (idx[k] = keys.push(k) - 1);
  const lab = new Uint8Array(W * H);
  for (const s of shapes) {
    const [px0, py0, px1, py1] = bboxPx(s, W, H), k = s.k ? K(s.k) : 0, mod = s.mod ? Object.fromEntries(Object.entries(s.mod).map(([a, b]) => [K(a), K(b)])) : null;
    for (let py = py0; py <= py1; py++) for (let px = px0; px <= px1; px++) {
      const x = (px + .5) / H, y = (py + .5) / H;
      if (inShape(s, x, y) >= 0) { const i = py * W + px; if (mod) { const m = mod[lab[i]]; if (m != null) lab[i] = m; } else lab[i] = k; }
    }
  }
  return { lab, keys, idx, W, H };
}
/* proiezione: somma (o massimo) dei contributi d di ogni forma; prof:'round' = più spessa al centro */
function accum(shapes, W, H, mode = 'sum', out) {
  out = out || new Float32Array(W * H);
  for (const s of shapes) {
    const [px0, py0, px1, py1] = bboxPx(s, W, H);
    for (let py = py0; py <= py1; py++) for (let px = px0; px <= px1; px++) {
      const x = (px + .5) / H, y = (py + .5) / H, dep = inShape(s, x, y);
      if (dep < 0) continue;
      let v = s.d * (s.prof === 'round' ? Math.sqrt(dep) : s.prof === 'soft' ? Math.min(1, dep * 4) : s.prof === 'dep' ? dep : 1);
      if (s.tex) v *= 1 + s.tex * fbm(x * (s.ts || 20) + (s.tx || 0), y * (s.ts || 20));
      const i = py * W + px;
      if (mode === 'max') { if (v > out[i]) out[i] = v; } else out[i] += v;
    }
  }
  return out;
}
/* sfocatura a scatola separabile, ripetuta (≈ gaussiana) */
function blur(a, W, H, r, passes = 2) {
  if (r <= 0) return a; const tmp = new Float32Array(a.length); r = Math.round(r);
  for (let p = 0; p < passes; p++) {
    for (let y = 0; y < H; y++) { let s = 0; const o = y * W; for (let x = -r; x <= r; x++) s += a[o + clamp(x, 0, W - 1)];
      for (let x = 0; x < W; x++) { tmp[o + x] = s / (2 * r + 1); s += a[o + Math.min(W - 1, x + r + 1)] - a[o + Math.max(0, x - r)]; } }
    for (let x = 0; x < W; x++) { let s = 0; for (let y = -r; y <= r; y++) s += tmp[clamp(y, 0, H - 1) * W + x];
      for (let y = 0; y < H; y++) { a[y * W + x] = s / (2 * r + 1); s += tmp[Math.min(H - 1, y + r + 1) * W + x] - tmp[Math.max(0, y - r) * W + x]; } }
  }
  return a;
}
/* ---------- mappe di colore ---------- */
function lut(stops) { const L = new Uint8Array(256 * 3); for (let i = 0; i < 256; i++) { const t = i / 255; let k = 0; while (k < stops.length - 2 && t > stops[k + 1][0]) k++;
  const [t0, c0] = stops[k], [t1, c1] = stops[k + 1], f = t1 > t0 ? Math.max(0, Math.min(1, (t - t0) / (t1 - t0))) : 0; for (let j = 0; j < 3; j++) L[i * 3 + j] = Math.round(c0[j] + (c1[j] - c0[j]) * f); } return L; }
const LUTS = {
  gray: lut([[0, [0, 0, 0]], [1, [255, 255, 255]]]),
  inv: lut([[0, [255, 255, 255]], [1, [0, 0, 0]]]),
  hot: lut([[0, [0, 0, 0]], [.35, [190, 20, 0]], [.65, [255, 150, 0]], [.88, [255, 240, 90]], [1, [255, 255, 255]]]),
  iron: lut([[0, [0, 0, 12]], [.2, [60, 0, 110]], [.42, [170, 20, 120]], [.62, [235, 90, 20]], [.82, [255, 190, 0]], [1, [255, 255, 225]]]),
  rainbow: lut([[0, [20, 0, 90]], [.18, [0, 40, 255]], [.38, [0, 210, 255]], [.55, [0, 220, 60]], [.72, [250, 240, 0]], [.88, [255, 90, 0]], [1, [255, 255, 255]]]),
  spect: lut([[0, [0, 0, 0]], [.25, [70, 0, 120]], [.45, [200, 0, 60]], [.65, [255, 90, 0]], [.85, [255, 220, 0]], [1, [255, 255, 255]]])
};
/* scrive un array di valori 0..1 su una ImageData con una mappa di colore */
function paint(ctx, a, W, H, map = 'gray', fn) {
  const img = ctx.createImageData(W, H), d = img.data, L = LUTS[map];
  for (let i = 0; i < W * H; i++) { const v = fn ? fn(a[i], i) : a[i]; const k = (v <= 0 ? 0 : v >= 1 ? 255 : Math.round(v * 255)) * 3; d[i * 4] = L[k]; d[i * 4 + 1] = L[k + 1]; d[i * 4 + 2] = L[k + 2]; d[i * 4 + 3] = 255; }
  ctx.putImageData(img, 0, 0); return img;
}
/* rumore gaussiano deterministico (stessa immagine ogni volta che si ridisegna) */
function addNoise(a, sigma, seed) { const r = rng(seed); for (let i = 0; i < a.length; i++) a[i] += sigma * gauss(r); return a; }
/* scritte sopra la figura (marcatori di lato, scale) */
function tag(ctx, s, x, y, o = {}) { ctx.save(); ctx.font = `${o.b ? '700 ' : ''}${o.size || 13}px system-ui,sans-serif`; ctx.fillStyle = o.c || '#fff'; ctx.textAlign = o.al || 'left'; ctx.textBaseline = o.bl || 'alphabetic'; if (o.sh !== false) { ctx.shadowColor = '#000'; ctx.shadowBlur = 3; } ctx.fillText(s, x, y); ctx.restore(); }

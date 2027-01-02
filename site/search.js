/* Ricerca dentro i moduli: gira in un worker, così la pagina non si ferma. Lo usa la home (index.html), solo alla prima ricerca.
   Riceve { n, l: 'it'|'en', q: parole } → { n, l, q, tot, mods: [{ k, nome, tot, r: [{ k tipo, t titolo, c contesto, s estratto a pezzi, u indirizzo }] }], ms }.
   L'indice (/search-it.json, /search-en.json) lo scrive tools/indice.js durante la build. */
'use strict';
const STOP = new Set('il lo la i gli le l un una uno di del dello della dei degli delle d da dal dalla in nel nella a al allo alla ai con per e ed o the of and in to an on for with'.split(' '));
const fold = s => { let o = ''; for (const c of s.normalize('NFC')) { const b = c.normalize('NFD')[0].toLowerCase(); o += c.length === 1 && b.length === 1 && /[a-z0-9]/.test(b) ? b : ' '.repeat(c.length); } return o; };   // stessa lunghezza dell'originale
const norm = s => ' ' + fold(s).replace(/ +/g, ' ').trim() + ' ';
/* radice e finali ammesse: arteria/arterie, polmone/polmoni, valvola/valvole, larga/larghe, artery/arteries, vein/veins; vale anche l'inizio di una parola */
const stem = (w, l) => { if (w.length < 4 || /\d/.test(w)) return [w, w.length < 3 ? '(?= )' : '']; if (l === 'it') { const m = /^(.{2,}?)h?[aeio]$/.exec(w); return m ? [m[1], `(?:h?[aeiou]{1,2}(?= )|${w.slice(m[1].length)})`] : [w, '']; }
  if (/ies$/.test(w)) return [w.slice(0, -3), '(?:y|ies)(?= )']; if (/y$/.test(w)) return [w.slice(0, -1), '(?:y|ies(?= ))']; if (/[^s]s$/.test(w) && !/(is|us)$/.test(w)) return [w.slice(0, -1), 's?(?= )']; return [w, '']; };
const DATA = {};
const load = l => DATA[l] = DATA[l] || fetch(`/search-${l}.json`).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(d => { d.x = d.r.map(r => [norm(r[2]), norm(r[3]), norm(r[4])]); d.b = d.x.map(x => x[0] + '\n' + x[2]); return d; }).catch(e => { delete DATA[l]; throw e; });
/* moduli che sanno già aprire una scheda dall'indirizzo */
const HINT = { muscles: 'm', 'peripheral-nerves': 'n', circulation: 'v', bones: 'bone', procedures: 'proc' };
const PAGE = new Set(['pacemaker', 'ventricular-ap', 'calcium', 'ecg', 'ecg-advanced']);

function search(d, l, q) {
  const raw = norm(q).trim().split(' ').filter(Boolean), ws = raw.filter(w => !STOP.has(w)); if (!ws.length) return { tot: 0, mods: [] };
  const st = ws.map(w => stem(w, l)), one = st.map(([a, b]) => new RegExp(' ' + a + b));
  const small = `(?:(?:${[...STOP].join('|')}) )*`, phrase = new RegExp(' ' + st.map(([a, b], i) => a + b + (i < st.length - 1 ? `[a-z]* ${small}` : '')).join('')), by = new Map();
  for (let i = 0; i < d.r.length; i++) {
    const b = d.b[i]; let ok = true, inT = 0; const [t, c, x] = d.x[i];
    for (let j = 0; j < st.length; j++) { const s = ' ' + st[j][0]; if (b.includes(s) && one[j].test(b)) { if (one[j].test(t)) inT++; } else if (st.length > 1 && one[j].test(c)) ; else { ok = false; break; } }
    if (!ok || (st.length > 1 && !st.some(([s]) => b.includes(' ' + s)))) continue;
    const pt = phrase.exec(t), px = !pt && phrase.test(x), k = d.r[i][1];
    let s = pt ? (pt.index === 0 ? (t.length - pt[0].length < 4 ? 100 : 80) : 62) : inT === st.length ? 46 : px ? 34 : inT ? 16 : 8;
    s += (d.r[i][4] ? 3 : 0) - (k === 'q' ? 9 : k === 'p' ? 12 : 0) - (d.r[i][2] ? 0 : 3);
    const m = d.r[i][0]; if (!by.has(m)) by.set(m, []); by.get(m).push([s, i]);
  }
  let tot = 0; const mods = [...by].map(([m, L]) => { L.sort((a, b) => b[0] - a[0] || a[1] - b[1]); const seen = new Set(), r = [];
    for (const [s, i] of L) { const key = (d.x[i][0] + (d.x[i][2].slice(0, 90))).replace(/ (destr[aoei]|sinistr[aoei]|left|right)(?= )/g, ''); if (seen.has(key)) continue; seen.add(key); r.push(i); }
    tot += r.length; return { m, s: L[0][0] + Math.min(6, Math.log2(r.length + 1)), tot: r.length, r }; }).sort((a, b) => b.s - a.s || a.m - b.m);
  const hl = new RegExp('(?<![a-z0-9])(?:' + st.map(([a, b]) => a + b.replace(/\(\?= \)/g, '(?![a-z0-9])')).join('|') + ')[a-z0-9]*', 'g');
  return { tot, mods: mods.map(o => ({ k: d.m[o.m][0], nome: d.m[o.m][1], tot: o.tot, r: o.r.slice(0, 60).map(i => view(d, l, q, i, hl, phrase)) })) };
}
const marks = (s, hl) => { const f = fold(s), out = []; let p = 0; for (const m of f.matchAll(hl)) { if (m.index > p) out.push([s.slice(p, m.index), 0]); out.push([s.slice(m.index, m.index + m[0].length), 1]); p = m.index + m[0].length; } if (p < s.length) out.push([s.slice(p), 0]); return out; };
function view(d, l, q, i, hl, phrase) {
  const [mi, k, t, c, x, id] = d.r[i], mk = d.m[mi][0], parts = x.split(' · ');
  const best = parts.map((p, j) => { const n = new Set(fold(p).match(hl) || []).size; return [phrase.test(norm(p)) ? 99 : n, j]; }).sort((a, b) => b[0] - a[0] || a[1] - b[1])[0];
  const p = parts[best[1]] || '', at = Math.max(0, fold(p).search(hl)), cut = (a, z) => { a = Math.max(0, at - a); z = Math.min(p.length, at + z); while (a > 0 && /\S/.test(p[a - 1])) a--; while (z < p.length && /\S/.test(p[z])) z++; return [a, z]; };
  const [a, z] = cut(90, 150), ex = (a ? '… ' : '') + p.slice(a, z) + (z < p.length ? ' …' : '');
  /* pezzo da ritrovare nella pagina: senza i vuoti dei testi composti («…») */
  let [fa, fz] = best[0] ? cut(30, 60) : [0, 0]; const gl = p.lastIndexOf('…', at), gr = p.indexOf('…', at); if (gl >= fa) fa = gl + 1; if (gr >= 0 && gr < fz) fz = gr;
  const u = new URLSearchParams({ lang: l }), ids = id.split('/'); if (HINT[mk] && ids[0]) u.set(HINT[mk], ids[0]);
  u.set('cerca', JSON.stringify([q, k, t, p.slice(fa, fz).trim(), id, c]));
  return { k, t: marks(t, hl), c, s: marks(ex, hl), u: `/${mk}/${PAGE.has(mk) && l === 'it' ? 'it' : ''}?${u}` };
}
onmessage = async e => { const { n, l, q } = e.data; try { const d = await load(l), t0 = performance.now(), r = search(d, l, q); postMessage({ n, l, q, ...r, ms: performance.now() - t0 }); } catch (err) { postMessage({ n, l, q, err: String(err) }); } };

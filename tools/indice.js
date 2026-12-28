/* Indice della ricerca in tutti i moduli: legge i sorgenti e ne prende i testi, divisi per lingua.
   Lo lancia build.py:  node tools/indice.js <moduli.json> <cartella di uscita>
   moduli.json: [{ k: indirizzo del modulo, n: [it, en] (facoltativo: guide/names.js), files: [...] }]
   Esce search-it.json e search-en.json: { m: [[indirizzo, nome]], r: [[modulo, tipo, titolo, contesto, testo, identificativi]] }.
   Tipo: l lezione, c caso, q quiz, m manuale, g lezione completa, p percorso guidato. Li usano site/search.js (home) e apps/guide/find.js (arrivo nel modulo).
   Non conosce i singoli moduli. Riconosce i modi in cui qui si scrivono i testi: 'italiano|inglese', [it, en], f(it, en), {it, en},
   {frase italiana: frase inglese}, lang === 'it' ? it : en, e i testi in una lingua sola (la lingua si capisce dalle parole).
   Una «voce» è l'oggetto, l'elenco o la chiamata che contiene i testi e ha un titolo. */
'use strict';
const fs = require('fs'), path = require('path'), acorn = require('./vendor/acorn.js');
const [, , LISTA, OUT] = process.argv, MODS = JSON.parse(fs.readFileSync(LISTA, 'utf8'));
const NAMES = {}; require('vm').runInNewContext(fs.readFileSync(path.join(__dirname, '../apps/guide/names.js'), 'utf8') + ';Object.assign(NAMES, window.OAG_NAMES)', { window: {}, NAMES });

/* ---------- lingua di un testo: > 0 italiano, < 0 inglese ---------- */
const W = s => new Set(s.split(' '));
const IT = W('il lo la i gli le un uno una di del dello della dei degli delle da dal dalla al allo alla ai agli alle nel nella nei nelle sul sulla con per che non è e ed o si se ma più come sono ha hanno questo questa quando dove anche tra fra poi già può cosa chi prima dopo ogni due tre senza sotto sopra viene fa suo sua');
const EN = W('the of and to is are was in on at with for from by not that this these when where which who what it its as be can or if but more than has have you your his her she he they their then there after before each two three without under over into does do how an');
const words = s => s.toLowerCase().match(/[a-zàèéìòù]+/g) || [];
const score = s => { const w = words(s); if (!w.length) return 0; let n = 0, v = 0; for (const x of w) { if (IT.has(x)) n++; if (EN.has(x)) n--; if (/[àèéìòù]$/.test(x)) n++; if (x.length > 2) v += /[aeio]$/.test(x) && x !== 'the' ? 1 : -1; } return (n * 2 + v * .5) / w.length; };
const nat = s => /[a-zàèéìòù]{3}/i.test(s) && !/\S{50}/.test(s) && !/;[^\s<]/.test(s.replace(/&#?\w+;/g, '')) && !/^(https?:|\/|\.\/|#|data:|THREE\.|M-?\d)/.test(s) && !/[{};]\s*[\w.-]+\s*[:=(]|=>|\$\{|^\s*[.#]?[\w-]+\{|gl_|var\(--/.test(s) && !/^[\w.-]+\.(js|json|jpg|png|webp|glb|html|css|svg)$/.test(s) && !/^[a-z]+[A-Z_]\w*$/.test(s) && !/^[\w-]+=[^ ]/.test(s);
const clean = s => s.replace(/^[!@>~][^=|]{3,70}=/, '').replace(/<(style|script)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]*>/g, m => /^<\/?(b|i|em|strong|sup|sub|span|a)\b/i.test(m) ? '' : ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#39;/g, "'").replace(/&quot;/g, '"')
  .replace(/\[([^\]|]+)\|[^\]]*\]/g, '$1').replace(/\{[+\-\w:,]*\}/g, '').replace(/\*/g, '').replace(/\s+/g, ' ').trim();
const mono = s => s.length > 24 && !s.includes('|') && nat(s) && words(s).length > 3;

/* ---------- valore di testo di un nodo ---------- */
const str = n => { if (!n) return null; if (n.type === 'Literal') return typeof n.value === 'string' ? n.value : null;
  if (n.type === 'TemplateLiteral') return n.quasis.map(q => q.value.cooked || '').join(' … ').replace(/^ … | … $/g, '');
  if (n.type === 'BinaryExpression' && n.operator === '+') { const a = str(n.left), b = str(n.right); return a == null && b == null ? null : (a ?? ' … ') + (b ?? ' … '); } return null; };
const PIPE = s => { const p = s.split('|'); return p.length === 2 && nat(p[0]) && nat(p[1]) && !/\n.*\n/.test(s) ? p : null; };
const good = (a, b) => nat(a) && nat(b) && score(a) > score(b) && !(score(b) > .3) && !(score(a) < -.3);
/* coppie dentro un elenco di nodi: [it, en], oppure it, en, it, en… */
const seqPairs = els => { const out = [], used = new Set(); for (let i = 0; i + 1 < els.length; i++) { const a = str(els[i]), b = str(els[i + 1]); if (a == null || b == null || PIPE(a) || PIPE(b)) continue; if (good(a, b)) { out.push([i, [a, b]]); used.add(i).add(i + 1); i++; } } return { out, used }; };

const TITLE = ['t', 'n', 'name', 'title', 'nome', 'titolo', 'tt', 'h', 'label', 'q', 'term', 'it'];
const KIND = { LESSONS: 'l', CASES: 'c', QUIZ: 'q', MANUAL: 'm' };
const keyOf = p => p.key && (p.key.name ?? String(p.key.value));

function extract(src, R, opt) {
  let ast; try { ast = acorn.parse(src, { ecmaVersion: 'latest', sourceType: opt.module ? 'module' : 'script', allowReturnOutsideFunction: true, allowHashBang: true }); }
  catch (e) { if (!opt.module) return extract(src, R, { ...opt, module: true }); throw e; }
  const root = { up: null, parts: [], title: null, kind: opt.kind || '', loose: true, id: opt.id || '' };
  R.push(root);
  const add = (rec, it, en, key) => rec.parts.push({ it, en, key, ui: opt.ui });
  const rec = (up, kind, id) => { const r = { up, parts: [], title: null, kind: kind || up.kind, id: [...(up.id || '').split('/'), id].filter(x => x && x !== 'x').slice(0, 4).join('/') }; R.push(r); return r; };
  function visit(n, r, key) {
    if (!n || typeof n.type !== 'string') return;
    const s = str(n);
    if (s != null) { const p = PIPE(s); if (p) return add(r, p[0], p[1], key); if (mono(s)) { const k = score(s); if (k > .12) add(r, s, null, key); else if (k < -.12 && !opt.noEn) add(r, null, s, key); }
      if (n.type === 'TemplateLiteral') n.expressions.forEach(e => visit(e, r, key)); return; }
    if (n.type === 'VariableDeclarator' && n.id.name && KIND[n.id.name]) { const q = rec(r, KIND[n.id.name]); q.loose = true; return visit(n.init, q, null); }
    if (n.type === 'AssignmentExpression' && n.right) { const nm = n.left.property ? n.left.property.name || '' : n.left.name || ''; const k = KIND[nm.toUpperCase()]; if (k) { const q = rec(r, k); q.loose = true; return visit(n.right, q, null); } }
    if (n.type === 'ConditionalExpression') { const a = str(n.consequent), b = str(n.alternate); if (a != null && b != null) { if (good(a, b)) return add(r, a, b, key); if (good(b, a)) return add(r, b, a, key); } }
    if (n.type === 'ArrayExpression' || n.type === 'CallExpression' || n.type === 'NewExpression') {
      if (n.type !== 'ArrayExpression') visit(n.callee, r, key);
      const els = (n.type === 'ArrayExpression' ? n.elements : n.arguments).filter(Boolean);
      if (els.some(e => /^https?:/.test(str(e) || ''))) return;                                       // fonti
      if (r.kind === 'q' || r.kind === 'c') { if (els.length > 1 && els.length < 7 && n.type === 'ArrayExpression' && els.every(e => { const x = str(e); return x != null ? PIPE(x) : e.type === 'ArrayExpression' && e.elements.length === 2 && e.elements.every(y => str(y) != null); })) return; }   // opzioni delle domande: quelle sbagliate confondono
      /* [[titolo, testo], [title, text]] */
      if (n.type === 'ArrayExpression' && els.length === 2 && els.every(e => e.type === 'ArrayExpression' && e.elements.length > 1 && e.elements.length === els[0].elements.length && e.elements.every(x => str(x) != null && !PIPE(str(x))))) {
        const [a, b] = els.map(e => e.elements.map(str)); if (score(a.join(' ')) > .1 && score(b.join(' ')) < -.05 && !good(a[0], a[1]) && !good(b[0], b[1])) { const q = rec(r, null, key); a.forEach((x, i) => add(q, x, b[i], i ? 'x' : 't')); return; } }
      const { out, used } = seqPairs(els), pip = els.map(e => { const s = str(e); return s == null ? null : PIPE(s); });
      const only = n.type === 'ArrayExpression' && els.length === 2 && out.length === 1;                // è solo una coppia
      if (only) return add(r, ...out[0][1], key);
      if (n.type !== 'ArrayExpression' && els.length === 2 && out.length === 1) return add(r, ...out[0][1], key);
      const pairs = [...out, ...pip.map((p, i) => p && [i, p]).filter(Boolean)].sort((a, b) => a[0] - b[0]);
      const nested = els.map((e, i) => { if (e.type !== 'ArrayExpression' || e.elements.length !== 2) return null; const [a, b] = e.elements.map(str); return a != null && b != null && !PIPE(a) && good(a, b) ? [i, [a, b]] : null; }).filter(Boolean);
      const first = [...pairs, ...nested].sort((a, b) => a[0] - b[0])[0], all = pairs.length + nested.length === els.length;
      if (r.kind === 'p' && els.length === 2 && NAMES[str(els[0])]) return;                              // «moduli collegati» del percorso guidato
      const id = els.length > 1 && /^[\w-]{1,24}$/.test(str(els[0]) || '') ? str(els[0]) : null;
      let q = r;
      if (first && first[1][0].length <= 110 && els.length > 1 && (!all || els.length === 2 || (els.length < 5 && first[1][0].length < 45 && Math.max(...[...pairs, ...nested].map(p => p[1][0].length)) > 70))) { q = rec(r, null, id || key); q.tk = first[0]; }
      const domanda = first && /\?$/.test(first[1][0].trim());                                         // domanda, [opzioni], spiegazione
      const tutte = e => e.type === 'ArrayExpression' && e.elements.length > 1 && e.elements.every(x => { const y = str(x); return y != null ? PIPE(y) : x && x.type === 'ArrayExpression' && x.elements.length === 2 && x.elements.every(z => str(z) != null) || x && x.type === 'ArrayExpression' && x.elements.length === e.elements[0].elements?.length && x.elements.every(z => str(z) != null); });
      const p3 = els.length === 3 && first && first[0] === 0 && [...pairs, ...nested].some(p => p[0] === 2), opz = (e, i) => (domanda || (p3 && i === 1)) && tutte(e);
      const inPair = new Set(used); for (const [i, p] of out) add(q, p[0], p[1], q !== r && q.tk === i ? 't' : 'x');
      els.forEach((e, i) => { if (!inPair.has(i) && !opz(e, i)) visit(e, q, q !== r && q.tk === i ? 't' : key === 'chapters' ? '#' + i : e.type === 'ObjectExpression' || e.type === 'ArrayExpression' ? null : 'x'); });
      return;
    }
    if (n.type === 'ObjectExpression') {
      const ps = n.properties.filter(p => p.type === 'Property'), by = Object.fromEntries(ps.map(p => [keyOf(p), p.value]));
      const i = str(by.it), e = str(by.en); let skip = [];
      if (i != null && e != null && nat(i) && nat(e)) { if (ps.length === 2) return add(r, i, e, key); skip = ['it', 'en']; }
      if (by.it && by.en && i == null && ps.length === 2) { visit(by.it, r, key); visit(by.en, r, key); return; }
      /* { frase italiana: frase inglese } */
      if (ps.length > 3) { const kv = ps.filter(p => p.key.type === 'Literal' && str(p.value) != null && good(String(p.key.value), str(p.value))); if (kv.length > ps.length * .5) { kv.forEach(p => add(r, String(p.key.value), str(p.value), 'x')); return; } }
      const tk = skip.length ? 'it' : TITLE.find(k => by[k] && isText(by[k])), id = str(by.id) || str(by.k) || (key && /^[\w#-]+$/.test(key) ? key : null);
      let q = r; if (tk || (key && ps.filter(p => { const x = str(p.value); return x != null && mono(x); }).length > 1)) { q = rec(r, null, id); if (!tk) q.name = key; }
      if (skip.length) add(q, i, e, 't');
      ps.forEach(p => { const k = keyOf(p); if (skip.includes(k) || (k === 'src' || k === 'credit') || ((k === 'o' || k === 'op' || k === 'opts') && p.value.type === 'ArrayExpression')) return; /* opzioni: anche quelle sbagliate */ if (k === tk && str(p.value) != null && !PIPE(str(p.value)) && nat(str(p.value)) && /^[^a-z]|\s/.test(str(p.value))) return q.parts.push({ one: str(p.value), key: 't' }); visit(p.value, q, k === tk ? 't' : k); });
      return;
    }
    for (const k in n) { if (k === 'type' || k === 'start' || k === 'end') continue; const v = n[k]; if (Array.isArray(v)) v.forEach(x => x && visit(x, r, key)); else if (v && typeof v.type === 'string') visit(v, r, key); }
  }
  const isText = v => { const s = str(v); if (s != null) return nat(s) && s.length < 220; return (v.type === 'ArrayExpression' && v.elements.length === 2 && v.elements.every(x => str(x) != null)) || (v.type === 'CallExpression' && v.arguments.length === 2 && v.arguments.every(x => str(x) != null)) || (v.type === 'CallExpression' && v.arguments.length === 1 && PIPE(str(v.arguments[0]) || '')); };
  visit(ast, root, null);
}

/* lezioni complete: testo con «# capitolo it | en», righe «> comandi», poi una riga in italiano e una in inglese */
function lecture(src, R) {
  const ast = acorn.parse(src, { ecmaVersion: 'latest' });
  const go = n => { if (!n || typeof n !== 'object') return; if (Array.isArray(n)) return n.forEach(go);
    if (n.type === 'TemplateLiteral' && /^\s*#? ?.*\n/.test(str(n)) && /\n# |^# /.test(str(n))) { let r = null, prev = null;
      for (const l of str(n).split('\n').map(x => x.trim())) { if (!l || l[0] === '>') continue; if (l[0] === '#') { const p = l.replace(/^#+\s*/, '').split('|'); r = { up: null, kind: 'g', parts: [{ it: p[0], en: p[1] || p[0], key: 't' }] }; R.push(r); prev = null; continue; } if (!r) continue; if (/^[?=+\-!]/.test(l)) continue; if (prev == null) prev = l; else { r.parts.push({ it: prev, en: l, key: 'x' }); prev = null; } } return; }
    for (const k in n) if (k !== 'type') go(n[k]); };
  go(ast);
}

function html(src, R, opt) {
  let body = src.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/g, (m, at, js) => { if (/src=/.test(at) || !js.trim()) return ' '; if (/type=/.test(at) && !/module|javascript/.test(at)) return ' '; try { extract(js, R, { ...opt, module: /module/.test(at), noEn: opt.noEn || /WebGLRenderer/.test(js) }); } catch (e) { if (js.length > 400) opt.warn(e.message); } return ' '; }).replace(/<style[\s\S]*?<\/style>/g, ' ');
  const root = { up: null, parts: [], loose: true, kind: '' }; R.push(root);
  body.replace(/>([^<>]{25,})</g, (m, s) => { if (mono(s)) { const k = score(s); if (k > .12) root.parts.push({ it: s, en: null }); else if (k < -.12) root.parts.push({ it: null, en: s }); } });
}

/* ---------- moduli ---------- */
const out = { it: { m: [], r: [] }, en: { m: [], r: [] } }, vuoti = [], stat = [];
MODS.forEach((mod, mi) => {
  mod.n = mod.n || NAMES[mod.k] || [mod.k, mod.k];
  const R = [], warn = f => m => console.error(`indice: ${path.relative('.', f)}: ${m}`);
  for (const f of mod.files) { const src = fs.readFileSync(f, 'utf8'), opt = { warn: warn(f), noEn: false, ui: /(^|\/)(app|scene|view3d|i18n|ai|sim|run|ex|core|stage|player|\w*\.html|i18n_en\.json)(\.js)?$/.test(f) };   // file di codice: le scritte brevi sono pulsanti e messaggi
    if (/\/kit\.js$/.test(f)) continue; try { if (/\.html$/.test(f)) html(src, R, opt); else if (/\.json$/.test(f)) extract('(' + src + ')', R, { ...opt, id: (/lezioni\/([\w-]+)/.exec(f) || [])[1] }); else if (/guide\/lecture\//.test(f)) lecture(src, R); else extract(src, R, { ...opt, kind: /guide\/data\//.test(f) ? 'p' : '' }); } catch (e) { opt.warn(e.message); } }
  const tot = { it: 0, en: 0 };
  for (const [li, l] of ['it', 'en'].entries()) {
    out[l].m.push([mod.k, mod.n[li]]); const seen = new Set(), mine = [];
    const lng = r => { let s = 0; for (const p of r.parts) { if (p.it && p.en) return 'both'; if (p.it) s++; if (p.en) s--; } return s > 0 ? 'it' : s < 0 ? 'en' : null; };
    const title = r => { if (!r) return ''; if (r['T' + l] != null) return r['T' + l]; const p = r.parts.find(p => p.key === 't'); let s = ''; if (p) { if (p.one != null) { let g = lng(r), k = score(p.one); if (g === null || g === 'both') g = k > 0 ? 'it' : 'en'; s = g === l ? p.one : ''; } else s = p[l] || ''; } return r['T' + l] = clean(s); };
    const push = (r, t, ctx, text, id, ui) => { if (ui && text.length < 45) return; const key = t + '|' + text; if ((!t && !text) || seen.has(key)) return; seen.add(key); mine.push([mi, r.kind || '', t, ctx, text, id || '']); };
    for (const r of R) {
      const t = title(r), ctx = []; for (let u = r.up; u && ctx.length < 2; u = u.up) { const x = title(u); if (x && x !== t && x.length < 90) ctx.unshift(x); }
      const tx = [], ui = new Set(); for (const p of r.parts) { if (p.key === 't' || p.one != null) continue; const s = p[l] && clean(p[l]); if (s && s.length > 2 && !tx.includes(s)) { tx.push(s); if (p.ui) ui.add(s); } }
      if (r.loose || !t) tx.forEach(s => push(r, '', ctx.join(' › '), s, r.id, ui.has(s))); else push(r, t, ctx.join(' › '), tx.join(' · '), r.id);
    }
    /* un testo sciolto che si legge già in un'altra voce dello stesso modulo non serve; nemmeno le sigle e i pulsanti di una parola */
    const all = '\n' + mine.map(r => r[2] ? r[2] + '\n' + r[4] : '').join('\n').toLowerCase() + '\n', titled = new Set(mine.filter(r => r[4]).map(r => r[2].toLowerCase()));
    for (const r of mine) { const a = (r[2] || r[4]).toLowerCase();
      if (!r[2] && (a.length < 6 || / … |\|/.test(a) && a.length < 40 || all.includes(a))) continue;
      if (r[2] && !r[4] && (r[2].length > 70 || /[.;:!]$/.test(r[2]))) { r[4] = r[2]; r[2] = ''; }      // una frase non è un titolo
      if (r[2] && !r[4] && (titled.has(a) || a.length < 4)) continue;
      tot[l] += r[2].length + r[4].length; out[l].r.push(r); }
  }
  stat.push([mod.k, tot.it, tot.en]); if (tot.it < 1500 || tot.en < 1500) vuoti.push(`${mod.k} (it ${tot.it}, en ${tot.en} caratteri)`);
});
for (const l of ['it', 'en']) fs.writeFileSync(path.join(OUT, `search-${l}.json`), JSON.stringify(out[l]));
if (process.env.STAT) console.log(stat.map(s => s.join('\t')).join('\n'));
console.log(`ricerca: ${MODS.length} moduli, ${out.it.r.length} voci in italiano, ${out.en.r.length} in inglese`);
if (vuoti.length) console.error('ATTENZIONE, moduli con poco o nessun testo nella ricerca: ' + vuoti.join('; '));

/* Prova del percorso guidato sulle pagine costruite in dist/.
   python3 build.py && python3 -m http.server 8812 -d dist &
   node apps/guide/tests/tutti.mjs [app ...]     (SHOT=cartella per le immagini, LANG_=en per l'inglese, BASE=indirizzo) */
import { createRequire } from 'node:module';
import { homedir } from 'node:os';
import { readdirSync } from 'node:fs';
const { chromium } = createRequire(process.env.PW || '/mnt/d/pierre/github/zaczac/node_modules/')('playwright-core');
const ms = homedir() + '/.cache/ms-playwright/', dir = readdirSync(ms).filter(d => d.startsWith('chromium_headless_shell')).sort().pop();
const exe = ms + dir + '/' + readdirSync(ms + dir).find(d => d.startsWith('chrome')) + '/chrome-headless-shell';
const LG = process.env.LANG_ || 'it', BASE = process.env.BASE || 'http://localhost:8812', SHOT = process.env.SHOT;
const all = readdirSync(new URL('../data/', import.meta.url)).map(f => f.replace('.js', '')).concat(['lung/oxygen', 'cns/glasgow', 'pressure/wounds', 'kidney/balance']);
const apps = process.argv.length > 2 ? process.argv.slice(2) : all;
const b = await chromium.launch({ executablePath: exe, args: ['--no-sandbox', '--use-gl=angle', '--use-angle=gl', '--ignore-gpu-blocklist'], env: { ...process.env, GALLIUM_DRIVER: 'd3d12' } });
let bad = 0;
async function one(app) {
  const c = await b.newContext({ viewport: { width: +(process.env.W || 1366), height: 768 } }), p = await c.newPage(), er = [];
  p.on('pageerror', e => er.push(e.message)); p.on('response', r => r.status() >= 400 && r.url().startsWith(BASE) && er.push(r.status() + ' ' + r.url()));
  try {
    await p.goto(`${BASE}/${app}/?lang=${LG}`, { waitUntil: 'load', timeout: 45000 });
    await p.waitForFunction(() => window.OAGuide && document.querySelector('#oa-guide'), null, { timeout: 30000 });
    await p.waitForTimeout(1500);
    if (SHOT) await p.screenshot({ path: `${SHOT}/${app.replace('/', '_')}-${LG}.png` });
    const r = await p.evaluate(() => { const G = OAGuide, A = G.adapter, out = [], ls = new Set(), links = [...(G.data.next || []).map(x => x[0]), ...(G.data.before || [])];
      if (links.some(l => !OAG_NAMES[l])) out.push('collegamento ignoto');
      G.stages.forEach((s, i) => { for (const st of G.stepsOf(i)) { if (ls.has(st.k)) out.push('passo doppio ' + st.k); ls.add(st.k);
          try { if (st.ty === 'les' && !(A.title(st.id) || [])[0]) out.push('lezione ' + st.id); if (st.ty === 'case' && !A.caseTitle(st.id)[0]) out.push('caso ' + st.id); } catch (e) { out.push(st.k + ' ' + e.message); } }
        if (s.pick || s.q) { const q = G.questions(i); if (q.length < Math.min(s.n || 2, 2)) out.push('poche domande tappa ' + (i + 1) + ': ' + q.length); if (s.pick && q.length < s.n) out.push(`tappa ${i + 1}: ${q.length}/${s.n} domande`); if (q.some(x => !x.f || !x.o[x.c])) out.push('domanda senza spiegazione, tappa ' + (i + 1)); } });
      if (A.homeSlot && G.stages.length && !G.home()) out.push('percorso non in home');
      return { out, lang: G.lang, view: G.view, n: G.stages.length, steps: ls.size }; });
    if (r.lang !== LG) r.out.push('lingua ' + r.lang);
    /* giro della prima tappa: avvio, domande tutte giuste, tappa completata */
    if (r.n) r.out.push(...await p.evaluate(async () => { const G = OAGuide, o = [], w = t => new Promise(f => setTimeout(f, t)); G.act('start'); if (!G.open) o.push('pannello chiuso');
      const st = G.stepsOf(0); for (const s of st) { G.run(s); await w(500);
        if (s.ty === 'read') G.act('readok'); else if (s.ty === 'q') { let g = 0, wrong = 0; while (G.quiz && G.quiz.l.length && g++ < 40) { const q = G.quiz.l[0]; if (!wrong) { G.answer(q.o.findIndex((_, j) => j !== q.c)); wrong = 1; } else G.answer(q.c); G.act('qnext'); } if (!G.quiz || G.quiz.first !== G.quiz.n - 1) o.push('conteggio domande'); G.act('qend'); } else G.act('ok'); }
      if (!G.stageDone(0)) o.push('tappa 1 non completata'); if (G.stages.some(s => (s.q || s.pick)) && G.stepsOf(0).some(s => s.ty === 'q') && G.state.wrong.length !== 1) o.push('errori da ripassare: ' + G.state.wrong.length); return o; }));
    if (SHOT && r.n) await p.screenshot({ path: `${SHOT}/${app.replace('/', '_')}-${LG}-2.png` });
    const e = [...r.out, ...er]; if (e.length) bad++; console.log(e.length ? '✗' : '✓', app, `${r.n} tappe, ${r.steps} passi, vista ${r.view}`, e.join(' | '));
  } catch (e) { bad++; console.log('✗', app, e.message.split('\n')[0], er.join(' | ')); }
  await c.close();
}
const q = apps.slice(); await Promise.all([0, 1, 2, 3].map(async () => { while (q.length) await one(q.shift()); }));
await b.close(); console.log(bad ? `${bad} moduli con problemi` : 'tutto bene'); process.exit(bad ? 1 : 0);

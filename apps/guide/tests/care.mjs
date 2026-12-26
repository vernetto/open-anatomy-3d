/* Prove comuni dei moduli di pratica (kit.js + care.js), usate da apps/<modulo>/tests/run.mjs:
   import { run } from '../../guide/tests/care.mjs'; await run('vitals', async ({ p, ck, ev, lg, shot }) => { … prove del modulo … });
   Controlla in it e en: testi bilingui, quiz (una spiegazione per domanda, opzioni diverse e di lunghezza simile), casi, tutte le schede, tutti i passi delle lezioni,
   impaginazione a 1366×768 e 1920×1080, zero errori in console. BASE=indirizzo (default http://localhost:8841), SHOT=cartella per le schermate, LG=it oppure en per provare una lingua sola (le due insieme in parallelo). */
import { createRequire } from 'node:module';
import { homedir } from 'node:os';
import { readdirSync } from 'node:fs';
const { chromium } = createRequire(process.env.PW || '/mnt/d/pierre/github/zaczac/node_modules/')('playwright-core');
const ms = homedir() + '/.cache/ms-playwright/', dir = readdirSync(ms).filter(d => d.startsWith('chromium_headless_shell')).sort().pop();
const exe = ms + dir + '/' + readdirSync(ms + dir).find(d => d.startsWith('chrome')) + '/chrome-headless-shell';
const BASE = process.env.BASE || 'http://localhost:8841', SHOT = process.env.SHOT;
export async function run(app, own, opt = {}) {
  const b = await chromium.launch({ executablePath: exe, args: ['--no-sandbox', ...(opt.gl ? ['--use-gl=angle', '--use-angle=gl', '--ignore-gpu-blocklist'] : [])], env: { ...process.env, ...(opt.gl ? { GALLIUM_DRIVER: 'd3d12' } : {}) } }); let bad = 0, n = 0;
  for (const lg of (process.env.LG || 'it,en').split(',')) {
    const c = await b.newContext({ viewport: { width: 1366, height: 768 } }), p = await c.newPage(); p.setDefaultTimeout(20000);
    const ck = (ok, s) => { n++; if (!ok) { bad++; console.log('  ✗', lg, s); } }, ev = (f, a) => p.evaluate(f, a);
    p.on('pageerror', e => ck(false, 'errore: ' + e.message)); p.on('console', m => m.type() === 'error' && ck(false, 'console: ' + m.text()));
    const shot = s => SHOT ? p.screenshot({ path: `${SHOT}/${app.replace("/", "_")}-${lg}-${s}.png` }) : null;
    await p.goto(`${BASE}/${app}/?lang=${lg}`); await p.waitForFunction(() => window.OAGuide && document.querySelector('#oa-guide')); await p.waitForTimeout(400);
    await ev(() => { OAGuide.act('free'); store.set('voice', false); });
    if (lg === 'it') {
      const d = await ev(() => { const out = [], two = (x, w) => { if (!Array.isArray(x) || x.length !== 2 || !x[0] || !x[1] || typeof x[0] !== 'string' || typeof x[1] !== 'string') out.push('testo non bilingue: ' + w + ' ' + JSON.stringify(x).slice(0, 90)); };
        const opts = (q, w) => { q.o.forEach(o => two(o, w)); if (new Set(q.o.map(o => o[0])).size !== q.o.length) out.push('opzioni uguali: ' + w); if (!(q.c >= 0 && q.c < q.o.length)) out.push('risposta: ' + w); two(q.q, w); two(q.f, w + ' spiegazione'); };
        QUIZ.forEach((q, i) => { opts(q, 'quiz ' + i); if (!LESSONS[q.l]) out.push('lezione del quiz ' + i); }); CASES.forEach(c => { two(c.t, c.id); two(c.intro, c.id); c.steps.forEach((s, i) => opts(s, c.id + '.' + i)); });
        LESSONS.forEach(l => { two(l.t, l.id); l.steps.forEach((s, i) => two(s.s, l.id + '.' + i)); }); MANUAL.forEach(m => { two(m.t, m.id); m.p.forEach(x => two(x, m.id)); if (!APP.views[m.go]) out.push('scheda del manuale ' + m.id); });
        const all = [...QUIZ, ...CASES.flatMap(c => c.steps)]; let longest = 0; const spike = []; for (const k of [0, 1]) for (const q of all) { const r = q.o[q.c][k].length, m = Math.max(...q.o.filter((_, i) => i !== q.c).map(o => o[k].length)); if (r > m) longest++; if (r > m * 1.3 && r - m > 12) spike.push(q.o[q.c][k]); }
        const pos = [0, 0, 0, 0, 0]; QUIZ.forEach(q => pos[q.c]++); return { out, longest: longest / all.length / 2, spike, pos, nq: QUIZ.length, nc: CASES.length, nl: LESSONS.length, st: LESSONS.reduce((a, l) => a + l.steps.length, 0), nm: MANUAL.length }; });
      d.out.forEach(x => ck(false, x)); ck(d.longest < .5, 'la risposta giusta è la più lunga nel ' + Math.round(d.longest * 100) + ' % dei casi'); ck(!d.spike.length, 'risposte giuste che spiccano: ' + d.spike.join(' // '));
      console.log(`${app}: ${d.nl} lezioni (${d.st} passi), ${d.nc} casi, ${d.nq} domande (posizioni ${d.pos.join(' ')}, giusta più lunga ${Math.round(d.longest * 100)} %), ${d.nm} capitoli`);
    }
    /* tutte le schede: niente «undefined», niente traboccamenti */
    const look = async w => { const r = await ev(() => { const m = document.querySelector('#main'), W = document.documentElement.clientWidth, o = []; if (/undefined|NaN|\[object/.test(m.innerText)) o.push('testo rotto: ' + (m.innerText.match(/.{0,30}(undefined|NaN|\[object).{0,20}/) || [''])[0]);
        if (document.documentElement.scrollWidth > W + 1) o.push('scorre in orizzontale di ' + (document.documentElement.scrollWidth - W));
        m.querySelectorAll('button,.card,table,h2,h3,input,svg.fig').forEach(e => { const b = e.getBoundingClientRect(); if (b.width && (b.right > W + 1 || b.left < -1)) o.push('fuori pagina: ' + e.tagName + ' ' + e.textContent.trim().slice(0, 30)); const c = e.parentElement && e.closest('.card'); if (c && c !== e && b.width) { const k = c.getBoundingClientRect(); if (b.right > k.right + 2) o.push('fuori dalla scheda: ' + e.tagName + ' ' + e.textContent.trim().slice(0, 30)); } });
        return [...new Set(o)].slice(0, 4); }); r.forEach(x => ck(false, w + ': ' + x)); n++; };
    const gen = !process.env.PART || process.env.PART === '1'; /* un modulo diviso in parti fa le prove comuni solo nella prima */
    const tabs = gen ? await ev(() => ['home', ...APP.order, 'cases', 'quiz', 'manual']) : [];
    for (const [w, h] of [[1366, 768], [1920, 1080]]) { await p.setViewportSize({ width: w, height: h }); for (const x of tabs) { await ev(x => go(x), x); await p.waitForTimeout(80); await look(x + ' ' + w); if (w === 1366 || x !== 'home') await shot(x + '-' + w); } }
    await p.setViewportSize({ width: 1366, height: 768 });
    /* ogni passo di ogni lezione e ogni «guarda» dei casi */
    const steps = await ev(() => [...LESSONS.flatMap(l => l.steps.map((s, i) => [l.id + '.' + i, s.do])), ...CASES.flatMap(c => c.steps.map((s, i) => [c.id + '.' + i, s.go]))].filter(x => x[1]));
    if (gen) for (const [w, d] of steps) { await ev(d => doActions(d), d); await look('passo ' + w); }
    await ev(() => APP.leave('')); if (own) try { await own({ p, ck, ev, lg, shot, look }); } catch (e) { ck(false, 'prova interrotta: ' + e.message.split('\n')[0]); }
    await c.close();
  }
  await b.close(); console.log(bad ? `✗ ${bad} problemi su ${n} controlli` : `✓ ${app}: ${n} controlli`); process.exit(bad ? 1 : 0);
}
/* risponde a tutta una serie di Care.drill: bene = tutte giuste */
export const playDrill = async (ev, id, good = true) => ev(([id, good]) => { const d = Care.drills[id]; d.reset(); d.draw(); const e = () => document.getElementById('dr-' + id); for (let i = 0; i < d.n; i++) { const q = d.state.q; if (q.num != null) { e().querySelector('form input').value = good ? Care.num(q.num, 4) : '999999'; e().querySelector('form').requestSubmit(); } else e().querySelector(`[data-o="${good ? q.c : (q.c + 1) % q.o.length}"]`).click(); if (/undefined|NaN/.test(e().innerText)) throw Error('testo rotto: ' + e().innerText.slice(0, 200)); e().querySelector('[data-x=next]').click(); } return { ok: d.state.ok, n: d.n, best: store.get('ex-' + id, 0) }; }, [id, good]);

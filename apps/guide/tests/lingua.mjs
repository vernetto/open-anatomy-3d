/* La guida è nella lingua giusta anche se three.js non arriva (rete lenta): ogni richiesta fuori dal sito è bloccata.
   node apps/guide/tests/lingua.mjs [app ...]     (BASE=indirizzo) */
import { createRequire } from 'node:module';
import { homedir } from 'node:os';
import { readdirSync } from 'node:fs';
const { chromium } = createRequire(process.env.PW || '/mnt/d/pierre/github/zaczac/node_modules/')('playwright-core');
const ms = homedir() + '/.cache/ms-playwright/', dir = readdirSync(ms).filter(d => d.startsWith('chromium_headless_shell')).sort().pop();
const exe = ms + dir + '/' + readdirSync(ms + dir).find(d => d.startsWith('chrome')) + '/chrome-headless-shell';
const BASE = process.env.BASE || 'http://localhost:8812', apps = process.argv.length > 2 ? process.argv.slice(2) : readdirSync(new URL('../data/', import.meta.url)).map(f => f.replace('.js', ''));
const b = await chromium.launch({ executablePath: exe, args: ['--no-sandbox', '--use-gl=angle', '--use-angle=gl', '--ignore-gpu-blocklist'], env: { ...process.env, GALLIUM_DRIVER: 'd3d12' } }); let bad = 0;
async function one(app) {
  const c = await b.newContext({ locale: 'en-GB' }), e = [];
  await c.route(u => !u.href.startsWith(BASE), r => r.abort());
  await c.route(/\.(glb|jpg|webp|png|mp4)(\?|$)/, r => r.abort());
  for (const lg of ['it', 'en']) { const p = await c.newPage();
    try { await p.goto(`${BASE}/${app}/?lang=${lg}`, { waitUntil: 'domcontentloaded', timeout: 30000 }); await p.waitForFunction(() => window.OAGuide && document.querySelector('#oa-guide'), null, { timeout: 15000 });
      const l = await p.evaluate(() => [OAGuide.lang, document.documentElement.lang]); if (l.some(x => x !== lg)) e.push(`${lg}: guida ${l[0]}, pagina ${l[1]}`); } catch (x) { e.push(lg + ': ' + x.message.split('\n')[0]); }
    await p.close(); }
  if (e.length) bad++; console.log(e.length ? '✗' : '✓', app, e.join(' | ')); await c.close();
}
const q = apps.slice(); await Promise.all([0, 1, 2, 3].map(async () => { while (q.length) await one(q.shift()); }));
await b.close(); console.log(bad ? `${bad} moduli con problemi` : 'tutto bene'); process.exit(bad ? 1 : 0);

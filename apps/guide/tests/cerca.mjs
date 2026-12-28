/* Prove della ricerca in tutti i moduli: node apps/guide/tests/cerca.mjs
   Serve dist/ su BASE (predefinito http://localhost:8841). N=voci per modulo (3), MOD=a,b solo quei moduli, LG=it|en, SEED, SHOT=cartella.
   1. home: ricerche note, tempi, nessun risultato, ritorno indietro. 2. per ogni modulo apre N voci a caso e controlla che find.js arrivi al punto. */
import fs from 'node:fs'; import vm from 'node:vm'; import { createRequire } from 'node:module';
const { chromium } = createRequire(process.env.PW || '/mnt/d/pierre/github/zaczac/')('playwright-core');
const BASE = process.env.BASE || 'http://localhost:8841', LG = process.env.LG || 'it', NV = +(process.env.N ?? 3), SHOT = process.env.SHOT; let seed = +(process.env.SEED || 1), bad = 0;
const rnd = n => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed % n; }, ck = (ok, s) => { if (!ok) bad++; console.log((ok ? 'ok   ' : 'NO   ') + s); };
const dir = fs.readdirSync(process.env.HOME + '/.cache/ms-playwright').find(d => /^chromium_headless_shell/.test(d)), find = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? find(d + '/' + e.name) : e.name === 'chrome-headless-shell' ? [d + '/' + e.name] : []);
const br = await chromium.launch({ executablePath: find(process.env.HOME + '/.cache/ms-playwright/' + dir)[0], args: ['--no-sandbox', '--mute-audio', '--use-gl=angle', '--use-angle=gl', '--ignore-gpu-blocklist'], env: { ...process.env, GALLIUM_DRIVER: 'd3d12' } });
const nuovo = async () => { const c = await br.newContext({ viewport: { width: 1440, height: 860 } }), p = await c.newPage(); p.err = []; p.on('pageerror', e => p.err.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|WebGL|GPU/.test(m.text())) p.err.push(m.text()); }); return p; };

if (!process.env.MOD) {
  const p = await nuovo();
  const cerca = async (q, l) => { await p.goto(`${BASE}/?lang=${l}`); await p.fill('#q', q); await p.waitForFunction(q => window.oaSearch && window.oaSearch.q === q, q, { timeout: 30000 }); return p.evaluate(() => ({ ms: oaSearch.ms, tot: oaSearch.tot, mods: oaSearch.mods.map(m => m.k), primo: oaSearch.mods[0] && oaSearch.mods[0].r[0].t.map(x => x[0]).join(''), none: !document.getElementById('none').hidden, deep: !document.getElementById('deep').hidden, segni: document.querySelectorAll('#deep mark').length })); };
  for (const [q, l, vuoi] of [['arteria oftalmica', 'it', ['body', 'cranium', 'foramina']], ['ophthalmic artery', 'en', ['body', 'cranium', 'foramina']], ['ARTERIE OFTALMICHE', 'it', ['cranium']], ['oftalmica arteria', 'it', ['cranium']], ['flebite', 'it', ['cannula']], ['lesioni da pressione', 'it', ['pressure']], ['più alto', 'it', []], ['pressure injuries', 'en', ['pressure']]]) {
    const r = await cerca(q, l); ck(vuoi.every(m => r.mods.includes(m)) && r.tot > 0 && r.segni > 0 && !r.none, `${l} «${q}»: ${r.tot} in ${r.mods.length} moduli, primo ${r.mods[0]} «${r.primo}», ${r.ms.toFixed(0)} ms`); if (SHOT) await p.screenshot({ path: `${SHOT}/home-${l}-${q.replace(/\W+/g, '_')}.png` }); }
  let r = await cerca('zzqxw', 'it'); ck(r.tot === 0 && r.none && !r.deep, 'nessun risultato: messaggio visibile');
  await cerca('arteria oftalmica', 'it'); await p.waitForTimeout(600); ck(/q=arteria/.test(p.url()), 'la ricerca è nell\'indirizzo'); await p.click('#deep .dr a'); await p.waitForFunction(() => window.OAFind && OAFind.how, null, { timeout: 40000 }); await p.goBack(); await p.waitForSelector('#deep .dr a', { timeout: 30000 }); ck(await p.inputValue('#q') === 'arteria oftalmica', 'tornando indietro si ritrovano i risultati');
  ck(!p.err.length, 'home senza errori ' + p.err.slice(0, 3).join(' | ')); await p.context().close();
}
if (NV) {
  const d = JSON.parse(await (await fetch(`${BASE}/search-${LG}.json`)).text()), box = vm.createContext({ URLSearchParams, performance }); vm.runInContext(await (await fetch(BASE + '/search.js')).text() + ';this.url=(d,l,q,i)=>{const x=stem(q,l),h=new RegExp(" ?"+x[0]+"[a-z]*","g");return view(d,l,q,i,h,new RegExp(" "+x[0])).u}', box);
  const solo = (process.env.MOD || '').split(',').filter(Boolean), conta = {}, giu = {};
  for (const [mi, [k]] of d.m.entries()) {
    if (solo.length && !solo.includes(k)) continue; const L = d.r.map((r, i) => i).filter(i => d.r[i][0] === mi && (d.r[i][2] + d.r[i][4]).length > 8), p = await nuovo(), out = [];
    for (let j = 0; j < NV; j++) { const i = L[rnd(L.length)], r = d.r[i], ws = (r[4] || r[2]).normalize('NFD').toLowerCase().match(/[a-z]{5,}/g) || ['xxxxx'], q = ws[rnd(Math.min(ws.length, 25))]; p.err.length = 0; const t0 = Date.now(); let F;
      try { await p.goto(BASE + box.url(d, LG, q, i), { timeout: 40000 }); F = await p.waitForFunction(() => window.OAFind && OAFind.how && { how: OAFind.how, ok: OAFind.ok, note: !!document.getElementById('oa-find') }, null, { timeout: 45000 }).then(h => h.jsonValue()); } catch (e) { F = { how: 'ERRORE ' + e.message.slice(0, 80) }; }
      conta[F.how] = (conta[F.how] || 0) + 1; if (!F.ok && process.env.V) out.push(`\n     [${r[1]}|${r[5]}] ${r[3]} › ${r[2]} :: ${r[4].slice(0, 110)}\n    `); if (!F.ok) (giu[k] = giu[k] || []).push(`[${r[1]}|${r[5]}] ${r[3]} › ${r[2]} :: ${r[4].slice(0, 90)}`); out.push(`${F.how} ${((Date.now() - t0) / 1000).toFixed(1)}s`); if (p.err.length || /ERRORE/.test(F.how)) { bad++; out.push('ERR ' + p.err.slice(0, 2).join(' | ').slice(0, 200)); } if (SHOT && j < 1) await p.screenshot({ path: `${SHOT}/${k.replace('/', '-')}.png` }); }
    console.log(k.padEnd(20), out.join(', ')); await p.context().close();
  }
  console.log('\nnon arrivati al punto (il modulo si apre e il riquadro mostra il testo):'); for (const k in giu) console.log(k + '\n   ' + giu[k].join('\n   ')); console.log(JSON.stringify(conta));
}
await br.close(); console.log(bad ? bad + ' PROBLEMI' : 'TUTTO A POSTO'); process.exit(bad ? 1 : 0);

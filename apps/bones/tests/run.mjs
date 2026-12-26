/* Prova di «Un osso alla volta» in Chrome sulle pagine di dist/.  node apps/bones/tests/run.mjs   (BASE=indirizzo, SHOT=cartella) */
import { createRequire } from 'node:module';
import { homedir } from 'node:os';
import { readdirSync, mkdirSync } from 'node:fs';
const { chromium } = createRequire(process.env.PW || '/mnt/d/pierre/github/zaczac/node_modules/')('playwright-core');
const ms = homedir() + '/.cache/ms-playwright/', dir = readdirSync(ms).filter(d => d.startsWith('chromium_headless_shell')).sort().pop();
const exe = ms + dir + '/' + readdirSync(ms + dir).find(d => d.startsWith('chrome')) + '/chrome-headless-shell';
const BASE = process.env.BASE || 'http://localhost:8841', SHOT = process.env.SHOT; if (SHOT) mkdirSync(SHOT, { recursive: true });
const b = await chromium.launch({ executablePath: exe, args: ['--no-sandbox', '--use-gl=angle', '--use-angle=gl', '--ignore-gpu-blocklist'], env: { ...process.env, GALLIUM_DRIVER: 'd3d12' } });
let n = 0, bad = 0; const ck = (ok, s) => { n++; if (!ok) { bad++; console.log('✗', s); } };
/* voce finta veloce che annota i testi; con NOB non segnala le parole */
const FAKE = () => { const V = [{ name: 'Isabella (Natural)', lang: 'it-IT', localService: true }, { name: 'Sonia (Natural)', lang: 'en-GB', localService: true }]; window.LOG = []; let c = null, ts = []; class U { constructor(t) { this.text = t; } }
  const S = { getVoices: () => V, addEventListener() {}, pause() {}, resume() {}, speaking: false, pending: false, paused: false, cancel() { ts.forEach(clearTimeout); ts = []; c = null; }, speak(u) { LOG.push(u.text); c = u; const on = (f, t) => ts.push(setTimeout(() => c === u && f(), t)); on(() => u.onstart && u.onstart({}), 2); let k = 0; if (!window.NOB) for (const m of u.text.matchAll(/\S+/g)) on(() => u.onboundary && u.onboundary({ name: 'word', charIndex: m.index }), 4 + k++); on(() => { c = null; u.onend && u.onend({}); }, 10 + k); } };
  Object.defineProperty(window, 'speechSynthesis', { value: S, configurable: true }); window.SpeechSynthesisUtterance = U; };
async function run(lg, W, H) {
  const c = await b.newContext({ viewport: { width: W, height: H } }), p = await c.newPage(), er = []; p.setDefaultTimeout(30000); await p.addInitScript(FAKE);
  p.on('pageerror', e => er.push(e.message)); p.on('console', m => m.type() === 'error' && er.push(m.text())); p.on('response', r => r.status() >= 400 && er.push(r.status() + ' ' + r.url()));
  const T = lg + W + ' ', shot = s => SHOT && p.screenshot({ path: `${SHOT}/${lg}${W}-${s}.png` }), ev = (f, a) => p.evaluate(f, a), wait = t => p.waitForTimeout(t);
  await p.goto(`${BASE}/bones/?lang=${lg}`); await p.waitForFunction(() => window.bones, null, { timeout: 25000 }); await wait(700); await shot('apertura');
  ck(await ev(() => document.documentElement.lang) === lg, T + 'lingua'); ck(await ev(() => document.documentElement.scrollWidth <= innerWidth && document.documentElement.scrollHeight <= innerHeight), T + 'pagina più grande dello schermo');
  /* ogni scheda si apre, ogni punto è sull'osso, a destra e a sinistra */
  const r = await ev(() => { const o = [], sz = {}; let k = 0; const { S, BONES, pts } = bones; for (const b of BONES) { bones.open(b.id); sz[b.id] = +(S.len * 100).toFixed(1); if (!document.querySelector('#panel h2').textContent) o.push(b.id + ' senza titolo'); if (/\*|undefined|NaN/.test(document.querySelector('#panel').textContent)) o.push(b.id + ' testo sporco');
      for (const L of b.pair ? [false, true] : [false]) { S.show(b, L); b.s.forEach((s, j) => s.p.forEach(ref => { k++; S.off = 0; const q = S.point(ref); if (S.off > .005) o.push(`${b.id} ${ref} ${L ? 'sin' : ''} a ${(S.off * 1000).toFixed(1)} mm dall'osso`); if (!isFinite(q.n.x + q.p.x)) o.push(b.id + ref + ' non numerico'); if (q.p.length() > 1.05) o.push(b.id + ref + ' fuori'); })); } } return { o, k, sz }; });
  r.o.forEach(x => ck(false, T + x)); n += r.k; if (lg === 'it' && W === 1366) console.log('lunghezze in cm:', JSON.stringify(r.sz));
  /* lettura completa: con e senza segnalazione delle parole ogni termine si accende */
  for (const nob of [0, 1]) { const l = await ev(async nob => { window.NOB = nob; LOG.length = 0; const hits = new Set(), S = bones.S, f = S.light.bind(S); S.light = (i, x) => { if (i >= 0) hits.add(bones.step + ':' + i); return f(i, x); }; bones.play('femur'); const t0 = performance.now(); while (bones.playing && performance.now() - t0 < 25000) await new Promise(r => setTimeout(r, 50)); S.light = f; window.NOB = 0; return { h: hits.size, w: bones.by.femur.s.reduce((a, s) => a + s.p.length, 0), end: !bones.playing, heard: bones.ST.heard.femur, log: LOG.join(' ') }; }, nob);
    ck(l.end && l.heard, T + 'lettura non finita'); ck(l.h === l.w, `${T}termini accesi ${l.h}/${l.w} (nob ${nob})`); ck(!/\*/.test(l.log), T + 'asterischi letti'); }
  await ev(() => { bones.play('femur', 1); }); await wait(1500); await p.click('#go'); ck(!(await ev(() => bones.playing)), T + 'ferma');
  await ev(() => { document.querySelectorAll('#panel .st')[1].querySelectorAll('mark')[2].click(); }); await wait(1300); ck(await p.locator('#lbs b.hot').count() === 1, T + 'etichetta accesa'); await shot('punto');
  await p.click('[data-t=lab]'); await p.click('[data-v=back]'); await wait(1300); await shot('nomi'); await p.click('[data-t=lab]'); await p.click('[data-t=nb]'); await wait(400); await shot('vicine'); await p.click('[data-t=nb]');
  await p.fill('#find', lg === 'it' ? 'scaf' : 'scaph'); ck(await p.locator('#list [data-b]').count() === 1, T + 'ricerca'); await p.fill('#find', '');
  /* gioco */
  await p.click('#bPlay'); await wait(200); await shot('livelli'); await p.click('[data-l="1"]'); await wait(300);
  let g = await ev(() => ({ n: bones.G.opts.length, h: document.querySelector('#mini').hidden && document.querySelector('#size').hidden, nm: document.querySelectorAll('#lbs b').length, pt: +document.querySelector('#pt').textContent })); ck(g.n === 4 && g.h && !g.nm && g.pt === 100, T + 'inizio gioco ' + JSON.stringify(g)); await shot('gioco1');
  const bx = await p.locator('#cv').boundingBox(), cx = bx.x + bx.width / 2, cy = bx.y + bx.height / 2; await p.mouse.move(cx, cy); await p.mouse.down(); await p.mouse.move(cx + 100, cy, { steps: 5 }); await p.mouse.up(); g = await ev(() => ({ d: bones.G.deg, p: +document.querySelector('#pt').textContent })); ck(Math.abs(g.d - 48.7) < 2 && g.p === 100 - Math.floor(g.d / 3), T + 'costo rotazione ' + JSON.stringify(g));
  await p.mouse.wheel(0, -300); await wait(150); ck(await ev(() => bones.S.zoom > 1 && bones.G.deg) === g.d, T + 'ingrandire è gratis'); await p.keyboard.press('ArrowRight'); ck(await ev(() => bones.G.deg) > g.d, T + 'frecce'); const p1 = await ev(() => +document.querySelector('#pt').textContent);
  await p.click('[data-h=size]'); ck(await ev(() => +document.querySelector('#pt').textContent) === p1 - 10, T + 'aiuto −10');
  await ev(() => document.querySelectorAll('[data-o]')[bones.G.opts.findIndex(o => o !== bones.G.b)].click()); ck(await ev(() => +document.querySelector('#pt').textContent) === p1 - 40, T + 'errore −30'); await ev(() => document.querySelector(`[data-o=${bones.G.b.id}]`).click()); await wait(1300); g = await ev(() => ({ o: bones.G.over, p: bones.G.pts, m: document.querySelector('#mini').hidden, w: bones.ST.miss[bones.G.b.id] })); ck(g.o && g.p === p1 - 40 && !g.m && g.w === 1, T + 'fine osso ' + JSON.stringify(g)); await shot('risposta');
  const d0 = await ev(() => bones.G.pts); await p.keyboard.press('ArrowRight'); ck(await ev(() => bones.G.pts) === d0, T + 'dopo la risposta girare è gratis');
  for (let i = 1; i < 10; i++) { await p.click('#nx'); await ev(i => { const G = bones.G; if (i === 2) { const w = G.opts.filter(o => o !== G.b); document.querySelector(`[data-o=${w[0].id}]`).click(); document.querySelector(`[data-o=${w[1].id}]`).click(); } else document.querySelector(`[data-o=${G.b.id}]`).click(); }, i); if (i === 2) ck(await ev(() => bones.G.over && bones.G.pts === 0), T + 'due errori = 0'); }
  await p.click('#nx'); ck(await ev(() => bones.G.end && bones.G.log.length === 10 && bones.ST.best.L1 === bones.G.tot && document.querySelectorAll('.res li').length === 10), T + 'fine partita'); await shot('fine');
  await p.click('#bReview'); ck(await ev(() => bones.G.rev && bones.G.seq.length) === 2, T + 'ripasso'); await p.click('#bPlay');
  /* livello 3: molti giri, sempre l'osso giusto fra 6 risposte diverse, e il lato */
  const l3 = await ev(() => { const o = []; let side = 0, left = 0; for (let k = 0; k < 6; k++) { bones.start(3); while (!bones.G.end) { const G = bones.G; if (new Set(G.opts).size !== 6 || !G.opts.includes(G.b)) o.push('risposte ' + G.b.id); if (G.b.lv !== 3) o.push('livello ' + G.b.id); document.querySelector(`[data-o=${G.b.id}]`).click(); if (G.phase === 'side') { side++; left += G.L; document.querySelector(`[data-side="${G.L ? 1 : 0}"]`).click(); if (G.pts !== 120) o.push('bonus ' + G.pts); } if (!G.over) o.push('non finito'); document.querySelector('#nx').click(); } } return { o, side, left }; }); ck(!l3.o.length, T + l3.o.join()); ck(l3.side > 15 && l3.left > 2 && l3.left < l3.side - 2, T + 'lati ' + JSON.stringify(l3));
  await ev(() => bones.start(3)); await wait(300); await shot('gioco3'); await ev(() => { while (!bones.G.askSide) { document.querySelector(`[data-o=${bones.G.b.id}]`).click(); document.querySelector('#nx').click(); if (bones.G.end) bones.start(3); } document.querySelector(`[data-o=${bones.G.b.id}]`).click(); }); await wait(200); await shot('lato');
  await p.click('#bLang'); await wait(200); ck(await ev(() => document.documentElement.lang) !== lg && await ev(() => bones.G.phase) === 'side', T + 'cambio lingua'); await p.click('#bLearn'); await wait(200); ck(await p.locator('#list').isVisible(), T + 'ritorno');
  /* il messaggio: niente parole fuori dai pulsanti */
  ck(await ev(() => [...document.querySelectorAll('button')].filter(e => e.offsetParent && e.scrollWidth > e.clientWidth + 2).length) === 0, T + 'pulsanti tagliati');
  ck(!er.length, T + er.join(' | ')); await c.close();
}
await Promise.all([run('it', 1366, 768), run('en', 1366, 768), run('it', 1920, 1000)]);
await b.close(); console.log(`${n} controlli, ${bad} errori`); process.exit(bad ? 1 : 0);

/* Voce comune (apps/guide/voice.js) in tutti i moduli costruiti in dist/, con un motore vocale finto che registra che cosa gli si chiede.
   node apps/guide/tests/voci.mjs [app ...]   (BASE=indirizzo, LANG_=it|en, SHOT=cartella) */
import { createRequire } from 'node:module';
import { homedir } from 'node:os';
import { readdirSync } from 'node:fs';
const { chromium } = createRequire(process.env.PW || '/mnt/d/pierre/github/zaczac/node_modules/')('playwright-core');
const ms = homedir() + '/.cache/ms-playwright/', dir = readdirSync(ms).filter(d => d.startsWith('chromium_headless_shell')).sort().pop();
const exe = ms + dir + '/' + readdirSync(ms + dir).find(d => d.startsWith('chrome')) + '/chrome-headless-shell';
const BASE = process.env.BASE || 'http://localhost:8812', LGS = (process.env.LANG_ || 'it,en').split(','), SHOT = process.env.SHOT;
const kit = `say('Prova di lettura del modulo.')`, les = `(()=>{const G=OAGuide,A=G.adapter;for(let i=0;i<G.stages.length;i++)for(const s of G.stepsOf(i))if(s.ty==='les'){A.play(s.id);return}})()`;
const film = `(()=>{const b=document.querySelector('#start,#btnStart,.start');(b||document.querySelector('#play')).click()})()`;
/* come far parlare davvero ogni modulo */
const T = { 'lung/oxygen': kit, 'cns/glasgow': kit, 'pressure/wounds': kit, 'kidney/balance': kit, trach: kit, transfusion: kit, glucose: kit, 'diabetes': kit, syncope: kit, landmarks: kit, 'first-aid': kit, 'joints': kit, 'muscles': kit, 'peripheral-nerves': kit, 'circulation': kit, 'pulses': kit, 'hip-fracture': kit, 'delirium': kit, 'sepsis': kit, 'stroke': kit, 'surgery': kit, 'dysphagia': kit, 'oral-care': kit, 'alzheimer-parkinson': kit, 'falls': kit, 'wounds': kit, 'dialysis': kit, 'seizure': kit, 'anticoagulants': kit, 'pain': kit, 'flatfoot': kit, 'isolation': kit, nutrition: kit, 'basic-care': kit, 'kidney-explained': kit, 'hypothalamus': kit, 'hormones': kit, 'heart-lung': kit, 'anaphylaxis': kit, 'central-line': kit, 'chest-drain': kit, 'radiation': kit, 'machines': kit, 'stoma': kit, 'palliative': kit, 'mental-health': kit, 'child': kit, 'triage': kit, bls: kit, cannula: kit, meds: kit, hands: kit, dosage: kit, vitals: kit, anatomy: `sayOne('Prova di lettura del modulo.')`, birth: kit, cns: kit, cranium: kit, digestion: kit, handling: kit, imaging: kit, labs: kit, nerves: kit, histology: kit, pressure: kit, 'shoulder-hip': les,
  kidney: `say('Prova di lettura del modulo.',{prio:'replace'})`, foramina: `(()=>{document.getElementById('home').hidden=true;seek(0,true)})()`, procedures: `VAP.tutor.say('Prova di lettura del modulo.',{prio:'replace',repeatMs:0})`, nasogastric: `NG.speak('Prova di lettura del modulo.')`,
  bones: `bonesSay('Prova di lettura del modulo.')`, vertebrae: `speak('Prova di lettura del modulo.')`, krebs: `(()=>{const o=document.querySelector('#startOv');o.classList.contains('hidden')?(document.querySelector('#nextB').click(),/Play/.test(document.querySelector('#playB').textContent)&&document.querySelector('#playB').click()):document.querySelector('#startB').click()})()`, skeleton: les, body: les, heart: les, lung: les, knee: les, foot: les, calcium: film, pacemaker: film, 'ventricular-ap': film, ecg: film, 'ecg-advanced': film, patient: null };
const FAKE = () => { const mk = (name, lang, localService) => ({ name, lang, localService, voiceURI: name, default: false });
  const V = [mk('Microsoft Cosimo - Italian (Italy)', 'it-IT', true), mk('Microsoft George - English (United Kingdom)', 'en-GB', true), mk('Microsoft Elsa Online (Natural) - Italian (Italy)', 'it-IT', false), mk('Microsoft Isabella Online (Natural) - Italian (Italy)', 'it-IT', false), mk('Microsoft Diego Online (Natural) - Italian (Italy)', 'it-IT', false),
    mk('Microsoft Sonia Online (Natural) - English (United Kingdom)', 'en-GB', false), mk('Microsoft Ryan Online (Natural) - English (United Kingdom)', 'en-GB', false), mk('Microsoft Ava Multilingual Online (Natural) - English (United States)', 'en-US', false), mk('Microsoft Denise Online (Natural) - French (France)', 'fr-FR', false)];
  window.LOG = []; class U { constructor(t) { this.text = t; } } let c = null, ts = [];
  const S = { getVoices: () => V, speaking: false, pending: false, paused: false, addEventListener() {}, pause() {}, resume() {}, cancel() { const u = c; c = null; ts.forEach(clearTimeout); ts = []; if (u) setTimeout(() => u.onerror && u.onerror({ error: 'interrupted' }), 5); },
    speak(u) { LOG.push({ t: u.text, v: u.voice.name, r: u.rate, p: u.pitch, l: u.lang }); c = u; const on = (f, ms) => ts.push(setTimeout(() => c === u && f(), ms)); on(() => u.onstart && u.onstart({}), 20); let k = 0;
      for (const m of u.text.matchAll(/\S+/g)) on(() => u.onboundary && u.onboundary({ name: 'word', charIndex: m.index }), 40 + 250 * k++); on(() => { c = null; u.onend && u.onend({}); }, 60 + 250 * k); } };
  Object.defineProperty(window, 'speechSynthesis', { value: S, configurable: true }); window.SpeechSynthesisUtterance = U; };
const apps = process.argv.length > 2 ? process.argv.slice(2) : Object.keys(T);
const b = await chromium.launch({ executablePath: exe, args: ['--no-sandbox', '--use-gl=angle', '--use-angle=gl', '--ignore-gpu-blocklist'], env: { ...process.env, GALLIUM_DRIVER: 'd3d12' } });
let bad = 0;
async function one([app, lg]) {
  const c = await b.newContext({ viewport: { width: 1366, height: 768 } }), p = await c.newPage(), er = []; await p.addInitScript(FAKE); p.setDefaultTimeout(20000);
  p.on('pageerror', e => er.push(e.message)); const ck = (ok, s) => ok || er.push(s), W = t => p.waitForTimeout(t), last = () => p.evaluate(() => LOG[LOG.length - 1] || {});
  const N = lg === 'it' ? ['Isabella', 'Diego', 'Cosimo'] : ['Sonia', 'Ryan', 'George'];
  try {
    await p.goto(`${BASE}/${app}/?lang=${lg}`, { waitUntil: 'load', timeout: 45000 }); await p.waitForFunction(() => window.OAGuide && window.OAVoice && document.querySelector('#oa-guide'), null, { timeout: 30000 }); await W(1500);
    await p.evaluate(() => { OAGuide.act('free'); document.querySelectorAll('dialog[open]').forEach(d => d.close()); });
    ck(await p.evaluate(l => document.documentElement.lang.slice(0, 2) === l, lg), 'lingua della pagina');
    /* nessun vecchio comando visibile */
    const old = await p.evaluate(() => [...document.querySelectorAll('select')].filter(s => s.offsetParent && /Isabella|Sonia|brillante|cartone/i.test(s.textContent)).map(s => s.id)); ck(!old.length, 'vecchi comandi: ' + old);
    const speak = async () => { if (T[app]) await p.evaluate(T[app]); };
    if (T[app]) { await speak(); await p.waitForFunction(() => LOG.length, null, { timeout: 25000 }).catch(() => er.push('non parla')); const a = await last(); ck((a.v || '').includes(N[0]) && a.r === 1 && a.p === 1, 'automatica: ' + JSON.stringify(a)); }
    /* il pannello: stesso posto, stessa scelta */
    const open = () => p.evaluate(() => OAVoice.open()); await open(); const Q = s => p.locator('#oa-voice ' + s);
    ck(await Q('[data-n]').count() === 9, 'voci elencate ' + await Q('[data-n]').count()); if (SHOT) await p.screenshot({ path: `${SHOT}/voce-${app.replace('/', '_')}-${lg}.png` });
    await Q(`[data-n*="${N[1]}"]`).click(); await W(250); let x = await last(); ck((x.v || '').includes(N[1]), 'dopo la scelta: ' + JSON.stringify(x));
    await Q('[data-r="1.5"]').click(); await W(250); x = await last(); ck(x.r === 1.5 && x.v.includes(N[1]), 'velocità: ' + JSON.stringify(x));
    await p.evaluate(() => OAVoice.close());
    if (T[app]) { const n = await p.evaluate(() => LOG.length); await speak(); await p.waitForFunction(k => LOG.length > k, n, { timeout: 15000 }).catch(() => er.push('poi non parla')); x = await last(); ck(x.v.includes(N[1]) && x.r === 1.5, 'modulo: ' + JSON.stringify(x)); }
    /* voce straniera e solo sottotitoli */
    await p.evaluate(() => OAVoice.open()); await Q('summary').last().click(); await Q('[data-n*="Denise"]').click(); await W(250); x = await last(); ck(x.v.includes('Denise') && x.l === 'fr-FR', 'straniera: ' + JSON.stringify(x));
    await Q('[data-off]').click(); await W(150); const n = await p.evaluate(() => { OAVoice.close(); return LOG.length; }); await speak(); await W(500); ck(await p.evaluate(() => LOG.length) === n, 'muta ma parla');
    /* i pulsanti dentro il modulo aprono lo stesso pannello */
    const inn = await p.evaluate(() => { const e = [...document.querySelectorAll('[data-oa-voice]')]; if (!e.length) return -1; const ok = e.every(x => /🎙️/.test(x.textContent)); e[0].click(); const r = !!document.querySelector('#oa-voice'); OAVoice.close(); return ok && r ? e.length : 0; }); ck(inn !== 0, 'pulsante interno');
    /* vale nel modulo seguente: stesso browser, altra pagina */
    await p.evaluate(k => OAVoice.set({ off: false, it: 'Microsoft Diego Online (Natural) - Italian (Italy)' }, true)); ck(await p.evaluate(() => JSON.parse(localStorage.getItem('oa-voice')).rate) === 1.5, 'non salvata');
  } catch (e) { er.push(e.message.split('\n')[0]); }
  if (er.length) bad++; console.log(er.length ? '✗' : '✓', app, lg, [...new Set(er)].join(' | ')); await c.close();
}
const q = LGS.flatMap(l => apps.map(a => [a, l])); await Promise.all([0, 1, 2, 3, 4].map(async () => { while (q.length) await one(q.shift()); }));
await b.close(); console.log(bad ? `${bad} problemi` : 'tutto bene'); process.exit(bad ? 1 : 0);

// Test end-to-end: guida Chrome headless via DevTools Protocol, esegue una prova completa
// (donna e uomo) con eventi mouse reali e salva gli screenshot in tests/out/.
// Uso (Windows):  node tests/e2e.mjs
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'tests', 'out'); mkdirSync(out, { recursive: true });
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9339;
const LANG = process.argv.includes('--en') ? 'en' : 'it';
const P = s => LANG + '-' + s;
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, '--user-data-dir=' + path.join(out, 'profile'),
  '--window-size=1400,1100', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));

let ws, id = 0; const pending = new Map();
async function connect() {
  for (let i = 0; i < 40; i++) {
    try { const l = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(); const p = l.find(x => x.type === 'page'); if (p) return p.webSocketDebuggerUrl; } catch {}
    await sleep(250);
  }
  throw new Error('Chrome non raggiungibile');
}
const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pending.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async expr => { const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || JSON.stringify(r.exceptionDetails)); return r.result.value; };
const shot = async name => { const r = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true }); writeFileSync(path.join(out, P(name) + '.png'), Buffer.from(r.data, 'base64')); };
const errors = [];

const HELPERS = `
window.T = {
  btn(t){ t=VCT.tr(t); const b=[...document.querySelectorAll('button')].find(b=>b.textContent.trim().startsWith(t) && !b.disabled && b.offsetParent); if(!b) throw new Error('bottone non trovato: '+t); b.click(); return true; },
  mats(labels){ labels.forEach(l=>{ const b=[...document.querySelectorAll('.mats .mat')].find(b=>b.querySelector('.mat-label').textContent===l); if(!b) throw new Error('materiale: '+l); b.click(); }); },
  chips(labels){ labels.forEach(l=>{ const b=[...document.querySelectorAll('.chips .chip')].find(b=>b.textContent===l); if(!b) throw new Error('chip: '+l); b.click(); }); },
  radio(n,v){ const r=document.querySelector('input[name='+n+'][value="'+v+'"]'); r.checked=true; },
  canvasPt(x,y){ const c=document.querySelector('canvas.cv'); const r=c.getBoundingClientRect(); return {x:r.left+x*r.width/900, y:r.top+y*r.height/560}; },
  depth(){ return document.querySelector('.depth')?.textContent; },
  sess(){ const s=VCT.app.session; return JSON.stringify({proc:{...s.proc}}); }
};`;

async function mouse(type, x, y, buttons = 1) {
  await send('Input.dispatchMouseEvent', { type, x, y, button: type === 'mouseMoved' && !buttons ? 'none' : 'left', buttons, clickCount: type === 'mouseMoved' ? 0 : 1 });
}
async function clickCanvas(cx, cy) { const p = await ev(`JSON.stringify(T.canvasPt(${cx},${cy}))`).then(JSON.parse); await mouse('mousePressed', p.x, p.y); await mouse('mouseReleased', p.x, p.y, 0); }
// trascina verso l'alto (spinta) o verso il basso (trazione) di "px" pixel in "steps" passi
async function drag(px, steps, pauseMs = 30, onStep) {
  const p = await ev(`JSON.stringify(T.canvasPt(450,300))`).then(JSON.parse);
  let y = p.y; await mouse('mousePressed', p.x, y);
  for (let i = 0; i < steps; i++) { y -= px / steps; await mouse('mouseMoved', p.x, y); await sleep(pauseMs); if (onStep && await onStep(i)) break; }
  await mouse('mouseReleased', p.x, y, 0); await sleep(300);
}

async function prepare(sex, scen, cat, mode = 'training') {
  await ev(`location.reload()`); await sleep(800); await ev(HELPERS);
  await ev(`T.btn('${sex === 'male' ? 'Uomo' : 'Donna'}'); document.querySelector('#scen').value='${scen}'; T.btn('${mode === 'exam' ? 'Esame (senza suggerimenti)' : 'Allenamento (con suggerimenti)'}'); T.btn('Inizia')`);
  await ev(`T.mats(VCT.data.materials.filter(m=>m.ok).map(m=>m.label)); T.btn('Conferma')`); await shot(sex + '-1-materiale');
  if (mode === 'training') await ev(`T.btn('Avanti')`);
  await ev(`T.radio('type','${cat.type}'); T.radio('len','${cat.len}'); T.radio('ch','${cat.ch}'); T.radio('mat','${cat.mat}'); T.btn('Conferma')`); await shot(sex + '-2-catetere');
  if (mode === 'training') await ev(`T.btn('Avanti')`);
  // sequenza inserita con le prime due azioni scambiate, poi corretta trascinando la seconda sopra la prima
  await ev(`(()=>{ const pp=VCT.data.patientPrep; T.chips([pp[1], pp[0], ...pp.slice(2)]); })()`);
  await ev(`document.querySelector('.seq').scrollIntoView({ block: 'center' })`); await sleep(100);   // la sequenza deve essere visibile per il trascinamento
  const r = JSON.parse(await ev(`JSON.stringify([...document.querySelectorAll('.seq-item')].slice(0,2).map(e=>{const r=e.getBoundingClientRect(); return {x:r.left+r.width/2, y:r.top+r.height/2};}))`));
  await mouse('mousePressed', r[1].x, r[1].y);
  for (let i = 1; i <= 8; i++) { await mouse('mouseMoved', r[1].x, r[1].y + (r[0].y - 6 - r[1].y) * i / 8); await sleep(25); }
  if (sex === 'male') await shot(sex + '-3-trascinamento');
  await mouse('mouseReleased', r[0].x, r[0].y - 6, 0); await sleep(150);
  const okOrder = await ev(`JSON.stringify([...document.querySelectorAll('.seq-item .txt')].map(e=>e.textContent))===JSON.stringify(VCT.data.patientPrep)`);
  console.log('Riordino per trascinamento (' + sex + '):', okOrder ? 'OK' : 'NON RIUSCITO'); if (!okOrder) process.exitCode = 1;
  await ev(`document.querySelector('input[name=pos]').checked=true; T.btn('Conferma')`);
  if (mode === 'training') await ev(`T.btn('Avanti')`);
  await ev(`T.chips(VCT.data.asepsis['${sex}']); T.btn('Conferma')`); await shot(sex + '-4-asepsi');
  if (mode === 'training') await ev(`T.btn('Avanti')`);
  await sleep(300); await shot(sex + '-5-anatomia');
  if (sex === 'female') {   // zoom: pulsante +, Ctrl + rotella su un punto, spostamento con il tasto destro, ripristino
    await ev(`document.querySelector('.zoombox button').click()`);
    const p = await ev(`JSON.stringify(T.canvasPt(500,250))`).then(JSON.parse);
    await send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: p.x, y: p.y, deltaX: 0, deltaY: -300, modifiers: 2 }); await sleep(200);
    await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: p.x, y: p.y, button: 'right', buttons: 2, clickCount: 1 });
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: p.x - 60, y: p.y + 20, button: 'right', buttons: 2 });
    await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: p.x - 60, y: p.y + 20, button: 'right', buttons: 0, clickCount: 1 }); await sleep(200);
    const z = await ev(`VCT._view.zoom`); console.log('Zoom dopo + e Ctrl+rotella:', z.toFixed(2)); if (!(z > 1.5)) { console.log('ZOOM NON RIUSCITO'); process.exitCode = 1; }
    await shot(sex + '-5b-anatomia-zoom');
    await ev(`document.querySelectorAll('.zoombox button')[2].click()`); console.log('Zoom dopo ripristino:', await ev(`VCT._view.zoom`));
  }
  await ev(`T.btn('Vai alla procedura')`); await sleep(500);
}

async function run() {
  ws = new WebSocket(await connect());
  ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && pending.has(d.id)) { const p = pending.get(d.id); pending.delete(d.id); d.error ? p.rej(new Error(d.error.message)) : p.res(d.result); }
    if (d.method === 'Runtime.exceptionThrown') errors.push(d.params.exceptionDetails.exception?.description);
    if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') errors.push(d.params.args.map(a => a.value).join(' ')); };
  await new Promise(r => ws.onopen = r);
  await send('Runtime.enable'); await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1400, height: 1100, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url: pathToFileURL(path.join(root, 'index.html')).href + '?lang=' + LANG }); await sleep(1000);
  await ev(HELPERS); await shot('0-home');

  if (process.argv.includes('--haptic')) {   // richiede: python haptic-bridge/bridge.py --simulate
    await prepare('female', 'F1', { type: 'foley2', len: 'female', ch: 12, mat: 'silicone' });
    await ev(`T.btn('Divarica le piccole labbra')`); await clickCanvas(450, 228); await ev(`T.btn('Lubrifica la punta del catetere')`); await sleep(300);
    await ev(`(()=>{const s=document.querySelector('.dev select'); s.value='haptic'; s.dispatchEvent(new Event('change'));})()`);
    for (let i = 0; i < 6; i++) { await sleep(1500); console.log('aptico:', await ev(`document.querySelector('#devstat').textContent + ' | ' + T.depth() + ' | ' + document.querySelector('.gval').textContent`)); }
    await shot('haptic-female');
    console.log(errors.length ? 'ERRORI JS:\n' + errors.join('\n') : 'Nessun errore JavaScript.');
    return;
  }

  /* ---------- Donna ---------- */
  await prepare('female', 'F1', { type: 'foley2', len: 'female', ch: 12, mat: 'silicone' });
  await ev(`T.btn('Divarica le piccole labbra')`);
  await clickCanvas(450, 290); await sleep(400);              // errore voluto: vagina
  await shot('female-6-errore-vagina');
  // percorso di una studentessa: dopo l'errore clicca il meato e prova a lubrificare senza sostituire il catetere
  await clickCanvas(450, 228); await sleep(300);
  await ev(`T.btn('Lubrifica la punta del catetere')`); await sleep(300);
  if ((await ev(`document.querySelector('.proc-progress .current')?.dataset.phase`)) !== 'orient') throw new Error('inserimento iniziato con il catetere contaminato');
  await ev(`T.btn('Sostituisci il catetere')`);                // deve essere ancora disponibile
  await ev(`T.btn('Lubrifica la punta del catetere')`); await sleep(400);
  console.log('Catetere contaminato, meato, sostituzione: OK');
  await ev(`T.btn('Respiro profondo')`);
  await drag(330, 60, 30, async () => parseFloat((await ev(`T.depth()`)).match(/([\d.]+) cm/)[1]) >= 6.2);
  console.log('Donna, dopo spinta:', await ev(`T.depth()`)); await shot('female-7-inserimento');
  await ev(`T.btn('Gonfia il palloncino')`); await sleep(300);
  await drag(-160, 40, 30); await sleep(1600);
  console.log('Donna, sessione:', await ev(`T.sess()`));
  await shot('female-8-chiusura');
  await ev(`T.chips(VCT.data.closing.female); T.btn('Concludi e valuta')`); await sleep(500);
  console.log('Donna, punteggio:', await ev(`document.querySelector('.result .big').textContent`));
  await shot('female-9-valutazione');

  /* ---------- Donna, preparazione saltata: dalla home direttamente alla procedura ---------- */
  await ev(`location.reload()`); await sleep(800); await ev(HELPERS);
  await ev(`T.btn('Donna'); document.querySelector('#scen').value='F2'; document.querySelector('#skipprep').checked=true; T.btn('Inizia')`); await sleep(500);
  const skip = await ev(`JSON.stringify({ step: document.querySelector('.step.on').textContent, cat: VCT.app.session.catheter })`);
  console.log('Preparazione saltata:', skip);
  if (!/3/.test(JSON.parse(skip).step) || JSON.parse(skip).cat.mat !== 'silicone') { console.log('SALTO DELLA PREPARAZIONE NON RIUSCITO'); process.exitCode = 1; }
  await ev(`T.btn('Divarica le piccole labbra')`); await clickCanvas(450, 228); await sleep(300);
  await ev(`T.btn('Lubrifica la punta del catetere')`); await sleep(400); await ev(`T.btn('Respiro profondo')`);
  await drag(330, 60, 30, async () => parseFloat((await ev(`T.depth()`)).match(/([\d.]+) cm/)[1]) >= 6.2);
  await ev(`T.btn('Gonfia il palloncino')`); await sleep(300); await drag(-160, 40, 30); await sleep(1600);
  await ev(`T.chips(VCT.data.closing.female); T.btn('Concludi e valuta')`); await sleep(500);
  console.log('Donna senza preparazione, punteggio:', await ev(`document.querySelector('.result .big').textContent`), '| righe:', await ev(`document.querySelectorAll('.tbl tr').length - 1`));
  await shot('female-skip-valutazione');

  /* ---------- Uomo: pene non sollevato -> trauma atteso ---------- */
  await prepare('male', 'M1', { type: 'foley2', len: 'male', ch: 14, mat: 'silicone' });
  await ev(`T.btn('Retrai il prepuzio')`); await ev(`T.btn('Instilla il gel in uretra')`); await sleep(5600);
  await shot('male-6-orientamento');
  await drag(420, 60, 25); console.log('Uomo (pene basso):', await ev(`T.depth()`), await ev(`JSON.stringify(VCT.app.session.proc)`)); await shot('male-7-trauma');

  /* ---------- Uomo: manovra corretta ---------- */
  await prepare('male', 'M1', { type: 'foley2', len: 'male', ch: 14, mat: 'silicone' });
  await ev(`T.btn('Retrai il prepuzio')`); await ev(`T.btn('Instilla il gel in uretra')`); await sleep(5600);
  const setAng = a => ev(`(()=>{const r=document.querySelector('#ang'); r.value=${a}; r.dispatchEvent(new Event('input')); })()`);
  await setAng(90);
  const dep = async () => parseFloat((await ev(`T.depth()`)).match(/([\d.]+) cm/)[1]);
  let lowered = false, breathed = false;
  await drag(1400, 230, 25, async () => {
    const d = await dep();
    if (d > 13 && !lowered) { lowered = true; await setAng(45); }
    if (d > 15.4 && !breathed) { breathed = true; await ev(`T.btn('Respiro profondo')`); }
    return d >= 22.6;
  });
  console.log('Uomo corretto:', await ev(`T.depth()`)); await shot('male-8-vescica');
  if (LANG === 'en') {   // immagine di anteprima 1200×630 (Open Graph) per Open Nursing 3D
    const r = await send('Page.captureScreenshot', { format: 'jpeg', quality: 88, clip: { x: 74, y: 136, width: 1256, height: 660, scale: 1200 / 1256 } });
    writeFileSync(path.join(out, 'og-catheter.jpg'), Buffer.from(r.data, 'base64'));
  }
  await ev(`T.btn('Gonfia il palloncino')`); await sleep(300);
  await drag(-200, 40, 30); await sleep(1600);
  await ev(`T.chips(VCT.data.closing.male); T.btn('Concludi e valuta')`); await sleep(500);
  console.log('Uomo, punteggio:', await ev(`document.querySelector('.result .big').textContent`), await ev(`document.querySelector('.crit')?.textContent || 'nessun errore critico'`));
  await shot('male-9-valutazione');

  if (LANG === 'en') console.log('Testi forse non tradotti:', await ev(`JSON.stringify([...VCT.i18nMissing].filter(s=>/\\b(il|la|di|del|della|non|per|con|che|sono|una?)\\b/i.test(s)))`));
  console.log(errors.length ? 'ERRORI JS:\n' + errors.join('\n') : 'Nessun errore JavaScript.');
}

run().catch(e => { console.error('FALLITO:', e.message); process.exitCode = 1; }).finally(() => { try { ws && ws.close(); } catch {} chrome.kill(); });

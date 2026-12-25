// Banco di prova: Chrome headless via DevTools Protocol. Uso: node tests/run.mjs <script.mjs>
// PAGE = file o indirizzo http; GPU=1 = scheda grafica al posto del disegno via software.
// Lo script esporta default async ({ open, ev, shot, sleep, click, drag }).
import { spawn, execSync } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), out = path.join(root, 'tests', 'out'); mkdirSync(out, { recursive: true });
const CH = execSync('find ~/.cache/ms-playwright/chromium_headless_shell-1228 -type f -name chrome-headless-shell | head -1').toString().trim();
const PORT = 9400 + Math.floor(Math.random() * 300);
const chrome = spawn(CH, ['--no-sandbox', `--remote-debugging-port=${PORT}`, ...(process.env.GPU ? ['--use-gl=angle', '--use-angle=gl', '--ignore-gpu-blocklist'] : ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']), '--allow-file-access-from-files', '--window-size=1400,1000', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws, id = 0; const pending = new Map(); const errors = [];
for (let i = 0; i < 60; i++) { try { const l = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(); const p = l.find(x => x.type === 'page'); if (p) { ws = new WebSocket(p.webSocketDebuggerUrl); break; } } catch {} await sleep(200); }
await new Promise(r => ws.onopen = r);
ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && pending.has(d.id)) { const p = pending.get(d.id); pending.delete(d.id); d.error ? p.rej(new Error(d.error.message)) : p.res(d.result); }
  if (d.method === 'Runtime.exceptionThrown') errors.push(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text);
  if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') errors.push(d.params.args.map(a => a.value || a.description).join(' ')); };
const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pending.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params })); });
await send('Runtime.enable'); await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1400, height: 1000, deviceScaleFactor: 1, mobile: false });
const api = {
  sleep, errors,
  async size(width, height) { await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 600 }); await sleep(200); },
  async open(q) { await send('Page.navigate', { url: (/^http/.test(process.env.PAGE || '') ? process.env.PAGE : pathToFileURL(process.env.PAGE || path.join(root, 'index.html')).href) + (q ? '?' + q : '') }); await sleep(2500); },
  async ev(expr) { const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || JSON.stringify(r.exceptionDetails)); return r.result.value; },
  async shot(name, full = true) { const r = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: full }); writeFileSync(path.join(out, name + '.png'), Buffer.from(r.data, 'base64')); },
  async clipShot(name, sel) { const r = await api.ev(`(()=>{const e=document.querySelector('${sel}');e.scrollIntoView({block:'center'});const b=e.getBoundingClientRect();return [b.left+scrollX,b.top+scrollY,b.width,b.height];})()`);
    const d = await send('Page.captureScreenshot', { format: 'png', clip: { x: r[0], y: r[1], width: r[2], height: r[3], scale: 1 }, captureBeyondViewport: true }); writeFileSync(path.join(out, name + '.png'), Buffer.from(d.data, 'base64')); },
  async mouse(type, x, y, button = 'left') { await send('Input.dispatchMouseEvent', { type, x, y, button, clickCount: 1, buttons: type === 'mouseReleased' ? 0 : 1 }); },
  async canvasXY(cx, cy) { return api.ev(`(()=>{const c=document.querySelector('canvas.over');c.scrollIntoView({block:'center'});const r=c.getBoundingClientRect();return [r.left+${cx}*r.width/900, r.top+${cy}*r.height/600];})()`); },
  async click(cx, cy) { const [x, y] = await api.canvasXY(cx, cy); await api.mouse('mouseMoved', x, y); await api.mouse('mousePressed', x, y); await api.mouse('mouseReleased', x, y); await sleep(150); },
};
try { const mod = await import(pathToFileURL(path.resolve(process.argv[2])).href); await mod.default(api); }
catch (e) { console.log('ERRORE:', e.message); }
console.log(errors.length ? 'Errori JS:\n' + errors.join('\n') : 'nessun errore JS');
chrome.kill(); process.exit(0);

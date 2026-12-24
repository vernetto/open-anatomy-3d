// Tavole di controllo delle etichette, senza browser: node apps/histology/tests/pins.mjs <cartella di uscita> [chiavi…]
import { execFile } from 'node:child_process'; import { readFileSync, mkdirSync, rmSync } from 'node:fs'; import path from 'node:path'; import vm from 'node:vm'; import { fileURLToPath } from 'node:url';
const app = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), out = path.resolve(process.argv[2]), tmp = path.join(out, 'tmp'); mkdirSync(tmp, { recursive: true });
const rd = f => readFileSync(path.join(app, f), 'utf8').replace(/'use strict';/, '');
const { PINS, SLIDES } = vm.runInNewContext('const t=p=>p[0];' + rd('data.js') + ';' + rd('slides.js') + ';({PINS,SLIDES})');
const keys = process.argv.slice(3).length ? process.argv.slice(3) : SLIDES.map(s => s.k), W = 470, H = 400;
const ff = a => new Promise((r, j) => execFile('ffmpeg', ['-v', 'error', '-y', ...a], (e, _, se) => e ? j(new Error(se)) : r()));
const one = (k, i) => { const f = [`scale=${W}:${H - 20}`]; (PINS[k] || []).forEach(([l, x, y]) => { const px = Math.round(x * W), py = Math.round(y * (H - 20));
    f.push(`drawbox=${px - 8}:${py - 8}:16:16:yellow:2`, `drawtext=text='${l}':x=${Math.min(px + 10, W - 60)}:y=${Math.max(0, py - 20)}:fontsize=14:fontcolor=yellow:box=1:boxcolor=black@0.7`); });
  f.push(`pad=${W + 4}:${H}:0:0:black`, `drawtext=text='${k}':x=4:y=${H - 17}:fontsize=14:fontcolor=white`); return ff(['-i', path.join(app, 'img', k + '.jpg'), '-vf', f.join(','), '-frames:v', '1', path.join(tmp, String(i).padStart(3, '0') + '.png')]); };
for (let i = 0; i < keys.length; i += 6) await Promise.all(keys.slice(i, i + 6).map((k, j) => one(k, i + j)));
await ff(['-i', path.join(tmp, '%03d.png'), '-vf', 'tile=4x4', path.join(out, 'pins-%d.png')]); rmSync(tmp, { recursive: true }); console.log('tavole:', Math.ceil(keys.length / 16));

/* Runs the browser tests of the modules (every tests/run.mjs under apps/) on the site built in dist/.
   python3 build.py && npm test                 all of them
   npm test -- falls wounds                     only these modules
   SHARD=2/8 npm test                           one part of eight (CI)
   JOBS=2 tests at the same time, LIMIT=600 seconds for each test. SOFTWARE_GL=1: no graphics card. */
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { createReadStream, existsSync, globSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '../..'), dist = join(root, 'dist'), only = process.argv.slice(2);
if (!existsSync(join(dist, 'index.html'))) { console.error('dist/ is missing: run python3 build.py first'); process.exit(2); }

/* not a test by itself: a harness that wants a script as argument */
const skip = new Set(['procedures']);
/* real-time 3D animations: they check what has happened after a set time, and without a graphics card they run too slowly.
   Left out with SOFTWARE_GL=1 (CI) and listed in the output; to be run on a computer with a GPU */
const gpu = new Set(['bones', 'circulation', 'flatfoot', 'joints', 'muscles', 'peripheral-nerves', 'pulses']);
const name = f => f.replaceAll('\\', '/').replace(/^apps\//, '').replace(/\/tests\/run\.mjs$/, '');
let tests = globSync('apps/**/tests/run.mjs', { cwd: root, exclude: f => f === 'node_modules' }).filter(f => !skip.has(name(f))).sort();
if (only.length) tests = tests.filter(f => only.includes(name(f)));
else if (process.env.SOFTWARE_GL) { console.log('Not run here, they need a graphics card: ' + tests.map(name).filter(n => gpu.has(n)).join(', ')); tests = tests.filter(f => !gpu.has(name(f))); }
const [part, parts] = (process.env.SHARD || '1/1').split('/').map(Number);
tests = tests.filter((_, i) => i % parts === part - 1);
if (!tests.length) { console.error('no tests to run'); process.exit(2); }

const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.wasm': 'application/wasm' };
const server = createServer((q, r) => {
  let f = join(dist, normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname)));
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!f.startsWith(dist) || !existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': types[extname(f)] || 'application/octet-stream' }); createReadStream(f).pipe(r);
});
await new Promise(ok => server.listen(0, '127.0.0.1', ok));

const env = { ...process.env, BASE: `http://localhost:${server.address().port}`, PW: join(root, 'node_modules/') };
if (process.env.SOFTWARE_GL) env.NODE_OPTIONS = `--require ${join(root, 'tools/ci/software-gl.cjs')}`;
const limit = +(process.env.LIMIT || 600) * 1000, failed = [];
const one = f => new Promise(done => {
  const t0 = Date.now(), p = spawn(process.execPath, [f], { cwd: root, env }); let out = '', late = false;
  const clock = setTimeout(() => { late = true; p.kill(); }, limit);
  for (const s of [p.stdout, p.stderr]) s.on('data', d => { out += d; });
  p.on('close', code => { clearTimeout(clock); if (code !== 0) failed.push(name(f)); console.log(`${code === 0 ? 'PASS' : late ? 'TIMEOUT' : 'FAIL'} ${name(f)} ${Math.round((Date.now() - t0) / 1000)}s\n${out.trimEnd().replace(/^/gm, '    ')}`); done(); });
});
const queue = [...tests];
await Promise.all(Array.from({ length: +(process.env.JOBS || 2) }, async () => { while (queue.length) await one(queue.shift()); }));
server.close(); server.closeAllConnections();
console.log(`\n${tests.length - failed.length} of ${tests.length} modules passed${failed.length ? '; failed: ' + failed.join(', ') : ''}`);
process.exit(failed.length ? 1 : 0);

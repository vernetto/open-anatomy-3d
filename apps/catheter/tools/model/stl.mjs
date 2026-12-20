// Lettura di STL binari e saldatura dei vertici.
import fs from 'node:fs';
export function readStl(file) {
  const b = fs.readFileSync(file), n = b.readUInt32LE(80);
  const map = new Map(), pos = [], idx = new Uint32Array(n * 3);
  for (let t = 0; t < n; t++) for (let k = 0; k < 3; k++) {
    const o = 84 + t * 50 + 12 + k * 12;
    const x = b.readFloatLE(o), y = b.readFloatLE(o + 4), z = b.readFloatLE(o + 8);
    const key = Math.round(x * 100) + ',' + Math.round(y * 100) + ',' + Math.round(z * 100);
    let i = map.get(key); if (i === undefined) { i = pos.length / 3; map.set(key, i); pos.push(x, y, z); }
    idx[t * 3 + k] = i;
  }
  return { pos: new Float32Array(pos), idx };
}
export function bbox(pos) {
  const mn = [Infinity, Infinity, Infinity], mx = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < pos.length; i += 3) for (let k = 0; k < 3; k++) { mn[k] = Math.min(mn[k], pos[i + k]); mx[k] = Math.max(mx[k], pos[i + k]); }
  return { mn, mx };
}

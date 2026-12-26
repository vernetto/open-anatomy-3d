/* node apps/elbow/tests/run.mjs (dist/ servita su BASE; PART=1 e PART=2 insieme, LG=it|en, SHOT=cartella) */
import { joint } from '../../guide/tests/joint.mjs';
await joint('elbow', async ({ ck, ev }) => {
  /* anatomia: flettendo la mano sale davanti, in pronazione il radio passa dentro l'ulna; i legamenti restano lunghi quasi uguali */
  const r = await ev(() => { const V3 = JOINT.V, hand = V3(-.25, .74, .03), sty = V3(-.263, .825, .002), out = {}; const at = (f, r) => { J.set({ ...J.o.par, f, r }, true); J.settle(); return [hand.clone().applyMatrix4(J.FR), sty.clone().applyMatrix4(J.FR), J.len_uclA, J.len_rcl]; }; const a = at(0, 80), b = at(90, 80), c = at(140, 80), d = at(0, -75); return { dy: b[0].y - a[0].y, dz: b[0].z - a[0].z, up: c[0].y - b[0].y, cross: d[1].x - a[1].x, u: [a[2], b[2], c[2]].map(x => x * 1000), l: [a[3], b[3], c[3]].map(x => x * 1000) }; });
  ck(r.dy > .2 && r.dz > .2 && r.up > .1, 'flessione ' + JSON.stringify(r)); ck(r.cross > .03, 'pronazione'); ck(Math.max(...r.u) - Math.min(...r.u) < 6 && Math.max(...r.l) - Math.min(...r.l) < 4, 'legamenti ' + JSON.stringify(r));
});

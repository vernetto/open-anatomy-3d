/* Comprime la pelle con meshopt.  Uso: node pack.mjs skin-raw.glb ../skin.glb   (dopo `npm ci` in apps/procedures/tools/model) */
import { createRequire } from 'node:module'; import { pathToFileURL } from 'node:url';
const tools = process.env.TOOLS || new URL('../../procedures/tools/model/', import.meta.url).pathname, rq = createRequire(tools + 'x.js'), imp = n => import(pathToFileURL(rq.resolve(n)));
const { NodeIO } = await imp('@gltf-transform/core'), { ALL_EXTENSIONS } = await imp('@gltf-transform/extensions'), { meshopt, weld } = await imp('@gltf-transform/functions'), mo = await imp('meshoptimizer');
await mo.MeshoptEncoder.ready; await mo.MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': mo.MeshoptDecoder, 'meshopt.encoder': mo.MeshoptEncoder }), d = await io.read(process.argv[2]);
await d.transform(weld(), meshopt({ encoder: mo.MeshoptEncoder, level: 'high', quantizePosition: 14 })); await io.write(process.argv[3], d);

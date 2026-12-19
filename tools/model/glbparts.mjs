// Legge un GLB del Corpo umano 3D (Z-Anatomy): una mesh per struttura, figlia di un nodo che porta l'id (s1, m648, c1081...).
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder } from 'meshoptimizer';
export async function readParts(file, want) {
  await MeshoptDecoder.ready;
  const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
  const doc = await io.read(file), out = new Map();
  for (const node of doc.getRoot().listNodes()) {
    const mesh = node.getMesh(); if (!mesh) continue;
    const par = node.getParentNode(), id = node.getName() || (par && par.getName());
    if (want && !want.has(id)) continue;
    const W = node.getWorldMatrix(), o = out.get(id) || { pos: [], idx: [] };
    for (const prim of mesh.listPrimitives()) {
      const P = prim.getAttribute('POSITION'), I = prim.getIndices(), base = o.pos.length / 3, v = [0, 0, 0];
      for (let i = 0; i < P.getCount(); i++) {
        P.getElement(i, v);
        o.pos.push(W[0] * v[0] + W[4] * v[1] + W[8] * v[2] + W[12], W[1] * v[0] + W[5] * v[1] + W[9] * v[2] + W[13], W[2] * v[0] + W[6] * v[1] + W[10] * v[2] + W[14]);
      }
      if (I) for (let i = 0; i < I.getCount(); i++) o.idx.push(base + I.getScalar(i));
      else for (let i = 0; i < P.getCount(); i++) o.idx.push(base + i);
    }
    out.set(id, o);
  }
  return out;
}

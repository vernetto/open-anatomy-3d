/* Vista 3D: motore e modello della testa di «Accessi e procedure» (Z-Anatomy, CC BY-SA 4.0). La sonda usa gli stessi punti del disegno. */
window.VAP = window.VAP || {};
VAP.lang = NG.lang; VAP.L = NG.L; VAP.t = NG.t; VAP.ui = VAP.ui || {};
NG.view3d = function (box) {
  if (!window.THREE || !VAP.engine || !VAP.models) return null;
  let st; try { st = VAP.sim.Stage('head', { cut: false }); } catch (e) { return null; }
  box.replaceChildren(st.wrap); const eng = st.eng, V = p => new THREE.Vector3(...p); let mesh = null, cam = null;
  eng.setOpacity('skin', .1); eng.setOpacity('muscle', .3); eng.setView({ dir: [-1, .06, .22], target: [0, 1510, 30], dist: 620 });
  return { draw(s, col, w) {
    if (mesh) { eng.marks.remove(mesh); mesh.traverse(m => m.geometry && m.geometry.dispose()); }
    const pts = []; for (let x = Math.max(-150, s.s - 520); x < s.s; x += 5) pts.push(V(NG.route.pt(s.branch, x).p)); const tip = NG.route.pt(s.branch, s.s).p; pts.push(V(tip));
    mesh = new THREE.Group(); const mat = (c, o) => new THREE.MeshLambertMaterial({ color: c, transparent: true, opacity: o, depthTest: false });
    const tb = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), pts.length * 2, w * .55, 10, false), mat(col, .92)); tb.renderOrder = 20; const b = new THREE.Mesh(new THREE.SphereGeometry(w * .85, 14, 10), mat(s.branch === 'main' ? '#1d6fb8' : '#d32f2f', 1)); b.renderOrder = 21; b.position.set(...tip); mesh.add(tb, b); eng.marks.add(mesh);
    const y = NG.clamp(tip[1] + 10, 1240, 1520); if (cam === null || Math.abs(cam - y) > 22) { cam = y; eng.setView({ target: [0, y, 25] }); } st.draw(); } };
};

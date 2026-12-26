/* Visore delle macchine: un solo renderer, riusato quando la scheda si ridisegna. Trascina = gira, rotella = avvicina, doppio clic = vista iniziale.
   VIEW3.mount(riquadro, id, { open, part, onPart, still }) disegna la macchina e i numeri dei pezzi (bottoni HTML sopra la tela). */
'use strict';
const VIEW3 = (() => {
  const T = window.THREE, HOME = { ct: [.62, .26, .9], mr: [.62, .26, .76], pet: [.72, .28, .8], spect: [.6, .3, .84], syn: [.35, .3], act: [.45, .42, .92], cen: [.45, .6, 1.12], iso: [.42, .2, 1.08], cell: [.42, .2, 1.12], hood: [.42, .18, 1.26], hplc: [.45, .16, 1.02], frz: [.5, .16, 1.12], probe: [.4, .38, .92], bike: [.75, .2, .95], us: [.55, .22, 1.3], mam: [.7, .16, 1.16], moc: [.75, .32], rx: [.6, .24, .86], flu: [.6, .24, .86], ang: [.6, .26, .84] };
  let ren = null, scene, cam, cv, cur = null, bad = null, floor;
  const ok = () => { if (bad != null) return !bad; try { const c = document.createElement('canvas'); bad = !(T && (c.getContext('webgl2') || c.getContext('webgl'))); } catch (e) { bad = true; } return !bad; };
  function init() {
    cv = document.createElement('canvas'); cv.style.cssText = 'width:100%;height:100%;display:block;touch-action:none;cursor:grab;border-radius:12px';
    ren = new T.WebGLRenderer({ canvas: cv, antialias: true, preserveDrawingBuffer: true }); ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFSoftShadowMap; ren.toneMapping = T.ACESFilmicToneMapping; ren.toneMappingExposure = 1.02;
    scene = new T.Scene(); scene.background = new T.Color('#1c2a33'); scene.fog = new T.Fog('#1c2a33', 9, 20); cam = new T.PerspectiveCamera(32, 1.6, .05, 60);
    /* luci da studio per i riflessi */
    const env = new T.Scene(); env.background = new T.Color('#5d6b75'); for (const [x, y, z, w, h, v] of [[0, 5, 0, 7, 7, 5], [-6, 2, 3, 4, 5, 2.4], [6, 2, 2, 3, 5, 1.7]]) { const q = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(v, v, v), side: T.DoubleSide })); q.position.set(x, y, z); q.lookAt(0, 0, 0); env.add(q); }
    const pm = new T.PMREMGenerator(ren); scene.environment = pm.fromScene(env, .04).texture; pm.dispose();
    scene.add(new T.HemisphereLight('#dfeaf0', '#40505a', .55)); const d = new T.DirectionalLight('#fff4e4', 1.5); d.position.set(3.2, 5.5, 4); d.castShadow = true; d.shadow.mapSize.set(1024, 1024); Object.assign(d.shadow.camera, { left: -3.5, right: 3.5, top: 3.5, bottom: -3.5, near: .5, far: 16 }); d.shadow.bias = -.0006; d.shadow.normalBias = .02; scene.add(d); d.target.position.set(0, .6, 0); scene.add(d.target);
    floor = new T.Mesh(new T.CircleGeometry(12, 64), new T.MeshStandardMaterial({ color: '#34424c', roughness: .9 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
    let g = null; cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); g = [e.clientX, e.clientY]; cv.style.cursor = 'grabbing'; }; cv.onpointerup = () => { g = null; cv.style.cursor = 'grab'; };
    cv.onpointermove = e => { if (!g || !cur) return; cur.az -= (e.clientX - g[0]) * .008; cur.el = Math.max(-.05, Math.min(1.35, cur.el + (e.clientY - g[1]) * .006)); g = [e.clientX, e.clientY]; };
    cv.addEventListener('wheel', e => { if (!cur) return; e.preventDefault(); zoom(e.deltaY > 0 ? 1.1 : .9); }, { passive: false }); cv.ondblclick = home;
  }
  const zoom = f => { if (cur) cur.d = Math.max(cur.R * 1.1, Math.min(cur.R * 7, cur.d * f)); }, home = () => { if (cur) { const h = HOME[cur.id] || [.6, .25]; cur.az = h[0]; cur.el = h[1]; cur.d = cur.R * 3.55 * (h[2] || 1); } };
  function build(id) {
    if (cur && cur.k) { scene.remove(cur.k.g); cur.k.g.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material && o.material.map) { o.material.map.dispose(); o.material.dispose(); } }); }
    const covers = [], inner = [], k = { g: new T.Group(), at: [], tick: () => {}, cov: m => { covers.push(m); return m; }, inn: m => { inner.push(m); return m; } };
    MODEL[id](k); scene.add(k.g); const tr = new Map(); covers.forEach(c => c.traverse(o => { if (!o.isMesh) return; const a = o.material; if (!tr.has(a)) { const b = a.clone(); b.transparent = true; b.opacity = .17; b.depthWrite = false; tr.set(a, b); } o.userData.m = [a, tr.get(a)]; }));
    const B = new T.Box3().setFromObject(k.g), c = B.getCenter(new T.Vector3()), s = B.getSize(new T.Vector3());
    cur = { id, k, covers, inner, c, R: Math.max(.5 * Math.hypot(s.x, s.y, s.z), .3) * .86, t0: performance.now() }; home();
    floor.position.y = Math.min(0, B.min.y) - .002;
  }
  const setOpen = v => { cur.open = v; cur.covers.forEach(c => c.traverse(o => { if (o.isMesh) { o.material = o.userData.m[v ? 1 : 0]; o.castShadow = !v; } })); cur.inner.forEach(o => o.visible = v); };
  function anchor(i) { const k = cur.k, p = new T.Vector3(...k.at[i]); if (k.dyn && k.dyn.includes(i)) { if (k.rot) { const C = new T.Vector3(...k.rot); if (!k.loc) p.sub(C); p.applyAxisAngle(new T.Vector3(0, 0, 1), k.ang || 0).add(C); } if (k.off) p.add(new T.Vector3(...k.off)); } return p; }
  const draw = (w, h) => { const { az, el, d, c } = cur; cam.aspect = w / h; cam.updateProjectionMatrix(); cam.position.set(c.x + d * Math.sin(az) * Math.cos(el), c.y + d * Math.sin(el), c.z + d * Math.cos(az) * Math.cos(el)); cam.lookAt(c); ren.render(scene, cam); };
  function mount(el, id, o = {}) {
    if (!ok()) return false; if (!ren) init(); if (!cur || cur.id !== id) build(id); setOpen(!!o.open); el.prepend(cv);
    const pins = [...el.querySelectorAll('[data-pin]')]; let W = 0, H = 0; const stop = performance.now();
    const step = now => { if (!el.isConnected || cur.id !== id || cv.parentNode !== el) return; const w = el.clientWidth, h = el.clientHeight; if (w && h && (w !== W || h !== H)) { W = w; H = h; ren.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); ren.setSize(w, h, false); }
      if (W && H) { cur.k.tick(o.still != null ? o.still : (now - cur.t0) / 1000); draw(W, H);
        pins.forEach(b => { const v = anchor(+b.dataset.pin).project(cam), out = v.z > 1 || Math.abs(v.x) > .98 || Math.abs(v.y) > .97; b.style.display = out ? 'none' : ''; b.style.transform = `translate(${(v.x * .5 + .5) * W}px,${(-v.y * .5 + .5) * H}px) translate(-50%,-50%)`; }); }
      requestAnimationFrame(step); };
    step(stop); return true;
  }
  return { ok, mount, zoom, home, get cur() { return cur; }, turn(a, e) { if (cur) { cur.az = a; cur.el = e; } }, shot(id, w, h, open = false, t = .8) { if (!ok()) return null; if (!ren) init(); build(id); setOpen(open); ren.setPixelRatio(1); ren.setSize(w, h, false); cur.k.tick(t); draw(w, h); return cv; } };
})();

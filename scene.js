// 3D sahne: logo madalyonu, ağ küresi, yörüngeler ve yıldız alanı.
(() => {
  const T = window.THREE, canvas = document.getElementById('scene');
  let renderer;
  try { renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true }); }
  catch { canvas.remove(); return; } // WebGL yoksa site 3D olmadan çalışır
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

  const scene = new T.Scene(), camera = new T.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.z = 11;
  const rig = new T.Group(), coin = new T.Group(), globe = new T.Group();
  scene.add(rig); rig.add(globe, coin);

  // Madalyon
  const metal = new T.MeshStandardMaterial({ color: 0x7b3bb5, metalness: 0.75, roughness: 0.28 });
  const edge = new T.Mesh(new T.CylinderGeometry(1.55, 1.55, 0.28, 96, 1, true), metal);
  edge.rotation.x = Math.PI / 2; coin.add(edge);
  const tex = new T.TextureLoader().load(window.LOGO_DATA, () => draw());
  tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 8;
  const face = new T.MeshBasicMaterial({ map: tex });
  [1, -1].forEach((side) => {
    const f = new T.Mesh(new T.CircleGeometry(1.55, 96), face);
    f.position.z = 0.141 * side; if (side < 0) f.rotation.y = Math.PI;
    const rim = new T.Mesh(new T.TorusGeometry(1.56, 0.055, 16, 128), metal);
    rim.position.z = 0.14 * side;
    coin.add(f, rim);
  });

  // Ağ küresi
  const ico = new T.IcosahedronGeometry(2.9, 3), p = ico.attributes.position, seg = [];
  for (let i = 0; i < p.count; i += 3)
    for (const [a, b] of [[0, 1], [1, 2], [2, 0]])
      for (const k of [i + a, i + b]) seg.push(p.getX(k), p.getY(k), p.getZ(k));
  const net = new T.BufferGeometry();
  net.setAttribute('position', new T.Float32BufferAttribute(seg, 3));
  globe.add(new T.LineSegments(net, new T.LineBasicMaterial({ color: 0x8a45d6, transparent: true, opacity: 0.2 })));
  globe.add(new T.Points(net, new T.PointsMaterial({ color: 0xc59bff, size: 0.035 })));

  // Yörüngeler ve üzerlerinde dolaşan "paketler"
  const orbits = [[3.35, 1.25, 0.2, 0.55], [3.75, 1.75, -0.5, -0.38], [4.15, 1.45, 0.9, 0.27]].map(([r, x, y, speed]) => {
    const g = new T.Group(); g.rotation.set(x, y, 0);
    g.add(new T.Mesh(new T.TorusGeometry(r, 0.007, 8, 180), new T.MeshBasicMaterial({ color: 0x9d5ce0, transparent: true, opacity: 0.5 })));
    const dot = new T.Mesh(new T.SphereGeometry(0.075, 16, 16), new T.MeshBasicMaterial({ color: 0xf1eaff }));
    g.add(dot); rig.add(g);
    return { dot, r, speed };
  });

  // Yıldız alanı
  const stars = [];
  for (let i = 0; i < 900; i++) stars.push((Math.random() - 0.5) * 40, (Math.random() - 0.5) * 30, -Math.random() * 20 - 2);
  const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.Float32BufferAttribute(stars, 3));
  const field = new T.Points(sg, new T.PointsMaterial({ color: 0x9f86c9, size: 0.04, transparent: true, opacity: 0.7 }));
  scene.add(field);

  scene.add(new T.AmbientLight(0xffffff, 0.7));
  const key = new T.DirectionalLight(0xffffff, 2.5); key.position.set(3, 4, 6); scene.add(key);
  const glow = new T.PointLight(0xc59bff, 40); glow.position.set(-4, -1, 3); scene.add(glow);

  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let mx = 0, my = 0, drag = 0, spin = 0, lastX = null, time = 0, prev = 0;
  let home = { x: 0, y: 0, s: 1 }, narrow = false;

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    narrow = w <= 760;
    const half = Math.tan((20 * Math.PI) / 180) * 11, wide = half * camera.aspect;
    home = narrow
      ? { x: 0, y: half * 0.42, s: Math.min(0.62, wide / 3.9) }
      : { x: wide * 0.45, y: 0, s: Math.min(1, wide / 7.6) };
    draw();
  }

  function draw() {
    const scroll = Math.min(scrollY / innerHeight, 1);
    rig.position.set(home.x, home.y + scroll * (narrow ? 0.6 : 0), 0);
    rig.scale.setScalar(home.s * (1 + scroll * 0.25));
    canvas.style.opacity = 1 - scroll * (narrow ? 0.84 : 0.72);
    coin.rotation.y = Math.sin(time * 0.6) * 0.45 + spin + mx * 0.35;
    coin.rotation.x = my * 0.25;
    coin.position.y = Math.sin(time * 1.1) * 0.08;
    globe.rotation.y = time * 0.09 + spin * 0.5 + scrollY * 0.0006;
    globe.rotation.x = my * 0.12;
    orbits.forEach((o, i) => {
      const a = time * o.speed + i * 2.1;
      o.dot.position.set(Math.cos(a) * o.r, Math.sin(a) * o.r, 0);
    });
    field.rotation.z = time * 0.006;
    field.position.y = scrollY * 0.0004;
    renderer.render(scene, camera);
  }

  function loop(now) {
    const dt = Math.min((now - prev) / 1000, 0.05); prev = now; time += dt;
    if (lastX === null) spin += (drag - spin) * 0.08;
    draw();
  }
  const animate = () => renderer.setAnimationLoop(still.matches ? null : loop);

  addEventListener('pointermove', (e) => {
    if (lastX !== null) { spin += (e.clientX - lastX) * 0.012; lastX = e.clientX; }
    if (still.matches) { if (lastX !== null) draw(); return; }
    mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5;
  });
  document.querySelector('.hero').addEventListener('pointerdown', (e) => { if (!e.target.closest('a')) lastX = e.clientX; });
  // Bırakınca madalyon en yakın yüzüne döner
  const release = () => { if (lastX !== null) { lastX = null; drag = Math.round(spin / Math.PI) * Math.PI; if (still.matches) { spin = drag; draw(); } } };
  addEventListener('pointerup', release); addEventListener('pointercancel', release);
  addEventListener('scroll', () => { if (still.matches) draw(); }, { passive: true });
  addEventListener('resize', resize);
  still.addEventListener('change', animate);
  resize(); animate();
})();

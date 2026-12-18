/* Procedural CAD-style models drawn with three.js primitives.
   Each builder returns { group, update(t) } so it can be animated. */
window.buildModel = function (THREE, name) {
  const M = {
    metal: new THREE.MeshStandardMaterial({ color: 0xc2c7cf, metalness: 0.05, roughness: 0.85 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x6b717b, metalness: 0, roughness: 0.9 }),
    accent: new THREE.MeshStandardMaterial({ color: 0x3f6fdc, metalness: 0, roughness: 0.8 }),
    white: new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0, roughness: 0.9 }),
    rubber: new THREE.MeshStandardMaterial({ color: 0x3d4146, metalness: 0, roughness: 0.95 }),
    panel: new THREE.MeshStandardMaterial({ color: 0x7d9de3, metalness: 0, roughness: 0.7 }),
    pcb: new THREE.MeshStandardMaterial({ color: 0x9fd1b4, metalness: 0, roughness: 0.8 }),
    red: new THREE.MeshStandardMaterial({ color: 0xd93a2b, metalness: 0, roughness: 0.8 }),
    glass: new THREE.MeshStandardMaterial({ color: 0xcfe0ff, metalness: 0, roughness: 0.2, transparent: true, opacity: 0.4 })
  };
  const edgeMat = new THREE.LineBasicMaterial({ color: 0x2d2f33, transparent: true, opacity: 0.9 });
  const G = () => new THREE.Group();
  const add = (parent, geo, mat, x = 0, y = 0, z = 0, edges = true) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = true; m.receiveShadow = true;
    if (edges) m.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 30), edgeMat));
    parent.add(m);
    return m;
  };
  const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
  const cyl = (r, h, s = 24) => new THREE.CylinderGeometry(r, r, h, s);
  const wheel = (parent, r, w, x, y, z) => {
    const g = G(); g.position.set(x, y, z); parent.add(g);
    add(g, cyl(r, w, 28), M.rubber).rotation.z = Math.PI / 2;
    add(g, cyl(r * 0.55, w * 1.05, 20), M.metal).rotation.z = Math.PI / 2;
    return g;
  };
  const root = G();
  let update = () => {};

  if (name === "quadruped") {
    const body = G(); root.add(body);
    add(body, box(1.6, 0.28, 0.9), M.white, 0, 0, 0);
    add(body, box(1.2, 0.12, 0.6), M.dark, 0, 0.2, 0);
    add(body, box(0.18, 0.12, 0.4), M.red, 0.82, 0.04, 0);
    const legs = [];
    [[0.65, 0.5, 0], [0.65, -0.5, Math.PI], [-0.65, 0.5, Math.PI], [-0.65, -0.5, 0]].forEach(([x, z, ph]) => {
      const side = Math.sign(z);
      const hip = G(); hip.position.set(x, -0.05, z); body.add(hip);
      add(hip, cyl(0.12, 0.2), M.accent).rotation.x = Math.PI / 2;
      const coxa = G(); coxa.position.set(0, 0, side * 0.16); hip.add(coxa);
      add(coxa, box(0.16, 0.14, 0.22), M.dark, 0, 0, side * 0.05);
      const femur = G(); femur.position.set(0, 0, side * 0.16); coxa.add(femur);
      add(femur, box(0.1, 0.62, 0.1), M.metal, 0, -0.31, 0);
      add(femur, cyl(0.08, 0.14), M.accent, 0, -0.62, 0).rotation.x = Math.PI / 2;
      const tibia = G(); tibia.position.set(0, -0.62, 0); femur.add(tibia);
      add(tibia, box(0.08, 0.66, 0.08), M.white, 0, -0.33, 0);
      add(tibia, new THREE.SphereGeometry(0.07, 16, 12), M.rubber, 0, -0.68, 0);
      legs.push({ hip, femur, tibia, ph, side });
    });
    root.position.y = 0.75;
    update = (t) => {
      const w = t * 4;
      body.position.y = Math.abs(Math.sin(w)) * 0.03;
      legs.forEach(l => {
        const s = Math.sin(w + l.ph), lift = Math.max(0, Math.cos(w + l.ph));
        l.hip.rotation.z = 0.28 * s;
        l.femur.rotation.z = 0.5 * s * 0.4;
        l.femur.rotation.x = -l.side * 0.25;
        l.tibia.rotation.z = -0.55 - lift * 0.5;
        l.femur.rotation.z += 0.35;
      });
    };
  }

  if (name === "trinano") {
    const panel = G(); panel.rotation.x = -0.25; root.add(panel);
    add(panel, box(3.4, 0.06, 2), M.panel, 0, 0, 0);
    for (let i = -1.5; i <= 1.5; i += 0.425) add(panel, box(0.012, 0.07, 1.98), M.metal, i, 0.005, 0, false);
    for (let j = -0.75; j <= 0.75; j += 0.5) add(panel, box(3.38, 0.07, 0.012), M.metal, 0, 0.005, j, false);
    add(panel, box(3.5, 0.1, 0.06), M.metal, 0, 0, 1.03);
    add(panel, box(3.5, 0.1, 0.06), M.metal, 0, 0, -1.03);
    const bot = G(); bot.position.y = 0.32; panel.add(bot);
    const ex = (w, h, d, x, y, z) => add(bot, box(w, h, d), M.metal, x, y, z);
    ex(0.08, 0.08, 2.2, -0.45, 0.2, 0); ex(0.08, 0.08, 2.2, 0.45, 0.2, 0);
    ex(0.98, 0.08, 0.08, 0, 0.2, 1.06); ex(0.98, 0.08, 0.08, 0, 0.2, -1.06);
    [[-0.45, 1.06], [0.45, 1.06], [-0.45, -1.06], [0.45, -1.06]].forEach(([x, z]) => ex(0.08, 0.36, 0.08, x, 0.02, z));
    add(bot, box(0.5, 0.22, 0.4), M.dark, 0, 0.36, 0);
    add(bot, box(0.3, 0.05, 0.3), M.red, 0, 0.5, 0);
    const brush = add(bot, cyl(0.1, 2.0), M.accent, -0.3, -0.18, 0); brush.rotation.x = Math.PI / 2;
    add(bot, box(0.1, 0.08, 2.0), M.white, 0.3, -0.1, 0);
    for (let k = -0.8; k <= 0.8; k += 0.4) add(bot, cyl(0.025, 0.1, 10), M.dark, 0.3, -0.18, k);
    [1.15, -1.15].forEach(z => [-0.45, 0.45].forEach(x => wheel(bot, 0.11, 0.08, x, -0.2, z).rotation.y = Math.PI / 2));
    update = (t) => { bot.position.x = Math.sin(t * 0.6) * 1.1; brush.rotation.y = t * 8; };
  }

  if (name === "grasscutter") {
    const deck = G(); deck.position.y = 0.35; root.add(deck);
    add(deck, cyl(0.85, 0.3, 40), M.accent, 0, 0.1, 0);
    add(deck, cyl(0.8, 0.02, 40), M.dark, 0, -0.06, 0, false);
    add(deck, cyl(0.28, 0.45, 24), M.dark, 0, 0.45, 0);
    add(deck, cyl(0.3, 0.06, 24), M.red, 0, 0.7, 0);
    const blade = G(); blade.position.y = -0.08; deck.add(blade);
    add(blade, box(1.4, 0.02, 0.12), M.metal);
    add(deck, box(1.9, 0.06, 0.08), M.metal, -0.1, -0.02, 0.62);
    add(deck, box(1.9, 0.06, 0.08), M.metal, -0.1, -0.02, -0.62);
    [[0.75, 0.68], [0.75, -0.68], [-0.75, 0.68], [-0.75, -0.68]].forEach(([x, z]) => wheel(deck, 0.2, 0.1, x, -0.15, z).rotation.y = Math.PI / 2);
    const handle = G(); handle.position.set(-0.9, 0.05, 0); handle.rotation.z = 0.75; deck.add(handle);
    [0.4, -0.4].forEach(z => add(handle, cyl(0.035, 1.8, 12), M.metal, 0, 0.9, z));
    add(handle, cyl(0.04, 0.95, 12), M.rubber, 0, 1.8, 0).rotation.x = Math.PI / 2;
    add(handle, cyl(0.03, 0.8, 12), M.metal, 0, 0.9, 0).rotation.x = Math.PI / 2;
    update = (t) => { blade.rotation.y = t * 14; };
  }

  if (name === "uav") {
    const f = G(); f.position.y = 0.9; root.add(f);
    add(f, box(0.6, 0.18, 0.6), M.dark);
    add(f, box(0.5, 0.08, 0.5), M.accent, 0, 0.13, 0);
    add(f, new THREE.SphereGeometry(0.09, 16, 12), M.glass, 0.32, -0.05, 0);
    const props = [];
    [45, 135, 225, 315].forEach((a, i) => {
      const r = a * Math.PI / 180, arm = G(); arm.rotation.y = r; f.add(arm);
      add(arm, box(1.1, 0.06, 0.08), M.white, 0.6, 0, 0);
      add(arm, cyl(0.09, 0.16), M.metal, 1.15, 0.08, 0);
      const p = G(); p.position.set(1.15, 0.18, 0); arm.add(p);
      add(p, box(0.9, 0.01, 0.07), i % 2 ? M.accent : M.white, 0, 0, 0, false);
      props.push(p);
      add(arm, cyl(0.02, 0.35, 8), M.dark, 1.0, -0.2, 0);
    });
    add(f, box(0.06, 0.25, 0.06), M.metal, 0, -0.2, 0);
    const pay = G(); pay.position.y = -0.48; f.add(pay);
    add(pay, box(0.36, 0.3, 0.36), M.white);
    add(pay, box(0.38, 0.04, 0.38), M.red, 0, 0.1, 0);
    update = (t) => { props.forEach((p, i) => p.rotation.y = t * 30 * (i % 2 ? 1 : -1)); f.position.y = 0.9 + Math.sin(t * 1.5) * 0.08; };
  }

  if (name === "rover") {
    const c = G(); c.position.y = 0.35; root.add(c);
    add(c, box(1.6, 0.08, 1.0), M.dark);
    add(c, box(1.5, 0.05, 0.9), M.white, 0, 0.42, 0);
    [[0.65, 0.38], [0.65, -0.38], [-0.65, 0.38], [-0.65, -0.38]].forEach(([x, z]) => add(c, cyl(0.03, 0.38, 10), M.metal, x, 0.22, z));
    add(c, box(0.5, 0.18, 0.6), M.accent, -0.3, 0.14, 0);
    add(c, box(0.4, 0.03, 0.5), M.pcb, 0.25, 0.47, 0);
    const sensor = G(); sensor.position.set(0.82, 0.12, 0); c.add(sensor);
    add(sensor, box(0.04, 0.16, 0.42), M.pcb);
    [0.11, -0.11].forEach(z => add(sensor, cyl(0.06, 0.1, 18), M.metal, 0.06, 0, z).rotation.z = Math.PI / 2);
    [[0.55, 0.6], [0.55, -0.6], [-0.55, 0.6], [-0.55, -0.6]].forEach(([x, z]) => {
      wheel(c, 0.28, 0.18, x, -0.05, z).rotation.y = Math.PI / 2;
    });
    add(c, cyl(0.025, 0.4, 8), M.dark, -0.6, 0.65, 0.3);
    update = (t) => { c.position.x = Math.sin(t * 0.7) * 0.4; c.position.y = 0.35 + Math.abs(Math.sin(t * 6)) * 0.008; };
  }

  if (name === "hearsight") {
    const g = G(); g.position.y = 0.9; root.add(g);
    [-0.55, 0.55].forEach(x => {
      add(g, new THREE.TorusGeometry(0.42, 0.05, 14, 48), M.dark, x, 0, 0);
      add(g, cyl(0.4, 0.02, 40), M.glass, x, 0, 0, false).rotation.x = Math.PI / 2;
    });
    add(g, new THREE.TorusGeometry(0.15, 0.04, 10, 24, Math.PI), M.dark, 0, 0.08, 0);
    [-1, 1].forEach(s => {
      const temple = add(g, box(0.06, 0.07, 1.8), M.dark, s * 0.98, 0.1, -0.9);
      temple.rotation.x = 0.02;
    });
    const pod = G(); pod.position.set(1.08, 0.12, -0.45); g.add(pod);
    add(pod, box(0.16, 0.26, 0.8), M.white);
    add(pod, box(0.17, 0.06, 0.82), M.red, 0, -0.1, 0);
    add(pod, cyl(0.07, 0.08, 20), M.dark, 0, 0.02, 0.42).rotation.x = Math.PI / 2;
    add(pod, cyl(0.04, 0.09, 20), M.glass, 0, 0.02, 0.44, false).rotation.x = Math.PI / 2;
    update = (t) => { g.position.y = 0.9 + Math.sin(t) * 0.04; };
  }

  if (name === "buckle") {
    const g = G(); g.position.y = 0.6; root.add(g);
    const shape = new THREE.Shape(); const w = 1.0, h = 0.65, r = 0.2;
    shape.moveTo(-w + r, -h); shape.lineTo(w - r, -h); shape.quadraticCurveTo(w, -h, w, -h + r);
    shape.lineTo(w, h - r); shape.quadraticCurveTo(w, h, w - r, h); shape.lineTo(-w + r, h);
    shape.quadraticCurveTo(-w, h, -w, h - r); shape.lineTo(-w, -h + r); shape.quadraticCurveTo(-w, -h, -w + r, -h);
    const shell = (d) => new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 3 });
    const top = add(g, shell(0.12), M.metal); const bot = add(g, shell(0.12), M.dark);
    const pcb = add(g, box(1.5, 0.9, 0.05), M.pcb);
    const bat = add(g, box(0.8, 0.5, 0.1), M.red);
    add(g, box(1.6, 0.9, 0.06), M.rubber, -1.75, 0, -0.06);
    add(g, box(1.6, 0.9, 0.06), M.rubber, 1.75, 0, -0.06);
    update = (t) => {
      const e = (Math.sin(t * 0.9) + 1) / 2 * 0.55;
      top.position.z = 0.1 + e * 1.4; pcb.position.z = 0.05 + e * 0.8; bat.position.z = -0.05 + e * 0.35; bot.position.z = -0.2;
    };
    g.position.y = 1.1; g.rotation.x = -0.25;
  }

  root.traverse(o => { if (o.isMesh) { o.castShadow = true; } });
  return { group: root, update };
};

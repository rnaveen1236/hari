{
const S = window.SITE, P = window.PROJECTS;
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const ic = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;

/* ---------- static content ---------- */
$("yr").textContent = new Date().getFullYear();

/* faint drifting circles and triangles behind the page */
{
  const bg = document.createElement("div");
  bg.className = "bgshapes"; bg.setAttribute("aria-hidden", "true");
  const forms = [
    '<circle cx="50" cy="50" r="42"/>',
    '<path d="M50 8L92 86H8z"/>',
    '<circle cx="50" cy="50" r="42"/><circle cx="50" cy="50" r="20"/>',
    '<path d="M50 8L92 86H8z"/>',
    '<rect x="14" y="14" width="72" height="72" rx="6"/>'
  ];
  const cols = ["var(--green)", "var(--green)", "var(--pencil)", "var(--red)"];
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  let html = "";
  for (let i = 0; i < 14; i++) {
    const size = rand(36, 120);
    html += `<svg viewBox="0 0 100 100" style="left:${rand(-4, 96).toFixed(1)}%;top:${rand(-4, 96).toFixed(1)}%;width:${size.toFixed(0)}px;color:${pick(cols)};--d:${rand(38, 80).toFixed(0)}s;--dl:-${rand(0, 60).toFixed(0)}s;--dx:${rand(-60, 60).toFixed(0)}px;--dy:${rand(-70, 70).toFixed(0)}px;--rot:${rand(-120, 120).toFixed(0)}deg">${pick(forms)}</svg>`;
  }
  bg.innerHTML = html;
  document.body.prepend(bg);
}

const SOCIAL = [
  { b: "Instagram", href: S.instagram || "https://www.instagram.com/", i: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5v.01"/>' },
  { b: "LinkedIn", href: S.linkedin || "https://www.linkedin.com/", i: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>' },
  { b: "GitHub", href: S.github || "https://github.com/", i: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>' }
];
const socialRow = () => `<div class="social">${SOCIAL.map(x => `<a href="${esc(x.href)}" target="_blank" rel="noopener" aria-label="${x.b}" title="${x.b}">${ic(x.i)}</a>`).join("")}</div>`;
$("socHero").innerHTML = socialRow();
$("socFoot").innerHTML = socialRow();

$("facts").innerHTML = [
  [P.length, "featured engineering projects"],
  [S_roles(), "roles across product design, robotics and manufacturing"],
  [window.SKILLS[1].items.length, "CAD and analysis tools"],
  ["Theni", "Tamil Nadu, India"]
].map(([b, s]) => `<div><b>${esc(b)}</b><span>${esc(s)}</span></div>`).join("");
function S_roles() { return window.EXPERIENCE.length; }

const skillIcons = [
  '<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M12 22V12M3 7l9 5 9-5"/>',
  '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4M7 13l3-5 3 3 4-4"/>',
  '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  '<circle cx="12" cy="5" r="2"/><path d="M12 7v5l-5 4M12 12l5 4M7 16v4M17 16v4"/>'
];
$("skillGrid").innerHTML = window.SKILLS.map((g, i) => `<div class="skill">${ic(skillIcons[i])}<h3>${esc(g.t)}</h3><ul>${g.items.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>`).join("");

const flowIcons = [
  '<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/>',
  '<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
  '<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M12 22V12M3 7l9 5 9-5"/>',
  '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
  '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>',
  '<path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/>',
  '<path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5"/>'
];
$("flow").innerHTML = window.WORKFLOW.map(([t, d], i) => `<li><div class="dot">${ic(flowIcons[i])}</div><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div></li>`).join("");

$("timeline").innerHTML = window.EXPERIENCE.map(j => `<div class="job"><div class="when">${esc(j.when)}</div><h3>${esc(j.role)}</h3><div class="org">${esc(j.org)}<em>${esc(j.type)}</em></div><ul>${j.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul></div>`).join("");

const art = {
  pencil: '<ellipse cx="100" cy="150" rx="62" ry="12"/><path d="M58 148c4-36 18-70 42-88 22 18 38 52 42 88"/><path d="M78 92c14 8 30 8 44 0"/><circle cx="100" cy="46" r="16"/><path class="b" d="M150 30l20 20-70 70-26 6 6-26z"/><path class="b" d="M144 36l20 20"/>',
  craft: '<path d="M40 150l60-100 60 100z"/><path d="M100 50v100M70 100h60"/><path class="b" d="M30 160h140"/><path class="b" d="M150 40l14 14M164 40l-14 14"/><circle cx="157" cy="47" r="3"/>',
  bulb: '<path d="M100 30a42 42 0 0 0-24 76c6 5 8 12 8 20h32c0-8 2-15 8-20a42 42 0 0 0-24-76z"/><path d="M84 142h32M88 156h24"/><path class="b" d="M100 10v8M150 30l-6 6M50 30l6 6M170 72h-8M30 72h8"/><path class="b" d="M88 96l12-22 12 22"/>',
  model: '<path d="M40 120l60-30 60 30-60 30z"/><path d="M40 120v24l60 30 60-30v-24"/><path d="M100 150v24"/><path class="b" d="M70 80l30-40 30 40"/><path class="b" d="M70 80l30 14 30-14"/>',
  camera: '<rect x="28" y="62" width="144" height="96" rx="10"/><path d="M70 62l10-18h40l10 18"/><circle cx="100" cy="110" r="30"/><circle class="b" cx="100" cy="110" r="15"/><path class="b" d="M146 80h12"/>',
  form: '<path d="M70 170c-10-40 0-70 10-90s4-40 4-50h32c0 10-6 30 4 50s20 50 10 90z"/><path d="M84 30h32"/><path class="b" d="M40 60c20 10 20 40 0 50M160 60c-20 10-20 40 0 50"/><path class="b" d="M60 182h80"/>'
};
const rots = ["-2.5deg", "1.8deg", "-1deg", "2.4deg", "-1.8deg", "1.2deg"];
$("sheets").innerHTML = window.BEYOND.map((b, i) => `<button type="button" class="sheet" data-i="${i}" style="--r:${rots[i % rots.length]}" aria-haspopup="dialog"><span class="tape"></span><svg viewBox="0 0 200 200" aria-hidden="true">${art[b.art]}</svg><h3>${esc(b.t)}</h3><p>${esc(b.d)}</p><span class="peek">${b.works.length ? `See ${b.works.length} work${b.works.length > 1 ? "s" : ""}` : "See works"} →</span></button>`).join("");

/* beyond-engineering gallery */
{
  const dlg = $("works"), lb = $("lb");
  let set = null, at = 0;
  const open = i => {
    set = window.BEYOND[i];
    $("wtitle").textContent = set.t;
    $("wdesc").textContent = set.d;
    $("wgrid").innerHTML = set.works.length
      ? set.works.map((w, k) => `<button type="button" class="wk" data-k="${k}" style="--r:${rots[k % rots.length]}"><img src="${esc(w.src)}" alt="${esc(w.caption || set.t)}" loading="lazy">${w.caption ? `<span>${esc(w.caption)}</span>` : ""}</button>`).join("")
      : `<div class="wempty"><svg viewBox="0 0 200 200" aria-hidden="true">${art[set.art]}</svg><p>This page of the sketchbook is still being photographed. New work is on its way.</p></div>`;
    lb.hidden = true;
    dlg.showModal();
    $("wgrid").scrollTop = 0;
  };
  const show = k => {
    const n = set.works.length;
    at = (k + n) % n;
    const w = set.works[at];
    $("lbimg").src = w.src;
    $("lbimg").alt = w.caption || set.t;
    $("lbcap").textContent = w.caption || "";
    $("lbprev").hidden = $("lbnext").hidden = n < 2;
    lb.hidden = false;
    $("lbclose").focus();
  };
  const closeLb = () => { lb.hidden = true; const b = $("wgrid").querySelector(`[data-k="${at}"]`); b && b.focus(); };
  $("sheets").addEventListener("click", e => { const s = e.target.closest(".sheet"); if (s) open(+s.dataset.i); });
  $("wgrid").addEventListener("click", e => { const w = e.target.closest(".wk"); if (w) show(+w.dataset.k); });
  $("wclose").addEventListener("click", () => dlg.close());
  $("lbclose").addEventListener("click", closeLb);
  $("lbprev").addEventListener("click", () => show(at - 1));
  $("lbnext").addEventListener("click", () => show(at + 1));
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("cancel", e => { if (!lb.hidden) { e.preventDefault(); closeLb(); } });
  dlg.addEventListener("keydown", e => {
    if (lb.hidden || set.works.length < 2) return;
    if (e.key === "ArrowLeft") show(at - 1);
    else if (e.key === "ArrowRight") show(at + 1);
  });
}

const ways = [
  { href: "mailto:" + S.email, b: "Email", s: S.email, i: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>' },
  ...SOCIAL.map(x => ({ ...x, s: x.href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "") })),
  { href: S.resume, b: "Resume", s: "Download PDF", i: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>', dl: true }
];
$("ways").innerHTML = ways.map(w => `<a class="way" href="${esc(w.href)}"${w.dl ? " download" : ' target="_blank" rel="noopener"'}>${ic(w.i)}<div><b>${esc(w.b)}</b><span>${esc(w.s)}</span></div></a>`).join("");

$("cform").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target, name = $("cname").value.trim(), from = $("cemail").value.trim(), msg = $("cmsg").value.trim();
  if (!name || !from || !msg) { $("sent").textContent = "Please fill in your name, email and message."; return; }
  const a = document.createElement("a");
  a.href = `mailto:${S.email}?subject=${encodeURIComponent("Portfolio enquiry from " + name)}&body=${encodeURIComponent(msg + "\n\n" + name + " · " + from)}`;
  a.click();
  $("sent").textContent = `Your email app should open with the message ready to send. If it doesn't, write to ${S.email}.`;
});

$("menu").addEventListener("click", () => {
  const open = $("links").classList.toggle("open");
  $("menu").setAttribute("aria-expanded", open);
});
$("links").addEventListener("click", e => { if (e.target.tagName === "A") { $("links").classList.remove("open"); $("menu").setAttribute("aria-expanded", "false"); } });

/* ---------- three.js ---------- */
const T = window.THREE;
const GRID = 0xb9c3d6;

function stage(renderer, scene, size = 8, fog = 0) {
  renderer.outputEncoding = T.sRGBEncoding;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  scene.add(new T.HemisphereLight(0xffffff, 0x9a9fa8, 0.9));
  const key = new T.DirectionalLight(0xffffff, 0.9);
  key.position.set(4, 7, 5); key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5 });
  scene.add(key);
  const rim = new T.DirectionalLight(0xdfe6f5, 0.4); rim.position.set(-5, 3, -4); scene.add(rim);
  const floor = new T.Mesh(new T.PlaneGeometry(40, 40), new T.ShadowMaterial({ color: 0x2d2f33, opacity: 0.24 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const grid = new T.GridHelper(size, size * 2, GRID, 0xdadfe8); grid.position.y = 0.001; scene.add(grid);
  if (fog) scene.fog = new T.Fog(0xf4f3ef, fog, fog * 2.2);
  return grid;
}

function gear(teeth, r, depth, mat) {
  const s = new T.Shape(), n = teeth * 4;
  for (let i = 0; i <= n; i++) {
    const a = i / n * Math.PI * 2, rr = (i % 4 < 2) ? r : r * 0.86;
    i ? s.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : s.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
  }
  const hole = new T.Path(); hole.absarc(0, 0, r * 0.25, 0, Math.PI * 2, true); s.holes.push(hole);
  const g = new T.ExtrudeGeometry(s, { depth, bevelEnabled: false });
  const m = new T.Mesh(g, mat);
  m.add(new T.LineSegments(new T.EdgesGeometry(g, 20), new T.LineBasicMaterial({ color: 0x2f5fd0, transparent: true, opacity: 0.7 })));
  return m;
}

if (T) {
  /* hero */
  const cv = $("hero3d");
  const hr = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
  hr.setPixelRatio(Math.min(devicePixelRatio, 2));
  const hs = new T.Scene();
  stage(hr, hs, 40, 10);
  const hc = new T.PerspectiveCamera(38, 1, 0.1, 100);
  hc.position.set(5.2, 3.0, 6.2);
  const robot = window.buildModel(T, "quadruped");
  robot.group.scale.setScalar(1.15);
  hs.add(robot.group);
  const gm = new T.MeshStandardMaterial({ color: 0xfbfbf9, metalness: 0, roughness: 0.9, transparent: true, opacity: 0.85 });
  const g1 = gear(18, 1.3, 0.22, gm), g2 = gear(12, 0.9, 0.22, gm);
  g1.position.set(-2.4, 2.6, -4.5); g2.position.set(-0.29, 2.6, -4.5);
  hs.add(g1, g2);
  const hctl = new T.OrbitControls(hc, cv);
  hctl.target.set(0, 0.7, 0); hctl.enableZoom = false; hctl.enablePan = false; hctl.enableDamping = true;
  hctl.minPolarAngle = 0.5; hctl.maxPolarAngle = 1.45;
  hctl.autoRotate = !reduced; hctl.autoRotateSpeed = 0.6;
  const heroPos = hc.position.clone();
  // touch screens: one finger scrolls the page, two fingers rotate the model
  const touch = matchMedia("(pointer: coarse)").matches;
  const touchFriendly = (c, el) => {
    if (!touch) return;
    c.touches = { ONE: -1, TWO: T.TOUCH.DOLLY_ROTATE };
    el.style.touchAction = "pan-y";
  };
  touchFriendly(hctl, cv);
  if (touch) document.documentElement.classList.add("touch");
  const fitHero = () => {
    const w = cv.clientWidth, h = cv.clientHeight;
    hr.setSize(w, h, false);
    hc.aspect = w / h;
    const split = matchMedia("(min-width: 821px), (orientation: landscape) and (max-height: 540px)").matches;
    if (split) hc.setViewOffset(w, h, -w * 0.22, 0, w, h); else hc.clearViewOffset();
    // narrow or portrait canvases: pull the camera back so the whole robot fits
    const k = split ? 1 : Math.min(1.4, Math.max(1, 0.95 / hc.aspect));
    hc.position.copy(heroPos).sub(hctl.target).setLength(heroPos.distanceTo(hctl.target) * k).add(hctl.target);
    hc.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(fitHero); ro.observe(cv);
  let heroOn = true;
  const io = new IntersectionObserver(es => heroOn = es[0].isIntersecting); io.observe(cv);
  const clock = new T.Clock();
  const loop = () => {
    requestAnimationFrame(loop);
    if (!heroOn || document.body.classList.contains("view-detail")) return;
    const t = reduced ? 0.4 : clock.getElapsedTime();
    robot.update(t);
    g1.rotation.z = t * 0.2; g2.rotation.z = -t * 0.2 * 18 / 12 + 0.13;
    hctl.update();
    hr.render(hs, hc);
  };
  loop();

  /* project thumbnails: one offscreen renderer draws each model once */
  const tr = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  tr.setPixelRatio(1);
  const thumbs = {};
  P.forEach((p, i) => {
    const wide = i === 0 || i === P.length - 1, asp = wide ? 2.33 : 1.6;
    tr.setSize(wide ? 1200 : 800, wide ? 515 : 500);
    const sc = new T.Scene(); stage(tr, sc, wide ? 12 : 8);
    const m = window.buildModel(T, p.model); m.update(0.6); sc.add(m.group);
    const cam = new T.PerspectiveCamera(36, asp, 0.1, 100);
    frame(cam, m.group, asp);
    tr.render(sc, cam);
    thumbs[p.id] = tr.domElement.toDataURL("image/png");
  });
  tr.dispose();
  window._thumbs = thumbs;

  /* detail viewer */
  const vc = $("view3d");
  const vr = new T.WebGLRenderer({ canvas: vc, antialias: true, alpha: true });
  vr.setPixelRatio(Math.min(devicePixelRatio, 2));
  const vs = new T.Scene(); stage(vr, vs);
  const cam = new T.PerspectiveCamera(36, 4 / 3, 0.1, 100);
  const ctl = new T.OrbitControls(cam, vc);
  ctl.enableDamping = true; ctl.enablePan = false; ctl.minDistance = 2; ctl.maxDistance = 14; ctl.maxPolarAngle = 1.5;
  touchFriendly(ctl, vc);
  let cur = null, spin = !reduced, edges = true, home = null;
  const vro = new ResizeObserver(() => { const w = vc.clientWidth, h = vc.clientHeight; vr.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); });
  vro.observe(vc);
  window._loadModel = (name) => {
    if (cur) vs.remove(cur.group);
    cur = window.buildModel(T, name); cur.update(0.6); vs.add(cur.group);
    home = frame(cam, cur.group, 1.333, ctl);
    setEdges(edges);
  };
  const setEdges = on => { edges = on; cur && cur.group.traverse(o => { if (o.isLineSegments) o.visible = on; }); $("vedge").setAttribute("aria-pressed", on); };
  $("vspin").addEventListener("click", () => { spin = !spin; $("vspin").setAttribute("aria-pressed", spin); });
  $("vedge").addEventListener("click", () => setEdges(!edges));
  $("vreset").addEventListener("click", () => { if (home) { cam.position.copy(home.pos); ctl.target.copy(home.target); ctl.update(); } });
  $("vspin").setAttribute("aria-pressed", spin);
  const vclock = new T.Clock();
  const vloop = () => {
    requestAnimationFrame(vloop);
    if (!cur || !document.body.classList.contains("view-detail")) return;
    if (spin) cur.update(vclock.getElapsedTime());
    ctl.update(); vr.render(vs, cam);
  };
  vloop();
}

function frame(cam, obj, aspect, ctl) {
  const b = new T.Box3().setFromObject(obj), c = b.getCenter(new T.Vector3()), sz = b.getSize(new T.Vector3());
  const r = Math.max(sz.x, sz.y * aspect * 0.8, sz.z) * 0.62;
  const d = r / Math.tan(cam.fov * Math.PI / 360) * 1.05;
  const pos = new T.Vector3(c.x + d * 0.62, c.y + d * 0.45, c.z + d * 0.72);
  cam.position.copy(pos); cam.lookAt(c); cam.aspect = aspect; cam.updateProjectionMatrix();
  if (ctl) { ctl.target.copy(c); ctl.update(); }
  return { pos: pos.clone(), target: c.clone() };
}

/* ---------- cards ---------- */
const thumb = p => p.images[0] ? esc(p.images[0]) : (window._thumbs && window._thumbs[p.id]) || "";
$("cards").innerHTML = P.map(p => `<a class="card" href="#project-${esc(p.id)}">
  <div class="shot"><img src="${thumb(p)}" alt="3D model of ${esc(p.title)}" loading="lazy"></div>
  <div class="body"><h3>${esc(p.title)}</h3><div class="sub">${esc(p.sub)}</div><p>${esc(p.blurb)}</p>
  <div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div><span class="more">Read case study →</span></div></a>`).join("");

if (!reduced) document.querySelectorAll(".card").forEach(c => {
  c.addEventListener("pointermove", e => {
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    c.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
  });
  c.addEventListener("pointerleave", () => c.style.transform = "");
});

/* ---------- detail page ---------- */
function showProject(id) {
  const i = P.findIndex(p => p.id === id), p = P[i];
  if (!p) return false;
  const prev = P[(i - 1 + P.length) % P.length], next = P[(i + 1) % P.length];
  $("dtext").innerHTML = `<div class="sub">${esc(p.sub)}</div><h1>${esc(p.title)}</h1><div class="org">${esc(p.org)}</div><p>${esc(p.overview)}</p><div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>`;
  const list = a => `<ul>${a.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
  const secs = [
    ["overview", "Overview and objective", `<p>${esc(p.overview)}</p>`],
    ["problem", "Problem and requirements", list(p.problem)],
    ["approach", "Concept and design approach", `<p>${esc(p.approach)}</p>`],
    ["cad", "Mechanical design and CAD", `<p>${esc(p.cad)}</p>`],
    ["analysis", "Engineering calculations", `<p>${esc(p.analysis)}</p>`],
    ["proto", "Prototyping and testing", `<p>${esc(p.proto)}</p>`],
    ["challenges", "Challenges and solutions", `<div class="cs">${p.challenges.map(([c, s]) => `<div><p><b>Challenge</b>${esc(c)}</p><p><b>Solution</b>${esc(s)}</p></div>`).join("")}</div>`],
    ["outcome", "Outcome and visuals", `<p>${esc(p.outcome)}</p>${p.images.length ? `<div class="gal">${p.images.map(src => `<img src="${esc(src)}" alt="${esc(p.title)}">`).join("")}</div>` : `<p class="note">The 3D model above is a simplified representation. CAD renders and prototype photos will be added here.</p>`}`]
  ];
  $("toc").innerHTML = secs.map(([k, t]) => `<a href="#project-${esc(p.id)}" data-s="${k}">${esc(t)}</a>`).join("");
  $("dbody").innerHTML = secs.map(([k, t, h]) => `<div class="sec" id="s-${k}"><h2>${esc(t)}</h2>${h}</div>`).join("") +
    `<div class="pn"><a class="btn" href="#project-${esc(prev.id)}">← ${esc(prev.title)}</a><a class="btn" href="#project-${esc(next.id)}">${esc(next.title)} →</a></div>`;
  document.body.classList.remove("view-blog", "view-post");
  document.body.classList.add("view-detail");
  document.title = p.title + " · Hariharasudhan";
  if (window._loadModel) window._loadModel(p.model);
  scrollTo(0, 0);
  return true;
}
$("toc").addEventListener("click", e => {
  const s = e.target.dataset && e.target.dataset.s;
  if (s) { e.preventDefault(); $("s-" + s).scrollIntoView({ behavior: reduced ? "auto" : "smooth" }); }
});

/* ---------- blog ---------- */
const POSTS = window.POSTS || [];
const fmtDate = d => new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
const readMins = p => Math.max(1, Math.round(p.body.join(" ").split(/\s+/).length / 200));
$("posts").innerHTML = POSTS.length ? POSTS.map(p => `<a class="post" href="#post-${esc(p.id)}">
  <div class="meta">${esc(fmtDate(p.date))} · ${readMins(p)} min read</div><h2>${esc(p.title)}</h2><p>${esc(p.summary)}</p>
  <div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div><span class="more">Read post →</span></a>`).join("")
  : `<p class="note">The first posts are on their way.</p>`;
const renderBody = lines => {
  let out = "", list = false;
  lines.forEach(l => {
    const li = l.startsWith("- ");
    if (li && !list) { out += "<ul>"; list = true; }
    if (!li && list) { out += "</ul>"; list = false; }
    out += li ? `<li>${esc(l.slice(2))}</li>` : l.startsWith("## ") ? `<h2>${esc(l.slice(3))}</h2>` : `<p>${esc(l)}</p>`;
  });
  return out + (list ? "</ul>" : "");
};
function setView(v) {
  document.body.classList.remove("view-detail", "view-blog", "view-post");
  if (v) document.body.classList.add(v);
  navLinks.forEach(a => a.classList.toggle("on", v === "view-blog" || v === "view-post" ? a.getAttribute("href") === "#blog" : false));
}
function showPost(id) {
  const i = POSTS.findIndex(p => p.id === id), p = POSTS[i];
  if (!p) return false;
  $("article").innerHTML = `<div class="meta">${esc(fmtDate(p.date))} · ${readMins(p)} min read</div><h1>${esc(p.title)}</h1>
    <div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div><div class="abody">${renderBody(p.body)}</div>`;
  const newer = POSTS[i - 1], older = POSTS[i + 1];
  $("postnav").innerHTML = (newer ? `<a class="btn" href="#post-${esc(newer.id)}">← ${esc(newer.title)}</a>` : "<span></span>") +
    (older ? `<a class="btn" href="#post-${esc(older.id)}">${esc(older.title)} →</a>` : "");
  setView("view-post");
  document.title = p.title + " · Hariharasudhan";
  scrollTo(0, 0);
  return true;
}

function route() {
  const h = location.hash.slice(1);
  if (h.startsWith("project-") && showProject(h.slice(8))) return;
  if (h.startsWith("post-") && showPost(h.slice(5))) return;
  if (h === "blog") { setView("view-blog"); document.title = "Blog · Hariharasudhan"; scrollTo(0, 0); return; }
  const b = document.body.classList, wasDetail = b.contains("view-detail") || b.contains("view-blog") || b.contains("view-post");
  setView("");
  document.title = "Hariharasudhan portfolio";
  const el = h && $(h);
  if (el) requestAnimationFrame(() => el.scrollIntoView({ behavior: wasDetail || reduced ? "auto" : "smooth" }));
  else if (wasDetail) scrollTo(0, 0);
}
/* nav highlight */
const navLinks = [...document.querySelectorAll(".links a")];
addEventListener("hashchange", route);
route();
const so = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting && !document.body.matches(".view-blog,.view-post,.view-detail")) navLinks.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("#home, main>section").forEach(s => so.observe(s));
}

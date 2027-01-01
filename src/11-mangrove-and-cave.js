  // ---- mangroves, caves and everything that came with them --------------
  // Two more waters, five finds, seven animals, five visitors, four moments and three rare things.

  // ---- building -----------------------------------------------------------
  // Finds on the floor go into the same lists as the other landmarks, so they get a fair spot.
  function addMoreGround(s, P, big, small) {
    if (chance(P.car || 0)) big.push({ kind: "car", w: 170 * u, s: range(46, 58) * u, tilt: range(-0.12, 0.08), dir: chance(0.5) ? 1 : -1, color: pick(["#6f8fa6", "#a65f4a", "#8aa070", "#c9b27a"]) });
    if (chance(P.amphora || 0)) {
      small.push({ kind: "amphora", w: 100 * u, jars: Array.from({ length: 2 + Math.floor(rng() * 3) }, (_, i) => ({
        dx: (i - 1) * 26 * u + range(-6, 6) * u, s: range(20, 30) * u,
        tilt: chance(0.5) ? range(-0.2, 0.2) : (chance(0.5) ? 1 : -1) * range(1.2, 1.5), color: pick(["#b8653a", "#c47a48", "#a8583a"]),
      })) });
    }
    if (chance(P.bell || 0)) small.push({ kind: "bell", w: 60 * u, s: range(22, 28) * u, tilt: range(0.25, 0.7) * (chance(0.5) ? 1 : -1) });
    // the golden pearl always comes with a clam, and that clam gets placed first
    const pearl = s.rares.includes("goldpearl");
    if (pearl || chance(P.clam || 0)) {
      (pearl ? big : small).push({ kind: "clam", w: 80 * u, s: range(24, 30) * u, ph: range(0, TAU), open: 0.6, shut: 0,
        pearl: pearl ? "gold" : chance(0.5) ? "white" : null, mantle: pick(["#3fa0d8", "#7a5ad8", "#3fc0a0", "#d8a03f"]) });
    }
    if (chance(P.seagrass || 0)) {
      small.push({ kind: "seagrass", w: 150 * u, blades: Array.from({ length: 22 + Math.floor(rng() * 14) }, () => ({
        dx: range(-70, 70) * u, h: range(22, 50) * u, ph: range(0, TAU), c: pick(["#6a9a3a", "#7aaa48", "#5a8a32"]),
      })) });
    }
  }

  function buildMore(s, Lf, clumps, remap) {
    // mangrove roots hang down from the trees above the water
    const trees = 2 + Math.floor(rng() * 2);
    s.mangrove = water.mangrove ? Array.from({ length: trees }, (_, i) => ({
      x: W * (i + 0.5) / trees + range(-0.1, 0.1) * W,
      roots: Array.from({ length: 7 + Math.floor(rng() * 4) }, (_, j) => {
        const side = j % 2 ? 1 : -1;
        return { dx0: side * range(4, 22) * u, dx1: side * range(40, 190) * u, y0: range(0.0, 0.12), w: range(4, 7) * u };
      }),
      aerial: Array.from({ length: 4 + Math.floor(rng() * 4) }, () => ({ dx: range(-60, 60) * u, len: range(0.15, 0.4), ph: range(0, TAU) })),
    })) : null;
    // a cave has a rock roof with one opening where the light comes in
    if (water.cave) sub("cave", () => {
      const ox = range(0.3, 0.7), ow = range(0.1, 0.16), roof = [];
      for (let x = 0; x <= W + 40 * u; x += 20 * u) roof.push(H * range(0.07, 0.12));
      const stal = [];
      for (let i = 0; i < Math.round(W / (26 * u)); i++) {
        const x = rng() * W;
        if (Math.abs(x / W - ox) < ow * 0.8) continue;
        stal.push({ x, len: range(14, 70) * u, w: range(6, 14) * u });
      }
      s.cave = { ox, ow, roof, stal, dots: Array.from({ length: 40 }, () => ({ x: rng() * W, ph: range(0, TAU) })) };
    }); else s.cave = null;

    s.cassio = chance(Lf.cassiopea || 0) ? Array.from({ length: 2 + Math.floor(rng() * 3) }, () => ({ x: rng() * W, s: range(12, 18) * u, ph: range(0, TAU), col: pick(["#8aa86a", "#6a9aa8", "#a89a6a"]) })) : [];
    s.lionfish = chance(Lf.lionfish || 0) ? { x: rng() * W, y: H * range(0.5, 0.7), dir: chance(0.5) ? 1 : -1, s: range(28, 36) * u, ph: range(0, TAU), tx: rng() * W } : null;
    s.cuttle = chance(Lf.cuttlefish || 0) ? { x: rng() * W, y: H * range(0.4, 0.65), dir: chance(0.5) ? 1 : -1, s: range(30, 40) * u, ph: range(0, TAU), tx: rng() * W, flash: 0 } : null;
    s.lobsters = chance(Lf.lobster || 0) ? Array.from({ length: 1 + Math.floor(rng() * 2) }, () => ({ x: rng() * W, dir: chance(0.5) ? 1 : -1, s: range(26, 34) * u, leg: 0, pause: 0, speed: range(0.25, 0.45) })) : [];
    s.nautilus = chance(Lf.nautilus || 0) ? { x: rng() * W, y: H * range(0.3, 0.6), dir: chance(0.5) ? 1 : -1, s: range(16, 22) * u, ph: range(0, TAU) } : null;
    s.isopods = chance(Lf.isopod || 0) ? Array.from({ length: 1 + Math.floor(rng() * 2) }, () => ({ x: rng() * W, dir: chance(0.5) ? 1 : -1, s: range(22, 30) * u, leg: 0, speed: range(0.15, 0.3) })) : [];
    s.dragon = chance(Lf.seadragon || 0) ? { x: pick(clumps), y: H * range(0.45, 0.65), dir: chance(0.5) ? 1 : -1, s: range(34, 44) * u, ph: range(0, TAU) } : null;
    for (const arr of [s.cassio, s.lobsters, s.isopods]) for (const o of arr) o.x = remap(o.x);

    s.bloom = { timer: range(60, 140) * (s.season === "lente" ? 0.4 : 1), logged: false }; // jellyfish swarm sooner in spring
    s.glowtide = { enabled: !!water.surface && !water.ice, active: false, age: 0, timer: range(10, 30), sparks: [] };
    s.hatch = { enabled: !!water.surface && water.visitors.includes("turtle"), timer: range(40, 110), list: [], logged: false };
    s.serpent = { enabled: s.rares.includes("serpent"), active: false, timer: range(6, 14) };
    s.megalodon = { enabled: s.rares.includes("megalodon"), active: false, timer: range(8, 16) };
    s.songRings = [];
  }

  function registerMoreShinies(s, add, tag) {
    const fy = x => sandY(x) + 5 * u;
    for (const c of s.cassio) add("cassiopea", tag(c, hexHue(c.col)), c.s, () => [c.x, fy(c.x) - c.s * 0.3]);
    if (s.lionfish) { const f = s.lionfish; add("lionfish", f, f.s * 0.6, () => [f.x, f.cy || f.y]); }
    if (s.cuttle) { const c = s.cuttle; add("cuttlefish", c, c.s * 0.6, () => [c.x, c.cy || c.y]); }
    for (const l of s.lobsters) add("lobster", l, l.s * 0.6, () => [l.x, fy(l.x) - l.s * 0.25]);
    if (s.nautilus) { const n = s.nautilus; add("nautilus", n, n.s * 0.8, () => [n.x, n.cy || n.y]); }
    for (const o of s.isopods) add("isopod", o, o.s * 0.6, () => [o.x, fy(o.x) - o.s * 0.15]);
    if (s.dragon) { const d = s.dragon; add("seadragon", d, d.s * 0.6, () => [d.x, d.cy || d.y]); }
  }

  // ---- the water itself -----------------------------------------------------
  // The stilt roots, the trunk and what grows on them never move, so every tree is drawn once into a picture of its own
  // (just as large as the tree) and copied each frame; only the thin hanging roots sway. Long thick curves with round
  // ends, twice over each other, are slow for a graphics chip, and there are dozens of them.
  function drawStilts(tr, top) {
    const wood = sh("#4a3a28"), dark = sh("#2e2418"), shell = sh("#d8d0b8", 0.1);
    ctx.lineCap = "round";
    // stilt roots arch out from the trunk and dive into the mud
    for (const r of tr.roots) {
      const x0 = tr.x + r.dx0, y0 = top + H * r.y0, x1 = tr.x + r.dx1, y1 = sandY(x1) + 8 * u;
      const c1x = x0 + (x1 - x0) * 0.55, c1y = y0 + (y1 - y0) * 0.05, c2x = x1, c2y = y0 + (y1 - y0) * 0.35;
      for (const [col, w] of [[dark, r.w + 2 * u], [wood, r.w]]) {
        ctx.strokeStyle = col; ctx.lineWidth = w;
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.bezierCurveTo(c1x, c1y, c2x, c2y, x1, y1); ctx.stroke();
      }
      // barnacles and oysters grow on the roots
      ctx.fillStyle = shell;
      for (let f = 0.45; f < 0.9; f += 0.13) {
        const g = 1 - f;
        const bx = g * g * g * x0 + 3 * g * g * f * c1x + 3 * g * f * f * c2x + f * f * f * x1;
        const by = g * g * g * y0 + 3 * g * g * f * c1y + 3 * g * f * f * c2y + f * f * f * y1;
        ctx.beginPath(); ctx.arc(bx + r.w * 0.3, by, r.w * 0.32, 0, TAU); ctx.fill();
      }
    }
    // the trunk itself, rising out of the water
    ctx.fillStyle = dark;
    ctx.beginPath(); ctx.moveTo(tr.x - 16 * u, top); ctx.lineTo(tr.x + 16 * u, top); ctx.lineTo(tr.x + 9 * u, H * 0.1); ctx.lineTo(tr.x - 9 * u, H * 0.1); ctx.closePath(); ctx.fill();
  }
  // The picture of a tree, on whole pixels so the copy is as sharp as the drawing. It is kept with the other layers of
  // the scene, so a new ocean, another screen size or a lost canvas starts afresh.
  function stiltPicture(tr, i, top) {
    const S = scene;
    if (!S.layers) S.layers = {};
    const key = "stilts" + i;
    let c = S.layers[key];
    if (c && c.forW === canvas.width && c.forH === canvas.height) return c;
    let x0 = tr.x - 16 * u, x1 = tr.x + 16 * u, y1 = H * 0.1;
    for (const r of tr.roots) {
      const w = r.w + 4 * u, a = tr.x + r.dx0, b = tr.x + r.dx1;
      x0 = Math.min(x0, a - w, b - w); x1 = Math.max(x1, a + w, b + w); y1 = Math.max(y1, sandY(b) + 8 * u + w);
    }
    const px = Math.max(0, Math.floor(x0 * dpr)), pr = Math.min(canvas.width, Math.ceil(x1 * dpr)), pb = Math.min(canvas.height, Math.ceil(y1 * dpr));
    c = document.createElement("canvas");
    c.width = Math.max(1, pr - px); c.height = Math.max(1, pb);
    c.px = px; c.forW = canvas.width; c.forH = canvas.height;
    const saved = ctx;
    ctx = c.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, -px, 0);
    try { drawStilts(tr, top); } finally { ctx = saved; }
    S.layers[key] = c;
    return c;
  }
  function drawMangrove() {
    const m = scene.mangrove;
    if (!m || !canvas.width || !canvas.height) return;
    const dark = sh("#2e2418"), top = -10 * u;
    m.forEach((tr, i) => {
      // thin aerial roots hang straight down from the branches
      ctx.lineCap = "round"; ctx.strokeStyle = dark; ctx.lineWidth = 1.6 * u;
      for (const a of tr.aerial) {
        const x = tr.x + a.dx, sw = Math.sin(t * 0.6 + a.ph) * 3 * u;
        ctx.beginPath(); ctx.moveTo(x, top); ctx.quadraticCurveTo(x + sw, H * a.len * 0.5, x + sw * 1.5, H * a.len); ctx.stroke();
      }
      const c = stiltPicture(tr, i, top);
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(c, c.px, 0);
      ctx.restore();
    });
  }

  function roofY(x) {
    const c = scene.cave, step = 20 * u;
    const i = Math.max(0, Math.min(c.roof.length - 2, Math.floor(x / step))), f = Math.max(0, Math.min(1, x / step - i));
    const base = c.roof[i] + (c.roof[i + 1] - c.roof[i]) * f;
    const o0 = (c.ox - c.ow / 2) * W, o1 = (c.ox + c.ow / 2) * W;
    if (x > o0 && x < o1) return 0;
    const dist = x <= o0 ? o0 - x : x - o1;
    return base * (0.25 + 0.75 * Math.min(1, dist / (90 * u)));
  }

  function drawCaveRoof() {
    const c = scene.cave;
    if (!c) return;
    const o0 = (c.ox - c.ow / 2) * W, o1 = (c.ox + c.ow / 2) * W;
    ctx.fillStyle = sh("#1c2224", 0.15);
    for (const [a, b] of [[-10 * u, o0], [o1, W + 10 * u]]) {
      ctx.beginPath(); ctx.moveTo(a, -2);
      for (let x = a; x < b; x += 10 * u) ctx.lineTo(x, roofY(Math.max(0, x)));
      ctx.lineTo(b, 0); ctx.lineTo(b, -2); ctx.closePath(); ctx.fill();
    }
    for (const st of c.stal) {
      const y = roofY(st.x) - 3 * u;
      ctx.beginPath(); ctx.moveTo(st.x - st.w / 2, y); ctx.lineTo(st.x + st.w / 2, y); ctx.lineTo(st.x + st.w * 0.08, y + st.len); ctx.closePath(); ctx.fill();
    }
    // glowworms on the roof give off a soft blue light
    ctx.globalCompositeOperation = "lighter";
    for (const d of c.dots) {
      const y = roofY(d.x);
      if (y <= 0) continue;
      ctx.fillStyle = `rgba(120,220,255,${0.35 + 0.3 * Math.sin(t * 1.5 + d.ph)})`;
      ctx.beginPath(); ctx.arc(d.x, y + 2 * u, 1.3 * u, 0, TAU); ctx.fill();
    }
    ctx.globalCompositeOperation = "source-over";
  }

  // ---- finds on the floor ----------------------------------------------------
  function drawCar(g) {
    const s = g.s, y0 = sandY(g.x) + s * 0.12;
    const paint = sh(g.color), dark = sh("#1a2228"), rust = sh("#7a4a2a"), glass = sh("#2a4a58", 0.1);
    ctx.save(); ctx.translate(g.x, y0); ctx.scale(faceOf(g), 1); ctx.rotate(g.tilt);
    // a round old car, half sunk in the sand
    ctx.fillStyle = paint;
    ctx.beginPath();
    ctx.moveTo(-s * 1.4, 0);
    ctx.quadraticCurveTo(-s * 1.45, -s * 0.5, -s * 1.0, -s * 0.6);
    ctx.quadraticCurveTo(-s * 0.7, -s * 1.15, 0, -s * 1.15);
    ctx.quadraticCurveTo(s * 0.7, -s * 1.15, s * 0.95, -s * 0.6);
    ctx.quadraticCurveTo(s * 1.45, -s * 0.5, s * 1.4, 0);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = glass;
    ctx.beginPath(); ctx.moveTo(-s * 0.75, -s * 0.62); ctx.quadraticCurveTo(-s * 0.55, -s * 1.02, -s * 0.05, -s * 1.03); ctx.lineTo(-s * 0.05, -s * 0.62); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(s * 0.05, -s * 0.62); ctx.lineTo(s * 0.05, -s * 1.03); ctx.quadraticCurveTo(s * 0.55, -s * 1.02, s * 0.72, -s * 0.62); ctx.closePath(); ctx.fill();
    ctx.fillStyle = dark;
    for (const wx of [-0.85, 0.85]) { ctx.beginPath(); ctx.arc(wx * s, -s * 0.05, s * 0.3, Math.PI, TAU); ctx.fill(); }
    ctx.fillStyle = rust;
    for (const [rx, ry, rr] of [[-0.9, -0.4, 0.12], [0.4, -0.75, 0.08], [1.1, -0.25, 0.1], [-0.3, -0.35, 0.07]]) { ctx.beginPath(); ctx.ellipse(rx * s, ry * s, rr * s, rr * s * 0.7, 0.3, 0, TAU); ctx.fill(); }
    ctx.fillStyle = sh("#d8d8c0"); ctx.beginPath(); ctx.arc(s * 1.18, -s * 0.42, s * 0.1, 0, TAU); ctx.fill();
    // sea life has moved in on the roof
    ctx.fillStyle = sh("#e87a6a"); ctx.beginPath(); ctx.arc(-s * 0.2, -s * 1.13, s * 0.1, Math.PI, TAU); ctx.fill();
    ctx.fillStyle = sh("#d8b04a"); ctx.fillRect(s * 0.3, -s * 1.3, s * 0.08, s * 0.18); ctx.fillRect(s * 0.42, -s * 1.24, s * 0.07, s * 0.12);
    ctx.restore();
  }

  function drawAmphora(g) {
    for (const j of g.jars) {
      const x = g.x + j.dx, s = j.s, lying = Math.abs(j.tilt) > 1;
      const c = sh(j.color), d = sh("#6a3420");
      ctx.save(); ctx.translate(x, sandY(x) + (lying ? 4 * u - s * 0.32 : 6 * u)); ctx.rotate(j.tilt);
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.moveTo(-s * 0.12, -s * 1.2); ctx.lineTo(s * 0.12, -s * 1.2); ctx.lineTo(s * 0.1, -s * 0.95);
      ctx.quadraticCurveTo(s * 0.48, -s * 0.8, s * 0.38, -s * 0.35);
      ctx.quadraticCurveTo(s * 0.25, -s * 0.05, 0, 0);
      ctx.quadraticCurveTo(-s * 0.25, -s * 0.05, -s * 0.38, -s * 0.35);
      ctx.quadraticCurveTo(-s * 0.48, -s * 0.8, -s * 0.1, -s * 0.95);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = c; ctx.lineWidth = s * 0.06;
      for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * s * 0.1, -s * 1.1); ctx.quadraticCurveTo(sd * s * 0.35, -s * 1.12, sd * s * 0.28, -s * 0.85); ctx.stroke(); }
      ctx.strokeStyle = d; ctx.lineWidth = Math.max(0.8, s * 0.03);
      ctx.beginPath(); ctx.moveTo(-s * 0.36, -s * 0.6); ctx.quadraticCurveTo(0, -s * 0.52, s * 0.36, -s * 0.6); ctx.stroke();
      ctx.restore();
    }
  }

  function drawBell(g) {
    const s = g.s, bronze = sh("#a8803a"), green = sh("#5a9a7a"), dark = sh("#3a2a14");
    // a ship's bell, half sunk and leaning over, with its clapper hanging out
    ctx.save(); ctx.translate(g.x, sandY(g.x) + 6 * u); ctx.rotate(g.tilt); ctx.translate(0, -s * 0.5);
    ctx.fillStyle = dark; ctx.beginPath(); ctx.arc(s * 0.08, s * 0.62, s * 0.1, 0, TAU); ctx.fill();
    ctx.strokeStyle = dark; ctx.lineWidth = s * 0.05; ctx.beginPath(); ctx.moveTo(0, s * 0.3); ctx.lineTo(s * 0.08, s * 0.55); ctx.stroke();
    ctx.fillStyle = bronze;
    ctx.beginPath(); ctx.moveTo(-s * 0.28, -s * 0.45); ctx.quadraticCurveTo(-s * 0.32, s * 0.15, -s * 0.55, s * 0.42);
    ctx.quadraticCurveTo(-s * 0.62, s * 0.5, -s * 0.5, s * 0.52); ctx.lineTo(s * 0.5, s * 0.52); ctx.quadraticCurveTo(s * 0.62, s * 0.5, s * 0.55, s * 0.42);
    ctx.quadraticCurveTo(s * 0.32, s * 0.15, s * 0.28, -s * 0.45); ctx.quadraticCurveTo(0, -s * 0.62, -s * 0.28, -s * 0.45); ctx.fill();
    ctx.strokeStyle = sh("#c8a050"); ctx.lineWidth = Math.max(0.8, s * 0.04);
    ctx.beginPath(); ctx.moveTo(-s * 0.42, s * 0.32); ctx.quadraticCurveTo(0, s * 0.26, s * 0.42, s * 0.32); ctx.stroke();
    ctx.fillStyle = green;
    for (const [px, py, pr] of [[-0.15, -0.2, 0.12], [0.2, 0.15, 0.1], [-0.3, 0.3, 0.08]]) { ctx.beginPath(); ctx.arc(px * s, py * s, pr * s, 0, TAU); ctx.fill(); }
    ctx.strokeStyle = bronze; ctx.lineWidth = s * 0.08; ctx.beginPath(); ctx.arc(0, -s * 0.58, s * 0.12, Math.PI, TAU); ctx.stroke();
    ctx.restore();
  }

  // A giant clam opens and closes slowly. Tap it and it snaps shut, unless there is a golden pearl to take.
  function drawClam(g, k) {
    g.ph += 0.008 * k;
    g.shut = Math.max(0, (g.shut || 0) - 0.006 * k);
    const target = g.shut > 0 ? 0 : 0.35 + 0.65 * Math.max(0, Math.sin(g.ph));
    g.open += (target - g.open) * Math.min(1, (g.shut > 0 ? 0.2 : 0.03) * Math.max(k, 0.0001));
    if (k === 0) g.open = target;
    const s = g.s, y = sandY(g.x) + 5 * u, lip = s * (0.06 + g.open * 0.3), cy = -s * 0.38;
    const shell = sh("#d8d0c0"), ridge = sh("#a89c88");
    floorShade(g, g.x, y, s * 0.95);
    ctx.save(); ctx.translate(g.x, y);
    ctx.fillStyle = sh(g.mantle);
    ctx.beginPath(); ctx.ellipse(0, cy, s * 0.85, lip + s * 0.04, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.35)";
    for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.arc(i * s * 0.2, cy + Math.sin(i + g.ph * 3) * lip * 0.3, s * 0.035, 0, TAU); ctx.fill(); }
    if (g.pearl && g.open > 0.45) {
      const gold = g.pearl === "gold";
      if (gold) glow(0, cy, s * 0.7, pearlRgb(g), 0.65 + 0.15 * Math.sin(t * 1.8)); // it shines from within
      ctx.fillStyle = gold ? sc("#f2c440") : sc("#f4f0ea");
      ctx.beginPath(); ctx.arc(0, cy, s * (gold ? 0.19 : 0.12), 0, TAU); ctx.fill();
      if (gold) glow(-s * 0.03, cy - s * 0.03, s * 0.17, "255,250,225", 0.75);
      ctx.fillStyle = "rgba(255,255,255,0.9)"; ctx.beginPath(); ctx.arc(-s * 0.04, cy - s * 0.04, s * 0.035, 0, TAU); ctx.fill();
    }
    // lower shell with a wavy rim
    ctx.fillStyle = shell;
    ctx.beginPath(); ctx.moveTo(-s, cy + lip * 0.3);
    for (let i = 0; i <= 10; i++) ctx.lineTo(-s + i * s * 0.2, cy + lip * 0.3 + (i % 2 ? s * 0.08 : 0));
    ctx.quadraticCurveTo(s * 0.9, s * 0.05, 0, s * 0.05); ctx.quadraticCurveTo(-s * 0.9, s * 0.05, -s, cy + lip * 0.3); ctx.fill();
    ctx.strokeStyle = ridge; ctx.lineWidth = Math.max(0.7, s * 0.03);
    const ribs = (y0, y1) => { ctx.save(); ctx.clip(); ctx.beginPath(); for (let i = 1; i < 10; i += 2) { const x = -s + i * s * 0.2; ctx.moveTo(x, y0); ctx.lineTo(x * 0.5, y1); } ctx.stroke(); ctx.restore(); };
    ribs(cy + lip * 0.3 + s * 0.08, s * 0.02); // the ribs stay inside the shell
    // upper shell lifts as it opens
    const top = cy - lip;
    ctx.beginPath(); ctx.moveTo(-s, top);
    for (let i = 0; i <= 10; i++) ctx.lineTo(-s + i * s * 0.2, top - (i % 2 ? s * 0.08 : 0));
    ctx.quadraticCurveTo(s * 0.9, top - s * 0.4, 0, top - s * 0.42); ctx.quadraticCurveTo(-s * 0.9, top - s * 0.4, -s, top); ctx.fill();
    ribs(top - s * 0.08, top - s * 0.38);
    ctx.restore();
  }

  function tapClam(x, y, only) {
    for (const g of scene.ground) {
      if (only && g !== only) continue;
      if (g.kind !== "clam" || Math.hypot(x - g.x, y - (sandY(g.x) - g.s * 0.35)) > g.s * 1.2) continue;
      if (g.pearl === "gold" && g.open > 0.45) {
        g.beam = 1; g.beamCol = pearlRgb(g);
        g.pearl = null;
        seen("goldpearl");
        sfxChest();
        buzz([40, 50, 80]);
        for (let i = 0; i < 16; i++) {
          const a = -Math.PI / 2 + (Math.random() - 0.5) * 1.8, v = (1 + Math.random() * 2.5) * u;
          coins.push({ x: g.x, y: sandY(g.x) - g.s * 0.4, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 4 * u, rot: Math.random() * TAU, spin: 0.2, life: 4 });
        }
      } else g.shut = 1;
      return true;
    }
    return false;
  }

  function drawSeagrass(g) {
    ctx.lineCap = "round";
    for (const b of g.blades) {
      const x = g.x + b.dx, y = sandY(x) + 6 * u, sway = Math.sin(t * 0.9 + b.ph + x * 0.01) * 0.25 + current * 0.15;
      ctx.strokeStyle = sh(b.c); ctx.lineWidth = 2.6 * u;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + sway * b.h * 0.3, y - b.h * 0.6, x + sway * b.h, y - b.h); ctx.stroke();
    }
  }
  Object.assign(GROUND_DRAW, { car: drawCar, amphora: drawAmphora, bell: drawBell, clam: drawClam, seagrass: drawSeagrass });

  // ---- animals ----------------------------------------------------------------
  // An upside-down jellyfish lies on the sand with its arms up towards the light.
  function drawCassio(c, k) {
    c.ph += 0.03 * k;
    const s = c.s, p = 1 + Math.sin(c.ph) * 0.07;
    ctx.save(); ctx.translate(c.x, sandY(c.x) + 4 * u);
    // the bell lies upside down on the sand, seen at a slant, pulsing: a scalloped rim and radial canals
    ctx.fillStyle = sh("#8a9a70");
    ctx.beginPath();
    for (let i = 0; i <= 12; i++) {
      const rim = (a, r) => [Math.cos(a) * s * 1.05 * p * r, -s * 0.06 + Math.sin(a) * s * 0.3 * r], q = rim(i / 12 * TAU, 1);
      i ? ctx.quadraticCurveTo(...rim((i - 0.5) / 12 * TAU, 1.13), ...q) : ctx.moveTo(...q);
    }
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = sh("#6a7a52"); ctx.beginPath(); ctx.ellipse(0, -s * 0.06, s * 0.6 * p, s * 0.17, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = sh("#d8e4b8"); ctx.lineWidth = Math.max(0.6, s * 0.025);
    ctx.beginPath(); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ctx.moveTo(Math.cos(a) * s * 0.6 * p, -s * 0.06 + Math.sin(a) * s * 0.17); ctx.lineTo(Math.cos(a) * s * 0.98 * p, -s * 0.06 + Math.sin(a) * s * 0.28); } ctx.stroke();
    // eight frilly arms sit on the middle of the bell like little cauliflowers, reaching for the light
    const arms = sh(c.col), dark = sh(c.col, 0.2);
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * TAU + 0.2, ax = Math.cos(a) * s * 0.42, ay = -s * 0.08 + Math.sin(a) * s * 0.1, h = s * (0.18 + (i % 3) * 0.05) + Math.sin(c.ph + i) * s * 0.02;
      ctx.fillStyle = dark; ctx.beginPath(); ctx.ellipse(ax, ay - h * 0.4, s * 0.08, h * 0.55, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = arms;
      for (const [dx, dy, r] of [[0, -1, 0.1], [-0.09, -0.7, 0.08], [0.09, -0.7, 0.08], [-0.05, -1.25, 0.065], [0.06, -1.2, 0.06]]) { ctx.beginPath(); ctx.arc(ax + dx * s, ay + dy * h, r * s, 0, TAU); ctx.fill(); }
    }
    ctx.fillStyle = sh("#f0ecc0");
    for (let i = 0; i < 7; i++) { const a = i / 7 * TAU; ctx.beginPath(); ctx.arc(Math.cos(a) * s * 0.4, -s * 0.3 + Math.sin(a) * s * 0.06, s * 0.035, 0, TAU); ctx.fill(); }
    ctx.restore();
  }

  // A lionfish hovers slowly from spot to spot. Its venomous spines and the long rays of its breast fins each sway on their own.
  const LION_BODY = "M 45 3 C 43 -3 36 -9 27 -12 C 13 -16 -8 -14.6 -23 -8 C -29 -5.4 -34 -4.6 -38 -4.4 C -40.6 -2.4 -40.6 2.4 -38 4.4 C -33 5 -27 8 -17 12 C 0 17.4 20 16.6 32 12.6 C 40 10 45 7 45 3 Z";
  const LION_TAIL = "M 4 -4.4 C -5 -9 -15 -14 -25 -14 C -29 -6 -29 6 -25 14 C -15 14 -5 9 4 4.4 Z";
  const LION_TAILRINGS = [[-2, -23, -10], [-0.6, -26, -3.4], [0.6, -26, 3.4], [2, -23, 10]].map(([y0, x1, y1]) => [0.25, 0.45, 0.65, 0.85].map(q => `M ${2 + (x1 - 2) * q} ${y0 + (y1 - y0) * q} L ${2 + (x1 - 2) * (q + 0.07)} ${y0 + (y1 - y0) * (q + 0.07)}`).join(" ")).join(" ");
  const LION_SOFT = "M -14 -9 C -18 -20 -28 -26 -38 -24 C -39 -16 -38 -9 -35 -3 Z M -12 10 C -16 20 -26 26 -36 24 C -38 16 -37 9 -34 3 Z";
  // the bands end exactly on the edge of the body, so nothing has to be cut off while drawing: LION_EDGE gives that edge above (0) and below (1)
  const LION_EDGE = [[[45, 3, 43, -3, 36, -9, 27, -12], [27, -12, 13, -16, -8, -14.6, -23, -8], [-23, -8, -29, -5.4, -34, -4.6, -38, -4.4]], [[45, 3, 45, 7, 40, 10, 32, 12.6], [32, 12.6, 20, 16.6, 0, 17.4, -17, 12], [-17, 12, -27, 8, -33, 5, -38, 4.4]]]
    .map(list => list.flatMap(c => Array.from({ length: 13 }, (_, i) => { const q = i / 12, p = 1 - q, at = m => p * p * p * c[m] + 3 * p * p * q * c[m + 2] + 3 * p * q * q * c[m + 4] + q * q * q * c[m + 6]; return [at(0), at(1)]; })));
  const lionEdge = (x, low) => { const e = LION_EDGE[low], i = Math.max(1, e.findIndex(p => p[0] <= x)), [x0, y0] = e[i - 1], [x1, y1] = e[i]; return `${x} ${y0 + (y1 - y0) * (x0 - x) / ((x0 - x1) || 1)}`; };
  const LION_BANDS = [36.5, 30, 24, 18.4, 13, 7.4, 2, -3.6, -9, -14.6, -20, -25.4, -30.6].map((x, i) => { const w = i % 2 ? 0.9 : 2.1, a = x - w, b = x + w; return `M ${lionEdge(a + 1, 0)} Q ${a - 1} 0 ${lionEdge(a + 0.6, 1)} L ${lionEdge(x + 0.6, 1)} L ${lionEdge(b + 0.6, 1)} Q ${b - 0.8} 0 ${lionEdge(b + 1, 0)} L ${lionEdge(x + 1, 0)} Z`; }).join(" ");
  function drawLionfish(f, k) {
    f.ph += 0.05 * k;
    // when the diver comes close it stops, turns to face it and spreads its venomous fins: a warning
    const threat = near(f.x, f.cy || f.y, 130 * u) > 0;
    f.flare = (f.flare || 0) + ((threat ? 1 : 0) - (f.flare || 0)) * Math.min(1, 0.06 * k);
    if (Math.abs(f.tx - f.x) < 10 * u) f.tx = Math.max(40 * u, Math.min(W - 40 * u, f.x + (Math.random() - 0.5) * 400 * u));
    const dx = f.tx - f.x;
    f.x += Math.sign(dx) * 0.25 * u * k * (1 - f.flare);
    if (threat) f.dir = Math.sign(diver.x - f.x) || f.dir;
    else if (Math.abs(dx) > 5 * u) f.dir = Math.sign(dx);
    const y = f.y + Math.sin(f.ph * 0.4) * 6 * u, s = f.s, fan = 0.75 + 0.3 * f.flare, spike = 1 + 0.45 * f.flare;
    f.cy = y;
    ctx.save(); ctx.translate(f.x, y); ctx.scale(faceOf(f) * s / 100, s / 100); ctx.lineCap = "round"; ctx.lineJoin = "round";
    const red = sh("#c84a3a"), cream = sh("#f2e6d8"), ray = sh("#b8392c");
    // banded rays: red, with cream rings (drawn as short pieces: a dashed line takes far more time)
    const ringed = (rings, x0, y0, x1, y1, n) => { for (let i = 0; i < n; i++) { const a = (i + 0.55) / n, b = a + 0.36 / n; rings.moveTo(x0 + (x1 - x0) * a, y0 + (y1 - y0) * a); rings.lineTo(x0 + (x1 - x0) * b, y0 + (y1 - y0) * b); } };
    const banded = (path, rings, w) => { ctx.lineWidth = w; ctx.strokeStyle = ray; ctx.stroke(path); if (rings) { ctx.lineCap = "butt"; ctx.strokeStyle = cream; ctx.stroke(rings); ctx.lineCap = "round"; } };
    // a breast fin hangs down and back, clear of the tail: skin between the rays, with the tips sticking out free
    const fanFin = (x, y, far) => {
      const skin = new Path2D(), rays = new Path2D(), rings = far ? null : new Path2D(), from = (far ? 0.95 : 1.3) - f.flare * 0.35, step = 0.15 + f.flare * 0.06;
      for (let i = 0; i < 9; i++) {
        const a = from + i * step + Math.sin(f.ph + i * 0.45 + (far ? 1.6 : 0)) * 0.06, r = (40 + Math.sin(i * 0.42) * 14) * fan * 1.25, c = Math.cos(a), d = Math.sin(a);
        if (i) { const b = a - step / 2; skin.quadraticCurveTo(x + Math.cos(b) * r * 0.62, y + Math.sin(b) * r * 0.62, x + c * r * 0.8, y + d * r * 0.8); } else { skin.moveTo(x + c * 8, y + d * 8); skin.lineTo(x + c * r * 0.8, y + d * r * 0.8); }
        if (i === 8) skin.lineTo(x + c * 8, y + d * 8);
        rays.moveTo(x + c * 13, y + d * 13); rays.lineTo(x + c * r, y + d * r); if (rings) ringed(rings, x + c * 13, y + d * 13, x + c * r, y + d * r, 4);
      }
      skin.closePath();
      fillWith(skin, sca("#dc9678", far ? 0.3 : 0.42)); if (far) ctx.globalAlpha *= 0.4; banded(rays, rings, 1.5); if (far) ctx.globalAlpha /= 0.4;
    };
    fanFin(20, 5, true);
    // the soft fins at the back and the tail
    ctx.save(); ctx.translate(-37, 0); ctx.rotate(Math.sin(f.ph * 1.4) * 0.12); ctx.scale(0.9 + 0.1 * Math.cos(f.ph * 1.4), 1);
    fillWith(P(LION_TAIL), sca("#dc9678", 0.6)); banded(P("M 2 -2 L -23 -10 M 2 -0.6 L -26 -3.4 M 2 0.6 L -26 3.4 M 2 2 L -23 10"), P(LION_TAILRINGS), 1); ctx.restore();
    fillWith(P(LION_SOFT), sca("#dc9678", 0.6));
    // the row of spines, with a strip of skin along their foot
    const spines = new Path2D(), rings = new Path2D(), web = new Path2D(); web.moveTo(26, -8);
    for (let i = 0; i < 11; i++) {
      const x0 = 24 - i * 4, y0 = -11.4 - Math.sin(i * 0.3) * 1.6, len = (24 + Math.sin(i * 0.33 + 0.3) * 13) * spike, lean = (0.12 + i * 0.045) * (1 - f.flare * 0.7) + Math.sin(f.ph * 0.9 - i * 0.55) * 0.07;
      const ex = x0 - Math.sin(lean) * len, ey = y0 - Math.cos(lean) * len;
      spines.moveTo(x0, y0 + 2); spines.lineTo(ex, ey); ringed(rings, x0, y0 + 2, ex, ey, 4); web.lineTo(x0 + (ex - x0) * 0.45, y0 + (ey - y0) * 0.45); web.lineTo(x0 - 2, y0 - len * 0.16);
    }
    web.lineTo(-20, -6); web.closePath(); fillWith(web, sca("#dc9678", 0.5)); banded(spines, rings, 1.7);
    // the head: a feeler over each eye and a beard of skin flaps under the mouth
    const sway = Math.sin(f.ph * 1.3) * 1.4;
    fillWith(P("M 27 -10 C 27 -16 29 -21 33 -24 C 33 -19 33 -14 31.4 -9 Z"), red);
    ctx.strokeStyle = red; ctx.lineWidth = 1.5; ctx.beginPath(); for (const [x, y, l] of [[41, 8, 6], [37, 10, 7.4], [32.6, 11.6, 6]]) { ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 0.6, y + l * 0.6, x - 1 + sway * 0.6, y + l); } ctx.stroke();
    fillWith(P(LION_BODY), cream);
    fillWith(P(LION_BANDS), ray);
    ctx.strokeStyle = "rgba(60,16,12,0.7)"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(44.4, 4.4); ctx.quadraticCurveTo(39.6, 7.6, 34.6, 6.4); ctx.stroke();
    eye(33.6, -4.6, 2.9, "#1a1010");
    fanFin(12, 6);
    ctx.restore();
  }

  // Colour waves roll over the cuttlefish; come too close and it flashes pale and backs away.
  const CUTTLE_MANTLE = "M 46 0 C 46 -16 30 -22 0 -22 C -28 -22 -48 -14 -52 0 C -48 14 -28 22 0 22 C 30 22 46 16 46 0 Z";
  const CUTTLE_HEAD = "M 30 -14 C 42 -15 60 -13 64 -5 L 64 5 C 60 13 42 15 30 14 C 35 6 35 -6 30 -14 Z";
  function drawCuttle(c, k) {
    c.ph += 0.06 * k;
    const p = poke(), d = p.on ? Math.hypot(p.x - c.x, p.y - (c.cy || c.y)) : 1e9;
    if (d < 120 * u && c.flash <= 0) { c.flash = 1; c.tx = c.x + Math.sign(c.x - p.x || 1) * 200 * u; }
    c.flash = Math.max(0, c.flash - 0.012 * k);
    if (Math.abs(c.tx - c.x) < 8 * u) c.tx = Math.max(50 * u, Math.min(W - 50 * u, c.x + (Math.random() - 0.5) * 360 * u));
    c.tx = Math.max(30 * u, Math.min(W - 30 * u, c.tx));
    const dx = c.tx - c.x, back = c.flash > 0.5;
    c.x += Math.sign(dx) * (back ? 1.6 : 0.3) * u * k;
    if (!back && Math.abs(dx) > 5 * u) c.dir = Math.sign(dx); // it backs away without turning round
    const y = c.y + Math.sin(c.ph * 0.3) * 8 * u, s = c.s;
    c.cy = y;
    ctx.save(); ctx.translate(c.x, y); ctx.scale(faceOf(c) * s / 100, s / 100);
    const pale = c.flash > 0.3, skin = sh(pale ? "#ece6dc" : "#a07850"), fin = sh(pale ? "#e2d8ca" : "#c8a888"), face = sh(pale ? "#e4dccf" : "#b08860");
    // the thin fin around the mantle ripples in a wave
    ctx.fillStyle = fin; ctx.beginPath();
    for (let i = 0; i <= 120; i++) {
      const a = (i / 120) * TAU, w = 1 + Math.sin(a * 9 + c.ph * 3) * 0.05;
      const px = Math.cos(a) * 52 * w - 4, py = Math.sin(a) * 26 * w;
      i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
    }
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = skin; ctx.fill(P(CUTTLE_MANTLE));
    ctx.save(); ctx.clip(P(CUTTLE_MANTLE));
    ctx.strokeStyle = pale ? `rgba(40,20,10,${0.5 * c.flash})` : "rgba(60,35,20,0.4)"; ctx.lineWidth = 4; ctx.lineCap = "round";
    for (let i = 0; i < 8; i++) { const px = -48 + ((i * 12 + c.ph * 8) % 96); ctx.beginPath(); ctx.moveTo(px, -22); ctx.quadraticCurveTo(px + 6, 0, px, 22); ctx.stroke(); }
    ctx.fillStyle = "rgba(255,240,220,0.18)"; ctx.beginPath(); ctx.ellipse(0, -8, 36, 6, 0, 0, TAU); ctx.fill();
    ctx.restore();
    // head and the arms held together in a point
    ctx.fillStyle = face; ctx.fill(P(CUTTLE_HEAD));
    ctx.strokeStyle = face; ctx.lineWidth = 4; ctx.lineCap = "round";
    for (let i = 0; i < 4; i++) { const yy = (i - 1.5) * 3.4; ctx.beginPath(); ctx.moveTo(62, yy); ctx.quadraticCurveTo(74, yy + Math.sin(c.ph + i) * 3, 84, yy * 1.6); ctx.stroke(); }
    ctx.fillStyle = "#e8d8a0"; ctx.beginPath(); ctx.arc(52, -5, 5, 0, TAU); ctx.fill();
    ctx.strokeStyle = "#1a1208"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(49, -6); ctx.lineTo(51, -4); ctx.lineTo(52, -5.5); ctx.lineTo(53, -4); ctx.lineTo(55, -6); ctx.stroke();
    ctx.restore();
  }

  // A lobster: a spiny shell with a pointed beak, a segmented tail ending in a fan,
  // and two big claws that open and close in turn.
  const LOB_SHELL = "M 30 -16 C 29 -26 16 -30 2 -29 C -8 -28 -15 -25 -18 -19 L -18 -10 C -10 -6 10 -6 26 -10 C 29 -11.5 30.5 -13.5 30 -16 Z M 28 -22 L 40 -24 L 29 -19 Z";
  const LOB_ABDOMEN = "M -8 -24 C -20 -23.5 -46 -25 -62 -20 L -64 -12 C -48 -10 -30 -9 -10 -10 Z";
  const LOB_TAIL = "M -62 -20 L -82 -30 C -85 -20 -85 -10 -82 -1 L -64 -12 Z";
  const LOB_CLAW = "M 0 -6 C 12 -10 26 -9 34 -5 L 42 -6 C 42 -2 38 2 32 3 C 22 6 10 6 0 6 C -5 5 -5 -5 0 -6 Z";
  const LOB_FINGER = "M 26 -5 C 33 -10 41 -12 47 -10 C 41 -7 33 -4 28 -2 Z";
  function drawLobster(l, k) {
    l.flickCool = (l.flickCool || 0) - k / 60;
    if (l.flickCool <= 0 && near(l.x, sandY(l.x) - l.s * 0.2, 110 * u) > 0) {
      l.flick = 1; l.flickCool = 4; l.dir = Math.sign(diver.x - l.x) || l.dir; // it faces the danger and shoots away backwards
      puff(l.x, sandY(l.x) + 3 * u, 6);
    }
    if (l.flick > 0) {
      l.x -= l.dir * 4.5 * u * l.flick * k; l.flick = Math.max(0, l.flick - 0.05 * k);
      l.x = Math.max(scene.floorL + 30 * u, Math.min(scene.floorR - 30 * u, l.x));
    } else if (l.pause > 0) l.pause -= k / 60;
    else {
      l.x += l.dir * l.speed * u * k; l.leg += 0.25 * k;
      if (Math.random() < 0.003 * k) l.pause = 1 + Math.random() * 3;
      if (Math.random() < 0.0015 * k) l.dir *= -1;
    }
    if (l.x < scene.floorL + 30 * u) l.dir = 1;
    if (l.x > scene.floorR - 30 * u) l.dir = -1;
    const s = l.s, body = sh("#3f62a0"), dark = sh("#2c4272"), light = sh("#7a98c8");
    floorShade(l, l.x, sandY(l.x) + 3 * u, s * 0.5);
    ctx.save(); ctx.translate(l.x, sandY(l.x) + 3 * u); ctx.scale(faceOf(l) * s / 100, s / 100);
    // walking legs
    ctx.strokeStyle = dark; ctx.lineWidth = 2.6; ctx.lineCap = "round"; ctx.lineJoin = "round";
    for (let i = 0; i < 4; i++) { const x0 = 18 - i * 9, sw = Math.sin(l.leg + i) * 4; ctx.beginPath(); ctx.moveTo(x0, -12); ctx.lineTo(x0 + sw + 5, -5); ctx.lineTo(x0 + sw, 0); ctx.stroke(); }
    // the far claw, a shade darker
    const clawAt = (ph, col, dy) => {
      const open = 0.15 + Math.max(0, Math.sin(t * 1.3 + ph)) * 0.35;
      ctx.strokeStyle = col; ctx.lineWidth = 4.5;
      ctx.beginPath(); ctx.moveTo(24, -16 + dy); ctx.quadraticCurveTo(36, -24 + dy, 44, -16 + dy); ctx.stroke();
      ctx.save(); ctx.translate(44, -16 + dy); ctx.rotate(-0.1);
      ctx.fillStyle = col; ctx.fill(P(LOB_CLAW));
      ctx.save(); ctx.translate(28, -3); ctx.rotate(-open); ctx.translate(-28, 3); ctx.fill(P(LOB_FINGER)); ctx.restore();
      ctx.restore();
    };
    clawAt(1.5, dark, -3);
    ctx.fillStyle = body;
    ctx.fill(P(LOB_TAIL)); ctx.fill(P(LOB_ABDOMEN)); ctx.fill(P(LOB_SHELL));
    ctx.strokeStyle = dark; ctx.lineWidth = 1.2;
    ctx.beginPath(); for (const sx of [-26, -36, -45, -54]) { ctx.moveTo(sx, -23.6 + (sx + 26) * -0.06); ctx.lineTo(sx + 1, -10.6); } ctx.moveTo(-64, -16); ctx.lineTo(-80, -20); ctx.moveTo(-64, -14); ctx.lineTo(-81, -9); ctx.stroke();
    ctx.fillStyle = light; ctx.beginPath(); ctx.ellipse(8, -24, 14, 2.6, -0.05, 0, TAU); ctx.fill();
    clawAt(0, body, 2);
    // long antennae, eye on a stalk
    ctx.strokeStyle = sh("#a05a3a"); ctx.lineWidth = 1.2;
    for (const a of [0, 1]) { ctx.beginPath(); ctx.moveTo(30, -24); ctx.quadraticCurveTo(60, -55 - a * 10 + Math.sin(t * 2 + a) * 5, 90 + a * 10, -30 - a * 15); ctx.stroke(); }
    ctx.strokeStyle = body; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(23.5, -22); ctx.lineTo(25.6, -27); ctx.stroke();
    eye(26, -28, 2.4, "#0e0e10");
    ctx.restore();
  }

  // The nautilus swims shell first, its tentacles trailing behind.
  // Seen with the opening of the shell to the right; 100 units is n.s.
  const NAUT_SHELL = "M 44 44 C 28 60 2 67 -22 60 C -52 50 -68 22 -64 -8 C -60 -42 -30 -66 6 -65 C 34 -63 54 -46 60 -22 C 50 -14 44 -4 43 10 C 42 22 43 34 44 44 Z";
  const NAUT_BANDS = Array.from({ length: 8 }, (_, i) => { const a = -Math.PI * 1.06 + i * 0.3, at = (q, r) => `${(Math.cos(q) * r).toFixed(1)} ${(Math.sin(q) * r).toFixed(1)}`; return `M ${at(a + 0.1, 27)} Q ${at(a - 0.05, 48)} ${at(a + 0.12, 74)} L ${at(a + 0.29, 74)} Q ${at(a + 0.16, 50)} ${at(a + 0.1, 27)} Z`; }).join(" ");
  const NAUT_HOOD = "M 38 -48 C 54 -50 74 -38 84 -20 C 86 -14 82 -10 76 -9 C 64 -6 52 -4 40 2 Z";
  function drawNautilus(n, k) {
    n.ph += 0.04 * k;
    // it pumps itself along: at every puff of water it jerks ahead and its shell rocks
    const puffing = Math.max(0, Math.sin(n.ph * 1.6)) ** 3;
    n.x += n.dir * (0.18 + 0.56 * puffing) * u * k;
    if (n.x < 30 * u) n.dir = 1;
    if (n.x > W - 30 * u) n.dir = -1;
    const y = n.y + Math.sin(n.ph * 0.5) * 20 * u, s = n.s;
    n.cy = y;
    ctx.save(); ctx.translate(n.x, y); ctx.scale(-faceOf(n) * s / 100, s / 100); ctx.rotate(Math.sin(n.ph * 1.6 - 0.9) * 0.1);
    const skin = sh("#e8c8a8"), brown = sh("#b07858"), cream = sh("#f2e8d8");
    // the funnel it blows through, then the arms: they are drawn together by the puff and spread again
    fillWith(P("M 38 26 C 52 27 62 33 67 41 C 68 45 64 49 60 47 C 54 43 46 42 38 42 Z"), brown);
    ctx.strokeStyle = skin; ctx.lineCap = "round"; ctx.lineWidth = 5; ctx.beginPath();
    for (let i = 0; i < 9; i++) { const q = (i - 4) / 4, sp = 1.25 - 0.55 * puffing, l = 100 + (i % 3) * 9 + puffing * 8; ctx.moveTo(54, 10 + q * 14); ctx.quadraticCurveTo(80, 10 + q * 22 * sp + Math.sin(n.ph * 2 + i) * 5, l, 12 + q * 30 * sp + Math.sin(n.ph * 2 - 0.8 + i) * 6); }
    ctx.stroke();
    fillWith(P("M 36 -34 C 60 -30 74 -12 74 8 C 72 24 60 34 40 38 Z"), skin);
    fillWith(P(NAUT_HOOD), brown);
    // a big eye without a lens: a pale ball with a hole in it
    ctx.fillStyle = cream; ctx.beginPath(); ctx.arc(58, 8, 9.4, 0, TAU); ctx.fill(); eye(59.4, 8, 5, "#151010");
    fillWith(P(NAUT_SHELL), cream);
    paintInside(P(NAUT_SHELL), sh("#b0603a"), P(NAUT_BANDS));
    // the hollow in the middle of the coil
    ctx.strokeStyle = sh("#c8b8a0"); ctx.lineWidth = 4; ctx.stroke(P("M 43 14 C 34 30 4 34 -8 18 C -18 2 -4 -16 12 -12 C 24 -8 24 8 12 10 C 5 10 3 4 7 1"));
    ctx.restore();
  }

  // A giant isopod: a woodlouse the size of a cat. Seven broad plates overlap like roof tiles, then come the narrow
  // ones of the tail and a wide tail shield. A wave runs through its legs; when the diver comes close it ducks down.
  const ISO_HEAD = "M 28 -23 C 36 -22 44 -17 46 -10 C 46 -6 43 -4 38 -3 L 27 -3 Z";
  const ISO_TAIL = "M -30 -20 C -42 -20 -53 -14 -59 -5 L -56 -4.6 L -56 -2.2 L -52.6 -2.6 L -52 0 L -48 -1.2 C -42 0 -36 -0.5 -30 -1 Z";
  const ISO_BACK = "M 7.3 -20.5 C 6.4 -24.5 4.6 -27.4 2 -29 L -9 -29 L -8.6 -21.5 Z";
  const ISO_EDGE = "M -9.2 -28.6 C -8.6 -18 -8.8 -8 -11.4 2.2";
  const ISO_PLATE = "M 9 -2 C 9 -15 7 -25 2 -29 L -9 -29 C -8 -18 -8 -9 -11 3 C -4 4 5 3 9 -2 Z";
  // x, height and slope of the seven plates, and of the four narrow ones behind them
  const ISO_PLATES = [[-20, 0.82, -0.13], [-11.5, 0.9, -0.1], [-2.5, 0.96, -0.05], [6.5, 0.98, 0.01], [15.5, 0.97, 0.05], [24, 0.91, 0.1], [32, 0.82, 0.16]];
  function drawIsopod(o, k) {
    const s = o.s, scared = k > 0 && near(o.x, sandY(o.x) - s * 0.2, 110 * u) > 0;
    o.duck = (o.duck || 0) + ((scared ? 1 : 0) - (o.duck || 0)) * Math.min(1, 0.06 * k);
    const go = 1 - o.duck;
    o.x += o.dir * o.speed * u * k * go; o.leg += 0.16 * k * go;
    if (o.x < scene.floorL + 20 * u) o.dir = 1;
    if (o.x > scene.floorR - 20 * u) o.dir = -1;
    const y = sandY(o.x) + 4 * u;
    floorShade(o, o.x, y, s * 0.55);
    ctx.save(); ctx.translate(o.x, y); ctx.scale(faceOf(o) * s / 100, s / 100);
    const body = sh("#b8a8b8"), mid = sh("#a898a8"), dark = sh("#857585"), limb = sh("#8a7a8a");
    const stand = 7 * go;
    // seven legs on the side we see: each lifts, swings forward and pushes back, one after the other
    ctx.strokeStyle = limb; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath();
    for (let i = 0; i < 7; i++) { const a = o.leg - i * 0.9, x = -19 + i * 8.6, fx = x + Math.cos(a) * 4.5 * go, up = Math.max(0, -Math.sin(a)) * 4 * go; ctx.moveTo(x, -stand - 3); ctx.lineTo(x + 3 + Math.cos(a) * 2 * go, -stand * 0.55 - up * 0.6); ctx.lineTo(fx, -up); }
    ctx.stroke();
    ctx.translate(0, -stand);
    // two short feelers and a long one, which taps the ground
    ctx.strokeStyle = limb; ctx.lineWidth = 1.6; const tap = Math.sin(o.leg * 0.5) * 3 * go;
    ctx.beginPath(); ctx.moveTo(43, -13); ctx.quadraticCurveTo(54, -24 + tap + o.duck * 6, 66 - o.duck * 18, -9 + tap * 1.5 + o.duck * 5); ctx.moveTo(44, -10); ctx.quadraticCurveTo(50, -13, 54 - o.duck * 6, -7 + tap * 0.4); ctx.stroke();
    fillWith(P(ISO_TAIL), mid);
    ctx.strokeStyle = dark; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(-33, -13); ctx.lineTo(-49, -5.5); ctx.stroke(); ctx.lineWidth = 1.7; ctx.lineCap = "butt";
    // from tail to head every plate lies over the one behind it, with a dark edge where it overlaps
    // the head stands behind the first plate
    fillWith(P(ISO_HEAD), mid);
    for (let i = -4; i < 7; i++) {
      const tail = i < 0, [x, h, slope] = tail ? [-19.8 + i * 3.8, 0.8 + i * 0.045, -0.16] : ISO_PLATES[i];
      ctx.save(); ctx.translate(x, Math.sin(o.leg - i * 0.9) * 0.9 * go); ctx.rotate(slope); ctx.scale(tail ? 0.62 : 1, h);
      fillWith(P(ISO_PLATE), body); fillWith(P(ISO_BACK), "rgba(60,40,62,0.16)"); ctx.stroke(P(ISO_EDGE)); ctx.restore();
    }
    // the wide eye of a deep-sea animal
    ctx.fillStyle = "#1a141a"; ctx.beginPath(); ctx.moveTo(37.5, -17.5); ctx.quadraticCurveTo(43, -16.5, 44.5, -11.5); ctx.quadraticCurveTo(39, -11.5, 37.5, -17.5); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.7)"; ctx.beginPath(); ctx.arc(40.3, -15.2, 0.9, 0, TAU); ctx.fill();
    ctx.restore();
  }

  // A leafy seadragon drifts by like a loose piece of seaweed.
  function drawDragon(d, k) {
    d.ph += 0.03 * k;
    d.x += d.dir * 0.12 * u * k;
    if (d.x < 40 * u) d.dir = 1;
    if (d.x > W - 40 * u) d.dir = -1;
    const y = d.y + Math.sin(d.ph * 0.6) * 10 * u, s = d.s, body = sh("#d8a040"), leaf = sh("#9aa040");
    d.cy = y;
    ctx.save(); ctx.translate(d.x, y); ctx.scale(faceOf(d), 1); ctx.rotate(Math.sin(d.ph * 0.5) * 0.06);
    const pts = [];
    for (let i = 0; i <= 12; i++) { const f = i / 12; pts.push([s * (0.5 - f), Math.sin(f * 3 + 0.4) * s * 0.2 + f * f * s * 0.2]); } // an S-curve: the neck bends like a seahorse's
    ctx.fillStyle = leaf;
    // leafy lobes on the neck, the back, the belly and the tail; smaller ones at both ends
    for (const i of [1, 2, 4, 6, 8, 10, 11]) {
      const [x, yy] = pts[i], ls = i === 1 || i === 11 ? 0.6 : 1;
      for (const side of [-1, 1]) {
        ctx.save(); ctx.translate(x, yy); ctx.rotate(side * (1.2 + Math.sin(d.ph * 2 + i) * 0.15) - 0.3);
        ctx.beginPath(); ctx.ellipse(s * 0.12 * ls, 0, s * 0.13 * ls, s * 0.04 * ls, 0, 0, TAU); ctx.fill();
        ctx.beginPath(); ctx.ellipse(s * 0.2 * ls, s * 0.03 * ls, s * 0.07 * ls, s * 0.03 * ls, 0.5, 0, TAU); ctx.fill();
        ctx.restore();
      }
    }
    ctx.strokeStyle = body; ctx.lineCap = "round";
    ctx.fillStyle = body; taperPath(pts, pts.map((_, i) => s * (0.055 - i * 0.0035)), 2); ctx.fill();
    ctx.lineWidth = s * 0.035; ctx.beginPath(); ctx.moveTo(s * 0.5, pts[0][1]); ctx.lineTo(s * 0.78, pts[0][1] + s * 0.04); ctx.stroke();
    eye(s * 0.47, pts[0][1] - s * 0.02, s * 0.02, "#1a1208");
    ctx.restore();
  }

  function drawMoreFloor(k) {
    const S = scene;
    for (const c of S.cassio) shinyDraw(c, () => drawCassio(c, k));
    for (const o of S.isopods) shinyDraw(o, () => drawIsopod(o, k));
    for (const l of S.lobsters) shinyDraw(l, () => drawLobster(l, k));
  }
  function drawMoreMid(k) {
    const S = scene;
    if (S.dragon) shinyDraw(S.dragon, () => drawDragon(S.dragon, k));
    if (S.lionfish) shinyDraw(S.lionfish, () => drawLionfish(S.lionfish, k));
    if (S.cuttle) shinyDraw(S.cuttle, () => drawCuttle(S.cuttle, k));
    if (S.nautilus) shinyDraw(S.nautilus, () => drawNautilus(S.nautilus, k));
  }

  // ---- visitors -----------------------------------------------------------
  // A manatee: a plump body that runs into a round paddle, a square bristly snout and flippers with small nails.
  const MAN_BODY = "M 52 5 C 52.6 -1 49 -6 41 -8 C 32 -14 18 -17 0 -17 C -20 -17 -36 -9 -48 -3.6 L -48 4.6 C -36 10 -20 16.6 2 17 C 18 17 28 15 36 13.6 C 45 15 51.6 12 52 5 Z";
  const MAN_TAIL = "M 6 -5 C -4 -5 -8 -11 -17 -11 C -25 -11 -29.5 -6 -29.5 0 C -29.5 6 -25 11 -17 11 C -8 11 -4 5 6 5 Z";
  const MAN_FLIP = "M -4 -2 C -5 6 -4 13 -1 17 C 2 19.5 6 17 5.6 12 C 5.4 7 5 3 4 -2 Z";
  // the pale belly, the algae on its back and the darker snout share their outer edge with the body
  const MAN_BELLY = "M -48 4.6 C -36 10 -20 16.6 2 17 C 18 17 28 15 36 13.6 C 38.4 14 40.8 14 42.9 13.7 C 34 9 18 7.6 4 7.4 C -16 7.4 -34 6.4 -48 4.6 Z";
  const MAN_ALGAE = "M 25.90 -14.28 C 18.59 -16.09 9.90 -17.00 0.00 -17.00 C -9.00 -17.00 -17.19 -15.38 -24.57 -13.11 C -14 -10 10 -10.4 25.90 -14.28 Z";
  const MAN_SNOUT = "M 47.22 12.45 C 50.05 11.00 51.80 8.50 52.00 5.00 C 52.33 1.70 51.39 -1.30 49.15 -3.66 C 44 0 42 7 47.22 12.45 Z";
  function drawManatee(v) {
    const L = v.size, skin = sh("#8a8a80"), dark = sh("#5a5a52");
    // the paddle sweeps up and down, and the back half of the body goes along
    const beat = tailBeat(10, -46, Math.sin(v.ph * 2) * 6), body = bendP(MAN_BODY, beat.at);
    ctx.save(); ctx.translate(v.x, v.y + v.yOff); ctx.scale(faceOf(v) * L / 100, L / 100); ctx.rotate(Math.sin(v.ph) * 0.03);
    ctx.save(); ctx.translate(-45, beat.at(-45)); ctx.rotate(beat.turn - Math.cos(v.ph * 2) * 0.14); fillWith(P(MAN_TAIL), skin); ctx.restore();
    const flip = (x, y, turn) => { ctx.save(); ctx.translate(x, y); ctx.rotate(turn); fillWith(P(MAN_FLIP), skin); };
    flip(30, 10, 0.2 + Math.sin(v.ph * 2 + 0.8) * 0.3); fillWith(P(MAN_FLIP), "rgba(0,0,0,0.2)"); ctx.restore();
    fillWith(body, skin);
    fillWith(bendP(MAN_BELLY, beat.at), "rgba(255,255,255,0.15)");
    fillWith(bendP(MAN_ALGAE, beat.at), "rgba(90,130,60,0.35)");
    ctx.save(); ctx.globalAlpha *= 0.55; fillWith(P(MAN_SNOUT), dark); ctx.restore();
    // the scars, the folds in the neck and round the snout, the mouth, the nostril and the bristles
    ctx.strokeStyle = dark; ctx.lineCap = "round"; ctx.lineWidth = 0.9;
    ctx.stroke(P("M -10 -14.6 L -7 -11.6 M -2 -14.6 L 1 -11.6 M 6 -14.6 L 9 -11.6 M 29 -6 Q 26 1 28.6 8 M 43.4 2 Q 41.4 6 43.4 10 M 50.6 10 Q 46 11.6 42.4 10.4"));
    ctx.fillStyle = "#23231e"; ctx.beginPath(); ctx.ellipse(48.6, -2.2, 1.1, 0.8, 0.5, 0, TAU); ctx.fill();
    ctx.strokeStyle = "rgba(240,240,225,0.55)"; ctx.lineWidth = 0.5; ctx.stroke(P("M 48.6 3 L 53 4 M 50.2 4.4 L 54.4 5.8 M 48.6 5.8 L 53 7.6 M 50.2 7.2 L 54.4 9.4"));
    eye(38.6, -2.6, 1.5, "#23231e");
    // the near flipper, with nails at its tip
    flip(23, 11, 0.45 + Math.sin(v.ph * 2) * 0.35);
    ctx.fillStyle = "rgba(0,0,0,0.1)"; ctx.fill(P(MAN_FLIP));
    ctx.strokeStyle = "rgba(245,240,225,0.6)"; ctx.lineWidth = 1.4; ctx.stroke(P("M 0.4 16.3 L 0.5 16.6 M 2.6 16.9 L 2.6 17.2 M 4.4 15.5 L 4.3 15.8")); ctx.restore();
    ctx.restore();
  }

  // An orca: a tall dorsal fin standing up from the middle of the back, a grey saddle behind it,
  // the white eye patch with the eye just in front of it, white chin and belly with the white flank sweep, and round paddle flippers.
  const ORCA_BODY = "M 50 2 C 49 -6 44 -11 34 -13.5 C 14 -16.5 -14 -13 -32 -6 C -40 -3 -46 -1 -48 0 C -42 3 -32 6 -12 9.5 C 12 13 38 11 47 7 C 50 5.5 50 3.5 50 2 Z";
  const ORCA_FIN = "M 10 -10 C 7 -24 3 -32 -1 -39 C -3 -30 -8 -18 -19 -7 Z";
  const ORCA_SADDLE = "M -9 -17 C -19 -17 -30 -12 -36 -4.6 C -28 -5.6 -19 -6.4 -14 -8 C -10 -9.5 -9 -12 -9 -17 Z";
  // chin, belly and flank sweep in one piece; its lower edge is that of the body
  const ORCA_BELLY = "M 50 2 C 46 3.2 41 3 36 4 C 28 5.6 18 6.6 8 6 C -4 5 -12 1.5 -17.5 -2 C -21 -4.5 -25.5 -4 -23 -1.5 C -17 4 -8 9 6.08 11.15 C 23.94 11.875 40.25 10 47 7 C 50 5.5 50 3.5 50 2 Z";
  const ORCA_FLIPPER = "M -3 1 C -1 -3 3 -2 4 3 C 5.6 8 6 13 3 16 C 0 18.5 -4.5 16.5 -4.5 10.5 C -4.5 6 -4 3 -3 1 Z";
  const ORCA_FLUKE = "M 2 0 C -4 -3 -9 -7 -14 -10 C -12 -4 -11 -1 -11 0 C -11 1 -12 4 -14 10 C -9 7 -4 3 2 0 Z";
  function drawOrca(v) {
    const L = v.size, black = sh("#14181c"), white = sh("#f0f0ea");
    ctx.save(); ctx.translate(v.x, v.y + v.yOff); ctx.scale(faceOf(v) * L / 100, L / 100); ctx.rotate(Math.sin(v.ph) * 0.03);
    const beat = tailBeat(10, -47, Math.sin(v.ph * 2) * 6), body = bendP(ORCA_BODY, beat.at);
    flukeAt(P(ORCA_FLUKE), black, beat, v.ph * 2, -46);
    fillWith(bendP(ORCA_FIN, beat.at), black); fillWith(body, black);
    fillWith(bendP(ORCA_BELLY, beat.at), white);
    ctx.beginPath(); ctx.ellipse(28.4, -6.5, 6.5, 2.4, -0.18, 0, TAU); ctx.fill();
    paintInside(body, sh("#9aa2a8"), bendP(ORCA_SADDLE, beat.at));
    ctx.fillStyle = black;
    ctx.save(); ctx.translate(26, 7); ctx.rotate(0.55 + Math.sin(v.ph * 1.5) * 0.15); ctx.fill(P(ORCA_FLIPPER)); ctx.restore();
    ctx.fillStyle = "rgba(255,255,255,0.2)"; ctx.beginPath(); ctx.arc(37.6, -3.6, 1.8, 0, TAU); ctx.fill();
    eye(37.6, -3.6, 1.2, "#0a0c0e");
    ctx.restore();
  }

  // A scalloped hammerhead: the hammer is as wide as a wing and seen at a slant, with the near tip towards us and its eye on the end.
  const HAMMER = {
    dorsal: "M 13 -7 C 9 -15 3 -25 -7 -30 C -3 -21 -3 -13 -8 -5 Z", second: "M -18 -3 C -21 -8 -25 -11.6 -30 -12.4 C -28.6 -8.6 -28.6 -5 -30 -1.6 Z",
    tail: "M 5 -1.5 C -2 -4 -12 -13 -22 -21 C -17 -11 -11 -4 -9.4 -0.4 C -10 4 -12 8 -14.6 11 C -8 8 -2 3.4 5 1.5 Z", eye: null, gills: [23.6, 21.4, 19.2, 17, 14.8],
  };
  const HAM_FAR = "M 37 -3 C 40 -7 42.6 -12 46.6 -14 C 50 -15 52.6 -12.6 51.6 -9 L 49.6 0 L 38 2 Z", HAM_NEAR = "M 33 -6 C 40 -6.6 48 -5.6 51 -2.4 C 53.6 1.6 52 8 50.6 13.4 C 49.4 17.4 43 17.6 41.8 13.8 C 41 9.4 39.4 5.6 36 3.6 C 33 2.2 29 1.8 24 2.2 C 26 -1 28 -4.6 33 -6 Z";
  function drawHammerhead(v) {
    const L = v.size, skin = sh("#7a8a94"), belly = sh("#d8dde0"), dark = sh("#4a5862");
    ctx.save(); ctx.translate(v.x, v.y + v.yOff); ctx.scale(faceOf(v), 1); ctx.rotate(Math.sin(v.ph) * 0.02);
    sharkForm(L, skin, belly, v.ph, HAMMER);
    // it swings its hammer from side to side as it searches, so it gets wider and narrower
    ctx.scale(L / 100, L / 100); ctx.translate(42, 0); ctx.scale(1, 1 + Math.sin(v.ph * 2 + 0.8) * 0.07); ctx.translate(-42, 0);
    fillWith(P(HAM_FAR), dark);
    fillWith(P(HAM_NEAR), skin);
    fillWith(P("M 33 -6 C 40 -6.6 48 -5.6 51 -2.4 C 45 -4.6 38 -5.1 30.4 -5.2 Z"), "rgba(0,0,0,0.13)");
    // the paler front edge, and the mouth far back under the head
    fillWith(P("M 51 -2.4 C 53.6 1.6 52 8 50.6 13.4 C 50.24 14.60 49.41 15.46 48.40 15.97 C 49.8 10 50.6 3 49 -3.8 Z"), "rgba(255,255,255,0.16)");
    ctx.strokeStyle = dark; ctx.lineWidth = 0.8; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(39.4, 5.6); ctx.quadraticCurveTo(36.6, 3.8, 33, 4.2); ctx.stroke();
    eye(46.4, 13.4, 1.5, "#0b0f12");
    ctx.restore();
  }

  function drawSunfish(v) {
    const L = v.size, skin = sh("#9aa4ae"), dark = sh("#6a747e"), light = sh("#c8d0d6"), flap = Math.sin(v.ph * 2.5) * 0.35;
    ctx.save(); ctx.translate(v.x, v.y + v.yOff); ctx.scale(faceOf(v), 1); ctx.rotate(Math.sin(v.ph) * 0.06);
    ctx.fillStyle = dark;
    // tall fins above and below beat from side to side
    ctx.save(); ctx.translate(-L * 0.12, -L * 0.3); ctx.rotate(-0.25 + flap); ctx.beginPath(); ctx.moveTo(-L * 0.06, L * 0.12); ctx.lineTo(-L * 0.09, L * 0.02); ctx.quadraticCurveTo(0, -L * 0.46, L * 0.09, L * 0.02); ctx.lineTo(L * 0.06, L * 0.12); ctx.fill(); ctx.restore();
    ctx.save(); ctx.translate(-L * 0.12, L * 0.3); ctx.rotate(0.25 - flap); ctx.beginPath(); ctx.moveTo(-L * 0.06, -L * 0.12); ctx.lineTo(-L * 0.09, -L * 0.02); ctx.quadraticCurveTo(0, L * 0.46, L * 0.09, -L * 0.02); ctx.lineTo(L * 0.06, -L * 0.12); ctx.fill(); ctx.restore();
    ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(0, 0, L * 0.35, L * 0.33, 0, 0, TAU); ctx.fill();
    // instead of a tail it has a frilly edge
    ctx.fillStyle = dark; ctx.beginPath();
    for (let i = 0; i <= 8; i++) { const a = Math.PI * 0.7 + i * (Math.PI * 0.6 / 8), r = L * (0.35 + (i % 2) * 0.05); ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = light; ctx.beginPath(); ctx.ellipse(L * 0.05, L * 0.1, L * 0.22, L * 0.15, 0, 0, TAU); ctx.fill();
    eye(L * 0.22, -L * 0.06, L * 0.03, "#1a1e22");
    ctx.fillStyle = dark; ctx.beginPath(); ctx.arc(L * 0.33, L * 0.04, L * 0.025, 0, TAU); ctx.fill();
    ctx.save(); ctx.translate(L * 0.12, L * 0.03); ctx.rotate(flap); ctx.beginPath(); ctx.ellipse(0, 0, L * 0.06, L * 0.025, 0.3, 0, TAU); ctx.fill(); ctx.restore();
    ctx.restore();
  }

  // A beluga: white, with a round melon and no dorsal fin. Unlike most whales it can turn its head, so it nods as it swims.
  const BEL_BODY = "M 50 3 C 50 -12 38 -17 28 -12.5 C 10 -15 -25 -10 -46 -1.6 L -46 1.6 C -27 7 -8 12.6 10 13 C 36 13.6 48 10 50 3 Z";
  const BEL_FLUKE = "M 5 -2 C -3 -3 -9 -7 -14 -10 C -11 -4 -11 4 -14 10 C -9 7 -3 3 5 2 Z";
  const BEL_FLIP = "M -3.6 0 C -4.4 -3.4 3.4 -3.6 3.8 0 C 4.6 4 6 7 4.6 10.6 C 3.6 14 0 15 -2.4 12.6 C -4.6 10 -3.4 4 -3.6 0 Z";
  function drawBeluga(v) {
    const L = v.size, skin = sh("#eef2f2"), shade = sh("#c8d2d6"), line = sh("#8a9498");
    const beat = tailBeat(12, -46, Math.sin(v.ph * 2) * 6.5), nod = Math.sin(v.ph * 0.9) * 0.13;
    const lift = x => beat.at(x) + (x > 16 ? nod * (x - 16) * smooth01(Math.min(1, (x - 16) / 14)) : 0), body = bendP(BEL_BODY, lift);
    ctx.save(); ctx.translate(v.x, v.y + v.yOff); ctx.scale(faceOf(v) * L / 100, L / 100); ctx.rotate(Math.sin(v.ph) * 0.04);
    ctx.save(); ctx.translate(-45, lift(-45)); ctx.rotate(beat.turn - Math.cos(v.ph * 2) * 0.18); fillWith(P(BEL_FLUKE), skin); ctx.restore();
    const flip = (x, y, turn, far) => { ctx.save(); ctx.translate(x, y); ctx.rotate(turn); fillWith(P(BEL_FLIP), shade); if (far) fillWith(P(BEL_FLIP), "rgba(40,70,90,0.22)"); ctx.restore(); };
    flip(30, 8, -0.1 + Math.sin(v.ph * 1.5 + 0.7) * 0.2, true);
    fillWith(body, skin);
    // the shade under it follows the line of the belly, and a crease shows where the neck turns
    paintInside(body, shade, bendP("M 52 9 C 34 9.6 0 9 -46 1.8 L -46 24 L 52 24 Z", lift));
    ctx.lineCap = "round"; ctx.strokeStyle = shade; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(25, -9 + lift(25)); ctx.quadraticCurveTo(21.6, -4, 23.4, 2); ctx.stroke();
    ctx.save(); ctx.translate(33, lift(33)); ctx.rotate(nod * 1.2); ctx.translate(-33, 0);
    ctx.strokeStyle = line; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(48.4, 4.4); ctx.quadraticCurveTo(42, 8, 36, 4.6); ctx.stroke();
    eye(34, -2.4, 1.6, "#20282c"); ctx.restore();
    flip(19, 9, 0.75 + Math.sin(v.ph * 1.5) * 0.25);
    ctx.restore();
  }

  Object.assign(VISITOR_DRAW, { manatee: drawManatee, orca: drawOrca, hammerhead: drawHammerhead, sunfish: drawSunfish, beluga: drawBeluga });
  Object.assign(VISITOR_SPEED, { manatee: 0.4, orca: 1.4, hammerhead: 1.0, sunfish: 0.35, beluga: 0.7 });
  Object.assign(VISITOR_PHASE, { manatee: 0.02, orca: 0.03, hammerhead: 0.05, sunfish: 0.03, beluga: 0.03 });
  Object.assign(VISITOR_SIZE, {
    manatee: () => (130 + Math.random() * 40) * u, orca: () => (300 + Math.random() * 80) * u, hammerhead: () => (150 + Math.random() * 60) * u,
    sunfish: () => (90 + Math.random() * 40) * u, beluga: () => (120 + Math.random() * 40) * u,
  });

  // ---- the giant squid ---------------------------------------------------------
  // It swims across the deep sea tail first, with its arms and two long hunting tentacles trailing behind.
  function updateAndDrawGiant(k, dtSec) {
    const G = scene.giant;
    if (!G.active) {
      G.timer -= dtSec;
      if (G.timer <= 0) {
        if (!claim(16)) { G.timer = 8 + Math.random() * 10; return; }
        G.active = true; G.dir = Math.random() < 0.5 ? 1 : -1; G.L = Math.min(W * 0.8, 620 * u);
        G.x = G.dir > 0 ? -G.L * 0.6 : W + G.L * 0.6; G.y0 = H * (0.35 + Math.random() * 0.25); G.y = G.y0; G.ph = 0;
        sfxRumble(0.4);
        watch("giant", () => G.active ? [[G.x, G.y], [G.x - G.dir * G.L * 0.3, G.y]] : null, 40 * u);
      }
      return;
    }
    G.ph += 0.03 * k;
    const surge = Math.max(0, Math.sin(G.ph * 2));
    G.x += G.dir * (0.7 + 2.2 * surge) * u * k;
    G.y = G.y0 + Math.sin(G.ph * 0.7) * 14 * u;
    drawGiantSquid(G.x, G.y, faceOf(G), G.L, G.ph);
    const back = G.x - G.dir * G.L * 0.95;
    if (G.dir > 0 ? back > W + 20 * u : back < -20 * u) {
      if (G.shiny) G.dir *= -1;
      else { G.active = false; G.timer = 40 + Math.random() * 40; }
    }
  }

  function drawGiantSquid(x, y, dir, L, ph) {
    const body = sh("#8a2e2a"), dark = sh("#5a1a18"), light = sh("#c86a5a"), pulse = 1 + Math.sin(ph * 2) * 0.07;
    ctx.save(); ctx.translate(x, y); ctx.scale(dir, 1);
    ctx.strokeStyle = body; ctx.lineCap = "round";
    // two long hunting tentacles with clubs at the end
    for (const sd of [-1, 1]) {
      const ey = sd * L * 0.05 + Math.sin(ph * 1.6 + sd) * L * 0.06;
      ctx.lineWidth = L * 0.011;
      ctx.beginPath(); ctx.moveTo(-L * 0.08, sd * L * 0.02);
      ctx.bezierCurveTo(-L * 0.4, sd * L * 0.06 + Math.sin(ph + sd) * L * 0.05, -L * 0.7, sd * L * 0.02 + Math.sin(ph * 1.3 + sd) * L * 0.07, -L * 0.92, ey); ctx.stroke();
      ctx.fillStyle = body; ctx.beginPath(); ctx.ellipse(-L * 0.92, ey, L * 0.05, L * 0.017, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = light; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(-L * (0.89 + i * 0.018), ey + L * 0.006, L * 0.004, 0, TAU); ctx.fill(); }
    }
    // eight arms, thick at the base and waving
    for (let i = 0; i < 8; i++) {
      const off = (i - 3.5) * L * 0.011;
      ctx.lineWidth = L * (0.024 - (i % 2) * 0.005);
      ctx.beginPath(); ctx.moveTo(-L * 0.06, off);
      ctx.quadraticCurveTo(-L * 0.25, off * 1.8 + Math.sin(ph * 1.5 + i) * L * 0.04, -L * (0.42 + (i % 3) * 0.03), off * 2.6 + Math.sin(ph * 2 + i) * L * 0.05);
      ctx.stroke();
    }
    // head with the biggest eye in the animal world
    ctx.fillStyle = body;
    ctx.beginPath(); ctx.ellipse(-L * 0.02, 0, L * 0.075, L * 0.058, 0, 0, TAU); ctx.fill();
    // the long mantle; it squeezes to push water out and shoot forward
    ctx.beginPath(); ctx.moveTo(-L * 0.02, -L * 0.05); ctx.bezierCurveTo(L * 0.08, -L * 0.075 * pulse, L * 0.34, -L * 0.075 * pulse, L * 0.56, 0); ctx.bezierCurveTo(L * 0.34, L * 0.075 * pulse, L * 0.08, L * 0.075 * pulse, -L * 0.02, L * 0.05); ctx.closePath(); ctx.fill();
    ctx.fillStyle = dark;
    ctx.beginPath(); ctx.moveTo(L * 0.36, 0); ctx.lineTo(L * 0.5, -L * 0.075); ctx.lineTo(L * 0.57, 0); ctx.lineTo(L * 0.5, L * 0.075); ctx.closePath(); ctx.fill();
    ctx.fillStyle = light;
    for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.arc(L * (0.05 + ((i * 0.037) % 0.42)), ((i * 7) % 5 - 2) * L * 0.012, L * 0.006, 0, TAU); ctx.fill(); }
    ctx.fillStyle = "#f2e8c8"; ctx.beginPath(); ctx.arc(-L * 0.025, -L * 0.02, L * 0.024, 0, TAU); ctx.fill();
    eye(-L * 0.03, -L * 0.02, L * 0.014, "#0a0a0a");
    ctx.restore();
  }

  // A swarm of jellyfish is not all one colour: some are a little warmer and some a little cooler.
  function jellyTints(col) {
    const c = col.split(",").map(Number), mix = (to, f) => c.map((v, i) => Math.round(v + (to[i] - v) * f)).join(",");
    return [col, mix([255, 150, 190], 0.4), mix([150, 170, 255], 0.4)];
  }
  // Halfway across, the swarm draws together and a wave of beats runs through it. Then it loosens again.
  function gatherBloom(B, k) {
    const L = (B.list || []).filter(j => j.bloom && !j.shiny && j.x > -W * 0.3 && j.x < W * 1.3);
    if (L.length < 3) return;
    let cx = 0, cy = 0;
    for (const j of L) { cx += j.x / L.length; cy += j.y / L.length; }
    const g = smooth(Math.max(0, 1 - Math.abs(cx - W / 2) / (W * 0.5)));
    if (g <= 0) return;
    B.beat = (B.beat || 0) + 0.032 * k;
    for (const j of L) {
      j.x += (cx - j.x) * 0.005 * g * k; j.y += (cy - j.y) * 0.004 * g * k;
      j.ph += Math.sin(B.beat - j.x / (90 * u) * j.bloom - j.ph) * 0.03 * g * k;
      for (const o of L) {
        if (o === j) continue;
        const dx = j.x - o.x, dy = (j.y - o.y) * 0.7, d = Math.hypot(dx, dy), R = (j.r + o.r) * 1.5;
        if (d > 0.01 && d < R) { const f = (1 - d / R) * 0.7 * u * k; j.x += dx / d * f; j.y += dy / d * f; }
      }
    }
  }

  // ---- moments and rare things ----------------------------------------------
  function updateMore(k, dtSec) {
    const S = scene;
    // a swarm of jellyfish drifts through
    const B = S.bloom;
    B.timer -= dtSec;
    if (B.timer <= 0) {
      B.timer = 150 + Math.random() * 120;
      if (claim(25)) {
        const side = Math.random() < 0.5 ? -1 : 1, n = 12 + Math.floor(Math.random() * 10), col = water.jelly[Math.floor(Math.random() * water.jelly.length)];
        B.logged = false;
        B.list = [];
        const tints = jellyTints(col);
        const shinyBloom = momentShiny("jellybloom", B, 40 * u, () => { const j = B.list.find(x => scene.jellies.includes(x)); return j ? [j.x, j.y] : [-999, -999]; }, () => B.list.some(x => scene.jellies.includes(x)));
        for (let i = 0; i < n; i++) {
          const r = (8 + Math.random() * 12) * u;
          const jcol = shinyBloom ? col : tints[i % 3], [jr, jg, jb] = jcol.split(",").map(Number);
          const j = {
            x: side < 0 ? -r * 2 - Math.random() * W * 0.6 : W + r * 2 + Math.random() * W * 0.6, y: H * (0.15 + Math.random() * 0.6), r,
            ph: Math.random() * TAU, sp: 0.8 + Math.random() * 0.4, drift: Math.random() * TAU, col: jcol, tl: 2.2 + Math.random(),
            hd: -side * (0.7 + Math.random() * 0.4), bloom: -side, shinyBase: rgbHue(jr, jg, jb),
          };
          S.jellies.push(j); B.list.push(j);
          if (shinyBloom) j.shiny = "jellybloom";
          else maybeShiny("jelly", j, j.r, () => [j.x, j.y - j.r * 0.3], () => scene.jellies.includes(j));
        }
      }
    }
    if (S.jellies.some(j => j.bloom)) {
      gatherBloom(B, k);
      const bj = !B.logged && S.jellies.find(j => j.bloom && lit(j.x, j.y, j.r));
      if (bj && hold("jellybloom", [bj.x, bj.y])) { B.logged = true; seen("jellybloom", [bj.x, bj.y]); sight("jelly", [bj.x, bj.y]); }
      S.jellies = S.jellies.filter(j => !j.bloom || j.shiny || (j.bloom > 0 ? j.x < W + j.r * 3 : j.x > -j.r * 3));
    }

    // on a dark night the water starts to sparkle
    const G = S.glowtide;
    if (G.enabled) {
      if (!G.active) {
        G.timer -= dtSec;
        if (G.timer <= 0) { G.timer = 30 + Math.random() * 40; if (night > 0.85 && claim(35)) { G.active = true; G.age = 0; watch("glowtide", () => G.active && night > 0.75 && diverMode ? [diver.x, diver.y] : null); } }
      } else {
        G.age += dtSec;
        // only on a dark night: when the sky starts to brighten it is over
        if (G.age > 35 || night < 0.5) G.active = false;
      }
    }

    // baby turtles paddle along just under the surface
    const Hh = S.hatch;
    if (Hh.enabled && !Hh.list.length) {
      Hh.timer -= dtSec;
      if (Hh.timer <= 0) {
        Hh.timer = 120 + Math.random() * 120;
        if (claim(20)) {
          const dir = Math.random() < 0.5 ? 1 : -1, n = 8 + Math.floor(Math.random() * 7);
          Hh.logged = false;
          for (let i = 0; i < n; i++) {
            const h = { x: dir > 0 ? -20 * u - Math.random() * 260 * u : W + 20 * u + Math.random() * 260 * u, y: H * (0.08 + Math.random() * 0.2), dir, s: (12.5 + Math.random() * 4) * u, ph: Math.random() * TAU, sp: 0.8 + Math.random() * 0.5, air: 3 + Math.random() * 12, up: 0 };
            Hh.list.push(h);
            maybeShiny("hatchlings", h, h.s, () => [h.x, h.cy || h.y], () => scene.hatch.list.includes(h));
          }
        }
      }
    }

    const Sp = S.serpent;
    if (Sp.enabled && !Sp.active) {
      Sp.timer -= dtSec;
      if (Sp.timer <= 0) {
        Sp.timer = 45 + Math.random() * 40;
        if (claim(22)) {
          Sp.active = true; Sp.dir = -rareSide(); Sp.len = Math.min(W * 1.1, 1100 * u);
          Sp.x = Sp.dir > 0 ? -40 * u : W + 40 * u; Sp.y0 = H * (0.3 + Math.random() * 0.25); Sp.logged = false;
          // most of the time it makes one loop on its way (not for who asks for less motion)
          Sp.loop = !reduceMotion && Math.random() < 0.7 ? W * (0.35 + Math.random() * 0.3) : null; Sp.y0 = Sp.loop ? Math.max(Sp.y0, H * 0.42) : Sp.y0;
        }
      }
    }

    const M = S.megalodon;
    if (M.enabled && !M.active) {
      M.timer -= dtSec;
      if (M.timer <= 0) {
        M.timer = 50 + Math.random() * 40;
        if (claim(20)) {
          M.active = true; M.dir = -rareSide(); M.size = Math.min(W * 1.1, 1000 * u);
          M.x = M.dir > 0 ? -M.size * 0.6 : W + M.size * 0.6; M.y = H * (0.35 + Math.random() * 0.2); M.ph = 0; M.logged = false;
        }
      }
    }

    // the giant squid can be shiny, rolled each time it reaches out of the deep
    const Gs = S.giant;
    if (Gs.active && !Gs.rolled) {
      Gs.rolled = true;
      maybeShiny("giant", Gs, 70 * u, () => [Gs.x, Gs.y], () => Gs.active);
    }
    if (!Gs.active) Gs.rolled = false;

    // a humpback sometimes sings while it swims past
    const v = S.visitor;
    if (v && v.type === "humpback" && v.song === undefined && songTime(v)) {
      v.song = Math.random() < 0.7 ? 7 : 0;
      if (v.song) { watch("whalesong", () => v.song > 0 && scene.visitor === v ? [v.x, v.y + v.yOff] : null, v.size * 0.4); whaleSong(); S.songMoment = {}; momentShiny("whalesong", S.songMoment, v.size * 0.4, () => { const p = songSpot(v); return [p.x, p.y]; }, () => v.song > 0 && scene.visitor === v); }
    }
    if (v && v.song > 0) {
      v.song -= dtSec;
      v.ring = (v.ring || 0) - dtSec;
      if (v.ring <= 0) { v.ring = 0.95; S.songRings.push({ ...songSpot(v), r: 10 * u, a: 0.5, grow: Math.max(1.2 * u, v.size * 0.003) }); }
    }
  }

  // the snout of a singing whale, and the way it points
  function songSpot(v) {
    const a = v.lean || 0, L = v.size * 0.47;
    return { x: v.x + v.dir * Math.cos(a) * L, y: v.y + v.yOff + Math.sin(a) * L, dir: v.dir, ang: v.dir > 0 ? a : Math.PI - a };
  }
  const songTime = v => { const x = songSpot(v).x; return x > W * 0.3 && x < W * 0.7; }; // as soon as its snout is well in view
  function whaleSong() {
    tone({ freqs: [[180, 0], [260, 1.0], [150, 2.2]], dur: 2.6, gain: 0.05, attack: 0.4, release: 0.8, lp: 900, vib: [5, 8] });
    tone({ freqs: [[300, 0], [220, 1.4]], dur: 1.8, gain: 0.03, attack: 0.3, release: 0.6, lp: 1200, vib: [6, 10], delay: 2.8 });
  }

  function drawSongRings(k) {
    const S = scene;
    if (!S.songRings.length) return;
    S.songRings = S.songRings.filter(r => {
      r.r += r.grow * k; r.a -= 0.0042 * k;
      return r.a > 0;
    });
    drawSongWaves(S.songRings, MOMENT_GLOW.whalesong[S.songMoment && S.songMoment.shiny ? 1 : 0], 1);
  }
  // Broad, soft waves that roll out ahead of the snout: a wide pale band with a thin bright front. Drawn once more after
  // the dark has been laid over the water (see drawWave6Sky).
  function drawSongWaves(list, rgb, a) {
    ctx.save(); ctx.lineCap = "round";
    if (water.surface && list.length && scene.songRings === list) { ctx.beginPath(); ctx.rect(0, waveY(list[0].x) + 3 * u, W, H); ctx.clip(); } // under water only
    for (const r of list) {
      const fade = Math.min(1, r.a * 2.4) * a, half = 1.05;
      for (const [w, q, dr, s] of [[0.13, 0.13, -0.075, 0.86], [0.06, 0.2, -0.035, 0.95]]) {
        ctx.strokeStyle = `rgba(${rgb},${(q * fade).toFixed(3)})`; ctx.lineWidth = r.r * w + 3 * u;
        ctx.beginPath(); ctx.arc(r.x, r.y, Math.max(1, r.r * (1 + dr)), r.ang - half * s, r.ang + half * s); ctx.stroke();
      }
      ctx.strokeStyle = `rgba(${rgb},${(0.6 * fade).toFixed(3)})`; ctx.lineWidth = 2 * u;
      ctx.beginPath(); ctx.arc(r.x, r.y, r.r, r.ang - half, r.ang + half); ctx.stroke();
    }
    ctx.restore();
  }

  function drawHatchling(x, y, dir, s, ph, tilt = 0) {
    const skin = sh("#5a5e48"), shell = sh("#4a4430"), ridge = sh("#6e6648"), belly = sh("#c8c098");
    ctx.save(); ctx.translate(x, y); ctx.scale(dir, 1); ctx.rotate(tilt);
    ctx.fillStyle = skin;
    // big front flippers paddle hard, small back flippers steer
    for (const sd of [-1, 1]) {
      ctx.save(); ctx.translate(s * 0.18, sd * s * 0.12); ctx.rotate(sd * (0.95 + Math.sin(ph) * 0.5));
      ctx.beginPath(); ctx.ellipse(-s * 0.25, 0, s * 0.37, s * 0.1, 0, 0, TAU); ctx.fill(); ctx.restore();
      ctx.save(); ctx.translate(-s * 0.3, sd * s * 0.12); ctx.rotate(sd * (0.9 + Math.sin(ph + 1) * 0.3));
      ctx.beginPath(); ctx.ellipse(-s * 0.12, 0, s * 0.18, s * 0.07, 0, 0, TAU); ctx.fill(); ctx.restore();
    }
    ctx.beginPath(); ctx.ellipse(s * 0.48, 0, s * 0.17, s * 0.13, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = belly; ctx.beginPath(); ctx.ellipse(0, s * 0.12, s * 0.36, s * 0.1, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = shell; ctx.beginPath(); ctx.ellipse(0, -s * 0.02, s * 0.42, s * 0.26, 0, 0, TAU); ctx.fill();
    // ridges and plates on the little shell
    ctx.strokeStyle = ridge; ctx.lineWidth = Math.max(0.5, s * 0.04);
    ctx.beginPath(); ctx.moveTo(-s * 0.36, -s * 0.04); ctx.lineTo(s * 0.36, -s * 0.04);
    for (const px of [-0.2, 0, 0.2]) { ctx.moveTo(px * s, -s * 0.25); ctx.lineTo(px * s + s * 0.04, s * 0.15); }
    ctx.stroke();
    eye(s * 0.54, -s * 0.04, s * 0.035, "#0a0a08");
    ctx.restore();
  }

  function drawHatchlings(k) {
    const Hh = scene.hatch;
    for (let i = Hh.list.length - 1; i >= 0; i--) {
      const h = Hh.list[i];
      // now and then one paddles up, floats at the surface for a breath of air and goes down again
      h.air -= k / 60;
      if (h.air < -5) h.air = 9 + Math.random() * 8;
      const wants = h.air < 0 && h.air > -3.6 ? 1 : 0, rest = Math.max(0, h.up - 0.75) * 4, line = water.surface ? waveY(h.x) + h.s * 0.3 : 0;
      h.up += Math.max(-0.014, Math.min(0.014, wants - h.up)) * k;
      h.ph += 0.2 * k * (1 - 0.75 * rest); h.x += h.dir * h.sp * u * k * (1 - 0.7 * rest);
      const up = smooth(h.up), low = Math.max(h.y + Math.sin(h.ph * 0.3) * 6 * u, line + h.s * 0.4), y = low + (line - low) * up;
      if (h.cy !== undefined && k > 0) h.tilt = (h.tilt || 0) + (Math.max(-0.7, Math.min(0.7, (y - h.cy) / (k * u) * 0.5)) - (h.tilt || 0)) * Math.min(1, 0.12 * k);
      if (rest < 0.5 && Math.random() < 0.035 * k) bubbles.push({ x: h.x - h.dir * h.s * 0.5, y: y - h.s * 0.1, r: (0.7 + Math.random() * 0.8) * u, ph: Math.random() * TAU });
      if (!Hh.logged && spot("hatchlings", h.x, h.cy || h.y, h.s)) { Hh.logged = true; seen("hatchlings", [h.x, h.cy || h.y]); sight("turtle", [h.x, h.cy || h.y]); }
      h.cy = y;
      shinyDraw(h, () => drawHatchling(h.x, y, h.dir, h.s, h.ph, h.tilt));
      if (h.dir > 0 ? h.x > W + 30 * u : h.x < -30 * u) { if (h.shiny) h.dir *= -1; else Hh.list.splice(i, 1); }
    }
  }

  // A sea serpent winds through the middle of the water: a dragon's head with horns and a beard, a red comb along its whole back.
  // The head is drawn in its own measure, with the neck at 0,0; the jaw turns on its hinge at (6, 5).
  const SER_HEAD = "M -18 -14.5 C -8 -19 4 -20 13 -16.5 C 20 -13.6 26 -10.6 35 -11 C 42 -11.2 47 -7 46 -2.6 C 45.4 0.4 42 1.6 38 1.6 L 8 5 C -2 10 -10 13.6 -18 14.5 Z";
  const SER_JAW = "M -8 2 C 2 2.4 14 0.6 32 -2.6 C 36 -2.6 37 0.6 34 2.4 C 24 8 6 11 -10 9 Z";
  const SER_HORN = "M 3 -1 C -6 -4 -15 -11 -29 -11 C -20 -5 -13 2 -4 4 Z";
  const SER_FRILL = "M 3 -7 C -8 -13 -17 -14 -25 -12 L -19 -6 L -27 -1 L -19 2 L -23 9 C -14 10 -5 8 3 6 Z";
  const SER_TEETH = "M 37 0.6 L 34.6 7 L 32.6 1.4 Z M 29 1.8 L 27 6.4 L 25 2.4 Z M 21 2.8 L 19.4 6.6 L 17.6 3.2 Z";
  function drawSerpent(k) {
    const Sp = scene.serpent;
    if (!Sp.active) return;
    Sp.x += Sp.dir * 1.6 * u * k;
    const sc = Sp.sc || u, amp = Sp.amp || 55 * u, seg = 14 * sc, n = Math.floor(Sp.len / seg), pts = [];
    // the loop is a circle in the path that the head follows; the body comes after it
    const R = 74 * sc, round = TAU * R;
    let top = -1;
    for (let i = 0; i <= n; i++) {
      let x = Sp.x - Sp.dir * i * seg, turn = 0, calm = 1;
      if (Sp.loop) {
        const d = (x - Sp.loop) * Sp.dir;
        if (d > round) x -= Sp.dir * round; else if (d > 0) { turn = d / R; x = Sp.loop; if (top < 0 && turn < Math.PI) top = i; }
        calm = smooth(Math.min(1, Math.abs(x - Sp.loop) / (260 * sc)));
      }
      const y = Sp.y0 + Math.sin(x * 0.012 / sc * u - t * 1.8 * Sp.dir) * amp * (0.25 + 0.75 * smooth(Math.min(1, i / 14))) * calm;
      pts.push([x + Sp.dir * Math.sin(turn) * R, y - (1 - Math.cos(turn)) * R]);
    }
    // the way its back points at each spot, so the comb and the belly follow the bends
    const back = pts.map((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n, i + 1)], l = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1; return [(a[1] - b[1]) / l * Sp.dir, -(a[0] - b[0]) / l * Sp.dir]; });
    const green = sh("#2f6a4a"), dark = sh("#1a3a28"), belly = sh("#a8c070"), fin = sh("#c84a3a"), width = i => 29 * sc * Math.pow(1 - i / n, 0.8) + 4 * sc;
    const off = (i, h) => [pts[i][0] + back[i][0] * width(i) * h, pts[i][1] + back[i][1] * width(i) * h];
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    // a piece of the body: the comb, the skin, darker bands from the back down, and the belly with its plates
    const piece = (a, b) => {
      if (b - a < 2) return;
      ctx.fillStyle = fin; ctx.beginPath(); ctx.moveTo(...off(a, 0.3));
      for (let i = a; i < b; i++) {
        const h = (0.86 + 0.16 * Math.sin(t * 2.4 - i * 0.5)) * Math.min(1, 0.45 + i / 8), [x0, y0] = off(i, h * 0.78), [x1, y1] = off(i + 1, h * 1.12), m = off(i, 0.62);
        ctx.lineTo(x0, y0); ctx.quadraticCurveTo(m[0], m[1], x1, y1);
      }
      for (let i = b; i > a; i--) ctx.lineTo(...off(i, 0.2)); ctx.closePath(); ctx.fill();
      const P1 = pts.slice(a, b + 1);
      ctx.fillStyle = green; taperPath(P1, P1.map((p, i) => width(a + i) / 2), 2); ctx.fill();
      ctx.fillStyle = dark; ctx.beginPath();
      for (let i = Math.max(a, 2); i < b - 1; i += 2) { const p = off(i, 0.49), q = off(i, 0.02), r = off(i + 1, 0.49); ctx.moveTo(p[0], p[1]); ctx.quadraticCurveTo(q[0], q[1], r[0], r[1]); } ctx.fill();
      plates(a, b);
    };
    const plates = (a, b) => {
      const at = pts.slice(a, b + 1);
      ctx.fillStyle = belly; taperPath(at.map((p, i) => off(a + i, -0.29)), at.map((p, i) => width(a + i) * 0.17), 2); ctx.fill();
      ctx.strokeStyle = green; ctx.lineWidth = 1.3 * sc; ctx.beginPath();
      for (let i = Math.max(a, 1); i < b; i++) { ctx.moveTo(...off(i, -0.14)); ctx.lineTo(...off(i, -0.44)); } ctx.stroke();
    };
    // in the loop the front of the body crosses over the rest
    if (top > 2 && top < n - 2) { piece(top, n); piece(0, top); plates(Math.max(0, top - 2), Math.min(n, top + 2)); } else piece(0, n);
    // a small fan at the tip of the tail
    const e = pts[n], f = pts[n - 2], ta = Math.atan2(e[1] - f[1], e[0] - f[0]);
    ctx.save(); ctx.translate(e[0], e[1]); ctx.rotate(ta + Math.sin(t * 3) * 0.2); ctx.fillStyle = fin;
    ctx.beginPath(); ctx.moveTo(-6 * sc, 0); ctx.quadraticCurveTo(8 * sc, -3 * sc, 22 * sc, -13 * sc); ctx.quadraticCurveTo(15 * sc, 0, 22 * sc, 13 * sc); ctx.quadraticCurveTo(8 * sc, 3 * sc, -6 * sc, 0); ctx.fill(); ctx.restore();
    Sp.dots = []; for (let i = 3; i < n - 3; i += 3) Sp.dots.push(off(i, 0.1));
    const [hx, hy] = pts[0], ang = Math.atan2(pts[0][1] - pts[1][1], pts[0][0] - pts[1][0]);
    Sp.hx = hx; Sp.hy = hy; Sp.ang = ang;
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(ang); if (Sp.dir < 0) ctx.scale(1, -1);
    ctx.scale(sc * 1.25, sc * 1.25);
    const gape = 0.05 + 0.03 * Math.sin(t * 1.5) + 0.34 * Math.max(0, Math.sin(t * 0.55)) ** 8;
    const horn = (x, y, a, z, col) => { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(z, z); fillWith(P(SER_HORN), col); ctx.restore(); };
    horn(2, -16, 0.25, 0.8, dark);
    ctx.save(); ctx.translate(-9, 2); ctx.scale(1, 0.9 + 0.1 * Math.sin(t * 2)); fillWith(P(SER_FRILL), fin); ctx.restore();
    // the lower jaw with two strands of beard
    ctx.save(); ctx.translate(6, 5); ctx.rotate(gape);
    ctx.strokeStyle = belly; ctx.lineWidth = 1.6; ctx.beginPath();
    for (const [x, l, a] of [[26, 17, 0], [17, 22, 1.2]]) { ctx.moveTo(x, 5); ctx.bezierCurveTo(x - 2, 5 + l * 0.4, x - 10 + Math.sin(t * 2 + a) * 3, 5 + l * 0.6, x - 13 + Math.sin(t * 2 - 0.8 + a) * 5, 5 + l); } ctx.stroke();
    fillWith(P(SER_JAW), belly); ctx.restore();
    ctx.fillStyle = sh("#f0ead8"); ctx.fill(P(SER_TEETH));
    fillWith(P(SER_HEAD), green); paintInside(P(SER_HEAD), dark, P("M -20 -24 L 50 -24 L 50 -8 C 38 -8.4 28 -7 20 -10.4 C 8 -14 -6 -12 -20 -8 Z"));
    horn(6, -15, 0.12, 1, fin);
    ctx.fillStyle = dark; ctx.beginPath(); ctx.ellipse(40.5, -5.4, 2, 1.1, -0.3, 0, TAU); ctx.fill();
    ctx.fillStyle = "#f2d04a"; ctx.beginPath(); ctx.ellipse(15, -6.6, 4.8, 3.9, 0.1, 0, TAU); ctx.fill();
    ctx.fillStyle = "#101010"; ctx.beginPath(); ctx.ellipse(16, -6.6, 1.2, 3.4, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.8)"; ctx.beginPath(); ctx.arc(14.2, -8, 0.9, 0, TAU); ctx.fill();
    ctx.fillStyle = dark; ctx.beginPath(); ctx.moveTo(7, -11.4); ctx.quadraticCurveTo(15, -14.4, 23, -8.2); ctx.quadraticCurveTo(15, -10.6, 7, -11.4); ctx.fill();
    ctx.restore();
    const sp = !Sp.logged && pts.find((p, i) => i % 4 === 0 && lit(p[0], p[1], 20 * sc));
    if (sp && hold("serpent", sp)) { Sp.logged = true; seen("serpent", sp); }
    if (Sp.dir > 0 ? pts[n][0] > W + 60 * sc : pts[n][0] < -60 * sc) {
      if (Sp.shiny) { Sp.dir *= -1; Sp.x = Sp.dir > 0 ? -40 * u : W + 40 * u; }
      else Sp.active = false;
    }
  }

  // At night the serpent gives a little light: its eye, and a row of dots along its side that light up one after the other.
  function drawSerpentLight() {
    const Sp = scene.serpent, lv = Math.min(1, night * 1.4);
    if (!Sp.active || !Sp.dots || lv < 0.1) return;
    const m = Sp.sc || u, x = Sp.hx + (Math.cos(Sp.ang) * 19 + Math.sin(Sp.ang) * 8 * Sp.dir) * m, y = Sp.hy + (Math.sin(Sp.ang) * 19 - Math.cos(Sp.ang) * 8 * Sp.dir) * m;
    const dot = hexRgb(sc("#a8c070")).join(",");
    Sp.dots.forEach(([px, py], i) => { ctx.fillStyle = `rgba(${dot},${(lv * (0.3 + 0.55 * Math.max(0, Math.sin(t * 2 - i * 0.5)) ** 2)).toFixed(2)})`; ctx.beginPath(); ctx.arc(px, py, (3 - 1.8 * i / Sp.dots.length) * m, 0, TAU); ctx.fill(); });
    glow(x, y, 26 * m, "242,208,74", 0.6 * lv);
    ctx.fillStyle = `rgba(242,208,74,${(0.8 * lv).toFixed(2)})`; ctx.beginPath(); ctx.arc(x, y, 3.6 * m, 0, TAU); ctx.fill();
  }

  // The megalodon is only ever a huge dark shape, far behind everything else. Body, fins and tail are one outline (all parts
  // run the same way round) that is filled once, so nothing shows through where they meet. 100 units is its length.
  const MEGA = "M 50 -1.4 C 47 -6.4 38 -10.8 23 -12.2 C 4 -13.8 -18 -8.4 -42 -2.2 L -43 1.8 C -22 6.6 -6 11 12 11.8 C 28 12.4 40 8.8 46 4.4 C 48.6 2.8 50.8 0.8 50 -1.4 Z"
    + " M 10 -10.4 C 5 -18 0 -24 -7.6 -26.6 C -6.4 -20 -6.8 -14 -9 -8.4 Z M -25 -5 C -28 -8 -30 -9.6 -33 -10.2 C -32.4 -7.6 -32.4 -5 -33.4 -3.2 Z"
    + " M 7 9.4 C 2.6 14 -2 20.6 -5.6 28 C 6 25.4 17 18 23 9.6 Z M -17 6 C -19 9 -21 11.4 -24.4 13 C -18 13 -12.6 10.4 -9.4 8 Z M -32 3 C -33 5 -34.4 6.6 -36.4 7.6 C -32.4 7.6 -29.4 6 -27.4 4.2 Z"
    + " M -39 -2 C -45 -7 -50 -15 -56.6 -21 C -56 -13 -54 -5.6 -51.4 -0.6 C -52.6 4 -53.6 9 -54.6 14 C -48.6 10.6 -43.4 5.6 -39 2 Z";
  function megaShape(x, y, dir, size, ph, a) {
    const w = tailSway(ph * 1.5, 12, -58, 4.4), body = swayP(MEGA, w), col = sc("#040a12"), edge = sc("#2c5068");
    ctx.save(); ctx.translate(x, y); ctx.scale(dir * size / 100, size / 100);
    // a little light from above along its back
    const g = ctx.createLinearGradient(0, -24, 0, 12); g.addColorStop(0, edge); g.addColorStop(0.36, edge); g.addColorStop(0.72, col); g.addColorStop(1, col);
    ctx.globalAlpha *= a; ctx.lineJoin = "round"; ctx.fillStyle = g; ctx.fill(body);
    // gills, the line of the mouth and a dull eye, just visible
    ctx.strokeStyle = sca("#040a12", 0.5); ctx.lineWidth = 0.7; ctx.lineCap = "round"; ctx.beginPath();
    for (let i = 0; i < 5; i++) { const gx = 27 - i * 2.2; ctx.moveTo(gx, -5.4 + i * 0.2); ctx.quadraticCurveTo(gx - 1.8, -0.8, gx - 0.4, 4); }
    ctx.moveTo(47, 3.4); ctx.quadraticCurveTo(41, 4.6, 35.6, 2.4); ctx.stroke();
    ctx.fillStyle = sca("#8fb4c4", 0.55); ctx.beginPath(); ctx.arc(39.6, -3.6, 0.75, 0, TAU); ctx.fill();
    ctx.restore();
  }
  // A faint light in the water behind something huge and dark, so its outline shows even in the deep sea.
  function deepHaze(x, y, rx, ry, a) {
    if (!water.noSun) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(rx / 100, ry / 100); glow(0, 0, 100, "70,130,160", a); ctx.restore();
  }
  function drawMegalodon(k) {
    const M = scene.megalodon;
    if (!M.active) return;
    M.x += M.dir * 0.9 * u * k; M.ph += 0.03 * k;
    const y = M.y + Math.sin(M.ph * 0.5) * 10 * u;
    deepHaze(M.x, y, M.size * 0.72, M.size * 0.34, 0.3);
    ctx.save(); ctx.translate(M.x, y); ctx.rotate(Math.sin(M.ph * 0.5 + 1) * 0.03);
    megaShape(0, 0, faceOf(M), M.size, M.ph, 0.6);
    ctx.restore();
    if (!M.logged && spot("megalodon", M.x, M.y, M.size * 0.3)) { M.logged = true; seen("megalodon", [M.x, M.y]); }
    if (M.dir > 0 ? M.x > W + M.size * 0.7 : M.x < -M.size * 0.7) { if (M.shiny) M.dir *= -1; else M.active = false; }
  }

  // Where something swims, the water stays lit for a moment: a tail of light behind the fish and the diver.
  function glowTrails(G, lv, k) {
    const p = poke(), T = G.trail || (G.trail = []);
    for (const q of T) q.a -= 0.014 * k;
    while (T.length && T[0].a <= 0) T.shift();
    if (p.on && lv > 0 && (!T.length || Math.hypot(p.x - T[T.length - 1].x, p.y - T[T.length - 1].y) > 11 * u)) T.push({ x: p.x, y: p.y, a: 1 });
    ctx.globalCompositeOperation = "lighter";
    if (lv > 0) {
      ctx.fillStyle = `rgba(70,180,255,${(0.2 * lv).toFixed(3)})`;
      for (const sp of scene.species) {
        ctx.beginPath();
        for (let i = 0; i < sp.fish.length; i += 3) {
          const f = sp.fish[i], v = Math.hypot(f.vx, f.vy);
          if (v < 0.1 * u) continue;
          const w = sp.size * u * f.scale * 0.24, ax = f.vx / v, ay = f.vy / v;
          for (const l of [22, 44]) {
            const len = l * u * Math.min(1.4, 0.4 + v / u);
            ctx.moveTo(f.x - ay * w, f.y + ax * w); ctx.lineTo(f.x - ax * len, f.y - ay * len); ctx.lineTo(f.x + ay * w, f.y - ax * w);
          }
        }
        ctx.fill();
      }
    }
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    for (let i = 1; i < T.length; i++) {
      const q = T[i], o = T[i - 1];
      if (Math.hypot(q.x - o.x, q.y - o.y) > 90 * u) continue; // the diver was put down somewhere else
      glow(q.x, q.y, (10 + 16 * q.a) * u, "70,180,255", 0.22 * q.a);
    }
    ctx.globalCompositeOperation = "source-over";
  }

  // Sea sparkle: tiny plankton light up wherever the water moves.
  function drawGlowtide(k) {
    const G = scene.glowtide;
    // it fades along with the darkness, so it never sparkles in daylight
    const dark = Math.min(1, Math.max(0, night - 0.5) / 0.3);
    const lv = G.active ? Math.max(0, Math.min(1, G.age / 3, (35 - G.age) / 4)) * dark : 0;
    if (lv > 0) {
      for (let i = 0; i < 4; i++) if (Math.random() < lv) { const x = Math.random() * W; G.sparks.push({ x, y: waveY(x) + Math.random() * 10 * u, a: 1, r: (0.8 + Math.random() * 1.4) * u }); }
      for (const sp of scene.species) for (let n = 0; n < 2; n++) {
        const f = sp.fish[Math.floor(Math.random() * sp.fish.length)];
        if (f && Math.random() < 0.5 * lv) G.sparks.push({ x: f.x, y: f.y, a: 0.9, r: (0.6 + Math.random()) * u });
      }
      const p = poke();
      if (p.on) for (let n = 0; n < 3; n++) { const a = Math.random() * TAU, d = (Math.random() + Math.random()) * 15 * u; G.sparks.push({ x: p.x + Math.cos(a) * d, y: p.y + Math.sin(a) * d, a: 1, r: (0.8 + Math.random() * 1.5) * u, own: true }); }
    }
    glowTrails(G, lv, k);
    if (!G.sparks.length) return;
    if (G.sparks.length > 600) G.sparks.splice(0, G.sparks.length - 600);
    ctx.globalCompositeOperation = "lighter";
    G.sparks = G.sparks.filter(s => {
      s.a -= 0.02 * k; s.y += 0.05 * u * k;
      if (s.a <= 0) return false;
      ctx.fillStyle = `rgba(90,200,255,${s.a * 0.8})`;
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r * (1.5 - s.a * 0.5), 0, TAU); ctx.fill();
      if (s.r > 1.9 * u && !s.own) glow(s.x, s.y, s.r * 6, "70,180,255", s.a * 0.28); // the bigger ones have a soft halo, but not right on top of the diver
      return true;
    });
    ctx.globalCompositeOperation = "source-over";
  }

  // ---- logbook pictures -------------------------------------------------------
  Object.assign(THUMBS, {
    amphora: () => drawAmphora({ x: 60, jars: [{ dx: -18, s: 26, tilt: 0.1, color: "#b8653a" }, { dx: 18, s: 22, tilt: 1.3, color: "#c47a48" }] }),
    car: () => drawCar({ x: 60, s: 32, tilt: -0.04, dir: 1, color: "#6f8fa6" }),
    bell: () => drawBell({ x: 60, s: 34, tilt: 0.35 }),
    clam: () => drawClam({ x: 60, s: 30, ph: Math.PI / 2, open: 1, shut: 0, pearl: "white", mantle: "#3fa0d8" }, 0),
    goldpearl: () => drawClam({ x: 60, s: 30, ph: Math.PI / 2, open: 1, shut: 0, pearl: "gold", mantle: "#7a5ad8" }, 0),
    seagrass: () => drawSeagrass({ x: 60, blades: Array.from({ length: 18 }, (_, i) => ({ dx: (i - 9) * 5, h: 24 + (i * 7) % 22, ph: i, c: ["#6a9a3a", "#7aaa48", "#5a8a32"][i % 3] })) }),
    cassiopea: () => { ctx.save(); ctx.translate(0, -16); drawCassio({ x: 60, s: 40, ph: 1, col: "#a8c87a" }, 0); ctx.restore(); },
    lionfish: () => drawLionfish({ x: 60, y: 44, dir: 1, s: 52, ph: 1, tx: 1000 }, 0),
    cuttlefish: () => drawCuttle({ x: 52, y: 42, dir: 1, s: 56, ph: 1, tx: 1000, flash: 0 }, 0),
    lobster: () => drawLobster({ x: 58, dir: 1, s: 52, leg: 0, pause: 9, speed: 0 }, 0),
    nautilus: () => drawNautilus({ x: 52, y: 42, dir: -1, s: 30, ph: 0 }, 0),
    isopod: () => drawIsopod({ x: 60, dir: 1, s: 56, leg: 0, speed: 0 }, 0),
    seadragon: () => drawDragon({ x: 60, y: 42, dir: 1, s: 70, ph: 0 }, 0),
    manatee: () => drawManatee({ x: 60, y: 44, dir: 1, size: 100, ph: 0, yOff: 0 }),
    orca: () => drawOrca({ x: 64, y: 50, dir: 1, size: 100, ph: 0, yOff: 0 }),
    hammerhead: () => drawHammerhead({ x: 62, y: 44, dir: 1, size: 100, ph: 0, yOff: 0 }),
    sunfish: () => drawSunfish({ x: 60, y: 42, dir: 1, size: 80, ph: 0, yOff: 0 }),
    beluga: () => drawBeluga({ x: 62, y: 44, dir: 1, size: 100, ph: 0, yOff: 0 }),
    jellybloom: () => {
      scene.jellies = Array.from({ length: 9 }, (_, i) => ({ x: 14 + (i * 37) % 96, y: 30 + (i * 23) % 40, r: 8 + (i % 3) * 2, ph: i, sp: 0, drift: i, col: jellyTints("255,196,224")[i % 3], tl: 2.2, hd: 0, bloom: 1 }));
      updateAndDrawJellies(0);
    },
    glowtide: () => {
      const g = ctx.createLinearGradient(0, 0, 0, TH);
      g.addColorStop(0, "#0c2a40"); g.addColorStop(1, "#02070e");
      ctx.fillStyle = g; ctx.fillRect(0, 0, TW, TH);
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < 70; i++) {
        const x = (i * 53) % TW, y = i < 40 ? 10 + Math.sin(x * 0.12) * 2 + (i % 5) : 30 + (i * 17) % 40;
        ctx.fillStyle = `rgba(90,200,255,${0.4 + (i % 4) * 0.15})`;
        ctx.beginPath(); ctx.arc(x, y, 0.8 + (i % 3) * 0.6, 0, TAU); ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < 7; i++) glow(64 - i * 7, 45 - i * 0.8 + Math.sin(i) * 1.5, 13 - i * 1.2, "70,180,255", 0.5 - i * 0.06);
      ctx.globalCompositeOperation = "source-over";
      drawFishShape(70, 46, 0.1, 16, "#0e2a3a", "#06141c", 0.5, false);
    },
    hatchlings: () => { for (const [x, y, ph] of [[28, 24, 0], [64, 32, 1], [98, 22, 2], [42, 58, 3], [84, 60, 4]]) drawHatchling(x, y, 1, 24, ph); },
    whalesong: () => {
      drawHumpback({ x: 54, y: 46, dir: 1, size: 74, ph: 0, yOff: 0 });
      drawSongWaves([10, 19, 28].map((r, i) => ({ x: 88, y: 46, r, a: 0.5 - i * 0.08, ang: 0 })), glowOf("whalesong"), 1);
    },
    serpent: () => {
      scene.serpent = { active: true, dir: 1, len: 116, x: 88, y0: 44, logged: true, sc: 0.5, amp: 13 };
      drawSerpent(0);
    },
    megalodon: () => {
      megaShape(63, 45, 1, 100, 0, 0.9);
      drawFishShape(100, 22, 0, 8, "#f2b134", "#8a5810", 0.5, false);
    },
  });

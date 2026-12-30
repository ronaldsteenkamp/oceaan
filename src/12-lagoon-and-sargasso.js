  // ---- lagoons, the Sargasso Sea and the third wave of life ---------------
  // Two more waters, four finds, five animals, five visitors, four moments and three rare things.

  // ---- building -----------------------------------------------------------
  function addWave2Ground(s, P, big, small) {
    if (chance(P.wheel || 0)) small.push({ kind: "wheel", w: 80 * u, s: range(26, 34) * u, tilt: range(-0.5, 0.5), spin: range(0, TAU) });
    if (chance(P.idol || 0)) small.push({ kind: "idol", w: 50 * u, s: range(20, 26) * u, ph: range(0, TAU) });
    if (P.mortar) small.push(mortarProp()); // only in an aquarium, so it rolls no dice
    if (chance(P.phonebox || 0)) big.push({ kind: "phonebox", w: 110 * u, s: range(28, 34) * u, tilt: range(0.5, 1.2) * (chance(0.5) ? 1 : -1) });
    if (chance(P.sponges || 0)) {
      small.push({ kind: "sponges", w: 110 * u, parts: Array.from({ length: 3 + Math.floor(rng() * 3) }, () => ({
        dx: range(-45, 45) * u, h: range(26, 70) * u, w: range(10, 22) * u, color: pick(["#d8743a", "#9a5ab8", "#e0b83a", "#c8504a"]), type: chance(0.5) ? "barrel" : "tube",
      })) });
    }
  }

  function buildWave2(s, Lf, remap) {
    // floating mats of sargassum weed drift along the surface
    s.sargassum = water.surface && (water.sargasso || (Lf.sargassumfish || 0) > 0) ? Array.from({ length: water.sargasso ? 4 + Math.floor(rng() * 3) : 2 }, () => ({
      x: rng() * W, w: range(90, 200) * u, ph: range(0, TAU),
      leaves: Array.from({ length: 26 }, () => ({ dx: range(-0.5, 0.5), dy: range(0, 1), a: range(0, TAU), b: chance(0.4) })),
    })) : [];
    s.parrot = chance(Lf.parrotfish || 0) ? { x: rng() * W, dir: chance(0.5) ? 1 : -1, s: range(30, 38) * u, ph: range(0, TAU), tx: rng() * W, nibble: 0, cool: range(3, 8), hue: pick(["#3fbfa8", "#4a8ad8", "#5ac070"]) } : null;
    s.boxfish = chance(Lf.boxfish || 0) ? { x: rng() * W, y: H * range(0.45, 0.68), dir: chance(0.5) ? 1 : -1, s: range(18, 24) * u, ph: range(0, TAU), tx: rng() * W } : null;
    s.pistol = chance(Lf.pistol || 0) ? { x: rng() * W, ph: range(0, TAU), cool: range(2, 6), snap: 0, out: 0 } : null;
    const mat = s.sargassum.length ? s.sargassum[0] : null;
    s.frogfish = chance(Lf.sargassumfish || 0) && mat ? { mat, dx: range(-0.2, 0.2), s: range(22, 28) * u, ph: range(0, TAU), gulp: 0, cool: range(4, 9) } : null;
    s.spider = chance(Lf.spidercrab || 0) ? { x: rng() * W, dir: chance(0.5) ? 1 : -1, s: range(42, 54) * u, leg: 0, speed: range(0.15, 0.3), pause: 0 } : null;
    if (s.pistol) s.pistol.x = remap(s.pistol.x);
    if (s.spider) s.spider.x = remap(s.spider.x);

    s.eels = { enabled: ["sargasso", "noordzee", "kelpwoud", "mangrove", "wadden"].includes(water.name), timer: range(50, 120), list: [], logged: false };
    s.quake = { timer: range(110, 260), age: -1 };
    s.march = { enabled: !s.canyon, timer: range(70, 160), queue: [], list: [], next: 0, logged: false };
    s.bubbleRings = [];
    s.sonar = { cool: 0, rings: [], echoAt: -1, side: 0, arrow: 0, dir: 0 };
    // the northern lights: a weather moment over the cold waters, now and then on a dark night
    s.aurora = { enabled: !!water.surface && ["ijszee", "noordzee", "kelpwoud"].includes(water.name), active: false, age: 0, fade: 0, timer: range(15, 45) };
    s.moby = { enabled: s.rares.includes("mobydick"), active: false, timer: range(8, 16) };
    s.ghostSub = s.rares.includes("ghostsub") ? { x: rng() * W, y: H * range(0.3, 0.5), dir: chance(0.5) ? 1 : -1, ph: range(0, TAU), logged: false } : null;
    s.ghostDiver = s.rares.includes("ghostdiver") ? { x: rng() * W, y: H * range(0.3, 0.55), dir: chance(0.5) ? 1 : -1, ph: range(0, TAU), logged: false } : null;
  }

  function registerWave2Shinies(s, add) {
    const fy = x => sandY(x) + 5 * u;
    if (s.parrot) { const p = s.parrot; add("parrotfish", p, p.s * 0.6, () => [p.x, p.cy || fy(p.x) - 40 * u]); }
    if (s.boxfish) { const b = s.boxfish; add("boxfish", b, b.s * 0.7, () => [b.x, b.cy || b.y]); }
    if (s.pistol) { const p = s.pistol; add("pistol", p, 10 * u, () => [p.x, fy(p.x) - 8 * u]); }
    if (s.frogfish) { const f = s.frogfish; add("sargassumfish", f, f.s * 0.6, () => [f.cx || 0, f.cy || 0]); }
    if (s.spider) { const c = s.spider; add("spidercrab", c, c.s, () => [c.x, fy(c.x) - c.s * 0.5]); }
  }

  // ---- the water itself -----------------------------------------------------
  // Sunlight dancing over the sand of a shallow lagoon.
  function drawCaustics() {
    if (!water.caustics) return;
    ctx.globalCompositeOperation = "lighter";
    ctx.strokeStyle = `rgba(255,255,225,${0.16 + 0.16 * day})`;
    ctx.lineWidth = 1.8 * u;
    // two crossing sets of wavy lines make a net of light on the sand
    for (const dir of [1, -1]) {
      for (let i = 0; i < 7; i++) {
        ctx.beginPath();
        for (let x = 0; x <= W; x += 12 * u) {
          const top = sandY(x) + 2 * u, depth = H - top;
          const y = top + depth * (i + 0.5) / 7 + Math.sin(x * 0.035 * dir + t * 1.2 + i * 1.9) * 4 * u + Math.sin(x * 0.013 - t * 0.6 * dir + i) * 5 * u;
          x ? ctx.lineTo(x, Math.max(top, y)) : ctx.moveTo(x, Math.max(top, y));
        }
        ctx.stroke();
      }
    }
    ctx.globalCompositeOperation = "source-over";
  }

  function drawSargassum(k) {
    const S = scene;
    for (const m of S.sargassum) {
      m.x += (0.06 + current * 0.3) * u * k;
      if (m.x - m.w > W) m.x = -m.w;
      if (m.x + m.w < 0) m.x = W + m.w;
      const y0 = waveY(m.x);
      for (const l of m.leaves) {
        const x = m.x + l.dx * m.w, y = y0 + 2 * u + l.dy * 26 * u * (1 - Math.abs(l.dx) * 1.2) + Math.sin(t + l.a) * 2 * u;
        ctx.fillStyle = sh(l.b ? "#a89030" : "#7a6a24");
        ctx.save(); ctx.translate(x, y); ctx.rotate(l.a + Math.sin(t * 0.8 + l.a) * 0.2);
        ctx.beginPath(); ctx.ellipse(0, 0, 7 * u, 2.6 * u, 0, 0, TAU); ctx.fill();
        if (l.b) { ctx.fillStyle = sh("#c8a840"); ctx.beginPath(); ctx.arc(6 * u, 3 * u, 2 * u, 0, TAU); ctx.fill(); }
        ctx.restore();
      }
    }
  }

  // ---- finds on the floor ----------------------------------------------------
  function drawWheel(g) {
    const s = g.s, wood = sh("#7a5232"), dark = sh("#4a3020");
    ctx.save(); ctx.translate(g.x, sandY(g.x) + 6 * u - s * 0.55); ctx.rotate(g.tilt);
    ctx.strokeStyle = wood; ctx.lineCap = "round";
    ctx.lineWidth = s * 0.1;
    for (let i = 0; i < 8; i++) {
      const a = g.spin + i * TAU / 8;
      ctx.beginPath(); ctx.moveTo(Math.cos(a) * s * 0.12, Math.sin(a) * s * 0.12); ctx.lineTo(Math.cos(a) * s * 0.85, Math.sin(a) * s * 0.85); ctx.stroke();
    }
    ctx.lineWidth = s * 0.12; ctx.strokeStyle = dark;
    ctx.beginPath(); ctx.arc(0, 0, s * 0.6, 0, TAU); ctx.stroke();
    ctx.fillStyle = sh("#a88a5a"); ctx.beginPath(); ctx.arc(0, 0, s * 0.14, 0, TAU); ctx.fill();
    overgrowWheel(g, s);
    ctx.restore();
  }

  function drawIdol(g, k) {
    g.ph += 0.02 * k;
    const s = g.s, gold = sh("#d8a830"), dark = sh("#8a6418");
    ctx.save(); ctx.translate(g.x, sandY(g.x) + 6 * u);
    ctx.fillStyle = gold;
    // a small squat golden statue with big eyes
    ctx.beginPath(); ctx.moveTo(-s * 0.45, 0); ctx.lineTo(-s * 0.4, -s * 0.6); ctx.lineTo(s * 0.4, -s * 0.6); ctx.lineTo(s * 0.45, 0); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.ellipse(0, -s * 0.9, s * 0.42, s * 0.36, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-s * 0.3, -s * 1.2); ctx.lineTo(0, -s * 1.5); ctx.lineTo(s * 0.3, -s * 1.2); ctx.fill();
    ctx.fillStyle = dark;
    for (const ex of [-0.16, 0.16]) { ctx.beginPath(); ctx.arc(ex * s, -s * 0.95, s * 0.08, 0, TAU); ctx.fill(); }
    ctx.fillRect(-s * 0.15, -s * 0.74, s * 0.3, s * 0.05);
    ctx.fillRect(-s * 0.3, -s * 0.35, s * 0.6, s * 0.05);
    ctx.fillStyle = "#e84a3a"; ctx.beginPath(); ctx.arc(0, -s * 0.48, s * 0.06, 0, TAU); ctx.fill();
    // it glitters now and then
    const tw = Math.max(0, Math.sin(g.ph * 3)) ** 8;
    if (tw > 0.05) star(s * 0.25, -s * 1.1, s * 0.25 * tw + 1, `rgba(255,250,210,${tw})`);
    ctx.restore();
  }

  function drawPhonebox(g) {
    const s = g.s, red = sh("#c0302a"), dark = sh("#7a1c18"), glass = sh("#3a5a68", 0.1);
    ctx.save(); ctx.translate(g.x, sandY(g.x) + 8 * u); ctx.rotate(g.tilt); ctx.translate(0, -s * 0.5);
    ctx.fillStyle = red; ctx.fillRect(-s * 0.5, -s * 2.4, s, s * 2.4);
    ctx.beginPath(); ctx.moveTo(-s * 0.55, -s * 2.4); ctx.quadraticCurveTo(0, -s * 2.75, s * 0.55, -s * 2.4); ctx.fill();
    ctx.fillStyle = sh("#e8e0c8"); ctx.fillRect(-s * 0.4, -s * 2.3, s * 0.8, s * 0.16);
    ctx.fillStyle = glass;
    for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) ctx.fillRect(-s * 0.38 + c * s * 0.4, -s * 2.0 + r * s * 0.38, s * 0.36, s * 0.32);
    ctx.fillStyle = dark; ctx.fillRect(-s * 0.55, -s * 0.12, s * 1.1, s * 0.12);
    ctx.fillStyle = "rgba(90,130,60,0.5)";
    for (const [x, y, r] of [[-0.3, -0.4, 0.2], [0.35, -1.2, 0.15], [-0.2, -2.5, 0.12]]) { ctx.beginPath(); ctx.arc(x * s, y * s, r * s, 0, TAU); ctx.fill(); }
    ctx.restore();
  }

  // A sponge stands still, so its outlines are made once per spot and size. Each layer is a path and how it is painted:
  // c and d are the light and dark colour, lit a veil of light, and a line has a width.
  function spongeLayers(p, x, y) {
    const w = p.w, h = p.h, L = [], put = (how, wide) => { const path = new Path2D(); L.push({ path, how, wide }); return path; };
    const foot = (o, r) => { o.ellipse(x, y, r, w * 0.3, 0, Math.PI, TAU); o.closePath(); };
    if (p.type === "barrel") {
      let o = put("c"); foot(o, w * 1.05);
      o.moveTo(x - w * 0.62, y); o.bezierCurveTo(x - w * 0.95, y - h * 0.35, x - w * 1.2, y - h * 0.7, x - w * 0.88, y - h); o.lineTo(x + w * 0.88, y - h); o.bezierCurveTo(x + w * 1.2, y - h * 0.7, x + w * 0.95, y - h * 0.35, x + w * 0.62, y); o.closePath();
      // its ridges run from the foot to the rim, and the light falls along the left side
      o = put("d", Math.max(0.8, w * 0.08));
      for (const q of [-0.72, -0.38, 0, 0.38, 0.72]) { o.moveTo(x + q * w * 0.62, y - w * 0.04); o.bezierCurveTo(x + q * w * 0.95, y - h * 0.35, x + q * w * 1.2, y - h * 0.7, x + q * w * 0.95, y - h); }
      o = put("lit"); o.moveTo(x - w * 0.62, y); o.bezierCurveTo(x - w * 0.95, y - h * 0.35, x - w * 1.2, y - h * 0.7, x - w * 0.88, y - h); o.lineTo(x - w * 0.5, y - h); o.bezierCurveTo(x - w * 0.68, y - h * 0.7, x - w * 0.54, y - h * 0.35, x - w * 0.35, y); o.closePath();
      put("c").ellipse(x, y - h, w * 0.98, w * 0.3, 0, 0, TAU); L.push({ path: L[3].path, how: "lit" });
      put("d").ellipse(x, y - h, w * 0.74, w * 0.19, 0, 0, TAU);
      return L;
    }
    // three tubes that lean away from each other, wider towards the top, with a thick rim and pores
    // (they never cross, so all three go in one path per layer)
    const body = put("c"), side = put("lit", w * 0.13), rim = put("lit"), dark = put("d");
    foot(body, w * 1.2);
    for (let i = 0; i < 3; i++) {
      const th = h * (0.6 + 0.2 * ((i + 1) % 3)), bx = x + (i - 1) * w * 0.55, tx = bx + ((i - 1) * 0.38 + 0.1) * w, ty = y - th, a = w * 0.23, b = w * 0.31, at = q => bx + (tx - bx) * q * q;
      let o = body; o.moveTo(bx - a, y); o.quadraticCurveTo(bx - a * 0.9, y - th * 0.55, tx - b, ty); o.lineTo(tx + b, ty); o.quadraticCurveTo(bx + a * 1.1, y - th * 0.55, bx + a, y); o.closePath();
      o.moveTo(tx + b * 1.12, ty); o.ellipse(tx, ty, b * 1.12, w * 0.14, 0, 0, TAU);
      o = side; o.moveTo(at(0.15) - a * 0.45, y - th * 0.15); o.quadraticCurveTo(bx - a * 0.4, y - th * 0.6, tx - b * 0.5, ty + w * 0.17);
      rim.moveTo(tx + b * 1.12, ty); rim.ellipse(tx, ty, b * 1.12, w * 0.14, 0, 0, TAU);
      o = dark; for (let j = 0; j < 5; j++) { const q = 0.22 + j * 0.15, px = at(q) + (j % 2 ? 0.45 : -0.1) * a, r = w * 0.035; o.moveTo(px + r, y - th * q); o.arc(px, y - th * q, r, 0, TAU); }
      o.moveTo(tx + b * 0.74, ty); o.ellipse(tx, ty, b * 0.74, w * 0.08, 0, 0, TAU);
    }
    return L;
  }
  function drawSponges(g) {
    ctx.lineCap = "butt";
    for (const p of g.parts) {
      const x = g.x + p.dx, y = sandY(x) + 6 * u, spot = x + " " + y + " " + p.w + " " + p.h;
      if (p.spot !== spot) { p.spot = spot; p.layers = spongeLayers(p, x, y); }
      const paint = { c: sh(p.color), d: sh(p.color, 0.25), lit: "rgba(255,255,255,0.13)" };
      for (const l of p.layers) if (l.wide) { ctx.strokeStyle = paint[l.how]; ctx.lineWidth = l.wide; ctx.stroke(l.path); } else fillWith(l.path, paint[l.how]);
    }
  }
  Object.assign(GROUND_DRAW, { wheel: drawWheel, idol: drawIdol, phonebox: drawPhonebox, sponges: drawSponges });

  // ---- animals ----------------------------------------------------------------
  // A parrotfish bites at the coral now and then and leaves a puff of fine white sand.
  const PARROT_BODY = "M 50 2 C 48 -12 36 -22 14 -23 C -10 -24 -30 -16 -42 -5 L -42 5 C -30 15 -10 22 12 22 C 34 21 46 14 50 2 Z";
  const PARROT_DORSAL = "M 32 -18 C 12 -36 -24 -32 -40 -3 L -34 -4 C -22 -20 6 -24 32 -18 Z";
  const PARROT_ANAL = "M 14 20 C -4 32 -28 26 -40 3 L -34 4 C -24 17 -4 21 14 20 Z";
  const PARROT_TAIL = "M 10 -6 L 1 -6 C -7 -10 -13 -17 -20 -20 C -15 -8 -15 8 -20 20 C -13 17 -7 10 1 6 L 10 6 Z";
  const PARROT_BEAK = "M 47 -5 C 55 -5 60 -1 60 2 C 60 5 55 8 47 7 C 49 3 49 -1 47 -5 Z";
  function drawParrot(p, k) {
    // at night it sleeps near the floor, wrapped in a see-through bubble of slime that it blows around itself
    p.sleep = (p.sleep || 0) + ((night > 0.6 ? 1 : 0) - (p.sleep || 0)) * Math.min(1, 0.01 * k);
    p.ph += 0.06 * k * (1 - p.sleep * 0.8);
    p.cool -= k / 60;
    if (p.nibble > 0) p.nibble -= k / 60;
    else if (p.cool <= 0 && p.sleep < 0.2) { p.cool = 4 + Math.random() * 6; p.nibble = 1.4; }
    if (Math.abs(p.tx - p.x) < 10 * u) p.tx = Math.max(40 * u, Math.min(W - 40 * u, p.x + (Math.random() - 0.5) * 420 * u));
    const dx = p.tx - p.x;
    if (p.nibble <= 0) { p.x += Math.sign(dx) * 0.5 * u * k * (1 - p.sleep); if (Math.abs(dx) > 5 * u && p.sleep < 0.5) p.dir = Math.sign(dx); }
    const floor = sandY(p.x), dip = p.nibble > 0 ? Math.sin(Math.min(1, (1.4 - p.nibble) / 1.4) * Math.PI) : 0;
    const y = floor - 46 * u + p.sleep * 24 * u + dip * 30 * u + Math.sin(p.ph * 0.4) * 4 * u, s = p.s;
    if (p.sleep > 0.05) {
      ctx.save(); ctx.globalAlpha = p.sleep;
      ctx.fillStyle = "rgba(220,240,255,0.14)"; ctx.strokeStyle = "rgba(230,245,255,0.45)"; ctx.lineWidth = 1.2 * u;
      ctx.beginPath(); ctx.ellipse(p.x, y, s * 0.72, s * 0.42, 0, 0, TAU); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.beginPath(); ctx.ellipse(p.x - s * 0.25, y - s * 0.22, s * 0.16, s * 0.05, -0.4, 0, TAU); ctx.fill();
      ctx.restore();
    }
    p.cy = y;
    if (dip > 0.95 && k > 0 && Math.random() < 0.3) puff(p.x + p.dir * s * 0.5, floor + 2 * u, 2);
    ctx.save(); ctx.translate(p.x, y); ctx.scale(faceOf(p) * s / 100, s / 100); ctx.rotate(dip * 0.5);
    const body = sh(p.hue), dark = sh(p.hue, 0.3), pink = sh("#f08ab0");
    // a parrotfish: a deep body with a long low dorsal and anal fin, scales outlined in pink,
    // a lyre-shaped tail and the fused white teeth that make its beak
    ctx.fillStyle = dark;
    ctx.save(); ctx.translate(-44, 0); ctx.rotate(Math.sin(p.ph) * 0.3); ctx.fill(P(PARROT_TAIL)); ctx.restore();
    ctx.fill(P(PARROT_DORSAL)); ctx.fill(P(PARROT_ANAL));
    ctx.fillStyle = body; ctx.fill(P(PARROT_BODY));
    ctx.save(); ctx.clip(P(PARROT_BODY));
    ctx.strokeStyle = pink; ctx.lineWidth = 1.6;
    for (let r = -1; r <= 1; r++) for (let i = -3; i <= 2 - (r & 1); i++) { ctx.beginPath(); ctx.arc(i * 10 + (r & 1) * 5, r * 9, 5, -1.1, 1.1); ctx.stroke(); }
    // the head is a different colour, with pink lines around the eye
    ctx.fillStyle = sh("#f2c060", 0.05); ctx.globalAlpha *= 0.55; ctx.beginPath(); ctx.ellipse(40, -2, 14, 20, 0, 0, TAU); ctx.fill(); ctx.globalAlpha /= 0.55;
    ctx.beginPath(); ctx.moveTo(48, -4); ctx.lineTo(28, -10); ctx.moveTo(48, 4); ctx.lineTo(28, 8); ctx.stroke();
    ctx.restore();
    ctx.save(); ctx.translate(6, 1); ctx.scale(0.55, 0.55); ctx.translate(34, 8); ctx.rotate(Math.sin(p.ph * 2) * 0.3); ctx.translate(-34, -8); ctx.fillStyle = dark; ctx.globalAlpha *= 0.8; ctx.fill(P(FISH_PEC)); ctx.restore();
    ctx.fillStyle = sh("#f2eee0"); ctx.fill(P(PARROT_BEAK));
    ctx.strokeStyle = "rgba(0,0,0,0.25)"; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(48, 1.5); ctx.lineTo(57, 1.5); ctx.stroke();
    ctx.fillStyle = "#fff8e0"; ctx.beginPath(); ctx.arc(36, -7, 4.2, 0, TAU); ctx.fill();
    eye(36.6, -7, 2.8, "#101010");
    ctx.restore();
  }

  function drawBoxfish(b, k) {
    b.ph += 0.15 * k;
    if (Math.abs(b.tx - b.x) < 10 * u) b.tx = Math.max(40 * u, Math.min(W - 40 * u, b.x + (Math.random() - 0.5) * 300 * u));
    const dx = b.tx - b.x;
    b.x += Math.sign(dx) * 0.35 * u * k;
    if (Math.abs(dx) > 5 * u) b.dir = Math.sign(dx);
    const y = b.y + Math.sin(b.ph * 0.1) * 8 * u, s = b.s;
    b.cy = y;
    ctx.save(); ctx.translate(b.x, y); ctx.scale(faceOf(b), 1);
    const yel = sh("#f2d030"), dark = sh("#b89818");
    ctx.fillStyle = dark;
    ctx.save(); ctx.translate(-s * 0.6, 0); ctx.rotate(Math.sin(b.ph) * 0.4);
    ctx.beginPath(); ctx.moveTo(0, -s * 0.06); ctx.quadraticCurveTo(-s * 0.2, -s * 0.24, -s * 0.34, -s * 0.2); ctx.quadraticCurveTo(-s * 0.28, 0, -s * 0.34, s * 0.2); ctx.quadraticCurveTo(-s * 0.2, s * 0.24, 0, s * 0.06); ctx.fill();
    ctx.restore();
    // a small dorsal and anal fin near the tail, rippling
    ctx.fillStyle = sca("#e6c85a", 0.75);
    for (const sd of [-1, 1]) { ctx.save(); ctx.translate(-s * 0.42, sd * s * 0.38); ctx.scale(1, -sd); ctx.rotate(Math.sin(b.ph * 1.5 + sd) * 0.25); ctx.beginPath(); ctx.moveTo(s * 0.08, 0); ctx.quadraticCurveTo(0, -s * 0.2, -s * 0.12, -s * 0.12); ctx.lineTo(-s * 0.08, 0); ctx.fill(); ctx.restore(); }
    ctx.fillStyle = yel;
    const r = s * 0.12;
    ctx.beginPath();
    ctx.moveTo(-s * 0.6 + r, -s * 0.4); ctx.lineTo(s * 0.5 - r, -s * 0.4); ctx.quadraticCurveTo(s * 0.55, -s * 0.4, s * 0.55, -s * 0.3);
    ctx.lineTo(s * 0.55, s * 0.3); ctx.quadraticCurveTo(s * 0.55, s * 0.4, s * 0.5 - r, s * 0.4); ctx.lineTo(-s * 0.6 + r, s * 0.4);
    ctx.quadraticCurveTo(-s * 0.65, s * 0.4, -s * 0.65, s * 0.3); ctx.lineTo(-s * 0.65, -s * 0.3); ctx.quadraticCurveTo(-s * 0.65, -s * 0.4, -s * 0.6 + r, -s * 0.4);
    ctx.fill();
    // the light falls from above: a deeper yellow back, a paler belly
    ctx.save(); ctx.clip();
    ctx.fillStyle = dark; ctx.globalAlpha = 0.55; ctx.fillRect(-s * 0.7, -s * 0.45, s * 1.3, s * 0.18);
    ctx.fillStyle = sh("#f8e890"); ctx.globalAlpha = 0.8; ctx.fillRect(-s * 0.7, s * 0.24, s * 1.3, s * 0.2);
    ctx.restore();
    ctx.fillStyle = "#1a1a1a";
    for (let i = 0; i < 12; i++) { if (i === 3) continue; ctx.beginPath(); ctx.arc(-s * 0.45 + (i % 4) * s * 0.26, -s * 0.22 + Math.floor(i / 4) * s * 0.22, s * 0.04, 0, TAU); ctx.fill(); }
    ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(s * 0.3, -s * 0.15, s * 0.1, 0, TAU); ctx.fill();
    eye(s * 0.33, -s * 0.15, s * 0.05, "#101010");
    ctx.fillStyle = sh("#e8a030"); ctx.beginPath(); ctx.ellipse(s * 0.58, s * 0.08, s * 0.06, s * 0.05, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = sca("#f0dc78", 0.6);
    ctx.beginPath(); ctx.ellipse(s * 0.05, s * 0.18, s * 0.06, s * 0.14 * (0.6 + 0.4 * Math.sin(b.ph * 2)), 0.4, 0, TAU); ctx.fill();
    ctx.restore();
  }

  // A goby keeps watch at the burrow while the pistol shrimp digs; now and then the shrimp snaps its claw with a loud click.
  function drawPistol(p, k) {
    p.ph += 0.05 * k;
    p.cool -= k / 60;
    p.out = Math.max(0, Math.min(1, p.out + (Math.sin(p.ph * 0.3) > -0.2 ? 0.03 : -0.05) * k));
    if (p.cool <= 0) {
      p.cool = 4 + Math.random() * 6; p.snap = 1;
      rings.push({ x: p.x + 22 * u, y: sandY(p.x) - 4 * u, r: 2 * u, a: 0.9 });
      sfxClick();
    }
    p.snap = Math.max(0, p.snap - 0.05 * k);
    const x = p.x, y = sandY(x) + 5 * u;
    ctx.save(); ctx.translate(x, y);
    // a small mound of sand around the burrow
    ctx.fillStyle = sh(water.sand[0], 0.05);
    ctx.beginPath(); ctx.ellipse(0, 0, 16 * u, 5 * u, 0, Math.PI, TAU); ctx.fill();
    ctx.fillStyle = "rgba(0,0,0,0.55)"; ctx.beginPath(); ctx.ellipse(0, 0, 7 * u, 3 * u, 0, 0, TAU); ctx.fill();
    // the yellow watchman goby keeps watch at the entrance
    ctx.save(); ctx.translate(-5 * u, -6.5 * u); ctx.rotate(-0.12); ctx.scale(22 * u / 100, 22 * u / 100);
    drawGobyShape(sh("#f2c830"), sh("#c8961a"), sh("#4aa8f0"), p.ph);
    ctx.restore();
    // the shrimp comes out to push sand
    const sx = 4 * u + p.out * 9 * u, body = sh("#e8603a"), stripe = sh("#f2d0a0");
    ctx.save(); ctx.translate(sx, -2.5 * u);
    ctx.strokeStyle = body; ctx.lineWidth = 0.7 * u; ctx.lineCap = "round";
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo((-2 + i * 2) * u, 1 * u); ctx.lineTo((-2.5 + i * 2) * u, 3 * u); ctx.stroke(); }
    ctx.fillStyle = body;
    ctx.beginPath(); ctx.moveTo(-7 * u, 0); ctx.lineTo(-9.5 * u, -2 * u); ctx.lineTo(-9.5 * u, 2 * u); ctx.closePath(); ctx.fill();
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.ellipse((-5.5 + i * 2.6) * u, 0, 1.8 * u, 2.2 * u, 0, 0, TAU); ctx.fill(); }
    ctx.strokeStyle = stripe; ctx.lineWidth = 0.6 * u;
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo((-5.5 + i * 2.6) * u, -2 * u); ctx.lineTo((-5.5 + i * 2.6) * u, 2 * u); ctx.stroke(); }
    // one claw is much bigger than the other: that is the one that snaps
    ctx.fillStyle = body;
    ctx.save(); ctx.translate(4 * u, -0.5 * u); ctx.rotate(-0.15);
    ctx.scale(u, u);
    ctx.beginPath(); ctx.ellipse(3, 0, 3.9, 2.4, 0, 0, TAU); ctx.fill();
    fillWith(P("M 3.4 2.3 C 6.4 2.6 8.8 1.8 9.8 -0.2 C 8.4 0.5 7 0.4 5.6 -0.6 Z"), body); // the fixed finger
    ctx.translate(5.4, -0.9); ctx.rotate(-(1 - p.snap) * 0.5); // the finger that snaps, hinged in the claw
    fillWith(P("M -0.8 0.5 C -1 -0.6 0 -1.4 1.4 -1.3 C 3 -1.2 4.2 -0.4 4.4 0.8 C 2.8 0.4 1.4 0.6 0 1 Z"), stripe);
    ctx.restore();
    ctx.strokeStyle = sh("#f0a070"); ctx.lineWidth = 0.5 * u;
    ctx.beginPath(); ctx.moveTo(3 * u, -1.5 * u); ctx.quadraticCurveTo(8 * u, -7 * u, 13 * u, -5 * u); ctx.moveTo(3 * u, -1.5 * u); ctx.quadraticCurveTo(7 * u, -8 * u, 11 * u, -8.5 * u); ctx.stroke();
    eye(2.6 * u, -1.6 * u, 0.6 * u, "#101010");
    ctx.restore();
    if (p.snap > 0.5) { ctx.fillStyle = `rgba(255,255,255,${p.snap})`; ctx.beginPath(); ctx.arc(sx + 15 * u, -4.5 * u, 4 * u * p.snap, 0, TAU); ctx.fill(); }
    ctx.restore();
  }

  // A sargassumfish clings to the floating weed, perfectly camouflaged, and gulps at passing prey. Its breast fins are little hands
  // that hold on to a strand; its ragged outline looks just like the weed.
  const FROG_BODY = "M 43 5 C 45 -7 39 -19 29 -25 C 28 -28 27 -31 25 -34 C 22 -33 20 -32 18 -30 C 10 -36 0 -37 -8 -34 C -10 -37 -12 -39 -15 -40 C -17 -37 -18 -34 -19 -31 C -30 -26 -38 -15 -42 -8 L -42 9 C -37 17 -32 23 -26 27 C -27 30 -27 33 -26 36 C -23 35 -20 33 -18 32 C -8 38 6 39 16 35 C 18 37 20 39 23 40 C 25 37 26 34 27 31 C 37 25 42 15 43 5 Z";
  const FROG_TAIL = "M 8 -8 C -4 -12 -13 -17 -24 -17 C -22 -13 -22 -10 -23 -8 C -26 -8 -28 -7 -30 -5 C -27 -3 -26 -1 -26 1 C -28 3 -29 5 -30 8 C -27 8 -25 9 -23 10 C -23 13 -23 15 -24 18 C -12 18 -4 13 8 9 Z";
  const FROG_FINS = "M 10 -30 C 6 -45 -2 -51 -10 -48 C -12 -50 -14 -52 -17 -53 C -18 -50 -20 -48 -21 -46 C -24 -47 -27 -47 -30 -46 C -30 -42 -31 -39 -33 -36 C -36 -35 -38 -33 -40 -30 L -36 -14 Z M -6 30 C -7 36 -8 41 -10 46 C -13 44 -16 43 -19 43 C -21 45 -23 46 -26 47 C -27 42 -29 38 -32 34 C -34 32 -36 29 -38 26 L -30 12 Z";
  const FROG_HAND = "M -7 -6 C -9 5 -6 14 -1 19 C -3 22 -4 25 -4 28 C -1 27 1 26 3 24 C 4 27 6 30 9 32 C 10 29 11 26 11 23 C 14 24 17 24 20 23 C 18 20 16 17 14 15 C 14 6 12 -2 7 -7 Z";
  const FROG_BLOTCH = "M -30 -8 C -22 -18 -10 -16 -10 -8 C -14 -2 -26 2 -30 -8 Z M -4 -26 C 4 -30 12 -26 10 -20 C 4 -16 -4 -18 -4 -26 Z M -20 12 C -14 6 -2 10 -4 18 C -10 24 -20 22 -20 12 Z M 6 0 C 12 -4 17 0 15 6 C 10 10 4 6 6 0 Z M 12 20 C 18 16 25 18 23 24 C 18 29 11 27 12 20 Z M 27 -17 C 31 -17 35 -13 34 -10 C 31 -10 27 -13 27 -17 Z";
  const FROG_STRAND = "M -40 54 C -8 64 36 58 56 30 C 68 10 66 -30 58 -64", FROG_LEAVES = [[-34, 56, 2.6], [-14, 60, 1.9], [26, 54, 0.9], [44, 43, 2.3], [60, 18, 0.1], [63, -8, -2.6], [62, -34, -0.5]];
  function drawFrog(f, k) {
    f.ph += 0.03 * k;
    f.cool -= k / 60;
    if (f.cool <= 0) { f.cool = 5 + Math.random() * 6; f.gulp = 1; }
    f.gulp = Math.max(0, f.gulp - 0.04 * k);
    const m = f.mat, x = m.x + f.dx * m.w, y = waveY(x) + 24 * u + Math.sin(f.ph) * 2 * u, s = f.s;
    f.cx = x; f.cy = y;
    const body = sh("#b8902e"), dark = sh("#6a5218");
    ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(f.ph * 0.7) * 0.08);
    ctx.scale(s / 100, s / 100);
    // the strand it holds on to
    ctx.strokeStyle = sh("#7a6a24"); ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.stroke(P(FROG_STRAND));
    ctx.fillStyle = sh("#a89030"); for (const [lx, ly, a] of FROG_LEAVES) { ctx.beginPath(); ctx.ellipse(lx + Math.cos(a) * 11, ly + Math.sin(a) * 11, 13, 4.6, a + Math.sin(f.ph + lx) * 0.05, 0, TAU); ctx.fill(); }
    ctx.save(); ctx.translate(-40, 1); ctx.rotate(Math.sin(f.ph * 1.3) * 0.16); ctx.scale(0.92 + 0.08 * Math.cos(f.ph * 1.3), 1); fillWith(P(FROG_TAIL), body); ctx.restore();
    ctx.save(); ctx.transform(1, 0, Math.sin(f.ph * 1.1) * 0.05, 1, 0, 0); fillWith(P(FROG_FINS), body); fillWith(P(FROG_FINS), "rgba(0,0,0,0.14)"); ctx.restore();
    // the hands shift their grip one after the other
    const hand = (x, y, ph, far) => { ctx.save(); ctx.translate(x, y); ctx.rotate(0.1 + Math.max(0, Math.sin(f.ph * 0.8 + ph)) ** 3 * -0.35); fillWith(P(FROG_HAND), body); if (far) fillWith(P(FROG_HAND), "rgba(0,0,0,0.2)"); ctx.restore(); };
    hand(22, 27, 2.4, true);
    fillWith(P(FROG_BODY), body); fillWith(P(FROG_BLOTCH), dark);
    ctx.fillStyle = "rgba(255,250,220,0.55)"; ctx.beginPath(); for (const [x, y] of [[-34, 6], [-16, -24], [-2, -6], [2, 27], [20, 12], [16, -12]]) { ctx.moveTo(x + 1.5, y); ctx.arc(x, y, 1.5, 0, TAU); } ctx.fill();
    // the little fishing rod on its head: it hangs still, then twitches the tuft at its tip
    const cast = Math.sin(f.ph * 0.9) * 4 + Math.max(0, Math.sin(f.ph * 0.9)) ** 2 * Math.sin(f.ph * 11) * 5, tx = 55 + cast * 0.3, ty = -45 + cast;
    ctx.strokeStyle = dark; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(29, -25); ctx.quadraticCurveTo(40, -50, tx, ty); ctx.stroke();
    ctx.fillStyle = sh("#e8d070"); ctx.beginPath(); ctx.ellipse(tx, ty, 5, 3.6, 0.4, 0, TAU); ctx.ellipse(tx + 3, ty + 3.4, 3, 2.2, 1.2, 0, TAU); ctx.fill();
    // the mouth is turned up, and opens wide in a gulp
    ctx.save(); ctx.translate(39, 5); ctx.rotate(-0.35); ctx.fillStyle = "#1a1408"; ctx.beginPath(); ctx.ellipse(0, 0, 6, 1.8 + f.gulp * 11, 0, 0, TAU); ctx.fill(); ctx.restore();
    ctx.fillStyle = "#f0e8a0"; ctx.beginPath(); ctx.arc(24, -10, 5.6, 0, TAU); ctx.fill();
    eye(25, -10, 3.2, "#101010");
    hand(-2, 27, 0);
    ctx.restore();
  }

  // A Japanese spider crab picks its way over the floor on very long legs.
  function drawSpider(c, k) {
    const alarm = near(c.x, sandY(c.x) - c.s, 130 * u) > 0;
    c.alarm = (c.alarm || 0) + ((alarm ? 1 : 0) - (c.alarm || 0)) * Math.min(1, 0.08 * k);
    if (alarm) c.pause = Math.max(c.pause, 0.5);
    if (c.pause > 0) c.pause -= k / 60;
    else {
      c.x += c.dir * c.speed * u * k; c.leg += 0.12 * k;
      if (Math.random() < 0.003 * k) c.pause = 1 + Math.random() * 3;
    }
    if (c.x < scene.floorL + 40 * u) c.dir = 1;
    if (c.x > scene.floorR - 40 * u) c.dir = -1;
    const s = c.s, y = sandY(c.x) + 5 * u, body = sh("#d8783a"), joint = sh("#f0d8b0");
    floorShade(c, c.x, y, s * 1.5);
    ctx.save(); ctx.translate(c.x, y);
    ctx.strokeStyle = body; ctx.lineWidth = Math.max(1, s * 0.06); ctx.lineCap = "round"; ctx.lineJoin = "round";
    for (let i = 0; i < 4; i++) {
      for (const side of [-1, 1]) {
        const ph = c.leg + i * 0.8 + (side > 0 ? Math.PI : 0), lift = Math.max(0, Math.sin(ph)) * s * 0.15 + (i === 0 ? c.alarm * s * 0.9 : 0);
        const kx = side * s * (0.6 + i * 0.25), ky = -s * (1.0 + i * 0.05) - lift, fx = side * s * (1.1 + i * 0.35) + Math.cos(ph) * s * 0.1;
        ctx.beginPath(); ctx.moveTo(side * s * 0.15, -s * 0.5); ctx.lineTo(kx, ky); ctx.lineTo(fx, -lift * 0.3); ctx.stroke();
        ctx.fillStyle = joint; ctx.beginPath(); ctx.arc(kx, ky, s * 0.04, 0, TAU); ctx.fill();
      }
    }
    ctx.fillStyle = body; ctx.beginPath(); ctx.ellipse(0, -s * 0.55, s * 0.28, s * 0.24, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = joint;
    for (const [px, py] of [[-0.1, -0.6], [0.12, -0.5], [0, -0.7], [-0.15, -0.45]]) { ctx.beginPath(); ctx.arc(px * s, py * s, s * 0.035, 0, TAU); ctx.fill(); }
    eye(c.dir * s * 0.12, -s * 0.76, s * 0.03, "#101010");
    ctx.restore();
  }

  // how hard the floor shakes, 0..1
  const quakeLevel = () => { const a = scene.quake ? scene.quake.age : -1; return a < 0 ? 0 : Math.min(1, a * 2.5) * Math.max(0, 1 - a / 4); };
  // Plants lean with the current; in a quake they are shaken along with the floor, and in a storm the swell rocks them.
  function rocked(fn) {
    const q = quakeLevel(), s = swell;
    if (!q && !s) return fn();
    const was = current;
    current += q * (reduceMotion ? Math.sin(t * 5) * 0.7 : Math.sin(t * 27) * 1.3 + Math.sin(t * 17) * 0.7) + s * Math.sin(t * 1.5) * 1.1;
    try { fn(); } finally { current = was; }
  }
  // A quake on the floor: a low bank of silt that rises along the whole width, and pebbles that hop and roll. They lie still
  // when it is over and sink into the sand.
  // A glass eel: see-through and thin, with a silver shine along the back, a dark thread of a gut and a tiny eye.
  function drawGlassEel(x, y, dir, s, ph) {
    const gold = shinyPal && shinyPal.body, w = s * 0.13, amp = s * 0.14, N = 9, at = f => y + Math.sin(ph - f * 5) * amp * (0.25 + f);
    const line = (a, b, dy) => { ctx.beginPath(); for (let j = 0; j <= N; j++) { const f = a + (b - a) * j / N; ctx[j ? "lineTo" : "moveTo"](x - dir * f * s, at(f) + dy); } ctx.stroke(); };
    ctx.lineCap = ctx.lineJoin = "round";
    // a body that runs to a point: one outline along the back and back along the belly
    ctx.fillStyle = gold ? rgbaOf(gold, 0.75) : "rgba(205,232,240,0.42)"; ctx.beginPath();
    for (let j = 0; j <= N; j++) { const f = j / N; ctx.lineTo(x - dir * f * s, at(f) - w * 0.5 * Math.min(1, 0.55 + f * 4) * (1 - f * f * 0.9)); }
    for (let j = N; j >= 0; j--) { const f = j / N; ctx.lineTo(x - dir * f * s, at(f) + w * 0.5 * Math.min(1, 0.55 + f * 4) * (1 - f * f * 0.9)); }
    ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.arc(x, at(0), w * 0.28, 0, TAU); ctx.fill();
    ctx.lineWidth = w * 0.24; ctx.strokeStyle = "rgba(60,40,50,0.4)"; line(0.14, 0.5, w * 0.12);
    ctx.strokeStyle = gold ? "rgba(255,246,205,0.9)" : "rgba(244,252,255,0.75)"; line(0.06, 0.92, -w * 0.18);
    ctx.fillStyle = "#101820"; ctx.beginPath(); ctx.arc(x - dir * s * 0.035, at(0.035) - w * 0.08, w * 0.17, 0, TAU); ctx.fill();
  }

  function drawQuake(k) {
    const Q = scene.quake;
    if (!Q || !Q.stones) return;
    const q = quakeLevel();
    Q.lie = Q.age >= 0 ? 0 : (Q.lie || 0) + k / 60;
    if (Q.lie > 5) { Q.stones = null; return; }
    const age = Q.age >= 0 ? Q.age : 4 + Q.lie, silt = Math.min(1, age / 1.2) * Math.max(0, 1 - Math.max(0, age - 2.5) / 6.5);
    if (silt > 0.01) {
      // one soft band (many separate clouds are slow on a phone), with a few billows in it
      const x0 = Math.max(0, scene.floorL || 0), x1 = Math.min(W, scene.floorR || W), y = sandY((x0 + x1) / 2) + 8 * u, h = (54 + age * 9) * u, col = hexRgb(water.sand[0]).join(","), g = ctx.createLinearGradient(0, y - h, 0, y);
      g.addColorStop(0, `rgba(${col},0)`); g.addColorStop(0.5, `rgba(${col},${(0.2 * silt).toFixed(3)})`); g.addColorStop(1, `rgba(${col},${(0.5 * silt).toFixed(3)})`);
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x0, y - h);
      for (let i = 0; i <= 30; i++) { const x = x0 + (x1 - x0) * i / 30; ctx.lineTo(x, y - h + (0.5 + 0.5 * Math.sin(x * 0.012 / u + t * 0.5)) * h * 0.3); }
      for (let i = 30; i >= 0; i--) { const x = x0 + (x1 - x0) * i / 30; ctx.lineTo(x, sandY(x) + 8 * u); }
      ctx.fill();
      const n = Math.max(2, Math.round((x1 - x0) / (330 * u)));
      for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * (i + 0.5) / n + Math.sin(t * 0.4 + i) * 12 * u; ctx.save(); ctx.translate(x, sandY(x) - (14 + age * 6) * u); ctx.scale(1.5, 0.6); glow(0, 0, (54 + 14 * Math.sin(i * 5)) * u, col, 0.5 * silt); ctx.restore(); }
    }
    const a = 1 - Math.max(0, Q.lie - 2) / 3, light = sh("#8d8578"), dark = sh("#5d574e");
    ctx.globalAlpha = a;
    for (const p of Q.stones) {
      const go = p.v * q * 1.5 * u * k;
      p.x += go; p.turn += go / p.r;
      const hop = Math.abs(Math.sin(t * 9 + p.ph)) * q * p.r * 1.8, y = sandY(p.x) + 5 * u - hop + p.r * 0.7 * Math.max(0, Q.lie - 2) / 3;
      ctx.save(); ctx.translate(p.x, y); ctx.rotate(p.turn);
      ctx.fillStyle = dark; ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * 0.78, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = light; ctx.beginPath(); ctx.ellipse(-p.r * 0.12, -p.r * 0.16, p.r * 0.7, p.r * 0.48, 0, 0, TAU); ctx.fill();
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  }

  function drawWave2Floor(k) {
    drawQuake(k);
    const S = scene;
    drawFauna(k, "floor");
    if (S.pistol) shinyDraw(S.pistol, () => drawPistol(S.pistol, k));
    if (S.spider) shinyDraw(S.spider, () => drawSpider(S.spider, k));
    if (S.parrot) shinyDraw(S.parrot, () => drawParrot(S.parrot, k));
  }
  function drawWave2Mid(k) {
    const S = scene;
    drawFauna(k, "mid");
    if (S.boxfish) shinyDraw(S.boxfish, () => drawBoxfish(S.boxfish, k));
  }

  // ---- visitors -----------------------------------------------------------
  // A crocodile: a heavy body, a long snout with a raised eye bump and nostrils, bent legs held close,
  // a thick tail that sweeps from side to side, and rows of scutes along the back.
  const CROC_BODY = "M 46 -1 C 44 -3.5 36 -4.5 27 -5 C 24 -7.5 19 -8 15 -6.5 C 6 -7.5 -6 -7.5 -14 -5.5 L -14 5.5 C -6 7.5 6 7.5 14 6.5 C 24 5.5 36 4 46 1.5 Z";
  const CROC_FRONTLEG = "M 0 0 C 3 4 2 8 -3 10 L -9 10.5 C -9 9 -6 8.5 -4 7 C -3 5 -4 3 -4 0 Z";
  const CROC_HINDLEG = "M 0 0 C 4 4 2 9 -5 11 L -12 11 C -12 9.5 -8 9 -6 7.5 C -5 5 -6 2.5 -6 0 Z";
  function drawCrocodile(v) {
    const L = v.size, skin = sh("#5a6a3a"), dark = sh("#3a4628"), belly = sh("#b8b088");
    const y = water.surface ? waveY(v.x) + L * 0.04 : v.y + v.yOff;
    ctx.save(); ctx.translate(v.x, y); ctx.scale(faceOf(v) * L / 100, L / 100);
    // the far legs, a shade darker
    ctx.fillStyle = dark;
    ctx.save(); ctx.translate(10, 4); ctx.rotate(0.3 + Math.sin(v.ph * 2 + 1) * 0.2); ctx.fill(P(CROC_FRONTLEG)); ctx.restore();
    ctx.save(); ctx.translate(-10, 4); ctx.rotate(0.3 + Math.sin(v.ph * 2) * 0.2); ctx.fill(P(CROC_HINDLEG)); ctx.restore();
    // the thick tail, tapering, sweeping in a wave
    ctx.fillStyle = skin;
    const tail = [];
    for (let i = 0; i <= 14; i++) { const f = i / 14; tail.push([-12 - f * 44, Math.sin(v.ph * 3 - f * 3) * 4 * f, 5.5 * (1 - f * 0.9)]); }
    ctx.beginPath(); tail.forEach(([tx, ty, w], i) => i ? ctx.lineTo(tx, ty - w) : ctx.moveTo(tx, ty - w));
    for (let i = tail.length - 1; i >= 0; i--) ctx.lineTo(tail[i][0], tail[i][1] + tail[i][2]);
    ctx.closePath(); ctx.fill();
    ctx.fill(P(CROC_BODY));
    ctx.save(); ctx.clip(P(CROC_BODY)); ctx.fillStyle = belly; ctx.fill(P("M 50 3.2 L 50 10 L -14 10 C -14 6 -8 3.6 2 3.2 Z")); ctx.restore();
    // scutes along the back and the top of the tail
    ctx.fillStyle = dark;
    for (let i = 0; i < 9; i++) { const sx = 12 - i * 3, sy = -6.5 + Math.max(0, i - 4) * 0.28; ctx.beginPath(); ctx.moveTo(sx - 1.2, sy); ctx.lineTo(sx, sy - 2.5); ctx.lineTo(sx + 1.2, sy); ctx.fill(); }
    for (let i = 1; i < 12; i++) { const [tx, ty, w] = tail[i]; ctx.beginPath(); ctx.moveTo(tx - 1.1, ty - w); ctx.lineTo(tx, ty - w - 2.4 * (1 - i / 14)); ctx.lineTo(tx + 1.1, ty - w); ctx.fill(); }
    ctx.globalAlpha *= 0.35;
    for (let i = 0; i < 10; i++) { ctx.beginPath(); ctx.arc(10 - i * 2.6, -3 + (i % 2) * 2.4, 0.9, 0, TAU); ctx.fill(); }
    ctx.globalAlpha /= 0.35;
    // near legs, eye on its bump, nostrils and the teeth along the jaw
    ctx.fillStyle = skin;
    ctx.save(); ctx.translate(8, 5); ctx.rotate(0.3 + Math.sin(v.ph * 2) * 0.2); ctx.fill(P(CROC_FRONTLEG)); ctx.restore();
    ctx.save(); ctx.translate(-12, 5); ctx.rotate(0.3 + Math.sin(v.ph * 2 + 1) * 0.2); ctx.fill(P(CROC_HINDLEG)); ctx.restore();
    ctx.beginPath(); ctx.ellipse(44, -2.4, 2, 1.4, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = "#e8d870"; ctx.beginPath(); ctx.arc(21, -7, 1.6, 0, TAU); ctx.fill();
    ctx.fillStyle = "#101010"; ctx.beginPath(); ctx.ellipse(21, -7, 0.45, 1.3, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(45, -3, 0.5, 0, TAU); ctx.fill();
    ctx.strokeStyle = dark; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.moveTo(46, 0.2); ctx.lineTo(22, 1.2); ctx.quadraticCurveTo(19, 1.4, 17, 0); ctx.stroke();
    ctx.strokeStyle = sh("#f0f0e0"); ctx.lineWidth = 0.6;
    ctx.beginPath(); for (let i = 0; i < 9; i++) { const tx = 22 + i * 2.6; ctx.moveTo(tx, 0.4); ctx.lineTo(tx + 0.6, i % 2 ? 2 : -1.2); } ctx.stroke();
    ctx.restore();
  }

  // A whale shark: a broad flat head with the mouth right at the front, ridges along its flanks, and a checkerboard of pale
  // spots and stripes. Its tail stands as tall as a door and beats slowly.
  const WSH_BODY = "M 50 -3.6 C 49 -8 42 -10.6 32 -11.4 C 18 -12.6 2 -12.4 -12 -9.6 C -24 -7 -33 -4 -42 -2.2 L -42 2.2 C -32 3.4 -22 5.4 -10 7.4 C 4 9.6 20 9.6 32 8.4 C 42 7.4 49 6 50 3 Z";
  const WSH_BELLY = "M 50 1.6 C 42 3.6 32 3.8 20 3.8 C 4 3.8 -12 3 -24 1.8 C -32 1.2 -36 1.4 -42 2.1 L -42 2.2 C -32 3.4 -22 5.4 -10 7.4 C 4 9.6 20 9.6 32 8.4 C 42 7.4 49 6 50 3 Z";
  const WSH_RIDGES = "M 34 -7.8 C 14 -8.8 -8 -7 -40 -1.5 C -8 -6.2 14 -7.9 34 -7.8 Z ";
  const WSH_FINS = "M -5 -9.6 C -9 -17 -14 -22.4 -21 -24.6 C -19.4 -18 -19.4 -13 -21.6 -5.6 Z M -27 -5 C -29.4 -9 -32 -11 -36 -11.6 C -35 -8.6 -35 -6 -36.4 -2 Z M -18 4 C -21 8.4 -24 10.6 -28 11 C -27 8 -27 5.4 -28.4 2 Z";
  const WSH_PEC = "M 24 4 C 19 13 9 21.6 -4 25 C 0 17 3 10 5.6 4.6 C 10 1.8 20 1.6 24 4 Z", WSH_TAIL = "M 6 -2 C -2 -5 -10 -16 -19 -27 C -16 -14 -12.6 -5 -11 0 C -12.6 5 -14.6 11 -17 18 C -10 12 -2 5 6 2 Z";
  const WSH_GILLS = [31.4, 29.5, 27.6, 25.7, 23.8].map(x => `M ${x} -2.6 Q ${x - 1.2} 0.6 ${x} 3.6 Q ${x + 0.1} 0.6 ${x} -2.6 Z`).join(" ");
  // the pattern: a pale bar across the back, then a row of spots, and so on towards the tail
  const WSH_SPOTS = []; let WSH_BARS = "";
  const wshSpot = (x, y, r) => WSH_SPOTS.push([x, y, r]);
  for (let i = 0; i < 11; i++) {
    const x = 27 - i * 5.6, m = x > -6 ? 1 : Math.max(0.25, 1 - (-6 - x) / 44);
    for (let j = 0; j < 3; j++) wshSpot(x, (-8.4 + j * 4.4) * m, (j ? 1.25 : 1) * (0.5 + 0.5 * m));
    if (i < 9) WSH_BARS += `M ${x - 3.1} ${-10 * m} L ${x - 2.5} ${-10 * m} L ${x - 2.9} ${-4.2 * m} L ${x - 2.5} ${1.6 * m} L ${x - 3.1} ${1.6 * m} L ${x - 3.5} ${-4.2 * m} Z `;
  }
  for (const [x, y] of [[44, -5.6], [40, -8], [38, -4.4], [34, -9], [33, -6], [45.6, -2.6], [41, -1.6], [35.4, -1.4]]) wshSpot(x, y, 0.8);
  function drawWhaleshark(v) {
    const L = v.size, skin = sh("#3a5068"), spot = sh("#dfe8ee"), belly = sh("#c8d4dc");
    const w = tailSway(v.ph * 2, 10, -41, 3.6), body = swayP(WSH_BODY, w);
    ctx.save(); ctx.translate(v.x, v.y + v.yOff); ctx.scale(faceOf(v) * L / 100, L / 100);
    ctx.save(); ctx.translate(6, 0); ctx.scale(0.94, 0.76); fillWith(P(WSH_PEC), sh("#2c3e52")); ctx.restore();
    swayTail(P(WSH_TAIL), skin, w);
    fillWith(swayP(WSH_FINS, w), skin);
    fillWith(body, skin); fillWith(swayP(WSH_BELLY, w), belly);
    fillWith(swayP(WSH_RIDGES + WSH_BARS, w), "rgba(255,255,255,0.3)"); 
    ctx.fillStyle = spot; // one by one: a single path with all of them takes far longer
    for (const [x, y, r] of WSH_SPOTS) { ctx.beginPath(); ctx.arc(w.to(x), y + w.at(x), r, 0, TAU); ctx.fill(); }
    // five long gill slits, and the wide mouth that opens to sieve plankton
    fillWith(P(WSH_GILLS), "rgba(0,0,0,0.35)");
    const open = 0.5 + 0.5 * Math.sin(v.ph);
    ctx.fillStyle = "#0e1820"; ctx.beginPath(); ctx.moveTo(50, -3.4); ctx.bezierCurveTo(47.8 - open, -2.4, 47.8 - open, 2.2, 50, 2.9); ctx.fill();
    ctx.save(); ctx.translate(16, 4); ctx.rotate(Math.sin(v.ph * 1.3) * 0.08); ctx.translate(-16, -4); fillWith(P(WSH_PEC), skin); ctx.restore();
    eye(45, 0.8, 0.95, "#101010");
    ctx.restore();
  }

  // A sea lion loops and rolls as it swims.
  // A sea lion looping through the water: a sleek body with a pointed snout and a tiny ear flap,
  // long front flippers that it "flies" with, and hind flippers trailing behind.
  const SL_BODY = "M 46 -1.5 C 44 -6.5 38 -9 32 -9 C 26 -9 22 -7.5 18 -8 C 4 -10 -16 -9.5 -30 -4.5 C -38 -1.5 -42 -0.5 -44 0 C -38 3 -28 6.5 -10 8.5 C 10 10.5 26 8.5 34 4.5 C 40 3 44 1.5 46 -1.5 Z";
  const SL_FLIPPER = "M 0 -2 C -2 8 -6 18 -14 26 C -16.5 28 -19.5 26 -18 23 C -14 14 -10 6 -6 -2.5 Z";
  const SL_HIND = "M 6 -1 C -4 -2 -10 -5.6 -15 -7.5 C -13 -2.5 -13 2.5 -15 7.5 C -10 5.6 -4 2 6 1 Z";
  function drawSealion(v) {
    const L = v.size, skin = sh("#7a5a3a"), light = sh("#a88a64"), dark = sh("#5a4028");
    // it swoops up and down in long waves; its nose follows the way it is swimming, and it stays under the surface
    const amp = 32 * u, wave = v.ph * 1.2;
    let y = v.y + v.yOff + Math.sin(wave) * amp;
    if (water.surface) y = Math.max(y, waveY(v.x) + L * 0.3);
    const climb = Math.cos(wave) * amp * 1.2 * (VISITOR_PHASE.sealion || 0.04), ahead = v.speed || 1.5 * u;
    ctx.save(); ctx.translate(v.x, y); ctx.scale(faceOf(v) * L / 100, L / 100); ctx.rotate(Math.atan2(climb, ahead) * 0.9);
    const beat = Math.sin(v.ph * 4);
    ctx.fillStyle = dark;
    ctx.save(); ctx.translate(14, 3); ctx.rotate(0.5 - beat * 0.45); ctx.fill(P(SL_FLIPPER)); ctx.restore();
    ctx.save(); ctx.translate(-42, 0); ctx.rotate(beat * 0.3); ctx.fill(P(SL_HIND)); ctx.restore();
    ctx.fillStyle = skin; ctx.fill(P(SL_BODY));
    ctx.save(); ctx.clip(P(SL_BODY)); ctx.fillStyle = light; ctx.beginPath(); ctx.ellipse(4, 9, 40, 5, 0.04, 0, TAU); ctx.fill(); ctx.restore();
    ctx.fillStyle = dark; ctx.beginPath(); ctx.ellipse(28, -8.6, 1.6, 1, -0.5, 0, TAU); ctx.fill();
    ctx.fillStyle = skin;
    ctx.save(); ctx.translate(18, 4); ctx.rotate(0.3 + beat * 0.45); ctx.fill(P(SL_FLIPPER)); ctx.restore();
    eye(34, -4.5, 1.6, "#101010");
    ctx.fillStyle = "#101010"; ctx.beginPath(); ctx.arc(45.2, -1.7, 0.9, 0, TAU); ctx.fill();
    ctx.strokeStyle = sh("#d8c8a8"); ctx.lineWidth = 0.4;
    for (const dy of [-1, 0.5, 2]) { ctx.beginPath(); ctx.moveTo(43, dy); ctx.lineTo(50, dy * 2.4); ctx.stroke(); }
    ctx.restore();
  }

  // Seen a little from above: a midnight-blue back full of white rings, a white underside that shows when a wing
  // comes up, a duck-billed snout and a tail like a whip.
  const RAY_SPOTS = [[1.5, 0.42], [-5.5, 0.42], [-12.5, 0.44], [-4, 0.61], [-10.6, 0.62], [-9.6, 0.79]];
  function drawEagleray(v) {
    const skin = sh("#22304a"), spot = sh("#f4f8fa"), under = sh("#dfe8ec"), lit = sh("#4a628a"), ph = v.ph;
    ctx.save(); ctx.translate(v.x, v.y + v.yOff); ctx.scale(faceOf(v) * v.size / 100, v.size / 100);
    ctx.strokeStyle = skin; ctx.lineWidth = 1.5; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(-18, 0); ctx.quadraticCurveTo(-56, Math.sin(ph * 2) * 5, -95, Math.sin(ph * 2 + 1) * 8); ctx.stroke();
    // wing(side, lift): the tip goes up and down, the root stays on the body; lift is the height of the tip
    const wing = tip => { ctx.beginPath(); ctx.moveTo(20, 0); ctx.bezierCurveTo(12, tip * 0.2, 0, tip * 0.7, -14, tip); ctx.bezierCurveTo(-12, tip * 0.6, -16, tip * 0.25, -20, 0); ctx.closePath(); };
    const flap = Math.sin(ph * 3), far = -27 - 13 * flap, near2 = 23 - 12 * flap;
    ctx.fillStyle = lit; wing(far); ctx.fill();
    // the far wing shows a white edge of its underside on the way up
    ctx.save(); wing(far); ctx.clip(); ctx.fillStyle = spot; ctx.beginPath(); for (const [x, q] of RAY_SPOTS) { ctx.moveTo(x + 1.3, far * q); ctx.arc(x, far * q, 1.3, 0, TAU); } ctx.fill(); ctx.restore();
    ctx.fillStyle = under; wing(near2 + 3); ctx.fill(); // its pale underside, from the same shoulder
    ctx.fillStyle = skin; wing(near2); ctx.fill();
    // body and head
    ctx.beginPath(); ctx.moveTo(38, 1); ctx.bezierCurveTo(38, -3, 33, -3, 30, -4.5); ctx.bezierCurveTo(22, -9, -4, -8, -22, 0); ctx.bezierCurveTo(-4, 7, 20, 8, 29, 5); ctx.bezierCurveTo(33, 4.6, 38, 4, 38, 1); ctx.fill();
    ctx.fillStyle = under; ctx.beginPath(); ctx.moveTo(38, 1.6); ctx.quadraticCurveTo(30, 2.2, 20, 5.4); ctx.quadraticCurveTo(27, 6, 30, 4.8); ctx.quadraticCurveTo(37, 4.4, 38, 1.6); ctx.fill();
    ctx.save(); wing(near2); ctx.clip(); ctx.fillStyle = spot; ctx.beginPath(); for (const [x, q] of RAY_SPOTS) if (q > 0.3) { ctx.moveTo(x + 1.6, near2 * q); ctx.ellipse(x, near2 * q, 1.6, 1.6 * Math.min(1, near2 / 24), 0, 0, TAU); } ctx.fill(); ctx.restore();
    ctx.fillStyle = spot; ctx.beginPath(); for (const [x, y] of [[18, -3], [11, -4.4], [4, -3], [-3, -4], [-9, -2]]) { ctx.moveTo(x + 1.3, y); ctx.arc(x, y, 1.3, 0, TAU); } ctx.fill();
    eye(29, -1.6, 1.4, "#101010");
    ctx.restore();
  }

  // The huge boxy head holds the biggest brain on earth; a low hump and a row of knuckles run down the back.
  const SPERM_BODY = "M 50 -8 Q 52 0 48 4.4 L 16.6 8 L 15 10 Q -20 8 -46 1.3 Q -54 -0.2 -46 -2.2 Q -30 -5 -20 -7" + [0, 1, 2, 3, 4].map(i => ` Q ${-18.8 + i * 3.5} -8.8 ${-17 + i * 3.5} -7.5`).join("") + " Q 0 -10 4 -11.2 Q 40 -13.5 50 -8 Z";
  const SPERM_FLUKE = "M 5 -1 Q -5 -3.4 -12 -9 Q -8 0 -12 9 Q -5 3.4 5 1 Z";
  const SPERM_FOLDS = Array.from({ length: 14 }, (_, i) => { const x = 8 - i * 3.5, h = 5 - i * 0.2; return `M ${x} ${-h} Q ${x - 1.2} 0 ${x + 0.4} ${h}`; }).join(" ");
  const SPERM_JAW = "M 46.4 3.6 L 17 7 Q 13 8.6 15.4 10 Q 32 9.8 47 6 Q 47.8 4 46.4 3.6 Z";
  const SPERM_TEETH = Array.from({ length: 9 }, (_, i) => { const x = 45 - i * 2.2, y = 3.9 + i * 0.25; return `M ${x} ${y} L ${x - 0.5} ${y - 1.2} L ${x - 1} ${y + 0.1} Z`; }).join(" ");
  function drawSpermWhaleShape(x, y, dir, L, ph, col, dark) {
    col = sc(col); dark = sc(dark);
    const beat = tailBeat(8, -47, Math.sin(ph * 2) * 5), gape = smooth01(Math.max(0, Math.sin(ph * 0.45 + 2) - 0.55) / 0.45) * 0.2;
    ctx.save(); ctx.translate(x, y); ctx.scale(dir * L / 100, L / 100); ctx.rotate(Math.sin(ph) * 0.02);
    flukeAt(P(SPERM_FLUKE), col, beat, ph * 2, -47);
    // the narrow lower jaw, paler, tucked under the head; now and then it hangs open and shows its teeth
    ctx.save(); ctx.translate(16, 8.6); ctx.rotate(gape); ctx.translate(-16, -8.6);
    if (gape > 0.01) fillWith(P(SPERM_TEETH), "rgba(255,255,255,0.75)");
    fillWith(P(SPERM_JAW), col); fillWith(P(SPERM_JAW), "rgba(255,255,255,0.16)"); ctx.restore();
    fillWith(bendP(SPERM_BODY, beat.at), col);
    ctx.strokeStyle = dark; ctx.lineWidth = Math.max(70 / L, 0.3); ctx.beginPath(); ctx.moveTo(47, 4.5); ctx.lineTo(16.6, 8.1); ctx.stroke();
    // wrinkled skin on the body behind the head
    ctx.globalAlpha *= 0.55; ctx.stroke(bendP(SPERM_FOLDS, beat.at)); ctx.globalAlpha /= 0.55;
    // the blowhole sits at the front of the head, a little to the left
    ctx.lineWidth = Math.max(100 / L, 0.5); ctx.beginPath(); ctx.moveTo(44.2, -8.6); ctx.quadraticCurveTo(45.8, -9.5, 46.6, -8); ctx.stroke();
    eye(18, 4, 0.8, dark);
    ctx.save(); ctx.translate(12, 8); ctx.rotate(0.8 + Math.sin(ph * 1.5) * 0.15); ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, 3, 1.5, 4, 0, 0, TAU); ctx.fill(); ctx.restore();
    ctx.restore();
  }
  const drawSpermwhale = v => drawSpermWhaleShape(v.x, v.y + v.yOff, v.dir, v.size, v.ph, sh("#5a6068"), sh("#3a3e44"));

  Object.assign(VISITOR_DRAW, { crocodile: drawCrocodile, whaleshark: drawWhaleshark, sealion: drawSealion, eagleray: drawEagleray, spermwhale: drawSpermwhale });
  Object.assign(VISITOR_SPEED, { crocodile: 0.5, whaleshark: 0.45, sealion: 1.5, eagleray: 0.8, spermwhale: 0.4 });
  Object.assign(VISITOR_PHASE, { crocodile: 0.02, whaleshark: 0.02, sealion: 0.04, eagleray: 0.03, spermwhale: 0.012 });
  Object.assign(VISITOR_SIZE, {
    crocodile: () => (200 + Math.random() * 60) * u, whaleshark: () => Math.min(W * 0.6, (380 + Math.random() * 120) * u), sealion: () => (90 + Math.random() * 30) * u,
    eagleray: () => (110 + Math.random() * 40) * u, spermwhale: () => Math.min(W * 0.85, (780 + Math.random() * 120) * u),
  });

  // ---- moments and rare things ----------------------------------------------
  function updateWave2(k, dtSec) {
    const S = scene;
    const A = S.aurora;
    if (A.enabled) {
      if (!A.active) {
        A.timer -= dtSec;
        if (A.timer <= 0) { A.timer = 50 + Math.random() * 60; if (night > 0.6 && claim(45)) { A.active = true; A.age = 0; watch("aurora", () => A.active && A.fade > 0.5 && diverMode ? [diver.x, diver.y] : null); } }
      } else {
        A.age += dtSec;
        // it slowly fades in, shimmers for a while, and fades out again
        A.fade = Math.min(1, A.age / 5, Math.max(0, (48 - A.age) / 6));
        if (A.age > 48) { A.active = false; A.fade = 0; }
      }
    }
    // glass eels on their long journey wriggle past in a stream
    const E = S.eels;
    if (E.enabled && !E.list.length) {
      E.timer -= dtSec;
      if (E.timer <= 0) {
        E.timer = 140 + Math.random() * 120;
        if (claim(18)) {
          const dir = Math.random() < 0.5 ? 1 : -1, cy = H * (0.25 + Math.random() * 0.35);
          E.logged = false;
          for (let i = 0; i < 40; i++) {
            const e = { x: dir > 0 ? -20 * u - i * 18 * u - Math.random() * 30 * u : W + 20 * u + i * 18 * u + Math.random() * 30 * u, y: cy + (Math.random() - 0.5) * 70 * u, dir, ph: Math.random() * TAU, s: (19 + Math.random() * 8) * u, sp: 1.2 + Math.random() * 0.5 };
            e.mid = e.y; E.list.push(e);
            maybeShiny("eelmigration", e, 8 * u, () => [e.x, e.y], () => scene.eels.list.includes(e));
          }
        }
      }
    }

    // a seaquake: the screen trembles and sand rises from the floor
    const Q = S.quake;
    if (Q.age < 0 && canvas.style.transform) canvas.style.transform = ""; // a new ocean during a quake
    if (Q.age < 0) {
      Q.timer -= dtSec;
      if (Q.timer <= 0) {
        Q.timer = 220 + Math.random() * 200;
        if (claim(8)) {
          Q.age = 0; Q.stones = Array.from({ length: 22 }, () => ({ x: Math.random() * W, v: (Math.random() < 0.5 ? -1 : 1) * (0.5 + Math.random()), r: (2.5 + Math.random() * 5) * u, ph: Math.random() * TAU, turn: Math.random() * TAU }));
          watch("quake", () => Q.age >= 0 && diverMode ? [diver.x, diver.y] : null); sfxRumble(1); buzz([200, 80, 300]);
          for (const sp of S.species) for (const f of sp.fish) { f.vx += (Math.random() - 0.5) * 6 * u; f.vy += (Math.random() - 0.5) * 3 * u; }
        }
      }
    } else {
      Q.age += dtSec;
      const amp = Math.max(0, 1 - Q.age / 4) * 6 * Math.min(1, 0.25 + Q.age * 1.5);
      // no shaking screen for people who asked their system for less motion
      // a touch larger while it shakes, so the page behind it never shows along the edge
      canvas.style.transform = amp > 0.1 && !reduceMotion ? `scale(${(1 + amp * 1.1 / Math.min(W, H)).toFixed(5)}) translate(${(Math.random() - 0.5) * amp}px,${(Math.random() - 0.5) * amp}px)` : "";
      for (let i = 0; i < 2; i++) if (Q.age < 3.2 && Math.random() < 0.5 * k) { const x = Math.random() * W; puff(x, sandY(x) + 4 * u, 3); }
      if (Q.age > 4) { Q.age = -1; canvas.style.transform = ""; }
    }

    // a march of red crabs crosses the floor
    const C = S.march;
    if (C.enabled && !C.queue.length && !C.list.length) {
      C.timer -= dtSec;
      if (C.timer <= 0) {
        C.timer = 200 + Math.random() * 160;
        if (claim(20)) {
          const dir = Math.random() < 0.5 ? 1 : -1, n = 18 + Math.floor(Math.random() * 12);
          C.logged = false;
          momentShiny("crabmarch", C, 30 * u, () => { const c = C.list[0]; return c ? [c.x, crabY(c.x) - c.s * 0.4] : [-999, -999]; }, () => C.list.length > 0);
          for (let i = 0; i < n; i++) C.queue.push({ dir, s: (8 + Math.random() * 4) * u, speed: 1.1 + Math.random() * 0.5, pause: 0, leg: Math.random() * TAU, color: "#d8302a", leaving: dir });
        }
      }
    }
    if (C.queue.length) {
      C.next -= dtSec;
      if (C.next <= 0) {
        const c = C.queue.shift(); c.x = c.dir > 0 ? -30 : W + 30;
        // some walk a little nearer; the nearest are drawn last (the list is drawn from the back)
        c.lane = S.decor && S.decor.crabY ? 0 : Math.random() * 8 * u; c.next = 2 + Math.random() * 10;
        let at = C.list.findIndex(o => (o.lane || 0) < c.lane); C.list.splice(at < 0 ? C.list.length : at, 0, c); C.next = 0.25 + Math.random() * 0.35;
        c.shinyBase = hexHue(c.color);
        if (C.shiny) c.shiny = "crabmarch";
        else maybeShiny("crab", c, c.s * 0.8, () => [c.x, crabY(c.x) + 5 * u - c.s * 0.45], () => scene.march.list.includes(c));
      }
    }

    // dolphins sometimes blow rings of air that wobble up to the surface
    const v = S.visitor;
    if (v && v.type === "dolphins" && v.ringsLeft === undefined && v.x > W * 0.2 && v.x < W * 0.8) v.ringsLeft = Math.random() < 0.6 ? 3 + Math.floor(Math.random() * 3) : 0;
    if (v && v.ringsLeft > 0) {
      v.ringT = (v.ringT || 0) - dtSec;
      if (v.ringT <= 0) {
        v.ringT = 1.3; v.ringsLeft--;
        const d = v.pod[0];
        if (!v.ringMoment) { v.ringMoment = {}; momentShiny("bubblerings", v.ringMoment, 20 * u, () => S.bubbleRings.length ? [S.bubbleRings[0].x, S.bubbleRings[0].y] : [-999, -999], () => S.bubbleRings.length > 0); }
        // it forms just ahead of the leading dolphin, wherever that is in its leap (see drawDolphins), and opens up from there
        const rx = v.x + d.dx * v.dir + v.dir * v.size * d.sc * 0.56, dive = v.y + d.dy + Math.sin(v.ph * 1.5 + d.ph) * 35 * u + (d.aim || 0);
        S.bubbleRings.push({ x: rx, y: (water.surface ? Math.max(dive, waveY(rx) + v.size * d.sc * 0.15) : dive) - v.size * d.sc * 0.05, r: 14 * u, open: 0, dir: v.dir, tip: 1.15, ph: Math.random() * TAU, shiny: !!v.ringMoment.shiny });
        watch("bubblerings", () => S.bubbleRings.map(r => [r.x, r.y]), 12 * u);
      }
    }

    // every dolphin steers for the ring in front of it and swims through; one that has drifted too high only gets a look
    if (v && v.type === "dolphins") for (const d of v.pod) {
      const x = v.x + d.dx * v.dir, y = v.y + d.dy + Math.sin(v.ph * 1.5 + d.ph) * 35 * u;
      let ring = null, bd = 230 * u;
      for (const r of S.bubbleRings) { const q = (r.x - x) * v.dir; if (q > -v.size * d.sc * 0.1 && q < bd) { bd = q; ring = r; } }
      const want = ring ? Math.max(-75 * u, Math.min(75 * u, ring.y - y)) : 0, was = d.aim || 0;
      d.aim = was + (want - was) * Math.min(1, (ring ? 0.05 : 0.02) * k);
      d.steer = k > 0 ? Math.max(-1.2, Math.min(1.2, (d.aim - was) / (k * u))) : 0;
      if (ring && bd < 6 * u && Math.abs(y + d.aim - ring.y) < 20 * u && !ring.shake) {
        ring.shake = 1;
        for (let i = 0; i < 7; i++) bubbles.push({ x: ring.x + (Math.random() - 0.5) * ring.r * 1.6, y: ring.y + (Math.random() - 0.5) * 10 * u, r: (0.8 + Math.random() * 1.4) * u, ph: Math.random() * TAU });
      }
    }

    const M = S.moby;
    if (M.enabled && !M.active) {
      M.timer -= dtSec;
      if (M.timer <= 0) {
        M.timer = 60 + Math.random() * 50;
        if (claim(25)) {
          M.active = true; M.dir = -rareSide(); M.size = Math.min(W * 0.75, 650 * u);
          M.x = M.dir > 0 ? -M.size * 0.6 : W + M.size * 0.6; M.y = H * (0.3 + Math.random() * 0.2); M.ph = 0; M.logged = false;
        }
      }
    }
  }

  function drawWave2Front(k) {
    const S = scene;
    // glass eels: see-through, with just a dark eye and a silver gut
    const E = S.eels;
    if (E.list.length) {
      ctx.lineCap = "round";
      for (let i = E.list.length - 1; i >= 0; i--) {
        const e = E.list[i];
        e.ph += 0.35 * k; e.x += e.dir * e.sp * u * k;
        e.y = e.mid + Math.sin(e.x / (95 * u) + t * 0.5) * 16 * u; // the whole stream meanders
        if (!E.logged && spot("eelmigration", e.x, e.y, 6 * u)) { E.logged = true; seen("eelmigration", [e.x, e.y]); }
        if (e.x > -40 * u && e.x < W + 40 * u) shinyDraw(e, () => drawGlassEel(e.x, e.y, e.dir, e.s, e.ph));
        if (e.dir > 0 ? e.x > W + 30 * u : e.x < -30 * u) { if (e.shiny) e.dir *= -1; else E.list.splice(i, 1); }
      }
    }
    const C = S.march;
    for (let i = C.list.length - 1; i >= 0; i--) {
      const c = C.list[i];
      if (c.dir > 0 ? c.x > W + 28 : c.x < -28) { if (c.shiny) { c.dir *= -1; c.leaving = c.dir; } else { C.list.splice(i, 1); continue; } }
      if (!C.logged && spot("crabmarch", c.x, crabY(c.x), c.s)) { C.logged = true; seen("crabmarch", [c.x, crabY(c.x)]); sight("crab", [c.x, crabY(c.x)]); }
      // now and then one stops to wave its claw, or hurries past the others
      c.next -= k / 60; c.rush = Math.max(0, (c.rush || 0) - k / 60);
      if (c.next <= 0) { c.next = 6 + Math.random() * 10; if (Math.random() < 0.55) c.halt = 1.4 + Math.random() * 1.2; else c.rush = 1.5 + Math.random() * 2; }
      c.hail = (c.hail || 0) + ((c.halt > 0.25 ? 1 : 0) - (c.hail || 0)) * Math.min(1, 0.14 * k);
      shinyDraw(c, () => drawCrab(c, k));
    }
    S.bubbleRings = S.bubbleRings.filter(r => {
      r.y -= 0.6 * u * k; r.ph += 0.08 * k; r.r += 0.03 * u * k;
      const top = water.surface ? waveY(r.x) + 4 * u : -20 * u;
      if (r.y < top) { if (water.surface) ripples.push({ x: r.x, r: 1, a: 0.6 }); return false; }
      r.open = Math.min(1, r.open + 0.035 * k);
      r.tip *= Math.pow(0.985, k); // it is blown upright, facing the dolphins, and slowly tips over until it lies flat
      if (r.shake) r.shake *= Math.pow(0.985, k);
      return true;
    });
    drawBubbleRings(S.bubbleRings, 1, -1);
    if (S.ghostDiver) shinyDraw(S.ghostDiver, () => drawGhostDiver(S.ghostDiver, k));
    if (S.ghostSub) shinyDraw(S.ghostSub, () => drawGhostSub(S.ghostSub, k));
  }

  // A ring of air, seen at a slant: thicker and brighter in front than behind, with little bubbles that trail along it.
  // part: -1 the far half (behind the dolphins), 1 the near half (in front of them, see 15-frame.js), 0 both.
  function drawBubbleRings(list, a, part) {
    if (!list.length) return;
    ctx.save(); ctx.lineCap = "round";
    for (const r of list) {
      const rgb = MOMENT_GLOW.bubblerings[r.shiny ? 1 : 0], grown = 0.12 + 0.88 * smooth(r.open), line = Math.min(1, grown * 1.4), wob = 0.12 + 0.2 * (r.shake || 0);
      const w = grown * r.r * (1 + Math.sin(r.ph) * wob), h = grown * r.r * 0.32 * (1 - Math.sin(r.ph) * wob * 1.6), rot = Math.sin(r.ph * 0.5) * 0.15 + r.tip * r.dir;
      const arc = (from, to, wide, col, q) => { ctx.strokeStyle = `rgba(${col},${(q * a).toFixed(3)})`; ctx.lineWidth = wide * u * line; ctx.beginPath(); ctx.ellipse(r.x, r.y, w, h, rot, from, to); ctx.stroke(); };
      const dots = (from, n) => {
        ctx.fillStyle = `rgba(${rgb},${(0.85 * a).toFixed(3)})`; ctx.beginPath();
        for (let i = 0; i < n; i++) { const g = from + ((i / n + r.ph * 0.05 + (i * 0.37) % 0.1) % 1) * Math.PI, e = 1.16 + 0.1 * Math.sin(i * 2.6 + r.ph), px = Math.cos(g) * w * e, py = Math.sin(g) * h * e, q = (0.7 + (i * 7) % 3 * 0.35) * u * line, x = r.x + px * Math.cos(rot) - py * Math.sin(rot), y = r.y + px * Math.sin(rot) + py * Math.cos(rot); ctx.moveTo(x + q, y); ctx.arc(x, y, q, 0, TAU); }
        ctx.fill();
      };
      if (part <= 0) { arc(Math.PI, TAU, 2.4, rgb, 0.45); dots(Math.PI, 5); }
      if (part >= 0) { arc(0, Math.PI, 4.2, rgb, 0.6); arc(0.35, Math.PI - 0.7, 1.4, "255,255,255", 0.9); dots(0, 6); }
    }
    ctx.restore();
  }

  // Moby Dick: a white sperm whale glides past, far away.
  function drawMoby(k) {
    const M = scene.moby;
    if (!M.active) return;
    M.x += M.dir * 0.5 * u * k; M.ph += 0.012 * k;
    // Far away: its colours are mixed with the water. It is not drawn see-through, because then its fluke, jaw and flipper
    // show lighter where they lie over the body.
    drawSpermWhaleShape(M.x, M.y + Math.sin(M.ph * 0.7) * 8 * u, M.dir, M.size, M.ph, sh("#eceae4", 0.05), sh("#a8a6a0", 0.05));
    if (!M.logged && spot("mobydick", M.x, M.y, M.size * 0.3)) { M.logged = true; seen("mobydick", [M.x, M.y]); }
    if (M.dir > 0 ? M.x > W + M.size * 0.7 : M.x < -M.size * 0.7) { if (M.shiny) M.dir *= -1; else M.active = false; }
  }

  // The ghost of a diver: the same diver you swim with yourself, but pale green and see-through,
  // with an empty dark mask and a slow lazy kick.
  function drawGhostDiverShape(x, y, dir, s, ph, alpha) {
    const L = s * 1.55;
    asOne(x + dir * L * 0.12, y, L * 0.95, L * 0.5, alpha, () => {
      ctx.scale(dir, 1); ctx.rotate(Math.sin(ph * 0.9) * 0.08);
      drawDiverBody(L, ph * 2.2, { suit: dimmed("#96ffd7", 0.8), fin: dimmed("#96ffd7", 0.6), tank: dimmed("#cdffeb", 0.9), gear: dimmed("#96ffd7", 0.65), mask: dimmed("#061e20", 1), hollow: true });
    });
  }
  // Around him hangs a faint rim of light; he carries a small lamp and leaves a wisp of light behind.
  function drawGhostLight(x, y, dir, s, ph, alpha) {
    const L = s * 1.55, rgb = hexRgb(sc("#96ffd7")).join(",");
    for (const [dx, r] of [[-0.35, 0.42], [0, 0.46], [0.32, 0.4]]) glow(x + dir * L * dx, y, L * r, rgb, alpha * 0.5);
    const x0 = x - dir * L * 0.8, len = L * 1.9, g = ctx.createLinearGradient(x0, 0, x0 - dir * len, 0);
    g.addColorStop(0, sca("#96ffd7", 0)); g.addColorStop(0.2, sca("#96ffd7", alpha * 0.75)); g.addColorStop(1, sca("#96ffd7", 0));
    ctx.fillStyle = g;
    for (const o of [0, 2.1]) {
      const at = i => [x0 - dir * len * i / 12, y + Math.sin(ph * 1.6 - i * 0.5 + o) * L * (0.03 + 0.011 * i)];
      ctx.beginPath();
      for (let i = 0; i <= 12; i++) { const [px, py] = at(i); i ? ctx.lineTo(px, py - L * 0.035 * Math.sin(i / 12 * Math.PI)) : ctx.moveTo(px, py); }
      for (let i = 11; i > 0; i--) { const [px, py] = at(i); ctx.lineTo(px, py + L * 0.035 * Math.sin(i / 12 * Math.PI)); }
      ctx.closePath(); ctx.fill();
    }
    const lx = x + dir * L * 0.43, ly = y + L * 0.05 + Math.sin(ph * 0.9) * dir * 0.08 * L * 0.4, f = 0.85 + 0.15 * Math.sin(ph * 5);
    glow(lx, ly, L * 0.2, hexRgb(sc("#cdffeb")).join(","), Math.min(0.7, alpha * 1.3 * f));
    ctx.fillStyle = sca("#cdffeb", Math.min(1, alpha * 2.6 * f)); ctx.beginPath(); ctx.arc(lx, ly, L * 0.028, 0, TAU); ctx.fill();
  }
  function drawGhostDiver(g, k) {
    g.ph += 0.02 * k;
    g.x += g.dir * 0.22 * u * k;
    if (g.x > W + 60 * u) g.x = -60 * u;
    if (g.x < -60 * u) g.x = W + 60 * u;
    const y = g.y + Math.sin(g.ph * 0.8) * 16 * u, a = 0.3 + 0.1 * Math.sin(t * 1.1) + 0.4 * night;
    g.cy = y;
    ctx.globalCompositeOperation = "lighter";
    drawGhostLight(g.x, y, g.dir, 30 * u, g.ph, a);
    drawGhostDiverShape(g.x, y, g.dir, 30 * u, g.ph, a);
    ctx.globalCompositeOperation = "source-over";
    if (!g.logged && spot("ghostdiver", g.x, y, 24 * u)) { g.logged = true; seen("ghostdiver", [g.x, y]); }
  }

  // The ghost of the same little submarine that sails the oceans: pale green and see-through, with faintly
  // flickering portholes, a strand or two of seaweed, and now and then a pale beam from its headlight.
  function drawGhostSubShape(x, y, dir, L, ph, alpha) {
    const pose = () => { ctx.scale(dir * L / 100, L / 100); ctx.rotate(Math.sin(ph * 0.7) * 0.02); };
    ctx.save(); ctx.translate(x, y); pose();
    ctx.globalAlpha *= alpha;
    // the headlight beam sweeps now and then
    const beam = Math.max(0, Math.sin(ph * 0.25) - 0.4) / 0.6;
    if (beam > 0) {
      const a = Math.sin(ph * 0.6) * 0.25, gr = ctx.createRadialGradient(0, 0, 2, 0, 0, 86);
      gr.addColorStop(0, sca("#d8fff0", 0.35 * beam)); gr.addColorStop(1, sca("#d8fff0", 0));
      ctx.save(); ctx.translate(44, 3); ctx.rotate(a); ctx.fillStyle = gr;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 86, -0.23, 0.23); ctx.closePath(); ctx.fill(); ctx.restore();
    }
    ctx.restore();
    asOne(x, y, L * 0.64, L * 0.42, alpha, () => { pose(); drawGhostSubHull(ph); });
    // the light of the three portholes comes on top of the hull, so it really glows and flickers
    ctx.save(); ctx.translate(x, y); pose();
    ctx.globalAlpha *= alpha;
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = sca("#e8fff4", 0.77 + 0.23 * Math.sin(ph * 3 + i * 1.7));
      ctx.beginPath(); ctx.arc(-20 + i * 17, -1, 3.5, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }
  function drawGhostSubHull(ph) {
    // a strand or two of seaweed hangs from the hull
    ctx.strokeStyle = dimmed("#5ad0a0", 0.45); ctx.lineWidth = 0.9; ctx.lineCap = "round";
    for (const [sx, len] of [[-22, 7], [6, 5], [24, 8]]) {
      ctx.beginPath(); ctx.moveTo(sx, 12); ctx.quadraticCurveTo(sx - 2 + Math.sin(ph * 1.5 + sx) * 2, 12 + len * 0.6, sx - 3 + Math.sin(ph + sx) * 3, 12 + len); ctx.stroke();
    }
    // the same shape as the submarine: round hull, tower, periscope, tail fin and propeller
    const hull = dimmed("#9affd8", 0.7), dark = dimmed("#3a8a74", 0.8);
    ctx.fillStyle = hull;
    ctx.beginPath(); ctx.roundRect(-45, -13, 90, 26, 13); ctx.fill();
    ctx.beginPath(); ctx.roundRect(-12, -26, 26, 15, 4); ctx.fill();
    ctx.strokeStyle = hull; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(2, -26); ctx.lineTo(2, -36); ctx.lineTo(8, -36); ctx.stroke();
    ctx.fillStyle = dark;
    ctx.beginPath(); ctx.moveTo(-42, -4); ctx.lineTo(-55, -16); ctx.lineTo(-55, 16); ctx.lineTo(-42, 4); ctx.fill();
    ctx.beginPath(); ctx.ellipse(-57, 0, 1.5, Math.abs(Math.sin(ph * 6)) * 10 + 2, 0, 0, TAU); ctx.fill();
    // patches where the ghost is thin
    ctx.fillStyle = dimmed("#9affd8", 0.42);
    for (const [hx, hy, r] of [[-30, 6, 3], [30, -6, 2.4], [16, 8, 2]]) { ctx.beginPath(); ctx.ellipse(hx, hy, r * 1.3, r, 0.3, 0, TAU); ctx.fill(); }
    // the rims of the three portholes, and the headlight
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = dark; ctx.beginPath(); ctx.arc(-20 + i * 17, -1, 5, 0, TAU); ctx.fill();
      ctx.fillStyle = hull; ctx.beginPath(); ctx.arc(-20 + i * 17, -1, 3.5, 0, TAU); ctx.fill();
    }
    ctx.fillStyle = dimmed("#d8fff0", 0.9); ctx.beginPath(); ctx.arc(44, 3, 3, 0, TAU); ctx.fill();
  }
  function drawGhostSub(g, k) {
    g.ph += 0.02 * k;
    g.x += g.dir * 0.18 * u * k;
    const L = 130 * u;
    if (g.x > W + L) g.x = -L;
    if (g.x < -L) g.x = W + L;
    const y = g.y + Math.sin(g.ph * 0.6) * 12 * u, a = 0.2 + 0.1 * Math.sin(t * 0.9 + 1) + 0.2 * night;
    g.cy = y;
    ctx.globalCompositeOperation = "lighter";
    drawGhostSubShape(g.x, y, g.dir, L, g.ph, a);
    ctx.globalCompositeOperation = "source-over";
    if (!g.logged && spot("ghostsub", g.x, y, 50 * u)) { g.logged = true; seen("ghostsub", [g.x, y]); }
  }

  // The northern lights shimmer through the surface in green and violet curtains.
  function drawAurora() {
    const A = scene.aurora;
    if (!A || !A.fade) return;
    const lv = A.fade * Math.min(1, Math.max(0, night - 0.1) / 0.6);
    if (lv <= 0) return;
    const c1 = "110,255,170", c2 = "170,120,255";
    ctx.globalCompositeOperation = "lighter";
    // a soft glow of colour over the upper water
    const wash = ctx.createLinearGradient(0, 0, 0, H * 0.75);
    wash.addColorStop(0, `rgba(${c1},${0.22 * lv})`);
    wash.addColorStop(0.5, `rgba(${c2},${0.08 * lv})`);
    wash.addColorStop(1, `rgba(${c2},0)`);
    ctx.fillStyle = wash; ctx.fillRect(0, 0, W, H * 0.75);
    // waving curtains of light that hang down through the surface
    const h = H * 0.6, g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, `rgba(${c1},1)`);
    g.addColorStop(0.45, `rgba(${c1},0.6)`);
    g.addColorStop(0.75, `rgba(${c2},0.35)`);
    g.addColorStop(1, `rgba(${c2},0)`);
    ctx.fillStyle = g;
    // strips that meet exactly on whole pixels: an overlap would show as a bright line. The waving is in the pattern itself.
    const step = Math.max(1, Math.round(3 * u * dpr)) / dpr;
    for (let x = 0; x < W; x += step) {
      const xs = x - Math.sin(t * 0.5 + x * 0.01) * 3 * u;
      const w1 = 0.5 + 0.5 * Math.sin(xs * 0.0045 + t * 0.35), w2 = 0.5 + 0.5 * Math.sin(xs * 0.012 - t * 0.7 + 1.3);
      const a = 0.42 * lv * (0.15 + 0.85 * w1 * w2);
      if (a < 0.02) continue;
      const lift = (1 - (0.45 + 0.55 * w1)) * h; // shorter curtains sit higher up
      ctx.globalAlpha = a;
      ctx.translate(x, -lift); ctx.fillRect(0, 0, step, h); ctx.translate(-x, lift);
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
  }

  function drawWave2Top(k) {
    drawFauna(k, "top");
    drawSargassum(k);
    if (scene.frogfish) shinyDraw(scene.frogfish, () => drawFrog(scene.frogfish, k));
  }

  // ---- the diver's sonar ------------------------------------------------------
  // A ping goes out from the diver. If something rare lives in this ocean, a golden echo comes back from its direction.
  const SONAR_HINTS = {
    mermaid: ["Er klinkt een zacht gezang terug...", "A soft song echoes back..."],
    kraken: ["Er antwoordt iets enorms uit de diepte...", "Something enormous answers from the deep..."],
    megalodon: ["Een gigantische schaduw weerkaatst je sonar...", "A gigantic shadow bounces your sonar back..."],
    whalefall: ["Je sonar vindt grote botten op de bodem...", "Your sonar finds huge bones on the seabed..."],
    serpent: ["Iets lang en kronkelends weerkaatst je sonar...", "Something long and winding bounces your sonar back..."],
    goldpearl: ["Er glinstert iets kostbaars in een schelp...", "Something precious glints inside a shell..."],
    mobydick: ["Een witte reus antwoordt met diepe klikken...", "A white giant answers with deep clicks..."],
    ghost: ["De echo komt hol en spookachtig terug...", "The echo comes back hollow and ghostly..."],
    ghostdiver: ["Er tikt iets terug, als een oude koperen helm...", "Something taps back, like an old copper helmet..."],
    ghostsub: ["Een oude sonar pingt terug... maar er vaart niets.", "An old sonar pings back... but nothing is sailing there."],
  };

  // The side a rare thing comes in from, chosen once per ocean. The sonar echo comes from that side,
  // and the thing itself really does arrive from there.
  function rareSide() {
    const so = scene.sonar;
    if (!so.side) so.side = Math.random() < 0.5 ? -1 : 1;
    return so.side;
  }
  function sonarSource(S) {
    const r = S.rares[0], side = rareSide(), off = side < 0 ? -80 * u : W + 80 * u;
    const g = S.ground.find(x => x.kind === (r === "goldpearl" ? "clam" : "whalefall") && (r !== "goldpearl" || x.pearl === "gold"));
    if ((r === "goldpearl" || r === "whalefall") && g) return [g.x, sandY(g.x) - 10 * u];
    if (r === "ghost" && S.ghost) return [S.ghost.x, S.ghost.y + tideDrop() - (S.ghost.img ? S.ghost.img.height * 0.3 : 0)];
    if (r === "ghostdiver" && S.ghostDiver) return [S.ghostDiver.x, S.ghostDiver.cy || S.ghostDiver.y];
    if (r === "ghostsub" && S.ghostSub) return [S.ghostSub.x, S.ghostSub.cy || S.ghostSub.y];
    // the kraken reaches up from the bottom, on its side of the ocean
    if (r === "kraken") return S.kraken.active && S.kraken.eye ? [S.kraken.eye.x, S.kraken.eye.y] : [side < 0 ? W * 0.15 : W * 0.85, H + 60 * u];
    if (r === "leviathan") return S.leviathan && S.leviathan.active && S.leviathan.eye ? S.leviathan.eye : [off, H * 0.55];
    if (r === "lighthouse" && S.lighthouse) return [S.lighthouse.x, waveY(S.lighthouse.x) + 40 * u];
    if (r === "megalodon") return S.megalodon.active ? [S.megalodon.x, S.megalodon.y] : [off, H * 0.45];
    if (r === "mobydick") return S.moby.active ? [S.moby.x, S.moby.y] : [off, H * 0.4];
    if (r === "serpent") return S.serpent.active ? [S.serpent.hx || off, S.serpent.hy || H * 0.4] : [off, H * 0.4];
    if (r === "mermaid") { const v = S.visitor; return v && v.type === "mermaid" ? [v.x, v.y + v.yOff] : [off, H * 0.4]; }
    return [off, H * 0.45];
  }

  function sonarPing() {
    const S = scene, so = S.sonar;
    if (!diverMode || so.cool > 0) return;
    so.cool = 5;
    so.rings.push({ x: diver.x, y: diver.y, r: 6 * u, a: 0.8, gold: false });
    so.rings.push({ x: diver.x, y: diver.y, r: -30 * u, a: 0.8, gold: false });
    tone({ freqs: [[1500, 0], [1420, 0.4]], dur: 0.7, gain: 0.06, attack: 0.005, release: 0.5, verb: 0.9 });
    buzz(20);
    so.echoAt = 1.3;
  }

  // where the echo comes from, in words, so it does not depend on seeing the golden rings
  function echoSide(dx, dy) {
    const far = Math.max(Math.abs(dx), Math.abs(dy)) * 0.4;
    const left = dx < 0, up = dy < 0, h = Math.abs(dx) > far, v = Math.abs(dy) > far;
    if (Math.hypot(dx, dy) < 60 * u || (!h && !v)) return L("(Vlak bij je duiker.)", "(Right by your diver.)");
    const nl = (h ? (left ? "links" : "rechts") : "") + (v ? (up ? "boven" : h ? "onder" : "beneden") : "");
    const en = h && v ? `the ${up ? "upper" : "lower"} ${left ? "left" : "right"}` : h ? `the ${left ? "left" : "right"}` : up ? "above" : "below";
    return L(`(Het komt van ${nl}.)`, `(It comes from ${en}.)`);
  }
  function updateAndDrawSonar(k, dtSec) {
    const S = scene, so = S.sonar;
    if (so.cool > 0) so.cool -= dtSec;
    sonarBtn.classList.toggle("cooling", so.cool > 0);
    if (so.echoAt > 0) {
      so.echoAt -= dtSec;
      if (so.echoAt <= 0) {
        if (S.rares.length) {
          const [sx, sy] = sonarSource(S);
          for (let i = 0; i < 3; i++) so.rings.push({ x: sx, y: sy, r: -i * 40 * u, a: 0.9, gold: true });
          so.dir = Math.atan2(sy - diver.y, sx - diver.x); so.arrow = 2.5;
          tone({ type: "triangle", freqs: [[900, 0], [1200, 0.25], [1000, 0.6]], dur: 0.9, gain: 0.05, attack: 0.02, release: 0.5, verb: 0.9 });
          buzz([30, 60, 30]);
          const h = SONAR_HINTS[S.rares[0]];
          toast((h ? L(h[0], h[1]) : L("Er komt een gouden echo terug!", "A golden echo comes back!")) + " " + echoSide(sx - diver.x, sy - diver.y));
        } else {
          toast(L("Alleen stilte. Hier zwemt niets zeldzaams.", "Only silence. Nothing rare swims here."));
        }
      }
    }
    // Myth hunter reward: the arrow keeps pointing to the rare thing in this ocean
    if (rewards.has("gr") && diverMode && S.rares.length) {
      const [sx, sy] = sonarSource(S);
      so.dir = Math.atan2(sy - diver.y, sx - diver.x); so.arrow = Math.max(so.arrow || 0, 1.2);
    }
    if (!so.rings.length && !(so.arrow > 0)) return;
    ctx.globalCompositeOperation = "lighter";
    so.rings = so.rings.filter(r => {
      r.r += (r.gold ? 4.5 : 5) * u * k;
      if (r.r < 0) return true;
      r.a -= (r.gold ? 0.006 : 0.008) * k;
      if (r.a <= 0) return false;
      // the golden echo is drawn solid, so it stands out in bright water too
      ctx.globalCompositeOperation = r.gold ? "source-over" : "lighter";
      if (r.gold) { ctx.strokeStyle = `rgba(90,60,10,${r.a * 0.5})`; ctx.lineWidth = 5 * u; ctx.beginPath(); ctx.arc(r.x, r.y, r.r, 0, TAU); ctx.stroke(); }
      ctx.strokeStyle = r.gold ? `rgba(255,200,80,${r.a})` : `rgba(140,230,255,${r.a * 0.8})`;
      ctx.lineWidth = (r.gold ? 3 : 2) * u;
      ctx.beginPath(); ctx.arc(r.x, r.y, r.r, 0, TAU); ctx.stroke();
      return true;
    });
    // a small golden arrow by the diver points to where the echo came from
    if (so.arrow > 0 && diverMode) {
      so.arrow -= dtSec;
      const a = Math.min(1, so.arrow), d = (DIVER_L - 2) * u, x = diver.x + Math.cos(so.dir) * d, y = diver.y + Math.sin(so.dir) * d;
      ctx.globalCompositeOperation = "source-over";
      ctx.save(); ctx.translate(x, y); ctx.rotate(so.dir);
      ctx.beginPath(); ctx.moveTo(12 * u, 0); ctx.lineTo(-6 * u, -8 * u); ctx.lineTo(-1 * u, 0); ctx.lineTo(-6 * u, 8 * u); ctx.closePath();
      ctx.fillStyle = `rgba(255,200,80,${a})`; ctx.fill();
      ctx.strokeStyle = `rgba(90,60,10,${0.7 * a})`; ctx.lineWidth = 1.5 * u; ctx.stroke();
      ctx.restore();
    }
    ctx.globalCompositeOperation = "source-over";
  }

  // ---- logbook pictures -------------------------------------------------------
  Object.assign(THUMBS, {
    wheel: () => drawWheel({ x: 60, s: 32, tilt: 0.2, spin: 0.3, look: "sargasso" }),
    idol: () => drawIdol({ x: 60, s: 26, ph: Math.PI / 6 }, 0),
    phonebox: () => drawPhonebox({ x: 46, s: 20, tilt: 0.9 }),
    sponges: () => drawSponges({ x: 60, parts: [{ dx: -26, h: 50, w: 16, color: "#d8743a", type: "barrel" }, { dx: 18, h: 44, w: 14, color: "#9a5ab8", type: "tube" }, { dx: 40, h: 26, w: 10, color: "#e0b83a", type: "barrel" }] }),
    parrotfish: () => { scene.parrot = null; drawParrot({ x: 60, dir: 1, s: 60, ph: 1, tx: 1000, nibble: 0, cool: 1e9, hue: "#3fbfa8" }, 0); },
    boxfish: () => drawBoxfish({ x: 60, y: 42, dir: 1, s: 40, ph: 1, tx: 1000 }, 0),
    pistol: () => { ctx.save(); ctx.translate(56, 58); ctx.scale(1.7, 1.7); ctx.translate(-58, -72); drawPistol({ x: 58, ph: 1, cool: 1e9, snap: 0.8, out: 1 }, 0); ctx.restore(); },
    sargassumfish: () => {
      const m = { x: 60, w: 110, ph: 0, leaves: Array.from({ length: 26 }, (_, i) => ({ dx: ((i * 37) % 100) / 100 - 0.5, dy: ((i * 53) % 100) / 100, a: i * 1.3, b: i % 3 === 0 })) };
      scene.sargassum = [m]; ctx.save(); ctx.globalAlpha = 0.55; drawSargassum(0); ctx.restore();
      drawFrog({ mat: m, dx: 0, s: 46, ph: 0, gulp: 0.5, cool: 1e9 }, 0);
    },

    spidercrab: () => drawSpider({ x: 60, dir: 1, s: 24, leg: 0.5, speed: 0, pause: 9 }, 0),
    crocodile: () => drawCrocodile({ x: 65, y: 40, dir: 1, size: 104, ph: 0, yOff: 0 }),
    whaleshark: () => drawWhaleshark({ x: 62, y: 42, dir: 1, size: 104, ph: 0, yOff: 0 }),
    sealion: () => drawSealion({ x: 60, y: 42, dir: 1, size: 100, ph: 0, yOff: 0 }),
    eagleray: () => drawEagleray({ x: 64, y: 44, dir: 1, size: 80, ph: 0.5, yOff: 0 }),
    spermwhale: () => drawSpermwhale({ x: 58, y: 44, dir: 1, size: 100, ph: 0, yOff: 0 }),
    eelmigration: () => {
      for (let i = 0; i < 11; i++) drawGlassEel(36 + (i * 31) % 78, 10 + i * 6, 1, 28, i);
    },
    quake: () => {
      // a little deeper than they lie in the sea, so the sand in front covers their flat undersides
      ctx.save(); ctx.translate(0, 6); drawRocks({ x: 60, stones: [[-26, 24, 16], [4, 30, 20], [30, 18, 13]] }); ctx.restore();
      ctx.strokeStyle = "rgba(255,255,255,0.7)"; ctx.lineWidth = 1.5;
      for (const [x, y] of [[20, 30], [100, 34], [60, 14]]) { ctx.beginPath(); ctx.moveTo(x - 6, y); ctx.lineTo(x - 2, y - 4); ctx.lineTo(x + 2, y + 4); ctx.lineTo(x + 6, y); ctx.stroke(); }
      dust = []; for (let i = 0; i < 18; i++) dust.push({ x: 8 + (i * 47) % 104, y: 71 - ((i * 29) % 17) * 0.8, vx: 0, vy: 0, r: 3 + (i * 7) % 5, a: 0.22 }); drawDust(0);
    },
    crabmarch: () => { for (let i = 0; i < 6; i++) drawCrab({ x: 12 + i * 19, dir: 1, s: 12, speed: 0, pause: 9, leg: i, color: "#d8302a", leaving: 1 }, 0); },
    bubblerings: () => {
      drawDolphin(30, 56, 1, -0.2, 50, 0);
      drawBubbleRings([[70, 42, 11, 0.7], [84, 25, 12, 0.3], [96, 10, 13, 0]].map(([x, y, r, tip], i) => ({ x, y, r, tip, dir: 1, open: 1, ph: i * 2, shiny: !!shinyPal })), 1, 0);
    },
    aurora: () => {
      const g = ctx.createLinearGradient(0, 0, 0, TH); g.addColorStop(0, "#0c2238"); g.addColorStop(1, "#03080e");
      ctx.fillStyle = g; ctx.fillRect(0, 0, TW, TH);
      for (let x = 0; x < TW; x += 0.5) {
        const a = 0.85 * (0.5 + 0.5 * Math.sin(x * 0.08) * Math.sin(x * 0.03 + 1)), len = 40 + 20 * Math.sin(x * 0.05);
        const gg = ctx.createLinearGradient(0, 0, 0, len); gg.addColorStop(0, `rgba(120,255,170,${a})`); gg.addColorStop(1, "rgba(150,120,255,0)");
        ctx.fillStyle = gg; ctx.fillRect(x, 0, 0.5, len);
      }
      ctx.strokeStyle = "rgba(255,255,255,0.4)"; ctx.beginPath(); ctx.moveTo(0, 10); for (let x = 0; x <= TW; x += 6) ctx.lineTo(x, 10 + Math.sin(x * 0.12) * 1.5); ctx.stroke();
    },
    mobydick: () => drawSpermWhaleShape(63, 44, 1, 94, 0, "#eceae4", "#a8a6a0"),
    ghostdiver: () => { drawGhostLight(74, 44, 1, 30, 1, 0.4); drawGhostDiverShape(74, 44, 1, 30, 1, 0.9); },
    ghostsub: () => drawGhostSubShape(62, 46, 1, 82, 1.5, 0.9),
  });

  // ---- bubbles -----------------------------------------------------------
  function updateAndDrawBubbles(k) {
    // with reduced motion nothing drifts across the screen
    if (reduceMotion) { bubbles.length = 0; return; }
    if (Math.random() < 0.03 * k && bubbles.length < 50) {
      const sources = scene.ground.filter(g => g.kind === "chest" || g.kind === "wreck" || g.kind === "vent");
      let x;
      if (sources.length && Math.random() < 0.5) {
        const g = sources[Math.floor(Math.random() * sources.length)];
        x = g.x + (g.kind === "wreck" ? g.dir * 0.13 * g.w : 0);
      } else {
        const from = scene.decor ? scene.decor.bubbles : scene.kelpBack.map(kp => kp.x);
        x = from.length ? from[Math.floor(Math.random() * from.length)] : Math.random() * W;
      }
      const n = 1 + Math.floor(Math.random() * 4);
      for (let i = 0; i < n; i++) bubbles.push({ x: x + (Math.random() - 0.5) * 10 * u, y: sandY(x) - 10 * u - i * 8 * u, r: (1 + Math.random() * 3) * u, ph: Math.random() * TAU });
    }
    ctx.strokeStyle = "rgba(235,250,255,0.55)";
    ctx.lineWidth = Math.max(0.6, 0.8 * u);
    bubbles = bubbles.filter(b => {
      b.y -= (0.5 + b.r * 0.25) * k;
      b.x += Math.sin(t * 3 + b.ph) * 0.3 * k + current * 0.8 * k;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, TAU);
      ctx.stroke();
      return b.y > (water.surface ? waveY(b.x) + 2 * u : -10); // bubbles pop at the surface
    });
  }

  function aqWater(aq) {
    const w = Object.assign({}, WATERS[aq.water], { props: {}, life: {} });
    for (const k of PROP_KEYS) w.props[k] = aq.set.has(k) ? 1 : 0;
    for (const k of LIFE_KEYS) w.life[k] = aq.set.has(k) ? 1 : 0;
    w.visitors = VIS_KEYS.filter(k => aq.set.has(k));
    return w;
  }
  function makeCity(m = 1) { return sub("city", () => makeCityHouses(m)); }
  function makeCityHouses(m) {
    const s = range(26, 34) * u * m, w = Math.min(W * 0.65, 340 * u * m), houses = [];
    let x = s * 1.6;
    while (x < w - s * 2.4) {
      const hw = range(1.4, 2.2) * s;
      houses.push({ dx: x, w: hw, h: range(1.4, 2.6) * s, tilt: range(-0.08, 0.08) });
      x += hw + range(0.3, 0.8) * s;
    }
    return { kind: "city", w, s, houses };
  }
  function presentLife(S) {
    return Object.assign({
      crab: S.crabs.length, starfish: S.starfish.length, urchin: S.urchins.length, octopus: !!S.octopus, ray: !!S.ray,
      eels: S.ground.some(g => g.kind === "eels"), seahorse: S.seahorses.length, puffer: !!S.puffer, angler: !!S.angler,
      moray: !!(S.wreck && S.wreck.moray), squid: S.squids.length, hermit: S.hermits.length, slugs: S.slugs.length,
      comb: S.combs.length, lantern: S.species.some(x => x.lantern), otters: S.otters.length, seal: !!S.seal, penguins: S.penguins.length,
      mantis: !!S.mantis, archer: !!S.archer, cleaners: !!S.station,
      cassiopea: S.cassio.length, lionfish: !!S.lionfish, cuttlefish: !!S.cuttle, lobster: S.lobsters.length, nautilus: !!S.nautilus,
      isopod: S.isopods.length, seadragon: !!S.dragon,
      parrotfish: !!S.parrot, boxfish: !!S.boxfish, pistol: !!S.pistol, sargassumfish: !!S.frogfish, spidercrab: !!S.spider,
    }, faunaPresent(S));
  }

  // Where each kind of animal can be seen, so the diver's lamp can find it.
  function lifePoints(S) {
    const fy = x => sandY(x) + 2 * u, one = o => o ? [o] : null;
    return Object.assign({
      crab: () => S.crabs.map(c => [c.x, crabY(c.x) + 2 * u - c.s * 0.4]), starfish: () => S.starfish.map(f => [f.x, fy(f.x)]),
      urchin: () => S.urchins.map(o => [o.x, fy(o.x)]), octopus: () => S.octopus && [S.octopus.x, fy(S.octopus.x) - 20 * u],
      ray: () => S.ray && [S.ray.x, fy(S.ray.x) - S.ray.lift], eels: () => S.ground.filter(g => g.kind === "eels").map(g => [g.x, fy(g.x) - 30 * u]),
      seahorse: () => S.seahorses.map(h => [h.x, fy(h.x) - h.lift]), puffer: () => S.puffer && [S.puffer.x, S.puffer.y],
      angler: () => S.angler && [S.angler.x, S.angler.y], moray: () => S.wreck && S.wreck.moray && morayHead(S.wreck),
      squid: () => S.squids.map(q => [q.x, q.y]), hermit: () => S.hermits.map(h => [h.x, fy(h.x)]), slugs: () => S.slugs.map(o => [o.x, fy(o.x)]),
      comb: () => S.combs.map(c => [c.x, c.y]), lantern: () => S.species.filter(sp => sp.lantern).flatMap(sp => sp.fish.map(f => [f.x, f.y])),
      otters: () => S.otters.map(o => [o.x, waveY(o.x)]), seal: () => S.seal && [S.seal.x, S.seal.y !== undefined ? S.seal.y : S.seal.y0],
      penguins: () => S.penguins.map(p => [p.x, waveY(p.x) + p.depth * 0.5]), mantis: () => S.mantis && [S.mantis.x, fy(S.mantis.x) - 10 * u],
      archer: () => S.archer && [S.archer.x, waveY(S.archer.x) + 28 * u], cleaners: () => S.station && [S.station.x, fy(S.station.x) - 55 * u],
      cassiopea: () => S.cassio.map(c => [c.x, fy(c.x)]), lionfish: () => S.lionfish && [S.lionfish.x, S.lionfish.cy || S.lionfish.y],
      cuttlefish: () => S.cuttle && [S.cuttle.x, S.cuttle.cy || S.cuttle.y], lobster: () => S.lobsters.map(l => [l.x, fy(l.x)]),
      nautilus: () => S.nautilus && [S.nautilus.x, S.nautilus.cy || S.nautilus.y], isopod: () => S.isopods.map(o => [o.x, fy(o.x)]),
      seadragon: () => S.dragon && [S.dragon.x, S.dragon.cy || S.dragon.y], parrotfish: () => S.parrot && [S.parrot.x, S.parrot.cy || fy(S.parrot.x) - 40 * u],
      boxfish: () => S.boxfish && [S.boxfish.x, S.boxfish.cy || S.boxfish.y], pistol: () => S.pistol && [S.pistol.x, fy(S.pistol.x)],
      sargassumfish: () => S.frogfish && S.frogfish.cx !== undefined && [S.frogfish.cx, S.frogfish.cy], spidercrab: () => S.spider && [S.spider.x, fy(S.spider.x) - 20 * u],
    }, faunaPoints(S));
  }

  // ---- more landmarks ----------------------------------------------------
  function drawPlane(g) {
    const L = g.w, y0 = sandY(g.x) + L * 0.05;
    const metal = sh("#6e7867"), dark = sh("#30362f"), light = sh("#8d977f");
    ctx.save();
    ctx.translate(g.x, y0);
    ctx.scale(faceOf(g), 1);
    ctx.rotate(g.tilt);
    // far wing, sinking into the sand
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(0.16 * L, -0.07 * L); ctx.lineTo(0.02 * L, -0.07 * L); ctx.lineTo(-0.1 * L, 0.06 * L); ctx.lineTo(0.12 * L, 0.06 * L);
    ctx.fill();
    // tail fin and stabiliser
    ctx.fillStyle = metal;
    ctx.beginPath();
    ctx.moveTo(-0.36 * L, -0.14 * L); ctx.lineTo(-0.43 * L, -0.29 * L); ctx.lineTo(-0.49 * L, -0.28 * L); ctx.lineTo(-0.48 * L, -0.12 * L);
    ctx.fill();
    ctx.beginPath(); ctx.ellipse(-0.42 * L, -0.11 * L, 0.08 * L, 0.014 * L, 0.1, 0, TAU); ctx.fill();
    // fuselage with panel lines and rivets
    const body = new Path2D();
    body.moveTo(0.4 * L, -0.175 * L);
    body.lineTo(-0.28 * L, -0.15 * L);
    body.quadraticCurveTo(-0.44 * L, -0.15 * L, -0.49 * L, -0.125 * L);
    body.lineTo(-0.46 * L, -0.09 * L);
    body.lineTo(-0.28 * L, -0.055 * L);
    body.lineTo(0.4 * L, -0.025 * L);
    body.closePath();
    ctx.fillStyle = metal;
    ctx.fill(body);
    ctx.save();
    ctx.clip(body);
    ctx.fillStyle = "rgba(0,0,0,0.22)";
    ctx.fillRect(-0.6 * L, -0.08 * L, 1.2 * L, 0.08 * L);
    ctx.strokeStyle = dark; ctx.lineWidth = Math.max(1, L * 0.003);
    ctx.beginPath();
    for (const px of [-0.3, -0.15, 0.0, 0.2, 0.32]) { ctx.moveTo(px * L, -0.2 * L); ctx.lineTo(px * L + 0.005 * L, 0); }
    ctx.stroke();
    ctx.fillStyle = light;
    for (let i = 0; i < 30; i++) { ctx.beginPath(); ctx.arc((-0.42 + (i % 15) * 0.055) * L, (i < 15 ? -0.135 : -0.06) * L, L * 0.0025, 0, TAU); ctx.fill(); }
    ctx.restore();
    // faded marking
    ctx.fillStyle = "rgba(225,222,205,0.45)";
    ctx.beginPath(); ctx.arc(-0.17 * L, -0.105 * L, 0.03 * L, 0, TAU); ctx.fill();
    ctx.fillStyle = sh("#5a6a8a", 0.1);
    ctx.beginPath(); ctx.arc(-0.17 * L, -0.105 * L, 0.018 * L, 0, TAU); ctx.fill();
    // cockpit
    ctx.fillStyle = "rgba(170,210,225,0.3)";
    ctx.beginPath(); ctx.ellipse(0.1 * L, -0.165 * L, 0.09 * L, 0.05 * L, 0, Math.PI, TAU); ctx.fill();
    ctx.strokeStyle = dark; ctx.lineWidth = Math.max(1, L * 0.004);
    ctx.beginPath();
    ctx.ellipse(0.1 * L, -0.165 * L, 0.09 * L, 0.05 * L, 0, Math.PI, TAU);
    ctx.moveTo(0.07 * L, -0.213 * L); ctx.lineTo(0.06 * L, -0.165 * L);
    ctx.moveTo(0.13 * L, -0.211 * L); ctx.lineTo(0.14 * L, -0.165 * L);
    ctx.stroke();
    // engine and bent propeller
    ctx.fillStyle = dark;
    ctx.beginPath(); ctx.roundRect(0.38 * L, -0.19 * L, 0.07 * L, 0.18 * L, 0.02 * L); ctx.fill();
    ctx.strokeStyle = sh("#4a4a44"); ctx.lineCap = "round"; ctx.lineWidth = 0.018 * L;
    const hx = 0.47 * L, hy = -0.1 * L;
    ctx.beginPath();
    ctx.moveTo(hx, hy); ctx.quadraticCurveTo(hx + 0.01 * L, hy - 0.08 * L, hx + 0.05 * L, hy - 0.13 * L);
    ctx.moveTo(hx, hy); ctx.quadraticCurveTo(hx + 0.03 * L, hy + 0.05 * L, hx + 0.09 * L, hy + 0.06 * L);
    ctx.moveTo(hx, hy); ctx.lineTo(hx - 0.01 * L, hy + 0.12 * L);
    ctx.stroke();
    ctx.fillStyle = sh("#3a3a35");
    ctx.beginPath(); ctx.arc(hx, hy, 0.022 * L, 0, TAU); ctx.fill();
    // near wing, torn off at the end
    ctx.fillStyle = metal;
    ctx.beginPath();
    ctx.moveTo(0.2 * L, -0.06 * L); ctx.lineTo(-0.02 * L, -0.055 * L); ctx.lineTo(-0.06 * L, -0.01 * L);
    ctx.lineTo(0.02 * L, 0.0); ctx.lineTo(0.05 * L, -0.02 * L); ctx.lineTo(0.09 * L, 0.005 * L); ctx.lineTo(0.22 * L, -0.02 * L);
    ctx.fill();
    // growth on the fuselage
    ctx.fillStyle = sh(water.name === "rif" ? "#f2a2c0" : "#5f8a55", 0.1);
    for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc((-0.3 + i * 0.08) * L, (-0.155 + (i % 3) * 0.004) * L, L * (0.006 + (i % 3) * 0.003), 0, TAU); ctx.fill(); }
    ctx.restore();
    // the broken wing tip lies a little way off
    const wx = g.x - g.dir * L * 0.55, wy = sandY(wx) + 4 * u;
    ctx.save();
    ctx.translate(wx, wy);
    ctx.rotate(-0.25 * g.dir);
    ctx.fillStyle = metal;
    ctx.beginPath(); ctx.moveTo(-0.08 * L, 0); ctx.lineTo(0.06 * L, -0.03 * L); ctx.lineTo(0.09 * L, 0.0); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  function drawHelmet(g) {
    const s = g.s, x = g.x, y = sandY(x) + 6 * u;
    const copper = sh("#b8733a"), dark = sh("#6b3f1e"), brass = sh("#c9a24a"), patina = sh("#5a9a85");
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(x - s * 1.25, y); ctx.quadraticCurveTo(x - s * 1.1, y - s * 0.55, x - s * 0.6, y - s * 0.6);
    ctx.lineTo(x + s * 0.6, y - s * 0.6); ctx.quadraticCurveTo(x + s * 1.1, y - s * 0.55, x + s * 1.25, y);
    ctx.fill();
    ctx.fillStyle = brass;
    for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.arc(x + (i - 3) * s * 0.3, y - s * 0.32 - Math.cos((i - 3) / 3) * s * 0.08, s * 0.05, 0, TAU); ctx.fill(); }
    ctx.fillStyle = copper;
    ctx.beginPath(); ctx.arc(x, y - s * 1.25, s, 0, TAU); ctx.fill();
    ctx.fillStyle = "rgba(255,230,190,0.18)";
    ctx.beginPath(); ctx.ellipse(x - s * 0.35, y - s * 1.65, s * 0.35, s * 0.2, -0.5, 0, TAU); ctx.fill();
    ctx.fillStyle = patina;
    for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.arc(x + Math.cos(i * 2.1) * s * 0.75, y - s * 1.25 + Math.sin(i * 2.1) * s * 0.7, s * (0.08 + (i % 3) * 0.04), 0, TAU); ctx.fill(); }
    ctx.fillStyle = brass;
    ctx.fillRect(x - s * 0.1, y - s * 2.4, s * 0.2, s * 0.2);
    for (const side of [-1, 1]) {
      ctx.fillStyle = brass;
      ctx.beginPath(); ctx.arc(x + side * s * 0.78, y - s * 1.2, s * 0.24, 0, TAU); ctx.fill();
      ctx.fillStyle = "#0e1418";
      ctx.beginPath(); ctx.arc(x + side * s * 0.78, y - s * 1.2, s * 0.16, 0, TAU); ctx.fill();
    }
    ctx.fillStyle = brass;
    ctx.beginPath(); ctx.arc(x, y - s * 1.2, s * 0.52, 0, TAU); ctx.fill();
    ctx.fillStyle = "#0b1114";
    ctx.beginPath(); ctx.arc(x, y - s * 1.2, s * 0.42, 0, TAU); ctx.fill();
    // a crab lives inside and ducks when you come close
    if (g.crab) {
      const target = near(x, y - s, 110 * u) ? 0 : 1;
      g.e += (target - g.e) * (target < g.e ? 0.2 : 0.02);
      if (g.e > 0.05) {
        const cy = y - s * 0.95 - g.e * s * 0.25;
        ctx.strokeStyle = sh("#d9543b"); ctx.lineWidth = Math.max(1, s * 0.06);
        ctx.beginPath(); ctx.moveTo(x - s * 0.1, y - s * 0.85); ctx.lineTo(x - s * 0.12, cy); ctx.moveTo(x + s * 0.1, y - s * 0.85); ctx.lineTo(x + s * 0.12, cy); ctx.stroke();
        eye(x - s * 0.12, cy, s * 0.06, "#111"); eye(x + s * 0.12, cy, s * 0.06, "#111");
        ctx.fillStyle = sh("#d9543b");
        ctx.beginPath(); ctx.ellipse(x + s * 0.25, y - s * 0.92 - g.e * s * 0.1, s * 0.12 * g.e, s * 0.08 * g.e, 0.5, 0, TAU); ctx.fill();
      }
    }
    ctx.strokeStyle = brass; ctx.lineWidth = Math.max(1, s * 0.04);
    ctx.beginPath();
    for (let i = -1; i <= 1; i++) { ctx.moveTo(x + i * s * 0.18, y - s * 1.58); ctx.lineTo(x + i * s * 0.18, y - s * 0.82); }
    ctx.stroke();
  }

  function drawMine(g) {
    const s = g.s, bx = g.x, by = sandY(bx) + 6 * u;
    const mx = bx + Math.sin(t * 0.5 + g.ph) * 6 * u + current * 8 * u, my = by - g.h + Math.sin(t * 0.8 + g.ph) * 4 * u;
    ctx.fillStyle = sh("#2e2a28");
    ctx.fillRect(bx - s * 0.6, by - s * 0.5, s * 1.2, s * 0.5);
    ctx.strokeStyle = sh("#4a403a"); ctx.lineWidth = Math.max(1, s * 0.08);
    const links = Math.max(4, Math.round(g.h / (s * 0.35)));
    for (let i = 0; i < links; i++) {
      const f = i / links;
      ctx.beginPath();
      ctx.ellipse(bx + (mx - bx) * f, by - s * 0.5 + (my + s - by + s * 0.5) * f, s * 0.08, s * 0.16, 0, 0, TAU);
      ctx.stroke();
    }
    const rust = sh("#5a3e30"), hi = sh("#7a5a44");
    ctx.strokeStyle = rust; ctx.lineWidth = s * 0.12; ctx.lineCap = "round";
    ctx.fillStyle = rust;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * TAU + 0.2;
      ctx.beginPath(); ctx.moveTo(mx + Math.cos(a) * s * 0.9, my + Math.sin(a) * s * 0.9); ctx.lineTo(mx + Math.cos(a) * s * 1.35, my + Math.sin(a) * s * 1.35); ctx.stroke();
      ctx.beginPath(); ctx.arc(mx + Math.cos(a) * s * 1.38, my + Math.sin(a) * s * 1.38, s * 0.12, 0, TAU); ctx.fill();
    }
    ctx.beginPath(); ctx.arc(mx, my, s, 0, TAU); ctx.fill();
    ctx.fillStyle = hi;
    ctx.fillRect(mx - s, my - s * 0.06, s * 2, s * 0.12);
    ctx.fillStyle = "rgba(255,255,255,0.08)";
    ctx.beginPath(); ctx.arc(mx - s * 0.35, my - s * 0.35, s * 0.35, 0, TAU); ctx.fill();
  }

  function drawArch(g) {
    const s = g.s, x = g.x, y = sandY(x) + 8 * u;
    const rock = sh(water.name === "rif" ? "#7a7262" : "#5c625a", 0.05);
    const p = new Path2D();
    p.moveTo(x - s * 1.4, y);
    p.bezierCurveTo(x - s * 1.5, y - s * 1.2, x - s * 1.0, y - s * 1.9, x - s * 0.2, y - s * 1.85);
    p.bezierCurveTo(x + s * 0.6, y - s * 2.0, x + s * 1.3, y - s * 1.4, x + s * 1.35, y);
    p.closePath();
    p.moveTo(x - s * 0.75, y + 2);
    p.bezierCurveTo(x - s * 0.8, y - s * 1.2, x + s * 0.5, y - s * 1.25, x + s * 0.55, y + 2);
    p.closePath();
    ctx.fillStyle = rock;
    ctx.fill(p, "evenodd");
    ctx.save();
    ctx.clip(p, "evenodd");
    ctx.strokeStyle = "rgba(0,0,0,0.18)"; ctx.lineWidth = Math.max(1, s * 0.03);
    ctx.beginPath();
    for (let i = 1; i < 6; i++) { ctx.moveTo(x - s * 1.6, y - s * 0.32 * i); ctx.quadraticCurveTo(x, y - s * 0.32 * i - s * 0.12, x + s * 1.6, y - s * 0.32 * i + s * 0.05); }
    ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,0.07)";
    ctx.beginPath(); ctx.ellipse(x - s * 0.5, y - s * 1.65, s * 0.6, s * 0.15, -0.1, 0, TAU); ctx.fill();
    ctx.restore();
    // a dark cave on the side; something may be watching from it
    const cx = x + s * 0.95, cy = y - s * 0.45;
    ctx.fillStyle = "#06090c";
    ctx.beginPath(); ctx.ellipse(cx, cy, s * 0.2, s * 0.28, 0.1, 0, TAU); ctx.fill();
    g.eyeX = cx; g.eyeY = cy - s * 0.04;
    const tufts = water.name === "rif" ? ["#ff7f6b", "#c77dff", "#ffb347"] : water.name === "diepzee" ? PEN_COLORS : water.kelp;
    ctx.lineCap = "round";
    for (let i = 0; i < 5; i++) {
      const tx = x - s * 0.6 + i * s * 0.3, ty = y - s * 1.82;
      ctx.strokeStyle = sh(tufts[i % tufts.length]); ctx.lineWidth = Math.max(1.5, s * 0.05);
      ctx.beginPath(); ctx.moveTo(tx, ty); ctx.quadraticCurveTo(tx + Math.sin(t + i) * s * 0.08, ty - s * 0.15, tx + Math.sin(t * 0.8 + i) * s * 0.12, ty - s * 0.28); ctx.stroke();
    }
  }

  Object.assign(GROUND_DRAW, { plane: drawPlane, helmet: drawHelmet, mine: drawMine, statue: drawStatue, arch: drawArch });

  // ---- more creatures ----------------------------------------------------
  function drawSlug(o, k) {
    o.ph += 0.03 * k;
    const step = Math.max(0, Math.sin(o.ph));
    o.x += o.dir * step * 0.06 * u * k;
    if (o.x < scene.floorL + 10) o.dir = 1;
    if (o.x > scene.floorR - 10) o.dir = -1;
    const s = o.s, x = o.x, y = sandY(x) + 5 * u;
    floorShade(o, x, y, s * 0.46);
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(faceOf(o), 1);
    // a Spanish shawl: a slim purple body, clusters of orange finger-like cerata along the back,
    // two ringed horns (rhinophores) on the head and long feelers at the mouth
    ctx.scale(s / 100, s / 100);
    const body = sh(o.body), tip = sh(o.tip), crawl = Math.sin(o.ph * 2) * 2;
    ctx.lineCap = "round";
    ctx.strokeStyle = body; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(68, -10); ctx.quadraticCurveTo(84, -10, 92 + crawl, -2); ctx.moveTo(66, -6); ctx.quadraticCurveTo(80, -2, 88 + crawl, 2); ctx.stroke();
    ctx.fillStyle = body;
    ctx.beginPath(); ctx.moveTo(-82, 0); ctx.bezierCurveTo(-60, -10, -20, -20, 30, -20); ctx.bezierCurveTo(56, -20, 74, -14, 74, -6);
    ctx.bezierCurveTo(74, 0, 60, 2, 30, 2); ctx.lineTo(-60, 2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.16)"; ctx.beginPath(); ctx.ellipse(10, -14, 50, 3, 0, 0, TAU); ctx.fill();
    // the cerata: six bunches of tapering fingers, swaying gently
    const ends = [];
    ctx.strokeStyle = tip; ctx.lineWidth = 6; ctx.beginPath();
    for (let g = 0; g < 6; g++) {
      const gx = 44 - g * 18, gy = -18 + g * 2.4;
      for (let j = 0; j < 4; j++) {
        const a = -Math.PI / 2 + (j - 1.5) * 0.32 + Math.sin(t * 1.6 + g + j) * 0.08, len = 22 - Math.abs(j - 1.5) * 4 - g * 1.2;
        const ex = gx + Math.cos(a) * len, ey = gy + Math.sin(a) * len;
        ctx.moveTo(gx, gy); ctx.lineTo(ex, ey); ends.push([ex, ey, a]);
      }
    }
    ctx.stroke();
    ctx.lineWidth = 3; ctx.beginPath(); for (const [ex, ey, a] of ends) { ctx.moveTo(ex, ey); ctx.lineTo(ex + Math.cos(a) * 3, ey + Math.sin(a) * 3); } ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,0.45)"; ctx.beginPath(); for (const [ex, ey] of ends) { ctx.moveTo(ex + 1.2, ey); ctx.arc(ex, ey, 1.2, 0, TAU); } ctx.fill();
    // two rhinophores with rings
    for (const rx of [58, 66]) {
      ctx.strokeStyle = tip; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.moveTo(rx, -18); ctx.lineTo(rx + 4, -36); ctx.stroke();
      ctx.strokeStyle = body; ctx.lineWidth = 1; ctx.beginPath(); for (let r = 0; r < 4; r++) { const ry = -24 - r * 3.5; const c = rx + (-18 - ry) * 4 / 18; ctx.moveTo(c - 1.5, ry + 0.3); ctx.lineTo(c + 1.5, ry - 0.3); } ctx.stroke();
    }
    ctx.restore();
  }

  function drawHermit(h, k) {
    const s = h.s;
    const threat = near(h.x, sandY(h.x) - s, 90 * u);
    h.hide += ((threat ? 1 : 0) - h.hide) * (threat ? 0.25 : 0.02);
    if (h.hide < 0.3) { h.x += h.dir * 0.15 * u * k * nightPace(); h.leg += 0.2 * k * nightPace(); }
    if (h.x < scene.floorL + 15) h.dir = 1;
    if (h.x > scene.floorR - 15) h.dir = -1;
    if (Math.random() < 0.002 * k) h.dir *= -1;
    const x = h.x, y = sandY(x) + 5 * u, out = 1 - h.hide;
    floorShade(h, x, y, s * 0.75);
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(faceOf(h), 1);
    if (out > 0.05) {
      ctx.strokeStyle = sh("#c9603c"); ctx.lineCap = ctx.lineJoin = "round"; ctx.lineWidth = Math.max(1, s * 0.08);
      for (let i = 0; i < 3; i++) {
        const lift = Math.max(0, Math.sin(h.leg + i * 2)) * s * 0.1;
        ctx.beginPath();
        ctx.moveTo(s * 0.3, -s * 0.35);
        ctx.lineTo(s * (0.45 + i * 0.12) * out + s * 0.3 * (1 - out), (-s * 0.5 - lift) * out - s * 0.35 * (1 - out));
        ctx.lineTo(s * (0.55 + i * 0.15) * out + s * 0.3 * (1 - out), -lift * 0.2 * out - s * 0.35 * (1 - out)); // the feet go in with the rest
        ctx.stroke();
      }
      ctx.fillStyle = sh("#d9543b");
      ctx.beginPath(); ctx.ellipse(s * (0.3 + 0.45 * out), -s * 0.55, s * 0.2 * out, s * 0.13 * out, -0.3, 0, TAU); ctx.fill();
      const e1x = s * (0.35 + 0.15 * out), e1y = -s * (0.6 + 0.35 * out), e2x = s * (0.3 + 0.08 * out), e2y = -s * (0.6 + 0.4 * out);
      ctx.beginPath(); ctx.moveTo(s * 0.35, -s * 0.6); ctx.lineTo(e1x, e1y); ctx.moveTo(s * 0.3, -s * 0.6); ctx.lineTo(e2x, e2y); ctx.stroke();
      eye(e1x, e1y, s * 0.05, "#111"); eye(e2x, e2y, s * 0.05, "#111");
    }
    // the borrowed home: a pointed snail shell (like a whelk), whorls getting smaller towards the tip, opening at the front
    ctx.fillStyle = sh(h.shell);
    const whorls = [[-0.05, -0.5, 0.55, 0.45], [-0.55, -0.82, 0.32, 0.27], [-0.86, -1.02, 0.19, 0.16], [-1.05, -1.14, 0.1, 0.08]];
    for (const [wx, wy, rx, ry] of whorls) { ctx.beginPath(); ctx.ellipse(s * wx, s * wy, s * rx, s * ry, -0.5, 0, TAU); ctx.fill(); }
    // the opening and the seams stay inside the shell
    ctx.beginPath(); for (const [wx, wy, rx, ry] of whorls) { ctx.moveTo(s * (wx + rx * Math.cos(0.5)), s * (wy - rx * Math.sin(0.5))); ctx.ellipse(s * wx, s * wy, s * rx, s * ry, -0.5, 0, TAU); } ctx.clip();
    ctx.fillStyle = "rgba(0,0,0,0.35)";
    ctx.beginPath(); ctx.ellipse(s * 0.32, -s * 0.42, s * 0.16, s * 0.26, -0.2, 0, TAU); ctx.fill();
    ctx.strokeStyle = "rgba(0,0,0,0.3)"; ctx.lineWidth = Math.max(1, s * 0.05);
    for (const [wx, wy, rx, ry] of whorls.slice(1)) { ctx.beginPath(); ctx.ellipse(s * wx, s * wy, s * rx, s * ry, -0.5, 0.2, 2.2); ctx.stroke(); }
    ctx.restore();
  }

  // a squid, where 100 units is its size: the mantle with its collar, and the head clear of it
  const SQD_MANTLE = "M 90 0 C 76 -7 54 -16 26 -17 C 8 -17.4 -6 -15 -14 -12 C -11 -5 -11 5 -14 12 C -6 15 8 17.4 26 17 C 54 16 76 7 90 0 Z";
  const SQD_COLLAR = "M -14 -12 C -11 -5 -11 5 -14 12 L -7 14 C -4 6 -4 -6 -7 -14 Z";
  const SQD_HEAD = "M -8 -7 C -14 -9 -20 -12.6 -28 -11.6 C -36 -9 -38 -5 -38 0 C -38 5 -36 9 -28 11.6 C -20 12.6 -14 9 -8 7 Z";
  const SQD_SPOTS = spotPath([[72, -2, 2.4], [58, 6, 3], [46, -7, 3], [32, 5, 3.4], [20, -7, 3.2], [8, 6, 3], [2, -5, 2.6], [58, -5, 2]]);
  function updateAndDrawSquids(k) {
    const sq = scene.squids;
    if (!sq.length) return;
    let cx = 0, cy = 0;
    for (const q of sq) { cx += q.x; cy += q.y; }
    cx /= sq.length; cy /= sq.length;
    for (const q of sq) {
      q.pulse -= k / 60;
      const threat = near(q.x, q.y, 130 * u);
      if (q.pulse <= 0 || (threat && q.pulse < 0.8)) {
        // squid move in jets: a quick push, then a glide
        q.pulse = 1.2 + Math.random() * 1.2;
        const a = threat ? Math.atan2(q.y - diver.y, q.x - diver.x)
          : Math.atan2(cy - q.y + (Math.random() - 0.5) * 80 * u, cx - q.x + (Math.random() - 0.5) * 120 * u + q.dir * 60 * u);
        const f = (threat ? 4 : 2) * u;
        q.vx += Math.cos(a) * f; q.vy += Math.sin(a) * f * 0.6;
        if (Math.random() < 0.15) q.dir *= -1;
      }
      const drag = Math.pow(0.95, k);
      q.vx *= drag; q.vy *= drag;
      q.x += (q.vx + current * 0.4) * k; q.y += q.vy * k;
      if (q.x < -30 * u) q.vx += 0.5 * u;
      if (q.x > W + 30 * u) q.vx -= 0.5 * u;
      if (q.y < H * 0.12) q.vy += 0.1 * u;
      if (water.surface && q.y < waveY(q.x) + q.s) { q.y = waveY(q.x) + q.s; q.vy = Math.abs(q.vy) * 0.5; }
      if (q.y > H * 0.7) q.vy -= 0.1 * u;
      if (Math.abs(q.vx) > 0.2 * u) q.face = Math.sign(q.vx);
      // it turns and tilts smoothly, however suddenly it jets off
      const want = Math.atan2(q.vy, Math.abs(q.vx) + 0.5) * 0.6, side = q.face || 1;
      q.tilt = q.tilt === undefined ? want : q.tilt + (want - q.tilt) * Math.min(1, 0.12 * k);
      q.look = q.look === undefined ? side : q.look + (side - q.look) * Math.min(1, 0.14 * k);
      const face = Math.abs(q.look) < 0.06 ? (q.look < 0 ? -0.06 : 0.06) : q.look, s = q.s;
      const recolor = q.shiny && beginShiny(q.shiny);
      ctx.save();
      ctx.translate(q.x, q.y);
      ctx.scale(face, 1);
      ctx.rotate(q.tilt);
      const col = shinyPal && shinyPal.body ? rgbaOf(shinyPal.body, 1) : `hsl(${q.hue % 360} 55% ${68 - water.tintK * 30}%)`;
      ctx.strokeStyle = col; ctx.lineWidth = Math.max(0.8, s * 0.06); ctx.lineCap = "round";
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const oy = (i - 2.5) * s * 0.05;
        ctx.moveTo(-s * 0.3, oy * 0.45);
        ctx.quadraticCurveTo(-s * 0.7, oy + Math.sin(t * 4 + i) * s * 0.08, -s * (1.0 + (i % 2) * 0.25), oy * 1.6 + Math.sin(t * 3 + i) * s * 0.1);
      }
      ctx.stroke();
      // two long hunting tentacles with clubs at the end
      ctx.lineWidth = Math.max(0.7, s * 0.035);
      ctx.beginPath();
      for (const sd of [-1, 1]) {
        const ex = -s * 1.45, ey = sd * s * 0.12 + Math.sin(t * 2.5 + sd) * s * 0.06;
        ctx.moveTo(-s * 0.3, sd * s * 0.03); ctx.quadraticCurveTo(-s * 0.9, sd * s * 0.1, ex, ey);
      }
      ctx.stroke();
      ctx.fillStyle = col;
      for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(-s * 1.45, sd * s * 0.12 + Math.sin(t * 2.5 + sd) * s * 0.06, s * 0.09, s * 0.04, 0, 0, TAU); ctx.fill(); }
      ctx.save(); ctx.scale(s / 100, s / 100);
      // a wave runs along the two fins at the back
      ctx.beginPath();
      for (const sd of [-1, 1]) { ctx.moveTo(28, sd * 8); for (let i = 0; i <= 14; i++) { const v = i / 14; ctx.lineTo(28 + v * 58, sd * (14 * (1 - v) + 2 + Math.sin(Math.PI * v ** 0.85) ** 1.3 * 17) + Math.sin(t * 6 - v * 6) * 3.4 * Math.sin(Math.PI * v)); } ctx.lineTo(88, 0); ctx.closePath(); }
      ctx.fill();
      ctx.fill(P(SQD_HEAD)); ctx.fillStyle = "rgba(110,20,50,0.16)"; ctx.fill(P(SQD_HEAD));
      ctx.fillStyle = col; ctx.fill(P(SQD_MANTLE));
      ctx.fillStyle = "rgba(110,20,50,0.22)"; ctx.fill(P(SQD_COLLAR));
      ctx.fillStyle = "rgba(255,255,255,0.14)"; ctx.fill(P("M 84 1 C 60 7 30 8 -12 6 L -14 12 C -6 15 8 17.4 26 17 C 54 16 74 8 84 1 Z"));
      ctx.fillStyle = "rgba(120,30,40,0.35)"; ctx.fill(P(SQD_SPOTS)); ctx.restore();
      ctx.fillStyle = "rgba(255,255,255,0.85)";
      ctx.beginPath(); ctx.arc(-s * 0.25, -s * 0.03, s * 0.075, 0, TAU); ctx.fill();
      eye(-s * 0.26, -s * 0.03, s * 0.05, "#111");
      ctx.restore();
      if (recolor) endShiny(q.shiny, q);
    }
  }

  function drawCombs(k, lightsPass) {
    for (const c of scene.combs) {
      if (!lightsPass) {
        c.ph += 0.01 * k;
        c.y += Math.sin(c.ph) * 0.2 * u * k;
        if (water.surface) c.y = Math.max(c.y, waveY(c.x) + c.r * 1.2);
        c.x += (Math.sin(t * 0.1 + c.drift) * 0.15 + current * 0.5) * u * k;
        if (c.x < -30) c.x = W + 20;
        if (c.x > W + 30) c.x = -20;
        ctx.fillStyle = "rgba(220,240,255,0.12)";
        ctx.strokeStyle = "rgba(220,240,255,0.35)";
        ctx.lineCap = "round";
        shinyDraw(c, () => {
          if (shinyPal && shinyPal.body) { ctx.fillStyle = rgbaOf(shinyPal.body, 0.2); ctx.strokeStyle = rgbaOf(shinyPal.body, 0.6); }
          const r = c.r, breath = Math.sin(c.ph * 3 + c.drift);
          ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(Math.sin(c.ph * 0.7 + c.drift) * 0.16); ctx.scale(1 + breath * 0.035, 1 - breath * 0.025);
          // two fishing lines with fine side threads trail below, and slowly get longer and shorter
          const long = r * (1.9 + 0.5 * Math.sin(c.ph * 0.9 + c.drift)), at = (sd, q) => [sd * r * (0.3 + 0.35 * q) + Math.sin(t * 1.1 - q * 3 + sd) * r * 0.2 * q, r * 0.35 + long * q];
          ctx.lineWidth = Math.max(0.6, r * 0.035); ctx.beginPath();
          for (const sd of [-1, 1]) { ctx.moveTo(...at(sd, 0)); for (let i = 1; i <= 6; i++) ctx.lineTo(...at(sd, i / 6)); }
          ctx.stroke(); ctx.lineWidth = Math.max(0.4, r * 0.018); ctx.beginPath();
          for (const sd of [-1, 1]) for (let i = 2; i <= 6; i++) { const [x, y] = at(sd, i / 6); ctx.moveTo(x, y); ctx.lineTo(x + r * 0.13 + Math.sin(t * 1.6 + i) * r * 0.05, y + r * 0.2); }
          ctx.stroke();
          ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(0, 0, r * 0.65, r, 0, 0, TAU); ctx.fill(); ctx.stroke();
          ctx.beginPath(); ctx.ellipse(0, r * 0.12, r * 0.16, r * 0.5, 0, 0, TAU); ctx.fill(); // its gullet shines through
          ctx.restore();
        });
      } else {
        // eight rows of beating cilia run from top to bottom (four on the side we see) and scatter light into rainbows;
        // the colour and a wave of light run smoothly down the rows, so every height has one colour (dots one by one: cheaper than one wide path)
        const dot = Math.max(0.7, 1.1 * u), gold = c.shiny || (shinyPal && shinyPal.body), breath = Math.sin(c.ph * 3 + c.drift);
        const tilt = Math.sin(c.ph * 0.7 + c.drift) * 0.16, co = Math.cos(tilt), si = Math.sin(tilt), sx = 1 + breath * 0.035, sy = 1 - breath * 0.025;
        for (let d = 0; d < 13; d++) {
          const yy = -0.84 + d * 0.14, wide = Math.sqrt(1 - yy * yy) * c.r * 0.6, a = (0.34 + 0.56 * (0.5 + 0.5 * Math.sin(t * 3.4 - d * 0.62 + c.ph)) ** 2).toFixed(2);
          ctx.fillStyle = gold ? `rgba(255,${200 + ((d * 7) % 40)},90,${a})` : `hsla(${((Math.round(t * 60 - d * 21) % 360) + 360) % 360} 90% 65% / ${a})`;
          for (const fx of [-0.86, -0.36, 0.36, 0.86]) { const px = fx * wide * sx, py = yy * c.r * sy, x = c.x + px * co - py * si, y = c.y + px * si + py * co; ctx.beginPath(); ctx.arc(x, y, dot, 0, TAU); ctx.fill(); }
        }
      }
    }
  }

  // A harbour seal: a round head with a high forehead, a short dog-like muzzle with a V of nostrils, and a coat full of spots.
  const SEAL_BODY = "M 50.5 0 C 50.5 -3 48.5 -5 45.5 -5.6 C 44 -12.6 38 -16.6 31 -16 C 25 -15.6 21 -14 14 -14.8 C -6 -17 -28 -12 -42 -5 C -48 -2 -50 0 -52 1 C -48 4 -40 7 -28 10 C -10 15 10 15 24 11 C 32 9 41 8 46.5 5 C 49.5 4 50.5 2 50.5 0 Z";
  const SEAL_FLIP = "M -1 -2 C 5 5 3 15 -5 20 C -8 21 -10 18.5 -8 15 L -9 12.6 L -6.6 11.6 C -5 8 -5 4 -5 -1 Z";
  const SEAL_HIND = "M 4 -3 C -5 -6 -12 -10 -19 -9 C -17 -6 -15 -2 -13 0 C -15 3 -17 6 -18 9 C -11 9 -4 5 4 3 Z";
  // the spots; a few of them are rings
  const sealSpot = ([x, y, r]) => `M ${x - r * 1.2} ${y} Q ${x - r * 1.1} ${y - r * 1.15} ${x + r * 0.2} ${y - r} Q ${x + r * 1.4} ${y - r * 0.6} ${x + r * 1.2} ${y + r * 0.4} Q ${x + r * 0.6} ${y + r * 1.3} ${x - r * 0.5} ${y + r} Q ${x - r * 1.2} ${y + r * 0.8} ${x - r * 1.2} ${y} Z`;
  const SEAL_SPOTS = Array.from({ length: 30 }, (_, i) => [-44 + (i * 37 + i * i) % 82, -13 + (i * 11) % 18, 0.9 + (i * 7) % 5 * 0.16]).map(sealSpot).join(" ");
  const SEAL_RINGS = [[-20, -5, 2.2], [2, -8, 2.4], [-8, 1, 2.1], [13, -3, 2]].map(sealSpot).join(" ");
  function drawSeal(se, k) {
    // an orca or a great white: it turns away and swims for its life
    const foe = se.y === undefined ? null : hunterNear(se.x, se.y, true, se);
    se.alarm = (se.alarm || 0) + ((foe ? 1 : 0) - (se.alarm || 0)) * Math.min(1, (foe ? 0.12 : 0.012) * k);
    if (foe) { se.dir = Math.sign(se.x - foe.x) || se.dir; se.y0 += ((foe.y > H * 0.42 ? H * 0.2 : H * 0.62) - se.y0) * 0.01 * k; }
    const rush = 1 + 1.6 * se.alarm;
    se.ph += 0.018 * k;
    se.x += se.dir * 1.1 * u * k * rush;
    const turnAt = se.shiny ? -se.s * 0.4 : se.s; // a shiny seal turns before it leaves the screen
    if ((se.dir > 0 && se.x > W + turnAt) || (se.dir < 0 && se.x < -turnAt)) {
      // a seal that has swum off comes back as a different seal
      se.dir *= -1;
      if (!se.shiny) se.y0 = H * (0.25 + Math.random() * 0.3);
      if (!se.shiny) maybeShiny("seal", se, se.s * 0.4, () => [se.x, se.y !== undefined ? se.y : se.y0]);
    }
    let y = se.y0 + Math.sin(se.ph) * 70 * u;
    if (water.surface) y = Math.max(y, waveY(se.x) + se.s * 0.25);
    se.y = y;
    const ang = Math.atan2(Math.cos(se.ph) * 70 * u * 0.018, 1.1 * u);
    const s = se.s, body = sh("#7a7468"), spot = sh("#4a4438"), belly = sh("#b4b0a4"), dark = sh("#5e584c");
    // it swims with its hind flippers, which sweep from side to side: seen from here they get shorter and longer
    const beat = t * 5, sweep = Math.sin(beat), hard = 0.6 + 0.4 * se.alarm;
    const flip = (x, y, turn, col) => { ctx.save(); ctx.translate(x, y); ctx.rotate(turn); fillWith(P(SEAL_FLIP), col); ctx.restore(); };
    ctx.save();
    ctx.translate(se.x, y);
    ctx.scale(faceOf(se) * s * 0.0118, s * 0.0118);
    ctx.rotate(ang);
    const trunk = bendP(SEAL_BODY, x => x < -10 ? sweep * hard * 1.8 * ((-10 - x) / 42) ** 2 : 0);
    for (const side of [-1, 1]) { ctx.save(); ctx.translate(-50, 1 + sweep * hard * 1.7); ctx.rotate(side * 0.16 + sweep * 0.1 * hard); ctx.scale(0.86 + side * sweep * 0.24 * hard, 0.8); fillWith(P(SEAL_HIND), side < 0 ? dark : body); ctx.restore(); }
    flip(15, 7, 0.5 + Math.sin(beat * 0.6 + 0.6) * 0.2 + se.alarm * 0.5, dark);
    fillWith(trunk, body);
    ctx.save(); ctx.clip(trunk);
    ctx.fillStyle = "rgba(0,0,0,0.12)"; ctx.beginPath(); ctx.ellipse(-4, -14, 48, 6, -0.04, 0, TAU); ctx.fill();
    ctx.fillStyle = belly; ctx.beginPath(); ctx.ellipse(2, 13, 50, 6.4, 0.02, 0, TAU); ctx.fill();
    fillWith(P(SEAL_SPOTS), spot);
    ctx.strokeStyle = spot; ctx.lineWidth = 0.8; ctx.stroke(P(SEAL_RINGS));
    ctx.fillStyle = belly; ctx.beginPath(); ctx.ellipse(47.5, 0.6, 5.4, 4.6, 0, 0, TAU); ctx.fill();
    ctx.restore();
    // the pale muzzle with its smile, the V of the nostrils and the whiskers
    ctx.strokeStyle = spot; ctx.lineWidth = 0.9; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(49.4, 1.6); ctx.quadraticCurveTo(46, 4, 41.5, 1.8); ctx.stroke();
    ctx.strokeStyle = "#111"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(46.4, -3.6); ctx.lineTo(48, -1.6); ctx.lineTo(48.6, -2.6); ctx.stroke();
    ctx.strokeStyle = "rgba(230,230,220,0.6)"; ctx.lineWidth = 0.6; ctx.stroke(P("M 47 -0.2 Q 52 -1 56 0 M 47 0.4 Q 52 1 56 3 M 47 1 Q 52 3 56 6"));
    ctx.fillStyle = "rgba(0,0,0,0.3)"; ctx.beginPath(); ctx.arc(27, -5, 0.9, 0, TAU); ctx.fill();
    eye(39, -8.4, 2.5, "#111");
    // the near flipper, a shade darker than the coat, steers and is held close when it speeds
    flip(20, 8, 0.35 + Math.sin(beat * 0.6) * 0.25 + se.alarm * 0.55, dark);
    ctx.restore();
  }

  const PENG_BODY = "M 100 -6 C 96 -22 72 -32 34 -32 C -16 -32 -66 -22 -98 -6 C -103 -2 -103 4 -98 6 C -66 22 -16 30 34 28 C 72 26 96 12 100 -6 Z";
  const PENG_FRONT = "M 110 -4 C 90 2 60 4 30 2 C -10 0 -60 2 -110 6 L -110 40 L 110 40 Z";
  const PENG_NECK = "M 84 -3 C 77 0 67 2 58 0 C 57 7 64 13 74 11 C 82 9 88 2 84 -3 Z";
  const PENG_FLIPPER = "M 0 0 C -14 -4 -40 -2 -60 4 C -40 8 -14 8 0 6 C 6 6 6 0 0 0 Z";
  // an emperor penguin: a slim dark bill with an orange stripe along the lower half, dark feet and a short stiff tail
  const PENG_BEAK = "M 96 -11 C 108 -10.4 119 -7 125 -1.4 C 118 -2.6 108 -1.4 97 -1.6 Z";
  const PENG_STRIPE = "M 98 -5 C 106 -5.6 113 -4.6 118.4 -2.8 C 111 -2.4 105 -1.8 98 -1.9 Z";
  const PENG_TAIL = "M 6 -5 C -4 -5 -14 -4 -22 -1 C -14 2 -4 4 6 5 Z";
  const PENG_FOOT = "M 0 -4 L -22 -10 C -20 -2 -20 4 -22 10 L 0 4 Z";
  function drawPenguins(k) {
    for (const p of scene.penguins) {
      p.ph += 0.012 * p.sp * k;
      const cyc = p.ph % TAU;
      const depthF = Math.max(0, Math.sin(cyc * 0.5)); // 0 at the surface, 1 at the deepest point of the dive
      // away from an orca or a leopard seal
      const foe = hunters().find(o => (o.big || o.who.key === "leopardseal") && Math.hypot(p.x - o.x, p.y0 - o.y) < o.r + 60 * u);
      p.alarm = (p.alarm || 0) + ((foe ? 1 : 0) - (p.alarm || 0)) * Math.min(1, (foe ? 0.12 : 0.012) * k);
      if (foe) p.dir = Math.sign(p.x - foe.x) || p.dir;
      const vx = (1.2 + depthF * 0.8) * u * (1 + 1.2 * p.alarm);
      p.x += p.dir * vx * k;
      const pgGet = () => [p.x, waveY(p.x) + 6 * u + Math.max(0, Math.sin((p.ph % TAU) * 0.5)) * p.depth];
      if (p.shiny) { if ((p.dir < 0 && p.x < 30 * u) || (p.dir > 0 && p.x > W - 30 * u)) p.dir *= -1; }
      else if (p.x < -40) { p.x = W + 30; maybeShiny("penguins", p, p.s * 0.7, pgGet); }
      else if (p.x > W + 40) { p.x = -30; maybeShiny("penguins", p, p.s * 0.7, pgGet); }
      const y = p.y0 = waveY(p.x) + 6 * u + depthF * p.depth;
      const vy = Math.cos(cyc * 0.5) * 0.5 * p.depth * 0.012 * p.sp;
      const s = p.s;
      const recolor = p.shiny && beginShiny(p.shiny);
      ctx.save();
      ctx.translate(p.x, y);
      ctx.scale(faceOf(p), 1);
      p.pitch = p.pitch === undefined ? Math.atan2(vy, vx) : p.pitch + (Math.atan2(vy, vx) - p.pitch) * Math.min(1, 0.12 * k); // it tips over smoothly at the surface
      ctx.rotate(p.pitch);
      ctx.scale(s / 100, s / 100);
      ctx.fillStyle = sc("#15181c"); ctx.save(); ctx.translate(-96, -1); ctx.rotate(0.06); ctx.fill(P(PENG_TAIL)); ctx.restore();
      ctx.fillStyle = sc("#3a3e46");
      ctx.save(); ctx.translate(-88, 6); ctx.rotate(Math.sin(t * 9 + p.ph) * 0.3); ctx.fill(P(PENG_FOOT)); ctx.restore();
      ctx.fillStyle = sc("#15181c"); ctx.fill(P(PENG_BODY));
      ctx.save(); ctx.clip(P(PENG_BODY)); ctx.fillStyle = sc("#f2f2ec"); ctx.fill(P(PENG_FRONT)); ctx.fillStyle = sca("#f2be3c", 0.85); ctx.fill(P(PENG_NECK)); ctx.restore();
      ctx.fillStyle = sc("#15181c");
      ctx.save(); ctx.translate(34, 4); ctx.rotate(-0.4 - Math.sin(t * 9 + p.ph) * 0.45); ctx.fill(P(PENG_FLIPPER)); ctx.restore();
      fillWith(P(PENG_BEAK), sc("#3a3e46")); fillWith(P(PENG_STRIPE), sc("#f29a2e"));
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(80, -12, 5.5, 0, TAU); ctx.fill();
      eye(81.5, -12, 3, "#111");
      ctx.restore();
      if (recolor) endShiny(p.shiny, p);
      if (depthF > 0.05 && Math.random() < 0.05 * k) bubbles.push({ x: p.x - p.dir * s, y, r: (1 + Math.random() * 1.5) * u, ph: Math.random() * TAU });
    }
  }

  // ---- more visitors -----------------------------------------------------
  // A bottlenose dolphin. Its tail beats up and down, and the whole body arches along with a leap: arc is 1 at the top
  // of the bow, with head and tail down, and -1 at the bottom.
  const DOL_BODY = "M 50 2 Q 42 -3 36 -4 C 32 -9.5 20.5 -11.75 5.25 -11 C -10 -10.25 -29 -6.5 -48 0 C -29 5 -9.5 7.25 7.75 7.4 C 25 7.5 40 5.5 50 2 Z";
  const DOL_BELLY = "M 50 2 C 42 3.3 32 2.4 22 2.8 C 8 3.4 -14 4 -48 0 C -29 5 -9.5 7.25 7.75 7.4 C 25 7.5 40 5.5 50 2 Z";
  const DOL_FIN = "M -4 -9 Q -8 -24 -20 -25 Q -15 -15 -20.5 -6 Z";
  const DOL_FLUKE = "M 4 -0.8 Q -5 -4 -12 -12 Q -7 0 -12 12 Q -5 4 4 0.8 Z";
  const DOL_FLIP = "M 3 -1.6 C 0 -2.6 -3 -1.6 -4.6 1 C -6.6 4.4 -9.4 7 -12 8.4 C -6.4 8.6 0 5.4 3.4 1.4 C 4.4 0 4.2 -1 3 -1.6 Z";
  function drawDolphin(x, y, dir, ang, L, ph, arc = 0) {
    const body = sh("#7d8f9c"), belly = sh("#d5dde0"), dark = sh("#4f5f6b");
    const beat = tailBeat(6, -47, Math.sin(ph) * 5.5), lift = x => beat.at(x) + arc * 5 * (x / 50) ** 2;
    ctx.save(); ctx.translate(x, y); ctx.scale(dir, 1); ctx.rotate(ang); ctx.scale(L / 100, L / 100);
    fillWith(bendP(DOL_FIN, lift), dark);
    flukeAt(P(DOL_FLUKE), dark, { at: lift, turn: beat.turn - arc * 0.19 }, ph, -47);
    fillWith(bendP(DOL_BODY, lift), body);
    fillWith(bendP(DOL_BELLY, lift), belly);
    ctx.save(); ctx.translate(16, 5 + lift(16)); ctx.rotate(Math.sin(ph * 0.5) * 0.14); fillWith(P(DOL_FLIP), dark); ctx.restore();
    eye(30, -2 + lift(30), 1.3, "#111");
    ctx.strokeStyle = dark; ctx.lineWidth = Math.max(100 / L, 0.6); ctx.lineCap = "round"; ctx.stroke(bendP("M 35.6 1.4 Q 42 3 48.6 2", lift));
    ctx.restore();
  }

  function drawDolphins(v) {
    const face = faceOf(v); // they turn round together
    for (const d of v.pod) {
      const w = v.ph * 1.5 + d.ph;
      const ang = Math.atan2(Math.cos(w) * 35 * u * 0.045 + (d.steer || 0) * u, v.speed);
      const x = v.x + d.dx * face;
      let y = v.y + d.dy + Math.sin(w) * 35 * u + (d.aim || 0);
      if (water.surface) y = Math.max(y, waveY(x) + v.size * d.sc * 0.15);
      shinyDraw(d, () => drawDolphin(x, y, face, ang, v.size * d.sc, v.ph * 3 + d.ph, -Math.sin(w)));
    }
  }

  // A sailfish: a slim blue body with a silver belly and pale bars, the huge spotted sail along its back,
  // long thin flippers, a crescent tail and a long, round bill.
  const SWORD_BODY = "M 30 0 C 26 -6 16 -9 4 -9.5 C -14 -9.5 -30 -5 -40 -1.5 L -40 1.5 C -30 4.5 -14 8.5 4 8.5 C 16 8 26 5 30 0 Z";
  const SWORD_DORSAL = "M 25 -6 C 21 -26 10 -33 -6 -32 C -20 -31 -29 -19 -34 -3 L -20 -1 L 18 -3 Z";
  const SWORD_PEC = "M 0 0 C -4 5 -10 9 -17 11.5 C -12 6 -6 2 0 -1.5 Z";
  const SWORD_TAIL = "M 2 0 C -4 -6 -10 -14 -15 -21 C -12 -8 -12 8 -15 21 C -10 14 -4 6 2 0 Z";
  const SWORD_BLADE = "M 28 -1.8 L 64 -0.5 C 64.6 -0.2 64.6 0.2 64 0.4 L 28 1.6 Z";
  function drawSwordfish(v) {
    const L = v.size, body = sh("#2d4f8a"), belly = sh("#c9d4dc"), fin = sh("#1e335a"), sail = sh("#3a5fa8");
    ctx.save();
    ctx.translate(v.x, v.y + v.yOff);
    ctx.scale(faceOf(v) * L / 100, L / 100);
    ctx.rotate(Math.sin(v.ph * 2) * 0.03);
    ctx.fillStyle = fin;
    ctx.save(); ctx.translate(-40, 0); ctx.rotate(Math.sin(v.ph * 4) * 0.2); ctx.fill(P(SWORD_TAIL)); ctx.restore();
    // the sail, folding up and down a little
    ctx.save(); ctx.translate(18, -9); ctx.scale(1, 0.85 + 0.15 * Math.sin(v.ph * 0.8)); ctx.translate(-18, 9);
    ctx.fillStyle = sail; ctx.globalAlpha *= 0.92; ctx.fill(P(SWORD_DORSAL)); ctx.globalAlpha /= 0.92;
    ctx.save(); ctx.clip(P(SWORD_DORSAL));
    ctx.strokeStyle = fin; ctx.lineWidth = 0.6; ctx.beginPath(); for (let i = 0; i < 9; i++) { const x = 19 - i * 6; ctx.moveTo(x, -6); ctx.lineTo(x - 5, -34); } ctx.stroke();
    ctx.fillStyle = fin; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(12.8 - i * 6 - (i % 2) * 0.6, -17 - (i % 2) * 4, 1.4, 0, TAU); ctx.fill(); }
    ctx.restore();
    ctx.restore();
    ctx.fillStyle = body; ctx.fill(P(SWORD_BLADE)); ctx.fill(P(SWORD_BODY));
    ctx.save(); ctx.clip(P(SWORD_BODY)); ctx.fillStyle = belly; ctx.beginPath(); ctx.ellipse(0, 8, 40, 6, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = sh("#8ab8e8"); ctx.lineWidth = 0.9; for (let i = 0; i < 8; i++) { const x = 16 - i * 6; ctx.beginPath(); ctx.moveTo(x, -9); ctx.lineTo(x - 1, 4); ctx.stroke(); }
    ctx.restore();
    ctx.fillStyle = fin;
    ctx.save(); ctx.translate(18, 5); ctx.rotate(Math.sin(v.ph * 1.5) * 0.12); ctx.fill(P(SWORD_PEC)); ctx.restore();
    eye(23, -2.4, 1.5, "#0c1220");
    ctx.restore();
  }

  function drawSub(v) {
    const L = v.size, hull = sh("#e8b52a", -0.05), dark = sh("#5a4a1a");
    ctx.save();
    ctx.translate(v.x, v.y + v.yOff);
    ctx.scale(faceOf(v), 1);
    ctx.fillStyle = hull;
    ctx.beginPath(); ctx.roundRect(-L * 0.45, -L * 0.13, L * 0.9, L * 0.26, L * 0.13); ctx.fill();
    ctx.beginPath(); ctx.roundRect(-L * 0.12, -L * 0.26, L * 0.26, L * 0.15, L * 0.04); ctx.fill();
    ctx.strokeStyle = hull; ctx.lineWidth = L * 0.02;
    ctx.beginPath(); ctx.moveTo(L * 0.02, -L * 0.26); ctx.lineTo(L * 0.02, -L * 0.36); ctx.lineTo(L * 0.08, -L * 0.36); ctx.stroke();
    ctx.fillStyle = "rgba(0,0,0,0.15)";
    ctx.fillRect(-L * 0.4, L * 0.04, L * 0.8, L * 0.06);
    ctx.fillStyle = dark;
    ctx.beginPath(); ctx.moveTo(-L * 0.42, -L * 0.04); ctx.lineTo(-L * 0.55, -L * 0.16); ctx.lineTo(-L * 0.55, L * 0.16); ctx.lineTo(-L * 0.42, L * 0.04); ctx.fill();
    ctx.fillStyle = sh("#3a3a3a");
    ctx.beginPath(); ctx.ellipse(-L * 0.57, 0, L * 0.015, Math.abs(Math.sin(t * 12)) * L * 0.1 + L * 0.02, 0, 0, TAU); ctx.fill();
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = dark;
      ctx.beginPath(); ctx.arc(-L * 0.2 + i * L * 0.17, -L * 0.01, L * 0.05, 0, TAU); ctx.fill();
      ctx.fillStyle = `rgba(255,236,170,${0.5 + 0.5 * night})`;
      ctx.beginPath(); ctx.arc(-L * 0.2 + i * L * 0.17, -L * 0.01, L * 0.035, 0, TAU); ctx.fill();
    }
    ctx.fillStyle = sh("#dcdcdc");
    ctx.beginPath(); ctx.arc(L * 0.44, L * 0.03, L * 0.03, 0, TAU); ctx.fill();
    ctx.restore();
    if (Math.random() < 0.3) bubbles.push({ x: v.x - v.dir * L * 0.58, y: v.y + v.yOff + (Math.random() - 0.5) * L * 0.1, r: (1 + Math.random() * 2) * u, ph: Math.random() * TAU });
  }

  // A humpback: a long dark body with throat grooves, a knobbly head, a small hump for a dorsal fin,
  // and enormous pale flippers along its sides with a bumpy front edge.
  const HUMP_BODY = "M 50 1 C 48 -5 40 -8 26 -9.5 C 6 -11 -20 -8 -38 -3.5 C -45 -1.5 -50 -0.5 -52 0 C -44 2.5 -34 5 -16 8.5 C 6 12 34 11 46 6 C 49 4.5 50 2.5 50 1 Z";
  const HUMP_THROAT = "M 52 2.5 C 40 7 20 9.4 -10 10.4 L -10 20 L 60 20 Z";
  const HUMP_HUMP = "M -9 -7 C -16 -10.4 -20 -12.8 -26 -12.8 C -25 -10.4 -26.4 -7.2 -33 -3 Z";
  // the knobs on its head: each a hair follicle, scattered over the snout
  const HUMP_KNOBS = [[46.4, -1.4, 0.7], [44, -3.2, 0.6], [42.6, -0.8, 0.75], [41, -4.6, 0.75], [39.4, -2.2, 0.55], [37.6, -5.8, 0.65], [36, -3.4, 0.8], [33.8, -6.8, 0.55], [33, -4.6, 0.6]];
  const HUMP_FLIPPER = "M 0 -2 C -8 0 -20 6 -32 12.5 C -36.5 14.5 -36 18 -31.5 17.5 C -20 13.5 -8 7.5 2 3 C 7 1 5 -3 0 -2 Z";
  const HUMP_FLUKE = "M 2 0 C -4 -3 -9 -7 -14 -10.5 C -12 -4 -11 -1 -11 0 C -11 1 -12 4 -14 10.5 C -9 7 -4 3 2 0 Z";
  function drawHumpback(v) {
    const L = v.size, back = sh("#26313b"), belly = sh("#c9cfd2"), fin = sh("#dfe3e2");
    ctx.save();
    ctx.translate(v.x, v.y + v.yOff);
    ctx.scale(faceOf(v) * L / 100, L / 100);
    ctx.rotate(Math.sin(v.ph) * 0.03 + (v.lean || 0));
    const sweep = Math.sin(v.ph * 1.3), beat = tailBeat(10, -50, Math.sin(v.ph * 2) * 6), body = bendP(HUMP_BODY, beat.at);
    // the far flipper, in shadow behind the body
    ctx.fillStyle = sh("#8a949a");
    ctx.save(); ctx.translate(16, 5); ctx.rotate(-0.05 - sweep * 0.15); ctx.fill(P(HUMP_FLIPPER)); ctx.restore();
    flukeAt(P(HUMP_FLUKE), back, beat, v.ph * 2, -50);
    fillWith(body, back); fillWith(bendP(HUMP_HUMP, beat.at), back);
    ctx.save(); ctx.clip(body);
    fillWith(bendP(HUMP_THROAT, beat.at), belly);
    ctx.strokeStyle = sh("#7d878c"); ctx.lineWidth = 0.5;
    ctx.beginPath(); for (let i = 0; i < 7; i++) { const yy = 4.5 + i * 1.1; ctx.moveTo(48, yy - 2); ctx.quadraticCurveTo(26, yy + 1.5, 16 - i * 2.4, yy + 0.7); } ctx.stroke();
    ctx.restore();
    ctx.fillStyle = "rgba(255,255,255,0.17)"; ctx.beginPath();
    for (const [x, y, r] of HUMP_KNOBS) { ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, TAU); } ctx.fill();
    eye(33, 2.5, 0.8, "#0b0e12");
    // the near flipper: very long and pale, its front edge bumpy
    ctx.save(); ctx.translate(20, 6); ctx.rotate(0.05 + sweep * 0.18);
    ctx.fillStyle = fin; ctx.fill(P(HUMP_FLIPPER));
    for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.arc(-i * 5.6, -1.2 + i * 2.4, 1, 0, TAU); ctx.fill(); }
    ctx.restore();
    ctx.restore();
  }

  // A narwhal: a round head without a beak, a mottled grey back fading to a pale belly,
  // short upturned flippers, and the long spiral tusk.
  const NAR_BODY = "M 42 1 C 42 -9 34 -13 20 -13 C 0 -13 -24 -9 -40 -3 C -44 -1.5 -46 -0.5 -48 0 C -42 3 -26 8 -6 10 C 14 12 34 10 40 6 C 42 4 42 2.5 42 1 Z";
  const NAR_FLUKE = "M 2 0 C -4 -3 -9 -7 -13 -11 C -11 -4 -10 -1 -10 0 C -10 1 -11 4 -13 11 C -9 7 -4 3 2 0 Z";
  const NAR_FLIPPER = "M 0 0 C -3 3 -8 6 -13 6.5 C -11 3.5 -6 1 0 -1.5 Z";
  const NAR_BELLY = "M 50 4.6 C 34 4 10 3.8 -10 5 C -24 5.8 -34 5 -42 2.6 L -42 20 L 50 20 Z";
  const NAR_SPOTS = Array.from({ length: 30 }, (_, i) => [34 - ((i * 23) % 76), -11 + ((i * 7) % 6) * 2.6]).filter(([x, y]) => Math.hypot(x - 33, y + 2) >= 4);
  function drawNarwhal(v) {
    const L = v.size, body = sh("#8e969a"), spot = sh("#4a5256");
    ctx.save();
    ctx.translate(v.x, v.y + v.yOff);
    ctx.scale(faceOf(v) * L / 100, L / 100);
    ctx.rotate(Math.sin(v.ph) * 0.04);
    const beat = tailBeat(8, -46, Math.sin(v.ph * 2) * 6), hull = bendP(NAR_BODY, beat.at);
    flukeAt(P(NAR_FLUKE), body, beat, v.ph * 2, -45);
    // the tusk grows out of the head: its root lies behind the skin
    ctx.strokeStyle = sh("#ece4cc"); ctx.lineWidth = 2; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(36, -2.5); ctx.lineTo(100, -10); ctx.stroke();
    ctx.strokeStyle = sh("#a89e84"); ctx.lineWidth = 0.6;
    ctx.beginPath();
    for (let i = 0; i < 14; i++) { const f = i / 14, px = 42 + f * 56, py = -3.2 - f * 6.6; ctx.moveTo(px, py - 0.8); ctx.lineTo(px + 1.2, py + 0.8); }
    ctx.stroke();
    fillWith(hull, body);
    ctx.save(); ctx.clip(hull);
    fillWith(bendP(NAR_BELLY, beat.at), sh("#c8ccce"));
    ctx.fillStyle = spot; ctx.beginPath();
    for (const [x, y] of NAR_SPOTS) { const yy = y + beat.at(x); ctx.moveTo(x + 1.5, yy + 0.6); ctx.ellipse(x, yy, 1.6, 1.1, 0.4, 0, TAU); } ctx.fill();
    ctx.restore();
    ctx.fillStyle = sh("#6e767a");
    ctx.save(); ctx.translate(24, 6); ctx.rotate(0.3 + Math.sin(v.ph * 1.5) * 0.2); ctx.fill(P(NAR_FLIPPER)); ctx.restore();
    eye(33, -2, 1.2, "#111");
    ctx.restore();
  }

  // The mermaid, drawn where 100 units is her length, head to the right. Her tail beats in one wave from the hips to the fluke,
  // her hair drifts behind her, and when the diver comes close she looks round and waves.
  const MER_HEAD = "M -5.2 3 C -7.4 -1 -6 -7.2 0 -7.6 C 3.8 -7.6 5.7 -5 5.6 -2.6 C 5.6 -1.6 6 -0.8 7 0.5 C 7.2 1.1 6.6 1.4 6.1 1.5 C 6.5 2.1 6.4 2.5 5.9 2.8 C 6.2 3.4 5.8 3.9 5.3 4.1 C 5.1 5.9 3.6 6.5 1.6 6 C 0 5.7 -0.8 5.2 -1.8 5.6 Z";
  const MER_FRINGE = "M 4.6 -4.6 C 3 -9.6 -3.4 -10.6 -7 -6.6 C -9.4 -3.6 -9.2 1.4 -7 5.6 C -5 5.8 -3.2 4.6 -2.4 2.6 C -1.6 0.4 -1.6 -1.6 0 -3.4 C 1.4 -4.6 3 -4.8 4.6 -4.6 Z";
  const MER_FLUKE = "M 3 0 C -3 -3 -9 -9 -20 -13.5 C -17.5 -8.5 -15.5 -4 -12.5 0 C -15.5 4 -17.5 8.5 -20 13.5 C -9 9 -3 3 3 0 Z";
  const MER_RAYS = "M 0 -0.8 Q -8 -4 -17 -10.6 M -1 -0.4 Q -8 -2 -14 -5 M 0 0.8 Q -8 4 -17 10.6 M -1 0.4 Q -8 2 -14 5";
  const MER_HIP = "M 3 -1 C 0 3 -5 7 -12 8.6 C -10.6 5 -8.6 1.6 -5 -1 Z";
  const MER_TORSO = [[-3, 0.2], [4, -0.8], [10.5, -2.8], [16.5, -5], [21.5, -7.4], [25.4, -10], [28.6, -12.6], [31.5, -14.6]], MER_WIDE = [6, 5.7, 4.1, 5, 4.9, 3, 2, 1.9];
  function drawMermaid(v) {
    const tail = sh("#2fa58f", -0.05), tail2 = sh("#7fd8c9"), deep = sh("#1f7f72"), skin = sh("#d9a07a"), shade = sh("#bd8461"), hair = sh("#b5452f"), hair2 = sh("#8a3022"), top = sh("#8a5ad0");
    // is the diver close by? then she greets him: 0 to 1
    const dx = diver.x - v.x, dy = diver.y - v.y - v.yOff, sees = diverMode && scene.visitor === v && Math.hypot(dx, dy) < v.size * 1.7;
    v.hello = (v.hello || 0) + ((sees ? 1 : 0) - (v.hello || 0)) * Math.min(1, Math.max(0, t - (v.helloT === undefined ? t : v.helloT)) * 2.5); v.helloT = t;
    const q = smooth(v.hello), w = v.ph * 3;
    ctx.save();
    ctx.translate(v.x, v.y + v.yOff);
    ctx.scale(faceOf(v), 1);
    ctx.rotate(Math.sin(v.ph) * 0.05); ctx.scale(v.size / 100, v.size / 100); ctx.lineCap = "round";
    const lift = Math.sin(w + 0.7) * 0.7; // the chest answers the beat of the tail
    const limb = (pts, half, col) => { taperPath(pts, half, 4); ctx.fillStyle = col; ctx.fill(); };
    const lock = (n, y0, y1, len, wide, col) => {
      const pts = [];
      for (let i = 0; i <= 6; i++) { const f = i / 6; pts.push([31 - f * len, -20 + lift + y0 + (y1 - y0) * f + Math.sin(t * 1.7 - f * 3.4 + n * 1.3) * 3.4 * f]); }
      limb(pts, [2.6, 3.4, 3.4, 2.9, 2.1, 1.2, 0.3].map(h => h * wide), col);
    };
    // behind her: the long hair, the far arm and the far hip fin
    lock(0, -1, 3, 45, 1, hair2); lock(1, 2, 12, 37, 1, hair2);
    const reach = Math.sin(v.ph * 2) * 1.6;
    limb([[24, -8 + lift], [32, -5 + lift], [40, -5.4 + reach], [46.5, -7 + reach * 1.5]], [2, 1.6, 1.2, 1.3], shade);
    // the tail
    const pts = [[5, -1]], half = [5.9];
    for (let i = 0; i <= 12; i++) { const f = i / 12; pts.push([-f * 60, Math.sin(w - f * 3) * 6 * f]); half.push(6.3 * Math.pow(1 - f, 0.85) + 1.3); }
    const [ex, ey] = pts[13], turn = Math.atan2(pts[12][1] - ey, pts[12][0] - ex);
    ctx.save(); ctx.translate(ex, ey); ctx.rotate(turn + Math.cos(w - 3.4) * 0.3); ctx.scale(1, 0.84 + 0.16 * Math.sin(w - 3));
    fillWith(P(MER_FLUKE), tail2); ctx.strokeStyle = tail; ctx.lineWidth = 0.8; ctx.stroke(P(MER_RAYS)); ctx.restore();
    ctx.save();
    taperPath(pts, half, 3); ctx.fillStyle = tail; ctx.fill(); ctx.clip();
    // a darker back and rows of scales inside the outline
    ctx.strokeStyle = deep; ctx.lineWidth = 4.4; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y - half[i]) : ctx.moveTo(x, y - half[i])); ctx.stroke();
    ctx.strokeStyle = tail2; ctx.lineWidth = 0.55; ctx.beginPath();
    for (let i = 1; i < 11; i++) for (let r = -1; r <= 1; r++) {
      const f = i % 2 ? 0.5 : 0, x = pts[i][0] - 2, y = pts[i][1] + (r + f) * half[i] * 0.72, s = 0.6 + half[i] * 0.24;
      ctx.moveTo(x - s * 0.2, y - s); ctx.quadraticCurveTo(x - s * 1.7, y, x - s * 0.2, y + s);
    }
    ctx.stroke(); ctx.restore();
    // the upper body, with the light on her back shaded and the top around the chest
    ctx.save();
    taperPath(MER_TORSO.map(([x, y], i) => [x, y + lift * Math.min(1, i / 4)]), MER_WIDE, 4); ctx.fillStyle = skin; ctx.fill(); ctx.clip();
    ctx.fillStyle = top; ctx.beginPath(); ctx.ellipse(19.6, -1.6 + lift, 4.2, 3.7, -0.4, 0, TAU); ctx.fill();
    ctx.strokeStyle = top; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(18.6, -2 + lift); ctx.lineTo(15.6, -11 + lift); ctx.moveTo(21, -3 + lift); ctx.quadraticCurveTo(23.6, -8 + lift, 25, -14 + lift); ctx.stroke();
    ctx.restore();
    // the tail closes over the hips with a scalloped edge, and carries a small fin there
    ctx.fillStyle = tail2; ctx.beginPath();
    for (let i = 0; i < 4; i++) { const y = -5.4 + i * 3.1; ctx.moveTo(5.6 - i * 0.7, y - 1.5); ctx.quadraticCurveTo(9 - i * 0.7, y, 5.6 - i * 0.7, y + 1.5); ctx.quadraticCurveTo(3.6 - i * 0.7, y, 5.6 - i * 0.7, y - 1.5); } ctx.fill();
    ctx.save(); ctx.translate(-3, 4 + pts[2][1] * 0.6); ctx.rotate(Math.sin(w - 1) * 0.22); fillWith(P(MER_HIP), tail2); ctx.restore();
    // head and hair; she turns her face up or down to the diver
    const nod = Math.max(-0.35, Math.min(0.35, dy / (Math.abs(dx) + v.size * 0.4))) * q;
    ctx.save(); ctx.translate(34.5, -18 + lift); ctx.rotate(-0.08 + Math.sin(v.ph) * 0.03 + nod);
    fillWith(P(MER_HEAD), skin); eye(3.4, -1.1, 0.95, "#1a1a1a");
    ctx.strokeStyle = hair2; ctx.lineWidth = 0.55; ctx.beginPath(); ctx.moveTo(2.3, -3.3); ctx.quadraticCurveTo(3.6, -4, 4.7, -3.2); ctx.stroke();
    ctx.strokeStyle = sh("#a8483a"); ctx.lineWidth = 0.7; ctx.beginPath(); ctx.moveTo(5.7, 2.7); ctx.quadraticCurveTo(4.6, 3.2, 3.7, 2.3); ctx.stroke();
    ctx.restore();
    lock(2, 0, 7, 41, 1.05, hair);
    ctx.save(); ctx.translate(34.5, -18 + lift); ctx.rotate(-0.08 + Math.sin(v.ph) * 0.03 + nod);
    fillWith(P(MER_FRINGE), hair);
    ctx.fillStyle = tail2; ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5, r = i % 2 ? 0.8 : 2; ctx.lineTo(-4 + Math.sin(a) * r, -4.6 - Math.cos(a) * r); } ctx.fill();
    ctx.restore();
    // the near arm: a slow stroke along her side, or up in the air to wave
    const stroke = Math.sin(v.ph * 2 + 1), hi = Math.sin(t * 7) * 3.4;
    const mix = (a, b) => a + (b - a) * q;
    limb([[21.5, -6.6 + lift], [mix(25 + stroke * 2, 29.5), mix(0.4, -1.5) + lift], [mix(30 + stroke * 4, 42), mix(3.6 - stroke, -6) + lift], [mix(36 + stroke * 5, 49 + hi), mix(3.4 - stroke * 2.4, -18.5 + Math.abs(hi) * 0.3) + lift]], [2.3, 1.9, 1.4, 1.7], skin);
    ctx.restore();
  }

  const VISITOR_DRAW = { humpback: drawHumpback, turtle: drawTurtle, manta: drawManta, dolphins: drawDolphins, swordfish: drawSwordfish, sub: drawSub, narwhal: drawNarwhal, mermaid: drawMermaid };

  // ---- tentacles from the deep -------------------------------------------
  const smooth = x => x * x * (3 - 2 * x);
  const KRAKEN = {
    rise: 5, hold: 9, gap: () => 25 + Math.random() * 25, col: "#6a1f2e", sucker: "#e0a0a0", alpha: 1,
    make: T => {
      const side = rareSide();
      T.side = side;
      return Array.from({ length: 5 }, (_, i) => {
        const curl = (Math.random() < 0.5 ? -1 : 1) * (1 + Math.random());
        return {
          bx: W * (side < 0 ? 0.05 + i * 0.12 : 0.95 - i * 0.12), by: H + 30 * u,
          ang: -Math.PI / 2 - side * (0.15 + Math.random() * 0.35),
          len: H * (0.5 + Math.random() * 0.35), w: (34 + Math.random() * 22) * u,
          ph: Math.random() * TAU, curl, side: Math.sign(curl),
        };
      });
    },
  };
  const GIANT = {
    rise: 4, hold: 6, gap: () => 30 + Math.random() * 35, col: "#7a2a2a", sucker: "#d08a7a", alpha: 0.7,
    make: T => {
      const side = Math.random() < 0.5 ? -1 : 1;
      T.side = side;
      const by0 = H * (0.3 + Math.random() * 0.35);
      return Array.from({ length: 4 }, (_, i) => ({
        bx: side < 0 ? -20 * u : W + 20 * u, by: by0 + (i - 1.5) * 18 * u,
        ang: (side < 0 ? 0 : Math.PI) + (Math.random() - 0.5) * 0.6,
        len: Math.min(W * 0.45, 420 * u) * (0.7 + Math.random() * 0.4), w: (14 + Math.random() * 10) * u,
        ph: Math.random() * TAU, curl: (Math.random() < 0.5 ? -1 : 1) * (1 + Math.random()), side: 1,
      }));
    },
  };

  function updateTentacles(T, dtSec, O) {
    if (!T.enabled) return;
    if (!T.active) {
      T.timer -= dtSec;
      if (T.timer <= 0) {
        if (!claim(O.rise * 2 + O.hold)) { T.timer = 8 + Math.random() * 10; return; }
        T.active = true; T.age = 0; T.list = O.make(T);
        sfxRumble(O === KRAKEN ? 1 : 0.5);
        watch(O === KRAKEN ? "kraken" : "giant", () => T.active ? T.list.map(tt => [tt.bx + Math.cos(tt.ang) * tt.len * 0.4 * T.reach, tt.by + Math.sin(tt.ang) * tt.len * 0.4 * T.reach]) : null, 30 * u);
      }
      return;
    }
    T.age += dtSec;
    const a = T.age;
    T.reach = a < O.rise ? smooth(a / O.rise) : a < O.rise + O.hold ? 1 : 1 - smooth(Math.min(1, (a - O.rise - O.hold) / O.rise));
    if (O === KRAKEN) krakenGrab(T, dtSec);
    if (a > O.rise * 2 + O.hold) { T.active = false; T.timer = O.gap(); }
  }

  // One arm of the kraken picks a fish out of the water. pull bends the arm (see drawTentacle): [how far the tip is moved, 0..1].
  const GRAB = 1.3;
  function krakenGrab(T, dtSec) {
    if (T.age < dtSec * 1.5) T.tried = 0;
    let tc = T.list.find(c => c.prey);
    if (!tc) {
      if (T.age < 6 + T.tried || T.age > 11.5 || T.list.some(c => c.held)) return;
      T.tried += 0.4;
      // the fish that is easiest to reach
      let bd = 270 * u, f = null, from = null;
      for (const c of T.list) if (c.raw) for (const sp of scene.species) for (const o of sp.fish) { const d = Math.hypot(o.x - c.raw[0], o.y - c.raw[1]); if (d < bd && !o.shiny && o.x > 0 && o.x < W) { bd = d; f = o; from = c; tc = c; tc.kind = sp; } }
      if (!f) return;
      from.prey = f; from.grab = 0;
    }
    const f = tc.prey;
    if (!tc.kind.fish.includes(f)) { tc.prey = null; tc.grab = 0; return; } // someone else was quicker
    tc.grab = Math.min(1, tc.grab + dtSec / GRAB);
    tc.pull = [f.x - tc.raw[0], f.y - tc.raw[1], smooth(tc.grab)];
    if (tc.grab >= 1) {
      tc.kind.fish.splice(tc.kind.fish.indexOf(f), 1);
      tc.held = f; tc.prey = null; tc.heldAt = 0; tc.from = tc.pull.slice();
      for (let i = 0; i < 6; i++) bubbles.push({ x: f.x + (Math.random() - 0.5) * 10 * u, y: f.y, r: (1 + Math.random() * 1.6) * u, ph: Math.random() * TAU });
    }
  }
  function drawTentacle(tc, reach, col, sucker, alpha) {
    ctx.globalAlpha = alpha;
    let x = tc.bx, y = tc.by, a = tc.ang;
    const n = 24, seg = (tc.len * reach) / n;
    const pts = [[x, y, a]];
    for (let i = 1; i <= n; i++) {
      const f = i / n;
      a += Math.sin(t * 0.9 + tc.ph + f * 3) * 0.05 + (f > 0.65 ? tc.curl * (f - 0.65) * 0.5 : 0);
      x += Math.cos(a) * seg; y += Math.sin(a) * seg;
      pts.push([x, y, a]);
    }
    tc.raw = [x, y];
    if (tc.held) {
      // with its catch it bends back to its own place and goes down with it
      tc.heldAt += frameK / 60;
      const back = 1 - smooth(Math.min(1, tc.heldAt / 2.6));
      tc.pull = [tc.from[0], tc.from[1], back];
    }
    if (tc.pull && tc.pull[2] > 0) {
      const [px, py, w] = tc.pull;
      for (let i = 1; i <= n; i++) { const q = w * (i / n) ** 2; pts[i][0] += px * q; pts[i][1] += py * q; }
      for (let i = 1; i <= n; i++) pts[i][2] = Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0]);
    }
    if (tc.held) {
      const [hx, hy, ha] = pts[n];
      drawFishShape(hx, hy, ha + 1.3 + Math.sin(t * 13) * 0.3 * Math.max(0.25, 1 - tc.heldAt / 4), tc.kind.size * u * tc.held.scale, tc.kind.main, tc.kind.dark, t * 16, false, FISH_FORMS[tc.kind.lantern ? "diepzee" : water.name]);
    }
    ctx.fillStyle = col; taperPath(pts, pts.map((p, i) => tc.w * (0.5 - (i / n) * 0.45)), 2); ctx.fill();
    ctx.fillStyle = sucker;
    for (let i = 2; i < n; i += 2) {
      const [px, py, pa] = pts[i], w = tc.w * (1 - (i / n) * 0.9);
      const off = pa + (Math.PI / 2) * tc.side;
      ctx.beginPath(); ctx.arc(px + Math.cos(off) * w * 0.38, py + Math.sin(off) * w * 0.38, Math.max(0.8, w * 0.22), 0, TAU); ctx.fill();
    }
    ctx.globalAlpha = 1;
    tc.tip = pts[n]; tc.mid = pts[Math.round(n * 0.6)];
  }

  function drawKrakenEye(T) {
    const r = T.reach, R = 60 * u;
    const ex = T.side < 0 ? W * 0.1 : W * 0.9, ey = H + R * 0.4 - R * 1.2 * r;
    T.eye = { x: ex, y: ey };
    ctx.globalAlpha = r;
    ctx.fillStyle = sh("#4a1420");
    ctx.beginPath(); ctx.ellipse(ex, ey + R * 0.6, R * 2.4, R * 1.4, 0, 0, TAU); ctx.fill();
    const blink = Math.sin(t * 0.5) > 0.95 ? 0.15 : 1;
    ctx.fillStyle = "#e8c23a";
    ctx.beginPath(); ctx.ellipse(ex, ey, R * 0.75, R * 0.5 * blink, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = "#120808";
    // it follows its prey, or the diver
    const c = T.list.find(q => q.prey || q.held), look = c && c.tip ? c.tip : diverMode ? [diver.x, diver.y] : [ex, 0], la = Math.atan2(look[1] - ey, look[0] - ex);
    T.lookX = (T.lookX || 0) + (Math.cos(la) * 0.2 - (T.lookX || 0)) * Math.min(1, 0.05 * frameK); T.lookY = (T.lookY || 0) + (Math.sin(la) * 0.2 - (T.lookY || 0)) * Math.min(1, 0.05 * frameK);
    ctx.beginPath(); ctx.ellipse(ex + T.lookX * R, ey + T.lookY * R * blink, R * 0.46, R * 0.1 * blink, 0, 0, TAU); ctx.fill();
    ctx.globalAlpha = 1;
  }

  function drawTentacleSet(T, O) {
    if (O === KRAKEN) drawKrakenEye(T);
    for (const tc of T.list) drawTentacle(tc, T.reach, sh(O.col), sh(O.sucker), O.alpha);
  }


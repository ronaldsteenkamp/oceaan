  // ---- the ghost ship ----------------------------------------------------
  // ---- logbook pictures -------------------------------------------------
  // Each picture reuses the real drawing code, inside a tiny stand-in world of 120 by 84.
  const TW = 120, TH = 84;
  const THUMB_WATER = Object.assign({}, WATERS[0], { name: "thumb", tintK: 0, glow: false, surface: true });
  const FULL_THUMBS = new Set([...WATERS.map(w => "w:" + w.name), "canyon"]);
  const FLOOR_THUMBS = new Set(["mimic", ...PROP_KEYS.filter(k => k !== "canyon"), "moray", "treasure", "eels", "crab", "starfish", "urchin", "octopus", "hermit", "slugs", "mantis", "eruption", "coralspawn", "whalefall",
    "goldpearl", "cassiopea", "lobster", "isopod", "pistol", "spidercrab", "parrotfish", "crabmarch", "quake"]);
  const thumbCache = new Map();
  // pictures that could not be drawn: they stay empty for the player, but the self-test reports them
  const thumbErrors = [];

  function thumbScene() {
    return {
      sand: { frac: 0.16, o1: 0, o2: 0 }, canyon: null, floorL: 0, floorR: TW, ground: [], shinies: [], jellies: [], squids: [], combs: [],
      penguins: [], otters: [], floes: [], boat: null, boatTimer: 1e9, gull: null, gullTimer: 1e9, species: [], hidden: [],
      moon: { x: 0, phase: 0.5 }, visitorPool: [], season: "zomer",
    };
  }

  function star(x, y, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y - r); ctx.lineTo(x + r * 0.22, y - r * 0.22); ctx.lineTo(x + r, y); ctx.lineTo(x + r * 0.22, y + r * 0.22);
    ctx.lineTo(x, y + r); ctx.lineTo(x - r * 0.22, y + r * 0.22); ctx.lineTo(x - r, y); ctx.lineTo(x - r * 0.22, y - r * 0.22);
    ctx.fill();
  }

  function waterThumb(name) {
    const w = WATERS.find(x => x.name === name);
    const g = ctx.createLinearGradient(0, 0, 0, TH);
    g.addColorStop(0, w.top); g.addColorStop(0.6, w.mid); g.addColorStop(1, w.bottom);
    ctx.fillStyle = g; ctx.fillRect(0, 0, TW, TH);
    ctx.fillStyle = `rgba(${w.ray},${w.rayA * 1.6})`;
    if (!w.noSun) for (const rx of [30, 78]) { ctx.beginPath(); ctx.moveTo(rx - 6, 0); ctx.lineTo(rx + 6, 0); ctx.lineTo(rx + 22, 70); ctx.lineTo(rx - 4, 70); ctx.fill(); }
    ctx.strokeStyle = w.kelp[0]; ctx.lineWidth = 2.5; ctx.lineCap = "round";
    const tall = w.denseKelp ? 62 : w.fewKelp ? 18 : 34;
    if (FLORA[name]) FLORA[name].thumb(w);
    else for (const kx of w.denseKelp ? [12, 28, 52, 70, 96, 108] : [16, 98]) { ctx.beginPath(); ctx.moveTo(kx, 76); ctx.quadraticCurveTo(kx + 6, 76 - tall / 2, kx - 2, 76 - tall); ctx.stroke(); }
    if (w.glow) { ctx.fillStyle = "rgba(120,240,255,0.8)"; for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.arc((i * 37) % TW, (i * 23) % 60 + 6, 1, 0, TAU); ctx.fill(); } }
    if (w.surface) { ctx.strokeStyle = "rgba(255,255,255,0.45)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, 8); for (let x = 0; x <= TW; x += 6) ctx.lineTo(x, 8 + Math.sin(x * 0.12) * 1.5); ctx.stroke(); }
    if (w.ice) { ctx.fillStyle = "rgba(240,250,255,0.95)"; ctx.fillRect(18, 0, 40, 9); ctx.fillRect(74, 0, 28, 7); }
    if (w.mudflat) {
      // a sandbank just under the surface, with lugworm casts on the flat bottom
      ctx.fillStyle = w.sand[0]; ctx.beginPath(); ctx.moveTo(40, 30); ctx.quadraticCurveTo(70, 12, 104, 30); ctx.fill();
      ctx.fillStyle = w.sand[1]; for (const x of [22, 54, 90]) { ctx.beginPath(); ctx.ellipse(x, 74, 4, 2, 0, 0, TAU); ctx.fill(); }
    }
    if (w.caustics) {
      ctx.strokeStyle = "rgba(255,255,230,0.5)"; ctx.lineWidth = 1;
      for (let i = 0; i < 3; i++) { ctx.beginPath(); for (let x = 0; x <= TW; x += 6) ctx.lineTo(x, 66 + i * 3 + Math.sin(x * 0.2 + i * 2) * 2); ctx.stroke(); }
    }
    if (w.sargasso) {
      ctx.fillStyle = "#8a7a2a";
      for (const [x, n] of [[24, 7], [80, 9]]) for (let i = 0; i < n; i++) { ctx.beginPath(); ctx.ellipse(x - 14 + i * 4, 11 + (i % 3) * 3, 4, 1.6, i, 0, TAU); ctx.fill(); }
    }
    if (w.mangrove) {
      ctx.strokeStyle = "#3a2c1e"; ctx.lineWidth = 3;
      for (const [x0, x1] of [[30, 6], [30, 46], [86, 64], [86, 114]]) { ctx.beginPath(); ctx.moveTo(x0, 0); ctx.quadraticCurveTo(x0 + (x1 - x0) * 0.3, 30, x1, 76); ctx.stroke(); }
    }
    if (w.cave) {
      ctx.fillStyle = "#151a1c";
      for (const pts of [[[0, 14], [10, 10], [16, 22], [22, 11], [34, 13], [40, 26], [46, 9], [52, 3], [52, 0]], [[72, 0], [72, 4], [80, 10], [86, 24], [92, 11], [104, 12], [110, 28], [116, 11], [120, 12], [120, 0]]]) {
        ctx.beginPath(); ctx.moveTo(pts[0][0], 0);
        for (const [x, y] of pts) ctx.lineTo(x, y);
        ctx.closePath(); ctx.fill();
      }
    }
    if (w.sargasso) return; // a sea without a floor to see
    ctx.fillStyle = w.sand[0];
    ctx.beginPath(); ctx.moveTo(0, TH); for (let x = 0; x <= TW; x += 6) ctx.lineTo(x, 74 + Math.sin(x * 0.05) * 2); ctx.lineTo(TW, TH); ctx.fill();
  }

  const THUMBS = {
    wreck: () => drawWreck({ x: 62, y0: 78, w: 100, tilt: -0.04, dir: 1, mastBroken: false, moray: null, look: "rif" }),
    plane: () => drawPlane({ x: 60, w: 110, tilt: -0.05, dir: 1 }),
    chest: () => drawChest({ x: 60, s: 30, mimic: false, opened: true, open: 1, revealed: true, sparkles: [[-0.6, -1.2, 0], [0.5, -1.4, 1], [0, -1.0, 2]] }),
    mimic: () => drawMimicOctopus(66, 40, 26, 1, 1, 1),
    treasure: () => {
      drawChest({ x: 66, s: 26, mimic: false, opened: true, open: 1, revealed: true, sparkles: [[-0.5, -1.2, 0], [0.4, -1.3, 1.5]] });
      ctx.strokeStyle = "#e0453a"; ctx.lineWidth = 3; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(18, 72); ctx.lineTo(30, 82); ctx.moveTo(30, 72); ctx.lineTo(18, 82); ctx.stroke();
    },
    anchor: () => drawAnchor({ x: 50, s: 52, tilt: 0.25, dir: 1, look: "noordzee" }),
    cannon: () => drawCannon({ x: 68, s: 56, tilt: -0.05, dir: 1 }),
    ruins: () => drawRuins({ x: 56, s: 32, broken: 0.5 }),
    statue: () => drawStatue({ x: 60, s: 20, dir: 1, look: "rif" }),
    city: () => drawCity({ x: 60, w: 112, s: 13, houses: [{ dx: 22, w: 24, h: 24, tilt: 0 }, { dx: 50, w: 20, h: 32, tilt: 0.04 }, { dx: 74, w: 14, h: 20, tilt: -0.05 }] }),
    arch: () => drawArch({ x: 58, s: 32, eyes: true }),
    helmet: () => drawHelmet({ x: 60, s: 24, crab: true, e: 1 }),
    mine: () => drawMine({ x: 60, s: 12, h: 44, ph: 0 }),
    bottle: () => drawBottle({ x: 60, s: 30, tilt: Math.PI / 2 - 0.2 }),
    skull: () => drawSkull({ x: 60, s: 13 }),
    coral: () => drawCoral({ x: 60, parts: buildCoral(95) }),
    anemone: () => { ctx.save(); ctx.translate(0, -10); drawAnemone({ x: 60, s: 22, color: "#d98fcf", clown: false }); ctx.restore(); },
    vent: () => drawVent({ x: 60, s: 44, worms: [{ dx: -30, h: 16, e: 1 }, { dx: -18, h: 22, e: 1 }, { dx: 22, h: 18, e: 1 }, { dx: 34, h: 14, e: 1 }] }, 0),
    volcano: () => drawVolcano({ x: 60, s: 34, timer: 1e9, erupt: 0.2, lava: [], steam: [] }, 0),
    brine: () => drawBrine({ x: 60, s: 38 }),
    rocks: () => drawRocks({ x: 60, stones: [[-24, 24, 14], [6, 30, 20], [32, 16, 10]] }),
    canyon: () => {
      waterThumb("noordzee");
      scene.canyon = { side: 1, x0: 64 };
      ctx.fillStyle = "rgba(0,4,12,0.75)"; ctx.fillRect(64, 40, TW - 64, TH - 40);
      drawSand();
    },
    eels: () => drawGardenEels({ x: 60, e: 1, eels: [{ dx: -24, h: 34, ph: 0 }, { dx: -6, h: 44, ph: 1 }, { dx: 12, h: 36, ph: 2 }, { dx: 28, h: 26, ph: 3 }] }),
    fish: () => drawFishShape(62, 42, 0.05, 28, "#f2b134", "#8a5810", 0.5, false, FISH_FORMS.rif),
    lantern: () => drawFishShape(62, 42, 0, 30, "#1c2633", "#0b1119", 0.5, false, FISH_FORMS.diepzee),
    jelly: () => { scene.jellies = [{ x: 60, y: 30, r: 20, ph: 1.2, sp: 0, drift: 0, col: "255,196,224", tl: 2, climate: "cold" }]; updateAndDrawJellies(0); },
    crab: () => drawCrab({ x: 60, dir: 1, s: 26, speed: 0, pause: 9, leg: 0, color: "#d9543b" }, 0),
    starfish: () => { ctx.save(); ctx.translate(0, -14); drawStarfish({ x: 60, s: 18, rot: 0.25, color: "#e8743b" }); ctx.restore(); },
    urchin: () => { ctx.save(); ctx.translate(0, -12); drawUrchin({ x: 60, s: 15, color: "#6a3a78" }); ctx.restore(); },
    octopus: () => drawOctopus({ x: 60, dir: 1, s: 30, hue: 18, cool: 1e9, dash: 0, scare: 0 }, 0),
    ray: () => { ctx.save(); ctx.translate(0, -9); drawRay({ x: 66, dir: 1, s: 58, speed: 0, ph: 0, lift: 24 }, 0); ctx.restore(); },
    seahorse: () => drawSeahorse({ px: 60, py: 52, s: 32, dir: 1, ph: 0, color: "#f2b134" }),
    puffer: () => drawPuffer({ x: 60, y: 42, vx: 0.35, s: 17, inflate: 0.6, ph: 0 }, 0),
    angler: () => drawAngler({ x: 50, y: 50, dir: 1, s: 30, ph: 0 }, 0),
    squid: () => { scene.squids = [{ x: 74, y: 42, vx: 0.5, vy: 0, dir: 1, s: 34, pulse: 1e9, hue: 340, face: 1 }]; updateAndDrawSquids(0); },
    hermit: () => drawHermit({ x: 62, dir: 1, s: 24, hide: 0, leg: 0, shell: "#d8b48a" }, 0),
    slugs: () => drawSlug({ x: 56, dir: 1, s: 62, ph: 1, body: "#7b4fd6", tip: "#ff9a3c", color: "#7a3b2e" }, 0),
    comb: () => { scene.combs = [{ x: 60, y: 42, r: 24, ph: 0, drift: 0 }]; drawCombs(0, false); drawCombs(0, true); },
    otters: () => { ctx.translate(0, 26); scene.otters = [{ x: 60, vx: 0, s: 50, ph: 0, shell: true }]; drawSurface(0, 0); },
    seal: () => drawSeal({ x: 60, y0: -28, ph: Math.PI / 2, dir: 1, s: 72 }, 0),
    penguins: () => { scene.penguins = [{ ph: 2.2, x: 60, depth: 30, sp: 0, s: 36, dir: 1 }]; drawPenguins(0); },
    clown: () => drawFishShape(60, 42, 0.1, 22, "#f07c1e", "#1d1d1d", 0.5, true),
    // a moray looks out of its hole in a rock; the rock is drawn behind it as a background (THUMB_BACKS)
    moray: () => {
      const body = sh("#6f7d3a"), spot = sh("#3d4520"), sway = Math.sin(t * 1.2) * 1.5;
      ctx.strokeStyle = body; ctx.lineWidth = 10; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(56, 70); ctx.quadraticCurveTo(54, 52, 64 + sway, 40); ctx.stroke();
      ctx.fillStyle = spot;
      for (const [x, y] of [[55, 62], [56, 54], [59, 47]]) { ctx.beginPath(); ctx.arc(x, y, 1.4, 0, TAU); ctx.fill(); }
      ctx.save(); ctx.translate(64 + sway, 39); ctx.rotate(-0.35);
      ctx.fillStyle = body; ctx.beginPath(); ctx.ellipse(4, 0, 11, 6.5, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = sh("#2a1a12"); ctx.beginPath(); ctx.moveTo(15, 1); ctx.lineTo(5, 4); ctx.lineTo(6, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#f2e9c8"; ctx.beginPath(); ctx.arc(7, -2.6, 1.7, 0, TAU); ctx.fill();
      eye(7.3, -2.6, 0.9, "#111");
      ctx.restore();
    },
    mantis: () => drawMantis({ x: 56, s: 40, cool: 1e9, strike: 0, face: 1 }, 0),
    archer: () => drawArcher({ x: 60, vx: 0.5, s: 24, cool: 1e9, face: 1 }, 0),
    flyingfish: () => drawFlyingFish({ x: 60, y: 44, dir: 1, vx: 3, vy: -0.6, air: true, ph: 1, s: 30 }),
    cleaners: () => {
      drawCleaner(42, 34, 0.3, 18, 0.5);
      drawCleaner(78, 52, -0.2, 18, 1.5);
    },
    grouper: () => drawGrouper(60, 42, 1, 70, 0.5),
    humpback: () => drawHumpback({ x: 64, y: 38, dir: 1, size: 100, ph: 0, yOff: 0 }),
    turtle: () => drawTurtle({ x: 56, y: 44, dir: 1, size: 70, ph: 0, yOff: 0 }),
    manta: () => drawManta({ x: 62, y: 46, dir: 1, size: 96, ph: 0.4, yOff: 0 }),
    dolphins: () => drawDolphin(62, 42, 1, -0.1, 96, 0),
    swordfish: () => drawSwordfish({ x: 52, y: 46, dir: 1, size: 90, ph: 0, yOff: 0 }),
    sub: () => drawSub({ x: 62, y: 46, dir: 1, size: 90, ph: 0, yOff: 0 }),
    narwhal: () => drawNarwhal({ x: 42, y: 48, dir: 1, size: 70, ph: 0, yOff: 0 }),
    mermaid: () => drawMermaid({ x: 70, y: 42, dir: 1, size: 90, ph: 0, yOff: 0 }),
    giant: () => drawGiantSquid(74, 42, 1, 70, 0.8),
    kraken: () => {
      [[22, 0.25, 1.5], [60, -0.1, -1.6], [98, -0.3, 1.4]].forEach(([bx, a, c], i) => drawTentacle({ bx, by: 92, ang: -Math.PI / 2 + a, len: 82, w: 16, ph: i, curl: c, side: Math.sign(c) }, 1, sh("#6a1f2e"), sh("#e0a0a0"), 1));
      ctx.fillStyle = sh("#4a1420"); ctx.beginPath(); ctx.ellipse(60, 90, 42, 24, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = "#e8c23a"; ctx.beginPath(); ctx.ellipse(60, 80, 14, 8, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = "#120808"; ctx.beginPath(); ctx.ellipse(60, 80, 9, 2, 0, 0, TAU); ctx.fill();
    },
    ghost: () => { const img = makeGhost(); ctx.globalAlpha = 0.85; ctx.drawImage(img, 60 - img.cw / 2, 72 - img.ch * 0.72, img.cw, img.ch); ctx.globalAlpha = 1; },
    whalefall: () => drawWhalefall({ x: 56, w: 100, dir: 1 }),
    baitball: () => {
      for (let i = 0; i < 40; i++) {
        const a = i * 2.4, r = 6 + (i % 7) * 3.4;
        drawFishShape(66 + Math.cos(a) * r, 40 + Math.sin(a) * r * 0.75, a + Math.PI / 2, 4.5, sh("#cfd8dc"), sh("#5a6a74"), i, false);
      }
      drawDolphin(22, 20, 1, 0.35, 44, 0);
    },
    spawning: () => {
      drawFishShape(38, 38, 0.1, 16, "#ef6f5e", "#7d2b22", 0.5, false);
      drawFishShape(84, 50, Math.PI - 0.1, 16, "#ef6f5e", "#7d2b22", 1.5, false);
      glow(60, 42, 26, glowOf("spawning"), 0.3);
      drawEggs(Array.from({ length: 26 }, (_, i) => ({ x: 60 + Math.cos(i * 2.4) * (4 + i * 0.9), y: 42 + Math.sin(i * 2.4) * (3 + i * 0.7), age: 1, life: 4 })), glowOf("spawning"));
    },
    coralspawn: () => {
      drawCoral({ x: 60, parts: buildCoral(90) });
      drawBundles(Array.from({ length: 34 }, (_, i) => ({ x: 14 + (i * 29) % 92, y: 4 + Math.sqrt((i * 13) % 34 / 34) * 56, ph: i })), p => 1.1 + p.y * 0.012, glowOf("coralspawn"), 0.95);
    },
    storm: () => {
      const g = ctx.createLinearGradient(0, 0, 0, TH);
      g.addColorStop(0, "#2a3c4a"); g.addColorStop(1, "#0a1620");
      ctx.fillStyle = g; ctx.fillRect(0, 0, TW, TH);
      ctx.strokeStyle = "rgba(255,255,255,0.5)"; ctx.lineWidth = 1;
      for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.ellipse(8 + i * 13, 10, 4, 1, 0, 0, TAU); ctx.stroke(); }
      ctx.strokeStyle = "rgba(235,240,255,0.95)"; ctx.lineWidth = 2.5; ctx.lineJoin = "round";
      
      ctx.fillStyle = "rgba(20,28,38,0.75)"; ctx.beginPath(); ctx.moveTo(0, 0); for (let x = 0; x <= TW; x += 4) ctx.lineTo(x, 14 + Math.sin(x * 0.11) * 5); ctx.lineTo(TW, 0); ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.6)"; ctx.lineWidth = 1.6; ctx.beginPath(); for (let x = 0; x <= TW; x += 4) ctx.lineTo(x, 14 + Math.sin(x * 0.11) * 5); ctx.stroke();
      ctx.strokeStyle = "rgba(240,245,255,0.95)"; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(72, 0); ctx.lineTo(60, 18); ctx.lineTo(69, 24); ctx.lineTo(56, 42); ctx.stroke();
      ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(69, 24); ctx.lineTo(80, 33); ctx.lineTo(82, 42); ctx.moveTo(56, 42); ctx.lineTo(62, 52); ctx.lineTo(53, 66); ctx.stroke();
    },
    eruption: () => drawVolcano({
      x: 60, s: 34, timer: 1e9, erupt: 1,
      steam: [{ x: 58, y: 30, r: 6, a: 0.4, vx: 0 }, { x: 63, y: 20, r: 9, a: 0.3, vx: 0 }, { x: 57, y: 8, r: 12, a: 0.2, vx: 0 }],
      lava: [[-14, 30], [10, 22], [20, 34], [-6, 16], [2, 28]].map(([dx, y]) => ({ x: 60 + dx, y, vx: 0, vy: 0, r: 3, life: 0.95 })),
    }, 0),
    task: () => {
      drawSeahorse({ px: 60, py: 52, s: 30, dir: 1, ph: 0, color: "#f2b134" });
      star(36, 24, 5, "rgba(255,240,180,0.95)"); star(84, 30, 4, "rgba(255,240,180,0.95)"); star(78, 62, 3, "rgba(255,240,180,0.9)");
    },
  };
  for (const w of WATERS) THUMBS["w:" + w.name] = () => waterThumb(w.name);

  function thumbURL(key, seenIt, scale = 2) {
    const ck = key + (seenIt ? "|1|" : "|0|") + scale;
    if (!thumbCache.has(ck)) thumbCache.set(ck, renderThumb(key, seenIt, scale));
    return thumbCache.get(ck);
  }

  // Every animal gets the same framing in its picture: it fills about 60% of the width, a swimmer floats in the middle,
  // a bottom dweller keeps its place on the sand. Measured once per animal, from a first quick drawing.
  // Birds on the water keep their own framing (the waterline runs across the picture) and get a strip of sky instead.
  const thumbFits = new Map();
  // flat or thin animals on the floor look lost at the usual size; they may fill a little more of the picture
  const THUMB_ZOOM = { slugs: 1.35, brittlestar: 1.1, sanddollar: 1.15, lugworm: 1.3, pistol: 1.3, horseshoe: 1.1 };
  const skyThumb = base => FAUNA[base] && (FAUNA[base].kind === "surface" || FAUNA[base].kind === "dive");
  function thumbFit(base) {
    if (thumbFits.has(base)) return thumbFits.get(base);
    let fit = [1, 0, 0];
    if (ANIMALS[base] && !skyThumb(base)) {
      const box = layerBox(thumbLayer(base, base, false, 1, fit), 1);
      // a picture that is mostly background (a coral garden, an animal at the surface) stays as it is drawn
      if (box && box.w < TW * 0.97 && box.cover < 0.5) {
        const floor = FLOOR_THUMBS.has(base) || (FAUNA[base] && FAUNA[base].kind === "floor");
        const s = Math.max(0.6, Math.min(2.2, Math.min(TW * 0.62 / box.w, TH * (floor ? 0.6 : 0.66) / box.h))) * (THUMB_ZOOM[base] || 1);
        const cx = (box.x0 + box.x1) / 2;
        fit = [s, TW / 2 - cx * s, floor ? box.y1 * (1 - s) : TH * 0.47 - (box.y0 + box.y1) / 2 * s];
      }
    }
    thumbFits.set(base, fit);
    return fit;
  }
  // Where a layer has something drawn on it, in the units of the tiny world, and how much of the picture it covers.
  function layerBox(c, TS) {
    const w = c.width, h = c.height, d = c.getContext("2d").getImageData(0, 0, w, h).data, step = TS > 1 ? 2 : 1;
    let x0 = w, y0 = h, x1 = -1, y1 = -1, n = 0, all = 0;
    for (let y = 0; y < h; y += step) for (let x = 0; x < w; x += step) {
      all++;
      if (d[(y * w + x) * 4 + 3] < 24) continue;
      n++;
      if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
    }
    if (x1 < 0) return null;
    return { x0: x0 / TS, y0: y0 / TS, x1: (x1 + step) / TS, y1: (y1 + step) / TS, w: (x1 + step - x0) / TS, h: (y1 + step - y0) / TS, cover: n / all };
  }

  // A thing that has not been found yet and whose picture fills the frame (a storm, the northern lights, a legend)
  // becomes a pencil sketch on paper: you can make out what it is, but not quite. Animals get a dark outline instead.
  function pencilSketch(c) {
    const g = c.getContext("2d"), w = c.width, h = c.height, img = g.getImageData(0, 0, w, h), d = img.data;
    const lum = new Float32Array(w * h);
    let lo = 255, hi = 0;
    for (let i = 0; i < w * h; i++) { const v = d[i * 4] * 0.3 + d[i * 4 + 1] * 0.59 + d[i * 4 + 2] * 0.11; lum[i] = v; if (v < lo) lo = v; if (v > hi) hi = v; }
    // stretched to the full range first, so a dark night scene still gives clear lines
    const stretch = 255 / Math.max(40, hi - lo);
    let mean = 0;
    for (let i = 0; i < w * h; i++) { lum[i] = (lum[i] - lo) * stretch; mean += lum[i] / (w * h); }
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x;
      let edge = 0;
      if (x > 0 && y > 0 && x < w - 1 && y < h - 1) {
        const gx = lum[i - w + 1] + 2 * lum[i + 1] + lum[i + w + 1] - lum[i - w - 1] - 2 * lum[i - 1] - lum[i + w - 1];
        const gy = lum[i + w - 1] + 2 * lum[i + w] + lum[i + w + 1] - lum[i - w - 1] - 2 * lum[i - w] - lum[i - w + 1];
        edge = Math.min(1, Math.max(0, (Math.hypot(gx, gy) - 50) / 160));
      }
      // graphite on paper: the lines, and shading on whatever is brighter than the rest (what glows or stands out)
      const tone = Math.max(0, Math.min(1, (lum[i] - mean) / Math.max(30, 255 - mean)));
      const k = Math.min(1, Math.max(edge * 0.85, 0.65 * Math.sqrt(tone)));
      d[i * 4] = 239 - 177 * k; d[i * 4 + 1] = 231 - 173 * k; d[i * 4 + 2] = 210 - 162 * k; d[i * 4 + 3] = 255;
    }
    g.putImageData(img, 0, 0);
  }

  // Draws one picture into a layer of the tiny world; fit = [scale, dx, dy] places it in the frame.
  // Backgrounds that belong to a picture but not to the animal (the moray's rock): drawn behind it, never shiny or dark.
  const THUMB_BACKS = {
    moray: () => {
      drawRocks({ x: 58, stones: [[0, 40, 30]] });
      ctx.fillStyle = "#0a0806"; ctx.beginPath(); ctx.ellipse(56, 72, 12, 7, 0, 0, TAU); ctx.fill();
    },
  };
  function thumbLayer(key, base, shiny, TS, fit, only) {
    const fn = only || THUMBS[base];
    const layer = document.createElement("canvas");
    layer.width = TW * TS; layer.height = TH * TS;
    if (fn) {
      // swap the real world for the tiny one, and put everything back afterwards
      // everything a drawing may read or change, so the real ocean is exactly as it was afterwards
      const saved = { ctx, W, H, u, dpr, scene, water, t, rng, bubbles, smoke, dust, ink, coins, abyssGlows, food, rings, ripples, jets, eggs, coralSpawn, streaks, day, night, glowF, current, frameK, active: pointer.active, diverMode, feeding };
      try {
        ctx = layer.getContext("2d");
        ctx.setTransform(TS * fit[0], 0, 0, TS * fit[0], fit[1] * TS, fit[2] * TS);
        W = TW; H = TH; u = 1; dpr = TS; t = 1.3; rng = mulberry32(4242); day = 1; night = 0; glowF = 0; current = 0; frameK = 1;
        pointer.active = false; diverMode = false; feeding = false;
        bubbles = []; smoke = []; dust = []; ink = []; coins = []; abyssGlows = []; food = []; rings = []; ripples = []; jets = []; eggs = []; coralSpawn = []; streaks = [];
        water = THUMB_WATER; scene = thumbScene();
        const THUMB_BASE = { fish: hexHue("#f2b134"), crab: hexHue("#d9543b"), starfish: hexHue("#e8743b"), seahorse: hexHue("#f2b134"), slugs: hexHue("#7b4fd6"), jelly: rgbHue(255, 196, 224) };
        if (shiny && beginShiny(base)) { try { fn(); } finally { endShiny(base, THUMB_BASE[base] !== undefined ? { shinyBase: THUMB_BASE[base] } : null); } } else fn();
      } catch (e) {
        // a picture that cannot be drawn just stays empty
        thumbErrors.push(`${key}: ${e.message}`);
      } finally {
        ({ ctx, W, H, u, dpr, scene, water, t, rng, bubbles, smoke, dust, ink, coins, abyssGlows, food, rings, ripples, jets, eggs, coralSpawn, streaks, day, night, glowF, current, frameK, diverMode, feeding } = saved);
        pointer.active = saved.active;
      }
    }
    return layer;
  }

  function renderThumb(key, seenIt, TS = 2) {
    const base = key.startsWith("shiny:") ? key.slice(6) : key, shiny = base !== key && seenIt;
    const layer = thumbLayer(key, base, shiny, TS, THUMBS[base] ? thumbFit(base) : [1, 0, 0]);
    const unseen = !seenIt && !FULL_THUMBS.has(base);
    const box = unseen ? layerBox(layer, TS) : null, sketch = !!box && box.cover > 0.45;
    if (unseen && !sketch) {
      // not found yet: only a dark outline shows
      const lc = layer.getContext("2d");
      lc.setTransform(1, 0, 0, 1, 0, 0);
      lc.globalCompositeOperation = "source-atop";
      lc.fillStyle = "rgba(4,18,30,0.94)";
      lc.fillRect(0, 0, layer.width, layer.height);
    }
    const out = document.createElement("canvas");
    out.width = layer.width; out.height = layer.height;
    const o = out.getContext("2d");
    o.scale(TS, TS);
    const g = o.createLinearGradient(0, 0, 0, TH);
    g.addColorStop(0, "#1f6a82"); g.addColorStop(1, "#0b2c46");
    o.fillStyle = g; o.fillRect(0, 0, TW, TH);
    if (skyThumb(base)) {
      // a bird floats on the water under a strip of sky (the drawing puts its waterline at 40)
      const sky = o.createLinearGradient(0, 0, 0, 40);
      sky.addColorStop(0, "#d6eef5"); sky.addColorStop(1, "#9fd2e4");
      o.fillStyle = sky; o.fillRect(0, 0, TW, 40);
    }
    const floor = FLOOR_THUMBS.has(base);
    const sandLine = (x, off) => TH * 0.84 + Math.sin(x * 0.006) * 8 + Math.sin(x * 0.017) * 3 + off;
    const sandFill = off => {
      o.fillStyle = WATERS[0].sand[0];
      o.beginPath(); o.moveTo(0, TH);
      for (let x = 0; x <= TW; x += 4) o.lineTo(x, sandLine(x, off + (off ? Math.sin(x * 0.03) * 2 : 0)));
      o.lineTo(TW, TH); o.fill();
    };
    if (floor) sandFill(0);
    if (THUMB_BACKS[base]) o.drawImage(thumbLayer(key, base, false, TS, THUMBS[base] ? thumbFit(base) : [1, 0, 0], THUMB_BACKS[base]), 0, 0, TW, TH);
    if (shiny) {
      // every shiny shares one sign besides its colours: a soft golden rim of light around its body
      // (only the shadow of the layer is drawn, the layer itself lies a picture's width outside)
      o.save();
      o.setTransform(1, 0, 0, 1, 0, 0);
      o.shadowColor = "rgba(255,224,130,0.95)"; o.shadowBlur = 4 * TS; o.shadowOffsetX = layer.width;
      o.drawImage(layer, -layer.width, 0); o.drawImage(layer, -layer.width, 0);
      o.restore();
    }
    o.drawImage(layer, 0, 0, TW, TH);
    if (floor) sandFill(7);
    if (sketch) pencilSketch(out);
    if (shiny) {
      o.setTransform(TS, 0, 0, TS, 0, 0);
      const keep = ctx;
      ctx = o;
      star(30, 22, 4, "rgba(255,252,235,0.95)"); star(88, 30, 3, "rgba(255,252,235,0.9)"); star(70, 62, 2.5, "rgba(255,252,235,0.85)");
      ctx = keep;
    }
    try { return out.toDataURL("image/png"); } catch (e) { return ""; }
  }

  function makeGhost(bare) {
    const L = Math.min(W * 0.55, 420 * u);
    const c = document.createElement("canvas");
    // as sharp as the screen
    c.cw = L * 1.5; c.ch = L;
    c.width = Math.ceil(c.cw * dpr); c.height = Math.ceil(c.ch * dpr);
    const saved = ctx;
    ctx = c.getContext("2d");
    ctx.scale(c.width / c.cw, c.height / c.ch);
    drawWreck({ x: c.cw / 2, y0: c.ch * 0.72, w: L, tilt: 0.04, dir: 1, mastBroken: false, moray: null, look: "rif", bare });
    ctx.globalCompositeOperation = "source-atop";
    ctx.fillStyle = "rgba(150,255,215,0.85)";
    ctx.fillRect(0, 0, c.cw, c.ch);
    ctx = saved;
    return c;
  }

  function drawGhost(k) {
    const gs = scene.ghost;
    if (!gs.img) gs.img = makeGhost(true);
    const w = gs.img.cw;
    gs.x += gs.dir * 0.15 * u * k;
    if (gs.dir > 0 && gs.x - w / 2 > W) gs.x = -w / 2;
    if (gs.dir < 0 && gs.x + w / 2 < 0) gs.x = W + w / 2;
    ctx.save();
    ctx.globalAlpha = 0.1 + 0.04 * Math.sin(t * 1.3) + 0.14 * night;
    // when the tide goes out in the Wadden Sea it sinks along with the water, and never sticks out into the sky
    const drop = tideDrop();
    if (drop > 1) { ctx.beginPath(); ctx.moveTo(0, H); for (let x = 0; x <= W + 10; x += 10) ctx.lineTo(x, waveY(x)); ctx.lineTo(W + 10, H); ctx.closePath(); ctx.clip(); }
    ctx.translate(gs.x, gs.y + drop + Math.sin(t * 0.4) * 10 * u);
    ctx.scale(faceOf(gs), 1);
    ctx.rotate(Math.sin(t * 0.3) * 0.03);
    ctx.drawImage(gs.img, -w / 2, -gs.img.ch * 0.72, w, gs.img.ch);
    ghostSails(w / 1.5);
    ctx.restore();
  }
  // The torn sail and the flag flap slowly, as if there were a wind down here, and at the stern a lantern still burns.
  function ghostSails(L) {
    const mx = -0.02 * L, top = -0.62 * L, yard = top + 0.08 * L;
    ctx.save(); ctx.rotate(0.04);
    ctx.fillStyle = "rgb(158,247,212)"; ctx.strokeStyle = "rgb(140,232,196)"; ctx.lineCap = "round";
    ctx.lineWidth = L * 0.008; ctx.beginPath(); ctx.moveTo(mx - 0.11 * L, yard + 0.01 * L); ctx.lineTo(mx + 0.12 * L, yard - 0.012 * L); ctx.stroke();
    // the cloth hangs from the yard: the lower, the further it blows, and a wave runs down it
    const blow = (f, d) => d * d * L * (0.035 + 0.018 * Math.sin(t * 0.7)) + d * L * 0.016 * Math.sin(t * 1.9 - d * 3.2 + f * 2.4);
    const at = (f, d) => [mx + (0.11 - f * 0.21) * L + blow(f, d), yard + (-0.01 + f * 0.02) * L + d * 0.2 * L - Math.abs(blow(f, d)) * 0.25];
    ctx.beginPath(); ctx.moveTo(...at(1, 0)); ctx.lineTo(...at(0, 0));
    for (const d of [0.35, 0.7]) ctx.lineTo(...at(0, d));
    for (let i = 0; i <= 9; i++) ctx.lineTo(...at(i / 9, 1 - (i % 2 ? 0.25 : 0) - (i === 3 || i === 6 ? 0.35 : 0)));
    for (const d of [0.7, 0.35]) ctx.lineTo(...at(1, d * 0.75));
    ctx.closePath(); ctx.fill();
    const fly = i => Math.sin(t * 2.2 - i * 0.9) * 0.0022 * i * L;
    ctx.beginPath(); ctx.moveTo(mx, top);
    for (let i = 1; i <= 6; i++) ctx.lineTo(mx + i * 0.015 * L, top + fly(i));
    for (let i = 6; i >= 0; i--) ctx.lineTo(mx + i * 0.015 * L - (i === 4 ? 0.01 * L : 0), top + 0.055 * L + fly(i) - (i === 4 ? 0.015 * L : 0));
    ctx.fill();
    const lx = -0.47 * L, ly = -0.27 * L, f = 0.82 + 0.1 * Math.sin(t * 5.3) + 0.08 * Math.sin(t * 8.7);
    ctx.globalAlpha = 0.75;
    ctx.save(); ctx.translate(lx, ly); ctx.rotate(Math.sin(t * 1.1) * 0.14);
    ctx.strokeStyle = "rgba(190,255,225,0.5)"; ctx.lineWidth = L * 0.004; ctx.beginPath(); ctx.moveTo(0, -0.03 * L); ctx.lineTo(0, -0.015 * L); ctx.stroke();
    ctx.fillStyle = `rgba(255,226,140,${f.toFixed(3)})`; ctx.beginPath(); ctx.roundRect(-0.009 * L, -0.015 * L, 0.018 * L, 0.028 * L, 0.004 * L); ctx.fill();
    glow(0, 0, 0.12 * L, "255,206,110", 0.75 * f);
    ctx.restore(); ctx.restore();
  }


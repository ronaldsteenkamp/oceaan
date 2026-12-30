  // ---- the same animal, a different build in every water ------------------------------------------------------
  // Schools, crabs, starfish and jellyfish keep one place in the logbook, but look like the ones that live there.
  // Only the drawing differs: which animals there are, and their colours, still come from the seed.

  // warm, cold or deep: which build the crabs, starfish and jellyfish have
  const CLIMATE = { diepzee: "deep", noordzee: "cold", kelpwoud: "cold", ijszee: "cold", wadden: "cold" };
  const climateHere = o => o.climate || CLIMATE[water.name] || "warm";

  // The silhouettes of the schools, in units where half the body length is 100, nose at +100.
  // body, belly (the paler part), tail (drawn from its own root at x = root), fins, eye [x, y, r], gill x, mark (drawn on the flank).
  const FISH_FORMS = {
    // a chromis: a tall oval with a swallow tail
    rif: {
      body: "M 96 4 C 88 -30 50 -54 4 -52 C -36 -50 -62 -28 -78 -9 L -78 9 C -62 30 -36 48 4 48 C 50 48 86 32 96 4 Z", belly: "M 92 14 C 66 26 30 24 -10 20 C -40 18 -62 12 -78 6 L -78 9 C -62 30 -36 48 4 48 C 50 48 82 36 92 14 Z",
      tail: "M 6 0 C -10 -14 -40 -40 -74 -46 C -54 -28 -40 -10 -36 0 C -40 10 -54 28 -74 46 C -40 40 -10 14 6 0 Z", root: -74,
      fins: "M 34 -46 C 10 -72 -40 -70 -62 -58 C -52 -48 -52 -36 -48 -30 Z M 4 46 C -14 70 -44 66 -60 54 C -52 44 -50 36 -46 30 Z", eye: [58, -10, 12], gill: 40,
    },
    // a bristlemouth: long and thin, with a big eye, a big mouth and a row of little lights
    diepzee: {
      body: "M 98 0 C 92 -20 66 -25 36 -24 C -10 -22 -54 -13 -88 -5 L -88 5 C -54 11 -10 18 36 20 C 66 20 88 16 98 0 Z", belly: "M 96 6 C 60 8 -20 8 -88 2 L -88 5 C -54 11 -10 18 36 20 C 66 20 86 18 96 6 Z",
      tail: "M 4 0 C -12 -10 -26 -22 -40 -30 C -32 -10 -32 10 -40 30 C -26 22 -12 10 4 0 Z", root: -86,
      fins: "M 4 -21 C -4 -40 -18 -42 -30 -38 L -26 -17 Z M -6 17 C -18 34 -44 28 -66 14 L -62 8 Z M -58 -12 L -72 -20 L -68 -9 Z", eye: [66, -7, 14], gill: 42, mark: "lights",
    },
    // a herring: slim and silver under a dark back, one small fin halfway, a deeply forked tail
    noordzee: {
      body: "M 100 -4 C 88 -22 50 -31 8 -30 C -34 -28 -66 -14 -90 -6 L -90 6 C -64 14 -34 28 8 31 C 52 32 90 18 100 -4 Z", belly: "M 98 0 C 60 -4 -30 -6 -90 -1 L -90 6 C -64 14 -34 28 8 31 C 52 32 88 20 98 0 Z",
      tail: "M 4 0 C -14 -14 -36 -34 -62 -44 C -46 -22 -34 -6 -32 0 C -34 6 -46 22 -62 44 C -36 34 -14 14 4 0 Z", root: -88,
      fins: "M 12 -28 C 2 -50 -12 -50 -22 -46 L -20 -25 Z M -44 20 C -54 34 -66 28 -76 18 L -68 11 Z M 0 28 L -14 42 L -16 28 Z", eye: [68, -8, 10], gill: 46, back: true,
    },
    // a rockfish: a big head, a tall spiny fin and a square tail
    kelpwoud: {
      body: "M 100 10 C 94 -18 62 -44 20 -44 C -26 -42 -58 -24 -78 -13 L -78 13 C -58 22 -28 38 14 42 C 58 44 92 34 100 10 Z", belly: "M 98 16 C 70 28 30 24 -10 20 C -40 18 -62 12 -78 8 L -78 13 C -58 22 -28 38 14 42 C 58 44 88 36 98 16 Z",
      tail: "M 6 -12 C -12 -16 -30 -26 -46 -28 C -40 -10 -40 10 -46 28 C -30 26 -12 16 6 12 Z", root: -76,
      fins: "M 48 -36 L 42 -62 L 32 -48 L 24 -70 L 14 -52 L 4 -70 L -6 -50 L -16 -60 L -24 -44 C -34 -58 -52 -52 -60 -40 L -52 -24 Z M -16 34 C -26 56 -48 48 -56 34 L -48 22 Z", eye: [60, -14, 12], gill: 36, mark: "bars",
    },
    // a capelin: a slender bar of a fish with a small fin far back and a long fin below
    ijszee: {
      body: "M 100 2 C 90 -14 54 -22 12 -22 C -30 -21 -62 -12 -90 -6 L -90 6 C -62 13 -30 21 12 23 C 54 24 90 18 100 2 Z", belly: "M 98 6 C 60 4 -30 2 -90 1 L -90 6 C -62 13 -30 21 12 23 C 54 24 86 20 98 6 Z",
      tail: "M 4 0 C -10 -10 -28 -24 -46 -32 C -38 -14 -30 -4 -30 0 C -30 4 -38 14 -46 32 C -28 24 -10 10 4 0 Z", root: -88,
      fins: "M -4 -21 C -12 -42 -26 -42 -36 -36 L -34 -18 Z M -58 -13 L -76 -24 L -72 -10 Z M -14 21 C -22 40 -60 34 -78 18 L -72 10 Z M 34 20 L 14 36 L 14 22 Z", eye: [70, -5, 10], gill: 48, back: true,
    },
    // a snapper: a steep forehead, a long low fin on its back and stripes along its flanks
    mangrove: {
      body: "M 100 14 C 86 -8 66 -46 22 -46 C -22 -44 -56 -24 -80 -10 L -80 10 C -56 18 -24 32 18 34 C 60 36 90 30 100 14 Z", belly: "M 98 18 C 66 22 20 20 -80 5 L -80 10 C -56 18 -24 32 18 34 C 60 36 88 32 98 18 Z",
      tail: "M 6 -8 C -12 -16 -34 -34 -52 -38 C -42 -14 -40 0 -40 0 C -40 0 -42 14 -52 38 C -34 34 -12 16 6 8 Z", root: -78,
      fins: "M 34 -44 C 18 -68 -20 -62 -34 -52 C -48 -50 -58 -42 -62 -34 L -58 -20 Z M -18 28 C -30 50 -48 42 -56 30 L -50 17 Z", eye: [60, -12, 11], gill: 40, mark: "lines",
    },
    // a cardinalfish: short, with very big eyes and two separate fins on its back
    grot: {
      body: "M 94 4 C 88 -26 56 -42 16 -40 C -22 -36 -50 -18 -80 -9 L -80 9 C -50 17 -22 34 16 38 C 56 40 86 28 94 4 Z", belly: "M 92 12 C 60 20 10 16 -80 5 L -80 9 C -50 17 -22 34 16 38 C 56 40 82 32 92 12 Z",
      tail: "M 6 0 C -12 -14 -30 -30 -50 -36 C -40 -16 -34 -4 -34 0 C -34 4 -40 16 -50 36 C -30 30 -12 14 6 0 Z", root: -78,
      fins: "M 32 -37 L 16 -72 C 6 -62 0 -50 2 -36 Z M -10 -34 L -34 -66 C -42 -52 -44 -38 -38 -24 Z M -8 34 L -36 60 C -44 46 -44 32 -38 22 Z", eye: [54, -9, 19], gill: 28,
    },
    // a moony: a tall silver disc with pointed fins above and below
    lagune: {
      body: "M 92 2 C 74 -34 40 -66 -2 -66 C -40 -62 -58 -28 -76 -8 L -76 8 C -58 28 -40 60 -2 64 C 40 64 76 34 92 2 Z", belly: "M 88 10 C 60 24 10 24 -76 5 L -76 8 C -58 28 -40 60 -2 64 C 40 64 72 40 88 10 Z",
      tail: "M 6 -5 C -12 -12 -26 -26 -46 -30 C -38 -8 -38 8 -46 30 C -26 26 -12 12 6 5 Z", root: -74,
      fins: "M 16 -62 C -4 -84 -34 -96 -58 -92 C -44 -74 -46 -48 -56 -28 Z M 16 60 C -4 82 -34 92 -58 88 C -44 72 -46 46 -56 26 Z", eye: [58, -8, 11], gill: 38, mark: "mask",
    },
    // a scad: a torpedo with a thin tail stalk, sickle fins and a crescent tail
    sargasso: {
      body: "M 100 0 C 86 -22 48 -34 8 -32 C -34 -28 -66 -10 -92 -4 L -92 4 C -66 10 -34 26 8 30 C 48 32 86 22 100 0 Z", belly: "M 98 4 C 60 2 -30 2 -92 0 L -92 4 C -66 10 -34 26 8 30 C 48 32 84 24 98 4 Z",
      tail: "M 4 0 C -8 -12 -28 -40 -54 -54 C -40 -30 -26 -10 -24 0 C -26 10 -40 30 -54 54 C -28 40 -8 12 4 0 Z", root: -92,
      fins: "M 28 -31 C 16 -58 0 -62 -10 -60 C -6 -46 -14 -36 -26 -32 L -70 -14 L -74 -5 L -20 -20 Z M 4 29 C -4 50 -14 54 -24 52 C -20 42 -24 32 -30 26 L -72 10 L -74 3 L -20 12 Z", eye: [66, -6, 10], gill: 46, back: true,
    },
    // a mullet: a blunt round head, a thick body and two small fins
    wadden: {
      body: "M 98 0 C 96 -20 72 -28 38 -29 C -10 -30 -56 -20 -84 -11 L -84 11 C -56 20 -10 30 38 30 C 74 29 96 20 98 0 Z", belly: "M 97 8 C 60 10 -20 8 -84 4 L -84 11 C -56 20 -10 30 38 30 C 74 29 94 22 97 8 Z",
      tail: "M 6 -8 C -10 -14 -30 -30 -52 -36 C -42 -14 -38 -4 -38 0 C -38 4 -42 14 -52 36 C -30 30 -10 14 6 8 Z", root: -82,
      fins: "M 18 -28 L 0 -52 L -8 -28 Z M -34 -25 L -56 -44 L -58 -19 Z M -34 24 C -44 42 -54 38 -62 28 L -58 18 Z M 14 28 L -4 42 L -4 29 Z", eye: [72, -7, 9], gill: 50, mark: "thin",
    },
  };
  // where the body ends and how thick it is there, so that the tail stays joined to it in its widest beat
  for (const F of Object.values(FISH_FORMS)) F.stalk = F.body.match(/L (-\d+) (\d+) C/).slice(1).map(Number);
  const FISH_LINES = {
    bars: "M 30 -60 L 12 -60 L 6 0 L 18 2 Z M -8 -60 L -28 -60 L -28 2 L -16 0 Z M -46 -40 L -60 -36 L -58 6 L -48 4 Z",
    lines: "M 34 -24 C 0 -28 -40 -18 -78 -6 L -78 -3 C -40 -12 0 -20 34 -18 Z M 36 -6 C 0 -8 -40 -4 -78 0 L -78 3 C -40 1 0 0 36 0 Z M 34 12 C 0 12 -40 8 -78 5 L -78 8 C -40 14 0 18 34 18 Z",
    mask: "M 70 -60 L 48 -60 C 56 -20 56 20 48 60 L 62 60 C 70 20 72 -20 70 -60 Z",
    thin: "M 44 -15 L -80 -5 L -80 -3 L 44 -11 Z M 44 -4 L -80 0 L -80 2 L 44 0 Z M 44 6 L -80 5 L -80 7 L 44 10 Z",
  };
  // one school fish in the build of its water, drawn at the current spot in units of L / 100 (main and dark already recoloured)
  function drawFishForm(F, k, big, main, dark, ph) {
    ctx.fillStyle = dark;
    // the tail beats from side to side: seen from here it gets narrower and wider, and it tips only a little
    ctx.save(); ctx.translate(F.root, 0); ctx.rotate(Math.sin(ph) * 0.13); ctx.scale(0.76 + 0.24 * Math.cos(ph + 0.6), 1); ctx.fill(P(F.tail)); ctx.restore();
    ctx.beginPath(); ctx.arc(F.stalk[0] + 2, 0, F.stalk[1], 0, TAU); ctx.fill();
    ctx.fill(P(F.fins));
    ctx.fillStyle = main; ctx.fill(P(F.body));
    ctx.save(); ctx.clip(P(F.body));
    if (F.back || F.mark) {
      ctx.fillStyle = dark;
      const a = ctx.globalAlpha;
      if (F.back) { ctx.globalAlpha = a * 0.6; ctx.beginPath(); ctx.moveTo(110, -60); ctx.lineTo(110, -12); ctx.quadraticCurveTo(0, -20, -100, -2); ctx.lineTo(-100, -60); ctx.fill(); }
      if (F.mark === "lights") { ctx.globalAlpha = a; ctx.fillStyle = sc("#8ce6ff"); ctx.beginPath(); for (let x = 46; x > -80; x -= 18) { ctx.moveTo(x + 4, 11 - (46 - x) * 0.05); ctx.arc(x, 11 - (46 - x) * 0.05, 4, 0, TAU); } ctx.fill(); }
      else if (F.mark) { ctx.globalAlpha = a * (F.mark === "mask" ? 0.75 : 0.42); ctx.fill(P(FISH_LINES[F.mark])); }
      ctx.globalAlpha = a;
    }
    ctx.fillStyle = "rgba(255,255,255,0.22)"; ctx.fill(P(F.belly));
    ctx.restore();
    const [ex, ey, er] = F.eye;
    if (big) {
      ctx.strokeStyle = "rgba(0,0,0,0.16)"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(F.gill + 4, -20); ctx.quadraticCurveTo(F.gill - 6, 0, F.gill + 4, 18); ctx.stroke();
      ctx.save(); ctx.translate(F.gill - 8, 8); ctx.rotate(Math.sin(ph * 1.3) * 0.3); ctx.translate(-30, -10);
      ctx.fillStyle = dark; ctx.globalAlpha *= 0.7; ctx.fill(P(FISH_PEC)); ctx.restore();
      ctx.fillStyle = "rgba(255,255,255,0.8)"; ctx.beginPath(); ctx.arc(ex, ey, er, 0, TAU); ctx.fill();
    }
    ctx.fillStyle = big ? "#14181c" : dark;
    ctx.beginPath(); ctx.arc(ex + 1, ey, Math.max(0.7 / k, er * 0.62), 0, TAU); ctx.fill();
  }

  // Schools swim level: they climb and sink at a slant, and turn round by showing their other side.
  // f.face goes from -1 (left) to 1 (right); f.tilt is how far the nose points down.
  function fishPose(f, sp, k) {
    if (f.face === undefined) { f.side = f.vx < 0 ? -1 : 1; f.face = f.side; f.tilt = 0; }
    if (Math.abs(f.vx) > sp.speed * u * 0.2) f.side = Math.sign(f.vx);
    f.face += Math.max(-0.16 * k, Math.min(0.16 * k, f.side - f.face));
    const want = Math.max(-0.5, Math.min(0.5, Math.atan2(f.vy, Math.abs(f.vx) + 0.25 * u)));
    f.tilt += (want - f.tilt) * Math.min(1, 0.15 * k);
  }
  const fishAngle = f => f.face < 0 ? Math.PI - (f.tilt || 0) : f.tilt || 0;
  const fishSquash = f => Math.max(0.3, Math.abs(f.face === undefined ? 1 : f.face)); // halfway a turn you see it from the front

  // ---- crabs ------------------------------------------------------------------------------------------------
  // The seed gives a crab its colour; the climate turns it into the shade that crabs have there.
  const CRAB_TINTS = {
    warm: { "#d9543b": "#e8503a", "#e07a3a": "#f08a3a", "#b84a5a": "#d0486a", "#c9603c": "#e0683c" },
    cold: { "#d9543b": "#a8553a", "#e07a3a": "#b0703c", "#b84a5a": "#8a4a44", "#c9603c": "#96603c" },
    deep: { "#d9543b": "#f0b8a8", "#e07a3a": "#f2d0b0", "#b84a5a": "#e8b0c0", "#c9603c": "#eadcd0" },
  };
  const CRAB_SHELL = {
    warm: "M -58 -42 L -74 -50 C -50 -78 50 -78 74 -50 L 58 -42 C 48 -22 26 -14 0 -14 C -26 -14 -48 -22 -58 -42 Z", // wide, with a spike on each corner
    cold: "M -64 -44 C -64 -64 -36 -76 0 -76 C 36 -76 64 -64 64 -44 C 64 -26 36 -10 0 -10 C -36 -10 -64 -26 -64 -44 Z",  // a thick pie
    deep: "M 0 -84 C 20 -84 34 -66 32 -48 C 30 -32 16 -24 0 -24 C -16 -24 -30 -32 -32 -48 C -34 -66 -20 -84 0 -84 Z",  // small and pear-shaped, high on its legs
  };
  const CLAW = {
    warm: "M -4 6 C -12 -8 -6 -26 10 -32 C 6 -22 8 -18 12 -14 C 16 -20 20 -24 26 -26 C 28 -10 18 6 4 10 Z",
    cold: "M -8 10 C -22 -6 -14 -32 10 -40 C 8 -28 10 -22 16 -18 C 20 -24 26 -28 34 -30 C 38 -8 22 12 4 16 Z",
    deep: "M -3 4 C -8 -10 -4 -26 6 -34 C 4 -22 6 -16 8 -14 C 11 -20 14 -26 18 -28 C 18 -12 12 2 3 6 Z",
  };
  function drawCrabShape(c, x, y) {
    const cl = climateHere(c), s = c.s, deep = cl === "deep", cold = cl === "cold";
    const col = sh(CRAB_TINTS[cl][c.color] || c.color), dark = sh("#5a2418"), leg = [0, 1, 2, 3];
    if (!(scene.decor && scene.decor.crabY)) floorShade(c, x, y, s * (deep ? 1.35 : 1.0));
    ctx.save(); ctx.translate(x, y); ctx.scale(s / 100, s / 100);
    ctx.strokeStyle = col; ctx.lineCap = "round"; ctx.lineJoin = "round";
    const step = (i, side) => c.pause > 0 || c.halt > 0 ? 0 : Math.max(0, Math.sin(c.leg + i * 2 + (side > 0 ? 0 : Math.PI))) * 13;
    ctx.lineWidth = deep ? 6 : cold ? 9 : 7;
    ctx.beginPath();
    for (const side of [-1, 1]) for (const i of leg) {
      const up = step(i, side), kx = deep ? 66 + i * 14 : 92 - i * 12, ky = deep ? -96 + i * 12 : -52 + i * 13, fx = deep ? 86 + i * 22 : 116 - i * 24;
      if (!deep && i === 3) continue;
      ctx.moveTo(side * (deep ? 22 : 38), -46 + i * 7); ctx.lineTo(side * kx, ky - up); ctx.lineTo(side * fx, -up * 0.3);
    }
    ctx.stroke();
    // the hind legs of a warm-water crab are paddles
    if (cl === "warm") { ctx.fillStyle = col; for (const side of [-1, 1]) { ctx.beginPath(); ctx.ellipse(side * 82, -26 - step(3, side), 15, 7, side * 0.5, 0, TAU); ctx.fill(); } }
    // arms and claws; a crab in the march that stops waves with the claw in front (hail)
    const hail = c.hail || 0;
    for (const side of [-1, 1]) {
      const wave = Math.sin(t * 2 + side) * 5, ax = deep ? 46 : 60, ay = (deep ? -92 : cold ? -72 : -78) + wave - (side === c.dir ? hail * (30 + Math.sin(t * 9) * 16) : 0);
      ctx.lineWidth = deep ? 7 : cold ? 16 : 11;
      ctx.beginPath(); ctx.moveTo(side * (deep ? 20 : 34), -54); ctx.lineTo(side * (ax + 4), ay + 12); ctx.stroke();
      ctx.save(); ctx.translate(side * ax, ay); ctx.scale(side, 1); ctx.fillStyle = col; ctx.fill(P(CLAW[cl]));
      if (cold) { ctx.save(); ctx.clip(P(CLAW.cold)); fillWith(P("M -20 -39.5 L 44 -10.6 L 44 -60 L -20 -60 Z"), sh("#2a1c18")); ctx.restore(); } // black tips, as if dipped in ink
      ctx.restore();
    }
    // the eyes on their stalks, behind the edge of the shell
    const top = deep ? -84 : -72, ex = deep ? 10 : 16;
    ctx.lineWidth = 6; ctx.beginPath(); for (const side of [-1, 1]) { ctx.moveTo(side * ex, top + 8); ctx.lineTo(side * (ex + 3), top - 12); } ctx.stroke();
    ctx.fillStyle = col; ctx.fill(P(CRAB_SHELL[cl]));
    ctx.save(); ctx.clip(P(CRAB_SHELL[cl]));
    ctx.fillStyle = "rgba(70,24,12,0.25)"; ctx.fillRect(-80, deep ? -40 : -30, 160, 40);
    ctx.fillStyle = "rgba(255,255,255,0.2)"; ctx.beginPath(); ctx.ellipse(-10, deep ? -72 : -64, deep ? 16 : 34, 7, 0, 0, TAU); ctx.fill();
    if (cl === "warm") { ctx.fillStyle = "rgba(255,240,210,0.6)"; ctx.beginPath(); for (const [px, py, r] of [[-34, -48, 5], [-14, -40, 4], [12, -44, 5], [34, -50, 4], [0, -58, 3.5], [24, -34, 3]]) { ctx.moveTo(px + r, py); ctx.arc(px, py, r, 0, TAU); } ctx.fill(); }
    if (cold) { ctx.fillStyle = dark; ctx.globalAlpha *= 0.3; ctx.beginPath(); for (let i = -5; i <= 5; i++) { const q = i * 11.5, yy = -76 + (q / 64) ** 2 * 28; ctx.moveTo(q + 5, yy); ctx.arc(q, yy, 5, 0, TAU); } ctx.fill(); }
    ctx.restore();
    if (deep) { ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.beginPath(); for (const [px, py] of [[-22, -76], [0, -86], [22, -76], [30, -58], [-30, -58]]) { ctx.moveTo(px * 0.9, py * 0.97); ctx.lineTo(px * 1.25, py - 9); } ctx.stroke(); }
    eye(-ex - 3, top - 15, 6, "#111"); eye(ex + 3, top - 15, 6, "#111");
    ctx.restore();
  }

  // ---- starfish ---------------------------------------------------------------------------------------------
  const STAR_TINTS = {
    cold: { "#e8743b": "#d08048", "#c94f7c": "#a8586a", "#8e5bd0": "#7a5a88", "#f0b13c": "#d0a050", "#d9473d": "#b8584a" },
    deep: { "#e8743b": "#f08a5a", "#c94f7c": "#e87aa0", "#8e5bd0": "#b08ae0", "#f0b13c": "#f2c878", "#d9473d": "#e86a60" },
  };
  const starTint = (f, cl) => STAR_TINTS[cl] && STAR_TINTS[cl][f.color] || f.color;
  function drawStarShape(f, s) {
    const cl = climateHere(f), col = sh(starTint(f, cl));
    ctx.scale(s / 100, s / 100); ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineJoin = ctx.lineCap = "round";
    if (cl === "deep") {
      // a brisingid: a tiny disc with many long arms, fringed with fine spines to catch what drifts by
      const arm = i => { const a = i * TAU / 11, b = a + Math.sin(t * 0.5 + i * 1.7) * 0.1; return [Math.cos(a) * 66, Math.sin(a) * 66, Math.cos(b + 0.16) * 132, Math.sin(b + 0.16) * 132]; };
      ctx.lineWidth = 13; ctx.beginPath(); for (let i = 0; i < 11; i++) { const [a, b, c, d] = arm(i); ctx.moveTo(0, 0); ctx.quadraticCurveTo(a, b, c, d); } ctx.stroke();
      ctx.lineWidth = 3; ctx.beginPath();
      for (let i = 0; i < 11; i++) { const [a, b, c, d] = arm(i); for (const [q, l] of [[0.55, 11], [0.7, 14], [0.85, 15]]) { const x = 2 * q * (1 - q) * a + q * q * c, y = 2 * q * (1 - q) * b + q * q * d, n = Math.hypot(x, y); ctx.moveTo(x - y / n * l, y + x / n * l); ctx.lineTo(x + y / n * l, y - x / n * l); } }
      ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, 22, 0, TAU); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.beginPath(); ctx.arc(-4, -5, 9, 0, TAU); ctx.fill();
      return;
    }
    const cold = cl === "cold";
    if (cold) {
      // the common starfish: plump arms that bend a little, with a pale line of spines along each
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const a = -Math.PI / 2 + i * TAU / 5, bend = Math.sin(f.rot * 3 + i * 2.1) * 0.2, X = (r, q) => Math.cos(a + q) * r, Y = (r, q) => Math.sin(a + q) * r;
        if (!i) ctx.moveTo(X(44, -0.63), Y(44, -0.63));
        ctx.bezierCurveTo(X(66, -0.42), Y(66, -0.42), X(100, bend - 0.2), Y(100, bend - 0.2), X(110, bend - 0.03), Y(110, bend - 0.03));
        ctx.bezierCurveTo(X(114, bend + 0.1), Y(114, bend + 0.1), X(70, 0.42), Y(70, 0.42), X(44, 0.63), Y(44, 0.63));
      }
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = "rgba(255,244,224,0.55)"; ctx.beginPath();
      for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * TAU / 5, bend = Math.sin(f.rot * 3 + i * 2.1) * 0.17; for (let r = 16; r < 100; r += 14) { const q = a + bend * r / 100, w = 5 - r * 0.02; ctx.moveTo(Math.cos(q) * r + w, Math.sin(q) * r); ctx.arc(Math.cos(q) * r, Math.sin(q) * r, w, 0, TAU); } }
      ctx.fill();
      return;
    }
    // warm: a knobbly sea star with straight, pointed arms, dark tips and big studs
    ctx.lineWidth = 16; ctx.beginPath();
    for (let i = 0; i < 10; i++) { const r = i % 2 ? 38 : 104, a = -Math.PI / 2 + i * Math.PI / 5; ctx[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r); }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "rgba(70,20,30,0.45)"; ctx.beginPath();
    for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * TAU / 5; for (const [r, w] of [[34, 9], [62, 7.5], [88, 6], [106, 7]]) { ctx.moveTo(Math.cos(a) * r + w, Math.sin(a) * r); ctx.arc(Math.cos(a) * r, Math.sin(a) * r, w, 0, TAU); } }
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.4)"; ctx.beginPath();
    for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * TAU / 5; for (const [r, w] of [[34, 9], [62, 7.5], [88, 6]]) { const x = Math.cos(a) * r - w * 0.3, y = Math.sin(a) * r - w * 0.35; ctx.moveTo(x + w * 0.33, y); ctx.arc(x, y, w * 0.33, 0, TAU); } }
    ctx.fill();
  }

  // ---- jellyfish --------------------------------------------------------------------------------------------
  // The bells at unit size: x from -1 to 1, the rim at y = 0.
  const JELLY_FORMS = {
    warm: "M -0.92 0.06 C -1.12 -0.7 -0.6 -1.22 0 -1.22 C 0.6 -1.22 1.12 -0.7 0.92 0.06 C 0.7 0.2 0.5 0.02 0.3 0.12 C 0.1 0.2 -0.1 0.2 -0.3 0.12 C -0.5 0.02 -0.7 0.2 -0.92 0.06 Z", // a ball
    cold: "M -1.22 0 C -1.16 -0.62 -0.6 -0.92 0 -0.92 C 0.6 -0.92 1.16 -0.62 1.22 0 C 0.8 0.12 -0.8 0.12 -1.22 0 Z",                                                                    // a saucer
    deep: "M -0.86 0.1 C -0.94 -0.5 -0.62 -0.86 -0.4 -1.2 C -0.26 -1.5 -0.12 -1.72 0 -1.72 C 0.12 -1.72 0.26 -1.5 0.4 -1.2 C 0.62 -0.86 0.94 -0.5 0.86 0.1 L 0.6 -0.04 L 0.36 0.12 L 0.12 -0.02 L -0.12 -0.02 L -0.36 0.12 L -0.6 -0.04 Z", // a helmet
  };
  // everything that hangs below the bell; r is the radius, bw the half width right now, len the length of the tentacles
  function drawJellyArms(cl, jc, j, bw, len) {
    const r = j.r;
    ctx.lineCap = "round";
    if (cl === "warm") {
      // eight thick, frilly arms, no thin tentacles
      ctx.strokeStyle = `rgba(${jc},0.42)`; ctx.lineWidth = Math.max(2, r * 0.2); ctx.beginPath();
      for (let i = 0; i < 5; i++) { const x0 = (i - 2) * bw * 0.3, l = r * (1.05 + (i % 2) * 0.3); ctx.moveTo(x0, 0); ctx.quadraticCurveTo(x0 + Math.sin(t * 1.6 + i) * r * 0.16, l * 0.5, x0 * 0.9 + Math.sin(t * 1.6 - 1 + i) * r * 0.24, l); }
      ctx.stroke();
      ctx.fillStyle = `rgba(${jc},0.6)`; ctx.beginPath();
      for (let i = 0; i < 5; i++) { const x0 = (i - 2) * bw * 0.3, l = r * (1.05 + (i % 2) * 0.3), x = x0 * 0.9 + Math.sin(t * 1.6 - 1 + i) * r * 0.24; ctx.moveTo(x + r * 0.13, l); ctx.arc(x, l, r * 0.13, 0, TAU); }
      ctx.fill();
    } else if (cl === "cold") {
      // a short fringe along the rim and four soft arms
      ctx.strokeStyle = `rgba(${jc},0.4)`; ctx.lineWidth = Math.max(0.6, 0.8 * u); ctx.beginPath();
      for (let i = 0; i <= 14; i++) { const x0 = (i / 7 - 1) * bw * 1.12; ctx.moveTo(x0, 0); ctx.quadraticCurveTo(x0, r * 0.2, x0 * 0.98 + Math.sin(t * 1.8 + i * 0.6) * r * 0.1, r * (0.42 - Math.abs(i - 7) * 0.012)); }
      ctx.stroke();
      ctx.strokeStyle = `rgba(${jc},0.45)`; ctx.lineWidth = Math.max(1.5, r * 0.14); ctx.beginPath();
      for (let i = 0; i < 4; i++) { const x0 = (i - 1.5) * bw * 0.26; ctx.moveTo(x0, 0); ctx.bezierCurveTo(x0 * 1.3, r * 0.4, x0 * 1.1 + Math.sin(t * 1.3 + i) * r * 0.2, r * 0.8, x0 * 1.5 + Math.sin(t * 1.3 - 0.8 + i) * r * 0.24, r * 1.15); }
      ctx.stroke();
    } else {
      // a few long, stiff tentacles that spread like the ribs of an umbrella
      ctx.strokeStyle = `rgba(${jc},0.5)`; ctx.lineWidth = Math.max(1.1, r * 0.07); ctx.beginPath();
      for (let i = 0; i < 6; i++) { const q = i / 5 * 2 - 1, x0 = q * bw * 0.75; ctx.moveTo(x0, 0); ctx.bezierCurveTo(x0 + q * r * 0.5, len * 0.25, x0 + q * r * 0.7 + Math.sin(t * 1.3 + i) * r * 0.12, len * 0.6, x0 + q * r * 0.4 + Math.sin(t * 1.3 - 1 + i) * r * 0.3, len * (0.85 + (i % 3) * 0.1)); }
      ctx.stroke();
    }
  }
  // the pattern on the bell, at unit size
  function drawJellyMarks(cl, jc) {
    if (cl === "warm") {
      ctx.fillStyle = "rgba(255,255,255,0.5)"; ctx.beginPath();
      for (const [x, y, r] of [[-0.55, -0.45, 0.09], [-0.2, -0.75, 0.1], [0.22, -0.95, 0.07], [0.5, -0.6, 0.1], [0.05, -0.38, 0.09], [-0.5, -0.88, 0.06], [0.72, -0.22, 0.07], [-0.76, -0.12, 0.06], [0.38, -0.2, 0.07], [-0.26, -0.12, 0.07]]) { ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, TAU); }
      ctx.fill();
    } else if (cl === "cold") {
      // the four rings of the moon jelly
      ctx.strokeStyle = `rgba(${jc},0.7)`; ctx.lineWidth = 0.07; ctx.beginPath();
      for (const [x, y, w] of [[-0.66, -0.36, 0.11], [-0.23, -0.52, 0.13], [0.23, -0.52, 0.13], [0.66, -0.36, 0.11]]) { ctx.moveTo(x + w, y); ctx.ellipse(x, y, w, 0.13, 0, 0, TAU); }
      ctx.stroke();
    } else {
      // a bright stomach shining through, and a groove round the bell
      ctx.fillStyle = `rgba(${jc},0.6)`; ctx.beginPath(); ctx.moveTo(0, -1.45); ctx.bezierCurveTo(0.3, -1, 0.42, -0.6, 0.3, -0.3); ctx.quadraticCurveTo(0, -0.16, -0.3, -0.3); ctx.bezierCurveTo(-0.42, -0.6, -0.3, -1, 0, -1.45); ctx.fill();
      ctx.strokeStyle = `rgba(${jc},0.75)`; ctx.lineWidth = 0.06; ctx.beginPath(); ctx.moveTo(-0.8, -0.36); ctx.quadraticCurveTo(0, -0.12, 0.8, -0.36); ctx.stroke();
    }
  }

  // For the self-test: every water has a school of its own build, every climate its crab, starfish and jelly,
  // and a school that nothing frightens swims level instead of nose up or nose down.
  function checkForms(errors) {
    const bodies = new Set();
    for (const w of WATERS) {
      const F = FISH_FORMS[w.name];
      if (!F) { errors.push(`vormen: geen schoolvis voor ${w.name}`); continue; }
      if (bodies.has(F.body)) errors.push(`vormen: de schoolvis van ${w.name} is dezelfde als in een ander water`);
      bodies.add(F.body);
      if (F.mark && F.mark !== "lights" && !FISH_LINES[F.mark]) errors.push(`vormen: onbekende tekening ${F.mark}`);
    }
    for (const w of Object.keys(CLIMATE)) if (!WATERS.some(o => o.name === w)) errors.push(`vormen: onbekend water ${w}`);
    for (const cl of ["warm", "cold", "deep"]) if (!CRAB_SHELL[cl] || !CLAW[cl] || !CRAB_TINTS[cl] || !JELLY_FORMS[cl]) errors.push(`vormen: ${cl} is niet compleet`);
    const keep = { W, H, u, rng, scene, water, seed, day, night, diverMode, frameNo, food };
    try {
      diverMode = false; food = []; day = 1; night = 0;
      for (const sd of [7, 30, 12]) {
        W = 1440; H = 900; u = uFor(W, H); seed = sd; rng = mulberry32(seed); buildScene();
        scene.visitor = null; scene.seal = null; scene.fauna = [];
        let steep = 0, all = 0;
        for (let i = 0; i < 400; i++) {
          frameNo++; updateFish(1);
          if (i > 150) for (const sp of scene.species) if (!sp.predator && !sp.hunter) for (const f of sp.fish) { all++; if (Math.abs(f.vy) > Math.abs(f.vx) * 0.8) steep++; if (!isFinite(f.x + f.y + f.face + f.tilt)) throw new Error("een vis is zoek"); }
        }
        if (all && steep / all > 0.12) errors.push(`vormen: scholen in oceaan ${sd} zwemmen te steil (${Math.round(steep / all * 100)}%)`);
      }
    } catch (e) { errors.push("vormen: " + e.message); }
    finally { bubbles = []; ({ W, H, u, rng, scene, water, seed, day, night, diverMode, frameNo, food } = keep); }
  }

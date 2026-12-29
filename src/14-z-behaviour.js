  // ---- behaviour: hunters and prey, animals that look for food, and day and night --------------------------
  // near() (02-scene.js) feels the diver, and also the hunter that the animal being moved is afraid of (danger).
  // So whatever an animal does when the diver comes close, it also does for a shark.

  // Who hunts, how far the others keep away (in parts of its length), and whether seals and porpoises fear it too.
  const HUNTERS = {
    greatwhite: [1.0, true], thresher: [0.9], whitetip: [1.6], hammerhead: [1.0], orca: [1.0, true], greenland: [0.7],
    barracuda: [1.3], swordfish: [1.0], marlin: [0.9], tuna: [1.6], falsekiller: [1.0], sealion: [1.2], crocodile: [0.9], dolphins: [0.9],
  };
  // the hunters that live here: greyseal and weddell, leopardseal and leopardshark
  const HOME_HUNTERS = { greyseal: 1.2, weddell: 1.1, leopardseal: 1.3, leopardshark: 1.1 };
  // animals that a seal does not have to fear, or that fear nobody: poison, armour, or simply too big or too slow
  const FEARLESS = new Set(["seasnake", "seakrait", "manowar", "glaucus", "compass", "sargslug", "loggerhead", "garibaldi", "polarbear", "walrus", "albatross", "pelican", "gannet", "vampire", "gulper", "electricray", "krill"]);
  const BIG_PREY = new Set(["greyseal", "weddell", "leopardseal", "porpoise", "dugong", "leopardshark", "hawksbill", "guitarfish"]);
  // these hide in a way of their own (in the sand, under the ice), the others dive for cover
  const OWN_HIDING = new Set(["sandeel", "polarcod", "shrimp", "remipede"]);

  // where the hunters are, looked up once a frame: { x, y, r, big, who }
  let huntersAt = -1, hunterList = [];
  function hunters() {
    if (huntersAt === frameNo && hunterList.of === scene) return hunterList;
    huntersAt = frameNo; hunterList = []; hunterList.of = scene;
    const v = scene.visitor, H1 = v && HUNTERS[v.type];
    if (H1) {
      const r = Math.max(110 * u, v.size * H1[0]);
      if (v.pod) for (const d of v.pod) hunterList.push({ x: v.x + d.dx * v.dir, y: v.y + d.dy, r, big: false, who: v });
      else hunterList.push({ x: v.x + v.dir * v.size * 0.2, y: v.y + v.yOff, r, big: !!H1[1], who: v });
    }
    if (scene.megalodon && scene.megalodon.active) hunterList.push({ x: scene.megalodon.x, y: scene.megalodon.y, r: 260 * u, big: true, who: scene.megalodon });
    if (scene.seal && scene.seal.y !== undefined) hunterList.push({ x: scene.seal.x, y: scene.seal.y, r: scene.seal.s * 1.4, big: false, who: scene.seal });
    for (const f of scene.fauna || []) if (HOME_HUNTERS[f.key] && f.cy !== undefined && !(f.alarm > 0.3)) hunterList.push({ x: f.x, y: f.cy, r: f.s * HOME_HUNTERS[f.key], big: false, who: f });
    return hunterList;
  }
  // the closest hunter that has this spot within reach, for a small or a big animal
  function hunterNear(x, y, big, self) {
    let best = null, bf = 0;
    for (const h of hunters()) {
      if ((big && !h.big) || h.who === self) continue;
      const f = 1 - Math.hypot(x - h.x, y - h.y) / h.r;
      if (f > bf) { bf = f; best = h; }
    }
    return best;
  }
  const dangerFor = f => FEARLESS.has(f.key) || f.cy === undefined ? null : hunterNear(f.x, f.cy, BIG_PREY.has(f.key), f);

  // ---- day and night ----------------------------------------------------------------------------------------
  // Animals of the day look for a sheltered spot near the floor when it gets dark and sleep there, in plain sight.
  // Animals of the night are slow by day and lively after dark. In the deep sea there is no day, so nothing changes.
  const BY_DAY = new Set(["triggerfish", "wrasse", "surgeonfish", "mandarinfish", "moorish", "angelfish", "garibaldi", "sheephead", "needlefish", "hawksbill", "iguana", "goby", "mudskipper", "sandeel",
    "pelican", "cormorant", "puffin", "gannet", "eider", "albatross", "loggerhead"]);
  const BY_NIGHT = new Set(["electricray", "guitarfish", "leopardshark", "brittlestar", "seacucumber", "crownthorns", "coconut", "horseshoe", "shorecrab", "whelk", "eelpout", "flounder", "flatfish", "shrimp", "wolffish", "seahare", "cod", "seakrait"]);
  const LIDS = new Set(["hawksbill", "iguana", "pelican", "cormorant", "puffin", "gannet", "eider", "albatross", "loggerhead"]); // fish have no eyelids
  const nightHere = () => water.noSun ? 0 : night;
  // how fast the walkers on the floor go: calm by day, busy by night
  const nightPace = () => water.noSun ? 1 : 0.75 + 0.75 * night;
  // the sheltered spots of this ocean: beside stones, coral heads, roots and wrecks
  function shelters() {
    const S = scene;
    if (S.shelters) return S.shelters;
    const d = S.decor || {}, on = x => x > Math.max(30 * u, S.floorL + 30 * u) && x < Math.min(W - 30 * u, S.floorR - 30 * u);
    S.shelters = [...[...(d.mounds || []), ...(d.rocks || []), ...(d.heads || [])].map(b => b.x), ...S.ground.filter(g => ["rocks", "coral", "sponges", "wreck", "arch", "ruins", "seagrass"].includes(g.kind)).map(g => g.x)].filter(on);
    return S.shelters;
  }
  // how deep an animal that hides or sleeps goes: just above the floor, or in the Sargasso Sea up in the weed
  function coverY(f) {
    if (scene.decor && scene.decor.crabY) return crabY(f.x) + f.s * 0.5;
    if (f.nook === undefined) f.nook = Math.random();
    return sandY(f.x) - f.s * 0.45 - (6 + 26 * f.nook) * u;
  }

  // Runs before an animal moves. Sets f.alarm (0..1, how frightened), f.nap (0..1, how deep asleep) and f.pace.
  function feelWater(f, F, k) {
    danger = dangerFor(f);
    if (f.alarm === undefined) { f.alarm = 0; f.nap = BY_DAY.has(f.key) ? nightHere() : 0; f.dusk = Math.random(); }
    f.alarm += ((danger ? 1 : 0) - f.alarm) * Math.min(1, (danger ? 0.12 : 0.01) * k);
    if (danger) f.from = danger;
    let nap = 0;
    if (BY_DAY.has(f.key)) nap = Math.min(1, Math.max(0, (nightHere() - 0.35 - 0.3 * f.dusk) / 0.3)); // not all at the same moment
    if (f.alarm > 0.3 || near(f.x, f.cy === undefined ? -999 : f.cy, 60 * u) > 0) nap = 0;            // wakes up
    f.nap += (nap - f.nap) * Math.min(1, (nap < f.nap ? 0.05 : 0.01) * k);
    f.pace = (1 - 0.94 * f.nap) * (BY_NIGHT.has(f.key) && !water.noSun ? 0.6 + 0.8 * night : 1);
  }
  // Swimmers: where to go and how fast, when frightened or sleepy. Returns the factor on the speed.
  function fleeOrRest(f, F, k) {
    const edge = 30 * u;
    if (danger && !OWN_HIDING.has(f.key)) {
      const away = Math.sign(f.x - danger.x) || 1, room = away > 0 ? W - edge - f.x : f.x - edge;
      f.tx = Math.max(edge, Math.min(W - edge, f.x + away * Math.min(280 * u, room)));
    } else if (f.nap > 0.25) {
      if (f.bed === undefined) {
        // the nearest place where nobody else sleeps yet: beside a shelter, on either side of it
        const lo = Math.max(edge, scene.floorL + edge), hi = Math.min(W - edge, scene.floorR - edge);
        const taken = scene.fauna.filter(o => o !== f && o.bed !== undefined), list = shelters().flatMap(x => [x - 34 * u, x, x + 34 * u]);
        for (let i = 0; i < 8; i++) list.push(lo + (hi - lo) * (i + 0.5) / 8);
        const cost = x => Math.abs(x - f.x) + (x < lo || x > hi ? 9999 * u : 0) + taken.reduce((n, o) => n + Math.max(0, (f.s + o.s) * 0.6 - Math.abs(o.bed - x)) * 30, 0);
        f.bed = Math.max(lo, Math.min(hi, list.reduce((a, x) => cost(x) < cost(a) ? x : a, list[0])));
      }
      f.tx = f.bed + Math.sin(f.ph * 0.2) * 4 * u; // drifts a little in its sleep
    } else f.bed = undefined;
    // what lives just above the sand does not wander off over the abyss, where nobody can find it
    if (F.kind === "glide") f.tx = Math.max(scene.floorL + edge, Math.min(scene.floorR - edge, f.tx));
    // on its way to bed it still swims; only there it lies still
    const pace = f.nap > 0.25 && Math.abs(f.tx - f.x) > 30 * u ? Math.max(0.5, f.pace) : f.pace;
    return pace * (1 + 2.4 * f.alarm);
  }
  // how far a swimmer has gone down to its cover (0..1), and the height that goes with it
  function hideDepth(f, y, k) {
    const want = Math.max(f.nap, OWN_HIDING.has(f.key) ? 0 : f.alarm);
    f.low = (f.low || 0) + (want - (f.low || 0)) * Math.min(1, (want > (f.low || 0) && f.alarm > 0.3 ? 0.045 : 0.012) * k);
    if (f.low < 0.002) return y;
    // a seal, porpoise or turtle does not crawl into the coral: it goes where the hunter is not
    if (BIG_PREY.has(f.key) && f.nap < 0.05) {
      if (f.from && (f.goY === undefined || f.low < 0.05)) f.goY = f.from.y > H * 0.42 ? H * 0.2 : H * 0.7;
      return f.goY === undefined ? y : y + (f.goY - y) * f.low * 0.85;
    }
    return y + (coverY(f) - y) * f.low;
  }

  // ---- animals that look for food: a round of searching, eating and coming up for air ------------------------------
  // F.job: start ("air" or "go"), pace, time [s] of a meal, air [s] between two breaths, rest [s] at the surface, tilt while
  // eating, reach (how far the mouth lies in front of its middle), pick(f) -> { x, y, ... } the next spot, at(f, spot) -> y of
  // its middle there, bite(f, k) every frame of a meal.
  function forage(f, F, k) {
    const J = F.job, dt = k / 60, edge = 40 * u;
    f.ph += 0.05 * k * (f.st === "feed" ? 0.6 : 1);
    if (!f.st) {
      f.vx = f.vy = f.tilt = f.feed = 0; f.air = rnd6(...J.air) * 0.6;
      if (J.start === "air") { f.st = "air"; f.clock = rnd6(3, J.rest[1]); f.cy = waveY(f.x) + J.float * f.s; }
      else { f.st = "go"; f.cy = sandY(f.x) - f.lift; }
    }
    f.air -= dt;
    const newSpot = far => { f.spot = J.pick(f, far); f.side = Math.sign(f.spot.x - f.x) || f.dir; f.st = "go"; };
    if (near(f.x, f.cy, 110 * u) > 0 && f.st === "feed" && !(f.shy > 0)) { f.shy = 4; newSpot(true); }
    if (f.shy > 0) f.shy -= dt;
    let tx = f.x, ty = f.cy, speed = J.pace * (f.st === "feed" ? 1 : Math.max(0.7, f.pace || 1)) * (f.shy > 0 ? 1.8 : 1) * (1 + 1.4 * (f.alarm || 0)), tilt = 0;
    if (f.st === "go") {
      if (!f.spot) newSpot(false);
      tx = Math.max(edge, Math.min(W - edge, f.spot.x - f.side * J.reach * f.s)); ty = J.at(f, f.spot);
      if (Math.hypot(tx - f.x, ty - f.cy) < 7 * u) { f.st = "feed"; f.clock = rnd6(...J.time); f.dir = f.side; }
    } else if (f.st === "feed") {
      tx = Math.max(edge, Math.min(W - edge, f.spot.x - f.side * J.reach * f.s)); ty = J.at(f, f.spot); tilt = J.tilt;
      if (f.nap > 0.4) { f.feed *= Math.pow(0.95, k); f.air = Math.max(f.air, 5); } // asleep on its rock
      else { J.bite(f, k); if ((f.clock -= dt) <= 0) f.air < 0 ? (f.st = "up", f.upX = f.x + f.dir * rnd6(60, 160) * u) : newSpot(false); }
    } else if (f.st === "up") {
      tx = Math.max(edge, Math.min(W - edge, f.upX)); ty = waveY(f.x) + J.float * f.s;
      if (f.cy - ty < 5 * u) { f.st = "air"; f.clock = rnd6(...J.rest); splash(f.x + f.dir * J.reach * f.s); }
      else if (Math.random() < 0.06 * k) bubbles.push({ x: f.x + f.dir * f.s * J.reach, y: f.cy, r: (1 + Math.random() * 1.5) * u, ph: Math.random() * TAU });
    } else {
      // at the surface: paddles on calmly, and breathes
      f.vx += (f.dir * F.speed * u - f.vx) * Math.min(1, 0.03 * k); f.x += f.vx * k;
      if (f.x < edge) f.dir = 1; if (f.x > W - edge) f.dir = -1;
      f.vy = 0; f.cy += (waveY(f.x) + J.float * f.s - f.cy) * Math.min(1, 0.25 * k);
      if ((f.clock -= dt) <= 0) { f.air = rnd6(...J.air); newSpot(false); }
    }
    if (f.st !== "air") {
      const dx = tx - f.x, dy = ty - f.cy, d = Math.hypot(dx, dy) || 1, v = speed * u * Math.min(1, d / (45 * u) + 0.06);
      f.vx += (dx / d * v - f.vx) * Math.min(1, 0.045 * k); f.vy += (dy / d * v - f.vy) * Math.min(1, 0.045 * k);
      f.x += f.vx * k; f.cy += f.vy * k;
      if (f.st !== "feed" && Math.abs(f.vx) > J.pace * u * 0.15) f.dir = Math.sign(f.vx);
      if (f.st !== "feed") tilt = Math.max(-0.9, Math.min(0.9, Math.atan2(f.vy, Math.abs(f.vx) + 0.35 * u)));
    }
    f.feed += ((f.st === "feed" && !(f.nap > 0.4) ? 1 : 0) - f.feed) * Math.min(1, 0.06 * k);
    f.tilt += (tilt - f.tilt) * Math.min(1, 0.05 * k);
    f.under = water.surface ? Math.max(0, Math.min(1, (f.cy - waveY(f.x) - J.float * f.s) / (20 * u))) : 1;
  }
  // one of the closest few, but not the same one again; far: rather one further away
  function pickSpot(f, list, far) {
    const rest = list.filter(o => !f.spot || o.x !== f.spot.x), near5 = (rest.length ? rest : list).sort((a, b) => Math.abs(a.x - f.x) - Math.abs(b.x - f.x));
    return near5[Math.min(near5.length - 1, (far ? 3 : 0) + Math.floor(Math.random() * 4))];
  }
  const onFloor = x => x > scene.floorL + 40 * u && x < scene.floorR - 40 * u && x > 20 * u && x < W - 20 * u;
  const anyFloor = f => { let x = f.x; for (let i = 0; i < 12; i++) { x = f.x + (Math.random() - 0.5) * 700 * u; if (onFloor(x) && Math.abs(x - f.x) > 60 * u) return { x }; } return { x: Math.max(scene.floorL + 60 * u, Math.min(scene.floorR - 60 * u, W / 2)) }; };

  // crumbs: bits of grass, algae and shell that float off while an animal eats
  let crumbs = [];
  const crumb = (x, y, col) => { if (crumbs.length < 60) crumbs.push({ x, y, vx: (Math.random() - 0.5) * 0.6 * u, vy: -(0.1 + Math.random() * 0.4) * u, a: 1, r: Math.random() * TAU, col }); };
  function drawCrumbs(k) {
    if (!crumbs.length) return;
    for (const c of crumbs) {
      c.x += (c.vx + current * 0.2 * u) * k; c.y += c.vy * k; c.vy += 0.006 * u * k; c.a -= 0.009 * k; c.r += 0.04 * k;
      if (c.a <= 0) continue;
      ctx.globalAlpha = Math.min(1, c.a * 1.6); ctx.fillStyle = sh(c.col); ctx.beginPath(); ctx.ellipse(c.x, c.y, 2.6 * u, 1.1 * u, c.r, 0, TAU); ctx.fill();
    }
    ctx.globalAlpha = 1;
    crumbs = crumbs.filter(c => c.a > 0);
  }

  // The dugong grazes from tuft to tuft; the grass it has eaten slowly grows back.
  const grassSpots = () => {
    const d = scene.decor || {}, list = (d.tufts || []).filter(T => onFloor(T.x)).map(T => ({ x: T.x, tuft: T }));
    for (const g of scene.ground) if (g.kind === "seagrass" && onFloor(g.x)) list.push({ x: g.x });
    return list;
  };
  function growGrass(k) {
    for (const T of (scene.decor && scene.decor.tufts) || []) if (T.eaten > 0) { T.eaten = Math.max(0, T.eaten - 0.00025 * k); T.h = T.h0 * (1 - 0.55 * T.eaten); }
  }
  FAUNA.dugong.move = forage;
  FAUNA.dugong.job = {
    start: "go", pace: 0.7, time: [7, 12], air: [26, 40], rest: [3, 5], float: 0.12, tilt: 0.34, reach: 0.44,
    pick: (f, far) => { const l = grassSpots(); return l.length ? pickSpot(f, l, far) : anyFloor(f); },
    at: f => sandY(f.x) - f.s * 0.2,
    bite(f, k) {
      const T = f.spot.tuft, mx = f.x + f.dir * f.s * 0.42, my = sandY(mx);
      if (T) { if (T.h0 === undefined) T.h0 = T.h; T.eaten = Math.min(1, (T.eaten || 0) + 0.0026 * k); T.h = T.h0 * (1 - 0.55 * T.eaten); }
      if (Math.random() < 0.09 * k) crumb(mx, my - 6 * u, Math.random() < 0.7 ? "#7dbb4e" : "#4c9a58");
      if (Math.random() < 0.05 * k) puff(mx, my + 4 * u, 1);
    },
  };

  // The marine iguana scrapes algae off the stones with its blunt snout, and swims up for air.
  const stoneSpots = () => {
    const d = scene.decor || {}, list = [];
    for (const b of [...(d.heads || []), ...(d.mounds || []), ...(d.rocks || [])]) if (b.pts && onFloor(b.x)) { const y = topOf(b.pts, b.x); if (y !== null && y < sandY(b.x)) list.push({ x: b.x, y, b }); }
    for (const g of scene.ground) if (g.kind === "rocks" && onFloor(g.x)) list.push({ x: g.x, y: sandY(g.x) - (g.s || 30 * u) * 0.3 });
    return list;
  };
  FAUNA.iguana.move = forage;
  FAUNA.iguana.job = {
    start: "go", pace: 0.75, time: [8, 14], air: [20, 32], rest: [4, 7], float: 0.04, tilt: 0.1, reach: 0.34,
    pick: (f, far) => { const l = stoneSpots(); return l.length ? pickSpot(f, l, far) : anyFloor(f); },
    // its feet on the stone, also where the stone slopes
    at: (f, p) => { const y = p.b ? topOf(p.b.pts, f.x) : null, floor = sandY(f.x); return Math.min(floor, y === null ? (p.b ? floor : p.y || floor) : y, p.y === undefined ? floor : p.y + f.s * 0.12) - f.s * 0.1; },
    bite(f, k) { if (Math.random() < 0.08 * k) crumb(f.x + f.dir * f.s * 0.36, f.cy + f.s * 0.05, Math.random() < 0.5 ? "#6fae3a" : "#a8463e"); },
  };

  // The walrus rests at the surface, dives, and feels with its whiskers for shells in a cloud of mud.
  FAUNA.walrus.move = forage;
  FAUNA.walrus.job = {
    start: "air", pace: 1.7, time: [9, 14], air: [14, 22], rest: [12, 22], float: 0, tilt: 0.62, reach: 0.42,
    pick: f => anyFloor(f),
    at: f => sandY(f.x) - f.s * 0.43,
    bite(f, k) {
      const mx = f.x + f.dir * f.s * 0.5;
      f.spot.x += f.side * 0.12 * u * k; // ploughs slowly on
      if (!onFloor(f.spot.x)) f.side = f.dir = -f.side;
      if (Math.random() < 0.22 * k) puff(mx, sandY(mx) + 2 * u, 1);
      if (Math.random() < 0.035 * k) crumb(mx, sandY(mx) - 6 * u, Math.random() < 0.5 ? "#f4e6d0" : "#d8b8a0");
    },
  };

  // The vampire squid pulls its cape over its head when something startles it, and hangs still.
  FAUNA.vampire.react = (f, F, k) => {
    if (f.cloak === undefined) { f.cloak = 0; f.fright = 0; f.wait = rnd6(10, 30); }
    if (near(f.x, f.cy || 0, 170 * u) > 0 || hunterNear(f.x, f.cy || 0, false)) f.fright = 3.5;
    else if ((f.wait -= k / 60) <= 0) { f.wait = rnd6(25, 50); f.fright = 3; }
    f.fright -= k / 60;
    f.cloak += ((f.fright > 0 ? 1 : 0) - f.cloak) * Math.min(1, (f.fright > 0 ? 0.13 : 0.025) * k);
    if (f.fright > 0) { f.tx = f.x; f.vx = (f.vx || 0) * Math.pow(0.95, k); }
  };
  // The pelican eel swims with its mouth shut, stops, throws it wide open and lunges, then slowly squeezes the water out.
  FAUNA.gulper.react = (f, F, k) => {
    if (f.gape === undefined) { f.gape = 0; f.gulp = 0; f.wait = rnd6(4, 10); }
    if ((f.wait -= k / 60) <= 0 || (near(f.x, f.cy || 0, 130 * u) > 0 && f.gulp <= 0 && f.gape < 0.05)) { f.wait = rnd6(12, 22); f.gulp = 1.8; }
    f.gulp -= k / 60;
    f.gape += ((f.gulp > 0 ? 1 : 0) - f.gape) * Math.min(1, (f.gulp > 0 ? 0.09 : 0.022) * k);
    if (f.gulp > 0) { f.tx = Math.max(30 * u, Math.min(W - 30 * u, f.x + f.dir * 60 * u)); f.vx = (f.vx || 0) + f.dir * 0.045 * u * k; }
  };

  // For the self-test: every animal in every water it lives in, by day and by night, without drawing anything.
  // It must stay on the screen and out of the sand (so it can be found), prey must get away from a hunter, and
  // the animals that look for food must really eat and come up for air.
  function checkBehaviour(errors) {
    const keep = { W, H, u, rng, scene, water, seed, day, night, diverMode, frameNo }, bad = new Set(), done = new Set();
    const say = m => bad.add(m);
    try {
      diverMode = false;
      for (let sd = 1; sd <= 60 && done.size < WATERS.length * 2; sd++) for (const [w, h] of [[1440, 900], [390, 844]]) {
        W = w; H = h; u = uFor(W, H); seed = sd > 50 ? WADDEN_SEED + sd : sd;
        if (done.has(WATERS[waterOfSeed(seed, mulberry32(seed)())].name + w)) continue; rng = mulberry32(seed); buildScene();
        if (done.has(water.name + w)) continue;
        done.add(water.name + w);
        const keys = Object.keys(FAUNA).filter(key => ANIMALS[key].life && ANIMALS[key].life[water.name]);
        scene.visitor = null; scene.seal = null;
        const make = (key, x) => { const F = FAUNA[key]; return { key, x: x * W, dir: 1, s: (F.size[0] + F.size[1]) / 2 * u, ph: x * 6, tx: x * W, band: F.band ? (F.band[0] + F.band[1]) / 2 : 0.5, lift: F.lift ? F.lift[0] * u : 0 }; };
        const middle = Math.max(0.1, (scene.floorL + 60 * u) / W), wide = Math.min(0.9, (scene.floorR - 60 * u) / W) - middle;
        scene.fauna = keys.map((key, i) => make(key, middle + wide * (i + 0.5) / keys.length));
        const run = (n, each) => { for (let i = 0; i < n; i++) { frameNo++; frameK = 2; if (i % 100 === 0) { crumbs = []; dust = []; bubbles = []; ripples = []; } for (const f of scene.fauna) { moveFauna(f, FAUNA[f.key], 2); danger = null; if (each) each(f); } } };
        const where = part => { for (const f of scene.fauna) {
          if (f.cy === undefined && (((f.key === "gannet" || f.key === "albatross") && part === "overdag") || (f.key === "polarbear" && f.floe))) continue; // for a moment high in the air, or walking on its ice floe
          if (!isFinite(f.x) || !isFinite(f.cy) || f.x < -20 * u || f.x > W + 20 * u || f.cy < -70 * u || f.cy > H - 4 * u) say(`${f.key} is ${part} niet te vinden in ${water.name} (${W}×${H}): ${Math.round(f.x)}, ${Math.round(f.cy)}`);
          else if (FAUNA[f.key].kind !== "floor" && f.cy > sandY(f.x) + 6 * u) say(`${f.key} zit ${part} in het zand in ${water.name}`);
        } };
        const did = new Map();
        day = 1; night = 0; run(2000, f => { if (f.st) did.set(f.key, (did.get(f.key) || new Set()).add(f.st)); }); where("overdag");
        for (const key of ["dugong", "iguana", "walrus"]) if (keys.includes(key)) for (const st of ["go", "feed", "up", "air"]) if (!did.get(key).has(st)) say(`${key} doet nooit "${st}" in ${water.name}`);
        scene.fauna = scene.fauna.filter(f => !HOME_HUNTERS[f.key]); // beside a hunter nobody sleeps
        day = 0; night = 1; run(1500); where("'s nachts");
        for (const f of scene.fauna) if (BY_DAY.has(f.key) && !water.noSun && !(f.nap > 0.8)) say(`${f.key} slaapt 's nachts niet in ${water.name}`);
        // a hunter in the middle: the prey beside it is further away after a few seconds
        day = 1; night = 0;
        for (const key of ["cod", "surgeonfish", "greyseal", "weddell"]) if (keys.includes(key)) {
          const f = make(key, 0.5); f.cy = H * f.band; scene.fauna = [f];
          scene.visitor = { type: "orca", dir: 1, size: 240 * u, x: f.x - 90 * u, y: f.cy, yOff: 0 };
          const d = () => Math.hypot(f.x - scene.visitor.x, f.cy - f.y0), d0 = 90 * u; f.y0 = scene.visitor.y;
          run(150);
          if (!(d() > d0 * 1.25)) say(`${key} vlucht niet voor een orka in ${water.name}`);
          scene.visitor = null;
        }
      }
      if (done.size < WATERS.length * 2) say(`maar ${done.size} van de ${WATERS.length * 2} wateren bekeken`);
      for (const list of [HOME_HUNTERS, HUNTERS]) for (const key in list) if (!ANIMALS[key]) say(`onbekende jager ${key}`);
      for (const set of [FEARLESS, BIG_PREY, OWN_HIDING, BY_DAY, BY_NIGHT, LIDS]) for (const key of set) if (!FAUNA[key]) say(`onbekend dier ${key}`);
    } catch (e) { say(`oceaan ${seed}: ${e.message}`); }
    finally { danger = null; crumbs = []; dust = []; bubbles = []; ripples = []; ({ W, H, u, rng, scene, water, seed, day, night, diverMode, frameNo } = keep); }
    for (const m of bad) errors.push("gedrag: " + m);
  }

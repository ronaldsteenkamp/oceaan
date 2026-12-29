  // ---- habits: what an animal does when it has the water to itself -----------------------------------------
  // Each animal below goes round through a few stages (f.hab) with a timer (f.habT). A stage only sets what the animal
  // wants; the amounts (how far curled up, dug in, upright, ...) follow smoothly, and the drawings read those. Fright and
  // sleep (14-z-behaviour.js) always go first. Without these amounts, as in the logbook, a drawing looks as it always did.
  // F.react runs before the ordinary move, F.after behind it, and F.move takes its place.
  const HABITS = {
    seakrait: [["crawl", 12, 22], ["poke", 4, 7]],
    goby: [["watch", 7, 14], ["hole", 2, 4]],
    sanddollar: [["flat", 9, 18], ["dug", 10, 20]],
    featherstar: [["fan", 9, 18], ["curl", 3, 5], ["fan2", 5, 9], ["swim", 8, 10]],
    albatross: [["float", 12, 22], ["run", 1.8, 2.2], ["away", 6, 11], ["land", 1.6, 1.8]],
    pelican: [["float", 6, 13], ["scoop", 1.3, 1.6], ["drain", 2.6, 3.4], ["swallow", 0.9, 1.1]],
    eelpout: [["peek", 12, 20], ["roam", 9, 16]],
    greyseal: [["swim", 14, 24], ["bottle", 14, 22]],
    horseshoe: [["plough", 13, 24], ["flip", 4, 6]],
    wolffish: [["rest", 7, 13], ["crunch", 3.5, 5]],
    manowar: [["fish", 10, 18], ["haul", 5, 8]],
    glaucus: [["drift", 5, 10], ["graze", 7, 11]],
    leopardseal: [["swim", 10, 18], ["lurk", 11, 16]],
    dumbo: [["flap", 8, 14], ["fall", 6, 9], ["sit", 4, 7]],
    viperfish: [["swim", 5, 9], ["hang", 7, 12], ["snap", 0.55, 0.65]],
  };
  function habit(f, k) {
    const plan = HABITS[f.key];
    if (!f.hab) { f.hab = plan[0][0]; f.habT = rnd6(0.2, 1) * plan[0][2]; }
    if ((f.habT -= k / 60) <= 0) { const i = (plan.findIndex(p => p[0] === f.hab) + 1) % plan.length; toHabit(f, plan[i][0]); }
    return f.hab;
  }
  function toHabit(f, name) { const p = HABITS[f.key].find(q => q[0] === name); f.hab = name; f.habT = rnd6(p[1], p[2]); }
  // lets an amount follow what the animal wants
  const ease = (f, key, want, rate, k) => f[key] = (f[key] || 0) + (want - (f[key] || 0)) * Math.min(1, rate * k);
  const atEase = f => !(f.alarm > 0.3) && !(f.nap > 0.4);
  const inFloor = (x, m) => Math.max(scene.floorL + m, Math.min(scene.floorR - m, Math.max(m, Math.min(W - m, x))));
  // hangs almost still, drifting on slowly, and turns round before it would leave the screen
  function drift(f, slow, k) {
    const m = 30 * u + f.s * 0.3;
    if (f.x < m) f.dir = 1; else if (f.x > W - m) f.dir = -1;
    f.tx = f.x + f.dir * 40 * u; f.vx = (f.vx || 0) * Math.pow(slow, k);
  }
  // stones, burrows and shells beside a shiny animal keep their own colours
  const plain = fn => { const keep = shinyPal; shinyPal = null; try { fn(); } finally { shinyPal = keep; } };

  // ---- on the floor -------------------------------------------------------------------------------------------
  // The goby waits beside its burrow, and shoots in as soon as something comes near.
  FAUNA.goby.move = (f, F, k) => {
    if (f.home === undefined) { f.home = inFloor(f.x, 40 * u); f.side = f.dir; }
    const st = habit(f, k);
    f.ph += 0.05 * k * (1 - 0.6 * f.nap);
    const scared = danger || near(f.home, sandY(f.home), 75 * u) > 0;
    if (scared) { f.hide = 1.6; } else f.hide = (f.hide || 0) - k / 60;
    const want = f.hide > 0 || f.nap > 0.4 ? 0.85 : st === "hole" ? 0.6 : 0, was = f.in || 0;
    ease(f, "in", want, want > was ? 0.22 : 0.035, k);
    if (was < 0.4 && f.in >= 0.4 && scared) puff(f.home, sandY(f.home) + 4 * u, 4);
    // it hops a little to and fro beside the hole
    const hop = Math.sin(f.ph * 0.23) > 0.6 ? 0.5 : 0;
    ease(f, "off", 1.1 + hop, 0.08, k);
    f.x = f.home + f.side * f.off * f.s * 0.8 * (1 - Math.min(1, f.in * 1.8)); f.dir = f.side;
    f.cy = sandY(f.x) + 4 * u;
  };
  // Sand dollars dig themselves in on their edge, until half of the disc is under the sand.
  FAUNA.sanddollar.react = (f, F, k) => {
    if (!f.hab && Math.random() < 0.5) toHabit(f, "dug");
    const was = f.dig === undefined ? (f.hab === "dug" ? 1 : 0) : f.dig; f.dig = was;
    ease(f, "dig", habit(f, k) === "dug" ? 1 : 0, 0.012, k);
    if (Math.abs(f.dig - was) > 0.003 * k && Math.random() < 0.06 * k) puff(f.x, sandY(f.x) + 5 * u, 1);
  };
  // The feather star rolls up its arms, and now and then lets go of its stone for a swim: one half of its arms strokes
  // down while the other half goes up.
  FAUNA.featherstar.move = (f, F, k) => {
    if (f.home === undefined) { f.home = inFloor(f.x, 70 * u); f.side = f.home > W / 2 ? -1 : 1; }
    const was = f.hab, st = habit(f, k);
    if (st === "swim" && was !== "swim") { f.trip = 0; f.span = Math.min(130 * u, W * 0.2); }
    f.ph += 0.05 * k;
    const shut = st === "curl" || danger || near(f.x, f.cy === undefined ? sandY(f.x) : f.cy, 70 * u) > 0;
    ease(f, "curl", shut && !(f.trip > 0) ? 1 : 0, shut ? 0.05 : 0.02, k);
    if (f.trip !== undefined) { f.trip += k / 60 / 9; if (f.trip >= 1) f.trip = undefined; }
    const p = f.trip || 0, up = Math.pow(Math.sin(Math.min(1, p) * Math.PI), 0.8);
    f.fly = Math.min(1, up * 3);
    f.x = inFloor(f.home + f.side * f.span * Math.sin(p * Math.PI) || f.home, 20 * u);
    f.cy = sandY(f.x) + 4 * u - up * 85 * u - Math.abs(Math.sin(f.ph * 2)) * 5 * u * f.fly;
  };
  // The crown-of-thorns creeps over the coral. Where it has eaten the coral is bleached, and slowly gets its colour back.
  const headTop = (b, x) => { const y = b ? topOf(b.pts, x) : null; return Math.min(sandY(x) + 4 * u, y === null ? 1e9 : y + 3 * u); };
  FAUNA.crownthorns.move = (f, F, k) => {
    if (!f.st) {
      f.head = stoneSpots().filter(p => p.b).sort((a, b) => Math.abs(a.x - f.x) - Math.abs(b.x - f.x)).map(p => p.b)[0] || null;
      f.x = f.goal = f.head ? f.head.x : inFloor(f.x, 40 * u); f.cy = headTop(f.head, f.x);
      f.st = "feed"; f.clock = rnd6(3, 7); f.bites = [];
    }
    f.ph += 0.05 * k * f.pace;
    if (f.st === "feed") {
      const b = f.bites[f.bites.length - 1];
      if (!b || b.shut) f.bites.push({ x: f.x, a: 0 }); else b.a = Math.min(1, b.a + 0.0032 * k);
      if ((f.clock -= k / 60) <= 0) {
        f.bites[f.bites.length - 1].shut = true; f.st = "go";
        // on along the same coral head, and back again at its edge
        for (let i = 0; i < 8; i++) { f.goal = inFloor(f.x + (Math.random() < 0.5 ? -1 : 1) * rnd6(1.4, 2.6) * f.s, 40 * u); if (!f.head || topOf(f.head.pts, f.goal) !== null) break; f.goal = f.head.x; }
      }
    } else {
      const d = f.goal - f.x; f.dir = Math.sign(d) || f.dir; f.x += f.dir * Math.min(Math.abs(d), 0.16 * u * k * f.pace);
      if (Math.abs(d) < u) { f.st = "feed"; f.clock = rnd6(7, 12); }
    }
    for (const b of f.bites) if (b.shut) b.a -= 0.0007 * k;
    f.bites = f.bites.filter(b => !b.shut || b.a > 0);
    f.cy += (headTop(f.head, f.x) - f.cy) * Math.min(1, 0.08 * k);
  };
  // The horseshoe crab ploughs a furrow, and sometimes lands on its back: then it kicks and pushes itself up with its tail.
  FAUNA.horseshoe.after = (f, F, k) => {
    const st = habit(f, k);
    ease(f, "roll", st === "flip" ? 1 : 0, 0.07, k);
    if (st === "flip") { f.x -= f.dir * F.crawl * u * k * f.pace * (1 + f.alarm); f.ph += 0.06 * k; if (Math.random() < 0.04 * k) puff(f.x - f.dir * f.s * 0.6, sandY(f.x) + 4 * u, 1); }
    const T = f.trail || (f.trail = []), tail = f.x - f.dir * f.s * 0.35, last = T[T.length - 1];
    if (!last || Math.abs(last - tail) > 6 * u) { T.push(tail); if (T.length > 34) T.shift(); }
  };
  // The wolffish lies in its den with its head out, and cracks shells.
  FAUNA.wolffish.move = (f, F, k) => {
    if (f.home === undefined) { f.home = f.x = inFloor(f.x, f.s * 0.8 + 10 * u); f.dir = f.home > W * 0.7 ? -1 : f.home < W * 0.3 ? 1 : f.dir; }
    const st = habit(f, k);
    f.ph += 0.05 * k * f.pace;
    const wary = near(f.x, sandY(f.x), 110 * u) > 0 || danger;
    ease(f, "threat", wary ? 1 : 0, 0.1, k); // shows its teeth to whoever comes too close
    ease(f, "shell", st === "crunch" && !wary ? 1 : 0, 0.12, k);
    if (st === "crunch" && f.habT < 2.6 && Math.random() < 0.16 * k) crumb(f.x + f.dir * f.s * 0.5, sandY(f.x) - f.s * 0.06, Math.random() < 0.6 ? "#e8dcc4" : "#8a7a9a");
    ease(f, "out", wary ? -0.5 : 0.5 + 0.5 * Math.sin(f.ph * 0.25), 0.04, k);
    f.x = f.home; f.cy = sandY(f.x) + 4 * u;
  };

  // ---- close to the floor ---------------------------------------------------------------------------------------
  // The eelpout lives under a flat stone and peeps out; from time to time, mostly at night, it goes for a round.
  FAUNA.eelpout.react = (f, F, k) => {
    if (f.home === undefined) { f.home = inFloor(f.x, f.s + 20 * u); f.side = f.home > W * 0.7 ? -1 : f.home < W * 0.3 ? 1 : f.dir; }
    if (habit(f, k) === "peek") f.tx = f.home;
  };
  FAUNA.eelpout.after = (f, F, k) => {
    if (f.home === undefined) return;
    const home = f.hab === "peek" && Math.abs(f.x - f.home) < 26 * u;
    ease(f, "den", home ? 1 : 0, home ? 0.05 : 0.09, k);
    if (home) { f.x += (f.home - f.x) * Math.min(1, 0.06 * k); f.dir = f.side; }
    ease(f, "out", near(f.home, sandY(f.home), 90 * u) > 0 || danger ? -1 : Math.sin(f.ph * 0.3), 0.05, k);
    f.cy += (sandY(f.x) + 4 * u - f.s * 0.12 - f.cy) * f.den;
  };
  // The sea krait is about at night: it winds along the stones and pokes its head between them. By day it sleeps, coiled up.
  FAUNA.seakrait.react = (f, F, k) => {
    const st = habit(f, k), list = shelters();
    f.rest = nightHere() < 0.35 && !(f.alarm > 0.3) && !(near(f.x, f.cy || 0, 60 * u) > 0);
    if (f.stone === undefined || (st === "crawl" && f.was === "poke")) {
      const away = list.filter(x => x !== f.stone).sort((a, b) => Math.abs(a - f.x) - Math.abs(b - f.x));
      f.stone = away.length ? away[Math.floor(Math.random() * Math.min(3, away.length))] : inFloor(f.x + rnd6(-1, 1) * 260 * u, 50 * u);
    }
    f.was = st;
    f.tx = inFloor(f.stone + (st === "poke" ? 0 : Math.sin(f.ph * 0.17) * 40 * u), 40 * u);
  };
  FAUNA.seakrait.after = (f, F, k) => {
    const near0 = Math.abs(f.x - f.tx) < 60 * u, coil = ease(f, "coil", f.rest && near0 ? 1 : 0, 0.03, k);
    const low = sandY(f.x) - f.s * (0.32 - 0.22 * coil) + Math.sin(f.ph * 0.6) * 5 * u * (1 - coil); // it sinks as it rolls up, without a jump
    ease(f, "deep", 1 - 0.9 * f.alarm, 0.02, k);
    if (f.coil > 0.3) { f.vx *= Math.pow(0.9, k); f.ph -= 0.04 * k * f.coil; }
    ease(f, "tilt", f.hab === "poke" && !f.rest && near0 ? 0.55 : 0, 0.04, k);
    f.cy += (low - f.cy) * f.deep;
  };

  // ---- animals that look for food and breathe (forage) ------------------------------------------------------------
  const creviceSpots = () => [...stoneSpots().filter(p => p.y > H * 0.35), ...shelters().map(x => ({ x }))];
  FAUNA.seasnake.move = forage;
  FAUNA.seasnake.job = {
    start: "air", pace: 1.0, time: [5, 9], air: [18, 30], rest: [4, 7], float: 0.08, tilt: 0.7, reach: 0.36,
    pick: (f, far) => { const l = creviceSpots(); return l.length ? pickSpot(f, l, far) : anyFloor(f); },
    at: (f, p) => Math.min(sandY(f.x) - f.s * 0.36, p.y === undefined ? 1e9 : p.y - f.s * 0.3),
    bite(f, k) { f.tilt += Math.sin(f.ph * 1.6) * 0.012 * k; if (Math.random() < 0.02 * k) puff(f.x + f.dir * f.s * 0.35, f.cy + f.s * 0.34, 1); },
  };
  // The hawksbill nibbles at the sponges with its narrow beak.
  FAUNA.hawksbill.move = forage;
  FAUNA.hawksbill.job = {
    start: "air", pace: 0.8, time: [8, 13], air: [22, 34], rest: [4, 7], float: 0.2, tilt: 0.36, reach: 0.5,
    pick: (f, far) => { const l = [...scene.ground.filter(g => g.kind === "sponges" && onFloor(g.x)).map(g => ({ x: g.x, y: sandY(g.x) - 30 * u })), ...stoneSpots()]; return l.length ? pickSpot(f, l, far) : anyFloor(f); },
    at: (f, p) => Math.min(sandY(f.x) - f.s * 0.3, p.y === undefined ? 1e9 : p.y - f.s * 0.24),
    bite(f, k) { f.tilt += Math.max(0, Math.sin(f.ph * 4)) * 0.01 * k; if (Math.random() < 0.07 * k) crumb(f.x + f.dir * f.s * 0.52, f.cy + f.s * 0.14, Math.random() < 0.5 ? "#e8953a" : "#d8743a"); },
  };

  // ---- in open water --------------------------------------------------------------------------------------------
  // The grey seal sleeps upright, like a floating bottle, with just its nose above the water.
  FAUNA.greyseal.react = (f, F, k) => { if (habit(f, k) === "bottle") drift(f, 0.95, k); };
  FAUNA.greyseal.after = (f, F, k) => {
    const up = f.hab === "bottle" && atEase(f) && water.surface && !(near(f.x, f.cy, 110 * u) > 0);
    if (!up && f.hab === "bottle" && f.upright > 0.3) toHabit(f, "swim"); // wakes up
    ease(f, "upright", up ? 1 : 0, up ? 0.012 : 0.04, k);
    f.doze = f.upright > 0.85;
    f.cy += (waveY(f.x) + f.s * 0.47 + Math.sin(f.ph * 0.5) * 3 * u - f.cy) * f.upright;
  };
  // The leopard seal lies in wait under an ice floe, and yawns.
  FAUNA.leopardseal.react = (f, F, k) => {
    const st = habit(f, k);
    if (st === "lurk") {
      if (!f.under0 || Math.abs(f.under0.x - W / 2) > W / 2) f.under0 = scene.floes.filter(o => o.x > 50 * u && o.x < W - 50 * u).sort((a, b) => Math.abs(a.x - f.x) - Math.abs(b.x - f.x))[0];
      if (f.under0) f.tx = f.under0.x;
    } else f.under0 = null;
  };
  FAUNA.leopardseal.after = (f, F, k) => {
    const fl = f.hab === "lurk" && atEase(f) ? f.under0 : null, there = fl && Math.abs(f.x - fl.x) < Math.max(50 * u, fl.w * 0.4);
    ease(f, "lurk", there ? 1 : 0, 0.015, k);
    ease(f, "yawn", f.lurk > 0.7 && f.habT > 2 && f.habT < 5 ? 1 : 0, 0.05, k);
    if (there) f.vx *= Math.pow(0.96, k);
    if (fl) { const ice = waveY(f.x) + fl.d * 0.8 + f.s * 0.16; f.ice = f.ice === undefined || f.lurk < 0.02 ? ice : f.ice + (ice - f.ice) * Math.min(1, 0.03 * k); } // no jump when another floe drifts over
    if (f.ice) f.cy += (f.ice - f.cy) * smooth01(f.lurk); // it lets go of the ice gently
  };
  // The dumbo octopus stops flapping, spreads its skirt and sinks down like a parachute; after a rest it pushes off again.
  FAUNA.dumbo.react = (f, F, k) => { if (habit(f, k) !== "flap") drift(f, 0.96, k); };
  FAUNA.dumbo.after = (f, F, k) => {
    const still = f.hab !== "flap" && atEase(f) && f.x > scene.floorL && f.x < scene.floorR;
    ease(f, "para", still && f.hab === "fall" ? 1 : 0, 0.05, k);
    ease(f, "down", still ? 1 : 0, still ? 0.011 : 0.02, k);
    const was = f.landed; f.landed = f.down > 0.96;
    if (f.landed && !was) puff(f.x, sandY(f.x) + 3 * u, 4);
    f.cy += (sandY(f.x) - f.s * 0.42 - f.cy) * f.down;
  };
  // The viperfish hangs still in the dark with its light in front of its teeth, and then snaps.
  FAUNA.viperfish.react = (f, F, k) => {
    const st = habit(f, k);
    if (st === "hang") drift(f, 0.93, k);
    if (st === "snap") { f.tx = Math.max(30 * u, Math.min(W - 30 * u, f.x + f.dir * 90 * u)); f.vx = (f.vx || 0) + f.dir * 0.22 * u * k; }
  };
  FAUNA.viperfish.after = (f, F, k) => {
    ease(f, "lure", f.hab === "hang" && atEase(f) ? 1 : 0, 0.04, k);
    ease(f, "snap", f.hab === "snap" && f.habT > 0.2 ? 1 : f.lure * 0.25, f.hab === "snap" ? 0.35 : 0.12, k);
  };
  // Krill moves aside for whatever swims through the cloud: every little shrimp looks where the danger is.
  FAUNA.krill.after = (f, F, k) => {
    const v = scene.visitor, list = hunters().filter(h => h.who !== v).map(h => [h.x, h.y, h.r * 0.5]);
    if (v && v.y !== undefined) for (const d of [-0.35, 0, 0.35]) list.push([v.x + d * v.size * v.dir, v.y + (v.yOff || 0), Math.min(150 * u, v.size * 0.22)]);
    if (diverMode) list.push([diver.x, diver.y, 80 * u]);
    if (pointer.active) list.push([pointer.x, pointer.y, 80 * u]);
    f.shun = list.filter(([x, y, r]) => Math.hypot(x - f.x, y - f.cy) < r + f.s);
  };
  // where a shrimp of the cloud is, pushed out of the way: [dx, dy], kept per shrimp so it moves there and back smoothly
  function krillDodge(f, i, x, y) {
    const M = f.dodge || (f.dodge = KRILL.map(() => [0, 0])), m = M[i];
    let wx = 0, wy = 0;
    for (const [hx, hy, r0] of f.shun || []) {
      const dx = f.x + x - hx, dy = f.cy + y - hy, d = Math.hypot(dx, dy) || 1, r = r0 * (0.7 + 0.45 * ((i * 0.37) % 1)); // not all to the same distance
      if (d < r) { wx += dx / d * (r - d); wy += dy / d * (r - d); }
    }
    const e = Math.min(1, (wx || wy ? 0.16 : 0.03) * frameK);
    m[0] += (wx - m[0]) * e; m[1] += (wy - m[1]) * e;
    return m;
  }

  // ---- at the surface --------------------------------------------------------------------------------------------
  // The albatross needs a run-up: wings out, paddling over the waves, and off it goes. A little later it lands again.
  FAUNA.albatross.move = (f, F, k) => {
    const was = f.hab, edge = 40 * u;
    if (f.nap > 0.3 && was === "float") f.habT = Math.max(f.habT, 2); // not at night
    const st = habit(f, k);
    f.ph += 0.05 * k * (1 - 0.6 * f.nap);
    if (st === "run" && was !== "run") f.dir = f.x < W / 2 ? 1 : -1;
    if (st === "land" && was !== "land") { f.x = rnd6(0.2, 0.8) * W; f.dir = f.x < W / 2 ? 1 : -1; f.high = 1; f.vx = f.dir * 2.4 * u; f.wet = false; }
    ease(f, "wing", st === "run" || st === "land" ? 1 : 0, 0.07, k);
    const speed = st === "run" ? 2.6 : st === "land" ? 0.8 : st === "away" ? 3 : F.speed * f.pace;
    f.vx = (f.vx || 0) + (f.dir * speed * u - (f.vx || 0)) * Math.min(1, 0.03 * k); f.x += f.vx * k;
    if (st === "float") { if (f.x < edge) f.dir = 1; if (f.x > W - edge) f.dir = -1; } else f.x = Math.max(edge, Math.min(W - edge, f.x));
    if (st === "run") { f.high = f.habT < 0.7 ? 1 - f.habT / 0.7 : 0; if (!f.high && Math.random() < 0.25 * k) splash(f.x - f.dir * f.s * 0.3); }
    else if (st === "land") { f.high = Math.max(0, f.high - k / 60 / 0.8); if (!f.high && !f.wet) { f.wet = true; splash(f.x); splash(f.x + f.dir * 8 * u); } }
    else f.high = 0;
    f.cy = st === "away" ? undefined : waveY(f.x) - f.high * f.high * (f.s + 40 * u);
  };
  // The pelican scoops, lets the water run out of its pouch, and swallows with its bill up.
  FAUNA.pelican.after = (f, F, k) => {
    if (f.nap > 0.3 && f.hab === "float") f.habT = Math.max(f.habT, 2);
    const st = habit(f, k);
    ease(f, "dip", st === "scoop" ? 1 : st === "drain" ? 0.66 : 0, 0.1, k); // it holds its bill low over the water while it drains
    ease(f, "full", st === "drain" ? Math.min(1, f.habT / 2.4) : st === "scoop" && f.habT < 0.7 ? 1 : 0, 0.12, k);
    ease(f, "lift1", st === "swallow" ? 1 : 0, 0.12, k);
    const mx = f.x + f.dir * f.s * 0.72;
    if (st === "drain") { if (Math.random() < 0.12 * k) ripples.push({ x: mx, r: 1, a: 0.5 }); f.drip = (f.drip || 0) + 0.05 * k; }
    if (st === "scoop" && f.dip > 0.8 && !f.wet) { f.wet = true; splash(mx); } else if (st !== "scoop") f.wet = false;
  };
  // where a diving bird is in its round: 0..PI under water, PI..TAU at the surface
  const diveRound = f => ((f.ph * 0.08) % TAU + TAU) % TAU;
  // The cormorant holds out its wings to dry after a dive; its feathers get wet.
  FAUNA.cormorant.after = (f, F, k) => { const p = diveRound(f); ease(f, "dry", p > Math.PI + 0.3 && p < Math.PI + 2 && atEase(f) ? 1 : 0, 0.06, k); };
  // The puffin beats its wings when it comes up with its bill full of fish.
  FAUNA.puffin.after = (f, F, k) => { const p = diveRound(f); ease(f, "beat", p > Math.PI + 0.15 && p < Math.PI + 0.75 && atEase(f) ? 1 : 0, 0.1, k); };
  // The eider dives all the way to the mussels on the bottom, and swallows one whole at the surface.
  FAUNA.eider.after = (f, F, k) => {
    const p = diveRound(f);
    if (f.under > 0) {
      f.cy = waveY(f.x) + (sandY(f.x) - f.s * 0.3 - waveY(f.x)) * Math.pow(f.under, 0.6) * smooth01(Math.min(1, f.under / 0.2));
      if (f.under > 0.9) { f.got = true; if (Math.random() < 0.08 * k) puff(f.x + f.dir * f.s * 0.5, sandY(f.x) + 3 * u, 1); }
      // the last bit it swims slower, and never over the abyss
      if (f.under > 0.5) { const x = inFloor(f.x, 20 * u); f.x += (x - f.x) * Math.min(1, 0.05 * k); }
    }
    const a = p - Math.PI; // 0..PI at the surface
    f.meal = f.got && f.under <= 0 ? Math.min(1, a / 1.4) : 0; // up to 0.5 in its bill, then down its throat
    if (f.meal >= 1) f.got = false;
  };
  // The man o' war hoists its crest into the wind, and hauls in its tentacles with what they have caught.
  FAUNA.manowar.after = (f, F, k) => {
    const st = habit(f, k), gust = 0.5 + 0.5 * Math.sin(t * 0.21 + f.s), close = near(f.x, f.cy + 60 * u, 90 * u) > 0;
    ease(f, "sail", 0.75 + 0.6 * gust, 0.03, k);
    ease(f, "heel", (gust - 0.4) * 0.16, 0.03, k);
    f.x = Math.max(30 * u, Math.min(W - 30 * u, f.x + f.dir * gust * 0.12 * u * k));
    if (f.tl === undefined) f.tl = 320;
    f.tl += ((st === "haul" || close ? 95 : 320) - f.tl) * Math.min(1, (close ? 0.03 : 0.014) * k);
  };
  // The blue dragon lies on its back under the surface and drifts to a jellyfish, to eat its stings.
  FAUNA.glaucus.after = (f, F, k) => {
    const st = habit(f, k);
    if (!f.meal || !((f.meal.key ? scene.fauna : scene.jellies) || []).includes(f.meal)) {
      const high = [...scene.fauna.filter(o => o.key === "manowar"), ...(scene.jellies || []).filter(j => j.y < waveY(j.x) + 90 * u)];
      f.meal = high.sort((a, b) => Math.abs(a.x - f.x) - Math.abs(b.x - f.x))[0];
    }
    const o = f.meal, d = o ? o.x + (f.x < o.x ? -1 : 1) * (o.s || o.r) * 0.45 - f.x : 0;
    if (o && st === "drift" && Math.abs(d) > 14 * u) { f.habT = Math.max(f.habT, 1); f.dir = Math.sign(d); f.x = Math.max(20 * u, Math.min(W - 20 * u, f.x + f.dir * 0.16 * u * k)); }
    const eats = st === "graze" && o && Math.abs(d) < 40 * u;
    ease(f, "nibble", eats ? 1 : 0, 0.05, k);
    if (eats) { f.x += d * Math.min(1, 0.03 * k); if (Math.random() < 0.05 * k) crumb(f.x + f.dir * f.s * 0.5, f.cy + 4 * u, Math.random() < 0.5 ? "#8a9ae8" : "#5a6ae0"); }
  };

  // ---- what goes with the drawings -------------------------------------------------------------------------------
  // A stone den: the rock, the dark opening, the animal clipped so that its tail stays inside, and shadow over that edge.
  function inDen(x, dir, s, rock, hole, cut, fish) {
    ctx.save(); ctx.translate(x, sandY(x) + 4 * u); ctx.scale(dir * s / 100, s / 100);
    plain(() => {
      inkP(rock, "#646a68"); ctx.save(); ctx.clip(P(rock)); ctx.fillStyle = "rgba(255,255,255,0.12)"; ctx.fill(new Path2D("M -100 -80 L 60 -80 L 40 -26 C 0 -46 -50 -40 -100 -10 Z")); ctx.restore();
      inkP(hole, "#10161a");
    });
    ctx.restore();
    if (!fish) return;
    // behind the front of the stone it only shows through the opening
    const q = dir * s / 100, r = s / 100, y = sandY(x) + 4 * u;
    ctx.save(); ctx.translate(x, y); ctx.scale(q, r); ctx.clip(P(hole + " M 8 -300 L 600 -300 L 600 300 L 8 300 Z")); ctx.scale(1 / q, 1 / r); ctx.translate(-x, -y); fish(); ctx.restore();
    ctx.save(); ctx.translate(x, sandY(x) + 4 * u); ctx.scale(dir * s / 100, s / 100); ctx.clip(P(hole));
    plain(() => { const g = ctx.createLinearGradient(cut, 0, cut + 26, 0), c = sh("#10161a"); g.addColorStop(0, c); g.addColorStop(1, c.replace("rgb(", "rgba(").replace(")", ",0)")); ctx.fillStyle = g; ctx.fillRect(cut - 60, -80, 86, 90); });
    ctx.restore();
  }
  const drawFreeWolf = drawWolffish;
  FAUNA.wolffish.draw = f => {
    if (f.home === undefined) { drawFreeWolf(f); return; }
    inDen(f.home, f.dir, f.s, "M -74 5 C -84 -26 -58 -50 -26 -50 C 2 -52 22 -38 22 -22 C 26 -12 24 -2 26 5 Z", "M -46 5 C -48 -20 -26 -36 -4 -34 C 12 -32 17 -16 16 5 Z", -34, () => {
      const x = f.x; f.x += f.dir * f.s * 0.07 * (f.out - 0.5); drawFreeWolf(f); f.x = x;
    });
    if (f.shell > 0.05) { ctx.save(); ctx.translate(f.x + f.dir * f.s * (0.5 + 0.07 * (f.out - 0.5)), f.cy - f.s * 0.06); ctx.scale(f.dir * f.s / 100, f.s / 100); ctx.globalAlpha *= Math.min(1, f.shell * 1.5);
      plain(() => { inkP("M -5 2 C -6 -5 4 -7 8 -1 C 8 4 0 6 -5 2 Z", "#5a4a6e"); lineP("M -3 1 Q 2 -4 7 0", "#c8b8d8", 1); }); ctx.restore(); }
  };
  FAUNA.eelpout.draw = f => {
    if (f.home === undefined) { drawEelpout(f); return; }
    const rock = "M -72 5 C -76 -14 -54 -27 -22 -28 C 4 -29 20 -20 24 5 Z", hole = "M -50 5 C -46 -13 -22 -22 0 -20 C 12 -18 17 -8 18 5 Z";
    if (f.den > 0.5) inDen(f.home, f.side, f.s * 1.3, rock, hole, -40, () => { const x = f.x; f.x += f.side * f.s * 0.13 * (f.out || 0) * f.den; drawEelpout(f); f.x = x; });
    else { inDen(f.home, f.side, f.s * 1.3, rock, hole, -40); drawEelpout(f); }
  };
  FAUNA.goby.draw = f => {
    if (f.home === undefined) { drawGoby(f); return; }
    const y = sandY(f.home) + 4 * u, s = f.s;
    ctx.fillStyle = water.sand[0]; ctx.beginPath(); ctx.ellipse(f.home, y + s * 0.02, s * 0.52, s * 0.15, 0, 0, TAU); ctx.fill();
    plain(() => { ctx.fillStyle = sh("#2a2018"); }); ctx.beginPath(); ctx.ellipse(f.home, y, s * 0.36, s * 0.09, 0, 0, TAU); ctx.fill();
    if (!(f.in > 0.02)) { drawGoby(f); return; }
    // it drops in tail first; only what is above the edge of the hole still shows
    ctx.save(); ctx.beginPath(); ctx.rect(f.home - s * 3, y - s * 4, s * 6, s * 4); ctx.ellipse(f.home, y, s * 0.36, s * 0.09, 0, 0, Math.PI); ctx.clip();
    ctx.translate(f.x, f.cy); ctx.rotate(-f.dir * 1.1 * Math.min(1, f.in * 1.5)); ctx.translate(-f.x, -f.cy); ctx.translate(-f.dir * f.in * s * 0.24, 0);
    drawGoby(f); ctx.restore();
  };
  FAUNA.sanddollar.draw = f => {
    if (!(f.dig > 0.01)) { drawSandDollar(f); return; }
    const s = f.s;
    // the lower rim sinks away bit by bit instead of vanishing at once
    ctx.save(); ctx.beginPath(); ctx.rect(f.x - s * 2, f.cy - s * 3, s * 4, s * 3); if (f.dig < 0.99) ctx.ellipse(f.x, f.cy, s * 1.3, s * 0.27 * (1 - f.dig), 0, 0, Math.PI); ctx.clip();
    ctx.translate(f.x, f.cy); ctx.rotate(0.18 * f.dig); ctx.scale(1, 1 + 2.1 * f.dig); ctx.translate(-f.x, -f.cy + s * 0.1 * f.dig); drawSandDollar(f); ctx.restore();
    ctx.fillStyle = water.sand[0]; ctx.globalAlpha *= f.dig; ctx.beginPath(); ctx.ellipse(f.x, f.cy, s * 1.05, s * 0.14, 0, 0, TAU); ctx.fill(); ctx.globalAlpha /= f.dig;
  };
  FAUNA.crownthorns.draw = f => {
    for (const b of f.bites || []) {
      const x = b.x, r = f.s * (0.35 + 0.35 * b.a), e = r * 0.7, slope = Math.atan2(headTop(f.head, x + e) - headTop(f.head, x - e), 2 * e);
      ctx.save(); ctx.translate(x, headTop(f.head, x) + 2 * u); ctx.rotate(slope); ctx.globalAlpha *= 0.75 * b.a; plain(() => { ctx.fillStyle = sh("#f2eee2"); });
      ctx.beginPath(); ctx.ellipse(0, r * 0.14, r, r * 0.24, 0, 0, TAU); ctx.fill(); ctx.restore();
    }
    drawCrownThorns(f);
  };
  FAUNA.horseshoe.draw = f => {
    const T = f.trail;
    if (T && T.length > 2) { // the furrow, older towards its end
      ctx.strokeStyle = "rgba(60,40,20,1)"; ctx.lineCap = "round"; ctx.lineWidth = 2.2 * u;
      for (let i = 1; i < T.length; i++) { ctx.globalAlpha = 0.2 * i / T.length; ctx.beginPath(); for (const d of [5, 10]) { ctx.moveTo(T[i - 1], sandY(T[i - 1]) + d * u); ctx.lineTo(T[i], sandY(T[i]) + d * u); } ctx.stroke(); }
      ctx.globalAlpha = 1;
    }
    drawHorseshoe(f);
  };

  // For the self-test: does every animal above really show its habit? What must happen within a few minutes, per animal.
  const SHOWS = {
    seasnake: { feeds: f => f.st === "feed" && f.feed > 0.8, breathes: f => f.st === "air" }, hawksbill: { feeds: f => f.st === "feed" && f.feed > 0.8, breathes: f => f.st === "air" },
    seakrait: { "winds along the stones": f => f.tilt > 0.4, "lies coiled up by day": f => f.coil > 0.9 },
    goby: { "is out": f => f.in < 0.1, "is in its hole": f => f.in > 0.5 }, sanddollar: { "lies flat": f => f.dig < 0.1, "digs in": f => f.dig > 0.9 },
    featherstar: { "rolls up": f => f.curl > 0.8, swims: f => f.fly > 0.9 }, crownthorns: { "leaves a bleached spot": f => f.bites.some(b => b.a > 0.8), "lets it recover": f => f.bites.some(b => b.shut && b.a < 0.4) },
    albatross: { "takes off": f => f.high > 0.8, "is away": f => f.cy === undefined, "is back": f => f.hab === "float" && f.wet }, pelican: { scoops: f => f.dip > 0.8, "drains its pouch": f => f.full > 0.8, swallows: f => f.lift1 > 0.8 },
    cormorant: { "dries its wings": f => f.dry > 0.9 }, puffin: { "beats its wings": f => f.beat > 0.8 }, eider: { "gets to the bottom": f => f.under > 0.98 && f.cy > sandY(f.x) - f.s * 0.6, swallows: f => f.meal > 0.6 },
    eelpout: { "lies in its den": f => f.den > 0.9 && f.out > 0.5, "goes for a round": f => f.den < 0.1 }, wolffish: { "cracks a shell": f => f.shell > 0.9 },
    greyseal: { "sleeps upright": f => f.upright > 0.95 && f.cy - f.s * 0.52 < waveY(f.x) }, leopardseal: { yawns: f => f.yawn > 0.8 },
    horseshoe: { "tips over": f => f.roll > 0.9, "gets up again": f => f.roll < 0.1 && f.trail.length > 20 }, manowar: { "hauls in": f => f.tl < 150, "lets out": f => f.tl > 290 },
    glaucus: { eats: f => f.nibble > 0.8 }, dumbo: { sinks: f => f.para > 0.8, lands: f => f.landed }, viperfish: { lures: f => f.lure > 0.8, snaps: f => f.snap > 0.8 }, krill: { "moves aside": f => f.shun.length && f.dodge.some(m => Math.hypot(m[0], m[1]) > 8 * u) },
  };
  function checkHabits(errors) {
    const keep = { W, H, u, rng, scene, water, seed, day, night, diverMode, frameNo, t }, bad = new Set(), left = new Set(Object.keys(SHOWS)), px = pointer.active;
    // the drawings go to a canvas nobody sees: the krill only moves aside while it is drawn
    const real = ctx, blind = document.createElement("canvas").getContext("2d");
    try {
      ctx = blind; diverMode = false; pointer.active = false; W = 1440; H = 900; u = uFor(W, H);
      for (const key in HABITS) if (!SHOWS[key]) bad.add(`${key} heeft geen controle`);
      for (let sd = 1; sd <= 60 && left.size; sd++) {
        seed = sd > 50 ? WADDEN_SEED + sd : sd;
        const name = WATERS[waterOfSeed(seed, mulberry32(seed)())].name, here = [...left].filter(key => ANIMALS[key].life[name]);
        if (!here.length) continue;
        rng = mulberry32(seed); buildScene(); scene.visitor = null; scene.seal = null;
        if (here.includes("glaucus")) scene.jellies = [{ x: W * 0.4, y: 60 * u, r: 20 * u }];
        for (const key of here) {
          left.delete(key);
          const F = FAUNA[key], x = (Math.max(0, scene.floorL) + Math.min(W, scene.floorR)) / 2, todo = new Map(Object.entries(SHOWS[key]));
          const f = { key, x, dir: 1, s: (F.size[0] + F.size[1]) / 2 * u, ph: 1, tx: x, band: F.band ? (F.band[0] + F.band[1]) / 2 : 0.5, lift: F.lift ? F.lift[0] * u : 0 };
          scene.fauna = [f]; frameK = 2;
          for (let i = 0; i < 9000 && todo.size; i++) {
            frameNo++; t += 1 / 30; night = BY_NIGHT.has(key) && !(key === "seakrait" && i > 3000) ? 1 : 0; day = 1 - night;
            if (key === "krill") { pointer.active = i > 60; pointer.x = f.x + 10 * u; pointer.y = f.cy; }
            moveFauna(f, F, 2); danger = null;
            if (key === "krill") F.draw(f);
            for (const [what, ok] of todo) if (ok(f)) { todo.delete(what); F.draw(f); } // and that stage can be drawn
            if (i % 100 === 0) { crumbs = []; dust = []; bubbles = []; ripples = []; }
          }
          pointer.active = false;
          for (const what of todo.keys()) bad.add(`${key}: "${what}" gebeurt niet in ${water.name}`);
        }
      }
      for (const key of left) bad.add(`${key} niet bekeken`);
    } catch (e) { bad.add(`oceaan ${seed}: ${e.message}`); }
    finally { ctx = real; pointer.active = px; danger = null; crumbs = []; dust = []; bubbles = []; ripples = []; ({ W, H, u, rng, scene, water, seed, day, night, diverMode, frameNo, t } = keep); }
    for (const m of bad) errors.push("gewoonten: " + m);
  }

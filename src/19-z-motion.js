  // ---- the motion sheet: one animal, large, and everything it does (#bewegingsblad-<key>) ---------------------
  // The style sheet shows how every animal looks; this one shows how one animal moves. It runs the real game (buildScene
  // and step) with a fixed clock and fixed chance, in an aquarium with only this animal, and looks at it through an
  // enlarging window. Only the surroundings (water, plants, light) are switched off, never the animal's own code.
  // "beweging.py" makes screenshots of it in checks/beweging/. The sheet writes nothing: no logbook, no storage.
  // Adding "-kort" leaves out the waters, "-tijd" only measures how long drawing takes.
  const motionRun = /^#bewegingsblad-([a-z]+)(-kort|-tijd|-verloop|-telefoon|-tempo|-detail|-wateren|-staand|-liggend)?$/.exec(location.hash);
  if (motionRun) { store.set = () => {}; rebuilding = true; }

  // ---- the same sheet for the moments and the rare things (#bewegingsblad-<key>-<part>) --------------------------
  // A moment often is its surroundings, so here everything stays on: an ordinary ocean from a seed, at first in the water where
  // the moment is most at home. Only the other moments, visitors and shinies wait. The parts, each its own page:
  //   verloop   the whole course on a computer: just before, begin, build-up, high point, end and just after,
  //             and the biggest change between two frames (something that pops up, or a flash)
  //   telefoon  the same on a phone, upright and on its side
  //   tempo     at least twelve frames shortly after one another, close by
  //   detail    enlarged: day and night, ordinary and shiny, against a plain light and dark background, with the diver, logbook
  //   wateren   the high point in every water, on a computer and on a phone, upright and on its side
  //   tijd      how long drawing one frame takes at the high point, with and without the moment
  const surfaceWaters = WATERS.filter(w => w.surface).map(w => w.name), allWaters = WATERS.map(w => w.name), without = (...x) => allWaters.filter(w => !x.includes(w));
  const rareWaters = key => Object.keys(RARES_BY_WATER).filter(w => RARES_BY_WATER[w].includes(key));
  const visitWaters = key => WATERS.filter(w => w.visitors.includes(key)).map(w => w.name);
  const lucky = (v, fn) => { const keep = Math.random; Math.random = () => v; try { fn(); } finally { Math.random = keep; } };
  const midWater = () => [W / 2, H * 0.45, 230 * u];
  const topWater = () => [W / 2, waveY(W / 2) + 90 * u, 150 * u];
  const visiting = key => ({
    start: S => { S.forceVisitor = key; S.visitorTimer = 0; }, on: S => !!S.visitor, obj: S => S.visitor,
    at: S => S.visitor ? [S.visitor.x, S.visitor.y + S.visitor.yOff, S.visitor.size * 0.55] : null,
  });
  // waters: where it happens (the first is its home) · light: when it can be seen · len: about how long it lasts, in seconds
  // start(S) sets it off · rig(S) every frame, to settle a roll of the dice · on(S): is it going on · at(S): where to look, and how wide
  // obj(S): the thing with a direction (dir) · peak: how far into the moment its high point is · diver: who the diver swims to, and when
  let showDt = 1 / 60;
  const MOMENT_SHOW = {
    storm: { waters: surfaceWaters, light: "both", len: 22, start: S => { S.storm.timer = 0; }, on: S => S.storm.active, rig: S => { S.spout.tried = true; }, at: topWater },
    waterspout: { waters: surfaceWaters, light: "both", len: 22, start: S => { S.storm.timer = 0; }, on: S => S.storm.active || S.spout.active, step: 200,
      rig: S => { S.spout.rig = S.storm.active && S.storm.age > 2.9 && !S.spout.tried; }, lucky: S => S.spout.rig ? 0.4 : null, at: S => [S.spout.x || W / 2, waveY(W / 2) + H * 0.16, H * 0.22], peak: 0.5 },
    quake: { waters: allWaters, light: "both", len: 4, start: S => { S.quake.timer = 0; }, on: S => S.quake.age >= 0, at: () => [W / 2, sandY(W / 2) - 60 * u, 200 * u], after: 4 },
    eruption: { waters: ["diepzee", "ijszee"], light: "both", len: 12, need: S => S.ground.some(g => g.kind === "volcano"), start: S => { const g = S.ground.find(x => x.kind === "volcano"); g.timer = 0; g.hush = true; },
      rig: S => { const g = S.ground.find(x => x.kind === "volcano"); if (g.erupt > 0) g.timer = 1e9; }, on: S => S.ground.some(g => g.kind === "volcano" && (g.erupt > 0 || g.lava.length)), at: S => { const g = S.ground.find(x => x.kind === "volcano"); return [g.x, sandY(g.x) - g.s * 1.2, g.s * 2]; }, after: 5, peak: 0.35 },
    whirlpool: { waters: ["noordzee", "kelpwoud", "ijszee"], light: "both", len: 28, start: S => { S.whirl.timer = 0; }, on: S => S.whirl.active, at: S => [S.whirl.x || W / 2, S.whirl.y || H / 2, 150 * u] },
    glowtide: { waters: WATERS.filter(w => w.surface && !w.ice).map(w => w.name), light: "night", len: 35, start: S => { S.glowtide.timer = 0; }, on: S => S.glowtide.active || S.glowtide.sparks.length > 0, at: topWater, diver: { at: 9, to: () => [W * 0.45, H * 0.35], stay: 14 } },
    meteor: { waters: surfaceWaters, light: "night", len: 3, start: S => { S.meteor.timer = 0; }, on: S => S.meteor.list.length > 0, at: S => { const m = S.meteor.list.find(x => x.age > 0) || S.meteor.list[0]; return m ? [m.x + m.dir * Math.max(0, m.age) / 1.4 * 260 * u, 110 * u, 200 * u] : topWater(); }, chance: 5, step: 120 },
    eclipse: { waters: surfaceWaters, light: "night", len: 45, need: S => S.moon.phase >= 0.97, start: S => { S.eclipse.timer = 0; }, on: S => S.eclipse.active, at: S => [S.moon.x, waveY(S.moon.x) + 34 * u, 60 * u], step: 700, tempoAt: 0.02 },
    aurora: { waters: ["ijszee", "noordzee", "kelpwoud"], light: "night", len: 48, start: S => { S.aurora.timer = 0; }, on: S => S.aurora.active, at: () => [W / 2, H * 0.3, H * 0.34], step: 500, tempoAt: 0.4 },
    coralspawn: { waters: ["rif", "lagune"], light: "night", len: 66, need: S => S.moon.phase >= 0.97 && S.ground.some(g => g.kind === "coral"), start: () => {}, on: S => coralSpawn.length > 0, lead: 8, at: S => { const g = S.ground.find(x => x.kind === "coral"); return [g.x, sandY(g.x) - 90 * u, 130 * u]; } },
    spawning: { waters: allWaters, light: "both", len: 14, need: S => S.species.some(sp => !sp.predator && !sp.lantern && sp.fish.length && sp.fish.length < sp.count * 1.4), start: S => { S.spawnTimer = 0; }, rig: S => { if (S.spawnTimer > 0 && S.spawnTimer < 1e6) S.spawnTimer = 1e9; }, on: S => eggs.length > 0 || !!S.spawnDance, at: S => eggs.length ? [eggs[0].x, eggs[0].y, 60 * u] : S.spawnDance ? [S.spawnDance.pairs[0].x, S.spawnDance.pairs[0].y, 60 * u] : null, after: 4 },
    hatchlings: { waters: WATERS.filter(w => w.surface && w.visitors.includes("turtle")).map(w => w.name), light: "both", len: 30, start: S => { S.hatch.timer = 0; }, on: S => S.hatch.list.length > 0, obj: S => S.hatch.list[0], at: S => { const h = S.hatch.list[Math.floor(S.hatch.list.length / 2)]; return h ? [h.x, h.cy || h.y, 70 * u] : null; } },
    jellybloom: { waters: allWaters, light: "both", len: 50, start: S => { S.bloom.timer = 0; }, on: S => S.jellies.some(j => j.bloom || j.shiny), at: S => { const b = S.jellies.filter(j => (j.bloom || j.shiny) && j.x > 0 && j.x < W)[0]; return b ? [b.x, b.y, 90 * u] : null; } },
    sardinerun: { waters: ["kelpwoud", "sargasso"], light: "both", len: 40, start: S => { S.sardines.timer = 0; }, on: S => S.sardines.active, at: S => S.sardines.active ? [Math.max(W * 0.2, Math.min(W * 0.8, S.sardines.x)), S.sardines.cy, 170 * u] : null },
    crabmarch: { waters: allWaters, light: "both", len: 30, need: S => !S.canyon, start: S => { S.march.timer = 0; }, on: S => S.march.queue.length + S.march.list.length > 0, obj: S => S.march.list[0], at: S => { const c = S.march.list[Math.floor(S.march.list.length / 2)]; return c ? [c.x, crabY(c.x), 80 * u] : null; } },
    eelmigration: { waters: ["sargasso", "noordzee", "kelpwoud", "mangrove", "wadden"], light: "both", len: 30, start: S => { S.eels.timer = 0; }, on: S => S.eels.list.length > 0, obj: S => S.eels.list[0], at: S => { const e = S.eels.list[Math.floor(S.eels.list.length / 2)]; return e ? [e.x, e.y, 60 * u] : null; } },
    baitball: { waters: without("diepzee"), light: "both", len: 34, start: S => { S.bait.timer = 0; }, on: S => S.bait.active, at: S => S.bait.active ? [S.bait.cx, S.bait.cy, S.bait.R * 1.7] : null },
    bubblerings: { waters: visitWaters("dolphins"), light: "both", len: 25, ...visiting("dolphins"), on: S => (S.visitor && S.visitor.type === "dolphins") || S.bubbleRings.length > 0, lucky: S => S.visitor && S.visitor.ringsLeft === undefined && S.visitor.x > W * 0.2 && S.visitor.x < W * 0.8 ? 0.4 : null,
      at: S => S.bubbleRings.length ? [S.bubbleRings[0].x, S.bubbleRings[0].y, 90 * u] : S.visitor ? [S.visitor.x, S.visitor.y, 90 * u] : null, peak: 0.5 },
    whalesong: { waters: visitWaters("humpback"), light: "both", len: 45, ...visiting("humpback"), on: S => !!S.visitor || S.songRings.length > 0, lucky: S => S.visitor && S.visitor.song === undefined && S.visitor.x > W * 0.2 && S.visitor.x < W * 0.8 ? 0.4 : null, at: S => S.visitor ? [S.visitor.x + S.visitor.dir * S.visitor.size * 0.4, S.visitor.y + S.visitor.yOff, S.visitor.size * 0.3] : null, peak: 0.62, tempoAt: 0.59 },
    sub: { waters: visitWaters("sub"), light: "both", len: 40, ...visiting("sub") },
    ghostnet: { waters: without("diepzee", "grot"), light: "both", len: 45, start: S => { S.net.timer = 0; }, on: S => S.net.active, obj: S => S.net.animal, at: S => S.net.active ? [S.net.x, S.net.y, 100 * u] : null, diver: { at: 14, to: S => [S.net.x - S.net.dir * 60 * u, S.net.y + 10 * u], stay: 12 }, peak: 0.35 },
    treasure: { waters: allWaters, light: "both", len: 16, need: S => !!S.treasure, start: S => { S.showT = 0; mapT = 8; }, rig: S => { if (S.showT !== undefined) { S.showT += showDt; if (S.showT > 10 && !S.treasure.dug) dig(); } }, on: S => S.showT !== undefined && S.showT < 17,
      at: S => [S.treasure.x, sandY(S.treasure.x) - 40 * u, 100 * u], diver: { at: 8, to: S => [S.treasure.x - 70 * u, sandY(S.treasure.x) - 50 * u], stay: 9 }, peak: 0.75 },
    task: { waters: allWaters, light: "both", len: 12, need: S => S.hidden.length === 3, start: S => { S.showT = 0; }, rig: S => { if (S.showT === undefined) return; S.showT += showDt; S.hidden.forEach((h, i) => { if (!h.found && S.showT > 2 + i * 2) foundHidden(h); }); }, on: S => S.showT !== undefined && S.showT < 12, at: S => [S.hidden[2].x || W / 2, (S.hidden[2].y || H / 2) - 5 * u, 50 * u], peak: 0.55, tempoAt: 0.48 },
    mermaid: { waters: rareWaters("mermaid"), light: "both", len: 40, ...visiting("mermaid"), diver: { at: 14, to: S => S.visitor ? [S.visitor.x + S.visitor.dir * 150 * u, S.visitor.y - 20 * u] : [diver.x, diver.y], stay: 8 } },
    serpent: { waters: rareWaters("serpent"), light: "both", len: 30, start: S => { S.serpent.timer = 0; }, on: S => S.serpent.active, obj: S => S.serpent, at: S => S.serpent.active && S.serpent.hx !== undefined ? [S.serpent.hx - S.serpent.dir * 110 * u, S.serpent.y0, 170 * u] : null },
    kraken: { waters: rareWaters("kraken"), light: "both", len: 19, start: S => { S.kraken.timer = 0; }, on: S => S.kraken.active, obj: S => S.kraken, at: S => S.kraken.eye ? [S.kraken.side < 0 ? W * 0.25 : W * 0.75, H * 0.66, H * 0.36] : null },
    megalodon: { waters: rareWaters("megalodon"), light: "both", len: 50, start: S => { S.megalodon.timer = 0; }, on: S => S.megalodon.active, obj: S => S.megalodon, at: S => S.megalodon.active ? [S.megalodon.x, S.megalodon.y, S.megalodon.size * 0.52] : null, step: 250 },
    leviathan: { waters: rareWaters("leviathan"), light: "both", len: 75, start: S => { S.leviathan.timer = 0; }, on: S => S.leviathan.active, obj: S => S.leviathan, at: S => S.leviathan.active && S.leviathan.eye ? [S.leviathan.eye[0] - S.leviathan.dir * 200 * u, S.leviathan.eye[1], 300 * u] : null, step: 400, peak: 0.3 },
    ghostdiver: { waters: rareWaters("ghostdiver"), light: "both", len: 40, start: S => { S.ghostDiver.x = S.ghostDiver.dir > 0 ? W * 0.35 : W * 0.65; }, on: () => true, obj: S => S.ghostDiver, at: S => [S.ghostDiver.x, S.ghostDiver.cy || S.ghostDiver.y, 70 * u] },
    ghostsub: { waters: rareWaters("ghostsub"), light: "both", len: 40, start: S => { S.ghostSub.x = S.ghostSub.dir > 0 ? W * 0.35 : W * 0.65; }, on: () => true, obj: S => S.ghostSub, at: S => [S.ghostSub.x + S.ghostSub.dir * 40 * u, S.ghostSub.cy || S.ghostSub.y, 130 * u], step: 350 },
    ghost: { waters: rareWaters("ghost"), light: "both", len: 40, start: S => { S.ghost.x = W / 2; }, on: () => true, obj: S => S.ghost, at: S => [S.ghost.x, S.ghost.y + tideDrop() - 60 * u, 270 * u], step: 350 },
    lighthouse: { waters: rareWaters("lighthouse"), light: "both", len: 40, start: () => {}, on: () => true, at: S => [S.lighthouse.x, waveY(S.lighthouse.x) + 70 * u, 110 * u], step: 400 },
    goldpearl: { waters: rareWaters("goldpearl"), light: "both", len: 30, start: S => { S.showT = 0; }, on: S => S.showT === undefined || S.showT < 34, rig: S => { if (S.showT === undefined) return; S.showT += showDt; const g = S.ground.find(x => x.pearl === "gold"); if (g && !S.showClam) S.showClam = g; if (g && S.showT < 20) g.ph = Math.PI * 0.3 + S.showT * 0.02; if (S.showT > 20 && g && g.open > 0.45 && !S.noTap) tapClam(g.x, sandY(g.x) - g.s * 0.35, g); },
      at: S => { const g = S.showClam || S.ground.find(x => x.kind === "clam"); return [g.x, sandY(g.x) - g.s * 0.6, g.s * 2]; }, diver: { at: 18, to: S => { const g = S.ground.find(x => x.kind === "clam"); return [g.x - 80 * u, sandY(g.x) - 60 * u]; }, stay: 9 }, peak: 0.5, tempoAt: 0.66, step: 100 },
    mobydick: { waters: rareWaters("mobydick"), light: "both", len: 60, start: S => { S.moby.timer = 0; }, on: S => S.moby.active, obj: S => S.moby, at: S => S.moby.active ? [S.moby.x, S.moby.y, S.moby.size * 0.55] : null, step: 350 },
    whalefall: { waters: rareWaters("whalefall"), light: "both", len: 40, start: () => {}, on: () => true, at: S => { const g = S.ground.find(x => x.kind === "whalefall"); return [g.x, sandY(g.x) - g.w * 0.08, g.w * 0.6]; }, step: 300 },
  };

  function showMomentSheet(key, part, sheet) {
    const { info, row, text, lens, report, nullCtx, setTop } = sheet, spec = MOMENT_SHOW[key], FPS = 60, MS = 1000 / FPS, home = spec.waters[0], rare = RARE_KEYS.includes(key);
    info.waters = spec.waters; info.home = home;
    activeEvent = () => null; // the same sheet on every day of the year
    const kept = { drawRays, drawSnow, drawKelp, drawMangrove, drawHidden, drawAbyss, staticLayer, drawCaustics, drawTreasureMound, drawCaveRoof, drawStreaks, drawSurface }, flora = [];
    for (const n in FLORA) for (const p of ["live", "top", "lights"]) flora.push([n, p, FLORA[n][p]]);
    let plain = null;
    // only the thing itself, against one colour
    function bare(col) {
      const no = () => {}, f = n => col ? no : kept[n];
      plain = col;
      drawRays = f("drawRays"); drawSnow = f("drawSnow"); drawKelp = f("drawKelp"); drawMangrove = f("drawMangrove"); drawAbyss = f("drawAbyss"); drawCaustics = f("drawCaustics"); drawCaveRoof = f("drawCaveRoof"); drawStreaks = f("drawStreaks");
      drawHidden = key === "task" ? kept.drawHidden : f("drawHidden"); drawTreasureMound = key === "treasure" ? kept.drawTreasureMound : f("drawTreasureMound"); drawSurface = f("drawSurface");
      staticLayer = col ? n => { if (n === "far") { ctx.fillStyle = plain; ctx.fillRect(0, 0, W, H); } } : kept.staticLayer;
      for (const [n, p, fn] of flora) if (fn) FLORA[n][p] = col ? no : fn;
    }
    // ---- an ordinary ocean in this water, with only this moment ----
    const seeds = {}, isWater = (sd, name) => WATERS[waterOfSeed(sd, mulberry32(sd)())].name === name;
    function build(sd) { seed = sd; rng = mulberry32(sd); buildScene(); }
    function seedFor(name) {
      if (seeds[name] !== undefined) return seeds[name];
      const from = name === "wadden" ? WADDEN_SEED : 0, list = RARES_BY_WATER[name] || [], keep = list.slice();
      if (rare) list.splice(0, list.length, key);
      let hit = null;
      for (let i = 1; i < 9000 && hit === null; i++) if (isWater(from + i, name)) { build(from + i); if ((!rare || scene.rares.includes(key)) && (!spec.need || spec.need(scene))) hit = from + i; }
      list.splice(0, list.length, ...keep);
      return seeds[name] = hit;
    }
    const sim = { f: 0 }, clock = {}, timed = (n, fn) => { const a = performance.now(); try { return fn(); } finally { const q = clock[n] = clock[n] || [0, 0]; q[0] += performance.now() - a; q[1]++; } };
    info.klok = clock;
    function world(name, w, h, o = {}) {
      W = w; H = h; u = uFor(W, H); dpr = o.dpr || 1; t = 1.3; danger = null; frameNo = 0; aquarium = null; leaveOut = null; oceanBoost = 1e-12;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      SHINY_N[key] = o.shiny ? 1e-15 : 1e15; // this one always, or never; everything else keeps its own colours
      Math.random = mulberry32(o.chance || spec.chance || 99);
      const sd = timed('zaad', () => seedFor(name));
      if (sd === null) return false;
      const list = RARES_BY_WATER[name] || [], keep = list.slice();
      if (rare) list.splice(0, list.length, key);
      build(sd); list.splice(0, list.length, ...keep);
      info.seeds = Object.assign(info.seeds || {}, { [name]: sd });
      const S = scene;
      fade = 0; pointer.active = pointer.known = false; diverMode = false; diver.still = false; feeding = false; crumbs = []; restMode = false;
      // the others wait
      for (const m of [S.storm, S.bait, S.bloom, S.glowtide, S.hatch, S.serpent, S.megalodon, S.eels, S.quake, S.march, S.aurora, S.moby, S.net, S.whirl, S.sardines, S.meteor, S.eclipse, S.leviathan, S.kraken, S.giant, S.flyers]) if (m) m.timer = 1e9;
      S.visitorTimer = S.boatTimer = S.gullTimer = S.turnTimer = S.currentTimer = S.spawnTimer = 1e9; S.forceVisitor = null;
      for (const g of S.ground) if (g.kind === "volcano") g.timer = 1e9;
      if (o.season) S.season = o.season;
      // the middle of the moment lies at noon or at midnight
      const lead = spec.lead || 2; sim.lead = lead; sim.f = 0; sim.o = o; sim.gone = false;
      S.dayOffset = (o.night ? 0.5 : 0) - (t + lead + (key === "leviathan" ? 20 : spec.len / 2)) / 160;
      if (o.bare) {
        S.species = key === "spawning" ? S.species.slice(0, 1) : []; S.jellies = []; S.snow = []; S.kelpBack = []; S.kelpFront = []; S.floes = []; if (key !== "task") S.hidden = [];
        for (const n of ["crabs", "starfish", "urchins", "slugs", "hermits", "squids", "combs", "penguins", "otters", "lobsters", "cassio", "isopods", "fauna", "sargassum", "seahorses"]) if (S[n]) S[n] = [];
        for (const n of ["octopus", "ray", "mantis", "angler", "archer", "puffer", "seal", "station", "parrot", "boxfish", "pistol", "frogfish", "spider", "lionfish", "cuttle", "nautilus", "dragon", "cave"]) if (n in S) S[n] = null;
        S.ground = S.ground.filter(g => ({ eruption: ["volcano"], coralspawn: ["coral"], whalefall: ["whalefall"], goldpearl: ["clam"] }[key] || []).includes(g.kind));
        S.canyon = null; S.season = "zomer"; vignette = "rgba(0,0,0,0)"; S.dayOffset = -(t + 20) / 160;
      }
      bare(o.bare || null);
      return true;
    }
    function tick(target) {
      const S = scene, keep = ctx, o = sim.o, fps = FPS / (o.slow || 1); showDt = 1 / fps; const sec = sim.f / fps;
      if (sim.f === Math.round(sim.lead * fps)) { busyUntil = 0; spec.start(S); }
      if (o.bare) S.dayOffset = -t / 160;
      if (spec.rig) spec.rig(S);
      const D = spec.diver;
      if (D && !o.noDiver) {
        const a = sim.lead + D.at;
        if (!sim.dived && sec >= a) { diverMode = true; diver.still = true; const [x, y] = D.to(S); diver.x = x - (x > W / 2 ? 1 : -1) * 120 * u; diver.y = y - 60 * u; diver.vx = diver.vy = 0; diver.heading = 0; diver.roll = 1; sim.dived = true; }
        if (diverMode && sec < a + 2) { const [x, y] = D.to(S), q = 0.05; diver.x += (x - diver.x) * q; diver.y += (y - diver.y) * q; }
        if (diverMode && sec > a + D.stay) diverMode = false;
      }
      const v = spec.lucky && spec.lucky(S);
      if (target) ctx = target;
      const go = () => { try { step(MS * (o.slow || 1)); } finally { ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1; ctx.shadowBlur = 0; ctx = keep; } };
      timed(target === nullCtx ? 'niets' : 'beeld', () => v ? lucky(v, go) : go());
      sim.f++;
      return sim.f > sim.lead * fps && spec.on(S);
    }
    const begin = (...a) => { sim.dived = false; return timed('wereld', () => world(...a)); };
    const canvasOf = (w, h) => { const c = document.createElement("canvas"); c.width = Math.round(w); c.height = Math.round(h); return c; };
    // the whole screen, one frame
    function full() { const c = canvasOf(W * dpr, H * dpr); sim.on = tick(c.getContext("2d")); return c; }
    // a part of the screen, as sharp as dpr
    function close(at, w = 500, h = 380) { const [x, y] = at, g = lens(w, h, x, y, dpr); tick(g); return g.canvasOf; }
    const sharp = (r, h = 380) => Math.max(1, Math.min(5, h / 2 / r)), secs = f => ((f - sim.lead * FPS) / FPS).toFixed(1) + " s";
    // ---- first pass: when does it begin and end? With "look" also: how much does the picture change, frame by frame ----
    function course(name, w, h, o, look) {
      if (!begin(name, w, h, look ? { ...o, dpr: 0.125 } : o)) return null;
      const cap = Math.min(170, spec.len + (spec.lead || 2) + 30) * FPS, B = 8, jumps = [], light = [], cw = canvas.width, ch = canvas.height, c = canvasOf(cw, ch), g = c.getContext("2d", { willReadFrequently: true });
      const after = (spec.after || 2) * FPS, always = rare && spec.on(scene) && spec.start.length === 0 || ["ghostdiver", "ghostsub", "ghost", "lighthouse", "whalefall"].includes(key);
      let a = null, b = null, prev = null;
      for (let f = 0; f < cap; f++) {
        const on = tick(look ? g : nullCtx);
        if (on && a === null) a = f;
        if (on) b = f;
        if (look) {
          const d = g.getImageData(0, 0, cw, ch).data, nx = Math.floor(cw / B), ny = Math.floor(ch / B), sum = new Float32Array(nx * ny);
          let all = 0;
          for (let y = 0; y < ny * B; y++) for (let x = 0; x < nx * B; x++) { const i = (y * cw + x) * 4, l = d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11; sum[Math.floor(y / B) * nx + Math.floor(x / B)] += l / 64; all += l; }
          light.push(all / (nx * ny * 64));
          if (prev && f > 20) { let top = 0, where = 0; for (let i = 0; i < sum.length; i++) { const q = Math.abs(sum[i] - prev[i]); if (q > top) { top = q; where = i; } } jumps.push([top, f, (where % nx + 0.5) * B / 0.125, (Math.floor(where / nx) + 0.5) * B / 0.125]); }
          prev = sum;
        }
        if (a !== null && (always ? f > a + 40 * FPS : f > b + after)) break;
      }
      if (a === null) return null;
      if (look) {
        const all = jumps.map(j => j[0]).sort((x, y) => x - y); info.gewoon = +all[Math.floor(all.length / 2)].toFixed(2);
        const best = []; for (const j of jumps.slice().sort((x, y) => y[0] - x[0])) { if (best.length < 4 && best.every(q => Math.abs(q[1] - j[1]) > 20)) best.push(j); }
        info.sprongen = best.map(j => ({ sprong: +j[0].toFixed(1), beeld: j[1], sec: +((j[1] - sim.lead * FPS) / FPS).toFixed(2), x: Math.round(j[2]), y: Math.round(j[3]) }));
        // flashes: how often the light of the whole picture goes up by a clear step within a second
        let most = 0; const ups = []; for (let i = 6; i < light.length; i++) if (light[i] - light[i - 6] > 6 && (!ups.length || i - ups[ups.length - 1] > 8)) ups.push(i);
        for (const q of ups) most = Math.max(most, ups.filter(z => z >= q && z < q + FPS).length);
        info.flitsen = { totaal: ups.length, perSeconde: most }; info.licht = [Math.min(...light), Math.max(...light)].map(v => +v.toFixed(1));
      }
      return { a, b, end: b + after };
    }
    const lights = spec.light === "both" ? [false, true] : [true];
    // twelve moments of the whole course
    const stages = (c, n = 12) => { const len = c.b - c.a, list = [Math.max(1, c.a - 40), c.a + 12]; for (let i = 1; i <= n - 5; i++) list.push(Math.round(c.a + len * i / (n - 4))); return [...list, Math.max(c.a + 13, c.b - 12), c.b + 30, c.end].slice(0, n).sort((a, b) => a - b).filter((f, i, all) => f !== all[i - 1]); };
    function strip(title, name, w, h, o, c, cw, ch, frames) {
      if (!begin(name, w, h, o)) return;
      const cells = [], want = new Set(frames), last = Math.max(...frames);
      for (let f = 0; f <= last; f++) if (want.has(f)) { const label = secs(f); cells.push({ c: full(), label }); } else tick(nullCtx);
      row(title, cells, cw, ch);
    }
    text(`${NAMES[key]} (${key}) · ${part} · wateren: ${spec.waters.join(", ")}`, 6, 22, 20); setTop(28);
    const night = spec.light === "night";

    if (part === "verloop") {
      const c = course(home, 1440, 900, { night }, true);
      if (!c) { info.errors.push("het moment begint niet"); report(); return; }
      info.duur = +((c.b - c.a) / FPS).toFixed(1);
      strip(`${home}, computer, ${night ? "nacht" : "dag"}: duurt ${info.duur} s`, home, 1440, 900, { night, dpr: 0.7 }, c, 500, 313, stages(c));
      if (lights.length > 1) { const cn = course(home, 1440, 900, { night: true }); if (cn) strip(`${home}, computer, nacht`, home, 1440, 900, { night: true, dpr: 0.7 }, cn, 500, 313, stages(cn, 12).filter((_, i) => i % 2 === 1)); }
      for (const j of (info.sprongen || []).slice(0, 2)) if (j.sprong > 5 && j.sprong > info.gewoon * 3) {
        begin(home, 1440, 900, { night }); const cells = [];
        for (let f = 0; f <= j.beeld + 2; f++) if (f >= j.beeld - 3) cells.push({ c: close([j.x, j.y], 372, 280), label: `beeld ${f}` }); else tick(nullCtx);
        row(`grote verandering tussen twee beelden: ${j.sprong} (gewoon ${info.gewoon}) bij ${j.sec} s`, cells, 250, 188);
      }
    } else if (part === "telefoon") {
      for (const [w, h, name, cw, ch] of [[390, 844, "telefoon", 250, 536], [844, 390, "liggend", 500, 231]]) {
        const c = course(home, w, h, { night });
        if (!c) { info.notes.push(`${name}: begint niet`); continue; }
        strip(`${home}, ${name}, ${night ? "nacht" : "dag"}`, home, w, h, { night, dpr: 1.4 }, c, cw, ch, stages(c));
      }
    } else if (part === "tempo") {
      const c = course(home, 1440, 900, { night });
      if (!c) { info.errors.push("het moment begint niet"); report(); return; }
      const step0 = spec.step || 150, every = Math.max(1, Math.round(step0 / MS)), mid = Math.round(c.a + (c.b - c.a) * (spec.tempoAt !== undefined ? spec.tempoAt : spec.peak || 0.45));
      begin(home, 1440, 900, { night }); let spot0 = null, r = 100;
      for (let f = 0; f < mid; f++) tick(nullCtx);
      spot0 = spec.at(scene) || midWater(); r = spot0[2];
      const z = sharp(r, 372);
      begin(home, 1440, 900, { night, dpr: z }); let cells = [], where = null;
      for (let f = 0; f <= mid + 14 * every; f++) if (f >= mid && (f - mid) % every === 0) { where = spec.at(scene) || where || spot0; cells.push({ c: close(where, 496, 372), label: secs(f) }); } else tick(nullCtx);
      row(`elke ${Math.round(every * MS)} ms, ${z.toFixed(1)}× vergroot (het beeld volgt)`, cells, 500, 376);
      // the beginning, close by
      begin(home, 1440, 900, { night, dpr: 1 }); cells = []; where = null; const from = c.a - 6, gap = Math.max(3, Math.round(Math.min(150, (c.b - c.a) * 0.12) / 11));
      for (let f = 0; f <= from + 11 * gap; f++) if (f >= from && (f - from) % gap === 0) cells.push({ c: full(), label: secs(f) }); else tick(nullCtx);
      row(`het begin, elke ${Math.round(gap * MS)} ms`, cells, 375, 235);
    } else if (part === "detail") {
      const cells = [], c = course(home, 1440, 900, { night });
      if (!c) { info.errors.push("het moment begint niet"); report(); return; }
      const mid = Math.round(c.a + (c.b - c.a) * (spec.peak || 0.45)), shinyToo = SHINY_KEYS.includes(key);
      const look = (o, label, w = 750, h = 520, wait = mid) => {
        begin(home, 1440, 900, { ...o }); for (let f = 0; f < wait; f++) tick(nullCtx);
        const p = spec.at(scene); if (!p) { info.notes.push(`niet te zien: ${label}`); return; }
        const z = sharp(p[2], h); begin(home, 1440, 900, { ...o, dpr: z }); for (let f = 0; f < wait; f++) tick(nullCtx);
        cells.push({ c: close(spec.at(scene) || p, w, h), label: `${label} (${z.toFixed(1)}×)` });
      };
      for (const n of lights) look({ night: n }, n ? "nacht" : "dag");
      if (shinyToo) for (const n of lights) look({ night: n, shiny: true }, `shiny, ${n ? "nacht" : "dag"}`);
      if (spec.diver) look({ night }, "met de duiker", 750, 520, Math.round((sim.lead + spec.diver.at + 2.4) * FPS));
      const figure = !["storm", "glowtide", "meteor", "eclipse", "aurora", "quake", "lighthouse"].includes(key);
      if (figure) { look({ bare: "#dfe9ec" }, "effen licht"); look({ bare: "#10283a" }, "effen donker"); if (shinyToo) look({ bare: "#10283a", shiny: true }, "shiny, effen donker"); }
      row("van dichtbij", cells, 750, 520);
      // the whole screen with a shiny one: the window above cuts off large shinies that go through a spare layer
      if (shinyToo) { const all = []; for (const n of lights) { begin(home, 1440, 900, { night: n, shiny: true, dpr: 1 }); for (let f = 0; f < mid; f++) tick(nullCtx); all.push({ c: full(), label: `shiny, ${n ? "nacht" : "dag"}` }); } row("hele scherm, shiny", all, 750, 469); }
      // turning round (only a shiny does, or what lives here)
      if (spec.obj && shinyToo) {
        begin(home, 1440, 900, { bare: "#7fa3b5", shiny: true }); let d0, flip = null;
        for (let f = 0; f < 75 * FPS && flip === null; f++) { tick(nullCtx); const q = spec.obj(scene); if (q) { if (d0 && q.dir !== d0) flip = f; d0 = q.dir; } }
        if (flip !== null) {
          begin(home, 1440, 900, { bare: "#7fa3b5", shiny: true }); const turn = []; for (let f = 0; f <= flip + 40; f++) if ([-3, 2, 5, 9, 15, 30].includes(f - flip)) turn.push({ c: close(spec.at(scene) || midWater(), 500, 380), label: `${f - flip}` }); else tick(nullCtx);
          row("omdraaien", turn, 250, 190);
        }
      }
      if (key === "ghostnet") {
        const nets = []; for (const an of NET_ANIMALS) { begin(home, 1440, 900, { bare: "#7fa3b5", dpr: 2.2, noDiver: true }); for (let f = 0; f < 900; f++) { if (f === 180) { const N = scene.net, F = FAUNA[an]; N.key = N.animal.key = an; N.animal.s = (F.size[0] + F.size[1]) / 2 * u; N.w = Math.max(120 * u, N.animal.s * 1.8); N.h = Math.max(76 * u, N.animal.s); } tick(nullCtx); } nets.push({ c: close(spec.at(scene), 500, 380), label: an }); }
        row("elk dier dat vast kan zitten", nets, 250, 190);
      }
      const pics = [["logboek", renderThumb(key, true, 4)]]; if (shinyToo) pics.push(["shiny", renderThumb("shiny:" + key, true, 4)]); pics.push(["nog niet gevonden", renderThumb(key, false, 4)]);
      info.plaatjes = pics.map(([label, url]) => ({ label, url })); // shown as pictures, they load on their own
      const box = document.createElement("div"); box.style.cssText = "display:flex;gap:8px;padding:6px;width:1488px;font:15px sans-serif;background:#fff;color:#111";
      box.innerHTML = info.plaatjes.map(p => `<figure style="margin:0"><img src="${p.url}" style="width:400px;height:280px;display:block"><figcaption>${p.label}</figcaption></figure>`).join(""); delete info.plaatjes;
      sheet.after(box);
    } else if (["wateren", "staand", "liggend"].includes(part)) {
      const [w, h, form, cw, ch] = { wateren: [1440, 900, "computer", 500, 313], staand: [390, 844, "telefoon", 250, 536], liggend: [844, 390, "liggend", 500, 231] }[part], cells = [];
      for (const name of spec.waters) {
        try {
          // in steps of a thirtieth of a second, up to the high point: enough for one picture of every water
          if (!begin(name, w, h, { night, dpr: form === "computer" ? 0.7 : 1.4, slow: 2 })) { info.notes.push(`${name} (${form}): geen oceaan`); continue; }
          const kept = [], hop = Math.max(3, Math.round(spec.len / 4)), len = spec.len;
          let from = null, mid = 1e9;
          for (let f = 0; f < 60 * 30 && f <= mid; f++) {
            const c = from !== null && (f % hop === 0 || f === mid) ? full() : null, on = c ? sim.on : tick(nullCtx);
            if (on && from === null) { from = f; mid = Math.round(f + len * 30 * (spec.peak || 0.45)); }
            if (c && on) kept.push([f, c]);
            if (from !== null && !on) break;
          }
          if (!kept.length) { info.notes.push(`${name} (${form}): begint niet`); continue; }
          cells.push({ c: kept.sort((p, q) => Math.abs(p[0] - mid) - Math.abs(q[0] - mid))[0][1], label: name });
        } catch (e) { info.errors.push(`${name} ${form}: ${e.message} ${(e.stack || "").split("\n")[1]}`); }
      }
      row(`hoogtepunt per water, ${form}, ${night ? "nacht" : "dag"}`, cells, cw, ch);
    } else if (part === "tijd") {
      info.ms = {};
      for (const [w, h, d, form] of [[1440, 900, 1, "computer"], [390, 844, 2, "telefoon"]]) {
        const c = course(home, w, h, { night }), mid = Math.round(c.a + (c.b - c.a) * (spec.peak || 0.45)), best = [1e9, 1e9];
        for (let r = 0; r < 3; r++) for (const off of [0, 1]) {
          begin(home, w, h, { night, dpr: d }); const g = canvasOf(W * d, H * d).getContext("2d"), startAt = spec.start;
          if (off) spec.start = () => {}; try { for (let f = 0; f < mid; f++) tick(nullCtx); const a = performance.now(); for (let f = 0; f < 60; f++) { tick(g); if (f % 10 === 9) g.getImageData(0, 0, 1, 1); } best[off] = Math.min(best[off], (performance.now() - a) / 60); } finally { spec.start = startAt; }
        }
        info.ms[form] = best.map(v => +v.toFixed(2)); // with the moment, and the same ocean without it
      }
    }
    report();
  }

  function showMotionSheet(key, mode) {
    const PW = 1500, PH = 1500, FPS = 60, MS = 1000 / FPS;
    const el = document.createElement("div");
    el.id = "bewegingsblad"; el.style.cssText = "position:absolute;left:0;top:0;z-index:99;background:#fff";
    document.body.appendChild(el);
    const info = { key, errors: [], events: [], notes: [] };
    const report = () => { const p = document.createElement("pre"); p.id = "motiondata"; p.style.display = "none"; p.textContent = JSON.stringify(info); el.appendChild(p); };
    if (!ANIMALS[key] && !MOMENT_SHOW[key]) { info.errors.push("onbekend dier"); report(); return; }
    seen = toast = flushDiscoveries = flushMinis = audioTick = updateClock = checkQuality = checkWatch = watchDanger = () => {};
    describeScene = () => {}; if (!MOMENT_SHOW[key]) updateSpawning = () => {};

    // ---- the sheet itself: pages of 1500 by 1500, filled row by row ----
    let page = null, py = 0;
    const newPage = () => { page = document.createElement("canvas"); page.width = PW; page.height = PH; page.style.cssText = `display:block;position:static;width:${PW}px;height:${PH}px;max-width:none`; el.appendChild(page); const g = page.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, PW, PH); py = 0; return g; };
    let G = newPage();
    const text = (s, x, y, size = 15, col = "#111") => { G.fillStyle = col; G.font = `${size}px sans-serif`; G.fillText(s, x, y); };
    const LIGHT = "#dfe9ec", DARK = "#10283a";
    // a row of cells { c: canvas, label, bg }
    function row(title, cells, w, h) {
      const per = Math.floor(PW / w);
      for (let i = 0; i < cells.length; i += per) {
        if (py + h + 22 > PH) G = newPage();
        text(i ? title + " (vervolg)" : title, 6, py + 16);
        cells.slice(i, i + per).forEach((cell, j) => {
          const x = j * w, y = py + 21;
          G.fillStyle = cell.bg || LIGHT; G.fillRect(x + 1, y, w - 2, h - 2);
          if (cell.bright) G.filter = "brightness(2.4)";
          if (cell.c) { const q = Math.min((w - 2) / cell.c.width, (h - 2) / cell.c.height), dw = cell.c.width * q, dh = cell.c.height * q; G.drawImage(cell.c, x + 1 + (w - 2 - dw) / 2, y + (h - 2 - dh) / 2, dw, dh); }
          G.filter = "none";
          if (cell.label) { G.font = "12px sans-serif"; const tw = G.measureText(cell.label).width; G.fillStyle = "rgba(255,255,255,0.75)"; G.fillRect(x + 3, y + 3, tw + 6, 15); text(cell.label, x + 6, y + 15, 12, "#222"); }
        });
        py += h + 22;
      }
    }

    if (MOMENT_SHOW[key]) {
      // draws nothing, but knows its place and its alpha; what is made with it (a gradient that is kept) also works on a real one
      const real = document.createElement("canvas").getContext("2d"), nullCtx = {}; real.canvas.width = real.canvas.height = 1;
      for (const k in real) nullCtx[k] = typeof real[k] !== "function" ? real[k] : /^(create|get|measure|is|save|restore|scale|rotate|translate|transform|setTransform|resetTransform)/.test(k) ? real[k].bind(real) : () => {};
      Object.defineProperty(nullCtx, "globalAlpha", { get: () => real.globalAlpha, set: v => { real.globalAlpha = v; } });
      try { showMomentSheet(key, (mode || "-verloop").slice(1), { info, row, text, lens, nullCtx, setTop: y => { py = y; }, after: b => { el.appendChild(b); info.extra = 1; }, report: () => { info.pages = el.querySelectorAll("canvas").length + (info.extra || 0); report(); } }); }
      catch (e) { info.errors.push(`${e.message} ${(e.stack || "").split("\n").slice(1, 3).join(" ")}`); report(); }
      return;
    }

    // ---- the world: an aquarium with one animal ----
    const wi = name => WATERS.findIndex(w => w.name === name);
    const WITH = { clown: ["anemone"], grouper: ["cleaners", "coral"], cleaners: ["coral"], moray: ["wreck"], mimic: ["chest"] };
    const TILES = { fish: 1, lantern: 1 };
    const waters = WATERS.filter(w => key === "fish" || (key === "jelly" && w.jelly) || (w.life && w.life[key] > 0) || (w.props && w.props[key] > 0) || (w.visitors || []).includes(key)
      || (key === "clown" && w.name === "rif") || (key === "mimic" && w.props.chest > 0) || (key === "giant" && w.giantSquid) || (key === "grouper" && w.life.cleaners > 0) || (key === "flyingfish" && w.surface && !w.ice)).map(w => w.name);
    const chanceIn = n => { const w = WATERS[wi(n)]; return (w.life && w.life[key]) || (w.props && w.props[key]) || (w.visitors || []).filter(k => k === key).length || 0; };
    const home = waters.slice().sort((a, b) => chanceIn(b) - chanceIn(a))[0] || "rif";
    info.waters = waters; info.home = home;
    const real = { rnd: Math.random, drawRays, drawSnow, drawKelp, drawMangrove, drawHidden, drawAbyss, staticLayer, drawCaustics, drawTreasureMound, drawSurface, drawCaveRoof, drawMoon, drawLights, drawGlowtide, drawAurora, drawWave6Sky, drawMap, drawSargassum, drawStreaks, updateAndDrawFlyers };
    const nothing = () => {}, plants = {};
    function bare(on) {
      const f = n => on ? nothing : real[n];
      drawRays = f("drawRays"); drawSnow = f("drawSnow"); drawKelp = f("drawKelp"); drawMangrove = f("drawMangrove"); drawHidden = f("drawHidden"); drawAbyss = f("drawAbyss");
      staticLayer = f("staticLayer"); drawCaustics = f("drawCaustics"); drawTreasureMound = f("drawTreasureMound"); drawCaveRoof = f("drawCaveRoof"); drawMoon = f("drawMoon");
      drawLights = key === "comb" ? real.drawLights : f("drawLights"); drawGlowtide = f("drawGlowtide"); drawAurora = f("drawAurora"); drawWave6Sky = f("drawWave6Sky"); drawMap = f("drawMap"); drawStreaks = f("drawStreaks");
      drawSargassum = key === "sargassumfish" && on ? real.drawSargassum : f("drawSargassum");
      drawSurface = on && key !== "otters" ? nothing : real.drawSurface;
      for (const n in FLORA) for (const part of ["live", "top", "lights"]) {
        const keep = plants[n + part] || (plants[n + part] = [FLORA[n][part]]);
        if (keep[0]) FLORA[n][part] = on ? nothing : keep[0];
      }
    }
    // builds the ocean and finds the animal: { obj, get, r }
    function world(water0, w, h, o = {}) {
      W = w; H = h; u = uFor(W, H); dpr = o.dpr || 1; seed = o.seed || 7; t = 1.3; danger = null; frameNo = 0;
      canvas.width = W * dpr; canvas.height = H * dpr;
      Math.random = mulberry32(o.chance || 99); rng = mulberry32(seed);
      aquarium = { water: wi(water0), set: new Set([key, ...(WITH[key] || [])]), shiny: true };
      buildScene(); fade = 0; pointer.active = false; diverMode = false; feeding = false; crumbs = [];
      const S = scene; S.season = "zomer"; S.boatTimer = S.gullTimer = S.turnTimer = 1e9; S.currentTimer = 1e9; S.dayOffset = (o.night ? 0.5 : 0) - t / 160;
      let e = S.shinies.find(x => x.key === key), at = null;
      if (VISITOR_DRAW[key]) {
        S.visitorPool = [key]; S.visitor = null; S.visitorTimer = 1e9; S.forceVisitor = key; spawnVisitor(); const v = S.visitor;
        if (v.pod) { v.pod = v.pod.slice(0, o.scene ? 3 : 1); v.pod.forEach(d => { d.dx *= 0.6; }); if (!o.scene) { v.pod[0].dx = 0; v.pod[0].dy = 0; } }
        v.dir = 1; v.x = o.vx !== undefined ? o.vx * W : W * 0.08; delete v.shiny; if (o.noBreath) v.breathAt = undefined; else if (v.breathAt === undefined && BREATHERS[key] !== undefined) v.breathAt = 0.3;
        at = { obj: v, r: v.size * 0.36, get: () => v.pod ? [v.x + v.pod[0].dx * v.dir, v.y + v.yOff] : [v.x, v.y + v.yOff] };
      } else if (key === "flyingfish" && S.flyers) {
        // a school of flying fish, on its way to the jump
        const F = S.flyers; F.enabled = true; F.timer = 0; updateAndDrawFlyers(1, 1);
        if (F.fish.length) { const f = F.fish[0]; if (!o.scene) F.fish = [f]; f.dir = 1; f.x = W * 0.02; f.launchX = W * (o.scene ? 0.1 : 0.3); at = { obj: f, get: () => [f.x, f.y], r: f.s, here: () => F.fish.includes(f) }; }
      }
      if (key === "giant") {
        // the giant squid comes past now and then
        const g = S.giant; g.enabled = true; Object.assign(g, { active: true, rolled: true, dir: 1, L: 460 * u, x: o.vx !== undefined ? o.vx * W : W * 0.1, y: H * 0.45, y0: H * 0.45, ph: 0 });
        at = { obj: g, get: () => [g.x, g.y], r: g.L * 0.36, here: () => g.active };
      } else if (key === "mimic") {
        // it sits in a treasure chest, dressed up as gold, and flees after a while
        const g = S.ground.find(x => x.kind === "chest");
        if (g) { g.x = W * 0.3; g.mimic = g.opened = g.revealed = true; g.open = 1; startMimic(g); const m = g.mim; m.dir = 1; m.t = o.scene ? 9 : 6; at = { obj: m, get: () => [m.x, m.y], r: m.s * 1.2, here: () => m.state !== "gone" }; }
      }
      if (key === "otters" && S.otters.length) { S.otters[0].shell = true; if (S.otters[1]) S.otters[1].shell = false; }
      if (!at && e) at = { obj: e.obj, get: e.get, r: e.r };
      if (!at) { const g = S.ground.find(x => x.kind === key); if (g) at = { obj: g, get: () => [g.x, sandY(g.x) - 25 * u], r: (g.w || 80 * u) * 0.35 }; }
      // only the shiny scheme that was asked for
      for (const x of S.shinies) if (x.obj) delete x.obj.shiny;
      if (VISITOR_DRAW[key] && o.shiny) { if (S.visitor.pod) S.visitor.pod.forEach(d => { d.shiny = key; }); else S.visitor.shiny = key; }
      else if (o.shiny && at) at.obj.shiny = key;
      S.shinies = [];
      if (!o.scene) {
        if (!TILES[key]) S.species = []; else S.species = S.species.filter(sp => sp.fish.includes(at && at.obj));
        if (key !== "jelly") S.jellies = [];
        S.snow = []; S.kelpBack = []; S.kelpFront = []; S.hidden = []; S.floes = o.floes ? S.floes : key === "polarbear" || key === "leopardseal" ? S.floes : [];
        for (const sp of S.species) sp.fish = [at.obj];
        // one animal at a time: the others of its kind go
        if (at) for (const k in S) if (Array.isArray(S[k]) && S[k].includes(at.obj)) S[k] = [at.obj];
        for (const g of S.ground) if (STATIC.has(g.kind)) g.live = true;
      }
      return at;
    }
    const sim = { frame: 0 };
    function tick(target, dtMs = MS) {
      const S = scene, keep = ctx;
      busyUntil = t + 100; S.visitorTimer = 1e9; fade = 0;
      if (target) ctx = target;
      if (sim.bare) { bgGrad = vignette = "rgba(0,0,0,0)"; bubbles = []; S.snow = []; }
      try { step(dtMs); } finally { ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1; ctx.shadowBlur = 0; ctx = keep; }
      if (sim.bare) S.dayOffset = (sim.night ? 0.5 : 0) - t / 160;
      sim.frame++;
    }
    // a small canvas that shows the world around (cx, cy), z times enlarged. The game itself sees no difference.
    function lens(w, h, cx, cy, z, often) {
      const c = document.createElement("canvas"); c.width = Math.ceil(w); c.height = Math.ceil(h);
      const g = c.getContext("2d", { willReadFrequently: !!often }), P0 = CanvasRenderingContext2D.prototype, ox = w / 2 - cx * z, oy = h / 2 - cy * z;
      g.setTransform = (a, b, cc, d, e, f) => typeof a === "object" ? P0.setTransform.call(g, a.a, a.b, a.c, a.d, a.e + ox, a.f + oy) : P0.setTransform.call(g, a, b, cc, d, e + ox, f + oy);
      g.getTransform = () => { const m = P0.getTransform.call(g); m.e -= ox; m.f -= oy; return m; };
      g.canvasOf = c;
      return g;
    }
    const nullCtx = (() => { const g = document.createElement("canvas").getContext("2d"); g.canvas.width = g.canvas.height = 1; return g; })();
    // one frame, drawn enlarged
    function shot(at, F, w, h) {
      const [x, y] = at.get(), g = lens(w, h, x + F.dx, y + F.dy, F.z);
      const was = dpr; dpr = F.z; try { tick(g); } finally { dpr = was; }
      return g.canvasOf;
    }
    function maskOf(at, half, N) {
      const [x, y] = at.get(), z = N / (2 * half), g = lens(N, N, x, y, z, true);
      const was = dpr, kc = crumbs, kd = dust, kr = ripples; dpr = z; crumbs = []; dust = []; ripples = [];
      try { tick(g); } finally { dpr = was; crumbs = kc.concat(crumbs); dust = kd; ripples = kr; }
      const d = CanvasRenderingContext2D.prototype.getImageData.call(g, 0, 0, N, N).data, m = new Uint8Array(N * N);
      for (let i = 0; i < N * N; i++) m[i] = d[i * 4 + 3] > (key === "comb" ? 20 : 110) ? 1 : 0; // the comb jelly is nearly see-through
      return m;
    }
    function boxOf(m, N) {
      let x0 = N, y0 = N, x1 = -1, y1 = -1, n = 0;
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (m[y * N + x]) { n++; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      return n ? { x0, y0, x1: x1 + 1, y1: y1 + 1, n } : null;
    }
    // the pieces of a silhouette that do not touch the biggest one, in pixels
    function loose(m, N) {
      const seenPx = new Uint8Array(N * N), sizes = [];
      for (let i = 0; i < N * N; i++) {
        if (!m[i] || seenPx[i]) continue;
        const st = [i]; seenPx[i] = 1; let n = 0;
        while (st.length) { const p = st.pop(); n++; const px = p % N; for (const q of [p - 1, p + 1, p - N, p + N, p - N - 1, p - N + 1, p + N - 1, p + N + 1]) if (q >= 0 && q < N * N && Math.abs(q % N - px) <= 1 && m[q] && !seenPx[q]) { seenPx[q] = 1; st.push(q); } }
        sizes.push(n);
      }
      sizes.sort((a, b) => b - a);
      return sizes.slice(1).filter(n => n > 2);
    }
    const SKIP = new Set(["x", "y", "cy", "cx", "ph", "s", "tx", "ty", "vx", "vy", "turn", "size", "timer", "clock", "habT", "band", "lift", "air", "dusk", "nook", "seed", "home", "bed", "low", "shinyBase", "speed", "pace", "key", "type", "color", "hue", "nap", "alarm", "upX", "stone", "goY", "vxx", "sc", "dir", "face"]);
    const DAY = 78 * FPS, POKE = 62 * FPS, NIGHTLEN = 34 * FPS;
    function stimulus(at, f) {
      // the diver comes up close, and leaves again
      if (f === POKE) { const [x, y] = at.get(); diverMode = true; diver.still = true; diver.x = x + (x > W / 2 ? -1 : 1) * 70 * u; diver.y = Math.max(waveY(x) + 30 * u, y - 10 * u); diver.vx = diver.vy = 0; }
      if (f >= POKE && f < POKE + 300) { diver.vx = diver.vy = 0; }
      if (f === POKE + 300) { diverMode = false; diver.still = false; }
    }
    updateAndDrawDiver = (keepIt => k => { if (!sim.bare) keepIt(k); })(updateAndDrawDiver);

    // ---- first pass: watch without drawing, and write down when something happens ----
    function start(o) { sim.frame = 0; sim.bare = true; sim.night = !!o.night; bare(true); return world(home, 1440, 900, o); }
    let at;
    try { at = start({}); } catch (e) { info.errors.push("opbouw: " + e.message + " " + (e.stack || "").split("\n")[1]); report(); return; }
    if (!at) { info.errors.push("dier niet gevonden in de oceaan"); report(); return; }
    const visiting = !!VISITOR_DRAW[key];
    if (mode === "-tijd") {
      // how long one drawing takes: the same frames, with and without this animal in the picture
      const F = { z: 2 }, run = () => { const [x, y] = at.get(), g = lens(900, 700, x, y, F.z), a = performance.now(); dpr = F.z; for (let i = 0; i < 400; i++) { tick(g); if (i % 40 === 0) CanvasRenderingContext2D.prototype.getImageData.call(g, 0, 0, 1, 1); } dpr = 1; return (performance.now() - a) / 400; };
      const list = []; for (let i = 0; i < 5; i++) { at = start({ noBreath: true, vx: 0.4 }); list.push(run()); }
      info.ms = Math.min(...list); report(); return;
    }
    const half = Math.max(at.r * 3.1, 30 * u), N = 150;
    const U = { x0: 0, y0: 0, x1: 0, y1: 0 }, wide = [], sides = [], events = [], values = {}, first = {};
    const lastStr = {}; let wasWet = false, phase0, ph0 = at.obj.ph, turnAt = null, dir0 = at.obj.dir;
    const len = visiting ? Math.min(DAY, 60 * FPS) : DAY;
    let gone = null, prev = null, jumps = [], looseMax = { n: 0 }, area = 0;
    for (let f = 0; f < len; f++) {
      stimulus(at, f);
      if ((visiting && scene.visitor !== at.obj) || (at.here && !at.here())) { gone = f; break; }
      const before = at.get(), look = f % 5 === 0 || f % 5 === 1, facing = f > 30 && (at.obj.turn === undefined || Math.abs(at.obj.turn) > 0.985);
      try { if (look) {
        const m = maskOf(at, half, N), b = boxOf(m, N), k = 2 * half / N;
        if (b) {
          area = Math.max(area, b.n);
          if (f % 5 === 0) {
            sides.push([b.x0 * k - half, b.y0 * k - half, b.x1 * k - half, b.y1 * k - half]);
            if (facing) wide.push([f, b.x1 - b.x0, b.y1 - b.y0, b.y0, b.y1]);
            const l = loose(m, N); if (l.length && l[0] / b.n > looseMax.n) looseMax = { n: l[0] / b.n, f, parts: l.length };
          } else if (prev) { let d = 0; for (let i = 0; i < N * N; i++) d += m[i] !== prev[i]; if (facing && f > 40) jumps.push([d / Math.max(1, b.n), f]); }
        }
        prev = m;
      } else tick(nullCtx); } catch (e) { info.errors.push(`beeld ${f}: ${e.message} ${(e.stack || "").split("\n")[1]}`); break; }
      const o = at.obj, after = at.get();
      if (f > 3 && Math.hypot(after[0] - before[0], after[1] - before[1]) > 14 * u) info.notes.push(`plaats verspringt ${Math.round(Math.hypot(after[0] - before[0], after[1] - before[1]) / u)}u bij beeld ${f}`);
      if (f === 120) phase0 = o.ph; if (f === 240 && o.ph !== undefined && phase0 !== undefined) info.rate = Math.abs(o.ph - phase0) / 2;
      const dirNow = o.dir !== undefined ? o.dir : o.face !== undefined ? Math.sign(o.face) : o.vx !== undefined ? Math.sign(o.vx) : undefined;
      if (f > 30 && turnAt === null && dir0 !== undefined && dirNow !== dir0 && dirNow) turnAt = f;
      if (dirNow) dir0 = dirNow;
      // a diving bird on its way down and on its way back up
      if (o.under !== undefined) { const wet = o.under > 0; if (f > 5 && wet !== wasWet && !first["duik" + wet]) { first["duik" + wet] = 1; events.push(wet ? { f: f - 2, id: "duikt weg", step: 5 } : { f: f - 26, id: "komt boven", step: 5 }); } wasWet = wet; }
      for (const p in o) {
        const v = o[p]; if (SKIP.has(p)) continue;
        if (typeof v === "string" && v.length < 14 && !v.startsWith("#")) { if (lastStr[p] !== v) { lastStr[p] = v; const id = p + "=" + v; if (!first[id]) { first[id] = 1; events.push({ f, id, step: 24 }); } } }
        else if (typeof v === "number" && isFinite(v) && Math.abs(v) <= 1.6) {
          const q = values[p] || (values[p] = { lo: v, hi: v, at: null, top: f });
          if (v < q.lo) q.lo = v; if (v > q.hi) { q.hi = v; }
          if (q.at === null && v > 0.12 && q.lo < 0.1) q.at = f;
          if (q.done === undefined && v > 0.85) q.done = f;
        }
      }
    }
    for (const p in values) { const q = values[p]; if (q.at !== null && q.done !== undefined && q.done - q.at > 3) events.push({ f: Math.max(0, q.at - 6), id: p + " 0→1", step: Math.max(2, Math.min(40, Math.round((q.done - q.at) / 6))) }); }
    events.sort((a, b) => a.f - b.f);
    // the frame of every picture: what the animal fills nearly always (not the one time something flies off far away)
    if (sides.length) { const at0 = (i, q) => sides.map(b => b[i]).sort((a, b) => a - b)[Math.floor(q * (sides.length - 1))]; U.x0 = at0(0, 0.02); U.y0 = at0(1, 0.02); U.x1 = at0(2, 0.98); U.y1 = at0(3, 0.98); }
    if (!isFinite(U.x1) || U.x1 - U.x0 < 4) { info.errors.push("geen tekening gezien"); report(); return; }
    // ---- the frames to keep ----
    const spacing = Math.max(3, Math.min(75, Math.round((info.rate ? TAU / info.rate : 2) * FPS / 12)));
    const fit = (w, h) => ({ z: Math.min((w - 14) / (U.x1 - U.x0), (h - 14) / (U.y1 - U.y0)), dx: (U.x0 + U.x1) / 2, dy: (U.y0 + U.y1) / 2 });
    info.spacingMs = Math.round(spacing * MS); info.gone = gone; info.values = Object.fromEntries(Object.entries(values).filter(([, q]) => q.hi - q.lo > 0.5).map(([p, q]) => [p, [q.lo, q.hi].map(v => +v.toFixed(2))]));
    const cw = 250, ch = 190, want = new Map(), rows = [];
    const plan = (title, frames, w = cw, h = ch, bg) => { const r = { title, w, h, bg, cells: [] }; rows.push(r); frames.forEach((f, i) => { if (f < 0 || f >= (gone || len)) return; (want.get(f) || want.set(f, []).get(f)).push([r, i]); }); };
    const c0 = visiting ? 150 : 200;
    plan(`beweging, elke ${info.spacingMs} ms`, Array.from({ length: 12 }, (_, i) => c0 + i * spacing));
    if (turnAt !== null) plan(`omdraaien (begint bij beeld ${turnAt}, 60 beelden per seconde)`, [-2, 3, 6, 10, 16, 30].map(d => turnAt + d));
    const pick2 = (i, big) => wide.reduce((a, b) => (big ? b[i] > a[i] : b[i] < a[i]) ? b : a, wide[0])[0];
    const extreme = { title: "logboekplaatje, shiny logboekplaatje · uiterste standen: breedst, smalst, hoogst, laagst", w: cw, h: ch, cells: [] };
    if (wide.length) { plan(extreme.title, [pick2(1, true), pick2(1, false), pick2(2, true), pick2(2, false)]); extreme.row = rows.pop(); }
    if (!visiting) plan("de duiker komt dichtbij", [0, 6, 14, 26, 45, 80].map(d => POKE + d));
    jumps.sort((a, b) => b[0] - a[0]);
    const med = jumps.length ? jumps[Math.floor(jumps.length / 2)][0] : 0;
    info.jump = jumps.slice(0, 3).map(([d, f]) => [+d.toFixed(3), f]); info.median = +med.toFixed(3); info.loose = looseMax.n ? { deel: +looseMax.n.toFixed(4), beeld: looseMax.f, stukken: looseMax.parts } : null;
    if (jumps.length && jumps[0][0] > 0.12 && jumps[0][0] > med * 4) plan(`grootste verandering tussen twee beelden (${jumps[0][0].toFixed(2)}, gewoon ${med.toFixed(2)})`, [-2, -1, 0, 1, 2, 3].map(d => jumps[0][1] + d));
    if (looseMax.n > 0.0015) plan(`los deel: ${(looseMax.n * 100).toFixed(1)}% van het lijf, ${looseMax.parts} stuk(s)`, [looseMax.f, looseMax.f + 6], 500, 380);
    for (const ev of events.slice(0, 16)) if (ev.f > 1 || ev.id.includes("=")) plan(`${ev.id} (beeld ${ev.f}, elke ${Math.round(ev.step * MS)} ms)`, [0, 1, 2, 3, 4, 5].map(i => ev.f + i * ev.step));
    info.events = events.map(e => [e.id, e.f]);

    // ---- second pass: the same again, now with a picture of every frame that is wanted ----
    const BW = 500, BH = 370, big = [], bigF = c0 + spacing;
    at = start({});
    for (let f = 0; f < (gone || len); f++) {
      stimulus(at, f);
      const list = want.get(f);
      if (f === bigF) { const c = shot(at, fit(BW, BH), BW, BH); big.push({ c, bg: LIGHT, label: "gewoon, licht" }, { c, bg: DARK, label: "gewoon, donker" }); if (list) for (const [r, i] of list) { const s = document.createElement("canvas"); s.width = r.w; s.height = r.h; s.getContext("2d").drawImage(c, 0, 0, r.w, r.h); r.cells[i] = { c: s, label: `${f}` }; } }
      else if (list) { const L0 = list[0][0], c = shot(at, fit(500, 380), 500, 380); for (const [r, i] of list) r.cells[i] = { c, label: `${f}`, bg: r.bg }; }
      else tick(nullCtx);
    }
    // the shiny, in the same frame (a visitor only turns round when it is shiny)
    at = start({ shiny: true });
    for (let f = 0; f < bigF; f++) tick(nullCtx);
    big.push({ c: shot(at, fit(BW, BH), BW, BH), bg: DARK, label: "shiny" });
    if (visiting) {
      at = start({ shiny: true, vx: 0.8, noBreath: true });
      const r = { title: "omdraaien (een bezoeker draait alleen om als hij shiny is)", w: cw, h: ch, cells: [] }; let d0 = at.obj.dir, tf = null;
      for (let f = 0; f < 1500 && (tf === null || f < tf + 60); f++) {
        if (tf !== null && [0, 3, 6, 10, 16, 30].includes(f - tf)) r.cells.push({ c: shot(at, fit(500, 380), 500, 380), label: `${f - tf}` }); else tick(nullCtx);
        if (tf === null && at.obj.dir !== d0) tf = f + 1;
      }
      if (r.cells.length) rows.splice(1, 0, r);
    } else {
      // the night
      at = start({ night: true });
      const r = { title: "'s nachts (na 30 s, elke 500 ms)", w: cw, h: ch, bg: DARK, cells: [] };
      try { for (let f = 0; f < NIGHTLEN; f++) if (f > 30 * FPS && f % 30 === 1 && r.cells.length < 6) { const c = shot(at, fit(500, 380), 500, 380); r.cells.push({ c, bg: "#8fa6b4", bright: true }); } else tick(nullCtx); rows.push(r); } catch (e) { info.errors.push("nacht: " + e.message); }
    }
    text(`${ANIMALS[key].nl} (${key}) · ${ANIMALS[key].sci} · water: ${waters.join(", ")}`, 6, 22, 20); py = 28;
    row("groot", big, 500, BH);
    // the logbook pictures, as the player gets them
    const pics = [["logboek", thumbLayer(key, key, false, 3, thumbFit(key))], ["shiny logboek", thumbLayer(key, key, true, 3, thumbFit(key))]].map(([label, c]) => ({ c, label, bg: "#1a5268" }));
    row(extreme.title, [...pics, ...(extreme.row ? extreme.row.cells.filter(Boolean) : [])], cw, ch);
    for (const r of rows) { const cells = []; for (let i = 0; i < r.cells.length; i++) if (r.cells[i]) cells.push(r.cells[i]); if (cells.length) row(r.title, cells, r.w, r.h); }

    // ---- life size, in every water, on a computer and on a phone ----
    if (mode !== "-kort") {
      const cells = [], forms = [];
      for (const name of waters) for (const [w, h, label, d] of [[1440, 900, "computer", 1], [390, 844, "telefoon", 2]]) {
        try {
          sim.bare = false; sim.night = false; bare(false);
          const a = world(name, w, h, { scene: true, dpr: d, vx: 0.45, noBreath: true });
          if (!a) { info.notes.push(`${key} niet gevonden in ${name} (${label})`); continue; }
          for (let i = 0; i < 25; i++) tick(nullCtx);
          const far = Math.max(1, Math.min(W * d / 248, a.r * 3 * d / 248)), cw2 = 248 * far, ch2 = 188 * far, [x, y] = a.get(), g = lens(cw2, ch2, Math.max(cw2 / 2 / d, Math.min(W - cw2 / 2 / d, x)), Math.max(ch2 / 2 / d, Math.min(H - ch2 / 2 / d, y)), d);
          tick(g); cells.push({ c: g.canvasOf, label: `${name}, ${label}${far > 1 ? ` (${far.toFixed(1)}× verkleind)` : ""}` });
          if (d === 1 && (FISH_FORMS && key === "fish" || ["crab", "starfish", "jelly"].includes(key))) { sim.bare = true; bare(true); const b = world(name, 1440, 900, {}); for (let i = 0; i < 60; i++) tick(nullCtx); forms.push({ c: shot(b, { z: Math.min(486 / (2.6 * b.r), 366 / (2.6 * b.r)), dx: 0, dy: 0 }, 500, 380), label: name }); }
        } catch (e) { info.errors.push(`${name} ${label}: ${e.message}`); }
      }
      if (forms.length) row("vorm per water", forms, 300, 228);
      row("ware grootte (telefoon: 2 schermpunten per beeldpunt, zoals op het toestel)", cells, cw, ch);
    }
    Math.random = real.rnd;
    info.pages = el.querySelectorAll("canvas").length;
    report();
  }


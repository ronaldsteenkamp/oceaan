  // ---- the motion sheet: one animal, large, and everything it does (#bewegingsblad-<key>) ---------------------
  // The style sheet shows how every animal looks; this one shows how one animal moves. It runs the real game (buildScene
  // and step) with a fixed clock and fixed chance, in an aquarium with only this animal, and looks at it through an
  // enlarging window. Only the surroundings (water, plants, light) are switched off, never the animal's own code.
  // "beweging.py" makes screenshots of it in checks/beweging/. The sheet writes nothing: no logbook, no storage.
  // Adding "-kort" leaves out the waters, "-tijd" only measures how long drawing takes.
  const motionRun = /^#bewegingsblad-([a-z]+)(-kort|-tijd)?$/.exec(location.hash);
  if (motionRun) { store.set = () => {}; rebuilding = true; }

  function showMotionSheet(key, mode) {
    const PW = 1500, PH = 1500, FPS = 60, MS = 1000 / FPS;
    const el = document.createElement("div");
    el.id = "bewegingsblad"; el.style.cssText = "position:absolute;left:0;top:0;z-index:99;background:#fff";
    document.body.appendChild(el);
    const info = { key, errors: [], events: [], notes: [] };
    const report = () => { const p = document.createElement("pre"); p.id = "motiondata"; p.style.display = "none"; p.textContent = JSON.stringify(info); el.appendChild(p); };
    if (!ANIMALS[key]) { info.errors.push("onbekend dier"); report(); return; }
    seen = toast = flushDiscoveries = flushMinis = audioTick = updateClock = checkQuality = checkWatch = watchDanger = () => {};
    describeScene = updateSpawning = () => {};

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


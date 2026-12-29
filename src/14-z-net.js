  // ---- the ghost net ------------------------------------------------------------------------------------------------
  // A lost fishing net drifts by with an animal caught in it. Swim the diver up to it: it cuts the net open from the
  // front, the animal swims out, and the diver rolls up the empty net and takes it along.
  // Another animal in the net? Give it a record in NET_KINDS (its words, how it leaves, and how to draw it if it is not in
  // FAUNA) and put its key in NET_LIFE, only in waters where it lives (life or visits in 00-animals.js) and only if it
  // really gets caught in lost nets. The net fits itself around whatever is drawn, and checkNet tries every one of them.
  //
  //   nl     [article, name] for "de zeehond", and en the English name
  //   go     how it leaves: "dart" (a fish), "sink" (a flatfish or a ray, away over the floor), "breathe" (up for air first),
  //          "bird" (up to the surface, then paddles off), "fly" (a gannet takes off), "walk" (down to the floor, on foot)
  //   size   its length in u, if it is not in FAUNA
  //   draw   (o, a) draws the older animals with their own drawing; o keeps their pose from frame to frame. It draws the
  //          animal facing right, and returns the place where it drew it if that is not (o.x, o.cy)
  //   top    it floats at the surface, net and all
  const NET_KINDS = {
    hawksbill: { nl: ["de", "karetschildpad"], en: "hawksbill turtle", go: "breathe" },
    turtle: { nl: ["de", "zeeschildpad"], en: "sea turtle", go: "breathe", size: 82, draw: (o, a) => netVisitor("turtle", o, a) },
    loggerhead: { nl: ["de", "jonge schildpad"], en: "young turtle", go: "bird", top: true },
    parrotfish: { nl: ["de", "papegaaivis"], en: "parrotfish", go: "dart", size: 36, draw: netParrot },
    surgeonfish: { nl: ["de", "doktersvis"], en: "surgeonfish", go: "dart" },
    whitetip: { nl: ["de", "rifhaai"], en: "reef shark", go: "dart", size: 86, draw: (o, a) => netVisitor("whitetip", o, a) },
    guitarfish: { nl: ["de", "vioolrog"], en: "guitarfish", go: "sink" },
    dugong: { nl: ["de", "doejong"], en: "dugong", go: "breathe" },
    crab: { nl: ["de", "krab"], en: "crab", go: "walk", size: 18, draw: netCrab },
    horseshoe: { nl: ["de", "degenkrab"], en: "horseshoe crab", go: "walk" },
    lobster: { nl: ["de", "kreeft"], en: "lobster", go: "walk", size: 30, draw: netLobster },
    shorecrab: { nl: ["de", "strandkrab"], en: "shore crab", go: "walk" },
    cod: { nl: ["de", "kabeljauw"], en: "cod", go: "dart" },
    wolffish: { nl: ["de", "zeewolf"], en: "wolffish", go: "sink" },
    icefish: { nl: ["de", "ijsvis"], en: "icefish", go: "dart" },
    flounder: { nl: ["de", "bot"], en: "flounder", go: "sink" },
    sheephead: { nl: ["de", "schapenkop"], en: "sheephead", go: "dart" },
    leopardshark: { nl: ["de", "luipaardhaai"], en: "leopard shark", go: "sink" },
    sunfish: { nl: ["de", "maanvis"], en: "sunfish", go: "dart", size: 88, draw: (o, a) => netVisitor("sunfish", o, a) },
    porpoise: { nl: ["de", "bruinvis"], en: "porpoise", go: "breathe" },
    dolphins: { nl: ["de", "dolfijn"], en: "dolphin", go: "breathe", size: 100, draw: (o, a) => { drawDolphin(o.x, o.cy, 1, 0, a.s, a.ph * 1.5); } },
    greyseal: { nl: ["de", "grijze zeehond"], en: "grey seal", go: "breathe" },
    seal: { nl: ["de", "zeehond"], en: "seal", go: "breathe", size: 64, draw: netSeal },
    sealion: { nl: ["de", "zeeleeuw"], en: "sea lion", go: "breathe", size: 96, draw: netSealion },
    cormorant: { nl: ["de", "aalscholver"], en: "cormorant", go: "bird" },
    eider: { nl: ["de", "eidereend"], en: "eider duck", go: "bird" },
    puffin: { nl: ["de", "papegaaiduiker"], en: "puffin", go: "bird" },
    gannet: { nl: ["de", "jan-van-gent"], en: "gannet", go: "fly" },
    penguins: { nl: ["de", "pinguïn"], en: "penguin", go: "breathe", size: 17, draw: netPenguin },
    pelican: { nl: ["de", "pelikaan"], en: "pelican", go: "bird", top: true },
    albatross: { nl: ["de", "albatros"], en: "albatross", go: "bird", top: true },
  };
  // Who can be caught where; README.md says where it is known from. The polar sea keeps the animals of its own pole.
  const NET_LIFE = {
    rif: ["turtle", "hawksbill", "parrotfish", "surgeonfish", "whitetip", "crab"],
    noordzee: ["cod", "greyseal", "porpoise", "gannet", "cormorant", "lobster", "crab"],
    kelpwoud: ["sealion", "sheephead", "leopardshark", "cormorant", "lobster", "crab"],
    ijszee: ["seal", "puffin", "wolffish", "crab", "penguins", "albatross", "icefish"],
    mangrove: ["turtle", "horseshoe", "guitarfish", "crab", "pelican", "cormorant"],
    lagune: ["turtle", "hawksbill", "dugong", "parrotfish", "surgeonfish", "whitetip", "guitarfish", "pelican", "crab"],
    sargasso: ["turtle", "loggerhead", "sunfish", "dolphins"],
    wadden: ["seal", "greyseal", "porpoise", "eider", "cormorant", "flounder", "shorecrab"],
  };
  const NET_LAST = "oceaan-netdier"; // the last animal in a net, so the next one is another
  // crabs live at both poles in the game, but the crabs known from lost polar nets are northern ones
  const NET_NORTH = new Set(["crab"]);
  const netAnimals = () => (NET_LIFE[water.name] || NET_LIFE.noordzee).filter(k => !water.pole || onPole(k, water.pole) && !(water.pole === "s" && NET_NORTH.has(k)));
  function pickNetAnimal() {
    const all = netAnimals(), last = store.get(NET_LAST, ""), pool = all.length > 1 ? all.filter(k => k !== last) : all;
    // an animal that is not in the logbook yet comes along a little more often
    const weight = k => logbook.has(k) ? 1 : 1.5;
    let roll = Math.random() * pool.reduce((n, k) => n + weight(k), 0);
    const key = pool.find(k => (roll -= weight(k)) < 0) || pool[pool.length - 1];
    store.set(NET_LAST, key);
    return key;
  }

  // ---- the older animals: their own drawing, held still in a pose ------------------------------------------------------
  // (they move and draw in one go, so they are drawn in the middle of the ocean, with no time passing, and shifted)
  function netVisitor(key, o, a) { VISITOR_DRAW[key](Object.assign(o, { type: key, y: o.cy, yOff: 0, dir: 1, turn: 1, size: a.s, ph: a.ph })); }
  function netSealion(o, a) {
    const y = H * 0.5;
    drawSealion(Object.assign(o, { x: W / 2, y: y - Math.sin(a.ph * 1.2) * 32 * u, yOff: 0, dir: 1, turn: 1, size: a.s, ph: a.ph, speed: 1e6 * u }));
    return [W / 2, y];
  }
  function netSeal(o, a) {
    const y = H * 0.5;
    drawSeal(Object.assign(o, { x: W / 2, y0: y - 70 * u, y: undefined, ph: Math.PI / 2, dir: 1, turn: 1, s: a.s, alarm: 0 }), 0);
    return [W / 2, y];
  }
  function netPenguin(o, a) {
    const S = scene, flock = S.penguins, x = W / 2;
    S.penguins = [Object.assign(o, { x, y0: undefined, ph: 0, pitch: 0, depth: 0, sp: 0, dir: 1, turn: 1, s: a.s, alarm: 0 })];
    try { drawPenguins(0); } finally { S.penguins = flock; }
    return [x, waveY(x) + 6 * u];
  }
  function netParrot(o, a) {
    const x = W / 2;
    drawParrot(Object.assign(o, { x, tx: x + 200 * u, ph: a.ph, dir: 1, turn: 1, s: a.s, nibble: 0, cool: 9, sleep: 0, hue: "#3fbfa8" }), 0);
    return [x, o.cy];
  }
  function netLobster(o, a) {
    const x = (scene.floorL + scene.floorR) / 2;
    drawLobster(Object.assign(o, { x, dir: 1, turn: 1, s: a.s, leg: a.ph * 2, pause: 1, flick: 0, flickCool: 9, held: true }), 0);
    return [x, sandY(x) + 3 * u];
  }
  function netCrab(o, a) { drawCrabShape(Object.assign(o, { s: a.s, dir: 1, color: "#d9543b", pause: 0, leg: a.ph * 2, held: true }), o.x, o.cy); }

  // Draws the animal of the net where it is, whatever it is.
  function drawNetAnimal(a) {
    const K = NET_KINDS[a.key], o = a.o;
    // it draws itself facing right; turning round and tilting is done here, the same for all of them
    Object.assign(o, { key: a.key, x: a.x, cy: a.cy, s: a.s, ph: a.ph, dir: 1, turn: 1, held: !a.landed });
    if (a.key === "horseshoe") o.dir = undefined; // so it does not stir up sand in mid-water
    if (a.key === "shorecrab") o.raise = 0.6 * (a.cheer || 0);
    if (K.go === "bird" || K.go === "fly") Object.assign(o, { under: K.top ? 0 : 1, diveDir: 0, high: K.top && a.caught ? 1 : 0, vx: 1, vy: 0 }, K.go === "fly" ? { st: a.air > 0 ? "fly" : "swim", air: a.air || 0 } : null);
    ctx.save();
    ctx.translate(a.x, a.cy); ctx.scale(faceOf(a), 1);
    if (a.rot) { ctx.translate(0, a.mid); ctx.rotate(a.rot); ctx.translate(0, -a.mid); }
    const at = K.draw ? null : FAUNA[a.key].draw;
    // an older animal is drawn somewhere else, and moved here; where that is, it tells after drawing, so ask once first
    if (at) { ctx.translate(-a.x, -a.cy); at(o); }
    else { const [px, py] = a.from ? a.from() : [a.x, a.cy]; ctx.translate(-px, -py); K.draw(o, a); }
    ctx.restore();
  }
  // where the older animals are drawn before they are shifted into place
  const NET_FROM = {
    sealion: () => [W / 2, H * 0.5], seal: () => [W / 2, H * 0.5], penguins: () => [W / 2, waveY(W / 2) + 6 * u],
    parrotfish: a => [W / 2, sandY(W / 2) - 46 * u + Math.sin(a.ph * 0.4) * 4 * u],
    lobster: () => { const x = (scene.floorL + scene.floorR) / 2; return [x, sandY(x) + 3 * u]; },
  };

  // ---- the net fits the animal ------------------------------------------------------------------------------------------
  // The animal is drawn once in a few positions on a small spare canvas; the net follows its outline from tail to head.
  const NET_COLS = 24;
  let netPad = null;
  function netShape(a) {
    const Q = 120, R = a.s * 1.35, px = 2 * R / Q, keep = { ctx, t }, was = { ph: a.ph, turn: a.turn, dir: a.dir, rot: a.rot }, seenBubbles = bubbles.length, hi = new Array(Q).fill(1e9), lo = new Array(Q).fill(-1e9);
    if (!netPad) { netPad = document.createElement("canvas"); netPad.width = netPad.height = Q; netPad.g = netPad.getContext("2d", { willReadFrequently: true }); }
    const g = netPad.g;
    a.dir = a.turn = 1; a.rot = 0;
    try {
      ctx = g;
      for (let i = 0; i < 4; i++) {
        a.ph = was.ph + i * 0.9; t = keep.t + i * 0.37;
        g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, Q, Q);
        g.setTransform(1 / px, 0, 0, 1 / px, Q / 2 - a.x / px, Q / 2 - a.cy / px);
        drawNetAnimal(a);
        const d = g.getImageData(0, 0, Q, Q).data;
        // thin feelers and whiskers do not count: they may stick out through the mesh
        for (let y = 0; y < Q; y++) for (let x = 0; x < Q; x++) if (d[(y * Q + x) * 4 + 3] > 130) { if (y < hi[x]) hi[x] = y; if (y > lo[x]) lo[x] = y; }
      }
    } finally { ctx = keep.ctx; t = keep.t; Object.assign(a, was); bubbles.length = Math.min(bubbles.length, seenBubbles); }
    let x0 = 0, x1 = Q - 1;
    while (x0 < Q && lo[x0] < 0) x0++;
    while (x1 > x0 && lo[x1] < 0) x1--;
    if (x0 >= x1) return null; // nothing was drawn
    const m = Math.max(5 * u, a.s * 0.05), at = v => (v - Q / 2) * px, pts = [];
    for (let x = x0; x <= x1; x++) if (lo[x] >= 0) pts.push([at(x + 0.5), at(hi[x]), at(lo[x] + 1)]);
    // halfway between the outline itself and a rope pulled tight around it
    const tight = (j, sign) => {
      const hull = [];
      for (const p of pts) { const q = [p[0], p[j] * sign]; while (hull.length > 1) { const [ax, ay] = hull[hull.length - 2], [bx, by] = hull[hull.length - 1]; if ((bx - ax) * (q[1] - ay) - (by - ay) * (q[0] - ax) > 0) break; hull.pop(); } hull.push(q); }
      return x => { let i = 1; while (i < hull.length - 1 && hull[i][0] < x) i++; const [ax, ay] = hull[i - 1], [bx, by] = hull[i]; return sign * (ay + (by - ay) * Math.max(0, Math.min(1, (x - ax) / ((bx - ax) || 1)))); };
    };
    const ropeT = tight(1, 1), ropeB = tight(2, -1), left = pts[0][0] - m * 1.5, right = pts[pts.length - 1][0] + m * 1.5, top = [], bot = [];
    const near2 = (x, j, f) => { let v = null; for (const p of pts) if (Math.abs(p[0] - x) < (right - left) / NET_COLS * 1.6) v = v === null ? p[j] : f(v, p[j]); return v; };
    for (let i = 0; i <= NET_COLS; i++) {
      const x = left + (right - left) * i / NET_COLS, rt = ropeT(x), rb = ropeB(x), ot = near2(x, 1, Math.min), ob = near2(x, 2, Math.max);
      let a0 = (ot === null ? rt : (rt + ot) / 2) - m, b0 = (ob === null ? rb : (rb + ob) / 2) + m;
      const short = 12 * u - (b0 - a0) / 2;
      if (short > 0) { a0 -= short; b0 += short; }
      top.push(a0); bot.push(b0);
    }
    const even = v => v.map((q, i) => (v[Math.max(0, i - 1)] + 2 * q + v[Math.min(NET_COLS, i + 1)]) / 4);
    const T = even(top), B = even(bot);
    return { x0: left, x1: right, T, B, cx: (left + right) / 2, cy: (Math.min(...T) + Math.max(...B)) / 2, w: right - left, h: Math.max(...B) - Math.min(...T) };
  }

  // Where the thread is: f runs from the tail (0) to the head (1), v from the upper to the lower edge.
  function netPoint(N, f, v) {
    const G = N.shape, i = Math.min(NET_COLS - 1, Math.floor(f * NET_COLS)), q = f * NET_COLS - i;
    let T = G.T[i] + (G.T[i + 1] - G.T[i]) * q, B = G.B[i] + (G.B[i + 1] - G.B[i]) * q;
    const mid = (T + B) / 2, roll = N.roll || 0, flat = Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(2 * f - 1), 6))) * (1 - 0.75 * roll);
    T = mid + (T - mid) * flat; B = mid + (B - mid) * flat;
    let x = G.x0 + G.w * f, y = T + (B - T) * (0.5 - 0.5 * Math.cos(v * Math.PI));
    // cut open from the head backwards: the upper half springs up, the lower half sags; at the tail it stays together
    const e = netOpen(N, f), gap = Math.min(30 * u, G.h * 0.35 + 6 * u);
    if (e > 0) { if (v < 0.5) y = T - e * gap * 0.6 + (y - T) * (1 - 0.7 * e); else y = B + e * gap + (y - B) * (1 - 0.7 * e); x -= e * gap * 0.35; }
    // while it is rolled up, it slides into the roll at the end where the diver is
    if (roll) { const d = Math.abs(f - N.end), to = N.end ? 1 - Math.max(0, d - roll) : Math.max(0, d - roll); x = G.x0 + G.w * to; y += (G.cy - y) * roll * 0.5; }
    if (!reduceMotion) y += Math.sin(N.ph * 2 + f * 6 + v * 3) * 0.8 * u;
    return [x, y];
  }
  const netOpen = (N, f) => !N.tear ? 0 : smooth01(Math.max(0, Math.min(1, (N.tear * 1.5 - (1 - f)) * 2.2))) * Math.min(1, f * 3) * (1 - 0.8 * (N.roll || 0));
  function netThreads(N, turned) {
    const G = N.shape, cell = Math.max(10.5 * u, G.w / 12), cols = Math.max(5, Math.round(G.w / cell)), rows = Math.max(2, Math.round(G.h / cell)), steps = rows * 2;
    ctx.beginPath();
    for (const way of [-1, 1]) for (let c = way > 0 ? -rows : 0; c <= (way > 0 ? cols : cols + rows); c++) {
      let on = false;
      for (let j = 0; j <= steps; j++) {
        const v = j / steps, f = (c + (turned ? 0.5 : 0) + way * v * rows) / cols;
        if (f < 0 || f > 1 || (N.roll && Math.abs(f - N.end) < N.roll)) { on = false; continue; }
        if (Math.abs(v - 0.5) < 0.5 / steps && netOpen(N, f) > 0.04) { on = false; continue; } // the cut
        const [x, y] = netPoint(N, f, v);
        on ? ctx.lineTo(x, y) : ctx.moveTo(x, y); on = true;
      }
    }
    ctx.stroke();
  }
  // the net, in the measure of the animal: (0, 0) is where the animal is
  function drawNetBack(N) {
    ctx.strokeStyle = "rgba(120,140,125,0.3)"; ctx.lineWidth = Math.max(0.6, 0.8 * u); ctx.lineJoin = "round";
    netThreads(N, true);
  }
  function drawNetFront(N) {
    ctx.lineJoin = ctx.lineCap = "round";
    ctx.strokeStyle = "rgba(205,218,196,0.6)"; ctx.lineWidth = Math.max(0.7, 0.85 * u);
    netThreads(N, false);
    // the rope along the edge, with a few floats on the upper side
    const from = N.roll && !N.end ? N.roll : 0, to = N.roll && N.end ? 1 - N.roll : 1, along = i => from + (to - from) * (0.5 - 0.5 * Math.cos(i / 22 * Math.PI));
    ctx.strokeStyle = "rgba(178,192,164,0.95)"; ctx.lineWidth = 1.7 * u;
    ctx.beginPath();
    for (const v of [0, 1]) for (let i = 0; i <= 22; i++) { const [x, y] = netPoint(N, along(i), v); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.stroke();
    // loose ends trail behind it
    if (!N.roll) {
      const [x, y] = netPoint(N, 0, 0.5);
      ctx.strokeStyle = "rgba(178,192,164,0.8)"; ctx.lineWidth = 1.3 * u; ctx.beginPath();
      for (const [i, l] of [[-1, 20], [0, 27], [1, 17]]) { const s = reduceMotion ? 0 : Math.sin(N.ph * 2 + i * 1.7) * 4 * u; ctx.moveTo(x, y); ctx.quadraticCurveTo(x - l * 0.5 * u, y + i * 5 * u + s, x - l * u, y + i * 8 * u - s); }
      ctx.stroke();
    }
    ctx.fillStyle = "#e0702a";
    for (const f of N.shape.w > 90 * u ? [0.16, 0.38, 0.62, 0.84] : [0.2, 0.5, 0.8]) { if (f < from || f > to) continue; const [x, y] = netPoint(N, f, 0); ctx.beginPath(); ctx.arc(x, y - 1.5 * u, 3 * u, 0, TAU); ctx.fill(); }
  }
  // the rolled-up net: a bundle with a rope around it and the floats tucked in
  function drawNetRoll(x, y, r, turn) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(turn);
    ctx.fillStyle = "#74836d"; ctx.beginPath(); ctx.ellipse(0, 0, r * 1.7, r, 0, 0, TAU); ctx.fill();
    ctx.save(); ctx.clip();
    ctx.strokeStyle = "rgba(205,218,196,0.8)"; ctx.lineWidth = Math.max(0.6, 0.8 * u); ctx.beginPath();
    for (let i = -4; i <= 4; i++) { ctx.moveTo((i - 1) * r * 0.5, -r); ctx.lineTo((i + 1) * r * 0.5, r); ctx.moveTo((i + 1) * r * 0.5, -r); ctx.lineTo((i - 1) * r * 0.5, r); }
    ctx.stroke(); ctx.restore();
    ctx.fillStyle = "#e0702a"; for (const i of [-1, 1]) { ctx.beginPath(); ctx.arc(i * r * 1.05, -r * 0.62, r * 0.36, 0, TAU); ctx.fill(); }
    ctx.strokeStyle = "#d8dcc6"; ctx.lineWidth = Math.max(0.8, 1.4 * u); ctx.beginPath(); ctx.ellipse(0, 0, r * 0.22, r, 0, 0, TAU); ctx.stroke();
    ctx.restore();
  }

  // ---- the moment itself --------------------------------------------------------------------------------------------------
  function caughtAnimal(key, dir) {
    const K = NET_KINDS[key], F = FAUNA[key], s = (K.size || (F.size[0] + F.size[1]) / 2) * u;
    const a = { key, x: 0, cy: H * 0.45, dir, turn: dir, s, ph: 0, rot: 0, mid: 0, t: 0, caught: true, o: {} };
    if (NET_FROM[key]) a.from = () => NET_FROM[key](a);
    if (K.top) { a.x = W / 2; a.cy = waveY(a.x); }
    return a;
  }
  function startNet(N, key = pickNetAnimal()) {
    Object.assign(N, { active: true, state: "drift", told: false, dir: Math.random() < 0.5 ? 1 : -1, y: H * (0.3 + Math.random() * 0.3), ph: 0, tear: 0, fade: 1, roll: 0, end: 0, held: 0, key });
    const a = N.animal = caughtAnimal(key, N.dir);
    N.shape = netShape(a) || { x0: -20 * u, x1: 20 * u, T: new Array(NET_COLS + 1).fill(-12 * u), B: new Array(NET_COLS + 1).fill(12 * u), cx: 0, cy: 0, w: 40 * u, h: 24 * u, empty: true };
    N.w = N.shape.w; N.h = N.shape.h; a.mid = N.shape.cy;
    N.x = N.dir > 0 ? -netEdge(N) : W + netEdge(N);
    holdNetAnimal(N);
  }
  const netEdge = N => Math.max(90 * u, N.w * 0.5 + 34 * u);
  // the animal hangs in the middle of its net; one that floats keeps the net at the surface
  function holdNetAnimal(N) {
    const a = N.animal, G = N.shape;
    a.x = N.x - N.dir * G.cx;
    if (NET_KINDS[N.key].top) { a.cy = waveY(a.x) + 1 * u; N.y = a.cy + G.cy; }
    else { N.y = Math.max(N.y, waveY(N.x) + G.h * 0.5 + 12 * u); a.cy = N.y - G.cy; }
  }
  const netWords = key => { const K = NET_KINDS[key]; return { een: "een " + K.nl[1], the: K.nl[0] + " " + K.nl[1], an: (/^[aeiou]/.test(K.en) ? "an " : "a ") + K.en, en: "the " + K.en }; };
  const NET_GOODBYE = {
    dart: ["schiet weg", "darts off"], sink: ["glijdt weg over de bodem", "glides away over the floor"], breathe: ["zwemt weg", "swims away"],
    bird: ["zwemt weg", "swims away"], fly: ["vliegt weg", "flies away"], walk: ["loopt weg", "walks away"],
  };

  function drawNet(N, k) {
    const a = N.animal, dt = k / 60;
    N.ph += 0.03 * k;
    if (N.state === "drift") {
      N.x += N.dir * 0.28 * u * k;
      if (!N.told && N.x > 40 * u && N.x < W - 40 * u) {
        N.told = true;
        const w = netWords(N.key);
        toast(diverMode ? L(`Er zit ${w.een} vast in een spooknet! Zwem erheen met je duiker om het dier te bevrijden.`, `There is ${w.an} caught in a ghost net! Swim your diver over to set it free.`)
          : L(`Er zit ${w.een} vast in een spooknet! Roep je duiker (D) en zwem erheen om het dier te bevrijden.`, `There is ${w.an} caught in a ghost net! Call your diver (D) and swim over to set it free.`));
      }
      if (diverMode && Math.hypot(diver.x - N.x, diver.y - N.y) < Math.max(70 * u, N.w * 0.6)) { sfxClick(); N.state = "tear"; toast(L("Je duiker snijdt het net los...", "Your diver cuts the net loose...")); }
      if (N.dir > 0 ? N.x > W + netEdge(N) : N.x < -netEdge(N)) { N.active = false; return; }
    } else if (N.state === "tear") {
      N.x += N.dir * 0.1 * u * k;
      N.tear = Math.min(1, N.tear + dt / 1.4);
      if (N.tear >= 1) {
        N.state = "free"; a.caught = false; a.x0 = a.x; a.y0 = a.cy;
        seen("ghostnet", [N.x, N.y]); sight(a.key, [a.x, a.cy + a.mid]); rescuedOne();
        if (rewards.has("rd") && diverMode) a.lap = 0;
        const w = netWords(N.key), bye = NET_GOODBYE[NET_KINDS[N.key].go];
        toast(L(`Bevrijd! ${w.the[0].toUpperCase() + w.the.slice(1)} ${bye[0]}. Je duiker rolt het net op en neemt het mee.`, `Set free! ${w.en[0].toUpperCase() + w.en.slice(1)} ${bye[1]}. Your diver rolls up the net and takes it along.`)); sfxChest();
      }
    }
    if (N.state === "free") {
      leaveNet(N, a, k);
      gatherNet(N, a, k);
      if (a.gone && N.fade <= 0) { N.active = false; return; }
    } else {
      // it wriggles calmly, with a rest in between
      a.ph += (0.07 + 0.05 * Math.max(0, Math.sin(N.ph * 0.9))) * k;
      a.rot = reduceMotion ? 0 : Math.sin(N.ph * 4) * 0.045 * Math.max(0, Math.sin(N.ph * 0.9));
      if (!NET_KINDS[N.key].top) N.y += Math.sin(N.ph * 1.5) * 0.08 * u * k;
      holdNetAnimal(N);
      N.rot = a.rot;
    }
    const inNet = draw => {
      if (N.fade <= 0 || N.roll >= 1) return;
      ctx.save(); ctx.globalAlpha *= N.fade; ctx.translate(N.x, N.y); ctx.scale(N.dir, 1); ctx.rotate(N.rot || 0); ctx.translate(-N.shape.cx, -N.shape.cy); draw(N); ctx.restore();
    };
    inNet(drawNetBack);
    if (!a.gone) drawNetAnimal(a);
    inNet(drawNetFront);
    if (N.roll > 0.05 && N.fade > 0) {
      const r = (4 + 4.5 * Math.min(1, N.w / (120 * u))) * u * (0.45 + 0.55 * N.roll) * (N.held > 5 ? N.fade : 1), [x, y] = N.roll < 1 || !diverMode ? [N.hx, N.hy] : netHand();
      ctx.save(); ctx.globalAlpha *= diverMode ? 1 : N.fade; drawNetRoll(x, y, r, N.roll < 1 ? N.roll * 6 : diver.heading); ctx.restore();
    }
  }
  // where the diver holds the roll: under its chest
  const netHand = () => { const c = Math.cos(diver.heading), s = Math.sin(diver.heading), x = 13 * u, y = 13 * u * (diver.roll < 0 ? -1 : 1); return [diver.x + c * x - s * y, diver.y + s * x + c * y]; };

  // The diver rolls up the empty net and takes it along, because divers clean up ghost nets.
  function gatherNet(N, a, k) {
    const dt = k / 60, G = N.shape;
    if (!diverMode) { N.fade = Math.max(0, N.fade - dt / 0.5); return; } // the diver went up, and took the net along
    if (a.t < 0.9) { N.rot = (N.rot || 0) * 0.95; return; }
    const [hx, hy] = netHand();
    if (N.roll === 0) { N.end = (hx - N.x) * N.dir > 0 ? 1 : 0; [N.hx, N.hy] = [N.x + N.dir * (N.end ? 0.5 : -0.5) * G.w, N.y]; }
    if (N.roll < 1) {
      // the roll starts at the end of the net and comes to the diver's hands, wherever it swims
      N.roll = Math.min(1, N.roll + dt / 2);
      const pull = Math.min(1, (0.02 + 0.25 * N.roll ** 3) * k);
      N.hx += (hx - N.hx) * pull; N.hy += (hy - N.hy) * pull; N.rot = (N.rot || 0) * 0.9;
      N.x = N.hx - N.dir * (N.end ? 0.5 : -0.5) * G.w; N.y = N.hy;
    } else {
      N.held += dt; [N.hx, N.hy] = [hx, hy]; // after a while it goes into the dive bag
      if (N.held > 5) N.fade = Math.max(0, N.fade - dt / 0.6);
    }
  }

  // Out of the net, each animal leaves in its own way: first a happy turn, then off.
  function leaveNet(N, a, k) {
    if (a.gone) return;
    const K = NET_KINDS[a.key], dt = k / 60, G = N.shape, top = x => waveY(x), ease = Math.min(1, 0.08 * k);
    a.t += dt;
    const lean = to => { a.rot += (to - a.rot) * ease; };
    if (a.t > 40) a.gone = true; // whatever happens, the next net can come
    if (!a.out) {
      // straight ahead, through the opening
      a.ph += 0.14 * k; a.rot *= 0.9; a.vx = 0.4 * u + Math.min(1, a.t) * 2.2 * u;
      if (K.go === "walk") a.vx *= 0.6;
      a.x += a.dir * a.vx * k;
      if (K.top) a.cy = top(a.x) + 1 * u;
      if (Math.abs(a.x - a.x0) < G.w * 0.55) return;
      a.out = a.t; a.joy = 0;
      bubbleUp(a.x, a.cy + a.mid, 6, a.s * 0.4);
    }
    const swims = K.go !== "walk" && K.go !== "bird" && K.go !== "fly";
    // with the Rescuer reward: first a lap round the diver (one that walks does it on the floor, see below)
    if (a.lap !== undefined && a.lap < 1 && diverMode && K.go !== "walk") {
      if (a.lap === 0) { a.lapA = Math.atan2((a.cy + a.mid - diver.y) / 0.6, a.x - diver.x); a.lapR = Math.hypot(a.x - diver.x, (a.cy + a.mid - diver.y) / 0.6); }
      a.lap += dt / 2.4; a.lapA += TAU * dt / 2.4; a.ph += 0.15 * k; lean(0);
      a.lapR += (70 * u + a.s * 0.4 - a.lapR) * ease;
      const nx = diver.x + Math.cos(a.lapA) * a.lapR, ny = diver.y + Math.sin(a.lapA) * a.lapR * 0.6 - a.mid;
      a.dir = Math.sign(nx - a.x) || a.dir; a.x = nx; a.cy = K.top ? top(nx) + 1 * u : Math.max(ny, top(nx) + a.s * 0.12);
      if (a.lap >= 1) { a.dir = N.dir; a.joy = 1; }
      return;
    }
    // a swimmer makes a loop for joy
    if (swims && a.joy < 1 && !reduceMotion && a.lap === undefined && K.go !== "sink") {
      const r = 14 * u + a.s * 0.4;
      if (a.joy === 0) { a.jx = a.x; a.jy = a.cy; }
      if (a.jy + a.mid - 2 * r - a.s * 0.3 < top(a.x)) a.joy = 1; // no room for one
      else {
        a.joy = Math.min(1, a.joy + a.vx * k / (TAU * r)); a.ph += 0.16 * k;
        const p = a.joy * TAU;
        a.x = a.jx + a.dir * Math.sin(p) * r; a.cy = a.jy - (1 - Math.cos(p)) * r; a.rot = -p;
        if (a.joy >= 1) a.rot = 0;
        return;
      }
    }
    a.ph += 0.09 * k;
    if (K.go === "dart") {
      a.vx = Math.min(7 * u, a.vx * (1 + 0.012 * k)); a.x += a.dir * a.vx * k; a.cy += Math.sin(a.ph * 0.6) * 0.3 * u * k; a.ph += 0.08 * k; lean(0);
    } else if (K.go === "sink") {
      const to = sandY(a.x) - 16 * u, d = to - a.cy;
      a.cy += Math.sign(d) * Math.min(Math.abs(d) * 0.03, 1.5 * u) * k; a.vx += (2.4 * u - a.vx) * ease * 0.3; a.x += a.dir * a.vx * k; lean(Math.max(-0.35, Math.min(0.35, d / (200 * u))));
    } else if (K.go === "walk") {
      const floor = crabY(a.x) + 4 * u;
      if (!a.landed) {
        a.vy = Math.min(1.9 * u, (a.vy || 0) + 0.04 * u * k); a.cy += a.vy * k; a.x += Math.sin(a.t * 3) * 0.4 * u * k; lean(reduceMotion ? 0 : Math.sin(a.t * 3) * 0.12);
        if (a.cy >= floor) { a.cy = floor; a.landed = a.t; puff(a.x, sandY(a.x) + 3 * u, 6); }
      } else {
        // on its feet: two little hops, with the Rescuer reward a round to and fro below the diver, and then off
        const w = a.t - a.landed, hop = w < 0.8 ? Math.abs(Math.sin(w / 0.8 * TAU)) : 0, lap = a.lap !== undefined && a.lap < 1 && diverMode;
        a.cheer = hop; a.rot = 0;
        if (w >= 0.8) {
          if (lap) { a.lap += dt / 2.4; a.dir = a.lap < 0.25 || a.lap >= 0.75 ? N.dir : -N.dir; }
          a.x += a.dir * 1.6 * u * k; a.ph += 0.12 * k;
        }
        a.cy = crabY(a.x) + 4 * u - (reduceMotion ? 0 : hop * 7 * u);
      }
    } else if (K.go === "breathe") {
      const deep = a.key === "penguins" ? 6 * u : a.s * 0.12;
      if (!a.breath) {
        // up to the surface, nose first
        const d = a.cy - (top(a.x) + deep);
        a.cy -= Math.min(Math.max(d, 0) * 0.05 + 0.15 * u, 2.2 * u) * k; a.vx += (1.5 * u - a.vx) * ease * 0.4; a.x += a.dir * a.vx * k; lean(-Math.min(0.55, d / (160 * u)));
        if (d < 2 * u) { a.breath = a.t; if (water.surface) for (const i of [-1, 1]) ripples.push({ x: a.x + a.dir * a.s * 0.3 + i * 5 * u, r: 1, a: 0.7 }); }
      } else {
        const w = a.t - a.breath, down = Math.min(1, Math.max(0, w - 1.3));
        a.vx += ((w < 1.3 ? 0.6 : 3) * u - a.vx) * ease * 0.4; a.x += a.dir * a.vx * k;
        if (down) { a.cy += 0.7 * u * down * k; lean(0.2); } else { a.cy += (top(a.x) + deep - a.cy) * ease; lean(0); }
      }
    } else {
      // a bird: up to the surface like a cork, a moment to shake its feathers, and off
      if (!a.breath) {
        a.cy -= Math.min((a.cy - top(a.x)) * 0.06 + 0.2 * u, 2.6 * u) * k; a.vx += (0.7 * u - a.vx) * ease; a.x += a.dir * a.vx * k; lean(K.top ? 0 : -0.35 * Math.min(1, (a.cy - top(a.x)) / (60 * u)));
        if (a.cy <= top(a.x) + 1 * u) { a.breath = a.t; a.rot = 0; if (!K.top && water.surface) for (const i of [-1, 1]) ripples.push({ x: a.x + i * 6 * u, r: 1, a: 0.7 }); }
      } else {
        const w = a.t - a.breath;
        a.rot = reduceMotion || w > 0.8 ? a.rot * 0.9 : Math.sin(w * 24) * 0.09 * (1 - w / 0.8);
        a.vx += ((w < 1 ? 0.3 : 1.9) * u - a.vx) * ease * 0.4; a.x += a.dir * a.vx * k; a.cy = top(a.x);
        if (K.go === "fly" && w > 1) { a.air = Math.min(1, (a.air || 0) + dt / 0.8); a.up = (a.up || 0) + (0.4 + a.air * 1.6) * u * k; a.vx += 0.06 * u * k * a.air; a.cy -= a.up; }
      }
    }
    if (a.x < -a.s * 1.4 - 20 * u || a.x > W + a.s * 1.4 + 20 * u || a.cy > H + a.s + 30 * u || a.cy < -a.s - 20 * u) a.gone = true;
  }

  // ---- the logbook picture ---------------------------------------------------------------------------------------------
  THUMBS.ghostnet = () => {
    const N = { dir: 1, ph: 1, tear: 0, roll: 0, key: "turtle" }, a = N.animal = caughtAnimal("turtle", 1);
    a.s = 74; a.ph = 0.6; a.x = 60; a.cy = 42; N.shape = netShape(a);
    a.x = 62 - N.shape.cx; a.cy = 42 - N.shape.cy; ctx.save(); ctx.translate(a.x, a.cy);
    drawNetBack(N); ctx.restore(); drawNetAnimal(a); ctx.save(); ctx.translate(a.x, a.cy); drawNetFront(N); ctx.restore();
  };

  // ---- the self-test ------------------------------------------------------------------------------------------------------
  // In every water every animal of its list is caught, set free and leaves. An animal that does not live there, has no
  // drawing or stays behind is an error.
  function checkNet(errors) {
    const had = rewards.has("rd");
    const say = (w, key, what) => errors.push(`spooknet in ${w}: ${key} ${what}`);
    for (const key in NET_KINDS) if (!Object.values(NET_LIFE).some(l => l.includes(key))) say("geen water", key, "staat in geen enkele lijst");
    let turn = 0;
    for (const w of WATERS) for (const pole of w.poles ? ["n", "s"] : [""]) {
      const where = w.name + (pole ? (pole === "n" ? " (noord)" : " (zuid)") : "");
      if (w.name === "diepzee" || w.name === "grot") { if (NET_LIFE[w.name]) say(where, "lijst", "hoort hier niet: hier komt geen spooknet"); continue; }
      try {
        let sd = 1;
        for (; sd < 600; sd++) { aquarium = null; newVariant(w.name === "wadden" ? WADDEN_SEED + sd : sd, false); if (water.name === w.name && (!pole || water.pole === pole)) break; }
        const S = scene, N = S.net, list = netAnimals();
        if (!N.enabled) say(where, "moment", "staat uit");
        if (list.length < 3) say(where, "lijst", `heeft maar ${list.length} dieren`);
        // the choice: only from the list, everyone gets a turn, never the same one twice in a row
        const got = new Set(); let last = "", twice = false; const old = store.get;
        store.get = (key, d) => key === NET_LAST ? last : old(key, d);
        try { for (let i = 0; i < 400; i++) { const key = pickNetAnimal(); if (key === last) twice = true; got.add(last = key); } } finally { store.get = old; }
        if (twice) say(where, "keuze", "geeft twee keer achter elkaar hetzelfde dier");
        for (const key of list) if (!got.has(key)) say(where, key, "komt nooit aan de beurt");
        for (const key of got) if (!list.includes(key)) say(where, key, "staat niet in de lijst");
        for (const key of list) {
          const A = ANIMALS[key];
          if (!A || !NET_KINDS[key]) { say(where, key, "bestaat niet"); continue; }
          if (!(A.life && A.life[w.name]) && !(A.visits && A.visits[w.name])) say(where, key, "komt in dit water niet voor");
          if (pole && !onPole(key, pole)) say(where, key, "hoort bij de andere pool");
          // half of them with the lap of thanks round the diver
          turn++; if (turn % 2) rewards.add("rd"); else rewards.delete("rd");
          startNet(N, key);
          if (N.shape.empty) { say(where, key, "heeft geen tekening"); continue; }
          if (N.w > 260 * u) say(where, key, "is te groot voor het net");
          N.x = W * 0.5; diverMode = true;
          let f = 0, free = 0;
          for (; f < 60 * 40 && N.active; f += 3) {
            if (N.state === "drift") { diver.x = N.x - 40 * u; diver.y = N.y + 20 * u; }
            if (N.state === "free" && !free) free = f;
            drawNet(N, 3);
            if (!isFinite(N.animal.x + N.animal.cy + N.animal.rot + N.x + N.y)) { say(where, key, "raakt zijn plek kwijt"); break; }
          }
          if (!free) say(where, key, "komt niet vrij");
          else if (N.active || N.animal.t > 39) say(where, key, "blijft hangen");
          N.active = false;
        }
      } catch (e) { errors.push(`spooknet in ${where}: ${e.message}`); }
    }
    if (had) rewards.add("rd"); else rewards.delete("rd");
    diverMode = false;
    // the turtle in a net on the floor is gone, and an old aquarium code that holds it still opens, with everything else
    if (PROP_KEYS.includes("netturtle") || GROUND_DRAW.netturtle || !RETIRED.has("netturtle") || !AQ_BASE.includes("netturtle")) errors.push("bodemnet: netturtle is niet netjes met pensioen");
    try {
      const keys = ["netturtle", "bell", "chest", "crab"], code = keys.reduce((m, k) => m | 1n << BigInt(AQ_ALL.indexOf(k)), 0n), aq = parseAq(`aq-0-${(77).toString(36)}-${code.toString(36)}`);
      if (!aq) errors.push("bodemnet: een oude aquariumcode opent niet");
      else {
        aquarium = { water: aq.water, set: aq.set, shiny: aq.shiny }; newVariant(aq.seed, false);
        for (const k of ["bell", "chest"]) if (!scene.ground.some(g => g.kind === k)) errors.push(`bodemnet: ${k} ontbreekt in een oud aquarium`);
        if (!scene.crabs.length) errors.push("bodemnet: de krab ontbreekt in een oud aquarium");
        if (scene.ground.some(g => g.kind === "netturtle" || g.kind === "gone")) errors.push("bodemnet: het net staat nog in een oud aquarium");
        frame(last + 33, true);
      }
    } catch (e) { errors.push("bodemnet: " + e.message); }
    aquarium = null;
  }

  // ---- what grows in every water ----------------------------------------------------------------
  // Every water can have a landscape of its own in FLORA. A water without an entry keeps the old leafy plant
  // (kelpBack and kelpFront in 02-scene.js). All dice come from the side stream "decor", so a shared ocean keeps
  // its animals, finds and shinies whatever is changed here; it is only looks. An entry has:
  //
  //   build(s)      makes and returns the landscape d (kept as scene.decor), after every find has its spot
  //   far(d)        the backdrop with silhouettes in the distance; it also paints the water itself (drawn once, layer "far")
  //   back(d)       what stands still behind the sand and the finds (drawn once, in the layer "back")
  //   front(d)      what lies in front on the sand (drawn once, in the layer "lip"); it stays under the line where the
  //                 floor animals walk, so it never covers an animal or a find
  //   live(d, k)    what moves, every frame, behind the finds
  //   sand(d)       the floor itself, instead of the sand (front then draws its front edge over the foot of the finds)
  //   top(d, k)     what hangs in front of everything, every frame; only at the edges, clear of the finds
  //   lights(d, k)  what gives light, drawn after the night falls ("lighter")
  //   thumb(w)      the plants in the logbook picture of the water
  //
  //   more(s, d, n) adds one more thing with a perch, bigger as n grows, and returns the list it stands in (when the finds leave too little room)
  //
  // and d can have:
  //   perches       spots for the hidden seahorses: { at: () => [x, y], color }, at least three
  //   also          { find: [[x, y], ...] }: scenery that looks like a find counts as that find in the lamp, if this
  //                 ocean has it (a coral on the reef wall is coral too)
  //   bubbles       x-positions where bubbles rise
  //   dip(x)        how far the floor falls away at x (0 where a find lies)
  //   crabY(x)      where the crabs walk, if that is not the floor
  const FLORA = {};
  const DECOR_BIG = new Set(["wreck", "plane", "whalefall", "city", "ruins", "statue", "arch", "volcano", "vent", "car", "phonebox", "bell", "mine"]);

  function buildDecor(s) {
    const F = FLORA[water.name];
    s.decor = null;
    if (!F) return;
    s.decor = sub("decor", () => F.build(s));
    s.kelpBack = []; s.kelpFront = [];
    s.hidden = sub("hidden", () => hideSeahorses(s));
  }
  // Three seahorses, each on its own spot, and never behind a find. Is there too little room (a wreck across a whole
  // phone screen), then the water grows something extra, taller each time, until all three can be found.
  function hideSeahorses(s) {
    const F = FLORA[water.name], d = s.decor, out = [], tried = new Set();
    for (let extra = 0; out.length < 3 && extra < 40; extra++) {
      const had = out.length, grown = extra ? F.more(s, d, extra) : null;
      for (const p of shuffle(d.perches.filter(q => !tried.has(q)))) {
        tried.add(p);
        const at = p.at();
        if (out.length < 3 && !hardToSee(s, at) && !out.some(o => Math.hypot(o.at()[0] - at[0], o.at()[1] - at[1]) < 26 * u)) out.push(p);
      }
      if (grown && out.length === had) grown.pop(); // it did not help, so it does not grow here
    }
    return out.map((perch, i) => ({ k: i, perch, found: false, dir: chance(0.5) ? 1 : -1, flash: 0 }));
  }
  const moreX = s => range(Math.max(24 * u, s.floorL + 14 * u), Math.min(W - 24 * u, s.floorR - 14 * u));
  function hardToSee(s, [x, y]) {
    if (x < 14 * u || x > W - 14 * u || y < Math.max(24 * u, 52) || y > H - 60 * u) return true; // off the screen, or under the buttons
    return s.ground.some(g => Math.abs(g.x - x) < (g.kind === "statue" ? Math.max(g.w * 0.5, g.s * RUIN_W) : g.w * 0.5) + 8 * u && y > sandY(g.x) - (g.kind === "statue" ? g.s * RUIN_H : DECOR_BIG.has(g.kind) ? Math.max(g.w * 0.62, (g.s || 0) * 2.3) : Math.max(g.w * 0.6, (g.s || 0) * 1.3)));
  }
  const decorHas = what => !!(scene.decor && FLORA[water.name] && FLORA[water.name][what]);
  const decorDo = (what, k) => { const F = scene.decor && FLORA[water.name]; if (F && F[what]) F[what](scene.decor, k); };

  // ---- shared tools ---------------------------------------------------------
  // A smooth closed shape through a ring of points.
  function ringPath(pts) {
    const p = new Path2D(), n = pts.length, mid = i => [(pts[i % n][0] + pts[(i + 1) % n][0]) / 2, (pts[i % n][1] + pts[(i + 1) % n][1]) / 2];
    p.moveTo(...mid(0));
    for (let i = 1; i <= n; i++) p.quadraticCurveTo(pts[i % n][0], pts[i % n][1], ...mid(i));
    p.closePath();
    return p;
  }
  // The highest point of a ring of points at x (or null when x is outside it).
  function topOf(pts, x) {
    let top = null;
    for (let i = 0; i < pts.length; i++) {
      const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % pts.length];
      if ((x1 <= x) === (x2 <= x)) continue;
      const y = y1 + (y2 - y1) * (x - x1) / (x2 - x1);
      if (top === null || y < top) top = y;
    }
    return top;
  }
  // A shape in flat bands of light: the light top edge, the colour itself and the darker foot, all inside its outline.
  function banded(path, colors, steps) {
    ctx.fillStyle = colors[0]; ctx.fill(path);
    ctx.save(); ctx.clip(path);
    for (let i = 1; i < colors.length; i++) { ctx.save(); ctx.translate(0, steps[i - 1]); ctx.fillStyle = colors[i]; ctx.fill(path); ctx.restore(); }
    ctx.restore();
  }
  // the stretches of floor behind the big finds, where the landscape stays low
  const bigSpots = s => s.ground.filter(g => DECOR_BIG.has(g.kind)).map(g => [g.x, g.w * 0.5]);
  // Spots for things of half width w that keep clear of the big finds and of each other; near the finds they get smaller.
  function spreadSpots(s, n, wMin, wMax, lo, hi, apart = 0.8) {
    const taken = bigSpots(s), out = [];
    for (let i = 0; i < n; i++) {
      let best = null;
      for (let tries = 0; tries < 16; tries++) {
        const x = range(lo, hi);
        const room = Math.min(...taken.map(([tx, tw]) => Math.abs(tx - x) - tw), ...out.map(o => Math.abs(o.x - x) - o.w * apart), wMax,
          s.floorL > 0 ? x - s.floorL : wMax, s.floorR < W ? s.floorR - x : wMax); // nothing sticks out over the edge of the abyss
        if (!best || room > best.room) best = { x, room };
      }
      if (best.room < wMin) continue;
      out.push({ x: best.x, w: range(Math.max(wMin, Math.min(best.room, wMax) * 0.8), Math.min(best.room, wMax)) });
    }
    return out;
  }
  // A rock with ledges: its sides step in under a ledge and out again above it, so there are overhangs and hollows.
  function ledgeRock(x, w, h, rough = 1) {
    const by = sandY(Math.max(0, Math.min(W, x))) + 22 * u, side = dir => {
      const ledge = range(0.5, 0.68), out = range(0.86, 1.08), under = range(0.52, 0.7);
      return [[1, 0], [0.92, 0.16], [under + 0.1, ledge - 0.2], [under, ledge - 0.09], [out, ledge], [out * 0.97, ledge + 0.1], [range(0.62, 0.78), 0.86]]
        .map(([fx, fy]) => [x + dir * w * fx * (1 + range(-0.04, 0.04) * rough), by - h * fy]);
    };
    const top = [-0.42, -0.12, 0.18, 0.46].map(fx => [x + w * fx, by - h * range(0.93, 1.05)]);
    return { x, w, h, by, pts: [...side(-1), ...top, ...side(1).reverse()] };
  }
  // the dark under the ledges, and hollows to hide in
  function drawHollows(m, dark) {
    ctx.fillStyle = dark;
    const n = m.pts.length;
    for (const [i, dir] of [[3, -1], [n - 4, 1]]) {
      const [ux, uy] = m.pts[i], [ox, oy] = m.pts[i + (dir < 0 ? 1 : -1)];
      ctx.beginPath(); ctx.moveTo(ox, oy + 3 * u);
      ctx.quadraticCurveTo(ux - dir * m.w * 0.12, oy + 2 * u, ux - dir * m.w * 0.3, uy + m.h * 0.02);
      ctx.quadraticCurveTo(ux - dir * m.w * 0.12, uy + m.h * 0.12, ux + dir * m.w * 0.12, uy + m.h * 0.2);
      ctx.closePath(); ctx.fill();
    }
    for (const c of m.caves || []) {
      ctx.beginPath(); ctx.moveTo(c.x - c.w, c.y);
      ctx.bezierCurveTo(c.x - c.w * 1.1, c.y - c.h * 0.9, c.x - c.w * 0.3, c.y - c.h * 1.15, c.x + c.w * 0.15, c.y - c.h);
      ctx.bezierCurveTo(c.x + c.w * 0.8, c.y - c.h * 0.95, c.x + c.w * 1.1, c.y - c.h * 0.4, c.x + c.w, c.y);
      ctx.quadraticCurveTo(c.x, c.y + c.h * 0.18, c.x - c.w, c.y); ctx.fill();
    }
  }
  // Spots on the sand in front of everything: the further forward (lower on the screen), the bigger. The top of each
  // stays well under the line where the animals walk.
  function frontSpots(s, n) {
    const out = [];
    for (let i = 0; i < n; i++) {
      const x = range(s.floorL, s.floorR), room = H - sandY(x), f = range(0.45, 1.05);
      const y = sandY(x) + room * f, size = Math.min(room * f - 20 * u, 62 * u);
      // the middle of the screen stays open: that is where the buttons are, and a view of clean sand
      if (size < 9 * u || (Math.abs(x / W - 0.5) < 0.2 && rng() < 0.6)) continue;
      out.push({ x, y, size: size * range(0.7, 1), type: rng(), turn: range(-1, 1), c: rng() });
    }
    return out.sort((a, b) => a.y - b.y);
  }

  // ---- the coral reef -------------------------------------------------------
  const REEF_ROCK = ["#c8929a", "#94647a", "#6b4a6c", "#3d2f4e"], REEF_COLORS = ["#ff7f6b", "#f2a2c0", "#b877e8", "#ffb347", "#e85d75", "#6fd3c1", "#e8d06a", "#7fb0e8"];
  const FAN_COLORS = ["#b04ac0", "#e0508a", "#f08a3a", "#d8b030", "#c83a4a"];

  // one piece of coral of size z on the rock; everything is rolled when the reef is built
  function rollCoral(x, y, z, types) {
    const c = { x, y, z, type: pick(types), color: pick(REEF_COLORS), lean: range(-0.18, 0.18) };
    if (c.type === "stag") {
      c.segs = [];
      const grow = (px, py, a, len, d) => {
        const qx = px + Math.cos(a) * len, qy = py + Math.sin(a) * len;
        c.segs.push([px, py, qx, qy, d]);
        if (d > 0) for (const sd of [-1, 1]) grow(qx, qy, a + sd * range(0.25, 0.6), len * range(0.66, 0.84), d - 1);
      };
      for (const a of [-0.55, 0, 0.55]) grow(0, 0, -Math.PI / 2 + a + range(-0.12, 0.12), z * 0.34, 2);
    } else if (c.type === "fingers") c.f = Array.from({ length: 5 }, (_, i) => [(i - 2) * 0.2 + range(-0.05, 0.05), range(0.45, 1)]);
    else if (c.type === "whips") c.f = Array.from({ length: 6 }, (_, i) => [(i - 2.5) * 0.14, range(0.8, 1.5), range(-0.3, 0.3)]);
    return c;
  }
  function drawReefCoral(c, extra) {
    const z = c.z, col = sh(c.color, extra), dark = sh(c.color, extra + 0.24), light = sh(c.color, extra - 0.12);
    ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(c.lean);
    ctx.lineCap = "round";
    if (c.type === "table") {
      // a flat table on a short foot: light on top, dark underneath
      ctx.fillStyle = dark;
      ctx.beginPath(); ctx.moveTo(-z * 0.14, z * 0.1); ctx.quadraticCurveTo(-z * 0.1, -z * 0.25, -z * 0.7, -z * 0.42); ctx.lineTo(z * 0.7, -z * 0.42); ctx.quadraticCurveTo(z * 0.1, -z * 0.25, z * 0.14, z * 0.1); ctx.fill();
      ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, -z * 0.45, z * 0.86, z * 0.13, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = light; ctx.beginPath(); ctx.ellipse(-z * 0.06, -z * 0.49, z * 0.72, z * 0.07, 0, 0, TAU); ctx.fill();
    } else if (c.type === "stag") {
      ctx.strokeStyle = col;
      for (const [a, b, p, q, d] of c.segs) { ctx.lineWidth = z * (0.055 + d * 0.03); ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(p, q); ctx.stroke(); }
      ctx.fillStyle = light; ctx.beginPath();
      for (const [, , p, q, d] of c.segs) if (!d) { ctx.moveTo(p + z * 0.04, q); ctx.arc(p, q, z * 0.04, 0, TAU); }
      ctx.fill();
    } else if (c.type === "brain") {
      ctx.fillStyle = dark; ctx.beginPath(); ctx.ellipse(0, z * 0.08, z * 0.62, z * 0.56, 0, Math.PI, TAU); ctx.fill();
      ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, z * 0.02, z * 0.58, z * 0.5, 0, Math.PI, TAU); ctx.fill();
      ctx.strokeStyle = dark; ctx.lineWidth = Math.max(0.8, z * 0.035); ctx.beginPath();
      for (const r of [0.2, 0.36, 0.48]) for (let a = Math.PI; a <= TAU + 0.01; a += 0.22) { const q = r + Math.sin(a * 9) * 0.03, px = Math.cos(a) * q * z, py = Math.sin(a) * q * z * 0.86; a === Math.PI ? ctx.moveTo(px, py) : ctx.lineTo(px, py); }
      ctx.stroke();
    } else if (c.type === "fingers") {
      for (const [fx, fh] of c.f) { ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect((fx - 0.085) * z, -fh * z, 0.17 * z, (fh + 0.1) * z, 0.085 * z); ctx.fill(); ctx.fillStyle = light; ctx.beginPath(); ctx.ellipse(fx * z, (-fh + 0.08) * z, 0.06 * z, 0.05 * z, 0, 0, TAU); ctx.fill(); }
    } else if (c.type === "whips") {
      ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, z * 0.045); ctx.beginPath();
      for (const [fx, fh, b] of c.f) { ctx.moveTo(fx * z * 0.4, 0); ctx.quadraticCurveTo((fx - b * 0.4) * z, -fh * z * 0.5, (fx * 1.6 + b) * z, -fh * z); }
      ctx.stroke();
    } else {
      // a leafy lettuce coral: three curled plates
      for (const [dx, r] of [[-0.3, 0.36], [0.32, 0.34], [0, 0.44]]) {
        ctx.fillStyle = dx ? dark : col;
        ctx.beginPath(); ctx.moveTo(dx * z * 0.4, z * 0.08); ctx.quadraticCurveTo((dx - r) * z * 1.1, -z * 0.12, (dx - r) * z, -z * r * 1.3);
        for (let i = 1; i <= 4; i++) ctx.quadraticCurveTo((dx - r + (i - 0.5) * r / 2) * z, -z * r * (1.75 - (i % 2) * 0.12), (dx - r + i * r / 2) * z, -z * r * 1.35);
        ctx.quadraticCurveTo((dx + r) * z * 1.1, -z * 0.12, dx * z * 0.4, z * 0.08); ctx.fill();
      }
    }
    ctx.restore();
  }
  // A sea fan: one flat net of fine branches. Its picture is made once and then leans with the water.
  function rollFan(x, y, h) {
    const segs = [], ends = [];
    const grow = (px, py, a, len, d) => {
      const qx = px + Math.cos(a) * len, qy = py + Math.sin(a) * len;
      segs.push([px, py, qx, qy, d]);
      if (d > 0) for (const sd of d > 3 ? [-1, 0, 1] : [-1, 1]) grow(qx, qy, a + sd * range(0.2, 0.42) + range(-0.06, 0.06), len * range(0.7, 0.88), d - 1);
      else ends.push([qx, qy]);
    };
    grow(0, 0, -Math.PI / 2 + range(-0.12, 0.12), h * 0.24, 5);
    const top = Math.max(...ends.map(e => -e[1])), f = h / top;
    for (const g of segs) for (let i = 0; i < 4; i++) g[i] *= f;
    return { x, y, h, segs, ph: range(0, TAU), color: pick(FAN_COLORS), wide: Math.max(...segs.map(g => Math.abs(g[2]))) + 3 * u, img: null, lean: 0 };
  }
  function fanPicture(f) {
    const keep = ctx, c = document.createElement("canvas"), z = dpr;
    c.width = Math.max(1, Math.ceil(f.wide * 2 * z)); c.height = Math.max(1, Math.ceil((f.h + 6 * u) * z));
    ctx = c.getContext("2d"); ctx.scale(z, z); ctx.translate(f.wide, f.h + 3 * u);
    ctx.lineCap = "round"; ctx.strokeStyle = sh(f.color, 0.12);
    for (let d = 5; d >= 0; d--) { ctx.lineWidth = Math.max(0.9, f.h * (0.008 + d * d * 0.0016)); ctx.beginPath(); for (const g of f.segs) if (g[4] === d) { ctx.moveTo(g[0], g[1]); ctx.lineTo(g[2], g[3]); } ctx.stroke(); }
    ctx = keep;
    f.img = c; f.z = z;
  }
  // a spot halfway up the fan, on one of its branches; it leans along
  const fanPerch = (f, i) => ({ at: () => { const g = f.segs.filter(q => q[4] === 2 && q[3] < -f.h * 0.5), [, , x, y] = g[Math.floor(g.length * (i ? 0.75 : 0.25))]; return [f.x + x - y * f.lean, f.y + y]; }, color: f.color });

  FLORA.rif = {
    build(s) {
      const d = { mounds: [], corals: [], fans: [], patches: [], low: [], also: {}, bubbles: [] };
      const lo = s.floorL > 0 ? s.floorL + 40 * u : -30 * u, hi = s.floorR < W ? s.floorR - 40 * u : W + 30 * u;
      // the low wall that runs on behind everything, with an opening of clean sand here and there
      const gaps = Array.from({ length: Math.max(1, Math.round((hi - lo) / (430 * u))) }, () => [range(lo, hi), range(26, 46) * u]);
      const o1 = range(0, TAU), o2 = range(0, TAU);
      const wall = x => {
        let h = (34 + 13 * Math.sin(x / (47 * u) + o1) + 8 * Math.sin(x / (17 * u) + o2)) * u;
        for (const [gx, gw] of gaps) h *= Math.min(1, Math.max(0, (Math.abs(x - gx) - gw * 0.5) / gw));
        if (s.floorL > 0) h *= Math.min(1, Math.max(0, (x - s.floorL) / (70 * u)));
        if (s.floorR < W) h *= Math.min(1, Math.max(0, (s.floorR - x) / (70 * u)));
        return h;
      };
      for (let x = lo; x <= hi + 1; x += 9 * u) d.low.push([x, sandY(x) - wall(x)]);
      // the high parts, with ledges, hollows and overhangs, where there is room between the big finds
      for (const m of spreadSpots(s, Math.round((hi - lo) / (150 * u)), 46 * u, 165 * u, lo, hi, 0.58)) {
        const edge = Math.min(1, Math.abs(m.x / W - 0.5) * 2), rock = ledgeRock(m.x, m.w, Math.min(H * 0.42, m.w * range(0.95, 1.4) * (0.8 + edge * 0.6)));
        rock.caves = Array.from({ length: m.w > 85 * u ? 2 : 1 }, (_, i) => ({ x: m.x + m.w * (i ? 0.34 : -0.22) * range(0.7, 1.2), y: rock.by - rock.h * range(0.16, 0.3), w: m.w * range(0.13, 0.22), h: rock.h * range(0.13, 0.2) }));
        d.mounds.push(rock);
      }
      d.mounds.sort((a, b) => b.h - a.h);
      const TOP = ["table", "table", "stag", "stag", "brain", "fingers", "whips", "leaf"], FACE = ["brain", "leaf", "fingers", "leaf"];
      for (const m of d.mounds) {
        m.corals = []; m.patches = [];
        m.steps = Array.from({ length: Math.round(m.h / (22 * u)) }, () => ({ x: m.x + m.w * range(-0.42, 0.42), y: m.by - m.h * range(0.2, 0.86), w: m.w * range(0.1, 0.26), d: range(-3, 3) * u }));
        for (let x = m.x - m.w * 0.9; x < m.x + m.w * 0.9; x += range(17, 34) * u) { const y = topOf(m.pts, x); if (y !== null) m.corals.push(rollCoral(x, y + 5 * u, range(20, 40) * u, TOP)); }
        for (let i = 0; i < m.w * m.h / (1500 * u * u); i++) {
          const x = m.x + m.w * range(-0.62, 0.62), y = m.by - m.h * range(0.14, 0.86);
          if (topOf(m.pts, x) > y - 12 * u || m.caves.some(c => Math.abs(c.x - x) < c.w * 1.4 && y < c.y + 8 * u && y > c.y - c.h * 1.4)) continue;
          if (rng() < 0.45) m.corals.push(rollCoral(x, y, range(12, 22) * u, FACE));
          else m.patches.push({ x, y, r: range(5, 13) * u, color: pick(REEF_COLORS), ph: range(0, TAU) });
        }
        m.corals.sort((a, b) => a.y - b.y);
      }
      for (let x = lo; x < hi; x += range(24, 52) * u) if (wall(x) > 18 * u) d.corals.push(rollCoral(x, sandY(x) - wall(x) + 6 * u, range(14, 28) * u, TOP));
      // sea fans grow out from behind the edge of the rock: first on the high parts, then along the low wall
      const roots = [...d.mounds.flatMap(m => [[m.x - m.w * range(0.3, 0.62), m], [m.x + m.w * range(0.3, 0.62), m]]).filter(([x]) => x > 24 * u && x < W - 24 * u)];
      for (const [x, m] of roots.slice(0, 7)) d.fans.push(rollFan(x, topOf(m.pts, x) + 12 * u, range(58, 96) * u));
      for (let i = 0; d.fans.length < 4 && i < 30; i++) {
        const x = range(Math.max(30 * u, s.floorL + 60 * u), Math.min(W - 30 * u, s.floorR - 60 * u));
        if (i < 24 && bigSpots(s).some(([gx, gw]) => Math.abs(gx - x) < gw + 30 * u)) continue;
        d.fans.push(rollFan(x, sandY(x) - wall(x) + 10 * u, range(74, 104) * u));
      }
      d.perches = d.fans.flatMap(f => [fanPerch(f, 0), fanPerch(f, 1)]);
      d.front = frontSpots(s, Math.round((s.floorR - s.floorL) / (34 * u))).map(f => ({ ...f, coral: rollCoral(f.x + f.size * f.turn * 0.4, f.y - f.size * 0.3, f.size * 0.62, ["brain", "fingers", "leaf", "stag", "brain"]) }));
      d.also.coral = [...d.mounds.flatMap(m => m.corals), ...d.corals].filter((c, i) => i % 3 === 0).map(c => [c.x, c.y - c.z * 0.3]);
      d.bubbles = d.mounds.map(m => m.x);
      // two rows of reef in the distance
      d.rows = [[0.3, 0.13, 150], [0.21, 0.11, 105]].map(([base, amp, len]) => ({ base, amp, len: len * u, o: [range(0, TAU), range(0, TAU), range(0, TAU)] }));
      return d;
    },
    more(s, d, n) {
      const x = moreX(s), f = rollFan(x, sandY(x) + 6 * u, (90 + n * 6) * u);
      d.fans.push(f); d.perches.push(fanPerch(f, 0), fanPerch(f, 1));
      return d.fans;
    },
    far(d) {
      ctx.fillStyle = bgGrad; ctx.fillRect(0, 0, W, H);
      const floor = H * (1 - scene.sand.frac), k = tallScreen() ? 0.62 : 1;
      d.rows.forEach((r, i) => {
        ctx.fillStyle = i ? "rgba(9,56,86,0.5)" : "rgba(16,92,122,0.42)";
        ctx.beginPath(); ctx.moveTo(-10, H);
        for (let x = -10; x <= W + 10; x += 6 * u) {
          // broad flat-topped hills with a crumbly edge of coral on them
          const a = Math.sin(x / r.len + r.o[0]) + 0.5 * Math.sin(x / (r.len * 0.43) + r.o[1]), hill = 0.5 + 0.5 * Math.tanh(a * 1.8);
          const crumb = (Math.abs(Math.sin(x / (9 * u) + r.o[2])) * 5 + Math.abs(Math.sin(x / (23 * u))) * 7) * u * (i ? 1 : 0.7);
          ctx.lineTo(x, floor - H * k * (r.base * 0.35 + r.amp * 1.5 * hill) - crumb);
        }
        ctx.lineTo(W + 10, H); ctx.fill();
      });
    },
    back(d) {
      const rock = e => REEF_ROCK.map(c => sh(c, e));
      for (const m of d.mounds) {
        const c = rock(0.2);
        banded(ringPath(m.pts), [c[0], c[1], c[2]], [7 * u, m.h * 0.42]);
        drawHollows(m, c[3]);
        // worn edges in the rock: short flat ledges that catch the light
        ctx.fillStyle = c[0]; ctx.globalAlpha = 0.35; ctx.beginPath();
        for (const e of m.steps) { ctx.moveTo(e.x - e.w, e.y); ctx.quadraticCurveTo(e.x, e.y - 5 * u, e.x + e.w, e.y + e.d); ctx.quadraticCurveTo(e.x, e.y + 1 * u, e.x - e.w, e.y); }
        ctx.fill(); ctx.globalAlpha = 1;
        for (const p of m.patches) {
          ctx.fillStyle = sh(p.color, 0.36); ctx.beginPath();
          for (let a = 0; a <= TAU + 0.01; a += TAU / 14) ctx.lineTo(p.x + Math.cos(a) * p.r * (1 + 0.18 * Math.sin(a * 3 + p.ph)), p.y + Math.sin(a) * p.r * 0.62 * (1 + 0.18 * Math.sin(a * 3 + p.ph)));
          ctx.fill();
        }
        for (const q of m.corals) drawReefCoral(q, 0.2);
      }
      const p = new Path2D(), l = d.low, c = rock(0.16);
      p.moveTo(l[0][0], H); for (const [x, y] of l) p.lineTo(x, y); p.lineTo(l[l.length - 1][0], H); p.closePath();
      banded(p, [c[0], c[1], c[2]], [6 * u, 22 * u]);
      for (const q of d.corals) drawReefCoral(q, 0.1);
    },
    front(d) {
      for (const f of d.front) {
        const w = f.size * 1.25, h = f.size * 0.62;
        ctx.fillStyle = "rgba(40,30,20,0.16)"; ctx.beginPath(); ctx.ellipse(f.x, f.y + h * 0.1, w * 1.15, h * 0.24, 0, 0, TAU); ctx.fill();
        const p = ringPath([[f.x - w, f.y + h * 0.2], [f.x - w * 0.86, f.y - h * 0.5], [f.x - w * 0.3, f.y - h * (0.85 + f.turn * 0.1)], [f.x + w * 0.35, f.y - h * (0.8 - f.turn * 0.15)], [f.x + w * 0.9, f.y - h * 0.42], [f.x + w, f.y + h * 0.2]]);
        banded(p, [sh(REEF_ROCK[0]), sh(REEF_ROCK[1]), sh(REEF_ROCK[2])], [h * 0.14, h * 0.5]);
        drawReefCoral(f.coral, 0);
      }
    },
    live(d) {
      for (const f of d.fans) {
        if (!f.img || f.z !== dpr) fanPicture(f);
        const n = near(f.x, f.y - f.h * 0.6, 100 * u);
        f.lean = Math.sin(t * 0.75 + f.ph) * 0.07 + current * 0.09 + (n ? Math.sign(f.x - diver.x || 1) * 0.2 * n : 0);
        ctx.save(); ctx.translate(f.x, f.y); ctx.transform(1, 0, -f.lean, 1, 0, 0);
        ctx.drawImage(f.img, -f.wide, -f.h - 3 * u, f.img.width / f.z, f.img.height / f.z);
        ctx.restore();
      }
    },
    thumb() {
      ctx.fillStyle = "rgba(16,92,122,0.5)"; ctx.beginPath(); ctx.moveTo(0, 90); ctx.lineTo(0, 46); ctx.quadraticCurveTo(22, 30, 44, 50); ctx.quadraticCurveTo(76, 58, 92, 38); ctx.quadraticCurveTo(108, 32, 120, 44); ctx.lineTo(120, 90); ctx.fill();
      ctx.fillStyle = "#574c5a"; ctx.beginPath(); ctx.moveTo(0, 80); ctx.lineTo(0, 48); ctx.quadraticCurveTo(20, 40, 38, 50); ctx.quadraticCurveTo(42, 56, 30, 60); ctx.quadraticCurveTo(48, 70, 78, 68); ctx.quadraticCurveTo(84, 60, 80, 54); ctx.quadraticCurveTo(98, 44, 120, 52); ctx.lineTo(120, 80); ctx.fill();
      ctx.lineCap = "round"; ctx.strokeStyle = "#b04ac0"; ctx.lineWidth = 1.4; ctx.beginPath(); for (let i = -3; i <= 3; i++) { ctx.moveTo(100, 50); ctx.quadraticCurveTo(100 + i * 2, 38, 100 + i * 5, 28 + Math.abs(i) * 2); } ctx.stroke();
      ctx.fillStyle = "#ff7f6b"; ctx.beginPath(); ctx.ellipse(18, 38, 14, 3, 0, 0, TAU); ctx.fill(); ctx.fillRect(16, 38, 4, 8);
      ctx.fillStyle = "#ffb347"; ctx.beginPath(); ctx.ellipse(58, 70, 9, 8, 0, Math.PI, TAU); ctx.fill();
    },
  };

  // ---- the deep sea ----------------------------------------------------------
  // No sun and no plants: glass sponges, sea pens and black smokers. What light there is comes from the vents, from
  // the animals and from lamps. A faint haze over the floor keeps the outlines of the finds readable.
  const PEN_COLORS = ["#d8705a", "#c890d0", "#e0a868", "#7fb8c8"], SMOKER = ["#5e5450", "#3e3836", "#26211f"];
  function rollSmoker(x, h) {
    const by = sandY(x) + 14 * u;
    // a few chimneys that grew together, the tallest in the middle
    const pipes = [[0, 1], [-0.24, range(0.5, 0.72)], [0.22, range(0.36, 0.6)], [0.42, range(0.18, 0.3)], [-0.42, range(0.14, 0.28)]].map(([dx, f]) => ({
      x: x + dx * h * range(0.8, 1.1), h: h * f, w: h * range(0.085, 0.12), bend: range(-0.05, 0.05) * h, knobs: Array.from({ length: 5 }, () => range(-0.35, 0.35)),
    }));
    return { x, h, by, pipes, ph: range(0, TAU) };
  }
  function drawSmoker(v) {
    ctx.fillStyle = sh(SMOKER[2]);
    ctx.beginPath(); ctx.moveTo(v.x - v.h * 0.7, v.by); ctx.quadraticCurveTo(v.x - v.h * 0.3, v.by - v.h * 0.24, v.x, v.by - v.h * 0.26); ctx.quadraticCurveTo(v.x + v.h * 0.34, v.by - v.h * 0.2, v.x + v.h * 0.74, v.by); ctx.fill();
    for (const p of [...v.pipes].sort((a, b) => b.h - a.h)) {
      const L = [], R = [], n = p.knobs.length;
      for (let i = 0; i <= n; i++) {
        const f = i / n, w = p.w * (1.55 - f * 0.95) * (1 + (p.knobs[i] || 0)), cx = p.x + p.bend * f * f, y = v.by - p.h * f;
        L.push([cx - w, y]); R.push([cx + w * 0.92, y - p.h * 0.04 * (i % 2)]);
      }
      const path = new Path2D(), ring = [...L, ...R.reverse()];
      ring.forEach(([x, y], i) => i ? path.lineTo(x, y) : path.moveTo(x, y)); path.closePath();
      ctx.fillStyle = sh(SMOKER[1], -0.12); ctx.fill(path);
      ctx.save(); ctx.clip(path);
      ctx.translate(-p.w * 0.75, 0); ctx.fillStyle = sh(SMOKER[0], -0.15); ctx.fill(path); ctx.restore();
      // the hot mouth
      const mx = p.x + p.bend, my = v.by - p.h;
      ctx.fillStyle = "#d8682e"; ctx.beginPath(); ctx.ellipse(mx, my + 1 * u, p.w * 0.5, p.w * 0.2, 0, 0, TAU); ctx.fill();
      p.mx = mx; p.my = my;
    }
  }
  // Glass sponges: a woven glass basket, a goblet on a long glass stalk, or a branching one.
  const rollSponge = (x, y, h) => ({ x, y, h, type: pick(["basket", "basket", "goblet", "vase"]), lean: range(-0.16, 0.16), color: pick(["#dcecf2", "#cfe0ea", "#e8e4d4"]) });
  function drawGlassSponge(g) {
    const h = g.h, line = sh(g.color, -0.1), body = sh(g.color, 0.12), dark = sh("#5a7488", -0.1);
    ctx.save(); ctx.translate(g.x, g.y); ctx.rotate(g.lean); ctx.lineCap = "round";
    ctx.strokeStyle = line; ctx.lineWidth = Math.max(0.8, h * 0.012);
    // a tuft of glass threads holds it in the mud
    ctx.beginPath(); for (let i = -2; i <= 2; i++) { ctx.moveTo(i * h * 0.015, -h * 0.08); ctx.lineTo(i * h * 0.04, h * 0.03); } ctx.stroke();
    const path = new Path2D();
    let y0 = -h * 0.04, y1 = -h, w0 = h * 0.05, w1 = h * 0.15;
    if (g.type === "goblet") { y0 = -h * 0.6; w0 = h * 0.03; w1 = h * 0.19; ctx.lineWidth = h * 0.028; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(h * 0.03, -h * 0.3, 0, y0); ctx.stroke(); }
    else if (g.type === "vase") { y1 = -h * 0.72; w1 = h * 0.25; w0 = h * 0.07; }
    path.moveTo(-w0, y0); path.bezierCurveTo(-w1 * 1.15, y0 + (y1 - y0) * 0.35, -w1 * 0.95, y0 + (y1 - y0) * 0.75, -w1, y1);
    path.lineTo(w1, y1); path.bezierCurveTo(w1 * 0.95, y0 + (y1 - y0) * 0.75, w1 * 1.15, y0 + (y1 - y0) * 0.35, w0, y0); path.closePath();
    ctx.globalAlpha = 0.5; ctx.fillStyle = body; ctx.fill(path); ctx.globalAlpha = 1;
    ctx.save(); ctx.clip(path);
    ctx.lineWidth = Math.max(0.7, h * 0.009); ctx.beginPath();
    for (let i = -7; i <= 7; i++) for (const sd of [-1, 1]) { ctx.moveTo(i * w1 * 0.3, y0); ctx.lineTo(i * w1 * 0.3 + sd * w1 * 1.3, y1); }
    for (let i = 1; i < 9; i++) { const y = y0 + (y1 - y0) * i / 9; ctx.moveTo(-w1 * 1.2, y); ctx.quadraticCurveTo(0, y + w1 * 0.18, w1 * 1.2, y); }
    ctx.stroke(); ctx.restore();
    // the open top with its frilly rim
    ctx.fillStyle = dark; ctx.beginPath(); ctx.ellipse(0, y1, w1, w1 * 0.28, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = line; ctx.lineWidth = Math.max(1, h * 0.018); ctx.stroke();
    ctx.restore();
  }
  // Sea pens: a feather in the mud. When something comes near, a wave of blue light runs up it (they really do that).
  const PEN_N = 12;
  function rollPen(x, h) {
    const p = { x, y: sandY(x) + 8 * u, h, lean: range(-0.12, 0.12), bend: range(-0.02, 0.02), ph: range(0, TAU), color: pick(PEN_COLORS), wave: -1, rest: range(4, 30) };
    movePen(p);
    return p;
  }
  function movePen(p) {
    const n = near(p.x, p.y - p.h * 0.6, 100 * u);
    let a = -Math.PI / 2 + p.lean, x = p.x, y = p.y;
    const sway = Math.sin(t * 0.6 + p.ph) * 0.018 + current * 0.022 + (n ? Math.sign(p.x - diver.x || 1) * 0.05 * n : 0);
    p.pts = [[x, y, a]];
    for (let i = 1; i <= PEN_N; i++) { a += sway + p.bend; x += Math.cos(a) * p.h / PEN_N; y += Math.sin(a) * p.h / PEN_N; p.pts.push([x, y, a]); }
    return n;
  }
  function drawPen(p) {
    const col = sh(p.color, -0.16), pts = p.pts;
    ctx.strokeStyle = sh(p.color, 0.06); ctx.lineWidth = p.h * 0.034; ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
    ctx.fillStyle = col; ctx.beginPath();
    for (let i = 3; i <= PEN_N; i++) {
      const [x, y, a] = pts[i], len = p.h * 0.21 * Math.sin((i - 1.6) / (PEN_N - 0.6) * Math.PI * 0.9 + 0.15);
      for (const sd of [-1, 1]) {
        const r = a + sd * 0.85, nx = Math.cos(r), ny = Math.sin(r), ox = -ny * sd, oy = nx * sd;
        ctx.moveTo(x, y); ctx.quadraticCurveTo(x + nx * len * 0.5 + ox * len * 0.3, y + ny * len * 0.5 + oy * len * 0.3, x + nx * len, y + ny * len); ctx.quadraticCurveTo(x + nx * len * 0.5 - ox * len * 0.02, y + ny * len * 0.5 - oy * len * 0.02, x, y);
      }
    }
    ctx.fill();
  }
  const penPerch = (p, i) => ({ at: () => { const q = p.pts[i ? 10 : 7]; return [q[0], q[1]]; }, color: p.color });

  FLORA.diepzee = {
    build(s) {
      const d = { rocks: [], smokers: [], sponges: [], pens: [], also: {}, bubbles: [] };
      const lo = s.floorL > 0 ? s.floorL + 50 * u : 0, hi = s.floorR < W ? s.floorR - 50 * u : W, wide = hi - lo;
      const spots = spreadSpots(s, Math.max(2, Math.round(wide / (170 * u))), 34 * u, 110 * u, lo, hi, 1);
      spots.forEach((m, i) => {
        if (i % 3 === 1) d.smokers.push(rollSmoker(m.x, Math.min(m.w * 1.7, range(95, 150) * u)));
        else { const r = ledgeRock(m.x, m.w, m.w * range(0.5, 0.85)); r.caves = [{ x: m.x + m.w * range(-0.3, 0.3), y: r.by - r.h * 0.3, w: m.w * 0.18, h: r.h * 0.22 }]; d.rocks.push(r); }
      });
      // glass sponges on the rocks and in small groups in the mud
      for (const r of d.rocks) for (let i = 0; i < 3; i++) { if (rng() < 0.35) continue; const x = r.x + r.w * (i - 1) * 0.42 + range(-8, 8) * u, y = topOf(r.pts, x); if (y !== null) d.sponges.push(rollSponge(x, y + 11 * u, range(30, 62) * u)); }
      const away = x => !bigSpots(s).some(([gx, gw]) => Math.abs(gx - x) < gw + 8 * u);
      for (let i = 0; i < Math.round(wide / (330 * u)) + 1; i++) {
        const cx = range(lo, hi);
        for (let j = 0; j < 3; j++) { const x = cx + (j - 1) * range(26, 44) * u; if (away(x) && x > s.floorL && x < s.floorR) d.sponges.push(rollSponge(x, sandY(x) + 9 * u, [1, 0.55, 0.75][j] * range(62, 104) * u)); }
      }
      d.sponges.sort((a, b) => a.y - b.y);
      // sea pens stand in the open mud, in loose rows
      const pens = Math.max(5, Math.round(wide / (95 * u)));
      for (let i = 0; i < pens * 3 && d.pens.length < pens; i++) {
        const x = range(lo + 16 * u, hi - 16 * u);
        if ((i < pens * 2 && !away(x)) || d.pens.some(p => Math.abs(p.x - x) < 24 * u)) continue;
        d.pens.push(rollPen(x, range(66, 128) * u));
      }
      d.perches = d.pens.flatMap(p => [penPerch(p, 0), penPerch(p, 1)]);
      d.front = frontSpots(s, Math.round((s.floorR - s.floorL) / (40 * u)));
      d.also.vent = d.smokers.map(v => [v.x, v.by - v.h * 0.6]);
      d.also.sponges = d.sponges.map(g => [g.x, g.y - g.h * 0.5]);
      d.bubbles = d.smokers.map(v => v.x);
      // the distance: a ridge with a field of chimneys on it
      d.ridge = [range(0, TAU), range(0, TAU)];
      d.spires = Array.from({ length: Math.round(W / (75 * u)) }, () => ({ x: rng() * W, h: range(0.07, 0.24) * H * (tallScreen() ? 0.7 : 1), w: range(7, 15) * u, hot: rng() < 0.3, row: rng() < 0.5 ? 0 : 1 }));
      return d;
    },
    more(s, d, n) {
      const p = rollPen(moreX(s), (100 + n * 6) * u);
      d.pens.push(p); d.perches.push(penPerch(p, 0), penPerch(p, 1));
      return d.pens;
    },
    far(d) {
      const floor = H * (1 - scene.sand.frac), g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, "#050b18"); g.addColorStop(0.4, "#071628"); g.addColorStop(Math.min(0.9, floor / H - 0.04), "#12384c"); g.addColorStop(1, "#071420");
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      const ridge = (x, i) => floor - H * (0.05 + (i ? 0 : 0.05) + 0.028 * Math.sin(x / (130 * u) + d.ridge[i]) + 0.016 * Math.sin(x / (41 * u) + d.ridge[1 - i]));
      for (let i = 0; i < 2; i++) {
        ctx.fillStyle = i ? "#0a2231" : "#0d2a3b";
        ctx.beginPath(); ctx.moveTo(-10, H); for (let x = -10; x <= W + 10; x += 8 * u) ctx.lineTo(x, ridge(x, i)); ctx.lineTo(W + 10, H); ctx.fill();
        for (const p of d.spires) {
          if (p.row !== i) continue;
          const y = ridge(p.x, i) + 8 * u;
          ctx.beginPath(); ctx.moveTo(p.x - p.w * 1.5, y); ctx.lineTo(p.x - p.w * 0.75, y - p.h * 0.45); ctx.lineTo(p.x - p.w * 0.8, y - p.h * 0.62); ctx.lineTo(p.x - p.w * 0.35, y - p.h); ctx.lineTo(p.x + p.w * 0.4, y - p.h * 0.97); ctx.lineTo(p.x + p.w * 0.6, y - p.h * 0.5); ctx.lineTo(p.x + p.w * 1.6, y); ctx.fill();
          if (p.hot) { const was = ctx.fillStyle; glow(p.x, y - p.h, 26 * u, "255,120,50", 0.3); ctx.fillStyle = was; }
        }
      }
    },
    back(d) {
      for (const r of d.rocks) { banded(ringPath(r.pts), [sh("#6a8494", 0.06), sh("#3a4c5a", 0.02), sh("#222e3a")], [5 * u, r.h * 0.5]); drawHollows(r, sh("#0a1018")); }
      for (const v of d.smokers) drawSmoker(v);
      for (const g of d.sponges) drawGlassSponge(g);
    },
    front(d) {
      // round pillows of old lava and dark lumps of ore, half in the mud
      for (const f of d.front) {
        const w = f.size * (f.type < 0.55 ? 1.05 : 0.5), h = f.size * (f.type < 0.55 ? 0.5 : 0.34);
        const p = ringPath([[f.x - w, f.y + h * 0.3], [f.x - w * 1.02, f.y - h * 0.5], [f.x - w * 0.5, f.y - h * (1.15 + f.turn * 0.15)], [f.x + w * 0.3, f.y - h * (1.2 - f.turn * 0.2)], [f.x + w * 1.02, f.y - h * 0.55], [f.x + w, f.y + h * 0.3]]);
        ctx.fillStyle = "rgba(0,4,10,0.35)"; ctx.beginPath(); ctx.ellipse(f.x, f.y + h * 0.12, w * 1.12, h * 0.32, 0, 0, TAU); ctx.fill();
        banded(p, [sh("#8aa2b2"), sh("#587080"), sh("#394b58")], [h * 0.13, h * 0.8]);
      }
    },
    live(d, k) {
      // the plumes of the smokers: a row of puffs that rise, grow and fade
      const n = lightDetail ? 5 : 9;
      for (const v of d.smokers) for (const p of v.pipes.slice(0, 2)) {
        if (p.mx === undefined) continue;
        for (let i = 0; i < n; i++) {
          const f = (t * 0.07 + i / n + v.ph) % 1, y = p.my - f * v.h * 1.25, x = p.mx + (Math.sin(f * 5 + t * 0.5 + v.ph) * 0.09 + current * 0.35 * f) * f * v.h;
          const r = (0.1 + f * 0.26) * v.h * (p === v.pipes[0] ? 1 : 0.7);
          ctx.globalAlpha = 0.75 * (1 - f) * Math.min(1, f * 8);
          ctx.drawImage(glowSprite(f < 0.12 ? "122,84,68" : "66,80,92"), x - r, y - r, r * 2, r * 2);
        }
      }
      ctx.globalAlpha = 1;
      for (const p of d.pens) {
        const n2 = movePen(p);
        // a wave of light when the diver comes close, and now and then by itself
        if (p.wave < 0) { p.rest -= k / 60; if (p.rest <= 0 || (n2 > 0.25 && p.rest < 24)) { p.wave = 0; p.rest = 26 + (p.ph * 7) % 14; } }
        else { p.wave += k / 60 * 0.75; if (p.wave > 1.5) p.wave = -1; }
        drawPen(p);
      }
    },
    lights(d) {
      const pulse = 0.85 + 0.15 * Math.sin(t * 2.1), pool = (x, y, r, a) => { ctx.globalAlpha = a; ctx.drawImage(glowSprite("255,120,50"), x - r, y - r * 0.24, r * 2, r * 0.48); ctx.globalAlpha = 1; };
      for (const v of d.smokers) {
        for (const p of v.pipes.slice(0, 3)) if (p.mx !== undefined) glow(p.mx, p.my, p.w * 5, "255,130,55", 0.42 * pulse);
        glow(v.x, v.by - v.h * 0.6, v.h * 1.1, "255,110,50", 0.11 * pulse);
        pool(v.x, v.by, v.h * 1.4, 0.24 * pulse);
      }
      for (const g of scene.ground) if (g.kind === "vent") pool(g.x, sandY(g.x) + 6 * u, g.s * 2.2, 0.36 * pulse);
      for (const p of d.pens) {
        if (p.wave < 0) continue;
        for (let i = 2; i <= PEN_N; i++) { const a = 1 - Math.abs(p.wave * 1.1 - i / PEN_N) * 4; if (a > 0) glow(p.pts[i][0], p.pts[i][1], p.h * 0.24, "90,220,255", a * 0.55); }
      }
    },
    thumb() {
      ctx.fillStyle = "#0d2a3b"; for (const [x, h] of [[14, 30], [44, 20], [76, 34], [92, 18]]) { ctx.beginPath(); ctx.moveTo(x - 8, 78); ctx.lineTo(x - 2, 78 - h); ctx.lineTo(x + 2, 78 - h); ctx.lineTo(x + 8, 78); ctx.fill(); }
      ctx.fillStyle = "#4a423f"; ctx.beginPath(); ctx.moveTo(74, 80); ctx.lineTo(82, 52); ctx.lineTo(84, 40); ctx.lineTo(91, 40); ctx.lineTo(94, 56); ctx.lineTo(103, 80); ctx.fill();
      glow(87, 40, 20, "255,130,55", 0.8);
      ctx.strokeStyle = "#dcecf2"; ctx.lineWidth = 1; ctx.fillStyle = "rgba(220,236,242,0.45)";
      ctx.beginPath(); ctx.moveTo(19, 76); ctx.quadraticCurveTo(14, 60, 15, 46); ctx.lineTo(27, 46); ctx.quadraticCurveTo(28, 60, 23, 76); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); for (let i = 0; i < 4; i++) { ctx.moveTo(15, 50 + i * 7); ctx.lineTo(27, 55 + i * 7); ctx.moveTo(27, 50 + i * 7); ctx.lineTo(15, 55 + i * 7); } ctx.stroke();
      ctx.strokeStyle = "#d8705a"; ctx.lineWidth = 1.6; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(50, 78); ctx.lineTo(50, 44); for (let i = 0; i < 6; i++) for (const sd of [-1, 1]) { ctx.moveTo(50, 68 - i * 4); ctx.lineTo(50 + sd * (7 - i * 0.7), 62 - i * 4); } ctx.stroke();
    },
  };

  // ---- the landscapes of the other eight waters ---------------------------------------------------
  // How an entry of FLORA works is at the top of 14-decor.js. First the tools that several waters share.

  // A picture that is drawn once and then only moved: made at the moment it is first needed, and again on another screen.
  function keepPicture(o, w, h, draw) {
    if (o.img && o.z === dpr) return;
    const keep = ctx, c = document.createElement("canvas");
    c.width = Math.max(1, Math.ceil(w * dpr)); c.height = Math.max(1, Math.ceil(h * dpr));
    ctx = c.getContext("2d"); ctx.scale(dpr, dpr);
    try { draw(); } finally { ctx = keep; }
    o.img = c; o.z = dpr; o.iw = w; o.ih = h;
  }
  // a pointed leaf from (x, y) in direction a, length len, half width w, bent sideways by b
  function leafTo(x, y, a, len, w, b = 0) {
    const cx = Math.cos(a), cy = Math.sin(a), nx = -cy, ny = cx, ex = x + cx * len + nx * b, ey = y + cy * len + ny * b;
    const mx = x + cx * len * 0.45 - nx * b * 0.2, my = y + cy * len * 0.45 - ny * b * 0.2;
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(mx + nx * w * 2, my + ny * w * 2, ex, ey);
    ctx.quadraticCurveTo(mx - nx * w * 2, my - ny * w * 2, x, y);
  }
  // Clear of every find on the floor, or only of the big ones?
  const clearOf = (s, x, room = 0, big = false) => !s.ground.some(g => g.w > 0 && (!big || DECOR_BIG.has(g.kind)) && Math.abs(g.x - x) < g.w * 0.5 + room);
  // n spots on the floor at least gap apart, first where nothing stands, then anywhere
  function floorSpots(s, n, gap, edge = 12 * u) {
    const out = [], lo = Math.max(0, s.floorL > 0 ? s.floorL + edge : 0), hi = Math.min(W, s.floorR < W ? s.floorR - edge : W);
    for (let i = 0; i < n * 6 && out.length < n; i++) {
      const x = range(lo, hi);
      if (out.some(o => Math.abs(o - x) < gap) || (i < n * 4 && !clearOf(s, x, 4 * u, true))) continue;
      out.push(x);
    }
    return out;
  }

  // ---- grass and strap weed: a tuft of blades that bend with the water ---------
  function rollTuft(x, h, o) {
    const n = o.n || 12;
    return {
      x, y: sandY(x) + 7 * u, h, w: o.w * u, ph: range(0, TAU), color: pick(o.colors), stalk: o.stalk || 0, lean: 0,
      blades: Array.from({ length: n }, (_, i) => ({ dx: ((i + 0.5) / n - 0.5) * o.spread * u + range(-3, 3) * u, f: range(0.55, 1), a: range(-0.24, 0.24) + ((i + 0.5) / n - 0.5) * (o.fan || 0), ph: range(-0.5, 0.5), dark: rng() < 0.45 })),
    };
  }
  const tuftTip = (T, b) => T.h * b.f * (b.a + T.lean + Math.sin(t * 0.95 + T.ph + b.ph) * 0.1);
  // a blade that leans far over also hangs lower at its tip
  const tuftTop = (T, b, tip) => { const h = T.h * b.f, q = tip / h; return h * (1 - Math.min(0.5, q * q * 0.75)); };
  function drawTufts(list) {
    for (const T of list) {
      const n = near(T.x, T.y - T.h * 0.5, 80 * u);
      T.lean = current * 0.3 + Math.sin(t * 0.4 + T.ph) * 0.06 + (n ? Math.sign(T.x - diver.x || 1) * 0.5 * n : 0);
      for (const dark of [true, false]) {
        ctx.fillStyle = sh(T.color, dark ? 0.24 : 0.04); ctx.beginPath();
        T.blades.forEach((b, i) => {
          if (b.dark !== dark || (lightDetail && i % 3 === 2)) return;
          const x = T.x + b.dx, h = T.h * b.f, tip = tuftTip(T, b), foot = T.stalk * h;
          if (foot) { const sx = x + tip * 0.12; ctx.moveTo(x - T.w * 0.2, T.y); ctx.lineTo(sx - T.w * 0.2, T.y - foot); ctx.lineTo(sx + T.w * 0.2, T.y - foot); ctx.lineTo(x + T.w * 0.2, T.y); }
          const x0 = x + (foot ? tip * 0.12 : 0), y0 = T.y - foot, top = tuftTop(T, b, tip), m = T.y - foot - (h - foot) * (foot ? 0.78 : 0.6), w = T.w * (foot ? 1.5 : 1);
          ctx.moveTo(x0 - T.w * 0.25, y0);
          ctx.quadraticCurveTo(x0 + tip * 0.25 - w, m, x + tip, T.y - top);
          ctx.quadraticCurveTo(x0 + tip * 0.25 + w, m, x0 + T.w * 0.25, y0);
        });
        ctx.fill();
      }
    }
  }
  // a spot two thirds up a blade
  const tuftPerch = (T, i) => ({
    at: () => { const b = T.blades[T.perch ? T.perch[i] : i]; return [T.x + b.dx + tuftTip(T, b) * 0.5, T.y - T.h * b.f * 0.68]; }, color: T.color,
  });
  function addTuft(d, T) {
    // the seahorses hold on to the longest blades, one on the left and one on the right
    const byLength = T.blades.map((b, i) => i).filter(i => !(i % 3 === 2)).sort((a, b) => T.blades[b].f - T.blades[a].f), a = byLength[0];
    T.perch = [a, byLength.slice(1).sort((p, q) => Math.abs(T.blades[q].dx - T.blades[a].dx) - Math.abs(T.blades[p].dx - T.blades[a].dx))[0]];
    d.tufts.push(T); d.perches.push(tuftPerch(T, 0), tuftPerch(T, 1));
    return T;
  }

  // ---- floating weed: a roof of leaves on the water, with strands that hang down ---
  // It is drawn behind the animals and the floating finds, so nothing disappears behind it. Every raft is one picture
  // that rides the waves; every strand is one picture that sways from its top.
  const WEED = {
    sargasso: { leaf: ["#c8a83c", "#a08a30", "#7a6826", "#5c4e20"], ball: "#e0c050", len: [6, 11], thin: 0.34, high: [44, 84], gap: 0.24, strand: [60, 170], every: 34 },
    kelp: { leaf: ["#b8a43c", "#92882e", "#6e6c28", "#4e5222"], ball: "#d8b84a", len: [16, 34], thin: 0.2, high: [30, 52], gap: 0.34, strand: [40, 90], every: 60 },
  };
  function rollWeed(kind) {
    const K = WEED[kind], d = { kind, rafts: [], strands: [] };
    let x = -40 * u;
    while (x < W + 40 * u) {
      const w = range(210, 420) * u, h = range(...K.high) * u;
      const leaves = Array.from({ length: Math.round(w / u * (kind === "kelp" ? 0.42 : 1.15)) }, () => {
        const f = range(-1, 1), e = Math.sqrt(1 - f * f), r = rng();
        return { x: f * w * 0.5, y: r * r * h * (0.35 + 0.65 * e), a: kind === "kelp" ? range(0.15, 1.5) * (chance(0.5) ? 1 : -1) + (chance(0.5) ? 0 : Math.PI) : rng() * TAU, len: range(...K.len) * u, r, ball: chance(0.15) };
      }).sort((a, b) => b.r - a.r);
      const raft = { x: x + w / 2, w, h, leaves, ph: range(0, TAU) };
      d.rafts.push(raft);
      for (let i = 0; i < w / (K.every * u); i++) {
        const dx = range(-0.42, 0.42) * w;
        d.strands.push({ x: raft.x + dx, dy: h * range(0.2, 0.45), len: range(...K.strand) * u, ph: range(0, TAU), side: chance(0.5) ? 1 : -1, tone: rng() < 0.5 ? 0 : 1, lean: 0 });
      }
      // now and then an opening where the light falls in
      x += w * (chance(K.gap) ? range(1.12, 1.24) : range(0.8, 0.9));
    }
    return d;
  }
  // how deep the weed hangs at x (a thin fringe in the openings)
  function weedDepth(d, x) {
    let h = 14 * u;
    for (const r of d.rafts) { const f = (x - r.x) / (r.w * 0.5); if (Math.abs(f) < 1) h = Math.max(h, r.h * Math.sqrt(1 - f * f) * 0.85); }
    return h;
  }
  function drawWeed(d) {
    const K = WEED[d.kind], col = K.leaf.map(c => sh(c, -0.16));
    d.strands.forEach((s, i) => {
      if (lightDetail && i % 3 === 2) return;
      const pad = 16 * u;
      keepPicture(s, pad * 2, s.len + pad, () => {
        const n = Math.max(3, Math.round(s.len / ((d.kind === "kelp" ? 15 : 8) * u))), at = f => [pad + Math.sin(f * 4 + s.ph) * 4 * u * f, f * s.len];
        ctx.strokeStyle = col[3]; ctx.lineWidth = 1.7 * u; ctx.lineCap = "round"; ctx.beginPath();
        for (let j = 0; j <= n; j++) j ? ctx.lineTo(...at(j / n)) : ctx.moveTo(...at(0)); ctx.stroke();
        for (let j = 1; j <= n; j++) {
          const [x, y] = at(j / n), sd = (j % 2 ? 1 : -1) * s.side, long = d.kind === "kelp" ? 24 * u : (13 - 5 * j / n) * u;
          ctx.fillStyle = col[(j + s.tone) % 3 ? 2 - s.tone : 1 - s.tone]; ctx.beginPath(); leafTo(x, y, Math.PI / 2 - sd * (d.kind === "kelp" ? 0.5 : 0.95), long, long * 0.17); ctx.fill();
          if (j % 3 === 1) { ctx.fillStyle = sh(K.ball, 0.05); ctx.beginPath(); ctx.arc(x - sd * 3.2 * u, y + 1 * u, 2.1 * u, 0, TAU); ctx.fill(); }
        }
      });
      const y = waveY(s.x) + s.dy, n = near(s.x, y + s.len * 0.6, 90 * u);
      s.lean = Math.sin(t * 0.7 + s.ph) * 0.1 + current * 0.24 + (n ? Math.sign(s.x - diver.x || 1) * 0.45 * n : 0);
      ctx.save(); ctx.translate(s.x, y); ctx.transform(1, 0, s.lean, 1, 0, 0); ctx.drawImage(s.img, -pad, 0, s.iw, s.ih); ctx.restore();
    });
    for (const r of d.rafts) {
      const pad = K.len[1] * u;
      keepPicture(r, r.w + pad * 2, r.h + pad * 2.4, () => {
        for (const l of r.leaves) {
          const x = l.x + r.w / 2 + pad, y = l.y + pad;
          // light on top, darker further down
          ctx.fillStyle = col[l.r < 0.3 ? 0 : l.r < 0.55 ? 1 : l.r < 0.8 ? 2 : 3];
          ctx.beginPath(); ctx.ellipse(x, y, l.len, l.len * K.thin, l.a, 0, TAU); ctx.fill();
          if (l.ball) { ctx.fillStyle = sh(K.ball, l.r * 0.2); ctx.beginPath(); ctx.arc(x + 4 * u, y + 2 * u, (d.kind === "kelp" ? 3.4 : 2.4) * u, 0, TAU); ctx.fill(); }
        }
      });
      const y = waveY(r.x), tilt = Math.atan2(waveY(r.x + r.w * 0.25) - waveY(r.x - r.w * 0.25), r.w * 0.5) * 0.8;
      ctx.save(); ctx.translate(r.x + Math.sin(t * 0.2 + r.ph) * 5 * u, y - 4 * u); ctx.rotate(tilt); ctx.drawImage(r.img, -r.w / 2 - pad, -pad, r.iw, r.ih); ctx.restore();
    }
  }
  const strandPerch = (s, f) => ({ at: () => { const y = s.len * f; return [s.x + s.lean * y + Math.sin(f * 4 + s.ph) * 4 * u * f, waveY(s.x) + s.dy + y]; }, color: "#b8983a" });

  // ---- boulders with what grows on them -------------------------------------------
  function rollBoulder(x, w, h, tilt = range(-0.12, 0.12)) {
    const by = sandY(Math.max(0, Math.min(W, x))) + 16 * u, n = 9, pts = [];
    for (let i = 0; i <= n; i++) { const a = Math.PI * (1 + i / n), r = range(0.88, 1.08); pts.push([x + Math.cos(a) * w * r, by + Math.sin(a) * h * r * (1 + Math.cos(a) * tilt)]); }
    pts.push([x + w * 0.9, by + 10 * u], [x - w * 0.9, by + 10 * u]);
    return { x, w, h, by, pts, marks: Array.from({ length: 5 }, () => [range(-0.6, 0.6), range(0.2, 0.75), range(0.1, 0.25)]) };
  }
  function drawBoulder(b, colors, e = 0.08) {
    const c = colors.map(q => sh(q, e));
    banded(ringPath(b.pts), [c[0], c[1], c[2]], [Math.min(6 * u, b.h * 0.14), b.h * 0.5]);
    ctx.fillStyle = c[2]; ctx.globalAlpha = 0.4; ctx.beginPath();
    for (const [fx, fy, fw] of b.marks) { const x = b.x + fx * b.w, y = b.by - fy * b.h; if (topOf(b.pts, x) > y - 6 * u) continue; ctx.moveTo(x - fw * b.w, y); ctx.quadraticCurveTo(x, y + 4 * u, x + fw * b.w, y - 1 * u); ctx.quadraticCurveTo(x, y + 1 * u, x - fw * b.w, y); }
    ctx.fill(); ctx.globalAlpha = 1;
  }
  // things that stand on a boulder, spread over its top
  function onBoulder(b, n, make) {
    const out = [];
    for (let i = 0; i < n; i++) { const x = b.x + b.w * ((i + 0.5) / n - 0.5) * 1.5 + range(-6, 6) * u, y = topOf(b.pts, x); if (y !== null && y < b.by - 6 * u) out.push(make(x, y + 4 * u, (x - b.x) / b.w)); }
    return out;
  }
  // a plumose anemone: a smooth stalk with a frilly plume on top
  function drawPlumose(a) {
    const h = a.h, c = sh(a.color, 0.02), d = sh(a.color, 0.26);
    ctx.save(); ctx.translate(a.x, a.y); ctx.rotate(a.lean);
    ctx.fillStyle = d; ctx.beginPath(); ctx.moveTo(-h * 0.17, h * 0.04); ctx.quadraticCurveTo(-h * 0.08, -h * 0.4, -h * 0.13, -h * 0.7); ctx.lineTo(h * 0.13, -h * 0.7); ctx.quadraticCurveTo(h * 0.08, -h * 0.4, h * 0.17, h * 0.04); ctx.fill();
    ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-h * 0.12, 0); ctx.quadraticCurveTo(-h * 0.05, -h * 0.4, -h * 0.1, -h * 0.7); ctx.lineTo(h * 0.03, -h * 0.7); ctx.quadraticCurveTo(h * 0.01, -h * 0.4, h * 0.04, 0); ctx.fill();
    for (const [dx, r, col] of [[-0.17, 0.17, d], [0.18, 0.17, d], [0, 0.2, c], [-0.1, 0.13, c], [0.12, 0.12, c]]) {
      ctx.fillStyle = col; ctx.beginPath();
      for (let i = 0; i <= 22; i++) { const q = i / 22 * TAU, rr = r * h * (i % 2 ? 1.12 : 0.86); ctx.lineTo(dx * h + Math.cos(q) * rr, -h * 0.8 + Math.sin(q) * rr * 0.72); }
      ctx.fill();
    }
    ctx.restore();
  }
  // soft coral: a stubby hand (dead man's fingers) or a little cauliflower tree
  function drawSoftCoral(a) {
    const h = a.h, c = sh(a.color, 0.02), d = sh(a.color, 0.24), l = sh(a.color, -0.08);
    ctx.save(); ctx.translate(a.x, a.y); ctx.rotate(a.lean); ctx.lineCap = "round";
    if (a.type === "hand") {
      ctx.strokeStyle = d; ctx.lineWidth = h * 0.25; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -h * 0.4); ctx.stroke();
      for (const [q, f] of [[-0.75, 0.62], [0.72, 0.6], [-0.26, 0.82], [0.24, 0.9]]) {
        ctx.strokeStyle = Math.abs(q) > 0.5 ? d : c; ctx.lineWidth = h * 0.2; ctx.beginPath(); ctx.moveTo(0, -h * 0.3); ctx.quadraticCurveTo(Math.sin(q) * h * 0.3, -h * 0.4, Math.sin(q) * h * 0.55, -h * f); ctx.stroke();
      }
    } else {
      ctx.strokeStyle = d; ctx.lineWidth = h * 0.1; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -h * 0.55);
      for (const [x, y] of [[-0.3, -0.62], [0.3, -0.6], [0.02, -0.85]]) { ctx.moveTo(0, -h * 0.35); ctx.quadraticCurveTo(x * h * 0.4, -h * 0.45, x * h, y * h); } ctx.stroke();
      for (const [x, y, r, col] of [[-0.34, -0.62, 0.2, d], [0.34, -0.58, 0.19, d], [0, -0.86, 0.22, c], [-0.17, -0.74, 0.17, c], [0.18, -0.72, 0.17, c]]) {
        ctx.fillStyle = col; ctx.beginPath(); for (let i = 0; i < 6; i++) { const q = i / 6 * TAU, px = (x + Math.cos(q) * r * 0.55) * h, py = (y + Math.sin(q) * r * 0.45) * h; ctx.moveTo(px + r * h * 0.55, py); ctx.arc(px, py, r * h * 0.55, 0, TAU); } ctx.fill();
      }
      ctx.fillStyle = l; ctx.beginPath(); for (const [x, y] of [[-0.05, -0.98], [0.08, -0.92], [-0.24, -0.8], [0.2, -0.82], [-0.38, -0.7]]) { ctx.moveTo((x + 0.045) * h, y * h); ctx.arc(x * h, y * h, h * 0.045, 0, TAU); } ctx.fill();
    }
    ctx.restore();
  }
  // low waves in the sand that the current made, and small things lying on them
  function rollRipples(s, n) {
    return Array.from({ length: n }, () => { const x = range(s.floorL, s.floorR), f = range(0.3, 1); return { x, y: sandY(x) + 13 * u + (H - sandY(x) - 16 * u) * f, w: range(40, 130) * u * (0.6 + f * 0.6), d: range(-2, 2) * u, size: 0 }; }).filter(r => r.y < H);
  }
  function drawRipples(list) {
    for (const [dy, col] of [[0, "rgba(0,0,0,0.11)"], [-2 * u, "rgba(255,255,255,0.12)"]]) {
      ctx.fillStyle = col; ctx.beginPath();
      for (const r of list) { ctx.moveTo(r.x - r.w, r.y + dy); ctx.quadraticCurveTo(r.x, r.y + dy - 5 * u + r.d, r.x + r.w, r.y + dy); ctx.quadraticCurveTo(r.x, r.y + dy - 1.5 * u + r.d, r.x - r.w, r.y + dy); }
      ctx.fill();
    }
  }
  function drawShell(f, color) {
    const s = f.size * 0.3;
    ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.turn * 0.5);
    ctx.fillStyle = "rgba(0,0,0,0.14)"; ctx.beginPath(); ctx.ellipse(0, s * 0.12, s * 1.1, s * 0.2, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = sh(color); ctx.beginPath(); ctx.moveTo(0, s * 0.1); ctx.bezierCurveTo(-s * 1.3, 0, -s * 0.9, -s * 0.95, 0, -s * 0.95); ctx.bezierCurveTo(s * 0.9, -s * 0.95, s * 1.3, 0, 0, s * 0.1); ctx.fill();
    ctx.strokeStyle = sh(color, 0.28); ctx.lineWidth = Math.max(0.7, s * 0.07); ctx.beginPath(); for (const q of [-0.7, -0.35, 0, 0.35, 0.7]) { ctx.moveTo(0, s * 0.06); ctx.lineTo(q * s, -s * (0.82 - Math.abs(q) * 0.35)); } ctx.stroke();
    ctx.restore();
  }
  // the water itself, with soft hills in the distance: rows of [how high above the floor, how wavy, colour]
  function farHills(d, rows) {
    ctx.fillStyle = bgGrad; ctx.fillRect(0, 0, W, H);
    const floor = H * (1 - scene.sand.frac);
    rows.forEach(([base, amp, len, color], i) => {
      ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(-10, H);
      for (let x = -10; x <= W + 10; x += 8 * u) ctx.lineTo(x, floor - H * (base + amp * (Math.sin(x / (len * u) + d.o[i]) + 0.4 * Math.sin(x / (len * 0.37 * u) + d.o[i + 1]))));
      ctx.lineTo(W + 10, H); ctx.fill();
    });
  }
  const rollO = () => [range(0, TAU), range(0, TAU), range(0, TAU), range(0, TAU)];

  // ---- the Sargasso Sea ---------------------------------------------------------------
  // A sea without a shore: a roof of golden weed over deep blue water. There is no sea floor to see, only the tops of
  // sunken mountains. Every find on the floor lies on such a top, exactly where it always lay (dip lets sandY fall away
  // between them). The crabs live in the weed (crabY).
  const PEAK = ["#93a5b2", "#5d7182", "#3d5063", "#22344a"];
  // broken ledges in the wall below, each with a lit edge, darker the deeper they lie
  function drawLedges(m, c) {
    ctx.save(); ctx.clip(m.p);
    for (const l of m.ledges) {
      if (l.y > H + 10 * u) continue;
      ctx.globalAlpha = 0.75 * Math.max(0.25, 1 - (l.y - sandY((m.a + m.b) / 2)) / (H * 0.3));
      ctx.fillStyle = c[1]; ctx.beginPath(); ctx.moveTo(l.x - l.w, l.y + 3 * u); ctx.lineTo(l.x - l.w * 0.7, l.y - 4 * u); ctx.lineTo(l.x + l.w * 0.2, l.y - 6 * u); ctx.lineTo(l.x + l.w, l.y + 1 * u); ctx.lineTo(l.x + l.w * 0.4, l.y + 5 * u); ctx.fill();
      ctx.fillStyle = c[2]; ctx.beginPath(); ctx.moveTo(l.x - l.w, l.y + 3 * u); ctx.lineTo(l.x + l.w * 0.4, l.y + 4 * u); ctx.lineTo(l.x + l.w, l.y + 1 * u); ctx.lineTo(l.x + l.w * 0.8, l.y + l.h); ctx.lineTo(l.x + l.w * 0.1, l.y + l.h * 0.7); ctx.lineTo(l.x - l.w * 0.7, l.y + l.h * 1.2); ctx.fill();
    }
    ctx.restore();
  }
  FLORA.sargasso = {
    build(s) {
      const d = { bubbles: [], also: {}, o: rollO() }, floating = g => W12_FLOAT.has(g.kind) || W13_FLOAT.has(g.kind) || !(g.w > 0);
      const spans = s.ground.filter(g => !floating(g)).map(g => { const w = g.w * 0.55 + (g.kind === "helmet" ? 100 : 20) * u; return [g.x - w, g.x + w]; });
      if (s.treasure) spans.push([s.treasure.x - 40 * u, s.treasure.x + 40 * u]);
      if (s.octopus) {
        // it gets the same place the scene gives it in a moment (remap in 02-scene.js)
        const o = s.octopus, x = o.x >= s.floorL && o.x <= s.floorR ? o.x : s.floorL + (((o.x % W) + W) % W) / W * (s.floorR - s.floorL);
        spans.push([x - 70 * u, x + 70 * u]);
      }
      if (!spans.length) { const x = range(s.floorL + 0.2 * (s.floorR - s.floorL), s.floorR - 0.2 * (s.floorR - s.floorL)); spans.push([x - 60 * u, x + 60 * u]); }
      const tops = [];
      for (const q of spans.map(([a, b]) => [Math.max(a, s.floorL > 0 ? s.floorL : a), Math.min(b, s.floorR < W ? s.floorR : b)]).sort((a, b) => a[0] - b[0])) {
        const l = tops[tops.length - 1];
        // two tops close together are one mountain
        if (l && q[0] < l[1] + 56 * u) l[1] = Math.max(l[1], q[1]); else tops.push([...q]);
      }
      d.tops = tops;
      d.dip = x => {
        let e = Infinity;
        for (const [a, b] of tops) { const q = x < a ? a - x : x > b ? x - b : 0; if (q < e) e = q; if (!q) return 0; }
        const f = Math.min(1, e / (34 * u)); return f * f * (3 - 2 * f) * H * 0.5;
      };
      d.peaks = tops.map(([a, b]) => {
        const up = [], L = [], R = [], end = H + 30 * u;
        for (let x = a; x < b + 5 * u; x += 11 * u) { const q = Math.min(b, x); up.push([q, sandY(q) + (q < a + 10 * u || q > b - 10 * u ? 6 * u : 0) + range(-1, 2) * u]); }
        let xl = a, xr = b;
        for (let y = Math.max(sandY(a), sandY(b)) + 12 * u, i = 0; y < end; y += range(12, 22) * u, i++) { const out = (i % 3 === 1 ? 6 : -4) * u; xl -= out + range(0, 5) * u; xr += out + range(0, 5) * u; L.push([xl, y]); R.push([xr, y]); }
        const p = new Path2D(); [...up, ...R, [xr, end], [xl, end], ...L.reverse()].forEach((q, i) => i ? p.lineTo(...q) : p.moveTo(...q)); p.closePath();
        const room = Math.max(0, H - sandY((a + b) / 2) - 50 * u);
        const ledges = Array.from({ length: Math.round((b - a) * room / (5200 * u * u)) }, () => ({ x: range(a, b), y: H - room * range(0.02, 1), w: range(22, 54) * u, h: range(10, 26) * u })).sort((p, q) => p.y - q.y);
        return { a, b, p, ledges, cracks: Array.from({ length: Math.round((b - a) / (60 * u)) }, () => [range(a + 12 * u, b - 12 * u), range(0.25, 0.8), range(10, 26) * u]), tufts: Array.from({ length: Math.round((b - a) / (70 * u)) }, () => [range(a + 8 * u, b - 8 * u), range(5, 10) * u]) };
      });
      d.weed = rollWeed("sargasso");
      d.crabY = x => waveY(x) + weedDepth(d.weed, x);
      const long = d.weed.strands.filter(q => q.x > 20 * u && q.x < W - 20 * u).sort((a, b) => b.len - a.len);
      // the long strands keep their place on a slow device too (drawWeed skips every third there)
      d.weed.strands = [...d.weed.strands].sort((a, b) => a.x - b.x);
      d.perches = long.slice(0, 14).filter(q => d.weed.strands.indexOf(q) % 3 !== 2).flatMap(q => [strandPerch(q, 0.5), strandPerch(q, 0.85)]);
      d.bubbles = tops.map(([a, b]) => (a + b) / 2).filter(x => x > 0 && x < W);
      d.far = Array.from({ length: Math.max(3, Math.round(W / (260 * u))) }, (_, i) => ({ x: rng() * W, w: range(150, 330) * u, h: range(0.1, 0.27) * H, near: i % 2, top: range(0.1, 0.24), k: [range(0.8, 1.2), range(0.8, 1.2), range(-0.05, 0.05)] })).sort((a, b) => a.near - b.near);
      return d;
    },
    more(s, d, n) {
      const q = { x: range(30 * u, W - 30 * u), dy: 20 * u, len: (90 + n * 6) * u, ph: range(0, TAU), side: 1, tone: 0, lean: 0 };
      d.weed.strands.unshift(q); d.perches.push(strandPerch(q, 0.5), strandPerch(q, 0.85));
      return d.weed.strands;
    },
    far(d) {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, "#2f86c4"); g.addColorStop(0.35, "#155a9c"); g.addColorStop(0.72, "#082c5c"); g.addColorStop(1, "#020c20");
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      for (const m of d.far) {
        // a sunken mountain with a flat top, fading into the dark
        const y = H - m.h, q = ctx.createLinearGradient(0, y, 0, H); q.addColorStop(0, m.near ? "rgba(22,72,122,0.6)" : "rgba(26,86,142,0.42)"); q.addColorStop(1, "rgba(6,24,52,0.1)");
        ctx.fillStyle = q; ctx.beginPath(); ctx.moveTo(m.x - m.w, H);
        ctx.quadraticCurveTo(m.x - m.w * 0.42 * m.k[0], H - m.h * 0.3, m.x - m.w * m.top, y + m.h * 0.06); ctx.quadraticCurveTo(m.x, y - m.h * 0.05, m.x + m.w * m.top, y + m.h * (0.05 + m.k[2]));
        ctx.quadraticCurveTo(m.x + m.w * 0.4 * m.k[1], H - m.h * 0.35, m.x + m.w, H); ctx.fill();
      }
    },
    sand(d) {
      const c = PEAK.map(q => sh(q));
      for (const m of d.peaks) {
        banded(m.p, c, [5 * u, 17 * u, 34 * u]);
        drawLedges(m, c);
        ctx.save(); ctx.clip(m.p); ctx.fillStyle = c[3]; ctx.globalAlpha = 0.5; ctx.beginPath();
        for (const [x, f, w] of m.cracks) { const y = sandY(x) + 14 * u + (H - sandY(x)) * f * 0.8; ctx.moveTo(x - w, y); ctx.quadraticCurveTo(x, y + 5 * u, x + w, y + 1 * u); ctx.quadraticCurveTo(x, y + 1 * u, x - w, y); }
        ctx.fill(); ctx.restore();
        // short tufts of a dull red weed, the only thing that grows this deep
        ctx.fillStyle = sh("#8a4a58", 0.15); ctx.beginPath(); for (const [x, h] of m.tufts) for (const a of [-0.9, -0.3, 0.3, 0.9]) leafTo(x, sandY(x) + 5 * u, -Math.PI / 2 + a, h * 1.2, h * 0.14); ctx.fill();
      }
    },
    // the front edge of the rock, over the foot of the finds
    front(d) {
      const c = PEAK.map(q => sh(q));
      for (const m of d.peaks) { ctx.save(); ctx.clip(m.p); ctx.translate(0, 8 * u); banded(m.p, [c[1], c[1], c[2], c[3]], [2 * u, 13 * u, 32 * u]); ctx.translate(0, -8 * u); drawLedges(m, c); ctx.restore(); }
    },
    live(d) { drawWeed(d.weed); },
    thumb() {
      ctx.fillStyle = "rgba(22,72,122,0.7)"; ctx.beginPath(); ctx.moveTo(52, 84); ctx.quadraticCurveTo(72, 70, 76, 52); ctx.lineTo(90, 51); ctx.quadraticCurveTo(96, 72, 118, 84); ctx.fill();
      ctx.lineWidth = 1.4; for (const [x, h] of [[12, 26], [26, 38], [44, 22], [66, 30], [88, 24], [106, 36]]) {
        ctx.strokeStyle = "#7a6826"; ctx.beginPath(); ctx.moveTo(x, 10); ctx.lineTo(x + 2, 10 + h); ctx.stroke();
        ctx.fillStyle = "#a08a30"; ctx.beginPath(); for (let i = 0; i < h / 4; i++) leafTo(x + 1, 14 + i * 4, Math.PI / 2 + (i % 2 ? 0.9 : -0.9), 7, 1.1); ctx.fill();
      }
      for (let i = 0; i < 60; i++) { ctx.fillStyle = i % 3 ? "#a08a30" : "#c8a83c"; ctx.beginPath(); ctx.ellipse((i * 37) % 122, 8 + (i * 7) % 11, 5, 1.8, i, 0, TAU); ctx.fill(); }
    },
  };

  // ---- the kelp forest -------------------------------------------------------------------
  // Giant kelp: long stalks that rise from a knot of roots on the rock all the way to the light. Every leaf has a little
  // float of its own at its foot. At the surface the tops spread out into a roof. Rows of stalks fade into the distance.
  const KELP = ["#a8902e", "#8a8030", "#b89a3c", "#77782c"];
  function rollKelp(x, front) {
    const h = sandY(x) - 6 * u, n = Math.max(9, Math.round(h / ((front ? 44 : 40) * u)));
    return { x, h, n, ph: range(0, TAU), lean: range(-0.07, 0.07), w: range(2.6, 4) * u, color: pick(KELP), side: chance(0.5) ? 1 : -1, len: range(46, 66) * u, bends: Array.from({ length: n + 1 }, () => range(-0.25, 0.25)), pts: null };
  }
  function moveKelp(p) {
    const pts = p.pts || (p.pts = []), step = p.h / p.n, y0 = sandY(p.x) + 8 * u;
    for (let i = 0; i <= p.n; i++) {
      const f = i / p.n, y = y0 - i * step, q = pts[i] || (pts[i] = [0, 0]);
      const nr = near(p.x, y, 110 * u);
      q[2] = ((q[2] || 0) * 0.94) + (nr ? Math.sign(p.x - diver.x || 1) * nr * 2.4 * u : 0); // pushed aside, and slowly back
      q[0] = p.x + p.lean * p.h * f + Math.sin(t * 0.45 + p.ph + f * 4.2) * 15 * u * Math.pow(f, 0.8) + current * 46 * u * f * f + q[2];
      q[1] = Math.max(y, waveY(q[0]) + 6 * u);
    }
  }
  function drawGiantKelp(p, extra) {
    if (!p.pts || p.pts.length <= p.n) moveKelp(p);
    const pts = p.pts, tilt = current * 0.5;
    ctx.strokeStyle = sh(p.color, extra + 0.2); ctx.lineWidth = p.w; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length - 1; i++) ctx.quadraticCurveTo(pts[i][0], pts[i][1], (pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2);
    ctx.stroke();
    // leaves on both sides: those in the light a tone lighter
    for (let tone = 0; tone < 2; tone++) {
      ctx.fillStyle = sh(p.color, extra + (tone ? 0 : 0.2)); ctx.beginPath();
      for (let i = 2; i <= p.n; i++) for (const sd of [-1, 1]) {
        if ((i + (sd * p.side > 0 ? 0 : 1)) % 2 !== tone || (lightDetail && sd * p.side < 0)) continue;
        const [x, y] = pts[i], f = i / p.n, a = (sd > 0 ? 0 : Math.PI) + sd * (0.72 - f * 0.45 + p.bends[i] * 1.6 + Math.sin(t * 0.8 + p.ph + i * 0.9) * 0.16) + tilt * (sd > 0 ? -0.5 : -0.5);
        const len = p.len * (0.62 + 0.38 * Math.sin(f * 2.8 + 0.3)), bend = sd * len * (0.3 + 0.16 * Math.sin(t * 0.8 + p.ph + i));
        leafTo(x + Math.cos(a) * 5 * u, y + Math.sin(a) * 5 * u, a, len, len * 0.075, bend);
      }
      ctx.fill();
    }
    ctx.fillStyle = sh("#d8b84a", extra); ctx.beginPath();
    for (let i = 2; i <= p.n; i++) { const sd = i % 2 ? p.side : -p.side, x = pts[i][0] + sd * 5 * u, y = pts[i][1]; ctx.moveTo(x + 4.4 * u, y); ctx.ellipse(x, y, 4.4 * u, 2.9 * u, sd * 0.2, 0, TAU); }
    ctx.fill();
  }
  const kelpPerch = (p, i) => ({ at: () => { if (!p.pts) moveKelp(p); const q = p.pts[i]; return [q[0], q[1] + p.h / p.n * 0.4]; }, color: "#b09a40" });
  function drawKelpRoots(x, y, s) {
    ctx.strokeStyle = sh("#6a5426", 0.12); ctx.lineCap = "round"; ctx.lineWidth = s * 0.13; ctx.beginPath();
    for (let i = 0; i < 9; i++) { const q = (i / 8 - 0.5) * 2; ctx.moveTo(x + q * s * 0.1, y - s * 0.5); ctx.quadraticCurveTo(x + q * s * 0.65, y - s * 0.4, x + q * s * 0.8, y + s * 0.14); }
    ctx.stroke();
    ctx.strokeStyle = sh("#94783a", 0.04); ctx.lineWidth = s * 0.06; ctx.beginPath();
    for (let i = 0; i < 6; i++) { const q = (i / 5 - 0.5) * 1.7; ctx.moveTo(x + q * s * 0.1, y - s * 0.52); ctx.quadraticCurveTo(x + q * s * 0.6, y - s * 0.44, x + q * s * 0.74, y + s * 0.1); }
    ctx.stroke();
  }
  // a low bush of red weed
  function drawRedWeed(r) {
    ctx.fillStyle = sh(r.color, 0.14); ctx.beginPath();
    for (const [a, f] of r.f) leafTo(r.x + a * 6 * u, r.y, -Math.PI / 2 + a, r.h * f, r.h * 0.07, a * 6 * u);
    ctx.fill();
  }
  const rollRed = (x, y) => ({ x, y, h: range(16, 32) * u, color: pick(["#b04a52", "#8e3a5a", "#c06a4a"]), f: Array.from({ length: 9 }, (_, i) => [(i - 4) * 0.24 + range(-0.08, 0.08), range(0.6, 1)]) });
  FLORA.kelpwoud = {
    build(s) {
      const d = { kelp: [], fore: [], rocks: [], red: [], perches: [], also: {}, bubbles: [], o: rollO() };
      const wide = Math.min(W, s.floorR) - Math.max(0, s.floorL), groups = Math.max(3, Math.round(wide / (200 * u)));
      for (const x of floorSpots(s, groups, 95 * u, 20 * u)) {
        const n = 1 + Math.floor(rng() * 2.6);
        for (let i = 0; i < n; i++) { const q = x + (i - (n - 1) / 2) * range(24, 40) * u; if (q > s.floorL + 6 * u && q < s.floorR - 6 * u) d.kelp.push(rollKelp(q)); }
      }
      // a few in front, only at the sides, where no find stands
      for (const x of [range(-0.01, 0.05) * W, range(0.95, 1.01) * W]) if (x > s.floorL && x < s.floorR && clearOf(s, x, 26 * u)) d.fore.push(rollKelp(x, true));
      for (const m of spreadSpots(s, Math.round(wide / (150 * u)), 26 * u, 78 * u, Math.max(0, s.floorL), Math.min(W, s.floorR), 0.9)) d.rocks.push(rollBoulder(m.x, m.w, m.w * range(0.4, 0.75)));
      for (const b of d.rocks) d.red.push(...onBoulder(b, 3, rollRed));
      for (const x of floorSpots(s, Math.round(wide / (70 * u)), 26 * u)) d.red.push(rollRed(x, sandY(x) + 8 * u));
      for (const p of d.kelp) { const a = Math.max(2, Math.round(p.n * 0.22)), b = Math.round(p.n * 0.5); d.perches.push(kelpPerch(p, a), kelpPerch(p, b)); }
      d.weed = rollWeed("kelp");
      d.bubbles = d.kelp.map(p => p.x);
      d.front = frontSpots(s, Math.round(wide / (62 * u)));
      d.rows = [0, 1].map(i => Array.from({ length: Math.round(W / ((i ? 58 : 44) * u)) }, () => ({ x: rng() * W, w: range(1.6, 3) * u * (1 + i * 0.6), ph: range(0, TAU), side: chance(0.5) ? 1 : -1 })));
      return d;
    },
    more(s, d) { const p = rollKelp(moreX(s)); d.kelp.push(p); d.perches.push(kelpPerch(p, Math.round(p.n * 0.35)), kelpPerch(p, Math.round(p.n * 0.6))); return d.kelp; },
    far(d) {
      farHills(d, [[0.1, 0.03, 160, "rgba(38,110,84,0.45)"]]);
      // the light comes in from above, golden through the leaves
      const g = ctx.createLinearGradient(0, 0, 0, H * 0.7); g.addColorStop(0, "rgba(226,226,120,0.34)"); g.addColorStop(1, "rgba(226,226,120,0)"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H * 0.7);
      d.rows.forEach((row, i) => {
        ctx.fillStyle = ctx.strokeStyle = i ? "rgba(26,84,58,0.55)" : "rgba(48,122,86,0.42)"; ctx.lineCap = "round";
        for (const p of row) {
          const at = y => p.x + Math.sin(y / (110 * u) + p.ph) * 9 * u;
          ctx.lineWidth = p.w; ctx.beginPath(); for (let y = 0; y <= H; y += 24 * u) y ? ctx.lineTo(at(y), y) : ctx.moveTo(at(0), 0); ctx.stroke();
          ctx.beginPath(); for (let y = 10 * u, j = 0; y < H * 0.86; y += (i ? 30 : 24) * u, j++) { const q = 0.75 + 0.45 * Math.sin(j * 2.4 + p.ph); leafTo(at(y), y, j % 2 ? q : Math.PI - q, (i ? 36 : 25) * u, (i ? 3.2 : 2.2) * u, (j % 2 ? 1 : -1) * (i ? 10 : 7) * u); } ctx.fill();
        }
      });
    },
    back(d) {
      for (const b of d.rocks) drawBoulder(b, ["#8a8a68", "#5a5f48", "#3a4034"]);
      for (const r of d.red) drawRedWeed(r);
      for (const p of d.kelp) drawKelpRoots(p.x, sandY(p.x) + 10 * u, 22 * u);
    },
    front(d) {
      for (const f of d.front) { const c = ["#9a9474", "#6c684e", "#4a4a38"].map(q => sh(q)); ctx.fillStyle = "rgba(0,0,0,0.16)"; ctx.beginPath(); ctx.ellipse(f.x, f.y + 1 * u, f.size * 0.66, f.size * 0.13, 0, 0, TAU); ctx.fill(); banded(ringPath(pebble(f)), c, [f.size * 0.07, f.size * 0.26]); }
    },
    live(d) { drawWeed(d.weed); for (const p of d.kelp) { moveKelp(p); drawGiantKelp(p, 0.14); } },
    top(d) { for (const p of d.fore) { moveKelp(p); drawGiantKelp(p, -0.05); } },
    thumb() {
      for (const [x, c] of [[14, "#5f6a2c"], [38, "#8a8030"], [62, "#5f6a2c"], [84, "#a8902e"], [106, "#77782c"]]) {
        ctx.strokeStyle = ctx.fillStyle = c; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x, 78); ctx.quadraticCurveTo(x + 5, 44, x - 1, 8); ctx.stroke();
        ctx.beginPath(); for (let i = 0; i < 9; i++) leafTo(x + 2, 70 - i * 7, i % 2 ? -0.3 : Math.PI + 0.3, 14, 1.8, i % 2 ? 3 : -3); ctx.fill();
        ctx.fillStyle = "#d8b84a"; ctx.beginPath(); for (let i = 0; i < 9; i++) { const q = x + 2 + (i % 2 ? 2 : -2); ctx.moveTo(q + 1.4, 70 - i * 7); ctx.arc(q, 70 - i * 7, 1.4, 0, TAU); } ctx.fill();
      }
      ctx.fillStyle = "#92882e"; ctx.beginPath(); for (let i = 0; i < 22; i++) leafTo((i * 29) % 120, 9 + (i % 3) * 2, i % 2 ? 0.2 : Math.PI - 0.2, 14, 2); ctx.fill();
    },
  };
  // a worn stone on the sand, seen from the side (its top stays under the line where the animals walk)
  const pebble = f => { const w = f.size * 0.6, h = f.size * (0.34 + f.type * 0.16); return [[f.x - w, f.y], [f.x - w * 0.8, f.y - h * 0.8], [f.x - w * 0.1, f.y - h * (1.1 + f.turn * 0.1)], [f.x + w * 0.75, f.y - h * 0.85], [f.x + w, f.y], [f.x, f.y + h * 0.2]]; };

  // ---- the cave -----------------------------------------------------------------------------
  // Bare rock and dripstone: pillars that grew together, stalagmites with rings, pools of light from the opening. Nothing
  // grows here. The hidden seahorses hold on to the tips of the stalagmites.
  const DRIP = ["#8e9694", "#5c666a", "#3c474e", "#232c34"];
  // the outline of a dripstone from its foot (y0) to its tip (y1), wider and narrower in rings
  function dripShape(x, y0, y1, w, tip, seedy) {
    const L = [], R = [], n = Math.max(6, Math.round(Math.abs(y1 - y0) / (11 * u)));
    for (let i = 0; i <= n; i++) {
      const f = i / n, q = w * (tip + (1 - tip) * Math.pow(1 - f, 1.25)) * (1 + 0.08 * Math.sin(i * 1.9 + seedy) + 0.07 * Math.sin(i * 0.8 + seedy * 2)), c = x + Math.sin(f * 2 + seedy) * w * 0.14;
      L.push([c - q, y0 + (y1 - y0) * f]); R.push([c + q, y0 + (y1 - y0) * f]);
    }
    return [...L, ...R.reverse()];
  }
  function drawDrip(pts, w, e = 0) {
    const p = new Path2D(); pts.forEach((q, i) => i ? p.lineTo(...q) : p.moveTo(...q)); p.closePath();
    const c = DRIP.map(q => sh(q, e));
    ctx.fillStyle = c[1]; ctx.fill(p);
    ctx.save(); ctx.clip(p);
    ctx.fillStyle = c[0]; ctx.save(); ctx.translate(-w * 1.25, 0); ctx.fill(p); ctx.restore();
    ctx.fillStyle = c[2]; ctx.save(); ctx.translate(w * 0.8, 0); ctx.fill(p); ctx.restore();
    // the rings the drops left behind
    ctx.strokeStyle = c[3]; ctx.globalAlpha = 0.4; ctx.lineWidth = 1.2 * u; ctx.beginPath();
    const n = pts.length / 2; for (let i = 2; i < n - 1; i += 2) { const [x0, y] = pts[i], x1 = pts[pts.length - 1 - i][0]; ctx.moveTo(x0, y); ctx.quadraticCurveTo((x0 + x1) / 2, y + (x1 - x0) * 0.16, x1, y); } ctx.stroke();
    ctx.restore();
  }
  function rollMite(x, h) { const w = h * range(0.15, 0.24) + 4 * u, y = sandY(x) + 12 * u; return { x, h, w, y, k: range(0, 9), pts: null }; }
  const miteTip = m => [m.x + Math.sin(2 + m.k) * m.w * 0.14, m.y - m.h];
  const mitePerch = (m, f) => ({ at: () => { const q = miteTip(m); return [m.x + (q[0] - m.x) * f + m.w * (f < 0.9 ? 0.5 : 0), m.y - m.h * f]; }, color: "#a8b0ac" });
  FLORA.grot = {
    build(s) {
      const d = { mites: [], pillars: [], rocks: [], perches: [], also: {}, bubbles: [], o: rollO() };
      const lo = Math.max(0, s.floorL), hi = Math.min(W, s.floorR), wide = hi - lo;
      for (const m of spreadSpots(s, Math.max(1, Math.round(wide / (330 * u))), 22 * u, 58 * u, lo + 30 * u, hi - 30 * u, 2.6)) d.pillars.push({ x: m.x, w: m.w * 0.85, k: range(0, 9), waist: range(0.42, 0.62), thin: range(0.42, 0.62) });
      for (const m of spreadSpots(s, Math.round(wide / (120 * u)), 24 * u, 74 * u, lo, hi, 0.9)) d.rocks.push(rollBoulder(m.x, m.w, m.w * range(0.35, 0.7)));
      for (const x of floorSpots(s, Math.max(4, Math.round(wide / (120 * u))), 44 * u)) for (const [dx, f] of [[0, 1], [range(16, 26), 0.55], [-range(14, 24), 0.38]]) { const q = x + dx * u; if (q > lo + 8 * u && q < hi - 8 * u) d.mites.push(rollMite(q, range(64, 150) * u * f)); }
      d.mites.sort((a, b) => b.h - a.h);
      for (const m of d.mites) if (m.h > 44 * u) d.perches.push(mitePerch(m, 0.97), mitePerch(m, 0.6));
      d.bubbles = d.rocks.map(b => b.x);
      d.front = frontSpots(s, Math.round(wide / (44 * u)));
      d.arch = [0, 1, 2].map(i => ({ top: Array.from({ length: 26 }, () => range(0, 1)), low: Array.from({ length: 26 }, () => range(0, 1)), i }));
      return d;
    },
    more(s, d, n) { const m = rollMite(moreX(s), (80 + n * 6) * u); d.mites.push(m); d.perches.push(mitePerch(m, 0.97), mitePerch(m, 0.6)); return d.mites; },
    far(d) {
      ctx.fillStyle = bgGrad; ctx.fillRect(0, 0, W, H);
      const ox = (scene.cave ? scene.cave.ox : 0.5) * W, R = Math.max(W * 0.55, H * 0.5);
      const g = ctx.createRadialGradient(ox, H * 0.16, 10, ox, H * 0.3, R); g.addColorStop(0, "rgba(96,176,196,0.5)"); g.addColorStop(0.45, "rgba(46,110,136,0.25)"); g.addColorStop(1, "rgba(10,30,44,0)");
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // three halls behind each other: each a frame of rock with dripstones from above and below
      const floor = H * (1 - scene.sand.frac);
      for (const a of d.arch) {
        const deep = 2 - a.i, col = ["rgba(24,62,80,0.55)", "rgba(16,44,60,0.62)", "rgba(10,28,40,0.7)"][a.i];
        ctx.fillStyle = col;
        const edge = x => Math.pow(Math.min(1, Math.abs(x - ox) / (W * (0.62 - a.i * 0.03))), 2.2);
        for (const up of [true, false]) {
          const v = up ? a.top : a.low, n = v.length - 1, Y = f => up ? f * H : floor - f * H;
          ctx.beginPath(); ctx.moveTo(-10, up ? -5 : H + 5);
          for (let i = 0; i <= n; i++) {
            const x = i / n * W, base = (up ? 0.1 : 0.03) + deep * 0.045 + edge(x) * (up ? 0.46 : 0.42), spike = v[i] > 0.45 ? (v[i] - 0.3) * (up ? 0.24 : 0.17) * (0.6 + deep * 0.3) : 0, half = W / n * 0.5;
            const b0 = (up ? 0.1 : 0.03) + deep * 0.045 + edge(x - half) * (up ? 0.46 : 0.42), b1 = (up ? 0.1 : 0.03) + deep * 0.045 + edge(x + half) * (up ? 0.46 : 0.42);
            ctx.lineTo(x - half, Y(b0)); ctx.quadraticCurveTo(x - half * 0.25, Y(base + spike * 0.1), x, Y(base + spike)); ctx.quadraticCurveTo(x + half * 0.25, Y(base + spike * 0.1), x + half, Y(b1));
          }
          ctx.lineTo(W + 10, up ? -5 : H + 5); ctx.fill();
        }
      }
    },
    back(d) {
      const c = scene.cave;
      for (const p of d.pillars) {
        const y0 = sandY(p.x) + 14 * u, open = c && Math.abs(p.x / W - c.ox) < c.ow * 0.9, y1 = c ? roofY(p.x) - 6 * u : 0, mid = y0 + (y1 - y0) * p.waist;
        // under the opening no roof: there it stays a stump
        if (open) { drawDrip(dripShape(p.x, y0, y0 - H * 0.2, p.w, 0.06, p.k), p.w); continue; }
        const low = dripShape(p.x, y0, mid, p.w, p.thin, p.k), up = dripShape(p.x, y1, mid, p.w * 1.1, p.thin * 0.9, p.k + 1.3), n = low.length / 2, m = up.length / 2;
        // both halves become one outline, so the light falls over the whole pillar
        const top = up.slice(0, m).reverse(), topR = up.slice(m);
        const left = [...low.slice(0, n), ...top.slice(1)], right = [...low.slice(n).reverse(), ...topR.slice(1)], k = Math.min(left.length, right.length);
        drawDrip([...left.slice(0, k), ...right.slice(0, k).reverse()], p.w);
      }
      for (const b of d.rocks) drawBoulder(b, ["#6f7a7c", "#454f56", "#2b343c"], 0);
      for (const m of d.mites) drawDrip(dripShape(m.x, m.y, m.y - m.h, m.w, 0.05, m.k), m.w, -0.08);
    },
    front(d) { for (const f of d.front) banded(ringPath(pebble(f)), ["#7c8688", "#525c62", "#343d45"].map(q => sh(q)), [f.size * 0.07, f.size * 0.26]); },
    live() {},
    thumb() {
      ctx.fillStyle = "#3f4a50"; for (const [x, h, w] of [[18, 26, 6], [28, 14, 4], [66, 18, 5], [98, 34, 7], [110, 18, 5]]) { ctx.beginPath(); ctx.moveTo(x - w, 78); ctx.quadraticCurveTo(x - w * 0.3, 78 - h * 0.4, x - 1, 78 - h); ctx.lineTo(x + 1, 78 - h); ctx.quadraticCurveTo(x + w * 0.3, 78 - h * 0.4, x + w, 78); ctx.fill(); }
      ctx.fillStyle = "#525e64"; ctx.beginPath(); ctx.moveTo(38, 78); ctx.quadraticCurveTo(44, 44, 38, 0); ctx.lineTo(54, 0); ctx.quadraticCurveTo(47, 44, 54, 78); ctx.fill();
    },
  };

  // ---- the lagoon ----------------------------------------------------------------------------------
  // Shallow and bright: meadows of seagrass on white sand, round heads of coral here and there, sandbanks behind.
  const GRASS = { n: 13, spread: 62, w: 4.2, colors: ["#5fae4a", "#7dbb4e", "#4c9a58"] };
  FLORA.lagune = {
    build(s) {
      const d = { tufts: [], heads: [], perches: [], also: {}, bubbles: [], o: rollO() };
      const lo = Math.max(0, s.floorL), hi = Math.min(W, s.floorR), wide = hi - lo;
      // the meadows: tufts close together, with open sand between the meadows
      const beds = Array.from({ length: Math.max(2, Math.round(wide / (380 * u))) }, () => [range(lo, hi), range(70, 150) * u]);
      for (const [bx, bw] of beds) for (let x = bx - bw; x < bx + bw; x += range(26, 40) * u) if (x > lo + 6 * u && x < hi - 6 * u && !d.tufts.some(T => Math.abs(T.x - x) < 22 * u) && clearOf(s, x, 0, true)) addTuft(d, rollTuft(x, range(46, 88) * u * (1 - 0.35 * Math.abs(x - bx) / bw), GRASS));
      for (const m of spreadSpots(s, Math.round(wide / (260 * u)) + 1, 30 * u, 80 * u, lo, hi, 1.1)) {
        const b = rollBoulder(m.x, m.w, m.w * range(0.75, 1.05));
        b.corals = [...onBoulder(b, 5, (x, y) => rollCoral(x, y, range(18, 32) * u, ["brain", "table", "stag", "leaf", "fingers"]))];
        d.heads.push(b);
      }
      d.also.seagrass = d.tufts.map(T => [T.x, T.y - T.h * 0.4]);
      d.also.coral = d.heads.flatMap(b => b.corals).map(c => [c.x, c.y - c.z * 0.3]);
      d.bubbles = d.tufts.map(T => T.x);
      d.ripples = rollRipples(s, Math.round(wide / (40 * u)));
      d.front = frontSpots(s, Math.round(wide / (110 * u)));
      return d;
    },
    more(s, d, n) { addTuft(d, rollTuft(moreX(s), (80 + n * 6) * u, GRASS)); return d.tufts; },
    far(d) {
      farHills(d, [[0.17, 0.025, 210, "rgba(120,226,222,0.5)"], [0.1, 0.03, 150, "rgba(86,206,206,0.6)"], [0.04, 0.02, 120, "rgba(196,232,206,0.55)"]]);
      // dark patches of grass and coral far off on the pale sand
      const floor = H * (1 - scene.sand.frac); ctx.fillStyle = "rgba(24,128,130,0.3)"; ctx.beginPath();
      for (let i = 0; i < Math.round(W / (110 * u)); i++) { const x = ((i * 0.381 + d.o[0]) % 1) * W, y = floor - H * (0.03 + ((i * 0.27 + d.o[1]) % 1) * 0.07), w = (24 + (i * 17) % 40) * u; ctx.moveTo(x + w, y); ctx.ellipse(x, y, w, w * 0.16, 0, 0, TAU); }
      ctx.fill();
    },
    back(d) { for (const b of d.heads) { drawBoulder(b, ["#e0c8a8", "#b89a82", "#8a7268"], 0.12); for (const c of [...b.corals].sort((a, q) => a.y - q.y)) drawReefCoral(c, 0.06); } },
    front(d) { drawRipples(d.ripples); d.front.forEach((f, i) => drawShell(f, ["#f4d8c0", "#f0b8a8", "#fff4e0"][i % 3])); },
    live(d) { drawTufts(d.tufts); },
    thumb() {
      ctx.fillStyle = "rgba(196,240,226,0.6)"; ctx.beginPath(); ctx.moveTo(0, 80); ctx.lineTo(0, 60); ctx.quadraticCurveTo(40, 48, 70, 60); ctx.quadraticCurveTo(96, 66, 120, 56); ctx.lineTo(120, 80); ctx.fill();
      ctx.fillStyle = "#c0a088"; ctx.beginPath(); ctx.ellipse(94, 78, 18, 13, 0, Math.PI, TAU); ctx.fill(); ctx.fillStyle = "#ff7f6b"; ctx.beginPath(); ctx.ellipse(90, 66, 7, 5, 0, Math.PI, TAU); ctx.fill(); ctx.fillStyle = "#b877e8"; ctx.beginPath(); ctx.ellipse(103, 69, 5, 4, 0, Math.PI, TAU); ctx.fill();
      for (let i = 0; i < 22; i++) { ctx.fillStyle = i % 2 ? "#5fae4a" : "#4c9a58"; ctx.beginPath(); leafTo(8 + i * 2.8, 78, -Math.PI / 2 + Math.sin(i * 2) * 0.2 + 0.1, 16 + (i * 7) % 12, 0.9, 3); ctx.fill(); }
    },
  };

  // ---- the mangrove ----------------------------------------------------------------------------------
  // Tea-coloured water under the trees: a wall of stilt roots fading into the murk, breathing roots that stick up from
  // the mud, thin roots with sponges and sea squirts hanging from the branches, and fallen leaves.
  function rollHanger(x, len) { return { x, len, ph: range(0, TAU), w: range(2.2, 3.6) * u, lean: 0, lumps: Array.from({ length: 4 }, (_, i) => [0.62 + i * 0.07 + range(-0.03, 0.03), range(5, 11) * u, pick(["#d8743a", "#c84a5a", "#e0b048", "#7a5aa8", "#8a9a4a"]), chance(0.5) ? 1 : -1]), hairs: Array.from({ length: 7 }, () => [range(-0.8, 0.8), range(9, 20) * u]) }; }
  const hangAt = (r, f) => { const y = r.len * f; return [r.x + r.lean * y + Math.sin(f * 3 + r.ph) * 5 * u * f, waveY(r.x) - 12 * u + y]; };
  const hangPerch = (r, f) => ({ at: () => hangAt(r, f), color: "#8a7040" });
  // A hanging root with its sponges and oysters keeps its shape and only leans over: every point moves sideways by how
  // far down it is. So it is drawn once, hanging straight, and that picture is copied at a slant.
  function drawHangerShape(r) {
    const a = hangAt(r, 0), b = hangAt(r, 0.5), c = hangAt(r, 1);
    ctx.lineCap = "round"; ctx.strokeStyle = sh("#5a4428"); ctx.lineWidth = r.w; ctx.beginPath(); ctx.moveTo(...a); ctx.quadraticCurveTo(b[0], b[1], c[0], c[1]);
    ctx.stroke(); ctx.lineWidth = Math.max(0.8, r.w * 0.36); ctx.beginPath(); for (const [q, l] of r.hairs) { ctx.moveTo(c[0], c[1] - 3 * u); ctx.quadraticCurveTo(c[0] + q * l * 0.6, c[1] + l * 0.3, c[0] + q * l + r.lean * 20 * u, c[1] + l); } ctx.stroke();
    for (const [f, s, col, sd] of r.lumps) { const [x, y] = hangAt(r, f); ctx.fillStyle = sh(col, 0.1); ctx.beginPath(); ctx.ellipse(x + sd * s * 0.4, y, s * 0.72, s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = sh(col, -0.12); ctx.beginPath(); ctx.ellipse(x + sd * s * 0.3, y - s * 0.5, s * 0.36, s * 0.26, 0, 0, TAU); ctx.fill(); }
  }
  function hangerPicture(r, i) {
    const S = scene, key = "hanger" + i;
    if (!S.layers) S.layers = {};
    let c = S.layers[key];
    if (c && c.root === r && c.forW === canvas.width) return c;
    const sharp = dpr * 1.5, half = 40 * u + Math.max(0, ...r.hairs.map(([q, l]) => Math.abs(q * l))), above = 6 * u;
    const down = r.len + 14 * u + Math.max(0, ...r.hairs.map(h => h[1]));
    c = document.createElement("canvas");
    c.width = Math.ceil(half * 2 * sharp); c.height = Math.ceil((above + down) * sharp);
    Object.assign(c, { root: r, forW: canvas.width, half, above, w: c.width / sharp, h: c.height / sharp });
    const saved = ctx, lean = r.lean;
    ctx = c.getContext("2d");
    r.lean = 0;
    // the root starts at (r.x, waveY(r.x) - 12u): that point comes at (half, above) in the picture
    ctx.setTransform(sharp, 0, 0, sharp, (half - r.x) * sharp, (above - waveY(r.x) + 12 * u) * sharp);
    try { drawHangerShape(r); } finally { ctx = saved; r.lean = lean; }
    S.layers[key] = c;
    return c;
  }
  function drawHanger(r, i) {
    const n = near(r.x, waveY(r.x) + r.len * 0.6, 90 * u);
    r.lean = Math.sin(t * 0.55 + r.ph) * 0.035 + current * 0.12 + (n ? Math.sign(r.x - diver.x || 1) * 0.25 * n : 0);
    const c = hangerPicture(r, i);
    ctx.save();
    ctx.transform(1, 0, r.lean, 1, r.x, waveY(r.x) - 12 * u);
    ctx.drawImage(c, -c.half, -c.above, c.w, c.h);
    ctx.restore();
  }
  FLORA.mangrove = {
    build(s) {
      const d = { hangers: [], pegs: [], mounds: [], perches: [], also: {}, bubbles: [], o: rollO() };
      const lo = Math.max(0, s.floorL), hi = Math.min(W, s.floorR), wide = hi - lo;
      for (let i = 0, n = Math.max(4, Math.round(W / (130 * u))); i < n; i++) d.hangers.push(rollHanger((i + range(0.15, 0.85)) / n * W, H * range(0.2, 0.42) * (tallScreen() ? 0.75 : 1)));
      for (const r of d.hangers) d.perches.push(hangPerch(r, 0.72), hangPerch(r, 0.97));
      for (const m of spreadSpots(s, Math.round(wide / (170 * u)), 34 * u, 110 * u, lo, hi, 0.8)) d.mounds.push(rollBoulder(m.x, m.w, m.w * range(0.16, 0.28)));
      // breathing roots, in fields
      const fields = Array.from({ length: Math.round(wide / (210 * u)) + 1 }, () => [range(lo, hi), range(50, 120) * u]);
      for (const [fx, fw] of fields) for (let x = fx - fw; x < fx + fw; x += range(8, 17) * u) if (x > lo + 4 * u && x < hi - 4 * u) d.pegs.push({ x, h: range(12, 38) * u * (clearOf(s, x) ? 1 : 0.6), lean: range(-4, 4) * u, w: range(2, 3.4) * u, wet: rng() < 0.3 });
      d.bubbles = d.pegs.filter((p, i) => i % 6 === 0).map(p => p.x);
      d.front = frontSpots(s, Math.round(wide / (30 * u)));
      // the wall of roots: per row the trees, each with arching stilts
      d.rows = [0, 1].map(i => Array.from({ length: Math.round(W / ((i ? 190 : 120) * u)) + 1 }, (_, j) => ({ x: (j + range(0.1, 0.9)) * (i ? 190 : 120) * u, w: range(7, 13) * u * (1 + i * 0.6), top: range(0.18, 0.4), legs: Array.from({ length: 7 }, (_, l) => [(l % 2 ? 1 : -1) * range(20, 120) * u * (1 + i * 0.3), range(0, 0.22), range(2, 4.5) * u * (1 + i * 0.5)]) })));
      return d;
    },
    more(s, d, n) { const r = rollHanger(range(30 * u, W - 30 * u), H * Math.min(0.6, 0.3 + n * 0.01)); d.hangers.push(r); d.perches.push(hangPerch(r, 0.72), hangPerch(r, 0.97)); return d.hangers; },
    far(d) {
      ctx.fillStyle = bgGrad; ctx.fillRect(0, 0, W, H);
      const floor = H * (1 - scene.sand.frac) + 10 * u;
      const g = ctx.createLinearGradient(0, H * 0.25, 0, floor); g.addColorStop(0, "rgba(176,164,78,0)"); g.addColorStop(1, "rgba(138,124,52,0.4)"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      d.rows.forEach((row, i) => {
        ctx.fillStyle = ctx.strokeStyle = i ? "rgba(62,58,24,0.55)" : "rgba(104,102,46,0.5)"; ctx.lineCap = "round";
        const foot = floor - (i ? 0.02 : 0.05) * H;
        for (const p of row) {
          const y0 = H * p.top;
          ctx.beginPath(); ctx.moveTo(p.x - p.w, -5); ctx.lineTo(p.x + p.w, -5); ctx.quadraticCurveTo(p.x + p.w * 0.7, y0, p.x, y0 + H * 0.16); ctx.quadraticCurveTo(p.x - p.w * 0.7, y0, p.x - p.w, -5); ctx.fill();
          for (const [dx, f, w] of p.legs) { const y = y0 + (f - 0.12) * H; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(p.x, y); ctx.bezierCurveTo(p.x + dx * 0.55, y + 12 * u, p.x + dx, y + (foot - y) * 0.3, p.x + dx * 1.05, foot + 8 * u); ctx.stroke(); }
        }
        ctx.beginPath(); ctx.moveTo(-5, H); for (let x = -5; x < W + 10; x += 10 * u) ctx.lineTo(x, foot - Math.sin(x / (90 * u) + d.o[i]) * 6 * u); ctx.lineTo(W + 5, H); ctx.fill();
      });
      // the shade of the leaves above
      ctx.fillStyle = "rgba(40,44,14,0.42)"; ctx.beginPath(); ctx.moveTo(-5, -5);
      for (let x = -5; x < W + 30 * u; x += 26 * u) { const h = (16 + 13 * Math.sin(x / (70 * u) + d.o[2]) + 8 * Math.sin(x / (23 * u) + d.o[3])) * u; ctx.quadraticCurveTo(x + 6 * u, 14 * u + Math.max(4 * u, h) * 1.5, x + 26 * u, 14 * u + Math.max(0, h) * 0.6); }
      ctx.lineTo(W + 30 * u, -5); ctx.fill();
    },
    back(d) {
      for (const b of d.mounds) drawBoulder(b, ["#8a7850", "#665636", "#463a24"], 0.02);
      for (const p of d.pegs) {
        const y = sandY(p.x) + 8 * u, top = y - p.h - 8 * u;
        ctx.fillStyle = sh(p.wet ? "#6a7a3a" : "#6a5230", 0.02); ctx.beginPath(); ctx.moveTo(p.x - p.w, y); ctx.quadraticCurveTo(p.x - p.w * 0.8, top + 6 * u, p.x + p.lean - p.w * 0.4, top); ctx.quadraticCurveTo(p.x + p.lean, top - 2.5 * u, p.x + p.lean + p.w * 0.4, top); ctx.quadraticCurveTo(p.x + p.w * 0.9, top + 6 * u, p.x + p.w, y); ctx.fill();
        ctx.fillStyle = sh("#b09a68", 0.05); ctx.beginPath(); ctx.ellipse(p.x + p.lean, top + 1 * u, p.w * 0.45, 2 * u, 0, 0, TAU); ctx.fill();
      }
    },
    front(d) {
      // leaves that fell from the trees: yellow, red-brown and green
      for (const f of d.front) { const s = 7 * u + f.size * 0.16, c = ["#d8b03a", "#a85a2c", "#8a8a3a", "#c88a34"][Math.floor(f.c * 4)]; ctx.fillStyle = "rgba(0,0,0,0.16)"; ctx.beginPath(); ctx.ellipse(f.x, f.y + 1.5 * u, s, s * 0.22, 0, 0, TAU); ctx.fill(); ctx.fillStyle = sh(c); ctx.beginPath(); leafTo(f.x - s, f.y, f.turn * 0.25, s * 2, s * 0.24, f.turn * 3 * u); ctx.fill(); ctx.strokeStyle = sh(c, 0.3); ctx.lineWidth = 0.8 * u; ctx.beginPath(); ctx.moveTo(f.x - s * 1.3, f.y); ctx.lineTo(f.x + s * 0.7, f.y + f.turn * s * 0.4); ctx.stroke(); }
    },
    live(d) { d.hangers.forEach(drawHanger); },
    thumb() {
      ctx.strokeStyle = "rgba(62,58,24,0.6)"; ctx.lineWidth = 1.6; ctx.beginPath(); for (const x of [16, 58, 100]) for (const q of [-14, -7, 7, 14]) { ctx.moveTo(x, 18); ctx.quadraticCurveTo(x + q, 22, x + q * 1.1, 76); } ctx.stroke();
      ctx.fillStyle = "#6a5230"; for (let i = 0; i < 17; i++) { const x = 4 + i * 7, h = 7 + (i * 5) % 11; ctx.beginPath(); ctx.moveTo(x - 1.3, 78); ctx.lineTo(x, 78 - h); ctx.lineTo(x + 1.3, 78); ctx.fill(); }
      ctx.strokeStyle = "#5a4428"; ctx.beginPath(); ctx.moveTo(58, 0); ctx.quadraticCurveTo(56, 20, 59, 36); ctx.stroke(); ctx.fillStyle = "#d8743a"; ctx.beginPath(); ctx.ellipse(56, 26, 3, 4, 0, 0, TAU); ctx.fill();
    },
  };

  // ---- the North Sea ---------------------------------------------------------------------------------
  // Grey-blue and rough: heaps of boulders with plumose anemones and dead man's fingers, strap weed in the gaps, ripples in
  // the sand, and the feet of a wind farm fading away behind.
  const OARWEED = { n: 8, spread: 24, w: 7.5, stalk: 0.3, fan: 1.5, colors: ["#8a6a2c", "#7a5a28", "#6f6a2e"] };
  FLORA.noordzee = {
    build(s) {
      const d = { rocks: [], tufts: [], grown: [], perches: [], also: {}, bubbles: [], o: rollO() };
      const lo = Math.max(0, s.floorL), hi = Math.min(W, s.floorR), wide = hi - lo;
      for (const m of spreadSpots(s, Math.round(wide / (135 * u)) + 1, 30 * u, 100 * u, lo, hi, 0.8)) {
        const big = rollBoulder(m.x, m.w, m.w * range(0.55, 0.9)), heap = [big];
        if (m.w > 48 * u) for (const sd of [-1, 1]) { const x = m.x + sd * m.w * range(0.62, 0.85), w = m.w * range(0.3, 0.5); if (x - w > s.floorL && x + w < s.floorR) heap.push(rollBoulder(x, w, w * range(0.6, 0.9))); }
        d.rocks.push(...heap);
        for (const b of heap) d.grown.push(...onBoulder(b, Math.max(2, Math.round(b.w / (17 * u))), (x, y, f) => rng() < 0.55 ? { k: "plume", x, y, h: range(24, 46) * u, lean: f * 0.5, color: pick(["#f4efe2", "#f0a050", "#f4efe2", "#e07a4a"]) } : { k: "soft", type: "hand", x, y, h: range(18, 32) * u, lean: f * 0.5, color: pick(["#f0e4c8", "#e8a860"]) }));
        const x = m.x + m.w * range(-0.5, 0.5), y = topOf(big.pts, x);
        if (y !== null) { const T = rollTuft(x, range(70, 116) * u, OARWEED); T.y = y + 8 * u; addTuft(d, T); }
      }
      for (const x of floorSpots(s, Math.max(3, Math.round(wide / (230 * u))), 60 * u)) addTuft(d, rollTuft(x, range(60, 104) * u, OARWEED));
      d.also.rocks = d.rocks.map(b => [b.x, b.by - b.h * 0.6]);
      d.bubbles = d.rocks.map(b => b.x);
      d.ripples = rollRipples(s, Math.round(wide / (34 * u)));
      d.front = frontSpots(s, Math.round(wide / (62 * u)));
      d.piles = Array.from({ length: Math.max(2, Math.round(W / (330 * u))) }, (_, i, a) => ({ x: (i + range(0.2, 0.8)) / Math.max(2, Math.round(W / (330 * u))) * W, w: range(9, 17) * u, near: rng() < 0.4 }));
      return d;
    },
    more(s, d, n) { addTuft(d, rollTuft(moreX(s), (90 + n * 6) * u, OARWEED)); return d.tufts; },
    far(d) {
      farHills(d, [[0.11, 0.03, 230, "rgba(72,112,122,0.45)"]]);
      const floor = H * (1 - scene.sand.frac);
      for (const p of d.piles) {
        const w = p.w * (p.near ? 1.6 : 1), g = ctx.createLinearGradient(0, 0, 0, floor);
        g.addColorStop(0, p.near ? "rgba(48,78,90,0.62)" : "rgba(78,112,122,0.45)"); g.addColorStop(1, p.near ? "rgba(26,50,60,0.6)" : "rgba(44,76,86,0.4)");
        ctx.fillStyle = g; ctx.fillRect(p.x - w, 0, w * 2, floor); ctx.fillRect(p.x - w * 1.3, floor * 0.3, w * 2.6, 7 * u);
        // the skirt of mussels and weed, and the stones around its foot
        ctx.beginPath(); for (const sd of [-1, 1]) { ctx.moveTo(p.x, 0); for (let i = 0; i <= 26; i++) ctx.lineTo(p.x + sd * w * (1.12 + (0.2 + 0.07 * Math.sin(i * 1.7 + p.x) + 0.05 * Math.sin(i * 3.1)) * Math.sin(Math.min(1, i / 20) * Math.PI * 0.75 + 0.6)), i * 7 * u); ctx.lineTo(p.x, 190 * u); } ctx.fill();
        ctx.beginPath(); for (let i = -4; i <= 4; i++) { const x = p.x + i * w * 0.75, r = w * (0.75 - Math.abs(i) * 0.08); ctx.moveTo(x + r, floor); ctx.ellipse(x, floor - H * 0.05 - (4 - Math.abs(i)) * w * 0.12, r, r * 0.75, 0, 0, TAU); } ctx.fill();
      }
      ctx.fillStyle = "rgba(38,70,80,0.6)"; ctx.beginPath(); ctx.moveTo(-5, H); for (let x = -5; x < W + 10; x += 8 * u) ctx.lineTo(x, floor - H * 0.045 - Math.sin(x / (110 * u) + d.o[1]) * 9 * u); ctx.lineTo(W + 5, H); ctx.fill();
    },
    back(d) {
      for (const b of d.rocks) drawBoulder(b, ["#8b9494", "#5d686a", "#3c474b"], 0.02);
      for (const a of [...d.grown].sort((p, q) => p.y - q.y)) a.k === "plume" ? drawPlumose(a) : drawSoftCoral(a);
    },
    front(d) {
      drawRipples(d.ripples);
      d.front.forEach((f, i) => i % 3 ? banded(ringPath(pebble(f)), ["#a0a49c", "#727a78", "#4e5a5c"].map(q => sh(q)), [f.size * 0.07, f.size * 0.26]) : drawShell(f, i % 2 ? "#d8cfc0" : "#c0a890"));
    },
    live(d) { drawTufts(d.tufts); },
    thumb() {
      ctx.fillStyle = "rgba(48,78,90,0.7)"; ctx.fillRect(24, 0, 8, 74); ctx.fillRect(86, 0, 5, 74);
      ctx.fillStyle = "#5d686a"; ctx.beginPath(); ctx.ellipse(56, 78, 24, 22, 0, Math.PI, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(86, 78, 13, 12, 0, Math.PI, TAU); ctx.fill();
      ctx.fillStyle = "#8b9494"; ctx.beginPath(); ctx.ellipse(54, 60, 14, 3, 0, 0, TAU); ctx.fill();
      for (const [x, y, c] of [[44, 58, "#f4efe2"], [60, 56, "#f0a050"], [70, 62, "#f4efe2"], [88, 66, "#e07a4a"]]) { ctx.fillStyle = c; ctx.fillRect(x - 1.5, y - 8, 3, 9); ctx.beginPath(); ctx.arc(x, y - 10, 4.6, 0, TAU); ctx.fill(); }
      ctx.fillStyle = "#8a6a2c"; ctx.beginPath(); for (const a of [-0.5, -0.15, 0.2, 0.55]) leafTo(14, 78, -Math.PI / 2 + a, 30, 2.2, a * 6); ctx.fill();
    },
  };

  // ---- the Wadden Sea --------------------------------------------------------------------------------
  // Hardly any water over a wide plain of silt: ripples, worm casts and shells, short eelgrass, clumps of mussels, and
  // old wooden posts of a dam of brushwood that goes on into the haze.
  const EELGRASS = { n: 11, spread: 46, w: 3, colors: ["#7a8a34", "#8a9a40", "#66782e"] };
  FLORA.wadden = {
    build(s) {
      const d = { tufts: [], posts: [], beds: [], perches: [], also: {}, bubbles: [], o: rollO() };
      const lo = Math.max(0, s.floorL), hi = Math.min(W, s.floorR), wide = hi - lo;
      const beds = Array.from({ length: Math.max(2, Math.round(wide / (420 * u))) }, () => [range(lo, hi), range(50, 110) * u]);
      for (const [bx, bw] of beds) for (let x = bx - bw; x < bx + bw; x += range(26, 44) * u) if (x > lo + 6 * u && x < hi - 6 * u && !d.tufts.some(T => Math.abs(T.x - x) < 22 * u) && clearOf(s, x, 0, true)) addTuft(d, rollTuft(x, range(30, 58) * u, EELGRASS));
      // two rows of posts with brushwood between them, standing in the back
      const px = range(lo + 0.1 * wide, hi - 0.4 * wide), len = Math.max(3, Math.round(range(0.24, 0.36) * wide / (30 * u)));
      for (let i = 0; i < len; i++) d.posts.push({ x: px + i * 30 * u + range(-3, 3) * u, h: range(48, 84) * u * (1 - 0.35 * i / len), lean: range(-0.07, 0.07), w: range(5, 7.5) * u, weed: range(0.3, 0.7), bits: Array.from({ length: 5 }, () => [range(-1, 1), range(0.3, 0.7)]) });
      for (const x of floorSpots(s, Math.round(wide / (240 * u)) + 1, 80 * u)) d.beds.push({ x, m: Array.from({ length: 16 }, () => [range(-1, 1), range(0, 1), range(-0.9, 0.9), rng() < 0.3]).sort((a, b) => b[1] - a[1]), w: range(34, 62) * u });
      d.also.seagrass = d.tufts.map(T => [T.x, T.y - T.h * 0.4]); d.also.mussels = d.beds.map(b => [b.x, sandY(b.x) - 4 * u]);
      d.bubbles = d.posts.map(p => p.x);
      d.ripples = rollRipples(s, Math.round(wide / (15 * u)));
      d.front = frontSpots(s, Math.round(wide / (46 * u)));
      d.sticks = Array.from({ length: Math.max(3, Math.round(W / (170 * u))) }, (_, i, a) => [i, range(-0.2, 0.2), range(0.8, 1.15), range(-0.05, 0.05)]);
      return d;
    },
    more(s, d, n) { addTuft(d, rollTuft(moreX(s), (60 + n * 6) * u, EELGRASS)); return d.tufts; },
    far(d) {
      farHills(d, [[0.2, 0.012, 330, "rgba(170,168,140,0.38)"], [0.12, 0.016, 260, "rgba(150,144,112,0.5)"], [0.05, 0.01, 190, "rgba(140,130,98,0.6)"]]);
      // a row of withies marks the channel, smaller and fainter the further away
      const floor = H * (1 - scene.sand.frac), n = d.sticks.length;
      for (const [i, dx, f, lean] of d.sticks) {
        const x = (i + 0.5 + dx) / n * W, z = 0.55 + 0.45 * i / n, y0 = floor - H * (0.17 - 0.1 * i / n), h = H * 0.42 * z * f;
        ctx.strokeStyle = `rgba(74,66,46,${0.2 + 0.28 * z})`; ctx.lineCap = "round"; ctx.lineWidth = 3 * u * z; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x + lean * h, y0 - h); ctx.stroke();
        ctx.lineWidth = 1.3 * u * z; ctx.beginPath(); for (let j = 0; j < 9; j++) { const q = 0.78 + j * 0.028, sd = j % 2 ? 1 : -1, bx = x + lean * h * q, by = y0 - h * q; ctx.moveTo(bx, by); ctx.lineTo(bx + sd * 12 * u * z, by - 15 * u * z); } ctx.stroke();
      }
    },
    back(d) {
      const P = d.posts;
      // the bundles of brushwood between the posts
      ctx.strokeStyle = sh("#5a4a32", 0.12); ctx.lineCap = "round"; ctx.lineWidth = 2.4 * u; ctx.beginPath();
      for (let i = 0; i < P.length - 1; i++) for (let j = 0; j < 7; j++) { const a = P[i], b = P[i + 1], q = 0.08 + j * 0.065; ctx.moveTo(a.x - 8 * u, sandY(a.x) - a.h * q + (j % 3) * u); ctx.quadraticCurveTo((a.x + b.x) / 2, sandY(a.x) - a.h * q - 5 * u + (j % 2) * 7 * u, b.x + 8 * u, sandY(b.x) - b.h * q); } ctx.stroke();
      for (const p of P) {
        const y = sandY(p.x) + 10 * u, x1 = p.x + p.lean * p.h, top = y - p.h - 10 * u;
        ctx.fillStyle = sh("#6e5c42", 0.04); ctx.beginPath(); ctx.moveTo(p.x - p.w, y); ctx.lineTo(x1 - p.w * 0.9, top + 3 * u); ctx.lineTo(x1 - p.w * 0.3, top); ctx.lineTo(x1 + p.w * 0.85, top + 2 * u); ctx.lineTo(p.x + p.w, y); ctx.fill();
        ctx.fillStyle = sh("#94825e", 0.02); ctx.beginPath(); ctx.moveTo(p.x - p.w, y); ctx.lineTo(x1 - p.w * 0.9, top + 3 * u); ctx.lineTo(x1 - p.w * 0.3, top); ctx.lineTo(p.x - p.w * 0.3, y); ctx.fill();
        // bladder wrack and barnacles
        ctx.fillStyle = sh("#5c6428", 0.05); ctx.beginPath(); for (const [q, f] of p.bits) leafTo(p.x + p.lean * p.h * f + q * p.w * 0.7, y - p.h * f, Math.PI / 2 - q * 0.7, 17 * u, 2.2 * u, q * 4 * u); ctx.fill();
        ctx.fillStyle = sh("#e4dfce", 0.1); ctx.beginPath(); for (const [q, f] of p.bits) { const bx = p.x + p.lean * p.h * f - q * p.w * 0.6, by = y - p.h * f * 0.6; ctx.moveTo(bx + 1.7 * u, by); ctx.arc(bx, by, 1.7 * u, 0, TAU); } ctx.fill();
      }
      for (const b of d.beds) for (const [fx, fy, a, pale] of b.m) {
        const x = b.x + fx * b.w, y = sandY(x) + 6 * u - fy * (1 - fx * fx) * 13 * u;
        ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = sh(pale ? "#5a6a86" : "#2e3850"); ctx.beginPath(); ctx.ellipse(0, 0, 8 * u, 4 * u, 0, 0, TAU); ctx.fill(); ctx.fillStyle = sh("#7f92b0", 0.05); ctx.beginPath(); ctx.ellipse(-1.5 * u, -1.5 * u, 4.6 * u, 1.1 * u, -0.1, 0, TAU); ctx.fill(); ctx.restore();
      }
    },
    front(d) {
      drawRipples(d.ripples);
      d.front.forEach((f, i) => {
        if (i % 2) return drawShell(f, ["#e8e0cc", "#d0c0a0", "#c8b8b0"][i % 3]);
        // the coiled heap a lugworm leaves behind, with the dimple of its burrow beside it
        const s = Math.min(15 * u, f.size * 0.3 + 5 * u); ctx.fillStyle = "rgba(0,0,0,0.2)"; ctx.beginPath(); ctx.ellipse(f.x + s * 2.4, f.y, s * 0.6, s * 0.18, 0, 0, TAU); ctx.fill();
        ctx.strokeStyle = sh("#6a6046", 0.05); ctx.lineCap = "round"; ctx.lineWidth = s * 0.3; ctx.beginPath(); for (const [q, w] of [[0, 1], [0.28, 0.75], [0.54, 0.45]]) { ctx.moveTo(f.x - w * s, f.y - q * s); ctx.quadraticCurveTo(f.x, f.y - q * s + s * 0.26, f.x + w * s, f.y - q * s - s * 0.05); } ctx.stroke();
      });
    },
    live(d) { drawTufts(d.tufts); },
    thumb() {
      ctx.strokeStyle = "rgba(74,66,46,0.6)"; ctx.lineWidth = 1.4; ctx.beginPath(); for (const x of [18, 34]) { ctx.moveTo(x, 66); ctx.lineTo(x + 1, 34); for (let i = 0; i < 4; i++) { ctx.moveTo(x + 1, 42 - i * 2); ctx.lineTo(x + (i % 2 ? 6 : -4), 36 - i * 2); } } ctx.stroke();
      ctx.fillStyle = "#6e5c42"; for (const [x, h] of [[66, 28], [77, 24], [88, 25], [99, 20]]) ctx.fillRect(x, 76 - h, 4, h + 2);
      ctx.strokeStyle = "#5a4a32"; ctx.lineWidth = 1.2; ctx.beginPath(); for (let i = 0; i < 5; i++) { ctx.moveTo(63, 74 - i * 3); ctx.lineTo(105, 75 - i * 3); } ctx.stroke();
      ctx.fillStyle = "#7a8a34"; ctx.beginPath(); for (let i = 0; i < 9; i++) leafTo(42 + i * 2, 78, -Math.PI / 2 + Math.sin(i * 2) * 0.25, 12 + (i * 5) % 7, 0.8, 2); ctx.fill();
    },
  };

  // ---- the polar sea -----------------------------------------------------------------------------------
  // Under the ice: the blue keels of icebergs hang down in the distance. On the floor stones that melted out of the ice,
  // with cauliflower corals and feather stars on them, and short frilly sugar kelp.
  const SUGARKELP = { n: 6, spread: 34, w: 9, stalk: 0.14, fan: 1.6, colors: ["#8a7a3e", "#7a7a48", "#9a8444"] };
  function drawFeatherStar(a) {
    ctx.save(); ctx.translate(a.x, a.y); ctx.rotate(a.lean); ctx.lineCap = "round";
    for (let i = 0; i < 9; i++) {
      const q = (i / 8 - 0.5) * 2.7, x1 = Math.sin(q) * a.h, y1 = -Math.cos(q) * a.h * 0.9 - a.h * 0.12, cx = Math.sin(q) * a.h * 0.75, cy = -a.h * 0.16;
      ctx.strokeStyle = sh(a.color, i % 2 ? 0.02 : 0.2); ctx.lineWidth = a.h * 0.05; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(cx, cy, x1, y1); ctx.stroke();
      ctx.lineWidth = Math.max(0.7, a.h * 0.02); ctx.beginPath();
      for (let j = 2; j <= 9; j++) { const f = j / 9, g = 1 - f, x = 2 * g * f * cx + f * f * x1, y = 2 * g * f * cy + f * f * y1, l = a.h * 0.15 * (1.15 - f * 0.6), dx = g * cx + f * (x1 - cx), dy = g * cy + f * (y1 - cy), m = Math.hypot(dx, dy) || 1; ctx.moveTo(x - dy / m * l, y + dx / m * l); ctx.lineTo(x + dx / m * l * 0.4, y + dy / m * l * 0.4); ctx.lineTo(x + dy / m * l, y - dx / m * l); }
      ctx.stroke();
    }
    ctx.restore();
  }
  FLORA.ijszee = {
    build(s) {
      const d = { rocks: [], tufts: [], grown: [], perches: [], also: {}, bubbles: [], o: rollO() };
      const lo = Math.max(0, s.floorL), hi = Math.min(W, s.floorR), wide = hi - lo;
      const PALE = ["#f0b8c0", "#f4e0c8", "#e8906a", "#d8a0c8"];
      for (const m of spreadSpots(s, Math.round(wide / (150 * u)) + 1, 28 * u, 92 * u, lo, hi, 0.9)) {
        const b = rollBoulder(m.x, m.w, m.w * range(0.45, 0.75)); d.rocks.push(b);
        d.grown.push(...onBoulder(b, Math.max(2, Math.round(b.w / (19 * u))), (x, y, f) => rng() < 0.66 ? { k: "soft", type: "tree", x, y, h: range(26, 50) * u, lean: f * 0.45, color: pick(PALE) } : { k: "star", x, y, h: range(20, 32) * u, lean: f * 0.4, color: pick(["#e0a838", "#c84a4a"]) }));
      }
      for (const x of floorSpots(s, Math.round(wide / (150 * u)), 40 * u)) d.grown.push({ k: "soft", type: "tree", x, y: sandY(x) + 8 * u, h: range(20, 38) * u, lean: range(-0.1, 0.1), color: pick(PALE) });
      for (const x of floorSpots(s, Math.max(4, Math.round(wide / (170 * u))), 56 * u)) addTuft(d, rollTuft(x, range(46, 84) * u, SUGARKELP));
      d.also.rocks = d.rocks.map(b => [b.x, b.by - b.h * 0.6]);
      d.bubbles = d.rocks.map(b => b.x);
      d.front = frontSpots(s, Math.round(wide / (46 * u)));
      // the keels: each a slab with flat facets
      d.keels = [0, 1].flatMap(i => Array.from({ length: Math.max(2, Math.round(W / ((i ? 470 : 320) * u))) }, () => ({ x: rng() * W, w: range(110, 230) * u * (1 + i * 0.4), h: H * range(0.2, 0.42) * (i ? 1.05 : 0.85), i, pts: Array.from({ length: 7 }, (_, j) => [(j / 6 - 0.5) * 2 + (j % 6 ? range(-0.08, 0.08) : 0), j % 6 ? range(0.45, 1) * (1 - Math.abs(j - 3) * 0.13) : range(0.05, 0.16)]) })));
      return d;
    },
    more(s, d, n) { addTuft(d, rollTuft(moreX(s), (80 + n * 6) * u, SUGARKELP)); return d.tufts; },
    far(d) {
      farHills(d, [[0.12, 0.035, 170, "rgba(66,116,148,0.4)"]]);
      const g = ctx.createLinearGradient(0, 0, 0, H * 0.55); g.addColorStop(0, "rgba(210,240,250,0.42)"); g.addColorStop(1, "rgba(180,226,244,0)"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H * 0.55);
      for (const q of d.keels) {
        const at = ([fx, fy]) => [q.x + fx * q.w, q.h * fy], P = q.pts.map(at), g2 = ctx.createLinearGradient(0, 0, 0, q.h);
        g2.addColorStop(0, q.i ? "rgba(206,238,248,0.72)" : "rgba(176,220,238,0.42)"); g2.addColorStop(1, q.i ? "rgba(84,152,190,0.5)" : "rgba(96,158,192,0.22)");
        ctx.fillStyle = g2; ctx.beginPath(); ctx.moveTo(P[0][0], -5); for (const p of P) ctx.lineTo(...p); ctx.lineTo(P[6][0], -5); ctx.fill();
        // facets: tall planes that lean, some catch the light and some lie in the shade
        for (let j = 0; j < 6; j++) {
          const [ax, ay] = P[j], [bx, by] = P[j + 1], sx = q.w * 0.18 * Math.sin(j * 2.1 + q.w);
          ctx.fillStyle = ["rgba(255,255,255,0.2)", "rgba(24,84,128,0.16)", "rgba(255,255,255,0.06)"][(j + q.pts.length) % 3]; ctx.beginPath(); ctx.moveTo(ax * 0.8 + q.x * 0.2 + sx, -5); ctx.lineTo(bx * 0.8 + q.x * 0.2 + sx, -5); ctx.lineTo(bx, by); ctx.lineTo(ax, ay); ctx.fill();
          ctx.fillStyle = "rgba(24,84,128,0.12)"; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.lineTo((ax + bx) / 2 + sx, Math.min(ay, by) * 0.55); ctx.fill();
        }
      }
    },
    back(d) {
      for (const b of d.rocks) drawBoulder(b, ["#a8b4ba", "#6a7880", "#46545e"], 0.02);
      for (const a of [...d.grown].sort((p, q) => p.y - q.y)) a.k === "star" ? drawFeatherStar(a) : drawSoftCoral(a);
    },
    front(d) { for (const f of d.front) { ctx.fillStyle = "rgba(0,10,20,0.18)"; ctx.beginPath(); ctx.ellipse(f.x, f.y + 1 * u, f.size * 0.66, f.size * 0.13, 0, 0, TAU); ctx.fill(); banded(ringPath(pebble(f)), (f.c < 0.3 ? ["#c0b0a4", "#8c7c74", "#625854"] : ["#b4c0c6", "#7e8c94", "#56646e"]).map(q => sh(q)), [f.size * 0.07, f.size * 0.26]); } },
    live(d) { drawTufts(d.tufts); },
    thumb() {
      ctx.fillStyle = "rgba(206,238,248,0.75)"; ctx.beginPath(); ctx.moveTo(6, 0); ctx.lineTo(12, 22); ctx.lineTo(28, 40); ctx.lineTo(42, 26); ctx.lineTo(56, 0); ctx.fill(); ctx.fillStyle = "rgba(84,152,190,0.45)"; ctx.beginPath(); ctx.moveTo(30, 6); ctx.lineTo(28, 40); ctx.lineTo(42, 26); ctx.lineTo(56, 0); ctx.fill();
      ctx.fillStyle = "rgba(176,220,238,0.5)"; ctx.beginPath(); ctx.moveTo(76, 0); ctx.lineTo(84, 24); ctx.lineTo(96, 30); ctx.lineTo(112, 0); ctx.fill();
      ctx.fillStyle = "#6a7880"; ctx.beginPath(); ctx.ellipse(84, 78, 20, 13, 0, Math.PI, TAU); ctx.fill();
      for (const [x, y, c] of [[74, 66, "#f0b8c0"], [88, 64, "#e8906a"], [99, 70, "#f4e0c8"], [22, 74, "#d8a0c8"]]) { ctx.fillStyle = c; ctx.fillRect(x - 1, y - 6, 2, 8); for (const [a, b] of [[-3, -7], [3, -7], [0, -11]]) { ctx.beginPath(); ctx.arc(x + a, y + b, 3.2, 0, TAU); ctx.fill(); } }
      ctx.fillStyle = "#8a7a3e"; ctx.beginPath(); for (const a of [-0.5, 0, 0.45]) leafTo(46, 78, -Math.PI / 2 + a, 20, 2.2, a * 5); ctx.fill();
    },
  };

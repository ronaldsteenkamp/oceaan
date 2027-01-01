  // ---- newest landmarks --------------------------------------------------
  function drawVolcano(g, k) {
    const s = g.s, x = g.x, y = sandY(x) + 8 * u, top = y - s * 1.1, dt = k / 60;
    g.timer -= dt;
    if (g.timer <= 0 && !claim(12)) g.timer = 6 + Math.random() * 8;
    if (g.timer <= 0) {
      g.timer = 15 + Math.random() * 20;
      g.blow = 0; g.erupt = 0.06;
      watch("eruption", () => g.erupt > 0.05 ? [g.x, sandY(g.x) - g.s] : null, g.s);
      sfxRumble(0.6);
    }
    // An eruption: 2.5 seconds in which it starts to glow and bubble, a burst that keeps throwing lava for 4 seconds, and then
    // it calms down.
    if (g.blow !== undefined) {
      const was = g.blow, b = g.blow += dt;
      const lob = n => { for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (Math.random() - 0.5) * 0.9, v = (2 + Math.random() * 3) * u; g.lava.push({ x: x + (Math.random() - 0.5) * s * 0.3, y: top, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: (2 + Math.random() * 3) * u, life: 1 }); } };
      if (b < 2.5) g.erupt = 0.06 + 0.44 * smooth(b / 2.5) + 0.05 * Math.sin(b * 9);
      else if (b < 6.5) g.erupt = Math.min(1, 0.5 + (b - 2.5) * 2) - 0.12 * Math.max(0, Math.sin(b * 3.1));
      else g.erupt = Math.max(0, smooth(Math.max(0, 1 - (b - 6.5) / 5)));
      if (was < 2.5 && b >= 2.5) { lob(18); sfxRumble(0.6); }
      if (b > 2.7 && b < 6.5 && Math.random() < 0.13 * k) lob(2);
      if (b < 8 && Math.random() < 0.35 * k) bubbles.push({ x: x + (Math.random() - 0.5) * s * 0.5, y: top, r: (1 + Math.random() * 2) * u, ph: Math.random() * TAU });
      if (b > 11.5) { g.blow = undefined; g.erupt = 0; }
    } else g.erupt = Math.max(0, g.erupt - 0.005 * k);
    if (Math.random() < (0.2 + g.erupt) * k) g.steam.push({ x: x + (Math.random() - 0.5) * s * 0.2, y: top, r: s * 0.06, a: 0.3 + g.erupt * 0.3, vx: (Math.random() - 0.5) * 0.4 });
    g.steam = g.steam.filter(p => {
      p.y -= 0.7 * u * k; p.x += (p.vx + Math.sin(t + p.y * 0.02) * 0.2 + current * 0.5) * k; p.r += 0.12 * u * k; p.a -= 0.0035 * k;
      ctx.fillStyle = `rgba(80,76,84,${Math.max(0, p.a)})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, TAU); ctx.fill();
      return p.a > 0;
    });
    ctx.fillStyle = sh("#2a2422");
    ctx.beginPath(); ctx.moveTo(x - s * 1.3, y); ctx.lineTo(x - s * 0.3, top); ctx.lineTo(x + s * 0.3, top - s * 0.02); ctx.lineTo(x + s * 1.35, y); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.05)";
    ctx.beginPath(); ctx.moveTo(x - s * 1.0, y); ctx.lineTo(x - s * 0.3, top); ctx.lineTo(x - s * 0.1, top); ctx.lineTo(x - s * 0.5, y); ctx.fill();
    ctx.strokeStyle = `rgba(255,120,40,${0.45 + 0.45 * g.erupt})`; ctx.lineWidth = Math.max(1.5, s * 0.04); ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x - s * 0.1, top); ctx.quadraticCurveTo(x - s * 0.35, y - s * 0.6, x - s * 0.55, y - s * 0.25);
    ctx.moveTo(x + s * 0.12, top); ctx.quadraticCurveTo(x + s * 0.3, y - s * 0.7, x + s * 0.45, y - s * 0.45);
    ctx.stroke();
    ctx.fillStyle = `rgb(255,${140 + 60 * g.erupt},60)`;
    ctx.beginPath(); ctx.ellipse(x, top, s * 0.28, s * 0.06, 0, 0, TAU); ctx.fill();
    g.lava = g.lava.filter(p => {
      if (p.rest) p.life -= 0.0035 * k;
      else {
        p.vy += 0.06 * u * k; p.x += p.vx * k; p.y += p.vy * k; p.life -= 0.003 * k;
        // it lands on the slope or on the floor, and stays there as a lump that cools down
        const d = Math.abs(p.x - x), floor = Math.max(top, d < s * 1.3 ? top + Math.max(0, d / s - 0.3) * s * 1.1 : sandY(p.x) + 6 * u);
        if (p.vy > 0 && p.y >= floor && d > s * 0.25) { p.rest = true; p.y = floor; p.life = 1; }
      }
      const h = Math.max(0, p.life);
      ctx.fillStyle = p.rest ? `rgba(${Math.round(60 + 195 * h * h)},${Math.round(44 + 100 * h * h)},${Math.round(40 + 6 * h)},${Math.min(1, h * 5)})` : `rgba(255,${120 + 100 * h},50,${Math.min(1, h * 3)})`;
      ctx.beginPath(); if (p.rest) ctx.ellipse(p.x, p.y, p.r * 1.35, p.r * 0.85, 0, 0, TAU); else ctx.arc(p.x, p.y, p.r, 0, TAU); ctx.fill();
      return p.life > 0 && (p.rest || p.y < H + 20 * u);
    });
  }

  function drawBrine(g) {
    const s = g.s, x = g.x, y = sandY(x) + 9 * u;
    ctx.fillStyle = sh("#3b3a33", 0.1);
    ctx.beginPath(); ctx.ellipse(x, y, s * 1.3, s * 0.3, 0, 0, TAU); ctx.fill();
    const grd = ctx.createLinearGradient(0, y - s * 0.22, 0, y + s * 0.2);
    grd.addColorStop(0, sh("#4a7f9f", -0.1));
    grd.addColorStop(1, sh("#0e2233"));
    ctx.fillStyle = grd;
    ctx.beginPath(); ctx.ellipse(x, y, s * 1.15, s * 0.22, 0, 0, TAU); ctx.fill();
    // the brine is heavier than seawater, so it has its own shimmering surface
    ctx.strokeStyle = "rgba(200,235,255,0.5)"; ctx.lineWidth = Math.max(1, 1.2 * u);
    ctx.beginPath();
    for (let i = 0; i <= 30; i++) {
      const f = i / 30, px = x - s * 1.1 + f * s * 2.2;
      const py = y - s * 0.2 * Math.sqrt(Math.max(0, 1 - (2 * f - 1) ** 2)) + Math.sin(t * 2 + f * 12) * u;
      i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
    }
    ctx.stroke();
    ctx.fillStyle = sh("#1d1a24");
    for (let i = 0; i < 28; i++) { const a = (i / 28) * TAU; ctx.beginPath(); ctx.ellipse(x + Math.cos(a) * s * 1.2, y + Math.sin(a) * s * 0.26, s * 0.06, s * 0.035, a, 0, TAU); ctx.fill(); }
    ctx.fillStyle = "rgba(220,245,255,0.5)";
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.ellipse(x + Math.sin(t * 0.3 + i * 2) * s * 0.8, y + Math.cos(t * 0.4 + i) * s * 0.08, s * 0.08, s * 0.015, 0, 0, TAU); ctx.fill(); }
  }

  function drawCity(g) {
    const s = g.s, x0 = g.x - g.w / 2;
    const wall = sh("#8f8778"), wall2 = sh("#a39a86"), roof = sh("#6a3d30"), dark = sh("#12161a"), moss = sh("#4f7a45", 0.1);
    // a no-entry sign, crusted with barnacles
    const px = x0 + s * 0.5, py = sandY(px) + 8 * u;
    ctx.save(); ctx.translate(px, py); ctx.rotate(-0.18);
    ctx.fillStyle = sh("#6a6a6a"); ctx.fillRect(-s * 0.04, -s * 2.0, s * 0.08, s * 2.0);
    ctx.fillStyle = sh("#c43a2e"); ctx.beginPath(); ctx.arc(0, -s * 2.1, s * 0.36, 0, TAU); ctx.fill();
    ctx.fillStyle = sh("#ece6d6"); ctx.fillRect(-s * 0.24, -s * 2.16, s * 0.48, s * 0.12);
    ctx.fillStyle = sh("#cfc8b5", 0.1);
    for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(Math.cos(i * 1.9) * s * 0.28, -s * 2.1 + Math.sin(i * 1.9) * s * 0.28, s * 0.04, 0, TAU); ctx.fill(); }
    ctx.restore();
    g.houses.forEach((hs, i) => {
      const hx = x0 + hs.dx + hs.w / 2, hy = sandY(hx) + 8 * u;
      ctx.save(); ctx.translate(hx, hy); ctx.rotate(hs.tilt);
      ctx.fillStyle = i % 2 ? wall : wall2; ctx.fillRect(-hs.w / 2, -hs.h, hs.w, hs.h);
      ctx.fillStyle = roof;
      ctx.beginPath(); ctx.moveTo(-hs.w / 2 - 3 * u, -hs.h); ctx.lineTo(0, -hs.h - hs.w * 0.5); ctx.lineTo(hs.w / 2 + 3 * u, -hs.h); ctx.fill();
      ctx.fillStyle = dark;
      for (let r = 0; r * s * 0.85 < hs.h - s * 0.8; r++) for (const c of [-0.25, 0.25]) ctx.fillRect(c * hs.w - s * 0.12, -hs.h + s * 0.35 + r * s * 0.85, s * 0.24, s * 0.32);
      ctx.fillStyle = moss;
      for (let m = 0; m < 5; m++) { ctx.beginPath(); ctx.arc((m / 4 - 0.5) * hs.w * 0.8, -hs.h - (1 - Math.abs(m / 4 - 0.5) * 2) * hs.w * 0.4, s * 0.07, 0, TAU); ctx.fill(); }
      ctx.restore();
    });
    // the church tower, its bell still swinging in the current
    const tx = x0 + g.w - s * 0.8, ty = sandY(tx) + 8 * u;
    ctx.fillStyle = wall2; ctx.fillRect(tx - s * 0.45, ty - s * 3.4, s * 0.9, s * 3.4);
    ctx.fillStyle = roof; ctx.beginPath(); ctx.moveTo(tx - s * 0.55, ty - s * 3.4); ctx.lineTo(tx, ty - s * 5.0); ctx.lineTo(tx + s * 0.55, ty - s * 3.4); ctx.fill();
    ctx.fillStyle = dark;
    ctx.beginPath(); ctx.moveTo(tx - s * 0.25, ty - s * 2.5); ctx.lineTo(tx - s * 0.25, ty - s * 2.95); ctx.arc(tx, ty - s * 2.95, s * 0.25, Math.PI, 0); ctx.lineTo(tx + s * 0.25, ty - s * 2.5); ctx.fill();
    ctx.save(); ctx.translate(tx, ty - s * 3.1); ctx.rotate(Math.sin(t * 1.1) * 0.35 + current * 0.2);
    ctx.fillStyle = sh("#c9a24a");
    ctx.beginPath(); ctx.moveTo(-s * 0.08, 0); ctx.quadraticCurveTo(-s * 0.1, s * 0.3, -s * 0.18, s * 0.38); ctx.lineTo(s * 0.18, s * 0.38); ctx.quadraticCurveTo(s * 0.1, s * 0.3, s * 0.08, 0); ctx.fill();
    ctx.restore();
    ctx.fillStyle = sh("#ece6d6", 0.1); ctx.beginPath(); ctx.arc(tx, ty - s * 1.9, s * 0.22, 0, TAU); ctx.fill();
    ctx.strokeStyle = dark; ctx.lineWidth = Math.max(1, s * 0.04);
    ctx.beginPath(); ctx.moveTo(tx, ty - s * 1.9); ctx.lineTo(tx, ty - s * 2.05); ctx.moveTo(tx, ty - s * 1.9); ctx.lineTo(tx + s * 0.1, ty - s * 1.88); ctx.stroke();
    // a street lamp that still glows at night
    const lx = x0 + g.w * 0.5, ly = sandY(lx) + 8 * u;
    ctx.strokeStyle = sh("#3a3a3a"); ctx.lineWidth = Math.max(1.5, s * 0.07);
    ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(lx, ly - s * 2.2); ctx.quadraticCurveTo(lx, ly - s * 2.5, lx + s * 0.3, ly - s * 2.45); ctx.stroke();
    ctx.fillStyle = sh("#e8d08a"); ctx.beginPath(); ctx.arc(lx + s * 0.32, ly - s * 2.35, s * 0.1, 0, TAU); ctx.fill();
    g.lampX = lx + s * 0.32; g.lampY = ly - s * 2.35;
  }

  function drawWhalefall(g) {
    const L = g.w, x = g.x, y = sandY(x) + 4 * u;
    const bone = sh("#ddd6c2", 0.1);
    // a pale mat of bacteria follows the floor and stops where the floor does
    const mat0 = Math.max(x - L * 0.55, scene.floorL), mat1 = Math.min(x + L * 0.55, scene.floorR), mat = [];
    for (let i = 0; i <= 24; i++) { const f = i / 24, mx = mat0 + (mat1 - mat0) * f; mat.push([mx, sandY(mx) + 6 * u, L * 0.045 * Math.sqrt(Math.max(0, 1 - (2 * f - 1) ** 2))]); }
    ctx.fillStyle = "rgba(240,240,230,0.3)"; ctx.beginPath();
    mat.forEach(([mx, my, h], i) => i ? ctx.lineTo(mx, my - h * 0.5) : ctx.moveTo(mx, my));
    for (let i = 24; i >= 0; i--) ctx.lineTo(mat[i][0], mat[i][1] + mat[i][2]);
    ctx.closePath(); ctx.fill();
    ctx.save(); ctx.translate(x, y); ctx.scale(faceOf(g), 1);
    // ribs arch over the spine like a cage; the far row is dimmer
    const far = sh("#ddd6c2", 0.4), back = f => -L * 0.034 - Math.sin(f * Math.PI) * L * 0.03;
    ctx.lineCap = "round";
    for (const [c, dx, w] of [[far, 0.016, 0.007], [bone, 0, 0.0115]]) {
      ctx.strokeStyle = c; ctx.lineWidth = Math.max(1.5, L * w); ctx.beginPath();
      for (let i = 0; i < 9; i++) { const rx = (-0.1 + i * 0.04 + dx) * L, ry = -L * 0.055; ctx.moveTo(rx, ry); ctx.quadraticCurveTo(rx + L * 0.035, ry - L * (0.12 + Math.sin(i / 8 * Math.PI) * 0.06), rx + L * 0.062, 0); }
      ctx.stroke();
    }
    // the spine: vertebrae that get smaller towards the tail, each with a spur on top
    ctx.fillStyle = bone; ctx.beginPath();
    for (let i = 0; i < 22; i++) {
      const f = i / 21, vx = (-0.45 + f * 0.74) * L, vy = back(f), a = L * 0.0155 * (0.6 + f * 0.4), b = L * 0.019 * (0.65 + f * 0.35);
      ctx.moveTo(vx + a, vy); ctx.ellipse(vx, vy, a, b, 0, 0, TAU);
      ctx.moveTo(vx - a * 0.5, vy - b * 0.7); ctx.lineTo(vx - a * 0.75, vy - b * 2.1); ctx.lineTo(vx + a * 0.35, vy - b * 0.8);
    }
    ctx.fill();
    // the skull: a high brow, the empty eye socket, a long tapering snout, and the bowed jaws below it
    ctx.save(); ctx.scale(L, L);
    ctx.lineCap = "round"; ctx.strokeStyle = far; ctx.lineWidth = 0.011; ctx.beginPath(); ctx.moveTo(0.335, -0.02); ctx.quadraticCurveTo(0.46, 0.004, 0.57, -0.022); ctx.stroke();
    ctx.fillStyle = bone; ctx.beginPath(); ctx.moveTo(0.283, -0.045); ctx.bezierCurveTo(0.28, -0.1, 0.315, -0.128, 0.35, -0.122); ctx.bezierCurveTo(0.378, -0.118, 0.385, -0.1, 0.415, -0.094); ctx.bezierCurveTo(0.49, -0.082, 0.55, -0.058, 0.588, -0.03);
    ctx.bezierCurveTo(0.53, -0.048, 0.46, -0.058, 0.415, -0.054); ctx.bezierCurveTo(0.385, -0.05, 0.378, -0.018, 0.345, -0.012); ctx.bezierCurveTo(0.31, -0.008, 0.288, -0.015, 0.283, -0.045); ctx.fill();
    ctx.strokeStyle = bone; ctx.lineWidth = 0.016; ctx.beginPath(); ctx.moveTo(0.325, -0.012); ctx.quadraticCurveTo(0.45, 0.028, 0.582, -0.004); ctx.stroke();
    ctx.fillStyle = sh("#1c1a20", 0.1); ctx.beginPath(); ctx.ellipse(0.357, -0.066, 0.019, 0.014, 0.25, 0, TAU); ctx.fill();
    ctx.strokeStyle = far; ctx.lineWidth = 0.004; ctx.beginPath(); ctx.moveTo(0.4, -0.078); ctx.quadraticCurveTo(0.49, -0.07, 0.55, -0.046); ctx.stroke();
    ctx.restore();
    // bone-eating worms: little red plumes that sway
    ctx.strokeStyle = "rgba(224,66,74,0.9)"; ctx.lineWidth = Math.max(0.8, L * 0.0035); ctx.beginPath();
    for (let i = 0; i < 22; i += L < 160 ? 3 : 1) {
      const f = (i + 0.5) / 22, wx = (-0.45 + f * 0.74) * L, wy = back(f) - L * 0.02, h = L * (0.017 + (i * 7 % 5) * 0.003), sw = Math.sin(t * 1.3 + i * 0.9) * h * 0.35;
      ctx.moveTo(wx, wy); ctx.lineTo(wx + sw * 0.5, wy - h * 0.5);
      for (const d of [-0.45, 0, 0.45]) { ctx.moveTo(wx + sw * 0.5, wy - h * 0.5); ctx.lineTo(wx + sw + d * h, wy - h * (1.15 - Math.abs(d) * 0.5)); }
    }
    ctx.stroke();
    // brittle stars on the pale mat, waving their thin arms
    ctx.strokeStyle = sh("#d88a5a"); ctx.lineWidth = Math.max(1, L * 0.005); ctx.beginPath();
    for (const [f, q] of [[-0.33, 0], [0.02, 2], [0.22, 4]]) {
      const bx = f * L, wx = x + faceOf(g) * bx;
      if (wx < mat0 + L * 0.03 || wx > mat1 - L * 0.03) continue;
      const by = sandY(wx) + 7 * u - y;
      for (let i = 0; i < 5; i++) { const a = i * TAU / 5 + q, n = Math.sin(t * 0.8 + i * 2 + q) * 0.5, r = L * 0.024; ctx.moveTo(bx, by); ctx.quadraticCurveTo(bx + Math.cos(a + n) * r * 0.6, by + Math.sin(a + n) * r * 0.25, bx + Math.cos(a) * r, by + Math.sin(a) * r * 0.45); }
    }
    ctx.stroke();
    // rattails: pale fish with a long thin tail, that nose along the bones
    for (let i = 0; i < 3; i++) {
      const go = Math.sin(t * 0.06 + i * 2.1), d = Math.cos(t * 0.06 + i * 2.1) < 0 ? -1 : 1, turn = d * Math.min(1, 0.25 + Math.abs(Math.cos(t * 0.06 + i * 2.1)) * 5), l = L * (0.075 + i * 0.008);
      ctx.save(); ctx.translate((go * 0.3 + 0.03) * L, (-0.15 - i * 0.045) * L + Math.sin(t * 0.5 + i * 2) * L * 0.012); ctx.scale(turn * l, l); ctx.rotate(0.16);
      const w = j => Math.sin(t * 2.6 + i - j * 3) * 0.06 * j;
      ctx.fillStyle = sh("#a9b0ba", 0.1); ctx.beginPath(); ctx.moveTo(0.5, 0.02); ctx.bezierCurveTo(0.4, -0.16, 0.12, -0.17, -0.1, -0.09); ctx.quadraticCurveTo(-0.6, -0.04 + w(0.6), -1, w(1)); ctx.quadraticCurveTo(-0.55, 0.05 + w(0.6), -0.1, 0.1); ctx.bezierCurveTo(0.15, 0.16, 0.4, 0.13, 0.5, 0.02); ctx.fill();
      ctx.beginPath(); ctx.moveTo(0.16, -0.13); ctx.lineTo(0.02, -0.29); ctx.lineTo(-0.02, -0.1); ctx.fill();
      ctx.fillStyle = "#0e1014"; ctx.beginPath(); ctx.arc(0.33, -0.03, 0.045, 0, TAU); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,0.8)"; ctx.beginPath(); ctx.arc(0.345, -0.045, 0.014, 0, TAU); ctx.fill();
      ctx.restore();
    }
    // hagfish weaving through the bones
    ctx.strokeStyle = sh("#c98a8a"); ctx.lineWidth = Math.max(2, L * 0.012);
    for (let i = 0; i < 3; i++) {
      const p = (t * 0.03 + i * 0.33) % 1, hx = -L * 0.45 + p * L * 0.9, hy = -L * 0.04 + Math.sin(t * 1.5 + i * 2) * L * 0.03;
      ctx.beginPath();
      for (let j = 0; j <= 8; j++) { const px = hx - j * L * 0.012, py = hy + Math.sin(t * 6 + j * 0.8 + i) * L * 0.008; j ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
      ctx.stroke();
    }
    ctx.restore();
  }

  // The light that finds on the floor give. It is drawn after the night has darkened the water, with the other lights.
  function wonderLight(g, k) {
    if (g.kind === "chest" && g.party > 0) {
      // a dug-up treasure: golden rays out of the chest, and glitter that whirls up
      const s = g.s, y = sandY(g.x) - s * 0.45, q = g.party, a = Math.min(1, (1 - q) * 10) * Math.min(1, q * 1.8), R = s * 3.8;
      glow(g.x, y, s * 2.8, "255,206,100", 0.4 * a);
      const G = ctx.createRadialGradient(g.x, y, s * 0.2, g.x, y, R);
      G.addColorStop(0, `rgba(255,222,130,${(0.24 * a).toFixed(3)})`); G.addColorStop(0.45, `rgba(255,212,110,${(0.09 * a).toFixed(3)})`); G.addColorStop(1, "rgba(255,200,90,0)");
      ctx.fillStyle = G; ctx.beginPath();
      for (let i = 0; i < 7; i++) { const b = -Math.PI / 2 + (i - 3) * 0.4 + Math.sin(t * 0.5 + i) * 0.07, w = 0.05 + (i % 3) * 0.025; ctx.moveTo(g.x, y); ctx.lineTo(g.x + Math.cos(b - w) * R, y + Math.sin(b - w) * R); ctx.lineTo(g.x + Math.cos(b + w) * R, y + Math.sin(b + w) * R); }
      ctx.fill();
      for (let i = 0; i < 16; i++) { const p = (1 - q) * 1.5 - i * 0.035; if (p <= 0 || p >= 1) continue; const b = i * 2.4 + p * 5; star(g.x + Math.cos(b) * s * (0.25 + p * 0.9), y - p * s * 3.2 + Math.sin(b) * s * 0.15, s * (0.06 + (i % 3) * 0.035) * Math.sin(p * Math.PI) * (0.7 + 0.3 * Math.sin(t * 9 + i)), "rgba(255,240,180,0.95)"); }
    }
    if (g.kind === "clam" && (g.pearl === "gold" || g.beam > 0)) {
      const s = g.s, y = sandY(g.x) + 5 * u - s * 0.38, rgb = g.beam > 0 ? g.beamCol : pearlRgb(g), open = g.pearl ? smooth(Math.max(0, Math.min(1, (g.open - 0.45) / 0.25))) : 0;
      if (open > 0) {
        glow(g.x, y, s * 1.7, rgb, (0.2 + 0.05 * Math.sin(t * 1.8) + 0.3 * night) * open);
        // it glitters most while the shell is opening
        for (const [dx, dy, ph] of [[-0.3, -0.24, 0], [0.34, -0.16, 2.2], [0.06, -0.46, 4.1]]) { const a = Math.max(0, Math.sin(t * 2.1 + ph)); if (a > 0.3) star(g.x + dx * s, y + dy * s, s * 0.17 * a, `rgba(255,248,215,${(0.95 * a * open).toFixed(3)})`); }
      }
      if (g.beam > 0) {
        // found: a column of light rises out of the shell
        g.beam = Math.max(0, g.beam - 0.006 * k);
        const a = Math.min(1, (1 - g.beam) * 9) * Math.min(1, g.beam * 1.6), h = s * 4.4;
        glow(g.x, y, s * 2.2, rgb, 0.6 * a);
        for (const w of [1, 0.5]) { ctx.save(); ctx.translate(g.x, y - h * 0.8); ctx.scale(1, h / (s * w)); glow(0, 0, s * w, rgb, 0.6 * a); ctx.restore(); }
      }
    }
    if (g.kind === "whalefall") {
      // bacteria on the bones give a soft light that slowly breathes
      const L = g.w, y = sandY(g.x) + 4 * u, d = faceOf(g), rgb = g.shiny ? "255,214,120" : "96,232,205", dark = 0.45 + 0.55 * Math.max(night, water.glow ? 1 : 0);
      for (let i = 0; i < 8; i++) { const f = i / 7; glow(g.x + d * (-0.42 + f * 0.86) * L, y - L * (0.045 + 0.035 * Math.sin(f * Math.PI)), L * (0.075 + (i % 3) * 0.014), rgb, (0.3 + 0.13 * Math.sin(t * 0.8 - i * 0.9)) * dark); }
      ctx.fillStyle = `rgba(${rgb},${(0.75 * dark).toFixed(3)})`; ctx.beginPath();
      for (let i = 0; i < 26; i++) { const f = i / 25, r = L * 0.0028 * (0.6 + 0.6 * Math.abs(Math.sin(t * 0.9 + i * 2.3))), px = g.x + d * (-0.44 + f * 0.98) * L, py = y - L * (0.02 + 0.055 * Math.abs(Math.sin(i * 5.1))); ctx.moveTo(px + r, py); ctx.arc(px, py, r, 0, TAU); }
      ctx.fill();
    }
  }
  const pearlRgb = g => g.shiny ? "255,122,200" : "255,206,90";

  Object.assign(GROUND_DRAW, { volcano: drawVolcano, city: drawCity, whalefall: drawWhalefall });

  // ---- newest creatures --------------------------------------------------
  function puff(x, y, n) {
    for (let i = 0; i < n; i++) dust.push({ x: x + (Math.random() - 0.5) * 10 * u, y: y - Math.random() * 6 * u, vx: (Math.random() - 0.5) * 0.8 * u, vy: -Math.random() * 0.5 * u, r: (2 + Math.random() * 4) * u, a: 0.45 });
    if (dust.length > 250) dust.splice(0, dust.length - 250);
  }

  function drawDust(k) {
    if (reduceMotion) { dust = []; return; }
    ctx.fillStyle = water.sand[0];
    dust = dust.filter(p => {
      p.x += (p.vx + current * 0.5) * k; p.y += p.vy * k; p.vx *= 0.97; p.vy *= 0.97; p.r += 0.08 * u * k; p.a -= 0.006 * k;
      if (p.a <= 0) return false;
      ctx.globalAlpha = p.a;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, TAU); ctx.fill();
      return true;
    });
    ctx.globalAlpha = 1;
  }

  function drawRings(k) {
    rings = rings.filter(r => {
      r.r += 1.5 * u * k; r.a -= 0.04 * k;
      if (r.a <= 0) return false;
      ctx.strokeStyle = `rgba(255,255,255,${r.a})`; ctx.lineWidth = 1.5 * u;
      ctx.beginPath(); ctx.arc(r.x, r.y, r.r, 0, TAU); ctx.stroke();
      return true;
    });
  }

  function poke() { return diverMode ? { x: diver.x, y: diver.y, on: true } : { x: 0, y: 0, on: false }; }

  function drawMantis(m, k) {
    const s = m.s, x = m.x, y = sandY(x) + 6 * u, p = poke();
    m.cool -= k / 60;
    if (p.on && m.cool <= 0 && Math.hypot(p.x - x, p.y - (y - s)) < 80 * u) {
      // the fastest punch in the sea: it even makes a little flash of collapsing bubbles
      m.cool = 1.5; m.strike = 1; m.tx = p.x; m.ty = p.y;
      sfxClick(); puff(x, y, 6);
      rings.push({ x: p.x, y: p.y, r: 2 * u, a: 0.9 });
    }
    m.strike = Math.max(0, m.strike - 0.08 * k);
    if (p.on) m.face = Math.sign(p.x - x) || 1;
    const face = m.face || 1;
    ctx.fillStyle = "rgba(0,0,0,0.4)";
    ctx.beginPath(); ctx.ellipse(x, y - 1 * u, s * 0.95, s * 0.16, 0, 0, TAU); ctx.fill();
    ctx.save(); ctx.translate(x, y); ctx.scale(face, 1);
    // tail fan with blue and orange blades
    for (const [a, c] of [[-0.5, "#3a7fd0"], [0, "#f08a3c"], [0.5, "#3a7fd0"]]) {
      ctx.fillStyle = sh(c);
      ctx.save(); ctx.translate(-s * 0.72, -s * 0.12); ctx.rotate(Math.PI + a * 0.8);
      ctx.beginPath(); ctx.ellipse(s * 0.16, 0, s * 0.17, s * 0.07, 0, 0, TAU); ctx.fill(); ctx.restore();
    }
    // little walking legs
    ctx.strokeStyle = sh("#e8553a"); ctx.lineWidth = Math.max(0.8, s * 0.035); ctx.lineCap = "round";
    for (let i = 0; i < 4; i++) { const lx = s * (0.05 + i * 0.1), sw = Math.sin(t * 6 + i) * s * 0.02, up = (lx / s + 0.62) / 0.95; ctx.beginPath(); ctx.moveTo(lx, -s * (0.09 + up * up * 0.22)); // from inside the body, which rises towards the head
      ctx.lineTo(lx + sw + s * 0.03, -s * 0.01); ctx.stroke(); }
    // segmented body, curving up towards the head
    const segs = ["#2f8f5a", "#3fa86b", "#2f8f5a", "#3fa86b", "#2f8f5a", "#57c27c", "#3fa86b"];
    for (let i = 0; i < segs.length; i++) {
      const f = i / (segs.length - 1), sx = -s * 0.62 + f * s * 0.95, sy = -s * (0.15 + f * f * 0.22);
      ctx.fillStyle = sh(segs[i]);
      ctx.beginPath(); ctx.ellipse(sx, sy, s * 0.11, s * (0.13 + f * 0.03), -f * 0.6, 0, TAU); ctx.fill();
      ctx.strokeStyle = sh("#f08a3c"); ctx.lineWidth = Math.max(0.6, s * 0.025);
      ctx.beginPath(); ctx.ellipse(sx, sy, s * 0.11, s * (0.13 + f * 0.03), -f * 0.6, -1.2, 1.2); ctx.stroke();
    }
    // head with orange antennal scales
    ctx.fillStyle = sh("#57c27c");
    ctx.beginPath(); ctx.ellipse(s * 0.42, -s * 0.42, s * 0.12, s * 0.1, -0.5, 0, TAU); ctx.fill();
    ctx.fillStyle = sh("#f08a3c");
    ctx.beginPath(); ctx.ellipse(s * 0.56, -s * 0.5, s * 0.1, s * 0.035, -0.6, 0, TAU); ctx.fill();
    ctx.strokeStyle = sh("#e8b03c"); ctx.lineWidth = Math.max(0.6, s * 0.02);
    ctx.beginPath(); ctx.moveTo(s * 0.5, -s * 0.48); ctx.quadraticCurveTo(s * 0.8, -s * 0.75, s * 1.0, -s * 0.6); ctx.stroke();
    // stalked eyes that look around
    const look = p.on ? Math.atan2(p.y - (y - s * 0.6), (p.x - x) * face) : Math.sin(t * 0.7) * 0.8;
    for (const off of [-0.04, 0.05]) {
      const bx = s * (0.44 + off), ex = bx + Math.cos(look) * s * 0.05, ey = -s * 0.66 + Math.sin(look) * s * 0.03;
      ctx.strokeStyle = sh("#57c27c"); ctx.lineWidth = Math.max(1, s * 0.05);
      ctx.beginPath(); ctx.moveTo(bx, -s * 0.48); ctx.lineTo(ex, ey); ctx.stroke();
      ctx.fillStyle = sh("#6fd3e0");
      ctx.beginPath(); ctx.ellipse(ex, ey, s * 0.07, s * 0.05, look, 0, TAU); ctx.fill();
      ctx.fillStyle = "#111"; ctx.save(); ctx.translate(ex, ey); ctx.rotate(look); ctx.fillRect(-s * 0.05, -s * 0.008, s * 0.1, s * 0.016); ctx.restore();
    }
    // the folded clubs, ready to strike
    ctx.strokeStyle = sh("#e8553a"); ctx.lineWidth = Math.max(1.5, s * 0.08); ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.beginPath(); ctx.moveTo(s * 0.4, -s * 0.32);
    if (m.strike > 0.05) {
      const lx = (m.tx - x) * face, ly = m.ty - y;
      ctx.lineTo(s * 0.4 + (lx - s * 0.4) * m.strike * 0.9, -s * 0.32 + (ly + s * 0.32) * m.strike * 0.9);
    } else { ctx.lineTo(s * 0.62, -s * 0.24); ctx.lineTo(s * 0.52, -s * 0.08); }
    ctx.stroke();
    ctx.restore();
  }

  // A cleaner wrasse: a slim blue fish with a black stripe from snout to tail.
  function drawCleaner(x, y, ang, L, ph) {
    drawFishShape(x, y, ang, L, sh("#58b4f2"), sh("#10202e"), ph, false);
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    if (Math.cos(ang) < 0) ctx.scale(1, -1);
    ctx.strokeStyle = "#0e1418"; ctx.lineWidth = Math.max(0.6, L * 0.14); ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(L * 0.85, 0); ctx.quadraticCurveTo(0, L * 0.02, -L * 0.9, L * 0.04); ctx.stroke();
    // the stripe runs past behind the eye
    ctx.fillStyle = "#f4f8f8"; ctx.beginPath(); ctx.arc(L * 0.6, -L * 0.09, L * 0.11, 0, TAU); ctx.fill();
    ctx.fillStyle = "#14181c"; ctx.beginPath(); ctx.arc(L * 0.61, -L * 0.09, L * 0.07, 0, TAU); ctx.fill();
    ctx.restore();
  }

  // An archerfish: a pointed head with the mouth turned up, a flat back that runs straight from the snout to the fin far to the rear,
  // a deep belly and dark saddles. 100 units is a.s, half its length.
  const ARCH_BODY = "M 91 -14 C 70 -20 38 -28 8 -35 C -18 -40 -46 -27 -70 -10 C -75 -5 -75 5 -70 10 C -50 28 -24 47 8 48 C 44 47 76 26 91 2 C 95 -4 95 -12 91 -14 Z";
  const ARCH_FINS = "M 6 -28 C 2 -50 -12 -62 -28 -60 C -44 -54 -58 -36 -69 -10 L -44 -12 Z M -6 38 C -14 57 -32 61 -47 54 C -57 48 -64 27 -69 10 L -44 12 Z";
  const ARCH_TAIL = "M 6 -10 C -12 -14 -28 -27 -46 -34 C -39 -12 -39 12 -46 34 C -28 27 -12 14 6 10 Z";
  const ARCH_BACK = "M 110 -60 L 104 -9 C 66 -14 34 -21 4 -26 C -18 -28 -46 -18 -76 -5 L -76 -60 Z";
  const ARCH_BARS = "M 56 -40 L 40 -40 C 38 -16 41 -4 45 6 C 51 -4 56 -18 56 -40 Z M 18 -50 L -4 -50 C -4 -20 0 -4 6 10 C 13 -4 18 -20 18 -50 Z M -22 -50 L -42 -50 C -42 -16 -38 -4 -32 8 C -26 -4 -22 -18 -22 -50 Z M -54 -40 L -68 -40 C -68 -12 -66 -4 -61 5 C -57 -4 -54 -14 -54 -40 Z";
  const ARCH_BELLY = "M 100 -4 C 66 14 20 24 -20 18 C -40 15 -56 10 -72 5 L -72 60 L 100 60 Z";
  function drawArcher(a, k) {
    const sy = waveY(a.x) + 28 * u;
    if (diverMode && Math.hypot(diver.vx, diver.vy) < 0.25 * u) a.stillT = (a.stillT || 0) + k / 60; else a.stillT = 0;
    const still = diverMode && a.stillT > 1.1 && diver.y > sy + 30 * u;
    a.cool -= k / 60;
    if (still) {
      const dx = diver.x - a.x;
      a.face = Math.sign(dx) || a.face;
      if (Math.abs(dx) > 160 * u) a.x += Math.sign(dx) * 1.2 * u * k;
      else if (a.cool <= 0) {
        a.cool = 2.5;
        jets.push({ x0: a.x + a.face * a.s, y0: sy, x1: diver.x, y1: diver.y - 10 * u, p: 0, hit: false });
        sfxSquirt();
      }
    } else {
      a.x += a.vx * u * k;
      if (a.x < 30 * u) a.vx = Math.abs(a.vx);
      if (a.x > W - 30 * u) a.vx = -Math.abs(a.vx);
      a.face = Math.sign(a.vx);
    }
    const y = sy + Math.sin(t * 1.5) * 3 * u;
    const ang = still ? Math.atan2(diver.y - y, Math.abs(diver.x - a.x)) * 0.5 : 0;
    a.dir = a.face;
    const face = faceOf(a), side = face < 0 ? -1 : 1, sq = Math.abs(face);
    const silver = sh("#d9dfe0"), dark = sh("#2a2e30"), w = tailSway(t * 5, 10, -68, 7), body = swayP(ARCH_BODY, w);
    ctx.save(); ctx.translate(a.x, y); ctx.scale(side, 1); ctx.rotate(ang); ctx.scale(sq * a.s / 100, a.s / 100);
    swayTail(P(ARCH_TAIL), dark, w); fillWith(swayP(ARCH_FINS, w), dark);
    fillWith(body, silver);
    ctx.save(); ctx.clip(body);
    fillWith(swayP(ARCH_BACK, w), "rgba(70,72,40,0.3)"); fillWith(swayP(ARCH_BELLY, w), "rgba(255,255,255,0.35)"); fillWith(swayP(ARCH_BARS, w), dark);
    ctx.restore();
    ctx.globalAlpha *= 0.6; rowFin(P("M 2 -5 C -8 -13 -26 -15 -38 -8 C -32 4 -14 11 1 7 C 5 4 5 -2 2 -5 Z"), dark, 38, 12, -0.3, t * 5); ctx.globalAlpha /= 0.6;
    ctx.strokeStyle = dark; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(92, -9); ctx.quadraticCurveTo(86, 0, 76, 3); ctx.stroke();
    ctx.fillStyle = "#f2efe0"; ctx.beginPath(); ctx.arc(62, -9, 10, 0, TAU); ctx.fill(); eye(63.5, -9.4, 6.8, "#111");
    ctx.restore();
  }

  function drawJets(k) {
    jets = jets.filter(j => {
      j.p += 0.06 * k;
      for (let i = 0; i < 7; i++) {
        const f = j.p - i * 0.06;
        if (f < 0 || f > 1) continue;
        ctx.fillStyle = `rgba(220,245,255,${0.8 - i * 0.1})`;
        ctx.beginPath(); ctx.arc(j.x0 + (j.x1 - j.x0) * f, j.y0 + (j.y1 - j.y0) * f, (2.2 - i * 0.2) * u, 0, TAU); ctx.fill();
      }
      if (j.p >= 1 && !j.hit) {
        j.hit = true;
        rings.push({ x: j.x1, y: j.y1, r: 2 * u, a: 0.8 });
        for (let i = 0; i < 6; i++) bubbles.push({ x: j.x1, y: j.y1, r: (1 + Math.random() * 2) * u, ph: Math.random() * TAU });
      }
      return j.p < 1.4;
    });
  }

  // A giant grouper: a heavy, brown fish with a big head and wide mouth, a spiny dorsal fin, a rounded tail and darker
  // blotches. Drawn in units where 100 is its length; face is 1 or -1.
  const GRP_BODY = "M 50 4 C 49 -8 38 -18 18 -20 C -4 -22 -24 -17 -36 -9 L -40 0 L -36 9 C -24 17 -4 21 18 19 C 38 17 49 13 50 4 Z";
  const GRP_DORSAL = "M 28 -17 L 25 -26 L 20 -19 L 15 -27 L 10 -20 L 4 -27 L -2 -21 L -8 -26 L -14 -19 C -22 -24 -30 -19 -36 -9 L -30 -10 C -10 -18 10 -20 28 -17 Z";
  const GRP_ANAL = "M 2 18 C -8 26 -22 24 -32 10 L -26 9 C -16 14 -6 17 2 18 Z";
  const GRP_TAIL = "M 0 -8 C -8 -14 -18 -14 -21 -6 C -22 -2 -22 2 -21 6 C -18 14 -8 14 0 8 Z";
  const GRP_PEC = "M 0 0 C -3 -5 -12 -7 -16 -3 C -15 2 -8 5 0 0 Z";
  function drawGrouper(x, y, face, L, ph, gape = 0) {
    ctx.save(); ctx.translate(x, y); ctx.scale(face * L / 100, L / 100);
    const body = sh("#7a5a3a"), back = sh("#3e2c1c"), blot = sh("#5a3f26");
    ctx.save(); ctx.translate(-38, 0); ctx.rotate(Math.sin(ph * 2) * 0.18); fillWith(P(GRP_TAIL), blot); ctx.restore();
    fillWith(P(GRP_DORSAL), blot); fillWith(P(GRP_ANAL), blot);
    fillWith(P(GRP_BODY), body);
    paintInside(P(GRP_BODY), back, P("M -50 -30 L 60 -30 L 60 -12 C 30 -9 0 -10 -50 -6 Z"));
    // the irregular darker blotches over its sides
    ctx.save(); ctx.clip(P(GRP_BODY)); ctx.fillStyle = blot; ctx.beginPath();
    for (const [bx, by, r] of [[24, -2, 4], [12, 6, 5], [2, -6, 5], [-10, 4, 5.5], [-22, -4, 4.5], [-30, 5, 3.5], [8, -12, 3], [-16, 12, 3.5]]) { ctx.moveTo(bx + r, by); ctx.ellipse(bx, by, r, r * 0.75, 0.4, 0, TAU); }
    ctx.fill(); ctx.restore();
    // the wide mouth with its jutting lower jaw, a pectoral fin and the eye
    ctx.strokeStyle = back; ctx.lineWidth = 1.4; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(50, 5); ctx.quadraticCurveTo(42, 9, 34, 7); ctx.stroke();
    // while it is being cleaned its mouth stands open: a dark opening within the head
    if (gape) { ctx.save(); ctx.clip(P(GRP_BODY)); ctx.fillStyle = "#1a1210"; ctx.beginPath(); ctx.ellipse(47, 6, 10, 5 * gape, 0.15, 0, TAU); ctx.fill(); ctx.restore(); }
    ctx.save(); ctx.translate(22, 6); ctx.rotate(0.3 + Math.sin(ph * 3) * 0.2); fillWith(P(GRP_PEC), back); ctx.restore();
    eye(36, -6, 2.6);
    ctx.restore();
  }
  function drawStation(st, k) {
    const sx = st.x, sy = sandY(st.x) - 55 * u, gp = st.grouper, L = gp.s;
    gp.timer -= k / 60; gp.ph += 0.06 * k;
    let tx = gp.wx, ty = gp.wy;
    if (gp.state === "wander") {
      if (Math.hypot(tx - gp.x, ty - gp.y) < 20 * u) { gp.wx = Math.random() * W; gp.wy = H * (0.35 + Math.random() * 0.25); }
      if (gp.timer <= 0) gp.state = "visit";
    } else {
      tx = sx + L * 0.4; ty = sy;
      if (gp.state === "visit" && Math.hypot(tx - gp.x, ty - gp.y) < 8 * u) { gp.state = "clean"; gp.timer = 7; }
      if (gp.state === "clean" && gp.timer <= 0) { gp.state = "wander"; gp.timer = 20 + Math.random() * 25; }
    }
    const dx = tx - gp.x, dy = ty - gp.y, sp = gp.state === "clean" ? 0.15 : 0.7;
    gp.x += Math.max(-sp, Math.min(sp, dx * 0.01)) * u * k;
    gp.y += Math.max(-sp, Math.min(sp, dy * 0.01)) * u * k;
    if (Math.abs(dx) > 3 * u && gp.state !== "clean") gp.face = Math.sign(dx);
    gp.dir = gp.face > 0 ? 1 : -1;
    gp.gape = (gp.gape || 0) + ((gp.state === "clean" ? 1 : 0) - (gp.gape || 0)) * Math.min(1, 0.08 * k);
    shinyDraw(gp, () => {
      drawGrouper(gp.x, gp.y, faceOf(gp), L * 2, gp.ph * (gp.state === "clean" ? 0.3 : 1), gp.gape > 0.02 ? gp.gape * (0.7 + 0.3 * Math.sin(t * 2)) : 0);
    });
    // cleaner wrasses pick parasites off the grouper while it holds still
    for (let i = 0; i < 3; i++) {
      const cx = gp.state === "clean" ? gp.x + Math.cos(t * 2.5 + i * 2.1) * L * 0.85 : sx + Math.cos(t * 1.3 + i * 2.1) * 22 * u;
      const cy = gp.state === "clean" ? gp.y + Math.sin(t * 3.2 + i * 2.1) * L * 0.35 : sy + Math.sin(t * 1.9 + i * 2.1) * 10 * u;
      const prev = st["c" + i] || [cx - 1, cy];
      const nx = prev[0] + (cx - prev[0]) * Math.min(1, 0.12 * k), ny = prev[1] + (cy - prev[1]) * Math.min(1, 0.12 * k);
      st["c" + i] = [nx, ny];
      shinyDraw(st.cleanObjs && st.cleanObjs[i], () => drawCleaner(nx, ny, Math.atan2(ny - prev[1], nx - prev[0] || 0.01), 5 * u, t * 12 + i));
    }
  }

  // ---- big moments -------------------------------------------------------
  function startBait() {
    const B = scene.bait;
    B.active = true; B.age = 0; B.tight = B.tightV = 0;
    B.R = Math.min(W, H) * 0.14;
    watch("baitball", () => B.active ? [B.cx, B.cy] : null, B.R);
    momentShiny("baitball", B, B.R, () => [B.cx, B.cy], () => B.active);
    B.cx = W * (0.35 + Math.random() * 0.3); B.cy = H * (0.3 + Math.random() * 0.15);
    B.rot = Math.random() < 0.5 ? 1 : -1;
    const n = Math.round(90 + 50 * Math.min(1, (W * H) / (1280 * 800)));
    B.fish = Array.from({ length: n }, () => ({ a: Math.random() * TAU, r: Math.sqrt(Math.random()) * 0.95 + 0.05, sp: 0.01 + Math.random() * 0.015, ox: 0, oy: 0, ph: Math.random() * TAU }));
    // they come streaming in from both sides of the screen, one a little later than the other
    for (const f of B.fish) { f.far = Math.cos(f.a) < 0 ? -(B.cx + B.R + Math.random() * 60 * u) : W - B.cx + B.R + Math.random() * 60 * u; f.wait = Math.random() * 1.6; }
    // the hunters start outside the screen and swim in towards the ball
    const mk = (type, L) => {
      const side = Math.random() < 0.5 ? -1 : 1;
      const x = side < 0 ? -L * 1.2 - Math.random() * L : W + L * 1.2 + Math.random() * L;
      const y = B.cy + (Math.random() - 0.5) * B.R * 1.5;
      const back = Math.atan2(B.cy - y, B.cx - x);
      const rel = Math.max(-0.6, Math.min(0.6, Math.atan2(Math.sin(back), Math.abs(Math.cos(back)))));
      const ang = Math.cos(back) >= 0 ? rel : Math.PI - rel, sp = (type === "sail" ? 5 : 4) * u;
      return { type, L, x, y, ang, sp, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, ph: Math.random() * TAU };
    };
    B.att = Array.from({ length: 1 + Math.floor(Math.random() * 4) }, () => mk("dolphin", (70 + Math.random() * 20) * u));
    if (Math.random() < 0.6) B.att.push(mk("sail", 150 * u));
    for (const a of B.att) maybeShiny(a.type === "sail" ? "swordfish" : "dolphins", a, a.L * 0.3, () => [a.x, a.y], () => scene.bait.active && scene.bait.att.includes(a));
    for (const f of B.fish) {
      f.shinyBase = hexHue("#cfd8dc");
      maybeShiny("fish", f, 5 * u, () => [f.x || -999, f.y || -999], () => scene.bait.active && scene.bait.fish.includes(f));
    }
    sfxWhistle();
  }

  // A shiny dolphin or sailfish from the bait ball becomes a visitor that keeps swimming here.
  function shinyHunterStays(a) {
    const dir = Math.cos(a.ang) >= 0 ? 1 : -1, sail = a.type === "sail";
    const v = { type: sail ? "swordfish" : "dolphins", dir, size: a.L, ph: 0, yOff: 0, y: a.y, x: a.x, speed: VISITOR_SPEED[sail ? "swordfish" : "dolphins"] * u, logged: true };
    const alive = () => scene.visitor === v;
    if (sail) {
      v.shiny = "swordfish"; v.margin = a.L * 1.3;
      scene.shinies.push({ key: "swordfish", obj: v, temp: true, r: a.L * 0.3, alive, get: () => [v.x, v.y + v.yOff], told: true });
    } else {
      const d = { dx: 0, dy: 0, ph: 0, sc: 1, shiny: "dolphins" };
      v.pod = [d]; v.margin = a.L * 2.5;
      scene.shinies.push({ key: "dolphins", obj: d, temp: true, r: a.L * 0.3, alive, get: () => [v.x, v.y + Math.sin(v.ph * 1.5) * 35 * u], told: true });
    }
    scene.visitor = v;
  }

  function updateAndDrawBait(k, dtSec) {
    const B = scene.bait;
    if (!B.enabled) return;
    if (!B.active) {
      B.timer -= dtSec;
      if (B.timer <= 0) { if (claim(31)) startBait(); else B.timer = 8 + Math.random() * 10; }
      return;
    }
    B.age += dtSec;
    // the moment ends once the ball has broken up and every hunter has swum out of view
    const hunted = B.att.every(a => a.shiny || a.x < -a.L * 1.2 || a.x > W + a.L * 1.2);
    for (const a of B.att) if (a.shiny && (a.x < -a.L * 1.2 || a.x > W + a.L * 1.2)) { a.ang = Math.PI - a.ang; a.x = Math.max(-a.L * 1.1, Math.min(W + a.L * 1.1, a.x)); }
    if (B.age > 31 && hunted) {
      const sa = B.att.find(a => a.shiny);
      if (sa && scene.visitor) return; // wait until the sea is free for it
      if (sa) shinyHunterStays(sa);
      B.active = false; B.timer = 100 + Math.random() * 60; return;
    }
    const outF = B.age > 26 ? Math.min(1, (B.age - 26) / 5) : 0;
    const spread = 1 + outF * 3;
    B.cx += (Math.sin(t * 0.2) * 0.2 + current * 0.3) * u * k;
    for (const a of B.att) {
      // ang is where it wants to go; it swings round to it in a bend
      const bend = 1 - Math.pow(0.93, k);
      a.vx += (Math.cos(a.ang) * a.sp - a.vx) * bend; a.vy += (Math.sin(a.ang) * a.sp - a.vy) * bend;
      a.x += a.vx * k; a.y += a.vy * k; a.ph += 0.2 * k;
      if (water.surface) a.y = Math.max(a.y, waveY(a.x) + a.L * 0.2);
      const dx = a.x - B.cx, dy = a.y - B.cy;
      if (B.age < 26 && Math.hypot(dx, dy) > B.R * 3.2 && dx * Math.cos(a.ang) + dy * Math.sin(a.ang) > 0) {
        // swing round for another pass through the ball, staying mostly level
        const back = Math.atan2(-dy, -dx) + (Math.random() - 0.5) * 0.6;
        const rel = Math.max(-0.6, Math.min(0.6, Math.atan2(Math.sin(back), Math.abs(Math.cos(back)))));
        a.ang = Math.cos(back) >= 0 ? rel : Math.PI - rel;
      }
    }
    // Just before a hunter reaches it the ball draws tight; once the hunter is through, it springs open again.
    let fear = 0;
    for (const a of B.att) {
      const dx = a.x - B.cx, dy = a.y - B.cy, d = Math.hypot(dx, dy), coming = dx * a.vx + dy * a.vy < 0;
      if (coming && d > B.R * 0.5) fear = Math.max(fear, 1 - Math.max(0, d - B.R) / (B.R * 1.8)); else if (d < B.R * 1.3) fear = Math.max(fear - 0.6, -0.55);
    }
    B.tight = B.tight || 0; B.tightV = B.tightV || 0;
    for (let q = Math.min(k, 4); q > 0; q -= 1) { const d = Math.min(1, q); B.tightV += ((fear - B.tight) * 0.02 - B.tightV * 0.13) * d; B.tight += B.tightV * d; }
    const size = 1 - 0.3 * Math.max(-0.7, Math.min(1.1, B.tight)), glint = [];
    ctx.globalAlpha = 1 - outF;
    // a shiny ball is one colour scheme for all its fish (the hunters keep their own)
    const [main, dark] = B.shiny ? inPal("baitball", () => [sh("#cfd8dc"), sh("#5a6a74")]) : [sh("#cfd8dc"), sh("#5a6a74")];
    for (let i = B.age > 31 ? -1 : B.fish.length - 1; i >= 0; i--) {
      const f = B.fish[i];
      f.a += f.sp * B.rot * (1 + 0.8 * Math.max(0, B.tight)) * k;
      const come = Math.max(0, Math.min(1, (B.age - f.wait) / 4)), away = 1 - smooth(come);
      const x = B.cx + Math.cos(f.a) * f.r * B.R * size * spread + f.ox + away * f.far, y = B.cy + Math.sin(f.a) * f.r * B.R * 0.75 * size * spread + f.oy;
      // on its way in it looks where it swims; in the ball it follows the round
      const face = come < 1 && f.x !== undefined && Math.hypot(x - f.x, y - f.y) > 0.01 * u ? Math.atan2(y - f.y, x - f.x) : f.a + B.rot * Math.PI / 2;
      let eaten = false;
      for (const a of B.att) {
        const dx = x - a.x, dy = y - a.y, d = Math.hypot(dx, dy);
        if (d < 55 * u && d > 0.01) { f.ox += dx / d * 2.5 * u * k; f.oy += dy / d * 2.5 * u * k; }
        if (d < 7 * u && Math.random() < 0.3) eaten = true;
      }
      if (eaten) { B.fish.splice(i, 1); continue; }
      f.ox *= Math.pow(0.95, k); f.oy *= Math.pow(0.95, k);
      f.ph += 0.4 * k;
      f.x = x; f.y = y;
      if (!B.fishSeen && i % 4 === 0 && lit(x, y, 4 * u)) { B.fishSeen = true; sight("fish", [x, y]); }
      if (f.shiny) shinyDraw(f, () => drawFishShape(x, y, face, 5 * u, main, dark, f.ph, false)); else stampFish(x, y, face, 5 * u, main, dark, f.ph);
      const shine = Math.sin(f.ph * 0.35 + i * 5.3); // the tighter the ball, the more it flashes
      if (shine > 0.97 - 0.1 * Math.max(0, B.tight)) glint.push([x, y, 3 * u, face]);
    }
    drawGlints(glint);
    ctx.globalAlpha = 1;
    for (const a of B.att) {
      a.dir = a.vx >= 0 ? 1 : -1;
      const face = faceOf(a), rel = Math.atan2(a.vy, Math.max(Math.abs(a.vx), a.sp * 0.4));
      if (lit(a.x, a.y, a.L * 0.3)) sight(a.type === "sail" ? "swordfish" : "dolphins", [a.x, a.y]);
      if (a.type === "dolphin") shinyDraw(a, () => drawDolphin(a.x, a.y, face, rel, a.L, a.ph));
      else shinyDraw(a, () => {
        ctx.save(); ctx.translate(a.x, a.y); ctx.scale(face, 1); ctx.rotate(rel);
        drawSwordfish({ x: 0, y: 0, yOff: 0, dir: 1, size: a.L, ph: a.ph });
        ctx.restore();
      });
    }
  }

  // Spawning. A few pairs of a school break away, circle round each other ever faster, shoot up side by side and leave their
  // eggs at the top. The eggs drift down in a soft cloud; near the end you see the little ones wriggle inside.
  const DANCE = 2.8, DASH = 0.55;
  function layEggs(P, sp, n) {
    if (!eggs.length) {
      watch("spawning", () => eggs.length ? eggs.map(e => [e.x, e.y]) : null, 10 * u);
      if (!scene.spawnMoment) scene.spawnMoment = {};
      momentShiny("spawning", scene.spawnMoment, 20 * u, () => eggs.length ? [eggs[0].x, eggs[0].y] : [-999, -999], () => eggs.length > 0);
    }
    for (let i = 0; i < n; i++) {
      const a = Math.random() * TAU, v = (0.15 + Math.random() * 0.75) * u;
      eggs.push({ x: P.x, y: P.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v * 0.7 - 0.25 * u, wait: i * 0.05, age: 0, life: 8 + Math.random() * 3, sp });
    }
  }
  function updateSpawning(k, dtSec) {
    const S = scene;
    S.spawnTimer -= dtSec;
    if (S.spawnTimer <= 0) {
      S.spawnTimer = 45 + Math.random() * 40;
      const cands = S.species.filter(sp => !sp.predator && !sp.lantern && sp.fish.length && sp.fish.length < sp.count * 1.4)
        .sort((a, b) => a.fish.length / a.count - b.fish.length / b.count);
      const sp = cands[0];
      if (sp) {
        // the thick of one school lays them; the middle of all fish can lie in empty water between two schools
        const near = f => sp.fish.filter(o => Math.hypot(o.x - f.x, o.y - f.y) < 70 * u);
        let group = [];
        for (let i = 0; i < sp.fish.length; i += Math.ceil(sp.fish.length / 12)) { const g = near(sp.fish[i]); if (g.length > group.length) group = g; }
        const free = group.slice(), pairs = [];
        while (free.length && pairs.length < 3 && (free.length > 1 || !pairs.length)) {
          const a = free.splice(Math.floor(Math.random() * free.length), 1)[0];
          free.sort((p, q) => Math.hypot(p.x - a.x, p.y - a.y) - Math.hypot(q.x - a.x, q.y - a.y));
          const two = free.length ? [a, free.shift()] : [a];
          pairs.push({ two, x: (a.x + two[two.length - 1].x) / 2, y: (a.y + two[two.length - 1].y) / 2, a: Math.atan2(a.y - two[two.length - 1].y, a.x - two[two.length - 1].x), spin: Math.random() < 0.5 ? 1 : -1, age: -pairs.length * 0.35 });
        }
        S.spawnDance = { sp, pairs, share: Math.round(24 / pairs.length) };
      }
    }
    const D = S.spawnDance;
    if (D) {
      const L = D.sp.size * u;
      for (const P of D.pairs) {
        P.age += dtSec;
        P.two = P.two.filter(f => D.sp.fish.includes(f));
        // a diver who comes too close does not stop them, but they hurry
        if (P.age > 0 && P.age < DANCE && near(P.x, P.y, 70 * u) > 0) P.age = DANCE;
        if (P.age >= DANCE + DASH || !P.two.length) { layEggs(P, D.sp, D.share); P.done = true; continue; }
        if (P.age < 0) continue;
        const wind = Math.min(1, P.age / DANCE), dash = Math.max(0, (P.age - DANCE) / DASH), r = L * (2.2 - 0.9 * wind) * (1 - 0.6 * dash);
        P.a += P.spin * (0.035 + 0.11 * wind) * (1 - dash) * k;
        P.y = Math.max((water.surface ? waveY(P.x) : 0) + L * 2, P.y - (0.12 + dash * 4.2) * u * k);
        P.x += current * 0.2 * u * k;
        P.two.forEach((f, i) => {
          const a = P.a + i * Math.PI, hold = Math.min(1, P.age * 1.2) * 0.3;
          const x = P.x + Math.cos(a) * r, y = P.y + Math.sin(a) * r * 0.55, dx = (x - f.x) * hold, dy = (y - f.y) * hold;
          f.x += dx * k; f.y += dy * k;
          f.vx = Math.max(-2, Math.min(2, dx / u)) * u * 0.8; f.vy = Math.max(-2, Math.min(2, dy / u)) * u * 0.8;
          f.ph += (0.1 + 0.25 * wind) * k;
        });
      }
      D.pairs = D.pairs.filter(P => !P.done);
      if (!D.pairs.length) S.spawnDance = null;
    }
    if (!eggs.length) return;
    eggs = eggs.filter(e => {
      if (e.wait > 0) { e.wait -= dtSec; return true; }
      e.life -= dtSec; e.age += dtSec;
      e.vx *= Math.pow(0.95, k); e.vy *= Math.pow(0.95, k);
      e.y += (e.vy + 0.05 * u) * k; e.x += (e.vx + current * 0.4 + Math.sin(t + e.life) * 0.1) * k;
      if (e.life <= 0) {
        if (e.sp.fish.length < e.sp.count * 1.4 && Math.random() < 0.6) {
          const a = Math.random() * TAU;
          const baby = { x: e.x, y: e.y, vx: Math.cos(a) * u, vy: Math.sin(a) * u * 0.3, ph: Math.random() * TAU, scale: 0.35, grow: 0.85 + Math.random() * 0.3, shinyBase: hexHue(e.sp.main) };
          e.sp.fish.push(baby);
          const sp = e.sp;
          maybeShiny("fish", baby, sp.size * u * 0.5, () => [baby.x, baby.y], () => sp.fish.includes(baby));
        }
        return false;
      }
      return true;
    });
    drawEggCloud(1);
  }
  // drawn with the fish, and once more after the dark has been laid over the water (see drawWave6Sky)
  function drawEggCloud(a) {
    const out = eggs.filter(e => !(e.wait > 0)), rgb = MOMENT_GLOW.spawning[scene.spawnMoment && scene.spawnMoment.shiny ? 1 : 0];
    if (!out.length) return;
    ctx.save(); ctx.globalAlpha *= a;
    for (let i = 0; i < out.length; i += 4) { const e = out[i]; glow(e.x, e.y, 18 * u, rgb, 0.2 * Math.min(1, e.age, e.life)); }
    drawEggs(out, rgb);
    ctx.restore();
  }
  // see-through little balls with a bright yolk; twitch: the last seconds, when the fish inside wants out
  function drawEggs(list, rgb) {
    const size = e => 1.9 * u * Math.min(1, 0.2 + e.age * 2, 0.2 + e.life * 2), dots = (r, x, y) => {
      ctx.beginPath(); for (const e of list) { const q = size(e) * r, tw = e.life < 2 ? Math.sin(t * 14 + e.life * 9) * 0.35 * u : 0, ex = e.x + tw + x * u, ey = e.y + y * u; ctx.moveTo(ex + q, ey); ctx.arc(ex, ey, q, 0, TAU); }
      ctx.fill();
    };
    ctx.fillStyle = `rgba(${rgb},0.4)`; dots(1, 0, 0);
    ctx.fillStyle = `rgba(${rgb},0.95)`; dots(0.55, 0.2, 0.2);
    ctx.fillStyle = "rgba(20,26,34,0.8)"; ctx.beginPath();
    for (const e of list) if (e.life < 3) { const x = e.x + Math.sin(t * 14 + e.life * 9) * 0.35 * u, r = 0.55 * u * Math.min(1, 3 - e.life); ctx.moveTo(x + r, e.y); ctx.arc(x, e.y, r, 0, TAU); }
    ctx.fill();
  }

  function drawCoralSpawn(k) {
    const corals = scene.ground.filter(g => g.kind === "coral");
    if (corals.length && scene.moon.phase >= 0.97 && night > 0.6 && water.surface) {
      // on a full-moon night the reef releases its eggs, wave after wave: every coral at the same moment
      if (!scene.coralMoment) { scene.coralMoment = {}; momentShiny("coralspawn", scene.coralMoment, 30 * u, () => coralSpawn.length ? [coralSpawn[0].x, coralSpawn[0].y] : [-999, -999], () => coralSpawn.length > 0); }
      const wave = Math.pow(0.5 + 0.5 * Math.sin(t * 0.75), 3);
      // the more there are, the slower new ones come, so there are never too many
      for (let n = (0.05 + 2.8 * wave) * k * (1 - coralSpawn.length / 260); n > 0; n--) {
        if (Math.random() > n) continue;
        const g = corals[Math.floor(Math.random() * corals.length)], p = g.parts[Math.floor(Math.random() * g.parts.length)], x = g.x + p.dx + (Math.random() - 0.5) * 20 * u, y = sandY(g.x + p.dx) - (8 + Math.random() * 16) * u;
        // most fall apart low above the reef, only a few make it to the surface
        coralSpawn.push({ x, y, top: y * (1 - 0.25 - 0.75 * Math.sqrt(Math.random())), vx: (Math.random() + Math.random() - 1) * 0.42 * u, vy: -(0.35 + Math.random() * 0.4) * u, r: (1.5 + Math.random() * 1.6) * u, ph: Math.random() * TAU, tasty: Math.random() < 0.08, soft: Math.random() < 0.5 });
      }
      const cp = !scene.coralLogged && coralSpawn.find(p => lit(p.x, p.y, 10 * u));
      if (cp && hold("coralspawn", [cp.x, cp.y])) { scene.coralLogged = true; seen("coralspawn", [cp.x, cp.y]); }
    }
    coralSpawn = coralSpawn.filter(p => {
      p.y += p.vy * k; p.x += (p.vx + Math.sin(t * 0.8 + p.y / (90 * u)) * 0.35 * u + current * 0.5) * k;
      p.age = (p.age || 0) + 0.03 * k;
      return !p.eaten && p.y > p.top;
    });
    drawCoralEggs(0.85);
  }
  // Drawn with the corals, and once more after the dark has been laid over the water (see drawWave6Sky): the pink bundles
  // catch the light of the full moon. A bundle is a few eggs stuck together.
  function drawCoralEggs(a) {
    if (!coralSpawn.length) return;
    const rgb = MOMENT_GLOW.coralspawn[scene.coralMoment && scene.coralMoment.shiny ? 1 : 0];
    const size = p => p.r * Math.min(1, 0.2 + (p.age || 0), 0.1 + (p.y - p.top) / (70 * u));
    if (a < 0.8) { ctx.fillStyle = `rgba(${rgb},${(a * 0.22).toFixed(3)})`; for (const p of coralSpawn) if (p.soft) { ctx.beginPath(); ctx.arc(p.x, p.y, size(p) * 2.6, 0, TAU); ctx.fill(); } }
    drawBundles(coralSpawn, size, rgb, a);
  }
  // every egg is a circle of its own: one path with all of them is as large as the screen, and slow (see drawSnow)
  function drawBundles(list, size, rgb, a) {
    ctx.fillStyle = `rgba(${rgb},${a.toFixed(3)})`;
    for (const p of list) {
      const r = size(p), c = Math.cos(p.ph) * r * 0.5, s = Math.sin(p.ph) * r * 0.5;
      for (const q of [-1, 1]) { ctx.beginPath(); ctx.arc(p.x + c * q, p.y + s * q, r * 0.75, 0, TAU); ctx.fill(); }
    }
  }

  function updateStorm(dtSec) {
    const st = scene.storm;
    swell = st.enabled ? smooth(stormLevel()) * (reduceMotion ? 0.6 : 1) : 0;
    if (!st.enabled) return;
    if (!st.active) {
      st.timer -= dtSec;
      if (st.timer <= 0) {
        if (claim(22)) { st.active = true; st.age = 0; st.nextFlash = 1.5; st.big = false; watch("storm", () => st.active && diverMode ? [diver.x, diver.y] : null); }
        else st.timer = 10 + Math.random() * 10;
      }
    } else {
      st.age += dtSec;
      st.nextFlash -= dtSec;
      if (st.nextFlash <= 0) {
        // no flashing light for people who asked their system for less motion
        if (!reduceMotion) { st.flash = 1; st.bolt = makeBolt(!st.big && st.age > 9); if (st.age > 9) st.big = true; }
        st.nextFlash = 2 + Math.random() * 5;
        setTimeout(sfxThunder, 400 + Math.random() * 1500);
      }
      if (st.age > 22) { st.active = false; st.timer = 90 + Math.random() * 120; }
    }
    st.flash = Math.max(0, st.flash - dtSec * 3.5);
    if (st.bolt && (st.bolt.a -= dtSec * (st.bolt.big ? 0.9 : 1.5)) <= 0) st.bolt = null;
  }

  function stormLevel() {
    const st = scene.storm;
    return st.active ? Math.max(0, Math.min(1, st.age / 3, (22 - st.age) / 3)) : 0;
  }

  // Lightning: a jagged line from the clouds to the water, with a side branch. The first bolt in the second half of a storm is
  // the big one. x is its place, pts how far it jumps aside at each step.
  function makeBolt(big) {
    const x = W * (0.15 + Math.random() * 0.7), jag = n => Array.from({ length: n }, () => Math.random() * 2 - 1);
    return { x, big, a: 1, pts: jag(12), side: jag(6), way: Math.random() < 0.5 ? -1 : 1 };
  }
  // Seen from under the water: white hot above the surface, and below it the same line broken up by the waves, in shafts of light.
  function drawLightning() {
    const st = scene.storm, b = st.bolt;
    if (!b) return;
    const y0 = waveY(b.x), deep = H * (b.big ? 0.48 : 0.34), z = (b.big ? 1.5 : 1) * u, a = b.a * b.a;
    ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.lineCap = "round"; ctx.lineJoin = "round";
    // five narrow shafts that fan out from where it strikes; each is a wide faint one with a narrow one inside, so the edges are soft
    const g = ctx.createLinearGradient(0, y0, 0, y0 + deep);
    g.addColorStop(0, `rgba(150,185,235,${(0.1 * a).toFixed(3)})`); g.addColorStop(1, "rgba(190,215,255,0)");
    ctx.fillStyle = g;
    for (const wide of [1, 0.4]) {
      ctx.beginPath();
      for (const [lean, w] of [[-0.62, 30], [-0.3, 44], [0.03, 34], [0.33, 48], [0.66, 28]]) { const x0 = b.x + lean * 24 * z, x1 = b.x + lean * deep, r = w * wide * z; ctx.moveTo(x0 - 7 * z, waveY(x0) - u); ctx.lineTo(x0 + 7 * z, waveY(x0) - u); ctx.lineTo(x1 + r, y0 + deep); ctx.lineTo(x1 - r, y0 + deep); }
      ctx.fill();
    }
    glow(b.x, y0, 110 * z, "150,185,235", 0.34 * a);
    // the line itself: the first three steps are above the water, further down the waves make it wobble and it fades out
    const at = i => [b.x + (b.pts[i] * (i < 3 ? 13 : 9) + Math.sin(t * 9 + i * 1.9) * i * 0.7) * z, -4 * u + (y0 + 4 * u) * Math.min(1, i / 3) + Math.max(0, i - 3) / 9 * deep * 0.66];
    const line = new Path2D(), arm = new Path2D(), end = at(12)[1];
    for (let i = 0; i <= 11; i++) line.lineTo(...at(i));
    let [x, y] = at(4); arm.moveTo(x, y); for (const j of b.side) { x += b.way * (9 + 7 * j) * z; y += (9 + 5 * Math.abs(j)) * z; arm.lineTo(x, y); }
    const fall = (v, e) => { const q = ctx.createLinearGradient(0, y0, 0, e); q.addColorStop(0, `rgba(236,243,255,${(v * a).toFixed(3)})`); q.addColorStop(1, "rgba(200,220,255,0)"); return q; };
    ctx.lineJoin = "miter"; ctx.strokeStyle = fall(0.13, end); ctx.lineWidth = 11 * z; ctx.stroke(line); ctx.strokeStyle = fall(1, end); ctx.lineWidth = 3.4 * z; ctx.stroke(line);
    ctx.strokeStyle = fall(0.7, y); ctx.lineWidth = 1.8 * z; ctx.stroke(arm);
    ctx.restore();
  }
  // The strip of sky over a stormy sea: dark clouds, slanting rain, and foam that the wind blows off the waves.
  function drawStormSky() {
    ctx.fillStyle = `rgba(38,46,60,${(0.72 * swell).toFixed(3)})`; ctx.beginPath(); ctx.moveTo(0, 0);
    for (let x = 0; x <= W + 20; x += 20) ctx.lineTo(x, waveY(x));
    ctx.lineTo(W, 0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = `rgba(225,235,245,${(0.42 * swell).toFixed(3)})`; ctx.lineWidth = 1.2 * u; ctx.lineCap = "round"; ctx.beginPath();
    const n = Math.round(W / (16 * u));
    for (let i = 0; i < n; i++) { const x = (i * 61.8 % 100) / 100 * W, h = waveY(x), y = ((t * 2.4 + i * 0.37) % 1) * h; ctx.moveTo(x + 4 * u, Math.max(0, y - 11 * u)); ctx.lineTo(x, Math.min(h, y)); }
    ctx.stroke();
    // foam on the crests (the water line is high there), and the bubbles that a breaking wave drives under
    ctx.fillStyle = `rgba(255,255,255,${(0.5 * swell).toFixed(3)})`; ctx.beginPath();
    for (let x = 0; x <= W; x += 13 * u) {
      const h = waveY(x), high = Math.max(0, 1 - (h - tideDrop()) / (27 * u)); // 0 in a trough
      if (high > 0.1) { const r = (3 + 6 * high) * u; ctx.moveTo(x + r * 1.9, h + u); ctx.ellipse(x, h + u, r * 1.9, r * 0.28, 0, 0, TAU); }
      const q = (t * 0.5 + x * 0.013) % 1, d = h + (6 + 34 * q) * u, r = 1.6 * (1 - q) * u; ctx.moveTo(x + r, d); ctx.arc(x, d, r, 0, TAU);
    }
    ctx.fill();
  }

  function drawRain(k) {
    const lv = stormLevel();
    if (!water.surface || (lv <= 0 && !ripples.length)) return;
    for (let i = 0; i < 3; i++) if (Math.random() < lv) ripples.push({ x: Math.random() * W, r: 1, a: 0.6 });
    ctx.strokeStyle = "rgba(255,255,255,0.5)"; ctx.lineWidth = u;
    ripples = ripples.filter(p => {
      p.r += 0.4 * u * k; p.a -= 0.02 * k;
      if (p.a <= 0) return false;
      ctx.globalAlpha = p.a;
      ctx.beginPath(); ctx.ellipse(p.x, waveY(p.x) + 2 * u, p.r * 2, p.r * 0.5, 0, 0, TAU); ctx.stroke();
      return true;
    });
    ctx.globalAlpha = 1;
  }

  function drawMoon() {
    const m = scene.moon;
    if (!water.surface || night < 0.05) return;
    const r = 16 * u, x = m.x + Math.sin(t * 0.8) * 2 * u, y = waveY(m.x) + 34 * u;
    ctx.save();
    ctx.globalAlpha = night * 0.85;
    ctx.fillStyle = "#f4f0dc";
    ctx.translate(x, y);
    ctx.beginPath();
    if (m.phase >= 0.97) ctx.arc(0, 0, r, 0, TAU);
    else {
      ctx.arc(0, 0, r, -Math.PI / 2, Math.PI / 2);
      ctx.ellipse(0, 0, Math.max(0.01, r * Math.abs(1 - 2 * m.phase)), r, 0, Math.PI / 2, -Math.PI / 2, m.phase < 0.5);
    }
    ctx.fill();
    ctx.restore();
  }

  let abyssShade = null; // the dark of the abyss, drawn once per scene and screen size
  function drawAbyss(k) {
    const c = scene.canyon;
    if (!c) return;
    const xa = c.side > 0 ? c.x0 : 0, xb = c.side > 0 ? W : c.x0;
    // darker towards the bottom, and fading out sideways at the cliff edge, so there is no straight seam in the water
    if (!abyssShade || abyssShade.key !== `${c.x0},${c.side},${W},${H}`) {
      const feather = Math.min(90 * u, (xb - xa) * 0.5);
      const cv = document.createElement("canvas");
      cv.width = Math.max(1, Math.ceil(xb - xa + feather)); cv.height = Math.max(1, Math.ceil(H * 0.55));
      const g2 = cv.getContext("2d");
      const v = g2.createLinearGradient(0, 0, 0, cv.height);
      v.addColorStop(0, "rgba(0,4,12,0)");
      v.addColorStop(1, "rgba(0,4,12,0.8)");
      g2.fillStyle = v; g2.fillRect(0, 0, cv.width, cv.height);
      // the edge lies at x = feather (cliff on the left of the abyss) or at width - feather (cliff on the right)
      const edge = c.side > 0 ? feather : cv.width - feather;
      const h = g2.createLinearGradient(edge - feather, 0, edge + feather, 0);
      h.addColorStop(0, c.side > 0 ? "rgba(0,0,0,0)" : "#000");
      h.addColorStop(1, c.side > 0 ? "#000" : "rgba(0,0,0,0)");
      g2.globalCompositeOperation = "destination-in";
      g2.fillStyle = h; g2.fillRect(0, 0, cv.width, cv.height);
      abyssShade = { key: `${c.x0},${c.side},${W},${H}`, cv, x: c.side > 0 ? xa - feather : xa };
    }
    ctx.drawImage(abyssShade.cv, abyssShade.x, H * 0.45);
    if (Math.random() < 0.04 * k) abyssGlows.push({ x: xa + Math.random() * (xb - xa), y: H + 10, vy: -(0.2 + Math.random() * 0.3) * u, life: 0, col: Math.random() < 0.5 ? "120,240,255" : "200,140,255", r: (1.5 + Math.random() * 2) * u });
  }

  // ---- flying fish --------------------------------------------------------
  // A small group races along just under the surface, then leaps out and glides on its big fins before diving back in.
  function splash(x) {
    for (let n = 0; n < 2; n++) ripples.push({ x: x + (n - 0.5) * 6 * u, r: 1, a: 0.7 });
    for (let n = 0; n < 5; n++) bubbles.push({ x: x + (Math.random() - 0.5) * 8 * u, y: waveY(x) + (4 + Math.random() * 8) * u, r: (1 + Math.random() * 2) * u, ph: Math.random() * TAU });
  }

  function updateAndDrawFlyers(k, dtSec) {
    const F = scene.flyers;
    if (!F || !F.enabled || !water.surface) return;
    if (!F.fish.length) {
      F.timer -= dtSec;
      if (F.timer > 0) return;
      F.timer = 25 + Math.random() * 30;
      const dir = Math.random() < 0.5 ? 1 : -1, n = 2 + Math.floor(Math.random() * 4);
      for (let i = 0; i < n; i++) {
        const f = { dir, vx: (2.6 + Math.random()) * u, vy: 0, air: false, launched: false, ph: Math.random() * TAU, s: (12 + Math.random() * 4) * u, depth: (25 + Math.random() * 35) * u };
        f.x = dir > 0 ? -40 * u - i * 34 * u : W + 40 * u + i * 34 * u;
        f.y = waveY(f.x) + f.depth;
        f.launchX = W * (0.15 + Math.random() * 0.7);
        maybeShiny("flyingfish", f, f.s * 0.7, () => [f.x, f.y], () => F.fish.includes(f));
        F.fish.push(f);
      }
      watch("flyingfish", () => F.fish.map(f => [f.x, f.y]), 12 * u);
      return;
    }
    for (let i = F.fish.length - 1; i >= 0; i--) {
      const f = F.fish[i];
      f.ph += 0.45 * k;
      f.x += f.dir * f.vx * k;
      const surf = waveY(f.x);
      if (!f.launched && (f.dir > 0 ? f.x > f.launchX : f.x < f.launchX)) { f.launched = true; f.vy = -(2.4 + Math.random() * 0.8) * u; }
      if (f.air) {
        f.vy += 0.045 * u * k; // the wide fins turn the fall into a glide
        f.y += f.vy * k;
        if (f.y > surf) { f.air = false; splash(f.x); f.vy = 1.2 * u; }
      } else if (f.launched && f.vy < 0) {
        f.y += f.vy * k;
        if (f.y < surf) { f.air = true; splash(f.x); }
      } else {
        f.vy *= Math.pow(0.95, k);
        f.y += f.vy * k + (surf + f.depth - f.y) * 0.02 * k;
        if (!f.launched) f.y = Math.max(f.y, surf + f.s * 0.6);
      }
      shinyDraw(f, () => drawFlyingFish(f));
      if (f.x < -80 * u || f.x > W + 80 * u) {
        if (f.shiny && f.launched && !f.air) { f.dir = f.x < 0 ? 1 : -1; f.launched = false; f.vy = 0; f.launchX = W * (0.15 + Math.random() * 0.7); }
        else if (f.launched) F.fish.splice(i, 1);
      }
    }
  }

  function drawFlyingFish(f) {
    const L = f.s, body = sh("#4f86c6"), back = sh("#24466e"), belly = sh("#dfe8ef");
    ctx.save();
    ctx.translate(f.x, f.y);
    ctx.scale(faceOf(f), 1);
    // the angle and the wings follow the moment it leaves or enters the water, instead of jumping along
    const aim = Math.atan2(f.vy, f.vx), wide = f.air ? 1 : 0.25;
    f.aim = f.aim === undefined ? aim : f.aim + (aim - f.aim) * Math.min(1, 0.25 * frameK);
    f.wide = f.wide === undefined ? wide : f.wide + (wide - f.wide) * Math.min(1, 0.2 * frameK);
    ctx.rotate(f.aim);
    // the big pectoral fins: spread wide in the air, folded along the body in the water
    const spread = f.wide;
    ctx.fillStyle = sca("#bedcf5", 0.55);
    ctx.strokeStyle = sca("#78aad7", 0.8); ctx.lineWidth = Math.max(0.6, L * 0.03);
    ctx.beginPath();
    ctx.moveTo(L * 0.25, -L * 0.05);
    ctx.quadraticCurveTo(-L * 0.2, -L * (0.25 + 0.75 * spread), -L * 0.75, -L * (0.1 + 0.55 * spread));
    ctx.quadraticCurveTo(-L * 0.3, -L * 0.1, L * 0.05, L * 0.02);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = back;
    ctx.save(); ctx.translate(-L * 0.8, 0); ctx.rotate(Math.sin(f.ph) * (f.air ? 0.1 : 0.35));
    ctx.beginPath(); ctx.moveTo(L * 0.05, 0); ctx.lineTo(-L * 0.45, -L * 0.25); ctx.lineTo(-L * 0.25, 0); ctx.lineTo(-L * 0.55, L * 0.35); ctx.closePath(); ctx.fill();
    ctx.restore();
    ctx.fillStyle = body;
    ctx.beginPath(); ctx.ellipse(0, 0, L, L * 0.2, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = belly;
    ctx.beginPath(); ctx.ellipse(L * 0.05, L * 0.08, L * 0.85, L * 0.08, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = back;
    ctx.beginPath(); ctx.ellipse(-L * 0.05, -L * 0.1, L * 0.8, L * 0.06, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = "#0e1a26";
    ctx.beginPath(); ctx.arc(L * 0.72, -L * 0.03, Math.max(0.8, L * 0.06), 0, TAU); ctx.fill();
    ctx.restore();
  }

  // ---- the diver ---------------------------------------------------------
  function keepDiverInWater(d) {
    d.x = Math.max(10, Math.min(W - 10, d.x));
    const top = water.surface ? waveY(d.x) + 30 * u : scene.cave ? roofY(d.x) + 30 * u : 20 * u;
    d.y = Math.max(top, Math.min(Math.min(sandY(d.x), H) - 25 * u, d.y));
  }

  function updateAndDrawDiver(k) {
    if (!diverMode) return;
    const d = diver;
    const kx = keys.ArrowRight - keys.ArrowLeft, ky = keys.ArrowDown - keys.ArrowUp;
    const tx = kx || ky ? d.x + kx * 120 * u : pointer.active ? pointer.x : d.x;
    const ty = kx || ky ? d.y + ky * 120 * u : pointer.active ? pointer.y : d.y;
    const dx = tx - d.x, dy = ty - d.y, dist = Math.hypot(dx, dy);
    const want = Math.min(2.2 * u, dist * 0.03);
    if (d.still) d.vx = d.vy = 0; // S: it hangs still and only turns, with its lamp, towards the mouse
    else if (dist > 4) { d.vx += (dx / dist * want - d.vx) * 0.06 * k; d.vy += (dy / dist * want - d.vy) * 0.06 * k; }
    else { d.vx *= 0.9; d.vy *= 0.9; }
    d.x += d.vx * k; d.y += d.vy * k + (d.still ? 0 : Math.sin(t * 0.8) * 0.05 * u);
    keepDiverInWater(d);
    const speed = Math.hypot(d.vx, d.vy);
    // the diver turns smoothly towards where it swims, all the way round; when it stops it levels out again
    const look = pointer.active && Math.hypot(pointer.x - d.x, pointer.y - d.y) > 8 * u;
    const target = d.still ? (look ? Math.atan2(pointer.y - d.y, pointer.x - d.x) : d.heading) : speed > 0.25 * u ? Math.atan2(d.vy, d.vx) : (Math.cos(d.heading) >= 0 ? 0 : Math.PI);
    const turn = Math.atan2(Math.sin(target - d.heading), Math.cos(target - d.heading));
    d.heading += turn * Math.min(1, (d.still ? 0.16 : speed > 0.25 * u ? 0.09 : 0.03) * k);
    d.face = Math.cos(d.heading) >= 0 ? 1 : -1;
    // when it turns past straight up or down it rolls over, so its tank stays on top
    d.roll += (d.face - d.roll) * Math.min(1, 0.1 * k);
    d.kick += (0.08 + speed * 0.08 / u) * k;
    d.bub -= k / 60;
    if (d.bub <= 0) {
      d.bub = 2.5 + Math.random();
      for (let i = 0; i < 5; i++) bubbles.push({ x: d.x + Math.cos(d.heading) * 14 * u, y: d.y + Math.sin(d.heading) * 14 * u - 10 * u - i * 5 * u, r: (1.5 + Math.random() * 2.5) * u, ph: Math.random() * TAU });
      sfxBubble();
    }
    if (sandY(d.x) - d.y < 40 * u && speed > 0.5 * u && Math.random() < 0.2 * k) puff(d.x - d.face * 20 * u, sandY(d.x) + 4 * u, 1);

    const L = DIVER_L * u;
    if (rewards.has("s40") && !reduceMotion) {
      // a trail of twinkling stars that stay behind and slowly fade
      d.trailT = (d.trailT || 0) - k;
      if (!d.trail) d.trail = [];
      if (d.trailT <= 0) { d.trailT = 4; d.trail.push({ x: d.x - Math.cos(d.heading) * 26 * u, y: d.y - Math.sin(d.heading) * 26 * u + (Math.random() - 0.5) * 10 * u, a: 1, ph: Math.random() * TAU }); }
      ctx.globalCompositeOperation = "lighter";
      d.trail = d.trail.filter(p => {
        p.a -= 0.012 * k; p.y -= 0.1 * u * k;
        if (p.a <= 0) return false;
        const tw = 0.6 + 0.4 * Math.sin(t * 6 + p.ph);
        star(p.x, p.y, (2.5 + 4.5 * p.a) * u * tw, `rgba(255,236,160,${p.a})`);
        return true;
      });
      ctx.globalCompositeOperation = "source-over";
    }
    // a soft circle of light around the diver, so it stays easy to find in dark water
    const halo = ctx.createRadialGradient(d.x, d.y, L * 0.1, d.x, d.y, L * 0.75);
    halo.addColorStop(0, "rgba(255,246,208,0.16)"); halo.addColorStop(1, "rgba(255,246,208,0)");
    ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(d.x, d.y, L * 0.75, 0, TAU); ctx.fill();
    ctx.save();
    ctx.translate(d.x, d.y);
    ctx.rotate(d.heading);
    ctx.scale(1, Math.abs(d.roll) < 0.08 ? 0.08 * Math.sign(d.roll || 1) : d.roll);
    const gold = rewards.has("sall");  // Shining legend: golden fins and a golden tank
    drawDiverBody(L, d.kick, { suit: "#1d2228", fin: gold ? "#f2d060" : sh("#2f6fe0"), tank: gold ? "#fff0b8" : sh("#e8b52a", -0.1), gear: "#4a4a4a", mask: "rgba(170,220,240,0.85)", lamp: "#fff6d0" });
    ctx.restore();
  }

  // The diver's length in u: the one figure you play, so a little bigger than the fish around it
  const DIVER_L = 66;
  // The diver seen from the side, facing right, in local coordinates where L is its length.
  // c holds the colours, so the ghost diver can be drawn with exactly the same shape.
  function drawDiverBody(L, kick, c) {
    const suit = c.suit;
    for (const off of [0, 1]) {
      ctx.save();
      ctx.translate(-L * 0.25, off ? L * 0.04 : -L * 0.02);
      ctx.rotate(Math.sin(kick + off * Math.PI) * 0.35);
      ctx.fillStyle = suit; ctx.fillRect(-L * 0.35, -L * 0.035, L * 0.35, L * 0.07);
      ctx.fillStyle = c.fin;
      ctx.beginPath(); ctx.moveTo(-L * 0.33, -L * 0.04); ctx.lineTo(-L * 0.6, -L * 0.09); ctx.lineTo(-L * 0.6, L * 0.06); ctx.lineTo(-L * 0.33, L * 0.04); ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = c.tank;
    ctx.beginPath(); ctx.roundRect(-L * 0.2, -L * 0.13, L * 0.36, L * 0.08, L * 0.04); ctx.fill();
    ctx.fillStyle = suit;
    ctx.beginPath(); ctx.ellipse(0, 0, L * 0.27, L * 0.07, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = suit; ctx.lineWidth = L * 0.05; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(L * 0.15, L * 0.02); ctx.lineTo(L * 0.32, L * 0.06); ctx.stroke();
    ctx.fillStyle = c.gear; ctx.fillRect(L * 0.3, L * 0.035, L * 0.1, L * 0.045);
    ctx.fillStyle = suit;
    ctx.beginPath(); ctx.arc(L * 0.33, -L * 0.03, L * 0.07, 0, TAU); ctx.fill();
    // the mask; a ghost has a dark, empty mask instead of glass
    ctx.save();
    if (c.hollow) ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = c.mask;
    ctx.beginPath(); ctx.ellipse(L * 0.38, -L * 0.04, L * 0.035, L * 0.03, 0, 0, TAU); ctx.fill();
    ctx.restore();
    // the lamp on the helmet; its beam is drawn with the other lights
    if (c.lamp) { ctx.fillStyle = c.lamp; ctx.beginPath(); ctx.arc(L * 0.37, -L * 0.1, L * 0.02, 0, TAU); ctx.fill(); }
  }

  // ---- hidden seahorses, the treasure map and digging --------------------
  function drawHidden(k) {
    for (const h of scene.hidden) {
      // on the scenery of this water (14-decor.js), or on a stalk of the leafy plant
      const kp = h.perch || scene.kelpBack[h.k];
      if (!kp || !(h.perch || kp.pts)) continue;
      const p = h.perch ? kp.at() : kp.pts[Math.min(h.seg, kp.pts.length - 1)];
      h.x = p[0] + 4 * u * h.dir; h.y = p[1];
      if (h.found) glow(h.x, h.y - 2 * u, 24 * u, "255,214,110", 0.3 + 0.1 * Math.sin(t * 1.7 + h.k));
      ctx.globalAlpha = h.found ? 1 : 0.8;
      drawSeahorse({ px: h.x, py: h.y, s: 10 * u, dir: h.dir, ph: h.k, color: h.found ? "#f2b134" : kp.color });
      ctx.globalAlpha = 1;
      // after 40 seconds an unfound seahorse gives a small twinkle now and then, as a hint
      if (!h.found && t - (scene.taskT0 || 0) > 40) {
        const tw = Math.sin(t * 1.3 + h.k * 2.1);
        if (tw > 0.9) {
          const a = (tw - 0.9) * 10;
          ctx.fillStyle = `rgba(255,245,200,${0.9 * a})`;
          const sx = h.x + 7 * u, sy = h.y - 12 * u, r = (2 + 3 * a) * u;
          ctx.beginPath();
          ctx.moveTo(sx, sy - r); ctx.lineTo(sx + r * 0.25, sy - r * 0.25); ctx.lineTo(sx + r, sy); ctx.lineTo(sx + r * 0.25, sy + r * 0.25);
          ctx.lineTo(sx, sy + r); ctx.lineTo(sx - r * 0.25, sy + r * 0.25); ctx.lineTo(sx - r, sy); ctx.lineTo(sx - r * 0.25, sy - r * 0.25);
          ctx.fill();
        }
      }
      if (h.flash > 0) {
        h.flash -= 0.02 * k;
        // a soft burst of golden light, with sparks flying out of it
        const f = Math.max(0, h.flash), out = 1 - f * f, R = (10 + out * 36) * u, hy = h.y - 5 * u;
        glow(h.x, hy, R * 1.7, "255,214,110", 0.75 * f);
        ctx.strokeStyle = `rgba(255,236,170,${(0.55 * f).toFixed(3)})`; ctx.lineWidth = 1.4 * u * (0.4 + f);
        ctx.beginPath(); ctx.arc(h.x, hy, R, 0, TAU); ctx.stroke();
        for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + h.k, d = R * (i % 2 ? 1.25 : 0.8); star(h.x + Math.cos(a) * d, hy + Math.sin(a) * d, (i % 2 ? 4 : 2.8) * u * Math.min(1, f * 1.6), `rgba(255,246,210,${(0.95 * f).toFixed(3)})`); }
      }
    }
  }

  function computeLight() {
    const cyc = (t / 160 + scene.dayOffset + 1) % 1;
    day = Math.min(1, Math.max(0, (0.5 + 0.5 * Math.cos(cyc * TAU) - 0.25) / 0.5));
    night = 1 - day;
  }

  function updateClock() {
    computeLight();
    const part = day > 0.8 ? L("dag", "day") : night > 0.8 ? L("nacht", "night") : L("schemer", "dusk");
    const SEASON = { lente: ["lente", "spring"], zomer: ["zomer", "summer"], herfst: ["herfst", "autumn"], winter: ["winter", "winter"] }[scene.season] || ["zomer", "summer"];
    clockEl.textContent = `${part} · ${L(SEASON[0], SEASON[1])}${tideLabel()}`;
  }

  function drawTreasureMound() {
    const T = scene.treasure;
    if (!T || T.dug) return;
    const y = sandY(T.x) + 7 * u;
    ctx.fillStyle = water.sand[0];
    ctx.beginPath(); ctx.ellipse(T.x, y, 16 * u, 5 * u, 0, Math.PI, TAU); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.12)";
    ctx.beginPath(); ctx.ellipse(T.x - 4 * u, y - 3 * u, 6 * u, 1.5 * u, 0, 0, TAU); ctx.fill();
  }

  function dig() {
    const T = scene.treasure;
    T.dug = true;
    puff(T.x, sandY(T.x) + 4 * u, 30);
    sfxDig();
    buzz(70);
    const g = { kind: "chest", x: T.x, w: 90 * u, s: 40 * u, mimic: Math.random() < 0.5, dug: true, rise: 0, sparkles: Array.from({ length: 6 }, () => [Math.random() * 2 - 1, -0.6 - Math.random(), Math.random() * TAU]) };
    scene.ground.push(g);
    seen("chest");
    seen("treasure");
  }

  function drawMap(k) {
    if (mapT <= 0) return;
    mapT -= k / 60;
    const S = scene, a = Math.max(0, Math.min(1, mapT * 2, (8 - mapT) * 3));
    const mw = Math.min(W * 0.86, 440 * u), mh = mw * 0.62, mx = (W - mw) / 2, my = (H - mh) / 2 - H * 0.05;
    ctx.save();
    ctx.globalAlpha = a;
    ctx.translate(mx, my);
    ctx.rotate(-0.02);
    ctx.fillStyle = "#e6d6a8";
    ctx.beginPath(); ctx.roundRect(0, 0, mw, mh, 6 * u); ctx.fill();
    ctx.strokeStyle = "rgba(110,70,30,0.6)"; ctx.lineWidth = 3 * u; ctx.stroke();
    ctx.fillStyle = "rgba(120,80,30,0.12)";
    for (let i = 0; i < 12; i++) { ctx.beginPath(); ctx.arc(((i * 53) % 100) / 100 * mw, ((i * 31) % 100) / 100 * mh, (6 + (i % 4) * 5) * u, 0, TAU); ctx.fill(); }
    ctx.fillStyle = "#5a3a1a";
    ctx.font = `600 ${Math.round(24 * u)}px Caveat, "Segoe Print", cursive`;
    ctx.textBaseline = "top";
    ctx.fillText(L("Hier ligt de schat", "The treasure is here"), 16 * u, 10 * u);
    const fy = mh * 0.68, base = H * (1 - S.sand.frac), toMap = x => 16 * u + (x / W) * (mw - 32 * u);
    const floor = x => Math.min(mh - 8 * u, fy + (sandY(x) - base) * 0.4);
    ctx.strokeStyle = "#7a5a30"; ctx.lineWidth = 2 * u;
    ctx.beginPath();
    for (let i = 0; i <= 40; i++) { const x = (i / 40) * W; i ? ctx.lineTo(toMap(x), floor(x)) : ctx.moveTo(toMap(x), floor(x)); }
    ctx.stroke();
    ctx.fillStyle = "#7a5a30";
    for (const g of S.ground) {
      const px = toMap(g.x), py = floor(g.x);
      if (g.kind === "wreck") {
        ctx.beginPath(); ctx.moveTo(px - 12 * u, py - 4 * u); ctx.lineTo(px + 12 * u, py - 4 * u); ctx.lineTo(px + 8 * u, py); ctx.lineTo(px - 8 * u, py); ctx.fill();
        ctx.fillRect(px - 0.75 * u, py - 16 * u, 1.5 * u, 12 * u);
      } else {
        ctx.beginPath(); ctx.moveTo(px - 5 * u, py); ctx.lineTo(px, py - 8 * u); ctx.lineTo(px + 5 * u, py); ctx.fill();
      }
    }
    if (S.treasure) {
      const px = toMap(S.treasure.x), py = floor(S.treasure.x) - 6 * u;
      ctx.setLineDash([3 * u, 4 * u]);
      ctx.strokeStyle = "rgba(122,90,48,0.8)"; ctx.lineWidth = 1.5 * u;
      ctx.beginPath(); ctx.moveTo(30 * u, 44 * u); ctx.quadraticCurveTo(mw * 0.5, mh * 0.2, px, py - 8 * u); ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = "#b3261e"; ctx.lineWidth = 3 * u;
      ctx.beginPath(); ctx.moveTo(px - 6 * u, py - 6 * u); ctx.lineTo(px + 6 * u, py + 6 * u); ctx.moveTo(px + 6 * u, py - 6 * u); ctx.lineTo(px - 6 * u, py + 6 * u); ctx.stroke();
    }
    ctx.strokeStyle = "#7a5a30"; ctx.lineWidth = 1.5 * u;
    ctx.beginPath(); ctx.arc(mw - 30 * u, 30 * u, 14 * u, 0, TAU); ctx.moveTo(mw - 30 * u, 12 * u); ctx.lineTo(mw - 30 * u, 48 * u); ctx.moveTo(mw - 48 * u, 30 * u); ctx.lineTo(mw - 12 * u, 30 * u); ctx.stroke();
    ctx.font = `600 ${Math.round(14 * u)}px Caveat, cursive`;
    ctx.fillText("N", mw - 34 * u, 46 * u);
    ctx.font = `${Math.round(10 * u)}px "DM Mono", monospace`;
    ctx.fillStyle = "rgba(90,58,26,0.7)";
    ctx.fillText(L("tik op het kruisje in het zand om te graven", "tap the cross in the sand to dig"), 16 * u, mh - 18 * u);
    ctx.restore();
  }


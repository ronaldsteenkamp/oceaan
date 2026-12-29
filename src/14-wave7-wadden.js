  // ---- the seventh round: the Wadden Sea ---------------------------------------------------
  // Four animals of the tidal flats. They roll from their own random stream (stream: true in the table at the end),
  // so the oceans that already existed stay exactly the same.

  // A lugworm: you hardly ever see the worm itself. You see its coiled cast of sand on one side and the little
  // funnel where it sucks sand in on the other. Now and then its tail pokes out of the cast to drop a new coil;
  // when the diver comes close it stays down.
  function drawLugworm(f) {
    const s = f.s;
    if (f.show === undefined) { f.show = 0; f.wait = 2 + (f.ph % 6); }
    if (near(f.x, f.cy - s * 0.2, 120 * u) > 0) { f.show = Math.max(0, f.show - 0.08 * frameK); f.wait = 4; }
    else if ((f.wait -= frameK / 60) <= 0) {
      f.show = Math.min(1, f.show + 0.02 * frameK);
      if (f.wait < -3) { f.wait = 6 + Math.random() * 8; }
    } else f.show = Math.max(0, f.show - 0.03 * frameK);
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100);
    // the funnel: a shallow dip in the sand
    ctx.fillStyle = sh("#6a5e48"); ctx.beginPath(); ctx.ellipse(-32, 1, 13, 3.4, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = sh("#8a7c60"); ctx.beginPath(); ctx.ellipse(-32, 0, 7, 1.8, 0, 0, TAU); ctx.fill();
    // the cast: a little cone of sand that coils round and round as it piles up, like a heap of spaghetti
    const coil = () => {
      ctx.beginPath();
      for (let i = 0; i <= 90; i++) {
        const t = i / 90, a = t * TAU * 4.2, r = 15 * (1 - t * 0.75);
        const x = 20 + Math.cos(a) * r, y = -2 - t * 13 + Math.sin(a) * r * 0.28;
        if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y);
      }
    };
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.strokeStyle = sh("#8a7c60"); ctx.lineWidth = 6.4; coil(); ctx.stroke();
    ctx.strokeStyle = sh("#b4a688"); ctx.lineWidth = 4; coil(); ctx.stroke();
    ctx.strokeStyle = sh("#d2c6a8"); ctx.lineWidth = 1.2; ctx.translate(0, -1.1); coil(); ctx.stroke(); ctx.translate(0, 1.1);
    // the tail end of the worm, ringed and reddish, wriggling out of the top of the cast
    if (f.show > 0.02) {
      const h = 14 * f.show, sway = Math.sin(f.ph * 3) * 3 * f.show;
      ctx.strokeStyle = sh("#a8505a"); ctx.lineWidth = 4.2;
      ctx.beginPath(); ctx.moveTo(20, -15); ctx.quadraticCurveTo(20 + sway, -15 - h * 0.6, 22 + sway * 1.4, -15 - h); ctx.stroke();
      ctx.strokeStyle = sh("#7a3040"); ctx.lineWidth = 0.9;
      ctx.lineCap = "butt"; // rings square across the worm, wherever it bends
      for (let i = 1; i <= 3; i++) {
        const t = i / 4, r = 1 - t, x = r * r * 20 + 2 * r * t * (20 + sway) + t * t * (22 + sway * 1.4), y = -15 - h * (2 * r * t * 0.6 + t * t);
        const dx = 2 * r * sway + 2 * t * (2 + sway * 0.4), dy = -h * (2 * r * 0.6 + 2 * t * 0.4), l = Math.hypot(dx, dy) || 1;
        ctx.beginPath(); ctx.moveTo(x + dy / l * 2, y - dx / l * 2); ctx.lineTo(x - dy / l * 2, y + dx / l * 2); ctx.stroke();
      }
    }
    ctx.restore();
  }

  // A cockle: a ribbed, heart-shaped shell half dug into the sand, with two short siphons that breathe and filter
  // the water. When the diver comes close it pulls them in.
  const COCKLE_SHELL = "M -22 0 C -23 -14 -12 -25 0 -25 C 12 -25 23 -14 22 0 Z";
  function drawCockle(f) {
    const s = f.s;
    if (f.open === undefined) { f.open = 1; f.shut = 0; }
    if (near(f.x, f.cy - s * 0.2, 100 * u) > 0) { if (f.open > 0.5) sfxPlip(); f.open = Math.max(0, f.open - 0.3 * frameK); f.shut = 2; }
    else if ((f.shut -= frameK / 60) <= 0) f.open = Math.min(1, f.open + 0.015 * frameK);
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100);
    // the siphons first, so the shell is in front of them
    if (f.open > 0.03) {
      for (const [x, lean] of [[-5, -0.2], [5, 0.15]]) {
        const h = (9 + Math.sin(f.ph * 1.5 + x) * 1.2) * f.open;
        ctx.save(); ctx.translate(x, -20); ctx.rotate(lean);
        ctx.fillStyle = sh("#d8c8a8"); ctx.fillRect(-2.6, -h, 5.2, h + 2);
        ctx.fillStyle = sh("#a89070"); ctx.beginPath(); ctx.ellipse(0, -h, 2.8, 1.2, 0, 0, TAU); ctx.fill();
        ctx.restore();
      }
    }
    fillWith(P(COCKLE_SHELL), sh("#e8dcc0"));
    // the ribs fan out from the top of the shell (the hinge), and growth rings run round it
    ctx.save(); ctx.clip(P(COCKLE_SHELL));
    ctx.strokeStyle = sh("#b8a07a"); ctx.lineWidth = 1.5;
    ctx.beginPath(); for (let i = -7; i <= 7; i++) { ctx.moveTo(0, -27); ctx.lineTo(i * 3.6, 2); } ctx.stroke();
    ctx.strokeStyle = sh("#c8b490"); ctx.lineWidth = 1.1;
    ctx.beginPath(); for (const r of [12, 20]) { ctx.moveTo(-r, -27); ctx.ellipse(0, -27, r, r * 0.95, 0, Math.PI, 0, true); } ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = sh("#a89070"); ctx.lineWidth = 0.8; ctx.stroke(P(COCKLE_SHELL));
    ctx.restore();
  }

  // A brown shrimp: sand-coloured and almost see-through, with speckles, long feelers and a tail fan. It glides
  // just over the sand; when the diver comes close it flicks its tail and darts off.
  const SHRIMP_HEAD = "M 43 -7 C 38 -12 26 -14 12 -13 C 6 -12 2 -8 2 -3 C 3 2 8 4 16 4 C 28 4 38 0 43 -7 Z";
  const SHRIMP_FAN = "M 4 -1.7 C -4 -4 -10 -8 -15 -9 C -18 -5 -18 5 -15 9 C -10 8 -4 4 4 1.7 Z";
  function drawShrimp(f) {
    const s = f.s;
    // scared it claps its tail under its body: quick beats that die away
    const flap = f.flick > 0 ? Math.sin(Math.min(1, f.flick * 3 % 1) * Math.PI) * Math.min(1, f.flick * 1.5) : 0;
    sandShadow(f, s * 0.28);
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100); ctx.rotate(Math.sin(f.ph * 0.9) * 0.05);
    const body = sh("#c8bca0"), dark = sh("#7a6a50");
    // the tail part: a chain of segments that arches up behind the head and bends down towards the fan
    const bend = 0.27 + Math.sin(f.ph * 1.8) * 0.035 + flap * 0.42, pts = [[12, -4]];
    let a = Math.PI + 0.42;
    for (let i = 0; i < 6; i++) { const p = pts[i]; pts.push([p[0] + Math.cos(a) * 8.6, p[1] + Math.sin(a) * 8.6]); a -= bend * (i ? 1 : 0.6); }
    // swimming legs under the tail, walking legs under the chest, all in a wave from back to front
    ctx.strokeStyle = dark; ctx.lineWidth = 1.2; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath();
    for (let i = 1; i < 5; i++) { const p = pts[i], w = Math.sin(f.ph * 6 + i * 0.9) * 2.6; ctx.moveTo(p[0], p[1] + 3); ctx.lineTo(p[0] - 1 + w, p[1] + 12 - i); }
    for (let i = 0; i < 4; i++) { const x = 28 - i * 6, w = Math.sin(f.ph * 4 + i * 1.3) * 2; ctx.moveTo(x, 2); ctx.lineTo(x + 3 + w * 0.4, 7); ctx.lineTo(x - 1 + w, 12.5); }
    ctx.stroke();
    taperPath(pts, [8, 8.2, 8, 7.2, 6, 4.6, 3.2], 2); ctx.fillStyle = body; ctx.fill();
    ctx.save(); ctx.clip(); ctx.strokeStyle = dark; ctx.lineWidth = 0.9; ctx.beginPath();
    for (let i = 1; i < 6; i++) { const p = pts[i], q = pts[i + 1], dx = q[0] - p[0], dy = q[1] - p[1], n = 1.1; ctx.moveTo(p[0] - dy * n, p[1] + dx * n); ctx.quadraticCurveTo(p[0] + dx * 0.35, p[1] + dy * 0.35, p[0] + dy * n, p[1] - dx * n); }
    ctx.stroke(); ctx.restore();
    const end = pts[6], tail = a + bend - Math.PI;
    ctx.save(); ctx.translate(end[0], end[1]); ctx.rotate(tail); fillWith(P(SHRIMP_FAN), dark); ctx.restore();
    fillWith(P(SHRIMP_HEAD), body);
    ctx.fillStyle = dark; ctx.beginPath(); for (const [x, y] of [[8, -7], [16, -9], [14, -2], [23, -5], [30, -3]]) { ctx.moveTo(x + 1.1, y); ctx.arc(x, y, 1.1, 0, TAU); }
    for (const [i, q] of [[2, -3], [3, 2], [4, -2]]) { ctx.moveTo(pts[i][0] + 1.1, pts[i][1] + q); ctx.arc(pts[i][0], pts[i][1] + q, 1.1, 0, TAU); }
    ctx.fill();
    // two long feelers that sweep forward, folded back when it shoots away, and the eyes on top of the head
    ctx.strokeStyle = sh("#a8987a"); ctx.lineWidth = 0.9;
    ctx.beginPath(); for (const [b, q] of [[0, 0.6], [1, -0.4]]) { ctx.moveTo(41, -8); ctx.quadraticCurveTo(58, -18 + b * 6, 74 + Math.sin(f.ph * 1.5 + q) * 4, -9 + b * 10); } ctx.stroke();
    ctx.fillStyle = "#1a1a1a"; ctx.beginPath(); ctx.arc(35, -11.5, 2.4, 0, TAU); ctx.moveTo(33, -12.5); ctx.arc(31, -12.5, 2, 0, TAU); ctx.fill();
    ctx.restore();
  }
  function dartShrimp(f, F, k) {
    const scared = near(f.x, f.cy || 0, 100 * u) > 0;
    f.flick = scared && !f.fled ? 1 : Math.max(0, (f.flick || 0) - 0.022 * k); f.fled = scared;
    if (scared) f.tx = Math.max(30 * u, Math.min(W - 30 * u, f.x + (Math.sign(f.x - nearX) || 1) * 140 * u));
  }

  // A common eider, a drake: a white back and breast, a black belly and cap, a pale green nape and a long sloping
  // bill. It floats on the swell and now and then dives down for cockles, which it swallows whole.
  // (drawn like the pelican: a body that floats low, and a separate rounded head on a short neck)
  const EID_BODY = "M -42 -4 C -40 -17 -20 -22 2 -20 C 14 -19 22 -16 26 -10 C 30 -3 24 3 4 5 C -16 6 -36 5 -42 -4 Z";
  const EID_HEAD = "M 12 -16 C 15 -25 20 -33 26 -37 C 30 -41 37 -42 41 -39 C 44 -37 45 -33 44 -30 C 41 -27 36 -24 33 -18 C 30 -12 20 -11 12 -16 Z";
  const EID_BILL = "M 41 -38 C 47 -36 54 -31 58 -26 C 52 -25 47 -26 43 -29 Z";
  // the same parts stretched out under water
  const EID_DIVE = "M -42 -1 C -34 -9 -18 -12 2 -12 C 16 -12 26 -10 32 -4 C 32 4 22 10 4 11 C -16 11 -34 6 -42 -1 Z";
  const EID_HEAD2 = "M 14 -9 C 20 -12 26 -13 32 -13 C 38 -15.5 45 -14 49 -10 C 51 -7 51 -3 49 0 C 44 4 36 6 29 6 C 20 7 14 2 14 -9 Z";
  const EID_BILL2 = "M 47 -11 C 53 -9 61 -5 65 0 C 59 2 53 2 48 0 Z";
  function drawEider(f) {
    const s = f.s;
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100);
    const white = sh("#f2efe6"), black = sh("#1a1c20"), green = sh("#a8d0a0"), bill = sh("#9aa88a");
    const q = diveShape(f), sink = sinkOf(f), body = mixP(EID_BODY, EID_DIVE, q), web = P("M -3 0 L 3 0 L 6 11 L -6 11 Z");
    ctx.rotate(((f.diveDir || 0) * 0.45 + Math.sin(f.ph) * 0.08) * q);
    // the feet paddle below it, and kick behind it when it dives
    ctx.save(); ctx.translate(-6 - 32 * q, 3 - 3 * q); ctx.rotate(Math.PI / 2 * q + Math.sin(f.ph * (2 + 4 * q)) * (0.5 - 0.15 * q)); fillWith(web, sh("#8a8a6a")); sinkVeil(web, Math.max(q, 0.25), 20, 0, 0, 0); ctx.restore();
    const wing = lag => { ctx.save(); ctx.translate(8, -6); ctx.rotate(-0.15 + Math.sin(f.ph * 8 - lag) * 0.65); ctx.scale(q, q); ctx.globalAlpha *= q; fillWith(P(DIVE_WING), white); paintInside(P(DIVE_WING), black, P("M -11 -10 C -9 -4 -9 0 -10 1 L 8 1 L 8 12 L -40 12 L -40 -10 Z")); ctx.restore(); };
    if (q > 0.03) wing(0.5);
    fillWith(body, white);
    // black flanks and tail, and the creamy pink breast of a drake
    paintInside(body, black, mixP("M -60 -9 C -30 -6 0 -6 32 -10 L 40 20 L -60 20 Z", "M -60 -1 C -30 -2 0 -1 36 2 L 40 20 L -60 20 Z", q));
    paintInside(body, black, P("M -60 -30 L -30 -30 L -30 10 L -60 10 Z"));
    paintInside(body, sh("#f2ddc8"), mixP("M 8 -21 C 22 -21 30 -12 28 -9 L 10 -9 Z", "M 18 -14 C 28 -14 34 -6 34 1 L 18 0 Z", q));
    // the head: a black cap down to the eye and the soft green nape
    const meal = f.meal || 0, back1 = meal > 0 ? (meal < 0.5 ? -0.55 * Math.min(1, (0.5 - meal) * 8) : Math.sin((meal - 0.5) * TAU) * 0.35) : 0; // bill down with the mussel, then up
    const head = mixP(EID_HEAD, EID_HEAD2, q), ex = 38.5 + 5.5 * q, ey = -33.5 + 27 * q;
    ctx.save(); ctx.translate(22, -18); ctx.rotate(-back1 * (1 - q)); ctx.translate(-22, 18);
    fillWith(mixP(EID_BILL, EID_BILL2, q), bill);
    fillWith(head, white);
    paintInside(head, black, mixP("M 26 -48 L 52 -48 L 52 -35 C 46 -35 36 -35 27 -37 Z", "M 26 -22 L 62 -22 L 62 -7.5 C 52 -7.5 42 -7.5 28 -10.5 Z", q));
    paintInside(head, green, mixP("M 18 -33 C 24 -27 30 -26 34 -29 C 33 -34 28 -37 22 -37 Z", "M 21 -5 C 27 0 33 0 37 -4 C 35 -8 30 -10.5 21 -11 Z", q));
    // the standard eye: a dark dot with a small light catch
    ctx.fillStyle = "#101418"; ctx.beginPath(); ctx.arc(ex, ey, 1.9, 0, TAU); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.85)"; ctx.beginPath(); ctx.arc(ex - 0.6, ey - 0.7, 0.6, 0, TAU); ctx.fill();
    // a mussel in its bill, and then as a lump on its way down
    if (meal > 0 && meal < 0.5) { ctx.save(); ctx.translate(57, -27); ctx.rotate(0.5); ctx.fillStyle = "#33405e"; ctx.beginPath(); ctx.moveTo(-6, 1); ctx.bezierCurveTo(-3, -6, 6, -6, 7, 0); ctx.bezierCurveTo(5, 4, -3, 4, -6, 1); ctx.fill(); ctx.strokeStyle = "#8a9ac0"; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(-4, 0); ctx.quadraticCurveTo(1, -4, 5.5, -1); ctx.stroke(); ctx.restore(); }
    else if (meal >= 0.5) { const p = (meal - 0.5) * 2; ctx.fillStyle = white; ctx.beginPath(); ctx.ellipse(34 - p * 6, -28 + p * 14, 5.5, 5, 0.6, 0, TAU); ctx.fill(); }
    ctx.restore();
    if (q > 0.03) wing(0);
    sinkVeil(body, q, sink, -38, 30, f.ph);
    if (q >= 1 && Math.random() < 0.06) bubbles.push({ x: f.x, y: f.cy - s * 0.1, r: (1 + Math.random()) * u, ph: Math.random() * TAU });
    ctx.restore();
  }

  // ---- the table of the seventh round -----------------------------------------------------
  const W7_FAUNA = {
    lugworm: { kind: "floor", size: [16, 20], count: [2, 4], draw: drawLugworm, thumb: 84, stream: true },
    cockle: { kind: "floor", size: [12, 15], count: [2, 4], draw: drawCockle, thumb: 76, stream: true },
    shrimp: { kind: "glide", size: [16, 20], count: [2, 3], lift: [3, 9], speed: 0.3, draw: drawShrimp, react: dartShrimp, thumb: 84, stream: true },
    eider: { kind: "dive", size: [26, 30], speed: 0.22, draw: drawEider, thumb: 66, stream: true },
  };
  Object.assign(FAUNA, W7_FAUNA);
  hookFauna(W7_FAUNA, {});
  THUMBS.lugworm = () => { const o = { x: 54, cy: sandY(60) + 4, dir: 1, s: 84, ph: 1.2, show: 1, wait: 99 }; drawLugworm(o); };

  // ---- the sixth wave -----------------------------------------------------------
  // Thirty more animals for every water, a polar bear that climbs onto the ice, six moments and two legends.
  const rnd6 = (a, b) => a + Math.random() * (b - a);

  // ---- sounds of the sixth wave -------------------------------------------------------
  const sfxSplash = amt => { noiseBurst({ freq: 900, dur: 0.6, gain: 0.2 * amt, attack: 0.01 }); noiseBurst({ type: "highpass", freq: 2200, dur: 0.35, gain: 0.06 * amt, attack: 0.005 }); };
  const sfxWind = () => { noiseBurst({ type: "bandpass", freq: 500, dur: 14, gain: 0.12, attack: 3 }); noiseBurst({ freq: 160, dur: 12, gain: 0.1, attack: 2.5 }); };
  const sfxSwirl = () => { noiseBurst({ freq: 200, dur: 18, gain: 0.12, attack: 4 }); tone({ type: "sine", freqs: [[70, 0], [90, 6], [65, 14]], dur: 16, gain: 0.05, attack: 4, release: 6, vib: [0.4, 6], verb: 0.8 }); };
  const sfxDeep = () => { sfxRumble(1); tone({ type: "sawtooth", freqs: [[58, 0], [52, 3], [46, 6]], dur: 6.5, gain: 0.07, attack: 1.5, release: 3, lp: 260, vib: [0.7, 2], verb: 0.9 }); };
  const sfxFoghorn = () => { tone({ type: "sawtooth", freqs: [[98, 0], [96, 2.4]], dur: 2.6, gain: 0.06, attack: 0.25, release: 1, lp: 520, verb: 0.75 }); tone({ type: "sine", freqs: [[147, 0], [144, 2.4]], dur: 2.6, gain: 0.03, attack: 0.3, release: 1, verb: 0.75 }); };
  const sfxWhoosh = () => noiseBurst({ type: "highpass", freq: 1800, dur: 0.9, gain: 0.035, attack: 0.3 });
  const sfxEclipse = () => [220, 277, 330].forEach((f, i) => tone({ type: "sine", freqs: [[f, 0], [f * 0.98, 4]], dur: 4.5, gain: 0.025, delay: i * 0.4, attack: 1.2, release: 2, verb: 0.9 }));
  let lastPlip = 0;
  const sfxPlip = () => { if (t - lastPlip < 0.25) return; lastPlip = t; tone({ freqs: [[900, 0], [500, 0.06]], dur: 0.08, gain: 0.04, attack: 0.004, release: 0.05, verb: 0.4 }); };

  // ---- the reef and the lagoon -----------------------------------------------------
  // Christmas tree worms: two little spiral crowns on a coral head, in bright colours. When the diver comes close
  // they vanish into their tubes in a flash, and after a while they slowly unfold again.
  const XMAS_COLS = ["#e8402a", "#f2c030", "#3a7ae0", "#f2f0e8", "#e860a8", "#f08a30"];
  const XMAS_ROCK = "M -46 0 C -44 -14 -30 -24 -10 -26 C 10 -28 32 -22 42 -10 C 46 -5 48 -2 48 0 Z";
  function drawXmasTree(f) {
    const s = f.s;
    if (f.open === undefined) { f.open = 1; f.shut = 0; f.col = XMAS_COLS[Math.floor(f.ph * 10) % XMAS_COLS.length]; }
    if (near(f.x, f.cy - s * 0.3, 110 * u) > 0) { if (f.open > 0.5) sfxPlip(); f.open = Math.max(0, f.open - 0.35 * frameK); f.shut = 2.5; }
    else if ((f.shut -= frameK / 60) <= 0) f.open = Math.min(1, f.open + 0.012 * frameK);
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(s / 100, s / 100);
    fillWith(P(XMAS_ROCK), sh("#a89880"));
    paintInside(P(XMAS_ROCK), sh("#8a7a62"), P("M -60 -8 L 60 -8 L 60 10 L -60 10 Z"));
    ctx.fillStyle = sh("#c8b8a0");
    ctx.beginPath(); for (const [x, y] of [[-30, -12], [-14, -20], [24, -16], [36, -8], [-38, -5]]) { ctx.moveTo(x + 2.4, y); ctx.arc(x, y, 2.4, 0, TAU); } ctx.fill();
    const col = sh(f.col), edge = sh("#fff8f0");
    for (const [cx, lean] of [[-11, -0.14], [11, 0.14]]) {
      ctx.save(); ctx.translate(cx, -24); ctx.rotate(lean + Math.sin(f.ph * 0.8 + cx) * 0.06);
      ctx.fillStyle = sh("#6a5a48"); ctx.beginPath(); ctx.ellipse(0, 0, 5, 2, 0, 0, TAU); ctx.fill();
      if (f.open > 0.03) {
        ctx.scale(f.open, f.open);
        ctx.fillStyle = col; ctx.fillRect(-1, -48, 2, 46);
        // a spiral tree of five whorls, narrowing to the top
        ctx.fillStyle = col; ctx.beginPath();
        for (let i = 0; i < 5; i++) { const y = -6 - i * 9, w = 13 - i * 2.2; ctx.moveTo(-w, y + 3); ctx.quadraticCurveTo(0, y - 9, w, y + 3); ctx.quadraticCurveTo(0, y - 1, -w, y + 3); }
        ctx.fill();
        ctx.strokeStyle = edge; ctx.globalAlpha *= 0.55; ctx.lineWidth = 0.9; ctx.beginPath();
        for (let i = 0; i < 5; i++) { const y = -6 - i * 9, w = 13 - i * 2.2; for (let j = -2; j <= 2; j++) { const q = j * 0.3, b = 1 - q * q; ctx.moveTo(q * w, y + 3 - 2.9 * b); ctx.lineTo(q * w * 1.05, y + 3 - 5.1 * b); } } // inside the curve of each whorl
        ctx.stroke(); ctx.globalAlpha /= 0.55;
      } else {
        // the little lid that shuts the tube
        ctx.fillStyle = sh("#c8a868"); ctx.beginPath(); ctx.ellipse(0, -1.5, 4, 2.2, 0, 0, TAU); ctx.fill();
      }
      ctx.restore();
    }
    ctx.restore();
  }

  // A soft arm along a curve from (x0, y0) to (x1, y1), tapering from w0 to a thin tip, with a row of pale suckers.
  function softArm(x0, y0, cx, cy, x1, y1, w0, col, sucker) {
    const pts = [];
    for (let i = 0; i <= 14; i++) { const f = i / 14, a = (1 - f) * (1 - f), b = 2 * (1 - f) * f, c = f * f; pts.push([a * x0 + b * cx + c * x1, a * y0 + b * cy + c * y1, w0 * (1 - f * 0.85)]); }
    ctx.fillStyle = col;
    taperPath(pts, pts.map(p => p[2] / 2), 1); ctx.fill();
    if (sucker) { ctx.fillStyle = sucker; for (let i = 2; i < pts.length - 1; i += 2) { const [px, py, w] = pts[i]; ctx.beginPath(); ctx.arc(px + w * 0.25, py + w * 0.2, w * 0.2, 0, TAU); ctx.fill(); } }
  }

  // A coconut octopus walks on two arms with half a coconut shell held under it like a bowl. When the diver
  // comes close, it pulls two halves together around itself and peeks out through the crack.
  const COCO_MANTLE = "M -2 -36 C -16 -38 -26 -50 -20 -60 C -14 -68 2 -68 8 -60 C 14 -52 12 -40 -2 -36 Z";
  function drawCoconut(f) {
    const s = f.s;
    if (f.hide === undefined) f.hide = 0;
    const scared = near(f.x, f.cy - s * 0.3, 120 * u) > 0;
    f.hide = Math.max(0, Math.min(1, f.hide + (scared ? 0.08 : -0.005) * frameK));
    floorShade(f, f.x, f.cy - s * 0.03, s * 0.34);
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100);
    const shell = sh("#7a4a26"), inner = sh("#e8d8b8"), fibre = sh("#4a2a12"), skin = sh("#b8763a"), dark = sh("#6a3a18"), suck = sh("#e8c8a0");
    // It hides in two steps: first it sinks into its bowl, then the other half shuts over it like a lid.
    const shut = Math.min(1, f.hide * 2), out = 1 - shut, lid = Math.max(0, f.hide * 2 - 1), walk = f.ph * 4;
    const by = -36 + 12 * shut, rx = 24 + 6 * shut, ry = 15 + 9 * shut;
    // two arms walk on the sand like legs: curving down and rolling out at the tips, suckers underneath
    if (out > 0.12) for (let i = 0; i < 2; i++) {
      const a = Math.sin(walk + i * Math.PI), fx = -6 + a * 14 + i * 8, up = shut * 20;
      softArm(-4 + i * 7, -30, -14 + a * 8 + i * 6, -14 - up * 0.5, fx, -1 - up, 8 * out, i ? skin : dark, suck);
      softArm(fx, -1 - up, fx + 6, 1 - up, fx + 9, -4 - up, 3 * out, i ? skin : dark, null);
    }
    // the shell half, carried like a bowl under the body
    ctx.save(); ctx.translate(-2 * out, by); ctx.rotate(Math.sin(walk) * 0.05 * out); ctx.scale(1, 1 + Math.sin(f.ph * 2) * 0.02 * shut);
    ctx.fillStyle = shell; ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.clip(); ctx.strokeStyle = fibre; ctx.lineWidth = 1; ctx.globalAlpha *= 0.6;
    ctx.beginPath(); for (let i = 0; i < 5; i++) { ctx.moveTo((-16 + i * 8) * rx / 24, 4 + shut * 4); ctx.lineTo((-14 + i * 8) * rx / 24, 10 + shut * 4); } ctx.stroke(); ctx.restore();
    ctx.fillStyle = inner; ctx.beginPath(); ctx.ellipse(0, 0, rx, 3, 0, 0, TAU); ctx.fill();
    if (lid > 0) {
      // the lid, with an eye in the crack and the tip of an arm curling out
      ctx.save(); ctx.scale(1, lid); ctx.fillStyle = shell; ctx.beginPath(); ctx.ellipse(0, 0, 30, 24, 0, Math.PI, TAU); ctx.closePath(); ctx.fill();
      ctx.clip(); ctx.strokeStyle = fibre; ctx.lineWidth = 1.1; ctx.globalAlpha *= 0.6;
      ctx.beginPath(); for (let i = 0; i < 6; i++) { ctx.moveTo(-24 + i * 9, -14 + (i % 2) * 3); ctx.lineTo(-20 + i * 9, -8 + (i % 2) * 3); } ctx.stroke(); ctx.restore();
      ctx.save(); ctx.globalAlpha *= lid;
      ctx.fillStyle = "#1a0e06"; ctx.beginPath(); ctx.ellipse(0, 0, 30, 2.2, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = sh("#f2d070"); ctx.beginPath(); ctx.ellipse(12, 0, 4, 1.8, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = "#101010"; ctx.fillRect(11, -1, 3, 2); ctx.restore();
      softArm(-26, 1, -26 - 14 * lid, 1 + 3 * lid, -26 - (10 - Math.sin(f.ph * 3) * 2) * lid, 1 + 17 * lid, 5 * lid, skin, suck);
    }
    ctx.restore();
    if (out > 0.12) {
      // the body sits in the bowl, mottled brown, with the other arms curling over the rim
      ctx.save(); ctx.translate(-2 * out, by); ctx.scale(out, out); ctx.translate(2, 36);
      fillWith(P(COCO_MANTLE), skin);
      ctx.save(); ctx.clip(P(COCO_MANTLE)); ctx.fillStyle = dark;
      for (const [x, y, r] of [[-12, -54, 3], [-4, -60, 2.4], [2, -48, 2.6], [-16, -44, 2], [6, -56, 2]]) { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); }
      ctx.restore();
      for (const [x0, x1, y1] of [[-8, -27, -26], [4, 25, -28], [0, 16, -24]]) softArm(x0, -38, (x0 + x1) / 2, -45, x1 + Math.sin(f.ph * 2 + x0) * 1.5, y1, 5, skin, null);
      ctx.fillStyle = sh("#f2d070"); ctx.beginPath(); ctx.arc(8, -44, 3.4, 0, TAU); ctx.fill();
      ctx.fillStyle = "#101010"; ctx.fillRect(6.4, -45, 3.4, 2);
      ctx.restore();
    }
    ctx.restore();
  }

  // A Moorish idol: a tall disc with broad black and yellow bands, a long snout with an orange saddle,
  // and a white streamer trailing from its dorsal fin.
  const MOOR_BODY = "M 38 2 C 32 -8 20 -26 2 -28 C -14 -29 -26 -16 -28 -4 L -28 4 C -26 16 -14 27 2 26 C 18 24 30 10 38 2 Z";
  const MOOR_SNOUT = "M 34 -2 C 40 -2 46 -1 50 0 C 50 2 46 3 40 4 L 34 5 Z";
  const MOOR_STREAMER = "M 16 -21 C 6 -34 0 -62 -40 -74 C -16 -60 -6 -44 -10 -22 Z";
  const MOOR_ANAL = "M 1 20 C 2 36 -12 44 -26 44 C -18 36 -14 30 -15 20 Z";
  const MOOR_TAIL = "M 0 -2 L -14 -10 C -11 -4 -11 4 -14 10 L 0 2 Z";
  function drawMoorish(f) {
    const s = f.s;
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100);
    const white = sh("#f4f0e2"), black = sh("#18181c"), yellow = sh("#f2d030");
    ctx.save(); ctx.translate(-28, 0); ctx.rotate(Math.sin(f.ph * 2) * 0.25); fillWith(P(MOOR_TAIL), black); ctx.restore();
    ctx.save(); ctx.translate(8, -27); ctx.rotate(Math.sin(f.ph * 1.2) * 0.06); ctx.translate(-8, 27); fillWith(P(MOOR_STREAMER), white); ctx.restore();
    fillWith(P(MOOR_SNOUT), yellow);
    fillWith(P(MOOR_BODY), white);
    paintInside(P(MOOR_BODY), yellow, P("M -12 -40 L -40 -40 L -40 40 L -18 40 Z"));
    paintInside(P(MOOR_BODY), black, P("M 26 -40 L 14 -40 L 18 40 L 30 40 Z M 4 -40 L -12 -40 L -18 40 L 0 40 Z"));
    fillWith(P(MOOR_ANAL), black); // the black band runs on into the fin
    ctx.fillStyle = sh("#f08a30"); ctx.beginPath(); ctx.ellipse(37, -3, 4.4, 2.6, -0.3, 0, TAU); ctx.fill();
    ctx.fillStyle = black; ctx.beginPath(); ctx.arc(49.5, 1, 1.5, 0, TAU); ctx.fill();
    ctx.fillStyle = "#f4f0e2"; ctx.beginPath(); ctx.arc(22, -7, 3.6, 0, TAU); ctx.fill();
    eye(22.6, -7, 2.3, "#101010");
    ctx.restore();
  }

  // An emperor angelfish: deep blue with yellow stripes, a pale face, a black mask over the eye and a yellow tail.
  const EMP_BODY = "M 44 2 C 42 -10 30 -22 10 -24 C -12 -26 -30 -16 -36 -4 L -36 4 C -30 16 -12 26 10 24 C 30 22 42 12 44 2 Z";
  const EMP_DORSAL = "M 22 -21 C 0 -32 -28 -29 -38 -4 L -30 0 L 18 -14 Z";
  const EMP_ANAL = "M 16 14 L -30 0 L -38 4 C -28 27 0 31 20 21 Z";
  const EMP_RIM = "M 22 -21 C 0 -32 -28 -29 -38 -4 M 10.5 24.3 C -8 29.2 -29.5 23.5 -38 4";
  const EMP_TAIL = "M 6 -4 L 0 -4.5 C -7 -11 -14 -14 -18 -12 C -16 -4 -16 4 -18 12 C -14 14 -7 11 0 4.5 L 6 4 Z";
  function drawEmperor(f) {
    const s = f.s;
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100);
    const blue = sh("#2a48b8"), yellow = sh("#f2d040"), dark = sh("#141828"), light = sh("#58b0f0");
    ctx.save(); ctx.translate(-36, 0); ctx.rotate(Math.sin(f.ph * 2) * 0.25); fillWith(P(EMP_TAIL), yellow); ctx.restore();
    fillWith(P(EMP_DORSAL), blue); fillWith(P(EMP_ANAL), blue);
    fillWith(P(EMP_BODY), blue);
    // the stripes and the dark band run on over the fins, up to their pale edge
    ctx.save(); ctx.clip(P(EMP_BODY + EMP_DORSAL + EMP_ANAL));
    ctx.strokeStyle = yellow; ctx.lineWidth = 2.2;
    ctx.beginPath(); for (let i = 0; i < 10; i++) { const y = -24 + i * 6; ctx.moveTo(-40, y + 4); ctx.quadraticCurveTo(-10, y - 2, 14, y - 4); } ctx.stroke();
    // the pale face, the dark band behind it and the black mask over the eye
    ctx.fillStyle = sh("#dfe8ee"); ctx.fillRect(16, -30, 40, 60);
    ctx.fillStyle = dark; ctx.beginPath(); ctx.moveTo(8, -30); ctx.lineTo(16, -30); ctx.lineTo(18, 30); ctx.lineTo(8, 30); ctx.fill();
    ctx.beginPath(); ctx.moveTo(24, -30); ctx.lineTo(33, -30); ctx.lineTo(31, 10); ctx.lineTo(22, 10); ctx.fill();
    ctx.strokeStyle = light; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(23, -30); ctx.lineTo(21, 10); ctx.moveTo(34, -30); ctx.lineTo(32, 10); ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = light; ctx.lineWidth = 1; ctx.stroke(P(EMP_RIM));
    ctx.save(); ctx.translate(12, 4); ctx.rotate(0.5 + Math.sin(f.ph * 4) * 0.3); ctx.fillStyle = dark; ctx.beginPath(); ctx.ellipse(-5, 0, 7, 3, 0, 0, TAU); ctx.fill(); ctx.restore();
    ctx.fillStyle = light; ctx.beginPath(); ctx.arc(28, -7, 3.6, 0, TAU); ctx.fill();
    eye(28, -7, 2.5, "#101010");
    ctx.restore();
  }

  // A crown-of-thorns starfish: a low purple dome with many short arms, all covered in long red spines.
  function drawCrownThorns(f) {
    const s = f.s;
    floorShade(f, f.x, f.cy + s * 0.03, s * 0.54);
    ctx.save(); ctx.translate(f.x, f.cy - s * 0.02); ctx.scale(s / 100, s / 100);
    const body = sh("#8a3a6a"), spine = sh("#e05a4a"), tip = sh("#f2c060");
    // the arms show as lumps along the bottom edge, curling up at the tips
    ctx.fillStyle = body;
    ctx.beginPath(); for (let i = 0; i < 9; i++) { const x = -44 + i * 11; ctx.moveTo(x + 7, -3); ctx.ellipse(x, -3, 7, 5 + Math.sin(f.ph * 1.2 + i) * 0.8, 0, 0, TAU); } ctx.fill();
    ctx.beginPath(); ctx.moveTo(-42, 0); ctx.bezierCurveTo(-38, -20, -16, -28, 0, -28); ctx.bezierCurveTo(16, -28, 38, -20, 42, 0); ctx.fill();
    ctx.strokeStyle = spine; ctx.lineWidth = 1.6; ctx.lineCap = "round";
    ctx.beginPath();
    for (let i = 0; i <= 18; i++) {
      const a = Math.PI + i * Math.PI / 18, ex = Math.cos(a) * 42, ey = Math.sin(a) * 27, len = 10 + (i % 3) * 3;
      ctx.moveTo(ex * 0.9, ey * 0.9); ctx.lineTo(ex + Math.cos(a) * len, ey + Math.sin(a) * len - 2);
    }
    for (let i = 0; i < 9; i++) { const x = -44 + i * 11; ctx.moveTo(x, -6); ctx.lineTo(x + (i - 4) * 1.2, -14); }
    ctx.stroke();
    ctx.fillStyle = tip;
    ctx.beginPath(); for (let i = 0; i <= 18; i += 2) { const a = Math.PI + i * Math.PI / 18, len = 10 + (i % 3) * 3, x = Math.cos(a) * (42 + len), y = Math.sin(a) * (27 + len) - 2; ctx.moveTo(x + 1.2, y); ctx.arc(x, y, 1.2, 0, TAU); } ctx.fill();
    ctx.restore();
  }

  // A hawksbill turtle: an amber and brown tortoiseshell, a narrow head with a hooked beak like a hawk's, and long flippers.
  const HAWK_SHELL = "M 34 -2 C 30 -16 10 -24 -12 -22 C -30 -20 -42 -10 -46 2 L -40 3 L -42 6 L -34 6 C -24 9 -12 9 0 9 C 14 9 28 6 34 -2 Z";
  const HAWK_PLASTRON = "M 30 2 C 14 10 -16 12 -38 5 C -18 13 14 12 30 2 Z";
  const HAWK_HEAD = "M 30 -6 C 36 -12 46 -12 52 -8 C 56 -6 58 -3 56 0 L 50 2 C 44 4 36 4 30 2 Z";
  const HAWK_BEAK = "M 53 -7 C 59 -6 60 -1 57 1.5 L 53 0 Z";
  const HAWK_FRONT = "M 0 0 C 8 6 6 22 -10 34 C -14 36 -16 32 -12 26 C -6 18 -4 8 -6 2 C -7 -4 1 -5 0 0 Z";
  const HAWK_EDGE = "M 2 3 C 7 9 5 23 -10 34 C -14 36 -16 32 -12 26 C -7 19 -5 11 -5.4 5";
  const HAWK_HIND = "M 0 0 C -2 6 -8 10 -14 10 C -10 6 -6 2 -4 -1 Z";
  function drawHawksbill(f) {
    const s = f.s, stroke = Math.sin(f.ph * 1.6);
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100); ctx.rotate(Math.sin(f.ph * 0.8) * 0.04 + (f.tilt || 0));
    const skin = sh("#6a4a2a"), yellow = sh("#e8b048"), shell = sh("#b8783a"), dark = sh("#4a2a14");
    ctx.save(); ctx.translate(14, 2); ctx.rotate(-0.3 + stroke * 0.5); fillWith(P(HAWK_FRONT), dark); ctx.restore();
    ctx.save(); ctx.translate(-36, 3); ctx.rotate(0.2 - stroke * 0.25); fillWith(P(HAWK_HIND), dark); ctx.restore();
    fillWith(P(HAWK_HEAD), skin);
    ctx.save(); ctx.clip(P(HAWK_HEAD));
    ctx.fillStyle = sh("#7a5634"); ctx.fill(P("M 38 -11 L 46 -12 L 50 -7 L 44 -4 L 38 -6 Z"));
    ctx.strokeStyle = yellow; ctx.lineWidth = 0.8; ctx.lineJoin = "round";
    ctx.stroke(P("M 32 -8 L 38 -6 L 38 -11 M 38 -6 L 44 -4 L 50 -7 L 46 -12 L 38 -11 M 44 -4 L 43 2 M 50 -7 L 54 -4 M 36 -1 L 38 -6 M 36 -1 L 43 2 L 50 1"));
    ctx.restore();
    fillWith(P(HAWK_BEAK), sh("#3a2a1a"));
    eye(47, -8.5, 1.6, "#101010");
    fillWith(P(HAWK_PLASTRON), sh("#e8d8a0"));
    fillWith(P(HAWK_SHELL), shell);
    ctx.save(); ctx.clip(P(HAWK_SHELL));
    // tortoiseshell: dark flames and golden flecks on amber
    ctx.fillStyle = dark;
    for (const [x, y, w, h, a] of [[18, -12, 7, 3, 0.6], [4, -16, 8, 3, 0.4], [-12, -14, 7, 3, 0.7], [-26, -8, 6, 2.6, 0.5], [10, -4, 6, 2.4, 0.3], [-6, -4, 7, 2.6, 0.6], [-34, -2, 5, 2, 0.4]]) { ctx.beginPath(); ctx.ellipse(x, y, w, h, a, 0, TAU); ctx.fill(); }
    ctx.fillStyle = yellow;
    for (const [x, y] of [[24, -6], [12, -18], [-2, -10], [-18, -18], [-20, -2], [2, 2]]) { ctx.beginPath(); ctx.arc(x, y, 1.8, 0, TAU); ctx.fill(); }
    // the overlapping plates
    ctx.strokeStyle = sh("#3a2410"); ctx.lineWidth = 1.2;
    ctx.beginPath();
    for (const x of [24, 8, -8, -24]) { ctx.moveTo(x, -24); ctx.quadraticCurveTo(x - 7, -12, x - 3, 2); }
    ctx.moveTo(32, -9); ctx.quadraticCurveTo(-6, -15, -44, -2);
    ctx.stroke();
    ctx.restore();
    ctx.save(); ctx.translate(20, 4); ctx.rotate(-0.1 + stroke * 0.6); fillWith(P(HAWK_FRONT), skin); ctx.strokeStyle = yellow; ctx.lineWidth = 0.9; ctx.lineCap = "round"; ctx.stroke(P(HAWK_EDGE)); ctx.restore();
    ctx.restore();
  }

  // A horseshoe crab: a living fossil with a domed shell, a spiny hind part and a long tail spike. It ploughs over the sand.
  const HSC_PRO = "M 50 0 C 50 -12 36 -22 16 -22 C 4 -22 -4 -18 -6 -12 L -6 0 Z";
  const HSC_OPI = "M -4 -12 C -12 -14 -24 -12 -34 -6 L -36 0 L -4 0 Z";
  const HSC_TELSON = "M 0 -2 L -56 -6 L -56 -4 L 0 2 Z";
  function drawHorseshoe(f) {
    const s = f.s;
    if (Math.random() < 0.01 * frameK && f.cy !== undefined && f.dir) puff(f.x - f.dir * s * 0.2, f.cy, 1);
    const roll = f.roll || 0, legs = 3 + roll * 10;
    floorShade(f, f.x, f.cy, s * 0.46);
    ctx.save(); ctx.translate(f.x, f.cy - s * 0.04); ctx.scale(faceOf(f) * s / 100, s / 100);
    // on its back: the dome on the sand, the legs in the air, rocking
    if (roll > 0.01) { const up = 1 - 2 * roll; ctx.translate(0, -19 * roll - 10 * Math.sin(roll * Math.PI)); ctx.rotate(Math.sin(roll * Math.PI) * 0.7 + Math.sin(f.ph * 2.2) * 0.12 * roll); ctx.scale(1, Math.abs(up) < 0.15 ? 0.15 * (up < 0 ? -1 : 1) : up); }
    const shell = sh("#7a6a3a"), dark = sh("#4a3e22"), hi = sh("#a8946a");
    ctx.strokeStyle = dark; ctx.lineWidth = 2; ctx.lineCap = "round";
    ctx.beginPath(); for (let i = 0; i < 5; i++) { const a = Math.sin(f.ph * 4 + i * 1.3); ctx.moveTo(30 - i * 8, -2); ctx.lineTo(28 - i * 8 + a * legs, legs); } ctx.stroke();
    ctx.save(); ctx.translate(-34, -3); ctx.rotate(-0.06 + Math.sin(f.ph * 0.7) * 0.05 + roll * (0.35 + 0.35 * Math.sin(f.ph * 2.2))); fillWith(P(HSC_TELSON), dark); ctx.restore();
    fillWith(P(HSC_OPI), shell);
    ctx.fillStyle = dark;
    for (let i = 0; i < 5; i++) { const x = -8 - i * 5.5, y = -11.6 + i * 1.2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 1.5, y - 4); ctx.lineTo(x - 3, y + 0.4); ctx.fill(); }
    fillWith(P(HSC_PRO), shell);
    paintInside(P(HSC_PRO), hi, P("M -10 -30 L 60 -30 L 60 -17 C 40 -15 10 -14 -10 -12 Z"));
    ctx.strokeStyle = dark; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(46, -5); ctx.quadraticCurveTo(30, -12, -4, -11); ctx.stroke();
    ctx.fillStyle = "#181410"; ctx.beginPath(); ctx.ellipse(24, -17, 3, 1.8, -0.2, 0, TAU); ctx.fill();
    ctx.restore();
  }

  // A dugong: a sea cow with a whale's tail, grazing on seagrass with its broad, downturned snout.
  const DUG_BODY = "M 46 4 C 46 -4 40 -12 26 -14 C 8 -16 -16 -13 -34 -6 C -40 -4 -44 -2 -46 0 C -44 2 -40 4 -34 6 C -16 12 8 14 26 13 C 36 12 44 10 46 4 Z";
  const DUG_SNOUT = "M 42 -4.6 C 47 -4 52 0 52 6 C 52 10 48 12 44 11.4 C 37 12.8 28 13.4 20 13 C 28 10.4 36 8.4 38 4 C 39 1 40 -3 42 -4.6 Z";
  const DUG_FLUKE = "M 2 -2 C -6 -3 -14 -5 -22 -9 L -25 -7 C -19 -2 -19 2 -25 7 L -22 9 C -14 5 -6 3 2 2 Z";
  const DUG_FLIP = "M 0 0 C -2 6 -6 10 -10 11 C -8 6 -5 2 -3 -1 Z";
  function drawDugong(f) {
    const s = f.s, sw = Math.sin(f.ph * 1.5);
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100); ctx.rotate(0.06 + Math.sin(f.ph * 0.6) * 0.03 + (f.tilt || 0));
    const skin = sh("#8a7a6e"), pale = sh("#b8aca0"), dark = sh("#6a5c52");
    ctx.save(); ctx.translate(-46, 0); ctx.rotate(sw * 0.2); fillWith(P(DUG_FLUKE), dark); ctx.restore();
    fillWith(P(DUG_BODY), skin);
    paintInside(P(DUG_BODY), pale, P("M -60 4 C -20 10 20 12 60 6 L 60 20 L -60 20 Z"));
    // the snout works through the grass
    const munch = (f.feed || 0) * Math.sin(f.ph * 10);
    ctx.save(); ctx.translate(0, munch * 0.9); fillWith(P(DUG_SNOUT), pale);
    ctx.fillStyle = dark; for (const [x, y] of [[46, 4], [48, 7], [44, 8], [50, 4]]) { ctx.beginPath(); ctx.arc(x, y, 0.8, 0, TAU); ctx.fill(); }
    ctx.restore();
    ctx.save(); ctx.translate(24, 8); ctx.rotate(0.3 + sw * 0.3); fillWith(P(DUG_FLIP), dark); ctx.restore();
    eye(36, -5, 1.3, "#141210");
    ctx.restore();
  }

  // ---- the mangrove ----------------------------------------------------------------
  // A mudskipper: a goby that hops over the mud on its fins. Now and then it raises a flag of a dorsal fin.
  const MUD_FLAG = "M 18 -8 C 16 -36 -2 -40 -6 -8 Z";
  function drawMudskipper(f) {
    const s = f.s;
    f.flag = (f.flag || 0) + ((!f.hop && Math.sin(f.ph * 0.5) > 0.55 ? 1 : 0) - (f.flag || 0)) * Math.min(1, 0.16 * frameK);
    floorShade(f, f.x, sandY(f.x) + 4 * u, s * 0.42, sandY(f.x) + 4 * u - f.cy);
    ctx.save(); ctx.translate(f.x, f.cy - s * 0.12); ctx.scale(faceOf(f) * s / 100, s / 100); ctx.rotate(f.hop ? -0.25 : -0.1);
    const sail = () => {
      if (f.flag < 0.03) return;
      ctx.save(); ctx.translate(8, -8); ctx.scale(1, f.flag); ctx.translate(-8, 8);
      fillWith(P(MUD_FLAG), sh("#5a7a9a"));
      ctx.strokeStyle = sh("#e05a3a"); ctx.lineWidth = 1.6; ctx.stroke(P(MUD_FLAG));
      ctx.fillStyle = sh("#7ad8f8"); for (const [x, y] of [[8, -20], [2, -25], [6, -29], [4, -16]]) { ctx.beginPath(); ctx.arc(x, y, 1.4, 0, TAU); ctx.fill(); }
      ctx.restore();
    };
    drawGobyShape(sh("#8a7a5a"), sh("#5a4a32"), sh("#5ac0e8"), f.ph * (f.hop ? 3 : 1), sail);
    ctx.restore();
  }
  function moveMudskipper(f, F, k) {
    f.ph += 0.05 * k;
    const dt = k / 60, edge = 40 * u;
    if (f.hop === undefined) { f.hop = 0; f.wait = rnd6(0.5, 3); }
    if (f.hop > 0) {
      f.hop += dt / 0.55;
      f.x += f.dir * 1.6 * u * k;
      if (f.hop >= 1) { f.hop = 0; f.wait = rnd6(0.8, 3.5); puff(f.x, sandY(f.x) + 4 * u, 2); }
    } else {
      const scared = near(f.x, sandY(f.x), 110 * u) > 0;
      if ((f.wait -= dt * (1 - 0.95 * (f.nap || 0))) <= 0 || scared) {
        f.hop = 0.001;
        if (scared) f.dir = Math.sign(f.x - nearX) || 1;
        else if (Math.random() < 0.12) f.dir *= -1;
        if (f.x < scene.floorL + edge) f.dir = 1;
        if (f.x > scene.floorR - edge) f.dir = -1;
      }
    }
    f.cy = sandY(f.x) + 4 * u - (f.hop > 0 ? Math.sin(f.hop * Math.PI) * 18 * u : 0);
  }

  // ---- the North Sea ---------------------------------------------------------------
  // A puffin: black and white, with a big striped bill. It floats, then "flies" under water after small fish
  // and comes back up with a row of them hanging from its bill.
  const PUF_BODY = "M -36 -2 C -34 -14 -16 -22 4 -22 C 14 -22 20 -26 24 -32 C 28 -38 38 -40 44 -36 C 48 -33 48 -26 44 -22 C 40 -18 36 -14 34 -8 C 30 2 10 6 -14 5 C -28 4 -38 3 -36 -2 Z";
  const PUF_FACE = "M 30 -30 C 32 -38 42 -40 46 -35 C 47 -30 45 -26 40 -24 C 35 -24 31 -26 30 -30 Z";
  const PUF_BILL = "M 0 -5 C 8 -3 12 3 10 8 C 6 8 2 7 -1 6 Z";
  // the same bird stretched out under water, and its short wing
  const PUF_DIVE = "M -42 0 C -34 -8 -16 -13 4 -13 C 14 -13 22 -13 27 -12.5 C 32 -15.5 42 -15 46 -9 C 49 -4 48 3 43 6 C 38 9 34 9 28 10 C 16 14 4 14 -8 12 C -24 9 -36 4 -42 0 Z";
  const DIVE_WING = "M 5 -4 C -6 -7.5 -22 -5 -33 4 C -21 6 -6 6.5 4 4 Z";
  function puffinBill(x, y, rot, fish, ph) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    fillWith(P(PUF_BILL), sh("#f0602a"));
    paintInside(P(PUF_BILL), sh("#56647a"), P("M -4 -8 L 3.5 -8 L 3.5 10 L -4 10 Z"));
    ctx.strokeStyle = sh("#f2c040"); ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(3.8, -4); ctx.lineTo(3.8, 7); ctx.stroke();
    if (fish) {
      // a row of little silver fish, hanging crosswise from the bill
      ctx.strokeStyle = sh("#d8e2ea"); ctx.lineWidth = 1.6; ctx.lineCap = "round";
      ctx.beginPath(); for (let i = 0; i < 3; i++) { const fx = 2 + i * 3; ctx.moveTo(fx, 3); ctx.lineTo(fx + Math.sin(ph * 3 + i) * 2, 13); } ctx.stroke();
    }
    ctx.restore();
  }
  function drawPuffin(f) {
    const s = f.s, under = f.under || 0;
    if (under > 0.6 && f.diveDir < 0 && !(f.fishUntil > f.ph)) f.fishUntil = f.ph + 25;
    const fish = f.fishUntil > f.ph;
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100);
    const black = sh("#1a1c20"), white = sh("#f2f0ea"), orange = sh("#f0602a");
    const q = diveShape(f), sink = sinkOf(f), beat = f.beat || 0;
    ctx.rotate(((f.diveDir || 0) * 0.45 + Math.sin(f.ph) * 0.08) * q);
    // the orange feet paddle below it, and trail behind when it dives
    ctx.save(); ctx.translate(-4 - 34 * q, 3 - 2 * q); ctx.rotate(Math.PI / 2 * q + Math.sin(f.ph * (2 + 4 * q)) * (0.5 - 0.25 * q)); fillWith(P("M -3 0 L 3 0 L 6 12 L -6 12 Z"), orange); sinkVeil(P("M -3 0 L 3 0 L 6 12 L -6 12 Z"), Math.max(q, 0.25), 20, 0, 0, 0); ctx.restore();
    const wing = turn => { ctx.save(); ctx.translate(2, -14); ctx.rotate(turn + Math.sin(f.ph * 9) * 0.55 * beat); ctx.fillStyle = black; ctx.beginPath(); ctx.ellipse(-20 * beat, 0, 22 * beat, 6, 0, 0, TAU); ctx.fill(); ctx.restore(); };
    // under water it "flies" with its short wings, the far one half a beat behind
    const stroke = lag => { ctx.save(); ctx.translate(9, -5); ctx.rotate(-0.15 + Math.sin(f.ph * 9 - lag) * 0.75); ctx.scale(q, q); fillWith(P(DIVE_WING), black); ctx.restore(); };
    if (beat > 0.05) wing(1.9);
    if (q > 0.03) stroke(0.5);
    const body = mixP(PUF_BODY, PUF_DIVE, q);
    fillWith(body, black);
    paintInside(body, white, mixP("M 20 -22 C 30 -20 40 -10 40 0 L 40 10 L 4 10 C 12 0 16 -10 20 -22 Z", "M 27 1 C 31 3 38 6 44 9 L 40 18 L -36 18 C -24 6 4 3 27 1 Z", q));
    ctx.save(); ctx.translate(-0.5 * q, 28 * q);
    fillWith(P(PUF_FACE), white);
    puffinBill(45, -31, 0, fish, f.ph);
    eye(39.5, -32, 1.8, "#101010");
    ctx.strokeStyle = sh("#e05040"); ctx.lineWidth = 0.9; ctx.beginPath(); ctx.arc(39.5, -32, 2.6, 0, TAU); ctx.stroke();
    ctx.restore();
    if (beat > 0.05) wing(0.75);
    if (q > 0.03) stroke(0);
    sinkVeil(body, q, sink, -34, 30, f.ph);
    if (q >= 1 && Math.random() < 0.06) bubbles.push({ x: f.x, y: f.cy - s * 0.1, r: (1 + Math.random()) * u, ph: Math.random() * TAU });
    ctx.restore();
  }

  // A northern gannet: from high above it dives into the sea like an arrow, wings folded back, with a splash
  // and a trail of bubbles. Then it bobs on the water for a while and flies off again.
  const GAN_BODY = "M -46 -8 C -40 -18 -12 -22 12 -20 C 22 -20 26 -26 28 -32 C 31 -40 40 -42 46 -38 C 50 -35 50 -29 46 -26 C 42 -22 38 -16 36 -8 C 30 2 0 6 -30 4 C -42 3 -50 -2 -46 -8 Z";
  // the arrow of the plunge: the same outline, stretched out
  const GAN_ARROW = "M -50 0 C -38 -3 -20 -6 0 -6 C 14 -6 24 -6 32 -5.5 C 38 -7 44 -7 49 -4 C 52 -1 52 2 49 4 C 44 6.5 38 6.5 32 5.5 C 20 6 0 6.5 -18 5.5 C -32 4 -42 2 -50 0 Z";
  const GAN_BACK = "M 26 -4 C 10 -7 -16 -6 -42 -3 C -50 -2 -58 -1.4 -66 -0.5 C -56 3 -40 4 -20 3 C 0 2 16 -0.5 26 -4 Z";
  const GAN_FOLD = "M 30 -16 C 10 -24 -20 -20 -46 -10 C -54 -7 -62 -8 -68 -10 C -56 -3 -40 -1 -20 -5 C 0 -9 18 -11 30 -16 Z";
  const GAN_WING = "M 0 0 C 20 -7 50 -11 86 -7 C 50 -2 20 2 0 5 Z";
  const GAN_TIPS = "M 56 -20 L 100 -20 L 100 10 L 56 10 Z";
  function gannetHead(x, y, rot) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    ctx.fillStyle = sh("#f2f2ec"); ctx.beginPath(); ctx.ellipse(0, 0, 9, 7, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = sh("#f0d890"); ctx.beginPath(); ctx.ellipse(-1, -2, 8, 5, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = sh("#a8b4c4"); ctx.beginPath(); ctx.moveTo(6, -2); ctx.lineTo(24, 1); ctx.lineTo(6, 3); ctx.fill();
    ctx.strokeStyle = sh("#1a1a1a"); ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(2, -1); ctx.lineTo(8, 0.5); ctx.stroke();
    ctx.fillStyle = sh("#c8e0f0"); ctx.beginPath(); ctx.arc(2, -1.5, 1.8, 0, TAU); ctx.fill();
    eye(2.2, -1.5, 1, "#101010");
    ctx.restore();
  }
  function drawGannet(f) {
    const st = f.st || "float";
    if (st === "wait" || f.cy === undefined) return;
    const s = f.s, white = sh("#f2f2ec"), black = sh("#1e1e22");
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100);
    // q: 0 is the bird that sits on the water, 1 the arrow of its plunge and its flight; coming up or taking off it is in between
    const top = st === "swim" ? waveY(f.x) : 0, air = st === "fly" ? smooth01(f.air || 0) : 0;
    const q = st === "plunge" ? 1 : st === "swim" ? smooth01(Math.max(0, Math.min(1, (f.cy - top) / (s * 1.1)))) : air;
    ctx.rotate(st === "fly" ? -0.3 * air : st === "float" ? 0 : Math.atan2(f.vy || 0, Math.abs(f.vx || 1)) * q);
    const flap = Math.sin(f.ph * 7), body = mixP(GAN_BODY, GAN_ARROW, q);
    const wing = side => { ctx.save(); ctx.translate(4, -4 - 12 * (1 - q)); ctx.rotate(Math.PI + side * (0.4 + flap * 0.6)); ctx.scale(air, -air); fillWith(P(GAN_WING), white); paintInside(P(GAN_WING), black, P(GAN_TIPS)); ctx.restore(); };
    if (air > 0.05) {
      wing(1);
      ctx.save(); ctx.globalAlpha *= air; ctx.fillStyle = white; ctx.beginPath(); ctx.moveTo(-34, -3.4); ctx.lineTo(-62, -5); ctx.lineTo(-60, 5); ctx.lineTo(-34, 3.4); ctx.fill(); ctx.restore();
    }
    fillWith(body, white);
    // the folded wing with its black tip lies over the back; it opens when the bird takes off
    if (air < 1) {
      const fold = mixP(GAN_FOLD, GAN_BACK, q);
      ctx.save(); ctx.globalAlpha *= 1 - air;
      fillWith(fold, white); paintInside(body, "rgba(40,60,90,0.1)", fold);
      paintInside(fold, black, mixP("M -80 -30 L -34 -30 C -36 -14 -42 -8 -58 -4 L -80 10 Z", "M -80 -12 L -38 -12 C -39 -5 -41 0 -44 8 L -80 12 Z", q)); ctx.restore();
    }
    gannetHead(40 + 4 * q, -34 + 34 * q, 0);
    if (air > 0.05) wing(-1);
    else if (st !== "plunge") sinkVeil(body, q, st === "swim" ? (f.cy - top) / s * 100 : 0, -44, 34, f.ph);
    ctx.restore();
  }
  function moveGannet(f, F, k) {
    f.ph += 0.05 * k;
    const dt = k / 60;
    if (!f.st) { f.st = "float"; f.tm = rnd6(4, 14); }
    if (f.st === "wait") {
      f.cy = undefined;
      if ((f.tm -= dt) <= 0) {
        f.st = "plunge"; f.x = W * rnd6(0.15, 0.85); f.y = -40 * u; f.vx = f.dir * 1.4 * u; f.vy = 7 * u; f.wet = false;
      }
    } else if (f.st === "plunge" || f.st === "swim") {
      f.x += f.vx * k; f.y += f.vy * k;
      const top = waveY(f.x);
      if (!f.wet && f.y > top) {
        f.wet = true; splash(f.x); splash(f.x + f.dir * 6 * u); sfxSplash(0.6);
        for (let i = 0; i < 14; i++) bubbles.push({ x: f.x + (Math.random() - 0.5) * 14 * u, y: top + Math.random() * 30 * u, r: (1 + Math.random() * 2.5) * u, ph: Math.random() * TAU });
      }
      if (f.wet) {
        if (Math.random() < 0.3 * k) bubbles.push({ x: f.x - f.vx * 4, y: f.y - f.vy * 4, r: (0.8 + Math.random() * 1.5) * u, ph: Math.random() * TAU });
        if (f.st === "plunge") { f.vy *= Math.pow(0.93, k); f.vx *= Math.pow(0.96, k); if (f.vy < 0.4 * u) f.st = "swim"; }
        else {
          f.vy = Math.max(-1.3 * u, f.vy - 0.05 * u * k); f.vx *= Math.pow(0.99, k);
          if (f.y <= top) { f.st = "float"; f.tm = rnd6(8, 16); }
        }
      }
      f.cy = f.y;
    } else if (f.st === "float") {
      f.x += f.dir * 0.12 * u * k;
      if (f.x < 30 * u) f.dir = 1;
      if (f.x > W - 30 * u) f.dir = -1;
      f.cy = f.y = waveY(f.x);
      if ((f.tm -= f.nap > 0.3 ? 0 : dt) <= 0) { f.st = "fly"; f.air = 0; f.vx = f.dir * 0.6 * u; f.vy = 0; }
    } else if (f.st === "fly") {
      f.air = Math.min(1, (f.air || 0) + dt * 1.8);
      f.vx += (f.dir * 2.6 * u - f.vx) * 0.03 * k;
      f.vy = Math.max(-1.4 * u, f.vy - 0.025 * u * k);
      f.x += f.vx * k; f.y += f.vy * k;
      if (Math.random() < 0.2 * k && f.y > waveY(f.x) - 6 * u) ripples.push({ x: f.x, r: 1, a: 0.5 });
      f.cy = f.y;
      if (f.y < -50 * u) { f.st = "wait"; f.tm = rnd6(10, 26); }
    }
  }

  // A harbour porpoise: the small, shy whale of the North Sea. A round head without a beak, a low triangular fin,
  // and it swims off quickly when the diver comes near.
  const POR_BODY = "M 50 2 C 50 -5 44 -10 34 -12 C 18 -15 -10 -13 -30 -6 C -38 -3 -44 -1 -46 0 C -44 2 -38 4 -30 6 C -10 12 18 14 34 12 C 44 10 50 7 50 2 Z";
  const POR_DORSAL = "M 7 -10 C 0 -14 -6 -18.4 -11 -20.4 C -12 -16.4 -14 -12 -20 -6 Z";
  const POR_FLUKE = "M 2 0 C -4 -4 -10 -8 -16 -11 C -13 -5 -13 5 -16 11 C -10 8 -4 4 2 0 Z";
  const POR_FLIP = "M 0 0 C -3 5 -8 9 -12 10 C -9 5 -5 2 0 -1 Z";
  function drawPorpoise(f) {
    const s = f.s;
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100); ctx.rotate(Math.sin(f.ph) * 0.04);
    const back = sh("#3e464e"), belly = sh("#d8dcde");
    // the back half of the body beats up and down, and the fluke follows a little later
    const beat = tailBeat(8, -45, Math.sin(f.ph * 2.5) * 5), body = bendP(POR_BODY, beat.at);
    ctx.save(); ctx.translate(-44, beat.at(-44)); ctx.rotate(beat.turn - Math.cos(f.ph * 2.5) * 0.2); fillWith(P(POR_FLUKE), back); ctx.restore();
    fillWith(bendP(POR_DORSAL, beat.at), back);
    fillWith(body, back);
    paintInside(body, "rgba(180,195,205,0.35)", bendP("M 60 -3 C 30 -5 0 -4 -46 -1 L -46 20 L 60 20 Z", beat.at));
    paintInside(body, belly, bendP("M 60 2 C 30 0 0 3 -46 4 L -46 20 L 60 20 Z", beat.at));
    ctx.save(); ctx.translate(28, 6); ctx.rotate(0.3 + Math.sin(f.ph * 2) * 0.15); fillWith(P(POR_FLIP), back); ctx.restore();
    ctx.strokeStyle = "rgba(0,0,0,0.35)"; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(50, 3); ctx.quadraticCurveTo(46, 5, 42, 4); ctx.stroke();
    eye(40, -1, 1.5, "#0c0e10");
    ctx.restore();
  }
  function shyPorpoise(f, F, k) {
    if (near(f.x, f.cy || 0, 170 * u) > 0) { f.tx = Math.max(30 * u, Math.min(W - 30 * u, f.x + Math.sign(f.x - nearX || 1) * 300 * u)); f.vx = (f.vx || 0) * 1.03; }
  }

  // Plaice lie buried in the sand with only their eyes showing. Now and then, or when the diver comes close,
  // one shakes off the sand, glides a little way and settles again in a puff of sand.
  const FLAT_BODY = "M 46 0 C 44 -18 26 -30 0 -30 C -22 -30 -36 -18 -40 0 C -36 18 -22 30 0 30 C 26 30 44 18 46 0 Z";
  const FLAT_EDGE = "M 50.6 0 C 48.4 -20.3 28.6 -33.9 0 -33.9 C -24.2 -33.9 -39.6 -20.3 -44 0 C -39.6 20.3 -24.2 33.9 0 33.9 C 28.6 33.9 48.4 20.3 50.6 0 Z";
  const FLAT_TAIL = "M 0 -5 L -16 -13 C -12 -4 -12 4 -16 13 L 0 5 Z";
  function drawFlatfish(f) {
    const s = f.s, b = f.bury || 0, swim = f.go > 0;
    sandShadow(f, s * 0.45);
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100 * (f.view || 0.42));
    const body = sh("#8a7050"), fin = sh("#a08868"), spot = sh("#e8783a");
    ctx.save(); ctx.translate(-40, 0); ctx.rotate(Math.sin(f.ph * 3) * (swim ? 0.3 : 0.05)); fillWith(P(FLAT_TAIL), fin); ctx.restore();
    ctx.save(); ctx.scale(1.1, 1.12 + Math.sin(f.ph * 3) * (swim ? 0.06 : 0.01)); ctx.globalAlpha *= 0.85; fillWith(P(FLAT_BODY), fin); ctx.restore();
    fillWith(P(FLAT_BODY), body);
    ctx.save(); ctx.clip(P(FLAT_BODY)); ctx.fillStyle = spot;
    ctx.beginPath(); for (const [x, y, r] of [[24, -14, 4], [6, -20, 4.5], [-14, -12, 4], [14, 8, 4.5], [-6, 16, 4], [-26, 2, 3.5], [30, 10, 3], [-2, -2, 3.5]]) { ctx.moveTo(x + r, y); ctx.ellipse(x, y, r, r * 0.9, 0, 0, TAU); } ctx.fill();
    ctx.restore();
    if (b > 0.02) {
      // a layer of sand over the body
      ctx.save(); ctx.clip(P(FLAT_EDGE)); ctx.globalAlpha *= b * 0.9; ctx.fillStyle = water.sand[0]; ctx.fillRect(-70, -40, 130, 80);
      ctx.fillStyle = "rgba(0,0,0,0.18)"; ctx.beginPath(); for (let i = 0; i < 14; i++) { const x = -44 + (i * 37) % 90, y = -26 + (i * 23) % 52; ctx.moveTo(x + 2.5, y); ctx.arc(x, y, 2.5, 0, TAU); } ctx.fill();
      ctx.restore();
    }
    // the two eyes sit together on the upper side and always peek out
    for (const [x, y] of [[32, -10], [36, 3]]) {
      ctx.fillStyle = sh("#c8b890"); ctx.beginPath(); ctx.ellipse(x, y - 3, 4, 7, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = "#101010"; ctx.beginPath(); ctx.ellipse(x + 1, y - 4, 2, 4, 0, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }
  function moveFlatfish(f, F, k) {
    f.ph += 0.05 * k;
    const dt = k / 60;
    if (f.bury === undefined) { f.bury = 1; f.lift = 0; f.go = 0; f.rest = rnd6(8, 20); }
    if (f.go > 0) {
      f.go -= dt; f.x += f.dir * 1.1 * u * k * Math.min(1, f.go + 0.3);
      f.lift += (14 * u - f.lift) * 0.06 * k; f.bury = Math.max(0, f.bury - 0.08 * k);
      if (f.x < scene.floorL + 40 * u) f.dir = 1;
      if (f.x > scene.floorR - 40 * u) f.dir = -1;
      if (f.go <= 0) { f.go = 0; f.settle = true; }
    } else {
      f.lift = Math.max(0, f.lift - 0.4 * u * k);
      if (f.settle && f.lift === 0) { f.settle = false; puff(f.x, sandY(f.x) + 4 * u, 6); }
      if (f.lift === 0) f.bury = Math.min(1, f.bury + 0.008 * k);
      f.rest -= dt * (f.pace || 1);
      const scared = near(f.x, sandY(f.x), 90 * u) > 0;
      if ((scared && f.bury > 0.3) || f.rest <= 0) {
        f.go = rnd6(1.8, 3.2); f.rest = rnd6(12, 28);
        if (scared) f.dir = Math.sign(f.x - nearX) || 1;
        puff(f.x, sandY(f.x) + 4 * u, 5);
      }
    }
    f.cy = sandY(f.x) + 3 * u - f.lift;
  }

  // An Atlantic cod: olive and mottled, with three dorsal fins, two anal fins, a pale line along its side and a chin barbel.
  const COD_BODY = "M 50 2 C 48 -6 40 -11 26 -12 C 8 -13 -18 -10 -36 -5 C -40 -4 -42 -2 -42 0 C -42 2 -40 4 -36 5 C -18 9 8 12 26 11 C 40 10 48 8 50 2 Z";
  const COD_FINS = ["M 23 -11.5 L 19 -22 C 16 -23 12 -21 8 -12 L 10 -7 L 22 -7 Z", "M 4 -12 L -1 -21 C -5 -22 -10 -19 -14 -10.5 L -12 -5 L 3 -7 Z", "M -17 -9.8 L -22 -17 C -26 -17 -30 -13 -33 -6.5 L -32 -2 L -18 -4 Z", "M 2 11.6 L -3 19 C -7 19 -11 16 -14 10.5 L -12 5 L 2 6 Z", "M -17 9.6 L -22 16 C -26 16 -30 12 -33 6.5 L -32 2 L -18 4 Z"];
  const COD_SPOTS = spotPath([[20, -8.6, 2.2], [10, -6, 2], [0, -8.4, 2.2], [-10, -6, 2], [-20, -5.8, 1.8], [-29, -3, 1.5], [16, -2, 1.6], [-4, -2, 1.6], [26, 1, 1.4]]);
  const COD_BELLY = "M 47 5 C 34 5 20 3.8 4 3.8 C -14 3.8 -28 2.8 -40 1.6 C -40 3 -38.4 4.4 -36 5 C -18 9 8 12 26 11 C 36 10.4 43 8.6 47 5 Z";
  const COD_TAIL = "M 9 -4.5 C 1 -5 -8 -8 -14 -13 C -11 -5 -11 5 -14 13 C -8 8 1 5 9 4.5 Z";
  function drawCod(f) {
    const s = f.s;
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100);
    const body = sh("#8a8458"), fin = sh("#6e6a44"), mottle = sh("#5e5a38"), belly = sh("#e8e2cc");
    const w = tailSway(f.ph * 2, 8, -42, 3.5);
    swayTail(P(COD_TAIL), fin, w);
    fillWith(swayP(COD_FINS.join(" "), w), fin);
    fillWith(swayP(COD_BODY, w), body); fillWith(swayP(COD_BELLY, w), belly); fillWith(swayP(COD_SPOTS, w), mottle);
    ctx.strokeStyle = sh("#f0ead0"); ctx.lineWidth = 1.2; ctx.stroke(swayP("M 30.8 -6 C 12 -8 -14 -6.4 -40 -1", w));
    ctx.save(); ctx.translate(26, 2); ctx.rotate(0.4 + Math.sin(f.ph * 4) * 0.3); ctx.fillStyle = fin; ctx.beginPath(); ctx.ellipse(-5, 0, 7, 3, 0, 0, TAU); ctx.fill(); ctx.restore();
    ctx.strokeStyle = "rgba(0,0,0,0.3)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(32, -9); ctx.quadraticCurveTo(28, 0, 32, 9); ctx.stroke();
    ctx.strokeStyle = fin; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(44, 7); ctx.quadraticCurveTo(45, 11, 43 + Math.sin(f.ph * 2), 14); ctx.stroke();
    ctx.fillStyle = sh("#d8c890"); ctx.beginPath(); ctx.arc(40, -4, 3.2, 0, TAU); ctx.fill();
    eye(40.6, -4, 1.9, "#101010");
    ctx.restore();
  }

  // An Atlantic wolffish: a long grey-blue body with dark bands, a huge blunt head, and big crushing teeth
  // that stick out of its mouth. It rests on the bottom with its head up.
  const WOLF_BODY = "M 50 -6 C 50 -16 42 -22 28 -22 C 14 -22 2 -17 -12 -13 C -28 -9 -42 -7 -52 -5 L -52 0 L 44 0 C 48 -1 50 -3 50 -6 Z";
  const WOLF_DORSAL = "M 22 -21 C 4 -27 -22 -19 -52 -9 L -52 -2 L 20 -10 Z";
  const WOLF_TAIL = "M 0 -6 C -6 -10 -12 -8 -12 -3 C -12 0 -6 1 0 0 Z";
  function drawWolffish(f) {
    const s = f.s, gape = f.shell === undefined ? Math.max(0, Math.sin(f.ph * 0.4)) * 3 : f.threat * 6 + (1 - f.threat) * (f.shell > 0.05 ? Math.abs(Math.sin(f.ph * 4)) * 4 * f.shell : Math.max(0, Math.sin(f.ph * 0.4)) * 2);
    if (f.home === undefined) floorShade(f, f.x, f.cy + s * 0.04, s * 0.5); // in a den the stone would cut it off
    ctx.save(); ctx.translate(f.x, f.cy - s * 0.02); ctx.scale(faceOf(f) * s / 100, s / 100);
    const skin = sh("#6a7480"), band = sh("#3a424c"), fin = sh("#5a646e");
    ctx.save(); ctx.translate(-52, -2); ctx.rotate(Math.sin(f.ph * 1.5) * 0.15); fillWith(P(WOLF_TAIL), fin); ctx.restore();
    fillWith(P(WOLF_DORSAL), fin);
    fillWith(P(WOLF_BODY), skin);
    ctx.save(); ctx.clip(P(WOLF_BODY)); ctx.fillStyle = band;
    for (let i = 0; i < 8; i++) { const x = 18 - i * 9; ctx.beginPath(); ctx.moveTo(x, -26); ctx.lineTo(x - 4, -26); ctx.lineTo(x - 7, 2); ctx.lineTo(x - 3, 2); ctx.fill(); }
    ctx.fillStyle = sh("#9aa2aa"); ctx.beginPath(); ctx.ellipse(30, -1, 20, 4, 0, 0, TAU); ctx.fill();
    ctx.restore();
    ctx.fillStyle = sh("#4a525c"); ctx.beginPath(); ctx.moveTo(50, -7); ctx.quadraticCurveTo(46, -3 + gape, 38, -3 + gape * 0.5); ctx.lineTo(38, -5); ctx.closePath(); ctx.fill();
    ctx.fillStyle = sh("#f2ead8");
    for (const [x, y, d] of [[49, -7, 1], [46, -6.5, 1], [47.2, -4.8 + gape * 0.46, -1], [44.6, -3.8 + gape * 0.63, -1]]) { ctx.beginPath(); ctx.moveTo(x - 1.2, y); ctx.lineTo(x + 0.6, y + d * 3.4); ctx.lineTo(x + 1.6, y); ctx.fill(); }
    ctx.save(); ctx.translate(26, -4); ctx.rotate(0.6 + Math.sin(f.ph) * 0.1); ctx.fillStyle = fin; ctx.beginPath(); ctx.ellipse(-6, 0, 9, 4, 0, 0, TAU); ctx.fill(); ctx.restore();
    ctx.fillStyle = sh("#c8c0a0"); ctx.beginPath(); ctx.arc(39, -14, 3.4, 0, TAU); ctx.fill();
    eye(39.6, -14, 2, "#101010");
    ctx.restore();
  }

  // A school of herring: dozens of silver fish with blue-green backs, flashing as they turn.
  const HERRING = Array.from({ length: 18 }, (_, i) => [((i * 37) % 19) / 9.5 - 1, ((i * 53) % 17) / 8.5 - 1, i * 1.7]);
  function drawHerring(x, y, dir, L, ph) {
    for (const [ox, oy, p] of HERRING) {
      const fx = x + dir * ox * L * 2.2 + Math.sin(ph * 1.3 + p) * L * 0.08, fy = y + oy * L * 0.8 + Math.cos(ph + p) * L * 0.06, l = L * (0.8 + (p % 1) * 0.4);
      ctx.save(); ctx.translate(fx, fy); ctx.scale(dir, 1); ctx.rotate(Math.sin(ph * 0.9 + p * 2) * 0.18);
      ctx.fillStyle = sh("#2e5a6a");
      // a deeply forked tail
      ctx.save(); ctx.translate(-l * 0.4, 0); ctx.rotate(Math.sin(ph * 5 + p) * 0.25);
      ctx.beginPath(); ctx.moveTo(l * 0.03, 0); ctx.lineTo(-l * 0.16, -l * 0.15); ctx.lineTo(-l * 0.08, 0); ctx.lineTo(-l * 0.16, l * 0.15); ctx.closePath(); ctx.fill(); ctx.restore();
      ctx.beginPath(); ctx.moveTo(l * 0.46, 0); ctx.bezierCurveTo(l * 0.35, -l * 0.15, -l * 0.2, -l * 0.13, -l * 0.42, 0); ctx.bezierCurveTo(-l * 0.1, 0, l * 0.3, 0, l * 0.46, 0); ctx.fill();
      ctx.fillStyle = sh("#c8d6de"); ctx.beginPath(); ctx.moveTo(l * 0.46, 0); ctx.bezierCurveTo(l * 0.32, -l * 0.07, -l * 0.1, -l * 0.07, -l * 0.42, 0); ctx.bezierCurveTo(-l * 0.2, l * 0.12, l * 0.35, l * 0.13, l * 0.46, 0); ctx.fill();
      ctx.fillStyle = sh("#2e5a6a"); ctx.beginPath(); ctx.moveTo(l * 0.02, -l * 0.08); ctx.lineTo(-l * 0.06, -l * 0.2); ctx.lineTo(-l * 0.1, -l * 0.07); ctx.fill();
      const flash = Math.sin(ph * 2 + p * 3);
      if (flash > 0.75) { ctx.fillStyle = `rgba(255,255,255,${((flash - 0.75) * 2.6).toFixed(2)})`; ctx.beginPath(); ctx.ellipse(0, l * 0.02, l * 0.3, l * 0.05, 0, 0, TAU); ctx.fill(); }
      eye(l * 0.34, -l * 0.01, l * 0.028, "#101010");
      ctx.restore();
    }
  }

  // ---- the kelp forest ------------------------------------------------------------
  // A garibaldi: a bright orange damselfish, the colour of a goldfish, with rounded fins.
  const GAR_BODY = "M 44 2 C 42 -10 30 -20 10 -22 C -10 -23 -26 -14 -32 -4 L -32 4 C -26 14 -10 22 10 20 C 30 18 42 10 44 2 Z";
  const GAR_DORSAL = "M 26 -18 C 10 -30 -24 -28 -38 -6 L -28 0 L 22 -10 Z";
  const GAR_ANAL = "M 16 18 C 0 26 -24 24 -38 6 L -28 0 L 14 10 Z";
  const GAR_TAIL = "M 2 -4 C -6 -12 -18 -16 -22 -10 C -19 -4 -19 4 -22 10 C -18 16 -6 12 2 4 Z";
  function drawGaribaldi(f) {
    const s = f.s;
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100);
    const orange = sh("#f2701e"), fin = sh("#e05a14"), light = sh("#f8a050");
    ctx.save(); ctx.translate(-32, 0); ctx.rotate(Math.sin(f.ph * 2) * 0.25); fillWith(P(GAR_TAIL), fin); ctx.restore();
    fillWith(P(GAR_DORSAL), fin); fillWith(P(GAR_ANAL), fin);
    fillWith(P(GAR_BODY), orange);
    // the light falls from above: a deeper orange back, a paler belly
    paintInside(P(GAR_BODY), fin, P("M -40 -30 L 50 -30 L 50 -12 C 30 -9 0 -9 -40 -8 Z"));
    paintInside(P(GAR_BODY), light, P("M -40 8 C 0 6 30 6 50 5 L 50 30 L -40 30 Z"));
    // rows of scales, a slightly paler edge to the fins, and a deeper notch where the dorsal fin rises
    ctx.save(); ctx.clip(P(GAR_BODY)); ctx.strokeStyle = fin; ctx.lineWidth = 0.8;
    for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { const x = 14 - i * 8 - (r % 2) * 4, y = -8 + r * 7; ctx.beginPath(); ctx.arc(x, y, 3.4, -1.2, 1.2); ctx.stroke(); }
    ctx.restore();
    ctx.strokeStyle = light; ctx.lineWidth = 1; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(24, -19); ctx.bezierCurveTo(8, -30, -22, -28, -37, -7); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(14, 19); ctx.bezierCurveTo(0, 26, -22, 24, -37, 7); ctx.stroke();
    ctx.save(); ctx.translate(16, 4); ctx.rotate(0.4 + Math.sin(f.ph * 4) * 0.35); ctx.fillStyle = fin; ctx.beginPath(); ctx.ellipse(-5, 0, 7, 3.2, 0, 0, TAU); ctx.fill(); ctx.restore();
    ctx.strokeStyle = fin; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(42.6, 3.6); ctx.quadraticCurveTo(39.5, 6, 36, 5); ctx.stroke();
    // the standard eye: a dark dot with a small light catch
    ctx.fillStyle = "#101418"; ctx.beginPath(); ctx.arc(32.4, -6, 3, 0, TAU); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.85)"; ctx.beginPath(); ctx.arc(31.4, -7, 1, 0, TAU); ctx.fill();
    ctx.restore();
  }
  // A leopard shark: slim and bronze-grey, with dark saddles across its back and spots on its sides.
  const LEOPARD = {
    body: "M 50 1 C 47 -2.4 42 -4.6 35 -5.6 C 26 -6.8 14 -7.2 4 -6.6 C -8 -5.8 -22 -3.4 -38 -1.7 L -38 1.7 C -31 2 -25 2.8 -18 3.8 C -4 5.6 12 6 26 5.4 C 38 4.8 47 3.6 50 1 Z",
    back: "M 50 1 C 47 -2.4 42 -4.6 35 -5.6 C 26 -6.8 14 -7.2 4 -6.6 C -8 -5.8 -22 -3.4 -38 -1.7 C -22 -1.8 -8 -2.6 4 -3.4 C 16 -4 28 -3.8 36 -3 C 42 -2.2 47 -0.6 50 1 Z",
    belly: "M 50 1 C 42 2.2 34 2.4 26 2.4 C 12 2.2 -4 2 -18 1.4 C -25 1 -31 1.1 -38 1.6 L -38 1.7 C -31 2 -25 2.8 -18 3.8 C -4 5.6 12 6 26 5.4 C 38 4.8 47 3.6 50 1 Z",
    dorsal: "M 11 -5.4 C 8 -10.6 3 -14.4 -3 -15.6 C -2 -11 -2.6 -8 -5 -4.6 Z", second: "M -13 -4 C -16 -8.4 -20 -11 -25 -11.6 C -24 -8 -24 -5 -26 -2 Z",
    tail: "M 5 -1.5 C -2 -3.4 -11 -7.6 -21 -11 C -18 -6.6 -12 -3 -10 -0.4 C -10 2.4 -11 4.4 -13 6 C -8 5.4 -2 2.8 5 1.5 Z",
    eye: [40.6, -2, 1.2], mouth: "M 46.6 2.6 Q 43 2.6 40 3.8", beat: 2.6,
    // saddles over the back that bend with it, with a spot between every two
    paint: (w, body) => {
      ctx.save(); ctx.clip(body); ctx.fillStyle = sh("#2e2a26"); ctx.fill(swayP(LEO_SADDLES, w));
      ctx.beginPath(); for (const [x, y] of LEO_SPOTS) { const px = w.to(x), py = y + w.at(x); ctx.moveTo(px + 1.5, py); ctx.ellipse(px, py, 1.5, 1.1, 0, 0, TAU); } ctx.fill(); ctx.restore();
    },
  };
  const LEO_SADDLES = [[34, 0.8], [14.6, 1.1], [3, 1.15], [-8.4, 1.05], [-19, 0.85], [-28, 0.65]].map(([x, m]) => `M ${x - 3.8 * m} -12 L ${x + 3.8 * m} -12 C ${x + 4 * m} ${-5 * m} ${x + 3 * m} ${-1.6 * m} ${x} ${-1.4 * m} C ${x - 3 * m} ${-1.6 * m} ${x - 4 * m} ${-5 * m} ${x - 3.8 * m} -12 Z`).join(" ");
  const LEO_SPOTS = [[9, -1.4], [-2.4, -1.2], [-13.6, -0.8], [-23.6, -0.4], [9, -5], [-2.6, -4.8], [-14, -3.6], [38.6, 0.4], [17, 0.9], [4, 0.9], [-8, 0.8]];
  function drawLeopardShark(f) {
    const s = f.s;
    sandShadow(f, s * 0.35);
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f), 1); ctx.rotate(Math.sin(f.ph) * 0.02);
    sharkForm(s, sh("#8a8676"), sh("#e8e4d8"), f.ph, Object.assign({}, REEF_SHARK, LEOPARD));
    ctx.restore();
  }

  // ---- the Sargasso Sea -----------------------------------------------------------
  // A Portuguese man o' war: a long, lopsided balloon of gas that floats on the waves, raised at one end, with a low
  // wavy crest along the top that works as a sail, and long stinging tentacles in bunches below.
  const MOW_FLOAT = "M -42 2 C -46 -6 -38 -12 -20 -13 C 0 -14 22 -16 36 -22 C 46 -26 50 -14 44 -4 C 40 2 30 4 18 4 C -2 5 -24 5 -42 2 Z";
  const MOW_CREST = "M -30 -12 C -27 -19 -21 -20 -17 -15 C -13 -22 -6 -23 -2 -16 C 2 -24 10 -25 14 -18 C 18 -26 27 -28 30 -21 C 34 -28 42 -30 40 -20 Z";
  function drawManowar(f) {
    const s = f.s, tl = f.tl || 320;
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100); ctx.rotate(Math.sin(f.ph * 1.3) * 0.06 + (f.heel || 0));
    // tentacles first, hanging deep below
    ctx.lineCap = "round";
    for (let i = 0; i < 7; i++) {
      const x0 = -26 + i * 8, len = tl * (0.55 + ((i * 37) % 10) / 22);
      ctx.strokeStyle = sh(i % 2 ? "#5a6ae0" : "#8a5ad8"); ctx.lineWidth = i % 3 ? 1.1 : 1.8; ctx.globalAlpha = 0.75;
      ctx.beginPath(); ctx.moveTo(x0, 4);
      for (let j = 1; j <= 10; j++) { const fr = j / 10; ctx.lineTo(x0 + Math.sin(f.ph * 1.2 - fr * 5 + i) * 8 * fr, 4 + len * fr); }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    // the cluster of polyps under the float
    ctx.fillStyle = sh("#6a5ad8");
    for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.ellipse(-24 + i * 6, 6 + (i % 3) * 2, 3.4, 4.6, 0, 0, TAU); ctx.fill(); }
    ctx.globalAlpha = 0.85; fillWith(P(MOW_FLOAT), sh("#8a9ae8")); ctx.globalAlpha = 1;
    // the crest is its sail: it stands up higher when the wind gets up
    const sail = f.sail === undefined ? 1 : f.sail;
    ctx.save(); ctx.translate(0, -15); ctx.scale(1, sail); ctx.translate(0, 15);
    fillWith(P(MOW_CREST), sh("#b8a8f0"));
    ctx.strokeStyle = sh("#e87ab0"); ctx.lineWidth = 1.6; ctx.stroke(P(MOW_CREST));
    ctx.strokeStyle = sh("#d8c8f8"); ctx.lineWidth = 0.8; ctx.beginPath(); for (let i = 0; i < 5; i++) { ctx.moveTo(-22 + i * 13, -17 - i * 1.6); ctx.lineTo(-21 + i * 13, -12 - i * 1.4); } ctx.stroke();
    ctx.restore();
    underVeil(P(MOW_FLOAT));
    ripple(-40, 40, f.ph);
    ctx.restore();
  }
  // A blue dragon (Glaucus): a tiny blue sea slug that floats upside down at the surface, with fans of fingers.
  function drawGlaucus(f) {
    const s = f.s;
    ctx.save(); ctx.translate(f.x, f.cy + s * 0.12); ctx.scale(faceOf(f) * s / 100, s / 100); ctx.rotate(Math.sin(f.ph) * 0.05 + (f.nibble || 0) * (0.12 + Math.sin(f.ph * 4) * 0.07));
    const deep = sh("#1a3ad8"), pale = sh("#8ab8f0"), tip = sh("#2a5ae8");
    ctx.lineCap = "round";
    const tips = [];
    ctx.strokeStyle = pale; ctx.lineWidth = 3; ctx.beginPath();
    for (const [cx, n, len] of [[24, 6, 22], [2, 7, 26], [-20, 6, 20]]) {
      for (let i = 0; i < n; i++) {
        const a = -Math.PI * 0.85 + (i / (n - 1)) * Math.PI * 0.7, w = Math.sin(f.ph * 2 + i + cx) * 0.06;
        for (const side of [1, -1]) {
          const ex = cx + Math.cos(a + w) * len * 0.6, ey = side * Math.sin(a + w) * -len;
          ctx.moveTo(cx, 0); ctx.lineTo(ex, ey); tips.push(ex, ey);
        }
      }
    }
    ctx.stroke();
    ctx.fillStyle = tip; ctx.beginPath(); for (let i = 0; i < tips.length; i += 2) { ctx.moveTo(tips[i] + 1.8, tips[i + 1]); ctx.arc(tips[i], tips[i + 1], 1.8, 0, TAU); } ctx.fill();
    ctx.fillStyle = pale; ctx.beginPath(); ctx.moveTo(50, 0); ctx.bezierCurveTo(46, -6, 30, -6, 0, -5); ctx.bezierCurveTo(-20, -4, -40, -2, -54, 0); ctx.bezierCurveTo(-40, 2, -20, 4, 0, 5); ctx.bezierCurveTo(30, 6, 46, 6, 50, 0); ctx.fill();
    ctx.fillStyle = deep; ctx.beginPath(); ctx.moveTo(47, 0); ctx.bezierCurveTo(40, -2.4, 20, -2, 0, -1.8); ctx.bezierCurveTo(-20, -1.5, -38, -0.8, -51, 0); ctx.bezierCurveTo(-38, 0.8, -20, 1.5, 0, 1.8); ctx.bezierCurveTo(20, 2, 40, 2.4, 47, 0); ctx.fill(); // it narrows with the body
    ctx.restore();
  }

  // ---- the Arctic Sea -----------------------------------------------------------------
  // An icefish: almost see-through and pale, with a long flat snout like a duck's bill and big fanning fins.
  // Its blood has no red colour at all.
  const ICE_BODY = "M 52 -0.6 C 49 -3.4 40 -3.8 34 -5.6 C 28 -8 20 -9 10 -9 C -8 -8.6 -26 -5.4 -38 -2.8 C -41 -1.4 -41 1.4 -38 2.8 C -24 6 -4 8.4 12 8 C 24 7.6 32 5.6 40 3.8 C 46 2.8 52 2 52 -0.6 Z";
  const ICE_BANDS = [14, 4, -6, -16, -26].map((x, i) => { const h = 8.6 - i * 1.1; return `M ${x - 1.6} ${-h} C ${x - 4.4} -4 ${x - 4.6} 0 ${x - 3} ${h * 0.56} C ${x - 1.4} 0 ${x - 0.8} -4 ${x + 1.6} ${-h - 0.1} Z`; }).join(" ");
  const ICE_D1 = "M 15 -7.6 C 12 -15 8 -22 2 -23 C -1 -18 -1.6 -13 -1 -7.6 L 1 -5 L 13 -5 Z";
  const ICE_D2 = "M -5 -7 C -10 -16 -20 -17 -34 -12 C -35 -8 -35 -5 -35 -3 L -32 -1 L -5 -4 Z M -4 6.6 C -10 13 -20 14 -33 10 C -34 7 -35 5 -35 3 L -32 1 L -4 3 Z";
  const ICE_TAIL = "M 5 -2.8 C -4 -4 -11 -10 -17 -10 C -20 -4 -20 4 -17 10 C -11 10 -4 4 5 2.8 Z";
  const ICE_PEC = "M 3 -4 C -6 -9 -19 -9 -25 -2 C -28 6 -21 14 -11 14 C -2 13 4 5 3 -4 Z";
  const ICE_RAYS = "M 0 -2 L -22 -3 M 0 -1 L -24 3 M 0 0 L -20 9 M 1 1 L -13 12.4 M 2 2 L -5 12";
  const ICE_LEG = "M 5 -2 C 3 4 -4 10 -13 14 C -12 7 -8 1 -4 -3 Z";
  function drawIcefish(f) {
    const s = f.s;
    sandShadow(f, s * 0.3);
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100);
    const body = sh("#dfe8ea"), band = sh("#a8b8bc"), dark = sh("#3a4a50"), w = tailSway(f.ph * 2, 4, -38, 3);
    ctx.globalAlpha *= 0.9;
    swayTail(P(ICE_TAIL), band, w);
    fillWith(P(ICE_D1), dark); fillWith(swayP(ICE_D2, w), band);
    // the long fins under its throat, on which it rests
    ctx.save(); ctx.translate(26, 5); ctx.rotate(Math.sin(f.ph * 1.2) * 0.12); fillWith(P(ICE_LEG), dark); ctx.restore();
    fillWith(swayP(ICE_BODY, w), body); fillWith(swayP(ICE_BANDS, w), band);
    ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.fill(swayP("M 46 2.2 C 34 3 24 5 10 4.6 C -8 4.4 -24 3 -36 1.4 L -37 2.9 C -24 6 -4 8.4 12 8 C 24 7.6 32 5.6 40 3.8 Z", w));
    // the big breast fin fans at its side
    ctx.save(); ctx.translate(20, 3); ctx.rotate(-0.12 + Math.sin(f.ph * 2.5) * 0.16); ctx.scale(0.86, 0.68 + 0.18 * Math.cos(f.ph * 2.5));
    fillWith(P(ICE_PEC), band); ctx.strokeStyle = body; ctx.lineWidth = 1; ctx.lineCap = "round"; ctx.stroke(P(ICE_RAYS)); ctx.restore();
    ctx.strokeStyle = dark; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(51, 0.2); ctx.quadraticCurveTo(42, 0.2, 34.6, 1.6); ctx.stroke();
    eye(32, -4, 2.8, "#1a2024");
    ctx.restore();
  }
  // A leopard seal: long and slender with a huge reptile-like head, a wide grin of a gape, and dark spots.
  const LEO_BODY = "M 50 -2 C 48 -8 42 -12 32 -12 C 24 -12 18 -10 12 -9 C -6 -8 -26 -6 -40 -3 C -46 -2 -50 -1 -52 0 C -50 2 -46 3 -40 4 C -26 7 -6 9 12 9 C 22 9 32 7 40 5 C 46 4 50 2 50 -2 Z";
  const LEO_FLIP = "M 0 0 C 4 6 2 16 -6 22 C -9 23 -10 20 -8 16 C -4 10 -4 4 -4 0 C -4 -4 1 -4 0 0 Z";
  const LEO_HIND = "M 0 -1 C -6 -6 -12 -8 -16 -6 C -12 -2 -12 2 -16 6 C -12 8 -6 6 0 1 Z";
  function drawLeopardSeal(f) {
    const s = f.s, sw = Math.sin(f.ph * 2);
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100); ctx.rotate(Math.sin(f.ph) * 0.03);
    const back = sh("#5a626a"), belly = sh("#c8ccd0"), spot = sh("#2e343a");
    ctx.save(); ctx.translate(-50, 0); ctx.rotate(sw * 0.3); fillWith(P(LEO_HIND), back); ctx.restore();
    ctx.save(); ctx.translate(16, 5); ctx.rotate(0.4 + sw * 0.25); fillWith(P(LEO_FLIP), sh("#4a5258")); ctx.restore();
    fillWith(P(LEO_BODY), back);
    ctx.save(); ctx.clip(P(LEO_BODY));
    ctx.fillStyle = belly; ctx.beginPath(); ctx.ellipse(10, 9, 50, 7, 0.02, 0, TAU); ctx.fill();
    ctx.fillStyle = spot;
    for (const [x, y, r] of [[20, -4, 1.6], [8, -6, 2], [-4, -3, 1.6], [-16, -4, 1.8], [-28, -2, 1.4], [14, 4, 1.4], [0, 5, 1.6], [-12, 4, 1.4], [28, 3, 1.2], [-36, 1, 1.2]]) { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); }
    ctx.restore();
    ctx.strokeStyle = spot; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(50, 0); ctx.quadraticCurveTo(44, 4, 34, 0); ctx.stroke();
    if (f.yawn > 0.02) {
      // a yawn: the lower jaw drops and shows a pink mouth full of teeth
      const a = f.yawn * 0.85, tip = (x, y) => [33 + Math.cos(a) * x - Math.sin(a) * y, Math.sin(a) * x + Math.cos(a) * y];
      ctx.fillStyle = sh("#c8707a"); ctx.beginPath(); ctx.moveTo(32, -0.6); ctx.lineTo(50, -0.6); ctx.lineTo(...tip(16, 1)); ctx.lineTo(...tip(-1, 3)); ctx.fill();
      ctx.save(); ctx.translate(33, 0); ctx.rotate(a); fillWith(P("M -3 0.5 L 15 0.5 C 17 2.4 14 4.6 8 5.4 C 3 6 -2 7 -5 6 Z"), belly);
      ctx.fillStyle = sh("#f2ece0"); for (const x of [6, 9.5, 13]) { ctx.beginPath(); ctx.moveTo(x - 0.9, 0.8); ctx.lineTo(x, -2.4); ctx.lineTo(x + 0.9, 0.8); ctx.fill(); } ctx.restore();
      ctx.beginPath(); for (const x of [40, 44, 48]) { ctx.moveTo(x - 0.9, -0.8); ctx.lineTo(x, 2.4); ctx.lineTo(x + 0.9, -0.8); } ctx.fill();
      ctx.fillStyle = spot;
    }
    eye(39, -6.5, 1.8, "#101214");
    ctx.fillStyle = "#101214"; ctx.beginPath(); ctx.arc(49, -3, 0.8, 0, TAU); ctx.fill();
    ctx.save(); ctx.translate(20, 6); ctx.rotate(0.2 - sw * 0.25); fillWith(P(LEO_FLIP), back); ctx.restore();
    ctx.restore();
  }
  // A swarm of krill: dozens of tiny pink shrimp, the food of whales, penguins and seals.
  const KRILL = Array.from({ length: 34 }, (_, i) => [Math.cos(i * 2.4) * ((i * 37) % 100) / 100, Math.sin(i * 2.4) * ((i * 53) % 100) / 100 * 0.6, (i * 0.7) % TAU]);
  function drawKrill(f) {
    const s = f.s, d = faceOf(f), l = Math.max(3, s * 0.08);
    ctx.save(); ctx.translate(f.x, f.cy);
    ctx.strokeStyle = sh("#e86a5a"); ctx.lineCap = "round"; ctx.lineJoin = "round";
    const pts = KRILL.map(([ox, oy, p]) => [ox * s * 0.5 + Math.sin(f.ph * 0.7 + p) * s * 0.05, oy * s * 0.5 + Math.cos(f.ph * 0.9 + p) * s * 0.04]);
    if (f.shun) pts.forEach((q, i) => { const [mx, my] = krillDodge(f, i, q[0], q[1]); q[0] += mx; q[1] += my; });
    // each has its own slant, rising and sinking on its paddling legs; to and from its own axes: a forward, b down
    KRILL.forEach(([, , p], i) => { const a = Math.sin(f.ph * 0.6 + p * 1.7) * 0.5 - 0.12; pts[i].push(Math.cos(a) * l, Math.sin(a) * l, p); });
    const to = (q, a, b, first) => { const x = q[0] + d * (q[2] * a - q[3] * b), y = q[1] + q[3] * a + q[2] * b; if (first) ctx.moveTo(x, y); else ctx.lineTo(x, y); };
    // the body: a straight front and a tail that bends down
    ctx.lineWidth = Math.max(1, l * 0.27); ctx.beginPath();
    for (const q of pts) { to(q, 0.5, 0, 1); to(q, 0.05, -0.05); to(q, -0.28, 0.04); to(q, -0.5, 0.2); }
    ctx.stroke();
    // the tail fan, the paddling legs and the feelers
    ctx.lineWidth = Math.max(0.6, l * 0.09); ctx.beginPath();
    for (const q of pts) {
      to(q, -0.5, 0.2, 1); to(q, -0.75, 0.2); to(q, -0.5, 0.2, 1); to(q, -0.66, 0.42);
      for (let j = 0; j < 4; j++) { const w = Math.sin(f.ph * 7 + q[4] - j * 0.9) * 0.08; to(q, 0.24 - j * 0.15, 0.05, 1); to(q, 0.18 - j * 0.15 + w, 0.32); }
      to(q, 0.5, 0, 1); to(q, 0.95, -0.12);
    }
    ctx.stroke();
    ctx.fillStyle = "#101010"; ctx.beginPath();
    for (const q of pts) { const x = q[0] + d * (q[2] * 0.42 + q[3] * 0.04), y = q[1] + q[3] * 0.42 - q[2] * 0.04; ctx.moveTo(x + l * 0.09, y); ctx.arc(x, y, l * 0.09, 0, TAU); }
    ctx.fill();
    ctx.restore();
  }
  // A Greenland shark: slow, grey-brown and ancient, with small fins. It can live for four hundred years.
  // It is a sluggish cigar: as thick at the chest as near the tail, a blunt round head, and fins that look too small for it.
  const GREEN_BODY = "M 49 1 C 50 -6 44 -11 34 -12 C 14 -14 -12 -13.5 -28 -8 C -33 -6 -36 -4.4 -40 -4 L -40 3.4 C -35 4 -32 6 -26 7.6 C -10 12.5 16 14 34 11.6 C 44 10 49 6.5 49 1 Z";
  const GREEN_BELLY = "M 49 3 C 36 8 -6 7.4 -33.4 5 C -31 5.9 -29 6.8 -26 7.6 C -10 12.5 16 14 34 11.6 C 43 10 48 7.5 49 3 Z";
  const GREEN_TAIL = "M 3 -4 C -3 -6 -9 -11 -15 -14 C -14 -8 -12 -3 -11 0 C -12 4 -12 7 -13 11 C -8 9 -2 6 3 3.4 Z";
  const GREEN_LIGHT = "M 43.89 -9.01 C 41.36 -10.56 38.00 -11.60 34 -12 C 14 -14 -12 -13.5 -28 -8 C -12 -10.6 14 -11 34 -8.6 C 38 -8 41 -8.2 43.89 -9.01 Z";
  const GREEN_FINS = "M 0 -10 C -3 -15 -7 -17.4 -13 -18 C -12 -14 -12 -11 -13.6 -8 Z M -21 -6 C -23 -10 -26 -12.4 -31 -12.8 C -30 -9 -30 -6 -31 -3 Z M -16 8 C -18 11.6 -21.6 13.6 -26 13.8 C -25 11 -25 8 -26 5 Z";
  function drawGreenland(x, y, dir, L, ph) {
    const skin = sh("#4e4a44"), pale = sh("#7a766c"), mark = sh("#36322e");
    ctx.save(); ctx.translate(x, y); ctx.scale(dir * L / 100, L / 100); ctx.rotate(Math.sin(ph) * 0.02);
    ctx.fillStyle = skin;
    const w = tailSway(ph * 1.6, 12, -39, 3), body = swayP(GREEN_BODY, w);
    swayTail(P(GREEN_TAIL), skin, w);
    fillWith(swayP(GREEN_FINS, w), skin);
    fillWith(body, skin); fillWith(swayP(GREEN_BELLY, w), pale);
    fillWith(swayP(GREEN_LIGHT, w), "rgba(220,235,240,0.12)");
    ctx.fillStyle = mark; ctx.beginPath();
    for (const [x0, y0, r] of [[24, -6, 1], [14, -8, 1.3], [4, -4, 0.9], [-8, -7, 1.4], [-18, -3, 1], [12.6, -1.6, 0.9], [6, 2, 1.1], [-6, 0, 0.9], [-26, -4, 1.1], [-14, 3, 0.8], [32, -8, 0.8]]) { const px = w.to(x0), py = y0 + w.at(x0); ctx.moveTo(px + r * 1.5, py); ctx.ellipse(px, py, r * 1.5, r, 0, 0, TAU); } ctx.fill();
    ctx.strokeStyle = mark; ctx.lineWidth = 0.7; ctx.lineCap = "round"; ctx.beginPath();
    for (let i = 0; i < 5; i++) { ctx.moveTo(26 - i * 1.9, -2); ctx.lineTo(25.4 - i * 1.9, 3); }
    ctx.moveTo(45, 6.4); ctx.quadraticCurveTo(39, 5.2, 35, 7.4); ctx.stroke();
    ctx.save(); ctx.translate(18, 8); ctx.rotate(0.15 + Math.sin(ph) * 0.1); ctx.fillStyle = mark; ctx.beginPath(); ctx.moveTo(2, 0); ctx.quadraticCurveTo(-2, 6, -9, 8); ctx.quadraticCurveTo(-7, 3, -6, 0); ctx.quadraticCurveTo(-2, -2.4, 2, 0); ctx.fill(); ctx.restore();
    eye(40, -3, 1.1, "#0b0f12");
    // a pale copepod hangs from its eye, as on many real Greenland sharks
    ctx.strokeStyle = sh("#e8e0b0"); ctx.lineWidth = 0.8;
    ctx.beginPath(); ctx.moveTo(40, -3); ctx.quadraticCurveTo(38, -3 + Math.sin(ph * 2), 35, -2); ctx.stroke();
    ctx.restore();
  }

  // ---- the deep sea ----------------------------------------------------------------
  // A vampire squid: dark red, with big blue eyes and a cape of webbed arms. Now and then it turns its cape
  // inside out over its body, so only soft spines show.
  const VAMP_MANTLE = "M 44 0 C 44 -12 32 -18 16 -18 C 4 -18 -4 -14 -8 -8 L -8 8 C -4 14 4 18 16 18 C 32 18 44 12 44 0 Z";
  const VAMP_FIN = "M 30 -15 C 34 -26 26 -30 20 -24 C 18 -21 20 -17 24 -16 Z";
  function drawVampire(f) {
    const s = f.s, cloak = f.cloak || 0;
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100); ctx.rotate(-1.15 + Math.sin(f.ph * 0.6) * 0.06);
    const body = sh("#5a1424"), web = sh("#2a0810"), spine = sh("#e8c8d0");
    const flap = Math.sin(f.ph * 2) * 0.25;
    for (const sd of [1, -1]) { ctx.save(); ctx.scale(1, sd); ctx.translate(26, -18); ctx.rotate(flap * sd); ctx.translate(-26, 18); fillWith(P(VAMP_FIN), body); ctx.restore(); }
    fillWith(P(VAMP_MANTLE), body);
    ctx.fillStyle = "rgba(255,255,255,0.08)"; ctx.beginPath(); ctx.ellipse(20, -8, 18, 5, 0, 0, TAU); ctx.fill();
    // eight arms spread like the ribs of an umbrella, with the dark web stretched between them.
    // Normally the umbrella trails behind; when it is startled it folds forward over the body like a cape.
    const open = 1 + Math.sin(f.ph * 1.5) * 0.12 * (1 - cloak);
    const tips = [];
    for (let i = 0; i < 8; i++) { const a = Math.PI + (i - 3.5) * 0.17 * open, len = 40 - Math.abs(i - 3.5) * 2.2; tips.push([-6 + Math.cos(a) * len, Math.sin(a) * len * 1.25]); }
    ctx.save(); ctx.translate(-6, 0); const fold = 1 - 2 * cloak; ctx.scale(Math.abs(fold) < 0.14 ? (fold < 0 ? -0.14 : 0.14) : fold, 1); ctx.translate(6, 0);
    // (never edge-on: that would leave a loose hairline)
    ctx.fillStyle = web; ctx.globalAlpha *= 0.9;
    const rib = ([tx, ty]) => [-6 + (tx + 6) * 0.5, ty * 0.62], last = tips[tips.length - 1];
    ctx.beginPath(); ctx.moveTo(-6, tips[0][1] * 0.34);
    tips.forEach(([tx, ty], i) => { if (i === 0) ctx.quadraticCurveTo(...rib(tips[0]), tx, ty); else { const [px, py] = tips[i - 1]; ctx.quadraticCurveTo((px + tx) / 2 + 6, (py + ty) / 2, tx, ty); } });
    ctx.quadraticCurveTo(...rib(last), -6, last[1] * 0.34); ctx.closePath(); ctx.fill();
    ctx.globalAlpha /= 0.9;
    ctx.strokeStyle = body; ctx.lineWidth = 2.6; ctx.lineCap = "round";
    ctx.beginPath(); for (const [tx, ty] of tips) { ctx.moveTo(-6, ty * 0.34); ctx.quadraticCurveTo(...rib([tx, ty]), tx, ty); } ctx.stroke();
    // soft spines (cirri) along the arms, on the side that shows when it is cloaked
    ctx.strokeStyle = spine; ctx.lineWidth = 0.9; ctx.globalAlpha *= 0.4 + cloak * 0.6;
    ctx.beginPath(); for (const [tx, ty] of tips) for (let j = 1; j < 4; j++) { const fx = -6 + (tx + 6) * j / 4, fy = ty * j / 4; ctx.moveTo(fx, fy); ctx.lineTo(fx - 1.5, fy + (ty > 0 ? 3 : -3)); } ctx.stroke();
    ctx.globalAlpha = 1;
    if (cloak < 0.4) { ctx.fillStyle = sca("#7ae8ff", 0.85); for (const [tx, ty] of tips) { ctx.beginPath(); ctx.arc(tx, ty, 1.6, 0, TAU); ctx.fill(); } }
    ctx.restore();
    if (cloak < 0.7) {
      ctx.fillStyle = sca("#58d8ff", 0.25); ctx.beginPath(); ctx.arc(2, -5, 9, 0, TAU); ctx.fill();
      ctx.fillStyle = sc("#58d8ff"); ctx.beginPath(); ctx.arc(2, -5, 5, 0, TAU); ctx.fill();
      eye(2.6, -5, 2.6, "#06121a");
    }
    ctx.restore();
  }
  // A dumbo octopus: soft and pale pink, it flaps the two ear-like fins on its head, like Dumbo the elephant.
  const DUMBO_HEAD = "M 0 -46 C 18 -46 26 -30 24 -14 C 22 -4 14 2 0 2 C -14 2 -22 -4 -24 -14 C -26 -30 -18 -46 0 -46 Z";
  const DUMBO_EAR = "M 0 0 C 8 -10 22 -12 26 -4 C 28 2 18 6 0 4 Z";
  const DUMBO_SKIRT = "M -8 -14 C -22 -10 -34 20 -28 34 C -20 28 -12 34 -6 30 C 0 36 6 30 12 34 C 18 30 26 34 30 30 C 34 20 22 -10 8 -14 Z";
  function drawDumbo(f) {
    const s = f.s, para = f.para || 0, down = f.down || 0, sat = f.landed ? 1 : 0;
    // sinking, it holds its ears still and its skirt wide, like a parachute
    const flap = Math.sin(f.ph * 3) * (1 - 0.9 * Math.max(para, sat)) - para * 0.9;
    ctx.save(); ctx.translate(f.x, f.cy + Math.sin(f.ph * 0.6) * 5 * u * (1 - down)); ctx.scale(faceOf(f) * s / 100, s / 100); ctx.rotate((0.25 + Math.sin(f.ph * 0.5) * 0.05) * (1 - Math.max(para, down)) + Math.sin(f.ph * 0.5) * 0.08 * para);
    const skin = sh("#f0a888"), dark = sh("#d8806a");
    ctx.save(); ctx.translate(0, 2); ctx.scale((1 - flap * 0.06) * (1 + para * 0.45), (1 + flap * 0.08) * (1 - para * 0.25)); fillWith(P(DUMBO_SKIRT), dark); ctx.restore();
    ctx.save(); ctx.translate(-18, -30); ctx.scale(-1, 1); ctx.rotate(-flap * 0.4); fillWith(P(DUMBO_EAR), dark); ctx.restore();
    fillWith(P(DUMBO_HEAD), skin);
    ctx.fillStyle = "rgba(255,255,255,0.18)"; ctx.beginPath(); ctx.ellipse(6, -34, 9, 6, -0.4, 0, TAU); ctx.fill();
    ctx.save(); ctx.translate(18, -30); ctx.rotate(flap * 0.4); fillWith(P(DUMBO_EAR), skin); ctx.restore();
    eye(10, -16, 4, "#1a0e0a");
    ctx.restore();
  }
  // A viperfish: a slim black hunter with needle fangs too big for its mouth, a lure on a long fin ray,
  // and a row of lights along its belly.
  const VIP_BODY = "M 43 -4.4 C 41 -11 32 -13.4 20 -12.4 C 0 -10.4 -24 -5.6 -46 -2.2 C -48.4 -1 -48.4 1 -46 2.2 C -24 4.6 -4 7.6 14 8.6 C 20 8.6 23 6 23.4 2 C 31 1.4 39 -0.6 43 -4.4 Z";
  const VIP_SHEEN = "M 27 -7 C 18 -10.4 -14 -6.4 -45 -1.4 C -46 -0.8 -46 0.2 -45 0.4 C -20 -0.4 14 -0.6 27 -7 Z";
  const VIP_TAIL = "M 6 -2.2 C -1 -2.4 -8 -6 -15 -11 C -12 -4 -11 -1 -11 0 C -11 1 -12 4 -15 11 C -8 6 -1 2.4 6 2.2 Z";
  const VIP_FINS = "M -27 -4 C -30 -9 -34 -11 -38 -11 C -38 -7 -39 -5 -41 -2 Z M -22 3.8 C -26 10 -32 13 -38 13 C -38 8 -40 5 -43 2 Z M 2 6.6 C -1 12 -6 17 -12 18.6 C -12 13 -11 9 -8 5.6 Z";
  const VIP_LIGHTS = spotPath(Array.from({ length: 11 }, (_, i) => [15 - i * 5.6, 6.2 - i * 0.42, 1.05]));
  const VIP_JAW = "M -9 6.6 C -7 2 -2 -0.4 4 -0.6 C 12 -1 18 -3 23 -7.4 C 25.4 -2.6 19 4.6 9 6.6 C 2 7.8 -5 8 -9 6.6 Z"; // the lower jaw, from its hinge at (22, 2)
  const VIP_UPPER = "M 41.6 -3.4 C 42.6 2 41.8 7 39.4 12 C 39.4 6 39 1 38.4 -1.6 Z M 35 -0.4 C 35.4 4 34.4 8 32.8 11 C 32.8 7 32.4 3 32.2 0.6 Z M 29.6 1 C 29.8 4 29.2 6 28.2 8 C 28 5.6 27.8 3 27.4 1.4 Z";
  const VIP_LOWER = "M 22.4 -6.8 C 23.6 -12 23 -17 20.6 -21.6 C 20.6 -15 20 -9 19.2 -4.8 Z M 16 -3.2 C 16.8 -7 16 -11 14.4 -14 C 14.4 -10 13.8 -6 13 -2 Z";
  function drawViper(f) {
    const s = f.s;
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100); ctx.rotate(Math.sin(f.ph * 0.7) * 0.04);
    const body = sh("#2f4350"), sheen = sh("#5c7888"), fang = sh("#e8eef0"), w = tailSway(f.ph * 2, 8, -46, 4);
    swayTail(P(VIP_TAIL), sheen, w); fillWith(swayP(VIP_FINS, w), sheen);
    // the long fin ray arches forward with a light at its tip
    // (luring, it holds the light right in front of its teeth and lets it flicker)
    const lure = f.lure || 0, open = f.snap || 0, lx = 52 + lure * 3 + Math.sin(f.ph * 3) * 1.6 * lure, ly = -22 + lure * 17 + Math.sin(f.ph * 4.3) * 2 * lure;
    ctx.strokeStyle = body; ctx.lineWidth = 1.2; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(18, -11.4); ctx.quadraticCurveTo(32 + lure * 10, -32 + Math.sin(f.ph) * 2, lx, ly); ctx.stroke();
    // the open mouth behind the jaws; the lower jaw hinges far back and drops when it snaps
    const a = 0.16 + 0.04 * Math.sin(f.ph * 1.6) + open * 0.85, jx = 22 + Math.cos(a) * 21 + Math.sin(a) * 6, jy = 2 + Math.sin(a) * 21 - Math.cos(a) * 6;
    ctx.fillStyle = sh("#5a2030"); ctx.beginPath(); ctx.moveTo(42, -4); ctx.lineTo(18, -1); ctx.lineTo(18, 7); ctx.lineTo(jx, jy + 1.6); ctx.closePath(); ctx.fill();
    fillWith(swayP(VIP_BODY, w), body); fillWith(swayP(VIP_SHEEN, w), sheen);
    // the fangs do not fit in its mouth: the lower ones stand up in front of its face
    fillWith(P(VIP_UPPER), fang);
    ctx.save(); ctx.translate(22, 2); ctx.rotate(a); fillWith(P(VIP_LOWER), fang); fillWith(P(VIP_JAW), body); ctx.restore();
    fillWith(swayP(VIP_LIGHTS, w), sca("#6ad8ff", 0.9));
    ctx.fillStyle = sca("#7ad8ff", 0.35); ctx.beginPath(); ctx.arc(lx, ly, 4 + lure * (3 + Math.sin(f.ph * 6) * 2), 0, TAU); ctx.fill();
    ctx.fillStyle = sc("#bdf2ff"); ctx.beginPath(); ctx.arc(lx, ly, 1.6 + lure * 0.6, 0, TAU); ctx.fill();
    ctx.fillStyle = sh("#9aa8b0"); ctx.beginPath(); ctx.arc(31, -7, 3.6, 0, TAU); ctx.fill();
    eye(31.6, -7, 2.4, "#050607");
    ctx.restore();
  }
  // A pelican eel (gulper): a huge loose mouth that opens like a bag, a tiny eye, and a whip of a tail
  // with a pink light at its tip.
  function drawGulper(f) {
    const s = f.s, open = f.gape === undefined ? 0.12 : f.gape, swim = f.ph * 2.5;
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100);
    const body = sh("#16141a"), pouch = sh("#2a1a24"), rim = sh("#5a4a5a");
    // the whip tail, as a tapering wave behind the head
    const pts = [];
    for (let i = 0; i <= 18; i++) { const fr = i / 18; pts.push([8 - fr * 62, Math.sin(swim - fr * 5) * 6 * fr, 5 * (1 - fr) + 0.4]); }
    ctx.fillStyle = body; ctx.beginPath();
    pts.forEach(([x, y, w], i) => i ? ctx.lineTo(x, y - w) : ctx.moveTo(x, y - w));
    for (let i = pts.length - 1; i >= 0; i--) ctx.lineTo(pts[i][0], pts[i][1] + pts[i][2]);
    ctx.closePath(); ctx.fill();
    const [tx, ty] = pts[pts.length - 1];
    ctx.fillStyle = sca("#ff5a8a", 0.35); ctx.beginPath(); ctx.arc(tx, ty, 4.5, 0, TAU); ctx.fill();
    ctx.fillStyle = sc("#ff8ab0"); ctx.beginPath(); ctx.arc(tx, ty, 1.8, 0, TAU); ctx.fill();
    // the head, then the long jaws from a hinge just behind the eye
    ctx.fillStyle = body; ctx.beginPath(); ctx.ellipse(10, -1, 9, 6, 0, 0, TAU); ctx.fill();
    const hx = 12, hy = -2, up = -0.04 - open * 0.75, jaw = 36, down = 0.12 + open * 0.8;
    const ux = hx + Math.cos(up) * jaw, uy = hy + Math.sin(up) * jaw, lx = hx + Math.cos(down) * jaw * 0.98, ly = hy + Math.sin(down) * jaw;
    // the pouch hangs between the jaws like a pelican's, and swells as it gulps
    ctx.fillStyle = pouch; ctx.beginPath(); ctx.moveTo(hx, hy);
    ctx.lineTo(ux, uy); ctx.lineTo(lx, ly);
    ctx.quadraticCurveTo(hx + jaw * (0.5 - open * 0.25), ly + 6 + open * 16, hx - 3, hy + 6.6); ctx.closePath(); ctx.fill();
    ctx.fillStyle = sh("#4a2a3a"); ctx.beginPath(); ctx.moveTo(hx + 3, hy + 0.5); ctx.lineTo(ux - 3, uy + 1.2); ctx.lineTo(lx - 3, ly - 1.2); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = rim; ctx.lineWidth = 1.2; ctx.lineJoin = "round"; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(lx, ly); ctx.quadraticCurveTo(hx + jaw * (0.5 - open * 0.25), ly + 6 + open * 16, hx - 3, hy + 6.6); ctx.stroke();
    ctx.fillStyle = sh("#d8d0c8");
    for (let i = 1; i < 8; i++) { const f2 = i / 8, tx2 = hx + (ux - hx) * f2, ty2 = hy + (uy - hy) * f2; ctx.beginPath(); ctx.moveTo(tx2 - 0.8, ty2 + 1); ctx.lineTo(tx2, ty2 + 2.6); ctx.lineTo(tx2 + 0.8, ty2 + 1); ctx.fill(); }
    ctx.strokeStyle = body; ctx.lineWidth = 2.6; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(ux, uy); ctx.moveTo(hx, hy + 1); ctx.lineTo(lx, ly); ctx.stroke();
    ctx.strokeStyle = rim; ctx.lineWidth = 0.8;
    ctx.beginPath(); ctx.moveTo(hx + 2, hy - 1.4); ctx.lineTo(ux, uy - 1.2); ctx.stroke();
    ctx.fillStyle = sh("#8a96a0"); ctx.beginPath(); ctx.arc(14, -4, 1.3, 0, TAU); ctx.fill();
    ctx.restore();
  }
  // Hatchetfish: small, flat and silver, shaped like the blade of a hatchet, with tube eyes that look up
  // and a row of lights along the belly.
  const HATCH_BODY = "M 32 -6 C 30 -12 20 -14 6 -14 C -8 -14 -18 -12 -24 -8 L -30 -6 L -30 -1 C -24 0 -16 6 -8 14 C -2 20 6 24 12 22 C 22 18 30 8 32 -6 Z";
  const HATCH_TAIL = "M 5 -3 L 0 -3 L -10 -9 L -8 -3 L -10 4 L 0 2 L 5 2 Z";
  function drawHatchet(f) {
    const s = f.s;
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100); ctx.rotate(Math.sin(f.ph * 0.9) * 0.05);
    const silver = sh("#c8d4dc"), back = sh("#3a4a58");
    ctx.save(); ctx.translate(-30, -3); ctx.rotate(Math.sin(f.ph * 3) * 0.25); fillWith(P(HATCH_TAIL), sh("#9aa8b4")); ctx.restore();
    fillWith(P(HATCH_BODY), silver);
    paintInside(P(HATCH_BODY), back, P("M -40 -20 L 40 -20 L 40 -9 C 20 -10 0 -10 -40 -6 Z"));
    ctx.save(); ctx.clip(P(HATCH_BODY)); ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.beginPath(); ctx.ellipse(6, 2, 14, 6, 0.5, 0, TAU); ctx.fill(); ctx.restore();
    ctx.fillStyle = sca("#6ad0ff", 0.95);
    for (let i = 0; i < 7; i++) { const t2 = i / 6, x = 26 - t2 * 34, y = 6 + Math.sin(t2 * Math.PI) * 15; ctx.beginPath(); ctx.arc(x, y, 1.3, 0, TAU); ctx.fill(); }
    ctx.fillStyle = sh("#e8eef2"); ctx.beginPath(); ctx.ellipse(18, -10, 4.4, 5.4, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = "#06080a"; ctx.beginPath(); ctx.ellipse(18, -12, 3, 3.4, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
  // A leatherback turtle: the biggest turtle, with no hard shell but dark leathery skin with ridges and white spots,
  // and enormously long front flippers.
  const LEATH_BODY = "M 30 -2 C 26 -14 8 -20 -14 -19 C -34 -18 -46 -8 -54 2 C -46 6 -34 8 -14 8 C 8 8 24 6 30 -2 Z";
  const LEATH_HEAD = "M 26 -6 C 32 -12 42 -11 46 -7 C 49 -4 48 0 44 2 C 38 4 32 3 26 2 Z";
  const LEATH_FRONT = "M 0 0 C 10 8 6 30 -14 46 C -18 48 -20 44 -16 38 C -8 26 -4 12 -6 2 C -7 -4 1 -5 0 0 Z";
  const LEATH_HIND = "M 0 0 C -2 6 -8 10 -14 9 C -10 5 -6 2 -4 -1 Z";
  function drawLeatherback(x, y, dir, L, ph) {
    const stroke = Math.sin(ph * 1.4);
    ctx.save(); ctx.translate(x, y); ctx.scale(dir * L / 100, L / 100); ctx.rotate(Math.sin(ph * 0.7) * 0.04);
    const skin = sh("#1e2630"), ridge = sh("#5a6a78"), spot = sh("#d8dee2");
    ctx.save(); ctx.translate(12, 2); ctx.rotate(-0.4 + stroke * 0.5); fillWith(P(LEATH_FRONT), sh("#161c24")); ctx.restore();
    ctx.save(); ctx.translate(-44, 4); ctx.rotate(0.2 - stroke * 0.2); fillWith(P(LEATH_HIND), sh("#161c24")); ctx.restore();
    fillWith(P(LEATH_HEAD), skin);
    ctx.fillStyle = sh("#e8a0a0"); ctx.beginPath(); ctx.ellipse(36, -9.5, 2.4, 1.2, 0, 0, TAU); ctx.fill();
    eye(40, -6, 1.5, "#06080a");
    fillWith(P(LEATH_BODY), skin);
    ctx.save(); ctx.clip(P(LEATH_BODY));
    ctx.strokeStyle = ridge; ctx.lineWidth = 1.3;
    ctx.beginPath(); for (const o of [-14, -8, -2]) { ctx.moveTo(28, o * 0.4 - 4); ctx.quadraticCurveTo(-10, o - 6, -54, 1 + o * 0.1); } ctx.stroke();
    ctx.fillStyle = spot; for (let i = 0; i < 22; i++) { const x = 24 - (i * 29) % 74, y = -16 + (i * 13) % 22; if (Math.hypot((x + 12) / 38, (y + 5.5) / 11.5) > 1 || Math.hypot(x - 17, y - 2) < 8) continue; ctx.beginPath(); ctx.arc(x, y, 0.9, 0, TAU); ctx.fill(); }
    ctx.restore();
    ctx.save(); ctx.translate(18, 3); ctx.rotate(-0.2 + stroke * 0.6); fillWith(P(LEATH_FRONT), skin); ctx.fillStyle = spot; ctx.beginPath(); ctx.arc(-4, 18, 0.9, 0, TAU); ctx.arc(-8, 28, 0.9, 0, TAU); ctx.fill(); ctx.restore();
    ctx.restore();
  }

  // ---- the polar bear climbs onto the ice -----------------------------------------
  // It swims to a floe, hauls itself up and out of sight (from below you only see its shadow walking on the ice),
  // and after a while it jumps back in with a big splash, dives down and paddles up again.
  function drawBearUnder(f, ang, part = fillUnder) {
    const s = f.s, sw = Math.sin(f.ph * 3);
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100); ctx.rotate(ang);
    const fur = sh("#f4f0e2"), shade = sh("#d6cfba");
    ctx.save(); ctx.translate(20, 18); ctx.rotate(-1.0 - sw * 0.4); part(P(BEAR_LEG), shade); ctx.restore();
    ctx.save(); ctx.translate(-44, 20); ctx.rotate(1.2 - sw * 0.3); part(P(BEAR_LEG), shade); ctx.restore();
    bearTrunk(part, fur, shade);
    ctx.save(); ctx.translate(26, 18); ctx.rotate(-0.8 + sw * 0.4); part(P(BEAR_LEG), fur); ctx.restore();
    ctx.save(); ctx.translate(-38, 20); ctx.rotate(1.3 + sw * 0.3); part(P(BEAR_LEG), fur); ctx.restore();
    ctx.fillStyle = shade; ctx.beginPath(); ctx.arc(39.5, -22.5, 2, 0, TAU); ctx.fill();
    eye(52, -14.5, 1.9, "#141414");
    ctx.fillStyle = "#141414"; ctx.beginPath(); ctx.ellipse(71.5, -8, 3, 2.4, 0.3, 0, TAU); ctx.fill();
    ctx.restore();
  }
  function drawBearAll(f) {
    const st = f.st || "swim";
    if (st === "swim") { drawPolarBear(f); return; }
    if (st === "ice") return;
    if (st === "climb") return;
    // coming up it levels out before it breaks the surface
    const flat = st === "rise" ? smooth01(Math.max(0, Math.min(1, (f.cy - waveY(f.x)) / (f.s * 0.7)))) : 1;
    const ang = Math.atan2(f.vy || 0, Math.abs(f.vx || 0.01)) * 0.8 * flat, turn = f.turn, top = waveY(f.x);
    drawBearUnder(f, ang);
    // what sticks out above the water has its own white colour
    if (f.cy < top + f.s) { f.turn = turn; ctx.save(); ctx.beginPath(); ctx.rect(f.x - f.s * 2, top - f.s * 4, f.s * 4, f.s * 4); ctx.clip(); drawBearUnder(f, ang, fillWith); ctx.restore(); }
  }
  function moveBear(f, F, k) {
    f.ph += 0.05 * k;
    const dt = k / 60, edge = 30 * u;
    if (!f.st) { f.st = "swim"; f.cool = rnd6(5, 14); }
    if (f.st === "swim") {
      f.vx = (f.vx || 0) + (f.dir * F.speed * u - (f.vx || 0)) * Math.min(1, 0.03 * k);
      f.x += f.vx * k;
      if (f.x < edge) f.dir = 1;
      if (f.x > W - edge) f.dir = -1;
      f.cy = waveY(f.x);
      f.cool -= dt;
      if (f.cool <= 0) {
        const fl = scene.floes.find(o => Math.abs(o.x - f.x) > o.w * 0.3 && Math.abs(o.x - f.x) < o.w * 0.48 && o.x > 60 * u && o.x < W - 60 * u);
        if (fl) { f.st = "climb"; f.floe = fl; f.off = f.x - fl.x; f.dir = -Math.sign(f.off); f.tm = 0; }
        else f.cool = 1;
      }
    } else if (f.st === "climb") {
      f.tm += dt;
      const p = Math.min(1, f.tm / 2.6);
      f.x = f.floe.x + f.off; f.cy = waveY(f.x) + f.s * 0.5 - p * f.s * 1.4;
      f.floe.dip = 3 * u * Math.sin(p * Math.PI);
      if (Math.random() < 0.15 * k) bubbles.push({ x: f.x + (Math.random() - 0.5) * f.s * 0.4, y: waveY(f.x) + 6 * u, r: (1 + Math.random() * 1.5) * u, ph: Math.random() * TAU });
      if (p >= 1) { f.st = "ice"; f.tm = rnd6(6, 14); f.cy = undefined; }
    } else if (f.st === "ice") {
      f.tm -= dt;
      f.off += f.dir * 0.22 * u * k;
      if (Math.abs(f.off) > f.floe.w * 0.38) { f.off = Math.sign(f.off) * f.floe.w * 0.38; f.dir *= -1; }
      f.x = f.floe.x + f.off; f.cy = undefined;
      if (f.x < 50 * u || f.x > W - 50 * u) f.tm = 0;
      if (f.tm <= 0) {
        f.off = Math.sign(f.off || f.dir) * f.floe.w * 0.45; f.dir = Math.sign(f.off); f.x = f.floe.x + f.off;
        f.st = "jump"; f.vx = f.dir * 1.6 * u; f.vy = -1.4 * u; f.y = waveY(f.x) - f.s * 0.8; f.wet = false; f.floe.dip = 4 * u;
        if (f.x < 80 * u) { f.dir = 1; f.vx = 1.6 * u; }
        if (f.x > W - 80 * u) { f.dir = -1; f.vx = -1.6 * u; }
      }
    } else if (f.st === "jump") {
      f.x += f.vx * k; if (!f.wet) f.vy += 0.12 * u * k; f.y += f.vy * k;
      if (!f.wet && f.y > waveY(f.x)) {
        f.wet = true; splash(f.x); splash(f.x - 10 * u); splash(f.x + 10 * u); sfxSplash(1);
        for (let i = 0; i < 26; i++) bubbles.push({ x: f.x + (Math.random() - 0.5) * f.s * 0.8, y: waveY(f.x) + Math.random() * f.s * 0.6, r: (1 + Math.random() * 3) * u, ph: Math.random() * TAU });
      }
      // under water it brakes hard: a short dive, not all the way to the bottom
      if (f.wet) { f.vy *= Math.pow(0.95, k); f.vx *= Math.pow(0.97, k); if (f.vy < 0.3 * u) f.st = "rise"; }
      f.cy = f.y;
    } else if (f.st === "rise") {
      f.vy = Math.max(-1 * u, f.vy - 0.04 * u * k); f.x += f.vx * k; f.vx *= Math.pow(0.99, k); f.y += f.vy * k;
      f.x = Math.max(edge, Math.min(W - edge, f.x));
      if (f.y <= waveY(f.x)) { f.st = "swim"; f.cool = rnd6(15, 30); f.vx = f.dir * F.speed * u; }
      f.cy = f.y;
    }
  }
  function drawBearClimb(f) {
    const s = f.s, p = Math.min(1, f.tm / 2.6), kick = Math.sin(f.ph * 6);
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100); ctx.rotate(-0.45 - p * 0.6 + Math.sin(f.ph * 2) * 0.05);
    const fur = sh("#f4f0e2"), shade = sh("#d6cfba");
    ctx.save(); ctx.translate(-44, 20); ctx.rotate(0.9 + kick * 0.5); ctx.fillStyle = shade; ctx.fill(P(BEAR_LEG)); ctx.restore();
    ctx.save(); ctx.translate(20, 14); ctx.rotate(-1.6 + p * 0.3); ctx.fillStyle = shade; ctx.fill(P(BEAR_LEG)); ctx.restore();
    bearTrunk(fillWith, fur, shade);
    ctx.save(); ctx.translate(-38, 20); ctx.rotate(1.1 - kick * 0.5); ctx.fillStyle = fur; ctx.fill(P(BEAR_LEG)); ctx.restore();
    ctx.save(); ctx.translate(26, 14); ctx.rotate(-1.9 + p * 0.3); ctx.fillStyle = fur; ctx.fill(P(BEAR_LEG)); ctx.restore();
    ctx.fillStyle = shade; ctx.beginPath(); ctx.arc(39.5, -22.5, 2, 0, TAU); ctx.fill();
    eye(52, -14.5, 1.9, "#141414");
    ctx.fillStyle = "#141414"; ctx.beginPath(); ctx.ellipse(71.5, -8, 3, 2.4, 0.3, 0, TAU); ctx.fill();
    ctx.restore();
    // water streams off its fur
    if (Math.random() < 0.3) ripples.push({ x: f.x + (Math.random() - 0.5) * s * 0.3, r: 1, a: 0.5 });
  }
  // seen from under the water: the bear climbing out over the edge of the floe
  function drawIceWalkers() {
    if (!water.ice) return;
    for (const f of scene.fauna || []) if (f.key === "polarbear" && f.st === "climb" && f.cy !== undefined) shinyDraw(f, () => drawBearClimb(f));
  }
  FAUNA.polarbear.move = moveBear;
  FAUNA.polarbear.draw = drawBearAll;

  // ---- reacting to the diver -----------------------------------------------------------
  // most fish swim out of the way of the diver
  function shyFish(f) {
    if (near(f.x, f.cy || 0, 110 * u) > 0) f.tx = Math.max(30 * u, Math.min(W - 30 * u, f.x + (Math.sign(f.x - nearX) || 1) * 170 * u));
  }
  // a garibaldi defends its patch of kelp: it swims right up to the diver and hangs there, facing it
  function boldFish(f) {
    if (near(f.x, f.cy || 0, 170 * u) > 0) { const side = Math.sign(f.x - diver.x) || 1; f.tx = diver.x + side * 50 * u; if (Math.abs(f.tx - f.x) < 14 * u) f.dir = -side; }
  }
  // a brittle star wriggles away over the sand
  function crawlAway(f, F, k) {
    if (near(f.x, f.cy || 0, 100 * u) > 0) { f.dir = Math.sign(f.x - nearX) || f.dir; f.x = Math.max(scene.floorL + 30 * u, Math.min(scene.floorR - 30 * u, f.x + f.dir * 0.35 * u * k)); }
  }

  // ---- the table of new animals -------------------------------------------------------
  const W6_FAUNA = {
    xmastree: { kind: "floor", size: [18, 24], count: [2, 4], draw: drawXmasTree, thumb: 70 },
    coconut: { kind: "floor", size: [20, 26], crawl: 0.1, draw: drawCoconut, thumb: 62 },
    moorish: { kind: "swim", size: [22, 28], band: [0.3, 0.6], speed: 0.45, draw: drawMoorish, thumb: 44 },
    angelfish: { kind: "swim", size: [24, 30], band: [0.35, 0.7], speed: 0.35, draw: drawEmperor, thumb: 72 },
    crownthorns: { kind: "floor", size: [20, 26], crawl: 0.02, draw: drawCrownThorns, thumb: 62 },
    hawksbill: { kind: "swim", size: [44, 54], band: [0.35, 0.65], speed: 0.4, draw: drawHawksbill, thumb: 80 },
    horseshoe: { kind: "floor", size: [24, 30], crawl: 0.07, draw: drawHorseshoe, thumb: 70 },
    dugong: { kind: "glide", size: [72, 88], lift: [14, 26], speed: 0.25, draw: drawDugong, thumb: 96 },
    mudskipper: { kind: "floor", size: [13, 16], count: [1, 3], draw: drawMudskipper, move: moveMudskipper, thumb: 70 },
    puffin: { kind: "dive", size: [20, 24], speed: 0.35, draw: drawPuffin, thumb: 62 },
    gannet: { kind: "dive", size: [30, 36], speed: 0.3, draw: drawGannet, move: moveGannet, thumb: 60 },
    porpoise: { kind: "swim", size: [48, 58], band: [0.25, 0.5], speed: 0.9, draw: drawPorpoise, react: shyPorpoise, thumb: 96 },
    flatfish: { kind: "floor", size: [22, 28], count: [1, 2], draw: drawFlatfish, move: moveFlatfish, thumb: 80 },
    cod: { kind: "swim", size: [34, 42], band: [0.45, 0.75], speed: 0.4, draw: drawCod, thumb: 90 },
    wolffish: { kind: "floor", size: [36, 44], crawl: 0.03, draw: drawWolffish, thumb: 96 },
    garibaldi: { kind: "swim", size: [22, 28], band: [0.4, 0.75], speed: 0.45, draw: drawGaribaldi, thumb: 72 },
    leopardshark: { kind: "glide", size: [62, 78], lift: [20, 34], speed: 0.45, draw: drawLeopardShark, thumb: 100 },
    manowar: { kind: "surface", size: [26, 32], speed: 0.06, draw: drawManowar, thumb: 46 },
    glaucus: { kind: "surface", size: [16, 20], speed: 0.04, draw: drawGlaucus, thumb: 80 },
    icefish: { kind: "glide", size: [28, 34], lift: [16, 30], speed: 0.25, draw: drawIcefish, thumb: 92 },
    leopardseal: { kind: "swim", size: [80, 96], band: [0.3, 0.6], speed: 0.7, draw: drawLeopardSeal, thumb: 104 },
    krill: { kind: "swim", size: [70, 90], band: [0.3, 0.6], speed: 0.15, draw: drawKrill, thumb: 96 },
    vampire: { kind: "swim", size: [22, 28], band: [0.4, 0.75], speed: 0.3, draw: drawVampire, thumb: 84 },
    dumbo: { kind: "swim", size: [20, 26], band: [0.45, 0.8], speed: 0.22, draw: drawDumbo, thumb: 64 },
    viperfish: { kind: "swim", size: [26, 32], band: [0.4, 0.8], speed: 0.35, draw: drawViper, thumb: 92 },
    gulper: { kind: "swim", size: [40, 52], band: [0.4, 0.8], speed: 0.3, draw: drawGulper, thumb: 92 },
    hatchet: { kind: "swim", size: [10, 13], count: [3, 5], band: [0.45, 0.75], speed: 0.35, draw: drawHatchet, thumb: 90 },
  };
  const W6_VISITORS = {
    herring: { size: () => (30 + Math.random() * 6) * u, speed: 1.6, draw: drawHerring, thumb: 24 },
    greenland: { size: () => (230 + Math.random() * 60) * u, speed: 0.35, draw: drawGreenland, thumb: 104 },
    leatherback: { size: () => (140 + Math.random() * 40) * u, speed: 0.55, draw: drawLeatherback, thumb: 96 },
  };
  Object.assign(FAUNA, W6_FAUNA);
  for (const key of ["triggerfish", "wrasse", "surgeonfish", "mandarinfish", "needlefish", "guitarfish", "moorish", "angelfish", "cod", "hatchet", "icefish", "leopardshark"]) FAUNA[key].react = shyFish;
  FAUNA.garibaldi.react = boldFish;
  FAUNA.brittlestar.react = crawlAway;
  Object.assign(FAUNA_VIS, W6_VISITORS);
  hookFauna(W6_FAUNA, W6_VISITORS);
  // a few pictures that need a little help to fit
  THUMBS.sealion = () => drawSealion({ x: 60, y: 44, dir: 1, size: 100, ph: 1.31, yOff: 0 });
  FLOOR_THUMBS.add("ray");
  THUMBS.manowar = () => {
    ctx.strokeStyle = "rgba(255,255,255,0.5)"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(0, 22); for (let x = 0; x <= TW; x += 6) ctx.lineTo(x, 22 + Math.sin(x * 0.15) * 1.5); ctx.stroke();
    drawManowar({ x: 60, cy: 22, dir: 1, s: 46, ph: 1.2, tl: 120 });
  };
  THUMBS.gannet = () => {
    drawGannet({ x: 60, cy: 44, dir: 1, s: 70, ph: 1.2, st: "plunge", vx: 2, vy: 1.6 });
    ctx.fillStyle = "rgba(235,248,255,0.7)"; for (const [x, y, r] of [[22, 16, 2.4], [28, 10, 1.6], [16, 8, 1.4], [32, 20, 1.2]]) { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); }
  };
  THUMBS.krill = () => drawKrill({ x: 60, cy: 42, dir: 1, s: 100, ph: 1.2 });
  THUMBS.flatfish = () => drawFlatfish({ x: 60, cy: sandY(60) - 16, dir: 1, s: 70, ph: 1, bury: 0, view: 0.75 });
  THUMBS.hatchet = () => drawHatchet({ x: 58, cy: 40, dir: 1, s: 96, ph: 1 });
  THUMBS.gulper = () => drawGulper({ x: 50, cy: 38, dir: 1, s: 96, ph: 2, gape: 0.7 });

  // ---- moments ---------------------------------------------------------------------
  function buildWave6(s) {
    const name = water.name;
    s.net = { enabled: name !== "diepzee" && name !== "grot", timer: range(60, 150), active: false };
    s.spout = { active: false, tried: false };
    s.whirl = { enabled: ["noordzee", "kelpwoud", "ijszee"].includes(name), timer: range(70, 160), active: false, age: 0 };
    s.sardines = { enabled: ["kelpwoud", "sargasso"].includes(name), timer: range(50, 130), active: false };
    s.meteor = { enabled: !!water.surface, timer: range(15, 50), list: [] };
    s.eclipse = { enabled: !!water.surface && s.moon && s.moon.phase >= 0.97, timer: range(15, 45), active: false, age: 0, fade: 0 };
    s.leviathan = { enabled: s.rares.includes("leviathan"), active: false, timer: range(6, 14) };
    s.lighthouse = s.rares.includes("lighthouse") ? { x: W * range(0.2, 0.8), ph: range(0, TAU), logged: false } : null;
  }
  function registerWave6Shinies(s, add) {
    if (s.rares.includes("leviathan")) add("leviathan", s.leviathan, 140 * u, () => s.leviathan.eye || [-999, -999], () => s.leviathan.active);
    if (s.lighthouse) add("lighthouse", s.lighthouse, 50 * u, () => [s.lighthouse.x, waveY(s.lighthouse.x) + 40 * u]);
  }

  const NET_ANIMALS = ["hawksbill", "cod", "garibaldi", "angelfish", "porpoise", "moorish"];
  function startNet(N) {
    N.active = true; N.state = "drift"; N.dir = Math.random() < 0.5 ? 1 : -1;
    N.x = N.dir > 0 ? -90 * u : W + 90 * u; N.y = H * (0.3 + Math.random() * 0.3); N.ph = 0; N.tear = 0; N.fade = 1;
    N.key = NET_ANIMALS[Math.floor(Math.random() * NET_ANIMALS.length)];
    const F = FAUNA[N.key];
    N.animal = { key: N.key, x: N.x, cy: N.y, dir: N.dir, s: (F.size[0] + F.size[1]) / 2 * u, ph: 0 };
    N.w = Math.max(120 * u, N.animal.s * 1.8); N.h = Math.max(76 * u, N.animal.s);
  }
  function startSardines(R) {
    R.active = true; R.dir = Math.random() < 0.5 ? 1 : -1; R.cy = H * (0.35 + Math.random() * 0.2);
    R.len = Math.max(W * 0.9, 700 * u); R.x = R.dir > 0 ? -R.len * 0.6 : W + R.len * 0.6; R.ph = 0; R.plungeT = 1; R.plunges = [];
    R.fish = Array.from({ length: 150 }, (_, i) => [(((i * 61) % 150) / 150 - 0.5) * R.len, (((i * 37) % 97) / 97 - 0.5) * 2, i * 0.9]);
  }

  // Many sardines at once: the same herring shape as a school has, but every colour in one fill per group of neighbours:
  // 150 pictures of a fish are slower, and so is one path that spans the whole screen. fish: [x, y, the way it points (dx, dy, as long as half the fish), the beat of the tail]
  // flanks that turn to the light: [x, y, half the length, the way it lies]
  function drawGlints(list) {
    if (!list.length) return;
    ctx.strokeStyle = "rgba(255,255,255,0.85)"; ctx.lineWidth = 1.5 * u; ctx.lineCap = "round"; ctx.beginPath();
    for (const [x, y, l, a] of list) { ctx.moveTo(x - Math.cos(a) * l, y - Math.sin(a) * l); ctx.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); }
    ctx.stroke();
  }
  function drawShoal(fish, dir, main, dark) {
    const groups = [], wide = 70 * u;
    for (const f of fish) { const i = Math.max(0, Math.floor(f[0] / wide) + 1); (groups[i] || (groups[i] = [])).push(f); }
    const each = fn => { for (const g of groups) if (g) { ctx.beginPath(); for (const [x, y, dx, dy, beat] of g) fn((a, b) => x + a * dx - b * dy * dir, (a, b) => y + a * dy + b * dx * dir, beat); ctx.fill(); } };
    ctx.fillStyle = dark;
    each((X, Y, q) => {
      ctx.moveTo(X(-0.82, 0), Y(-0.82, 0)); ctx.lineTo(X(-1.42, q - 0.4), Y(-1.42, q - 0.4)); ctx.lineTo(X(-1.18, q * 0.7), Y(-1.18, q * 0.7)); ctx.lineTo(X(-1.42, q + 0.4), Y(-1.42, q + 0.4)); ctx.closePath();
      ctx.moveTo(X(0.12, -0.26), Y(0.12, -0.26)); ctx.lineTo(X(-0.2, -0.48), Y(-0.2, -0.48)); ctx.lineTo(X(-0.2, -0.22), Y(-0.2, -0.22)); ctx.closePath();
      ctx.moveTo(X(1, -0.02), Y(1, -0.02)); ctx.quadraticCurveTo(X(0.35, -0.6), Y(0.35, -0.6), X(-0.92, -0.05), Y(-0.92, -0.05)); ctx.lineTo(X(-0.92, 0.05), Y(-0.92, 0.05)); ctx.closePath();
    });
    ctx.fillStyle = main;
    each((X, Y) => { ctx.moveTo(X(1, -0.02), Y(1, -0.02)); ctx.quadraticCurveTo(X(0.3, -0.34), Y(0.3, -0.34), X(-0.92, -0.02), Y(-0.92, -0.02)); ctx.lineTo(X(-0.92, 0.05), Y(-0.92, 0.05)); ctx.quadraticCurveTo(X(0.35, 0.62), Y(0.35, 0.62), X(1, -0.02), Y(1, -0.02)); });
    ctx.fillStyle = "#14181c";
    each((X, Y) => { const r = 0.75 * u, x = X(0.67, -0.06), y = Y(0.67, -0.06); ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, TAU); });
  }

  function updateWave6(k, dtSec) {
    const S = scene;
    if (!S.net) return;
    const N = S.net;
    if (N.enabled && !N.active) {
      N.timer -= dtSec;
      if (N.timer <= 0) { N.timer = 160 + Math.random() * 160; if (claim(45)) startNet(N); }
    }
    // a waterspout can form during a storm
    const SP = S.spout;
    if (!S.storm.active) SP.tried = false;
    else if (!SP.tried && S.storm.age > 3) {
      SP.tried = true;
      if (Math.random() < 0.6) { sfxWind(); SP.active = true; SP.age = 0; SP.x = W * (0.2 + Math.random() * 0.6); SP.vx = (Math.random() - 0.5) * 0.6; watch("waterspout", () => SP.active && SP.fade > 0.4 ? [[SP.x, waveY(SP.x) + SP.depth * 0.3], [SP.x, waveY(SP.x) + SP.depth * 0.7]] : null, 34 * u); }
    }
    if (SP.active) {
      SP.age += dtSec; SP.x += SP.vx * u * k;
      SP.fade = Math.min(1, SP.age / 3, Math.max(0, (16 - SP.age) / 3));
      SP.depth = H * 0.32 * SP.fade;
      if (SP.age > 16) SP.active = false;
    }
    const Wh = S.whirl;
    if (Wh.enabled && !Wh.active) {
      Wh.timer -= dtSec;
      if (Wh.timer <= 0) {
        Wh.timer = 170 + Math.random() * 150;
        if (claim(30)) { sfxSwirl(); Wh.active = true; Wh.age = 0; Wh.x = W * (0.3 + Math.random() * 0.4); Wh.y = H * (0.35 + Math.random() * 0.2); watch("whirlpool", () => Wh.active && Wh.fade > 0.5 ? [Wh.x, Wh.y] : null, 50 * u); }
      }
    }
    if (Wh.active) {
      Wh.age += dtSec;
      Wh.fade = Math.min(1, Wh.age / 4, Math.max(0, (28 - Wh.age) / 4));
      Wh.R = 120 * u * Wh.fade;
      // the swirl pulls the schools round with it
      for (const sp of S.species) for (const f of sp.fish) {
        const dx = f.x - Wh.x, dy = f.y - Wh.y, d = Math.hypot(dx, dy);
        if (d < Wh.R * 4 && d > 1) {
          // drawn in from far, and close by carried round the mouth, not through it
          const pull = Math.min(1, 4 - d / Wh.R) * Wh.fade * k, spin = Math.max(0, Math.min(1, 2.6 - d / Wh.R)) * pull, out = (d < Wh.R * 1.15 ? 0.5 : -0.75) * pull;
          f.vx += (-dy / d) * 0.07 * u * spin; f.vy += (dx / d) * 0.04 * u * spin;
          f.x += (-dy / d * 1.1 * spin + dx / d * out) * u; f.y += (dx / d * 0.6 * spin + dy / d * out) * u;
        }
      }
      if (Wh.age > 28) Wh.active = false;
    }
    const R = S.sardines;
    if (R.enabled && !R.active) {
      R.timer -= dtSec;
      if (R.timer <= 0) { R.timer = 180 + Math.random() * 160; if (claim(40)) { startSardines(R); momentShiny("sardinerun", R, 40 * u, () => [R.x, R.cy], () => R.active); watch("sardinerun", () => R.active ? [[R.x, R.cy], [R.x - R.dir * R.len * 0.25, R.cy], [R.x + R.dir * R.len * 0.25, R.cy]] : null, 40 * u); } }
    }
    // shooting stars on a clear night
    const M = S.meteor;
    if (M.enabled && night > 0.7 && !S.storm.active) {
      M.timer -= dtSec;
      if (M.timer <= 0) {
        M.timer = 45 + Math.random() * 60;
        if (claim(4)) {
          const n = Math.random() < 0.4 ? 3 : 1;
          for (let i = 0; i < n; i++) M.list.push({ x: W * (0.1 + Math.random() * 0.8), dir: Math.random() < 0.5 ? 1 : -1, age: -i * (0.6 + Math.random() * 0.8), z: Math.random() < 0.35 ? 1.7 : 0.9 + Math.random() * 0.3 }); // now and then a big one
          sfxWhoosh();
          watch("meteor", () => M.list.some(m => m.age > 0) && diverMode ? [diver.x, diver.y] : null);
        }
      }
    }
    for (const m of M.list) m.age += dtSec;
    M.list = M.list.filter(m => m.age < 1.4);
    const E = S.eclipse;
    if (E.enabled) {
      if (!E.active) {
        E.timer -= dtSec;
        if (E.timer <= 0) { E.timer = 120 + Math.random() * 90; if (night > 0.7 && claim(45)) { sfxEclipse(); E.active = true; E.age = 0; watch("eclipse", () => E.active && E.fade > 0.6 && diverMode ? [diver.x, diver.y] : null); } }
      } else {
        E.age += dtSec;
        E.fade = Math.min(1, E.age / 8, Math.max(0, (45 - E.age) / 8));
        if (E.age > 45) { E.active = false; E.fade = 0; }
      }
    }
    const Lv = S.leviathan;
    if (Lv.enabled && !Lv.active) {
      Lv.timer -= dtSec;
      if (Lv.timer <= 0) {
        Lv.timer = 70 + Math.random() * 60;
        if (claim(40)) { sfxDeep(); Lv.active = true; Lv.dir = -rareSide(); Lv.size = Math.max(W * 1.5, 1300 * u); Lv.x = Lv.dir > 0 ? -Lv.size * 0.55 : W + Lv.size * 0.55; Lv.y = H * (0.45 + Math.random() * 0.15); Lv.ph = 0; Lv.logged = false; }
      }
    }
  }

  // The ghost net drifts by with an animal caught in it. Swim the diver up to it to cut the animal free.
  function drawNet(N, k) {
    const a = N.animal;
    N.ph += 0.03 * k;
    if (N.state === "drift") {
      N.x += N.dir * 0.28 * u * k;
      if (!N.told && N.x > 40 * u && N.x < W - 40 * u) {
        N.told = true;
        toast(diverMode ? L("Er zit een dier vast in een spooknet! Zwem erheen met je duiker om het te bevrijden.", "An animal is caught in a ghost net! Swim your diver over to set it free.")
          : L("Er zit een dier vast in een spooknet! Roep je duiker (D) en zwem erheen om het te bevrijden.", "An animal is caught in a ghost net! Call your diver (D) and swim over to set it free."));
      }
      if (diverMode && Math.hypot(diver.x - N.x, diver.y - N.y) < Math.max(70 * u, N.w * 0.6)) { sfxClick(); N.state = "tear"; toast(L("Je duiker snijdt het net los...", "Your diver cuts the net loose...")); }
      if (N.dir > 0 ? N.x > W + 100 * u : N.x < -100 * u) { N.active = false; return; }
    } else if (N.state === "tear") {
      N.x += N.dir * 0.1 * u * k;
      N.tear = Math.min(1, N.tear + k / 60 / 1.4);
      if (N.tear >= 1) {
        N.state = "free"; a.vx = N.dir * 2.4 * u;
        seen("ghostnet", [N.x, N.y]); sight(a.key, [a.x, a.cy]);
        if (!rebuilding) { const before = reached(); store.set("oceaan-gered", rescued() + 1); checkMilestones(before); questEvent("rescue"); }
        if (rewards.has("rd") && diverMode) { a.lap = 0; a.lapA = Math.atan2(a.cy - diver.y, a.x - diver.x); }
        toast(L("Bevrijd! Het dier zwemt weg.", "Set free! The animal swims away.")); sfxChest();
      }
    } else {
      N.fade = Math.max(0, N.fade - k / 60 / 3); N.y += 0.3 * u * k;
      a.x += a.vx * k; a.vx *= 1.01;
      if (N.fade <= 0 && (a.x < -150 * u || a.x > W + 150 * u)) { N.active = false; return; }
    }
    // the animal wriggles in the net, or swims off when it is free (with the Rescuer reward: after a lap round the diver)
    if (N.state !== "free") { a.x = N.x; a.cy = N.y + Math.sin(N.ph * 3) * 2 * u; a.ph += 0.15 * k; }
    else if (a.lap !== undefined && a.lap < 1 && diverMode) {
      a.lap += k / 60 / 2.4; a.lapA += TAU * k / 60 / 2.4;
      const r = 70 * u + a.s * 0.4, nx = diver.x + Math.cos(a.lapA) * r, ny = diver.y + Math.sin(a.lapA) * r * 0.6;
      a.dir = Math.sign(nx - a.x) || a.dir; a.x = nx; a.cy = ny; a.ph += 0.15 * k;
      if (a.lap >= 1) a.vx = N.dir * 2.4 * u;
    } else { a.cy += Math.sin(a.ph) * 0.2 * u * k; a.ph += 0.08 * k; }
    FAUNA[a.key].draw(a);
    if (N.fade <= 0) return;
    // the net: a sagging mesh with floats along the top and loose ends trailing
    const w = N.w, h = N.h, gap = N.tear * 26 * u, x0 = N.x - w / 2, y0 = N.y - h / 2;
    ctx.save(); ctx.globalAlpha = N.fade * (1 - N.tear * 0.3);
    ctx.strokeStyle = "rgba(150,175,150,0.75)"; ctx.lineWidth = 1.1 * u;
    const cols = 9, rows = 6;
    const pt = (i, j) => {
      const fx = i / cols, fy = j / rows, side = fx < 0.5 ? -1 : 1;
      return [x0 + fx * w + Math.sin(N.ph * 2 + j + i * 0.5) * 3 * u + side * gap * (0.3 + fy), y0 + fy * h + Math.sin(fx * Math.PI) * h * 0.18 + Math.sin(N.ph + i) * 2 * u + gap * fy * 0.6];
    };
    ctx.beginPath();
    for (let j = 0; j <= rows; j++) for (let i = 0; i <= cols; i++) { const [x, y] = pt(i, j); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); if (N.tear > 0.2 && i === Math.floor(cols / 2)) { const [x2, y2] = pt(i + 1, j); ctx.moveTo(x2, y2); i++; } }
    for (let i = 0; i <= cols; i++) { if (N.tear > 0.2 && i === Math.floor(cols / 2) + 1) continue; for (let j = 0; j <= rows; j++) { const [x, y] = pt(i, j); j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } }
    ctx.stroke();
    ctx.strokeStyle = "rgba(170,190,160,0.6)"; ctx.lineWidth = 1.6 * u; ctx.beginPath();
    for (const i of [1, 4, 8]) { const [x, y] = pt(i, rows); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + Math.sin(N.ph * 2 + i) * 8 * u, y + 16 * u, x - 4 * u + Math.sin(N.ph + i) * 6 * u, y + 30 * u); }
    ctx.stroke();
    ctx.fillStyle = "#e0702a";
    for (let i = 0; i <= cols; i += 3) { const [x, y] = pt(i, 0); ctx.beginPath(); ctx.arc(x, y - 3 * u, 3.4 * u, 0, TAU); ctx.fill(); }
    ctx.restore();
  }

  // The whirlpool: spiralling streaks of white water around a dark eye. White water catches what light there is, so at
  // night the whirlpool and the waterspout are drawn once more, fainter, after the dark has been laid over the water
  // (see drawWave6Sky); a is how strong.
  // Seen from the side and a little from above: a wide mouth that you look into, and under it a funnel that winds down to a point.
  function drawWhirl(Wh, a) { whirlAt(Wh.x, Wh.y, Wh.R, u, Wh.fade * a); }
  function whirlAt(x, y, R, m, f) {
    const flat = 0.3, top = -0.55 * R, deep = 1.55 * R, white = v => `rgba(230,245,255,${(v * f).toFixed(3)})`;
    // d runs from the mouth (0) to the tip (1): the middle of the funnel and its half width there
    const mid = d => (Math.sin(t * 1.3 - d * 3.4) * 0.16 + Math.sin(t * 0.6) * 0.06) * R * d, wide = d => R * (0.05 + 0.95 * Math.pow(1 - d, 2.1));
    const at = (d, ang) => [mid(d) + Math.cos(ang) * wide(d), top + d * deep + Math.sin(ang) * wide(d) * flat];
    ctx.save(); ctx.translate(x, y); ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.fillStyle = `rgba(4,22,38,${(0.3 * f).toFixed(3)})`; ctx.beginPath();
    for (let i = 0; i <= 16; i++) { const d = i / 16; ctx.lineTo(mid(d) + wide(d), top + d * deep); }
    for (let i = 16; i >= 0; i--) { const d = i / 16; ctx.lineTo(mid(d) - wide(d), top + d * deep); }
    ctx.closePath(); ctx.moveTo(R, top); ctx.ellipse(0, top, R, R * flat, 0, 0, TAU); ctx.fill();
    // the walls: five streams that wind down, clear in front and faint at the back
    const front = new Path2D(), rear = new Path2D();
    for (let arm = 0; arm < 5; arm++) {
      let was = null;
      for (let j = 0; j <= 40; j++) {
        const d = j / 40, ang = t * 1.8 + arm * TAU / 5 + d * 9, side = Math.sin(ang) > 0 ? front : rear, p = at(d, ang);
        if (was) { side.moveTo(was[0], was[1]); side.lineTo(p[0], p[1]); }
        was = p;
      }
    }
    ctx.strokeStyle = white(0.16); ctx.lineWidth = 1.6 * m; ctx.stroke(rear);
    // the mouth: dark towards the middle, with the water sliding in
    ctx.save(); ctx.translate(0, top); ctx.scale(1, flat);
    for (const [r, v] of [[0.8, 0.16], [0.55, 0.2], [0.32, 0.3]]) { ctx.fillStyle = `rgba(0,12,24,${(v * f).toFixed(3)})`; ctx.beginPath(); ctx.arc(0, 0, R * r, 0, TAU); ctx.fill(); }
    ctx.strokeStyle = white(0.34); ctx.lineWidth = 2.4 * m; ctx.beginPath();
    for (let arm = 0; arm < 6; arm++) for (let j = 0; j <= 18; j++) { const q = j / 18, ang = t * 1.8 + arm * TAU / 6 + q * 3.4, r = R * (1 - q * 0.8); j ? ctx.lineTo(Math.cos(ang) * r, Math.sin(ang) * r) : ctx.moveTo(Math.cos(ang) * r, Math.sin(ang) * r); }
    ctx.stroke();
    ctx.strokeStyle = white(0.5); ctx.lineWidth = 3.4 * m; ctx.beginPath();
    for (let i = 0; i <= 48; i++) { const ang = i / 48 * TAU, r = R * (1 + 0.025 * Math.sin(ang * 7 - t * 6)); i ? ctx.lineTo(Math.cos(ang) * r, Math.sin(ang) * r) : ctx.moveTo(r, 0); }
    ctx.stroke(); ctx.restore();
    ctx.strokeStyle = white(0.42); ctx.lineWidth = 2.2 * m; ctx.stroke(front);
    // bubbles go round with the walls; shreds of weed come from further out and slide in over the rim
    ctx.fillStyle = white(0.75); ctx.beginPath();
    for (let i = 0; i < 34; i++) { const d = (t * 0.11 + i * 0.618) % 1, [px, py] = at(d, t * (2 + d * 3) + i * 1.7), r = (1.9 - d) * m; ctx.moveTo(px + r, py); ctx.arc(px, py, r, 0, TAU); }
    ctx.fill();
    ctx.strokeStyle = sca("#5a7a34", 0.85 * f); ctx.lineWidth = 2.6 * m; ctx.beginPath();
    for (let i = 0; i < 9; i++) {
      const q = (t * 0.06 + i / 9) % 1, r = R * (1.6 - 1.2 * q), ang = i * 2.4 + t * 0.7 + q * q * 7, px = Math.cos(ang) * r, py = top + Math.sin(ang) * r * flat + q * q * 0.12 * R, dx = -Math.sin(ang), dy = Math.cos(ang) * flat, l = 9 * m * Math.min(1, q * 6, (1 - q) * 5);
      ctx.moveTo(px - dx * l, py - dy * l); ctx.quadraticCurveTo(px, py + Math.sin(t * 3 + i) * 5 * m, px + dx * l, py + dy * l);
    }
    ctx.stroke(); ctx.restore();
  }
  // the waterspout: a spinning funnel of air and bubbles that swings down from the stormy surface and ends in a thin tail
  function drawSpout(SP, a) { spoutAt(SP.x, waveY(SP.x), SP.depth, u, SP.fade * a); }
  function spoutAt(x, top, depth, m, f) {
    const mid = d => (Math.sin(t * 1.7 - d * 4.2) * 24 + Math.sin(t * 0.7 + 1) * 20) * m * d * (0.4 + 0.6 * d), wide = d => (3 + 40 * Math.pow(1 - d, 1.9) + 1.5 * Math.sin(d * 16 - t * 7)) * m, white = v => `rgba(240,247,255,${(v * f).toFixed(3)})`;
    ctx.save(); ctx.translate(x, top); ctx.lineCap = "round";
    const body = new Path2D();
    for (let i = 0; i <= 20; i++) { const d = i / 20; body.lineTo(mid(d) - wide(d), d * depth); }
    for (let i = 20; i >= 0; i--) { const d = i / 20; body.lineTo(mid(d) + wide(d), d * depth); }
    ctx.fillStyle = white(0.24); ctx.fill(body);
    ctx.fillStyle = `rgba(20,40,60,${(0.22 * f).toFixed(3)})`; ctx.beginPath(); // its shaded side
    for (let i = 0; i <= 20; i++) { const d = i / 20; ctx.lineTo(mid(d) + wide(d) * 0.25, d * depth); }
    for (let i = 20; i >= 0; i--) { const d = i / 20; ctx.lineTo(mid(d) + wide(d), d * depth); } ctx.fill();
    // bands of bubbles that go round and down
    ctx.strokeStyle = white(0.5); ctx.lineWidth = 2.4 * m; ctx.beginPath();
    for (let i = 0; i < 11; i++) {
      const d = (t * 0.16 + i / 11) % 1, w = wide(d), c = mid(d), y = d * depth;
      ctx.moveTo(c - w, y - w * 0.16); ctx.quadraticCurveTo(c - w * 0.1, y + w * 0.42 + 2 * m, c + w, y + w * 0.12);
    }
    ctx.stroke();
    for (const near of [0, 1]) {
      ctx.fillStyle = white(near ? 0.85 : 0.35); ctx.beginPath();
      for (let i = 0; i < 46; i++) {
        const d = (t * 0.3 + i / 46) % 1, ang = t * 5 + i * 0.9 + d * 8;
        if ((Math.sin(ang) > 0) != near) continue;
        const px = mid(d) + Math.cos(ang) * (wide(d) + 4 * m), py = d * depth + Math.sin(ang) * wide(d) * 0.2, r = (near ? 2.1 : 1.4) * m * (1 - d * 0.4);
        ctx.moveTo(px + r, py); ctx.arc(px, py, r, 0, TAU);
      }
      ctx.fill();
    }
    // the foot, where it stands on the sea: a ring of foam, and drops that are thrown up and fall back
    ctx.fillStyle = white(0.6); ctx.beginPath();
    for (let i = 0; i < 9; i++) { const px = (i - 4) * 13 * m, r = (8 + 3 * Math.sin(t * 5 + i * 2)) * m * (1 - Math.abs(i - 4) * 0.1); ctx.moveTo(px + r, 0); ctx.ellipse(px, 0, r * 1.2, r * 0.6, 0, 0, TAU); }
    for (let i = 0; i < 26; i++) { const q = (t * 0.9 + i * 0.618) % 1, s = i % 2 ? 1 : -1, px = s * (14 + (22 + i % 7 * 6) * q) * m, py = -(30 + i * 5 % 22) * m * 4 * q * (1 - q) + 6 * m * q, r = (2.4 - 1.2 * q) * m; ctx.moveTo(px + r, py); ctx.arc(px, py, r, 0, TAU); }
    ctx.fill(); ctx.restore();
  }

  function drawWave6Front(k) {
    const S = scene;
    if (!S.net) return;
    if (S.net.active) drawNet(S.net, k);
    const Wh = S.whirl, SP = S.spout;
    if (Wh.active && Wh.R > 2) {
      drawWhirl(Wh, 1);
      if (Math.random() < 0.3 * k) bubbles.push({ x: Wh.x + (Math.random() - 0.5) * 20 * u, y: Wh.y, r: (1 + Math.random()) * u, ph: Math.random() * TAU });
    }
    if (SP.active && SP.depth > 2) {
      drawSpout(SP, 1);
      if (Math.random() < 0.4 * k) ripples.push({ x: SP.x + (Math.random() - 0.5) * 60 * u, r: 1, a: 0.6 });
    }
    // the sardine run: a river of silver fish, with dolphins and diving gannets in among them
    const R = S.sardines;
    if (R.active) {
      R.x += R.dir * 1.3 * u * k; R.ph += 0.06 * k;
      // the dolphins swim in slow curves up and down through the run
      const pod = [0, 1, 2].map(i => { const q = R.ph * 0.32 + i * 2; return [R.x + R.dir * (R.len * (0.15 - i * 0.22) + Math.sin(q * 0.8) * 45 * u), R.cy + Math.sin(q) * 80 * u, Math.cos(q) * 0.55]; });
      // the river of fish opens wherever a dolphin or a gannet comes through, and closes behind it
      const holes = pod.map(([x, y]) => [x + R.dir * 12 * u, y, 85 * u]).concat(R.plunges.map(p => [p.x, p.y, 48 * u]));
      const [main, dark] = R.shiny ? inPal("sardinerun", () => [sc("#c8d8e4"), sc("#5f7f9c")]) : ["#c8d8e4", "#5f7f9c"], shoal = [], glint = [];
      for (const [ox, oy, p] of R.fish) {
        const wave = ox * 0.004 + R.ph * 0.7;
        let x = R.x + ox + Math.sin(R.ph + p) * 10 * u, y = R.cy + oy * 46 * u * (1 - Math.abs(ox) / R.len) + Math.sin(wave) * 30 * u + Math.cos(R.ph * 1.3 + p) * 4 * u, tilt = Math.cos(wave) * 0.22 + Math.sin(R.ph * 1.3 + p) * 0.08;
        if (x < -60 * u || x > W + 60 * u) continue;
        for (const [hx, hy, r] of holes) {
          const dx = x - hx, dy = y - hy || 0.01, d = Math.hypot(dx, dy);
          if (d < r) { const push = (1 - d / r) * r * 0.72; x += dx / d * push; y += dy / d * push; tilt += Math.sign(dy) * (1 - d / r) * 0.6; }
        }
        const L = (7 + (p * 7) % 2) * u;
        shoal.push([x, y, Math.cos(tilt) * L * R.dir, Math.sin(tilt) * L, Math.sin(R.ph * 5 + p * 3) * 0.16]);
        const shine = Math.sin(R.ph * 1.7 + p * 5.3); // a flank that turns to the light
        if (shine > 0.9) glint.push([x, y, L * (shine - 0.9) * 7, tilt * R.dir]);
      }
      drawShoal(shoal, R.dir, main, dark);
      drawGlints(glint);
      pod.forEach(([dx, dy, a], i) => {
        if (dx < -120 * u || dx > W + 120 * u) return;
        const swim = () => drawDolphin(dx, dy, R.dir, a, 90 * u, R.ph * 2 + i);
        if (R.shiny) inPal("sardinerun", swim); else swim(); // the whole run is rose-pink, as in the logbook
      });
      if (water.surface) {
        R.plungeT -= k / 60;
        if (R.plungeT <= 0) { R.plungeT = 0.7 + Math.random() * 1.2; const px = R.x + (Math.random() - 0.5) * R.len * 0.6; if (px > 0 && px < W) { R.plunges.push({ x: px, y: -20 * u, vy: 5 * u }); splash(px); sfxSplash(0.25); } }
        R.plunges = R.plunges.filter(p => {
          // down with all its speed, then it lets itself float back up, out of the water again
          p.x += R.dir * 0.4 * u * k; p.y += p.vy * k; p.vy = p.vy * Math.pow(0.95, k) - 0.035 * u * k;
          if (Math.random() < 0.5) bubbles.push({ x: p.x + (Math.random() - 0.5) * 4 * u, y: p.y - 6 * u, r: (0.8 + Math.random()) * u, ph: Math.random() * TAU });
          drawGannet({ x: p.x, cy: p.y, dir: R.dir, s: 30 * u, ph: 0, st: "plunge", vx: R.dir * 0.7 * u, vy: p.vy, turn: R.dir });
          return p.vy > 0 || p.y > -25 * u;
        });
      }
      const tail = R.dir > 0 ? R.x - R.len * 0.6 : R.x + R.len * 0.6;
      if (R.dir > 0 ? tail > W + 40 * u : tail < -40 * u) R.active = false;
    }
  }

  // The Leviathan: an enormous shape far away in the dark, bigger than any whale, with one glowing eye. Like the megalodon it is
  // one outline in one fill, 100 units long; the body bends in a slow wave, the flippers row and the jaw opens (see levShape).
  const LEV_BODY = "M 50.4 0.4 C 50 -2.8 46.4 -4.4 42 -5.4 C 38 -6.6 35.4 -10.2 29 -10.8 C 14 -11.6 0 -9.4 -14 -6 C -28 -3 -38 -1.4 -47 -0.8 L -47 1 C -36 2.2 -24 5 -10 7.8 C 4 10.4 17 11.4 26 10 C 29.6 9.4 31.4 7.4 32.6 5 L 47.4 3.2 C 49.4 2.9 50.6 2 50.4 0.4 Z";
  // the dark underside; flat colours, because a gradient or a haze this size is slow on a phone
  const LEV_BELLY = "M 47.4 3.2 C 34 1.6 26 -2 12 -2 C -6 -1.8 -26 0.2 -47 1 C -36 2.2 -24 5 -10 7.8 C 4 10.4 17 11.4 26 10 C 29.6 9.4 31.4 7.4 32.6 5 Z";
  const LEV_JAW = "M 49.6 4.4 C 44 5 38 5.4 33 5.4 L 24 7.6 C 27 11.4 37 12.4 45 9.6 C 49.4 8 51.4 5.4 49.6 4.4 Z";
  const LEV_FIN1 = "M 5 8 C 3 12 -1.4 17 -8 20.6 C 3 20 15 15.4 19.4 9.4 Z", LEV_FIN2 = "M -17 5 C -18.6 8 -21.6 10.6 -26 12.4 C -18 12.2 -11 9.6 -7.6 6.6 Z";
  const LEV_TAIL = "M -44 -0.8 C -48 -3 -53 -7.6 -59 -10 C -57 -5 -54.6 -1.4 -52.8 0 C -54.6 1.8 -57 5.4 -59 9.6 C -53 7.4 -48 3.4 -44 1.2 Z";
  // a ridge of hooked spikes along the back: [x, y of the back there, height]
  const LEV_SPIKES = [[27, -10.7, 3], [21, -11, 3.8], [14.6, -10.9, 4.2], [8, -10.3, 4.2], [1.6, -9.4, 3.8], [-4.8, -8.2, 3.4], [-11, -6.8, 2.9], [-17, -5.3, 2.4], [-22.8, -4, 2], [-28.4, -2.9, 1.6], [-33.6, -2.1, 1.3]]
    .map(([x, y, h]) => `M ${x + 2} ${y + 1.4} C ${x + 0.8} ${y - h * 0.4} ${x - 1} ${y - h * 0.9} ${x - 3.4} ${y - h} C ${x - 2.4} ${y - h * 0.5} ${x - 2.2} ${y} ${x - 2.4} ${y + 1.6} Z`).join(" ");
  const LEV_TOP_TEETH = "M 48 3 L 47 5.8 L 46 3.2 Z M 44.4 3.4 L 43.2 7 L 42 3.7 Z M 40.6 3.9 L 39.6 6.6 L 38.4 4.2 Z M 37 4.3 L 36 6.6 L 35 4.6 Z", LEV_LOW_TEETH = "M 46.4 5 L 45.4 2 L 44.4 5.2 Z M 42.6 5.3 L 41.4 1.8 L 40.2 5.5 Z M 38.8 5.5 L 37.8 3 L 36.8 5.6 Z";
  const LEV_FOLDS = "M 31 -8 C 28 -3 28 3 30 7 M 26 -9 C 22.6 -3 22.6 4 24.6 8.6 M 44 7.6 C 34 9.6 22 8.6 12 6 M 40 9.4 C 30 11 18 10 7 7.6 M 14 -8.6 C 10.8 -5 10.4 -1 11.6 2 M 3 -7.4 C 0.4 -4 0 -1 1 1.6 M -9 -5.2 C -11 -2.8 -11.2 -0.6 -10.4 1.4";
  // open: how far the eye is open (0..1), gape: the jaw
  function levShape(x, y, dir, L, ph, a, open, gape) {
    const bend = px => { const f = (50 - px) / 100; return Math.sin(ph * 2 - f * 5) * 5 * f * f + Math.sin(ph * 2) * 0.5; };
    const row = Math.sin(ph * 3) * 0.28, jaw = px => bend(px) + gape * (px - 26);
    const parts = [bendP(LEV_BODY + " " + LEV_SPIKES + " " + LEV_TAIL, bend), bendP(LEV_JAW, jaw)];
    for (const [d, y0, r] of [[LEV_FIN1, 8, row], [LEV_FIN2, 5, -row]]) parts.push(pathFrom(stepsOf(d), (n, i, j) => j % 2 ? n[j] + bend(n[j - 1]) - Math.max(0, n[j] - y0) * r : n[j] - Math.max(0, n[j + 1] - y0) * r * 0.8));
    const all = new Path2D(); for (const q of parts) all.addPath(q);
    const dark = sc("#0a141c"), edge = sc("#2b4a58"), tooth = sca("#b8ccd0", 0.75);
    ctx.save(); ctx.translate(x, y); ctx.scale(dir * L / 100, L / 100);
    ctx.globalAlpha *= a; ctx.lineCap = "round";
    // no longer than the mouth is open, or they would shine through the skin
    const bite = Math.min(1, 0.3 + gape * 4.6), teeth = (d, base, by) => pathFrom(stepsOf(d), (n, i, j) => j % 2 ? base + (n[j] - base) * bite + by(n[j - 1]) : n[j]);
    ctx.fillStyle = tooth; ctx.fill(teeth(LEV_TOP_TEETH, 3.6, bend)); ctx.fill(teeth(LEV_LOW_TEETH, 5.3, jaw));
    const under = bendP(LEV_BELLY, bend); parts.slice(1).forEach(q => under.addPath(q));
    ctx.fillStyle = edge; ctx.fill(all); ctx.fillStyle = dark; ctx.fill(under);
    ctx.strokeStyle = sca("#0a141c", 0.6); ctx.lineWidth = 0.35; ctx.stroke(bendP(LEV_FOLDS, bend));
    // a row of small lights along its side, that wake up one after the other
    const amber = hexRgb(sc("#ffd27a")).join(",");
    for (let i = 0; i < 12; i++) { const px = 22 - i * 5.4; ctx.fillStyle = `rgba(${amber},${(0.22 + 0.4 * Math.max(0, Math.sin(ph * 4 - i * 0.55)) ** 3).toFixed(2)})`; ctx.beginPath(); ctx.arc(px, -4 + i * 0.28 + bend(px), 0.42 - i * 0.018, 0, TAU); ctx.fill(); }
    ctx.restore();
    // the eye glows; its lids open while it passes in front of you
    const ex = x + dir * L * 0.365, ey = y + L * (-0.021 + bend(36.5) / 100), h = 0.3 + 0.7 * open;
    glow(ex, ey, L * (0.022 + 0.016 * open), amber, 0.35 + 0.3 * open);
    ctx.save(); ctx.translate(ex, ey); ctx.scale(dir * L / 100, L / 100); ctx.rotate(0.16);
    ctx.fillStyle = sca("#ffd27a", 0.95); ctx.beginPath(); ctx.moveTo(1.5, 0); ctx.quadraticCurveTo(0, -1.7 * h, -1.5, 0); ctx.quadraticCurveTo(0, 1.5 * h, 1.5, 0); ctx.fill();
    ctx.fillStyle = "#0a0c10"; ctx.beginPath(); ctx.ellipse(0.1, -0.05, 0.2, 0.72 * h, 0, 0, TAU); ctx.fill();
    ctx.restore();
    return [ex, ey];
  }
  function drawLeviathan(k) {
    const Lv = scene.leviathan;
    if (!Lv || !Lv.active) return;
    Lv.x += Lv.dir * 0.8 * u * k; Lv.ph += 0.01 * k;
    const L = Lv.size, ex = Lv.x + Lv.dir * L * 0.365, mid = smooth(Math.max(0, 1 - Math.abs(ex - W / 2) / (W * 0.42)));
    const blink = 1 - 0.9 * smooth(Math.max(0, Math.sin(Lv.ph * 1.3) - 0.97) / 0.03);
    const [hx, hy] = Lv.eye = levShape(Lv.x, Lv.y, Lv.dir, L, Lv.ph, 0.62, mid * blink, 0.02 + 0.17 * smooth(Math.max(0, Math.sin(Lv.ph * 0.9 - 0.6))) * (0.3 + 0.7 * mid));
    if (!Lv.logged && spot("leviathan", hx, hy, 80 * u)) { Lv.logged = true; seen("leviathan", [hx, hy]); }
    if (Lv.dir > 0 ? Lv.x > W + L * 0.6 : Lv.x < -L * 0.6) { if (Lv.shiny) Lv.dir *= -1; else Lv.active = false; }
  }

  // A shooting star, mirrored in the water: a bright head with a long tail, and a soft light that slides along below it.
  function drawMeteor(m) {
    const z = m.z || 1, p = m.age / 1.4, a = Math.sin(p * Math.PI), go = 270 * u * z, tail = 200 * u * z * Math.min(1, 0.25 + p * 1.6), drop = 0.17;
    const x = m.x + m.dir * p * go, y = waveY(x) + (5 + p * 270 * z * drop) * u, tx = x - m.dir * tail, ty = Math.max(waveY(tx) + 2 * u, y - tail * drop), w = 1.7 * u * z;
    ctx.save(); ctx.globalCompositeOperation = "lighter";
    // the light in the water: a round glow pulled out into a long beam below the star, so it has no edges; it slants back along the path
    const wide = 60 * u * z, long = H * 0.33;
    ctx.save(); ctx.transform(1, 0, -m.dir * 0.2 * long / wide, long / wide, x - m.dir * 0.2 * long, y + long * 0.8); glow(0, 0, wide, "255,250,220", 0.26 * a); ctx.restore();
    const g = ctx.createLinearGradient(x, y, tx, ty);
    g.addColorStop(0, `rgba(255,252,230,${a.toFixed(3)})`); g.addColorStop(0.35, `rgba(190,220,255,${(0.5 * a).toFixed(3)})`); g.addColorStop(1, "rgba(150,200,255,0)");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(x, y - w); ctx.lineTo(tx, ty); ctx.lineTo(x, y + w); ctx.arc(x, y, w, Math.PI / 2, -Math.PI / 2, m.dir > 0); ctx.fill();
    glow(x, y, 17 * u * z, "255,246,214", 0.85 * a);
    ctx.restore();
  }

  // The round shadow of the earth on the moon. `off` runs from -1 (not yet there) through 0 (right over it) to 1 (gone again).
  // The edge is soft. As long as part of the moon is lit the shadow looks dark; only when it covers everything does it glow red.
  function earthShadow(x, y, r, off, red) {
    const R = r * 2.6, sx = x + off * (R + r * 1.1), sy = y - off * r * 0.8, c = (a, b) => Math.round(a + (b - a) * red);
    ctx.save();
    ctx.beginPath(); ctx.arc(x, y, r * 1.02, 0, TAU); ctx.clip();
    const g = ctx.createRadialGradient(sx, sy, R * 0.82, sx, sy, R);
    g.addColorStop(0, `rgb(${c(44, 122)},${c(30, 30)},${c(40, 18)})`); g.addColorStop(1, "rgba(110,52,40,0)");
    ctx.fillStyle = g; ctx.fillRect(x - r * 1.1, y - r * 1.1, r * 2.2, r * 2.2);
    if (red > 0) {
      const h = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r);
      h.addColorStop(0, `rgba(224,116,66,${red})`); h.addColorStop(1, `rgba(122,30,18,${red})`);
      ctx.fillStyle = h; ctx.fillRect(x - r * 1.1, y - r * 1.1, r * 2.2, r * 2.2);
    }
    ctx.restore();
  }

  // The tower upside down in the water, in wavering slices: the wide foot at the surface, then the gallery and the lamp.
  function lighthouseMirror(x, y, s, T, a) {
    const wob = d => Math.sin(T * 2 + d * 0.14) * (1 + d * 0.022) * s, slice = (d, w, h, c, f) => { ctx.fillStyle = sca(c, a * f); ctx.fillRect(x - w / 2 * s + wob(d), y + d * s, w * s, h * s); };
    for (let i = 0; i < 14; i++) slice(i * 6, 23 - i * 0.75, 5.3, i % 4 < 2 ? "#e8f8f0" : "#c85a5a", 0.95 - i * 0.02);
    slice(84, 21, 3, "#c85a5a", 0.9);
    const lamp = 0.7 + 0.3 * Math.sin(T * 3);
    slice(88, 11, 10, "#dcffe6", 0.7 + 0.3 * lamp);
    const lx = x + wob(93);
    ctx.fillStyle = sca("#c85a5a", a * 0.9); ctx.beginPath(); ctx.moveTo(lx - 8 * s, y + 99 * s); ctx.lineTo(lx + 8 * s, y + 99 * s); ctx.lineTo(lx, y + 107 * s); ctx.fill();
    glow(lx, y + 93 * s, 30 * s, hexRgb(sc("#dcffe6")).join(","), a * lamp * 0.8);
  }

  // The sky moments and the ghost lighthouse are drawn on top, after the night has darkened the water.
  function drawWave6Sky(k) {
    const S = scene;
    if (!S.net) return;
    if (night > 0.05) {
      drawCoralEggs(0.6 * night);
      drawEggCloud(0.5 * night);
      if (S.songRings.length) drawSongWaves(S.songRings, MOMENT_GLOW.whalesong[S.songMoment && S.songMoment.shiny ? 1 : 0], 0.6 * night);
      drawBubbleRings(S.bubbleRings, 0.6 * night, 0);
      if (S.whirl.active && S.whirl.R > 2) drawWhirl(S.whirl, 0.75 * night);
      if (S.spout.active && S.spout.depth > 2) drawSpout(S.spout, 0.6 * night);
    }
    // shooting stars streak across the surface and their light flickers down into the water
    for (const m of S.meteor.list) if (m.age >= 0) drawMeteor(m);
    // a lunar eclipse: the shadow of the earth slides over the reflection of the full moon and turns it a deep copper red
    const E = S.eclipse;
    if (E.active && E.fade > 0 && S.moon) {
      const r = 16 * u, x = S.moon.x + Math.sin(t * 0.8) * 2 * u, y = waveY(S.moon.x) + 34 * u;
      const off = E.age < 22 ? -Math.max(0, 1 - E.age / 11) : Math.max(0, 1 - (45 - E.age) / 11), red = smooth(Math.max(0, Math.min(1, 1.45 - Math.abs(off) * 2.6)));
      ctx.fillStyle = `rgba(60,12,6,${(0.12 * E.fade).toFixed(3)})`; ctx.fillRect(0, 0, W, H);
      ctx.save(); ctx.globalAlpha = Math.max(0.3, night);
      glow(x, y, r * 3.6, "214,84,48", 0.45 * red);
      earthShadow(x, y, r, off, red);
      ctx.restore();
    }
    // the ghost lighthouse: a lighthouse that is not there, whose beam sweeps through the water
    const Lh = S.lighthouse;
    if (Lh) {
      Lh.ph += 0.01 * k;
      Lh.horn = (Lh.horn === undefined ? 3 : Lh.horn) - k / 60;
      if (Lh.horn <= 0) { Lh.horn = 14 + Math.random() * 8; sfxFoghorn(); }
      const lx = Lh.x, ly = -60 * u, ang = Math.PI / 2 + Math.sin(t * 0.5 + Lh.ph) * 1.05, half = 0.09, len = H * 1.3;
      const strength = 0.08 + 0.2 * night, top = waveY(lx);
      const paint = () => {
        ctx.save(); ctx.globalCompositeOperation = "lighter";
        const g = ctx.createLinearGradient(lx, ly, lx + Math.cos(ang) * len, ly + Math.sin(ang) * len);
        g.addColorStop(0, sca("#dcffe6", strength * 1.6)); g.addColorStop(1, sca("#dcffe6", 0));
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(lx + Math.cos(ang - half) * len, ly + Math.sin(ang - half) * len); ctx.lineTo(lx + Math.cos(ang + half) * len, ly + Math.sin(ang + half) * len); ctx.closePath(); ctx.fill();
        ctx.restore();
        lighthouseMirror(lx, top + 5 * u, u, t, 0.48 + 0.3 * night);
      };
      if (Lh.shiny) inPal("lighthouse", paint); else paint();
      if (!Lh.logged && diverMode) {
        const da = Math.atan2(diver.y - ly, diver.x - lx);
        if ((Math.abs(da - ang) < half * 0.8 || lit(lx, top + 40 * u, 30 * u)) && hold("lighthouse", [lx, top + 40 * u])) { Lh.logged = true; seen("lighthouse", [diver.x, diver.y]); }
      }
    }
  }

  // ---- logbook pictures of the moments and legends ------------------------------------
  Object.assign(THUMBS, {
    ghostnet: () => {
      drawGaribaldi({ x: 60, cy: 44, dir: 1, s: 46, ph: 1 });
      ctx.strokeStyle = "rgba(170,195,170,0.85)"; ctx.lineWidth = 1;
      ctx.beginPath();
      for (let j = 0; j <= 5; j++) for (let i = 0; i <= 8; i++) { const x = 22 + i * 9.5, y = 18 + j * 10 + Math.sin(i / 8 * Math.PI) * 6; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
      for (let i = 0; i <= 8; i++) for (let j = 0; j <= 5; j++) { const x = 22 + i * 9.5, y = 18 + j * 10 + Math.sin(i / 8 * Math.PI) * 6; j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
      ctx.stroke();
      ctx.fillStyle = "#e0702a"; for (let i = 0; i <= 8; i += 2) { ctx.beginPath(); ctx.arc(22 + i * 9.5, 16 + Math.sin(i / 8 * Math.PI) * 6, 2.6, 0, TAU); ctx.fill(); }
    },
    waterspout: () => { ctx.fillStyle = "rgba(30,40,55,0.6)"; ctx.fillRect(0, 0, TW, 18); spoutAt(60, 18, 60, 0.75, 1); },
    whirlpool: () => whirlAt(60, 42, 38, 0.7, 1.4),
    sardinerun: () => {
      for (let i = 0; i < 46; i++) { const x = 4 + (i * 53) % 112; drawFishShape(x, 28 + ((i * 29) % 34) - Math.abs(x - 60) * 0.1, Math.sin(x * 0.05) * 0.2, 5.5, "#c8d8e4", "#5f7f9c", i, false, FISH_FORMS.noordzee); }
      drawDolphin(34, 66, 1, -0.15, 44, 0.5);
      drawGannet({ x: 92, cy: 18, dir: 1, s: 26, ph: 0, st: "plunge", vx: 0.3, vy: 3 });
    },
    meteor: () => {
      ctx.fillStyle = "#06101c"; ctx.fillRect(0, 0, TW, TH);
      ctx.fillStyle = "rgba(255,255,255,0.8)"; for (let i = 0; i < 16; i++) { ctx.beginPath(); ctx.arc((Math.sin(i * 12.9) * 0.5 + 0.5) * TW, (Math.sin(i * 78.2) * 0.5 + 0.5) * 44, 0.7, 0, TAU); ctx.fill(); }
      const g = ctx.createLinearGradient(98, 24, 14, 5); g.addColorStop(0, "rgba(255,252,230,1)"); g.addColorStop(0.35, "rgba(190,220,255,0.55)"); g.addColorStop(1, "rgba(150,200,255,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(98.5, 22); ctx.lineTo(14, 5); ctx.lineTo(97.5, 26); ctx.arc(98, 24, 2, Math.PI / 2, -Math.PI / 2, true); ctx.fill(); glow(98, 24, 13, "255,246,214", 0.9);
      ctx.strokeStyle = "rgba(255,255,255,0.45)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(0, 54); for (let x = 0; x <= TW; x += 6) ctx.lineTo(x, 54 + Math.sin(x * 0.15) * 1.5); ctx.stroke();
      ctx.strokeStyle = "rgba(255,250,220,0.55)"; ctx.beginPath(); ctx.moveTo(70, 58); ctx.lineTo(104, 58); ctx.stroke();
    },
    eclipse: () => {
      ctx.fillStyle = "#0a0e1a"; ctx.fillRect(0, 0, TW, TH);
      const g = ctx.createRadialGradient(54, 36, 3, 60, 42, 22); g.addColorStop(0, "#d86a3a"); g.addColorStop(1, "#7a1e12");
      glow(60, 42, 50, "214,84,48", 0.6);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(60, 42, 22, 0, TAU); ctx.fill();
    },
    leviathan: () => { levShape(62, 40, 1, 104, 1.2, 0.95, 1, 0.12); },
    lighthouse: () => {
      ctx.fillStyle = "#081420"; ctx.fillRect(0, 0, TW, TH);
      const g = ctx.createLinearGradient(70, -10, 40, 84); g.addColorStop(0, sca("#dcffe6", 0.55)); g.addColorStop(1, sca("#dcffe6", 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(74, -10); ctx.lineTo(18, 84); ctx.lineTo(56, 84); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.45)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(0, 10); for (let x = 0; x <= TW; x += 6) ctx.lineTo(x, 10 + Math.sin(x * 0.15) * 1.5); ctx.stroke();
      lighthouseMirror(74, 13, 0.6, 0.4, 0.9);
    },
  });

  // sonar for the two new legends
  Object.assign(SONAR_HINTS, {
    leviathan: ["Je sonar komt terug van iets dat groter is dan een berg...", "Your sonar bounces off something bigger than a mountain..."],
    lighthouse: ["Een misthoorn antwoordt, ver weg... maar er is geen kust.", "A foghorn answers, far away... but there is no coast."],
  });

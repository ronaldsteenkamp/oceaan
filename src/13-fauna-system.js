  // ---- the fourth wave of animals -------------------------------------------
  // Thirty-six more animals, all run by one small system: swimmers in open water, gliders just above the floor,
  // animals that sit or crawl on the floor, animals at the surface, a diving cormorant, and visitors that pass by.

  // ---- shared shapes ------------------------------------------------------------
  // A shark seen from the side, facing right, 100 units long. The belly and the darker back share their outer edge with the body.
  const SHARK = {
    body: "M 50 0.4 C 47 -4 38 -8 24 -8.6 C 8 -9.2 -8 -7.6 -20 -4.8 C -27 -3.2 -32 -2.2 -38 -1.8 L -38 1.8 C -32 2.4 -26 3.4 -18 4.8 C -4 7.4 12 8 26 6.8 C 38 5.6 47 3.4 50 0.4 Z",
    back: "M 50 0.4 C 47 -4 38 -8 24 -8.6 C 8 -9.2 -8 -7.6 -20 -4.8 C -27 -3.2 -32 -2.2 -38 -1.8 C -30 -1.8 -24 -2.4 -18 -3 C -4 -4.6 12 -5.6 26 -5 C 38 -4.2 45 -2 50 0.4 Z",
    belly: "M 50 0.4 C 42 2.4 34 2.6 24 2.4 C 8 2.2 -8 2 -20 1.4 C -27 1 -32 1.2 -38 1.7 L -38 1.8 C -32 2.4 -26 3.4 -18 4.8 C -4 7.4 12 8 26 6.8 C 38 5.6 47 3.4 50 0.4 Z",
    dorsal: "M 13 -7 C 8 -13 2 -20 -6 -24 C -5.4 -17 -5.4 -12 -8 -5 Z",
    second: "M -19 -3 C -22 -7 -25 -9 -29 -10 C -28 -7 -28 -5 -29 -1.6 Z",
    under: "M -8 5 C -11 9 -14 11.6 -18.6 12.4 C -17.6 9 -17.6 6 -18.6 3 Z M -25 2 C -27 5 -29 6.8 -32 7.4 C -31.2 5 -31.2 3 -32 1 Z",
    pec: "M 22 5 C 17 13 8 19 -1 21 C 3 14 5 10 7 5 C 10 2.6 19 2.6 22 5 Z",
    tail: "M 5 -1.5 C -2 -4 -11 -11 -20 -17 C -16 -9 -11 -4 -9.4 -0.4 C -10 4 -12 8 -14.6 11 C -8 8 -2 3.4 5 1.5 Z",
    gills: [29, 26.6, 24.2, 21.8, 19.4], eye: [40, -2.6, 1.3], beat: 2, amp: 2.6,
  };
  // o changes the shape: other parts, "tip" for white ends to the fins, "paint" for a pattern on the skin under the belly
  function sharkForm(L, top, belly, ph, o = {}) {
    const S = Object.assign({}, SHARK, o), w = tailSway(ph * S.beat, 12, -37, S.amp), body = swayP(S.body, w);
    ctx.save(); ctx.scale(L / 100, L / 100);
    // the far flipper lies in the shade of the body
    ctx.save(); ctx.translate(6, 0); ctx.scale(0.94, 0.8 - Math.sin(ph * 1.3) * 0.05); fillWith(P(S.pec), top); fillWith(P(S.pec), "rgba(0,0,0,0.18)"); ctx.restore();
    if (S.lobe) S.lobe(w);
    swayTail(P(S.tail), top, w);
    if (S.tip) swayTail(P(S.tail), S.tip, w, P("M -13.4 -40 L -40 -40 L -40 -4 L -10 -4 Z"));
    if (S.dorsal) { const fin = swayP(S.dorsal, w); fillWith(fin, top); if (S.tip) paintInside(fin, S.tip, P("M -40 -40 L 40 -40 L 40 -15.4 L -40 -17 Z")); }
    fillWith(swayP(S.second, w), top); fillWith(swayP(S.under, w), top);
    fillWith(body, top); fillWith(swayP(S.back, w), "rgba(0,0,0,0.13)");
    if (S.paint) S.paint(w, body);
    fillWith(swayP(S.belly, w), belly);
    ctx.strokeStyle = "rgba(0,0,0,0.3)"; ctx.lineWidth = 0.6; ctx.lineCap = "round"; ctx.beginPath();
    for (const x of S.gills) { ctx.moveTo(x + 0.5, -3.6); ctx.quadraticCurveTo(x - 0.7, -0.8, x, 2); } ctx.stroke();
    if (S.mouth) { ctx.strokeStyle = "rgba(0,0,0,0.4)"; ctx.stroke(P(S.mouth)); }
    // the near flipper tilts a little to steer
    ctx.save(); ctx.translate(16, 4); ctx.rotate(Math.sin(ph * 1.3) * 0.07); ctx.translate(-16, -4); fillWith(P(S.pec), top); ctx.restore();
    if (S.eye) eye(...S.eye, "#0b0f12");
    ctx.restore();
  }

  // A wavy body for snakes, from the head at +0.5 to the tail at -0.5.
  function snakePoints(s, ph, n = 16) {
    const pts = [];
    for (let i = 0; i <= n; i++) { const f = i / n; pts.push([s * (0.5 - f), Math.sin(ph * 3 - f * 7) * s * 0.07 * (0.3 + f)]); }
    return pts;
  }

  // ---- fish ------------------------------------------------------------------
  // A Picasso triggerfish: a tilted diamond, the eye set far back, blue and black bands, a yellow lip line.
  const TRIG_BODY = "M 50 3 C 44 -10 30 -24 10 -30 C -6 -34 -24 -22 -36 -7 L -36 7 C -24 22 -6 32 8 30 C 28 26 44 14 50 3 Z";
  const TRIG_DORSAL = "M -2 -32 C -14 -42 -32 -26 -39 -8 L -32 0 L 2 -20 Z";
  const TRIG_ANAL = "M -2 31 C -14 40 -32 26 -39 8 L -32 0 L 2 20 Z";
  const TRIG_TAIL = "M 5 -6 L 0 -7 L -14 -11 C -11 -4 -11 4 -14 11 L 0 7 L 5 6 Z";
  const TRIG_TOP = "M -60 -50 L 60 -50 L 60 -4 C 30 -8 0 -4 -60 0 Z";
  const TRIG_WEDGE = "M 10.5 -8 C 5 6 -7 20 -14 32 L 2 32 C 6 20 12 8 16 -4 Z";
  function drawTrigger(f) {
    const s = f.s;
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100);
    const dark = sh("#1e1e22");
    ctx.save(); ctx.translate(-36, 0); ctx.rotate(Math.sin(f.ph * 2) * 0.25); fillWith(P(TRIG_TAIL), dark); ctx.restore();
    const wave = Math.sin(f.ph * 3) * 0.06;
    ctx.save(); ctx.scale(1, 1 + wave); fillWith(P(TRIG_DORSAL), sh("#6a6450")); fillWith(P(TRIG_ANAL), sh("#6a6450")); ctx.restore();
    fillWith(P(TRIG_BODY), sh("#f2ead6"));
    paintInside(P(TRIG_BODY), sh("#bfae7a"), P(TRIG_TOP));
    paintInside(P(TRIG_BODY), dark, P(TRIG_WEDGE));
    ctx.save(); ctx.clip(P(TRIG_BODY)); ctx.lineCap = "round";
    // the rear stripes and the bands across the face
    ctx.strokeStyle = dark; ctx.lineWidth = 2.4;
    for (const x of [-20, -26, -32]) { ctx.beginPath(); ctx.moveTo(x, -2); ctx.lineTo(x - 5, 16); ctx.stroke(); }
    ctx.strokeStyle = sh("#3a7fe0"); ctx.lineWidth = 2.6;
    for (const x of [26, 18]) { ctx.beginPath(); ctx.moveTo(x, -30); ctx.lineTo(x - 10.5, 5); ctx.stroke(); }
    ctx.strokeStyle = dark; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(22, -30); ctx.lineTo(11.5, 5); ctx.stroke();
    ctx.strokeStyle = sh("#f2b820"); ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(48, 6); ctx.quadraticCurveTo(30, 12, 12, 8); ctx.stroke();
    ctx.restore();
    // trigger spine, pectoral fin, lips and the eye high up on the head
    ctx.strokeStyle = dark; ctx.lineWidth = 2.2; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(8, -30); ctx.lineTo(2, -40); ctx.stroke();
    ctx.fillStyle = "rgba(240,220,160,0.7)"; ctx.beginPath(); ctx.ellipse(8, 8, 6, 3, 0.5 + Math.sin(f.ph * 4) * 0.3, 0, TAU); ctx.fill();
    ctx.fillStyle = sh("#f2b820"); ctx.beginPath(); ctx.ellipse(48, 4, 3.4, 2.6, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = "#f2e8c8"; ctx.beginPath(); ctx.arc(22, -13, 4.6, 0, TAU); ctx.fill();
    eye(22.6, -13, 3, "#101010");
    ctx.restore();
  }
  // A moon wrasse: a slender green torpedo with pink markings and a yellow crescent tail.
  // It rows with its breast fins and hardly uses its tail: a yellow half moon with pink tips.
  const WRASSE_BODY = "M 50 1 C 46 -8 32 -14 12 -15 C -8 -15.4 -24 -11 -35 -6.6 C -39 -5 -42 -4.6 -46 -4.8 C -49.5 -2.4 -49.5 2.4 -46 4.8 C -42 4.6 -39 5 -35 6.6 C -24 11 -8 14.6 12 14 C 32 13 46 8 50 1 Z";
  const WRASSE_FIN = "M 29 -9 C 26 -18 15 -20 4 -20.4 C -12 -20.8 -26 -17.6 -36 -11 L -33 -4 Z M 3 11 C -1 18.6 -14 19 -24 16.4 C -30 14.6 -34 12 -36 10 L -33 4 Z";
  const WRASSE_TAIL = "M 4 -4.7 C -4 -7 -13 -13 -26 -20 C -18 -11 -13.4 -5 -13.4 0 C -13.4 5 -18 11 -26 20 C -13 13 -4 7 4 4.7 Z";
  const WRASSE_TIPS = "M 0 -5.6 C -6 -7.8 -14 -13.4 -26 -20 C -19 -12.4 -13 -8 -3 -3.8 Z M 0 5.6 C -6 7.8 -14 13.4 -26 20 C -19 12.4 -13 8 -3 3.8 Z";
  const WRASSE_PEC = "M 3 -3.4 C -5 -8 -17 -10 -27 -7 C -24 0 -13 6 2 3.6 Z", WRASSE_PEC2 = "M -4 -2.6 C -10 -5.6 -17 -7 -23.4 -5.8 C -20 -1.8 -12 1 -4 0.8 Z";
  function drawWrasse(f) {
    const s = f.s;
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100);
    const row = f.ph * 3; ctx.translate(0, Math.sin(row - 0.8) * 0.8); // every stroke lifts it a little
    ctx.save(); ctx.translate(-45, 0); ctx.rotate(Math.sin(f.ph) * 0.12); fillWith(P(WRASSE_TAIL), sh("#f2c840")); fillWith(P(WRASSE_TIPS), sh("#e8609a")); ctx.restore();
    fillWith(P(WRASSE_FIN), sh("#e8609a"));
    fillWith(P(WRASSE_BODY), sh("#3fbf8a"));
    ctx.save(); ctx.clip(P(WRASSE_BODY));
    ctx.strokeStyle = sh("#f070b0"); ctx.lineWidth = 2; ctx.lineJoin = "round";
    ctx.beginPath(); for (let i = 0; i <= 12; i++) ctx.lineTo(-38 + i * 6, -3 + (i % 2) * 4); ctx.stroke();
    ctx.beginPath(); for (let i = 0; i <= 10; i++) ctx.lineTo(-30 + i * 6, 6 + (i % 2) * 3); ctx.stroke();
    // pink lines radiating over the blue-green head
    ctx.fillStyle = sh("#2fa0b0"); ctx.beginPath(); ctx.ellipse(40, 0, 14, 16, 0, 0, TAU); ctx.fill();
    for (const a of [-0.5, 0.1, 0.6]) { ctx.beginPath(); ctx.moveTo(38, 0); ctx.lineTo(38 + Math.cos(a + Math.PI) * 14, Math.sin(a + Math.PI) * 14); ctx.stroke(); }
    ctx.restore();
    rowFin(P(WRASSE_PEC), sh("#2fa0b0"), 21, 3, -0.35, row); rowFin(P(WRASSE_PEC2), sh("#f070b0"), 21, 3, -0.35, row);
    eye(38, -3, 2.6, "#101010");
    ctx.restore();
  }
  // A blue tang: a tall royal-blue oval with a black "palette" mark and a yellow tail.
  const TANG_BODY = "M 48 2 C 46 -12 34 -26 10 -28 C -14 -30 -32 -18 -38 -4 L -38 4 C -32 18 -14 28 10 26 C 32 24 46 14 48 2 Z";
  const TANG_DORSAL = "M 35 -18 C 12 -37 -24 -32 -39 -4 L -32 0 L 26 -14 Z";
  const TANG_ANAL = "M 32 18 C 8 34 -24 30 -39 4 L -32 0 L 24 13 Z";
  const TANG_MARK = "M 32 -14 C 16 -26 -18 -24 -36 -6 C -24 -10 -12 -10 -6 -4 C -12 4 -8 13 4 11 C 0 3 6 -5 16 -7 C 22 -9 28 -9 32 -14 Z";
  const TANG_TAIL = "M 6 -3.5 L 0 -4.5 L -14 -14 C -10 -6 -9 6 -14 14 L 0 4.5 L 6 3.5 Z";
  function drawSurgeon(f) {
    const s = f.s;
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100);
    const blue = sh("#2f5fe0"), black = sh("#0e1430");
    ctx.save(); ctx.translate(-38, 0); ctx.rotate(Math.sin(f.ph * 2) * 0.3); fillWith(P(TANG_TAIL), sh("#f2d030")); ctx.restore();
    // (the fins as shapes, without an outline)
    for (const fin of [TANG_DORSAL, TANG_ANAL]) fillWith(P(fin), blue);
    fillWith(P(TANG_BODY), blue);
    paintInside(P(TANG_BODY), black, P(TANG_MARK));
    ctx.fillStyle = sh("#f2d030"); ctx.beginPath(); ctx.moveTo(18, 4); ctx.lineTo(6, 0 + Math.sin(f.ph * 5) * 2); ctx.lineTo(6, 10 + Math.sin(f.ph * 5) * 2); ctx.closePath(); ctx.fill();
    eye(36, -6, 3.6, "#101010");
    ctx.restore();
  }
  // A mandarinfish: a chunky little blue fish with orange squiggles, a big head and fanning fins.
  const MAND_BODY = "M 40 2 C 40 -14 30 -22 14 -22 C -6 -22 -24 -14 -40 -4 L -40 4 C -24 12 -6 20 12 20 C 30 20 40 14 40 2 Z";
  const MAND_SAIL = "M 14 -21 C 12 -40 -2 -44 -8 -21 L -8 -13 L 14 -13 Z";
  const MAND_DORSAL = "M -8 -20 C -20 -28 -34 -18 -44 -6 L -36 0 L -4 -12 Z";
  const MAND_ANAL = "M -6 18 C -20 24 -34 16 -44 6 L -36 0 L -2 11 Z";
  const MAND_TAIL = "M 6 -3.5 C -6 -14 -18 -12 -18 0 C -18 12 -6 14 6 3.5 Z";
  const MAND_FAN = "M 0 0 C 6 -6 16 -4 16 4 C 16 12 6 14 0 6 Z";
  function drawMandarin(f) {
    const s = f.s, fan = Math.sin(f.ph * 4);
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100);
    const blue = sh("#2f6fe0"), orange = sh("#f08a30");
    ctx.save(); ctx.translate(-40, 0); ctx.rotate(Math.sin(f.ph * 2) * 0.25); fillWith(P(MAND_TAIL), orange); ctx.restore();
    ctx.save(); ctx.translate(4, -21); ctx.scale(1, 0.8 + 0.2 * Math.sin(f.ph * 1.5)); ctx.translate(-4, 21); fillWith(P(MAND_SAIL), orange); ctx.restore();
    // (no outlines round the fins: shapes, not contours, as everywhere else)
    for (const fin of [MAND_DORSAL, MAND_ANAL]) fillWith(P(fin), blue);
    fillWith(P(MAND_BODY), blue);
    ctx.save(); ctx.clip(P(MAND_BODY));
    ctx.strokeStyle = orange; ctx.lineWidth = 3; ctx.lineCap = "round";
    // wavy orange lines all over, like a marbled pattern
    for (let r = 0; r < 4; r++) { ctx.beginPath(); for (let i = 0; i <= 14; i++) { const x = -40 + i * 6, y = -14 + r * 9 + Math.sin(i * 1.3 + r * 2) * 3; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }
    ctx.fillStyle = sh("#3fc0a0"); ctx.beginPath(); ctx.ellipse(32, 6, 9, 8, 0, 0, TAU); ctx.fill();
    ctx.restore();
    ctx.save(); ctx.translate(10, 4); ctx.rotate(0.3 + fan * 0.35); ctx.fillStyle = sca("#f0963c", 0.8); ctx.fill(P(MAND_FAN)); ctx.restore();
    ctx.fillStyle = sh("#f2c030"); ctx.beginPath(); ctx.arc(28, -8, 6.5, 0, TAU); ctx.fill();
    eye(29, -8, 3.6, "#101010");
    ctx.restore();
  }
  // A needlefish: a silver rod with a green back and a beak full of teeth, its fins far to the back. A wave runs through its rear half.
  const NEED_BODY = "M 88 -0.5 C 72 -1 57 -1.8 46 -3.2 C 32 -5 10 -5.6 -10 -5.2 C -28 -4.8 -42 -3.4 -54 -1.9 C -56 -0.8 -56 0.8 -54 1.9 C -42 3.6 -28 5.2 -10 5.6 C 10 6 30 5.2 44 3 C 58 1.9 74 1.3 90 0.7 C 90.6 0.1 89.6 -0.4 88 -0.5 Z";
  const NEED_BACK = "M 60 -1.6 C 55 -2 50 -2.7 46 -3.2 C 32 -5 10 -5.6 -10 -5.2 C -28 -4.8 -42 -3.4 -54 -1.9 C -54.8 -1.5 -55.2 -1 -55.4 -0.5 C -42 -1.2 -28 -1.9 -10 -2 C 10 -2.1 34 -2 46 -1.6 C 51 -1.4 55 -1.4 60 -1.6 Z";
  const NEED_FINS = "M -26 -3.4 C -28 -8 -30 -11.4 -34.6 -13 C -36 -8.4 -42 -5.4 -50 -2.6 L -47 -0.8 Z M -28 3.6 C -30 8 -32 11 -36.4 12.6 C -37.6 8.4 -43 5.4 -50 2.8 L -47 0.8 Z";
  const NEED_TAIL = "M 5 -1.9 C -2 -3 -7 -7.6 -13 -11.6 C -10.4 -5 -9.6 -2 -9.8 1 C -10.4 6 -12.6 11 -15.6 15 C -8 11 -2 3.6 5 1.9 Z";
  function drawNeedle(f) {
    const s = f.s, w = tailSway(f.ph * 2, 16, -54, 6), skin = sh("#c8d8e0"), green = sh("#3a8a7a");
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100); ctx.rotate(Math.sin(f.ph) * 0.02);
    swayTail(P(NEED_TAIL), green, w); fillWith(swayP(NEED_FINS, w), green);
    fillWith(swayP(NEED_BODY, w), skin); fillWith(swayP(NEED_BACK, w), green);
    ctx.strokeStyle = "rgba(20,40,50,0.45)"; ctx.lineWidth = 0.6; ctx.beginPath(); ctx.moveTo(89, 0.1); ctx.lineTo(48, 0.8); ctx.stroke();
    rowFin(P("M 1 -1.2 C -3 -2.4 -8 -1.8 -11 0.4 C -8 2 -3 2 1 1 Z"), green, 33, 1.4, -0.15, f.ph * 3);
    eye(43.6, -0.8, 2, "#101010");
    ctx.restore();
  }

  // A yellow-bellied sea snake: black on top, yellow underneath, with a flat paddle tail.
  function drawSeaSnake(f) {
    const s = f.s, pts = snakePoints(s, f.ph);
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f), 1); ctx.rotate(f.tilt || 0);
    // one tapering body: yellow, with the black back laid over it inside the same outline
    const half = pts.map((_, i) => s * (i < 4 ? 0.032 + i * 0.0035 : 0.046 - (i - 4) * 0.0016));
    ctx.fillStyle = sh("#f2c830"); taperPath(pts, half); ctx.fill();
    ctx.save(); ctx.clip(); ctx.fillStyle = sh("#1a1a1a"); taperPath(pts.map(([x, y]) => [x, y - s * 0.034]), pts.map(() => s * 0.036)); ctx.fill(); ctx.restore();
    // the paddle turns with the end of the tail
    const [tx, ty] = pts[16], [bx, by] = pts[15];
    ctx.save(); ctx.translate(tx, ty); ctx.rotate(Math.atan2(by - ty, bx - tx));
    ctx.fillStyle = sh("#f2c830"); ctx.beginPath(); ctx.ellipse(-s * 0.03, 0, s * 0.07, s * 0.045, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = "#1a1a1a"; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(-s * 0.03 + (i - 1.5) * s * 0.02, (i % 2 ? 1 : -1) * s * 0.018, s * 0.008, 0, TAU); ctx.fill(); }
    ctx.restore();
    ctx.fillStyle = sh("#1a1a1a"); ctx.beginPath(); ctx.ellipse(s * 0.52, pts[0][1], s * 0.05, s * 0.035, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = "#f2e8a0"; ctx.beginPath(); ctx.arc(s * 0.54, pts[0][1] - s * 0.01, s * 0.01, 0, TAU); ctx.fill();
    ctx.restore();
  }

  // A sea krait: blue with black rings and a yellow snout.
  function drawKrait(f) {
    const s = f.s, coil = f.coil || 0;
    // by day it lies rolled up in a low heap, its head on top
    const pts = snakePoints(s, f.ph + 1, 64).map(([x, y], i) => {
      const fr = i / 64, a = 0.5 + fr * TAU * 1.9, r = s * (0.05 + 0.24 * fr);
      return [x + (Math.cos(a) * r - x) * coil, y + (Math.sin(a) * r * 0.36 - s * 0.15 * (1 - fr) - y) * coil];
    }), [hx, hy] = pts[0];
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f), 1); ctx.rotate((f.tilt || 0) * (1 - coil));
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    // from the tail to the head, one ring at a time, all equally wide: where the coils lie on each other the upper one covers the lower
    const blue = sh("#6a9ad8"), ring = sh("#141820"); ctx.lineWidth = s * 0.075;
    for (let i = 64; i > 0;) { const dark = i % 8 === 6, to = Math.max(0, i - (dark ? 2 : i % 8 === 0 ? 2 : 6)); ctx.strokeStyle = dark ? ring : blue; ctx.beginPath(); ctx.moveTo(...pts[i]); while (i > to) ctx.lineTo(...pts[--i]); ctx.stroke(); }
    ctx.fillStyle = blue; ctx.beginPath(); ctx.ellipse(hx + s * 0.02, hy, s * 0.055, s * 0.038, 0, 0, TAU); ctx.fill();
    ctx.save(); ctx.clip(); ctx.fillStyle = sh("#f2c830"); ctx.beginPath(); ctx.ellipse(hx + s * 0.08, hy + s * 0.005, s * 0.036, s * 0.045, 0, 0, TAU); ctx.fill(); ctx.restore();
    eye(hx + s * 0.03, hy - s * 0.012, s * 0.009, "#101010");
    ctx.restore();
  }

  // ---- rays and gliders ----------------------------------------------------------
  // A marbled electric ray, seen from above at a slant: a round disc and a short, thick tail.
  const TORP_DISC = "M 40 0 C 40 -26 24 -38 2 -38 C -22 -38 -34 -22 -34 0 C -34 22 -22 38 2 38 C 24 38 40 26 40 0 Z";
  const TORP_TAIL = "M -28 -8 L -58 -6 L -58 6 L -28 8 Z";
  const TORP_PELVIC = "M -26 -16 C -38 -30 -48 -20 -42 -6 L -30 -4 Z";
  const TORP_CAUDAL = "M -50 -6 L -58 -6 C -67 -14 -76 -10 -74 0 C -76 10 -67 14 -58 6 L -50 6 Z";
  function drawElectricRay(f) {
    const s = f.s;
    sandShadow(f, s * 0.4);
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100 * 0.55);
    const body = sh("#8a5a3a"), dark = sh("#5e3a24");
    ctx.save(); ctx.rotate(Math.sin(f.ph * 2) * 0.04);
    fillWith(P(TORP_TAIL), body); fillWith(P(TORP_CAUDAL), body); fillWith(P(TORP_PELVIC), body);
    ctx.save(); ctx.scale(1, -1); fillWith(P(TORP_PELVIC), body); ctx.restore();
    ctx.fillStyle = dark; for (const x of [-38, -50]) { ctx.beginPath(); ctx.ellipse(x, 0, 5, 3, 0, 0, TAU); ctx.fill(); }
    ctx.restore();
    // the disc ripples gently at its edge
    ctx.save(); ctx.scale(1, 1 + Math.sin(f.ph * 1.5) * 0.04);
    fillWith(P(TORP_DISC), body);
    ctx.save(); ctx.clip(P(TORP_DISC));
    // the two kidney-shaped electric organs show faintly, under the blotches of its skin
    ctx.fillStyle = "rgba(240,200,160,0.18)";
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(10, sd * 18, 12, 8, sd * 0.3, 0, TAU); ctx.fill(); }
    ctx.fillStyle = dark;
    const blots = [[18, -18, 7], [-4, -24, 6], [-20, -8, 8], [4, 2, 5], [-14, 18, 7], [12, 20, 6], [26, 4, 4], [-26, 26, 5], [-2, -6, 3]];
    for (const [x, y, r] of blots) { ctx.beginPath(); ctx.ellipse(x, y, r * 1.2, r, x * 0.1, 0, TAU); ctx.fill(); }
    ctx.restore();
    ctx.restore();
    ctx.fillStyle = "#101010"; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(20, sd * 7, 2.4, 3.4, 0, 0, TAU); ctx.fill(); }
    ctx.restore();
    // a faint crackle now and then
    if (Math.sin(f.ph * 0.7) > 0.97 || (near(f.x, f.cy, 100 * u) > 0 && Math.random() < 0.25)) { ctx.save(); ctx.translate(f.x, f.cy); ctx.strokeStyle = "rgba(200,230,255,0.8)"; ctx.lineWidth = 1 * u; ctx.beginPath(); ctx.moveTo(-s * 0.2, -s * 0.14); ctx.lineTo(-s * 0.1, -s * 0.24); ctx.lineTo(0, -s * 0.16); ctx.lineTo(s * 0.1, -s * 0.26); ctx.stroke(); ctx.restore(); }
  }
  // A guitarfish, seen from above at a slant: a shovel-shaped front like a ray, and the back half of a shark.
  const GUIT_BODY = "M 50 0 C 48 -5 40 -12 26 -18 C 14 -22 4 -21 -2 -15 C -6 -10 -10 -7 -16 -6 L -19 0 L -16 6 C -10 7 -6 10 -2 15 C 4 21 14 22 26 18 C 40 12 48 5 50 0 Z";
  const GUIT_STEM = "M -6 -6 L -16 -6 C -30 -5 -46 -3 -61 -2 L -61 2 C -46 3 -30 5 -16 6 L -6 6 Z", GUIT_RIDGE = "M 6 -1.4 C -10 -1.8 -34 -1.6 -60 -0.8 L -60 0.8 C -34 1.6 -10 1.8 6 1.4 C 7 0.6 7 -0.6 6 -1.4 Z";
  const GUIT_PELVIC = "M -8 -6 C -14 -17 -25 -16 -26 -5 L -25 0 L -8 0 Z M -8 6 C -14 17 -25 16 -26 5 L -25 0 L -8 0 Z";
  const GUIT_TAIL = "M 6 -2 C -2 -4 -10 -12 -19 -17 C -15 -8 -13 -2 -14 3 C -14 6 -15 8 -16 10 C -9 8 0 3 6 2 Z";
  // two shark-like dorsal fins; they stand up from the tail, so from this slant they point up
  const GUIT_FINS = "M -25 0 C -28 -9 -33 -16 -40 -19 C -38.6 -12 -38.6 -6 -40 0 Z M -44 0 C -46.6 -8 -51 -14 -57 -17 C -56 -10 -56 -5 -57 0 Z";
  function drawGuitar(f) {
    const s = f.s;
    sandShadow(f, s * 0.5);
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 110, s / 110 * 0.55);
    const sand = sh("#c8a878"), dark = sh("#8a6a48");
    // the tail waves like that of a shark; seen from above, so the wave itself is to be seen
    const w = tailSway(f.ph * 2.4, 2, -60, 9), pale = sh("#e8d4a8");
    swayTail(P(GUIT_TAIL), sand, w);
    fillWith(swayP(GUIT_PELVIC, w), sand); fillWith(swayP(GUIT_STEM, w), sand);
    ctx.fillStyle = pale; ctx.beginPath(); for (const [x, y] of [[-21, 3.7], [-32, -3.1], [-41, 2.4]]) { ctx.moveTo(w.to(x) + 1.1, y + w.at(x)); ctx.arc(w.to(x), y + w.at(x), 1.1, 0, TAU); } ctx.fill();
    fillWith(P(GUIT_BODY), sand);
    ctx.fillStyle = pale;
    for (let i = 0; i < 8; i++) { const x = 38 - i * 6.6, y = i === 2 ? 12 : ((i * 7) % 5 - 2) * 4; ctx.beginPath(); ctx.arc(x, y, 1.6, 0, TAU); ctx.fill(); }
    fillWith(swayP(GUIT_RIDGE, w), dark);
    const fins = swayP(GUIT_FINS, w); fillWith(fins, sand); fillWith(fins, "rgba(0,0,0,0.16)");
    ctx.fillStyle = "#101010"; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(24, sd * 5, 2, 0, TAU); ctx.fill(); }
    ctx.restore();
  }
  // A marine iguana: a dark, blunt-headed lizard with a spiky crest, bent legs with claws,
  // and a long flat tail that it swims with.
  const IGU_BODY = "M 20 -4 C 18 -9 8 -10.5 -4 -9.5 C -14 -8.5 -20 -6.5 -24 -3.5 L -24 3 C -18 6 -8 7 4 6.5 C 12 6 18 3 20 -1 Z";
  const IGU_HEAD = "M 14 -6 C 19 -11 26 -13.4 32 -12.4 C 37 -11.6 40.6 -8 40.8 -4 C 41 0.6 37.6 3 32 3.2 C 26 3.8 20 4.4 14 3.6 Z";
  // a bent leg with long toes; the claws point ahead when it stands and trail behind when it swims
  const IGU_LEG = "M -5 -4 C 0 -7 6 -4 5.4 1 C 4.8 4.6 1.6 6 0 8 C 0.6 9.6 2 10.6 4 10.8 L 9.6 9.6 L 10.2 10.6 L 5.6 12.2 L 11 13 L 10.8 14.2 L 5 14.2 L 8.4 16.6 L 7.4 17.4 L 2 15.2 C -2 14.2 -5.6 12 -6.8 8.8 C -7.6 6 -6.4 2 -5 -4 Z";
  const IGU_CREST = [[16.6, -6.3], [11.8, -8.2], [7.2, -8.9], [2.6, -9.2], [-2, -9], [-6.6, -8.6], [-11.2, -7.8], [-15.8, -6.6], [-20.2, -5]]; // the feet of the spikes, along the line of the back
  function drawIguana(f) {
    const s = f.s;
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100); ctx.rotate(f.tilt || 0);
    const grazing = f.feed || 0, bob = grazing * (0.16 + 0.12 * Math.sin(f.ph * 9));
    const skin = sh("#3a4040"), dark = sh("#262c2c"), crest = sh("#6a7068");
    const swim = f.ph * 3 * (1 - grazing * 0.8);
    ctx.fillStyle = dark;
    // the limbs: on the stone it stands on them and shuffles, swimming it folds them back
    const limb = (x, y, back, beat) => { ctx.save(); ctx.translate(x, y); ctx.rotate(back * (1 - grazing) + Math.sin(beat) * (0.22 - grazing * 0.12) - grazing * 0.1); ctx.scale(0.8, 0.8); ctx.fill(P(IGU_LEG)); ctx.restore(); };
    limb(7, 1, 0.9, swim); limb(-16, 0.4, 1.1, swim + 1.4);
    // the flat tail waves like an eel
    const tail = [];
    for (let i = 0; i <= 14; i++) { const fr = i / 14; tail.push([-22 - fr * 50, Math.sin(swim - fr * 4) * 6 * fr * (1 - grazing * 0.6) + grazing * 5 * fr, 4 * (1 - fr * 0.6 - fr * fr * 0.32)]); }
    ctx.fillStyle = skin; ctx.beginPath();
    tail.forEach(([x, y, w], i) => i ? ctx.lineTo(x, y - w) : ctx.moveTo(x, y - w));
    for (let i = tail.length - 1; i >= 0; i--) ctx.lineTo(tail[i][0], tail[i][1] + tail[i][2]);
    ctx.closePath(); ctx.fill();
    ctx.fill(P(IGU_BODY));
    // the head nods down to scrape at the algae
    ctx.save(); ctx.translate(18, -3); ctx.rotate(bob); ctx.translate(-18, 3); ctx.fill(P(IGU_HEAD)); ctx.restore();
    // crest spikes from the head down the back and onto the tail
    ctx.fillStyle = crest;
    IGU_CREST.forEach(([x, y], i) => { ctx.beginPath(); ctx.moveTo(x - 1.6, y); ctx.lineTo(x, y - (i ? 7 - i * 0.4 : 5)); ctx.lineTo(x + 1.6, y); ctx.fill(); });
    for (let i = 1; i < 9; i++) { const [x, y, w] = tail[i]; ctx.beginPath(); ctx.moveTo(x - 1.2, y - w); ctx.lineTo(x, y - w - 3.2 * (1 - i / 10)); ctx.lineTo(x + 1.2, y - w); ctx.fill(); }
    // pale salt crust on the head, and a red eye
    ctx.fillStyle = "rgba(220,220,210,0.35)"; 
    ctx.save(); ctx.translate(18, -3); ctx.rotate(bob); ctx.translate(-18, 3);
    ctx.beginPath(); ctx.ellipse(33, -9.4, 5, 2, 0.3, 0, TAU); ctx.fill();
    // the wide mouth in its blunt snout, and a nostril
    ctx.strokeStyle = crest; ctx.lineWidth = 0.9; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(40.4, -1.6); ctx.quadraticCurveTo(33, 0.4, 25.6, -1); ctx.stroke();
    ctx.fillStyle = dark; ctx.beginPath(); ctx.arc(38.4, -6, 0.8, 0, TAU); ctx.fill();
    if (asleep) { ctx.strokeStyle = "#8a9088"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(27.4, -5.2); ctx.lineTo(30.6, -5.2); ctx.stroke(); }
    else { ctx.fillStyle = sc("#c84a3a"); ctx.beginPath(); ctx.arc(29, -5.5, 1.4, 0, TAU); ctx.fill(); }
    ctx.restore();
    ctx.fillStyle = skin;
    limb(10, 0.6, 0.8, swim + Math.PI); limb(-13, 0.8, 1, swim + 1.4 + Math.PI);
    ctx.restore();
  }

  // ---- animals on the floor ------------------------------------------------------
  // A scorpionfish: a big spiny head with a wide mouth and fringes of skin, a mottled body that tapers, and a fan of a
  // pectoral fin. It sits still; when the diver comes close it spreads that fan and puts up its poisonous spines.
  const SCO_BODY = "M 48 -11 C 47 -17 42 -23 35 -26 C 31 -31 23 -32 17 -31 C 2 -32 -18 -26 -36 -18 C -40 -17.4 -44 -17 -47 -16 C -51 -14 -51 -10 -47 -8 C -44 -7 -40 -6.6 -36 -7 C -22 -2 -4 0 16 0 C 32 0 44 -4 48 -11 Z";
  const SCO_TAIL = "M 6 -5 C -4 -8 -10 -11 -15 -10 C -20 -5 -20 5 -15 10 C -10 11 -4 8 6 5 Z";
  const SCO_SOFT = "M -14 -24 C -17 -36 -30 -36 -38 -24 C -40 -20 -40 -16 -37 -15 L -14 -20 Z";
  const SCO_ANAL = "M -8 -3 C -12 6 -24 5 -31 -4 L -30 -9 L -8 -7 Z";
  const SCO_SPOTS = "M 14 -34 L 22 -34 C 24 -24 18 -16 12 -14 C 8 -20 10 -28 14 -34 Z M -8 -34 L 0 -34 C 2 -22 -2 -12 -10 -8 C -14 -16 -12 -26 -8 -34 Z M -28 -30 L -21 -30 C -20 -20 -22 -10 -28 -4 C -33 -12 -32 -22 -28 -30 Z";
  const SCO_SPINES = Array.from({ length: 9 }, (_, i) => [17 - i * 4.4, -30.5 + i * 0.75, 13 + Math.sin((i + 1) / 10 * Math.PI) * 7]);
  function drawScorpion(f) {
    const s = f.s;
    f.flare = (f.flare || 0) + ((near(f.x, f.cy, 110 * u) > 0 ? 1 : 0) - (f.flare || 0)) * Math.min(1, 0.06 * frameK);
    const up = f.flare, breath = Math.sin(f.ph * 1.6);
    floorShade(f, f.x, f.cy, s * 0.48);
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100);
    const body = sh("#b84a3a"), mottle = sh("#7a2a20"), pale = sh("#e8b8a0"), fin = sh("#c86e5a");
    // the spines lean back at rest and stand up as a warning, with skin between them
    const lean = 7 - up * 6, tall = 0.72 + up * 0.38;
    ctx.fillStyle = fin; ctx.beginPath(); ctx.moveTo(20, -26);
    SCO_SPINES.forEach(([x, y, h], i) => { ctx.lineTo(x - lean, y - h * tall); ctx.lineTo(x - 2.6 - lean * 0.45, y - h * tall * 0.5); });
    ctx.lineTo(-22, -20); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = mottle; ctx.lineWidth = 1.3; ctx.lineCap = "round"; ctx.beginPath();
    for (const [x, y, h] of SCO_SPINES) { ctx.moveTo(x, y + 3); ctx.lineTo(x - lean, y - h * tall); }
    ctx.stroke();
    fillWith(P(SCO_SOFT), fin); fillWith(P(SCO_ANAL), fin);
    ctx.save(); ctx.translate(-46, -12); ctx.rotate(Math.sin(f.ph * 0.8) * 0.08);
    fillWith(P(SCO_TAIL), fin); paintInside(P(SCO_TAIL), mottle, P("M -8 -20 L -11.5 -20 L -11.5 20 L -8 20 Z M -2 -20 L -5 -20 L -5 20 L -2 20 Z")); ctx.restore();
    fillWith(P(SCO_BODY), body);
    ctx.save(); ctx.clip(P(SCO_BODY));
    ctx.fillStyle = pale; ctx.globalAlpha *= 0.55; ctx.beginPath(); ctx.ellipse(16, 2, 40, 6, -0.06, 0, TAU); ctx.fill(); ctx.globalAlpha /= 0.55;
    fillWith(P(SCO_SPOTS), mottle);
    ctx.fillStyle = pale; ctx.beginPath(); for (const [x, y, r] of [[4, -20, 1.5], [6, -11, 1.2], [-16, -17, 1.4], [-19, -10, 1.1], [-34, -13, 1.2], [26, -13, 1.2]]) { ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, TAU); } ctx.fill();
    ctx.restore();
    // the wide mouth, its corners down, and fringes of skin on the chin and over the eye
    ctx.strokeStyle = mottle; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(47.5, -12); ctx.quadraticCurveTo(40, -11.5 - breath * 0.4, 33, -5.5); ctx.stroke();
    ctx.strokeStyle = fin; ctx.lineWidth = 2; ctx.beginPath();
    for (const [x, y, l] of [[43, -5, 4], [37, -2.5, 4.5], [29, -1, 4]]) { ctx.moveTo(x, y); ctx.lineTo(x + 1 + breath * 0.5, y + l - 1.5); }
    ctx.moveTo(29, -30); ctx.quadraticCurveTo(27, -35, 30 + breath * 0.6, -38); ctx.stroke();
    // the eye, high on the head
    ctx.fillStyle = body; ctx.beginPath(); ctx.arc(31, -26.5, 5.6, 0, TAU); ctx.fill();
    ctx.fillStyle = "#f2d070"; ctx.beginPath(); ctx.arc(31.5, -26.5, 4, 0, TAU); ctx.fill();
    eye(32, -26.5, 2.4, "#101010");
    // the pectoral fin: a fan with a scalloped edge and dark bands
    const span = 0.62 + up * 0.5, R = 19 + up * 6, mid = 2.5 - up * 0.15, n = 7;
    const ray = (i, q) => { const a = mid + (i / n - 0.5) * 2 * span; return [Math.cos(a) * R * q, Math.sin(a) * R * q * 0.8]; };
    ctx.save(); ctx.translate(16, -12); ctx.fillStyle = fin; ctx.beginPath(); ctx.moveTo(3, 0);
    for (let i = 0; i <= n; i++) { const p = ray(i, 1); if (i) { const m = ray(i - 0.5, 1.13); ctx.quadraticCurveTo(m[0], m[1], p[0], p[1]); } else ctx.lineTo(p[0], p[1]); }
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = mottle; ctx.lineWidth = 1.7;
    for (const q of [0.5, 0.8]) { ctx.beginPath(); for (let i = 0; i <= n; i++) { const p = ray(i, q); if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); } ctx.stroke(); }
    ctx.restore();
    ctx.restore();
  }

  // A stonefish looks exactly like an overgrown rock, until it opens its eyes.
  function drawStonefish(f) {
    const s = f.s;
    floorShade(f, f.x, f.cy, s * 0.56);
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f), 1);
    ctx.fillStyle = sh("#7a7060");
    ctx.beginPath(); ctx.moveTo(-s * 0.5, 0);
    for (let i = 0; i <= 10; i++) { const a = Math.PI + i * Math.PI / 10; ctx.lineTo(Math.cos(a) * s * 0.5, Math.sin(a) * s * (0.36 + ((i * 7) % 3) * 0.04)); }
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = sh("#5a5246"); for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.arc(s * (-0.35 + i * 0.12), -s * (0.1 + (i % 3) * 0.08), s * 0.05, 0, TAU); ctx.fill(); }
    ctx.fillStyle = sh("#6a8a5a"); for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(s * (-0.3 + i * 0.15), -s * (0.3 + (i % 2) * 0.04), s * 0.03, 0, TAU); ctx.fill(); }
    // a grumpy, downturned mouth and eyes on top
    ctx.strokeStyle = sh("#3a3228"); ctx.lineWidth = Math.max(0.8, s * 0.03);
    ctx.beginPath(); ctx.moveTo(s * 0.2, -s * 0.08); ctx.quadraticCurveTo(s * 0.33, -s * 0.15, s * 0.43, -s * 0.07); ctx.stroke();
    // its eyes stay half shut, but open wide when the diver comes close
    const open = near(f.x, f.cy, 120 * u) > 0 || Math.sin(f.ph * 0.3) > 0.85 ? 1 : 0.25;
    for (const [ex, ey] of [[0.1, 0.32], [0.24, 0.27]]) {
      ctx.fillStyle = "#e8d8a0"; ctx.beginPath(); ctx.ellipse(s * ex, -s * ey, s * 0.045, s * 0.045 * open, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = "#101010"; ctx.beginPath(); ctx.ellipse(s * ex, -s * ey, s * 0.02, s * 0.02 * open, 0, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }

  // A goby: a long round body with a blunt head, big eyes high on top, two separate dorsal fins,
  // a rounded tail, and fan-shaped flippers it props itself up on. Drawn where 100 units is its length.
  const GOBY_BODY = "M 48 2 C 48 -8 40 -13 28 -13 C 12 -13 -14 -10 -36 -6 C -40 -5 -42 -3 -42 0 C -42 3 -40 5 -36 6 C -14 9 12 11 28 10 C 40 9 48 8 48 2 Z";
  const GOBY_FIRST = "M 18 -12.5 C 16 -27 3 -29 -1 -12 L 0 -8 L 17 -8 Z";
  const GOBY_SECOND = "M -4 -11.4 C -10 -20 -30 -16 -37 -6 L -34 0 L -4 -6 Z";
  const GOBY_ANAL = "M -6 9 C -12 15 -28 12 -36 6 L -34 0 L -6 4 Z";
  const GOBY_TAIL = "M 2 -5.5 C -10 -12 -19 -9.5 -19 0 C -19 9.5 -10 12 2 5.5 Z";
  const GOBY_PEC = "M 0 0 C 5 4 5 11 -2 13 C -7 11 -6 4 0 0 Z";
  const GOBY_GILL = "M 28 -6 C 21 -4 20 4 25 8 C 24.6 3 25.4 -2 28 -6 Z";
  function drawGobyShape(main, dark, spot, ph, sail) {
    // sitting still it keeps breathing: the gill covers open and close, its breast fin fans along and its eyes look around
    const breath = 0.5 + 0.5 * Math.sin(t * 3.2 + ph * 0.5), look = Math.max(-1, Math.min(1, Math.sin(t * 0.8 + ph * 0.3) * 3)) * 0.8;
    ctx.fillStyle = dark;
    ctx.save(); ctx.translate(-40, 0); ctx.rotate(Math.sin(ph * 2) * 0.2); ctx.fill(P(GOBY_TAIL)); ctx.restore();
    ctx.globalAlpha *= 0.85; ctx.save(); ctx.translate(8, -10); ctx.transform(1, 0, -0.12 * breath, 0.92 + 0.12 * breath, 0, 0); ctx.translate(-8, 10); ctx.fill(P(GOBY_FIRST)); ctx.restore(); ctx.fill(P(GOBY_SECOND)); ctx.fill(P(GOBY_ANAL)); ctx.globalAlpha /= 0.85;
    if (sail) sail(); // a fin that it raises stands in front of the small one
    ctx.fillStyle = main; ctx.fill(P(GOBY_BODY));
    ctx.save(); ctx.clip(P(GOBY_BODY));
    ctx.fillStyle = "rgba(255,255,255,0.22)"; ctx.beginPath(); ctx.ellipse(6, 9, 44, 5, 0.03, 0, TAU); ctx.fill();
    ctx.fillStyle = spot;
    ctx.beginPath(); for (const [x, y, r] of [[36, -4, 1.8], [30, 2, 1.5], [22, -6, 1.7], [14, 2, 1.6], [4, -5, 1.8], [-6, 2, 1.5], [-16, -4, 1.6], [-26, 1, 1.4], [42, 3, 1.3], [26, -9, 1.3]]) { ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, TAU); } ctx.fill();
    ctx.restore();
    ctx.save(); ctx.translate(28, 0); ctx.scale(0.35 + 0.65 * breath, 1); ctx.translate(-28, 0); ctx.globalAlpha *= 0.55; fillWith(P(GOBY_GILL), dark); ctx.restore();
    ctx.save(); ctx.translate(21, 4); ctx.rotate(-0.1 + Math.sin(ph * 3) * 0.25 + breath * 0.3); ctx.scale(1.1 + 0.25 * breath, 1); ctx.globalAlpha *= 0.8; fillWith(P(GOBY_PEC), dark); ctx.restore();
    ctx.strokeStyle = dark; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(48, 3.5); ctx.quadraticCurveTo(44, 5.5 + breath, 39, 4.5); ctx.stroke();
    // the eyes bulge up out of the top of the head
    ctx.fillStyle = main; ctx.beginPath(); ctx.arc(33, -12, 5, 0, TAU); ctx.fill();
    ctx.fillStyle = "#f6f0d8"; ctx.beginPath(); ctx.arc(33.5, -12.5, 3.8, 0, TAU); ctx.fill();
    eye(33.6 + look, -12.5, 2.3, "#101010");
  }
  function drawGoby(f) {
    const s = f.s;
    if (!(f.in > 0.02)) floorShade(f, f.x, f.cy, s * 0.42); // not in its hole: there it would tilt along
    ctx.save(); ctx.translate(f.x, f.cy - s * 0.12); ctx.scale(faceOf(f) * s / 100, s / 100);
    drawGobyShape(sh("#d8c8a0"), sh("#9a7a4a"), sh("#8a6a3a"), f.ph);
    ctx.restore();
  }

  function drawSandDollar(f) {
    const s = f.s;
    floorShade(f, f.x, f.cy + s * 0.12, s * 1.02);
    ctx.save(); ctx.translate(f.x, f.cy - s * 0.12);
    // a thin flat disc seen at a slant, with a five-petal flower of pores and two small slits
    ctx.fillStyle = sh("#a898a8"); ctx.beginPath(); ctx.ellipse(0, s * 0.04, s, s * 0.28, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = sh("#c8b8c8"); ctx.beginPath(); ctx.ellipse(0, 0, s * 0.97, s * 0.26, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.14)"; ctx.beginPath(); ctx.ellipse(-s * 0.15, -s * 0.06, s * 0.5, s * 0.09, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = sh("#f0e8f0");
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + i * TAU / 5, ex = Math.cos(a) * s * 0.52, ey = Math.sin(a) * s * 0.15;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(ex * 0.5 - ey * 1.3, ey * 0.5 + ex * 0.08, ex, ey); ctx.quadraticCurveTo(ex * 0.5 + ey * 1.3, ey * 0.5 - ex * 0.08, 0, 0); ctx.fill();
    }
    ctx.fillStyle = sh("#8a7a8a");
    ctx.beginPath(); ctx.arc(0, 0, s * 0.04, 0, TAU); ctx.fill();
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sd * s * 0.42, s * 0.12, s * 0.09, s * 0.02, 0, 0, TAU); ctx.fill(); }
    ctx.restore();
  }

  function drawBrittle(f) {
    const s = f.s;
    floorShade(f, f.x, f.cy + s * 0.06, s * 0.7);
    ctx.save(); ctx.translate(f.x, f.cy - s * 0.05);
    ctx.strokeStyle = sh("#b86a9a"); ctx.lineCap = ctx.lineJoin = "round"; ctx.lineWidth = Math.max(0.8, s * 0.07);
    for (let i = 0; i < 5; i++) {
      const a = i * TAU / 5 + 0.3;
      // a smooth curve through the joints: it bends at each of them, and passes halfway between two
      const joint = j => { const r = s * j * 0.22, w = Math.sin(f.ph * 1.5 + i + j * 0.8) * 0.35; return [Math.cos(a + w * j * 0.15) * r, Math.sin(a + w * j * 0.15) * r * 0.35]; };
      ctx.beginPath(); ctx.moveTo(0, 0);
      for (let j = 1, p = joint(1); j < 6; j++) { const q = joint(j + 1), end = j === 5; ctx.quadraticCurveTo(p[0], p[1], end ? q[0] : (p[0] + q[0]) / 2, end ? q[1] : (p[1] + q[1]) / 2); p = q; }
      ctx.stroke();
    }
    ctx.fillStyle = sh("#d88ab8"); ctx.beginPath(); ctx.ellipse(0, 0, s * 0.22, s * 0.1, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }

  function drawCucumber(f) {
    const s = f.s;
    // touched by the diver's light it pulls itself together into a short, fat lump
    f.shrink = (f.shrink || 0) + ((near(f.x, f.cy, 100 * u) > 0 ? 1 : 0) - (f.shrink || 0)) * Math.min(1, 0.04 * frameK);
    const sx = 1 - f.shrink * 0.3, sy = 1 + f.shrink * 0.25;
    floorShade(f, f.x, f.cy, s * 0.52 * sx);
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100);
    // it creeps like a caterpillar: a slow swelling runs through the body from tail to head, over a flat belly
    const N = 9, thick = i => (6 + 26 * Math.pow(Math.sin((i + 0.55) / (N + 0.1) * Math.PI), 0.6)) * sy * (1 + 0.1 * Math.sin(f.ph * 1.6 - i * 1.1) * (1 - f.shrink));
    const X = i => (-49 + i * 98 / (N - 1)) * sx, top = Array.from({ length: N }, (_, i) => [X(i), -thick(i)]);
    // the crown of feeding tentacles, each with a tuft at the end, sweeps the sand
    const tip = [];
    ctx.strokeStyle = sh("#e8c8a0"); ctx.lineWidth = 2.6; ctx.lineCap = "round"; ctx.beginPath();
    for (let i = 0; i < 6; i++) { const a = -0.95 + i * 0.36 + Math.sin(f.ph * 2 + i) * 0.15, l = 1 - f.shrink * 0.5, q = [X(N - 1) + Math.cos(a) * 15 * l, -8 * sy + Math.sin(a) * 11 * l]; tip.push(q); ctx.moveTo(X(N - 1) - 4, -8 * sy); ctx.lineTo(q[0], q[1]); }
    ctx.stroke(); ctx.fillStyle = sh("#e8c8a0"); ctx.beginPath(); for (const [x, y] of tip) { ctx.moveTo(x + 2.3, y); ctx.arc(x, y, 2.3, 0, TAU); } ctx.fill();
    ctx.beginPath(); ctx.moveTo(top[0][0] + 2, -1);
    ctx.quadraticCurveTo(top[0][0] - 3, top[0][1] * 0.6, (top[0][0] + top[1][0]) / 2, (top[0][1] + top[1][1]) / 2);
    for (let i = 1; i < N - 1; i++) ctx.quadraticCurveTo(top[i][0], top[i][1], (top[i][0] + top[i + 1][0]) / 2, (top[i][1] + top[i + 1][1]) / 2);
    ctx.quadraticCurveTo(top[N - 1][0] + 4, top[N - 1][1] * 0.8, top[N - 1][0] - 2, -1); ctx.quadraticCurveTo(0, 2, top[0][0] + 2, -1); ctx.closePath();
    ctx.fillStyle = sh("#6a4030"); ctx.fill();
    ctx.save(); ctx.clip();
    ctx.fillStyle = sh("#8a5a40"); ctx.globalAlpha *= 0.7; ctx.beginPath(); ctx.ellipse(0, 1, 52 * sx, 9 * sy, 0, 0, TAU); ctx.fill(); ctx.globalAlpha /= 0.7;
    ctx.restore();
    // its warts rise and fall with the wave
    ctx.fillStyle = sh("#8a5a40"); ctx.beginPath();
    for (let i = 1; i < N - 1; i++) for (const [dx, q, r] of [[0, 0.9, 2.3], [5.5, 0.62, 2.3]]) { const x = X(i) + dx * sx, y = -thick(i + (dx ? 0.45 : 0)) * q; ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, TAU); }
    ctx.fill();
    ctx.restore();
  }

  // A feather star: ten feathery arms that wave in the current.
  function drawFeather(f) {
    const s = f.s, curl = f.curl || 0, fly = f.fly || 0;
    ctx.save(); ctx.translate(f.x, f.cy);
    // its stone stays behind when it swims off; then the small cup of its body carries it
    ctx.fillStyle = sh("#6a6458"); ctx.beginPath();
    if (fly) ctx.ellipse(f.home - f.x, sandY(f.home) + 4 * u - f.cy, s * 0.45, s * 0.25, 0, Math.PI, TAU); else ctx.ellipse(0, 0, s * 0.45, s * 0.25, 0, Math.PI, TAU);
    ctx.fill();
    ctx.fillStyle = sh("#e8603a"); ctx.beginPath(); ctx.ellipse(0, -s * 0.18, s * 0.13, s * 0.1, 0, 0, TAU); ctx.fill();
    ctx.lineCap = "round";
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i - 4.5) * 0.28 + Math.sin(f.ph * 0.8 + i) * 0.12, len = s * (1.0 + (i % 3) * 0.15);
      const col = sh(i % 2 ? "#f2c030" : "#e8603a");
      // the feathery arms rise from the small body and curl outwards and down at the tips, like a fountain
      let cx = Math.cos(a) * len * 0.45 + Math.sin(f.ph + i) * s * 0.08, cy = -s * 0.2 + Math.sin(a) * len * 1.0, ex = Math.cos(a) * len * 1.15, ey = -s * 0.2 + Math.sin(a) * len * 0.5 + s * 0.05;
      // rolled up the tips come back in; swimming, the odd arms stroke down while the even ones go up
      if (curl) { cx += (Math.cos(a) * len * 0.95 - cx) * curl; cy += (-s * 0.55 - cy) * curl; ex += (Math.cos(a) * len * 0.12 - ex) * curl; ey += (-s * (0.62 + 0.03 * (i % 3)) - ey) * curl; }
      if (fly) { const beat = Math.sin(f.ph * 2 + (i % 2) * Math.PI) * s * fly; ey += beat * 0.75; cy += beat * 0.3; }
      ctx.strokeStyle = col; ctx.lineWidth = Math.max(0.8, s * 0.05);
      ctx.beginPath(); ctx.moveTo(0, -s * 0.2); ctx.quadraticCurveTo(cx, cy, ex, ey); ctx.stroke();
      ctx.lineWidth = Math.max(0.5, s * 0.02);
      for (let j = 1; j < 6; j++) { const fr = j / 6, px = (1 - fr) * (1 - fr) * 0 + 2 * (1 - fr) * fr * cx + fr * fr * ex, py = (1 - fr) * (1 - fr) * (-s * 0.2) + 2 * (1 - fr) * fr * cy + fr * fr * ey; ctx.beginPath(); ctx.moveTo(px - s * 0.06, py - s * 0.03); ctx.lineTo(px + s * 0.06, py + s * 0.03); ctx.stroke(); }
    }
    ctx.restore();
  }

  // ---- at the surface ------------------------------------------------------------
  // An albatross resting on the water: white with dark folded wings, a big pink hooked bill.
  const ALB_BODY = "M -46 -10 C -40 -20 -10 -24 14 -22 C 26 -22 30 -28 32 -36 C 34 -44 42 -48 50 -46 C 56 -44 58 -38 56 -34 C 52 -30 44 -28 40 -22 C 38 -16 38 -8 30 2 C 10 7 -24 7 -40 3 C -46 1 -50 -4 -46 -10 Z";
  const ALB_WING = "M 28 -20 C 10 -27 -20 -23 -42 -13 C -52 -9 -60 -9 -68 -11 C -56 -4 -40 -2 -20 -7 C 0 -11 18 -13 28 -20 Z";
  const ALB_BILL = "M 55 -41 C 64 -41 73 -39 77 -37 C 80 -36 80 -32 77 -33 C 70 -34 62 -35 55 -35 Z";
  const ALB_LONGWING = "M 0 0 C 20 -7 50 -11 86 -7 C 50 -2 20 2 0 5 C -6 5 -6 0 0 0 Z";
  function drawAlbatross(f) {
    if (f.hab === "away") return; // out of sight, high in the air
    const s = f.s, wing1 = f.wing || 0, flap = Math.sin(f.ph * 5) * 0.35 * wing1, spread = f.wing === undefined ? Math.max(0, Math.sin(f.ph * 0.12) - 0.85) / 0.15 : wing1;
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100);
    const white = sh("#f6f6f2"), wing = sh("#3a3a42");
    if (spread > 0) { ctx.save(); ctx.translate(10, -18); ctx.rotate(Math.PI + 0.2 + spread * 0.25 + flap); ctx.scale(1, -1); fillWith(P(ALB_LONGWING), sh("#2a2a30")); ctx.restore(); }
    fillWith(P(ALB_BODY), white);
    // a pale grey back, then the folded wing or a raised one
    paintInside(P(ALB_BODY), sh("#d8dadc"), P("M -60 -40 L 24 -40 C 22 -20 0 -15 -60 -6 Z"));
    if (spread > 0) { ctx.save(); ctx.translate(10, -18); ctx.rotate(Math.PI + 0.02 + spread * 0.08 + flap * 0.8); ctx.scale(1, -1); fillWith(P(ALB_LONGWING), wing); ctx.restore(); }
    else fillWith(P(ALB_WING), wing);
    fillWith(P(ALB_BILL), sh("#f0b0a0"));
    ctx.fillStyle = sh("#d88a78"); ctx.beginPath(); ctx.arc(77, -34.5, 2.2, 0, TAU); ctx.fill();
    ctx.fillStyle = "rgba(90,90,100,0.45)"; ctx.beginPath(); ctx.ellipse(48, -41, 5, 2.4, -0.2, 0, TAU); ctx.fill();
    eye(49, -40.5, 1.8, "#101010");
    // a pink foot paddles under the water
    ctx.save(); ctx.translate(-6, 4); ctx.rotate(Math.sin(f.ph * (wing1 > 0.3 ? 7 : 2)) * (0.5 + 0.5 * wing1)); fillUnder(P("M -3 0 L 3 0 L 6 12 L -6 12 Z"), sh("#f0b8a0")); ctx.restore();
    if (!(f.high > 0)) { underVeil(P(ALB_BODY)); ripple(-44, 34, f.ph); }
    ctx.restore();
  }
  // A white pelican on the water: S-shaped neck, a long orange bill with a pouch. Now and then it scoops.
  const PEL_BODY = "M -46 -6 C -42 -22 -10 -28 12 -26 C 24 -25 31 -20 33 -12 C 35 -4 29 2 19 4 C -6 7 -30 7 -43 3 C -48 1 -48 -2 -46 -6 Z";
  const PEL_NECK = "M 18 -22 C 12 -34 14 -46 24 -54 C 32 -60 42 -58 44 -52 C 46 -46 40 -44 36 -46 C 30 -48 26 -42 28 -34 C 30 -28 32 -24 30 -18 Z";
  const PEL_BILL = "M 0 -3 C 18 0 36 8 46 14 C 44 16 40 16 38 15 C 24 10 12 6 0 4 Z";
  const PEL_POUCH = "M 2 4 C 16 10 30 14 38 15 C 28 22 10 18 0 3 Z";
  const PEL_WING = "M 22 -20 C 0 -27 -30 -21 -52 -10 C -38 -7 -10 -9 22 -14 Z";
  function drawPelican(f) {
    const s = f.s, dip = f.dip === undefined ? Math.max(0, Math.sin(f.ph * 0.2) - 0.9) / 0.1 : f.dip, full = f.full || 0, gulp = f.lift1 || 0;
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100);
    const white = sh("#f4f0e4");
    fillWith(P(PEL_BODY), white);
    fillWith(P(PEL_WING), sh("#c8c4b8"));
    paintInside(P(PEL_WING), sh("#2a2a2a"), P("M -60 -30 L -30 -30 L -30 0 L -60 0 Z"));
    // the shoulder the neck turns on
    ctx.fillStyle = white; ctx.beginPath(); ctx.arc(23.5, -22.5, 7, 0, TAU); ctx.fill();
    // the head and bill swing down into the water when it scoops
    ctx.save(); ctx.translate(26, -24); ctx.rotate(dip * 1.1 - gulp * 0.3); ctx.translate(-26, 24);
    fillWith(P(PEL_NECK), white);
    ctx.save(); ctx.translate(42, -52); ctx.rotate(0.1 + dip * 0.5 - gulp * 0.6);
    // a full pouch hangs down, and the water runs out along the edge of the bill
    ctx.save(); ctx.translate(0, 8); ctx.scale(1, 1 + full * 1.5); ctx.translate(0, -8); fillWith(P(PEL_POUCH), sh("#f2c878")); ctx.restore();
    if (full > 0.08 && f.hab === "drain") {
      ctx.fillStyle = "rgba(205,235,250,0.85)"; ctx.beginPath();
      for (let i = 0; i < 7; i++) { const p = ((f.drip || 0) * 1.3 + i * 0.37) % 1, x = 20 + (i * 11) % 24; ctx.moveTo(x + 1.6, 16 + p * 32); ctx.ellipse(x, 16 + p * 32, 1.5, 2.6, 0, 0, TAU); } ctx.fill();
    }
    fillWith(P(PEL_BILL), sh("#e89838"));
    ctx.restore();
    ctx.fillStyle = sh("#f2d8a8"); ctx.beginPath(); ctx.arc(37, -53, 3, 0, TAU); ctx.fill();
    eye(37.5, -53, 1.5, "#101010");
    ctx.restore();
    underVeil(P(PEL_BODY));
    ripple(-44, 34, f.ph);
    ctx.restore();
  }
  const WALRUS_BODY = "M -70 15 C -70 5 -56 0.6 -40 -2 C -20 -5.4 -2 -6.8 14 -8 C 26 -10 32 -20 42 -23 C 52 -26 61 -20 63 -11 C 69 -9 72 0 67 5 C 61 9 52 8 46 8 C 42 18 32 28 16 32 C -10 38 -40 37 -58 29 C -66 25 -70 21 -70 15 Z";
  const WALRUS_FOLDS = "M 30 -12 C 34 -4 34 6 30 14 M 22 -8 C 26 0 26 10 22 20 M 14 -6 C 17 2 17 12 13 24";
  const WALRUS_FLIP = "M 0 0 C 4 8 8 18 6 24 C 4 28 -6 28 -8 22 C -8 14 -6 6 -4 0 Z";
  const WALRUS_TAIL = "M 0 0 C -10 -10 -20 -12 -24 -8 C -20 -2 -20 4 -24 10 C -18 14 -8 10 0 4 Z";
  function drawWalrus(f) {
    const s = f.s, swing = Math.sin(f.ph * 2);
    // down on the floor it is under water as a whole: no water line across its body
    const deep = f.under > 0.5, part = deep ? fillWith : fillUnder;
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100); ctx.rotate(f.tilt || 0);
    const skin = sh("#b4806a"), dark = sh("#8a5a48"), pad = sh("#d4a48c");
    ctx.save(); ctx.translate(20, 22); ctx.rotate(-0.3 - swing * 0.35); part(P(WALRUS_FLIP), dark); ctx.restore();
    ctx.save(); ctx.translate(-66, 14); ctx.rotate(swing * 0.25); part(P(WALRUS_TAIL), dark); ctx.restore();
    ctx.fillStyle = skin; ctx.fill(P(WALRUS_BODY));
    ctx.strokeStyle = dark; ctx.lineWidth = 1.6; ctx.stroke(P(WALRUS_FOLDS));
    // the water line runs along the whole body, behind the muzzle
    if (!deep) { underVeil(P(WALRUS_BODY)); ripple(-54, 60, f.ph); }
    // the tusks hang down from the moustache
    ctx.fillStyle = sh("#f4ecd8");
    for (const tx of [56, 63]) { ctx.beginPath(); ctx.moveTo(tx - 2.2, 5); ctx.quadraticCurveTo(tx - 1, 20, tx - 4, 30); ctx.quadraticCurveTo(tx + 1.5, 20, tx + 2.2, 5); ctx.fill(); }
    // the fat whiskered muzzle
    ctx.fillStyle = pad;
    ctx.beginPath(); ctx.ellipse(58, -1, 7.5, 7, 0, 0, TAU); ctx.ellipse(66, -1, 6, 6.5, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = dark;
    for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(54 + (i % 3) * 5 + (i > 2 && i < 6 ? 2 : 0), -4 + Math.floor(i / 3) * 3.5, 0.9, 0, TAU); ctx.fill(); }
    ctx.strokeStyle = sh("#efe2c8"); ctx.lineWidth = 0.9;
    for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(68, -3 + i * 2); ctx.lineTo(75, -6 + i * 3.2); ctx.stroke(); }
    // small eye high on the head
    eye(49, -14, 1.8, "#1a1210");
    ctx.restore();
  }

  const BEAR_BODY = "M -50 4 C -34 0 -10 1 12 -1 C 20 -3 27 -13 35 -18 L 36 -23 C 38 -27 42 -27 43 -22 C 52 -22 61 -17 68 -12 C 72 -10 75 -7 72 -4 C 66 -2 58 -1 52 1 C 46 4 41 10 36 17 C 30 27 18 32 0 34 C -20 36 -38 36 -50 32 C -62 28 -68 20 -65 12 C -63 7 -57 5 -50 4 Z";
  const BEAR_TAIL = "M 6 -5 C 0 -5 -5 -3.6 -6.6 -0.4 C -6.4 3 -2 5 6 5 Z";
  const BEAR_LEG = "M -11 -8 C -12 5 -9 13 -9 20 C -12 24 -10 32 0 33 C 9 33.5 14 30 12 24 C 10 17 12 8 10 -8 Z";
  const BEAR_BELLY = "M 44 12 C 26 22 -20 27 -72 18 L -72 40 L 44 40 Z";
  // the trunk with its stub of a tail and the shade under its belly; part is fillWith, or fillUnder below the water
  function bearTrunk(part, fur, shade) {
    ctx.save(); ctx.translate(-65, 14); part(P(BEAR_TAIL), fur); ctx.restore();
    part(P(BEAR_BODY), fur);
    ctx.save(); ctx.clip(P(BEAR_BODY)); ctx.globalAlpha *= 0.6; part(P(BEAR_BELLY), shade); ctx.restore();
  }
  function drawPolarBear(f) {
    const s = f.s, sw = Math.sin(f.ph * 2);
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100);
    const fur = sh("#f4f0e2"), shade = sh("#d6cfba");
    // the far legs paddle behind, the near legs in front of the body
    ctx.save(); ctx.translate(20, 18); ctx.rotate(-0.6 - sw * 0.5); fillUnder(P(BEAR_LEG), shade); ctx.restore();
    ctx.save(); ctx.translate(-44, 20); ctx.rotate(0.6 - sw * 0.35); fillUnder(P(BEAR_LEG), shade); ctx.restore();
    ctx.save(); ctx.translate(-65, 14); fillUnder(P(BEAR_TAIL), fur); ctx.restore();
    fillWith(P(BEAR_BODY), fur);
    ctx.save(); ctx.clip(P(BEAR_BODY)); ctx.globalAlpha *= 0.6; fillWith(P(BEAR_BELLY), shade); ctx.restore();
    underVeil(P(BEAR_BODY));
    ctx.save(); ctx.translate(26, 18); ctx.rotate(-0.4 + sw * 0.5); fillUnder(P(BEAR_LEG), fur); ctx.restore();
    ctx.save(); ctx.translate(-38, 20); ctx.rotate(0.8 + sw * 0.35); fillUnder(P(BEAR_LEG), fur); ctx.restore();
    // ear, eye, black nose and mouth line
    ctx.fillStyle = shade; ctx.beginPath(); ctx.arc(39.5, -22.5, 2, 0, TAU); ctx.fill();
    ctx.fillStyle = "#141414";
    ctx.beginPath(); ctx.arc(52, -14.5, 1.9, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(71.5, -8, 3, 2.4, 0.3, 0, TAU); ctx.fill();
    ctx.strokeStyle = sh("#8a8478"); ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(70, -4.5); ctx.quadraticCurveTo(64, -3, 59, -3.5); ctx.stroke();
    ripple(18, 58, f.ph);
    ctx.restore();
  }

  const CORM_WING = "M 4 2 C 0 -20 -16 -38 -48 -40 C -58 -40 -62 -34 -60 -28 L -54 -24 L -57 -14 L -48 -15 L -48 -5 L -39 -8 L -36 2 L -27 -3 L -20 5 Z";
  // A cormorant floats, then dives after fish and comes back up. Its body, neck and tail stretch out as it goes down.
  const CORM_BODY = "M -50 -3 C -40 -12 -18 -15 4 -14 C 22 -14 36 -10 40 -2 C 40 6 24 12 4 12 C -18 12 -40 8 -50 -3 Z";
  const CORM_DIVE = "M -48 0 C -36 -7 -16 -10 4 -10 C 20 -10 32 -8 38 -3 C 36 5 22 9 4 9 C -16 9 -36 6 -48 0 Z";
  const CORM_FOLD = "M 12 -12 C 0 -14 -26 -11 -47 -3 C -28 1 -6 1 10 -2 C 13 -5 14 -9 12 -12 Z";
  const CORM_FOLD2 = "M 16 -7.6 C 4 -9.4 -22 -7.4 -44 -0.5 C -26 3.4 -4 3.4 14 1.6 C 17 -1 18 -5 16 -7.6 Z";
  const CORM_TAIL = "M 6 -5 C -4 -5 -14 -6 -22 -6 L -23 0 L -22 5 C -14 4 -4 4 6 3 Z";
  const CORM_FOOT = "M 0 -1.8 L -10 -2 C -14 -5 -19 -7 -24 -6 C -21 -1 -21 3 -23 7 C -17 6 -13 3 -10 2 L 0 1.8 Z";
  const CORM_BILL = "M 3 -4 C 11 -3.6 19 -2.6 24.5 -1 C 27.4 0 27.4 4 25 5.4 C 24.6 3.6 23.6 2.6 21.6 2.4 L 4 3 Z";
  // the neck from the shoulders to the head, upright and stretched out in front
  const CORM_NECK = [[22, -3], [35, -16], [38, -33], [33, -46], [38, -57]], CORM_REACH = [[22, -1.5], [35, -4.5], [45, -6], [54, -5.5], [62, -4]];
  function drawCormorant(f) {
    const s = f.s, q = diveShape(f), dry = (f.dry || 0) * (1 - q), sink = sinkOf(f);
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100);
    ctx.rotate((Math.sin(f.ph) * 0.12 + (f.diveDir || 0) * 0.5) * q);
    const black = sh("#1e2226"), sheen = sh("#2e4a3a"), yellow = sh("#e8b040");
    // after a dive it holds out its wings to dry, the far one behind its neck
    const wing = side => { ctx.save(); ctx.translate(8, -8); ctx.scale(side * (0.35 + 0.75 * dry), dry * 0.6); ctx.rotate(Math.sin(f.ph * 1.7) * 0.05); fillWith(P(CORM_WING), black); paintInside(P(CORM_WING), sheen, P("M 0 0 L -6 -22 C -22 -38 -34 -40 -48 -38 L -36 -24 Z")); ctx.restore(); };
    if (dry > 0.03) wing(-1);
    // under water both webbed feet kick back together, then draw in slowly
    const kick = Math.sin(f.ph * 5 + Math.sin(f.ph * 5) * 0.6), foot = (y, lag) => { ctx.save(); ctx.translate(-26, y); ctx.rotate(-0.55 + kick * 0.5 + lag); ctx.scale(q, q); fillWith(P(CORM_FOOT), black); ctx.restore(); };
    if (q > 0.03) foot(3, 0.22);
    const body = mixP(CORM_BODY, CORM_DIVE, q);
    ctx.save(); ctx.translate(-42, -2 + q * 2); ctx.rotate(0.12 * (1 - q) - kick * 0.08 * q); fillWith(P(CORM_TAIL), black); ctx.restore();
    fillWith(body, black);
    ctx.save(); ctx.globalAlpha *= 1 - dry; fillWith(mixP(CORM_FOLD, CORM_FOLD2, q), sheen); ctx.restore();
    // it draws in its neck while it dries, and looks around while it floats
    const pts = CORM_NECK.map(([x, y], i) => { const y0 = -3 + (y + 3) * (1 - 0.34 * dry); return [x + (CORM_REACH[i][0] - x) * q, y0 + (CORM_REACH[i][1] - y0) * q]; });
    taperPath(pts, [8 - 1.5 * q, 6.6, 4.8, 4.4, 5.2], 3); ctx.fillStyle = black; ctx.fill();
    sinkVeil(body, q, sink, -40, 32, f.ph);
    if (q > 0.03) foot(6, 0);
    if (dry > 0.03) wing(1);
    const [hx, hy] = pts[4];
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(Math.sin(f.ph * 0.9) * 0.07 * (1 - q));
    fillWith(P(CORM_BILL), yellow);
    ctx.fillStyle = black; ctx.beginPath(); ctx.ellipse(0.5, -0.5, 7.4, 5.8, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = "rgba(0,0,0,0.35)"; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(7.5, 0.4); ctx.lineTo(23, 1.6); ctx.stroke();
    ctx.fillStyle = "#3fbf8a"; ctx.beginPath(); ctx.arc(3, -2, 2, 0, TAU); ctx.fill();
    ctx.fillStyle = "#101010"; ctx.beginPath(); ctx.arc(3.3, -2, 0.9, 0, TAU); ctx.fill();
    ctx.restore();
    if (q >= 1 && Math.random() < 0.1) bubbles.push({ x: f.x + f.dir * s * 0.5, y: f.cy - s * 0.1, r: (1 + Math.random()) * u, ph: Math.random() * TAU });
    ctx.restore();
  }

  // ---- visitors ----------------------------------------------------------------
  // The thresher's upper tail lobe is as long as its body: a curved scythe that whips from side to side.
  const THRESH_LOBE = "M 0 -1 C -8 -6 -20 -14 -34 -27 C -40 -32 -46 -34 -50 -33.5 C -40 -25 -26 -13 -6 1.5 Z";
  function drawThresher(x, y, dir, L, ph) {
    ctx.save(); ctx.translate(x, y); ctx.scale(dir, 1); ctx.rotate(Math.sin(ph) * 0.02);
    const col = sh("#5a6a8a");
    sharkForm(L, col, sh("#dfe4ea"), ph, {
      tail: "M 5 -1.5 C 0 -2 -5 -2 -8 -1 C -10 4 -12 8 -14.6 11 C -8 8 -2 3.4 5 1.5 Z", mouth: "M 46 2.6 Q 41 3.4 38 4.4",
      lobe: w => { const c = Math.cos(w.beat - 1.2); ctx.save(); ctx.translate(w.to(-37), w.at(-37)); ctx.rotate(Math.sin(w.beat - 1.4) * 0.12); ctx.scale(1 - 0.2 * c * c, 1); fillWith(P(THRESH_LOBE), col); ctx.restore(); },
    });
    ctx.restore();
  }
  // A whitetip reef shark: slim and grey with a broad blunt snout, and bright white tips on the first dorsal fin and the tail.
  const REEF_SHARK = {
    body: "M 50 0.8 C 50.4 -2.4 46 -4.8 39 -5.6 C 30 -6.6 16 -7 4 -6.4 C -8 -5.6 -22 -3.2 -38 -1.5 L -38 1.5 C -31 1.8 -25 2.6 -18 3.6 C -4 5.6 12 6 26 5.4 C 38 4.8 49 4 50 0.8 Z",
    back: "M 50 0.8 C 50.4 -2.4 46 -4.8 39 -5.6 C 30 -6.6 16 -7 4 -6.4 C -8 -5.6 -22 -3.2 -38 -1.5 C -22 -1.8 -8 -2.6 4 -3.4 C 16 -4 30 -4 39 -3.2 C 44 -2.6 48 -1 50 0.8 Z",
    belly: "M 50 0.8 C 42 2 34 2 26 1.8 C 12 1.6 -4 1.6 -18 1 C -25 0.8 -31 0.9 -38 1.4 L -38 1.5 C -31 1.8 -25 2.6 -18 3.6 C -4 5.6 12 6 26 5.4 C 38 4.8 49 4 50 0.8 Z",
    dorsal: "M 5 -5 C 1 -11 -4 -17 -11 -20 C -10 -14 -10 -10 -13 -3.6 Z",
    second: "M -18 -2.6 C -21 -6.4 -24 -9 -28 -10 C -27 -7 -27 -4 -28.6 -1.4 Z",
    under: "M -9 4 C -12 7.4 -15 9.6 -19 10 C -18 7 -18 5 -19 2.4 Z M -23 1.6 C -25 5 -27.4 7.4 -31 8 C -30 5 -30 3 -31 1 Z",
    pec: "M 24 3.6 C 20 9 12 14 4 15.6 C 7 10.6 9 7 11 3.6 C 14 1.8 21 1.8 24 3.6 Z",
    gills: [30, 27.8, 25.6, 23.4, 21.2], eye: [41, -2, 1.1], mouth: "M 48 2.6 Q 44 2.4 41 3.4",
  };
  function drawWhitetip(x, y, dir, L, ph) {
    ctx.save(); ctx.translate(x, y); ctx.scale(dir, 1); ctx.rotate(Math.sin(ph) * 0.02);
    sharkForm(L, sh("#7a8288"), sh("#d8dcdf"), ph, Object.assign({ tip: sc("#f4f4f4") }, REEF_SHARK));
    ctx.restore();
  }
  // The great white is a barrel of muscle: a heavy cone of a snout, a deep chest, a big upright fin, long pointed flippers,
  // and a crescent tail with two lobes that are almost equal. The dark back meets the white belly in a ragged line.
  const GW_BODY = "M 50 0 C 45 -5 38 -9.5 27 -12.5 C 12 -15.5 -8 -12.5 -24 -6 C -30 -3.6 -34 -2.4 -38 -2 L -38 2 C -32 3 -26 5.4 -16 8 C 0 13 18 14.5 31 11 C 40 8.5 46 5 50 0 Z";
  const GW_BELLY = "M 49 2 C 43 3 40 2 35 4 L 31 2.5 L 26 5 L 20 3 L 12 5.5 L 4 3.5 L -6 5 L -14 3 L -24 3.4 L -34.6 2.6 C -30 3.6 -25 5.6 -16 8 C 0 13 18 14.5 31 11 C 40 8.5 46 5 49 2 Z";
  const GW_TAIL = "M 3 -2 C -3 -5 -9 -13 -15 -22 C -13 -13 -9 -5 -8 0 C -9 5 -11 11 -14 18 C -8 12 -3 5 3 2 Z";
  const GW_FIN = "M 14 -13 C 9 -20 4 -27 -4 -31 C -3 -24 -3 -18 -5 -11 Z";
  const GW_SMALL = "M -20 -6 C -22 -8.4 -24.6 -9.8 -27.6 -10 C -27 -8 -27 -6 -28 -3.4 Z M -19 5 C -21 8 -24 10 -27 10.4 C -26 8 -26 6 -27 3.6 Z";
  const GW_PEC = "M 0 0 C -4 8 -13 18 -24 23 C -20 14 -15 6 -11 -1 C -8 -3.4 -2 -3.2 0 0 Z";
  function drawGreatWhite(x, y, dir, L, ph) {
    const back = sh("#5e6870"), belly = sh("#f2f2ee");
    ctx.save(); ctx.translate(x, y); ctx.scale(dir * L / 100, L / 100); ctx.rotate(Math.sin(ph) * 0.015);
    ctx.fillStyle = back;
    const w = tailSway(ph * 2, 12, -37, 3);
    ctx.save(); ctx.translate(26, 5.5); ctx.scale(0.94, 0.78); fillWith(P(GW_PEC), back); fillWith(P(GW_PEC), "rgba(0,0,0,0.2)"); ctx.restore();
    swayTail(P(GW_TAIL), back, w);
    fillWith(swayP(GW_FIN, w), back); fillWith(swayP(GW_SMALL, w), back);
    fillWith(swayP(GW_BODY, w), back); fillWith(swayP(GW_BELLY, w), belly);
    ctx.fillStyle = "rgba(255,255,255,0.12)"; ctx.beginPath(); ctx.ellipse(12, -10, 20, 2.4, 0.03, 0, TAU); ctx.fill();
    ctx.strokeStyle = "rgba(0,0,0,0.35)"; ctx.lineWidth = 0.7; ctx.beginPath();
    for (let i = 0; i < 5; i++) { const gx = 26 - i * 2.4; ctx.moveTo(gx + 0.6, -5.5); ctx.quadraticCurveTo(gx - 1, -1, gx, 4); } ctx.stroke();
    // the slightly open mouth, with a row of teeth
    ctx.fillStyle = sc("#3a1a1a"); ctx.beginPath(); ctx.moveTo(45, 4); ctx.quadraticCurveTo(39, 5, 32, 7.6); ctx.quadraticCurveTo(38, 8.2, 44, 5.4); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#f8f8f0"; ctx.beginPath(); for (let i = 0; i < 6; i++) { const tx = 43.6 - i * 1.8, ty = 4.4 + i * 0.46; ctx.moveTo(tx, ty); ctx.lineTo(tx - 0.7, ty + 1.6); ctx.lineTo(tx - 1.5, ty + 0.3); } ctx.fill();
    ctx.save(); ctx.translate(20, 6.5); ctx.rotate(Math.sin(ph * 1.3) * 0.05); ctx.fillStyle = back; ctx.fill(P(GW_PEC)); ctx.restore();
    eye(38, -2.6, 1.3, "#0b0f12");
    ctx.restore();
  }
  // A blue marlin: a strong body with a tall front dorsal fin that runs low towards the tail,
  // a long round spear, sickle flippers, a crescent tail and pale blue bars on the flanks.
  const MARLIN_BODY = "M 34 0 C 30 -6 20 -9.5 6 -10 C -12 -10 -28 -5.5 -40 -1.5 L -40 1.5 C -28 5 -12 8.5 6 8.5 C 20 8 30 5 34 0 Z";
  const MARLIN_DORSAL = "M 25 -6 C 22 -16 18 -21 13 -21 C 6 -18 -10 -12 -30 -4 L -26 -1 L 22 -3 Z";
  const MARLIN_TAIL = "M 2 0 C -4 -6 -10 -14 -15 -20 C -12 -8 -12 8 -15 20 C -10 14 -4 6 2 0 Z";
  const MARLIN_PEC = "M 0 0 C -4 4 -9 8 -15 10 C -11 5 -6 2 0 -1.5 Z";
  function drawMarlin(x, y, dir, L, ph) {
    ctx.save(); ctx.translate(x, y); ctx.scale(dir * L / 100, L / 100); ctx.rotate(Math.sin(ph) * 0.02);
    const back = sh("#1e3a6a"), belly = sh("#c8d8e8");
    ctx.fillStyle = back;
    ctx.save(); ctx.translate(-40, 0); ctx.rotate(Math.sin(ph * 2) * 0.12); ctx.fill(P(MARLIN_TAIL)); ctx.restore();
    ctx.fill(P(MARLIN_DORSAL));
    ctx.beginPath(); ctx.moveTo(32, -1.6); ctx.lineTo(62, 0); ctx.lineTo(32, 1.4); ctx.fill();
    ctx.fill(P(MARLIN_BODY));
    ctx.save(); ctx.clip(P(MARLIN_BODY));
    ctx.fillStyle = belly; ctx.beginPath(); ctx.ellipse(0, 8, 40, 6, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = sh("#6ab0e8"); ctx.lineWidth = 1; ctx.lineCap = "round";
    for (let i = 0; i < 9; i++) { const sx = 20 - i * 5.5; ctx.beginPath(); ctx.moveTo(sx, -6.4 + i * 0.35); ctx.lineTo(sx - 1, 1.4); ctx.stroke(); }
    ctx.restore();
    ctx.save(); ctx.translate(18, 4); ctx.rotate(Math.sin(ph * 1.5) * 0.12); ctx.fillStyle = back; ctx.fill(P(MARLIN_PEC)); ctx.restore();
    eye(28, -2, 1.3, "#101010");
    ctx.restore();
  }
  // A small school of tuna, swimming as one.
  function drawTuna(x, y, dir, L, ph) {
    // a loose diagonal formation, drawn from the back to the front so they never cross messily
    const spots = [[-2.3, -0.55], [-1.2, -0.75], [-1.3, 0.6], [0, 0], [1.0, 0.7]];
    for (let i = 0; i < spots.length; i++) {
      const [ox, oy] = spots[i];
      ctx.save(); ctx.translate(x + dir * ox * L * 0.62, y + oy * L * 0.5 + Math.sin(ph * 2 + i) * L * 0.03); ctx.scale(dir, 1);
      const l = L * (0.9 + (i % 2) * 0.12), back = sh("#1e3050"), fin = sh("#f2d030");
      // a crescent tail on a slim stalk
      ctx.fillStyle = back;
      ctx.save(); ctx.translate(-l * 0.42, 0); ctx.rotate(Math.sin(ph * 4 + i) * 0.2);
      ctx.beginPath(); ctx.moveTo(l * 0.03, 0); ctx.quadraticCurveTo(-l * 0.06, -l * 0.08, -l * 0.13, -l * 0.2); ctx.quadraticCurveTo(-l * 0.06, 0, -l * 0.13, l * 0.2); ctx.quadraticCurveTo(-l * 0.06, l * 0.08, l * 0.03, 0); ctx.fill(); ctx.restore();
      // the torpedo body, dark blue above and silver below
      ctx.beginPath(); ctx.moveTo(l * 0.46, 0); ctx.bezierCurveTo(l * 0.36, -l * 0.15, -l * 0.15, -l * 0.15, -l * 0.42, -l * 0.02); ctx.lineTo(-l * 0.42, l * 0.02); ctx.bezierCurveTo(-l * 0.15, l * 0.14, l * 0.36, l * 0.14, l * 0.46, 0); ctx.fill();
      ctx.fillStyle = sh("#c8d4dc"); ctx.beginPath(); ctx.moveTo(l * 0.46, 0); ctx.bezierCurveTo(l * 0.36, l * 0.14, -l * 0.15, l * 0.14, -l * 0.42, l * 0.02); ctx.bezierCurveTo(-l * 0.1, l * 0.03, l * 0.3, l * 0.03, l * 0.46, 0); ctx.fill();
      // the long yellow sickle fins and the little yellow finlets along the tail
      ctx.fillStyle = fin;
      ctx.beginPath(); ctx.moveTo(-l * 0.02, -l * 0.11); ctx.quadraticCurveTo(-l * 0.1, -l * 0.26, -l * 0.18, -l * 0.28); ctx.quadraticCurveTo(-l * 0.12, -l * 0.16, -l * 0.12, -l * 0.08); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-l * 0.02, l * 0.1); ctx.quadraticCurveTo(-l * 0.1, l * 0.24, -l * 0.18, l * 0.26); ctx.quadraticCurveTo(-l * 0.12, l * 0.14, -l * 0.12, l * 0.07); ctx.fill();
      for (let j = 0; j < 5; j++) { const fx = -l * (0.2 + j * 0.045); ctx.beginPath(); ctx.moveTo(fx, -l * 0.07 + j * l * 0.01); ctx.lineTo(fx - l * 0.02, -l * 0.1 + j * l * 0.012); ctx.lineTo(fx - l * 0.03, -l * 0.06 + j * l * 0.01); ctx.fill(); ctx.beginPath(); ctx.moveTo(fx, l * 0.06 - j * l * 0.01); ctx.lineTo(fx - l * 0.02, l * 0.09 - j * l * 0.012); ctx.lineTo(fx - l * 0.03, l * 0.05 - j * l * 0.01); ctx.fill(); }
      ctx.fillStyle = back; ctx.beginPath(); ctx.ellipse(l * 0.16, l * 0.03, l * 0.07, l * 0.02, 0.4 + Math.sin(ph * 3 + i) * 0.2, 0, TAU); ctx.fill();
      eye(l * 0.34, -l * 0.02, l * 0.02, "#101010");
      ctx.restore();
    }
  }
  // A great barracuda: a silver spear. The lower jaw juts out past the upper one, with fangs in between; the second fin on its
  // back stands right above the one under its belly.
  const BARR_BODY = "M 51 -1 C 45 -3 38 -4.6 32 -5.2 C 18 -6.6 -6 -6.6 -24 -4.9 C -32 -4 -38 -2.7 -45 -2.1 C -47.4 -1 -47.4 1 -45 2.1 C -38 2.7 -32 4.2 -24 5.2 C -6 7 18 6.8 32 5.6 C 42 4.8 50 3.8 55 2.2 C 56.2 1.5 55.8 0.6 54.8 0.5 C 53 0.7 52 0.6 51 0.4 C 51.8 0 51.8 -0.6 51 -1 Z";
  const BARR_BELLY = "M 40 3 C 26 2.4 8 2.4 -10 2.4 C -26 2.3 -36 1.7 -46.6 0.6 C -46.4 1.2 -45.8 1.7 -45 2.1 C -38 2.7 -32 4.2 -24 5.2 C -6 7 18 6.8 32 5.6 C 42 4.8 50 3.8 55 2.2 C 50 3 45 3.3 40 3 Z";
  const BARR_MOUTH = "M 54.8 0.5 C 53 0.7 52 0.6 51 0.4 C 47 0.5 43 0.9 38.6 1.9 C 43 2.5 49 2 54.8 0.5 Z";
  const BARR_TEETH = "M 50.4 0.4 L 49.4 0.5 L 49.8 1.7 Z M 47.8 0.6 L 46.8 0.7 L 47.2 1.7 Z M 45.4 0.8 L 44.4 1 L 44.8 1.9 Z M 53.4 1 L 52.4 1.3 L 52.8 0 Z M 51.6 1.4 L 50.8 1.6 L 51 0.7 Z";
  const BARR_FINS = "M 7 -5 C 4 -9 1 -11.4 -3 -12.2 C -2.4 -9.4 -3.4 -6.8 -5 -4.8 Z M -17 -4.4 C -20 -9 -23.6 -11.6 -28.6 -12 C -27.4 -9 -28.6 -6 -31.6 -3 Z M -17 4.6 C -20 9.4 -23.6 11.8 -28.6 12.2 C -27.4 9.2 -28.6 6 -31.6 3 Z M 12 5.6 C 9 8.6 6 9.8 2.4 10 C 4 8.4 5 7 5.4 5.4 Z";
  const BARR_TAIL = "M 5 -2 C -2 -3 -6.6 -7.4 -12 -10.4 C -9.6 -5 -7.6 -1.8 -7.4 0 C -7.6 1.8 -9.6 5 -12 10.4 C -6.6 7.4 -2 3 5 2 Z";
  // slanting bars over the back, and a few dark blotches low on the flank
  const BARR_MARKS = Array.from({ length: 13 }, (_, i) => { const x = 27 - i * 4.4, y = i > 10 ? -4.1 : -5.4; return `M ${x} ${y} L ${x - 1.5} ${y} L ${x - 3.4} -0.6 Z`; }).join(" ") + " " + [[-3, 3.4, 1.3], [-12, 2.4, 1.6], [-20, 3.2, 1.2], [-28, 1.8, 1.4], [6, 4.2, 1]].map(([x, y, r]) => `M ${x - r} ${y} Q ${x} ${y - r * 1.1} ${x + r} ${y} Q ${x} ${y + r * 1.1} ${x - r} ${y} Z`).join(" ");
  function drawBarracuda(x, y, dir, L, ph) {
    ctx.save(); ctx.translate(x, y); ctx.scale(dir * L / 100, L / 100);
    const dark = sh("#4a5862"), w = tailSway(ph * 2, 4, -45, 3);
    swayTail(P(BARR_TAIL), dark, w); fillWith(swayP(BARR_FINS, w), dark);
    fillWith(swayP(BARR_BODY, w), sh("#b8c4cc")); fillWith(swayP(BARR_BELLY, w), sh("#d8e0e4"));
    fillWith(swayP(BARR_MARKS, w), dark);
    fillWith(P(BARR_MOUTH), "#3a1c1e"); fillWith(P(BARR_TEETH), "#ffffff");
    rowFin(P("M 1 -1.4 C -3 -2.6 -7 -2 -10 0.6 C -7 2 -3 2.2 1 1.2 C 2.4 0.6 2.4 -0.8 1 -1.4 Z"), dark, 23, 1.6, -0.3, ph * 1.5);
    eye(39, -1.6, 1.6, "#101010");
    ctx.restore();
  }
  // The coelacanth: a living fossil, steel-blue with white blotches, with fleshy lobed fins that move like legs.
  const COEL_BODY = "M 46 2 C 44 -10 30 -16 10 -17 C -14 -17 -30 -12 -40 -5 C -50 -2 -58 -1 -62 0 C -58 1 -50 2 -40 5 C -30 12 -14 16 10 15 C 30 14 44 10 46 2 Z";
  const COEL_TAIL = "M 8 -6.5 C 2 -6.5 -9 -15 -16 -21 C -14 -10 -14 -4 -16 0 C -14 4 -14 10 -16 21 C -9 15 2 6.5 8 6.5 Z";
  const COEL_FIRST = "M 8 -16 C 6 -28 -4 -28 -6 -16 L -5 -12 L 7 -12 Z";
  const COEL_LOBE = "M 0 -4 C -4 -4 -3.4 2 -4 7 C -4.4 11 -5 12 -4 15 C -2 23 7 20 5 12 C 4 7 4 -4 0 -4 Z";
  function drawCoelacanth(x, y, dir, L, ph) {
    ctx.save(); ctx.translate(x, y); ctx.scale(dir * L / 100, L / 100); ctx.rotate(Math.sin(ph) * 0.03);
    const body = sh("#2a3a5a"), fin = sh("#3a4c70"), spot = sh("#e8eef2");
    // the lobed fins on the far side, paddling in turn
    const lobes = [[18, 7, 0.6], [-2, 10, 0.9], [-22, 8, 1.0], [-22, -9, Math.PI - 1.0]];
    const lobe = ([fx, fy, a], i, col) => { ctx.save(); ctx.translate(fx, fy); ctx.rotate(a + Math.sin(ph * 2 + i * 1.7) * 0.4); fillWith(P(COEL_LOBE), col); ctx.restore(); };
    lobes.forEach((l, i) => lobe([l[0] - 4, l[1], l[2]], i + 2, sh("#1e2c46")));
    ctx.save(); ctx.translate(-38, 0); ctx.rotate(Math.sin(ph * 2) * 0.1); fillWith(P(COEL_TAIL), fin);
    ctx.beginPath(); ctx.ellipse(-19, 0, 5, 3, 0, 0, TAU); ctx.fill(); ctx.restore();
    fillWith(P(COEL_FIRST), fin);
    fillWith(P(COEL_BODY), body);
    ctx.save(); ctx.clip(P(COEL_BODY)); ctx.fillStyle = spot;
    const blots = [[30, -8, 2.4], [20, 4, 3], [8, -10, 3.4], [2, 6, 2.6], [-8, -4, 3.2], [-16, 8, 2.4], [-22, -6, 2.8], [-30, 2, 2], [14, 10, 2], [-2, -12, 2]];
    for (const [bx, by, r] of blots) { ctx.beginPath(); ctx.ellipse(bx, by, r * 1.3, r, 0.4, 0, TAU); ctx.fill(); }
    ctx.restore();
    lobes.forEach((l, i) => lobe(l, i, fin));
    // big pale eye and a heavy jaw line
    ctx.fillStyle = sh("#c8d8a0"); ctx.beginPath(); ctx.arc(34, -4, 3.6, 0, TAU); ctx.fill();
    eye(34.6, -4, 2.2, "#101010");
    ctx.strokeStyle = "rgba(0,0,0,0.45)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(44.6, 4.8); ctx.quadraticCurveTo(38, 8, 28, 6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(26, -10); ctx.quadraticCurveTo(22, 0, 26, 10); ctx.stroke();
    ctx.restore();
  }
  // A sawfish is a ray in the shape of a shark: a flat body, broad pointed wings, and two big dorsal fins of the same size.
  const SAW_BODY = "M 25 0.6 C 22 -3.6 14 -6.6 2 -6.8 C -10 -6.6 -22 -4 -32 -2.6 C -36 -2 -40 -1.7 -45 -1.6 L -45 1.6 C -38 1.8 -32 2.2 -25 3 C -12 4.6 0 5.4 10 4.8 C 18 4.2 23 3 25 0.6 Z";
  const SAW_BELLY = "M 25 0.6 C 16 2.2 6 2.4 -6 2 C -18 1.6 -30 1 -45 1.5 L -45 1.6 C -38 1.8 -32 2.2 -25 3 C -12 4.6 0 5.4 10 4.8 C 18 4.2 23 3 25 0.6 Z";
  const SAW_BACK = "M 25 0.6 C 22 -3.6 14 -6.6 2 -6.8 C -10 -6.6 -22 -4 -32 -2.6 C -36 -2 -40 -1.7 -45 -1.6 C -34 -1.4 -20 -2.2 -8 -3.4 C 4 -4.2 16 -3 25 0.6 Z";
  const SAW_FINS = "M -5 -5 C -8.6 -10.6 -13 -14.6 -18.6 -16 C -17.6 -11.6 -17.8 -8 -19.6 -3 Z M -24 -2.4 C -27 -8 -31 -11.8 -36 -13 C -35.2 -9 -35.2 -5.6 -37 -1 Z";
  const SAW_WING = "M 18 1.4 C 13 7 3 13.4 -10 16 C -8.6 11 -9 7 -11.6 3 C -8 0.4 8 -1.4 18 1.4 Z", SAW_PELVIC = "M -14 2.4 C -17 6 -20.6 8.4 -25 9 C -24 6.4 -24 4.4 -25 2 C -22 0.6 -17 0.8 -14 2.4 Z";
  const SAW_TAIL = "M 5 -1.5 C -2 -3.4 -9 -9 -16 -13.6 C -13.4 -7.6 -10.6 -3 -10 0 C -10 3 -10.6 5 -12 7 C -7 5.4 -1 2.6 5 1.5 Z";
  const SAW_TEETH = Array.from({ length: 13 }, (_, i) => [-1, 1].map(sd => { const x = 5 + i * 2.8, y = sd * (1.3 - i * 0.035), e = sd * (3.1 - i * 0.05); return `M ${x} ${y} L ${x + 1.1} ${e} L ${x + 1.7} ${y} Z`; }).join(" ")).join(" ");
  function drawSawfish(x, y, dir, L, ph) {
    ctx.save(); ctx.translate(x, y); ctx.scale(dir * L / 100, L / 100); ctx.rotate(Math.sin(ph) * 0.02);
    const skin = sh("#9a8a6a"), w = tailSway(ph * 2, 4, -44, 2.6), body = swayP(SAW_BODY, w), sweep = Math.sin(ph * 2 + 0.6);
    // the long saw, toothed on both sides, sweeps from side to side; its root is hidden in the head
    ctx.save(); ctx.translate(20, 0.4); ctx.rotate(sweep * 0.035); ctx.scale(0.95 + 0.05 * Math.cos(ph * 4 + 1.2), 1);
    fillWith(P(SAW_TEETH), sh("#f2ead8"));
    fillWith(P("M 0 -1.7 L 40 -0.8 C 41.4 -0.6 41.4 0.6 40 0.8 L 0 1.7 Z"), sh("#8a7a5a")); ctx.restore();
    // the far wing shows over its back, in the shade
    ctx.save(); ctx.translate(3, -3); ctx.scale(0.96, -0.36); fillWith(P(SAW_WING), skin); fillWith(P(SAW_WING), "rgba(0,0,0,0.2)"); ctx.restore();
    swayTail(P(SAW_TAIL), skin, w);
    fillWith(swayP(SAW_FINS, w), skin);
    fillWith(body, skin); fillWith(swayP(SAW_BACK, w), "rgba(0,0,0,0.13)"); fillWith(swayP(SAW_BELLY, w), sh("#e8e0cc"));
    fillWith(swayP(SAW_PELVIC, w), skin);
    // the near wing beats softly
    ctx.save(); ctx.translate(0, 1); ctx.scale(1, 1 + Math.sin(ph * 2) * 0.08); fillWith(P(SAW_WING), skin); ctx.restore();
    ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.beginPath(); ctx.ellipse(13.4, -2.6, 1.3, 0.7, 0.2, 0, TAU); ctx.fill();
    eye(17, -2, 1.1, "#0b0f12");
    ctx.restore();
  }
  // The two giants: a long slim body that is bent by the slow beat of its tail, with the throat grooves running back over the belly.
  const FINW = {
    body: "M 50 1 C 49 -2.4 42 -5 30 -5.8 C 14 -6.6 -4 -6 -22 -4.4 C -32 -3.3 -42 -1.8 -49 -1 L -49 1 C -40 2 -28 3.4 -14 4.6 C 4 6.2 22 6.2 34 5.2 C 44 4.4 49 3.2 50 1 Z",
    belly: "M 50 1 C 45 1.2 41 0.9 36.6 2.2 C 30 2.8 20 2.6 8 2.9 C -8 3.2 -28 2.4 -49 1 C -40 2 -28 3.4 -14 4.6 C 4 6.2 22 6.2 34 5.2 C 44 4.4 49 3.2 50 1 Z",
    grooves: "M 43 2.7 C 30 3.5 16 3.6 4 3.7 M 42 3.2 C 30 4 16 4.1 0 4.1 M 40 3.7 C 28 4.5 14 4.6 -3 4.5 M 37 4.2 C 28 5 14 5.1 0 4.9",
    mouth: "M 50 1 C 45 1.2 41 0.9 36.6 2.2", jaw: "M 50 1 C 45 1.2 41 0.9 36.6 2.2 C 33 3 31 4 29 5.6 C 31 5.5 32.6 5.3 34 5.2 C 44 4.4 49 3.2 50 1 Z",
    dorsal: "M -16 -4.2 C -21 -6.8 -24.6 -8.6 -29 -8.8 C -27.8 -6.6 -28 -4.8 -30.4 -2.6 Z",
  };
  const BLUEW = {
    body: "M 50 1.4 C 50.4 -0.8 49 -2.6 45 -3.4 C 37 -5 27 -5.8 14 -6 C -2 -6.2 -14 -4.8 -24 -3.9 C -34 -2.9 -42 -1.8 -49 -1 L -49 1 C -40 2 -28 3.6 -14 5 C 4 7 22 7.6 34 6.8 C 44 6 49.6 4.6 50 1.4 Z",
    belly: "M 50 1.4 C 45 0.8 40.6 1 37.4 3 C 30 3.4 20 3.2 8 3.7 C -8 4 -28 2.6 -49 1 C -40 2 -28 3.6 -14 5 C 4 7 22 7.6 34 6.8 C 44 6 49.6 4.6 50 1.4 Z",
    grooves: "M 45 2.6 C 32 4 16 4.2 -2 4.4 M 44.6 3.3 C 32 4.7 16 4.9 -5 4.9 M 43.6 4 C 30 5.4 14 5.5 -4 5.3 M 42 4.7 C 30 6.1 16 6.1 2 5.8",
    mouth: "M 50 1.4 C 45 0.8 40.6 1 37.4 3",
    dorsal: "M -29 -3 C -32 -5 -34.4 -6.4 -37.4 -6.6 C -36.6 -5 -37 -3.6 -39.4 -1.6 Z",
    ridge: "M 42.6 -3 C 39.8 -5 37 -5.9 33.4 -4.6 Z",
  };
  const BIG_FLUKE = "M 3 -1 C -3 -2.4 -6 -4.6 -9.5 -7.6 C -7.4 -3 -7.4 3 -9.5 7.6 C -6 4.6 -3 2.4 3 1 Z", BIG_FLIP = "M 1.6 -1 C 2.4 1 0.6 3 -1.4 4.6 C -4 6.6 -7 7.8 -9.6 8 C -7 5.6 -4.6 2.6 -2 -0.4 C -1 -1.6 1 -2 1.6 -1 Z";
  // pale mottling along the back of the blue whale
  const BLUE_SPOTS = Array.from({ length: 22 }, (_, i) => { const x = 33 - i * 3.2; return [x, (-3.6 + ((i * 5) % 7) * 0.85) * Math.min(1, 1.25 - i * 0.045), 0.7 + ((i * 3) % 4) * 0.18]; });
  function drawBigWhale(x, y, dir, L, ph, top, belly, W, more) {
    const w = ph * 2, beat = tailBeat(10, -48, Math.sin(w) * 4.2), at = beat.at;
    ctx.save(); ctx.translate(x, y); ctx.scale(dir * L / 100, L / 100); ctx.rotate(Math.sin(ph) * 0.015);
    flukeAt(P(BIG_FLUKE), top, beat, w, -47.5);
    fillWith(bendP(W.dorsal, at), top); if (W.ridge) fillWith(P(W.ridge), top);
    fillWith(bendP(W.body, at), top); fillWith(bendP(W.belly, at), belly);
    more(at);
    ctx.strokeStyle = "rgba(0,0,0,0.2)"; ctx.lineWidth = Math.max(60 / L, 0.2); ctx.lineCap = "round"; ctx.stroke(bendP(W.grooves, at));
    ctx.strokeStyle = "rgba(0,0,0,0.35)"; ctx.stroke(P(W.mouth));
    ctx.save(); ctx.translate(28, 4); ctx.rotate(Math.sin(ph * 1.5) * 0.1); fillWith(P(BIG_FLIP), top); ctx.restore();
    eye(36.6, 0.3, 0.6, "#0e1418");
    ctx.restore();
  }
  const drawBlueWhale = (x, y, dir, L, ph) => drawBigWhale(x, y, dir, L, ph, sh("#5a7a98"), sh("#8aa4b8"), BLUEW, at => {
    ctx.fillStyle = "rgba(200,220,235,0.25)";
    for (const [x, y, r] of BLUE_SPOTS) { ctx.beginPath(); ctx.ellipse(x, y + at(x), r * 1.5, r * 0.7, 0, 0, TAU); ctx.fill(); }
  });
  // A fin whale's jaw is white on its right side, the side we see when it swims to the right, and dark on its left.
  const drawFinWhale = (x, y, dir, L, ph) => drawBigWhale(x, y, dir, L, ph, sh("#3e4650"), sh("#e8eaea"), FINW, () => { if (dir < 0) fillWith(P(FINW.jaw), sh("#3e4650")); });
  // pilot whales and false killer whales come in small groups
  function drawDolphinLike(x, y, dir, L, ph, col, round) {
    ctx.save(); ctx.translate(x, y); ctx.scale(dir, 1); ctx.rotate(Math.sin(ph) * 0.04);
    ctx.fillStyle = col;
    ctx.save(); ctx.translate(-L * 0.45, 0); ctx.rotate(Math.sin(ph * 2) * 0.2);
    ctx.beginPath(); ctx.moveTo(L * 0.04, 0); ctx.quadraticCurveTo(-L * 0.05, -L * 0.04, -L * 0.12, -L * 0.1); ctx.quadraticCurveTo(-L * 0.07, 0, -L * 0.12, L * 0.1); ctx.quadraticCurveTo(-L * 0.05, L * 0.04, L * 0.04, 0); ctx.fill(); ctx.restore();
    ctx.beginPath(); ctx.moveTo(L * 0.5, L * 0.02);
    if (round) ctx.bezierCurveTo(L * 0.56, -L * 0.12, L * 0.36, -L * 0.14, L * 0.2, -L * 0.1);
    else ctx.bezierCurveTo(L * 0.5, -L * 0.06, L * 0.36, -L * 0.1, L * 0.2, -L * 0.09);
    ctx.bezierCurveTo(L * 0.0, -L * 0.1, -L * 0.3, -L * 0.05, -L * 0.46, 0);
    ctx.quadraticCurveTo(-L * 0.2, L * 0.08, L * 0.1, L * 0.09); ctx.quadraticCurveTo(L * 0.42, L * 0.09, L * 0.5, L * 0.02); ctx.fill();
    ctx.beginPath(); ctx.moveTo(L * 0.05, -L * 0.09); ctx.quadraticCurveTo(L * 0.0, -L * 0.22, -L * 0.1, -L * 0.25); ctx.quadraticCurveTo(-L * 0.06, -L * 0.15, -L * 0.1, -L * 0.07); ctx.fill();
    ctx.save(); ctx.translate(L * 0.22, L * 0.06); ctx.rotate(0.7 + Math.sin(ph * 1.5) * 0.2); ctx.beginPath(); ctx.ellipse(0, L * 0.05, L * 0.025, L * 0.07, 0, 0, TAU); ctx.fill(); ctx.restore();
    ctx.fillStyle = "rgba(255,255,255,0.12)"; ctx.beginPath(); ctx.ellipse(L * 0.1, L * 0.06, L * 0.2, L * 0.02, 0, 0, TAU); ctx.fill();
    eye(L * 0.36, -L * 0.03, L * 0.012, "#050505");
    ctx.restore();
  }
  const PILOT_BODY = "M 46 2 C 48 -8 42 -14 32 -14 C 22 -14 14 -12 4 -11 C -14 -9 -32 -5 -46 0 C -34 4 -16 8 6 10 C 24 11 38 10 44 7 C 46 6 46 4 46 2 Z";
  const PILOT_FIN = "M 19 -11.3 C 13 -22 4 -26 -6 -24 C -2 -20 -1 -14 -5 -8.6 Z";
  const PILOT_FLIP = "M 0 0 C -2 6 -8 12 -16 14 C -10 8 -5 3 -2 -1 Z";
  const WHALE_FLUKE = "M 2 0 C -4 -4 -10 -8 -16 -11 C -13 -5 -13 5 -16 11 C -10 8 -4 4 2 0 Z";
  // Dark animals in dark water: the light from above catches their back, so they stand out against the blue.
  function drawPilot(x, y, dir, L, ph) {
    const black = sh("#3a4248"), lit = sh("#7d8f9c"), pale = sh("#c4ced4");
    ctx.save(); ctx.translate(x, y); ctx.scale(dir * L / 100, L / 100); ctx.rotate(Math.sin(ph) * 0.04);
    const beat = tailBeat(8, -45, Math.sin(ph * 2) * 6), body = bendP(PILOT_BODY, beat.at);
    flukeAt(P(WHALE_FLUKE), black, beat, ph * 2, -44);
    fillWith(body, black);
    // a pale grey saddle behind the fin and a pale anchor mark on the throat
    paintInside(body, lit, bendP("M 48 -20 L 47 -6 C 42 -11 30 -11.4 18 -10.4 C 4 -9 -20 -5.6 -46 1 L -50 -20 Z", beat.at));
    fillWith(bendP(PILOT_FIN, beat.at), lit); // the fin stands in the pale back, without a seam
    ctx.save(); ctx.clip(body);
    fillWith(bendP("M -3 -13 C -7 -6 -16 -2.4 -28 -3.2 C -24 -5 -21 -8 -20 -13 Z M 46 5.6 C 38 6.6 28 5.4 20 7.6 C 10 7.6 0 8.4 -12 10.4 L -12 14 L 46 14 Z", beat.at), pale);
    ctx.beginPath(); ctx.ellipse(31, -6, 3.4, 0.9, -0.5, 0, TAU); ctx.fill();
    ctx.restore();
    ctx.save(); ctx.translate(26, 6); ctx.rotate(0.3 + Math.sin(ph * 1.5) * 0.15); fillWith(P(PILOT_FLIP), black); ctx.restore();
    eye(36, -3, 1.2, "#050505");
    ctx.restore();
  }
  const FALSE_BODY = "M 50 0 C 50 -5 44 -9 34 -10 C 16 -11 -10 -9 -30 -5 C -40 -3 -46 -1 -48 0 C -40 3 -26 5 -6 7 C 16 8 36 7 46 4 C 49 3 50 2 50 0 Z";
  const FALSE_FIN = "M 8 -5 L 6.5 -8.6 C 2 -18 -2 -24 -8 -27 C -7 -20 -9 -13 -16 -5.8 L -15 -3.4 Z", FALSE_EDGE = "M 8 -7.2 L 6.5 -8.6 C 2 -18 -2 -24 -8 -27 C -3.4 -22.4 0 -16 2.6 -7.4 Z";
  const FALSE_FLIP = "M 0 0 C -1 3 -2 5 -5 6 C -8 9 -12 12 -16 13 C -11 8 -6 4 -2 -1 Z";
  function drawFalseOne(x, y, dir, L, ph) {
    const black = sh("#33383e"), lit = sh("#74838f"), pale = sh("#aab6be");
    ctx.save(); ctx.translate(x, y); ctx.scale(dir * L / 100, L / 100); ctx.rotate(Math.sin(ph) * 0.04);
    const beat = tailBeat(8, -47, Math.sin(ph * 2) * 6), body = bendP(FALSE_BODY, beat.at);
    flukeAt(P(WHALE_FLUKE), black, beat, ph * 2, -46);
    fillWith(body, black);
    paintInside(body, lit, bendP("M 54 -14 L 51 -3 C 44 -7 32 -7.6 18 -7.4 C 0 -7 -24 -4 -48 1 L -52 -16 Z", beat.at));
    // the fin is as dark as its flanks and grows out of them; only its front edge catches the light
    fillWith(bendP(FALSE_FIN, beat.at), black); fillWith(bendP(FALSE_EDGE, beat.at), lit);
    paintInside(body, pale, bendP("M 50 2.6 C 40 3.6 28 3.4 16 5.2 C 8 6.4 2 6.8 -6 8.4 L -6 12 L 50 12 Z", beat.at));
    ctx.strokeStyle = "rgba(0,0,0,0.45)"; ctx.lineWidth = 0.6; ctx.beginPath(); ctx.moveTo(49, 1.2); ctx.quadraticCurveTo(44, 2.6, 39, 1.4); ctx.stroke();
    ctx.save(); ctx.translate(28, 5); ctx.rotate(0.3 + Math.sin(ph * 1.5) * 0.15); fillWith(P(FALSE_FLIP), black); ctx.restore();
    eye(40, -2, 1.1, "#050505");
    ctx.restore();
  }
  function drawPilotGroup(x, y, dir, L, ph) {
    for (const [ox, oy, sc] of [[-1.0, -0.3, 0.9], [-0.9, 0.5, 0.85], [0, 0, 1]]) drawPilot(x + dir * ox * L, y + oy * L * 0.5 + Math.sin(ph * 1.5 + ox) * L * 0.05, dir, L * sc, ph + ox);
  }
  function drawFalseKiller(x, y, dir, L, ph) {
    for (const [ox, oy, sc] of [[-1.1, 0.3, 0.92], [0, 0, 1]]) drawFalseOne(x + dir * ox * L, y + oy * L * 0.5 + Math.sin(ph * 1.5 + ox) * L * 0.05, dir, L * sc, ph + ox);
  }

  // ---- the system that runs them ---------------------------------------------------
  // kind: swim (open water), glide (just above the floor), floor (sits or crawls), surface (floats), dive (floats and dives)
  const FAUNA = {
    triggerfish: { kind: "swim", size: [22, 28], band: [0.35, 0.65], speed: 0.4, draw: drawTrigger, thumb: 72 },
    wrasse: { kind: "swim", size: [22, 28], band: [0.35, 0.7], speed: 0.6, draw: drawWrasse, thumb: 76 },
    surgeonfish: { kind: "swim", size: [20, 26], band: [0.3, 0.65], speed: 0.5, draw: drawSurgeon, thumb: 72 },
    mandarinfish: { kind: "swim", size: [13, 16], band: [0.7, 0.8], speed: 0.25, draw: drawMandarin, thumb: 84 },
    needlefish: { kind: "swim", size: [32, 42], band: [0.06, 0.16], speed: 0.9, draw: drawNeedle, thumb: 64 },
    seasnake: { kind: "swim", size: [44, 56], band: [0.08, 0.25], speed: 0.5, draw: drawSeaSnake, thumb: 96 },
    seakrait: { kind: "swim", size: [42, 52], band: [0.45, 0.75], speed: 0.5, draw: drawKrait, thumb: 96 },
    electricray: { kind: "glide", size: [28, 36], lift: [14, 26], speed: 0.3, draw: drawElectricRay, thumb: 70 },
    guitarfish: { kind: "glide", size: [44, 56], lift: [10, 20], speed: 0.35, draw: drawGuitar, thumb: 96 },
    iguana: { kind: "glide", size: [38, 46], lift: [20, 40], speed: 0.35, draw: drawIguana, thumb: 90 },
    scorpionfish: { kind: "floor", size: [26, 32], draw: drawScorpion, thumb: 76 },
    stonefish: { kind: "floor", size: [22, 28], draw: drawStonefish, thumb: 70 },
    goby: { kind: "floor", size: [13, 17], count: [1, 3], crawl: 0.12, draw: drawGoby, thumb: 64 },
    sanddollar: { kind: "floor", size: [9, 13], count: [2, 4], draw: drawSandDollar, thumb: 38, thumbUp: 12 },
    brittlestar: { kind: "floor", size: [11, 15], count: [2, 4], crawl: 0.06, draw: drawBrittle, thumb: 40, thumbUp: 20 },
    seacucumber: { kind: "floor", size: [18, 24], count: [1, 3], crawl: 0.04, draw: drawCucumber, thumb: 70 },
    featherstar: { kind: "floor", size: [16, 22], count: [1, 2], draw: drawFeather, thumb: 34 },
    albatross: { kind: "surface", size: [30, 36], speed: 0.15, draw: drawAlbatross, thumb: 64 },
    pelican: { kind: "surface", size: [32, 38], speed: 0.12, draw: drawPelican, thumb: 60 },
    walrus: { kind: "surface", size: [54, 66], speed: 0.25, draw: drawWalrus, thumb: 62 },
    polarbear: { kind: "surface", size: [52, 62], speed: 0.3, draw: drawPolarBear, thumb: 68 },
    cormorant: { kind: "dive", size: [24, 28], speed: 0.4, draw: drawCormorant, thumb: 62 },
  };
  const FAUNA_VIS = {
    thresher: { size: () => (180 + Math.random() * 60) * u, speed: 1.1, draw: drawThresher, thumb: 84 },
    whitetip: { size: () => (75 + Math.random() * 20) * u, speed: 1.0, draw: drawWhitetip, thumb: 104 },
    greatwhite: { size: () => (230 + Math.random() * 70) * u, speed: 0.9, draw: drawGreatWhite, thumb: 104 },
    marlin: { size: () => (170 + Math.random() * 50) * u, speed: 2.2, draw: drawMarlin, thumb: 92 },
    tuna: { size: () => (70 + Math.random() * 20) * u, speed: 1.8, draw: drawTuna, thumb: 40 },
    barracuda: { size: () => (110 + Math.random() * 30) * u, speed: 1.3, draw: drawBarracuda, thumb: 106 },
    coelacanth: { size: () => (110 + Math.random() * 30) * u, speed: 0.4, draw: drawCoelacanth, thumb: 86 },
    sawfish: { size: () => (190 + Math.random() * 50) * u, speed: 0.6, draw: drawSawfish, thumb: 96 },
    bluewhale: { size: () => Math.min(W * 1.15, 1150 * u), speed: 0.35, draw: drawBlueWhale, thumb: 102, thumbX: 64 },
    finwhale: { size: () => Math.min(W * 0.95, 900 * u), speed: 0.5, draw: drawFinWhale, thumb: 102, thumbX: 64 },
    pilotwhale: { size: () => (110 + Math.random() * 30) * u, speed: 1.1, draw: drawPilotGroup, thumb: 48 },
    falsekiller: { size: () => (120 + Math.random() * 30) * u, speed: 1.4, draw: drawFalseKiller, thumb: 52 },
  };
  // Hooks a table of animals and a table of visitors into the game: layers, visitor drawing, and the logbook pictures.
  function hookFauna(fauna, visitors) {
    for (const key in fauna) fauna[key].layer = fauna[key].kind === "floor" || fauna[key].kind === "glide" ? "floor" : fauna[key].kind === "swim" ? "mid" : "top";
    // animals on or just above the floor get sand in their logbook picture
    for (const key in fauna) if (fauna[key].layer === "floor") FLOOR_THUMBS.add(key);
    for (const key in visitors) {
      const F = visitors[key];
      VISITOR_DRAW[key] = v => F.draw(v.x, v.y + v.yOff, faceOf(v), v.size, v.ph);
      VISITOR_SPEED[key] = F.speed;
      VISITOR_PHASE[key] = 0.03;
      VISITOR_SIZE[key] = F.size;
    }
    for (const key in fauna) {
      const F = fauna[key];
      THUMBS[key] = () => {
        const o = { key, x: 60, dir: 1, s: F.thumb, ph: 1.2, under: 0 };
        if (F.kind === "floor") o.cy = sandY(60) + 4 - (F.thumbUp || 0); // thumbUp: a wide animal that would hang over the lower edge
        else if (F.kind === "glide") o.cy = 54;
        else if (F.kind === "surface" || F.kind === "dive") {
          o.cy = 40;
          ctx.strokeStyle = "rgba(255,255,255,0.5)"; ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.moveTo(0, 40); for (let x = 0; x <= TW; x += 6) ctx.lineTo(x, 40 + Math.sin(x * 0.15) * 1.5); ctx.stroke();
        } else o.cy = 42;
        F.draw(o);
      };
    }
    for (const key in visitors) {
      const F = visitors[key];
      THUMBS[key] = () => F.draw(F.thumbX || 60, 44, 1, F.thumb, 0.5);
    }
  }

  // Animals from the seventh round on (stream: true) roll from a stream of their own, so adding one never moves
  // anything in the oceans that already existed; the older ones keep rolling from the main stream, as they always did.
  function buildFauna(s, Lf, remap) {
    s.fauna = [];
    for (const key in FAUNA) {
      if (FAUNA[key].stream) sub("fauna:" + key, () => spawnFauna(s, key, Lf, remap));
      else spawnFauna(s, key, Lf, remap);
    }
  }
  function spawnFauna(s, key, Lf, remap) {
    const F = FAUNA[key];
    if (!chance(Lf[key] || 0)) return;
    if ((F.kind === "surface" || F.kind === "dive") && !water.surface) return;
    if (s.season === "winter" && s.cold && ANIMALS[key] && ANIMALS[key].winterLeaves && ((seed + key.length) & 1)) return; // many seabirds leave in winter
    const n = F.count ? F.count[0] + Math.floor(rng() * (F.count[1] - F.count[0] + 1)) : 1;
    for (let i = 0; i < n; i++) {
      const o = { key, x: rng() * W, dir: chance(0.5) ? 1 : -1, s: range(F.size[0], F.size[1]) * u, ph: range(0, TAU), tx: rng() * W };
      o.band = F.band ? range(F.band[0], F.band[1]) : 0.5;
      o.lift = F.lift ? range(F.lift[0], F.lift[1]) * u : 0;
      if (F.kind === "floor" || F.kind === "glide") o.x = remap(o.x);
      s.fauna.push(o);
    }
  }
  function faunaPresent(S) {
    const o = {};
    for (const f of S.fauna || []) o[f.key] = (o[f.key] || 0) + 1;
    return o;
  }
  function faunaPoints(S) {
    const o = {};
    for (const key in FAUNA) o[key] = () => (S.fauna || []).filter(f => f.key === key && f.cy !== undefined).map(f => [f.x, f.cy - (FAUNA[key].kind === "floor" ? f.s * 0.3 : 0)]);
    return o;
  }
  function registerFaunaShinies(s, add) {
    for (const f of s.fauna) add(f.key, f, f.s * 0.6, () => [f.x, f.cy !== undefined ? f.cy : -999]);
  }

  function moveFauna(f, F, k) {
    feelWater(f, F, k);
    if (F.move) F.move(f, F, k); else moveAbout(f, F, k);
    if (F.after) F.after(f, F, k);
  }
  // the ordinary way to get about, for every kind of animal
  function moveAbout(f, F, k) {
    if (F.react && (!danger || F.kind === "floor" || OWN_HIDING.has(f.key))) F.react(f, F, k);
    f.ph += 0.05 * k * (1 - 0.6 * f.nap) * (1 + 0.8 * f.alarm);
    const edge = 30 * u;
    if (F.kind === "floor") {
      if (F.crawl) {
        f.x += f.dir * F.crawl * u * k * f.pace * (1 + f.alarm);
        if (f.x < scene.floorL + edge) f.dir = 1;
        if (f.x > scene.floorR - edge) f.dir = -1;
      }
      f.cy = sandY(f.x) + 4 * u;
      return;
    }
    if (F.kind === "surface" || F.kind === "dive") {
      // paddles gently: speeds up and slows down instead of jumping to full speed
      f.vx = (f.vx || 0) + (f.dir * F.speed * f.pace * u - (f.vx || 0)) * Math.min(1, 0.03 * k);
      f.x += f.vx * k;
      if (f.x < edge) f.dir = 1;
      if (f.x > W - edge) f.dir = -1;
      if (F.kind === "dive") {
        // a slow cycle of floating, diving down and coming back up
        const cyc = Math.sin(f.ph * 0.08);
        // a sleeping bird stays up: the dive waits for the morning
        if (f.nap > 0.3 && cyc <= 0) f.ph -= 0.05 * k * (1 - 0.6 * f.nap);
        f.under = Math.max(0, cyc);
        // 1 going down, -1 coming up; it turns over gently at the deepest point, and starts and ends level at the surface
        f.diveDir = Math.max(-1, Math.min(1, Math.cos(f.ph * 0.08) * 3)) * Math.max(0, Math.min(1, (f.under - 0.1) / 0.25));
        f.cy = waveY(f.x) + f.under * H * 0.3;
      } else f.cy = waveY(f.x);
      return;
    }
    // swimmers and gliders wander between spots, unless a hunter or the night sends them somewhere
    const speed = F.speed * fleeOrRest(f, F, k);
    if (Math.abs(f.tx - f.x) < 12 * u) {
      const way = Math.random() < 0.75 ? f.dir : -f.dir, dist = (120 + Math.random() * 280) * u;
      let nx = f.x + way * dist;
      if (nx < edge || nx > W - edge) nx = f.x - way * dist;
      f.tx = Math.max(edge, Math.min(W - edge, nx));
    }
    const dx = f.tx - f.x;
    // swim towards the next spot: pick up speed, and slow down when nearly there
    const want = Math.sign(dx) * speed * u * Math.min(1, Math.abs(dx) / (50 * u) + 0.25);
    f.vx = (f.vx || 0) + (want - (f.vx || 0)) * Math.min(1, 0.04 * k);
    f.x += f.vx * k;
    // however hard it lunges, it stops at the side of the screen
    if ((f.x < edge * 0.4 && f.vx < 0) || (f.x > W - edge * 0.4 && f.vx > 0)) { f.vx = 0; f.x = Math.max(edge * 0.4, Math.min(W - edge * 0.4, f.x)); }
    if (Math.abs(f.vx) > Math.max(speed, F.speed * 0.4) * u * 0.15) f.dir = Math.sign(f.vx);
    if (F.kind === "glide") f.cy = sandY(f.x) - f.lift + Math.sin(f.ph * 0.4) * 4 * u;
    else {
      let y = H * f.band + Math.sin(f.ph * 0.35) * 10 * u;
      y = hideDepth(f, y, k);
      if (water.surface) y = Math.max(y, waveY(f.x) + f.s * 0.4);
      f.cy = y;
    }
  }

  function drawFauna(k, layer) {
    for (const f of scene.fauna || []) {
      const F = FAUNA[f.key];
      if (F.layer !== layer) continue;
      moveFauna(f, F, k);
      asleep = f.nap > 0.6 && LIDS.has(f.key);
      shinyDraw(f, () => F.draw(f));
      asleep = false; danger = null;
    }
    if (layer === "floor") { drawCrumbs(k); growGrass(k); }
  }

  // ---- logbook pictures -------------------------------------------------------
  for (const key of ["tuna", "pilotwhale", "falsekiller"]) FAUNA_VIS[key].thumbX = 78;
  hookFauna(FAUNA, FAUNA_VIS);

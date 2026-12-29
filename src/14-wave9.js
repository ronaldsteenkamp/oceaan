  // ---- the ninth round: five more animals for the waters that had the least of their own -----------------
  // A California sheephead in the kelp forest, a remipede in the cave, a yeti crab at the deep-sea vent, a sargassum
  // nudibranch on the floating weed and a Weddell seal under the southern ice. Like the rounds before they roll from
  // their own random stream (stream: true in the table at the end).

  // ---- California sheephead ------------------------------------------------------------------------------
  // A big male: a black head with a white chin and a bump on the forehead, a red middle and a black tail. It is
  // curious: when the diver comes close it swims right up to look, and bares its buck teeth.
  const SHP_BODY = "M 50 4 C 50.8 -3 49.8 -10 47 -16 C 44.4 -21.6 40.6 -24 35 -24 C 28 -24 23 -21.6 14 -21.4 C -4 -21 -22 -15.6 -34 -9 C -38 -7 -42 -6.4 -46 -6.4 C -50 -3 -50 3 -46 6.4 C -42 6.4 -38 7 -34 9 C -18 16 8 18 26 16 C 42 14 49.6 10 50 4 Z";
  const SHP_DORSAL = "M 25 -18 C 20 -27 8 -28.4 -8 -26.4 C -22 -24.4 -33 -19 -41 -11 L -34 -4 Z";
  const SHP_ANAL = "M 9 13 C 5 22 -8 23.6 -20 21 C -29 18.6 -36 14 -40 9 L -34 3 Z";
  const SHP_TAIL = "M 6 -5 L 0 -5.5 C -7 -11 -14 -14 -18 -12 C -15 -4 -15 4 -18 12 C -14 14 -7 11 0 5.5 L 6 5 Z";
  const SHP_HEAD = "M 24 -40 L 70 -40 L 70 40 L 22 40 C 21 24 31 12 30 -2 C 29 -12 23 -18 24 -40 Z";
  const SHP_REAR = "M -20 -40 L -80 -40 L -80 40 L -18 40 C -20 22 -28 12 -28 0 C -28 -12 -21 -20 -20 -40 Z";
  const SHP_BACK = "M -30 -40 L 34 -40 L 34 -9 C 10 -11 -10 -7 -30 -3 Z";
  const SHP_CHIN = "M 53 4 C 47 6 41 5 36 7.6 C 31.6 10 31 15 34 21 L 56 24 Z";
  const SHP_PEC = "M 3 -4 C -5 -9 -16 -11 -25 -8 C -23 0 -12 7 2 4 C 5 2 5.4 -2 3 -4 Z";
  function drawSheephead(f) {
    const s = f.s, grin = f.grin || 0;
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100);
    const black = sh("#1e1a1c"), red = sh("#d8503a"), dark = sh("#a83828"), white = sh("#f2f0ea"), fin = sh("#3a3034");
    const w = tailSway(f.ph * 2, 6, -45, 3), body = swayP(SHP_BODY, w);
    fillWith(swayP(SHP_DORSAL, w), fin); fillWith(swayP(SHP_ANAL, w), fin);
    fillWith(body, red);
    // the head, the bump on the forehead of an old male included, and the rear are black; the chin is white
    ctx.save(); ctx.clip(body);
    fillWith(P(SHP_BACK), dark); fillWith(P(SHP_HEAD), black); fillWith(swayP(SHP_REAR, w), black); fillWith(P(SHP_CHIN), white);
    ctx.restore();
    swayTail(P(SHP_TAIL), black, w); // over the black rear, so no seam shows
    // buck teeth that show when it opens its mouth at the diver
    if (grin > 0.05) {
      ctx.save(); ctx.clip(P(SHP_BODY)); ctx.translate(-2, 0);
      ctx.fillStyle = white; ctx.beginPath();
      ctx.moveTo(48, 2); ctx.lineTo(53, 2 + grin * 1.5); ctx.lineTo(49, 4 + grin * 2); ctx.closePath();
      ctx.moveTo(48, 5); ctx.lineTo(52, 5 + grin * 2.5); ctx.lineTo(47, 6 + grin * 2); ctx.closePath();
      ctx.fill(); ctx.restore();
    }
    rowFin(P(SHP_PEC), fin, 21, 4, -0.35, f.ph * 3);
    eye(41, -6, 2.4, "#4a1212");
    ctx.restore();
  }
  function curiousSheephead(f, F, k) {
    if (f.grin === undefined) f.grin = 0;
    if (near(f.x, f.cy, 180 * u) > 0) {
      const side = Math.sign(f.x - diver.x) || 1;
      f.tx = diver.x + side * 70 * u;
      if (Math.abs(f.tx - f.x) < 16 * u) f.dir = -side;
      f.grin = Math.min(1, f.grin + 0.04 * k);
    } else f.grin = Math.max(0, f.grin - 0.02 * k);
  }

  // ---- remipede ------------------------------------------------------------------------------------------
  // A pale, eyeless cave crustacean that swims on its back: a long row of segments with a pair of paddling legs on
  // each, beating one after another in a wave. Long feelers in front. When the diver comes close its legs beat
  // twice as fast and it scoots away.
  function drawRemipede(f) {
    const s = f.s, beat = f.fast > 0 ? 2.2 : 1;
    sandShadow(f, s * 0.3);
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100); ctx.rotate(Math.sin(f.ph * 0.6) * 0.04);
    const pale = sh("#ece6dc"), seg = sh("#cfc6b8"), leg = sh("#b8ac9a");
    // the legs on top: it swims upside down, so its belly with the legs faces up
    ctx.strokeStyle = leg; ctx.lineWidth = 1.1; ctx.lineCap = "round"; ctx.fillStyle = leg;
    ctx.beginPath();
    for (let i = 0; i < 13; i++) {
      const x = 32 - i * 6, sw = Math.sin(f.ph * 6 * beat - i * 0.7);
      const tx = x + sw * 4, ty = -11 - Math.cos(f.ph * 6 * beat - i * 0.7) * 1.5;
      ctx.moveTo(x, -3); ctx.lineTo(tx, ty);
    }
    ctx.stroke();
    ctx.beginPath();
    for (let i = 0; i < 13; i++) {
      const x = 32 - i * 6, sw = Math.sin(f.ph * 6 * beat - i * 0.7);
      const tx = x + sw * 4, ty = -11 - Math.cos(f.ph * 6 * beat - i * 0.7) * 1.5;
      ctx.moveTo(tx + 2.4, ty); ctx.ellipse(tx, ty, 2.4, 1.1, 0, 0, TAU);
    }
    ctx.fill();
    // the segments, narrowing towards the tail
    for (let i = 13; i >= 0; i--) {
      const x = 34 - i * 6, r = 4.8 - i * 0.18;
      ctx.fillStyle = i % 2 ? seg : pale; ctx.beginPath(); ctx.ellipse(x, 0, 3.8, r, 0, 0, TAU); ctx.fill();
    }
    // two little tail prongs
    ctx.strokeStyle = seg; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-46, 0); ctx.lineTo(-54, -3); ctx.moveTo(-46, 0); ctx.lineTo(-54, 3); ctx.stroke();
    // the head and its two pairs of feelers
    ctx.fillStyle = pale; ctx.beginPath(); ctx.ellipse(42, 0, 7, 4.6, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = seg; ctx.lineWidth = 0.9; ctx.beginPath();
    for (const [a, b] of [[-1, 0], [1, 1.3], [-0.4, 2.1]]) { ctx.moveTo(48, a); ctx.quadraticCurveTo(60, a * 6 - 4, 72 + Math.sin(f.ph * 1.5 + b) * 3, a * 10 - 2); }
    ctx.stroke();
    ctx.restore();
  }
  function scootRemipede(f, F, k) {
    f.fast = (f.fast || 0) - k / 60;
    if (near(f.x, f.cy, 110 * u) > 0) {
      f.fast = 2;
      f.tx = Math.max(30 * u, Math.min(W - 30 * u, f.x + (Math.sign(f.x - nearX) || 1) * 160 * u));
      f.x += (Math.sign(f.tx - f.x) || 0) * 0.6 * u * k;
    }
  }

  // ---- yeti crab -----------------------------------------------------------------------------------------
  // A pale, almost blind crab of the hot springs on the deep-sea floor, with long arms covered in fine hairs where
  // it grows bacteria to eat. It stays close to the vent, slowly waving its arms in the warm water; when the
  // diver comes close it crouches and folds its arms in.
  const YETI_SHELL = "M 0 -11 C 3 -8 10 -9 14 -5 C 19 0 18 8 12 11 C 5 14 -5 14 -12 11 C -18 8 -19 0 -14 -5 C -10 -9 -3 -8 0 -11 Z";
  function drawYetiCrab(f) {
    const s = f.s, tuck = f.tuck || 0, awake = 1 - tuck;
    floorShade(f, f.x, f.cy, s * 0.42);
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100);
    const shell = sh("#d8c8a8"), top = sh("#ece2cc"), limb = sh("#b8a684"), hair = sh("#f2ecdc");
    const up = 21 - tuck * 7 + Math.sin(f.ph * 0.9) * 0.6 * awake;
    // seen from the front: three walking legs on either side, bent at the knee
    ctx.strokeStyle = limb; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath();
    for (const side of [-1, 1]) for (let i = 0; i < 3; i++) {
      const go = f.walk ? Math.sin(f.ph * 3 + i * 2.1 + (side > 0 ? 0 : Math.PI)) : 0;
      ctx.moveTo(side * (11 + i), -up + 5); ctx.lineTo(side * (22 + i * 5.5) + go * 1.5, -up - 3 + i * 5 - Math.max(0, go) * 2); ctx.lineTo(side * (20 + i * 9) + go * 2.5, -Math.max(0, go) * 3);
    }
    ctx.stroke();
    // the two long arms, each waving in its own time; scared, it folds them in front of its face
    const arms = [-1, 1].map(side => {
      const w = Math.sin(f.ph * 1.2 + (side > 0 ? 0 : 2.1)) * awake, a = 0.62 + w * 0.2 - tuck * 0.55, b = 1.15 + w * 0.42 + tuck * 1.55;
      const p0 = [side * 12, -up - 3], p1 = [p0[0] + side * Math.cos(a) * 24, p0[1] - Math.sin(a) * 24], p2 = [p1[0] + side * Math.cos(b) * 24, p1[1] - Math.sin(b) * 24];
      return { side, b, p0, p1, p2 };
    });
    const hairs = () => {
      ctx.strokeStyle = hair; ctx.lineWidth = 1; ctx.beginPath();
      for (const { side, p0, p1, p2 } of arms) for (const [a0, a1, from] of [[p0, p1, 0.35], [p1, p2, 0.02]]) {
        const dx = a1[0] - a0[0], dy = a1[1] - a0[1], len = Math.hypot(dx, dy), nx = -dy / len, ny = dx / len;
        for (let q = from; q < 0.98; q += 0.085) {
          const x = a0[0] + dx * q, y = a0[1] + dy * q, sway = Math.sin(f.ph * 2 + q * 5 + side) * 1.3, l = 5.5 + Math.sin(q * 40) * 1.2;
          ctx.moveTo(x + nx * l + sway, y + ny * l + 1.2); ctx.lineTo(x, y); ctx.lineTo(x - nx * l + sway, y - ny * l + 1.2);
        }
      }
      ctx.stroke();
    };
    const drawArms = () => {
      hairs();
      ctx.strokeStyle = limb; ctx.lineWidth = 4.4; ctx.beginPath(); for (const { p0, p1, p2 } of arms) { ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); } ctx.stroke();
      // the pincers: two fingers with a gap between them
      for (const { side, b, p2 } of arms) { const gap = 0.16 + Math.max(0, Math.sin(f.ph * 1.7 + side)) * 0.16 * awake; ctx.save(); ctx.translate(p2[0], p2[1]); ctx.scale(side, 1); ctx.rotate(-b); ctx.fillStyle = limb; for (const e of [-1, 1]) { ctx.save(); ctx.rotate(e * gap); ctx.beginPath(); ctx.ellipse(5, e * 1.3, 6.5, 2.1, 0, 0, TAU); ctx.fill(); ctx.restore(); } ctx.restore(); }
    };
    if (tuck < 0.5) drawArms();
    ctx.save(); ctx.translate(0, -up);
    fillWith(P(YETI_SHELL), shell);
    paintInside(P(YETI_SHELL), top, P("M -30 -20 L 30 -20 L 30 -3 C 14 3 -14 3 -30 -3 Z"));
    // tiny pale eyes, nearly blind, and the mouth
    ctx.fillStyle = hair; ctx.beginPath(); for (const x of [-4.5, 4.5]) { ctx.moveTo(x + 1.5, -4.5); ctx.arc(x, -4.5, 1.5, 0, TAU); } ctx.fill();
    ctx.strokeStyle = limb; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-4, 5); ctx.quadraticCurveTo(0, 7, 4, 5); ctx.moveTo(-1.5, 6); ctx.lineTo(-2, 9.5); ctx.moveTo(1.5, 6); ctx.lineTo(2, 9.5); ctx.stroke();
    ctx.restore();
    if (tuck >= 0.5) drawArms();
    ctx.restore();
  }
  function moveYetiCrab(f, F, k) {
    f.ph += 0.05 * k;
    if (f.home === undefined) {
      const v = scene.vent;
      f.home = v ? Math.max(scene.floorL + 40 * u, Math.min(scene.floorR - 40 * u, v.x + (Math.random() < 0.5 ? -1 : 1) * (60 + Math.random() * 30) * u)) : f.x;
      f.x = f.home; f.tuck = 0;
    }
    const scared = near(f.x, sandY(f.x) - f.s * 0.3, 110 * u) > 0;
    f.tuck = scared ? Math.min(1, f.tuck + 0.06 * k) : Math.max(0, f.tuck - 0.015 * k);
    // potters about close to home
    f.walk = !scared && Math.sin(f.ph * 0.15) > 0.4;
    if (f.walk) {
      f.x += f.dir * 0.08 * u * k;
      if (Math.abs(f.x - f.home) > 40 * u) f.dir = Math.sign(f.home - f.x);
    }
    f.cy = sandY(f.x) + 4 * u;
  }

  // ---- sargassum nudibranch ------------------------------------------------------------------------------
  // A small golden-brown sea slug with leafy flaps on its back that clings to the floating sargassum and looks just
  // like it. When the diver comes close it lets go, swims a little way down by bending its body to and fro, and
  // then makes its way back up to the weed.
  // the flaps start broad on its back and have a ragged edge
  const SLUG_BODY = "M 47 0 C 46 -6 40 -9 32 -9 C 24 -8.6 16 -9 8 -9 C -10 -9 -26 -7 -36 -3 C -40 -7 -45 -8 -50 -7 C -49 -3 -51 0 -54 3 C -46 5 -40 5 -34 4.4 C -18 6.4 -2 6.6 12 6.4 C 28 6.4 45 5 47 0 Z";
  const SLUG_FLAP = "M -19 3 C -11 1 -12 -7 -11 -14 C -11 -18 -9 -20.6 -6.6 -21 C -6.6 -23 -6 -24.6 -5 -26 C -3 -25.4 -1.6 -25 0 -24.6 C 1 -26.6 2.4 -28 4 -28.6 C 5.6 -27 6.4 -25 6.8 -23 C 9 -23 11 -22 12.4 -20 C 11.8 -18.4 11 -17 10 -16 C 11.6 -14 12 -11.6 11.4 -9 C 10 -8.4 9.4 -7 9.6 -5 C 11 -1 15 2 21 3 Z";
  const SLUG_VEINS = "M 0 2 C -2 -6 -3 -12 -6 -16 M 2 2 C 1 -8 2 -14 4 -21 M 5 2 C 5 -5 7 -9 9 -13";
  const SLUG_SPECKS = spotPath([[28, -4, 1.2], [14, -6, 1.2], [0, -3, 1.2], [-14, -4.6, 1.2], [-28, -2, 1.2], [6, 0, 1.2], [-20, 1.4, 1.1], [37, -5, 1]]), SLUG_DOTS = spotPath([30, 19, 8, -3, -14, -25].map(x => [x, 3, 1.1]));
  function drawSargSlug(f) {
    const s = f.s, drop = f.drop || 0, bend = Math.sin(f.ph * 5) * drop;
    // letting go it swims by bending double, first one way and then the other
    const lift = x => bend * 15 * ((x / 48) ** 2 - 0.34), curved = d => Math.abs(bend) > 0.01 ? bendP(d, lift) : P(d);
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100); ctx.rotate(bend * 0.12);
    const body = sh("#a8903c"), dark = sh("#7a6a24"), light = sh("#c8b05a");
    const flap = (x, rot, col, veins) => {
      const on = d => Math.abs(bend) > 0.01 ? bendP(d, q => lift(x + q) - lift(x)) : P(d); // its foot follows the line of the back
      ctx.save(); ctx.translate(x, -5 + lift(x)); ctx.transform(1, 0, -(rot + Math.sin(f.ph * 1.4 + x) * 0.1 + bend * 0.5), 1, 0, 0);
      fillWith(on(SLUG_FLAP), col); if (veins) { ctx.strokeStyle = veins; ctx.lineWidth = 1.1; ctx.lineCap = "round"; ctx.stroke(on(SLUG_VEINS)); } ctx.restore();
    };
    flap(17, 0.42, dark); flap(-13, 0.36, dark);
    // two feelers on the head, each in a frilly sheath
    ctx.save(); ctx.translate(37, -6 + lift(37)); ctx.rotate(Math.sin(f.ph * 1.1) * 0.08);
    fillWith(P("M 1 4 C 0 -4 1 -10 5 -14 L 7 -11 L 9.6 -12.4 C 10 -7 8 -1 6 4 Z"), dark); fillWith(P("M -6 4 C -7 -4 -6 -10 -2 -14 L 0 -11 L 2.6 -12.4 C 3 -7 1 -1 -1 4 Z"), light); ctx.restore();
    fillWith(curved(SLUG_BODY), body);
    flap(12, -0.06, body, light); flap(-22, -0.12, body, light);
    // white specks and a row of tiny blue dots along the side
    fillWith(curved(SLUG_SPECKS), sh("#f2ecd0")); fillWith(curved(SLUG_DOTS), sh("#4ab8f0"));
    ctx.restore();
  }
  function moveSargSlug(f, F, k) {
    f.ph += 0.05 * k;
    const mats = scene.sargassum || [];
    if (f.drop === undefined) { f.drop = 0; f.off = (Math.random() - 0.5) * 0.6; f.away = 0; }
    if (mats.length && (!f.mat || !mats.includes(f.mat))) f.mat = mats.reduce((a, m) => Math.abs(m.x - f.x) < Math.abs(a.x - f.x) ? m : a, mats[0]);
    const scared = near(f.x, f.cy, 110 * u) > 0;
    if (scared) f.away = 3.5;
    f.away -= k / 60;
    f.drop = f.away > 0 ? Math.min(1, f.drop + 0.03 * k) : Math.max(0, f.drop - 0.008 * k);
    if (f.mat) {
      const want = f.mat.x + f.off * f.mat.w;
      f.x += (want - f.x) * Math.min(1, 0.02 * k);
      if (Math.abs(want - f.x) > W / 2) f.x = want;
      f.dir = 1;
    } else {
      f.x += f.dir * F.speed * u * k;
      if (f.x < 30 * u) f.dir = 1;
      if (f.x > W - 30 * u) f.dir = -1;
    }
    f.cy = waveY(f.x) + 12 * u + smooth01(f.drop) * 70 * u;
  }

  // ---- Weddell seal --------------------------------------------------------------------------------------
  // A plump grey seal of the Antarctic with silvery blotches, a small round head and a short, friendly-looking
  // muzzle. When the diver comes close it turns to look, and then swims up to the ice to breathe.
  const WED_BODY = "M 46 -1 C 46 -7 40 -11 32 -11 C 26 -11 22 -12 14 -14 C -6 -16 -28 -12 -42 -5 C -48 -2 -50 0 -52 1 C -48 4 -40 7 -28 10 C -10 14 10 13 24 9 C 32 7 40 6 44 4 C 46 3 46 1 46 -1 Z";
  const WED_FLIP = "M 0 0 C 4 6 2 15 -5 20 C -8 21 -9 18 -7 14 C -4 9 -4 4 -4 0 Z";
  const WED_HIND = "M 0 -1 C -6 -6 -12 -8 -16 -6 C -12 -2 -12 2 -16 6 C -12 8 -6 6 0 1 Z";
  function drawWeddell(f) {
    const s = f.s, sw = Math.sin(f.ph * 1.8);
    ctx.save(); ctx.translate(f.x, f.cy); ctx.scale(faceOf(f) * s / 100, s / 100); ctx.rotate(Math.sin(f.ph * 0.9) * 0.03);
    const body = sh("#4a525c"), dark = sh("#2e343c"), spot = sh("#a8b0b8"), belly = sh("#c8ccd0");
    ctx.save(); ctx.translate(-51, 1); ctx.rotate(sw * 0.3); fillWith(P(WED_HIND), dark); ctx.restore();
    ctx.save(); ctx.translate(14, 6); ctx.rotate(0.4 + sw * 0.2); fillWith(P(WED_FLIP), dark); ctx.restore();
    fillWith(P(WED_BODY), body);
    ctx.save(); ctx.clip(P(WED_BODY));
    ctx.fillStyle = dark; ctx.beginPath(); ctx.ellipse(-4, -12, 46, 6, -0.04, 0, TAU); ctx.fill();
    // the silvery blotches on its flanks
    ctx.fillStyle = spot; ctx.beginPath();
    for (const [x, y, rx, ry] of [[20, 2, 4, 2.4], [8, -4, 5, 2.6], [-6, 3, 4.6, 2.4], [-18, -3, 5, 2.4], [-30, 2, 4, 2], [-38, -1, 3, 1.6], [28, -4, 3, 1.8]]) { ctx.moveTo(x + rx, y); ctx.ellipse(x, y, rx, ry, 0.2, 0, TAU); }
    ctx.fill();
    ctx.fillStyle = belly; ctx.beginPath(); ctx.ellipse(0, 11, 44, 6, 0.04, 0, TAU); ctx.fill();
    ctx.restore();
    // a short muzzle that seems to smile, whiskers, and a calm dark eye
    ctx.strokeStyle = dark; ctx.lineWidth = 1.1; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(45, 2); ctx.quadraticCurveTo(42, 4.5, 38, 3); ctx.stroke();
    ctx.strokeStyle = belly; ctx.lineWidth = 0.6; ctx.beginPath();
    for (const a of [-0.3, 0, 0.3]) { ctx.moveTo(44, 0); ctx.lineTo(52, a * 8); }
    ctx.stroke();
    eye(36, -5.5, 2.1, "#101214");
    ctx.fillStyle = "#101214"; ctx.beginPath(); ctx.arc(45.5, -2, 1.1, 0, TAU); ctx.fill();
    ctx.save(); ctx.translate(18, 7); ctx.rotate(0.2 - sw * 0.25); fillWith(P(WED_FLIP), body); ctx.restore();
    ctx.restore();
  }
  // first a long look at the diver, then up to the ice to breathe (as the polar cod hide under a floe)
  function weddellReact(f, F, k) {
    if (f.look === undefined) f.look = 0;
    if (f.look > 0) {
      f.look -= k / 60; f.tx = f.x; f.vx = (f.vx || 0) * 0.9; f.dir = Math.sign(diver.x - f.x) || f.dir;
      if (f.look <= 0) { f.look = -1; f.hide = 0; }
      return;
    }
    if (f.look === 0 && near(f.x, f.cy, 200 * u) > 0) { f.look = 1.6; return; }
    if (f.look < 0) {
      // swims up to breathe for a while, then the look can happen again
      hideInIce(f, F, k);
      if (f.hide <= 0 && !f.floe && near(f.x, f.cy, 200 * u) <= 0) f.look = 0;
      else if (f.floe === null && f.hide === 0) { const fl = scene.floes || []; if (fl.length) { f.floe = fl.reduce((a, o) => Math.abs(o.x - f.x) < Math.abs(a.x - f.x) ? o : a, fl[0]); f.hide = 5; } }
    }
  }

  // ---- the table of the ninth round ------------------------------------------------------------------------
  const W9_FAUNA = {
    sheephead: { kind: "swim", size: [44, 54], band: [0.5, 0.8], speed: 0.45, draw: drawSheephead, react: curiousSheephead, thumb: 90, stream: true },
    remipede: { kind: "glide", size: [16, 20], lift: [16, 34], speed: 0.25, draw: drawRemipede, react: scootRemipede, thumb: 88, stream: true },
    yeticrab: { kind: "floor", size: [30, 36], draw: drawYetiCrab, move: moveYetiCrab, thumb: 78, stream: true },
    sargslug: { kind: "surface", size: [18, 22], speed: 0.04, draw: drawSargSlug, move: moveSargSlug, thumb: 76, stream: true },
    weddell: { kind: "swim", size: [84, 98], band: [0.25, 0.55], speed: 0.5, draw: drawWeddell, react: weddellReact, thumb: 104, stream: true },
  };
  Object.assign(FAUNA, W9_FAUNA);
  hookFauna(W9_FAUNA, {});
  // the nudibranch hangs a little under the surface, among the weed
  THUMBS.sargslug = () => {
    ctx.strokeStyle = "rgba(255,255,255,0.5)"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(0, 24); for (let x = 0; x <= TW; x += 6) ctx.lineTo(x, 24 + Math.sin(x * 0.15) * 1.5); ctx.stroke();
    drawSargSlug({ x: 60, cy: 50, dir: 1, s: 76, ph: 1.2 });
  };

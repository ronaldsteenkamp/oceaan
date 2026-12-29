  // ---- one wreck, a different ship in every water -------------------------------------------------------------
  // The wreck keeps one key, one size and one spot from the seed; only the ship differs. Warm waters keep the pirate
  // ship (drawPirateShip). The others are drawn in units of a thousandth of their length: bow to the right (+x), deck
  // around y = -160, the sand at about y = -45. Every ship keeps the hole at [130, -50], where the moray lives and the
  // bubbles rise, and a hook near [300, -230] for the ship's lantern.
  const wreckHere = g => SHIPS[g.look || water.name];
  const WRECK_HOLE = "M 58 -70 L 100 -102 L 132 -76 L 170 -96 L 204 -40 L 172 2 L 120 -14 L 80 12 Z";
  const inkP = (d, hex, extra = 0) => { ctx.fillStyle = sh(hex, extra); ctx.fill(P(d)); };
  const lineP = (d, hex, w, extra = 0) => { ctx.strokeStyle = sh(hex, extra); ctx.lineWidth = w; ctx.stroke(P(d)); };

  function drawWreck(g) {
    const ship = wreckHere(g);
    if (!ship) { drawPirateShip(g); return; }
    const y0 = g.y0 !== undefined ? g.y0 : sandY(g.x) + g.w * 0.05;
    if (!g.layered) drawWreckHull(g);
    ctx.save();
    ctx.translate(g.x, y0); ctx.scale(faceOf(g), 1); ctx.rotate(g.tilt);
    ctx.save(); ctx.scale(g.w / 1000, g.w / 1000); ctx.lineCap = "round"; ctx.lineJoin = "round";
    ship.moving(g);
    ctx.restore();
    drawWreckMoray(g, y0);
    ctx.restore();
  }
  // Everything on a ship that stands still. In the ocean it goes into the floor layer, once (see staticLayer).
  function drawWreckHull(g) {
    const y0 = g.y0 !== undefined ? g.y0 : sandY(g.x) + g.w * 0.05;
    ctx.save();
    ctx.translate(g.x, y0); ctx.scale(faceOf(g), 1); ctx.rotate(g.tilt); ctx.scale(g.w / 1000, g.w / 1000);
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    const ship = wreckHere(g);
    ship.still(g);
    if (scene.ground && scene.ground.some(o => o.wreck === g)) lanternHook(ship.deck);
    overgrow(ship.spots, 1, 92, g.tilt, g.look);
    ctx.restore();
  }
  // a little iron arm on the deck that holds the lantern
  const lanternHook = deck => lineP(`M 332 ${deck} L 332 -246 Q 330 -262 300 -258 L 300 -232`, "#2a2420", 7);
  // a strip of torn cloth or net, swaying at its free lower edge
  function rag(x0, y0, x1, y1, len, n, hex, alpha, extra = 0) {
    ctx.fillStyle = sh(hex, extra); ctx.globalAlpha *= alpha;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1);
    for (let i = 0; i <= n; i++) {
      const f = 1 - i / n, l = len * (i % 2 ? 0.72 : 1) * (i % 3 === 1 ? 0.8 : 1);
      ctx.lineTo(x0 + (x1 - x0) * f + Math.sin(t * 0.9 + i * 0.7) * 11, y0 + (y1 - y0) * f + l);
    }
    ctx.closePath(); ctx.fill(); ctx.globalAlpha /= alpha;
  }

  const TRAWLER = "M -470 130 L -478 -172 L -440 -178 C -240 -150 40 -148 230 -186 C 340 -208 430 -246 506 -292 C 500 -190 462 -20 396 130 Z";
  const POLAR = "M -430 130 C -470 40 -500 -90 -496 -214 L -380 -200 C -160 -166 140 -160 330 -186 C 420 -200 480 -222 530 -250 C 528 -130 470 40 380 130 Z";
  const STEAMER = "M -480 130 C -498 60 -508 -60 -506 -146 L -300 -134 C -60 -122 200 -124 380 -146 L 520 -176 C 506 -80 470 40 430 130 Z";
  const TJALK = "M -400 130 C -484 80 -508 -60 -486 -176 C -440 -168 -380 -146 -300 -132 C -100 -112 120 -112 290 -136 C 370 -148 430 -172 484 -198 C 520 -90 490 70 400 130 Z";
  const CARGO_AFT = "M -500 130 L -520 -210 L -470 -216 L -40 -206 L -62 -160 L -30 -128 L -70 -84 L -36 -40 L -66 10 L -40 130 Z";
  const CARGO_BOW = "M 26 130 L 48 40 L 14 -6 L 44 -52 L 12 -100 L 40 -146 L 20 -186 L 300 -196 L 330 -248 L 560 -270 C 540 -150 500 20 470 130 Z";

  const SHIPS = {
    // a North Sea beam trawler: blue steel, a high bow, the wheelhouse aft and a boom with the net still on it
    noordzee: {
      deck: -200,
      spots: [[-420, -178, 0.8], [-300, -158, 0.6], [60, -160, 0.9], [420, -240, 0.8], [-60, -330, 0.6]],
      still() {
        // boom, mast and stays behind the hull
        lineP("M 40 -150 L 40 -560 M 0 -470 L 80 -470", "#8f8a78", 20);
        lineP("M 40 -190 L 330 -440", "#8f8a78", 15);
        lineP("M 40 -545 L 330 -440 M 40 -550 Q 260 -400 492 -290 M 40 -550 Q -60 -430 -130 -390", "#3a3f42", 4);
        lineP("M -440 -178 L -420 -330 L -340 -330 L -322 -164 M -432 -240 L -330 -240", "#7c4a30", 15); // the gallows at the stern
        // wheelhouse with a flying bridge
        inkP("M -262 -150 L -256 -318 L -60 -318 L -44 -150 Z", "#d3cdbb");
        inkP("M -278 -318 L -276 -338 L -40 -338 L -34 -318 Z", "#8a3d2c");
        inkP("M -210 -338 L -206 -392 L -112 -392 L -100 -338 Z", "#bdb7a5");
        inkP("M -262 -150 L -260 -206 L -47 -206 L -44 -150 Z", "#a9a594");
        inkP("M -240 -296 L -240 -246 L -196 -246 L -196 -296 Z M -180 -296 L -180 -246 L -136 -246 L -136 -296 Z M -120 -296 L -120 -246 L -76 -246 L -74 -296 Z", "#10181c");
        lineP("M -226 -290 L -210 -262 L -222 -250 M -106 -292 L -92 -270", "#8fb0b4", 4);
        lineP("M -190 -200 L -190 -156 L -146 -156 L -146 -200 Z", "#7d7a6c", 6);
        // hull
        inkP(TRAWLER, "#2f5f86");
        ctx.save(); ctx.clip(P(TRAWLER));
        inkP("M -520 -62 C -200 -46 200 -56 520 -96 L 520 140 L -520 140 Z", "#8a3527");
        lineP("M -500 -156 C -240 -128 40 -126 230 -164 C 340 -186 430 -224 520 -276", "#e0dac8", 12);
        lineP("M -300 -150 L -300 120 M -110 -140 L -110 120 M 260 -190 L 250 120 M 380 -230 L 350 120", "#244a68", 4);
        inkP("M -400 -120 C -380 -90 -396 -40 -384 0 L -366 -10 C -372 -50 -360 -90 -372 -122 Z M -20 -128 C -4 -90 -18 -60 -6 -20 L 14 -30 C 6 -70 20 -100 8 -130 Z M 320 -190 C 336 -140 316 -110 326 -60 L 346 -72 C 340 -110 356 -150 346 -200 Z", "#a55a34");
        inkP(WRECK_HOLE, "#0b0f12");
        ctx.restore();
        lineP("M 372 -226 L 374 -262 M 420 -246 L 424 -284 M 468 -270 L 474 -308 M 374 -262 L 424 -284 L 474 -308", "#cfc9b6", 6);
      },
      moving() {
        // the net hangs from the tip of the boom, with orange floats along its edge
        rag(130, -270, 326, -438, 170, 8, "#4f7d6c", 0.55);
        ctx.strokeStyle = sh("#7fae9a"); ctx.lineWidth = 3; ctx.beginPath();
        for (let i = 0; i < 7; i++) { const x = 146 + i * 28, y = -284 - i * 24; ctx.moveTo(x, y); ctx.lineTo(x + 6 + Math.sin(t * 0.9 + (8 - i) * 0.7) * 10, y + 118); }
        for (let j = 1; j < 4; j++) { ctx.moveTo(134, -272 + j * 34); ctx.quadraticCurveTo(230 + Math.sin(t * 0.9) * 5, -346 + j * 34, 322, -436 + j * 34); }
        ctx.stroke();
        ctx.fillStyle = sh("#e8803a");
        for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(150 + i * 34, -290 - i * 29, 11, 0, TAU); ctx.fill(); }
      },
    },
    // a polar ship from the days of the great expeditions: a black round hull, three masts and a thin funnel, caught in ice
    ijszee: {
      deck: -180,
      spots: [[-440, -206, 0.7], [-180, -172, 0.7], [160, -166, 0.6], [440, -204, 0.8]],
      still() {
        lineP("M -300 -170 L -312 -470 M 20 -160 L 20 -620 M 290 -170 L 306 -400 L 300 -418 L 314 -440", "#5a4633", 19);
        lineP("M -70 -500 L 112 -520 M -46 -390 L 90 -400 M -392 -420 L -226 -436 M 226 -372 L 372 -352", "#4c3a2a", 11); // yards
        lineP("M 20 -610 Q 240 -420 520 -250 M 20 -610 Q -150 -500 -306 -466 Q -400 -340 -482 -214 M 20 -610 L -60 -170 M 20 -610 L 104 -166 M 306 -400 L 372 -196", "#3a3029", 4);
        inkP("M -4 -540 L 44 -540 L 38 -596 L 2 -596 Z", "#7a5c3c"); // the crow's nest
        inkP("M -190 -170 L -196 -350 L -128 -350 L -122 -170 Z", "#c39a4c"); inkP("M -196 -350 L -198 -382 L -126 -382 L -128 -350 Z", "#26262a"); // funnel
        inkP("M -420 -200 L -416 -262 L -246 -254 L -240 -180 Z", "#8a6a48"); inkP("M -430 -262 L -428 -276 L -236 -268 L -234 -252 Z", "#5a4633");
        inkP("M -396 -246 L -396 -218 L -364 -216 L -364 -244 Z M -340 -243 L -340 -214 L -308 -212 L -308 -241 Z", "#12181c");
        inkP(POLAR, "#34353b");
        ctx.save(); ctx.clip(P(POLAR));
        lineP("M -520 -184 C -200 -132 140 -130 330 -156 C 420 -170 480 -192 540 -222", "#d9d2bd", 11);
        lineP("M -520 -120 C -200 -84 180 -84 520 -150 M -520 -66 C -200 -34 180 -34 500 -90 M -480 -10 C -200 14 180 14 480 -30", "#23242a", 5);
        inkP("M 420 -210 L 560 -260 L 520 60 L 400 130 Z", "#5d6068"); // the iron plates against the ice
        inkP(WRECK_HOLE, "#0a0c10");
        lineP("M 92 -92 L 86 -4 M 128 -78 L 122 -16 M 168 -90 L 164 -4", "#6a5238", 9); // bare ribs in the hole
        ctx.restore();
        // ice on the deck, on the yards and against the bow
        inkP("M 60 -160 L 84 -206 L 130 -222 L 172 -200 L 214 -212 L 250 -172 Z M -40 -166 L -20 -190 L 24 -186 L 40 -162 Z", "#dfeef4", -0.1);
        inkP("M 84 -206 L 130 -222 L 124 -160 L 60 -160 Z M 172 -200 L 214 -212 L 206 -168 L 168 -166 Z", "#b9d6e4", -0.1);
        inkP("M -70 -496 L 112 -516 L 104 -500 L 98 -470 L 90 -500 L 66 -496 L 58 -452 L 48 -494 L 0 -490 L -8 -458 L -18 -489 L -44 -487 L -52 -464 L -60 -486 Z M -392 -416 L -226 -432 L -236 -416 L -244 -386 L -254 -414 L -300 -410 L -308 -374 L -318 -408 L -350 -405 L -358 -382 L -366 -404 Z", "#dfeef4", -0.1);
        inkP("M 470 -60 L 520 -120 L 590 -104 L 630 -40 L 620 60 L 440 60 Z", "#c7e0ec", -0.1); inkP("M 470 -60 L 520 -120 L 540 -50 L 520 60 L 440 60 Z", "#eaf5f9", -0.1);
      },
      moving() { rag(-34, -388, 84, -398, 120, 7, "#d5cdb8", 0.75, 0.05); rag(-376, -418, -300, -426, 96, 5, "#d5cdb8", 0.7, 0.05); },
    },
    // a steel freighter in the deep sea, broken in two, with rust hanging down like icicles
    diepzee: {
      deck: -198,
      spots: [[-480, -214, 0.8], [-150, -212, 0.8], [90, -192, 0.7], [250, -196, 0.9], [500, -266, 0.7]],
      still() {
        // the bridge, three decks high, and the funnel
        inkP("M -440 -210 L -440 -440 L -216 -440 L -196 -208 Z", "#a39a88"); inkP("M -462 -440 L -462 -462 L -186 -462 L -194 -440 Z M -452 -356 L -452 -368 L -192 -368 L -194 -356 Z M -452 -282 L -452 -294 L -186 -294 L -188 -282 Z", "#7a6e5e");
        inkP("M -412 -424 L -412 -386 L -240 -386 L -240 -424 Z", "#10181e");
        lineP("M -368 -424 L -368 -386 M -326 -424 L -326 -386 M -284 -424 L -284 -386", "#a39a88", 7);
        ctx.fillStyle = sh("#10181e"); for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(-416 + i * 37, -326 + r * 76, 10, 0, TAU); ctx.fill(); }
        inkP("M -386 -462 L -392 -560 L -306 -566 L -300 -462 Z", "#8c3a2a"); inkP("M -390 -528 L -392 -560 L -306 -566 L -304 -532 Z", "#23262a");
        // kingposts and a fallen derrick
        lineP("M -110 -206 L -110 -430 M -140 -430 L -80 -430 M 250 -196 L 262 -400 M 232 -402 L 292 -398", "#7a5a44", 18);
        lineP("M -110 -230 L -20 -372 M 252 -220 L 96 -300", "#7a5a44", 12); lineP("M -110 -426 L -20 -372 M 262 -398 L 96 -300", "#3a3432", 4);
        inkP("M 80 -190 L 84 -214 L 206 -218 L 210 -194 Z", "#6d655a");
        lineP("M 360 -254 L 362 -290 M 430 -260 L 434 -298 M 500 -266 L 506 -304 M 362 -290 L 434 -298 L 550 -306", "#8a8070", 7);
        for (const [hull, x] of [[CARGO_AFT, -500], [CARGO_BOW, 0]]) {
          inkP(hull, "#4a5058");
          ctx.save(); ctx.clip(P(hull));
          inkP("M -540 -76 L 580 -110 L 580 140 L -540 140 Z", "#7c3428");
          lineP("M -540 -172 L 0 -166 M 0 -152 L 340 -160 L 580 -232", "#353a41", 5);
          ctx.fillStyle = sh("#a85c34");
          for (let i = 0; i < 12; i++) { const rx = x + 20 + i * 43, top = -216 + (i % 3) * 22; ctx.beginPath(); ctx.moveTo(rx, top); ctx.lineTo(rx + 17, top); ctx.lineTo(rx + 8 + i % 2 * 4, top + 70 + (i * 37) % 80); ctx.fill(); }
          if (x === 0) inkP(WRECK_HOLE, "#090c10");
          ctx.restore();
        }
        // torn plates and bent frames where she broke
        lineP("M -44 -186 L 4 -176 M -62 -120 L -18 -112 M -46 -62 L -8 -70 M 20 -130 L -14 -140 M 20 -30 L -22 -20", "#2b2e34", 10);
        inkP("M 440 -214 L 462 -222 L 470 -180 L 492 -186 L 478 -150 L 440 -146 L 420 -172 L 444 -174 Z", "#23262a"); // the anchor in its pipe
      },
      moving() {
        // rusticles sway a little under the rail
        ctx.fillStyle = sh("#c0713a"); ctx.beginPath();
        for (let i = 0; i < 9; i++) { const x = i < 6 ? -470 + i * 78 : 60 + (i - 6) * 90, y = i < 6 ? -208 : -190, l = 46 + (i * 29) % 40; ctx.moveTo(x - 7, y); ctx.lineTo(x + 7, y); ctx.lineTo(x + Math.sin(t * 0.7 + i) * 5, y + l); }
        ctx.fill();
      },
    },
    // a paddle steamer in the kelp: the wheel box has rotted away, the iron wheel still stands
    kelpwoud: {
      deck: -140,
      spots: [[-440, -142, 0.8], [-300, -262, 0.6], [240, -134, 0.7], [430, -154, 0.8], [-90, -318, 0.6]],
      still() {
        lineP("M 390 -150 L 402 -480 M 402 -470 Q 460 -320 516 -180 M 402 -470 Q 320 -330 250 -268 M -420 -148 L -430 -330", "#5a4532", 13);
        // deckhouse with a balustrade and arched windows
        inkP("M -400 -136 L -396 -252 L 262 -262 L 266 -130 Z", "#d6cfba"); inkP("M -424 -252 L -422 -272 L 286 -284 L 288 -262 Z", "#8a5a3c");
        ctx.fillStyle = sh("#141b1c");
        for (let i = 0; i < 9; i++) { const x = -366 + i * 70; if (i === 3 || i === 4) continue; ctx.beginPath(); ctx.moveTo(x, -158); ctx.lineTo(x, -212); ctx.arc(x + 16, -212, 16, Math.PI, TAU); ctx.lineTo(x + 32, -158); ctx.fill(); }
        inkP("M 100 -282 L 104 -346 L 220 -348 L 224 -284 Z", "#bdb59f"); inkP("M 118 -330 L 118 -300 L 150 -300 L 150 -330 Z M 170 -331 L 170 -300 L 204 -300 L 204 -331 Z", "#141b1c");
        // one funnel stands, the other has broken off; the engine's walking beam between them
        inkP("M -262 -270 L -258 -540 L -190 -540 L -186 -272 Z", "#33302f"); inkP("M -270 -540 L -276 -566 L -174 -566 L -180 -540 Z", "#55504c"); inkP("M -259 -470 L -259 -500 L -190 -500 L -190 -470 Z", "#a5452f");
        inkP("M 20 -278 L 22 -372 L 40 -352 L 56 -384 L 76 -360 L 88 -374 L 90 -280 Z", "#33302f");
        lineP("M -130 -270 L -90 -410 L -50 -274", "#5a4532", 14); inkP("M -190 -384 L -92 -440 L 14 -430 L -88 -384 Z", "#6a5a48");
        inkP(STEAMER, "#e0d8c2");
        ctx.save(); ctx.clip(P(STEAMER));
        inkP("M -520 -66 C -200 -50 200 -52 540 -84 L 540 140 L -520 140 Z", "#7a4632");
        lineP("M -520 -112 C -200 -96 200 -96 540 -134", "#5f7f6c", 12); lineP("M -520 -20 C -200 -6 200 -8 540 -30", "#5e3426", 5);
        inkP(WRECK_HOLE, "#0d0b0a");
        lineP("M 92 -92 L 86 -4 M 168 -90 L 164 -4", "#8a7a62", 8);
        ctx.restore();
        // the paddle wheel with its arched box
        ctx.save(); ctx.translate(-90, -110);
        lineP("M -176 0 A 176 176 0 0 1 176 0", "#8a5a3c", 20); lineP("M -150 -92 L -126 -78 M -88 -152 L -74 -128 M 0 -176 L 0 -148 M 88 -152 L 74 -128 M 150 -92 L 126 -78", "#8a5a3c", 10);
        ctx.strokeStyle = sh("#3a302c"); ctx.lineWidth = 9;
        for (const r of [140, 92]) { ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke(); }
        ctx.lineWidth = 7; ctx.beginPath(); for (let i = 0; i < 12; i++) { const a = i * TAU / 12; ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 140, Math.sin(a) * 140); } ctx.stroke();
        ctx.strokeStyle = sh("#94623e"); ctx.lineWidth = 15; ctx.beginPath();
        for (let i = 0; i < 12; i++) { if (i === 8) continue; const a = i * TAU / 12, c = Math.cos(a), s = Math.sin(a); ctx.moveTo(c * 140 - s * 20, s * 140 + c * 20); ctx.lineTo(c * 140 + s * 20, s * 140 - c * 20); }
        ctx.stroke();
        ctx.fillStyle = sh("#3a302c"); ctx.beginPath(); ctx.arc(0, 0, 24, 0, TAU); ctx.fill();
        ctx.restore();
      },
      moving() { rag(404, -462, 470, -448, 52, 4, "#b0543c", 0.85); },
    },
    // a Dutch tjalk on the mud: round bow and stern, a leeboard on her side and a tanned sail
    wadden: {
      deck: -132,
      spots: [[-440, -170, 0.7], [-130, -126, 0.7], [240, -134, 0.8], [440, -186, 0.7]],
      still() {
        lineP("M 120 -120 L 132 -600", "#8a6a42", 20); lineP("M 128 -190 L -330 -262", "#8a6a42", 14); lineP("M 132 -470 L -120 -560", "#8a6a42", 12); // mast, boom and gaff
        lineP("M 132 -590 Q 300 -400 482 -200 M 132 -590 Q 40 -380 30 -120 M -330 -262 L -120 -560", "#3f352b", 4);
        inkP("M 118 -600 L 146 -600 L 142 -622 L 122 -622 Z", "#b8452f");
        inkP("M -270 -130 L -262 -186 L 60 -178 L 72 -116 Z", "#7c5a3a"); inkP("M -276 -186 L -270 -200 L 66 -192 L 68 -176 Z", "#4f7a5c"); // the hatch
        inkP("M -486 -176 L -560 -190 L -556 90 L -470 90 Z", "#5f4530"); lineP("M -546 -190 L -400 -214", "#8a6a42", 13); // rudder and tiller
        inkP(TJALK, "#5a4431");
        ctx.save(); ctx.clip(P(TJALK));
        lineP("M -500 -168 C -440 -150 -380 -128 -300 -116 C -100 -96 120 -96 290 -120 C 370 -132 430 -156 500 -186", "#4f7a5c", 24);
        lineP("M -500 -142 C -440 -126 -380 -104 -300 -92 C -100 -74 120 -74 290 -98 C 370 -110 430 -134 510 -164", "#d9d0b4", 8);
        lineP("M -520 -90 C -300 -44 280 -44 520 -110 M -500 -40 C -300 0 280 0 510 -56", "#3c2c20", 5);
        inkP(WRECK_HOLE, "#0d0a08");
        lineP("M 94 -92 L 88 -4 M 166 -90 L 162 -4", "#7c5a3a", 8);
        ctx.restore();
        // the leeboard, as big as a door, still hangs from its bolt
        inkP("M -96 -128 C -60 -130 -50 -112 -62 -84 C -90 -20 -130 60 -180 110 L -330 70 C -290 10 -190 -90 -130 -122 Z", "#7a5a3c");
        lineP("M -88 -116 C -120 -40 -170 30 -220 90 M -104 -118 C -150 -60 -220 10 -276 74", "#4f3a28", 5); ctx.fillStyle = sh("#2b2520"); ctx.beginPath(); ctx.arc(-84, -112, 11, 0, TAU); ctx.fill();
      },
      moving() { // what is left of the sail, between gaff and boom
        const s = Math.sin(t * 0.8) * 8;
        ctx.fillStyle = sh("#9c4a30"); ctx.globalAlpha *= 0.9;
        ctx.beginPath(); ctx.moveTo(126, -468); ctx.lineTo(-100, -548); ctx.lineTo(-128 + s, -470); ctx.lineTo(-86 + s, -440); ctx.lineTo(-120 + s, -372); ctx.lineTo(-40 + s, -392); ctx.lineTo(-24 + s, -310); ctx.lineTo(30, -352); ctx.lineTo(60, -262); ctx.lineTo(121, -300); ctx.closePath(); ctx.fill();
        ctx.globalAlpha /= 0.9; ctx.strokeStyle = sh("#7c3824"); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(124, -400); ctx.lineTo(-116 + s, -456); ctx.moveTo(122, -340); ctx.lineTo(-90 + s, -392); ctx.stroke();
      },
    },
  };

  // ---- what grows on old things ---------------------------------------------------------------------------------
  // Anchors, wheels, wrecks and temples are overgrown with what lives in this water. A spot is [x, y, size, angle]: the
  // angle is where "up" points (0 is straight up). Every growth is drawn in units of 100, growing towards -y; i picks the
  // variant. Nothing here moves or rolls dice, so it can go into the floor layer, and none of it counts for the logbook.
  const dots = (list, r) => { ctx.beginPath(); for (const [x, y] of list) { ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, TAU); } ctx.fill(); };
  const musselClump = () => {
    [[-34, -6, -0.5], [-10, -10, -0.1], [16, -8, 0.3], [38, -4, 0.7], [-22, -30, -0.3], [4, -34, 0.1], [26, -26, 0.5]].forEach(([x, y, a], i) => {
      ctx.fillStyle = sh(i % 2 ? "#33405c" : "#26304a"); ctx.beginPath(); ctx.ellipse(x, y, 13, 25, a, 0, TAU); ctx.fill();
      ctx.fillStyle = sh("#6f7fa0"); ctx.beginPath(); ctx.ellipse(x - 4, y - 7, 3, 10, a, 0, TAU); ctx.fill();
    });
  };
  const barnacles = (hex = "#d9d2bd") => {
    ctx.fillStyle = sh(hex); ctx.beginPath();
    for (const [x, y, r] of [[-36, 0, 15], [-6, -4, 20], [28, 0, 16], [10, -26, 13], [-24, -24, 12]]) { ctx.moveTo(x - r, y + r * 0.6); ctx.lineTo(x - r * 0.45, y - r * 0.8); ctx.lineTo(x + r * 0.45, y - r * 0.8); ctx.lineTo(x + r, y + r * 0.6); }
    ctx.fill(); ctx.fillStyle = sh("#5a5446"); dots([[-36, -10], [-6, -17], [28, -11], [10, -34], [-24, -32]], 5);
  };
  // a tuft of blades or strands, each [reach, height]
  const strands = (hex, w, list) => { ctx.strokeStyle = sh(hex); ctx.lineWidth = w; ctx.beginPath(); for (const [x, y] of list) { ctx.moveTo(x * 0.15, 4); ctx.quadraticCurveTo(x * 0.1, y * 0.6, x, y); } ctx.stroke(); };
  const GROWTH = {
    rif: [
      () => { lineP("M 0 6 L 0 -40 L -30 -86 M 0 -40 L 26 -98 M -14 -62 L -44 -70 M 14 -70 L 46 -78", "#e87a6a", 13); },
      () => { inkP("M -8 6 L -14 -30 C -60 -34 -80 -46 -84 -58 C -40 -50 40 -50 84 -58 C 78 -44 58 -34 14 -30 L 8 6 Z", "#4fb0a4"); },
      () => { inkP("M -34 6 L -40 -66 L -16 -68 L -12 6 Z M -10 6 L -12 -98 L 14 -98 L 14 6 Z M 16 6 L 24 -58 L 46 -54 L 36 6 Z", "#d9a83e"); ctx.fillStyle = sh("#7a5a1e"); for (const [x, y] of [[-28, -66], [1, -98], [35, -56]]) { ctx.beginPath(); ctx.ellipse(x, y, 10, 4, 0, 0, TAU); ctx.fill(); } },
    ],
    lagune: [
      () => strands("#4f9a52", 9, [[-40, -84], [-16, -110], [12, -98], [38, -74]]),
      () => { inkP("M -46 6 C -52 -40 -20 -56 0 -54 C 26 -56 52 -36 46 6 Z", "#d58ad0"); ctx.fillStyle = sh("#a35fa0"); dots([[-20, -26], [2, -38], [24, -20], [0, -10]], 6); },
      () => { inkP("M -28 6 L -34 -58 L -8 -60 L -6 6 Z M 0 6 L 2 -84 L 28 -82 L 24 6 Z", "#f0a04a"); },
    ],
    noordzee: [
      () => { ctx.strokeStyle = sh("#e9a25e"); ctx.lineWidth = 22; ctx.beginPath(); for (const [x, y] of [[-34, -44], [-8, -72], [20, -60], [40, -34]]) { ctx.moveTo(x * 0.4, 0); ctx.lineTo(x, y); } ctx.stroke(); }, // dead man's fingers
      musselClump,
      () => { inkP("M -14 6 L -18 -52 L 18 -52 L 14 6 Z", "#efe6d2"); ctx.fillStyle = sh("#f7f1e2"); dots([[-30, -58], [-12, -70], [10, -72], [30, -58], [0, -56]], 16); }, // a plumose anemone
    ],
    kelpwoud: [
      () => { strands("#8a8a34", 9, [[-46, -120], [-6, -150], [40, -112]]); ctx.fillStyle = sh("#b5a84a"); dots([[-32, -84], [-4, -104], [28, -78]], 9); },
      () => { ctx.fillStyle = sh("#c9668e"); dots([[-32, -4], [-8, -16], [20, -10], [40, 0], [6, -34]], 20); },
      () => { inkP("M -50 6 C -60 -30 -30 -44 0 -42 C 34 -46 58 -26 50 6 Z", "#c8602e"); ctx.fillStyle = sh("#e89a5a"); dots([[-26, -18], [0, -28], [24, -16]], 6); },
    ],
    ijszee: [
      () => { lineP("M 0 6 L 0 -36 M 0 -20 L -26 -48 M 0 -22 L 26 -50", "#e6b8c0", 14); ctx.fillStyle = sh("#f0a0b4"); dots([[-28, -54], [0, -48], [28, -56], [-12, -72], [14, -74]], 17); }, // soft coral
      () => { inkP("M -50 6 L -40 -46 L -24 -8 L -10 -92 L 8 -12 L 26 -64 L 36 -6 L 52 -30 L 52 6 Z", "#dcedf4", -0.12); inkP("M -10 -92 L 8 -12 L 0 6 L -14 6 Z", "#b5d3e2", -0.12); }, // anchor ice
      () => barnacles("#e2dccb"),
    ],
    mangrove: [
      () => { for (const [x, y, a] of [[-30, -8, -0.6], [2, -20, 0.1], [32, -6, 0.6], [-10, -44, -0.2]]) { ctx.fillStyle = sh("#8d8672"); ctx.beginPath(); ctx.ellipse(x, y, 17, 27, a, 0, TAU); ctx.fill(); ctx.fillStyle = sh("#c5bda2"); ctx.beginPath(); ctx.ellipse(x + 3, y + 3, 9, 17, a, 0, TAU); ctx.fill(); } }, // oysters
      () => strands("#7a9a3e", 10, [[-44, -56], [-20, -82], [8, -74], [36, -60]]),
      () => { inkP("M -34 6 C -46 -50 -14 -66 0 -60 C 24 -66 44 -40 34 6 Z", "#c25a3c"); },
    ],
    grot: [
      () => { inkP("M -56 2 C -40 -18 40 -18 56 2 C 48 8 38 10 34 44 C 28 12 18 14 12 84 C 4 14 -8 12 -16 58 C -24 12 -34 12 -38 30 C -42 10 -50 8 -56 2 Z", "#c9c2ae"); }, // dripstone, hanging down
      () => { ctx.fillStyle = sh("#d8d0b8"); dots([[-34, 0], [-12, -10], [12, -8], [36, 0]], 18); ctx.fillStyle = sh("#a39a84"); dots([[-12, -14], [14, -12]], 6); },
      () => { lineP("M -20 6 Q -34 -30 -20 -58 M 2 6 Q 12 -40 2 -78 M 22 6 Q 34 -20 28 -46", "#e8e2d2", 9); ctx.fillStyle = sh("#e07a5e"); dots([[-20, -62], [2, -84], [28, -50]], 11); }, // tube worms
    ],
    sargasso: [
      () => { strands("#a88a2e", 9, [[-50, -46], [-14, -76], [22, -66], [54, -36]]); ctx.fillStyle = sh("#d9b84a"); dots([[-38, -52], [-12, -50], [16, -76], [40, -46], [0, -26]], 9); },
      () => barnacles(),
      () => { inkP("M -46 6 C -44 -20 -30 -18 -26 -44 C -8 -26 0 -34 8 -60 C 18 -30 34 -34 46 6 Z", "#b79a38"); },
    ],
    wadden: [
      musselClump,
      () => { ctx.strokeStyle = sh("#6a6a2c"); ctx.lineWidth = 13; ctx.beginPath(); for (const [x, y] of [[-46, -60], [-10, -90], [36, -66]]) { ctx.moveTo(0, 6); ctx.quadraticCurveTo(x * 0.2, y * 0.6, x, y); ctx.moveTo(x * 0.45, y * 0.6); ctx.lineTo(x * 0.45 + 22, y * 0.8); } ctx.stroke(); ctx.fillStyle = sh("#a39a48"); dots([[-34, -48], [-8, -66], [28, -52]], 9); }, // bladder wrack
      () => barnacles(),
    ],
    diepzee: [
      () => { lineP("M 0 6 Q -8 -50 4 -92", "#d8cfe0", 8); lineP("M 4 -92 Q -34 -96 -40 -130 M 4 -92 Q -8 -120 -10 -142 M 4 -92 Q 22 -116 26 -140 M 4 -92 Q 40 -92 50 -122", "#efe4f2", 7); }, // a sea lily
      () => { inkP("M -24 6 L -38 -70 L 38 -70 L 24 6 Z", "#cfdcdc"); lineP("M -30 -40 L 30 -40 M -27 -16 L 27 -16 M -10 0 L -16 -66 M 10 0 L 16 -66", "#8fa4a8", 5); }, // a glass sponge
      () => { ctx.fillStyle = sh("#e8dcd4"); dots([[-30, -8], [-4, -16], [24, -8]], 17); ctx.fillStyle = sh("#c98a8a"); dots([[-30, -12], [-4, -20], [24, -12]], 7); },
    ],
  };
  // k: how long a spot's unit is, size: how high a growth of size 1 gets, tilt: how crooked the thing itself stands
  function overgrow(spots, k, size, tilt = 0, look) {
    const kinds = GROWTH[look || water.name];
    if (!kinds) return;
    spots.forEach(([x, y, z, a], i) => {
      ctx.save();
      // unless a spot says which way it grows, things grow upright, however crooked the thing underneath stands
      ctx.translate(x * k, y * k); ctx.rotate(a === undefined ? -tilt : a);
      ctx.scale(z * size / 100, z * size / 100);
      ctx.lineCap = "round"; ctx.lineJoin = "round";
      kinds[i % kinds.length]();
      ctx.restore();
    });
  }
  // on the ring, both ends of the stock, the shank and the arms, for an anchor 1 high
  const ANCHOR_SPOTS = [[-0.3, -0.89, 1], [0.02, -0.4, 0.8], [0.3, -0.89, 0.8], [-0.3, -0.15, 1], [0.31, -0.16, 0.8], [0.02, -0.7, 0.5]];
  // round the rim of a wheel, each growing outwards and turning along, and a clump at its foot that stays put
  function overgrowWheel(g, s) {
    overgrow([0.5, 2.1, 3.6, 5.2].map((a, i) => { const b = g.spin + a; return [Math.cos(b) * 0.62, Math.sin(b) * 0.62, i % 2 ? 0.8 : 1, b + Math.PI / 2]; }), s, s * 0.42, 0, g.look);
  }

  // ---- Atlantis: what still sticks out of the sand of a drowned city ---------------------------------------------
  // s is the size from the seed. The whole ruin is about 5 s wide and 3.4 s high; everything reaches well below the sand,
  // so the floor itself decides how deep it lies buried. It is drawn before the other finds, so those stand in front.
  const RUIN_W = 2.5, RUIN_H = 3.4;
  function drawStatue(g) {
    const s = g.s, stone = "#a8a493", shade = "#6f6c5f", light = "#c4bfac", gold = "#d0a63e", far = 0.3;
    const at = (dx, turn, fn) => { // a piece on the floor, dx s in front of (or behind) the middle; nothing hangs over an abyss
      const x = g.x + g.dir * dx * s;
      if (scene.floorR > scene.floorL && (x < scene.floorL || x > scene.floorR)) return;
      ctx.save(); ctx.translate(x, sandY(x) + 6 * u); ctx.scale(faceOf(g) * s / 100, s / 100); ctx.rotate(turn); fn(); ctx.restore();
    };
    ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round";
    // far away: a row of columns that once carried a roof, and the broken drum of a round temple
    at(-1.1, 0.03, () => {
      inkP("M -84 30 L -84 -176 C -80 -232 -40 -262 -12 -262 L -4 -240 L 14 -252 L 22 -214 L 48 -222 C 66 -204 74 -190 76 -170 L 76 30 Z", stone, far);
      ctx.fillStyle = sh("#4d5650", far); for (const x of [-60, -22, 16, 50]) { ctx.beginPath(); ctx.moveTo(x, 30); ctx.lineTo(x, -110); ctx.arc(x + 11, -110, 11, Math.PI, TAU); ctx.lineTo(x + 22, 30); ctx.fill(); }
      inkP("M -92 -156 L 84 -156 L 84 -172 L -92 -172 Z", light, far);
    });
    [[-0.2, 214], [2.2, 118]].forEach(([dx, h], i) => at(dx, i ? -0.06 : 0.02, () => {
      ctx.fillStyle = sh(stone, far); ctx.beginPath(); ctx.moveTo(-13, 30); ctx.lineTo(-11, -h); ctx.lineTo(-2, -h - 14); ctx.lineTo(4, -h - 2); ctx.lineTo(11, -h - 9); ctx.lineTo(13, 30); ctx.fill();
    }));
    // the front of the great temple, sunk on one side
    at(1.08, 0.055, () => {
      ctx.fillStyle = sh("#39423f", 0.15); ctx.fillRect(-104, -216, 164, 250); // the dark inside
      ctx.fillStyle = sh("#2b3331", 0.1); ctx.beginPath(); ctx.moveTo(-28, 30); ctx.lineTo(-28, -118); ctx.arc(0, -118, 28, Math.PI, TAU); ctx.lineTo(28, 30); ctx.fill();
      for (const [x, h] of [[-104, 0], [-44, 0], [44, 0], [104, 92]]) {
        ctx.fillStyle = sh(stone); ctx.beginPath(); ctx.moveTo(x - 17, 30); ctx.lineTo(x - 14, -214 + h);
        if (h) { ctx.lineTo(x - 5, -228 + h); ctx.lineTo(x + 2, -212 + h); ctx.lineTo(x + 9, -224 + h); }
        ctx.lineTo(x + 14, -214 + h); ctx.lineTo(x + 17, 30); ctx.fill();
        ctx.fillStyle = sh(light); ctx.fillRect(x - 13, -208 + h, 6, 240 - h);
        if (!h) { ctx.fillRect(x - 21, -222, 42, 10); }
        ctx.strokeStyle = sh(shade); ctx.lineWidth = 2; ctx.beginPath(); for (const f of [1, 8]) { ctx.moveTo(x + f, -204 + h); ctx.lineTo(x + f, 20); } ctx.stroke();
      }
      inkP("M -132 -222 L 74 -222 L 80 -236 L 70 -248 L -132 -248 Z", stone); inkP("M -132 -222 L 74 -222 L 76 -228 L -132 -228 Z", shade);
      inkP("M -138 -248 L -8 -322 L 8 -314 L 18 -300 L 34 -306 L 44 -282 L 64 -276 L 70 -248 Z", stone); inkP("M -108 -254 L -8 -310 L 8 -302 L 24 -288 L 40 -254 Z", shade);
      ctx.fillStyle = sh(gold, -0.05); ctx.beginPath(); ctx.arc(-26, -272, 15, 0, TAU); ctx.fill(); // the sun disc
      ctx.strokeStyle = sh(gold, -0.05); ctx.lineWidth = 4; ctx.beginPath(); for (let i = 0; i < 9; i++) { const a = Math.PI + i * Math.PI / 8; ctx.moveTo(-26 + Math.cos(a) * 19, -272 + Math.sin(a) * 19); ctx.lineTo(-26 + Math.cos(a) * 25, -272 + Math.sin(a) * 25); } ctx.stroke();
      // the steps, with a band of tiles that kept its colours
      ctx.fillStyle = sh(shade); ctx.fillRect(-140, -22, 280, 60); ctx.fillStyle = sh(stone); ctx.fillRect(-132, -36, 264, 14); ctx.fillStyle = sh(light); ctx.fillRect(-140, -22, 280, 4);
      ["#2f6fb0", "#d9a441", "#b45a3c", "#e8e2d0"].forEach((c, j) => { ctx.fillStyle = sh(c, 0.08); for (let i = j; i < 22; i += 4) ctx.fillRect(-130 + i * 12, -34, 10, 10); });
    });
    // a stone hand that still holds up its trident
    at(-1.95, -0.16, () => {
      lineP("M 0 40 L 0 -196", gold, 8, -0.05); lineP("M -24 -232 L -24 -200 Q -22 -186 0 -186 Q 22 -186 24 -200 L 24 -232 M 0 -196 L 0 -244", gold, 7, -0.05);
      inkP("M -32 -224 L -24 -248 L -16 -224 Z M -8 -236 L 0 -262 L 8 -236 Z M 16 -224 L 24 -248 L 32 -224 Z", gold, -0.05);
      inkP("M -24 40 L -21 -58 C -30 -72 -30 -96 -18 -104 L 18 -106 C 30 -98 28 -70 22 -56 L 27 40 Z", stone);
      lineP("M -19 -92 L 21 -94 M -21 -80 L 22 -82 M -20 -68 L 20 -70", shade, 3); inkP("M -28 -30 L 28 -32 L 28 -20 L -28 -18 Z", light);
    });
    // the head of the giant it belonged to, in the sand up to the mouth
    at(-0.68, -0.2, () => {
      inkP("M -86 50 C -106 -60 -92 -150 -16 -160 C 34 -164 62 -140 66 -108 L 72 -84 L 96 -50 L 74 -42 L 80 -26 L 70 -18 L 76 -2 C 74 20 60 36 40 50 Z", stone);
      inkP("M -86 50 C -106 -60 -92 -150 -16 -160 C -58 -140 -66 -70 -34 50 Z", shade); // hair in the shadow
      inkP("M -92 -112 L -108 -166 L -74 -146 L -62 -190 L -34 -158 L -6 -200 L 14 -162 L 48 -186 L 50 -142 L 66 -110 C 30 -138 -40 -142 -92 -112 Z", light); // the crown
      ctx.fillStyle = sh("#3f7fa0", 0.05); for (const [x, y] of [[-66, -138], [-14, -152], [38, -140]]) { ctx.beginPath(); ctx.ellipse(x, y, 7, 9, 0, 0, TAU); ctx.fill(); }
      lineP("M 28 -92 Q 48 -104 66 -92 M 34 -76 Q 48 -68 60 -76", shade, 6); inkP("M 34 -78 Q 48 -90 62 -78 Q 48 -68 34 -78 Z", light);
      lineP("M -18 -84 Q -36 -62 -20 -42 M 46 -20 L 72 -18 M -46 -120 L -28 -88 L -40 -58 L -26 -30", "#5d5b50", 4);
      ctx.fillStyle = sh(shade); for (const [x, y] of [[44, 8], [22, 14], [58, 20], [2, 6], [-16, 18]]) { ctx.beginPath(); ctx.arc(x, y, 15, 0, TAU); ctx.fill(); } // curls of the beard
    });
    // a fallen column in front
    at(2.15, 0.12, () => {
      inkP("M -44 -26 L 34 -26 L 34 16 L -44 16 Z", stone); inkP("M -44 -20 L 34 -20 L 34 -14 L -44 -14 Z", light); ctx.fillStyle = sh(shade); ctx.beginPath(); ctx.ellipse(34, -5, 9, 21, 0, 0, TAU); ctx.fill();
      lineP("M -44 -4 L 26 -4 M -44 6 L 28 6", shade, 2);
    });
    ctx.fillStyle = sh("#4f7a45", 0.05);
    at(1.08, 0.055, () => dots([[-128, -240], [-118, -230], [-100, -226], [98, -118], [112, -108], [-110, -120], [-98, -100], [50, -70], [38, -54], [-48, -180]], 6));
    at(1.08, 0.055, () => overgrow([[-118, -248, 1], [106, -130, 0.9]], 1, 46, 0.055, g.look));
    at(-0.68, -0.2, () => overgrow([[-52, -150, 0.9], [-84, -30, 1]], 1, 46, -0.2, g.look));
    ctx.restore();
  }

  // The self-test: every water has its ship and its growth, each find draws in every water without leaving the brush
  // changed, and no button keeps its Dutch text in English (or the other way round).
  function checkFinds(errors) {
    const warm = ["rif", "mangrove", "grot", "lagune", "sargasso"], keep = { water, scene, LANG }, was = ctx.globalAlpha;
    for (const w of WATERS) {
      if (!SHIPS[w.name] === !warm.includes(w.name)) errors.push(`wrak in ${w.name}: verkeerd schip`);
      if (!GROWTH[w.name] || GROWTH[w.name].length < 3) errors.push(`begroeiing in ${w.name} ontbreekt`);
      water = w;
      const draws = {
        wreck: () => drawWreck({ x: W / 2, w: 300, tilt: 0.1, dir: -1, mastBroken: true, moray: { e: 1, ph: 0 } }),
        anchor: () => drawAnchor({ x: W / 2, s: 60, tilt: 0.2, dir: 1 }), wheel: () => drawWheel({ x: W / 2, s: 30, tilt: 0.1, spin: 1 }), statue: () => drawStatue({ x: W / 2, s: 60, dir: -1 }),
      };
      for (const [k, draw] of Object.entries(draws)) {
        const m = String(ctx.getTransform());
        try { draw(); } catch (e) { errors.push(`${k} in ${w.name}: ${e.message}`); }
        if (String(ctx.getTransform()) !== m || Math.abs(ctx.globalAlpha - was) > 1e-6) errors.push(`${k} in ${w.name} laat de tekening scheef of doorzichtig achter`);
      }
    }
    water = keep.water; scene = keep.scene;
    const texts = lang => { LANG = lang; applyLang(); return Object.fromEntries([...document.querySelectorAll(".tool")].map(b => [b.id, [b.dataset.tip, b.dataset.short]])); };
    const nl = texts("nl"), en = texts("en"), same = new Set(["Sonar", "Moment", "Menu"]); // these words are the same in both
    for (const id in nl) if (nl[id][0] === en[id][0] || nl[id][1] === en[id][1] && !same.has(nl[id][1])) errors.push(`knop ${id} is niet vertaald: ${en[id].join(" / ")}`);
    LANG = keep.LANG; applyLang();
  }

  // ---- fish --------------------------------------------------------------
  // the sharks that fish scatter from
  const BIG_SHARKS = new Set(["greatwhite", "whitetip", "thresher"]);
  // A fish with a proper outline: a rounded head, a narrow tail stalk, a forked tail and fins.
  // L is half its body length; the shapes are drawn in units where L = 100.
  const FISH_BODY = "M 100 6 C 92 -22 56 -40 6 -40 C -36 -40 -66 -24 -84 -9 L -84 9 C -66 22 -36 36 6 36 C 56 36 92 22 100 6 Z";
  const FISH_BELLY = "M 96 14 C 70 30 34 36 6 36 C -36 36 -66 22 -84 9 C -50 16 20 20 96 14 Z";
  const FISH_TAIL = "M 8 0 C -10 -12 -30 -30 -54 -42 C -42 -14 -42 14 -54 42 C -30 30 -10 12 8 0 Z";
  const FISH_DORSAL = "M -52 -22 L -42 -36 C -22 -68 24 -66 44 -34 L 40 -24 Z";
  const FISH_ANAL = "M -38 22 L -34 31 C -24 50 -4 50 6 34 L 6 24 Z";
  const FISH_PEC = "M 34 8 C 22 14 12 22 10 30 C 22 28 32 20 38 10 Z";
  const FISH_TAIL_EDGE = "M -54 -42 C -42 -14 -42 14 -54 42";
  // the three white bands of a clownfish: behind the eye, round the middle (bulging forward) and on the tail stalk
  const CLOWN_BANDS = "M 34 -60 L 54 -60 L 54 60 L 34 60 Z M -24 -60 L -2 -60 C -10 -20 -10 20 -2 60 L -24 60 C -32 20 -32 -20 -24 -60 Z M -76 -60 L -64 -60 L -64 60 L -76 60 Z";
  function drawFishShape(x, y, ang, L, main, dark, ph, stripes, form, squash) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang);
    if (Math.cos(ang) < 0) ctx.scale(1, -1);
    const m = ctx.getTransform(), k = L / 100, big = L * Math.hypot(m.a, m.b) > 9; // big enough on the screen for a gill, a flipper and the white of the eye
    main = sc(main); dark = sc(dark);
    ctx.scale(k * (squash || 1), k * (stripes ? 1.2 : 1));
    if (form) { drawFishForm(form, k, big, main, dark, ph); ctx.restore(); return; } // a school in the build of its water (04-creature-forms.js)
    // a clownfish has orange fins with a thin black edge; other fish have dark fins
    ctx.fillStyle = stripes ? main : dark; ctx.strokeStyle = dark; ctx.lineWidth = 5;
    ctx.save(); ctx.translate(-80, 0); ctx.rotate(Math.sin(ph) * 0.4); ctx.fill(P(FISH_TAIL)); if (stripes) { ctx.clip(P(FISH_TAIL)); ctx.lineWidth = 10; ctx.stroke(P(FISH_TAIL_EDGE)); } ctx.restore();
    ctx.beginPath(); ctx.arc(-82, 0, 9, 0, TAU); ctx.fill(); // the tail stalk stays whole in the widest beat
    ctx.fill(P(FISH_DORSAL)); ctx.fill(P(FISH_ANAL));
    if (stripes) { ctx.stroke(P(FISH_DORSAL)); ctx.stroke(P(FISH_ANAL)); }
    ctx.fillStyle = main; ctx.fill(P(FISH_BODY));
    if (stripes) {
      // a clownfish: white bands edged in black
      ctx.save(); ctx.clip(P(FISH_BODY));
      ctx.strokeStyle = dark; ctx.lineWidth = 9; ctx.stroke(P(CLOWN_BANDS));
      ctx.fillStyle = sc("#fbfbf6"); ctx.fill(P(CLOWN_BANDS));
      ctx.restore();
    } else {
      ctx.fillStyle = "rgba(255,255,255,0.18)"; ctx.fill(P(FISH_BELLY));
    }
    if (big) {
      ctx.strokeStyle = "rgba(0,0,0,0.16)"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(52, -26); ctx.quadraticCurveTo(42, 0, 52, 24); ctx.stroke();
      ctx.save(); ctx.translate(30, 10); ctx.rotate(Math.sin(ph * 1.3) * 0.3); ctx.translate(-30, -10);
      ctx.fillStyle = dark; ctx.globalAlpha *= 0.7; ctx.fill(P(FISH_PEC)); ctx.restore();
      ctx.fillStyle = "rgba(255,255,255,0.75)"; ctx.beginPath(); ctx.arc(60, -9, 11, 0, TAU); ctx.fill();
    }
    ctx.fillStyle = "#14181c";
    ctx.beginPath(); ctx.arc(61, -9, Math.max(0.7 / k, 7), 0, TAU); ctx.fill();
    ctx.restore();
  }

  function fearSources() {
    const list = [];
    if (diverMode) list.push([diver.x, diver.y, 90 * u]);
    const v = scene.visitor;
    if (v) {
      if (BIG_SHARKS.has(v.type)) list.push([v.x, v.y, v.size * 1.1]);
      else if (HUNTERS[v.type] && v.type !== "swordfish" && v.type !== "dolphins") list.push([v.x, v.y + v.yOff, v.size * HUNTERS[v.type][0] * 0.8]);
      if (v.type === "swordfish") list.push([v.x, v.y, v.size * 1.5]);
      if (v.type === "dolphins") for (const d of v.pod) list.push([v.x + d.dx * v.dir, v.y + d.dy, v.size * 0.9]);
    }
    if (scene.seal && scene.seal.y !== undefined) list.push([scene.seal.x, scene.seal.y, scene.seal.s * 1.6]);
    for (const f of scene.fauna || []) if (HOME_HUNTERS[f.key] && f.cy !== undefined) list.push([f.x, f.cy, f.s * 1.1]);
    // small fish dart away from the head of a megalodon and its bow wave
    const M = scene.megalodon;
    if (M && M.active) for (const q of [0.46, 0.24]) list.push([M.x + M.dir * M.size * q, M.y, M.size * 0.2]);
    // the funnel of a waterspout, and a volcano that is about to blow or does
    const Sp = scene.spout;
    if (Sp && Sp.active) for (const q of [0.15, 0.5, 0.85]) list.push([Sp.x, waveY(Sp.x) + Sp.depth * q, 95 * u * Sp.fade]);
    for (const g of scene.ground) if (g.kind === "volcano" && g.erupt > 0.05) list.push([g.x, sandY(g.x) - g.s * 1.9, g.s * 2.6 * Math.min(1, 0.4 + g.erupt)]);
    for (const T of [scene.kraken, scene.giant]) {
      if (T.active && T.reach > 0.12) for (const tc of T.list) if (tc.tip) { list.push([tc.tip[0], tc.tip[1], 150 * u]); if (tc.mid) list.push([tc.mid[0], tc.mid[1], 90 * u]); }
    }
    return list;
  }

  function updateFish(k) {
    const R = 55 * u, R2 = R * R;
    const fears = fearSources(), storm = stormLevel(); // in a storm the schools go down to calmer water
    const singer = scene.visitor && scene.visitor.sing > 0.05 ? scene.visitor : null, song = singer && songSpot(singer);
    const feast = coralSpawn.length ? coralSpawn.filter(p => p.tasty && !p.eaten) : coralSpawn; // coral eggs are a treat
    for (const sp of scene.species) {
      const S = sp.size * u * 3.2;
      const list = sp.fish;
      const rise = sp.lantern ? Math.min(sp.bandC - sp.bandH - 0.06, 0.25) * night : 0;
      // at night an ordinary school sinks, swims slower and spreads out
      const rest = sp.lantern || sp.predator ? 0 : nightHere(), sink = Math.max(0, Math.min(0.13, 0.8 - sp.bandC - sp.bandH)) * rest + Math.max(0, Math.min(0.2, 0.8 - sp.bandC - sp.bandH)) * storm * (1 - rest);
      const top = H * (sp.bandC - sp.bandH - rise + sink), bottom = H * (sp.bandC + sp.bandH - rise + sink);
      for (const f of list) {
        let ax = 0, ay = 0, cx = 0, cy = 0, avx = 0, avy = 0, n = 0;
        for (const g of list) {
          if (g === f) continue;
          const dx = g.x - f.x, dy = g.y - f.y;
          const d2 = dx * dx + dy * dy;
          if (d2 > R2) continue;
          n++; cx += g.x; cy += g.y; avx += g.vx; avy += g.vy;
          const d = Math.sqrt(d2) || 0.01;
          if (d < S) { ax -= dx / d * (1 - d / S) * 0.12; ay -= dy / d * (1 - d / S) * 0.12; }
        }
        if (n) {
          ax += (cx / n - f.x) * 0.0006; ay += (cy / n - f.y) * 0.0006;
          ax += (avx / n - f.vx) * 0.045; ay += (avy / n - f.vy) * 0.045;
        }
        if (food.length) {
          let best = null, bd = 220 * u;
          for (const p of food) {
            const d = Math.hypot(p.x - f.x, p.y - f.y);
            if (d < bd) { bd = d; best = p; }
          }
          if (best) {
            const d = bd || 0.01;
            ax += (best.x - f.x) / d * 0.08 * u; ay += (best.y - f.y) / d * 0.08 * u;
            if (d < 6 * u) best.eaten = true;
          }
        }
        if (feast.length && !sp.predator && !sp.lantern) {
          let best = null, bd = 130 * u;
          for (const p of feast) { const d = Math.hypot(p.x - f.x, p.y - f.y); if (d < bd) { bd = d; best = p; } }
          if (best) { ax += (best.x - f.x) / (bd || 1) * 0.06 * u; ay += (best.y - f.y) / (bd || 1) * 0.06 * u; if (bd < 7 * u) best.eaten = true; }
        }
        ax += current * 0.006 * u;
        ay += Math.sin(t * 1.1 + f.x * 0.012) * 0.004 * u; // a slow wave rolls through the school
        ax += Math.sin(t * 0.4 + f.ph) * 0.006 * u;
        ay += Math.cos(t * 0.33 + f.ph * 1.3) * 0.004 * u;
        if (f.y < top) ay += (0.015 + 0.03 * storm) * u;
        if (f.y > bottom) ay -= 0.015 * u;
        if (f.y > sandY(f.x) - 40 * u) ay -= 0.08 * u;
        if (sp.leaving) ax += sp.leaving * 0.06 * u;
        else {
          if (f.x < -50 * u) ax += 0.04 * u;
          if (f.x > W + 50 * u) ax -= 0.04 * u;
        }
        // a fish that sees the bait on the hook swims over to it
        const boat = scene.boat;
        if (boat && boat.hx !== undefined && !boat.caught && !boat.done && !sp.predator && !sp.lantern && sp.size <= 12) {
          const dx = boat.hx - 4 * u - f.x, dy = boat.hy - f.y, d = Math.hypot(dx, dy);
          if (d < 150 * u && d > 0.01) { ax += dx / d * 0.035 * u; ay += dy / d * 0.035 * u; }
        }

        let scare = 0;
        if (sp.predator) {
          f.hunger = (f.hunger || 0) - k / 60;
          if (f.hunger <= 0 && sp.prey.fish.length) {
            let best = -1, bd = 170 * u;
            sp.prey.fish.forEach((p, i) => { const d = Math.hypot(p.x - f.x, p.y - f.y); if (d < bd) { bd = d; best = i; } });
            if (best >= 0) {
              const p = sp.prey.fish[best], d = bd || 1;
              ax += (p.x - f.x) / d * 0.09 * u; ay += (p.y - f.y) / d * 0.09 * u;
              scare = 0.6;
              if (d < sp.size * u * 0.9) {
                sp.prey.fish.splice(best, 1);
                f.hunger = 15 + Math.random() * 25;
                for (let i = 0; i < 4; i++) bubbles.push({ x: f.x, y: f.y, r: (1 + Math.random() * 1.5) * u, ph: Math.random() * TAU });
              }
            }
          }
        } else if (sp.hunter) {
          // prey only bolts from hunters that are actually hungry
          for (const p of sp.hunter.fish) {
            if (!(p.hunger <= 0)) continue;
            const dx = f.x - p.x, dy = f.y - p.y, d = Math.hypot(dx, dy);
            if (d < 90 * u && d > 0.01) { const s = 1 - d / (90 * u); scare = Math.max(scare, s); ax += dx / d * s * 0.4 * u; ay += dy / d * s * 0.4 * u; }
          }
        }
        for (const [qx, qy, QR] of fears) {
          const dx = f.x - qx, dy = f.y - qy;
          const d = Math.hypot(dx, dy);
          if (d < QR && d > 0.01) {
            const s = 1 - d / QR;
            scare = Math.max(scare, s);
            ax += dx / d * s * 0.5 * u; ay += dy / d * s * 0.5 * u;
          }
        }

        f.vx += ax * k; f.vy += ay * k;
        const spd = Math.hypot(f.vx, f.vy) || 0.01;
        // near a singing whale the fish hang still to listen
        const hush = song ? singer.sing * Math.max(0, 1 - Math.max(0, Math.hypot(f.x - song.x, f.y - song.y) - singer.size * 0.35) / (singer.size * 0.4)) * (1 - Math.min(1, scare * 3)) : 0;
        const calm = (1 - 0.5 * rest * (1 - Math.min(1, scare * 3))) * (1 - 0.85 * hush), max = sp.speed * u * (1 + scare * 1.8) * calm, min = sp.speed * u * 0.45 * calm;
        const clamp = Math.min(max, Math.max(min, spd)) / spd;
        f.vx *= clamp; f.vy *= clamp;
        // it holds its height: a school goes up and down at a slant, unless something frightens it
        f.vy *= Math.pow(0.93 + 0.055 * Math.min(1, scare * 2), k);
        if (Math.abs(f.vx) < min * 0.8) f.vx += (f.side || (f.vx < 0 ? -1 : 1)) * 0.02 * u * k;
        fishPose(f, sp, k);
        f.x += f.vx * k; f.y += f.vy * k;
        if (storm && f.y < top) f.y += Math.min(1.1 * u, (top - f.y) * 0.012) * storm * k;
        if (water.surface) {
          // fish stay under the water line
          const lim = waveY(f.x) + sp.size * u + 4 * u;
          if (f.y < lim) { f.y = lim; if (f.vy < 0) f.vy *= -0.5; }
        }
        f.ph += (0.18 + (spd / u) * 0.12) * k;
        if (f.grow && f.scale < f.grow) f.scale += 0.0005 * k;
        if (sp.plankton && frameNo % 6 === 0) {
          for (const p of scene.snow) if (Math.abs(p.x - f.x) < 7 * u && Math.abs(p.y - f.y) < 7 * u) { p.y = -4; p.x = Math.random() * W; }
        }
      }
      // a school that has swum off is replaced by a new one coming in
      if (sp.leaving && sp.fish.every(f => (sp.leaving < 0 ? f.x < -80 * u : f.x > W + 80 * u))) renewSchool(sp);
    }
  }

  // Fish in schools are stamped from small pictures, drawn once per colour and size in eight tail positions.
  // Stamping a picture is far cheaper than drawing every outline in every frame.
  const FISH_STAMPS = new Map(), STAMP_STEP = Math.log(1.25);
  function fishStamps(main, dark, Ldev, form) {
    const b = Math.ceil(Math.log(Math.max(2, Ldev)) / STAMP_STEP), key = main + "|" + dark + "|" + b + "|" + (form || "");
    let st = FISH_STAMPS.get(key);
    if (!st) {
      if (FISH_STAMPS.size > 160) FISH_STAMPS.clear();
      const L0 = Math.exp(b * STAMP_STEP), frames = [], saved = ctx;
      try {
        for (let i = 0; i < 8; i++) {
          const c = document.createElement("canvas");
          c.width = Math.ceil(L0 * 2.8); c.height = Math.ceil(L0 * 2);
          ctx = c.getContext("2d");
          drawFishShape(L0 * 1.6, L0, 0, L0, main, dark, (i / 8) * TAU, false, FISH_FORMS[form]);
          frames.push(c);
        }
      } finally { ctx = saved; }
      st = { L0, frames };
      FISH_STAMPS.set(key, st);
    }
    return st;
  }
  // m is the current transform; passing it in saves a save/restore for every fish
  function stampFish(x, y, ang, L, main, dark, ph, m, form, squash) {
    const st = fishStamps(main, dark, L * dpr, form), q = squash || 1, r = L / st.L0;
    const img = st.frames[((Math.floor((ph / TAU) * 8) % 8) + 8) % 8];
    const c = Math.cos(ang) * r, s = Math.sin(ang) * r, fl = c < 0 ? -1 : 1;
    const base = m || ctx.getTransform();
    ctx.setTransform((base.a * c + base.c * s) * q, (base.b * c + base.d * s) * q, -(base.a * s - base.c * c) * fl, -(base.b * s - base.d * c) * fl, base.a * x + base.c * y + base.e, base.b * x + base.d * y + base.f);
    ctx.drawImage(img, -st.L0 * 1.6, -st.L0);
    ctx.setTransform(base);
  }

  function drawFish() {
    const m = ctx.getTransform(), form = FISH_FORMS[water.name] ? water.name : undefined;
    for (const sp of scene.species)
      for (const f of sp.fish) {
        const ang = fishAngle(f), sq = fishSquash(f), L = sp.size * u * f.scale, own = sp.lantern ? "diepzee" : form;
        if (f.shiny) shinyDraw(f, () => drawFishShape(f.x, f.y, ang, L, sp.main, sp.dark, f.ph, false, FISH_FORMS[own], sq));
        else stampFish(f.x, f.y, ang, L, sp.main, sp.dark, f.ph, m, own, sq);
      }
  }

  // ---- jellyfish ---------------------------------------------------------
  const JELLY_GRADS = new WeakMap();
  function jellyGradient(col) {
    let m = JELLY_GRADS.get(ctx);
    if (!m) { m = new Map(); JELLY_GRADS.set(ctx, m); }
    let g = m.get(col);
    if (!g) {
      g = ctx.createRadialGradient(0, -0.5, 0, 0, -0.3, 1.1);
      g.addColorStop(0, `rgba(${col},0.55)`); g.addColorStop(1, `rgba(${col},0.12)`);
      m.set(col, g);
    }
    return g;
  }
  // The bell of a jelly with its soft glow, for the dark waters. Blurring a glow is by far the heaviest thing for a
  // graphics chip, so it is done once per jelly shape, colour and size, and copied after that. The glow and the bell are
  // added up inside the picture too, so the result is the same as drawing them straight onto the water.
  const JELLY_BELLS = new Map();
  function jellyBell(cl, col, r) {
    const size = Math.max(1, Math.round(r)), key = `${cl}|${col}|${size}|${dpr}|${u}`;
    let c = JELLY_BELLS.get(key);
    if (!c) {
      if (JELLY_BELLS.size > 60) JELLY_BELLS.clear(); // a long session must not keep every jelly it ever saw
      const half = size * 1.5 + 40 * u;
      c = document.createElement("canvas");
      c.width = c.height = Math.ceil(half * 2 * dpr);
      const g2 = c.getContext("2d");
      g2.globalCompositeOperation = "lighter";
      g2.setTransform(dpr * size, 0, 0, dpr * size * 0.78, c.width / 2, c.height / 2);
      g2.shadowBlur = 18 * u; g2.shadowColor = `rgba(${col},0.8)`;
      g2.fillStyle = jellyGradient(col);
      g2.fill(P(JELLY_FORMS[cl]));
      c.halfX = c.width / 2 / dpr / size; c.halfY = c.halfX / 0.78; // half its size, counted in bells
      JELLY_BELLS.set(key, c);
    }
    return c;
  }
  function updateAndDrawJellies(k) {
    if (water.glow) ctx.globalCompositeOperation = "lighter";
    for (const j of scene.jellies) {
      j.ph += 0.032 * j.sp * k;
      const thrust = Math.max(0, Math.cos(j.ph));
      j.y -= thrust * 0.75 * u * j.sp * k;
      j.y += 0.14 * u * k;
      j.x += (Math.sin(t * 0.18 + j.drift) * 0.18 + current * 0.5) * u * k;
      if (diverMode) {
        const dx = j.x - diver.x, dy = j.y - diver.y;
        const d = Math.hypot(dx, dy), R = 110 * u;
        if (d < R && d > 0.01) { j.x += dx / d * (1 - d / R) * 1.1 * u * k; j.y += dy / d * (1 - d / R) * 1.1 * u * k; }
      }
      if (j.hd === undefined) j.hd = (Math.random() < 0.5 ? -1 : 1) * (0.04 + Math.random() * 0.1);
      j.x += j.hd * u * k;
      if (water.surface) { const lim = waveY(j.x) + j.r * 1.3; if (j.y < lim) j.y = lim; }
      else if (j.bloom) j.y = Math.max(j.y, j.r * 2);
      else if (j.y < -j.r * 5) { j.y = H * 0.8; j.x = Math.random() * W; renewJelly(j); }
      if (j.y > H * 0.85) j.y -= 0.5 * u * k;
      // jellies in a swarm just drift on through; the others come back as new jellies
      if (j.shiny && (j.x < j.r * 1.5 || j.x > W - j.r * 1.5)) { j.hd = Math.abs(j.hd || 0.1) * (j.x < W / 2 ? 1 : -1); j.bloom = 0; }
      else if (!j.bloom && j.x < -j.r * 3) { j.x = W + j.r * 2; renewJelly(j); }
      else if (!j.bloom && j.x > W + j.r * 3) { j.x = -j.r * 2; renewJelly(j); }

      const pulse = Math.sin(j.ph);
      const bw = j.r * (1 + 0.12 * pulse), bh = j.r * (0.78 - 0.14 * pulse);
      const recolor = j.shiny && beginShiny(j.shiny);
      const jc = scTriplet(j.col);
      ctx.save();
      ctx.translate(j.x, j.y);
      ctx.rotate(Math.sin(t * 0.25 + j.drift) * 0.12);

      const cl = climateHere(j);
      drawJellyArms(cl, jc, j, bw, j.r * j.tl);
      // the bell is drawn at unit size and stretched, so its colour gradient can be made once and reused
      ctx.save(); ctx.scale(bw, bh);
      if (water.glow) { const b = jellyBell(cl, jc, j.r); ctx.drawImage(b, -b.halfX, -b.halfY, b.halfX * 2, b.halfY * 2); }
      else { ctx.fillStyle = jellyGradient(jc); ctx.fill(P(JELLY_FORMS[cl])); }
      drawJellyMarks(cl, jc);
      ctx.restore();
      ctx.restore();
      if (recolor) endShiny(j.shiny, j);
    }
    ctx.globalCompositeOperation = "source-over";
  }

  // ---- bottom dwellers ---------------------------------------------------
  function drawCrab(c, k) {
    const flee = near(c.x, crabY(c.x), 110 * u);
    if (flee && !c.leaving) { c.dir = Math.sign(c.x - diver.x) || 1; c.pause = 0; }
    if (flee) c.halt = 0;
    if (c.halt > 0) c.halt -= k / 60; // a crab in the march that stops for a moment (see 12-lagoon-and-sargasso.js)
    else if (c.pause > 0 && !c.leaving) c.pause -= k / 60;
    else {
      c.x += c.dir * c.speed * u * k * (1 + flee * 3) * (c.rush > 0 ? 1.7 : 1) * (c.leaving ? 1 : nightPace());
      c.leg += 0.35 * k * (1 + flee * 2) * (c.rush > 0 ? 1.5 : 1);
      if (!c.leaving && Math.random() < 0.004 * k) c.pause = 1 + Math.random() * 3;
      if (!c.leaving && Math.random() < 0.002 * k) c.dir *= -1;
    }
    if (c.leaving) { if (c.x < -40 || c.x > W + 40) renewCrab(c); }
    else {
      if (c.x < scene.floorL + 20) c.dir = 1;
      if (c.x > scene.floorR - 20) c.dir = -1;
    }
    if (flee > 0.3 && !(scene.decor && scene.decor.crabY) && Math.random() < 0.3 * k) puff(c.x, sandY(c.x) + 5 * u, 1);
    drawCrabShape(c, c.x, crabY(c.x) + 5 * u + (c.lane || 0));
  }

  function drawStarfish(f) {
    const x = f.x, y = sandY(x) + 3 * u, s = f.s;
    floorShade(f, x, y + s * 0.5, s * 0.75);
    ctx.save();
    ctx.translate(x, y - s * 0.55);
    ctx.rotate(f.rot + Math.sin(t * 0.1 + f.rot) * 0.05);
    drawStarShape(f, s);
    ctx.restore();
  }

  // a sea urchin: a low round body with sharp spines, which it turns towards whatever comes too close
  function drawUrchin(o) {
    const x = o.x, y = sandY(x) + 5 * u, s = o.s, cy = y - s * 0.56;
    const danger = near(x, cy, 110 * u) > 0;
    o.aim = (o.aim || 0) + ((danger ? 1 : 0) - (o.aim || 0)) * Math.min(1, 0.07 * frameK);
    if (danger) o.to = Math.atan2(Math.min(-20 * u, nearY - cy), nearX - x);
    floorShade(o, x, y, s * 1.15);
    const col = sh(o.color);
    const spine = (a, from, l, w) => {
      if (o.aim > 0.01) { let d = o.to - a; d = Math.atan2(Math.sin(d), Math.cos(d)); a += d * 0.42 * o.aim * Math.max(0, 1 - Math.abs(d) / 2.6); }
      const c = Math.cos(a), n = Math.sin(a), bx = x + c * from * 1.1, by = cy + n * from * 0.75;
      ctx.moveTo(bx - n * w, by + c * w); ctx.lineTo(x + c * l, Math.min(y + s * 0.02, cy + n * l * 0.94)); ctx.lineTo(bx + n * w, by - c * w);
    };
    ctx.fillStyle = col; ctx.beginPath();
    for (let i = 0; i < 27; i++) spine(Math.PI * 0.95 + i / 26 * Math.PI * 1.1 + Math.sin(t * 0.8 + i * 1.7) * 0.05, s * 0.7, s * (1.62 + ((i * 7) % 5) * 0.12), s * 0.085);
    ctx.fill();
    ctx.beginPath(); ctx.ellipse(x, cy + s * 0.04, s, s * 0.62, 0, 0, TAU); ctx.fill();
    // light from above on the shell, and the short spines on the side we see
    ctx.fillStyle = "rgba(255,255,255,0.08)"; for (const q of [1, 0.72]) { ctx.beginPath(); ctx.ellipse(x, cy - s * (0.32 - q * 0.17), s * 0.84 * q, s * 0.42 * q, 0, 0, TAU); ctx.fill(); }
    ctx.fillStyle = "rgba(255,255,255,0.2)"; ctx.beginPath();
    for (let i = 0; i < 11; i++) { const a = i * 2.4, r = s * (0.16 + (i % 4) * 0.13), px = x + Math.cos(a) * r * 1.3, py = cy + Math.sin(a) * r * 0.75, q = a + Math.sin(t * 0.8 + i) * 0.12, l = s * 0.42, w = s * 0.035; ctx.moveTo(px - Math.sin(q) * w, py + Math.cos(q) * w); ctx.lineTo(px + Math.cos(q) * l, py + Math.sin(q) * l * 0.8 - s * 0.05); ctx.lineTo(px + Math.sin(q) * w, py - Math.cos(q) * w); }
    ctx.fill();
  }

  function drawOctopus(o, k) {
    const s = o.s;
    const y = sandY(o.x) + 5 * u;
    const threat = near(o.x, y - s, 120 * u);
    o.cool -= k / 60;
    if (threat && o.cool <= 0) {
      o.cool = 6;
      o.dash = 1;
      o.dir = Math.sign(o.x - diver.x) || 1;
      for (let i = 0; i < 45; i++) {
        const a = Math.random() * TAU, v = Math.random() * 1.6 * u;
        ink.push({ x: o.x, y: y - s * 0.9, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 0.4 * u, r: (3 + Math.random() * 7) * u, a: 0.7 });
      }
      sfxInk();
    }
    o.scare += ((threat ? 1 : 0) - o.scare) * 0.05;
    if (o.dash > 0) { o.x += o.dir * 4 * u * o.dash * k; o.dash = Math.max(0, o.dash - 0.03 * k); }
    else {
      // now and then the octopus wanders to the chest and pinches a coin
      const chest = scene.ground.find(g => g.kind === "chest" && g.revealed && !g.mimic);
      if (chest && !o.holding && o.goal == null && Math.random() < 0.0015 * k) o.goal = chest.x;
      if (o.goal != null) {
        o.dir = Math.sign(o.goal - o.x) || 1;
        o.x += o.dir * 0.3 * u * k;
        if (Math.abs(o.goal - o.x) < 12 * u) { o.goal = null; o.holding = true; o.holdT = 20; }
      } else {
        o.x += o.dir * 0.12 * u * k * (1 + 2 * night);
        if (Math.random() < 0.002 * k) o.dir *= -1;
      }
    }
    if (o.holding) {
      o.holdT -= k / 60;
      if (o.holdT <= 0) {
        o.holding = false;
        coins.push({ x: o.x + o.dir * o.s, y: sandY(o.x) - o.s * 0.5, vx: 0, vy: 0, r: o.s * 0.12, rot: 0, spin: 0.1, life: 6 });
      }
    }
    // on a mountain top in the Sargasso Sea it stays on its own rock
    const top = scene.decor && scene.decor.tops && scene.decor.tops.find(q => o.x >= q[0] - s && o.x <= q[1] + s);
    const lo = Math.max(scene.floorL, top ? top[0] : 0), hi = Math.min(scene.floorR, top ? top[1] : W);
    if (o.x < lo + s) o.dir = 1;
    if (o.x > hi - s) o.dir = -1;
    if (o.goal != null && (o.goal < lo || o.goal > hi)) o.goal = null;
    o.x = Math.max(lo + s * 0.5, Math.min(hi - s * 0.5, o.x));
    if (o.dash > 0.4 && Math.random() < 0.5 * k) puff(o.x, sandY(o.x) + 5 * u, 1);

    const light = 42 + o.scare * 30;
    // a shiny octopus keeps changing shade, but in its own colours
    const P0 = shinyPal && shinyPal.bodyHue !== undefined ? shinyPal : null;
    const col = P0 ? `hsl(${P0.bodyHue + Math.sin(t * 0.15) * 12} ${P0.bodySat - o.scare * 15}% ${Math.min(90, light * P0.bodyLight * (1 - water.tintK * 0.6))}%)`
      : `hsl(${o.hue + Math.sin(t * 0.15) * 25} ${55 - o.scare * 25}% ${light * (1 - water.tintK * 0.6)}%)`;
    const x = o.x;
    floorShade(o, x, y, s * 0.95);
    ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineCap = "round";
    for (let i = 0; i < 8; i++) {
      const spread = (i - 3.5) / 3.5;
      let px = x + spread * s * 0.2, py = y - s * 0.55;
      let w = s * 0.16;
      for (let j = 1; j <= 10; j++) {
        const f = j / 10;
        const nx = x + spread * s * (0.2 + f * 1.1) + Math.sin(t * 1.3 + i * 1.7 + f * 4) * s * 0.12 * f;
        const ny = y - s * 0.55 + f * s * 0.55 - Math.max(0, f - 0.7) * s * (0.4 + 0.3 * Math.sin(t + i)) * (1 - o.scare * 0.5);
        ctx.lineWidth = w * (1 - f * 0.85);
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(nx, ny); ctx.stroke();
        px = nx; py = ny;
      }
      if (i === (o.dir > 0 ? 7 : 0)) { o.tipX = px; o.tipY = py; }
    }
    const lean = faceOf(o); // the head leans over smoothly when it turns
    ctx.beginPath();
    ctx.ellipse(x - lean * s * 0.1, y - s * 0.95, s * 0.45, s * 0.55, -lean * 0.35, 0, TAU);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.12)";
    ctx.beginPath(); ctx.ellipse(x - lean * s * 0.2, y - s * 1.15, s * 0.15, s * 0.22, -lean * 0.35, 0, TAU); ctx.fill();
    // the eyes sit on two pale bumps; in each the standard eye
    for (const side of [-1, 1]) {
      ctx.fillStyle = "#f4ecd8";
      ctx.beginPath(); ctx.ellipse(x + side * s * 0.2, y - s * 0.6, s * 0.1, s * 0.08, 0, 0, TAU); ctx.fill();
      eye(x + side * s * 0.2, y - s * 0.6, s * 0.055, "#111");
    }
    if (o.holding && o.tipX !== undefined) {
      ctx.fillStyle = sh("#f2c34a", -0.1);
      ctx.beginPath(); ctx.ellipse(o.tipX, o.tipY - s * 0.1, s * 0.12, s * 0.1 * Math.abs(Math.cos(t * 2)) + s * 0.02, 0, 0, TAU); ctx.fill();
    }
  }

  function drawInk(k) {
    ink = ink.filter(p => {
      p.x += p.vx * k; p.y += p.vy * k; p.vx *= 0.97; p.vy *= 0.97; p.r += 0.25 * u * k; p.a -= 0.006 * k;
      ctx.fillStyle = `rgba(12,10,16,${Math.max(0, p.a)})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, TAU); ctx.fill();
      return p.a > 0;
    });
  }

  const RAY_DISC = "M 56 0 C 53 -5 46 -9 37 -14 C 25 -21 10 -27 -6 -27 C -24 -27 -40 -17 -48 -6 L -50 0 L -48 6 C -40 17 -24 27 -6 27 C 10 27 25 21 37 14 C 46 9 53 5 56 0 Z";
  const RAY_TAIL = "M 2 -3.2 C -16 -2.6 -34 -1.8 -52 -1.2 C -68 -0.8 -84 -0.4 -98 0 C -84 0.5 -68 0.9 -52 1.3 C -34 1.9 -16 2.6 2 3.2 Z", RAY_SPINE = "M -30 -1.6 C -36 -3 -42 -5 -48 -5.6 C -44 -3 -40 -1 -36 0.4 Z";
  const RAY_PELVIC = "M -38 -3 C -44 -13 -56 -15 -60 -8 C -60 -4 -54 -1.4 -46 0 L -38 0 Z M -38 3 C -44 13 -56 15 -60 8 C -60 4 -54 1.4 -46 0 L -38 0 Z";
  function drawRay(r, k) {
    // startled by the diver, it beats its wings, lifts off and glides away fast
    const gy0 = Math.min(sandY(r.x), H * (1 - scene.sand.frac) + 12 * u) + 6 * u;
    if (!(r.flee > 0) && near(r.x, gy0 - r.lift, 130 * u) > 0) { r.flee = 1; r.dir = Math.sign(r.x - diver.x) || r.dir; r.baseLift = r.baseLift === undefined ? r.lift : r.baseLift; puff(r.x, gy0, 5); }
    if (r.flee > 0) { r.flee = Math.max(0, r.flee - 0.006 * k); r.lift = r.baseLift + Math.sin(r.flee * Math.PI) * 40 * u; r.ph += 0.08 * k; }
    r.x += r.dir * r.speed * u * k * (1 + (r.flee || 0) * 4);
    r.ph += 0.05 * k;
    if (r.dir > 0 && r.x > W + r.s * 2) r.x = -r.s * 2;
    if (r.dir < 0 && r.x < -r.s * 2) r.x = W + r.s * 2;
    const s = r.s, gy = Math.min(sandY(r.x), H * (1 - scene.sand.frac) + 12 * u) + 6 * u;
    if (r.lift < 22 * u && Math.random() < 0.15 * k) puff(r.x - r.dir * s * 0.6, gy, 1);
    const y = gy - r.lift - Math.sin(r.ph * 0.3) * 6 * u;
    ctx.fillStyle = "rgba(0,0,0,0.18)";
    ctx.beginPath(); ctx.ellipse(r.x, gy, s * 0.8, s * 0.12, 0, 0, TAU); ctx.fill();
    ctx.save();
    ctx.translate(r.x, y);
    ctx.scale(faceOf(r) * s / 100, s / 100);
    const col = sh("#7c6a55"), spot = sh("#3e342a");
    // the tail trails behind and snakes a little
    ctx.save(); ctx.translate(-46, 0);
    const trail = x => 7 * (x / 100) ** 2 * Math.sin(r.ph * 1.6 + x * 0.05) - 4 * (x / 100) ** 2;
    fillWith(bendP(RAY_TAIL, trail), col); fillWith(bendP(RAY_SPINE, trail), sh("#4a3e30")); ctx.restore();
    // a wave runs along the edge of its disc, from the head to the tail; the middle stays still
    const beat = r.ph * 3, wave = (x, y) => 4.2 * (y / 27) ** 2 * Math.sin(beat + x * 0.075), disc = pathFrom(stepsOf(RAY_DISC), (n, i, j) => j % 2 ? n[j] + wave(n[j - 1], n[j]) : n[j]);
    fillWith(P(RAY_PELVIC), col); fillWith(P(RAY_PELVIC), "rgba(0,0,0,0.12)");
    fillWith(disc, col);
    // the thick middle catches the light
    fillWith(P("M 48 0 C 40 -8 16 -10 -4 -9 C -22 -8 -38 -4 -46 0 C -38 4 -22 8 -4 9 C 16 10 40 8 48 0 Z"), "rgba(255,240,210,0.12)");
    ctx.fillStyle = spot; ctx.beginPath();
    for (const [x, y] of [[-37, -5], [-7, 9], [22, 1], [-23, -8], [12, -15], [-34, 8], [-2, -5], [27, -11], [-14, -18], [20, 13], [-22, 16], [2, 19]]) { const py = y + wave(x, y); ctx.moveTo(x + 2.3, py); ctx.arc(x, py, 2.3, 0, TAU); } ctx.fill();
    // the eyes stand up on its head, each with a breathing hole behind it
    const deep = sh("#4a3e30");
    for (const sd of [-1, 1]) {
      ctx.fillStyle = deep; ctx.beginPath(); ctx.ellipse(28.6, sd * 6.4, 2.6, 1.5, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(35, sd * 6, 4, 3, 0, 0, TAU); ctx.fill();
      eye(35.6, sd * 6 - 0.6, 1.9, deep);
    }
    ctx.restore();
  }

  // A seahorse: the head at a right angle to the arched neck, a round belly in front, and a ringed tail that slowly curls up and
  // lets go again. Drawn where 100 units is h.s.
  const HORSE_HEAD = "M -11 3 C -15 -8 -11 -19 -1 -20 C 7 -20.4 13 -16 16 -10.6 C 22 -8.6 28 -7.4 34 -7 C 38.6 -7.4 41 -4.6 40.4 -1.4 C 40 1.4 37.4 2 35 1.2 C 28 -0.4 21 -0.6 15 1 C 12 7 8 13 2 15 C -6 15 -10 9 -11 3 Z";
  const HORSE_CROWN = "M -9.6 -13 C -12.6 -18 -13.6 -23 -13 -27.4 C -10.4 -25.6 -8.4 -23.6 -7 -21.4 C -6.4 -25 -5 -28.4 -2.6 -31 C -0.4 -28 0.6 -25 0.8 -21.8 C 2.6 -24 4.8 -25.4 7.4 -26 C 7.6 -22 6.8 -18 4.6 -14 Z";
  const HORSE_FIN = "M 2 -39 C -14 -38 -22 -28 -20.6 -15 C -16 -9 -6 -6 2 -4 Z";
  // the neck and trunk as [x, y, half width], with two extra points in every gap so both the line and the width run on smoothly
  const HORSE_TRUNK = (list => list.slice(0, -1).flatMap((b, i) => [0, 1 / 3, 2 / 3].map(q => b.map((v, m) => {
    const a = list[Math.max(0, i - 1)][m], c = list[i + 1][m], d = list[Math.min(list.length - 1, i + 2)][m];
    return 0.5 * (2 * v + (c - a) * q + (2 * a - 5 * v + 4 * c - d) * q * q + (3 * v - a - 3 * c + d) * q * q * q);
  }))).concat([list[list.length - 1]]))([[-3, -80, 9.5], [-2, -66, 10.5], [6, -48, 14.6], [12, -28, 18], [10, -6, 15.6], [2, 14, 10.8], [-4, 32, 7.6]]);
  function drawSeahorse(h) {
    const s = h.s;
    const x = h.px !== undefined ? h.px : h.x + Math.sin(t * 0.3 + h.ph) * 10 * u;
    const y = h.py !== undefined ? h.py : sandY(h.x) - h.lift + Math.sin(t * 0.8 + h.ph) * 10 * u;
    const col = sh(h.color);
    ctx.save(); ctx.translate(x, y); ctx.scale(faceOf(h) * s / 100, s / 100); ctx.rotate(Math.sin(t * 0.8 + h.ph) * 0.06);
    // the little dorsal fin flutters on its back
    ctx.save(); ctx.scale(0.86 + 0.14 * Math.sin(t * 14), 1); ctx.globalAlpha *= 0.6; fillWith(P(HORSE_FIN), col); ctx.globalAlpha /= 0.6;
    ctx.strokeStyle = "rgba(0,0,0,0.18)"; ctx.lineWidth = 1.4; ctx.stroke(P("M -2 -32 L -15 -31 M -2 -25 L -18.6 -23 M -2 -18 L -18 -15 M -2 -11 L -12 -9")); ctx.restore();
    // the tail goes on from the trunk, bending more and more; how far it is rolled up changes slowly
    const pts = HORSE_TRUNK.map(p => [p[0], p[1]]), half = HORSE_TRUNK.map(p => p[2]), curl = 0.92 + 0.14 * Math.sin(t * 0.55 + h.ph);
    let [px, py] = pts[18], a = 1.88;
    for (let i = 0; i < 12; i++) { a -= (0.11 + i * 0.054) * curl; const d = 8.2 - i * 0.36; px += Math.cos(a) * d; py += Math.sin(a) * d; pts.push([px, py]); half.push(7.1 - i * 0.45); }
    ctx.fillStyle = col; taperPath(pts, half, 3); ctx.fill();
    // a paler belly, and the rings of its armour
    ctx.save(); ctx.clip(); ctx.fillStyle = "rgba(255,255,255,0.2)"; ctx.fill(P("M 10 -76 C 18 -62 13 -46 21 -28 C 25 -10 14 4 6 20 L 50 20 L 50 -76 Z")); ctx.restore();
    ctx.strokeStyle = "rgba(0,0,0,0.13)"; ctx.lineWidth = 1.9; ctx.lineCap = "round"; ctx.beginPath();
    for (let i = 3; i < 27; i += i < 18 ? 1.5 : 1) {
      const j = Math.floor(i), q = i - j, [x0, y0] = pts[j], [x1, y1] = pts[j + 1], l = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / l, ny = (x1 - x0) / l, w = (half[j] + (half[j + 1] - half[j]) * q) * 0.7, cx = x0 + (x1 - x0) * q, cy = y0 + (y1 - y0) * q;
      ctx.moveTo(cx - nx * w, cy - ny * w); ctx.quadraticCurveTo(cx + (x1 - x0) / l * w * 0.3, cy + (y1 - y0) / l * w * 0.3, cx + nx * w, cy + ny * w);
    }
    ctx.stroke();
    // the head nods a little; a crown on top, and a small fin that flutters behind the cheek
    ctx.save(); ctx.translate(-1, -82); ctx.rotate(0.16 + Math.sin(t * 0.7 + h.ph * 2) * 0.07);
    fillWith(P(HORSE_CROWN), col); fillWith(P(HORSE_HEAD), col);
    ctx.fillStyle = "rgba(255,255,255,0.16)"; ctx.beginPath(); ctx.ellipse(4, 1, 7, 6, 0.3, 0, TAU); ctx.fill();
    ctx.save(); ctx.translate(-4, 7); ctx.scale(0.75 + 0.25 * Math.sin(t * 16), 1); ctx.fillStyle = "rgba(0,0,0,0.16)"; ctx.beginPath(); ctx.ellipse(-3, 0, 4, 5, 0, 0, TAU); ctx.fill(); ctx.restore();
    eye(4, -9.4, 3.6, "#111");
    ctx.restore(); ctx.restore();
  }

  const PUF_TAIL = "M 14 -13 C -4 -14 -20 -25 -40 -28 C -47 -12 -47 12 -40 28 C -20 25 -4 14 14 13 Z";
  const PUF_FIN = "M 16 12 C 10 -10 -4 -30 -22 -34 C -31 -24 -28 -4 -16 14 Z";
  const PUF_PEC = "M 3 -7 C -8 -17 -27 -18 -33 -5 C -34 6 -25 17 -9 14 C -3 12 1 9 3 6 C 6 2 6 -3 3 -7 Z";
  const PUF_SPOTS = [[-0.62, -0.18, 0.075], [-0.4, -0.42, 0.085], [-0.3, -0.12, 0.065], [-0.08, -0.52, 0.075], [0.02, -0.2, 0.07], [0.22, -0.56, 0.06], [0.24, 0.02, 0.055], [-0.74, 0.06, 0.055]];
  function drawPuffer(p, k) {
    const threat = near(p.x, p.y, 140 * u);
    p.inflate += ((threat ? 1 : 0) - p.inflate) * (threat ? 0.12 : 0.015);
    p.x += p.vx * u * k * (1 - p.inflate * 0.8);
    p.y += Math.sin(t * 0.5 + p.ph) * 0.15 * u * k;
    p.ph += 0.01 * k;
    if (p.x < 40 * u) p.vx = Math.abs(p.vx);
    if (p.x > W - 40 * u) p.vx = -Math.abs(p.vx);
    p.dir = p.vx >= 0 ? 1 : -1;
    const r = p.s * (1 + p.inflate * 0.8);
    const body = sh("#e8c66a"), dark = sh("#6b5a2a");
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.scale(faceOf(p), 1);
    // it swims with trembling fins on its back and belly and at its sides; the tail only steers
    const ry = r * (0.75 + p.inflate * 0.17), flap = Math.sin(t * 13 + p.ph), m = r / 100;
    ctx.save(); ctx.translate(-r * 0.93, 0); ctx.scale(m * (0.8 + 0.2 * Math.cos(t * 3)), m); ctx.rotate(Math.sin(t * 3) * 0.12); fillWith(P(PUF_TAIL), dark); ctx.restore();
    for (const side of [1, -1]) { ctx.save(); ctx.translate(-r * 0.56, -side * ry * 0.76); ctx.scale(m, m * side); ctx.rotate(flap * 0.3 * side - 0.1); fillWith(P(PUF_FIN), dark); ctx.restore(); }
    if (p.inflate > 0.1) {
      ctx.strokeStyle = dark; ctx.lineWidth = Math.max(0.8, r * 0.05);
      ctx.beginPath();
      for (let i = 0; i < 22; i++) { const a = (i / 22) * TAU, l = 1 + 0.22 * p.inflate; ctx.moveTo(Math.cos(a) * r * 0.9, Math.sin(a) * ry * 0.9); ctx.lineTo(Math.cos(a) * r * l, Math.sin(a) * ry * l); }
      ctx.stroke();
    }
    ctx.fillStyle = body;
    ctx.beginPath(); ctx.ellipse(0, 0, r, ry, 0, 0, TAU); ctx.fill();
    // the belly has the outline of the body as its lower edge
    ctx.fillStyle = sh("#f6efd8");
    ctx.beginPath(); ctx.ellipse(0, 0, r, ry, 0, 0.2, Math.PI - 0.2); ctx.quadraticCurveTo(-r * 0.1, ry * 0.56, r * 0.98, ry * 0.2); ctx.fill();
    ctx.fillStyle = dark;
    for (const [x, y, q] of PUF_SPOTS) { ctx.beginPath(); ctx.arc(x * r, y * ry / 0.75, q * r, 0, TAU); ctx.fill(); }
    ctx.save(); ctx.translate(r * 0.16, r * 0.24); ctx.scale(m * (0.8 - 0.2 * flap), m); ctx.globalAlpha *= 0.65; fillWith(P(PUF_PEC), dark); ctx.restore();
    ctx.fillStyle = "#fbfbf6";
    ctx.beginPath(); ctx.arc(r * 0.5, -r * 0.2, r * 0.2, 0, TAU); ctx.fill();
    eye(r * 0.55, -r * 0.2, r * 0.1, "#111");
    ctx.strokeStyle = dark; ctx.lineWidth = Math.max(1, r * 0.06);
    ctx.beginPath(); ctx.arc(r * 0.88, r * 0.08, r * 0.08, 0, TAU); ctx.stroke();
    ctx.restore();
  }

  // An anglerfish is mostly mouth: a round head with a huge lower jaw that points up, needle teeth on both jaws, small soft fins
  // far to the back and a light on a rod. Drawn where 100 units is a.s.
  const ANG_BODY = "M 60 -20 C 52 -44 24 -60 -10 -57 C -44 -54 -68 -30 -88 -10 C -92 -5 -92 5 -88 10 C -68 28 -40 46 -8 51 C 14 53 28 50 36 42 L 18 14 C 32 6 48 -6 60 -20 Z";
  const ANG_BACK = "M 53 -30 C 42 -47 20 -57 -10 -54 C -42 -51 -64 -29 -82 -11 C -62 -24 -40 -35 -12 -38 C 16 -40 38 -36 53 -30 Z";
  const ANG_FINS = "M -40 -42 C -50 -62 -66 -70 -78 -64 C -84 -50 -84 -30 -86 -10 L -56 -20 Z M -42 38 C -52 56 -68 62 -78 54 C -84 42 -84 26 -86 10 L -58 18 Z";
  const ANG_TAIL = "M 10 -10 C -6 -14 -24 -28 -44 -32 C -51 -14 -51 14 -44 30 C -24 27 -6 13 10 10 Z";
  const ANG_JAW = "M -14 -6 C -2 0 26 -4 49 -25 C 57 -14 53 8 38 22 C 22 36 0 38 -16 34 C -22 22 -20 4 -14 -6 Z"; // from its hinge at (18, 16)
  const ANG_UPPER = "M 57 -17 L 55 5 L 51 -11 Z M 48 -8.6 L 45 15 L 41.6 -3.4 Z M 39 -1.6 L 36 14 L 33 2.6 Z M 31 3.8 L 28 14 L 25.6 7.4 Z M 53 -13 L 49.6 -2 L 48.6 -9.4 Z";
  const ANG_LOWER = "M 45.6 -22 L 46 -42 L 39.4 -16.6 Z M 36.6 -14.6 L 33.6 -35 L 30 -10 Z M 27 -8.6 L 23 -25 L 20 -5.6 Z M 17.6 -5 L 13 -17 L 11 -3.6 Z";
  const ANG_PEC = "M 3 -8 C -8 -13 -22 -14 -28 -6 C -29 5 -20 13 -8 11 C 0 9 4 2 3 -8 Z";
  function drawAngler(a, k) {
    a.ph += 0.01 * k;
    a.x += a.dir * 0.18 * u * k;
    if (a.x < 60 * u) a.dir = 1;
    if (a.x > W - 60 * u) a.dir = -1;
    const s = a.s, y = a.y + Math.sin(a.ph) * 8 * u;
    ctx.save();
    ctx.translate(a.x, y);
    ctx.scale(faceOf(a), 1);
    ctx.save(); ctx.scale(s / 100, s / 100);
    const body = sc("#1b1e26"), light = sc("#39415a"), tooth = sc("#e9e4d2");
    // it breathes with its mouth a little open; now and then the jaw drops wide and shuts again
    const gape = 0.04 + 0.05 * Math.sin(t * 1.6) + 0.5 * Math.max(0, Math.sin(t * 0.45 + 1)) ** 10, w = tailSway(t * 2.2, -40, -88, 3);
    swayTail(P(ANG_TAIL), light, w); fillWith(swayP(ANG_FINS, w), light);
    fillWith(P(ANG_BODY), body); fillWith(P(ANG_BACK), light);
    // the mouth is a dark hole between the two jaws
    ctx.save(); ctx.translate(18, 16); ctx.rotate(gape); const tipx = 18 + Math.cos(gape) * 49 + Math.sin(gape) * 25, tipy = 16 + Math.sin(gape) * 49 - Math.cos(gape) * 25; ctx.restore();
    ctx.fillStyle = sc("#070709"); ctx.beginPath(); ctx.moveTo(59, -20); ctx.lineTo(10, 10); ctx.lineTo(18, 34); ctx.lineTo(tipx - 4, tipy + 8); ctx.lineTo(tipx, tipy); ctx.closePath(); ctx.fill();
    fillWith(P(ANG_UPPER), tooth);
    ctx.save(); ctx.translate(18, 16); ctx.rotate(gape); fillWith(P(ANG_LOWER), tooth); fillWith(P(ANG_JAW), body);
    ctx.strokeStyle = light; ctx.lineWidth = 2.4; ctx.lineCap = "round"; ctx.stroke(P("M 48 -24 C 26 -5 0 -1 -10 -5")); ctx.restore();
    rowFin(P(ANG_PEC), light, -22, 14, -0.15, t * 2.4);
    ctx.fillStyle = sc("#b8d8e8"); ctx.beginPath(); ctx.arc(31, -29, 6, 0, TAU); ctx.fill(); eye(32, -29, 3.4, "#0a0c10");
    ctx.restore();
    // lure
    const lx = s * 0.85 + Math.sin(t * 1.2) * s * 0.06, ly = -s * 0.75 + Math.cos(t * 1.5) * s * 0.05;
    a.lx = a.x + a.dir * lx; a.ly = y + ly;
    ctx.strokeStyle = body; ctx.lineWidth = Math.max(1, s * 0.04);
    ctx.beginPath(); ctx.lineCap = "round"; ctx.moveTo(s * 0.24, -s * 0.46); ctx.quadraticCurveTo(s * 0.46, -s * 1.08, lx, ly); ctx.stroke();
    ctx.strokeStyle = sc("#39415a"); ctx.lineWidth = Math.max(0.7, s * 0.022); ctx.stroke();
    // the little lamp at the end of the rod
    ctx.fillStyle = sc("#b8d8e8"); ctx.beginPath(); ctx.ellipse(lx, ly, s * 0.075, s * 0.06, 0.4, 0, TAU); ctx.fill();
    ctx.globalCompositeOperation = "lighter";
    const glow = 0.6 + 0.3 * Math.sin(t * 3);
    const gr = ctx.createRadialGradient(lx, ly, 0, lx, ly, s * 0.7);
    gr.addColorStop(0, `rgba(170,255,240,${glow})`);
    gr.addColorStop(0.15, `rgba(120,240,230,${glow * 0.5})`);
    gr.addColorStop(1, "rgba(120,240,230,0)");
    ctx.fillStyle = gr;
    ctx.fillRect(lx - s * 0.7, ly - s * 0.7, s * 1.4, s * 1.4);
    ctx.globalCompositeOperation = "source-over";
    ctx.restore();
  }

  // ---- big visitors ------------------------------------------------------
  const VISITOR_SPEED = { humpback: 0.6, manta: 0.7, turtle: 0.55, dolphins: 1.7, swordfish: 2.4, sub: 0.6, narwhal: 0.8, mermaid: 0.7 };
  const VISITOR_PHASE = { humpback: 0.01, manta: 0.025, swordfish: 0.06, dolphins: 0.03, sub: 0.02, narwhal: 0.03, mermaid: 0.03, turtle: 0.035 };
  // How big a visitor is when it swims past; later rounds and FAUNA_VIS add theirs to this one table.
  const rndV = (a, b) => a + Math.random() * (b - a);
  const VISITOR_SIZE = {
    humpback: () => Math.min(W * 0.95, 950 * u),
    manta: () => rndV(110, 170) * u, turtle: () => rndV(70, 100) * u,
    dolphins: () => rndV(95, 125) * u, swordfish: () => rndV(130, 180) * u, sub: () => rndV(120, 170) * u,
    narwhal: () => rndV(110, 150) * u, mermaid: () => rndV(110, 140) * u,
  };

  // Visitors that breathe air, and how deep their middle stays when they come up (in parts of their length).
  const BREATHERS = {
    humpback: 0.05, finwhale: 0.035, bluewhale: 0.035, spermwhale: 0.06, orca: 0.07, beluga: 0.08, narwhal: 0.07,
    pilotwhale: 0.09, falsekiller: 0.09, dolphins: 0.11, turtle: 0.14, leatherback: 0.12, manatee: 0.1, sealion: 0.1,
  };
  // the whales whose breath shows as a spout of mist above the water
  const SPOUTERS = new Set(["humpback", "finwhale", "bluewhale", "spermwhale", "orca", "beluga", "narwhal", "pilotwhale", "falsekiller"]);
  // the spout: soft puffs of mist that rise from the blowhole and fade
  function drawBlow(v) {
    const B = v.blow, f = B.age / 2.2, y = waveY(B.x);
    ctx.save();
    ctx.fillStyle = "rgba(240,248,255,1)";
    for (let i = 0; i < 5; i++) {
      const g = Math.min(1, B.age * 3 - i * 0.25);
      if (g <= 0) continue;
      ctx.globalAlpha = (1 - f) * 0.5 * (1 - i * 0.12);
      ctx.beginPath(); ctx.arc(B.x + (i % 2 ? 1 : -1) * i * 2 * u, y - B.h * g * (0.3 + i * 0.18), B.h * (0.12 + i * 0.05), 0, TAU); ctx.fill();
    }
    ctx.restore();
  }

  function spawnVisitor() {
    const pool = scene.visitorPool;
    if (!pool.length && !scene.forceVisitor) { scene.visitorTimer = 30; return; }
    const type = scene.forceVisitor || pool[Math.floor(Math.random() * pool.length)];
    scene.forceVisitor = null;
    // a mermaid comes in from the side the sonar heard her
    const dir = type === "mermaid" ? -rareSide() : Math.random() < 0.5 ? 1 : -1;
    const rnd = (a, b) => a + Math.random() * (b - a);
    const size = VISITOR_SIZE[type]();
    const v = {
      type, dir, size, ph: 0, yOff: 0,
      y: H * spread(type === "humpback" ? rnd(0.3, 0.45) : rnd(0.22, 0.5)),
      speed: VISITOR_SPEED[type] * u,
    };
    if (type === "dolphins") {
      v.pod = Array.from({ length: 1 + Math.floor(Math.random() * 6) }, (_, i) => ({
        dx: -i * size * 0.8 - Math.random() * size * 0.4, dy: (Math.random() - 0.5) * 80 * u, ph: Math.random() * TAU, sc: 0.8 + Math.random() * 0.3,
      }));
    }
    v.margin = type === "dolphins" ? size * (v.pod.length + 1.5) : type === "narwhal" ? size * 1.8 : size * 1.3;
    v.x = dir > 0 ? -size * 1.3 : W + size * 1.3;
    if (BREATHERS[type] !== undefined && Math.random() < 0.75) v.breathAt = 0.15 + Math.random() * 0.35;
    scene.visitor = v;
    const alive = () => scene.visitor === v;
    if (type === "dolphins") {
      for (const d of v.pod) {
        if (laterShiny("dolphins")) {
          d.shiny = "dolphins";
          scene.shinies.push({ key: "dolphins", temp: true, r: size * d.sc * 0.3, alive, get: () => [v.x + d.dx * v.dir, v.y + d.dy + Math.sin(v.ph * 1.5 + d.ph) * 35 * u] });
        }
      }
    } else if (type !== "sub" && laterShiny(type)) {
      v.shiny = type;
      scene.shinies.push({ key: type, temp: true, r: size * 0.3, alive, get: () => [v.x, v.y + v.yOff] });
    }
  }

  function updateVisitor(k, dtSec) {
    const v = scene.visitor;
    if (!v) {
      scene.visitorTimer -= dtSec;
      // visitors stay away while a big moment is playing
      if (scene.visitorTimer <= 0 && (t >= busyUntil - 12 || scene.forceVisitor)) spawnVisitor();
      return;
    }
    let sp = v.speed;
    if (v.type === "swordfish") sp *= 1 + 0.8 * Math.max(0, Math.sin(v.ph * 0.8));
    if (v.type === "humpback") {
      // a singing whale hangs still in the water, its head down
      v.sing = (v.sing || 0) + ((v.song > 0.8 ? 1 : 0) - (v.sing || 0)) * Math.min(1, 0.02 * k);
      sp *= 1 - 0.75 * v.sing;
    }
    v.x += v.dir * sp * k;
    v.ph += (VISITOR_PHASE[v.type] || 0.03) * k;
    v.yOff = Math.sin(v.ph * 0.7) * v.size * (v.type === "humpback" ? 0.02 : 0.04);
    // an air breather comes up once on its way across, to breathe at the surface; a whale blows a spout
    const depth = water.surface && v.breathAt !== undefined ? BREATHERS[v.type] : undefined;
    const across = v.dir > 0 ? v.x / W : 1 - v.x / W;
    const up = depth === undefined ? 0 : Math.sin(Math.min(1, Math.max(0, (across - v.breathAt) / 0.35)) * Math.PI);
    v.lean = 0.24 * (v.sing || 0) * (1 - up);
    if (up > 0) {
      v.yOff += (waveY(v.x) + v.size * depth - v.y - v.yOff) * up;
      if (up > 0.97 && !v.blown) {
        v.blown = true;
        const hx = v.x + v.dir * v.size * (v.type === "spermwhale" ? 0.45 : 0.3);
        splash(hx);
        if (SPOUTERS.has(v.type)) v.blow = { x: hx, age: 0, h: Math.min(90 * u, v.size * 0.12) };
      }
    } else if (water.surface) { const lim = waveY(v.x) + v.size * 0.18; if (v.y + v.yOff < lim) v.y = lim - v.yOff; }
    if (v.blow && (v.blow.age += dtSec) > 2.2) v.blow = null;
    // hunters steer towards the biggest school
    if (BIG_SHARKS.has(v.type) || v.type === "swordfish" || v.type === "hammerhead" || v.type === "orca") {
      let best = null;
      for (const s of scene.species) if (!best || s.fish.length > best.fish.length) best = s;
      if (best && best.fish.length) {
        let cy = 0;
        for (const f of best.fish) cy += f.y;
        cy /= best.fish.length;
        v.y += (Math.max(H * 0.15, Math.min(H * 0.7, cy)) - v.y) * 0.006 * k;
      }
    }
    // the shark snaps up a fish now and then
    if (BIG_SHARKS.has(v.type) && frameNo % 10 === 0) {
      const mx = v.x + v.dir * v.size * 0.45, my = v.y + v.yOff;
      for (const s of scene.species) {
        if (s.lantern) continue;
        const i = s.fish.findIndex(f => Math.hypot(f.x - mx, f.y - my) < v.size * 0.12);
        if (i >= 0) { s.fish.splice(i, 1); break; }
      }
    }
    if (!v.logged && spot(v.type, v.x, v.y + v.yOff, v.size * 0.35)) { v.logged = true; seen(v.type, [v.x, v.y + v.yOff]); }
    // a shiny visitor turns round as soon as its head reaches the edge, so it stays in view
    // (a pod of dolphins turns just out of view, so the pod does not jump)
    if (v.shiny && !v.pod && ((v.dir > 0 && v.x > W - v.size * 0.35) || (v.dir < 0 && v.x < v.size * 0.35))) v.dir *= -1;
    else if ((v.dir > 0 && v.x > W + v.margin) || (v.dir < 0 && v.x < -v.margin)) {
      if (v.pod && v.pod.some(d => d.shiny)) { v.dir *= -1; v.ringsLeft = undefined; }
      else { scene.visitor = null; scene.visitorTimer = (8 + Math.random() * 14) * (scene.visitorPace || 1); }
    }
  }

  // A sea turtle: a domed shell with plates and a pale belly shield, long wing-like front flippers
  // that sweep in turn, small back flippers, and a head on a short neck with a hooked beak.
  const TURTLE_SHELL = "M -44 6 C -42 -18 -20 -31 4 -31 C 28 -31 43 -17 46 4 C 30 10 -24 12 -44 6 Z";
  const TURTLE_PLASTRON = "M -40 6 C -20 11.5 26 10.5 44 4 C 40 10 20 14 0 14 C -20 14 -34 11 -40 6 Z";
  const TURTLE_HEAD = "M 36 -1 C 44 -5 52 -10 61 -10.5 C 70 -11 77 -7 77 -1.5 C 77 3.5 71 6 63 5.5 C 55 5 46 4.5 38 7 Z";
  const TURTLE_FLIPPER = "M 3 1 C -6 9 -20 18 -38 24 C -43 25.5 -43 21 -40 19 C -26 12 -12 3 -6 -4 C -3 -8 4 -6 4 -2 C 4 -0.5 3.6 0.4 3 1 Z";
  const TURTLE_BACKFLIP = "M 3 3 C -4 8 -12 11.5 -19 10 C -14 5 -6 1 -1 -2.5 C 2 -4.5 6 -1 3 3 Z";
  const TURTLE_PLATES = "M -40 0 C -20 -8 20 -8 44 0 M -24 -5 L -30 -20 M 28 -4.5 L 34 -18 M -14 -6.5 L -8 -20 L 6 -21 L 14 -6.5 M -8 -20 L -12 -29 M 6 -21 L 10 -30 M -30 -20 C -22 -24 -16 -22 -8 -20 M 6 -21 C 14 -23 26 -22 34 -18";
  function drawTurtle(v) {
    const L = v.size;
    ctx.save();
    ctx.translate(v.x, v.y + v.yOff);
    ctx.scale(faceOf(v) * L / 100, L / 100);
    ctx.rotate(Math.sin(v.ph * 0.5) * 0.05 - 0.04);
    const skin = sh("#7d8a6a"), skinDark = sh("#5d6a4c"), shell = sh("#6a5434"), line = sh("#3b301f");
    const stroke = Math.sin(v.ph);
    // the far flippers, a shade darker, behind the shell
    ctx.fillStyle = skinDark;
    ctx.save(); ctx.translate(20, 2); ctx.rotate(0.15 - stroke * 0.45); ctx.fill(P(TURTLE_FLIPPER)); ctx.restore();
    ctx.save(); ctx.translate(-36, 5); ctx.rotate(-0.2 + stroke * 0.2); ctx.fill(P(TURTLE_BACKFLIP)); ctx.restore();
    ctx.fillStyle = skin; ctx.fill(P(TURTLE_HEAD));
    ctx.fillStyle = skinDark;
    for (const [hx, hy, r] of [[58, -6, 2.2], [64, -8, 1.8], [52, -4, 1.8], [68, -3, 1.6], [46, 0, 1.6]]) { ctx.beginPath(); ctx.arc(hx, hy, r, 0, TAU); ctx.fill(); }
    eye(67, -5.5, 2, "#1c1a14");
    ctx.strokeStyle = line; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(77, -0.5); ctx.quadraticCurveTo(72, 1.5, 68, 1); ctx.stroke();
    ctx.fillStyle = sh("#d8c890"); ctx.fill(P(TURTLE_PLASTRON));
    ctx.fillStyle = shell; ctx.fill(P(TURTLE_SHELL));
    ctx.save(); ctx.clip(P(TURTLE_SHELL));
    ctx.fillStyle = "rgba(255,230,170,0.12)"; ctx.beginPath(); ctx.ellipse(2, -22, 30, 8, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = line; ctx.lineWidth = 1.6; ctx.lineCap = "round"; ctx.stroke(P(TURTLE_PLATES));
    ctx.restore();
    // the near flippers in front of the shell
    ctx.fillStyle = skin;
    ctx.save(); ctx.translate(26, 5); ctx.rotate(0.1 + stroke * 0.5); ctx.fill(P(TURTLE_FLIPPER)); ctx.restore();
    ctx.save(); ctx.translate(-32, 8); ctx.rotate(-0.1 - stroke * 0.2); ctx.fill(P(TURTLE_BACKFLIP)); ctx.restore();
    ctx.restore();
  }

  // A manta seen from the side as it flies through the water. Both wings beat together, the way real mantas swim
  // (Fish et al. 2016): the downstroke is quicker than the upstroke (43% against 57% of a beat), it glides a moment at
  // the top, the wing tips go higher above the body than below it and lag behind the base like a wave running out
  // along the wing, and the body stays level, only pitching a little: nose up on the downstroke, down on the upstroke.
  // stroke(c): where the wings are at point c (0..1) of a beat, 1 = up, -1 = down
  function mantaStroke(c) {
    c = ((c % 1) + 1) % 1;
    if (c < 0.43) return Math.cos(Math.PI * c / 0.43);
    return -Math.cos(Math.PI * Math.min(1, (c - 0.43) / 0.57 / 0.85));
  }
  const MANTA_BODY = "M 31 0 C 30 -3.6 25 -6 16 -6.8 C 4 -7.4 -10 -5.8 -20 -3.4 C -25 -2.2 -29 -1 -32 0 C -27 2 -20 3.6 -12 4.8 C 0 6.6 14 7 23 5 C 28 3.8 31 2 31 0 Z";
  const MANTA_BELLY = "M 31 0 C 24 1.6 10 1.4 -4 1.2 C -16 1 -24 0.6 -32 0 C -27 2 -20 3.6 -12 4.8 C 0 6.6 14 7 23 5 C 28 3.8 31 2 31 0 Z";
  function drawManta(v) {
    const L = v.size, c = v.ph * 1.3 / TAU;                            // about 0.3 beats a second, as measured
    const base = mantaStroke(c), tip = mantaStroke(c - 0.07);          // the tip follows the base a little later
    const lead = mantaStroke(c + 0.03);
    const down = (c % 1 + 1) % 1 < 0.43;
    ctx.save();
    ctx.translate(v.x, v.y + v.yOff);
    ctx.scale(faceOf(v), 1);
    ctx.rotate((down ? -1 : 1) * 0.035 * Math.abs(Math.sin(Math.PI * base)));
    const back = sc("#2a3846"), white = sc("#dce6eb");
    // One wing, from the shoulder to the tip. We look down on the manta a little, so a wing that is level still shows its
    // top; and the front edge goes ahead of the back edge, so it twists through the middle and never folds up to a line.
    const lift = (p, out, near) => -L * ((p > 0 ? near > 0 ? 0.42 : 0.35 : near > 0 ? 0.2 : 0.26) * p * out ** 1.3 - (near > 0 ? 0.15 : -0.05) * out);
    const wing = (dx, near, col) => {
      const k = near > 0 ? 1 : 0.82, tx = -L * 0.1 + dx, ty = lift(tip, 1, near) * k;
      // the middle goes along with the tip and never past it, so the wing keeps the shape of a wing on its way through
      const along = v => ty < 0 ? Math.max(ty * 1.05, Math.min(ty * 0.38, v)) : Math.min(ty * 1.05, Math.max(ty * 0.38, v));
      const a = along(lift(lead, 0.55, near) * k), b = along(lift(base, 0.5, near) * k + L * 0.012);
      const path = new Path2D(); path.moveTo(L * 0.2 + dx, -L * 0.012);
      path.bezierCurveTo(L * 0.16 + dx, a * 0.5, L * 0.06 + dx, a * 1.25, tx, ty);
      path.bezierCurveTo(tx + L * 0.015, ty * 0.55 + b * 0.45, -L * 0.13 + dx, b * 0.7, -L * 0.26 + dx, -L * 0.012);
      path.quadraticCurveTo(-L * 0.04 + dx, -L * 0.03, L * 0.2 + dx, -L * 0.012); path.closePath();
      fillWith(path, col);
      // raised high, the near wing shows its white underside, with a dark edge
      const up = Math.max(0, Math.min(1, Math.min(tip, base, lead) * 2.4 - 1.1));
      if (near > 0 && up > 0) {
        const pale = new Path2D(); pale.moveTo(L * 0.165, -L * 0.03);
        pale.bezierCurveTo(L * 0.13, a * 0.5, L * 0.05, a * 1.1, tx + L * 0.012, ty * 0.84);
        pale.bezierCurveTo(L * 0.0, ty * 0.5, -L * 0.02, b * 0.55, -L * 0.1, -L * 0.02); pale.closePath();
        ctx.save(); ctx.globalAlpha *= up; paintInside(path, white, pale); ctx.restore();
      }
    };
    // the far wing first, a little behind, then the tail with the small fin at its root
    wing(L * 0.03, -1, sc("#3a4a58"));
    ctx.strokeStyle = back; ctx.lineWidth = Math.max(1, L * 0.012); ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(-L * 0.28, 0); ctx.quadraticCurveTo(-L * 0.42, Math.sin(v.ph * 2) * L * 0.02, -L * 0.52, L * 0.01); ctx.stroke();
    ctx.save(); ctx.scale(L / 100, L / 100);
    fillWith(P("M -21 -3 C -24 -6 -27 -7.4 -31 -7.4 C -30 -5 -30 -2 -31 0 Z"), back);
    // the flat body: dark above, white below, with five gill slits behind the head
    fillWith(P(MANTA_BODY), back); fillWith(P(MANTA_BELLY), white);
    ctx.strokeStyle = sc("#2a3947"); ctx.lineWidth = 0.5; ctx.stroke(P("M 18 2.6 L 17.2 5 M 15.5 2.7 L 14.7 5.3 M 13 2.8 L 12.2 5.5 M 10.5 2.9 L 9.7 5.6 M 8 3 L 7.2 5.6"));
    ctx.restore();
    // the near wing, and the white shoulder mark behind the head
    wing(0, 1, back);
    ctx.save(); ctx.scale(L / 100, L / 100); fillWith(P("M 21 -4.4 C 18 -2.4 14 -1.6 9.6 -1.8 C 12 -3.4 16 -4.8 21 -4.4 Z"), white); ctx.restore();
    // the two head fins, curled forward on either side of the wide mouth
    ctx.fillStyle = back;
    for (const [y, r] of [[-L * 0.02, -0.25], [L * 0.02, 0.25]]) {
      ctx.save(); ctx.translate(L * 0.268, y); ctx.rotate(r);
      ctx.beginPath(); ctx.moveTo(0, -L * 0.012); ctx.quadraticCurveTo(L * 0.08, -L * 0.02, L * 0.085, L * 0.005);
      ctx.quadraticCurveTo(L * 0.06, L * 0.0, L * 0.05, L * 0.015); ctx.quadraticCurveTo(L * 0.02, L * 0.018, 0, L * 0.012); ctx.quadraticCurveTo(-L * 0.02, 0, 0, -L * 0.012); ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = sca("#0c1218", 0.9); ctx.beginPath(); ctx.ellipse(L * 0.31, 0, L * 0.012, L * 0.018, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = sc("#3b4b59"); ctx.beginPath(); ctx.arc(L * 0.235, -L * 0.02, Math.max(1.2, L * 0.014), 0, TAU); ctx.fill();
    eye(L * 0.235, -L * 0.02, Math.max(0.8, L * 0.01), "#0a0e12");
    ctx.restore();
  }


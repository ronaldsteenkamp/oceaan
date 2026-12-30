  // ---- surface, food, coins and currents ---------------------------------
  // the water line; in the Wadden Sea the tide moves it down and up (tideDrop, 14-wave13-tide.js)
  // swell (0..1, updateStorm) makes the waves higher in a storm.
  let swell = 0;
  function waveY(x) {
    const y = tideDrop() + 14 * u + Math.sin(x * 0.018 + t * 1.4) * 3 * u + Math.sin(x * 0.006 - t * 0.8) * 5 * u;
    return swell ? y + swell * (13 + Math.sin(x * 0.0105 + t * 1.9) * 11 + Math.sin(x * 0.027 - t * 2.6) * 4) * u : y;
  }

  function drawSurface(k, dtSec) {
    if (!water.surface) return;
    const S = scene;
    ctx.fillStyle = `rgba(${water.ray},${0.12 + 0.18 * day})`;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    for (let x = 0; x <= W + 10; x += 10) ctx.lineTo(x, waveY(x));
    ctx.lineTo(W, 0);
    ctx.closePath();
    ctx.fill();
    drawTideSky();
    if (swell > 0.02) drawStormSky();
    ctx.strokeStyle = `rgba(255,255,255,${0.15 + 0.35 * day})`; ctx.lineWidth = 1.5 * u;
    ctx.beginPath();
    for (let x = 0; x <= W + 10; x += 10) x ? ctx.lineTo(x, waveY(x)) : ctx.moveTo(x, waveY(x));
    ctx.stroke();
    ctx.strokeStyle = `rgba(255,255,255,${0.06 + 0.12 * day})`; ctx.lineWidth = u;
    ctx.beginPath();
    for (let i = 0; i < 30; i++) {
      const x = ((i * 97 + t * 12 * (i % 3 + 1)) % (W + 60)) - 30, y = waveY(x) + (6 + (i * 13) % 26) * u;
      ctx.moveTo(x, y); ctx.lineTo(x + (8 + (i % 5) * 3) * u, y + Math.sin(t * 2 + i) * 1.5 * u);
    }
    ctx.stroke();

    for (const f of S.floes) {
      f.x += (f.sp + current * 0.2) * u * k;
      if (f.x - f.w / 2 > W + 20) f.x = -f.w / 2 - 10;
      if (f.x + f.w / 2 < -20) f.x = W + f.w / 2;
      if (f.dip) f.dip *= Math.pow(0.95, k);
      const top = waveY(f.x) - 4 * u + (f.dip || 0);
      const g = ctx.createLinearGradient(0, top, 0, top + f.d);
      g.addColorStop(0, "rgba(240,250,255,0.97)");
      g.addColorStop(1, "rgba(150,200,225,0.9)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(f.x - f.w / 2, top);
      for (let i = 0; i <= 10; i++) ctx.lineTo(f.x - f.w / 2 + (i / 10) * f.w, top + f.d * (i === 0 || i === 10 ? 0.3 : 0.55 + 0.45 * Math.abs(Math.sin(i * 1.7 + f.seed))));
      ctx.lineTo(f.x + f.w / 2, top);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "rgba(250,253,255,0.95)";
      ctx.fillRect(f.x - f.w / 2, 0, f.w, Math.max(0, top));
    }

    // a boat drifts over now and then, with a fishing line
    S.boatTimer -= dtSec;
    if (!S.boat && S.boatTimer <= 0) {
      const dir = Math.random() < 0.5 ? 1 : -1;
      S.boat = { dir, L: (90 + Math.random() * 60) * u, x: dir > 0 ? -150 * u : W + 150 * u, line: H * (0.25 + Math.random() * 0.2) };
    }
    if (S.boat) {
      const b = S.boat;
      // the boat drifts slowly while it fishes, and speeds off once it has caught something
      b.x += b.dir * (b.done ? 1.1 : 0.35) * u * k;
      const y = waveY(b.x);
      ctx.strokeStyle = "rgba(230,240,240,0.35)"; ctx.lineWidth = 0.8;
      const hx = b.x + b.L * 0.3 + Math.sin(t * 0.7) * 6 * u * (b.caught ? 0.3 : 1), hy = y + b.line;
      b.hx = hx; b.hy = hy;
      ctx.beginPath(); ctx.moveTo(b.x + b.L * 0.3, y + 2 * u); ctx.lineTo(hx, hy); ctx.stroke();
      ctx.strokeStyle = "rgba(200,205,210,0.8)"; ctx.lineWidth = 1.5 * u;
      ctx.beginPath(); ctx.arc(hx - 3 * u, hy, 3 * u, 0, Math.PI); ctx.stroke();
      if (!b.caught && !b.done) {
        ctx.fillStyle = sh("#c96a6a");
        ctx.beginPath(); ctx.ellipse(hx - 6 * u, hy - 2 * u, 2 * u, 3.5 * u, 0.4, 0, TAU); ctx.fill();
        // a fish that reaches the bait bites (shinies are lucky and never get caught)
        for (const sp of S.species) {
          if (sp.lantern || sp.predator || sp.size > 12) continue;
          const i = sp.fish.findIndex(f => !f.shiny && Math.hypot(f.x - (hx - 5 * u), f.y - hy) < 9 * u);
          if (i >= 0) {
            const f = sp.fish.splice(i, 1)[0];
            b.caught = { main: sp.main, dark: sp.dark, L: sp.size * u * f.scale, ph: 0 };
            for (let n = 0; n < 6; n++) bubbles.push({ x: hx, y: hy, r: (1 + Math.random() * 2) * u, ph: Math.random() * TAU });
            break;
          }
        }
      }
      if (b.caught) {
        // reel it in: the line gets shorter until the fish is out of the water
        b.line = Math.max(4 * u, b.line - 0.8 * u * k);
        b.caught.ph += 0.7 * k;
        drawFishShape(hx - 4 * u, hy + b.caught.L * 0.95, -Math.PI / 2 + Math.sin(b.caught.ph) * 0.5, b.caught.L, b.caught.main, b.caught.dark, b.caught.ph * 2, false);
        if (b.line <= 4 * u) {
          b.caught = null; b.done = true;
          for (let n = 0; n < 2; n++) ripples.push({ x: hx + (n - 0.5) * 8 * u, r: 1, a: 0.7 });
        }
      }
      ctx.save();
      ctx.translate(b.x, y);
      ctx.rotate(Math.sin(t * 1.2) * 0.03);
      ctx.fillStyle = "rgba(10,20,28,0.85)";
      ctx.beginPath();
      ctx.moveTo(-b.L * 0.5, -2 * u);
      ctx.quadraticCurveTo(-b.L * 0.45, b.L * 0.14, 0, b.L * 0.16);
      ctx.quadraticCurveTo(b.L * 0.45, b.L * 0.14, b.L * 0.55, -2 * u);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      if (Math.random() < 0.15 * k) bubbles.push({ x: b.x - b.dir * b.L * 0.5, y: y + 8 * u, r: (1 + Math.random() * 2) * u, ph: Math.random() * TAU });
      if ((b.dir > 0 && b.x > W + 160 * u) || (b.dir < 0 && b.x < -160 * u)) { S.boat = null; S.boatTimer = 25 + Math.random() * 35; }
    }

    // a gull's shadow flits across the surface
    S.gullTimer -= dtSec;
    if (!S.gull && S.gullTimer <= 0) { const dir = Math.random() < 0.5 ? 1 : -1; S.gull = { dir, x: dir > 0 ? -40 : W + 40 }; }
    if (S.gull) {
      const gl = S.gull;
      gl.x += gl.dir * 3.5 * u * k;
      const y = waveY(gl.x) - 5 * u, w = 14 * u, flap = Math.sin(t * 10) * 4 * u;
      ctx.strokeStyle = "rgba(10,20,30,0.25)"; ctx.lineWidth = 2.5 * u; ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(gl.x - w, y - flap); ctx.quadraticCurveTo(gl.x - w * 0.4, y - 3 * u, gl.x, y); ctx.quadraticCurveTo(gl.x + w * 0.4, y - 3 * u, gl.x + w, y - flap);
      ctx.stroke();
      if (gl.x < -60 || gl.x > W + 60) { S.gull = null; S.gullTimer = 12 + Math.random() * 25; }
    }

    // sea otters float on their backs
    for (const o of S.otters) {
      o.x += (o.vx + current * 0.3) * u * k;
      if (o.x < 30) o.vx = Math.abs(o.vx);
      if (o.x > W - 30) o.vx = -Math.abs(o.vx);
      const recolor = o.shiny && beginShiny(o.shiny);
      drawOtter(o, k);
      if (recolor) endShiny(o.shiny, o);
    }
  }

  // A sea otter on its back, belly up. In turn it rests with its shell, cracks it on a stone on its belly and eats what is
  // in it (without a shell it rubs its cheeks clean), and rolls round to rinse its fur. It peeks up when the diver comes.
  const OTT_BODY = "M -57 1 C -50 -10 -30 -17 0 -18 C 22 -18 42 -16 56 -10 L 58 8 C 44 15 20 18 0 17 C -30 16 -50 11 -57 1 Z";
  const OTT_TAIL = "M -48 -6 C -62 -7 -80 -9 -98 -6 C -102 -4 -102 0 -98 2 C -80 5 -62 7 -48 8 Z";
  const OTT_FOOT = "M -4 2 C -6 -6 -11 -12 -13 -18 C -9 -22 0 -22 5 -18 C 4 -10 5 -4 6 2 Z";
  function drawOtter(o, k) {
    const s = o.s, round = ((t + o.ph * 5) % 30 + 30) % 30, on = (from, to) => smooth01(Math.max(0, Math.min(1, (round - from) / 0.6, (to - round) / 0.6)));
    const work = k > 0 ? on(10, o.shell ? 16 : 20) : 0, eats = k > 0 && o.shell ? on(16, 20) : 0, roll = k > 0 && round > 24 && round < 26.4 ? smooth01((round - 24) / 2.4) * TAU : 0;
    o.act = roll ? "rolt" : eats > 0 ? "eet" : work > 0 ? o.shell ? "kraakt" : "poetst" : "rust";
    o.peek = (o.peek || 0) + ((k > 0 && near(o.x, waveY(o.x), 130 * u) > 0 ? 1 : 0) - (o.peek || 0)) * Math.min(1, 0.06 * k);
    const up = Math.cos(roll), fur = sh("#5a3e2a"), face = sh("#c9b49a"), shell = sh("#e6c9a8");
    const tap = o.shell ? Math.abs(Math.sin(t * 9)) * work : 0, rub = o.shell ? 0 : work;
    ctx.save();
    ctx.translate(o.x, waveY(o.x) + 2 * u); ctx.scale(s / 100, s / 100);
    ctx.rotate(Math.sin(t * 1.4 + o.ph) * 0.08);
    fillWith(bendP(OTT_TAIL, x => Math.sin(t * 1.8 + o.ph + x * 0.03) * 4 * ((-48 - x) / 50)), fur);
    // the webbed hind feet stick up out of the water; they go round with it when it rolls
    const facing = draw => { if (up > 0.05) { ctx.save(); ctx.scale(1, up); draw(); ctx.restore(); } };
    facing(() => { for (const [x, a, col] of [[-28, 0.15, "rgba(0,0,0,0.18)"], [-40, -0.25, null]]) { ctx.save(); ctx.translate(x, -9); ctx.rotate(a + Math.sin(t * 1.1 + o.ph + x) * 0.1); fillWith(P(OTT_FOOT), fur); if (col) fillWith(P(OTT_FOOT), col); ctx.restore(); } });
    fillWith(P(OTT_BODY), fur);
    // the paler chest, and the part of the body that lies under water
    if (up > 0) { ctx.save(); ctx.clip(P(OTT_BODY)); ctx.globalAlpha *= 0.45 * up; ctx.fillStyle = face; ctx.beginPath(); ctx.ellipse(44, -14 * up, 26, 11, 0.1, 0, TAU); ctx.fill(); ctx.restore(); }
    ctx.save(); ctx.clip(P(OTT_BODY)); ctx.fillStyle = "rgba(30,80,120,0.3)"; ctx.fillRect(-120, 5, 240, 40); ctx.restore();
    // the head: round, with small ears, a pale face, a broad nose and stiff whiskers
    // it looks along its belly to its feet
    ctx.save(); ctx.translate(63, -7 - 3 * o.peek); ctx.scale(-1, 1); ctx.rotate(-0.8 + 0.45 * o.peek * up - 0.1 * eats);
    ctx.fillStyle = fur; ctx.beginPath(); ctx.arc(-8, -14.5, 4.4, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(-1, 0, 17.4, 0, TAU); ctx.fill();
    if (up > 0.05) {
      ctx.save(); ctx.translate(0, Math.sin(roll) * 9); ctx.scale(1, up);
      ctx.fillStyle = face; ctx.beginPath(); ctx.ellipse(2.5, 0, 14, 15.4, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.28)"; ctx.beginPath(); ctx.ellipse(11, 4, 7, 6.4, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = "#111"; ctx.beginPath(); ctx.ellipse(16.4, 0, 3.4, 2.8, 0.3, 0, TAU); ctx.fill();
      ctx.strokeStyle = "#111"; ctx.lineWidth = 1; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(16, 3); ctx.quadraticCurveTo(13, 7.5 + eats * Math.sin(t * 11), 8, 6); ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,0.75)"; ctx.lineWidth = 0.8; ctx.beginPath(); for (const a of [-3, 1, 5]) { ctx.moveTo(12, 3 + a * 0.4); ctx.lineTo(23, 5 + a * 1.4); } ctx.stroke();
      eye(8, -5.4, 2.4, "#111");
      ctx.restore();
    }
    ctx.restore();
    // its paws: folded on the chest around the shell, banging it on the stone, or up at its mouth or cheeks
    facing(() => {
      const mouth = Math.max(eats * (0.75 + 0.25 * Math.sin(t * 5)), rub * (0.8 + 0.2 * Math.sin(t * 8)));
      const hx = 31 + mouth * 15, hy = -25 - tap * 13 + (rub > 0 ? Math.sin(t * 8) * 3 * rub : 0) + mouth * 5;
      if (o.shell && work > 0.02) { ctx.fillStyle = shell; ctx.beginPath(); ctx.ellipse(33, -18, 9 * work, 5 * work, 0, 0, TAU); ctx.fill(); ctx.fillStyle = "rgba(20,30,40,0.55)"; ctx.fill(); }
      ctx.strokeStyle = fur; ctx.lineCap = "round"; ctx.lineWidth = 9;
      ctx.beginPath(); ctx.moveTo(43, -10); ctx.quadraticCurveTo(48, -20 - tap * 6, hx + 5, hy + 2); ctx.stroke();
      if (o.shell) { ctx.fillStyle = shell; ctx.beginPath(); ctx.arc(hx, hy - 3, 8, 0, TAU); ctx.fill(); ctx.strokeStyle = "rgba(90,50,30,0.35)"; ctx.lineWidth = 1.2; ctx.beginPath(); for (const a of [-0.7, 0, 0.7]) { ctx.moveTo(hx, hy + 3); ctx.lineTo(hx + Math.sin(a) * 9, hy - 3 - Math.cos(a) * 7); } ctx.stroke(); }
      ctx.strokeStyle = fur; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(18, -8); ctx.quadraticCurveTo(16, -20 - tap * 6, hx - 6, hy + 2); ctx.stroke();
    });
    ctx.restore();
    if (roll && Math.random() < 0.12 * k) ripples.push({ x: o.x + (Math.random() - 0.5) * s, r: 1, a: 0.5 });
  }

  function updateAndDrawFood(k) {
    if (feeding && pointer.active && Math.random() < 0.5 * k && food.length < 90) {
      const fy = Math.max(pointer.y, (water.surface ? waveY(pointer.x) : 0) + 8 * u);
      food.push({ x: pointer.x + (Math.random() - 0.5) * 20 * u, y: fy + (Math.random() - 0.5) * 10 * u, ph: Math.random() * TAU, r: (1 + Math.random()) * u });
    }
    // food draws in new fish from the nearest side
    if (feeding && pointer.active) {
      scene.feedT = (scene.feedT || 0) + k / 60;
      if (scene.feedT > 6) { scene.feedT = 0; bringNewcomers(); }
    }
    ctx.fillStyle = sh("#e3c98f", -0.1);
    food = food.filter(p => {
      if (p.eaten) return false;
      p.y += 0.3 * u * k;
      p.x += (Math.sin(t * 2 + p.ph) * 0.2 + current * 0.6) * k;
      if (p.y > sandY(p.x) + 4 * u) return false;
      ctx.beginPath(); ctx.ellipse(p.x, p.y, p.r * 1.4, p.r * 0.8, p.ph, 0, TAU); ctx.fill();
      return true;
    });
  }

  function updateAndDrawCoins(k) {
    coins = coins.filter((c, i) => {
      if (!c.landed) {
        c.vy += 0.05 * u * k;
        c.vx *= Math.pow(0.98, k); c.vy *= Math.pow(0.985, k);
        c.x += c.vx * k; c.y += c.vy * k; c.rot += c.spin * k;
        const g = sandY(c.x) + 5 * u;
        if (c.y >= g) { c.y = g; c.landed = true; }
      } else c.life -= k / 60;
      ctx.globalAlpha = Math.max(0, Math.min(1, c.life));
      // a coin with a rim and a raised middle, a soft shine around it, and a glint when it turns its face to you
      const turn = Math.abs(Math.cos(c.rot)), cw = c.r * Math.max(0.15, turn);
      if (!c.landed && i % 3 === 0) glow(c.x, c.y, c.r * 2.8, "255,206,100", 0.5);
      ctx.fillStyle = sh("#d99a2a", -0.1);
      ctx.beginPath(); ctx.ellipse(c.x, c.y, cw, c.r, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = sh("#f7d267", -0.1);
      ctx.beginPath(); ctx.ellipse(c.x - cw * 0.06, c.y - c.r * 0.06, cw * 0.74, c.r * 0.74, 0, 0, TAU); ctx.fill();
      if (turn > 0.9) star(c.x - cw * 0.3, c.y - c.r * 0.35, c.r * 0.9 * (turn - 0.9) * 10, "rgba(255,252,230,0.95)");
      ctx.globalAlpha = 1;
      return c.life > 0;
    });
  }

  function chestBurst(g) {
    const s = g.s, y = sandY(g.x) + s * 0.12 - s * 0.6;
    for (let i = 0; i < 26; i++) {
      const a = -Math.PI / 2 + (Math.random() - 0.5) * 1.6, v = (2 + Math.random() * 3) * u;
      coins.push({ x: g.x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: s * 0.09, rot: Math.random() * TAU, spin: 0.1 + Math.random() * 0.2, life: 4 + Math.random() * 3 });
    }
    for (let i = 0; i < 30; i++) bubbles.push({ x: g.x + (Math.random() - 0.5) * s, y: y - Math.random() * s, r: (1 + Math.random() * 4) * u, ph: Math.random() * TAU });
    sfxChest();
    buzz(25);
  }

  function drawStreaks(k) {
    const a = Math.min(1, Math.abs(current) / 1.5);
    if (a < 0.08 || reduceMotion) return;
    if (!streaks.length) streaks = Array.from({ length: 28 }, () => ({ x: Math.random() * W, y: Math.random() * H * 0.85, l: (30 + Math.random() * 60) * u, sp: 4 + Math.random() * 4 }));
    const dir = Math.sign(current);
    ctx.strokeStyle = `rgba(255,255,255,${0.1 * a})`; ctx.lineWidth = u;
    ctx.beginPath();
    for (const s of streaks) {
      s.x += dir * s.sp * u * k * a;
      if (s.x > W + s.l) { s.x = -s.l; s.y = Math.random() * H * 0.85; }
      if (s.x < -s.l) { s.x = W + s.l; s.y = Math.random() * H * 0.85; }
      ctx.moveTo(s.x, s.y); ctx.lineTo(s.x - dir * s.l, s.y);
    }
    ctx.stroke();
  }

  // ---- everything that gives off light, drawn after the night falls -----
  // A soft round glow. The fading disc is drawn once per colour and then stamped with the wanted strength.
  const GLOWS = new Map();
  function glowSprite(rgb) {
    let c = GLOWS.get(rgb);
    if (!c) {
      c = document.createElement("canvas"); c.width = c.height = 128;
      const g2 = c.getContext("2d"), g = g2.createRadialGradient(64, 64, 0, 64, 64, 64);
      g.addColorStop(0, `rgba(${rgb},1)`); g.addColorStop(1, `rgba(${rgb},0)`);
      g2.fillStyle = g; g2.fillRect(0, 0, 128, 128);
      GLOWS.set(rgb, c);
    }
    return c;
  }
  function glow(x, y, r, rgb, a) {
    if (a <= 0.005 || !(r > 0)) return;
    const was = ctx.globalAlpha;
    ctx.globalAlpha = was * Math.min(1, a);
    ctx.drawImage(glowSprite(rgb), x - r, y - r, r * 2, r * 2);
    ctx.globalAlpha = was;
  }

  function drawLights(k) {
    const S = scene;
    ctx.globalCompositeOperation = "lighter";
    if (glowF > 0.05) {
      ctx.fillStyle = "rgb(120,240,255)";
      // glowing specks, grouped by brightness so each group is one fill
      const paths = [];
      for (let i = 0; i < S.snow.length; i += 2) {
        const p = S.snow[i], lv = Math.round((0.5 + 0.5 * Math.sin(t * 3 + p.ph * 5)) * 5);
        const path = paths[lv] || (paths[lv] = new Path2D());
        path.moveTo(p.x + p.r * 1.4, p.y); path.arc(p.x, p.y, p.r * 1.4, 0, TAU);
      }
      paths.forEach((path, lv) => { if (path) { ctx.globalAlpha = glowF * 0.6 * (lv / 5); ctx.fill(path); } });
      ctx.globalAlpha = 1;
    }
    if (glowF > 0.1) for (const j of S.jellies) glow(j.x, j.y - j.r * 0.3, j.r * 2.4, j.col, 0.3 * glowF);
    drawCombs(k, true);
    for (const sp of S.species) {
      if (!sp.lantern) continue;
      ctx.fillStyle = `rgba(140,230,255,${0.45 + 0.5 * glowF})`;
      ctx.beginPath();
      for (const f of sp.fish) {
        const L = sp.size * u * f.scale, a = f.face === undefined ? Math.atan2(f.vy, f.vx) : fishAngle(f), c = Math.cos(a), s = Math.sin(a), r = Math.max(0.8, L * 0.09);
        for (const o of [-0.5, 0, 0.5]) { const x = f.x + c * L * o, y = f.y + s * L * o + L * 0.22; ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, TAU); }
      }
      ctx.fill();
    }
    if (S.angler && S.angler.lx !== undefined) glow(S.angler.lx, S.angler.ly, S.angler.s * 1.6, "150,255,235", 0.25 + 0.4 * glowF);
    for (const g of S.ground) {
      // only a chest that stands open with its gold in it gives light
      if (g.kind === "chest" && g.opened && !g.mimic && g.open > 0.1) glow(g.x, sandY(g.x) - g.s * 0.5, g.s * 3, "255,200,100", 0.3 * night * g.open);
      if (g.kind === "vent") glow(g.x, sandY(g.x) - g.s * 1.3, g.s * 1.2, "255,120,50", 0.25 + 0.2 * night);
      if (g.kind === "arch" && g.eyes && g.eyeX !== undefined) {
        const open = Math.sin(t * 0.6 + g.x) > -0.85 ? 1 : 0.1;
        for (const sx of [-1, 1]) glow(g.eyeX + sx * g.s * 0.07, g.eyeY, g.s * 0.12, "220,255,120", (0.5 + 0.5 * glowF) * open);
      }
    }
    decorDo("lights", k);
    if (S.boat && night > 0.2) glow(S.boat.x, waveY(S.boat.x) - 2 * u, 40 * u, "255,210,140", 0.5 * night);
    if (night > 0.1) for (const h of S.hidden) if (h.found) glow(h.x, h.y - 4 * u, (26 + 40 * Math.max(0, h.flash || 0)) * u, "255,214,110", (0.16 + 0.5 * Math.max(0, h.flash || 0)) * night);
    if (S.ghost) shinyDraw(S.ghost, () => drawGhost(k));
    if (S.kraken.active && S.kraken.eye) glow(S.kraken.eye.x, S.kraken.eye.y, 90 * u, "255,200,60", 0.35 * S.kraken.reach);
    if (S.serpent && S.serpent.active) shinyDraw(S.serpent, drawSerpentLight);
    drawShinies();
    for (const g of S.ground) {
      if (g.kind === "volcano") {
        glow(g.x, sandY(g.x) + 8 * u - g.s * 1.1, g.s * (0.9 + g.erupt), "255,120,40", 0.3 + 0.4 * g.erupt);
        for (const p of g.lava) if (!p.rest) glow(p.x, p.y, p.r * 3.4, "255,140,60", 0.3 * Math.min(1, p.life * 1.5));
      }
      wonderLight(g, k);
      if (g.kind === "city" && g.lampX !== undefined) glow(g.lampX, g.lampY, g.s * 1.2, "255,220,140", 0.15 + 0.35 * glowF);
    }
    abyssGlows = abyssGlows.filter(p => {
      p.y += p.vy * k; p.life += 0.01 * k;
      if (p.y < H * 0.45) return false;
      glow(p.x, p.y, p.r * 4, p.col, 0.6 * Math.min(1, p.life) * Math.min(1, (p.y - H * 0.45) / (H * 0.15)));
      return true;
    });
    if (water.surface && night > 0.05) glow(S.moon.x, waveY(S.moon.x) + 34 * u, 70 * u, "240,240,220", 0.22 * night);
    if (diverMode) {
      // the diver's lamp turns with the diver; its beam is exactly the part of the ocean that goes into the logbook
      const d = diver, th = d.heading, c = lightCone();
      const lx = d.x + Math.cos(th) * 0.39 * DIVER_L * u, ly = d.y + Math.sin(th) * 0.39 * DIVER_L * u, len = c.len, spr = c.half;
      const strength = [0, 0.06, 0.08, 0.12][c.level] + [0, 0.2, 0.26, 0.32][c.level] * Math.max(night, water.glow ? 0.8 : 0);
      const g2 = ctx.createLinearGradient(lx, ly, lx + Math.cos(th) * len, ly + Math.sin(th) * len);
      g2.addColorStop(0, `rgba(255,248,215,${strength})`);
      g2.addColorStop(1, "rgba(255,248,215,0)");
      ctx.fillStyle = g2;
      ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(lx + Math.cos(th - spr) * len, ly + Math.sin(th - spr) * len); ctx.lineTo(lx + Math.cos(th + spr) * len, ly + Math.sin(th + spr) * len); ctx.closePath(); ctx.fill();
      glow(lx, ly, 10 * u, "255,248,220", 0.7);
    }
    const sl = subLamp();
    if (sl) {
      // the submarine's own beam; it comes up slowly as the submarine draws near, instead of reaching into view all at once
      const v = S.visitor;
      if (v) {
        v.lampOn = Math.min(1, (v.lampOn || 0) + 0.012 * k); if (k > 0) aimSubLamp(v, k);
        // in the dark the light in the cabin shines out of the windows
        const dim = Math.max(night, water.glow ? 0.8 : 0), L = v.size, f = faceOf(v);
        if (dim > 0.05) {
          ctx.fillStyle = `rgba(255,190,90,${(0.55 * dim).toFixed(3)})`;
          for (let i = 0; i < 3; i++) { const x = v.x + f * (-0.2 + i * 0.17) * L, y = v.y + v.yOff - L * 0.01; ctx.beginPath(); ctx.arc(x, y, L * 0.035, 0, TAU); ctx.fill(); glow(x, y, L * 0.11, "255,180,80", 0.4 * dim); }
        }
      }
      const strength = smooth(v ? v.lampOn : 1) * (0.1 + 0.36 * Math.max(night, water.glow ? 0.8 : 0));
      const g3 = ctx.createLinearGradient(sl.x, sl.y, sl.x + Math.cos(sl.th) * sl.len, sl.y + Math.sin(sl.th) * sl.len);
      g3.addColorStop(0, `rgba(255,244,200,${strength})`);
      g3.addColorStop(1, "rgba(255,244,200,0)");
      ctx.fillStyle = g3;
      ctx.beginPath(); ctx.moveTo(sl.x, sl.y); ctx.lineTo(sl.x + Math.cos(sl.th - sl.half) * sl.len, sl.y + Math.sin(sl.th - sl.half) * sl.len); ctx.lineTo(sl.x + Math.cos(sl.th + sl.half) * sl.len, sl.y + Math.sin(sl.th + sl.half) * sl.len); ctx.closePath(); ctx.fill();
      glow(sl.x, sl.y, 15 * u, "255,244,200", 0.8);
    }
    ctx.globalCompositeOperation = "source-over";
  }


  // ---- interaction -------------------------------------------------------
  // A tap starts a new ocean (or opens the chest), a long press feeds the fish, a drag stirs the water.
  let down = null, feedTimer = null;
  canvas.addEventListener("pointermove", e => {
    pointer.x = e.clientX; pointer.y = e.clientY; pointer.active = true; pointer.moved = performance.now(); pointer.known = true;
    if (down && !feeding && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 10) clearTimeout(feedTimer);
  });
  canvas.addEventListener("pointerleave", () => { pointer.active = false; feeding = false; clearTimeout(feedTimer); });
  canvas.addEventListener("pointerdown", e => {
    down = { x: e.clientX, y: e.clientY, time: performance.now() };
    pointer.x = e.clientX; pointer.y = e.clientY; pointer.active = true; pointer.known = true;
    clearTimeout(feedTimer);
    feedTimer = setTimeout(() => { if (down) feeding = true; }, 450);
  });
  canvas.addEventListener("pointerup", e => {
    clearTimeout(feedTimer);
    if (e.pointerType !== "mouse") pointer.active = false;
    const wasFeeding = feeding;
    feeding = false;
    if (!down || wasFeeding) { down = null; return; }
    const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
    const quick = performance.now() - down.time < 350;
    down = null;
    if (moved < 10 && quick) handleTap(e.clientX, e.clientY);
  });

  function handleTap(x, y) {
    const S = scene;
    if (mapT > 0) { mapT = Math.min(mapT, 0.5); return; }
    const hit = pickTarget(tapTargets().filter(o => Math.hypot(x - o.x, y - o.y) < o.r), x, y);
    if (hit) hit.act();
  }
  // Everything that can be tapped or opened, with its spot and how far around it a tap still counts. Finds can lie right
  // beside or even on top of each other; what has not been opened yet goes first, so one never keeps you from the other.
  function pickTarget(list, x, y) {
    let best = null, bd = 0;
    for (const o of list) {
      const d = Math.hypot(x - o.x, y - o.y);
      if (!best || (best.done && !o.done) || (best.done === o.done && d < bd)) { best = o; bd = d; }
    }
    return best;
  }
  function tapTargets() {
    const S = scene, out = [], add = (x, y, r, done, act) => out.push({ x, y, r, done: !!done, act });
    for (const h of S.hidden) if (!h.found && h.x !== undefined) add(h.x, h.y - 5 * u, 24 * u, false, () => foundHidden(h));
    for (const g of S.ground) {
      const y = sandY(g.x);
      // the map in the bottle can also be read once the treasure has been dug up
      if (g.kind === "bottle" && S.treasure) add(g.x, y - g.s * 0.3, g.s * 1.4, g.used, () => { g.used = true; mapT = 8; sfxChest(); });
      else if (g.kind === "clam") add(g.x, y - g.s * 0.35, g.s * 1.2, !(g.pearl === "gold" && g.open > 0.45), () => tapClam(g.x, y - g.s * 0.35, g));
      else if (g.kind === "chest") add(g.x, y - g.s * 0.4, g.s * 1.2, g.opened, () => tapChest(g));
      for (const p of w13Spots(g)) add(p[0], p[1], p[2], g.used, () => tapWave13(p[0], p[1], g));
    }
    if (S.treasure && !S.treasure.dug) add(S.treasure.x, sandY(S.treasure.x), 45 * u, false, dig);
    return out;
  }
  function foundHidden(hid) {
    const S = scene;
    hid.found = true; hid.flash = 1;
    sfxChest();
    const nf = S.hidden.filter(h => h.found).length;
    toast(nf < S.hidden.length ? L(`Verstopt zeepaardje gevonden! ${nf} van ${S.hidden.length}`, `Hidden seahorse found! ${nf} of ${S.hidden.length}`) : L("Alle verstopte zeepaardjes gevonden!", "All hidden seahorses found!"));
    if (S.hidden.every(h => h.found)) {
      seen("task");
      buzz([40, 50, 40, 50, 80]);
      for (let i = 0; i < 20; i++) { const a = -Math.PI / 2 + (Math.random() - 0.5) * 2, v = (1 + Math.random() * 3) * u; coins.push({ x: hid.x, y: hid.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 4 * u, rot: Math.random() * TAU, spin: 0.2, life: 4 }); }
    }
  }
  function tapChest(chest) {
    if (!chest.opened) {
      const near = diverMode && Math.hypot(diver.x - chest.x, diver.y - (sandY(chest.x) - chest.s * 0.4)) < 160 * u;
      if (near) openChest(chest);
      else toast(L("Zwem met je duiker naar de kist om hem open te maken", "Swim to the chest with your diver to open it"));
    } else if (chest.revealed && !chest.mimic) chestBurst(chest);
  }
  canvas.addEventListener("pointercancel", () => { pointer.active = false; down = null; feeding = false; clearTimeout(feedTimer); });
  canvas.addEventListener("contextmenu", e => e.preventDefault());

  document.getElementById("welcomeGo").addEventListener("click", () => { welcomeEl.hidden = true; store.set("oceaan-welkom", true); startBeckonTimer(); introTip(); });
  if (!store.get("oceaan-welkom", false)) welcomeEl.hidden = false;

  // Arrow keys steer the diver (and call it in); Enter opens whatever the diver touches.
  const keys = { ArrowLeft: 0, ArrowRight: 0, ArrowUp: 0, ArrowDown: 0 };
  addEventListener("keyup", e => { if (e.key in keys) keys[e.key] = 0; });
  function diverInteract() {
    if (mapT > 0) { mapT = Math.min(mapT, 0.5); return; }
    const best = pickTarget(tapTargets().filter(o => Math.hypot(o.x - diver.x, o.y - diver.y) < 90 * u), diver.x, diver.y);
    if (best) best.act();
    else toast(L("Zwem dichter naar iets om mee te spelen, zoals een kist, fles of zeepaardje", "Swim closer to something to play with, such as a chest, bottle or seahorse"));
  }

  addEventListener("keydown", e => {
    if (e.key === "Escape") {
      if (waterPickEl && !waterPickEl.hidden) { closeWaterPick(); return; }
      if (!panelEl.hidden && webShown()) { if (!webClear()) closePanel(); return; }
      if (!panelEl.hidden && detailOpen) { closeDetail(); return; }
      if (!panelEl.hidden) closePanel();
      welcomeEl.hidden = true;
      if (!photoView.hidden) closePhoto();
      return;
    }
    const focusTag = document.activeElement && document.activeElement.tagName;
    if (!panelEl.hidden && panelTab === "log" && (e.key === "ArrowLeft" || e.key === "ArrowRight") && focusTag !== "INPUT") {
      if (!detailOpen) { e.preventDefault(); turnBook(e.key === "ArrowRight" ? 1 : -1); return; }
      if (detailKey) { e.preventDefault(); detailStep(e.key === "ArrowRight" ? 1 : -1); return; }
    }
    if (e.key in keys && focusTag !== "INPUT") {
      e.preventDefault();
      keys[e.key] = 1;
      if (!diverMode) diverBtn.click();
      return;
    }
    // D calls the diver, or sends it away again
    if ((e.key === "d" || e.key === "D") && focusTag !== "INPUT" && !e.ctrlKey && !e.metaKey) { e.preventDefault(); diverBtn.click(); return; }
    if (focusTag !== "INPUT" && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const k = e.key.toLowerCase();
      if (k === "l") { e.preventDefault(); bookBtn.click(); return; }
      if (k === "h") { e.preventDefault(); hudBtn.click(); return; }
      if (k === "b" && rewards.has("gv")) { e.preventDefault(); callVisitor(); return; }
      if (k === "m" && rewards.has("gm")) { e.preventDefault(); callMoment(); return; }
      if (k === "f" && photoView.hidden) { e.preventDefault(); photoBtn.click(); return; }
      if (k === "g") { e.preventDefault(); if (!soundBtn.disabled) soundBtn.click(); return; }
    }
    if ((e.key === "e" || e.key === "E") && focusTag !== "INPUT") { e.preventDefault(); if (diverMode) diverInteract(); else diverBtn.click(); return; }
    if ((e.key === "s" || e.key === "S") && diverMode && panelEl.hidden && photoView.hidden && focusTag !== "INPUT" && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); holdStill(); return; }
    if ((e.key === "q" || e.key === "Q") && diverMode && focusTag !== "INPUT") { e.preventDefault(); sonarPing(); return; }
    if ((e.key === "r" || e.key === "R") && focusTag !== "INPUT" && !e.ctrlKey && !e.metaKey && photoView.hidden) {
      // a tap of R gives a random ocean; holding it down lets you choose the water (with the Globetrotter reward)
      e.preventDefault();
      if (e.repeat || rHold) return;
      rHold = { fired: false, timer: setTimeout(() => { if (rHold) { rHold.fired = true; tryNewOcean(true); } }, HOLD_MS) };
    }
  });
  addEventListener("keyup", e => {
    if ((e.key !== "r" && e.key !== "R") || !rHold) return;
    clearTimeout(rHold.timer);
    if (!rHold.fired) tryNewOcean(false);
    rHold = null;
  });

  addEventListener("hashchange", () => {
    const s = seedFromHash();
    if (s !== null && s !== seed) newVariant(s, true);
  });

  let resizeTimer;
  addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 150);
  });

  // ---- save PNG ----------------------------------------------------------
  let downloads;
  if (window.claude && typeof window.claude.use === "function") {
    window.claude.use("downloads").then(d => { downloads = d; }).catch(() => {});
  }

  // If the browser takes the drawing surface away (it can, when memory is short), clear the saved layers so everything is drawn fresh.
  canvas.addEventListener("contextlost", e => { e.preventDefault(); discoverPause = false; });
  canvas.addEventListener("contextrestored", () => { if (scene) scene.layers = {}; shinyBufs.clear(); thumbCache.clear(); });

  // ---- a snapshot when something new is found -------------------------------
  // Something special (your very first find, a shiny, something rare, every 50th find) gets the big moment: a picture of
  // the diver and the find together moves to the middle while the ocean holds still, turns into the logbook picture and
  // flies into the book. Ordinary finds get a small polaroid that pops up where they were found and flies into the book
  // while the ocean keeps moving.
  const discoverEl = document.getElementById("discover"), dcFrame = discoverEl.querySelector(".dc-frame");
  const dcShot = discoverEl.querySelector(".dc-shot"), dcThumb = discoverEl.querySelector(".dc-thumb"), dcName = discoverEl.querySelector(".dc-name");
  const discoverQueue = [];
  let discoverBusy = false, discoverPause = false;
  function queueDiscovery(key, pos) {
    const base = key.startsWith("shiny:") ? key.slice(6) : key;
    // every find gets its photo: animals, legends, ghosts, wonders and moments; only the waters themselves do not
    if (base.startsWith("w:") || reduceMotion || restMode) return;
    if (!pos) pos = diverMode ? [diver.x, diver.y] : [W / 2, H / 2];
    if (!isSpecialFind(key)) { if (miniQueue.length < 12 && !miniQueue.some(d => d.key === key)) miniQueue.push({ key, pos: [...pos] }); return; }
    if (discoverQueue.some(d => d.key === key) || discoverQueue.length > 14) return;
    // the photo waits a moment: in this frame the ring in the lamp was still drawn, and it must not be in the picture
    discoverQueue.push({ key, pos, at: performance.now() + 100 });
  }
  function isSpecialFind(key) {
    const base = key.startsWith("shiny:") ? key.slice(6) : key;
    if (key.startsWith("shiny:") || RARE_KEYS.includes(base) || VIS_KEYS.includes(base)) return true;
    const finds = [...logbook.keys()].filter(k => !k.startsWith("w:") && !k.startsWith("shiny:")).length;
    return finds === 1 || (finds > 0 && finds % 50 === 0);
  }
  const miniQueue = [];
  let miniNext = 0;
  function flushMinis() {
    if (!miniQueue.length || performance.now() < miniNext || fade > 0.02) return;
    miniNext = performance.now() + 380;
    const d = miniQueue.shift(), w = 104, h = 100;
    const x = Math.max(8, Math.min(W - w - 8, d.pos[0] - w / 2)), y = Math.max(8, Math.min(H - h - 70, d.pos[1] - h - 14));
    const el = document.createElement("div");
    el.className = "dc-mini"; el.setAttribute("aria-hidden", "true");
    const img = document.createElement("img"); img.alt = ""; img.src = thumbURL(d.key, true, 2);
    const name = document.createElement("span"); name.textContent = nmBreak(d.key);
    el.append(img, name);
    Object.assign(el.style, { left: x + "px", top: y + "px", width: w + "px" });
    document.body.appendChild(el);
    const r = bookTarget().getBoundingClientRect(), bx = r.left + r.width / 2 - (x + w / 2), by = r.top + r.height / 2 - (y + h / 2);
    sfxPlip();
    el.animate([
      { transform: "scale(0.3) rotate(-10deg)", opacity: 0 },
      { transform: "scale(1) rotate(-3deg)", opacity: 1, offset: 0.16 },
      { transform: "scale(1) rotate(-3deg)", opacity: 1, offset: 0.58 },
      { transform: `translate(${bx * 0.5}px, ${by * 0.35 - 30}px) scale(0.6) rotate(3deg)`, opacity: 1, offset: 0.8 },
      { transform: `translate(${bx}px, ${by}px) scale(0.25) rotate(9deg)`, opacity: 0.2 },
    ], { duration: 2000, easing: "ease-in-out", fill: "forwards" }).finished
      .then(() => { bookBtn.animate([{ transform: "scale(1)" }, { transform: "scale(1.18)" }, { transform: "scale(1)" }], { duration: 300, easing: "ease-out" }); })
      .catch(() => {}).finally(() => el.remove());
  }
  // runs at the end of a frame, when the picture of the ocean is complete
  function flushDiscoveries() {
    // wait until a new ocean has fully faded in, so the picture is never dark
    if (discoverBusy || !discoverQueue.length || !canvas.width || fade > 0.02 || performance.now() < discoverQueue[0].at) return;
    const d = discoverQueue.shift(), [ax, ay] = d.pos;
    const withDiver = diverMode, span = withDiver ? Math.hypot(ax - diver.x, ay - diver.y) : 0;
    const cx = withDiver ? (ax + diver.x) / 2 : ax, cy = withDiver ? (ay + diver.y) / 2 : ay;
    let w = Math.min(W, Math.max(240, span * 1.4 + 180)), h = w * 0.7;
    if (h > H) { h = H; w = h / 0.7; }
    const x0 = Math.max(0, Math.min(W - w, cx - w / 2)), y0 = Math.max(0, Math.min(H - h, cy - h / 2));
    const shot = document.createElement("canvas");
    shot.width = 480; shot.height = 336;
    try {
      const sc = shot.getContext("2d");
      sc.fillStyle = water.bottom; sc.fillRect(0, 0, 480, 336);
      sc.drawImage(canvas, x0 * dpr, y0 * dpr, w * dpr, h * dpr, 0, 0, 480, 336);
      // how bright is the picture? dark water gets a camera flash, an empty picture is skipped
      const px = sc.getImageData(0, 0, 480, 336).data;
      let sum = 0, n = 0;
      for (let i = 0; i < px.length; i += 4 * 37) { sum += px[i] * 0.3 + px[i + 1] * 0.59 + px[i + 2] * 0.11; n++; }
      const mean = sum / n;
      if (mean < 70 && mean > 3) {
        const copy = document.createElement("canvas"); copy.width = 480; copy.height = 336; copy.getContext("2d").drawImage(shot, 0, 0);
        if ("filter" in sc) { sc.filter = `brightness(${Math.min(2.8, 85 / mean).toFixed(2)}) saturate(1.15)`; sc.drawImage(copy, 0, 0); sc.filter = "none"; }
        else { sc.globalCompositeOperation = "screen"; for (let k = 0; k < 2; k++) sc.drawImage(copy, 0, 0); sc.globalCompositeOperation = "source-over"; }
      }
      // the flash lights up the animal itself a little more
      const fxp = (ax - x0) / w * 480, fyp = (ay - y0) / h * 336;
      const fl = sc.createRadialGradient(fxp, fyp, 0, fxp, fyp, 170);
      fl.addColorStop(0, "rgba(255,255,245,0.28)"); fl.addColorStop(1, "rgba(255,255,245,0)");
      sc.globalCompositeOperation = "lighter"; sc.fillStyle = fl; sc.fillRect(0, 0, 480, 336); sc.globalCompositeOperation = "source-over";
      dcShot.src = mean > 3 ? shot.toDataURL("image/jpeg", 0.88) : thumbURL(d.key, true, 3);
    } catch (e) { return; }
    dcThumb.src = thumbURL(d.key, true, 3);
    dcName.textContent = nm(d.key);
    discoverBusy = true;
    playDiscovery(x0, y0, w, h).catch(() => {}).finally(() => {
      discoverEl.hidden = true; discoverPause = false; discoverBusy = false;
      for (const el of [discoverEl, dcFrame, dcShot, dcThumb, dcName]) for (const a of el.getAnimations()) a.cancel();
    });
  }

  // One smooth movement from the spot in the ocean to the middle, then into the book.
  async function playDiscovery(x0, y0, w, h) {
    // start every picture fresh: the end of the previous one (small and faded, in the book) must not stick
    for (const el of [discoverEl, dcFrame, dcShot, dcThumb, dcName, bookBtn]) for (const a of el.getAnimations()) a.cancel();
    const tw = Math.min(W * 0.8, 440), th = tw * 0.92 * 0.7 + tw * 0.16;
    const fx = (W - tw) / 2, fy = (H - th) / 2 - 20;
    Object.assign(dcFrame.style, { left: fx + "px", top: fy + "px", width: tw + "px", height: th + "px", transform: "", opacity: "1" });
    dcFrame.className = "dc-frame";
    dcShot.style.opacity = "1"; dcThumb.style.opacity = "0"; dcName.style.opacity = "0";
    discoverEl.style.background = "rgba(2,8,18,0)";
    discoverEl.hidden = false;
    // the ocean holds still while the picture is taken and filed
    discoverPause = true;
    sfxClick();
    const sw = w * 1.087, start = `translate(${x0 + w / 2 - (fx + tw / 2)}px, ${y0 + h / 2 - (fy + th / 2)}px) scale(${sw / tw})`;
    const ease = "cubic-bezier(0.22, 1, 0.36, 1)";
    discoverEl.animate([{ background: "rgba(2,8,18,0)" }, { background: "rgba(2,8,18,0.28)" }], { duration: 500, fill: "forwards" });
    dcFrame.animate([{ opacity: 0.35, offset: 0 }, { opacity: 1, offset: 0.25 }, { opacity: 1 }], { duration: 300 }); // a little flash
    await dcFrame.animate([
      { transform: start, opacity: 1, backgroundColor: "rgba(244,239,226,0)", boxShadow: "0 0 0 rgba(0,0,0,0)" },
      { transform: "translate(0,0) scale(1) rotate(-2deg)", opacity: 1, backgroundColor: "rgba(244,239,226,1)", boxShadow: "0 18px 50px rgba(0,0,0,0.5)" },
    ], { duration: 850, easing: ease, fill: "forwards" }).finished;
    dcName.animate([{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 400, fill: "forwards" });
    // the photo slowly zooms in a touch, then melts into the logbook picture
    dcShot.animate([{ transform: "scale(1)" }, { transform: "scale(1.05)" }], { duration: 1700, easing: "ease-out", fill: "forwards" });
    await wait(700);
    dcShot.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 800, easing: "ease-in-out", fill: "forwards" });
    await dcThumb.animate([{ opacity: 0, transform: "scale(1.04)" }, { opacity: 1, transform: "scale(1)" }], { duration: 800, easing: "ease-in-out", fill: "forwards" }).finished;
    await wait(650);
    // off into the book; the ocean starts moving again
    discoverPause = false;
    const r = bookTarget().getBoundingClientRect();
    const bx = r.left + r.width / 2 - (fx + tw / 2), by = r.top + r.height / 2 - (fy + th / 2);
    discoverEl.animate([{ background: "rgba(2,8,18,0.28)" }, { background: "rgba(2,8,18,0)" }], { duration: 500, fill: "forwards" });
    dcName.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: "forwards" });
    await dcFrame.animate([
      { transform: "translate(0,0) scale(1) rotate(-2deg)", opacity: 1 },
      { transform: `translate(${bx * 0.45}px, ${by * 0.3 - 40}px) scale(0.55) rotate(4deg)`, opacity: 1, offset: 0.45 },
      { transform: `translate(${bx}px, ${by}px) scale(${44 / tw}) rotate(10deg)`, opacity: 0.2 },
    ], { duration: 700, easing: "cubic-bezier(0.55, 0, 0.75, 0.2)", fill: "forwards" }).finished;
    bookBtn.animate([{ transform: "scale(1)" }, { transform: "scale(1.25)" }, { transform: "scale(1)" }], { duration: 380, easing: "ease-out" });
    buzz(15);
  }
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const bookTarget = () => document.body.classList.contains("hud-off") ? hudBtn : bookBtn;

  // ---- new ocean, diver, menu and photo buttons --------------------------
  // R and the new-ocean button: a tap gives a random ocean, holding them down lets you choose the water
  const HOLD_MS = 450;
  let rHold = null, btnHold = null;
  const nextEl = document.getElementById("next");
  nextEl.addEventListener("pointerdown", () => {
    clearTimeout(btnHold && btnHold.timer);
    btnHold = { fired: false, timer: setTimeout(() => { btnHold.fired = true; buzz(20); tryNewOcean(true); }, HOLD_MS) };
  });
  for (const ev of ["pointerup", "pointerleave", "pointercancel"]) nextEl.addEventListener(ev, () => { if (btnHold) clearTimeout(btnHold.timer); });
  nextEl.addEventListener("contextmenu", e => e.preventDefault());
  nextEl.addEventListener("click", () => {
    const held = btnHold && btnHold.fired;
    btnHold = null;
    if (!held) tryNewOcean(false);
  });

  // A new ocean is on a time lock; every milestone of finds makes the wait shorter: from two and a half minutes down to five seconds (one second with everything found).
  // A new player first gets a few oceans for free, to look around; the lock only starts after that.
  // Oceans skipped before the diver was ever called do not count: without the diver nothing goes into the logbook,
  // so the wait would never get shorter.
  const LOCK_KEY = "oceaan-gewisseld", FREE_KEY = "oceaan-wissels", FREE_OCEANS = 5, DIVED_KEY = "oceaan-gedoken";
  const nextTimeEl = document.getElementById("nextTime"), nextBtn = document.getElementById("next");
  function lockLeft() {
    if (introLeft() || store.get(FREE_KEY, 0) < FREE_OCEANS) return 0;
    return Math.max(0, store.get(LOCK_KEY, 0) + lockSeconds() * 1000 - Date.now());
  }
  function countSwitch() {
    store.set(LOCK_KEY, Date.now());
    if (hasDived()) store.set(FREE_KEY, store.get(FREE_KEY, 0) + 1);
    else beckonDiver();
  }
  // Until the diver has been called once, the diver button calls softly (and a tip says why).
  // A logbook with something in it means the diver was used before (players from before this flag existed).
  const hasDived = () => store.get(DIVED_KEY, false) || logbook.size > 0;
  let beckonTold = false;
  function beckonDiver() {
    if (hasDived() || diverMode) return;
    diverBtn.classList.add("beckon");
    if (!beckonTold) {
      beckonTold = true;
      toast(L("Tip: roep de duiker (D) en houd zijn lamp even op een dier: dan komt het in je logboek.", "Tip: call the diver (D) and hold its lamp on an animal for a moment: then it goes into your logbook."));
    }
  }
  // a player who has not found the diver 25 seconds after the welcome gets the same hint
  let beckonTimer = null;
  function startBeckonTimer() { clearTimeout(beckonTimer); beckonTimer = setTimeout(() => { if (welcomeEl.hidden && !selfTesting) beckonDiver(); }, 25000); }
  if (welcomeEl.hidden) startBeckonTimer();
  function clockText(ms) { const s = Math.ceil(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; }
  function tryNewOcean(choose) {
    const left = lockLeft();
    if (left > 0) {
      toast(L(`Een nieuwe oceaan kan over ${clockText(left)}. Hoe meer je vindt, hoe korter je wacht: nu elke ${durationText(lockSeconds())}.`,
        `A new ocean is possible in ${clockText(left)}. The more you find, the shorter the wait: now every ${durationText(lockSeconds())}.`));
      buzz(15);
      return;
    }
    // the first three dives come first; after the last one the ocean is a surprise again
    if (introLeft()) { countSwitch(); showDiveReport(); startIntro(true); updateLockBadge(); return; }
    if (aquarium && aquarium.intro) {
      // the first dives took the place of the free oceans: from here on the wait for a new ocean starts
      aquarium = null;
      store.set(FREE_KEY, FREE_OCEANS);
      setTimeout(() => toast(L("De eerste duiken zijn klaar. Vanaf nu is elke oceaan een verrassing!", "The first dives are done. From now on every ocean is a surprise!"), "important"), 900);
    }
    if (choose) {
      if (rewards.has("gw")) { openWaterPick(); return; }
      toast(L("Zelf het water kiezen kan met de beloning Wereldreiziger: vind alle wateren.", "Choosing the water yourself comes with the Globetrotter reward: find every water."));
      return;
    }
    countSwitch();
    personalOcean = true;
    newVariant(randomSeed(), true);
    showDiveReport();
    updateLockBadge();
  }
  // Globetrotter: choose which water the next ocean has. The water follows from the first number of a seed,
  // so a seed with the chosen water is easy to find.
  function seedForWater(wi) {
    for (let i = 0; i < 20000; i++) { const s = randomSeed(); if (waterOfSeed(s, mulberry32(s >>> 0)()) === wi) return s; }
    return randomSeed();
  }
  let waterPickEl = null;
  function openWaterPick() {
    if (!waterPickEl) {
      waterPickEl = document.createElement("div");
      waterPickEl.id = "waterPick"; waterPickEl.setAttribute("role", "dialog"); waterPickEl.setAttribute("aria-label", L("Kies een water", "Choose a water"));
      document.body.append(waterPickEl);
      waterPickEl.addEventListener("click", e => {
        const bt = e.target.closest("button");
        if (!bt) return;
        closeWaterPick();
        if (bt.dataset.pick === "x") return;
        countSwitch();
        personalOcean = true;
        showDiveReport();
        newVariant(bt.dataset.pick === "r" ? randomSeed() : seedForWater(Number(bt.dataset.pick)), true);
        updateLockBadge();
      });
    }
    waterPickEl.innerHTML = `<p>${L("Waar duik je nu?", "Where do you dive next?")}</p><div class="chips">` +
      WATERS.map((w, i) => `<button type="button" class="chip pick" data-pick="${i}">${nm("w:" + w.name)}</button>`).join("") +
      `<button type="button" class="chip pick" data-pick="r">${L("Verras me", "Surprise me")}</button><button type="button" class="chip" data-pick="x">${L("Annuleren", "Cancel")}</button></div>`;
    waterPickEl.hidden = false;
    waterPickEl.querySelector("button").focus();
  }
  function closeWaterPick() { if (waterPickEl) waterPickEl.hidden = true; }

  // Welcoming host: call a visitor. Moment catcher: call up a moment that fits this ocean.
  let callCool = 0;
  function callVisitor() {
    if (!rewards.has("gv")) return;
    if (performance.now() < callCool) { toast(L("Even geduld, je riep net al iemand", "Just a moment, you only just called")); return; }
    if (scene.visitor) { toast(L("Er zwemt al een bezoeker langs", "A visitor is already passing by")); return; }
    const pool = water.visitors.filter(v => VISITOR_DRAW[v]);
    if (!pool.length) { toast(L("Hier komen geen bezoekers", "No visitors come here")); return; }
    scene.forceVisitor = pool[Math.floor(Math.random() * pool.length)]; scene.visitorTimer = 0;
    callCool = performance.now() + 15000;
    toast(L("Je roept een bezoeker...", "You call a visitor..."));
  }
  function callMoment() {
    if (!rewards.has("gm")) return;
    if (performance.now() < callCool) { toast(L("Even geduld, je riep net al iets op", "Just a moment, you only just called")); return; }
    const S = scene, opts = [];
    if (S.storm.enabled && !S.storm.active) opts.push(() => { S.storm.timer = 0; });
    if (S.bait.enabled && !S.bait.active) opts.push(() => { S.bait.timer = 0; });
    if (S.bloom) opts.push(() => { S.bloom.timer = 0; });
    if (S.eels.enabled && !S.eels.list.length) opts.push(() => { S.eels.timer = 0; });
    if (S.march.enabled && !S.march.list.length) opts.push(() => { S.march.timer = 0; });
    if (S.hatch.enabled && !S.hatch.list.length) opts.push(() => { S.hatch.timer = 0; });
    if (S.quake.age < 0) opts.push(() => { S.quake.timer = 0; });
    if (S.glowtide.enabled && !S.glowtide.active && night > 0.85) opts.push(() => { S.glowtide.timer = 0; });
    if (S.aurora.enabled && !S.aurora.active && night > 0.6) opts.push(() => { S.aurora.timer = 0; });
    if (S.net.enabled && !S.net.active) opts.push(() => { S.net.timer = 0; });
    if (S.whirl.enabled && !S.whirl.active) opts.push(() => { S.whirl.timer = 0; });
    if (S.sardines.enabled && !S.sardines.active) opts.push(() => { S.sardines.timer = 0; });
    if (S.meteor.enabled && night > 0.7) opts.push(() => { S.meteor.timer = 0; });
    if (S.eclipse.enabled && !S.eclipse.active && night > 0.7) opts.push(() => { S.eclipse.timer = 0; });
    if (!opts.length) { toast(L("Er is nu geen moment om op te roepen", "There is no moment to call up right now")); return; }
    busyUntil = 0;
    opts[Math.floor(Math.random() * opts.length)]();
    callCool = performance.now() + 30000;
    toast(L("Je roept een moment op...", "You call up a moment..."));
  }
  document.getElementById("callVisitor").addEventListener("click", callVisitor);
  document.getElementById("callMoment").addEventListener("click", callMoment);
  function updateLockBadge() {
    const left = lockLeft();
    nextTimeEl.hidden = left <= 0;
    nextTimeEl.textContent = left > 0 ? clockText(left) : "";
    nextBtn.classList.toggle("locked", left > 0);
    const tip = left > 0 ? L(`Nieuwe oceaan over ${clockText(left)}`, `New ocean in ${clockText(left)}`) : L("Nieuwe oceaan (R)", "New ocean (R)");
    nextBtn.dataset.tip = tip; nextBtn.setAttribute("aria-label", tip);
  }
  setInterval(updateLockBadge, 1000);
  updateLockBadge();
  // Holding S: the diver hangs still and only turns with the mouse; let go and it swims on. The first time a message says how.
  let stillTold = false;
  function holdStill() {
    diver.still = true;
    if (!stillTold) { stillTold = true; toast(L("De duiker hangt stil en draait mee met je muis. Laat S los om weer te zwemmen.", "The diver hangs still and turns with your mouse. Let go of S to swim on.")); }
  }
  addEventListener("keyup", e => { if (e.key === "s" || e.key === "S") diver.still = false; });
  addEventListener("blur", () => { diver.still = false; }); // letting go in another window is never heard here
  diverBtn.addEventListener("click", () => {
    diverMode = !diverMode; diver.still = false;
    if (diverMode && !store.get(DIVED_KEY, false)) { store.set(DIVED_KEY, true); diverBtn.classList.remove("beckon"); }
    if (diverMode) closeDiveReport(); else showDiveReport();
    if (diverMode) {
      // the diver appears where the cursor is, or at the nearest spot in the water
      diver.x = pointer.known ? pointer.x : W * 0.5; diver.y = pointer.known ? pointer.y : H * 0.45;
      keepDiverInWater(diver);
      diver.vx = diver.vy = 0; diver.heading = 0; diver.roll = 1;
    }
    diverBtn.setAttribute("aria-pressed", String(diverMode));
    sonarBtn.hidden = !diverMode;
  });
  const sonarBtn = document.getElementById("sonar");
  sonarBtn.addEventListener("click", sonarPing);

  let panelOpener = null;
  function openPanel(tab, opener) {
    if (!panelEl.hidden && panelTab === "log" && tab !== "log") clearFresh();
    panelTab = tab; leaveWeb();
    panelOpener = opener || null;
    panelEl.hidden = false;
    renderPanel();
    panelTitle.focus();
  }
  function clearFresh() { if (fresh.size) { fresh.clear(); saveFresh(); } }
  function closePanel() {
    if (panelTab === "log") clearFresh();
    if (webOn) { leaveWeb(); panelBody.innerHTML = ""; }
    panelEl.hidden = true;
    if (panelOpener) panelOpener.focus();
  }
  menuBtn.addEventListener("click", () => {
    if (!panelEl.hidden && panelTab === "set") { closePanel(); return; }
    aqDraft = null;
    openPanel("set", menuBtn);
  });
  // The book opens the logbook straight away.
  bookBtn.addEventListener("click", () => {
    if (!panelEl.hidden && panelTab === "log") { closePanel(); return; }
    bookDot.hidden = true;
    remindBackup();
    logFilter = "all"; bookFilter = "all"; bookAt = 0; // the book opens at the first page
    openPanel("log", bookBtn);
    panelBody.scrollTop = 0; // new finds are at the top
  });
  document.getElementById("closePanel").addEventListener("click", closePanel);

  // Tab stays inside whichever dialog is open.
  addEventListener("keydown", e => {
    if (e.key !== "Tab") return;
    const dlg = [photoView, welcomeEl, panelEl].find(d => !d.hidden);
    if (!dlg) return;
    const items = [...dlg.querySelectorAll("button, input, [tabindex]")].filter(el => !el.disabled && el.offsetParent !== null && el.tabIndex >= 0);
    if (!items.length) return;
    const first = items[0], lastItem = items[items.length - 1];
    if (!dlg.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
    else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastItem.focus(); }
    else if (!e.shiftKey && document.activeElement === lastItem) { e.preventDefault(); first.focus(); }
  });

  // On touch screens the icons get a label for the first visits; holding a button shows its name.
  const visits = store.get("oceaan-bezoeken", 0) + 1;
  store.set("oceaan-bezoeken", visits);
  const touchOnly = matchMedia("(hover: none)").matches;
  if (touchOnly && visits <= 3) toolbarEl.classList.add("labels");
  let holdTimer = null, held = false;
  toolbarEl.addEventListener("pointerdown", e => {
    const b = e.target.closest(".tool");
    if (!b || e.pointerType === "mouse") return;
    held = false;
    holdTimer = setTimeout(() => { held = true; toast(b.dataset.tip); buzz(15); }, 500);
  });
  ["pointerup", "pointercancel", "pointerleave"].forEach(ev => toolbarEl.addEventListener(ev, () => clearTimeout(holdTimer)));
  toolbarEl.addEventListener("click", e => { if (held) { held = false; e.stopPropagation(); e.preventDefault(); } }, true);

  function renderPanel() {
    panelTitle.textContent = panelTab === "set" ? L("Maken en delen", "Create and share") : L("Logboek", "Logbook");
    detailOpen = false;
    if (panelTab === "set") { panelEl.classList.remove("book"); renderMake(); return; }
    bookDot.hidden = true;
    if (webOn) { openWeb(); return; } // back from an animal's page, or in the other language
    renderBook();
  }

  let logFilter = "all";

  // Start over as a brand-new player: everything the ocean keeps in this browser goes (logbook, album, photo book,
  // stickers, hunt list, settings), and the page starts again from the welcome, as on a first visit.
  function startOver() {
    try { for (const k of Object.keys(localStorage)) if (k.startsWith("oceaan-")) localStorage.removeItem(k); } catch (e) {}
    const restart = () => { try { location.replace(location.pathname + location.search); } catch (e) { location.reload(); } };
    try {
      if (albumDB) { albumDB.close(); albumDB = null; }
      if (!window.indexedDB) { restart(); return; }
      const req = indexedDB.deleteDatabase("oceaan");
      req.onsuccess = req.onerror = req.onblocked = restart;
      setTimeout(restart, 1500); // in case the browser never answers
    } catch (e) { restart(); }
  }

  // The backup holds everything you have collected: the logbook and also the album, rescued animals,
  // quests of the day, the photo book and the shinies you picked. Settings (volume, language) stay out.
  const PROGRESS_KEYS = ["oceaan-gered", "oceaan-dagen", "oceaan-fotoboek", "oceaan-album", "oceaan-shinykeuze", "oceaan-speurlijst", "oceaan-mijlpalen", "oceaan-spookjager", "oceaan-kapitein", PHARMA_GOLD_KEY, PHARMA_DANGER_KEY];
  function exportLog() {
    const d = new Date().toISOString().slice(0, 10);
    const voortgang = {};
    for (const k of PROGRESS_KEYS) { const v = store.get(k, null); if (v !== null) voortgang[k] = v; }
    if (album.length) voortgang["oceaan-album"] = album; // the album is in IndexedDB, not in localStorage
    const blob = new Blob([JSON.stringify({ app: "oceaan", versie: 2, opgeslagen: d, logboek: Object.fromEntries(logbook), voortgang }, null, 1)], { type: "application/json" });
    saveBlob(blob, `oceaan-logboek-${d}.json`);
    store.set("oceaan-export", d);
  }
  // Now and then, when there is something to lose, a reminder to make a backup (once a week at most).
  function remindBackup() {
    const last = store.get("oceaan-export", null), told = store.get("oceaan-herinnerd", 0);
    if (foundCount() < 20 || Date.now() - told < 7 * 864e5) return;
    if (last && Date.now() - new Date(last).getTime() < 30 * 864e5) return;
    store.set("oceaan-herinnerd", Date.now());
    toast(L("Tip: je logboek staat alleen in deze browser. Achterin het logboek, onder Bewaren, sla je het op als bestand.", "Tip: your logbook only lives in this browser. At the back of the logbook, under Keep, you can save it as a file."));
  }

  // Loading a file adds to what is already there: the highest count and the earliest date win.
  function importLog(text) {
    let data;
    try { data = JSON.parse(text); } catch (e) { return 0; }
    const incoming = loadLog(data && data.logboek ? data.logboek : data);
    for (const [k, v] of incoming) {
      const cur = logbook.get(k);
      if (!cur) logbook.set(k, v);
      else {
        cur.n = Math.max(cur.n, v.n);
        if (v.first && (!cur.first || v.first < cur.first)) cur.first = v.first;
      }
    }
    // a backup of version 2 also holds the rest of your progress; merge it so nothing you had gets lost
    const p = data && data.voortgang;
    if (p && typeof p === "object") {
      for (const k of ["oceaan-gered", "oceaan-dagen"]) if (typeof p[k] === "number") store.set(k, Math.max(store.get(k, 0), p[k]));
      if (p["oceaan-spookjager"] === true) store.set("oceaan-spookjager", true);
      for (const k of ["oceaan-fotoboek", "oceaan-shinykeuze", "oceaan-mijlpalen", PHARMA_GOLD_KEY, PHARMA_DANGER_KEY]) if (Array.isArray(p[k])) store.set(k, [...new Set([...store.get(k, []), ...p[k].filter(x => typeof x === "string")])]);
      if (Array.isArray(p["oceaan-album"])) {
        const have = new Set(album.map(x => x.id));
        for (const ph of p["oceaan-album"]) if (ph && typeof ph.img === "string" && ph.img.startsWith("data:image/jpeg") && !have.has(ph.id)) album.push(ph);
        album.sort((a, b) => Number(b.id) - Number(a.id)); album.length = Math.min(album.length, ALBUM_MAX);
        saveAlbum();
      }
      shinyPick = new Set(store.get("oceaan-shinykeuze", []));
      if (Array.isArray(p["oceaan-speurlijst"])) { hunt = [...new Set([...hunt, ...p["oceaan-speurlijst"]])].filter(k => typeof k === "string" && LOGGABLE.has(k) && !logbook.has(k)).slice(0, HUNT_MAX); saveHunt(); }
    }
    saveLog();
    earned = null;  // read the merged milestones again
    applyRewards();
    return incoming.size;
  }


  // ---- hiding the buttons -----------------------------------------------------------------
  // The arrow at the right end of the toolbar folds the buttons and the name of the water away, so only the ocean is
  // left (and the arrow, to bring them back). Remembered in this browser; H does the same.
  function setHud(hidden) {
    document.body.classList.toggle("hud-off", hidden);
    hudBtn.setAttribute("aria-pressed", String(hidden));
    const tip = hidden ? L("Knoppen tonen (H)", "Show the buttons (H)") : L("Knoppen verbergen (H)", "Hide the buttons (H)");
    hudBtn.dataset.tip = tip; hudBtn.setAttribute("aria-label", tip);
    hudBtn.dataset.short = hidden ? L("Toon", "Show") : L("Verberg", "Hide");
    store.set("oceaan-knoppen-weg", hidden);
  }
  hudBtn.addEventListener("click", () => setHud(!document.body.classList.contains("hud-off")));
  setHud(store.get("oceaan-knoppen-weg", false));

  // ---- the self-test of the web "Wie eet wie" (18-z-web.js, 00-relations.js) ----------------------------------
  // Works with a made-up logbook, and puts everything back the way it was, also what the browser keeps.
  function checkRelations(errors) {
    const say = m => errors.push(`relaties: ${m}`), pairs = new Set(), inWeb = new Set(), taken = new Map();
    for (const [a, kind, b, source, extra] of RELATIONS) {
      const name = `${a} ${kind} ${b}`;
      for (const k of [a, b]) { if (!ANIMALS[k]) say(`${name}: ${k} staat niet in ANIMALS`); inWeb.add(k); }
      if (!["hunt", "eat", "hide", "clean", "team"].includes(kind)) say(`${name}: onbekende soort`);
      if (a === b) say(`${name}: een dier met zichzelf`);
      const id = `${webKind([a, kind, b])} ${kind === "team" ? [a, b].sort().join(" ") : a + " " + b}`;
      if (pairs.has(id)) say(`${name} staat er dubbel in`);
      pairs.add(id);
      const from = /^(note|fact):(\w+)$/.exec(source || "");
      if (!(source === "play" || /^https:\/\/\S+$/.test(source || "") || (from && ANIMALS[from[2]] && ANIMALS[from[2]][from[1]]))) say(`${name}: geen geldige herkomst (${source})`);
      if (extra && Object.keys(extra).some(k => !["who", "often"].includes(k))) say(`${name}: onbekende aanvulling`);
    }
    for (const id of pairs) { const [k, a, b] = id.split(" "); if (k !== "team" && pairs.has(`${k} ${b} ${a}`) && a < b) say(`${a} en ${b} hebben dezelfde relatie in twee richtingen`); }
    for (const k of inWeb) if (!WEB_SPOTS[k]) say(`${k} heeft nog geen plek in WEB_SPOTS`);
    for (const k in WEB_SPOTS) {
      const [c, r] = WEB_SPOTS[k], id = c + "," + r;
      if (!inWeb.has(k)) say(`${k} heeft een plek maar geen relatie`);
      if (taken.has(id)) say(`${k} en ${taken.get(id)} staan op dezelfde plek`);
      taken.set(id, k);
      if (!(c >= 0 && c < WEB_COLS && r >= 0 && r < WEB_ROWS)) say(`${k} staat buiten het web`);
    }
    // the direction, of a few everybody knows
    for (const [a, kind, b] of [["orca", "hunt", "seal"], ["clown", "hide", "anemone"], ["cleaners", "clean", "grouper"], ["bluewhale", "eat", "krill"]])
      if (!RELATIONS.some(r => r[0] === a && r[1] === kind && r[2] === b)) say(`${a} ${kind} ${b} ontbreekt of staat verkeerd om`);
    if (!RELATIONS.some(r => r[1] === "team" && [r[0], r[2]].sort().join() === "grouper,moray")) say("tandbaars en murene jagen niet samen");
    // no line runs across the card of another animal
    const mid = k => [(WEB_SPOTS[k][0] + 0.5) * WEB_PX, (WEB_SPOTS[k][1] + 0.5) * WEB_PY];
    for (const [a, , b] of RELATIONS) {
      if (!WEB_SPOTS[a] || !WEB_SPOTS[b]) continue;
      const p = mid(a), q = mid(b);
      for (const k in WEB_SPOTS) {
        if (k === a || k === b) continue;
        const m = mid(k);
        for (let i = 0; i <= 60; i++) { const x = p[0] + (q[0] - p[0]) * i / 60, y = p[1] + (q[1] - p[1]) * i / 60; if (Math.abs(x - m[0]) < 57 && Math.abs(y - m[1]) < 48) { say(`de lijn van ${a} naar ${b} loopt over ${k}`); break; } }
      }
    }
  }

  function checkWeb(errors) {
    checkRelations(errors);
    const say = m => errors.push(`web: ${m}`), keepBook = logbook, keepLang = LANG, keepSeen = localStorage.getItem(WEB_SEEN_KEY);
    const stored = () => JSON.stringify(Object.keys(localStorage).filter(k => k !== WEB_SEEN_KEY && k !== "oceaan-taal").sort().map(k => [k, localStorage.getItem(k)]));
    const storedBefore = stored(), all = Object.keys(ANIMALS), sorted = m => JSON.stringify([...m]);
    const open = () => { panelTab = "log"; panelEl.hidden = false; leaveWeb(); openWeb(); };
    const $ = s => panelBody.querySelector(s), $$ = s => [...panelBody.querySelectorAll(s)];
    const opacity = el => { el.style.transition = "none"; const o = Number(getComputedStyle(el).opacity); el.style.transition = ""; return o; };
    try {
      panelTab = "log"; panelEl.hidden = false; leaveWeb(); renderPanel(); // the pages of the book, for the other tabs
      for (const lang of ["nl", "en"]) {
        LANG = lang;
        for (const which of ["leeg", "een", "half", "vol"]) {
          webTestBook(which);
          const asWas = sorted(logbook), found = webFound();
          open();
          const where = `${which} logboek (${lang})`, cards = $$(".wn"), gaps = cards.filter(c => c.classList.contains("gap"));
          if (which === "leeg") { if (cards.length || !$(".web-empty")) say(`${where}: geen uitnodigende tekst`); continue; }
          const seen1 = cards.filter(c => c.querySelector("img")).map(c => c.querySelector("img").dataset.webthumb);
          if (seen1.length !== found.size || new Set(seen1).size !== seen1.length) say(`${where}: ${seen1.length} dieren in het web, ${found.size} gevonden`);
          for (const k of seen1) if (!found.has(k)) say(`${where}: ${k} staat erin maar is niet gevonden`);
          if (which === "vol" && (gaps.length || $$(".wl.gap").length > 1)) say(`${where}: er zijn nog gaten`); // the one is the legend
          if (which === "vol" && $$(".web-lines .wl").length !== RELATIONS.length) say(`${where}: niet elke relatie heeft een lijn`);
          if (which !== "vol" && !gaps.length) say(`${where}: er zijn geen gaten`);
          // a gap tells nothing: no key, no name, no picture, and its line says nothing about the kind
          const none = all.filter(k => !found.has(k)), quiet = () => {
            const text = new Set($$("*").flatMap(el => [...el.attributes].flatMap(at => at.value.split(/[\s;:,'"()/]+/))));
            for (const k of none) if (text.has(k)) say(`${where}: de sleutel ${k} staat in de bladzijde`);
            const names = new Set($$(".wn span").map(s => s.textContent.replace(/\u00ad/g, "")));
            for (const k of none) if (names.has(nm(k))) say(`${where}: de naam ${nm(k)} is te lezen`);
          };
          quiet();
          for (const l of webNow.model.links) for (const r of l.rels) if (!found.has(r[0]) || !found.has(r[2])) say(`${where}: de relatie ${r[0]}-${r[2]} is te vroeg te zien`);
          for (const l of webNow.model.links) if (!l.rels.length && webNow.model.nodes[l.a].key === null && webNow.model.nodes[l.b].key === null) say(`${where}: een lijn tussen twee dieren die niet gevonden zijn`);
          for (const g of gaps) {
            if (g.querySelector("img") || g.textContent.trim() !== "?") say(`${where}: een gat laat iets zien`);
            g.click();
            const told = $(".web-info").textContent.replace("×", "").trim();
            if (told !== L("Hier ontbreekt nog een dier.", "An animal is still missing here.") || $(".web-info").querySelector("[data-detail], svg")) say(`${where}: een gat vertelt te veel (${told})`);
          }
          quiet();
          // tapping an animal: its own lines light up, a sentence for each, and the way to its page
          const el = $(`img[data-webthumb="grouper"]`).parentNode, i = Number(el.dataset.w);
          el.click();
          const mine = webNow.model.links.filter(l => l.a === i || l.b === i), lit = $$(".web-lines .wl.hit"), rels = mine.flatMap(l => l.rels);
          if (lit.length !== mine.reduce((n, l) => n + Math.max(1, l.rels.length), 0)) say(`${where}: bij de tandbaars lichten ${lit.length} lijnen op`);
          if ($$(".web-info li").length !== rels.length) say(`${where}: niet voor elke relatie een zin`);
          if (!$(`.web-info [data-detail="grouper"]`)) say(`${where}: geen knop naar de bladzijde`);
          const other = $$(".wn").find(c => !c.classList.contains("hit")), otherLine = $(".web-lines .wl:not(.hit)");
          if ((other && opacity(other) > 0.5) || (otherLine && opacity(otherLine) > 0.5) || opacity(el) < 1) say(`${where}: de rest wordt niet rustiger`);
          $(".web-view").click();
          if ($(".web.chosen") || !$(".web-info").hidden || (other && opacity(other) < 1)) say(`${where}: tikken ernaast maakt niet alles weer zichtbaar`);
          if (which === "vol") {
            el.click();
            const text = $(".web-info").textContent, want = lang === "nl" ? "De tandbaars jaagt samen met de murene." : "The grouper hunts together with the moray eel.";
            if (!text.includes(want)) say(`de zin "${want}" ontbreekt`);
            for (const r of RELATIONS) for (const from of [r[0], r[2]]) { const z = webSentence(r, from); if (/undefined|null|  |\.\./.test(z) || !/^[A-Z].+\.$/.test(z)) say(`rare zin: ${z}`); }
            // to the page of the animal and back to the web, with the animal still chosen
            $(`.web-info [data-detail]`).click();
            if (detailKey !== "grouper" || webShown()) say("de knop opent de bladzijde van het dier niet");
            closeDetail();
            if (!webShown() || !$(".wn.me")) say("terug van de bladzijde kom je niet bij het gekozen dier uit");
            // another tab leaves the web
            $(`[data-jump="Dieren"]`) && $(`[data-jump="Dieren"]`).click();
            if (webOn || !$(".nb-turn")) say("een ander tabblad opent het boek niet");
            $(`[data-jump="web"]`).click();
            if (!webShown()) say("het tabblad opent het web niet");
          }
          // a drag moves the drawing and is not a tap
          const v = $(".web-view"), from = { ...webView }, ev = (type, x) => v.dispatchEvent(new PointerEvent(type, { bubbles: true, pointerId: 7, pointerType: "touch", clientX: x, clientY: 300, buttons: 1 }));
          webClear(); ev("pointerdown", 300); ev("pointermove", 270); ev("pointerup", 270); v.querySelector(".wn").click();
          if (webView.x === from.x && webView.k === from.k && which !== "een") say(`${where}: slepen verschuift het web niet`);
          if ($(".web.chosen")) say(`${where}: slepen telt als tikken`);
          for (const tool of ["in", "out", "all"]) $(`[data-webtool="${tool}"]`).click();
          if (sorted(logbook) !== asWas) say(`${where}: het logboek is veranderd`);
          if (sorted(loadLog(JSON.parse(JSON.stringify(Object.fromEntries(logbook))))) !== asWas) say(`${where}: na herladen is het logboek anders`);
        }
      }
      LANG = "nl";
      // a new find fills the right gap, and nothing else moves
      const half = all.filter((k, n) => n % 2), place = m => new Map(m.nodes.filter(n => n.key && !n.loose).map(n => [n.key, `${n.x},${n.y}`]));
      for (const k of all.filter(x => WEB_SPOTS[x] && !half.includes(x))) {
        const m0 = webModel(new Set(half)), m1 = webModel(new Set([...half, k])), p0 = place(m0), p1 = place(m1), spot = p1.get(k);
        for (const [o, xy] of p0) if (p1.get(o) !== xy) say(`${o} verspringt als ${k} erbij komt`);
        const wasGap = m0.nodes.some(n => !n.key && `${n.x},${n.y}` === spot), knew = RELATIONS.some(r => (r[0] === k && half.includes(r[2])) || (r[2] === k && half.includes(r[0])));
        if (wasGap !== knew) say(`${k} vult het verkeerde gat`);
        if (m1.nodes.some(n => !n.key && `${n.x},${n.y}` === spot)) say(`bij ${k} blijft het gat staan`);
      }
      // a shiny is the same animal, and an animal that no longer exists does no harm
      logbook = new Map([["crab", { n: 1, first: null }], ["shiny:crab", { n: 1, first: null }], ["bestaatniet", { n: 1, first: null }], ["wreck", { n: 1, first: null }]]);
      open();
      if ($$(".wn:not(.gap)").length !== 1) say("een shiny, een vervallen dier of een wrak telt mee als dier");
      // new since the last visit stands out once; for somebody who already played, the first visit does not light up everything
      webTestBook("half");
      localStorage.removeItem(WEB_SEEN_KEY);
      rebuilding = false;
      open(); if ($(".wn.new")) say("bij het eerste bezoek valt alles op");
      const add = all.find(k => WEB_SPOTS[k] && !logbook.has(k));
      logbook.set(add, { n: 1, first: null });
      open(); if ($$(".wn.new").length !== 1 || $(".wn.new img").dataset.webthumb !== add) say("een nieuw dier valt niet op");
      open(); if ($(".wn.new")) say("een nieuw dier blijft opvallen");
      rebuilding = true;
      if (stored() !== storedBefore) say("er is iets anders opgeslagen dan wat er in het web gezien is");
      // closing throws the drawing away
      closePanel();
      if (webOn || $(".web")) say("het web blijft staan als het logboek dicht is");
    } catch (e) { say(e.message + " " + String(e.stack).split("\n")[1]); }
    rebuilding = true; leaveWeb(); logbook = keepBook; LANG = keepLang;
    try { if (keepSeen === null) localStorage.removeItem(WEB_SEEN_KEY); else localStorage.setItem(WEB_SEEN_KEY, keepSeen); } catch (e) {}
    panelEl.hidden = true;
  }

  // The diver that hangs still (S), a bottle on top of its treasure, sand eels that finish their dive, and low tide.
  function checkStillAndClose(errors) {
    const say = m => errors.push(m), run = n => { for (let i = 0; i < n; i++) frame(last + 16.7, true); }, wi = name => WATERS.findIndex(w => w.name === name);
    try {
      aquarium = { water: wi("rif"), set: new Set(["bottle"]), shiny: false };
      newVariant(4300, false);
      diverMode = true; panelEl.hidden = true;
      const key = (type, repeat) => dispatchEvent(new KeyboardEvent(type, { key: "s", repeat: !!repeat }));
      Object.assign(diver, { x: W / 2, y: H / 2, vx: 0, vy: 0, still: false });
      Object.assign(pointer, { x: W / 2 + 200 * u, y: H / 2, active: true, known: true });
      key("keydown"); run(25); key("keydown", true); run(25); // a key held down keeps repeating
      const h1 = diver.heading; pointer.x = W / 2; pointer.y = H / 2 - 200 * u; run(60);
      if (Math.hypot(diver.x - W / 2, diver.y - H / 2) > 1) say("S: de duiker blijft niet stil");
      if (Math.abs(Math.sin(diver.heading) + 1) > 0.1 || Math.abs(diver.heading - h1) < 1) say(`S: de duiker draait niet mee met de muis (${diver.heading})`);
      key("keyup"); run(60);
      if (diver.y > H / 2 - 20 * u) say("S: de duiker zwemt niet verder na het loslaten");
      key("keydown"); dispatchEvent(new Event("blur"));
      if (diver.still) say("S: de duiker blijft stil hangen als je naar een ander venster gaat");
      pointer.active = false;
      const S = scene, b = S.ground.find(g => g.kind === "bottle");
      if (!b || !S.treasure) say("fles en schat: er is geen fles met schat om te proberen");
      else for (const byKey of [true, false]) {
        S.ground = S.ground.filter(g => g === b); S.hidden = []; b.used = false;
        S.treasure = { x: b.x, dug: false }; mapT = 0;
        diver.x = b.x; diver.y = sandY(b.x) - 40 * u;
        const go = () => { mapT = 0; if (byKey) diverInteract(); else handleTap(b.x, sandY(b.x) - b.s * 0.3); };
        go(); if (!(mapT > 0)) say("fles en schat: de fles gaat niet open");
        go(); if (!S.treasure.dug) say("fles en schat: de schat gaat niet open naast de fles");
        go(); if (!S.ground.some(g => g.kind === "chest" && g.opened)) say("fles en schat: de kist gaat niet open naast de fles");
      }
      aquarium = { water: wi("wadden"), set: new Set(["sandeel"]), shiny: false };
      diver.still = true;
      newVariant(WADDEN_SEED + 5, false);
      if (diver.still) say("S: in een nieuwe oceaan hangt de duiker nog stil");
      const f = scene.fauna.find(o => o.key === "sandeel");
      if (!f) say("zandspiering: niet gevonden in de Waddenzee");
      else {
        scene.dayOffset = -t / 160; diverMode = true; run(2);
        diver.x = f.x; diver.y = f.cy; diver.still = true; run(3);
        diver.x = f.x < W / 2 ? W - 20 : 20; diver.y = 40 * u; run(45);
        if (f.hide < 1) say(`zandspiering: blijft halverwege boven het zand hangen (${f.hide})`);
      }
      // low tide, with the ghost ship: it must stay under the water
      tidePhase(); scene.tideT0 = t; scene.tideOff = 0.7;
      scene.ghost = { x: W / 2, y: H * 0.25, dir: 1, img: null }; run(3); scene.ghost = null;
    } catch (e) { say(`stilhangen en openen: ${e.message}`); }
    diver.still = false; diverMode = false; aquarium = null; mapT = 0;
  }

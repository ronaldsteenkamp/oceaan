  // ---- the logbook as a researcher's field notebook ---------------------------------
  // Pages of taped-in photos and pencil notes. On a wide screen two pages lie side by side, on a phone one,
  // and you leaf through them with the arrows, the arrow keys or a swipe. Tabs jump to a part of the book.
  let bookPages = [], bookGroups = [], bookJumps = {}, bookAt = 0, bookTurning = false, bookFilter = "all";
  let bookWant = null; // the part to open at once the pages have been measured (coming from the web)
  const bookSingle = () => panelEl.clientWidth < 760;
  // the last field is the tab's colour: --tab-<name> in styles.css
  const BOOK_TABS = [["intro", "Overzicht", "Overview", "intro"], ["Wateren", null, null, "waters"], ["Dieren", null, null, "animals"], ["web", "Wie eet wie", "Who eats whom", "web"], ["Momenten", null, null, "moments"],
    ["Zeldzaam", null, null, "rare"], ["Apotheek", null, null, "pharma"], ["album", "Foto's", "Photos", "photos"], ["keep", "Bewaren", "Keep", "keep"]];
  // the parts of the book in the order of the tabs: first the waters, then who lives there, what happens and what is rare
  const BOOK_PARTS = ["Wateren", "Dieren", "Momenten", "Zeldzaam"];
  const tabLabel = t => t[1] ? L(t[1], t[2]) : groupName(t[0]);

  // every photo sits a little crooked, always the same way for the same animal
  function tiltOf(k) { let h = 7; for (const ch of k) h = (h * 31 + ch.charCodeAt(0)) | 0; return ((Math.abs(h) % 9) - 4) * 0.4; }

  // A taped-in photo. An animal whose Shiny tab you picked shows its shiny here; the name stays the animal's own.
  function bookCard(k, isNew, forceShiny) {
    const sk = "shiny:" + k, se = logbook.get(sk), shinyMode = forceShiny || (!!se && shinyPick.has(k)), e = logbook.get(shinyMode ? sk : k);
    const mark = se ? `<span class="shinymark" title="${L("Shiny gevonden", "Shiny found")}" aria-label="${L("Shiny gevonden", "Shiny found")}">✦</span>` : "";
    const peek = shinyMode && !e && rewards.has("s10");  // Sparkle seeker: the colours of a shiny you still miss, pale
    return `<button type="button" class="card ${e ? "on" : "off"}${shinyMode ? " shiny" : ""}${se ? " hasshiny" : ""}${isNew ? " new" : ""}${peek ? " peek" : ""}" style="--tilt:${tiltOf(k)}deg" data-detail="${shinyMode ? sk : k}"><img alt="" data-thumb="${shinyMode ? sk : k}" data-seen="${e || peek ? 1 : 0}"><span>${nmBreak(k)}</span>${isNew ? `<span class="newtag">${L("Nieuw", "New")}</span>` : ""}${mark}</button>`;
  }

  // Which version of an animal the book shows: its shiny one with the Shiny filter or with the switch at the top on shiny.
  // Finds without a shiny (the waters, most things on the seabed) always look the same.
  const cardKey = k => (bookShiny || logFilter === "shiny") && SHINY_KEYS.includes(k) ? "shiny:" + k : k;
  const bookShows = k => logFilter === "shiny" ? SHINY_KEYS.includes(k) : logFilter === "missing" ? !logbook.has(cardKey(k)) : logFilter === "found" ? logbook.has(cardKey(k)) : true;
  const lookEl = document.getElementById("bookLook");
  function drawLook() {
    lookEl.setAttribute("aria-label", L("Laat de dieren zien als", "Show the animals as"));
    for (const b of lookEl.children) {
      const shiny = b.dataset.look === "shiny";
      b.textContent = shiny ? "✦ Shiny" : L("Gewoon", "Regular");
      b.setAttribute("aria-pressed", String(shiny === bookShiny));
    }
  }
  function setBookLook(shiny) {
    bookShiny = shiny;
    store.set("oceaan-boekshiny", shiny);
    // "regular" means every animal, so also the ones that were set to shiny on their own page
    if (!shiny && shinyPick.size) { shinyPick.clear(); saveShinyPick(); }
    if (!shiny && logFilter === "shiny") logFilter = bookFilter = "all";
    // the pages are filled anew, so look up where the animal you were looking at has gone
    const cards = panelBody.querySelectorAll(".nb-spread > .nb-page:not(.nb-meter) .card[data-detail]");
    const here = cards.length && BOOK_PARTS.includes(bookGroups[bookAt + (bookSingle() ? 0 : 1)]) ? cards[cards.length - 1].dataset.detail.replace("shiny:", "") : null;
    renderPanel();
    const page = here ? bookPages.findIndex((h, i) => BOOK_PARTS.includes(bookGroups[i]) && (h.includes(`data-detail="${here}"`) || h.includes(`data-detail="shiny:${here}"`))) : -1;
    if (page >= 0) { bookAt = bookSingle() ? page : page - page % 2; showSpread(); }
  }
  lookEl.addEventListener("click", e => { const b = e.target.closest("[data-look]"); if (b && !bookTurning) setBookLook(b.dataset.look === "shiny"); });

  // The content of the book as a list of blocks; the pages are filled from it by measuring what fits.
  function bookBlocks() {
    const blocks = [];
    const all = LOG_GROUPS.flatMap(g => g[1]).filter(k => !k.startsWith("shiny:"));
    const got = all.filter(k => logbook.has(k)).length;
    const shinyGot = SHINY_KEYS.filter(k => logbook.has("shiny:" + k)).length;
    const news = LOG_GROUPS.flatMap(g => g[1]).filter(k => fresh.has(k) && logbook.has(k));
    const FILTERS = [["all", L("Alles", "All")], ["missing", L("Nog niet gevonden", "Not found yet")], ["found", L("Gevonden", "Found")], ["shiny", "Shiny"]];
    const master = panelEl.classList.contains("goldcover");
    let intro = `<h2 class="nb-title">${L("Veldnotities", "Field notes")}</h2>
      <p class="nb-sub">${master ? L("Logboek van een meester van de zee", "Logbook of a master of the sea") : L("Logboek van een onderzoeker onder water", "Logbook of an underwater researcher")}</p>
      ${master ? `<p class="nb-seal">★ ${L("Alle mijlpalen gehaald", "Every milestone reached")}</p>` : ""}
      <p class="nb-stat">${L(`<b>${got}</b> van ${all.length} gezien · <b>${shinyGot}</b> van ${SHINY_KEYS.length} shiny`, `<b>${got}</b> of ${all.length} seen · <b>${shinyGot}</b> of ${SHINY_KEYS.length} shiny`)}</p>
      <div class="nb-bar" aria-hidden="true"><i style="width:${Math.round((got / all.length) * 100)}%"></i></div>
      ${questHTML()}
      ${eventHTML()}
      ${glintHTML()}
      <p class="nb-note">${L(`In elke oceaan zwemmen hooguit ${newLimit()} dieren die nog niet in je logboek staan. Momenten en zeldzame dingen komen daar nog bij.`, `Every ocean holds at most ${newLimit()} animals that are not in your logbook yet. Moments and rare things come on top of that.`)}</p>
      <p class="nb-note">${lockSeconds() === 0 ? L("Nieuwe oceaan: altijd meteen, zonder wachten.", "New ocean: always right away, without waiting.") : introLeft() ? L(`Nieuwe oceaan: eerst je oefenduiken, nog ${INTRO.length - introDone()}. Daarna elke ${durationText(lockSeconds())}.`, `New ocean: first your practice dives, ${INTRO.length - introDone()} to go. After that every ${durationText(lockSeconds())}.`) : store.get(FREE_KEY, 0) < FREE_OCEANS ? L(`Nieuwe oceaan: nog ${FREE_OCEANS - store.get(FREE_KEY, 0)} keer zonder wachten, daarna elke ${durationText(lockSeconds())}.`, `New ocean: ${FREE_OCEANS - store.get(FREE_KEY, 0)} more without waiting, then every ${durationText(lockSeconds())}.`) : L(`Nieuwe oceaan: elke ${durationText(lockSeconds())}. Elke mijlpaal maakt dat korter.`, `New ocean: every ${durationText(lockSeconds())}. Every milestone makes that shorter.`)}</p>
      <h4 class="nb-fam">${L("Laat zien", "Show")}</h4>
      <div class="filters" role="group" aria-label="${L("Laat zien", "Show")}">` + FILTERS.map(([id, label]) => `<button type="button" class="chip pick ${logFilter === id ? "on" : ""}" data-filter="${id}" aria-pressed="${logFilter === id}">${label}</button>`).join("") + `</div>`;
    blocks.push({ html: intro, newPage: true, group: "intro", jump: "intro" });
    // the hunt list and the new finds are a block of their own, so on a phone they carry on overleaf instead of falling off the page
    intro = huntHTML();
    if (news.length) {
      const show = news.slice(0, 6);
      intro += `<h4 class="nb-fam">${L("Nieuw sinds je vorige keer", "New since last time")} <span>${news.length}</span></h4><div class="cards">` + show.map(k => k.startsWith("shiny:") ? bookCard(k.slice(6), true, true) : bookCard(k, true)).join("") + `</div>`;
      if (news.length > show.length) intro += `<p class="nb-note">${L(`…en nog ${news.length - show.length}, verderop in het boek.`, `…and ${news.length - show.length} more, further on in the book.`)}</p>`;
    }
    blocks.push({ html: intro, group: "intro" });

    // the milestones, under a heading per kind; under each one what it gives, so you can read it on a phone too
    const msItem = m => {
      const [have, need] = m.prog(), done = rewards.has(m.id);
      // a reached milestone keeps its tick when an update raises the goal; then the count shows what is new
      const goal = L(m.goal[0], m.goal[1]);
      const how = done && have >= need && goal.length <= 24 ? goal : `${Math.min(have, need)}/${need}`;
      const gives = (m.event ? L(m.goal[0], m.goal[1]) + " → " : "→ ") + L(m.reward[0], m.reward[1]);
      return `<li class="${done ? "on" : ""}"><span class="box" aria-hidden="true">${done ? "✓" : ""}</span><span class="what">${L(m.name[0], m.name[1])}<small class="gives">${gives}</small></span><span class="how">${how}</span></li>`;
    };
    const forGold = MILESTONES.filter(m => !m.event);
    blocks.push({ html: `<h4 class="nb-fam">${L("Mijlpalen", "Milestones")} <span>${forGold.filter(m => rewards.has(m.id)).length}/${forGold.length}</span></h4><p class="nb-note">${L("Elke mijlpaal geeft je iets. Haal je ze allemaal (de Spookjager telt niet mee), dan krijgt je logboek een gouden kaft.", "Every milestone gives you something. Reach them all (Ghost hunter does not count) and your logbook gets a golden cover.")}</p>`, group: "intro" });
    for (const [nl, en, ids] of MILESTONE_GROUPS) {
      const ms = ids.map(id => MILESTONES.find(m => m.id === id));
      blocks.push({ head: `<h5 class="nb-msgroup">${L(nl, en)} <span>${ms.filter(m => rewards.has(m.id)).length}/${ms.length}</span></h5>`,
        headMore: `<h5 class="nb-msgroup">${L(nl, en)} <span>${L("vervolg", "continued")}</span></h5>`, cards: ms.map(msItem), open: `<ul class="nb-check">`, close: `</ul>`, group: "intro" });
    }
    // the stickers from the milestones, stuck in at a slant; the ones still to earn are dashed outlines
    // (sticker by sticker, so they can start on the page where the milestones end)
    blocks.push({ head: `<h4 class="nb-fam">${L("Stickers", "Stickers")} <span>${STICKERS.filter(id => rewards.has(id)).length}/${STICKERS.length}</span></h4>`,
      headMore: `<h4 class="nb-fam">${L("Stickers", "Stickers")} <span>${L("vervolg", "continued")}</span></h4>`, open: `<div class="nb-stickers">`, close: `</div>`, group: "intro",
      cards: STICKERS.map((id, i) => { const m = MILESTONES.find(x => x.id === id), got = rewards.has(id); return `<figure class="nb-sticker${got ? " on" : ""}" style="--tilt:${(i % 2 ? 5 : -6)}deg" title="${L(m.goal[0], m.goal[1])}">${got ? `<img alt="" src="${stickerURL(id)}">` : `<span aria-hidden="true">?</span>`}<figcaption>${breakable(L(m.name[0], m.name[1]))}</figcaption></figure>`; }) });

    // the families; the first part starts on a new page, the parts after it carry on where the previous one ended.
    // The Shiny filter shows every animal with a shiny, in its shiny colours
    const has = k => logbook.has(cardKey(k));
    // in the same order as the tabs
    for (const title of BOOK_PARTS) {
      const grp = LOG_GROUPS.find(g => g[0] === title);
      if (!grp) continue;
      const subs = grp[2];
      let first = true;
      for (const [nl, en, keys] of subs) {
        const vis = keys.filter(bookShows);
        if (!vis.length) continue;
        blocks.push({ head: `<h4 class="nb-fam">${L(nl, en)} <span>${vis.filter(has).length}/${vis.length}</span></h4>`, headMore: `<h4 class="nb-fam">${L(nl, en)} <span>${L("vervolg", "continued")}</span></h4>`,
          cards: vis.map(k => bookCard(k, fresh.has(cardKey(k)) && has(k), cardKey(k) !== k)), newPage: first && !blocks.some(b => BOOK_PARTS.includes(b.group)), groupStart: first, group: title, jump: first ? title : null });
        first = false;
      }
    }
    // the apothecary cabinet (14-z-apotheek.js), always whole, whatever the filter
    pharmaBlocks().forEach((html, i) => blocks.push({ html, newPage: !i, group: "Apotheek", jump: i ? null : "Apotheek" }));
    // photos and the back of the book
    const photos = album.length
      ? `<div class="album">` + album.map(ph => `<button type="button" data-photo="${ph.id}" style="--tilt:${tiltOf(ph.id)}deg" aria-label="${L("Foto van ", "Photo from ")}${dateText(ph.d)}"><img alt="" src="${ph.img}"></button>`).join("") + `</div>`
      : `<p class="nb-note">${L(`Nog geen foto's. Maak een foto met de camera en kies "In mijn album".`, `No photos yet. Take a photo with the camera and choose "Add to my album".`)}</p>`;
    blocks.push({ html: photoBookHTML(), newPage: true, group: "album", jump: "album" });
    blocks.push({ html: `<h4 class="nb-fam">${L("Mijn foto's", "My photos")}</h4>` + photos, group: "album" });
    blocks.push({ html: `<h4 class="nb-fam">${L("Bewaren", "Keep")}</h4>
      <p class="nb-note">${L("Je logboek staat alleen in deze browser. Sla het op als bestand om het te bewaren, of om het op een ander apparaat in te laden. Het bestand bevat alles: je vondsten, je album, je fotoboek en je geredde dieren.", "Your logbook lives only in this browser. Save it as a file to keep it, or to load it on another device. The file holds everything: your finds, your album, your photo book and your rescued animals.")} ${store.get("oceaan-export", null) ? L(`Laatst opgeslagen: ${dateText(store.get("oceaan-export"))}.`, `Last saved: ${dateText(store.get("oceaan-export"))}.`) : L("Nog nooit opgeslagen.", "Never saved yet.")}</p>
      <div class="row"><button type="button" id="logExport">${L("Opslaan als bestand", "Save as file")}</button><button type="button" id="logImport">${L("Bestand inladen", "Load file")}</button><input type="file" id="logFile" accept="application/json,.json" hidden></div>
      <h4 class="nb-fam">${L("Opnieuw beginnen", "Start over")}</h4>
      <div class="row" id="resetRow"><button type="button" id="logReset">${L("Helemaal opnieuw beginnen", "Start all over again")}</button></div>
      <div class="row" id="resetConfirm" hidden>
        <span class="nb-note">${L("Alles wordt gewist: je logboek en shiny's, je album, je fotoboek, je stickers, je speurlijst en je instellingen. Je begint als nieuwe speler, met de welkomstuitleg. Dit kun je niet terugdraaien; sla je logboek eventueel eerst op als bestand.", "Everything is cleared: your logbook and shinies, your album, your photo book, your stickers, your hunt list and your settings. You start as a new player, with the welcome. This cannot be undone; save your logbook as a file first if you want to keep it.")}</span>
        <button type="button" id="logResetYes" class="primary">${L("Ja, begin opnieuw", "Yes, start over")}</button>
        <button type="button" id="logResetNo">${L("Annuleren", "Cancel")}</button>
      </div>`, newPage: true, group: "keep", jump: "keep" });
    return blocks;
  }

  // Fill the pages: a block goes on the current page if it fits. A family that does not fit whole fills the rest of
  // the page first and carries on overleaf, so there are no half-empty pages in the middle of the book.
  function paginate(blocks, meter) {
    const pages = [], groups = [], jumps = {};
    let cur = "", curGroup = "intro";
    const run = g => g === "intro" || g === "album" || g === "keep" ? "" : `<div class="nb-run">${groupName(g)}</div>`;
    const fits = html => { meter.innerHTML = html; return meter.scrollHeight <= meter.clientHeight + 1; };
    const flush = () => { if (cur) { pages.push(cur); groups.push(curGroup); } cur = ""; };
    for (const b of blocks) {
      if (b.newPage) flush();
      // a tab leafs to the page where its part really starts, so this is noted after a possible turn of the page
      const mark = () => { if (b.jump && !(b.jump in jumps)) jumps[b.jump] = pages.length; };
      if (b.html !== undefined) {
        // fixed blocks (the overview, milestones, photos, the back of the book) go on the next page when they no longer fit
        if (cur && !fits(cur + b.html)) flush();
        mark(); curGroup = b.group;
        cur = (cur || run(b.group)) + b.html;
        continue;
      }
      const open = b.open || `<div class="cards">`, close = b.close || `</div>`;
      // a new part that starts halfway down a page gets its name as a divider
      const lead = cur && b.groupStart ? `<div class="nb-run nb-run-mid">${groupName(b.group)}</div>` : "";
      const whole = b.head + open + b.cards.join("") + close;
      if (fits((cur || run(b.group)) + lead + whole)) { mark(); curGroup = b.group; cur = (cur || run(b.group)) + lead + whole; continue; }
      // the rest of this page is used when the head and a first row of photos fit there
      let base = (cur || run(b.group)) + lead;
      if (cur && !fits(base + b.head + open + b.cards.slice(0, 3).join("") + close)) { flush(); base = run(b.group); }
      mark(); curGroup = b.group;
      let head = b.head, list = [];
      for (const c of b.cards) {
        if (list.length && !fits(base + head + open + list.join("") + c + close)) {
          cur = base + head + open + list.join("") + close; flush();
          base = run(b.group); head = b.headMore; list = [];
        }
        list.push(c);
      }
      cur = base + head + open + list.join("") + close;
    }
    flush();
    meter.innerHTML = "";
    return { pages, groups, jumps };
  }

  function bookSkeleton(single, withNav) {
    return `<div class="nb">
      ${withNav ? `<nav class="nb-tabs" aria-label="${L("Delen van het logboek", "Parts of the logbook")}">` + BOOK_TABS.map(t => `<button type="button" class="nb-tab" data-jump="${t[0]}" style="--tab:var(--tab-${t[3]})">${tabLabel(t)}</button>`).join("") + `</nav>` : ""}
      <div class="nb-spread${single ? " single" : ""}">
        <section class="nb-page nb-left"></section>${single ? "" : `<section class="nb-page nb-right"></section>`}
        <div class="nb-spine" aria-hidden="true"></div>
        <section class="nb-page nb-meter" aria-hidden="true"></section>
      </div>
      ${withNav ? `<div class="nb-nav"><button type="button" class="nb-turn" data-turn="-1" aria-label="${L("Vorige bladzijde", "Previous page")}">‹ ${L("Vorige", "Previous")}</button><span class="nb-num" aria-live="polite"></span><button type="button" class="nb-turn" data-turn="1" aria-label="${L("Volgende bladzijde", "Next page")}">${L("Volgende", "Next")} ›</button></div>` : ""}
    </div>`;
  }

  // The pages are measured, so they wait until the book is laid out (right after opening, the panel can still be
  // without a size) and are measured again once the handwriting font has loaded.
  let bookWaits = 0, bookFontWait = false;
  const bookStillOpen = () => !panelEl.hidden && panelTab === "log" && !detailOpen;
  function renderBook() {
    panelEl.classList.add("book");
    drawLook();
    const single = bookSingle();
    panelBody.innerHTML = bookSkeleton(single, true);
    const meter = panelBody.querySelector(".nb-meter");
    if (meter.clientHeight < 120 && bookWaits < 20) { bookWaits++; requestAnimationFrame(() => { if (bookStillOpen()) renderBook(); }); return; }
    bookWaits = 0;
    if (!bookFontWait && document.fonts && document.fonts.status !== "loaded") {
      bookFontWait = true;
      document.fonts.ready.then(() => { if (bookStillOpen()) renderBook(); });
    }
    const { pages, groups, jumps } = paginate(bookBlocks(), meter);
    bookPages = pages; bookGroups = groups; bookJumps = jumps;
    // choosing a filter leafs straight to the first page with animals
    if (logFilter === "album") { bookAt = jumps.album; logFilter = bookFilter; }
    else if (logFilter !== bookFilter) { bookFilter = logFilter; bookAt = jumps.Dieren !== undefined ? jumps.Dieren : 0; }
    if (bookWant) { bookAt = jumps[bookWant] || 0; bookWant = null; }
    bookAt = Math.max(0, Math.min(bookPages.length - 1, bookAt));
    if (!single) bookAt -= bookAt % 2;
    for (const t of panelBody.querySelectorAll(".nb-tab")) t.disabled = t.dataset.jump !== "web" && !(t.dataset.jump in jumps); // the web is not a page of the book (18-z-web.js)
    showSpread();
  }

  const pageHTML = (i, side) => bookPages[i] !== undefined ? `${bookPages[i]}<div class="nb-pnum ${side}">${i + 1}</div>` : `<div class="nb-blank" aria-hidden="true"></div>`;
  function fillIn(root) { for (const img of root.querySelectorAll("img[data-thumb]")) img.src = thumbURL(img.dataset.thumb, img.dataset.seen === "1"); }

  function showSpread() {
    const left = panelBody.querySelector(".nb-left"), right = panelBody.querySelector(".nb-right");
    if (!left) return;
    left.innerHTML = pageHTML(bookAt, "l"); fillIn(left);
    if (right) { right.innerHTML = pageHTML(bookAt + 1, "r"); fillIn(right); }
    updateBookNav();
  }
  function updateBookNav() {
    const single = !panelBody.querySelector(".nb-right"), n = bookPages.length;
    const num = panelBody.querySelector(".nb-num");
    if (num) num.textContent = single || bookAt + 1 >= n ? `${bookAt + 1} / ${n}` : `${bookAt + 1}–${bookAt + 2} / ${n}`;
    const [prev, next] = panelBody.querySelectorAll(".nb-turn");
    if (prev) prev.disabled = bookAt <= 0;
    if (next) next.disabled = bookAt + (single ? 1 : 2) >= n;
    const g = bookGroups[bookAt], g2 = single ? g : bookGroups[bookAt + 1];
    for (const t of panelBody.querySelectorAll(".nb-tab")) t.classList.toggle("on", t.dataset.jump === g || t.dataset.jump === g2 && g2 !== undefined && t.dataset.jump !== "intro");
  }

  // Leafing: a page lifts at its edge and turns over, showing the next page on its back.
  function turnBook(delta) {
    const single = !panelBody.querySelector(".nb-right");
    bookGoTo(bookAt + delta * (single ? 1 : 2));
  }
  function bookGoTo(target) {
    const single = !panelBody.querySelector(".nb-right");
    target = Math.max(0, Math.min(bookPages.length - 1, target));
    if (!single) target -= target % 2;
    if (bookTurning || target === bookAt || detailOpen) return;
    const spread = panelBody.querySelector(".nb-spread");
    if (reduceMotion || !spread || !spread.animate) { bookAt = target; showSpread(); return; }
    const fwd = target > bookAt, left = spread.querySelector(".nb-left"), right = spread.querySelector(".nb-right");
    const leaf = document.createElement("div");
    let frames, done;
    if (single) {
      leaf.className = "nb-leaf one";
      if (fwd) {
        leaf.innerHTML = `<div class="nb-face nb-page nb-left">${pageHTML(bookAt, "l")}</div><div class="nb-face back nb-page nb-left"></div>`;
        left.innerHTML = pageHTML(target, "l"); fillIn(left);
        frames = [{ transform: "rotateY(0deg)", opacity: 1 }, { transform: "rotateY(-110deg)", opacity: 1, offset: 0.6 }, { transform: "rotateY(-180deg)", opacity: 0 }];
        done = () => {};
      } else {
        leaf.innerHTML = `<div class="nb-face nb-page nb-left">${pageHTML(target, "l")}</div><div class="nb-face back nb-page nb-left"></div>`;
        frames = [{ transform: "rotateY(-180deg)", opacity: 0 }, { transform: "rotateY(-110deg)", opacity: 1, offset: 0.4 }, { transform: "rotateY(0deg)", opacity: 1 }];
        done = () => { left.innerHTML = pageHTML(target, "l"); fillIn(left); };
      }
    } else if (fwd) {
      leaf.className = "nb-leaf fwd";
      leaf.innerHTML = `<div class="nb-face nb-page nb-right">${pageHTML(bookAt + 1, "r")}</div><div class="nb-face back nb-page nb-left">${pageHTML(target, "l")}</div>`;
      right.innerHTML = pageHTML(target + 1, "r"); fillIn(right);
      frames = [{ transform: "rotateY(0deg)" }, { transform: "rotateY(-180deg)" }];
      done = () => { left.innerHTML = pageHTML(target, "l"); fillIn(left); };
    } else {
      leaf.className = "nb-leaf bwd";
      leaf.innerHTML = `<div class="nb-face nb-page nb-left">${pageHTML(bookAt, "l")}</div><div class="nb-face back nb-page nb-right">${pageHTML(target + 1, "r")}</div>`;
      left.innerHTML = pageHTML(target, "l"); fillIn(left);
      frames = [{ transform: "rotateY(0deg)" }, { transform: "rotateY(180deg)" }];
      done = () => { right.innerHTML = pageHTML(target + 1, "r"); fillIn(right); };
    }
    fillIn(leaf);
    // a shadow sweeps over the turning page
    const shade = document.createElement("div"); shade.className = "nb-shade";
    leaf.append(shade);
    spread.append(leaf);
    bookTurning = true;
    sfxPage();
    const ease = "cubic-bezier(0.45, 0.05, 0.3, 1)";
    shade.animate([{ opacity: 0 }, { opacity: 0.5, offset: 0.5 }, { opacity: 0 }], { duration: 620, easing: ease });
    // finish when the page has turned, or after a moment anyway (a hidden tab pauses animations)
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      if (leaf.isConnected) { done(); leaf.remove(); }
      bookAt = target; bookTurning = false; updateBookNav();
    };
    leaf.animate(frames, { duration: 620, easing: ease }).finished.catch(() => {}).finally(finish);
    setTimeout(finish, 1200);
    bookAt = target;
    updateBookNav();
  }
  // a soft paper rustle
  function sfxPage() {
    try { tone({ type: "triangle", freqs: [[900, 0], [500, 0.25]], dur: 0.25, gain: 0.012, attack: 0.01, release: 0.2, verb: 0.2 }); } catch (e) {}
  }

  // The page of one animal: its photo taped in on the left with where and when below it, the notes and the rest of
  // its family on the right. On a phone it is all one page, one below the other.
  function renderBookDetail(photo, n) {
    panelEl.classList.add("book");
    const single = bookSingle();
    panelBody.innerHTML = bookSkeleton(single, false);
    const left = panelBody.querySelector(".nb-left"), right = panelBody.querySelector(".nb-right");
    // on one page: the way back and the colour tabs in one row, the photo beside where and when, then the notes
    if (single) left.innerHTML = `<div class="nb-detail one"><div class="nb-dhead">${n.back}<div>${photo.top}</div></div><div class="nb-dpair">${photo.figure}${n.side}</div>${n.body}${n.nav}</div>`;
    // on a spread: the photo on the left, the notes with where and when on the right
    else { left.innerHTML = `<div class="nb-detail">${photo.top}${photo.figure}</div>`; right.innerHTML = `<div class="nb-detail">${n.back}${n.body}${n.side}${n.nav}</div>`; }
    fillIn(panelBody);
    fitDetail();
  }
  // A page of the book never scrolls: when the notes do not fit, the photo gets smaller, and then the writing a little
  // tighter, until everything is on the page. Only in a very small window can the page still be moved with a finger
  // (without a scroll bar, and sideways swipes keep leafing).
  function fitDetail() {
    for (const d of panelBody.querySelectorAll(".nb-detail")) {
      const over = () => d.scrollHeight > d.clientHeight + 1;
      const photo = d.querySelector(".nb-photo"), one = d.classList.contains("one");
      for (let w = 100; over() && photo && w > (one ? 50 : 40); w -= 6) photo.style.width = `min(${w}%, 500px)`;
      if (over()) d.classList.add("tight");
      for (let w = one ? 50 : 40; over() && photo && w > 30; w -= 4) photo.style.width = `${w}%`;
      if (over()) d.classList.add("roll");
    }
  }


  // From the page of one animal you leaf on to the next one, in the same order as the book and with the same filter.
  function bookOrder() {
    return BOOK_PARTS.flatMap(title => { const g = LOG_GROUPS.find(x => x[0] === title); return g ? g[1].filter(bookShows) : []; });
  }
  function detailNeighbours(key) {
    const base = key.replace("shiny:", ""), order = bookOrder(), i = order.indexOf(base);
    if (i < 0 || order.length < 2) return null;
    // the ordinary page of the next animal, also from the shiny tab (unless the whole book is switched to shiny)
    return [order[(i - 1 + order.length) % order.length], order[(i + 1) % order.length]];
  }
  function detailNavHTML(key) {
    const nb = detailNeighbours(key);
    if (!nb) return "";
    const label = k => nm(k);
    return `<div class="nb-dnav"><button type="button" class="nb-back" data-dnav="-1" aria-label="${L("Vorige", "Previous")}: ${label(nb[0])}">‹ ${label(nb[0])}</button>` +
      `<button type="button" class="nb-back" data-dnav="1" aria-label="${L("Volgende", "Next")}: ${label(nb[1])}">${label(nb[1])} ›</button></div>`;
  }
  // From one animal to the next the page turns over, just like leafing through the rest of the book.
  function detailStep(d) {
    if (!detailOpen || !detailKey || bookTurning) return;
    const nb = detailNeighbours(detailKey);
    if (!nb) return;
    const pagesNow = () => [...panelBody.querySelectorAll(".nb-spread > .nb-page:not(.nb-meter)")].map(p => p.innerHTML);
    const before = pagesNow();
    sfxPage();
    openDetail(bookShiny ? cardKey(nb[d > 0 ? 1 : 0]) : nb[d > 0 ? 1 : 0], true, d);
    leafOver(d > 0, before, pagesNow());
  }
  // The turning page for two sets of page contents: what was there before, and what comes now.
  function leafOver(fwd, before, after) {
    const spread = panelBody.querySelector(".nb-spread");
    if (reduceMotion || !spread || !spread.animate || before.length !== after.length) return;
    const [left, right] = spread.querySelectorAll(".nb-page:not(.nb-meter)");
    const face = (cls, html) => `<div class="nb-face nb-page ${cls}">${html}</div>`;
    const leaf = document.createElement("div");
    leaf.inert = true; leaf.style.pointerEvents = "none";
    let frames, done = () => {};
    if (!right) {
      leaf.className = "nb-leaf one";
      if (fwd) {
        leaf.innerHTML = face("nb-left", before[0]) + face("back nb-left", "");
        frames = [{ transform: "rotateY(0deg)", opacity: 1 }, { transform: "rotateY(-110deg)", opacity: 1, offset: 0.6 }, { transform: "rotateY(-180deg)", opacity: 0 }];
      } else {
        leaf.innerHTML = face("nb-left", after[0]) + face("back nb-left", "");
        left.innerHTML = before[0];
        frames = [{ transform: "rotateY(-180deg)", opacity: 0 }, { transform: "rotateY(-110deg)", opacity: 1, offset: 0.4 }, { transform: "rotateY(0deg)", opacity: 1 }];
        done = () => { left.innerHTML = after[0]; };
      }
    } else if (fwd) {
      leaf.className = "nb-leaf fwd";
      leaf.innerHTML = face("nb-right", before[1]) + face("back nb-left", after[0]);
      left.innerHTML = before[0];
      frames = [{ transform: "rotateY(0deg)" }, { transform: "rotateY(-180deg)" }];
      done = () => { left.innerHTML = after[0]; };
    } else {
      leaf.className = "nb-leaf bwd";
      leaf.innerHTML = face("nb-left", before[0]) + face("back nb-right", after[1]);
      right.innerHTML = before[1];
      frames = [{ transform: "rotateY(0deg)" }, { transform: "rotateY(180deg)" }];
      done = () => { right.innerHTML = after[1]; };
    }
    const shade = document.createElement("div"); shade.className = "nb-shade";
    leaf.append(shade);
    spread.append(leaf);
    bookTurning = true;
    const ease = "cubic-bezier(0.45, 0.05, 0.3, 1)";
    shade.animate([{ opacity: 0 }, { opacity: 0.5, offset: 0.5 }, { opacity: 0 }], { duration: 620, easing: ease });
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      if (leaf.isConnected) { done(); leaf.remove(); }
      bookTurning = false;
      // the buttons on the new page get their focus back once the page lies still
      const nav = panelBody.querySelector(`[data-dnav="${fwd ? 1 : -1}"]`);
      if (nav) nav.focus({ preventScroll: true });
    };
    leaf.animate(frames, { duration: 620, easing: ease }).finished.catch(() => {}).finally(finish);
    setTimeout(finish, 1200);
  }

  // leafing with a swipe on a touch screen, through the book or from one animal to the next
  let swipe = null;
  panelBody.addEventListener("pointerdown", e => {
    if (panelTab !== "log") return;
    if ((!detailOpen && e.target.closest(".nb-spread")) || (detailKey && e.target.closest(".nb-detail"))) swipe = { x: e.clientX, y: e.clientY };
  });
  panelBody.addEventListener("pointerup", e => {
    if (!swipe) return;
    const dx = e.clientX - swipe.x, dy = e.clientY - swipe.y;
    swipe = null;
    if (Math.abs(dx) > 50 && Math.abs(dy) < 70) { if (detailKey) detailStep(dx < 0 ? 1 : -1); else turnBook(dx < 0 ? 1 : -1); }
  });
  panelBody.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.turn) turnBook(Number(b.dataset.turn));
    else if (b.dataset.jump && b.dataset.jump in bookJumps) bookGoTo(bookJumps[b.dataset.jump]);
  });
  // a different screen width can mean one page instead of two
  let bookResize = null;
  addEventListener("resize", () => {
    clearTimeout(bookResize);
    bookResize = setTimeout(() => { if (!panelEl.hidden && panelTab === "log" && !detailOpen) renderBook(); }, 200);
  });

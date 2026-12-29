  // ---- "Wie eet wie": the web of animals in the logbook -------------------------------------------------------
  // A drawing over the whole open book: every animal you have found, with lines to the animals it has something to do
  // with. The relations and the fixed places are in 00-relations.js. An animal you have not found yet is a question mark
  // with a pale line; which animal it is and what kind of relation is nowhere in the page, only that something is missing.
  // The drawing is made when the tab is opened and thrown away when you leave it, so it costs nothing in between.
  const WEB_SEEN_KEY = "oceaan-web-gezien"; // the animals that were in the web at the last visit; nothing else is kept
  const WEB_KINDS = {
    hunt: ["jaagt op of eet", "hunts or eats"], hide: ["schuilt bij", "shelters with"],
    clean: ["maakt schoon", "cleans"], team: ["jaagt samen met", "hunts together with"],
  };
  const WEB_PX = 140, WEB_PY = 126, WEB_COLS = 12, WEB_ROWS = 9, WEB_W = WEB_PX * WEB_COLS, WEB_H = WEB_PY * WEB_ROWS;
  const WEB_LOOSE_X = 120, WEB_LOOSE_Y = 108, WEB_LOOSE_TOP = WEB_H + 70, WEB_LOOSE_COLS = 14;
  let webOn = false, webView = null, webNow = null, webPick = null;
  const webShown = () => webOn && detailOpen && !detailKey && !!panelBody.querySelector(".web");

  // What there is to draw for a set of found animals. An animal that is not found has no key here, on purpose.
  function webModel(found) {
    const nodes = [], links = [], at = new Map(), pairs = new Map();
    const node = k => {
      if (!at.has(k)) {
        const [c, r] = WEB_SPOTS[k];
        at.set(k, nodes.length);
        nodes.push({ key: found.has(k) ? k : null, x: (c + 0.5) * WEB_PX, y: (r + 0.5) * WEB_PY });
      }
      return at.get(k);
    };
    // every found animal of the web has its place, also when nothing it belongs with has been found
    for (const rel of RELATIONS) {
      const [a, , b] = rel;
      if (!found.has(a) && !found.has(b)) continue;
      const i = node(a), j = node(b), id = Math.min(i, j) + "-" + Math.max(i, j);
      if (!pairs.has(id)) { const l = { a: i, b: j, rels: [] }; pairs.set(id, l); links.push(l); }
      if (found.has(a) && found.has(b)) pairs.get(id).rels.push(rel); // otherwise the kind stays a secret
    }
    // found, but without any relation: a row below the drawing, in the order in which they were found
    const loose = [...found].filter(k => ANIMALS[k] && !WEB_SPOTS[k]);
    loose.forEach((k, n) => nodes.push({ key: k, loose: true, x: (n % WEB_LOOSE_COLS + 0.5) * WEB_LOOSE_X, y: WEB_LOOSE_TOP + (Math.floor(n / WEB_LOOSE_COLS) + 0.5) * WEB_LOOSE_Y }));
    return { nodes, links, loose: loose.length };
  }
  const webFound = () => new Set([...logbook.keys()].filter(k => ANIMALS[k]));

  // ---- the sentences ---------------------------------------------------------------------------------
  function webWord(k) {
    const w = WEB_WORDS[k], i = LANG === "en" ? 1 : 0;
    return w ? { t: w[i], many: !!w[2 + i] } : { t: L("de ", "the ") + shinyLower(k, nm(k), LANG), many: false };
  }
  // one sentence for a relation, seen from the animal that was tapped (that matters only for hunting together)
  function webSentence(rel, from) {
    const [a, kind, b, , extra = {}] = rel, turn = kind === "team" && from === b;
    const s = extra.who ? { t: L(extra.who[0], extra.who[1]), many: true } : webWord(turn ? b : a), o = webWord(turn ? a : b).t;
    const often = extra.often ? " " + L(extra.often[0], extra.often[1]) : "", v = (one, more) => s.many ? more : one;
    const nl = { hunt: `${v("jaagt", "jagen")}${often} op ${o}`, eat: `${v("eet", "eten")}${often} ${o}`, hide: `${v("schuilt", "schuilen")}${often} bij ${o}`,
      clean: `${v("maakt", "maken")} ${o}${often} schoon`, team: `${v("jaagt", "jagen")}${often} samen met ${o}` };
    const en = { hunt: `${v("hunts", "hunt")} ${o}`, eat: `${v("eats", "eat")} ${o}`, hide: `${v("shelters", "shelter")} with ${o}`,
      clean: `${v("cleans", "clean")} ${o}`, team: `${v("hunts", "hunt")} together with ${o}` };
    const line = s.t + (LANG === "en" ? often + " " + en[kind] : " " + nl[kind]) + ".";
    return line.charAt(0).toUpperCase() + line.slice(1);
  }
  const webKind = rel => rel[1] === "eat" ? "hunt" : rel[1];

  // ---- the lines ----------------------------------------------------------------------------------------
  // Each kind differs in shape as well as in colour: a solid line with an arrow, a dashed line that ends in a shelter,
  // a dotted line that ends in a sparkle, and a double line with a ring. A line to a missing animal is thin and pale.
  function webLine(x1, y1, x2, y2, kind) {
    const len = Math.hypot(x2 - x1, y2 - y1) || 1, dx = (x2 - x1) / len, dy = (y2 - y1) / len, f = n => n.toFixed(1);
    const p = (d, side) => `${f(x1 + dx * d - dy * side)} ${f(y1 + dy * d + dx * side)}`;
    const seg = (d1, d2, side = 0) => `M${p(d1, side)}L${p(d2, side)}`;
    if (kind === "hunt") return `<path class="s" d="${seg(0, len - 10)}"/><path class="f" d="M${p(len, 0)}L${p(len - 15, 7)}L${p(len - 11, 0)}L${p(len - 15, -7)}Z"/>`;
    if (kind === "hide") return `<circle class="f" cx="${f(x1 + dx * 3)}" cy="${f(y1 + dy * 3)}" r="4"/><path class="s" d="${seg(8, len - 19)}"/><path class="e" d="M${p(len - 11, 10)}A10 10 0 0 0 ${p(len - 11, -10)}"/>`;
    if (kind === "clean") {
      const c = len - 8, r = 9, q = 2.6;
      return `<path class="s" d="${seg(2, len - 20)}"/><path class="f" d="M${p(c + r, 0)}L${p(c + q, q)}L${p(c, r)}L${p(c - q, q)}L${p(c - r, 0)}L${p(c - q, -q)}L${p(c, -r)}L${p(c + q, -q)}Z"/>`;
    }
    if (kind === "team") return `<path class="s" d="${seg(0, len / 2 - 6, 2.8)}${seg(0, len / 2 - 6, -2.8)}${seg(len / 2 + 6, len, 2.8)}${seg(len / 2 + 6, len, -2.8)}"/><circle class="e" cx="${f((x1 + x2) / 2)}" cy="${f((y1 + y2) / 2)}" r="6"/>`;
    return `<path class="s" d="${seg(0, len)}"/>`;
  }
  // from the edge of one card to the edge of the other; n lines between the same two animals run side by side
  function webBetween(p, q, kind, n, of) {
    const len = Math.hypot(q.x - p.x, q.y - p.y) || 1, dx = (q.x - p.x) / len, dy = (q.y - p.y) / len;
    const edge = Math.min(56 / Math.max(0.001, Math.abs(dx)), 48 / Math.max(0.001, Math.abs(dy))) + 2;
    // "beside" is counted from one fixed end, so two lines with opposite directions do not end up on top of each other
    const flip = p.x < q.x || (p.x === q.x && p.y < q.y) ? 1 : -1, side = (n - (of - 1) / 2) * 20 * flip;
    return webLine(p.x + dx * edge - dy * side, p.y + dy * edge + dx * side, q.x - dx * edge - dy * side, q.y - dy * edge + dx * side, kind);
  }
  function webLinksHTML(model) {
    return model.links.map(l => {
      const p = model.nodes[l.a], q = model.nodes[l.b], g = (cls, html) => `<g class="wl ${cls}" data-a="${l.a}" data-b="${l.b}">${html}</g>`;
      if (!l.rels.length) return g("gap", webBetween(p, q, null, 0, 1));
      return l.rels.map((rel, n) => {
        const same = p.key === rel[0];
        return g(webKind(rel), webBetween(same ? p : q, same ? q : p, webKind(rel), n, l.rels.length));
      }).join("");
    }).join("");
  }
  const webMark = kind => `<svg class="web-mark" viewBox="0 0 46 20" aria-hidden="true"><g class="wl ${kind || "gap"}">${webLine(2, 10, 43, 10, kind)}</g></svg>`;

  // ---- opening it ---------------------------------------------------------------------------------------
  function openWeb() {
    const found = webFound(), model = webModel(found), keep = webOn && webView;
    webOn = true; detailOpen = true; detailKey = null;
    panelEl.classList.add("book");
    const kept = store.get(WEB_SEEN_KEY, null), before = Array.isArray(kept) ? new Set(kept) : null;
    // the first time everything is new, so then nothing stands out; after that only what was found since the last visit
    const isNew = k => !!before && !!WEB_SPOTS[k] && !before.has(k);
    const news = keep ? new Set() : new Set(model.nodes.filter(n => n.key && isNew(n.key)).map(n => n.key));
    if (!rebuilding && found.size && (!before || [...found].some(k => !before.has(k)))) store.set(WEB_SEEN_KEY, [...found]);

    const tabs = `<nav class="nb-tabs" aria-label="${L("Delen van het logboek", "Parts of the logbook")}">` + BOOK_TABS.map(t =>
      `<button type="button" class="nb-tab${t[0] === "web" ? " on" : ""}" data-jump="${t[0]}" style="--tab:var(--tab-${t[3]})">${tabLabel(t)}</button>`).join("") + `</nav>`;
    let inside;
    if (!found.size) {
      inside = `<div class="web-empty"><h2 class="nb-title">${L("Wie eet wie", "Who eats whom")}</h2>
        <p class="nb-fact">${L("Hier komt een web van alle dieren die je vindt, met lijnen ertussen: wie op wie jaagt, wie bij wie schuilt en wie wie schoonmaakt.", "Here a web will grow of all the animals you find, with lines between them: who hunts whom, who shelters with whom and who cleans whom.")}</p>
        <p class="nb-fact">${L("Je hebt nog geen dieren gevonden. Roep je duiker, houd zijn lamp op een dier en het eerste staat erin!", "You have not found any animals yet. Call your diver, hold the lamp on an animal and the first one is in!")}</p></div>`;
    } else {
      const card = (n, i) => {
        const cls = `wn${n.key ? "" : " gap"}${n.loose ? " loose" : ""}${n.key && news.has(n.key) ? " new" : ""}`, at = `style="left:${n.x}px;top:${n.y}px"`;
        return n.key ? `<button type="button" class="${cls}" data-w="${i}" ${at}><img alt="" data-webthumb="${n.key}"><span>${nmBreak(n.key)}</span></button>`
          : `<button type="button" class="${cls}" data-w="${i}" ${at} aria-label="${L("Hier ontbreekt nog een dier", "An animal is still missing here")}"><b aria-hidden="true">?</b></button>`;
      };
      const legend = Object.keys(WEB_KINDS).map(k => `<li>${webMark(k)}${L(...WEB_KINDS[k])}</li>`).join("") + `<li>${webMark(null)}${L("nog niet gevonden", "not found yet")}</li>`;
      const tool = (id, label, sign) => `<button type="button" data-webtool="${id}" aria-label="${label}" title="${label}">${sign}</button>`;
      inside = `<ul class="web-legend" aria-label="${L("Wat de lijnen betekenen", "What the lines mean")}">${legend}</ul>
        <div class="web-view"><div class="web-world">
          <svg class="web-lines" width="${WEB_W}" height="${WEB_H}" viewBox="0 0 ${WEB_W} ${WEB_H}" aria-hidden="true">${webLinksHTML(model)}</svg>
          ${model.loose ? `<h3 class="web-loose" style="top:${WEB_LOOSE_TOP - 44}px">${L("Ook gezien, nog zonder lijn", "Also seen, no line yet")}</h3>` : ""}
          ${model.nodes.map(card).join("")}
        </div></div>
        <div class="web-tools">${tool("in", L("Groter", "Zoom in"), "+")}${tool("out", L("Kleiner", "Zoom out"), "−")}${tool("all", L("Alles in beeld", "Show everything"), "⤢")}${
          model.loose ? tool("loose", L("Ook gezien, nog zonder lijn", "Also seen, no line yet"), "⋯") : ""}</div>
        <div class="web-info" aria-live="polite" hidden></div>`;
    }
    panelBody.innerHTML = `<div class="nb">${tabs}<div class="nb-spread single"><section class="nb-page nb-left web">${inside}</section></div></div>`;
    for (const t of panelBody.querySelectorAll(".nb-tab")) t.disabled = t.dataset.jump !== "web" && !(t.dataset.jump in bookJumps);
    const on = panelBody.querySelector(".nb-tab.on");
    on.parentNode.scrollLeft = on.offsetLeft - 40;
    webNow = found.size ? { model, news } : null;
    if (!webNow) { webPick = null; return; }
    if (!keep) { webPick = null; webStart(); }
    webPlace();
    webPictures();
    if (webPick) { const i = model.nodes.findIndex(n => n.key === webPick); if (i >= 0) webChoose(i, true); else webPick = null; }
  }
  // away from the web, back to the pages of the book
  function leaveWeb() { webOn = false; webView = null; webNow = null; webPick = null; }

  // The pictures come in a few at a time, those in view first, so the web itself is there straight away.
  function webPictures() {
    const mine = webNow, box = webBox();
    const far = img => { const n = mine.model.nodes[img.parentNode.dataset.w]; return Math.hypot(n.x * webView.k + webView.x - box.w / 2, n.y * webView.k + webView.y - box.h / 2); };
    const list = [...panelBody.querySelectorAll("img[data-webthumb]")].map(img => [far(img), img]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
    const some = () => {
      if (webNow !== mine) return;
      const t0 = performance.now();
      do { const img = list.shift(); if (!img) return; img.src = thumbURL(img.dataset.webthumb, true); } while (performance.now() - t0 < 8);
      setTimeout(some, 0);
    };
    setTimeout(some, 0); // after the web itself has been drawn
  }

  // ---- moving and zooming ----------------------------------------------------------------------------------
  const webBox = () => { const v = panelBody.querySelector(".web-view"); return { w: v.clientWidth || 600, h: v.clientHeight || 400 }; };
  function webBounds(list) {
    const xs = list.map(n => n.x), ys = list.map(n => n.y);
    return { x0: Math.min(...xs) - 60, x1: Math.max(...xs) + 60, y0: Math.min(...ys) - 58, y1: Math.max(...ys) + 58 };
  }
  function webFit(b, most) {
    const v = webBox(), k = Math.min(most, v.w / (b.x1 - b.x0), v.h / (b.y1 - b.y0));
    webView = { k, x: v.w / 2 - (b.x0 + b.x1) / 2 * k, y: v.h / 2 - (b.y0 + b.y1) / 2 * k };
  }
  const webDrawn = () => { const n = webNow.model.nodes.filter(o => !o.loose); return n.length ? n : webNow.model.nodes; };
  // the first look: names large enough to read; all of it when that fits, otherwise around what is new, or the middle
  function webStart() {
    const list = webDrawn(), fresh1 = list.filter(n => n.key && webNow.news.has(n.key)), about = fresh1.length ? fresh1 : list.filter(n => n.key);
    webFit(webBounds(list), 1.1);
    if (webView.k >= 0.85) return;
    const mx = about.reduce((s, n) => s + n.x, 0) / about.length, my = about.reduce((s, n) => s + n.y, 0) / about.length;
    const c = about.reduce((a, n) => Math.hypot(n.x - mx, n.y - my) < Math.hypot(a.x - mx, a.y - my) ? n : a), v = webBox();
    webView = { k: 0.9, x: v.w / 2 - c.x * 0.9, y: v.h / 2 - c.y * 0.9 };
  }
  function webPlace(glide) {
    const world = panelBody.querySelector(".web-world");
    if (!world || !webView) return;
    // there is always something of the drawing left in view
    const v = webBox(), b = webBounds(webNow.model.nodes), k = webView.k, room = 90;
    webView.x = Math.min(v.w - room - b.x0 * k, Math.max(room - b.x1 * k, webView.x));
    webView.y = Math.min(v.h - room - b.y0 * k, Math.max(room - b.y1 * k, webView.y));
    world.classList.toggle("glide", !!glide && !reduceMotion);
    world.style.transform = `translate(${webView.x}px,${webView.y}px) scale(${k})`;
  }
  function webZoom(f, cx, cy, glide) {
    const v = webBox(), b = webBounds(webDrawn());
    const least = Math.min(0.6, v.w / (b.x1 - b.x0), v.h / (b.y1 - b.y0)), k = Math.max(least, Math.min(2.4, webView.k * f));
    if (cx === undefined) { cx = v.w / 2; cy = v.h / 2; }
    webView = { k, x: cx - (cx - webView.x) * k / webView.k, y: cy - (cy - webView.y) * k / webView.k };
    webPlace(glide);
  }
  function webTool(id) {
    if (id === "in") webZoom(1.35, undefined, undefined, true);
    else if (id === "out") webZoom(1 / 1.35, undefined, undefined, true);
    else if (id === "all") { webFit(webBounds(webDrawn()), 1.1); webPlace(true); }
    else {
      const l = webNow.model.nodes.filter(n => n.loose), v = webBox(), k = Math.max(0.75, Math.min(1, v.w / (Math.min(l.length, WEB_LOOSE_COLS) * WEB_LOOSE_X + 40)));
      webView = { k, x: 16, y: 60 - WEB_LOOSE_TOP * k }; webPlace(true);
    }
  }

  // ---- choosing an animal or a gap ----------------------------------------------------------------------------
  function webChoose(i, still) {
    const { model } = webNow, n = model.nodes[i], page = panelBody.querySelector(".web"), info = page.querySelector(".web-info");
    const mine = model.links.filter(l => l.a === i || l.b === i), hit = new Set([i, ...mine.flatMap(l => [l.a, l.b])]);
    webPick = n.key;
    page.classList.add("chosen");
    for (const el of page.querySelectorAll(".wn")) { const w = Number(el.dataset.w); el.classList.toggle("hit", hit.has(w)); el.classList.toggle("me", w === i); }
    for (const el of page.querySelectorAll(".web-lines .wl")) el.classList.toggle("hit", Number(el.dataset.a) === i || Number(el.dataset.b) === i);
    const close = `<button type="button" class="web-close" data-webtool="close" aria-label="${L("Sluiten", "Close")}">×</button>`;
    if (!n.key) info.innerHTML = `${close}<p>${L("Hier ontbreekt nog een dier.", "An animal is still missing here.")}</p>`;
    else {
      const rels = mine.flatMap(l => l.rels), open = mine.filter(l => !l.rels.length).length;
      info.innerHTML = `${close}<h3>${nm(n.key)}</h3>` + (rels.length ? `<ul>${rels.map(r => `<li>${webMark(webKind(r))}<span>${webSentence(r, n.key)}</span></li>`).join("")}</ul>` : "")
        + (open ? `<p>${open === 1 ? L("Eén lijn loopt naar een dier dat je nog niet hebt gevonden.", "One line leads to an animal you have not found yet.") : L(`${open} lijnen lopen naar dieren die je nog niet hebt gevonden.`, `${open} lines lead to animals you have not found yet.`)}</p>` : "")
        + (n.loose ? `<p>${L("Dit dier heeft nog geen lijn in het web.", "This animal has no line in the web yet.")}</p>` : "")
        + `<button type="button" class="nb-back" data-detail="${n.key}">${L("Naar de bladzijde van dit dier", "To this animal's page")} ›</button>`;
    }
    info.hidden = false; info.scrollTop = 0;
    if (!still) webReveal(n, info);
  }
  // when the chosen animal ends up under the card with the sentences (or off the edge), the drawing slides just far enough
  function webReveal(n, info) {
    const v = webBox(), k = webView.k, view = panelBody.querySelector(".web-view").getBoundingClientRect(), c = info && !info.hidden ? info.getBoundingClientRect() : null;
    let right = v.w, bottom = v.h;
    if (c) { if (c.width > view.width * 0.7) bottom = c.top - view.top; else if (n.y * k + webView.y + 50 * k > c.top - view.top) right = c.left - view.left; }
    const x = n.x * k + webView.x, y = n.y * k + webView.y, mx = Math.min(right / 2, 60 * k), my = Math.min(bottom / 2, 56 * k);
    const nx = Math.max(mx, Math.min(right - mx, x)), ny = Math.max(my, Math.min(bottom - my, y));
    if (Math.abs(nx - x) + Math.abs(ny - y) > 1) { webView.x += nx - x; webView.y += ny - y; webPlace(true); }
  }
  // everything back in view; true when something was chosen
  function webClear() {
    const page = panelBody.querySelector(".web.chosen");
    webPick = null;
    if (!page) return false;
    page.classList.remove("chosen");
    for (const el of page.querySelectorAll(".hit, .me")) el.classList.remove("hit", "me");
    page.querySelector(".web-info").hidden = true;
    return true;
  }

  // One finger or the mouse moves the drawing, two fingers or the wheel zoom it. A drag never counts as a tap.
  const webFingers = new Map();
  let webDragged = false, webGrip = null;
  panelBody.addEventListener("pointerdown", e => {
    if (!webNow || !webShown() || !e.target.closest(".web-view") || (e.pointerType === "mouse" && e.button !== 0)) return;
    if (!webFingers.size) webDragged = false;
    webFingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    webGrip = null;
  });
  panelBody.addEventListener("pointermove", e => {
    const f = webFingers.get(e.pointerId);
    if (!f || !webShown()) return;
    if (e.pointerType === "mouse" && !e.buttons) { webFingers.clear(); return; } // the button was let go outside the window
    const view = panelBody.querySelector(".web-view"), r = view.getBoundingClientRect();
    if (webFingers.size === 1) {
      const dx = e.clientX - f.x, dy = e.clientY - f.y;
      if (!webDragged && Math.hypot(dx, dy) < 8) return;
      if (!webDragged) { webDragged = true; try { view.setPointerCapture(e.pointerId); } catch (err) {} }
      webView.x += dx; webView.y += dy;
      f.x = e.clientX; f.y = e.clientY;
      webPlace();
      return;
    }
    f.x = e.clientX; f.y = e.clientY;
    const [a, b] = [...webFingers.values()], d = Math.hypot(a.x - b.x, a.y - b.y), mx = (a.x + b.x) / 2 - r.left, my = (a.y + b.y) / 2 - r.top;
    webDragged = true;
    if (webGrip) { webView.x += mx - webGrip.x; webView.y += my - webGrip.y; webZoom(d / Math.max(1, webGrip.d), mx, my); }
    webGrip = { d, x: mx, y: my };
  });
  for (const type of ["pointerup", "pointercancel"]) addEventListener(type, e => { webFingers.delete(e.pointerId); webGrip = null; });
  panelBody.addEventListener("wheel", e => {
    if (!webNow || !webShown() || !e.target.closest(".web-view")) return;
    e.preventDefault();
    const r = panelBody.querySelector(".web-view").getBoundingClientRect(), step = e.deltaMode ? e.deltaY * 30 : e.deltaY;
    webZoom(Math.exp(-Math.max(-150, Math.min(150, step)) * 0.0022), e.clientX - r.left, e.clientY - r.top);
  }, { passive: false });
  // before the other listeners of the panel, so letting go after a drag does not press the animal under the finger
  panelBody.addEventListener("click", e => {
    if (webDragged && e.target.closest(".web-view")) { webDragged = false; e.stopPropagation(); e.preventDefault(); }
  }, true);
  panelBody.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (b && b.dataset.jump === "web") { if (!webShown()) { leaveWeb(); openWeb(); } return; }
    if (!webShown()) return;
    if (b && b.dataset.jump) { leaveWeb(); bookWant = b.dataset.jump; renderPanel(); return; }
    if (!webNow) return;
    if (b && b.dataset.w !== undefined) { const i = Number(b.dataset.w); if (b.classList.contains("me")) webClear(); else webChoose(i); }
    else if (b && b.dataset.webtool === "close") webClear();
    else if (b && b.dataset.webtool) webTool(b.dataset.webtool);
    else if (e.target.closest(".web-view")) webClear();
  });
  // with the Tab key the drawing follows along
  panelBody.addEventListener("focusin", e => {
    if (webNow && webShown() && e.target.matches(".wn:focus-visible")) { const v = panelBody.querySelector(".web-view"); v.scrollTop = v.scrollLeft = 0; webReveal(webNow.model.nodes[e.target.dataset.w], panelBody.querySelector(".web-info")); }
  });
  let webResize = null;
  addEventListener("resize", () => { clearTimeout(webResize); webResize = setTimeout(() => { if (webShown()) openWeb(); }, 200); });

  // a made-up logbook for the screenshots and the self-test: empty, one animal, half of them or every one
  function webTestBook(which) {
    const all = Object.keys(ANIMALS), keep = which === "leeg" ? [] : which === "een" ? ["grouper"] : which === "vol" || which === "kies" ? all : all.filter((k, i) => i % 2 || k === "grouper");
    logbook = new Map(keep.map(k => [k, { n: 1, first: "2026-01-01" }]));
  }

// Exclusive accordion, hash, clickable plates/nodes, and a rail that
// lights from Start to the open step. Each set of choices (the practical
// certs, the specialty topics) stays hidden until the path reaches the step
// that opens it, and each choice opens its details in a centered pop-up.
(() => {
  const board = document.querySelector(".path-board");
  const svg = document.querySelector("[data-lines]");
  const forks = [...document.querySelectorAll(".path__step--fork")];
  const split = document.querySelector(".path__split");
  const modal = document.querySelector(".choice-modal");
  const modalStage = modal.querySelector(".step-card__stage");
  const modalTitle = document.getElementById("choice-modal-title");
  const modalBody = modal.querySelector(".choice-modal__body");
  const steps = [...document.querySelectorAll(".path__step[data-index]")];
  const cards = [...document.querySelectorAll(".step-card[id]")];
  const nodes = [...document.querySelectorAll(".path__node[data-goto]")];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  let current = null;
  let drawn = false;

  const NS = "http://www.w3.org/2000/svg";
  const TOPICS = [
    "topic-pentest",
    "topic-cloud",
    "topic-malware",
    "topic-forensics",
    "topic-detection",
    "topic-hunting",
    "topic-ai"
  ];
  const EDGES = [
    { from: "n0", to: "n1", upto: 1 },
    { from: "n1", to: "n2", upto: 2 },
    { from: "n2", to: "n3", upto: 3 },
    { from: "n2", to: "n4", upto: 4, skips: "practical-cert" },
    // Choices hang off one spine: down from the junction, then across to each card.
    { from: "n3", to: "ccd-l1", upto: 3, at: 3, branch: "ccd-l1", spine: "out" },
    { from: "n3", to: "btl1", upto: 3, at: 3, branch: "btl1", spine: "out" },
    { from: "n3", to: "htb-cdsa", upto: 3, at: 3, branch: "htb-cdsa", spine: "out" },
    { from: "n3", to: "thm-sal1", upto: 3, at: 3, branch: "thm-sal1", spine: "out" },
    { from: "ccd-l1", to: "n4", upto: 4, at: 3, branch: "ccd-l1", spine: "in" },
    { from: "btl1", to: "n4", upto: 4, at: 3, branch: "btl1", spine: "in" },
    { from: "htb-cdsa", to: "n4", upto: 4, at: 3, branch: "htb-cdsa", spine: "in" },
    { from: "thm-sal1", to: "n4", upto: 4, at: 3, branch: "thm-sal1", spine: "in" },
    { from: "n4", to: "n5", upto: 5 },
    { from: "n5", to: "n6", upto: 6 },
    { from: "n5", to: "n7", upto: 7, skips: "specialty" },
    // Topics hang off the specialty junction and join again at the advanced project.
    ...TOPICS.map((id) => ({ from: "n6", to: id, upto: 6, at: 6, branch: id, spine: "out" })),
    ...TOPICS.map((id) => ({ from: id, to: "n7", upto: 7, at: 6, branch: id, spine: "in" })),
    { from: "n7", to: "ngrind", upto: 99 },
    // Job hunt: beside the skills lane from step 4 when the board is wide
    // ("side"); after "Continue the grind" when it is not ("stacked").
    // These lines never light: the lit route follows the open step.
    { from: "n4", to: "j1", upto: 99, layout: "side" },
    { from: "ngrind", to: "j1", upto: 99, layout: "stacked" },
    { from: "j1", to: "j2", upto: 99 },
    { from: "j2", to: "j3", upto: 99 },
    { from: "j3", to: "ngoal", upto: 99, spine: "down" },
    { from: "ngrind", to: "ngoal", upto: 99, layout: "side" }
  ];

  const toggleOf = (card) => card.querySelector(".step-card__toggle");
  const panelOf = (card) => document.getElementById(toggleOf(card).getAttribute("aria-controls"));
  const isChoice = (card) => !!card.closest(".path__step--fork");
  const indexOf = (card) => Number(card.closest(".path__step").dataset.index);
  const forkAfter = (id) => forks.find((f) => f.dataset.parent === id);

  function setOpen(card, open) {
    card.classList.toggle("is-selected", open);
    if (isChoice(card)) return;
    const panel = panelOf(card);
    toggleOf(card).setAttribute("aria-expanded", String(open));
    panel.hidden = !open;
    panel.style.height = "";
  }

  // A choice stays a same-size tile on the path; its summary, cost and
  // details are copied into the pop-up, so the row never stretches.
  function showChoice(card) {
    modalStage.textContent = card.querySelector(".step-card__stage").textContent;
    modalTitle.textContent = card.querySelector(".display").textContent;
    const parts = [".step-card__sum", ".step-card__cost", ".step-card__more"]
      .map((sel) => card.querySelector(sel))
      .filter(Boolean)
      .map((el) => el.cloneNode(true));
    parts[parts.length - 1].hidden = false;
    modalBody.replaceChildren(...parts);
    if (!modal.open) modal.showModal();
  }

  function choose(card) {
    if (current !== card) select(card);
    showChoice(card);
  }

  // From a link or the URL: open the pop-up and park the tile in view behind it.
  function chooseAndShow(card) {
    choose(card);
    card.scrollIntoView({ block: "center" });
  }

  function paintRoute() {
    const reached = current ? indexOf(current) : -1;
    steps.forEach((step) => {
      const i = Number(step.dataset.index);
      step.classList.toggle("is-reached", i < reached);
      step.classList.toggle("is-current", i === reached);
    });
    nodes.forEach((node) => {
      node.setAttribute("aria-pressed", String(!!current && node.dataset.goto === current.id));
    });
    paintRails(reached);
  }

  function writeURL(card) {
    const url = new URL(location.href);
    url.searchParams.delete("node");
    url.hash = card ? card.id : "";
    history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
  }

  // A set of choices shows from the step that opens it on. Closing a choice
  // or a later step keeps them, so nothing vanishes under the pointer;
  // closing the opening step itself, or going back before it, hides them.
  function forkShownFor(f, card, closing) {
    const parent = document.getElementById(f.dataset.parent);
    if (card) return indexOf(card) >= indexOf(parent);
    if (closing === parent) return false;
    return !f.hidden;
  }

  function select(card, { scroll = false, focus = false } = {}) {
    const forksWere = forks.map((f) => f.hidden);
    forks.forEach((f) => {
      f.hidden = !forkShownFor(f, card, current);
    });
    const forksChanged = forks.some((f, i) => f.hidden !== forksWere[i]);
    if (current) setOpen(current, false);
    current = card;
    if (card) setOpen(card, true);
    paintRoute();
    writeURL(card);
    if (drawn || forksChanged) window.requestAnimationFrame(drawRails);
    if (card && scroll) card.scrollIntoView({ block: "start", behavior: reduce.matches ? "auto" : "smooth" });
    if (card && focus) toggleOf(card).focus({ preventScroll: true });
  }

  function toggle(card, opts) {
    if (isChoice(card)) choose(card);
    else select(current === card ? null : card, opts);
  }

  function anchorOf(id) {
    return board.querySelector(`[data-anchor="${id}"]`);
  }

  function pt(el) {
    const a = el.getBoundingClientRect();
    const b = board.getBoundingClientRect();
    const node = el.classList.contains("path__node");
    return {
      x: a.left + a.width / 2 - b.left,
      y: a.top + a.height / 2 - b.top,
      r: node ? Math.min(a.width, a.height) / 2 : 0
    };
  }

  function toward(from, to) {
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const len = Math.hypot(dx, dy) || 1;
    const inset = Math.max(from.r - 1, 0);
    return { x: from.x + (dx / len) * inset, y: from.y + (dy / len) * inset };
  }

  function elbow(a, b) {
    const p = toward(a, b);
    const q = toward(b, a);
    if (Math.abs(p.x - q.x) < 1.5) return `M${p.x} ${p.y} L${q.x} ${q.y}`;
    const midY = (p.y + q.y) / 2;
    return `M${p.x} ${p.y} L${p.x} ${midY} L${q.x} ${midY} L${q.x} ${q.y}`;
  }

  // "out": down the junction's spine, then across to the card.
  // "in": across from the card to the spine, then down to the next node.
  function spinePath(a, b, dir) {
    // "down": straight down the side column, then across into the node.
    if (dir === "down") {
      if (Math.abs(a.x - b.x) < 1.5) return elbow(a, b);
      const side = a.x > b.x ? b.r : -b.r;
      return `M${a.x} ${a.y + a.r} L${a.x} ${b.y} L${b.x + side} ${b.y}`;
    }
    if (dir === "out") return `M${a.x} ${a.y + a.r} L${a.x} ${b.y} L${b.x} ${b.y}`;
    return `M${a.x} ${a.y} L${b.x} ${a.y} L${b.x} ${b.y - b.r}`;
  }

  function raiseHot() {
    svg.querySelectorAll("path.is-hot").forEach((p) => svg.appendChild(p));
  }

  function ensureDefs() {
    if (svg.querySelector("#rail-hot")) return;
    const defs = document.createElementNS(NS, "defs");
    const g = document.createElementNS(NS, "linearGradient");
    g.setAttribute("id", "rail-hot");
    g.setAttribute("x1", "0");
    g.setAttribute("y1", "0");
    g.setAttribute("x2", "0");
    g.setAttribute("y2", "1");
    [
      ["0", "#d8beff"],
      ["0.35", "#a868e3"],
      ["0.7", "#4135c3"],
      ["1", "#3e3183"]
    ].forEach(([off, color]) => {
      const s = document.createElementNS(NS, "stop");
      s.setAttribute("offset", off);
      s.setAttribute("stop-color", color);
      g.appendChild(s);
    });
    defs.appendChild(g);
    svg.appendChild(defs);
  }

  function edgeIsHot(edge, reached) {
    if (reached < 0 || edge.dashed) return false;
    if (edge.branch) {
      if (reached > edge.at) return true;
      if (reached === edge.at && edge.upto === edge.at) return current && current.id === edge.branch;
      return false;
    }
    return reached >= edge.upto;
  }

  function laneLayout() {
    return split && getComputedStyle(split).display === "grid" ? "side" : "stacked";
  }

  function drawRails() {
    if (!svg || !board) return;
    ensureDefs();
    const box = board.getBoundingClientRect();
    svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
    svg.setAttribute("width", String(box.width));
    svg.setAttribute("height", String(box.height));

    svg.querySelectorAll("path[data-edge]").forEach((p) => p.remove());

    const reached = current ? indexOf(current) : -1;

    EDGES.forEach((edge, i) => {
      const aEl = anchorOf(edge.from);
      const bEl = anchorOf(edge.to);
      if (!aEl || !bEl) return;
      if (edge.skips && !forkAfter(edge.skips).hidden) return;
      if (edge.layout && edge.layout !== laneLayout()) return;
      if (aEl.closest("[hidden]") || bEl.closest("[hidden]")) return;
      const p = document.createElementNS(NS, "path");
      p.setAttribute("d", edge.spine ? spinePath(pt(aEl), pt(bEl), edge.spine) : elbow(pt(aEl), pt(bEl)));
      p.dataset.edge = String(i);
      p.style.setProperty("--i", String(i));
      if (edge.dashed) p.classList.add("is-dashed");
      if (edgeIsHot(edge, reached)) p.classList.add("is-hot");
      svg.appendChild(p);
      p.style.setProperty("--len", String(p.getTotalLength()));
      if (drawn || reduce.matches) {
        p.style.strokeDasharray = "none";
        p.style.strokeDashoffset = "0";
      }
    });
    raiseHot();
  }

  function paintRails(reached) {
    svg.querySelectorAll("path[data-edge]").forEach((p) => {
      const edge = EDGES[Number(p.dataset.edge)];
      if (!edge) return;
      p.classList.toggle("is-hot", edgeIsHot(edge, reached));
    });
    raiseHot();
  }

  cards.forEach((card) => {
    toggleOf(card).addEventListener("click", (e) => {
      e.stopPropagation();
      toggle(card);
    });
    card.addEventListener("click", (e) => {
      if (e.target.closest("a, .step-card__more, .step-card__toggle")) return;
      toggle(card);
    });
  });

  nodes.forEach((node) => {
    node.addEventListener("click", () => {
      const card = cards.find((c) => c.id === node.dataset.goto);
      if (card) toggle(card, { scroll: true, focus: true });
    });
  });

  function cardFromLocation() {
    const hashId = location.hash.replace(/^#/, "");
    const queryId = new URLSearchParams(location.search).get("node");
    return cards.find((card) => card.id === hashId) || cards.find((card) => card.id === queryId) || null;
  }

  function openFromLocation({ scroll = false } = {}) {
    const linked = cardFromLocation();
    if (linked && isChoice(linked)) {
      chooseAndShow(linked);
      return;
    }
    if (linked === current) return;
    select(linked, { scroll: !!linked && scroll, focus: false });
  }

  window.addEventListener("hashchange", () => openFromLocation({ scroll: true }));

  // site.js turns in-page links into a plain scroll, so the "Pick one"
  // links open their choice here.
  board.querySelectorAll('.step-card__more a[href^="#"]').forEach((link) => {
    const card = cards.find((c) => `#${c.id}` === link.getAttribute("href"));
    if (card && isChoice(card)) link.addEventListener("click", () => chooseAndShow(card));
  });

  modal.querySelector(".choice-modal__close").addEventListener("click", () => modal.close());
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.close();
  });
  modal.addEventListener("close", () => {
    if (current) toggleOf(current).focus({ preventScroll: true });
  });

  document.addEventListener(
    "keydown",
    (e) => {
      if (e.key !== "Escape") return;
      if (modal.open || !current) return;
      e.stopPropagation();
      const closed = current;
      select(null);
      toggleOf(closed).focus({ preventScroll: true });
    },
    true
  );

  let resizeQueued = false;
  const ro = new ResizeObserver(() => {
    if (!drawn) return;
    if (resizeQueued) return;
    resizeQueued = true;
    window.requestAnimationFrame(() => {
      resizeQueued = false;
      drawRails();
    });
  });

  function start() {
    openFromLocation({ scroll: true });
    drawRails();
    window.setTimeout(
      () => {
        if (svg) svg.classList.add("is-drawn");
        drawn = true;
        ro.observe(board);
      },
      reduce.matches ? 0 : 950
    );
  }

  if (document.fonts && document.fonts.ready) document.fonts.ready.then(start);
  else start();
})();

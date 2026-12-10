/* Resume guide: pick a section of the example resume and the panel shows its tips.
   Wide screens draw a line from the section to the panel; narrower screens slide the
   panel up as a sheet. Without this script every tip stays listed under the resume. */
(() => {
  const hud = document.querySelector("[data-hud]");
  if (!hud) return;

  const panel = hud.querySelector(".hud-panel");
  const status = panel.querySelector("#hud-panel-status");
  const closeBtn = panel.querySelector(".hud-panel__close");
  const tips = [...panel.querySelectorAll(".tip")];
  const sections = [...hud.querySelectorAll(".rs")];
  const indexBtns = [...document.querySelectorAll(".hud-index button")];
  const triggers = [...hud.querySelectorAll(".rs__hit"), ...indexBtns];
  const link = hud.querySelector(".hud__link");
  const line = link.querySelector(".hud__line");
  const dot = link.querySelector(".hud__dot");
  const ring = link.querySelector(".hud__ring");
  const wide = window.matchMedia("(min-width: 1100px)");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const order = sections.map((s) => s.dataset.sec);

  let active = null;
  let opener = null;
  let frame = 0;

  function show(sec) {
    tips.forEach((t) => {
      t.hidden = t.dataset.tip !== (sec || "idle");
    });
  }

  function select(sec, from) {
    active = sec;
    opener = from || null;
    sections.forEach((s) => s.classList.toggle("is-active", s.dataset.sec === sec));
    indexBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.sec === sec)));
    show(sec);
    const title = panel.querySelector(`.tip[data-tip="${sec}"] .tip__title`).textContent;
    status.textContent = `Section ${order.indexOf(sec) + 1} of ${order.length}: ${title}`;
    panel.scrollTop = 0;

    if (wide.matches) {
      const sec = hud.querySelector(`.rs[data-sec="${active}"]`);
      if (indexBtns.includes(from)) {
        sec.scrollIntoView({ block: "center", behavior: motion.matches ? "auto" : "smooth" });
      }
      draw(true);
    } else {
      hud.classList.add("is-open");
      panel.focus({ preventScroll: true });
    }
  }

  function close() {
    if (!hud.classList.contains("is-open")) return;
    hud.classList.remove("is-open");
    if (opener) opener.focus({ preventScroll: true });
  }

  // Moves the panel level with the section (kept inside the band), then draws an
  // elbow line out of the section's right edge, across the gap, into the panel.
  function draw(animate) {
    const sec = active && hud.querySelector(`.rs[data-sec="${active}"]`);
    if (!sec || !wide.matches) {
      panel.style.removeProperty("--panel-y");
      link.classList.remove("is-on");
      return;
    }
    const box = hud.getBoundingClientRect();
    const a = sec.getBoundingClientRect();
    const top = a.top - box.top;
    const y = Math.max(0, Math.min(top - 8, hud.offsetHeight - panel.offsetHeight));
    panel.style.setProperty("--panel-y", `${Math.round(y)}px`);
    const sx = a.right - box.left;
    const sy = top + Math.min(a.height / 2, 28);
    const ex = panel.offsetLeft;
    const ey = panel.offsetTop + y + 22;
    const mx = Math.round(sx + (ex - sx) / 2);
    line.setAttribute("d", `M${sx} ${sy} H${mx} V${ey} H${ex}`);
    dot.setAttribute("cx", sx);
    dot.setAttribute("cy", sy);
    ring.setAttribute("cx", sx);
    ring.setAttribute("cy", sy);
    ring.style.transformOrigin = `${sx}px ${sy}px`;
    link.classList.add("is-on");

    if (animate) {
      const len = Math.ceil(line.getTotalLength());
      line.style.strokeDasharray = String(len);
      line.style.setProperty("--len", String(len));
      link.classList.remove("is-drawing");
      void link.getBoundingClientRect();
      link.classList.add("is-drawing");
    }
  }

  function redraw() {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      draw(false);
    });
  }

  line.addEventListener("animationend", () => {
    link.classList.remove("is-drawing");
    line.style.strokeDasharray = "";
  });

  triggers.forEach((btn) => {
    btn.addEventListener("click", () => select(btn.dataset.sec, btn));
  });

  closeBtn.addEventListener("click", close);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
  });

  wide.addEventListener("change", () => {
    hud.classList.remove("is-open");
    draw(false);
  });

  window.addEventListener("resize", redraw);

  hud.classList.add("is-ready");
  show(null);
})();

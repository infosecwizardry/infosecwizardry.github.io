/* Entry-level jobs page. js/jobs-data.js is written by the job board program and holds text taken from job sites,
   so every value goes in as text, never as HTML. */
(() => {
  const { checked, unchecked, jobs } = window.JOBS;
  const list = document.getElementById("job-cards");
  const count = document.getElementById("jobs-count");
  const filters = document.getElementById("jobs-filters");
  const day = (iso) =>
    new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

  /* A card says "TX". Someone looking for Texas types either one. */
  const STATES = {
    AL: "Alabama", AK: "Alaska", AZ: "Arizona", AR: "Arkansas", CA: "California",
    CO: "Colorado", CT: "Connecticut", DE: "Delaware", FL: "Florida", GA: "Georgia",
    HI: "Hawaii", ID: "Idaho", IL: "Illinois", IN: "Indiana", IA: "Iowa",
    KS: "Kansas", KY: "Kentucky", LA: "Louisiana", ME: "Maine", MD: "Maryland",
    MA: "Massachusetts", MI: "Michigan", MN: "Minnesota", MS: "Mississippi", MO: "Missouri",
    MT: "Montana", NE: "Nebraska", NV: "Nevada", NH: "New Hampshire", NJ: "New Jersey",
    NM: "New Mexico", NY: "New York", NC: "North Carolina", ND: "North Dakota", OH: "Ohio",
    OK: "Oklahoma", OR: "Oregon", PA: "Pennsylvania", RI: "Rhode Island", SC: "South Carolina",
    SD: "South Dakota", TN: "Tennessee", TX: "Texas", UT: "Utah", VT: "Vermont",
    VA: "Virginia", WA: "Washington", WV: "West Virginia", WI: "Wisconsin", WY: "Wyoming",
  };
  const searchable = (job) => {
    const states = job.place.split(/[^A-Za-z]+/).map((part) => STATES[part] || "");
    return ` ${[job.title, job.company, job.place, ...states].join(" ")}`.toLowerCase().replace(/[^a-z0-9+]+/g, " ");
  };

  const add = (parent, tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.textContent = text;
    parent.append(node);
    return node;
  };

  /* The pop-up only lays out what the data file holds: every line in it was written and checked by the job board program. */
  const modal = document.getElementById("job-modal");
  const modalBody = modal.querySelector(".job-modal__body");
  const modalLink = modal.querySelector(".btn");
  const NOT_FOUND = {
    Experience: "years of experience", Degree: "degree", Certifications: "certifications", Skills: "skills", Clearance: "clearance",
    Citizenship: "citizenship", Pay: "pay", "Work place": "where you work", Shifts: "shifts", Travel: "travel",
    "Job type": "job type", "The work": "the daily work",
  };
  const where = (job) => [job.company, job.place].join(" · ");

  const facts = (parent, job, rows) => {
    if (!rows.length) return;
    const list = add(parent, "dl", "job-facts", "");
    rows.forEach(([name, lines]) => {
      const row = add(list, "div", "", "");
      add(row, "dt", "", name);
      const said = add(row, "dd", "", "");
      lines.forEach((line, n) => add(said, "p", name === "Clearance" && job.active && !n ? "is-strong" : "", line));
    });
  };

  const open = (job) => {
    modal.querySelector(".job-card__type").textContent = job.category;
    document.getElementById("job-modal-title").textContent = job.title;
    modal.querySelector(".job-modal__who").textContent = where(job);
    modalBody.replaceChildren();

    const need = add(modalBody, "div", "", "");
    add(need, "h3", "", "What you need");
    if (job.ways.length > 1) add(need, "p", "job-ways__note", "You can qualify any one of these ways:");
    if (job.ways.length) {
      const ways = add(need, "ul", "job-ways", "");
      job.ways.forEach(([amount, who]) => {
        const way = add(ways, "li", "", "");
        add(way, "b", "", amount);
        if (who || /\d/.test(amount)) add(way, "span", "", who || "of experience");
      });
    }
    facts(need, job, job.need);
    if (!job.ways.length && !job.need.length) add(need, "p", "", "The posting may ask for skills that are not shown here. Read it before you apply.");

    if (job.about.length) {
      const about = add(modalBody, "div", "", "");
      add(about, "h3", "", "The job");
      facts(about, job, job.about);
    }

    const missing = job.missing.map((name) => NOT_FOUND[name]).join(", ");
    if (missing) add(modalBody, "p", "job-modal__quiet", `We found nothing on: ${missing}. The posting may say more.`);
    if (job.cut) add(modalBody, "p", "job-modal__quiet", "The posting's text was cut off, so details may be missing.");

    modalLink.href = job.apply || job.url;
    const site = new URL(job.url).hostname === "www.dice.com" ? "Dice" : "Indeed";
    modalLink.textContent = job.apply ? "Read the employer's posting" : `Read the posting on ${site}`;
    modal.querySelector(".job-modal__posted").textContent = `Posted ${day(job.posted)}`;
    modal.showModal();
    modalBody.scrollTop = 0;
  };

  /* A press that starts inside and ends outside (selecting text) does not close it. */
  let pressed = null;
  modal.addEventListener("pointerdown", (event) => { pressed = event.target; });
  modal.addEventListener("click", (event) => { if (event.target === modal && pressed === modal) modal.close(); });
  modal.querySelector(".job-modal__close").addEventListener("click", () => modal.close());

  const cards = jobs.map((job) => {
    const card = document.createElement("li");
    card.className = "job-card";
    add(card, "p", "job-card__type", job.category);
    const button = add(add(card, "h3", "job-card__title", ""), "button", "job-card__open", "");
    button.type = "button";
    button.setAttribute("aria-haspopup", "dialog");
    add(button, "span", "", job.title);
    button.addEventListener("click", () => open(job));
    add(card, "p", "job-card__where", where(job));
    if (job.work) add(card, "p", "job-card__work", job.work);
    const quick = add(card, "div", "job-card__quick", "");
    if (job.active) add(quick, "p", "is-strong", `Needs an active ${job.active} clearance`);
    add(quick, "p", "", job.years);
    if (job.pay) add(quick, "p", "", job.pay);
    const posted = add(card, "p", "job-card__posted", job.new ? "" : `Posted ${day(job.posted)}`);
    if (job.new) {
      add(posted, "b", "", "New.");
      posted.append(` Posted ${day(job.posted)}`);
    }
    list.append(card);
    return { card, job, words: searchable(job) };
  });

  const options = (name, values) => {
    [...new Set(values)].filter(Boolean).sort().forEach((value) => {
      filters.elements[name].add(new Option(value, value));
    });
  };
  options("category", jobs.map((job) => job.category));
  options("work", jobs.map((job) => job.work));

  const show = () => {
    const words = filters.elements.words.value.toLowerCase().split(/[^a-z0-9+]+/).filter(Boolean);
    const category = filters.elements.category.value;
    const work = filters.elements.work.value;
    let shown = 0;
    cards.forEach((one) => {
      const fits =
        words.every((word) => one.words.includes(` ${word}`)) &&
        (!category || one.job.category === category) &&
        (!work || one.job.work === work);
      one.card.hidden = !fits;
      shown += fits;
    });
    const open = unchecked ? ` We could not check whether ${unchecked} of them are still open.` : "";
    count.textContent = `${shown} of ${jobs.length} jobs. Last checked ${day(checked)}.${open}`;
  };

  filters.addEventListener("input", show);
  filters.addEventListener("submit", (event) => event.preventDefault());
  show();
})();

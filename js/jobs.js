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
    CO: "Colorado", CT: "Connecticut", DC: "Washington, DC", DE: "Delaware", FL: "Florida", GA: "Georgia", GU: "Guam",
    HI: "Hawaii", ID: "Idaho", IL: "Illinois", IN: "Indiana", IA: "Iowa",
    KS: "Kansas", KY: "Kentucky", LA: "Louisiana", ME: "Maine", MD: "Maryland",
    MA: "Massachusetts", MI: "Michigan", MN: "Minnesota", MS: "Mississippi", MO: "Missouri",
    MT: "Montana", NE: "Nebraska", NV: "Nevada", NH: "New Hampshire", NJ: "New Jersey",
    NM: "New Mexico", NY: "New York", NC: "North Carolina", ND: "North Dakota", OH: "Ohio",
    OK: "Oklahoma", OR: "Oregon", PA: "Pennsylvania", PR: "Puerto Rico", RI: "Rhode Island", SC: "South Carolina",
    SD: "South Dakota", TN: "Tennessee", TX: "Texas", UT: "Utah", VT: "Vermont",
    VA: "Virginia", WA: "Washington", WV: "West Virginia", WI: "Wisconsin", WY: "Wyoming",
  };
  /* Every place of a job as [town, state's code]. The line on the card stops at three. */
  const places = (job) => job.places || [];
  const searchable = (job) => {
    const named = places(job).flatMap(([town, state]) => [town, state, STATES[state] || ""]);
    return ` ${[job.title, job.company, job.place, ...named].join(" ")}`.toLowerCase().replace(/[^a-z0-9+]+/g, " ");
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
  /* The rows a job may lack without a row of its own saying so. */
  const ALSO = { Citizenship: "citizenship", Shifts: "shifts", Travel: "travel" };
  const where = (job) => [job.company, job.place].join(" · ");
  /* The card's line may end in "+5 more". The pop-up names them all, so it is clear why a job is found under a state. */
  const everyPlace = (job) => {
    if (!/\+\d+ more$/.test(job.place)) return job.place;
    return places(job)
      .map(([town, state]) => (town ? [town, state].filter(Boolean).join(", ") : STATES[state]))
      .join("; ");
  };

  const NONE = "None listed";
  const CHECK = "Check the posting.";
  /* Rows every job has, in this order, so two jobs can be compared. */
  const ALWAYS = {
    need: ["Experience", "Degree", "Certifications", "Skills", "Clearance"],
    about: ["Daily work", "Pay", "Work place", "Job type"],
  };
  const upper = (name) => (/^[a-z]+(?=$|[ ,/-])/.test(name) ? name[0].toUpperCase() + name.slice(1) : name);
  const blank = (name) => (name === "Experience" ? "No years listed" : NONE);

  const bullets = (parent, items, className) => {
    const list = add(parent, "ul", className, "");
    items.forEach((item) => add(list, "li", "", item));
    return list;
  };

  /* A posting can name forty duties. The main ones come first in the data, so a long list starts with those and a button
     brings the rest. The button leaves with it, and the focus goes to the first line that came. */
  const FIRST = 15;
  const duties = (parent, items) => {
    const rest = [...bullets(parent, items, "job-list").children].slice(FIRST);
    if (rest.length < 3) return;
    rest.forEach((item) => { item.hidden = true; });
    const more = add(parent, "button", "job-facts__more", `Show all ${items.length} duties`);
    more.type = "button";
    more.addEventListener("click", () => {
      rest.forEach((item) => { item.hidden = false; });
      rest[0].tabIndex = -1;
      rest[0].focus({ preventScroll: true });
      more.remove();
    });
  };

  /* A line is a sentence, or a group of names with its label and a remark; duties are a group without a label. A line that only sends the reader to the posting
     is set quieter; it keeps its place, so "Most of the work is of another kind" stays first. */
  const answer = (cell, lines, strong) => {
    const quiet = (line) => lines.length > 1 && line.endsWith(CHECK);
    const plain = lines.filter((line) => !line.names && !quiet(line));
    let sentences = null;
    lines.forEach((line) => {
      if (line.names) {
        if (line.label) {
          add(cell, "p", "job-facts__group", line.label);
          bullets(cell, line.names.map(upper), "job-list job-list--names");
        } else duties(cell, line.names);
        if (line.note) add(cell, "p", "job-facts__note", line.note);
      } else if (quiet(line)) {
        add(cell, "p", "job-facts__note", line);
      } else {
        const bold = strong && line === plain[0] ? "is-strong" : "";
        if (plain.length > 1) sentences ??= add(cell, "ul", "job-list", "");
        add(sentences ?? cell, sentences ? "li" : "p", bold, line);
      }
    });
  };

  /* "None listed" stands only where the job was read for a detail and the posting has none. */
  const facts = (parent, job, part) => {
    const said = new Map(job[part]);
    const names = [...new Set([...ALWAYS[part], ...said.keys()])].filter((name) => said.has(name) || job.missing.includes(name));
    const list = add(parent, "dl", "job-facts", "");
    names.forEach((name) => {
      const row = add(list, "div", "", "");
      add(row, "dt", "", name);
      const cell = add(row, "dd", "", "");
      if (said.has(name)) answer(cell, said.get(name), name === "Clearance" && job.active);
      else add(cell, "p", "is-none", blank(name));
    });
  };

  const open = (job) => {
    modal.querySelector(".job-card__type").textContent = job.category;
    document.getElementById("job-modal-title").textContent = job.title;
    modal.querySelector(".job-modal__who").textContent = [job.company, everyPlace(job)].join(" · ");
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
    facts(need, job, "need");

    const about = add(modalBody, "div", "", "");
    add(about, "h3", "", "The job");
    facts(about, job, "about");

    const missing = job.missing.filter((name) => ALSO[name]).map((name) => ALSO[name]);
    if (missing.length) add(modalBody, "p", "job-modal__quiet", `Also not listed: ${missing.join(", ")}.`);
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
    const quick = add(card, "dl", "job-card__facts", "");
    const fact = (name, text, className) => {
      const row = add(quick, "div", "", "");
      const none = !text && job.missing.includes(name);
      add(row, "dt", "", name);
      add(row, "dd", none ? "is-none" : className, text || (none ? blank(name) : "Check the posting"));
    };
    if (job.active) fact("Clearance", `Active ${job.active} needed`, "is-strong");
    fact("Experience", ["No years listed", "Years: check the posting"].includes(job.years) ? "" : job.years, "");
    fact("Pay", job.pay, "");
    fact("Work place", job.work && job.work[0].toUpperCase() + job.work.slice(1), "");
    const posted = add(card, "p", "job-card__posted", job.new ? "" : `Posted ${day(job.posted)}`);
    if (job.new) {
      add(posted, "b", "", "New.");
      posted.append(` Posted ${day(job.posted)}`);
    }
    list.append(card);
    return { card, job, words: searchable(job) };
  });

  /* What a job is found under in each filter. "Hybrid or on-site" is both. A job that is found under nothing has a choice of its
     own, NONE_KNOWN, and the line above the list counts it when another choice hides it. */
  const NONE_KNOWN = "none";
  const kinds = {
    category: (job) => [job.category],
    work: (job) => (job.work ? job.work.split(" or ").map((one) => (one === "remote" ? "fully remote" : one)) : []),
    state: (job) => places(job).map(([, state]) => state).filter(Boolean),
  };
  const label = {
    category: (value) => value,
    work: (value) => value[0].toUpperCase() + value.slice(1),
    state: (value) => STATES[value],
  };
  const unknown = { work: "None listed or unclear", state: "No state, often remote" };
  const lacks = { work: "clear work place", state: "state" };
  Object.keys(kinds).forEach((name) => {
    const found = jobs.map(kinds[name]);
    const choices = [...new Set(found.flat())].map((value) => [label[name](value), value]).sort(([a], [b]) => a.localeCompare(b));
    if (found.some((one) => !one.length)) choices.push([unknown[name], NONE_KNOWN]);
    choices.forEach(([text, value]) => filters.elements[name].add(new Option(text, value)));
    cards.forEach((one, index) => (one[name] = found[index]));
  });

  const show = () => {
    const words = filters.elements.words.value.toLowerCase().split(/[^a-z0-9+]+/).filter(Boolean);
    const picked = Object.keys(kinds)
      .map((name) => [name, filters.elements[name].value])
      .filter(([, value]) => value);
    let shown = 0;
    let silent = 0;
    cards.forEach((one) => {
      const said = words.every((word) => one.words.includes(` ${word}`));
      const misses = picked.filter(([name, value]) =>
        value === NONE_KNOWN ? one[name].length : !one[name].includes(value),
      );
      one.card.hidden = !said || misses.length > 0;
      shown += !one.card.hidden;
      silent += said && misses.length > 0 && misses.every(([name, value]) => value !== NONE_KNOWN && !one[name].length);
    });
    const open = unchecked ? ` We could not check whether ${unchecked} of the ${jobs.length} are still open.` : "";
    const what = picked.filter(([name, value]) => lacks[name] && value !== NONE_KNOWN).map(([name]) => lacks[name]);
    const more = silent ? ` ${silent} other ${silent === 1 ? "job does" : "jobs do"} not list a ${what.join(" or ")}.` : "";
    count.textContent = `${shown} of ${jobs.length} jobs.${more} Last checked ${day(checked)}.${open}`;
  };

  filters.addEventListener("input", show);
  filters.addEventListener("submit", (event) => event.preventDefault());
  show();
})();

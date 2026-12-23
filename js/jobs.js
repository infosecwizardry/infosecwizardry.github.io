/* Entry-level jobs page. js/jobs-data.js is written by the job board program and holds text taken from job sites,
   so every value goes in as text, never as HTML. */
(() => {
  const { checked, jobs } = window.JOBS;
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
    node.className = className;
    node.textContent = text;
    parent.append(node);
    return node;
  };

  const cards = jobs.map((job) => {
    const card = document.createElement("li");
    card.className = "job-card";
    add(card, "p", "job-card__type", job.category);
    const link = add(add(card, "h3", "job-card__title", ""), "a", "", job.title);
    link.href = job.url;
    link.target = "_blank";
    link.rel = "noopener";
    add(card, "p", "job-card__where", [job.company, job.place].join(" · "));
    if (job.work) add(card, "p", "job-card__work", job.work);
    if (job.facts) add(card, "p", "job-card__facts", job.facts);
    add(card, "p", "job-card__posted", `Posted ${day(job.posted)}`);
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
    count.textContent = `${shown} of ${jobs.length} jobs. Last checked ${day(checked)}.`;
  };

  filters.addEventListener("input", show);
  filters.addEventListener("submit", (event) => event.preventDefault());
  show();
})();

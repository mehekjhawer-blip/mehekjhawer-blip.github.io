(() => {
  "use strict";
  const data = window.PORTFOLIO;
  const main = document.getElementById("main");
  const icons = {
    code: '<path d="m12 8-7 8 7 8m16-16 7 8-7 8M23 5l-6 22"/>',
    window: '<rect x="4" y="5" width="32" height="24" rx="2"/><path d="M4 11h32M9 8h1m3 0h1m3 0h1m-8 9 4 3-4 3m7 0h7"/>',
    network: '<circle cx="7" cy="16" r="3"/><circle cx="20" cy="6" r="3"/><circle cx="20" cy="26" r="3"/><circle cx="33" cy="16" r="3"/><path d="m10 14 7-6m-7 10 7 6m6-16 7 6m-7 10 7-6M10 16h20"/>',
    robot: '<path d="M8 29h24M12 29v-5h10v5m-6-5 3-8-7-5 4-5 10 8-3 10m3-10 5-4 4 2m-4-2 1-5m-5 10 5 4 4-2"/><circle cx="18" cy="15" r="2.5"/>',
    orbit: '<ellipse cx="20" cy="16" rx="17" ry="7" transform="rotate(-28 20 16)"/><circle cx="20" cy="16" r="6"/><circle cx="32" cy="8" r="2" fill="currentColor" stroke="none"/><path d="M5 26h4m-2-2v4"/>',
    paper: '<path d="M10 3h15l7 7v19H10zM25 3v7h7M15 15h12m-12 5h12m-12 5h8"/>'
  };
  const extra = [
    ["projects", "Project archive", "Projects and case studies"],
    ["experience", "Experience", "Roles and work history"],
    ["competitions", "Competitions", "Participation and results"],
    ["achievements", "Achievements", "Awards and certificates"],
    ["small-works", "Small works", "Smaller builds and notes"],
    ["overview", "Skills & overview", "A summary of my work"]
  ];
  const escape = value => String(value ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
  const number = n => String(n + 1).padStart(2, "0");
  const icon = name => `<svg class="discipline-icon" viewBox="0 0 40 34" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.paper}</svg>`;
  const arrow = '<span class="card-arrow" aria-hidden="true">↗</span>';
  const byId = id => data.disciplines.find(d => d.id === id);
  const href = id => `#/${encodeURIComponent(id)}`;
  function validUrl(url) {
    if (typeof url !== "string" || !url.trim()) return "";
    const value = url.trim();
    return /^(https?:\/\/|mailto:|assets\/|\.\/assets\/)/i.test(value) ? value : "";
  }
  function links(list = []) {
    const valid = list.filter(item => validUrl(item.url));
    return valid.length ? `<div class="link-list">${valid.map(item =>
      `<a class="text-link" href="${escape(validUrl(item.url))}" ${/^https?:/i.test(item.url) ? 'target="_blank" rel="noopener noreferrer"' : ""}>${escape(item.label || "Link")} <span aria-hidden="true">↗</span></a>`
    ).join("")}</div>` : "";
  }
  function disciplineCard(d, i) {
    return `<a class="discipline-card" href="${href(d.id)}">
      <div class="card-top"><span class="icon-box">${icon(d.icon)}</span>${arrow}</div>
      <div class="card-bottom"><span class="card-index">${number(i)} / DISCIPLINE</span>
      <h3>${escape(d.title)}</h3><p>${escape(d.description)}</p></div>
    </a>`;
  }
  function projectCard(p) {
    const d = byId(p.discipline);
    return `<a class="project-card" href="#/projects/${encodeURIComponent(p.id)}">
      ${validUrl(p.image) ? `<div class="project-visual project-image"><img src="${escape(validUrl(p.image))}" alt="${escape(p.imageAlt || p.title)}"></div>` : `<div class="project-visual" aria-hidden="true">
        <svg viewBox="0 0 340 112" preserveAspectRatio="none">
          <path d="M0 28h340M0 56h340M0 84h340M34 0v112M68 0v112M102 0v112M136 0v112M170 0v112M204 0v112M238 0v112M272 0v112M306 0v112" stroke="currentColor" opacity=".16" fill="none"/>
          <path d="M0 75 24 72 42 77 62 56 80 61 96 49 114 57 130 43 146 49 161 35 176 44 193 38 207 51 221 40 240 46 254 27 270 32 286 24 301 30 319 17 340 22" fill="none" stroke="#e4a66e" stroke-width="2"/>
        </svg>
        <span>Illustration / project</span>
      </div>`}
      <div class="project-copy"><div class="project-meta">${escape(d?.title || "Project")} · ${escape(p.status || "Project")}</div>
      <h3>${escape(p.title)} <span aria-hidden="true">↗</span></h3><p>${escape(p.summary)}</p></div>
    </a>`;
  }
  function home() {
    const p = data.profile;
    return `<section class="hero" aria-labelledby="hero-title">
      <div class="hero-copy">
        <div class="eyebrow"><span class="eyebrow-line"></span> PERSONAL PORTFOLIO</div>
      <h1 id="hero-title">${p.headline.endsWith("portfolio") ? `${escape(p.headline.slice(0, -9).trim())}<span class="headline-end">portfolio</span>` : escape(p.headline)}</h1>
        <p class="hero-intro">${escape(p.introduction)}</p>
        <div class="hero-actions">
          <a class="primary-button" href="#/work">Explore the work <span aria-hidden="true">↓</span></a>
          <a class="quiet-link" href="#/about">About me <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <figure class="orbit-panel">
        <img src="assets/orbit.svg" alt="" width="540" height="360">
        <figcaption><span>FIG. 01</span><span>ORBIT STUDY</span></figcaption>
        <span class="panel-bottom" aria-hidden="true">GEOMETRY / 01</span>
      </figure>
    </section>
    <section class="discipline-section" id="disciplines" aria-labelledby="discipline-title">
      <div class="section-heading"><div><div class="section-kicker">01 / DISCIPLINES</div><h2 id="discipline-title">Explore the work</h2></div>
      <span class="section-count">${String(data.disciplines.length).padStart(2, "0")} sections</span></div>
      <div class="discipline-grid">${data.disciplines.map(disciplineCard).join("")}</div>
    </section>
    ${data.projects.some(x => x.featured !== false) ? `<section class="home-projects" aria-labelledby="selected-title">
      <div class="section-heading"><div><div class="section-kicker">02 / PROJECTS</div><h2 id="selected-title">Selected work</h2></div>
      <a class="quiet-link" href="#/projects">All projects ↗</a></div>
      <div class="project-grid featured-grid">${data.projects.filter(x => x.featured !== false).map(projectCard).join("")}</div>
    </section>` : ""}
    <section class="index-section" aria-labelledby="index-title">
      <div class="section-heading"><div><div class="section-kicker">03 / PORTFOLIO INDEX</div><h2 id="index-title">More to explore</h2></div></div>
      <div class="index-grid">${extra.map(([id, title, desc]) => `<a class="index-card" href="${href(id)}"><div><h3>${escape(title)}</h3><p>${escape(desc)}</p></div>${arrow}</a>`).join("")}</div>
    </section>`;
  }
  function pageHead(kicker, title, intro, symbol = "") {
    return `<div class="page-head">
      <a class="back-link" href="#/work">← &nbsp;Portfolio index</a>
      <div class="page-heading"><div><div class="section-kicker">${escape(kicker)}</div><h1>${escape(title)}</h1>
      ${intro ? `<p class="page-intro">${escape(intro)}</p>` : ""}</div>
      ${symbol ? `<span class="page-symbol">${icon(symbol)}</span>` : ""}</div>
    </div>`;
  }
  function entry(item) {
    return `<article class="entry"><div class="entry-heading"><h3>${escape(item.title)}</h3>${item.date ? `<span class="entry-date">${escape(item.date)}</span>` : ""}</div>
      ${item.description ? `<p>${escape(item.description)}</p>` : ""}${links(item.links)}</article>`;
  }
  function group(title, items, emptyText = "No entries published yet.") {
    return `<section class="content-group"><h2>${escape(title)}</h2>
      ${items.length ? `<div class="entry-grid">${items.map(entry).join("")}</div>` : `<p class="empty-state">${escape(emptyText)}</p>`}</section>`;
  }
  function disciplinePage(d) {
    const i = data.disciplines.indexOf(d);
    const projects = data.projects.filter(p => p.discipline === d.id);
    return pageHead(`${number(i)} / DISCIPLINE`, d.title, d.intro, d.icon) +
      (projects.length ? `<section class="content-group"><h2>Projects</h2><div class="project-grid">${projects.map(projectCard).join("")}</div></section>` : "") +
      (d.groups || []).map(g => group(g.title, g.entries || [], d.id === "space" ? "Space milestones will be added here." : "No entries published yet.")).join("") +
      `<nav class="next-discipline" aria-label="Next discipline"><span>Next discipline</span><a href="${href(data.disciplines[(i + 1) % data.disciplines.length].id)}">${escape(data.disciplines[(i + 1) % data.disciplines.length].title)} →</a></nav>`;
  }
  function projectPage(id) {
    const p = data.projects.find(item => item.id === id);
    if (!p) return notFound();
    const d = byId(p.discipline);
    return pageHead("PROJECT / CASE STUDY", p.title, p.summary) +
      `<div class="project-detail-meta">${d ? `<a href="${href(d.id)}">${escape(d.title)} ↗</a>` : ""}${p.status ? `<span>${escape(p.status)}</span>` : ""}</div>
      ${p.context ? `<section class="content-group"><h2>Overview</h2><p class="body-copy">${escape(p.context)}</p></section>` : ""}
      ${(p.sections || []).map(s => `<section class="content-group"><h2>${escape(s.title)}</h2><p class="body-copy">${escape(s.description)}</p>${links(s.links)}</section>`).join("")}
      ${p.tools?.length ? `<section class="content-group"><h2>Tools</h2><div class="tags">${p.tools.map(t => `<span>${escape(t)}</span>`).join("")}</div></section>` : ""}
      ${links(p.links)}<p class="return-link"><a class="text-link" href="#/projects">← All projects</a></p>`;
  }
  function listingPage(id) {
    const match = extra.find(x => x[0] === id);
    if (!match) return notFound();
    const intro = {
      projects: "A collection of projects and the work behind them.",
      experience: "Roles, responsibilities and lessons from working with others.",
      competitions: "A record of competitions, participation and results.",
      achievements: "Awards, certificates and other milestones.",
      "small-works": "Smaller experiments, exercises and useful pieces of work.",
      overview: data.profile.overview || data.profile.about
    };
    let body = "";
    if (id === "projects") {
      body = data.projects.length ? `<div class="project-filters" aria-label="Filter projects">
        <button type="button" class="filter-button active" data-filter="all" aria-pressed="true">All</button>
        ${data.disciplines.filter(d => data.projects.some(p => p.discipline === d.id)).map(d => `<button type="button" class="filter-button" data-filter="${escape(d.id)}" aria-pressed="false">${escape(d.title)}</button>`).join("")}
        </div><div class="project-grid" id="project-results">${data.projects.map(projectCard).join("")}</div>` : '<p class="empty-state">No projects published yet.</p>';
    } else if (id === "overview") {
      body = `${data.profile.skills?.length ? `<section class="content-group"><h2>Skills</h2><div class="tags">${data.profile.skills.map(s => `<span>${escape(s)}</span>`).join("")}</div></section>` : ""}
      <section class="content-group"><h2>Areas of work</h2><div class="index-grid">${data.disciplines.map(d => `<a class="index-card" href="${href(d.id)}"><div><h3>${escape(d.title)}</h3><p>${escape(d.description)}</p></div>${arrow}</a>`).join("")}</div></section>`;
    } else {
      const items = id === "small-works" ? data.smallWorks : data[id];
      body = group(match[1], items || []);
    }
    return pageHead("PORTFOLIO / INDEX", match[1], intro[id]) + body;
  }
  function aboutPage() {
    return pageHead("PROFILE / ABOUT", `About ${data.profile.name}`, data.profile.about) +
      links(data.profile.links) + `<section class="content-group"><h2>Areas of interest</h2><div class="discipline-grid">${data.disciplines.map(disciplineCard).join("")}</div></section>`;
  }
  function resumePage() {
    const p = data.profile;
    const file = validUrl(p.resumeFile);
    return pageHead("PROFILE / RÉSUMÉ", `${p.name} — Résumé`, p.resumeSummary || "Résumé and professional experience.") +
      (file ? `<a class="primary-button" href="${escape(file)}" target="_blank" rel="noopener">Open résumé PDF ↗</a>` : '<p class="empty-state">A résumé PDF will be available here when published.</p>') +
      group("Experience", data.experience || []) + group("Achievements", data.achievements || []);
  }
  function notFound() {
    return pageHead("PORTFOLIO", "Page not found", "This page is not available.") + '<a class="primary-button" href="#/">Go home →</a>';
  }
  function render() {
    const route = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    const id = route[0] || "";
    const isHome = !id || id === "work";
    let title = data.profile.name + " — Portfolio";
    if (isHome) main.innerHTML = home();
    else if (byId(id)) { main.innerHTML = disciplinePage(byId(id)); title = byId(id).title + " — " + data.profile.name; }
    else if (id === "about") { main.innerHTML = aboutPage(); title = "About — " + data.profile.name; }
    else if (id === "resume") { main.innerHTML = resumePage(); title = "Résumé — " + data.profile.name; }
    else if (id === "projects" && route[1]) {
      main.innerHTML = projectPage(decodeURIComponent(route[1]));
      title = (data.projects.find(p => p.id === decodeURIComponent(route[1]))?.title || "Project") + " — " + data.profile.name;
    } else { main.innerHTML = listingPage(id); title = (extra.find(x => x[0] === id)?.[1] || "Page not found") + " — " + data.profile.name; }
    document.title = title;
    document.querySelectorAll("[data-nav]").forEach(a => {
      const active = a.dataset.nav === (id === "about" || id === "resume" ? id : isHome && !id ? "" : "work");
      if (active) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    if (id === "work") requestAnimationFrame(() => document.getElementById("disciplines")?.scrollIntoView());
    else window.scrollTo(0, 0);
  }
  document.getElementById("brand-name").textContent = data.profile.name;
  document.querySelector(".brand-mark").textContent = data.profile.initial;
  document.querySelector(".brand").setAttribute("aria-label", data.profile.name + ", portfolio home");
  document.getElementById("footer-name").textContent = data.profile.name + " · Personal portfolio";
  document.querySelector(".skip-link").addEventListener("click", event => { event.preventDefault(); main.focus(); });
  document.getElementById("back-to-top").addEventListener("click", () => window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }));
  main.addEventListener("click", event => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    const filter = button.dataset.filter;
    main.querySelectorAll("[data-filter]").forEach(b => {
      b.classList.toggle("active", b === button);
      b.setAttribute("aria-pressed", String(b === button));
    });
    document.getElementById("project-results").innerHTML = data.projects.filter(p => filter === "all" || p.discipline === filter).map(projectCard).join("");
  });
  window.addEventListener("hashchange", () => { render(); main.focus({ preventScroll: true }); });
  document.addEventListener("click", event => {
    const work = event.target.closest('a[href="#/work"]');
    if (work && location.hash === "#/work") {
      event.preventDefault();
      document.getElementById("disciplines")?.scrollIntoView();
    }
  });
  render();
})();

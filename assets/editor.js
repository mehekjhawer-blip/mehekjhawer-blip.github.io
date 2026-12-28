(() => {
  "use strict";
  const clone = value => JSON.parse(JSON.stringify(value));
  let data = clone(window.PORTFOLIO);
  const sections = [
    ["profile", "Profile & résumé"], ["disciplines", "Disciplines"], ["projects", "Projects"],
    ["experience", "Experience"], ["competitions", "Competitions"],
    ["achievements", "Achievements"], ["smallWorks", "Small works"]
  ];
  const fields = document.getElementById("editor-fields");
  const nav = document.getElementById("editor-nav");
  const status = document.getElementById("editor-status");
  const storageKey = "mehek-portfolio-editor-draft-v1";
  let current = "profile";
  let dirty = false;
  let fieldId = 0;
  let nextId = 1;
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const button = (text, className, action) => {
    const b = el("button", className, text);
    b.type = "button";
    b.addEventListener("click", action);
    return b;
  };
  function changed() {
    dirty = true;
    status.textContent = "Changes are ready to save or download.";
  }
  function field(parent, label, obj, key, options = {}) {
    const box = el("div", "field");
    const id = "edit-field-" + (++fieldId);
    const caption = el("label", "", label);
    caption.htmlFor = id;
    let input;
    if (options.choices) {
      input = el("select");
      options.choices.forEach(([value, text]) => {
        const option = el("option", "", text);
        option.value = value;
        input.append(option);
      });
    } else input = el(options.multiline ? "textarea" : "input");
    input.id = id;
    if (input.tagName === "INPUT") input.type = "text";
    input.value = options.array ? (obj[key] || []).join(", ") : (obj[key] ?? "");
    if (options.placeholder) input.placeholder = options.placeholder;
    input.addEventListener("input", () => {
      obj[key] = options.array ? input.value.split(",").map(x => x.trim()).filter(Boolean) : input.value;
      changed();
    });
    box.append(caption, input);
    parent.append(box);
    return input;
  }
  function hint(parent, text) { parent.append(el("p", "editor-hint", text)); }
  function unique(prefix, collection) {
    let id;
    do { id = prefix + "-" + nextId++; } while (collection.some(x => x.id === id));
    return id;
  }
  function list(parent, title, array, create, build, nameOf, canRemove) {
    const box = el("section", "editor-list");
    box.append(el("span", "field-label", title));
    const items = el("div");
    function draw(openIndex = -1) {
      items.replaceChildren();
      array.forEach((item, i) => {
        const details = el("details", "edit-item");
        details.open = i === openIndex;
        const label = () => nameOf(item) || "Untitled";
        const summary = el("summary", "", label());
        const body = el("div", "edit-item-body");
        build(body, item);
        body.addEventListener("input", () => { summary.textContent = label(); });
        const actions = el("div", "editor-actions");
        if (i > 0) actions.append(button("Move up", "edit-add", () => {
          [array[i - 1], array[i]] = [array[i], array[i - 1]];
          changed(); draw(i - 1);
        }));
        if (i < array.length - 1) actions.append(button("Move down", "edit-add", () => {
          [array[i + 1], array[i]] = [array[i], array[i + 1]];
          changed(); draw(i + 1);
        }));
        actions.append(button("Remove", "edit-remove", () => {
          if (canRemove && !canRemove(item)) return;
          if (!confirm("Remove “" + label() + "” from this draft?")) return;
          array.splice(i, 1); changed(); draw();
        }));
        body.append(actions);
        details.append(summary, body);
        items.append(details);
      });
    }
    draw();
    box.append(items, button("+ Add " + title.toLowerCase().replace(/s$/, ""), "edit-add", () => {
      array.push(create()); changed(); draw(array.length - 1);
    }));
    parent.append(box);
  }
  const entryName = item => item.title;
  function linkFields(parent, obj) {
    obj.links ||= [];
    list(parent, "Links", obj.links, () => ({ label: "New link", url: "" }), (body, item) => {
      field(body, "Link label", item, "label");
      field(body, "URL or local asset path", item, "url", { placeholder: "https://… or assets/file.pdf" });
    }, item => item.label);
  }
  function entryFields(body, item) {
    field(body, "Title", item, "title");
    field(body, "Date or year", item, "date", { placeholder: "Optional" });
    field(body, "Description", item, "description", { multiline: true });
    linkFields(body, item);
  }
  function entryList(parent, title, array) {
    list(parent, title, array, () => ({ title: "New entry", date: "", description: "", links: [] }), entryFields, entryName);
  }
  function profileFields() {
    const p = data.profile;
    field(fields, "Name", p, "name");
    field(fields, "Monogram", p, "initial", { placeholder: "M" });
    field(fields, "Home headline", p, "headline");
    field(fields, "Home introduction", p, "introduction", { multiline: true });
    field(fields, "About me", p, "about", { multiline: true });
    field(fields, "Skills", p, "skills", { array: true, placeholder: "Python, React, …" });
    hint(fields, "Separate skills with commas.");
    field(fields, "Skills & overview summary", p, "overview", { multiline: true });
    field(fields, "Résumé summary", p, "resumeSummary", { multiline: true });
    field(fields, "Résumé PDF path or URL", p, "resumeFile", { placeholder: "assets/resume.pdf" });
    hint(fields, "Place your PDF in the assets folder before publishing.");
    linkFields(fields, p);
  }
  function disciplineFields(body, item) {
    field(body, "Title", item, "title");
    field(body, "Card description", item, "description", { multiline: true });
    field(body, "Page introduction", item, "intro", { multiline: true });
    field(body, "Icon", item, "icon", { choices: [
      ["code", "Code"], ["window", "Browser window"], ["network", "Network"],
      ["robot", "Robotics"], ["orbit", "Orbit"], ["paper", "Paper"]
    ] });
    hint(body, "Page ID: " + item.id + ". This stays fixed so existing links keep working.");
    item.groups ||= [];
    list(body, "Groups", item.groups, () => ({ title: "New group", entries: [] }), (groupBody, group) => {
      field(groupBody, "Group title", group, "title");
      group.entries ||= [];
      entryList(groupBody, "Entries", group.entries);
    }, entryName);
  }
  function projectFields(body, item) {
    field(body, "Title", item, "title");
    field(body, "Discipline", item, "discipline", { choices: [
      ["", "Choose a discipline"], ...data.disciplines.map(d => [d.id, d.title])
    ] });
    field(body, "Status", item, "status", { placeholder: "Draft, ongoing, completed…" });
    field(body, "Short summary", item, "summary", { multiline: true });
    field(body, "Overview", item, "context", { multiline: true });
    field(body, "Cover image path or URL", item, "image", { placeholder: "assets/dashboard.png" });
    field(body, "Cover image description", item, "imageAlt", { placeholder: "Describe the image" });
    field(body, "Tools used", item, "tools", { array: true, placeholder: "Python, React, …" });
    hint(body, "Separate tools with commas.");
    const check = el("label", "check-field");
    const input = el("input");
    input.type = "checkbox"; input.checked = item.featured !== false;
    input.addEventListener("change", () => { item.featured = input.checked; changed(); });
    check.append(input, document.createTextNode("Feature on the home page"));
    body.append(check);
    item.sections ||= [];
    list(body, "Case study sections", item.sections, () => ({ title: "New section", description: "", links: [] }), (part, section) => {
      field(part, "Section title", section, "title");
      field(part, "Description", section, "description", { multiline: true });
      linkFields(part, section);
    }, entryName);
    linkFields(body, item);
  }
  function show() {
    nav.replaceChildren();
    sections.forEach(([key, label]) => {
      const b = button(label, key === current ? "active" : "", () => { current = key; show(); });
      if (key === current) b.setAttribute("aria-current", "page");
      nav.append(b);
    });
    fields.replaceChildren(el("h2", "", sections.find(x => x[0] === current)[1]));
    if (current === "profile") profileFields();
    else if (current === "disciplines") {
      hint(fields, "Each discipline has a page. Use groups for papers, profiles, milestones or notes.");
      list(fields, "Disciplines", data.disciplines, () => ({
        id: unique("discipline", data.disciplines), title: "New discipline", icon: "paper",
        description: "", intro: "", groups: []
      }), disciplineFields, entryName, item => {
        if (data.projects.some(p => p.discipline === item.id)) {
          alert("Move this discipline’s projects to another discipline before removing it.");
          return false;
        }
        if (data.disciplines.length <= 1) { alert("Keep at least one discipline."); return false; }
        return true;
      });
    } else if (current === "projects") {
      list(fields, "Projects", data.projects, () => ({
        id: unique("project", data.projects), title: "New project", discipline: data.disciplines[0]?.id || "",
        status: "Draft", summary: "", context: "", tools: [], links: [], sections: []
      }), projectFields, entryName);
    } else {
      data[current] ||= [];
      entryList(fields, sections.find(x => x[0] === current)[1], data[current]);
    }
  }
  const banner = document.getElementById("draft-banner");
  let saved = null;
  try { saved = localStorage.getItem(storageKey); } catch (_) { /* Storage may be unavailable for local files. */ }
  if (saved) banner.hidden = false;
  document.getElementById("restore-draft").addEventListener("click", () => {
    try {
      const restored = JSON.parse(saved);
      if (!restored.profile || !Array.isArray(restored.disciplines) || !Array.isArray(restored.projects)) throw new Error("Invalid draft");
      data = restored; banner.hidden = true; changed(); show();
      status.textContent = "Saved draft restored. Download it when ready.";
    } catch (_) { status.textContent = "This saved draft could not be restored."; }
  });
  document.getElementById("forget-draft").addEventListener("click", () => {
    try { localStorage.removeItem(storageKey); } catch (_) {}
    saved = null; banner.hidden = true;
    status.textContent = "Saved draft discarded.";
  });
  document.getElementById("save-draft").addEventListener("click", () => {
    try {
      saved = JSON.stringify(data);
      localStorage.setItem(storageKey, saved);
      dirty = false; banner.hidden = true;
      status.textContent = "Draft saved in this browser. Download the content file to update the website.";
    } catch (_) { status.textContent = "Browser storage is unavailable. Download the content file to keep your changes."; }
  });
  document.getElementById("download").addEventListener("click", () => {
    const content = "/* Portfolio content. Edit with editor.html or directly in this file. */\nwindow.PORTFOLIO = " + JSON.stringify(data, null, 2) + ";\n";
    const url = URL.createObjectURL(new Blob([content], { type: "text/javascript" }));
    const a = el("a");
    a.href = url; a.download = "portfolio.js";
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    dirty = false;
    status.textContent = "Downloaded portfolio.js. Replace the file in the data folder, then refresh the site.";
  });
  window.addEventListener("beforeunload", event => {
    if (dirty) { event.preventDefault(); event.returnValue = ""; }
  });
  show();
})();

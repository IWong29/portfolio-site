(() => {
  // Visitors always see the public "Beta Portfolio": in-progress cards blurred, draft projects hidden.
  // The full working version shows only when previewing locally (or on the private Tailscale network) or with ?preview in the URL (not linked anywhere).
  const FULL = ["localhost", "127.0.0.1", ""].includes(location.hostname) || location.hostname.endsWith(".ts.net") || new URLSearchParams(location.search).has("preview");
  document.body.classList.toggle("is-full", FULL);
  const P = window.PROFILE, PROJECTS = window.PROJECTS.filter((p) => FULL || !p.draft), WIP = FULL ? window.IN_PROGRESS
    // Publicly, draft projects show as blurred "in progress" cards instead of disappearing.
    : [...window.PROJECTS.filter((p) => p.draft).map((p) => ({ title: p.title, org: p.org, date: p.date, tags: p.tags, text: p.summary })), ...window.IN_PROGRESS];
  const app = document.getElementById("app");
  const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const bySlug = (s) => PROJECTS.find((p) => p.slug === s);
  const allImages = (p) => p.story.filter((b) => b.t === "img").flatMap((b) => b.items);
  // A project's type is the first word of its header line, e.g. "Research · ..." -> Research.
  const TYPES = ["Research", "Team", "Outreach", "Personal"];
  const typeOf = (p) => TYPES.find((t) => p.org.startsWith(t)) || "Other";
  const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const STATUSES = ["Completed", "In progress", "Discontinued"];
  const statusOf = (p) => p.status || "In progress";
  const badge = (p) => `<span class="status s-${statusOf(p).toLowerCase().replace(/ /g, "-")}">${esc(statusOf(p))}</span>`;
  // Dates like "9/2023 – 12/2024", "2024", "Spring 2025", "Oct 2026 – ongoing" or "Spring – Dec 2026"
  // as a month count (0 if undated). "ongoing"/"present" counts as now; a part with no year borrows the other part's.
  const MONTHS = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
  const SEASONS = { winter: 1, spring: 4, summer: 7, fall: 10 };
  const when = (s = "", last) => {
    const parts = s.split(/[–-]/).map((x) => x.trim()).filter(Boolean);
    const d = (last ? parts[parts.length - 1] : parts[0]) || "";
    if (/ongoing|present|now/i.test(d)) { const t = new Date(); return t.getFullYear() * 12 + t.getMonth() + 1; }
    const year = +((d.match(/\d{4}/) || s.match(/\d{4}/g)?.slice(last ? -1 : 0) || [0])[0]);
    const word = (d.match(/[a-z]+/i) || [""])[0].toLowerCase();
    const named = SEASONS[word] || MONTHS[word.slice(0, 3)];
    if (named && year) return year * 12 + named;
    const m = d.match(/(?:(\d{1,2})\/)?(\d{4})/);
    return m ? +m[2] * 12 + (m[1] ? +m[1] : last ? 12 : 1) : 0;
  };
  // Newest first goes by end date; on a tie the one that started later is newer,
  // so "2023 – 2024" sorts as older than "2024".
  const newer = (a, b) => when(b.date, true) - when(a.date, true) || when(b.date) - when(a.date);
  const older = (a, b) => when(a.date) - when(b.date) || when(a.date, true) - when(b.date, true);

  /* ---------------- Home ---------------- */
  function home() {
    const tags = ["All", ...window.FILTERS];
    const featured = PROJECTS.filter((p) => p.featured);
    const EXP = window.EXPERIENCE || [];
    return `
    <section class="hero">
      <div class="wrap hero-grid">
        <div>
          <div class="eyebrow reveal">${esc(P.role)}</div>
          <h1 class="reveal">${esc(P.headline[0])}${P.headline[1] ? `<br/><span class="accent">${esc(P.headline[1])}</span>` : ""}</h1>
          ${P.tagline ? `<div class="hero-tagline reveal">${esc(P.tagline)}</div>` : ""}
          <div class="hero-actions reveal">
            <a class="btn btn-primary" href="#/projects">View projects <span class="arrow">→</span></a>
            <a class="btn" href="#/resume">Resume</a>
            <a class="btn" href="#/contact">Contact</a>
          </div>
        </div>
        <div class="hero-collage reveal" aria-hidden="true">
          ${P.heroImages.map((s) => `<img src="${esc(s)}" alt="" />`).join("")}
        </div>
      </div>
    </section>

    <section class="block" id="about">
      <div class="wrap">
        <div class="section-head reveal">
          <div><h2>About</h2></div>
        </div>
        <div class="card reveal about-me-card">
          <h3>About me</h3>
          <div class="about-me-row">
            <p class="about-mission">${esc(P.mission)}</p>
            <figure class="about-photo"><img src="${esc(P.aboutPhoto)}" alt="Ian working at his workbench at night" /></figure>
          </div>
        </div>
        <div class="about-grid">
          <div class="card reveal">
            <h3>Education</h3>
            <p class="edu-school">${esc(P.school)}</p>
            <p class="muted" style="margin:4px 0 0">${esc(P.degree)}</p>
            <p class="muted" style="margin:2px 0 0"><em>${esc(P.grad)}</em></p>
          </div>
          <div class="card reveal">
            <h3>Interests</h3>
            ${Object.entries(P.interests).map(([k, v]) => `
              <div class="interest-group"><div class="interest-label">${esc(k)}</div>
              <div class="chips">${v.map((x) => `<span class="chip">${esc(x)}</span>`).join("")}</div></div>`).join("")}
          </div>
        </div>
        <div class="card reveal skills-card">
          <h3>Skills</h3>
          <div class="skills-grid">
            ${Object.entries(P.skills).map(([k, v]) => `
              <div class="interest-group"><div class="interest-label">${esc(k)}</div>
              <div class="chips">${v.map((s) => `<span class="chip">${esc(s)}</span>`).join("")}</div></div>`).join("")}
          </div>
        </div>
      </div>
    </section>

    <section class="block" id="projects">
      <div class="wrap">
        <div class="section-head reveal">
          <div><h2>Projects</h2></div>
        </div>

        ${FULL ? `<h3 class="subhead reveal">Featured</h3>
        <div class="featured-row">
          ${featured.length ? featured.map((p) => card(p, true)).join("") : `
            <div class="card featured-empty reveal"><span class="muted">Featured projects coming soon.</span></div>`}
        </div>` : ""}

        <div class="catalog-head reveal">
          <div class="catalog-top">
            <h3 class="subhead">All projects</h3>
            <label class="sort">Sort
              <select id="sortSel">
                <option value="new">Newest first</option>
                <option value="old">Oldest first</option>
                <option value="az">A–Z</option>
                <option value="type">Type (Research, Team…)</option>
              </select>
            </label>
          </div>
          <div class="filter-row"><span class="filter-label">Type</span>
            <div class="filters">${["All", ...TYPES].map((t, i) => `<button class="filter${i ? "" : " active"}" data-kind="type" data-val="${esc(t)}">${esc(t)}</button>`).join("")}</div></div>
          <div class="filter-row"><span class="filter-label">Status</span>
            <div class="filters">${["All", ...STATUSES].map((t, i) => `<button class="filter${i ? "" : " active"}" data-kind="status" data-val="${esc(t)}">${esc(t)}</button>`).join("")}</div></div>
          <div class="filter-row"><span class="filter-label">Skill</span>
            <div class="filters">${tags.map((t, i) => `<button class="filter${i ? "" : " active"}" data-kind="tag" data-val="${esc(t)}">${esc(t)}</button>`).join("")}</div></div>
        </div>
        <div class="grid" id="grid">
          ${PROJECTS.map((p) => card(p)).join("")}
        </div>
        <p class="muted empty-note" id="emptyNote" hidden>No projects match those filters yet.</p>

        <h3 class="subhead reveal" id="wipHead" style="margin-top:56px">Coming soon</h3>
        ${FULL ? "" : `<p class="muted wip-note reveal">More projects on the way.</p>`}
        <div class="wip${FULL ? "" : " wip-locked"}" id="wip"${FULL ? "" : ` aria-hidden="true"`}>
          ${WIP.map((w) => `
            <div class="card reveal" id="wip-${slugify(w.title)}" data-type="${typeOf(w)}" data-status="${statusOf(w)}" data-tags="${esc((w.tags || []).join("|"))}"><span class="pulse"></span><div>
              <h4>${esc(w.title)}</h4>
              <p>${esc([w.org.replace(/^Personal project( · )?/, ""), w.date].filter(Boolean).map((s) => s[0].toUpperCase() + s.slice(1)).join(" · "))}${(w.org.replace(/^Personal project( · )?/, "") || w.date) && w.text ? ". " : ""}${esc(w.text || "")}</p>
              ${w.tags ? `<div class="chips">${w.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>` : ""}
              ${w.links ? `<div class="wip-links">${w.links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("")}</div>` : ""}
            </div></div>`).join("")}
        </div>
      </div>
    </section>

    <section class="block" id="resume">
      <div class="wrap">
        <div class="section-head reveal">
          <div><div class="eyebrow">Resume</div><h2>Experience</h2></div>
          <div style="display:flex;gap:12px;flex-wrap:wrap">
            <a class="btn btn-primary" href="mailto:${esc(P.contact.email)}?subject=${encodeURIComponent("Resume request")}">Inquire for resume <span class="arrow">→</span></a>
          </div>
        </div>
        <div class="timeline">
          ${EXP.map((e) => `
            <div class="tl-item reveal">
              <div class="tl-date mono">${esc(e.date)}</div>
              <div class="card tl-card">
                <div class="tl-body">
                  <div class="tl-top"><h4>${esc(e.company)}</h4><span class="muted">${esc(e.place)}</span></div>
                  <div class="tl-role">${esc(e.role)}</div>
                  <p>${esc(e.text)}</p>
                </div>
                ${e.img ? `<figure class="tl-photo"><img loading="lazy" src="${esc(e.img)}" alt="${esc(e.company + (e.credit ? ". Photo: " + e.credit.by + ", " + e.credit.license + (e.credit.url ? " (" + e.credit.url + ")" : "") : ""))}" title="${esc(e.credit ? "Photo: " + e.credit.by + ", " + e.credit.license : e.company)}" />${e.credit ? `<figcaption>Photo: ${e.credit.url ? `<a href="${esc(e.credit.url)}" target="_blank" rel="noopener">${esc(e.credit.by)}</a>` : esc(e.credit.by)}, ${esc(e.credit.license)}</figcaption>` : ""}</figure>` : `<div class="tl-img"><span>${esc(e.company)}</span></div>`}
              </div>
            </div>`).join("")}
        </div>
        <div class="extra-grid">
          ${(window.EXPERIENCE_EXTRA || []).map((x) => `
            <div class="card reveal">
              <div class="tl-top"><h4>${esc(x.title)}</h4>${x.date ? `<span class="muted mono" style="font-size:12px">${esc(x.date)}</span>` : ""}</div>
              ${x.sub ? `<div class="tl-role">${esc(x.sub)}</div>` : ""}
              <ul class="list-plain extra-list">${x.items.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
            </div>`).join("")}
        </div>
      </div>
    </section>

    <section class="block contact" id="contact">
      <div class="wrap">
        <div class="eyebrow reveal">Contact</div>
        <h2 class="reveal">${esc(P.contact.heading)}</h2>
        <p class="reveal">${esc(P.contact.blurb)}</p>
        <div class="reveal" style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
          <a class="btn" href="mailto:${esc(P.contact.email)}">Email <span class="arrow">→</span></a>
          <a class="btn" href="${esc(P.contact.linkedin)}" target="_blank" rel="noopener">LinkedIn <span class="arrow">→</span></a>
          <a class="btn" href="${esc(P.contact.github)}" target="_blank" rel="noopener">GitHub <span class="arrow">→</span></a>
        </div>
      </div>
    </section>`;
  }

  function card(p, big) {
    return `
      <a class="pcard reveal${big ? " featured" : ""}" href="#/project/${p.slug}" data-type="${typeOf(p)}" data-status="${statusOf(p)}" data-tags="${esc(p.tags.join("|"))}">
        <div class="thumb" style="--thumb: url('${p.cover}')"><img loading="lazy" src="${p.cover}" alt="${esc(p.title)}" /></div>
        <div class="body">
          <div class="meta"><div class="badges">${badge(p)}<span class="status s-type">${esc(typeOf(p))}</span></div><span>${esc(p.date)}</span></div>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.summary)}</p>
          <div class="chips">${p.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
          <span class="more">View project <span class="arrow">→</span></span>
        </div>
      </a>`;
  }

  // A small, non-clickable card for one tool inside a folder project (e.g. AI Tools & Workflows).
  function toolCard(t) {
    const thumb = t.image
      ? `<div class="thumb" style="--thumb: url('${t.image}')"><img loading="lazy" src="${t.image}" alt="${esc(t.title)}" /></div>`
      : `<div class="thumb thumb-empty"><span>${esc(t.title)}</span></div>`;
    return `
      <div class="pcard tool-card">
        ${thumb}
        <div class="body">
          <div class="meta"><span>${esc(t.status || "")}</span><span>${esc(t.date || "")}</span></div>
          <h3>${esc(t.title)}</h3>
          <p>${esc(t.text)}</p>
          ${t.tags ? `<div class="chips">${t.tags.map((x) => `<span class="chip">${esc(x)}</span>`).join("")}</div>` : ""}
          ${(t.links || []).length ? `<div class="wip-links">${t.links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("")}</div>` : ""}
        </div>
      </div>`;
  }

  /* ---------------- Detail ---------------- */
  // A project page is a story: headings, paragraphs, lists, images and videos in reading order.
  function storyHtml(p) {
    let k = 0;
    const fig = (it) => `<figure class="story-fig" data-lb="${k++}"><img loading="lazy" src="${it.src}" alt="${esc(it.caption)}" /><figcaption>${esc(it.caption)}</figcaption></figure>`;
    return p.story.map((b) => {
      if (b.t === "h") return `<h2 class="story-h">${esc(b.text)}</h2>`;
      if (b.t === "p") return `<p>${esc(b.text)}</p>`;
      if (b.t === "link") return `<p><a class="btn" href="${esc(b.href)}">${esc(b.label)} <span class="arrow">→</span></a></p>`;
      if (b.t === "list") return `<ul>${b.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
      if (b.t === "img") return `<div class="story-media${b.items.length > 1 ? " pair" : ""}">${b.items.map(fig).join("")}</div>`;
      if (b.t === "yt") return `<div class="story-media"><figure class="video"><div class="frame"><iframe src="https://www.youtube-nocookie.com/embed/${esc(b.id)}" title="${esc(b.caption)}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div><figcaption>${esc(b.caption)}</figcaption></figure></div>`;
      if (b.t === "video") return `<div class="story-media"><figure class="video"><video controls preload="metadata" playsinline ${b.poster ? `poster="${b.poster}"` : ""}><source src="${esc(b.src)}" type="video/mp4" /><source src="${esc(b.src)}" type="video/quicktime" /></video><figcaption>${esc(b.caption)}</figcaption></figure></div>`;
      return "";
    }).join("");
  }

  function detail(p) {
    // Previous / next follow the default "Newest first" order of the project list.
    const ORDER = [...PROJECTS].sort(newer), i = ORDER.indexOf(p);
    const prev = ORDER[(i - 1 + ORDER.length) % ORDER.length];
    const next = ORDER[(i + 1) % ORDER.length];
    return `
    <div class="wrap">
      <section class="detail-hero">
        <a class="back" href="#/projects"><span class="arrow">←</span> All projects</a>
        <div class="detail-top">
          <div>
            <div class="eyebrow">${esc(p.org.split(" · ").slice(1).join(" · ") || p.org)}</div>
            <h1>${esc(p.title)}</h1>
            <p class="summary">${esc(p.summary)}</p>
            <div class="highlights">${p.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
            <div class="facts">
              ${p.date ? `<div><span>Timeline</span><b>${esc(p.date)}</b></div>` : ""}
              <div><span>Status</span><b>${esc(statusOf(p))}</b></div>
            </div>
            ${p.links ? `<div class="links">${p.links.map((l) => `<a class="btn" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("")}</div>` : ""}
          </div>
          <div class="detail-cover" data-lb-cover><img src="${p.cover}" alt="${esc(p.title)}" /></div>
        </div>
      </section>

      <article class="story">${storyHtml(p)}</article>
      ${p.tools ? `<section class="tools"><div class="grid">${p.tools.map(toolCard).join("")}</div></section>` : ""}

      <nav class="pager">
        <a class="card" href="#/project/${prev.slug}"><div class="label">← Previous</div><div class="t">${esc(prev.title)}</div></a>
        <a class="card next" href="#/project/${next.slug}"><div class="label">Next →</div><div class="t">${esc(next.title)}</div></a>
      </nav>
    </div>`;
  }

  /* ---------------- Lightbox ---------------- */
  const lb = document.getElementById("lightbox");
  const lbImg = lb.querySelector("img"), lbCap = lb.querySelector("figcaption");
  let lbItems = [], lbIndex = 0;
  function openLb(items, i) { lbItems = items; lbIndex = i; showLb(); lb.hidden = false; document.body.style.overflow = "hidden"; }
  function showLb() { const it = lbItems[lbIndex]; lbImg.src = it.src; lbImg.alt = it.caption; lbCap.textContent = `${lbIndex + 1} / ${lbItems.length} · ${it.caption}`; }
  function closeLb() { lb.hidden = true; document.body.style.overflow = ""; }
  const step = (d) => { lbIndex = (lbIndex + d + lbItems.length) % lbItems.length; showLb(); };
  lb.querySelector(".lb-close").onclick = closeLb;
  lb.querySelector(".lb-prev").onclick = () => step(-1);
  lb.querySelector(".lb-next").onclick = () => step(1);
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  /* ---------------- Behaviour wiring ---------------- */
  function wireHome() {
    const grid = document.getElementById("grid");
    // Two filter rows (type + skill tag) combine: a card shows only if it matches both.
    const sel = { type: "All", status: "All", tag: "All" };
    document.querySelectorAll(".filters .filter").forEach((b) => b.addEventListener("click", () => {
      const kind = b.dataset.kind;
      b.parentElement.querySelectorAll(".filter").forEach((x) => x.classList.toggle("active", x === b));
      sel[kind] = b.dataset.val;
      let shown = 0;
      let gridShown = 0, wipShown = 0;
      document.querySelectorAll("#grid .pcard, #wip .card").forEach((c) => {
        const show = (sel.type === "All" || c.dataset.type === sel.type) && (sel.status === "All" || c.dataset.status === sel.status) &&
                     (sel.tag === "All" || c.dataset.tags.split("|").includes(sel.tag));
        c.classList.toggle("hide", !show);
        if (show) { shown++; c.classList.add("in"); c.closest("#wip") ? wipShown++ : gridShown++; }
      });
      document.getElementById("emptyNote").hidden = gridShown > 0 || wipShown > 0;
      document.getElementById("grid").hidden = gridShown === 0;
      document.getElementById("wipHead").hidden = document.getElementById("wip").hidden = wipShown === 0;
    }));
    // Sorting: dates look like "9/2023 – 12/2024" or "2024"; compare as year*12+month.
    const order = TYPES;




    const sorters = {
      new: newer,
      old: older,
      az: (a, b) => a.title.localeCompare(b.title),
      type: (a, b) => {
        const t = (p) => { const i = order.findIndex((o) => p.org.startsWith(o)); return i < 0 ? 99 : i; };
        return t(a) - t(b) || newer(a, b);
      },
    };
    const sortSel = document.getElementById("sortSel");
    const applySort = () => {
      const cards = new Map([...grid.children].map((c) => [c.getAttribute("href").split("/").pop(), c]));
      [...PROJECTS].sort(sorters[sortSel.value]).forEach((p) => grid.appendChild(cards.get(p.slug)));
    };
    sortSel.addEventListener("change", applySort);
    applySort();

  }

  function wireDetail(p) {
    const items = allImages(p);
    document.querySelectorAll("[data-lb]").forEach((el) => el.addEventListener("click", () => openLb(items, +el.dataset.lb)));
    const cover = document.querySelector("[data-lb-cover]");
    if (cover) cover.addEventListener("click", () => {
      const idx = items.findIndex((it) => it.src === p.cover);
      openLb(idx < 0 ? [{ src: p.cover, caption: p.title }] : items, Math.max(0, idx));
    });
    // Side-by-side images share one height: each gets width in proportion to its shape, so nothing is cropped.
    document.querySelectorAll(".story-media.pair img").forEach((img) => {
      const fit = () => { if (img.naturalWidth) img.closest("figure").style.flex = `${img.naturalWidth / img.naturalHeight} 1 0`; };
      img.complete ? fit() : img.addEventListener("load", fit);
    });
  }

  let io;
  function reveal() {
    io?.disconnect();
    io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  }

  /* ---------------- Router ---------------- */
  let current = null;
  function route() {
    const hash = location.hash.replace(/^#\/?/, "");
    const [page, slug] = hash.split("/");
    document.getElementById("navLinks").classList.remove("open");
    document.getElementById("navToggle").setAttribute("aria-expanded", "false");

    if (page === "project" && bySlug(slug)) {
      const p = bySlug(slug);
      app.innerHTML = detail(p);
      app.className = "page-enter"; void app.offsetWidth;
      current = "detail";
      document.title = `${p.title} · Ian Wong`;
      window.scrollTo({ top: 0, behavior: "instant" });
      wireDetail(p);
      setActive(null);
    } else {
      if (current !== "home") {
        app.innerHTML = home();
        current = "home";
        document.title = "Ian Wong · Portfolio";
        wireHome();
      }
      // #/wip/<slug> jumps to an in-progress card and flashes it.
      const target = page === "wip" ? document.getElementById("wip-" + slug)
        : ["about", "projects", "resume", "contact"].includes(page) ? document.getElementById(page) : null;
      if (page === "wip" && target) { target.classList.add("in", "flash"); setTimeout(() => target.classList.remove("flash"), 2200); }
      requestAnimationFrame(() => {
        if (target) target.scrollIntoView({ behavior: "smooth", block: page === "wip" ? "center" : "start" });
        else window.scrollTo({ top: 0, behavior: "instant" });
      });
    }
    reveal();
  }

  function setActive(id) {
    document.querySelectorAll(".nav-links a[data-section]").forEach((a) => a.classList.toggle("active", a.dataset.section === id));
  }

  // Highlight the nav item for the section in view on the home page
  window.addEventListener("scroll", () => {
    document.getElementById("nav").classList.toggle("scrolled", scrollY > 10);
    if (current !== "home") return;
    let active = null;
    for (const id of ["about", "projects", "resume", "contact"]) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top < innerHeight * 0.4) active = id;
    }
    setActive(active);
  }, { passive: true });

  document.getElementById("navToggle").addEventListener("click", (e) => {
    const open = document.getElementById("navLinks").classList.toggle("open");
    e.currentTarget.setAttribute("aria-expanded", open);
  });
  // Re-clicking the same section link should still scroll there
  document.addEventListener("click", (e) => { const a = e.target.closest('a[href^="#/"]'); if (a && a.getAttribute("href") === location.hash) route(); });

  // Top-bar label next to the name, on the public Beta Portfolio only.
  if (!FULL) document.querySelector(".brand").insertAdjacentHTML("afterend",
    `<span class="nav-beta"><span class="dot"></span>Beta Portfolio - Still in Progress</span>`);

  document.getElementById("year").textContent = new Date().getFullYear();
  // Used only by the local editor (editor/edit.js) to redraw the page after a change.
  if (FULL) window.PORTFOLIO_REDRAW = () => {
    const p = bySlug(location.hash.split("/")[2]);
    if (current === "detail" && p) { app.innerHTML = detail(p); wireDetail(p); } else { app.innerHTML = home(); wireHome(); }
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
  };
  window.addEventListener("hashchange", route);
  route();
})();

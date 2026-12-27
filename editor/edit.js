// Private visual editor. serve.ps1 (laptop) and server.py (Pi) add this file to the page; GitHub Pages never loads it.
// It changes the content objects from data.js in memory, redraws the page, and on Save rewrites
// only the parts of data.js that changed. The previous data.js goes to editor/backups first.
(() => {
  if (!window.PORTFOLIO_REDRAW) return;
  const app = document.getElementById("app");
  const NAMES = ["PROFILE", "EXPERIENCE", "EXPERIENCE_EXTRA", "FILTERS", "PROJECTS", "IN_PROGRESS"];
  const clone = (v) => JSON.parse(JSON.stringify(v));
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const snap = () => clone(Object.fromEntries(NAMES.map((n) => [n, window[n]])));

  /* ================= Writing data.js ================= */
  const q = JSON.stringify;
  const key = (k) => (/^[a-z_$][\w$]*$/.test(k) ? k : q(k));
  const pic = (src) => { const m = /^assets\/img\/image(\d+)\.jpg$/.exec(src || ""); return m ? m[1] : null; };
  const picArg = (src) => pic(src) || q(src);
  const picVal = (src) => (pic(src) ? `IMG(${pic(src)})` : q(src));
  function inline(v) {
    if (Array.isArray(v)) return `[${v.map(inline).join(", ")}]`;
    if (v && typeof v === "object") return `{ ${Object.entries(v).map(([k, x]) => `${key(k)}: ${inline(x)}`).join(", ")} }`;
    return q(v);
  }
  function writeProfile(p) {
    const val = (k, v) => {
      if (k === "mission") return `\n    ${q(v)}`;
      if (v && typeof v === "object" && !Array.isArray(v)) return `{\n${Object.entries(v).map(([a, b]) => `    ${key(a)}: ${inline(b)},\n`).join("")}  }`;
      return inline(v);
    };
    // Spaces stand in for the space before a value, except where the value starts on its own line.
    return `window.PROFILE = {\n${Object.entries(p).map(([k, v]) => { const s = val(k, v); return `  ${key(k)}:${s[0] === "\n" ? "" : " "}${s},\n`; }).join("")}};`;
  }
  function writeExperience(list) {
    return `window.EXPERIENCE = [\n${list.map((e) => {
      const { credit, text, ...head } = e;
      return `  { ${Object.entries(head).map(([k, v]) => `${key(k)}: ${inline(v)}`).join(", ")},\n${credit ? `    credit: ${inline(credit)},\n` : ""}    text: ${q(text)} },\n`;
    }).join("")}];`;
  }
  function writeExtra(list) {
    return `window.EXPERIENCE_EXTRA = [\n${list.map(({ items, ...head }) =>
      `  { ${Object.entries(head).map(([k, v]) => `${key(k)}: ${inline(v)}`).join(", ")}, items: [\n${items.map((t) => `    ${q(t)},\n`).join("")}  ]},\n`).join("")}];`;
  }
  const writeWip = (list) => `window.IN_PROGRESS = [\n${list.map((w) => `  ${inline(w)},\n`).join("")}];`;
  function writeBlock(b) {
    if (b.t === "h") return `H(${q(b.text)})`;
    if (b.t === "p") return `P(${q(b.text)})`;
    if (b.t === "link") return `LK(${q(b.label)}, ${q(b.href)})`;
    if (b.t === "list") return `L([\n${b.items.map((x) => `        ${q(x)},\n`).join("")}      ])`;
    if (b.t === "yt") return `YT(${q(b.id)}, ${q(b.caption)})`;
    if (b.t === "video") return `V(${q(b.src)}, ${b.poster ? picVal(b.poster) : q(b.poster ?? null)}, ${q(b.caption)})`;
    if (b.t === "img" && b.items.length === 1) return `I(${picArg(b.items[0].src)}, ${q(b.items[0].caption)})`;
    if (b.t === "img" && b.items.length === 2) return `I2(${b.items.map((i) => `[${picArg(i.src)}, ${q(i.caption)}]`).join(", ")})`;
    return inline(b);
  }
  const ORDER = ["slug", "draft", "featured", "title", "org", "date", "status", "tags", "cover", "tools", "summary", "links", "story"];
  function writeProject(p, oldText = "") {
    const old = oldText.split("\n");
    // Keep the notes written next to a field: a comment line above it, or one after it.
    const lineOf = (k) => old.findIndex((l) => l.startsWith(`    ${k}:`));
    const above = (k) => { let i = lineOf(k), s = ""; while (i > 0 && /^    \/\//.test(old[--i])) s = old[i] + "\n" + s; return s; };
    const after = (k) => { const m = lineOf(k) >= 0 && /, (\/\/ .*)$/.exec(old[lineOf(k)]); return m && typeof p[k] !== "string" ? " " + m[1] : k === "draft" ? " // hidden from the public Beta Portfolio until it's ready" : ""; };
    const oldKeys = old.map((l) => (/^    (\w+):/.exec(l) || [])[1]).filter(Boolean);
    const keys = Object.keys(p);
    const order = keys.every((k) => oldKeys.includes(k)) ? oldKeys.filter((k) => keys.includes(k))
      : [...ORDER.filter((k) => keys.includes(k)), ...keys.filter((k) => !ORDER.includes(k))];
    const val = (k, v) => {
      if (k === "cover") return " " + picVal(v);
      if (k === "summary") return `\n      ${q(v)}`;
      if (k === "tools") return ` [\n${v.map((t) => `      {\n${Object.entries(t).map(([a, b]) => `        ${key(a)}: ${inline(b)},\n`).join("")}      },\n`).join("")}    ]`;
      if (k === "story") return ` [\n${v.map((b, i) => `${i && b.t === "h" ? "\n" : ""}      ${writeBlock(b)},\n`).join("")}    ]`;
      return " " + inline(v);
    };
    return `  {\n${order.map((k) => `${above(k)}    ${key(k)}:${val(k, p[k])},${after(k)}\n`).join("")}  },`;
  }
  const WRITERS = { PROFILE: writeProfile, EXPERIENCE: writeExperience, EXPERIENCE_EXTRA: writeExtra, IN_PROGRESS: writeWip, FILTERS: (v) => `window.FILTERS = ${inline(v)};` };

  const stmtRe = (name) => new RegExp(`^window\\.${name} = (?:\\[\\n[\\s\\S]*?^\\];|\\{\\n[\\s\\S]*?^\\};|.*;)$`, "m");
  const PROJ_RE = /^  \{\n[\s\S]*?^  \},?$/gm;
  function evaluate(text) {
    const w = {};
    new Function("window", text)(w);
    return clone(Object.fromEntries(NAMES.map((n) => [n, w[n]])));
  }
  // Returns { text, conflicts }: the disk text with every item that differs between `base` and `now` rewritten.
  // With `skip`, an item changed on both sides keeps the disk version.
  function buildText(diskText, base, now, skip) {
    const disk = evaluate(diskText), conflicts = [];
    let text = diskText;
    const swap = (from, to) => { const i = text.indexOf(from); if (i < 0) throw new Error("Couldn't find a section of data.js to update"); text = text.slice(0, i) + to + text.slice(i + from.length); };
    for (const n of NAMES) {
      if (n === "PROJECTS" || same(base[n], now[n])) continue;
      const clash = !same(disk[n], base[n]) && !same(disk[n], now[n]);
      if (clash) conflicts.push({ PROFILE: "About / contact", EXPERIENCE: "Experience", EXPERIENCE_EXTRA: "Other experience", IN_PROGRESS: "Coming soon" }[n] || n);
      if (clash && skip) continue;
      const m = stmtRe(n).exec(text);
      if (!m) throw new Error(`Couldn't find ${n} in data.js`);
      swap(m[0], WRITERS[n](now[n]));
      disk[n] = now[n];
    }
    const block = stmtRe("PROJECTS").exec(text)[0], parts = block.match(PROJ_RE) || [];
    if (parts.length !== disk.PROJECTS.length) throw new Error("Couldn't match the projects in data.js");
    let out = block;
    now.PROJECTS.forEach((p, i) => {
      if (same(base.PROJECTS[i], p)) return;
      const j = disk.PROJECTS.findIndex((x) => x.slug === p.slug);
      if (j < 0) throw new Error(`${p.title} is no longer in data.js`);
      if (!same(disk.PROJECTS[j], base.PROJECTS[i]) && !same(disk.PROJECTS[j], p)) { conflicts.push(p.title); if (skip) return; }
      const at = out.indexOf(parts[j]);
      out = out.slice(0, at) + writeProject(p, parts[j]) + out.slice(at + parts[j].length);
      disk.PROJECTS[j] = p;
    });
    swap(block, out);
    const sortKeys = (v) => (Array.isArray(v) ? v.map(sortKeys) : v && typeof v === "object" ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, sortKeys(v[k])])) : v);
    // Read the result back before it is ever written: it must hold exactly what's on screen.
    if (!same(sortKeys(evaluate(text)), sortKeys(clone(disk)))) throw new Error("The new data.js didn't read back correctly");
    return { text, conflicts };
  }

  /* ================= Server calls ================= */
  // `root` is empty for this server, or the Pi's address when the laptop syncs with it.
  const post = async (action, body, headers = {}, root = "") => {
    const r = await fetch(`${root}__edit/${action}`, { method: "POST", body, headers: { "X-Portfolio-Edit": "1", ...headers } });
    if (!r.ok) throw Object.assign(new Error(await r.text()), { status: r.status });
    return r.text();
  };
  const shaOf = async (buf) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", buf))].map((b) => b.toString(16).padStart(2, "0")).join("");
  async function readDisk(root = "", opts = {}) {
    const r = await fetch(`${root}data.js`, { cache: "no-store", ...opts });
    if (!r.ok) throw new Error("Couldn't read data.js");
    const buf = await r.arrayBuffer(), sha = await shaOf(buf);
    const raw = new TextDecoder().decode(buf);
    return { sha, crlf: raw.includes("\r\n"), text: raw.replace(/\r\n/g, "\n") };
  }

  /* ================= State, undo, save ================= */
  let on = false, saved = snap(), undo = [], pending = null, saving = false;
  // Drop text left empty, so a stray blank paragraph or bullet never gets saved.
  function tidy(s) {
    const full = (a) => a.map((x) => x.trim()).filter(Boolean);
    s.PROJECTS.forEach((p) => {
      p.story.forEach((b) => { if (b.t === "list") b.items = full(b.items); });
      p.story = p.story.filter((b) => (b.t === "h" || b.t === "p" ? b.text.trim() : b.t === "list" ? b.items.length : true));
    });
    ["interests", "skills"].forEach((g) => Object.keys(s.PROFILE[g]).forEach((k) => { s.PROFILE[g][k] = full(s.PROFILE[g][k]); }));
    s.EXPERIENCE_EXTRA.forEach((x) => { x.items = full(x.items); });
    return s;
  }
  // Put a snapshot back into the same objects, because app.js holds references to them.
  function restore(s) {
    s = clone(s);
    for (const n of NAMES) {
      const cur = window[n];
      if (n === "PROJECTS") { cur.forEach((p, i) => { Object.keys(p).forEach((k) => delete p[k]); Object.assign(p, s[n][i]); }); continue; }
      if (Array.isArray(cur)) cur.splice(0, cur.length, ...s[n]);
      else { Object.keys(cur).forEach((k) => delete cur[k]); Object.assign(cur, s[n]); }
    }
  }
  const dirty = () => !same(tidy(snap()), saved);
  const pushUndo = (s) => { undo.push(s); if (undo.length > 100) undo.shift(); };
  function refreshBar() {
    const d = dirty();
    stateEl.textContent = saving ? "Saving…" : d ? "Unsaved changes" : "All saved";
    stateEl.classList.toggle("dirty", d);
    saveBtn.disabled = saving || !d; undoBtn.disabled = !undo.length;
    clearTimeout(draftTimer); draftTimer = setTimeout(storeDraft, 400);
  }
  // Any change that adds, removes or moves something goes through here.
  function change(fn, focus) {
    pushUndo(snap()); fn(); redraw(focus); refreshBar();
  }
  async function save() {
    if (saving || !dirty()) return;
    saving = true; refreshBar();
    try {
      const now = tidy(snap()), disk = await readDisk();
      const { text, conflicts } = buildText(disk.text, saved, now);
      if (conflicts.length && !confirm(`${conflicts.join(", ")} also changed in data.js since you opened this page.\n\nOK: use your version (the other one is kept in editor/backups).\nCancel: don't save yet.`)) return;
      const merged = !same(evaluate(disk.text), saved);
      await post("save", disk.crlf ? text.replace(/\n/g, "\r\n") : text, { "X-Base-Sha": disk.sha });
      saved = now; storeDraft();
      if (merged) { saved = snap(); leaving = true; location.reload(); return; } // pick up what changed elsewhere
      if (!same(snap(), now) && !app.contains(document.activeElement)) { restore(now); redraw(); }
      toast("Saved. Not on the live site until it's pushed to GitHub.");
      setTimeout(sync, 50);
    } catch (e) {
      toast(e.status === 409 ? "data.js changed while saving. Click Save again." : `Not saved. ${e.message === "Failed to fetch" ? "The local server isn't running." : e.message}`, 9000);
    } finally { saving = false; refreshBar(); }
  }
  // Unsaved edits are kept in this browser too, because phones close background tabs without asking.
  let draftTimer;
  function storeDraft() {
    try { dirty() ? localStorage.setItem("pe-draft", JSON.stringify({ base: saved, now: snap() })) : localStorage.removeItem("pe-draft"); } catch {}
  }
  function loadDraft() {
    let d; try { d = JSON.parse(localStorage.getItem("pe-draft")); } catch {}
    if (!d) return false;
    if (d.now.PROJECTS.map((p) => p.slug).join() !== snap().PROJECTS.map((p) => p.slug).join()) return false;
    saved = d.base; restore(d.now); // Save compares with what's on disk, so anything newer there is kept or asked about
    return true;
  }
  addEventListener("pagehide", storeDraft);
  let leaving = false;
  addEventListener("beforeunload", (e) => { if (!leaving && dirty()) e.preventDefault(); });

  /* ================= Small UI helpers ================= */
  const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
  const btn = (label, onclick, cls = "") => el("button", { type: "button", className: `pe-btn ${cls}`, textContent: label, onclick });
  let toastEl;
  function toast(msg, ms = 4000) { toastEl?.remove(); const t = (toastEl = el("div", { className: "pe-toast", textContent: msg })); t.setAttribute("role", "status"); document.body.append(t); setTimeout(() => t.remove(), ms); }
  function modal(title, build, wide) {
    return new Promise((done) => {
      const box = el("div", { className: "pe-modal" + (wide ? " wide" : "") }, el("h3", { textContent: title }));
      const back = el("div", { className: "pe-back" }, box);
      box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", title);
      const before = document.activeElement;
      const close = (v) => { back.remove(); before?.focus?.({ preventScroll: true }); done(v); };
      back.addEventListener("keydown", (e) => { e.stopPropagation(); if (e.key === "Escape") close(null); });
      build(box, close);
      document.body.append(back);
      (box.querySelector("input,textarea,select") || box.querySelector("button"))?.focus();
    });
  }
  // fields: { name: { label, value, type: text|area|select|check|checks, options, hint } } -> values, or null if cancelled
  const form = (title, fields, note) => modal(title, (box, close) => {
    const get = {};
    const f = el("form");
    if (note) f.append(el("p", { textContent: note }));
    for (const [name, d] of Object.entries(fields)) {
      if (d.type === "check") {
        const i = el("input", { type: "checkbox", checked: !!d.value }); get[name] = () => i.checked;
        f.append(el("div", { className: "pe-field" }, el("label", { className: "pe-check" }, i, d.label))); continue;
      }
      if (d.type === "checks") {
        const boxes = d.options.map((o) => el("input", { type: "checkbox", value: o, checked: d.value.includes(o) }));
        // Keep the current order for tags that stay, then add new ones.
        get[name] = () => { const yes = boxes.filter((b) => b.checked).map((b) => b.value); return [...d.value.filter((v) => yes.includes(v)), ...yes.filter((v) => !d.value.includes(v))]; };
        f.append(el("div", { className: "pe-field" }, el("span", { textContent: d.label }), el("div", { className: "pe-checks" }, ...boxes.map((b) => el("label", {}, b, b.value))))); continue;
      }
      const i = d.type === "area" ? el("textarea") : d.type === "select" ? el("select", {}, ...d.options.map((o) => el("option", { textContent: o, value: o }))) : el("input", { type: "text" });
      i.value = d.value ?? ""; get[name] = () => i.value.trim();
      f.append(el("label", { className: "pe-field" }, el("span", { textContent: d.label }), i, ...(d.hint ? [el("small", { textContent: d.hint })] : [])));
    }
    f.append(el("div", { className: "pe-actions" }, btn("Cancel", () => close(null)), el("button", { className: "pe-btn main", textContent: "OK" })));
    f.onsubmit = (e) => { e.preventDefault(); close(Object.fromEntries(Object.entries(get).map(([k, g]) => [k, g()]))); };
    box.append(f);
  });
  const linksText = (l) => (l || []).map((x) => `${x.label} | ${x.url}`).join("\n");
  const parseLinks = (s) => s.split("\n").map((l) => l.trim()).filter(Boolean).map((l) => { const i = l.lastIndexOf("|"); return i < 0 ? { label: "Link", url: l } : { label: l.slice(0, i).trim() || "Link", url: l.slice(i + 1).trim() }; });
  const LINK_HINT = "One per line, like: Code on GitHub | https://github.com/…";

  /* ================= Images ================= */
  // Photos are re-encoded: never cropped, only scaled down if huge. This also strips hidden data such as GPS location.
  // The name ends in a short fingerprint of the picture, so the laptop and the Pi never give two pictures the same name.
  const sendImage = async (stem, ext, blob) => post(`image?name=${encodeURIComponent(`${stem.slice(0, 50)}-${(await shaOf(await blob.arrayBuffer())).slice(0, 6)}.${ext}`)}`, blob);
  async function upload(file) {
    const ext = (/\.(\w+)$/.exec(file.name || "") || [])[1]?.toLowerCase() || file.type.split("/")[1] || "";
    const stem = (file.name || "photo").replace(/\.\w+$/, "") || "photo";
    if (["svg", "gif"].includes(ext)) return sendImage(stem, ext, file);
    let bmp;
    try { bmp = await createImageBitmap(file, { imageOrientation: "from-image" }); }
    catch { throw new Error(/hei[cf]/.test(ext) ? "iPhone HEIC photos don't open in the browser. Export it as a JPG first." : "That file isn't a picture this browser can open."); }
    const k = Math.min(1, 2000 / Math.max(bmp.width, bmp.height));
    const c = el("canvas", { width: Math.round(bmp.width * k), height: Math.round(bmp.height * k) }), g = c.getContext("2d");
    const encode = (type) => new Promise((r) => c.toBlob(r, type, 0.88));
    g.imageSmoothingQuality = "high"; g.drawImage(bmp, 0, 0, c.width, c.height);
    if (ext === "png") { const b = await encode("image/png"); if (b.size < 1.5e6) return sendImage(stem, "png", b); }
    // JPEG has no transparency: put white behind it instead of black.
    g.globalCompositeOperation = "destination-over"; g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height);
    return sendImage(stem, "jpg", await encode("image/jpeg"));
  }
  async function tryUpload(file) {
    // Cover the page until it's done, so nothing moves while the picture is on its way in.
    const cover = el("div", { className: "pe-back", textContent: "Adding picture…" }); document.body.append(cover);
    try { return await upload(file); }
    catch (e) { toast(e.message === "Failed to fetch" ? "The local server isn't running." : e.message, 8000); return null; }
    finally { cover.remove(); }
  }
  const pickImage = (title = "Choose a picture") => modal(title, async (box, close) => {
    const input = el("input", { type: "file", accept: "image/*", hidden: true });
    input.onchange = async () => { if (input.files[0]) { const s = await tryUpload(input.files[0]); if (s) close(s); } };
    const grid = el("div", { className: "pe-pics" });
    box.append(el("p", { textContent: "Upload a new picture, or pick one already in the portfolio." }), input,
      el("div", { style: "display:flex;gap:8px" }, btn("Upload from computer", () => input.click(), "main"), btn("Cancel", () => close(null))), grid);
    const names = await (await fetch("__edit/images")).json();
    grid.append(...names.map((n) => el("button", { type: "button", onclick: () => close(`assets/img/${n}`) }, el("img", { src: `assets/img/${n}`, loading: "lazy", alt: "" }), n)));
  }, true);
  // Returns { src } from a dropped file or the picker.
  const getImage = (file, title) => (file ? tryUpload(file) : pickImage(title));

  /* ================= Making the page editable ================= */
  const targets = new Map(); // element -> { tools: [[label, fn]], drop(file) }
  const fields = new Map();  // element -> { obj, k }
  const target = (node, tools, drop) => { if (node) targets.set(node, { tools, drop }); };
  const textNow = (node) => node.textContent.replace(/[\u00a0\n]/g, " ");

  // Bind an element to obj[k]. Skips it if the page doesn't show exactly that value, so nothing can be overwritten by mistake.
  function text(node, obj, k, { ph = "Text", enter, erase } = {}) {
    if (!node) return;
    if (node.textContent.trim() !== String(obj[k] ?? "").trim()) { console.warn("Editor: skipped, text doesn't match", k, node); return; }
    node.contentEditable = "plaintext-only"; node.dataset.ph = ph; node.spellcheck = true;
    fields.set(node, { obj, k });
    node.addEventListener("focus", () => { pending = snap(); });
    node.addEventListener("input", () => {
      if (pending) { pushUndo(pending); pending = null; }
      if (!node.textContent) node.replaceChildren(); // lets the placeholder show
      obj[k] = textNow(node);
      fields.forEach((f, other) => { if (other !== node && f.obj === obj && f.k === k) other.textContent = obj[k]; });
      refreshBar(); hideTools();
    });
    node.addEventListener("blur", () => { obj[k] = String(obj[k] ?? "").trim(); refreshBar(); });
    node.addEventListener("keydown", (e) => {
      if (e.isComposing) return;
      if (e.key === "Enter") {
        e.preventDefault();
        if (!enter) return node.blur();
        const r = getSelection().getRangeAt(0), head = r.cloneRange(), tail = r.cloneRange();
        head.selectNodeContents(node); head.setEnd(r.startContainer, r.startOffset);
        tail.selectNodeContents(node); tail.setStart(r.endContainer, r.endOffset);
        enter(head.toString().trim(), tail.toString().trim());
      } else if (e.key === "Backspace" && erase && !node.textContent) { e.preventDefault(); erase(); }
      else if (e.key === "Escape") node.blur();
      e.stopPropagation(); // page shortcuts stay quiet while typing
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") { e.preventDefault(); obj[k] = textNow(node); save(); }
    });
  }
  // A list of short texts (chips or bullets): Enter adds one after, Backspace on an empty one removes it.
  function list(nodes, arr, ph) {
    [...nodes].forEach((n, i) => text(n, arr, i, {
      ph,
      enter: (a, b) => change(() => arr.splice(i, 1, a, b), () => findField(arr, i + 1)),
      erase: () => change(() => arr.splice(i, 1), () => findField(arr, Math.max(0, i - 1))),
    }));
  }
  const findField = (obj, k) => [...fields].find(([, f]) => f.obj === obj && f.k === k)?.[0];
  const addTo = (arr, label) => [label, () => change(() => arr.push(""), () => findField(arr, arr.length - 1))];

  /* ---- home page ---- */
  function bindHome() {
    const P = window.PROFILE, $ = (s, r = app) => r.querySelector(s), $$ = (s, r = app) => [...r.querySelectorAll(s)];
    text($(".hero .eyebrow"), P, "role"); text($(".hero h1"), P.headline, 0); text($(".hero-tagline"), P, "tagline");
    $$(".hero-collage img").forEach((img, i) => image(img, (s) => { P.heroImages[i] = s; }));
    text($(".about-mission"), P, "mission", { ph: "About me" });
    image($(".about-photo"), (s) => { P.aboutPhoto = s; });
    const edu = $(".edu-school")?.parentElement;
    if (edu) { text($(".edu-school"), P, "school"); text($$("p", edu)[1], P, "degree"); text($("em", edu), P, "grad"); }
    const groups = (nodes, obj) => nodes.forEach((g, i) => {
      const names = Object.keys(obj), arr = obj[names[i]];
      list($$(".chip", g), arr, "New item");
      target(g, [addTo(arr, "+ Add item"), ["Rename group", async () => {
        const r = await form("Rename group", { name: { label: "Name", value: names[i] } });
        if (!r?.name || r.name === names[i]) return;
        if (names.includes(r.name)) return toast("There's already a group with that name.");
        change(() => { const e = Object.entries(obj); e.forEach(([k]) => delete obj[k]); e.forEach(([k, v]) => { obj[k === names[i] ? r.name : k] = v; }); });
      }]]);
    });
    groups($$(".about-grid .interest-group"), P.interests);
    groups($$(".skills-grid .interest-group"), P.skills);

    $$("a.pcard").forEach((c) => {
      const p = window.PROJECTS.find((x) => c.getAttribute("href") === `#/project/${x.slug}`);
      text($("h3", c), p, "title"); text($(".body > p", c), p, "summary", { ph: "Summary" });
      target(c, [["Details", () => details(p)], ["Replace cover", () => cover(p)]], (f) => cover(p, f));
    });
    $$("#wip .card").forEach((c, i) => target(c, [["Edit card", () => wipCard(window.IN_PROGRESS[i])]]));

    $$(".tl-item").forEach((n, i) => {
      const e = window.EXPERIENCE[i];
      text($(".tl-date", n), e, "date"); text($("h4", n), e, "company"); text($(".tl-top .muted", n), e, "place");
      text($(".tl-role", n), e, "role"); text($(".tl-body > p", n), e, "text", { ph: "What you did" });
      const swap = async (file) => {
        const src = await getImage(file); if (!src) return;
        const c = await credit({}); // a new picture never keeps the old picture's credit
        change(() => { e.img = src; setCredit(e, c); });
      };
      target($(".tl-photo, .tl-img", n), [["Replace picture", () => swap()], ["Photo credit", async () => { const c = await credit(e.credit || {}); if (c) change(() => setCredit(e, c)); }]], swap);
    });
    $$(".extra-grid > .card").forEach((n, i) => {
      const x = window.EXPERIENCE_EXTRA[i];
      text($("h4", n), x, "title"); text($(".tl-top .muted", n), x, "date"); text($(".tl-role", n), x, "sub");
      list($$("li", n), x.items, "New bullet"); target(n, [addTo(x.items, "+ Add bullet")]);
    });
    text($("#contact h2"), P.contact, "heading"); text($("#contact p"), P.contact, "blurb");
    target($("#contact .btn")?.parentElement, [["Edit email and links", async () => {
      const c = P.contact, r = await form("Contact buttons", { email: { label: "Email", value: c.email }, linkedin: { label: "LinkedIn address", value: c.linkedin }, github: { label: "GitHub address", value: c.github } });
      if (r) change(() => {
        Object.assign(c, r);
        for (const k of ["linkedin", "github"]) c[k + "Label"] = c[k].replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
      });
    }]]);
  }
  const credit = (c) => form("Photo credit", { by: { label: "Who took it or owns it", value: c.by, hint: "Leave empty if it's your own photo." }, license: { label: "License or note", value: c.license }, url: { label: "Link to the source (optional)", value: c.url } });
  const setCredit = (e, c) => { if (c?.by) { e.credit = { by: c.by, license: c.license }; if (c.url) e.credit.url = c.url; } else delete e.credit; };
  // A picture that can be replaced by its button or by dropping a file on it.
  function image(node, set) {
    const swap = async (file) => { const s = await getImage(file); if (s) change(() => set(s)); };
    target(node, [["Replace picture", () => swap()]], swap);
  }
  async function cover(p, file) { const s = await getImage(file, "Choose a cover picture"); if (s) change(() => { p.cover = s; }); }
  async function details(p) {
    const r = await form(p.title, {
      org: { label: "Type and place", value: p.org, hint: "Start with Research, Team, Outreach or Personal project. Add a place like: Team · GT Experimental Rocketry" },
      date: { label: "Year", value: p.date, hint: "Like 2025 or 2023 – 2024" },
      status: { label: "Status", type: "select", options: ["Completed", "In progress", "Discontinued"], value: p.status || "In progress" },
      tags: { label: "Skill tags", type: "checks", options: [...new Set([...window.FILTERS, ...p.tags])], value: p.tags },
      links: { label: "Link buttons", type: "area", value: linksText(p.links), hint: LINK_HINT },
      draft: { label: "Hide from the public site (visitors see it blurred under Coming soon)", type: "check", value: p.draft },
    });
    if (r) change(() => {
      Object.assign(p, { org: r.org || p.org, date: r.date, status: r.status, tags: r.tags });
      const l = parseLinks(r.links); if (l.length) p.links = l; else delete p.links;
      if (r.draft) p.draft = true; else delete p.draft;
    });
  }
  async function wipCard(w) {
    const r = await form("Coming soon card", {
      title: { label: "Title", value: w.title }, text: { label: "Text", type: "area", value: w.text }, org: { label: "Type and place", value: w.org }, date: { label: "Year", value: w.date },
      tags: { label: "Skill tags", type: "checks", options: [...new Set([...window.FILTERS, ...(w.tags || [])])], value: w.tags || [] },
      links: { label: "Links", type: "area", value: linksText(w.links), hint: LINK_HINT },
    });
    if (r) change(() => { const l = parseLinks(r.links); delete r.links; Object.assign(w, r, { title: r.title || w.title, org: r.org || w.org }); if (l.length) w.links = l; else delete w.links; });
  }

  /* ---- project page ---- */
  function bindDetail(p) {
    const $ = (s, r = app) => r.querySelector(s);
    text($(".detail-top h1"), p, "title"); text($(".detail-top .summary"), p, "summary", { ph: "Summary" });
    target($(".detail-top > div"), [["Details: year, status, tags, links", () => details(p)]]);
    target($(".detail-cover"), [["Replace cover", () => cover(p)]], (f) => cover(p, f));

    const story = $(".story"), nodes = [...story.children];
    if (nodes.length !== p.story.length) { toast("This page's story can't be edited here.", 8000); return; }
    const focusBlock = (b) => () => findField(b, "text") || (b.items && findField(b.items, 0)) || (b.items?.[0] && findField(b.items[0], "caption")) || findField(b, "caption") || story.isConnected && null;
    const insert = (at, b) => change(() => p.story.splice(at, 0, b), focusBlock(b));
    const photo = async (at, file) => { const src = await getImage(file); if (src) insert(at, { t: "img", items: [{ src, caption: "" }] }); };
    const adders = (at) => [
      ["Paragraph", () => insert(at, { t: "p", text: "" })],
      ["Heading", () => insert(at, { t: "h", text: "" })],
      ["Bullets", () => insert(at, { t: "list", items: [""] })],
      ["Picture", () => photo(at)],
      ["YouTube", async () => { const r = await ytForm({}); if (r) insert(at, { t: "yt", ...r }); }],
      ["Link button", async () => { const r = await linkForm({}); if (r) insert(at, { t: "link", ...r }); }],
    ];
    nodes.forEach((n, i) => {
      const b = p.story[i];
      const move = (d) => change(() => { p.story.splice(i, 1); p.story.splice(i + d, 0, b); }, () => app.querySelector(".story").children[i + d]);
      const base = [
        ...(i ? [["↑", () => move(-1), "Move up"]] : []),
        ...(i < nodes.length - 1 ? [["↓", () => move(1), "Move down"]] : []),
        ["+ Add below", () => showTools(n, adders(i + 1))],
      ];
      const remove = ["Delete", () => { change(() => p.story.splice(i, 1)); toast("Deleted. Use Undo to bring it back."); }];
      const dropAfter = (f) => photo(i + 1, f);
      if (b.t === "h" || b.t === "p") text(n, b, "text", {
        ph: b.t === "h" ? "Heading" : "Paragraph",
        enter: (a, z) => { const nb = { t: "p", text: z }; change(() => { b.text = a; p.story.splice(i + 1, 0, nb); }, focusBlock(nb)); },
        erase: () => change(() => p.story.splice(i, 1), i ? focusBlock(p.story[i - 1]) : null),
      });
      if (b.t === "list") { list(n.querySelectorAll("li"), b.items, "New bullet"); base.push(addTo(b.items, "+ Bullet")); }
      if (b.t === "yt" || b.t === "video") text(n.querySelector("figcaption"), b, "caption", { ph: "Caption" });
      if (b.t === "yt") base.push(["Change video", async () => { const r = await ytForm(b); if (r) change(() => Object.assign(b, r)); }]);
      if (b.t === "link") base.push(["Edit button", async () => { const r = await linkForm(b); if (r) change(() => Object.assign(b, r)); }]);
      if (b.t === "img") {
        [...n.querySelectorAll(".story-fig")].forEach((fig, j) => {
          const it = b.items[j];
          text(fig.querySelector("figcaption"), it, "caption", { ph: "Caption" });
          const swap = async (file) => { const s = await getImage(file); if (s) change(() => { it.src = s; }); };
          const tools = [["Replace", () => swap()], ...base];
          if (b.items.length === 1) tools.push(["+ Beside", async () => { const src = await pickImage(); if (src) { const x = { src, caption: "" }; change(() => b.items.push(x), () => findField(x, "caption")); } }, "Put a second picture next to this one"]);
          else tools.push(["Swap sides", () => change(() => b.items.reverse())], ["Split up", () => change(() => p.story.splice(i, 1, ...b.items.map((x) => ({ t: "img", items: [x] }))))]);
          tools.push(["Use as cover", () => { change(() => { p.cover = it.src; }); toast("Set as the cover picture."); }],
            ["Remove", () => { change(() => (b.items.length > 1 ? b.items.splice(j, 1) : p.story.splice(i, 1))); toast("Removed. Use Undo to bring it back."); }]);
          target(fig, tools, swap);
        });
        return;
      }
      target(n, [...base, remove], dropAfter);
    });
    const end = btn("+ Add to the end", () => showTools(end, adders(p.story.length)), "pe-addend");
    story.after(end); target(end, null, (f) => photo(p.story.length, f));

    [...app.querySelectorAll(".tool-card")].forEach((n, i) => {
      const t = p.tools[i];
      text($("h3", n), t, "title"); text($(".body > p", n), t, "text");
      const swap = async (file) => { const s = await getImage(file); if (s) change(() => { t.image = s; }); };
      target(n, [["Edit card", async () => {
        const r = await form(t.title, { status: { label: "Status", value: t.status }, date: { label: "Year", value: t.date }, tags: { label: "Tags", value: (t.tags || []).join(", "), hint: "Separate with commas" }, links: { label: "Links", type: "area", value: linksText(t.links), hint: LINK_HINT } });
        if (r) change(() => Object.assign(t, { status: r.status, date: r.date, tags: r.tags.split(",").map((s) => s.trim()).filter(Boolean), links: parseLinks(r.links) }));
      }], ["Replace picture", () => swap()]], swap);
    });
  }
  async function ytForm(b) {
    const r = await form("YouTube video", { url: { label: "Video link", value: b.id ? `https://youtu.be/${b.id}` : "" }, caption: { label: "Caption", value: b.caption } });
    if (!r) return null;
    const id = (/(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([\w-]{11})/.exec(r.url) || /^([\w-]{11})$/.exec(r.url) || [])[1];
    if (!id) { toast("That doesn't look like a YouTube link."); return null; }
    return { id, caption: r.caption };
  }
  async function linkForm(b) {
    const r = await form("Link button", { label: { label: "Button text", value: b.label }, href: { label: "Goes to", value: b.href, hint: "A web address, or a page here like #/project/small-motor-dyno" } });
    return r?.label && r.href ? r : null;
  }

  /* ---- decorate / redraw ---- */
  const projectNow = () => (location.hash.startsWith("#/project/") ? window.PROJECTS.find((p) => p.slug === location.hash.split("/")[2]) : null);
  function decorate() {
    targets.clear(); fields.clear(); hideTools(); pending = null;
    app.querySelectorAll(".pe-addend").forEach((n) => n.remove());
    if (!on) return;
    const p = projectNow();
    p ? bindDetail(p) : bindHome();
    app.querySelectorAll("a, img").forEach((n) => { n.draggable = false; });
  }
  // Redraw in place. Waits for the pictures so the page doesn't jump, then puts the cursor in `focus()` if given.
  async function redraw(focus) {
    const y = scrollY;
    const loaded = new Set([...app.querySelectorAll("img")].filter((i) => i.complete && i.naturalWidth).map((i) => i.src));
    app.style.minHeight = app.offsetHeight + "px";
    window.PORTFOLIO_REDRAW(); decorate();
    const node = focus?.();
    if (node?.isContentEditable) { node.focus({ preventScroll: true }); getSelection().collapse(node.firstChild || node, 0); }
    scrollTo({ top: y, behavior: "instant" });
    // Only pictures that were already showing; the rest still load as you scroll, which matters on slow connections.
    const imgs = [...app.querySelectorAll("img")].filter((i) => loaded.has(i.src)); imgs.forEach((i) => { i.loading = "eager"; });
    await Promise.race([Promise.all(imgs.map((i) => i.decode().catch(() => {}))), new Promise((r) => setTimeout(r, 1500))]);
    app.style.minHeight = "";
    if (scrollY !== y && !node) scrollTo({ top: y, behavior: "instant" });
    if (node?.isConnected) { const r = node.getBoundingClientRect(); if (r.top < 80 || r.bottom > innerHeight - 80) node.scrollIntoView({ block: "center", behavior: "instant" }); }
  }

  /* ================= Floating toolbar ================= */
  const tools = el("div", { className: "pe-tools", hidden: true });
  let toolsFor = null, hideTimer;
  function showTools(node, items) {
    toolsFor = node; clearTimeout(hideTimer);
    tools.replaceChildren(...items.map(([label, fn, title]) => { const b = btn(label, () => fn()); if (title) { b.title = title; b.setAttribute("aria-label", title); } return b; }));
    tools.hidden = false; placeTools();
  }
  function placeTools() {
    if (tools.hidden || !toolsFor?.isConnected) return hideTools();
    const r = toolsFor.getBoundingClientRect();
    tools.style.maxWidth = ""; tools.style.left = "0px";
    const room = innerWidth - r.right - 24, beside = room >= 150;
    if (beside) tools.style.maxWidth = Math.min(room, 430) + "px";
    const w = tools.offsetWidth, h = tools.offsetHeight;
    const top = beside ? r.top : r.height > 200 ? Math.max(r.top, 72) + 8 : r.top - h - 4; // tall things get it inside their top edge
    tools.style.left = Math.max(8, beside ? r.right + 8 : Math.min(r.right - w, innerWidth - w - 8)) + "px";
    tools.style.top = Math.min(Math.max(72, top), innerHeight - h - 8) + "px";
  }
  function hideTools() { tools.hidden = true; toolsFor = null; }
  const targetAt = (n) => { for (; n && n !== document; n = n.parentNode) if (targets.has(n)) return n; return null; };
  document.addEventListener("pointerover", (e) => {
    if (!on) return;
    if (tools.contains(e.target)) return clearTimeout(hideTimer);
    const n = targetAt(e.target);
    if (n && n === toolsFor) return clearTimeout(hideTimer);
    clearTimeout(hideTimer);
    // A short delay, so the toolbar stays reachable while the mouse crosses something else on the way to it.
    hideTimer = setTimeout(() => { const t = n && targets.get(n)?.tools; t ? showTools(n, t) : hideTools(); }, tools.hidden ? 60 : 350);
  });
  addEventListener("scroll", placeTools, { passive: true });
  addEventListener("resize", placeTools);

  // While editing, clicking text or a picture edits it instead of opening the project or the full-screen view.
  document.addEventListener("click", (e) => {
    if (on && app.contains(e.target) && e.target.closest("[contenteditable], .story-fig, .detail-cover, .links a, #contact .btn, .story a.btn")) { e.preventDefault(); e.stopPropagation(); }
  }, true);

  /* ---- drop picture files ---- */
  let dropOn = null;
  const mark = (n) => { if (n === dropOn) return; dropOn?.classList.remove("pe-drop"); dropOn = n; n?.classList.add("pe-drop"); };
  const dropTarget = (n) => { for (n = targetAt(n); n; n = targetAt(n.parentNode)) if (targets.get(n).drop) return n; return null; };
  document.addEventListener("dragover", (e) => { if (!on || !e.dataTransfer.types.includes("Files")) return; e.preventDefault(); mark(dropTarget(e.target)); });
  document.addEventListener("dragleave", (e) => { if (!e.relatedTarget) mark(null); });
  document.addEventListener("drop", (e) => {
    if (!on || !e.dataTransfer.types.includes("Files")) return;
    e.preventDefault();
    const n = dropTarget(e.target), f = e.dataTransfer.files[0]; mark(null);
    if (!f) return;
    n ? targets.get(n).drop(f) : toast("Drop it on a picture to replace it, or on a paragraph to add it below.");
  });

  /* ================= Reviewed checklist ================= */
  let reviewed = {};
  const reviewItems = () => [
    ["about", "About, interests and skills", "#/about"], ["resume", "Resume and other experience", "#/resume"], ["contact", "Contact", "#/contact"],
    ...window.PROJECTS.map((p) => [`project:${p.slug}`, p.title, `#/project/${p.slug}`]),
  ];
  const refreshReviewed = () => { const all = reviewItems(); reviewBtn.textContent = `Reviewed ${all.filter(([k]) => reviewed[k]).length} of ${all.length}`; };
  const openReviewed = () => modal("What have you reviewed?", (box, close) => {
    box.append(el("p", { textContent: "Tick a section once you've read it and the words are yours. Only you see this." }),
      el("ul", { className: "pe-list" }, ...reviewItems().map(([k, name, href]) => {
        const c = el("input", { type: "checkbox", checked: !!reviewed[k] });
        c.onchange = async () => {
          reviewed[k] = c.checked; if (!c.checked) delete reviewed[k]; refreshReviewed();
          try { await post("reviewed", JSON.stringify(reviewed, null, 2)); sync(); } catch { toast("Couldn't save the checklist. Is the local server running?"); }
        };
        return el("li", {}, el("label", { className: "pe-check" }, c, name), el("a", { href, textContent: "Open", onclick: () => close() }));
      })), el("div", { className: "pe-actions" }, btn("Close", () => close())));
  });

  /* ================= Laptop <-> Pi sync ================= */
  // Runs on the laptop's page, when it opens, after each save, when you come back to it, and every minute.
  // Only saved work is synced. Page code goes laptop -> Pi; text and pictures go both ways.
  let peer = "", syncing = false;
  const syncState = (t, cls = "") => { syncBtn.textContent = t; syncBtn.className = `pe-btn ${cls}`; };
  async function sync() {
    if (!peer || syncing || saving || dirty()) return;
    syncing = true; syncState("Syncing with Pi…");
    try {
      const soon = { signal: AbortSignal.timeout(40000) }, json = async (u, o) => (await fetch(u, { cache: "no-store", ...o })).json();
      const [remote, theirs, theirReviewed] = await Promise.all([readDisk(peer, soon), json(`${peer}__edit/manifest`, soon), json(`${peer}__edit/reviewed`, soon)]);
      const [local, ours, base] = [await readDisk(), await json("__edit/manifest"), await json("__edit/base")];
      const L = evaluate(local.text), R = evaluate(remote.text), B = base ? base.data : null;
      let text = local.text;
      if (!same(L, R) && !(B && same(R, B))) {
        // The Pi has edits the laptop doesn't: put them on top of the laptop's version, item by item.
        const from = B || L;
        if (!B && !confirm("The laptop and the Pi have different content, and they've never synced before.\n\nOK: the laptop's version replaces the Pi's (the Pi keeps a backup).\nCancel: don't sync.")) return syncState("Not synced", "warn");
        if (B) {
          let m = buildText(local.text, from, R);
          if (m.conflicts.length && !confirm(`You changed ${m.conflicts.join(", ")} on both the laptop and the Pi.\n\nOK: keep the Pi's version.\nCancel: keep the laptop's version.\n\nThe other one is kept in editor/backups.`)) m = buildText(local.text, from, R, true);
          text = m.text;
        }
      }
      const result = evaluate(text), used = JSON.stringify(result);
      // Pictures first, so no page ever points at one that isn't there yet.
      for (const f of Object.keys(theirs)) if (!ours[f] && used.includes(f)) {
        await post(`file?path=${encodeURIComponent(f)}`, await (await fetch(peer + f, { cache: "no-store" })).blob()); ours[f] = theirs[f];
      }
      const send = Object.keys(ours).filter((f) => ours[f] !== theirs[f]);
      for (const [i, f] of send.entries()) {
        if (send.length > 3) syncState(`Sending ${i + 1} of ${send.length}…`);
        await post(`file?path=${encodeURIComponent(f)}`, await (await fetch(f, { cache: "no-store" })).blob(), {}, peer);
      }
      if (text !== local.text) await post("save", local.crlf ? text.replace(/\n/g, "\r\n") : text, { "X-Base-Sha": local.sha });
      if (text !== remote.text) await post("save", text, { "X-Base-Sha": remote.sha }, peer);
      // Checklist: a tick or untick made on the Pi since last time wins.
      const was = base?.reviewed || {}, ticks = { ...reviewed };
      for (const k of new Set([...Object.keys(theirReviewed), ...Object.keys(was)])) if (!!theirReviewed[k] !== !!was[k]) { theirReviewed[k] ? (ticks[k] = true) : delete ticks[k]; }
      const t = JSON.stringify(ticks, null, 2);
      if (!same(ticks, reviewed)) { reviewed = ticks; await post("reviewed", t); refreshReviewed(); }
      if (!same(ticks, theirReviewed)) await post("reviewed", t, {}, peer);
      await post("base", JSON.stringify({ data: result, reviewed: ticks }));
      syncState("Synced with Pi", "ok");
      if (!same(result, snap()) && !dirty()) { leaving = true; location.reload(); }
    } catch (e) {
      console.warn("Sync:", e);
      const away = e.name === "TimeoutError" || e.message === "Failed to fetch";
      syncState(away ? "Pi not reachable" : e.status === 409 ? "Sync again" : "Sync failed", "warn");
      if (!away && e.status !== 409) toast(`Couldn't sync with the Pi. ${e.message}`, 9000);
    } finally { syncing = false; }
  }
  // Coming back to a page left open: show what changed on disk meanwhile, unless there are unsaved edits here.
  async function catchUp() {
    if (document.hidden || dirty() || saving || syncing || document.querySelector(".pe-back")) return;
    try { if (!same(evaluate((await readDisk()).text), saved) && !dirty()) { leaving = true; location.reload(); return; } } catch { return; }
    sync();
  }
  document.addEventListener("visibilitychange", catchUp);
  setInterval(() => { if (!document.hidden && !app.contains(document.activeElement)) catchUp(); }, 60000);

  /* ================= Bar ================= */
  const syncBtn = btn("", sync); syncBtn.title = "Sync with the Pi now"; syncBtn.hidden = true;
  const stateEl = el("span", { className: "pe-state" });
  const saveBtn = btn("Save", save, "main"), undoBtn = btn("Undo", () => { const s = undo.pop(); if (s) { restore(s); redraw(); refreshBar(); } });
  const reviewBtn = btn("Reviewed", openReviewed), toggleBtn = btn("Edit page", () => setOn(!on), "main");
  const bar = el("div", { className: "pe-bar" }, syncBtn, stateEl, reviewBtn, undoBtn, saveBtn, toggleBtn);
  // Keep the text cursor where it is when a bar or toolbar button is pressed.
  [bar, tools].forEach((n) => n.addEventListener("mousedown", (e) => e.preventDefault()));
  function setOn(v) {
    on = v; document.body.classList.toggle("pe-on", on);
    try { sessionStorage.setItem("pe-on", on ? "1" : ""); } catch {}
    [stateEl, reviewBtn, undoBtn, saveBtn].forEach((n) => { n.hidden = !on; n.style.display = on ? "" : "none"; });
    toggleBtn.textContent = on ? "Preview" : "Edit page"; toggleBtn.classList.toggle("main", !on);
    redraw(); refreshBar();
  }
  document.addEventListener("keydown", (e) => {
    if (!on || !(e.ctrlKey || e.metaKey)) return;
    if (e.key.toLowerCase() === "s") { e.preventDefault(); save(); }
    if (e.key.toLowerCase() === "z" && !e.shiftKey && !document.querySelector(".pe-back")) { e.preventDefault(); undoBtn.click(); }
  });
  addEventListener("hashchange", () => { if (on) decorate(); });
  document.body.append(bar, tools);
  const back = loadDraft();
  fetch("__edit/reviewed").then((r) => r.json()).then((r) => { reviewed = r; refreshReviewed(); }).catch(refreshReviewed)
    .then(() => fetch("__edit/info")).then((r) => r.json()).then((i) => { if (i.peer) { peer = i.peer + "/"; syncBtn.hidden = false; syncState("Sync"); sync(); } }).catch(() => {});
  let start = new URLSearchParams(location.search).has("edit");
  try { start = start || !!sessionStorage.getItem("pe-on"); } catch {}
  setOn(start || back);
  if (back) toast("Your unsaved changes from last time are back. Save to keep them.", 7000);

  window.PORTFOLIO_EDITOR = { buildText, evaluate, writeProject, WRITERS, stmtRe, PROJ_RE, readDisk }; // for checking by hand
})();

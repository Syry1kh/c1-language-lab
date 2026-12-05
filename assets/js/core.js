/* ============================================================
   C1 Language Lab — core utilities, state, shared components
   ============================================================ */
(function () {
  "use strict";

  const DATA = window.C1DATA;
  const KEY = "c1lab.v1";
  const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(pointer: fine)");

  const C1 = (window.C1 = window.C1 || {});
  C1.data = DATA;
  C1.reducedQuery = reducedQuery;
  C1.ui = {
    openWeeks: new Set(),
    openClinics: new Set(),
    habitWeek: 1,
    resources: { type: "all", level: "all", q: "" },
    session: "90",
    routeTimers: []
  };

  /* ------------------------------------------------------------
     Tiny helpers
     ------------------------------------------------------------ */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function md(value) {
    let out = esc(value);
    out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    out = out.replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>");
    out = out.replace(/`([^`]+)`/g, "<code>$1</code>");
    return out;
  }

  function debounce(fn, wait) {
    let t;
    return function () {
      const args = arguments;
      clearTimeout(t);
      t = setTimeout(() => fn.apply(null, args), wait);
    };
  }

  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const pad2 = (n) => String(n).padStart(2, "0");

  function pluralRu(n, one, few, many) {
    const a = Math.abs(n) % 100;
    const b = a % 10;
    if (a > 10 && a < 20) return many;
    if (b > 1 && b < 5) return few;
    if (b === 1) return one;
    return many;
  }

  function getPath(obj, path) {
    return path.split(".").reduce((acc, key) => (acc == null ? undefined : acc[key]), obj);
  }

  function setPath(obj, path, value) {
    const keys = path.split(".");
    let cur = obj;
    for (let i = 0; i < keys.length - 1; i++) {
      const key = keys[i];
      if (cur[key] == null || typeof cur[key] !== "object") cur[key] = {};
      cur = cur[key];
    }
    cur[keys[keys.length - 1]] = value;
  }

  function todayISO() {
    const d = new Date();
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  }

  function parseISO(value) {
    if (!value) return null;
    const parts = String(value).split("-").map(Number);
    if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) return null;
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    return Number.isNaN(d.getTime()) ? null : d;
  }

  function formatRuDate(value) {
    const d = parseISO(value);
    if (!d) return "";
    return new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long", year: "numeric" }).format(d);
  }

  function currentWeek() {
    if (!state.startDate) return null;
    const start = parseISO(state.startDate);
    if (!start) return null;
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    start.setHours(0, 0, 0, 0);
    const days = Math.floor((now - start) / 86400000);
    if (days < 0) return 0;
    return clamp(Math.floor(days / 7) + 1, 1, 12);
  }

  function isReduced() {
    return reducedQuery.matches;
  }

  /* ------------------------------------------------------------
     Icons
     ------------------------------------------------------------ */
  const paths = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowUpRight: '<path d="M7 17 17 7M8 7h9v9"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="1.5"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/>',
    close: '<path d="M18 6 6 18M6 6l12 12"/>',
    menu: '<path d="M4 8h16M4 16h16"/>',
    external: '<path d="M14 4h6v6M20 4 10 14"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 5.5v16"/>',
    headphones: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1"/><rect x="17" y="14" width="4" height="6" rx="1"/>',
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4z"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    flag: '<path d="M5 21V4M5 4h11l-1 4 1 4H5"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    rotate: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    play: '<path d="M8 5v14l11-7z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    alert: '<path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17.5v.5"/>',
    grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
    quote: '<path d="M7 7H4v6h5V9c0-3-2-5-4-5M17 7h-3v6h5V9c0-3-2-5-4-5"/>'
  };

  function icon(name, cls) {
    const p = paths[name] || paths.arrow;
    return `<svg class="icon ${cls || ""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  }

  /* ------------------------------------------------------------
     Default state + persistence
     ------------------------------------------------------------ */
  function makeWeeks() {
    const out = {};
    for (let i = 1; i <= 12; i++) {
      out[i] = { input: "", sources: "", recordings: "", words: "", chunks: "", active: "", errors: "", win: "", focus: "" };
    }
    return out;
  }

  function makeHabits() {
    const out = {};
    const days = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
    for (let i = 1; i <= 12; i++) {
      out[i] = {};
      days.forEach((d) => {
        out[i][d] = { input: "", anki: "", output: "", error: "" };
      });
    }
    return out;
  }

  function makeMetrics() {
    const row = () => ({ test: "", writing: "", speaking: "", wpm: "", fillers: "", pauses: "", listening: "", summary: "", chunks: "", self: "" });
    return { w0: row(), w4: row(), w8: row(), w12: row() };
  }

  function makePlan() {
    const row = () => ({ input: "", output: "", project: "" });
    return { 1: row(), 2: row(), 3: row() };
  }

  function makeErrors() {
    return [0, 1, 2].map((i) => ({
      id: `err-${Date.now()}-${i}`,
      date: "",
      mine: "",
      correct: "",
      category: "grammar",
      rule: "",
      repeat: ""
    }));
  }

  function defaults() {
    return {
      version: 1,
      startDate: "",
      tasks: {},
      diagnostic: {
        self: Array(10).fill(0),
        answers: Array(25).fill(null),
        submitted: false,
        current: 0,
        writing: Array(5).fill(0),
        speaking: Array(5).fill(0),
        metrics: { wpm: "", fillers: "", pauses: "", chunks: "", listening: "", summary: "" },
        wpmCalc: { words: "", seconds: "" },
        baseline: { listening: false, reading: false, chunks: false },
        startTable: { date: "", weakness: "", strength: "" }
      },
      vocab: { deck: "upgrades", index: 0, flipped: false, known: {} },
      output: { checklist: {} },
      tracker: {
        contract: { signature: "", why: "" },
        weekly: makeWeeks(),
        habits: makeHabits(),
        habitWeek: 1,
        errors: makeErrors(),
        metrics: makeMetrics(),
        reflections: { 1: "", 2: "", 3: "" },
        finalReflection: "",
        finalChecks: {},
        plan: makePlan()
      }
    };
  }

  function isObject(v) {
    return v !== null && typeof v === "object" && !Array.isArray(v);
  }

  function mergeDeep(base, saved) {
    if (Array.isArray(base)) {
      return Array.isArray(saved) ? saved.slice() : base.slice();
    }
    if (isObject(base)) {
      const out = {};
      Object.keys(base).forEach((k) => {
        out[k] = mergeDeep(base[k], saved ? saved[k] : undefined);
      });
      if (isObject(saved)) {
        Object.keys(saved).forEach((k) => {
          if (!(k in out)) out[k] = saved[k];
        });
      }
      return out;
    }
    return saved !== undefined ? saved : base;
  }

  function normalize(s) {
    const d = s.diagnostic;
    d.self = Array.from({ length: 10 }, (_, i) => (d.self && d.self[i]) || 0);
    d.answers = Array.from({ length: 25 }, (_, i) => (d.answers && d.answers[i] != null ? d.answers[i] : null));
    d.writing = Array.from({ length: 5 }, (_, i) => (d.writing && d.writing[i]) || 0);
    d.speaking = Array.from({ length: 5 }, (_, i) => (d.speaking && d.speaking[i]) || 0);
    d.current = clamp(Number(d.current) || 0, 0, 24);
    if (!isObject(s.tasks)) s.tasks = {};
    if (!isObject(s.vocab.known)) s.vocab.known = {};
    if (!isObject(s.output.checklist)) s.output.checklist = {};
    if (!Array.isArray(s.tracker.errors) || !s.tracker.errors.length) s.tracker.errors = makeErrors();
    s.tracker.errors = s.tracker.errors.map((row, i) => ({
      id: row.id || `err-${Date.now()}-${i}`,
      date: row.date || "",
      mine: row.mine || "",
      correct: row.correct || "",
      category: row.category || "grammar",
      rule: row.rule || "",
      repeat: row.repeat || ""
    }));
    s.tracker.habitWeek = clamp(Number(s.tracker.habitWeek) || 1, 1, 12);
    C1.ui.habitWeek = s.tracker.habitWeek;
    if (!s.vocab.deck) s.vocab.deck = "upgrades";
    if (s.vocab.index == null) s.vocab.index = 0;
    if (typeof s.vocab.flipped !== "boolean") s.vocab.flipped = false;
    return s;
  }

  function loadState() {
    const base = defaults();
    let saved = null;
    try {
      saved = JSON.parse(localStorage.getItem(KEY) || "null");
    } catch (e) {
      saved = null;
    }
    const merged = mergeDeep(base, saved);
    return normalize(merged);
  }

  const state = loadState();
  C1.state = state;

  let saveTimer = null;
  function saveNow() {
    clearTimeout(saveTimer);
    saveTimer = null;
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) {
      /* storage can be unavailable — the site still works in memory */
    }
  }
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(saveNow, 220);
  }
  window.addEventListener("pagehide", saveNow);

  /* ------------------------------------------------------------
     Progress model
     ------------------------------------------------------------ */
  const WEEK_TASKS = ["input", "vocab", "speaking", "writing", "listening", "selfcheck"];

  function weekTaskList(week) {
    return [
      { key: "input", label: "Input: 2 источника" },
      { key: "vocab", label: "Vocabulary: 8–10 чанков" },
      { key: "speaking", label: "Speaking: запись + разбор" },
      { key: "writing", label: "Writing: черновик + self-edit" },
      { key: "listening", label: week.listening && week.listening.length ? "Listening & pronunciation" : "Q&A к выступлению" },
      { key: "selfcheck", label: week.checkpoint ? (week.checkpoint.title || "Чекпоинт недели") : "Review + self-check" }
    ];
  }

  function allWeeks() {
    return DATA.MODULES.flatMap((m) => m.weeks);
  }

  function allClinics() {
    return DATA.MODULES.flatMap((m) => m.clinics.map((c) => ({ module: m, clinic: c })));
  }

  function weekTaskKey(n, key) {
    return `w${n}:${key}`;
  }

  function weekDoneCount(n) {
    return WEEK_TASKS.filter((k) => state.tasks[weekTaskKey(n, k)]).length;
  }

  function weekTotal() {
    return 6;
  }

  function clinicKey(moduleId, clinicId) {
    return `clinic:${moduleId}:${clinicId}`;
  }

  function checkpointKey(moduleId) {
    return `checkpoint:${moduleId}`;
  }

  function moduleDoneCount(module) {
    let n = 0;
    module.weeks.forEach((w) => {
      n += weekDoneCount(w.n);
    });
    module.clinics.forEach((c) => {
      if (state.tasks[clinicKey(module.id, c.id)]) n++;
    });
    if (state.tasks[checkpointKey(module.id)]) n++;
    return n;
  }

  function moduleTotal(module) {
    return module.weeks.length * 6 + module.clinics.length + 1;
  }

  function overallDone() {
    let n = 0;
    allWeeks().forEach((w) => {
      n += weekDoneCount(w.n);
    });
    allClinics().forEach(({ module, clinic }) => {
      if (state.tasks[clinicKey(module.id, clinic.id)]) n++;
    });
    DATA.MODULES.forEach((m) => {
      if (state.tasks[checkpointKey(m.id)]) n++;
    });
    return n;
  }

  function overallTotal() {
    return 12 * 6 + allClinics().length + DATA.MODULES.length;
  }

  function pct(done, total) {
    return total ? Math.round((done / total) * 100) : 0;
  }

  function updateProgressUI() {
    $$("[data-week-progress]").forEach((el) => {
      const n = Number(el.getAttribute("data-week-progress"));
      el.textContent = `${weekDoneCount(n)}/${weekTotal()}`;
    });
    $$("[data-week-bar]").forEach((el) => {
      const n = Number(el.getAttribute("data-week-bar"));
      el.style.transform = `scaleX(${weekDoneCount(n) / weekTotal()})`;
    });
    $$("[data-module-progress]").forEach((el) => {
      const id = el.getAttribute("data-module-progress");
      const m = DATA.MODULES.find((x) => x.id === id);
      if (!m) return;
      el.textContent = `${moduleDoneCount(m)}/${moduleTotal(m)}`;
    });
    $$("[data-module-bar]").forEach((el) => {
      const id = el.getAttribute("data-module-bar");
      const m = DATA.MODULES.find((x) => x.id === id);
      if (!m) return;
      el.style.transform = `scaleX(${moduleDoneCount(m) / moduleTotal(m)})`;
    });
    const od = overallDone();
    const ot = overallTotal();
    $$("[data-overall-progress]").forEach((el) => {
      el.textContent = `${od}/${ot}`;
    });
    $$("[data-overall-pct]").forEach((el) => {
      el.textContent = `${pct(od, ot)}%`;
    });
    $$("[data-overall-bar]").forEach((el) => {
      el.style.transform = `scaleX(${od / ot})`;
    });
    $$("[data-overall-ring]").forEach((el) => {
      el.style.strokeDashoffset = String(100 - pct(od, ot));
    });
  }

  /* ------------------------------------------------------------
     Shared renderers
     ------------------------------------------------------------ */
  function sectionHead(num, kicker, title, lead, opts) {
    const o = opts || {};
    return `<div class="section-head ${o.center ? "is-center" : ""} reveal">
      <div class="eyebrow"><span class="eyebrow-num">${esc(num)}</span><span class="eyebrow-rule"></span><span>${esc(kicker)}</span></div>
      <div class="section-head-grid">
        <h2>${title}</h2>
        ${lead ? `<p class="lead">${lead}</p>` : ""}
      </div>
    </div>`;
  }

  function renderTable(head, rows, opts) {
    const o = opts || {};
    const th = head ? `<thead><tr>${head.map((h) => `<th scope="col">${md(h)}</th>`).join("")}</tr></thead>` : "";
    const tb = rows
      .map((row) => `<tr>${row.map((cell, i) => (i === 0 ? `<th scope="row">${md(cell)}</th>` : `<td>${md(cell)}</td>`)).join("")}</tr>`)
      .join("");
    return `<div class="table-wrap ${o.className || ""}"><table class="rich-table">${th}<tbody>${tb}</tbody></table></div>`;
  }

  function renderBlocks(blocks) {
    return blocks
      .map((b) => {
        switch (b.type) {
          case "p":
            return `<p>${md(b.text)}</p>`;
          case "h":
            return `<h4 class="mini-head">${md(b.text)}</h4>`;
          case "list":
            return `<ul class="rich-list">${b.items.map((i) => `<li>${md(i)}</li>`).join("")}</ul>`;
          case "steps":
            return `<ol class="rich-steps">${b.items.map((i) => `<li>${md(i)}</li>`).join("")}</ol>`;
          case "table":
            return renderTable(b.head, b.rows);
          case "note":
            return `<div class="note"><span class="mini-label">${esc(b.label)}</span><p>${md(b.text)}</p></div>`;
          case "drill":
            return `<div class="drill"><span class="drill-icon">${icon("target")}</span><div><span class="mini-label">Дрилл</span><p>${md(b.text)}</p></div></div>`;
          case "quote":
            return `<blockquote class="rich-quote">${md(b.text)}</blockquote>`;
          case "idioms":
            return `<ul class="idiom-list">${b.items
              .map((i) => `<li><span class="idiom-en">${esc(i.phrase)}</span><span class="idiom-ru">${esc(i.ru)}</span></li>`)
              .join("")}</ul>`;
          case "compare":
            return `<div class="compare">
              <div class="compare-card is-weak"><span class="mini-label">${esc(b.weakLabel)}</span><p>${md(b.weak)}</p></div>
              <div class="compare-card is-strong"><span class="mini-label">${esc(b.strongLabel)}</span><p>${md(b.strong)}</p></div>
            </div>`;
          default:
            return `<p>${md(b.text || "")}</p>`;
        }
      })
      .join("");
  }

  function taskCheckbox(key, label, opts) {
    const o = opts || {};
    const checked = !!state.tasks[key];
    return `<label class="task ${o.compact ? "is-compact" : ""}">
      <input type="checkbox" data-task="${esc(key)}" ${checked ? "checked" : ""}>
      <span class="task-box" aria-hidden="true">${icon("check")}</span>
      <span class="task-label">${md(label)}</span>
    </label>`;
  }

  function checkBox(key, label) {
    const checked = !!getPath(state, key);
    return `<label class="task is-compact">
      <input type="checkbox" data-check="${esc(key)}" ${checked ? "checked" : ""}>
      <span class="task-box" aria-hidden="true">${icon("check")}</span>
      <span class="task-label">${md(label)}</span>
    </label>`;
  }

  function renderRing(percent, value, sub, cls) {
    const p = clamp(percent, 0, 100);
    return `<div class="ring-wrap ${cls || ""}">
      <svg class="ring" viewBox="0 0 120 120" aria-hidden="true">
        <circle class="ring-track" cx="60" cy="60" r="52" pathLength="100"></circle>
        <circle class="ring-fill" cx="60" cy="60" r="52" pathLength="100" data-ring="${p}" style="stroke-dashoffset:100"></circle>
      </svg>
      <div class="ring-center"><strong>${esc(value)}</strong>${sub ? `<span>${esc(sub)}</span>` : ""}</div>
    </div>`;
  }

  function renderWeekDetail(week, module) {
    const tasks = weekTaskList(week);
    const hasFocus = week.focusExamples && week.focusExamples.length;
    return `<div class="week-layout">
      <div class="week-content">
        <section class="detail-block">
          <div class="detail-label"><span>01</span> Input <em>выбери 2</em></div>
          <ul class="rich-list">${week.input.map((i) => `<li>${md(i)}</li>`).join("")}</ul>
          ${week.inputNote ? `<p class="small muted">${md(week.inputNote)}</p>` : ""}
        </section>
        <section class="detail-block">
          <div class="detail-label"><span>02</span> Vocabulary <em>активно 8–10</em></div>
          <div class="chips">${week.vocab.map((v) => `<span class="chip">${esc(v)}</span>`).join("")}</div>
        </section>
        <section class="detail-block">
          <div class="detail-label"><span>03</span> Language focus</div>
          <p class="focus-summary">${esc(week.focusSummary)}</p>
          ${hasFocus ? `<ul class="example-list">${week.focusExamples.map((e) => `<li>${md(e)}</li>`).join("")}</ul>` : ""}
        </section>
        <section class="detail-block">
          <div class="detail-label"><span>04</span> Speaking</div>
          <ul class="rich-list">${week.speaking.map((i) => `<li>${md(i)}</li>`).join("")}</ul>
        </section>
        <section class="detail-block">
          <div class="detail-label"><span>05</span> Writing <em>${esc(week.writing.words)}</em></div>
          <blockquote class="prompt-quote">${md(week.writing.prompt)}</blockquote>
          ${week.writing.note ? `<p class="small muted">${md(week.writing.note)}</p>` : ""}
        </section>
        ${
          week.listening && week.listening.length
            ? `<section class="detail-block">
                <div class="detail-label"><span>06</span> Listening & pronunciation</div>
                <ul class="rich-list">${week.listening.map((i) => `<li>${md(i)}</li>`).join("")}</ul>
              </section>`
            : ""
        }
        ${
          week.selfCheck
            ? `<section class="detail-block">
                <div class="detail-label"><span>07</span> Self-check</div>
                <p class="selfcheck">${md(week.selfCheck)}</p>
              </section>`
            : ""
        }
        ${
          week.checkpoint
            ? `<section class="detail-block">
                <div class="detail-label"><span>08</span> ${esc(week.checkpoint.title)}</div>
                <ol class="rich-steps">${week.checkpoint.items.map((i) => `<li>${md(i)}</li>`).join("")}</ol>
              </section>`
            : ""
        }
      </div>
      <aside class="week-aside">
        <div class="week-aside-card">
          <div class="aside-top"><span class="mini-label">Прогресс недели</span><span class="mono" data-week-progress="${week.n}">${weekDoneCount(week.n)}/6</span></div>
          <div class="bar"><i data-week-bar="${week.n}" style="transform:scaleX(${weekDoneCount(week.n) / 6})"></i></div>
          <div class="task-list">${tasks.map((t) => taskCheckbox(weekTaskKey(week.n, t.key), t.label)).join("")}</div>
          <p class="small muted aside-note">80% сессий — уже зачтённая неделя. Отмечайте по факту, не для галочки.</p>
        </div>
      </aside>
    </div>`;
  }

  function renderWeekCard(week, module, open) {
    const current = currentWeek();
    const isCurrent = current === week.n;
    const isOpen = !!open;
    return `<article class="week-card ${isOpen ? "is-open" : ""} ${isCurrent ? "is-current" : ""}" data-week-card="${week.n}" id="week-${week.n}">
      <button class="week-head" data-action="toggle-week" data-week="${week.n}" aria-expanded="${isOpen}" aria-controls="week-body-${week.n}">
        <span class="week-num">W${pad2(week.n)}</span>
        <span class="week-main">
          <span class="week-theme">${esc(week.theme)}</span>
          <span class="week-focus">${esc(week.focusSummary)}</span>
        </span>
        <span class="week-head-meta">
          ${isCurrent ? `<span class="pill pill-acid">сейчас</span>` : ""}
          <span class="week-count mono" data-week-progress="${week.n}">${weekDoneCount(week.n)}/6</span>
          <span class="week-mini-bar"><i data-week-bar="${week.n}" style="transform:scaleX(${weekDoneCount(week.n) / 6})"></i></span>
        </span>
        <span class="week-chevron" aria-hidden="true">${icon("chevron")}</span>
      </button>
      <div class="acc-body week-body" id="week-body-${week.n}" ${isOpen ? "" : "inert"}>
        <div class="acc-inner">${renderWeekDetail(week, module)}</div>
      </div>
    </article>`;
  }

  function renderClinic(module, clinic, open) {
    const key = clinicKey(module.id, clinic.id);
    const done = !!state.tasks[key];
    return `<article class="acc clinic ${open ? "is-open" : ""}" data-clinic-card="${module.id}:${clinic.id}">
      <button class="acc-head" data-action="toggle-acc" data-target="clinic-${module.id}-${clinic.id}" data-clinic-key="${module.id}:${clinic.id}" aria-expanded="${open}" aria-controls="clinic-${module.id}-${clinic.id}">
        <span class="acc-kicker">Clinic ${esc(clinic.num)}</span>
        <span class="acc-title">${esc(clinic.title)}</span>
        ${done ? `<span class="acc-done">${icon("check")} отработано</span>` : ""}
        <span class="acc-icon" aria-hidden="true">${icon("plus")}</span>
      </button>
      <div class="acc-body" id="clinic-${module.id}-${clinic.id}" ${open ? "" : "inert"}>
        <div class="acc-inner">
          <div class="prose">${renderBlocks(clinic.blocks)}</div>
          ${taskCheckbox(key, "Дрилл выполнен — клиника отработана")}
        </div>
      </div>
    </article>`;
  }

  function renderModuleCard(module, opts) {
    const o = opts || {};
    const done = moduleDoneCount(module);
    const total = moduleTotal(module);
    return `<a class="module-card ${o.compact ? "is-compact" : ""} reveal" href="#/module/${module.id}" data-tilt data-reveal>
      <span class="module-ghost" aria-hidden="true">${esc(module.num)}</span>
      <div class="module-card-top">
        <span class="mini-label">Module ${esc(module.num)}</span>
        <span class="mini-label">${esc(module.weeksLabel)}</span>
      </div>
      <h3>${esc(module.name)}</h3>
      <p class="module-goal">${md(module.goal)}</p>
      <div class="module-tags">${module.themes.split(", ").map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
      <div class="module-card-foot">
        <span class="mono" data-module-progress="${module.id}">${done}/${total}</span>
        <span class="bar"><i data-module-bar="${module.id}" style="transform:scaleX(${done / total})"></i></span>
        <span class="module-arrow" aria-hidden="true">${icon("arrowUpRight")}</span>
      </div>
    </a>`;
  }

  function renderMetricTable(rows, head, opts) {
    const o = opts || {};
    return `<div class="table-wrap"><table class="rich-table metric-table ${o.className || ""}">
      <thead><tr><th scope="col">Метрика</th>${head.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead>
      <tbody>${rows.map((r) => `<tr><th scope="row">${esc(r.label)}</th>${r.cells.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody>
    </table></div>`;
  }

  /* ------------------------------------------------------------
     Feedback: toast, confetti, dialog, clipboard
     ------------------------------------------------------------ */
  function toast(message, opts) {
    const o = opts || {};
    const region = document.getElementById("toasts");
    if (!region) return;
    while (region.children.length >= 3) region.removeChild(region.firstElementChild);
    const el = document.createElement("div");
    el.className = `toast ${o.tone || ""}`;
    el.innerHTML = `<span class="toast-icon">${icon(o.icon || "check")}</span><span>${esc(message)}</span>`;
    region.appendChild(el);
    requestAnimationFrame(() => el.classList.add("is-in"));
    setTimeout(() => {
      el.classList.remove("is-in");
      setTimeout(() => el.remove(), 260);
    }, o.duration || 2800);
  }

  function confetti(x, y, count) {
    if (isReduced()) return;
    const layer = document.getElementById("confetti-layer");
    if (!layer) return;
    const n = count || 12;
    const colors = ["#d8f56b", "#f3eddf", "#e7a06a", "#a9c9a1"];
    for (let i = 0; i < n; i++) {
      const piece = document.createElement("i");
      const angle = Math.random() * Math.PI * 2;
      const dist = 28 + Math.random() * 70;
      piece.style.left = `${x}px`;
      piece.style.top = `${y}px`;
      piece.style.background = colors[i % colors.length];
      piece.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
      piece.style.setProperty("--dy", `${Math.sin(angle) * dist - 20}px`);
      piece.style.setProperty("--rot", `${Math.random() * 240 - 120}deg`);
      piece.style.setProperty("--delay", `${Math.random() * 60}ms`);
      layer.appendChild(piece);
      setTimeout(() => piece.remove(), 900);
    }
  }

  function askConfirm(opts) {
    const o = opts || {};
    const dlg = document.getElementById("confirm-dialog");
    if (!dlg || typeof dlg.showModal !== "function") {
      return Promise.resolve(window.confirm(o.title || "Подтвердить?"));
    }
    const title = dlg.querySelector("[data-confirm-title]");
    const message = dlg.querySelector("[data-confirm-message]");
    const ok = dlg.querySelector("[data-confirm-ok]");
    const cancel = dlg.querySelector("[data-confirm-cancel]");
    title.textContent = o.title || "Подтвердить действие?";
    message.textContent = o.message || "";
    ok.textContent = o.confirmLabel || "Подтвердить";
    ok.className = `btn ${o.danger === false ? "btn-primary" : "btn-danger"}`;
    cancel.textContent = o.cancelLabel || "Отмена";
    dlg.returnValue = "";
    return new Promise((resolve) => {
      const onClose = () => {
        dlg.removeEventListener("close", onClose);
        resolve(dlg.returnValue === "confirm");
      };
      dlg.addEventListener("close", onClose);
      dlg.showModal();
    });
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    ta.style.top = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    }
    ta.remove();
    return ok;
  }

  async function copyText(text, btn) {
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        ok = true;
      } else {
        ok = fallbackCopy(text);
      }
    } catch (e) {
      ok = fallbackCopy(text);
    }
    if (!ok) {
      toast("Не удалось скопировать. Выделите текст вручную.", { tone: "warn", icon: "alert" });
      return;
    }
    if (btn) {
      const label = btn.querySelector(".copy-label");
      const prev = label ? label.textContent : "";
      btn.classList.add("is-copied");
      if (label) label.textContent = "Скопировано";
      clearTimeout(btn._copyTimer);
      btn._copyTimer = setTimeout(() => {
        btn.classList.remove("is-copied");
        if (label) label.textContent = prev || "Копировать";
      }, 1700);
    }
  }

  /* ------------------------------------------------------------
     Motion helpers
     ------------------------------------------------------------ */
  function initReveals() {
    const els = $$(".reveal:not(.is-in)");
    if (isReduced() || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }
    );
    els.forEach((el) => io.observe(el));
  }

  function initCounters() {
    $$("[data-count]").forEach((el) => {
      if (el.dataset.counted === "1") return;
      el.dataset.counted = "1";
      const target = Number(el.getAttribute("data-count"));
      const suffix = el.getAttribute("data-suffix") || "";
      if (isReduced() || !Number.isFinite(target)) {
        el.textContent = `${target}${suffix}`;
        return;
      }
      const start = performance.now();
      const dur = 1150;
      function frame(now) {
        const t = clamp((now - start) / dur, 0, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = `${Math.round(target * eased)}${suffix}`;
        if (t < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    });
  }

  function initRings() {
    $$("circle[data-ring]").forEach((circle) => {
      const p = Number(circle.getAttribute("data-ring")) || 0;
      const apply = () => {
        circle.style.strokeDashoffset = String(100 - clamp(p, 0, 100));
      };
      if (isReduced()) {
        apply();
      } else {
        requestAnimationFrame(() => requestAnimationFrame(apply));
      }
    });
  }

  function initTilt() {
    if (isReduced() || !finePointer.matches) return;
    $$("[data-tilt]").forEach((card) => {
      let raf = null;
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        if (raf) return;
        raf = requestAnimationFrame(() => {
          card.style.setProperty("--rx", `${(0.5 - y) * 4.5}deg`);
          card.style.setProperty("--ry", `${(x - 0.5) * 6.5}deg`);
          card.style.setProperty("--mx", `${x * 100}%`);
          card.style.setProperty("--my", `${y * 100}%`);
          raf = null;
        });
      });
      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      });
    });
  }

  function resetTrackerData() {
    state.tracker = defaults().tracker;
    C1.ui.habitWeek = 1;
    C1.ui.openClinics.clear();
    saveNow();
  }

  function clearRouteTimers() {
    C1.ui.routeTimers.forEach((t) => clearInterval(t));
    C1.ui.routeTimers = [];
  }

  function initHeroCycle() {
    const word = $("[data-cycle-word]");
    if (!word) return;
    const pairs = [
      { en: "the exact word", ru: "точное слово", meta: "Precision · W01–03" },
      { en: "a stronger argument", ru: "аргумент, который держится", meta: "Argument · W04–06" },
      { en: "the right tone", ru: "нужный тон", meta: "Nuance · W07–09" },
      { en: "your own voice", ru: "ваш собственный голос", meta: "Mastery · W10–12" }
    ];
    if (isReduced()) return;
    let i = 0;
    const card = $("[data-specimen]");
    const timer = setInterval(() => {
      i = (i + 1) % pairs.length;
      if (!card) return;
      card.classList.add("is-switching");
      setTimeout(() => {
        const w = card.querySelector("[data-cycle-word]");
        const r = card.querySelector("[data-cycle-ru]");
        const m = card.querySelector("[data-cycle-meta]");
        if (w) w.textContent = pairs[i].en;
        if (r) r.textContent = pairs[i].ru;
        if (m) m.textContent = pairs[i].meta;
        card.classList.remove("is-switching");
      }, 240);
    }, 3200);
    C1.ui.routeTimers.push(timer);
  }

  /* ------------------------------------------------------------
     Header / global scroll
     ------------------------------------------------------------ */
  function initHeader() {
    const header = document.getElementById("site-header");
    const bar = document.getElementById("scroll-progress-bar");
    const menuBtn = document.getElementById("menu-toggle");
    const panel = document.getElementById("mobile-nav");

    let raf = null;
    function onScroll() {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const y = window.scrollY || document.documentElement.scrollTop;
        if (header) header.classList.toggle("is-scrolled", y > 12);
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const p = max > 0 ? clamp(y / max, 0, 1) : 0;
        if (bar) bar.style.transform = `scaleX(${p})`;
        raf = null;
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (!menuBtn || !panel) return;
    let lastFocus = null;

    function openMenu() {
      lastFocus = document.activeElement;
      panel.hidden = false;
      document.body.classList.add("menu-open");
      menuBtn.setAttribute("aria-expanded", "true");
      requestAnimationFrame(() => panel.classList.add("is-open"));
      const first = panel.querySelector("a, button");
      if (first) first.focus({ preventScroll: true });
    }

    function closeMenu(restore) {
      panel.classList.remove("is-open");
      document.body.classList.remove("menu-open");
      menuBtn.setAttribute("aria-expanded", "false");
      setTimeout(() => {
        panel.hidden = true;
      }, 320);
      if (restore && lastFocus) lastFocus.focus({ preventScroll: true });
    }

    menuBtn.addEventListener("click", () => {
      if (panel.hidden) openMenu();
      else closeMenu(true);
    });

    panel.addEventListener("click", (e) => {
      if (e.target.closest("a")) closeMenu(false);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !panel.hidden) {
        closeMenu(true);
        return;
      }
      if (e.key !== "Tab" || panel.hidden) return;
      const focusables = Array.from(panel.querySelectorAll("a, button")).filter((el) => el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1080 && !panel.hidden) closeMenu(false);
    });
  }

  /* ------------------------------------------------------------
     Expose
     ------------------------------------------------------------ */
  Object.assign(C1, {
    $, $$, esc, md, debounce, clamp, pad2, pluralRu,
    getPath, setPath, todayISO, parseISO, formatRuDate, currentWeek,
    isReduced, icon, save, saveNow, state,
    WEEK_TASKS, weekTaskList, allWeeks, allClinics, weekTaskKey,
    weekDoneCount, weekTotal, clinicKey, checkpointKey,
    moduleDoneCount, moduleTotal, overallDone, overallTotal, pct,
    updateProgressUI,
    sectionHead, renderTable, renderBlocks, taskCheckbox, checkBox, renderRing,
    renderWeekDetail, renderWeekCard, renderClinic, renderModuleCard, renderMetricTable,
    toast, confetti, askConfirm, copyText,
    initReveals, initCounters, initRings, initTilt, initHeroCycle,
    clearRouteTimers, resetTrackerData, initHeader
  });
})();

/* ============================================================
   C1 Language Lab — hash router, persistence bindings, events
   ============================================================ */
(function () {
  "use strict";

  const C1 = window.C1;
  const D = window.C1DATA;
  const state = C1.state;
  const views = window.C1Views;
  const $ = C1.$;
  const $$ = C1.$$;

  const NAV_MAP = {
    program: "program",
    module: "program",
    diagnostic: "diagnostic",
    vocabulary: "vocabulary",
    practice: "practice",
    resources: "resources",
    tracker: "tracker"
  };

  const TITLES = {
    home: "C1 Language Lab — с B2 к уверенному C1",
    program: "Программа — C1 Language Lab",
    module: "Модуль — C1 Language Lab",
    diagnostic: "Диагностика W0 — C1 Language Lab",
    vocabulary: "Система лексики — C1 Language Lab",
    practice: "Аутпут и feedback — C1 Language Lab",
    resources: "Ресурсы — C1 Language Lab",
    tracker: "Трекер — C1 Language Lab"
  };

  /* ------------------------------------------------------------
     Routing
     ------------------------------------------------------------ */
  function parseRoute() {
    const raw = (location.hash || "").replace(/^#\/?/, "");
    if (!raw) return { name: "home", param: null };
    const parts = raw.split("/").filter(Boolean);
    const name = parts[0];
    if (name === "module") {
      return { name: "module", param: parts[1] ? decodeURIComponent(parts[1]) : null };
    }
    if (Object.prototype.hasOwnProperty.call(TITLES, name) && name !== "home" && name !== "module") {
      return { name, param: null };
    }
    return { name: "missing", param: null };
  }

  function notFoundView() {
    return `<section class="page-head">
      <div class="eyebrow"><span class="eyebrow-num">404</span><span class="eyebrow-rule"></span><span>Страница не найдена</span></div>
      <div class="page-head-grid">
        <h1>Такой страницы <em>нет</em>.</h1>
        <p class="lead">Возможно, ссылка устарела. Вернитесь на главную или откройте программу курса.</p>
      </div>
      <div class="hero-cta" style="margin-top:26px">
        <a class="btn btn-primary" href="#/">На главную ${C1.icon("arrow")}</a>
        <a class="btn btn-ghost" href="#/program">Программа ${C1.icon("arrow")}</a>
      </div>
    </section>`;
  }

  function updateNav(route) {
    const key = NAV_MAP[route.name] || "";
    $$("[data-nav]").forEach((link) => {
      const active = link.getAttribute("data-nav") === key;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  function initDiagObserver(route) {
    if (C1.ui.diagObserver) {
      C1.ui.diagObserver.disconnect();
      C1.ui.diagObserver = null;
    }
    if (route.name !== "diagnostic" || !("IntersectionObserver" in window)) return;
    const buttons = new Map($$("[data-scroll-to]").map((b) => [b.getAttribute("data-scroll-to"), b]));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const btn = buttons.get(entry.target.id);
          if (entry.isIntersecting) {
            buttons.forEach((b) => b.classList.remove("is-active"));
            if (btn) btn.classList.add("is-active");
          } else if (btn && btn.classList.contains("is-active")) {
            btn.classList.remove("is-active");
          }
        });
      },
      { rootMargin: "-22% 0px -58% 0px", threshold: 0.01 }
    );
    $$(".diag-section").forEach((s) => io.observe(s));
    C1.ui.diagObserver = io;
  }

  function afterRender(route, animate) {
    const view = document.getElementById("view");
    if (!view) return;

    C1.initReveals();
    C1.initCounters();
    C1.initRings();
    C1.initTilt();

    view.classList.remove("route-in");
    if (animate && !C1.isReduced()) {
      // Restart the entry animation.
      void view.offsetWidth;
      view.classList.add("route-in");
    }

    if (route.name === "home") C1.initHeroCycle();

    if (route.name === "tracker") {
      C1.Tracker.renderHabits();
      C1.Tracker.renderErrors();
    }

    if (route.name === "diagnostic") {
      C1.Diagnostic.updateStartTable();
      C1.Diagnostic.updateDiagNav();
    }

    initDiagObserver(route);
  }

  function renderRoute(opts) {
    const o = opts || {};
    const route = parseRoute();
    let html = null;

    if (route.name === "home") html = views.home();
    else if (route.name === "program") html = views.program();
    else if (route.name === "module") html = views.module(route.param);
    else if (route.name === "diagnostic") html = views.diagnostic();
    else if (route.name === "vocabulary") html = views.vocabulary();
    else if (route.name === "practice") html = views.practice();
    else if (route.name === "resources") html = views.resources();
    else if (route.name === "tracker") html = views.tracker();

    if (html == null) html = notFoundView();

    const view = document.getElementById("view");
    if (!view) return;
    const scrollY = window.scrollY || window.pageYOffset || 0;

    C1.clearRouteTimers();
    view.innerHTML = html;
    document.body.setAttribute("data-route", route.name);
    document.title = TITLES[route.name] || "C1 Language Lab";
    updateNav(route);

    afterRender(route, !o.preserveScroll);

    if (o.preserveScroll) {
      window.scrollTo(0, scrollY);
    } else {
      window.scrollTo(0, 0);
    }

    if (o.focus) {
      const main = document.getElementById("main");
      if (main) main.focus({ preventScroll: true });
    }
  }

  C1.renderRoute = renderRoute;

  /* ------------------------------------------------------------
     Navigation & scrolling helpers
     ------------------------------------------------------------ */
  function scrollToId(id) {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 86;
    window.scrollTo({ top: Math.max(0, top), behavior: C1.isReduced() ? "auto" : "smooth" });
  }

  function focusQuiz() {
    const checked = $(".quiz-question input:checked");
    const first = $(".quiz-question input");
    const target = checked || first;
    if (target) target.focus({ preventScroll: true });
  }

  function setSession(key) {
    if (!["45", "90", "120"].includes(key)) return;
    C1.ui.session = key;
    $$("[data-session]").forEach((btn) => {
      const active = btn.getAttribute("data-session") === key;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    const panel = document.getElementById("session-panel");
    if (panel) panel.innerHTML = C1.renderSessionPanel(key);
  }

  /* ------------------------------------------------------------
     Accordions
     ------------------------------------------------------------ */
  function toggleWeek(n) {
    const card = document.querySelector(`[data-week-card="${n}"]`);
    if (!card) return;
    const opening = !C1.ui.openWeeks.has(n);
    if (opening) C1.ui.openWeeks.add(n);
    else C1.ui.openWeeks.delete(n);
    card.classList.toggle("is-open", opening);
    const btn = card.querySelector(".week-head");
    const body = card.querySelector(".acc-body");
    if (btn) btn.setAttribute("aria-expanded", String(opening));
    if (body) {
      if (opening) body.removeAttribute("inert");
      else body.setAttribute("inert", "");
    }
  }

  function toggleClinic(key, target) {
    const card = document.querySelector(`[data-clinic-card="${key}"]`);
    if (!card) return;
    const opening = !C1.ui.openClinics.has(key);
    if (opening) C1.ui.openClinics.add(key);
    else C1.ui.openClinics.delete(key);
    card.classList.toggle("is-open", opening);
    const btn = card.querySelector(".acc-head");
    const body = target ? document.getElementById(target) : card.querySelector(".acc-body");
    if (btn) btn.setAttribute("aria-expanded", String(opening));
    if (body) {
      if (opening) body.removeAttribute("inert");
      else body.setAttribute("inert", "");
    }
  }

  /* ------------------------------------------------------------
     Diagnostic actions
     ------------------------------------------------------------ */
  function goQuiz(index) {
    if (state.diagnostic.submitted) return;
    state.diagnostic.current = C1.clamp(index, 0, 24);
    C1.save();
    C1.Diagnostic.renderTestArea();
    focusQuiz();
  }

  async function submitQuiz() {
    const answered = C1.Diagnostic.answeredCount();
    if (answered < 25) {
      const ok = await C1.askConfirm({
        title: "Проверить результат?",
        message: `Отвечено ${answered} из 25. Незаполненные вопросы будут засчитаны как неправильные.`,
        confirmLabel: "Проверить",
        danger: false
      });
      if (!ok) return;
    }
    state.diagnostic.submitted = true;
    C1.saveNow();
    C1.Diagnostic.renderTestArea();
    C1.initRings();
    C1.toast(`Результат: ${C1.Diagnostic.testScore()} из 25`, { icon: "spark" });
    C1.confetti(window.innerWidth / 2, 150, 24);
    scrollToId("part-b");
  }

  async function resetQuiz() {
    const ok = await C1.askConfirm({
      title: "Сбросить тест?",
      message: "Все ответы будут удалены. Остальные части диагностики останутся.",
      confirmLabel: "Сбросить ответы",
      danger: true
    });
    if (!ok) return;
    state.diagnostic.answers = Array(25).fill(null);
    state.diagnostic.submitted = false;
    state.diagnostic.current = 0;
    C1.saveNow();
    C1.Diagnostic.renderTestArea();
    C1.toast("Ответы теста сброшены", { icon: "rotate" });
    scrollToId("part-b");
  }

  function applyWpm() {
    const calc = state.diagnostic.wpmCalc;
    const words = Number(calc.words);
    const seconds = Number(calc.seconds);
    if (!words || !seconds) return;
    const wpm = Math.round((words / seconds) * 60);
    state.diagnostic.metrics.wpm = String(wpm);
    C1.saveNow();
    const input = document.querySelector('[data-bind="diagnostic.metrics.wpm"]');
    if (input) input.value = String(wpm);
    C1.Diagnostic.updateStartTable();
    C1.toast(`WPM: ${wpm}`, { icon: "check", duration: 1800 });
  }

  /* ------------------------------------------------------------
     Start date
     ------------------------------------------------------------ */
  function setStartDate(value, opts) {
    const o = opts || {};
    state.startDate = value || "";
    if (value && !state.diagnostic.startTable.date) state.diagnostic.startTable.date = value;
    C1.saveNow();
    C1.renderRoute({ preserveScroll: true });
    if (o.message) C1.toast(o.message, { icon: "flag" });
  }

  async function startToday() {
    setStartDate(C1.todayISO(), { message: "Старт зафиксирован. Неделя 1 пошла." });
  }

  async function clearStart() {
    const ok = await C1.askConfirm({
      title: "Очистить дату старта?",
      message: "Подсветка текущей недели и счётчик недель исчезнут. Задачи и записи останутся.",
      confirmLabel: "Очистить",
      danger: true
    });
    if (!ok) return;
    setStartDate("", { message: "Дата старта очищена" });
  }

  /* ------------------------------------------------------------
     Tracker helpers
     ------------------------------------------------------------ */
  function refreshTrackerStats() {
    $$("[data-filled-checkpoints]").forEach((el) => {
      el.textContent = `${C1.Tracker.filledCheckpoints()}/4`;
    });
    $$("[data-error-count]").forEach((el) => {
      el.textContent = String(C1.Tracker.errorCount());
    });
  }

  function bindValue(path, rawValue, input) {
    let value = rawValue;
    if (input && input.type === "checkbox") value = input.checked;

    if (path.startsWith("tracker.errors.")) {
      const rest = path.slice("tracker.errors.".length);
      const dot = rest.indexOf(".");
      if (dot > 0) {
        const id = rest.slice(0, dot);
        const field = rest.slice(dot + 1);
        const row = state.tracker.errors.find((e) => e.id === id);
        if (row) row[field] = value;
      }
    } else {
      C1.setPath(state, path, value);
    }

    C1.save();

    if (path.startsWith("diagnostic.metrics")) {
      C1.Diagnostic.updateStartTable();
    }
    if (path.startsWith("tracker.metrics") || path.startsWith("tracker.errors")) {
      refreshTrackerStats();
    }
  }

  /* ------------------------------------------------------------
     Event handlers
     ------------------------------------------------------------ */
  function handleTask(input) {
    const key = input.getAttribute("data-task");
    if (!key) return;
    const checked = input.checked;
    state.tasks[key] = checked;
    C1.saveNow();

    if (checked) {
      const label = input.closest(".task");
      if (label) {
        const rect = label.getBoundingClientRect();
        C1.confetti(rect.left + 12, rect.top + rect.height / 2, 9);
      }
      if (/^w\d+:/.test(key)) {
        const n = Number(key.slice(1, key.indexOf(":")));
        if (C1.weekDoneCount(n) >= C1.weekTotal()) {
          C1.confetti(window.innerWidth / 2, window.innerHeight * 0.3, 22);
          C1.toast(`Неделя ${n} закрыта. Это и есть прогресс.`, { icon: "spark" });
        }
      } else if (key.startsWith("clinic:")) {
        C1.toast("Клиника отработана", { icon: "check", duration: 1700 });
      } else if (key.startsWith("checkpoint:")) {
        C1.toast("Чекпоинт модуля выполнен", { icon: "spark" });
      }
    }

    C1.renderRoute({ preserveScroll: true });
    const restored = C1.$$("[data-task]").find((el) => el.getAttribute("data-task") === key);
    if (restored) restored.focus({ preventScroll: true });
  }

  function handleChange(event) {
    const t = event.target;

    if (t.matches("[data-task]")) {
      handleTask(t);
      return;
    }

    if (t.matches("[data-check]")) {
      const path = t.getAttribute("data-check");
      if (!path) return;
      C1.setPath(state, path, t.checked);
      C1.save();
      if (path.startsWith("diagnostic.baseline")) C1.Diagnostic.updateBaseline();
      return;
    }

    if (t.matches("[data-self-index]")) {
      const i = Number(t.getAttribute("data-self-index"));
      state.diagnostic.self[i] = Number(t.value);
      C1.save();
      C1.Diagnostic.updateSelfScore();
      return;
    }

    if (t.matches("[data-quiz-option]")) {
      if (state.diagnostic.submitted) return;
      state.diagnostic.answers[state.diagnostic.current] = Number(t.value);
      C1.save();
      C1.Diagnostic.updateQuizSelection();
      const spans = $$(".quiz-progress-line span");
      if (spans[1]) spans[1].textContent = `${C1.Diagnostic.answeredCount()} отвечено`;
      return;
    }

    if (t.matches("[data-rubric]")) {
      const kind = t.getAttribute("data-rubric");
      const i = Number(t.getAttribute("data-index"));
      if (kind !== "writing" && kind !== "speaking") return;
      state.diagnostic[kind][i] = Number(t.value);
      C1.save();
      if (kind === "writing") C1.Diagnostic.updateWritingScore();
      else C1.Diagnostic.updateSpeakingScore();
      return;
    }

    if (t.matches("[data-start-date]")) {
      setStartDate(t.value, { message: t.value ? "Дата старта обновлена" : "Дата старта очищена" });
      return;
    }

    if (t.matches("[data-habit-week]")) {
      const n = C1.clamp(Number(t.value) || 1, 1, 12);
      state.tracker.habitWeek = n;
      C1.ui.habitWeek = n;
      C1.save();
      C1.Tracker.renderHabits();
      return;
    }

    if (t.matches("[data-trainer-deck]")) {
      C1.Vocab.setDeck(t.value);
      return;
    }

    if (t.matches("[data-wpm-words]") || t.matches("[data-wpm-seconds]")) {
      if (t.matches("[data-wpm-words]")) state.diagnostic.wpmCalc.words = t.value;
      if (t.matches("[data-wpm-seconds]")) state.diagnostic.wpmCalc.seconds = t.value;
      C1.save();
      C1.Diagnostic.updateWpm();
      return;
    }

    if (t.matches("[data-bind]")) {
      bindValue(t.getAttribute("data-bind"), t.value, t);
    }
  }

  const renderResourcesDebounced = C1.debounce(() => C1.Resources.renderResourceGrid(), 170);

  function handleInput(event) {
    const t = event.target;

    if (t.matches("[data-resource-search]")) {
      C1.ui.resources.q = t.value;
      renderResourcesDebounced();
      return;
    }

    if (t.matches("[data-wpm-words]") || t.matches("[data-wpm-seconds]")) {
      if (t.matches("[data-wpm-words]")) state.diagnostic.wpmCalc.words = t.value;
      if (t.matches("[data-wpm-seconds]")) state.diagnostic.wpmCalc.seconds = t.value;
      C1.save();
      C1.Diagnostic.updateWpm();
      return;
    }

    if (t.matches("[data-bind]")) {
      bindValue(t.getAttribute("data-bind"), t.value, t);
    }
  }

  async function handleAction(action, el) {
    switch (action) {
      case "toggle-week":
        toggleWeek(Number(el.getAttribute("data-week")));
        break;
      case "toggle-acc":
        toggleClinic(el.getAttribute("data-clinic-key"), el.getAttribute("data-target"));
        break;
      case "quiz-goto":
        goQuiz(Number(el.getAttribute("data-q")));
        break;
      case "quiz-prev":
        goQuiz(state.diagnostic.current - 1);
        break;
      case "quiz-next":
        goQuiz(state.diagnostic.current + 1);
        break;
      case "submit-quiz":
        await submitQuiz();
        break;
      case "reset-quiz":
        await resetQuiz();
        break;
      case "start-today":
        await startToday();
        break;
      case "clear-start":
        await clearStart();
        break;
      case "save-start-table":
        C1.Diagnostic.saveStartTable();
        break;
      case "apply-wpm":
        applyWpm();
        break;
      case "flip-card":
        C1.Vocab.flipCard();
        break;
      case "trainer-know":
        C1.Vocab.advance(true);
        break;
      case "trainer-again":
        C1.Vocab.advance(false);
        break;
      case "trainer-reset":
        await C1.Vocab.resetDeck();
        break;
      case "add-error":
        C1.Tracker.addError();
        break;
      case "remove-error":
        C1.Tracker.removeError(el.getAttribute("data-id"));
        break;
      case "reset-tracker":
        await C1.Tracker.resetTracker();
        break;
      case "reset-resource-filters":
        C1.Resources.resetResourceFilters();
        break;
      default:
        break;
    }
  }

  /* ------------------------------------------------------------
     Global listeners
     ------------------------------------------------------------ */
  document.addEventListener("change", handleChange);
  document.addEventListener("input", handleInput);

  document.addEventListener("click", (event) => {
    // The skip link must move focus, not change the route hash to #main.
    const skipLink = event.target.closest(".skip-link");
    if (skipLink) {
      event.preventDefault();
      const main = document.getElementById("main");
      if (main) main.focus({ preventScroll: false });
      return;
    }

    // Links keep their default navigation, even inside an interactive card.
    if (event.target.closest("a")) return;

    const copyPrompt = event.target.closest("[data-copy-prompt]");
    if (copyPrompt) {
      const card = copyPrompt.closest(".prompt-card");
      const textEl = card ? card.querySelector(".prompt-text") : null;
      if (textEl) C1.copyText(textEl.textContent, copyPrompt);
      return;
    }

    const copyText = event.target.closest("[data-copy-text]");
    if (copyText) {
      C1.copyText(copyText.getAttribute("data-copy-text"), copyText);
      return;
    }

    const scrollBtn = event.target.closest("[data-scroll-to]");
    if (scrollBtn) {
      scrollToId(scrollBtn.getAttribute("data-scroll-to"));
      return;
    }

    const sessionBtn = event.target.closest("[data-session]");
    if (sessionBtn) {
      setSession(sessionBtn.getAttribute("data-session"));
      return;
    }

    const typeFilter = event.target.closest("[data-filter-type]");
    if (typeFilter) {
      C1.ui.resources.type = typeFilter.getAttribute("data-filter-type");
      C1.Resources.renderResourceGrid();
      return;
    }

    const levelFilter = event.target.closest("[data-filter-level]");
    if (levelFilter) {
      C1.ui.resources.level = levelFilter.getAttribute("data-filter-level");
      C1.Resources.renderResourceGrid();
      return;
    }

    const actionEl = event.target.closest("[data-action]");
    if (actionEl) {
      handleAction(actionEl.getAttribute("data-action"), actionEl);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const card = event.target.closest('[data-action="flip-card"]');
    if (!card) return;
    event.preventDefault();
    C1.Vocab.flipCard();
  });

  window.addEventListener("hashchange", () => {
    renderRoute({ focus: true });
  });

  /* ------------------------------------------------------------
     Boot
     ------------------------------------------------------------ */
  function boot() {
    C1.initHeader();
    renderRoute({ initial: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();

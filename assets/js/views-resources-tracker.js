/* ============================================================
   C1 Language Lab — resources + tracker views
   ============================================================ */
(function () {
  "use strict";

  const C1 = window.C1;
  const D = window.C1DATA;
  const { esc, md, icon, sectionHead, renderTable, checkBox } = C1;
  const state = C1.state;
  window.C1Views = window.C1Views || {};

  /* ------------------------------------------------------------
     RESOURCES
     ------------------------------------------------------------ */
  const R = D.RESOURCE_META;

  function filteredResources() {
    const f = C1.ui.resources;
    const q = f.q.trim().toLowerCase();
    return D.RESOURCES.filter((r) => {
      if (f.type !== "all" && r.type !== f.type) return false;
      if (f.level !== "all" && r.level !== f.level && r.level !== "любой") return false;
      if (q && !(`${r.title} ${r.note}`.toLowerCase().includes(q))) return false;
      return true;
    });
  }

  function typeIcon(type) {
    return { podcast: "headphones", video: "play", reading: "book", tool: "grid", people: "compass", grammar: "layers", exam: "flag" }[type] || "book";
  }

  function resourceCard(r) {
    return `<article class="resource-card">
      <div class="resource-top">
        <span class="resource-type">${icon(typeIcon(r.type))}${esc(R.typeLabels[r.type] || r.type)}</span>
        <span class="level-tag">${esc(r.level)}</span>
      </div>
      <h3>${esc(r.title)}</h3>
      <p>${esc(r.note)}</p>
      ${r.url ? `<a class="resource-link" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">Открыть ${icon("external")}</a>` : `<span class="resource-nolink">Ссылку ищите по названию</span>`}
    </article>`;
  }

  function renderResourceGrid() {
    const list = filteredResources();
    const grid = document.getElementById("resource-grid");
    const count = document.getElementById("resource-count");
    if (count) count.textContent = `${list.length} ${C1.pluralRu(list.length, "материал", "материала", "материалов")}`;
    if (grid) {
      grid.innerHTML = list.length
        ? list.map(resourceCard).join("")
        : `<div class="empty-state"><span class="empty-icon">${icon("search")}</span><h3>Ничего не найдено</h3><p>Сбросьте фильтры или измените запрос.</p><button type="button" class="btn btn-ghost btn-sm" data-action="reset-resource-filters">Сбросить фильтры</button></div>`;
    }
    syncResourceChips();
  }

  function syncResourceChips() {
    C1.$$("[data-filter-type]").forEach((el) => {
      const active = el.getAttribute("data-filter-type") === C1.ui.resources.type;
      el.classList.toggle("is-active", active);
      el.setAttribute("aria-pressed", String(active));
    });
    C1.$$("[data-filter-level]").forEach((el) => {
      const active = el.getAttribute("data-filter-level") === C1.ui.resources.level;
      el.classList.toggle("is-active", active);
      el.setAttribute("aria-pressed", String(active));
    });
  }

  function resetResourceFilters() {
    C1.ui.resources = { type: "all", level: "all", q: "" };
    const input = document.querySelector("[data-resource-search]");
    if (input) input.value = "";
    renderResourceGrid();
  }

  window.C1Views.resources = function () {
    return `
    <section class="page-head">
      <div class="eyebrow reveal"><span class="eyebrow-num">05</span><span class="eyebrow-rule"></span><span>Ресурсы</span></div>
      <div class="page-head-grid">
        <h1 class="reveal">Меньше выбора.<br>Больше <em>практики</em>.</h1>
        <p class="lead reveal">${esc(R.intro.rule)} Один подкаст и одно издание хотя бы 3–4 недели.</p>
      </div>
    </section>

    <section class="section-sm">
      <div class="resource-controls panel reveal">
        <div class="filter-row">
          <span class="mini-label">Тип</span>
          <div class="chip-row">
            ${R.types
              .map((t) => `<button type="button" class="filter-chip ${C1.ui.resources.type === t.id ? "is-active" : ""}" data-filter-type="${t.id}" aria-pressed="${C1.ui.resources.type === t.id}">${esc(t.label)}</button>`)
              .join("")}
          </div>
        </div>
        <div class="filter-row">
          <span class="mini-label">Уровень</span>
          <div class="chip-row">
            ${R.levels
              .map((l) => `<button type="button" class="filter-chip ${C1.ui.resources.level === l.id ? "is-active" : ""}" data-filter-level="${l.id}" aria-pressed="${C1.ui.resources.level === l.id}">${esc(l.label)}</button>`)
              .join("")}
          </div>
        </div>
        <div class="filter-row filter-search">
          <label class="field field-search">
            <span class="field-label">Поиск</span>
            <span class="search-wrap">${icon("search")}<input type="search" data-resource-search value="${esc(C1.ui.resources.q)}" placeholder="Guardian, TED, Anki…" aria-label="Поиск по ресурсам"></span>
          </label>
          <span class="resource-count mono" id="resource-count">${filteredResources().length} ${C1.pluralRu(filteredResources().length, "материал", "материала", "материалов")}</span>
        </div>
        <p class="small muted">Инструменты и люди с уровнем «любой» остаются в выдаче при любом фильтре. Книги без ссылок ищите по названию.</p>
      </div>
    </section>

    <section class="section-sm">
      <div class="resource-grid" id="resource-grid">${filteredResources().map(resourceCard).join("")}</div>
    </section>

    <section class="section">
      ${sectionHead("01", "Выбор", "Как выбирать материал", "Понимание 90–95%: с трудом, но без постоянных остановок. Тема интересна вам, а не «полезна по мнению интернета».")}
      <div class="split-grid">
        <div class="panel reveal">
          <ol class="rich-steps">${R.intro.how.map((h) => `<li>${esc(h)}</li>`).join("")}</ol>
          <div class="note"><span class="mini-label">Проверка</span><p>${esc(R.intro.check)}</p></div>
        </div>
        <div class="panel reveal">
          <div class="panel-head"><div><span class="mini-label">Как потреблять</span><h3>Три прохода</h3></div>${icon("compass", "panel-icon")}</div>
          <div class="consume-list">
            <div><span class="mono">Listen</span><p>${esc(R.howTo.listen)}</p></div>
            <div><span class="mono">Watch</span><p>${esc(R.howTo.watch)}</p></div>
            <div><span class="mono">Read</span><p>${esc(R.howTo.read)}</p></div>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      ${sectionHead("02", "Ротация", "Что менять, а что держать", "Не меняйте источники каждую неделю. Привыкание к стилю и голосу — часть тренировки.")}
      <div class="split-grid">
        <div class="panel reveal">
          ${renderTable(["Недели", "Фокус", "Пример набора"], R.rotation)}
        </div>
        <div class="panel reveal">
          <div class="panel-head"><div><span class="mini-label">Чего избегать</span><h3>Четыре ловушки</h3></div>${icon("alert", "panel-icon")}</div>
          <ul class="rule-list">${R.avoid.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>
          <div class="note">
            <span class="mini-label">Правило</span>
            <p>Одновременно — 2 подкаста, 2 издания и 1 сериал. Больше — это уже коллекция, а не практика.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      ${sectionHead("03", "Минимум", "Если всё остальное исчезнет", "Шесть пунктов, которых достаточно для всего курса.")}
      <div class="minimal-panel reveal">
        <ol class="minimal-list">${R.minimal.map((m) => `<li>${md(m)}</li>`).join("")}</ol>
        <p class="minimal-note">${esc(R.minimalNote)}</p>
      </div>
    </section>`;
  };

  /* ------------------------------------------------------------
     TRACKER
     ------------------------------------------------------------ */
  const T = D.TRACKER;
  const DAY_KEYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];

  function filledCheckpoints() {
    return T.checkpoints.filter((cp) => {
      const key = cp.toLowerCase();
      return Object.values(state.tracker.metrics[key] || {}).some((v) => String(v).trim() !== "");
    }).length;
  }

  function errorCount() {
    return state.tracker.errors.filter((e) => e.mine || e.correct || e.rule).length;
  }

  function renderHabits() {
    const week = state.tracker.habitWeek;
    const grid = document.getElementById("habit-grid");
    if (!grid) return;
    const data = state.tracker.habits[week];
    grid.innerHTML = `<div class="table-wrap"><table class="rich-table habit-table">
      <thead><tr><th scope="col">День</th>${T.habitColumns.map((c) => `<th scope="col">${esc(c.label)}</th>`).join("")}</tr></thead>
      <tbody>
        ${T.habitDays
          .map(
            (day, i) => `<tr><th scope="row">${esc(day)}</th>${T.habitColumns
              .map(
                (c) => `<td><input type="text" data-bind="tracker.habits.${week}.${DAY_KEYS[i]}.${c.key}" value="${esc(data[DAY_KEYS[i]][c.key] || "")}" placeholder="✓ / мин" aria-label="${esc(day)}, ${esc(c.label)}"></td>`
              )
              .join("")}</tr>`
          )
          .join("")}
      </tbody>
    </table></div>`;
  }

  function renderErrors() {
    const wrap = document.getElementById("error-table-wrap");
    if (!wrap) return;
    wrap.innerHTML = `<div class="table-wrap"><table class="rich-table error-table">
      <thead><tr><th scope="col">Дата</th><th scope="col">Моя версия</th><th scope="col">Правильная версия</th><th scope="col">Категория</th><th scope="col">Правило / фикс</th><th scope="col">Повторить</th><th scope="col"><span class="sr-only">Удалить</span></th></tr></thead>
      <tbody>
        ${state.tracker.errors
          .map(
            (e) => `<tr data-error-id="${esc(e.id)}">
              <td><input type="text" data-bind="tracker.errors.${esc(e.id)}.date" value="${esc(e.date)}" placeholder="W1" aria-label="Дата"></td>
              <td><input type="text" data-bind="tracker.errors.${esc(e.id)}.mine" value="${esc(e.mine)}" placeholder="I am agree" aria-label="Моя версия"></td>
              <td><input type="text" data-bind="tracker.errors.${esc(e.id)}.correct" value="${esc(e.correct)}" placeholder="I agree" aria-label="Правильная версия"></td>
              <td><select data-bind="tracker.errors.${esc(e.id)}.category" aria-label="Категория">${T.errorCategories.map((c) => `<option value="${esc(c)}" ${e.category === c ? "selected" : ""}>${esc(c)}</option>`).join("")}</select></td>
              <td><input type="text" data-bind="tracker.errors.${esc(e.id)}.rule" value="${esc(e.rule)}" placeholder="agree — глагол" aria-label="Правило"></td>
              <td><input type="text" data-bind="tracker.errors.${esc(e.id)}.repeat" value="${esc(e.repeat)}" placeholder="1–3–7" aria-label="Повторить"></td>
              <td><button type="button" class="icon-btn danger" data-action="remove-error" data-id="${esc(e.id)}" aria-label="Удалить строку">${icon("close")}</button></td>
            </tr>`
          )
          .join("")}
      </tbody>
    </table></div>
    <div class="error-table-actions">
      <button type="button" class="btn btn-ghost btn-sm" data-action="add-error">${icon("plus")} Добавить строку</button>
      <span class="small muted">${errorCount()} ${C1.pluralRu(errorCount(), "ошибка", "ошибки", "ошибок")} в логе</span>
    </div>`;
  }

  function addError() {
    const row = { id: `err-${Date.now()}`, date: "", mine: "", correct: "", category: "grammar", rule: "", repeat: "" };
    state.tracker.errors.push(row);
    C1.save();
    renderErrors();
    const el = document.querySelector(`[data-error-id="${row.id}"] input`);
    if (el) el.focus();
    C1.toast("Строка добавлена", { duration: 1800 });
  }

  function removeError(id) {
    state.tracker.errors = state.tracker.errors.filter((e) => e.id !== id);
    if (!state.tracker.errors.length) {
      state.tracker.errors.push({ id: `err-${Date.now()}`, date: "", mine: "", correct: "", category: "grammar", rule: "", repeat: "" });
    }
    C1.save();
    renderErrors();
    C1.toast("Строка удалена", { duration: 1600 });
  }

  async function resetTracker() {
    const ok = await C1.askConfirm({
      title: "Сбросить данные трекера?",
      message:
        "Будут удалены weekly log, дневная привычка, error log, метрики чекпоинтов, рефлексии, план после курса и контракт. Диагностика, дата старта и отметки задач останутся.",
      confirmLabel: "Сбросить трекер",
      danger: true
    });
    if (!ok) return;
    C1.resetTrackerData();
    C1.toast("Данные трекера сброшены", { icon: "rotate" });
    window.location.hash = "#/tracker";
    C1.renderRoute();
  }

  window.C1Views.tracker = function () {
    const cw = C1.currentWeek();
    const done = C1.overallDone();
    const total = C1.overallTotal();
    const progress = C1.pct(done, total);
    const week = state.tracker.habitWeek;

    return `
    <section class="page-head">
      <div class="eyebrow reveal"><span class="eyebrow-num">06</span><span class="eyebrow-rule"></span><span>Трекер</span></div>
      <div class="page-head-grid">
        <h1 class="reveal">Не отчёт.<br><em>Инструмент</em>.</h1>
        <p class="lead reveal">${esc(T.intro)} Если таблица стала источником стыда, упростите её до одной строки в день: что сделал и что заметил.</p>
      </div>
    </section>

    <section class="section-sm">
      <div class="tracker-stats">
        <div class="tracker-stat reveal"><span class="mini-label">Сейчас</span><strong>${cw ? `W${C1.pad2(cw)}` : "—"}</strong><span class="small muted">${state.startDate ? esc(C1.formatRuDate(state.startDate)) : "старт не зафиксирован"}</span></div>
        <div class="tracker-stat reveal"><span class="mini-label">Задачи</span><strong>${progress}%</strong><span class="small muted">${done} из ${total}</span></div>
        <div class="tracker-stat reveal"><span class="mini-label">Чекпоинты</span><strong data-filled-checkpoints>${filledCheckpoints()}/4</strong><span class="small muted">таблицы заполнены</span></div>
        <div class="tracker-stat reveal"><span class="mini-label">Error log</span><strong data-error-count>${errorCount()}</strong><span class="small muted">записей</span></div>
      </div>
    </section>

    <section class="section-sm">
      <div class="panel contract reveal">
        <div class="contract-grid">
          <div>
            <span class="mini-label">Контракт с собой</span>
            <h2>Я обязуюсь:</h2>
            <ul class="rule-list">${T.contract.items.map((i) => `<li>${md(i)}</li>`).join("")}</ul>
          </div>
          <div class="contract-fields">
            <label class="field"><span class="field-label">${esc(T.contract.start)}</span><input type="date" data-start-date value="${esc(state.startDate)}"></label>
            <label class="field"><span class="field-label">${esc(T.contract.signature)}</span><input type="text" data-bind="tracker.contract.signature" value="${esc(state.tracker.contract.signature)}" placeholder="Ваше имя"></label>
            <label class="field"><span class="field-label">${esc(T.contract.why)}</span><textarea rows="3" data-bind="tracker.contract.why" placeholder="Зачем вам C1?">${esc(state.tracker.contract.why)}</textarea></label>
            <span class="small muted">${cw ? `Сейчас идёт неделя ${cw}.` : "Поставьте дату старта — и трекер начнёт считать недели."}</span>
          </div>
        </div>
      </div>
    </section>

    <section class="section" id="tracker-weekly">
      ${sectionHead("01", "Weekly log", "Неделя за неделей", "Заполняйте вручную. Главное — не идеальность, а регулярность.")}
      <div class="panel reveal">
        <div class="table-wrap">
          <table class="rich-table weekly-table">
            <thead><tr><th scope="col">W</th>${T.weeklyColumns.map((c) => `<th scope="col">${esc(c.label)}</th>`).join("")}</tr></thead>
            <tbody>
              ${Array.from({ length: 12 }, (_, i) => i + 1)
                .map(
                  (n) => `<tr><th scope="row">${C1.pad2(n)}</th>${T.weeklyColumns
                    .map(
                      (c) => `<td><input type="${c.type === "number" ? "number" : "text"}" ${c.type === "number" ? 'inputmode="numeric" min="0"' : ""} data-bind="tracker.weekly.${n}.${c.key}" value="${esc(state.tracker.weekly[n][c.key] || "")}" placeholder="${esc(c.placeholder)}" aria-label="Неделя ${n}, ${esc(c.label)}"></td>`
                    )
                    .join("")}</tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
        <div class="table-notes">${T.weeklyNotes.map((n) => `<span>${esc(n)}</span>`).join("")}</div>
      </div>
    </section>

    <section class="section" id="tracker-habits">
      ${sectionHead("02", "Дневная привычка", "Ставьте ✓ или время в минутах", "Минимальная версия провального дня: 10 минут Anki + 2 минуты записи речи.")}
      <div class="panel reveal">
        <div class="panel-head">
          <div><span class="mini-label">Неделя</span><h3>Дневная сетка</h3></div>
          <label class="field field-inline"><span class="field-label">Показать неделю</span><select data-habit-week>${Array.from({ length: 12 }, (_, i) => `<option value="${i + 1}" ${week === i + 1 ? "selected" : ""}>W${C1.pad2(i + 1)}</option>`).join("")}</select></label>
        </div>
        <div id="habit-grid"></div>
        <p class="small muted">${md(T.habitNote)}</p>
      </div>
    </section>

    <section class="section" id="tracker-errors">
      ${sectionHead("03", "Error log", "Ошибки, которые повторяются", "Раз в неделю выберите 1–2 повторяющиеся ошибки. Остальное — шум.")}
      <div class="panel reveal">
        <div id="error-table-wrap"></div>
        <p class="small muted">${md(T.errorNote)}</p>
      </div>
    </section>

    <section class="section" id="tracker-metrics">
      ${sectionHead("04", "Checkpoint metrics", "Одни и те же замеры", "W0 → W4 → W8 → W12. Сравнивайте метрики, а не ощущения.")}
      <div class="panel reveal">
        <div class="table-wrap">
          <table class="rich-table metric-table checkpoint-table">
            <thead><tr><th scope="col">Метрика</th>${T.checkpoints.map((c) => `<th scope="col">${esc(c)}</th>`).join("")}</tr></thead>
            <tbody>
              ${T.metrics
                .map(
                  (m) => `<tr><th scope="row">${esc(m.label)}</th>${T.checkpoints
                    .map(
                      (cp) => `<td><input type="text" inputmode="decimal" data-bind="tracker.metrics.${cp.toLowerCase()}.${m.key}" value="${esc(state.tracker.metrics[cp.toLowerCase()][m.key] || "")}" aria-label="${esc(m.label)}, ${esc(cp)}" placeholder="—"></td>`
                    )
                    .join("")}</tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
        <div class="metric-notes">
          <p><span class="mono">WPM</span>${esc(T.wpmNote)}</p>
          <p><span class="mono">Fillers</span>${esc(T.fillersNote)}</p>
        </div>
      </div>
    </section>

    <section class="section" id="tracker-reflection">
      ${sectionHead("05", "Рефлексия", "Раз в месяц — 6–8 предложений", "Не «вроде норм», а конкретно: что могу, чего не могу, что меняю.")}
      <div class="reflection-grid">
        <div class="panel reveal">
          <div class="panel-head"><div><span class="mini-label">Вопросы</span><h3>Месячная рефлексия</h3></div>${icon("pen", "panel-icon")}</div>
          <p class="small muted">${esc(T.monthlyMeta)}</p>
          <ol class="rich-steps">${T.monthlyPrompts.map((p) => `<li>${esc(p)}</li>`).join("")}</ol>
        </div>
        <div class="reflection-months">
          ${[1, 2, 3]
            .map(
              (n) => `<label class="panel reflection-month reveal"><span class="mini-label">Месяц ${n}</span><textarea rows="7" data-bind="tracker.reflections.${n}" placeholder="6–8 предложений…">${esc(state.tracker.reflections[n] || "")}</textarea></label>`
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="section" id="tracker-final">
      ${sectionHead("06", "Финал", "Рефлексия W12", "300 слов. Что изменилось, что осталось, что делать следующие три месяца.")}
      <div class="split-grid">
        <div class="panel reveal">
          <blockquote class="prompt-quote">${esc(T.finalPrompt)}</blockquote>
          <label class="field"><span class="field-label">Финальная рефлексия · 300 слов</span><textarea rows="12" data-bind="tracker.finalReflection" placeholder="What has changed…">${esc(state.tracker.finalReflection)}</textarea></label>
        </div>
        <div class="panel reveal">
          <div class="panel-head"><div><span class="mini-label">Дополнительно</span><h3>Сравните</h3></div>${icon("layers", "panel-icon")}</div>
          <div class="task-list">${T.finalExtras.map((e, i) => checkBox(`tracker.finalChecks.${i}`, e)).join("")}</div>
          <p class="small muted">Сравните первую и последнюю запись, первое и последнее эссе. Назовите 10 чанков, которые теперь используете автоматически.</p>
        </div>
      </div>
    </section>

    <section class="section" id="tracker-plan">
      ${sectionHead("07", "После курса", "План на три месяца", "Реальный проект держит мотивацию лучше любого учебника.")}
      <div class="panel reveal">
        <div class="table-wrap">
          <table class="rich-table plan-table">
            <thead><tr><th scope="col">Месяц</th>${T.planColumns.map((c) => `<th scope="col">${esc(c.label)}</th>`).join("")}</tr></thead>
            <tbody>
              ${T.plan
                .map(
                  (p) => `<tr><th scope="row">${esc(p.label)}</th>${T.planColumns
                    .map(
                      (c) => `<td><input type="text" data-bind="tracker.plan.${p.n}.${c.key}" value="${esc(state.tracker.plan[p.n][c.key] || "")}" placeholder="${c.key === "project" ? "проект" : "—"}" aria-label="${esc(p.label)}, ${esc(c.label)}"></td>`
                    )
                    .join("")}</tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
        <p class="small muted">${esc(T.projectIdeas)}</p>
      </div>
    </section>

    <section class="section-sm">
      <div class="reminder-panel reveal">
        <div class="reminder-icon">${icon("spark")}</div>
        <p>${md(T.reminder)}</p>
      </div>
      <div class="tracker-footer-actions reveal">
        <button type="button" class="btn btn-danger-ghost" data-action="reset-tracker">${icon("rotate")} Сбросить данные трекера</button>
        <span class="small muted">Сброс требует подтверждения. Диагностика и задачи курса не удаляются.</span>
      </div>
    </section>`;
  };

  C1.Resources = { renderResourceGrid, syncResourceChips, resetResourceFilters, filteredResources };
  C1.Tracker = { renderHabits, renderErrors, addError, removeError, resetTracker, filledCheckpoints, errorCount };
})();

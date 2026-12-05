/* ============================================================
   C1 Language Lab — home, program, module views
   ============================================================ */
(function () {
  "use strict";

  const C1 = window.C1;
  const D = window.C1DATA;
  const { esc, md, icon, sectionHead, renderTable, renderModuleCard, renderWeekCard, renderClinic, renderRing } = C1;
  window.C1Views = window.C1Views || {};

  const floatingWords = [
    ["arguably", "pos-1"],
    ["that said", "pos-2"],
    ["mounting evidence", "pos-3"],
    ["under discussion", "pos-4"],
    ["the jury is still out", "pos-5"],
    ["strike a balance", "pos-6"]
  ];

  function renderSessionPanel(key) {
    const base = D.COURSE.session90;
    if (key === "45") {
      const items = [
        { time: "10 мин", title: "Review", text: "Anki + error log." },
        { time: "20 мин", title: "Input", text: "Один источник, 8–10 чанков." },
        { time: "10 мин", title: "Language clinic", text: "Один дрилл модуля." },
        { time: "5 мин", title: "Output / log", text: "Абзац, запись или 5 предложений с чанками." }
      ];
      return `<ol class="session-list">${items
        .map((i) => `<li><span class="session-time mono">${esc(i.time)}</span><div><strong>${esc(i.title)}</strong><p>${md(i.text)}</p></div></li>`)
        .join("")}</ol>
        <p class="small muted">Минимальная рабочая версия. Цепочка важнее объёма.</p>`;
    }
    if (key === "120") {
      const items = base.concat([
        { time: "30 мин", title: "Extensive input", text: "Сериал или подкаст для удовольствия, без разбора." },
        { time: "10 мин", title: "Shadowing", text: "60–90 секунд с транскриптом, одна черта за раз." }
      ]);
      return `<ol class="session-list">${items
        .map((i) => `<li><span class="session-time mono">${esc(i.time)}</span><div><strong>${esc(i.title)}</strong><p>${md(i.text)}</p></div></li>`)
        .join("")}</ol>
        <p class="small muted">Добавляйте только если есть ресурс. Не геройствуйте.</p>`;
    }
    return `<ol class="session-list">${base
      .map((i) => `<li><span class="session-time mono">${esc(i.time)}</span><div><strong>${esc(i.title)}</strong><p>${md(i.text)}</p></div></li>`)
      .join("")}</ol>
      <p class="small muted">Полная сессия, описанная в плане. 80% выполнения — норма.</p>`;
  }
  C1.renderSessionPanel = renderSessionPanel;

  function sessionSwitcher() {
    const versions = ["45", "90", "120"];
    return `<div class="panel session-card reveal">
      <div class="panel-head">
        <div><span class="mini-label">Стандартная сессия</span><h3>Сколько у вас времени?</h3></div>
        <div class="seg-tabs" role="group" aria-label="Длительность сессии">
          ${versions
            .map((v) => `<button type="button" class="seg-tab ${C1.ui.session === v ? "is-active" : ""}" data-session="${v}" aria-pressed="${C1.ui.session === v}">${esc(D.COURSE.timeVersions[v].label)}</button>`)
            .join("")}
        </div>
      </div>
      <div id="session-panel" aria-live="polite">${renderSessionPanel(C1.ui.session)}</div>
    </div>`;
  }

  /* ------------------------------------------------------------
     HOME
     ------------------------------------------------------------ */
  window.C1Views.home = function () {
    const cw = C1.currentWeek();
    const startLabel = stateDateLabel();
    const done = C1.overallDone();
    const total = C1.overallTotal();
    const progress = C1.pct(done, total);

    return `
    <section class="hero">
      <div class="hero-ambient" aria-hidden="true"></div>
      <div class="hero-grid">
        <div class="hero-copy">
          <div class="eyebrow hero-eyebrow reveal">
            <span class="eyebrow-num">C1</span><span class="eyebrow-rule"></span>
            <span>Deep Course · 12 недель · 4 модуля</span>
          </div>
          <h1 class="hero-title">
            <span class="line"><span>Английский,</span></span>
            <span class="line"><span>который <em>звучит</em></span></span>
            <span class="line"><span>как вы.</span></span>
          </h1>
          <p class="hero-sub reveal">${esc(D.COURSE.promise)}</p>
          <div class="hero-cta reveal">
            <a class="btn btn-primary" href="#/diagnostic">Пройти диагностику ${icon("arrow")}</a>
            <a class="btn btn-ghost" href="#/program">Смотреть программу ${icon("arrowUpRight")}</a>
          </div>
          <div class="hero-meta reveal">
            ${
              cw
                ? `<span class="pill pill-acid">сейчас · неделя ${cw}</span><span class="small muted">старт ${esc(startLabel)}</span><a class="text-link" href="#/program">продолжить ${icon("arrow")}</a>`
                : `<span class="small muted">Старт сегодня · 45–60 минут на диагностику</span><span class="dot-sep"></span><span class="small muted">Прогресс хранится в этом браузере</span>`
            }
          </div>
          ${cw ? `<div class="hero-progress reveal"><span class="mono">${progress}% пройдено</span><span class="bar"><i style="transform:scaleX(${progress / 100})"></i></span></div>` : ""}
        </div>

        <div class="hero-visual reveal">
          <div class="specimen" data-specimen>
            <div class="specimen-top"><span class="mono">Specimen / 01</span><span class="mono">EN → RU</span></div>
            <div class="specimen-body">
              <div class="specimen-word" data-cycle-word>the exact word</div>
              <div class="specimen-ru" data-cycle-ru>точное слово</div>
            </div>
            <div class="specimen-wave" aria-hidden="true">
              ${Array.from({ length: 26 }, (_, i) => `<i style="--i:${i}"></i>`).join("")}
            </div>
            <div class="specimen-bottom">
              <span class="mono" data-cycle-meta>Precision · W01–03</span>
              <span class="specimen-dot"></span>
              <span class="mono">12 weeks</span>
            </div>
          </div>
          <div class="float-words" aria-hidden="true">
            ${floatingWords.map(([w, cls]) => `<span class="float-word ${cls}">${esc(w)}</span>`).join("")}
          </div>
        </div>
      </div>

      <div class="hero-stats reveal">
        ${D.COURSE.stats
          .map(
            (s) => `<div class="stat"><div class="stat-value"><span data-count="${s.value}">0</span><span>${esc(s.suffix)}</span></div><div class="stat-label">${esc(s.label)}</div></div>`
          )
          .join("")}
      </div>
    </section>

    <div class="marquee" aria-hidden="true">
      <div class="marquee-track">
        ${[0, 1].map(() => `<span>Precision — точность</span><span class="marquee-dot"></span><span>Argument — аргумент</span><span class="marquee-dot"></span><span>Nuance — нюанс</span><span class="marquee-dot"></span><span>Mastery — мастерство</span><span class="marquee-dot"></span><span>12 недель · 4 модуля · 60–90 минут</span><span class="marquee-dot"></span>`).join("")}
      </div>
    </div>

    <section class="section" id="manifesto">
      ${sectionHead(
        "01",
        "Манифест",
        "Это не сборник упражнений. Это <em>петля</em>.",
        `${esc(D.COURSE.audience)} Вход → замечание языка → тренировка → аутпут → обратная связь → повтор.`
      )}
      <div class="principles-grid">
        ${D.COURSE.principles
          .map(
            (p, i) => `<article class="principle reveal" style="--d:${i * 55}ms">
              <span class="principle-num">${esc(p.n)}</span>
              <h3>${esc(p.title)}</h3>
              <p>${esc(p.text)}</p>
            </article>`
          )
          .join("")}
      </div>
    </section>

    <section class="section outcomes-section">
      <div class="outcomes-grid">
        <div class="outcomes-copy">
          ${sectionHead("02", "Результат", "Что будет уметь к концу", "Не «сдать тест», а свободно, точно и уместно пользоваться английским.")}
          <ul class="outcome-list">
            ${D.COURSE.outcomes.map((o) => `<li class="reveal">${icon("check")}<span>${esc(o)}</span></li>`).join("")}
          </ul>
        </div>
        <aside class="outcome-aside reveal">
          <span class="mini-label">Личный банк языка</span>
          <div class="outcome-big"><span data-count="450">0</span><span>–700</span></div>
          <p class="outcome-caption">живых коллокаций и конструкций</p>
          <div class="outcome-rule"></div>
          <div class="outcome-big is-small"><span data-count="180">0</span><span>–220</span></div>
          <p class="outcome-caption">в активном использовании</p>
          <p class="outcome-note">Не «знаю слова», а «могу собрать нужную фразу в нужный момент».</p>
          <div class="outcome-ticks" aria-hidden="true">
            ${Array.from({ length: 21 }, (_, i) => `<i class="${i < 12 ? "is-on" : ""}"></i>`).join("")}
          </div>
        </aside>
      </div>
    </section>

    <section class="section" id="modules-preview">
      ${sectionHead(
        "03",
        "Программа",
        "Четыре модуля. Одна траектория.",
        "Precision → Argument → Nuance → Mastery. Каждый модуль — 3 недели, 4 language clinics и один чекпоинт."
      )}
      <div class="modules-grid">
        ${D.MODULES.map((m) => renderModuleCard(m, { compact: true })).join("")}
      </div>
      <div class="section-tail reveal">
        <a class="text-link" href="#/program">Открыть полную программу и таймлайн ${icon("arrow")}</a>
      </div>
    </section>

    <section class="section method-section">
      ${sectionHead(
        "04",
        "Метод",
        "Шесть шагов, которые повторяются каждый день.",
        "Не «подумал по-английски», а сказал или написал — и переслушал. Петля важнее объёма."
      )}
      <div class="loop-grid reveal">
        ${[
          ["01", "Вход", "Input", "На пределе, но не за пределом."],
          ["02", "Замечание", "Notice", "Что именно прозвучало не так?"],
          ["03", "Тренировка", "Drill", "10 трансформаций + 5 своих."],
          ["04", "Аутпут", "Output", "Таймер, запись, дедлайн."],
          ["05", "Обратная связь", "Feedback", "Ошибка → лог → правило."],
          ["06", "Повтор", "Review", "1–3–7–21 день."]
        ]
          .map(
            (s, i) => `<div class="loop-step" style="--d:${i * 50}ms">
              <span class="loop-num">${s[0]}</span>
              <strong>${s[1]}</strong>
              <span class="loop-en mono">${s[2]}</span>
              <p>${s[3]}</p>
            </div>`
          )
          .join("")}
      </div>

      <div class="method-grid">
        <div class="panel reveal">
          <div class="panel-head"><div><span class="mini-label">Недельный ритм</span><h3>Три типа дней + отдых</h3></div>${icon("layers", "panel-icon")}</div>
          ${renderTable(
            ["День", "Фокус", "Что делать"],
            D.COURSE.weeklyRhythm.map((r) => [r.day, r.focus, r.what])
          )}
          <p class="small muted">«Rest» — не пассивное зависание в ленте. Это английский, который тебе просто интересен. Если хочется полного отдыха — отдыхай, курс не сломается.</p>
        </div>
        ${sessionSwitcher()}
      </div>
    </section>

    <section class="section" id="diagnostic-cta">
      <div class="diag-banner reveal">
        <div class="diag-badge">
          <span class="mono">W0</span>
          <strong>25</strong>
          <span class="mono">вопросов</span>
        </div>
        <div class="diag-copy">
          <div class="eyebrow"><span class="eyebrow-rule"></span><span>Стартовая точка</span></div>
          <h2>Начните с точки, а не с ощущения.</h2>
          <p>Диагностика фиксирует W0: 10 утверждений самооценки, языковой тест, письмо, речь и baseline listening/reading. К этим же замерам мы вернёмся на W4, W8 и W12.</p>
          <div class="diag-meta">
            <span>${icon("clock")} 60–75 минут</span>
            <span>${icon("target")} 25 вопросов · 20 минут</span>
            <span>${icon("pen")} письмо + рубрики</span>
          </div>
        </div>
        <div class="diag-action">
          <a class="btn btn-primary" href="#/diagnostic">Начать диагностику ${icon("arrow")}</a>
          <span class="small muted">Без словаря и AI. Сохраняется автоматически.</span>
        </div>
      </div>
    </section>

    <section class="section" id="quick-start">
      ${sectionHead("05", "Старт", "Сегодня, 45–60 минут.", "Пять шагов, которые запускают курс. Не нужно готовиться — нужно начать.")}
      <div class="split-grid">
        <div class="panel reveal">
          <div class="panel-head"><div><span class="mini-label">Быстрый старт</span><h3>Что сделать сегодня</h3></div>${icon("flag", "panel-icon")}</div>
          <ol class="rich-steps">${D.COURSE.quickStart.map((s) => `<li>${md(s)}</li>`).join("")}</ol>
        </div>
        <div class="panel reveal">
          <div class="panel-head"><div><span class="mini-label">Правила игры</span><h3>Чтобы дойти до W12</h3></div>${icon("compass", "panel-icon")}</div>
          <ul class="rule-list">${D.COURSE.rules.map((r) => `<li>${md(r)}</li>`).join("")}</ul>
        </div>
      </div>
    </section>

    <section class="quote-band reveal">
      <p>«Английский не учится, он используется.»</p>
      <span class="mono">Правило игры · 04</span>
    </section>`;
  };

  function stateDateLabel() {
    return C1.state.startDate ? C1.formatRuDate(C1.state.startDate) : "";
  }

  /* ------------------------------------------------------------
     PROGRAM
     ------------------------------------------------------------ */
  window.C1Views.program = function () {
    const cw = C1.currentWeek();
    if (!C1.ui.openWeeks.size) {
      C1.ui.openWeeks.add(cw || 1);
    }
    const done = C1.overallDone();
    const total = C1.overallTotal();
    const progress = C1.pct(done, total);
    const start = C1.state.startDate;
    const dayNum = start ? Math.max(0, Math.floor((new Date() - C1.parseISO(start)) / 86400000)) : null;

    return `
    <section class="page-head">
      <div class="eyebrow reveal"><span class="eyebrow-num">01</span><span class="eyebrow-rule"></span><span>Программа</span></div>
      <div class="page-head-grid">
        <h1 class="reveal">12 недель,<br>собранные в <em>систему</em>.</h1>
        <p class="lead reveal">Четыре модуля по три недели. Три типа дней. Одни и те же замеры на W0, W4, W8 и W12 — чтобы видеть динамику, а не ощущение.</p>
      </div>
    </section>

    <section class="program-toolbar">
      <div class="panel start-card reveal">
        <div class="panel-head">
          <div><span class="mini-label">Старт курса</span><h3>${start ? `Неделя ${cw || "—"}` : "Старт не зафиксирован"}</h3></div>
          ${start ? `<span class="pill pill-acid">идёт</span>` : `<span class="pill">W0</span>`}
        </div>
        ${
          start
            ? `<p class="start-line">Старт: <strong>${esc(C1.formatRuDate(start))}</strong>${dayNum != null ? ` · день ${dayNum + 1} из 84` : ""}</p>
               <div class="week-dots" aria-hidden="true">${Array.from({ length: 12 }, (_, i) => `<i class="${i + 1 < cw ? "is-done" : ""} ${i + 1 === cw ? "is-current" : ""}"></i>`).join("")}</div>`
            : `<p class="start-line">Поставьте дату — и текущая неделя будет подсвечиваться в таймлайне. Ничего не отправляется на сервер.</p>`
        }
        <div class="start-controls">
          <label class="field">
            <span class="field-label">Дата старта</span>
            <input type="date" id="start-date" value="${esc(start)}" data-start-date>
          </label>
          <button class="btn btn-primary btn-sm" type="button" data-action="start-today">Начать сегодня</button>
          ${start ? `<button class="btn btn-ghost btn-sm" type="button" data-action="clear-start">Очистить</button>` : ""}
        </div>
        <p class="small muted">Дата и прогресс хранятся локально в браузере. Можно изменить или очистить в любой момент.</p>
      </div>

      <div class="panel overall-card reveal">
        <div class="overall-ring">
          ${renderRing(progress, `${progress}%`, "прогресс", "is-lg")}
        </div>
        <div class="overall-copy">
          <span class="mini-label">Общий прогресс</span>
          <div class="overall-line"><strong data-overall-pct>${progress}%</strong><span class="mono" data-overall-progress>${done}/${total}</span></div>
          <div class="bar bar-lg"><i data-overall-bar style="transform:scaleX(${progress / 100})"></i></div>
          <p class="small muted">Задачи недель, дриллы клиник и чекпоинты модулей. 80% сессий — уже зачтённая неделя.</p>
          <a class="text-link" href="#/tracker">Открыть трекер ${icon("arrow")}</a>
        </div>
      </div>
    </section>

    <section class="section-sm">
      <div class="modules-grid">
        ${D.MODULES.map((m) => renderModuleCard(m)).join("")}
      </div>
    </section>

    <section class="section" id="timeline">
      ${sectionHead("02", "Таймлайн", "Неделя за неделей", "Нажмите на неделю, чтобы раскрыть input, лексику, языковой фокус, speaking, writing, listening и self-check.")}
      <div class="timeline">
        ${D.MODULES.map(
          (m) => `<div class="timeline-group">
            <div class="timeline-module reveal">
              <span class="timeline-num">${esc(m.num)}</span>
              <div><span class="mini-label">Module ${esc(m.num)} · ${esc(m.weeksLabel)}</span><h3>${esc(m.name)}</h3></div>
              <span class="timeline-focus">${esc(m.summary)}</span>
              <a class="text-link" href="#/module/${m.id}">Клиники ${icon("arrow")}</a>
            </div>
            ${m.weeks.map((w) => renderWeekCard(w, m, C1.ui.openWeeks.has(w.n))).join("")}
          </div>`
        ).join("")}
      </div>
    </section>

    <section class="section" id="rhythm">
      ${sectionHead("03", "Ритм", "Как выглядит рабочая неделя", "Чередуйте input, output и review. Не превращайте курс в пассивное «смотрение контента».")}
      <div class="method-grid">
        <div class="panel reveal">
          <div class="panel-head"><div><span class="mini-label">7 дней</span><h3>Недельный ритм</h3></div>${icon("layers", "panel-icon")}</div>
          ${renderTable(["День", "Фокус", "Что делать"], D.COURSE.weeklyRhythm.map((r) => [r.day, r.focus, r.what]))}
          <div class="note">
            <span class="mini-label">Если день сорвался</span>
            <p>Сделай минимальную версию: <strong>10 минут Anki + 2 минуты записи речи</strong> на любую тему. Не пытайся «догнать» пропущенный день полностью — это главная причина бросить курс.</p>
          </div>
        </div>
        ${sessionSwitcher()}
      </div>
    </section>

    <section class="section" id="checkpoints">
      ${sectionHead("04", "Замеры", "Четыре чекпоинта", "Одни и те же задачи на W0, W4, W8 и W12. Так измеряется прогресс, а не знакомство с новым материалом.")}
      <div class="checkpoint-grid">
        ${D.COURSE.checkpoints
          .map(
            (c) => `<article class="checkpoint-card reveal">
              <div class="checkpoint-top"><span class="checkpoint-w">${esc(c.label)}</span><span class="mono">${c.id === "w0" ? "старт" : c.id === "w12" ? "финал" : "замер"}</span></div>
              <h3>${esc(c.title)}</h3>
              <p>${esc(c.text)}</p>
              ${c.id === "w0" ? `<a class="text-link" href="#/diagnostic">Пройти диагностику ${icon("arrow")}</a>` : ""}
              ${c.id === "w12" ? `<a class="text-link" href="#/tracker">Открыть трекер ${icon("arrow")}</a>` : ""}
            </article>`
          )
          .join("")}
      </div>
    </section>

    <section class="section" id="progression">
      ${sectionHead("05", "Прогрессия", "Правила, которые сохраняют курс", "Не идеальность, а регулярность. Не «исправить всё», а 1–2 ошибки за раз.")}
      <div class="split-grid">
        <div class="panel reveal">
          <div class="panel-head"><div><span class="mini-label">Прогрессия</span><h3>Шесть правил</h3></div>${icon("target", "panel-icon")}</div>
          <ul class="rule-list">${D.COURSE.progression.map((r) => `<li>${md(r)}</li>`).join("")}</ul>
        </div>
        <div class="panel reveal">
          <div class="panel-head"><div><span class="mini-label">После W12</span><h3>Что дальше</h3></div>${icon("compass", "panel-icon")}</div>
          <div class="after-list">
            ${D.COURSE.after
              .map(
                (a, i) => `<div class="after-item"><span class="mono">0${i + 1}</span><div><strong>${esc(a.title)}</strong><p>${esc(a.text)}</p></div></div>`
              )
              .join("")}
          </div>
        </div>
      </div>
      <p class="section-note reveal">${esc(D.COURSE.afterNote)}</p>
    </section>`;
  };

  /* ------------------------------------------------------------
     MODULE
     ------------------------------------------------------------ */
  window.C1Views.module = function (id) {
    const module = D.MODULES.find((m) => m.id === id);
    if (!module) return null;
    const done = C1.moduleDoneCount(module);
    const total = C1.moduleTotal(module);
    const progress = C1.pct(done, total);
    const idx = D.MODULES.indexOf(module);
    const prev = D.MODULES[idx - 1];
    const next = D.MODULES[idx + 1];

    const hasOpen = module.clinics.some((c) => C1.ui.openClinics.has(`${module.id}:${c.id}`));
    if (!hasOpen) C1.ui.openClinics.add(`${module.id}:${module.clinics[0].id}`);
    if (!C1.ui.openWeeks.size) {
      const cw = C1.currentWeek();
      C1.ui.openWeeks.add(cw && module.weekNums.includes(cw) ? cw : module.weekNums[0]);
    }

    return `
    <section class="module-hero">
      <div class="module-hero-ghost" aria-hidden="true">${esc(module.num)}</div>
      <div class="module-hero-inner">
        <div class="breadcrumb reveal"><a href="#/program">Программа</a><span>/</span><span>Module ${esc(module.num)}</span></div>
        <div class="eyebrow reveal"><span class="eyebrow-num">${esc(module.num)}</span><span class="eyebrow-rule"></span><span>${esc(module.weeksLabel)} · 3 недели</span></div>
        <div class="module-hero-grid">
          <div>
            <h1 class="reveal">${esc(module.name)}</h1>
            <p class="module-hero-goal reveal"><span class="mini-label">Цель модуля</span>${esc(module.goal)}</p>
            <div class="module-tags reveal">${module.themes.split(", ").map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
          </div>
          <aside class="module-hero-side reveal">
            ${renderRing(progress, `${progress}%`, "модуль", "is-md")}
            <div class="module-side-copy">
              <span class="mini-label">Задачи модуля</span>
              <strong class="mono" data-module-progress="${module.id}">${done}/${total}</strong>
              <span class="small muted">3 недели · ${module.clinics.length} клиники · чекпоинт</span>
            </div>
          </aside>
        </div>
      </div>
    </section>

    <section class="section-sm">
      <div class="module-intro-grid">
        <div class="panel reveal">
          <div class="panel-head"><div><span class="mini-label">Что тренируем</span><h3>Фокус модуля</h3></div>${icon("target", "panel-icon")}</div>
          <p>${esc(module.summary)}</p>
          <div class="module-tags">${module.themes.split(", ").map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
        </div>
        <div class="panel reveal">
          <div class="panel-head"><div><span class="mini-label">Error log</span><h3>За чем следить</h3></div>${icon("alert", "panel-icon")}</div>
          <ul class="rule-list">${module.errorFocus.map((e) => `<li>${md(e)}</li>`).join("")}</ul>
        </div>
      </div>
    </section>

    <section class="section" id="clinics">
      ${sectionHead("01", "Language clinics", "Инструменты модуля", "Не «правила для галочки», а конструкции, которые должны появиться в вашей речи и письме.")}
      <div class="clinic-list">
        ${module.clinics.map((c) => renderClinic(module, c, C1.ui.openClinics.has(`${module.id}:${c.id}`))).join("")}
      </div>
    </section>

    <section class="section" id="weeks">
      ${sectionHead("02", "Недели", "Три недели модуля", "Каждая неделя — это input, лексика, фокус, speaking, writing, listening и self-check. Отмечайте задачи по факту.")}
      <div class="timeline">
        <div class="timeline-group">
          ${module.weeks.map((w) => renderWeekCard(w, module, C1.ui.openWeeks.has(w.n))).join("")}
        </div>
      </div>
    </section>

    <section class="section" id="module-checkpoint">
      <div class="checkpoint-panel reveal">
        <div class="checkpoint-panel-top">
          <span class="mini-label">Module checkpoint</span>
          <span class="pill ${C1.state.tasks[C1.checkpointKey(module.id)] ? "pill-acid" : ""}">${C1.state.tasks[C1.checkpointKey(module.id)] ? "выполнен" : "впереди"}</span>
        </div>
        <h2>${esc(module.checkpoint.title)}</h2>
        <p>${md(module.checkpoint.intro)}</p>
        <ol class="rich-steps">${module.checkpoint.requirements.map((r) => `<li>${md(r)}</li>`).join("")}</ol>
        ${module.checkpoint.after ? `<p class="small muted">${md(module.checkpoint.after)}</p>` : ""}
        ${C1.taskCheckbox(C1.checkpointKey(module.id), "Чекпоинт модуля выполнен")}
      </div>
    </section>

    <section class="section" id="module-success">
      ${sectionHead("03", "Критерий", "Что считать успехом модуля", "Не «я знаю правила», а то, что появляется в спонтанной речи и письме.")}
      <div class="success-grid">
        ${module.success.map((s, i) => `<div class="success-item reveal"><span class="mono">0${i + 1}</span><p>${md(s)}</p></div>`).join("")}
      </div>
    </section>

    <nav class="module-pager" aria-label="Модули">
      ${prev ? `<a class="pager-link is-prev" href="#/module/${prev.id}"><span class="mini-label">${icon("arrow")} предыдущий</span><strong>${esc(prev.name)}</strong></a>` : `<span></span>`}
      ${next ? `<a class="pager-link is-next" href="#/module/${next.id}"><span class="mini-label">следующий ${icon("arrow")}</span><strong>${esc(next.name)}</strong></a>` : `<a class="pager-link is-next" href="#/program"><span class="mini-label">дальше ${icon("arrow")}</span><strong>Вся программа</strong></a>`}
    </nav>`;
  };

  window.C1Views._stateDateLabel = stateDateLabel;
})();

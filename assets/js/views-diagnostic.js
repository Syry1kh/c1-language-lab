/* ============================================================
   C1 Language Lab — diagnostic W0
   ============================================================ */
(function () {
  "use strict";

  const C1 = window.C1;
  const D = window.C1DATA;
  const { esc, md, icon, sectionHead, renderRing } = C1;
  const state = C1.state;
  const DIAG = D.DIAGNOSTIC;
  window.C1Views = window.C1Views || {};

  const LETTERS = ["a", "b", "c", "d"];

  const sum = (arr) => (arr || []).reduce((a, b) => a + (Number(b) || 0), 0);

  function selfSum() {
    return sum(state.diagnostic.self);
  }
  function testScore() {
    return state.diagnostic.answers.reduce((n, a, i) => (a === DIAG.test[i].answer ? n + 1 : n), 0);
  }
  function answeredCount() {
    return state.diagnostic.answers.filter((a) => a != null).length;
  }
  function writingSum() {
    return sum(state.diagnostic.writing);
  }
  function speakingSum() {
    return sum(state.diagnostic.speaking);
  }
  function baselineCount() {
    return Object.values(state.diagnostic.baseline).filter(Boolean).length;
  }

  function selfBand(n) {
    if (!n) return { label: "Отметьте утверждения", text: "1 — совсем нет, 5 — уверенно и стабильно." };
    if (n >= 43) return { label: "43+ · зона C1", text: "Самооценка в зоне C1. Проверьте её тестом, письмом и записью речи." };
    if (n >= 36) return { label: "36–42 · B2+ с сильными сторонами", text: "Есть сильные стороны. Диагностика покажет, где именно точечные пробелы." };
    if (n >= 25) return { label: "25–35 · типичный B2", text: "Нормальная стартовая точка для курса. Не завышайте оценку — она нужна для динамики." };
    return { label: "ниже 25 · ниже типичного B2", text: "Это не приговор, а данные. Больше времени на разбор ошибок и меньше нового материала." };
  }

  function testBand(n) {
    return DIAG.testBands.find((b) => n >= b.min) || DIAG.testBands[DIAG.testBands.length - 1];
  }

  function writingBand(n) {
    return DIAG.writing.bands.find((b) => n >= b.min) || DIAG.writing.bands[DIAG.writing.bands.length - 1];
  }

  function renderSelf() {
    const s = state.diagnostic.self;
    return `<div class="scale-legend"><span>1 — совсем нет</span><span>5 — уверенно и стабильно</span></div>
      <div class="self-list">
        ${DIAG.selfStatements
          .map(
            (statement, i) => `<fieldset class="self-row">
              <legend class="self-legend"><span class="self-num mono">${C1.pad2(i + 1)}</span><span>${esc(statement)}</span></legend>
              <div class="rating" role="radiogroup" aria-label="Оценка ${i + 1}">
                ${[1, 2, 3, 4, 5]
                  .map(
                    (v) => `<label class="rating-dot"><input type="radio" name="self-${i}" value="${v}" data-self-index="${i}" ${s[i] === v ? "checked" : ""}><span>${v}</span></label>`
                  )
                  .join("")}
              </div>
            </fieldset>`
          )
          .join("")}
      </div>
      <div class="score-strip">
        <div class="score-strip-value"><strong data-self-sum>${selfSum()}</strong><span>/ 50</span></div>
        <div class="score-strip-copy"><span class="mini-label">Ваша сумма</span><p data-self-band>${esc(selfBand(selfSum()).label)}</p></div>
      </div>
      <p class="small muted">${esc(DIAG.selfNote)}</p>`;
  }

  function renderQuiz() {
    const d = state.diagnostic;
    const i = C1.clamp(d.current, 0, 24);
    const q = DIAG.test[i];
    const selected = d.answers[i];
    return `<div class="quiz-top">
        <div class="quiz-progress">
          <div class="quiz-progress-line"><span class="mono">Вопрос ${C1.pad2(i + 1)} / 25</span><span class="mono">${answeredCount()} отвечено</span></div>
          <div class="bar"><i style="transform:scaleX(${(i + 1) / 25})"></i></div>
        </div>
        <div class="quiz-dots" aria-label="Навигация по вопросам">
          ${DIAG.test
            .map(
              (_, n) => `<button type="button" class="quiz-dot ${d.answers[n] != null ? "is-answered" : ""} ${n === i ? "is-current" : ""}" data-action="quiz-goto" data-q="${n}" aria-label="Вопрос ${n + 1}${d.answers[n] != null ? ", есть ответ" : ""}" ${n === i ? 'aria-current="true"' : ""}>${n + 1}</button>`
            )
            .join("")}
        </div>
      </div>
      <fieldset class="quiz-question">
        <legend><span class="mono">${C1.pad2(i + 1)}</span>${esc(q.q)}</legend>
        <div class="option-grid">
          ${q.options
            .map(
              (opt, n) => `<label class="option ${selected === n ? "is-selected" : ""}">
                <input type="radio" name="q-${i}" value="${n}" data-quiz-option="${n}" ${selected === n ? "checked" : ""}>
                <span class="option-letter">${LETTERS[n]}</span>
                <span class="option-text">${esc(opt)}</span>
              </label>`
            )
            .join("")}
        </div>
      </fieldset>
      <div class="quiz-controls">
        <button type="button" class="btn btn-ghost btn-sm" data-action="quiz-prev" ${i === 0 ? "disabled" : ""}>${icon("arrow", "flip")} Назад</button>
        <div class="quiz-controls-right">
          <button type="button" class="btn btn-ghost btn-sm" data-action="reset-quiz">Сбросить</button>
          ${
            i === 24
              ? `<button type="button" class="btn btn-primary" data-action="submit-quiz">Проверить результат ${icon("arrow")}</button>`
              : `<button type="button" class="btn btn-primary" data-action="quiz-next">Далее ${icon("arrow")}</button>`
          }
        </div>
      </div>
      <p class="small muted quiz-note">Не возвращайтесь и не меняйте ответы интуитивно — фиксируйте первый уверенный выбор. Ответы сохраняются автоматически.</p>`;
  }

  function renderResults() {
    const d = state.diagnostic;
    const score = testScore();
    const band = testBand(score);
    return `<div class="result-top">
      <div class="result-ring">${renderRing((score / 25) * 100, `${score}/25`, "балл", "is-md")}</div>
      <div class="result-copy">
        <span class="mini-label">Результат языкового теста</span>
        <h3>${esc(band.label)}</h3>
        <p>${esc(band.text)}</p>
        <div class="result-actions">
          <button type="button" class="btn btn-ghost btn-sm" data-action="reset-quiz">${icon("rotate")} Пройти заново</button>
          <a class="text-link" href="#/program">К программе ${icon("arrow")}</a>
        </div>
      </div>
    </div>
    <div class="result-list">
      ${DIAG.test
        .map((q, i) => {
          const your = d.answers[i];
          const ok = your === q.answer;
          return `<div class="result-item ${ok ? "is-correct" : "is-wrong"}">
            <div class="result-num mono">${C1.pad2(i + 1)}</div>
            <div class="result-body">
              <p class="result-q">${esc(q.q)}</p>
              <div class="result-answers">
                <span class="result-badge ${ok ? "is-ok" : "is-bad"}">${icon(ok ? "check" : "close")} ваш ответ: ${your != null ? LETTERS[your] + ") " + esc(q.options[your]) : "—"}</span>
                ${!ok ? `<span class="result-badge is-ok">${icon("check")} правильно: ${LETTERS[q.answer]}) ${esc(q.options[q.answer])}</span>` : ""}
              </div>
              <p class="result-exp">${esc(q.explanation)}</p>
            </div>
          </div>`;
        })
        .join("")}
    </div>`;
  }

  function rubricRow(kind, row, i, values) {
    const names = `${kind}-${i}`;
    return `<div class="rubric-row">
      <div class="rubric-criterion">
        <h4>${esc(row.criterion)}</h4>
        <div class="rubric-desc">
          <span><b>1–2</b>${esc(row.low)}</span>
          <span><b>3</b>${esc(row.mid)}</span>
          <span><b>4–5</b>${esc(row.high)}</span>
        </div>
      </div>
      <div class="rating rating-wide" role="radiogroup" aria-label="${esc(row.criterion)}, оценка от 1 до 5">
        ${[1, 2, 3, 4, 5]
          .map(
            (v) => `<label class="rating-dot"><input type="radio" name="${names}" value="${v}" data-rubric="${kind}" data-index="${i}" ${values[i] === v ? "checked" : ""}><span>${v}</span></label>`
          )
          .join("")}
      </div>
    </div>`;
  }

  function renderWriting() {
    return `<div class="task-brief">
        <div class="task-brief-meta"><span class="mono">Writing task</span><span class="mono">${esc(DIAG.writing.meta)}</span></div>
        <blockquote>${esc(DIAG.writing.task)}</blockquote>
      </div>
      <div class="rubric-list">
        ${DIAG.writing.rubric.map((r, i) => rubricRow("writing", r, i, state.diagnostic.writing)).join("")}
      </div>
      <div class="score-strip">
        <div class="score-strip-value"><strong data-writing-sum>${writingSum()}</strong><span>/ 25</span></div>
        <div class="score-strip-copy"><span class="mini-label">Сумма по рубрике</span><p data-writing-band>${esc(writingBand(writingSum()).label)}</p></div>
      </div>
      <p class="small muted">${esc(DIAG.writing.note)}</p>`;
  }

  function renderSpeaking() {
    const m = state.diagnostic.metrics;
    const calc = state.diagnostic.wpmCalc;
    const wpm = calc.words && calc.seconds ? Math.round((Number(calc.words) / Number(calc.seconds)) * 60) : "";
    return `<div class="speaking-prompts">
        ${DIAG.speaking.prompts
          .map(
            (p, i) => `<div class="speaking-prompt"><span class="mono">0${i + 1}</span><p>${esc(p)}</p></div>`
          )
          .join("")}
      </div>
      <p class="small muted">${esc(DIAG.speaking.meta)}</p>
      <ol class="rich-steps">${DIAG.speaking.after.map((s) => `<li>${md(s)}</li>`).join("")}</ol>
      <div class="metric-input-grid">
        ${DIAG.speaking.metrics
          .map(
            (mtr) => `<label class="field">
              <span class="field-label">${esc(mtr.label)}</span>
              <input type="text" inputmode="decimal" data-bind="diagnostic.metrics.${mtr.key}" value="${esc(m[mtr.key] || "")}" placeholder="—">
              <span class="field-hint">${esc(mtr.hint)}</span>
            </label>`
          )
          .join("")}
      </div>
      <div class="wpm-calc">
        <div class="wpm-calc-head"><span class="mini-label">Калькулятор WPM</span><span class="mono" data-wpm-result>${wpm ? wpm + " WPM" : "— WPM"}</span></div>
        <div class="wpm-calc-inputs">
          <label class="field"><span class="field-label">Слов</span><input type="number" min="0" data-wpm-words value="${esc(calc.words)}" placeholder="280"></label>
          <label class="field"><span class="field-label">Секунд</span><input type="number" min="1" data-wpm-seconds value="${esc(calc.seconds)}" placeholder="130"></label>
          <button type="button" class="btn btn-ghost btn-sm" data-action="apply-wpm" ${wpm ? "" : "disabled"}>→ в WPM</button>
        </div>
        <p class="small muted">WPM = слова ÷ секунды × 60. Пример: 280 слов за 130 секунд ≈ 129 WPM.</p>
      </div>
      <div class="rubric-list">
        ${DIAG.speaking.rubric.map((r, i) => rubricRow("speaking", r, i, state.diagnostic.speaking)).join("")}
      </div>
      <div class="score-strip">
        <div class="score-strip-value"><strong data-speaking-sum>${speakingSum()}</strong><span>/ 25</span></div>
        <div class="score-strip-copy"><span class="mini-label">Сумма по рубрике</span><p>Сравнивайте с W4, W8 и W12 по той же рубрике.</p></div>
      </div>`;
  }

  function renderListeningReading() {
    const m = state.diagnostic.metrics;
    return `<div class="baseline-grid">
        <div class="baseline-card">
          <div class="panel-head"><div><span class="mini-label">Listening baseline</span><h4>Понимание на слух</h4></div>${icon("headphones", "panel-icon")}</div>
          <ol class="rich-steps">${DIAG.listeningReading.listening.map((s) => `<li>${md(s)}</li>`).join("")}</ol>
        </div>
        <div class="baseline-card">
          <div class="panel-head"><div><span class="mini-label">Reading baseline</span><h4>Чтение и summary</h4></div>${icon("book", "panel-icon")}</div>
          <ol class="rich-steps">${DIAG.listeningReading.reading.map((s) => `<li>${md(s)}</li>`).join("")}</ol>
        </div>
      </div>
      <div class="metric-input-grid is-two">
        <label class="field">
          <span class="field-label">Понимание на слух, %</span>
          <input type="number" min="0" max="100" data-bind="diagnostic.metrics.listening" value="${esc(m.listening || "")}" placeholder="например, 80">
        </label>
        <label class="field">
          <span class="field-label">Качество summary (1–5)</span>
          <input type="number" min="1" max="5" data-bind="diagnostic.metrics.summary" value="${esc(m.summary || "")}" placeholder="3">
        </label>
      </div>
      <p class="small muted">${esc(DIAG.listeningReading.summaryNote)}</p>
      <div class="task-list baseline-checks">
        ${C1.checkBox("diagnostic.baseline.listening", "Listening baseline пройден")}
        ${C1.checkBox("diagnostic.baseline.reading", "Reading baseline пройден")}
        ${C1.checkBox("diagnostic.baseline.chunks", "Выписаны 10 + 5 чанков")}
      </div>`;
  }

  function startValues() {
    const m = state.diagnostic.metrics;
    return {
      test: answeredCount() ? `${testScore()}/25` : "—",
      writing: writingSum() ? `${writingSum()}/25` : "—",
      speaking: speakingSum() ? `${speakingSum()}/25` : "—",
      wpm: m.wpm || "—",
      fillers: m.fillers || "—",
      pauses: m.pauses || "—",
      listening: m.listening ? `${m.listening}%` : "—",
      summary: m.summary || "—",
      chunks: m.chunks || "—",
      self: selfSum() ? `${selfSum()}/50` : "—"
    };
  }

  function renderStartTable() {
    const v = startValues();
    const st = state.diagnostic.startTable;
    return `<div class="table-wrap"><table class="rich-table start-table">
        <thead><tr><th scope="col">Метрика</th><th scope="col">W0</th><th scope="col">Источник</th></tr></thead>
        <tbody>
          ${DIAG.startTable
            .map(
              (row) => `<tr><th scope="row">${esc(row.label)}</th><td><strong data-start-value="${row.key}">${esc(v[row.key])}</strong></td><td class="small muted">${row.key === "test" ? "часть B" : row.key === "writing" ? "часть C" : row.key === "speaking" ? "часть D" : row.key === "self" ? "часть A" : "часть D / E"}</td></tr>`
            )
            .join("")}
        </tbody>
      </table></div>
      <div class="start-table-fields">
        <label class="field"><span class="field-label">Дата</span><input type="date" data-bind="diagnostic.startTable.date" value="${esc(st.date || "")}"></label>
        <label class="field"><span class="field-label">Главная слабость</span><input type="text" data-bind="diagnostic.startTable.weakness" value="${esc(st.weakness || "")}" placeholder="например, беглость"></label>
        <label class="field"><span class="field-label">Главная сила</span><input type="text" data-bind="diagnostic.startTable.strength" value="${esc(st.strength || "")}" placeholder="например, чтение"></label>
      </div>
      <div class="start-table-actions">
        <button type="button" class="btn btn-primary" data-action="save-start-table">${icon("check")} Сохранить в трекер W0</button>
        ${state.startDate ? `<span class="pill pill-acid">старт: ${esc(C1.formatRuDate(state.startDate))}</span>` : `<button type="button" class="btn btn-ghost" data-action="start-today">Зафиксировать старт курса</button>`}
      </div>
      <p class="small muted">Таблица попадёт в раздел «Checkpoint metrics» трекера. Её можно отредактировать там же.</p>`;
  }

  function renderDiagNav() {
    const items = [
      { id: "part-a", label: "A · Самооценка", status: `${selfSum()}/50`, key: "a" },
      { id: "part-b", label: "B · Языковой тест", status: state.diagnostic.submitted ? `${testScore()}/25` : `${answeredCount()}/25`, key: "b" },
      { id: "part-c", label: "C · Письмо", status: `${writingSum()}/25`, key: "c" },
      { id: "part-d", label: "D · Речь", status: `${speakingSum()}/25`, key: "d" },
      { id: "part-e", label: "E · Listening / Reading", status: `${baselineCount()}/3`, key: "e" },
      { id: "part-start", label: "Стартовая таблица", status: "W0", key: "s" }
    ];
    return `<aside class="diag-nav panel reveal" aria-label="Части диагностики">
      <span class="mini-label">Части диагностики</span>
      <nav>
        ${items
          .map(
            (i) => `<button type="button" class="diag-nav-item" data-scroll-to="${i.id}"><span>${esc(i.label)}</span><span class="mono" data-diag-status="${i.key}">${esc(i.status)}</span></button>`
          )
          .join("")}
      </nav>
      <div class="diag-nav-note">
        <span class="mono" data-diag-answered>${answeredCount()}/25</span>
        <span class="small muted">вопросов теста отвечено</span>
      </div>
    </aside>`;
  }

  window.C1Views.diagnostic = function () {
    return `
    <section class="page-head">
      <div class="eyebrow reveal"><span class="eyebrow-num">W0</span><span class="eyebrow-rule"></span><span>Диагностика</span></div>
      <div class="page-head-grid">
        <h1 class="reveal">Точка старта,<br>а не <em>оценка</em>.</h1>
        <div class="lead reveal">
          <p>${esc(DIAG.intro.goal)}</p>
          <div class="head-meta">
            <span>${icon("clock")} ${esc(DIAG.intro.time)}</span>
            <span>${icon("alert")} Без словаря, переводчика и заметок</span>
          </div>
        </div>
      </div>
      <div class="diag-rule reveal"><span class="mono">Правило</span><p>${esc(DIAG.intro.rule)}</p></div>
    </section>

    <div class="diag-layout">
      ${renderDiagNav()}
      <div class="diag-main">
        <section class="diag-section panel reveal" id="part-a">
          <div class="diag-section-head">
            <span class="diag-letter">A</span>
            <div class="diag-section-title"><span class="mini-label">Часть A</span><h2>Самооценка C1</h2><p>10 утверждений. Оцени от 1 до 5: 1 — совсем нет, 5 — уверенно и стабильно.</p></div>
            <div class="diag-score"><strong data-self-sum-head>${selfSum()}</strong><span>/ 50</span></div>
          </div>
          ${renderSelf()}
        </section>

        <section class="diag-section panel reveal" id="part-b">
          <div class="diag-section-head">
            <span class="diag-letter">B</span>
            <div class="diag-section-title"><span class="mini-label">Часть B</span><h2>Языковой тест</h2><p>25 пунктов, 20 минут. Один вариант ответа. Не возвращайтесь и не меняйте ответы интуитивно.</p></div>
            <div class="diag-score"><strong data-test-score-head>${state.diagnostic.submitted ? testScore() : answeredCount()}</strong><span>/ 25</span></div>
          </div>
          <div id="diag-test">${state.diagnostic.submitted ? renderResults() : renderQuiz()}</div>
        </section>

        <section class="diag-section panel reveal" id="part-c">
          <div class="diag-section-head">
            <span class="diag-letter">C</span>
            <div class="diag-section-title"><span class="mini-label">Часть C</span><h2>Письмо</h2><p>40 минут, 250–300 слов. После написания оцени себя по рубрике.</p></div>
            <div class="diag-score"><strong data-writing-sum-head>${writingSum()}</strong><span>/ 25</span></div>
          </div>
          ${renderWriting()}
        </section>

        <section class="diag-section panel reveal" id="part-d">
          <div class="diag-section-head">
            <span class="diag-letter">D</span>
            <div class="diag-section-title"><span class="mini-label">Часть D</span><h2>Речь</h2><p>3 записи по 2 минуты. Подготовка — максимум 30 секунд, без письменного сценария.</p></div>
            <div class="diag-score"><strong data-speaking-sum-head>${speakingSum()}</strong><span>/ 25</span></div>
          </div>
          ${renderSpeaking()}
        </section>

        <section class="diag-section panel reveal" id="part-e">
          <div class="diag-section-head">
            <span class="diag-letter">E</span>
            <div class="diag-section-title"><span class="mini-label">Часть E</span><h2>Понимание на слух и чтение</h2><p>20 минут. Это baseline, а не экзамен: важно зафиксировать, с чего вы начинаете.</p></div>
            <div class="diag-score"><strong data-baseline-count-head>${baselineCount()}</strong><span>/ 3</span></div>
          </div>
          ${renderListeningReading()}
        </section>

        <section class="diag-section panel reveal" id="part-start">
          <div class="diag-section-head">
            <span class="diag-letter is-small">W0</span>
            <div class="diag-section-title"><span class="mini-label">Стартовая таблица</span><h2>Сохранить точку старта</h2><p>Эти же метрики понадобятся на W4, W8 и W12. Сохраните их в трекер, чтобы не потерять.</p></div>
          </div>
          ${renderStartTable()}
        </section>
      </div>
    </div>`;
  };

  /* ------------------------------------------------------------
     Partial updates
     ------------------------------------------------------------ */
  function updateDiagNav() {
    const status = {
      a: `${selfSum()}/50`,
      b: state.diagnostic.submitted ? `${testScore()}/25` : `${answeredCount()}/25`,
      c: `${writingSum()}/25`,
      d: `${speakingSum()}/25`,
      e: `${baselineCount()}/3`,
      s: "W0"
    };
    Object.keys(status).forEach((k) => {
      C1.$$(`[data-diag-status="${k}"]`).forEach((el) => (el.textContent = status[k]));
    });
    const head = document.querySelector("[data-test-score-head]");
    if (head) head.textContent = state.diagnostic.submitted ? testScore() : answeredCount();
    C1.$$("[data-diag-answered]").forEach((el) => (el.textContent = `${answeredCount()}/25`));
  }

  function updateSelfScore() {
    const n = selfSum();
    const band = selfBand(n);
    C1.$$("[data-self-sum]").forEach((el) => (el.textContent = n));
    C1.$$("[data-self-sum-head]").forEach((el) => (el.textContent = n));
    C1.$$("[data-self-band]").forEach((el) => (el.textContent = band.label));
    updateStartTable();
    updateDiagNav();
  }

  function updateWritingScore() {
    const n = writingSum();
    C1.$$("[data-writing-sum]").forEach((el) => (el.textContent = n));
    C1.$$("[data-writing-sum-head]").forEach((el) => (el.textContent = n));
    C1.$$("[data-writing-band]").forEach((el) => (el.textContent = writingBand(n).label));
    updateStartTable();
    updateDiagNav();
  }

  function updateSpeakingScore() {
    const n = speakingSum();
    C1.$$("[data-speaking-sum]").forEach((el) => (el.textContent = n));
    C1.$$("[data-speaking-sum-head]").forEach((el) => (el.textContent = n));
    updateStartTable();
    updateDiagNav();
  }

  function updateBaseline() {
    C1.$$("[data-baseline-count-head]").forEach((el) => (el.textContent = baselineCount()));
    updateDiagNav();
  }

  function updateStartTable() {
    const v = startValues();
    Object.keys(v).forEach((k) => {
      C1.$$(`[data-start-value="${k}"]`).forEach((el) => (el.textContent = v[k]));
    });
  }

  function renderTestArea() {
    const el = document.getElementById("diag-test");
    if (!el) return;
    el.innerHTML = state.diagnostic.submitted ? renderResults() : renderQuiz();
    C1.initRings();
    updateDiagNav();
    updateStartTable();
  }

  function updateQuizSelection() {
    const d = state.diagnostic;
    const i = d.current;
    C1.$$(".quiz-dot").forEach((dot) => {
      const n = Number(dot.getAttribute("data-q"));
      dot.classList.toggle("is-answered", d.answers[n] != null);
      dot.classList.toggle("is-current", n === i);
    });
    C1.$$("[data-quiz-option]").forEach((input) => {
      const label = input.closest(".option");
      if (label) label.classList.toggle("is-selected", input.checked);
    });
    updateDiagNav();
  }

  function updateWpm() {
    const words = Number(state.diagnostic.wpmCalc.words);
    const seconds = Number(state.diagnostic.wpmCalc.seconds);
    const val = words && seconds ? Math.round((words / seconds) * 60) : "";
    C1.$$("[data-wpm-result]").forEach((el) => (el.textContent = val ? `${val} WPM` : "— WPM"));
    const btn = document.querySelector('[data-action="apply-wpm"]');
    if (btn) btn.disabled = !val;
    return val;
  }

  function saveStartTable() {
    const v = startValues();
    const w0 = state.tracker.metrics.w0;
    w0.test = answeredCount() ? String(testScore()) : "";
    w0.writing = writingSum() ? String(writingSum()) : "";
    w0.speaking = speakingSum() ? String(speakingSum()) : "";
    w0.wpm = state.diagnostic.metrics.wpm || "";
    w0.fillers = state.diagnostic.metrics.fillers || "";
    w0.pauses = state.diagnostic.metrics.pauses || "";
    w0.listening = state.diagnostic.metrics.listening || "";
    w0.summary = state.diagnostic.metrics.summary || "";
    w0.chunks = state.diagnostic.metrics.chunks || "";
    w0.self = selfSum() ? String(selfSum()) : "";
    state.diagnostic.startTable.date = state.diagnostic.startTable.date || state.startDate || C1.todayISO();
    const dateInput = document.querySelector('[data-bind="diagnostic.startTable.date"]');
    if (dateInput) dateInput.value = state.diagnostic.startTable.date;
    C1.saveNow();
    C1.toast("Стартовая таблица сохранена в трекер W0", { icon: "check" });
  }

  C1.Diagnostic = {
    selfSum, testScore, answeredCount, writingSum, speakingSum,
    updateDiagNav, updateSelfScore, updateWritingScore, updateSpeakingScore,
    updateBaseline, updateStartTable, renderTestArea, updateQuizSelection,
    updateWpm, saveStartTable, renderQuiz, renderResults
  };
})();

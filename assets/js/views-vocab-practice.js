/* ============================================================
   C1 Language Lab — vocabulary + output/feedback views
   ============================================================ */
(function () {
  "use strict";

  const C1 = window.C1;
  const D = window.C1DATA;
  const { esc, md, icon, sectionHead, renderTable, renderRing } = C1;
  const state = C1.state;
  window.C1Views = window.C1Views || {};

  /* ------------------------------------------------------------
     VOCABULARY
     ------------------------------------------------------------ */
  const V = D.VOCAB;

  function deckCards(deck) {
    if (deck === "upgrades") {
      return V.upgrades.map((u, i) => ({
        id: `upgrade:${i}`,
        front: u[0],
        meta: "B2 → C1",
        back: `<div class="flash-back-main">${esc(u[1])}</div><p class="flash-nuance">${esc(u[2])}</p>`,
        moduleId: null
      }));
    }
    const m = D.MODULES.find((x) => x.id === deck);
    if (!m) return [];
    return m.weeks.flatMap((w) =>
      w.vocab.map((v, i) => ({
        id: `chunk:${w.n}:${i}`,
        front: v,
        meta: `W${C1.pad2(w.n)} · ${w.theme}`,
        back: `<div class="flash-back-main">Скажите предложение вслух</div><p class="flash-nuance">Используйте чанк о себе, работе или теме недели. Проверьте регистр и сочетаемость. Если не получается — вернитесь к неделе.</p><a class="text-link" href="#/module/${m.id}">Открыть ${esc(m.name)} ${icon("arrow")}</a>`,
        moduleId: m.id
      }))
    );
  }

  function deckMeta(deck) {
    if (deck === "upgrades") return { label: "Upgrade B2 → C1", short: "Upgrade", total: V.upgrades.length };
    const m = D.MODULES.find((x) => x.id === deck);
    if (!m) return { label: "Upgrade B2 → C1", short: "Upgrade", total: V.upgrades.length };
    return { label: `Module ${m.num} · ${m.name}`, short: m.name, total: m.weeks.reduce((n, w) => n + w.vocab.length, 0) };
  }

  function knownCount(deck) {
    const cards = deckCards(deck);
    return cards.filter((c) => state.vocab.known[c.id]).length;
  }

  function renderTrainer() {
    const deck = state.vocab.deck;
    const meta = deckMeta(deck);
    const cards = deckCards(deck);
    const known = knownCount(deck);
    let idx = C1.clamp(Number(state.vocab.index) || 0, 0, Math.max(0, cards.length));
    const complete = cards.length > 0 && known >= cards.length;
    const card = !complete && cards[idx] ? cards[idx] : null;

    return `<div class="trainer-head">
        <div><span class="mini-label">Тренажёр</span><h3>${complete ? "Колода пройдена" : esc(meta.label)}</h3></div>
        <label class="field field-inline">
          <span class="field-label">Колода</span>
          <select data-trainer-deck>
            <option value="upgrades" ${deck === "upgrades" ? "selected" : ""}>Upgrade B2 → C1 · ${V.upgrades.length}</option>
            ${D.MODULES.map((m) => `<option value="${m.id}" ${deck === m.id ? "selected" : ""}>Module ${m.num} · ${esc(m.name)} · ${m.weeks.reduce((n, w) => n + w.vocab.length, 0)}</option>`).join("")}
          </select>
        </label>
      </div>
      ${
        complete
          ? `<div class="trainer-complete">
              <div class="trainer-complete-icon">${icon("check")}</div>
              <h4>Все ${cards.length} карточек отмечены как знакомые</h4>
              <p class="small muted">Это не значит, что они активны. Вернитесь к ним в речи и письме — и повторите колоду через неделю.</p>
              <div class="trainer-complete-actions">
                <button type="button" class="btn btn-ghost" data-action="trainer-reset">${icon("rotate")} Сбросить колоду</button>
                <a class="btn btn-primary" href="#/module/${deck === "upgrades" ? "precision" : deck}">К неделям модуля ${icon("arrow")}</a>
              </div>
            </div>`
          : `<div class="flashcard ${state.vocab.flipped ? "is-flipped" : ""}" data-action="flip-card" role="button" tabindex="0" aria-label="Перевернуть карточку" aria-pressed="${state.vocab.flipped}">
              <div class="flashcard-inner">
                <div class="flash-face flash-front">
                  <div class="flash-top"><span class="mono">${esc(card.meta)}</span><span class="mono">${C1.pad2(idx + 1)} / ${C1.pad2(cards.length)}</span></div>
                  <div class="flash-word">${esc(card.front)}</div>
                  <div class="flash-hint">${icon("rotate")} Нажмите, чтобы перевернуть</div>
                </div>
                <div class="flash-face flash-back">
                  <div class="flash-top"><span class="mono">${deck === "upgrades" ? "C1 options" : "Production"}</span><span class="mono">${C1.pad2(idx + 1)} / ${C1.pad2(cards.length)}</span></div>
                  <div class="flash-back-body">${card.back}</div>
                  <div class="flash-hint">${icon("rotate")} Нажмите, чтобы вернуться</div>
                </div>
              </div>
            </div>
            <div class="trainer-controls">
              <button type="button" class="btn btn-ghost" data-action="trainer-again">Ещё раз ${icon("rotate")}</button>
              <button type="button" class="btn btn-primary" data-action="trainer-know">${icon("check")} Знаю</button>
            </div>
            <div class="trainer-progress">
              <div class="trainer-progress-line"><span class="mono">Знаю ${known} / ${cards.length}</span><span class="mono">${Math.round((known / cards.length) * 100)}%</span></div>
              <div class="bar"><i style="transform:scaleX(${known / cards.length})"></i></div>
            </div>
            <div class="trainer-foot">
              <span class="small muted">Карточки отмечаются локально. Порядок — по неделям, без случайности.</span>
              <button type="button" class="text-link is-button" data-action="trainer-reset">Сбросить колоду</button>
            </div>`
      }`;
  }

  function renderTrainerShell() {
    return `<div class="trainer panel reveal" id="trainer-root">${renderTrainer()}</div>`;
  }

  window.C1Views.vocabulary = function () {
    const knownUpgrades = knownCount("upgrades");
    return `
    <section class="page-head">
      <div class="eyebrow reveal"><span class="eyebrow-num">03</span><span class="eyebrow-rule"></span><span>Система лексики</span></div>
      <div class="page-head-grid">
        <h1 class="reveal">Не слова.<br><em>Способы сказать</em>.</h1>
        <p class="lead reveal">C1 — это не размер словаря, а умение собрать точную фразу в нужный момент.</p>
      </div>
    </section>

    <section class="section-sm">
      <div class="principle-hero reveal">
        <div class="principle-symbol">chunk <span>&gt;</span> word</div>
        <div class="principle-copy">
          <p>${md(V.principle.text)}</p>
          <p class="small muted">${md(V.principle.definition)}</p>
        </div>
      </div>
    </section>

    <section class="section">
      ${sectionHead("01", "Корзины", "Три корзины лексики", "Не всё одинаково полезно. Core C1 — каркас, topic lexis — тема, idiomatic — дозировка.")}
      <div class="bucket-grid">
        ${V.buckets
          .map(
            (b, i) => `<article class="bucket reveal" style="--d:${i * 60}ms"><span class="bucket-num">${esc(b.n)}</span><h3>${esc(b.title)}</h3><p>${md(b.text)}</p></article>`
          )
          .join("")}
      </div>
    </section>

    <section class="section">
      ${sectionHead("02", "Карточка", "Что записывать", "Плохая карточка — перевод. Хорошая — чанк, предложение из источника, регистр, значение на английском и ваш пример.")}
      <div class="card-anatomy">
        <div class="panel anatomy-bad reveal">
          <span class="mini-label">Плохо</span>
          <p class="anatomy-example">${esc(V.card.bad)}</p>
          <p class="small muted">Слово без контекста. Не помогает говорить.</p>
        </div>
        <div class="panel anatomy-good reveal">
          <span class="mini-label">Хорошо</span>
          <p class="anatomy-example">${md(V.card.good)}</p>
          <ul class="field-list">${V.card.fields.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
        </div>
      </div>
    </section>

    <section class="section">
      ${sectionHead("03", "Anki", "Пять шаблонов карточек", "Узнавание, продакшн, коллокации, регистр и апгрейд предложения. Не превращайте колоду в свалку.")}
      <div class="anki-grid">
        ${V.anki
          .map(
            (t, i) => `<article class="anki-card reveal" style="--d:${i * 45}ms">
              <div class="anki-top"><span class="mono">${esc(t.n)}</span><span class="mini-label">${esc(t.title)}</span></div>
              <div class="anki-front">${esc(t.front)}</div>
              <div class="anki-arrow" aria-hidden="true">${icon("arrow")}</div>
              <div class="anki-back">${esc(t.back)}</div>
              <button type="button" class="btn btn-ghost btn-sm copy-btn" data-copy-text="${esc(t.front + " → " + t.back)}">${icon("copy")}<span class="copy-label">Копировать</span></button>
            </article>`
          )
          .join("")}
      </div>
      <p class="section-note reveal">${md(V.ankiNote)}</p>
    </section>

    <section class="section">
      ${sectionHead("04", "Цикл", "1–3–7–21", "Anki закрывает узнавание. Активацию закрывает только аутпут.")}
      <div class="cycle-timeline reveal">
        ${V.cycle
          .map(
            (c, i) => `<div class="cycle-step"><span class="cycle-day mono">${esc(c.day)}</span><div class="cycle-dot"></div><p>${esc(c.text)}</p></div>`
          )
          .join("")}
      </div>
      <div class="split-grid">
        <div class="panel reveal">
          <div class="panel-head"><div><span class="mini-label">Недельные квоты</span><h3>Сколько — норма</h3></div>${icon("layers", "panel-icon")}</div>
          ${renderTable(["Параметр", "Норма"], V.quotas)}
          <p class="small muted">${esc(V.quotaNote)}</p>
        </div>
        <div class="panel reveal">
          <div class="panel-head"><div><span class="mini-label">Главное правило</span><h3>Зачем это всё</h3></div>${icon("target", "panel-icon")}</div>
          <p class="big-rule">${md(V.rule)}</p>
          <p class="small muted">Если карточка не помогает вам говорить — она не нужна. Удаляйте без сожалений.</p>
          <div class="quota-visual" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
        </div>
      </div>
    </section>

    <section class="section">
      ${sectionHead("05", "Апгрейд", "B2 → C1", "Это не синонимы. У каждого слова свой регистр, сочетаемость и оттенок. Проверяйте в словаре и корпусе.")}
      ${renderTable(["B2", "C1-варианты", "Нюанс"], V.upgrades, { className: "upgrade-table" })}
      <p class="section-note reveal">${md(V.upgradeNote)}</p>
    </section>

    <section class="section" id="trainer">
      ${sectionHead("06", "Практика", "Тренажёр чанков", "Переворачивайте карточку и отмечайте только то, что можете использовать, а не узнать.")}
      ${renderTrainerShell()}
      <p class="small muted trainer-global-note">Знакомые карточки: <strong>${knownUpgrades}</strong> из ${V.upgrades.length} в колоде апгрейдов. Состояние хранится в этом браузере.</p>
    </section>

    <section class="section">
      ${sectionHead("07", "Добыча", "Протокол на 15 минут", "Не выписывайте всё незнакомое. Берите только то, что реально хотите использовать.")}
      <div class="split-grid">
        <div class="panel reveal">
          <div class="panel-head"><div><span class="mini-label">Extraction protocol</span><h3>Как добывать чанки</h3></div>${icon("compass", "panel-icon")}</div>
          <ol class="rich-steps">${V.extraction.map((s) => `<li>${md(s)}</li>`).join("")}</ol>
          <p class="note-inline">${md(V.filter)}</p>
        </div>
        <div class="panel reveal">
          <div class="panel-head"><div><span class="mini-label">Проверка</span><h3>Где проверять естественность</h3></div>${icon("search", "panel-icon")}</div>
          <ul class="tool-link-list">
            ${V.tools
              .map(
                (t) => `<li><a href="${esc(t.url)}" target="_blank" rel="noopener noreferrer"><span>${esc(t.name)} ${icon("external")}</span><span class="small muted">${esc(t.text)}</span></a></li>`
              )
              .join("")}
          </ul>
          <div class="question-list">
            <span class="mini-label">Вопросы к любому чанку</span>
            <ol class="rich-steps">${V.checkQuestions.map((q) => `<li>${esc(q)}</li>`).join("")}</ol>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      ${sectionHead("08", "Gap list", "Слова, которых не хватило", "Отдельный список — не «новые слова», а дыры в речи. Слово из gap list нужно использовать в течение 48 часов.")}
      <div class="split-grid">
        <div class="panel reveal">
          ${renderTable(["Что хотел сказать", "Чего не хватило", "Чанк", "Использовал?"], V.gapExample)}
          <p class="small muted">${esc(V.gapNote)}</p>
        </div>
        <div class="panel reveal">
          <div class="panel-head"><div><span class="mini-label">Суббота, 10 минут</span><h3>Еженедельный аудит</h3></div>${icon("clock", "panel-icon")}</div>
          <ol class="rich-steps">${V.audit.map((a) => `<li>${esc(a)}</li>`).join("")}</ol>
        </div>
      </div>
    </section>`;
  };

  /* ------------------------------------------------------------
     OUTPUT & FEEDBACK
     ------------------------------------------------------------ */
  const P = D.PRACTICE;

  function promptCard(label, text, note, extraClass) {
    return `<article class="prompt-card ${extraClass || ""}">
      <div class="prompt-card-head">
        <span class="mini-label">${esc(label)}</span>
        <button type="button" class="btn btn-ghost btn-sm copy-btn" data-copy-prompt>${icon("copy")}<span class="copy-label">Копировать</span></button>
      </div>
      <div class="prompt-text">${esc(text)}</div>
      ${note ? `<p class="small muted prompt-note">${md(note)}</p>` : ""}
    </article>`;
  }

  window.C1Views.practice = function () {
    return `
    <section class="page-head">
      <div class="eyebrow reveal"><span class="eyebrow-num">04</span><span class="eyebrow-rule"></span><span>Аутпут и обратная связь</span></div>
      <div class="page-head-grid">
        <h1 class="reveal">Без петли<br>курс — просто <em>чтение</em>.</h1>
        <p class="lead reveal">Здесь — как превращать ошибки в прогресс: speaking loop, повторение задачи, shadowing, writing loop, AI-промпты и error log.</p>
      </div>
      <div class="page-nav reveal">
        ${[
          ["speaking", "Speaking"],
          ["repetition", "Повторение"],
          ["shadowing", "Shadowing"],
          ["conversation", "Разговор"],
          ["prompts", "AI-промпты"],
          ["writing", "Writing"],
          ["errorlog", "Error log"],
          ["pronunciation", "Произношение"]
        ]
          .map(([id, label]) => `<button type="button" class="page-nav-pill" data-scroll-to="practice-${id}">${esc(label)}</button>`)
          .join("")}
      </div>
    </section>

    <section class="section-sm" id="practice-speaking">
      <div class="practice-hero reveal">
        <div class="practice-hero-copy">
          <span class="mini-label">Speaking loop · 25 минут</span>
          <h2>Сначала сказать. Потом разобрать.</h2>
          <p>Не «подумал по-английски», а записал, переслушал, расшифровал и переписал 5 предложений лучше. Потом — re-record через 24–48 часов.</p>
        </div>
        <div class="practice-hero-meta">
          <div><strong>2–3</strong><span>минуты записи</span></div>
          <div><strong>60–90</strong><span>секунд транскрипта</span></div>
          <div><strong>48</strong><span>часов до повтора</span></div>
        </div>
      </div>
      <div class="split-grid">
        <div class="panel reveal">
          <div class="panel-head"><div><span class="mini-label">7 шагов</span><h3>Speaking loop</h3></div>${icon("mic", "panel-icon")}</div>
          <ol class="rich-steps">${P.speakingLoop.map((s) => `<li><strong>${esc(s.title)}</strong>${s.text ? ` — ${md(s.text)}` : ""}</li>`).join("")}</ol>
        </div>
        <div class="panel reveal">
          <div class="panel-head"><div><span class="mini-label">Метрики</span><h3>Что считать</h3></div>${icon("target", "panel-icon")}</div>
          ${renderTable(["Метрика", "Как считать", "Ориентир C1"], P.metrics)}
          <p class="small muted">${esc(P.metricsNote)}</p>
        </div>
      </div>
    </section>

    <section class="section" id="practice-repetition">
      ${sectionHead("01", "Повторение", "Один промпт — три раза", "Это не зубрёжка. Это тренировка fluency: мозг перестаёт тратить ресурс на поиск слов и начинает работать над структурой и интонацией.")}
      <div class="repetition-grid">
        ${P.repetition
          .map(
            (r, i) => `<div class="repetition-step reveal"><span class="mono">${esc(r.day)}</span><div class="repetition-line"><i></i></div><p>${esc(r.text)}</p></div>`
          )
          .join("")}
      </div>
      <p class="section-note reveal">${esc(P.repetitionNote)}</p>
    </section>

    <section class="section" id="practice-shadowing">
      ${sectionHead("02", "Имитация", "Shadowing на 10 минут", "Фокус — одна черта за раз: sentence stress, linking, intonation или отдельный звук.")}
      <div class="split-grid">
        <div class="panel reveal">
          <ol class="rich-steps">${P.shadowing.map((s) => `<li>${md(s)}</li>`).join("")}</ol>
          <p class="small muted">${esc(P.shadowingSources)}</p>
        </div>
        <div class="panel reveal shadow-panel">
          <div class="panel-head"><div><span class="mini-label">Фокус</span><h3>Одна черта</h3></div>${icon("headphones", "panel-icon")}</div>
          <div class="shadow-options">
            ${["Sentence stress", "Linking", "Intonation", "Один звук"].map((s) => `<span class="shadow-option">${esc(s)}</span>`).join("")}
          </div>
          <p class="small muted">Не пытайтесь исправить всё произношение сразу. Один фокус на 10 минут — и через месяц слышно разницу.</p>
          <div class="waveform" aria-hidden="true">${Array.from({ length: 32 }, (_, i) => `<i style="--i:${i}"></i>`).join("")}</div>
        </div>
      </div>
    </section>

    <section class="section" id="practice-conversation">
      ${sectionHead("03", "Люди", "Разговор 2 × 30 минут в неделю", "Мини-урок с преподавателем или партнёром. Приходите с темой и 5 целевыми чанками.")}
      <div class="split-grid">
        <div class="panel reveal">
          <div class="conversation-list">
            ${P.conversation
              .map(
                (c) => `<div class="conversation-item"><span class="mono">${esc(c.time)}</span><p>${esc(c.text)}</p></div>`
              )
              .join("")}
          </div>
          <p class="small muted">${esc(P.conversationNote)}</p>
        </div>
        ${promptCard("Что попросить у преподавателя", P.teacherPrompt, "Приходите с темой и 5 чанками. Просите исправлять 2–3 паттерна, а не всё.", "is-compact")}
      </div>
    </section>

    <section class="section" id="practice-prompts">
      ${sectionHead("04", "AI", "Промпты для разбора", "AI любит льстить. Добавляйте «Be strict. If it is B2, say B2.» И проверяйте спорные исправления в словаре или корпусе.")}
      <div class="prompt-grid">
        ${promptCard("AI-промпт · разбор речи", P.prompts.speech, P.promptNotes.speech)}
        ${promptCard("Follow-up", P.prompts.followup, "Дополнительно можно попросить три вопроса, которые выталкивают в более сложный язык.")}
        ${promptCard("AI-промпт · разбор письма", P.prompts.writing, P.promptNotes.writing)}
        ${promptCard("Строгость", P.prompts.strictness, "Добавьте эту фразу в конец любого промпта, если AI начинает хвалить всё подряд.", "is-short")}
      </div>
    </section>

    <section class="section" id="practice-writing">
      ${sectionHead("05", "Письмо", "Writing loop на 45 минут", "План 5 → черновик 25 → self-edit 10 → feedback 5–10. Rewrite — следующий день, 15 минут.")}
      <div class="split-grid">
        <div class="panel reveal">
          <div class="panel-head"><div><span class="mini-label">45 минут</span><h3>Цикл</h3></div>${icon("pen", "panel-icon")}</div>
          <ol class="rich-steps">${P.writingLoop.map((s) => `<li><strong>${esc(s.title)}</strong>${s.text ? ` — ${esc(s.text)}` : ""}</li>`).join("")}</ol>
          <div class="note">
            <span class="mini-label">Главное</span>
            <p>Черновик — без словаря и без AI. Иначе вы тренируете не письмо, а редактирование чужого текста.</p>
          </div>
        </div>
        <div class="panel reveal">
          <div class="panel-head"><div><span class="mini-label">Self-edit</span><h3>Чек-лист</h3></div>${icon("check", "panel-icon")}</div>
          <div class="task-list checklist-list">
            ${P.selfEdit.map((item, i) => C1.checkBox(`output.checklist.${i}`, item)).join("")}
          </div>
          <p class="small muted">Отметки сохраняются. Пройдите чек-лист до того, как отдавать текст на feedback.</p>
        </div>
      </div>
    </section>

    <section class="section" id="practice-errorlog">
      ${sectionHead("06", "Error log", "Ошибка → правило → повтор", "Раз в неделю выберите 1–2 повторяющиеся ошибки. Не пытайтесь исправлять 20 одновременно — это гарантированный ноль.")}
      ${renderTable(["Дата", "Моя версия", "Правильная версия", "Категория", "Правило/фикс", "Повторить"], P.errorExample)}
      <div class="split-grid errorlog-grid">
        <div class="panel reveal">
          <div class="panel-head"><div><span class="mini-label">Категории</span><h3>Что маркировать</h3></div>${icon("layers", "panel-icon")}</div>
          <div class="category-pills">${P.errorCategories.map((c) => `<span class="tag">${esc(c)}</span>`).join("")}</div>
        </div>
        <div class="panel reveal">
          <div class="panel-head"><div><span class="mini-label">Правило работы</span><h3>Как не утонуть</h3></div>${icon("target", "panel-icon")}</div>
          <ul class="rule-list">${P.errorRules.map((r) => `<li>${md(r)}</li>`).join("")}</ul>
        </div>
      </div>
      <div class="section-tail reveal"><a class="text-link" href="#/tracker">Вести error log в трекере ${icon("arrow")}</a></div>
    </section>

    <section class="section" id="practice-pronunciation">
      ${sectionHead("07", "Произношение", "Пять приоритетов", "Word stress, sentence stress, weak forms, linking, intonation. Раз в месяц — запись одного и того же абзаца.")}
      <div class="pronunciation-grid">
        ${P.pronunciation
          .map(
            (p, i) => `<div class="pronunciation-item reveal"><span class="mono">0${i + 1}</span><p>${md(p)}</p></div>`
          )
          .join("")}
      </div>
      <p class="section-note reveal">${md(P.pronunciationNote)}</p>
    </section>

    <section class="section" id="practice-nofeedback">
      ${sectionHead("08", "Без преподавателя", "Если обратной связи нет", "Feedback должен заканчиваться действием. Ошибка без повторного использования — просто неприятное воспоминание.")}
      <div class="no-feedback-grid">
        ${P.noFeedback
          .map(
            (n, i) => `<div class="no-feedback-item reveal"><span class="mono">0${i + 1}</span><p>${md(n)}</p></div>`
          )
          .join("")}
      </div>
      <div class="quote-band is-inset reveal"><p>${md(P.closing)}</p></div>
    </section>`;
  };

  /* ------------------------------------------------------------
     Trainer actions
     ------------------------------------------------------------ */
  function renderTrainerRoot() {
    const root = document.getElementById("trainer-root");
    if (root) root.innerHTML = renderTrainer();
  }

  function setDeck(deck) {
    state.vocab.deck = deck;
    state.vocab.index = 0;
    state.vocab.flipped = false;
    C1.save();
    renderTrainerRoot();
  }

  function flipCard() {
    state.vocab.flipped = !state.vocab.flipped;
    C1.save();
    const card = document.querySelector(".flashcard");
    if (card) {
      card.classList.toggle("is-flipped", state.vocab.flipped);
      card.setAttribute("aria-pressed", String(state.vocab.flipped));
    }
  }

  function advance(markKnown) {
    const deck = state.vocab.deck;
    const cards = deckCards(deck);
    if (!cards.length) return;
    const idx = C1.clamp(Number(state.vocab.index) || 0, 0, cards.length - 1);
    if (markKnown) {
      state.vocab.known[cards[idx].id] = true;
      if (knownCount(deck) >= cards.length) {
        state.vocab.index = cards.length;
        state.vocab.flipped = false;
        C1.save();
        renderTrainerRoot();
        C1.toast("Колода пройдена. Вернитесь к чанкам в речи.", { icon: "spark" });
        return;
      }
      C1.confetti(window.innerWidth - 80, window.innerHeight - 90, 8);
    }
    state.vocab.index = (idx + 1) % cards.length;
    state.vocab.flipped = false;
    C1.save();
    renderTrainerRoot();
  }

  async function resetDeck() {
    const deck = state.vocab.deck;
    const meta = deckMeta(deck);
    const ok = await C1.askConfirm({
      title: "Сбросить колоду?",
      message: `Отметки «знаю» для колоды «${meta.label}» будут удалены. Сами карточки останутся.`,
      confirmLabel: "Сбросить",
      danger: true
    });
    if (!ok) return;
    deckCards(deck).forEach((c) => {
      delete state.vocab.known[c.id];
    });
    state.vocab.index = 0;
    state.vocab.flipped = false;
    C1.save();
    renderTrainerRoot();
    C1.toast("Колода сброшена");
  }

  C1.Vocab = { renderTrainer, renderTrainerRoot, setDeck, flipCard, advance, resetDeck, deckCards, deckMeta, knownCount };
})();

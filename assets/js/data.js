/* ============================================================
   C1 Language Lab — course content
   Source: english-c1-course/*.md (transcribed, not summarised)
   ============================================================ */
(function () {
  "use strict";

  /* ------------------------------------------------------------
     Course-level content (README + 12-week plan)
     ------------------------------------------------------------ */
  const COURSE = {
    name: "C1 Deep Course",
    tagline: "с B2 к уверенному C1",
    promise:
      "Это не сборник упражнений, а система тренировки: вход → замечание языка → тренировка → аутпут → обратная связь → повтор.",
    audience:
      "Для взрослого человека с B2, который хочет не «сдать тест», а свободно, точно и уместно пользоваться английским.",
    stats: [
      { value: 12, suffix: "", label: "недель" },
      { value: 4, suffix: "", label: "модуля" },
      { value: 60, suffix: "–90", label: "минут в день" },
      { value: 450, suffix: "–700", label: "живых чанков" }
    ],
    outcomes: [
      "Понимать длинные сложные тексты и подтекст: новости, лекции, подкасты, литературу.",
      "Говорить спонтанно и связно на сложные темы, без постоянных пауз на поиск слова.",
      "Перефразировать мысль, если не хватает слова, не разрушая речь.",
      "Писать аргументированные тексты в разных регистрах: эссе, письмо, memo, summary.",
      "Замечать и исправлять свои ошибки, а не повторять их годами.",
      "Иметь личный банк 450–700 живых коллокаций и конструкций, из которых 180–220 — в активном использовании."
    ],
    principles: [
      {
        n: "01",
        title: "Вход на пределе, но не за пределом",
        text: "Понимание 90–95%, но темп, лексика или синтаксис ощутимо сложные. Если понимаешь всё без усилий — источник слишком лёгкий."
      },
      {
        n: "02",
        title: "Аутпут под давлением",
        text: "Таймер, запись, дедлайн. Не «подумал по-английски», а сказал или написал — и переслушал/перечитал."
      },
      {
        n: "03",
        title: "Петля обратной связи",
        text: "Ошибка → лог → правило или чанк → повторное использование. Без этого одинаковые ошибки живут годами."
      },
      {
        n: "04",
        title: "Интервальное повторение",
        text: "1–3–7–21 день. Anki — не для всего, а для коллокаций и конструкций."
      },
      {
        n: "05",
        title: "Имитация",
        text: "Shadowing и copywork: сначала скопировать чужую речь или стиль, потом присвоить."
      },
      {
        n: "06",
        title: "Измерение",
        text: "Раз в 2–4 недели — одни и те же задачи. Ощущение прогресса врёт, метрики — меньше."
      }
    ],
    quickStart: [
      "Пройди диагностику W0. Не готовься, не пользуйся словарём. Сохрани результаты.",
      "Заведи Anki и одну колоду «C1 chunks». Шаблон карточек — в системе лексики.",
      "Выбери по одному источнику: подкаст, издание, YouTube-канал. Больше пока не нужно.",
      "Открой Week 1 в модуле Precision и сделай первый input-день.",
      "Заведи трекер — заполни первую строку."
    ],
    rules: [
      "**80% выполнения > 100% идеальности.** Пропустил день — не начинай заново, продолжай со следующего.",
      "**Не переводи всё.** Перевод — точечный инструмент. Понимание должно рождаться из контекста.",
      "**Каждый день — минимум один продукт:** 2-минутная запись, абзац, summary, 5 предложений с новыми чанками.",
      "**Английский не учится, он используется.** Чем больше реальных задач, тем быстрее.",
      "**Словарь — не цель.** Цель — уметь сказать нужное в нужный момент.",
      "**Одна тема — один фокус.** Не пытайся исправлять всё сразу. 1–2 повторяющиеся ошибки за раз."
    ],
    weeklyRhythm: [
      { day: "Пн", focus: "Input + vocabulary", what: "Статья: 2 прохода, 10–15 чанков, 10 трансформаций" },
      { day: "Вт", focus: "Output: speaking", what: "Запись 2–3 мин, разбор, транскрипт, re-record через 48 ч" },
      { day: "Ср", focus: "Input + language clinic", what: "Подкаст/лекция + грамматический фокус недели" },
      { day: "Чт", focus: "Output: writing", what: "План 5 мин → черновик 25 мин → self-edit → feedback" },
      { day: "Пт", focus: "Intensive listening + pronunciation", what: "Dictation 60 сек, shadowing 10 мин, error log" },
      { day: "Сб", focus: "Review + re-record", what: "Anki, повторение задачи, недельный self-check" },
      { day: "Вс", focus: "Rest / extensive input", what: "Сериал, подкаст или книга для удовольствия, без разбора" }
    ],
    session90: [
      { time: "10 мин", title: "Review", text: "Anki + просмотр error log: что повторяется." },
      { time: "30 мин", title: "Input", text: "Статья или подкаст с транскриптом. Первый проход без словаря, второй — с выделением чанков. Максимум 15 новых единиц." },
      { time: "20 мин", title: "Language clinic", text: "Фокус модуля: 10 трансформаций + 5 собственных предложений." },
      { time: "20 мин", title: "Output", text: "Запись речи или абзац письма. Всегда с таймером." },
      { time: "10 мин", title: "Wrap-up", text: "Записать 3 ошибки, 3 чанка, выбрать задачу на завтра." }
    ],
    timeVersions: {
      "45": {
        label: "45 минут",
        text: "10 review + 20 input + 10 clinic + 5 output/log.",
        note: "Минимальная рабочая версия. Цепочка важнее объёма."
      },
      "90": {
        label: "90 минут",
        text: "Стандарт: 10 review + 30 input + 20 clinic + 20 output + 10 wrap-up.",
        note: "Полная сессия, описанная в плане."
      },
      "120": {
        label: "120+ минут",
        text: "Стандарт + 30 мин extensive input (без разбора) + 10 мин shadowing.",
        note: "Добавляй только если есть ресурс. Не геройствуй."
      }
    },
    checkpoints: [
      {
        id: "w0",
        label: "W0",
        title: "Диагностика",
        text: "Пройди диагностику полностью. Сохрани таблицу — к ней мы вернёмся на W4, W8 и W12."
      },
      {
        id: "w4",
        label: "W4",
        title: "Промежуточный замер",
        text: "Те же 3 speaking-промпта, новое эссе на тему модуля за 40 минут, оценка по рубрике /25, три повторяющиеся ошибки."
      },
      {
        id: "w8",
        label: "W8",
        title: "Промежуточный замер",
        text: "3-минутная запись, 300-словное эссе, сравнение error log, обновление таблицы метрик."
      },
      {
        id: "w12",
        label: "W12",
        title: "Финальный замер",
        text: "Те же 3 промпта и то же эссе, что на W0. Языковой тест ещё раз. Финальная таблица и рефлексия."
      }
    ],
    progression: [
      "**80% сессий выполнено — неделя зачтена.** Не гонись за идеалом.",
      "**Сначала аутпут, потом новый инпут.** Если времени мало, лучше сказать 2 минуты, чем прочитать ещё одну статью.",
      "**Одна-две ошибки в фокусе.** Выбери повторяющийся паттерн и работай с ним 2 недели.",
      "**Если language clinic не получается — повтори его.** Но не более двух недель: дальше двигайся, навык дозреет в контексте.",
      "**Не меняй источники каждую неделю.** Один подкаст и одно издание хотя бы 3–4 недели.",
      "**Раз в неделю — честный self-check.** Не «вроде норм», а конкретно: что могу, чего не могу."
    ],
    after: [
      { title: "Повтор с новыми темами", text: "Те же модули, другие статьи и эссе. Самый простой способ закрепить C1." },
      { title: "Exam prep", text: "C1 Advanced (CAE) или IELTS 7+. Официальные past papers, Writing и Speaking criteria; одно эссе в неделю — exam-задание." },
      { title: "Maintenance", text: "30 минут в день: 15 input + 10 output + 5 review. Плюс один длинный разговор в неделю." },
      { title: "Project-based", text: "Презентация, подкаст, блог, научная статья, собеседование. Реальный проект держит мотивацию лучше учебника." }
    ],
    files: [
      ["00-diagnostic.md", "Стартовая диагностика и рубрики для замеров"],
      ["01-12-week-plan.md", "Обзор 12 недель, недельный ритм, чекпоинты"],
      ["02-modules/module-1-precision.md", "Недели 1–3: точность и регистр"],
      ["02-modules/module-2-argument.md", "Недели 4–6: аргумент и сложный синтаксис"],
      ["02-modules/module-3-nuance.md", "Недели 7–9: нюансы, модальность, идиомы"],
      ["02-modules/module-4-mastery.md", "Недели 10–12: стиль, синтез, fluency"],
      ["03-vocabulary-system.md", "Как собирать, учить и активировать лексику"],
      ["04-output-and-feedback.md", "Speaking/writing петли, промпты, error log"],
      ["05-resources.md", "Курированные источники и инструменты"],
      ["06-tracker.md", "Трекер, метрики, чекпоинты, рефлексия"]
    ],
    afterNote:
      "Курс заканчивается не тогда, когда прочитаны файлы, а когда новые конструкции начинают вылетать сами."
  };

  /* ------------------------------------------------------------
     Modules, clinics, weeks
     ------------------------------------------------------------ */
  const MODULES = [
    {
      id: "precision",
      num: "01",
      name: "Precision",
      weeksLabel: "Weeks 1–3",
      weekNums: [1, 2, 3],
      goal:
        "перейти из «меня понимают» в «я говорю именно то, что хочу, и так, как нужно». Точность важнее количества слов.",
      themes: "работа и амбиции, города, технологии и внимание",
      summary: "Говорить точно и уместно. Регистр, коллокации, номинализация, осторожные утверждения.",
      accent: "acid",
      clinics: [
        {
          id: "register",
          num: "01",
          title: "Регистр",
          blocks: [
            { type: "p", text: "Формальный английский — не про длинные слова, а про точность, дистанцию и уместность." },
            {
              type: "table",
              head: ["Разговорно / B2", "Нейтрально / C1"],
              rows: [
                ["a lot of people", "a significant proportion of the population"],
                ["get better", "improve / enhance"],
                ["find out", "establish / determine"],
                ["put off", "postpone"],
                ["go up", "rise / increase"],
                ["kids", "children / young people"],
                ["stuff", "materials / factors / issues"],
                ["I think", "In my view / It seems to me / I would argue"],
                ["but", "however / that said / nevertheless"],
                ["so", "therefore / consequently / as a result"],
                ["really important", "crucial / pivotal / paramount"],
                ["a big problem", "a pressing issue / a major drawback"]
              ]
            },
            {
              type: "note",
              label: "Правило",
              text: "формальный стиль ≠ нагромождение слов. «Due to the fact that» хуже, чем «because». «Utilise» не всегда лучше, чем «use»."
            },
            {
              type: "drill",
              text: "перепиши 8 предложений в нейтрально-формальном регистре, сохранив смысл. Например: «A lot of people think kids spend too much time on their phones.» → «Many people believe that children spend excessive amounts of time on their phones.»"
            }
          ]
        },
        {
          id: "nominalisation",
          num: "02",
          title: "Номинализация",
          blocks: [
            { type: "p", text: "Превращение действия в существительное делает письмо плотнее и формальнее." },
            {
              type: "list",
              items: [
                "Prices rose sharply. → **There was a sharp rise in prices.**",
                "The government decided to ban cars. → **The government's decision to ban cars…**",
                "Demand increased because incomes grew. → **The increase in demand was driven by rising incomes.**",
                "The company failed to meet the deadline. → **The company's failure to meet the deadline…**"
              ]
            },
            { type: "p", text: "**Где использовать:** эссе, отчёты, summary, memo." },
            {
              type: "p",
              text: "**Где не использовать:** художественный текст, разговорная речь, места, где важен деятель («The government decided», а не «the government's decision» — если дальше важно, кто именно принял решение)."
            },
            {
              type: "drill",
              text: "8 трансформаций в обе стороны + 5 собственных предложений о работе, городе и технологиях."
            }
          ]
        },
        {
          id: "hedging",
          num: "03",
          title: "Hedging и boosting",
          blocks: [
            {
              type: "p",
              text: "C1-говорящий умеет дозировать уверенность. Не «This causes…», а «This may contribute to…»."
            },
            { type: "h", text: "Лестница осторожности (от сильного к слабому)" },
            {
              type: "steps",
              items: [
                "X causes Y.",
                "X contributes to Y.",
                "X may contribute to Y.",
                "There is some evidence that X contributes to Y.",
                "X is widely thought to contribute to Y."
              ]
            },
            {
              type: "p",
              text: "**Полезные hedges:** arguably, to some extent, it could be argued that, there is a tendency for, it is worth noting that, on the face of it."
            },
            {
              type: "p",
              text: "**Boosters:** clearly, undeniably, precisely, above all, undoubtedly. Один на абзац — максимум."
            },
            {
              type: "drill",
              text: "возьми 6 утверждений и напиши по две версии — осторожную академическую и уверенную авторскую."
            }
          ]
        }
      ],
      weeks: [
        {
          n: 1,
          module: "precision",
          theme: "Work, ambition, money",
          output: "Эссе + 2-мин монолог",
          focusSummary: "Регистр, номинализация, hedges",
          input: [
            "The Economist: любая свежая статья о работе, продуктивности или амбициях (если есть аудиоверсия — слушай параллельно).",
            "BBC Global News Podcast: сегмент 15–20 минут.",
            "Guardian Long Read о карьере, выгорании или неравенстве."
          ],
          inputNote:
            "Как читать: первый проход без словаря, второй — с выделением 10–15 чанков. Не выписывай всё незнакомое.",
          vocab: [
            "career trajectory", "a sense of purpose", "financial security", "to climb the corporate ladder",
            "work-life balance", "to burn out", "a dead-end job", "to take a pay cut", "job satisfaction",
            "to be driven by", "a vested interest", "to strike a balance", "the rat race", "to make ends meet",
            "a lucrative career", "to weigh up the pros and cons", "to take its toll"
          ],
          focusExamples: [],
          speaking: [
            "**2 минуты:** «Is ambition overrated?» Запиши, разбери, перезапиши через 48 часов.",
            "**3 минуты с AI или преподавателем:** «Would you trade 20% of your salary for 20% more free time? Why?»"
          ],
          writing: {
            words: "250–300 слов",
            prompt:
              "Some people change careers several times; others value stability. Discuss the advantages of each approach and give your opinion."
          },
          listening: [
            "BBC-сегмент: выпиши 5 чанков, перескажи вслух 60 секунд. Shadowing 60-секундного фрагмента с фокусом на sentence stress."
          ],
          selfCheck:
            "Можешь объяснить свои карьерные приоритеты, используя 8 чанков, без внутреннего перевода? Если нет — повтори их вслух 5 раз в разных предложениях.",
          checkpoint: null
        },
        {
          n: 2,
          module: "precision",
          theme: "Cities, housing, transport",
          output: "Оценка политики",
          focusSummary: "Номинализация, пассив процессов",
          input: [
            "Guardian: статья о городах, жилье или транспорте.",
            "99% Invisible: эпизод об urban design.",
            "Локальные новости твоего города на английском (если есть)."
          ],
          inputNote: "",
          vocab: [
            "urban sprawl", "affordable housing", "to commute", "congestion", "public transport network",
            "to revitalize", "a sense of community", "green spaces", "to price out", "rental market",
            "infrastructure", "within walking distance", "housing shortage", "to curb traffic",
            "pedestrian-friendly", "to pave the way for"
          ],
          focusExamples: [
            "The area **has been redeveloped** over the past decade.",
            "The new policy **is designed to** ease congestion.",
            "**There has been** a marked increase in rent.",
            "Residents **have been priced out of** the neighbourhood."
          ],
          speaking: [
            "**3 минуты:** «Should city centres be car-free?» Сначала аргументы «за», потом честно steelman аргументы «против».",
            "**2 минуты:** опиши главную проблему своего города без слов «very big problem»."
          ],
          writing: {
            words: "250–300 слов",
            prompt:
              "Evaluate a policy designed to tackle housing shortages in large cities. What are its strengths and weaknesses?"
          },
          listening: [
            "99% Invisible: 60 секунд dictation (слушай и записывай), затем сравни с транскриптом. Перескажи эпизод в 3 предложениях с 3 чанками."
          ],
          selfCheck:
            "Умеешь описать городскую проблему в формальном регистре и предложить решение, не скатываясь в разговорные «a lot of, big, get better»?",
          checkpoint: null
        },
        {
          n: 3,
          module: "precision",
          theme: "Technology, attention, AI",
          output: "Взвешенное эссе",
          focusSummary: "Hedging, «it is + adj + that»",
          input: [
            "Aeon или The Conversation: статья о внимании, соцсетях или AI.",
            "TED talk о внимании или искусственном интеллекте (с транскриптом).",
            "BBC Tech / TechCrunch: новость и анализ."
          ],
          inputNote: "",
          vocab: [
            "to be glued to", "attention span", "digital detox", "algorithmic feed", "to monetize attention",
            "screen time", "to have a detrimental effect on", "a double-edged sword", "to gain traction",
            "to regulate", "data privacy", "to be prone to", "the flip side", "to take a toll on",
            "to be at odds with", "to keep pace with"
          ],
          focusExamples: [
            "**It is arguable that** social media has reshaped public discourse.",
            "**It is widely assumed that** attention spans are shrinking.",
            "**There is growing evidence that** constant notifications impair focus.",
            "**This may, to some extent,** explain the rise in anxiety."
          ],
          speaking: [
            "**3 минуты:** «Is AI a threat to human creativity?»",
            "**2 минуты:** steelman противоположную точку зрения. Это тренирует гибкость и уступку."
          ],
          writing: {
            words: "250–300 слов",
            prompt: "Evaluate the claim that social media has harmed our ability to concentrate."
          },
          listening: [
            "TED talk: заметки без субтитров, затем summary вслух 90 секунд. Найди в транскрипте 3 hedging-фразы и используй их в своём summary."
          ],
          selfCheck:
            "Можешь сделать утверждение о технологиях, которое звучит уверенно, но не категорично? Например, «The evidence suggests…», а не «Everybody knows…».",
          checkpoint: null
        }
      ],
      checkpoint: {
        title: "Module checkpoint — конец W3",
        intro: "**5-минутная запись:** «Which technology has changed your life most, for better or worse?»",
        requirements: [
          "10 чанков из модуля;",
          "минимум 2 hedges;",
          "минимум 1 номинализация;",
          "1 уступка («Admittedly…, but…»)."
        ],
        after:
          "Оцени себя по рубрике речи из диагностики. Запиши 3 ошибки в error log."
      },
      errorFocus: [
        "Сбои регистра: разговорные слова в эссе.",
        "Артикли и предлоги внутри выученных чанков.",
        "Слишком категоричные утверждения без hedging.",
        "Повтор «very + прилагательное» вместо точного слова."
      ],
      success: [
        "в записи спонтанно появляются 8–10 чанков;",
        "в эссе нет разговорного регистра;",
        "ты замечаешь свои категоричные фразы и смягчаешь их;",
        "номинализация не превращает текст в канцелярит."
      ]
    },
    {
      id: "argument",
      num: "02",
      name: "Argument",
      weeksLabel: "Weeks 4–6",
      weekNums: [4, 5, 6],
      goal:
        "строить аргумент, который не рассыпается от первого возражения. Уметь уступать, парировать и удерживать линию.",
      themes: "образование, медиа и правда, неравенство",
      summary: "Строить и разбирать аргументы. Уступка, conditionals, инверсия, структура абзаца.",
      accent: "amber",
      clinics: [
        {
          id: "concession",
          num: "01",
          title: "Уступка и контраргумент",
          blocks: [
            {
              type: "p",
              text: "Сильный аргумент всегда признаёт слабое место противоположной позиции — и показывает, почему это не меняет вывод."
            },
            {
              type: "list",
              items: [
                "**While** X is true, it does not follow that Y.",
                "**Admittedly,** … **However,** …",
                "**Critics argue that** … **There is some merit in this, but** …",
                "**This overlooks the fact that** …",
                "**Even if** …, the underlying problem remains.",
                "**It is true that** … **That said,** …",
                "**Granted,** … **All the same,** …",
                "**To be fair,** … **Yet** …"
              ]
            },
            {
              type: "drill",
              text: "возьми 5 спорных утверждений («Remote work is more productive», «University should be free», «Social media does more harm than good») и напиши к каждому уступку + парирование в 2–3 предложениях."
            }
          ]
        },
        {
          id: "conditionals",
          num: "02",
          title: "Conditionals",
          blocks: [
            {
              type: "p",
              text: "На C1 нужны не только first/second/third, но и смешанные и инвертированные формы."
            },
            { type: "h", text: "Mixed conditionals" },
            {
              type: "list",
              items: [
                "If I **had invested** in 2010, I **would be** wealthy now. (прошлое → настоящее)",
                "If she **were** more organised, she **would have finished** the project. (настоящее → прошлое)"
              ]
            },
            { type: "h", text: "Инверсия" },
            {
              type: "list",
              items: [
                "**Had I known** about the deadline, I would have acted differently.",
                "**Were it not for** her support, I would have quit.",
                "**But for** the subsidy, the project would have collapsed.",
                "**Should you need** further information, please contact me."
              ]
            },
            { type: "p", text: "**Другие связки:** provided that, as long as, unless, otherwise, in the event of." },
            {
              type: "drill",
              text: "10 трансформаций из обычных conditionals в инвертированные и смешанные. Затем 3 собственных предложения о работе, образовании и городе."
            }
          ]
        },
        {
          id: "inversion",
          num: "03",
          title: "Инверсия и эмфаза",
          blocks: [
            {
              type: "p",
              text: "Инверсия — мощный инструмент, но в эссе она должна появляться 1–2 раза, а не в каждом абзаце."
            },
            {
              type: "list",
              items: [
                "**Not only did** costs rise, **but** quality also fell.",
                "**Rarely have I** seen such a poorly designed policy.",
                "**Under no circumstances should** the state interfere in private choices.",
                "**So great was the demand that** the system crashed.",
                "**Only when** the data was published **did** the scale of the problem become clear."
              ]
            },
            { type: "h", text: "Cleft sentences" },
            {
              type: "list",
              items: [
                "**What matters most is** not the speed, but the direction.",
                "**It was the lack of funding that** doomed the project.",
                "**The reason why** people distrust the media **is that** …"
              ]
            },
            {
              type: "drill",
              text: "8 трансформаций; используй 2 конструкции в недельном эссе."
            }
          ]
        },
        {
          id: "paragraph",
          num: "04",
          title: "Архитектура абзаца",
          blocks: [
            { type: "p", text: "Один абзац — одна идея. Структура:" },
            {
              type: "steps",
              items: [
                "**Claim** — topic sentence с позицией, а не с фактом.",
                "**Evidence** — данные, пример, источник.",
                "**Interpretation** — что это значит.",
                "**Concession** — что может возразить оппонент.",
                "**Synthesis** — почему твой вывод всё равно держится."
              ]
            },
            {
              type: "compare",
              weakLabel: "Слабый абзац",
              weak:
                "«Another reason is that education is important. For example, many people study. Also, it helps the economy.»",
              strongLabel: "Сильный абзац",
              strong:
                "«Free university education is often justified on the grounds of social mobility. Yet the evidence suggests that subsidising tuition alone does little to widen access: students from low-income families are disproportionately held back by living costs and weak schooling. Admittedly, fees are a barrier, but removing them without addressing those deeper constraints mainly benefits middle-class families. A targeted grant system would therefore be more effective than a blanket subsidy.»"
            },
            {
              type: "drill",
              text: "перепиши один слабый абзац из своего старого текста по этой схеме."
            }
          ]
        }
      ],
      weeks: [
        {
          n: 4,
          module: "argument",
          theme: "Education",
          output: "Эссе + чекпоинт W4",
          focusSummary: "Уступка, mixed conditionals",
          input: [
            "The Conversation или Guardian: статья об образовании, университетах, EdTech.",
            "BBC: сегмент об образовательной политике.",
            "TED talk о том, как люди учатся."
          ],
          inputNote: "",
          vocab: [
            "rote learning", "critical thinking", "curriculum", "to equip students with", "vocational training",
            "to fall short of", "a level playing field", "to widen the gap", "tuition fees", "to be entitled to",
            "lifelong learning", "to tailor to", "an asset", "to hold sb back", "to reap the benefits",
            "a case in point"
          ],
          focusExamples: [],
          speaking: [
            "**3 минуты:** «Should university education be free?»",
            "**5 минут с AI:** дебаты, где AI занимает противоположную позицию. Твоя задача — 2 аргумента + 1 уступка + 1 парирование."
          ],
          writing: {
            words: "280–320 слов",
            prompt:
              "Some believe higher education should be free for all; others argue students should contribute. Discuss both views and give your opinion."
          },
          listening: [
            "Intelligence Squared или похожие дебаты: выпиши структуру «claim → evidence → concession → rebuttal» для одной стороны."
          ],
          selfCheck: null,
          checkpoint: {
            title: "Checkpoint W4",
            items: [
              "Запиши те же 3 speaking-промпта, что на W0.",
              "Напиши новое эссе на тему образования за 40 минут (не то, что уже писал).",
              "Оцени по рубрике /25. Сравни с W0.",
              "Выпиши 3 повторяющиеся ошибки."
            ]
          }
        },
        {
          n: 5,
          module: "argument",
          theme: "Media, truth, bias",
          output: "Opinion essay",
          focusSummary: "Инверсия, discourse markers",
          input: [
            "The Guardian / Reuters: анализ медиа или новость.",
            "BBC Global News: сегмент о дезинформации.",
            "The Conversation: статья о media literacy."
          ],
          inputNote: "",
          vocab: [
            "to shape public opinion", "misinformation", "to fact-check", "editorial bias", "to hold sb accountable",
            "a news outlet", "to go viral", "to be driven by clicks", "media literacy", "to distort",
            "a vested interest", "to call sth into question", "the jury is still out", "to set the agenda",
            "to be susceptible to", "a grain of truth"
          ],
          focusExamples: [
            "**According to** the report, …",
            "**As the author puts it,** …",
            "**While** the outlet claims X, **the data suggest** Y.",
            "**That said,** the study has limitations.",
            "**By contrast,** …",
            "**To that end,** …"
          ],
          speaking: [
            "**3 минуты:** «To what extent do the media shape public opinion?»",
            "**2 минуты:** возьми одну новость и назови возможный фрейминг: что подчёркнуто, что опущено."
          ],
          writing: {
            words: "280–320 слов",
            prompt: "Evaluate the claim that social media has made public debate less informed."
          },
          listening: [
            "Сравни освещение одной и той же новости в двух изданиях. Запиши 5 различий в лексике и фрейминге."
          ],
          selfCheck: null,
          checkpoint: null
        },
        {
          n: 6,
          module: "argument",
          theme: "Inequality",
          output: "Дебаты + эссе",
          focusSummary: "Conditionals, counterargument",
          input: [
            "The Economist: статья о неравенстве, налогах или социальной мобильности.",
            "Guardian Long Read: история о бедности или классе.",
            "BBC: сегмент о стоимости жизни."
          ],
          inputNote: "",
          vocab: [
            "the wealth gap", "social mobility", "to be disadvantaged", "a safety net", "redistribution",
            "to level the playing field", "to bear the brunt", "to lift people out of poverty", "a living wage",
            "to fall behind", "systemic", "to entrench", "a widening divide", "to be disproportionately affected",
            "to address the root causes", "on balance"
          ],
          focusExamples: [
            "**If** the state did nothing, the gap **would widen** further.",
            "**Were** benefits cut, millions **would fall** below the poverty line.",
            "**On balance,** the evidence favours targeted intervention.",
            "**All things considered,** …",
            "**The extent to which** this is fair **is debatable.**"
          ],
          speaking: [
            "**6 минут:** дебаты «Should governments cap personal wealth?» Подготовь 3 аргумента и 2 уступки. Запиши.",
            "**2 минуты:** объясни, почему неравенство может быть и стимулом, и проблемой."
          ],
          writing: {
            words: "280–320 слов",
            prompt: "To what extent is inequality an inevitable feature of a market economy?"
          },
          listening: [
            "The Economist Podcasts: выпиши 5 причинно-следственных утверждений и оцени, какие доказательства за ними стоят."
          ],
          selfCheck: null,
          checkpoint: null
        }
      ],
      checkpoint: {
        title: "Module checkpoint — конец W6",
        intro: "**6-минутная запись дебатов** на тему неравенства или медиа. Требования:",
        requirements: [
          "чёткая структура: тезис → 2 аргумента → уступка → парирование → вывод;",
          "10 чанков модуля;",
          "2 сложные конструкции: inversion или mixed conditional;",
          "минимум 1 источник с атрибуцией («According to…»)."
        ],
        after:
          "Оцени себя по рубрике речи и запиши, где аргумент просел: логика, лексика, грамматика или беглость."
      },
      errorFocus: [
        "Смешение conditional forms.",
        "Инверсия без инверсии: «Not only costs rose…» вместо «Not only did costs rise…».",
        "Слишком много связок: «Firstly, secondly, moreover, furthermore» в каждом абзаце.",
        "Абзацы без topic sentence.",
        "Уступка, которая случайно уничтожает собственный тезис."
      ],
      success: [
        "Ты можешь за 60 секунд сформулировать позицию, 2 аргумента и 1 контраргумент.",
        "В эссе есть настоящая уступка, а не декоративная.",
        "Conditionals и inversion используются уместно, а не для галочки.",
        "Абзацы имеют ясную функцию, а не просто «текст идёт»."
      ]
    },
    {
      id: "nuance",
      num: "03",
      name: "Nuance",
      weeksLabel: "Weeks 7–9",
      weekNums: [7, 8, 9],
      goal:
        "говорить не только правильно, но и точно по смыслу. Различать уверенность и осторожность, факт и оценку, иронию и серьёзность.",
      themes: "отношения, здоровье и риск, культура и идентичность",
      summary: "Выражать оттенки. Модальность, subjunctive, participle clauses, идиомы, ирония.",
      accent: "acid",
      clinics: [
        {
          id: "modality",
          num: "01",
          title: "Модальность и вероятность",
          blocks: [
            {
              type: "p",
              text: "Одна и та же мысль может звучать как факт, предположение или сомнение. C1 — это умение выбрать нужную степень."
            },
            { type: "h", text: "Deduction" },
            {
              type: "list",
              items: [
                "She **must be** exhausted. (уверен)",
                "She **may/might/could be** exhausted. (возможно)",
                "She **can't be** exhausted — she slept ten hours. (уверен в обратном)"
              ]
            },
            { type: "h", text: "Probability" },
            {
              type: "list",
              items: [
                "**It is likely/unlikely that** …",
                "**There is a strong possibility that** …",
                "**The chances are that** …",
                "**Arguably,** …",
                "**To some degree,** …"
              ]
            },
            { type: "h", text: "Obligation vs expectation" },
            {
              type: "list",
              items: [
                "You **should** apologise. (совет)",
                "You **ought to** apologise. (моральный долг)",
                "You **are supposed to** apologise. (ожидание/правило)",
                "You **are expected to** apologise. (внешнее ожидание)"
              ]
            },
            {
              type: "drill",
              text: "перепиши 8 предложений с разной степенью уверенности — от «это точно» до «это маловероятно»."
            }
          ]
        },
        {
          id: "subjunctive",
          num: "02",
          title: "Subjunctive и формальные структуры",
          blocks: [
            {
              type: "p",
              text: "Subjunctive в современном английском живёт в устойчивых формулах. Их стоит узнавать и использовать в формальном письме."
            },
            {
              type: "list",
              items: [
                "**It is essential/vital/imperative that** every candidate **be** informed.",
                "**I suggest that** she **take** a different approach.",
                "**It is important that** the report **not be** published yet.",
                "**If I were to** start again, I would do it differently.",
                "**Were I in your position,** I would wait.",
                "**Be that as it may,** the decision stands.",
                "**Whether or not** it succeeds, we will learn something."
              ]
            },
            {
              type: "drill",
              text: "6 трансформаций; используй 2 структуры в недельном эссе."
            }
          ]
        },
        {
          id: "participle",
          num: "03",
          title: "Participle clauses",
          blocks: [
            {
              type: "p",
              text: "Причастные обороты делают письмо и речь более взрослыми — но только если они не создают двусмысленность."
            },
            {
              type: "list",
              items: [
                "**Having finished** the report, she went home.",
                "**Faced with** mounting criticism, the company withdrew the ad.",
                "**Not knowing** what to say, I stayed silent.",
                "**The results, published last week,** suggest a different conclusion.",
                "**Compared with** last year, sales have doubled.",
                "**Given that** resources are limited, priorities must change."
              ]
            },
            {
              type: "note",
              label: "Ошибка",
              text: "«Walking down the street, the building looked old» — здание не может идти. Подлежащее главного предложения должно быть тем же деятелем."
            },
            {
              type: "drill",
              text: "соедини 8 пар предложений в одно с participle clause. Проверь, что деятель совпадает."
            }
          ]
        },
        {
          id: "idioms",
          num: "04",
          title: "Идиомы и метафора",
          blocks: [
            {
              type: "p",
              text: "Идиомы добавляют естественность, но только в дозировке. Правило: **1–2 идиомы на 300 слов**, и только если ты слышал их в живой речи."
            },
            {
              type: "idioms",
              items: [
                { phrase: "a double-edged sword", ru: "палка о двух концах" },
                { phrase: "the jury is still out", ru: "решение ещё не принято" },
                { phrase: "to bear the brunt of", ru: "принять основной удар" },
                { phrase: "to pave the way for", ru: "проложить дорогу" },
                { phrase: "a case in point", ru: "показательный пример" },
                { phrase: "to take its toll", ru: "давать о себе знать, изнашивать" },
                { phrase: "to fall short of", ru: "не дотягивать до" },
                { phrase: "to strike a balance", ru: "найти баланс" },
                { phrase: "to be at odds with", ru: "противоречить" },
                { phrase: "to gain traction", ru: "набирать популярность" },
                { phrase: "the flip side", ru: "обратная сторона" },
                { phrase: "to weigh up", ru: "взвешивать" },
                { phrase: "to come to terms with", ru: "смириться/принять" },
                { phrase: "to draw a distinction", ru: "провести различие" },
                { phrase: "to bridge the gap", ru: "сократить разрыв" }
              ]
            },
            { type: "h", text: "Метафоры в эссе" },
            {
              type: "p",
              text: "«a wealth of evidence», «a flood of applications», «the backbone of the economy», «a recipe for failure», «navigate uncertainty», «a catalyst for change». Одна метафора на текст — достаточно."
            },
            {
              type: "drill",
              text: "выбери 8 идиом и составь с каждой по одному предложению о своей жизни или работе. Не бери идиомы, которые не можешь представить в реальной речи."
            }
          ]
        }
      ],
      weeks: [
        {
          n: 7,
          module: "nuance",
          theme: "Relationships",
          output: "Нарратив + монолог",
          focusSummary: "Модальность, participle clauses",
          input: [
            "The Moth или This American Life: история об отношениях.",
            "Guardian: статья о дружбе, одиночестве или семье.",
            "Подкаст с естественной разговорной речью (Luke's English Podcast, All Ears English)."
          ],
          inputNote: "",
          vocab: [
            "to have a lot in common", "to drift apart", "to hit it off", "to see eye to eye",
            "to make compromises", "a support network", "to be there for sb", "to fall out with",
            "to patch things up", "an acquaintance", "to bond over", "to take sb for granted",
            "to draw a distinction", "to come to terms with", "unconditional support", "to strike a chord"
          ],
          focusExamples: [
            "**Having drifted apart** for years, they reconnected at a wedding.",
            "**Not wanting to hurt her feelings,** he said nothing.",
            "**She might have misunderstood** the message.",
            "**It must have been** difficult for him to apologise."
          ],
          speaking: [
            "**3 минуты:** «Describe a relationship that changed your perspective. What did you learn?»",
            "**2 минуты:** расскажи ту же историю, но с другой эмоциональной оценкой. Это тренирует tone."
          ],
          writing: {
            words: "300 слов",
            prompt: "Write about a misunderstanding that changed a relationship. What did you understand only later?",
            note:
              "Нарратив + рефлексия: покажи, а не объясняй. Используй 2 participle clause и 2 модальных конструкции для интерпретации."
          },
          listening: [
            "История The Moth: выпиши 10 фраз, которые звучат естественно, но не из учебника. Shadowing 90 секунд с фокусом на интонацию."
          ],
          selfCheck:
            "Можешь рассказать историю, где эмоция выражена через выбор слов и интонацию, а не через «I was very happy/sad»?",
          checkpoint: null
        },
        {
          n: 8,
          module: "nuance",
          theme: "Health and risk",
          output: "Оценка рисков + чекпоинт W8",
          focusSummary: "Subjunctive, hedging",
          input: [
            "BBC Inside Health или Science Podcast: эпизод о профилактике, питании или рисках.",
            "The Conversation: статья о public health.",
            "Guardian: материал о mental health."
          ],
          inputNote: "",
          vocab: [
            "to be prone to", "a predisposition", "preventive measures", "to pose a risk", "side effects",
            "to weigh the risks against the benefits", "informed consent", "to take a toll on mental health",
            "a sedentary lifestyle", "to be on the rise", "to mitigate", "a chronic condition", "to recover from",
            "to relapse", "a wake-up call", "prevention is better than cure"
          ],
          focusExamples: [
            "**It is vital that** patients **be** fully informed.",
            "**There is some evidence that** long hours **may** worsen mental health.",
            "**The extent to which** screening saves lives **remains contested.**",
            "**It is worth noting that** correlation is not causation."
          ],
          speaking: [
            "**3 минуты:** «Should governments nudge people towards healthier choices?»",
            "**2 минуты:** объясни риск, которого сам избегаешь, и почему. Используй hedging."
          ],
          writing: {
            words: "300 слов",
            prompt: "Assess the claim that preventive healthcare is better value for money than treatment."
          },
          listening: [
            "Медицинский подкаст: выпиши 5 утверждений и отметь, где звучит caveat, а где — уверенность. Перескажи с сохранением оговорок."
          ],
          selfCheck: null,
          checkpoint: {
            title: "Checkpoint W8",
            items: [
              "**3-минутная запись** на тему здоровья или риска.",
              "**300-словное эссе** из текущей недели, оценка по рубрике.",
              "Сравни error log: какие ошибки исчезли, какие остались.",
              "Обнови таблицу метрик."
            ]
          }
        },
        {
          n: 9,
          module: "nuance",
          theme: "Culture and identity",
          output: "Эссе + история",
          focusSummary: "Идиомы, ирония, evaluation",
          input: [
            "Aeon или The Conversation: статья о культуре, идентичности, миграции.",
            "This American Life: эпизод об идентичности.",
            "TED talk о culture shock или belonging."
          ],
          inputNote: "",
          vocab: [
            "cultural heritage", "to belong to", "a sense of belonging", "to assimilate", "to embrace diversity",
            "stereotypes", "to challenge assumptions", "to shape identity", "a melting pot", "to be rooted in",
            "to pass down", "to adapt to", "a minority", "to feel alienated", "to bridge the gap",
            "to be a matter of"
          ],
          focusExamples: [
            "**Rooted in** tradition, the festival still attracts young people.",
            "**Having grown up** between two cultures, she sees both from the inside.",
            "**It is hardly surprising that** …",
            "**Not surprisingly,** …",
            "**What is striking is** …",
            "**There is a fine line between** adaptation and assimilation."
          ],
          speaking: [
            "**3 минуты:** «Can you belong to two cultures at once?»",
            "**3 минуты:** расскажи историю с неожиданным поворотом. Потренируй иронию: скажи противоположное тому, что имеешь в виду, и сделай это понятным."
          ],
          writing: {
            words: "300 слов",
            prompt: "How does culture shape who we are? Use examples."
          },
          listening: [
            "Подкаст о культуре: определи, где автор ироничен, а где серьёзен. Выпиши 5 маркеров тона."
          ],
          selfCheck: null,
          checkpoint: null
        }
      ],
      checkpoint: {
        title: "Module checkpoint — конец W9",
        intro: "**5-минутная запись:** «What does home mean to you?» Требования:",
        requirements: [
          "8–10 чанков модуля;",
          "2 participle clauses;",
          "1 modal deduction («It must have been…»);",
          "1 идиома, уместная, а не вставленная силой."
        ],
        after: ""
      },
      errorFocus: [
        "Слишком категоричные модальные глаголы: «must» вместо «might».",
        "Dangling participles: деятель не совпадает.",
        "Идиомы не к месту или в неверной форме.",
        "Subjunctive после не тех глаголов («I suggest him to go»).",
        "Ирония, которую не считывают: тон не поддержан контекстом."
      ],
      success: [
        "Ты различаешь «must», «might» и «could» не по правилу, а по смыслу.",
        "В речи появляются participle clauses без пауз и размышлений.",
        "Ты используешь 1–2 идиомы естественно, а не коллекционируешь их.",
        "Можешь рассказать историю так, чтобы слушатель почувствовал оценку, а не прочитал её."
      ]
    },
    {
      id: "mastery",
      num: "04",
      name: "Mastery",
      weeksLabel: "Weeks 10–12",
      weekNums: [10, 11, 12],
      goal:
        "выступать, синтезировать и звучать по-взрослому. Здесь мы не добавляем много нового — мы учимся пользоваться тем, что уже есть, под давлением.",
      themes: "наука и прогресс, экология и ответственность, будущее работы",
      summary: "Выступать и синтезировать. Стиль, риторика, summary, беглая речь под давлением.",
      accent: "amber",
      clinics: [
        {
          id: "style",
          num: "01",
          title: "Стиль и краткость",
          blocks: [
            {
              type: "p",
              text: "C1-письмо часто становится хуже от попытки звучать умно. Краткость — признак контроля."
            },
            {
              type: "table",
              head: ["Раздуто", "Лучше"],
              rows: [
                ["in order to", "to"],
                ["due to the fact that", "because"],
                ["at this point in time", "now"],
                ["a large number of", "many / numerous"],
                ["in the event that", "if"],
                ["it is important to note that", "notably / importantly"],
                ["make a decision", "decide"],
                ["conduct an investigation", "investigate"],
                ["has the ability to", "can"]
              ]
            },
            { type: "h", text: "Правила" },
            {
              type: "list",
              items: [
                "Одна мысль — одно предложение. Если предложение длиннее 35 слов, проверь, не пора ли его разрезать.",
                "Ставь сильное слово в конец: «The plan failed because it ignored the poorest households», а не «The plan, ignoring the poorest households, was a failure».",
                "Активный залог, когда важен деятель; пассив — когда важен результат или деятель неизвестен.",
                "Убирай «very», «really», «a lot» — заменяй точным словом."
              ]
            },
            {
              type: "drill",
              text: "отредактируй 10 своих старых предложений, сократив каждое минимум на 20% без потери смысла."
            }
          ]
        },
        {
          id: "rhetoric",
          num: "02",
          title: "Риторика (осторожно)",
          blocks: [
            {
              type: "p",
              text: "Риторические приёмы работают, только если за ними стоит мысль. В эссе — 1–2 приёма, не больше."
            },
            {
              type: "list",
              items: [
                "**Tricolon:** «The policy is clear, credible and cost-effective.»",
                "**Antithesis:** «The question is not whether we can afford to act, but whether we can afford not to.»",
                "**Rhetorical question:** «If the evidence is so strong, why has nothing changed?» (один раз на текст)",
                "**Contrast:** «For all its promise, the technology remains unproven.»"
              ]
            },
            {
              type: "note",
              label: "Правило",
              text: "риторика не заменяет доказательство. Сначала аргумент, потом украшение."
            }
          ]
        },
        {
          id: "synthesis",
          num: "03",
          title: "Синтез",
          blocks: [
            {
              type: "p",
              text: "Синтез — ключевой академический навык: свести два источника в одну картину, не пересказывая их по очереди."
            },
            { type: "h", text: "Формула summary" },
            {
              type: "steps",
              items: [
                "**Context** — о чём спор.",
                "**Main claim** — что утверждает автор.",
                "**Evidence** — на чём основано.",
                "**Limitation** — что остаётся за рамками.",
                "**Implication** — почему это важно."
              ]
            },
            {
              type: "p",
              text: "**Глаголы атрибуции:** argues, contends, acknowledges, concedes, demonstrates, suggests, questions, challenges, notes, observes."
            },
            {
              type: "p",
              text: "**Связки для синтеза:** whereas, by contrast, similarly, taken together, this is consistent with, this complicates, a related point is."
            },
            {
              type: "drill",
              text: "возьми две статьи на одну тему. Сначала summary каждой в 80 слов, потом общий синтез в 150 слов. Не используй «the article says» — используй глаголы выше."
            }
          ]
        },
        {
          id: "pressure",
          num: "04",
          title: "Устная речь под давлением",
          blocks: [
            {
              type: "p",
              text: "Беглая речь — не «быстро говорить», а «не терять линию»."
            },
            { type: "h", text: "Signposting" },
            {
              type: "list",
              items: [
                "Let me start with…",
                "There are two things to consider here.",
                "To put that in perspective…",
                "That brings me to my next point.",
                "So, to sum up…"
              ]
            },
            { type: "h", text: "Buying time (естественно, не «um»)" },
            {
              type: "list",
              items: [
                "That's a fair point.",
                "Let me think about that for a second.",
                "It depends on what we mean by…",
                "I'd want to check the figures before answering."
              ]
            },
            { type: "h", text: "Self-repair" },
            {
              type: "list",
              items: ["…or rather, …", "What I mean is…", "Let me rephrase that."]
            },
            { type: "h", text: "Prosody" },
            {
              type: "list",
              items: [
                "Stress content words, not every word.",
                "Pause at clause boundaries, not mid-phrase.",
                "Falling intonation for certainty; rising for lists and uncertainty."
              ]
            },
            {
              type: "drill",
              text: "2-минутный impromptu на случайную тему, 3 раза подряд. Каждый раз — новый акцент: структура, паузы, интонация."
            }
          ]
        }
      ],
      weeks: [
        {
          n: 10,
          module: "mastery",
          theme: "Science and progress",
          output: "Summary + позиция",
          focusSummary: "Стиль, concision, синтез",
          input: [
            "Nature Podcast или Scientific American: эпизод о свежем исследовании.",
            "The Conversation: статья о науке и обществе.",
            "Quanta Magazine: статья о фундаментальной науке."
          ],
          inputNote: "",
          vocab: [
            "a breakthrough", "to push the boundaries", "empirical evidence", "to replicate", "a hypothesis",
            "cutting-edge", "to have implications for", "a paradigm shift", "to be in its infancy", "to debunk",
            "a caveat", "to corroborate", "a consensus", "to be fraught with", "unintended consequences",
            "to hold promise"
          ],
          focusExamples: [
            "**Taken together,** these findings suggest that…",
            "**This is consistent with** earlier research.",
            "**The technology is still in its infancy.**",
            "**The benefits are substantial, but the risks are not fully understood.**"
          ],
          speaking: [
            "**4 минуты:** «Should we pursue scientific progress even when the risks are unknown?»",
            "**2 минуты:** объясни одно исследование так, чтобы понял умный подросток."
          ],
          writing: {
            words: "300 слов",
            prompt:
              "Synthesise two short articles on the same scientific topic: 200 words of summary + 100 words of your position."
          },
          listening: [
            "Nature Podcast: выпиши 5 caveats и 3 claims. Перескажи, сохранив различие между доказанным и предполагаемым."
          ],
          selfCheck: null,
          checkpoint: null
        },
        {
          n: 11,
          module: "mastery",
          theme: "Environment and responsibility",
          output: "Policy memo + дебаты",
          focusSummary: "Риторика, agent hedging",
          input: [
            "BBC или DW Documentary: эпизод об экологии.",
            "The Guardian: статья о климатической политике.",
            "The Economist: анализ green transition."
          ],
          inputNote: "",
          vocab: [
            "carbon footprint", "sustainability", "to mitigate climate change", "renewable energy", "to deplete",
            "biodiversity", "to be accountable for", "greenwashing", "to transition to", "a trade-off",
            "to be irreversible", "to offset emissions", "to raise awareness", "to take its toll",
            "a vested interest", "collective action"
          ],
          focusExamples: [
            "**The question is not whether to act, but how quickly.**",
            "**Governments are expected to** introduce stricter targets.",
            "**It is widely argued that** individual action is insufficient without systemic change.",
            "**On balance,** the case for intervention is compelling."
          ],
          speaking: [
            "**6 минут:** дебаты «Is individual action or systemic change the key to tackling climate change?»",
            "**2 минуты:** объясни trade-off между экономическим ростом и экологией."
          ],
          writing: {
            words: "150–200 слов, memo",
            prompt:
              "Write a policy memo to a mayor proposing three measures to reduce the city's carbon footprint. Include costs, risks and expected impact.",
            note:
              "Формат: заголовок, 3 рекомендации, по 2–3 предложения на каждую, вывод. Регистр — формальный, без воды."
          },
          listening: [
            "Документальный фильм: выпиши 5 риторических приёмов и оцени, где факт, а где убеждение."
          ],
          selfCheck: null,
          checkpoint: null
        },
        {
          n: 12,
          module: "mastery",
          theme: "Future of work and final performance",
          output: "Финальный тест + 10-мин talk",
          focusSummary: "Fluency, summary, exam-style",
          input: [
            "The Economist или Financial Times: статья об автоматизации и навыках.",
            "BBC: сегмент о hybrid work.",
            "TED talk о будущем работы."
          ],
          inputNote: "",
          vocab: [
            "automation", "to displace workers", "reskilling", "a hybrid model", "to be indispensable",
            "to augment", "productivity gains", "to adapt to", "job security", "a seismic shift",
            "to be left behind", "to future-proof", "to strike a balance", "to embrace change",
            "a competitive edge", "to keep pace with"
          ],
          focusExamples: [
            "1 инверсия;",
            "1 mixed conditional;",
            "1 participle clause;",
            "1 идиома;",
            "2 hedges;",
            "чёткая структура «тезис → аргументы → уступка → вывод»."
          ],
          speaking: [
            "**10 минут:** записанный talk «How should we prepare for the future of work?» с Q&A: попроси AI задать 5 вопросов после выступления.",
            "**2 минуты:** summary своего же talk без подготовки."
          ],
          writing: {
            words: "300–350 слов, exam-style, 45 минут",
            prompt: "The benefits of AI outweigh the risks. Discuss."
          },
          listening: [],
          selfCheck: null,
          checkpoint: {
            title: "Final checkpoint W12",
            items: [
              "Запиши те же 3 speaking-промпта, что на W0.",
              "Напиши то же эссе, что на W0, с нуля.",
              "Пройди языковой тест.",
              "Заполни финальную таблицу метрик.",
              "Напиши рефлексию на 300 слов: что изменилось, что осталось, что дальше."
            ]
          }
        }
      ],
      checkpoint: {
        title: "Final checkpoint — W12",
        intro: "Финальный замер построен на тех же задачах, что и W0. Так измеряется прогресс, а не знакомство с новым материалом.",
        requirements: [
          "Повтори те же 3 speaking-промпта и то же эссе, что на W0 (эссе — с нуля, без просмотра старого).",
          "Пройди языковой тест ещё раз. Учти эффект тренировки: он важен меньше, чем речь и письмо.",
          "Заполни таблицу метрик в трекере.",
          "Напиши рефлексию: что изменилось, что осталось, что делать следующие 3 месяца."
        ],
        after: "Повтор задания через 12 недель — валидный способ увидеть рост fluency и качества."
      },
      errorFocus: [
        "Перегруженные предложения и канцелярит.",
        "Риторика без аргумента.",
        "Синтез, который на деле является двумя пересказами подряд.",
        "Потеря линии в длинном выступлении.",
        "Заполнители «um/uh» вместо естественных buying-time фраз."
      ],
      success: [
        "Ты можешь 10 минут говорить по структуре, не читая текст.",
        "Твой summary передаёт позицию автора, а не просто тему.",
        "В письме нет предложений, которые хочется перечитать дважды, чтобы понять.",
        "Ты используешь сложные конструкции потому, что они точнее, а не потому, что «так надо»."
      ]
    }
  ];

  /* ------------------------------------------------------------
     Diagnostic (00-diagnostic.md)
     ------------------------------------------------------------ */
  const DIAGNOSTIC = {
    intro: {
      goal:
        "Зафиксировать стартовую точку, а не поставить себе оценку. Результаты понадобятся на чекпоинтах W4, W8 и W12.",
      time: "60–75 минут. Разбей на два подхода, если тяжело.",
      rule:
        "Не пользуйся словарём, переводчиком и заметками. Пиши и говори как есть — иначе замер бесполезен."
    },
    selfStatements: [
      "Я понимаю длинные сложные тексты на абстрактные темы и различаю подтекст.",
      "Я понимаю беглую естественную речь (подкасты, дебаты, сериалы) без субтитров, теряя не более 10–15%.",
      "Я говорю спонтанно, без длинных пауз на поиск слов, на сложные темы.",
      "Я умею перефразировать мысль, если не знаю слово, не ломая речь.",
      "Я использую широкий диапазон коллокаций, а не только базовые слова.",
      "Я переключаю регистр: формальное письмо и эссе vs разговорная речь.",
      "Я строю связный аргумент с уступкой и контраргументом.",
      "Я пишу чёткие структурированные тексты 250–350 слов с хорошей связностью.",
      "Я замечаю и исправляю свои ошибки в речи и письме.",
      "Я понимаю иронию, намёки и импликатуры в разговоре."
    ],
    selfNote:
      "Ориентир: 25–35 — типичный B2; 36–42 — B2+ с сильными сторонами; 43+ — зона C1. Это самооценка, не диагноз.",
    test: [
      {
        q: "No sooner ______ I closed the door than the phone rang.",
        options: ["did", "had", "have", "was"],
        answer: 1,
        explanation: "No sooner + had + подлежащее + past participle (инверсия)."
      },
      {
        q: "______ it not been for your help, I would have failed.",
        options: ["If", "Were", "Had", "Should"],
        answer: 2,
        explanation: "Had it not been for = if it had not been for."
      },
      {
        q: "It is essential that every applicant ______ proof of identity.",
        options: ["provides", "provide", "will provide", "would provide"],
        answer: 1,
        explanation: "Subjunctive после «It is essential that…»: base form."
      },
      {
        q: "______ from a distance, the painting looks almost photorealistic.",
        options: ["Viewing", "To view", "Viewed", "Having viewed"],
        answer: 2,
        explanation: "Причастный оборот в пассиве: Viewed from a distance…"
      },
      {
        q: "The company denied ______ any knowledge of the defects.",
        options: ["to have", "have", "having", "had"],
        answer: 2,
        explanation: "deny + gerund (deny having knowledge)."
      },
      {
        q: "We need to ______ a balance between cost and quality.",
        options: ["make", "strike", "hit", "take"],
        answer: 1,
        explanation: "strike a balance — устойчивая коллокация."
      },
      {
        q: "The proposal is still ______ discussion.",
        options: ["in", "on", "under", "at"],
        answer: 2,
        explanation: "under discussion."
      },
      {
        q: "The government has come ______ pressure to change the law.",
        options: ["across", "under", "up with", "down to"],
        answer: 1,
        explanation: "come under pressure."
      },
      {
        q: "His argument doesn't hold ______ once you check the figures.",
        options: ["ground", "up", "true", "water"],
        answer: 3,
        explanation: "not hold water = не выдерживать критики."
      },
      {
        q: "______ the appalling weather, the event was a success.",
        options: ["Although", "Despite", "However", "Nevertheless"],
        answer: 1,
        explanation: "despite + noun phrase; although требует clause."
      },
      {
        q: "The jury is still ______ on whether the drug is safe.",
        options: ["off", "up", "out", "away"],
        answer: 2,
        explanation: "the jury is still out = решение ещё не принято."
      },
      {
        q: "Low-income families bore the ______ of the recession.",
        options: ["weight", "brunt", "force", "impact"],
        answer: 1,
        explanation: "bear the brunt of = принять основной удар."
      },
      {
        q: "She has a ______ interest in the outcome, so she is hardly impartial.",
        options: ["deep", "strong", "vested", "keen"],
        answer: 2,
        explanation: "a vested interest = личная заинтересованность."
      },
      {
        q: "The two versions of the story are ______ odds with each other.",
        options: ["in", "at", "on", "by"],
        answer: 1,
        explanation: "at odds with."
      },
      {
        q: "______ you require further assistance, please do not hesitate to contact me.",
        options: ["Would", "Could", "Should", "Might"],
        answer: 2,
        explanation: "Should you require… = If you should require… (инверсия)."
      },
      {
        q: "Not only ______ the team lose the final, but they also missed the playoffs.",
        options: ["did", "does", "was", "had"],
        answer: 0,
        explanation: "Not only did + base verb."
      },
      {
        q: "The manager insisted that the report ______ by Friday.",
        options: ["be submitted", "is submitted", "will be submitted", "submits"],
        answer: 0,
        explanation: "insist that + subjunctive (be submitted)."
      },
      {
        q: "______ from the outset, the plan was doomed to fail.",
        options: ["Flawing", "Flawed", "To flaw", "Flaw"],
        answer: 1,
        explanation: "Flawed from the outset (past participle clause)."
      },
      {
        q: "I'd rather you ______ tell anyone about this.",
        options: ["don't", "won't", "didn't", "hadn't"],
        answer: 2,
        explanation: "I'd rather + past subjunctive (didn't)."
      },
      {
        q: "By the time we arrived, the film ______ started.",
        options: ["has", "had", "was", "would have"],
        answer: 1,
        explanation: "by the time + past perfect."
      },
      {
        q: "There is ______ evidence that the policy is working.",
        options: ["rising", "mounting", "lifting", "elevating"],
        answer: 1,
        explanation: "mounting evidence."
      },
      {
        q: "The new rules could ______ a threat to small businesses.",
        options: ["put", "set", "pose", "make"],
        answer: 2,
        explanation: "pose a threat."
      },
      {
        q: "The scandal dealt a serious ______ to the company's reputation.",
        options: ["hit", "strike", "knock", "blow"],
        answer: 3,
        explanation: "deal a blow to."
      },
      {
        q: "We should ______ account of the long-term costs.",
        options: ["make", "have", "take", "give"],
        answer: 2,
        explanation: "take account of."
      },
      {
        q: "The evidence is ______ from conclusive.",
        options: ["very", "much", "quite", "far"],
        answer: 3,
        explanation: "far from conclusive."
      }
    ],
    testBands: [
      {
        min: 21,
        label: "21–25 · полировка",
        text: "Сильный контроль C1-структур и коллокаций. Курс можно проходить в режиме «полировки», добавляя более сложные источники."
      },
      {
        min: 17,
        label: "17–20 · B2+",
        text: "Крепкий B2+ с точечными пробелами. Это нормальная стартовая точка для курса."
      },
      {
        min: 13,
        label: "13–16 · B2 с пробелами",
        text: "B2 с пробелами в сложных структурах. Выполняй language clinics внимательнее и добавляй повторение."
      },
      {
        min: 0,
        label: "< 13 · фундамент",
        text: "Фундамент требует внимания, но это не отменяет курс — просто больше времени на разбор ошибок и меньше нового материала."
      }
    ],
    writing: {
      task:
        "Some people believe that the main purpose of higher education is to prepare students for employment; others think it should develop critical thinking and personal growth. Discuss both views and give your own opinion.",
      meta: "40 минут, 250–300 слов. Не пользуйся словарём и AI. Таймер обязателен.",
      rubric: [
        {
          criterion: "Task response",
          low: "Часть задания не раскрыта, позиция размыта",
          mid: "Все части раскрыты, но поверхностно",
          high: "Все части раскрыты, позиция ясная и последовательная"
        },
        {
          criterion: "Coherence",
          low: "Нет логики, абзацы случайные",
          mid: "Есть структура, но связки шаблонные",
          high: "Логичные абзацы, topic sentences, естественная связность"
        },
        {
          criterion: "Lexical resource",
          low: "Базовые слова, повторы, ошибки в коллокациях",
          mid: "Достаточный запас, но мало точности",
          high: "Широкий диапазон, точные коллокации, уместный регистр"
        },
        {
          criterion: "Grammatical range",
          low: "Простые конструкции, много ошибок",
          mid: "Есть сложные структуры, ошибки не мешают",
          high: "Разнообразный сложный синтаксис, высокая точность"
        },
        {
          criterion: "Register & tone",
          low: "Разговорный или хаотичный стиль",
          mid: "В целом уместно, есть сбои",
          high: "Устойчиво формальный/академический регистр"
        }
      ],
      bands: [
        { min: 22, label: "22–25 · C1" },
        { min: 17, label: "17–21 · B2+" },
        { min: 12, label: "12–16 · B2" },
        { min: 0, label: "ниже 12 · укрепить базу" }
      ],
      note:
        "После написания оцени себя по рубрике. Будь честным: завышенная оценка ломает всю дальнейшую динамику."
    },
    speaking: {
      prompts: [
        "Describe a decision you made that changed the course of your life. Why did you make it, and what were the consequences?",
        "To what extent is technology making us more isolated? Give examples.",
        "Explain a concept from your field of work or study to someone outside it."
      ],
      meta:
        "3 записи по 2 минуты. Подготовка — максимум 30 секунд, без письменного сценария.",
      after: [
        "Прослушай каждую запись один раз без транскрипта.",
        "Расшифруй первые 60 секунд (Whisper, Otter или вручную).",
        "Посчитай метрики по первой записи: WPM, fillers/min, mid-clause pauses/min, chunks used."
      ],
      metrics: [
        { key: "wpm", label: "WPM", hint: "количество слов ÷ секунды × 60" },
        { key: "fillers", label: "Fillers/min", hint: "«um, uh, like, you know» ÷ минуты" },
        { key: "pauses", label: "Mid-clause pauses/min", hint: "паузы в середине фразы, не на границе мысли" },
        { key: "chunks", label: "Chunks used", hint: "C1-коллокации и конструкции, употреблённые сознательно" }
      ],
      rubric: [
        {
          criterion: "Fluency",
          low: "Много пауз, речь фрагментарная",
          mid: "Говорит, но с заметными паузами и self-repair",
          high: "Течёт, паузы на границах мысли, а не на поиске слова"
        },
        {
          criterion: "Coherence",
          low: "Мысль скачет, нет структуры",
          mid: "Есть структура, но связки простые",
          high: "Ясная структура, естественные связки и возвраты"
        },
        {
          criterion: "Lexical range",
          low: "Базовые слова, частые повторы",
          mid: "Достаточно, но мало C1-лексики",
          high: "Широкий диапазон, точные коллокации, перефраз"
        },
        {
          criterion: "Grammar",
          low: "Много ошибок, простые фразы",
          mid: "Ошибки есть, но смысл ясен",
          high: "Сложные структуры, ошибки редки и не мешают"
        },
        {
          criterion: "Pronunciation",
          low: "Трудно понимать",
          mid: "Понятно, но заметный акцент/проблемы со stress",
          high: "Ясная речь, хороший sentence stress и интонация"
        }
      ]
    },
    listeningReading: {
      listening: [
        "Выбери TED talk 8–12 минут на незнакомую тему.",
        "Первый просмотр — без субтитров. Оцени понимание: ___ %.",
        "Второй просмотр — с английским транскриптом. Выпиши 10 чанков.",
        "Перескажи вслух 90 секунд без опоры на текст."
      ],
      reading: [
        "Возьми Guardian Long Read или статью The Economist объёмом 1500+ слов.",
        "Прочитай один раз без словаря.",
        "Напиши summary в 3 предложениях.",
        "Выпиши 5 чанков, которые хотел бы использовать сам."
      ],
      summaryNote:
        "Оцени summary: 1 — общие фразы; 3 — основные идеи; 5 — точные идеи + связи + авторская позиция."
    },
    startTable: [
      { key: "test", label: "Языковой тест / 25" },
      { key: "writing", label: "Письмо / 25" },
      { key: "speaking", label: "Речь / 25" },
      { key: "wpm", label: "WPM" },
      { key: "fillers", label: "Fillers/min" },
      { key: "pauses", label: "Mid-clause pauses/min" },
      { key: "listening", label: "Понимание на слух, %" },
      { key: "summary", label: "Качество summary (1–5)" },
      { key: "chunks", label: "Активных чанков (оценка)" },
      { key: "self", label: "Самооценка C1 / 50" }
    ]
  };

  /* ------------------------------------------------------------
     Vocabulary system (03-vocabulary-system.md)
     ------------------------------------------------------------ */
  const VOCAB = {
    principle: {
      title: "chunk > word",
      text:
        "C1 — это не «знаю 10 000 слов», а «умею быстро и точно собрать нужную фразу». Поэтому учим не `concern`, а `to raise concerns about`; не `evidence`, а `mounting evidence suggests`.",
      definition:
        "**Чанк** — это collocation, фразовый глагол, устойчивая конструкция или предложение-паттерн, которое ты можешь использовать целиком."
    },
    buckets: [
      {
        n: "01",
        title: "Core C1",
        text: "general/academic: ~200 единиц за курс. Это каркас: аргументация, оценка, причинность, сравнение, осторожность."
      },
      {
        n: "02",
        title: "Topic lexis",
        text: "16–20 единиц в неделю. Лексика темы: работа, города, здоровье, экология."
      },
      {
        n: "03",
        title: "Idiomatic",
        text: "2–4 в неделю. Только то, что реально слышишь в речи. Не коллекционируй идиомы ради идиом."
      }
    ],
    card: {
      bad: "concern — беспокойство",
      good:
        "**to raise concerns about sth** — *Critics have raised concerns about the proposal's cost.* (formal/neutral) — to express worry publicly.",
      fields: [
        "chunk;",
        "full sentence from the source;",
        "register: informal / neutral / formal;",
        "meaning in English (не перевод);",
        "pronunciation (если неочевидно);",
        "твой личный пример."
      ]
    },
    anki: [
      {
        n: "01",
        title: "Recognition (cloze)",
        front: "Critics have ______ concerns about the proposal's cost.",
        back: "raised"
      },
      {
        n: "02",
        title: "Production (RU → EN)",
        front: "Публично выразить обеспокоенность (формально)",
        back: "to raise concerns about sth"
      },
      {
        n: "03",
        title: "Collocation grid",
        front: "______ evidence",
        back: "mounting / compelling / empirical / anecdotal"
      },
      {
        n: "04",
        title: "Register switch",
        front: "«tell» (formal) → ?\n«a lot of» (formal) → ?",
        back: "inform / notify\na significant number of"
      },
      {
        n: "05",
        title: "Sentence upgrade",
        front: "B2: The problem is very big.",
        back: "C1: The problem is pressing / acute / systemic."
      }
    ],
    ankiNote:
      "**Настройки:** 10–20 новых карточек в день, 15–20 минут повторения. Если retention ниже 80% — сократи новые карточки, а не увеличивай время.",
    cycle: [
      { day: "День 1", text: "записал чанк, произнёс вслух 3 раза." },
      { day: "День 3", text: "вспомнил и составил новое предложение." },
      { day: "День 7", text: "использовал в речи или письме." },
      { day: "День 21", text: "встретил в новом контексте или использовал в другой теме." }
    ],
    cycleNote:
      "Anki закрывает узнавание. Активацию закрывает только аутпут: если чанк не использован в речи или письме, он остаётся пассивным.",
    quotas: [
      ["Новых чанков", "40–60 в неделю"],
      ["Активно использованных", "15–20 в неделю"],
      ["Идиом", "2–4 в неделю"],
      ["Повторение Anki", "ежедневно 10–15 мин"]
    ],
    quotaNote:
      "Лучше 40 чанков, которые ты реально используешь, чем 120 карточек, которые лежат мёртвым грузом.",
    upgrades: [
      ["very important", "crucial / pivotal / paramount", "paramount — почти всегда о приоритете"],
      ["a lot of", "a wealth of / a substantial number of", "«a wealth of» — про ресурсы и знания"],
      ["I think", "In my view / I'd argue / It seems to me", "«I'd argue» — увереннее"],
      ["problem", "drawback / shortcoming / predicament", "predicament — сложная ситуация, не задача"],
      ["increase (v)", "surge / soar / edge up", "surge/soar — резко; edge up — чуть-чуть"],
      ["decrease (v)", "decline / plummet / dip", "plummet — резко вниз; dip — временно"],
      ["big", "substantial / considerable / sizeable", "sizeable — о количестве"],
      ["good", "compelling / robust / sound", "sound — об аргументе/решении"],
      ["bad", "detrimental / flawed / dire", "dire — о последствиях/ситуации"],
      ["show", "demonstrate / illustrate / point to", "point to — косвенно указывать"],
      ["get", "obtain / acquire / secure", "secure — с усилием"],
      ["help", "facilitate / foster / bolster", "foster — постепенно развивать"],
      ["change", "shift / transform / overhaul", "overhaul — капитальная перестройка"],
      ["money", "funding / revenue / capital", "funding — на проект; revenue — доход"],
      ["people", "the public / consumers / policymakers", "выбирай по аудитории"],
      ["way", "approach / mechanism / channel", "mechanism — процесс; channel — канал"],
      ["idea", "notion / premise / rationale", "premise — исходное допущение"],
      ["difficult", "demanding / daunting", "daunting — пугающе сложный"],
      ["interesting", "intriguing / compelling", "compelling — захватывающий/убедительный"],
      ["say", "argue / contend / concede", "concede — признавать в уступке"],
      ["but", "that said / nevertheless / conversely", "conversely — именно наоборот"]
    ],
    upgradeNote:
      "**Важно:** это не синонимы. У каждого слова свой регистр, сочетаемость и оттенок. Проверяй в словаре и корпусе.",
    extraction: [
      "Прочитай или прослушай 10–15 минут.",
      "Выдели только те чанки, которые реально хотел бы использовать.",
      "Выбери 10–15. Не больше.",
      "Для каждого: предложение из источника + регистр + свой пример.",
      "Добавь в Anki, произнеси вслух.",
      "Один чанк сразу используй в устном предложении."
    ],
    filter:
      "**Фильтр:** если не можешь представить, где используешь это в ближайший месяц, — пропусти. Пассивное «когда-нибудь пригодится» не работает.",
    tools: [
      { name: "Ozdic", url: "https://ozdic.com", text: "коллокации." },
      { name: "Ludwig", url: "https://ludwig.guru", text: "примеры предложений." },
      { name: "COCA / Sketch Engine", url: "https://www.english-corpora.org", text: "частота и регистр." },
      { name: "Cambridge Dictionary / LDOCE", url: "https://dictionary.cambridge.org", text: "определения, коллокации, аудио." },
      { name: "YouGlish", url: "https://youglish.com", text: "произношение в живой речи." }
    ],
    checkQuestions: [
      "Так вообще говорят?",
      "В каком регистре?",
      "С какими словами сочетается?",
      "Есть ли близкий вариант с другим оттенком?"
    ],
    gapExample: [
      ["«усугублять проблему»", "глагол", "to compound the problem", "да, W3"],
      ["«пойти на компромисс»", "collocation", "to make concessions", "да, W6"]
    ],
    gapNote:
      "Правило: слово из gap list нужно использовать в течение 48 часов. Иначе оно не закрепится.",
    audit: [
      "Сколько новых чанков добавил? Норма: 40–60.",
      "Сколько использовал активно? Норма: 15–20.",
      "Какой retention в Anki? Если < 80% — сократи поток.",
      "Какие 5 чанков самые полезные за неделю? Повтори их вслух.",
      "Какие карточки мёртвые? Удали или перепиши."
    ],
    rule: "**Не учи слова. Учи способы сказать.** Если карточка не помогает тебе говорить, она не нужна."
  };

  /* ------------------------------------------------------------
     Output & feedback (04-output-and-feedback.md)
     ------------------------------------------------------------ */
  const PRACTICE = {
    speakingLoop: [
      { title: "Промпт + 30 секунд подготовки", text: "Без письменного сценария." },
      { title: "Запись 2–3 минуты", text: "Таймер. Не останавливайся, даже если ошибся." },
      { title: "Прослушай один раз", text: "Запиши 3 удачные вещи и 3 провала." },
      { title: "Транскрибируй", text: "Первые 60–90 секунд (Whisper, Otter, YouTube auto)." },
      {
        title: "Разметь",
        text: "fillers (um, uh, like, you know); повторы и self-repair; грамматические ошибки; неудачные коллокации; кальки с русского."
      },
      { title: "Апгрейд", text: "Перепиши 5 предложений лучше, найди 3 чанка." },
      { title: "Re-record через 24–48 часов", text: "Сравни не «ощущение», а метрики." }
    ],
    metrics: [
      ["WPM", "слова ÷ секунды × 60", "130–160 в монологе"],
      ["Fillers/min", "количество ÷ минуты", "< 3"],
      ["Mid-clause pauses/min", "паузы внутри фразы", "< 4"],
      ["Chunks used", "C1-коллокации и конструкции", "8–12 за 2 минуты"]
    ],
    metricsNote:
      "Не гонись за WPM. Пауза на границе мысли — нормально. Плохо — пауза на поиске слова в середине фразы.",
    repetition: [
      { day: "День 0", text: "первая запись." },
      { day: "День 2", text: "повтор после разбора." },
      { day: "День 7", text: "финальная версия без заметок." }
    ],
    repetitionNote:
      "Это не «зубрёжка». Это тренировка fluency: мозг перестаёт тратить ресурс на поиск слов и начинает работать над структурой и интонацией.",
    shadowing: [
      "Выбери 60–90 секунд с транскриптом.",
      "Прослушай 2 раза, отметь stress и linking.",
      "Прочитай вслух 2 раза.",
      "Shadowing 3–5 раз одновременно с записью.",
      "Запиши себя, сравни с оригиналом.",
      "Фокус — **одна** черта: sentence stress, linking, intonation или отдельный звук."
    ],
    shadowingSources:
      "TED, BBC, Luke's English Podcast, интервью, документальные фильмы. Не бери диктора с неестественной речью.",
    conversation: [
      { time: "5 мин", text: "warm-up, свободная речь." },
      { time: "10 мин", text: "тема + 5 целевых чанков." },
      { time: "10 мин", text: "feedback: ошибки, апгрейды, произношение." },
      { time: "5 мин", text: "повторить ту же задачу с исправлениями." }
    ],
    teacherPrompt:
      "Please correct only these three patterns: articles, verb + preposition, and register. Don't correct everything. Give me five C1 upgrades and send me the notes after the lesson.",
    conversationNote:
      "Если преподаватель исправляет всё подряд — попроси приоритизировать. Иначе feedback не усваивается.",
    prompts: {
      speech:
        "You are a C1 English examiner. Below is the transcript of my 2-minute monologue. Assess it on: fluency and coherence, lexical resource, grammatical range and accuracy. Pronunciation: note only likely issues visible from the transcript (e.g., contractions, weak forms). Give me:\n1) three genuine strengths;\n2) my top five errors, each with the correction and a short rule;\n3) five C1-level upgrades of phrases I actually used;\n4) one 30-second model answer to the same question.\nDo not rewrite the whole transcript. Be direct, not polite.\n\nTranscript: [paste]",
      followup: "Now ask me three follow-up questions to push me into more complex language.",
      writing:
        "You are a C1 writing examiner. My task: [task]. My essay: [text].\n\nAssess it against C1 criteria: task response, coherence and cohesion, lexical resource, grammatical range and accuracy, register. For each: score 1–5 and one sentence of justification.\n\nThen give me:\n1) the five most important corrections, prioritized by impact, each with a rule;\n2) three sentences rewritten at C1 level as models;\n3) one structural suggestion (not a rewrite of the whole essay);\n4) three phrases I overuse.\n\nDo not rewrite the essay for me.",
      strictness: "Be strict. If it is B2, say B2."
    },
    promptNotes: {
      speech: "Скопируй и подставь свой транскрипт.",
      writing: "AI любит льстить. Добавляй: «Be strict. If it is B2, say B2.» И проверяй спорные исправления в словаре или корпусе."
    },
    writingLoop: [
      { title: "План — 5 минут", text: "Позиция, 2–3 аргумента, уступка, вывод." },
      { title: "Черновик — 25 минут", text: "Без словаря и без AI." },
      { title: "Self-edit — 10 минут", text: "Чек-лист ниже." },
      { title: "Feedback — 5–10 минут", text: "AI или преподаватель." },
      { title: "Rewrite — следующий день, 15 минут", text: "" },
      { title: "Error log — 3 минуты", text: "" }
    ],
    selfEdit: [
      "Все части задания раскрыты?",
      "Позиция ясна уже во введении?",
      "В каждом абзаце есть topic sentence?",
      "Аргументы подкреплены примером или объяснением?",
      "Есть настоящая уступка?",
      "Регистр ровный, без разговорных слов?",
      "Коллокации точные, а не «примерно подходят»?",
      "Артикли и предлоги внутри чанков?",
      "Есть разнообразие длины предложений?",
      "Пунктуация: запятые, точки с запятой, тире?"
    ],
    errorExample: [
      ["W1", "I am agree", "I agree", "grammar", "agree — глагол, не прилагательное", "1–3–7"],
      ["W2", "very big problem", "pressing issue", "lexis/register", "точное слово вместо very + adj", "1–3–7"],
      ["W3", "depends of", "depends on", "preposition", "depend on", "1–3–7"],
      ["W4", "Not only costs rose", "Not only did costs rise", "inversion", "Not only + aux + subject", "1–3–7"]
    ],
    errorCategories: ["grammar", "lexis/collocation", "register", "pronunciation", "discourse", "L1 transfer"],
    errorRules: [
      "Раз в неделю выбери **1–2** повторяющиеся ошибки.",
      "Сделай 5 упражнений на это правило.",
      "Используй правильную форму в следующей записи и письме.",
      "Проверь через неделю.",
      "Не пытайся исправлять 20 ошибок одновременно — это гарантированный ноль."
    ],
    pronunciation: [
      "**Word stress** в многосложных словах: phoTOgraphy, eCONomy, deVELopment.",
      "**Sentence stress:** ударные — content words, безударные — function words.",
      "**Weak forms:** schwa в to, of, for, and, can.",
      "**Linking:** consonant → vowel (an_apple), consonant → consonant (just_take).",
      "**Intonation:** падение для уверенности, подъём для списков и сомнения."
    ],
    pronunciationNote:
      "**Раз в месяц:** запиши один и тот же абзац, сравни с прошлым месяцем. Не переслушивай ежедневно — это создаёт шум.",
    noFeedback: [
      "**AI + рубрика** — минимальный уровень.",
      "**Языковой обмен** — Tandem, HelloTalk, Discord.",
      "**Платформа с преподавателем** — italki, Preply, Cambly: 2 раза в неделю достаточно.",
      "**Self-feedback** — транскрипт + чек-лист. Работает хуже, но лучше, чем ничего."
    ],
    closing:
      "Главное: **feedback должен заканчиваться действием.** Ошибка без повторного использования — просто неприятное воспоминание."
  };

  /* ------------------------------------------------------------
     Resources (05-resources.md)
     ------------------------------------------------------------ */
  const RESOURCES = [
    // Podcasts
    { type: "podcast", level: "B2+", title: "BBC Global News", note: "Новости, нейтральный британский, 15–30 мин.", url: "https://www.bbc.co.uk/programmes/p02nq0gn" },
    { type: "podcast", level: "C1", title: "The Economist Podcasts", note: "Аналитика, формальный язык, хорошие аргументы.", url: "https://www.economist.com/podcasts" },
    { type: "podcast", level: "C1", title: "Hidden Brain", note: "Психология, нарратив, естественная речь.", url: "https://hiddenbrain.org" },
    { type: "podcast", level: "C1", title: "99% Invisible", note: "Дизайн и города, отличные истории.", url: "https://99percentinvisible.org" },
    { type: "podcast", level: "C1", title: "This American Life", note: "Истории, нюансы, американская речь.", url: "https://www.thisamericanlife.org" },
    { type: "podcast", level: "C1", title: "The Moth", note: "Живые устные истории, естественная интонация.", url: "https://themoth.org" },
    { type: "podcast", level: "B2+", title: "Luke's English Podcast", note: "Британский, преподавательский разбор, юмор.", url: "https://teacherluke.co.uk" },
    { type: "podcast", level: "B2+", title: "All Ears English", note: "Разговорный американский, полезные фразы.", url: "https://www.allearsenglish.com" },
    { type: "podcast", level: "C1+", title: "Intelligence Squared", note: "Дебаты, аргументация, быстрый темп.", url: "https://www.intelligencesquared.com" },
    { type: "podcast", level: "C1+", title: "Nature Podcast", note: "Наука, осторожные формулировки.", url: "https://www.nature.com/nature/podcast" },
    { type: "podcast", level: "C1", title: "The Daily (NYT)", note: "Новости, американский, 20–30 мин.", url: "https://www.nytimes.com/column/the-daily" },
    { type: "podcast", level: "C1+", title: "The Rest Is History", note: "История, быстрый темп, много иронии.", url: "https://therestishistory.com" },
    { type: "podcast", level: "C1+", title: "Lex Fridman Podcast", note: "Длинные интервью, сложная лексика (опционально).", url: "https://lexfridman.com/podcast" },

    // Video
    { type: "video", level: "C1", title: "TED / TED-Ed", note: "Идеальная структура и риторика; всегда есть транскрипт.", url: "https://www.ted.com" },
    { type: "video", level: "C1", title: "Big Think", note: "Интервью с экспертами, аргументация.", url: "https://bigthink.com" },
    { type: "video", level: "C1", title: "Veritasium", note: "Наука, объяснения, хороший темп.", url: "https://www.youtube.com/@veritasium" },
    { type: "video", level: "C1+", title: "Kurzgesagt", note: "Научпоп с чёткой структурой; речь быстрая.", url: "https://www.youtube.com/@kurzgesagt" },
    { type: "video", level: "C1+", title: "DW Documentary", note: "Длинные документальные истории, разные акценты.", url: "https://www.dw.com/en/documentaries" },
    { type: "video", level: "C1", title: "BBC Ideas", note: "Короткие аналитические видео.", url: "https://www.bbc.co.uk/ideas" },
    { type: "video", level: "C1", title: "The School of Life", note: "Культура, психология, эссеистика.", url: "https://www.theschooloflife.com" },
    { type: "video", level: "C1+", title: "Bloomberg / CNBC", note: "Деловой английский, интервью.", url: "https://www.bloomberg.com" },
    { type: "video", level: "C1", title: "Vox", note: "Объяснительная журналистика, визуальный контекст.", url: "https://www.vox.com" },

    // Reading — news & analysis
    { type: "reading", level: "C1", title: "The Guardian · Long Read", note: "Длинные тексты, живой язык.", url: "https://www.theguardian.com/tone/long-reads" },
    { type: "reading", level: "C1", title: "The Economist", note: "Плотная аналитика, формальный регистр.", url: "https://www.economist.com" },
    { type: "reading", level: "C1", title: "The Atlantic", note: "Длинные эссе, культура и политика.", url: "https://www.theatlantic.com" },
    { type: "reading", level: "C1+", title: "The New Yorker", note: "Стиль, нюансы, ирония (сложно).", url: "https://www.newyorker.com" },
    { type: "reading", level: "C1", title: "Aeon", note: "Философия, наука, культура; отличные эссе.", url: "https://aeon.co" },
    { type: "reading", level: "C1", title: "The Conversation", note: "Академики пишут доступно.", url: "https://theconversation.com" },
    { type: "reading", level: "B2+", title: "Reuters", note: "Нейтральные новости, факты.", url: "https://www.reuters.com" },
    { type: "reading", level: "B2+", title: "BBC News", note: "Британский стандарт.", url: "https://www.bbc.com/news" },
    { type: "reading", level: "C1", title: "Scientific American", note: "Наука.", url: "https://www.scientificamerican.com" },
    { type: "reading", level: "C1+", title: "Quanta Magazine", note: "Фундаментальная наука.", url: "https://www.quantamagazine.org" },
    { type: "reading", level: "C1+", title: "Financial Times", note: "Бизнес и экономика (paywall).", url: "https://www.ft.com" },

    // Reading — books
    { type: "reading", level: "C1", title: "Never Let Me Go", note: "Kazuo Ishiguro: ясный, точный язык.", url: "" },
    { type: "reading", level: "C1+", title: "The Remains of the Day", note: "Ishiguro: нюансы, недосказанность.", url: "" },
    { type: "reading", level: "C1+", title: "Atonement", note: "Ian McEwan: сложный синтаксис, описания.", url: "" },
    { type: "reading", level: "C1", title: "The Handmaid's Tale", note: "Margaret Atwood: стиль, метафора.", url: "" },
    { type: "reading", level: "C1", title: "Sapiens", note: "Yuval Noah Harari: аргументация, обобщения.", url: "" },
    { type: "reading", level: "C1+", title: "Thinking, Fast and Slow", note: "Daniel Kahneman: академический язык (тяжело).", url: "" },
    { type: "reading", level: "C1", title: "The Sixth Extinction", note: "Elizabeth Kolbert: наука и нарратив.", url: "" },
    { type: "reading", level: "C1", title: "Bad Blood", note: "John Carreyrou: бизнес-триллер, естественный язык.", url: "" },
    { type: "reading", level: "C1", title: "Educated", note: "Tara Westover: мемуары, сильная история.", url: "" },

    // Tools
    { type: "tool", level: "любой", title: "Anki", note: "Интервальное повторение чанков.", url: "https://apps.ankiweb.net" },
    { type: "tool", level: "любой", title: "Language Reactor", note: "Двойные субтитры для Netflix/YouTube.", url: "https://www.languagereactor.com" },
    { type: "tool", level: "любой", title: "YouGlish", note: "Произношение слова в живой речи.", url: "https://youglish.com" },
    { type: "tool", level: "любой", title: "Otter.ai / Whisper", note: "Транскрипция своих записей.", url: "https://otter.ai" },
    { type: "tool", level: "любой", title: "NotebookLM", note: "Вопросы к источникам, summary (не заменяет мышление).", url: "https://notebooklm.google.com" },
    { type: "tool", level: "любой", title: "Cambridge Dictionary", note: "Определения, коллокации, аудио.", url: "https://dictionary.cambridge.org" },
    { type: "tool", level: "любой", title: "LDOCE", note: "Определения и примеры.", url: "https://www.ldoceonline.com" },
    { type: "tool", level: "любой", title: "Ozdic", note: "Коллокации.", url: "https://ozdic.com" },
    { type: "tool", level: "любой", title: "Ludwig", note: "Примеры предложений.", url: "https://ludwig.guru" },
    { type: "tool", level: "любой", title: "COCA", note: "Частотность и регистр.", url: "https://www.english-corpora.org" },
    { type: "tool", level: "любой", title: "Sketch Engine", note: "Корпусный анализ.", url: "https://www.sketchengine.eu" },
    { type: "tool", level: "любой", title: "Grammarly", note: "Поверхностные ошибки; не доверяй стилю.", url: "https://www.grammarly.com" },
    { type: "tool", level: "любой", title: "ELSA Speak", note: "Тренировка произношения (опционально).", url: "https://elsaspeak.com" },

    // People
    { type: "people", level: "любой", title: "italki", note: "Преподаватели, можно найти C1-специалиста.", url: "https://www.italki.com" },
    { type: "people", level: "любой", title: "Preply", note: "Репетиторы, гибкое расписание.", url: "https://preply.com" },
    { type: "people", level: "любой", title: "Cambly", note: "Разговорная практика без подготовки.", url: "https://www.cambly.com" },
    { type: "people", level: "любой", title: "Tandem", note: "Языковой обмен.", url: "https://tandem.net" },
    { type: "people", level: "любой", title: "HelloTalk", note: "Обмен с носителями.", url: "https://www.hellotalk.com" },
    { type: "people", level: "любой", title: "r/language_exchange", note: "Поиск партнёра.", url: "https://www.reddit.com/r/language_exchange" },
    { type: "people", level: "любой", title: "Discord для изучающих английский", note: "Низкий порог, но нужна дисциплина.", url: "" },

    // Grammar
    { type: "grammar", level: "C1", title: "Advanced Grammar in Use", note: "Martin Hewings: упражнения и объяснения.", url: "" },
    { type: "grammar", level: "C1+", title: "Practical English Usage", note: "Michael Swan: справочник, отвечает на «почему так».", url: "" },
    { type: "grammar", level: "C1+", title: "Cambridge Grammar of English", note: "Carter & McCarthy: глубокий справочник.", url: "" },
    { type: "grammar", level: "C1", title: "English Collocations in Use Advanced", note: "CUP.", url: "" },
    { type: "grammar", level: "C1", title: "English Idioms in Use Advanced", note: "CUP.", url: "" },
    { type: "grammar", level: "C1", title: "English Phrasal Verbs in Use Advanced", note: "CUP.", url: "" },

    // Exams
    { type: "exam", level: "C1+", title: "C1 Advanced (CAE)", note: "Официальные past papers Cambridge; Writing и Speaking criteria — отличная рубрика для самопроверки.", url: "https://www.cambridgeenglish.org/exams-and-tests/advanced/" },
    { type: "exam", level: "C1+", title: "IELTS 7+", note: "Официальные дескрипторы; Task 2 — хороший формат для аргументации.", url: "https://ielts.org" },
    { type: "exam", level: "C1", title: "CEFR self-assessment grid", note: "Council of Europe: формулировки «can do» для рефлексии.", url: "https://www.coe.int/en/web/common-european-framework-reference-languages" }
  ];

  const RESOURCE_META = {
    types: [
      { id: "all", label: "Все" },
      { id: "podcast", label: "Подкасты" },
      { id: "video", label: "Видео" },
      { id: "reading", label: "Чтение" },
      { id: "tool", label: "Инструменты" },
      { id: "people", label: "Люди" },
      { id: "grammar", label: "Грамматика" },
      { id: "exam", label: "Экзамены" }
    ],
    levels: [
      { id: "all", label: "Все уровни" },
      { id: "B2+", label: "B2+" },
      { id: "C1", label: "C1" },
      { id: "C1+", label: "C1+" }
    ],
    typeLabels: {
      podcast: "подкаст",
      video: "видео",
      reading: "чтение",
      tool: "инструмент",
      people: "люди",
      grammar: "грамматика",
      exam: "экзамен"
    },
    intro: {
      rule: "Одновременно — 2 подкаста, 2 издания и 1 сериал. Не собирай коллекцию, используй то, что открыл.",
      how: [
        "Понимание 90–95%: с трудом, но без постоянных остановок.",
        "Тема интересна тебе, а не «полезна по мнению интернета».",
        "Есть транскрипт — хотя бы для части эпизодов.",
        "Разные акценты и жанры, но не всё сразу."
      ],
      check:
        "Если после 10 минут ты не можешь пересказать 2–3 идеи — материал слишком сложный или ты слушаешь пассивно. Если понимаешь каждое слово без усилий — слишком легко."
    },
    howTo: {
      listen:
        "Первый раз — без паузы, на понимание идеи; второй — с транскриптом, на язык; третий — shadowing 60–90 секунд.",
      watch:
        "Первый проход без субтитров; второй — с английскими; третий — выпиши 10 чанков и перескажи.",
      read:
        "Не останавливайся на каждом слове. Отмечай чанки, которые встречаются повторно. Если на странице больше 5–7 незнакомых слов, мешающих смыслу, — книга пока сложна."
    },
    rotation: [
      ["1–3", "Точность и регистр", "1 новостное издание + 1 нарративный подкаст + TED"],
      ["4–6", "Аргумент", "Дебаты + op-ed + 1 long-form"],
      ["7–9", "Нюанс", "Истории + культура + 1 академический текст"],
      ["10–12", "Синтез и performance", "2 источника на одну тему + exam-style задачи"]
    ],
    avoid: [
      "только один акцент;",
      "только субтитры;",
      "только лёгкий контент;",
      "бесконечный выбор ресурсов вместо практики."
    ],
    minimal: [
      "**BBC Global News** — новости и аудирование.",
      "**The Guardian Long Read** — чтение и лексика.",
      "**TED** — структура, риторика, транскрипты.",
      "**Anki** — повторение.",
      "**italki/Preply** — 2 разговора в неделю.",
      "**AI с рубрикой** — обратная связь между уроками."
    ],
    minimalNote: "Этого достаточно для всего курса."
  };

  /* ------------------------------------------------------------
     Tracker (06-tracker.md)
     ------------------------------------------------------------ */
  const TRACKER = {
    intro:
      "Заполняй вручную или скопируй таблицы в Notion/Excel. Главное — не идеальность, а регулярность.",
    contract: {
      items: [
        "выполнять **80%** запланированных сессий;",
        "делать **минимум один аутпут каждый день** (запись, абзац, summary или 5 предложений);",
        "вести **error log** и возвращаться к повторяющимся ошибкам;",
        "не бросать курс из-за пропущенного дня;",
        "на чекпоинтах смотреть на метрики, а не на ощущения."
      ],
      start: "Дата начала",
      signature: "Подпись",
      why: "Что для меня важно в этом курсе"
    },
    weeklyColumns: [
      { key: "input", label: "Input, мин", type: "number", placeholder: "0" },
      { key: "sources", label: "Статьи / подкасты", type: "text", placeholder: "2 источника" },
      { key: "recordings", label: "Записей", type: "number", placeholder: "0" },
      { key: "words", label: "Слов письма", type: "number", placeholder: "0" },
      { key: "chunks", label: "Новых чанков", type: "number", placeholder: "0" },
      { key: "active", label: "Активных", type: "number", placeholder: "0" },
      { key: "errors", label: "Повторяющиеся ошибки", type: "text", placeholder: "articles, register…" },
      { key: "win", label: "Победа недели", type: "text", placeholder: "что получилось" },
      { key: "focus", label: "Фокус дальше", type: "text", placeholder: "1–2 ошибки" }
    ],
    weeklyNotes: [
      "Input — минуты чистого слушания/чтения без пауз.",
      "Записей — количество завершённых speaking-задач.",
      "Слов письма — суммарно за неделю.",
      "Активных чанков — те, что ты использовал в речи или письме, а не просто узнал."
    ],
    habitDays: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"],
    habitColumns: [
      { key: "input", label: "Input" },
      { key: "anki", label: "Anki" },
      { key: "output", label: "Output" },
      { key: "error", label: "Error log" }
    ],
    habitNote: "Минимальная версия провального дня: **10 минут Anki + 2 минуты записи речи**.",
    errorCategories: ["grammar", "lexis/collocation", "register", "pronunciation", "discourse", "L1 transfer"],
    errorNote:
      "**Раз в неделю:** выбери 1–2 повторяющиеся ошибки, сделай 5 упражнений, используй правильную форму в следующем аутпуте, проверь через неделю.",
    metrics: [
      { key: "test", label: "Языковой тест / 25" },
      { key: "writing", label: "Письмо / 25" },
      { key: "speaking", label: "Речь / 25" },
      { key: "wpm", label: "WPM" },
      { key: "fillers", label: "Fillers/min" },
      { key: "pauses", label: "Mid-clause pauses/min" },
      { key: "listening", label: "Понимание на слух, %" },
      { key: "summary", label: "Summary (1–5)" },
      { key: "chunks", label: "Активных чанков (оценка)" },
      { key: "self", label: "Самооценка C1 / 50" }
    ],
    checkpoints: ["W0", "W4", "W8", "W12"],
    wpmNote:
      "WPM = количество слов ÷ длительность записи в секундах × 60. Пример: 280 слов за 2 минуты 10 секунд (130 сек) → 280 ÷ 130 × 60 ≈ 129 WPM.",
    fillersNote:
      "Посчитай «um», «uh», «like», «you know», «kind of» за минуту. Норма для C1 — меньше 3. Если больше 5 — тренируй паузы вместо заполнителей.",
    monthlyPrompts: [
      "Что стало заметно лучше?",
      "Что всё ещё требует усилий?",
      "Какая ошибка повторяется чаще всего?",
      "Какой аутпут мне больше всего понравился и почему?",
      "Что я изменю в следующем месяце?",
      "Сколько процентов сессий я выполнил? Что помешало?",
      "Какой материал был слишком лёгким/сложным?",
      "Что я сделаю иначе уже на этой неделе?"
    ],
    monthlyMeta: "Ответь письменно, 6–8 предложений.",
    finalPrompt:
      "What has changed in how I understand, speak and write English? What remains difficult? What will I do for the next three months?",
    finalExtras: [
      "Сравни первую и последнюю запись. Что слышно сразу?",
      "Сравни первое и последнее эссе. Что изменилось в структуре, лексике, регистре?",
      "Назови 10 чанков, которые теперь используешь автоматически.",
      "Назови 3 ошибки, которые всё ещё требуют работы."
    ],
    finalMeta: "Финальная рефлексия W12, 300 слов.",
    plan: [
      { n: 1, label: "Месяц 1" },
      { n: 2, label: "Месяц 2" },
      { n: 3, label: "Месяц 3" }
    ],
    planColumns: [
      { key: "input", label: "Input" },
      { key: "output", label: "Output" },
      { key: "project", label: "Проект" }
    ],
    projectIdeas:
      "Презентация на работе, подкаст, блог, собеседование, научная статья, перевод, публичное выступление.",
    reminder:
      "Трекер — не отчёт для начальника. Если таблица стала источником стыда, упрости её до одной строки в день: **что сделал и что заметил**. Курс должен работать на тебя, а не наоборот."
  };

  window.C1DATA = {
    COURSE,
    MODULES,
    DIAGNOSTIC,
    VOCAB,
    PRACTICE,
    RESOURCES,
    RESOURCE_META,
    TRACKER
  };
})();

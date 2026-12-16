# react.dev/learn и TypeScript Handbook: устройство уроков и практики

Метод: исходники прочитаны локально через `git clone --sparse` публичных репозиториев reactjs/react.dev (ветка main), reactjs/ru.react.dev (main, последний коммит 5 декабря 2025) и microsoft/TypeScript-Website (v2). `gh api` для этих репозиториев в этой сессии вернул 403 (доступ не подключён). Сайты typescriptlang.org и gitnation.com не открылись: их нет в разрешённых хостах сессии. Счётчики ниже я получил скриптами (grep/python) по MDX-исходникам в декабре 2026 года. «Слова» здесь — это `wc -w` по исходнику; «слова прозы» — то же после удаления блоков ```…```. Это приблизительные показатели, а не то, что видит читатель на отрисованной странице.

Базовые URL:
- React learn: `https://github.com/reactjs/react.dev/blob/main/src/content/learn/<file>.md` (сокращённо RL/<file>)
- MDX-компоненты: https://github.com/reactjs/react.dev/tree/main/src/components/MDX
- TS Handbook: `https://github.com/microsoft/TypeScript-Website/tree/v2/packages/documentation/copy/en/handbook-v2`

## 1. react.dev/learn: анатомия страницы, челленджи, проекты, аналогии, тон, объём, главы

### Takeaway
Почти каждая страница react.dev/learn устроена по одному шаблону: Intro → YouWillLearn → разделы с живыми песочницами Sandpack → вставки DeepDive/Pitfall/Note → Recap → Challenges. В блоке Challenges 1–5 заданий (в среднем ≈3,6). Подсказка и решение спрятаны за кнопками «Show hint» и «Show solution». Автотестов нет, проверяет себя сам ученик. Самый частый тип задания — «Fix …» (починить баг): слово fix есть в 34 из 91 заголовка. Концептуальные страницы держатся на сквозной метафоре и иллюстрациях.

### Cited Findings

**Компоненты и анатомия страницы**
- Компоненты, которые доступны в MDX: `Intro, YouWillLearn, YouWillLearnCard, Sandpack, Pitfall, Note, DeepDive (через ExpandableCallout), Recap, Challenges, Hint, Solution, Diagram, DiagramGroup, Illustration, IllustrationBlock, CodeStep, ConsoleBlock, LearnMore, Recipes, Math/MathI, TerminalBlock, YouTubeIframe` и др. — [MDXComponents.tsx](https://github.com/reactjs/react.dev/blob/main/src/components/MDX/MDXComponents.tsx)
- Пример шаблона: render-and-commit.md открывается `<Intro>` (2 предложения о цели), затем `<YouWillLearn>` со списком из 4 пунктов («What rendering means in React…»), затем аналогия и `<IllustrationBlock sequential>` из трёх картинок (Trigger/Render/Commit), затем разделы «Step 1/2/3» — [RL/render-and-commit](https://github.com/reactjs/react.dev/blob/main/src/content/learn/render-and-commit.md)
- `<Recap>` — маркированный список из 5–8 тезисов. В state-a-components-memory их 7, например «Use a state variable when a component needs to "remember" some information between renders», «Internally, React matches them up by their order» — [RL/state-a-components-memory](https://github.com/reactjs/react.dev/blob/main/src/content/learn/state-a-components-memory.md)
- `<DeepDive>` — сворачиваемое углубление с заголовком-вопросом, например «How does React know which state to return?» в state-a-components-memory — [там же](https://github.com/reactjs/react.dev/blob/main/src/content/learn/state-a-components-memory.md)
- `<Pitfall>` — короткое предупреждение о типичной ошибке. Пример: «React components are regular JavaScript functions, but **their names must start with a capital letter** or they won't work!» — [RL/your-first-component](https://github.com/reactjs/react.dev/blob/main/src/content/learn/your-first-component.md)
- Частота элементов (по grep): synchronizing-with-effects — 16 Sandpack, 3 DeepDive, 3 Pitfall; preserving-and-resetting-state — 24 Sandpack, 12 Diagram/Illustration; state-as-a-snapshot — 7 Sandpack, 8 иллюстраций; render-and-commit — 3 Sandpack, 9 иллюстраций; reusing-logic-with-custom-hooks — 25 Sandpack — [каталог learn](https://github.com/reactjs/react.dev/tree/main/src/content/learn)
- В запуске сайта авторы назвали «diagrams, illustrations, challenges, and over 600 new interactive examples». О песочницах: «You can edit any sandbox, or press "Fork"… Sandboxes let you quickly play with the React APIs, explore your ideas, and check your understanding» — [Introducing react.dev (2023-03-16)](https://react.dev/blog/2023/03/16/introducing-react-dev) ([исходник](https://github.com/reactjs/react.dev/blob/main/src/content/blog/2023/03/16/introducing-react-dev.md))
- О диаграммах: «When we couldn't figure out how to explain something with code and words alone, we've added diagrams» — [там же](https://react.dev/blog/2023/03/16/introducing-react-dev)

**Челленджи: сколько, какие, как раскрывается решение**
- Блок `<Challenges>` есть на 25 страницах, всего в них 91 задание (подсчёт заголовков `####` внутри блока). Минимум на странице — 1 (writing-markup-with-jsx, state-as-a-snapshot, passing-data-deeply-with-context, importing-and-exporting-components), максимум — 5 (lifecycle-of-reactive-effects, preserving-and-resetting-state, reusing-logic-with-custom-hooks) — [каталог learn](https://github.com/reactjs/react.dev/tree/main/src/content/learn)
- Типы по заголовкам: «Fix …»/«Find and fix…» — 34 из 91 (например, «Fix stuck form inputs», «Fix a crash», «Fix an interval that fires twice», «Find and fix the mutation»). Остальные задания: реализовать («Implement a traffic light», «Implement `useReducer` from scratch», «Implement the state queue yourself» — то есть воспроизвести механизм самому); извлечь или отрефакторить («Extract a `useCounter` Hook», «Refactor a series of `? :` to `if` and variables», «Remove unnecessary state»); дописать («Complete the gallery»); творческое («Your own component»); «найди ошибку» без кода («Spot the mistake»); расследование («Investigate a stale value bug»). Страница removing-effect-dependencies состоит из одних fix: 4 из 4 — [RL/removing-effect-dependencies](https://github.com/reactjs/react.dev/blob/main/src/content/learn/removing-effect-dependencies.md), [RL/your-first-component](https://github.com/reactjs/react.dev/blob/main/src/content/learn/your-first-component.md), [RL/lifecycle-of-reactive-effects](https://github.com/reactjs/react.dev/blob/main/src/content/learn/lifecycle-of-reactive-effects.md)
- На странице you-might-not-need-an-effect все 4 задания сформулированы как «X without Effects» («Transform data…», «Cache a calculation…», «Reset state…», «Submit a form…»). Это тренировка на отказ от антипаттерна — [RL/you-might-not-need-an-effect](https://github.com/reactjs/react.dev/blob/main/src/content/learn/you-might-not-need-an-effect.md)
- Интерфейс (по исходнику компонента): заголовок «Try out some challenges», счётчик «Challenge N of M», кнопки «Show hint»/«Hide hint» и «Show solution»/«Hide solution», кнопка «Next Challenge». В режиме `isRecipes` те же компоненты показывают «Try out some examples» / «Example N of M» — [Challenge.tsx](https://github.com/reactjs/react.dev/blob/main/src/components/MDX/Challenges/Challenge.tsx), [Challenges.tsx](https://github.com/reactjs/react.dev/blob/main/src/components/MDX/Challenges/Challenges.tsx)
- В разметке задание выглядит так: текст условия, стартовый `<Sandpack>`, необязательный `<Hint>`, затем `<Solution>` с объяснением и рабочим Sandpack. Автоматической проверки или тестов в компонентах Challenges нет (в исходнике видны только кнопки показа/скрытия). Подсказки встречаются редко: например, 1 на state-a-components-memory, 5 на lifecycle-of-reactive-effects, 0 на conditional-rendering — [Challenge.tsx](https://github.com/reactjs/react.dev/blob/main/src/components/MDX/Challenges/Challenge.tsx), [каталог learn](https://github.com/reactjs/react.dev/tree/main/src/content/learn)
- Пример подсказки, которая учит стратегии поиска, а не выдаёт ответ: «Are there any limitations on _where_ Hooks may be called? … Check if there are any comments disabling the linter checks--this is where the bugs often hide!» — [RL/state-a-components-memory](https://github.com/reactjs/react.dev/blob/main/src/content/learn/state-a-components-memory.md)
- В launch-посте: «Most pages in the Learn section end with a few challenges to check your understanding» — [Introducing react.dev](https://react.dev/blog/2023/03/16/introducing-react-dev)
- Предсказание внутри урока (по сути шаг Predict из PRIMM): «Try to guess what clicking this button will alert», «Would it say "0" or "5"? Have a guess!», «Make a guess based on what you know, and then try it», затем «Surprised? If you use the substitution method…». Метод подстановки значения переменной (substitution) вводится как инструмент трассировки — [RL/state-as-a-snapshot](https://github.com/reactjs/react.dev/blob/main/src/content/learn/state-as-a-snapshot.md)

**Проекты: Tic-Tac-Toe и Thinking in React**
- Tic-Tac-Toe — самая длинная страница раздела (≈11 800 слов, 14 Sandpack, 7 Note). Структура: «What are you building?» → «Setup» → «Overview» (Inspecting the starter code, Building the board, Passing data through props, Making an interactive component, React Developer Tools) → «Completing the game» (Lifting state up, Why immutability is important, Taking turns, Declaring a winner) → «Adding time travel» (…Picking a key, Implementing time travel, Final cleanup) → «Wrapping up». Отдельного блока Challenges нет: в «Wrapping up» есть список идей доработки (это видно по структуре; дословно я его не проверял) — [RL/tutorial-tic-tac-toe](https://github.com/reactjs/react.dev/blob/main/src/content/learn/tutorial-tic-tac-toe.md)
- Thinking in React — методика из 5 шагов поверх макета: «Start with the mockup» → «Step 1: Break the UI into a component hierarchy» → «Step 2: Build a static version» → «Step 3: Find the minimal but complete representation of UI state» → «Step 4: Identify where your state should live» → «Step 5: Add inverse data flow» — [RL/thinking-in-react](https://github.com/reactjs/react.dev/blob/main/src/content/learn/thinking-in-react.md)
- Launch-пост: «If you like to learn by doing, we recommend checking out the Tic-Tac-Toe Tutorial»; о Thinking in React: «that's the tutorial that made React "click" for many of us» — [Introducing react.dev](https://react.dev/blog/2023/03/16/introducing-react-dev)

**Аналогии (дословно)**
- Повар и официант: «Imagine that your components are cooks in the kitchen… React is the waiter who puts in requests from customers and brings them their orders». Три шага привязаны к метафоре: Triggering (заказ уходит на кухню), Rendering (кухня готовит), Committing (блюдо ставят на стол) — [RL/render-and-commit](https://github.com/reactjs/react.dev/blob/main/src/content/learn/render-and-commit.md)
- Снимок: «state behaves more like a snapshot»; «State actually "lives" in React itself--as if on a shelf!». У аналогии прямо указано, где она перестаёт работать: «Unlike a photograph or a movie frame, the UI "snapshot" you return is interactive» — [RL/state-as-a-snapshot](https://github.com/reactjs/react.dev/blob/main/src/content/learn/state-as-a-snapshot.md)
- Ref как карман: «It's like a secret pocket of your component that React doesn't track. (This is what makes it an "escape hatch"…)». Плюс модельная реализация: «you can imagine that inside of React, `useRef` is implemented like this…» (через useState) — [RL/referencing-values-with-refs](https://github.com/reactjs/react.dev/blob/main/src/content/learn/referencing-values-with-refs.md)
- Эффекты как синхронизация: «An Effect can only do two things: to start synchronizing something, and later to stop synchronizing it». Ожидание новичка опровергается явно: «Intuitively, you might think that React would start synchronizing when your component mounts… However, this is not the end of the story!» — [RL/lifecycle-of-reactive-effects](https://github.com/reactjs/react.dev/blob/main/src/content/learn/lifecycle-of-reactive-effects.md). Effects как выход наружу: «"step out" of your React code and synchronize with some external system» — [RL/synchronizing-with-effects](https://github.com/reactjs/react.dev/blob/main/src/content/learn/synchronizing-with-effects.md)
- Чистота как математическая формула: раздел «Purity: Components as formulas», «y = 2x… If x = 2 then y = 4. Always.» — [RL/keeping-components-pure](https://github.com/reactjs/react.dev/blob/main/src/content/learn/keeping-components-pure.md)
- Хуки сравниваются с импортами: «Hooks might remind you of imports: they need to be called unconditionally» — [RL/state-a-components-memory](https://github.com/reactjs/react.dev/blob/main/src/content/learn/state-a-components-memory.md)

**Тон**
- Обращение на «you», разговорный стиль с юмором («Well, that was fun», «Surprised?», «Who has the time for this?!»). Главное правило выделяется жирным внутри абзаца, например «**A state variable's value never changes within a render,**» — [RL/state-as-a-snapshot](https://github.com/reactjs/react.dev/blob/main/src/content/learn/state-as-a-snapshot.md), [Introducing react.dev](https://react.dev/blog/2023/03/16/introducing-react-dev)
- Предостерегающие советы-императивы: «**Don't rush to add Effects to your components.**» — [RL/synchronizing-with-effects](https://github.com/reactjs/react.dev/blob/main/src/content/learn/synchronizing-with-effects.md)

**Объём страниц (мои замеры)**
| страница | всего слов | слов прозы | прозы до Challenges | заданий |
|---|---|---|---|---|
| render-and-commit | 1235 | 1028 | 1028 | 0 |
| state-as-a-snapshot | 1972 | 1417 | 1205 | 1 |
| your-first-component | 1760 | 1344 | 1070 | 4 |
| conditional-rendering | 2442 | 1470 | 1126 | 3 |
| state-a-components-memory | 8765 | 2102 | 1464 | 4 |
| referencing-values-with-refs | 2949 | 2090 | 1378 | 4 |
| updating-objects-in-state | 4518 | 2184 | 1716 | 3 |
| you-might-not-need-an-effect | 8219 | 4950 | 4025 | 4 |
| synchronizing-with-effects | 8550 | 5988 | 4796 | 4 |
| removing-effect-dependencies | 9572 | 4480 | 3318 | 4 |
- Источник: [каталог learn](https://github.com/reactjs/react.dev/tree/main/src/content/learn). В state-a-components-memory большая часть объёма (8765 против 2102) — это повторяющиеся данные в Sandpack: массив описаний скульптур копируется в каждую песочницу.

**Структура глав**
- Сайдбар: GET STARTED (Quick Start → Tutorial: Tic-Tac-Toe, Thinking in React; Installation; Setup; React Compiler) и LEARN REACT — 4 главы. Describing the UI (9 страниц), Adding Interactivity (7), Managing State (7), Escape Hatches (8) — [sidebarLearn.json](https://github.com/reactjs/react.dev/blob/main/src/sidebarLearn.json)
- Обзорная страница главы (например adding-interactivity.md, ≈2860 слов, 9 Sandpack) устроена так: `<Intro>`, затем `<YouWillLearn isChapter={true}>` со ссылками на все подстраницы, затем по одному разделу на каждую подстраницу (короткий пример + `<LearnMore path=…>`), в конце «What's next?». Challenges на обзорных страницах нет — [RL/adding-interactivity](https://github.com/reactjs/react.dev/blob/main/src/content/learn/adding-interactivity.md)
- Launch-пост: «Pages in the Learn section only rely on concepts introduced by the earlier pages». Страницы бывают трёх видов: навык или техника (Writing Markup with JSX), идея (Render and Commit, State as a Snapshot), рекомендации из опыта (You Might Not Need an Effect). Учебник учит только хукам: раньше читателям приходилось «learn React twice: once with class components and then once again with Hooks» — [Introducing react.dev](https://react.dev/blog/2023/03/16/introducing-react-dev)
- Авторство: «Rachel Nabors led the project (and provided the illustrations), and Dan Abramov designed the curriculum». Сайт прошёл alpha/beta-тестирование с участием сообщества — [Introducing react.dev](https://react.dev/blog/2023/03/16/introducing-react-dev)

**Русский перевод ru.react.dev**
- Перевод неполный. Эвристика (доля кириллицы в прозе) по 47 файлам `src/content/learn` дала ≈16 переведённых страниц: your-first-component, render-and-commit, state-as-a-snapshot, referencing-values-with-refs, synchronizing-with-effects, you-might-not-need-an-effect, conditional-rendering, rendering-lists, thinking-in-react, index и др. Остальные ≈31 остаются на английском, среди них все обзоры глав, tutorial-tic-tac-toe, state-a-components-memory, managing-state — [reactjs/ru.react.dev learn](https://github.com/reactjs/ru.react.dev/tree/main/src/content/learn)
- Примеры переведённой терминологии: «Рендер и фиксация» (render and commit), «Возможно, вам не нужен Эффект», «Обращаемся к значениям через рефы» — [ru render-and-commit](https://github.com/reactjs/ru.react.dev/blob/main/src/content/learn/render-and-commit.md), [ru you-might-not-need-an-effect](https://github.com/reactjs/ru.react.dev/blob/main/src/content/learn/you-might-not-need-an-effect.md), [ru referencing-values-with-refs](https://github.com/reactjs/ru.react.dev/blob/main/src/content/learn/referencing-values-with-refs.md)

### Inferences
- Чек-лист урока по образцу react.dev: Intro из 1–3 предложений + 3–7 пунктов «вы узнаете» → ≈1000–1700 слов прозы → Recap из 5–8 тезисов → 3–4 задания. Длинные страницы про эффекты (4–6 тыс. слов) — исключение, для мобильного PWA их лучше дробить.
- У нас практика сильнее: автопроверка тестами, разные типы заданий, PRIMM. У react.dev сильнее подача: сквозная метафора с иллюстрацией, «угадай, потом запусти», подсказки как вопросы-стратегии, задания на отказ от антипаттерна.
- В state-as-a-snapshot аналогия сама оговаривает, где она ломается («Unlike a photograph…»). Это готовый образец для нашего обязательного поля «где ломается».
- Доля bugfix (~37%) — довод держать bugfix основным типом практики в темах про state и effects.
- Слабые стороны react.dev для нашей аудитории: нет автопроверки, нет MCQ, Parsons и трассировки как отдельных типов; решение открывается в один клик (ничего не подталкивает сначала попытаться); нет глоссария; страницы длинные для телефона; русский перевод покрывает примерно треть раздела.

### Gaps
- Talk «Gateway to React: The React.dev Story» (GitNation) прочитать не удалось: хост закрыт. Подробности решений о педагогике кроме launch-поста не проверены.
- Как выглядят иллюстрации и Sandpack на отрисованной странице, я не смотрел: работал только с исходниками.
- Дословное содержание «Wrapping up» в Tic-Tac-Toe (список доработок) не извлекалось.

## 2. TypeScript Handbook: структура, twoslash, упражнения, тон

### Takeaway
Handbook — линейный справочный курс без упражнений. Задача — «comfortably read in a few hours». Главная педагогическая находка — twoslash: примеры кода проверяются компилятором, ожидаемые ошибки размечаются (`// @errors: 2345`), выведенные типы показываются (`^?`), из примера можно сделать ссылку на Playground. Многие примеры показывают сначала ошибку, потом её исправление.

### Cited Findings
- Состав handbook-v2: The Handbook (введение), Basics, Everyday Types, Narrowing, More on Functions, Object Types, Type Manipulation (Creating Types from Types, Generics, Keyof, Typeof, Indexed Access, Conditional, Mapped, Template Literal), Classes, Modules, Type Declarations, Understanding Errors — [handbook-v2](https://github.com/microsoft/TypeScript-Website/tree/v2/packages/documentation/copy/en/handbook-v2)
- Вводные страницы для разной аудитории: «TS for the New Programmer», «TS for JS Programmers», «TS for OOPers» (Java/C#), «TS for Functional Programmers» — [get-started](https://github.com/microsoft/TypeScript-Website/tree/v2/packages/documentation/copy/en/get-started)
- Цели, сформулированные самим Handbook: «A reader who completes the walkthrough should be able to: Read and understand commonly-used TypeScript syntax and patterns; Explain the effects of important compiler options; Correctly predict type system behavior in most cases». Non-goals: «concise document that can be comfortably read in a few hours»; «does not fully introduce core JavaScript basics like functions, classes, and closures»; не спецификация языка; интеграция с инструментами вне темы. Без знания JS советуют сначала изучить JS — [The Handbook.md](https://github.com/microsoft/TypeScript-Website/blob/v2/packages/documentation/copy/en/handbook-v2/The%20Handbook.md)
- Деление на два слоя: Handbook читается сверху вниз, Reference — отдельные глубокие статьи «no aim for continuity» — [там же](https://github.com/microsoft/TypeScript-Website/blob/v2/packages/documentation/copy/en/handbook-v2/The%20Handbook.md)
- Объём и плотность примеров (мои замеры: слова / блоки ```ts / `@errors` / `^?`): Basics 3100/13/5/1; Everyday Types 4241/35/11/2; Narrowing 4055/34/8/26; More on Functions 4409/53/14/2; Object Types 4928/63/21/18; Classes 5411/71/25/11; Understanding Errors 431/3/3/0; TS for JS Programmers 1382/16/4/2. Слова «exercise» нет ни в одном файле handbook-v2 и get-started — [handbook-v2](https://github.com/microsoft/TypeScript-Website/tree/v2/packages/documentation/copy/en/handbook-v2), [get-started](https://github.com/microsoft/TypeScript-Website/tree/v2/packages/documentation/copy/en/get-started)
- Twoslash: «The error messages… are provided by the TypeScript compiler»; «We explicitly mark what errors are expected in the code sample, if it doesn't occur twoslash throws». Возможности: скрыть отвлекающий код (пример компилируется целиком, а читатель видит только последние строки), подсветить символы, обработать мультифайловые импорты, «Creating a playground link for the code» — [ts-twoslasher README](https://github.com/microsoft/TypeScript-Website/blob/v2/packages/ts-twoslasher/README.md)
- Сценарий «ошибка → объяснение → исправление» в Narrowing: сначала `padLeft` с `// @errors: 2345` и «Uh-oh, we're getting an error on `padding`. TypeScript is warning us…», затем проверка `typeof` — [Narrowing.md](https://github.com/microsoft/TypeScript-Website/blob/v2/packages/documentation/copy/en/handbook-v2/Narrowing.md)
- Basics начинается с поведения JavaScript-значений («Each and every value in JavaScript has a set of behaviors you can observe…»), а не с синтаксиса типов. Первая ошибка компилятора — вызов строки `message()` (2349) — [Basics.md](https://github.com/microsoft/TypeScript-Website/blob/v2/packages/documentation/copy/en/handbook-v2/Basics.md)
- Тон дружелюбный, на «we/you»: «Congratulations on choosing TypeScript as one of your first languages — you're already making good decisions!» — [TS for the New Programmer](https://github.com/microsoft/TypeScript-Website/blob/v2/packages/documentation/copy/en/get-started/TS%20for%20the%20New%20Programmer.md)

### Inferences
- Самое полезное для нас — принцип twoslash: каждый пример кода в уроке проверяется сборкой, а ожидаемая ошибка размечается явно (тест примеров в CI). Это защищает «пошаговые разборы» от устаревания. Показ выведенного типа (`^?`) — хорошая основа для задания trace: «предскажи тип или значение».
- Отдельная страница «Understanding Errors» (431 слово) — модель для мини-урока «как читать сообщение об ошибке», который стоит поставить рано.
- Брать не стоит: отсутствие практики, справочную плотность (4–5 тыс. слов на страницу) и подачу без аналогий и картинок. Для джуна Handbook — справочник, а не курс.

### Gaps
- typescriptlang.org не открылся (хост не разрешён). Не проверено: как на отрисованном сайте выглядят hover-подсказки и кнопка Try/Playground, есть ли где-то на сайте квизы. В исходниках handbook-v2 и get-started упражнений нет. Раздел Playground Examples не исследовался.

## 3. Сильные и слабые стороны: что взять маленькому приложению

### Takeaway
Брать у react.dev стоит шаблон страницы, предсказание перед запуском, аналогию с иллюстрацией и явной границей применимости, блок из 3–4 заданий с упором на bugfix и подсказки-вопросы. У TS Handbook — примеры, которые проверяет компилятор, и показ ошибки до исправления. Не брать: длинные страницы, решение в один клик без попытки, отсутствие автопроверки.

### Cited Findings
- Шаблон Intro/YouWillLearn/Recap/Challenges и механика hint/solution — [Challenge.tsx](https://github.com/reactjs/react.dev/blob/main/src/components/MDX/Challenges/Challenge.tsx), [RL/render-and-commit](https://github.com/reactjs/react.dev/blob/main/src/content/learn/render-and-commit.md)
- Предсказание («Have a guess!») и метод подстановки — [RL/state-as-a-snapshot](https://github.com/reactjs/react.dev/blob/main/src/content/learn/state-as-a-snapshot.md)
- 34 из 91 задания — fix — [каталог learn](https://github.com/reactjs/react.dev/tree/main/src/content/learn)
- Проверяемые компилятором примеры — [ts-twoslasher README](https://github.com/microsoft/TypeScript-Website/blob/v2/packages/ts-twoslasher/README.md)
- Handbook рассчитан на чтение «in a few hours» и не содержит упражнений — [The Handbook.md](https://github.com/microsoft/TypeScript-Website/blob/v2/packages/documentation/copy/en/handbook-v2/The%20Handbook.md)

### Inferences
- Как сопоставить с нашей схемой. «Кратко» ≈ Intro, но короче и с определением. YouWillLearn → цели урока. DeepDive → сворачиваемый блок «под капотом» (необязательный). Pitfall → тип сноски «частая ошибка» и источник дистракторов для MCQ concept. Recap → финальные тезисы. Challenges → наши code/bugfix с тестами. «Guess, then try» → шаг Predict и задания trace.
- Чего у react.dev нет, а у нас есть: Parsons, MCQ с объяснением для каждого варианта, review, глоссарий. Это наше преимущество, копировать там нечего.
- Решения стоит открывать только после попытки или после подсказки (у react.dev их можно открыть сразу). Это вывод из педагогики PRIMM и не проверен на данных react.dev.
- Мини-проекты по типу Tic-Tac-Toe и Thinking in React (пошаговая методика на макете) хорошо подходят как капстоун главы.

### Gaps
- Данных об эффективности формата react.dev (метрики, A/B, опросы) в открытых источниках я не нашёл.

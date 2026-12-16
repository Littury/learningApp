<!-- Источник: сессия «New session» (Claude с доступом к браузеру на компьютере пользователя), 16.12.2026, 10:34–10:36 UTC. Страницы открывались вживую: WebFetch и встроенный браузер. Текст перенесён без изменений. -->

# Сверка PracticesSkill с живыми сайтами (16.12.2026)

Как проверял: WebFetch (страница приходит как markdown) и встроенный браузер (DOM через JS) для react.dev, learn.javascript.ru и web.dev. Где написано «не проверено», это значит, что страницу не открывал или не видел её отрисованной.

## 1. MDN Learn
- **Цели урока.** Подтвердилось, но не таблицей целей. Сверху однострочная таблица «Prerequisites:», под ней метка «Learning outcomes:» и маркированный список. Заголовка «Objective» нет. Примеры: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model, https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Functions (9 пунктов).
- **Test your skills.** Есть, это отдельные страницы, например https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Test_your_skills/Box_model. Отличия от отчёта:
  - В начале идёт раздел «Interactive challenge»: встроенный скрим Scrimba («complete the tasks on the timeline»).
  - Потом задачи «Box model 1/2/3» со стартовым кодом. На индексной странице Learn сказано, что код открывают кнопкой «Play» в MDN Playground (или копируют в CodePen/JSFiddle), а в части задач скачивают starter files.
  - Решение спрятано за «Click here to show the solution» под каждой задачей. Что это `<details>`, по markdown не подтвердил.
  - Автопроверки нет, подтвердилось.
- **Challenges.** Отдельные страницы в сайдбаре («Challenge: Fixing blog styles», «Challenge: Image gallery»), подтвердилось.
- **Интерактивные примеры.** В уроках есть блоки кода «Edit the example below» и live sample. Ещё есть ссылки на демо на mdn.github.io и решения в github.com/mdn/css-examples (…/learn/solutions.md). Есть ли iframe внутри урока, не проверено.
- **Новое.** Плотная интеграция со Scrimba как «MDN learning partner»: ссылки прямо в уроках (Box model → «Learn margins via flags») и в навбаре.
- **RU.** https://developer.mozilla.org/ru/docs/Learn_web_development открывается («Изучение веб-разработки», перевод сообщества). Переведена только часть: многие пункты сайдбара, включая все «Test: …» и «Challenge: …», ведут на /en-US/.
- Даты: индекс Learn изменён 30.11.2026, урок Box model 07.11.2025, тест Box model 03.02.2026.

## 2. learn.javascript.ru
- **Важность.** Задача показывает «важность: N». У элемента `span.task__importance` есть title: «Насколько эта задача важна для освоения материала, от 1 до 5». Других пояснений не нашёл, /importance отдаёт 404. Видел значения 1, 4 и 5.
- **Решение.** Это кнопка `<button class="task__solution">решение</button>`, решение раскрывается по клику. Проверено в DOM на https://learn.javascript.ru/task/is-empty.
- **Песочница с тестами.** Есть, но не у всех задач. Это внешний plnkr, а не своя песочница:
  - «Открыть песочницу с тестами для задачи.» → https://plnkr.co/edit/JIyl1Teja6Bk5DKb?p=preview
  - «Открыть решение с тестами в песочнице.» → https://plnkr.co/edit/YcCSfbSzYnsB1tbB?p=preview
  - Что внутри mocha, не проверял. На https://learn.javascript.ru/task/pow тестовой песочницы нет, только кнопки «выполнить» и «открыть в песочнице» у примеров.
- **Новое (в отчёте не видел).**
  - В шапке раздел «Тесты знаний» (https://learn.javascript.ru/quiz), не открывал.
  - Платные EPUB/PDF (/ebook).
  - «Карта учебника» с переключателем «Показать задачи».
  - Комментарии и «Редактировать на GitHub».
  - Обновление на главной: 13.12.2026.

## 3. Дока
- **Структура плавает, а не идёт по одному шаблону.**
  - https://doka.guide/css/flex/: Кратко → Пример → Как понять → Как пишется → Подсказки. «На практике» нет.
  - https://doka.guide/js/function/: Кратко → Как пишется → Как понять → На практике («… советует») → На собеседовании. «Подсказки» нет.
  - https://doka.guide/js/closures/: Кратко → тематические разделы → На практике → На собеседовании. «Как пишется», «Как понять» и «Подсказки» нет.
- **Демо.** Есть ссылки «Открыть демо в новой вкладке» (/js/function/demos/basic/ и др.). Что это iframe, по markdown не подтвердил.
- **На собеседовании.**
  - Подтвердилось: вопросы с ответами экспертов («Имя Фамилия отвечает»), у ответа «+ Развернуть» (судя по метке, свёрнут).
  - Есть ссылки «🤚 Я знаю ответ» на GitHub и вопросы без ответа: «Это вопрос без ответа. Вы можете помочь!».
  - На /js/function/ 9 вопросов, 8 с ответом.
- **Сколько статей.** Счётчика на сайте нет. Вручную не считал.
- **Новое.** Сайт живой: обновления 03.12.2026, хоткей Ctrl+K и блок «Дока 🤝 ИИ» с MCP-сервером (`npx -y @doka-guide/mcp`).

## 4. web.dev/learn
- **Квизы живы на новой платформе.** На https://web.dev/learn/css/box-model?hl=en в DOM блок `div.wd-assessment` с кастомным элементом `<devsite-multiple-choice>`, заголовок «Check your understanding».
  - HTML (https://web.dev/learn/html/forms): «Check your understanding», есть фидбэк «Correct!/Try again».
  - Performance (https://web.dev/learn/performance/understanding-the-critical-path и урок про video): блок называется «Test your knowledge».
  - **JavaScript:** в https://web.dev/learn/javascript/data-types квиза нет. Другие уроки JS не смотрел, поэтому «в Learn JavaScript квизов нет» пока только по одному уроку.
  - Accessibility: в одном уроке (alternative media) квиза нет.
- **Glitch.** Ни одного Glitch-iframe и ни одного уведомления про Glitch не нашёл. Демо на CodePen (`codepen.io/web-dot-dev/embed/...`, в box-model 6 штук). В Performance встроено демо с chrome.dev (`chrome.dev/f/learn_performance_video/`).
- **Курсы на /learn.** HTML, CSS, JavaScript, AI, Performance, Privacy, Accessibility, Images, Design, Forms, PWA, Testing. Меток new/updated нет. Есть https://web.dev/learn/llms.txt.
- **Новое.** Есть машинный перевод на русский (?hl=ru, «Модель коробки»).

## 5. react.dev/learn
Проверено в браузере на https://react.dev/learn/rendering-lists:
- Заголовки: «You will learn» (h3, список) → разделы → «Pitfall» (h3) → «Note» → Deep Dive (h4 «Displaying several DOM nodes…», кнопка «Show Details») → «Recap» (h2) → «Try out some challenges» (h2).
- Челленджи: «Challenge 1 of 4: …», вкладки «1. Splitting a list in two» … «4. List with a separator», кнопки «Show solution» и «Next Challenge». Есть ли «Show hint» в ch.1, в DOM не видно (подсказка есть в исходнике в 3 из 4 челленджей).
- Sandpack: кнопки «Download», «Reload», «Clear», «Fork», «Console», вкладки файлов (App.js, data.js, utils.js). Бандлер в iframe на sandpack-bundler…pages.dev.
- Иллюстрации: на https://react.dev/learn/render-and-commit подписи «Illustrated by Rachel Lee Nabors» (3 шт.), метафора «React как официант в ресторане».
- Новое: версия v19.3 в шапке, кнопка «Copy page». В исходнике у Sandpack есть аннотации `expectedErrors: {'react-compiler': [...]}`.

## 6. TypeScript Handbook
- У каждого примера ссылка «Try» → Playground (`/play/#code/...`), подтвердилось.
- Ошибки компилятора выводятся под кодом с номером (2345, 2322), подтвердилось.
- Типы при наведении есть: на https://www.typescriptlang.org/docs/handbook/2/narrowing.html видны строки «(parameter) padding: number». Отрисованный tooltip глазами не видел.
- Упражнений нет, подтвердилось.
- Новое: в Playground баннер «TypeScript 7 and multi-file projects are now available. Try the new Playground!» → /play/v2/. В навигации «What's New» до TS 6.0. Handbook обновлён 14.12.2026 (это из пересказа хвоста страницы, не дословно).

## 7. The Odin Project
- «Knowledge check» нет ни в одном из трёх проверенных уроков. Заголовки:
  - https://www.theodinproject.com/lessons/foundations-introduction-to-html-and-css: Introduction / Lesson overview / разделы / Assignment
  - https://www.theodinproject.com/lessons/foundations-variables-and-operators: то же, отдельного «Additional resources» нет, ссылки внутри Assignment
  - https://www.theodinproject.com/lessons/foundations-elements-and-tags: то же
- Объявления об удалении Knowledge check не нашёл: ни на сайте, ни в README, ни на первой странице коммитов (22.11–16.12.2026). PR #31411 не открывал. Твоя дата (сентябрь 2026) живыми страницами не подтверждена и не опровергнута: секции просто нет.
- **Новое, важное.** Сейчас идёт следующая волна: удаляют **Additional resources**. Коммиты #31588 (01.12), #31576 и #31575 (26.11), #31564 (~23.11), пока в Ruby-курсах. Структура урока сжимается до Introduction / Lesson overview / разделы / Assignment.
- /lessons/foundations-flexbox-intro отдаёт 404 (URL сменился). /paths: Foundations, Full Stack JavaScript (7 курсов), Full Stack Ruby on Rails (8 курсов).

## 8. WebAIM и Chrome for Developers
- https://webaim.org/articles/: справочные статьи, упражнений и квизов нет. https://webaim.org/training/: очный тренинг на паузе, $950 с человека, «many activities». Виртуальный тренинг и платный онлайн-курс по документам (/training/virtual/, /training/docs/) не открывал.
- https://developer.chrome.com/docs/devtools: туториалы («A hands-on tutorial…» по Network panel) и видео. Курсов, квизов и проверяемых упражнений не нашёл. На главной ссылка «Learn AI testing» (/docs/ai/evals), не открывал.

## Не удалось
- Дословный текст раздела «Что не удалось проверить» в report.md: WebFetch обрезал файл, сверял по пересказу.
- learn.javascript.ru/importance (404), TOP flexbox-intro (404).
- Отрисованный вид MDN «Click here to show the solution» и iframe в уроках MDN.
- Содержимое plnkr (mocha или нет), Тесты знаний LJS, PR #31411 TOP.

---

# learn.javascript.ru — «Тесты знаний» (проверено в браузере 16.12.2026)

<!-- Источник: та же сессия «New session», по запросу пользователя. Без входа и ввода данных; тест «Язык JavaScript» пройден наугад. -->

**Какие тесты.** https://learn.javascript.ru/quiz («Тестирование знаний») — всего 2 теста: «Язык JavaScript» («Только сам JavaScript, без браузерных и иных расширений.», https://learn.javascript.ru/quiz/js-basic) и «DOM, работа со страницей» (не открывался). Выбрать уровень или тему нельзя. Цель, по словам сайта: «не только проверить знания, но и помочь заполнить пробелы в них».

**Устройство.** 20 вопросов, по одному на экране, полоска номеров 1–20, кнопка «Продолжить». Все вопросы с одним верным ответом (радиокнопки, 2–6 вариантов). Почти все — чтение кода («Что выведет этот код?», `[] + false - null + true`, `for(var i…) setTimeout`, `alert(str)` до `let str`), несколько — на понятия («Что такое ECMAScript?»). Встречаются шуточные дистракторы: «Ломает интерпретатор javascript.», «Как повезёт.». Таймера нет. Стартового экрана нет — сразу вопрос 1.

**Проверка и обратная связь.** Проверяет сервер автоматически. После вопроса фидбэка нет: сразу следующий. В конце: процент («Ваш результат: 20%»), «предположительный уровень» («Новичок»), процентиль («лучше, чем 3% респондентов») и список всех вопросов с отмеченными выбранным и правильным вариантами. **Объяснений, почему ответ верен или неверен, нет.** Есть «Пройти тест заново» и «Опубликовать результат в профиле».

**Доступ.** Бесплатно и без входа; публикация результата, судя по названию, требует профиля (не проверялось). Сертификата не видно.

**Пример.** В1: «Есть ли разница между выражениями?» `!!( a && b )` / `(a && b)` — «Да.» / «Нет.» / «В первом выражении ошибка…»; верный «Да.», узнаёшь это только в конце. В2: `break me;` — «Ломает интерпретатор javascript.» / «Выходит из текущего блока цикла или switch на метку «me».» / «Выдает ошибку.».

Оговорка: ответы ставились скриптом наугад, проценты ничего не говорят о сложности.

---

<!-- Источник: та же сессия «New session», по запросу пользователя, 2 прохождения. Текст перенесён без изменений. -->

# learn.javascript.ru — тест «DOM, работа со страницей» (браузер, 16.12.2026, 2 прохождения)
Без входа и без ввода данных, «Опубликовать результат» не нажимал. Старт: https://learn.javascript.ru/quiz → POST /quiz/start/dom → https://learn.javascript.ru/quiz/dom
**Оговорка:** оба раза отвечал скриптом наугад. В 1-м прохождении выбирал первый вариант, во 2-м — последний (в multi все варианты). Результаты 15% / 2% и 25% / 14% ничего не говорят о сложности.

## 0. Главное: вопросы случайные из банка
- Во 2-м прохождении из 20 вопросов **13 новых**, 7 повторились, порядок другой. Значит, при каждом старте 20 вопросов выбираются из банка больше 20 (оценка: не меньше 33 разных за два прохода). Для теста «Язык JavaScript» это не проверял.

## 1. Формат
- **20 вопросов**, на экране по одному, кнопка «Продолжить».
- Есть одиночный выбор `single` (радиокнопки) и множественный `multi` (чекбоксы). Множественных было **4 из 20** в 1-м прохождении и **7 из 20** во 2-м. Ввода текста и интерактива со страницей нет.
- Что ответов несколько, прямо сказано только в одном вопросе: «Если подходят несколько вариантов из перечисленных – выберите несколько.» В остальных это видно только из формулировки («Какие варианты…», «В каких случаях…») или не видно вообще («Какое событие не может быть вызвано кликом мыши ?» — это multi с одним верным ответом).
- **Multi засчитывается только при точном совпадении.** Если отметить все варианты, вопрос не засчитан, даже когда среди них все верные.
- **Таймера нет.**

## 2. Темы (по 33 увиденным вопросам)
- события и обработчики (всплытие и перехват, preventDefault, target/currentTarget/this, onclick против addEventListener, очередь событий, генерация событий из JS, какие события вызывает клик);
- размеры, координаты, стили (offsetWidth/offsetHeight/clientWidth/clientHeight, getBoundingClientRect top/bottom, getComputedStyle, elem.style);
- узлы и навигация по DOM (firstChild/lastChild, число дочерних узлов с учётом текстовых, комментарии как узлы, appendChild с циклом);
- **поиск элементов и формы** (document.forms, querySelectorAll против getElementsByTagName и for..in, getElementById по name);
- содержимое (innerHTML/textContent/outerHTML, value против setAttribute, document.write после загрузки);
- скрипты и таймеры (подключение `<script>`, динамическая загрузка js, setTimeout(…, 0), setInterval, «sleep»).
- Примерно **2/3 вопросов с кодом** (что выведет или какой вызов выбрать), **1/3 на понимание**.

## 3. Обратная связь
- После каждого вопроса ничего не показывают, всё только в конце.
- Экран результата такой же, как в тесте по JS: «Ваш результат: N%», «Ваш предположительный уровень — Новичок», «Вы прошли тест лучше, чем N% респондентов», кнопки «Пройти тест заново» и «Опубликовать результат в профиле», затем все 20 вопросов с подсветкой выбранного и правильного вариантов.
- **Объяснений, почему ответ верный, нет.**

## 4. Отличия от теста «Язык JavaScript»
- Здесь **есть вопросы с несколькими ответами** (4–7 из 20), они засчитываются только при точном совпадении. В тесте по JS за одно прохождение все 20 вопросов были с одним ответом.
- Обратная связь, экран результата, отсутствие таймера и объяснений — так же.
- Шуточные неверные варианты тоже есть: «Ничего не означает, браузер чудит.», `<хачу-javascript отсюда="my.js">`, `elem.setText("<hello>")`, `sleep(5)`.
- Больше вопросов «как правильно сделать» (выбрать подходящий метод), в тесте по JS больше «что выведет код».

## 5. Примеры (✓ — правильный по итоговому экрану)
**«Есть обработчик события на элементе: `elem.onclick = function(event) { // ... }` Какие значения внутри этого обработчика будут всегда одинаковы?»**
- event.target и event.currentTarget. / event.target и this. / ✓ event.currentTarget и this. / Ни одна пара из указанных выше.

**«Сколько детей (дочерних DOM-узлов) у элемента `<ul>` в примере ниже:»** `<ul>` с двумя `<li>` на отдельных строках
- 1 / 2 / 3 / 4 / ✓ 5 / 6 (учитываются текстовые узлы-переводы строк)

**«Есть такой элемент: `<input id="input" value="Привет">` Какие вызовы поменяют значение в нём?»** (несколько ответов)
- ✓ `input.value = "Пока"` / `input.setValue("Пока")` / ✓ `input.setAttribute("value", "Пока");` / `input.dataset.value = "Пока";` / `input["Пока"] = true;` / Все вышеперечисленные.

**«Как получить DOM-элемент form в документе?»** `<form name="myform">` (несколько ответов)
- ✓ `document.forms.myform` / `document.getElementById("myform")` / ✓ `document.body.children[0]` / `document.body.firstChild` / ✓ `document.forms[0]`

Ещё примеры:
- «Сколько потомков будет у `<div>`…» (`div.appendChild(p); p.appendChild(div);`) → ✓ «В коде ошибка.»
- Отмена перехода по ссылке в `addEventListener` → ✓ только `event.preventDefault()`, `return false` не засчитан.
- «Вызов setTimeout(func, 0) вызовет func…» → ✓ «Через 4 миллисекунды или больше, в зависимости от пожеланий браузера.»

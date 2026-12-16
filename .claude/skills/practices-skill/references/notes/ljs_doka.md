# Как устроены уроки и практика в learn.javascript.ru и Доке (doka.guide)

Как собирались данные: `gh api` для обоих репозиториев вернул 403 (доступ к репозиториям в этой сессии не включён), а сайты learn.javascript.ru и doka.guide закрыты прокси. Поэтому все файлы скачаны с raw.githubusercontent.com по известным или угаданным путям. Получить список содержимого папок было нельзя: число задач в статье установлено перебором имён папок, найденных по образцу английской версии. Объём текста считал скриптом: слова, разделённые пробелами. «Всего» включает код, «проза» считается без блоков ```...```. Ниже даны ссылки на github.com/blob (это те же файлы, что и на raw).

Сокращения: LJS — learn.javascript.ru (репозиторий javascript-tutorial/ru.javascript.info), Дока — doka.guide (репозиторий doka-guide/content).

---

## 1. learn.javascript.ru: из чего состоят статья и задачи, оценка и решения, объём, аналогии, тон, обсуждение

### Вывод
В LJS одна статья — это длинная (примерно 1,6–2,3 тыс. слов) линейная глава с исполняемыми примерами (`js run`) и врезками `smart`/`warn`. В конце обычно идёт «Итого», но не всегда. После статьи — от 1 до 10 задач. У каждой задачи есть метка `importance: 1–5` и отдельный `solution.md`, на сайте решение скрыто. Для задач «напишите функцию» есть тесты на mocha/chai в `_js.view`. Для переменных учебник прямо использует метафору «коробки», а исследование Hermans et al. 2018 показало, что такая метафора связана с заблуждением «в переменной лежит несколько значений».

### Найденные факты

**Структура репозитория и статьи**
- Каждый раздел, статья и задача лежат в отдельной папке `N-url`: `N` задаёт порядок, `url` — адрес на сайте. В разделе есть `index.md` с названием и описанием. Есть оговорка: «не в каждой статье есть задачи», «не в каждой задаче есть интерактивная демонстрация». — [CONTRIBUTING.md](https://github.com/javascript-tutorial/ru.javascript.info/blob/master/CONTRIBUTING.md)
- Задача — это файл `task.md`, и к нему обязательно прилагается `solution.md`. Каждый файл начинается с заголовка `# ...`. — [en README](https://github.com/javascript-tutorial/en.javascript.info/blob/master/README.md)
- Английская версия считается исходной, остальные языки — переводы. Новые материалы русской версии нужно отправлять и в английскую. `importance: n` — служебное поле, его не переводят. — [CONTRIBUTING.md](https://github.com/javascript-tutorial/ru.javascript.info/blob/master/CONTRIBUTING.md)
- Разметка кода. `js run` добавляет к блоку кнопку запуска. `no-strict` запускает код без строгого режима (по умолчанию он строгий). `no-beautify` отключает форматирование. Строки выделяются через `*!* ... */!*`. Для врезок есть `smart header="..."` (информационная) и `warn header="..."` (предупреждение). Метка `[recent browser="new"]` / `[recent caniuse=...]` отмечает новые возможности языка. Ссылки на другие главы пишутся как `<info:slug>`. — [CONTRIBUTING.md](https://github.com/javascript-tutorial/ru.javascript.info/blob/master/CONTRIBUTING.md)

**Устройство задачи (проверено на файлах)**
- `task.md` начинается с front matter `importance: N`, затем `---`, `# Заголовок` и формулировка. Пример: «Работа с переменными» (importance: 2) — четыре пронумерованных шага: объявить `admin` и `name`, записать "Джон", скопировать, вывести через `alert`. — [task.md](https://github.com/javascript-tutorial/ru.javascript.info/blob/master/1-js/02-first-steps/04-variables/1-hello-variables/task.md)
- `solution.md` — разбор в прозе и код `js run`: «каждая строка решения соответствует одному элементу в списке задач». — [solution.md](https://github.com/javascript-tutorial/ru.javascript.info/blob/master/1-js/02-first-steps/04-variables/1-hello-variables/solution.md)
- В решении разбирают граничный случай. В `ucFirst` наивное `str[0].toUpperCase()` падает на пустой строке, и автор предлагает два выхода: `charAt(0)` или проверку на пустую строку. Пример помечен `js run demo`. — [ucfirst/solution.md](https://github.com/javascript-tutorial/ru.javascript.info/blob/master/1-js/05-data-types/03-string/1-ucfirst/solution.md)
- `_js.view/test.js` — тесты в стиле mocha (`describe`/`it`) с утверждениями chai (`assert.strictEqual`, `assert.isTrue`/`isFalse`). Тест-кейсы проверяют и граничный случай: «Не умирает на пустых строках». — [ucfirst test.js](https://github.com/javascript-tutorial/ru.javascript.info/blob/master/1-js/05-data-types/03-string/1-ucfirst/_js.view/test.js)
- `_js.view/solution.js` — эталонное решение без комментариев. — [ucfirst solution.js](https://github.com/javascript-tutorial/ru.javascript.info/blob/master/1-js/05-data-types/03-string/1-ucfirst/_js.view/solution.js)
- `_js.view/source.js` — заготовка с местами `// ...your code...`. Она есть не везде: у `ucfirst` файла нет (404), у `8-filter-through-function` есть. — [source.js](https://github.com/javascript-tutorial/ru.javascript.info/blob/master/1-js/06-advanced-functions/03-closure/8-filter-through-function/_js.view/source.js)
- Названия тестов не переведены: «returns the filter for values in array» в русской версии остался по-английски. — [filter test.js](https://github.com/javascript-tutorial/ru.javascript.info/blob/master/1-js/06-advanced-functions/03-closure/8-filter-through-function/_js.view/test.js)
- На сайте у задач есть отдельные страницы `/task/<slug>`. Поиск нашёл на страницах задач с «важность: 5» обе фразы — «решение» и «открыть песочницу с тестами». — [Усечение строки](https://learn.javascript.ru/task/truncate), [Проверка на пустоту](https://learn.javascript.ru/task/is-empty) (по сниппетам поиска, сами страницы открыть нельзя)

**Типы задач (на примере главы «Замыкание»)**
- В главе 10 задач с importance 5,5,5,5,5,4,4,5,5,5. Тесты (`_js.view/test.js`) есть только у трёх: 8 filter-through-function, 9 sort-by-field, 10 make-army. Задачи 1–7 — вопросы на предсказание и понимание: «Учитывает ли функция последние изменения?», «Какие переменные доступны?», «Независимы ли счётчики?», «Функция внутри if», «Видна ли переменная?». — [папка 03-closure](https://github.com/javascript-tutorial/ru.javascript.info/tree/master/1-js/06-advanced-functions/03-closure) (проверял по отдельным `task.md`, например [1-closure-latest-changes](https://github.com/javascript-tutorial/ru.javascript.info/blob/master/1-js/06-advanced-functions/03-closure/1-closure-latest-changes/task.md))
- Задача 1 — классический trace: код, затем «что будет показано: "John" или "Pete"?» и объяснение, где это встречается в жизни («после действия пользователя или сетевого запроса»). — [1-closure-latest-changes/task.md](https://github.com/javascript-tutorial/ru.javascript.info/blob/master/1-js/06-advanced-functions/03-closure/1-closure-latest-changes/task.md)
- «Армия функций» — это bugfix: дан код с `run`, комментарий «все стрелки выводят 10 вместо их порядковых номеров» и вопрос «Почему у всех стрелков одинаковые номера?». В решении 583 слова. — [10-make-army/task.md](https://github.com/javascript-tutorial/ru.javascript.info/blob/master/1-js/06-advanced-functions/03-closure/10-make-army/task.md), [solution.md](https://github.com/javascript-tutorial/ru.javascript.info/blob/master/1-js/06-advanced-functions/03-closure/10-make-army/solution.md)
- В главе «Переменные» 3 задачи: importance 2 (механическая — объявить и скопировать), 3 (придумать имена — открытый вопрос), 4 («заглавные или строчные для констант» — вопрос на суждение). — [1-hello-variables](https://github.com/javascript-tutorial/ru.javascript.info/blob/master/1-js/02-first-steps/04-variables/1-hello-variables/task.md), [2-declare-variables](https://github.com/javascript-tutorial/ru.javascript.info/blob/master/1-js/02-first-steps/04-variables/2-declare-variables/task.md), [3-uppercast-constant](https://github.com/javascript-tutorial/ru.javascript.info/blob/master/1-js/02-first-steps/04-variables/3-uppercast-constant/task.md)
- В главе «Типы данных» нашлась 1 задача (`1-string-quotes`, importance 5); `2-*` не найдено. — [1-string-quotes/task.md](https://github.com/javascript-tutorial/ru.javascript.info/blob/master/1-js/02-first-steps/05-types/1-string-quotes/task.md)

**Объём статей (мой подсчёт)**

| Статья | Всего слов (с кодом) | Проза | Блоков кода | Из них `js run` | Заголовков | «Итого» |
|---|---|---|---|---|---|---|
| [04-variables](https://github.com/javascript-tutorial/ru.javascript.info/blob/master/1-js/02-first-steps/04-variables/article.md) | 1768 | ~1015 | 31 | 10 | 8 | есть |
| [05-types](https://github.com/javascript-tutorial/ru.javascript.info/blob/master/1-js/02-first-steps/05-types/article.md) | 1624 | ~1166 | 22 | 9 | 10 | есть |
| [03-closure](https://github.com/javascript-tutorial/ru.javascript.info/blob/master/1-js/06-advanced-functions/03-closure/article.md) | 2317 | ~1615 | 18 | 8 | 10 | **нет** (заканчивается разделом «Оптимизация на практике») |

**Аналогии, визуализация, тон**
- В главе «Переменные» есть раздел «Аналогия из жизни»: «представим её в виде "коробки" для данных с уникальным названием на ней». Его сопровождают SVG-картинки `variable.svg` и `variable-change.svg` (значение в коробке меняется). Дальше метафора тянется по всему тексту. В функциональных языках значение «остаётся в коробке навсегда». Переменные, которые используют повторно, сравниваются с «коробками, в которые люди бросают разные предметы, не меняя на них этикетки». — [04-variables/article.md](https://github.com/javascript-tutorial/ru.javascript.info/blob/master/1-js/02-first-steps/04-variables/article.md)
- Где у LJS ломается коробка: Hermans, Swidan, Aivaloglou, Smit (WiPSCE 2018) учили одну группу по метафоре «коробка», другую — по метафоре «ярлык». Группа «коробки» лучше справилась с простым однократным присваиванием, группа «ярлыка» — с остальными вопросами, в основном для строк. Авторы пишут, что «коробка» может способствовать заблуждению «в переменной несколько значений». — [TU Delft portal](https://research.tudelft.nl/en/publications/thinking-out-of-the-box-comparing-metaphors-for-variables-in-prog/), [PDF автора](https://www.felienne.com/wp-content/uploads/2018/08/box-label-vars.pdf)
- Статья начинается с мотивации из практики («Интернет-магазин — информация может включать продаваемые товары и корзину покупок»), а не с определения. — [04-variables/article.md](https://github.com/javascript-tutorial/ru.javascript.info/blob/master/1-js/02-first-steps/04-variables/article.md)
- «Итого» — сжатый список: `let` — современный способ, `var` — устаревший (со ссылкой `<info:var>`), `const` — неизменяемый. В «Типах» итог перечисляет все 8 типов и `typeof`, включая особенность `typeof null === "object"`. Последняя строка анонсирует следующие главы. — [04-variables](https://github.com/javascript-tutorial/ru.javascript.info/blob/master/1-js/02-first-steps/04-variables/article.md), [05-types](https://github.com/javascript-tutorial/ru.javascript.info/blob/master/1-js/02-first-steps/05-types/article.md)
- Глава о замыканиях предупреждает о сложности врезкой `warn header="Здесь водятся драконы!"` («Глубокое техническое описание — впереди… приготовьтесь»). Объяснение разбито на «Шаг 1…Шаг 4» и сопровождается примерно 9 SVG-схемами лексического окружения. Во врезке `smart` прямо сказано, как отвечать на собеседовании на вопрос «что такое замыкание?». — [03-closure/article.md](https://github.com/javascript-tutorial/ru.javascript.info/blob/master/1-js/06-advanced-functions/03-closure/article.md)
- Тон — от первого лица множественного числа («мы»), местами личный голос автора («Как бы мне ни хотелось избежать…»). — [03-closure/article.md](https://github.com/javascript-tutorial/ru.javascript.info/blob/master/1-js/06-advanced-functions/03-closure/article.md)

**Обсуждение и отзывы**
- Под статьями есть комментарии. Правила: если в статье ошибка, писать на GitHub, а не в комментарии; есть подсказки, как оформлять короткий и длинный код (длинный — ссылкой на песочницу). — [learn.javascript.ru/comments](https://learn.javascript.ru/comments) (по сниппету поиска)
- Отзывы о бесплатном учебнике: «чего-то лучше на русском не встречал». Хвалят последовательность глав (каждая опирается на предыдущую). Критикуют некоторые статьи как «запутанные и написанные сложным языком». После учебника советуют переходить к инструментам. — [Форум JScourse](https://forum.jscourse.com/t/javascript-learn-javascript-ru/2552), [Хабр Q&A](https://toster.ru/q/238149) (сводка поиска; часть отзывов на агрегаторах относится к платным курсам, а не к учебнику, например [kurshub](https://kurshub.ru/reviews/learn-javascript-ru/))

### Выводы автора заметок
- Шкала importance в выборке используется неравномерно: в главе о замыканиях почти всё 5, в «Переменных» — 2/3/4. Похоже, метка значит «важно ли решить», а не «насколько сложно».
- Автоматическая проверка в LJS — исключение, а не правило: из 14 просмотренных задач тесты есть у 4. Большинство задач — trace/предсказание или открытый вопрос, и самопроверка там идёт по скрытому решению. В нашем приложении это соответствует типам trace, concept и review, а code с тестами — меньшинство.
- Хороший образец для нашего типа bugfix — «Армия функций»: правдоподобный код, ошибочный вывод в комментарии, вопрос «почему?» и подробный разбор.
- Порядок задач «механическая → именование → суждение» в «Переменных» повторяет восходящий порядок, похожий на PRIMM (запустить/повторить → изменить → придумать).

### Пробелы
- Точная подпись к шкале важности на сайте (тултип «важность») не найдена. Утверждение о шкале 1–5 основано только на значениях в файлах.
- Как именно на сайте прячется и показывается решение (кнопка, аккордеон), напрямую проверить не удалось: сайт недоступен. Подтверждено только наличие отдельной кнопки «решение» и ссылки «открыть песочницу с тестами» (по сниппетам поиска).
- Механика песочницы (plnkr или своя, как запускаются mocha-тесты) не проверена; движок `javascript-tutorial/engine` не изучал.
- Полный список задач по папкам получить нельзя: листинг каталогов недоступен.

---

## 2. Дока: шаблоны, документация для авторов, объём, тон, аналогии, визуализация, «Рецепты», обучающие треки

### Вывод
Дока — справочник, а не учебник: «Дока — не учебник и не научный справочник» (styleguide). Материалы бывают двух жанров. «Дока» — короткая карточка по схеме Кратко → Пример (с демкой в iframe) → Как пишется → Как понять → Подсказки (💡) → На практике. «Статья» — длинный текст. Авторские советы и ответы на вопросы с собеседований лежат в отдельных файлах и подписаны ником автора. Задач с автопроверкой нет. Ближе всего к практике — «Рецепты» (Задача → Готовое решение с демкой → Разбор решения).

### Найденные факты

**Документация для авторов**
- Указатель документации: руководство по стилю, «На практике», «На собеседовании», шаблоны доки и статьи, демки, стиль демок, схемы, подпись автора. Новую статью создаёт скрипт `./new.sh`. Картинки, демки и практика лежат в подпапках `images/`, `demos/`, `practice/` рядом с `index.md`. — [docs/README.md](https://github.com/doka-guide/content/blob/main/docs/README.md)
- В репозитории тексты пишут в Markdown, демки — в HTML. Работа идёт через форк и пулреквест, лицензии CC BY-NC-SA 4.0 и CC BY-NC-ND 4.0. — [README.md](https://github.com/doka-guide/content/blob/main/README.md)
- Шесть разделов: HTML, CSS, JavaScript, Рецепты, Доступность, Веб-платформа. «Дока» описывает понятие «кратко и формально… как спецификация, только по-русски и понятным языком». «Статья» — «расширенный материал… с авторским мнением, примерами и рассуждениями». — [docs/styleguide.md](https://github.com/doka-guide/content/blob/main/docs/styleguide.md)

**Шаблон «доки»** — [docs/examples/doka.md](https://github.com/doka-guide/content/blob/main/docs/examples/doka.md)
- Шапка: `title`, `description` (160–200 символов), `baseline` (совместимость с браузерами), `cover`, `authors/contributors/editors`, `keywords` (слова, которых нет в тексте, но по ним ищут), `related` — **ровно три** ссылки на материалы, которые покажутся в конце. Предыдущий и следующий материал раздела туда не включают. `tags: doka`.
- Разделы: **Кратко** («даём основное определение») → **Пример** («наглядный пример с кодом и визуализацией» и `<iframe title="…" src="demos/…" height="…">`: высота обязательна, `title` описывает, что показывает демка) → **Как пишется** (синтаксис) → **Как понять** («как лучше понять этот термин, и в чём его нюансы») → **Подсказки** («💡 Делимся лайфхаками») → **На практике** (советы из личной практики в отдельном файле `practice/<ник>.md`).
- Шаблон «статьи»: введение (заголовки «Введение»/«Заключение» не используются), основное содержание с подзаголовками, `tags: article`. — [docs/examples/article.md](https://github.com/doka-guide/content/blob/main/docs/examples/article.md)

**Как это выглядит в реальных материалах**
- `js/array-map` (жанр doka, 773 слова всего): Кратко → Пример (iframe-демка, height=910) → Как пишется → Как понять → Подсказки → дополнительный раздел «Передача контекста в колбэк-функцию». «Как понять» сначала решает задачу циклом `for`, а потом показывает, что `map()` делает то же «короче и проще». Подсказки начинаются с 💡: «`map()` возвращает **новый** массив», «необходимо возвращать значение… иначе `undefined`» с примером ошибки. — [js/array-map/index.md](https://github.com/doka-guide/content/blob/main/js/array-map/index.md)
- `css/display` идёт в другом порядке: Кратко → Пример → Как понять → Как пишется → Подсказки, 2 iframe. Значит, шаблон соблюдают не строго. — [css/display/index.md](https://github.com/doka-guide/content/blob/main/css/display/index.md)
- `js/var-let` (жанр article): 1731 слово всего, ~1201 прозы, 28 блоков кода, 0 iframe, 6 картинок. Начинается с «Кратко» и врезки-`aside` 🤖 с главным выводом (`let`/`const` надёжнее `var`). Определение: «Переменные — это именованные контейнеры для хранения данных». — [js/var-let/index.md](https://github.com/doka-guide/content/blob/main/js/var-let/index.md)
- `js/closures` («Области видимости», article): 2476 слов всего, ~1696 прозы, 28 блоков кода, 0 iframe, 4 картинки. Аналогия в «Кратко»: «Области видимости можно представить как коробки, в которые мы кладём переменные… Переменные также могут получить доступ к переменным из коробки, в которую вложена их коробка». Глобальная область — «самая внешняя коробка». Дальше разделы: глобальная, модульная, блочная, функциональная область, IIFE, лексическое окружение / замыкание, hoisting `var`. — [js/closures/index.md](https://github.com/doka-guide/content/blob/main/js/closures/index.md)
- Пример блока «На практике» (`js/closures/practice/bespoyasov.md`): советы с 🛠 — скобки-блоки в `case` у Redux-редьюсеров, IIFE, замыкание-счётчик с `increase/decrease/valueOf`, «Используйте `let` и `const` вместо `var`, чтобы не сойти с ума». — [practice/bespoyasov.md](https://github.com/doka-guide/content/blob/main/js/closures/practice/bespoyasov.md)

**«На практике» и «На собеседовании»**
- «На практике» — личный опыт: «я считаю», «я делаю так». Каждый совет начинается с 🛠, файл называется ником на GitHub. Мелкие подсказки переносят в «Подсказки» в теле статьи. — [docs/practice.md](https://github.com/doka-guide/content/blob/main/docs/practice.md)
- «На собеседовании»: вопросы лежат в `interviews/<вопрос>/index.md`. Поле `related` перечисляет материалы, где показывается вопрос. Ответы — в `answers/<ник>/index.md` и могут ограничиваться через `included`/`excluded`. Вопросы без ответа собраны в GitHub issues с меткой «собеседование». Цель — «корректный и ёмкий ответ на собеседовании». — [docs/interviews.md](https://github.com/doka-guide/content/blob/main/docs/interviews.md)

**Стиль и тон** — [docs/styleguide.md](https://github.com/doka-guide/content/blob/main/docs/styleguide.md)
- «уважительный, заботливый, неформальный, слегка шутливый и ироничный… расскажи просто, покажи красиво».
- Термины поясняют при первом употреблении. Используют современные русские термины («десктоп», а не «настольный ПК») и сверяются со [словарём веб-стандартов](https://github.com/web-standards-ru/dictionary/blob/main/dictionary.md). Транслит не используют.
- К читателю обращаются на «вы» со строчной буквы, гендерно-нейтрально. Шутки на неоднозначные темы не используют.
- Список того, что утяжеляет текст: отглагольные существительные и пассив, нанизывание падежей, вводные слова, притяжательные местоимения, канцеляризмы («является», «данный», «осуществлять»).
- Код: описание даётся *перед* примером, а не в длинных комментариях. Комментарии пишут по-русски над строкой, без точки в конце. Вывод показывают комментарием после `console.log` (`// 0`). Нельзя писать «ненастоящий код» (многоточия посреди кода). Неправильный код помечают «⛔ Так делать нельзя» и объясняют, почему.
- Врезки — `<aside>` с эмодзи в начале. Дополнительные сведения прячут в `<details>/<summary>`. Анимацию дают в MP4, а не в GIF (видео легче, его можно поставить на паузу).
- Литературный редактор правит уже опубликованные статьи: проверяет логику, понятность, структуру, «воду», «занимательность… сохраняется ли мотивация к прочтению». Совет авторам — начинать черновик с «Блин, короче», чтобы убрать пафос, а потом удалить эти слова. Писать и редактировать нужно отдельно.
- Рекомендуемая литература: Ильяхов и Сарычева «Пиши, сокращай», Нора Галь «Слово живое и мёртвое», Розенталь.

**Демки и схемы**
- Демка — это «не картинка "вот как оно выглядит" и не фантазия "представьте себе зелёную кнопку" — это реальный код, который запускается прямо на странице». Каждая демка — отдельный `demos/<имя>/index.html`, весь CSS и JS внутри файла, шрифт Roboto. Заголовок вида «Демка — Статья — Дока». Вариации одного предмета лучше объединять в одну демку. — [docs/demos/index.md](https://github.com/doka-guide/content/blob/main/docs/demos/index.md)
- Схемы: «тут не расскажешь, это надо показывать». Набросок можно сделать где угодно, потом редакция перерисует его в стиле Доки. Есть публичная Figma со стилями схем. — [docs/schemes.md](https://github.com/doka-guide/content/blob/main/docs/schemes.md)

**«Рецепты» и обучающие треки**
- `recipes/index.md` группирует рецепты (группа «Интерфейс»: multicolor-text, progress, dragndrop-upload, character-counter, center, popup, dropdown-menu, …, slider, checkbox-radio-style). — [recipes/index.md](https://github.com/doka-guide/content/blob/main/recipes/index.md)
- Структура рецепта: **Задача → Готовое решение** (с iframe-демкой) **→ Разбор решения** (по слоям: HTML, Семантика и ARIA, CSS, JavaScript). В «Слайдере» 2260 слов, в «Выпадающем меню» 1365. — [recipes/slider/index.md](https://github.com/doka-guide/content/blob/main/recipes/slider/index.md), [recipes/dropdown-menu/index.md](https://github.com/doka-guide/content/blob/main/recipes/dropdown-menu/index.md)
- Курсов и учебных треков в документации и в найденных материалах нет. Связь материалов — через `related` (3 ссылки) и группы разделов. — [docs/README.md](https://github.com/doka-guide/content/blob/main/docs/README.md), [поиск: Рецепты — Дока](https://doka.guide/recipes/)

### Выводы автора заметок
- Дока устроена ближе всего к нашей схеме урока. «Кратко» = наш блок «Кратко». «Как понять» с переходом «цикл → map» похоже на PRIMM-«Investigate». «⛔ Так делать нельзя» с объяснением — готовый формат для разбора ошибки в bugfix и review.
- В Доке тоже есть «коробки» без указания, где аналогия ломается (области видимости — «коробки», переменные — «контейнеры»). Наше обязательное поле «где ломается» закрывает именно этот пробел.
- Демки в Доке только показывают, их нельзя редактировать в упражнении и они ничего не проверяют. Наш тип playground идёт дальше.

### Пробелы
- В найденной документации нет количественных ограничений на объём (слов или символов) для «Кратко» и других разделов. Есть только качественные правила.
- Отдельный файл `docs/demos/style.md` скачан, но подробно не разбирался.
- Как вопросы с собеседований отображаются на странице (раскрывающийся ответ или нет), без доступа к сайту проверить не удалось.

---

## 3. Как каждый ресурс ведёт к практике и проектам и как закрепляется материал

### Вывод
LJS закрепляет материал задачами сразу после главы (скрытое решение, у части — тесты) и сквозной зависимостью глав. Проектов-капстоунов в бесплатном учебнике в просмотренных материалах нет. Дока закрепляет материал «Подсказками», «На практике», «На собеседовании» и тремя связанными ссылками, а практикой служат «Рецепты». Упражнений и проверки ответов в Доке нет.

### Найденные факты
- В LJS задачи идут сразу после главы; глава о замыканиях содержит 10 задач, от trace-вопросов до функций с тестами. — [03-closure tasks](https://github.com/javascript-tutorial/ru.javascript.info/tree/master/1-js/06-advanced-functions/03-closure)
- LJS: «Итого» анонсирует следующую главу («В следующих главах мы сконцентрируемся на примитивных значениях»). Ссылки `<info:...>` ведут вперёд и назад. — [05-types](https://github.com/javascript-tutorial/ru.javascript.info/blob/master/1-js/02-first-steps/05-types/article.md), [CONTRIBUTING.md](https://github.com/javascript-tutorial/ru.javascript.info/blob/master/CONTRIBUTING.md)
- Пользователи отмечают, что после учебника не хватает практики с инструментами. В отзывах о платных курсах той же школы пишут: «на лекциях нет практики». — [Хабр Q&A](https://toster.ru/q/238149), [kurshub](https://kurshub.ru/reviews/learn-javascript-ru/)
- У того же бренда есть платные курсы с наставником. — [learn.javascript.ru/courses](https://learn.javascript.ru/courses)
- Дока: `related` из трёх ссылок в конце каждого материала; «На практике» как связь теории с опытом («что такое теория без практики?»). — [docs/examples/doka.md](https://github.com/doka-guide/content/blob/main/docs/examples/doka.md), [docs/styleguide.md](https://github.com/doka-guide/content/blob/main/docs/styleguide.md)
- Рецепты Доки — мини-проекты интерфейсных компонентов с разбором, включая доступность. — [recipes/slider](https://github.com/doka-guide/content/blob/main/recipes/slider/index.md)

### Выводы автора заметок
- Ни один ресурс не делает распределённого повторения (spaced repetition) и не возвращается к старым темам. В этом PWA может выиграть.
- «Рецепт» Доки (Задача → Решение → Разбор по слоям) подходит как шаблон для мини-проекта в конце модуля.

### Пробелы
- В открытых репозиториях не нашлось механизмов отслеживания прогресса в LJS (отметки «решено» и т. п.). Сайт недоступен, проверить нельзя.

---

## 4. Сильные и слабые стороны: что взять маленькому приложению, а что нет

### Вывод
У LJS стоит взять формат файлов задачи (task/solution/test/source/solution.js), формулировки задач-ловушек и разборы граничных случаев. У Доки — шаблон короткого урока, стилевые правила и формат «⛔ так нельзя». Не стоит брать длину глав LJS, отказ от «Итого» в сложных главах и метафору «коробки» без оговорок.

### Найденные факты (сильные и слабые стороны с источниками)
- Сильная сторона LJS: тесты проверяют граничные случаи (пустая строка), а решения объясняют, *почему* наивный вариант падает. — [ucfirst solution.md](https://github.com/javascript-tutorial/ru.javascript.info/blob/master/1-js/05-data-types/03-string/1-ucfirst/solution.md), [test.js](https://github.com/javascript-tutorial/ru.javascript.info/blob/master/1-js/05-data-types/03-string/1-ucfirst/_js.view/test.js)
- Слабая сторона LJS: длина (1,6–2,3 тыс. слов на главу, см. таблицу выше), «сложный язык» отдельных статей. — [Форум JScourse](https://forum.jscourse.com/t/javascript-learn-javascript-ru/2552)
- Слабая сторона LJS: метафора «коробки» в главе «Переменные». — [04-variables](https://github.com/javascript-tutorial/ru.javascript.info/blob/master/1-js/02-first-steps/04-variables/article.md); [Hermans et al. 2018](https://www.felienne.com/wp-content/uploads/2018/08/box-label-vars.pdf)
- Слабая сторона LJS: глава о замыканиях обходится без «Итого», хотя она самая сложная. — [03-closure](https://github.com/javascript-tutorial/ru.javascript.info/blob/master/1-js/06-advanced-functions/03-closure/article.md)
- Сильная сторона Доки: явные правила тона и антиканцелярита, обязательное пояснение терминов при первом употреблении, единый словарь терминов. — [docs/styleguide.md](https://github.com/doka-guide/content/blob/main/docs/styleguide.md)
- Слабая сторона Доки (по её же определению): «не учебник». Порядка изучения нет, упражнений нет, шаблон соблюдается нестрого (у `css/display` порядок разделов другой). — [docs/styleguide.md](https://github.com/doka-guide/content/blob/main/docs/styleguide.md), [css/display](https://github.com/doka-guide/content/blob/main/css/display/index.md)

### Выводы автора заметок (рекомендации для приложения)
**Взять:**
1. Шаблон Доки как каркас урока: Кратко (1–3 предложения) → Пример → Как понять → Подсказки 💡 → ⛔ Так делать нельзя. Он ложится на наши блоки «Кратко», пошаговый разбор и bugfix.
2. Правила Доки для кода: описание перед кодом, вывод в комментарии `// результат` под строкой, никакого «ненастоящего кода», неправильный код всегда помечен.
3. Правило «термин поясняется при первом употреблении» хорошо сочетается с нашими глоссарными ссылками `[[текст|id]]`. Для перевода терминов можно взять словарь web-standards-ru.
4. Формат задач LJS: `importance` (у нас — как приоритет обязательных и необязательных упражнений), отдельный файл решения, source/test/solution для типа code, тест на граничный случай в каждом наборе тестов.
5. Задачи-предсказания LJS («что будет показано: "John" или "Pete"?») — готовые образцы для trace и concept. Объяснение к каждому варианту ответа в concept стоит строить так же, как solution.md: почему вариант верен или неверен.
6. Одна демка с вариациями вместо серии демок (правило Доки).
7. Секция «на собеседовании» как короткая проверка в конце урока для уровня junior (ср. врезку LJS про собеседование и рубрику Доки).

**Не брать:**
1. Главы по 1,5–2,5 тыс. слов. Урок в приложении стоит дробить.
2. «Коробку» для переменной без поля «где ломается». Для `let x` лучше ярлык или имя, привязанное к значению.
3. Пропуск «Итого» в сложных уроках.
4. Непереведённые названия тестов (как в LJS): ученик видит их в выводе.
5. Только-статичные демки: у нас playground должен давать править код.

### Пробелы
- Нет данных об эффективности (метрик удержания или завершения) ни для одного из ресурсов.

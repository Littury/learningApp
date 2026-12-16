// Курс «JavaScript». Уроки по порядку, внутри каждого — практика.
// id урока не меняй: по нему хранится прогресс. Порядок упражнений тоже.

export default {
  id: 'js',
  title: 'JavaScript',
  short: 'JS',
  color: '#F5B700',
  scene: 'js',
  tagline: 'Логика: от переменных до асинхронности и работы со страницей.',
  why: 'JS — это логика. Здесь ошибки самые коварные: код работает, но не так. Без основ не прочитать чужой код, а без DOM и асинхронности React останется непонятным.',
  appStep: 'Данные уроков как массив объектов, рабочее приложение на чистом JS',
  sections: [
    {
      title: 'Основы языка',
      lessons: [
        {
          id: 'm4-vars',
          title: 'Переменные и типы',
          why: 'Программа всё время хранит данные: счёт, имя, список уроков. Большая часть «странных» ошибок — значение не того типа: строка вместо числа, undefined вместо объекта.',
          learn: [
            { title: 'Переменные', url: 'https://learn.javascript.ru/variables' },
            { title: 'Типы данных', url: 'https://learn.javascript.ru/types' },
          ],
          task: 'Заведи переменные для карточки урока: название, номер, пройден ли и список тегов. Сначала предскажи typeof каждой, потом проверь в консоли. Затем попробуй переприсвоить const-переменную и прочитай ошибку.',
          practice: [
            {
              type: 'concept',
              q: 'Что выведет код?',
              code: 'console.log(\'5\' + 3, \'5\' - 3)',
              options: [
                { t: '\'53\' 2', ok: true, why: '+ со строкой склеивает строки. У - нет строкового варианта, поэтому строка превращается в число.' },
                { t: '8 8', why: 'Так было бы, если бы + приводил к числу. Но + со строкой склеивает.' },
                { t: '\'53\' \'53\'', why: 'Минус не умеет склеивать строки.' },
                { t: 'NaN 2', why: '\'5\' + 3 не NaN: это склейка строк.' },
              ],
            },
            {
              type: 'concept',
              q: 'Что будет?',
              code: 'const list = []\nlist.push(1)\nconsole.log(list)',
              options: [
                { t: '[1]', ok: true, why: 'const запрещает присвоить переменной новое значение, а менять сам массив можно.' },
                { t: 'TypeError: нельзя менять const', why: 'Ошибка будет при list = [1], а push меняет содержимое.' },
                { t: '[]', why: 'push меняет исходный массив, а не создаёт копию.' },
                { t: 'Нужно было объявить через let', why: 'let нужен, только если переменная получит новое значение.' },
              ],
            },
            {
              type: 'concept',
              q: 'Что вернёт typeof null?',
              options: [
                { t: '\'object\'', ok: true, why: 'Историческая ошибка языка, которую не исправили ради совместимости. Проверяй null через === null.' },
                { t: '\'null\'', why: 'Логично, но нет: исторически так сложилось, что object.' },
                { t: '\'undefined\'', why: 'null и undefined — разные значения.' },
                { t: 'Ошибку', why: 'typeof не бросает ошибок.' },
              ],
            },
          ],
        },
        {
          id: 'js-strings',
          title: 'Строки и шаблонные литералы',
          why: 'Интерфейс почти целиком состоит из строк: «Урок 3 из 12», адрес запроса, сообщение об ошибке. Ошибка в сборке строки сразу видна пользователю — «Урок 3 из undefined».',
          learn: [
            { title: 'learn.javascript.ru: Строки', url: 'https://learn.javascript.ru/string' },
            { title: 'MDN: Шаблонные строки', url: 'https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Template_literals' },
          ],
          task: 'Напиши функцию lessonLabel(n, total), которая возвращает «Урок 3 из 12». Добавь проверку: если total не передан, вернуть просто «Урок 3». Попробуй методы trim, includes, slice на названиях уроков.',
          practice: [
            {
              type: 'concept',
              q: 'Что выведет код?',
              code: 'const lesson = { num: 3 }\nconsole.log(`Урок ${lesson.num} из ${lesson.total}`)',
              options: [
                { t: 'Урок 3 из undefined', ok: true, why: 'Свойства total нет — это undefined, и шаблон честно его вставит. Такие строки и попадают в интерфейс.' },
                { t: 'Урок 3 из ', why: 'undefined не превращается в пустую строку сам по себе.' },
                { t: 'Ошибка: total не определён', why: 'Обращение к отсутствующему свойству объекта не бросает ошибку.' },
                { t: 'Урок ${lesson.num} из ${lesson.total}', why: 'Так было бы в обычных кавычках. В обратных кавычках подстановка работает.' },
              ],
            },
            {
              type: 'concept',
              q: 'Как проверить, что в названии урока есть слово «CSS», без учёта регистра?',
              options: [
                { t: 'title.toLowerCase().includes(\'css\')', ok: true, why: 'Приводим к одному регистру и ищем подстроку.' },
                { t: 'title.includes(\'CSS\')', why: 'Не найдёт «css» или «Css»: includes чувствителен к регистру.' },
                { t: 'title == \'CSS\'', why: 'Это сравнение всей строки целиком.' },
                { t: 'title.toLowerCase().indexOf(\'css\') > 0', why: 'Регистр не учтён, а если «css» стоит в начале, indexOf вернёт 0 и проверка не пройдёт.' },
              ],
            },
          ],
        },
        {
          id: 'm4-compare',
          title: 'Сравнение и приведение типов',
          why: 'Данные из полей формы, адресной строки и localStorage приходят строками. Чтобы правильно сравнить их с числом, нужно знать, когда и как JavaScript меняет тип.',
          learn: [
            { title: 'Операторы сравнения', url: 'https://learn.javascript.ru/comparison' },
            { title: 'Логические операторы', url: 'https://learn.javascript.ru/logical-operators' },
          ],
          task: 'Составь таблицу из 6 сравнений через == и ===, например 0 == \'\' и null == undefined. Сначала впиши свой прогноз, потом проверь в консоли. Готово, когда для каждого промаха записано, какое приведение типов сработало.',
          practice: [
            {
              type: 'concept',
              q: 'Что вернёт [] == false?',
              options: [
                { t: 'true', ok: true, why: 'При == оба значения приводятся к числу: [] → "" → 0, false → 0. Поэтому используй ===.' },
                { t: 'false: массив — объект, а объекты всегда истинны', why: 'Истинность работает в if. Сравнение == идёт по своим правилам приведения.' },
                { t: 'Ошибку', why: '== никогда не бросает ошибок, он всё приводит. Отсюда и проблемы.' },
                { t: 'undefined', why: 'Сравнение всегда даёт true или false.' },
              ],
            },
            {
              type: 'concept',
              q: 'Что выведет код?',
              code: 'const count = 0\nconsole.log(count || 10, count ?? 10)',
              options: [
                { t: '10 0', ok: true, why: '|| заменяет любое ложное значение, включая 0. ?? заменяет только null и undefined.' },
                { t: '0 0', why: '|| считает 0 ложным и берёт правую часть.' },
                { t: '10 10', why: '?? не трогает 0, только null и undefined.' },
                { t: '0 10', why: 'Наоборот: 0 «теряет» именно ||.' },
              ],
            },
            {
              type: 'concept',
              q: 'Что выведет код?',
              code: 'console.log(null == undefined, null === undefined)',
              options: [
                { t: 'true false', ok: true, why: '== считает null и undefined равными только друг другу. === сравнивает и тип.' },
                { t: 'false false', why: '== для этой пары специально даёт true.' },
                { t: 'true true', why: 'Типы разные, поэтому === даёт false.' },
                { t: 'false true', why: 'Строгое сравнение строже нестрогого, а не наоборот.' },
              ],
            },
          ],
        },
        {
          id: 'js-conditions',
          title: 'Условия: if, тернарный оператор, && и ??',
          why: 'Интерфейс постоянно выбирает: показать кнопку или нет, вывести число или «нет данных». Порядок проверок и выбор между || и ?? решают, увидит ли пользователь честный ноль.',
          learn: [
            { title: 'learn.javascript.ru: Условное ветвление', url: 'https://learn.javascript.ru/ifelse' },
            { title: 'learn.javascript.ru: Логические операторы', url: 'https://learn.javascript.ru/logical-operators' },
            { title: 'learn.javascript.ru: Оператор ??', url: 'https://learn.javascript.ru/nullish-coalescing-operator' },
            { title: 'learn.javascript.ru: Опциональная цепочка ?.', url: 'https://learn.javascript.ru/optional-chaining' },
          ],
          task: 'Найди в коде этого приложения три места с ?? или ?. (например, в Menu.jsx). Для каждого объясни, что случится без них.',
          inApp: 'src/components/Menu.jsx',
          practice: [
            {
              type: 'concept',
              q: 'Пользователь решил 0 задач. Что покажет код?',
              code: 'const solved = 0\nconsole.log(solved || \'нет данных\')',
              options: [
                { t: 'нет данных', ok: true, why: '0 — «ложное» значение, и || берёт правую часть. Чтобы ноль остался нулём, нужен ??.' },
                { t: '0', why: 'Так было бы с ??: он заменяет только null и undefined.' },
                { t: 'false', why: '|| возвращает одно из значений, а не true/false.' },
                { t: 'Ошибка', why: 'Код корректный, ошибки нет.' },
              ],
            },
            {
              type: 'concept',
              q: 'Что делает user?.email?.[0]?.toUpperCase() ?? "?"',
              options: [
                { t: 'Первая буква почты заглавной или «?»', ok: true, why: '«?» — если нет пользователя или почты. ?. останавливается на null/undefined и даёт undefined, а ?? подставляет запасное значение. Так сделан аватар в меню.' },
                { t: 'Бросает ошибку, если user равен null или undefined', why: 'Именно от этой ошибки ?. и защищает.' },
                { t: 'Проверяет, что почта начинается с вопросительного знака', why: '«?» здесь — запасное значение.' },
                { t: 'Всегда возвращает «?»', why: 'Только если по цепочке встретился null или undefined.' },
              ],
            },
            {
              type: 'parsons',
              q: 'Собери функцию: «Пройдено» для завершённого курса, иначе «Осталось N».',
              lines: [
                'function status(done, total) {',
                '  if (done === total) {',
                '    return \'Пройдено\'',
                '  }',
                '  return `Осталось ${total - done}`',
                '}',
              ],
              traps: ['  if (done = total) {'],
              why: 'Одиночное = — это присваивание, а не сравнение. Условие всегда будет «истинным» при total больше нуля.',
            },
          ],
        },
        {
          id: 'js-loops',
          title: 'Циклы: for, for...of, while',
          why: 'Списки уроков, товаров и сообщений обрабатываются циклами. Большинство ошибок в циклах — лишний или пропущенный шаг.',
          learn: [
            { title: 'learn.javascript.ru: Циклы while и for', url: 'https://learn.javascript.ru/while-for' },
            { title: 'MDN: for...of', url: 'https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Statements/for...of' },
          ],
          task: 'Найди первый непройденный урок тремя способами: for с индексом, for...of с break и методом find. Сравни, какой читается проще.',
          inApp: 'src/lib/progress.js (findNextLesson)',
          practice: [
            {
              type: 'concept',
              q: 'Сколько раз выполнится тело цикла?',
              code: 'const lessons = ["a", "b", "c"]\nfor (let i = 0; i <= lessons.length; i++) {\n  console.log(lessons[i])\n}',
              options: [
                { t: '4 раза, и последний выведет undefined', ok: true, why: 'Классическая ошибка на единицу: индексы 0..2, а условие <= пускает и i = 3. Нужно i < lessons.length.' },
                { t: '3 раза', why: 'Было бы с <. С <= на один раз больше.' },
                { t: 'Бесконечно', why: 'i растёт и в какой-то момент станет больше длины.' },
                { t: 'Будет ошибка выхода за границы массива', why: 'JS не бросает ошибку, просто вернёт undefined.' },
              ],
            },
            {
              type: 'parsons',
              q: 'Найди первый непройденный урок циклом с досрочным выходом.',
              lines: [
                'function findNext(lessons, done) {',
                '  for (const lesson of lessons) {',
                '    if (!done[lesson.id]) {',
                '      return lesson',
                '    }',
                '  }',
                '  return null',
                '}',
              ],
              traps: ['  for (const lesson in lessons) {'],
              why: 'for...in перебирает ключи (индексы-строки), а не элементы. Для массивов — for...of.',
            },
          ],
        },
        {
          id: 'm4-functions',
          title: 'Функции',
          why: 'Функции делят программу на части, которые можно понять и проверить по отдельности. Почти весь код приложения — функции, которые вызывают друг друга.',
          learn: [
            { title: 'Функции', url: 'https://learn.javascript.ru/function-basics' },
            { title: 'Стрелочные функции', url: 'https://learn.javascript.ru/arrow-functions-basics' },
          ],
          task: 'Напиши функцию countDone(lessonIds, progress), которая считает, сколько уроков из списка отмечено пройденными. Проверь: countDone([\'a\', \'b\'], { a: true }) → 1, countDone([], {}) → 0.',
          inApp: 'src/lib/progress.js',
          practice: [
            {
              type: 'concept',
              q: 'Какая функция чистая?',
              options: [
                { t: 'function add(a, b) { return a + b }', ok: true, why: 'Результат зависит только от аргументов, ничего снаружи не меняется. Такую легко тестировать.' },
                { t: 'function addToTotal(x) { total += x; return total }', why: 'Меняет внешнюю переменную total — это побочный эффект.' },
                { t: 'function now() { return Date.now() }', why: 'Каждый вызов даёт разный результат при одинаковых аргументах.' },
                { t: 'function save(s) { localStorage.setItem(\'k\', s) }', why: 'Пишет во внешнее хранилище — побочный эффект.' },
              ],
            },
            {
              type: 'concept',
              q: 'Что выведет последняя строка?',
              code: 'function greet(name) {\n  console.log(\'Привет, \' + name)\n}\nconst r = greet(\'Аня\')\nconsole.log(r)',
              options: [
                { t: 'undefined', ok: true, why: 'Без return функция возвращает undefined. console.log внутри — не возврат.' },
                { t: '\'Привет, Аня\'', why: 'Это напечатал console.log внутри функции, а вернула она undefined.' },
                { t: 'null', why: 'По умолчанию возвращается undefined, а не null.' },
                { t: 'Ошибку', why: 'Ошибки нет, просто нечего вернуть.' },
              ],
            },
            {
              type: 'parsons',
              q: 'Собери функцию: сколько уроков из списка отмечены в progress.',
              lines: [
                'function countDone(lessonIds, progress) {',
                '  let count = 0',
                '  for (const id of lessonIds) {',
                '    if (progress[id]) count++',
                '  }',
                '  return count',
                '}',
              ],
              traps: ['  const count = 0'],
              why: 'count меняется в цикле, поэтому let. С const будет TypeError на count++.',
            },
          ],
        },
      ],
    },
    {
      title: 'Данные',
      lessons: [
        {
          id: 'm4-objects',
          title: 'Объекты и массивы',
          why: 'Любые данные в приложении — это объекты и массивы. Если структура данных неудачная, код вокруг неё будет страдать.',
          learn: [
            { title: 'Объекты', url: 'https://learn.javascript.ru/object' },
            { title: 'Массивы', url: 'https://learn.javascript.ru/array' },
          ],
          task: 'Опиши 3 урока как массив объектов в файле lessons.js: id, title, done. Готово, когда lessons.map((l) => l.title) выводит три названия, а lessons.find((l) => !l.done) — первый непройденный урок.',
          inApp: 'src/data/courses/js.js',
          practice: [
            {
              type: 'concept',
              q: 'Почему id урока — строка \'m4-objects\', а не номер 12?',
              options: [
                { t: 'Номера сдвинутся при вставке урока', ok: true, why: 'И прогресс привяжется не к тем урокам. Строковый id стабилен при любых перестановках.' },
                { t: 'Строки работают быстрее', why: 'Разницы в скорости тут нет.' },
                { t: 'Числа нельзя использовать как ключи объекта', why: 'Можно: они станут строками. Дело в стабильности.' },
                { t: 'Так просто красивее', why: 'Причина практическая: номера меняются, строковый id — нет.' },
              ],
            },
            {
              type: 'concept',
              q: 'Что выведет код?',
              code: 'const lesson = { title: \'DOM\' }\nconst copy = lesson\ncopy.title = \'События\'\nconsole.log(lesson.title)',
              options: [
                { t: '\'События\'', ok: true, why: 'Объекты передаются по ссылке: обе переменные указывают на один и тот же объект.' },
                { t: '\'DOM\'', why: 'copy — не копия, а вторая ссылка на тот же объект.' },
                { t: 'undefined', why: 'Свойство title есть, просто его поменяли.' },
                { t: 'Ошибку: lesson — const', why: 'const запрещает переприсвоить переменную, а свойства менять можно.' },
              ],
            },
            {
              type: 'concept',
              q: 'Что выведет код?',
              code: 'const a = { done: { x: 1 } }\nconst b = { ...a }\nb.done.y = 2\nconsole.log(a.done.y)',
              options: [
                { t: '2', ok: true, why: 'Spread копирует только верхний уровень. done у a и b — один объект. Поэтому в useProgress копируют и вложенный объект.' },
                { t: 'undefined', why: 'Так было бы при глубокой копии. ...a — поверхностная.' },
                { t: 'Ошибку', why: 'Код корректный.' },
                { t: '1', why: 'y — новое свойство, его значение 2.' },
              ],
            },
          ],
        },
        {
          id: 'js-destructuring',
          title: 'Деструктуризация, spread и rest',
          why: 'Весь React построен на этом синтаксисе: function Card({ title }), const [state, setState], { ...state, done }. Если он для тебя шум, ни один компонент не прочитать.',
          learn: [
            { title: 'learn.javascript.ru: Деструктурирующее присваивание', url: 'https://learn.javascript.ru/destructuring-assignment' },
            { title: 'learn.javascript.ru: Остаточные параметры и spread', url: 'https://learn.javascript.ru/rest-parameters-spread' },
          ],
          task: 'Перепиши функцию с параметрами (title, why, learn, task) на приём одного объекта с деструктуризацией и значениями по умолчанию. Обнови объект прогресса через spread, не меняя исходный.',
          inApp: 'src/hooks/useProgress.jsx',
          practice: [
            {
              type: 'concept',
              q: 'Что будет в next?',
              code: 'const state = { done: { a: true }, theme: \'dark\' }\nconst next = { ...state, done: { ...state.done, b: true } }',
              options: [
                { t: '{ done: { a: true, b: true }, theme: \'dark\' }', ok: true, why: 'Spread копирует поля в новый объект. Именно так React-состояние обновляют без мутаций.' },
                { t: '{ done: { b: true }, theme: \'dark\' }', why: 'Тогда бы не было ...state.done внутри. Здесь старые отметки сохранены.' },
                { t: 'То же, но state тоже изменился: spread копирует ссылку', why: 'Spread создаёт новые объекты, исходный не трогается.' },
                { t: 'Ошибка: нельзя повторять ключ done', why: 'Можно: более поздний ключ перезаписывает более ранний.' },
              ],
            },
            {
              type: 'concept',
              q: 'Что получит функция, если вызвать Lesson({ title: "Grid" })?',
              code: 'function Lesson({ title, tags = [] }) {\n  return title + \': \' + tags.length\n}',
              options: [
                { t: '«Grid: 0»', ok: true, why: 'tags не передан, сработало значение по умолчанию — пустой массив.' },
                { t: 'Ошибка: tags undefined', why: 'Значение по умолчанию защищает от этого.' },
                { t: '«undefined: 0»', why: 'title передан: «Grid».' },
                { t: '«Grid: undefined»', why: 'У пустого массива длина 0.' },
              ],
            },
          ],
        },
        {
          id: 'js-references',
          title: 'Ссылки и копии: почему «изменилось само»',
          why: 'Самый частый баг в React-коде: массив изменили через push, а экран не обновился. Причина — объекты передаются по ссылке. Это фундамент, без которого useState непонятен.',
          learn: [
            { title: 'learn.javascript.ru: Копирование объектов, ссылки', url: 'https://learn.javascript.ru/object-copy' },
            { title: 'MDN: structuredClone', url: 'https://developer.mozilla.org/ru/docs/Web/API/Window/structuredClone' },
          ],
          task: 'Создай массив уроков, присвой его второй переменной, измени через вторую. Посмотри на первую. Затем сделай копию через [...arr] и повтори. Объясни разницу.',
          practice: [
            {
              type: 'concept',
              q: 'Что выведет код?',
              code: 'const a = [1, 2]\nconst b = a\nb.push(3)\nconsole.log(a)',
              options: [
                { t: '[1, 2, 3]', ok: true, why: 'a и b — две ссылки на один и тот же массив. Меняя через b, меняешь и «a».' },
                { t: '[1, 2]', why: 'Так было бы, если бы b была копией: const b = [...a].' },
                { t: 'Ошибка: нельзя менять const', why: 'const запрещает переприсвоить переменную, но не менять содержимое массива.' },
                { t: '[3]', why: 'push добавляет в конец, а не заменяет.' },
              ],
            },
            {
              type: 'concept',
              q: 'Почему React не перерисует экран после этого кода?',
              code: 'lessons.push(newLesson)\nsetLessons(lessons)',
              options: [
                { t: 'Ссылка на массив осталась прежней', ok: true, why: 'React сравнивает ссылки и решает, что ничего не изменилось. Нужен новый массив: setLessons([...lessons, newLesson]).' },
                { t: 'push не работает в React', why: 'push работает, но мутирует старый массив.' },
                { t: 'setLessons асинхронный, надо подождать с await', why: 'Ждать бесполезно: React сравнит ту же ссылку.' },
                { t: 'Нужно вызвать setLessons дважды', why: 'Второй вызов с той же ссылкой тоже ничего не изменит.' },
              ],
            },
          ],
        },
        {
          id: 'm4-array-methods',
          title: 'Методы массивов',
          why: 'map, filter, find, reduce есть в каждом React-компоненте. Читать их нужно бегло.',
          learn: [
            { title: 'Методы массивов', url: 'https://learn.javascript.ru/array-methods' },
          ],
          task: 'Напиши функцию nextLesson(sections, progress), которая находит первый непройденный урок во всей программе: в программе разделы, в разделах уроки. Если пройдено всё — верни null. Проверь оба случая.',
          inApp: 'src/lib/progress.js (findNextLesson)',
          practice: [
            {
              type: 'concept',
              q: 'Чем map отличается от forEach?',
              options: [
                { t: 'map возвращает новый массив', ok: true, why: 'forEach ничего не возвращает. Поэтому в JSX используют map: нужен массив элементов.' },
                { t: 'forEach быстрее и делает то же самое', why: 'Они делают разное: forEach возвращает undefined.' },
                { t: 'map меняет исходный массив', why: 'map не трогает исходный массив.' },
                { t: 'Ничем', why: 'Разница в возвращаемом значении принципиальна.' },
              ],
            },
            {
              type: 'concept',
              q: 'Нужен первый непройденный урок. Какой метод?',
              options: [
                { t: 'find', ok: true, why: 'Возвращает первый подходящий элемент и останавливается.' },
                { t: 'filter', why: 'Вернёт массив всех непройденных, а нужен один.' },
                { t: 'some', why: 'Вернёт true или false, а не сам урок.' },
                { t: 'map', why: 'map преобразует каждый элемент, а не ищет.' },
              ],
            },
            {
              type: 'concept',
              q: 'Что окажется в r?',
              code: 'const nums = [1, 2, 3, 4]\nconst r = nums.filter((n) => n % 2 === 0).map((n) => n * 10)',
              options: [
                { t: '[20, 40]', ok: true, why: 'filter оставил [2, 4], map умножил каждый на 10.' },
                { t: '[10, 20, 30, 40]', why: 'filter сначала отбросил нечётные.' },
                { t: '[2, 4]', why: 'После filter ещё был map.' },
                { t: '[false, 20, false, 40]', why: 'Так было бы, если бы filter работал как map. Он убирает элементы.' },
              ],
            },
            {
              type: 'parsons',
              q: 'Собери: названия непройденных уроков курса.',
              lines: [
                'const titles = module.lessons',
                '  .filter((l) => !progress[l.id])',
                '  .map((l) => l.title)',
              ],
              traps: ['  .forEach((l) => l.title)'],
              why: 'Сначала отбираем по id, потом берём названия. Если сначала map, id потеряются. forEach вернёт undefined.',
            },
          ],
        },
        {
          id: 'm4-scope',
          title: 'Область видимости и замыкания',
          why: 'На замыканиях держатся хуки React. Без них не поймёшь, почему в обработчике «старое» значение состояния.',
          learn: [
            { title: 'Замыкания', url: 'https://learn.javascript.ru/closure' },
          ],
          task: 'Напиши функцию makeCounter(), которая возвращает функцию-счётчик. Создай два счётчика и вызови их по очереди. Готово, когда они считают независимо и ты можешь объяснить, где хранится число каждого.',
          practice: [
            {
              type: 'concept',
              q: 'Что выведет последняя строка?',
              code: 'function makeCounter() {\n  let count = 0\n  return () => ++count\n}\nconst a = makeCounter()\nconst b = makeCounter()\na()\na()\nconsole.log(a(), b())',
              options: [
                { t: '3 1', ok: true, why: 'Каждый вызов makeCounter создаёт свой count. Функция «помнит» свой — это и есть замыкание.' },
                { t: '3 4', why: 'Так было бы при общем count. Но у a и b разные.' },
                { t: '1 1', why: 'count не сбрасывается: он живёт в замыкании между вызовами.' },
                { t: 'Ошибку: count не виден снаружи', why: 'Снаружи не виден, но внутренняя функция его видит.' },
              ],
            },
            {
              type: 'concept',
              q: 'Что выведет код?',
              code: 'for (var i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 0)\n}',
              options: [
                { t: '3 3 3', ok: true, why: 'var — одна переменная на весь цикл. Когда сработают таймеры, она уже 3.' },
                { t: '0 1 2', why: 'Так будет с let: он создаёт новую переменную на каждой итерации.' },
                { t: '2 2 2', why: 'Цикл останавливается, когда i становится 3.' },
                { t: 'undefined ×3', why: 'i объявлена и видна, у неё есть значение.' },
              ],
            },
            {
              type: 'parsons',
              q: 'Собери makeCounter: каждый вызов возвращённой функции даёт следующее число.',
              lines: [
                'function makeCounter() {',
                '  let count = 0',
                '  return function () {',
                '    count = count + 1',
                '    return count',
                '  }',
                '}',
              ],
              traps: ['    let count = 0'],
              why: 'Если объявить count внутри возвращаемой функции, он будет создаваться заново и всегда давать 1.',
            },
          ],
        },
        {
          id: 'js-classes',
          title: 'this и классы',
          why: 'В современном React классов почти нет, но они есть в библиотеках, в ошибках («Cannot read properties of undefined (reading ...)» из-за потерянного this) и на собеседованиях.',
          learn: [
            { title: 'learn.javascript.ru: Классы', url: 'https://learn.javascript.ru/class' },
            { title: 'learn.javascript.ru: Методы объекта, this', url: 'https://learn.javascript.ru/object-methods' },
          ],
          task: 'Напиши класс Timer с методами start и stop. Передай timer.start в setTimeout и посмотри, что сломается. Почини двумя способами: стрелочной функцией и bind.',
          practice: [
            {
              type: 'concept',
              q: 'После кликов c.count так и остаётся 0. Почему?',
              code: 'class Counter {\n  count = 0\n  inc() { this.count++ }\n}\nconst c = new Counter()\nbutton.addEventListener(\'click\', c.inc)',
              options: [
                { t: 'При клике this — это кнопка, а не c', ok: true, why: 'Метод передали без объекта. this определяется в момент вызова. Решение: () => c.inc() или стрелочный метод в классе.' },
                { t: 'Нельзя использовать классы с addEventListener', why: 'Можно, если не терять this.' },
                { t: 'count должен быть объявлен в constructor', why: 'Поля класса можно объявлять и так.' },
                { t: 'Всё работает, просто экран не обновился', why: 'Дело не в экране: метод увеличивает поле count у кнопки (получается NaN), а c.count не трогает.' },
              ],
            },
            {
              type: 'parsons',
              q: 'Собери класс прогресса с методом подсчёта.',
              lines: [
                'class Progress {',
                '  constructor(done) {',
                '    this.done = done',
                '  }',
                '  count() {',
                '    return Object.keys(this.done).length',
                '  }',
                '}',
              ],
              traps: ['  function count() {'],
              why: 'Методы класса пишутся без слова function.',
            },
          ],
        },
        {
          id: 'm4-debug',
          title: 'Ошибки и отладка',
          why: 'Текст ошибки — это половина ответа: в нём сказано, что сломалось и на какой строке.',
          learn: [
            { title: 'Отладка в браузере', url: 'https://learn.javascript.ru/debugging-chrome' },
            { title: 'try...catch', url: 'https://learn.javascript.ru/try-catch' },
          ],
          task: 'Специально сломай функцию из прошлых уроков. Поставь debugger и пройди её по шагам. Готово, когда ты записал строку, на которой значение впервые стало неверным.',
          practice: [
            {
              type: 'concept',
              q: 'Ошибка: TypeError: Cannot read properties of undefined (reading \'title\') at LessonPage.jsx:24. Что она значит?',
              options: [
                { t: 'В строке 24 объект слева от .title — undefined', ok: true, why: 'Ищи, откуда пришло значение слева от .title. Например, find ничего не нашёл.' },
                { t: 'У объекта в строке 24 нет свойства title', why: 'Отсутствующее свойство даст undefined без ошибки. Ошибка — когда сам объект undefined.' },
                { t: 'Файл LessonPage.jsx не найден на диске', why: 'Файл найден: ошибка указывает на строку внутри него.' },
                { t: 'Опечатка в слове title', why: 'Опечатка дала бы undefined в значении, а не эту ошибку.' },
              ],
            },
            {
              type: 'concept',
              q: 'Ты просишь помощи с багом. Какой вопрос даст ответ быстрее всего?',
              options: [
                { t: 'Ошибка, код, ожидание и что пробовал', ok: true, why: 'Тот, кто помогает, не видит твой экран. Чем точнее симптом, тем меньше гаданий.' },
                { t: '«Не работает, почини»', why: 'Придётся гадать, что значит «не работает».' },
                { t: 'Весь проект целиком без описания', why: 'Много текста без вопроса: нет фокуса, что искать.' },
                { t: '«Почему React глючит?»', why: 'Слишком общий вопрос, ответ будет таким же общим.' },
              ],
            },
            {
              type: 'parsons',
              code: false,
              q: 'Собери порядок отладки.',
              lines: [
                'Воспроизвести баг стабильно',
                'Прочитать текст ошибки, найти файл и строку',
                'Поставить точку остановки перед этой строкой',
                'Пройти по шагам и найти, где значение стало не тем',
                'Исправить и проверить, что баг ушёл',
              ],
              traps: ['Переписать функцию целиком, не разбираясь в причине'],
              why: 'Сначала воспроизвести и прочитать ошибку, потом сузить место и проверить гипотезу. Переписывание наугад прячет причину, и баг возвращается.',
            },
          ],
        },
      ],
    },
    {
      title: 'JS в браузере',
      lessons: [
        {
          id: 'm5-dom',
          title: 'DOM',
          why: 'React меняет DOM за тебя. Но когда что-то отображается не так, проверяешь ты в DOM.',
          learn: [
            { title: 'Документ', url: 'https://learn.javascript.ru/document' },
          ],
          task: 'Отрисуй список уроков из массива через createElement и textContent, без innerHTML. Проверь: урок с названием <b>CSS</b> показывается текстом, а не жирным.',
          practice: [
            {
              type: 'concept',
              q: 'Почему innerHTML с текстом от пользователя опасен?',
              options: [
                { t: 'Текст может выполнить чужой код (XSS)', ok: true, why: 'В нём может быть разметка вроде <img onerror="…">. Для текста используй textContent: он вставляет строку как текст, без разбора HTML.' },
                { t: 'innerHTML медленный', why: 'Скорость — не главная проблема. Главная — безопасность.' },
                { t: 'innerHTML не работает в Safari на iPhone', why: 'Работает везде.' },
                { t: 'Пропадут пробелы', why: 'Пробелы тут ни при чём.' },
              ],
            },
            {
              type: 'concept',
              q: 'Чем HTML страницы отличается от DOM?',
              options: [
                { t: 'HTML — текст, DOM — дерево объектов', ok: true, why: 'DOM живёт в памяти, и его меняет JS. Вкладка Elements показывает DOM, а не исходный HTML. Поэтому там видно то, что добавил JS.' },
                { t: 'Это одно и то же', why: 'После загрузки JS может сильно изменить DOM, а HTML-файл останется прежним.' },
                { t: 'DOM — это стили страницы после загрузки CSS', why: 'Стили — это CSSOM. DOM — структура элементов.' },
                { t: 'DOM живёт на сервере', why: 'DOM строит браузер у пользователя.' },
              ],
            },
            {
              type: 'parsons',
              q: 'Отрисуй список уроков из массива. Каждый li: сначала заполни текст, потом вставь в список.',
              lines: [
                'const list = document.querySelector(\'#lessons\')',
                'for (const lesson of lessons) {',
                '  const li = document.createElement(\'li\')',
                '  li.textContent = lesson.title',
                '  list.append(li)',
                '}',
              ],
              traps: ['  li.innerHTML = lesson.title'],
              why: 'textContent безопасен для любого текста, innerHTML разберёт его как разметку.',
            },
          ],
        },
        {
          id: 'm5-events',
          title: 'События',
          why: 'Любое действие пользователя — событие. Понимание всплытия объясняет кучу «почему кликнулось два раза».',
          learn: [
            { title: 'Введение в события', url: 'https://learn.javascript.ru/introduction-browser-events' },
            { title: 'Делегирование событий', url: 'https://learn.javascript.ru/event-delegation' },
          ],
          task: 'Сделай кнопку «Пройдено» у каждого урока через один обработчик на списке (делегирование). Готово, когда addEventListener в коде вызывается один раз, а работают все кнопки.',
          practice: [
            {
              type: 'concept',
              q: 'Зачем делегирование, если можно повесить обработчик на каждую кнопку?',
              options: [
                { t: 'Он ловит и кнопки, добавленные позже', ok: true, why: 'Событие всплывает от кнопки к родителю. Новые кнопки не требуют новых обработчиков.' },
                { t: 'Так клик срабатывает быстрее', why: 'На скорость клика это не влияет.' },
                { t: 'Без делегирования клики не работают на iPhone', why: 'Работают. Делегирование — про удобство и динамические списки.' },
                { t: 'Чтобы событие не всплывало', why: 'Наоборот: делегирование работает благодаря всплытию.' },
              ],
            },
            {
              type: 'concept',
              q: 'Что делает e.preventDefault() в обработчике submit формы?',
              options: [
                { t: 'Отменяет перезагрузку страницы', ok: true, why: 'Это действие браузера по умолчанию: отправка формы. Без него страница перезагрузится и состояние пропадёт.' },
                { t: 'Останавливает всплытие события к форме', why: 'Всплытие останавливает stopPropagation.' },
                { t: 'Удаляет обработчик', why: 'Для этого есть removeEventListener.' },
                { t: 'Предотвращает ошибки в обработчике', why: 'От ошибок защищает try/catch.' },
              ],
            },
            {
              type: 'concept',
              q: 'Зачем тут closest и проверка if (!btn)?',
              code: 'list.addEventListener(\'click\', (e) => {\n  const btn = e.target.closest(\'button\')\n  if (!btn) return\n  toggleDone(btn.dataset.id)\n})',
              options: [
                { t: 'Клик может прийти мимо кнопки: closest найдёт кнопку или вернёт null', ok: true, why: 'e.target — то, по чему кликнули: текст, li, промежуток. closest поднимается к ближайшей кнопке.' },
                { t: 'closest ускоряет поиск элемента', why: 'Дело не в скорости, а в том, что target может быть не кнопкой.' },
                { t: 'Проверка не нужна: target всегда кнопка', why: 'Обработчик висит на списке, target — любой элемент внутри него.' },
                { t: 'closest находит ближайшую кнопку на странице по расстоянию', why: 'closest ищет вверх по предкам, а не по расстоянию на экране.' },
              ],
            },
          ],
        },
        {
          id: 'js-delegation',
          title: 'Всплытие и делегирование событий',
          why: 'Список из 200 уроков с 200 обработчиками — частое решение на чистом JS. Один обработчик на родителе проще, быстрее и работает для элементов, которые добавятся потом.',
          learn: [
            { title: 'learn.javascript.ru: Всплытие и погружение', url: 'https://learn.javascript.ru/bubbling-and-capturing' },
            { title: 'learn.javascript.ru: Делегирование событий', url: 'https://learn.javascript.ru/event-delegation' },
          ],
          task: 'Сделай список уроков на чистом JS с одним обработчиком на <ul>. По клику на урок переключай класс is-done. Добавь урок динамически и проверь, что клик по нему тоже работает.',
          inApp: 'src/components/Menu.jsx (клик по фону dialog)',
          practice: [
            {
              type: 'concept',
              q: 'Как узнать, по какому уроку кликнули, если обработчик висит на <ul>?',
              code: 'list.addEventListener(\'click\', (e) => {\n  const item = /* ? */\n})',
              options: [
                { t: 'e.target.closest(\'li\')', ok: true, why: 'target — то, по чему кликнули (может быть span внутри li). closest поднимается до нужного li.' },
                { t: 'e.currentTarget', why: 'currentTarget — элемент с обработчиком, то есть сам ul.' },
                { t: 'this', why: 'this в обработчике — тоже ul (а в стрелочной функции вообще не он).' },
                { t: 'document.querySelector(\'li\')', why: 'Это всегда первый li на странице, а не тот, по которому кликнули.' },
              ],
            },
            {
              type: 'parsons',
              q: 'Собери делегированный обработчик для списка уроков.',
              lines: [
                'list.addEventListener(\'click\', (e) => {',
                '  const item = e.target.closest(\'li\')',
                '  if (!item) return',
                '  item.classList.toggle(\'is-done\')',
                '})',
              ],
              traps: ['  e.target.classList.toggle(\'is-done\')'],
              why: 'Кликнуть могли по вложенному элементу, тогда класс получит не li. Поэтому closest и проверка на null.',
            },
          ],
        },
        {
          id: 'm5-storage',
          title: 'localStorage и JSON',
          why: 'Это первый способ хранить данные без сервера. И первый источник багов: строка вместо объекта, данные пропали.',
          learn: [
            { title: 'localStorage', url: 'https://learn.javascript.ru/localstorage' },
            { title: 'JSON', url: 'https://learn.javascript.ru/json' },
          ],
          task: 'Сохрани прогресс в localStorage, перезагрузи страницу и восстанови его. Проверь и крайний случай: при пустом хранилище и при испорченном JSON приложение открывается с пустым прогрессом, а не падает.',
          inApp: 'src/lib/storage.js',
          practice: [
            {
              type: 'concept',
              q: 'Что выведет код?',
              code: 'localStorage.setItem(\'progress\', { done: 3 })\nconsole.log(localStorage.getItem(\'progress\'))',
              options: [
                { t: '\'[object Object]\'', ok: true, why: 'localStorage хранит только строки: объект превратился в строку через toString. Нужен JSON.stringify.' },
                { t: '{ done: 3 }', why: 'Объект не сохраняется как объект, только как строка.' },
                { t: '\'{"done":3}\'', why: 'Так было бы с JSON.stringify. Без него получится [object Object].' },
                { t: 'null', why: 'Значение сохранилось, просто не то, что ожидалось.' },
              ],
            },
            {
              type: 'concept',
              q: 'В localStorage лежит испорченный JSON. Что будет при JSON.parse?',
              options: [
                { t: 'Бросит исключение', ok: true, why: 'Без try/catch приложение упадёт при старте. Поэтому в storage.js чтение обёрнуто в try/catch, и при ошибке берётся чистое состояние.' },
                { t: 'Вернёт null', why: 'null вернёт getItem, если ключа нет. parse на мусоре бросает ошибку.' },
                { t: 'Вернёт пустой объект', why: 'JSON.parse не угадывает, он падает.' },
                { t: 'Браузер сам починит JSON и прочитает', why: 'Не починит.' },
              ],
            },
            {
              type: 'parsons',
              q: 'Собери безопасное чтение состояния.',
              lines: [
                'function loadState() {',
                '  try {',
                '    const raw = localStorage.getItem(KEY)',
                '    if (!raw) return emptyState',
                '    return JSON.parse(raw)',
                '  } catch {',
                '    return emptyState',
                '  }',
                '}',
              ],
              traps: ['    return raw'],
              why: 'raw — строка. Без JSON.parse приложение получит текст вместо объекта.',
            },
          ],
        },
        {
          id: 'm5-modules',
          title: 'Модули: import и export',
          why: 'Любой проект разбит на файлы. Нужно понимать, что откуда импортируется и почему.',
          learn: [
            { title: 'Модули', url: 'https://learn.javascript.ru/modules-intro' },
          ],
          task: 'Раздели приложение на три модуля: данные, хранение, отрисовка. Готово, когда ни один модуль не импортирует отрисовку, кроме главного файла, а изменения лежат в отдельной ветке с PR.',
          practice: [
            {
              type: 'concept',
              q: 'Чем export default отличается от именованного экспорта?',
              options: [
                { t: 'default — один на файл, имя любое', ok: true, why: 'Именованный импортируют по имени в {}. В этом приложении почти всё именованное: имена совпадают везде, проще искать.' },
                { t: 'default работает быстрее', why: 'На скорость не влияет.' },
                { t: 'Именованные экспорты — только для функций', why: 'Экспортировать по имени можно что угодно.' },
                { t: 'Ничем', why: 'Отличаются синтаксисом импорта и количеством на файл.' },
              ],
            },
            {
              type: 'concept',
              q: 'Что будет?',
              code: '// math.js\nexport function sum(a, b) { return a + b }\n\n// app.js\nimport sum from \'./math.js\'',
              options: [
                { t: 'Ошибка: в math.js нет default', ok: true, why: 'Нужно import { sum }. Импорт без скобок ищет default.' },
                { t: 'Всё работает', why: 'Без default-экспорта импорт без скобок не сработает.' },
                { t: 'sum будет undefined без ошибки', why: 'Модули проверяют импорты заранее, будет ошибка.' },
                { t: 'Импортируется весь файл как объект', why: 'Для этого есть import * as math.' },
              ],
            },
            {
              type: 'concept',
              q: 'Зачем делить код на файлы, если он и так работает?',
              options: [
                { t: 'Код про одно проще найти и проверить', ok: true, why: 'Работающий код ещё надо читать и менять. Разделение — для людей.' },
                { t: 'Браузер быстрее грузит много мелких файлов', why: 'Сборщик всё равно склеит их в несколько файлов.' },
                { t: 'Без этого не работает import', why: 'import нужен как раз потому, что файлов несколько, а не наоборот.' },
                { t: 'GitHub ограничивает размер файла', why: 'Лимит есть, но он огромный. Причина в читаемости.' },
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'Асинхронность',
      lessons: [
        {
          id: 'js-event-loop',
          title: 'Event loop: как JS делает несколько дел сразу',
          why: 'Почему setTimeout(…, 0) выполняется не сразу, почему тяжёлый цикл замораживает страницу, почему console.log выводит в неожиданном порядке. Без этой модели async/await — заклинание.',
          learn: [
            { title: 'learn.javascript.ru: Событийный цикл', url: 'https://learn.javascript.ru/event-loop' },
            { title: 'Филип Робертс: What the heck is the event loop (видео, англ.)', url: 'https://www.youtube.com/watch?v=8aGhZQkoFbQ' },
          ],
          task: 'Запусти в консоли пример с console.log, setTimeout и Promise.resolve().then. Сначала запиши порядок вывода на бумаге, потом проверь. Если ошибся — объясни, в какой очереди ждал каждый вызов.',
          practice: [
            {
              type: 'concept',
              q: 'В каком порядке выведутся буквы?',
              code: 'console.log(\'A\')\nsetTimeout(() => console.log(\'B\'), 0)\nPromise.resolve().then(() => console.log(\'C\'))\nconsole.log(\'D\')',
              options: [
                { t: 'A D C B', ok: true, why: 'Сначала весь синхронный код (A, D), потом микрозадачи — промисы (C), потом макрозадачи — таймеры (B).' },
                { t: 'A B C D', why: 'setTimeout с нулём не выполняется сразу: он ставит задачу в очередь.' },
                { t: 'A D B C', why: 'Промисы (микрозадачи) выполняются раньше таймеров.' },
                { t: 'A C B D', why: 'D — синхронный код, он выполнится до любых колбэков.' },
              ],
            },
            {
              type: 'concept',
              q: 'Цикл на миллиард итераций по нажатию кнопки. Что видит пользователь?',
              options: [
                { t: 'Страница замирает до конца цикла', ok: true, why: 'Она не кликается и не прокручивается. JS выполняется в одном потоке, и пока он занят, браузер не может обработать события и перерисовать экран.' },
                { t: 'Ничего: цикл выполнится в фоне', why: 'Обычный код не уходит в фон. Для этого нужны Web Workers.' },
                { t: 'Браузер выполнит цикл параллельно на другом ядре', why: 'Только если явно вынести его в Worker.' },
                { t: 'Цикл автоматически станет асинхронным', why: 'Код асинхронным сам не становится.' },
              ],
            },
          ],
        },
        {
          id: 'm5-async',
          title: 'Асинхронность: промисы и async/await',
          why: 'Асинхронность — главный источник «ничего не пришло». async написать легко, а увидеть, где забыт await, сложнее.',
          learn: [
            { title: 'Промисы', url: 'https://learn.javascript.ru/promise-basics' },
            { title: 'async/await', url: 'https://learn.javascript.ru/async-await' },
            { title: 'Событийный цикл', url: 'https://learn.javascript.ru/event-loop' },
          ],
          task: 'Напиши функцию wait(ms), которая возвращает промис. Проверь: между console.log(\'a\') и console.log(\'b\') с await wait(1000) проходит секунда, а без await — нет.',
          practice: [
            {
              type: 'concept',
              q: 'В каком порядке появятся числа?',
              code: 'console.log(1)\nsetTimeout(() => console.log(2), 0)\nPromise.resolve().then(() => console.log(3))\nconsole.log(4)',
              options: [
                { t: '1 4 3 2', ok: true, why: 'Сначала синхронный код. Потом микрозадачи (промисы), потом макрозадачи (таймеры), даже с задержкой 0.' },
                { t: '1 2 3 4', why: 'setTimeout и then откладывают выполнение, они не выполняются сразу.' },
                { t: '1 4 2 3', why: 'Промисы обрабатываются раньше таймеров.' },
                { t: '1 3 4 2', why: 'then не выполнится, пока не закончится текущий синхронный код.' },
              ],
            },
            {
              type: 'concept',
              q: 'Что выведет код?',
              code: 'async function getLessons() {\n  return [1, 2]\n}\nconst lessons = getLessons()\nconsole.log(lessons.length)',
              options: [
                { t: 'undefined', ok: true, why: 'async-функция всегда возвращает промис. У промиса нет length. Забыт await.' },
                { t: '2', why: 'Было бы с await getLessons().' },
                { t: 'Ошибку', why: 'Читать несуществующее свойство можно: будет undefined.' },
                { t: '0', why: 'lessons — промис, а не пустой массив.' },
              ],
            },
            {
              type: 'parsons',
              q: 'Собери wait(ms) и используй его: через секунду напечатать сообщение.',
              lines: [
                'function wait(ms) {',
                '  return new Promise((resolve) => {',
                '    setTimeout(resolve, ms)',
                '  })',
                '}',
                'async function demo() {',
                '  await wait(1000)',
                '  console.log(\'Прошла секунда\')',
                '}',
              ],
              traps: ['  wait(1000)'],
              why: 'Без await сообщение напечатается сразу, не дожидаясь таймера.',
            },
          ],
        },
        {
          id: 'm5-fetch',
          title: 'fetch и состояния загрузки',
          why: 'Почти каждое приложение ходит в сеть. Пользователь видит не данные, а состояния: загрузка, ошибка, пусто, готово.',
          learn: [
            { title: 'Fetch', url: 'https://learn.javascript.ru/fetch' },
          ],
          task: 'Вынеси уроки в lessons.json и загрузи через fetch. Покажи «Загрузка…», пока ответа нет, и сообщение об ошибке при 404. Проверь 404, переименовав файл.',
          practice: [
            {
              type: 'concept',
              q: 'Сервер ответил 404. Что сделает fetch?',
              options: [
                { t: 'Выполнится успешно, ok будет false', ok: true, why: 'fetch падает только при сетевой ошибке. Статус нужно проверять самому.' },
                { t: 'Бросит ошибку, её поймает catch', why: 'Для fetch ответ 404 — это ответ, а не ошибка.' },
                { t: 'Вернёт null', why: 'Вернёт полноценный объект Response со статусом 404.' },
                { t: 'Повторит запрос ещё раз сам', why: 'fetch не повторяет запросы сам.' },
              ],
            },
            {
              type: 'concept',
              q: 'Какие состояния у экрана, который загружает уроки?',
              options: [
                { t: 'Загрузка, ошибка, пусто, готово', ok: true, why: 'Пользователь видит каждое из них. Забытое состояние — пустой экран без объяснений.' },
                { t: 'Только готово', why: 'Данные приходят не сразу и не всегда.' },
                { t: 'Загрузка и готово, остальное лишнее', why: 'Забыты ошибка сети и пустой ответ.' },
                { t: 'Онлайн и офлайн', why: 'Это про сеть, а не про то, что видит пользователь на экране.' },
              ],
            },
            {
              type: 'parsons',
              q: 'Собери загрузку уроков с проверкой статуса.',
              lines: [
                'async function loadLessons() {',
                '  const res = await fetch(\'lessons.json\')',
                '  if (!res.ok) throw new Error(\'HTTP \' + res.status)',
                '  return res.json()',
                '}',
              ],
              traps: ['  return JSON.parse(res)'],
              why: 'res — объект Response, а не строка. Тело читается через res.json().',
            },
          ],
        },
      ],
    },
  ],
}

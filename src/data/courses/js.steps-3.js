// Курс JavaScript, раздел «JS в браузере»: уроки по PRIMM.
// env: 'dom' — код выполняется в изолированной странице, html — её содержимое.
// В песочнице нет настоящего localStorage, поэтому в уроке про хранилище он подменяется через setup.

const STORAGE_MOCK = `const localStorage = (() => {
  const data = new Map()
  return {
    getItem: (k) => (data.has(String(k)) ? data.get(String(k)) : null),
    setItem: (k, v) => { data.set(String(k), String(v)) },
    removeItem: (k) => { data.delete(String(k)) },
    clear: () => data.clear(),
    get length() { return data.size },
  }
})()`

const DONE_STYLE = '<style>.done{color:#1a9e55;text-decoration:line-through}li{padding:4px 0;cursor:pointer}</style>'

export default {
  'm5-dom': [
    {
      stage: 'predict',
      type: 'concept',
      id: 'p-move',
      run: true,
      env: 'dom',
      html: '<ul id="list"><li>HTML</li></ul>',
      q: 'Что выведет код?',
      code: `const list = document.querySelector('#list')
const li = document.createElement('li')
li.textContent = 'CSS'
console.log(list.children.length)
list.append(li)
list.append(li)
console.log(list.children.length)`,
      options: [
        { t: '1, потом 2', ok: true, why: 'createElement создаёт элемент, но на страницу он попадает только после append. Элемент может быть в DOM только в одном месте: второй append не копирует его, а переносит на то же место.' },
        { t: '1, потом 3', why: 'append не копирует элемент. Чтобы получить два одинаковых li, нужен второй createElement или `li.cloneNode(true)`.' },
        { t: '2, потом 3', why: 'Пока элемент не вставлен через append, он существует только в памяти. В списке его ещё нет.' },
        { t: 'Ошибка: элемент уже в списке', why: 'Повторный append не ошибка: элемент просто переносится.' },
      ],
    },
    {
      stage: 'run',
      type: 'playground',
      id: 'pg-dom',
      env: 'dom',
      html: '<article class="card" data-id="m5-dom"><h3>DOM</h3><p class="meta">20 мин</p><button>Пройти</button></article>',
      code: `const card = document.querySelector('.card')
const title = card.querySelector('h3')
const btn = card.querySelector('button')

console.log(card.dataset.id)
title.textContent = 'DOM: дерево страницы'
card.classList.add('is-done')
console.log(card.className)

btn.textContent = 'Пройдено ✓'
btn.disabled = true
card.style.opacity = '0.6'

const tag = document.createElement('span')
tag.textContent = 'новое'
card.prepend(tag)
console.log(card.children.length)
// Попробуй: card.remove(), title.innerHTML = '<i>курсив</i>', querySelectorAll('p')`,
    },
    {
      stage: 'investigate',
      type: 'text',
      md: `### DOM — живое дерево объектов

Браузер читает HTML и строит из него дерево объектов. JS меняет это дерево, и экран сразу перерисовывается. HTML-файл при этом не меняется.

### Найти

- \`document.querySelector('.card')\` — первый подходящий элемент или **null**.
- \`document.querySelectorAll('li')\` — список всех. У него есть forEach, но нет \`.style\` и \`.textContent\`: менять нужно каждый элемент.
- Искать можно и внутри элемента: \`card.querySelector('h3')\`.

### Изменить

- \`el.textContent = text\` — безопасно вставить текст. Теги в тексте останутся текстом.
- \`el.classList.add / remove / toggle('done')\` — классы. Внешний вид лучше менять классом, а не \`el.style\`.
- \`el.dataset.id\` — атрибут \`data-id\`.
- \`document.createElement('li')\` + \`parent.append(li)\` — создать и вставить.

### Почему null — главный враг

Если селектор ничего не нашёл, querySelector вернёт null, и следующая строка упадёт: «Cannot set properties of null». Проверь селектор: точка для класса, решётка для id, тег без символов.

> Claude часто собирает разметку через \`innerHTML += '<li>' + title + '</li>'\`. Это пересоздаёт весь список при каждом добавлении и вставляет чужой текст как HTML. Проси createElement и textContent.`,
    },
    {
      stage: 'modify',
      type: 'code',
      id: 'm-render',
      env: 'dom',
      html: DONE_STYLE + '<ul id="lessons"></ul>',
      task: 'Код рисует список через innerHTML. Перепиши его на `createElement` + `textContent`. Пройденным урокам добавь класс `done`.',
      starter: `const lessons = [
  { title: 'Переменные', done: true },
  { title: 'Циклы', done: false },
  { title: 'Теги <img> и <a>', done: false },
]

function render(list, lessons) {
  for (const lesson of lessons) {
    list.innerHTML += '<li>' + lesson.title + '</li>'
  }
}

render(document.querySelector('#lessons'), lessons)`,
      tests: [
        { name: 'в списке 3 пункта', code: "eq(document.querySelectorAll('#lessons li').length, 3)" },
        { name: 'теги в названии остались текстом', code: "eq(document.querySelector('#lessons img'), null); eq(document.querySelectorAll('#lessons li')[2].textContent, 'Теги <img> и <a>')" },
        { name: 'у пройденного урока класс done', code: "const items = document.querySelectorAll('#lessons li'); ok(items[0].classList.contains('done'), 'нет класса done у первого урока'); ok(!items[1].classList.contains('done'), 'лишний класс done у второго урока')" },
      ],
      hint: 'В цикле: `const li = document.createElement(\'li\')`, `li.textContent = lesson.title`, `if (lesson.done) li.classList.add(\'done\')`, `list.append(li)`.',
      solution: `const lessons = [
  { title: 'Переменные', done: true },
  { title: 'Циклы', done: false },
  { title: 'Теги <img> и <a>', done: false },
]

function render(list, lessons) {
  for (const lesson of lessons) {
    const li = document.createElement('li')
    li.textContent = lesson.title
    if (lesson.done) li.classList.add('done')
    list.append(li)
  }
}

render(document.querySelector('#lessons'), lessons)`,
    },
    {
      stage: 'make',
      type: 'code',
      id: 'k-progress',
      env: 'dom',
      html: '<p id="count"></p><div style="background:#eee;border-radius:6px;height:10px"><div id="bar" style="background:#005bff;height:10px;border-radius:6px;width:0"></div></div>',
      task: 'Напиши `showProgress(done, total)`. Она пишет в `#count` текст «2 из 5» и задаёт ширину `#bar` в процентах: `style.width = \'40%\'`. Процент округли до целого.',
      starter: `function showProgress(done, total) {
  // твой код
}

showProgress(2, 5)`,
      tests: [
        { name: '2 из 5 → текст и 40%', code: "showProgress(2, 5); eq(document.querySelector('#count').textContent, '2 из 5'); eq(document.querySelector('#bar').style.width, '40%')" },
        { name: '1 из 3 → 33%', code: "showProgress(1, 3); eq(document.querySelector('#bar').style.width, '33%')" },
        { name: '0 из 0 → 0%, без NaN', code: "showProgress(0, 0); eq(document.querySelector('#bar').style.width, '0%')" },
      ],
      hint: 'Процент: `total ? Math.round(done / total * 100) : 0`. Деление на ноль даёт NaN, поэтому случай total = 0 обработай отдельно.',
      solution: `function showProgress(done, total) {
  const percent = total ? Math.round((done / total) * 100) : 0
  document.querySelector('#count').textContent = done + ' из ' + total
  document.querySelector('#bar').style.width = percent + '%'
}

showProgress(2, 5)`,
    },
    {
      stage: 'challenge',
      type: 'bugfix',
      id: 'b-selector',
      env: 'dom',
      html: '<h1 class="title">Загрузка…</h1><p id="subtitle"></p>',
      symptom: "TypeError: Cannot set properties of null (setting 'textContent')",
      task: 'Код должен записать название урока в заголовок и подзаголовок. Разметку менять нельзя: найди, почему элементы не находятся.',
      starter: `const lesson = { title: 'DOM', subtitle: 'Дерево страницы' }

document.querySelector('#title').textContent = lesson.title
document.querySelector('subtitle').textContent = lesson.subtitle`,
      tests: [
        { name: 'заголовок заполнен', code: "eq(document.querySelector('h1').textContent, 'DOM')" },
        { name: 'подзаголовок заполнен', code: "eq(document.querySelector('p').textContent, 'Дерево страницы')" },
      ],
      hint: 'Посмотри на разметку: у h1 класс, у p — id. В селекторе класс пишется через точку, id — через решётку. Без символа селектор ищет тег.',
      solution: `const lesson = { title: 'DOM', subtitle: 'Дерево страницы' }

document.querySelector('.title').textContent = lesson.title
document.querySelector('#subtitle').textContent = lesson.subtitle`,
    },
    {
      stage: 'challenge',
      type: 'review',
      id: 'r-dom',
      hard: true,
      q: 'Claude написал показ комментариев. Найди строки с ошибками.',
      code: `const list = document.querySelector('#comments')
const counter = document.querySelector('#count')

function showComments(comments) {
  list.textContent = ''
  for (const c of comments) {
    const li = document.createElement('li')
    li.innerHTML = '<b>' + c.author + '</b>: ' + c.text
    list.append(li)
  }
  counter.textContent = comments.length
  document.querySelectorAll('.comment-new').classList.remove('comment-new')
}`,
      issues: [
        { lines: [8], title: 'innerHTML с чужим текстом', why: 'author и text пишут пользователи. Если там окажется `<img onerror=...>`, браузер выполнит код. Собери b и текст через createElement и textContent.' },
        { lines: [12], title: 'classList у списка', why: 'querySelectorAll возвращает NodeList, у него нет classList: будет TypeError. Нужно `.forEach((el) => el.classList.remove(\'comment-new\'))`.' },
      ],
      fine: {
        5: 'Очистить список через `textContent = \'\'` — быстрый и безопасный способ.',
        11: 'Число в textContent само превратится в строку.',
      },
    },
  ],

  'm5-events': [
    {
      stage: 'predict',
      type: 'concept',
      id: 'p-bubble',
      run: true,
      env: 'dom',
      html: '<div id="card"><button id="btn">Пройти</button></div>',
      q: 'Обработчики висят на кнопке, карточке и документе. Что выведет код?',
      code: `const card = document.querySelector('#card')
const btn = document.querySelector('#btn')

document.addEventListener('click', () => console.log('document'))
card.addEventListener('click', () => console.log('card'))
btn.addEventListener('click', () => console.log('button'))

btn.click()`,
      options: [
        { t: 'button, card, document', ok: true, why: 'Событие начинается на элементе, по которому кликнули, и всплывает вверх по родителям. Порядок задаёт вложенность элементов, а не порядок addEventListener.' },
        { t: 'document, card, button', why: 'Это порядок подписки, но обработчики вызываются по пути всплытия: от кнопки к документу.' },
        { t: 'Только button', why: 'Клик по кнопке — это и клик по всем её родителям. Чтобы остановить всплытие, нужен `e.stopPropagation()`.' },
        { t: 'Ничего: btn.click() не настоящий клик', why: 'click() создаёт настоящее событие click, оно всплывает так же, как от мыши.' },
      ],
    },
    {
      stage: 'run',
      type: 'playground',
      id: 'pg-events',
      env: 'dom',
      html: '<form id="form"><input id="name" placeholder="Имя"><button>Сохранить</button></form><p id="out"></p>',
      code: `const form = document.querySelector('#form')
const input = document.querySelector('#name')
const out = document.querySelector('#out')

input.addEventListener('input', (e) => {
  out.textContent = 'Печатает: ' + e.target.value
})

form.addEventListener('submit', (e) => {
  e.preventDefault()
  console.log('отправка, имя:', input.value)
})

// Имитируем действия пользователя
input.value = 'Аня'
input.dispatchEvent(new Event('input'))
const event = new Event('submit', { cancelable: true })
form.dispatchEvent(event)
console.log('перезагрузка отменена:', event.defaultPrevented)
// Закомментируй e.preventDefault() и запусти снова`,
    },
    {
      stage: 'investigate',
      type: 'text',
      md: `### Событие — сообщение «что-то случилось»

\`el.addEventListener('click', handler)\` — когда случится click, браузер вызовет handler и передаст объект события \`e\`.

Нужные каждый день события:

- \`click\` — клик или тап;
- \`input\` — значение поля изменилось (каждая буква);
- \`change\` — поле изменили и ушли с него;
- \`submit\` — отправка формы: Enter в поле или кнопка в форме;
- \`keydown\` — нажатие клавиши. Срабатывает **до** того, как буква попала в поле.

### Что есть в объекте события

- \`e.target\` — элемент, на котором событие возникло (куда кликнули).
- \`e.currentTarget\` — элемент, на котором висит обработчик.
- \`e.preventDefault()\` — отменить действие браузера: отправку формы с перезагрузкой, переход по ссылке.

### Всплытие

Событие поднимается от target вверх по родителям до document. Клик по кнопке внутри карточки — это клик и по карточке. На этом построено делегирование (следующий урок).

### Частая ошибка

\`btn.addEventListener('click', save())\` — скобки вызывают save сразу, а подписывается её результат. Передавай саму функцию: \`save\` или \`() => save(id)\`.

> В React обработчики пишут как \`onClick={handleClick}\`, но правила те же: передать функцию, а не вызвать.`,
    },
    {
      stage: 'modify',
      type: 'code',
      id: 'm-like',
      env: 'dom',
      html: '<button id="like">♥ 0</button>',
      task: 'Сейчас клик только пишет в консоль. Сделай так, чтобы каждый клик увеличивал счётчик и обновлял текст кнопки: «♥ 1», «♥ 2»…',
      starter: `const btn = document.querySelector('#like')

btn.addEventListener('click', () => {
  console.log('клик')
})`,
      tests: [
        { name: 'после 1 клика — «♥ 1»', code: "const b = document.querySelector('#like'); b.click(); eq(b.textContent, '♥ 1')" },
        { name: 'после ещё 2 кликов — «♥ 3»', code: "const b = document.querySelector('#like'); b.click(); b.click(); eq(b.textContent, '♥ 3')" },
      ],
      hint: 'Заведи `let likes = 0` снаружи обработчика. Внутри: `likes++` и `btn.textContent = \'♥ \' + likes`.',
      solution: `const btn = document.querySelector('#like')
let likes = 0

btn.addEventListener('click', () => {
  likes++
  btn.textContent = '♥ ' + likes
})`,
    },
    {
      stage: 'make',
      type: 'code',
      id: 'k-form',
      env: 'dom',
      html: '<form id="form"><input id="name"><button>Готово</button></form><p id="out"></p>',
      task: 'Обработай отправку формы. Отмени перезагрузку страницы. Если имя пустое (или из одних пробелов), выведи в `#out` «Введите имя». Иначе выведи «Привет, Аня!» (имя без лишних пробелов) и очисти поле.',
      starter: `const form = document.querySelector('#form')
const input = document.querySelector('#name')
const out = document.querySelector('#out')

// твой код`,
      tests: [
        { name: 'перезагрузка отменена', code: "const e = new Event('submit', { cancelable: true }); document.querySelector('#form').dispatchEvent(e); ok(e.defaultPrevented, 'нет e.preventDefault()')" },
        { name: 'пробелы → «Введите имя»', code: "document.querySelector('#name').value = '   '; document.querySelector('#form').dispatchEvent(new Event('submit', { cancelable: true })); eq(document.querySelector('#out').textContent, 'Введите имя')" },
        { name: "' Аня ' → «Привет, Аня!»", code: "document.querySelector('#name').value = ' Аня '; document.querySelector('#form').dispatchEvent(new Event('submit', { cancelable: true })); eq(document.querySelector('#out').textContent, 'Привет, Аня!')" },
        { name: 'поле очищено после приветствия', code: "document.querySelector('#name').value = 'Боря'; document.querySelector('#form').dispatchEvent(new Event('submit', { cancelable: true })); eq(document.querySelector('#name').value, '')" },
      ],
      hint: "`form.addEventListener('submit', (e) => { e.preventDefault(); const name = input.value.trim(); ... })`. Пустая строка после trim — это falsy.",
      solution: `const form = document.querySelector('#form')
const input = document.querySelector('#name')
const out = document.querySelector('#out')

form.addEventListener('submit', (e) => {
  e.preventDefault()
  const name = input.value.trim()
  if (!name) {
    out.textContent = 'Введите имя'
    return
  }
  out.textContent = 'Привет, ' + name + '!'
  input.value = ''
})`,
    },
    {
      stage: 'challenge',
      type: 'bugfix',
      id: 'b-call',
      env: 'dom',
      html: '<button id="save">Сохранить</button><p id="status"></p>',
      symptom: '«Сохранено» появляется сразу при открытии страницы, ещё до клика.',
      task: 'Надпись «Сохранено» должна появляться только после клика по кнопке.',
      starter: `const btn = document.querySelector('#save')
const status = document.querySelector('#status')

function showSaved() {
  status.textContent = 'Сохранено'
}

btn.addEventListener('click', showSaved())`,
      tests: [
        { name: 'до клика надписи нет', code: "eq(document.querySelector('#status').textContent, '')" },
        { name: 'после клика — «Сохранено»', code: "document.querySelector('#save').click(); eq(document.querySelector('#status').textContent, 'Сохранено')" },
      ],
      hint: '`showSaved()` со скобками вызывает функцию прямо сейчас, а в addEventListener уходит её результат — undefined. Передай саму функцию.',
      solution: `const btn = document.querySelector('#save')
const status = document.querySelector('#status')

function showSaved() {
  status.textContent = 'Сохранено'
}

btn.addEventListener('click', showSaved)`,
    },
    {
      stage: 'challenge',
      type: 'review',
      id: 'r-events',
      q: 'Claude написал поиск по урокам. Найди строки, из-за которых поиск работает неправильно.',
      code: `const form = document.querySelector('#search-form')
const input = document.querySelector('#search')

input.addEventListener('keydown', () => {
  showResults(input.value)
})

form.addEventListener('submit', () => {
  saveQuery(input.value)
})`,
      issues: [
        { lines: [4], title: 'keydown вместо input', why: 'keydown срабатывает до того, как буква попала в поле: поиск всегда отстаёт на один символ. А вставку мышью и автозаполнение он вообще не ловит. Нужно событие input.' },
        { lines: [8], title: 'нет preventDefault', why: 'Форма отправится по-настоящему, и страница перезагрузится. Обработчик должен принять `e` и вызвать `e.preventDefault()`.' },
      ],
      fine: {
        5: 'Читать input.value внутри обработчика — правильно: так берётся актуальное значение.',
      },
      hard: true,
    },
  ],

  'js-delegation': [
    {
      stage: 'predict',
      type: 'concept',
      id: 'p-target',
      run: true,
      env: 'dom',
      html: '<ul id="list"><li data-id="m5-dom"><b>DOM</b> · 20 мин</li></ul>',
      q: 'Обработчик висит на ul, а кликают по b внутри li. Что выведет код?',
      code: `const list = document.querySelector('#list')

list.addEventListener('click', (e) => {
  console.log(e.target.tagName, e.currentTarget.tagName)
  console.log(e.target.dataset.id, e.target.closest('li').dataset.id)
})

list.querySelector('b').click()`,
      options: [
        { t: 'B UL, потом undefined m5-dom', ok: true, why: 'target — самый глубокий элемент, по которому кликнули (b). currentTarget — тот, где висит обработчик (ul). У b нет data-id, поэтому нужен closest: он поднимается к ближайшему li.' },
        { t: 'LI UL, потом m5-dom m5-dom', why: 'target — не li, а именно тот элемент, на который пришёлся клик. Здесь это b.' },
        { t: 'UL UL, потом undefined undefined', why: 'currentTarget — ul, а target — элемент, где событие началось: b.' },
        { t: 'B LI, потом undefined m5-dom', why: 'currentTarget — элемент с обработчиком, то есть ul.' },
      ],
    },
    {
      stage: 'run',
      type: 'playground',
      id: 'pg-delegation',
      env: 'dom',
      html: DONE_STYLE + '<ul id="list"><li data-id="1">Переменные <button>✕</button></li><li data-id="2">Циклы <button>✕</button></li></ul>',
      code: `const list = document.querySelector('#list')

// Один обработчик на весь список
list.addEventListener('click', (e) => {
  const del = e.target.closest('button')
  const item = e.target.closest('li')
  if (!item) return
  if (del) {
    console.log('удалить', item.dataset.id)
    item.remove()
    return
  }
  item.classList.toggle('done')
  console.log('отметить', item.dataset.id)
})

// Добавленный позже элемент тоже работает
const li = document.createElement('li')
li.dataset.id = '3'
li.textContent = 'Функции'
list.append(li)

li.click()
list.querySelector('[data-id="1"] button').click()
console.log(list.children.length)`,
    },
    {
      stage: 'investigate',
      type: 'text',
      md: `### Делегирование: один обработчик на родителе

Вместо обработчика на каждом пункте списка вешаем один на общий контейнер. Клик всплывает до контейнера, а по \`e.target\` понимаем, по какому пункту кликнули.

\`\`\`
list.addEventListener('click', (e) => {
  const item = e.target.closest('li')   // поднимаемся до пункта
  if (!item) return                     // клик мимо пунктов
  toggle(item.dataset.id)
})
\`\`\`

### Зачем

- Пункты, добавленные позже, работают сами: обработчик на родителе уже есть.
- Один обработчик вместо сотни: меньше памяти, не надо снимать обработчики при удалении.

### Почему closest, а не target

target — самый глубокий элемент: иконка, \`<b>\`, текст внутри кнопки. \`closest(selector)\` поднимается от него вверх и находит ближайший подходящий элемент, включая сам target. Если ничего не нашлось — null. Это надо проверить.

### data-атрибуты

\`<li data-id="m5-dom">\` → \`li.dataset.id\`. Так элемент разметки связывают с данными: по id находим урок в массиве.

> React делегирует события за тебя: обработчики onClick на самом деле висят на корне приложения. Но на чистом JS Claude часто вешает обработчик в цикле — это первый кандидат на ревью.`,
    },
    {
      stage: 'modify',
      type: 'code',
      id: 'm-delegate',
      env: 'dom',
      html: DONE_STYLE + '<ul id="list"><li data-id="1"><span>Переменные</span></li><li data-id="2"><span>Циклы</span></li></ul>',
      task: 'Сейчас обработчик висит на каждом li, и пункты, добавленные позже, не работают. Перепиши на делегирование: один обработчик на `#list`, клик по любому пункту (и по span внутри него) переключает класс `done`.',
      starter: `const list = document.querySelector('#list')

list.querySelectorAll('li').forEach((li) => {
  li.addEventListener('click', () => {
    li.classList.toggle('done')
  })
})`,
      tests: [
        { name: 'клик по span отмечает пункт', code: "const li = document.querySelector('[data-id=\"1\"]'); li.querySelector('span').click(); ok(li.classList.contains('done'), 'пункт не отмечен'); li.querySelector('span').click()" },
        { name: 'новый пункт тоже работает', code: "const li = document.createElement('li'); li.dataset.id = '3'; li.innerHTML = '<span>Функции</span>'; document.querySelector('#list').append(li); li.querySelector('span').click(); ok(li.classList.contains('done'), 'пункт, добавленный позже, не реагирует')" },
        { name: 'клик по самому списку мимо пунктов не ломает код', code: "document.querySelector('#list').click(); ok(true)" },
      ],
      hint: "`list.addEventListener('click', (e) => { const li = e.target.closest('li'); if (!li) return; li.classList.toggle('done') })`.",
      solution: `const list = document.querySelector('#list')

list.addEventListener('click', (e) => {
  const li = e.target.closest('li')
  if (!li) return
  li.classList.toggle('done')
})`,
    },
    {
      stage: 'challenge',
      type: 'bugfix',
      id: 'b-icon',
      hard: true,
      env: 'dom',
      html: '<ul id="list"><li data-id="1">Переменные <button data-id="1"><span class="icon">✕</span></button></li><li data-id="2">Циклы <button data-id="2"><span class="icon">✕</span></button></li></ul>',
      symptom: 'Если попасть точно в крестик, урок не удаляется. Срабатывает, только если ткнуть в край кнопки.',
      task: 'Клик в любое место кнопки (включая иконку внутри) удаляет её пункт списка. Клик по тексту пункта ничего не удаляет.',
      starter: `const list = document.querySelector('#list')

list.addEventListener('click', (e) => {
  if (e.target.tagName !== 'BUTTON') return
  const id = e.target.dataset.id
  list.querySelector('li[data-id="' + id + '"]').remove()
})`,
      tests: [
        { name: 'клик по тексту пункта ничего не удаляет', code: "document.querySelector('li[data-id=\"2\"]').click(); eq(document.querySelectorAll('#list li').length, 2)" },
        { name: 'клик по иконке удаляет пункт', code: "document.querySelector('li[data-id=\"1\"] .icon').click(); eq(document.querySelector('li[data-id=\"1\"]'), null)" },
        { name: 'клик по самой кнопке тоже удаляет', code: "document.querySelector('li[data-id=\"2\"] button').click(); eq(document.querySelectorAll('#list li').length, 0)" },
      ],
      hint: 'При клике по иконке target — это span, а не button. Найди кнопку через `e.target.closest(\'button\')` и проверь, что она нашлась.',
      solution: `const list = document.querySelector('#list')

list.addEventListener('click', (e) => {
  const btn = e.target.closest('button')
  if (!btn) return
  btn.closest('li').remove()
})`,
    },
    {
      stage: 'challenge',
      type: 'review',
      id: 'r-delegation',
      hard: true,
      q: 'Claude переписал список уроков на делегирование. Найди строки с багами.',
      code: `const list = document.querySelector('#lessons')

function onLessonClick(e) {
  const item = e.target.closest('.lesson')
  item.classList.toggle('done')
  saveProgress(item.dataset.id)
}

for (const lesson of lessons) {
  list.append(renderLesson(lesson))
  list.addEventListener('click', onLessonClick)
}`,
      issues: [
        { lines: [5], title: 'нет проверки на null', why: 'Клик в промежуток между пунктами или в отступ списка: closest вернёт null, и строка упадёт с TypeError. Нужно `if (!item) return`.' },
        { lines: [11], title: 'обработчик в цикле', why: 'На один и тот же список вешается столько обработчиков, сколько уроков. Каждый клик вызовет toggle N раз: при чётном N класс вернётся обратно. Подписаться нужно один раз, после цикла.' },
      ],
      fine: {
        4: 'closest с классом пункта — правильный способ найти элемент при делегировании.',
        6: 'dataset.id связывает элемент с данными, так и задумано.',
      },
    },
  ],

  'm5-storage': [
    {
      stage: 'predict',
      type: 'concept',
      id: 'p-strings',
      run: true,
      setup: STORAGE_MOCK,
      q: 'localStorage хранит только строки. Что выведет код?',
      code: `localStorage.setItem('count', 5)
localStorage.setItem('done', false)

const count = localStorage.getItem('count')
console.log(count + 1, typeof count)
console.log(localStorage.getItem('done') ? 'пройдено' : 'нет')
console.log(localStorage.getItem('nope'))`,
      options: [
        { t: '51 string, пройдено, null', ok: true, why: 'setItem превращает всё в строку: 5 → \'5\', false → \'false\'. \'5\' + 1 — склейка строк. Непустая строка \'false\' — truthy. Несуществующий ключ даёт null.' },
        { t: '6 number, нет, null', why: 'localStorage не хранит типы. Число и boolean вернутся строками.' },
        { t: '51 string, нет, undefined', why: 'Строка \'false\' непустая, значит truthy. А для отсутствующего ключа getItem возвращает null, не undefined.' },
        { t: '6 number, пройдено, null', why: 'getItem всегда возвращает строку или null, поэтому count — строка.' },
      ],
    },
    {
      stage: 'run',
      type: 'playground',
      id: 'pg-storage',
      setup: STORAGE_MOCK,
      code: `const progress = { done: ['m4-vars'], streak: 3, last: new Date(2026, 0, 15), note: undefined }

const text = JSON.stringify(progress)
console.log(text)
localStorage.setItem('progress', text)

const back = JSON.parse(localStorage.getItem('progress'))
console.log(back.done, back.streak + 1)
console.log(typeof back.last, 'note' in back)

// Без stringify объект превращается в бесполезную строку
localStorage.setItem('oops', { a: 1 })
console.log(localStorage.getItem('oops'))`,
    },
    {
      stage: 'investigate',
      type: 'text',
      md: `### localStorage — строки по ключам

\`setItem(key, value)\`, \`getItem(key)\`, \`removeItem(key)\`. Данные живут в браузере, переживают перезагрузку, но видны только этому сайту на этом устройстве.

Хранятся **только строки**. Число станет '5', false — 'false', объект — '[object Object]'.

### JSON — объект ↔ строка

\`\`\`
localStorage.setItem('progress', JSON.stringify(progress))
const progress = JSON.parse(localStorage.getItem('progress'))
\`\`\`

Что JSON теряет:

- Date превращается в строку. Обратно её надо обернуть в \`new Date(...)\`.
- undefined, функции и Symbol пропадают.
- Map и Set превращаются в \`{}\`.

### Чтение всегда может сломаться

- Ключа нет — getItem вернёт null, а \`JSON.parse(null)\` — тоже null.
- В хранилище мусор после старой версии приложения — JSON.parse бросит SyntaxError.

Поэтому чтение оборачивают в try/catch и смешивают с умолчаниями: \`{ ...defaults, ...saved }\`. Так новые поля, которых не было в старых сохранениях, получат значение.

> Это приложение хранит прогресс в localStorage именно так: ключ, JSON и запасной вариант при ошибке.`,
    },
    {
      stage: 'modify',
      type: 'code',
      id: 'm-load',
      setup: STORAGE_MOCK,
      task: 'Сейчас `loadSettings` падает, если настроек нет или JSON испорчен, и теряет новые поля. Доработай: при отсутствии или ошибке верни копию `defaults`; если настройки есть — смешай их с `defaults` (сохранённые важнее).',
      starter: `const defaults = { theme: 'light', fontSize: 16, sound: true }

function loadSettings() {
  return JSON.parse(localStorage.getItem('settings'))
}

console.log(loadSettings())`,
      tests: [
        { name: 'ничего не сохранено → умолчания', code: "localStorage.clear(); eq(loadSettings(), { theme: 'light', fontSize: 16, sound: true })" },
        { name: 'испорченный JSON → умолчания', code: "localStorage.setItem('settings', '{oops'); eq(loadSettings(), { theme: 'light', fontSize: 16, sound: true })" },
        { name: 'сохранённое смешивается с умолчаниями', code: "localStorage.setItem('settings', JSON.stringify({ theme: 'dark' })); eq(loadSettings(), { theme: 'dark', fontSize: 16, sound: true })" },
        { name: 'defaults не меняется', code: "localStorage.clear(); loadSettings().theme = 'pink'; eq(defaults.theme, 'light')" },
      ],
      hint: 'Внутри try: `const saved = JSON.parse(...)`, верни `{ ...defaults, ...saved }`. В catch верни `{ ...defaults }`. Если ключа нет, saved будет null — spread от null просто ничего не добавит.',
      solution: `const defaults = { theme: 'light', fontSize: 16, sound: true }

function loadSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem('settings'))
    return { ...defaults, ...saved }
  } catch {
    return { ...defaults }
  }
}`,
    },
    {
      stage: 'make',
      type: 'code',
      id: 'k-mark-done',
      setup: STORAGE_MOCK,
      task: 'Напиши `markDone(id)`. Она читает массив пройденных уроков из ключа `done` (если его нет — пустой массив), добавляет id, если его там ещё нет, и сохраняет обратно.',
      starter: `function markDone(id) {
  // твой код
}

markDone('m4-vars')
markDone('m4-vars')
console.log(localStorage.getItem('done'))`,
      tests: [
        { name: 'первый урок сохранён', code: "localStorage.clear(); markDone('a'); eq(JSON.parse(localStorage.getItem('done')), ['a'])" },
        { name: 'повтор не дублирует', code: "localStorage.clear(); markDone('a'); markDone('a'); markDone('b'); eq(JSON.parse(localStorage.getItem('done')), ['a', 'b'])" },
        { name: 'старые данные сохраняются', code: "localStorage.setItem('done', JSON.stringify(['x'])); markDone('y'); eq(JSON.parse(localStorage.getItem('done')), ['x', 'y'])" },
      ],
      hint: "`const done = JSON.parse(localStorage.getItem('done')) ?? []`. Проверь `done.includes(id)`, добавь через push и сохрани через JSON.stringify.",
      solution: `function markDone(id) {
  const done = JSON.parse(localStorage.getItem('done')) ?? []
  if (!done.includes(id)) done.push(id)
  localStorage.setItem('done', JSON.stringify(done))
}`,
    },
    {
      stage: 'challenge',
      type: 'trace',
      id: 't-json',
      q: 'Объект прошёл через JSON туда и обратно. Запиши значения выражений.',
      code: `const data = { n: 1, list: [1, 2], skip: undefined, when: new Date(0), tags: new Set(['js']) }
const back = JSON.parse(JSON.stringify(data))`,
      stepLabel: 'Выражение',
      columns: ['значение'],
      rows: [
        { label: 'back.n + 1', cells: ['2'] },
        { label: 'back.list.length', cells: ['2'] },
        { label: "'skip' in back", cells: ['false'] },
        { label: 'typeof back.when', cells: ['string'] },
        { label: 'Object.keys(back.tags).length', cells: ['0'] },
      ],
      why: 'Числа и массивы переживают JSON без потерь. Поле со значением undefined выпадает целиком. Date превращается в строку ISO. Set сериализуется как пустой объект {} — данные из него теряются.',
      hard: true,
    },
    {
      stage: 'challenge',
      type: 'bugfix',
      id: 'b-date',
      hard: true,
      setup: STORAGE_MOCK,
      symptom: 'TypeError: lastVisit(...).getTime is not a function — после сохранения и чтения.',
      task: '`lastVisit()` должна возвращать объект Date, а `daysSince()` — сколько полных дней прошло с последнего визита.',
      starter: `function saveVisit() {
  localStorage.setItem('visit', JSON.stringify({ at: new Date() }))
}

function lastVisit() {
  return JSON.parse(localStorage.getItem('visit')).at
}

function daysSince() {
  return Math.floor((Date.now() - lastVisit().getTime()) / 86400000)
}

saveVisit()
console.log(daysSince())`,
      tests: [
        { name: 'lastVisit() возвращает Date', code: "saveVisit(); ok(lastVisit() instanceof Date, 'вернулась не дата, а ' + typeof lastVisit())" },
        { name: 'визит сегодня → 0 дней', code: 'saveVisit(); eq(daysSince(), 0)' },
        { name: 'визит 3 дня назад → 3', code: "localStorage.setItem('visit', JSON.stringify({ at: new Date(Date.now() - 3 * 86400000 - 1000) })); eq(daysSince(), 3)" },
      ],
      hint: 'JSON превратил дату в строку вида "2026-01-15T10:00:00.000Z". Чтобы снова получить Date, оберни её: `new Date(строка)`.',
      solution: `function saveVisit() {
  localStorage.setItem('visit', JSON.stringify({ at: new Date() }))
}

function lastVisit() {
  return new Date(JSON.parse(localStorage.getItem('visit')).at)
}

function daysSince() {
  return Math.floor((Date.now() - lastVisit().getTime()) / 86400000)
}`,
    },
  ],

  'm5-modules': [
    {
      stage: 'predict',
      type: 'concept',
      id: 'p-once',
      q: 'Два файла. Что появится в консоли при запуске main.js?',
      code: `// counter.js
console.log('counter загружен')
export let count = 0
export function inc() { count++ }

// main.js
import { count, inc } from './counter.js'
import { inc as plus } from './counter.js'
inc()
plus()
console.log(count)`,
      options: [
        { t: '«counter загружен» один раз, потом 2', ok: true, why: 'Модуль выполняется один раз, сколько бы раз его ни импортировали. А импорт — это живая связь с переменной модуля, а не копия значения: после двух inc() count = 2.' },
        { t: '«counter загружен» два раза, потом 2', why: 'Повторный import берёт уже загруженный модуль из кэша. Код модуля второй раз не выполняется.' },
        { t: '«counter загружен» один раз, потом 0', why: 'Импорт не копирует значение в момент загрузки. count в main.js всегда показывает текущее значение из counter.js.' },
        { t: 'Ошибка: inc импортирован дважды', why: 'Одно и то же можно импортировать под разными именами. plus и inc — одна функция.' },
      ],
    },
    {
      stage: 'investigate',
      type: 'text',
      md: `### Модуль — файл со своей областью видимости

Переменные модуля не видны снаружи, пока их не экспортировали. Нет «глобальной каши»: в двух файлах может быть своя переменная \`count\`.

### Именованный и default-экспорт

\`\`\`
// utils.js
export const LIMIT = 10                       // именованный
export function formatTime(min) { ... }       // именованный
export default function Card() { ... }        // по умолчанию — один на файл

// App.jsx
import Card, { LIMIT, formatTime } from './utils.js'
\`\`\`

- Именованные импортируют в фигурных скобках и **по точному имени** (переименовать можно через \`as\`).
- Default импортируют без скобок и под **любым** именем. Поэтому опечатку в default-импорте никто не заметит.
- Импорт несуществующего именованного экспорта — ошибка при загрузке: «does not provide an export named ...».

### Модуль выполняется один раз

Первый import загружает и выполняет файл. Остальные получают тот же модуль. Поэтому в модуле удобно держать общее состояние: одно подключение к базе, один store.

### Пути

\`'./utils.js'\` — свой файл, путь относительно текущего. \`'react'\` — пакет из node_modules. Сборщик (Vite) разрешает оба варианта.

> Когда Claude присылает код несколькими файлами, сначала сверь импорты с экспортами: каждое имя в фигурных скобках должно быть экспортировано именно так.`,
    },
    {
      stage: 'challenge',
      type: 'review',
      id: 'r-imports',
      q: 'Claude разнёс код по файлам. Найди импорты, которые не сработают или вернут не то.',
      code: `// utils.js
export default function formatTime(min) {
  return Math.floor(min / 60) + ' ч ' + (min % 60) + ' мин'
}
export const LIMIT = 10

// App.jsx
import { formatTime } from './utils.js'
import LIMIT from './utils.js'
import { useState } from 'react'`,
      issues: [
        { lines: [8], title: 'default импортирован как именованный', why: 'formatTime экспортирована через default. Именованного экспорта formatTime нет — модуль не загрузится. Нужно `import formatTime from \'./utils.js\'`.' },
        { lines: [9], title: 'именованный импортирован как default', why: 'Без скобок импортируется default, то есть функция formatTime под именем LIMIT. Ошибки не будет, но LIMIT окажется функцией. Нужно `import { LIMIT } from \'./utils.js\'`.' },
      ],
      fine: {
        10: 'useState — именованный экспорт React, импорт верный.',
        2: 'export default функции — нормально, один default на файл.',
      },
    },
    {
      stage: 'challenge',
      type: 'concept',
      id: 'c-scope',
      hard: true,
      q: 'Что выведет main.js?',
      code: `// config.js
const secret = 42
export const api = '/api'
export function getSecret() { return secret }

// main.js
import { api, getSecret } from './config.js'
console.log(api, typeof secret, getSecret())`,
      options: [
        { t: '/api undefined 42', ok: true, why: 'secret не экспортирован, поэтому в main.js такой переменной нет, и typeof даёт undefined. Но getSecret объявлена в config.js и через замыкание видит secret.' },
        { t: '/api number 42', why: 'Неэкспортированные переменные модуля не видны в других файлах.' },
        { t: 'Ошибка: secret is not defined', why: 'typeof — единственный способ обратиться к необъявленной переменной без ошибки. Он вернёт \'undefined\'.' },
        { t: '/api undefined undefined', why: 'Функция помнит переменные места, где её создали. getSecret создана в config.js, там secret есть.' },
      ],
    },
  ],
}

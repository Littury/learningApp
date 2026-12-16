# Code
Блок кода: тёмно-синий в обеих темах, с подсветкой JS.

- Фон `code-bg`, текст `code-ink`, радиус `radius-m`, padding `14px 16px`, стиль `code` (моно 13px / 1.55). Длинные строки переносятся — на телефоне горизонтальный скролл незаметен.
- Подсветка — lezer (`@lezer/javascript` + `classHighlighter`), классы `.tok-*`, те же, что в редакторе: `syntax-keyword`, `syntax-string`, `syntax-number`, `syntax-definition`, `syntax-property`, `syntax-type`, `syntax-punctuation`, комментарии — `code-muted` курсивом.
- HTML и CSS не подсвечиваем: JS-парсер разбирает их неправильно.
- Сначала рисуется простой текст, через миг — цветной (модуль подсветки грузится лениво).

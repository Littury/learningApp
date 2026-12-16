// Подсветка статичного кода (вопросы, разборы, словарь) тем же парсером lezer,
// что и в редакторе, и теми же классами .tok-* — поэтому цвета совпадают с песочницей.
// Модуль грузится лениво (см. useHighlight), в основной бандл парсер не попадает.
import { parser } from '@lezer/javascript'
import { classHighlighter, highlightCode } from '@lezer/highlight'

const jsx = parser.configure({ dialect: 'jsx' })

// Возвращает строки: [[текст, классы], …] для каждой строки кода.
export function tokenize(code) {
  const lines = [[]]
  highlightCode(
    code,
    jsx.parse(code),
    classHighlighter,
    (text, classes) => lines[lines.length - 1].push([text, classes]),
    () => lines.push([]),
  )
  return lines
}

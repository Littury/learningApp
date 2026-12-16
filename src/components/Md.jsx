// Мини-разметка для теории в уроках. Не HTML, а безопасный разбор в React-элементы:
//   пустая строка — новый абзац      ### заголовок
//   - пункт списка                    1. пункт нумерованного списка
//   > врезка (важное, частая ошибка)  ``` блок кода ```
//   `код`, **жирный**, [ссылка](https://…) внутри строки
//   [[текст|id]] — термин из словаря (src/data/glossary.js), открывается сноской

import { Term } from './Term.jsx'
import { Code } from './Code.jsx'

function inline(text, keyBase = '') {
  const parts = []
  const re = /(\[\[[^\]|]+\|[^\]]+\]\]|`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g
  let last = 0
  let m
  let i = 0
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index))
    const t = m[0]
    const key = `${keyBase}-${i++}`
    if (t.startsWith('[[')) {
      const [label, id] = t.slice(2, -2).split('|')
      parts.push(
        <Term key={key} id={id}>
          {label}
        </Term>,
      )
    } else if (t.startsWith('`')) parts.push(<code key={key}>{t.slice(1, -1)}</code>)
    else if (t.startsWith('**')) parts.push(<strong key={key}>{inline(t.slice(2, -2), key)}</strong>)
    else {
      const [, label, url] = t.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
      parts.push(
        <a key={key} href={url} target="_blank" rel="noreferrer">
          {label}
        </a>,
      )
    }
    last = m.index + t.length
  }
  if (last < text.length) parts.push(text.slice(last))
  return parts
}

function parse(src) {
  const lines = src.replace(/\r/g, '').split('\n')
  const blocks = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    if (line.startsWith('```')) {
      const code = []
      i++
      while (i < lines.length && !lines[i].startsWith('```')) code.push(lines[i++])
      i++
      blocks.push({ type: 'code', text: code.join('\n') })
    } else if (/^\s*$/.test(line)) {
      i++
    } else if (line.startsWith('### ')) {
      blocks.push({ type: 'h', text: line.slice(4) })
      i++
    } else if (/^- /.test(line) || /^\d+\. /.test(line)) {
      const ordered = /^\d+\. /.test(line)
      const items = []
      while (i < lines.length && (ordered ? /^\d+\. /.test(lines[i]) : /^- /.test(lines[i]))) {
        items.push(lines[i].replace(/^(- |\d+\. )/, ''))
        i++
      }
      blocks.push({ type: ordered ? 'ol' : 'ul', items })
    } else if (line.startsWith('> ')) {
      const text = []
      while (i < lines.length && lines[i].startsWith('> ')) text.push(lines[i++].slice(2))
      blocks.push({ type: 'note', text: text.join(' ') })
    } else {
      const text = []
      while (i < lines.length && !/^\s*$/.test(lines[i]) && !/^(```|### |- |\d+\. |> )/.test(lines[i])) text.push(lines[i++])
      blocks.push({ type: 'p', text: text.join(' ') })
    }
  }
  return blocks
}

export function Md({ children, className = '' }) {
  const blocks = parse(children ?? '')
  return (
    <div className={`md ${className}`}>
      {blocks.map((b, i) => {
        if (b.type === 'code') return <Code key={i} code={b.text} />
        if (b.type === 'h') return <h3 key={i}>{inline(b.text, i)}</h3>
        if (b.type === 'note') return <aside key={i} className="note">{inline(b.text, i)}</aside>
        if (b.type === 'ul' || b.type === 'ol') {
          const List = b.type
          return (
            <List key={i}>
              {b.items.map((it, j) => (
                <li key={j}>{inline(it, `${i}-${j}`)}</li>
              ))}
            </List>
          )
        }
        return <p key={i}>{inline(b.text, i)}</p>
      })}
    </div>
  )
}

// Только строчная разметка (`код`, **жирный**, ссылки) — для подсказок и пояснений.
export function Inline({ children }) {
  return <>{inline(String(children ?? ''))}</>
}

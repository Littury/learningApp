import { useEffect, useImperativeHandle, useRef, useState } from 'react'

// Символы, которые на клавиатуре iPhone прячутся на второй и третьей странице.
const KEYS = [
  { label: '⇥', insert: '  ', title: 'Отступ' },
  { label: '{ }', insert: '{}' },
  { label: '( )', insert: '()' },
  { label: '[ ]', insert: '[]' },
  { label: '=', insert: ' = ' },
  { label: '=>', insert: ' => ' },
  { label: '===', insert: ' === ' },
  { label: ';', insert: ';' },
  { label: "' '", insert: "''" },
  { label: '` `', insert: '``' },
  { label: '${', insert: '${}' },
  { label: '.', insert: '.' },
  { label: ',', insert: ', ' },
  { label: ':', insert: ': ' },
  { label: '!', insert: '!' },
  { label: '&&', insert: ' && ' },
  { label: '||', insert: ' || ' },
  { label: '??', insert: ' ?? ' },
  { label: '<', insert: ' < ' },
  { label: '>', insert: ' > ' },
  { label: '+', insert: ' + ' },
  { label: '-', insert: ' - ' },
]

// Модуль редактора грузится один раз на всё приложение.
let editorModule = null
const loadEditor = () => (editorModule ??= import('../lib/editor.js'))

// Обёртка над CodeMirror. Пока модуль грузится, показываем код как текст.
// ref.current.setValue(code) — заменить код (сброс, вставка решения).
export function CodeEditor({ ref, value, onChange, label = 'Редактор кода' }) {
  const host = useRef(null)
  const view = useRef(null)
  const mod = useRef(null)
  const [ready, setReady] = useState(false)
  // Последний onChange в ref: редактор создаётся один раз и не должен держать старую функцию.
  const change = useRef(onChange)
  useEffect(() => {
    change.current = onChange
  })

  useEffect(() => {
    let cancelled = false
    loadEditor().then((m) => {
      if (cancelled || !host.current) return
      mod.current = m
      view.current = m.createEditor(host.current, { doc: value, label, onChange: (v) => change.current(v) })
      setReady(true)
    })
    return () => {
      cancelled = true
      view.current?.destroy()
      view.current = null
    }
    // Начальный value нужен только при создании; дальше редактор хранит текст сам.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useImperativeHandle(ref, () => ({
    setValue(code) {
      if (view.current) mod.current.setDoc(view.current, code)
    },
  }))

  return (
    <div className="editor">
      <div className="editor-keys" role="toolbar" aria-label="Символы для кода">
        {KEYS.map((k) => (
          <button
            key={k.label}
            type="button"
            title={k.title ?? k.insert.trim()}
            // mousedown + preventDefault: фокус остаётся в редакторе, клавиатура не прячется.
            onPointerDown={(e) => e.preventDefault()}
            onClick={() => view.current && mod.current.insertSnippet(view.current, k.insert)}
          >
            {k.label}
          </button>
        ))}
      </div>
      {!ready && <pre className="editor-fallback">{value}</pre>}
      <div ref={host} className="editor-host" />
    </div>
  )
}

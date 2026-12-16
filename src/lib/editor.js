// Редактор кода на CodeMirror 6. Грузится лениво, только в уроках с кодом.
import { EditorState } from '@codemirror/state'
import { EditorView, keymap, lineNumbers, highlightActiveLine, drawSelection } from '@codemirror/view'
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands'
import { bracketMatching, indentOnInput, syntaxHighlighting } from '@codemirror/language'
import { closeBrackets, closeBracketsKeymap } from '@codemirror/autocomplete'
import { javascript } from '@codemirror/lang-javascript'
import { classHighlighter } from '@lezer/highlight'

export function createEditor(parent, { doc, onChange, label }) {
  const view = new EditorView({
    parent,
    state: EditorState.create({
      doc,
      extensions: [
        lineNumbers(),
        history(),
        drawSelection(),
        highlightActiveLine(),
        indentOnInput(),
        bracketMatching(),
        closeBrackets(),
        javascript(),
        // Подсветка классами .tok-*, а цвета — в CSS: так работает тёмная тема.
        syntaxHighlighting(classHighlighter),
        EditorState.tabSize.of(2),
        keymap.of([...closeBracketsKeymap, ...defaultKeymap, ...historyKeymap, indentWithTab]),
        // На iPhone без этого клавиатура ставит заглавные буквы и «исправляет» слова.
        EditorView.contentAttributes.of({
          autocorrect: 'off',
          autocapitalize: 'off',
          spellcheck: 'false',
          'aria-label': label,
          tabindex: '0',
        }),
        EditorView.updateListener.of((u) => {
          if (u.docChanged) onChange(u.state.doc.toString())
        }),
      ],
    }),
  })
  // Моноширинный шрифт может догрузиться позже: пересчитываем высоту строк, чтобы номера не съезжали.
  document.fonts?.ready.then(() => view.requestMeasure())
  return view
}

// Вставка из панели символов. «()» ставит курсор между скобками.
export function insertSnippet(view, text) {
  const pair = { '()': 1, '[]': 1, '{}': 1, "''": 1, '``': 1, '""': 1 }
  const { from, to } = view.state.selection.main
  const cursor = from + (pair[text] ? 1 : text.length)
  view.dispatch({ changes: { from, to, insert: text }, selection: { anchor: cursor } })
  view.focus()
}

export function setDoc(view, doc) {
  view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: doc } })
}

import { useRef } from 'react'
import { createPortal } from 'react-dom'
import { findTerm } from '../data/glossary.js'
import { findLesson } from '../data/program.js'
import { Inline } from './Md.jsx'
import { Code } from './Code.jsx'

// Термин в тексте урока: подчёркнут пунктиром, по тапу открывает карточку из словаря.
// Карточка — нативный <dialog>: фокус, Esc и затемнение фона бесплатно.
// Диалог рендерится порталом в body: термин стоит внутри <p>, а <dialog> туда класть нельзя.
export function Term({ id, children }) {
  const ref = useRef(null)
  const term = findTerm(id)
  if (!term) return <>{children}</>

  return (
    <>
      <button type="button" className="term" aria-haspopup="dialog" onClick={() => ref.current?.showModal()}>
        {children}
      </button>
      {createPortal(
        <dialog
          ref={ref}
          className="sheet"
          aria-label={term.term}
          onClick={(e) => e.target === ref.current && ref.current.close()}
        >
          <div className="sheet-body">
            <div className="sheet-head">
              <span className="tag">Словарь</span>
              <button type="button" className="drawer-close" aria-label="Закрыть" onClick={() => ref.current?.close()}>
                ×
              </button>
            </div>
            <TermCard id={id} />
          </div>
        </dialog>,
        document.body,
      )}
    </>
  )
}

// Содержимое термина: определение, пример, сноска-аналогия. Общее для карточки и словаря.
export function TermCard({ id, showLesson = true }) {
  const term = findTerm(id)
  const lesson = showLesson && term.lesson && findLesson(term.lesson)
  const here = lesson && window.location.hash === `#/lesson/${lesson.id}`

  return (
    <div className="term-card">
      <h2 className="term-title">{term.term}</h2>
      <p>
        <Inline>{term.def}</Inline>
      </p>
      {term.code && <Code code={term.code} />}
      {term.analogy && <Footnote analogy={term.analogy} />}
      {lesson && !here && (
        <a className="term-lesson" href={`#/lesson/${lesson.id}`}>
          Урок: {lesson.title} ›
        </a>
      )}
    </div>
  )
}

// Сноска-аналогия: картинка из жизни и обязательное «где не работает».
export function Footnote({ analogy, title = 'Аналогия' }) {
  return (
    <aside className="footnote">
      {title && <p className="footnote-label">{title}</p>}
      <p>
        <Inline>{analogy.text}</Inline>
      </p>
      <p className="footnote-label">Где не работает</p>
      <p>
        <Inline>{analogy.breaks}</Inline>
      </p>
    </aside>
  )
}

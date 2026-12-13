import { allLessons, findLesson, findModule } from '../data/modules.js'
import { useProgress } from '../hooks/useProgress.jsx'
import { isDone } from '../lib/progress.js'
import { AnswerField } from '../components/AnswerField.jsx'
import { TopBar } from '../components/TopBar.jsx'
import { NotFound } from './NotFound.jsx'

export function LessonPage({ id }) {
  const { state, toggleDone } = useProgress()
  const lesson = findLesson(id)
  if (!lesson) return <NotFound />

  const module = findModule(lesson.moduleId)
  const index = allLessons.findIndex((l) => l.id === id)
  const prev = allLessons[index - 1]
  const next = allLessons[index + 1]
  const done = isDone(state, id)

  return (
    <main className="page">
      <TopBar backHref={`#/module/${module.id}`} backLabel={`Модуль ${module.num}`} />

      <article>
        <header className="hero">
          <p className="eyebrow">{module.title}</p>
          <h1>{lesson.title}</h1>
        </header>

        <section className="why">
          <h2>Зачем, если есть Claude</h2>
          <p>{lesson.why}</p>
        </section>

        {lesson.learn.length > 0 && (
          <section className="card">
            <h2>Что изучить</h2>
            <ul className="links">
              {lesson.learn.map((link) => (
                <li key={link.url}>
                  <a href={link.url} target="_blank" rel="noreferrer">
                    {link.title} <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="card">
          <h2>Задание</h2>
          <p>{lesson.task}</p>
        </section>

        {lesson.inApp && (
          <section className="card in-app">
            <h2>Посмотри в коде этого приложения</h2>
            <p>
              <code>{lesson.inApp}</code>
            </p>
          </section>
        )}

        <section>
          <h2>Подумай и ответь письменно</h2>
          <p className="hint">Правильного ответа часто нет, есть аргументы. Ответы сохраняются на этом устройстве.</p>
          {lesson.questions.map((q, i) => (
            <AnswerField key={i} lessonId={id} index={i} question={q} />
          ))}
        </section>

        <button type="button" className={`btn${done ? ' btn-done' : ''}`} onClick={() => toggleDone(id)} aria-pressed={done}>
          {done ? '✓ Пройдено' : 'Отметить пройденным'}
        </button>
      </article>

      <nav className="pager" aria-label="Соседние уроки">
        {prev ? <a href={`#/lesson/${prev.id}`}>‹ {prev.title}</a> : <span />}
        {next ? <a href={`#/lesson/${next.id}`}>{next.title} ›</a> : <span />}
      </nav>
    </main>
  )
}

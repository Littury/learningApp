import { allLessons, findCourse, findLesson, lessonExercises } from '../data/program.js'
import { useProgress } from '../hooks/useProgress.jsx'
import { countSolved, isDone } from '../lib/progress.js'
import { Exercise } from '../components/Exercise.jsx'
import { LessonSteps } from '../components/LessonSteps.jsx'
import { TopBar } from '../components/TopBar.jsx'
import { Inline } from '../components/Md.jsx'
import { Footnote } from '../components/Term.jsx'
import { findTerm } from '../data/glossary.js'
import { NotFound } from './NotFound.jsx'
import { accentStyle } from '../lib/accent.js'
import { plural } from '../lib/plural.js'

const GOALS = ['цель', 'цели', 'целей']

// Первая фраза аналогии — превью в свёрнутой строке.
function firstSentence(text) {
  const m = text.match(/^.+?[.!?](?=\s|$)/)
  return m ? m[0] : text
}

// Вводная урока нового формата (как в Доке и The Odin Project):
// определение темы → зачем → сноска-аналогия с границами → цели урока.
function LessonIntro({ lesson }) {
  const { short, term, goals } = lesson.theory
  const analogy = term && findTerm(term)?.analogy
  return (
    <>
      <section className="hero-card hero-card-compact is-course">
        <span className="tag tag-dark">Кратко</span>
        <p className="hero-text">
          <Inline>{short}</Inline>
        </p>
        <p className="hero-sub">{lesson.why}</p>
      </section>
      {/* Сноска и цели свёрнуты в строки: до первой задачи — один экран, а не три.
          Нативный <details> раскрывается без JS и понятен скринридеру. */}
      {(analogy || goals?.length > 0) && (
        <section className="card disclosure-list">
          {analogy && (
            <details className="disclosure">
              <summary>
                <span className="disclosure-label">Аналогия · {findTerm(term).term.toLowerCase()}</span>
                <span className="disclosure-peek">
                  <Inline>{firstSentence(analogy.text)}</Inline>
                </span>
              </summary>
              <Footnote analogy={analogy} title={null} />
            </details>
          )}
          {goals?.length > 0 && (
            <details className="disclosure">
              <summary>
                <span className="disclosure-label">После урока ты сможешь</span>
                <span className="disclosure-peek">{plural(goals.length, GOALS)}</span>
              </summary>
              <ul className="goals">
                {goals.map((g) => (
                  <li key={g}>
                    <Inline>{g}</Inline>
                  </li>
                ))}
              </ul>
            </details>
          )}
        </section>
      )}
    </>
  )
}

// Иерархия экрана: заголовок → зачем (тёмная карточка, главный тезис) →
// материалы и задание (компактно) → практика (основная работа) → отметка.
export function LessonPage({ id }) {
  const { state, toggleDone } = useProgress()
  const lesson = findLesson(id)
  if (!lesson) return <NotFound />

  const course = findCourse(lesson.courseId)
  const section = course.sections.find((s) => s.lessons.some((l) => l.id === id))
  const index = allLessons.findIndex((l) => l.id === id)
  const prev = allLessons[index - 1]
  const next = allLessons[index + 1]
  const inCourse = course.lessons.findIndex((l) => l.id === id) + 1
  const done = isDone(state, id)
  const exercises = lessonExercises(lesson)
  const keys = exercises.map((e) => e.key)
  const solved = countSolved(keys, state)
  const practiceKeys = keys.slice(keys.length - lesson.practice.length)
  const hasSteps = Boolean(lesson.steps?.length)
  const links = lesson.learn.length > 0 && (
    <section className="card stack-sm">
      <span className="tag">{hasSteps ? 'Почитать подробнее' : 'Что изучить'}</span>
      <ul className="link-list">
        {lesson.learn.map((link) => (
          <li key={link.url}>
            <a href={link.url} target="_blank" rel="noreferrer">
              <span>{link.title}</span>
              <span className="link-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )

  return (
    <main className="page">
      <TopBar backHref={`#/course/${course.id}`} backLabel={course.short}>
        <span className="topbar-meta">
          Урок {inCourse} из {course.lessons.length}
        </span>
      </TopBar>

      <article className="stack" style={accentStyle(course.color)}>
        <header className="page-head">
          <p className="eyebrow">
            <span className="chip-dot" aria-hidden="true" />
            {course.title} · {section.title}
          </p>
          <h1>{lesson.title}</h1>
          <span className="tags">
            {exercises.length > 0 && (
              <span className={`tag${solved === exercises.length ? ' tag-green' : ''}`}>
                Практика {solved}/{exercises.length}
              </span>
            )}
            {done && <span className="tag tag-green">Пройден</span>}
          </span>
        </header>

        {lesson.theory ? (
          <LessonIntro lesson={lesson} />
        ) : (
          <section className="hero-card hero-card-compact is-course">
            <span className="tag tag-dark">Зачем</span>
            <p className="hero-text">{lesson.why}</p>
          </section>
        )}

        {!hasSteps && links}

        {hasSteps && <LessonSteps lesson={lesson} />}

        {lesson.practice.length > 0 && (
          <section className="stack" aria-labelledby="practice-title">
            <div className="section-head">
              <h2 id="practice-title" className="section-title">
                {hasSteps ? 'Закрепление' : 'Практика'}
              </h2>
              <p className="muted">Сначала ответь сам, потом смотри разбор</p>
            </div>
            {lesson.practice.map((ex, i) => (
              <Exercise key={practiceKeys[i]} exKey={practiceKeys[i]} exercise={ex} number={i + 1} />
            ))}
          </section>
        )}

        <section className="card stack-sm">
          <span className="tag">{hasSteps ? 'Задание в проекте' : 'Задание'}</span>
          <p>{lesson.task}</p>
          {lesson.inApp && (
            <p className="in-app">
              <span className="muted">В коде приложения:</span> <code>{lesson.inApp}</code>
            </p>
          )}
        </section>

        {hasSteps && links}

        <button
          type="button"
          className={`btn btn-block${done ? ' btn-done' : ''}`}
          onClick={() => toggleDone(id)}
          aria-pressed={done}
        >
          {done ? '✓ Урок пройден' : 'Отметить пройденным'}
        </button>
      </article>

      <nav className="pager" aria-label="Соседние уроки">
        {prev ? (
          <a className="card pager-link" href={`#/lesson/${prev.id}`}>
            <span className="muted">‹ Назад</span>
            <span>{prev.title}</span>
          </a>
        ) : (
          <span />
        )}
        {next ? (
          <a className="card pager-link pager-next" href={`#/lesson/${next.id}`}>
            <span className="muted">Дальше ›</span>
            <span>{next.title}</span>
          </a>
        ) : (
          <span />
        )}
      </nav>
    </main>
  )
}

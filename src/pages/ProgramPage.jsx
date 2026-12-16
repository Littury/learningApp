import { allLessons, courses, findCourse, totalExercises } from '../data/program.js'
import { COURSES, LESSONS, TASKS, plural } from '../lib/plural.js'
import { useProgress } from '../hooks/useProgress.jsx'
import { countDone, findNextLesson } from '../lib/progress.js'
import { ProgressBar } from '../components/ProgressBar.jsx'
import { TopBar } from '../components/TopBar.jsx'

// Программа целиком: цель, объём, общий прогресс, следующий урок и прогресс по курсам.
export function ProgramPage() {
  const { state } = useProgress()
  const done = countDone(allLessons, state)
  const next = findNextLesson(allLessons, state)
  const nextCourse = next && findCourse(next.courseId)

  return (
    <main className="page">
      <TopBar backHref="#/" backLabel="Главная" />

      <section className="hero-card program-card">
        <div className="tags">
          <span className="tag">{plural(courses.length, COURSES)}</span>
          <span className="tag">{plural(allLessons.length, LESSONS)}</span>
          <span className="tag">{plural(totalExercises, TASKS)}</span>
        </div>
        <h1 className="program-title">
          Фронтенд до <span className="slant">Junior</span>
        </h1>
        <p className="program-text">
          В эру ИИ и вайбкодинга код пишется быстро. Цель — понимать, что в нём происходит, и уметь на это влиять.
        </p>
        <ProgressBar done={done} total={allLessons.length} label="Общий прогресс" />
        {next ? (
          <a className="btn btn-block program-btn" href={`#/lesson/${next.id}`}>
            <span>
              {done === 0 ? 'Начать' : 'Продолжить'}
              <span className="sr-only">: </span>
            </span>
            <span className="btn-sub">
              {nextCourse.short} · {next.title}
            </span>
          </a>
        ) : (
          <p className="hero-caption">Программа пройдена. Время оформлять кейс и идти на собеседования.</p>
        )}
      </section>

      <section className="stack" aria-labelledby="program-courses">
        <h2 id="program-courses" className="section-title program-courses-title">
          Курсы
        </h2>
        <ol className="list">
          {courses.map((c) => {
            const courseDone = countDone(c.lessons, state)
            const complete = courseDone === c.lessons.length
            return (
              <li key={c.id}>
                <a className="card program-course" href={`#/course/${c.id}`} style={{ '--acc': c.color }}>
                  <span className="program-course-head">
                    <span className={`chip-dot${complete ? ' is-complete' : ''}`} aria-hidden="true" />
                    <span className="row-title">{c.title}</span>
                  </span>
                  {c.tagline && <span className="program-course-text">{c.tagline}</span>}
                  <ProgressBar done={courseDone} total={c.lessons.length} label={`Прогресс курса ${c.short}`} />
                </a>
              </li>
            )
          })}
        </ol>
      </section>
    </main>
  )
}

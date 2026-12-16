import { useState } from 'react'
import { allLessons, courses, findCourse, findExercise, totalExercises } from '../data/program.js'
import { glossary } from '../data/glossary.js'
import { COURSES, LESSONS, TASKS, plural } from '../lib/plural.js'
import { useAccount } from '../hooks/useAccount.jsx'
import { useProgress } from '../hooks/useProgress.jsx'
import { countDone, findMistakes, findNextLesson } from '../lib/progress.js'
import { streak, termOfDay } from '../lib/home.js'
import { Inline } from '../components/Md.jsx'
import { ProgressBar } from '../components/ProgressBar.jsx'
import { TopBar } from '../components/TopBar.jsx'
import { accentStyle } from '../lib/accent.js'

const DAYS = ['день', 'дня', 'дней']
const DONE_LESSONS = ['урок пройден', 'урока пройдено', 'уроков пройдено']
const NUDGE_KEY = 'learn-frontend:sync-nudge-hidden'
const termIds = Object.keys(glossary)
const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1)

// Главная: куда продолжать, что повторить, общий прогресс и курсы.
// При первом открытии вместо сводки — короткий рассказ, что это и как устроено.
export function HomePage() {
  const { state } = useProgress()
  const started = Object.keys(state.done).length > 0 || Object.keys(state.practice).length > 0

  return (
    <main className="page">
      <TopBar />
      {started ? <Summary /> : <Welcome />}
      <TermOfDay />
      <CourseList />
    </main>
  )
}

function Welcome() {
  const first = allLessons[0]
  return (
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
        От того, как браузер открывает страницу, до своего приложения на React. Цель — понимать, что делает код: предсказать результат и найти причину, когда он сломался.
      </p>
      <ol className="how-steps">
        <li>
          <strong>Кратко</strong>
          <span>суть урока в трёх предложениях и аналогия из жизни</span>
        </li>
        <li>
          <strong>Пример</strong>
          <span>код по шагам: что и в каком порядке происходит</span>
        </li>
        <li>
          <strong>Практика</strong>
          <span>предскажи, исправь, допиши — с проверкой сразу</span>
        </li>
      </ol>
      <a className="btn btn-block" href={`#/lesson/${first.id}`}>
        Начать с основ
      </a>
      <button
        type="button"
        className="link-btn"
        onClick={() => document.getElementById('home-courses')?.scrollIntoView({ behavior: 'smooth' })}
      >
        Уже знаю основы — выбрать курс
      </button>
    </section>
  )
}

function Summary() {
  const { state } = useProgress()
  const account = useAccount()
  const done = countDone(allLessons, state)
  const next = findNextLesson(allLessons, state)
  const mistakes = findMistakes(state).filter((k) => findExercise(k)).length
  const days = streak(state)
  const [nudgeHidden, setNudgeHidden] = useState(() => localStorage.getItem(NUDGE_KEY) === '1')

  function hideNudge() {
    localStorage.setItem(NUDGE_KEY, '1')
    setNudgeHidden(true)
  }

  return (
    <>
      <h1 className="sr-only">Главная</h1>
      {next ? <ContinueCard next={next} /> : <FinishedCard />}

      <div className="home-stats">
        <div className="card home-stat">
          <span className="home-stat-value">
            {done}
            <span className="home-stat-of">/{allLessons.length}</span>
          </span>
          <span className="home-stat-label">{plural(done, DONE_LESSONS, false)}</span>
          <ProgressBar done={done} total={allLessons.length} label="Общий прогресс" hideText />
        </div>
        <div className="card home-stat">
          <span className="home-stat-value">{days}</span>
          <span className="home-stat-label">{plural(days, DAYS, false)} подряд</span>
          <span className="home-stat-note">{days > 0 ? 'Так держать' : 'Реши задачу — начнётся серия'}</span>
        </div>
      </div>

      {mistakes > 0 && (
        <a className="card home-review" href="#/review">
          <span className="home-review-count">{mistakes}</span>
          <span className="home-review-text">
            <strong>{capitalize(plural(mistakes, TASKS, false))} на повторение</strong>
            <span>Не получилось с первой попытки</span>
          </span>
          <span className="menu-next-arrow" aria-hidden="true">
            →
          </span>
        </a>
      )}

      {!account.user && done >= 3 && !nudgeHidden && (
        <section className="card home-nudge">
          <p>
            <strong>Прогресс хранится только на этом устройстве.</strong> Войди, чтобы он не потерялся и был на всех
            устройствах.
          </p>
          <div className="home-nudge-actions">
            <a className="btn btn-small" href="#/account">
              Войти
            </a>
            <button type="button" className="btn btn-small btn-text" onClick={hideNudge}>
              Не сейчас
            </button>
          </div>
        </section>
      )}
    </>
  )
}

// Следующий урок. На стыке курсов — поздравление с пройденным.
function ContinueCard({ next }) {
  const { state } = useProgress()
  const course = findCourse(next.courseId)
  const courseDone = countDone(course.lessons, state)
  const prev = courses[courses.indexOf(course) - 1]
  const justFinished = courseDone === 0 && prev && countDone(prev.lessons, state) === prev.lessons.length

  return (
    <section className="hero-card home-continue is-course" style={accentStyle(course.color)}>
      {justFinished ? (
        <p className="home-celebrate">
          🎉 Курс «{prev.title}» пройден. Дальше — {course.title}.
        </p>
      ) : (
        <p className="home-continue-course">
          <span className="chip-dot" aria-hidden="true" />
          {course.title} · {courseDone}/{course.lessons.length}
        </p>
      )}
      <h2 className="home-continue-title">{next.title}</h2>
      <a className="btn btn-block" href={`#/lesson/${next.id}`}>
        {courseDone === 0 ? 'Начать урок' : 'Продолжить'}
        <span className="sr-only">: {next.title}</span>
      </a>
    </section>
  )
}

function FinishedCard() {
  return (
    <section className="hero-card home-continue">
      <p className="home-celebrate">🎉 Программа пройдена</p>
      <h2 className="home-continue-title">Время оформлять кейс и идти на собеседования</h2>
      <a className="btn btn-block" href="#/course/career">
        Курс «Карьера»
      </a>
    </section>
  )
}

function TermOfDay() {
  const id = termOfDay(termIds)
  const term = glossary[id]
  return (
    <section className="card home-term" aria-labelledby="term-of-day">
      <span className="tag">Термин дня</span>
      <h2 id="term-of-day" className="home-term-title">
        {term.term}
      </h2>
      <p>
        <Inline>{term.def}</Inline>
      </p>
      <a className="term-lesson" href={`#/glossary`}>
        Весь словарь ›
      </a>
    </section>
  )
}

function CourseList() {
  const { state } = useProgress()
  return (
    <section className="stack" aria-labelledby="home-courses">
      <h2 id="home-courses" className="section-title program-courses-title">
        Курсы
      </h2>
      <ol className="list">
        {courses.map((c) => {
          const courseDone = countDone(c.lessons, state)
          const complete = courseDone === c.lessons.length
          return (
            <li key={c.id}>
              <a className="card program-course" href={`#/course/${c.id}`} style={accentStyle(c.color)}>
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
  )
}

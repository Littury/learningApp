import { useEffect, useRef, useState } from 'react'
import { allLessons, courses, findCourse, totalExercises } from '../data/program.js'
import { COURSES, LESSONS, TASKS, plural } from '../lib/plural.js'
import { ProgressBar } from './ProgressBar.jsx'
import { FireWord } from './FireWord.jsx'
import { useAccount } from '../hooks/useAccount.jsx'
import { useProgress } from '../hooks/useProgress.jsx'
import { countDone, findMistakes, findNextLesson } from '../lib/progress.js'
import { getThemePref, setThemePref, subscribeTheme } from '../lib/theme.js'

// Бургер-меню: боковая панель на нативном <dialog>.
// showModal() даёт бесплатно фокус внутри панели, закрытие по Esc и затемнение фона.
export function MenuButton() {
  const ref = useRef(null)

  // Переход по ссылке меняет хэш — закрываем панель.
  useEffect(() => {
    const close = () => ref.current?.close()
    window.addEventListener('hashchange', close)
    return () => window.removeEventListener('hashchange', close)
  }, [])

  // showModal() ставит фокус на первую ссылку (аккаунт), и она выглядит выделенной.
  // Фокусируем саму панель: клавиатурой по-прежнему можно идти по ссылкам с Tab.
  function open() {
    ref.current?.showModal()
    ref.current?.focus()
  }

  return (
    <>
      <button type="button" className="burger" aria-label="Открыть меню" onClick={open}>
        <span />
        <span />
      </button>
      <dialog
        ref={ref}
        className="drawer"
        aria-label="Меню"
        tabIndex={-1}
        // Закрывают панель клик по затемнению (это сам dialog, а не его содержимое)
        // и клик по ссылке — даже на текущую страницу, когда хэш не меняется.
        onClick={(e) => (e.target === ref.current || e.target.closest('a')) && ref.current.close()}
      >
        <MenuContent onClose={() => ref.current?.close()} />
      </dialog>
    </>
  )
}

function MenuContent({ onClose }) {
  const { state } = useProgress()
  const account = useAccount()
  const mistakes = findMistakes(state).length

  return (
    <nav className="drawer-body">
      <div className="drawer-head">
        <a className="account-chip" href="#/account">
          <span className="avatar" aria-hidden="true">
            {account.user?.email?.[0]?.toUpperCase() ?? '?'}
          </span>
          <span className="account-chip-text">
            <strong>{account.user ? account.user.email : 'Войти'}</strong>
            <span>{account.user ? 'Прогресс в облаке' : 'Чтобы прогресс не потерялся'}</span>
          </span>
        </a>
        <button type="button" className="drawer-close" aria-label="Закрыть меню" onClick={onClose}>
          ×
        </button>
      </div>

      <ProgramCard />

      <ul className="drawer-links">
        <li>
          <a href="#/">Главная</a>
        </li>
        <li>
          <a href="#/review">
            Работа над ошибками
            {mistakes > 0 && <span className="count">{mistakes}</span>}
          </a>
        </li>
        <li>
          <a href="#/glossary">Словарь</a>
        </li>
        <li>
          <a href="#/data">Мои данные</a>
        </li>
        <li>
          <a href="#/account">Аккаунт</a>
        </li>
      </ul>

      <ThemeSwitch />

      <p className="drawer-label">Курсы</p>
      <ul className="drawer-links drawer-links-small">
        {courses.map((c) => (
          <li key={c.id}>
            <a href={`#/course/${c.id}`} style={{ '--acc': c.color }}>
              <span className="chip-dot" aria-hidden="true" />
              <span className="drawer-course">{c.title}</span>
              <span className="muted">
                {countDone(c.lessons, state)}/{c.lessons.length}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

// Программа целиком: цель, объём, общий прогресс и следующий урок.
function ProgramCard() {
  const { state } = useProgress()
  const done = countDone(allLessons, state)
  const next = findNextLesson(allLessons, state)

  return (
    <section className="hero-card program-card">
      <div className="tags">
        <span className="tag">{plural(courses.length, COURSES)}</span>
        <span className="tag">{plural(allLessons.length, LESSONS)}</span>
        <span className="tag">{plural(totalExercises, TASKS)}</span>
      </div>
      <h2 className="program-title">
        Фронтенд до <FireWord>junior</FireWord>
      </h2>
      <p className="program-text">
        В эру ИИ и вайбкодинга код пишется быстро. Цель — понимать, что в нём происходит, и уметь на это влиять.
      </p>
      <ProgressBar done={done} total={allLessons.length} label="Общий прогресс" />
      {next ? (
        <a className="btn btn-block program-btn" href={`#/lesson/${next.id}`}>
          <span>{done === 0 ? 'Начать' : 'Продолжить'}</span>
          <span className="btn-sub">
            {findCourse(next.courseId).short} · {next.title}
          </span>
        </a>
      ) : (
        <p className="hero-caption">Программа пройдена. Время оформлять кейс и идти на собеседования.</p>
      )}
    </section>
  )
}

const THEMES = [
  ['system', 'Авто'],
  ['light', 'Светлая'],
  ['dark', 'Тёмная'],
]

// Переключатель темы: сегменты, как в настройках iOS. «Авто» — как в системе.
function ThemeSwitch() {
  const [pref, setPref] = useState(getThemePref)
  useEffect(() => subscribeTheme(setPref), [])

  return (
    <div className="theme-switch">
      <p className="drawer-label" id="theme-label">
        Тема
      </p>
      <div className="segmented" role="radiogroup" aria-labelledby="theme-label">
        {THEMES.map(([value, label]) => (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={pref === value}
            className={pref === value ? 'is-active' : ''}
            onClick={() => setThemePref(value)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}

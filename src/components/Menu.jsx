import { useEffect, useRef, useState } from 'react'
import { allLessons, findCourse } from '../data/program.js'
import { TASKS, plural } from '../lib/plural.js'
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
      <button type="button" className="burger" aria-label="Открыть меню" aria-haspopup="dialog" onClick={open}>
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

      <NextLesson />

      <ul className="drawer-links">
        <li>
          <a href="#/">Главная</a>
        </li>
        <li>
          <a href="#/program">Программа</a>
        </li>
        <li>
          <a href="#/review">
            Работа над ошибками
            {mistakes > 0 && (
              <span className="count">
                {mistakes}
                <span className="sr-only"> {plural(mistakes, TASKS)} на повторение</span>
              </span>
            )}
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
    </nav>
  )
}

// Куда продолжать: следующий урок одной строкой. Обзор программы — на отдельном экране.
function NextLesson() {
  const { state } = useProgress()
  const done = countDone(allLessons, state)
  const next = findNextLesson(allLessons, state)

  if (!next) {
    return (
      <a className="menu-next" href="#/program">
        <span className="menu-next-label">Программа пройдена</span>
        <span className="menu-next-title">Время оформлять кейс и идти на собеседования</span>
      </a>
    )
  }

  const course = findCourse(next.courseId)
  const verb = done === 0 ? 'Начать' : 'Продолжить'
  return (
    <a className="menu-next" href={`#/lesson/${next.id}`}>
      <span className="menu-next-label">
        {verb} · {course.short}
        <span className="sr-only">: </span>
      </span>
      <span className="menu-next-title">{next.title}</span>
      <span className="menu-next-arrow" aria-hidden="true">
        →
      </span>
    </a>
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

  // Радиогруппа по правилам ARIA: Tab заходит на выбранный вариант, стрелки переключают.
  function onKeyDown(e) {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const i = (THEMES.findIndex(([v]) => v === pref) + step + THEMES.length) % THEMES.length
    setThemePref(THEMES[i][0])
    e.currentTarget.parentElement.children[i].focus()
  }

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
            tabIndex={pref === value ? 0 : -1}
            className={pref === value ? 'is-active' : ''}
            onClick={() => setThemePref(value)}
            onKeyDown={onKeyDown}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}

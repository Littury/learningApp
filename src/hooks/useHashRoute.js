import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { allLessons } from '../data/program.js'

// Маленький роутер на хэше: #/course/js, #/lesson/m1-why, #/data.
// Хэш не уходит на сервер, поэтому GitHub Pages не отдаст 404 при обновлении страницы.

function parse(hash) {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean)
  return { page: parts[0] ?? 'home', id: parts[1] }
}

const TABS = new Set(['course', 'module'])

// Уровень экрана: главная → раздел (курс, словарь, данные…) → урок.
function depth({ page }) {
  if (page === 'home' || page === 'program') return 0
  if (page === 'lesson') return 2
  return 1
}

const lessonIndex = (id) => allLessons.findIndex((l) => l.id === id)

// Куда едет экран: вглубь — новый заезжает справа, наверх — уезжает вправо.
// Между уроками — по порядку программы. Вкладки курсов не анимируем: у них своя плашка.
function direction(prev, next) {
  if (TABS.has(prev.page) && TABS.has(next.page)) return null
  if (prev.page === 'lesson' && next.page === 'lesson') {
    return lessonIndex(next.id) > lessonIndex(prev.id) ? 'forward' : 'back'
  }
  const d = depth(next) - depth(prev)
  if (d > 0) return 'forward'
  if (d < 0) return 'back'
  return 'fade'
}

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

export function useHashRoute() {
  const [route, setRoute] = useState(() => parse(window.location.hash))

  useEffect(() => {
    let prev = parse(window.location.hash)
    function onChange() {
      const next = parse(window.location.hash)
      const dir = direction(prev, next)
      const keepScroll = TABS.has(prev.page) && TABS.has(next.page)
      prev = next
      const update = () => {
        // Переключение вкладок курсов не прокручивает страницу наверх.
        if (!keepScroll) window.scrollTo(0, 0)
        setRoute(next)
      }
      if (!dir || !document.startViewTransition || reduceMotion.matches) {
        update()
        return
      }
      // View Transitions: браузер снимает старый экран, мы синхронно рисуем новый,
      // а CSS (::view-transition-*) анимирует переход в нужную сторону.
      document.documentElement.dataset.nav = dir
      const t = document.startViewTransition(() => flushSync(update))
      t.finished.finally(() => {
        if (document.documentElement.dataset.nav === dir) delete document.documentElement.dataset.nav
      })
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return route
}

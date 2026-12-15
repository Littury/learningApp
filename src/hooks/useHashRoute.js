import { useEffect, useState } from 'react'

// Маленький роутер на хэше: #/course/js, #/lesson/m1-why, #/data.
// Хэш не уходит на сервер, поэтому GitHub Pages не отдаст 404 при обновлении страницы.

function parse(hash) {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean)
  return { page: parts[0] ?? 'home', id: parts[1] }
}

const TABS = new Set(['home', 'course', 'module'])

export function useHashRoute() {
  const [route, setRoute] = useState(() => parse(window.location.hash))

  useEffect(() => {
    let prev = parse(window.location.hash)
    function onChange() {
      const next = parse(window.location.hash)
      // Переключение вкладок курсов не прокручивает страницу наверх.
      if (!(TABS.has(prev.page) && TABS.has(next.page))) window.scrollTo(0, 0)
      prev = next
      setRoute(next)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return route
}

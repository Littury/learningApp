import { useEffect, useState } from 'react'

// Маленький роутер на хэше: #/module/m1, #/lesson/m1-why, #/data.
// Хэш не уходит на сервер, поэтому GitHub Pages не отдаст 404 при обновлении страницы.

function parse(hash) {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean)
  return { page: parts[0] ?? 'home', id: parts[1] }
}

export function useHashRoute() {
  const [route, setRoute] = useState(() => parse(window.location.hash))

  useEffect(() => {
    function onChange() {
      setRoute(parse(window.location.hash))
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return route
}

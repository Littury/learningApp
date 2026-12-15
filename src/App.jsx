import { useHashRoute } from './hooks/useHashRoute.js'
import { Home } from './pages/Home.jsx'
import { ModulePage } from './pages/ModulePage.jsx'
import { LessonPage } from './pages/LessonPage.jsx'
import { DataPage } from './pages/DataPage.jsx'
import { ReviewPage } from './pages/ReviewPage.jsx'
import { AccountPage } from './pages/AccountPage.jsx'
import { NotFound } from './pages/NotFound.jsx'

export default function App() {
  const { page, id } = useHashRoute()

  switch (page) {
    case 'home':
      return <Home />
    case 'module':
      return <ModulePage key={id} id={id} />
    case 'lesson':
      return <LessonPage key={id} id={id} />
    case 'review':
      return <ReviewPage />
    case 'account':
      return <AccountPage />
    case 'data':
      return <DataPage />
    default:
      return <NotFound />
  }
}

import { useHashRoute } from './hooks/useHashRoute.js'
import { CoursesPage } from './pages/CoursesPage.jsx'
import { courseForModule } from './data/program.js'
import { LessonPage } from './pages/LessonPage.jsx'
import { DataPage } from './pages/DataPage.jsx'
import { ReviewPage } from './pages/ReviewPage.jsx'
import { AccountPage } from './pages/AccountPage.jsx'
import { GlossaryPage } from './pages/GlossaryPage.jsx'
import { ProgramPage } from './pages/ProgramPage.jsx'
import { NotFound } from './pages/NotFound.jsx'

export default function App() {
  const { page, id } = useHashRoute()

  switch (page) {
    case 'home':
    case 'course':
      return <CoursesPage id={id} />
    case 'module':
      // Старые ссылки на модули (до разделения на курсы).
      return <CoursesPage id={courseForModule(id)} />
    case 'lesson':
      return <LessonPage key={id} id={id} />
    case 'review':
      return <ReviewPage />
    case 'account':
      return <AccountPage />
    case 'program':
      return <ProgramPage />
    case 'glossary':
      return <GlossaryPage />
    case 'data':
      return <DataPage />
    default:
      return <NotFound />
  }
}

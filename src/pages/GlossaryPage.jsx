import { glossary } from '../data/glossary.js'
import { TermCard } from '../components/Term.jsx'
import { TopBar } from '../components/TopBar.jsx'
import { plural } from '../lib/plural.js'

const ids = Object.keys(glossary).sort((a, b) => glossary[a].term.localeCompare(glossary[b].term, 'ru'))

// Словарь: все термины с определениями и сносками, по алфавиту.
export function GlossaryPage() {
  return (
    <main className="page">
      <TopBar backHref="#/" backLabel="Главная" />
      <header className="page-head">
        <h1>Словарь</h1>
        <p className="lead">
          {plural(ids.length, ['термин', 'термина', 'терминов'])}. В уроках они подчёркнуты пунктиром —
          тап открывает определение.
        </p>
      </header>

      <nav className="glossary-index" aria-label="Термины">
        {ids.map((id) => (
          <a
            key={id}
            href={`#term-${id}`}
            onClick={(e) => {
              e.preventDefault()
              document.getElementById(`term-${id}`)?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            {glossary[id].term}
          </a>
        ))}
      </nav>

      <div className="glossary">
        {ids.map((id) => (
          <section key={id} id={`term-${id}`} className="card">
            <TermCard id={id} />
          </section>
        ))}
      </div>
    </main>
  )
}

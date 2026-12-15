import { CodeTask } from './CodeTask.jsx'
import { Exercise } from './Exercise.jsx'
import { Md } from './Md.jsx'
import { Walkthrough } from './Walkthrough.jsx'

// Этапы PRIMM (Sue Sentance, King's College London): сначала читаешь и предсказываешь
// чужой код, потом меняешь его и только потом пишешь свой. Плюс задачи на понимание.
export const STAGES = {
  predict: { title: 'Предскажи', hint: 'Не запуская код, реши, что он сделает' },
  run: { title: 'Запусти', hint: 'Проверь предсказание и поиграй с примером' },
  investigate: { title: 'Разберись', hint: 'Почему код работает именно так' },
  modify: { title: 'Измени', hint: 'Поменяй готовый код под новую задачу' },
  make: { title: 'Напиши сам', hint: 'С нуля, по условию и тестам' },
  challenge: { title: 'Задачи на понимание', hint: 'Баги, ревью и трассировка' },
}

// Подряд идущие шаги одного этапа — одна группа с заголовком.
function groupByStage(steps) {
  const groups = []
  for (const step of steps) {
    const last = groups.at(-1)
    if (last && last.stage === step.stage) last.steps.push(step)
    else groups.push({ stage: step.stage, steps: [step] })
  }
  return groups
}

export function LessonSteps({ lesson }) {
  const groups = groupByStage(lesson.steps)
  // Сквозная нумерация задач (теория и песочницы не нумеруются).
  const numbers = new Map()
  for (const s of lesson.steps) if (s.id && !['playground', 'text', 'walk'].includes(s.type)) numbers.set(s, numbers.size + 1)

  return (
    <div className="steps">
      {groups.map((g, gi) => {
        const stage = STAGES[g.stage]
        return (
          <section key={gi} className={`stage stage-${g.stage}`} aria-label={stage.title}>
            <header className="stage-head">
              <span className="stage-num" aria-hidden="true">
                {gi + 1}
              </span>
              <span>
                <h2 className="stage-title">{stage.title}</h2>
                <p className="stage-hint">{stage.hint}</p>
              </span>
            </header>
            {g.steps.map((step, si) => {
              if (step.type === 'text') return <Md key={si} className="card theory">{step.md}</Md>
              if (step.type === 'walk') return <Walkthrough key={si} code={step.code} steps={step.steps} />
              if (step.type === 'playground') {
                return (
                  <section key={si} className="card exercise-card">
                    <div className="exercise-head">
                      <span className="tag">Песочница</span>
                    </div>
                    <CodeTask exercise={{ ...step, starter: step.code }} draftKey={`${lesson.id}:${step.id ?? `pg${si}`}`} />
                  </section>
                )
              }
              const key = `${lesson.id}:${step.id}`
              // Вид задания в «Предскажи», «Измени» и т. п. уже назван в заголовке этапа — не повторяем.
              return <Exercise key={key} exKey={key} exercise={step} number={numbers.get(step)} showKind={g.stage === 'challenge'} />
            })}
          </section>
        )
      })}
    </div>
  )
}

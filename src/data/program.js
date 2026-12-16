// Вся программа: курсы по технологиям. Каждый курс лежит в своём файле
// (courses/*.js): разделы → уроки → практика. Здесь только сборка и поиск.
//
// Поля урока:
//   id        — уникальная строка, по ней хранится прогресс (не меняй после старта!)
//   title     — название
//   why       — зачем тема нужна: одна фраза про реальную задачу
//   theory    — вводная (необязательно): { short, term, goals }, см. courses/js.theory-1.js
//   article   — урок-статья (необязательно): { sections: [{ title, md }] }. Сначала тема целиком,
//               потом вопросы по ней в practice. md — мини-разметка, см. components/Md.jsx
//   learn     — ссылки на материалы: { title, url }
//   task      — практическое задание
//   inApp     — где это видно в коде самого приложения (необязательно)
//   steps     — урок по PRIMM (необязательно): теория и задачи вперемешку, см. ниже
//   practice  — упражнения на закрепление (форматы описаны ниже)
//
// Форматы практики (у задачи может быть id — тогда ключ прогресса по нему, а не по номеру):
//   concept — концептуальный вопрос (Peer Instruction, Eric Mazur, Гарвард;
//     в CS — UC San Diego, L. Porter и B. Simon).
//     { type: 'concept', q, code?, options: [{ t, ok?, why }] }
//   parsons — задача Парсонса (Parsons & Haden, 2006; Faded Parsons — Berkeley;
//     B. Ericson, University of Michigan).
//     { type: 'parsons', q, lines: [...верный порядок], traps?: [...лишние], code?: false, why? }
//
// Шаги урока (steps) — методика PRIMM (S. Sentance): Predict → Run → Investigate → Modify → Make.
// У каждого шага stage: predict | run | investigate | modify | make | challenge — по нему
// урок делится на этапы. У задач обязателен id (ключ прогресса).
//   text       — теория: { md } (мини-разметка, см. components/Md.jsx)
//   concept    — с run: true это «Предскажи»: после ответа код можно запустить и сверить
//   playground — песочница без оценки: { code, env?, html? }
//   code       — напиши по тестам: { task, starter, tests: [{ name, code }], solution, hint? }
//   bugfix     — почини баг: то же + symptom
//   trace      — трассировка: { q, code, columns, rows: [{ label, cells }] }
//   walk       — пошаговый разбор без оценки: { code, steps: [{ line, note, state, out? }] }
//   review     — ревью кода: { q, code, issues: [{ lines, title, why }], fine? }
//   env: 'js' (по умолчанию, Web Worker) или 'dom' (iframe с html). hard: true — «Сложная».

import web from './courses/web.js'
import git from './courses/git.js'
import html from './courses/html.js'
import css from './courses/css.js'
import js from './courses/js.js'
import react from './courses/react.js'
import pwa from './courses/pwa.js'
import ts from './courses/ts.js'
import career from './courses/career.js'
import jsSteps1 from './courses/js.steps-1.js'
import jsSteps2 from './courses/js.steps-2.js'
import jsSteps3 from './courses/js.steps-3.js'
import jsSteps4 from './courses/js.steps-4.js'
import jsTheory1 from './courses/js.theory-1.js'

// Шаги уроков по PRIMM лежат в отдельных файлах (они большие) и подмешиваются по id урока.
const steps = { ...jsSteps1, ...jsSteps2, ...jsSteps3, ...jsSteps4 }
// Вводная часть уроков нового формата: определение, сноска-аналогия, цели.
const theory = { ...jsTheory1 }

function withSteps(course) {
  return {
    ...course,
    sections: course.sections.map((s) => ({
      ...s,
      lessons: s.lessons.map((l) => ({
        ...l,
        ...(steps[l.id] && { steps: steps[l.id] }),
        ...(theory[l.id] && { theory: theory[l.id] }),
      })),
    })),
  }
}

// Порядок курсов = рекомендуемый порядок прохождения.
export const courses = [web, html, css, git, js, react, pwa, ts, career].map(withSteps).map((c, i) => ({
  ...c,
  num: i + 1,
  lessons: c.sections.flatMap((s) => s.lessons),
}))

// Плоский список всех уроков в порядке прохождения.
export const allLessons = courses.flatMap((c) => c.lessons.map((l) => ({ ...l, courseId: c.id })))

const byId = new Map(allLessons.map((l) => [l.id, l]))

export function findCourse(id) {
  return courses.find((c) => c.id === id)
}

export function findLesson(id) {
  return byId.get(id)
}

// Старые ссылки вида #/module/m3 ведут в курс, где теперь их первый урок.
export function courseForModule(moduleId) {
  const lesson = allLessons.find((l) => l.id.startsWith(`${moduleId}-`))
  return lesson ? lesson.courseId : null
}

// Упражнения урока с ключами для прогресса:
//   шаги урока (steps) — `${lessonId}:${step.id}`: id задаётся в данных и не меняется;
//   закрепление (practice) — `${lessonId}:${id}`, если у задачи есть id, иначе `${lessonId}:${номер}`:
//   поэтому у старых задач без id порядок не меняют, а новым дают id.
const GRADED = new Set(['concept', 'parsons', 'code', 'bugfix', 'trace', 'review'])

export function lessonExercises(lesson) {
  const steps = (lesson.steps ?? [])
    .filter((s) => GRADED.has(s.type))
    .map((s) => ({ key: `${lesson.id}:${s.id}`, exercise: s }))
  const practice = lesson.practice.map((exercise, i) => ({ key: `${lesson.id}:${exercise.id ?? i}`, exercise }))
  return [...steps, ...practice]
}

const exerciseByKey = new Map(
  allLessons.flatMap((l) => lessonExercises(l).map(({ key, exercise }) => [key, { lessonId: l.id, exercise }])),
)

// 'm4-vars:1' → { lessonId: 'm4-vars', exercise }
export function findExercise(key) {
  return exerciseByKey.get(key) ?? null
}

export const totalExercises = exerciseByKey.size

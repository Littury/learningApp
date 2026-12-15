// Вся программа: курсы по технологиям. Каждый курс лежит в своём файле
// (courses/*.js): разделы → уроки → практика. Здесь только сборка и поиск.
//
// Поля урока:
//   id        — уникальная строка, по ней хранится прогресс (не меняй после старта!)
//   title     — название
//   why       — «зачем знать, если можно спросить Claude»
//   learn     — ссылки на материалы: { title, url }
//   task      — практическое задание
//   inApp     — где это видно в коде самого приложения (необязательно)
//   practice  — упражнения с автопроверкой (форматы описаны ниже)
//
// Форматы практики:
//   concept — концептуальный вопрос (Peer Instruction, Eric Mazur, Гарвард;
//     в CS — UC San Diego, L. Porter и B. Simon).
//     { type: 'concept', q, code?, options: [{ t, ok?, why }] }
//   parsons — задача Парсонса (Parsons & Haden, 2006; Faded Parsons — Berkeley;
//     B. Ericson, University of Michigan).
//     { type: 'parsons', q, lines: [...верный порядок], traps?: [...лишние], code?: false, why? }

import web from './courses/web.js'
import git from './courses/git.js'
import html from './courses/html.js'
import css from './courses/css.js'
import js from './courses/js.js'
import react from './courses/react.js'
import pwa from './courses/pwa.js'
import ts from './courses/ts.js'
import career from './courses/career.js'

// Порядок курсов = рекомендуемый порядок прохождения.
export const courses = [web, git, html, css, js, react, pwa, ts, career].map((c, i) => ({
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

export function exercisesFor(lessonId) {
  return byId.get(lessonId)?.practice ?? []
}

// 'm4-vars:1' → { lessonId: 'm4-vars', exercise }
export function findExercise(key) {
  const i = key.lastIndexOf(':')
  const lessonId = key.slice(0, i)
  const exercise = exercisesFor(lessonId)[Number(key.slice(i + 1))]
  return exercise ? { lessonId, exercise } : null
}

export const totalExercises = allLessons.reduce((sum, l) => sum + l.practice.length, 0)

// Изометрические сценки для курсов. Рисуются в SVG из простых коробок,
// поэтому весят пару килобайт, работают офлайн и перекрашиваются темой:
// все цвета — CSS-переменные (см. .art в index.css), акцент курса — --acc.
//
// Координаты в «клетках»: x уходит вправо-вниз, y — влево-вниз, z — вверх.

const U = 13 // размер клетки в пикселях viewBox
const C = Math.cos(Math.PI / 6)
const S = 0.5
const OX = 160
const OY = 66

function p(x, y, z) {
  return [OX + (x - y) * C * U, OY + (x + y) * S * U - z * U]
}

function pts(list) {
  return list.map(([x, y, z]) => p(x, y, z).map((n) => n.toFixed(1)).join(',')).join(' ')
}

// Коробка: видны верх, левая грань (y = y + d) и правая (x = x + w).
// tone — набор из трёх оттенков: светлый верх, средняя левая, тёмная правая.
function Box({ x, y, z = 0, w, d, h, tone = 'paper', top, left, right }) {
  const z1 = z + h
  return (
    <g>
      <polygon className={`${tone}-l`} points={pts([[x, y + d, z1], [x + w, y + d, z1], [x + w, y + d, z], [x, y + d, z]])} />
      <polygon className={`${tone}-r`} points={pts([[x + w, y + d, z1], [x + w, y, z1], [x + w, y, z], [x + w, y + d, z]])} />
      <polygon className={`${tone}-t`} points={pts([[x, y, z1], [x + w, y, z1], [x + w, y + d, z1], [x, y + d, z1]])} />
      {top && <Face m={[C, S, -C, S]} o={p(x, y, z1)}>{top}</Face>}
      {left && <Face m={[C, S, 0, 1]} o={p(x, y + d, z1)}>{left}</Face>}
      {right && <Face m={[C, -S, 0, 1]} o={p(x + w, y + d, z1)}>{right}</Face>}
    </g>
  )
}

// Рисунок на грани: дети рисуются в плоских координатах клеток (u вправо, v вниз).
function Face({ m, o, children }) {
  const [a, b, c, d] = m
  return <g transform={`matrix(${a * U} ${b * U} ${c * U} ${d * U} ${o[0]} ${o[1]})`}>{children}</g>
}

// Полоска «строки текста» на грани.
function Bar({ x, y, w, h = 0.28, c = 'ink-l' }) {
  return <rect className={c} x={x} y={y} width={w} height={h} rx={h / 2} />
}

// Платформа-«остров», на которой стоит сценка.
function Base({ w = 11, d = 11 }) {
  return (
    <>
      <polygon className="shade" points={pts([[0.4, 0.4, -1.1], [w + 0.4, 0.4, -1.1], [w + 0.4, d + 0.4, -1.1], [0.4, d + 0.4, -1.1]])} />
      <Box x={0} y={0} z={-0.8} w={w} d={d} h={0.8} tone="base" />
    </>
  )
}

function Web() {
  return (
    <>
      <Base />
      {/* Сервер */}
      <Box x={6.6} y={0.8} w={3} d={3} h={6.2} tone="ink"
        left={<>
          {[0.8, 2.3, 3.8].map((v) => (
            <g key={v}>
              <rect className="ink-t" x={0.35} y={v} width={2.3} height={1.1} rx={0.15} />
              <circle className="green" cx={0.75} cy={v + 0.55} r={0.18} />
              <Bar x={1.2} y={v + 0.42} w={1.2} c="ink-l" />
            </g>
          ))}
        </>}
      />
      {/* Пакеты данных по пути от сервера к браузеру */}
      <Box x={7.4} y={5.2} w={0.9} d={0.9} h={0.9} tone="acc" />
      <Box x={6.6} y={7.4} w={0.9} d={0.9} h={0.9} tone="acc" />
      <Box x={7.9} y={8.6} w={0.9} d={0.9} h={0.9} tone="paper" />
      {/* Окно браузера */}
      <Box x={0.6} y={7.6} w={5.6} d={0.45} h={5.2} tone="paper"
        left={<>
          <rect className="acc-l" x={0} y={0} width={5.6} height={0.9} />
          {[0.45, 0.95, 1.45].map((u) => <circle key={u} className="paper-t" cx={u} cy={0.45} r={0.17} />)}
          <rect className="acc-t" x={0.5} y={1.5} width={4.6} height={1.6} rx={0.3} />
          <Bar x={0.5} y={3.5} w={3.6} c="paper-r" />
          <Bar x={0.5} y={4.05} w={2.6} c="paper-r" />
        </>}
      />
    </>
  )
}

function Git() {
  const rail = (x, y, w, d) => <Box x={x} y={y} w={w} d={d} h={0.25} tone="paper" />
  return (
    <>
      <Base />
      {/* Ветки — дорожки на полу */}
      {rail(2.4, 2.4, 0.5, 6.3)}
      {rail(2.4, 2.4, 5.8, 0.5)}
      {rail(7.7, 2.4, 0.5, 6.3)}
      {rail(0.6, 8.2, 9.6, 0.5)}
      {/* Коммиты фичи */}
      <Box x={4.5} y={1.9} w={1.5} d={1.5} h={1.5} tone="acc" />
      <Box x={2} y={4.3} w={1.3} d={1.3} h={1.3} tone="acc" />
      {/* Флажок-тег на слиянии */}
      <Box x={8.3} y={6.6} w={0.22} d={0.22} h={5} tone="ink" />
      <Box x={8.52} y={6.6} w={1.9} d={0.08} h={1.2} z={3.8} tone="pink" />
      {/* Коммиты main */}
      <Box x={7.2} y={7.7} w={1.5} d={1.5} h={1.5} tone="ink" />
      <Box x={4.4} y={7.75} w={1.4} d={1.4} h={1.4} tone="paper" />
      <Box x={1.8} y={7.75} w={1.4} d={1.4} h={1.4} tone="paper" />
    </>
  )
}

function Html() {
  return (
    <>
      <Base />
      {/* Страница-подложка */}
      <Box x={1} y={1} w={8} d={9} h={0.5} tone="paper" />
      {/* header */}
      <Box x={1.5} y={1.5} w={7} d={1.6} h={0.9} z={0.5} tone="acc" />
      {/* main: две статьи */}
      <Box x={1.5} y={3.6} w={4.6} d={4} h={1.6} z={0.5} tone="paper"
        top={<>
          <Bar x={0.5} y={0.6} w={3} c="paper-r" h={0.4} />
          <Bar x={0.5} y={1.4} w={3.4} c="paper-l" />
          <Bar x={0.5} y={2} w={2.6} c="paper-l" />
        </>}
      />
      <Box x={6.6} y={3.6} w={1.9} d={4} h={2.4} z={0.5} tone="paper" />
      {/* footer */}
      <Box x={1.5} y={8.1} w={7} d={1.4} h={0.7} z={0.5} tone="ink" />
      {/* Карточка с тегом */}
      <Box x={8.9} y={6.4} w={0.35} d={3.6} h={3.6} z={0.5} tone="pink"
        right={<text className="glyph" x={1.8} y={2.25} fontSize={1.5} textAnchor="middle">{'</>'}</text>}
      />
    </>
  )
}

function Css() {
  return (
    <>
      <Base />
      {/* Блочная модель ступенями: margin → border → padding → content */}
      <Box x={0.8} y={0.8} w={7.4} d={7.4} h={0.4} tone="soft" />
      <Box x={1.5} y={1.5} w={6} d={6} h={0.8} z={0.4} tone="ink" />
      <Box x={2.1} y={2.1} w={4.8} d={4.8} h={0.9} z={1.2} tone="acc" />
      <Box x={3.1} y={3.1} w={2.8} d={2.8} h={1.8} z={2.1} tone="paper"
        top={<><Bar x={0.4} y={0.7} w={2} c="paper-r" /><Bar x={0.4} y={1.3} w={1.4} c="paper-r" /></>}
      />
      {/* Веер образцов цвета */}
      <Box x={8.6} y={4.2} w={1.6} d={0.2} h={3.6} tone="pink" />
      <Box x={8.6} y={5.6} w={1.6} d={0.2} h={3.6} tone="yellow" />
      <Box x={8.6} y={7} w={1.6} d={0.2} h={3.6} tone="blue" />
    </>
  )
}

function Js() {
  return (
    <>
      <Base />
      {/* Консоль */}
      <Box x={0.8} y={4.6} w={6} d={0.45} h={5.6} tone="ink"
        left={<>
          <circle className="pink" cx={0.5} cy={0.5} r={0.18} />
          <circle className="yellow" cx={1} cy={0.5} r={0.18} />
          <circle className="green" cx={1.5} cy={0.5} r={0.18} />
          <text className="glyph-acc" x={0.45} y={2} fontSize={1.1}>{'{ }'}</text>
          <Bar x={0.5} y={2.7} w={3.6} c="acc-l" />
          <Bar x={1.1} y={3.35} w={2.8} c="paper-r" />
          <Bar x={1.1} y={4} w={3.4} c="blue-l" />
          <Bar x={0.5} y={4.65} w={1.6} c="paper-r" />
        </>}
      />
      {/* Массив кубиков */}
      <Box x={3} y={7.4} w={1.6} d={1.6} h={1.6} tone="acc" />
      <Box x={5} y={7.4} w={1.6} d={1.6} h={1.6} tone="acc" />
      <Box x={7} y={7.4} w={1.6} d={1.6} h={1.6} tone="paper" />
      <Box x={8.1} y={4.6} w={1.6} d={1.6} h={1.6} z={1.4} tone="acc" />
    </>
  )
}

function ReactScene() {
  return (
    <>
      <Base />
      {/* Провода дерева на полу */}
      <Box x={0} y={0} z={-0.02} w={11} d={11} h={0.02} tone="none"
        top={<path className="wire" d="M3.3 2.3 V6.9 M3.3 3.9 H7.8 V6.9 M3.3 6.9 H1.5 M3.3 6.9 H5" />}
      />
      {/* Корень */}
      <Box x={2} y={1} w={2.6} d={2.6} h={2.4} tone="acc"
        top={<>
          <ellipse className="ring-line" cx={1.3} cy={1.3} rx={1} ry={0.45} />
          <ellipse className="ring-line" cx={1.3} cy={1.3} rx={1} ry={0.45} transform="rotate(60 1.3 1.3)" />
          <ellipse className="ring-line" cx={1.3} cy={1.3} rx={1} ry={0.45} transform="rotate(-60 1.3 1.3)" />
        </>}
      />
      {/* Дети */}
      <Box x={6.9} y={6} w={1.9} d={1.9} h={1.6} tone="paper" />
      <Box x={0.6} y={6} w={1.8} d={1.8} h={1.2} tone="ink" />
      <Box x={2.4} y={8.3} w={1.8} d={1.8} h={1.2} tone="paper" />
      <Box x={4.1} y={6} w={1.8} d={1.8} h={1.2} tone="acc" />
    </>
  )
}

function Pwa() {
  return (
    <>
      <Base />
      {/* Кэш — стопка коробок */}
      <Box x={6.8} y={1.2} w={2.4} d={2.4} h={1.4} tone="green" />
      <Box x={6.8} y={1.2} w={2.4} d={2.4} h={1.4} z={1.4} tone="paper" />
      <Box x={7.2} y={1.6} w={1.6} d={1.6} h={1.2} z={2.8} tone="green" />
      {/* Телефон */}
      <Box x={2.4} y={5.2} w={3.6} d={0.5} h={6.6} tone="ink"
        left={<>
          <rect className="paper-t" x={0.3} y={0.4} width={3} height={5.8} rx={0.3} />
          {[0, 1].map((r) =>
            [0, 1, 2].map((c) => (
              <rect key={`${r}${c}`} className={(r + c) % 2 ? 'acc-l' : 'acc-t'} x={0.6 + c * 0.85} y={0.8 + r * 0.95} width={0.65} height={0.65} rx={0.16} />
            )),
          )}
          <rect className="paper-r" x={0.6} y={3.1} width={2.35} height={1.1} rx={0.2} />
          <Bar x={0.6} y={4.6} w={2} c="paper-r" />
          <Bar x={0.6} y={5.15} w={1.4} c="paper-r" />
        </>}
      />
      {/* Значок «скачано» */}
      <Box x={7.4} y={7} w={1.8} d={1.8} h={1.8} tone="acc"
        left={<path className="arrow" d="M0.9 0.35 V1.25 M0.55 0.9 L0.9 1.25 L1.25 0.9" />}
      />
    </>
  )
}

function Ts() {
  const row = (v, ok) => (
    <g key={v}>
      <rect className={ok ? 'green' : 'pink'} x={0.4} y={v} width={0.7} height={0.7} rx={0.18} />
      <Bar x={1.4} y={v + 0.21} w={ok ? 2.6 : 2} c="paper-r" />
    </g>
  )
  return (
    <>
      <Base />
      {/* Карточка-тип */}
      <Box x={1} y={1.6} w={3.6} d={3.6} h={3.6} tone="acc"
        left={<text className="glyph" x={1.8} y={2.55} fontSize={2} textAnchor="middle">T</text>}
        right={<text className="glyph" x={1.8} y={2.55} fontSize={1.5} textAnchor="middle">{':'}</text>}
      />
      {/* Отчёт тестов */}
      <Box x={6} y={5.4} w={4.4} d={0.4} h={4.8} tone="paper"
        left={<>{row(0.6, true)}{row(1.6, true)}{row(2.6, false)}{row(3.6, true)}</>}
      />
      <Box x={1.6} y={7.4} w={1.7} d={1.7} h={1.2} tone="ink" />
      <Box x={1.8} y={7.6} w={1.3} d={1.3} h={0.9} z={1.2} tone="green" />
    </>
  )
}

function Career() {
  return (
    <>
      <Base />
      {/* Лестница */}
      <Box x={3} y={0.8} w={4.6} d={2} h={4.4} tone="acc" />
      <Box x={3} y={2.8} w={4.6} d={2} h={3.3} tone="paper" />
      <Box x={3} y={4.8} w={4.6} d={2} h={2.2} tone="paper" />
      <Box x={3} y={6.8} w={4.6} d={2} h={1.1} tone="paper" />
      {/* Флаг на вершине */}
      <Box x={5.1} y={1.6} z={4.4} w={0.22} d={0.22} h={3} tone="ink" />
      <Box x={5.32} y={1.6} z={6.2} w={1.8} d={0.08} h={1.2} tone="pink" />
      {/* Портфель */}
      <Box x={8.2} y={7.4} w={2} d={1} h={1.5} tone="ink" />
      <Box x={8.8} y={7.75} z={1.5} w={0.8} d={0.3} h={0.3} tone="ink" />
    </>
  )
}

const SCENES = { web: Web, git: Git, html: Html, css: Css, js: Js, react: ReactScene, pwa: Pwa, ts: Ts, career: Career }

export function CourseArt({ scene, color, className = '' }) {
  const Scene = SCENES[scene]
  if (!Scene) return null
  return (
    <svg className={`art ${className}`} style={{ '--acc': color }} viewBox="0 0 320 228" aria-hidden="true" focusable="false">
      <Scene />
    </svg>
  )
}

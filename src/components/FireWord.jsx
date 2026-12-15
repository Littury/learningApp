// Слово с огнём: текст в наклоне, а за ним ряд языков пламени,
// которые растут от начала слова к концу — огонь «разгорается».
// При появлении языки загораются по очереди слева направо, потом слегка дрожат.
// Пламя — декорация, для скринридера остаётся только текст.

const FLAMES = 7
const H = 40 // высота области пламени в единицах viewBox

// Язык пламени: капля острым концом вверх, кончик чуть отклонён вправо — в такт наклону букв.
function flame(cx, w, h) {
  const b = H
  const tip = cx + w * 0.18
  return `M${cx - w / 2},${b} C${cx - w / 2},${b - h * 0.45} ${cx - w * 0.05},${b - h * 0.7} ${tip},${b - h} C${cx + w * 0.3},${b - h * 0.6} ${cx + w / 2},${b - h * 0.4} ${cx + w / 2},${b} Z`
}

// Языки широкие и заходят друг на друга: получается одно пламя с гребнем,
// который поднимается от начала слова к концу.
const tongues = Array.from({ length: FLAMES }, (_, i) => {
  const t = i / (FLAMES - 1) // 0 → 1 от начала слова к концу
  const cx = 8 + t * 84
  const h = 7 + t * t * 33 // нарастает всё быстрее к концу
  const w = 20 + t * 10
  return { i, outer: flame(cx, w, h), inner: flame(cx, w * 0.55, h * 0.55) }
})

export function FireWord({ children }) {
  return (
    <span className="fire-word">
      <svg className="fire-word-flames" viewBox={`0 0 100 ${H}`} preserveAspectRatio="none" aria-hidden="true">
        <defs>
          {/* Градиент в координатах всей области: у всех языков одинаковый низ, без полос на стыках. */}
          <linearGradient id="fire-outer" gradientUnits="userSpaceOnUse" x1="0" y1={H} x2="0" y2="0">
            <stop offset="0" stopColor="#ff453a" />
            <stop offset="0.55" stopColor="#ff8a1f" />
            <stop offset="1" stopColor="#ffc53d" />
          </linearGradient>
        </defs>
        {/* Сначала все внешние языки, потом все сердцевины — иначе сердцевины режутся краями соседей. */}
        {['outer', 'inner'].map((layer) =>
          tongues.map((f) => (
            <path
              key={`${layer}${f.i}`}
              className="fire-tongue"
              style={{ '--i': f.i }}
              d={f[layer]}
              fill={layer === 'outer' ? 'url(#fire-outer)' : '#ffd862'}
            />
          )),
        )}
      </svg>
      <span className="fire-word-text">{children}</span>
    </span>
  )
}

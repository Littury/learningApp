// Цвет курса для интерфейса: активный чип, прогресс, метки урока.
// Сам цвет курса (как на иллюстрации) бывает светлым — жёлтый JS, зелёный PWA.
// Поэтому считаем производные так, чтобы текст и полоски читались (WCAG):
//   --acc-fill  заливка под текст: цвет курса или чуть темнее;
//   --acc-ink   текст на заливке: белый или тёмный, что контрастнее (от 4.5:1);
//   --acc-text  текст цвета курса на белой карточке (от 4.5:1), --acc-text-dark — на тёмной;
//   --acc-bar   полоска прогресса на светлом фоне;
//   --acc-bar-dark  то же на тёмной поверхности.
// Полоска должна отличаться от трека не меньше чем на 3:1, а трек сам чуть темнее
// карточки, поэтому к белому и к тёмной поверхности берём запас: 4.4:1 и 5.2:1.

const WHITE = [255, 255, 255]
const INK = [17, 26, 46] // --ink светлой темы
const DARK_SURFACE = [21, 28, 49] // --surface тёмной темы

const toRgb = (hex) => {
  const h = hex.replace('#', '')
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16))
}
const toHex = (rgb) => '#' + rgb.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')

function luminance(rgb) {
  const [r, g, b] = rgb.map((v) => {
    const c = v / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

// Смешиваем с target по шагу 4%, пока не наберём нужный контраст с against.
function shift(rgb, target, against, min) {
  let c = rgb
  for (let t = 0; t <= 1 && contrast(c, against) < min; t += 0.04) {
    c = rgb.map((v, i) => v + (target[i] - v) * t)
  }
  return c
}

const cache = new Map()

export function accentStyle(hex) {
  if (!hex) return undefined
  if (cache.has(hex)) return cache.get(hex)
  const rgb = toRgb(hex)
  let fill = rgb
  let ink = WHITE
  if (contrast(rgb, WHITE) < 4.5) {
    if (contrast(rgb, INK) >= 4.5) ink = INK
    else fill = shift(rgb, [0, 0, 0], WHITE, 4.5)
  }
  const style = {
    '--acc': hex,
    '--acc-fill': toHex(fill),
    '--acc-ink': toHex(ink),
    '--acc-text': toHex(shift(rgb, [0, 0, 0], WHITE, 4.5)),
    '--acc-text-dark': toHex(shift(rgb, WHITE, DARK_SURFACE, 4.5)),
    '--acc-bar': toHex(shift(rgb, [0, 0, 0], WHITE, 4.4)),
    '--acc-bar-dark': toHex(shift(rgb, WHITE, DARK_SURFACE, 5.2)),
  }
  cache.set(hex, style)
  return style
}

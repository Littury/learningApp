# Option
Вариант ответа в вопросе `concept`: карточка-строка с радиокнопкой, после проверки — статус и пояснение.

| Состояние | Класс | Рамка | Фон | Индикатор |
|---|---|---|---|---|
| По умолчанию | — | нет | `surface-2` | пустой кружок, рамка `muted` |
| Выбран | `is-selected` | 2px `accent` | `accent-soft` | точка `accent` |
| Верно | `is-right` | 2px `green` | `green-soft` | ✓ на `green-fill` |
| Неверно | `is-wrong` | 2px `pink` | `surface-2` | ✕ на `pink-fill` |
| В разборе | `is-static` | нет | `surface-2` | курсор обычный |

- Внутри: `.option-text` (body-medium; `.is-code` — моно), `.option-why` — пояснение `muted`, 0.92rem.
- Неверный текст **не зачёркиваем**: его нужно дочитать вместе с `why`.
- Радиус `radius-m`, padding `14px 16px`, между вариантами 8px.
- Внутри настоящий `<input type="radio">` (скрыт `appearance: none`) — фокус-кольцо 2px `accent`.
- Зелёная рамка в светлой теме — 2.8:1 к `surface`: смысл дублируют ✓ и фон.

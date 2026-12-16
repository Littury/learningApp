# Progress
Прогресс: полоска, кольцо и чек урока.

- **Полоска** `.progress`: трек `size-track` (6px) цвета `line`, заливка `accent`; внутри курса — `--acc-bar` (светлая) / `--acc-bar-dark` (тёмная) — цвет курса, затемнённый до 4.4:1 к белому и 5.2:1 к тёмной поверхности, чтобы отличаться от трека. Счётчик — `caption`, `tabular-nums`. Ширина анимируется 0.3s.
- На карточке курса трек — `ink` 8%; в hero — `hero-track`.
- **Кольцо** `.ring`: 64px, `conic-gradient(accent p%, surface-2)`; 100% — `.is-complete`, заливка `accent-fill`, белая галочка.
- **Чек урока** `.check`: `size-check` (28px), рамка 2px `line`, номер урока; пройден — `.is-done` заливка `accent-fill` (в курсе `--acc-fill`) и ✓.

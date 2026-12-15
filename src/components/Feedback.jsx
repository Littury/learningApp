// Итог проверки ответа — одинаковый во всех типах заданий.
//
// Как принято в обучающих продуктах и рекомендациях NN/g по ошибкам:
// - вердикт не только цветом: иконка + короткий заголовок («Верно», «Не совсем»);
// - цветом выделены только иконка, заголовок и фон, а пояснение — обычным цветом текста,
//   чтобы его было легко читать;
// - пояснение про конкретный ответ человека, а действие («Попробовать ещё») — внутри блока.
//
// tone: 'right' | 'wrong' | 'info'
const ICONS = {
  right: (
    <path d="M5 10.5 8.5 14 15 6.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  ),
  wrong: (
    <path d="M6.5 6.5 13.5 13.5M13.5 6.5 6.5 13.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
  ),
  info: (
    <>
      <path d="M10 9v5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="10" cy="6" r="1.4" fill="currentColor" />
    </>
  ),
}

export function StatusIcon({ tone, className = '' }) {
  return (
    <span className={`status-icon is-${tone} ${className}`} aria-hidden="true">
      <svg viewBox="0 0 20 20" width="14" height="14">
        {ICONS[tone]}
      </svg>
    </span>
  )
}

export function Feedback({ tone, title, children, action }) {
  return (
    <div className={`feedback-panel is-${tone}`} role="status">
      <StatusIcon tone={tone} />
      <div className="feedback-body">
        <p className="feedback-title">{title}</p>
        {children && <div className="feedback-text">{children}</div>}
        {action && <div className="feedback-action">{action}</div>}
      </div>
    </div>
  )
}

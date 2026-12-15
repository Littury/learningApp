import { useRef, useState } from 'react'
import { runCode } from '../lib/runner.js'
import { Console } from './Console.jsx'

// «Запусти»: выполнить код из вопроса и сверить с тем, что предсказал.
export function RunBlock({ code, env = 'js', html = '', wait, setup }) {
  const [run, setRun] = useState(null)
  const host = useRef(null)

  async function go() {
    setRun({ logs: [], results: [], error: null, running: true })
    const out = await runCode({ code, env, html, host: host.current, wait, setup }, (logs) => setRun((r) => ({ ...r, logs })))
    setRun({ ...out, running: false })
  }

  return (
    <div className="run-block">
      <button type="button" className="btn btn-secondary btn-small" disabled={run?.running} onClick={go}>
        ▶ Запустить и сверить
      </button>
      {env === 'dom' && <div ref={host} className="sandbox-host" />}
      <Console run={run} />
    </div>
  )
}

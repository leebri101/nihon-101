import { useEffect, useState } from 'react'
import { toYen } from '../lib/currency'

export default function Trip() {
  const [pounds, setPounds] = useState(100)
  const [result, setResult] = useState('Loading rate…')

  useEffect(() => {
    let current = true
    toYen(pounds)
      .then((r) => current && setResult(`¥${Math.round(r.yen).toLocaleString()} (rate of ${r.date})`))
      .catch((e: Error) => current && setResult(e.message))
    return () => { current = false }
  }, [pounds])

  return (
    <>
      <h1>Trip tools</h1>
      <label>£ <input type="number" min="0" value={pounds} onChange={(e) => setPounds(Number(e.target.value))} /></label>
      <p>{result}</p>
      {/* TODO: entry checklist, stays, car hire, local rules */}
    </>
  )
}

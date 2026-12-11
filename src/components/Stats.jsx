import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'
import { stats } from '../data.js'

function CountUp({ to, prefix = '', suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const reduce = useReducedMotion()
  const [v, setV] = useState(reduce ? to : 0)
  useEffect(() => {
    if (!inView || reduce) return
    const c = animate(0, to, { duration: to > 10 ? 1.8 : 1, ease: [0.16, 1, 0.3, 1], onUpdate: (x) => setV(Math.round(x)) })
    return () => c.stop()
  }, [inView, reduce, to])
  return <b ref={ref}>{prefix}{v.toLocaleString('en-IN')}{suffix}</b>
}

export default function Stats() {
  return (
    <section className="stats" aria-label="Quick facts">
      {stats.map((s) => (
        <div key={s.label}>
          {s.text ? <b>{s.text}</b> : <CountUp to={s.value} prefix={s.prefix} suffix={s.suffix} />}
          <span>{s.label}</span>
        </div>
      ))}
    </section>
  )
}

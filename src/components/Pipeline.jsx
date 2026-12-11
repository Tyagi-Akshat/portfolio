import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { pipeline } from '../data.js'

const STEP_MS = 1100
const logs = [
  'A user asks a question about the company.',
  'Input guardrails check it is safe and on-topic.',
  'Top matching chunks come back from PostgreSQL vectors.',
  'Llama on Groq writes an answer from those chunks.',
  'The answer is checked against the sources for hallucinations.',
  'Ragas scores retrieval and answer quality for tuning.',
]

// Measures its own width so the diagram is horizontal on wide screens, vertical on narrow ones.
function useWidth(ref) {
  const [w, setW] = useState(0)
  useLayoutEffect(() => {
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width))
    ro.observe(ref.current)
    return () => ro.disconnect()
  }, [ref])
  return w
}

export default function Pipeline() {
  const box = useRef(null)
  const W = useWidth(box)
  const inView = useInView(box, { margin: '-10% 0px' })
  const reduce = useReducedMotion()
  const [step, setStep] = useState(reduce ? pipeline.length - 1 : 0)
  const [run, setRun] = useState(0)

  useEffect(() => {
    if (reduce || !inView) return
    const t = setInterval(() => setStep((s) => (s + 1) % (pipeline.length + 1)), STEP_MS)
    return () => clearInterval(t)
  }, [inView, reduce, run])

  const n = pipeline.length
  const narrow = W < 880
  const H = narrow ? 470 : 160
  const bw = narrow ? Math.min(W - 24, 280) : Math.min(156, W / n - 16)
  const bh = 58
  const pos = pipeline.map((_, i) =>
    narrow ? [W / 2, 34 + i * ((H - 68) / (n - 1))] : [(W / n) * (i + 0.5), H / 2],
  )
  const d = W ? 'M' + pos.map((p) => p.join(' ')).join(' L') : ''
  const cur = Math.min(step, n - 1)
  const done = step >= n

  return (
    <>
      <div className="strip-head">
        <p>
          <b>The RAG backend I built at Divya Laxmi.</b> Watch a question travel through guardrails, retrieval,
          generation and evaluation.
        </p>
        <button className="replay" type="button" onClick={() => { setStep(0); setRun((r) => r + 1) }}>
          Replay
        </button>
      </div>
      <div className="pipe" ref={box} style={{ height: H }}>
        {W > 0 && (
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={'Pipeline: ' + pipeline.map((p) => p.title).join(', ')}>
            <path d={d} fill="none" stroke="var(--line)" strokeWidth="3" />
            <motion.path
              key={'p' + run + narrow}
              d={d}
              fill="none"
              stroke="var(--or)"
              strokeWidth="3"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: done ? 1 : cur / (n - 1) }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
            />
            {pos.map(([x, y], i) => {
              const lit = i <= cur || done
              const now = i === cur && !done
              return (
                <motion.g
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0, scale: now ? 1.06 : 1 }}
                  transition={{ delay: i * 0.08, type: 'spring', stiffness: 300, damping: 22 }}
                  style={{ originX: `${x}px`, originY: `${y}px` }}
                >
                  <rect x={x - bw / 2} y={y - bh / 2 + 4} width={bw} height={bh} rx="14" fill="var(--line)" />
                  <motion.rect
                    x={x - bw / 2}
                    y={y - bh / 2}
                    width={bw}
                    height={bh}
                    rx="14"
                    animate={{ fill: lit ? 'var(--sky)' : 'var(--panel)', stroke: now ? 'var(--or)' : 'var(--line)' }}
                    strokeWidth={now ? 2.5 : 1.5}
                    transition={{ duration: 0.35 }}
                  />
                  <text x={x} y={y - 3} textAnchor="middle" fontSize={bw < 130 ? 13 : 14.5} fontWeight="600" fill="currentColor">
                    {pipeline[i].title}
                  </text>
                  <text x={x} y={y + 15} textAnchor="middle" fontSize="12.5" fill="currentColor" opacity=".7">
                    {pipeline[i].sub}
                  </text>
                </motion.g>
              )
            })}
            {!reduce && !done && (
              <motion.circle
                r="8"
                fill="var(--or)"
                initial={false}
                animate={{ cx: pos[cur][0] + (narrow ? bw / 2 + 4 : 0), cy: pos[cur][1] - (narrow ? 0 : bh / 2 + 4) }}
                transition={{ type: 'spring', stiffness: 120, damping: 16 }}
              />
            )}
          </svg>
        )}
      </div>
      <p className="log" aria-live="polite">
        {done ? <><b>Done.</b> Answer delivered, grounded and scored.</> : <><b>Step {cur + 1}.</b> {logs[cur]}</>}
      </p>
    </>
  )
}

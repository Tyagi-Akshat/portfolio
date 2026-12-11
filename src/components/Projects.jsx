import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { projects } from '../data.js'
import Reveal from './Reveal.jsx'

function Card({ p, i }) {
  const [open, setOpen] = useState(false)
  const id = `details-${i}`

  // a soft glow that follows the pointer over the card
  const glow = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--gx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--gy', `${e.clientY - r.top}px`)
  }

  return (
    <motion.article
      className="card"
      onPointerMove={glow}
      initial={{ opacity: 0, y: 50, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      layout
    >
      <div
        className="card-glow"
        style={{ background: 'radial-gradient(420px circle at var(--gx) var(--gy), color-mix(in srgb, var(--sky) 22%, transparent), transparent 70%)' }}
      />
      <div className="card-top">
        <div>
          <h3>{p.title}</h3>
          <div className="meta">{p.when}</div>
          <p className="sum">{p.summary}</p>
          <ul className="chips">
            {p.stack.map((s, k) => (
              <motion.li
                key={s}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.25 + k * 0.05 }}
              >
                {s}
              </motion.li>
            ))}
          </ul>
        </div>
        <div className="nums">
          {p.numbers.map(([b, s]) => (
            <div key={s}><b>{b}</b><span>{s}</span></div>
          ))}
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            className="details"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className="pts">
              {p.points.map((pt, k) => (
                <motion.li key={pt} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + k * 0.07 }}>
                  {pt}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="card-actions">
        <motion.button className="more" type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} whileTap={{ scale: 0.96 }}>
          {open ? 'Hide details' : 'How I built it'}
          <motion.svg viewBox="0 0 14 14" animate={{ rotate: open ? 180 : 0 }} aria-hidden="true">
            <path d="M2 5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </motion.svg>
        </motion.button>
        <a className="gh" href={p.github} target="_blank" rel="noreferrer">View code on GitHub</a>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section className="band tint" id="projects">
      <div className="wrap">
        <Reveal as="h2">Things I’ve built</Reveal>
        <Reveal as="p" className="lede" delay={0.1}>
          Three projects from 2026, each built around one hard problem: keeping AI output reliable, structured and useful.
        </Reveal>
        <div className="projects">
          {projects.map((p, i) => <Card key={p.title} p={p} i={i} />)}
        </div>
      </div>
    </section>
  )
}

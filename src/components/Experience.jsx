import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { experience } from '../data.js'
import Reveal from './Reveal.jsx'

export default function Experience() {
  const ref = useRef(null)
  // the orange rail fills in as you scroll through the timeline
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 24 })

  return (
    <section className="band" id="work">
      <div className="wrap">
        <Reveal as="h2">Where I’ve worked and studied</Reveal>
        <div className="tl" ref={ref}>
          <div className="tl-rail" />
          <motion.div className="tl-fill" style={{ scaleY: fill }} />
          {experience.map((e, i) => (
            <Reveal className="tl-item" key={e.org} delay={i * 0.05}>
              <motion.span
                className="tl-dot"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: '-30% 0px' }}
                transition={{ type: 'spring', stiffness: 400, damping: 15 }}
              />
              <div className="when">
                <b>{e.org}</b>
                {e.when}, {e.where}
              </div>
              <div>
                <h3>{e.role}</h3>
                <ul className="pts">
                  {e.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

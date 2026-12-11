import { useState } from 'react'
import { motion, AnimatePresence, LayoutGroup } from 'motion/react'
import { skills } from '../data.js'
import Reveal from './Reveal.jsx'

const ALL = 'All'
const groups = [ALL, ...Object.keys(skills)]

export default function Skills() {
  const [group, setGroup] = useState(ALL)
  const list =
    group === ALL
      ? Object.entries(skills).flatMap(([g, xs]) => xs.map((x) => [x, g]))
      : skills[group].map((x) => [x, group])

  return (
    <section className="band" id="skills">
      <div className="wrap">
        <Reveal as="h2">What I work with</Reveal>
        <Reveal as="p" className="lede" delay={0.1}>Pick a group to filter.</Reveal>
        <LayoutGroup>
          <div className="filters" role="group" aria-label="Skill groups">
            {groups.map((g) => (
              <button key={g} type="button" className={`filter ${g === group ? 'on' : ''}`} aria-pressed={g === group} onClick={() => setGroup(g)}>
                {g === group && <motion.span layoutId="skill-pill" className="pill" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                <span>{g}</span>
              </button>
            ))}
          </div>
          <motion.div className="cloud" layout>
            <AnimatePresence mode="popLayout">
              {list.map(([s, g], i) => (
                <motion.span
                  className="skill"
                  key={g + s}
                  layout
                  initial={{ opacity: 0, scale: 0.6, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 26, delay: i * 0.015 }}
                  whileHover={{ y: -3 }}
                >
                  {s}
                  {group === ALL && <small>{g}</small>}
                </motion.span>
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>
      </div>
    </section>
  )
}

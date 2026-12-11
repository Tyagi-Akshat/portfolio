import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring } from 'motion/react'
import { profile } from '../data.js'
import Pipeline from './Pipeline.jsx'
import photo from '../assets/akshat.jpg'

const ease = [0.22, 1, 0.36, 1]

function Name({ text }) {
  let k = 0
  return (
    <h1 aria-label={text}>
      {text.split(' ').map((word) => (
        <span className="word" key={word} aria-hidden="true">
          {word.split('').map((ch) => (
            <motion.span
              className="ch"
              key={k}
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, delay: 0.15 + k++ * 0.035, ease }}
            >
              {ch}
            </motion.span>
          ))}
        </span>
      ))}
    </h1>
  )
}

function Rotator({ words }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % words.length), 2400)
    return () => clearInterval(t)
  }, [words.length])
  return (
    <span className="rot">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={words[i]}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.5, ease }}
        >
          <u>{words[i]}</u>
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

export default function Hero() {
  // soft light that follows the pointer across the hero
  const mx = useMotionValue(-1000)
  const my = useMotionValue(-1000)
  const x = useSpring(mx, { stiffness: 80, damping: 20 })
  const y = useSpring(my, { stiffness: 80, damping: 20 })
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set(e.clientX - r.left - 320)
    my.set(e.clientY - r.top - 320)
  }

  const up = (d) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay: d, ease },
  })

  return (
    <header className="band hero" id="top" onPointerMove={move}>
      <div className="grid-bg" />
      <motion.div className="spot" style={{ x, y }} />
      <div className="wrap">
        <div className="hero-top">
          <div className="hero-text">
            <motion.div className="status" {...up(0.05)}>
              <span className="dot" /> Open to SDE and backend/AI roles
            </motion.div>
            <Name text={profile.name} />
            <motion.p className="role" {...up(0.6)}>
              {profile.role} building <Rotator words={profile.building} />
            </motion.p>
            <motion.p className="intro" {...up(0.75)}>{profile.intro}</motion.p>
            <motion.div className="cta" {...up(0.9)}>
              <motion.a className="btn solid" href="#projects" whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>See my projects</motion.a>
              <motion.a className="btn" href={profile.links.GitHub} target="_blank" rel="noreferrer" whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>GitHub</motion.a>
              <motion.a className="btn" href={profile.links.LinkedIn} target="_blank" rel="noreferrer" whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>LinkedIn</motion.a>
            </motion.div>
          </div>
          <motion.figure
            className="photo"
            initial={{ opacity: 0, scale: 0.85, rotate: -10, y: 30 }}
            animate={{ opacity: 1, scale: 1, rotate: -3, y: 0 }}
            transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.35 }}
            whileHover={{ rotate: 0, scale: 1.03 }}
          >
            <img src={photo} alt="Akshat Tyagi smiling in front of mountains" width="347" height="302" />
            <motion.figcaption
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.1, type: 'spring', stiffness: 200, damping: 18 }}
            >
              B.Tech ’27, LNMIIT Jaipur
            </motion.figcaption>
          </motion.figure>
        </div>
        <motion.div
          className="strip"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1, ease }}
        >
          <Pipeline />
        </motion.div>
      </div>
    </header>
  )
}

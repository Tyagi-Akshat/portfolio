import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { profile, beyond } from '../data.js'
import Reveal from './Reveal.jsx'

export function Beyond() {
  return (
    <section className="band tint">
      <div className="wrap">
        <Reveal as="h2">Off the keyboard</Reveal>
        <div className="trio">
          {beyond.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.1} whileHover={{ y: -4 }}>
              <h3>{b.title}</h3>
              <div className="when">{b.where}, {b.when}</div>
              <p>{b.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Contact() {
  const [toast, setToast] = useState('')
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setToast('Email copied')
    } catch {
      setToast('Select the address to copy it')
    }
    setTimeout(() => setToast(''), 2200)
  }

  return (
    <>
      <section className="band contact" id="contact">
        <div className="wrap">
          <Reveal as="h2">Let’s build something.</Reveal>
          <Reveal as="p" className="lede" delay={0.1}>
            I’m looking for SDE and backend/AI engineering roles. Email is the fastest way to reach me.
          </Reveal>
          <Reveal className="mail" delay={0.2}>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <motion.button className="btn" type="button" onClick={copy} whileTap={{ scale: 0.95 }}>Copy email</motion.button>
          </Reveal>
          <div className="elsewhere">
            {Object.entries(profile.links).map(([name, url], i) => (
              <motion.a
                key={name}
                href={url}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.25 + i * 0.06 }}
                whileHover={{ y: -3 }}
              >
                {name}
              </motion.a>
            ))}
          </div>
        </div>
      </section>
      <footer>
        <span>© {new Date().getFullYear()} Akshat Tyagi</span>
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to top</button>
      </footer>
      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast"
            role="status"
            initial={{ opacity: 0, y: 20, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 20, x: '-50%' }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

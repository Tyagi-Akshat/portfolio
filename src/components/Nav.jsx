import { useEffect, useState } from 'react'
import { motion, useScroll, useMotionValueEvent } from 'motion/react'

const items = [
  ['work', 'Experience'],
  ['projects', 'Projects'],
  ['skills', 'Skills'],
  ['contact', 'Contact'],
]

export default function Nav() {
  const [active, setActive] = useState('')
  const [solid, setSolid] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (y) => {
    const hero = document.getElementById('top')
    setSolid(y > (hero ? hero.offsetHeight - 70 : 400))
  })

  // highlight the section currently in the middle of the screen
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ;['top', ...items.map((i) => i[0])].forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  return (
    <nav className={`nav ${solid ? 'solid' : ''}`} aria-label="Main">
      <div className="wrap">
        <a className="logo" href="#top">
          <i>AT</i>
          <b>Akshat Tyagi</b>
        </a>
        <ul>
          {items.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={active === id ? 'true' : undefined}>
                {active === id && (
                  <motion.span layoutId="nav-pill" className="pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                )}
                <span>{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

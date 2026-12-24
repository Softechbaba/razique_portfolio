import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion'
import { Sun, Moon, Menu } from './Icons'

export const links = [
  ['about', 'About'],
  ['research', 'Research'],
  ['teaching', 'Teaching'],
  ['journey', 'Journey'],
  ['conferences', 'Conferences'],
  ['contact', 'Contact'],
]

export default function Nav({ theme, toggleTheme, scrollTo }) {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    links.forEach(([id]) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => {
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [])

  const go = (e, id) => {
    e.preventDefault()
    setOpen(false)
    scrollTo('#' + id)
  }

  return (
    <>
      <motion.nav
        className={`nav${scrolled ? ' scrolled' : ''}`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="container nav-inner">
          <a href="#top" className="brand" onClick={(e) => go(e, 'top')}>
            <span className="brand-mark">DRA</span>
            <span>Dr. Razique Anwar</span>
          </a>
          <ul className="nav-links">
            {links.map(([id, label]) => (
              <li key={id}>
                <a href={'#' + id} onClick={(e) => go(e, id)} className={active === id ? 'active' : ''}>
                  {active === id && <motion.span layoutId="navpill" className="nav-pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <div className="nav-right">
            <button className="icon-btn" onClick={toggleTheme} aria-label="Switch colour theme">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                  transition={{ duration: 0.3 }}
                  style={{ display: 'grid' }}
                >
                  {theme === 'dark' ? <Sun /> : <Moon />}
                </motion.span>
              </AnimatePresence>
            </button>
            <button className="icon-btn menu-btn" onClick={() => setOpen((o) => !o)} aria-label="Menu">
              <Menu open={open} />
            </button>
          </div>
        </div>
        <motion.div className="progress" style={{ scaleX }} />
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ clipPath: 'circle(0% at 100% 0%)' }}
            animate={{ clipPath: 'circle(150% at 100% 0%)' }}
            exit={{ clipPath: 'circle(0% at 100% 0%)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            {links.map(([id, label], i) => (
              <motion.a
                key={id}
                href={'#' + id}
                onClick={(e) => go(e, id)}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 + i * 0.06 }}
              >
                <span>0{i + 1}</span>
                {label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

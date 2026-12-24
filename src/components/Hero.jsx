import { useEffect } from 'react'
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion'
import HeroCanvas from './HeroCanvas'
import Magnetic from './Magnetic'
import { Arrow, Download } from './Icons'
import { profile } from '../data'

const ease = [0.22, 1, 0.36, 1]

function Chars({ text, delay, className = '' }) {
  return (
    <span className="line">
      {[...text].map((ch, i) => (
        <motion.span
          key={i}
          className={`char ${className}`}
          initial={{ y: '115%', rotate: 8 }}
          animate={{ y: 0, rotate: 0 }}
          transition={{ duration: 1.1, delay: delay + i * 0.035, ease }}
        >
          {ch === ' ' ? ' ' : ch}
        </motion.span>
      ))}
    </span>
  )
}

export default function Hero({ scrollTo }) {
  const { scrollY } = useScroll()
  const yText = useTransform(scrollY, [0, 800], [0, 160])
  const yImg = useTransform(scrollY, [0, 800], [0, -80])
  const fade = useTransform(scrollY, [0, 600], [1, 0])

  // portrait tilts toward the pointer
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 18 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 18 })
  useEffect(() => {
    const move = (e) => {
      mx.set(e.clientX / window.innerWidth - 0.5)
      my.set(e.clientY / window.innerHeight - 0.5)
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [mx, my])

  return (
    <section className="hero" id="top">
      <HeroCanvas />
      <div className="hero-glow" />
      <div className="container hero-grid">
        <motion.div style={{ y: yText, opacity: fade }}>
          <motion.a className="hero-kicker" href={profile.ksom} target="_blank" rel="noreferrer" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3, ease }}>
            <span className="live-dot" />
            {profile.title} · KIIT School of Management
          </motion.a>
          <h1>
            <span className="line">
              <motion.span className="dr" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: '0.4em' }} transition={{ duration: 1, delay: 0.4, ease }}>
                Dr.
              </motion.span>
              {[...'Razique'].map((ch, i) => (
                <motion.span key={i} className="char" initial={{ y: '115%', rotate: 8 }} animate={{ y: 0, rotate: 0 }} transition={{ duration: 1.1, delay: 0.45 + i * 0.035, ease }}>
                  {ch}
                </motion.span>
              ))}
            </span>
            <Chars text="Anwar" delay={0.7} className="italic" />
          </h1>
          <motion.p className="hero-sub" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.1, ease }}>
            Assistant Professor (Economics) at <strong>KIIT School of Management</strong>.
          </motion.p>
          <motion.div className="hero-cta" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.3, ease }}>
            <Magnetic>
              <a href="#research" className="btn btn-primary" onClick={(e) => { e.preventDefault(); scrollTo('#research') }}>
                Explore research <Arrow />
              </a>
            </Magnetic>
            <Magnetic>
              <a href={profile.cv} className="btn" target="_blank" rel="noreferrer">
                Curriculum vitae <Download />
              </a>
            </Magnetic>
          </motion.div>
        </motion.div>

        <motion.div className="portrait-wrap" style={{ y: yImg, rotateX: rx, rotateY: ry, transformPerspective: 1000 }}>
          <motion.div
            className="portrait"
            initial={{ clipPath: 'inset(100% 0 0 0 round 220px 220px 28px 28px)' }}
            animate={{ clipPath: 'inset(0% 0 0 0 round 220px 220px 28px 28px)' }}
            transition={{ duration: 1.4, delay: 0.5, ease: [0.76, 0, 0.24, 1] }}
          >
            <motion.img
              src={profile.photo}
              alt="Portrait of Dr. Razique Anwar"
              initial={{ scale: 1.5 }}
              animate={{ scale: 1.12 }}
              transition={{ duration: 2, delay: 0.5, ease }}
            />
          </motion.div>
          <motion.div className="portrait-frame" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 0.35, scale: 1 }} transition={{ duration: 1.2, delay: 1.2, ease }} />
        </motion.div>
      </div>
      <motion.div className="scroll-hint" style={{ opacity: fade }}>
        Scroll
        <i />
      </motion.div>
    </section>
  )
}

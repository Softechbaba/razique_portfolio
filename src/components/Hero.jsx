import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion'
import HeroCanvas from './HeroCanvas'
import Magnetic from './Magnetic'
import { Arrow, Download } from './Icons'
import { profile } from '../data'

const ease = [0.22, 1, 0.36, 1]
const topics = ['monetary policy', 'food inflation', 'the Phillips curve', 'inflation targeting']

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

function Rotator() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % topics.length), 2400)
    return () => clearInterval(id)
  }, [])
  return (
    <span className="rotator">
      {topics.map((t) => (
        <span key={t} className="rotator-sizer" aria-hidden="true">
          {t}
        </span>
      ))}
      <AnimatePresence initial={false}>
        <motion.span
          key={i}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.45, ease }}
        >
          {topics[i]}
        </motion.span>
      </AnimatePresence>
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
          <motion.span className="hero-kicker" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3, ease }}>
            <span className="live-dot" />
            {profile.title} · KIIT School of Management
          </motion.span>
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
            <Chars text="Anwar." delay={0.7} className="italic" />
          </h1>
          <motion.p className="hero-sub" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.1, ease }}>
            An economist studying <Rotator /> <br />
            with time-series and panel econometrics. <strong>Ph.D., IIM Kashipur.</strong>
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
          <motion.div className="badge-rot" initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ duration: 1, delay: 1.5, ease }}>
            <svg viewBox="0 0 100 100">
              <defs>
                <path id="circ" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
              </defs>
              <text>
                <textPath href="#circ" textLength="236" lengthAdjust="spacing">Macroeconomics · Econometrics ·</textPath>
              </text>
            </svg>
            <span className="pi">π</span>
          </motion.div>
          <motion.div className="float-chip" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 1.7, ease }}>
            <b>87</b>
            inflation-targeting economies
            <svg className="spark" viewBox="0 0 110 30">
              <motion.path
                d="M0,22 L12,18 L22,24 L34,12 L46,16 L58,8 L70,14 L82,6 L94,11 L110,4"
                fill="none"
                stroke="var(--gold)"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.6, delay: 2, ease }}
              />
            </svg>
          </motion.div>
        </motion.div>
      </div>
      <motion.div className="scroll-hint" style={{ opacity: fade }}>
        Scroll
        <i />
      </motion.div>
    </section>
  )
}

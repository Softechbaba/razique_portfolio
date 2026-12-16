import { useEffect, useRef, useState } from 'react'
import {
  motion,
  AnimatePresence,
  useInView,
  animate,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useVelocity,
  useAnimationFrame,
} from 'framer-motion'
import { Reveal, SplitHeading, Eyebrow } from './Reveal'
import Magnetic from './Magnetic'
import { Star, External, Quote, Plus, Medal, Mail, LinkedIn, Download, Copy, Check, ArrowUp } from './Icons'
import { profile, stats, publications, teaching, journey, conferences, home, honors, toolkit, service } from '../data'
import { dots, STEP } from '../mapdots'

const ease = [0.22, 1, 0.36, 1]

/* ---------------- Marquee (speeds up with scroll velocity) ---------------- */
export function Marquee() {
  const base = useMotionValue(0)
  const { scrollY } = useScroll()
  const vel = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 })
  const factor = useTransform(vel, [-2000, 0, 2000], [-4, 1, 4], { clamp: false })
  const x = useTransform(base, (v) => `${((v % 50) - 50) % 50}%`)
  const dir = useRef(1)
  useAnimationFrame((_, delta) => {
    const f = factor.get()
    if (f < 0) dir.current = -1
    else if (f > 0) dir.current = 1
    base.set(base.get() - dir.current * 0.0018 * delta * (1 + Math.abs(f)))
  })
  const items = [...profile.interests, ...profile.interests]
  return (
    <div className="marquee" aria-hidden="true">
      <motion.div className="marquee-track" style={{ x }}>
        {items.map((t, i) => (
          <span className="marquee-item" key={i}>
            {t}
            <Star />
          </span>
        ))}
      </motion.div>
    </div>
  )
}

/* ---------------- Counter ---------------- */
function Counter({ value, plain }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  const [n, setN] = useState(plain ? value - 20 : 0)
  useEffect(() => {
    if (!inView) return
    const c = animate(plain ? value - 20 : 0, value, { duration: 2.2, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [inView, value, plain])
  return <span ref={ref}>{n}</span>
}

/* ---------------- About ---------------- */
export function About() {
  return (
    <section id="about">
      <div className="container">
        <div className="about-grid">
          <div>
            <Eyebrow>About</Eyebrow>
            <SplitHeading text="Reading the economy" em="through its prices." />
            <Reveal delay={0.2}>
              <div className="interests">
                {profile.interests.map((t) => (
                  <span className="chip" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
          <div className="about-text">
            {profile.bio.map((p, i) => (
              <Reveal key={i} delay={i * 0.12}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="stats">
          {stats.map((s, i) => (
            <Reveal className="stat" key={s.label} delay={i * 0.1}>
              <div className="stat-num">
                <Counter value={s.value} plain={s.plain} />
              </div>
              <div className="stat-label">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- Phillips curve illustration ---------------- */
const scatter = Array.from({ length: 34 }, (_, i) => {
  const u = 0.08 + ((i * 37) % 100) / 115
  const pi = 0.9 / (u * 3 + 0.35) - 0.25 + (((i * 53) % 17) - 8) / 70
  return [20 + u * 290, 200 - Math.max(0.05, Math.min(1.9, pi)) * 95]
})
const curve = Array.from({ length: 40 }, (_, i) => {
  const u = 0.06 + i / 42
  const pi = 0.9 / (u * 3 + 0.35) - 0.25
  return `${i ? 'L' : 'M'}${(20 + u * 290).toFixed(1)},${(200 - pi * 95).toFixed(1)}`
}).join(' ')

function Phillips() {
  return (
    <motion.svg className="phillips" viewBox="0 0 330 230" initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>
      <line x1="20" y1="10" x2="20" y2="205" stroke="var(--line)" />
      <line x1="20" y1="205" x2="320" y2="205" stroke="var(--line)" />
      <text x="24" y="16">INFLATION π</text>
      <text x="318" y="222" textAnchor="end">UNEMPLOYMENT u</text>
      {scatter.map(([x, y], i) => (
        <motion.circle
          key={i}
          cx={x}
          cy={y}
          r="3"
          fill="var(--teal)"
          variants={{ hidden: { opacity: 0, scale: 0 }, show: { opacity: 0.75, scale: 1, transition: { delay: 0.2 + i * 0.03 } } }}
        />
      ))}
      <motion.path
        d={curve}
        fill="none"
        stroke="var(--gold)"
        strokeWidth="2.2"
        variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1, transition: { duration: 1.8, delay: 0.9, ease } } }}
      />
    </motion.svg>
  )
}

/* ---------------- Publication card ---------------- */
function PubCard({ p, featured, wide, onCite }) {
  const ref = useRef(null)
  const [open, setOpen] = useState(false)
  const rx = useSpring(0, { stiffness: 200, damping: 20 })
  const ry = useSpring(0, { stiffness: 200, damping: 20 })
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    ref.current.style.setProperty('--mx', `${px * 100}%`)
    ref.current.style.setProperty('--my', `${py * 100}%`)
    rx.set((0.5 - py) * (featured ? 4 : 7))
    ry.set((px - 0.5) * (featured ? 4 : 7))
  }
  const leave = () => {
    rx.set(0)
    ry.set(0)
  }
  return (
    <motion.article
      ref={ref}
      layout
      className={`pub${featured ? ' featured' : ''}${wide ? ' wide' : ''}`}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1200 }}
      onMouseMove={move}
      onMouseLeave={leave}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.6, ease }}
    >
      <div className="pub-top">
        <span className="pub-year">{p.year ?? 'Working paper'}</span>
        <span className={`status ${p.status}`}>{p.status === 'published' ? 'Published' : 'Under review'}</span>
      </div>
      <h3>{p.title}</h3>
      <div className="pub-co">{p.coauthors}</div>
      <div className="pub-journal">{p.journal}</div>
      <AnimatePresence initial={false}>
        {open && p.abstract && (
          <motion.p
            className="pub-abstract"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease }}
          >
            {p.abstract}
          </motion.p>
        )}
      </AnimatePresence>
      <div className="pub-foot">
        <div className="ranks">
          {p.rank.map((r) => (
            <span className="rank" key={r}>
              {r}
            </span>
          ))}
          {p.tags.map((t) => (
            <span className="tag" key={t}>
              {t}
            </span>
          ))}
        </div>
        <div className="pub-actions">
          {p.abstract && (
            <button className="mini-btn" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
              <Plus open={open} /> Abstract
            </button>
          )}
          <button className="mini-btn" onClick={() => onCite(p.cite)}>
            <Quote /> Cite
          </button>
          {p.doi && (
            <a className="mini-btn" href={p.doi} target="_blank" rel="noreferrer">
              <External /> DOI
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}

/* ---------------- Research ---------------- */
export function Research() {
  const [filter, setFilter] = useState('all')
  const [toast, setToast] = useState(false)
  const tabs = [
    ['all', 'All work', publications.length],
    ['published', 'Published', publications.filter((p) => p.status === 'published').length],
    ['review', 'Under review', publications.filter((p) => p.status === 'review').length],
  ]
  // the paper under review at Oxford Economic Papers is shown first, as the featured card
  const ordered = [...publications].sort((a, b) => (a.status === 'review' ? -1 : b.status === 'review' ? 1 : 0))
  const list = ordered.filter((p) => filter === 'all' || p.status === filter)

  const cite = async (text) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      /* clipboard unavailable */
    }
    setToast(true)
    setTimeout(() => setToast(false), 2200)
  }

  return (
    <section id="research" className="research">
      <div className="container">
        <div className="section-head">
          <div>
            <Eyebrow>Research</Eyebrow>
            <SplitHeading text="Inflation, policy" em="and the evidence." />
            <Reveal delay={0.2}>
              <p className="lead">
                Peer-reviewed work on how monetary policy moves prices in India, and what the Phillips curve says about inflation targeting
                across the world.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <Phillips />
          </Reveal>
        </div>

        <Reveal>
          <div className="filters" role="tablist">
            {tabs.map(([k, label, count]) => (
              <button key={k} className={filter === k ? 'on' : ''} onClick={() => setFilter(k)} role="tab" aria-selected={filter === k}>
                {filter === k && <motion.span layoutId="filterpill" className="filter-pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                <span>
                  {label}
                  <span className="count">{count}</span>
                </span>
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div layout className="pubs">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <PubCard key={p.title} p={p} featured={i === 0 && p.status === 'review'} wide={i === list.length - 1 && (list.length - (list[0].status === 'review' ? 1 : 0)) % 2 === 1 && !(i === 0 && p.status === 'review')} onCite={cite} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div className="toast" initial={{ opacity: 0, y: 30, x: '-50%' }} animate={{ opacity: 1, y: 0, x: '-50%' }} exit={{ opacity: 0, y: 30, x: '-50%' }}>
            <Check /> Citation copied to clipboard
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

/* ---------------- Teaching ---------------- */
export function Teaching() {
  return (
    <section id="teaching">
      <div className="container">
        <div className="section-head">
          <div>
            <Eyebrow>Teaching</Eyebrow>
            <SplitHeading text="In the" em="classroom." />
          </div>
          <Reveal delay={0.15}>
            <p className="lead">
              Courses in macroeconomics, business economics and financial econometrics for MBA and BBA students, with seminars and workshops
              on current economic questions.
            </p>
          </Reveal>
        </div>
        <div className="teach-grid">
          {teaching.map((t, i) => (
            <Reveal className="teach-card" key={t.place} delay={i * 0.15}>
              <span className="big-index">0{i + 1}</span>
              <h3>{t.place}</h3>
              <div className="teach-meta">
                <b>{t.role}</b> · {t.period}
              </div>
              <motion.ul
                className="course-list"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '-60px' }}
                transition={{ staggerChildren: 0.08, delayChildren: 0.3 }}
              >
                {t.courses.map((c) => (
                  <motion.li key={c.name} variants={{ hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0, transition: { duration: 0.6, ease } } }}>
                    {c.name}
                    <span className="lvl">{c.level}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- Journey ---------------- */
export function Journey() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 25 })
  return (
    <section id="journey" className="journey">
      <div className="container">
        <div className="section-head">
          <div>
            <Eyebrow>Journey</Eyebrow>
            <SplitHeading text="Education &" em="experience." />
          </div>
          <Reveal delay={0.15}>
            <p className="lead">From economics at St. Xavier's, Ranchi to a doctorate at IIM Kashipur and a faculty role at KIIT.</p>
          </Reveal>
        </div>
        <div className="timeline" ref={ref}>
          <div className="timeline-rail" />
          <motion.div className="timeline-fill" style={{ scaleY }} />
          {journey.map((j, i) => (
            <div className="t-item" key={j.title + j.year}>
              <motion.span
                className={`t-node ${j.kind}`}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: '-120px' }}
                transition={{ type: 'spring', stiffness: 300, damping: 15 }}
              />
              <motion.div
                className="t-card"
                initial={{ opacity: 0, y: 50, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.9, ease }}
              >
                <span className="t-year">{j.year}</span>
                <span className="t-kind">{j.kind === 'edu' ? 'Education' : 'Experience'}</span>
                <h3>{j.title}</h3>
                <div className="t-place">{j.place}</div>
                {j.text && <p className="t-text">{j.text}</p>}
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- Conferences (map with flight arcs) ---------------- */
const VB_WIDE = { x: 400, y: 18, w: 440, h: 220 }
const VB_PHONE = { x: 430, y: 35, w: 340, h: 190 }
function arc([x1, y1], [x2, y2]) {
  const mx = (x1 + x2) / 2
  const my = Math.min(y1, y2) - Math.abs(x2 - x1) * 0.28
  return `M${x1},${y1} Q${mx},${my} ${x2},${y2}`
}

export function Conferences() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [phone, setPhone] = useState(() => window.matchMedia('(max-width: 600px)').matches)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 600px)')
    const on = () => setPhone(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  const VB = phone ? VB_PHONE : VB_WIDE
  const pairs = []
  for (let i = 0; i < dots.length; i += 2) {
    const x = dots[i]
    const y = dots[i + 1]
    if (x >= VB.x - STEP && x <= VB.x + VB.w + STEP && y >= VB.y - STEP && y <= VB.y + VB.h + STEP) pairs.push([x, y])
  }
  return (
    <section id="talks">
      <div className="container">
        <div className="section-head">
          <div>
            <Eyebrow>Conferences</Eyebrow>
            <SplitHeading text="Presenting" em="abroad." />
          </div>
          <Reveal delay={0.15}>
            <p className="lead">Research presented at international meetings in Poland and the United Kingdom.</p>
          </Reveal>
        </div>

        <Reveal className="conf-map">
          <svg ref={ref} viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`} role="img" aria-label="Map showing trips from Bhubaneswar to Warsaw and Liverpool">
            {pairs.map(([x, y], i) => (
              <motion.circle
                key={i}
                className="map-dot"
                cx={x}
                cy={y}
                r="1.6"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 0.35 } : {}}
                transition={{ duration: 0.6, delay: (x - VB.x) / 900 }}
              />
            ))}
            {conferences.map((c, i) => (
              <g key={c.city}>
                <motion.path
                  d={arc(home.pos, c.pos)}
                  fill="none"
                  stroke="var(--gold)"
                  strokeWidth="1.2"
                  strokeDasharray="0 1"
                  initial={{ pathLength: 0 }}
                  animate={inView ? { pathLength: 1 } : {}}
                  transition={{ duration: 1.8, delay: 0.6 + i * 0.5, ease }}
                />
                {inView && (
                  <circle r="2.6" fill="var(--gold)">
                    <animateMotion dur={`${3 + i}s`} repeatCount="indefinite" path={arc(home.pos, c.pos)} begin={`${2.4 + i * 0.5}s`} />
                  </circle>
                )}
                <motion.g initial={{ opacity: 0, scale: 0 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 2 + i * 0.5, type: 'spring' }} style={{ originX: `${c.pos[0]}px`, originY: `${c.pos[1]}px` }}>
                  <circle cx={c.pos[0]} cy={c.pos[1]} r="9" fill="var(--gold)" opacity=".18">
                    <animate attributeName="r" values="4;12;4" dur="2.4s" repeatCount="indefinite" />
                  </circle>
                  <circle cx={c.pos[0]} cy={c.pos[1]} r="3.4" fill="var(--gold)" />
                  <text className="city-label" x={c.pos[0] + (i === 1 ? -8 : 8)} y={c.pos[1] - 10} textAnchor={i === 1 ? 'end' : 'start'} style={{ fontSize: 9 }}>
                    {c.city.split(',')[0]}
                  </text>
                  <text className="city-sub" x={c.pos[0] + (i === 1 ? -8 : 8)} y={c.pos[1] - 1} textAnchor={i === 1 ? 'end' : 'start'} style={{ fontSize: 5.5 }}>
                    {c.date.split(' ').slice(-1)[0]}
                  </text>
                </motion.g>
              </g>
            ))}
            <g>
              <circle cx={home.pos[0]} cy={home.pos[1]} r="4" fill="var(--teal)" />
              <circle cx={home.pos[0]} cy={home.pos[1]} r="8" fill="none" stroke="var(--teal)" opacity=".5">
                <animate attributeName="r" values="4;14" dur="2s" repeatCount="indefinite" />
                <animate attributeName="opacity" values=".7;0" dur="2s" repeatCount="indefinite" />
              </circle>
              <text className="city-label" x={home.pos[0] - 9} y={home.pos[1] + 14} textAnchor="end" style={{ fontSize: 9 }}>
                {home.city}
              </text>
              <text className="city-sub" x={home.pos[0] - 9} y={home.pos[1] + 22} textAnchor="end" style={{ fontSize: 5.5 }}>
                Home base
              </text>
            </g>
          </svg>
        </Reveal>

        <div className="conf-cards">
          {conferences.map((c, i) => {
            const [d, , m, y] = c.date.replace('–', ' – ').split(' ')
            return (
              <Reveal className="conf-card" key={c.name} delay={i * 0.12}>
                <div className="conf-date">
                  <b>{d}</b>
                  <span>{m.slice(0, 3)} {y}</span>
                </div>
                <div>
                  <h3>{c.name}</h3>
                  <p>
                    {c.host} · {c.city} · {c.date}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ---------------- Honors & toolkit ---------------- */
export function Honors() {
  return (
    <section id="honors" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="section-head">
          <div>
            <Eyebrow>Recognition & skills</Eyebrow>
            <SplitHeading text="Credentials &" em="craft." />
          </div>
        </div>
        <div className="honors-grid">
          <Reveal className="honor-list">
            {honors.map((h, i) => (
              <motion.div
                className="honor"
                key={h.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + i * 0.12, duration: 0.7, ease }}
              >
                <span className="honor-year">{h.year}</span>
                <div>
                  <h3>{h.title}</h3>
                  <p>{h.text}</p>
                </div>
                <Medal />
              </motion.div>
            ))}
          </Reveal>
          <Reveal className="toolbox" delay={0.15}>
            <h4>Toolkit</h4>
            <div>
              {toolkit.map((t) => (
                <span className="tool" key={t}>
                  {t}
                </span>
              ))}
            </div>
            <h4>Academic work</h4>
            <div className="interests" style={{ marginTop: 0 }}>
              {service.map((s) => (
                <span className="chip" key={s}>
                  {s}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Contact ---------------- */
export function Contact({ scrollTo }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }
  return (
    <>
      <section id="contact" className="contact">
        <div className="container">
          <Eyebrow>Contact</Eyebrow>
          <SplitHeading className="contact-big" text="Let's talk" em="economics." />
          <Reveal delay={0.2}>
            <a className="email-big" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </Reveal>
          <Reveal delay={0.3} className="contact-actions">
            <Magnetic>
              <a className="btn btn-primary" href={`mailto:${profile.email}`}>
                <Mail /> Write an email
              </a>
            </Magnetic>
            <Magnetic>
              <button className="btn" onClick={copy}>
                {copied ? <Check /> : <Copy />} {copied ? 'Copied' : 'Copy address'}
              </button>
            </Magnetic>
            <Magnetic>
              <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">
                <LinkedIn /> LinkedIn
              </a>
            </Magnetic>
            <Magnetic>
              <a className="btn" href={profile.cv} target="_blank" rel="noreferrer">
                <Download /> Download CV
              </a>
            </Magnetic>
          </Reveal>
        </div>
      </section>
      <footer>
        <div className="container foot">
          <span>© {new Date().getFullYear()} Dr. Razique Anwar · KIIT School of Management, Bhubaneswar</span>
          <a
            href="#top"
            className="to-top"
            onClick={(e) => {
              e.preventDefault()
              scrollTo('#top')
            }}
          >
            Back to top <ArrowUp />
          </a>
        </div>
      </footer>
    </>
  )
}

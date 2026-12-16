import { useEffect, useState } from 'react'
import { motion, animate } from 'framer-motion'

// An inflation-style series that draws itself while the count runs to 100.
const pts = [6.2, 5.4, 6.8, 7.9, 6.1, 4.9, 5.6, 4.3, 3.8, 4.6, 5.9, 7.4, 6.3, 5.1, 4.4, 4.9, 4.1, 3.6, 4.2, 4.0]
const W = 520
const H = 150
const path = pts
  .map((v, i) => `${i ? 'L' : 'M'}${((i / (pts.length - 1)) * W).toFixed(1)},${(H - ((v - 3) / 5.5) * H).toFixed(1)}`)
  .join(' ')

export default function Preloader({ onDone }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    const c = animate(0, 100, {
      duration: 2.1,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setN(Math.round(v)),
      onComplete: () => setTimeout(onDone, 250),
    })
    return () => c.stop()
  }, [onDone])

  return (
    <motion.div
      className="preloader"
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      initial={{ clipPath: 'inset(0 0 0% 0)' }}
      transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="preloader-inner">
        <svg viewBox={`0 0 ${W} ${H}`}>
          <line x1="0" x2={W} y1={H - ((4 - 3) / 5.5) * H} y2={H - ((4 - 3) / 5.5) * H} stroke="#5ec8c0" strokeDasharray="4 6" opacity=".5" />
          <text x="0" y={H - ((4 - 3) / 5.5) * H + 20} fill="#5ec8c0" fontSize="11" letterSpacing="2">TARGET 4%</text>
          <motion.path
            d={path}
            fill="none"
            stroke="#e9b65c"
            strokeWidth="2"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.1, ease: [0.65, 0, 0.35, 1] }}
          />
        </svg>
        <div className="preloader-meta">
          <span>Dr. Razique Anwar<br />Macroeconomics &amp; Econometrics</span>
          <span className="preloader-count">{String(n).padStart(2, '0')}</span>
        </div>
      </div>
    </motion.div>
  )
}

import { motion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

export function Reveal({ children, delay = 0, y = 40, className, as = 'div', ...rest }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, delay, ease }}
      {...rest}
    >
      {children}
    </M>
  )
}

// Heading whose words slide up from a mask, one after another.
export function SplitHeading({ text, em, className = 'h2', as = 'h2' }) {
  const M = motion[as]
  const words = text.split(' ')
  const emWords = em ? em.split(' ') : []
  const all = [...words.map((w) => [w, false]), ...emWords.map((w) => [w, true])]
  return (
    <M
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-60px' }}
      transition={{ staggerChildren: 0.07 }}
    >
      {all.map(([w, isEm], i) => (
        <span key={i} style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', paddingBottom: '0.08em' }}>
          <motion.span
            style={{ display: 'inline-block' }}
            variants={{ hidden: { y: '110%', rotate: 4 }, show: { y: 0, rotate: 0, transition: { duration: 0.9, ease } } }}
          >
            {isEm ? <em>{w}</em> : w}
            {i < all.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </M>
  )
}

export function Eyebrow({ children }) {
  return (
    <Reveal as="span" className="eyebrow" y={14}>
      {children}
    </Reveal>
  )
}

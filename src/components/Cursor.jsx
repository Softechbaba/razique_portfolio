import { useEffect } from 'react'
import { motion, useMotionValue } from 'framer-motion'

// Small gold dot that follows the pointer (desktop only, hidden on touch screens).
export default function Cursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)

  useEffect(() => {
    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [x, y])

  return <motion.div className="cursor-dot" style={{ x, y }} />
}

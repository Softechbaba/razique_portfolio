import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Lenis from 'lenis'
import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import Nav from './components/Nav'
import Hero from './components/Hero'
import { Marquee, About, Research, Teaching, Journey, Conferences, Honors, Contact } from './components/Sections'

export default function App() {
  const [loading, setLoading] = useState(true)
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') || 'dark'
    } catch {
      return 'dark'
    }
  })
  const lenis = useRef(null)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('theme', theme)
    } catch {
      /* storage unavailable */
    }
  }, [theme])

  useEffect(() => {
    document.body.classList.toggle('loading', loading)
    if (loading) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const l = new Lenis({ lerp: 0.09, smoothWheel: true })
    lenis.current = l
    let id
    const raf = (t) => {
      l.raf(t)
      id = requestAnimationFrame(raf)
    }
    id = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(id)
      l.destroy()
    }
  }, [loading])

  const scrollTo = useCallback((sel) => {
    const el = document.querySelector(sel)
    if (!el) return
    if (lenis.current) lenis.current.scrollTo(el, { offset: sel === '#top' ? 0 : -70, duration: 1.4 })
    else el.scrollIntoView({ behavior: 'smooth' })
  }, [])

  const done = useCallback(() => setLoading(false), [])

  return (
    <>
      <AnimatePresence>{loading && <Preloader key="pre" onDone={done} />}</AnimatePresence>
      <Cursor />
      {!loading && (
        <>
          <Nav theme={theme} toggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))} scrollTo={scrollTo} />
          <main>
            <Hero scrollTo={scrollTo} />
            <Marquee />
            <About />
            <Research />
            <Teaching />
            <Journey />
            <Conferences />
            <Honors />
          </main>
          <Contact scrollTo={scrollTo} />
        </>
      )}
    </>
  )
}

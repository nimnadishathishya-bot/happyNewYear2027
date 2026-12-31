import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import confetti from 'canvas-confetti'

const gold = ['#ffd77a', '#ff9ecb', '#c9a7ff', '#ffffff']
const burst = (x, y) => confetti({ particleCount: 70, spread: 360, startVelocity: 26, gravity: 0.6, ticks: 90, scalar: 0.8, colors: gold, origin: { x, y }, disableForReducedMotion: true })

export function Welcome({ onStart }) {
  return (
    <section className="hero">
      <p>A Magical New Year Experience</p>
      <h1>Hello 2027</h1>
      <p>A beautiful new beginning is waiting for you...</p>
      <button className="cta" onClick={onStart}>START MY NEW YEAR EXPERIENCE</button>
    </section>
  )
}

export function Countdown({ onDone }) {
  const [n, setN] = useState(3)
  useEffect(() => {
    const t = setTimeout(() => (n > 1 ? setN(n - 1) : onDone()), 1200)
    return () => clearTimeout(t)
  }, [n])
  return (
    <section className="hero" aria-live="assertive">
      <motion.div key={n} className="count" initial={{ scale: 0.3, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.7 }}>{n}</motion.div>
    </section>
  )
}

const lines = ['May this New Year bring you endless happiness, beautiful memories and wonderful opportunities.', 'May all your dreams bloom into reality.', 'Wishing You A Magical 2027!']

export function Celebration({ onGift }) {
  useEffect(() => {
    const fire = () => burst(0.15 + Math.random() * 0.7, 0.15 + Math.random() * 0.35)
    fire()
    const t = setInterval(fire, 900)
    return () => { clearInterval(t); confetti.reset() }
  }, [])
  return (
    <section className="hero">
      <motion.h1 initial={{ scale: 0.6 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}>HAPPY NEW YEAR 2027!</motion.h1>
      {lines.map((l, i) => (
        <motion.p key={l} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 + i }}>{l}</motion.p>
      ))}
      <button className="cta" onClick={onGift}>See your gift</button>
    </section>
  )
}

export function Gift({ onBack }) {
  const [open, setOpen] = useState(false)
  const reveal = () => { setOpen(true); burst(0.5, 0.55) }
  return (
    <section className="hero">
      <div className={open ? 'gift open' : 'gift'}>
        <motion.div className="lid" animate={open ? { y: -90, x: 60, rotate: 28 } : { y: 0 }} transition={{ type: 'spring', stiffness: 80 }} />
        <div className="box" />
        {open && ['💜', '🌸', '💛', '🌸', '💜'].map((h, i) => (
          <motion.span key={i} initial={{ y: 0, opacity: 1 }} animate={{ y: -200, x: (i - 2) * 55, opacity: 0 }} transition={{ duration: 3, delay: i * 0.2, repeat: Infinity }}>{h}</motion.span>
        ))}
      </div>
      {open && (
        <motion.article className="letter" initial={{ opacity: 0, scaleY: 0.1, y: -60 }} animate={{ opacity: 1, scaleY: 1, y: 0 }} transition={{ duration: 1.1, delay: 0.4 }}>
      
          <p>May 2027 give you calm mornings, brave choices and people who feel like home.</p>
          <p>May every dream you carry find its time to bloom. ✨</p>
          <p className="sign">With love,<br />shathishya 🌸</p>
        </motion.article>
      )}
      {!open && <button className="cta" onClick={reveal}>OPEN YOUR SURPRISE</button>}
      <button onClick={onBack}>Back to the celebration</button>
    </section>
  )
}
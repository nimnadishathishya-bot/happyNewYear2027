import { useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import Backdrop from './components/Backdrop'
import { Welcome, Countdown, Celebration, Gift } from './components/Experience'
import Calendar from './components/Calendar'
import Litha from './components/Litha'

const tabs = { home: 'Home', calendar: '2027 Calendar', litha: 'Sinhala Litha', about: 'About' }

export default function App() {
  const [page, setPage] = useState('home')
  const [stage, setStage] = useState('welcome')
  const [music, setMusic] = useState(false)
  const [missing, setMissing] = useState(false)
  const audio = useRef(null)

  const start = () => {
    // unlock audio during the click, stay silent until the countdown ends
    audio.current.volume = 0
    audio.current.play().then(() => setMusic(true)).catch(() => {})
    setStage('count')
  }
  const celebrate = () => {
    audio.current.currentTime = 0
    audio.current.volume = 0.6
    setStage('party')
  }
  const toggle = () => {
    const a = audio.current
    if (music) { a.pause(); setMusic(false) }
    else { a.volume = 0.6; a.play().then(() => setMusic(true)).catch(() => setMissing(true)) }
  }

  const home = {
    welcome: <Welcome onStart={start} />,
    count: <Countdown onDone={celebrate} />,
    party: <Celebration onGift={() => setStage('gift')} />,
    gift: <Gift onBack={() => setStage('party')} />,
  }[stage]

  return (
    <MotionConfig reducedMotion="user">
      <Backdrop />
      <audio ref={audio} src="/music/newyear.mp3" loop preload="auto" onError={() => setMissing(true)} />
      <nav>
        <b>Hello 2027 </b>
        {Object.entries(tabs).map(([k, v]) => (
          <button key={k} aria-current={page === k} onClick={() => setPage(k)}>{v}</button>
        ))}
      </nav>
      <AnimatePresence mode="wait">
        <motion.main key={page + (page === 'home' ? stage : '')} initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
          {page === 'home' && home}
          {page === 'calendar' && <Calendar />}
          {page === 'litha' && <Litha />}
          {page === 'about' && <section className="glass"><h2>About</h2><p>Hello 2027 is a small celebration to welcome the new year: a countdown, fireworks, a surprise wish, a calendar and the Avurudu nakath times.</p></section>}
        </motion.main>
      </AnimatePresence>
      <footer>Created by <strong>@shathishya</strong> </footer>
      {stage !== 'welcome' && (
        <button className="music" onClick={toggle} disabled={missing}>
          {missing ? 'Music unavailable' : music ? '♫ Music on' : '♫ Music off'}
        </button>
      )}
    </MotionConfig>
  )
}
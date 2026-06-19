import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'

function ScrambleText({ text, started }) {
  const [display, setDisplay] = useState(text)

  useEffect(() => {
    if (!started) return
    let iteration = 0
    const maxIterations = text.length * 3
    const interval = setInterval(() => {
      setDisplay(
        text.split('').map((char, idx) => {
          if (char === ' ') return ' '
          if (idx < Math.floor(iteration / 3)) return text[idx]
          return LETTERS[Math.floor(Math.random() * LETTERS.length)]
        }).join('')
      )
      iteration++
      if (iteration >= maxIterations) {
        clearInterval(interval)
        setDisplay(text)
      }
    }, 30)
    return () => clearInterval(interval)
  }, [started, text])

  return <span>{display}</span>
}

export default function Loader({ onComplete }) {
  const [count, setCount]                   = useState(0)
  const [phase, setPhase]                   = useState('counting')
  const [scrambleStarted, setScrambleStarted] = useState(false)

  useEffect(() => {
    let start = null
    const duration = 2000

    const tick = (ts) => {
      if (!start) start = ts
      const progress = Math.min((ts - start) / duration, 1)
      const eased = progress < 0.5
        ? 4 * progress * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 3) / 2
      setCount(Math.floor(eased * 100))

      if (progress < 1) {
        requestAnimationFrame(tick)
      } else {
        setCount(100)
        setTimeout(() => {
          setPhase('revealing')
          setScrambleStarted(true)
        }, 200)
        setTimeout(() => setPhase('exiting'), 1100)
        setTimeout(() => onComplete(), 1900)
      }
    }
    requestAnimationFrame(tick)
  }, [onComplete])

  return (
    <div className="loader-root overflow-hidden" style={{ background: 'transparent' }}>

      {/* Left panel wipe */}
      <motion.div
        className="absolute inset-y-0 left-0 w-1/2 z-10"
        initial={{ scaleX: 1 }}
        animate={phase === 'exiting' ? { scaleX: 0 } : { scaleX: 1 }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        style={{ transformOrigin: 'left', background: 'var(--void)' }}
      />
      {/* Right panel wipe */}
      <motion.div
        className="absolute inset-y-0 right-0 w-1/2 z-10"
        initial={{ scaleX: 1 }}
        animate={phase === 'exiting' ? { scaleX: 0 } : { scaleX: 1 }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        style={{ transformOrigin: 'right', background: 'var(--void)' }}
      />

      {/* Foreground Content */}
      <motion.div
        className="relative z-20 flex flex-col items-center justify-center w-full h-full"
        animate={phase === 'exiting' ? { opacity: 0, scale: 0.95 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
      >
        {/* Background glow */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
          <div
            className="orb"
            style={{
              width: 800, height: 800,
              background: 'radial-gradient(circle, var(--glow-violet) 0%, transparent 65%)',
              animation: 'pulseGlow 2.5s ease-in-out infinite',
            }}
          />
        </div>

        {/* Scan line — uses token */}
        <div
          className="absolute inset-x-0 h-px z-0 pointer-events-none"
          style={{
            background: 'linear-gradient(90deg, transparent 0%, var(--violet) 40%, var(--aurora) 60%, transparent 100%)',
            animation: 'scanLine 2s linear forwards',
            boxShadow: '0 0 12px var(--violet)',
            opacity: 0.65,
          }}
        />

        {/* Content Box */}
        <div className="relative z-10 flex flex-col items-center gap-10">

          {/* Counter */}
          <motion.div
            className="loader-counter"
            animate={phase === 'revealing' ? { scale: 0.7, opacity: 0, y: -30 } : { scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          >
            <span className="gradient-text">{String(count).padStart(2, '0')}</span>
            <span style={{ color: 'var(--ink-3)', fontSize: '40%' }}>%</span>
          </motion.div>

          {/* Progress track */}
          <div className="relative w-52 overflow-hidden" style={{ height: '1px', background: 'var(--border)' }}>
            <motion.div
              className="absolute inset-y-0 left-0"
              style={{
                width: `${count}%`,
                background: 'linear-gradient(90deg, var(--violet), var(--aurora))',
                boxShadow: '0 0 12px var(--violet)',
              }}
            />
          </div>

          {/* Name scramble */}
          <motion.div
            className="flex flex-col items-center gap-1"
            animate={phase === 'revealing' ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          >
            <span
              className="font-mono-custom uppercase"
              style={{ color: 'var(--ink-3)', fontSize: '.6rem', letterSpacing: '.35em' }}
            >
              Portfolio of
            </span>
            <span
              className="font-grotesk font-bold text-2xl tracking-tight"
              style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--ink)' }}
            >
              <ScrambleText text="MOHAMED AZIZ" started={scrambleStarted} />
            </span>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}

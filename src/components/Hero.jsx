import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { gsap } from 'gsap'
import ProfileImage from './ProfileImage'

const nameLines = [
  { text: 'Mohamed', className: 'text-[var(--ink)]' },
  { text: 'Aziz', className: 'gradient-text glow-text-indigo' },
]

function MagneticButton({ children, className, href, onClick }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const onMove = (e) => {
      const rect = el.getBoundingClientRect()
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top - rect.height / 2
      gsap.to(el, { x: x * 0.38, y: y * 0.32, duration: 0.5, ease: 'power3.out' })
    }
    const onLeave = () => gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.55)' })
    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    return () => { el.removeEventListener('mousemove', onMove); el.removeEventListener('mouseleave', onLeave) }
  }, [])

  const Tag = href ? 'a' : 'button'
  return (
    <Tag ref={ref} href={href} onClick={onClick} className={className} style={{ display: 'inline-flex' }}>
      {children}
    </Tag>
  )
}

export default function Hero() {
  const containerRef = useRef(null)
  const { scrollY } = useScroll()
  const parallaxY   = useTransform(scrollY, [0, 600], [0, -80])
  const opacityFade = useTransform(scrollY, [0, 400], [1, 0])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const onMove = (e) => {
      const { clientX, clientY } = e
      const { width, height } = el.getBoundingClientRect()
      const xPct = (clientX / width - 0.5) * 2
      const yPct = (clientY / height - 0.5) * 2
      el.querySelectorAll('.parallax-orb').forEach((orb, i) => {
        const factor = (i + 1) * 12
        gsap.to(orb, { x: xPct * factor, y: yPct * factor, duration: 1.2, ease: 'power2.out' })
      })
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  const [cvState, setCvState] = useState('idle') // idle, loading, success
  const [progress, setProgress] = useState(0)

  const handleDownloadHero = () => {
    if (cvState !== 'idle') return
    setCvState('loading')
    setProgress(0)
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setCvState('success')
          
          const link = document.createElement('a')
          link.href = '/Mohamed_Aziz_Hadj_Hassine_CV.pdf'
          link.download = 'Mohamed_Aziz_Hadj_Hassine_CV.pdf'
          document.body.appendChild(link)
          link.click()
          document.body.removeChild(link)
          
          setTimeout(() => setCvState('idle'), 3000)
          return 100
        }
        return prev + 20
      })
    }, 100)
  }

  const scrollToSection = (id) => {
    const el = document.querySelector(id)
    if (el) window.__lenis?.scrollTo(el, { offset: -80, duration: 1.6 })
  }

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ paddingTop: '80px' }}
    >
      {/* ── Ambient Orbs ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="parallax-orb orb" style={{
          width: 800, height: 800,
          top: -200, right: -300,
          background: 'radial-gradient(circle, rgba(124,106,247,.10) 0%, transparent 65%)',
          animation: 'float 14s ease-in-out infinite',
        }} />
        <div className="parallax-orb orb" style={{
          width: 500, height: 500,
          bottom: -100, left: -150,
          background: 'radial-gradient(circle, rgba(0,200,240,.065) 0%, transparent 65%)',
          animation: 'floatReverse 18s ease-in-out infinite',
        }} />
        <div className="parallax-orb orb" style={{
          width: 320, height: 320,
          top: '45%', left: '38%',
          background: 'radial-gradient(circle, rgba(232,151,31,.04) 0%, transparent 65%)',
          animation: 'float 22s ease-in-out infinite 4s',
        }} />
        <div className="grid-overlay" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="grid lg:grid-cols-12 gap-8 items-center">

          {/* ── Left ── */}
          <div className="lg:col-span-7 space-y-8">

            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass"
              style={{ border: '1px solid rgba(16,185,129,0.25)', boxShadow: '0 0 16px rgba(16,185,129,0.06)' }}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                  style={{ background: 'var(--emerald)' }} />
                <span className="relative inline-flex rounded-full h-2 w-2"
                  style={{ background: 'var(--emerald)', boxShadow: '0 0 8px var(--emerald)' }} />
              </span>
              <span className="font-mono-custom uppercase"
                style={{ color: 'var(--emerald)', fontSize: '.6rem', letterSpacing: '.2em', fontWeight: 600 }}>
                Open to work · Internship / Junior Roles
              </span>
            </motion.div>

            {/* ── Name ── */}
            <motion.div style={{ y: parallaxY }}>
              <div className="hero-name overflow-hidden">
                {nameLines.map((line, li) => (
                  <div key={li} className="overflow-hidden">
                    <motion.div
                      initial={{ y: '110%', rotate: 3 }}
                      animate={{ y: '0%', rotate: 0 }}
                      transition={{ duration: 1.1, delay: 0.35 + li * 0.12, ease: [0.16, 1, 0.3, 1] }}
                      className={line.className}
                    >
                      {line.text}
                    </motion.div>
                  </div>
                ))}
                {/* Outline stroke name */}
                <div className="overflow-hidden">
                  <motion.div
                    initial={{ y: '110%', rotate: 3 }}
                    animate={{ y: '0%', rotate: 0 }}
                    transition={{ duration: 1.1, delay: 0.59, ease: [0.16, 1, 0.3, 1] }}
                    className="hero-name-outline"
                    style={{ fontSize: '52%', letterSpacing: '-.02em' }}
                  >
                    Hadj Hassine.
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Role descriptor */}
            <motion.div
              initial={{ opacity: 0, y: 28, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.9, delay: 0.85, ease: [0.23, 1, 0.32, 1] }}
              className="flex flex-col gap-2"
            >
              <p className="text-base md:text-lg leading-relaxed max-w-md font-inter"
                style={{ color: 'var(--ink-2)' }}>
                Full Stack Developer crafting{' '}
                <span style={{ color: 'var(--ink)', fontWeight: 500 }}>robust web &amp; mobile products</span>{' '}
                with React, Flutter, Laravel, and Node.js.
              </p>
            </motion.div>

            {/* ── CTAs ── */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.05, ease: [0.23, 1, 0.32, 1] }}
              className="flex flex-wrap gap-4 items-center"
            >
              <MagneticButton
                className="btn-primary shine-effect"
                onClick={() => scrollToSection('#projects')}
              >
                View Projects
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </MagneticButton>

              {/* Animated Download CV button in Hero */}
              <MagneticButton
                className="btn-ghost flex items-center gap-2 relative overflow-hidden"
                onClick={handleDownloadHero}
              >
                {cvState === 'loading' && (
                  <div className="absolute inset-y-0 left-0 bg-white/[0.08]" style={{ width: `${progress}%`, transition: 'width 0.1s' }} />
                )}
                {cvState === 'idle' && (
                  <>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
                    </svg>
                    <span>Download CV</span>
                  </>
                )}
                {cvState === 'loading' && <span className="font-mono-custom text-xs">Downloading ({progress}%)</span>}
                {cvState === 'success' && <span style={{ color: 'var(--emerald)' }}>Downloaded ✔</span>}
              </MagneticButton>

              <MagneticButton
                className="btn-ghost"
                onClick={() => scrollToSection('#contact')}
              >
                Let's Talk
              </MagneticButton>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
              style={{ opacity: opacityFade }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 0.8 }}
              className="flex items-center gap-3 pt-2"
            >
              <div className="scroll-indicator">
                <div className="scroll-dot" />
              </div>
              <span className="font-mono-custom uppercase"
                style={{ fontSize: '.62rem', letterSpacing: '.22em', color: 'var(--ink-3)' }}>
                Scroll to explore
              </span>
            </motion.div>
          </div>

          {/* ── Right: Premium Profile Image ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88, filter: 'blur(20px)', y: 40 }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)', y: 0 }}
            transition={{ duration: 1.0, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center relative"
          >
            <ProfileImage />
          </motion.div>
        </div>
      </div>

      {/* Marquee strip at bottom */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute bottom-0 left-0 right-0 overflow-hidden border-t py-3"
        style={{ borderColor: 'var(--border)', background: 'rgba(5,5,7,.65)', backdropFilter: 'blur(12px)' }}
      >
        <div className="flex gap-10" style={{ animation: 'marquee 22s linear infinite' }}>
          {['React.js', 'Node.js', 'Flutter', 'Laravel', 'TypeScript', 'Firebase', 'MySQL', 'MongoDB', 'Git', 'REST API', 'GetX', 'Vue.js', 'Dart', 'Docker', 'UML', 'Scrum',
            'React.js', 'Node.js', 'Flutter', 'Laravel', 'TypeScript', 'Firebase', 'MySQL', 'MongoDB', 'Git', 'REST API', 'GetX', 'Vue.js', 'Dart', 'Docker', 'UML', 'Scrum'
          ].map((t, i) => (
            <span key={i} className="whitespace-nowrap font-mono-custom uppercase"
              style={{ color: 'var(--ink-3)', fontSize: '.6rem', letterSpacing: '.1em' }}>
              {t} <span style={{ color: 'var(--violet)', margin: '0 .4rem', opacity: 0.7 }}>✦</span>
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

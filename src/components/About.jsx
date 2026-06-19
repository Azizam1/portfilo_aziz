import { useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { number: '3+', label: 'Years coding' },
  { number: '5',  label: 'Key projects' },
  { number: '10+', label: 'Technologies' },
]

const timelineItems = [
  {
    year: '2023', emoji: '🎓',
    title: 'Computer Science Baccalaureate',
    desc: 'Graduated Lycée Technique in Computer Sciences, establishing strong logic and programming foundations.',
  },
  {
    year: '2024', emoji: '🖥️',
    title: 'IT Systems at Lacroix Electronics',
    desc: 'Gained hands-on experience in virtualization (VMware), network services, and active user support.',
  },
  {
    year: '2025', emoji: '💻',
    title: 'HR Platform at Rayen Soft',
    desc: 'Built and tested a complete employee tracking system using PHP, Vue.js, and MySQL.',
  },
  {
    year: '2026', emoji: '📱',
    title: 'PFE & ASTABIN at VISS',
    desc: 'Conceived and developed ASTABIN extracurricular management platform using React, Flutter, and Laravel.',
  },
  {
    year: '2026', emoji: '🚀',
    title: 'ISET Sfax Graduation',
    desc: 'Completed degree in Information Systems Development, expanding freelance and full stack endeavors.',
  },
]

export default function About() {
  const sectionRef = useRef(null)
  const lineRef    = useRef(null)
  const inView     = useInView(sectionRef, { once: true, margin: '-80px' })

  useEffect(() => {
    if (!lineRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(lineRef.current,
        { scaleY: 0, transformOrigin: 'top' },
        {
          scaleY: 1, duration: 1.6, ease: 'power2.inOut',
          scrollTrigger: { trigger: lineRef.current, start: 'top 78%', end: 'bottom 25%' },
        }
      )
    })
    return () => ctx.revert()
  }, [])

  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
  }
  const itemVariants = {
    hidden: { opacity: 0, x: 30, filter: 'blur(8px)' },
    show: {
      opacity: 1, x: 0, filter: 'blur(0px)',
      transition: { duration: 0.75, ease: [0.23, 1, 0.32, 1] },
    },
  }

  return (
    <section id="about" ref={sectionRef} className="relative py-36 overflow-hidden">
      {/* Orb */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="orb" style={{
          width: 600, height: 600,
          left: -200, top: '50%', transform: 'translateY(-50%)',
          background: 'radial-gradient(circle, rgba(124,106,247,.055) 0%, transparent 65%)',
          animation: 'float 16s ease-in-out infinite',
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          className="section-label"
        >
          About Me
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-20 items-start mt-2">

          {/* ── Left: Bio ── */}
          <div className="space-y-10">
            <div className="space-y-3">
              <div className="overflow-hidden">
                <motion.h2
                  initial={{ y: '110%' }}
                  animate={inView ? { y: '0%' } : {}}
                  transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="display-xl"
                >
                  Building the web
                </motion.h2>
              </div>
              <div className="overflow-hidden">
                <motion.h2
                  initial={{ y: '110%' }}
                  animate={inView ? { y: '0%' } : {}}
                  transition={{ duration: 1, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="display-xl gradient-text"
                >
                  of tomorrow.
                </motion.h2>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
              className="space-y-4 text-base leading-relaxed font-inter"
              style={{ color: 'var(--ink-2)' }}
            >
              <p>
                I'm <span style={{ color: 'var(--ink)', fontWeight: 600 }}>Mohamed Aziz Hadj Hassine</span> — a Full Stack Developer
                from Zaghouan, Tunis, Tunisia, passionate about digital technologies and building high-performance solutions.
              </p>
              <p>
                I hold a degree in <span style={{ color: 'var(--violet-light)' }}>Information Systems Development</span> from ISET Sfax.
                Through professional internships, academic achievements, and freelance services, I've honed my skills in
                analysing, designing, and launching full-scale web and mobile projects.
              </p>
              <p>
                As a rigorous and autonomous engineer, I specialize in combining front-end frameworks like React and Vue with
                cross-platform mobile frameworks like Flutter and clean backend APIs built with Laravel and Node.js.
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.45, ease: [0.23, 1, 0.32, 1] }}
              className="grid grid-cols-3 gap-4"
            >
              {stats.map((s) => (
                <motion.div
                  key={s.label}
                  whileHover={{ y: -5, scale: 1.02 }}
                  transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                  className="stat-card text-center"
                >
                  <p className="gradient-text font-grotesk"
                    style={{ fontWeight: 700, fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', letterSpacing: '-.04em', lineHeight: 1 }}>
                    {s.number}
                  </p>
                  <p className="mt-2 text-xs font-inter" style={{ color: 'var(--ink-3)' }}>
                    {s.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            {/* Location badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.6, ease: [0.23, 1, 0.32, 1] }}
              className="inline-flex items-center gap-3 px-4 py-2.5 rounded-full glass"
            >
              <span className="text-base">🇹🇳</span>
              <div>
                <p className="text-xs font-medium font-grotesk" style={{ color: 'var(--ink)' }}>Tunisia</p>
                <p className="font-inter" style={{ color: 'var(--ink-3)', fontSize: '.65rem' }}>Available remotely worldwide</p>
              </div>
            </motion.div>
          </div>

          {/* ── Right: Timeline ── */}
          <div className="relative pl-10">
            {/* Animated line */}
            <div
              ref={lineRef}
              className="absolute left-0 top-0 bottom-0 w-px"
              style={{
                background: 'linear-gradient(to bottom, var(--violet), var(--aurora), var(--violet-light), transparent)',
              }}
            />

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={inView ? 'show' : 'hidden'}
              className="space-y-12"
            >
              {timelineItems.map((item, i) => (
                <motion.div key={i} variants={itemVariants} className="relative group">

                  {/* Dot */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={inView ? { scale: 1 } : {}}
                    transition={{ delay: 0.2 + i * 0.1, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
                    className="absolute -left-[2.625rem] top-1.5 w-3.5 h-3.5 rounded-full"
                    style={{
                      background: 'var(--void)',
                      border: '2px solid var(--violet)',
                      boxShadow: '0 0 14px rgba(124,106,247,.55), 0 0 28px rgba(124,106,247,.18)',
                      transition: 'box-shadow .3s ease, border-color .3s ease',
                    }}
                  />

                  {/* Content */}
                  <div className="group-hover:translate-x-1 transition-transform duration-300">
                    <div className="flex items-center gap-3 mb-1.5">
                      <span className="font-mono-custom text-xs" style={{ color: 'var(--violet-light)', letterSpacing: '.15em' }}>
                        {item.year}
                      </span>
                      <span className="text-sm">{item.emoji}</span>
                    </div>
                    <h3
                      className="font-semibold text-base mb-1 group-hover:text-[var(--violet-light)] transition-colors duration-300 font-grotesk"
                      style={{ color: 'var(--ink)', lineHeight: 1.3 }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed font-inter" style={{ color: 'var(--ink-3)' }}>
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

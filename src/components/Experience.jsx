import { useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* ── Colors mapped to 3-accent palette ── */
const items = [
  {
    type: 'work', period: 'Feb – May 2026',
    title: 'Full Stack Developer Intern (PFE)',
    org: 'VISS', logo: '/viss.png', location: 'Tunisia 🇹🇳',
    desc: 'Designed and developed a multi-platform application for administrative management of extracurricular activities in schools. Built Laravel REST APIs, a Flutter mobile app utilizing MVVM, and a React.js administration portal with JWT/RBAC security. Worked in an Agile Scrum environment.',
    tech: ['Flutter', 'Laravel', 'React.js', 'MySQL', 'JWT', 'REST API', 'Scrum'],
    color: '#7C6AF7', icon: '⚡',          /* --violet */
  },
  {
    type: 'work', period: '2024 – Present',
    title: 'Freelance Full Stack Developer',
    org: 'Self-Employed', logo: null, location: 'Remote 🌍',
    desc: 'Developing end-to-end web applications, designing database systems, and building and integrating REST APIs. Collaborating with clients to define specifications, optimize codebases, and maintain deployments.',
    tech: ['React.js', 'Vue.js', 'Flutter', 'Node.js', 'PHP', 'MySQL', 'MongoDB'],
    color: '#00C8F0', icon: '🎯',          /* --aurora */
  },
  {
    type: 'work', period: 'Jan – Feb 2025',
    title: 'Web Developer Intern',
    org: 'Rayen Soft', logo: '/rayensoft.jpg', location: 'Tunisia 🇹🇳',
    desc: 'Designed and realized an employee tracking and HR web app. Participated in all lifecycle phases (UML planning, Vue.js/PHP coding, testing) and built HR modules for leaves, reports, and complaints.',
    tech: ['PHP', 'Vue.js', 'Vuetify', 'MySQL', 'UML', 'XAMPP'],
    color: '#E8971F', icon: '💻',          /* --amber */
  },
  {
    type: 'work', period: 'Jan – Feb 2024',
    title: 'IT Intern',
    org: 'Lacroix Electronics', logo: '/lacroix.png', location: 'Tunisia 🇹🇳',
    desc: 'Maintained and managed IT systems and network infrastructure. Virtualized servers using VMware vSphere, configured Active Directory/Radius nodes, and provided Microsoft 365 / network support.',
    tech: ['VMware vSphere', 'Active Directory', 'Radius', 'Windows Server', 'Cisco'],
    color: '#9D94FF', icon: '⚙️',          /* --violet-light */
  },
  {
    type: 'edu', period: '2023 – 2026',
    title: "Associate's in Information Systems Development",
    org: 'ISET Sfax (DSI)', logo: '/iset.png', location: 'Sfax, Tunisia 🎓',
    desc: 'Specialized in software engineering, OOP, databases, networks, and web development. Graduated with honors. Final capstone project: ASTABIN extracurricular activity platform.',
    tech: ['OOP', 'Web Dev', 'Mobile Dev', 'Databases', 'UML', 'Agile'],
    color: '#10B981', icon: '🎓',          /* --emerald */
  },
  {
    type: 'edu', period: '2020 – 2023',
    title: 'High School Baccalaureate — Computer Sciences',
    org: 'Lycée Technique', logo: '/lycee.jpg', location: 'Tunisia 🇹🇳',
    desc: 'Focused on mathematics, logic, physics, and computer science fundamentals. Gained early foundations in algorithms and software engineering.',
    tech: ['Algorithms', 'Logic', 'Mathematics', 'Physics'],
    color: '#7C6AF7', icon: '🌱',          /* --violet */
  },
]

function Card({ item, index, inView, isLeft }) {
  return (
    <motion.div
      className={`relative flex items-start md:gap-0 gap-6 ${isLeft ? 'md:flex-row-reverse' : 'md:flex-row'}`}
      initial={{ opacity: 0, x: isLeft ? -60 : 60, filter: 'blur(12px)' }}
      animate={inView ? { opacity: 1, x: 0, filter: 'blur(0px)' } : {}}
      transition={{ duration: 0.9, delay: index * 0.12, ease: [0.23, 1, 0.32, 1] }}
    >
      {/* Card */}
      <div className={`md:w-[calc(50%-3rem)] w-full ${isLeft ? 'md:mr-12' : 'md:ml-12'}`}>
        <motion.div
          className="glass-card p-6 group overflow-hidden relative"
          whileHover={{ y: -5 }}
          transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
          onMouseEnter={(e) => {
            gsap.to(e.currentTarget, {
              borderColor: `${item.color}38`,
              boxShadow: `0 16px 48px rgba(0,0,0,.38), 0 0 28px ${item.color}08`,
              duration: 0.35,
            })
          }}
          onMouseLeave={(e) => {
            gsap.to(e.currentTarget, { borderColor: 'var(--border)', boxShadow: 'none', duration: 0.4 })
          }}
        >
          {/* Glow top-right */}
          <div
            className="absolute top-0 right-0 w-32 h-32 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none overflow-hidden"
            style={{ borderRadius: '0 var(--radius-lg) 0 0' }}
          >
            <div style={{ background: `radial-gradient(circle at 100% 0%, ${item.color}16 0%, transparent 65%)`, inset: 0, position: 'absolute' }} />
          </div>

          {/* Type badge + Logo */}
          <div className="flex items-start justify-between mb-5">
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <span className="text-base flex-shrink-0">{item.icon}</span>
              <span
                className="text-xs font-semibold tracking-widest uppercase font-mono-custom"
                style={{ color: item.color, fontSize: '.6rem' }}
              >
                {item.type === 'work' ? 'Work Experience' : 'Education'} · {item.period}
              </span>
            </div>
            {item.logo ? (
              <div
                className="company-logo-wrapper"
                style={{
                  width: 72, height: 72, borderRadius: 'var(--radius-md)', flexShrink: 0, marginLeft: 12,
                  background: 'rgba(255,255,255,0.06)',
                  border: `1px solid rgba(255,255,255,0.10)`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  padding: 10, overflow: 'hidden',
                  boxShadow: `0 0 24px ${item.color}15`,
                  transition: 'all .35s ease',
                  cursor: 'default',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'scale(1.1)'
                  e.currentTarget.style.border = `1px solid ${item.color}45`
                  e.currentTarget.style.boxShadow = `0 0 32px ${item.color}30, 0 8px 24px rgba(0,0,0,.3)`
                  e.currentTarget.style.background = `${item.color}0d`
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'scale(1)'
                  e.currentTarget.style.border = '1px solid rgba(255,255,255,0.10)'
                  e.currentTarget.style.boxShadow = `0 0 24px ${item.color}15`
                  e.currentTarget.style.background = 'rgba(255,255,255,0.06)'
                }}
              >
                <img
                  src={item.logo}
                  alt={item.org}
                  style={{ width: '100%', height: '100%', objectFit: 'contain', filter: 'brightness(1.15) contrast(1.05) drop-shadow(0 2px 6px rgba(0,0,0,.4))' }}
                  onError={(e) => { e.target.style.display = 'none' }}
                />
              </div>
            ) : (
              <div style={{
                width: 72, height: 72, borderRadius: 'var(--radius-md)', flexShrink: 0, marginLeft: 12,
                background: `${item.color}12`,
                border: `1px solid ${item.color}28`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 26,
                transition: 'all .35s ease',
                boxShadow: `0 0 20px ${item.color}10`,
              }}>
                {item.icon}
              </div>
            )}
          </div>

          {/* Title */}
          <h3
            className="font-bold text-base mb-0.5 group-hover:translate-x-0.5 transition-transform duration-300 font-grotesk"
            style={{ color: 'var(--ink)', lineHeight: 1.25 }}
          >
            {item.title}
          </h3>
          <p className="text-sm mb-4 font-inter">
            <span style={{ color: 'var(--ink-2)' }}>{item.org}</span>
            <span style={{ color: 'var(--ink-3)' }}> · {item.location}</span>
          </p>

          <p className="text-sm leading-relaxed mb-5 font-inter" style={{ color: 'var(--ink-3)' }}>
            {item.desc}
          </p>

          {/* Tech badges — unified system */}
          <div className="flex flex-wrap gap-1.5">
            {item.tech.map(t => (
              <span key={t} className="tech-badge">{t}</span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Center dot */}
      <div className="hidden md:flex absolute left-1/2 top-6 -translate-x-1/2 z-10">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={inView ? { scale: 1, rotate: 0 } : {}}
          transition={{ delay: index * 0.12 + 0.4, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
          className="relative"
        >
          <div
            className="w-4 h-4 rounded-full"
            style={{
              background: 'var(--void)',
              border: `2px solid ${item.color}`,
              boxShadow: `0 0 18px ${item.color}75, 0 0 36px ${item.color}28`,
            }}
          />
          {/* Pulse ring */}
          <div
            className="absolute inset-0 rounded-full animate-ping"
            style={{ background: `${item.color}28`, animationDuration: '2.5s', animationDelay: `${index * 0.5}s` }}
          />
        </motion.div>
      </div>

      {/* Spacer */}
      <div className="hidden md:block md:w-[calc(50%-3rem)]" />
    </motion.div>
  )
}

export default function Experience() {
  const ref     = useRef(null)
  const lineRef = useRef(null)
  const inView  = useInView(ref, { once: true, margin: '-80px' })

  useEffect(() => {
    if (!lineRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(lineRef.current,
        { scaleY: 0, transformOrigin: 'top' },
        {
          scaleY: 1, ease: 'none',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 60%',
            end: 'bottom 35%',
            scrub: 1.2,
          },
        }
      )
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="experience" ref={ref} className="relative py-36 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="orb" style={{
          width: 600, height: 600,
          right: -200, bottom: 0,
          background: 'radial-gradient(circle, rgba(232,151,31,.035) 0%, transparent 65%)',
          animation: 'float 18s ease-in-out infinite',
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          className="section-label"
        >
          Background
        </motion.div>

        <div className="overflow-hidden mb-20 mt-2">
          <motion.h2
            initial={{ y: '110%' }}
            animate={inView ? { y: '0%' } : {}}
            transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="display-xl"
          >
            Experience &amp;{' '}
            <span className="gradient-text-warm">Education</span>
          </motion.h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Scrub-drawn center line */}
          <div
            ref={lineRef}
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
            style={{
              background: 'linear-gradient(to bottom, var(--violet), var(--aurora), var(--violet-light), transparent)',
            }}
          />

          <div className="flex flex-col gap-14">
            {items.map((item, i) => (
              <Card key={i} item={item} index={i} inView={inView} isLeft={i % 2 === 0} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

import { useRef, useState, useCallback } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

/* ─────────────────────────────────────────
   PROJECT DATA  (clean image paths, no spaces/parens)
───────────────────────────────────────── */
const projects = [
  {
    id: 'astabin',
    title: 'ASTABIN',
    subtitle: 'PFE — Extracurricular Activity Management Platform',
    description:
      'A comprehensive multi-platform application for administrative management of extracurricular activities in schools. Features schedule coordination, registration workflows, session check-ins, automated payment tracking, dynamic KPI dashboards, AI chatbot, and secure communication portal.',
    tech: ['React.js', 'Flutter', 'Laravel', 'MySQL', 'REST API', 'JWT', 'Scrum', 'UML'],
    color: '#7C6AF7',
    accent: 'rgba(124,106,247,0.12)',
    category: 'Full Stack · PFE',
    featured: true,
    github: 'https://github.com/Azizam1',
    live: '#',
    mockupUrl: 'astabin-platform.vercel.app',
    mockupType: 'browser',
    images: [
      '/astabin-1.png',
      '/astabin-2.png',
      '/astabin-3.png',
      '/astabin-4.png',
      '/astabin-5.png',
      '/astabin-6.png',
    ],
  },
  {
    id: 'bestmlawi',
    title: 'BestMlawi',
    subtitle: 'Food Order & Delivery Web App',
    description:
      'Digital food ordering and delivery system with user interfaces for browsing products by category, cart checkout workflows, custom REST APIs for client-server communication, and live order status tracking.',
    tech: ['React.js', 'Node.js', 'MongoDB', 'Express', 'Tailwind CSS'],
    color: '#00C8F0',
    accent: 'rgba(0,200,240,0.10)',
    category: 'E-Commerce',
    featured: false,
    github: 'https://github.com/Azizam1',
    live: '#',
    mockupType: 'browser',
    images: [
      '/bestmlawi-1.jpg',
      '/bestmlawi-2.png',
      '/bestmlawi-3.png',
      '/bestmlawi-4.png',
      '/bestmlawi-5.png',
    ],
  },
  {
    id: 'hakka-store',
    title: 'Hakka Store',
    subtitle: 'E-Commerce Mobile Application',
    description:
      'Mobile shopping app built with Flutter and Firebase. Features secure authentication, product catalog navigation, order placement workflows, and real-time backend synchronization.',
    tech: ['Flutter', 'Firebase', 'Dart', 'UI/UX Design'],
    color: '#E8971F',
    accent: 'rgba(232,151,31,0.10)',
    category: 'Mobile Dev',
    featured: false,
    github: 'https://github.com/Azizam1',
    live: '#',
    mockupType: 'mobile',
    images: [
      '/hakka-1.png',
      '/hakka-2.png',
      '/hakka-3.png',
      '/hakka-4.png',
      '/hakka-5.png',
      '/hakka-6.png',
    ],
  },
  {
    id: 'employee-mgmt',
    title: 'Employee Mgmt',
    subtitle: 'HR Management Portal',
    description:
      'Internal web portal for staff administration with HR modules for employee directories, leave requests, complaint handling, and performance tracking using Vue.js, Vuetify, and PHP.',
    tech: ['PHP', 'Vue.js', 'Vuetify', 'MySQL', 'UML', 'XAMPP'],
    color: '#9D94FF',
    accent: 'rgba(157,148,255,0.10)',
    category: 'Management',
    featured: false,
    github: 'https://github.com/Azizam1',
    live: '#',
    mockupType: 'browser',
    images: [
      '/gestem-1.png',
      '/gestem-2.png',
      '/gestem-3.png',
      '/gestem-4.png',
    ],
  },
  {
    id: 'ticketing',
    title: 'Ticketing System',
    subtitle: 'Support & Issue Tracker',
    description:
      'Support desk ticketing tool for customer service. Allows creation, assignment, and status updates of tickets, keeping a complete history log of interventions and user permissions.',
    tech: ['React.js', 'Node.js', 'MongoDB', 'Express', 'Socket.io'],
    color: '#10B981',
    accent: 'rgba(16,185,129,0.10)',
    category: 'Productivity',
    featured: false,
    github: 'https://github.com/Azizam1',
    live: '#',
    mockupType: 'browser',
    images: [
      '/ticketing-1.png',
      '/ticketing-2.png',
      '/ticketing-3.png',
      '/ticketing-4.png',
    ],
  },
]

/* ── Icons ── */
const GithubIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
)
const ArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <path d="M7 17L17 7M7 7h10v10" />
  </svg>
)

/* ─────────────────────────────────────────
   BROWSER FRAME
───────────────────────────────────────── */
function BrowserFrame({ color, url, height = 460, children }) {
  return (
    <div style={{
      borderRadius: 16,
      overflow: 'hidden',
      border: `1px solid ${color}28`,
      boxShadow: `0 40px 100px rgba(0,0,0,.65), 0 0 80px ${color}14`,
      background: '#0d0d14',
    }}>
      {/* Title bar */}
      <div className="px-4 py-3 flex items-center gap-3"
        style={{ background: '#111118', borderBottom: `1px solid ${color}16` }}>
        <div className="flex gap-1.5">
          {['#ff5f57','#febc2e','#28c840'].map(c => (
            <div key={c} style={{ width: 11, height: 11, borderRadius: '50%', background: c }} />
          ))}
        </div>
        <div style={{
          flex: 1, height: 22, borderRadius: 6, background: '#0a0a10',
          display: 'flex', alignItems: 'center', paddingLeft: 10, gap: 6,
        }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: `${color}55` }} />
          <span style={{ fontFamily: 'Space Mono,monospace', fontSize: '.58rem', color: 'rgba(255,255,255,.3)' }}>
            {url || 'localhost:3000'}
          </span>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {[0.15, 0.1, 0.1].map((o, i) => (
            <div key={i} style={{ width: 14, height: 14, borderRadius: 4, background: `rgba(255,255,255,${o})` }} />
          ))}
        </div>
      </div>
      {/* Content */}
      <div style={{ height, overflow: 'hidden', background: '#090910' }}>
        {children}
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────
   MOBILE FRAME
───────────────────────────────────────── */
function MobileFrame({ color, children }) {
  return (
    <div style={{
      borderRadius: 40,
      overflow: 'hidden',
      border: `2px solid ${color}35`,
      boxShadow: `0 40px 100px rgba(0,0,0,.7), 0 0 60px ${color}18`,
      background: '#0d0d14',
      maxWidth: 280,
      margin: '0 auto',
    }}>
      {/* Top pill */}
      <div style={{ background: '#111118', padding: '10px 0 6px', display: 'flex', justifyContent: 'center' }}>
        <div style={{ width: 80, height: 20, borderRadius: 10, background: '#060609' }} />
      </div>
      <div style={{ overflow: 'hidden', height: 460, background: '#090910' }}>
        {children}
      </div>
      {/* Home bar */}
      <div style={{ background: '#111118', padding: '10px 0', display: 'flex', justifyContent: 'center' }}>
        <div style={{ width: 100, height: 4, borderRadius: 2, background: `${color}55` }} />
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────
   SKELETON / PLACEHOLDER
───────────────────────────────────────── */
function SkeletonPreview({ color, height = 340 }) {
  return (
    <div style={{
      width: '100%', height,
      background: `linear-gradient(135deg, ${color}08 0%, rgba(0,0,0,.3) 100%)`,
      display: 'flex', flexDirection: 'column', gap: 14, padding: 20, justifyContent: 'center',
    }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <div style={{ width: 40, height: 40, borderRadius: 10, background: `${color}22` }} />
        <div style={{ flex: 1 }}>
          <div style={{ height: 10, borderRadius: 5, background: `${color}20`, width: '60%', marginBottom: 7 }} />
          <div style={{ height: 8, borderRadius: 4, background: 'rgba(255,255,255,.04)', width: '40%' }} />
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
        {[1,2,3].map(i => (
          <div key={i} style={{ height: 70, borderRadius: 12, border: `1px solid ${color}16`, background: `${color}06` }} />
        ))}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {[100, 75, 50].map((w, i) => (
          <div key={i} style={{ height: 6, borderRadius: 3, width: `${w}%`, background: `linear-gradient(90deg, ${color}35, ${color}10)` }} />
        ))}
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────
   FEATURED CARD (ASTABIN)
───────────────────────────────────────── */
function FeaturedCard({ project, inView }) {
  const cardRef = useRef(null)
  const [mouse, setMouse] = useState({ x: 50, y: 50 })
  const [activeThumb, setActiveThumb] = useState(0)

  const onMouseMove = useCallback(e => {
    const r = cardRef.current.getBoundingClientRect()
    setMouse({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 })
  }, [])

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 80 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1.1, ease: [0.23, 1, 0.32, 1] }}
      onMouseMove={onMouseMove}
      className="glass-card relative overflow-hidden"
      style={{ borderRadius: 'var(--radius-lg)' }}
      whileHover={{ boxShadow: '0 50px 120px rgba(0,0,0,.6), 0 0 0 1px rgba(124,106,247,.28) inset' }}
    >
      {/* Mouse glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: `radial-gradient(circle at ${mouse.x}% ${mouse.y}%, rgba(124,106,247,.13) 0%, transparent 50%)`, transition: 'background .1s' }} />
      {/* Ambient orb */}
      <div className="absolute -right-20 -top-20 w-[500px] h-[500px] pointer-events-none rounded-full"
        style={{ background: `radial-gradient(circle, ${project.accent} 0%, transparent 65%)`, animation: 'float 12s ease-in-out infinite' }} />

      <div className="relative z-10 grid md:grid-cols-2 gap-0">

        {/* ── LEFT: Info panel ── */}
        <div className="p-8 md:p-12 flex flex-col gap-7">

          {/* Badge */}
          <motion.span
            initial={{ opacity: 0, y: 10 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.15 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              padding: '.3rem .9rem', borderRadius: 100,
              background: project.accent, color: project.color,
              border: `1px solid ${project.color}35`,
              fontFamily: 'Space Mono,monospace', fontSize: '.58rem', letterSpacing: '.12em',
              width: 'fit-content',
            }}
          >✦ FEATURED · {project.category}</motion.span>

          {/* Title */}
          <div>
            <div style={{ overflow: 'hidden' }}>
              <motion.h3
                initial={{ y: '110%' }} animate={inView ? { y: '0%' } : {}}
                transition={{ delay: 0.2, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="display-md font-grotesk"
                style={{ color: 'var(--ink)', textShadow: `0 0 100px ${project.color}30`, lineHeight: 1 }}
              >{project.title}</motion.h3>
            </div>
            <p className="font-inter text-sm mt-2" style={{ color: 'var(--ink-3)' }}>{project.subtitle}</p>
          </div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.32 }}
            className="text-sm font-inter leading-relaxed"
            style={{ color: 'var(--ink-2)' }}
          >{project.description}</motion.p>

          {/* Tech tags */}
          <motion.div
            initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.42 }}
            className="flex flex-wrap gap-2"
          >
            {project.tech.map(t => <span key={t} className="skill-pill">{t}</span>)}
          </motion.div>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.52 }}
            className="flex gap-3"
          >
            <a href={project.github} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white shine-effect font-grotesk"
              style={{ background: project.color, boxShadow: `0 0 28px ${project.color}50` }}>
              <GithubIcon /> GitHub
            </a>
            <a href={project.live}
              className="flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold btn-ghost font-grotesk">
              <ArrowIcon /> Live Demo
            </a>
          </motion.div>

          {/* Thumbnail strip */}
          {project.images.length > 1 && (
            <motion.div
              initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.65 }}
              style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}
            >
              {project.images.slice(0, 6).map((img, i) => (
                <button key={i} onClick={() => setActiveThumb(i)}
                  style={{
                    width: 56, height: 42, borderRadius: 8, overflow: 'hidden', padding: 0, border: 'none',
                    outline: i === activeThumb ? `2px solid ${project.color}` : '2px solid transparent',
                    outlineOffset: 2, cursor: 'pointer', background: '#111',
                    opacity: i === activeThumb ? 1 : 0.45,
                    transform: i === activeThumb ? 'scale(1.08)' : 'scale(1)',
                    transition: 'all .25s ease',
                  }}
                >
                  <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', display: 'block' }} />
                </button>
              ))}
            </motion.div>
          )}
        </div>

        {/* ── RIGHT: Large browser mockup ── */}
        <motion.div
          className="hidden md:flex items-stretch p-8 md:pr-10 md:py-10"
          initial={{ opacity: 0, x: 50, rotate: 3 }}
          animate={inView ? { opacity: 1, x: 0, rotate: 0 } : {}}
          transition={{ delay: 0.4, duration: 1.1, ease: [0.23, 1, 0.32, 1] }}
          whileHover={{ rotate: -0.5, scale: 1.01, transition: { duration: 0.4 } }}
        >
          <div style={{ flex: 1 }}>
            <BrowserFrame color={project.color} url={project.mockupUrl} height={460}>
              <GalleryInner
                images={project.images}
                color={project.color}
                height={460}
                activeOverride={activeThumb}
                onChangeOverride={setActiveThumb}
              />
            </BrowserFrame>
            {/* Counter badge */}
            <div style={{ marginTop: 10, display: 'flex', justifyContent: 'flex-end' }}>
              <span style={{
                fontFamily: 'Space Mono,monospace', fontSize: '.62rem',
                padding: '.3rem .85rem', borderRadius: 100,
                background: `${project.color}14`, color: project.color,
                border: `1px solid ${project.color}28`,
              }}>
                {project.images.length} screenshots
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

/* Override-aware gallery for featured card */
function GalleryInner({ images, color, height = 460, objectPosition = 'top', activeOverride, onChangeOverride }) {
  const [localIdx, setLocalIdx] = useState(0)
  const idx = activeOverride !== undefined ? activeOverride : localIdx
  const setIdx = onChangeOverride !== undefined ? onChangeOverride : setLocalIdx
  const n = images.length

  if (!n) return <SkeletonPreview color={color} height={height} />

  return (
    <div style={{ position: 'relative', height, overflow: 'hidden' }}>
      <AnimatePresence mode="wait">
        <motion.img
          key={idx}
          src={images[idx]}
          alt={`screenshot ${idx + 1}`}
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition, display: 'block' }}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
        />
      </AnimatePresence>
      {n > 1 && (
        <>
          <button onClick={() => setIdx(p => (p - 1 + n) % n)}
            style={{
              position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)',
              width: 38, height: 38, borderRadius: '50%', border: `1px solid ${color}40`,
              background: 'rgba(0,0,0,.75)', backdropFilter: 'blur(8px)',
              color: '#fff', fontSize: 20, cursor: 'pointer', zIndex: 10,
              display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all .2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = color }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(0,0,0,.75)' }}
          >‹</button>
          <button onClick={() => setIdx(p => (p + 1) % n)}
            style={{
              position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
              width: 38, height: 38, borderRadius: '50%', border: `1px solid ${color}40`,
              background: 'rgba(0,0,0,.75)', backdropFilter: 'blur(8px)',
              color: '#fff', fontSize: 20, cursor: 'pointer', zIndex: 10,
              display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all .2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = color }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(0,0,0,.75)' }}
          >›</button>
        </>
      )}
      {n > 1 && (
        <div style={{ position: 'absolute', bottom: 14, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 6, zIndex: 10 }}>
          {images.map((_, i) => (
            <button key={i} onClick={() => setIdx(i)}
              style={{
                width: i === idx ? 24 : 8, height: 8, borderRadius: 4, border: 'none', padding: 0, cursor: 'pointer',
                background: i === idx ? color : `${color}45`,
                boxShadow: i === idx ? `0 0 12px ${color}` : 'none',
                transition: 'all .3s ease',
              }}
            />
          ))}
        </div>
      )}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 70, pointerEvents: 'none',
        background: 'linear-gradient(to top, rgba(9,9,16,.65), transparent)' }} />
    </div>
  )
}

/* ─────────────────────────────────────────
   SMALL CARD
───────────────────────────────────────── */
function SmallCard({ project, index, inView }) {
  const cardRef = useRef(null)
  const [hovered, setHovered] = useState(false)
  const [imgIdx, setImgIdx] = useState(0)
  const n = project.images.length

  const onMouseMove = useCallback(e => {
    const r = cardRef.current.getBoundingClientRect()
    cardRef.current.style.setProperty('--x', `${((e.clientX - r.left) / r.width) * 100}%`)
    cardRef.current.style.setProperty('--y', `${((e.clientY - r.top) / r.height) * 100}%`)
  }, [])

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.85, delay: index * 0.12, ease: [0.23, 1, 0.32, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={onMouseMove}
      className="project-card glass-card group flex flex-col"
      style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}
    >
      <div className="project-card-shine" />
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(ellipse at 30% 50%, ${project.accent}, transparent 60%)`, borderRadius: 'var(--radius-lg)' }} />

      {/* ── IMAGE PREVIEW — large & prominent ── */}
      <div style={{ position: 'relative', height: 300, overflow: 'hidden', flexShrink: 0 }}>

        {/* Device top bar */}
        {project.mockupType === 'browser' && (
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, zIndex: 5,
            display: 'flex', alignItems: 'center', gap: 6, padding: '7px 12px',
            background: 'rgba(8,8,14,.92)', backdropFilter: 'blur(16px)',
            borderBottom: `1px solid ${project.color}15`,
          }}>
            <div style={{ display: 'flex', gap: 4 }}>
              {['#ff5f57','#febc2e','#28c840'].map(c => (
                <div key={c} style={{ width: 9, height: 9, borderRadius: '50%', background: c }} />
              ))}
            </div>
            <div style={{
              flex: 1, height: 17, borderRadius: 4, background: 'rgba(0,0,0,.5)',
              display: 'flex', alignItems: 'center', paddingLeft: 8,
            }}>
              <span style={{ fontFamily: 'Space Mono,monospace', fontSize: '.52rem', color: 'rgba(255,255,255,.25)' }}>
                localhost:3000
              </span>
            </div>
          </div>
        )}

        {project.mockupType === 'mobile' && (
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, zIndex: 5,
            display: 'flex', justifyContent: 'center', padding: '8px 0 5px',
            background: 'rgba(8,8,14,.92)', backdropFilter: 'blur(16px)',
          }}>
            <div style={{ width: 70, height: 16, borderRadius: 8, background: '#060609' }} />
          </div>
        )}

        {/* Image */}
        {n > 0 ? (
          <>
            <AnimatePresence mode="wait">
              <motion.img
                key={imgIdx}
                src={project.images[imgIdx]}
                alt={`${project.title} screenshot ${imgIdx + 1}`}
                style={{
                  width: '100%',
                  objectFit: 'cover',
                  objectPosition: project.mockupType === 'mobile' ? 'center' : 'top',
                  display: 'block',
                  marginTop: (project.mockupType === 'browser' || project.mockupType === 'mobile') ? 30 : 0,
                  height: (project.mockupType === 'browser' || project.mockupType === 'mobile')
                    ? 'calc(100% - 30px)' : '100%',
                }}
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              />
            </AnimatePresence>

            {/* Arrows — visible on hover */}
            {n > 1 && (
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 10px', zIndex: 10 }}>
                <button
                  onClick={e => { e.stopPropagation(); setImgIdx(p => (p - 1 + n) % n) }}
                  style={{
                    width: 34, height: 34, borderRadius: '50%', border: `1px solid ${project.color}50`,
                    background: 'rgba(0,0,0,.75)', backdropFilter: 'blur(8px)',
                    color: '#fff', fontSize: 18, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all .2s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = project.color}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(0,0,0,.75)'}
                >‹</button>
                <button
                  onClick={e => { e.stopPropagation(); setImgIdx(p => (p + 1) % n) }}
                  style={{
                    width: 34, height: 34, borderRadius: '50%', border: `1px solid ${project.color}50`,
                    background: 'rgba(0,0,0,.75)', backdropFilter: 'blur(8px)',
                    color: '#fff', fontSize: 18, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all .2s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = project.color}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(0,0,0,.75)'}
                >›</button>
              </div>
            )}

            {/* Dots */}
            {n > 1 && (
              <div style={{
                position: 'absolute', bottom: 10, left: 0, right: 0,
                display: 'flex', justifyContent: 'center', gap: 5, zIndex: 10,
              }}>
                {project.images.map((_, i) => (
                  <button key={i} onClick={() => setImgIdx(i)}
                    style={{
                      width: i === imgIdx ? 18 : 6, height: 6, borderRadius: 3,
                      border: 'none', padding: 0, cursor: 'pointer',
                      background: i === imgIdx ? project.color : `${project.color}50`,
                      boxShadow: i === imgIdx ? `0 0 8px ${project.color}` : 'none',
                      transition: 'all .3s',
                    }}
                  />
                ))}
              </div>
            )}

            {/* Bottom gradient */}
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0, height: 80, pointerEvents: 'none',
              background: 'linear-gradient(to top, var(--surface), transparent)',
            }} />
          </>
        ) : (
          <SkeletonPreview color={project.color} height={300} />
        )}
      </div>

      {/* ── CARD BODY ── */}
      <div className="relative z-10 p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between mb-3">
          <div>
            <span style={{ display: 'block', fontSize: '.58rem', fontFamily: 'Space Mono,monospace', letterSpacing: '.18em', textTransform: 'uppercase', color: project.color, marginBottom: 5 }}>
              {project.category}
            </span>
            <h3 className="font-bold text-xl font-grotesk" style={{ color: 'var(--ink)', lineHeight: 1.2 }}>
              {project.title}
            </h3>
            <p className="text-xs font-inter mt-0.5" style={{ color: 'var(--ink-3)' }}>{project.subtitle}</p>
          </div>
          <motion.div animate={hovered ? { rotate: -45, color: project.color } : { rotate: 0, color: 'var(--ink-3)' }} transition={{ duration: 0.3 }}>
            <ArrowIcon />
          </motion.div>
        </div>

        <p className="text-xs leading-relaxed flex-1 mb-4 font-inter" style={{ color: 'var(--ink-3)' }}>
          {project.description}
        </p>

        <div className="flex items-center justify-between pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
          <div className="flex flex-wrap gap-1.5">
            {project.tech.slice(0, 3).map(t => (
              <span key={t} className="skill-pill" style={{ fontSize: '.65rem' }}>{t}</span>
            ))}
            {project.tech.length > 3 && (
              <span className="skill-pill" style={{ fontSize: '.65rem' }}>+{project.tech.length - 3}</span>
            )}
          </div>
          <a
            href={project.github} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-grotesk font-medium px-3 py-1.5 rounded-full transition-all duration-300"
            style={{ color: 'var(--ink-3)', background: 'rgba(255,255,255,.04)', border: '1px solid var(--border)' }}
            onMouseEnter={e => { e.currentTarget.style.color = 'var(--ink)'; e.currentTarget.style.borderColor = `${project.color}50` }}
            onMouseLeave={e => { e.currentTarget.style.color = 'var(--ink-3)'; e.currentTarget.style.borderColor = 'var(--border)' }}
          >
            <GithubIcon /> Code
          </a>
        </div>
      </div>
    </motion.div>
  )
}

/* ─────────────────────────────────────────
   MAIN EXPORT
───────────────────────────────────────── */
export default function Projects() {
  const ref      = useRef(null)
  const inView   = useInView(ref, { once: true, margin: '-80px' })
  const featured = projects.find(p => p.featured)
  const rest     = projects.filter(p => !p.featured)

  return (
    <section id="projects" ref={ref} className="relative py-36 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="orb" style={{
          width: 1000, height: 1000,
          left: '50%', top: '50%', transform: 'translate(-50%,-50%)',
          background: 'radial-gradient(circle, rgba(124,106,247,.022) 0%, transparent 60%)',
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, x: -24 }} animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }} className="section-label"
        >Selected Work</motion.div>

        <div className="flex items-end justify-between mb-14 flex-wrap gap-4 mt-2">
          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: '110%' }} animate={inView ? { y: '0%' } : {}}
              transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="display-xl"
            >
              Projects that <span className="gradient-text">ship.</span>
            </motion.h2>
          </div>
          <motion.a
            href="https://github.com/Azizam1" target="_blank" rel="noopener noreferrer"
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.4 }}
            className="flex items-center gap-2 text-sm font-grotesk"
            style={{ color: 'var(--ink-3)' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--ink)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--ink-3)'}
          >
            <GithubIcon /> All repos ↗
          </motion.a>
        </div>

        {/* Featured */}
        {featured && (
          <div className="mb-8">
            <FeaturedCard project={featured} inView={inView} />
          </div>
        )}

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {rest.map((p, i) => <SmallCard key={p.id} project={p} index={i} inView={inView} />)}
        </div>
      </div>
    </section>
  )
}

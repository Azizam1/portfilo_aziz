import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

/* ── Approved 3-accent palette for categories ── */
const categories = [
  {
    id: 'languages',
    label: 'Languages',
    color: '#7C6AF7',        /* --violet */
    colorDim: 'rgba(124,106,247,0.12)',
    icon: '💻',
    skills: [
      { name: 'JavaScript', level: 90, desc: 'Web development standard',       iconClass: 'devicon-javascript-plain colored' },
      { name: 'TypeScript', level: 85, desc: 'Strict typing and interfaces',    iconClass: 'devicon-typescript-plain colored' },
      { name: 'Dart',       level: 88, desc: 'Flutter cross-platform apps',     iconClass: 'devicon-dart-plain colored' },
      { name: 'PHP',        level: 80, desc: 'Backend development and Laravel',  iconClass: 'devicon-php-plain colored' },
      { name: 'Java',       level: 75, desc: 'Object-oriented programming',     iconClass: 'devicon-java-plain colored' },
      { name: 'Python',     level: 70, desc: 'Scripting and AI integrations',   iconClass: 'devicon-python-plain colored' },
    ],
  },
  {
    id: 'frameworks',
    label: 'Frameworks',
    color: '#00C8F0',        /* --aurora */
    colorDim: 'rgba(0,200,240,0.10)',
    icon: '⚡',
    skills: [
      { name: 'Flutter',     level: 92, desc: 'Cross-platform mobile apps',      iconClass: 'devicon-flutter-plain colored' },
      { name: 'React.js',    level: 88, desc: 'Dynamic web user interfaces',     iconClass: 'devicon-react-original colored' },
      { name: 'Laravel',     level: 87, desc: 'Robust RESTful backend systems',  iconClass: 'devicon-laravel-original colored' },
      { name: 'Vue.js',      level: 82, desc: 'Flexible frontend views',         iconClass: 'devicon-vuejs-plain colored' },
      { name: 'Firebase',    level: 85, desc: 'Realtime database and auth',      iconClass: 'devicon-firebase-plain colored' },
      { name: 'GetX / Vuex', level: 80, desc: 'State management solutions',      iconClass: 'devicon-redux-original colored' },
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    color: '#E8971F',        /* --amber */
    colorDim: 'rgba(232,151,31,0.10)',
    icon: '🗄️',
    skills: [
      { name: 'MySQL',     level: 88, desc: 'Relational DB and SQL design',    iconClass: 'devicon-mysql-original colored' },
      { name: 'MongoDB',   level: 85, desc: 'NoSQL document store',            iconClass: 'devicon-mongodb-plain colored' },
      { name: 'Firestore', level: 84, desc: 'Cloud NoSQL document store',      iconClass: 'devicon-firebase-plain colored' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools & Design',
    color: '#9D94FF',        /* --violet-light */
    colorDim: 'rgba(157,148,255,0.10)',
    icon: '🛠️',
    skills: [
      { name: 'Git / GitHub', level: 90, desc: 'Version control and collaboration', iconClass: 'devicon-github-original' },
      { name: 'REST API',     level: 92, desc: 'Endpoints and middleware logic',    iconClass: 'devicon-fastapi-plain colored' },
      { name: 'UI/UX Design', level: 80, desc: 'Figma and responsive layouts',      iconClass: 'devicon-figma-plain colored' },
      { name: 'Scrum / UML',  level: 85, desc: 'Agile methodologies and design',    iconClass: 'devicon-trello-plain colored' },
      { name: 'Postman',      level: 88, desc: 'API testing and collections',       iconClass: 'devicon-postman-plain colored' },
    ],
  },
]

function AnimatedBar({ level, color, inView, delay }) {
  return (
    <div className="relative h-px rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,.05)', height: '3px' }}>
      <motion.div
        className="absolute inset-y-0 left-0 rounded-full"
        style={{ background: `linear-gradient(90deg, ${color}70, ${color})` }}
        initial={{ width: 0, opacity: 0 }}
        animate={inView ? { width: `${level}%`, opacity: 1 } : {}}
        transition={{ duration: 1.4, delay, ease: [0.23, 1, 0.32, 1] }}
      >
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,.28) 50%, transparent 100%)',
            animation: `shimmerPass 1.8s ease ${delay + 0.5}s forwards`,
          }}
        />
      </motion.div>
    </div>
  )
}

export default function Skills() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [active, setActive] = useState(0)

  const cat = categories[active]

  return (
    <section id="skills" ref={ref} className="relative py-36 overflow-hidden">
      {/* Background orb */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="orb" style={{
          width: 700, height: 700,
          right: -250, top: '50%', transform: 'translateY(-50%)',
          background: 'radial-gradient(circle, rgba(0,200,240,.045) 0%, transparent 65%)',
          animation: 'floatReverse 20s ease-in-out infinite',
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
          Technical Skills
        </motion.div>

        <div className="overflow-hidden mb-14 mt-2">
          <motion.h2
            initial={{ y: '110%' }}
            animate={inView ? { y: '0%' } : {}}
            transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="display-xl"
          >
            My <span className="gradient-text">tech stack</span>
          </motion.h2>
        </div>

        {/* Tab buttons */}
        <div className="flex flex-wrap gap-2.5 mb-12">
          {categories.map((c, i) => (
            <motion.button
              key={c.id}
              onClick={() => setActive(i)}
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.12 + i * 0.07, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium border font-grotesk transition-all duration-300"
              style={{
                ...(active === i
                  ? {
                      background: c.color,
                      color: '#fff',
                      border: `1px solid ${c.color}`,
                      boxShadow: `0 0 22px ${c.color}45, 0 4px 12px rgba(0,0,0,.28)`,
                    }
                  : {
                      background: 'rgba(255,255,255,.025)',
                      color: 'var(--ink-2)',
                      borderColor: 'var(--border)',
                    }
                ),
              }}
            >
              <span>{c.icon}</span> {c.label}
            </motion.button>
          ))}
        </div>

        {/* Skill content */}
        <div className="grid lg:grid-cols-2 gap-16">

          {/* Left: bars */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: -20, filter: 'blur(8px)' }}
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, x: 20, filter: 'blur(8px)' }}
              transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
              className="space-y-5"
            >
              {cat.skills.map((skill, i) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                  className="group cursor-default"
                >
                  <div className="flex items-end justify-between mb-2">
                    <div className="flex items-center gap-3">
                      {skill.iconClass && (
                        <div className="flex items-center justify-center flex-shrink-0 rounded-xl transition-all duration-300 group-hover:scale-110"
                          style={{
                            width: 38, height: 38,
                            background: `${cat.colorDim}`,
                            border: `1px solid ${cat.color}22`,
                            boxShadow: `0 0 0 0 ${cat.color}`,
                            transition: 'all .3s ease',
                          }}
                          onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 0 16px ${cat.color}45` }}
                          onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none' }}
                        >
                          <i className={`${skill.iconClass}`}
                            style={{ fontSize: 22, filter: 'brightness(1.15) contrast(1.05)' }} />
                        </div>
                      )}
                      <div>
                        <span
                          className="text-sm font-medium font-grotesk group-hover:text-[var(--ink)] transition-colors duration-300 block"
                          style={{ color: 'var(--ink-2)' }}
                        >
                          {skill.name}
                        </span>
                        <span
                          className="text-xs font-inter"
                          style={{ color: 'var(--ink-3)', fontSize: '.65rem' }}
                        >
                          {skill.desc}
                        </span>
                      </div>
                    </div>
                    <motion.span
                      className="text-xs font-mono-custom"
                      style={{ color: cat.color }}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.07 + 0.4 }}
                    >
                      {skill.level}%
                    </motion.span>
                  </div>
                  <AnimatedBar level={skill.level} color={cat.color} inView={inView} delay={i * 0.09} />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Right: Constellation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, filter: 'blur(12px)' }}
            animate={inView ? { opacity: 1, scale: 1, filter: 'blur(0px)' } : {}}
            transition={{ duration: 1, delay: 0.35, ease: [0.23, 1, 0.32, 1] }}
            className="flex items-center justify-center"
          >
            <div className="relative w-72 h-72">
              {/* Rings */}
              {[1, 0.75, 0.5, 0.25].map((s, i) => (
                <motion.div
                  key={i}
                  className="absolute rounded-full"
                  style={{
                    inset: `${(1 - s) * 50}%`,
                    border: `1px solid rgba(255,255,255,${0.04 + i * 0.01})`,
                  }}
                  animate={{
                    borderColor: `rgba(124,106,247,${0.07 + i * 0.02})`,
                  }}
                  transition={{ duration: 0.5 }}
                />
              ))}

              {/* Lines from center to nodes */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 288 288">
                <AnimatePresence mode="wait">
                  {cat.skills.map((skill, i) => {
                    const total = cat.skills.length
                    const angle = (i / total) * Math.PI * 2 - Math.PI / 2
                    const r     = (skill.level / 100) * 120
                    const x     = 144 + Math.cos(angle) * r
                    const y     = 144 + Math.sin(angle) * r
                    return (
                      <motion.line
                        key={`${active}-${i}`}
                        x1="144" y1="144" x2={x} y2={y}
                        stroke={cat.color}
                        strokeWidth="0.5"
                        strokeOpacity="0.28"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ delay: i * 0.08, duration: 0.6 }}
                      />
                    )
                  })}
                </AnimatePresence>
              </svg>

              {/* Center */}
              <div
                className="absolute w-4 h-4 rounded-full"
                style={{
                  left: '50%', top: '50%',
                  transform: 'translate(-50%, -50%)',
                  background: cat.color,
                  boxShadow: `0 0 22px ${cat.color}, 0 0 44px ${cat.color}45`,
                  animation: 'pulseGlow 2s ease-in-out infinite',
                }}
              />

              {/* Skill nodes */}
              <AnimatePresence mode="wait">
                {cat.skills.map((skill, i) => {
                  const total = cat.skills.length
                  const angle = (i / total) * Math.PI * 2 - Math.PI / 2
                  const r     = (skill.level / 100) * 120
                  const x     = Math.cos(angle) * r
                  const y     = Math.sin(angle) * r

                  return (
                    <motion.div
                      key={`${active}-${skill.name}`}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0 }}
                      transition={{ delay: i * 0.07, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
                      className="absolute group cursor-default"
                      style={{ left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)`, transform: 'translate(-50%, -50%)' }}
                    >
                      <motion.div
                        className="rounded-full"
                        style={{
                          width: '10px', height: '10px',
                          background: cat.color,
                          boxShadow: `0 0 10px ${cat.color}75`,
                        }}
                        whileHover={{ scale: 1.8, boxShadow: `0 0 20px ${cat.color}` }}
                        transition={{ duration: 0.25 }}
                      />
                      {/* Tooltip */}
                      <div
                        className="absolute whitespace-nowrap text-xs font-medium pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 px-2 py-1 rounded-lg glass font-grotesk"
                        style={{
                          top:    y > 0  ? '18px' : 'auto',
                          bottom: y <= 0 ? '18px' : 'auto',
                          left:   x > 0  ? '14px' : 'auto',
                          right:  x <= 0 ? '14px' : 'auto',
                          color: 'var(--ink)',
                          fontSize: '.65rem',
                        }}
                      >
                        {skill.name}
                      </div>
                    </motion.div>
                  )
                })}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* All-tech logo grid — Premium Animated */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.5, ease: [0.23, 1, 0.32, 1] }}
          className="mt-20 pt-10 border-t"
          style={{ borderColor: 'var(--border)' }}
        >
          {/* Animated header */}
          <div className="flex items-center gap-4 mb-10">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.6, ease: [0.23, 1, 0.32, 1] }}
              style={{ transformOrigin: 'left', height: 1, width: 40, background: 'linear-gradient(90deg, var(--violet), var(--aurora))', borderRadius: 2 }}
            />
            <motion.p
              initial={{ opacity: 0, x: 12 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="text-xs font-mono-custom uppercase tracking-widest"
              style={{ color: 'var(--ink-3)', letterSpacing: '.22em' }}
            >
              All Technologies
            </motion.p>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.6, ease: [0.23, 1, 0.32, 1] }}
              style={{ transformOrigin: 'right', height: 1, flex: 1, background: 'linear-gradient(90deg, var(--aurora), transparent)', borderRadius: 2 }}
            />
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4">
            {categories.flatMap(c => c.skills.map(s => ({ ...s, catColor: c.color, catColorDim: c.colorDim }))).map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.5, y: 30, filter: 'blur(10px)' }}
                animate={inView ? { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' } : {}}
                transition={{
                  delay: 0.65 + i * 0.045,
                  duration: 0.6,
                  ease: [0.34, 1.56, 0.64, 1],
                }}
                whileHover={{
                  y: -8,
                  scale: 1.06,
                  transition: { duration: 0.3, ease: [0.34, 1.56, 0.64, 1] },
                }}
                className="tech-logo-card group"
                style={{
                  '--card-color': skill.catColor,
                  '--card-dim': skill.catColorDim,
                }}
              >
                {/* Animated glow ring on hover */}
                <motion.div
                  className="absolute inset-0 rounded-[var(--radius-md)] pointer-events-none"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  style={{ boxShadow: `0 0 28px ${skill.catColor}30, 0 0 0 1px ${skill.catColor}25 inset` }}
                />

                <div className="tech-logo-icon-wrap">
                  <motion.i
                    className={`${skill.iconClass}`}
                    style={{ fontSize: 30, filter: 'brightness(1.15) contrast(1.05)', display: 'block' }}
                    whileHover={{ scale: 1.2, rotate: [0, -6, 6, 0] }}
                    transition={{ duration: 0.4 }}
                  />
                </div>
                <span className="tech-logo-label">{skill.name}</span>

                {/* Level indicator dot */}
                <div style={{
                  position: 'absolute', bottom: 6, right: 8,
                  width: 5, height: 5, borderRadius: '50%',
                  background: skill.catColor,
                  boxShadow: `0 0 6px ${skill.catColor}`,
                  opacity: 0.6,
                  animation: `pulseGlow ${1.5 + (i % 3) * 0.4}s ease-in-out infinite`,
                }} />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Certifications and Languages */}
        <div className="grid md:grid-cols-2 gap-6 mt-16 pt-10 border-t" style={{ borderColor: 'var(--border)' }}>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.23, 1, 0.32, 1] }}
            className="glass-card p-6"
          >
            <h3 className="font-bold text-base mb-5 flex items-center gap-2 font-grotesk" style={{ color: 'var(--ink)' }}>
              <span style={{ color: 'var(--amber)' }}>🏆</span> Certifications
            </h3>
            <ul className="space-y-4 font-inter" style={{ color: 'var(--ink-2)' }}>
              {[
                { title: 'Flutter & Firebase Developer',    org: 'Tharwat Academy · 2025' },
                { title: 'Introduction & Fundamentals of AI', org: 'LinkedIn Learning · 2025' },
                { title: 'Android Jetpack Compose',         org: 'Developer Training' },
                { title: 'AI in Civil Engineering',         org: 'Integration Certification' },
              ].map((cert) => (
                <li key={cert.title} className="flex items-start gap-2.5">
                  <span className="mt-0.5 font-mono-custom text-xs" style={{ color: 'var(--emerald)' }}>✓</span>
                  <div>
                    <p className="font-semibold text-sm font-grotesk" style={{ color: 'var(--ink)' }}>{cert.title}</p>
                    <p className="text-xs mt-0.5" style={{ color: 'var(--ink-3)' }}>{cert.org}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Languages */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.7, ease: [0.23, 1, 0.32, 1] }}
            className="glass-card p-6"
          >
            <h3 className="font-bold text-base mb-5 flex items-center gap-2 font-grotesk" style={{ color: 'var(--ink)' }}>
              <span style={{ color: 'var(--violet)' }}>🗣️</span> Languages
            </h3>
            <div className="space-y-5 font-inter">
              {[
                { name: 'French (Français)', level: '95%', label: 'Fluent' },
                { name: 'English (Anglais)',  level: '65%', label: 'Intermediate' },
              ].map((lang) => (
                <div key={lang.name}>
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold text-sm font-grotesk" style={{ color: 'var(--ink)' }}>{lang.name}</span>
                    <span className="text-xs font-mono-custom" style={{ color: 'var(--violet-light)' }}>{lang.label}</span>
                  </div>
                  <div className="rounded-full overflow-hidden" style={{ height: '3px', background: 'var(--border)' }}>
                    <div
                      className="h-full rounded-full"
                      style={{ width: lang.level, background: 'linear-gradient(90deg, var(--violet), var(--aurora))' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

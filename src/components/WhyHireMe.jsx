import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'

function AnimatedCounter({ value, duration = 1.8, delay = 0, suffix = "" }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-40px" })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    let startTimestamp = null
    const endValue = parseFloat(value)
    
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1)
      const currentCount = progress * endValue
      setCount(Number.isInteger(endValue) ? Math.floor(currentCount) : Number(currentCount.toFixed(1)))
      
      if (progress < 1) {
        window.requestAnimationFrame(step)
      } else {
        setCount(endValue)
      }
    }
    
    const timeout = setTimeout(() => {
      window.requestAnimationFrame(step)
    }, delay * 1000)

    return () => clearTimeout(timeout)
  }, [inView, value, duration, delay])

  return (
    <span ref={ref} className="font-grotesk font-bold display-md gradient-text-warm">
      {count}
      {suffix}
    </span>
  )
}

const strengths = [
  {
    icon: '⚡',
    title: 'Full-Stack Integration',
    desc: 'Bridges Laravel/Node.js backend architectures with React.js frontend interfaces and Flutter mobile applications for cohesive systems.',
    color: '#7C6AF7',
  },
  {
    icon: '🎯',
    title: 'Agile & Scrum Delivery',
    desc: 'Practiced Scrum cycles at VISS. Expert in sprint planning, UML mapping, and API design, turning business needs into code.',
    color: '#00C8F0',
  },
  {
    icon: '🔒',
    title: 'Security & Optimization',
    desc: 'Designs database schemas, implements JWT & Role-Based Access Control, and builds optimized, sub-second API endpoints.',
    color: '#10B981',
  },
  {
    icon: '🌱',
    title: 'Clean Architecture Mindset',
    desc: 'Adheres strictly to separation of concerns, writing clean, reusable components, and documenting API schemas.',
    color: '#E8971F',
  },
]

export default function WhyHireMe() {
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, margin: '-80px' })

  return (
    <section id="why-hire-me" ref={sectionRef} className="relative py-36 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="orb" style={{
          width: 800, height: 800,
          left: '-200px', top: '20%',
          background: 'radial-gradient(circle, rgba(124,106,247,0.03) 0%, transparent 65%)',
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="section-label"
        >
          Value Proposition
        </motion.div>

        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 mt-2">
          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: '110%' }}
              animate={inView ? { y: '0%' } : {}}
              transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="display-xl"
            >
              Why Hire <span className="gradient-text">Me?</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="text-sm font-inter leading-relaxed max-w-sm"
            style={{ color: 'var(--ink-2)' }}
          >
            I build performant systems designed for durability, speed, and great user experience.
          </motion.p>
        </div>

        {/* Strengths Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {strengths.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.12, ease: [0.23, 1, 0.32, 1] }}
              className="glass-card p-6 flex flex-col gap-4 relative group"
              style={{ borderRadius: 'var(--radius-md)' }}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-lg"
                style={{
                  background: `radial-gradient(circle at 10% 10%, ${s.color}08 0%, transparent 60%)`,
                  border: '1px solid rgba(255,255,255,0.03)',
                }}
              />
              <div className="text-3xl">{s.icon}</div>
              <h3 className="font-semibold text-lg font-grotesk" style={{ color: 'var(--ink)' }}>
                {s.title}
              </h3>
              <p className="text-xs leading-relaxed font-inter flex-grow" style={{ color: 'var(--ink-2)' }}>
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Animated Counters Block */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 p-8 md:p-12 glass rounded-2xl relative overflow-hidden"
          style={{ border: '1px solid var(--border)' }}>
          {/* Subtle decoration lines */}
          <div className="absolute inset-x-0 bottom-0 h-1"
            style={{ background: 'linear-gradient(90deg, var(--violet), var(--aurora), var(--amber))', opacity: 0.3 }} />
          
          <div className="flex flex-col items-center text-center">
            <AnimatedCounter value={3} suffix="+" />
            <span className="text-xs font-mono-custom uppercase mt-3" style={{ color: 'var(--ink-3)', letterSpacing: '0.12em' }}>
              Years Dev Experience
            </span>
          </div>

          <div className="flex flex-col items-center text-center">
            <AnimatedCounter value={10} suffix="+" />
            <span className="text-xs font-mono-custom uppercase mt-3" style={{ color: 'var(--ink-3)', letterSpacing: '0.12em' }}>
              Shipped Projects
            </span>
          </div>

          <div className="flex flex-col items-center text-center">
            <AnimatedCounter value={15} suffix="+" />
            <span className="text-xs font-mono-custom uppercase mt-3" style={{ color: 'var(--ink-3)', letterSpacing: '0.12em' }}>
              Tech &amp; Frameworks
            </span>
          </div>

          <div className="flex flex-col items-center text-center">
            <AnimatedCounter value={2500} suffix="+" />
            <span className="text-xs font-mono-custom uppercase mt-3" style={{ color: 'var(--ink-3)', letterSpacing: '0.12em' }}>
              Hours of Coding
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

import { useRef, useState } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'

const reviews = [
  {
    quote: "During his PFE internship, Mohamed Aziz showed outstanding technical capabilities in Flutter, React, and Laravel. He structured the API gateway and designed secure JWT database logic. His proactive agile collaboration made him a key team contributor.",
    author: "Skander H.",
    role: "Project Advisor / Tech Lead",
    company: "VISS",
    color: "#7C6AF7",
    avatar: "💼",
  },
  {
    quote: "Aziz built our ordering application with extreme precision. The code was modular, clean, and delivered ahead of schedule. His responsiveness, agile reports, and professional approach made the collaboration seamless.",
    author: "Khaled B.",
    role: "E-Commerce Founder",
    company: "Freelance Client",
    color: "#00C8F0",
    avatar: "🚀",
  },
  {
    quote: "Aziz was one of our most distinguished students in the Information Systems Development department. His PFE project (ASTABIN) stood out for its clean UML planning, Laravel REST structures, and robust security implementation.",
    author: "Prof. Anis M.",
    role: "Academic Supervisor / Department Head",
    company: "ISET Sfax",
    color: "#10B981",
    avatar: "🎓",
  },
]

export default function Testimonials() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [active, setActive] = useState(0)

  return (
    <section id="testimonials" ref={ref} className="relative py-36 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="orb" style={{
          width: 800, height: 800,
          left: '50%', top: '50%', transform: 'translate(-50%,-50%)',
          background: 'radial-gradient(circle, rgba(124,106,247,0.02) 0%, transparent 65%)',
        }} />
      </div>

      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-label inline-block"
        >
          Recommendations
        </motion.div>

        {/* Title */}
        <div className="overflow-hidden mb-16 mt-2">
          <motion.h2
            initial={{ y: '110%' }}
            animate={inView ? { y: '0%' } : {}}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="display-xl"
          >
            Endorsements &amp; <span className="gradient-text">Feedback</span>
          </motion.h2>
        </div>

        {/* Card slider */}
        <div className="relative min-h-[320px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.96 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="glass p-8 md:p-12 text-left relative overflow-hidden"
              style={{
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border)',
                boxShadow: `0 30px 80px rgba(0,0,0,0.4), 0 0 40px ${reviews[active].color}08`,
              }}
            >
              {/* Quote Mark Watermark */}
              <div className="absolute right-6 top-2 text-[10rem] font-serif leading-none select-none pointer-events-none opacity-[0.035]"
                style={{ color: reviews[active].color }}>
                “
              </div>

              {/* Body */}
              <p className="text-base md:text-lg leading-relaxed italic mb-8 font-inter" style={{ color: 'var(--ink)' }}>
                "{reviews[active].quote}"
              </p>

              {/* Author Footer */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-xl bg-white/[0.04]"
                  style={{ border: `1px solid ${reviews[active].color}35`, boxShadow: `0 0 16px ${reviews[active].color}12` }}>
                  {reviews[active].avatar}
                </div>
                <div>
                  <h4 className="font-bold text-sm font-grotesk" style={{ color: 'var(--ink)' }}>
                    {reviews[active].author}
                  </h4>
                  <p className="text-xs font-inter" style={{ color: 'var(--ink-2)' }}>
                    {reviews[active].role} at <span style={{ color: reviews[active].color, fontWeight: 500 }}>{reviews[active].company}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots Navigator */}
        <div className="flex justify-center gap-3 mt-8">
          {reviews.map((item, idx) => (
            <button
              key={idx}
              onClick={() => setActive(idx)}
              style={{
                width: idx === active ? 32 : 10,
                height: 10,
                borderRadius: 5,
                padding: 0,
                border: 'none',
                cursor: 'pointer',
                background: idx === active ? item.color : 'rgba(255,255,255,0.15)',
                boxShadow: idx === active ? `0 0 12px ${item.color}` : 'none',
                transition: 'all 0.35s var(--ease-out)',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

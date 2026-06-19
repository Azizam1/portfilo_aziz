import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

// Helper to generate mock Git contribution squares
const generateContributions = () => {
  const weeks = 36
  const days = 7
  const grid = []
  for (let w = 0; w < weeks; w++) {
    const week = []
    for (let d = 0; d < days; d++) {
      // higher probability of contributions mid-week
      const r = Math.random()
      let level = 0
      if (r > 0.85) level = 4 // dark violet/aurora
      else if (r > 0.65) level = 3
      else if (r > 0.4) level = 2
      else if (r > 0.15) level = 1
      week.push(level)
    }
    grid.push(week)
  }
  return grid
}

const colorsByLevel = {
  0: 'rgba(255,255,255,0.02)',
  1: 'rgba(124,106,247,0.15)',
  2: 'rgba(124,106,247,0.35)',
  3: 'rgba(124,106,247,0.65)',
  4: 'rgba(124,106,247,0.95)',
}

const languages = [
  { name: 'JavaScript & React.js', pct: 45, color: '#7C6AF7', icon: '⚛️' },
  { name: 'Flutter & Dart', pct: 28, color: '#00C8F0', icon: '📱' },
  { name: 'Laravel & PHP', pct: 17, color: '#E8971F', icon: '☕' },
  { name: 'MongoDB & MySQL', pct: 10, color: '#10B981', icon: '💾' },
]

export default function GithubStats() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const contributionsGrid = generateContributions()

  return (
    <section id="github-stats" ref={ref} className="relative py-36 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="orb" style={{
          width: 700, height: 700,
          right: '-200px', top: '10%',
          background: 'radial-gradient(circle, rgba(0,200,240,0.025) 0%, transparent 65%)',
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="section-label"
        >
          Activity metrics
        </motion.div>

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 mt-2">
          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: '110%' }}
              animate={inView ? { y: '0%' } : {}}
              transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="display-xl"
            >
              Code <span className="gradient-text-cyan">Analytics.</span>
            </motion.h2>
          </div>
          <motion.a
            href="https://github.com/Azizam1"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
            className="flex items-center gap-2 text-sm font-grotesk btn-ghost px-4 py-2 rounded-full"
            style={{ border: '1px solid var(--border)' }}
          >
            Visit Github Profile ↗
          </motion.a>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Left panel: stats & contributions grid */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            
            {/* Stats row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { title: 'Contributions', count: '1,429', label: 'Last 12 months', color: 'var(--violet)' },
                { title: 'Public Repos', count: '28', label: 'Active repositories', color: 'var(--aurora)' },
                { title: 'Commits pushed', count: '1,080', label: 'Direct commits', color: 'var(--amber)' },
                { title: 'PRs Merged', count: '46', label: 'Collaborative merges', color: 'var(--emerald)' },
              ].map((card, idx) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="glass-card p-5 relative overflow-hidden"
                  style={{ borderRadius: 'var(--radius-md)' }}
                >
                  <div className="absolute top-0 left-0 w-1.5 h-full" style={{ background: card.color }} />
                  <p className="text-[10px] font-mono-custom uppercase tracking-wider" style={{ color: 'var(--ink-3)' }}>
                    {card.title}
                  </p>
                  <h4 className="text-2xl font-bold font-grotesk mt-2 mb-1" style={{ color: 'var(--ink)' }}>
                    {card.count}
                  </h4>
                  <p className="text-[11px] font-inter" style={{ color: 'var(--ink-2)' }}>
                    {card.label}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Heatmap Grid card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="glass-card p-6 flex flex-col gap-5"
              style={{ borderRadius: 'var(--radius-lg)' }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ background: 'var(--violet)', boxShadow: '0 0 8px var(--violet)' }} />
                  <h3 className="font-semibold text-sm font-grotesk" style={{ color: 'var(--ink)' }}>
                    Contributions Calendar
                  </h3>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] font-mono-custom" style={{ color: 'var(--ink-3)' }}>
                  <span>Less</span>
                  {[0, 1, 2, 3, 4].map(l => (
                    <div key={l} className="w-2.5 h-2.5 rounded-sm" style={{ background: colorsByLevel[l] }} />
                  ))}
                  <span>More</span>
                </div>
              </div>

              {/* Scrollable grid container */}
              <div className="overflow-x-auto pb-2 scrollbar-thin">
                <div className="flex gap-[4px] min-w-[580px]">
                  {contributionsGrid.map((week, wIdx) => (
                    <div key={wIdx} className="flex flex-col gap-[4px]">
                      {week.map((level, dIdx) => (
                        <motion.div
                          key={dIdx}
                          whileHover={{ scale: 1.35, zIndex: 5 }}
                          className="w-[12px] h-[12px] rounded-[2px] transition-colors duration-250 cursor-pointer"
                          style={{
                            background: colorsByLevel[level],
                            border: '1px solid rgba(255, 255, 255, 0.015)',
                          }}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right panel: Languages breakdown */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="lg:col-span-4 glass-card p-6 flex flex-col justify-between"
            style={{ borderRadius: 'var(--radius-lg)' }}
          >
            <div>
              <div className="flex items-center gap-2 mb-6">
                <span className="w-2 h-2 rounded-full" style={{ background: 'var(--aurora)', boxShadow: '0 0 8px var(--aurora)' }} />
                <h3 className="font-semibold text-sm font-grotesk" style={{ color: 'var(--ink)' }}>
                  Technology Breakdown
                </h3>
              </div>

              <div className="space-y-5">
                {languages.map((l) => (
                  <div key={l.name} className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-inter">
                      <span className="flex items-center gap-2 font-medium" style={{ color: 'var(--ink-2)' }}>
                        <span>{l.icon}</span> {l.name}
                      </span>
                      <span className="font-mono-custom" style={{ color: 'var(--ink)' }}>{l.pct}%</span>
                    </div>
                    {/* Progress Bar Track */}
                    <div className="h-2 w-full rounded-full bg-white/[0.02] overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.03)' }}>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${l.pct}%` } : {}}
                        transition={{ duration: 1.2, delay: 0.5, ease: 'easeOut' }}
                        className="h-full rounded-full"
                        style={{ background: l.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t text-[11px] leading-relaxed font-inter" style={{ borderColor: 'var(--border)', color: 'var(--ink-3)' }}>
              Metrics compiled from GitHub profile repositories, freelance source bases, and academic project commits.
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

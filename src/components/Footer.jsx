import { motion } from 'framer-motion'

const socialLinks = [
  {
    href: 'https://github.com/Azizam1',
    label: 'GitHub',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
    color: '#7C6AF7',
  },
  {
    href: 'https://www.linkedin.com/in/mohamed-aziz-hadj-hassine-1b4892289',
    label: 'LinkedIn',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
      </svg>
    ),
    color: '#00C8F0',
  },
  {
    href: 'https://instagram.com/mouha_medazyyz',
    label: 'Instagram',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
    color: '#E8971F',
  },
]

export default function Footer() {
  const year = new Date().getFullYear()

  const handleScrollTop = (e) => {
    e.preventDefault()
    window.__lenis?.scrollTo(0, { duration: 1.6 })
  }

  return (
    <footer className="relative py-20 overflow-hidden" style={{ borderTop: '1px solid var(--border)', background: 'rgba(5,5,7,0.7)' }}>
      {/* Top Animated line */}
      <motion.div
        className="absolute top-0 left-1/2 -translate-x-1/2 h-px"
        style={{
          width: '70%',
          background: 'linear-gradient(90deg, transparent, var(--violet), var(--aurora), transparent)',
          opacity: 0.5,
        }}
        animate={{ opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-12 gap-10 mb-14">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <a href="#" onClick={handleScrollTop} className="font-grotesk font-bold text-xl inline-block">
              <span style={{ color: 'var(--ink)' }}>MA</span>
              <span className="gradient-text">.</span>
            </a>
            <p className="text-xs leading-relaxed max-w-sm font-inter" style={{ color: 'var(--ink-2)' }}>
              Full Stack developer specializing in designing and building performant, secure, and intuitive web and mobile solutions. Open for junior positions and software developer roles.
            </p>
          </div>

          {/* Quick Links Col */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-mono-custom text-[10px] tracking-widest uppercase" style={{ color: 'var(--ink-3)' }}>
              Navigation
            </h4>
            <div className="flex flex-col gap-2 text-xs font-grotesk font-medium">
              {[
                { label: 'About', href: '#about' },
                { label: 'Skills', href: '#skills' },
                { label: 'Projects', href: '#projects' },
                { label: 'Experience', href: '#experience' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault()
                    const el = document.querySelector(link.href)
                    if (el) window.__lenis?.scrollTo(el, { offset: -72, duration: 1.5 })
                  }}
                  className="transition-colors duration-200"
                  style={{ color: 'var(--ink-2)' }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--ink)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--ink-2)'}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Socials & Contact Col */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-mono-custom text-[10px] tracking-widest uppercase" style={{ color: 'var(--ink-3)' }}>
              Social &amp; Contact
            </h4>
            
            {/* Social Links Row */}
            <div className="flex gap-4">
              {socialLinks.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.05 }}
                  className="w-10 h-10 rounded-full flex items-center justify-center bg-white/[0.03] transition-all duration-300"
                  style={{
                    color: 'var(--ink-2)',
                    border: '1px solid var(--border)',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = link.color
                    e.currentTarget.style.color = 'var(--ink)'
                    e.currentTarget.style.boxShadow = `0 0 16px ${link.color}25`
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'var(--border)'
                    e.currentTarget.style.color = 'var(--ink-2)'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                >
                  {link.icon}
                </motion.a>
              ))}
            </div>
            <p className="text-xs font-mono-custom" style={{ color: 'var(--ink-2)' }}>
              medazih447@gmail.com
            </p>
          </div>
        </div>

        {/* Separator */}
        <div className="w-full h-px mb-8" style={{ background: 'var(--border)' }} />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] font-inter text-center sm:text-left" style={{ color: 'var(--ink-3)' }}>
            Designed &amp; built by <span style={{ color: 'var(--ink-2)' }}>Mohamed Aziz Hadj Hassine</span> · {year}
          </p>
          <a
            href="#"
            onClick={handleScrollTop}
            className="text-[11px] font-mono-custom uppercase tracking-wider transition-colors duration-250 flex items-center gap-1.5"
            style={{ color: 'var(--ink-3)' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--ink)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--ink-3)'}
          >
            Back to Top 
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M18 15l-6-6-6 6" />
            </svg>
          </a>
        </div>

        {/* Large stylized background watermark */}
        <div
          className="mt-10 text-center select-none pointer-events-none overflow-hidden"
          style={{
            fontSize: 'clamp(3rem, 10vw, 10rem)',
            fontFamily: 'Space Grotesk, sans-serif',
            fontWeight: 700,
            letterSpacing: '-0.04em',
            color: 'transparent',
            WebkitTextStroke: '1.2px rgba(255,255,255,0.025)',
            lineHeight: 1.1,
          }}
        >
          HADJ HASSINE
        </div>
      </div>
    </footer>
  )
}

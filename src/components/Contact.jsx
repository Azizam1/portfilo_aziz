import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const socials = [
  {
    label: 'GitHub',
    href: 'https://github.com/Azizam1',
    brandColor: '#ffffff',
    idleColor: 'var(--ink-2)',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/mohamed-aziz-hadj-hassine-1b4892289',
    brandColor: '#0A66C2',
    idleColor: 'var(--ink-2)',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: 'https://instagram.com/mouha_medazyyz',
    brandColor: '#E1306C',
    idleColor: 'var(--ink-2)',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
]

export default function Contact() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [form, setForm]               = useState({ name: '', email: '', message: '' })
  const [state, setState]             = useState('idle')
  const [copied, setCopied]           = useState(false)
  const [focusedField, setFocusedField] = useState(null)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setState('sending')
    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`)
    const body    = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)
    window.open(`mailto:medazih447@gmail.com?subject=${subject}&body=${body}`)
    setTimeout(() => setState('sent'), 900)
  }

  const copyEmail = () => {
    navigator.clipboard.writeText('medazih447@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
  }
  const itemVariants = {
    hidden: { opacity: 0, y: 28, filter: 'blur(8px)' },
    show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] } },
  }

  return (
    <section id="contact" ref={ref} className="relative py-36 overflow-hidden">
      {/* Orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="orb" style={{
          width: 800, height: 800,
          right: -300, bottom: -200,
          background: 'radial-gradient(circle, rgba(124,106,247,.08) 0%, transparent 65%)',
          animation: 'float 16s ease-in-out infinite',
        }} />
        <div className="orb" style={{
          width: 500, height: 500,
          left: -150, top: '20%',
          background: 'radial-gradient(circle, rgba(0,200,240,.045) 0%, transparent 65%)',
          animation: 'floatReverse 20s ease-in-out infinite',
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12">

        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          className="section-label"
        >
          Get In Touch
        </motion.div>

        {/* Big headline — now uses display-xl consistently */}
        <div className="mb-20 mt-2">
          <div className="overflow-hidden mb-1">
            <motion.h2
              initial={{ y: '110%' }}
              animate={inView ? { y: '0%' } : {}}
              transition={{ duration: 1.1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="display-xl font-grotesk"
              style={{ color: 'var(--ink)' }}
            >
              Let's build
            </motion.h2>
          </div>
          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: '110%' }}
              animate={inView ? { y: '0%' } : {}}
              transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="display-xl gradient-text"
            >
              something great.
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
            className="mt-6 text-base max-w-lg leading-relaxed font-inter"
            style={{ color: 'var(--ink-2)' }}
          >
            Open to opportunities, collaborations and interesting projects.
            I'll respond within 24 hours.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">

          {/* ── Form ── */}
          <motion.form
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              {['name', 'email'].map((field) => (
                <motion.div key={field} variants={itemVariants}>
                  <label
                    className="block mb-2 font-mono-custom uppercase"
                    style={{ fontSize: '.6rem', letterSpacing: '.2em', color: 'var(--ink-3)' }}
                  >
                    {field === 'name' ? 'Your Name' : 'Email Address'}
                  </label>
                  <input
                    name={field}
                    type={field === 'email' ? 'email' : 'text'}
                    value={form[field]}
                    onChange={handleChange}
                    onFocus={() => setFocusedField(field)}
                    onBlur={() => setFocusedField(null)}
                    required
                    placeholder={field === 'name' ? 'John Doe' : 'john@email.com'}
                    className="contact-input"
                  />
                </motion.div>
              ))}
            </div>

            <motion.div variants={itemVariants}>
              <label
                className="block mb-2 font-mono-custom uppercase"
                style={{ fontSize: '.6rem', letterSpacing: '.2em', color: 'var(--ink-3)' }}
              >
                Message
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                required rows={6}
                placeholder="Tell me about your project..."
                className="contact-input resize-none"
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <motion.button
                type="submit"
                disabled={state !== 'idle'}
                whileHover={state === 'idle' ? { scale: 1.02, y: -2 } : {}}
                whileTap={state === 'idle' ? { scale: 0.98 } : {}}
                className="w-full py-4 rounded-xl font-semibold text-white relative overflow-hidden font-grotesk"
                style={{
                  background: state === 'sent'
                    ? 'linear-gradient(135deg, var(--emerald), #0d9669)'
                    : 'linear-gradient(135deg, var(--violet), #6357e8, #009cbb)',
                  backgroundSize: '200% 200%',
                  animation: state === 'idle' ? 'gradientShift 3s ease infinite' : 'none',
                  boxShadow: state === 'sent'
                    ? '0 0 32px rgba(16,185,129,.28)'
                    : '0 0 32px rgba(124,106,247,.28)',
                  transition: 'background .5s ease, box-shadow .5s ease',
                  borderRadius: 'var(--radius-md)',
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.span
                    key={state}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex items-center justify-center gap-2"
                  >
                    {state === 'sent' ? '✓ Message sent!' : state === 'sending' ? 'Opening mail...' : (
                      <>
                        Send Message
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      </>
                    )}
                  </motion.span>
                </AnimatePresence>
              </motion.button>
            </motion.div>
          </motion.form>

          {/* ── Info panel ── */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
            className="space-y-5"
          >
            {/* Email card */}
            <motion.div
              variants={itemVariants}
              onClick={copyEmail}
              className="glass-card p-6 cursor-pointer group relative overflow-hidden"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[var(--radius-lg)]"
                style={{ background: 'radial-gradient(ellipse at 30% 50%, rgba(124,106,247,.065) 0%, transparent 60%)' }}
              />
              <div className="relative">
                <p className="mb-2 font-mono-custom uppercase" style={{ fontSize: '.6rem', letterSpacing: '.2em', color: 'var(--ink-3)' }}>
                  Email
                </p>
                <div className="flex items-center justify-between">
                  <span
                    className="font-semibold text-base group-hover:text-[var(--violet-light)] transition-colors duration-300 font-grotesk"
                    style={{ color: 'var(--ink)' }}
                  >
                    medazih447@gmail.com
                  </span>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={copied ? 'copied' : 'copy'}
                      initial={{ opacity: 0, scale: 0.8, y: 4 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.8, y: -4 }}
                      transition={{ duration: 0.25 }}
                      className="text-xs font-medium font-mono-custom"
                      style={{ color: copied ? 'var(--emerald)' : 'var(--ink-3)', fontSize: '.65rem' }}
                    >
                      {copied ? '✓ Copied' : 'Click to copy'}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>

            {/* Location & Contact */}
            <motion.div variants={itemVariants} className="glass-card p-6">
              <p className="mb-2 font-mono-custom uppercase" style={{ fontSize: '.6rem', letterSpacing: '.2em', color: 'var(--ink-3)' }}>
                Location &amp; Phone
              </p>
              <p className="font-semibold text-base mb-0.5 font-grotesk" style={{ color: 'var(--ink)' }}>
                Zaghouan, Tunis, Tunisia 🇹🇳
              </p>
              <p className="text-sm font-semibold mb-2 font-mono-custom" style={{ color: 'var(--violet-light)' }}>
                +216 58543227
              </p>
              <p className="text-sm font-inter" style={{ color: 'var(--ink-3)' }}>
                Available for local &amp; remote work worldwide
              </p>
            </motion.div>

            {/* Socials — brand color on hover only */}
            <motion.div variants={itemVariants}>
              <p className="mb-4 font-mono-custom uppercase" style={{ fontSize: '.6rem', letterSpacing: '.2em', color: 'var(--ink-3)' }}>
                Find me on
              </p>
              <div className="flex flex-wrap gap-3">
                {socials.map((s) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2.5 px-4 py-3 rounded-xl glass-card group"
                    style={{ borderRadius: 'var(--radius-md)' }}
                    whileHover={{ y: -5, scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                    onMouseEnter={(e) => {
                      const icon = e.currentTarget.querySelector('.social-icon')
                      if (icon) icon.style.color = s.brandColor
                      e.currentTarget.style.borderColor = `${s.brandColor}42`
                      e.currentTarget.style.boxShadow = `0 8px 24px ${s.brandColor}18`
                    }}
                    onMouseLeave={(e) => {
                      const icon = e.currentTarget.querySelector('.social-icon')
                      if (icon) icon.style.color = 'var(--ink-2)'
                      e.currentTarget.style.borderColor = ''
                      e.currentTarget.style.boxShadow = ''
                    }}
                  >
                    <span
                      className="social-icon transition-colors duration-300"
                      style={{ color: 'var(--ink-2)' }}
                    >
                      {s.icon}
                    </span>
                    <span className="text-sm font-medium font-grotesk" style={{ color: 'var(--ink-2)' }}>
                      {s.label}
                    </span>
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Availability */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-3 p-4 rounded-2xl border"
              style={{ borderColor: 'rgba(16,185,129,.2)', background: 'rgba(16,185,129,.038)', borderRadius: 'var(--radius-md)' }}
            >
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span
                  className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                  style={{ background: 'var(--emerald)' }}
                />
                <span
                  className="relative inline-flex rounded-full h-2.5 w-2.5"
                  style={{ background: 'var(--emerald)', boxShadow: '0 0 10px var(--emerald)' }}
                />
              </span>
              <span className="text-sm font-medium font-grotesk" style={{ color: 'var(--emerald)' }}>
                Currently available for new projects
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

const navLinks = [
  { label: 'About',      href: '#about' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact',    href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled]         = useState(false)
  const [menuOpen, setMenuOpen]         = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActiveSection(e.target.id) })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    document.querySelectorAll('section[id]').forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const handleNav = (e, href) => {
    e.preventDefault()
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) window.__lenis?.scrollTo(el, { offset: -72, duration: 1.5 })
  }

  return (
    <motion.nav
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1], delay: 0.15 }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">

        {/* Logo */}
        <motion.a
          href="#"
          onClick={(e) => { e.preventDefault(); window.__lenis?.scrollTo(0, { duration: 1.5 }) }}
          className="relative group"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span
            className="font-bold text-xl tracking-tight font-grotesk"
            style={{ color: 'var(--ink)' }}
          >
            MA<span className="gradient-text">.</span>
          </span>
          <div
            className="absolute -inset-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{ background: 'rgba(124,106,247,.07)' }}
          />
        </motion.a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNav(e, link.href)}
              className={`nav-link ${activeSection === link.href.slice(1) ? 'active' : ''}`}
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 + i * 0.07, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            >
              {link.label}
            </motion.a>
          ))}
        </div>

        {/* CTA */}
        <motion.a
          href="mailto:medazih447@gmail.com"
          className="hidden md:flex nav-cta"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
        >
          Hire Me
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </motion.a>

        {/* Hamburger */}
        <button
          className="md:hidden p-2 flex flex-col gap-1.5"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="block origin-center rounded-full"
              style={{ background: 'var(--ink-2)', height: '1.5px' }}
              animate={{
                rotate: menuOpen ? (i === 0 ? 45 : i === 2 ? -45 : 0) : 0,
                y: menuOpen ? (i === 0 ? 9 : i === 2 ? -9 : 0) : 0,
                opacity: menuOpen && i === 1 ? 0 : 1,
                width: menuOpen ? '24px' : (i === 1 ? '16px' : '24px'),
              }}
              transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
            />
          ))}
        </button>
      </div>

      {/* Mobile drawer */}
      <motion.div
        initial={false}
        animate={{ height: menuOpen ? 'auto' : 0, opacity: menuOpen ? 1 : 0 }}
        transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
        className="md:hidden overflow-hidden absolute left-0 right-0 top-full glass"
        style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}
      >
        <div className="px-6 py-6 flex flex-col gap-5">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNav(e, link.href)}
              initial={{ x: -20, opacity: 0 }}
              animate={menuOpen ? { x: 0, opacity: 1 } : {}}
              transition={{ delay: i * 0.06, duration: 0.4 }}
              className="text-base font-medium font-grotesk"
              style={{ color: 'var(--ink-2)' }}
            >
              {link.label}
            </motion.a>
          ))}
          <a
            href="mailto:medazih447@gmail.com"
            className="btn-primary mt-2 justify-center"
          >
            Hire Me
          </a>
        </div>
      </motion.div>
    </motion.nav>
  )
}

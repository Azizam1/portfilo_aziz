import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function RecruiterCTA() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  
  const [cvState, setCvState] = useState('idle') // idle, loading, success
  const [progress, setProgress] = useState(0)
  const [copied, setCopied] = useState(false)

  const handleDownload = () => {
    if (cvState !== 'idle') return
    
    setCvState('loading')
    setProgress(0)
    
    // Simulate loading progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setCvState('success')
          
          // Trigger actual download of a file named CV.pdf
          const link = document.createElement('a')
          link.href = '/Mohamed_Aziz_Hadj_Hassine_CV.pdf'
          link.download = 'Mohamed_Aziz_Hadj_Hassine_CV.pdf'
          document.body.appendChild(link)
          link.click()
          document.body.removeChild(link)
          
          // Reset back to idle after a delay
          setTimeout(() => {
            setCvState('idle')
          }, 3000)
          
          return 100
        }
        return prev + 10
      })
    }, 120)
  }

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('medazih447@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  return (
    <section id="recruiter-cta" ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="orb" style={{
          width: 900, height: 900,
          left: '50%', top: '50%', transform: 'translate(-50%,-50%)',
          background: 'radial-gradient(circle, rgba(124,106,247,0.04) 0%, transparent 65%)',
        }} />
        {/* Glow boarder lines */}
        <div className="absolute top-0 inset-x-0 h-[1px]" style={{ background: 'linear-gradient(90deg, transparent 0%, var(--border) 20%, var(--border) 80%, transparent 100%)' }} />
      </div>

      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <div className="glass p-8 md:p-14 rounded-[var(--radius-xl)] relative overflow-hidden text-center flex flex-col items-center gap-8"
          style={{ border: '1px solid var(--border)', boxShadow: '0 40px 100px rgba(0,0,0,0.5), 0 0 80px rgba(124,106,247,0.03) inset' }}>
          
          {/* Pulsing indicator */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={inView ? { scale: 1, opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--emerald-dim)] border"
            style={{ borderColor: 'rgba(16,185,129,0.2)' }}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--emerald)] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--emerald)]" />
            </span>
            <span className="font-mono-custom text-[10px] tracking-widest uppercase text-[var(--emerald)]">
              Open to new opportunities
            </span>
          </motion.div>

          {/* Heading */}
          <div className="space-y-3 max-w-2xl">
            <h2 className="display-md font-grotesk" style={{ color: 'var(--ink)' }}>
              Looking for a <span className="gradient-text">Full Stack Developer?</span>
            </h2>
            <p className="text-sm font-inter leading-relaxed" style={{ color: 'var(--ink-2)' }}>
              Let's create robust, secure, and user-centric software systems together. Download my resume below, send an email, or connect with me directly.
            </p>
          </div>

          {/* Recruiter Actions Grid */}
          <div className="flex flex-col sm:flex-row gap-4 w-full justify-center max-w-2xl mt-4">
            
            {/* Download CV with Animated States */}
            <button
              onClick={handleDownload}
              disabled={cvState !== 'idle'}
              className="relative overflow-hidden flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-sm font-semibold text-white font-grotesk transition-all duration-300 w-full sm:w-auto"
              style={{
                background: cvState === 'success' ? 'var(--emerald)' : 'var(--violet)',
                boxShadow: cvState === 'success' ? '0 0 30px rgba(16,185,129,0.35)' : '0 0 30px rgba(124,106,247,0.35)',
                cursor: cvState === 'idle' ? 'pointer' : 'default',
              }}
            >
              {/* Progress track */}
              {cvState === 'loading' && (
                <div
                  className="absolute inset-y-0 left-0 bg-white/[0.08] transition-all duration-100 ease-out"
                  style={{ width: `${progress}%` }}
                />
              )}

              {/* Text content per state */}
              {cvState === 'idle' && (
                <>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
                  </svg>
                  <span>Download Resume (CV)</span>
                </>
              )}

              {cvState === 'loading' && (
                <span className="font-mono-custom text-xs">
                  Generating PDF... {progress}%
                </span>
              )}

              {cvState === 'success' && (
                <>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>Downloaded Successfully!</span>
                </>
              )}
            </button>

            {/* Copy Email Button */}
            <button
              onClick={handleCopyEmail}
              className="flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-sm font-semibold glass text-white font-grotesk transition-all duration-300 hover:border-[var(--violet-light)] hover:bg-white/[0.04] w-full sm:w-auto"
              style={{ border: '1px solid var(--border)' }}
            >
              {copied ? (
                <>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--emerald)" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span style={{ color: 'var(--emerald)' }}>Email Copied!</span>
                </>
              ) : (
                <>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                  </svg>
                  <span>Copy Email Address</span>
                </>
              )}
            </button>
          </div>

          {/* Quick social links row */}
          <div className="flex gap-8 items-center text-xs font-mono-custom uppercase mt-4" style={{ color: 'var(--ink-3)' }}>
            <a href="https://www.linkedin.com/in/mohamed-aziz-hadj-hassine-1b4892289" target="_blank" rel="noopener noreferrer"
              className="hover:text-[var(--violet)] transition-colors duration-250">
              LinkedIn ↗
            </a>
            <span>•</span>
            <a href="https://github.com/Azizam1" target="_blank" rel="noopener noreferrer"
              className="hover:text-[var(--aurora)] transition-colors duration-250">
              Github ↗
            </a>
            <span>•</span>
            <a href="mailto:medazih447@gmail.com"
              className="hover:text-[var(--amber)] transition-colors duration-250">
              Send Email ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

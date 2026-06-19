import { useEffect, useRef, useState } from 'react'
import Loader from './components/Loader'
import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import WhyHireMe from './components/WhyHireMe'
import Skills from './components/Skills'
import GithubStats from './components/GithubStats'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Testimonials from './components/Testimonials'
import RecruiterCTA from './components/RecruiterCTA'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!loading) {
      // Refresh ScrollTrigger after loader dismisses
      setTimeout(() => ScrollTrigger.refresh(), 100)
    }
  }, [loading])

  return (
    <>
      <Cursor />
      {loading && <Loader onComplete={() => setLoading(false)} />}
      {!loading && (
        <div className="relative">
          <Navbar />
          <main>
            <Hero />
            <About />
            <WhyHireMe />
            <Skills />
            <GithubStats />
            <Projects />
            <Experience />
            <Testimonials />
            <RecruiterCTA />
            <Contact />
          </main>
          <Footer />
        </div>
      )}
    </>
  )
}

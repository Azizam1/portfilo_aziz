import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const SLICE_COUNT = 6

/* fluid card dimensions — driven by CSS var set on the wrapper */
const CARD_W = 'var(--pi-w)'
const CARD_H = 'var(--pi-h)'

const CHIPS = [
  { label: 'React.js',  pos: { top:  '10%', right: '-96px'  } },
  { label: 'Flutter',   pos: { top:  '38%', left:  '-100px' } },
  { label: 'Node.js',   pos: { bottom:'28%', right: '-90px'  } },
  { label: 'Laravel',   pos: { bottom:'10%', left:  '-96px'  } },
]

const CORNERS = [
  { top: 0,    left:  0  },
  { top: 0,    right: 0  },
  { bottom: 0, left:  0  },
  { bottom: 0, right: 0  },
]

export default function ProfileImage() {
  const wrapRef      = useRef(null)
  const perspRef     = useRef(null)
  const glowRef      = useRef(null)
  const lightRef     = useRef(null)
  const sliceRefs    = useRef([])
  const imgRefs      = useRef([])
  const chipRefs     = useRef([])
  const cornerRefs   = useRef([])
  const progressRef  = useRef(null)
  const hudRef       = useRef(null)

  useEffect(() => {
    const persp   = perspRef.current
    const glow    = glowRef.current
    const light   = lightRef.current
    const hud     = hudRef.current
    const prog    = progressRef.current
    if (!persp || !glow) return

    const slices  = sliceRefs.current.filter(Boolean)
    const imgs    = imgRefs.current.filter(Boolean)
    const chips   = chipRefs.current.filter(Boolean)
    const corners = cornerRefs.current.filter(Boolean)
    const CENTER  = (SLICE_COUNT - 1) / 2

    /* ── 1. Initial hidden state ─────────────────────────────── */
    gsap.set(slices,  { opacity: 0, y: 40, filter: 'blur(20px)', scale: 0.96 })
    gsap.set(chips,   { opacity: 0, scale: 0.5, rotate: -12, x: 20 })
    gsap.set(corners, { opacity: 0, scale: 0.3 })
    gsap.set(hud,     { opacity: 0, y: 12 })

    /* ── 2. Cinematic entrance (350 ms after mount — wow in < 2s) ── */
    const entranceTimer = setTimeout(() => {

      /* Slices slam in from centre outward — premium stagger */
      gsap.to(slices, {
        opacity: 1, y: 0, filter: 'blur(0px)', scale: 1,
        duration: 1.0,
        stagger: { each: 0.06, from: 'center' },
        ease: 'expo.out',
      })

      /* Chips pop in with spring bounce */
      gsap.to(chips, {
        opacity: 1, scale: 1, rotate: 0, x: 0,
        duration: 0.7, delay: 0.55,
        stagger: { each: 0.08, from: 'random' },
        ease: 'back.out(2)',
      })

      /* Corner brackets snap in */
      gsap.to(corners, {
        opacity: 1, scale: 1,
        duration: 0.45, delay: 0.6, stagger: 0.06,
        ease: 'back.out(2.5)',
      })

      /* HUD slides up */
      gsap.to(hud, {
        opacity: 1, y: 0,
        duration: 0.55, delay: 0.7,
        ease: 'expo.out',
      })

      /* Initial glow pulse burst */
      gsap.fromTo(glow,
        { scale: 0.6, opacity: 0 },
        { scale: 1, opacity: 0.38, duration: 1.1, ease: 'expo.out', delay: 0.1 }
      )

    }, 350)

    /* ── 3. Mouse parallax + light sweep ─────────────────────── */
    const onMove = (e) => {
      const nx = (e.clientX / window.innerWidth  - 0.5) * 2
      const ny = (e.clientY / window.innerHeight - 0.5) * 2

      gsap.to(persp, {
        rotateY:  nx *  9,
        rotateX: -ny *  5.5,
        duration: 1.4, ease: 'power2.out', overwrite: 'auto',
      })

      slices.forEach((s, i) => {
        const depth = ((i / (SLICE_COUNT - 1)) - 0.5) * 2
        gsap.to(s, {
          x: nx * depth * 7,
          y: ny * depth * 4.5,
          duration: 1.2, ease: 'power2.out', overwrite: 'auto',
        })
      })

      if (light) {
        const lx = 50 + nx * 38
        const ly = 50 + ny * 38
        gsap.set(light, {
          background: `radial-gradient(circle at ${lx}% ${ly}%,
            rgba(255,255,255,0.1) 0%,
            rgba(108,99,255,0.05) 38%,
            transparent 65%)`,
        })
      }
    }

    const onLeave = () => {
      gsap.to(persp, {
        rotateY: 0, rotateX: 0,
        duration: 2.3, ease: 'elastic.out(1, 0.42)', overwrite: 'auto',
      })
      slices.forEach(s =>
        gsap.to(s, { x: 0, y: 0, duration: 2.3, ease: 'elastic.out(1, 0.42)', overwrite: 'auto' })
      )
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseleave', onLeave)

    /* ── 4. GSAP ScrollTrigger timeline ─────────────────────── */
    const ctx = gsap.context(() => {

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '#hero',
          start:  'top top',
          end:    'bottom top',
          scrub:  1.7,
          onUpdate: (self) => {
            /* live progress bar */
            if (prog) prog.style.transform = `scaleX(${self.progress})`
          },
        },
        defaults: { ease: 'none' },
      })

      /* ┌─ PHASE 1 (t 0 → 4): Fragmentation + 3-D tilt ───────┐ */
      slices.forEach((slice, i) => {
        const off = i - CENTER
        const dir = i % 2 === 0 ? 1 : -1
        tl.fromTo(slice,
          { y: 0, x: 0, rotate: 0, filter: 'blur(0px)', opacity: 1 },
          {
            y:      off * 28 * dir,
            x:      dir * Math.abs(off) * 20,
            rotate: off * 2.6 * dir,
            filter: `blur(${Math.min(4, Math.abs(off) * 1.1)}px)`,
            opacity: Math.max(0.48, 1 - Math.abs(off) * 0.12),
            duration: 4,
          }, 0,
        )
      })

      tl.fromTo(persp,
        { rotateY: 0,  rotateX: 0, scale: 1   },
        { rotateY: 20, rotateX: -10, scale: 0.87, duration: 4 },
        0,
      )
      tl.fromTo(glow,
        { opacity: 0.38, scale: 1   },
        { opacity: 1.0,  scale: 1.6, duration: 4 },
        0,
      )
      tl.fromTo(corners,
        { opacity: 1, scale: 1 },
        { opacity: 0.25, scale: 0.8, duration: 4 },
        0,
      )

      /* ┌─ PHASE 2 (t 4 → 7): Reconstruction + counter-tilt ──┐ */
      slices.forEach((slice, i) => {
        tl.to(slice, {
          y: 0, x: 0, rotate: 0,
          filter: 'blur(0px)', opacity: 1,
          duration: 3,
        }, 4)
      })

      tl.to(persp,
        { rotateY: -12, rotateX: 6, scale: 1.06, duration: 3 },
        4,
      )

      /* Each slice's image zooms at a depth-offset rate */
      imgs.forEach((img, i) => {
        const d = Math.abs(i - CENTER) / CENTER
        tl.fromTo(img,
          { scale: 1 },
          { scale: 1 + d * 0.07, duration: 3 },
          4,
        )
      })

      tl.to(glow, { opacity: 0.6, scale: 1.25, duration: 3 }, 4)
      tl.to(corners, { opacity: 1, scale: 1, duration: 3 }, 4)

      /* ┌─ PHASE 3 (t 7 → 9): Cinematic zoom, re-centre ──────┐ */
      tl.to(persp,
        { rotateY: 0, rotateX: 0, scale: 1.15, duration: 2 },
        7,
      )
      imgs.forEach(img => tl.to(img, { scale: 1.11, duration: 2 }, 7))
      tl.to(glow, { opacity: 0.45, scale: 1.1, duration: 2 }, 7)

      /* ┌─ PHASE 4 (t 9 → 10): Dissolve + upward float ───────┐ */
      tl.to(persp,
        { scale: 1.28, y: -100, opacity: 0, filter: 'blur(16px)', duration: 1 },
        9,
      )
      tl.to(glow,
        { opacity: 0, scale: 0.5, duration: 1 },
        9,
      )
      tl.to(chips,
        { opacity: 0, scale: 0.75, y: -20, duration: 0.8 },
        9,
      )
      tl.to(corners,
        { opacity: 0, scale: 0.5, duration: 0.7 },
        9,
      )
      tl.to(hud,
        { opacity: 0, duration: 0.6 },
        9,
      )
    })

    return () => {
      clearTimeout(entranceTimer)
      ctx.revert()
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  /* ── JSX ─────────────────────────────────────────────────────── */
  return (
    <div
      ref={wrapRef}
      style={{
        position: 'relative',
        /* fluid card size: 40vw wide, min 300px, max 520px; height = 1.28× width */
        '--pi-w': 'clamp(300px, 40vw, 520px)',
        '--pi-h': 'clamp(380px, 51vw, 665px)',
      }}
    >

      {/* ── Ambient glow blob ──────────────────────────────────── */}
      <div
        ref={glowRef}
        style={{
          position: 'absolute', inset: '-45%',
          background: 'radial-gradient(ellipse 52% 62% at 50% 50%, rgba(108,99,255,0.3) 0%, rgba(0,212,255,0.07) 52%, transparent 70%)',
          filter: 'blur(60px)', opacity: 0.28,
          pointerEvents: 'none', zIndex: 0,
          willChange: 'transform, opacity',
          animation: 'pulseGlow 5s ease-in-out infinite',
        }}
      />

      {/* ── 3-D perspective wrapper ────────────────────────────── */}
      <div
        ref={perspRef}
        style={{
          perspective: '1200px',
          perspectiveOrigin: '50% 50%',
          transformStyle: 'preserve-3d',
          willChange: 'transform, opacity, filter',
          position: 'relative', zIndex: 1,
        }}
      >
        {/* ── Main card (fluid, ~40 vw) ──────────────────────── */}
        <div style={{ position: 'relative', width: CARD_W, height: CARD_H }}>

          {/* Spinning conic-gradient border */}
          <div
            style={{
              position: 'absolute', inset: -1, borderRadius: 25,
              background: 'conic-gradient(from 0deg at 50% 50%, rgba(108,99,255,0.8), rgba(0,212,255,0.4), rgba(245,166,35,0.15), transparent 50%, rgba(108,99,255,0.8))',
              WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude',
              padding: '1.5px',
              animation: 'orbRotate 7s linear infinite',
              zIndex: 25, pointerEvents: 'none',
            }}
          />

          {/* ── IMAGE SLICES ──────────────────────────────────── */}
          {Array.from({ length: SLICE_COUNT }, (_, i) => {
            const sh     = 100 / SLICE_COUNT
            const ct     = i * sh
            const cb     = 100 - (i + 1) * sh
            const isFirst = i === 0
            const isLast  = i === SLICE_COUNT - 1
            const radii  = isFirst ? '24px 24px 0 0' : isLast ? '0 0 24px 24px' : '0'

            return (
              <div
                key={i}
                ref={el => (sliceRefs.current[i] = el)}
                style={{
                  position: 'absolute', inset: 0,
                  clipPath: `inset(${ct}% 0% ${cb}% 0% round ${radii})`,
                  willChange: 'transform, filter, opacity',
                  transformOrigin: 'center center',
                  zIndex: 2,
                }}
              >
                {/* Slice-divider shimmer line */}
                {!isLast && (
                  <div
                    style={{
                      position: 'absolute', bottom: 0, left: '7%', right: '7%',
                      height: '1px', zIndex: 4, pointerEvents: 'none',
                      background:
                        'linear-gradient(90deg, transparent, rgba(108,99,255,0.55), rgba(0,212,255,0.45), transparent)',
                      opacity: 0.6,
                      animation: `shimmerPass ${3.6 + i * 0.9}s ease-in-out infinite ${i * 0.55}s`,
                    }}
                  />
                )}

                {/* Image (independently zoomable) */}
                <div
                  ref={el => (imgRefs.current[i] = el)}
                  style={{
                    width: '100%', height: '100%',
                    borderRadius: radii, overflow: 'hidden',
                    willChange: 'transform',
                  }}
                >
                  <img
                    src="/photo.png"
                    alt="Mohamed Aziz Hadj Hassine"
                    style={{
                      width: '100%', height: '100%',
                      objectFit: 'cover', objectPosition: 'top center',
                      display: 'block', userSelect: 'none',
                    }}
                    draggable={false}
                    onError={e => {
                      e.target.parentElement.style.background =
                        'linear-gradient(135deg,#12121a,#1a1a30)'
                      e.target.style.display = 'none'
                    }}
                  />
                </div>
              </div>
            )
          })}

          {/* ── Overlay stack (z 8 → 20) ──────────────────────── */}

          {/* Mouse-tracked light sweep */}
          <div
            ref={lightRef}
            style={{
              position: 'absolute', inset: 0, borderRadius: 24,
              background:
                'radial-gradient(circle at 50% 30%, rgba(255,255,255,0.08) 0%, transparent 60%)',
              pointerEvents: 'none', zIndex: 8, mixBlendMode: 'screen',
            }}
          />

          {/* Holographic scanline grid */}
          <div
            style={{
              position: 'absolute', inset: 0, borderRadius: 24,
              backgroundImage:
                'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(108,99,255,0.022) 3px, rgba(108,99,255,0.022) 4px)',
              pointerEvents: 'none', zIndex: 9,
            }}
          />

          {/* Bottom gradient fade */}
          <div
            style={{
              position: 'absolute', inset: 0, borderRadius: 24,
              background: 'linear-gradient(180deg, transparent 36%, rgba(5,5,7,0.95) 100%)',
              pointerEvents: 'none', zIndex: 10,
            }}
          />

          {/* Animated scanline sweep (CSS loop) */}
          <div
            style={{
              position: 'absolute', left: 0, right: 0, height: 2,
              background:
                'linear-gradient(90deg, transparent, rgba(0,212,255,0.9), rgba(108,99,255,0.6), rgba(0,212,255,0.9), transparent)',
              pointerEvents: 'none', zIndex: 11,
              filter: 'blur(0.7px)',
              boxShadow: '0 0 12px rgba(0,212,255,0.5), 0 0 24px rgba(0,212,255,0.2)',
              animation: 'scanProgressPct 4.2s ease-in-out infinite',
            }}
          />

          {/* Corner scan brackets */}
          {CORNERS.map((pos, i) => (
            <div
              key={i}
              ref={el => (cornerRefs.current[i] = el)}
              style={{
                position: 'absolute',
                width: 22, height: 22,
                borderTop:    i < 2  ? '2px solid rgba(0,212,255,0.8)' : 'none',
                borderBottom: i >= 2 ? '2px solid rgba(0,212,255,0.8)' : 'none',
                borderLeft:   i % 2 === 0 ? '2px solid rgba(0,212,255,0.8)' : 'none',
                borderRight:  i % 2 === 1 ? '2px solid rgba(0,212,255,0.8)' : 'none',
                zIndex: 14, pointerEvents: 'none',
                willChange: 'transform, opacity',
                ...pos,
                margin: 14,
              }}
            />
          ))}

          {/* HUD name tag */}
          <div
            ref={hudRef}
            style={{ position: 'absolute', bottom: 16, left: 16, right: 16, zIndex: 15 }}
          >
            <div
              style={{
                background: 'rgba(8,8,14,0.78)',
                backdropFilter: 'blur(28px)',
                borderRadius: 12,
                border: '1px solid rgba(108,99,255,0.14)',
                padding: '10px 16px',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              }}
            >
              <div>
                <p
                  style={{
                    fontSize: 13, fontWeight: 700,
                    color: 'var(--text-primary)',
                    fontFamily: 'Space Grotesk, sans-serif',
                    margin: 0, letterSpacing: '-.01em',
                  }}
                >
                  Mohamed Aziz
                </p>
                <p style={{ fontSize: 9.5, color: 'var(--text-muted)', margin: 0 }}>
                  Full Stack Developer
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span
                  style={{
                    fontSize: 8.5, color: '#22c55e',
                    fontFamily: 'Space Mono, monospace',
                    letterSpacing: '0.1em',
                  }}
                >
                  ONLINE
                </span>
                <span
                  style={{
                    display: 'block', width: 7, height: 7,
                    borderRadius: '50%', background: '#22c55e',
                    boxShadow: '0 0 8px #22c55e',
                    animation: 'pulseGlow 2.5s ease-in-out infinite',
                    flexShrink: 0,
                  }}
                />
              </div>
            </div>

            {/* Scroll-progress micro-bar below HUD */}
            <div
              style={{
                height: 1.5, borderRadius: 1, marginTop: 6,
                background: 'rgba(255,255,255,0.05)',
                overflow: 'hidden',
              }}
            >
              <div
                ref={progressRef}
                style={{
                  height: '100%',
                  background:
                    'linear-gradient(90deg, var(--indigo), var(--cyan))',
                  transformOrigin: 'left',
                  transform: 'scaleX(0)',
                  transition: 'transform 0.1s linear',
                  willChange: 'transform',
                }}
              />
            </div>
          </div>

          {/* Outer border + drop shadow */}
          <div
            style={{
              position: 'absolute', inset: 0, borderRadius: 24,
              border: '1px solid rgba(108,99,255,0.16)',
              boxShadow:
                '0 44px 110px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.04) inset, 0 0 60px rgba(108,99,255,0.07) inset',
              pointerEvents: 'none', zIndex: 20,
            }}
          />
        </div>
      </div>

      {/* ── Floating skill chips ──────────────────────────────── */}
      {CHIPS.map((chip, i) => (
        <div
          key={chip.label}
          ref={el => (chipRefs.current[i] = el)}
          className="skill-pill"
          style={{
            position: 'absolute',
            ...chip.pos,
            zIndex: 22,
            animation: `float ${7 + i * 2}s ease-in-out infinite ${i * 0.75}s`,
            willChange: 'transform',
          }}
        >
          <span
            style={{
              display: 'inline-block',
              width: 6, height: 6, borderRadius: '50%', flexShrink: 0,
              background: 'var(--indigo)',
              boxShadow: '0 0 6px var(--indigo)',
            }}
          />
          {chip.label}
        </div>
      ))}
    </div>
  )
}

import React, { useEffect, useRef } from 'react'

const Hero = () => {
  const cursorRef = useRef(null)

  useEffect(() => {
    const el = cursorRef.current
    if (!el) return
    let i = 0
    const texts = ['CSE AI Student', 'Full Stack Developer', 'Problem Solver', 'Tech Enthusiast']
    let charIdx = 0, deleting = false, textIdx = 0

    const type = () => {
      const current = texts[textIdx]
      if (!deleting) {
        el.textContent = current.slice(0, charIdx + 1)
        charIdx++
        if (charIdx === current.length) {
          deleting = true
          setTimeout(type, 1800)
          return
        }
      } else {
        el.textContent = current.slice(0, charIdx - 1)
        charIdx--
        if (charIdx === 0) {
          deleting = false
          textIdx = (textIdx + 1) % texts.length
        }
      }
      setTimeout(type, deleting ? 60 : 90)
    }
    type()
  }, [])

  return (
    <section id="hero" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
      padding: '0 24px',
    }}>
      {/* Animated background orbs */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0,
      }}>
        <div style={{
          position: 'absolute', top: '15%', left: '10%',
          width: '520px', height: '520px',
          background: 'radial-gradient(circle, rgba(124,58,237,0.18) 0%, transparent 70%)',
          borderRadius: '50%',
          animation: 'float 8s ease-in-out infinite',
          filter: 'blur(40px)',
        }} />
        <div style={{
          position: 'absolute', bottom: '20%', right: '8%',
          width: '420px', height: '420px',
          background: 'radial-gradient(circle, rgba(6,182,212,0.15) 0%, transparent 70%)',
          borderRadius: '50%',
          animation: 'float 10s ease-in-out infinite reverse',
          filter: 'blur(40px)',
        }} />
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          width: '300px', height: '300px',
          background: 'radial-gradient(circle, rgba(236,72,153,0.1) 0%, transparent 70%)',
          borderRadius: '50%',
          transform: 'translate(-50%, -50%)',
          animation: 'float 12s ease-in-out infinite',
          filter: 'blur(50px)',
        }} />

        {/* Grid lines */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }} />
      </div>

      {/* Main content */}
      <div style={{
        maxWidth: '900px', width: '100%', position: 'relative', zIndex: 1,
        textAlign: 'center',
      }}>
        {/* Badge */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          background: 'rgba(124,58,237,0.12)',
          border: '1px solid rgba(124,58,237,0.3)',
          borderRadius: '50px',
          padding: '8px 20px',
          marginBottom: '32px',
          animation: 'fadeInUp 0.6s ease forwards',
        }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#a855f7', display: 'block', animation: 'pulse-glow 2s infinite' }} />
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', color: '#a855f7', fontWeight: '500', letterSpacing: '1px' }}>
            AVAILABLE FOR OPPORTUNITIES
          </span>
        </div>

        {/* Headline */}
        <h1 style={{
          fontFamily: 'Outfit, sans-serif',
          fontWeight: '800',
          fontSize: 'clamp(44px, 7vw, 84px)',
          lineHeight: '1.05',
          letterSpacing: '-2px',
          color: '#f1f5f9',
          marginBottom: '8px',
          animation: 'fadeInUp 0.8s 0.1s ease both',
        }}>
          Hi, I'm{' '}
          <span style={{
            background: 'linear-gradient(135deg, #a855f7, #06b6d4)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>Ansh Rajput</span>
        </h1>

        {/* Typewriter */}
        <div style={{
          height: '60px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          marginBottom: '28px',
          animation: 'fadeInUp 0.8s 0.2s ease both',
        }}>
          <span style={{
            fontFamily: 'Outfit, sans-serif',
            fontSize: 'clamp(20px, 3vw, 30px)',
            fontWeight: '400',
            color: '#94a3b8',
          }}>
            I'm a{' '}
            <span ref={cursorRef} style={{ color: '#06b6d4', fontWeight: '600' }} />
            <span style={{ color: '#a855f7', animation: 'blink 1s infinite', fontWeight: '300' }}>|</span>
          </span>
        </div>

        {/* Description */}
        <p style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '17px',
          color: '#64748b',
          maxWidth: '560px',
          margin: '0 auto 48px',
          lineHeight: '1.8',
          animation: 'fadeInUp 0.8s 0.3s ease both',
        }}>
          B.Tech CSE (AI) student passionate about crafting beautiful digital
          experiences. I build modern web apps with clean code and thoughtful design.
        </p>

        {/* CTA Buttons */}
        <div style={{
          display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap',
          animation: 'fadeInUp 0.8s 0.4s ease both',
        }}>
          <a href="#projects" className="btn-primary">
            View My Work
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
            </svg>
          </a>
          <a href="#contact" className="btn-outline">
            Get in Touch
          </a>
        </div>

        {/* Scroll indicator */}
        <div style={{
          marginTop: '80px',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
          animation: 'fadeInUp 1s 0.6s ease both',
          opacity: 0.5,
        }}>
          <span style={{ fontFamily: 'Inter', fontSize: '12px', letterSpacing: '2px', color: '#475569', textTransform: 'uppercase' }}>Scroll</span>
          <div style={{
            width: '1px', height: '48px',
            background: 'linear-gradient(to bottom, #6366f1, transparent)',
            animation: 'float 2s ease-in-out infinite',
          }} />
        </div>
      </div>

      <style>{`
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(168,85,247,0.4); }
          50% { box-shadow: 0 0 0 6px rgba(168,85,247,0); }
        }
      `}</style>
    </section>
  )
}

export default Hero

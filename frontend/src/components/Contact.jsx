import React from 'react'

const socials = [
  {
    name: 'GitHub',
    handle: '@anshrajput',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
      </svg>
    ),
    href: '#',
    color: '#f1f5f9',
  },
  {
    name: 'LinkedIn',
    handle: 'Ansh Rajput',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
    href: '#',
    color: '#0ea5e9',
  },
  {
    name: 'Email',
    handle: 'anshrajput@email.com',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7l-10 7L2 7"/>
      </svg>
    ),
    href: 'mailto:anshrajput@email.com',
    color: '#a855f7',
  },
]

const Contact = () => {
  return (
    <section id="contact" className="section-padding" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Background glows */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '700px', height: '400px',
        background: 'radial-gradient(ellipse, rgba(124,58,237,0.1) 0%, transparent 70%)',
        filter: 'blur(60px)', pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <div className="section-label">Contact</div>
          <h2 className="section-title">Let's <span className="gradient-text">Work Together</span></h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            I'm currently open to internships, freelance projects, and collaborations. Drop a message!
          </p>
        </div>

        {/* Main contact card */}
        <div style={{
          maxWidth: '700px',
          margin: '0 auto',
          background: 'rgba(255,255,255,0.03)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(124,58,237,0.2)',
          borderRadius: '28px',
          padding: '56px 48px',
          textAlign: 'center',
          boxShadow: '0 0 80px rgba(124,58,237,0.12)',
          position: 'relative',
          overflow: 'hidden',
        }}>
          {/* Corner gradient */}
          <div style={{
            position: 'absolute', top: 0, right: 0,
            width: '250px', height: '250px',
            background: 'radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />

          <div style={{ fontSize: '56px', marginBottom: '20px', animation: 'float 4s ease-in-out infinite' }}>👋</div>

          <h3 style={{
            fontFamily: 'Outfit, sans-serif',
            fontWeight: '700',
            fontSize: '28px',
            color: '#f1f5f9',
            marginBottom: '12px',
          }}>Say Hello!</h3>

          <p style={{
            fontFamily: 'Inter', fontSize: '16px', color: '#64748b',
            lineHeight: '1.8', marginBottom: '40px', maxWidth: '440px', margin: '0 auto 40px',
          }}>
            Whether you have a project in mind, want to discuss opportunities, or just want to connect — my inbox is always open.
          </p>

          <a href="mailto:anshrajput@email.com" className="btn-primary" style={{ marginBottom: '48px', fontSize: '16px', padding: '16px 40px' }}>
            Send me an Email
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
            </svg>
          </a>

          {/* Divider */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '16px',
            margin: '40px 0 36px',
            color: '#334155',
          }}>
            <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.06)' }} />
            <span style={{ fontFamily: 'Inter', fontSize: '13px', letterSpacing: '1px' }}>OR FIND ME ON</span>
            <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.06)' }} />
          </div>

          {/* Social links */}
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            {socials.map(s => (
              <a key={s.name} href={s.href} style={{
                display: 'flex', alignItems: 'center', gap: '10px',
                padding: '12px 24px',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '14px',
                color: '#94a3b8',
                textDecoration: 'none',
                fontFamily: 'Inter', fontSize: '14px', fontWeight: '500',
                transition: 'all 0.3s ease',
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = s.color
                  e.currentTarget.style.borderColor = `${s.color}40`
                  e.currentTarget.style.background = `${s.color}10`
                  e.currentTarget.style.transform = 'translateY(-3px)'
                  e.currentTarget.style.boxShadow = `0 8px 24px ${s.color}20`
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = '#94a3b8'
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                  e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                <span style={{ color: s.color }}>{s.icon}</span>
                <div>
                  <div style={{ fontWeight: '600', color: 'inherit' }}>{s.name}</div>
                  <div style={{ fontSize: '12px', opacity: 0.6, color: '#64748b' }}>{s.handle}</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact

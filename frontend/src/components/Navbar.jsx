import React, { useState, useEffect } from 'react'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <nav style={{
      position: 'fixed',
      top: 0, left: 0, right: 0,
      zIndex: 1000,
      padding: '0 24px',
      transition: 'all 0.4s ease',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
      background: scrolled ? 'rgba(5,8,22,0.85)' : 'transparent',
      borderBottom: scrolled ? '1px solid rgba(255,255,255,0.07)' : '1px solid transparent',
      boxShadow: scrolled ? '0 4px 32px rgba(0,0,0,0.3)' : 'none',
    }}>
      <div style={{
        maxWidth: '1100px',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '72px',
      }}>
        {/* Logo */}
        <a href="#hero" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '38px', height: '38px',
            background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
            borderRadius: '10px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'Outfit, sans-serif',
            fontWeight: '800',
            fontSize: '18px',
            color: '#fff',
            boxShadow: '0 0 20px rgba(124,58,237,0.5)',
          }}>A</div>
          <span style={{
            fontFamily: 'Outfit, sans-serif',
            fontWeight: '700',
            fontSize: '18px',
            color: '#f1f5f9',
            letterSpacing: '-0.3px',
          }}>Ansh<span style={{ color: '#a855f7' }}>.</span></span>
        </a>

        {/* Desktop Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }} className="nav-links-desktop">
          {links.map(l => (
            <a key={l.label} href={l.href} style={{
              padding: '8px 18px',
              fontFamily: 'Inter, sans-serif',
              fontSize: '14px',
              fontWeight: '500',
              color: '#94a3b8',
              textDecoration: 'none',
              borderRadius: '8px',
              transition: 'all 0.25s ease',
              position: 'relative',
            }}
              onMouseEnter={e => {
                e.target.style.color = '#f1f5f9'
                e.target.style.background = 'rgba(255,255,255,0.05)'
              }}
              onMouseLeave={e => {
                e.target.style.color = '#94a3b8'
                e.target.style.background = 'transparent'
              }}
            >{l.label}</a>
          ))}
          <a href="#contact" className="btn-primary" style={{ marginLeft: '8px', padding: '10px 24px', fontSize: '14px' }}>
            Hire Me ✦
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            display: 'none',
            flexDirection: 'column',
            gap: '5px',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '8px',
          }}
          className="hamburger"
          aria-label="Toggle menu"
        >
          {[0,1,2].map(i => (
            <span key={i} style={{
              width: '24px', height: '2px',
              background: '#f1f5f9',
              borderRadius: '2px',
              display: 'block',
              transition: 'all 0.3s',
              transform: menuOpen
                ? i === 0 ? 'rotate(45deg) translate(5px,5px)'
                  : i === 1 ? 'opacity:0; scaleX(0)'
                  : 'rotate(-45deg) translate(5px,-5px)'
                : 'none',
              opacity: menuOpen && i === 1 ? 0 : 1,
            }} />
          ))}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          background: 'rgba(5,8,22,0.97)',
          backdropFilter: 'blur(20px)',
          borderTop: '1px solid rgba(255,255,255,0.08)',
          padding: '16px 24px 24px',
        }}>
          {links.map(l => (
            <a key={l.label} href={l.href}
              onClick={() => setMenuOpen(false)}
              style={{
                display: 'block',
                padding: '14px 0',
                fontFamily: 'Inter, sans-serif',
                fontSize: '16px',
                fontWeight: '500',
                color: '#94a3b8',
                textDecoration: 'none',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
              }}
            >{l.label}</a>
          ))}
          <a href="#contact" className="btn-primary" style={{ marginTop: '16px', display: 'inline-flex' }}>
            Hire Me ✦
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-links-desktop { display: none !important; }
          .hamburger { display: flex !important; }
        }
      `}</style>
    </nav>
  )
}

export default Navbar

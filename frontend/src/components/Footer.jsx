import React from 'react'

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer style={{
      borderTop: '1px solid rgba(255,255,255,0.06)',
      padding: '40px 24px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', bottom: 0, left: '50%',
        transform: 'translateX(-50%)',
        width: '500px', height: '200px',
        background: 'radial-gradient(ellipse, rgba(124,58,237,0.08) 0%, transparent 70%)',
        filter: 'blur(40px)',
        pointerEvents: 'none',
      }} />

      <div style={{
        maxWidth: '1100px', margin: '0 auto',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexWrap: 'wrap', gap: '16px',
        position: 'relative', zIndex: 1,
      }}>
        {/* Left — Logo + copyright */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '32px', height: '32px',
            background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
            borderRadius: '8px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'Outfit', fontWeight: '800', fontSize: '15px', color: '#fff',
          }}>A</div>
          <span style={{ fontFamily: 'Inter', fontSize: '14px', color: '#475569' }}>
            © {year} <strong style={{ color: '#64748b' }}>Ansh Rajput</strong>. All rights reserved.
          </span>
        </div>

        {/* Center — Made with love */}
        <div style={{
          fontFamily: 'Inter', fontSize: '13px', color: '#334155',
          display: 'flex', alignItems: 'center', gap: '6px',
        }}>
          Built with
          <span style={{ color: '#ec4899', fontSize: '16px', animation: 'pulse-glow 2s infinite' }}>♥</span>
          using React + Vite
        </div>

        {/* Right — quick links */}
        <div style={{ display: 'flex', gap: '24px' }}>
          {['#about', '#skills', '#projects', '#contact'].map((href, i) => (
            <a key={href} href={href} style={{
              fontFamily: 'Inter', fontSize: '13px', color: '#334155',
              textDecoration: 'none',
              transition: 'color 0.2s',
            }}
              onMouseEnter={e => e.target.style.color = '#a855f7'}
              onMouseLeave={e => e.target.style.color = '#334155'}
            >{['About', 'Skills', 'Projects', 'Contact'][i]}</a>
          ))}
        </div>
      </div>
    </footer>
  )
}

export default Footer

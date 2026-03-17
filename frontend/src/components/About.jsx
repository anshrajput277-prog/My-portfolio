import React from 'react'

const stats = [
  { value: '8.5+', label: 'CGPA', icon: '🎓' },
  { value: '5+', label: 'Projects', icon: '🚀' },
  { value: '2+', label: 'Years Coding', icon: '💻' },
  { value: '∞', label: 'Curiosity', icon: '✨' },
]

const About = () => {
  return (
    <section id="about" className="section-padding" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* BG accent */}
      <div style={{
        position: 'absolute', top: 0, right: 0,
        width: '600px', height: '600px',
        background: 'radial-gradient(circle, rgba(124,58,237,0.07) 0%, transparent 70%)',
        pointerEvents: 'none',
        filter: 'blur(60px)',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '80px',
          alignItems: 'center',
        }} className="about-grid">

          {/* Left — Avatar + floating card */}
          <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
            {/* Glow ring */}
            <div style={{
              position: 'absolute',
              width: '300px', height: '300px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, rgba(124,58,237,0.4), rgba(6,182,212,0.3))',
              filter: 'blur(40px)',
              animation: 'float 6s ease-in-out infinite',
              zIndex: 0,
            }} />

            {/* Avatar card */}
            <div style={{
              width: '280px', height: '280px',
              borderRadius: '32px',
              background: 'linear-gradient(135deg, rgba(124,58,237,0.2), rgba(6,182,212,0.2))',
              border: '1px solid rgba(124,58,237,0.35)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              position: 'relative', zIndex: 1,
              animation: 'float 8s ease-in-out infinite',
              backdropFilter: 'blur(10px)',
              boxShadow: '0 0 60px rgba(124,58,237,0.25)',
            }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{
                  fontSize: '90px', lineHeight: 1,
                  marginBottom: '12px',
                  filter: 'drop-shadow(0 0 20px rgba(168,85,247,0.6))',
                }}>👨‍💻</div>
                <div style={{
                  fontFamily: 'Outfit, sans-serif',
                  fontWeight: '700',
                  fontSize: '20px',
                  background: 'linear-gradient(135deg, #a855f7, #06b6d4)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}>Ansh Rajput</div>
                <div style={{ fontFamily: 'Inter', fontSize: '13px', color: '#64748b', marginTop: '4px' }}>Roll No. 52</div>
              </div>
            </div>

            {/* Floating mini badge */}
            <div style={{
              position: 'absolute', bottom: '-10px', right: '10px',
              background: 'rgba(6,182,212,0.12)',
              border: '1px solid rgba(6,182,212,0.3)',
              borderRadius: '12px',
              padding: '10px 16px',
              backdropFilter: 'blur(12px)',
              zIndex: 2,
              animation: 'float 5s ease-in-out infinite reverse',
            }}>
              <div style={{ fontFamily: 'Inter', fontSize: '12px', color: '#06b6d4', fontWeight: '600' }}>🎓 CSE (AI)</div>
              <div style={{ fontFamily: 'Inter', fontSize: '11px', color: '#475569', marginTop: '2px' }}>B.Tech Student</div>
            </div>
          </div>

          {/* Right — Text */}
          <div>
            <div className="section-label">About Me</div>
            <h2 className="section-title">
              Passionate about <span className="gradient-text">building things</span> that matter
            </h2>
            <p style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '16px',
              color: '#64748b',
              lineHeight: '1.85',
              marginBottom: '20px',
            }}>
              I'm <strong style={{ color: '#94a3b8' }}>Ansh Rajput</strong>, a B.Tech Computer Science (AI) student.
              I love turning complex ideas into clean, user-friendly applications.
              From backend APIs to polished frontends, I enjoy working across the full stack.
            </p>
            <p style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '16px',
              color: '#64748b',
              lineHeight: '1.85',
              marginBottom: '40px',
            }}>
              I've built real-world projects like cab booking platforms, and I'm always looking
              to learn new technologies and collaborate on exciting ideas.
            </p>

            {/* Stats grid */}
            <div style={{
              display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px',
            }} className="stats-grid">
              {stats.map(s => (
                <div key={s.label} className="glass-card" style={{
                  padding: '16px 12px',
                  textAlign: 'center',
                  borderRadius: '14px',
                }}>
                  <div style={{ fontSize: '22px', marginBottom: '4px' }}>{s.icon}</div>
                  <div style={{
                    fontFamily: 'Outfit, sans-serif',
                    fontWeight: '800',
                    fontSize: '22px',
                    background: 'linear-gradient(135deg, #a855f7, #06b6d4)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}>{s.value}</div>
                  <div style={{ fontFamily: 'Inter', fontSize: '11px', color: '#475569', marginTop: '2px', letterSpacing: '0.5px' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
          .stats-grid { grid-template-columns: repeat(2,1fr) !important; }
        }
      `}</style>
    </section>
  )
}

export default About

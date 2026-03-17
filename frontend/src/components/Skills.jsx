import React from 'react'

const skillCategories = [
  {
    title: 'Languages',
    icon: '{ }',
    color: '#a855f7',
    skills: [
      { name: 'Python', level: 85 },
      { name: 'JavaScript', level: 80 },
      { name: 'C / C++', level: 75 },
      { name: 'SQL', level: 70 },
    ],
  },
  {
    title: 'Frontend',
    icon: '◈',
    color: '#06b6d4',
    skills: [
      { name: 'React.js', level: 85 },
      { name: 'HTML & CSS', level: 90 },
      { name: 'Tailwind CSS', level: 80 },
      { name: 'Vite', level: 75 },
    ],
  },
  {
    title: 'Backend',
    icon: '⚡',
    color: '#ec4899',
    skills: [
      { name: 'Node.js', level: 78 },
      { name: 'Express.js', level: 75 },
      { name: 'MongoDB', level: 72 },
      { name: 'REST APIs', level: 80 },
    ],
  },
  {
    title: 'Tools & AI',
    icon: '✦',
    color: '#f59e0b',
    skills: [
      { name: 'Git & GitHub', level: 85 },
      { name: 'Machine Learning', level: 65 },
      { name: 'VS Code', level: 95 },
      { name: 'Postman', level: 75 },
    ],
  },
]

const SkillBar = ({ name, level, color }) => (
  <div style={{ marginBottom: '16px' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
      <span style={{ fontFamily: 'Inter', fontSize: '14px', color: '#94a3b8', fontWeight: '500' }}>{name}</span>
      <span style={{ fontFamily: 'Outfit', fontSize: '13px', color, fontWeight: '600' }}>{level}%</span>
    </div>
    <div style={{
      height: '6px',
      background: 'rgba(255,255,255,0.06)',
      borderRadius: '10px',
      overflow: 'hidden',
    }}>
      <div style={{
        height: '100%',
        width: `${level}%`,
        background: `linear-gradient(90deg, ${color}88, ${color})`,
        borderRadius: '10px',
        boxShadow: `0 0 8px ${color}60`,
        transition: 'width 1.5s ease',
      }} />
    </div>
  </div>
)

const Skills = () => {
  return (
    <section id="skills" className="section-padding" style={{ position: 'relative', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute', bottom: 0, left: 0,
        width: '500px', height: '500px',
        background: 'radial-gradient(circle, rgba(6,182,212,0.07) 0%, transparent 70%)',
        filter: 'blur(60px)', pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <div className="section-label">Technical Skills</div>
          <h2 className="section-title">My <span className="gradient-text">Tech Stack</span></h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Technologies I work with to bring ideas to life
          </p>
        </div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '24px',
        }} className="skills-grid">
          {skillCategories.map(cat => (
            <div key={cat.title} className="glass-card" style={{ padding: '32px' }}>
              {/* Card header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '28px' }}>
                <div style={{
                  width: '44px', height: '44px',
                  borderRadius: '12px',
                  background: `${cat.color}18`,
                  border: `1px solid ${cat.color}35`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '18px',
                  color: cat.color,
                  fontWeight: '700',
                  fontFamily: 'Outfit',
                }}>{cat.icon}</div>
                <h3 style={{
                  fontFamily: 'Outfit, sans-serif',
                  fontWeight: '700',
                  fontSize: '18px',
                  color: '#f1f5f9',
                  margin: 0,
                }}>{cat.title}</h3>
              </div>

              {cat.skills.map(s => (
                <SkillBar key={s.name} {...s} color={cat.color} />
              ))}
            </div>
          ))}
        </div>

        {/* Tech badges */}
        <div style={{
          marginTop: '48px',
          display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center',
        }}>
          {['React', 'Node.js', 'MongoDB', 'Express', 'Python', 'Vite', 'Git', 'Tailwind', 'ML', 'REST API', 'CSS3', 'HTML5'].map(tech => (
            <span key={tech} style={{
              padding: '8px 16px',
              borderRadius: '50px',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              fontFamily: 'Inter',
              fontSize: '13px',
              color: '#64748b',
              transition: 'all 0.25s ease',
              cursor: 'default',
            }}
              onMouseEnter={e => {
                e.target.style.color = '#a855f7'
                e.target.style.borderColor = 'rgba(168,85,247,0.4)'
                e.target.style.background = 'rgba(168,85,247,0.08)'
              }}
              onMouseLeave={e => {
                e.target.style.color = '#64748b'
                e.target.style.borderColor = 'rgba(255,255,255,0.08)'
                e.target.style.background = 'rgba(255,255,255,0.04)'
              }}
            >{tech}</span>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .skills-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

export default Skills

import React, { useState } from 'react'

const projects = [
  {
    title: 'UCab — Cab Booking System',
    description:
      'A full-featured cab booking platform with user authentication, real-time booking management, admin dashboard, and a premium glassmorphism UI. Built with React, Node.js, Express, and MongoDB.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind'],
    emoji: '🚖',
    color: '#a855f7',
    colorAlt: '#7c3aed',
    featured: true,
    github: '#',
    live: '#',
  },
  {
    title: 'AI Library Management',
    description:
      'An intelligent library management system leveraging AI for smart cataloguing, search, and recommendation features, with a clean administrative interface.',
    tags: ['Python', 'AI/ML', 'React', 'REST API'],
    emoji: '📚',
    color: '#06b6d4',
    colorAlt: '#0891b2',
    featured: false,
    github: '#',
    live: '#',
  },
  {
    title: 'Portfolio Website',
    description:
      'This very portfolio — a premium, dark-themed single-page application with glassmorphism cards, typewriter animations, scroll effects, and responsive layout.',
    tags: ['React', 'Vite', 'CSS3', 'JavaScript'],
    emoji: '🌐',
    color: '#ec4899',
    colorAlt: '#db2777',
    featured: false,
    github: '#',
    live: '#',
  },
  {
    title: 'ML Experiments Hub',
    description:
      'A collection of machine learning experiments and notebooks covering classification, regression, NLP basics, and data visualisation projects from CSE AI coursework.',
    tags: ['Python', 'Scikit-learn', 'NumPy', 'Pandas'],
    emoji: '🤖',
    color: '#f59e0b',
    colorAlt: '#d97706',
    featured: false,
    github: '#',
    live: '#',
  },
]

const ProjectCard = ({ project }) => {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.03)',
        backdropFilter: 'blur(16px)',
        border: `1px solid ${hovered ? project.color + '55' : 'rgba(255,255,255,0.08)'}`,
        borderRadius: '20px',
        padding: '32px',
        transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
        transform: hovered ? 'translateY(-8px)' : 'translateY(0)',
        boxShadow: hovered ? `0 20px 60px ${project.color}25, 0 0 0 1px ${project.color}20` : '0 4px 20px rgba(0,0,0,0.2)',
        position: 'relative',
        overflow: 'hidden',
        cursor: 'default',
      }}
    >
      {/* Glow blob on hover */}
      <div style={{
        position: 'absolute', top: 0, right: 0,
        width: '200px', height: '200px',
        background: `radial-gradient(circle, ${project.color}20 0%, transparent 70%)`,
        filter: 'blur(30px)',
        opacity: hovered ? 1 : 0,
        transition: 'opacity 0.4s ease',
        pointerEvents: 'none',
      }} />

      {/* Featured badge */}
      {project.featured && (
        <div style={{
          position: 'absolute', top: '16px', right: '16px',
          background: `linear-gradient(135deg, ${project.color}30, ${project.colorAlt}20)`,
          border: `1px solid ${project.color}40`,
          borderRadius: '50px',
          padding: '4px 12px',
          fontFamily: 'Inter', fontSize: '11px', fontWeight: '600', color: project.color,
          letterSpacing: '1px',
        }}>★ FEATURED</div>
      )}

      {/* Emoji icon */}
      <div style={{
        width: '60px', height: '60px',
        borderRadius: '16px',
        background: `linear-gradient(135deg, ${project.color}20, ${project.colorAlt}15)`,
        border: `1px solid ${project.color}30`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '28px',
        marginBottom: '20px',
        transition: 'transform 0.3s ease',
        transform: hovered ? 'scale(1.1) rotate(-5deg)' : 'scale(1)',
      }}>{project.emoji}</div>

      <h3 style={{
        fontFamily: 'Outfit, sans-serif',
        fontWeight: '700',
        fontSize: '20px',
        color: '#f1f5f9',
        marginBottom: '12px',
        lineHeight: '1.3',
      }}>{project.title}</h3>

      <p style={{
        fontFamily: 'Inter', fontSize: '14px',
        color: '#64748b', lineHeight: '1.75',
        marginBottom: '24px',
      }}>{project.description}</p>

      {/* Tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '28px' }}>
        {project.tags.map(t => (
          <span key={t} style={{
            padding: '4px 12px',
            borderRadius: '50px',
            background: `${project.color}12`,
            border: `1px solid ${project.color}25`,
            fontFamily: 'Inter', fontSize: '12px', fontWeight: '500',
            color: project.color,
          }}>{t}</span>
        ))}
      </div>

      {/* Links */}
      <div style={{ display: 'flex', gap: '12px' }}>
        <a href={project.github} style={{
          display: 'inline-flex', alignItems: 'center', gap: '6px',
          fontSize: '13px', fontFamily: 'Inter', fontWeight: '600',
          color: '#94a3b8', textDecoration: 'none',
          padding: '8px 16px',
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '8px',
          transition: 'all 0.25s',
        }}
          onMouseEnter={e => { e.currentTarget.style.color = '#f1f5f9'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)' }}
          onMouseLeave={e => { e.currentTarget.style.color = '#94a3b8'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)' }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
          GitHub
        </a>
        <a href={project.live} style={{
          display: 'inline-flex', alignItems: 'center', gap: '6px',
          fontSize: '13px', fontFamily: 'Inter', fontWeight: '600',
          color: project.color, textDecoration: 'none',
          padding: '8px 16px',
          background: `${project.color}12`,
          border: `1px solid ${project.color}30`,
          borderRadius: '8px',
          transition: 'all 0.25s',
        }}
          onMouseEnter={e => { e.currentTarget.style.background = `${project.color}22` }}
          onMouseLeave={e => { e.currentTarget.style.background = `${project.color}12` }}
        >
          Live Demo
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
        </a>
      </div>
    </div>
  )
}

const Projects = () => {
  return (
    <section id="projects" className="section-padding" style={{ position: 'relative', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute', top: '50%', right: 0,
        width: '500px', height: '500px',
        background: 'radial-gradient(circle, rgba(236,72,153,0.06) 0%, transparent 70%)',
        filter: 'blur(60px)', pointerEvents: 'none', transform: 'translateY(-50%)',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <div className="section-label">Portfolio</div>
          <h2 className="section-title">Featured <span className="gradient-text-pink">Projects</span></h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            A collection of things I've built — from full-stack apps to AI experiments
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '24px',
        }} className="projects-grid">
          {projects.map(p => <ProjectCard key={p.title} project={p} />)}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .projects-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

export default Projects

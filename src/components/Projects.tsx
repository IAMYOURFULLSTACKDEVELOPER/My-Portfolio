'use client'
import { useState } from 'react'
import { PROJECTS, PROJECT_CATEGORIES, TAG_COLORS } from '@/lib/data'

const THUMB_STYLES: Record<string, React.CSSProperties> = {
  blue: { background: 'linear-gradient(135deg, #0d1b2e 0%, #1a3250 100%)' },
  amber: { background: 'linear-gradient(135deg, #1e1405 0%, #2e1e08 100%)' },
  teal: { background: 'linear-gradient(135deg, #0a1f1c 0%, #0f3028 100%)' },
  purple: { background: 'linear-gradient(135deg, #140d2b 0%, #1e1235 100%)' },
  coral: { background: 'linear-gradient(135deg, #1e0d08 0%, #2e1208 100%)' },
  green: { background: 'linear-gradient(135deg, #0a1805 0%, #102208 100%)' },
}

export default function Projects() {
  const [active, setActive] = useState('all')

  const filtered = active === 'all' ? PROJECTS : PROJECTS.filter(p => p.category === active)

  return (
    <section id="projects" style={{ padding: '6rem 2rem', borderTop: '1px solid var(--border2)', maxWidth: '1100px', margin: '0 auto' }}>
      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        002 — Portfolio
        <span style={{ display: 'block', width: '40px', height: '1px', background: 'var(--gold)', opacity: 0.4 }} />
      </div>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, lineHeight: 1.15, marginBottom: '1.5rem' }}>
        Selected<br />Works
      </h2>
      <div style={{ width: '60px', height: '3px', background: 'linear-gradient(90deg, var(--gold), transparent)', marginBottom: '2.5rem', borderRadius: '2px' }} />

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
        {PROJECT_CATEGORIES.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActive(cat.id)}
            style={{
              background: active === cat.id ? 'rgba(212,168,71,0.12)' : 'transparent',
              border: `1px solid ${active === cat.id ? 'var(--gold)' : 'var(--border2)'}`,
              color: active === cat.id ? 'var(--gold)' : 'var(--text2)',
              padding: '7px 18px', borderRadius: '20px',
              fontSize: '0.8rem', fontWeight: 500,
              cursor: 'pointer', transition: 'all 0.2s',
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }} className="projects-grid">
        {filtered.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      <style>{`
        @media (max-width: 900px) { .projects-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 600px) { .projects-grid { grid-template-columns: 1fr !important; } }
        .project-overlay { opacity: 0; transition: all 0.3s; background: rgba(0,0,0,0); }
        .project-card:hover .project-overlay { opacity: 1 !important; background: rgba(0,0,0,0.65) !important; }
        .project-card:hover { border-color: var(--border) !important; transform: translateY(-4px) !important; }
        .overlay-btn:hover { background: var(--gold) !important; border-color: var(--gold) !important; color: var(--dark) !important; }
      `}</style>
    </section>
  )
}

function ProjectCard({ project }: { project: typeof PROJECTS[0] }) {
  return (
    <div
      className="project-card"
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border2)',
        borderRadius: '10px', overflow: 'hidden',
        transition: 'all 0.3s', cursor: 'pointer',
      }}
    >
      {/* Thumbnail */}
      <div style={{ height: '160px', position: 'relative', overflow: 'hidden' }}>
        <div style={{
          width: '100%', height: '100%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '2.8rem',
          ...(project.image 
            ? { backgroundImage: `url(${project.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }
            : THUMB_STYLES[project.thumb]),
        }}>
          {!project.image && project.icon}
          {/* Hover overlay */}
          <div
            className="project-overlay"
            style={{
              position: 'absolute', inset: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              gap: '0.5rem',
            }}
          >
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noopener noreferrer"
                className="overlay-btn"
                style={{
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.3)',
                  color: 'white', padding: '7px 15px',
                  borderRadius: '4px', fontSize: '0.75rem',
                  cursor: 'pointer', transition: 'all 0.2s',
                  fontFamily: "'DM Sans', sans-serif",
                  textDecoration: 'none',
                }}
              >
                Live Demo
              </a>
            )}
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer"
                className="overlay-btn"
                style={{
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.3)',
                  color: 'white', padding: '7px 15px',
                  borderRadius: '4px', fontSize: '0.75rem',
                  cursor: 'pointer', transition: 'all 0.2s',
                  fontFamily: "'DM Sans', sans-serif",
                  textDecoration: 'none',
                }}
              >
                GitHub
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Info */}
      <div style={{ padding: '1.25rem' }}>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
          {project.tags.map(tag => (
            <span key={tag} className={`project-tag ${TAG_COLORS[tag] || 'tag-default'}`}
              style={{ fontSize: '0.68rem', fontFamily: "'JetBrains Mono', monospace", letterSpacing: '0.08em', textTransform: 'uppercase', padding: '3px 8px', borderRadius: '3px', fontWeight: 500 }}>
              {tag}
            </span>
          ))}
        </div>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.05rem', marginBottom: '0.35rem', fontWeight: 700 }}>
          {project.title}
        </div>
        <div style={{ fontSize: '0.82rem', color: 'var(--text2)', lineHeight: 1.65 }}>
          {project.description}
        </div>
      </div>

      <style>{`
        .tag-react { background: rgba(97,218,251,0.12); color: #61DAFB; }
        .tag-uiux { background: rgba(212,168,71,0.12); color: var(--gold); }
        .tag-net { background: rgba(62,207,178,0.12); color: var(--teal); }
        .tag-py { background: rgba(55,113,219,0.15); color: #7BA7F0; }
        .tag-node { background: rgba(100,181,80,0.12); color: #80BE60; }
        .tag-figma { background: rgba(232,105,74,0.12); color: var(--coral); }
        .tag-default { background: rgba(255,255,255,0.08); color: var(--text2); }
      `}</style>
    </div>
  )
}

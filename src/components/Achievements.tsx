'use client'
import { ACHIEVEMENTS } from '@/lib/data'

export default function Achievements() {
  return (
    <section id="achievements" style={{ padding: '6rem 2rem', borderTop: '1px solid var(--border2)', maxWidth: '1100px', margin: '0 auto' }}>
      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        004 — Achievements
        <span style={{ display: 'block', width: '40px', height: '1px', background: 'var(--gold)', opacity: 0.4 }} />
      </div>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, lineHeight: 1.15, marginBottom: '1.5rem' }}>
        Milestones &amp;<br />Recognition
      </h2>
      <div style={{ width: '60px', height: '3px', background: 'linear-gradient(90deg, var(--gold), transparent)', marginBottom: '3rem', borderRadius: '2px' }} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }} className="achieve-grid">
        {ACHIEVEMENTS.map((item, i) => (
          <div
            key={i}
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--border2)',
              borderRadius: '10px', padding: '1.5rem',
              transition: 'all 0.25s',
            }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLElement
              el.style.borderColor = 'var(--border)'
              el.style.transform = 'translateY(-3px)'
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLElement
              el.style.borderColor = 'var(--border2)'
              el.style.transform = 'translateY(0)'
            }}
          >
            <span style={{ fontSize: '1.6rem', marginBottom: '0.75rem', display: 'block' }}>{item.icon}</span>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.4rem' }}>
              {item.type}
            </div>
            <div style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.25rem' }}>
              {item.title}
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text3)' }}>
              {item.sub}
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) { .achieve-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 480px) { .achieve-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}

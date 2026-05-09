'use client'
import { PERSONAL, SKILLS } from '@/lib/data'

export default function About() {
  return (
    <section id="about" style={{ padding: '6rem 2rem', borderTop: '1px solid var(--border2)', maxWidth: '1100px', margin: '0 auto' }}>
      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        001 — About Me
        <span style={{ display: 'block', width: '40px', height: '1px', background: 'var(--gold)', opacity: 0.4 }} />
      </div>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, lineHeight: 1.15, marginBottom: '1.5rem' }}>
        The Person<br />Behind the Code
      </h2>
      <div style={{ width: '60px', height: '3px', background: 'linear-gradient(90deg, var(--gold), transparent)', marginBottom: '3rem', borderRadius: '2px' }} />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }} className="about-grid">
        {/* Bio */}
        <div>
          {PERSONAL.bio.map((para, i) => (
            <p key={i} style={{ fontSize: '1.05rem', color: 'var(--text2)', lineHeight: 1.9, marginBottom: i < PERSONAL.bio.length - 1 ? '1rem' : '0' }}>
              {para}
            </p>
          ))}

          {/* Languages & interests */}
          <div style={{ marginTop: '2rem' }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.68rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.75rem' }}>
              Languages & Interests
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
              {[...PERSONAL.languages, ...PERSONAL.interests].map(item => (
                <span key={item} style={{
                  background: 'rgba(212,168,71,0.08)',
                  border: '1px solid rgba(212,168,71,0.2)',
                  color: 'var(--gold-light)',
                  borderRadius: '20px', padding: '5px 14px',
                  fontSize: '0.8rem', fontWeight: 500,
                }}>
                  {item}
                </span>
              ))}
            </div>
          </div>

          <a
            href={PERSONAL.cvUrl}
            download
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              marginTop: '2rem',
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              color: 'var(--gold)', borderRadius: '6px',
              padding: '12px 24px', fontSize: '0.82rem', fontWeight: 600,
              fontFamily: "'DM Sans', sans-serif",
              letterSpacing: '0.06em', textTransform: 'uppercase',
              textDecoration: 'none', transition: 'all 0.2s',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(212,168,71,0.1)' }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'var(--surface)' }}
          >
            ⬇ Download CV / Resume
          </a>
        </div>

        {/* Skills */}
        <div>
          {Object.entries(SKILLS).map(([group, items]) => (
            <div key={group} style={{ marginBottom: '2rem' }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.68rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.75rem' }}>
                {group}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {items.map(skill => (
                  <SkillTag key={skill} label={skill} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
        }
      `}</style>
    </section>
  )
}

function SkillTag({ label }: { label: string }) {
  return (
    <span
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border2)',
        borderRadius: '4px', padding: '5px 13px',
        fontSize: '0.8rem', color: 'var(--text2)', fontWeight: 500,
        cursor: 'default', transition: 'all 0.2s',
        display: 'inline-block',
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLElement
        el.style.borderColor = 'var(--gold)'
        el.style.color = 'var(--gold)'
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLElement
        el.style.borderColor = 'var(--border2)'
        el.style.color = 'var(--text2)'
      }}
    >
      {label}
    </span>
  )
}

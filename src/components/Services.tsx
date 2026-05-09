'use client'
import { SERVICES } from '@/lib/data'

export default function Services() {
  return (
    <section id="services" style={{ padding: '6rem 2rem', borderTop: '1px solid var(--border2)', maxWidth: '1100px', margin: '0 auto' }}>
      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        003 — Services
        <span style={{ display: 'block', width: '40px', height: '1px', background: 'var(--gold)', opacity: 0.4 }} />
      </div>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, lineHeight: 1.15, marginBottom: '1.5rem' }}>
        What I<br />Offer
      </h2>
      <div style={{ width: '60px', height: '3px', background: 'linear-gradient(90deg, var(--gold), transparent)', marginBottom: '3rem', borderRadius: '2px' }} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }} className="services-grid">
        {SERVICES.map(service => (
          <ServiceCard key={service.title} service={service} />
        ))}
      </div>

      <style>{`
        @media (max-width: 680px) { .services-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}

function ServiceCard({ service }: { service: typeof SERVICES[0] }) {
  return (
    <div
      className="service-card"
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border2)',
        borderRadius: '10px', padding: '2rem',
        transition: 'all 0.3s', position: 'relative', overflow: 'hidden',
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLElement
        el.style.borderColor = 'var(--border)'
        const bar = el.querySelector('.service-top-bar') as HTMLElement
        if (bar) bar.style.transform = 'scaleX(1)'
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLElement
        el.style.borderColor = 'var(--border2)'
        const bar = el.querySelector('.service-top-bar') as HTMLElement
        if (bar) bar.style.transform = 'scaleX(0)'
      }}
    >
      {/* Gold top bar */}
      <div
        className="service-top-bar"
        style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
          background: 'linear-gradient(90deg, transparent, var(--gold), transparent)',
          transform: 'scaleX(0)', transition: 'transform 0.4s',
        }}
      />
      <span style={{ fontSize: '2rem', marginBottom: '1rem', display: 'block' }}>{service.icon}</span>
      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.6rem' }}>
        {service.title}
      </div>
      <p style={{ fontSize: '0.85rem', color: 'var(--text2)', lineHeight: 1.75, marginBottom: '1.25rem' }}>
        {service.description}
      </p>

      {/* Feature list */}
      <ul style={{ listStyle: 'none', marginBottom: '1.25rem' }}>
        {service.features.map(f => (
          <li key={f} style={{ fontSize: '0.8rem', color: 'var(--text3)', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: 'var(--gold)', fontSize: '0.6rem' }}>◆</span>
            {f}
          </li>
        ))}
      </ul>

      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.75rem', color: 'var(--gold)', letterSpacing: '0.05em' }}>
        {service.price}
      </div>
    </div>
  )
}
